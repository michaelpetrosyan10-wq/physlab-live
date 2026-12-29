/** The coach for "Space-time". See README.md in the folder above. */
import { tooClose } from "../build";
import { fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, num, PEOPLE, plus } from "../write";

const mistakes: Mistake[] = [
  {
    id: "axes-swapped", habit: "reading", name: "Read the map with its axes swapped",
    thinking: "On almost every graph of a trip, time runs along the bottom, and there a steep line means fast. So you read this map the same way. But here time goes up the page.",
    why: [
      "Draw the line of someone who sleeps in a chair for five years. Their place stays the same while time goes on, so the line goes straight up. That's as steep as a line can get, and it belongs to someone who isn't moving at all.",
      "Light is the other extreme. It goes 1 across for each step up, and nothing leans farther than that. So on this map the lines that lean belong to the fast travelers, and the steep ones to the slow.",
    ],
    fix: "Go up the page by one year, then see how far across the line has moved. That number is the speed.",
    always: "Time is up. Speed = across divided by up.",
  },
  {
    id: "one-time-for-all", habit: "everyday", name: "Used one time for everybody",
    thinking: "It feels as if there's one big \"now\" for the whole world, and as if a year is the same year for everyone. On Earth that has never let you down, because everything around us moves so slowly.",
    why: [
      "Let a flash go off exactly in the middle of a moving railroad car. For the people inside, it reaches both ends at the same moment. But seen from the platform, the back end is moving toward the light and the front end is running away from it, so the light gets to the back first. The same two events are simultaneous for some people and not for others.",
      "How long something takes depends on who's asking, too. Clocks that were flown around the world came home showing a different time from the ones that stayed behind.",
    ],
    fix: "Say whose time it is. To switch to someone who's moving, use the mixing rule, and remember that your distance is part of it.",
    always: "Never write a time without saying whose it is.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "One piece of the story is easy to see, and you worked with that one. But there's a second, quieter piece, like the clocks that are set differently, the way back, the head start, or the other particle.",
    why: [
      "Take a ship at 0.6 and a lamp 4 light-years ahead that flashes after 5 years. If only the stretching counted, the crew would get 5 / 0.8 = 6.25 years. They actually get 3.25, because as you see it, their clocks out near the lamp are set behind.",
      "When you leave out a piece, the interval comes out wrong. That's a test you can always do, because both sides have to get the same t² − x².",
    ],
    fix: "Write down the whole rule before you put in any numbers, then check off each piece as you use it.",
    always: "Write out the whole rule first, then check the interval.",
  },
  {
    id: "power-left-out", habit: "scaling", name: "Left out the squares or the root",
    thinking: "You knew which numbers belong together, and then a square or the root got lost along the way. With simple numbers, the answer looks finished without them.",
    why: [
      "Send a clock 4 light-years in 5 years. Without the squares it would show 5 − 4 = 1 year. But we know that at 0.8 a clock runs at 0.6 of its normal rate, and 5 × 0.6 is 3. With the squares and the root you get 3 too.",
      "Or try a slow trip, 5 years for only 0.1 light-years. A clock that slow should lose hardly anything. Without the squares it would lose a tenth of a year, but with them it loses only 9 hours.",
    ],
    fix: "Square both numbers, subtract, and take the root at the very end.",
    always: "Square, subtract, root. All three, in that order.",
  },
  {
    id: "like-on-paper", habit: "adding", name: "Measured the map like paper",
    thinking: "On paper you combine two sides with Pythagoras, square plus square, and a line with a bend is longer than a straight one. The map looks like paper, so you used the rule for paper.",
    why: [
      "Try the plus sign on the lamp from the lesson. For you it flashes after 5 years at 4 light-years, and 25 + 16 is 41. For the crew it's 3.25 and 1.25, which gives 12.1. If everyone gets a different number, it can't be telling us about the lamp itself. With the minus sign, both get 9.",
      "Or take light, with 5 years and 5 light-years. If it's zero for you it has to be zero for everyone, and that's how light can have the same speed for all of us. Only the minus sign gives you that 0.",
    ],
    fix: "Subtract: the time part squared minus the space part squared. The same goes for energy and momentum.",
    always: "In space-time you subtract the squares, never add them.",
  },
  {
    id: "wrong-way", habit: "direction", name: "Got a direction backward",
    thinking: "You had all the right pieces, but one sign went the other way: toward instead of away, ahead instead of behind, or from their numbers back to yours. The rules look so much alike that this happens easily.",
    why: [
      "Test the sign on something you already know. The crew is always at its own place, X = 0. In X = (x − v t)/√(1 − v²) that works, because on your map the ship is at x = v t. With a plus sign it wouldn't.",
      "There's a test for light, too. A lamp you fly toward has to look bluer, with more energy in each photon, and one you leave behind has to look redder. If your factor says the opposite, a sign got flipped.",
    ],
    fix: "Choose which way counts as plus and give every number its sign. Only then put them into the rule.",
    always: "Choose plus first, then test the sign on a case you know.",
  },
  {
    id: "first-means-cause", habit: "cause", name: "Took earlier for the cause",
    thinking: "In daily life, whatever comes first might well be the reason for what comes later. So you looked at the order, and the distance didn't seem to matter.",
    why: [
      "The news has to get there. Say something happens on the Sun, and one minute later a cup falls off your table. Even the fastest news from the Sun takes 8 minutes, so that can't be what made the cup fall, even though it came first.",
      "In fact, if light couldn't make it from one event to the other, then for some travelers the cup falls first. So the order can't tell you anything about the cause.",
    ],
    fix: "Compare the time with the distance. The first event can have caused the second only if there are at least as many years as light-years between them.",
    always: "Could light have made it? If not, it isn't the cause.",
  },
  {
    id: "light-needs-time", habit: "viewpoint", name: "Forgot that news takes time",
    thinking: "Here on Earth you see things the moment they happen, and a phone call gets answered right away. So it's easy to treat something far away as if it reached you at that same moment.",
    why: [
      "When a storm breaks out on the Sun, we see it 8 minutes later. And when engineers send a command to a robot on Mars, they sometimes wait three quarters of an hour for the reply.",
      "Nobody has ever found a signal that beats light, and even gravity doesn't. In 2017 the light and the gravitational waves from two colliding stars arrived within two seconds of each other, after 130 million years on the way.",
    ],
    fix: "For every event, ask two things: when does it happen, and when does the news arrive? The news comes one year later for each light-year.",
    always: "News takes one year for each light-year.",
  },
  {
    id: "one-must-be-wrong", habit: "viewpoint", name: "Looked for the one who's right",
    thinking: "If two people measure the same thing and get different numbers, one of them must have made a mistake. With a tape measure on a table, that's true.",
    why: [
      "Two people look at the same box, one from the front and one from the side. One says it's 30 cm wide and the other says 50. Neither of them measured badly, because width depends on the box and also on where you stand.",
      "\"How long\" and \"how far\" work the same way for people who move. What belongs to the events themselves is t² − x², and on that number they agree exactly.",
    ],
    fix: "Ask whether the number depends only on the events, or also on who's looking.",
    always: "Different numbers can both be right. Compare the intervals.",
  },
  {
    id: "nothing-agreed", habit: "limits", name: "Made everything depend on the viewer",
    thinking: "Times, distances and even \"now\" turned out to depend on who's looking. So it seems there's nothing left to agree on, and everyone has their own truth.",
    why: [
      "Turn a stick in your hand, and its shadow on the wall gets longer and shorter while the stick stays the same. If you know how shadows work, you can figure out the same stick from any of them.",
      "It's the same here. Everyone agrees on the interval, the mass of a particle, the speed of light, the time on a clock that was carried along, and the order of cause and effect. Without things like that, there wouldn't be any laws to find.",
    ],
    fix: "Sort them out: parts like t, x, E and p depend on the viewer, but t² − x² and E² − p² don't.",
    always: "The parts change with the viewer. The interval and the mass don't.",
  },
  {
    id: "masses-add", habit: "everyday", name: "Added up the masses",
    thinking: "Put two weights on a scale and it shows their sum. So it seems the mass of a pair should be one mass plus the other, and two photons, with no mass each, should have none together.",
    why: [
      "Trap two photons in a box with perfect mirrors. Their energy is now in the box, and that makes the box harder to push than before. So the pair does have a mass, even though neither photon has one alone.",
      "What really adds up is the energy, and the momentum, as arrows. When the two photons fly in opposite directions, the arrows cancel and all the energy counts as mass. When they fly side by side in the same direction, nothing cancels and the mass is zero.",
    ],
    fix: "Add the energies, add the momenta with their signs, and only then take √(E² − p²).",
    always: "Add E, add p, then find the mass. Never add masses.",
  },
  {
    id: "one-book-only", habit: "part", name: "Balanced only the energy",
    thinking: "You looked at the energy, because in most particle puzzles that's the number that stands out. It's easy to forget the momentum, especially when it was zero to begin with.",
    why: [
      "Think of a cannon on wheels. When it fires a ball to the right, it can't just stay where it is, it rolls back to the left. Energy alone wouldn't stop it from standing still, but momentum does.",
      "The same thing happens when a particle at rest turns into light. A single photon flying off would have momentum that came out of nothing, so at least one more has to fly the other way.",
    ],
    fix: "Keep two accounts, one for energy and one for momentum. Each has to balance on its own.",
    always: "Energy and momentum both have to balance.",
  },
  {
    id: "counts-pieces", habit: "names", name: "Expected the number of particles to stay the same",
    thinking: "Two apples stay two apples, no matter what you do with them. So it's natural to expect the number of particles to stay the same too.",
    why: [
      "Turn on a flashlight, and billions of billions of photons come into being every second. Shine it on a black coat, and they're gone. Nothing in nature keeps the number of photons fixed.",
      "What nature does conserve is energy, momentum and electric charge. An electron and its antiparticle have opposite charges, so together they can vanish. And sometimes three photons come out of those two particles.",
    ],
    fix: "Ask what's really conserved: energy, momentum and charge. The number of particles isn't on that list.",
    always: "Energy, momentum and charge are conserved. The number of particles isn't.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "Your number is right, and you need it, but it's a step along the way and not yet what was asked. After some work, any number starts to feel like the end.",
    why: [
      "Between the ship passing and the lamp flashing, the interval is 9. That isn't a time yet. Its root, 3 years, is what a clock shows. And if somebody flies there and back, those 3 years are only the trip out.",
      "It helps to look at the unit, because years squared aren't years.",
    ],
    fix: "Say in words what your number is, with its unit, and compare that with the last sentence of the question.",
    always: "Name your number and its unit, then read the question again.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the fraction upside down",
    thinking: "You had the right numbers but divided where you should multiply, or put the fraction upside down. The two look alike on paper, and nothing warns you.",
    why: [
      "Ask what has to come out. A clock that's carried along has to show less than ours. A lamp you're flying toward has to give each photon more energy, not less. And a speed has to stay below 1.",
      "You can also try an extreme. When the speed is almost zero, every factor has to be almost 1. As the speed gets close to light, some factors go to zero and others grow without limit. Which kind is yours?",
    ],
    fix: "Before you calculate, decide whether the answer should be larger or smaller. Then you'll know whether to multiply or divide.",
    always: "Larger or smaller? Decide first, then calculate.",
  },
  {
    id: "slow-formula", habit: "limits", name: "Used the formula for slow things",
    thinking: "You used a rule you've known for a long time, like speeds that just add up, m v for the momentum, or the rule for sound when something comes closer. For trains and balls it's good enough, so it comes to mind first.",
    why: [
      "The rules for slow things leave out the root √(1 − v²). At the speed of a jet plane, that root is 1 to twelve digits. But at 0.6 of light speed it's 0.8, and at 0.99 it's only 0.14.",
      "So test the formula at high speed. If it lets something go faster than light, or gives different people different intervals or masses, it only works for slow things.",
    ],
    fix: "Look at the speeds first. If they're more than a tenth of light speed, use the full rule with the root.",
    always: "Look at the speed first. Fast things need the root.",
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
    spot: "Something is moving, and you want its speed, its place, or the moment when two things meet. Or you have to read a line on the map.",
    teach: [
      "Imagine a camera high above a straight road that takes a picture every second. Stack the pictures, with the oldest at the bottom. A parked car makes a post that stands straight up. A slow truck makes a post that leans a little, and a race car's post leans a lot. That stack is our map, and each post is a world line.",
      "To find a speed, go up by one picture and see how far across the thing has moved. When we measure time in years and distance in light-years, light moves exactly one across for each one up, and every other speed is a fraction of that.",
      "Two things meet where their lines cross, because there they're at the same place at the same moment. So to find a meeting, write down where each one is at time t and set the two places equal.",
      "Light helps you find where something is. Send a flash at it and wait for the echo. The flash went out and back at the same speed, so it got there halfway between sending and echo, and the distance in light-years is half the waiting time in years.",
    ],
    see: {
      demo: { plot: "spacetime" },
      guess: "Set the traveler to 0.25. Will the path be close to the light line, or close to straight up? How far up has it climbed when it's 0.5 light-years across? Then set 0.9 and answer the same questions again.",
      saw: "At 0.25 the path is steep, and it takes 2 years to get half a light-year across. At 0.9 it leans almost as far as the light line and takes only 0.56 years. The faster the traveler, the more the path leans, but it never leans past light.",
    },
    plan: [
      "Remember that time goes up and place goes across.",
      "For a speed, take two dots on the line and divide the difference across by the difference up.",
      "For a meeting, write where each one is at time t: where it started, plus its speed times the time since then.",
      "Set the two places equal and solve for t.",
      "Check that nothing came out faster than light.",
    ],
    say: {
      ask: "Why does the world line of someone who sits still go up? Why isn't it just a dot?",
      points: ["A dot is one place at one single moment", "Time goes on while you sit", "Time goes up the page, so the line climbs", "The place stays the same, so the line doesn't lean"],
      model: "A dot on this map means one place at one moment, like a snap of your fingers. If you sit in a chair, you're there now, and a minute from now, and an hour from now. Each of those moments is its own dot, one above the other, and together they make a line going straight up. It doesn't lean, because your place never changes.",
    },
    step: "A map of where and when",
    make: (r, level): Made | null => {
      const [a, b] = r.some(PEOPLE, 2);
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const t1 = r.int(1, 6), dt = r.pick([2, 4, 5, 8, 10]), x1 = r.int(1, 5), dx = r.pick([1, 2, 3, 4, 6, 7, 9]);
          if (dx / dt > 0.95 || dx / dt < 0.1) return null;
          const v = dx / dt, x2 = x1 + dx, t2 = t1 + dt, thing = r.pick(["a probe", "a ship", "a clump of gas from an exploding star", "a beam of protons"]);
          return {
            question: `On our map, with years going up and light-years going across, the world line of ${thing} is straight. It goes through the dot ${x1} across and ${t1} up, and then through the dot ${x2} across and ${t2} up. How fast is it, as a fraction of light speed?`,
            right: { value: v, why: `It gets ${x2} − ${x1} = ${lights(dx)} across in ${t2} − ${t1} = ${dt} years, and ${dx} / ${dt} = ${num(v)}.` },
            wrong: [
              { value: dt / dx, why: "That's how steep the line is. On this map time goes up, so the speed is across divided by up.", mistake: "axes-swapped", work: [`${dt} / ${dx} = ${num(dt / dx)}`] },
              { value: x2 / t2, why: "You used only the second dot. The line doesn't start at 0, so you need the difference between the two dots.", mistake: "one-part-only", work: [`${x2} / ${t2} = ${num(x2 / t2)}`] },
              { value: dx, why: `That's how far it gets. To find the speed, divide it by the time.`, mistake: "stopped-early", work: [`${x2} − ${x1} = ${dx}`] },
            ],
            typed: { unit: "of light speed", hint: "How far across is it from one dot to the other, and how far up?" },
            solution: [`From one dot to the other, the line goes ${x2} − ${x1} = ${dx} across and ${t2} − ${t1} = ${dt} up.`, `Across is distance and up is time, so the speed is ${dx} / ${dt} = ${num(v)} light-years per year, or ${num(v)} of light speed.`],
            sense: "It has to be less than 1, because no line leans farther than light's.",
            proof: () => solve((s) => { let x: number = x1; for (let i = 0; i < 100; i++) x += (s * dt) / 100; return x - x2; }, 0, 1),
          };
        }
        if (kind === 1) {
          const [x1, t1, x2, t2] = [r.int(1, 8), r.int(2, 10), r.int(1, 8), r.int(2, 10)], v1 = x1 / t1, v2 = x2 / t2;
          if (v1 >= 1 || v2 >= 1 || Math.abs(v1 - v2) < 0.08 || (x1 > x2) === (v1 > v2)) return null;
          const fast = v1 > v2 ? a : b, slow = v1 > v2 ? b : a;
          return {
            question: `${a} and ${b} leave home at the same moment. On our map, with time going up, ${a}'s world line gets ${x1} across while it climbs ${t1}. ${b}'s gets ${x2} across while it climbs ${t2}. Who is faster?`,
            right: { text: `${fast}, whose line leans more`, value: fast, why: `For each step up, ${a} moves ${num(v1)} across and ${b} moves ${num(v2)}. The line that leans more is the faster one.` },
            wrong: [
              { text: `${slow}, whose line is steeper`, value: "steep", why: "A steep line means a lot of time and only a little distance, so that's the slow one.", mistake: "axes-swapped", work: [`${a}: ${t1} / ${x1} = ${num(t1 / x1)}, ${b}: ${t2} / ${x2} = ${num(t2 / x2)}`] },
              { text: `${slow}, who gets farther across`, value: "far", why: `Getting farther also took more time. Compare how far each one gets in one year.`, mistake: "one-part-only", work: [`${a} gets ${x1} far, ${b} ${x2}`] },
              { text: "They're equally fast, since they left together", value: "same", why: "They left at the same moment, but after that their lines lean differently, and the lean is the speed.", mistake: "stopped-early" },
            ],
            solution: ["The speed is how far across the line moves for each step up.", `${a}: ${x1} / ${t1} = ${num(v1)}. ${b}: ${x2} / ${t2} = ${num(v2)}.`, `So ${fast} is faster, and it's ${fast}'s line that leans more.`],
            sense: "Only the lean matters. It makes no difference how long the line is.",
            proof: () => { const at = (v: number) => { let x = 0; for (let i = 0; i < 10; i++) x += v / 10; return x; }; return at(v1) > at(v2) ? a : b; },
          };
        }
        const x0 = r.int(1, 9), v = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8]), t = r.pick([5, 10, 15, 20]), back = r.chance(0.4), dx = v * t, x = back ? x0 + dx + 1 : x0, place = back ? x - dx : x + dx, thing = r.pick(["ship", "probe", "jet of gas", "clump of gas from an exploding star"]);
        return {
          question: `At time 0 ${an(thing)} is ${lights(x)} from the Earth. It flies ${back ? "straight toward us" : "straight away from us"} at ${v} of light speed. Where is it at time ${t}, in light-years from the Earth?`,
          right: { value: place, why: `In ${t} years it moves ${v} × ${t} = ${lights(dx)}. It started at ${num(x)}, so ${num(x)} ${back ? "−" : "+"} ${num(dx)} = ${num(place)}.` },
          wrong: [
            { value: back ? x + dx : x - dx, why: `It flies ${back ? "toward us, so the distance gets smaller" : "away from us, so the distance grows"}.`, mistake: "wrong-way", work: [`${num(x)} ${back ? "+" : "−"} ${num(dx)} = ${num(back ? x + dx : x - dx)}`] },
            { value: dx, why: "That's how far it moved, but it didn't start at the Earth.", mistake: "one-part-only", work: [`${v} × ${t} = ${num(dx)}`] },
            { value: x + t, why: "That's where a flash of light flying away from us would be. This is slower than light.", mistake: "one-part-only", work: [`${num(x)} + ${t} = ${num(x + t)}`] },
          ].filter((w) => w.value > 0),
          typed: { unit: "light-years", hint: "Where did it start, and how far does it get in that time?" },
          solution: [`It moves ${v} light-years each year, so in ${t} years it moves ${v} × ${t} = ${num(dx)}.`, `It started at ${num(x)} and flies ${back ? "toward us, so we subtract" : "away from us, so we add"}: ${num(x)} ${back ? "−" : "+"} ${num(dx)} = ${num(place)} light-years from the Earth.`],
          sense: `In that time light would have gone ${t} light-years, so this fits something slower than light.`,
          proof: () => { let at = x; for (let i = 0; i < t * 10; i++) at += (back ? -v : v) / 10; return at; },
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const v = r.pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8, 0.9]), late = r.pick([1, 2, 3, 4, 5, 6, 8]), value = late / (1 - v);
          return {
            question: `A ship leaves the Earth at ${v} of light speed. ${years(late)} later, ${a} on the Earth sends a flash of light after it. How many years after the ship left does the flash catch up with it?`,
            right: { value, why: `At time t the ship is at ${v} t and the flash is at t − ${late}. Those are equal when t = ${late} / (1 − ${v}) = ${num(value)}.` },
            wrong: [
              { value: late + v * late, why: "That's when the flash gets to where the ship was when the flash set out. But by then the ship has moved on.", mistake: "one-part-only", work: [`The ship is ${lights(v * late)} ahead`, `${late} + ${num(v * late)} = ${num(late + v * late)}`] },
              { value: value - late, why: "That's how long the flash is on its way. The question counts from when the ship left.", mistake: "stopped-early", work: [`${num(value, 5)} − ${late} = ${num(value - late)}`] },
              { value: late / v, why: `You divided by the ship's speed. What matters is how much the flash gains on the ship each year, which is 1 − ${v}.`, mistake: "one-part-only", work: [`${late} / ${v} = ${num(late / v)}`] },
              { value: late, why: "Light is fast, but it still takes time to get there.", mistake: "light-needs-time", work: [`The flash is there at once: ${late}`] },
            ],
            typed: { unit: "years", hint: "Where is the ship at time t, and where is the flash? When are those equal?" },
            solution: [`At time t the ship is at ${v} t light-years.`, `The flash starts at time ${late} and goes 1 light-year each year, so it's at t − ${late}.`, `They meet when t − ${late} = ${v} t, so ${num(1 - v)} t = ${late}.`, `t = ${late} / ${num(1 - v)} = ${years(value)}.`],
            sense: `By then both are ${lights(v * value)} away. On the map, that's where the light line crosses the ship's line.`,
            proof: () => { let t = late, gap = v * late; for (let i = 0; i < 4000; i++) { t += gap; gap *= v; } return t; },
          };
        }
        const t1 = r.int(1, 10), wait = r.pick([2, 4, 5, 6, 8, 10, 12, 14, 18, 20]), t2 = t1 + wait, x = wait / 2, t = (t1 + t2) / 2, askWhen = kind === 1, thing = r.pick(["a dark planet", "an old probe", "a drifting ship", "a large mirror"]);
        return {
          question: `You sit at place 0. In year ${t1} you send out a radar flash, and in year ${t2} its echo from ${thing} comes back. ${askWhen ? "In what year did the flash get there?" : "How far away was it when the flash hit it, in light-years?"}`,
          right: { value: askWhen ? t : x, why: askWhen ? `The trip out takes as long as the trip back, so the flash got there halfway between: (${t1} + ${t2}) / 2 = ${num(t)}.` : `The flash was on its way for ${wait} years, half of that going out, so it got ${lights(x)} away.` },
          wrong: askWhen ? [
            { value: t2, why: "That's when you got the news. The echo had to travel back to you first.", mistake: "light-needs-time", work: [`Seen at ${t2}`] },
            { value: t1, why: "That's when you sent the flash. It took time to get there.", mistake: "light-needs-time", work: [`Sent at ${t1}`] },
            { value: wait / 2, why: `That's how long the flash took to get there. But it didn't leave until year ${t1}.`, mistake: "stopped-early", work: [`(${t2} − ${t1}) / 2 = ${num(wait / 2)}`] },
          ] : [
            { value: wait, why: "In that time the light goes out and back, so the distance is only half of that.", mistake: "one-part-only", work: [`${t2} − ${t1} = ${wait}`] },
            { value: t2, why: "Your clock wasn't at 0 when you sent the flash. Use the time between sending and echo.", mistake: "one-part-only", work: [`${t2} years, ${t2} light-years`] },
            { value: t2 / 2, why: `You took half of the echo's time, but the flash didn't leave until year ${t1}.`, mistake: "one-part-only", work: [`${t2} / 2 = ${num(t2 / 2)}`] },
          ],
          typed: { unit: askWhen ? "years" : "light-years", hint: "Draw the light line going out and the one coming back. Where do they meet?" },
          solution: [`The flash was on its way from year ${t1} to year ${t2}, so for ${wait} years.`, "It covers the same distance out and back, at the same speed, so each half takes the same time.", askWhen ? `Half of ${wait} is ${num(x)}. So it got there in year ${t1} + ${num(x)} = ${num(t)}.` : `Half of ${wait} is ${years(x)}, and in that time light covers ${lights(x)}.`],
          sense: "On the map the flash makes a corner that points sideways, and its tip is halfway up between sending and echo.",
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
          question: `You send a radar flash to a distant probe in year ${s1}, and its echo comes back in year ${num(e1)}. You send a second flash in year ${s2}, and that echo comes back in year ${num(e2)}. How fast is the probe moving ${away ? "away from you" : "toward you"}, as a fraction of light speed?`,
          right: { value, why: `The flashes hit it ${lights(X1, 4)} away in year ${num(h1, 4)} and ${lights(X2, 4)} away in year ${num(h2, 4)}. That gives ${num(Math.abs(X2 - X1), 4)} / ${num(h2 - h1, 4)} = ${num(value)}.` },
          wrong: [
            { value: Math.abs(X2 - X1) / (s2 - s1), why: "The distances are right, but you divided by the time between sending the two flashes. You need the time between the two hits out there.", mistake: "light-needs-time", work: [`${num(Math.abs(X2 - X1), 4)} / (${s2} − ${s1}) = ${num(Math.abs(X2 - X1) / (s2 - s1))}`] },
            { value: Math.abs(X2 - X1) / (e2 - e1), why: "The distances are right, but you divided by the time between the two echoes. You need the time between the two hits out there.", mistake: "light-needs-time", work: [`${num(Math.abs(X2 - X1), 4)} / (${num(e2)} − ${num(e1)}) = ${num(Math.abs(X2 - X1) / (e2 - e1))}`] },
            { value: (h2 - h1) / Math.abs(X2 - X1), why: "The fraction is upside down. Speed is across divided by up.", mistake: "axes-swapped", work: [`${num(h2 - h1, 4)} / ${num(Math.abs(X2 - X1), 4)} = ${num((h2 - h1) / Math.abs(X2 - X1))}`] },
          ],
          typed: { unit: "of light speed", hint: "Each flash and its echo give you one dot on the map, halfway between them in time and half the waiting time away." },
          solution: [
            `The first flash was on its way for ${num(e1)} − ${s1} = ${num(e1 - s1)} years. So the probe was ${num(X1, 4)} light-years away, in year ${s1} + ${num(X1, 4)} = ${num(h1, 4)}.`,
            `The second flash was on its way for ${num(e2)} − ${s2} = ${num(e2 - s2)} years. So the probe was ${num(X2, 4)} light-years away, in year ${s2} + ${num(X2, 4)} = ${num(h2, 4)}.`,
            `Between those two dots it moved ${lights(Math.abs(X2 - X1), 4)} in ${years(h2 - h1, 4)}.`,
            `Its speed is ${num(Math.abs(X2 - X1), 4)} / ${num(h2 - h1, 4)} = ${num(value)} of light speed.`,
          ],
          sense: `The probe is moving ${away ? "away, so the second echo takes longer than the first" : "toward you, so the second echo takes less time than the first"}. Astronomers really do track asteroids this way.`,
          // Try speeds: where must the thing have been, and when would the second echo of such a thing come back?
          proof: () => solve((s) => { const q = away ? s : -s, begin = X1 - q * h1, tip = (s2 + begin) / (1 - q); return tip + begin + q * tip - e2; }, 0.01, 0.99),
        };
      }
      const D = r.pick([10, 12, 15, 18, 20, 24, 30]), v = r.pick([0.3, 0.4, 0.5, 0.6, 0.8]), u = r.pick([0.2, 0.4, 0.5, 0.6, 0.7, 0.9]), late = r.pick([2, 3, 4, 5, 6]), t = (D + u * late) / (v + u), x = v * t, askPlace = r.chance(0.5), value = askPlace ? x : t;
      if (t <= late + 1 || Math.abs(value * 20 - Math.round(value * 20)) > 1e-9) return null;
      return {
        question: `A station is ${D} light-years from the Earth. At time 0, ${a} leaves the Earth and flies toward it at ${v} of light speed. ${b} leaves the station ${late} years later and flies toward the Earth at ${u}. ${askPlace ? "How far from the Earth do they meet, in light-years?" : `How many years after ${a} left do they meet?`}`,
        right: { value, why: `${a} is at ${v} t and ${b} is at ${D} − ${u} (t − ${late}). Those are equal at t = ${num(t)}, when both are ${lights(x)} from the Earth.` },
        wrong: [
          askPlace ? { value: (v * D) / (v + u), why: `You had both start at the same time, but ${b} left ${late} years later.`, mistake: "one-part-only", work: [`${D} / (${v} + ${u}) = ${num(D / (v + u))} years`, `${v} × ${num(D / (v + u))} = ${num((v * D) / (v + u))}`] } : { value: D / (v + u), why: `You had both start at the same time, but ${b} left ${late} years later.`, mistake: "one-part-only", work: [`${D} / (${v} + ${u}) = ${num(D / (v + u))} years`] },
          askPlace ? { value: D - x, why: "That's how far they are from the station, not from the Earth.", mistake: "wrong-way", work: [`${D} − ${num(x)} = ${num(D - x)}`] } : { value: t - late, why: `That's how long ${b} has been flying. The question counts from when ${a} left.`, mistake: "stopped-early", work: [`${num(t)} − ${late} = ${num(t - late)}`] },
          askPlace ? { value: t, why: "That's when they meet. The question asks where.", mistake: "axes-swapped", work: [`t = ${num(t)}`] } : { value: x, why: "That's where they meet. The question asks when.", mistake: "axes-swapped", work: [`${v} × ${num(t)} = ${num(x)}`] },
        ],
        typed: { unit: askPlace ? "light-years" : "years", hint: `Write where each one is at time t. Remember that ${b} has been flying only since year ${late}.` },
        solution: [`At time t, ${a} is at ${v} t.`, `${b} starts at ${D} and has been flying for t − ${late} years, so ${b} is at ${D} − ${u} (t − ${late}) = ${num(D + u * late)} − ${u} t.`, `They meet when ${v} t = ${num(D + u * late)} − ${u} t. ${Math.abs(v + u - 1) < 1e-9 ? "" : `So ${num(v + u)} t = ${num(D + u * late)}. `}That gives t = ${years(t)}.`, `They meet at ${v} × ${num(t)} = ${lights(x)} from the Earth.`],
        sense: `You can check it from the station: ${b} has flown ${u} × ${num(t - late)} = ${num(u * (t - late))} light-years, and ${num(x)} + ${num(u * (t - late))} = ${D}.`,
        proof: () => { let now = 0, pa = 0, pb: number = D; const d = 0.001; while (pa < pb) { now += d; pa += v * d; if (now > late) pb -= u * d; } return askPlace ? pa : now; },
      };
    },
  },
  {
    id: "mixing", name: "Where and when for the crew",
    spot: "You know when and where something happens, and a ship is flying past. When, where, or in what order did things happen for its crew? Or the question is what \"now\" means far away.",
    teach: [
      "Let's start with time. You say that two lamps, one far ahead of a ship and one far behind it, flash together, just as the ship is midway between them. How does its crew check that? They wait for the light. They're flying toward the lamp ahead, so its light reaches them first. But for them light has the same speed from both sides, and both lamps are equally far away. So they have to conclude that the lamp ahead flashed first.",
      "How much earlier? For every light-year ahead, you subtract v from the time, and then the whole thing is stretched by 1/√(1 − v²). So the piece v x isn't a trick of what they see. It tells you that for them, \"at the same time\" is a different line on the map.",
      "The place works the same way. The ship moves v farther along each year, so you subtract v t from your distance, and then comes the same stretch.",
      "You can remember both as one sentence: subtract v times the other one, then divide by the root. That gives X = (x − v t)/√(1 − v²) and T = (t − v x)/√(1 − v²). To go back from their numbers to yours, remember that for the crew you're the one moving, the other way, so the minus becomes a plus.",
    ],
    see: {
      demo: { plot: "spacetime" },
      guess: "Set the speed to 0.5 and look at the traveler's \"now\" line. How high is it at place 2? What does that tell you about something that happens there one year from now?",
      saw: "At place 2 the line is at 1 year. So something that happens there one year from now is happening \"now\" for the traveler at the moment of leaving. At place −1 the line is at −0.5, so behind the traveler, their \"now\" is already in your past.",
    },
    plan: [
      "Write down x and t with their signs. Ahead of the ship is plus, behind it is minus.",
      "Work out the root √(1 − v²).",
      "For the place, subtract v t from x. For the time, subtract v x from t. Then divide by the root.",
      "If there are two events, mix each one, or put their differences into the same rule.",
      "Check that T² − X² is the same as t² − x².",
    ],
    say: {
      ask: "You say two lamps flashed together, and a crew says the front one flashed first. Is that just because light from the front one reaches them earlier?",
      points: ["No, both of you have already allowed for the time light takes", "For the crew, light has the same speed from both sides", "Their clocks along the ship are set by their own light signals", "So \"at the same time\" is a different line on the map for them"],
      model: "No, it isn't about what they see first. We both subtract the time the light was on its way. But each of us does it with light moving at speed 1 past our own ship or our own planet. When I work it out, the two flashes happened together. When the crew works it out, the front one was earlier. And nobody can say who has the real \"now\", because far away there's no such thing.",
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
          question: `A ship flies past you at ${v} of light speed, and you and the crew set your clocks to 0. ${capital(years(t))} later, ${lights(x)} ahead of you, ${what} ${verb}, all as you measure it. ${time ? "When does that happen for the crew, in years? Use a minus sign for a time before 0." : "How far ahead of the ship does it happen for the crew, in light-years? Use a minus sign if it's behind the ship."}`,
          right: { value, why: time ? `T = (${t} − ${v} × ${x})/${num(s, 4)} = ${num(top)} / ${num(s, 4)} = ${num(T)}.` : `X = (${x} − ${v} × ${t})/${num(s, 4)} = ${num(top)} / ${num(s, 4)} = ${num(X)}.${X < 0 ? " The minus sign means it's behind the ship." : ""}` },
          wrong: [
            { value: time ? t / s : x / s, why: time ? "You used only the stretching. The crew's clocks out there are also set differently, so you have to subtract v x." : "You used only the stretching. The ship has also moved in the meantime, so you have to subtract v t.", mistake: "one-part-only", work: [`${time ? t : x} / ${num(s, 4)} = ${num(time ? t / s : x / s)}`] },
            { value: top, why: "The mixing is right, but you still have to divide by the root.", mistake: "stopped-early", work: [time ? `${t} − ${num(v * x)} = ${num(top)}` : `${x} − ${num(v * t)} = ${num(top)}`] },
            { value: time ? (t + v * x) / s : (x + v * t) / s, why: "The sign in the middle is wrong. You need the plus only to go back from the crew's numbers to yours.", mistake: "wrong-way", work: [time ? `(${t} + ${num(v * x)}) / ${num(s, 4)} = ${num((t + v * x) / s)}` : `(${x} + ${num(v * t)}) / ${num(s, 4)} = ${num((x + v * t) / s)}`] },
            { value: time ? t : x, why: time ? "That's your time. The crew's clocks run differently and are set differently." : "That's the distance from you. The ship has moved, and its rulers don't match yours.", mistake: "one-time-for-all", work: [`${time ? t : x} for both`] },
          ],
          typed: { unit: time ? "years" : "light-years", hint: time ? "T = (t − v x)/√(1 − v²)." : "X = (x − v t)/√(1 − v²). Behind the ship is minus." },
          solution: [`${rootLine(v)}.`, time ? `Subtract v x: ${t} − ${v} × ${x} = ${num(top)}.` : `Subtract v t, the distance the ship has covered: ${x} − ${v} × ${t} = ${num(top)}.`, `Divide by the root: ${num(top)} / ${num(s, 4)} = ${time ? years(value) : lights(value)}.`],
          sense: `Check the interval. For you it's ${t}² − ${x}² = ${num(t * t - x * x)}, and for the crew ${br(T, 5)}² − ${br(X, 5)}² = ${num(t * t - x * x)} too.`,
          proof: () => (time ? byRadar(v, x, t).T : byRadar(v, x, t).X),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2), D = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20]);
        if (kind === 0) {
          const far = (v * D) / s, words = (n: number) => (n === 0 ? "At the same moment for them, too" : `${n < 0 ? "Earlier" : "Later"} than the other one, by ${years(Math.abs(n))}`), front = r.pick(["star", "beacon", "lamp"]), side = r.chance(0.5) ? -1 : 1, asked = side < 0 ? "the one ahead of the ship" : "the one behind the ship";
          return {
            question: `Two ${front}s are ${lights(D)} apart, and by your clocks they flash at the same moment. A ship between them is flying from one toward the other at ${v} of light speed. When does ${asked} flash for the crew?`,
            right: { text: words(side * far), value: side * far, why: `For two events, mix the differences: (0 − ${v} × ${side < 0 ? D : `(−${D})`})/${num(s, 4)} = ${num(side * far)}. ${side < 0 ? "The minus sign means earlier." : "A plus means later."}` },
            wrong: [
              { text: words(0), value: 0, why: "They're at the same moment for you. But at places farther ahead or behind, the crew has a different \"now\".", mistake: "one-time-for-all", work: ["t = 0 for both, so T = 0 for both"] },
              { text: words(-side * far), value: -side * far, why: `The size is right. But the crew is flying toward the one ahead, and for them that's the one that flashes first, because t − v x is negative there.`, mistake: "wrong-way", work: [`${v} × ${D} / ${num(s, 4)} = ${num(far)}`] },
              { text: words(side * v * D), value: side * v * D, why: "The mixing is right, but you still have to divide by the root.", mistake: "stopped-early", work: [`${v} × ${D} = ${num(v * D)}`] },
            ],
            solution: [`For you the flashes are 0 years and ${lights(D)} apart. Differences mix by the same rule: T = (t − v x)/√(1 − v²).`, `From the one behind to the one ahead, x is +${D}. So T = (0 − ${v} × ${D}) / ${num(s, 4)} = ${num(-v * D)} / ${num(s, 4)} = ${num(-far)}.`, `So for the crew the one ahead flashes ${num(far)} years earlier than the one behind${side < 0 ? "" : ", which makes the one behind that much later"}.`],
            sense: "They're flying toward the one ahead, so they meet its light sooner. Since light has speed 1 for them too, they conclude that it flashed sooner.",
            proof: () => { const here = byRadar(v, -0.3 * D, 0).T, ahead = byRadar(v, 0.7 * D, 0).T; return side < 0 ? ahead - here : here - ahead; },
          };
        }
        if (kind === 1) {
          const [world, far, unit] = r.pick([["Mars", 4, "minutes"], ["Mars", 12, "minutes"], ["Mars", 20, "minutes"], ["Jupiter", 40, "minutes"], ["Saturn", 80, "minutes"], ["Neptune", 250, "minutes"], ["Proxima Centauri", 4.2, "years"], ["Sirius", 8.6, "years"]] as const), away = r.chance(0.35), u = r.pick([0.1, 0.2, 0.3, 0.5, 0.6, 0.8]), shift = u * far;
          return {
            question: `${world} is ${num(far)} light-${unit} away. A ship passes the Earth at ${u} of light speed, flying ${away ? "straight away from" : "straight toward"} ${world}. As it passes you, the crew thinks of what's happening "now" on ${world}. By your clocks, how many ${unit} ${away ? "in the past" : "in the future"} is that?`,
            right: { value: shift, why: `On your map, their "now" is the line t = v x. At ${world} that's ${u} × ${num(far)} = ${num(shift)} ${unit} ${away ? "below" : "above"} your own "now".` },
            wrong: [
              { value: shift / S(u), why: "You divided by the root, but the question asks for a time on your clocks. On your map the line is just t = v x.", mistake: "one-part-only", work: [`${num(shift)} / ${num(S(u), 4)} = ${num(shift / S(u))}`] },
              { value: far, why: `That's how long the light takes. "Now" has nothing to do with when the news arrives.`, mistake: "light-needs-time", work: [`${num(far)} light-${unit}, ${num(far)} ${unit}`] },
              { value: far / u, why: "That's how long the ship would take to cover that distance. The question is about the moment the crew calls \"now\".", mistake: "axes-swapped", work: [`${num(far)} / ${u} = ${num(far / u)}`] },
            ],
            typed: { unit, hint: "Which events have T = 0? On your map they lie on a tilted line." },
            solution: [`For the crew, "now" means T = 0, and T = (t − v x)/√(1 − v²).`, `That's zero when t = v x. So on your map their "now" is a line that rises in the direction they're flying.`, `${world} is at x = ${away ? "−" : ""}${num(far)}, so t = ${u} × ${away ? `(−${num(far)})` : num(far)} = ${away ? "−" : ""}${num(shift)} ${unit}.`],
            sense: `Light takes ${num(far)} ${unit} to cover this distance, so nobody on the Earth could know anything about that moment yet. The disagreement does no harm.`,
            proof: () => Math.abs(solve((when) => byRadar(u, away ? -far : far, when).T, -far, far)),
          };
        }
        const x1 = r.int(1, 6), t1 = r.int(1, 6), dx = r.int(1, 8), dt = r.int(1, 10), sign = r.chance(0.35) ? -1 : 1, DX = sign * dx, x2 = x1 + DX, t2 = t1 + dt, T = (dt - v * DX) / s, X = (DX - v * dt) / s, time = r.chance(0.6), value = time ? T : Math.abs(X), top = time ? dt - v * DX : DX - v * dt;
        if (Math.abs(top) < 0.25 || (time && T < 0)) return null;
        return {
          question: `For you, one flash happens at place ${x1} and time ${t1}, and a second one at place ${num(x2)} and time ${t2}, in light-years and years. A ship flies in the plus direction at ${v} of light speed. How far apart are the two flashes for its crew, in ${time ? "years" : "light-years"}?`,
          right: { value, why: time ? `For you they're ${years(dt)} and ${lights(DX)} apart. So for the crew (${dt} − ${v} × ${br(DX)})/${num(s, 4)} = ${years(T)}.` : `For you they're ${lights(DX)} and ${years(dt)} apart. So for the crew (${num(DX)} − ${v} × ${dt})/${num(s, 4)} = ${num(X)}, which is a distance of ${num(value)}.` },
          wrong: [
            { value: time ? dt : dx, why: time ? "That's the time between them for you. For the crew, some of the distance gets mixed in." : "That's the distance between them for you. For the crew, some of the time gets mixed in.", mistake: "one-time-for-all", work: [time ? `${t2} − ${t1} = ${dt}` : `The places are ${dx} apart`] },
            { value: time ? dt / s : dx / s, why: "You used only the stretching. The other part is missing, v times the other difference.", mistake: "one-part-only", work: [`${time ? dt : dx} / ${num(s, 4)} = ${num(time ? dt / s : dx / s)}`] },
            { value: Math.abs(top), why: "The mixing is right, but you still have to divide by the root.", mistake: "stopped-early", work: [time ? `${dt} − ${v} × ${br(DX)} = ${num(top)}` : `${num(DX)} − ${v} × ${dt} = ${num(top)}`, ...(top < 0 ? [`Without the sign: ${num(-top)}`] : [])] },
            { value: Math.abs(time ? dt + v * DX : DX + v * dt) / s, why: "The sign in the middle is wrong. The rule has a minus there.", mistake: "wrong-way", work: [time ? `(${dt} + ${v} × ${br(DX)}) / ${num(s, 4)} = ${num((dt + v * DX) / s)}` : `(${num(DX)} + ${v} × ${dt}) / ${num(s, 4)} = ${num((DX + v * dt) / s)}`, ...((time ? dt + v * DX : DX + v * dt) < 0 ? [`Without the sign: ${num(Math.abs(time ? dt + v * DX : DX + v * dt) / s)}`] : [])] },
          ],
          typed: { unit: time ? "years" : "light-years", hint: "Start with the differences. How many years and light-years apart are the flashes for you? Those mix by the same rule." },
          solution: [`Differences mix just as places and times do. For you they're ${num(x2)} − ${x1} = ${lights(DX)} and ${t2} − ${t1} = ${years(dt)}.`, `${rootLine(v)}.`, time ? `For the time, subtract v times the distance: ${dt} − ${v} × ${br(DX)} = ${num(top)}.` : `For the distance, subtract v times the time: ${num(DX)} − ${v} × ${dt} = ${num(top)}.`, `Divide by the root: ${num(top)} / ${num(s, 4)} = ${num(time ? T : X)}.${!time && X < 0 ? " The minus sign only means that for the crew, the second flash is farther back." : ""}`],
          sense: `Check the interval. For you it's ${dt}² − ${br(DX)}² = ${num(dt * dt - dx * dx)}, and for the crew ${br(T, 5)}² − ${br(X, 5)}² = ${num(dt * dt - dx * dx)} too.`,
          proof: () => { const p = byRadar(v, x1, t1), q = byRadar(v, x2, t2); return time ? q.T - p.T : Math.abs(q.X - p.X); },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const X = r.int(1, 10), T = r.int(1, 12), back = r.chance(0.3), Xs = back ? -X : X, x = (Xs + v * T) / s, t = (T + v * Xs) / s, time = r.chance(0.5), value = time ? t : x, top = time ? T + v * Xs : Xs + v * T;
        if (Math.abs(top) < 0.3) return null;
        return {
          question: `A ship flies past you in the plus direction at ${v} of light speed, and you and the crew set your clocks to 0. By their own clocks and rulers, the crew reports: "${capital(years(T))} later there was a flash ${lights(X)} ${back ? "behind" : "ahead of"} us." ${time ? "When was it for you, in years? Use a minus sign for a time before 0." : "Where was it for you, in light-years? The direction the ship flies is plus."}`,
          right: { value, why: `You're going from their numbers to yours, so the minus becomes a plus: ${time ? `(${T} + ${v} × ${br(Xs)})` : `(${num(Xs)} + ${v} × ${T})`}/${num(s, 4)} = ${num(value)}.` },
          wrong: [
            { value: (time ? T - v * Xs : Xs - v * T) / s, why: "That's the rule for going from your numbers to theirs. For the crew you're the one moving, backward, so the sign changes.", mistake: "wrong-way", work: [time ? `(${T} − ${v} × ${br(Xs)}) / ${num(s, 4)} = ${num((T - v * Xs) / s)}` : `(${num(Xs)} − ${v} × ${T}) / ${num(s, 4)} = ${num((Xs - v * T) / s)}`] },
            { value: time ? T / s : Xs / s, why: time ? "That would be right if the flash had been on board, next to their clock. But it wasn't." : "You used only the stretching. The ship has also moved.", mistake: "one-part-only", work: [`${num(time ? T : Xs)} / ${num(s, 4)} = ${num(time ? T / s : Xs / s)}`] },
            { value: top, why: "The mixing is right, but you still have to divide by the root.", mistake: "stopped-early", work: [`${time ? `${T} + ${v} × ${br(Xs)}` : `${num(Xs)} + ${v} × ${T}`} = ${num(top)}`] },
          ],
          typed: { unit: time ? "years" : "light-years", hint: "As the crew sees it, you're the one moving, backward at v. What does that do to the sign in the rule?" },
          solution: [`Their numbers are X = ${num(Xs)} and T = ${T}. For the crew you're moving backward, so v has the opposite sign in the rule.`, `${rootLine(v)}.`, time ? `t = (T + v X)/${num(s, 4)} = (${T} + ${v} × ${br(Xs)}) / ${num(s, 4)} = ${num(top)} / ${num(s, 4)} = ${years(t)}.` : `x = (X + v T)/${num(s, 4)} = (${num(Xs)} + ${v} × ${T}) / ${num(s, 4)} = ${num(top)} / ${num(s, 4)} = ${lights(x)}.`],
          sense: `You can check it by going back. From ${num(x, 4)} and ${num(t, 4)}, the usual rule gives ${num(Xs)} and ${T} again.`,
          // Try places and times until light signals from the ship give the numbers of the crew. Near light speed the guesses close in slowly.
          proof: () => { let gx = 0, gt = 0; for (let i = 0; i < 2500; i++) { const got = byRadar(v, gx, gt); gx += (Xs - got.X) * 0.3 * s; gt += (T - got.T) * 0.3 * s; } return time ? gt : gx; },
        };
      }
      if (kind === 1) {
        const L = r.pick([100, 200, 300, 400, 500, 600]), u = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8]), behind = (u * L) / 0.3, front = r.chance(0.5);
        return {
          question: `A ship is ${L} m long by the crew's own rulers. The crew has set the clock at the front and the clock at the back so that, for them, the two agree. The ship flies past you at ${u} of light speed. At one moment of yours, the ${front ? "back" : "front"} clock shows exactly 0. What does the ${front ? "front" : "back"} clock show at that same moment of yours, in billionths of a second? Use a minus sign if it hasn't reached 0 yet. Light covers 0.3 m in 1 billionth of a second.`,
          right: { value: front ? -behind : behind, why: `The clock farther forward is behind by v L. Measured in light's travel time, L is ${L} / 0.3 = ${num(L / 0.3, 4)}, and ${u} times that is ${num(behind)}.` },
          wrong: [
            { value: front ? behind : -behind, why: "The size is right, but it's the clock in front that is behind.", mistake: "wrong-way", work: [`${num(front ? behind : -behind)}`] },
            { value: 0, why: "The two agree for the crew, but not for you, because \"the same moment\" is a different line on your map.", mistake: "one-time-for-all", work: ["Both show 0"] },
            { value: ((front ? -1 : 1) * behind) / S(u), why: "You divided by the root. But L is measured with the crew's own rulers, and then the difference is just v L.", mistake: "one-part-only", work: [`${num(front ? -behind : behind)} / ${num(S(u), 4)} = ${num((front ? -behind : behind) / S(u))}`] },
            { value: ((front ? -1 : 1) * L) / 0.3, why: "That's how long light takes to go along the ship. You still have to multiply it by v.", mistake: "stopped-early", work: [`${L} / 0.3 = ${num(L / 0.3)}`, ...(front ? [`The front clock is behind by that: ${num(-L / 0.3)}`] : [])] },
          ],
          typed: { unit: "billionths of a second", hint: "For you, a clock that's a distance L farther forward is behind by v L, with L measured by the crew. Turn the length into a time first." },
          solution: [`First get matching units. Light covers ${L} m in ${L} / 0.3 = ${num(L / 0.3, 4)} billionths of a second.`, `Your time is t = (T + v X)/√(1 − v²), where T is what a clock on the ship shows. So at one moment of yours, T + v X is the same for all their clocks.`, `The ${front ? "front clock has an X that is larger by L, so its T is smaller" : "back clock has an X that is smaller by L, so its T is larger"} by v L = ${u} × ${num(L / 0.3, 4)} = ${num(behind)}.`, `So the ${front ? "front" : "back"} clock shows ${num(front ? -behind : behind)}.`],
          sense: "Neither clock is wrong. The crew set them by light signals on board, and as you see it, the ship kept moving while those signals were on their way.",
          // Find the place on your map, at your time 0, that lies on the line of the other clock.
          proof: () => { const X = ((front ? 1 : -1) * L) / 0.3, x = solve((q) => byRadar(u, q, 0).X - X, -5000, 5000); return byRadar(u, x, 0).T; },
        };
      }
      const x = r.int(4, 15), t = r.int(1, 12), v0 = r.pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8]), T = (t - v0 * x) / S(v0), value = T;
      if (t >= x || Math.abs(t - v0 * x) < 0.4) return null;
      const say = (n: number) => `${n > 0 ? "After" : "Before"} A, by ${years(Math.abs(n))}`;
      return {
        question: `For you, event A happens here and now, and event B happens ${lights(x)} away, ${years(t)} later. A ship passes you right now, flying toward B's place at ${v0} of light speed. When does B happen for the crew?`,
        right: { text: say(value), value, why: `T = (${t} − ${v0} × ${x})/${num(S(v0), 4)} = ${num(T)}. ${T < 0 ? "It's negative, so for them B comes first." : "It's positive, so B still comes later."}` },
        wrong: [
          { text: say(-value), value: -value, why: `The size is right, but check the sign. Here t − v x is ${t} − ${num(v0 * x)}, and that's ${T < 0 ? "negative" : "positive"}.`, mistake: "wrong-way", work: [`${num(Math.abs(t - v0 * x))} / ${num(S(v0), 4)} = ${num(Math.abs(T))}`] },
          { text: say(t / S(v0)), value: t / S(v0), why: "You used only the stretching. B is far away, so v x matters a lot.", mistake: "one-part-only", work: [`${t} / ${num(S(v0), 4)} = ${num(t / S(v0))}`] },
          { text: say(t), value: t, why: "That's your time. The crew's clocks out there are set differently.", mistake: "one-time-for-all", work: [`${years(t)} for everyone`] },
          { text: say((t + v0 * x) / S(v0)), value: (t + v0 * x) / S(v0), why: "You added v x. The ship is flying toward B's place, so you have to subtract it.", mistake: "wrong-way", work: [`(${t} + ${num(v0 * x)}) / ${num(S(v0), 4)} = ${num((t + v0 * x) / S(v0))}`] },
        ],
        solution: [`Put A at place 0 and time 0, both for you and for the crew. Then B is at x = ${x} and t = ${t}.`, `${rootLine(v0)}.`, `T = (${t} − ${v0} × ${x})/${num(S(v0), 4)} = ${num(t - v0 * x)} / ${num(S(v0), 4)} = ${num(T)}.`, T < 0 ? "The minus sign means before A, so for the crew the order is reversed." : "It's positive, so B comes after A. A faster ship could reverse the order, but this one doesn't."],
        sense: `Light would need ${years(x)} to get from one to the other, and there ${t === 1 ? "is" : "are"} only ${t}. So neither can have caused the other, and it does no harm that people disagree about the order.`,
        proof: () => byRadar(v0, x, t).T,
      };
    },
  },
  {
    id: "interval", name: "The interval and a clock that goes along",
    spot: "You know the time and distance between two events, and you want the time on a clock that was at both. Or you have to get from one person's numbers to another's.",
    teach: [
      "Think of the odometer in a car. It doesn't care how far apart two towns are. It counts the road you actually drove. A clock you carry with you does the same for time. It counts the time along your own route through space-time.",
      "How much does it count? Take the years up and the light-years across from the map, square both, subtract, and take the root. With 5 up and 3 across, the clock counts √(25 − 9) = 4. If you stay put, nothing gets subtracted, so 5 up and 0 across gives you the full 5. Light goes as far across as it goes up, so along its path the count is zero.",
      "Everyone who looks at that clock reads the same number on it. So t² − x² has to be the same for everyone, even though each person has their own t and their own x. That's why it can take you from one person's numbers to another's.",
      "If a trip has bends, take each straight piece separately and add up the times. Every bit of distance costs some time, so of all the clocks that are at both the start and the end, the one that went straight counts the most.",
    ],
    see: {
      demo: { plot: "spacetime" },
      guess: "The curve marks where a clock that left you at time 0 reads 1 year. Where on the curve is a clock that doesn't move? Now set the speed to 0.8. How much time has gone by for you when the traveler's clock reads 1 year?",
      saw: "The clock at rest is straight up, at 1 year. At 0.8, you have 1.67 years and the traveler is 1.33 light-years away. And √(1.67² − 1.33²) is 1 again, up to rounding. Every point on the curve has the same interval, 1.",
    },
    plan: [
      "Find the time and the distance between the two events, both measured by the same person.",
      "Square both and subtract: t² − x².",
      "If it's positive, its root is the time on a clock that goes steadily from one event to the other.",
      "If the trip has bends, do this for each straight piece and add up the times.",
      "If you need someone else's numbers, set their T² − X² equal to it.",
    ],
    say: {
      ask: "On paper, the straight line is the shortest. So why does the straight path through space-time take the most time?",
      points: ["Distance gets subtracted here, not added", "If you go steadily, your line goes straight up on your own map", "Every detour has some distance in it, and that gets subtracted", "So a clock whose path has a bend always counts less"],
      model: "Because distance comes in with a minus sign. Take the person who goes steadily from the first meeting to the second. On their own map they never move sideways, so nothing gets subtracted and all the time counts. Anyone else has to go away and come back, so there's some distance in their path, and that gets subtracted. So their clock counts less, whatever the detour looks like.",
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
          question: `By our clocks and rulers, ${who.toLowerCase()} ${what} for ${lights(x)} in ${years(t)}. How many years go by on board?`,
          right: { value: own, why: `√(${num(t)}² − ${num(x)}²) = √${num(own * own, 5)} = ${num(own)} years.` },
          wrong: [
            { value: Math.hypot(t, x), why: "You added the squares, as you would on paper. In space-time you subtract the distance part.", mistake: "like-on-paper", work: [`√(${num(t)}² + ${num(x)}²) = ${num(Math.hypot(t, x))}`] },
            { value: t - x, why: "You subtracted, but you left out the squares and the root.", mistake: "power-left-out", work: [`${num(t)} − ${num(x)} = ${num(t - x)}`] },
            { value: own * own, why: "That's the interval. The time is its root.", mistake: "stopped-early", work: [`${num(t)}² − ${num(x)}² = ${num(own * own, 5)}`] },
            { value: t, why: "That's the time by our clocks. The clock on board counts less.", mistake: "one-time-for-all", work: [`${years(t)} for everyone`] },
          ],
          typed: { unit: "years", hint: "On board, the whole trip happens in one place. So the interval t² − x² is just the time on board, squared." },
          solution: [`The start and the end are ${years(t)} and ${lights(x)} apart, so the interval is ${num(t)}² − ${num(x)}² = ${num(t * t, 5)} − ${num(x * x, 5)} = ${num(own * own, 5)}.`, `On board, both events happen in the same place. The distance there is 0, so the interval is just the time on board, squared.`, `The time on board is √${num(own * own, 5)} = ${num(own)} years.`],
          sense: `The slow clock agrees. The speed is ${num(x / t, 4)}, and ${num(t)} × √(1 − ${num(x / t, 4)}²) = ${num(own)}.`,
          proof: () => carried(t, x),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2), [x0, own0, t0] = r.pick(sides), k = r.pick([1, 1, 2]), x = x0 * k, t = t0 * k, own = own0 * k;
        if (kind === 0) {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} wants to fly to a star ${lights(x)} away at a steady speed and age only ${years(own)} on the way. How many years will the trip take by clocks on the Earth?`,
            right: { value: t, why: `t² − ${x}² has to be ${own}², so t = √(${own * own} + ${x * x}) = ${t} years.` },
            wrong: [
              { value: own + x, why: "You added the numbers themselves. It's their squares that add up.", mistake: "power-left-out", work: [`${own} + ${x} = ${own + x}`] },
              { value: Math.sqrt(Math.abs(x * x - own * own)), why: `You subtracted. But the ${own} years already have the distance taken out, so you have to add it back.`, mistake: "wrong-way", work: [`√|${own}² − ${x}²| = ${num(Math.sqrt(Math.abs(x * x - own * own)))}`] },
              { value: x, why: `That's how long light would take, and ${who} is slower than light.`, mistake: "one-part-only", work: [`${x} light-years, ${x} years`] },
              { value: own, why: "That's the time on board. Clocks on the Earth count more.", mistake: "one-time-for-all", work: [`${own} years for everyone`] },
            ],
            typed: { unit: "years", hint: "The time on board is √(t² − x²). Which of the three numbers is missing?" },
            solution: [`The time on board is the root of the interval: √(t² − ${x}²) = ${own}.`, `Square both sides: t² − ${x * x} = ${own * own}.`, `So t² = ${own * own} + ${x * x} = ${t * t}, and t = ${t} years.`],
            sense: `The speed is ${x} / ${t} = ${num(x / t)} of light speed. ${own < x ? "It's below 1, even though the years on board are fewer than the light-years." : "It's below 1, as it has to be."}`,
            proof: () => solve((q) => carried(q, x) - own, x * 1.0001, 100 * t),
          };
        }
        const v = r.pick([0.6, 0.8, 0.28, 0.5]), { X, T } = mix(v, x, t), far = Math.abs(X), paper = t * t + x * x - far * far;
        if (kind === 1) {
          if (far < 0.5 || T < 0.5) return null;
          return {
            question: `Two events are ${years(t)} and ${lights(x)} apart for you. The crew of a passing ship finds that they're ${lights(far, 4)} apart. How many years apart are they for the crew?`,
            right: { value: T, why: `The interval is ${t}² − ${x}² = ${own * own} for both of you, so T² = ${own * own} + ${num(far, 4)}², and T = ${num(T)}.` },
            wrong: [
              { value: t, why: "That's your time. If the crew finds a different distance, it finds a different time too.", mistake: "one-time-for-all", work: [`${t} years for both`] },
              { value: own, why: "That's the time on a clock that was at both events. For that clock the distance is 0, but for this crew it isn't.", mistake: "stopped-early", work: [`√(${t}² − ${x}²) = ${own}`] },
              ...(paper > 1 ? [{ value: Math.sqrt(paper), why: "You kept t² + x² the same, as you would on paper. In space-time it's t² − x² that stays the same.", mistake: "like-on-paper", work: [`${t}² + ${x}² = ${t * t + x * x}`, `√(${t * t + x * x} − ${num(far, 4)}²) = ${num(Math.sqrt(paper))}`] }] : []),
              { value: Math.abs(t - x + far), why: "You kept t − x the same, but it's the squares that count: t² − x².", mistake: "power-left-out", work: [`${t} − ${x} = ${t - x}`, `${t - x} + ${num(far, 4)} = ${num(t - x + far)}`] },
            ],
            typed: { unit: "years", hint: "Which number do you and the crew agree on?" },
            solution: [`For you the interval is ${t}² − ${x}² = ${t * t} − ${x * x} = ${own * own}.`, `The crew finds the same: T² − ${num(far, 4)}² = ${own * own}.`, `So T² = ${own * own} + ${num(far * far, 4)} = ${num(T * T, 5)}, and T = ${num(T)} years.`],
            sense: `It can't be less than ${own} years, because that's what the two events are apart for a clock that was at both of them.`,
            proof: () => { const u = solve((w) => Math.abs(mix(w, x, t).X) - far, X > 0 ? 0 : x / t, X > 0 ? x / t : 0.99999); return byRadar(u, x, t).T; },
          };
        }
        const gap = x0 * k, less = own0 * k, dist = t0 * k;
        return {
          question: `For you, two events are ${lights(dist)} and ${years(gap)} apart, so not even light could be at both. One ship flies at just the right speed for its crew to find that both happen at the same moment. How far apart are the events for that crew, in light-years?`,
          right: { value: less, why: `The interval is ${gap}² − ${dist}² = ${num(gap * gap - dist * dist)}. For that crew the time is 0, so the distance squared is ${less * less} and the distance is ${less}.` },
          wrong: [
            { value: Math.hypot(dist, gap), why: "You added the squares. In space-time you subtract them.", mistake: "like-on-paper", work: [`√(${dist}² + ${gap}²) = ${num(Math.hypot(dist, gap))}`] },
            { value: dist - gap, why: "You subtracted, but you left out the squares and the root.", mistake: "power-left-out", work: [`${dist} − ${gap} = ${dist - gap}`] },
            { value: dist, why: "That's your distance. For them, some of your time gets mixed into it.", mistake: "one-part-only", work: [`${dist} light-years for both`] },
            { value: less * less, why: "That's the distance squared. You still have to take the root.", mistake: "stopped-early", work: [`${dist}² − ${gap}² = ${less * less}`] },
          ],
          typed: { unit: "light-years", hint: "For that crew, T = 0. What does T² − X² = t² − x² tell you about X?" },
          solution: [`For you the interval is t² − x² = ${gap * gap} − ${dist * dist} = ${num(gap * gap - dist * dist)}. It's negative, because there's more distance than time.`, `The crew finds the same number, and for them T = 0. So 0 − X² = ${num(gap * gap - dist * dist)}.`, `X² = ${less * less}, and X = ${less} light-years.`],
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
          question: `${a} flies to a star ${lights(out)} away. By our clocks, the trip there takes ${years(T1)}. The trip back is ${T2 > T1 ? "slower" : "faster"} and takes ${years(T2)}. ${younger ? `When they meet again, how many years younger is ${a} than ${b}, the twin who stayed home?` : `How many years has ${a} aged on the whole trip?`}`,
          right: { value, why: `Out: √(${T1}² − ${out}²) = ${num(O1)}. Back: √(${num(T2)}² − ${out}²) = ${num(O2)}. Together that's ${num(total)} years${younger ? `, compared with ${num(home)} at home` : ""}.` },
          wrong: younger ? [
            { value: total, why: `That's how much ${a} has aged. The question asks for the difference between the twins.`, mistake: "stopped-early", work: [`${num(O1)} + ${num(O2)} = ${num(total)}`] },
            { value: T1 - O1, why: "That's only the difference from the trip out.", mistake: "one-part-only", work: [`${T1} − ${num(O1)} = ${num(T1 - O1)}`] },
            { value: 2 * out, why: "You subtracted the light-years directly. You need the squares and the root.", mistake: "power-left-out", work: [`${lights(out)} each way, so ${out} years lost each way`, `2 × ${out} = ${2 * out}`] },
          ] : [
            { value: Math.sqrt(home * home - 4 * out * out), why: "You treated the whole trip as one straight line. But it has a bend, so you have to work out each half separately.", mistake: "one-part-only", work: [`√(${num(home)}² − ${2 * out}²) = ${num(Math.sqrt(home * home - 4 * out * out))}`] },
            { value: home, why: `That's how much ${b} has aged at home.`, mistake: "one-time-for-all", work: [`${T1} + ${num(T2)} = ${num(home)}`] },
            { value: Math.hypot(T1, out) + Math.hypot(T2, out), why: "You added the squares, as you would on paper. In space-time you subtract them.", mistake: "like-on-paper", work: [`√(${T1}² + ${out}²) + √(${num(T2)}² + ${out}²) = ${num(Math.hypot(T1, out) + Math.hypot(T2, out))}`] },
            { value: O1, why: "That's only the trip out.", mistake: "one-part-only", work: [`√(${T1}² − ${out}²) = ${num(O1)}`] },
          ],
          typed: { unit: "years", hint: "The line on the map has a bend, so take each half separately." },
          solution: [`The trip out goes ${T1} up and ${out} across, so √(${T1}² − ${out}²) = √${num(O1 * O1, 6)} = ${num(O1)} years on board.`, `The trip back goes ${num(T2)} up and ${out} across the other way, so √(${num(T2)}² − ${out}²) = √${num(O2 * O2, 6)} = ${num(O2)} years.`, `Together that's ${num(O1)} + ${num(O2)} = ${num(total)} years.`, ...(younger ? [`At home, ${T1} + ${num(T2)} = ${num(home)} years have gone by, so the difference is ${num(value)}.`] : [])],
          sense: `${b}'s straight line counts ${num(home)} years, and ${a}'s bent one only ${num(total)}. Every detour costs time.`,
          proof: () => { const aged = carried(T1, out) + carried(T2, out); return younger ? home - aged : aged; },
        };
      }
      if (kind === 1) {
        const v = r.pick([0.6, 0.8, 0.28, 0.96]), s = S(v), move = r.pick([2, 3, 4, 5, 6, 8, 10]), wait = r.pick([1, 2, 3, 4, 5, 6]), value = 2 * move * s + wait, home = 2 * move + wait;
        return {
          question: `By our clocks, ${a} flies away at ${v} of light speed for ${move} years, stays at a space station for ${years(wait)}, and flies back just as fast. The station is at rest compared with the Earth. How many years has ${a} aged by the end of the trip?`,
          right: { value, why: `Each flight takes ${move} × ${num(s)} = ${num(move * s)} years on board, and the stay counts in full: 2 × ${num(move * s)} + ${wait} = ${num(value)}.` },
          wrong: [
            { value: home, why: `That's how many years went by on the Earth. ${a}'s clock counted less during the two flights.`, mistake: "one-time-for-all", work: [`2 × ${move} + ${wait} = ${home}`] },
            { value: home * s, why: "You slowed the clock during the stay, too. At rest at the station, it runs like ours.", mistake: "one-part-only", work: [`${home} × ${num(s)} = ${num(home * s)}`] },
            { value: 2 * move * s, why: "That's only the two flights. The stay counts too.", mistake: "one-part-only", work: [`2 × ${move} × ${num(s)} = ${num(2 * move * s)}`] },
            { value: 2 * move * (1 - v) + wait, why: "You subtracted the light-years directly. You need the squares and the root.", mistake: "power-left-out", work: [`2 × (${move} − ${num(v * move)}) + ${wait} = ${num(2 * move * (1 - v) + wait)}`] },
          ],
          typed: { unit: "years", hint: "The line on the map has three straight pieces. How much does each of them count?" },
          solution: [`The line has three pieces. In the first, ${a} covers ${num(v * move)} light-years in ${move} years, so the clock counts √(${move}² − ${num(v * move)}²) = ${num(move * s)} years.`, `In the second, the line goes straight up. Nothing gets subtracted, so ${wait === 1 ? "the whole year counts" : `all ${wait} years count`}.`, `The third is just like the first, ${num(move * s)} years.`, `Together that's ${num(move * s)} + ${wait} + ${num(move * s)} = ${num(value)} years.`],
          sense: `On the Earth ${home} years have gone by. The whole difference of ${years(home - value)} comes from the two flights.`,
          proof: () => { let sum = 0; for (let i = 0; i < 100; i++) { const t = move / 100, x = v * t; sum += 2 * carried(t, x); } return sum + wait; },
        };
      }
      const R = r.pick([2, 3, 5, 7, 10, 20]), v = r.pick([0.6, 0.8, 0.9, 0.95, 0.98, 0.99]), s = S(v), turns = r.pick([1, 2, 4, 5, 10]), lap = (2 * Math.PI * R) / v, value = turns * lap * s, thing = r.pick(["A probe", "A ship", "A clock on a small rocket"]);
      return {
        question: `${thing} circles a star ${turns === 1 ? "once" : `${turns} times`} at a steady ${v} of light speed, ${num(R)} light-minutes away from it. How many minutes go by on board?`,
        right: { value, why: `${turns === 1 ? "The circle" : "Each circle"} is 2π × ${R} = ${num(2 * Math.PI * R, 4)} light-minutes long and takes ${num(lap, 4)} minutes by our clocks. On board, each short piece takes only ${num(s, 4)} of that.` },
        wrong: [
          { value: turns * lap, why: "That's the time by our clocks. Less time goes by on board.", mistake: "one-time-for-all", work: [`${turns === 1 ? "" : `${turns} × `}${num(2 * Math.PI * R, 4)} / ${v} = ${num(turns * lap)}`] },
          { value: (turns * lap) / s, why: "You divided by the root. But a clock that's carried along counts less than ours, not more.", mistake: "upside-down", work: [`${num(turns * lap)} / ${num(s, 4)} = ${num((turns * lap) / s)}`] },
          { value: turns * lap * s * s, why: "You used 1 − v² and forgot to take the root.", mistake: "power-left-out", work: [`${num(turns * lap)} × ${num(s * s, 4)} = ${num(turns * lap * s * s)}`] },
        ],
        typed: { unit: "minutes", hint: "Cut the circle into short straight pieces. What fraction of our time does the clock count on each piece?" },
        solution: [`The whole trip is ${turns === 1 ? "" : `${turns} × `}2π × ${R} = ${num(turns * 2 * Math.PI * R, 4)} light-minutes long. At ${v} of light speed that takes ${num(turns * lap, 4)} minutes by our clocks.`, `Cut the circle into pieces so short that each is almost straight. In a time t the clock covers x = ${v} t, so it counts √(t² − x²) = t × ${num(s, 4)}.`, `That fraction is the same for every piece, so it holds for the whole trip: ${num(turns * lap, 4)} × ${num(s, 4)} = ${num(value)} minutes.`],
        sense: "The direction changes all the time, but only the speed matters for each piece. That's how it worked for the muons in the ring at CERN, too.",
        proof: () => { let sum = 0, px = R, py = 0; const n = 3000, dt = lap / n; for (let i = 1; i <= n; i++) { const w = (2 * Math.PI * i) / n, x = R * Math.cos(w), y = R * Math.sin(w); sum += carried(dt, Math.hypot(x - px, y - py)); px = x; py = y; } return turns * sum; },
      };
    },
  },
  {
    id: "what-can-reach", name: "What can affect what",
    spot: "Something happens far away. When can it first matter here? Could one event have caused another, and does everyone agree on which came first?",
    teach: [
      "Imagine a world where news travels on foot and nobody can run. If your friend lives a five-hour walk away, a letter sent three hours ago can't have reached you yet. So whatever you're doing now, it isn't because of that letter. In our world, light is the fastest messenger there is, and its speed has a limit too.",
      "So compare two numbers: how many years are between two events, and how many light-years. If there are at least as many years, the news could have made it. Then the first may have caused the second, and all travelers, however fast, agree on which came first.",
      "If there are more light-years than years, no news could have made it, so neither event can have caused the other. Those are exactly the pairs whose order isn't fixed. One traveler finds that the first one came first, another finds that they happened together, and a third finds them the other way around. It does no harm, because neither can affect the other.",
      "Seen from where you are, here and now, this sorts all events into three groups: those that could already have affected you, those you can still affect, and a wide region in between that's neither.",
    ],
    see: {
      demo: { plot: "spacetime" },
      guess: "Take an event 2 light-years away that happens 1 year from now. Look at the light line. Could a signal from you get there in time? And how fast would a traveler have to go for the event to lie on their \"now\" line?",
      saw: "At place 2 the light line is at 2 years, so a signal from you gets there a year too late. The \"now\" line goes through the event when the speed is 1/2 = 0.5. For anyone faster, the event is already in the past, and that does no harm, because you can't affect it anyway.",
    },
    plan: [
      "Write down how many years and how many light-years are between the two events.",
      "If there are at least as many years as light-years, one can have caused the other, and everyone agrees on the order.",
      "If there are more light-years than years, neither can have caused the other, and the order depends on the traveler.",
      "In that case they happen at the same moment for a ship at v = t/x, and for a faster ship the order is reversed.",
      "For news that's coming to you, add the time light takes.",
    ],
    say: {
      ask: "If people can disagree about the order of events, why can't anyone find that a window broke before the stone was thrown?",
      points: ["Only events that light can't connect may change their order", "The stone went from the hand to the window, slower than light", "So there's more time than distance between the two", "Then v x is always smaller than t, and the order stays the same"],
      model: "The order can change only for events that are too far apart for light to get from one to the other. The stone flew from my hand to the window, much slower than light, so there's far more time than distance between the two. If somebody rushes past, some of the distance gets mixed into their time. But it's never enough to reverse the order, because they're slower than light too. So everyone finds that the throw came first.",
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
            question: `${capital(place)} is ${num(D)} light-${unit} away. As we reckon it, there was a bright explosion there ${ago} ${ago === 1 ? one : unit} ago. How many ${unit} from now will we see it?`,
            right: { value: D - ago, why: `Its light takes ${num(D)} ${unit} to get here, and it has already been on its way for ${ago}: ${num(D)} − ${ago} = ${num(D - ago)}.` },
            wrong: [
              { value: D, why: `That's the whole trip, but the light has already been on its way for ${ago} ${ago === 1 ? one : unit}.`, mistake: "one-part-only", work: [`${num(D)} light-${unit}, ${num(D)} ${unit}`] },
              { value: D + ago, why: "It happened in the past, so part of the wait is already over. You have to subtract that.", mistake: "wrong-way", work: [`${num(D)} + ${ago} = ${num(D + ago)}`] },
              { value: 0, why: "It has already happened out there, but the light that will tell us is still on its way.", mistake: "light-needs-time", work: ["It happened, so we see it at once: 0"] },
            ],
            typed: { unit, hint: "How long does the light take in all, and how much of that is already over?" },
            solution: [`Light covers one light-${one} in one ${one}, so it takes ${num(D)} ${unit} to reach us.`, `It left ${ago} ${ago === 1 ? one : unit} ago, so what's left is ${num(D)} − ${ago} = ${num(D - ago)} ${unit}.`],
            sense: "Until then, nobody on the Earth can know about it, by any method at all.",
            proof: () => { let gone = ago, wait = 0; const step = (D - ago) / 1000; while (gone < D - 1e-9) { gone += step; wait += step; } return wait; },
          };
        }
        if (kind === 1) {
          const wait = r.pick([0, 1, 2, 5, 10, 30]);
          return {
            question: `You send a radio message to ${place}, ${num(D)} light-${unit} away. ${unit === "years" ? "Suppose somebody there" : place === "the Sun" ? "A probe close to it" : "A station there"} answers ${wait === 0 ? "at once" : `after ${wait} ${wait === 1 ? one : unit}`}. What's the earliest the answer can reach you, in ${unit} after you sent the message?`,
            right: { value: 2 * D + wait, why: `The trip takes ${num(D)} out and ${num(D)} back${wait ? `, plus the wait of ${wait}` : ""}, which makes ${num(2 * D + wait)} ${unit}.` },
            wrong: [
              { value: D + wait, why: "That covers only one direction. The answer still has to come back.", mistake: "one-part-only", work: [wait ? `${num(D)} + ${wait} = ${num(D + wait)}` : `${num(D)} light-${unit}, ${num(D)} ${unit}`] },
              { value: D / 2, why: "You divided by 2, but going out and back is twice the distance.", mistake: "upside-down", work: [`${num(D)} / 2 = ${num(D / 2)}`] },
              { value: wait, why: "Radio is a kind of light, and light takes time to cover this distance, twice.", mistake: "light-needs-time", work: [`The message is there at once: ${wait}`] },
            ],
            typed: { unit, hint: "Radio waves travel at the speed of light. How many times do they have to cross the distance?" },
            solution: [`Radio travels at the speed of light, so one way takes ${num(D)} ${unit}.`, `Out and back takes 2 × ${num(D)} = ${num(2 * D)} ${unit}${wait ? `. With the wait of ${wait}, that makes ${num(2 * D + wait)}` : ""}.`],
            sense: unit === "years" ? "So a conversation with someone near another star would be a very slow one." : "That's why space probes have to be able to make some decisions on their own.",
            proof: () => { let at = 0, clock = 0; const step = D / 500; while (at < D - 1e-9 * D) { at += step; clock += step; } clock += wait; while (at > 1e-9 * D) { at -= step; clock += step; } return clock; },
          };
        }
        const later = r.pick([1, 2, 3, 5, 10, 20]);
        return {
          question: `${capital(place)} is ${num(D)} light-${unit} away. Suppose that, as we reckon it, something blows up there ${later} ${later === 1 ? one : unit} from now. How many ${unit} from now could that first affect us in any way?`,
          right: { value: D + later, why: `It's ${later} until it happens and another ${num(D)} for the fastest news to get here, so ${num(D + later)}.` },
          wrong: [
            { value: later, why: "That's when it happens. But nothing gets here instantly, not even gravity.", mistake: "light-needs-time", work: [`It blows up in ${later}, so it affects us in ${later}`] },
            { value: D, why: `That's how long the light takes. But it won't leave until ${later} ${later === 1 ? one : unit} from now.`, mistake: "one-part-only", work: [`${num(D)} light-${unit}, ${num(D)} ${unit}`] },
            { value: Math.abs(D - later), why: "It hasn't happened yet, so you have to add the two waiting times.", mistake: "wrong-way", work: [`${num(Math.max(D, later))} − ${num(Math.min(D, later))} = ${num(Math.abs(D - later))}`] },
          ],
          typed: { unit, hint: "First it has to happen, and then the news has to get here." },
          solution: [`It happens ${later} ${later === 1 ? one : unit} from now.`, `After that, even the fastest effect takes ${num(D)} ${unit} to get here. Together that's ${later} + ${num(D)} = ${num(D + later)} ${unit}.`],
          sense: "Light, radio and changes in gravity would all arrive together. Everything else comes later.",
          proof: () => { let clock = 0, at = D; const step = 0.01 * Math.min(later, D); while (at > 1e-9 * D) { clock += step; if (clock > later + 1e-9) at -= step; } return clock; },
        };
      }
      if (level === 2) {
        const t = r.int(1, 12), x = r.int(1, 12), [first, second] = r.pick([["a star flares", "a lamp goes out on a space station"], ["a rocket is launched from a moon", "a beacon falls silent"], ["a comet breaks apart", "a crew hears an alarm"], ["a probe sends a signal", "another probe switches off"]] as const);
        if (r.chance(0.3)) {
          const T = r.pick([3, 5, 6, 8, 10]), place = ["A", "B", "C"], near = r.shuffle([[T - 1, 2], [T + 1, 1], [T + 2, 3], [T - 2, 4], [T, 5]] as const).slice(0, 3).map(([d]) => d), can = near.filter((d) => d <= T), names = near.flatMap((d, i) => (d <= T ? [place[i]] : []));
          if (near.some((d) => d < 1) || can.length !== 1) return null;
          const others = place.filter((p) => !names.includes(p));
          return {
            question: `You send out a radio signal now. As you reckon it, events A, B and C all happen ${T} years from now: A ${lights(near[0])} away, B ${lights(near[1])} away and C ${lights(near[2])} away. Which of them can your signal affect?`,
            right: { text: `Only ${names[0]}`, value: names[0], why: `In ${T} years the signal gets ${T} light-years away, and only ${names[0]} is within that distance.` },
            wrong: [
              { text: "All three, since they're all still to come", value: "all", why: "It isn't enough that they come later. The signal has to get there in time.", mistake: "first-means-cause", work: [`All happen in ${T} years, and that is after now`] },
              { text: `Only ${others.join(" and ")}`, value: "others", why: `Those are more than ${T} light-years away, so the signal gets there too late.`, mistake: "wrong-way", work: [`${near.map((d) => `${d} ${d > T ? ">" : "≤"} ${T}`).join(", ")}, read the wrong way`] },
              { text: "None, because they're light-years away", value: "none", why: `The signal covers a light-year each year, and it has ${T} years.`, mistake: "one-part-only" },
            ],
            solution: [`The signal covers 1 light-year each year, so in ${T} years it gets ${T} light-years away.`, `Compare the distances in light-years: ${near.map((d, i) => `${place[i]} ${d}`).join(", ")}.`, `Only ${names[0]} is no more than ${T} light-years away. The others are out of reach, even though they haven't happened yet.`],
            sense: "Everything you can still affect lies inside your upper light cone, or right on it.",
            proof: () => { const got = near.filter((d) => { let at = 0; for (let i = 0; i < T; i++) at += 1; return at >= d; }); return got.length === 1 ? place[near.indexOf(got[0])] : "none"; },
          };
        }
        const can = t >= x, edge = t === x;
        const texts = { cause: "The first may have caused the second, and everyone agrees it came first", order: "The first can't have caused the second, and for some travelers the second came first", fixed: "The first can't have caused the second, but everyone agrees it came first", both: "The first may have caused the second, but for some travelers the second came first" };
        const right = can ? texts.cause : texts.order;
        return {
          question: `By your clocks and rulers, ${first}, and ${years(t)} later ${second}, ${lights(x)} away from it. What is true?`,
          right: { text: right, value: right, why: can ? `Light takes ${years(x)} to get there and had ${t}. So the news could make it${edge ? " just in time" : ""}, and then everyone agrees on the order.` : `Light would need ${years(x)} and had only ${t}. So nothing could get from one to the other, and the order depends on who's looking.` },
          wrong: can ? [
            { text: texts.order, value: texts.order, why: `Light takes ${years(x)} to cover this distance, and it had ${t}. So the first could be the cause, and then nobody finds the order reversed.`, mistake: "nothing-agreed" },
            { text: texts.both, value: texts.both, why: "If one could have caused the other, the order is the same for everyone. Otherwise an effect could come before its cause.", mistake: "nothing-agreed" },
            { text: texts.fixed, value: texts.fixed, why: "You looked only at the distance. Light had enough time to cover it, so the first could be the cause.", mistake: "one-part-only" },
          ] : [
            { text: texts.cause, value: texts.cause, why: `Coming first isn't enough. The news would have to cover ${lights(x)} in ${years(t)}, and that's faster than light.`, mistake: "first-means-cause", work: ["It came first, so it may be the cause"] },
            { text: texts.fixed, value: texts.fixed, why: "Everyone agrees on the order only if light had time to get from one to the other, and here it didn't.", mistake: "one-time-for-all", work: ["Earlier is earlier, for everyone"] },
            { text: texts.both, value: texts.both, why: "Those two can't both be true. If the first could have caused the second, everyone would agree that it came first.", mistake: "nothing-agreed" },
          ],
          solution: [`Compare the time with the distance: ${years(t)} and ${lights(x)}.`, can ? `Light takes ${years(x)} to cover that distance, and it had ${t}. So a signal could get from one to the other.` : `Light would need ${years(x)} to cover that distance, and it had only ${t}. So no signal can get from one to the other.`, can ? "Then t − v x is positive for every ship, so all travelers find the same order." : `So for a ship flying toward the second place at more than ${t}/${x} = ${num(t / x)} of light speed, the second one happens first.`],
          sense: can ? "That doesn't mean it was the cause, only that it could have been." : "It does no harm, because neither event can affect the other.",
          proof: () => { let turned = false; for (let v = -0.999; v < 1; v += 0.001) if (byRadar(v, x, t).T < -1e-9) turned = true; return turned ? texts.order : texts.cause; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const x = r.int(3, 20), t = r.int(1, 16);
        if (t / x > 0.93 || t / x < 0.1) return null;
        return {
          question: `For you, B happens ${years(t)} after A and ${lights(x)} away from it. A ship flies from A's place toward B's. How fast must it go for both to happen at the same moment for its crew? Give a fraction of light speed.`,
          right: { value: t / x, why: `T = (t − v x)/√(1 − v²) has to be 0, so v = t/x = ${t}/${x} = ${num(t / x)}.` },
          wrong: [
            { value: x / t, why: "The fraction is upside down, and that's faster than light. It's the speed you'd need to be at both events, and nobody can do that.", mistake: "axes-swapped", work: [`${x} / ${t} = ${num(x / t)}`] },
            { value: Math.sqrt(1 - (t / x) ** 2), why: "That's the root √(1 − v²) for the right ship, not its speed.", mistake: "stopped-early", work: [`√(1 − ${num(t / x, 4)}²) = ${num(Math.sqrt(1 - (t / x) ** 2))}`] },
            { value: (x - t) / x, why: "You subtracted the time from the distance first. But the ship's \"now\" line, t = v x, has to go through B, so you just need t/x.", mistake: "one-part-only", work: [`(${x} − ${t}) / ${x} = ${num((x - t) / x)}`] },
          ],
          typed: { unit: "of light speed", hint: "For the crew, T has to be the same for A and B, so it has to be 0. When is t − v x zero?" },
          solution: ["Put A at place 0 and time 0. Then it happens at T = 0 for the crew, too.", `So B needs T = 0 as well. And T = (t − v x)/√(1 − v²) is zero when its top is zero.`, `${t} − v × ${x} = 0, so v = ${t}/${x} = ${num(t / x)} of light speed.`],
          sense: `It's below 1 because there are more light-years than years. For a faster ship, B happens before A.`,
          proof: () => solve((v) => byRadar(v, x, t).T, 0, 0.9999),
        };
      }
      if (kind === 1) {
        const D = r.int(2, 12), v = r.pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.75, 0.8]), [a, b] = r.some(PEOPLE, 2), rest = r.pick([0, 0, 1, 2]), far = D + v * rest, value = v * far - rest;
        if (value <= 0.2) return null;
        return {
          question: `Imagine telephones that take no time at all, by the clocks of whoever is calling. ${a} on the Earth calls ${b}, who is ${lights(D)} away in a ship flying away from the Earth at ${v} of light speed. ${rest ? `${b} thinks it over for ${years(rest)} of our time and then answers` : `${b} answers at once`}. How many years before the call does the answer reach the Earth?`,
          right: { value, why: rest ? `By then the ship is ${lights(far)} away. Its "now" line drops by ${v} × ${num(far)} = ${num(v * far)} years on the way back, and the thinking uses up ${rest} of that.` : `The answer travels along the ship's "now" line. Over the ${D} light-years back to the Earth, that line drops by ${v} × ${D} = ${years(value)}.` },
          wrong: [
            { value: (v * far) / S(v) - rest, why: "You divided by the root. But we're asking about years on our own map, and there the ship's \"now\" line rises by just v for each light-year.", mistake: "one-part-only", work: [`${num(v * far, 4)} / ${num(S(v), 4)} = ${num((v * far) / S(v), 4)}`, ...(rest ? [`${num((v * far) / S(v), 4)} − ${rest} = ${num((v * far) / S(v) - rest)}`] : [])] },
            ...(rest ? [{ value: v * far + rest, why: "The thinking takes time going forward, so you have to subtract it.", mistake: "wrong-way", work: [`${num(v * far)} + ${rest} = ${num(v * far + rest)}`] }] : []),
            { value: D, why: "That's how long light would take. This telephone is faster than light, and that's where the trouble starts.", mistake: "light-needs-time", work: [`${D} light-years, ${D} years`] },
            { value: D / v, why: "The ship's \"now\" line rises by v for each light-year, not by 1/v. The 1/v belongs to the ship's path.", mistake: "axes-swapped", work: [`${D} / ${v} = ${num(D / v)}`] },
          ],
          typed: { unit: "years", hint: "The call travels along the Earth's level \"now\" line. Which line does the answer travel along?" },
          solution: [
            `The call travels along the horizontal line of the Earth's "now", so it reaches ${b} at place ${D} and time 0.`,
            ...(rest ? [`The answer leaves at our time ${rest}. By then the ship has moved ${v} × ${rest} farther, to place ${num(far)}.`] : []),
            `The answer takes no time by the ship's clocks. So on our map it travels along the ship's "now" line, which rises by ${v} for each light-year ahead.`,
            `The Earth is ${num(far)} light-years in the other direction, so on the way there the line drops by ${v} × ${num(far)} = ${years(v * far, 4)}.`,
            `It arrives at time ${rest ? `${rest} − ${num(v * far, 4)} = ` : ""}−${num(value)}, which is ${years(value)} before the call.`,
          ],
          sense: "You could hear the answer and then decide not to call. That makes no sense, and it's a strong reason to think there can't be a telephone like that.",
          proof: () => { const at = byRadar(v, far, rest); return -solve((t) => byRadar(v, 0, t).T - at.T, -100, 100); },
        };
      }
      const u = r.pick([1.25, 1.5, 2, 2.5, 4, 5, 8, 10]), x = r.pick([3, 6, 10, 12, 20]), who = r.pick(PEOPLE);
      return {
        question: `${who} claims to have a signal that travels at ${num(u)} times the speed of light, and sends it to a station ${lights(x)} away. For a fast enough ship flying the same way, it would arrive before it was sent. What speed does the ship have to exceed, as a fraction of light speed?`,
        right: { value: 1 / u, why: `The signal takes ${x} / ${num(u)} = ${years(x / u)}. The order reverses when v x is more than that, so for v above ${num(x / u)} / ${x} = ${num(1 / u)}.` },
        wrong: [
          { value: u, why: "No ship can fly that fast, and it doesn't have to. Its \"now\" line only has to tilt enough. Your number is upside down.", mistake: "upside-down", work: [`v = ${num(u)}`] },
          { value: 0.999, why: "That's fast enough, but t − v x is already negative at a much lower speed.", mistake: "one-part-only", work: ["Nearly light speed, to be safe: 0.999"] },
          { value: 1 - 1 / u, why: "You subtracted from light speed. Put the arrival into t − v x and see when that's zero.", mistake: "wrong-way", work: [`1 − ${num(1 / u)} = ${num(1 - 1 / u)}`] },
          { value: Math.sqrt(1 - 1 / (u * u)), why: "That's the root √(1 − v²) for the right ship. The question asks for its speed.", mistake: "stopped-early", work: [`√(1 − ${num(1 / u)}²) = ${num(Math.sqrt(1 - 1 / (u * u)))}`] },
        ],
        typed: { unit: "of light speed", hint: "When does the signal arrive by our clocks? For what v is t − v x exactly zero?" },
        solution: [`The signal leaves from place 0 at time 0. By our clocks it arrives at x = ${x} after t = ${x} / ${num(u)} = ${years(x / u)}.`, "For the ship it arrives at T = (t − v x)/√(1 − v²). That's before it was sent when t − v x is negative.", `So v has to be larger than t/x = ${num(x / u)} / ${x} = ${num(1 / u)}.`, `The ${x} light-years cancel, so it's 1/${num(u)} for any distance.`],
        sense: "There's a ship like that for every signal faster than light. For light itself the limit would be 1, and no ship can reach that.",
        proof: () => solve((v) => byRadar(v, x, x / u).T, 0, 0.9999),
      };
    },
  },
  {
    id: "same-for-all", name: "What everyone agrees on", concept: true,
    spot: "Two people who move differently compare their measurements. Is one of them wrong? Which numbers have to be the same for both, and which don't?",
    teach: [
      "Two friends each draw a map of the same town on squared paper. One lines up the paper with the main street, the other with the river. On one map the church is 3 to the right and 4 up from the station, and on the other it's 5 to the right and 0 up. Neither map is wrong. And if both friends work out how far it is from the station to the church, both get 5.",
      "So there are two kinds of numbers. Some depend on the town and on how you turned the paper, like how far right and how far up. Others, like distances, depend only on the town, and those are the ones everyone has to agree on.",
      "In space-time, \"how long\" and \"how far\" are the first kind, and so are energy and momentum. They depend on whose map you use. The second kind includes t² − x², the time shown by a clock that was carried along, the mass √(E² − p²), the speed of light, and whether one event could have caused another.",
      "Here's how to tell them apart. If it's about one thing at one place, like the hands of a clock as it passes by, everyone has to agree. If it compares something here with something far away, it depends on somebody's \"now\", so people may disagree.",
    ],
    see: {
      demo: { plot: "turnaxes" },
      guess: "An arrow goes 4 m east and 3 m north. You turn the squared paper under it, but not the arrow. Which of the three lines on the graph will stay flat? Guess, then change the angle.",
      saw: "The two numbers go up and down as you turn, and at about 37° the second one is even zero. But the length stays at 5 m for every angle. In space-time the interval plays that role, only with a minus sign in it.",
    },
    plan: [
      "Say exactly what was measured, and who measured it.",
      "If it compares two places or two times, it can differ from person to person.",
      "If it's about one clock, one meeting, one mass or the speed of light, everyone agrees.",
      "To check two sets of numbers against each other, compare t² − x², or E² − p².",
    ],
    say: {
      ask: "If everyone measures different times and distances, why isn't relativity just a big mess?",
      points: ["One exact rule takes you from one person's numbers to another's", "The interval is the same for everyone", "So are masses, the speed of light, and what a carried clock shows", "The order of cause and effect is the same, too"],
      model: "Because the numbers don't differ at random. There's one rule, and with it I can work out from my numbers exactly what you'll find. And some things come out the same for both of us: the interval, the mass of a particle, the speed of light, what a clock shows when it's brought back, and that a cause comes before its effect. It's like two photos of the same house. The photos are different, but the house isn't.",
    },
    step: "What everyone agrees on",
    make: fromCases({
      1: [
        (r) => {
          const [a, b] = r.some(PEOPLE, 2), [thing, one, two] = r.pick([["stick on the floor", "30 cm to the right and 40 cm back", "50 cm to the right and not back at all"], ["crack in a parking lot", "3 m to the right and 4 m back", "5 m to the right and not back at all"], ["path across a field", "60 m to the right and 80 m ahead", "100 m straight ahead and not to the side at all"]] as const);
          return {
            question: `${a} and ${b} are standing in different places, looking at the same straight ${thing}. ${a} says it goes ${one}. ${b} says it goes ${two}. What's going on?`,
            right: ["Both are right, because the length is the same", "The two numbers depend on where you stand, but for both people the squares add up to the same total."],
            wrong: [["One of them must have measured badly", "Try it. Square each person's two numbers and add them. You get the same result, so both measured well.", "one-must-be-wrong"], ["It's really longer for one of them than for the other", "Their numbers are different, but the length you get from them is the same.", "nothing-agreed"]],
            solution: ["Each of them has two numbers, and those depend on where they're standing.", "Square each person's numbers, add them, and take the root. You get the same length both times.", "So the two views fit together. Space and time work the same way, except that there you subtract the squares."],
            sense: "Walk around a table and watch its width and depth trade places. The table itself doesn't change.",
            because: "Put a tape measure along the line itself. It shows one length, no matter who reads it.",
          };
        },
        (r) => {
          const [story, rest] = r.pick([
            ["A crew flies steadily to a star and reports: \"It took us 3 years.\" By clocks on the Earth it took 5", "the people on the Earth"],
            ["For the people on a space station, two lamps flash together. The crew of a passing ship finds that one of them flashed two years before the other", "the people on the station"],
            ["Physicists on the ground find that a muon came 10 km down through the air in 33.5 millionths of a second. If the muon could talk, it would say: \"It was only 1 km, and it took 3.35 millionths of a second\"", "the physicists"],
          ] as const);
          return {
            question: `${story}. Who is right?`,
            right: ["Both, because time depends on who measures it", "So does distance, and the mixing rule takes you from one side's numbers to the other's."],
            wrong: [[`Only ${rest}, because they're at rest`, "At rest compared with what? No experiment on board can detect steady motion, so nobody has the better view.", "one-must-be-wrong"], ["Nobody can say anything for sure about it", "We can say a lot for sure. Both find the same interval, and each can work out the other's numbers.", "nothing-agreed"]],
            solution: ["The time and the distance between two events don't depend on the events alone.", "They also depend on how the person measuring them is moving.", "One rule takes you from one set of numbers to the other, and t² − x² is the same in both."],
            sense: "If you see a car from the front and I see it from the side, we don't argue about how wide it looks, either.",
            because: "If one view were better, some experiment on board would have to show who's really moving, and none does.",
          };
        },
        (r) => {
          const v = r.pick(["0.3", "0.5", "0.8", "0.99"]), light = r.pick(["a flash from a lighthouse", "the light of a star", "a radio signal from the Earth"]);
          return {
            question: `A crew flies toward ${light} at ${v} of light speed and measures how fast it passes them. What do they find?`,
            right: ["Light speed, exactly what we find on the Earth", "For light, t² − x² is zero, and then it's zero for everyone. So everyone finds 1 step across for each step up."],
            wrong: [[`Light speed plus ${v}, because they fly toward it`, "That's roughly how it works for a ball coming at you. But the speed of light doesn't add up that way, and experiments have confirmed it.", "slow-formula"], ["That depends on whose clocks you trust", "Their clocks and rulers do differ from ours, but in exactly the way that makes the speed of light come out the same.", "nothing-agreed"]],
            solution: ["Take two events: the light passes one mark, and then another. For us, the time between them is as big as the distance.", "So the interval between them is zero.", "Everyone finds the same interval. So for the crew, too, the time is as big as the distance, and the speed is 1."],
            sense: "What does change for the crew is the color. The light looks bluer to them.",
            because: "Put w = 1 into the rule for adding speeds, (w + v)/(1 + w v), and you get 1 for every v.",
          };
        },
        (r) => {
          const [a, b] = r.some(PEOPLE, 2), t = r.pick(["3:00", "7:15", "noon"]);
          return {
            question: `${a}'s ship races past ${b}'s ship, so close that they almost touch. At that moment ${a}'s clock shows ${t}. What does ${b} see on ${a}'s clock through the window at that moment?`,
            right: [`${capital(t)} as well, because both see the same hands`, "It's one clock at one place and one moment, so what its hands show is a fact for everyone."],
            wrong: [["Less, because a moving clock runs slow", "Running slow means it counts less between two events. What it shows as it goes by is a single event, and everyone agrees on that.", "nothing-agreed"], [`Something else, and only one of them reads it right`, "There's nothing to disagree about, because both are looking at the same hands.", "one-must-be-wrong"]],
            solution: ["\"The clock shows " + t + "\" is an event, at one place and one moment.", "Different people give that event different numbers for where and when, but it's still the same event.", `So both read ${t}.`],
            sense: "You could take a photo of it, and the photo would show everyone the same thing.",
            because: `If ${b} read something else, an alarm set to ${t} would ring at the passing for one of them and not for the other.`,
          };
        },
      ],
      2: [
        (r) => {
          const [ti, x, T, X] = r.pick([[5, 4, 3.25, 1.25], [5, 3, 4, 0], [10, 6, 8, 0], [13, 5, 12, 0], [5, 1, 5.5, 2.5]] as const), [a, b] = r.some(PEOPLE, 2);
          return {
            question: `Between the same two events, ${a} measures ${ti} years and ${lights(x)}. ${b}, who is flying past, measures ${num(T)} years and ${lights(X)}. Can both be correct?`,
            right: [`Yes, because ${ti}² − ${x}² equals ${num(T)}² − ${num(X)}²`, `Both give ${num(ti * ti - x * x)}, and that's the number everyone agrees on.`],
            wrong: [[`No, because ${ti}² + ${x}² doesn't equal ${num(T)}² + ${num(X)}²`, "Adding the squares works on paper. In space-time you subtract them.", "like-on-paper", [`${ti}² + ${x}² = ${num(ti * ti + x * x)}`, `${num(T)}² + ${num(X)}² = ${num(T * T + X * X)}`]], ["No, two events have only one time between them", "\"How long\" depends on who's measuring, just as \"how wide\" does with a box.", "one-must-be-wrong"], ["There's no way to check, since everyone has their own numbers", "There is a way. The numbers can differ, but only so that the interval stays the same.", "nothing-agreed"]],
            solution: ["The test is the interval, time squared minus distance squared.", `${a}: ${ti * ti} − ${x * x} = ${num(ti * ti - x * x)}. ${b}: ${num(T * T)} − ${num(X * X)} = ${num(T * T - X * X)}.`, "They're equal, so both sets of numbers can describe the same two events."],
            sense: "If they weren't equal, at least one of the two would have made a mistake. The interval is a good way to catch one.",
            because: `A clock that was at both events shows √${num(ti * ti - x * x)} = ${num(Math.sqrt(ti * ti - x * x))} years. There's only one such reading, and both can work it out.`,
          };
        },
        (r) => {
          const [thing, E1, p1, E2, p2, m] = r.pick([["particle", 5, 3, 4, 0, 4], ["particle", 5, 4, 3, 0, 3], ["proton", 13, 12, 5, 0, 5], ["nucleus", 10, 6, 8, 0, 8]] as const), [a, b] = r.some(PEOPLE, 2);
          return {
            question: `${a} finds that a ${thing} has energy ${E1} and momentum ${p1}. ${b} flies along beside it and finds ${E2} and ${p2}, in the same units, with c = 1. What does each of them find for its mass?`,
            right: [`Both find ${m}`, `${E1}² − ${p1}² and ${E2}² − ${p2}² are both ${m * m}, and the root of that is ${m}.`],
            wrong: [[`${a} finds ${E1} and ${b} finds ${E2}`, "Those are the energies. To get the mass, you subtract the momentum squared from the energy squared and take the root.", "nothing-agreed", [`E = m, so ${E1} and ${E2}`]], [`Only ${b} can tell, because the ${thing} is at rest for ${b}`, `It's easier for ${b}, but ${a} gets the same mass from E² − p².`, "one-must-be-wrong"]],
            solution: ["Energy and momentum mix the way time and distance do, so each person has their own.", "What everyone agrees on is the time part squared minus the space part squared, which here is E² − p².", `${E1 * E1} − ${p1 * p1} = ${m * m} for ${a}, and ${E2 * E2} − ${p2 * p2} = ${m * m} for ${b}. The root is the mass, ${m}.`],
            sense: "If this weren't true, nobody could make a table of particle masses.",
            because: `For ${b} the ${thing} isn't moving, and something at rest has E = m. The way ${a} moves can't change what the ${thing} is.`,
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), v = r.pick(["0.5", "0.6", "0.8"]), city = r.pick(["a town on Mars", "a station near Saturn", "a base on a moon of Jupiter"]);
          return {
            question: `${who} races past the Earth at ${v} of light speed, right next to you, and you both wonder: "What's happening right now in ${city}?" Do you mean the same moment there?`,
            right: ["No, each of you has a different \"now\" at places far away", "\"Now\" at a distance is a line on the map, and for someone who's moving, that line is tilted."],
            wrong: [["Yes, because now is now for everyone", "That's true at the place where you meet. Far away, it depends on who sets the clocks.", "one-time-for-all"], [`Yes, but ${who} sees it later because light needs time`, "When you see it is a separate question. Even after you both allow for the time light takes, the two moments are different.", "light-needs-time"]],
            solution: ["You meet at one place, and there you agree on the moment.", "Far away, \"now\" means the same t for you, but the same T for the ship. Since T = (t − v x)/√(1 − v²), those are different lines on the map.", "The farther away you look, the more they differ. And neither of you can know yet what's happening there."],
            sense: "For someone in a car, the difference on Mars is only about a tenth of a millisecond, which is why nobody notices.",
            because: "Suppose you set two distant clocks with a flash from the middle. Someone flying past sees one of the clocks run toward the flash, so they'd say you set them wrong.",
          };
        },
        (r) => {
          const a = r.pick(PEOPLE), [cause, effect] = r.pick([["a stone is thrown", "a window breaks"], ["a switch is pressed", "a lamp goes on across the street"], ["a letter is mailed", "it is read in another town"], ["a match is lit", "a fuse burns down and a rocket starts"]] as const);
          return {
            question: `On the Earth ${cause}, and because of that, ${effect}. ${a} says: "Times depend on who's looking, so for some fast ship the second must come first." Is that right?`,
            right: ["No, the order of these two is the same for everyone", "Something no faster than light went from one to the other. So there's more time than distance between them, and no ship can reverse that."],
            wrong: [["Yes, for a ship that is close enough to light speed", "Even then the ship is slower than light, so v x stays smaller than t, and T stays positive.", "nothing-agreed"], ["No, because time runs the same for everyone", "It doesn't. How long it took is different for different ships. It's only the order that stays the same.", "one-time-for-all"]],
            solution: ["For the order to reverse, T = (t − v x)/√(1 − v²) would have to be negative.", "But something got from the cause to the effect no faster than light, so x is no more than t.", "And v is less than 1, so v x is smaller than t. That makes T positive for every ship."],
            sense: "The time between them does change. Anyone who wasn't at both events finds more time than a clock that traveled steadily from one to the other.",
            because: "Whatever went from the cause to the effect could have carried a clock. It counted forward on the way, and everyone agrees on what it showed at each end.",
          };
        },
        (r) => {
          const n = r.pick([2, 3, 5]), who = r.pick(PEOPLE);
          return {
            question: `${who} takes a stopwatch along on a fast trip, and at the end it shows ${n} hours. Which of these do all observers agree on, however they move?`,
            right: [`That the stopwatch counted ${n} hours`, "That's what one clock shows at one place, so everyone who looks reads the same."],
            wrong: [["That the trip lasted " + n + " hours", "For someone at rest on the Earth it took longer. The stopwatch only tells you its own time.", "one-time-for-all"], ["Nothing at all, since time is relative", "They all agree on what this watch shows. That's why the time on a carried clock is so useful.", "nothing-agreed"]],
            solution: ["For each statement, ask whether it compares two places.", "To say how long the trip lasted, other people have to compare a clock at the start with one at the end, and different people set those differently.", `But the watch itself was at both ends. It shows ${n} hours, and √(t² − x²) gives the same from anyone's numbers.`],
            sense: "Physicists call this the watch's proper time, meaning its own time.",
            because: `Suppose the watch switches off a machine after ${n} hours. At the end of the trip the machine is off, and nobody can disagree about that.`,
          };
        },
      ],
      3: [
        (r) => {
          const L = r.pick([100, 200, 300]), who = r.pick(PEOPLE);
          return {
            question: `A ship ${L} m long flies past a platform of the same length, so fast that for the people on the platform it's only ${L * 0.6} m long. "It fits with room to spare," they say. ${who} says from on board: "For us the platform is short, and we stick out at both ends." Who is right?`,
            right: ["Both, because they mean different things by \"at the same time\"", "To fit means that both ends are inside at the same moment, and \"the same moment\" is a different line on the map for each side."],
            wrong: [["The people on the platform, because it's the ship that moves", "For the crew it's the platform that moves, and no experiment can tell which one is really at rest.", "one-must-be-wrong"], ["Nobody, because length has lost its meaning", "Each length is exact. You just have to say who's measuring, and use both ends at the same moment for that person.", "nothing-agreed"], ["Only one of them, because the ends are either inside or not", "Everyone agrees that each end is inside at some moments. Whether both are inside at the same moment depends on who's looking.", "one-time-for-all"]],
            solution: ["To measure the length of something that's moving, you have to mark both ends at the same moment.", "\"The same moment\" at two places is a different line on the map for the platform and for the crew.", "Both sides see the same events: the nose passes the far edge, and the tail passes the near edge. Only the order is different.", "Those two events are too far apart for light to get from one to the other, so their order can depend on who's looking."],
            sense: "Suppose you try to trap the ship by slamming two doors at the same moment. For the crew the doors don't slam together, so there's no contradiction.",
            because: "The mixing rule takes you from the platform's numbers to the crew's and back again, and it's the same events every time.",
          };
        },
        (r) => {
          const [a, b] = r.some(PEOPLE, 2), v = r.pick(["0.6", "0.8"]);
          return {
            question: `${a} and ${b} glide past each other at ${v} of light speed. ${a} finds that ${b}'s clock runs slow, and ${b} finds that ${a}'s clock runs slow. How can both be true?`,
            right: ["They compare different events, each using their own \"now\" far away", "To time a passing clock you need two clocks of your own, and the other person would say you didn't set those two the same."],
            wrong: [["They can't. One of the two clocks must really be the slow one", "If one were, that would show who's really at rest. But nothing makes one of them different from the other.", "one-must-be-wrong"], ["It only looks that way, because the light arrives later and later", "Both have already allowed for the time light takes, and the clock is still slow after that.", "light-needs-time"]],
            solution: [`${a} reads ${b}'s clock as they pass, and again when it's far away, where ${a} has a second clock waiting to compare it with.`, `For ${a} that second clock is set right. For ${b} it isn't, because \"now\" at a distance is a different line.`, "So each of them compares different events, and each finds that the other's clock is slow.", "There's no contradiction in that. To settle who's younger they'd have to meet again, and then one of them has to turn around."],
            sense: "When two people walk away from each other, each sees the other get smaller, and nobody asks who's really shrinking.",
            because: "The mixing rule gives you both. Put in x = 0 for one clock and X = 0 for the other, and you get the same root each time.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE);
          const [claim, right, why] = r.pick([
            ["the energy of a flying stone", "No, if you fly along with it, it has only its rest energy", "Energy is one part of a pair. How big it is depends on who's looking, like the width of a box."],
            ["the color of a lamp", "No, if you fly toward it, the lamp looks bluer", "The color depends on the energy of its photons, and that mixes with their momentum."],
            ["the distance to a star", "No, if you fly there fast, it's shorter", "To measure a distance you need both ends at the same moment, and \"the same moment\" depends on who's looking."],
          ] as const);
          return {
            question: `${who} makes a list of things all travelers have to agree on: the mass of a proton, the speed of light, ${claim}, and what a watch shows at the end of a trip. Is the list right?`,
            right: [right, why],
            wrong: [["Yes, all of these are facts about the thing itself", `Three of them are fine. But ${claim} also depends on who's looking.`, "one-must-be-wrong"], ["No, because a proton's mass gets bigger when you fly past it", "What gets bigger is its energy. By mass we mean √(E² − p²), and that's the same for everyone.", "nothing-agreed"], ["No, because what the watch shows depends on who looks", "It's one watch at one place, so everyone sees the same hands.", "nothing-agreed"]],
            solution: ["Go through the list. The mass is √(E² − p²), which is the same for everyone. So is the speed of light. And the watch is one clock at one place, so everyone reads the same.", `That leaves ${claim}. It's one part of a pair, and for someone who's moving, the other part gets mixed in.`, `So that's the one thing on the list that's wrong.`],
            sense: "Here's a good sign that everyone agrees on something: either it's made of squares with a minus sign between them, or it happens at one single place.",
            because: "You only need one traveler who gets a different number, and here you can find one by flying along with the thing or toward it.",
          };
        },
        (r) => {
          const what = r.pick(["Walk a quarter of the way around a box, and all of its width becomes depth", "Give a ladder that lies across the room a quarter turn, and all of its width becomes depth"]);
          return {
            question: `${what}. Can a change of speed do the same with space-time, and turn all of the time between two events into distance?`,
            right: ["No, the lines on the map close in but never pass the light line", "They close like scissors, because of the minus sign. If there's more time than distance for one person, there's more time than distance for everyone."],
            wrong: [["Yes, near the speed of light all of the time becomes distance", "Near light speed both get very large, but the time always stays the larger one, because t² − x² can't change.", "like-on-paper"], ["No, because space and time have nothing to do with each other", "They do mix. Some of the distance goes into the time, as v x, and some of the time into the distance, as v t. They just can't trade places completely.", "one-time-for-all"]],
            solution: ["When you turn something, x² + y² stays the same. So x can become 0, and then it's all depth.", "For events, t² − x² stays the same. If it's positive for one person, it's positive for everyone.", "So if t is bigger than x for you, it's bigger for everyone, and no change of speed can turn it all into distance."],
            sense: "That's why you can turn your head and look down a street, but you can't turn and look along time.",
            because: "If it could be done, you could make an effect happen at the same moment as its cause, or even before it.",
          };
        },
        (r) => {
          const [t, x] = r.pick([[3, 5], [4, 5], [6, 10], [5, 13]] as const), a = r.pick(PEOPLE);
          return {
            question: `Two events are ${t} years and ${x} light-years apart for us. ${a} asks what all travelers agree on about these two. What is the best answer?`,
            right: [`That √(${x}² − ${t}²) is their distance in space-time`, `Everyone finds x² − t² = ${x * x - t * t}. Its root is ${num(Math.sqrt(x * x - t * t))} light-years, which is the distance for a ship that finds the two happening together.`],
            wrong: [["That the first one came first", "Here there's more distance than time, and then the order depends on who's looking.", "one-time-for-all"], [`That √(${t}² + ${x}²) is their distance in space-time`, "That sum is different for different travelers. It's the difference of the squares that stays the same.", "like-on-paper", [`√(${t * t} + ${x * x}) = ${num(Math.hypot(t, x))}`]], ["Nothing, because they're too far apart", "They can't affect each other, but there's still an interval between them, and it's the same for everyone.", "nothing-agreed"]],
            solution: [`The interval is ${t}² − ${x}² = ${num(t * t - x * x)}. It's negative, so light couldn't get from one to the other.`, "So people can disagree about the order. For some the first one comes first, for others the second, and for one ship they happen together.", `For that ship T = 0, so X² = ${x * x - t * t}. Anyone can work out that distance of ${num(Math.sqrt(x * x - t * t))} light-years from their own numbers.`],
            sense: "Two events like that are like the two ends of a ruler. For the right traveler, there's only space between them.",
            because: "Anyone can ask what a ship would measure if both events happened at the same moment for it, and there's only one answer.",
          };
        },
      ],
    }),
  },
  {
    id: "energy-and-momentum", name: "Energy and momentum as a pair",
    spot: "You know the energy and the momentum of a particle, and you want its mass, its speed, or what the crew of a passing ship measures.",
    teach: [
      "Follow a clock on a trip and write down two numbers for each year it counts: how many of our years go by, and how many light-years it covers. At 0.6 of light speed that's 1.25 years and 0.75 light-years for each year of its own. Those two numbers tell you everything about its motion. Now multiply both by the mass of the clock. The first one becomes its energy, and the second becomes its momentum.",
      "That's why the two belong together, the way time and distance do. The crew of a passing ship measures a different time and distance for the same trip, so it finds a different energy and momentum, too. The mixing rule is exactly the same, with E in place of t and p in place of x.",
      "And just as t² − x² was the same for everyone, so is E² − p². For 1.25 and 0.75 you get 1.5625 − 0.5625 = 1, and once you include the mass, that becomes m². So the mass does for this pair what the interval does for time and distance. It's the part that doesn't depend on how anyone is moving.",
      "You can get the speed from them, too. It's p divided by E, just as a speed is distance divided by time.",
    ],
    see: {
      demo: { plot: "massshell" },
      guess: "Set the mass to 2 and move the momentum from 0.5 to 5. Which of these stays the same the whole time: E − p, E + p, or E² − p²? Guess, then work it out at two places.",
      saw: "At p = 1.5 the energy is 2.50, and at p = 5 it's 5.39. So E − p drops from 1.0 to 0.39. But 2.50² − 1.5² = 4 and 5.39² − 5² = 4, up to rounding. That's the mass squared, and it's the same all along the curve.",
    },
    plan: [
      "Write down E and p, both with c = 1, and give p its sign.",
      "The mass is √(E² − p²), and the speed is p/E.",
      "For a crew at speed v, use new E = (E − v p)/√(1 − v²) and new p = (p − v E)/√(1 − v²).",
      "Check that new E² − new p² gives the same mass.",
    ],
    say: {
      ask: "Why should energy and momentum mix, when they seem like two completely different things?",
      points: ["Energy is built from the time of a short trip, momentum from its distance", "You divide both by the object's own time and multiply by its mass", "Everyone agrees on those two numbers", "So E and p change from person to person just as t and x do"],
      model: "Because they're built from things that mix. Follow an object on a short trip. Take the time the trip takes for us, divide it by the time on the object's own clock, and multiply by its mass, and you have the energy. Do the same with the distance and you have the momentum. Everyone agrees on the mass and on the object's own time. So energy and momentum have to change from one observer to the next exactly the way time and distance do.",
    },
    step: "Mass is what they agree on",
    before: { lesson: "relativistic-energy", what: "the formulas for energy and momentum, and E² = (p c)² + (m c²)²" },
    make: (r, level): Made | null => {
      /** Mass from many small pushes: the energy grows by v times the momentum, until p is reached. */
      const built = (m: number, p: number) => { let E = m; const n = 4000, d = p / n; for (let i = 0; i < n; i++) { const q = (i + 0.5) * d; E += Math.cos(Math.atan2(m, q)) * d; } return E; };
      const thing = r.pick(["particle", "nucleus", "piece from a collision", "grain of dust"]), unit = "in those units";
      if (level === 1) {
        const [p0, m0, E0] = r.pick(sides), k = r.pick([1, 1, 2, 3, 0.5, 0.1]), p = p0 * k, m = m0 * k, E = E0 * k, kind = r.int(0, 2);
        if (kind === 0) return {
          question: `${capital(an(thing))} has energy ${num(E)} and momentum ${num(p)}, in the same units, with c = 1. What is its mass?`,
          right: { value: m, why: `m² = ${num(E)}² − ${num(p)}² = ${num(m * m, 5)}, and the root is ${num(m)}.` },
          wrong: [
            { value: Math.hypot(E, p), why: "You added the squares, as you would on paper. For energy and momentum you subtract them, just as for time and distance.", mistake: "like-on-paper", work: [`√(${num(E)}² + ${num(p)}²) = ${num(Math.hypot(E, p))}`] },
            { value: E - p, why: "You subtracted, but you left out the squares and the root.", mistake: "power-left-out", work: [`${num(E)} − ${num(p)} = ${num(E - p)}`] },
            { value: m * m, why: "That's m². You still have to take the root.", mistake: "stopped-early", work: [`${num(E)}² − ${num(p)}² = ${num(m * m, 5)}`] },
            { value: E, why: "E = m works only for something at rest, and this is moving.", mistake: "slow-formula", work: [`m = E = ${num(E)}`] },
          ],
          typed: { unit, hint: "Which number made from E and p does everyone agree on?" },
          solution: [`The mass is to energy and momentum what the interval is to time and distance: m² = E² − p².`, `${num(E * E, 5)} − ${num(p * p, 5)} = ${num(m * m, 5)}, and the root is ${num(m)}.`],
          sense: `For someone flying along beside it, it has energy ${num(m)} and no momentum.`,
          proof: () => solve((q) => built(q, p) - E, 0, E),
        };
        if (kind === 1) return {
          question: `${capital(an(thing))} has energy ${num(E)} and momentum ${num(p)}, in the same units, with c = 1. How fast is it moving, as a fraction of light speed?`,
          right: { value: p / E, why: `Momentum divided by energy is like distance divided by time: ${num(p)} / ${num(E)} = ${num(p / E)}.` },
          wrong: [
            { value: E / p, why: "The fraction is upside down. This would be faster than light.", mistake: "upside-down", work: [`${num(E)} / ${num(p)} = ${num(E / p)}`] },
            { value: p / m, why: `You divided by the mass, as if p were just m v. That's the rule for slow things.`, mistake: "slow-formula", work: [`m = √(${num(E)}² − ${num(p)}²) = ${num(m)}`, `${num(p)} / ${num(m)} = ${num(p / m)}`] },
            { value: m / E, why: "That's the root √(1 − v²), not the speed.", mistake: "stopped-early", work: [`${num(m)} / ${num(E)} = ${num(m / E)}`] },
          ],
          typed: { unit: "of light speed", hint: "E is the time part and p is the distance part. How do you get a speed from a distance and a time?" },
          solution: ["E goes with time and p goes with distance. So p/E is like distance divided by time, and that's the speed.", `${num(p)} / ${num(E)} = ${num(p / E)} of light speed.`],
          sense: `Its mass is √(${num(E)}² − ${num(p)}²) = ${num(m)}. If it had no mass, E and p would be equal and its speed would be 1.`,
          // Fly along until the thing has no momentum left.
          proof: () => solve((v) => -mix(v, p, E).X, 0, 0.99999),
        };
        return {
          question: `${capital(an(thing))} has mass ${num(m)} and momentum ${num(p)}, in the same units, with c = 1. What is its energy?`,
          right: { value: E, why: `E² = ${num(m)}² + ${num(p)}² = ${num(E * E, 5)}, and the root is ${num(E)}.` },
          wrong: [
            { value: m + p, why: "You added the numbers themselves. It's their squares that add up.", mistake: "power-left-out", work: [`${num(m)} + ${num(p)} = ${num(m + p)}`] },
            { value: m, why: "That's its energy at rest. It's moving, so it has more.", mistake: "slow-formula", work: [`E = m = ${num(m)}`] },
            { value: E * E, why: "That's E². You still have to take the root.", mistake: "stopped-early", work: [`${num(m)}² + ${num(p)}² = ${num(E * E, 5)}`] },
            { value: m + (p * p) / (2 * m), why: "You added the everyday energy of motion, p²/2m, to the mass. For something this fast, that's too much.", mistake: "slow-formula", work: [`${num(m)} + ${num(p)}² / (2 × ${num(m)}) = ${num(m + (p * p) / (2 * m))}`] },
          ],
          typed: { unit, hint: "E² − p² = m². Which of the three are you looking for?" },
          solution: [`E² − p² = m², so E² = m² + p².`, `${num(m * m, 5)} + ${num(p * p, 5)} = ${num(E * E, 5)}, and the root is ${num(E)}.`],
          sense: "Here a plus sign is right, because we only moved p² to the other side.",
          proof: () => built(m, p),
        };
      }
      const [p0, m0, E0] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17]] as const);
      if (level === 2) {
        const v = r.pick([0.6, 0.6, 0.8, 0.8, 0.28, 0.5]), s = S(v), against = r.chance(0.4), p = against ? -p0 : p0, { X: np, T: nE } = mix(v, p, E0), energy = r.chance(0.55), value = energy ? nE : np, top = energy ? E0 - v * p : p - v * E0;
        if (Math.abs(top) < 0.2) return null;
        return {
          question: `${capital(an(thing))} has energy ${E0}, and its momentum is ${p0} ${against ? "to the left" : "to the right"}, in the same units, with c = 1. A ship flies to the right at ${v} of light speed. What ${energy ? "energy" : "momentum"} does its crew find?${energy ? "" : " To the right is plus."}`,
          right: { value, why: energy ? `new E = (${E0} − ${v} × ${br(p)})/${num(s, 4)} = ${num(top)} / ${num(s, 4)} = ${num(nE)}.` : `new p = (${num(p)} − ${v} × ${E0})/${num(s, 4)} = ${num(top)} / ${num(s, 4)} = ${num(np)}.` },
          wrong: [
            { value: energy ? (E0 + v * p) / s : (p + v * E0) / s, why: against && energy ? `It's coming toward the ship, so its momentum is −${p0}. The two minus signs make a plus, and the energy gets bigger.` : "The sign in the middle is wrong. The rule has a minus there.", mistake: "wrong-way", work: [energy ? `(${E0} ${plus(v * p)}) / ${num(s, 4)} = ${num((E0 + v * p) / s)}` : `(${num(p)} + ${num(v * E0)}) / ${num(s, 4)} = ${num((p + v * E0) / s)}`] },
            { value: energy ? E0 / s : p / s, why: `You used only the stretching. You also have to mix in the ${energy ? "momentum" : "energy"}.`, mistake: "one-part-only", work: [`${energy ? E0 : num(p)} / ${num(s, 4)} = ${num(energy ? E0 / s : p / s)}`] },
            { value: top, why: "The mixing is right, but you still have to divide by the root.", mistake: "stopped-early", work: [energy ? `${E0} − ${v} × ${br(p)} = ${num(top)}` : `${num(p)} − ${v} × ${E0} = ${num(top)}`] },
            { value: energy ? E0 : p, why: `That's what you find. For the crew it moves ${against ? "faster" : "at a different speed"}, so they find a different ${energy ? "energy" : "momentum"}.`, mistake: "one-must-be-wrong", work: [`${energy ? E0 : num(p)} for everyone`] },
          ],
          typed: { unit, hint: energy ? "new E = (E − v p)/√(1 − v²), like the rule for time. Watch the sign of p." : "new p = (p − v E)/√(1 − v²), like the rule for place. Watch the sign of p." },
          solution: [`Energy mixes like time, and momentum mixes like distance. The ship's direction is plus, so p = ${num(p)}.`, `${rootLine(v)}.`, energy ? `new E = (E − v p)/√(1 − v²) = (${E0} − ${v} × ${br(p)}) / ${num(s, 4)} = ${num(top)} / ${num(s, 4)}.` : `new p = (p − v E)/√(1 − v²) = (${num(p)} − ${v} × ${E0}) / ${num(s, 4)} = ${num(top)} / ${num(s, 4)}.`, `That comes to ${num(value)}.`],
          sense: `Check the mass. For you, ${E0}² − ${p0}² = ${m0 * m0}. For the crew, ${num(nE, 5)}² − ${br(np, 5)}² = ${m0 * m0} too.`,
          // The crew must find the same mass at the speed that the rule for adding speeds gives.
          proof: () => { const u = p / E0, w = (u - v) / (1 - u * v), E = built(m0, (m0 * Math.abs(w)) / S(w)); return energy ? E : w * E; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [p1, m1, E1] = r.pick(sides), pp = r.pick([2, 4, 5, 6, 8, 9, 12, 15]), value = Math.hypot(m1, pp), paper = E1 * E1 + p1 * p1 - pp * pp;
        if (pp === p1 || E1 > 26) return null;
        return {
          question: `For you, ${an(thing)} has energy ${E1} and momentum ${p1}, with c = 1. The crew of a passing ship finds momentum ${pp} for it. You don't know how fast the ship is. What energy does the crew find?`,
          right: { value, why: `Both find the same mass: m² = ${E1}² − ${p1}² = ${m1 * m1}. So their energy is √(${m1 * m1} + ${pp * pp}) = ${num(value)}.` },
          wrong: [
            { value: E1 + pp - p1, why: "You kept E − p the same. It's E² − p² that stays the same.", mistake: "power-left-out", work: [`${E1} − ${p1} = ${E1 - p1}`, `${E1 - p1} + ${pp} = ${E1 + pp - p1}`] },
            { value: E1, why: "That's your energy. If the crew finds a different momentum, it finds a different energy, too.", mistake: "one-must-be-wrong", work: [`${E1} for both`] },
            ...(paper > 1 ? [{ value: Math.sqrt(paper), why: "You kept E² + p² the same, as you would on paper. It's the difference that stays the same.", mistake: "like-on-paper", work: [`${E1}² + ${p1}² = ${E1 * E1 + p1 * p1}`, `√(${E1 * E1 + p1 * p1} − ${pp * pp}) = ${num(Math.sqrt(paper))}`] }] : []),
            { value: m1, why: "That's the mass. It would be their energy only if the object were at rest for them.", mistake: "stopped-early", work: [`√(${E1}² − ${p1}²) = ${m1}`] },
          ],
          typed: { unit, hint: "What do you and the crew agree on, whatever the ship's speed is?" },
          solution: [`You and the crew agree on E² − p². For you it's ${E1 * E1} − ${p1 * p1} = ${m1 * m1}.`, `So for the crew, E² − ${pp}² has to be ${m1 * m1}, too.`, `That gives E² = ${m1 * m1} + ${pp * pp} = ${num(value * value)}, and E = ${num(value)}.`],
          sense: "You didn't need the speed of the ship at all. That's why numbers that everyone agrees on are so useful.",
          proof: () => { const v = solve((w) => -mix(w, p1, E1).X + pp, -0.99999, p1 / E1); return mix(v, p1, E1).T; },
        };
      }
      const [q1, a1, e1] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17]] as const), [q2, a2, e2] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10]] as const), meet = r.chance(0.6), P2 = meet ? -q2 : q2, dot = e1 * e2 - q1 * P2, value = dot / a1;
      if (a1 === a2 && q1 === q2 && !meet) return null;
      if (kind === 1) return {
        question: `Two particles are moving along the same line, with c = 1. The first has mass ${a1}, energy ${e1} and momentum ${q1} to the right. The second has energy ${e2} and momentum ${q2} to the ${meet ? "left" : "right"}. What energy does the second one have for somebody riding on the first?`,
        right: { value, why: `E₁E₂ − p₁p₂ is the same for everyone: ${e1} × ${e2} − ${q1} × ${br(P2)} = ${dot}. For the rider, the first one has energy ${a1} and no momentum, so the answer is ${dot} / ${a1} = ${num(value)}.` },
        wrong: [
          { value: (e1 * e2 + q1 * P2) / a1, why: "You have to subtract the space part, and keep track of its sign.", mistake: "wrong-way", work: [`${e1} × ${e2} + ${q1} × ${br(P2)} = ${e1 * e2 + q1 * P2}`, `${e1 * e2 + q1 * P2} / ${a1} = ${num((e1 * e2 + q1 * P2) / a1)}`] },
          { value: dot, why: `That's the product everyone agrees on. For the rider, it's ${a1} times the energy of the second one.`, mistake: "stopped-early", work: [`${e1} × ${e2} − ${q1} × ${br(P2)} = ${dot}`] },
          { value: e2, why: "That's its energy for you. The rider is moving, so the rider finds a different one.", mistake: "one-must-be-wrong", work: [`${e2} for everyone`] },
          { value: (e1 * e2) / a1, why: "You used only the stretching, E₁/m₁. You also have to mix in the momentum.", mistake: "one-part-only", work: [`${e1} × ${e2} / ${a1} = ${num((e1 * e2) / a1)}`] },
        ],
        typed: { unit, hint: "Everyone gets the same dot product, E₁E₂ − p₁p₂. What does it look like for the rider?" },
        solution: [
          `Two four-vectors have a dot product that everyone agrees on. Here it's E₁E₂ − p₁p₂.`,
          `For you it's ${e1} × ${e2} − ${q1} × ${br(P2)} = ${e1 * e2} ${plus(-q1 * P2)} = ${dot}.`,
          `For the rider the first particle is at rest, with energy ${a1} and momentum 0. So the product is just ${a1} times the energy the rider finds for the second one.`,
          `So that energy is ${dot} / ${a1} = ${num(value)}.`,
        ],
        sense: `The mixing rule gives the same. The rider moves at ${q1}/${e1}, the root is ${a1}/${e1}, and (${e2} − ${q1}/${e1} × ${br(P2)}) / (${a1}/${e1}) = ${num(value)}. ${meet ? "They're coming toward each other, so the energy is bigger." : ""}`.trim(),
        proof: () => { const u = q1 / e1, w = P2 / e2, rel = (w - u) / (1 - u * w); return built(a2, (a2 * Math.abs(rel)) / S(rel)); },
      };
      const g = r.pick([1.25, 1.5, 2, 2.5, 3, 4, 5]), m = r.pick([2, 4, 6, 10, 12, 20]), E = g * m, p = Math.sqrt(E * E - m * m), v = r.pick([0.5, 0.6, 0.8]), nE = (E + v * p) / S(v);
      return {
        question: `${capital(an(thing))} with mass ${m} and total energy ${num(E)} flies to the left, with c = 1. A ship flies to the right, straight toward it, at ${v} of light speed. What energy does the crew find for it?`,
        right: { value: nE, why: `Its momentum is √(${num(E)}² − ${m}²) = ${num(p, 4)}, to the left. So new E = (${num(E)} + ${v} × ${num(p, 4)})/${num(S(v), 4)} = ${num(nE)}.` },
        wrong: [
          { value: (E - v * p) / S(v), why: "That would be right if it flew the same way as the ship. But it's coming toward the ship, so its momentum is negative.", mistake: "wrong-way", work: [`(${num(E)} − ${num(v * p, 4)}) / ${num(S(v), 4)} = ${num((E - v * p) / S(v))}`] },
          { value: (E * (1 + v)) / S(v), why: "You used a momentum as big as the energy. That's true only for light.", mistake: "slow-formula", work: [`(${num(E)} + ${v} × ${num(E)}) / ${num(S(v), 4)} = ${num((E * (1 + v)) / S(v))}`] },
          { value: E / S(v), why: "You used only the stretching. You also have to mix in the momentum.", mistake: "one-part-only", work: [`${num(E)} / ${num(S(v), 4)} = ${num(E / S(v))}`] },
          { value: E + v * p, why: "The mixing is right, but you still have to divide by the root.", mistake: "stopped-early", work: [`${num(E)} + ${num(v * p, 4)} = ${num(E + v * p)}`] },
        ],
        typed: { unit, hint: "First get its momentum from E² − p² = m², and give it a sign. Then use the rule for the energy." },
        solution: [`First we need the momentum: p² = E² − m² = ${num(E * E)} − ${m * m} = ${num(p * p)}, so its size is ${num(p, 4)}.`, `It points to the left and the ship flies to the right, so p = −${num(p, 4)}.`, `new E = (E − v p)/√(1 − v²) = (${num(E)} + ${v} × ${num(p, 4)}) / ${num(S(v), 4)}.`, `That is ${num(E + v * p, 4)} / ${num(S(v), 4)} = ${num(nE)}.`],
        sense: "It has to be more than before, because the two are rushing toward each other.",
        proof: () => { const u = p / E, rel = (u + v) / (1 + u * v); return built(m, (m * rel) / S(rel)); },
      };
    },
  },
  {
    id: "photon", name: "Light seen by someone who moves",
    spot: "You or the lamp is moving, and you want the energy, the frequency, the wavelength or the color of the light.",
    teach: [
      "Stand in the sea and let the waves come in. If you wade out toward them, they hit you more often, and if you walk back to the beach, they hit you less often. The waves are the same, and it's your own motion that changes how often they reach you. Light works that way too, and its frequency is what we see as color.",
      "With light there's one more thing, because your clock and the lamp's clock don't run alike. Put both effects together, and you get the factor (1 + v)/√(1 − v²) when you and the lamp are getting closer. When you're moving apart, v has the other sign, so it's (1 − v)/√(1 − v²). That's just the first factor turned upside down.",
      "You can also get this from the rule for mixing energy and momentum. A photon has as much momentum as energy. If it's coming toward you, its momentum points against your motion, so v p adds to its energy. If you're flying away from it, v p gets subtracted.",
      "Energy and frequency go up and down together, because E = h f. The wavelength does the opposite, so twice the frequency means half the wavelength. The speed of the light doesn't change at all. It's still 1 for you.",
    ],
    see: {
      demo: { plot: "doppler" },
      guess: "Set the speed to 0.6 and read off the factor. Then guess what it is at −0.6, when the lamp is moving away. Is it −2, 0.5 or 0.4?",
      saw: "At 0.6 it's 2.00, and at −0.6 it's 0.50. So coming closer and moving apart give the same factor, one upside down compared to the other. And at 0.8 it's 3.00, the 3 we found for the sister on her way home.",
    },
    plan: [
      "Are you and the lamp getting closer or moving apart? Decide whether the energy has to go up or down.",
      "Work out the factor (1 + v)/√(1 − v²) for getting closer. For moving apart, turn it upside down.",
      "Multiply an energy or a frequency by it, but divide a wavelength by it.",
      "To get the speed from a factor k, use v = (k² − 1)/(k² + 1).",
    ],
    say: {
      ask: "If you fly toward a lamp, its light is bluer for you. Does that mean the light comes at you faster?",
      points: ["No, it still comes at the speed of light", "Its energy and its momentum are bigger for you", "More energy means a higher frequency, so a bluer color", "Energy and momentum grow by the same factor, so the speed stays 1"],
      model: "No, it comes at the same speed as before. If I ran toward a ball, it would come at me faster, but light can't do that. What changes is that each photon has more energy for me. More energy means a higher frequency, and that's a bluer color. Its momentum goes up by the same factor as its energy, and since the speed is momentum divided by energy, it stays the same.",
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
          question: `You fly ${how} ${lamp} at ${show(v)} of light speed, where √(1 − v²) = ${num(S(v), 4)}. By what factor is the frequency of its light multiplied for you?`,
          right: { value: f, why: closer ? `(1 + ${show(v)})/${num(S(v), 4)} = ${num(k)}.` : `You're moving away, so v has the other sign: (1 − ${show(v)})/${num(S(v), 4)} = ${num(f)}.` },
          wrong: [
            { value: 1 / f, why: closer ? "You're getting closer, so the crests hit you more often, and the factor has to be more than 1." : "You're moving away, so the crests hit you less often, and the factor has to be less than 1.", mistake: "wrong-way", work: [`(1 ${closer ? "−" : "+"} ${show(v)}) / ${num(S(v), 4)} = ${num(1 / f)}`] },
            { value: closer ? 1 + v : 1 - v, why: "That's the rule for sound. For light, your slow clock matters too, so you have to divide by the root.", mistake: "slow-formula", work: [`1 ${closer ? "+" : "−"} ${show(v)} = ${num(closer ? 1 + v : 1 - v)}`] },
            { value: 1 / S(v), why: `That takes care of the clocks, but you're also flying ${closer ? "into the crests" : "away from the crests"}.`, mistake: "one-part-only", work: [`1 / ${num(S(v), 4)} = ${num(1 / S(v))}`] },
          ],
          typed: { unit: "times", hint: closer ? "(1 + v)/√(1 − v²)." : "When you're getting closer, it's (1 + v)/√(1 − v²). What changes when you're moving away?" },
          solution: [`Two things matter: how often you run into the crests, and how your clock runs.`, `Together they give (1 ${closer ? "+" : "−"} v)/√(1 − v²) = ${num(closer ? 1 + v : 1 - v, 4)} / ${num(S(v), 4)} = ${num(f)}.`],
          sense: closer ? "It's more than 1, so the light is bluer, as it should be when you fly to meet it." : "It's less than 1, so the light is redder, as it should be when you leave it behind.",
          proof: () => counted(v, closer),
        };
        return {
          question: `${capital(lamp)} gives off ${light}, and each photon has ${num(E)} eV. You fly ${how} it at ${show(v)} of light speed, where √(1 − v²) = ${num(S(v), 4)}. How much energy does each photon have for you, in eV?`,
          right: { value: E * f, why: `The factor is (1 ${closer ? "+" : "−"} ${show(v)})/${num(S(v), 4)} = ${num(f)}, and ${num(E)} × ${num(f, 4)} = ${num(E * f)} eV.` },
          wrong: [
            { value: E / f, why: closer ? "You're flying to meet the photons, so each one has more energy for you, not less." : "You're flying away from the photons, so each one has less energy for you, not more.", mistake: "wrong-way", work: [`${num(E)} × ${num(1 / f, 4)} = ${num(E / f)} eV`] },
            { value: E * (closer ? 1 + v : 1 - v), why: "You didn't divide by the root. Without it, the rule works for sound but not for light.", mistake: "slow-formula", work: [`${num(E)} × ${num(closer ? 1 + v : 1 - v, 4)} = ${num(E * (closer ? 1 + v : 1 - v))} eV`] },
            { value: E / S(v), why: "You used only the stretching. You also have to mix in the photon's momentum.", mistake: "one-part-only", work: [`${num(E)} / ${num(S(v), 4)} = ${num(E / S(v))} eV`] },
            { value: E, why: "The speed of the light is the same for you, but its energy isn't.", mistake: "one-must-be-wrong", work: [`${num(E)} eV for everyone`] },
          ],
          typed: { unit: "eV", hint: `Should it be more or less than ${num(E)}? The factor is (1 + v)/√(1 − v²) for getting closer and (1 − v)/√(1 − v²) for moving away.` },
          solution: [`A photon has p = E. ${closer ? "In the mixing rule you're the ship, and it's coming toward you, so p = −E" : "In the mixing rule you're the ship, and it's flying the same way you are, so p = +E"}.`, `new E = (E − v p)/√(1 − v²) = E × (1 ${closer ? "+" : "−"} ${show(v)}) / ${num(S(v), 4)} = E × ${num(f, 4)}.`, `${num(E)} × ${num(f, 4)} = ${num(E * f)} eV.`],
          sense: `Visible light is between about 1.7 and 3.2 eV. ${E * f > 3.2 ? "So what reaches you is ultraviolet." : E * f < 1.7 ? "So what reaches you is infrared." : E > 3.2 ? "So you can see what reaches you, even though it left the lamp as ultraviolet." : "So you can still see it, but in a different color."}`,
          proof: () => E * counted(v, closer),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const lam = r.pick([400, 450, 500, 550, 600, 656, 700]), value = lam / f, color = (n: number) => (n < 380 ? "ultraviolet" : n > 750 ? "infrared" : n < 450 ? "violet" : n < 495 ? "blue" : n < 570 ? "green" : n < 590 ? "yellow" : n < 620 ? "orange" : "red");
          return {
            question: `A lamp shines at a wavelength of ${lam} nm, which is ${color(lam)}. You fly ${how} it at ${show(v)} of light speed. What wavelength reaches you, in nm?`,
            right: { value, why: `The frequency gets multiplied by ${num(f, 4)}, so the wavelength gets divided by it: ${lam} / ${num(f, 4)} = ${num(value)} nm.` },
            wrong: [
              { value: lam * f, why: "That's the factor for the frequency. The wavelength goes the other way, because more waves in a second means shorter waves.", mistake: "upside-down", work: [`${lam} × ${num(f, 4)} = ${num(lam * f)} nm`] },
              { value: lam / (closer ? 1 + v : 1 - v), why: "You left out the root. That rule works for sound but not for light.", mistake: "slow-formula", work: [`${lam} / ${num(closer ? 1 + v : 1 - v, 4)} = ${num(lam / (closer ? 1 + v : 1 - v))} nm`] },
              { value: lam, why: "The light has the same speed for you, but not the same frequency or wavelength.", mistake: "one-must-be-wrong", work: [`${lam} nm for everyone`] },
            ],
            typed: { unit: "nm", hint: "First find the factor for the frequency. Then ask yourself: if more waves arrive each second, are they longer or shorter?" },
            solution: [`You're ${closer ? "getting closer" : "moving away"}, so the frequency gets multiplied by (1 ${closer ? "+" : "−"} v)/√(1 − v²) = ${num(closer ? 1 + v : 1 - v, 4)} / ${num(S(v), 4)} = ${num(f, 4)}.`, "The light has the same speed for you, and speed is wavelength times frequency. So the wavelength has to be divided by that factor.", `${lam} / ${num(f, 4)} = ${num(value)} nm.`],
            sense: `The waves come out ${closer ? "shorter" : "longer"}, as they should. Light that was ${color(lam)} is now ${color(value)}.`,
            proof: () => lam / counted(v, closer),
          };
        }
        if (kind === 1) {
          const q = r.pick([1.1, 1.2, 1.25, 1.3, 1.5, 1.8, 2, 2.5, 3, 4]), w = (q * q - 1) / (q * q + 1), [who, sign] = r.pick([["The light of a far galaxy", "less"], ["The radio signal of a probe", "less"], ["The light of a cloud of gas", "more"], ["The signal of a ship", "more"]] as const);
          return {
            question: `${who} reaches us with ${num(q)} times the ${sign === "less" ? "wavelength" : "frequency"} it was sent with. If that's only because the source is moving, how fast is it moving ${sign === "less" ? "straight away from" : "straight toward"} us, as a fraction of light speed?`,
            right: { value: w, why: `(1 + v)/√(1 − v²) has to be ${num(q)}. Square that and you get (1 + v)/(1 − v) = ${num(q * q)}, so v = ${num(q * q - 1)} / ${num(q * q + 1)} = ${num(w)}.` },
            wrong: [
              { value: q - 1, why: `That's the rule for slow things, where v is just the fraction by which it changed.${q > 2 ? " Here it gives you something faster than light." : q === 2 ? " Here it gives you the speed of light itself." : ""}`, mistake: "slow-formula", work: [`${num(q)} − 1 = ${num(q - 1)}`] },
              { value: (q - 1) / (q + 1), why: "You left out the squares. The factor is a root, so you have to square it first.", mistake: "power-left-out", work: [`(${num(q)} − 1) / (${num(q)} + 1) = ${num((q - 1) / (q + 1))}`] },
              { value: 1 / q, why: "That's the factor upside down. It isn't a speed.", mistake: "stopped-early", work: [`1 / ${num(q)} = ${num(1 / q)}`] },
            ],
            typed: { unit: "of light speed", hint: "(1 + v)/√(1 − v²) is the root of (1 + v)/(1 − v). Square both sides and solve for v." },
            solution: [`${sign === "less" ? `When things move apart, the waves get longer by the factor (1 + v)/√(1 − v²), so that's ${num(q)}.` : `When things get closer, the frequency goes up by the factor (1 + v)/√(1 − v²), so that's ${num(q)}.`} Since 1 − v² = (1 − v)(1 + v), this becomes √((1 + v)/(1 − v)) = ${num(q)}.`, `Square both sides: (1 + v)/(1 − v) = ${num(q * q)}.`, `So 1 + v = ${num(q * q)} − ${num(q * q)} v, and ${num(q * q + 1)} v = ${num(q * q - 1)}.`, `v = ${num(q * q - 1)} / ${num(q * q + 1)} = ${num(w)} of light speed.`],
            sense: "No matter how big the factor is, the speed never comes out above 1.",
            proof: () => solve((u) => counted(u, true) - q, 0, 0.9999),
          };
        }
        const ff = r.pick([100, 200, 450, 900, 1500, 2400]);
        return {
          question: `By its own clock, a probe sends radio waves at ${num(ff)} MHz. It's flying ${closer ? "straight toward" : "straight away from"} the Earth at ${show(v)} of light speed. What frequency should a receiver on the Earth be tuned to, in MHz?`,
          right: { value: ff * f, why: `The factor is (1 ${closer ? "+" : "−"} ${show(v)})/${num(S(v), 4)} = ${num(f, 4)}, and ${num(ff)} × ${num(f, 4)} = ${num(ff * f)} MHz.` },
          wrong: [
            { value: ff / f, why: `It's ${closer ? "getting closer, so the frequency has to be higher" : "moving away, so the frequency has to be lower"}.`, mistake: "wrong-way", work: [`${num(ff)} / ${num(f, 4)} = ${num(ff / f)}`] },
            { value: ff * S(v), why: "That's only the probe's slow clock. Each crest also has a " + (closer ? "shorter" : "longer") + " way to go than the one before.", mistake: "one-part-only", work: [`${num(ff)} × ${num(S(v), 4)} = ${num(ff * S(v))}`] },
            { value: ff / (closer ? 1 - v : 1 + v), why: "You got the crests right, but you left out that the probe's clock runs slow for us.", mistake: "slow-formula", work: [`${num(ff)} / ${num(closer ? 1 - v : 1 + v, 4)} = ${num(ff / (closer ? 1 - v : 1 + v))}`] },
          ],
          typed: { unit: "MHz", hint: "It doesn't matter whether you say the probe is moving or the Earth is. All that counts is whether they're getting closer or moving apart." },
          solution: [`Only their motion relative to each other matters, so we can use the usual factor. They're ${closer ? "getting closer" : "moving apart"}.`, `(1 ${closer ? "+" : "−"} v)/√(1 − v²) = ${num(closer ? 1 + v : 1 - v, 4)} / ${num(S(v), 4)} = ${num(f, 4)}.`, `${num(ff)} × ${num(f, 4)} = ${num(ff * f)} MHz.`],
          sense: "Engineers do this for space probes all the time, and they use the shift to tell how fast a probe is moving.",
          // From the view of the Earth: crests leave the moving probe at the rate of its slow clock, each from another distance.
          proof: () => { const beat = 1 / (ff * S(v)), arrive = (n: number) => n * beat + (closer ? -1 : 1) * v * n * beat; return 1 / (arrive(1) - arrive(0)); },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const E = r.pick([1, 1.5, 2, 2.5, 3, 5]), value = E * f * f;
        return {
          question: `A mirror is flying ${closer ? "straight toward" : "straight away from"} a laser at ${show(v)} of light speed. The laser fires photons of ${num(E)} eV at it, and they bounce straight back. How much energy does each photon have when it gets back to the laser, in eV?`,
          right: { value, why: `You need the factor ${num(f, 4)} twice, once on the way to the mirror and once on the way back: ${num(E)} × ${num(f, 4)}² = ${num(value)} eV.` },
          wrong: [
            { value: E * f, why: "That's the photon's energy for someone riding on the mirror. On the way back the mirror acts like a moving lamp, so you need the factor once more.", mistake: "one-part-only", work: [`${num(E)} × ${num(f, 4)} = ${num(E * f)} eV`] },
            { value: E, why: `That's right for a mirror at rest. This one is moving, so it ${closer ? "gives the light some extra energy" : "takes some energy from the light"}.`, mistake: "slow-formula", work: [`${num(E)} eV out, ${num(E)} eV back`] },
            { value: E / (f * f), why: closer ? "The mirror comes at the light like a racket at a ball, so the photon has to gain energy." : "The mirror is moving away, so the photon has to lose energy.", mistake: "wrong-way", work: [`${num(E)} / ${num(f, 4)}² = ${num(E / (f * f))} eV`] },
            { value: E * 2 * f, why: "Using the factor twice means multiplying by its square, not by 2.", mistake: "power-left-out", work: [`${num(E)} × 2 × ${num(f, 4)} = ${num(E * 2 * f)} eV`] },
          ],
          typed: { unit: "eV", hint: "Start by riding on the mirror. What energy does the photon have there? After the bounce, the mirror acts like a moving lamp for the laser." },
          solution: [`Ride along on the mirror. It's flying ${closer ? "toward" : "away from"} the light, so for you each photon has ${num(E)} × ${num(f, 4)} = ${num(E * f, 4)} eV.`, "For you the mirror is at rest, so the photon bounces back with the same energy.", `Now go back to the laser. From there the mirror is like a lamp that's ${closer ? "getting closer" : "moving away"}, so we need the same factor again.`, `${num(E * f, 4)} × ${num(f, 4)} = ${num(value)} eV.`],
          sense: closer ? "The extra energy comes from the mirror. The light pushes it back and slows it down a little." : "The energy the light lost went into the mirror. The light pushes it along.",
          // The bounce itself, for the laser: a very heavy mirror, with energy and momentum balanced.
          proof: () => { const w = closer ? -v : v, M = 1e7, G = M / S(w), P = w * G; return solve((back) => { const e = G + E - back, q = P + E + back; return e * e - q * q - M * M; }, 0, 60 * E); },
        };
      }
      if (kind === 1) {
        const [name, m] = r.pick([["neutral pion", 135], ["eta particle", 548]] as const), forward = r.chance(0.6), value = (m / 2) * (forward ? k : 1 / k);
        return {
          question: `${capital(an(name))} has a mass of ${m} MeV, with c = 1. It's flying at ${show(v)} of light speed when it turns into two photons, one going straight ahead and one straight back. How much energy does the one going ${forward ? "ahead" : "back"} have for us, in MeV?`,
          right: { value, why: `If the particle were at rest, each photon would get ${num(m / 2)} MeV. The one going ${forward ? "ahead flies the way its source is moving, so multiply" : "back gets left behind by its source, so divide"} by ${num(k, 4)}, which gives ${num(value)} MeV.` },
          wrong: [
            { value: m / 2, why: `That's right for someone flying along with the ${name}. For us it's moving, and that changes the energy.`, mistake: "one-must-be-wrong", work: [`${m} / 2 = ${num(m / 2)} MeV`] },
            { value: (m / 2) * (forward ? 1 / k : k), why: `That's the energy of the other photon, the one going ${forward ? "back" : "ahead"}.`, mistake: "wrong-way", work: [`${num(m / 2)} ${forward ? "/" : "×"} ${num(k, 4)} = ${num((m / 2) * (forward ? 1 / k : k))} MeV`] },
            { value: m / S(v) / 2, why: "You split the energy evenly. But the two photons also have to carry the particle's momentum, so the one going ahead gets more.", mistake: "one-book-only", work: [`${m} / ${num(S(v), 4)} = ${num(m / S(v), 4)} MeV in all`, `Half of it: ${num(m / S(v) / 2)} MeV`] },
          ],
          typed: { unit: "MeV", hint: `Start with someone flying along with the ${name}. Then switch to us, as you would for a moving lamp.` },
          solution: [`Fly along with it. For you it's at rest, and the two photons split its ${m} MeV evenly: ${num(m / 2)} MeV each.`, `For us the source is moving at ${show(v)}. The factor is (1 + v)/√(1 − v²) = ${num(1 + v, 4)} / ${num(S(v), 4)} = ${num(k, 4)}.`, forward ? `The photon going ahead flies the way its source is moving, so its energy gets multiplied: ${num(m / 2)} × ${num(k, 4)} = ${num(value)} MeV.` : `The photon going back gets left behind by its source, so its energy gets divided: ${num(m / 2)} / ${num(k, 4)} = ${num(value)} MeV.`],
          sense: `Check the total of both photons: ${num((m / 2) * k, 4)} + ${num(m / 2 / k, 4)} = ${num(m / S(v), 4)} MeV, and that's m/√(1 − v²), as it should be.`,
          // Only the two books: energy and momentum of both photons together.
          proof: () => { const E = m / S(v), p = v * E; return solve((a) => { const b = E - a; return a - b - (forward ? p : -p); }, 0, 2 * E); },
        };
      }
      const E = r.pick([1, 2, 2.5, 3, 4, 10]), [w, c0, s0] = [v, 0.6, 0.8], u = r.pick([0, c0]), toward = u === 0 ? "at a right angle to your path" : "at a slant, so that 0.6 of its motion is against yours and 0.8 of it is sideways", value = (E * (1 + u * w)) / S(w);
      return {
        question: `You're flying through a beam of light at ${show(w)} of light speed. As the lamp sees it, the beam goes ${toward}, and each photon has ${num(E)} eV. How much energy does each photon have for you, in eV?`,
        right: { value, why: u === 0 ? `None of its momentum is along your path, so new E = E/√(1 − v²) = ${num(E)} / ${num(S(w), 4)} = ${num(value)} eV.` : `Only the part of the momentum along your path mixes in, and that's −0.6 E. So new E = ${num(E)} × (1 + 0.6 × ${show(w)})/${num(S(w), 4)} = ${num(value)} eV.` },
        wrong: [
          { value: E * more(w), why: "That's for light coming straight at you. Here " + (u === 0 ? "none" : "only 0.6") + " of its momentum points against your motion.", mistake: "one-part-only", work: [`${num(E)} × (1 + ${show(w)}) / ${num(S(w), 4)} = ${num(E * more(w))} eV`] },
          { value: E, why: u === 0 ? "It comes from the side, but the root still changes it. That's the effect of your slow clock all by itself." : "Its speed is the same for you, but its energy isn't.", mistake: "slow-formula", work: [`${num(E)} eV for everyone`] },
          ...(u === 0 ? [{ value: E * S(w), why: "You multiplied by the root. With p = 0 the rule becomes E/√(1 − v²), so you have to divide.", mistake: "upside-down", work: [`${num(E)} × ${num(S(w), 4)} = ${num(E * S(w))} eV`] }] : [{ value: (E * (1 - u * w)) / S(w), why: "That's for light that's coming from behind you. This light is moving against you.", mistake: "wrong-way", work: [`${num(E)} × (1 − ${num(u * w, 4)}) / ${num(S(w), 4)} = ${num((E * (1 - u * w)) / S(w))} eV`] }, { value: E / S(w), why: "You used only the stretching. You also have to mix in part of the momentum.", mistake: "one-part-only", work: [`${num(E)} / ${num(S(w), 4)} = ${num(E / S(w))} eV`] }]),
        ],
        typed: { unit: "eV", hint: "new E = (E − v p)/√(1 − v²), where p is only the part of the momentum along your path." },
        solution: ["A photon's momentum is as big as its energy, and it points the way the light is going.", u === 0 ? "The light goes straight across your path, so its momentum along your path is 0." : `A fraction 0.6 of that points against your motion, so p = −0.6 × ${num(E)} = −${num(0.6 * E)}. The sideways part doesn't mix in.`, `new E = (E − v p)/√(1 − v²) = ${u === 0 ? num(E) : `(${num(E)} + ${show(w)} × ${num(0.6 * E)})`} / ${num(S(w), 4)} = ${num(value)} eV.`],
        sense: u === 0 ? "So even light from the side is bluer for you, just because your clock runs slow. Nothing like that happens with sound." : "That's less than for light from straight ahead and more than for light from the side.",
        // The four parts of the momentum, with the side left as it is: what comes out must still have no mass.
        proof: () => { const side = E * (u === 0 ? 1 : s0), along = mix(w, -u * E, E).X; return Math.hypot(side, along); },
      };
    },
  },
  {
    id: "whole-crowd", name: "The mass of a whole group",
    spot: "You're looking at several particles or photons together, before or after something happens. The question is about their mass, how many there are, or whether something can happen at all.",
    teach: [
      "Imagine a box lined with mirrors, sitting on a scale, with light bouncing back and forth inside. No photon has any mass, and yet the box weighs a tiny bit more with the light in it than without. So a group can have a mass that none of its members has.",
      "How do you find it? Do what you'd do for one particle, only with the totals. Add up all the energies, add up all the momenta with their directions, and then M = √(E² − p²). Two photons of 3 flying apart in opposite directions have E = 6 and p = 0, so M = 6. If they fly side by side, E = 6 and p = 6, so M is 0.",
      "So the mass of a group is the energy that's left when you take out the motion of the group as a whole. It's the energy you'd find if you moved along so that the group as a whole was standing still.",
      "Whatever happens, the total energy and the total momentum are the same before and after, so M is the same too. That gives you a quick test. If a particle at rest turns into light, the light has to have the same M. A single photon has M = 0, so there have to be at least two.",
    ],
    plan: [
      "Decide which particles belong to the group.",
      "Add the energies. Add the momenta as arrows: opposite ones cancel, and for a right angle you use Pythagoras.",
      "Work out M = √(E² − p²) for the whole group.",
      "Before and after, E and p have to be the same, and so does M.",
    ],
    say: {
      ask: "How can two photons have a mass together, when neither of them has any?",
      points: ["Mass is √(E² − p²), and that works for a group too", "Energies always add up", "Momenta are arrows, so they can cancel", "When they cancel, all the energy counts as mass of the pair"],
      model: "Mass is what's left of the energy when you take out the motion. A single photon is all motion, so nothing is left. But when two of them fly in opposite directions, the pair as a whole isn't going anywhere. Their momenta cancel, while their energies add up, so the pair has a mass. And it's a real one. A pair like that can come from a heavy particle at rest, and then it has exactly the mass that particle had.",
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
          question: `Two photons of ${num(E)} MeV each fly apart in exactly opposite directions. Treat the two as one system, with c = 1. What is its mass, in MeV?`,
          right: { value: 2 * E, why: `The energies add up to ${num(2 * E)}, and the momenta cancel. √(${num(2 * E)}² − 0²) = ${num(2 * E)}.` },
          wrong: [
            { value: 0, why: "That's the sum of the two masses, but masses don't add up. Energies do, and so do momenta, as arrows.", mistake: "masses-add", work: ["0 + 0 = 0"] },
            { value: E, why: "That's the energy of one photon, and there are two.", mistake: "one-part-only", work: [`${num(E)} MeV`] },
            { value: 2 * E * Math.SQRT2, why: "You gave the pair a momentum, but the two momenta point in opposite directions, so they cancel.", mistake: "like-on-paper", work: [`√(${num(2 * E)}² + ${num(2 * E)}²) = ${num(2 * E * Math.SQRT2)}`] },
          ],
          typed: { unit, hint: "What's the total energy? And the total momentum, with directions? Then use M² = E² − p²." },
          solution: [`The energies add up to ${num(E)} + ${num(E)} = ${num(2 * E)} MeV.`, `Each photon has momentum ${num(E)}, but in opposite directions, so the total is 0.`, `M = √(${num(2 * E)}² − 0²) = ${num(2 * E)} MeV.`],
          sense: `${E === 0.511 ? "A pair like this can come from an electron and its antiparticle at rest." : E === 67.5 ? "A pair like this can come from a neutral pion at rest, which has exactly this mass." : "A particle at rest with exactly this mass could turn into a pair like this."}`,
          proof: () => still([[E, E], [E, -E]]),
        };
        if (kind === 1) {
          const E2 = r.pick([1, 2, 4, 6, 8, 12]), way = r.pick(["side by side in the same direction", "one behind the other in the same direction", "straight ahead in the same beam"]), none = "Nothing at all, so 0 MeV";
          if (E === E2) return null;
          return {
            question: `Two photons of ${num(E)} MeV and ${num(E2)} MeV fly ${way}. Treat the two as one system, with c = 1. What mass does it have?`,
            right: { text: none, value: none, why: `Energy and momentum both add up to ${num(E + E2)}, so E² − p² is 0.` },
            wrong: [
              { text: `As much as their energy, ${num(E + E2)} MeV`, value: "sum", why: "That would be right if their momenta canceled. But here both point the same way, so they add up.", mistake: "one-book-only", work: [`${num(E)} + ${num(E2)} = ${num(E + E2)}`] },
              { text: `√(${num(E)}² + ${num(E2)}²) = ${num(Math.hypot(E, E2))} MeV`, value: "root", why: "You combined the two energies like the sides of a triangle. But energies just add up, and so do momenta that point the same way.", mistake: "like-on-paper" },
              { text: `The difference, ${num(Math.abs(E - E2))} MeV`, value: "difference", why: "You subtracted one photon from the other. But they fly the same way, so both the energies and the momenta add up.", mistake: "wrong-way" },
            ],
            solution: [`The energies add up to ${num(E)} + ${num(E2)} = ${num(E + E2)} MeV.`, `Each photon has as much momentum as energy, and both point the same way, so the momenta add up to ${num(E + E2)} too.`, `M² = ${num(E + E2)}² − ${num(E + E2)}² = 0.`],
            sense: "The pair as a whole moves at the speed of light. Something with a mass couldn't do that.",
            proof: () => { let least = Infinity; for (let v = 0; v < 0.99999; v = 1 - (1 - v) * 0.5) least = Math.min(least, mix(v, E + E2, E + E2).T); return least < 0.01 * (E + E2) ? none : "sum"; },
          };
        }
        if (kind === 2) {
          const [what, M] = r.pick([["an electron and its antiparticle", 1.022], ["a neutral pion", 135], ["an eta particle", 548], ["a muon and its antiparticle", 211.4]] as const), two = "At least two, so that their momenta can cancel";
          return {
            question: `${capital(what)} at rest, with ${num(M)} MeV in all, ${what.includes(" and ") ? "turn" : "turns"} into light. How many photons can come out?`,
            right: { text: two, value: two, why: "There's no momentum before. A single photon always has some, as much as its energy." },
            wrong: [
              { text: "One is enough, if it gets all the energy", value: "one", why: `It would have ${num(M)} MeV of momentum that came out of nothing. The energy would balance, but the momentum wouldn't.`, mistake: "one-book-only", work: [`${num(M)} = ${num(M)}, so it works out`] },
              { text: "Exactly as many as there were particles", value: "same", why: "The number of particles isn't conserved. A single pion can turn into two photons.", mistake: "counts-pieces" },
              { text: "None at all, because photons have no mass", value: "none", why: "A single photon has no mass, but a pair of them can. You can't just add up the masses of the parts.", mistake: "masses-add" },
            ],
            solution: ["Both energy and momentum have to balance. Before, the energy is " + num(M) + " MeV and the momentum is 0.", "A photon has as much momentum as energy. If a single one took all the energy, there'd be nothing to cancel its momentum.", "Two photons can fly off in opposite directions. Then their momenta cancel, and their energies add up."],
            sense: "You can also see it from the mass. Before, it's " + num(M) + " MeV. A single photon has mass 0, and the mass of the whole can't change.",
            proof: () => { for (let n = 1; n < 6; n++) { const each = M / n, least = n === 1 ? each : 0; if (least < 1e-9) return n === 2 ? two : "more"; } return "none"; },
          };
        }
        const [p0, m0, E0] = r.pick(sides), k = r.pick([1, 2, 10]), name = r.pick(["particles", "nuclei", "pieces"]);
        return {
          question: `Two equal ${name} fly apart in opposite directions at the same speed. Each has mass ${num(m0 * k)} MeV and energy ${num(E0 * k)} MeV, with c = 1. Treat the two as one system. What is its mass, in MeV?`,
          right: { value: 2 * E0 * k, why: `The momenta cancel, so all the energy counts as mass of the whole: 2 × ${num(E0 * k)} = ${num(2 * E0 * k)}.` },
          wrong: [
            { value: 2 * m0 * k, why: "You added the masses. But the energy of their motion inside the system counts too.", mistake: "masses-add", work: [`2 × ${num(m0 * k)} = ${num(2 * m0 * k)}`] },
            { value: E0 * k, why: "That's the energy of one of them, and there are two.", mistake: "one-part-only", work: [`${num(E0 * k)} MeV`] },
            { value: 2 * k * Math.hypot(E0, p0), why: "You gave the whole system a momentum and added its square. But the two momenta cancel.", mistake: "like-on-paper", work: [`p of each: ${num(p0 * k)}`, `2 × √(${num(E0 * k)}² + ${num(p0 * k)}²) = ${num(2 * k * Math.hypot(E0, p0))}`] },
          ],
          typed: { unit, hint: "Find the total energy and the total momentum. Which of the two is zero?" },
          solution: [`The total energy is 2 × ${num(E0 * k)} = ${num(2 * E0 * k)} MeV.`, "The momenta are equal and opposite, so together they're 0.", `M = √(${num(2 * E0 * k)}² − 0²) = ${num(2 * E0 * k)} MeV.`],
          sense: `That's ${num(2 * (E0 - m0) * k)} MeV more than the two masses together, and the extra is their energy of motion.`,
          proof: () => still([[E0, p0], [E0, -p0]]) * k,
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [E1, E2, M] = r.pick([[1, 4, 4], [2, 8, 8], [4, 9, 12], [1, 9, 6], [9, 16, 24], [3, 12, 12], [5, 20, 20], [1, 16, 8], [2, 18, 12], [4, 25, 20], [4, 16, 16], [0.5, 2, 2], [10, 40, 40], [2, 32, 16]] as const), k = r.pick([1, 1, 10]);
          return {
            question: `Two photons fly straight at each other. One has ${num(E1 * k)} MeV, the other ${num(E2 * k)} MeV. What is the mass of the pair, in MeV, with c = 1?`,
            right: { value: M * k, why: `The energy is ${num((E1 + E2) * k)}, and the momenta leave ${num((E2 - E1) * k)}. So √(${num((E1 + E2) * k)}² − ${num((E2 - E1) * k)}²) = ${num(M * k)}.` },
            wrong: [
              { value: (E1 + E2) * k, why: "That would be right for equal photons, because their momenta cancel. Here there's some momentum left over.", mistake: "one-book-only", work: [`${num(E1 * k)} + ${num(E2 * k)} = ${num((E1 + E2) * k)}`] },
              { value: 0, why: "Neither one has a mass by itself, but masses don't add up.", mistake: "masses-add", work: ["0 + 0 = 0"] },
              { value: Math.hypot(E1 + E2, E2 - E1) * k, why: "You added the squares. You have to subtract the momentum squared.", mistake: "like-on-paper", work: [`√(${num((E1 + E2) * k)}² + ${num((E2 - E1) * k)}²) = ${num(Math.hypot(E1 + E2, E2 - E1) * k)}`] },
              { value: 2 * E1 * k, why: "You subtracted the momentum from the energy, but you left out the squares.", mistake: "power-left-out", work: [`${num((E1 + E2) * k)} − ${num((E2 - E1) * k)} = ${num(2 * E1 * k)}`] },
            ],
            typed: { unit, hint: "Give the momenta signs. What's left when you add them?" },
            solution: [`The total energy is ${num(E1 * k)} + ${num(E2 * k)} = ${num((E1 + E2) * k)} MeV.`, `The momenta are +${num(E1 * k)} and −${num(E2 * k)}, so what's left has size ${num((E2 - E1) * k)}.`, `M² = ${num((E1 + E2) * k)}² − ${num((E2 - E1) * k)}² = ${num(M * M * k * k)}, and M = ${num(M * k)} MeV.`],
            sense: `If you fly toward the weaker photon at the right speed, you find two equal photons of ${num((M * k) / 2)} MeV.`,
            proof: () => still([[E1, E1], [E2, -E2]]) * k,
          };
        }
        if (kind === 1) {
          const [E1, E2, M] = r.pick([[8, 9, 12], [2, 9, 6], [1, 8, 4], [4, 8, 8], [6, 12, 12], [5, 10, 10], [1, 18, 6], [2, 4, 4], [3, 6, 6], [2, 16, 8], [4, 18, 12], [9, 32, 24], [8, 25, 20]] as const), k = r.pick([1, 1, 10]), p = Math.hypot(E1, E2);
          return {
            question: `From the same point, a photon of ${num(E1 * k)} MeV flies north and one of ${num(E2 * k)} MeV flies east. What is the mass of the pair, in MeV, with c = 1?`,
            right: { value: M * k, why: `The energy is ${num((E1 + E2) * k)}. The momenta are at a right angle, so p² = ${num(E1 * E1 * k * k)} + ${num(E2 * E2 * k * k)}. That makes E² − p² = ${num(M * M * k * k)}.` },
            wrong: [
              { value: (E1 + E2) * k, why: "That's the energy. The momenta don't cancel here, so you have to subtract the momentum squared.", mistake: "one-book-only", work: [`${num(E1 * k)} + ${num(E2 * k)} = ${num((E1 + E2) * k)}`] },
              { value: 0, why: "Each photon has no mass, but that doesn't make the pair's mass 0. It would be 0 only if both flew the same way, and here they're at a right angle.", mistake: "masses-add", work: ["0 + 0 = 0"] },
              { value: p * k, why: "That's the size of the total momentum. You still have to use it with the energy to get the mass.", mistake: "stopped-early", work: [`√(${num(E1 * k)}² + ${num(E2 * k)}²) = ${num(p * k)}`] },
              { value: (E1 + E2 - p) * k, why: "You subtracted the momentum from the energy, but you left out the squares.", mistake: "power-left-out", work: [`${num((E1 + E2) * k)} − ${num(p * k, 4)} = ${num((E1 + E2 - p) * k)}`] },
            ],
            typed: { unit, hint: "You can just add the energies, but the momenta are two arrows at a right angle." },
            solution: [`The total energy is ${num(E1 * k)} + ${num(E2 * k)} = ${num((E1 + E2) * k)} MeV.`, `The momenta are two arrows at a right angle, so p² = ${num(E1 * k)}² + ${num(E2 * k)}² = ${num(p * p * k * k)}.`, `M² = E² − p² = ${num((E1 + E2) ** 2 * k * k)} − ${num(p * p * k * k)} = ${num(M * M * k * k)}.`, `M = ${num(M * k)} MeV.`],
            sense: "It's more than for two photons flying side by side, which would give 0, and less than for two flying in opposite directions.",
            proof: () => still([[E1, 0, E1], [E2, E2, 0]]) * k,
          };
        }
        const [v, sv] = r.pick([[0.6, 0.8], [0.8, 0.6], [0.28, 0.96]] as const), E = r.pick([2, 2.5, 4, 5, 6, 8, 10, 12, 20]), P = (v * E) / sv, things = r.pick(["pieces", "drops", "particles"]);
        return {
          question: `Some ${things} crash together and form one lump, which is at rest for you. For a crew flying past at ${v} of light speed, the lump has momentum ${num(P, 4)}, in units with c = 1. How much energy did all the ${things} together have for you before the crash?`,
          right: { value: E, why: `The lump has p = 0 for you, so for the crew the size of its momentum is v E/√(1 − v²) = ${v} E/${sv}. That's ${num(P, 4)} when E = ${num(E)}, and energy is conserved.` },
          wrong: [
            { value: P, why: "That's the momentum the crew finds. You still have to work out which energy gives it.", mistake: "stopped-early", work: [`E = ${num(P, 4)}`] },
            { value: P / v, why: "You left out the root in new p = (p − v E)/√(1 − v²).", mistake: "power-left-out", work: [`${num(P, 4)} / ${v} = ${num(P / v)}`] },
            { value: P / (v * sv), why: "You divided by the root. It's on the bottom in the rule, so when you solve for E you have to multiply by it.", mistake: "upside-down", work: [`${num(P, 4)} / (${v} × ${sv}) = ${num(P / (v * sv))}`] },
          ],
          typed: { unit: "in those units", hint: "new p = (p − v E)/√(1 − v²). For you, p is 0 here." },
          solution: [`For you the lump has no momentum, so for the crew new p = (0 − ${v} × E)/√(1 − ${v}²) = −${v} E/${sv}.`, `The size of that is ${num(P, 4)}, so E = ${num(P, 4)} × ${sv} / ${v} = ${num(E)}.`, `Energy is conserved, so together the ${things} had ${num(E)} before the crash.`],
          sense: "The crew's momentum alone was enough to tell you your energy, because energy and momentum are parts of the same thing.",
          proof: () => solve((q) => Math.abs(mix(v, 0, q).X) - P, 0, 1000),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const m = r.pick([1, 2, 4, 5, 8, 9, 10]), E = r.pick([1, 2, 2.5, 3, 4, 6, 7.5, 10, 12, 20]), M = Math.sqrt(m * m + 2 * m * E), speed = r.chance(0.4), value = speed ? E / (E + m) : M, thing = r.pick(["A nucleus", "A particle", "A piece of a nucleus"]);
        if (E / m > 4) return null;
        return {
          question: `${thing} at rest, with mass ${m}, absorbs a photon with energy ${num(E)}, in the same units, with c = 1. ${speed ? "How fast is it moving afterward, as a fraction of light speed?" : "What is its mass afterward?"}`,
          right: { value, why: speed ? `It now has energy ${m} + ${num(E)} = ${num(m + E)} and momentum ${num(E)}. The speed is p/E = ${num(E)} / ${num(m + E)} = ${num(value)}.` : `It now has energy ${num(m + E)} and momentum ${num(E)}, so M = √(${num(m + E)}² − ${num(E)}²) = ${num(M)}.` },
          wrong: speed ? [
            { value: E / m, why: "You used p = m v with the old mass. You have to divide by all of its energy, including what the photon brought.", mistake: "slow-formula", work: [`${num(E)} / ${m} = ${num(E / m)}`] },
            { value: E / M, why: "You divided by the new mass, but the speed is p divided by the energy.", mistake: "slow-formula", work: [`M = ${num(M)}`, `${num(E)} / ${num(M)} = ${num(E / M)}`] },
            { value: m / (m + E), why: "That's the fraction of the energy that was there before. For the speed you need the momentum, and that came from the photon.", mistake: "wrong-way", work: [`${m} / ${num(m + E)} = ${num(m / (m + E))}`] },
          ] : [
            { value: m + E, why: "You balanced only the energy. The photon also brings momentum, so part of the energy goes into motion.", mistake: "one-book-only", work: [`${m} + ${num(E)} = ${num(m + E)}`] },
            { value: m, why: "The photon has no mass, but it leaves some energy inside, so the mass goes up. Masses don't just add.", mistake: "masses-add", work: [`${m} + 0 = ${m}`] },
            { value: Math.hypot(m, E), why: "You combined mass and energy like two sides of a triangle. First add the energies, then subtract the momentum squared.", mistake: "like-on-paper", work: [`√(${m}² + ${num(E)}²) = ${num(Math.hypot(m, E))}`] },
          ],
          typed: { unit: speed ? "of light speed" : "in those units", hint: "Energy and momentum are the same before and after. What's at rest brings only energy, but the photon brings both." },
          solution: [`Before, the total energy is ${m} + ${num(E)} = ${num(m + E)}. All the momentum is the photon's, ${num(E)}.`, "Both totals stay the same, and afterward a single particle has all of it.", speed ? `Its speed is p/E = ${num(E)} / ${num(m + E)} = ${num(value)} of light speed.` : `M² = ${num(m + E)}² − ${num(E)}² = ${num(M * M)}, and M = ${num(M)}.`],
          sense: speed ? `Its mass has gone up too, to √(${num(m + E)}² − ${num(E)}²) = ${num(M)}.` : `It's more than ${m}, because there's more energy inside now, and less than ${num(m + E)}, because some of the energy went into motion.`,
          proof: () => { const bits: Bit[] = [[m, 0], [E, E]]; return speed ? solve((w) => -(mix(w, 0, m).X + mix(w, E, E).X), 0, 0.99999) : still(bits); },
        };
      }
      if (kind === 1) {
        const [M, m] = r.pick([[10, 8], [10, 6], [5, 4], [5, 3], [4, 2], [8, 4], [20, 12], [6, 3], [12, 6], [10, 4], [20, 10], [15, 12]] as const), E = (M * M - m * m) / (2 * M), ask = r.chance(0.6), value = ask ? E : E / (M - E);
        return {
          question: `A heavy particle of mass ${M} is at rest. It turns into a photon and a lighter particle of mass ${m}, in units with c = 1. ${ask ? "How much energy does the photon have?" : "How fast is the lighter particle moving, as a fraction of light speed?"}`,
          right: { value, why: `Both get momentum E, in opposite directions, so the energy gives ${M} = E + √(E² + ${m * m}). From that, E = (${M * M} − ${m * m}) / ${2 * M} = ${num(E)}${ask ? "" : `, so the speed is ${num(E)} / ${num(M - E)} = ${num(value)}`}.` },
          wrong: ask ? [
            { value: M - m, why: "That's all the energy that's released. But the lighter particle has to fly the other way to balance the momentum, and that takes some of it.", mistake: "one-book-only", work: [`${M} − ${m} = ${M - m}`] },
            { value: M / 2, why: "Half each works for two equal pieces. Here the lighter particle needs extra energy for its mass.", mistake: "one-part-only", work: [`${M} / 2 = ${num(M / 2)}`] },
            { value: (M - m) / 2, why: "You split the released energy evenly. But it's the momenta that have to be equal in size, and then the photon gets more of the energy.", mistake: "one-book-only", work: [`(${M} − ${m}) / 2 = ${num((M - m) / 2)}`] },
          ] : [
            { value: E, why: "That's the photon's energy, and also its momentum. To get the other particle's speed, divide its momentum by its energy.", mistake: "stopped-early", work: [`(${M * M} − ${m * m}) / ${2 * M} = ${num(E)}`] },
            { value: E / m, why: "You used p = m v. For fast things you have to divide the momentum by the energy, not by the mass.", mistake: "slow-formula", work: [`${num(E)} / ${m} = ${num(E / m)}`] },
            { value: (M - m) / M, why: "You gave the photon all the released energy. But the lighter particle is moving too, so it has some of it.", mistake: "one-book-only", work: [`${M - m} / ${M} = ${num((M - m) / M)}`] },
          ],
          typed: { unit: ask ? "in those units" : "of light speed", hint: "There's no momentum before, so the two get equal and opposite momenta. The photon's is as big as its energy E, and the lighter particle has the rest of the energy, M − E." },
          solution: [`Before, the momentum is 0. So the lighter particle gets as much momentum as the photon, in the opposite direction. That's E, the photon's energy.`, `The energy that's left for the lighter particle is ${M} − E.`, `Its mass is ${m}, so (${M} − E)² − E² = ${m * m}. When you multiply that out, E² cancels: ${M * M} − ${2 * M} E = ${m * m}.`, `E = (${M * M} − ${m * m}) / ${2 * M} = ${num(E)}.`, ...(ask ? [] : [`The lighter particle has energy ${M} − ${num(E)} = ${num(M - E)} and momentum ${num(E)}, so its speed is ${num(E)} / ${num(M - E)} = ${num(value)}.`])],
          sense: ask ? `It's less than ${M - m}, because the lighter particle recoils and takes the rest.` : `You can check it with the energy. At this speed 1/√(1 − v²) is ${num((M - E) / m)}, and ${num(M - E)} / ${m} gives the same.`,
          proof: () => { const q = solve((x) => x + Math.hypot(x, m) - M, 0, M); return ask ? q : solve((v) => (m * v) / S(v) - q, 0, 0.99999); },
        };
      }
      const [what, m, unitE] = r.pick([["an electron and its antiparticle, 0.511 MeV each", 0.511, "MeV"], ["a muon and its antiparticle, 105.7 MeV each", 105.7, "MeV"]] as const), E1 = m < 1 ? r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 1, 1.5, 2, 5, 10, 50, 100]) : r.pick([10, 20, 25, 40, 50, 200, 300, 500, 1000, 2000]), value = (m * m) / E1;
      return {
        question: `Two photons meet head-on and make ${what}. One photon has ${num(E1)} ${unitE}. What's the least energy the other one can have, in ${unitE}, with c = 1?`,
        right: { value, why: `The pair of photons needs a mass of at least 2 × ${m}. For a head-on meeting M² = 4 E₁E₂, so E₂ = ${m}² / ${num(E1)} = ${num(value)}.` },
        wrong: [
          ...(2 * m - E1 > 0 ? [{ value: 2 * m - E1, why: "You balanced only the energy. When the photons aren't equal, there's momentum left over, so the new pair has to keep moving, and that takes more energy.", mistake: "one-book-only", work: [`2 × ${m} − ${num(E1)} = ${num(2 * m - E1)}`] }] : []),
          { value: m, why: `That would be right for two equal photons. But this one has ${E1 > m ? "more than that, so the other one can have less" : "less than that, so the other one needs more"}.`, mistake: "one-part-only", work: [`${m} for each`] },
          { value: (4 * m * m) / E1, why: "The mass of the photon pair is 2 √(E₁E₂), and you left out the 2.", mistake: "power-left-out", work: [`(2 × ${m})² / ${num(E1)} = ${num((4 * m * m) / E1)}`] },
          { value: 2 * m, why: "That's the mass that has to come out. Now compare it with the mass of the two photons together.", mistake: "stopped-early", work: [`2 × ${m} = ${num(2 * m)}`] },
        ],
        typed: { unit: unitE, hint: "The two photons together need at least as much mass as the two new particles at rest side by side." },
        solution: [
          `With the least energy, the two new particles aren't moving relative to each other. Then their mass together is 2 × ${m} = ${num(2 * m)}.`,
          "The mass of the whole doesn't change, so the two photons need exactly as much. When they meet head-on, their energy is E₁ + E₂ and their momentum is E₁ − E₂.",
          "M² = (E₁ + E₂)² − (E₁ − E₂)² = 4 E₁E₂.",
          `So 4 E₁E₂ = (2 × ${m})², and E₂ = ${m}² / E₁ = ${num(m * m, 4)} / ${num(E1)} = ${num(value)} ${unitE}.`,
        ],
        sense: E1 > m ? "The first photon has more than its share, so a weaker partner will do. In the same way, starlight can stop the strongest gamma rays on their long way to us." : "The first photon is weak, so its partner has to be that much stronger.",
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
      idea: "reading-the-map", level: 1, options: [{ mistake: "axes-swapped", work: ["A steep line means fast, as it does on a graph with time along the bottom."] }, null, { mistake: "one-part-only", work: ["The lines show only where and when.", "No speed is written on them."] }],
      solution: ["On this map, time goes up the page and place goes across.", "Go up by one year on each line. Kim's line has moved only a little to the side, and Leo's has moved a lot.", "More distance in the same year means more speed, so Leo is faster."],
      sense: "If you sit still, your line goes straight up, and Kim's steep line is close to that.",
    },
    // Two stars 3 light-years apart flare at the same moment by your clocks.
    eur05y: {
      idea: "mixing", level: 2,
      typed: [
        { value: 0, why: "They happen together for you. But for the ship they don't, because you have to subtract v x from the time.", mistake: "one-time-for-all", work: ["t = 0 for both, so 0 years apart"] },
        { value: 1.8, why: "That's v x. You still have to divide by the root, 0.8.", mistake: "stopped-early", work: ["0.6 × 3 = 1.8"] },
        { value: 1.44, why: "You multiplied by the root. In the rule the root is on the bottom, so you have to divide.", mistake: "upside-down", work: ["1.8 × 0.8 = 1.44"] },
        { value: 3.75, why: "That's the distance between the flares for the crew. For the time, you need v x.", mistake: "one-part-only", work: ["3 / 0.8 = 3.75"] },
      ],
      solution: ["Put the first flare at place 0 and time 0, just as the ship passes. Then it's at T = 0 for the crew, too.", "The second flare has x = 3 and t = 0, so T = (t − v x)/√(1 − v²) = (0 − 0.6 × 3)/0.8.", "That's −1.8 / 0.8 = −2.25. The minus sign means that for the ship, the star ahead flared first.", "So the two flares are 2.25 years apart for the ship."],
      sense: "Check the interval. For you it's 0² − 3² = −9. For the crew the distance is 3 / 0.8 = 3.75, and 2.25² − 3.75² = 5.0625 − 14.0625 = −9.",
    },
    // A ship travels steadily for 3 light-years in 5 years by our clocks.
    ah1hh1: {
      idea: "interval", level: 1,
      typed: [
        { value: Math.sqrt(34), why: "You added the squares, as you would on paper. In space-time you subtract the distance part.", mistake: "like-on-paper", work: ["√(25 + 9) = 5.83"] },
        { value: 2, why: "You subtracted, but you left out the squares and the root.", mistake: "power-left-out", work: ["5 − 3 = 2"] },
        { value: 16, why: "16 is the interval. The time on board is its root.", mistake: "stopped-early", work: ["5² − 3² = 16"] },
        { value: 5, why: "That's the time by our clocks. The clock on board counts less.", mistake: "one-time-for-all", work: ["5 years for everyone"] },
      ],
      solution: ["The start and the end are 5 years and 3 light-years apart, so the interval is 5² − 3² = 25 − 9 = 16.", "On board, both events happen in the same place. The distance there is 0, so the interval is just the time on board, squared.", "So the time on board is √16 = 4 years."],
      sense: "The slow clock agrees. The ship flies at 3/5 = 0.6, so the root is 0.8, and 5 × 0.8 = 4.",
    },
    // An astronaut and mission control disagree about the time and distance of a trip.
    "15ycsw0": {
      idea: "same-for-all", level: 1, options: [{ mistake: "one-must-be-wrong" }, { mistake: "one-must-be-wrong" }, null],
      solution: ["The time and distance between two events depend on who's measuring, just as the width and depth of a box do.", "So both of them may have measured well and still have different numbers.", "There's a way to check. Each of them takes the time squared minus the distance squared. If they get the same number, their measurements fit together."],
      sense: "If the intervals didn't agree, then one of them really would have made a mistake.",
    },
    // A star 10 light-years away explodes, by our reckoning, right now.
    "1ytfpgq": {
      idea: "what-can-reach", level: 1, options: [{ mistake: "light-needs-time", work: ["It explodes now, so it affects us now."] }, null, { mistake: "one-part-only", work: ["It's out of reach now, so it always will be."] }],
      solution: ["The explosion is 10 light-years away from us.", "Nothing travels faster than light, not even changes in gravity, and light covers 1 light-year each year.", "So the earliest it can affect us is 10 years from now. That's when we'll see it, too."],
      sense: "Until then, the star will keep shining for us as if nothing had happened.",
    },
    // Event B happens 3 years after event A, but 5 light-years away.
    vz07px: {
      idea: "what-can-reach", level: 2, options: [null, { mistake: "first-means-cause", work: ["A came first, so A may be the cause"] }, { mistake: "one-time-for-all", work: ["Earlier is earlier, for everyone"] }],
      solution: ["Compare 3 years with 5 light-years. Light would need 5 years, so nothing can get from A to B in time, and A can't have caused B.", "The interval is 9 − 25 = −16, which is negative. For pairs like that, not everyone finds the same order.", "T = (3 − 5 v)/√(1 − v²) is negative as soon as v is more than 3/5 = 0.6. For a ship that fast, B comes first."],
      sense: "If A could have caused B, reversing the order would make nonsense of cause and effect. Here it does no harm, because neither can affect the other.",
    },
    // A particle has energy 13 and momentum 5, in the same units, with c = 1.
    cbvms4: {
      idea: "energy-and-momentum", level: 1,
      typed: [
        { value: Math.sqrt(194), why: "You added the squares, as you would on paper. For energy and momentum you subtract them.", mistake: "like-on-paper", work: ["√(169 + 25) = 13.9"] },
        { value: 8, why: "You subtracted, but you left out the squares and the root.", mistake: "power-left-out", work: ["13 − 5 = 8"] },
        { value: 144, why: "144 is m². You still have to take the root.", mistake: "stopped-early", work: ["169 − 25 = 144"] },
        { value: 13, why: "E = m works only for something at rest. This particle is moving, and part of its energy comes from that.", mistake: "slow-formula", work: ["m = E = 13"] },
      ],
      solution: ["Energy and momentum are a pair, like time and distance. What everyone agrees on is E² − p², and that's m².", "13² − 5² = 169 − 25 = 144.", "The mass is the root of that, 12."],
      sense: "It's less than the energy, 13, because part of that energy comes from the motion.",
    },
    // You fly straight toward a lamp at 0.6 of light speed.
    "111cm62": {
      idea: "photon", level: 1,
      typed: [
        { value: 1.6, why: "You didn't divide by the root. That rule works for sound but not for light.", mistake: "slow-formula", work: ["1 + 0.6 = 1.6"] },
        { value: 0.5, why: "That's the factor for a lamp you're flying away from. Here you're flying to meet the photons.", mistake: "wrong-way", work: ["(1 − 0.6) / 0.8 = 0.5"] },
        { value: 1.25, why: "That's only the stretching. You also have to mix in the photon's momentum.", mistake: "one-part-only", work: ["1 / 0.8 = 1.25"] },
        { value: 2.5, why: "You divided by 1 − v², which is 0.64. You need its root, 0.8.", mistake: "power-left-out", work: ["1.6 / 0.64 = 2.5"] },
      ],
      solution: ["A photon's momentum is as big as its energy. This one is coming toward you, so p = −E.", "new E = (E − v p)/√(1 − v²) = (E + 0.6 E)/0.8.", "That's 1.6 / 0.8 = 2 times E."],
      sense: "It has to be more than 1, because you're flying to meet the light. Twice the energy also means twice the frequency.",
    },
    // An electron and its antiparticle meet almost at rest in empty space and vanish into light.
    "16lrxxi": {
      idea: "whole-crowd", level: 1, options: [{ mistake: "one-book-only", work: ["One photon can't have 1.022 MeV, so it takes two."] }, null, { mistake: "counts-pieces" }],
      solution: ["Both energy and momentum have to balance. Before, there's an energy of 1.022 MeV and no momentum.", "A photon has as much momentum as energy. If a single one took all the energy, there'd be nothing to cancel its momentum.", "Two photons can fly off in opposite directions. Then their momenta cancel, and their energies add up."],
      sense: "You can also see it from the mass. Before, it's 1.022 MeV. A single photon has mass 0, and the mass of the whole can't change.",
    },
    // Each of the two had a mass of 0.511 MeV, and they were at rest.
    i5a2l2: {
      idea: "whole-crowd", level: 1,
      typed: [
        { value: 0, why: "That's the sum of the photons' masses, but masses don't add up. The energies do, and here the momenta cancel.", mistake: "masses-add", work: ["0 + 0 = 0"] },
        { value: 0.511, why: "That's the energy of one photon. The pair has twice that.", mistake: "one-part-only", work: ["0.511 MeV"] },
        { value: 1.022 * Math.SQRT2, why: "You gave the pair a momentum and added its square. But the two fly in opposite directions, so there isn't any.", mistake: "like-on-paper", work: ["√(1.022² + 1.022²) = 1.45"] },
      ],
      solution: ["Energy is conserved, so the two photons together have 0.511 + 0.511 = 1.022 MeV.", "The momentum was zero before, so it's zero afterward. That's why the two fly off in opposite directions.", "M = √(E² − p²) = √(1.022² − 0) = 1.022 MeV."],
      sense: "The mass of the whole hasn't changed, even though both particles are gone.",
    },
  },
};
