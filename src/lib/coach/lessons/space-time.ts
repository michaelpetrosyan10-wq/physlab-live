/** The coach for "Space-time". See README.md in the folder above. */
import { tooClose } from "../build";
import { fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, num, PEOPLE, plus } from "../write";

const mistakes: Mistake[] = [
  {
    id: "axes-swapped", habit: "reading", name: "Read the map with its sides swapped",
    thinking: "On nearly every graph of a trip the time runs along the bottom, and there a steep line means fast. You read this map in the same way. But here the time goes up the page.",
    why: [
      "Draw the line of someone who sleeps in a chair for five years. The place stays the same and time goes on, so the line goes straight up. Steeper than that is not possible, and nobody is slower than a sleeper.",
      "Light is the other end. It gets 1 across for each step up, and nothing leans farther over. So on this map a line that leans is a fast one, and a steep line belongs to a slow traveler.",
    ],
    fix: "Go up the page by one year first. Then read how far across the line has moved. That number is the speed.",
    always: "Time is up. Speed = across divided by up.",
  },
  {
    id: "one-time-for-all", habit: "everyday", name: "Took one time for everybody",
    thinking: "It feels as if there were one big \"now\" for the whole world, and as if a year were the same year for everyone. On the Earth that has never led you wrong, because everything here moves so slowly.",
    why: [
      "Let a flash go off exactly in the middle of a moving railroad car. For the people inside, it reaches both ends at the same moment. From the platform the back end moves toward the light and the front end runs away from it. So the back is reached first. The same two events happen together for some and one after the other for others.",
      "The same goes for how long something takes. Clocks that were flown around the world came home with another reading than those that stayed.",
    ],
    fix: "Say for whom a time holds. To go over to somebody who moves, use the rule for mixing, with your distance in it.",
    always: "Never write a time without saying whose it is.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "One piece of the story is easy to see, and you worked with that one. A second one is there too, and it is quieter: the shifted clocks beside the slow ones, the way back, the head start, or the other particle.",
    why: [
      "Take a ship at 0.6 and a lamp 4 light-years ahead that flashes after 5 years. If only the stretch counted, the crew would find 5 / 0.8 = 6.25 years. They find 3.25, because their clocks near the lamp are set differently from what you would say.",
      "Leave out a piece, and the interval comes out wrong. That is a test that you can always make: both sides must find the same t² − x².",
    ],
    fix: "Write the whole rule down before you put in numbers, and tick off each piece of it.",
    always: "Write every piece of the rule first. Then check the interval.",
  },
  {
    id: "power-left-out", habit: "scaling", name: "Left out the squares or the root",
    thinking: "You knew which numbers belong together, and one small sign got lost on the way: a square, or the root at the end. With plain numbers it looks finished without them.",
    why: [
      "Send a clock 4 light-years far in 5 years. Without the squares it would show 5 − 4 = 1 year. The light clock says something else: at 0.8 it runs at 0.6 of the pace, and 5 × 0.6 is 3. With squares and root you get 3 as well.",
      "Or test a slow trip, 5 years for only 0.1 light-years. Everyone knows that such a clock hardly loses anything. Without the squares it would lose a tenth of a year. With them it loses 9 hours.",
    ],
    fix: "Square both numbers, subtract, and take the root at the very end.",
    always: "Square, subtract, root. All three, in this order.",
  },
  {
    id: "like-on-paper", habit: "adding", name: "Measured the map like paper",
    thinking: "On paper you put two sides together with Pythagoras, square plus square, and a line with a bend is longer than a straight one. The map looks like paper, so you used the rule for paper.",
    why: [
      "Try the plus sign on two people who watch one lamp. For you it flashes after 5 years at 4 light-years, and 25 + 16 is 41. For the crew of the lesson it is 3.25 and 1.25, and that makes 12.1. A number that is another one for each of them says nothing about the lamp itself. With the minus sign both get 9.",
      "Or take light, 5 years and 5 light-years. For light no time goes by at all, and only the minus sign gives 0.",
    ],
    fix: "Subtract: time part squared less space part squared. The same goes for energy and momentum.",
    always: "In space-time the squares are subtracted, never added.",
  },
  {
    id: "wrong-way", habit: "direction", name: "Turned a direction around",
    thinking: "All the pieces were right, and one sign went the other way: toward instead of away, ahead instead of behind, or from their numbers back to yours. The rules look so alike that this happens quickly.",
    why: [
      "Test the sign on something that you know. The crew are always at their own place X = 0. In X = (x − v t)/√(1 − v²) that works out, because their place on your map is x = v t. With a plus sign it would not.",
      "For light there is a test as well. A lamp that you fly toward must look bluer, with more energy, and one that you leave behind redder. If your factor says the opposite, one sign has turned over.",
    ],
    fix: "Choose which way counts as plus, give every number its sign, and only then put it into the rule.",
    always: "First choose plus. Then test the sign on a case you know.",
  },
  {
    id: "first-means-cause", habit: "cause", name: "Took earlier for the cause",
    thinking: "In daily life whatever comes first may well be the reason for what comes later. You looked at the order alone, and the distance seemed to be of no matter.",
    why: [
      "The news has to get there. Say something happens on the Sun, and one minute later a cup falls from your table. The fastest news from the Sun needs 8 minutes. So the one has nothing to do with the other, though it came first.",
      "It goes further than that. If light could not make it from the one to the other, then for some travelers the cup falls first. Such an order means nothing.",
    ],
    fix: "Compare time and distance. Only if there are at least as many years as light-years can the first have caused the second.",
    always: "Could light have made it? Only then can it be a cause.",
  },
  {
    id: "light-needs-time", habit: "viewpoint", name: "Forgot that news needs time",
    thinking: "Here on the Earth you see things when they happen, and a call is answered at once. So it is easy to take what happens far away as if it reached you at that moment.",
    why: [
      "When a storm breaks out on the Sun, we see it 8 minutes later. And when engineers send an order to a robot on Mars, they wait for the answer, sometimes for three quarters of an hour.",
      "No signal has ever been found that beats light, not even gravity. In 2017 the light and the gravity waves of two crashing stars came in within two seconds of each other, after 130 million years on the way.",
    ],
    fix: "For every event ask two things: when does it happen, and when does its news arrive? The second is later by one year for each light-year.",
    always: "News arrives one year later for each light-year.",
  },
  {
    id: "one-must-be-wrong", habit: "viewpoint", name: "Looked for the one who is right",
    thinking: "If two people measure the same thing and get different numbers, one of them must have made a mistake. With a tape measure on a table that is quite true.",
    why: [
      "Two people look at one box, one from the front and one from the side. The one says 30 cm wide, the other says 50. Neither has measured badly. Width is something between the box and the person who looks.",
      "It is the same with \"how long\" and \"how far\" for people who move. What belongs to the events themselves is t² − x², and on that number the two agree to the last digit.",
    ],
    fix: "Ask whether the thing measured belongs to the events alone, or to the events and the one who looks.",
    always: "Different numbers can both be right. Compare the intervals.",
  },
  {
    id: "nothing-agreed", habit: "limits", name: "Let everything depend on the viewer",
    thinking: "Times, distances and even \"now\" turned out to depend on who looks. So it seems that nothing is left on which people agree, and that each has a truth of their own.",
    why: [
      "Turn a stick in your hand, and its shadow on the wall gets longer and shorter. The stick does not. Whoever knows the rule of shadows finds the same stick from every one of them.",
      "So it is here. The interval, the mass of a particle, the speed of light, the time on a clock that was carried along, and the order of cause and effect are the same for all. Without such things there would be no laws to find.",
    ],
    fix: "Sort: parts such as t, x, E and p depend on the viewer. What you get from squares and a minus sign does not.",
    always: "Parts change with the viewer. The interval and the mass do not.",
  },
  {
    id: "masses-add", habit: "everyday", name: "Added up the masses",
    thinking: "Put two weights on a scale, and it shows their sum. So the mass of a pair seems to be the mass of the one plus the mass of the other, and two photons, with no mass each, seem to have none together.",
    why: [
      "Catch two photons between perfect mirrors in a box. Their energy is in the box now, and the box is harder to push than before. So the pair does have a mass, though neither has one alone.",
      "What really adds up is energy, and momentum as arrows. When the two fly in opposite directions, the arrows cancel and all the energy counts as mass. Two that fly the same way side by side have none.",
    ],
    fix: "Add the energies, add the momenta with their signs, and only then take √(E² − p²).",
    always: "Add E, add p, then find the mass. Never add masses.",
  },
  {
    id: "one-book-only", habit: "part", name: "Balanced only the energy",
    thinking: "You looked at the energy, because in most puzzles about particles that is the big number. The momentum is easy to forget, above all when it was zero to begin with.",
    why: [
      "Think of a rifle that hangs from two threads. It cannot shoot a bullet to the right and stay where it is. The rifle swings to the left. Energy alone would not forbid that it stays, but momentum does.",
      "It is the same when a particle at rest turns into light. If only one photon flew off, it would carry momentum out of nothing. So at least one more has to fly the other way.",
    ],
    fix: "Keep two books, one for energy and one for momentum. Each must balance by itself, for everybody who looks.",
    always: "Two books: energy and momentum. Both have to balance.",
  },
  {
    id: "counts-pieces", habit: "names", name: "Expected the number of pieces to stay",
    thinking: "Two apples stay two apples, however you turn them. So it is natural to expect that the number of particles stays the same as well, whatever happens to them.",
    why: [
      "Switch on a flashlight, and billions of billions of photons come into being every second. Shine it on a black coat, and they are gone. Nobody keeps a count of photons.",
      "What nature keeps count of is energy, momentum and electric charge. An electron and its partner have opposite charges, so together they may vanish. And sometimes three photons come out of the two.",
    ],
    fix: "Ask what is really conserved: energy, momentum, charge. The number of particles is not on that list.",
    always: "Conserved are energy, momentum and charge, not the number of pieces.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "Your number is right, and you need it. But it lies on the way, before what was asked. After some work any number begins to feel like the end.",
    why: [
      "The interval between the ship's passing and the flash is 9. That is no time yet. Its root, 3 years, is what a clock shows. And 3 years is only the way out, if somebody flies there and back.",
      "It helps to look at the unit. Years squared are not years.",
    ],
    fix: "Say in words what your number is, with its unit, and compare it with the last sentence of the question.",
    always: "Name your number and its unit, then read the question again.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the fraction over",
    thinking: "You had the right numbers and divided where you should multiply, or put the fraction on its head. The two look alike on paper, and nothing warns you.",
    why: [
      "Ask what must come out. A clock that is carried along must show less than ours. A lamp that you run toward must give more energy to each photon, not less. A speed must stay below 1.",
      "And take an extreme. At a speed of nearly zero every factor must be nearly 1. As the speed comes near light, some go to zero and others grow without limit. Which kind is yours?",
    ],
    fix: "Before you calculate, say whether the answer must be larger or smaller. Then choose between multiplying and dividing.",
    always: "Larger or smaller? Decide first, then calculate.",
  },
  {
    id: "slow-formula", habit: "limits", name: "Used the formula for slow things",
    thinking: "You used a rule that you have known for a long time: speeds that add plainly, m v for the momentum, or the rule for sound when something comes nearer. For trains and balls it is good enough, so it comes to mind first.",
    why: [
      "The rules for slow things leave out the root √(1 − v²). At the speed of a jet plane that root is 1, down to the twelfth digit. At 0.6 of light speed it is 0.8, and at 0.99 it is 0.14.",
      "So test the formula at high speed. If it lets something go faster than light, or gives different intervals or masses to different people, it was made for slow things only.",
    ],
    fix: "Look at the speeds first. As soon as they are more than a tenth of light speed, take the full rule with the root.",
    always: "Fast things need the root. Look at the speed first.",
  },
];

/** The root √(1 − v²), with v as a share of light speed. */
const S = (v: number) => Math.sqrt(1 - v * v);
/** The rule for mixing: place and time, or momentum and energy, for a ship at v. */
const mix = (v: number, x: number, t: number) => ({ X: (x - v * t) / S(v), T: (t - v * x) / S(v) });
/**
 * The same another way, by signals of light. Something at x and t is reached by light from the ship's path and sends light back to it.
 * The ship's own clock says when the one left and when the other came, and halfway between lies its time.
 */
const byRadar = (v: number, x: number, t: number) => {
  const own = (when: number) => Math.sign(when) * Math.sqrt(when * when - v * when * (v * when)), out = own((t - x) / (1 - v)), back = own((t + x) / (1 + v));
  return { X: (back - out) / 2, T: (back + out) / 2 };
};
/** How many times as often waves arrive when you run toward them at v. */
const more = (v: number) => (1 + v) / S(v);
const sides = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25], [9, 12, 15], [12, 9, 15], [20, 21, 29], [21, 20, 29]] as const;
const br = (n: number, digits = 3) => (n < 0 ? `(${num(n, digits)})` : num(n, digits));
const years = (n: number, digits = 3) => `${num(n, digits)} ${num(n, digits) === "1" ? "year" : "years"}`;
const lights = (n: number, digits = 3) => `${num(n, digits)} ${num(n, digits) === "1" ? "light-year" : "light-years"}`;
const rootLine = (v: number) => `√(1 − ${num(v)}²) = √${num(1 - v * v, 4)} = ${num(S(v), 4)}`;

/**
 * A problem is no good when its likeliest mistake comes out next to the right answer: somebody who made it would be told "right".
 * Such numbers are thrown away, and new ones are drawn.
 */
const telling = (made: Made | null): made is Made => !!made && !made.wrong.slice(0, 2).some((w) => tooClose(made.right.value, w.value));

