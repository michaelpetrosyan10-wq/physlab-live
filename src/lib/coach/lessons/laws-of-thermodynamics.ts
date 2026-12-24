/** The coach for "The laws of thermodynamics". See README.md in the folder above. */
import { area, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import type { Random } from "../random";
import { an, capital, G_EARTH as g, num, PEOPLE, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "in-or-out", habit: "direction", name: "Lost what goes in and what goes out",
    thinking: "You had the right sizes and put one of them on the wrong side of the account. It happens easily, because on paper 200 J look the same whether they are coming in or going out.",
    why: [
      "Feel it on a bicycle pump. Push the handle in fast a few times, and the pump gets warm: you do work on the air, and its energy grows. Now let air out of a tire. It feels cool on your fingers, because it has to push its way out and pays for that with its own energy.",
      "So the same 200 J of work make the energy inside larger in one case and smaller in the other. If a gas could push a piston and get richer by it, it could lift weights for ever and grow hotter all the time.",
    ],
    fix: "Choose one thing and stand inside it. What comes in gets a plus, what leaves gets a minus.",
    always: "For every number ask: in or out? Then write its sign.",
  },
  {
    id: "one-side-only", habit: "part", name: "Counted only one of the parts",
    thinking: "One number stands out in the question, and you worked with it. The other part is quiet, and often it sits on the other side: what flows out as well as in, the cold body as well as the hot one, the motor as well as the milk.",
    why: [
      "Look at a bank account from which you see only the deposits. It seems to grow for ever. Only the deposits less the withdrawals tell you how much is there.",
      "It is the same with heat. When a hot spoon cools in water, the spoon loses entropy. Looked at alone, that seems to break the second law. The water beside it has gained more.",
    ],
    fix: "Before you calculate, list everything that takes part, and next to each one what it gets and what it gives.",
    always: "List all who take part, then what each one gets and gives.",
  },
  {
    id: "energy-is-enough", habit: "limits", name: "Asked only about the energy",
    thinking: "Energy cannot be made or destroyed, and everybody has heard of that law. So it is natural to judge everything by it alone: if the energy is there, it should work, and if something is impossible, energy must be missing.",
    why: [
      "Put a cup of warm coffee on the table. The air in the room gives up about 60,000 J when it cools by one degree, and that would be enough to bring the coffee to a boil. The books would balance to the last joule. Nobody has ever seen it.",
      "So there must be a second law. The first counts the joules. The second says which way they go by themselves: from hot to cold, and never all of it into work.",
    ],
    fix: "Ask two questions, one after the other. Do the joules add up? And does heat run the right way, with something colder to run to?",
    always: "The first law counts. The second says which way.",
  },
  {
    id: "better-built", habit: "everyday", name: "Hoped for a better machine",
    thinking: "In daily life good design pays. A better car uses less fuel, a larger motor does more. So a cleverer engine, or a better stuff inside it, should be able to turn more of the heat into work.",
    why: [
      "Better building brings you nearer to a limit. It does not move the limit. The best wheel under a waterfall gets out what the height of the fall gives, and no polishing makes the fall higher.",
      "Say that one perfect engine did beat another. Let it drive the other one backward. The hot side gets back all the heat it gave, and still some work is left over. It can only have come out of the cold side alone. That is a ship that runs on the warmth of the sea.",
    ],
    fix: "Ask first for the two temperatures. They set the limit. Size, speed, filling and polish only decide how near you get to it.",
    always: "Two temperatures set the limit, and nothing else does.",
  },
  {
    id: "cold-flows", habit: "everyday", name: "Took cold for a thing that flows",
    thinking: "An open refrigerator breathes cold air at you, and a draft of cold creeps under the door. So cold seems to be a stuff that machines can make and that can flow.",
    why: [
      "Hold your hand behind the refrigerator. It is warm there. If the machine made cold out of electricity, nothing at the back would have to be warm. What you feel is the heat that was in the milk, and the work of the motor on top.",
      "The same with an ice cube in your hand. Nothing cold goes into your hand. Heat goes out of it and melts the ice.",
    ],
    fix: "Say every sentence about cold again with the word heat. \"It gives off cold\" becomes \"it takes in heat\". Then ask where that heat ends up.",
    always: "Only heat moves. Ask where it ends up.",
  },
  {
    id: "celsius", habit: "units", name: "Took a ratio of degrees Celsius",
    thinking: "Thermometers show degrees Celsius, so those are the numbers at hand. For a difference they even give the right answer, because a step of one degree is as large as a step of one kelvin.",
    why: [
      "Is 20 °C twice as hot as 10 °C? In Fahrenheit the same two are 68 and 50, and the \"twice\" is gone. No engine can know which scale you like. So a ratio of such numbers cannot say what an engine does.",
      "The zero of Celsius is where water happens to freeze. Heat over temperature needs the true zero, the place where a perfect engine would throw away no heat at all. Counted from there the two are 293 and 283, nearly the same.",
    ],
    fix: "Add 273 to every temperature in degrees Celsius before you divide anything by it.",
    always: "Before you divide by a temperature, add 273.",
  },
  {
    id: "work-or-waste", habit: "reading", name: "Swapped the work and the waste",
    thinking: "An engine splits its heat into two parts, the work and the waste. You worked out one of them correctly, but the question asks for the other. The ratio T₂/T₁ is short and stays in the memory, and it belongs to the waste.",
    why: [
      "Test it with two places that are almost equally warm, 300 K and 299 K. Between them hardly anything can be driven. T₂/T₁ is 0.997. If that were the work, an engine would do best with no difference at all.",
      "With 600 K and 300 K both parts are one half, so there you cannot see the slip. Choose a lopsided case to find out which part you have.",
    ],
    fix: "Write down both parts, T₂/T₁ for the waste and 1 − T₂/T₁ for the work. Then read what is asked.",
    always: "T₂/T₁ is thrown away. The rest is work.",
  },
  {
    id: "wrong-base", habit: "names", name: "Measured it by the wrong thing",
    thinking: "You had one of the numbers right, and it has to be set against another one. But there are two temperatures and two heats to choose from. On paper neither of them looks wrong, so it is easy to reach for the nearer one.",
    why: [
      "A price goes from 100 up to 125. That is 25 percent more. Then it goes back down to 100, and that is only 20 percent less. The step was the same 25 both times. The whole it was measured by was not.",
      "An engine pays with heat from the hot side, so its share is measured by the hot side, T₁. Divide by the cold one instead, with 400 K and 100 K, and you get 300/100 = 3. That would be three joules of work out of one joule of heat.",
    ],
    fix: "Say the sentence to its end: \"a share of the heat that goes in at the hot side\", or \"heat that goes out at the cold place\". Then take the number that belongs to those words.",
    always: "Of what, and at which place? Say it before you calculate.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the fraction over",
    thinking: "You had the right numbers and knew that they belong into a ratio. Then one of them landed on the wrong side of the line. Written down, both ways look equally good.",
    why: [
      "A quick test shows it. Make one number much larger and ask what should happen. The colder a place is, the less heat a perfect engine has to leave there. If your way says that it must leave more, the fraction is turned over.",
      "Or compare sizes. The cold side always gets less heat than the hot side gave. A heat pump always brings more than one joule for each joule of work.",
    ],
    fix: "Say in words first whether the answer must be larger or smaller than what you began with. Then write the fraction that does it.",
    always: "First decide: larger or smaller? Then divide.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you need it. But it is a number from the middle of the way. It feels like the answer because it took some work to get there.",
    why: [
      "The units show it. 3 J/K is an entropy, or heat over temperature. It is not yet a heat. To get joules you still have to multiply it by a temperature.",
      "A share of 0.25 is not yet a work either. It becomes one only when you say of how much heat. From 1,200 J it is 300 J, and from 12 J it is 3 J.",
    ],
    fix: "Before you answer, say what your number is, with its unit. Then compare it with the last sentence of the question.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "heat-passes-through", habit: "picture", name: "Thought of heat as a kind of fluid",
    thinking: "Water runs over a mill wheel, turns it, and all of it arrives below. It is tempting to see heat like that: as much comes out as went in, and what a body has taken up is stored in it as heat. Carnot himself thought so.",
    why: [
      "Rub your hands together for ten seconds. They get hot, and nothing hot has touched them. So heat can appear out of work. Then it can also vanish into work.",
      "Count it for an engine. 1,200 J of heat go in and 900 J come out. The missing 300 J have not leaked away. They are the work. If all 1,200 J came out again, the work would have come from nothing.",
      "Nor is there heat stored in warm water. There is energy in it, and nobody can tell whether a flame or a paddle has put it there.",
    ],
    fix: "Use the word heat only for energy on its way. What a body has is energy, and that can leave as work just as well.",
    always: "Heat is energy on its way, not a stuff inside.",
  },
  {
    id: "heat-for-entropy", habit: "names", name: "Took heat for entropy",
    thinking: "A joule is a joule. When 1,000 J leave one body and arrive in another, what one loses the other gains, so it seems that everything balances. For the energy it does.",
    why: [
      "Entropy is heat divided by the temperature where it goes in or out. Let 1,000 J leave a block at 500 K. That takes 2 J/K away. Let them arrive at 250 K, and they bring 4 J/K. The same joules, twice the entropy.",
      "If only joules counted, nothing would tell the heat which way to run. Your soup could just as well get hotter while the table under it gets cold.",
    ],
    fix: "Divide each bit of heat by the temperature of the place where it crosses, one place at a time. Only then add up.",
    always: "Entropy is heat over temperature, for each place by itself.",
  },
  {
    id: "no-heat-no-change", habit: "limits", name: "No heat in, so nothing changes",
    thinking: "Nothing warm has touched it, so nothing about it should change. And the rule says ΔS = ΔQ/T, which is zero when ΔQ is zero. That is a true rule, but it comes with a condition.",
    why: [
      "Pump up a tire with quick strokes. No flame is near, and yet the pump gets warm. Work changes the energy as well as heat does.",
      "Now open a bottle of perfume. Nobody heats it, no work is done, and an hour later the scent is in the whole room. It never goes back into the bottle. So something has changed for good, though no heat came in. The rule ΔS = ΔQ/T holds only for gentle steps that could be turned around.",
    ],
    fix: "Ask how the thing began and how it ended. Then find a gentle path between these two states, and add up ΔQ/T along that one.",
    always: "ΔQ/T counts only on a gentle path. Find one.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Let it grow evenly",
    thinking: "Twice as much of one thing, twice as much of the other, and the same rate from the first step to the last. For prices and for distances that is so often right that it feels like a law.",
    why: [
      "Let a gas swell from 1 liter to 2, from 2 to 4, and from 4 to 8. Each time the room doubles, and each doubling costs the same heat at the same temperature. So 8 times the room is three doublings. The entropy grows three times as much as for one, not eight times.",
      "Or warm something from 100 K to 200 K. The first joule goes in at 100 K and brings twice as much entropy as the last one, at 200 K. No single temperature fits the whole way.",
    ],
    fix: "Ask what one small step does at the beginning and what the same step does at the end. If the two differ, you have to add up steps, and shares of a growing thing add up to a logarithm.",
    always: "Does the last step count as much as the first? Check.",
  },
  {
    id: "one-for-one", habit: "limits", name: "One joule in, one joule out at most",
    thinking: "Energy cannot be made, so one joule of electricity can give one joule of heat and never more. For a heater that is quite right, and it would be right for a pump that had nothing else to draw from.",
    why: [
      "A truck burns a liter of fuel and brings you a ton of firewood. Nobody is surprised that the wood gives far more heat than the liter would have. The truck did not make that heat. It carried it.",
      "A heat pump is such a truck. One joule of electricity goes in, and it brings, say, three joules from the cold garden. Four joules arrive in the house. The garden has three joules less, so the account is right.",
    ],
    fix: "List where the heat comes from. The electricity is one source, and the cold place is the other, usually the larger one.",
    always: "A pump carries heat. The work is only the fare.",
  },
  {
    id: "other-end", habit: "reading", name: "Took the heat at the other end",
    thinking: "An engine or a heat pump has two ends, and heat crosses at both. The two amounts look alike and belong to the same machine. You found one of them, and the question is about the other.",
    why: [
      "Follow one joule of work in a heat pump. It picks up, say, 9 J in the garden. In the house 10 J arrive, for the joule of work comes along. So 9 is the answer for the garden and 10 the answer for the house.",
      "The two always differ by exactly the work. At the hot end there is always more.",
    ],
    fix: "Draw a box with three arrows: heat at the hot end, heat at the cold end, and work. Write a number on each before you answer.",
    always: "Hot end = cold end + work. Which end is asked?",
  },
];

/** N k for one mole of gas, in J/K. */
const R = 8.31;
/** Joules that warm 1 kg of water by one degree, and joules that melt 1 kg of ice. */
const WATER = 4200, MELT = 334000;

/** Numbers in the middle of a calculation are rounded to four digits before they are used, so that every sum comes out as it is written. */
const r4 = (x: number) => round(x, 4), n4 = (x: number) => num(x, 4), n5 = (x: number) => num(x, 5);

/** Often the numbers are there to choose from instead of being typed. */
function maybeChoice(r: Random, m: Made): Made {
  if (!m.typed || !r.chance(0.35)) return m;
  const { unit } = m.typed, text = (v: number | string) => `${num(v as number)}${unit === "%" ? "" : " "}${unit}`;
  return { ...m, typed: undefined, right: { ...m.right, text: text(m.right.value) }, wrong: r.shuffle(m.wrong.filter((w) => w.value !== 0 || r.chance(0.5))).map((w) => ({ ...w, text: text(w.value) })) };
}

/**
 * A witness for the first law: a simple gas, whose energy is always 3/2 P V. It first swells wrapped up, in small steps
 * with the law P V^(5/3), until it has done the work, and then takes in the heat with the piston locked.
 */
function gasGains(heat: number, workDone: number): number {
  const start = 4 * (Math.abs(heat) + Math.abs(workDone)), n = 400;
  let V = 1, P = start / 1.5;
  for (let i = 0; i < n; i++) {
    const dV = workDone / n / P, middle = P * (1 - ((5 / 3) * dV) / 2 / V), d = workDone / n / middle;
    P *= (1 - ((5 / 3) * d) / 2 / (V + d / 2)) / (1 + ((5 / 3) * d) / 2 / (V + d / 2)); V += d;
  }
  P += heat / (1.5 * V);
  return 1.5 * P * V - start;
}

/** One round of Carnot's engine, filled with a simple gas (N k = 1) that is followed through four strokes in small steps. */
function oneRound(hot: number, cold: number): { heatIn: number; heatOut: number; work: number } {
  const n = 300;
  let V = 1, heatIn = 0, heatOut = 0, work = 0;
  for (let i = 0; i < n; i++) { const d = 1 / n; heatIn += (hot * d) / (V + d / 2); V += d; }
  work += heatIn;
  /** Wrapped up: the energy 3/2 T pays for the work T ΔV/V. Returns the factor by which the volume grows. */
  const wrapped = (from: number, to: number) => { let f = 1; for (let i = 0; i < n; i++) { const d = (to - from) / n, share = (-1.5 * d) / (from + (i + 0.5) * d); f *= (1 + share / 2) / (1 - share / 2); work -= 1.5 * d; } return f; };
  const c = V * wrapped(hot, cold), d = 1 / wrapped(cold, hot);
  for (let i = 0, v = c; i < n; i++) { const step = (c - d) / n; heatOut += (cold * step) / (v - step / 2); v -= step; }
  return { heatIn, heatOut, work: work - heatOut };
}
/** What share of the heat this gas turned into work. */
const shareOf = (hot: number, cold: number) => { const o = oneRound(hot, cold); return o.work / o.heatIn; };
/** Adds up ΔQ/T while something is warmed by small steps. `perDegree` is the heat for one degree. */
const soak = (perDegree: number, from: number, to: number) => area((T) => perDegree / T, from, to);