const ideas: Idea[] = [
  {
    id: "reading-the-map", name: "Reading the map of where and when",
    spot: "Somebody or something moves, and you want its speed, its place, or the moment when two of them meet. Or a line on the map has to be read.",
    teach: [
      "Think of a strip of film from a camera high above a straight road. Cut out the pictures and stack them, the oldest at the bottom. A parked car makes a post that stands straight up. A slow truck makes a post that leans a little. A race car leans a lot. That stack is the map, and each post is a world line.",
      "So go up by one picture and see how far across the thing has moved. That is its speed. With years going up and light-years going across, light moves exactly one across for each one up. Every other speed is a share of that.",
      "Two things meet where their lines cross: the same place at the same moment. That is why places and times belong together. To find a meeting, write down the place of each one at the time t, and set them equal.",
      "Light lines are the best tool of all. Send a flash to a thing and wait for its echo. The flash went out and back at speed 1. So it was there halfway between sending and echo, and the distance is half of the waiting time.",
    ],
    see: {
      demo: { plot: "spacetime" },
      guess: "Set the traveler to 0.25. Will the path be close to the light line or close to straight up? How far up has it climbed when it is 0.5 light-years across? Then set 0.9 and answer the same again.",
      saw: "At 0.25 it is steep, near straight up, and it needs 2 years for half a light-year. At 0.9 it leans over nearly to the light line and needs only 0.56 years. The more it leans, the faster it goes, and it never leans past light.",
    },
    plan: [
      "Say what goes up (time) and what goes across (place).",
      "For a speed take two dots on the line: the difference across divided by the difference up.",
      "For a meeting write the place of each one at time t: where it started, plus speed times the time since then.",
      "Set the two places equal and solve for t.",
      "Check that nothing comes out faster than light.",
    ],
    say: {
      ask: "Why does the world line of someone who sits still go up, and not stay a dot?",
      points: ["A dot is one place at one moment only", "While someone sits, time goes on", "Up the page is time, so the line climbs", "The place stays the same, so it does not lean"],
      model: "A dot on this map means one place at one moment, like a snap of the fingers. Someone who sits in a chair is there now, and a minute later, and an hour later. Each of these moments is a dot of its own, one above the other. Together they make a line that goes straight up. It does not lean, because the place never changes.",
    },
    step: "A map of where and when",
    make: (r, level): Made | null => {
      const [a, b] = r.some(PEOPLE, 2);
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const t1 = r.int(1, 6), dt = r.pick([2, 4, 5, 8, 10]), x1 = r.int(1, 5), dx = r.pick([1, 2, 3, 4, 6, 7, 9]);
          if (dx / dt > 0.95 || dx / dt < 0.1) return null;
          const v = dx / dt, x2 = x1 + dx, t2 = t1 + dt, thing = r.pick(["a probe", "a ship", "a clump of gas from a burst star", "a beam of protons"]);
          return {
            question: `On a map with years going up and light-years going across, the line of ${thing} is straight. It goes through the dot ${x1} across and ${t1} up, and through the dot ${x2} across and ${t2} up. How fast is it, as a share of light speed?`,
            right: { value: v, why: `It gets ${x2} − ${x1} = ${lights(dx)} across in ${t2} − ${t1} = ${dt} years. ${dx} / ${dt} = ${num(v)}.` },
            wrong: [
              { value: dt / dx, why: "That is how steep the line is. On this map time goes up, so the speed is across divided by up.", mistake: "axes-swapped", work: [`${dt} / ${dx} = ${num(dt / dx)}`] },
              { value: x2 / t2, why: "You used only the second dot. The line does not begin at 0, so take the difference between the two dots.", mistake: "one-part-only", work: [`${x2} / ${t2} = ${num(x2 / t2)}`] },
              { value: dx, why: `${dx} is how far it gets. A speed is that distance divided by the time.`, mistake: "stopped-early", work: [`${x2} − ${x1} = ${dx}`] },
            ],
            typed: { unit: "of light speed", hint: "How far across between the two dots? How far up?" },
            solution: [`Between the two dots the line goes ${x2} − ${x1} = ${dx} across and ${t2} − ${t1} = ${dt} up.`, `Across is the distance and up is the time. So the speed is ${dx} / ${dt} = ${num(v)} light-years a year, ${num(v)} of light speed.`],
            sense: "It must be less than 1, for no line leans farther over than that of light.",
            proof: () => solve((s) => { let x: number = x1; for (let i = 0; i < 100; i++) x += (s * dt) / 100; return x - x2; }, 0, 1),
          };
        }
        if (kind === 1) {
          const [x1, t1, x2, t2] = [r.int(1, 8), r.int(2, 10), r.int(1, 8), r.int(2, 10)], v1 = x1 / t1, v2 = x2 / t2;
          if (v1 >= 1 || v2 >= 1 || Math.abs(v1 - v2) < 0.08 || (x1 > x2) === (v1 > v2)) return null;
          const fast = v1 > v2 ? a : b, slow = v1 > v2 ? b : a;
          return {
            question: `${a} and ${b} leave home at the same moment. On the map, with time going up, ${a}'s line gets ${x1} across while it climbs ${t1}. ${b}'s line gets ${x2} across while it climbs ${t2}. Who is faster?`,
            right: { text: `${fast}, whose line leans over more`, value: fast, why: `${a} moves ${num(v1)} across for each step up, and ${b} ${num(v2)}. The line that leans more is the faster one.` },
            wrong: [
              { text: `${slow}, whose line is steeper`, value: "steep", why: "Steep means a lot of time for little distance. That is slow.", mistake: "axes-swapped", work: [`${a}: ${t1} / ${x1} = ${num(t1 / x1)}, ${b}: ${t2} / ${x2} = ${num(t2 / x2)}`] },
              { text: `${slow}, who gets farther across`, value: "far", why: `That took more time as well. Compare how far each one gets in one year.`, mistake: "one-part-only", work: [`${a} gets ${x1} far, ${b} ${x2}`] },
              { text: "Both are equally fast, since they left together", value: "same", why: "They left at the same moment. After that the lines lean differently, and the lean is the speed.", mistake: "stopped-early" },
            ],
            solution: ["The speed is how far across a line moves for each step up.", `${a}: ${x1} / ${t1} = ${num(v1)}. ${b}: ${x2} / ${t2} = ${num(v2)}.`, `So ${fast} is faster, and ${fast}'s line leans over farther.`],
            sense: "The lean is what counts, and not how long the line is drawn.",
            proof: () => { const at = (v: number) => { let x = 0; for (let i = 0; i < 10; i++) x += v / 10; return x; }; return at(v1) > at(v2) ? a : b; },
          };
        }
        const x0 = r.int(1, 9), v = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8]), t = r.pick([5, 10, 15, 20]), back = r.chance(0.4), dx = v * t, x = back ? x0 + dx + 1 : x0, place = back ? x - dx : x + dx, thing = r.pick(["ship", "probe", "jet of gas", "clump from a burst star"]);
        return {
          question: `At time 0 ${an(thing)} is ${lights(x)} from the Earth. It flies ${back ? "straight toward us" : "straight away from us"} at ${v} of light speed. On the map, at which place across is its line at time ${t}, in light-years from the Earth?`,
          right: { value: place, why: `In ${t} years it moves ${v} × ${t} = ${lights(dx)}, and it started at ${num(x)}: ${num(x)} ${back ? "−" : "+"} ${num(dx)} = ${num(place)}.` },
          wrong: [
            { value: back ? x + dx : x - dx, why: `It flies ${back ? "toward us, so the distance gets smaller" : "away from us, so the distance grows"}.`, mistake: "wrong-way", work: [`${num(x)} ${back ? "+" : "−"} ${num(dx)} = ${num(back ? x + dx : x - dx)}`] },
            { value: dx, why: "That is how far it has moved. It did not start at the Earth.", mistake: "one-part-only", work: [`${v} × ${t} = ${num(dx)}`] },
            { value: x + t, why: "That is where a flash of light would be. This thing is slower.", mistake: "one-part-only", work: [`${num(x)} + ${t} = ${num(x + t)}`] },
          ].filter((w) => w.value > 0),
          typed: { unit: "light-years", hint: "Where did it start? How far does it get in that time?" },
          solution: [`Each year it moves ${v} light-years across. In ${t} years that is ${v} × ${t} = ${num(dx)}.`, `It started at ${num(x)} and flies ${back ? "toward us" : "away"}: ${num(x)} ${back ? "−" : "+"} ${num(dx)} = ${num(place)} light-years from the Earth.`],
          sense: `Light would have moved ${t} light-years in that time.`,
          proof: () => { let at = x; for (let i = 0; i < t * 10; i++) at += (back ? -v : v) / 10; return at; },
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const v = r.pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8, 0.9]), late = r.pick([1, 2, 3, 4, 5, 6, 8]), value = late / (1 - v);
          return {
            question: `A ship leaves the Earth at ${v} of light speed. ${years(late)} later ${a} on the Earth sends a flash of light after it. How many years after the start of the ship does the flash catch up with it?`,
            right: { value, why: `The ship is at ${v} t, the flash at t − ${late}. They are equal when t = ${late} / (1 − ${v}) = ${num(value)}.` },
            wrong: [
              { value: late + v * late, why: "In that time the flash gets to where the ship was when the flash set out. Meanwhile the ship has flown on.", mistake: "one-part-only", work: [`The ship is ${lights(v * late)} ahead`, `${late} + ${num(v * late)} = ${num(late + v * late)}`] },
              { value: value - late, why: "That is how long the flash is on its way. The time is asked from the start of the ship.", mistake: "stopped-early", work: [`${num(value, 5)} − ${late} = ${num(value - late)}`] },
              { value: late / v, why: `You divided by the speed of the ship. What counts is by how much light is faster than the ship: 1 − ${v}.`, mistake: "one-part-only", work: [`${late} / ${v} = ${num(late / v)}`] },
              { value: late, why: "Light is fast, but it needs time too.", mistake: "light-needs-time", work: [`The flash is there at once: ${late}`] },
            ],
            typed: { unit: "years", hint: "Write the place of the ship and the place of the flash at time t. When are they equal?" },
            solution: [`At time t the ship is at ${v} t light-years.`, `The flash starts at time ${late} and goes 1 light-year a year. So it is at t − ${late}.`, `They meet when t − ${late} = ${v} t. So ${num(1 - v)} t = ${late}.`, `t = ${late} / ${num(1 - v)} = ${years(value)}.`],
            sense: `Then both are at ${lights(v * value)}. On the map the light line crosses the line of the ship there.`,
            proof: () => { let t = late, gap = v * late; for (let i = 0; i < 4000; i++) { t += gap; gap *= v; } return t; },
          };
        }
        const t1 = r.int(1, 10), wait = r.pick([2, 4, 5, 6, 8, 10, 12, 14, 18, 20]), t2 = t1 + wait, x = wait / 2, t = (t1 + t2) / 2, askWhen = kind === 1, thing = r.pick(["a dark planet", "an old probe", "a drifting ship", "a large mirror"]);
        return {
          question: `You sit at place 0. You send a radar flash into space at time ${t1}, in years, and at time ${t2} its echo from ${thing} comes back. ${askWhen ? "At what time did the flash get there?" : "How far away was it when the flash hit it, in light-years?"}`,
          right: { value: askWhen ? t : x, why: askWhen ? `The way out is as long as the way back, so the flash was there halfway between: (${t1} + ${t2}) / 2 = ${num(t)}.` : `The flash was on its way for ${wait} years, half of it out and half of it back: ${lights(x)}.` },
          wrong: askWhen ? [
            { value: t2, why: "At that time you got the news. The echo had to travel back first.", mistake: "light-needs-time", work: [`Seen at ${t2}`] },
            { value: t1, why: "At that time you sent the flash. It needed time to get there.", mistake: "light-needs-time", work: [`Sent at ${t1}`] },
            { value: wait / 2, why: `That is how long the flash needed for the way out. It set out only at time ${t1}.`, mistake: "stopped-early", work: [`(${t2} − ${t1}) / 2 = ${num(wait / 2)}`] },
          ] : [
            { value: wait, why: "In that time light goes out and back. The thing is only half as far away.", mistake: "one-part-only", work: [`${t2} − ${t1} = ${wait}`] },
            { value: t2, why: "The clock did not start at 0 when you sent the flash. Take the time in between.", mistake: "one-part-only", work: [`${t2} years, ${t2} light-years`] },
            { value: t2 / 2, why: `You halved the time of the echo. But the flash set out only at time ${t1}.`, mistake: "one-part-only", work: [`${t2} / 2 = ${num(t2 / 2)}`] },
          ],
          typed: { unit: askWhen ? "years" : "light-years", hint: "Draw the two light lines, one going out and one coming back. Where is the tip?" },
          solution: [`The flash was on its way from time ${t1} to time ${t2}, so for ${wait} years.`, "Out and back it goes the same way at the same speed 1. So each half takes the same time.", askWhen ? `Half of ${wait} is ${num(x)}. So it was there at time ${t1} + ${num(x)} = ${num(t)}.` : `Half of ${wait} is ${years(x)}, and in that time light goes ${lights(x)}.`],
          sense: "On the map the flash makes a corner that points to the side. Its tip lies halfway up between sending and echo.",
          proof: () => { const far = solve((q) => { let at = 0, clock = t1; for (let i = 0; i < 100; i++) { at += q / 100; clock += q / 100; } for (let i = 0; i < 100; i++) { at -= q / 100; clock += q / 100; } return clock + at - t2; }, 0, 100); return askWhen ? t2 - far : far; },
        };
      }
      if (r.chance(0.8)) {
        const x0 = r.int(1, 6), v = r.pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8]), away = r.chance(0.6), s1 = r.int(1, 4), w = away ? v : -v;
        // The thing is at far + w t. A flash sent at s hits it at (s + far)/(1 − w).
        const far = away ? x0 : x0 + 12, s2 = s1 + r.pick([3, 4, 5, 6]), hit = (s: number) => (s + far) / (1 - w), h1 = hit(s1), h2 = hit(s2), e1 = 2 * h1 - s1, e2 = 2 * h2 - s2;
        if (far + w * h2 < 1 || ![e1, e2].every((e) => Math.abs(e * 10 - Math.round(e * 10)) < 1e-9) || e2 > 90) return null;
        const X1 = (e1 - s1) / 2, X2 = (e2 - s2) / 2, value = Math.abs(X2 - X1) / (h2 - h1);
        return {
          question: `You send a radar flash to a distant probe in year ${s1}, and its echo comes back in year ${num(e1)}. You send a second flash in year ${s2}, and that echo comes back in year ${num(e2)}. How fast does the probe move ${away ? "away from you" : "toward you"}, as a share of light speed?`,
          right: { value, why: `The flashes hit it at ${lights(X1, 4)} in year ${num(h1, 4)}, and at ${lights(X2, 4)} in year ${num(h2, 4)}. That is ${num(Math.abs(X2 - X1), 4)} / ${num(h2 - h1, 4)} = ${num(value)}.` },
          wrong: [
            { value: Math.abs(X2 - X1) / (s2 - s1), why: "The distances are right. But you divided by the time between your two flashes, and not by the time between the two hits out there.", mistake: "light-needs-time", work: [`${num(Math.abs(X2 - X1), 4)} / (${s2} − ${s1}) = ${num(Math.abs(X2 - X1) / (s2 - s1))}`] },
            { value: Math.abs(X2 - X1) / (e2 - e1), why: "The distances are right. But you divided by the time between the two echoes, and those came in later than the hits.", mistake: "light-needs-time", work: [`${num(Math.abs(X2 - X1), 4)} / (${num(e2)} − ${num(e1)}) = ${num(Math.abs(X2 - X1) / (e2 - e1))}`] },
            { value: (h2 - h1) / Math.abs(X2 - X1), why: "The fraction is turned over. Speed is across divided by up.", mistake: "axes-swapped", work: [`${num(h2 - h1, 4)} / ${num(Math.abs(X2 - X1), 4)} = ${num((h2 - h1) / Math.abs(X2 - X1))}`] },
          ],
          typed: { unit: "of light speed", hint: "Each flash and its echo give you one dot on the map: halfway in time, and half the waiting time away." },
          solution: [
            `First flash: on its way for ${num(e1)} − ${s1} = ${num(e1 - s1)} years. So the probe was ${num(X1, 4)} light-years away, in year ${s1} + ${num(X1, 4)} = ${num(h1, 4)}.`,
            `Second flash: on its way for ${num(e2)} − ${s2} = ${num(e2 - s2)} years. So the probe was ${num(X2, 4)} light-years away, in year ${s2} + ${num(X2, 4)} = ${num(h2, 4)}.`,
            `Between these two dots it moved ${lights(Math.abs(X2 - X1), 4)} in ${years(h2 - h1, 4)}.`,
            `${num(Math.abs(X2 - X1), 4)} / ${num(h2 - h1, 4)} = ${num(value)} of light speed.`,
          ],
          sense: `The probe flies ${away ? "away, so the second echo takes longer than the first" : "toward you, so the second echo takes less time than the first"}. Astronomers really track asteroids in this way.`,
          // Try speeds: where must the thing have been, and when would the second echo of such a thing come back?
          proof: () => solve((s) => { const q = away ? s : -s, begin = X1 - q * h1, tip = (s2 + begin) / (1 - q); return tip + begin + q * tip - e2; }, 0.01, 0.99),
        };
      }
      const D = r.pick([10, 12, 15, 18, 20, 24, 30]), v = r.pick([0.3, 0.4, 0.5, 0.6, 0.8]), u = r.pick([0.2, 0.4, 0.5, 0.6, 0.7, 0.9]), late = r.pick([2, 3, 4, 5, 6]), t = (D + u * late) / (v + u), x = v * t, askPlace = r.chance(0.5), value = askPlace ? x : t;
      if (t <= late + 1 || Math.abs(value * 20 - Math.round(value * 20)) > 1e-9) return null;
      return {
        question: `A station floats ${D} light-years from the Earth. ${a} leaves the Earth for the station at ${v} of light speed at time 0. ${b} leaves the station ${late} years later and flies toward the Earth at ${u}. ${askPlace ? "How far from the Earth do they meet, in light-years?" : `How many years after ${a} left do they meet?`}`,
        right: { value, why: `${a} is at ${v} t, ${b} at ${D} − ${u} (t − ${late}). Equal at t = ${num(t)}, and there both are ${lights(x)} from the Earth.` },
        wrong: [
          askPlace ? { value: (v * D) / (v + u), why: `You let both start at the same time. ${b} waited for ${late} years.`, mistake: "one-part-only", work: [`${D} / (${v} + ${u}) = ${num(D / (v + u))} years`, `${v} × ${num(D / (v + u))} = ${num((v * D) / (v + u))}`] } : { value: D / (v + u), why: `You let both start at the same time. ${b} waited for ${late} years.`, mistake: "one-part-only", work: [`${D} / (${v} + ${u}) = ${num(D / (v + u))} years`] },
          askPlace ? { value: D - x, why: "That is how far they are from the station.", mistake: "wrong-way", work: [`${D} − ${num(x)} = ${num(D - x)}`] } : { value: t - late, why: `That is how long ${b} has been flying. The clock was started when ${a} left.`, mistake: "stopped-early", work: [`${num(t)} − ${late} = ${num(t - late)}`] },
          askPlace ? { value: t, why: "That is the time of the meeting. The place was asked for.", mistake: "axes-swapped", work: [`t = ${num(t)}`] } : { value: x, why: "That is the place of the meeting. The time was asked for.", mistake: "axes-swapped", work: [`${v} × ${num(t)} = ${num(x)}`] },
        ],
        typed: { unit: askPlace ? "light-years" : "years", hint: `Write the place of each at time t. ${b}'s time runs only from ${late} on.` },
        solution: [`At time t ${a} is at ${v} t.`, `${b} starts at ${D} and has been flying for t − ${late} years: ${D} − ${u} (t − ${late}) = ${num(D + u * late)} − ${u} t.`, `They meet when ${v} t = ${num(D + u * late)} − ${u} t. ${Math.abs(v + u - 1) < 1e-9 ? "" : `So ${num(v + u)} t = ${num(D + u * late)}. `}That makes t = ${years(t)}.`, `The place is ${v} × ${num(t)} = ${lights(x)} from the Earth.`],
        sense: `Check it from the station: ${b} has flown ${u} × ${num(t - late)} = ${num(u * (t - late))} light-years, and ${num(x)} + ${num(u * (t - late))} = ${D}.`,
        proof: () => { let now = 0, pa = 0, pb: number = D; const d = 0.001; while (pa < pb) { now += d; pa += v * d; if (now > late) pb -= u * d; } return askPlace ? pa : now; },
      };
    },
  },
  {
    id: "mixing", name: "Where and when for the crew",
    spot: "You know the place and time of something, and a ship passes. Where, when or in which order did it happen for its crew? Or the question is what \"now\" means far away.",
    teach: [
      "Start with time alone. You say that two lamps, one here and one far ahead, flash together. How do the crew of a ship check that? They sit in the middle and wait for the light. But they fly toward the lamp ahead, so its light has a shorter way to them. For them light has speed 1 from both sides. So they must conclude that the lamp ahead flashed first.",
      "How much first? The rule says it: for every light-year ahead their time falls behind yours by v, and the whole is stretched by 1/√(1 − v²). So the piece v x is not a correction for some trick of seeing. It says that \"at the same time\" is a different line on the map for them.",
      "The place works in the same way. For every year that passes the ship moves on by v, so v t comes off your distance. Then the same stretch.",
      "Remember the two as one sentence. Take off v times the other one, then divide by the root: X = (x − v t)/√(1 − v²), T = (t − v x)/√(1 − v²). If you go back from their numbers to yours, the ship flies the other way around, so the minus becomes a plus.",
    ],
    see: {
      demo: { plot: "spacetime" },
      guess: "Set the speed to 0.5 and look at the traveler's \"now\" line. How high is it at place 2? What does that say about something that happens there one year from now?",
      saw: "At place 2 it is at 1 year. So what happens there one year from now is \"now\" for the traveler at the moment of leaving. At place −1 the line is at −0.5: behind the traveler, their \"now\" lies in what is past for you.",
    },
    plan: [
      "Write down x and t, with signs. Ahead of the ship is plus, behind it is minus.",
      "Work out the root √(1 − v²).",
      "For the place take off v t, for the time take off v x. Then divide by the root.",
      "For two events mix each one, or put their differences into the same rule.",
      "Check: T² − X² must be the same as t² − x².",
    ],
    say: {
      ask: "You say two lamps flash together. A crew says that the front one was first. Is it only because the light of the front one reaches them earlier?",
      points: ["No, both of you have already allowed for the time light needs", "For the crew light has the same speed from both sides", "Their clocks along the ship are set by their own light signals", "So \"at the same time\" is a different line on the map for them"],
      model: "No. It is not about what they see first. Everyone subtracts the time the light was on its way. But each sets the clocks by light signals of their own, with light at speed 1 as seen from their own ship. When I have done my sums, the two flashes come out together. When they have done theirs, the front one comes out earlier. There is no way to say who has the real \"now\", because far away there is no such thing.",
    },
    step: "The rule for mixing",
    before: { lesson: "special-relativity", what: "why clocks along a moving train disagree, and where the Lorentz rule comes from" },
    make: (r, level): Made | null => {
      const v = r.pick([0.6, 0.6, 0.8, 0.8, 0.28, 0.96, 0.5, 0.4]), s = S(v);
      if (level === 1) {
        const x = r.int(1, 12), t = r.int(1, 15), { X, T } = mix(v, x, t), time = r.chance(0.5), value = time ? T : X, top = time ? t - v * x : x - v * t;
        if (Math.abs(top) < 0.3) return null;
        const [what, verb] = r.pick([["a lamp", "flashes"], ["a star", "explodes"], ["a beacon", "sends a signal"], ["a rocket", "is launched"]] as const);
        return {
          question: `A ship flies past you at ${v} of light speed, and you both set your clocks to 0. ${capital(years(t))} later, at a place ${lights(x)} ahead, ${what} ${verb}, all by your reckoning. ${time ? "At what time does that happen for the crew, in years? Before 0 counts as minus." : "How far ahead of the ship does that happen for the crew, in light-years? Behind the ship counts as minus."}`,
          right: { value, why: time ? `T = (${t} − ${v} × ${x})/${num(s, 4)} = ${num(top)} / ${num(s, 4)} = ${num(T)}.` : `X = (${x} − ${v} × ${t})/${num(s, 4)} = ${num(top)} / ${num(s, 4)} = ${num(X)}.${X < 0 ? " The minus sign says that it is behind the ship." : ""}` },
          wrong: [
            { value: time ? t / s : x / s, why: time ? "You used only the stretch. The crew's clocks at that place are also set differently: v x has to come off." : "You used only the stretch. The ship has moved on in the meantime: v t has to come off.", mistake: "one-part-only", work: [`${time ? t : x} / ${num(s, 4)} = ${num(time ? t / s : x / s)}`] },
            { value: top, why: "The mixing is right. The division by the root is still missing.", mistake: "stopped-early", work: [time ? `${t} − ${num(v * x)} = ${num(top)}` : `${x} − ${num(v * t)} = ${num(top)}`] },
            { value: time ? (t + v * x) / s : (x + v * t) / s, why: "The sign in the middle is turned over. Plus is for the way back, from the crew's numbers to yours.", mistake: "wrong-way", work: [time ? `(${t} + ${num(v * x)}) / ${num(s, 4)} = ${num((t + v * x) / s)}` : `(${x} + ${num(v * t)}) / ${num(s, 4)} = ${num((x + v * t) / s)}`] },
            { value: time ? t : x, why: time ? "That is your time. The crew's clocks run differently and are set differently." : "That is your distance. The ship has moved, and its rulers are not like yours.", mistake: "one-time-for-all", work: [`${time ? t : x} for both`] },
          ],
          typed: { unit: time ? "years" : "light-years", hint: time ? "T = (t − v x)/√(1 − v²)." : "X = (x − v t)/√(1 − v²). Behind the ship counts as minus." },
          solution: [`${rootLine(v)}.`, time ? `Take off v x: ${t} − ${v} × ${x} = ${num(top)}.` : `Take off v t, the way the ship has gone: ${x} − ${v} × ${t} = ${num(top)}.`, `Divide by the root: ${num(top)} / ${num(s, 4)} = ${time ? years(value) : lights(value)}.`],
          sense: `Check with the interval: for you ${t}² − ${x}² = ${num(t * t - x * x)}, for the crew ${br(T, 5)}² − ${br(X, 5)}² = ${num(t * t - x * x)} as well.`,
          proof: () => (time ? byRadar(v, x, t).T : byRadar(v, x, t).X),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2), D = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20]);
        if (kind === 0) {
          const far = (v * D) / s, words = (n: number) => (n === 0 ? "At the same moment, for them as well" : `${n < 0 ? "Earlier" : "Later"} than the other one, by ${years(Math.abs(n))}`), front = r.pick(["star", "beacon", "lamp"]), side = r.chance(0.5) ? -1 : 1, asked = side < 0 ? "the one ahead of the ship" : "the one behind the ship";
          return {
            question: `Two ${front}s float ${lights(D)} apart, and by your clocks they flash at the same moment. A ship is between them and flies from the one toward the other at ${v} of light speed. When does ${asked} flash for the crew?`,
            right: { text: words(side * far), value: side * far, why: `For two events mix the differences: (0 − ${v} × ${side < 0 ? D : `(−${D})`})/${num(s, 4)} = ${num(side * far)}. ${side < 0 ? "The minus sign says earlier." : "Above zero means later."}` },
            wrong: [
              { text: words(0), value: 0, why: "\"The same moment\" holds for you. At places that lie apart along the flight the crew have another \"now\".", mistake: "one-time-for-all", work: ["t = 0 for both, so T = 0 for both"] },
              { text: words(-side * far), value: -side * far, why: `The size is right. But the crew fly toward the one ahead, and for them that one is the earlier one: t − v x is below zero.`, mistake: "wrong-way", work: [`${v} × ${D} / ${num(s, 4)} = ${num(far)}`] },
              { text: words(side * v * D), value: side * v * D, why: "The mixing is right. The division by the root is still missing.", mistake: "stopped-early", work: [`${v} × ${D} = ${num(v * D)}`] },
            ],
            solution: [`Between the two flashes there are 0 years and ${lights(D)} for you. Differences mix by the same rule: T = (t − v x)/√(1 − v²).`, `From the one behind to the one ahead x is +${D}. So T = (0 − ${v} × ${D}) / ${num(s, 4)} = ${num(-v * D)} / ${num(s, 4)} = ${num(-far)}.`, `So for the crew the one ahead flashes ${num(far)} years earlier than the one behind${side < 0 ? "" : ", and the one behind that much later"}.`],
            sense: "They fly toward the one ahead and meet its light sooner. As light has speed 1 for them too, they conclude that it was sent sooner.",
            proof: () => { const here = byRadar(v, -0.3 * D, 0).T, ahead = byRadar(v, 0.7 * D, 0).T; return side < 0 ? ahead - here : here - ahead; },
          };
        }
        if (kind === 1) {
          const [world, far, unit] = r.pick([["Mars", 4, "minutes"], ["Mars", 12, "minutes"], ["Mars", 20, "minutes"], ["Jupiter", 40, "minutes"], ["Saturn", 80, "minutes"], ["Neptune", 250, "minutes"], ["Proxima Centauri", 4.2, "years"], ["Sirius", 8.6, "years"]] as const), away = r.chance(0.35), u = r.pick([0.1, 0.2, 0.3, 0.5, 0.6, 0.8]), shift = u * far;
          return {
            question: `${world} is ${num(far)} light-${unit} away. A ship passes the Earth at ${u} of light speed, flying ${away ? "straight away from" : "straight toward"} ${world}. By your clocks, how many ${unit} ${away ? "in the past" : "in the future"} lies the moment on ${world} that the crew call "now", just as they pass you?`,
            right: { value: shift, why: `Their "now" is the line t = v x on your map. At ${world} that is ${u} × ${num(far)} = ${num(shift)} ${unit} ${away ? "lower" : "higher"} than your own "now".` },
            wrong: [
              { value: shift / S(u), why: "You divided by the root. That belongs to the crew's own clocks. Here your clocks are asked for, and on your map the line is t = v x.", mistake: "one-part-only", work: [`${num(shift)} / ${num(S(u), 4)} = ${num(shift / S(u))}`] },
              { value: far, why: `That is how long light needs. "Now" has nothing to do with when the news arrives.`, mistake: "light-needs-time", work: [`${num(far)} light-${unit}, ${num(far)} ${unit}`] },
              { value: far / u, why: "That is how long the ship needs to get there. The question is about the moment they call \"now\".", mistake: "axes-swapped", work: [`${num(far)} / ${u} = ${num(far / u)}`] },
            ],
            typed: { unit, hint: "Which events have T = 0? On your map that is a tilted line." },
            solution: [`For the crew "now" means T = 0, and T = (t − v x)/√(1 − v²).`, `That is zero when t = v x. So on your map their "now" is a line that climbs in the direction of their flight.`, `${world} is at x = ${away ? "−" : ""}${num(far)}, so t = ${u} × ${away ? `(−${num(far)})` : num(far)} = ${away ? "−" : ""}${num(shift)} ${unit}.`],
            sense: `Light needs ${num(far)} ${unit} for this distance. So nobody on the Earth could know anything about that moment yet, and no harm is done.`,
            proof: () => Math.abs(solve((when) => byRadar(u, away ? -far : far, when).T, -far, far)),
          };
        }
        const x1 = r.int(1, 6), t1 = r.int(1, 6), dx = r.int(1, 8), dt = r.int(1, 10), sign = r.chance(0.35) ? -1 : 1, DX = sign * dx, x2 = x1 + DX, t2 = t1 + dt, T = (dt - v * DX) / s, X = (DX - v * dt) / s, time = r.chance(0.6), value = time ? T : Math.abs(X), top = time ? dt - v * DX : DX - v * dt;
        if (Math.abs(top) < 0.25 || (time && T < 0)) return null;
        return {
          question: `For you, a first flash happens at place ${x1} and time ${t1}, and a second one at place ${num(x2)} and time ${t2}, in light-years and years. A ship flies in the plus direction at ${v} of light speed. How far apart are the two flashes for the crew, in ${time ? "years" : "light-years"}?`,
          right: { value, why: time ? `Between them lie ${years(dt)} and ${lights(DX)}. So (${dt} − ${v} × ${br(DX)})/${num(s, 4)} = ${years(T)}.` : `Between them lie ${lights(DX)} and ${years(dt)}. So (${num(DX)} − ${v} × ${dt})/${num(s, 4)} = ${num(X)}, and the size of that is ${num(value)}.` },
          wrong: [
            { value: time ? dt : dx, why: time ? "That is what lies between them for you." : "That is what lies between them for you. For the crew some of the time is mixed in.", mistake: "one-time-for-all", work: [time ? `${t2} − ${t1} = ${dt}` : `The places are ${dx} apart`] },
            { value: time ? dt / s : dx / s, why: "You used only the stretch. The other part, v times the other difference, is missing.", mistake: "one-part-only", work: [`${time ? dt : dx} / ${num(s, 4)} = ${num(time ? dt / s : dx / s)}`] },
            { value: Math.abs(top), why: "The mixing is right. The division by the root is still missing.", mistake: "stopped-early", work: [time ? `${dt} − ${v} × ${br(DX)} = ${num(top)}` : `${num(DX)} − ${v} × ${dt} = ${num(top)}`, ...(top < 0 ? [`Without the sign: ${num(-top)}`] : [])] },
            { value: Math.abs(time ? dt + v * DX : DX + v * dt) / s, why: "The sign in the middle is turned over.", mistake: "wrong-way", work: [time ? `(${dt} + ${v} × ${br(DX)}) / ${num(s, 4)} = ${num((dt + v * DX) / s)}` : `(${num(DX)} + ${v} × ${dt}) / ${num(s, 4)} = ${num((DX + v * dt) / s)}`, ...((time ? dt + v * DX : DX + v * dt) < 0 ? [`Without the sign: ${num(Math.abs(time ? dt + v * DX : DX + v * dt) / s)}`] : [])] },
          ],
          typed: { unit: time ? "years" : "light-years", hint: "First the differences: how many light-years and how many years lie between the two for you? They mix by the same rule." },
          solution: [`Differences mix like places and times. For you they are ${num(x2)} − ${x1} = ${lights(DX)} and ${t2} − ${t1} = ${years(dt)}.`, `${rootLine(v)}.`, time ? `For the time take off v times the distance: ${dt} − ${v} × ${br(DX)} = ${num(top)}.` : `For the distance take off v times the time: ${num(DX)} − ${v} × ${dt} = ${num(top)}.`, `Divide by the root: ${num(top)} / ${num(s, 4)} = ${num(time ? T : X)}.${!time && X < 0 ? " The minus only says that for the crew the second one lies farther back." : ""}`],
          sense: `Check the interval: ${dt}² − ${br(DX)}² = ${num(dt * dt - dx * dx)}, and for the crew ${br(T, 5)}² − ${br(X, 5)}² = ${num(dt * dt - dx * dx)} too.`,
          proof: () => { const p = byRadar(v, x1, t1), q = byRadar(v, x2, t2); return time ? q.T - p.T : Math.abs(q.X - p.X); },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const X = r.int(1, 10), T = r.int(1, 12), back = r.chance(0.3), Xs = back ? -X : X, x = (Xs + v * T) / s, t = (T + v * Xs) / s, time = r.chance(0.5), value = time ? t : x, top = time ? T + v * Xs : Xs + v * T;
        if (Math.abs(top) < 0.3) return null;
        return {
          question: `A ship flies past you in the plus direction at ${v} of light speed, and all clocks are set to 0. The crew report: "${capital(years(T))} later there was a flash ${lights(X)} ${back ? "behind" : "ahead of"} us", by their own clocks and rulers. ${time ? "At what time was it for you, in years? Before 0 counts as minus." : "At what place was it for you, in light-years from yourself? Plus is the way the ship flies."}`,
          right: { value, why: `Now the way goes from their numbers to yours, so the sign turns: ${time ? `(${T} + ${v} × ${br(Xs)})` : `(${num(Xs)} + ${v} × ${T})`}/${num(s, 4)} = ${num(value)}.` },
          wrong: [
            { value: (time ? T - v * Xs : Xs - v * T) / s, why: "You used the rule from your numbers to theirs. For the crew it is you who move, backward. So the sign turns around.", mistake: "wrong-way", work: [time ? `(${T} − ${v} × ${br(Xs)}) / ${num(s, 4)} = ${num((T - v * Xs) / s)}` : `(${num(Xs)} − ${v} × ${T}) / ${num(s, 4)} = ${num((Xs - v * T) / s)}`] },
            { value: time ? T / s : Xs / s, why: time ? "That would be right for their own clock in the ship. But the flash was not in the ship." : "You used only the stretch. The ship has also moved on.", mistake: "one-part-only", work: [`${num(time ? T : Xs)} / ${num(s, 4)} = ${num(time ? T / s : Xs / s)}`] },
            { value: top, why: "The mixing is right. The division by the root is still missing.", mistake: "stopped-early", work: [`${time ? `${T} + ${v} × ${br(Xs)}` : `${num(Xs)} + ${v} × ${T}`} = ${num(top)}`] },
          ],
          typed: { unit: time ? "years" : "light-years", hint: "Seen from the ship you are the one who moves, backward at v. What does that do to the sign in the rule?" },
          solution: [`Their numbers are X = ${num(Xs)} and T = ${T}. For them you fly backward, so v has the other sign in the rule.`, `${rootLine(v)}.`, time ? `t = (T + v X)/${num(s, 4)} = (${T} + ${v} × ${br(Xs)}) / ${num(s, 4)} = ${num(top)} / ${num(s, 4)} = ${years(t)}.` : `x = (X + v T)/${num(s, 4)} = (${num(Xs)} + ${v} × ${T}) / ${num(s, 4)} = ${num(top)} / ${num(s, 4)} = ${lights(x)}.`],
          sense: `Go back to check: from ${num(x, 4)} and ${num(t, 4)} the usual rule leads to ${num(Xs)} and ${T} again.`,
          // Try places and times until light signals from the ship give the numbers of the crew. Near light speed the guesses close in slowly.
          proof: () => { let gx = 0, gt = 0; for (let i = 0; i < 2500; i++) { const got = byRadar(v, gx, gt); gx += (Xs - got.X) * 0.3 * s; gt += (T - got.T) * 0.3 * s; } return time ? gt : gx; },
        };
      }
      if (kind === 1) {
        const L = r.pick([100, 200, 300, 400, 500, 600]), u = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8]), behind = (u * L) / 0.3, front = r.chance(0.5);
        return {
          question: `A ship is ${L} m long by the crew's own rulers. They have set the clock at its front and the clock at its back so that both agree for them. The ship flies past you at ${u} of light speed. At one moment of yours the ${front ? "back" : "front"} clock shows exactly 0. What does the ${front ? "front" : "back"} clock show at that same moment of yours, in billionths of a second? If it has not reached 0 yet, that counts as minus. Light needs 1 billionth of a second for 0.3 m.`,
          right: { value: front ? -behind : behind, why: `The clock farther forward is behind by v L. In time units L is ${L} / 0.3 = ${num(L / 0.3, 4)}, and ${u} times that is ${num(behind)}.` },
          wrong: [
            { value: front ? behind : -behind, why: "The size is right. But the clock in front is the one that is behind.", mistake: "wrong-way", work: [`${num(front ? behind : -behind)}`] },
            { value: 0, why: "For the crew the two agree. For you they do not, because \"the same moment\" is a different line on the map for you.", mistake: "one-time-for-all", work: ["Both show 0"] },
            { value: ((front ? -1 : 1) * behind) / S(u), why: "You divided by the root. L is given by the crew's own rulers, and then the clocks differ by v L, with nothing else.", mistake: "one-part-only", work: [`${num(front ? -behind : behind)} / ${num(S(u), 4)} = ${num((front ? -behind : behind) / S(u))}`] },
            { value: ((front ? -1 : 1) * L) / 0.3, why: "That is the time light needs along the ship. It still has to be multiplied by v.", mistake: "stopped-early", work: [`${L} / 0.3 = ${num(L / 0.3)}`, ...(front ? [`The front clock is behind by that: ${num(-L / 0.3)}`] : [])] },
          ],
          typed: { unit: "billionths of a second", hint: "The farther forward a clock sits, the more it is behind for you: by v L, with L in the crew's rulers. Turn the length into a time first." },
          solution: [`Measure length and time alike: ${L} m is as far as light goes in ${L} / 0.3 = ${num(L / 0.3, 4)} billionths of a second.`, `At one time t of yours the crew's clocks show T, and t = (T + v X)/√(1 − v²). So T + v X is the same for all of them at that moment.`, `The ${front ? "front clock has an X that is larger by L, so its T is smaller" : "back clock has an X that is smaller by L, so its T is larger"} by v L = ${u} × ${num(L / 0.3, 4)} = ${num(behind)}.`, `So the ${front ? "front" : "back"} clock shows ${num(front ? -behind : behind)}.`],
          sense: "Neither clock is wrong. They were set by light signals on board, and for you the ship flew on while these signals were on their way.",
          // Find the place on your map, at your time 0, that lies on the line of the other clock.
          proof: () => { const X = ((front ? 1 : -1) * L) / 0.3, x = solve((q) => byRadar(u, q, 0).X - X, -5000, 5000); return byRadar(u, x, 0).T; },
        };
      }
      const x = r.int(4, 15), t = r.int(1, 12), v0 = r.pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8]), T = (t - v0 * x) / S(v0), value = T;
      if (t >= x || Math.abs(t - v0 * x) < 0.4) return null;
      const say = (n: number) => `${n > 0 ? "After" : "Before"} A, by ${years(Math.abs(n))}`;
      return {
        question: `For you, event A happens here and now, and event B happens ${lights(x)} away, ${years(t)} later. A ship passes you just now and flies toward the place of B at ${v0} of light speed. When does B happen for the crew?`,
        right: { text: say(value), value, why: `T = (${t} − ${v0} × ${x})/${num(S(v0), 4)} = ${num(T)}. ${T < 0 ? "Below zero, so for them B comes first." : "Above zero, so B is still the later one."}` },
        wrong: [
          { text: say(-value), value: -value, why: `The size is right, but look at the sign of t − v x: ${t} − ${num(v0 * x)} is ${T < 0 ? "below" : "above"} zero.`, mistake: "wrong-way", work: [`${num(Math.abs(t - v0 * x))} / ${num(S(v0), 4)} = ${num(Math.abs(T))}`] },
          { text: say(t / S(v0)), value: t / S(v0), why: "You used only the stretch. B is far away, so v x counts a lot.", mistake: "one-part-only", work: [`${t} / ${num(S(v0), 4)} = ${num(t / S(v0))}`] },
          { text: say(t), value: t, why: "That is your time. For the crew the clocks out there are set differently.", mistake: "one-time-for-all", work: [`${years(t)} for everyone`] },
          { text: say((t + v0 * x) / S(v0)), value: (t + v0 * x) / S(v0), why: "The ship flies toward the place of B, so v x comes off. You added it.", mistake: "wrong-way", work: [`(${t} + ${num(v0 * x)}) / ${num(S(v0), 4)} = ${num((t + v0 * x) / S(v0))}`] },
        ],
        solution: [`Put A at place 0 and time 0, for you and for the crew. B is at x = ${x} and t = ${t}.`, `${rootLine(v0)}.`, `T = (${t} − ${v0} × ${x})/${num(S(v0), 4)} = ${num(t - v0 * x)} / ${num(S(v0), 4)} = ${num(T)}.`, T < 0 ? "The minus sign means before A. For the crew the order is the other way around." : "Above zero means after A. A faster ship could turn the order around, this one does not."],
        sense: `Light needs ${years(x)} from the one place to the other, and there are only ${t}. So neither can have caused the other, and the order is free.`,
        proof: () => byRadar(v0, x, t).T,
      };
    },
  },
  {
    id: "interval", name: "The interval and a clock that goes along",
    spot: "A time and a distance between two events are given, and you want the time on a clock that was at both. Or what one person measures is to be found from what another one does.",
    teach: [
      "Every clock has a counter, like the counter for kilometers in a car. The car's counter does not ask how far apart two towns are. It counts the road that was really driven. A clock that you carry counts the time along your own road through space-time.",
      "How much does it count? Take what the map says, the years up and the light-years across. Square both, subtract, take the root. With 5 up and 3 across the clock counts √(25 − 9) = 4. Standing still costs nothing: 5 up and 0 across give the full 5. Light has as much across as up, and it counts nothing at all.",
      "Everybody who looks finds the same number on that clock, since they all look at the same clock. So t² − x² must be the same for all, though each has their own t and their own x. That is why it can lead you from the numbers of one person to those of another.",
      "On a trip with bends take each straight piece by itself, and add up the times. Each piece loses something to the distance. So of all clocks that are at both ends, the one that went straight has counted the most.",
    ],
    see: {
      demo: { plot: "spacetime" },
      guess: "The curve marks where a clock that left you at time 0 reads 1 year. Where does it start for a clock that does not move? Set the speed to 0.8. How much time has gone by for you when the traveler's clock reads 1 year?",
      saw: "For the clock at rest it starts at 1 year, straight up. At 0.8 you have 1.67 years and the traveler is 1.33 light-years away. And √(1.67² − 1.33²) is 1 again, up to the rounding. Every point of the curve has the same interval, 1.",
    },
    plan: [
      "Find the time and the distance between the two events, both from the same observer.",
      "Square both and subtract: t² − x².",
      "If it is positive, its root is the time on a clock that goes steadily from the one to the other.",
      "On a trip with bends do this for each straight piece, then add up.",
      "If somebody else's numbers are asked, set their T² − X² equal to it.",
    ],
    say: {
      ask: "On paper the straight line is the shortest. Why does the straight path in space-time take the most time?",
      points: ["Distance is subtracted here and not added", "Someone who goes steadily has a map on which the own line goes straight up", "Every detour has some distance in it, and that is taken off", "So a clock with a bend in its path always counts less"],
      model: "Because the distance comes with a minus sign. Take the person who goes steadily from the first meeting to the second. On that person's own map nothing goes sideways, so nothing is taken off, and all the time counts. Anyone else has to go away and come back. Each bit of their way has some distance in it, and that is subtracted. So their clock counts less, whatever the detour looks like.",
    },
    step: "What the number tells you",
    before: { lesson: "relativistic-energy", what: "the traveling twin, who comes home younger" },
    make: (r, level): Made | null => {
      /** The time on a clock that goes steadily, by letting signals tell it: it leaves with the start and meets the flash from the end at once. */
      const carried = (t: number, x: number) => byRadar(x / t, x, t).T;
      if (level === 1) {
        const [x0, own0, t0] = r.pick(sides), k = r.pick([1, 1, 2, 0.5, 0.1]), x = x0 * k, t = t0 * k, own = own0 * k;
        const [who, what] = r.pick([["A ship", "flies steadily"], ["A probe", "coasts steadily"], ["A signal buoy", "drifts steadily"], ["A crew", "travels steadily"]] as const);
        return {
          question: `By our clocks and rulers ${who.toLowerCase()} ${what} for ${lights(x)} in ${years(t)}. How many years go by on board?`,
          right: { value: own, why: `√(${num(t)}² − ${num(x)}²) = √${num(own * own, 5)} = ${num(own)} years.` },
          wrong: [
            { value: Math.hypot(t, x), why: "You added the squares, as on paper. In space-time the distance is subtracted.", mistake: "like-on-paper", work: [`√(${num(t)}² + ${num(x)}²) = ${num(Math.hypot(t, x))}`] },
            { value: t - x, why: "You subtracted, but without the squares and without the root.", mistake: "power-left-out", work: [`${num(t)} − ${num(x)} = ${num(t - x)}`] },
            { value: own * own, why: "That is the interval. Its root is the time.", mistake: "stopped-early", work: [`${num(t)}² − ${num(x)}² = ${num(own * own, 5)}`] },
            { value: t, why: "That is the time by our clocks. The clock on board counts less.", mistake: "one-time-for-all", work: [`${years(t)} for everyone`] },
          ],
          typed: { unit: "years", hint: "On board the whole trip happens at one place. So the interval t² − x² is the time on board, squared." },
          solution: [`Between start and end there ${num(t) === "1" ? "is" : "are"} ${years(t)} and ${lights(x)}. The interval is ${num(t)}² − ${num(x)}² = ${num(t * t, 5)} − ${num(x * x, 5)} = ${num(own * own, 5)}.`, `On board both events happen in the same place, so there the distance is 0, and the interval is the time on board, squared.`, `The time on board is √${num(own * own, 5)} = ${num(own)} years.`],
          sense: `The slow clock says the same. The speed is ${num(x / t, 4)}, and ${num(t)} × √(1 − ${num(x / t, 4)}²) = ${num(own)}.`,
          proof: () => carried(t, x),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2), [x0, own0, t0] = r.pick(sides), k = r.pick([1, 1, 2]), x = x0 * k, t = t0 * k, own = own0 * k;
        if (kind === 0) {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} wants to fly to a star ${lights(x)} away, at a steady speed, and age only ${years(own)} on the way. How many years will the trip take by the clocks on the Earth?`,
            right: { value: t, why: `t² − ${x}² must be ${own}². So t = √(${own * own} + ${x * x}) = ${t} years.` },
            wrong: [
              { value: own + x, why: "You added the two plainly. It is their squares that belong together.", mistake: "power-left-out", work: [`${own} + ${x} = ${own + x}`] },
              { value: Math.sqrt(Math.abs(x * x - own * own)), why: `You subtracted. But the ${own} years are the root of the interval already, so the distance has to be added back.`, mistake: "wrong-way", work: [`√|${own}² − ${x}²| = ${num(Math.sqrt(Math.abs(x * x - own * own)))}`] },
              { value: x, why: `Light would need ${x} years. ${who} is slower than light.`, mistake: "one-part-only", work: [`${x} light-years, ${x} years`] },
              { value: own, why: "That is the time on board. The clocks on the Earth count more.", mistake: "one-time-for-all", work: [`${own} years for everyone`] },
            ],
            typed: { unit: "years", hint: "The time on board is √(t² − x²). Which of the three numbers is missing?" },
            solution: [`The time on board is the root of the interval: √(t² − ${x}²) = ${own}.`, `Square both sides: t² − ${x * x} = ${own * own}.`, `So t² = ${own * own} + ${x * x} = ${t * t}, and t = ${t} years.`],
            sense: `The speed is ${x} / ${t} = ${num(x / t)} of light speed. ${own < x ? "The time on board is less than the light-years, and still nothing was faster than light." : "It is below 1, as it must be."}`,
            proof: () => solve((q) => carried(q, x) - own, x * 1.0001, 100 * t),
          };
        }
        const v = r.pick([0.6, 0.8, 0.28, 0.5]), { X, T } = mix(v, x, t), far = Math.abs(X), paper = t * t + x * x - far * far;
        if (kind === 1) {
          if (far < 0.5 || T < 0.5) return null;
          return {
            question: `Two events lie ${years(t)} and ${lights(x)} apart for you. The crew of a passing ship find that they lie ${lights(far, 4)} apart. How many years apart are they for the crew?`,
            right: { value: T, why: `The interval is ${t}² − ${x}² = ${own * own} for both of you. So T² = ${own * own} + ${num(far, 4)}², and T = ${num(T)}.` },
            wrong: [
              { value: t, why: "That is your time. Whoever finds another distance also finds another time.", mistake: "one-time-for-all", work: [`${t} years for both`] },
              { value: own, why: "That is the time on a clock that was at both events. For it the distance would be 0, and for this crew it is not.", mistake: "stopped-early", work: [`√(${t}² − ${x}²) = ${own}`] },
              ...(paper > 1 ? [{ value: Math.sqrt(paper), why: "You kept t² + x² the same, as on paper. In space-time it is t² − x² that stays.", mistake: "like-on-paper", work: [`${t}² + ${x}² = ${t * t + x * x}`, `√(${t * t + x * x} − ${num(far, 4)}²) = ${num(Math.sqrt(paper))}`] }] : []),
              { value: Math.abs(t - x + far), why: "You kept t − x the same. The squares are missing.", mistake: "power-left-out", work: [`${t} − ${x} = ${t - x}`, `${t - x} + ${num(far, 4)} = ${num(t - x + far)}`] },
            ],
            typed: { unit: "years", hint: "On which number do you and the crew agree?" },
            solution: [`For you the interval is ${t}² − ${x}² = ${t * t} − ${x * x} = ${own * own}.`, `The crew find the same: T² − ${num(far, 4)}² = ${own * own}.`, `So T² = ${own * own} + ${num(far * far, 4)} = ${num(T * T, 5)}, and T = ${num(T)} years.`],
            sense: `It cannot be less than ${own} years, for that is what a clock shows for which nothing but time lies between the two.`,
            proof: () => { const u = solve((w) => Math.abs(mix(w, x, t).X) - far, X > 0 ? 0 : x / t, X > 0 ? x / t : 0.99999); return byRadar(u, x, t).T; },
          };
        }
        const gap = x0 * k, less = own0 * k, dist = t0 * k;
        return {
          question: `Two events lie ${lights(dist)} apart for you, and ${years(gap)}. Not even light could be at both. Some ship flies just so that for its crew both happen at the same moment. How far apart are the two events for that crew, in light-years?`,
          right: { value: less, why: `The interval is ${gap}² − ${dist}² = ${num(gap * gap - dist * dist)}. For that crew the time is 0, so their distance squared is ${less * less}, and the distance ${less}.` },
          wrong: [
            { value: Math.hypot(dist, gap), why: "You added the squares. In space-time they are subtracted.", mistake: "like-on-paper", work: [`√(${dist}² + ${gap}²) = ${num(Math.hypot(dist, gap))}`] },
            { value: dist - gap, why: "You subtracted without the squares and without the root.", mistake: "power-left-out", work: [`${dist} − ${gap} = ${dist - gap}`] },
            { value: dist, why: "That is your distance. For them some of your time is mixed into it.", mistake: "one-part-only", work: [`${dist} light-years for both`] },
            { value: less * less, why: "That is the square of the distance. The root is still missing.", mistake: "stopped-early", work: [`${dist}² − ${gap}² = ${less * less}`] },
          ],
          typed: { unit: "light-years", hint: "For that crew T = 0. What does T² − X² = t² − x² then say about X?" },
          solution: [`For you the interval is t² − x² = ${gap * gap} − ${dist * dist} = ${num(gap * gap - dist * dist)}. It is below zero: more distance than time.`, `The crew find the same number, and for them T = 0. So 0 − X² = ${num(gap * gap - dist * dist)}.`, `X² = ${less * less}, and X = ${less} light-years.`],
          sense: `The ship flies at t/x = ${gap}/${dist} = ${num(gap / dist)} of light speed. Everyone else finds a larger distance than ${less}.`,
          proof: () => { const u = solve((w) => byRadar(w, dist, gap).T, 0, 0.9999); return Math.abs(byRadar(u, dist, gap).X); },
        };
      }
      const kind = r.pick([0, 0, 0, 0, 0, 1, 2]), [a, b] = r.some(PEOPLE, 2);
      if (kind === 0) {
        const TRIPS = [...sides, [12, 35, 37], [35, 12, 37], [10, 24, 26], [16, 30, 34], [30, 16, 34]] as const;
        const [x1, o1, t1] = r.pick(TRIPS), [x2, o2, t2] = r.pick(TRIPS), k = r.pick([1, 2]), k2 = (k * x1) / x2;
        const T2 = t2 * k2, O2 = o2 * k2, out = k * x1, T1 = k * t1, O1 = k * o1, total = O1 + O2, home = T1 + T2, younger = r.chance(0.15), value = younger ? home - total : total;
        if (!Number.isInteger(T2 * 4) || !Number.isInteger(O2 * 4) || Math.abs(T1 - T2) < 0.2 || home > 90) return null;
        return {
          question: `${a} flies to a star ${lights(out)} away. The way there takes ${years(T1)} by our clocks. The way back is ${T2 > T1 ? "slower" : "faster"} and takes ${years(T2)}. ${younger ? `How many years younger is ${a} at the meeting than the twin ${b}, who stayed at home?` : `How many years has ${a} aged on the whole trip?`}`,
          right: { value, why: `Out √(${T1}² − ${out}²) = ${num(O1)}, back √(${num(T2)}² − ${out}²) = ${num(O2)}. Together ${num(total)} years${younger ? `, against ${num(home)} at home` : ""}.` },
          wrong: younger ? [
            { value: total, why: `That is how much ${a} has aged. The difference to ${b} was asked for.`, mistake: "stopped-early", work: [`${num(O1)} + ${num(O2)} = ${num(total)}`] },
            { value: T1 - O1, why: "That is only what was lost on the way out.", mistake: "one-part-only", work: [`${T1} − ${num(O1)} = ${num(T1 - O1)}`] },
            { value: 2 * out, why: "You took the light-years off plainly. The squares and the root are missing.", mistake: "power-left-out", work: [`${lights(out)} each way, so ${out} years lost each way`, `2 × ${out} = ${2 * out}`] },
          ] : [
            { value: Math.sqrt(home * home - 4 * out * out), why: "You took the whole trip in one go. But the line has a bend, so each half has to be worked out by itself.", mistake: "one-part-only", work: [`√(${num(home)}² − ${2 * out}²) = ${num(Math.sqrt(home * home - 4 * out * out))}`] },
            { value: home, why: `That is what ${b} at home has aged.`, mistake: "one-time-for-all", work: [`${T1} + ${num(T2)} = ${num(home)}`] },
            { value: Math.hypot(T1, out) + Math.hypot(T2, out), why: "You added the squares, as on paper. In space-time they are subtracted.", mistake: "like-on-paper", work: [`√(${T1}² + ${out}²) + √(${num(T2)}² + ${out}²) = ${num(Math.hypot(T1, out) + Math.hypot(T2, out))}`] },
            { value: O1, why: "That is only the way out.", mistake: "one-part-only", work: [`√(${T1}² − ${out}²) = ${num(O1)}`] },
          ],
          typed: { unit: "years", hint: "The line on the map has a bend. Take each half by itself." },
          solution: [`The way out: ${T1} up and ${out} across. √(${T1}² − ${out}²) = √${num(O1 * O1, 6)} = ${num(O1)} years on board.`, `The way back: ${num(T2)} up and ${out} across, only the other way. √(${num(T2)}² − ${out}²) = √${num(O2 * O2, 6)} = ${num(O2)} years.`, `Together ${num(O1)} + ${num(O2)} = ${num(total)} years.`, ...(younger ? [`At home ${T1} + ${num(T2)} = ${num(home)} years have gone by. The difference is ${num(value)}.`] : [])],
          sense: `The straight line of ${b} counts ${num(home)}, the bent one of ${a} only ${num(total)}. Every detour costs.`,
          proof: () => { const aged = carried(T1, out) + carried(T2, out); return younger ? home - aged : aged; },
        };
      }
      if (kind === 1) {
        const v = r.pick([0.6, 0.8, 0.28, 0.96]), s = S(v), move = r.pick([2, 3, 4, 5, 6, 8, 10]), wait = r.pick([1, 2, 3, 4, 5, 6]), value = 2 * move * s + wait, home = 2 * move + wait;
        return {
          question: `${a} flies away at ${v} of light speed for ${move} years by our clocks, stays at a station out there for ${years(wait)}, and flies back as fast as before. The station does not move, seen from the Earth. How many years has ${a} aged at the return?`,
          right: { value, why: `Each flight counts ${move} × ${num(s)} = ${num(move * s)} years on board. The stay counts in full: 2 × ${num(move * s)} + ${wait} = ${num(value)}.` },
          wrong: [
            { value: home, why: `So many years have gone by on the Earth. ${a}'s clock lost time on the two flights.`, mistake: "one-time-for-all", work: [`2 × ${move} + ${wait} = ${home}`] },
            { value: home * s, why: "You slowed the clock during the stay as well. At rest at the station it runs like ours.", mistake: "one-part-only", work: [`${home} × ${num(s)} = ${num(home * s)}`] },
            { value: 2 * move * s, why: "That is the two flights. The stay counts too.", mistake: "one-part-only", work: [`2 × ${move} × ${num(s)} = ${num(2 * move * s)}`] },
            { value: 2 * move * (1 - v) + wait, why: "You took the light-years off plainly. The squares and the root are missing.", mistake: "power-left-out", work: [`2 × (${move} − ${num(v * move)}) + ${wait} = ${num(2 * move * (1 - v) + wait)}`] },
          ],
          typed: { unit: "years", hint: "The line on the map has three straight pieces. How much does each of them count?" },
          solution: [`The line has three pieces. In the first ${a} goes ${num(v * move)} light-years in ${move} years: √(${move}² − ${num(v * move)}²) = ${num(move * s)} years.`, `In the second the line goes straight up. Nothing is subtracted, and all ${wait === 1 ? "of the year" : `${wait} years`} ${wait === 1 ? "counts" : "count"}.`, `The third is like the first: ${num(move * s)} years.`, `Together: ${num(move * s)} + ${wait} + ${num(move * s)} = ${num(value)} years.`],
          sense: `On the Earth ${home} years have gone by. The ${num(home - value)} years of difference come from the flights alone.`,
          proof: () => { let sum = 0; for (let i = 0; i < 100; i++) { const t = move / 100, x = v * t; sum += 2 * carried(t, x); } return sum + wait; },
        };
      }
      const R = r.pick([2, 3, 5, 7, 10, 20]), v = r.pick([0.6, 0.8, 0.9, 0.95, 0.98, 0.99]), s = S(v), turns = r.pick([1, 2, 4, 5, 10]), lap = (2 * Math.PI * R) / v, value = turns * lap * s, thing = r.pick(["A probe", "A ship", "A clock on a small rocket"]);
      return {
        question: `${thing} flies in a circle with a radius of ${num(R)} light-minutes around a star, at a steady ${v} of light speed. It goes around ${turns === 1 ? "once" : `${turns} times`}. How many minutes go by on board?`,
        right: { value, why: `Around it is 2π × ${R} = ${num(2 * Math.PI * R, 4)} light-minutes, which takes ${num(lap, 4)} minutes for us. Each short bit counts ${num(s, 4)} of its time on board.` },
        wrong: [
          { value: turns * lap, why: "That is the time by our clocks. On board less time goes by.", mistake: "one-time-for-all", work: [`${turns === 1 ? "" : `${turns} × `}${num(2 * Math.PI * R, 4)} / ${v} = ${num(turns * lap)}`] },
          { value: (turns * lap) / s, why: "You divided by the root. A clock that is carried along counts less than ours, not more.", mistake: "upside-down", work: [`${num(turns * lap)} / ${num(s, 4)} = ${num((turns * lap) / s)}`] },
          { value: turns * lap * s * s, why: "You used 1 − v² and left out the root.", mistake: "power-left-out", work: [`${num(turns * lap)} × ${num(s * s, 4)} = ${num(turns * lap * s * s)}`] },
        ],
        typed: { unit: "minutes", hint: "Cut the circle into short straight bits. Which share of its time does each bit count?" },
        solution: [`${turns === 1 ? "The way around" : `${turns} rounds`}: ${turns === 1 ? "" : `${turns} × `}2π × ${R} = ${num(turns * 2 * Math.PI * R, 4)} light-minutes. At ${v} of light speed that takes ${num(turns * lap, 4)} minutes by our clocks.`, `Cut the circle into short bits, each as good as straight. A bit that takes the time t goes x = ${v} t, and it counts √(t² − x²) = t × ${num(s, 4)}.`, `Every bit has the same share, so the whole has it too: ${num(turns * lap, 4)} × ${num(s, 4)} = ${num(value)} minutes.`],
        sense: "The direction changes all the time, but only the speed of each bit counts. The muons in the ring at CERN are such a case.",
        proof: () => { let sum = 0, px = R, py = 0; const n = 3000, dt = lap / n; for (let i = 1; i <= n; i++) { const w = (2 * Math.PI * i) / n, x = R * Math.cos(w), y = R * Math.sin(w); sum += carried(dt, Math.hypot(x - px, y - py)); px = x; py = y; } return turns * sum; },
      };
    },
  },
  {
    id: "what-can-reach", name: "What can affect what",
    spot: "Something happens far away. When can it first matter here? Could one event have caused the other, and does everyone find the same order?",
    teach: [
      "Imagine that news goes on foot, and nobody can run. If your friend lives five hours away, a letter that was sent three hours ago can't have reached you. Whatever you do now, it is not because of that letter. For the whole world, light is the fastest messenger, and it does not run either.",
      "So compare two numbers: how many years lie between two events, and how many light-years. If there are at least as many years, news could have made it. Then the first may have caused the second, and all travelers, however fast, find them in this order.",
      "If there are more light-years than years, no news could make it. The two have nothing to do with each other. For just such pairs the order is not fixed. One traveler finds the first one first, another finds them at the same moment, and a third finds them the other way around. Nobody can get into trouble by that.",
      "As seen from you, here and now, this sorts the whole world: what could have reached you, what you can still reach, and a wide region between them that is neither.",
    ],
    see: {
      demo: { plot: "spacetime" },
      guess: "Take an event 2 light-years away that happens 1 year from now. Look at the light line. Could a signal from you be there in time? Which speed must a traveler have so that the event lies on their \"now\" line?",
      saw: "At place 2 the light line is at 2 years, so a signal from you comes a year too late. The \"now\" line goes through that event when the speed is 1/2 = 0.5. For anyone faster it even lies in the past, and it does not matter, since you cannot reach it.",
    },
    plan: [
      "Write down the years between the two events and the light-years between them.",
      "At least as many years as light-years: a cause is possible, and the order holds for everyone.",
      "More light-years than years: no cause, and the order depends on the traveler.",
      "They happen at the same moment for a ship at v = t/x. For a faster ship the order is turned over.",
      "For news that comes to you, add the time that light needs.",
    ],
    say: {
      ask: "If different people find different orders of events, why can nobody find that a window broke before the stone was thrown?",
      points: ["Only events that light cannot join may change their order", "The stone went from the hand to the window, slower than light", "So there is more time than distance between the two", "Then v x is always smaller than t, and the order stays"],
      model: "The order can change only for events that are too far apart for light. The stone flew from my hand to the window, and it was much slower than light. So between the two there is far more time than distance. When somebody rushes past, some of the distance is mixed into their time, but never enough to turn it around, because they are slower than light too. So everybody finds that the throw came first.",
    },
    step: "Past, future and neither",
    make: (r, level): Made | null => {
      const PLACES = [["the Moon", 1.3, "seconds"], ["the Sun", 8.3, "minutes"], ["Mars", 12, "minutes"], ["Jupiter", 43, "minutes"], ["Saturn", 80, "minutes"], ["Proxima Centauri", 4.2, "years"], ["Sirius", 8.6, "years"], ["Vega", 25, "years"], ["Betelgeuse", 550, "years"], ["the Orion Nebula", 1350, "years"]] as const;
      if (level === 1) {
        const [place, D, unit] = r.pick(PLACES), kind = r.int(0, 2), one = unit.slice(0, -1);
        if (kind === 0) {
          const ago = r.pick([1, 2, 3, 5, 10, 20, 30, 100, 300]);
          if (ago >= D) return null;
          return {
            question: `${capital(place)} is ${num(D)} light-${unit} away. By our reckoning something bright happened there ${ago} ${ago === 1 ? one : unit} ago. In how many ${unit} from now do we see it?`,
            right: { value: D - ago, why: `Its light needs ${num(D)} ${unit}, and ${ago} of them ${ago === 1 ? "is" : "are"} over: ${num(D)} − ${ago} = ${num(D - ago)}.` },
            wrong: [
              { value: D, why: `The light has been on its way for ${ago} ${ago === 1 ? one : unit} already.`, mistake: "one-part-only", work: [`${num(D)} light-${unit}, ${num(D)} ${unit}`] },
              { value: D + ago, why: "It happened in the past, so a part of the waiting is over. It has to be taken off.", mistake: "wrong-way", work: [`${num(D)} + ${ago} = ${num(D + ago)}`] },
              { value: 0, why: "It is over out there, but the light that tells us is still on its way.", mistake: "light-needs-time", work: ["It happened, so we see it at once: 0"] },
            ],
            typed: { unit, hint: "How long does the light need in all? How much of that is over?" },
            solution: [`Light goes one light-${one} in one ${one}. So it needs ${num(D)} ${unit} to us.`, `It set out ${ago} ${ago === 1 ? one : unit} ago. ${num(D)} − ${ago} = ${num(D - ago)} ${unit} are left.`],
            sense: "Until then nobody on the Earth can know of it, by any method.",
            proof: () => { let gone = ago, wait = 0; const step = (D - ago) / 1000; while (gone < D - 1e-9) { gone += step; wait += step; } return wait; },
          };
        }
        if (kind === 1) {
          const wait = r.pick([0, 1, 2, 5, 10, 30]);
          return {
            question: `You send a radio message to ${place}, ${num(D)} light-${unit} away. ${unit === "years" ? "Suppose that somebody there" : place === "the Sun" ? "A probe close to it" : "A station there"} answers ${wait === 0 ? "at once" : `after ${wait} ${wait === 1 ? one : unit}`}. How many ${unit} after your message can the answer reach you at the earliest?`,
            right: { value: 2 * D + wait, why: `Out ${num(D)}, back ${num(D)}${wait ? `, and ${wait} for the answer` : ""}: ${num(2 * D + wait)} ${unit}.` },
            wrong: [
              { value: D + wait, why: "That is only one way. The answer has to come back.", mistake: "one-part-only", work: [wait ? `${num(D)} + ${wait} = ${num(D + wait)}` : `${num(D)} light-${unit}, ${num(D)} ${unit}`] },
              { value: D / 2, why: "You halved. Out and back is twice the way.", mistake: "upside-down", work: [`${num(D)} / 2 = ${num(D / 2)}`] },
              { value: wait, why: "Radio is light, and light needs time for this distance, twice.", mistake: "light-needs-time", work: [`The message is there at once: ${wait}`] },
            ],
            typed: { unit, hint: "Radio waves are light. How often do they cross the distance?" },
            solution: [`Radio goes at the speed of light, so one way takes ${num(D)} ${unit}.`, `Out and back is 2 × ${num(D)} = ${num(2 * D)} ${unit}${wait ? `, and the answer waits for ${wait}: ${num(2 * D + wait)} in all` : ""}.`],
            sense: unit === "years" ? "Talking with the stars would take whole lives." : "That is why robots out there must be able to decide a few things by themselves.",
            proof: () => { let at = 0, clock = 0; const step = D / 500; while (at < D - 1e-9 * D) { at += step; clock += step; } clock += wait; while (at > 1e-9 * D) { at -= step; clock += step; } return clock; },
          };
        }
        const later = r.pick([1, 2, 3, 5, 10, 20]);
        return {
          question: `${capital(place)} is ${num(D)} light-${unit} away. By our reckoning something will blow up there ${later} ${later === 1 ? one : unit} from now. In how many ${unit} from now could that first affect us, in any way?`,
          right: { value: D + later, why: `${later} until it happens, and ${num(D)} for the fastest news: ${num(D + later)}.` },
          wrong: [
            { value: later, why: "Then it happens. But nothing, not even gravity, gets here at once.", mistake: "light-needs-time", work: [`It blows up in ${later}, so it affects us in ${later}`] },
            { value: D, why: `That is how long the light needs. But it sets out only in ${later} ${later === 1 ? one : unit}.`, mistake: "one-part-only", work: [`${num(D)} light-${unit}, ${num(D)} ${unit}`] },
            { value: Math.abs(D - later), why: "It is still to come, so both waiting times add up.", mistake: "wrong-way", work: [`${num(Math.max(D, later))} − ${num(Math.min(D, later))} = ${num(Math.abs(D - later))}`] },
          ],
          typed: { unit, hint: "First it has to happen. Then the news has to get here." },
          solution: [`It happens in ${later} ${later === 1 ? one : unit}.`, `From then on the fastest influence needs ${num(D)} ${unit}. Together ${later} + ${num(D)} = ${num(D + later)} ${unit}.`],
          sense: "Light, radio and gravity all arrive together. Everything else comes later.",
          proof: () => { let clock = 0, at = D; const step = 0.01 * Math.min(later, D); while (at > 1e-9 * D) { clock += step; if (clock > later + 1e-9) at -= step; } return clock; },
        };
      }
      if (level === 2) {
        const t = r.int(1, 12), x = r.int(1, 12), [first, second] = r.pick([["a star flares", "a lamp goes out on a station"], ["a rocket is launched from a moon", "a beacon falls silent"], ["a comet breaks apart", "a crew hears an alarm"], ["a probe sends a signal", "another probe switches off"]] as const);
        if (r.chance(0.3)) {
          const T = r.pick([3, 5, 6, 8, 10]), place = ["A", "B", "C"], near = r.shuffle([[T - 1, 2], [T + 1, 1], [T + 2, 3], [T - 2, 4], [T, 5]] as const).slice(0, 3).map(([d]) => d), can = near.filter((d) => d <= T), names = near.flatMap((d, i) => (d <= T ? [place[i]] : []));
          if (near.some((d) => d < 1) || can.length !== 1) return null;
          const others = place.filter((p) => !names.includes(p));
          return {
            question: `You send out a radio signal now. By your reckoning event A happens ${lights(near[0])} away, event B ${lights(near[1])} away and event C ${lights(near[2])} away, each of them ${T} years from now. On which of them can your signal have an effect?`,
            right: { text: `Only on ${names[0]}`, value: names[0], why: `In ${T} years the signal gets ${T} light-years far. Only ${names[0]} is within that reach.` },
            wrong: [
              { text: "On all three, since all of them are still to come", value: "all", why: "Later is not enough. The signal has to get there in time.", mistake: "first-means-cause", work: [`All happen in ${T} years, and that is after now`] },
              { text: `Only on ${others.join(" and ")}`, value: "others", why: `Those are more than ${T} light-years away. The signal comes too late.`, mistake: "wrong-way", work: [`${near.map((d) => `${d} ${d > T ? ">" : "≤"} ${T}`).join(", ")}, read the wrong way`] },
              { text: "On none, because they are light-years away", value: "none", why: `A light-year takes the signal one year, and it has ${T}.`, mistake: "one-part-only" },
            ],
            solution: [`The signal goes 1 light-year in each year. In ${T} years it has gone ${T}.`, `Compare the distances in light-years: ${near.map((d, i) => `${place[i]} ${d}`).join(", ")}.`, `Only ${names[0]} is not farther away than ${T}. The others are out of reach, though they lie in the future.`],
            sense: "What you can still change lies inside a cone that opens upward from you.",
            proof: () => { const got = near.filter((d) => { let at = 0; for (let i = 0; i < T; i++) at += 1; return at >= d; }); return got.length === 1 ? place[near.indexOf(got[0])] : "none"; },
          };
        }
        const can = t >= x, edge = t === x;
        const texts = { cause: "The first may have caused the second, and everyone finds it first", order: "The first cannot have caused the second, and some travelers find the second one first", fixed: "The first cannot have caused the second, but everyone finds it first", both: "The first may have caused the second, but some travelers find the second one first" };
        const right = can ? texts.cause : texts.order;
        return {
          question: `By your clocks and rulers, ${first}, and ${years(t)} later ${second}, ${lights(x)} away from there. What is true?`,
          right: { text: right, value: right, why: can ? `Light needs ${years(x)} and had ${t}. So news could make it${edge ? ", just in time" : ""}, and then the order is the same for all.` : `Light would need ${years(x)}, and there ${t === 1 ? "was" : "were"} only ${t}. So nothing could go from the one to the other, and the order depends on who looks.` },
          wrong: can ? [
            { text: texts.order, value: texts.order, why: `Light needs ${years(x)} for this distance, and it had ${t}. So a cause is possible, and then nobody finds the two turned around.`, mistake: "nothing-agreed" },
            { text: texts.both, value: texts.both, why: "Where a cause is possible, the order is the same for everybody. Otherwise effects could come before causes.", mistake: "nothing-agreed" },
            { text: texts.fixed, value: texts.fixed, why: "You looked at the distance alone. Light had enough time for it, so a cause is possible.", mistake: "one-part-only" },
          ] : [
            { text: texts.cause, value: texts.cause, why: `Coming first is not enough. The news would have to cover ${lights(x)} in ${years(t)}, faster than light.`, mistake: "first-means-cause", work: ["It came first, so it may be the cause"] },
            { text: texts.fixed, value: texts.fixed, why: "Everyone finds the same order only if light had time to get from the one to the other. Here it did not.", mistake: "one-time-for-all", work: ["Earlier is earlier, for everyone"] },
            { text: texts.both, value: texts.both, why: "If the first could have caused the second, nobody would find them the other way around. The two never go together.", mistake: "nothing-agreed" },
          ],
          solution: [`Compare time and distance: ${years(t)} and ${lights(x)}.`, can ? `Light needs ${years(x)} for this way, and there are ${t}. So a signal could join the two.` : `Light needs ${years(x)} for this way, and there ${t === 1 ? "is" : "are"} only ${t}. So no signal can join the two.`, can ? "Then t − v x stays above zero for every ship, and all travelers find the same order." : `Then a ship faster than ${t}/${x} = ${num(t / x)} of light speed, flying toward the second place, finds the second one first.`],
          sense: can ? "It need not be the cause. It only could be." : "No harm comes of it, since neither can touch the other.",
          proof: () => { let turned = false; for (let v = -0.999; v < 1; v += 0.001) if (byRadar(v, x, t).T < -1e-9) turned = true; return turned ? texts.order : texts.cause; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const x = r.int(3, 20), t = r.int(1, 16);
        if (t / x > 0.93 || t / x < 0.1) return null;
        return {
          question: `For you, B happens ${years(t)} after A and ${lights(x)} away from it. How fast must a ship fly from the place of A toward the place of B, so that both happen at the same moment for its crew? Give it as a share of light speed.`,
          right: { value: t / x, why: `T = (t − v x)/√(1 − v²) must be 0, so v = t/x = ${t}/${x} = ${num(t / x)}.` },
          wrong: [
            { value: x / t, why: "The fraction is turned over. That would be faster than light. It is the speed of someone who is at both events, and nobody can be.", mistake: "axes-swapped", work: [`${x} / ${t} = ${num(x / t)}`] },
            { value: Math.sqrt(1 - (t / x) ** 2), why: "That is the root √(1 − v²) for the right ship, and not its speed.", mistake: "stopped-early", work: [`√(1 − ${num(t / x, 4)}²) = ${num(Math.sqrt(1 - (t / x) ** 2))}`] },
            { value: (x - t) / x, why: "You compared the difference with the distance. The \"now\" line of the ship has to go through B, and that line is t = v x.", mistake: "one-part-only", work: [`(${x} − ${t}) / ${x} = ${num((x - t) / x)}`] },
          ],
          typed: { unit: "of light speed", hint: "For the crew T must be the same for A and B, so 0. When is t − v x zero?" },
          solution: ["Put A at place 0 and time 0. For the crew it happens at T = 0 as well.", `B must have T = 0 too. T = (t − v x)/√(1 − v²) is zero when its top is zero.`, `${t} − v × ${x} = 0, so v = ${t}/${x} = ${num(t / x)} of light speed.`],
          sense: `It is below 1 because there are more light-years than years. A faster ship finds B before A.`,
          proof: () => solve((v) => byRadar(v, x, t).T, 0, 0.9999),
        };
      }
      if (kind === 1) {
        const D = r.int(2, 12), v = r.pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.75, 0.8]), [a, b] = r.some(PEOPLE, 2), rest = r.pick([0, 0, 1, 2]), far = D + v * rest, value = v * far - rest;
        if (value <= 0.2) return null;
        return {
          question: `Suppose there were telephones that need no time at all, by the clocks of whoever is calling. ${a} on the Earth calls ${b}, who is ${lights(D)} ahead in a ship that flies away at ${v} of light speed. ${rest ? `${b} thinks it over for ${years(rest)} of our time and then answers` : `${b} answers at once`}. How many years before the call would the answer arrive on the Earth?`,
          right: { value, why: rest ? `By then the ship is ${lights(far)} away. Its "now" line drops by ${v} × ${num(far)} = ${num(v * far)} years on the way back, and ${rest} of them ${rest === 1 ? "is" : "are"} used up by the thinking.` : `The answer runs along the ship's "now" line. On the way back over ${D} light-years that line drops by ${v} × ${D} = ${years(value)}.` },
          wrong: [
            { value: (v * far) / S(v) - rest, why: "You divided by the root. But the years are asked on our map, and there the ship's \"now\" is the line t = v x, without a root.", mistake: "one-part-only", work: [`${num(v * far, 4)} / ${num(S(v), 4)} = ${num((v * far) / S(v), 4)}`, ...(rest ? [`${num((v * far) / S(v), 4)} − ${rest} = ${num((v * far) / S(v) - rest)}`] : [])] },
            ...(rest ? [{ value: v * far + rest, why: "The thinking goes forward in time, so it eats up a part of the gain.", mistake: "wrong-way", work: [`${num(v * far)} + ${rest} = ${num(v * far + rest)}`] }] : []),
            { value: D, why: "That is how long light would need. This telephone is faster than light, and that is where the trouble begins.", mistake: "light-needs-time", work: [`${D} light-years, ${D} years`] },
            { value: D / v, why: "The \"now\" line of the ship climbs by v for each light-year, and not by 1/v. The 1/v belongs to the path of the ship.", mistake: "axes-swapped", work: [`${D} / ${v} = ${num(D / v)}`] },
          ],
          typed: { unit: "years", hint: "The call runs along your flat \"now\" line. Along which line does the answer run?" },
          solution: [
            `The call runs along the flat line of our "now". It reaches ${b} at place ${D} and time 0.`,
            ...(rest ? [`The answer leaves at our time ${rest}. By then the ship has flown on by ${v} × ${rest}, to place ${num(far)}.`] : []),
            `The answer needs no time by the ship's clocks. So on our map it runs along the ship's "now" line, which climbs by ${v} for each light-year ahead.`,
            `Back to the Earth it goes ${num(far)} light-years the other way, so it drops by ${v} × ${num(far)} = ${years(v * far, 4)}.`,
            `It arrives at time ${rest ? `${rest} − ${num(v * far, 4)} = ` : ""}−${num(value)}, so ${years(value)} before the call.`,
          ],
          sense: "One could hear the answer and then not call. That makes no sense, and it is a strong reason to think that there can be no such telephone.",
          proof: () => { const at = byRadar(v, far, rest); return -solve((t) => byRadar(v, 0, t).T - at.T, -100, 100); },
        };
      }
      const u = r.pick([1.25, 1.5, 2, 2.5, 4, 5, 8, 10]), x = r.pick([3, 6, 10, 12, 20]), who = r.pick(PEOPLE);
      return {
        question: `${who} claims to have a signal that flies at ${num(u)} times the speed of light, and sends it to a station ${lights(x)} away. For the crew of a fast ship that flies the same way, the signal arrives before it was sent. How fast must the ship at least be for that, as a share of light speed?`,
        right: { value: 1 / u, why: `The signal needs ${x} / ${num(u)} = ${years(x / u)}. The order turns over when v x is more than that: v above ${num(x / u)} / ${x} = ${num(1 / u)}.` },
        wrong: [
          { value: u, why: "No ship can fly that fast. It need not, for its \"now\" line has only to be tilted enough. You have the number upside down.", mistake: "upside-down", work: [`v = ${num(u)}`] },
          { value: 0.999, why: "It is enough to have t − v x below zero, and that happens much earlier.", mistake: "one-part-only", work: ["Nearly light speed, to be safe: 0.999"] },
          { value: 1 - 1 / u, why: "You took the difference to light speed. Put the arrival into t − v x and see when that is zero.", mistake: "wrong-way", work: [`1 − ${num(1 / u)} = ${num(1 - 1 / u)}`] },
          { value: Math.sqrt(1 - 1 / (u * u)), why: "That is the root √(1 − v²) for the right ship. Its speed is asked for.", mistake: "stopped-early", work: [`√(1 − ${num(1 / u)}²) = ${num(Math.sqrt(1 - 1 / (u * u)))}`] },
        ],
        typed: { unit: "of light speed", hint: "When does the signal arrive by your clocks? For which v is t − v x just zero?" },
        solution: [`Sending is at place 0 and time 0. By our clocks the signal arrives at x = ${x} after t = ${x} / ${num(u)} = ${years(x / u)}.`, "For the ship the arrival is at T = (t − v x)/√(1 − v²). It comes before the sending when t − v x is below zero.", `That needs v larger than t/x = ${num(x / u)} / ${x} = ${num(1 / u)}.`, `The ${x} light-years cancel: it is 1/${num(u)}, for every distance.`],
        sense: "For every signal faster than light there is such a ship. For light itself the limit would be 1, and no ship gets there.",
        proof: () => solve((v) => byRadar(v, x, x / u).T, 0, 0.9999),
      };
    },
  },
  {
    id: "same-for-all", name: "What everyone agrees on", concept: true,
    spot: "Two people who move differently compare what they have measured. Is one of them wrong? Which numbers must be the same for both, and which need not?",
    teach: [
      "Two friends draw the same town, each on their own sheet of squared paper. One has laid the sheet along the main street, the other along the river. On the one sheet the church stands 3 to the right and 4 up from the station, on the other 5 to the right and 0 up. Neither has drawn badly. And if both work out how far it is from the station to the church, both say 5.",
      "So there are two kinds of numbers. Some belong to the town and to the paper: how far right, how far up. Others belong to the town alone, such as distances. Only the second kind must be the same for all.",
      "In space-time \"how long\", \"how far\", energy and momentum are of the first kind. They depend on whose paper it is. Of the second kind are t² − x², what a clock shows that was carried along, the mass √(E² − p²), the speed of light, and whether one event could have caused another.",
      "This is how you tell them apart: is it about one thing at one place, such as the hands of one clock when it is passed? Then all must agree. Does it compare something here with something far away? Then it needs somebody's \"now\", and may differ.",
    ],
    see: {
      demo: { plot: "turnaxes" },
      guess: "An arrow goes 4 m east and 3 m north. You turn your squared paper under it, not the arrow. Which of the three lines on the graph will stay flat? Guess, then move the angle.",
      saw: "The two numbers go up and down as you turn, and at about 37° the second one is even zero. The length stays at 5 m at every angle. In space-time the interval plays this part, only with a minus sign in it.",
    },
    plan: [
      "Say exactly what was measured, and by whom.",
      "Does it compare two places or two times? Then it may differ from person to person.",
      "Is it about one clock, one meeting, one mass or the speed of light? Then all agree.",
      "To test a pair of numbers, compare t² − x², or E² − p².",
    ],
    say: {
      ask: "If everybody measures other times and distances, why is relativity not just a big muddle?",
      points: ["There is one exact rule that leads from one person's numbers to another's", "The interval is the same for everyone", "So are masses, the speed of light and the readings of carried clocks", "The order of cause and effect is the same too"],
      model: "Because the numbers do not differ by accident. There is one rule, and with it I can work out from my numbers exactly what you will find. And some things come out the same for both of us: the interval, the mass of a particle, the speed of light, what a clock shows when it is brought back, and that a cause comes before its effect. It is like two views of one house. The pictures differ, and the house does not.",
    },
    step: "What everyone agrees on",
    make: fromCases({
      1: [
        (r) => {
          const [a, b] = r.some(PEOPLE, 2), [thing, one, two] = r.pick([["stick on the floor", "30 cm to the right and 40 cm back", "50 cm to the right and not back at all"], ["crack in a parking lot", "3 m to the right and 4 m back", "5 m to the right and not back at all"], ["path across a field", "60 m to the right and 80 m ahead", "100 m straight ahead and not to the side at all"]] as const);
          return {
            question: `${a} and ${b} stand at different places and look at the same straight ${thing}. ${a} says it goes ${one}. ${b} says it goes ${two}. What is going on?`,
            right: ["Both are right, for the length is the same", "How far right and how far back depend on where one stands. The squares add up to the same for both."],
            wrong: [["One of them has measured badly", "Try it: square both numbers of each and add. The results are equal, so both have measured well.", "one-must-be-wrong"], ["The line is longer for one of the two", "The two numbers differ, but the length that comes out of them is the same.", "nothing-agreed"]],
            solution: ["Each one has two numbers, and they depend on the place from which one looks.", "Square, add and take the root for each. The same length comes out.", "So the two views fit together. For space and time it is the same, only that the squares are subtracted there."],
            sense: "Walk around a table and watch its width and depth trade places. The table does not notice.",
            because: "Put a tape measure along the line itself. It shows one length, whoever reads it.",
          };
        },
        (r) => {
          const [story, rest] = r.pick([
            ["A crew flies steadily to a star and reports: \"It took us 3 years.\" By the clocks on the Earth it took 5", "the people on the Earth"],
            ["Two lamps flash together for the people in a station. The crew of a passing ship find that one of them flashed two years before the other", "the people in the station"],
            ["Physicists on the ground find that a muon came 10 km down through the air in 33.5 millionths of a second. If the muon could speak, it would say: \"It was only 1 km, and it took 3.35 millionths of a second\"", "the physicists"],
          ] as const);
          return {
            question: `${story}. Who is right?`,
            right: ["Both, for times depend on who measures them", "Distances do so as well. The rule for mixing leads from the one to the other."],
            wrong: [[`Only ${rest}, because they are at rest`, "At rest compared with what? Steady motion cannot be found out from inside, so nobody has the better view.", "one-must-be-wrong"], ["Nobody can say anything certain about it", "A lot is certain. Both find the same interval, and each can work out the other's numbers.", "nothing-agreed"]],
            solution: ["Time and distance between two events are not properties of the events alone.", "They are what comes out when a certain person measures.", "The two sides use one rule to get from the one set of numbers to the other, and t² − x² is the same in both."],
            sense: "People who look at a car from the front and from the side do not argue either about how wide it looks.",
            because: "If one view were better, some experiment on board would have to show who is really moving, and none does.",
          };
        },
        (r) => {
          const v = r.pick(["0.3", "0.5", "0.8", "0.99"]), light = r.pick(["a flash from a lighthouse", "the light of a star", "a radio signal from the Earth"]);
          return {
            question: `A crew flies toward ${light} at ${v} of light speed and measures how fast it passes them. What do they find?`,
            right: ["Light speed, just what we find on the Earth", "For light t² − x² is zero, and it is zero for everyone. So everyone finds 1 step across for each step up."],
            wrong: [[`Light speed plus ${v}, because they fly toward it`, "That would be so for a ball that comes at you. Light does not add up in this way, and it has been measured.", "slow-formula"], ["That depends on whose clocks one trusts", "Clocks and rulers differ, but they differ just so that the speed of light comes out the same.", "nothing-agreed"]],
            solution: ["Two events: the light passes one mark, and then another. For us the time is as large as the distance.", "So the interval between them is zero.", "Everyone finds the same interval. So for the crew too the time is as large as the distance, and the speed is 1."],
            sense: "What does change for the crew is the color. The light looks bluer to them.",
            because: "Put w = 1 into the rule for adding speeds, (w + v)/(1 + w v), and 1 comes out for every v.",
          };
        },
        (r) => {
          const [a, b] = r.some(PEOPLE, 2), t = r.pick(["3:00", "7:15", "noon"]);
          return {
            question: `${a}'s ship races past ${b}'s ship so closely that they could touch. At that moment ${a}'s clock shows ${t}. What does ${b} read on ${a}'s clock at that moment, through the window?`,
            right: [`${capital(t)} as well, because both see the same hands`, "It is one clock at one place and one moment. What its hands show is a fact for everybody."],
            wrong: [["Less, because a moving clock runs slow", "Slow means that it counts less between two events. What it shows when it goes by is one single event, and all agree on that.", "nothing-agreed"], [`Something else, and only one of them reads it right`, "There is nothing to quarrel about. Both look at the same hands.", "one-must-be-wrong"]],
            solution: ["\"The clock shows " + t + "\" is an event: one place and one moment.", "Different people give such an event different numbers for where and when. But they do not find another event.", `So both read ${t}.`],
            sense: "One could take a photo of it. The photo shows the same thing to all.",
            because: `If ${b} read something else, an alarm set to ${t} would ring at the passing for the one and not for the other.`,
          };
        },
      ],
      2: [
        (r) => {
          const [ti, x, T, X] = r.pick([[5, 4, 3.25, 1.25], [5, 3, 4, 0], [10, 6, 8, 0], [13, 5, 12, 0], [5, 1, 5.5, 2.5]] as const), [a, b] = r.some(PEOPLE, 2);
          return {
            question: `Between the same two events ${a} measures ${ti} years and ${lights(x)}. ${b}, who flies past, measures ${num(T)} years and ${lights(X)}. Can both have measured correctly?`,
            right: [`Yes, for ${ti}² − ${x}² and ${num(T)}² − ${num(X)}² are equal`, `Both make ${num(ti * ti - x * x)}. That is the number on which all agree.`],
            wrong: [[`No, for ${ti}² + ${x}² and ${num(T)}² + ${num(X)}² are not equal`, "Adding the squares is right on paper. In space-time they are subtracted.", "like-on-paper", [`${ti}² + ${x}² = ${num(ti * ti + x * x)}`, `${num(T)}² + ${num(X)}² = ${num(T * T + X * X)}`]], ["No, two events have only one time between them", "\"How long\" depends on who measures, as \"how wide\" does with a box.", "one-must-be-wrong"], ["That cannot be checked, since everyone has their own numbers", "It can. The numbers may differ, but not as they like. The interval has to agree.", "nothing-agreed"]],
            solution: ["The test is the interval: time squared less distance squared.", `${a}: ${ti * ti} − ${x * x} = ${num(ti * ti - x * x)}. ${b}: ${num(T * T)} − ${num(X * X)} = ${num(T * T - X * X)}.`, "They are equal, so both sets of numbers can describe the same two events."],
            sense: "If they were not equal, at least one of the two would have made a mistake. The interval is a good way to catch one.",
            because: `A clock that was at both events shows √${num(ti * ti - x * x)} = ${num(Math.sqrt(ti * ti - x * x))} years. There is only one such reading, and both can work it out.`,
          };
        },
        (r) => {
          const [thing, E1, p1, E2, p2, m] = r.pick([["particle", 5, 3, 4, 0, 4], ["particle", 5, 4, 3, 0, 3], ["proton", 13, 12, 5, 0, 5], ["nucleus", 10, 6, 8, 0, 8]] as const), [a, b] = r.some(PEOPLE, 2);
          return {
            question: `${a} finds that a ${thing} has the energy ${E1} and the momentum ${p1}. ${b} flies along beside it and finds ${E2} and ${p2}, in the same units with c = 1. What do the two say about its mass?`,
            right: [`Both say ${m}`, `${E1}² − ${p1}² and ${E2}² − ${p2}² are both ${m * m}, and the root is ${m}.`],
            wrong: [[`${a} says ${E1} and ${b} says ${E2}`, "Those are the energies. Mass is what is left when the momentum is taken out, with squares.", "nothing-agreed", [`E = m, so ${E1} and ${E2}`]], [`Only ${b} can say it, because the ${thing} is at rest for ${b}`, `For ${b} it is easier. But ${a} gets the same from E² − p².`, "one-must-be-wrong"]],
            solution: ["Energy and momentum mix like time and distance, so each person has their own.", "What all agree on is time part squared less space part squared, here E² − p².", `${E1 * E1} − ${p1 * p1} = ${m * m} for ${a}, and ${E2 * E2} − ${p2 * p2} = ${m * m} for ${b}. The root is the mass, ${m}.`],
            sense: "Otherwise nobody could make a table with the masses of the particles.",
            because: `For ${b} the ${thing} lies still, and a thing at rest has E = m. No motion of ${a} can change what the ${thing} is.`,
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), v = r.pick(["0.5", "0.6", "0.8"]), city = r.pick(["a town on Mars", "a station near Saturn", "a base on a moon of Jupiter"]);
          return {
            question: `${who} races past the Earth at ${v} of light speed, just as you look at your clock. You ask: "What is happening in ${city} right now?" Do you and ${who} mean the same moment there?`,
            right: ["No, each of you has another \"now\" at places far away", "\"Now\" at a distance is a line on the map, and for somebody who moves it is tilted."],
            wrong: [["Yes, now is now", "At the place where you meet, yes. Far away it depends on who sets the clocks.", "one-time-for-all"], [`Yes, but ${who} sees it later because light needs time`, "When one sees it is another question. Even after both have allowed for the light, the two moments differ.", "light-needs-time"]],
            solution: ["You meet at one place, and there you agree on the moment.", "For a place far away, \"now\" means the same t for you and the same T for the crew. Since T = (t − v x)/√(1 − v²), these are different lines on the map.", "The farther away, the more they differ. Neither of you can yet know what goes on there."],
            sense: "For someone in a car the difference on Mars is only about a tenth of a millisecond. That is why nobody notices.",
            because: "Set two clocks far apart by a flash from the middle. Someone who flies past sees one of them run toward the flash, and would set them differently.",
          };
        },
        (r) => {
          const a = r.pick(PEOPLE), [cause, effect] = r.pick([["a stone is thrown", "a window breaks"], ["a switch is pressed", "a lamp goes on across the street"], ["a letter is mailed", "it is read in another town"], ["a match is lit", "a fuse burns down and a rocket starts"]] as const);
          return {
            question: `On the Earth ${cause}, and because of that ${effect}. ${a} says: "Times depend on who looks. So for some fast ship the second must come first." Is that right?`,
            right: ["No, the order of these two is the same for all", "Something slower than light joined the two. So there is more time than distance between them, and no ship can turn that around."],
            wrong: [["Yes, for a ship that is fast enough", "No ship reaches light speed. Then v x stays smaller than t, and T stays above zero.", "nothing-agreed"], ["No, because time runs the same for everyone", "It does not. How long it took differs from ship to ship. Only the order is safe here.", "one-time-for-all"]],
            solution: ["T = (t − v x)/√(1 − v²) would have to be below zero.", "The cause sent something to the effect, no faster than light. So x is not larger than t.", "And v is below 1, so v x is smaller than t. T is above zero for every ship."],
            sense: "The time between them does change. Every other crew finds more of it than a clock that went along.",
            because: "What was carried from the cause to the effect could have been a clock. It counted forward on its way, and everyone agrees on its two readings.",
          };
        },
        (r) => {
          const n = r.pick([2, 3, 5]), who = r.pick(PEOPLE);
          return {
            question: `${who} carries a stopwatch along on a fast trip. It shows ${n} hours at the end. Which of these do all observers agree on, however they move?`,
            right: [`That the stopwatch counted ${n} hours`, "It is what one clock shows at one place. Everyone who looks reads the same."],
            wrong: [["That the trip lasted " + n + " hours", "For someone at rest on the Earth it lasted longer. The stopwatch tells only its own time.", "one-time-for-all"], ["On nothing at all, since time is relative", "On the reading of this watch all agree. That is why the time on a carried clock is so useful.", "nothing-agreed"]],
            solution: ["Ask of each statement whether it compares two places.", "How long the trip lasted for others compares clocks at the start and at the end, and these are set differently by different people.", `But the watch was at both ends itself. ${n} hours stand on it, and √(t² − x²) gives the same from everybody's numbers.`],
            sense: "Physicists call it the watch's own time.",
            because: `Suppose the watch stops a machine after ${n} hours. The machine stands still at the end for everybody, or for nobody.`,
          };
        },
      ],
      3: [
        (r) => {
          const L = r.pick([100, 200, 300]), who = r.pick(PEOPLE);
          return {
            question: `A ship ${L} m long flies past a platform of the same length so fast that for the people there it is only ${L * 0.6} m long. "It fits onto the platform with room to spare," they say. ${who} on board says: "For us the platform is short, and we stick out at both ends." Who is right?`,
            right: ["Both, for they mean different moments by \"at the same time\"", "To fit means that both ends are inside at one moment. The two sides have different lines for one moment."],
            wrong: [["The people on the platform, because it is the ship that moves", "For the crew the platform moves. No experiment tells which of the two is really at rest.", "one-must-be-wrong"], ["Nobody, for a length has no meaning any more", "Each length is exact. One only has to say who measures, and that both ends are taken at the same moment for that person.", "nothing-agreed"], ["Only one can be right, for the ends are either inside or not", "Each end is inside at some moments, and on that all agree. Whether the two moments are the same depends on who looks.", "one-time-for-all"]],
            solution: ["To measure the length of something that moves, you must note both ends at the same moment.", "\"The same moment\" at two places is a different line on the map for the platform and for the crew.", "The events themselves are the same for both: the nose passes the far edge, the tail passes the near edge. Only their order differs.", "The two happen too far apart for light to join them, so the order is free."],
            sense: "Try to trap the ship by slamming two doors at one moment. For the crew the doors do not slam together, and no contradiction is left.",
            because: "With the rule for mixing one can go from the numbers of the platform to those of the crew and back, and get the same four events.",
          };
        },
        (r) => {
          const [a, b] = r.some(PEOPLE, 2), v = r.pick(["0.6", "0.8"]);
          return {
            question: `${a} and ${b} glide past each other at ${v} of light speed. ${a} finds that ${b}'s clock runs slow. ${b} finds that ${a}'s clock runs slow. How can both be true?`,
            right: ["They compare different events, each by their own \"now\" far away", "To say how fast a passing clock runs, one needs two clocks of one's own, and the other one would call them badly set."],
            wrong: [["It cannot. One of the two clocks must really be the slow one", "If one were, that would show who is really at rest. The two are alike in everything.", "one-must-be-wrong"], ["It only looks so, because the light comes later and later", "Both have allowed for the time the light needs. The slow clock is left over after that.", "light-needs-time"]],
            solution: [`${a} reads ${b}'s clock at the start and later, when it is far away, and compares it with a clock of ${a}'s own that waits there.`, `For ${a} that clock is set right. For ${b} it is not, since \"now\" at a distance is a different line.`, "So each compares two different events, and each comes to a slow clock on the other side.", "There is no contradiction in that. To settle who is younger they would have to meet again, and then one of them must turn around."],
            sense: "Two people walk away from each other. Each sees the other get smaller, and nobody asks who is really shrinking.",
            because: "The rule for mixing gives both at once. Put in x = 0 for the one clock and X = 0 for the other, and each time the same root comes out.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE);
          const [claim, right, why] = r.pick([
            ["the energy of a flying stone", "No, for someone who flies along with it, it has only its rest energy", "Energy is one part of a pair. How large it is depends on who looks, as with a width."],
            ["the color of a lamp", "No, for someone who flies toward it, the lamp is bluer", "The color is the energy of its photons, and that mixes with their momentum."],
            ["the distance to a star", "No, for someone who flies there fast, it is shorter", "A distance needs both ends at one moment, and \"one moment\" depends on who looks."],
          ] as const);
          return {
            question: `${who} makes a list of things on which all travelers must agree: the mass of a proton, the speed of light, ${claim}, and the reading of a watch at the end of a trip. Is the list right?`,
            right: [right, why],
            wrong: [["Yes, all of these are facts about the thing itself", `Three of them are. But ${claim} is not. It belongs to the thing and to the one who looks.`, "one-must-be-wrong"], ["No, for the mass of a proton gets larger when one flies past it", "What gets larger is its energy. By mass we mean √(E² − p²), and that is the same for all.", "nothing-agreed"], ["No, for the reading of the watch depends on who looks", "The hands of one watch at one place are the same for everybody.", "nothing-agreed"]],
            solution: ["Go through the list. The mass: √(E² − p²), the same for all. The speed of light: the same for all. The reading of a watch: one clock at one place, the same for all.", `Then ${claim}: that is one part of a pair, and the other part gets mixed into it.`, `So the list is wrong in this one point.`],
            sense: "A good sign of something that all agree on: it is made of squares with a minus sign, or it happens at one single place.",
            because: "It is enough to find one traveler who gets another number, and somebody who flies along with the thing, or toward it, does.",
          };
        },
        (r) => {
          const what = r.pick(["Walk a quarter of the way around a box, and all of its width has become depth", "Turn a ladder that lies across the room by a quarter, and all of its width has become depth"]);
          return {
            question: `${what}. Can a change of speed do the same with space and time, and turn all of the time between two events into distance?`,
            right: ["No, the lines on the map close in but never pass the light line", "They close like scissors. That comes from the minus sign. Where there was more time than distance, there is more time than distance for everybody."],
            wrong: [["Yes, near the speed of light time becomes distance completely", "Near light speed both get very large, and the time always stays the larger one. t² − x² cannot change.", "like-on-paper"], ["No, because space and time have nothing to do with each other", "They do mix: v x comes into the time, and v t into the distance. Only they cannot trade places.", "one-time-for-all"]],
            solution: ["For the box x² + y² stays the same. There x may become 0, and all of it is depth.", "For events t² − x² stays the same. If it is above zero for one person, it is above zero for all.", "So t is larger than x for everybody. A change of speed can never make it all distance."],
            sense: "That is why nobody can look along time as one looks along a street, or turn around in it.",
            because: "If it could be done, an effect could be made to happen at the same moment as its cause, or even before it.",
          };
        },
        (r) => {
          const [t, x] = r.pick([[3, 5], [4, 5], [6, 10], [5, 13]] as const), a = r.pick(PEOPLE);
          return {
            question: `Two events are ${t} years and ${x} light-years apart for us. ${a} wants to know what there is about them on which all travelers agree. What is the best answer?`,
            right: [`That √(${x}² − ${t}²) is their distance in space-time`, `x² − t² = ${x * x - t * t} is the same for all. Its root is ${num(Math.sqrt(x * x - t * t))} light-years, the distance for a ship for which the two happen together.`],
            wrong: [["That the first one came first", "Here there is more distance than time. For such pairs the order depends on who looks.", "one-time-for-all"], [`That √(${t}² + ${x}²) is their distance in space-time`, "That sum is another number for each of them. Only the difference of the squares stays.", "like-on-paper", [`√(${t * t} + ${x * x}) = ${num(Math.hypot(t, x))}`]], ["On nothing, for they are too far apart", "They cannot affect each other, but the interval is there and the same for all.", "nothing-agreed"]],
            solution: [`The interval is ${t}² − ${x}² = ${num(t * t - x * x)}. It is below zero, so light could not get from the one to the other.`, "So the order is open: some find the one first, some the other, and one ship finds them together.", `For that ship T = 0, and X² = ${x * x - t * t}. The distance ${num(Math.sqrt(x * x - t * t))} light-years follows from everybody's numbers.`],
            sense: "Such pairs are like the two ends of a ruler. Nothing but space lies between them, for the right traveler.",
            because: "Everyone can ask what the ship with both events at one moment would measure, and there is only one such distance.",
          };
        },
      ],
    }),
  },
  {
    id: "energy-and-momentum", name: "Energy and momentum as a pair",
    spot: "The energy and the momentum of one particle are given, and you want its mass, its speed, or what somebody in a passing ship finds.",
    teach: [
      "Take a clock on a trip and write down two numbers for each year on that clock: how many of our years went by, and how many light-years it covered. A clock at 0.6 gives 1.25 years and 0.75 light-years for each year of its own. These two numbers say all about its motion. Now weigh the clock, and multiply both by its mass. The first is its energy, the second is its momentum.",
      "That is why the two belong together, like time and distance. A crew that passes finds other numbers for our years and light-years, and so it finds another energy and another momentum. The rule for mixing is the very same one, with E in the place of t and p in the place of x.",
      "And as t² − x² was the same for all, E² − p² is the same for all. For 1.25 and 0.75 it is 1.5625 − 0.5625 = 1, and with the mass it is m². So the mass is the interval of this pair: what is left when everybody's motion has been taken out.",
      "The speed is in there too: p divided by E, just as distance divided by time.",
    ],
    see: {
      demo: { plot: "massshell" },
      guess: "Set the mass to 2 and move the momentum from 0.5 to 5. Which number stays the same all the time: E − p, E + p, or E² − p²? Guess, then work it out at two places.",
      saw: "At p = 1.5 the energy is 2.50, and at p = 5 it is 5.39. E − p goes from 1.0 to 0.39. But 2.50² − 1.5² = 4 and 5.39² − 5² = 4, up to the rounding. That is the mass squared, all along the curve.",
    },
    plan: [
      "Write down E and p, both with c = 1, and give p its sign.",
      "Mass: √(E² − p²). Speed: p/E.",
      "For a crew at speed v use new E = (E − v p)/√(1 − v²) and new p = (p − v E)/√(1 − v²).",
      "Check that new E² − new p² gives the same mass.",
    ],
    say: {
      ask: "Why should energy and momentum mix, when they seem to be two quite different things?",
      points: ["Energy is made from the time of a short trip, momentum from its distance", "Both are divided by the object's own time and multiplied by its mass", "On those two numbers everyone agrees", "So E and p change from person to person just as t and x do"],
      model: "Because they are made from things that mix. Follow an object for a short trip. Divide our time for it by the time on its own clock and multiply by its mass, and you have the energy. Do the same with the distance, and you have the momentum. The mass and the object's own time are the same for everybody. So energy and momentum change from one observer to another exactly as time and distance do.",
    },
    step: "Mass is what they agree on",
    before: { lesson: "relativistic-energy", what: "the formulas for energy and momentum, and E² = (p c)² + (m c²)²" },
    make: (r, level): Made | null => {
      /** Mass from many small pushes: the energy grows by v times the momentum, until p is reached. */
      const built = (m: number, p: number) => { let E = m; const n = 4000, d = p / n; for (let i = 0; i < n; i++) { const q = (i + 0.5) * d; E += Math.cos(Math.atan2(m, q)) * d; } return E; };
      const thing = r.pick(["particle", "nucleus", "piece from a crash", "grain of dust"]), unit = "in those units";
      if (level === 1) {
        const [p0, m0, E0] = r.pick(sides), k = r.pick([1, 1, 2, 3, 0.5, 0.1]), p = p0 * k, m = m0 * k, E = E0 * k, kind = r.int(0, 2);
        if (kind === 0) return {
          question: `${capital(an(thing))} has the energy ${num(E)} and the momentum ${num(p)}, in the same units, with c = 1. What is its mass?`,
          right: { value: m, why: `m² = ${num(E)}² − ${num(p)}² = ${num(m * m, 5)}, and the root is ${num(m)}.` },
          wrong: [
            { value: Math.hypot(E, p), why: "You added the squares, as on paper. For energy and momentum they are subtracted, as for time and distance.", mistake: "like-on-paper", work: [`√(${num(E)}² + ${num(p)}²) = ${num(Math.hypot(E, p))}`] },
            { value: E - p, why: "You subtracted, but without the squares and the root.", mistake: "power-left-out", work: [`${num(E)} − ${num(p)} = ${num(E - p)}`] },
            { value: m * m, why: "That is m². The root is still missing.", mistake: "stopped-early", work: [`${num(E)}² − ${num(p)}² = ${num(m * m, 5)}`] },
            { value: E, why: "E = m holds only for a thing at rest. This one is moving.", mistake: "slow-formula", work: [`m = E = ${num(E)}`] },
          ],
          typed: { unit, hint: "On which number made from E and p does everybody agree?" },
          solution: [`The mass is the "interval" of energy and momentum: m² = E² − p².`, `${num(E * E, 5)} − ${num(p * p, 5)} = ${num(m * m, 5)}, and the root is ${num(m)}.`],
          sense: `For somebody who flies along beside it, it has the energy ${num(m)} and no momentum.`,
          proof: () => solve((q) => built(q, p) - E, 0, E),
        };
        if (kind === 1) return {
          question: `${capital(an(thing))} has the energy ${num(E)} and the momentum ${num(p)}, in the same units, with c = 1. How fast does it fly, as a share of light speed?`,
          right: { value: p / E, why: `Momentum to energy is like distance to time: ${num(p)} / ${num(E)} = ${num(p / E)}.` },
          wrong: [
            { value: E / p, why: "The fraction is turned over. This would be faster than light.", mistake: "upside-down", work: [`${num(E)} / ${num(p)} = ${num(E / p)}`] },
            { value: p / m, why: `You divided by the mass, as if p were m v. That is the rule for slow things.`, mistake: "slow-formula", work: [`m = √(${num(E)}² − ${num(p)}²) = ${num(m)}`, `${num(p)} / ${num(m)} = ${num(p / m)}`] },
            { value: m / E, why: "That is the root √(1 − v²), not the speed.", mistake: "stopped-early", work: [`${num(m)} / ${num(E)} = ${num(m / E)}`] },
          ],
          typed: { unit: "of light speed", hint: "E is the time part and p the distance part. What is a speed?" },
          solution: ["E belongs to the time and p to the distance. So p/E is distance divided by time, and that is the speed.", `${num(p)} / ${num(E)} = ${num(p / E)} of light speed.`],
          sense: `Its mass is √(${num(E)}² − ${num(p)}²) = ${num(m)}. With no mass E and p would be equal, and the speed 1.`,
          // Fly along until the thing has no momentum left.
          proof: () => solve((v) => -mix(v, p, E).X, 0, 0.99999),
        };
        return {
          question: `${capital(an(thing))} has the mass ${num(m)} and the momentum ${num(p)}, in the same units, with c = 1. What is its energy?`,
          right: { value: E, why: `E² = ${num(m)}² + ${num(p)}² = ${num(E * E, 5)}, and the root is ${num(E)}.` },
          wrong: [
            { value: m + p, why: "You added the two plainly. It is their squares that add up.", mistake: "power-left-out", work: [`${num(m)} + ${num(p)} = ${num(m + p)}`] },
            { value: m, why: "That is its energy at rest. It moves, so it has more.", mistake: "slow-formula", work: [`E = m = ${num(m)}`] },
            { value: E * E, why: "That is E². The root is still missing.", mistake: "stopped-early", work: [`${num(m)}² + ${num(p)}² = ${num(E * E, 5)}`] },
            { value: m + (p * p) / (2 * m), why: "You added the old energy of motion, p²/2m, to the mass. For a fast thing that is too much.", mistake: "slow-formula", work: [`${num(m)} + ${num(p)}² / (2 × ${num(m)}) = ${num(m + (p * p) / (2 * m))}`] },
          ],
          typed: { unit, hint: "E² − p² = m². Which of the three is missing?" },
          solution: [`E² − p² = m², so E² = m² + p².`, `${num(m * m, 5)} + ${num(p * p, 5)} = ${num(E * E, 5)}, and the root is ${num(E)}.`],
          sense: "Here a plus sign is right, because p² has only been taken to the other side.",
          proof: () => built(m, p),
        };
      }
      const [p0, m0, E0] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17]] as const);
      if (level === 2) {
        const v = r.pick([0.6, 0.6, 0.8, 0.8, 0.28, 0.5]), s = S(v), against = r.chance(0.4), p = against ? -p0 : p0, { X: np, T: nE } = mix(v, p, E0), energy = r.chance(0.55), value = energy ? nE : np, top = energy ? E0 - v * p : p - v * E0;
        if (Math.abs(top) < 0.2) return null;
        return {
          question: `${capital(an(thing))} has the energy ${E0}, and its momentum is ${p0} ${against ? "to the left" : "to the right"}, in the same units, with c = 1. A ship flies to the right at ${v} of light speed. What ${energy ? "energy" : "momentum"} does its crew find?${energy ? "" : " To the right counts as plus."}`,
          right: { value, why: energy ? `new E = (${E0} − ${v} × ${br(p)})/${num(s, 4)} = ${num(top)} / ${num(s, 4)} = ${num(nE)}.` : `new p = (${num(p)} − ${v} × ${E0})/${num(s, 4)} = ${num(top)} / ${num(s, 4)} = ${num(np)}.` },
          wrong: [
            { value: energy ? (E0 + v * p) / s : (p + v * E0) / s, why: against && energy ? `The thing flies against the ship, so its momentum is −${p0}. Minus times minus is plus, and the energy gets larger.` : "The sign in the middle is turned over.", mistake: "wrong-way", work: [energy ? `(${E0} ${plus(v * p)}) / ${num(s, 4)} = ${num((E0 + v * p) / s)}` : `(${num(p)} + ${num(v * E0)}) / ${num(s, 4)} = ${num((p + v * E0) / s)}`] },
            { value: energy ? E0 / s : p / s, why: `You used only the stretch. The ${energy ? "momentum" : "energy"} has to be mixed in.`, mistake: "one-part-only", work: [`${energy ? E0 : num(p)} / ${num(s, 4)} = ${num(energy ? E0 / s : p / s)}`] },
            { value: top, why: "The mixing is right. The division by the root is still missing.", mistake: "stopped-early", work: [energy ? `${E0} − ${v} × ${br(p)} = ${num(top)}` : `${num(p)} − ${v} × ${E0} = ${num(top)}`] },
            { value: energy ? E0 : p, why: `That is what you find. For the crew it flies ${against ? "faster" : "at another speed"}, so they find another ${energy ? "energy" : "momentum"}.`, mistake: "one-must-be-wrong", work: [`${energy ? E0 : num(p)} for everyone`] },
          ],
          typed: { unit, hint: energy ? "new E = (E − v p)/√(1 − v²), like the rule for the time. Mind the sign of p." : "new p = (p − v E)/√(1 − v²), like the rule for the place. Mind the sign of p." },
          solution: [`Energy mixes like time and momentum like distance. The ship flies in the plus direction, so p = ${num(p)}.`, `${rootLine(v)}.`, energy ? `new E = (E − v p)/√(1 − v²) = (${E0} − ${v} × ${br(p)}) / ${num(s, 4)} = ${num(top)} / ${num(s, 4)}.` : `new p = (p − v E)/√(1 − v²) = (${num(p)} − ${v} × ${E0}) / ${num(s, 4)} = ${num(top)} / ${num(s, 4)}.`, `That is ${num(value)}.`],
          sense: `Check the mass. You: ${E0}² − ${p0}² = ${m0 * m0}. The crew: ${num(nE, 5)}² − ${br(np, 5)}² = ${m0 * m0} too.`,
          // The crew must find the same mass at the speed that the rule for adding speeds gives.
          proof: () => { const u = p / E0, w = (u - v) / (1 - u * v), E = built(m0, (m0 * Math.abs(w)) / S(w)); return energy ? E : w * E; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [p1, m1, E1] = r.pick(sides), pp = r.pick([2, 4, 5, 6, 8, 9, 12, 15]), value = Math.hypot(m1, pp), paper = E1 * E1 + p1 * p1 - pp * pp;
        if (pp === p1 || E1 > 26) return null;
        return {
          question: `For you ${an(thing)} has the energy ${E1} and the momentum ${p1}, with c = 1. The crew of a passing ship find the momentum ${pp}. Nobody tells you how fast the ship is. What energy do the crew find?`,
          right: { value, why: `Both find the same mass: m² = ${E1}² − ${p1}² = ${m1 * m1}. So their energy is √(${m1 * m1} + ${pp * pp}) = ${num(value)}.` },
          wrong: [
            { value: E1 + pp - p1, why: "You kept E − p the same. What stays is E² − p².", mistake: "power-left-out", work: [`${E1} − ${p1} = ${E1 - p1}`, `${E1 - p1} + ${pp} = ${E1 + pp - p1}`] },
            { value: E1, why: "That is your energy. With another momentum there goes another energy.", mistake: "one-must-be-wrong", work: [`${E1} for both`] },
            ...(paper > 1 ? [{ value: Math.sqrt(paper), why: "You kept E² + p² the same, as on paper. It is the difference that stays.", mistake: "like-on-paper", work: [`${E1}² + ${p1}² = ${E1 * E1 + p1 * p1}`, `√(${E1 * E1 + p1 * p1} − ${pp * pp}) = ${num(Math.sqrt(paper))}`] }] : []),
            { value: m1, why: "That is the mass. It would be their energy only if the thing stood still for them.", mistake: "stopped-early", work: [`√(${E1}² − ${p1}²) = ${m1}`] },
          ],
          typed: { unit, hint: "On what do you and the crew agree, without knowing the speed of the ship?" },
          solution: [`You and the crew agree on E² − p². For you it is ${E1 * E1} − ${p1 * p1} = ${m1 * m1}.`, `For the crew E² − ${pp}² must be ${m1 * m1} as well.`, `So E² = ${m1 * m1} + ${pp * pp} = ${num(value * value)}, and E = ${num(value)}.`],
          sense: "The speed of the ship was not needed. That is what makes such numbers so useful.",
          proof: () => { const v = solve((w) => -mix(w, p1, E1).X + pp, -0.99999, p1 / E1); return mix(v, p1, E1).T; },
        };
      }
      const [q1, a1, e1] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17]] as const), [q2, a2, e2] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10]] as const), meet = r.chance(0.6), P2 = meet ? -q2 : q2, dot = e1 * e2 - q1 * P2, value = dot / a1;
      if (a1 === a2 && q1 === q2 && !meet) return null;
      if (kind === 1) return {
        question: `Two particles fly along one line, with c = 1. The first has the mass ${a1}, the energy ${e1} and the momentum ${q1} to the right. The second has the energy ${e2} and the momentum ${q2} to the ${meet ? "left" : "right"}. What energy does the second one have for somebody who rides on the first?`,
        right: { value, why: `E₁E₂ − p₁p₂ is the same for everyone: ${e1} × ${e2} − ${q1} × ${br(P2)} = ${dot}. For the rider the first has energy ${a1} and no momentum, so ${dot} / ${a1} = ${num(value)}.` },
        wrong: [
          { value: (e1 * e2 + q1 * P2) / a1, why: "The space part has to be subtracted, with its sign.", mistake: "wrong-way", work: [`${e1} × ${e2} + ${q1} × ${br(P2)} = ${e1 * e2 + q1 * P2}`, `${e1 * e2 + q1 * P2} / ${a1} = ${num((e1 * e2 + q1 * P2) / a1)}`] },
          { value: dot, why: `That is the product on which all agree. For the rider it is ${a1} times the energy of the second one.`, mistake: "stopped-early", work: [`${e1} × ${e2} − ${q1} × ${br(P2)} = ${dot}`] },
          { value: e2, why: "That is its energy for you. The rider moves, so the rider finds another one.", mistake: "one-must-be-wrong", work: [`${e2} for everyone`] },
          { value: (e1 * e2) / a1, why: "You used only the stretch, e₁/m₁. The momentum has to be mixed in as well.", mistake: "one-part-only", work: [`${e1} × ${e2} / ${a1} = ${num((e1 * e2) / a1)}`] },
        ],
        typed: { unit, hint: "The dot product of space-time, E₁E₂ − p₁p₂, is the same for all. What is it for the rider?" },
        solution: [
          `Every pair of four-vectors has a product on which all agree: E₁E₂ − p₁p₂.`,
          `For you it is ${e1} × ${e2} − ${q1} × ${br(P2)} = ${e1 * e2} ${plus(-q1 * P2)} = ${dot}.`,
          `For the rider the first particle is at rest: energy ${a1}, momentum 0. So the product is ${a1} times the energy that the rider finds for the second.`,
          `That energy is ${dot} / ${a1} = ${num(value)}.`,
        ],
        sense: `The usual way gives the same: the rider flies at ${q1}/${e1}, the root is ${a1}/${e1}, and (${e2} − ${q1}/${e1} × ${br(P2)}) / (${a1}/${e1}) = ${num(value)}. ${meet ? "They fly at each other, so the energy is larger." : ""}`.trim(),
        proof: () => { const u = q1 / e1, w = P2 / e2, rel = (w - u) / (1 - u * w); return built(a2, (a2 * Math.abs(rel)) / S(rel)); },
      };
      const g = r.pick([1.25, 1.5, 2, 2.5, 3, 4, 5]), m = r.pick([2, 4, 6, 10, 12, 20]), E = g * m, p = Math.sqrt(E * E - m * m), v = r.pick([0.5, 0.6, 0.8]), nE = (E + v * p) / S(v);
      return {
        question: `${capital(an(thing))} with the mass ${m} flies to the left, and all its energy is ${num(E)}, with c = 1. A ship flies to the right, straight toward it, at ${v} of light speed. What energy does the crew find?`,
        right: { value: nE, why: `Its momentum is √(${num(E)}² − ${m}²) = ${num(p, 4)}, to the left. So new E = (${num(E)} + ${v} × ${num(p, 4)})/${num(S(v), 4)} = ${num(nE)}.` },
        wrong: [
          { value: (E - v * p) / S(v), why: "That is for a thing that flies the same way as the ship. This one comes at it, so its momentum is negative.", mistake: "wrong-way", work: [`(${num(E)} − ${num(v * p, 4)}) / ${num(S(v), 4)} = ${num((E - v * p) / S(v))}`] },
          { value: (E * (1 + v)) / S(v), why: "You took the momentum to be as large as the energy. That is so only for light.", mistake: "slow-formula", work: [`(${num(E)} + ${v} × ${num(E)}) / ${num(S(v), 4)} = ${num((E * (1 + v)) / S(v))}`] },
          { value: E / S(v), why: "You used only the stretch. The momentum has to be mixed in.", mistake: "one-part-only", work: [`${num(E)} / ${num(S(v), 4)} = ${num(E / S(v))}`] },
          { value: E + v * p, why: "The mixing is right. The division by the root is still missing.", mistake: "stopped-early", work: [`${num(E)} + ${num(v * p, 4)} = ${num(E + v * p)}`] },
        ],
        typed: { unit, hint: "First its momentum from E² − p² = m², with a sign. Then the rule for the energy." },
        solution: [`First the momentum: p² = E² − m² = ${num(E * E)} − ${m * m} = ${num(p * p)}, so its size is ${num(p, 4)}.`, `It points to the left, and the ship flies to the right. So p = −${num(p, 4)}.`, `new E = (E − v p)/√(1 − v²) = (${num(E)} + ${v} × ${num(p, 4)}) / ${num(S(v), 4)}.`, `That is ${num(E + v * p, 4)} / ${num(S(v), 4)} = ${num(nE)}.`],
        sense: "It must be more than before, because the two rush at each other.",
        proof: () => { const u = p / E, rel = (u + v) / (1 + u * v); return built(m, (m * rel) / S(rel)); },
      };
    },
  },
  {
    id: "photon", name: "Light seen by someone who moves",
    spot: "You or the lamp moves, and the question is the energy, the frequency, the wavelength or the color of the light.",
    teach: [
      "Stand in the sea and let the waves come in. Wade toward them, and they hit you more often. Walk back to the beach, and they hit you less often. The waves are the same. It is your motion that changes how often they come. With light it is just so, and the frequency is its color.",
      "For light there is one thing more: your clock and the lamp's clock do not run alike. Both effects together give the factor (1 + v)/√(1 − v²) when you and the lamp come closer. Going apart, v has the other sign: (1 − v)/√(1 − v²), and that is the first factor turned over.",
      "It is the rule for mixing energy and momentum once more. A photon has as much momentum as energy. If it comes at you, its momentum points against you, so v p adds to its energy. If you run away from it, v p is taken off.",
      "Energy and frequency go together, for E = h f. The wavelength does the opposite: twice the frequency is half the wavelength. And the speed of the light is 1 for you as before.",
    ],
    see: {
      demo: { plot: "doppler" },
      guess: "Set the speed to 0.6 and read off the factor. Then guess it for −0.6, when the lamp runs away. Is it −2, 0.5 or 0.4?",
      saw: "At 0.6 it is 2.00, and at −0.6 it is 0.50. Coming and going are the same factor turned over. And at 0.8 it is 3.00, the 3 of the twin on her way home.",
    },
    plan: [
      "Do you and the lamp come closer or go apart? Decide whether the energy must grow or shrink.",
      "Work out the factor (1 + v)/√(1 − v²) for coming closer. For going apart turn it over.",
      "Energy and frequency are multiplied by it, a wavelength is divided by it.",
      "To find the speed from a factor k use v = (k² − 1)/(k² + 1).",
    ],
    say: {
      ask: "You run toward a lamp, and its light is bluer for you. Does the light come at you faster?",
      points: ["No, it still comes at the speed of light", "Its energy and its momentum are larger for you", "More energy means a higher frequency, so a bluer color", "Energy and momentum grow by the same factor, so the speed stays 1"],
      model: "No, it comes at the same speed as before. If I ran toward a ball, it would come at me faster. Light cannot do that. What I notice instead is that each photon has more energy for me. More energy means a higher frequency, and that is a bluer color. Its momentum grows by the same factor as its energy. And since the speed is the one divided by the other, it stays the same.",
    },
    step: "Run to meet a photon",
    make: (r, level): Made | null => {
      const GOOD = [[0.6, 2], [0.8, 3], [5 / 13, 1.5], [0.28, 4 / 3], [0.5, more(0.5)], [0.2, more(0.2)], [0.3, more(0.3)], [0.4, more(0.4)], [0.9, more(0.9)]] as const;
      const show = (v: number) => (Math.abs(v - 5 / 13) < 1e-9 ? "5/13" : String(v));
      /** Count crests, in the view of the lamp: they leave once in a unit of its time, and we fly toward it or away from it. */
      const counted = (v: number, closer: boolean) => { const meet = (n: number) => { let t = 0; const far = 1000, w = closer ? -v : v; t = (n + far) / (1 - w); return t; }; return 1 / ((meet(1) - meet(0)) * S(v)); };
      const [v, k] = r.pick(GOOD), closer = r.chance(0.55), f = closer ? k : 1 / k, how = closer ? "straight toward" : "straight away from";
      if (level === 1) {
        const E = r.pick([1.8, 2, 2.1, 2.4, 2.5, 3, 6, 10, 12]), [lamp, light] = r.pick([["a lamp", E < 3.2 ? "light" : "ultraviolet light"], ["a star", E < 3.2 ? "light" : "ultraviolet light"], ["a laser on a station", E < 3.2 ? "light" : "ultraviolet light"]] as const);
        if (r.chance(0.35)) return {
          question: `You fly ${how} ${lamp} at ${show(v)} of light speed, where √(1 − v²) = ${num(S(v), 4)}. By what factor is the frequency of its light ${closer ? "higher" : "changed"} for you?`,
          right: { value: f, why: closer ? `(1 + ${show(v)})/${num(S(v), 4)} = ${num(k)}.` : `Going away v has the other sign: (1 − ${show(v)})/${num(S(v), 4)} = ${num(f)}.` },
          wrong: [
            { value: 1 / f, why: closer ? "You come closer, so the crests hit you more often, and the factor must be above 1." : "You go away, so the crests hit you less often, and the factor must be below 1.", mistake: "wrong-way", work: [`(1 ${closer ? "−" : "+"} ${show(v)}) / ${num(S(v), 4)} = ${num(1 / f)}`] },
            { value: closer ? 1 + v : 1 - v, why: "That is the rule for sound. For light your slow clock comes in, the division by the root.", mistake: "slow-formula", work: [`1 ${closer ? "+" : "−"} ${show(v)} = ${num(closer ? 1 + v : 1 - v)}`] },
            { value: 1 / S(v), why: "That is only the clocks. You also run toward the crests or away from them.", mistake: "one-part-only", work: [`1 / ${num(S(v), 4)} = ${num(1 / S(v))}`] },
          ],
          typed: { unit: "times", hint: closer ? "(1 + v)/√(1 − v²)." : "Coming closer it is (1 + v)/√(1 − v²). What changes when you go away?" },
          solution: [`Two things change: how fast you run into the crests, and how your clock runs.`, `Together they give (1 ${closer ? "+" : "−"} v)/√(1 − v²) = ${num(closer ? 1 + v : 1 - v, 4)} / ${num(S(v), 4)} = ${num(f)}.`],
          sense: closer ? "Above 1, so the light is bluer. That fits, for you run to meet it." : "Below 1, so the light is redder. That fits, for you leave it behind.",
          proof: () => counted(v, closer),
        };
        return {
          question: `${capital(lamp)} sends out ${light} whose photons have ${num(E)} eV each. You fly ${how} it at ${show(v)} of light speed, where √(1 − v²) = ${num(S(v), 4)}. How much energy does each photon have for you, in eV?`,
          right: { value: E * f, why: `The factor is (1 ${closer ? "+" : "−"} ${show(v)})/${num(S(v), 4)} = ${num(f)}, and ${num(E)} × ${num(f, 4)} = ${num(E * f)} eV.` },
          wrong: [
            { value: E / f, why: closer ? "You run to meet the photons, so each has more energy for you, not less." : "You run away from the photons, so each has less energy for you, not more.", mistake: "wrong-way", work: [`${num(E)} × ${num(1 / f, 4)} = ${num(E / f)} eV`] },
            { value: E * (closer ? 1 + v : 1 - v), why: "The division by the root is missing. Without it the rule fits sound, but not light.", mistake: "slow-formula", work: [`${num(E)} × ${num(closer ? 1 + v : 1 - v, 4)} = ${num(E * (closer ? 1 + v : 1 - v))} eV`] },
            { value: E / S(v), why: "You used only the stretch. The momentum of the photon has to be mixed in.", mistake: "one-part-only", work: [`${num(E)} / ${num(S(v), 4)} = ${num(E / S(v))} eV`] },
            { value: E, why: "The speed of the light is the same for you. Its energy is not.", mistake: "one-must-be-wrong", work: [`${num(E)} eV for everyone`] },
          ],
          typed: { unit: "eV", hint: `Must it be more or less than ${num(E)}? Coming closer the factor is (1 + v)/√(1 − v²), going away (1 − v)/√(1 − v²).` },
          solution: [`A photon has p = E. ${closer ? "It comes at you, so for you as the passing ship p = −E" : "It comes after you, in the direction in which you fly, so p = +E"}.`, `new E = (E − v p)/√(1 − v²) = E × (1 ${closer ? "+" : "−"} ${show(v)}) / ${num(S(v), 4)} = E × ${num(f, 4)}.`, `${num(E)} × ${num(f, 4)} = ${num(E * f)} eV.`],
          sense: `Visible light has between about 1.7 and 3.2 eV. ${E * f > 3.2 ? "What reaches you is ultraviolet." : E * f < 1.7 ? "What reaches you is infrared." : E > 3.2 ? "What reaches you can be seen, though ultraviolet was sent out." : "What reaches you can still be seen, in another color."}`,
          proof: () => E * counted(v, closer),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const lam = r.pick([400, 450, 500, 550, 600, 656, 700]), value = lam / f, color = (n: number) => (n < 380 ? "ultraviolet" : n > 750 ? "infrared" : n < 450 ? "violet" : n < 495 ? "blue" : n < 570 ? "green" : n < 590 ? "yellow" : n < 620 ? "orange" : "red");
          return {
            question: `A lamp shines with a wavelength of ${lam} nm, which is ${color(lam)}. You fly ${how} it at ${show(v)} of light speed. What wavelength reaches you, in nm?`,
            right: { value, why: `The frequency changes by ${num(f, 4)}, so the wavelength by 1/${num(f, 4)}: ${lam} / ${num(f, 4)} = ${num(value)} nm.` },
            wrong: [
              { value: lam * f, why: "You used the factor of the frequency for the wavelength. More waves in a second means shorter waves.", mistake: "upside-down", work: [`${lam} × ${num(f, 4)} = ${num(lam * f)} nm`] },
              { value: lam / (closer ? 1 + v : 1 - v), why: "The root is missing. That rule fits sound, but not light.", mistake: "slow-formula", work: [`${lam} / ${num(closer ? 1 + v : 1 - v, 4)} = ${num(lam / (closer ? 1 + v : 1 - v))} nm`] },
              { value: lam, why: "Light keeps its speed for you, but not its frequency and its wavelength.", mistake: "one-must-be-wrong", work: [`${lam} nm for everyone`] },
            ],
            typed: { unit: "nm", hint: "First the factor for the frequency. Then ask: more waves in each second, are they longer or shorter?" },
            solution: [`You ${closer ? "come closer" : "go away"}, so the frequency changes by (1 ${closer ? "+" : "−"} v)/√(1 − v²) = ${num(closer ? 1 + v : 1 - v, 4)} / ${num(S(v), 4)} = ${num(f, 4)}.`, "The speed of the light is the same for you, and speed is wavelength times frequency. So the wavelength changes by the factor turned over.", `${lam} / ${num(f, 4)} = ${num(value)} nm.`],
            sense: `${closer ? "Shorter waves" : "Longer waves"}, as it must be. What was ${color(lam)} is now ${color(value)}.`,
            proof: () => lam / counted(v, closer),
          };
        }
        if (kind === 1) {
          const q = r.pick([1.1, 1.2, 1.25, 1.3, 1.5, 1.8, 2, 2.5, 3, 4]), w = (q * q - 1) / (q * q + 1), [who, sign] = r.pick([["The light of a far galaxy", "less"], ["The radio signal of a probe", "less"], ["The light of a cloud of gas", "more"], ["The signal of a ship", "more"]] as const);
          return {
            question: `${who} reaches us with ${num(q)} times ${sign === "less" ? "the wavelength" : "the frequency"} with which it was sent. How fast does the source move ${sign === "less" ? "straight away from" : "straight toward"} us, as a share of light speed? Take it as plain motion.`,
            right: { value: w, why: `(1 + v)/√(1 − v²) must be ${num(q)}. Squared, that is (1 + v)/(1 − v) = ${num(q * q)}, and so v = ${num(q * q - 1)} / ${num(q * q + 1)} = ${num(w)}.` },
            wrong: [
              { value: q - 1, why: `That is the rule for slow things, with v as the share of the change.${q >= 2 ? " Here it leads past light speed." : ""}`, mistake: "slow-formula", work: [`${num(q)} − 1 = ${num(q - 1)}`] },
              { value: (q - 1) / (q + 1), why: "The squares are missing. The factor stands for a root.", mistake: "power-left-out", work: [`(${num(q)} − 1) / (${num(q)} + 1) = ${num((q - 1) / (q + 1))}`] },
              { value: 1 / q, why: "That is the factor turned over. It is no speed.", mistake: "stopped-early", work: [`1 / ${num(q)} = ${num(1 / q)}`] },
            ],
            typed: { unit: "of light speed", hint: "(1 + v)/√(1 − v²) is the root of (1 + v)/(1 − v). Square both sides and solve for v." },
            solution: [`${sign === "less" ? `Going apart, the frequency gets smaller by (1 + v)/√(1 − v²), so the waves get longer by it. It is ${num(q)}.` : `Coming closer, the frequency gets larger by (1 + v)/√(1 − v²). It is ${num(q)}.`} With 1 − v² = (1 − v)(1 + v) this becomes √((1 + v)/(1 − v)) = ${num(q)}.`, `Square both sides: (1 + v)/(1 − v) = ${num(q * q)}.`, `So 1 + v = ${num(q * q)} − ${num(q * q)} v, and ${num(q * q + 1)} v = ${num(q * q - 1)}.`, `v = ${num(q * q - 1)} / ${num(q * q + 1)} = ${num(w)} of light speed.`],
            sense: "However large the factor is, this never comes out above 1.",
            proof: () => solve((u) => counted(u, true) - q, 0, 0.9999),
          };
        }
        const ff = r.pick([100, 200, 450, 900, 1500, 2400]);
        return {
          question: `A probe sends radio at ${num(ff)} MHz, by its own clock. It flies ${closer ? "straight toward" : "straight away from"} the Earth at ${show(v)} of light speed. At what frequency must the receiver on the Earth be set, in MHz?`,
          right: { value: ff * f, why: `The factor is (1 ${closer ? "+" : "−"} ${show(v)})/${num(S(v), 4)} = ${num(f, 4)}, and ${num(ff)} × ${num(f, 4)} = ${num(ff * f)} MHz.` },
          wrong: [
            { value: ff / f, why: `It ${closer ? "comes closer, so the frequency must be higher" : "goes away, so the frequency must be lower"}.`, mistake: "wrong-way", work: [`${num(ff)} / ${num(f, 4)} = ${num(ff / f)}`] },
            { value: ff * S(v), why: "That is only the slow clock of the probe. The way of the waves also gets " + (closer ? "shorter" : "longer") + " all the time.", mistake: "one-part-only", work: [`${num(ff)} × ${num(S(v), 4)} = ${num(ff * S(v))}`] },
            { value: ff / (closer ? 1 - v : 1 + v), why: "The crests are right. But the probe's clock runs slow for us, and that is missing.", mistake: "slow-formula", work: [`${num(ff)} / ${num(closer ? 1 - v : 1 + v, 4)} = ${num(ff / (closer ? 1 - v : 1 + v))}`] },
          ],
          typed: { unit: "MHz", hint: "It does not matter whether the probe or the Earth is said to move. Only coming closer or going apart counts." },
          solution: [`Only the motion of the one compared with the other counts, so take the usual factor. They ${closer ? "come closer" : "go apart"}.`, `(1 ${closer ? "+" : "−"} v)/√(1 − v²) = ${num(closer ? 1 + v : 1 - v, 4)} / ${num(S(v), 4)} = ${num(f, 4)}.`, `${num(ff)} × ${num(f, 4)} = ${num(ff * f)} MHz.`],
          sense: "Engineers do this for every probe, and from the shift they read how fast it flies.",
          // From the view of the Earth: crests leave the moving probe at the rate of its slow clock, each from another distance.
          proof: () => { const beat = 1 / (ff * S(v)), arrive = (n: number) => n * beat + (closer ? -1 : 1) * v * n * beat; return 1 / (arrive(1) - arrive(0)); },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const E = r.pick([1, 1.5, 2, 2.5, 3, 5]), value = E * f * f;
        return {
          question: `A mirror flies ${closer ? "straight toward" : "straight away from"} a laser at ${show(v)} of light speed. The laser sends photons of ${num(E)} eV at it, and they bounce straight back. How much energy has each photon when it is back at the laser, in eV?`,
          right: { value, why: `The factor ${num(f, 4)} comes in twice, once on the way to the mirror and once on the way back: ${num(E)} × ${num(f, 4)}² = ${num(value)} eV.` },
          wrong: [
            { value: E * f, why: "That is the energy as seen from the mirror. On the way back the mirror is a moving lamp, and the factor comes in once more.", mistake: "one-part-only", work: [`${num(E)} × ${num(f, 4)} = ${num(E * f)} eV`] },
            { value: E, why: "A mirror at rest gives it all back. This one moves, and it does work on the light or takes some out.", mistake: "slow-formula", work: [`${num(E)} eV out, ${num(E)} eV back`] },
            { value: E / (f * f), why: closer ? "The mirror comes at the light, like a racket at a ball. The photon must gain." : "The mirror runs away. The photon must lose.", mistake: "wrong-way", work: [`${num(E)} / ${num(f, 4)}² = ${num(E / (f * f))} eV`] },
            { value: E * 2 * f, why: "The factor comes in twice. That means times itself, not times 2.", mistake: "power-left-out", work: [`${num(E)} × 2 × ${num(f, 4)} = ${num(E * 2 * f)} eV`] },
          ],
          typed: { unit: "eV", hint: "Ride on the mirror first. What energy does the photon have there? For the laser the mirror then is a lamp that moves." },
          solution: [`Ride on the mirror. It ${closer ? "meets" : "runs away from"} the light, so there each photon has ${num(E)} × ${num(f, 4)} = ${num(E * f, 4)} eV.`, "For the rider the mirror is at rest, so the photon flies back with the same energy.", `Now back to the laser. For it the mirror is a lamp that ${closer ? "comes closer" : "goes away"}, so the same factor comes in again.`, `${num(E * f, 4)} × ${num(f, 4)} = ${num(value)} eV.`],
          sense: closer ? "The extra energy comes from the mirror. The light pushes it back and slows it down." : "What the light has lost has gone into the mirror. The light pushes it along.",
          // The bounce itself, for the laser: a very heavy mirror, with energy and momentum balanced.
          proof: () => { const w = closer ? -v : v, M = 1e7, G = M / S(w), P = w * G; return solve((back) => { const e = G + E - back, q = P + E + back; return e * e - q * q - M * M; }, 0, 60 * E); },
        };
      }
      if (kind === 1) {
        const [name, m] = r.pick([["neutral pion", 135], ["eta particle", 548]] as const), forward = r.chance(0.6), value = (m / 2) * (forward ? k : 1 / k);
        return {
          question: `${capital(an(name))} has the mass ${m} MeV, with c = 1. It flies at ${show(v)} of light speed and breaks up into two photons, one straight ahead and one straight back. How much energy does the one that flies ${forward ? "ahead" : "back"} have for us, in MeV?`,
          right: { value, why: `At rest each photon would get ${num(m / 2)} MeV. The one that flies ${forward ? "ahead comes from a source that moves with it, so times" : "back is left behind by its source, so divided by"} ${num(k, 4)}: ${num(value)} MeV.` },
          wrong: [
            { value: m / 2, why: `That is right for someone who flies along with the ${name}. For us its motion comes in.`, mistake: "one-must-be-wrong", work: [`${m} / 2 = ${num(m / 2)} MeV`] },
            { value: (m / 2) * (forward ? 1 / k : k), why: `That is the energy of the other photon, the one that flies ${forward ? "back" : "ahead"}.`, mistake: "wrong-way", work: [`${num(m / 2)} ${forward ? "/" : "×"} ${num(k, 4)} = ${num((m / 2) * (forward ? 1 / k : k))} MeV`] },
            { value: m / S(v) / 2, why: "You shared all the energy evenly. But the two must also carry on the momentum, so the one ahead has more.", mistake: "one-book-only", work: [`${m} / ${num(S(v), 4)} = ${num(m / S(v), 4)} MeV in all`, `Half of it: ${num(m / S(v) / 2)} MeV`] },
          ],
          typed: { unit: "MeV", hint: `Start with someone who flies along with the ${name}. Then go over to us, as with a lamp that moves.` },
          solution: [`Fly along with it. There it is at rest, and the two photons share its ${m} MeV evenly: ${num(m / 2)} MeV each.`, `For us the source moves at ${show(v)}. The factor is (1 + v)/√(1 − v²) = ${num(1 + v, 4)} / ${num(S(v), 4)} = ${num(k, 4)}.`, forward ? `The photon ahead flies the way the source moves, toward us if we stand in front. So its energy is multiplied: ${num(m / 2)} × ${num(k, 4)} = ${num(value)} MeV.` : `The photon that flies back is left behind by its source. So its energy is divided: ${num(m / 2)} / ${num(k, 4)} = ${num(value)} MeV.`],
          sense: `Check the total: ${num((m / 2) * k, 4)} + ${num(m / 2 / k, 4)} = ${num(m / S(v), 4)} MeV, and that is m/√(1 − v²), as it must be.`,
          // Only the two books: energy and momentum of both photons together.
          proof: () => { const E = m / S(v), p = v * E; return solve((a) => { const b = E - a; return a - b - (forward ? p : -p); }, 0, 2 * E); },
        };
      }
      const E = r.pick([1, 2, 2.5, 3, 4, 10]), [w, c0, s0] = [v, 0.6, 0.8], u = r.pick([0, c0]), toward = u === 0 ? "at a right angle to your flight" : "at a slant, so that 0.6 of its motion points against your flight and 0.8 of it to the side", value = (E * (1 + u * w)) / S(w);
      return {
        question: `You fly at ${show(w)} of light speed through a beam of light. For the lamp the beam goes ${toward}, and each photon has ${num(E)} eV. How much energy does each photon have for you, in eV?`,
        right: { value, why: u === 0 ? `Its momentum has no part along your flight, so new E = E/√(1 − v²) = ${num(E)} / ${num(S(w), 4)} = ${num(value)} eV.` : `Only the part of the momentum along your flight mixes in, and that is −0.6 E. So new E = ${num(E)} × (1 + 0.6 × ${show(w)})/${num(S(w), 4)} = ${num(value)} eV.` },
        wrong: [
          { value: E * more(w), why: "That is for light that comes straight at you. Here " + (u === 0 ? "no part" : "only 0.6") + " of its momentum points against your flight.", mistake: "one-part-only", work: [`${num(E)} × (1 + ${show(w)}) / ${num(S(w), 4)} = ${num(E * more(w))} eV`] },
          { value: E, why: u === 0 ? "It comes from the side, and it is still changed, by the root. That is the slow clock all by itself." : "Its speed is the same for you, but not its energy.", mistake: "slow-formula", work: [`${num(E)} eV for everyone`] },
          ...(u === 0 ? [{ value: E * S(w), why: "You multiplied by the root. In E − v p with p = 0 the E is left, and it is divided by the root.", mistake: "upside-down", work: [`${num(E)} × ${num(S(w), 4)} = ${num(E * S(w))} eV`] }] : [{ value: (E * (1 - u * w)) / S(w), why: "That is for light that comes after you. This light points against your flight.", mistake: "wrong-way", work: [`${num(E)} × (1 − ${num(u * w, 4)}) / ${num(S(w), 4)} = ${num((E * (1 - u * w)) / S(w))} eV`] }, { value: E / S(w), why: "You used only the stretch. A part of the momentum has to be mixed in.", mistake: "one-part-only", work: [`${num(E)} / ${num(S(w), 4)} = ${num(E / S(w))} eV`] }]),
        ],
        typed: { unit: "eV", hint: "new E = (E − v p)/√(1 − v²), where p is only the part of the momentum along your flight." },
        solution: ["The momentum of a photon is as large as its energy, and it points the way the light goes.", u === 0 ? "The light goes across your flight. So along your flight its momentum is 0." : `Of this ${num(E)}, 0.6 points against your flight: p = −0.6 × ${num(E)} = −${num(0.6 * E)}. The part to the side does not mix in.`, `new E = (E − v p)/√(1 − v²) = ${u === 0 ? num(E) : `(${num(E)} + ${show(w)} × ${num(0.6 * E)})`} / ${num(S(w), 4)} = ${num(value)} eV.`],
        sense: u === 0 ? "So even light from the side is bluer for you, by your slow clock alone. With sound nothing like that happens." : "Less than for light straight from ahead, and more than for light from the side.",
        // The four parts of the momentum, with the side left as it is: what comes out must still have no mass.
        proof: () => { const side = E * (u === 0 ? 1 : s0), along = mix(w, -u * E, E).X; return Math.hypot(side, along); },
      };
    },
  },
  {
    id: "whole-crowd", name: "The mass of a whole crowd",
    spot: "Several particles or photons are taken together, before or after something happens. Asked is their mass, their number, or whether a process is possible at all.",
    teach: [
      "Put a mirror box on a scale and let light run to and fro in it. No photon has any mass. But the box with the light is a little heavier than without it. So a crowd can have a mass that none of its members has.",
      "How do you find it? Do as with one particle, only with the totals. Add all energies. Add all momenta, with their directions. Then M = √(E² − p²). Two photons of 3 that fly apart in opposite directions have E = 6 and p = 0, so M = 6. If they fly side by side, E = 6 and p = 6, and M is 0.",
      "So the mass of a crowd counts the energy that is left when the motion of the whole is taken out. It is what somebody finds for whom the crowd as a whole stands still.",
      "Total energy and total momentum are the same before and after everything that happens. So M is the same as well. That is a quick test: if one particle at rest is to turn into light, the light must have the same M. A single photon has M = 0, so there must be at least two.",
    ],
    plan: [
      "Decide what belongs to the crowd.",
      "Add the energies. Add the momenta as arrows: opposite ones cancel, and those at a right angle go by Pythagoras.",
      "M = √(E² − p²) for the whole.",
      "Before and after must have the same E, the same p, and so the same M.",
    ],
    say: {
      ask: "How can two photons without any mass have a mass together?",
      points: ["Mass is √(E² − p²), and that goes for a crowd as well", "Energies always add up", "Momenta are arrows and may cancel", "When they cancel, all the energy is mass of the pair"],
      model: "Mass is what is left of the energy when the motion has been taken out. One photon is nothing but motion, so nothing is left. But when two fly in opposite directions, the pair as a whole does not fly anywhere. Their momenta cancel, and both energies remain. So the pair has a mass. One can really see it: such a pair can come from a heavy particle that was at rest, and it has just the same mass as that one.",
    },
    step: "Two become one",
    before: { lesson: "relativistic-energy", what: "two lumps of clay that stick together, and why the big lump has more mass" },
    make: (r, level): Made | null => {
      type Bit = readonly [E: number, px: number, py?: number];
      /** Move along with the crowd until it stands still as a whole. The energy that is left there is its mass. */
      const still = (bits: readonly Bit[]) => {
        const E = bits.reduce((t, b) => t + b[0], 0), px = bits.reduce((t, b) => t + b[1], 0), py = bits.reduce((t, b) => t + (b[2] ?? 0), 0), size = Math.hypot(px, py);
        if (size < 1e-12) return E;
        // Turn the paper so that all of the momentum lies along one line.
        const v = solve((w) => -bits.reduce((t, b) => t + mix(w, (b[1] * px + (b[2] ?? 0) * py) / size, b[0]).X, 0), 0, 0.999999);
        return bits.reduce((t, b) => t + mix(v, (b[1] * px + (b[2] ?? 0) * py) / size, b[0]).T, 0);
      };
      const unit = "MeV";
      if (level === 1) {
        const kind = r.int(0, 3), E = r.pick([0.511, 1, 1.5, 2, 3, 5, 10, 25, 67.5, 100]);
        if (kind === 0) return {
          question: `Two photons of ${num(E)} MeV each fly apart in exactly opposite directions. Take the two as one system, with c = 1. What is its mass, in MeV?`,
          right: { value: 2 * E, why: `The energies add up to ${num(2 * E)}, and the momenta cancel. √(${num(2 * E)}² − 0²) = ${num(2 * E)}.` },
          wrong: [
            { value: 0, why: "That is the sum of the two masses. But masses do not add up. Energies do, and momenta as arrows.", mistake: "masses-add", work: ["0 + 0 = 0"] },
            { value: E, why: "That is the energy of one photon. There are two.", mistake: "one-part-only", work: [`${num(E)} MeV`] },
            { value: 2 * E * Math.SQRT2, why: "You added the momenta as well. They point in opposite directions, so they cancel.", mistake: "like-on-paper", work: [`√(${num(2 * E)}² + ${num(2 * E)}²) = ${num(2 * E * Math.SQRT2)}`] },
          ],
          typed: { unit, hint: "Total energy? Total momentum, with directions? Then M² = E² − p²." },
          solution: [`Energy: ${num(E)} + ${num(E)} = ${num(2 * E)} MeV.`, `Momentum: each has ${num(E)}, but in opposite directions. Together that is 0.`, `M = √(${num(2 * E)}² − 0²) = ${num(2 * E)} MeV.`],
          sense: `Such a pair could come from a particle at rest with just this mass.${E === 0.511 ? " Here it could be an electron and its partner." : E === 67.5 ? " Here it is the neutral pion." : ""}`,
          proof: () => still([[E, E], [E, -E]]),
        };
        if (kind === 1) {
          const E2 = r.pick([1, 2, 4, 6, 8, 12]), way = r.pick(["side by side in the same direction", "one behind the other in the same direction", "straight ahead in the same beam"]), none = "Nothing at all, so 0 MeV";
          if (E === E2) return null;
          return {
            question: `Two photons of ${num(E)} MeV and ${num(E2)} MeV fly ${way}. Take the two as one system, with c = 1. What mass does it have?`,
            right: { text: none, value: none, why: `Energy and momentum both add up to ${num(E + E2)}, so E² − p² is 0.` },
            wrong: [
              { text: `As much as their energy, ${num(E + E2)} MeV`, value: "sum", why: "That would be so if their momenta canceled. Here both point the same way and add up.", mistake: "one-book-only", work: [`${num(E)} + ${num(E2)} = ${num(E + E2)}`] },
              { text: `√(${num(E)}² + ${num(E2)}²) = ${num(Math.hypot(E, E2))} MeV`, value: "root", why: "You put the two energies together like the sides of a triangle. Energies add up plainly, and so do momenta that point the same way.", mistake: "like-on-paper" },
              { text: `The difference, ${num(Math.abs(E - E2))} MeV`, value: "difference", why: "Nothing is subtracted here. Both the energies and the momenta add up.", mistake: "wrong-way" },
            ],
            solution: [`Energy: ${num(E)} + ${num(E2)} = ${num(E + E2)} MeV.`, `Momentum: a photon has as much of it as it has energy. Both point the same way, so again ${num(E + E2)}.`, `M² = ${num(E + E2)}² − ${num(E + E2)}² = 0.`],
            sense: "The pair flies on at the speed of light as a whole. Something with a mass could not.",
            proof: () => { let least = Infinity; for (let v = 0; v < 0.99999; v = 1 - (1 - v) * 0.5) least = Math.min(least, mix(v, E + E2, E + E2).T); return least < 0.01 * (E + E2) ? none : "sum"; },
          };
        }
        if (kind === 2) {
          const [what, M] = r.pick([["an electron and its antiparticle", 1.022], ["a neutral pion", 135], ["an eta particle", 548], ["a muon and its antiparticle", 211.4]] as const), two = "At least two, so that momenta can cancel";
          return {
            question: `${capital(what)} at rest, ${num(M)} MeV in all, ${what.includes(" and ") ? "turn" : "turns"} into light. How many photons can it be?`,
            right: { text: two, value: two, why: "Before, the momentum is zero. One photon alone always has some, as much as its energy." },
            wrong: [
              { text: "One is enough, if it has all the energy", value: "one", why: `It would carry ${num(M)} MeV of momentum out of nothing. The energy would balance, and the momentum would not.`, mistake: "one-book-only", work: [`${num(M)} = ${num(M)}, so it works out`] },
              { text: "Exactly as many as there were particles", value: "same", why: "The number of particles is not conserved. Even a single pion makes two photons.", mistake: "counts-pieces" },
              { text: "None, because photons have no mass", value: "none", why: "The pair of photons as a whole does have the mass. Masses of the parts do not add up.", mistake: "masses-add" },
            ],
            solution: ["Keep two books. Energy before: " + num(M) + " MeV. Momentum before: 0.", "One photon has as much momentum as energy. If it took the energy, there would be momentum that nothing cancels.", "Two photons can fly off back to back. Their momenta cancel, and their energies add up."],
            sense: "Or by the mass: before it is " + num(M) + " MeV. A single photon has mass 0, and the mass of the whole cannot change.",
            proof: () => { for (let n = 1; n < 6; n++) { const each = M / n, least = n === 1 ? each : 0; if (least < 1e-9) return n === 2 ? two : "more"; } return "none"; },
          };
        }
        const [p0, m0, E0] = r.pick(sides), k = r.pick([1, 2, 10]), name = r.pick(["particles", "nuclei", "pieces"]);
        return {
          question: `Two equal ${name} fly apart in opposite directions, equally fast. Each has the mass ${num(m0 * k)} MeV and the energy ${num(E0 * k)} MeV, with c = 1. Take the two as one system. What is its mass, in MeV?`,
          right: { value: 2 * E0 * k, why: `The momenta cancel, so all the energy is mass of the whole: 2 × ${num(E0 * k)} = ${num(2 * E0 * k)}.` },
          wrong: [
            { value: 2 * m0 * k, why: "You added the masses. But the motion of the two inside the system counts as well.", mistake: "masses-add", work: [`2 × ${num(m0 * k)} = ${num(2 * m0 * k)}`] },
            { value: E0 * k, why: "That is what one of them has. There are two.", mistake: "one-part-only", work: [`${num(E0 * k)} MeV`] },
            { value: 2 * k * Math.hypot(E0, p0), why: "You added squares, and you gave the whole a momentum. The two momenta cancel.", mistake: "like-on-paper", work: [`p of each: ${num(p0 * k)}`, `2 × √(${num(E0 * k)}² + ${num(p0 * k)}²) = ${num(2 * k * Math.hypot(E0, p0))}`] },
          ],
          typed: { unit, hint: "Total energy and total momentum. Which of the two is zero?" },
          solution: [`Energy: 2 × ${num(E0 * k)} = ${num(2 * E0 * k)} MeV.`, "Momentum: equally large and opposite, so together 0.", `M = √(${num(2 * E0 * k)}² − 0²) = ${num(2 * E0 * k)} MeV.`],
          sense: `It is ${num(2 * (E0 - m0) * k)} MeV more than the two masses. That is their energy of motion.`,
          proof: () => still([[E0, p0], [E0, -p0]]) * k,
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [E1, E2, M] = r.pick([[1, 4, 4], [2, 8, 8], [4, 9, 12], [1, 9, 6], [9, 16, 24], [3, 12, 12], [5, 20, 20], [1, 16, 8], [2, 18, 12], [4, 25, 20], [4, 16, 16], [0.5, 2, 2], [10, 40, 40], [2, 32, 16]] as const), k = r.pick([1, 1, 10]);
          return {
            question: `Two photons fly straight at each other. One has ${num(E1 * k)} MeV, the other ${num(E2 * k)} MeV. What is the mass of the pair, in MeV, with c = 1?`,
            right: { value: M * k, why: `E = ${num((E1 + E2) * k)}, and the momenta leave ${num((E2 - E1) * k)}. √(${num((E1 + E2) * k)}² − ${num((E2 - E1) * k)}²) = ${num(M * k)}.` },
            wrong: [
              { value: (E1 + E2) * k, why: "That would be right for equal photons, whose momenta cancel. Here some momentum is left over.", mistake: "one-book-only", work: [`${num(E1 * k)} + ${num(E2 * k)} = ${num((E1 + E2) * k)}`] },
              { value: 0, why: "Neither has a mass alone. But masses do not add up.", mistake: "masses-add", work: ["0 + 0 = 0"] },
              { value: Math.hypot(E1 + E2, E2 - E1) * k, why: "You added the squares. The momentum has to be taken out.", mistake: "like-on-paper", work: [`√(${num((E1 + E2) * k)}² + ${num((E2 - E1) * k)}²) = ${num(Math.hypot(E1 + E2, E2 - E1) * k)}`] },
              { value: 2 * E1 * k, why: "You took energy less momentum, without the squares.", mistake: "power-left-out", work: [`${num((E1 + E2) * k)} − ${num((E2 - E1) * k)} = ${num(2 * E1 * k)}`] },
            ],
            typed: { unit, hint: "Give the momenta signs. What is left of them?" },
            solution: [`Energy: ${num(E1 * k)} + ${num(E2 * k)} = ${num((E1 + E2) * k)} MeV.`, `Momentum: +${num(E1 * k)} and −${num(E2 * k)}. Together the size is ${num((E2 - E1) * k)}.`, `M² = ${num((E1 + E2) * k)}² − ${num((E2 - E1) * k)}² = ${num(M * M * k * k)}, and M = ${num(M * k)} MeV.`],
            sense: `Someone who runs away from the stronger one, and toward the weaker, finds two equal photons of ${num((M * k) / 2)} MeV.`,
            proof: () => still([[E1, E1], [E2, -E2]]) * k,
          };
        }
        if (kind === 1) {
          const [E1, E2, M] = r.pick([[8, 9, 12], [2, 9, 6], [1, 8, 4], [4, 8, 8], [6, 12, 12], [5, 10, 10], [1, 18, 6], [2, 4, 4], [3, 6, 6], [2, 16, 8], [4, 18, 12], [9, 32, 24], [8, 25, 20]] as const), k = r.pick([1, 1, 10]), p = Math.hypot(E1, E2);
          return {
            question: `One photon of ${num(E1 * k)} MeV flies north and one of ${num(E2 * k)} MeV flies east, away from the same point. What is the mass of the pair, in MeV, with c = 1?`,
            right: { value: M * k, why: `E = ${num((E1 + E2) * k)}. The momenta stand at a right angle, so p² = ${num(E1 * E1 * k * k)} + ${num(E2 * E2 * k * k)}. And E² − p² = ${num(M * M * k * k)}.` },
            wrong: [
              { value: (E1 + E2) * k, why: "That is the energy. The momenta do not cancel here, so they have to be taken out.", mistake: "one-book-only", work: [`${num(E1 * k)} + ${num(E2 * k)} = ${num((E1 + E2) * k)}`] },
              { value: 0, why: "You added the momenta plainly, as if both flew the same way, or you added the masses. Here the arrows stand at a right angle.", mistake: "masses-add", work: ["0 + 0 = 0"] },
              { value: p * k, why: "That is the size of the total momentum. The mass is still to be found from it and the energy.", mistake: "stopped-early", work: [`√(${num(E1 * k)}² + ${num(E2 * k)}²) = ${num(p * k)}`] },
              { value: (E1 + E2 - p) * k, why: "You took energy less momentum, without the squares.", mistake: "power-left-out", work: [`${num((E1 + E2) * k)} − ${num(p * k, 4)} = ${num((E1 + E2 - p) * k)}`] },
            ],
            typed: { unit, hint: "The energies add up plainly. The momenta are two arrows at a right angle." },
            solution: [`Energy: ${num(E1 * k)} + ${num(E2 * k)} = ${num((E1 + E2) * k)} MeV.`, `Momentum: two arrows at a right angle, so p² = ${num(E1 * k)}² + ${num(E2 * k)}² = ${num(p * p * k * k)}.`, `M² = E² − p² = ${num((E1 + E2) ** 2 * k * k)} − ${num(p * p * k * k)} = ${num(M * M * k * k)}.`, `M = ${num(M * k)} MeV.`],
            sense: "More than for two that fly side by side, 0, and less than for two that fly apart back to back.",
            proof: () => still([[E1, 0, E1], [E2, E2, 0]]) * k,
          };
        }
        const [v, sv] = r.pick([[0.6, 0.8], [0.8, 0.6], [0.28, 0.96]] as const), E = r.pick([2, 2.5, 4, 5, 6, 8, 10, 12, 20]), P = (v * E) / sv, things = r.pick(["pieces", "drops", "particles"]);
        return {
          question: `Some ${things} crash into one lump, which stands still for you. For a crew that flies past at ${v} of light speed the lump has the momentum ${num(P, 4)}, in units with c = 1. How much energy did all the ${things} together have for you before the crash?`,
          right: { value: E, why: `The lump has p = 0 for you, so for the crew its momentum is v E/√(1 − v²) = ${v} E/${sv}. That is ${num(P, 4)} for E = ${num(E)}, and energy is conserved.` },
          wrong: [
            { value: P, why: "That is the momentum that the crew find. For you it comes from an energy.", mistake: "stopped-early", work: [`E = ${num(P, 4)}`] },
            { value: P / v, why: "The root is missing in new p = (p − v E)/√(1 − v²).", mistake: "power-left-out", work: [`${num(P, 4)} / ${v} = ${num(P / v)}`] },
            { value: P / (v * sv), why: "You divided by the root. In the rule it stands below the line, so when you solve for E it goes to the top.", mistake: "upside-down", work: [`${num(P, 4)} / (${v} × ${sv}) = ${num(P / (v * sv))}`] },
          ],
          typed: { unit: "in those units", hint: "new p = (p − v E)/√(1 − v²). Here p is 0 for you." },
          solution: [`For you the lump has no momentum. For the crew new p = (0 − ${v} × E)/√(1 − ${v}²) = −${v} E/${sv}.`, `Its size is ${num(P, 4)}. So E = ${num(P, 4)} × ${sv} / ${v} = ${num(E)}.`, `Energy is conserved for you, so all the ${things} together had ${num(E)} before the crash.`],
          sense: "The crew only needed the momentum, and still they know your energy. The two are one thing.",
          proof: () => solve((q) => Math.abs(mix(v, 0, q).X) - P, 0, 1000),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const m = r.pick([1, 2, 4, 5, 8, 9, 10]), E = r.pick([1, 2, 2.5, 3, 4, 6, 7.5, 10, 12, 20]), M = Math.sqrt(m * m + 2 * m * E), speed = r.chance(0.4), value = speed ? E / (E + m) : M, thing = r.pick(["A nucleus", "A particle", "A piece of a nucleus"]);
        if (E / m > 4) return null;
        return {
          question: `${thing} at rest, with the mass ${m}, swallows a photon of the energy ${num(E)}, in the same units, with c = 1. ${speed ? "How fast does it fly afterward, as a share of light speed?" : "What is its mass afterward?"}`,
          right: { value, why: speed ? `It has the energy ${m} + ${num(E)} = ${num(m + E)} and the momentum ${num(E)}. The speed is p/E = ${num(E)} / ${num(m + E)} = ${num(value)}.` : `It has the energy ${num(m + E)} and the momentum ${num(E)}. So M = √(${num(m + E)}² − ${num(E)}²) = ${num(M)}.` },
          wrong: speed ? [
            { value: E / m, why: "You used p = m v with the old mass. All its energy belongs below the line, the photon's too.", mistake: "slow-formula", work: [`${num(E)} / ${m} = ${num(E / m)}`] },
            { value: E / M, why: "You divided by the new mass. The speed is p divided by the energy.", mistake: "slow-formula", work: [`M = ${num(M)}`, `${num(E)} / ${num(M)} = ${num(E / M)}`] },
            { value: m / (m + E), why: "That is the share of the energy that was there before. The momentum came from the photon.", mistake: "wrong-way", work: [`${m} / ${num(m + E)} = ${num(m / (m + E))}`] },
          ] : [
            { value: m + E, why: "You balanced the energy alone. The photon also brings momentum, and a part of the energy goes into flying on.", mistake: "one-book-only", work: [`${m} + ${num(E)} = ${num(m + E)}`] },
            { value: m, why: "The photon has no mass, but it leaves energy inside. Masses do not add up.", mistake: "masses-add", work: [`${m} + 0 = ${m}`] },
            { value: Math.hypot(m, E), why: "You put mass and energy together like two sides of a triangle. First add the energies, and then take the momentum out.", mistake: "like-on-paper", work: [`√(${m}² + ${num(E)}²) = ${num(Math.hypot(m, E))}`] },
          ],
          typed: { unit: speed ? "of light speed" : "in those units", hint: "Energy and momentum are the same before and after. The thing at rest brings energy but no momentum. The photon brings both." },
          solution: [`Before: the energy is ${m} + ${num(E)} = ${num(m + E)}. The momentum is that of the photon, ${num(E)}.`, "Both are the same afterward, and there is only one thing left to have them.", speed ? `Its speed is p/E = ${num(E)} / ${num(m + E)} = ${num(value)} of light speed.` : `M² = ${num(m + E)}² − ${num(E)}² = ${num(M * M)}, and M = ${num(M)}.`],
          sense: speed ? `Its mass has grown as well, to √(${num(m + E)}² − ${num(E)}²) = ${num(M)}.` : `More than ${m}, because it now holds some energy inside, and less than ${num(m + E)}, because it flies.`,
          proof: () => { const bits: Bit[] = [[m, 0], [E, E]]; return speed ? solve((w) => -(mix(w, 0, m).X + mix(w, E, E).X), 0, 0.99999) : still(bits); },
        };
      }
      if (kind === 1) {
        const [M, m] = r.pick([[10, 8], [10, 6], [5, 4], [5, 3], [4, 2], [8, 4], [20, 12], [6, 3], [12, 6], [10, 4], [20, 10], [15, 12]] as const), E = (M * M - m * m) / (2 * M), ask = r.chance(0.6), value = ask ? E : E / (M - E);
        return {
          question: `A heavy particle of mass ${M} is at rest. It breaks up into a photon and a lighter particle of mass ${m}, in units with c = 1. ${ask ? "How much energy does the photon have?" : "How fast does the lighter particle fly, as a share of light speed?"}`,
          right: { value, why: `Energy: ${M} = E + √(E² + ${m * m}), for both have the same momentum E. That gives E = (${M * M} − ${m * m}) / ${2 * M} = ${num(E)}${ask ? "" : `, and the speed is ${num(E)} / ${num(M - E)} = ${num(value)}`}.` },
          wrong: ask ? [
            { value: M - m, why: "That is all the energy that comes free. But the lighter particle has to fly the other way, or the momentum would not balance, and it takes a part.", mistake: "one-book-only", work: [`${M} − ${m} = ${M - m}`] },
            { value: M / 2, why: "Half each is right for two equal pieces. The lighter particle needs energy for its mass.", mistake: "one-part-only", work: [`${M} / 2 = ${num(M / 2)}`] },
            { value: (M - m) / 2, why: "You shared the free energy evenly. But the momenta must be equal, and then the photon gets more.", mistake: "one-book-only", work: [`(${M} − ${m}) / 2 = ${num((M - m) / 2)}`] },
          ] : [
            { value: E, why: "That is the energy and also the momentum of the photon. The speed of the other one is its momentum divided by its energy.", mistake: "stopped-early", work: [`(${M * M} − ${m * m}) / ${2 * M} = ${num(E)}`] },
            { value: E / m, why: "You used p = m v. For fast things the momentum has to be divided by the energy, not by the mass.", mistake: "slow-formula", work: [`${num(E)} / ${m} = ${num(E / m)}`] },
            { value: (M - m) / M, why: "You let the photon take all the free energy. The lighter one flies too and has a part of it.", mistake: "one-book-only", work: [`${M - m} / ${M} = ${num((M - m) / M)}`] },
          ],
          typed: { unit: ask ? "in those units" : "of light speed", hint: "Before there is no momentum, so the two have equal and opposite ones. The photon's is as large as its energy E. Then the lighter one has the energy M − E." },
          solution: [`Before the momentum is 0. So the lighter particle has as much momentum as the photon, the other way, and that is E.`, `The energy left for it is ${M} − E.`, `Its mass is ${m}: (${M} − E)² − E² = ${m * m}. Multiply out, and E² cancels: ${M * M} − ${2 * M} E = ${m * m}.`, `E = (${M * M} − ${m * m}) / ${2 * M} = ${num(E)}.`, ...(ask ? [] : [`The lighter one has the energy ${M} − ${num(E)} = ${num(M - E)} and the momentum ${num(E)}. Its speed is ${num(E)} / ${num(M - E)} = ${num(value)}.`])],
          sense: ask ? `Less than ${M - m}, because the lighter one kicks back and takes the rest.` : `Its factor 1/√(1 − v²) is ${num(M - E)} / ${m} = ${num((M - E) / m)}.`,
          proof: () => { const q = solve((x) => x + Math.hypot(x, m) - M, 0, M); return ask ? q : solve((v) => (m * v) / S(v) - q, 0, 0.99999); },
        };
      }
      const [what, m, unitE] = r.pick([["an electron and its antiparticle, 0.511 MeV each", 0.511, "MeV"], ["a muon and its antiparticle, 105.7 MeV each", 105.7, "MeV"]] as const), E1 = m < 1 ? r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 1, 1.5, 2, 5, 10, 50, 100]) : r.pick([10, 20, 25, 40, 50, 200, 300, 500, 1000, 2000]), value = (m * m) / E1;
      return {
        question: `Two photons meet head-on and make ${what}. One photon has ${num(E1)} ${unitE}. How much energy must the other one have at least, in ${unitE}, with c = 1?`,
        right: { value, why: `The pair of photons must have a mass of at least 2 × ${m}. Head-on M² = 4 E₁E₂, so E₂ = ${m}² / ${num(E1)} = ${num(value)}.` },
        wrong: [
          ...(2 * m - E1 > 0 ? [{ value: 2 * m - E1, why: "You balanced the energy alone. If the photons are not equal, momentum is left over, and the new pair has to fly on. That costs more.", mistake: "one-book-only", work: [`2 × ${m} − ${num(E1)} = ${num(2 * m - E1)}`] }] : []),
          { value: m, why: "That would be right for two equal photons. This one is not equal, so the other must make up for it.", mistake: "one-part-only", work: [`${m} for each`] },
          { value: (4 * m * m) / E1, why: "The mass of the photon pair is 2 √(E₁E₂). The 2 has been left out.", mistake: "power-left-out", work: [`(2 × ${m})² / ${num(E1)} = ${num((4 * m * m) / E1)}`] },
          { value: 2 * m, why: "That is the mass that has to come out. It has to be compared with the mass of the two photons together.", mistake: "stopped-early", work: [`2 × ${m} = ${num(2 * m)}`] },
        ],
        typed: { unit: unitE, hint: "The mass of the two photons together must be at least as large as that of the two new particles at rest side by side." },
        solution: [
          `At the least, the two new particles lie side by side at rest, for someone who flies along with them. Then their mass together is 2 × ${m} = ${num(2 * m)}.`,
          "The mass of the whole does not change, so the two photons must have just as much. Head-on their energy is E₁ + E₂, and their momentum E₁ − E₂.",
          "M² = (E₁ + E₂)² − (E₁ − E₂)² = 4 E₁E₂.",
          `So 4 E₁E₂ = (2 × ${m})², and E₂ = ${m}² / E₁ = ${num(m * m, 4)} / ${num(E1)} = ${num(value)} ${unitE}.`,
        ],
        sense: E1 > m ? "One is stronger than it needs to be, so a weaker partner will do. In this way the light of the stars stops the strongest gamma rays on their long way to us." : "One is weak, so its partner has to be all the stronger.",
        proof: () => solve((q) => still([[E1, E1], [q, -q]]) - 2 * m, 0, (100 * m * m) / E1),
      };
    },
  },
];

export const coach: LessonCoach = {
  lesson: "space-time", mistakes, ideas: ideas.map((i) => ({ ...i, make: (r, level) => { const made = i.make(r, level); return telling(made) ? made : null; } })),
  questions: {
    // Kim and Leo leave home at the same moment.
    f5wzb0: {
      idea: "reading-the-map", level: 1, options: [{ mistake: "axes-swapped", work: ["Steep means fast, as on a graph with time along the bottom."] }, null, { mistake: "one-part-only", work: ["The lines show where and when.", "No speed is written on them."] }],
      solution: ["On this map time goes up the page and place goes across.", "Go up by one year on each line. Kim's line has moved only a little to the side, and Leo's a lot.", "More distance in the same year means more speed. So Leo is faster."],
      sense: "Someone who sits still has a line straight up. Kim's steep line is close to that.",
    },
    // Two stars 3 light-years apart flare at the same moment by your clocks.
    eur05y: {
      idea: "mixing", level: 2,
      typed: [
        { value: 0, why: "They happen together for you. For the ship the clocks along its flight are set differently, so v x comes in.", mistake: "one-time-for-all", work: ["t = 0 for both, so 0 years apart"] },
        { value: 1.8, why: "That is v x. The division by the root 0.8 is still missing.", mistake: "stopped-early", work: ["0.6 × 3 = 1.8"] },
        { value: 1.44, why: "You multiplied by the root. In the rule the root stands below the line, so divide.", mistake: "upside-down", work: ["1.8 × 0.8 = 1.44"] },
        { value: 3.75, why: "That is the stretch of the distance alone. For the time, v x is what counts.", mistake: "one-part-only", work: ["3 / 0.8 = 3.75"] },
      ],
      solution: ["Put the first star at place 0 and time 0. The ship passes it just then. So for the crew it flares at T = 0.", "The second star has x = 3 and t = 0. T = (t − v x)/√(1 − v²) = (0 − 0.6 × 3)/0.8.", "That is −1.8 / 0.8 = −2.25. The minus sign says that the star ahead flared first.", "So the two flares are 2.25 years apart for the ship."],
      sense: "Check with the interval. For you it is 0² − 3² = −9. For the crew the distance is 3 / 0.8 = 3.75, and 2.25² − 3.75² = 5.0625 − 14.0625 = −9.",
    },
    // A ship travels steadily for 3 light-years in 5 years by our clocks.
    ah1hh1: {
      idea: "interval", level: 1,
      typed: [
        { value: Math.sqrt(34), why: "You added the squares, as on paper. In space-time the distance is subtracted.", mistake: "like-on-paper", work: ["√(25 + 9) = 5.83"] },
        { value: 2, why: "You subtracted without the squares and without the root.", mistake: "power-left-out", work: ["5 − 3 = 2"] },
        { value: 16, why: "16 is the interval. Its root is the time on board.", mistake: "stopped-early", work: ["5² − 3² = 16"] },
        { value: 5, why: "That is the time by our clocks. The clock on board counts less.", mistake: "one-time-for-all", work: ["5 years for everyone"] },
      ],
      solution: ["Between start and end there are 5 years and 3 light-years. The interval is 5² − 3² = 25 − 9 = 16.", "On board the ship both events happen in the same place. There the distance is 0, and the interval is the time on board, squared.", "So the time on board is √16 = 4 years."],
      sense: "The slow clock agrees: the ship flies at 3/5 = 0.6, the root is 0.8, and 5 × 0.8 = 4.",
    },
    // An astronaut and mission control disagree about the time and distance of a trip.
    "15ycsw0": {
      idea: "same-for-all", level: 1, options: [{ mistake: "one-must-be-wrong" }, { mistake: "one-must-be-wrong" }, null],
      solution: ["Time and distance between two events depend on who measures, as width and depth of a box do.", "So both may have measured well and still have different numbers.", "There is a test. Each takes the time squared less the distance squared. If both get the same, their numbers fit together."],
      sense: "If the intervals did not agree, then one of them really would have made a mistake.",
    },
    // A star 10 light-years away explodes, by our reckoning, right now.
    "1ytfpgq": {
      idea: "what-can-reach", level: 1, options: [{ mistake: "light-needs-time", work: ["It explodes now, so we feel it now."] }, null, { mistake: "one-part-only", work: ["Now it is out of reach, so it will always be."] }],
      solution: ["Between the explosion and us there are 10 light-years.", "The fastest of all influences, light and gravity among them, go 1 light-year in a year.", "So the earliest moment is 10 years from now. Then we see it and feel it at once."],
      sense: "Until then the star shines for us as if nothing had happened.",
    },
    // Event B happens 3 years after event A, but 5 light-years away.
    vz07px: {
      idea: "what-can-reach", level: 2, options: [null, { mistake: "first-means-cause", work: ["A came first, so A may be the cause"] }, { mistake: "one-time-for-all", work: ["Earlier is earlier, for everyone"] }],
      solution: ["Compare: 3 years and 5 light-years. Light would need 5 years, so nothing can get from A to B in time. A cannot have caused B.", "The interval is 9 − 25 = −16, below zero. For such pairs the order is not the same for all.", "T = (3 − 5 v)/√(1 − v²) is below zero as soon as v is more than 3/5 = 0.6. For such a ship B comes first."],
      sense: "If a cause were possible, turning the order around would be a disaster. Here nobody can get into trouble.",
    },
    // A particle has energy 13 and momentum 5, in the same units, with c = 1.
    cbvms4: {
      idea: "energy-and-momentum", level: 1,
      typed: [
        { value: Math.sqrt(194), why: "You added the squares, as on paper. For energy and momentum they are subtracted.", mistake: "like-on-paper", work: ["√(169 + 25) = 13.9"] },
        { value: 8, why: "You subtracted without the squares and without the root.", mistake: "power-left-out", work: ["13 − 5 = 8"] },
        { value: 144, why: "144 is m². The root is still missing.", mistake: "stopped-early", work: ["169 − 25 = 144"] },
        { value: 13, why: "E = m holds only for a thing at rest. This one moves, and a part of its energy belongs to the motion.", mistake: "slow-formula", work: ["m = E = 13"] },
      ],
      solution: ["Energy and momentum are a pair like time and distance. What everyone agrees on is E² − p², and this is m².", "13² − 5² = 169 − 25 = 144.", "The root is 12."],
      sense: "It is less than the energy, 13, because one part of that belongs to the motion.",
    },
    // You fly straight toward a lamp at 0.6 of light speed.
    "111cm62": {
      idea: "photon", level: 1,
      typed: [
        { value: 1.6, why: "The division by the root is missing. That rule fits sound, but not light.", mistake: "slow-formula", work: ["1 + 0.6 = 1.6"] },
        { value: 0.5, why: "That is the factor for a lamp that you fly away from. Here you run to meet the photons.", mistake: "wrong-way", work: ["(1 − 0.6) / 0.8 = 0.5"] },
        { value: 1.25, why: "That is only the stretch. The momentum of the photon has to be mixed in as well.", mistake: "one-part-only", work: ["1 / 0.8 = 1.25"] },
        { value: 2.5, why: "You divided by 1 − v², which is 0.64. The root of it, 0.8, belongs there.", mistake: "power-left-out", work: ["1.6 / 0.64 = 2.5"] },
      ],
      solution: ["For light the momentum is as large as the energy. The photon comes at you, so in your direction p = −E.", "new E = (E − v p)/√(1 − v²) = (E + 0.6 E)/0.8.", "That is 1.6 / 0.8 = 2 times E."],
      sense: "It must be more than 1, for you run to meet the light. Twice the energy is twice the frequency.",
    },
    // An electron and its antiparticle meet almost at rest in empty space and vanish into light.
    "16lrxxi": {
      idea: "whole-crowd", level: 1, options: [{ mistake: "one-book-only", work: ["Only the energy was looked at."] }, null, { mistake: "counts-pieces" }],
      solution: ["Keep two books. Before, there is energy, 1.022 MeV, and no momentum.", "A single photon has as much momentum as energy. If it took all the energy, it would fly off with momentum that nothing cancels.", "Two photons can fly back to back. Then the momenta cancel, and the energies add up."],
      sense: "With the mass it goes in one line: before it is 1.022 MeV, one photon has 0, and the mass of the whole cannot change.",
    },
    // Each of the two had a mass of 0.511 MeV, and they were at rest.
    i5a2l2: {
      idea: "whole-crowd", level: 1,
      typed: [
        { value: 0, why: "That is the sum of the masses of the photons. Masses do not add up. The energies do, and the momenta cancel here.", mistake: "masses-add", work: ["0 + 0 = 0"] },
        { value: 0.511, why: "That is the energy of one photon. The pair has twice that.", mistake: "one-part-only", work: ["0.511 MeV"] },
        { value: 1.022 * Math.SQRT2, why: "You gave the pair a momentum and added its square. The two fly in opposite directions, so there is none.", mistake: "like-on-paper", work: ["√(1.022² + 1.022²) = 1.45"] },
      ],
      solution: ["Energy: it is conserved, so the two photons together have 0.511 + 0.511 = 1.022 MeV.", "Momentum: it was zero before, so it is zero afterward. The two fly off back to back.", "M = √(E² − p²) = √(1.022² − 0) = 1.022 MeV."],
      sense: "The mass of the whole has not changed, though all the matter is gone.",
    },
  },
};