const ideas: Idea[] = [
  {
    id: "energy-account", name: "The account of the energy inside",
    spot: "Heat flows in or out of something, something pushes or is pushed or stirred, and one number is missing: the heat, the work, or the change in the energy inside.",
    teach: [
      "Your hands are cold. You can hold them near a stove, or you can rub them together. A minute later they are warm, and by feeling them nobody can tell which of the two you did. The stove gave them heat, and the rubbing gave them work. Both went into the same purse, the energy inside.",
      "So keep a purse. Say that a gas gets 80 J of heat and pushes a piston away with 30 J of work. Then 80 went in, 30 went out, and it is 50 J richer. If you had pushed the piston in with 30 J instead, it would be 110 J richer. The law says no more than this: ΔU = Q + W, with a minus for whatever leaves.",
      "One thing makes the law strong. The purse tells you how much is in it now, and not how it got there. So when a gas comes back to its first volume and temperature, there is exactly as much inside as before, whatever has happened on the way. All that came in on the round trip has also gone out, some as heat and some as work.",
    ],
    see: {
      demo: { plot: "carnotcycle" },
      guess: "The gas goes once around the loop and is then as it was. Read off the heat in and the heat out, with the sliders where they are. Before you look at the third number, say how large the work must be.",
      saw: "About 3,458 J come in and 2,305 J go out, and the work is 1,153 J, the difference. Move the sliders as you like: it always fits, for after a whole round nothing has stayed inside.",
    },
    plan: [
      "Choose the one thing whose energy you follow.",
      "For each number ask: does this energy come in or go out? Heat can do both, and so can work.",
      "In is plus, out is minus. Add them up: that is the change inside.",
      "Has the thing come back to its first state? Then the change is zero, and what came in equals what went out.",
      "If a rate is asked, or a temperature, take that step last.",
    ],
    say: {
      ask: "How can water get warm when no fire comes near it?",
      points: ["Warm water has more energy inside", "Energy can come in as heat or as work", "Stirring does work on the water", "Afterward nobody can tell which way it came in"],
      model: "Being warm means having more energy inside. A flame can bring that energy as heat, but a paddle can bring it too. When I stir, I do work on the water, and rubbing turns the motion into warmth. The water ends up in the same state as over a fire, so nobody could tell afterward how it was done.",
    },
    step: "The first law",
    before: { lesson: "conservation-of-energy", what: "that energy only changes its form, and how Joule warmed water with falling weights" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.int(0, 5), who = r.pick(PEOPLE);
        const [a, b, minus] = [
          () => { const q = 50 * r.int(4, 18); return [q, 10 * r.int(4, q / 10 - 4), true] as const; },
          () => [2 * r.int(12, 30), r.int(4, 15), true] as const,
          () => [1000 * r.int(8, 30), 1000 * r.int(2, 7), false] as const,
          () => { const u = 50 * r.int(1, 12); return [u, round(0.4 * u), false] as const; },
          () => { const q = 50 * r.int(4, 18); return [q, 10 * r.int(4, q / 10 - 4), true] as const; },
          () => { const q = 20 * r.int(8, 30); return [q, 10 * r.int(4, q / 10 - 4), true] as const; },
        ][kind](), x = num(a), y = num(b), answer = minus ? a - b : a + b, gas = r.pick(["The gas", "The steam", "The helium", "The hot air"]);
        const [question, first, second, swapped, onlyA, onlyB, sense] = ([
          [`${gas} in a cylinder takes in ${x} J of heat and pushes a piston out, doing ${y} J of work on it. By how much does its internal energy grow?`,
            `${x} J come in as heat.`, `${y} J go out as work, because the gas does the pushing.`,
            "You let the work come in. But it is the gas that pushes, so this energy leaves it.",
            `You counted the heat alone. The gas has also paid ${y} J for the push.`, `${y} J is the work. Just that part has left the gas.`,
            "It is less than the heat that came in, as it must be when the gas has to pay for a push."],
          [`${who} pushes the handle of a bicycle pump in and does ${x} J of work on the air. Meanwhile ${y} J of heat leak out through the metal. By how much does the internal energy of the air grow?`,
            `${x} J come in as work, because ${who} does the pushing.`, `${y} J go out as heat.`,
            "You let the heat come in. But it leaks out through the metal, so it is missing inside.",
            `You counted the work alone. ${y} J of it have leaked away again.`, `${y} J is the heat that got away. The question is what stayed.`,
            "Most of the work stays in the air. That is why a pump gets warm."],
          [`A pot of soup stands on the stove and takes in ${x} J of heat. A mixer stirs it and does ${y} J of work on it. By how much does the internal energy of the soup grow?`,
            `${x} J come in as heat.`, `${y} J come in as work, because the mixer pushes the soup around.`,
            "You took the work away. But the mixer pushes the soup, not the soup the mixer. This energy goes in too.",
            "You counted the stove alone. Stirring warms as well: Joule warmed water with nothing but paddles.", "You counted the mixer alone. The stove gives far more.",
            "Both make the soup warmer, so it is more than each of them."],
          [`A balloon lies in the sun. The energy inside its air grows by ${x} J, and while it swells it does ${y} J of work on the air around it. How much heat has come in?`,
            `${x} J of the heat have stayed inside.`, `${y} J of it went out again as work, for swelling means pushing the air outside away.`,
            "You took the work away. But the heat has to pay for both, for what stays inside and for the push.",
            "That is the part that stayed inside. The push against the air outside had to be paid for as well.", "That is only what the push cost. Most of the heat stayed inside.",
            "It is more than what stayed inside, because the push had to be paid for."],
          [`${gas} in a cylinder takes in ${x} J of heat, and its internal energy grows by only ${y} J. How much work has it done on the piston?`,
            `${x} J came in as heat.`, `${y} J of them are still inside.`,
            "You added the two. But the gas cannot give away more than it got and be richer at the same time.",
            `That is all the heat. But ${y} J of it have stayed inside.`, "That is the part that stayed inside. The work is the part that went out.",
            "It is less than the heat that came in, since some of it stayed."],
          [`A gas stands in cold water. ${who} squeezes it and does ${y} J of work on it, while ${x} J of heat flow out into the water. By how much does its internal energy fall?`,
            `${x} J go out as heat.`, `${y} J come in as work, because ${who} does the pushing.`,
            `You let the work go out. But ${who} pushes on the gas, so this energy comes in.`,
            `You counted the heat alone. The ${y} J of work make up for a part of it.`, `${y} J is the work that came in. By itself it would make the energy grow.`,
            "It falls by less than the heat that went out, because the squeezing puts some back in."],
        ] as const)[kind];
        return maybeChoice(r, {
          question,
          right: { value: answer, why: `${first} ${second} That makes ${x} ${minus ? "−" : "+"} ${y} = ${num(answer)} J.` },
          wrong: [
            { value: minus ? a + b : a - b, why: swapped, mistake: "in-or-out", work: [`${x} ${minus ? "+" : "−"} ${y} = ${num(minus ? a + b : a - b)} J`] },
            { value: a, why: onlyA, mistake: "one-side-only" },
            { value: b, why: onlyB, mistake: "one-side-only" },
          ],
          typed: { unit: "J", hint: "Follow the energy: what comes in, what goes out, and what stays?" },
          solution: [first, second, `${x} ${minus ? "−" : "+"} ${y} = ${num(answer)} J.`],
          sense,
          proof: () => [() => gasGains(a, b), () => gasGains(-b, -a), () => gasGains(a, -b), () => solve((q) => gasGains(q, b) - a, 0, 5000), () => solve((w) => gasGains(a, w) - b, 1, a), () => -gasGains(-a, -b)][kind](),
        });
      }
      if (level === 2) {
        const kind = r.int(0, 3), who = r.pick(PEOPLE);
        if (kind < 2) {
          const q = 50 * r.int(8, 30), w = 50 * r.int(3, 12), v = 50 * r.int(1, 10), gain = q - w, back = kind === 0, answer = gain + v;
          if (gain < 100 || v === w || (back && v > w)) return null;
          return maybeChoice(r, {
            question: back
              ? `A gas goes from state A to state B. On the way it takes in ${num(q)} J of heat and does ${num(w)} J of work. Then ${who} squeezes it back to state A and does ${num(v)} J of work on it. How much heat flows out on the way back?`
              : `A gas can go from state A to state B in two ways. On the first way it takes in ${num(q)} J of heat and does ${num(w)} J of work. On the second way it does ${num(v)} J of work. How much heat does it take in on the second way?`,
            right: { value: answer, why: back ? `From A to B the energy inside grew by ${num(q)} − ${num(w)} = ${num(gain)} J. All of that must go again, and the ${num(v)} J of the squeezing as well.` : `B has ${num(q)} − ${num(w)} = ${num(gain)} J more inside than A, whichever way you take. On the second way the heat must bring these and pay for ${num(v)} J of work.` },
            wrong: [
              { value: q, why: back ? "You let out just the heat that came in. But heat is not stored inside. What must be as before is the energy." : "You took the heat of the first way. But the heat belongs to the way. Only the change of the energy inside is the same for both.", mistake: "heat-passes-through", work: [back ? `${num(q)} J in, ${num(q)} J out` : `${num(q)} J on both ways`] },
              { value: gain, why: back ? `That is what the gas had gained on the way to B. The ${num(v)} J that ${who} puts in must leave as well.` : `That is the change of the energy inside. The heat must also pay for the ${num(v)} J of work.`, mistake: "stopped-early", work: [`${num(q)} − ${num(w)} = ${num(gain)} J`] },
              { value: gain - v, why: back ? "You took the work of squeezing away. But it goes into the gas, so more heat has to come out, not less." : `You took the work away. But the gas gives it out, so the heat has to be larger because of it.`, mistake: "in-or-out", work: [`${num(gain)} − ${num(v)} = ${num(gain - v)} J`] },
              { value: q + w + v, why: `You let the work ${back ? "on the way to B" : "of the first way"} come in. But there the gas did the pushing.`, mistake: "in-or-out", work: [`${num(q)} + ${num(w)} + ${num(v)} = ${num(q + w + v)} J`] },
            ].filter((x) => x.value > 0),
            typed: { unit: "J", hint: back ? "Back at A the energy inside is what it was. So what has to leave on the way back?" : "How much more energy is inside at B than at A? The first way tells you." },
            solution: back
              ? [`On the way to B ${num(q)} J come in as heat and ${num(w)} J go out as work. The energy inside grows by ${num(q)} − ${num(w)} = ${num(gain)} J.`, "Back at A the energy is what it was at the start, for it belongs to the state. So these joules must leave again.", `On the way back the squeezing brings in another ${num(v)} J, and they must leave too.`, `Heat out: ${num(gain)} + ${num(v)} = ${num(answer)} J.`]
              : [`Use the first way to compare the two states: ${num(q)} J came in and ${num(w)} J went out, so B has ${num(gain)} J more inside than A.`, "That difference belongs to the two states. It is the same on the second way.", `On the second way the gas gives out ${num(v)} J of work, and the heat must bring that too.`, `Heat in: ${num(gain)} + ${num(v)} = ${num(answer)} J.`],
            sense: back ? `Check the whole round. The gas got ${num(q)} − ${num(answer)} = ${num(q - answer)} J of heat in all, and it gave ${num(w)} − ${num(v)} = ${num(w - v)} J of work.` : v > w ? "It does more work on the second way than on the first, so it needs more heat." : "It does less work on the second way than on the first, so it needs less heat.",
            proof: () => { const richer = gasGains(q, w); return back ? solve((x) => gasGains(-x, -v) + richer, 0, 9000) : solve((x) => gasGains(x, v) - richer, 0, 9000); },
          });
        }
        if (kind === 2) {
          const [engine, shares, turns] = r.pick([["A small steam engine", [0.06, 0.08, 0.1], [2, 3, 4, 5]], ["A steam engine in a museum", [0.05, 0.06, 0.08], [1.5, 2, 3]], ["The steam engine of an old boat", [0.08, 0.1, 0.12], [2, 3, 4]], ["A small gasoline engine", [0.15, 0.18, 0.2, 0.25], [10, 20, 25]]] as const);
          const q = 100 * r.int(5, 40), share = r.pick(shares), w = round(q * share, 8), out = q - w, n = r.pick(turns);
          if (!Number.isInteger(w)) return null;
          return maybeChoice(r, {
            question: `${engine} takes in ${num(q)} J of heat in each round and gives ${num(out)} J of heat to the ${engine.includes("gasoline") ? "air and the exhaust" : "cooling water"}. It makes ${num(n)} rounds in each second. What is its power?`,
            right: { value: w * n, why: `Each round leaves ${num(q)} − ${num(out)} = ${num(w)} J of work. ${num(n)} rounds a second make ${num(w * n)} J each second.` },
            wrong: [
              { value: w, why: `That is the work of one round. There are ${num(n)} of them in each second.`, mistake: "stopped-early", work: [`${num(q)} − ${num(out)} = ${num(w)} J`] },
              { value: q * n, why: "You turned all the heat into work. Most of it goes out again as heat.", mistake: "one-side-only", work: [`${num(q)} × ${num(n)} = ${num(q * n)} W`] },
              { value: out * n, why: "That is the heat which goes out each second. The work is the rest.", mistake: "work-or-waste", work: [`${num(out)} × ${num(n)} = ${num(out * n)} W`] },
              { value: (q + out) * n, why: "You added the heat that goes out. The engine loses it, so it cannot become work.", mistake: "in-or-out", work: [`${num(q)} + ${num(out)} = ${num(q + out)} J`, `${num(q + out)} × ${num(n)} = ${num((q + out) * n)} W`] },
            ],
            typed: { unit: "W", hint: "After each round the engine is as it was. So what comes in must go out. How much of it is work?" },
            solution: ["After a whole round the engine is as it was, so no energy has stayed inside.", `${num(q)} J came in and ${num(out)} J went out as heat. The rest went out as work: ${num(w)} J in each round.`, `${num(n)} rounds in a second give ${num(w)} × ${num(n)} = ${num(w * n)} J in a second, and that is ${num(w * n)} W.`],
            sense: `It turns ${num(share * 100)} percent of the heat into work. ${engine.includes("gasoline") ? "Small gasoline engines manage about that." : "Old steam engines managed about that, and Carnot's limit is far higher."}`,
            proof: () => solve((p) => { let left = 0; for (let turn = 0; turn < 10 * n; turn++) left += q - out - p / n; return left; }, 0, 1e6),
          });
        }
        const p = 10 * r.int(8, 25), h = p * r.pick([3, 3.5, 4]), min = r.pick([10, 15, 20, 30, 40, 45, 60, 90]), sport = r.pick(["cycles", "rows", "climbs stairs", "pedals on an exercise bicycle"]), kJ = ((p + h) * min * 60) / 1000;
        if (p > 160 && min > 45) return null;
        return maybeChoice(r, {
          question: `${who} ${sport} for ${min} minutes. In each second the muscles do ${p} J of work, and the body gives off ${num(h)} J of heat. How much of the energy stored in the body is used up, in kilojoules?`,
          right: { value: kJ, why: `Both leave the body: ${p} + ${num(h)} = ${num(p + h)} J each second, for ${num(min * 60)} seconds.` },
          wrong: [
            { value: ((h - p) * min * 60) / 1000, why: "You took the work away from the heat. But both of them leave the body, and the body pays for both.", mistake: "in-or-out", work: [`${num(h)} − ${p} = ${num(h - p)} J each second`, `${num(h - p)} × ${num(min * 60)} / 1,000 = ${num(((h - p) * min * 60) / 1000)} kJ`] },
            { value: (p * min * 60) / 1000, why: "That is the work alone. Most of the energy leaves as heat.", mistake: "one-side-only", work: [`${p} × ${num(min * 60)} / 1,000 = ${num((p * min * 60) / 1000)} kJ`] },
            { value: (h * min * 60) / 1000, why: "That is the heat alone. The work leaves the body as well.", mistake: "one-side-only", work: [`${num(h)} × ${num(min * 60)} / 1,000 = ${num((h * min * 60) / 1000)} kJ`] },
          ],
          typed: { unit: "kJ", hint: "Heat and work both leave the body. How much is that in each second, and how many seconds are there?" },
          solution: [`Each second ${p} J go out as work and ${num(h)} J as heat. That is ${num(p + h)} J.`, `${min} minutes are ${min} × 60 = ${num(min * 60)} seconds.`, `${num(p + h)} × ${num(min * 60)} = ${num((p + h) * min * 60)} J, or ${num(kJ)} kJ. The energy inside falls by that much, until the next meal.`],
          sense: `A slice of bread gives about 300 kJ, so this is ${kJ < 450 ? "about one slice" : `about ${num(Math.round(kJ / 300))} slices`}.`,
          proof: () => { let used = 0; for (let s = 0; s < min * 60; s++) { used += p; used += h; } return used / 1000; },
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const P = r.pick([600, 700, 800, 900, 1000, 1200, 1400]), e = r.pick([0.32, 0.35, 0.36, 0.4, 0.45]), F = r.pick([40, 50, 60, 80, 100, 120, 150, 200]), fuel = r4(P / e), waste = fuel - P, warm = (mw: number) => (mw * 1e6) / (F * 1000 * WATER), dT = warm(waste);
        if (dT < 1.5 || dT > 9) return null;
        return maybeChoice(r, {
          question: `A power plant gives ${num(P)} MW of electricity. That is ${num(e * 100)} percent of the heat of its fuel. The waste heat goes into a river that brings ${F} m³ of water each second. By how many degrees does the river warm? (1 m³ of water has 1,000 kg, and 4,200 J warm 1 kg by one degree.)`,
          right: { value: dT, why: `The fuel gives ${num(P)} / ${e} = ${n4(fuel)} MW, so ${n4(waste)} MW go into the river. Shared among ${num(F * 1000)} kg each second that is ${num(dT)} degrees.` },
          wrong: [
            { value: warm(P), why: "You warmed the river with the electricity. That energy has left through the wires. The waste is the other part.", mistake: "work-or-waste", work: [`${num(P)} × 10⁶ / (${num(F * 1000)} × 4,200) = ${num(warm(P))}`] },
            { value: warm(fuel), why: "You sent all the heat of the fuel into the river. A part of it has become electricity.", mistake: "one-side-only", work: [`${num(P)} / ${e} = ${n4(fuel)} MW`, `${n4(fuel)} × 10⁶ / (${num(F * 1000)} × 4,200) = ${num(warm(fuel))}`] },
            { value: warm(P * (1 - e)), why: `You took ${num((1 - e) * 100)} percent of the electricity. But the percent are a share of the heat of the fuel.`, mistake: "wrong-base", work: [`${num(P)} × ${num(1 - e)} = ${num(P * (1 - e))} MW`, `${num(P * (1 - e))} × 10⁶ / (${num(F * 1000)} × 4,200) = ${num(warm(P * (1 - e)))}`] },
          ],
          typed: { unit: "degrees", hint: "First: how much heat does the fuel give each second? Then: which part of it goes into the river?" },
          solution: [
            `The ${num(P)} MW are ${num(e * 100)} percent of the heat. So the fuel gives ${num(P)} / ${e} = ${n4(fuel)} MW.`,
            `By the first law the rest must go somewhere: ${n4(fuel)} − ${num(P)} = ${n4(waste)} MW go into the river, ${n4(waste * 1e6)} J each second.`,
            `Each second ${F} m³ come by, and those are ${num(F * 1000)} kg.`,
            `To warm them by one degree takes ${num(F * 1000)} × 4,200 = ${num(F * 1000 * WATER)} J.`,
            `So the river warms by ${n4(waste * 1e6)} / (${num(F * 1000 * WATER)}) = ${num(dT)} degrees.`,
          ],
          sense: dT > 3 ? "Fish would suffer from that. This is why many plants give their waste heat to the air, through cooling towers." : "That is noticeable, but a river of this size can take it.",
          // Another way: let the river warm up a little at a time until it carries off what the wires do not.
          proof: () => { let T = 0; const step = dT / 5000; while (F * 1000 * WATER * T < (P / e - P) * 1e6) T += step; return T; },
        });
      }
      if (kind === 1) {
        const M = r.pick([20, 25, 30, 40]), h = r.pick([1.5, 2, 2.5, 3]), n = r.pick([10, 20, 25, 30, 40]), m = r.pick([2, 2.5, 3, 4, 5]), work = round(n * M * g * h, 8), leak = 50 * r.int(2, Math.max(2, Math.floor((0.3 * work) / 50))), dT = (work - leak) / (m * WATER);
        if (dT < 0.1 || leak < 0.08 * work || !Number.isInteger(work)) return null;
        return maybeChoice(r, {
          question: `As Joule did, ${r.pick(PEOPLE)} lets weights of ${M} kg in all sink by ${num(h)} m, and they turn a paddle in ${num(m)} kg of water. This is done ${n} times. Meanwhile ${num(leak)} J of heat leak into the room. By how many degrees does the water warm? (4,200 J warm 1 kg by one degree.)`,
          right: { value: dT, why: `The weights do ${n} × ${M} × 9.8 × ${num(h)} = ${num(work)} J of work, and ${num(leak)} J leak away. The rest is shared among ${num(m)} kg of water.` },
          wrong: [
            { value: 0, why: "It is true that no heat went in. But the paddle did work on the water, and that warms it just as well.", mistake: "no-heat-no-change", work: ["No flame, no warming: 0 degrees"] },
            { value: work / (m * WATER), why: `You left out the leak. ${num(leak)} J did not stay in the water.`, mistake: "one-side-only", work: [`${num(work)} / (${num(m)} × 4,200) = ${num(work / (m * WATER))}`] },
            { value: (work + leak) / (m * WATER), why: "You added the leak. But this heat goes out of the water, not in.", mistake: "in-or-out", work: [`${num(work)} + ${num(leak)} = ${num(work + leak)} J`, `${num(work + leak)} / (${num(m)} × 4,200) = ${num((work + leak) / (m * WATER))}`] },
            { value: (work / n - leak) / (m * WATER), why: `You let the weights sink only once. They did it ${n} times.`, mistake: "stopped-early", work: [`${M} × 9.8 × ${num(h)} = ${num(work / n)} J`] },
          ].filter((w) => w.value >= 0),
          typed: { unit: "degrees", hint: "Work goes in, a little heat goes out. What is left stays in the water." },
          solution: [`Each time the weights do ${M} × 9.8 × ${num(h)} = ${num(work / n)} J of work on the water.`, `${n} times that is ${num(work)} J.`, `${num(leak)} J go out as heat, so ${num(work)} − ${num(leak)} = ${num(work - leak)} J stay in the water.`, `One degree costs ${num(m)} × 4,200 = ${num(m * WATER)} J, so the water warms by ${num(work - leak)} / ${num(m * WATER)} = ${num(dT)} degrees.`],
          sense: "That is very little for so much lifting. Joule needed thermometers that showed hundredths of a degree.",
          proof: () => { let U = 0; for (let i = 0; i < n; i++) for (let cm = 0; cm < h * 100; cm++) U += M * g * 0.01; for (let j = 0; j < leak; j++) U -= 1; return U / m / WATER; },
        });
      }
      const n = r.pick([0.5, 1, 2, 3, 4]), T0 = r.pick([300, 320, 350, 400, 450, 500]), fall = r.int(30, 150), W = round(fall * n * 1.5 * R, 2), dT = round(W / (n * 1.5 * R)), T = T0 - dT;
      if (T < 120) return null;
      return maybeChoice(r, {
        question: `${n === 1 ? "One mole" : `${capital(n === 0.5 ? "half a mole" : `${n} moles`)}`} of helium at ${T0} K ${n > 1 ? "are" : "is"} wrapped up, so that no heat gets in or out. The gas swells and does ${num(W)} J of work on a piston. How cold does it get? (The energy inside is 3/2 N k T, and N k is ${num(n * R)} J/K here.)`,
        right: { value: T, why: `The ${num(W)} J are taken from the energy inside. One degree is worth 1.5 × ${num(n * R)} = ${num(n * 1.5 * R)} J, so it cools by ${num(dT)} K.` },
        wrong: [
          { value: T0, why: "No heat went out, that is true. But work went out, and the gas had to pay for it with its own energy.", mistake: "no-heat-no-change", work: [`No heat, no change: ${T0} K`] },
          { value: T0 + dT, why: "You let the work go in. But the gas does the pushing, so it gets poorer and colder.", mistake: "in-or-out", work: [`${T0} + ${num(dT)} = ${n4(T0 + dT)} K`] },
          { value: dT, why: "That is by how much it cools. The question asks for the temperature at the end.", mistake: "stopped-early", work: [`${num(W)} / ${num(n * 1.5 * R)} = ${num(dT)} K`] },
        ],
        typed: { unit: "K", hint: "No heat comes in. So where does the energy for the work come from?" },
        solution: ["No heat comes in or goes out, so ΔU is the work alone, and it leaves the gas.", `The energy inside falls by ${num(W)} J.`, `For each degree the energy is 1.5 × ${num(n * R)} = ${num(n * 1.5 * R)} J, so the gas cools by ${num(W)} / ${num(n * 1.5 * R)} = ${num(dT)} K.`, `It ends at ${T0} − ${num(dT)} = ${n4(T)} K.`],
        sense: "This is stroke two of Carnot's engine. The gas gets cold without touching anything cold.",
        // Another way: follow the gas in small steps of volume, paying for each push at once.
        proof: () => { let t = T0, done = 0; const s = 1e-4; while (done < W) { const push = n * R * t * s; t -= push / (n * 1.5 * R); done += push; } return t; },
      });
    },
  },
  {
    id: "one-temperature", name: "Heat needs a colder place to go", concept: true,
    spot: "A machine runs on heat, or heat goes from a cold place to a warm one, and you are asked whether that can be.",
    teach: [
      "A mill wheel needs a stream that falls. Put the mill in the middle of a large calm lake, and there is water without end, but the wheel stands still. All the water is at one height. What you need is a lower place for it to go to.",
      "Heat is like that in one respect. The sea, the air and the ground are full of it, but if everything around is equally warm, none of it will run anywhere. An engine needs a hot place and a colder one, and it lives off the heat that goes from one to the other. (In another respect the picture is wrong. All the water arrives at the bottom of a mill. Of the heat, only a part arrives. The rest has become work.)",
      "And as water does not run uphill by itself, heat does not go from cold to hot by itself. You can carry water up with a pump, and a refrigerator carries heat up. It costs work each time.",
      "These are not two laws but one. Whoever could make heat run uphill for nothing could put it back above the engine, and it would run for ever on the heat of the sea.",
    ],
    see: {
      demo: { plot: "carnot" },
      guess: "Set the cold side to 300 K, and read off a hot side of 300 K as well. The hot place is full of heat. What share of it can become work? Then make the hot side 350 K.",
      saw: "Nothing at all, 0%, as long as both are equally warm. With only 50 K between them it is about 14%. It is the difference that drives an engine, not the heat.",
    },
    plan: [
      "Ask where the heat comes from, and at what temperature.",
      "Look for something colder where a part of it can go. If there is none, no work can be got, round after round.",
      "If heat goes from cold to hot, look for the work that pays for it.",
      "Ask whether anything else has changed for good. The law speaks of machines that come back to their start.",
    ],
    say: {
      ask: "The sea has more energy in it than all the coal on Earth. Why does no ship run on it?",
      points: ["The energy is there, so the first law is not the trouble", "The heat of the sea is all at one temperature", "An engine must give a part of its heat to something colder", "Without a colder place no heat turns into work round after round"],
      model: "The energy is there, that is true. But the water around the ship is all equally warm. An engine works only if it can take heat at a hot place and give a part of it to a colder one. Here there is nothing colder, so nothing flows, and nothing turns. If somebody pumped up cold water from far below, it would work a little.",
    },
    step: "The second law",
    before: { lesson: "conservation-of-energy", what: "that energy is never made or lost, only moved and changed" },
    make: fromCases({
      1: [
        (r) => {
          const [who, what, from] = r.pick([["A shipyard", "a ship that takes heat out of the sea, turns all of it into work and leaves a little ice behind", "sea"], ["A carmaker", "a car that takes heat out of the air around it, turns all of it into motion and leaves cold air behind", "air"], ["An energy company", "a power station that takes heat out of a large lake, turns all of it into electricity and leaves the lake a little cooler", "lake"], ["A watchmaker", "a diver's watch that takes heat out of the water around it and turns all of it into motion, so that it never needs a battery", "water"], ["A farmer", "a pump that takes heat out of the ground, turns all of it into work and never needs fuel", "ground"]] as const);
          return {
            question: `${who} announces ${what}. Nothing colder than the ${from} is needed. Which law forbids it?`,
            right: ["The second law", `All the heat comes from one temperature, and there is no colder place to give a part of it to.`],
            wrong: [["The first law, because energy is made out of nothing", `No energy is made. The work comes out of the ${from}, and the ${from} gets cooler. The books balance.`, "energy-is-enough"], ["None, it only has to be built well enough", "The limit does not depend on the building. No drawing in the world gets around it.", "better-built"], ["None, because the energy is there", "It is there, and the first law is content. But heat at a single temperature does not turn into work, round after round.", "energy-is-enough"]],
            solution: [`Check the first law. The heat comes out of the ${from}, and just as much work appears. Energy is conserved.`, "Check the second law. The machine takes heat from a single temperature and turns it all into work, again and again.", "That is exactly what the second law forbids. It needs something colder to throw a part of the heat into."],
            sense: "People have tried to build such machines for hundreds of years. Not one has worked.",
            because: `If it worked, you could use its work to rub something hot, and heat would have gone from the cooler ${from} to a hot thing by itself. That never happens.`,
          };
        },
        (r) => {
          const [thing, place, end] = r.pick([["A cup of tea at 60 °C", "a room at 20 °C", "the tea begins to boil"], ["A bowl of soup at 50 °C", "a kitchen at 22 °C", "the soup begins to boil"], ["A stone at 40 °C", "a pond at 15 °C", "the stone gets as hot as an iron"], ["A warm bath at 38 °C", "a bathroom at 22 °C", "the bath gets too hot to sit in"]] as const), where = place.split(" at ")[0].replace(/^a /, "");
          return {
            question: `${thing} is in ${place}. Could heat go by itself from the ${where} into it, until ${end} and the ${where} is a little cooler?`,
            right: ["No, heat never goes from cold to hot by itself", "It goes the other way: the warm thing cools, and the place around it warms a little."],
            wrong: [["Yes, if one waits long enough, since no energy is lost", "It is true that no energy would be lost. But however long you wait, it goes the other way.", "energy-is-enough"], [`No, because there is not enough energy in the ${where}`, `There is plenty. Even the air of one room gives up about 60,000 J when it cools by one degree. Energy is not the trouble.`, "energy-is-enough"], ["Yes, if the walls around it are made of the right stuff", "A good wall can only make the cooling slower. It cannot turn it around.", "better-built"]],
            solution: ["Ask which of the two is hotter.", `The ${where} is cooler, so heat would have to go from cold to hot.`, "By itself it never does. The second law forbids it, although the energy would come out right."],
            sense: "You have seen hundreds of warm things cool down, and not one of them heat up by itself.",
            because: "If it could happen, an engine could run between the two afterward, and in the end heat from one temperature would have become work.",
          };
        },
        (r) => {
          const [device, cool, why] = r.pick([["a freezer run with its door wide open", "It gets cooler, because the freezer makes cold", "The freezer makes no cold. It takes heat in at the front and gives it out at the back, into the same room."], ["an air conditioner run that stands in the middle and has no pipe to the outside", "It gets cooler, because the machine makes cold air", "It blows cool air out at one side and hot air at the other, into the same room."], ["a large fan run at full speed", "It gets cooler, because moving air is cold", "Moving air feels cool because it dries your skin and carries heat away from it. The air itself does not get colder."], ["a refrigerator run with its door closed", "It gets cooler, because a refrigerator is a cold thing", "It is cold inside. The heat that it takes from there comes out at the back, into the room."]] as const), who = r.pick(PEOPLE);
          return {
            question: `${who} closes all doors and windows of a well wrapped room and lets ${device} for a few hours. What happens to the air in the room?`,
            right: ["It gets warmer", "Electricity goes in all the time, it all ends up as heat, and nothing gets out."],
            wrong: [[cool, why, "cold-flows"], ["It stays as it is, because the machine only moves things around", "It does move things around, but it also uses electricity. That energy stays in the room as heat.", "one-side-only"]],
            solution: ["Draw a line around the whole room and ask what crosses it.", "No heat gets out, for the room is well wrapped. Electrical energy goes in through the wire.", "So the energy in the room grows, and it ends up as warmth."],
            sense: "Feel the motor of any such machine after an hour. It is warm.",
            because: "The machine itself is the same after each round, so it keeps nothing. What the wire brings must be in the room.",
          };
        },
        (r) => {
          const q = r.pick([50, 100, 200, 500, 1000]);
          return {
            question: `A machine goes round after round and is unchanged after each one. Which of these can it do with no other change anywhere?`,
            right: [`Turn ${num(q)} J of work into ${num(q)} J of heat`, "Any brake does it. Work can always become heat, all of it, at any temperature."],
            wrong: [[`Turn ${num(q)} J of heat from a warm lake into ${num(q)} J of work`, "The energy comes out right. But this is heat from a single temperature that becomes work, and that is forbidden.", "energy-is-enough"], [`Bring ${num(q)} J of heat from a cold cellar into a warm room`, "A pump can do it, but only if work goes in. That would be another change.", "energy-is-enough"]],
            solution: ["All three keep the energy, so the first law does not decide.", "Heat into work, all of it, from one temperature: Kelvin's form of the second law forbids that.", "Heat from cold to hot with nothing else: Clausius's form forbids that.", "Work into heat is what every brake does. That is allowed."],
            sense: "It is a one-way street. Rubbing your hands warms them, and warm hands do not start to rub by themselves.",
            because: "Rub two sticks together: they are the same sticks afterward, and all your work has become heat.",
          };
        },
      ],
      2: [
        (r) => {
          const q = 50 * r.int(2, 18), gas = r.pick(["A gas", "Some helium", "Some air", "A thin vapor"]);
          return {
            question: `${gas} in a cylinder stands on a warm plate and swells slowly. Its temperature stays the same. It takes in ${num(q)} J of heat from the plate and does ${num(q)} J of work on the piston. All the heat has become work. Is the second law broken?`,
            right: ["No, because the gas now takes up more room than before", "Something else has changed. You can do this once. To do it again you must squeeze the gas back, and that costs work."],
            wrong: [["Yes, because heat of one temperature has all become work", "The law has two more words: with no other change. Here the gas has changed, it is spread out now.", "one-side-only"], [`No, because the gas has lost ${num(q)} J of its own energy`, `It has given ${num(q)} J of work, but it has also taken in ${num(q)} J of heat. Its energy is the same as before.`, "one-side-only"], ["Yes, and this shows that a good engine can turn all heat into work", "An engine has to go round. When it squeezes the gas back, it has to pay, and then heat goes out as well.", "better-built"]],
            solution: [`The first law: ${num(q)} J in, ${num(q)} J out, so the energy inside has not changed. That fits the steady temperature.`, "The second law speaks of heat that becomes work with no other change anywhere.", "Here something else has changed: the gas takes up more room. It has spent something that it does not get back for free.", "So the law is not broken. An engine has to come back to its start, and this gas has not."],
            sense: "It is like living on your savings for a month. It works once.",
            because: "The entropy of the plate has gone down, and that of the spread-out gas has gone up by just as much. The total has not fallen.",
          };
        },
        (r) => {
          const p = r.pick([33, 35, 38, 40, 42, 45]), place = r.pick(["a river", "the sea", "the air above its cooling towers", "a lake"]);
          return {
            question: `A power station turns ${p} percent of its heat into electricity and gives the rest to ${place}. A letter in the newspaper says: "Better engineers would keep all that heat in and make electricity out of it too." What do you answer?`,
            right: ["An engine has to give some of its heat to a colder place, or it cannot run round after round", "How much, the two temperatures decide. A better plant gives away less, but never nothing."],
            wrong: [["The letter is right, it is only a question of money and skill", "Skill brings a plant nearer to its limit. The limit itself is set by the two temperatures, and it is far below 100 percent.", "better-built"], ["If all the heat became electricity, energy would be made out of nothing", "No, the sum would come out right: all the heat in, just as much electricity out. It is the other law that forbids it.", "energy-is-enough"], ["The heat that goes out has done its work and has no energy left", "It still has all its joules. What it lacks is a still colder place that it could run to.", "energy-is-enough"]],
            solution: ["The first law would allow it: heat in, the same amount of electricity out.", "But then heat of a single temperature would become work with no other change, and the second law forbids that.", "So some heat must go to a colder place. The best share is 1 − T₂/T₁, and it is less than 1 as long as the cold side is above absolute zero."],
            sense: "Not one engine in the world runs without something to cool it: a radiator, a river, or the open air.",
            because: "After each round the steam must be water again, or the next round cannot begin. And steam turns to water only if it can give away heat.",
          };
        },
        (r) => {
          const q = r.pick([100, 200, 400, 500, 1000]), share = r.pick([0.2, 0.25, 0.3, 0.4]), w = q * share;
          return {
            question: `An engine takes ${num(q)} J of heat from a hot block, gives ${num(w)} J of work and puts ${num(q - w)} J of heat into a cold block. Suppose that heat could creep back from the cold block to the hot one by itself. What could you do then?`,
            right: [`Turn ${num(w)} J of heat from the hot block into work, with no other change`, `The ${num(q - w)} J creep back, the cold block is as before, and the hot one has lost only what became work.`],
            wrong: [[`Make ${num(w)} J of energy out of nothing`, `The work is paid for. The hot block gives ${num(q)} J, gets ${num(q - w)} J back, and is ${num(w)} J poorer.`, "energy-is-enough"], [`Turn all ${num(q)} J into work in a single round`, `One round still gives only ${num(w)} J. But the ${num(q - w)} J are back on the hot side and can be used again.`, "heat-passes-through"], ["Nothing new, because the heat that creeps back has done its work", `Heat does not remember what it has done. Back in the hot block, these ${num(q - w)} J are as good as any others.`, "heat-passes-through"]],
            solution: [`After one round the cold block has ${num(q - w)} J more. Let them creep back. Now the cold block is as it was.`, `The hot block has given ${num(q)} J and got ${num(q - w)} J back, so it has lost ${num(w)} J.`, `These ${num(w)} J have become work, and nothing else has changed.`, "That is just what Kelvin's form of the second law forbids. So heat cannot creep back by itself."],
            sense: "This is how one sees that the two forms of the law are the same law.",
            because: "Draw a line around the cold block and the engine together. In the end only the hot block and the work are outside, so the one has paid for the other.",
          };
        },
        (r) => {
          const [machine, cold, warm] = r.pick([["A refrigerator", "the cold milk", "the warm kitchen"], ["An air conditioner", "a cool bedroom", "the hot street"], ["A heat pump", "a cold garden", "a warm living room"], ["A freezer", "frozen peas", "the kitchen"], ["The cooling machine of an ice rink", "the ice", "the air outside"]] as const);
          return {
            question: `${machine} brings heat from ${cold} into ${warm}. But heat never goes from cold to hot by itself. How do the two fit together?`,
            right: ["It does not happen by itself, because a motor does work", "The law forbids it only when nothing else changes. Here work goes in and ends up as heat."],
            wrong: [["The machine moves no heat. It makes cold out of electricity", "Then nothing would be warm at the other end. But feel the grille: the heat comes out there.", "cold-flows"], ["The law does not hold for well-built machines", "It holds for every machine. Pull the plug, and the heat runs the usual way again.", "better-built"], ["They do not fit. No energy is lost, and that is what counts", "Energy is not lost, but that is only the first law. The second one is kept because work goes in.", "energy-is-enough"]],
            solution: ["The law says: heat never goes from cold to hot by itself, with no other change anywhere.", "Here there is another change. A motor puts work in, and this work ends up as heat at the warm end.", "So nothing is broken. We pay for carrying the heat uphill."],
            sense: "Pull the plug, and sooner or later all the heat has gone back.",
            because: "Count the entropy. The warm end gets the heat from the cold place and the work as well, and that is enough to make up for what the cold place has lost.",
          };
        },
        (r) => {
          const [device, part] = r.pick([["A small fan stands on a hot stove. It makes its own electricity from the hot foot and the cool fins, and it turns", "the foot and the fins are"], ["A wheel with spokes of rubber turns while a lamp warms its right half", "both halves are"], ["A toy steam engine runs as long as its boiler is hot and its condenser is cool", "the boiler and the condenser are"]] as const);
          return {
            question: `${device}. Now somebody puts the whole thing into an oven where everything is equally hot. What does it do?`,
            right: ["It stands still", `Now ${part} equally hot. Heat has nowhere to go, so nothing drives it.`],
            wrong: [["It runs faster, because it gets more heat", "There is more heat, but it does not flow. An engine lives off the difference and not off the heat.", "energy-is-enough"], ["It runs as before, because one part is still as hot", "The hot part alone does not drive it. It needs a cooler part as well.", "one-side-only"]],
            solution: ["Ask what drove it before: heat went in at the hot part and out at the cooler part.", `In the oven ${part} equally hot, so no heat flows from one to the other.`, "Without that flow there is no work. It stops."],
            sense: "In the same way a power station on the hot planet Venus would need something cooler than Venus.",
            because: "If it still ran, it would turn heat of one temperature into work with nothing else changed, which the second law forbids.",
          };
        },
      ],
      3: [
        (r) => {
          const w = r.pick([20, 30, 50, 80, 100]);
          return {
            question: `A perfect engine runs between a hot and a cold block. All its work, ${w} J in each round, drives a perfect heat pump between the same two blocks. What has happened after a hundred rounds?`,
            right: ["Nothing at all: both blocks are as they were, and no work is left over", "The pump puts back exactly what the engine took, since a perfect engine run backward has the same numbers."],
            wrong: [["The hot block is hotter, because a pump brings more than one joule for each joule of work", "It does. But the engine has taken more than one joule from the hot block for each joule of work, just as many.", "one-side-only"], ["Work is left over, because both machines are perfect", "If any were left over, it would be heat from the cold block turned into work. Perfect means that nothing is wasted, not that something is gained.", "better-built"]],
            solution: ["Write the engine's round with letters: Q₁ out of the hot block, Q₂ into the cold one, W of work.", "The pump is the same thing backward: W goes in, Q₂ comes out of the cold block, Q₁ goes into the hot one.", "Each arrow has its partner. In total nothing has moved, and nothing is left over."],
            sense: "With real machines it would be worse. The blocks would slowly come together, and the thing would stop.",
            because: "If the hot block gained heat in this way, it could only come from the cold one, and heat would have gone uphill with no work from outside.",
          };
        },
        (r) => {
          const q = r.pick([50, 80, 100, 200, 500]), [cold, hot, tool] = r.pick([["a cold lake", "the hot stove", "a brake that rubs on a hot stove"], ["the winter air", "the hot water", "a paddle that stirs a pot of hot water"], ["the sea", "the glowing plate", "a file that rubs on a glowing iron plate"]] as const), source = cold.replace(/^a /, "the ");
          return {
            question: `Suppose there were a machine that took ${q} J of heat from ${cold} and turned it into ${q} J of work, with no other change. You drive ${tool} with this work. What has happened in all?`,
            right: [`${q} J of heat have gone from ${source} to ${hot}, and nothing else has changed`, "The work was made and used up again on the way. What remains is heat that went from cold to hot."],
            wrong: [[`${q} J of energy have been made`, `The energy at the hot place is the same that the cold place has lost. The books balance.`, "energy-is-enough"], [`${capital(source)} has lost ${q} J, and there are ${q} J of work left`, "The work is gone. The rubbing or stirring has turned it into heat.", "one-side-only"], ["Nothing, for the heat is back where it came from", "It is not where it came from. It was taken at a cold place and turned up at a hot one.", "heat-passes-through"]],
            solution: [`The machine takes ${q} J from ${source} and hands over ${q} J of work.`, `Rubbing or stirring turns all of the work into heat, and it does not matter how hot the place is. So ${q} J arrive at ${hot}.`, "The work is used up again. The only change left is that heat has gone from cold to hot.", "Clausius's form of the law forbids that. So if Kelvin's form fails, that of Clausius fails too."],
            sense: "Heating with friction works at any temperature. A brake disk can glow.",
            because: "Draw a line around the machine and the tool together. All that crosses it is heat, in on the cold side and out on the hot side.",
          };
        },
        (r) => {
          const [who, p] = r.pick([["A cyclist", 25], ["A rower", 22], ["A horse in front of a plow", 24], ["A mountain climber", 25]] as const);
          return {
            question: `${who} turns about ${p} percent of the energy of food into work. The body is at 37 °C and the air at 20 °C. A perfect engine between these two temperatures turns only 5.5 percent of its heat into work. Is the second law broken?`,
            right: ["No, because muscles do not turn heat into work", "The limit is for heat that becomes work. Muscles use the chemical energy of the food directly."],
            wrong: [["Yes, but the law does not hold for living things", "It holds for everything. Nobody has found an animal that lives off the warmth of its surroundings.", "better-built"], [`No, because ${100 - p} percent are thrown away, and that is more than 5.5`, `The limit is about the part that becomes work. ${p} percent is far above 5.5, so for an engine that runs on heat it would be forbidden.`, "work-or-waste"], ["No, because the energy of the food is conserved", "It is, but that is only the first law. The question is why the second one does not object.", "energy-is-enough"]],
            solution: ["Work out the limit: 1 − 293/310 is 0.055, or 5.5 percent.", "It holds for a machine that takes in heat at the hot temperature and gives the rest off at the cold one.", "A muscle does not do that. It turns chemical energy into work without making heat of it first.", "So it is not a heat engine, and this limit does not concern it."],
            sense: `If muscles were heat engines, they would have to be about ${num(293 / (1 - p / 100) - 273, 2)} °C hot to reach ${p} percent.`,
            because: "The same is true of a battery with a motor. It turns most of its energy into work, although everything in it is at room temperature.",
          };
        },
        (r) => {
          const [hot, cold] = r.pick([["a large tank of hot water", "a tank of cold water"], ["a hot block of iron", "a cold block of iron"], ["a pool from a hot spring", "a pool of melted snow"]] as const);
          return {
            question: `A perfect engine runs between ${hot} and ${cold}. Nobody heats the one or cools the other. What happens in the long run?`,
            right: ["The two come to the same temperature, and the engine stops", "It takes heat from the one and gives a part of it to the other. When both are equally warm, nothing drives it."],
            wrong: [["It runs for ever, because no energy is lost", "No energy is lost, but the difference in temperature is used up, and that is what drives it.", "energy-is-enough"], ["It runs until the hot one has given all its heat and is at absolute zero", "It stops much earlier. As soon as both are equally warm, no more heat flows.", "energy-is-enough"], ["The cold one stays as it is, because a perfect engine turns the heat into work", "A perfect engine gives off heat too, the share T₂/T₁. So the cold one warms up.", "work-or-waste"]],
            solution: ["Each round takes some heat out of the hot one, so it cools.", "Each round puts some heat into the cold one, so it warms.", "The two temperatures come together, and the share 1 − T₂/T₁ gets smaller and smaller.", "When they are equal the share is zero, and the engine stands still."],
            sense: "There is still a great amount of energy in both. None of it can be used without a third, colder place.",
            because: "If it ran on after that, it would turn heat of a single temperature into work.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), box = r.pick(["a refrigerator", "a radio", "an electric fan", "an electric train"]);
          return {
            question: `${who} builds a room that lets nothing in or out, neither heat nor work. In it a big battery runs ${box} for a day. What is true about the room afterward?`,
            right: ["It has as much energy as before, but less work can be got out of it", "Nothing crossed the walls, so the energy is the same. The battery is empty, and its energy has become warmth that is the same everywhere."],
            wrong: [["It has less energy, because the battery is empty", "The energy that was in the battery is still in the room, as warmth. Nothing could get out.", "one-side-only"], ["Everything is as good as before, because the energy is the same", "The energy is the same. But try to drive a motor with a room that is equally warm everywhere.", "energy-is-enough"]],
            solution: ["The first law: nothing goes in or out, so the energy in the room stays the same.", "But where is it now? It was in the battery, and now it is warmth, spread evenly over the room.", "The second law: warmth at one temperature cannot be turned into work without something colder.", "So the energy is all there, and the use is gone."],
            sense: "When people speak of using up energy, this is what they mean. The joules stay. The chance to do something with them goes.",
            because: "The total entropy of the room has grown, and in a closed room it cannot go down again. So there is no way back to a full battery.",
          };
        },
      ],
    }),
  },
  {
    id: "no-better-engine", name: "Nothing beats a perfect engine", concept: true,
    spot: "Two engines are compared, or somebody wants to do better by another filling, another size or finer building. Or you are asked what makes an engine perfect.",
    teach: [
      "Think of two offices that change money, and neither takes a fee. If one gave you a little more for your dollars than the other, you could change at the one, change back at the other, and go round and round getting richer out of nothing. So two offices without a fee must have the same rate.",
      "Engines are like that. One without a fee is one that can run both ways: no rubbing, and no heat falling through a difference of temperature on its way in or out. Forward it changes heat into work. Backward it changes work into heat at the same rate.",
      "Now say that some engine gave more work from the same heat. Let it drive the perfect one backward. The hot side would get back all it had given, and work would be left over, round after round, out of the cold side alone. That is the machine the second law forbids. So nobody beats the engine that can run both ways, and two such engines are always equal. Steam or air, large or small, makes no difference to the share.",
    ],
    see: {
      demo: { plot: "carnotcycle" },
      guess: "The second slider makes the first stroke longer, so the gas takes up more heat in each round. Pull it from 1.5 to 3. Will a larger share of the heat become work?",
      saw: "The loop gets much fatter, with more heat in and more work out. But the share stays at 33% all the way. Only the temperature of the cold side moves it.",
    },
    plan: [
      "Ask what the question compares: work in each round, or work from each joule of heat.",
      "For the share, look at the two temperatures and at nothing else.",
      "Look for waste: something that rubs, or heat that crosses a difference in temperature.",
      "To test a claim, let the better engine drive the perfect one backward, and see where the extra work comes from.",
    ],
    say: {
      ask: "Could somebody invent a stuff that makes a better engine than steam does?",
      points: ["A better real engine, yes, one with less friction and less waste", "But every perfect engine between the same two temperatures gives the same", "A better one could drive another backward and make work out of the cold side alone", "So only the temperatures can raise the limit"],
      model: "A better real engine, perhaps, because real ones lose a lot to friction and to heat that falls through a difference. But the limit cannot be moved by any stuff. If one perfect engine beat another, I could let it drive the other one backward and have work left over that came out of the cold side alone. That never happens. A higher limit needs hotter steam or a colder river.",
    },
    step: "Nobody can beat it",
    make: fromCases({
      1: [
        (r) => {
          const STUFF = [["steam", "it takes up so much heat when it boils", "Then it takes in more heat in each round, and it gives more work in each round. From the same 1,000 J it is the same."], ["helium", "its atoms are light and quick", "Quick atoms may allow more rounds in a minute. They do not change the share."], ["carbon dioxide", "its molecules are heavy and push harder", "At the same temperature all molecules push alike. And even a stronger push would only mean more heat in and more work out."], ["rubber bands", "they pull harder the hotter they are", "They do, and that is why they can drive an engine at all. The share is the same as for a gas."], ["ammonia vapor", "it swells so much when it boils", "More swelling means more work in each round, and more heat in as well. The share stays."], ["air", "it can be squeezed so easily", "Then it takes less work to squeeze it, and it also gives less when it swells. The share stays."]] as const;
          const [a, b] = r.some(STUFF, 2), hot = r.pick([450, 500, 600, 700]), cold = r.pick([280, 290, 300]);
          return {
            question: `Two perfect engines run between ${hot} K and ${cold} K. One works with ${a[0]}, the other with ${b[0]}. Which one gets more work out of 1,000 J of heat?`,
            right: ["Neither, they get the same", `The filling does not matter. Both turn the share 1 − ${cold}/${hot} into work.`],
            wrong: [[`The one with ${a[0]}, because ${a[1]}`, a[2], "better-built"], [`The one with ${b[0]}, because ${b[1]}`, b[2], "better-built"]],
            solution: ["Both engines are perfect, so both can run backward.", "If one were better, it could drive the other backward, and work would be left over that came from the cold side alone.", "The second law forbids that, so they are equal."],
            sense: "That is the strength of Carnot's argument. It never asks what is inside.",
            because: "The rule for the share, 1 − T₂/T₁, has two temperatures in it and no property of any stuff.",
          };
        },
        (r) => {
          const k = r.pick([5, 10, 20, 100]), who = r.pick(PEOPLE);
          return {
            question: `${who} compares two perfect engines that run between the same two temperatures. The cylinder of the large one holds ${k} times as much gas as that of the small one. What is different?`,
            right: ["The large one gives more work in each round, but the same work from each joule of heat", `It takes in ${k} times the heat and gives ${k} times the work, so the share is the same.`],
            wrong: [["The large one turns a larger share of its heat into work", `It gives ${k} times the work, but it also takes ${k} times the heat.`, "better-built"], ["Nothing, both give the same work in each round", `The share is the same, but the large one starts with ${k} times the heat.`, "one-side-only"]],
            solution: [`Think of the large engine as ${k} small ones side by side.`, `Together they take ${k} times the heat and give ${k} times the work.`, "The work from one joule of heat is the same for all of them."],
            sense: "A large power station is not better than a small one because it is large. It is often better because it can use hotter steam.",
            because: `The area of the loop grows ${k} times, and so does the heat of the first stroke. Divide the one by the other, and the ${k} is gone.`,
          };
        },
        (r) => {
          const [good, reason] = r.pick([["A gas swells slowly on a plate that is only a hair warmer than the gas", "Make the plate a hair cooler, and the gas shrinks and gives the heat back."], ["Two equal weights hang over a wheel that turns without friction, and one side slowly sinks", "Add a grain of sand on the other side, and it goes back."], ["Ice at 0 °C slowly melts in air that is a hair warmer than 0 °C", "Make the air a hair cooler than 0 °C, and the water freezes again."], ["A wrapped-up gas slowly pushes out a piston that presses back almost as hard", "Press a hair harder, and it goes back in and is as warm as before."]] as const);
          const bad = r.some([["Hot gas is put on a cold plate and cools", "The heat falls through a large difference. A tiny change does not send it back."], ["A box slides over the floor and comes to rest", "Its motion has become warmth, and no tiny push brings that back."], ["Ice cubes melt in hot tea", "Cool the tea by a hair, and they still melt."], ["A gas rushes into an empty box", "Pushing back a little does not bring it home. It must be squeezed all the way."], ["Milk is stirred into coffee", "Stirring backward does not take it out again."]] as const, 2);
          return {
            question: "Which of these could be turned around by a tiny change?",
            right: [good, `${reason} That is what we call reversible.`],
            wrong: bad.map(([text, why]) => [text, `${why} No energy is lost here, but the chance to get work is.`, "energy-is-enough"] as [string, string, string]),
            solution: ["Ask of each one: if I change something by a hair, does it run the other way?", "Where something rubs, mixes, or lets heat fall through a difference, it does not.", `${good}: here a hair is enough.`],
            sense: "In a perfect engine every step must be of this kind.",
            because: "Only here do the two sides almost balance, warmth against warmth or push against push. Where they are far from balance, there is one direction only.",
          };
        },
        (r) => {
          const [hot, cold] = r.pick([[600, 300], [500, 300], [800, 300], [900, 300], [750, 300], [400, 280]] as const), limit = Math.round(100 * (1 - cold / hot)), claim = limit + r.pick([4, 6, 8, 10, 15]), seller = r.pick(["A salesman offers", "An advertisement praises", "An inventor shows", "A website sells"]);
          return {
            question: `${seller} an engine that takes in heat at ${hot} K, gives off heat at ${cold} K, and turns ${claim} percent of the heat into work. What do you say?`,
            right: ["It cannot be true", `The limit for these temperatures is 1 − ${cold}/${hot}, which is ${limit} percent. No engine gets above it.`],
            wrong: [["It may be true if it is built with great care", `Care brings an engine nearer to ${limit} percent. Nothing brings it above.`, "better-built"], ["It cannot be true, because energy would be made", `No energy would be made: ${claim} percent as work and ${100 - claim} percent as heat are 100. It is the second law that is broken.`, "energy-is-enough"], [`It may be true, because even ${claim} percent is less than the whole`, "The first law asks only for less than the whole. The second asks for more.", "energy-is-enough"]],
            solution: [`Find the limit: 1 − ${cold}/${hot} is ${limit} percent.`, `${claim} percent is more than that.`, "Such an engine could drive a perfect one backward and make work out of the cold side alone. So it cannot exist."],
            sense: "You need not look at the drawings. The two temperatures are enough.",
            because: `Count the entropy for 100 J. ${100 - claim} J given off at ${cold} K carry less entropy than 100 J bring in at ${hot} K, so the total would fall.`,
          };
        },
      ],
      2: [
        (r) => {
          const Q = r.pick([100, 200, 500, 1000]), ours = r.pick([0.2, 0.25, 0.3, 0.4]) * Q, extra = r.pick([0.05, 0.08, 0.1]) * Q, w = num(ours), theirs = num(ours + extra), d = num(extra);
          return {
            question: `A perfect engine turns ${w} of ${num(Q)} J into work. Somebody claims to get ${theirs} J from the same ${num(Q)} J. So let the new engine drive the perfect one backward, and ${d} J of work are left over in each round. Where would they have to come from?`,
            right: ["From the cold place", `It would get ${num(Q - ours - extra)} J and give ${num(Q - ours)} J, so it loses ${d} J in each round.`],
            wrong: [["From the hot place", `It gives ${num(Q)} J to the one engine and gets ${num(Q)} J back from the other. It loses nothing.`, "one-side-only"], ["From nowhere, energy would be made", `Energy is conserved here: the cold place loses the ${d} J. That is why the first law does not catch the claim.`, "energy-is-enough"], ["From the better building of the new engine", "Building is no source of energy. The joules must come out of something.", "better-built"]],
            solution: [`The new engine takes ${num(Q)} J from the hot place, gives ${theirs} J of work and leaves ${num(Q - ours - extra)} J at the cold place.`, `The perfect one, run backward, needs ${w} J of work, takes ${num(Q - ours)} J from the cold place and puts ${num(Q)} J into the hot one.`, `The hot place is as before. The cold place has lost ${num(Q - ours)} − ${num(Q - ours - extra)} = ${d} J.`, "So heat of a single temperature would have become work. The second law forbids it, and the claim is false."],
            sense: "The numbers do not matter. Any extra work at all would have to come out of the cold place.",
            because: "The two engines are unchanged after each round and the hot place is too. Only the cold place is left to pay.",
          };
        },
        (r) => {
          const Q = r.pick([100, 200, 1000]), best = r.pick([0.3, 0.4, 0.5]) * Q, less = r.pick([0.05, 0.08, 0.1]) * Q, real = best - less;
          return {
            question: `A perfect engine gets ${num(best)} J of work out of ${num(Q)} J of heat. A real one between the same two places gets only ${num(real)} J, because it rubs a little. Where are the missing ${num(less)} J?`,
            right: ["In the cold place, as extra waste heat", `The real engine gives off ${num(Q - real)} J there and the perfect one only ${num(Q - best)} J.`],
            wrong: [["Nowhere, friction has destroyed them", "Friction destroys no energy. It turns work into heat.", "energy-is-enough"], ["Still in the hot place", `Both engines take the same ${num(Q)} J out of it.`, "one-side-only"], ["In the engine, which gets hotter from round to round", "After each round the engine is as it was. What it does not give as work it must give off as heat.", "heat-passes-through"]],
            solution: [`Both take in ${num(Q)} J.`, "After a whole round nothing stays in the engine. So what does not come out as work comes out as heat.", `The real one gives off ${num(Q)} − ${num(real)} = ${num(Q - real)} J, which is ${num(less)} J more than the perfect one.`],
            sense: "The joules are all still there. But in the cold place no engine can use them any more.",
            because: "Touch the bearings of a running engine. They are warm, and the cooling water carries that warmth away.",
          };
        },
        (r) => {
          const down = r.chance(0.5);
          return {
            question: down
              ? "In Carnot's round the gas has swollen on the hot plate. Before it may touch the cold plate, it is wrapped up and swells some more. Why is it not put on the cold plate at once?"
              : "In Carnot's round the gas has been squeezed on the cold plate. Before it may touch the hot plate, it is wrapped up and squeezed some more. Why is it not put on the hot plate at once?",
            right: ["Heat would rush through the difference in temperature and drive nothing", down ? "Wrapped up, the gas cools by pushing the piston. So its warmth becomes work and does not just run away." : "Wrapped up, the gas gets warm by being squeezed. Then it touches the hot plate without any rush."],
            wrong: [[down ? "The cold would get into the gas and stop the engine" : "The cold gas would cool the hot plate too much", down ? "Nothing cold goes into the gas. Heat goes out of it, and the trouble is that this heat does no work on the way." : "The plate is so large that it stays hot. The trouble is that the heat does no work on its way into the gas.", "cold-flows"], ["The gas has to keep its heat for the whole round", "Heat is not stored in the gas. Even in the perfect engine it gives some off in every round.", "heat-passes-through"], ["Then the energy would not come out right", "It would, in any case. The first law does not mind when heat runs from hot to cold.", "energy-is-enough"]],
            solution: ["Heat that crosses a difference in temperature could have driven an engine on the way. If it only runs across, that chance is gone.", "So in a perfect engine only things of equal temperature may touch.", down ? "The gas is hot and the plate is cold. By swelling, wrapped up, the gas cools down to the plate first." : "The gas is cold and the plate is hot. By being squeezed, wrapped up, the gas warms up to the plate first."],
            sense: "Such a step cannot be turned around by a tiny change, and that is the mark of waste.",
            because: "Try to run the round backward. Heat would have to go from the cold thing to the hot one at this point, and it will not.",
          };
        },
        (r) => {
          const [change, why] = r.pick([["Steam that is 50 K hotter", "A higher T₁ makes T₂/T₁ smaller, so a larger share can become work."], ["Cooling water that is 15 K colder", "A lower T₂ makes T₂/T₁ smaller, so a larger share can become work."]] as const);
          const bad = r.some([["Bearings that rub less", "That brings the plant nearer to its limit. The limit stays where it is."], ["A boiler twice as large", "Then twice the heat goes in and twice the work comes out. The share does not change."], ["Another vapor instead of steam", "The limit is the same for every filling."], ["Turbines that turn faster", "They may give more power, but not a higher limit for the share."], ["Coal of a better kind that is burned at the same steam temperature", "Better coal gives more heat for each ton. The share of the heat that can become work is the same."]] as const, 2);
          return {
            question: `A coal power plant works with steam at ${r.pick([800, 820, 850])} K and a river at ${r.pick([285, 290, 295, 300])} K. Which of these raises the highest share of the heat that any engine could turn into work there?`,
            right: [change, why],
            wrong: bad.map(([text, w]) => [text, w, "better-built"] as [string, string, string]),
            solution: ["The highest possible share is 1 − T₂/T₁.", "Nothing but the two temperatures stands in it.", "So look for the change that moves one of the temperatures. All the others can only bring the plant nearer to the limit, or make it larger."],
            sense: "That is why engineers look for steels that stand hotter steam, and why plants work a bit better in winter.",
            because: "For every other change Carnot's argument stays the same word for word, and so does its result.",
          };
        },
      ],
      3: [
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} asks: "If a perfect engine is the best one, why does nobody build one, or at least come very near to it?" What is the best answer?`,
            right: ["It would give almost no power", "In it heat crosses only between things of nearly equal temperature, and there it hardly flows. One round would take for ever."],
            wrong: [["It would turn almost none of its heat into work", "The share would be the best there is. But a large share of heat that comes in very slowly is little work in each second.", "one-side-only"], ["Nobody has found the right gas for it yet", "The gas does not matter. Any filling would do.", "better-built"], ["It would make more energy than it takes in, and that is forbidden", "It gives less work than the heat it takes in, and the rest goes to the cold side. It breaks no law.", "energy-is-enough"]],
            solution: ["Perfect means: no friction, and heat crosses only where the temperatures are nearly equal.", "But heat flows quickly only when there is a good difference. With a hair's difference it creeps.", "So the engine turns very slowly, and work in each second, the power, is almost nothing.", "Real engines give up a part of the share to get more power."],
            sense: "A car needs its work now and not next year.",
            because: "Think of a kettle on a plate that is only a hair warmer than the water. No heat is wasted, but you wait for ever for your tea.",
          };
        },
        (r) => {
          const leak = r.pick(["a copper rod that touches the hot block and the cold block", "a thin metal wall between the hot steam and the cooling water", "hot air that streams from the hot block to the cold one"]);
          return {
            question: `A perfect engine runs between a hot and a cold block. Beside it there is ${leak}. What does that do to the work you get from each joule that leaves the hot block?`,
            right: ["It gets less, although the engine is still perfect", "Some joules now go past the engine and drive nothing."],
            wrong: [["Nothing changes, because the engine is still perfect", "The engine is. But not every joule goes through it any more.", "one-side-only"], ["It gets more, because more heat reaches the cold side", "Heat that reaches the cold side has not become work. More of it there means more waste.", "work-or-waste"], ["It gets less, because the leak destroys energy", "The energy all arrives in the cold block. It is only that no work was got from it.", "energy-is-enough"]],
            solution: ["Follow the joules that leave the hot block. There are two ways for them now.", "Through the engine: the share 1 − T₂/T₁ becomes work.", "Past the engine: they fall from hot to cold and drive nothing.", "So from all of them together you get a smaller share."],
            sense: "This is why hot pipes in a power plant are wrapped so thickly.",
            because: "The leak cannot be turned around by a tiny change, so the whole arrangement is not reversible, and only reversible ones reach the limit.",
          };
        },
        (r) => {
          const hot = r.pick([300, 400, 600, 1000]);
          return {
            question: `By the rule, a perfect engine between ${hot} K and a cold side at absolute zero would turn all its heat into work. Why does that not give us an engine without any waste?`,
            right: ["No cold side can be brought to absolute zero", "One can come as near as one likes, but each step of cooling gets less done than the one before. That follows from the third law."],
            wrong: [["We only need better refrigerators", "Clouds of atoms have been cooled to below a billionth of a degree. But zero itself no refrigerator can reach, however well it is built.", "better-built"], ["Even at absolute zero half of the heat would be wasted", "The rule says that the waste is T₂/T₁ of the heat, and with T₂ = 0 that is nothing. The trouble is to have such a cold side.", "work-or-waste"], ["Energy would then be made out of nothing", "No, all the heat in and just as much work out would be right by the first law.", "energy-is-enough"]],
            solution: [`Put it in: 1 − 0/${hot} = 1. With a cold side at zero there would be no waste.`, "But is there such a cold side? To cool something you squeeze it, let the heat out, wrap it up and let it swell.", "Near zero a squeeze hardly changes the entropy any more. So every round cools it by less than the one before.", "Zero is never reached, and a little waste is always left."],
            sense: "And keeping a place colder than everything around it costs work, at least as much as the engine would gain by it.",
            because: "If one could reach zero, then with a warm place beside it all heat could become work for ever, which would come very near to breaking the second law too.",
          };
        },
        (r) => {
          const Q = 100, a = r.pick([30, 40, 50]), b = a - r.pick([2, 3, 5]);
          return {
            question: `Two engines run between the same two temperatures, and both are said to be reversible. Somebody measures how much work they get out of ${Q} J of heat: ${a} J for the first, ${b} J for the second. What do you conclude?`,
            right: ["The second one is not really reversible, or the measurement is off", "Two engines that can both run backward must give the same. The one that gives less wastes something."],
            wrong: [["The second one has a filling that is not as good", "The filling has no part in it. Reversible engines are equal, whatever is inside.", "better-built"], ["In the second one some energy gets lost", `None is lost. It gives off ${Q - b} J of heat and the first one ${Q - a} J.`, "energy-is-enough"], ["The first one breaks the second law", "Not by itself. If the limit lies at its value or above it, all is well. It is the second one that falls short.", "work-or-waste"]],
            solution: ["If both were reversible, the first one could drive the second one backward.", `The second one backward needs only ${b} J to put ${Q} J into the hot place, so ${a - b} J would be left over in each round.`, "They would come out of the cold place alone, and that is forbidden.", "So one of the two claims is wrong. The second engine wastes something, or somebody has measured badly."],
            sense: "It is a strong statement: without looking inside, you know that there is some rubbing or some leak in the second one.",
            because: `The share of a reversible engine is 1 − T₂/T₁, one number for these two temperatures. It cannot be both ${a} and ${b} percent.`,
          };
        },
      ],
    }),
  },
  {
    id: "engine-limit", name: "How much of the heat can become work",
    spot: "Two temperatures are given, a hot side and a cold side, and the question is about the best possible share, the work, or the waste heat.",
    teach: [
      "Think of heat as a crowd that wants to go home, and of the temperature as the toll at the gate. At a gate of 600 K, 600 J may pass for each ticket. At a gate of 300 K, only 300 J may leave for each ticket. A perfect engine makes no tickets and loses none. So for every ticket 600 J come in, 300 J must go out, and the other 300 J you may keep as work.",
      "The ticket is heat over temperature, Q/T, and it is the same on both sides. That gives the waste at once: the cold side gets T₂/T₁ of the heat. What is left, 1 − T₂/T₁, is the work.",
      "Look at what that means. Between 400 K and 300 K three quarters of the heat are lost before you begin. Between 1,500 K and 300 K it is only a fifth. That is why engineers want everything as hot as the metal can stand.",
      "Real engines rub and leak, so they make more tickets on the way, and each one costs heat at the cold side. They stay below the limit, often far below.",
    ],
    see: {
      demo: { plot: "carnot" },
      guess: "With a cold side of 300 K and a hot side of 600 K, half the heat can become work. If you double the hot side to 1,200 K, will all of it become work?",
      saw: "It goes up to 75%, not to 100%. The waste is what gets halved, from 50 to 25 percent. The curve creeps up toward 1 and never gets there.",
    },
    plan: [
      "Turn both temperatures into kelvins: add 273 to degrees Celsius.",
      "T₂/T₁, cold over hot, is the share that is thrown away.",
      "1 − T₂/T₁ is the most that can become work.",
      "Multiply by the heat if joules are asked.",
      "Check: a larger difference must give a larger share, and never more than 1.",
    ],
    say: {
      ask: "Why does a power station throw away more than half of its heat? Is that bad engineering?",
      points: ["For each kelvin of the cold side a fixed amount of heat must go out", "The best share is 1 − T₂/T₁", "With about 800 K and 300 K that is about 60 percent", "Real plants lose some more by friction and leaks"],
      model: "Most of it is not bad engineering. The heat over the temperature must be the same going in and coming out. With steam at 800 K and a river at 300 K, three eighths of the heat must go into the river, whatever anybody builds, and at most about 60 percent can become work. Friction and leaks add some more. To do better you need hotter steam or a colder river.",
    },
    step: "The rule of the perfect engine",
    make: (r, level): Made | null => {
      const pc = (x: number) => 100 * x;
      if (level === 1) {
        const [engine, hots] = r.pick([["A steam turbine", [600, 700, 750, 800, 850]], ["A gas turbine", [1000, 1200, 1400, 1500, 1600]], ["A small engine heated by a lamp", [400, 450, 500]], ["An engine heated by a mirror in the sun", [500, 600, 800, 900, 1000]], ["An engine on a hot spring", [350, 360, 375]], ["An engine with a wood fire", [600, 700, 800]]] as const);
        const h = r.pick(hots), c = r.pick([280, 290, 300, 310, 320]), waste = c / h, e = 1 - waste, kind = r.int(0, 2), Q = r.pick([500, 1000, 1200, 2000, 2500, 5000]), out = r4(Q * waste), gain = Q - out;
        if (Math.abs(e - 0.5) < 0.04) return null;
        const between = `${engine} takes in heat at ${num(h)} K and gives off heat at ${c} K`;
        if (kind === 0) return maybeChoice(r, {
          question: `${between}. What percent of the heat can become work, at most?`,
          right: { value: pc(e), why: `The cold side gets at least ${c}/${num(h)} of the heat, and the rest, 1 − ${num(waste)} = ${num(1 - round(waste))}, can become work.` },
          wrong: [
            { value: pc(waste), why: "That is the share which must be thrown away. The work is the rest.", mistake: "work-or-waste", work: [`${c} / ${num(h)} = ${num(waste)}`] },
            { value: pc((h - c) / c), why: `You divided the difference by the cold temperature. The heat is taken in at the hot side, so ${num(h)} belongs below.`, mistake: "wrong-base", work: [`(${num(h)} − ${c}) / ${c} = ${num((h - c) / c)}`] },
            { value: 100, why: "All of it would mean a cold side at absolute zero. Here a part must go to the cold side.", mistake: "energy-is-enough", work: ["All the heat becomes work: 100%"] },
          ],
          typed: { unit: "%", hint: "First find the share that must be given to the cold side: cold over hot." },
          solution: ["Heat over temperature is the same on both sides of a perfect engine.", `So the cold side gets the share ${c}/${num(h)} = ${num(waste)} of the heat.`, `The rest can become work: 1 − ${num(waste)} = ${num(1 - round(waste))}, or about ${num(pc(e))} percent.`],
          sense: `${e < 0.3 ? "The two temperatures are close together, so it is not much." : "The hot side is far above the cold one, so it is a good share."} A real engine gets less.`,
          proof: () => pc(shareOf(h, c)),
        });
        const work = kind === 1, ans = work ? gain : out;
        return maybeChoice(r, {
          question: `${between}. It gets ${num(Q)} J of heat. ${work ? "How much work can it do, at most?" : "How much heat must it give off, at least?"}`,
          right: { value: ans, why: `The cold side gets at least ${c}/${num(h)} of the heat, ${n4(out)} J.${work ? ` What is left is ${n4(ans)} J.` : ""}` },
          wrong: [
            { value: work ? out : gain, why: work ? "That is the heat which must go to the cold side. The work is the rest." : "That is the work. The question asks for the heat that is given off.", mistake: "work-or-waste", work: [work ? `${num(Q)} × ${c} / ${num(h)} = ${n4(out)} J` : `${num(Q)} × (1 − ${c} / ${num(h)}) = ${n4(gain)} J`] },
            work ? { value: (Q * (h - c)) / c, why: `You divided the difference by the cold temperature. The heat comes in at ${num(h)} K, so its share is counted with ${num(h)}.`, mistake: "wrong-base", work: [`${num(Q)} × (${num(h)} − ${c}) / ${c} = ${num((Q * (h - c)) / c)} J`] }
              : { value: (Q * h) / c, why: "You turned the fraction over. More heat would come out than went in.", mistake: "upside-down", work: [`${num(Q)} × ${num(h)} / ${c} = ${num((Q * h) / c)} J`] },
            work ? { value: Q, why: "Energy would allow it. But an engine must give a part of the heat to its cold side.", mistake: "energy-is-enough", work: [`All ${num(Q)} J`] }
              : { value: Q, why: "Not all the heat comes out again. A part of it has become work.", mistake: "heat-passes-through", work: [`${num(Q)} J in, ${num(Q)} J out`] },
          ],
          typed: { unit: "J", hint: "Heat over temperature is the same on both sides. How much goes out at the cold side?" },
          solution: ["Heat over temperature must be at least as large at the cold side as at the hot side.", `So the cold side gets at least ${num(Q)} × ${c} / ${num(h)} = ${n4(out)} J.`, ...(work ? [`The rest is work: ${num(Q)} − ${n4(out)} = ${n4(gain)} J.`] : ["A real engine gives off more, because friction and leaks add to it."])],
          sense: `${n4(gain)} J of work and ${n4(out)} J of heat make ${num(Q)} J together, as the first law wants.`,
          proof: () => { const o = oneRound(h, c); return (Q * (work ? o.work : o.heatOut)) / o.heatIn; },
        });
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [engine, hc, cc] = r.pick([["A steam turbine", [450, 500, 540, 580, 600], [10, 15, 20, 25, 30]], ["A power plant in the desert", [400, 500, 550], [35, 40, 45]], ["An engine on a hot spring", [80, 90, 110, 130, 150], [5, 10, 15, 20]], ["A ship's engine", [350, 400, 900], [8, 12, 18, 25]]] as const);
          const a = r.pick(hc), b = r.pick(cc), h = a + 273, c = b + 273, e = 1 - c / h;
          if (Math.abs(e - 0.5) < 0.03) return null;
          return maybeChoice(r, {
            question: `${engine} takes in heat at ${a} °C and gives off heat at ${b} °C. What percent of the heat can become work, at most?`,
            right: { value: pc(e), why: `In kelvins the two are ${num(h)} and ${c}. The share is 1 − ${c}/${num(h)}, about ${num(pc(e))} percent.` },
            wrong: [
              { value: pc(1 - b / a), why: "You divided degrees Celsius. Their zero is the freezing point of water, and that means nothing to an engine.", mistake: "celsius", work: [`1 − ${b} / ${a} = ${num(1 - b / a)}`] },
              { value: pc(c / h), why: "That is the share which must be thrown away. The work is the rest.", mistake: "work-or-waste", work: [`${c} / ${num(h)} = ${num(c / h)}`] },
              { value: pc((h - c) / c), why: `You divided the difference by the cold temperature. The heat goes in at the hot side, so ${num(h)} belongs below.`, mistake: "wrong-base", work: [`(${num(h)} − ${c}) / ${c} = ${num((h - c) / c)}`] },
            ],
            typed: { unit: "%", hint: "Add 273 to both temperatures first." },
            solution: [`Kelvins first: ${a} + 273 = ${num(h)} K and ${b} + 273 = ${c} K.`, `The cold side must get ${c}/${num(h)} = ${num(c / h)} of the heat.`, `So at most 1 − ${num(c / h)} = ${num(1 - round(c / h))} of it becomes work, about ${num(pc(e))} percent.`],
            sense: e < 0.35 ? "Hot springs and other lukewarm sources give little work for this reason, however much heat they have." : "Good real engines reach half to two thirds of that. The rest goes in friction, in leaks, and in heat that crosses a difference in temperature.",
            proof: () => pc(shareOf(h, c)),
          });
        }
        if (kind === 1) {
          const c = r.pick([270, 280, 290, 300, 310, 320]), e = r.pick([0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.6, 0.65, 0.7]), h = c / (1 - e);
          return maybeChoice(r, {
            question: `An engine gives off its waste heat at ${c} K. It is to turn ${num(pc(e))} percent of its heat into work. How hot must its hot side be, at least?`,
            right: { value: h, why: `${num(pc(1 - e))} percent of the heat may go to the cold side, so T₂/T₁ is ${num(1 - e)}, and ${c} / ${num(1 - e)} = ${num(h)} K.` },
            wrong: [
              { value: c / e, why: `You set T₂/T₁ to ${num(e)}. But that ratio is the share of the waste, and the waste is ${num(1 - e)}.`, mistake: "work-or-waste", work: [`${c} / ${num(e)} = ${num(c / e)} K`] },
              { value: c * (1 + e), why: `You added ${num(pc(e))} percent to the cold temperature. But the share is counted from the hot side, not from the cold one.`, mistake: "wrong-base", work: [`${c} × ${num(1 + e)} = ${num(c * (1 + e))} K`] },
              { value: c * (1 - e), why: "The fraction is turned over. The hot side came out colder than the cold one.", mistake: "upside-down", work: [`${c} × ${num(1 - e)} = ${num(c * (1 - e))} K`] },
            ],
            typed: { unit: "K", hint: "What share of the heat may go to the cold side? That share is T₂/T₁." },
            solution: [`If ${num(pc(e))} percent become work, ${num(pc(1 - e))} percent go to the cold side.`, `For a perfect engine that share is T₂/T₁, so ${c}/T₁ = ${num(1 - e)}.`, `T₁ = ${c} / ${num(1 - e)} = ${num(h)} K.`, "A real engine needs a still hotter side, because it wastes some."],
            sense: h > 800 ? "That is hot enough to make steel glow. A good share has its price." : "Steam can be made as hot as that without trouble.",
            proof: () => solve((t) => shareOf(t, c) - e, c + 1, 5000),
          });
        }
        const [plant, h, c, real] = r.pick([["A coal power plant", 800, 300, [34, 37, 40, 43]], ["A nuclear power plant", 600, 300, [32, 33, 35]], ["A plant on hot springs", 450, 300, [12, 15, 18]], ["A gas turbine with a steam turbine behind it", 1600, 300, [55, 58, 60, 62]], ["An old steam engine", 450, 330, [4, 6, 8]], ["A solar tower", 850, 310, [35, 38, 40]]] as const);
        const p = r.pick(real), hot = h + r.pick([-20, 0, 20, 50]), limit = round(pc(1 - c / hot)), ans = pc(p / limit);
        return maybeChoice(r, {
          question: `${plant} works between ${num(hot)} K and ${c} K and turns ${p} percent of its heat into work. What percent of the best possible is that?`,
          right: { value: ans, why: `At most ${num(limit)} percent could become work. Of these it gets ${p}, and ${p} / ${num(limit)} is about ${num(ans / 100)}.` },
          wrong: [
            { value: limit, why: "That is the limit itself. Now compare what the plant really gets with it.", mistake: "stopped-early", work: [`1 − ${c} / ${num(hot)} = ${num(limit / 100)}`] },
            { value: limit - p, why: "You took the difference. The question asks which part of the possible it reaches, and that is a ratio.", mistake: "wrong-base", work: [`${num(limit)} − ${p} = ${num(limit - p)}`] },
            { value: round((p * limit) / 100), why: `You multiplied the two. That would be right if ${p} percent were its share of the limit. But that share is just what is asked for.`, mistake: "upside-down", work: [`${p} × ${num(limit / 100)} = ${num(round((p * limit) / 100))}`] },
          ],
          typed: { unit: "%", hint: "Find the limit for these two temperatures first. Then: which part of it does the plant reach?" },
          solution: [`The limit is 1 − ${c}/${num(hot)} = ${num(limit / 100)}, or ${num(limit)} percent.`, `The plant gets ${p} percent.`, `${p} / ${num(limit)} = ${num(ans / 100)}, so it does about ${num(ans)} percent of what is possible.`],
          sense: ans > 50 ? "Good plants reach more than half of the possible. The rest goes in friction, leaks, and heat that crosses a difference in temperature." : "There is much to gain here by better building, without touching the temperatures.",
          proof: () => solve((x) => (x / 100) * pc(shareOf(hot, c)) - p, 0.1, 100),
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const h = r.pick([500, 550, 600, 700, 750, 800]), c = r.pick([300, 320, 350, 380, 400]), d = r.pick([50, 60, 80, 100]), now = pc(1 - c / h), hotter = pc(1 - c / (h + d)), colder = pc(1 - (c - d) / h);
        if (h - c < 150) return null;
        return maybeChoice(r, {
          question: `A perfect engine works between ${h} K and ${c} K. You may make the hot side ${d} K hotter, or the cold side ${d} K colder, but not both. What percent of the heat becomes work if you choose the better way?`,
          right: { value: colder, why: `Colder: 1 − ${c - d}/${h}, about ${num(colder)} percent. Hotter: 1 − ${c}/${h + d}, about ${num(hotter)} percent. The cold side wins.` },
          wrong: [
            { value: hotter, why: `That is what you get with the hotter side. But ${d} K are a larger part of ${c} than of ${h}, so they do more at the cold side.`, mistake: "grows-evenly", work: [`1 − ${c} / ${h + d} = ${num(hotter / 100)}`] },
            { value: now, why: "That is the share before you changed anything.", mistake: "stopped-early", work: [`1 − ${c} / ${h} = ${num(now / 100)}`] },
            { value: 100 - colder, why: "You found the better way, but this is the share that is thrown away.", mistake: "work-or-waste", work: [`${c - d} / ${h} = ${num(1 - colder / 100)}`] },
          ],
          typed: { unit: "%", hint: "Work out both and compare. What does the change do to T₂/T₁ in each case?" },
          solution: [`Now it is 1 − ${c}/${h}, about ${num(now)} percent.`, `With the hot side at ${h + d} K: 1 − ${c}/${h + d} = ${num(hotter / 100)}, or ${num(hotter)} percent.`, `With the cold side at ${c - d} K: 1 − ${c - d}/${h} = ${num(colder / 100)}, or ${num(colder)} percent.`, "Taking the same step off the smaller number changes the ratio more. The colder side is the better way."],
          sense: "In real life the hot side is changed, because rivers and air are as cold as they are.",
          proof: () => pc(Math.max(shareOf(h + d, c), shareOf(h, c - d))),
        });
      }
      if (kind === 1) {
        const P = r.pick([300, 400, 500, 600, 800, 1000]), h = r.pick([750, 800, 820, 850, 900]), c = r.pick([290, 300, 310]), f = r.pick([0.55, 0.6, 0.65, 0.7]), [fuel, H] = r.pick([["coal", 24], ["coal", 28], ["coal", 30], ["heating oil", 42], ["natural gas", 50], ["wood", 15]] as const), e = round(1 - c / h), real = round(f * e), need = r4(P / real), ans = round(need / H);
        return maybeChoice(r, {
          question: `A power plant works between ${h} K and ${c} K and reaches ${num(pc(f))} percent of what a perfect engine would. It gives ${num(P)} MW of electricity. One kilogram of ${fuel} gives ${H} MJ of heat. How many kilograms does it burn each second?`,
          right: { value: ans, why: `The limit is ${num(pc(e))} percent, and the plant gets ${num(pc(real))} percent. So it needs ${n4(need)} MJ of heat each second.` },
          wrong: [
            { value: P / e / H, why: `You took the perfect engine. This plant reaches only ${num(pc(f))} percent of it, so it needs more fuel.`, mistake: "better-built", work: [`${num(P)} / ${num(e)} / ${H} = ${num(P / e / H)} kg`] },
            { value: P / H, why: "You turned all the heat of the fuel into electricity. More than half of it goes to the cold side.", mistake: "energy-is-enough", work: [`${num(P)} / ${H} = ${num(P / H)} kg`] },
            { value: (P * real) / H, why: "You multiplied by the share. But the electricity is the smaller part, so the heat has to be larger.", mistake: "upside-down", work: [`${num(P)} × ${num(real)} / ${H} = ${num((P * real) / H)} kg`] },
            { value: P / f / H, why: `${num(pc(f))} percent is the part of the possible, not of the heat. The limit itself has to go in as well.`, mistake: "wrong-base", work: [`${num(P)} / ${f} / ${H} = ${num(P / f / H)} kg`] },
          ],
          typed: { unit: "kg", hint: "First the limit, then the real share, then the heat that is needed each second." },
          solution: [`The limit is 1 − ${c}/${h} = ${num(e)}.`, `The plant reaches ${f} of it: ${f} × ${num(e)} = ${num(real)} of the heat becomes electricity.`, `For ${num(P)} MJ of electricity each second it needs ${num(P)} / ${num(real)} = ${n4(need)} MJ of heat.`, `One kilogram gives ${H} MJ, so it burns ${n4(need)} / ${H} = ${num(ans)} kg each second.`],
          sense: `That is about ${num((ans * 86400) / 1e6, 2)} thousand tons a day. Large plants get long trains or a pipeline for that.`,
          proof: () => solve((kg) => kg * H * f * shareOf(h, c) - P, 0, 1000),
        });
      }
        const top = r.pick([26, 27, 28]), deep = r.pick([4, 5, 6]), h = top + 273, c = deep + 273, d = r.pick([2, 2.5, 3, 4]), tons = r.pick([5, 10, 20, 50, 100, 200]), e = round(1 - c / h), naive = round(1 - deep / top), heat = (tons * 1000 * WATER * d) / 1e6, ans = round(heat * e);
        return maybeChoice(r, {
          question: `An engine in the warm sea takes in heat at ${top} °C and gives off heat to deep water at ${deep} °C. Each second ${num(tons)} tons of warm water come in, and the engine takes so much heat out of them that they cool by ${num(d)} degrees. How much power can it give at most, in megawatts? (4,200 J for 1 kg and one degree. A ton is 1,000 kg.)`,
          right: { value: ans, why: `The water gives ${num(heat)} MJ each second. Between ${h} K and ${c} K at most ${num(pc(e))} percent of it becomes work.` },
          wrong: [
            { value: heat, why: "That is all the heat. Only a small share of it can become work, because the two temperatures are so close.", mistake: "energy-is-enough", work: [`${num(tons * 1000)} × 4,200 × ${num(d)} = ${num(heat * 1e6)} J`] },
            { value: round(heat * naive), why: "You divided degrees Celsius. In kelvins the two temperatures are almost the same, and the share is small.", mistake: "celsius", work: [`1 − ${deep} / ${top} = ${num(naive)}`, `${num(heat)} × ${num(naive)} = ${num(round(heat * naive))} MW`] },
            { value: (heat * c) / h, why: "That is the heat that goes on into the cold water. The work is the rest.", mistake: "work-or-waste", work: [`${num(heat)} × ${c} / ${h} = ${num((heat * c) / h)} MW`] },
          ],
          typed: { unit: "MW", hint: "Two steps: how much heat comes in each second, and what share of it can become work?" },
          solution: [`Each second ${num(tons * 1000)} kg cool by ${num(d)} degrees: ${num(tons * 1000)} × 4,200 × ${num(d)} = ${num(heat * 1e6)} J, or ${num(heat)} MJ.`, `In kelvins the engine works between ${h} and ${c}.`, `The share is at most (${h} − ${c}) / ${h} = ${num(e)}.`, `${num(heat)} × ${num(e)} = ${num(ans)} MJ each second, or MW.`],
          sense: `More than nine tenths of the heat go into the cold water. In truth the limit is a little lower still, for the warm water gets cooler on its way through. ${ans > 20 ? "But it would be enough for a small town." : "And the pumps take a good part of what is left."}`,
          proof: () => { const o = oneRound(h, c); return heat - (heat * o.heatOut) / o.heatIn; },
        });
    },
  },
  {
    id: "run-backward", name: "The engine run backward",
    spot: "Heat is carried from a cold place to a warm one: a refrigerator, a freezer, an air conditioner or a heat pump. The question is how much heat, or how much work it costs.",
    teach: [
      "You have a cellar full of coal and a stove upstairs. You can wear yourself out carrying it, or you can send up a small elevator that takes a little current. The warmth upstairs comes from the coal, and the current only pays for the lift. A heat pump works like that. The coal is the heat outside, cold as it may feel, for even air at −5 °C has plenty of it.",
      "How much does the lift cost? Take a perfect machine between 270 K and 300 K. Heat over temperature is the same on both sides, so for every 270 J from outside, 300 J must arrive inside. The difference of 30 J is what you pay. So one joule of work brings 10 J into the house, 9 of them from outside.",
      "In general one joule brings T₁/(T₁ − T₂) joules to the warm side. A small step up is cheap and a large one is dear. For a refrigerator you care about the other end, the heat that is taken out of the cold place. It is one joule less for each joule of work: T₂/(T₁ − T₂).",
    ],
    see: {
      demo: { plot: "carnot" },
      guess: "Set both sliders for a house at 300 K and a garden at 270 K. The graph says which share of the heat an engine could turn into work between them. What does that tell you about a heat pump?",
      saw: "It says 10%. An engine would get 0.1 J of work out of each joule. Turned around, 0.1 J of work brings one joule into the house, so one joule of work brings ten. The poorer the engine, the better the pump.",
    },
    plan: [
      "Draw a box with three arrows: heat at the cold end, heat at the warm end, and work.",
      "The warm end gets the sum: Q₁ = Q₂ + W.",
      "In kelvins, Q₁/T₁ = Q₂/T₂ for a perfect machine. So for T₁ joules at the warm end there are T₂ at the cold end, and the difference is work.",
      "See which of the three is asked, and which is given.",
      "Check: more heat than work, and the warm end gets the most.",
    ],
    say: {
      ask: "How can a heat pump give me four joules of heat for one joule of electricity? Is that not energy out of nothing?",
      points: ["The pump does not make the heat, it carries it", "Three of the four joules come from the cold air or the ground outside", "The outside gets a little colder", "The electricity pays for carrying it from cold to warm"],
      model: "No energy is made. The pump takes three joules of heat out of the air or the ground, which gets a little colder, and the joule of electricity comes on top. Together that is four. The electricity is needed because heat does not go from cold to warm by itself. The smaller the step in temperature, the more heat each joule can carry.",
    },
    step: "Now run it backward",
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 2) {
          const [machine, cold, warm] = r.pick([["A refrigerator", "the milk", "the kitchen"], ["An air conditioner", "the bedroom", "the street"], ["A heat pump", "the garden", "the house"], ["A freezer", "the ice tray", "the kitchen"], ["A heat pump", "the river", "the school"]] as const), W = 10 * r.int(3, 20), Q2 = W * r.pick([2, 2.5, 3, 3.5, 4, 5]), warmSide = r.chance(0.6);
          const Q1 = Q2 + W, ans = warmSide ? Q1 : Q2;
          return maybeChoice(r, {
            question: warmSide ? `${machine} takes ${num(Q2)} J of heat out of ${cold} and uses ${W} J of electricity for it. How much heat does it give to ${warm}?` : `${machine} gives ${num(Q1)} J of heat to ${warm} and uses ${W} J of electricity for it. How much heat does it take out of ${cold}?`,
            right: { value: ans, why: warmSide ? `The heat and the work both end up at the warm end: ${num(Q2)} + ${W} = ${num(Q1)} J.` : `${W} of the ${num(Q1)} J are the work. The rest, ${num(Q2)} J, was taken out of ${cold}.` },
            wrong: [
              { value: warmSide ? Q2 : Q1, why: warmSide ? `That is the heat at the cold end. The ${W} J of electricity end up at the warm end as well.` : `That is the heat at the warm end. The ${W} J of electricity are part of it.`, mistake: "other-end", work: [`${num(warmSide ? Q2 : Q1)} J at both ends`] },
              { value: warmSide ? Q2 - W : Q1 + W, why: warmSide ? "You took the work away. But it goes into the machine and comes out again as heat at the warm end." : "You added the work. But it is already in the heat at the warm end.", mistake: "in-or-out", work: [`${num(warmSide ? Q2 : Q1)} ${warmSide ? "−" : "+"} ${W} = ${num(warmSide ? Q2 - W : Q1 + W)} J`] },
              { value: W, why: "You let one joule of electricity move one joule of heat at most. But the machine carries heat, it does not make it.", mistake: "one-for-one", work: [`${W} J in, ${W} J out`] },
            ],
            typed: { unit: "J", hint: "Three arrows: heat at the cold end, work, and heat at the warm end. Which one is the sum of the others?" },
            solution: ["After each round the machine is as it was. So what goes in must come out.", warmSide ? `Two things go in: ${num(Q2)} J of heat from ${cold}, and ${W} J of work.` : `Two things go in: heat from ${cold}, and ${W} J of work. Together they come out as ${num(Q1)} J.`, warmSide ? `Both come out at the warm end: ${num(Q2)} + ${W} = ${num(Q1)} J.` : `So the heat from ${cold} is ${num(Q1)} − ${W} = ${num(Q2)} J.`],
            sense: "At the warm end there is always more than at the cold end. The difference is what you pay for.",
            proof: () => solve((x) => (warmSide ? gasGains(Q2, -W) - gasGains(x, 0) : gasGains(x, -W) - gasGains(Q1, 0)), 0, 5000),
          });
        }
        const pump = kind === 0, frost = r.chance(0.5), h = pump ? r.pick([290, 293, 294, 295, 298, 300, 310, 320]) : r.pick([290, 293, 295, 298, 300, 303, 305]), c = pump ? h - r.pick([10, 12, 15, 20, 24, 25, 30, 35, 40, 45]) : r.pick(frost ? [245, 248, 250, 253, 255, 258] : [275, 276, 278, 280]), d = h - c, ans = (pump ? h : c) / d;
        const who = `A perfect heat pump warms ${r.pick(h > 304 ? ["the water for a shower", "the water of a floor heating"] : ["a house", "an office", "a greenhouse", "a school"])}`, cold = pump ? r.pick(c < 276 ? ["the winter air", "the air outside", "the cold air outside"] : ["a lake", "the ground", "the garden", "the cellar"]) : r.pick(frost ? ["freezer", "chest for frozen fish"] : ["refrigerator", "drinks cooler"]);
        return maybeChoice(r, {
          question: pump ? `${who} to ${h} K. It takes heat from ${cold} at ${c} K. How many joules of heat does it deliver for each joule of electricity?` : `A perfect ${cold} stands in a kitchen at ${h} K. Inside it is ${c} K. How many joules of heat does it take out of the cold place for each joule of electricity?`,
          right: { value: ans, why: pump ? `Of every ${h} J that arrive, ${c} J come from the cold place and ${d} J are work. So one joule of work brings ${h}/${d}, about ${num(ans)} J.` : `For every ${c} J that are taken out, ${h} J come out at the warm end, and the difference of ${d} J is work. That is ${c}/${d}, about ${num(ans)} J for each joule.` },
          wrong: [
            { value: (pump ? c : h) / d, why: pump ? "That is what the cold place gives. The joule of electricity arrives too." : "That is what the warm end gets. One joule of it is the electricity.", mistake: "other-end", work: [`${pump ? c : h} / ${d} = ${num((pump ? c : h) / d)} J`] },
            { value: 1, why: "A heater gives one joule for one joule. A pump carries heat that is there already.", mistake: "one-for-one", work: ["1 J in, 1 J out"] },
            { value: d / h, why: "That is the share that an engine would get as work. For a pump the fraction is turned over.", mistake: "upside-down", work: [`${d} / ${h} = ${num(d / h)}`] },
            { value: h / c, why: "That is how the two heats are to each other. The question compares a heat with the work, which goes with the difference.", mistake: "wrong-base", work: [`${h} / ${c} = ${num(h / c)}`] },
          ],
          typed: { unit: "J", hint: "The two heats are to each other as the temperatures. The work is the difference." },
          solution: [`Heat over temperature is the same at both ends. So for ${c} J from the cold end, ${h} J arrive at the warm end.`, `The difference is the work: ${h} − ${c} = ${d} J.`, pump ? `For one joule of work that makes ${h} / ${d} = ${num(ans)} J at the warm end.` : `For one joule of work that makes ${c} / ${d} = ${num(ans)} J from the cold end.`],
          sense: "Real machines manage perhaps a third or a half of that, which is still far more than one for one.",
          proof: () => { const o = oneRound(h, c); return (pump ? o.heatIn : o.heatOut) / o.work; },
        });
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const a = r.pick([19, 20, 21, 22, 35]), b = r.pick([-15, -10, -8, -5, -2, 2, 4, 5, 8]), h = a + 273, c = b + 273, d = h - c, P = 500 * r.int(6, 24), ans = (P * d) / h;
          return maybeChoice(r, {
            question: a === 35 ? `A heater under the floor is to give a house ${num(P)} J of heat each second. Its water has ${a} °C, and the air outside has ${num(b)} °C. A perfect heat pump brings the heat in from outside. How much electric power does it need?` : `A house is kept at ${a} °C. Outside it is ${num(b)} °C, and ${num(P)} J of heat leak out each second. A perfect heat pump brings them back in from outside. How much electric power does it need?`,
            right: { value: ans, why: `Of every ${h} J that arrive, ${d} J are work. So the power is ${num(P)} × ${d}/${h}, about ${num(ans)} W.` },
            wrong: [
              { value: P, why: "That is what a plain heater would need. The pump gets most of the heat from outside.", mistake: "one-for-one", work: [`${num(P)} W of heat, ${num(P)} W of electricity`] },
              { value: (P * d) / c, why: `You counted the share with the cold temperature. The ${num(P)} J arrive at the warm end, so they go with ${h}.`, mistake: "wrong-base", work: [`${num(P)} × ${d} / ${c} = ${num((P * d) / c)} W`] },
              { value: (P * d) / a, why: "You divided by degrees Celsius. The heats go with the temperatures counted from absolute zero.", mistake: "celsius", work: [`${num(P)} × ${d} / ${a} = ${num((P * d) / a)} W`] },
              { value: (P * c) / h, why: "That is the heat which comes in from outside each second. The work is the rest.", mistake: "other-end", work: [`${num(P)} × ${c} / ${h} = ${num((P * c) / h)} W`] },
            ],
            typed: { unit: "W", hint: "In kelvins: of the heat that arrives, which share is work?" },
            solution: [`In kelvins it is ${h} K at the warm end and ${c} K outside. The difference is ${d}.`, `For every ${h} J that arrive, ${c} J come from outside and ${d} J are work.`, `So the share ${d}/${h} = ${num(d / h)} of the heat is work.`, `${num(P)} × ${d} / ${h} = ${num(ans)} J in each second, or ${num(ans)} W.`],
            sense: `A heater would need ${num(P)} W, about ${num(P / ans, 2)} times as much. Real pumps save less than that, but still a good deal.`,
            proof: () => { const o = oneRound(h, c); return solve((W) => (W * o.heatIn) / o.work - P, 0, P); },
          });
        }
        if (kind === 1) {
          const pump = r.chance(0.5), h = pump ? r.pick([293, 295, 300, 308]) : r.pick([295, 298, 300, 303]), d = pump ? r.pick([15, 20, 25, 30, 35]) : r.pick([20, 25, 40, 45]), c = h - d, f = r.pick([0.3, 0.35, 0.4, 0.45, 0.5]), perfect = round((pump ? h : c) / d), ans = f * perfect, machine = pump ? "heat pump" : d > 30 ? "freezer" : "refrigerator";
          if (machine === "refrigerator" && c < 273) return null;
          return maybeChoice(r, {
            question: `A real ${machine} works between ${c} K and ${h} K. For each joule of electricity it moves only ${num(f * 100)} percent of what a perfect one would. How many joules of heat does it ${pump ? "bring into the house" : "take out of its inside"} for one joule?`,
            right: { value: ans, why: `A perfect one would do ${pump ? h : c}/${d}, about ${num(perfect)} J. ${num(f * 100)} percent of that is about ${num(ans)} J.` },
            wrong: [
              { value: perfect, why: `That is what a perfect one does. This one manages ${num(f * 100)} percent of it.`, mistake: "stopped-early", work: [`${pump ? h : c} / ${d} = ${num(perfect)} J`] },
              { value: (f * (pump ? c : h)) / d, why: pump ? "You took the heat at the cold end." : "You took the heat at the warm end.", mistake: "other-end", work: [`${f} × ${pump ? c : h} / ${d} = ${num((f * (pump ? c : h)) / d)} J`] },
              { value: f, why: `${num(f * 100)} percent is its share of the perfect machine, not of the electricity.`, mistake: "one-for-one", work: [`${num(f * 100)} percent of 1 J is ${num(f)} J`] },
            ],
            typed: { unit: "J", hint: "First the perfect machine between these two temperatures, then its share." },
            solution: [`For a perfect machine the three amounts go as ${h} at the warm end, ${c} at the cold end, and ${d} for the work.`, `So one joule would ${pump ? "deliver" : "take out"} ${pump ? h : c} / ${d} = ${num(perfect)} J.`, `The real one does ${f} × ${num(perfect)} = ${num(ans)} J.`],
            sense: ans > 1 ? `Still more than the one joule that a plain heater ${pump ? "gives" : "would give"}.` : "That is little. Such a step in temperature is hard on a poor machine.",
            proof: () => { const o = oneRound(h, c); return solve((x) => x / ((pump ? o.heatIn : o.heatOut) / o.work) - f, 0, 100); },
          });
        }
        const [thing, inC] = r.pick([["A refrigerator", [3, 4, 5, 6]], ["A freezer", [-24, -20, -18]], ["The cold room of a butcher", [-2, 0, 1]], ["The tank of an ice cream shop", [-14, -12]]] as const), b = r.pick(inC), a = r.pick([20, 22, 25, 28, 30]), h = a + 273, c = b + 273, d = h - c, q = thing === "The cold room of a butcher" ? 50 * r.int(6, 20) : 5 * r.int(6, 24), ans = (q * d) / c;
        return maybeChoice(r, {
          question: `${thing} is ${num(b)} °C inside and stands in a room at ${a} °C. Through its walls ${num(q)} J of heat leak in each second. How much power must a perfect machine use to keep it cold?`,
          right: { value: ans, why: `For every ${c} J that are taken out, the work is ${h} − ${c} = ${d} J. So ${num(q)} J each second cost ${num(q)} × ${d}/${c}, about ${num(ans)} W.` },
          wrong: [
            { value: q, why: "You paid one joule for each joule. But a perfect machine carries several joules for one.", mistake: "one-for-one", work: [`${num(q)} J in, ${num(q)} J of work`] },
            { value: (q * d) / h, why: `You counted with the warm end. The ${num(q)} J are taken out at the cold end, so they go with ${c}.`, mistake: "other-end", work: [`${num(q)} × ${d} / ${h} = ${num((q * d) / h)} W`] },
            { value: (q * c) / d, why: "The fraction is turned over. That would be far more than one joule of work for each joule of heat.", mistake: "upside-down", work: [`${num(q)} × ${c} / ${d} = ${num((q * c) / d)} W`] },
            { value: (q * d) / a, why: "You divided by degrees Celsius. The heats go with the temperatures counted from absolute zero.", mistake: "celsius", work: [`${num(q)} × ${d} / ${a} = ${num((q * d) / a)} W`] },
          ],
          typed: { unit: "W", hint: "What leaks in must be taken out again. How much work goes with each joule that is taken out at the cold end?" },
          solution: [`What leaks in must be taken out again, ${num(q)} J each second.`, `In kelvins it is ${c} K inside and ${h} K in the room. The difference is ${d}.`, `In a perfect machine ${c} J taken out go with ${d} J of work.`, `${num(q)} × ${d} / ${c} = ${num(ans)} J each second, or ${num(ans)} W.`],
          sense: `A real one needs two or three times as much. ${b < -5 ? "The colder the inside, the more work each joule costs." : "It costs little, because the step in temperature is small."}`,
          proof: () => { const o = oneRound(h, c); return solve((W) => (W * o.heatOut) / o.work - q, 0, 5000); },
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const m = r.pick([0.2, 0.25, 0.5, 1, 1.5, 2, 5, 10]), a = r.pick([18, 20, 22, 25, 27, 30, 35]), h = a + 273, Q = m * MELT, W = 1000 * round((Q * a) / 273 / 1000), warm = r.chance(0.45), ans = warm ? (Q * h) / 273 / 1000 : W / 1000;
        return maybeChoice(r, {
          question: `A perfect ice machine stands in a room at ${a} °C and turns ${num(m)} kg of water at 0 °C into ice at 0 °C. It takes 334 kJ to melt 1 kg of ice, and just as much has to go out to freeze it. ${warm ? "How much heat does the machine give to the room?" : "How much work does it need?"}`,
          right: { value: ans, why: warm ? `The water gives ${num(Q / 1000)} kJ at 273 K. At ${h} K the heat is larger in the ratio ${h}/273.` : `The water gives ${num(Q / 1000)} kJ at 273 K. For every 273 J taken out, the work is ${h} − 273 = ${a} J.` },
          wrong: [
            { value: Q / 1000, why: warm ? "That is the heat out of the water. The work of the motor ends up in the room as well." : "That is the heat which must be carried. The work is only the fare for carrying it.", mistake: warm ? "other-end" : "one-for-one", work: [`${num(m)} × 334 = ${num(Q / 1000)} kJ`] },
            { value: warm ? W / 1000 : (Q * h) / 273 / 1000, why: warm ? "That is the work alone. The heat of the water comes out into the room too." : "That is the heat that arrives in the room. The work is only a part of it.", mistake: "stopped-early", work: [warm ? `${num(Q / 1000)} × ${a} / 273 = ${num(W / 1000)} kJ` : `${num(Q / 1000)} × ${h} / 273 = ${num((Q * h) / 273 / 1000)} kJ`] },
            { value: (warm ? Q - W : (Q * a) / h) / 1000, why: warm ? "You took the work away. But it goes into the machine and comes out as heat too." : `You counted with the warm end. The ${num(Q / 1000)} kJ are taken out at 273 K, so they go with 273.`, mistake: warm ? "in-or-out" : "other-end", work: [warm ? `${num(Q / 1000)} − ${num(W / 1000)} = ${n4((Q - W) / 1000)} kJ` : `${num(Q / 1000)} × ${a} / ${h} = ${num((Q * a) / h / 1000)} kJ`] },
          ],
          typed: { unit: "kJ", hint: "How much heat must leave the water? At which temperature is it taken out, and at which is it given off?" },
          solution: [`To freeze, the water must give away ${num(m)} × 334 = ${num(Q / 1000)} kJ, all of it at 273 K.`, `The room is at ${h} K. Heat over temperature is the same at both ends, so ${num(Q / 1000)} × ${h} / 273 = ${num((Q * h) / 273 / 1000)} kJ arrive there.`, `The difference is the work: ${num(Q / 1000)} × ${a} / 273 = ${num(W / 1000)} kJ.`, warm ? "The room gets the heat of the water and the work together." : "That is much less than the heat which is moved."],
          sense: `With each joule of work it moves about ${num(273 / a, 2)} J out of the water. A real ice machine moves 2 or 3.`,
          proof: () => { const o = oneRound(h, 273), rounds = Q / o.heatOut; return (rounds * (warm ? o.heatIn : o.work)) / 1000; },
        });
      }
      if (kind === 1) {
        const f = r.pick([900, 1000, 1200, 1500, 1800]), h = r.pick([300, 305, 310, 315, 320]), c = r.pick([255, 260, 265, 270, 275, 280]), d = h - c, waste = round(h / f), w = round(1 - waste), pump = round(h / d), up = round(w * pump), outside = round((w * c) / d), ans = up + waste;
        return maybeChoice(r, {
          question: `A house needs heat at ${h} K. A perfect engine burns gas at ${num(f)} K and gives its waste heat to the house. Its work drives a perfect heat pump that brings in heat from outside, at ${c} K. How many joules of heat does the house get for each joule from the gas?`,
          right: { value: ans, why: `One joule of the gas gives ${num(w)} J of work and ${num(waste)} J of waste heat. The pump makes ${num(w)} × ${num(pump)} = ${num(up)} J of the work, and the waste heat comes on top.` },
          wrong: [
            { value: 1, why: "That is what burning the gas in a stove gives. Here the gas also pays for heat that is carried in from outside.", mistake: "one-for-one", work: ["1 J from the gas, 1 J in the house"] },
            { value: pump, why: `The pump brings that for each joule of work. But a joule from the gas gives only ${num(w)} J of work.`, mistake: "energy-is-enough", work: [`${h} / ${d} = ${num(pump)} J`] },
            { value: up, why: "The waste heat of the engine goes into the house as well.", mistake: "one-side-only", work: [`${num(w)} × ${num(pump)} = ${num(up)} J`] },
            { value: outside + waste, why: "For the pump you took the heat from outside. The work arrives in the house too.", mistake: "other-end", work: [`${num(w)} × ${c} / ${d} = ${num(outside)} J`, `${num(outside)} + ${num(waste)} = ${num(outside + waste)} J`] },
          ],
          typed: { unit: "J", hint: "Follow one joule from the gas. How much work and how much waste does the engine make of it? What does the pump make of the work?" },
          solution: [`The engine: of one joule, ${h}/${num(f)} = ${num(waste)} J are waste heat and ${num(w)} J are work.`, `The pump: each joule of work brings ${h} / ${d} = ${num(pump)} J into the house.`, `So the work brings ${num(w)} × ${num(pump)} = ${num(up)} J.`, `The waste heat of the engine comes on top: ${num(up)} + ${num(waste)} = ${num(ans)} J.`],
          sense: "It looks like magic, and no law is broken. Most of the heat was outside. A flame so hot is wasted if it only warms a room.",
          // Another way: no entropy is made, so what the gas and the garden bring must equal what the house gets.
          proof: () => solve((x) => 1 / f + (x - 1) / c - x / h, 0, 200),
        });
      }
      const d1 = r.pick([5, 8, 10, 12]), k = r.pick([1.5, 2, 2.5, 3, 4]), d2 = d1 * k, P1 = 10 * r.int(4, 30), ans = P1 * k * k, summer = r.chance(0.4);
      if (d2 > (summer ? 20 : 40) || !Number.isInteger(d2)) return null;
      return maybeChoice(r, {
        question: summer
          ? `A perfect air conditioner keeps a room cool. On a day that is ${d1} degrees hotter than the room it uses ${P1} W. How much does it use on a day that is ${d2} degrees hotter than the room? (The heat that leaks in goes with the difference in temperature.)`
          : `A perfect heat pump keeps a house warm. On a day that is ${d1} degrees colder than the house it uses ${P1} W. How much does it use on a day that is ${d2} degrees colder than the house? (The heat that leaks out goes with the difference in temperature.)`,
        right: { value: ans, why: `${num(k)} times the difference means ${num(k)} times the heat to carry, and each joule of it costs ${num(k)} times the work. That is ${num(k * k)} times ${P1} W.` },
        wrong: [
          { value: P1 * k, why: `You counted only one of the two effects. There is ${num(k)} times as much heat to carry, and each joule also costs ${num(k)} times as much work.`, mistake: "grows-evenly", work: [`${P1} × ${num(k)} = ${num(P1 * k)} W`] },
          { value: P1, why: "Even a perfect machine has more to do when the difference grows.", mistake: "better-built", work: ["A perfect machine uses the same every day."] },
        ],
        typed: { unit: "W", hint: "Two questions: how much more heat has to be carried, and how much more work does each joule of it cost?" },
        solution: [`The difference is ${d2} / ${d1} = ${num(k)} times as large.`, `First, ${num(k)} times as much heat leaks ${summer ? "in" : "out"}, and all of it has to be carried back.`, `Second, the work for each joule is the difference divided by the temperature ${summer ? "of the room" : "of the house"}. That is ${num(k)} times as large too.`, `Both together: ${num(k)} × ${num(k)} = ${num(k * k)}, and ${P1} × ${num(k * k)} = ${num(ans)} W.`],
        sense: summer ? "That is why the power stations have most to do on the hottest afternoons." : "That is why a well wrapped house is worth even more with a heat pump. A smaller leak and a smaller step both help.",
        proof: () => {
          const inside = 295, cost = (d: number) => { const o = summer ? oneRound(inside + d, inside) : oneRound(inside, inside - d); return (d * o.work) / (summer ? o.heatOut : o.heatIn); };
          return (P1 * cost(d2)) / cost(d1);
        },
      });
    },
  },
  {
    id: "heats-tell-temperature", name: "Heat over temperature, the same on both sides",
    spot: "A perfect engine runs between two places, and one of four numbers is missing: the two heats or the two temperatures.",
    teach: [
      "How would you compare the lengths of two sticks with no ruler in the world? Lay them side by side and see how many times one fits into the other. You get a ratio, and everybody in the world gets the same one.",
      "A perfect engine does that with temperatures. Let it run between two places, and measure the heat it takes at one and the heat it leaves at the other. If it takes 600 J and leaves 200 J, the first place is three times as hot as the second. Every perfect engine says so, whether it runs on steam or on rubber. So nobody has to ask which thermometer is right.",
      "In a formula it is Q₁/Q₂ = T₁/T₂, or Q₁/T₁ = Q₂/T₂. Such a ratio needs one more thing to become a number of degrees: one place whose temperature is agreed on. And it needs a true zero. The zero is where the engine would leave no heat at all, and from there kelvins are counted.",
    ],
    see: {
      demo: { plot: "carnotcycle" },
      guess: "The hot side is at 600 K. Leave the cold side at 400 K and divide the heat in by the heat out. Then set the cold side to 300 K. What will the ratio be now?",
      saw: "At first 3,458 J and 2,305 J, a ratio of 1.5, just as 600/400. With 300 K the heat out falls to 1,729 J, and the ratio is 2. The heats know the temperatures.",
    },
    plan: [
      "Write down the two places, each with its heat and its temperature, and mark what is missing.",
      "If only the work is given, get the missing heat first: Q₁ = Q₂ + W.",
      "Set heat over temperature equal on both sides, in kelvins.",
      "Solve for the missing number.",
      "Check: the hotter place has the larger heat.",
    ],
    say: {
      ask: "How can an engine be a thermometer?",
      points: ["Run a perfect engine between two places", "Measure the heat it takes in and the heat it gives off", "The ratio of the heats is the ratio of the temperatures", "It is the same for every perfect engine, so it does not depend on any liquid or gas"],
      model: "I let a perfect engine run between a place whose temperature I know and the unknown one, and I measure the two heats. Their ratio is the ratio of the two temperatures. It cannot depend on what the engine is made of, because all perfect engines are equal. So this is a temperature that does not lean on mercury or alcohol or any other stuff.",
    },
    step: "Call that number the temperature",
    before: { lesson: "gases", what: "the gas law, and what temperature has to do with the motion of the atoms" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const t1 = r.pick([300, 320, 350, 400, 450, 500, 600, 750, 800, 1000]), t2 = r.pick([120, 150, 180, 200, 210, 240, 250, 270, 280, 300, 320]), k = r.pick([0.5, 1.5, 2, 2.5, 3, 4, 5]), Q1 = k * t1, Q2 = k * t2, kind = r.int(0, 3);
        if (t1 / t2 < 1.12 || Math.abs(t1 / t2 - 2) < 0.1) return null;
        const place = r.pick(["a tank", "a box in the laboratory", "a sealed chamber", "an unknown place", "a vessel behind a wall"]), oven = r.pick(t1 < 330 ? ["a tank of water", "a rock in the sun", "a block of iron"] : t1 < 600 ? ["a hot plate", "a hot tank", "a hot block"] : ["an oven", "a furnace", "a hot block"]);
        const f = [
          { q: `A perfect engine takes ${num(Q1)} J of heat at ${num(t1)} K and gives off its waste heat at ${t2} K. How much heat does it give off there?`, v: Q2, unit: "J", low: true, inv: (Q1 * t1) / t2, how: `${num(Q1)} × ${num(t1)} / ${t2}`, all: Q1, part: Q1 - Q2, sol: `${num(k)} × ${t2} = ${num(Q2)} J`, ratio: [Q1, t1] },
          { q: `A perfect engine gives off ${num(Q2)} J of heat at ${t2} K. Its hot side is at ${num(t1)} K. How much heat does it take in there?`, v: Q1, unit: "J", low: false, inv: (Q2 * t2) / t1, how: `${num(Q2)} × ${t2} / ${num(t1)}`, all: Q2, part: Q1 - Q2, sol: `${num(k)} × ${num(t1)} = ${num(Q1)} J`, ratio: [Q2, t2] },
          { q: `A perfect engine takes ${num(Q1)} J of heat at ${num(t1)} K and leaves ${num(Q2)} J in ${place}. What is the temperature there?`, v: t2, unit: "K", low: true, inv: (t1 * Q1) / Q2, how: `${num(t1)} × ${num(Q1)} / ${num(Q2)}`, all: 0, part: t1 - t2, sol: `${num(Q2)} / ${num(k)} = ${t2} K`, ratio: [Q1, t1] },
          { q: `A perfect engine takes ${num(Q1)} J of heat out of ${oven} and leaves ${num(Q2)} J at a place with ${t2} K. What is the temperature of ${oven.replace(/^an? /, "the ")}?`, v: t1, unit: "K", low: false, inv: (t2 * Q2) / Q1, how: `${t2} × ${num(Q2)} / ${num(Q1)}`, all: 0, part: 0, sol: `${num(Q1)} / ${num(k)} = ${num(t1)} K`, ratio: [Q2, t2] },
        ][kind], heat = kind < 2;
        return maybeChoice(r, {
          question: f.q,
          right: { value: f.v, why: `Heat over temperature is ${num(f.ratio[0])} / ${num(f.ratio[1])} = ${num(k)} J/K on the one side, and it must be the same on the other: ${f.sol}.` },
          wrong: [
            { value: f.inv, why: `The ratio is turned over. The ${f.low ? "colder" : "hotter"} place must come out with the ${f.low ? "smaller" : "larger"} number.`, mistake: "upside-down", work: [`${f.how} = ${num(f.inv)} ${f.unit}`] },
            ...(f.all ? [{ value: f.all, why: "Heat does not run through an engine unchanged. A part of it has become work.", mistake: "heat-passes-through", work: ["As much out as in"] }] : []),
            ...(f.part && heat ? [{ value: f.part, why: "That is the work, the difference of the two heats.", mistake: "work-or-waste", work: [`${num(Q1)} − ${num(Q2)} = ${num(f.part)} J`] }] : []),
            ...(heat ? [] : [{ value: f.low ? (t1 * (Q1 - Q2)) / Q1 : (t2 * (Q1 - Q2)) / Q2, why: "You used the work. But temperatures go with the heats, not with their difference.", mistake: "work-or-waste", work: [`${num(Q1)} − ${num(Q2)} = ${num(Q1 - Q2)} J`, f.low ? `${num(t1)} × ${num(Q1 - Q2)} / ${num(Q1)} = ${num((t1 * (Q1 - Q2)) / Q1)} K` : `${t2} × ${num(Q1 - Q2)} / ${num(Q2)} = ${num((t2 * (Q1 - Q2)) / Q2)} K`] }, { value: k, why: "That is heat over temperature. It is the same on both sides, and now the temperature must be found from it.", mistake: "stopped-early", work: [`${num(f.ratio[0])} / ${num(f.ratio[1])} = ${num(k)}`] }]),
          ],
          typed: { unit: f.unit, hint: "Heat over temperature is the same on both sides of a perfect engine." },
          solution: [`On the side where both numbers are known, heat over temperature is ${num(f.ratio[0])} / ${num(f.ratio[1])} = ${num(k)} J/K.`, "In a perfect engine it is the same on the other side.", `So the missing number is ${f.sol}.`],
          sense: `The ${f.low ? "colder place has the smaller" : "hotter place has the larger"} heat, as it must be. The difference of ${num(Q1 - Q2)} J has become work.`,
          proof: () => {
            if (kind === 0) { const o = oneRound(t1, t2); return (Q1 * o.heatOut) / o.heatIn; }
            if (kind === 1) { const o = oneRound(t1, t2); return (Q2 * o.heatIn) / o.heatOut; }
            return kind === 2 ? solve((t) => { const o = oneRound(t1, t); return o.heatOut / o.heatIn - Q2 / Q1; }, 20, t1) : solve((t) => { const o = oneRound(t, t2); return o.heatIn / o.heatOut - Q1 / Q2; }, t2, 3000);
          },
        });
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const t1 = r.pick([300, 360, 400, 450, 500, 600, 800]), share = r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.6]), Q1 = r.pick([200, 400, 500, 800, 1000, 1500]), W = Q1 * share, t2 = t1 * (1 - share), hot = r.chance(0.35);
          if (!Number.isInteger(W) || !Number.isInteger(t2)) return null;
          const Q2 = Q1 - W, known = hot ? t2 : t1, ans = hot ? t1 : t2;
          return maybeChoice(r, {
            question: hot ? `A perfect engine takes ${num(Q1)} J of heat out of a hot block and does ${num(W)} J of work. It gives off the rest at ${t2} K. How hot is the block?` : `A perfect engine takes ${num(Q1)} J of heat at ${t1} K and does ${num(W)} J of work. How cold is the place where it gives off the rest?`,
            right: { value: ans, why: `${num(Q1)} − ${num(W)} = ${num(Q2)} J are given off. The temperatures are to each other as the heats, ${num(Q1)} to ${num(Q2)}.` },
            wrong: [
              { value: hot ? (t2 * Q1) / W : (t1 * W) / Q1, why: "You put the work in the place of the waste heat. Temperatures go with the two heats.", mistake: "work-or-waste", work: [hot ? `${t2} × ${num(Q1)} / ${num(W)} = ${num((t2 * Q1) / W)} K` : `${t1} × ${num(W)} / ${num(Q1)} = ${num((t1 * W) / Q1)} K`] },
              { value: hot ? (t2 * Q2) / Q1 : (t1 * Q1) / Q2, why: hot ? "The ratio is turned over. The hot block came out colder than the cold side." : "The ratio is turned over. The cold side came out hotter than the hot one.", mistake: "upside-down", work: [`${known} × ${num(hot ? Q2 : Q1)} / ${num(hot ? Q1 : Q2)} = ${num(hot ? (t2 * Q2) / Q1 : (t1 * Q1) / Q2)} K`] },
              { value: hot ? (t2 * Q1) / (Q1 + W) : (t1 * (Q1 + W)) / Q1, why: "You added the work to the heat. But the work has been taken out of it, so less is given off.", mistake: "in-or-out", work: [`${num(Q1)} + ${num(W)} = ${num(Q1 + W)} J`, hot ? `${t2} × ${num(Q1)} / ${num(Q1 + W)} = ${num((t2 * Q1) / (Q1 + W))} K` : `${t1} × ${num(Q1 + W)} / ${num(Q1)} = ${num((t1 * (Q1 + W)) / Q1)} K`] },
            ],
            typed: { unit: "K", hint: "How much heat is given off? Then heat over temperature is the same on both sides." },
            solution: [`The heat that is given off is what did not become work: ${num(Q1)} − ${num(W)} = ${num(Q2)} J.`, "In a perfect engine the temperatures are to each other as the heats.", hot ? `T₁ = ${t2} × ${num(Q1)} / ${num(Q2)} = ${t1} K.` : `T₂ = ${t1} × ${num(Q2)} / ${num(Q1)} = ${num(t2)} K.`],
            sense: `The engine turned ${num(100 * share)} percent of the heat into work, and 1 − ${num(t2)}/${t1} gives the same.`,
            proof: () => solve((t) => (hot ? shareOf(t, t2) : shareOf(t1, t)) - share, hot ? t2 + 1 : 20, hot ? 5000 : t1 - 1),
          });
        }
        if (kind === 1) {
          const a = r.pick([20, 27, 30, 50, 100, 127, 200]), t1 = a + 273, b = r.pick([-150, -120, -100, -80, -60, -40, -30, -20, -10, 5, 10]), t2 = b + 273, k = r.pick([1, 2, 3, 4, 5]), Q1 = k * t1, Q2 = k * t2;
          if (t1 - t2 < 25) return null;
          return maybeChoice(r, {
            question: `A perfect engine takes ${num(Q1)} J of heat at ${a} °C and leaves ${num(Q2)} J at an unknown cold place. What is the temperature there, in degrees Celsius?`,
            right: { value: b, why: `${a} °C are ${t1} K. The cold place has ${t1} × ${num(Q2)}/${num(Q1)} = ${t2} K, and that is ${num(b)} °C.` },
            wrong: [
              { value: (a * Q2) / Q1, why: "You took the ratio of degrees Celsius. The heats go with temperatures that are counted from absolute zero.", mistake: "celsius", work: [`${a} × ${num(Q2)} / ${num(Q1)} = ${num((a * Q2) / Q1)} °C`] },
              { value: t2, why: "That is right in kelvins. The question asks for degrees Celsius.", mistake: "stopped-early", work: [`${t1} × ${num(Q2)} / ${num(Q1)} = ${t2} K`] },
              { value: (t1 * Q1) / Q2 - 273, why: "The ratio is turned over. The cold place came out hotter than the hot one.", mistake: "upside-down", work: [`${t1} × ${num(Q1)} / ${num(Q2)} = ${n4((t1 * Q1) / Q2)} K`, `${n4((t1 * Q1) / Q2)} − 273 = ${n4(r4((t1 * Q1) / Q2) - 273)} °C`] },
            ],
            typed: { unit: "°C", hint: "Go to kelvins, use the ratio of the heats, and come back." },
            solution: [`Kelvins first: ${a} + 273 = ${t1} K.`, `The temperatures are to each other as the heats: T₂ = ${t1} × ${num(Q2)} / ${num(Q1)} = ${t2} K.`, `Back to Celsius: ${t2} − 273 = ${num(b)} °C.`],
            sense: `Colder than ${a} °C, as it must be, for less heat came out than went in.`,
            proof: () => solve((t) => { const o = oneRound(t1, t + 273); return o.heatOut / o.heatIn - Q2 / Q1; }, -250, a - 1),
          });
        }
        const p1 = r.pick([80, 90, 100, 110, 120]), factor = r.pick([1.25, 1.5, 1.6, 2.5, 3, 4, 0.8, 0.75, 0.6, 0.5, 0.4, 0.3]), p2 = p1 * factor, Q = r.pick([600, 900, 1200, 2400, 3000]), hotter = factor > 1, ans = hotter ? Q / factor : Q * factor;
        const [warm, cool] = hotter ? [factor < 1.3 ? "a pot of boiling water" : factor < 2 ? "a bread oven" : factor < 2.8 ? "a pizza oven" : "a furnace", "a room"] : ["a room", r.pick(["a tank of cold gas", "a very cold chamber"])];
        return maybeChoice(r, {
          question: `A closed flask of thin gas shows a pressure of ${p1} kPa in a room and ${num(p2)} kPa in ${hotter ? warm : cool}. A perfect engine takes ${num(Q)} J of heat out of ${hotter ? warm.replace(/^a /, "the ") : "the room"} and gives off its waste heat ${hotter ? "in the room" : `in ${cool.replace(/^a /, "the ")}`}. How much is that?`,
          right: { value: ans, why: `The pressure of the flask goes with the temperature, and the heats do too. So the waste is ${num(Q)} × ${num(hotter ? p1 : p2)}/${num(hotter ? p2 : p1)} = ${num(ans)} J.` },
          wrong: [
            { value: Q - ans, why: "That is the work. The question asks for the waste heat.", mistake: "work-or-waste", work: [`${num(Q)} − ${num(ans)} = ${num(Q - ans)} J`] },
            { value: hotter ? Q * factor : Q / factor, why: "The ratio is turned over. More heat would come out than went in.", mistake: "upside-down", work: [`${num(Q)} × ${num(hotter ? p2 : p1)} / ${num(hotter ? p1 : p2)} = ${num(hotter ? Q * factor : Q / factor)} J`] },
            { value: Q, why: "Heat does not run through an engine unchanged. A part of it has become work.", mistake: "heat-passes-through", work: ["As much out as in"] },
          ],
          typed: { unit: "J", hint: "What does the pressure in a closed flask of thin gas tell you about the temperature?" },
          solution: ["In a closed flask the pressure of a thin gas goes with the temperature. So the pressures give the ratio of the temperatures.", `Cold to hot that is ${num(hotter ? p1 : p2)}/${num(hotter ? p2 : p1)}.`, "The heats of a perfect engine have the same ratio, for both use the same temperature.", `Waste heat: ${num(Q)} × ${num(hotter ? p1 : p2)} / ${num(hotter ? p2 : p1)} = ${num(ans)} J.`],
          sense: "You never needed a number of degrees. The ratio was enough.",
          proof: () => { const t = 300, o = hotter ? oneRound(t * factor, t) : oneRound(t, t * factor); return (Q * o.heatOut) / o.heatIn; },
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const h = r.pick([600, 700, 750, 800, 900, 1000]), c = r.pick([200, 240, 270, 300, 350, 400]), k = r.pick([1, 1, 1.5, 2, 3]), step = r4((h - c) / (1 + k)), m = c + step;
        if (h - c < 250) return null;
        const same = k === 1;
        return maybeChoice(r, {
          question: `Two perfect engines run in a row. The first works from ${num(h)} K down to a middle place, and the second takes up exactly its waste heat and works from there down to ${c} K. ${same ? "Both give the same work." : `The first gives ${num(k)} times as much work as the second.`} What is the temperature in the middle?`,
          right: { value: m, why: `The heats go as the temperatures, so the works go as the steps in temperature. ${same ? "Equal works mean equal steps." : `The first step must be ${num(k)} times the second.`}` },
          wrong: [
            { value: Math.sqrt(h * c), why: "In the middle of the ratios both engines would turn the same share into work. But the second one gets less heat, so its work would be smaller.", mistake: "wrong-base", work: [`√(${num(h)} × ${c}) = ${num(Math.sqrt(h * c))} K`] },
            { value: same ? h - c : (h + c) / 2, why: same ? "That is the whole step. The middle lies half of it above the cold side." : "That would give equal works.", mistake: "stopped-early", work: [same ? `${num(h)} − ${c} = ${num(h - c)} K` : `(${num(h)} + ${c}) / 2 = ${num((h + c) / 2)} K`] },
            ...(same ? [] : [{ value: h - step, why: `You gave the larger step to the second engine. The first one does ${num(k)} times the work, so it needs the larger step.`, mistake: "other-end", work: [`${c} + ${n4(h - c - step)} = ${n4(h - step)} K`] }]),
            { value: step, why: "That is the step of the second engine. Add it to the temperature of the cold side.", mistake: "stopped-early", work: [`${num(h - c)} / ${num(1 + k)} = ${n4(step)} K`] },
          ],
          typed: { unit: "K", hint: "Say that heat over temperature is 1 J/K everywhere. How large are the three heats, and the two works?" },
          solution: ["The second engine takes up what the first gives off, so heat over temperature is the same at all three places. Call it 1 J/K.", `Then the heats are ${num(h)} J at the top, T J in the middle and ${c} J at the bottom.`, `The works are ${num(h)} − T and T − ${c}.`, same ? `They are equal, so T is half way between: (${num(h)} + ${c}) / 2 = ${n4(m)} K.` : `The first is ${num(k)} times the second, so the step of ${num(h - c)} is cut in ${num(1 + k)} parts, ${num(k)} for the first engine and 1 for the second.`, ...(same ? [] : [`T = ${c} + ${num(h - c)} / ${num(1 + k)} = ${n4(m)} K.`])],
          sense: `Together they do what one engine from ${num(h)} K to ${c} K would do. Nothing is gained or lost by the stop in the middle.`,
          proof: () => solve((t) => { const a = oneRound(h, t), b = oneRound(t, c); return a.work - (k * b.work * a.heatOut) / b.heatIn; }, c + 1, h - 1),
        });
      }
      if (kind === 1) {
        const [h, c, m] = r.pick([[900, 400, 600], [800, 200, 400], [1000, 250, 500], [900, 225, 450], [960, 240, 480], [640, 250, 400], [1000, 360, 600], [810, 250, 450], [1210, 250, 550], [980, 320, 560], [720, 320, 480], [845, 245, 455]] as const);
        return maybeChoice(r, {
          question: `Two perfect engines run in a row. The first works from ${num(h)} K down to a middle place, and the second takes up its waste heat and works from there down to ${c} K. Both turn the same share of their own heat into work. What is the temperature in the middle?`,
          right: { value: m, why: `Equal shares mean equal ratios: ${num(h)}/${m} = ${m}/${c}. So T × T = ${num(h)} × ${c}, and T = ${m} K.` },
          wrong: [
            { value: (h + c) / 2, why: "Half way in degrees the two engines give equal work. But the second one gets less heat, so its share would be larger.", mistake: "grows-evenly", work: [`(${num(h)} + ${c}) / 2 = ${num((h + c) / 2)} K`] },
            { value: h - c, why: "That is the whole step in temperature. The question asks where it has to be cut.", mistake: "stopped-early", work: [`${num(h)} − ${c} = ${num(h - c)} K`] },
            { value: h * c, why: "That is T × T. The root is still missing.", mistake: "stopped-early", work: [`${num(h)} × ${c} = ${num(h * c)}`] },
            { value: (c * c) / m, why: "The ratio is turned over. The middle came out colder than the cold side.", mistake: "upside-down", work: [`${c} × ${c} / ${m} = ${num((c * c) / m)} K`] },
          ],
          typed: { unit: "K", hint: "The share is 1 − cold/hot. When are the shares of the two engines equal?" },
          solution: [`The first engine turns the share 1 − T/${num(h)} into work, the second the share 1 − ${c}/T.`, `They are equal when T/${num(h)} = ${c}/T.`, `Multiply: T × T = ${num(h)} × ${c} = ${num(h * c)}.`, `The root is T = ${m} K.`],
          sense: `${m} is as many times ${c} as ${num(h)} is times ${m}. Temperatures like to be compared by ratios.`,
          proof: () => solve((t) => shareOf(h, t) - shareOf(t, c), c + 1, h - 1),
        });
      }
        const n = r.pick([100, 50, 200, 300, 1000]), [name, t] = r.pick([["boiling water", 373], ["a warm hand", 307], ["the air on a summer day", 303], ["melting lead", 601], ["the surface of Venus", 737], ["boiling nitrogen", 77], ["the surface of Mars at night", 190], ["a pizza oven", 700]] as const), ans = (n * t) / 273;
        return maybeChoice(r, {
          question: `The people of a far island measure temperature with perfect engines too, so their scale has the same zero as kelvins. But they have given melting ice (273 K) the number ${num(n)}. What number do they give to ${name}, which we say is at ${t} K?`,
          right: { value: ans, why: `An engine gives only ratios. The ratio ${t}/273 is the same for them: ${num(n)} × ${t}/273 = ${num(ans)}.` },
          wrong: [
            { value: n + t - 273, why: "You added the difference in kelvins. But their degrees have another size. What both scales share are the ratios.", mistake: "grows-evenly", work: [`${num(n)} ${t > 273 ? "+" : "−"} ${num(Math.abs(t - 273))} = ${num(n + t - 273)}`] },
            { value: (n * 273) / t, why: "The ratio is turned over. What is hotter for us must be hotter for them.", mistake: "upside-down", work: [`${num(n)} × 273 / ${t} = ${num((n * 273) / t)}`] },
            { value: t, why: "That is our number. They count the ice with another one, so all other places change with it.", mistake: "stopped-early", work: [`${t}, as with us`] },
          ].filter((w) => w.value > 0),
          typed: { unit: "of their degrees", hint: "A perfect engine between the two places gives the same ratio of heats for everybody." },
          solution: [`Let a perfect engine run between ${name} and melting ice. The ratio of the two heats is ${t}/273 = ${num(t / 273)}, for everybody.`, "Both scales are made so that temperatures have the ratio of the heats.", `So their number is ${num(n)} × ${t} / 273 = ${num(ans)}.`],
          sense: `${t > 273 ? "Hotter than ice, so more than" : "Colder than ice, so less than"} ${num(n)}. Which number the ice gets is a matter of taste. The ratio is not.`,
          proof: () => solve((x) => { const o = oneRound(Math.max(t, 273), Math.min(t, 273)); return (t > 273 ? x / n : n / x) - o.heatIn / o.heatOut; }, 1, 1e5),
        });
    },
  },
  {
    id: "belongs-to-the-state", name: "Entropy belongs to the state: find a gentle path",
    spot: "Something goes from one state to another, by melting, swelling, warming or rushing into an empty box, and you are asked for its change in entropy. Or two ways between the same states are compared.",
    teach: [
      "You climb a hill by the steep path, a friend by the long road. You arrive with different numbers of steps, but you stand at the same height. Steps belong to the way. Height belongs to the place. In this subject heat and work are the steps, and energy and entropy are the heights.",
      "That gives you a freedom. Do you want to know how much higher the top is? You need not use the way you really came. Take any path on which you can count. For entropy that means a gentle path, one that could be turned around at every moment. On it, add up heat over temperature.",
      "If the temperature stays the same, that is one division: 1 kg of ice takes 334,000 J at 273 K, and 334,000/273 is about 1,220 J/K. If a gas doubles its room at a steady temperature, the heat over the temperature is N k ln 2, for one mole 5.76 J/K. And if it has rushed into an empty box instead, with no heat at all, it stands on the same hilltop. So its entropy has grown by the same 5.76 J/K.",
      "If the temperature changes on the way, every bit of heat has a temperature of its own. The bits ΔT/T then add up to the logarithm of the ratio of the temperatures.",
    ],
    see: {
      demo: { plot: "carnotcycle" },
      guess: "In the first stroke the gas takes in all its heat at 600 K while its room doubles. Divide the heat in by 600 K. Then let the stroke go to 3 times the room. Will the entropy grow half as much again, because 3 is half as much again as 2?",
      saw: "Doubling: 3,458/600 is 5.76 J/K, and that is 8.31 × ln 2. Three times the room: 5,480/600 is 9.13 J/K, or 8.31 × ln 3. It grew by more than half, because it goes with the logarithm. The cold side does not matter for this number at all.",
    },
    plan: [
      "Write down the first state and the last one: temperature, volume, solid or liquid.",
      "Forget how it really happened. Choose a gentle path between the two.",
      "At a steady temperature: heat divided by temperature. For a gas that is N k ln(V₂/V₁).",
      "When it is warmed: heat for one degree times ln(T₂/T₁). For the simple gas in a closed box the heat for one degree is 3/2 N k.",
      "Add the parts, for each body by itself.",
    ],
    say: {
      ask: "A gas rushes into an empty box and takes in no heat. How can its entropy have grown?",
      points: ["Entropy belongs to the state, not to the way", "The rule ΔQ/T holds only for gentle steps, and a rush is not gentle", "A gentle path to the same end lets the gas swell slowly while it takes in heat", "On that path you can count, and the sum is more than zero"],
      model: "Entropy says something about where the gas is now, not about how it got there. In the rush no heat came in, but heat over temperature may only be counted on a gentle path. So I think of another way to the same end: let it swell slowly and push a piston, while heat keeps it warm. On that way heat comes in, and dividing it by the temperature gives the growth. The rushing gas ends in the same state, so it has the same entropy.",
    },
    step: "Find a gentle path",
    before: { lesson: "gases", what: "the gas law, and what happens when a gas swells or is squeezed" },
    make: (r, level): Made | null => {
      const moles = (n: number) => (n === 1 ? "one mole" : n === 0.5 ? "half a mole" : `${num(n)} moles`);
      if (level === 1) {
        if (r.chance(0.5)) {
          const [thing, does, end, T, L, ms] = r.pick([["ice", "melts", "water", 273, 334000, [0.1, 0.2, 0.5, 1, 2, 5]], ["water", "boils away", "steam", 373, 2260000, [0.1, 0.2, 0.5, 1, 2]], ["lead", "melts", "liquid lead", 601, 23000, [0.5, 1, 2, 5, 10]], ["tin", "melts", "liquid tin", 505, 59000, [0.1, 0.2, 0.5, 1, 2]], ["gold", "melts", "liquid gold", 1337, 63700, [0.1, 0.2, 0.5, 1]], ["aluminum", "melts", "liquid aluminum", 933, 397000, [0.5, 1, 2, 5, 20]], ["liquid nitrogen", "boils away", "gas", 77, 199000, [0.2, 0.5, 1, 2, 5]], ["alcohol", "boils away", "vapor", 351, 846000, [0.1, 0.2, 0.5, 1]], ["iron", "melts", "liquid iron", 1811, 247000, [1, 2, 5, 10, 50]]] as const);
          const m = r.pick(ms), Q = m * L, S = Q / T, all = num(Q).includes("×") ? `(${num(Q)})` : num(Q);
          return maybeChoice(r, {
            question: `${num(m)} kg of ${thing} ${does} at a steady ${num(T)} K. For each kilogram that takes ${num(L)} J of heat. By how much does the entropy of the ${thing} grow?`,
            right: { value: S, why: `All the heat, ${num(Q)} J, goes in at ${num(T)} K. Divide the one by the other.` },
            wrong: [
              { value: Q, why: "That is the heat. For the entropy divide it by the temperature at which it goes in.", mistake: "heat-for-entropy", work: [`${num(m)} × ${num(L)} = ${num(Q)}`] },
              ...(m === 1 ? [] : [{ value: L / T, why: `That is for one kilogram. Here there ${m > 1 ? "are" : "is"} ${num(m)} kg.`, mistake: "one-side-only", work: [`${num(L)} / ${num(T)} = ${num(L / T)}`] }]),
              { value: Q / (T - 273), why: "You divided by degrees Celsius. Heat over temperature needs kelvins.", mistake: "celsius", work: [`${num(Q)} / ${num(T - 273)} = ${num(Q / (T - 273))}`] },
              { value: T / Q, why: "The fraction is turned over. More heat must bring more entropy, so the heat belongs on top.", mistake: "upside-down", work: [`${num(T)} / ${all} = ${num(T / Q)}`] },
            ].filter((w) => Number.isFinite(w.value) && w.value > 0),
            typed: { unit: "J/K", hint: "The temperature is steady all the time. So the whole heat may be divided by it at once." },
            solution: [`The heat is ${num(m)} × ${num(L)} = ${num(Q)} J.`, `The temperature stays at ${num(T)} K until the last bit is ${end}. So every joule goes in at the same temperature.`, `ΔS = ${num(Q)} / ${num(T)} = ${num(S)} J/K.`],
            sense: T < 300 ? "The heat goes in at a low temperature, so it brings much entropy." : `The atoms in ${end} are in less order than before, and the entropy says the same.`,
            proof: () => { let S2 = 0; for (let i = 0; i < 1000; i++) S2 += ((m / 1000) * L) / T; return S2; },
          });
        }
        const n = r.pick([0.5, 1, 2, 3, 4, 5]), k = r.pick([2, 3, 4, 5, 10, 1.5]), V = n * r.pick([1, 2, 4, 5, 10, 20]), T = r.pick([280, 300, 350, 400]), ln = round(Math.log(k)), S = round(n * R * ln), gas = r.pick(["helium", "neon", "air", "nitrogen", "argon"]);
        return {
          question: `${capital(moles(n))} of ${gas} ${n > 1 ? "swell" : "swells"} slowly from ${num(V)} to ${num(V * k)} liters at a steady ${T} K. By how much does the entropy of the gas grow? (N k is ${num(n * R)} J/K, and ln ${num(k)} is ${num(ln)}.)`,
          right: { value: S, why: `The heat taken in is N k T ln ${num(k)}. Divided by T that is ${num(n * R)} × ${num(ln)}, about ${num(S)} J/K.` },
          wrong: [
            { value: n * R * k, why: `You multiplied by the ratio of the volumes. But each further liter counts for less, and the sum of all the shares is the logarithm.`, mistake: "grows-evenly", work: [`${num(n * R)} × ${num(k)} = ${num(n * R * k)}`] },
            { value: n * R * T * ln, why: "That is the heat which the gas takes in. Divide it by the temperature.", mistake: "heat-for-entropy", work: [`${num(n * R)} × ${T} × ${num(ln)} = ${num(n * R * T * ln)}`] },
            { value: n * R * (k - 1), why: "You took the growth of the volume as a share of the first volume. But the volume grows on the way, and every share has to be taken of what is there.", mistake: "grows-evenly", work: [`${num(n * R)} × ${num(k - 1)} = ${num(n * R * (k - 1))}`] },
          ],
          typed: { unit: "J/K", hint: "The heat at a steady temperature is N k T ln(V₂/V₁). What is left when you divide by T?" },
          solution: ["At a steady temperature the energy of the gas stays the same, so all the heat goes into the work of swelling, N k T ln(V₂/V₁).", "The entropy is this heat divided by T, and T drops out.", `ΔS = ${num(n * R)} × ln ${num(k)} = ${num(n * R)} × ${num(ln)} = ${num(S)} J/K.`],
          sense: "The temperature does not matter. Only the ratio of the volumes counts, and not how many liters there are.",
          proof: () => { let v = V, s = 0; const d = (V * (k - 1)) / 4000; for (let i = 0; i < 4000; i++) { const P = (n * R * T) / (v + d / 2); s += (P * d) / T; v += d; } return s; },
        };
      }
      if (level === 2) {
        const kind = r.int(0, 3);
        if (kind === 0) {
          const n = r.pick([0.5, 1, 2, 3, 4]), k = r.pick([2, 3, 4, 5, 8, 10, 1.5, 2.5]), a = r.pick([1, 2, 5, 10, 20].filter((x) => x >= n)), empty = a * (k - 1), T = r.pick([290, 300, 320]), ln = round(Math.log(k)), S = round(n * R * ln), gas = r.pick(["helium", "neon", "argon", "air", "nitrogen"]);
          return maybeChoice(r, {
            question: `${capital(moles(n))} of ${gas} ${n > 1 ? "are" : "is"} in a flask of ${num(a)} ${a === 1 ? "liter" : "liters"} at ${T} K. A tap is opened, and the gas rushes into an empty flask of ${num(empty)} ${empty === 1 ? "liter" : "liters"}. No heat goes in or out, and no work is done. By how much does its entropy grow? (N k is ${num(n * R)} J/K.)`,
            right: { value: S, why: `The gas now has ${num(a + empty)} liters, ${num(k)} times the room, at the same temperature. A gentle path to this state gives ${num(n * R)} × ln ${num(k)}, about ${num(S)} J/K.` },
            wrong: [
              { value: 0, why: "No heat came in, that is true. But heat over temperature gives the entropy only for gentle steps, and this was a rush.", mistake: "no-heat-no-change", work: ["ΔQ = 0, so ΔS = 0"] },
              { value: n * R * k, why: "You multiplied by the ratio of the volumes. The shares of the growing volume add up to its logarithm.", mistake: "grows-evenly", work: [`${num(n * R)} × ${num(k)} = ${num(n * R * k)}`] },
              ...(k === 2 ? [] : [{ value: n * R * Math.log(k - 1), why: "You took the ratio of the two flasks. The gas fills both of them at the end, so the whole room counts.", mistake: "one-side-only", work: [`${num(n * R)} × ln ${num(k - 1)} = ${num(n * R * Math.log(k - 1))}`] }]),
              { value: n * R * T * ln, why: "That is the heat which the gas would have taken in on the gentle path. Divide it by the temperature.", mistake: "heat-for-entropy", work: [`${num(n * R)} × ${T} × ${num(ln)} = ${num(n * R * T * ln)}`] },
            ].filter((w) => w.value >= 0),
            typed: { unit: "J/K", hint: "The entropy depends only on the first and the last state. Which gentle path leads from the one to the other?" },
            solution: ["No heat and no work: the energy of the gas stays the same, and for a thin gas the temperature too.", `So only the room has changed, from ${num(a)} to ${num(a + empty)} liters, ${num(k)} times as much.`, "Now find a gentle path to the same end: let the gas push a piston slowly while heat keeps it at the same temperature.", `On that path ΔS = N k ln ${num(k)} = ${num(n * R)} × ${num(ln)} = ${num(S)} J/K.`, "Entropy belongs to the state, so the rushing gas has gained just as much."],
            sense: `At ${T} K this means ${num(n * R * T * ln)} J of work that nobody caught.`,
            proof: () => { let v = a, s = 0; const d = empty / 4000; for (let i = 0; i < 4000; i++) { s += ((n * R * T) / (v + d / 2)) * (d / T); v += d; } return s; },
          });
        }
        if (kind === 1) {
          const T = r.pick([200, 250, 280, 300, 320, 350, 400]), S = r.pick([2, 3, 4, 5, 6, 8, 12, 15]), Q = S * T, Q2 = Q * r.pick([1.2, 1.5, 0.7, 0.8]), who = r.pick(PEOPLE), rush = r.chance(0.5);
          return maybeChoice(r, {
            question: rush
              ? `${who} lets a gas swell slowly at a steady ${T} K. It takes in ${num(Q)} J of heat and ends in state B. Then the same gas is brought back to the start, and this time it rushes into an empty space and ends in the same state B. No heat goes in. By how much does its entropy grow in the rush?`
              : `A gas swells slowly at a steady ${T} K and takes in ${num(Q)} J of heat, from state A to state B. ${who} finds another gentle path from A to B, on which the gas takes in ${num(Q2)} J at various temperatures. By how much does the entropy of the gas grow on the second path?`,
            right: { value: S, why: `On the first path all the heat goes in at ${T} K, so the entropy grows by ${num(Q)}/${T} = ${S} J/K. Both ways end in the same state, so it is the same on both.` },
            wrong: [
              rush ? { value: 0, why: "ΔQ/T may be counted only on a gentle path, and the rush is none. The first path is gentle, and it leads to the same state.", mistake: "no-heat-no-change", work: ["No heat, no entropy: 0"] }
                : { value: Q2 / T, why: `You divided the second heat by the temperature of the first path. On the second path the bits of heat went in at other temperatures.`, mistake: "wrong-base", work: [`${num(Q2)} / ${T} = ${num(Q2 / T)}`] },
              { value: Q, why: "That is a heat. Divide it by the temperature at which it goes in.", mistake: "heat-for-entropy", work: [`${num(Q)} J in, so ${num(Q)}`] },
              { value: T / Q, why: "The fraction is turned over. Entropy is heat divided by temperature.", mistake: "upside-down", work: [`${T} / ${num(Q)} = ${num(T / Q)}`] },
            ],
            typed: { unit: "J/K", hint: "What belongs to the state and what belongs to the way? On which path can you count?" },
            solution: ["Entropy belongs to the state. Both ways begin in the same state and end in the same one, so the change is the same.", `Take the path on which you can count. There all the heat goes in at ${T} K.`, `ΔS = ${num(Q)} / ${T} = ${S} J/K, on ${rush ? "the slow path and in the rush" : "the first path and on the second"}.`],
            sense: rush ? "In the rush nothing else has lost any entropy. So this is entropy newly made." : "The heats differ, because heat belongs to the way. So the gas must have done different amounts of work.",
            // Another way: turn the heat into a ratio of volumes, and count the entropy in small steps of volume.
            proof: () => { const grow = Math.exp(Q / T / R); return area((v) => R / v, 1, grow, 4000); },
          });
        }
        if (kind === 2) {
          const n = r.pick([0.5, 1, 2, 3, 4]), T1 = r.pick([200, 250, 280, 300, 400]), k = r.pick([1.2, 1.25, 1.5, 1.6, 2, 2.5, 3, 4]), T2 = T1 * k, C = 1.5 * n * R, ln = round(Math.log(k)), S = round(C * ln);
          return maybeChoice(r, {
            question: `${capital(moles(n))} of helium in a closed bottle ${n > 1 ? "are" : "is"} warmed gently from ${T1} K to ${num(T2)} K. The energy inside is 3/2 N k T, so each degree takes ${num(C)} J. By how much does the entropy of the helium grow?`,
            right: { value: S, why: `Each bit of heat is ${num(C)} × ΔT, and divided by T it is ${num(C)} × ΔT/T. The shares add up to ln(${num(T2)}/${T1}) = ${num(ln)}.` },
            wrong: [
              { value: C * (T2 - T1), why: "That is all the heat. For the entropy each bit of it must be divided by the temperature at that moment.", mistake: "heat-for-entropy", work: [`${num(C)} × ${num(T2 - T1)} = ${num(C * (T2 - T1))}`] },
              { value: (C * (T2 - T1)) / T1, why: "You divided all the heat by the temperature at the start. But the gas gets hotter, and the later joules bring less entropy.", mistake: "grows-evenly", work: [`${num(C)} × ${num(T2 - T1)} / ${T1} = ${num((C * (T2 - T1)) / T1)}`] },
              { value: (C * (T2 - T1)) / T2, why: "You divided all the heat by the temperature at the end. But the first joules went in at a lower one and brought more.", mistake: "grows-evenly", work: [`${num(C)} × ${num(T2 - T1)} / ${num(T2)} = ${num((C * (T2 - T1)) / T2)}`] },
              { value: C * k, why: "You multiplied by the ratio of the temperatures. The shares ΔT/T add up to its logarithm.", mistake: "grows-evenly", work: [`${num(C)} × ${num(k)} = ${num(C * k)}`] },
            ],
            typed: { unit: "J/K", hint: "Every bit of heat goes in at a different temperature. What do all the shares ΔT/T add up to?" },
            solution: ["The bottle is closed, so no work is done and all the heat stays inside.", `For a small step ΔT the heat is ${num(C)} × ΔT, and the entropy grows by ${num(C)} × ΔT/T.`, `The shares ΔT/T from ${T1} to ${num(T2)} add up to ln(${num(T2)}/${T1}) = ln ${num(k)} = ${num(ln)}.`, `ΔS = ${num(C)} × ${num(ln)} = ${num(S)} J/K.`],
            sense: `It lies between ${num((C * (T2 - T1)) / T2)}, as if all the heat had gone in at the end, and ${num((C * (T2 - T1)) / T1)}, as if all had gone in at the start.`,
            proof: () => soak(C, T1, T2),
          });
        }
        const m = r.pick([0.25, 0.5, 1, 1.5, 2, 5]), a = r.pick([5, 10, 15, 20]), b = r.pick([40, 50, 60, 80, 90, 100]), T1 = a + 273, T2 = b + 273, ln = round(Math.log(T2 / T1)), S = round(m * WATER * ln), Q = m * WATER * (b - a);
        return maybeChoice(r, {
          question: `${num(m)} kg of water is warmed from ${a} °C to ${b} °C. Each kilogram takes 4,200 J for each degree. By how much does the entropy of the water grow?`,
          right: { value: S, why: `The bits of heat, each divided by its own temperature, add up to ${num(m * WATER)} × ln(${T2}/${T1}), about ${num(S)} J/K.` },
          wrong: [
            { value: m * WATER * Math.log(b / a), why: "You took the ratio of degrees Celsius. In kelvins the temperature grows much less.", mistake: "celsius", work: [`${num(m * WATER)} × ln(${b}/${a}) = ${num(m * WATER * Math.log(b / a))}`] },
            { value: Q, why: "That is all the heat. For the entropy each bit of it must be divided by the temperature at that moment.", mistake: "heat-for-entropy", work: [`${num(m * WATER)} × ${b - a} = ${num(Q)}`] },
            { value: Q / T1, why: "You divided all the heat by the temperature at the start. The later joules go in at a higher one and bring less.", mistake: "grows-evenly", work: [`${num(Q)} / ${T1} = ${num(Q / T1)}`] },
          ],
          typed: { unit: "J/K", hint: "Kelvins first. Then add up ΔT/T from the start to the end: that is a logarithm." },
          solution: [`Kelvins first: from ${T1} K to ${T2} K.`, `A small step ΔT takes ${num(m)} × 4,200 × ΔT = ${num(m * WATER)} × ΔT, and the entropy grows by ${num(m * WATER)} × ΔT/T.`, `The shares ΔT/T add up to ln(${T2}/${T1}) = ${num(ln)}.`, `ΔS = ${num(m * WATER)} × ${num(ln)} = ${num(S)} J/K.`],
          sense: `If all ${num(Q)} J had gone in at the average of ${num((T1 + T2) / 2)} K, it would be ${num(Q / ((T1 + T2) / 2))} J/K. That is nearly the same.`,
          proof: () => soak(m * WATER, T1, T2),
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const n = r.pick([1, 2, 3, 4]), kv = r.pick([1.5, 2, 3, 4, 0.5, 5]), T1 = r.pick([200, 250, 300, 400]), kt = r.pick([0.5, 0.75, 0.8, 1.5, 2, 3]), T2 = T1 * kt, V1 = n * r.pick([2, 4, 5, 10, 20]), a = r4(n * R * Math.log(kv)), b = r4(1.5 * n * R * Math.log(kt)), S = a + b;
        if (S < 3) return null;
        const part = (x: number) => (x < 0 ? `(${n4(x)})` : n4(x));
        return maybeChoice(r, {
          question: `${capital(moles(n))} of helium ${n > 1 ? "go" : "goes"} from ${V1} liters at ${T1} K to ${num(V1 * kv)} liters at ${num(T2)} K, in some rough way that nobody has watched. By how much does the entropy of the gas grow? (N k is ${num(n * R)} J/K, and S = N k (ln V + 3/2 ln T) + constant.)`,
          right: { value: S, why: `The change of the volume gives ${num(n * R)} × ln ${num(kv)}, about ${n4(a)}, and the change of the temperature ${num(1.5 * n * R)} × ln ${num(kt)}, about ${n4(b)} J/K.` },
          wrong: [
            { value: a, why: "That is the part from the change of the room. The temperature has changed too.", mistake: "one-side-only", work: [`${num(n * R)} × ln ${num(kv)} = ${n4(a)}`] },
            { value: b, why: "That is the part from the change of the temperature. The room has changed too.", mistake: "one-side-only", work: [`${num(1.5 * n * R)} × ln ${num(kt)} = ${n4(b)}`] },
            { value: a - b, why: `You took the second part away. But ${kt > 1 ? "a hotter gas has more entropy, so it is added" : "the gas got colder, so its logarithm is already below zero"}.`, mistake: "in-or-out", work: [`${n4(a)} − ${part(b)} = ${n4(a - b)}`] },
            { value: a + b / 1.5, why: "You gave the temperature the same weight as the volume. For each degree the gas takes 3/2 N k, so the 3/2 belongs in front of ln T.", mistake: "stopped-early", work: [`${num(n * R)} × (ln ${num(kv)} + ln ${num(kt)}) = ${num(a + b / 1.5)}`] },
          ].filter((w) => w.value > 0.1),
          typed: { unit: "J/K", hint: "Go there gently in two steps: first change the room at a steady temperature, then the temperature in a closed box." },
          solution: ["How it happened does not matter. Only the two states count. So choose two gentle steps.", `First let the room change at a steady ${T1} K: ${num(n * R)} × ln ${num(kv)} = ${n4(a)} J/K.`, `Then ${kt > 1 ? "warm" : "cool"} it in a closed box: 3/2 × ${num(n * R)} × ln ${num(kt)} = ${n4(b)} J/K.`, `Together: ${n4(a)} ${b < 0 ? "−" : "+"} ${n4(Math.abs(b))} = ${num(S)} J/K.`],
          sense: b < 0 ? "Cooling took some entropy away, but the larger room gave more." : a < 0 ? "Less room took some entropy away, but the warming gave more." : "Both more room and more warmth add entropy.",
          // Another way: the other order of the steps, first the temperature, then the room, each in small steps.
          proof: () => area((T) => (1.5 * n * R) / T, T1, T2) + area((v) => (n * R) / v, V1, V1 * kv),
        });
      }
      if (kind === 1) {
        const [ga, gb] = r.pick([["helium", "argon"], ["nitrogen", "oxygen"], ["neon", "helium"], ["argon", "nitrogen"]] as const), n1 = r.pick([1, 2, 3, 4]), n2 = r.pick([1, 2, 3, 4]), v = r.pick([5, 10, 12, 20]), V1 = n1 * v, V2 = n2 * v, V = V1 + V2, s1 = r4(n1 * R * Math.log(V / V1)), s2 = r4(n2 * R * Math.log(V / V2)), S = s1 + s2, times1 = round(V / V1), times2 = round(V / V2);
        return maybeChoice(r, {
          question: `A box has a thin wall inside. On the left are ${V1} liters with ${moles(n1)} of ${ga}, on the right ${V2} liters with ${moles(n2)} of ${gb}, both equally warm. The wall is pulled out, and the gases mix. No heat goes in or out. By how much does the entropy grow in all? (N k is 8.31 J/K for each mole.)`,
          right: { value: S, why: `Each gas now has all ${V} liters. The ${ga} gains ${n4(s1)} J/K and the ${gb} ${n4(s2)} J/K.` },
          wrong: [
            { value: 0, why: "No heat came in, that is true. But each gas has spread into more room, and it never goes back by itself.", mistake: "no-heat-no-change", work: ["ΔQ = 0, so ΔS = 0"] },
            { value: s1, why: `That is the ${ga} alone. The ${gb} has more room now too.`, mistake: "one-side-only", work: [`${num(n1 * R)} × ln(${V}/${V1}) = ${n4(s1)}`] },
            { value: s2, why: `That is the ${gb} alone. The ${ga} has more room now too.`, mistake: "one-side-only", work: [`${num(n2 * R)} × ln(${V}/${V2}) = ${n4(s2)}`] },
            { value: n1 * R * times1 + n2 * R * times2, why: "You used the ratios of the volumes. The shares of a growing volume add up to its logarithm.", mistake: "grows-evenly", work: [`${num(n1 * R)} × ${num(times1)} + ${num(n2 * R)} × ${num(times2)} = ${num(n1 * R * times1 + n2 * R * times2)}`] },
          ],
          typed: { unit: "J/K", hint: "Look at each gas by itself. How much room did it have, and how much has it now?" },
          solution: ["The atoms of thin gases do not notice each other. So look at each gas by itself: it has spread from its part into the whole box.", `The ${ga}: from ${V1} to ${V} liters, ${num(n1 * R)} × ln(${V}/${V1}) = ${n4(s1)} J/K.`, `The ${gb}: from ${V2} to ${V} liters, ${num(n2 * R)} × ln(${V}/${V2}) = ${n4(s2)} J/K.`, `Together ${n4(s1)} + ${n4(s2)} = ${num(S)} J/K.`],
          sense: "Neither gas took in any heat, and nothing outside has changed. So all of this is newly made, and that is why gases never unmix by themselves.",
          proof: () => { let s = 0; for (const [n, from] of [[n1, V1], [n2, V2]]) { let x = from; const d = (V - from) / 2000; for (let i = 0; i < 2000; i++) { s += ((n * R) / (x + d / 2)) * d; x += d; } } return s; },
        });
      }
      const metal = r.chance(0.5), [name, c, T, power] = metal ? [...r.pick([["copper", 11], ["silver", 6], ["platinum", 35], ["gold", 3.7]] as const), r.pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.6]), 1] as const : [...r.pick([["salt", 2], ["quartz", 0.56], ["silicon", 0.26]] as const), r.pick([2, 3, 4, 5, 6]), 3] as const;
      const heat = r4((c * T ** (power + 1)) / (power + 1)), S = (c * T ** power) / power, last = c * T ** power, law = power === 1 ? `${num(c)} × T` : `${num(c)} × T³`;
      return maybeChoice(r, {
        question: `By the third law ${name} has no entropy at absolute zero. ${metal ? "Close to it" : "At low temperatures"}, one kilogram of ${name} takes ${law} millijoules for each degree. So the warmer it gets, the more it takes. How much entropy does it have at ${num(T)} K?`,
        right: { value: S, why: power === 1 ? `Each step brings ${num(c)} × T × ΔT, divided by T. T drops out, and ${num(c)} is left for every degree.` : `Each step brings ${num(c)} × T³ × ΔT, divided by T. That leaves T², and the squares add up to T³/3.` },
        wrong: [
          { value: heat, why: "That is all the heat that has gone in. Each bit of it must be divided by the temperature at that moment.", mistake: "heat-for-entropy", work: [`${num(c)} × ${num(T)}${raised(power + 1)} / ${power + 1} = ${n4(heat)}`] },
          { value: heat / T, why: "You divided all the heat by the temperature at the end. The bits went in at lower temperatures, and there they bring more entropy.", mistake: "grows-evenly", work: [`${n4(heat)} / ${num(T)} = ${num(heat / T)}`] },
          ...(power === 3 ? [{ value: last, why: "That is the heat for one degree at the end. The entropy is the sum of all the steps on the way.", mistake: "stopped-early", work: [`${num(c)} × ${num(T)}³ = ${num(last)}`] }] : [{ value: 2 * S, why: "You divided by the average temperature, but took the heat for a degree at the end. Both of them grow on the way.", mistake: "grows-evenly", work: [`${num(last)} × ${num(T)} / ${num(T / 2)} = ${num(2 * S)}`] }]),
        ],
        typed: { unit: "mJ/K", hint: "Go up from zero in small steps ΔT. What is the heat of one step, and what is it divided by T?" },
        solution: power === 1
          ? ["Start at absolute zero, where the entropy is zero, and warm it gently.", `A step ΔT at the temperature T takes the heat ${num(c)} × T × ΔT.`, `Divided by T it brings the entropy ${num(c)} × ΔT. The T has dropped out, so every step counts the same.`, `All steps up to ${num(T)} K: ${num(c)} × ${num(T)} = ${num(S)} mJ/K.`]
          : ["Start at absolute zero, where the entropy is zero, and warm it gently.", `A step ΔT at the temperature T takes the heat ${num(c)} × T³ × ΔT.`, `Divided by T it brings the entropy ${num(c)} × T² × ΔT.`, "The bits T² × ΔT add up to T³/3, like the slices of a pyramid: a third of the base times the height.", `So S = ${num(c)} × ${num(T)}³ / 3 = ${num(S)} mJ/K.`],
        sense: "There is no unknown constant in it. The third law has given entropy a zero to count from.",
        proof: () => area((t) => (c * t ** power) / t, 0, T),
      });
    },
  },
  {
    id: "entropy-grows", name: "Count everybody's entropy",
    spot: "Heat leaks from hot to cold, something rubs, freezes or cools, or a claim has to be checked. You are asked for the total change in entropy, or for the work that was lost.",
    teach: [
      "Give 100 dollars to somebody who has 1,000, and it is a tenth more. Give them to somebody who has 100, and it doubles what is there. The same money means more where there is little. Heat is like that. The same joule brings more entropy to a cold thing than to a hot one, because it is divided by the smaller temperature.",
      "Now let 1,000 J go from a stove at 500 K into a room at 250 K, to have round numbers. The stove loses 1,000/500 = 2 J/K, and the room gains 1,000/250 = 4 J/K. In total there are 2 J/K more than before. Nobody has brought them. Heat that falls through a difference always makes some.",
      "One body alone may well lose entropy. Water that freezes does, and so does your tea as it cools. But then look around for who has gained: the air, the kitchen, the ground. Count everybody, and the total never falls.",
      "What has been made has a price. Multiply it by the temperature of the coldest place you have, and you get the work that could have been done and was not.",
    ],
    see: {
      demo: { plot: "blockentropy" },
      guess: "Two equal copper blocks touch, one at 360 K and one at 280 K. The curve shows the change of the total entropy as heat moves over. Where will its top be, and at which temperature are the two blocks there?",
      saw: "The top is at 154 kJ, and there both blocks have 320 K. About 61 J/K have been made by then. Before the top the total can still grow, so heat keeps moving. At the top it stops.",
    },
    plan: [
      "List everybody who gives or takes heat, with the temperature of each one.",
      "For each one: heat divided by its own temperature, plus if heat goes in, minus if it goes out. Work brings no entropy.",
      "A body that warms or cools on the way needs the logarithm: heat for one degree times ln(end/start).",
      "Add them all up. The total must not be below zero.",
      "If the lost work is asked, multiply the total by the coldest temperature.",
    ],
    say: {
      ask: "My room gets tidier when I clean it, and water turns into neat ice. Does entropy not go down there?",
      points: ["A part of the world may well lose entropy", "The law speaks of the total", "The freezer gives heat to the kitchen, and that gains more than the water lost", "You give off heat too while you work"],
      model: "For the water alone it does go down, and that is allowed. The law is about everything that takes part. The freezer pumps the heat out of the water and gives it to the kitchen, along with the work of its motor. So the kitchen gains more entropy than the water has lost. It is the same with my room. The books are in order, but I got warm while I carried them, and my heat has gone into the air. If you find a loss somewhere, look for the larger gain beside it.",
    },
    step: "It only goes up",
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.7)) {
          const [story, h, c, Qs] = r.pick([
            ["leak through the wall of a house from the warm room to the winter air", [293, 295, 298], [250, 260, 265, 270], [1000, 2000, 5000, 10000, 20000]],
            ["go from a hot stove into the air of a kitchen", [450, 500, 600, 700], [290, 295, 300], [1000, 2000, 3000, 6000]],
            ["go from a large tank of hot water into the cold ground", [330, 340, 350, 360], [280, 285, 290], [2000, 5000, 10000, 40000]],
            ["leak from the kitchen into a freezer", [290, 295, 300], [250, 255, 258], [500, 1000, 3000, 5000]],
            ["go from a glowing iron plate into a river", [800, 1000, 1200], [280, 285, 290], [2000, 4000, 8000, 12000]],
            ["leak from a hot block into a cold block along a metal rod", [400, 450, 500, 600], [200, 250, 300], [600, 900, 1200, 1800, 3000]],
          ] as const);
          const hot = r.pick(h), cold = r.pick(c), Q = r.pick(Qs), gain = r4(Q / cold), loss = r4(Q / hot), S = gain - loss;
          return maybeChoice(r, {
            question: `${num(Q)} J of heat ${story}. It is ${num(hot)} K on the hot side and ${cold} K on the cold side, and both stay as they are. By how much does the total entropy grow?`,
            right: { value: S, why: `The cold side gains ${num(Q)}/${cold}, about ${n4(gain)} J/K, and the hot side loses ${num(Q)}/${num(hot)}, about ${n4(loss)} J/K.` },
            wrong: [
              { value: 0, why: "The joules balance, what one loses the other gains. But the entropy is heat divided by temperature, and the two temperatures differ.", mistake: "heat-for-entropy", work: [`${num(Q)} − ${num(Q)} = 0`] },
              { value: gain, why: "That is the gain of the cold side alone. The hot side has lost some.", mistake: "one-side-only", work: [`${num(Q)} / ${cold} = ${n4(gain)}`] },
              { value: gain + loss, why: "You added both. But heat goes out of the hot side, so its entropy shrinks.", mistake: "in-or-out", work: [`${n4(gain)} + ${n4(loss)} = ${num(gain + loss)}`] },
              { value: Q / (hot - cold), why: "You divided by the difference. Each side has its own temperature, so there are two divisions.", mistake: "wrong-base", work: [`${num(Q)} / ${num(hot - cold)} = ${num(Q / (hot - cold))}`] },
            ],
            typed: { unit: "J/K", hint: "Two divisions, one for each side. Which side gains and which one loses?" },
            solution: [`The hot side loses ${num(Q)} J at ${num(hot)} K: its entropy falls by ${num(Q)} / ${num(hot)} = ${n4(loss)} J/K.`, `The cold side gains the same joules at ${cold} K: its entropy grows by ${num(Q)} / ${cold} = ${n4(gain)} J/K.`, `In total: ${n4(gain)} − ${n4(loss)} = ${num(S)} J/K more than before.`],
            sense: "It must be more than zero, for heat runs this way by itself and never back.",
            // Another way: the work that a perfect engine would have got, divided by the temperature of the cold side.
            proof: () => { const o = oneRound(hot, cold); return ((Q * o.work) / o.heatIn) / cold; },
          });
        }
        const [story, T, Ws] = r.pick([
          ["A car brakes, and its %W J of motion end up as heat in the air at %T K", [270, 280, 290, 300], [30000, 100000, 200000, 400000]],
          ["A box slides over a floor and comes to rest. Its %W J of motion end up as heat in the room at %T K", [290, 295, 300], [50, 100, 200, 500]],
          ["A paddle stirs a large lake at %T K and does %W J of work on it", [280, 285, 290], [500, 1000, 5000]],
          ["An electric heater turns %W J of electric work into heat for a room at %T K", [290, 293, 295], [10000, 50000, 100000]],
          ["A waterfall brings down %W J of motion in each second, and all of it warms the river at %T K", [280, 283, 290], [200000, 500000, 800000]],
          ["A skier glides down a slope at a steady speed, and %W J end up as heat in the snow and the air at %T K", [260, 265, 270], [50000, 100000, 300000]],
        ] as const), t = r.pick(T), W = r.pick(Ws), S = W / t;
        return {
          question: `${story.replace("%W", num(W)).replace("%T", String(t))}. By how much does the total entropy grow${story.includes("each second") ? " in each second" : ""}?`,
          right: { value: S, why: `Work brings no entropy, but the heat that it turns into does: ${num(W)}/${t}, about ${num(S)} J/K. Nobody has lost any.` },
          wrong: [
            { value: 0, why: "No heat came from outside, that is true. But the work has turned into heat here, and this heat brings entropy.", mistake: "no-heat-no-change", work: ["No heat from outside, so 0"] },
            { value: W, why: "That is the heat. For the entropy divide it by the temperature where it goes in.", mistake: "heat-for-entropy", work: [`${num(W)} J, so ${num(W)}`] },
            { value: W / (t - 273), why: "You divided by degrees Celsius. Heat over temperature needs kelvins.", mistake: "celsius", work: [`${num(W)} / ${num(t - 273)} = ${num(W / (t - 273))}`] },
          ].filter((w) => w.value >= 0),
          typed: { unit: "J/K", hint: "All the work becomes heat, at one temperature." },
          solution: [`Rubbing, stirring and the like turn all the work into heat: ${num(W)} J at ${t} K.`, `This heat brings the entropy ${num(W)} / ${t} = ${num(S)} J/K.`, "Work carries no entropy, so nothing was lost anywhere to make up for it. All of this is new."],
          sense: "That is why friction never runs backward: the entropy would have to go down again.",
          proof: () => { let left = W, s = 0; for (let i = 0; i < 1000; i++) { s += W / 1000 / t; left -= W / 1000; } return Math.abs(left) < 1e-3 * W ? s : NaN; },
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        const h = r.pick([400, 450, 500, 600, 750, 800, 1000]), c = r.pick([250, 280, 300, 320]);
        if (kind === 0) {
          const k = r.pick([1, 2, 2.5, 3, 4, 5]), Q = k * h, best = 1 - c / h, share = round(best * r.pick([0.4, 0.5, 0.6, 0.7, 0.8]), 2), W = Q * share, half = r4((Q - W) / c), full = r4(Q / c), S = half - k;
          return maybeChoice(r, {
            question: `A real engine takes ${num(Q)} J of heat at ${num(h)} K in each round, does ${num(W)} J of work and gives off the rest at ${c} K. By how much does the total entropy grow in each round?`,
            right: { value: S, why: `The hot side loses ${num(Q)}/${num(h)} = ${num(k)} J/K. The cold side gains ${n5(Q - W)}/${c}, about ${n4(half)} J/K. The engine is as before.` },
            wrong: [
              { value: full - k, why: "You let all the heat arrive at the cold side. A part of it has become work, and work carries no entropy.", mistake: "heat-passes-through", work: [`${n4(full)} − ${num(k)} = ${num(full - k)}`] },
              { value: half, why: "That is what the cold side gains. The hot side has lost some.", mistake: "one-side-only", work: [`${n5(Q - W)} / ${c} = ${n4(half)}`] },
              { value: half + k, why: "You added both. But heat goes out of the hot side, so its entropy shrinks.", mistake: "in-or-out", work: [`${n4(half)} + ${num(k)} = ${num(half + k)}`] },
              { value: half - W / h, why: `You took the work out of the hot side. But the whole ${num(Q)} J came from there.`, mistake: "work-or-waste", work: [`${n4(half)} − ${num(W)} / ${num(h)} = ${num(half - W / h)}`] },
            ].filter((w) => w.value > 0),
            typed: { unit: "J/K", hint: "Who gives heat, who gets heat, and at which temperature? The engine itself is unchanged after a round." },
            solution: [`The hot side gives ${num(Q)} J at ${num(h)} K and loses ${num(Q)} / ${num(h)} = ${num(k)} J/K.`, `The cold side gets ${num(Q)} − ${num(W)} = ${n5(Q - W)} J at ${c} K and gains ${n5(Q - W)} / ${c} = ${n4(half)} J/K.`, "The engine is as it was, and the work carries no entropy.", `In total: ${n4(half)} − ${num(k)} = ${num(S)} J/K.`],
            sense: `A perfect engine would have made none, and it would have done ${num(Q * best)} J of work instead of ${num(W)}.`,
            // Another way: the work that is missing, divided by the cold temperature.
            proof: () => { const o = oneRound(h, c); return ((Q * o.work) / o.heatIn - W) / c; },
          });
        }
        if (kind === 1) {
          const k = r.pick([1, 2, 3, 4, 5, 6]), Q = k * h, full = r4(Q / c), made = r4(full - k), lost = Q - c * k;
          return maybeChoice(r, {
            question: `${num(Q)} J of heat leak from a block at ${num(h)} K into one at ${c} K, the coldest place around. How much work could a perfect engine have got out of this heat?`,
            right: { value: lost, why: `The leak makes ${num(Q)}/${c} − ${num(k)}, about ${n4(made)} J/K. Times ${c} K that is about ${num(lost)} J of work that was lost.` },
            wrong: [
              { value: made, why: `That is the entropy that was made, in J/K. Multiply it by the ${c} K of the coldest place to get the work.`, mistake: "stopped-early", work: [`${n4(full)} − ${num(k)} = ${n4(made)}`] },
              { value: Q, why: "Not all of the heat could have become work. A part must go to the cold side even with a perfect engine.", mistake: "energy-is-enough", work: [`All ${num(Q)} J`] },
              { value: Q - lost, why: "That is the heat which has to go to the cold side in any case. The work is the other part.", mistake: "work-or-waste", work: [`${num(Q)} × ${c} / ${num(h)} = ${num(Q - lost)} J`] },
              { value: h * made, why: `You multiplied by the hot temperature. The extra entropy leaves at the cold place, so ${c} K counts.`, mistake: "wrong-base", work: [`${num(h)} × ${n4(made)} = ${num(h * made)} J`] },
            ],
            typed: { unit: "J", hint: "Work out the entropy that was made. Its price is the coldest temperature times that." },
            solution: [`The hot block loses ${num(Q)} / ${num(h)} = ${num(k)} J/K, and the cold one gains ${num(Q)} / ${c} = ${n4(full)} J/K.`, `So ${n4(full)} − ${num(k)} = ${n4(made)} J/K are made.`, `Each of them costs ${c} J of work, for that much more heat is now in the cold place.`, `${c} × (${num(Q)} / ${c} − ${num(k)}) = ${num(Q)} − ${num(c * k)} = ${num(lost)} J.`],
            sense: `The rule for the perfect engine says the same: ${num(Q)} × (1 − ${c}/${num(h)}) is ${num(lost)} J.`,
            proof: () => { const o = oneRound(h, c); return (Q * o.work) / o.heatIn; },
          });
        }
        const k = r.pick([1, 2, 4, 5]), Q = k * h, best = 1 - c / h, ok = r.chance(0.5), share = round(best * (ok ? r.pick([0.7, 0.8, 0.9]) : r.pick([1.12, 1.2, 1.3])), 2), W = Q * share, half = r4((Q - W) / c), all = r4(Q / c) - k, S = half - k;
        if (share > 0.9 || Math.abs(S) < 0.05 * k) return null;
        const verdict = (x: number) => `${num(x)} J/K, so it is ${x > 0 ? "possible" : "impossible"}`;
        return {
          question: `An inventor claims that an engine takes ${num(Q)} J of heat at ${num(h)} K, does ${num(W)} J of work and gives off the rest at ${c} K. Check the claim by the total entropy. What does it change by in each round, and is the claim possible?`,
          right: { text: verdict(S), value: S, why: `The cold side gains ${n5(Q - W)}/${c}, about ${n4(half)} J/K, and the hot side loses ${num(k)} J/K. The total ${S > 0 ? "grows, and that is allowed" : "would fall, and that never happens"}.` },
          wrong: [
            { text: verdict(-S), value: -S, why: "You took the cold side away from the hot one. The cold side gains, because heat goes in there, and the hot side loses.", mistake: "in-or-out", work: [`${num(k)} − ${n4(half)} = ${num(-S)}`] },
            { text: verdict(all), value: all, why: `You let all ${num(Q)} J arrive at the cold side. But ${num(W)} J have become work, and work carries no entropy.`, mistake: "heat-passes-through", work: [`${n4(all + k)} − ${num(k)} = ${num(all)}`] },
            { text: verdict(half), value: half, why: "That is the gain of the cold side alone. The hot side has lost some.", mistake: "one-side-only", work: [`${n5(Q - W)} / ${c} = ${n4(half)}`] },
          ],
          solution: [`The hot side gives ${num(Q)} J at ${num(h)} K and loses ${num(Q)} / ${num(h)} = ${num(k)} J/K.`, `The cold side gets ${num(Q)} − ${num(W)} = ${n5(Q - W)} J at ${c} K and gains ${n5(Q - W)} / ${c} = ${n4(half)} J/K.`, "The engine itself comes back to its start, so its entropy does not change.", `In total: ${n4(half)} − ${num(k)} = ${num(S)} J/K. ${S > 0 ? "It grows, so the claim is possible." : "It would fall, so there is no such engine."}`],
          sense: `The limit says the same: at most ${num(100 * best)} percent can become work, and the claim is ${num(100 * share)} percent.`,
          proof: () => { const o = oneRound(h, c); return ((Q * o.work) / o.heatIn - W) / c; },
        };
      }
      const kind = r.int(0, 3);
      if (kind === 0) {
        const m = r.pick([0.2, 0.25, 0.5, 1, 1.5, 2, 3]), a = r.pick([18, 20, 22, 25, 27, 30]), T = a + 273, Q = m * MELT, W = 1000 * Math.round((Q * r.pick([0.25, 0.3, 0.35, 0.4, 0.5])) / 1000), out = Q + W, gain = r4(out / T), loss = r4(Q / 273), alone = r4(Q / T), S = gain - loss;
        return maybeChoice(r, {
          question: `${num(m)} kg of water at 0 °C freezes to ice in a freezer. That takes ${num(Q / 1000)} kJ of heat out of the water. The motor uses ${num(W / 1000)} kJ, and the kitchen is at ${a} °C. By how much does the total entropy grow?`,
          right: { value: S, why: `The water loses ${num(Q)}/273, about ${n4(loss)} J/K. The kitchen gets ${num(Q / 1000)} + ${num(W / 1000)} kJ at ${T} K and gains about ${n4(gain)} J/K.` },
          wrong: [
            { value: gain, why: "That is the gain of the kitchen alone. The water has lost some.", mistake: "one-side-only", work: [`${num(out)} / ${T} = ${n4(gain)}`] },
            { value: -loss, why: "That is the water alone, and its entropy does go down. But the law is about the total, and the kitchen gains more.", mistake: "one-side-only", work: [`−${num(Q)} / 273 = ${n4(-loss)}`] },
            { value: alone - loss, why: "You left out the motor. Its work ends up as heat in the kitchen too, and it is what makes the total grow.", mistake: "one-side-only", work: [`${n4(alone)} − ${n4(loss)} = ${num(alone - loss)}`] },
            { value: gain + loss, why: "You added both. But heat goes out of the water, so its entropy shrinks.", mistake: "in-or-out", work: [`${n4(gain)} + ${n4(loss)} = ${num(gain + loss)}`] },
          ],
          typed: { unit: "J/K", hint: "Two take part: the water, which gives heat away at 273 K, and the kitchen. How much heat does the kitchen get?" },
          solution: [`The water gives away ${num(Q)} J at 273 K. Its entropy falls by ${num(Q)} / 273 = ${num(loss, 4)} J/K.`, `The kitchen gets this heat and the work of the motor: ${num(Q)} + ${num(W)} = ${num(out)} J.`, `At ${T} K it gains ${num(out)} / ${T} = ${num(gain, 4)} J/K.`, `In total: ${num(gain, 4)} − ${num(loss, 4)} = ${num(S)} J/K.`],
          sense: "The ice is in better order than the water was, and the kitchen pays for it.",
          // Another way: a perfect freezer makes no entropy. What the motor uses beyond that ends up at the temperature of the kitchen.
          proof: () => { const o = oneRound(T, 273); return (W - (Q * o.work) / o.heatOut) / T; },
        });
      }
      if (kind === 1) {
        const [thing, C] = r.pick([["blocks of copper of 10 kg", 3850], ["blocks of iron of 2 kg", 900], ["buckets of water of 5 kg", 21000], ["glasses of water of 0.2 kg", 840], ["blocks of aluminum of 1 kg", 900]] as const), c = r.pick([280, 290, 300]), h = c + r.pick([40, 50, 60, 70]), M = (h + c) / 2, up = round(C * Math.log(M / c), 5), down = round(C * Math.log(h / M), 5), S = up - down, Q = C * (h - M);
        return maybeChoice(r, {
          question: `Two equal ${thing}, one at ${h} K and one at ${c} K, are ${thing.includes("water") ? "poured together" : "brought together"}. For each of them one degree takes ${num(C)} J. They end at ${num(M)} K. By how much does the total entropy grow?`,
          right: { value: S, why: `The cold one gains ${num(C)} × ln(${num(M)}/${c}), and the hot one loses ${num(C)} × ln(${h}/${num(M)}). The difference is about ${num(S)} J/K.` },
          wrong: [
            { value: 0, why: "The joules balance. But the cold one takes them in at lower temperatures, so it gains more entropy than the hot one loses.", mistake: "heat-for-entropy", work: [`${num(Q)} − ${num(Q)} = 0`] },
            { value: Q / c - Q / h, why: "You used the first temperatures all the way. But they come closer and closer, and the last joules make hardly any entropy.", mistake: "grows-evenly", work: [`${num(Q)} / ${c} − ${num(Q)} / ${h} = ${num(Q / c - Q / h)}`] },
            { value: up, why: "That is the gain of the cold one alone. The hot one has lost some.", mistake: "one-side-only", work: [`${num(C)} × ln(${num(M)} / ${c}) = ${num(up, 5)}`] },
          ],
          typed: { unit: "J/K", hint: "Each of them warms or cools on the way. So each needs a logarithm of its two temperatures." },
          solution: [`The cold one warms from ${c} K to ${num(M)} K. Its bits of heat over temperature add up to ${num(C)} × ln(${num(M)}/${c}) = ${num(up, 5)} J/K.`, `The hot one cools from ${h} K to ${num(M)} K. It loses ${num(C)} × ln(${h}/${num(M)}) = ${num(down, 5)} J/K.`, `The total grows by ${num(up, 5)} − ${num(down, 5)}, about ${num(S)} J/K.`],
          sense: "It is little compared with the gain of the cold one, because the hot one loses nearly as much. But it is above zero, and so they never part again.",
          proof: () => { const n = 4000, q = Q / n; let a = h, b = c, s = 0; for (let i = 0; i < n; i++) { s += q / (b + q / C / 2) - q / (a - q / C / 2); a -= q / C; b += q / C; } return s; },
        });
      }
      if (kind === 2) {
        const [thing, C] = r.pick([["horseshoe", 230], ["iron pan", 700], ["steel bolt", 50], ["copper pot", 390], ["steel bar", 2300]] as const), h = r.pick([500, 600, 700, 800, 900, 1000]), c = r.pick([280, 285, 290, 295]), [where, does] = r.pick([["the cold lake", "is dropped into a cold lake"], ["the stream", "is held in a mountain stream"], ["the air", "is hung up in the open air"]] as const), Q = C * (h - c), gain = r4(Q / c), loss = r4(C * Math.log(h / c)), first = r4(Q / h), S = gain - loss;
        return maybeChoice(r, {
          question: `${capital(an(thing))} at ${num(h)} K ${does}, which stays at ${c} K. The ${thing} cools down to that temperature and gives off ${num(C)} J for each degree. By how much does the total entropy grow?`,
          right: { value: S, why: `${capital(where)} gains ${num(Q)}/${c}, about ${n4(gain)} J/K. The ${thing} loses ${num(C)} × ln(${num(h)}/${c}), about ${n4(loss)} J/K.` },
          wrong: [
            { value: gain, why: `That is the gain of ${where} alone. The ${thing} has lost some.`, mistake: "one-side-only", work: [`${num(Q)} / ${c} = ${n4(gain)}`] },
            { value: gain - first, why: `You let the ${thing} give off all its heat at ${num(h)} K. But it cools on the way, and the later joules take more entropy along.`, mistake: "grows-evenly", work: [`${n4(gain)} − ${n4(first)} = ${num(gain - first)}`] },
            { value: gain + loss, why: `You added both. But heat goes out of the ${thing}, so its entropy shrinks.`, mistake: "in-or-out", work: [`${n4(gain)} + ${n4(loss)} = ${num(gain + loss)}`] },
          ],
          typed: { unit: "J/K", hint: `${capital(where)} takes in everything at one temperature. The ${thing} gives it off at temperatures that fall. That needs a logarithm.` },
          solution: [`The ${thing} gives off ${num(C)} × ${num(h - c)} = ${num(Q)} J.`, `${capital(where)} takes them all in at ${c} K and gains ${num(Q)} / ${c} = ${num(gain, 4)} J/K.`, `The ${thing} cools on the way. Its bits of heat over temperature add up to ${num(C)} × ln(${num(h)}/${c}) = ${num(loss, 4)} J/K, and it loses these.`, `In total: ${num(gain, 4)} − ${num(loss, 4)} = ${num(S)} J/K.`],
          sense: `The ${thing} alone loses entropy, and that is allowed. All in all it grows.`,
          proof: () => { const n = 4000, d = (h - c) / n; let t = h, s = 0; for (let i = 0; i < n; i++) { s += (C * d) / c - (C * d) / (t - d / 2); t -= d; } return s; },
        });
      }
      const h = r.pick([500, 600, 800, 900, 1000]), mid = r.pick([350, 400, 450]), c0 = r.pick([250, 270, 280, 300]), Q = r.pick([1200, 1800, 2400, 3600, 6000]), gain = round(Q / mid, 5), loss = round(Q / h, 5), made = round(gain - loss, 5), lost = c0 * made;
      return maybeChoice(r, {
        question: `${num(Q)} J of heat leak from a furnace at ${num(h)} K into a boiler at ${mid} K. The coldest place around is a river at ${c0} K. The heat in the boiler can still drive an engine. How much work has been lost by the leak?`,
        right: { value: lost, why: `The leak has made ${num(Q)}/${mid} − ${num(Q)}/${num(h)}, about ${n5(made)} J/K. All waste ends in the river, so each of them costs ${c0} J.` },
        wrong: [
          { value: mid * made, why: `You multiplied by the temperature of the boiler. But the waste can go down to the river, and there ${c0} K count.`, mistake: "wrong-base", work: [`${mid} × ${n5(made)} = ${num(mid * made)} J`] },
          { value: Q * (1 - c0 / h), why: "That is the work you could have had at the start. After the leak some of it can still be got out of the boiler.", mistake: "one-side-only", work: [`${num(Q)} × (1 − ${c0} / ${num(h)}) = ${num(Q * (1 - c0 / h))} J`] },
          { value: Q * (1 - c0 / mid), why: "That is the work you can still get after the leak. The question is what has been lost.", mistake: "work-or-waste", work: [`${num(Q)} × (1 − ${c0} / ${mid}) = ${num(Q * (1 - c0 / mid))} J`] },
          { value: made, why: "That is the entropy that was made. Multiply it by the temperature of the coldest place.", mistake: "stopped-early", work: [`${n5(gain)} − ${n5(loss)} = ${n5(made)}`] },
        ],
        typed: { unit: "J", hint: "How much work could you have had before the leak, and how much can you still have after it? Or: the entropy that was made, times the coldest temperature." },
        solution: [`The furnace loses ${num(Q)} / ${num(h)} = ${n5(loss)} J/K, and the boiler gains ${num(Q)} / ${mid} = ${n5(gain)} J/K.`, `So ${n5(made)} J/K are made by the leak.`, "In the end every bit of entropy has to be thrown out at the coldest place, and there each J/K takes its temperature in joules along.", `Lost: ${c0} × ${n5(made)} = ${num(lost)} J of work.`],
        sense: `Check it with engines. Before: ${num(Q)} × (1 − ${c0}/${num(h)}) is about ${num(Q * (1 - c0 / h))} J. After: ${num(Q)} × (1 − ${c0}/${mid}) is about ${num(Q * (1 - c0 / mid))} J.`,
        proof: () => { const a = oneRound(h, c0), b = oneRound(mid, c0); return (Q * a.work) / a.heatIn - (Q * b.work) / b.heatIn; },
      });
    },
  },
];

export const coach: LessonCoach = {
  lesson: "laws-of-thermodynamics", mistakes, ideas,
  questions: {
    // A gas takes in 500 J of heat and pushes a piston out, doing 200 J of work on it.
    a9w820: {
      idea: "energy-account", level: 1,
      typed: [
        { value: 700, why: "You let the work come in. But it is the gas that pushes, so these 200 J leave it.", mistake: "in-or-out", work: ["500 + 200 = 700 J"] },
        { value: 500, why: "You counted the heat alone. The gas has also paid 200 J for the push.", mistake: "one-side-only" },
        { value: 200, why: "200 J is the work. Just that part has left the gas.", mistake: "one-side-only" },
      ],
      solution: ["Follow the energy of the gas. 500 J come in as heat.", "The gas pushes the piston out, so it does the work, and 200 J go out.", "In ΔU = Q + W the W is the work done on the gas. Here that is −200 J, for the push goes the other way.", "500 − 200 = 300 J stay inside."],
      sense: "It is less than the heat that came in, as it must be when the gas has to pay for a push.",
    },
    // An inventor offers an engine that runs on the heat of the ocean.
    "1tqimov": {
      idea: "one-temperature", level: 1, options: [{ mistake: "energy-is-enough" }, { mistake: "better-built" }, null],
      solution: ["Check the first law. The ocean is full of heat, and the work would come out of it. Energy is conserved, so this law has nothing against it.", "Check the second law. All the heat comes from one temperature, and there is nothing colder to give a part of it to.", "Heat at a single temperature never all becomes work with no other change. That is just what the engine would have to do."],
      sense: "If it could be done, every ship would run like that, and leave ice behind instead of smoke.",
    },
    // Can you cool the kitchen by leaving the refrigerator door open?
    ahye8r: {
      idea: "one-temperature", level: 1, options: [{ mistake: "cold-flows" }, null, { mistake: "one-side-only" }],
      solution: ["Draw a line around the whole kitchen and ask what crosses it.", "The refrigerator takes heat in at the front and gives it out at the back. Both are in the kitchen, so that changes nothing in total.", "But electricity comes in through the wire, and all of it ends up as heat.", "So the kitchen gets warmer, by just what the electricity meter counts."],
      sense: "An air conditioner does cool a room, because its warm end hangs out of the window.",
    },
    // Two perfect engines run between the same hot and cold places. One is filled with helium, the other with steam.
    "1fc13ag": {
      idea: "no-better-engine", level: 1, options: [null, { mistake: "better-built" }, { mistake: "better-built" }],
      solution: ["Both engines are perfect, so both can run backward.", "Suppose that the one with steam were better. Then let it drive the one with helium backward.", "The hot place gets back all its heat, and some work is left over. It has come out of the cold place alone, and the second law forbids that.", "The same holds the other way round. So neither is better: both get the same work from 1,000 J."],
      sense: "The rule for the share, 1 − T₂/T₁, has two temperatures in it, and neither helium nor steam.",
    },
    // An ideal engine works between 500 K and 300 K.
    "1qcxn27": {
      idea: "engine-limit", level: 1,
      typed: [
        { value: 60, why: "60 percent is the share that must be thrown away. The work is the rest.", mistake: "work-or-waste", work: ["300 / 500 = 0.6"] },
        { value: 66.7, why: "You divided the difference by the cold temperature. The heat goes in at the hot side, so 500 belongs below.", mistake: "wrong-base", work: ["(500 − 300) / 300 = 0.667"] },
        { value: 100, why: "All of it would mean a cold side at absolute zero. Here a part must go to the cold side.", mistake: "energy-is-enough", work: ["All the heat becomes work: 100%"] },
        { value: 0.4, why: "0.4 is the share. The question asks for percent, and that is 40.", mistake: "stopped-early", work: ["1 − 300/500 = 0.4"] },
      ],
      solution: ["Heat over temperature is the same on both sides of a perfect engine.", "So the cold side gets 300/500 = 0.6 of the heat.", "The rest, 1 − 0.6 = 0.4, can become work. That is 40 percent."],
      sense: "Less than half, though the temperatures look far apart. A real engine between them would get perhaps 25 percent.",
    },
    // A perfect heat pump brings heat from a garden at 270 K into a house at 300 K.
    eb3yyz: {
      idea: "run-backward", level: 2,
      typed: [
        { value: 9, why: "That is what comes out of the garden. The joule of electricity arrives in the house too.", mistake: "other-end", work: ["270 / 30 = 9 J"] },
        { value: 1, why: "That is what a plain heater gives. A pump carries heat that is there already.", mistake: "one-for-one", work: ["1 J in, 1 J out"] },
        { value: 0.1, why: "That is the share that an engine would get as work. For a pump the fraction is turned over.", mistake: "upside-down", work: ["30 / 300 = 0.1"] },
        { value: 1.11, why: "That is how the two heats are to each other. The question compares the heat with the work, which goes with the difference.", mistake: "wrong-base", work: ["300 / 270 = 1.11"] },
      ],
      solution: ["In a perfect machine heat over temperature is the same at both ends. So for every 270 J from the garden, 300 J arrive in the house.", "The difference of 30 J is the electricity.", "For one joule of electricity that makes 300 / 30 = 10 J in the house.", "One of them is the joule you paid for, and nine come from the garden."],
      sense: "The step is only 30 degrees, a tenth of 300. So the work is a tenth of the heat.",
    },
    // You have no thermometer, only a perfect engine.
    "1owseax": {
      idea: "heats-tell-temperature", level: 1,
      typed: [
        { value: 375, why: "The ratio is turned over. The cold place came out hotter than the hot one.", mistake: "upside-down", work: ["300 × 500 / 400 = 375 K"] },
        { value: 60, why: "You used the 100 J of work. Temperatures go with the two heats.", mistake: "work-or-waste", work: ["500 − 400 = 100 J", "300 × 100 / 500 = 60 K"] },
        { value: 200, why: "You took the 100 J that are missing away from 300. But joules are not degrees. What the heats give is a ratio.", mistake: "grows-evenly", work: ["500 − 400 = 100", "300 − 100 = 200"] },
        { value: 300, why: "That is the hot place. If both were equally warm, no heat would have become work.", mistake: "heat-passes-through" },
      ],
      solution: ["For a perfect engine the temperatures are to each other as the heats.", "The cold place gets 400 of 500 J, four fifths.", "So its temperature is four fifths of 300 K: 300 × 400 / 500 = 240 K."],
      sense: "Colder than 300 K, as it must be, for less heat came out than went in. It is a cold winter day in Siberia, −33 °C.",
    },
    // You bring a gas from state A to state B by two different gentle paths.
    "1q41wqf": {
      idea: "belongs-to-the-state", level: 2, options: [{ mistake: "heat-passes-through" }, { mistake: "heat-passes-through" }, null],
      solution: ["Ask of each quantity: could you tell its value by looking at the gas now, without knowing its past?", "The energy inside: yes. It belongs to the state. So its change is the same on every path.", "The entropy: yes as well. The sum of all the ΔQ/T is the same for every gentle path, or a loop could turn heat of one temperature into work.", "Heat and work: no. On a path at high pressure the gas does more work, and it needs more heat to end up in the same state."],
      sense: "Two hikers on one hilltop are equally high up, but they have not walked equally far.",
    },
    // 1200 J of heat leak from a block at 400 K to one at 300 K.
    "1aduxv5": {
      idea: "entropy-grows", level: 1,
      typed: [
        { value: 7, why: "You added both. But heat goes out of the hot block, so its entropy shrinks.", mistake: "in-or-out", work: ["4 + 3 = 7"] },
        { value: 4, why: "That is the gain of the cold block alone. The hot one has lost some.", mistake: "one-side-only", work: ["1,200 / 300 = 4"] },
        { value: 0, why: "The joules balance. But entropy is heat divided by temperature, and the two temperatures differ.", mistake: "heat-for-entropy", work: ["1,200 − 1,200 = 0"] },
        { value: 12, why: "You divided by the difference. Each block has its own temperature, so there are two divisions.", mistake: "wrong-base", work: ["1,200 / 100 = 12"] },
      ],
      solution: ["The hot block gives 1,200 J at 400 K. Its entropy falls by 1,200 / 400 = 3 J/K.", "The cold block gets the same joules at 300 K. Its entropy grows by 1,200 / 300 = 4 J/K.", "In total: 4 − 3 = 1 J/K more than before."],
      sense: "More than zero, as it must be for something that happens by itself. Times 300 K it is 300 J, just the work a perfect engine would have got.",
    },
    // One mole of gas rushes into an empty box and doubles its volume.
    "18gd7ty": {
      idea: "belongs-to-the-state", level: 2,
      typed: [
        { value: 0, why: "No heat came in, that is true. But heat over temperature gives the entropy only for gentle steps, and this was a rush.", mistake: "no-heat-no-change", work: ["ΔQ = 0, so ΔS = 0"] },
        { value: 16.62, why: "You multiplied by the ratio of the volumes. The shares of the growing volume add up to its logarithm.", mistake: "grows-evenly", work: ["8.31 × 2 = 16.6"] },
        { value: 8.31, why: "You took the growth as one whole share. But the volume grows on the way, and each step is a share of what is there by then. They add up to 0.693.", mistake: "grows-evenly", work: ["8.31 × 1 = 8.31"] },
        { value: 1730, why: "That is the heat which the gas would have taken in at 300 K on the gentle path. Divide it by the temperature.", mistake: "heat-for-entropy", work: ["8.31 × 300 × 0.693 = 1,730"] },
      ],
      solution: ["In the rush no heat comes in and no work is done. So the energy is the same, and with it the temperature. Only the room has doubled.", "Entropy belongs to the state. So find a gentle path to the same end: swelling slowly at a steady temperature.", "On that path the heat is N k T ln 2, and divided by T it is N k ln 2.", "8.31 × 0.693 = 5.76 J/K. The rushing gas ends in the same state, so it has gained the same."],
      sense: "Nothing else has lost any entropy in the rush. All of it is newly made, and so the gas never goes back by itself.",
    },
    // Water in a freezer turns to ice, and its entropy goes down.
    "12ua5tw": {
      idea: "entropy-grows", level: 2, options: [{ mistake: "one-side-only" }, null, { mistake: "one-side-only" }],
      solution: ["The water gives heat away at 273 K, so its entropy does go down. For 1 kg it is 334,000 / 273, about 1,220 J/K.", "But who gets this heat? The kitchen does, and the work of the motor on top.", "Say that the motor uses 100,000 J. Then 434,000 J go into the kitchen at 293 K. That brings 434,000 / 293, about 1,480 J/K.", "So the total has grown by about 260 J/K. The law is about everything that takes part, not about the water alone."],
      sense: "A part of the world may get into better order, as long as another part pays for it with more disorder.",
    },
  },
};
