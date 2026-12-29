/** The coach for "The laws of thermodynamics". See README.md in the folder above. */
import { area, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import type { Random } from "../random";
import { an, capital, G_EARTH as g, num, PEOPLE, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "in-or-out", habit: "direction", name: "Mixed up what goes in and what comes out",
    thinking: "You had the right sizes, but one of them went into the account with the wrong sign. That happens easily, because on paper 200 J looks the same whether it's coming in or going out.",
    why: [
      "You can feel the difference on a bicycle pump. Push the handle in fast a few times and the pump gets warm, because you're doing work on the air and its energy grows. But when you let air out of a tire, it feels cool, because it has to push its way out and pays for that with its own energy.",
      "So the same 200 J of work can make the energy inside go up or down. If a gas could push a piston and end up with more energy for it, it could lift weights forever and keep getting hotter.",
    ],
    fix: "Pick one thing and imagine you're standing inside it. Whatever comes in gets a plus, and whatever leaves gets a minus.",
    always: "For every number, ask if it goes in or out, and then write its sign.",
  },
  {
    id: "one-side-only", habit: "part", name: "Counted only one of the parts",
    thinking: "One number stands out in the question, so that's the one you worked with. The other part is easy to miss, because it's often on the other side: what flows out as well as what flows in, the cold thing as well as the hot one, the motor as well as the milk.",
    why: [
      "Imagine a bank statement that shows only the deposits. The account seems to grow forever, and only when you subtract the withdrawals do you know how much is there.",
      "Heat works the same way. When a hot spoon cools in water, the spoon loses entropy, and if you look at the spoon alone, that seems to break the second law. But the water around it has gained more.",
    ],
    fix: "Before you calculate, list everything that takes part, and next to each one write what it gets and what it gives.",
    always: "List everything that takes part, then what each one gets and gives.",
  },
  {
    id: "energy-is-enough", habit: "limits", name: "Thought only about the energy",
    thinking: "Everybody has heard that energy can't be created or destroyed, so it's natural to judge everything by that law alone. If the energy is there, it should work, and if something is impossible, there must be energy missing.",
    why: [
      "Put a cup of warm coffee on the table. If the air in the room cooled by one degree, it would give up about 60,000 J, enough to bring the coffee to a boil. The energy would balance to the last joule, and yet nobody has ever seen it happen.",
      "So there has to be a second law. The first one keeps count of the joules. The second one tells you which way heat goes by itself, from hot to cold, and that you can't keep turning all of it into work.",
    ],
    fix: "Ask two questions, one after the other. Do the joules add up? And does the heat go from hot to cold, with something colder to go to?",
    always: "The first law keeps count. The second law says which way.",
  },
  {
    id: "better-built", habit: "everyday", name: "Hoped for a better machine",
    thinking: "In everyday life, good design pays off. A better car uses less fuel, and a bigger motor does more. So it seems a smarter engine, or a better material inside it, should be able to turn more of the heat into work.",
    why: [
      "Building an engine better gets you closer to the limit, but it doesn't move the limit. It's like a wheel under a waterfall: the best one gets what the height of the fall gives, and no amount of polishing makes the fall higher.",
      "Suppose one perfect engine did beat another. Then it could drive the other one backward. The hot side would get back all the heat it gave, and there'd still be work left over, which could only have come out of the cold side. That would be a ship running on the heat of the sea.",
    ],
    fix: "Start with the two temperatures, because they set the limit. The size, the speed, the gas inside and the polish only decide how close you get to it.",
    always: "Two temperatures set the limit, and nothing else does.",
  },
  {
    id: "cold-flows", habit: "everyday", name: "Thought of cold as something that flows",
    thinking: "An open refrigerator breathes cold air at you, and a cold draft creeps in under the door. So cold seems like a real thing that flows around and that machines can make.",
    why: [
      "Put your hand behind a refrigerator, and it's warm there. If the machine made cold out of electricity, nothing at the back would have to be warm. What you feel is the heat that used to be in the milk, plus the work of the motor.",
      "It's the same with an ice cube in your hand. No cold goes into your hand. Heat leaves your hand and melts the ice.",
    ],
    fix: "Take any sentence about cold and say it again with the word heat. \"It gives off cold\" becomes \"it takes in heat\". Then ask where that heat ends up.",
    always: "Only heat moves, so ask where it ends up.",
  },
  {
    id: "celsius", habit: "units", name: "Used degrees Celsius in a ratio",
    thinking: "Thermometers show degrees Celsius, so those were the numbers at hand. They even give the right answer when you subtract two of them, because one degree is the same size as one kelvin.",
    why: [
      "Is 20 °C twice as hot as 10 °C? In Fahrenheit those are 68 and 50, and the \"twice\" is gone. An engine can't know which scale you like, so a ratio like that can't tell you what the engine does.",
      "Zero Celsius is just where water happens to freeze. When you divide by a temperature, you need the true zero, where a perfect engine wouldn't have to throw away any heat. Counted from there, the two are 293 and 283, which is nearly the same.",
    ],
    fix: "Add 273 to every temperature in degrees Celsius before you divide anything by it.",
    always: "Before you divide by a temperature, add 273.",
  },
  {
    id: "work-or-waste", habit: "reading", name: "Mixed up the work and the waste",
    thinking: "An engine splits its heat into two parts, the work and the waste, and you ended up with the wrong one of the two. That's easy to do, because the ratio T₂/T₁ is short and sticks in your memory, and it belongs to the waste.",
    why: [
      "Try two places that are almost equally warm, 300 K and 299 K. You can hardly drive anything between them, but T₂/T₁ is 0.997. If that were the work, an engine would do best with no difference at all.",
      "With 600 K and 300 K both parts are one half, so you'd never notice the mix-up. Pick a lopsided case to find out which part you have.",
    ],
    fix: "Write down both parts, T₂/T₁ for the waste and 1 − T₂/T₁ for the work. Then check which one the question wants.",
    always: "T₂/T₁ gets thrown away, and the rest is work.",
  },
  {
    id: "wrong-base", habit: "names", name: "Compared it with the wrong thing",
    thinking: "You had one of the right numbers, and it had to be compared with another one. But there are two temperatures and two heats to choose from, and on paper none of them looks wrong, so it's easy to grab the nearest.",
    why: [
      "Suppose a price goes from 100 up to 125. That's 25 percent more. When it goes back down to 100, that's only 20 percent less. It was the same step of 25 both times, but it was compared with a different whole.",
      "An engine gets paid in heat from the hot side, so its share is compared with the hot side, T₁. If you divide by the cold one instead, with 400 K and 100 K, you get 300/100 = 3. That would be three joules of work out of one joule of heat.",
    ],
    fix: "Finish the sentence: \"a share of the heat that goes in at the hot side\", or \"heat that goes out at the cold place\". Then take the number that belongs to those words.",
    always: "A share of what, and at which place? Say it before you calculate.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the fraction upside down",
    thinking: "You had the right numbers and knew they had to go into a ratio, but one of them landed on the wrong side of the line. That's easy to miss, because on paper both ways look equally good.",
    why: [
      "There's a quick test. Make one number much bigger or smaller and ask what should happen. The colder a place is, the less heat a perfect engine has to leave there. If your version says it has to leave more, the fraction is upside down.",
      "You can also compare sizes. The cold side always gets less heat than the hot side gave, and a heat pump always delivers more than one joule for each joule of work.",
    ],
    fix: "First say in words whether the answer should be bigger or smaller than what you started with. Then write the fraction that does that.",
    always: "First decide if it gets bigger or smaller, then divide.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you need it, but it's a number from the middle of the problem. It feels like the answer because it took some work to get there.",
    why: [
      "The units can tell you. 3 J/K is an entropy, or heat over temperature, so it isn't an amount of heat yet. To get joules you still have to multiply by a temperature.",
      "A share of 0.25 isn't an amount of work yet either. You also have to say how much heat it's a share of. Out of 1,200 J it's 300 J, and out of 12 J it's only 3 J.",
    ],
    fix: "Before you answer, say what your number is, with its unit. Then compare that with the last sentence of the question.",
    always: "Say what your number is, then read the question once more.",
  },
  {
    id: "heat-passes-through", habit: "picture", name: "Thought of heat as a fluid",
    thinking: "Water runs over a mill wheel and turns it, and all of it arrives at the bottom. It's tempting to think of heat that way, as something that passes through an engine unchanged or sits stored inside things. You're in good company, because Carnot himself thought so.",
    why: [
      "Rub your hands together for ten seconds. They get hot, even though nothing hot has touched them. So work can turn into heat, and in an engine heat can turn into work.",
      "Now count it for an engine. 1,200 J of heat go in and 900 J come out. The missing 300 J didn't leak away, they became the work. If all 1,200 J came out again, the work would have come from nothing.",
      "There isn't any heat stored in warm water either. There's energy in it, and nobody can tell whether a flame or a paddle put it there.",
    ],
    fix: "Save the word heat for energy that's on its way from one thing to another. What a body has is energy, and that can leave as work just as well.",
    always: "Heat is energy on its way, not something stored inside.",
  },
  {
    id: "heat-for-entropy", habit: "names", name: "Mixed up heat and entropy",
    thinking: "You worked with joules where the question was about entropy. The two are easy to mix up, because entropy is made from heat, and joules balance so nicely: what one body loses, another one gains.",
    why: [
      "Entropy is heat divided by the temperature where it goes in or out. When 1,000 J leave a block at 500 K, they take 2 J/K away. When they arrive at 250 K, they bring 4 J/K. It's the same number of joules, but twice the entropy.",
      "If only the joules counted, nothing would tell the heat which way to go. Your soup could just as well get hotter while the table under it gets cold.",
    ],
    fix: "Divide each bit of heat by the temperature of the place where it goes in or out, one place at a time. Only then add up.",
    always: "Entropy is heat over temperature, worked out for each place separately.",
  },
  {
    id: "no-heat-no-change", habit: "limits", name: "Thought no heat means no change",
    thinking: "No heat came in, so it seems nothing should have changed. The rule ΔS = ΔQ/T even seems to say so, since it gives zero when ΔQ is zero. It's a good rule, but it comes with a condition.",
    why: [
      "Pump up a tire with quick strokes. There's no flame anywhere, and still the pump gets warm, because work changes the energy just as heat does.",
      "Now open a bottle of perfume. Nobody heats it and no work is done, but an hour later you can smell it all over the room, and it never goes back into the bottle. So something has changed for good, even though no heat came in. The rule ΔS = ΔQ/T only holds for gentle steps that could be turned around.",
    ],
    fix: "Ask whether work went in or out, because that changes the energy too. For the entropy, look at the first state and the last one, find a gentle path between them, and add up ΔQ/T along that path.",
    always: "Work changes the energy too, and ΔQ/T only counts on a gentle path.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Assumed it grows evenly",
    thinking: "Twice as much of one thing gives twice as much of the other, and every step counts the same. For prices and distances that's right so often that it feels like a law.",
    why: [
      "Let a gas expand from 1 liter to 2, then from 2 to 4, and from 4 to 8. The volume doubles each time, and at a constant temperature each doubling takes the same heat. So 8 times the volume is three doublings, and the entropy grows three times as much as for one, not eight times.",
      "Or warm something from 100 K to 200 K. The first joule goes in at 100 K and brings twice as much entropy as the last one, which goes in at 200 K. Neither the first temperature nor the last one is right for the whole trip.",
    ],
    fix: "Ask what one small step does at the beginning, and what the same step does at the end. If the two differ, you have to add up the steps, and when a thing grows by shares of itself, those shares add up to a logarithm.",
    always: "Check whether the last step counts as much as the first.",
  },
  {
    id: "one-for-one", habit: "limits", name: "Thought one joule can bring only one",
    thinking: "Energy can't be created, so it seems that one joule of electricity can never give you more than one joule of heat. For an electric heater that's exactly right, and it would be right for a heat pump too if it had nowhere else to get heat from.",
    why: [
      "A truck burns a liter of fuel and brings you a ton of firewood. Nobody is surprised that the wood gives far more heat than the liter of fuel would have, because the truck didn't make that heat. It just carried it.",
      "A heat pump is that kind of truck. It uses one joule of electricity and brings, say, three joules in from the cold garden, so four joules arrive in the house. The garden has three joules less, and the energy adds up.",
    ],
    fix: "List where the heat comes from. The electricity is one source and the cold place is the other, and usually the cold place gives more.",
    always: "A heat pump carries heat, and the work only pays for the trip.",
  },
  {
    id: "other-end", habit: "reading", name: "Took the heat at the wrong end",
    thinking: "A machine like this has two ends, and heat crosses at both. The two amounts look alike and belong to the same machine, so it's easy to end up with the one the question didn't ask about.",
    why: [
      "Follow one joule of work through a heat pump. The pump picks up, say, 9 J in the garden, and 10 J arrive in the house, because the joule of work comes along. So 9 is the answer for the garden and 10 is the answer for the house.",
      "The two always differ by exactly the work, and the hot end always has more.",
    ],
    fix: "Draw a box with three arrows: heat at the hot end, heat at the cold end, and work. Put a number on each one before you answer.",
    always: "Hot end = cold end + work. Check which end the question asks about.",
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
    id: "energy-account", name: "Keeping track of the energy inside",
    spot: "Heat flows in or out, something pushes or gets pushed or stirred, and one number is missing: the heat, the work, or the change in the energy inside.",
    teach: [
      "Say your hands are cold. You can hold them near a stove, or you can rub them together. A minute later they're warm, and nobody could tell by feeling them which one you did. The stove gave them heat and the rubbing gave them work, but both went into the same wallet, the energy inside.",
      "So let's keep track of that wallet. Say a gas gets 80 J of heat and does 30 J of work pushing a piston. Then 80 went in and 30 went out, so it's 50 J richer. If you'd pushed the piston in with 30 J instead, it would be 110 J richer. That's all the law says: ΔU = Q + W, with a minus for whatever leaves.",
      "What makes the law powerful is that the wallet only knows how much is in it now, not how it got there. So when a gas comes back to its original volume and temperature, it has exactly as much energy as before, whatever happened along the way. Everything that came in on the round trip has gone out again, some of it as heat and some as work.",
    ],
    see: {
      demo: { plot: "carnotcycle" },
      guess: "The gas goes once around the loop and ends up just as it was. Read off the heat in and the heat out with the sliders where they are. Before you look at the third number, how much work must there be?",
      saw: "About 3,458 J come in and 2,305 J go out, and the work is the difference, 1,153 J. You can move the sliders however you like and it always works out, because after a full round nothing has stayed inside.",
    },
    plan: [
      "Pick the one thing whose energy you're going to follow.",
      "For each number, ask whether this energy comes in or goes out. Heat can do either, and so can work.",
      "In is plus and out is minus. Add them up, and you have the change inside.",
      "If the thing is back in its first state, the change is zero, so what came in equals what went out.",
      "If the question wants a rate or a temperature, take that step last.",
    ],
    say: {
      ask: "How can water get warm when there's no fire anywhere near it?",
      points: ["Warm water has more energy inside", "Energy can come in as heat or as work", "Stirring does work on the water", "Afterward nobody can tell which way it came in"],
      model: "Being warm means having more energy inside. A flame can bring that energy as heat, but a paddle can bring it too. When I stir, I do work on the water, and friction in the water turns the motion into warmth. The water ends up in the same state as it would over a fire, so afterward nobody could tell how it was done.",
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
            `${x} J come in as heat.`, `${y} J go out as work, because the gas is doing the pushing.`,
            "You counted the work as coming in. But the gas is the one pushing, so this energy leaves it.",
            `You counted only the heat. The gas also paid ${y} J for the push.`, `${y} J is the work, and that's the part that left the gas.`,
            "It's less than the heat that came in, which makes sense, because the gas had to pay for the push."],
          [`${who} pushes in the handle of a bicycle pump and does ${x} J of work on the air. Meanwhile ${y} J of heat leak out through the metal. By how much does the internal energy of the air grow?`,
            `${x} J come in as work, because ${who} is doing the pushing.`, `${y} J go out as heat.`,
            "You counted the heat as coming in. But it leaks out through the metal, so the air loses it.",
            `You counted only the work, but ${y} J of it leaked away again.`, `${y} J is the heat that got away. The question is what stayed.`,
            "Most of the work stays in the air, which is why a pump gets warm."],
          [`A pot of soup on the stove takes in ${x} J of heat. A mixer stirs it and does ${y} J of work on it. By how much does the internal energy of the soup grow?`,
            `${x} J come in as heat.`, `${y} J come in as work, because the mixer pushes the soup around.`,
            "You subtracted the work. But the mixer is pushing the soup, not the other way around, so this energy goes in too.",
            "You counted only the stove. Stirring warms the soup too, just as Joule warmed water with nothing but paddles.", "You counted only the mixer, but the stove gives far more.",
            "Both of them warm the soup, so the answer is more than either one alone."],
          [`A balloon is lying in the sun. The internal energy of its air grows by ${x} J, and as it expands it does ${y} J of work on the air around it. How much heat came in?`,
            `${x} J of the heat stayed inside.`, `${y} J of it went out again as work, because the balloon has to push the outside air away as it expands.`,
            "You subtracted the work. But the heat has to pay for both, what stays inside and the push.",
            "That's the part that stayed inside. The push against the outside air had to be paid for as well.", "That's only what the push cost. Most of the heat stayed inside.",
            "It's more than what stayed inside, because the push had to be paid for too."],
          [`${gas} in a cylinder takes in ${x} J of heat, but its internal energy grows by only ${y} J. How much work did it do on the piston?`,
            `${x} J came in as heat.`, `${y} J of them are still inside.`,
            "You added the two. But the gas can't give away more than it got and still end up with more than before.",
            `That's all the heat, but ${y} J of it stayed inside.`, "That's the part that stayed inside. The work is the part that went out.",
            "It's less than the heat that came in, since some of it stayed."],
          [`A gas is in a cylinder surrounded by cold water. ${who} squeezes it and does ${y} J of work on it, while ${x} J of heat flow out into the water. By how much does its internal energy fall?`,
            `${x} J go out as heat.`, `${y} J come in as work, because ${who} is doing the pushing.`,
            `You counted the work as going out. But ${who} is pushing on the gas, so this energy comes in.`,
            `You counted only the heat. The ${y} J of work make up for part of it.`, `${y} J is the work that came in. By itself it would make the energy grow.`,
            "It falls by less than the heat that went out, because the squeezing puts some energy back in."],
        ] as const)[kind];
        return maybeChoice(r, {
          question,
          right: { value: answer, why: `${first} ${second} That makes ${x} ${minus ? "−" : "+"} ${y} = ${num(answer)} J.` },
          wrong: [
            { value: minus ? a + b : a - b, why: swapped, mistake: "in-or-out", work: [`${x} ${minus ? "+" : "−"} ${y} = ${num(minus ? a + b : a - b)} J`] },
            { value: a, why: onlyA, mistake: "one-side-only" },
            { value: b, why: onlyB, mistake: "one-side-only" },
          ],
          typed: { unit: "J", hint: "Follow the energy. What comes in, what goes out, and what stays?" },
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
              ? `A gas goes from state A to state B. Along the way it takes in ${num(q)} J of heat and does ${num(w)} J of work. Then ${who} squeezes it back to state A, doing ${num(v)} J of work on it. How much heat flows out on the way back?`
              : `A gas can go from state A to state B in two ways. The first way, it takes in ${num(q)} J of heat and does ${num(w)} J of work. The second way, it does ${num(v)} J of work. How much heat does it take in the second way?`,
            right: { value: answer, why: back ? `From A to B the energy inside grew by ${num(q)} − ${num(w)} = ${num(gain)} J. All of that has to leave again, along with the ${num(v)} J from the squeezing.` : `B has ${num(q)} − ${num(w)} = ${num(gain)} J more energy inside than A, no matter how you get there. The second way, the heat has to supply that and also pay for ${num(v)} J of work.` },
            wrong: [
              { value: q, why: back ? "You let out exactly the heat that came in. But heat isn't stored inside. What has to return to its old value is the energy." : "You used the heat from the first way. But heat depends on the path. Only the change in the energy inside is the same for both.", mistake: "heat-passes-through", work: [back ? `${num(q)} J in, ${num(q)} J out` : `${num(q)} J both ways`] },
              { value: gain, why: back ? `That's what the gas gained on the way to B. The ${num(v)} J that ${who} puts in have to leave as well.` : `That's the change in the energy inside. The heat also has to pay for the ${num(v)} J of work.`, mistake: "stopped-early", work: [`${num(q)} − ${num(w)} = ${num(gain)} J`] },
              { value: gain - v, why: back ? "You subtracted the work of squeezing. But it goes into the gas, so more heat has to come out, not less." : `You subtracted the work. But the gas gives that work out, so it needs more heat, not less.`, mistake: "in-or-out", work: [`${num(gain)} − ${num(v)} = ${num(gain - v)} J`] },
              { value: q + w + v, why: `You counted the work ${back ? "on the way to B" : "of the first way"} as coming in. But there the gas was doing the pushing.`, mistake: "in-or-out", work: [`${num(q)} + ${num(w)} + ${num(v)} = ${num(q + w + v)} J`] },
            ].filter((x) => x.value > 0),
            typed: { unit: "J", hint: back ? "Back at A, the energy inside is what it was. So how much has to leave on the way back?" : "How much more energy is inside at B than at A? The first way tells you." },
            solution: back
              ? [`On the way to B, ${num(q)} J come in as heat and ${num(w)} J go out as work, so the energy inside grows by ${num(q)} − ${num(w)} = ${num(gain)} J.`, "Energy depends only on the state, so back at A it's what it was at the start. That means those joules have to leave again.", `On the way back the squeezing brings in another ${num(v)} J, and they have to leave too.`, `Heat out: ${num(gain)} + ${num(v)} = ${num(answer)} J.`]
              : [`Use the first way to compare the two states. ${num(q)} J came in and ${num(w)} J went out, so B has ${num(gain)} J more inside than A.`, "That difference depends only on the two states, so it's the same the second way.", `The second way, the gas gives out ${num(v)} J of work, and the heat has to supply that too.`, `Heat in: ${num(gain)} + ${num(v)} = ${num(answer)} J.`],
            sense: back ? `Check the whole round trip. The gas got ${num(q)} − ${num(answer)} = ${num(q - answer)} J of heat overall, and it gave ${num(w)} − ${num(v)} = ${num(w - v)} J of work.` : v > w ? "It does more work the second way than the first, so it needs more heat." : "It does less work the second way than the first, so it needs less heat.",
            proof: () => { const richer = gasGains(q, w); return back ? solve((x) => gasGains(-x, -v) + richer, 0, 9000) : solve((x) => gasGains(x, v) - richer, 0, 9000); },
          });
        }
        if (kind === 2) {
          const [engine, shares, turns] = r.pick([["A small steam engine", [0.06, 0.08, 0.1], [2, 3, 4, 5]], ["A steam engine in a museum", [0.05, 0.06, 0.08], [1.5, 2, 3]], ["The steam engine of an old boat", [0.08, 0.1, 0.12], [2, 3, 4]], ["A small gasoline engine", [0.15, 0.18, 0.2, 0.25], [10, 20, 25]]] as const);
          const q = 100 * r.int(5, 40), share = r.pick(shares), w = round(q * share, 8), out = q - w, n = r.pick(turns);
          if (!Number.isInteger(w)) return null;
          return maybeChoice(r, {
            question: `${engine} takes in ${num(q)} J of heat each round and gives ${num(out)} J of heat to the ${engine.includes("gasoline") ? "air and the exhaust" : "cooling water"}. It makes ${num(n)} rounds per second. What is its power?`,
            right: { value: w * n, why: `Each round leaves ${num(q)} − ${num(out)} = ${num(w)} J of work, and ${num(n)} rounds per second make ${num(w * n)} J each second.` },
            wrong: [
              { value: w, why: `That's the work of one round, but there are ${num(n)} rounds in each second.`, mistake: "stopped-early", work: [`${num(q)} − ${num(out)} = ${num(w)} J`] },
              { value: q * n, why: "You turned all the heat into work, but most of it goes out again as heat.", mistake: "one-side-only", work: [`${num(q)} × ${num(n)} = ${num(q * n)} W`] },
              { value: out * n, why: "That's the heat that goes out each second. The work is the rest.", mistake: "work-or-waste", work: [`${num(out)} × ${num(n)} = ${num(out * n)} W`] },
              { value: (q + out) * n, why: "You added the heat that goes out. The engine loses that heat, so it can't become work.", mistake: "in-or-out", work: [`${num(q)} + ${num(out)} = ${num(q + out)} J`, `${num(q + out)} × ${num(n)} = ${num((q + out) * n)} W`] },
            ],
            typed: { unit: "W", hint: "After each round the engine is just as it was, so what comes in must go out. How much of that is work?" },
            solution: ["After a full round the engine is just as it was, so no energy has stayed inside.", `${num(q)} J came in and ${num(out)} J went out as heat. The rest went out as work, ${num(w)} J each round.`, `${num(n)} rounds per second give ${num(w)} × ${num(n)} = ${num(w * n)} J each second, and that's ${num(w * n)} W.`],
            sense: `It turns ${num(share * 100)} percent of the heat into work. ${engine.includes("gasoline") ? "That's about what small gasoline engines manage." : "That's about what old steam engines managed, and Carnot's limit is far higher."}`,
            proof: () => solve((p) => { let left = 0; for (let turn = 0; turn < 10 * n; turn++) left += q - out - p / n; return left; }, 0, 1e6),
          });
        }
        const p = 10 * r.int(8, 25), h = p * r.pick([3, 3.5, 4]), min = r.pick([10, 15, 20, 30, 40, 45, 60, 90]), sport = r.pick(["cycles", "rows", "climbs stairs", "pedals on an exercise bike"]), kJ = ((p + h) * min * 60) / 1000;
        if (p > 160 && min > 45) return null;
        return maybeChoice(r, {
          question: `${who} ${sport} for ${min} minutes. Each second the muscles do ${p} J of work and the body gives off ${num(h)} J of heat. How much of the energy stored in the body gets used up, in kilojoules?`,
          right: { value: kJ, why: `Both leave the body. That's ${p} + ${num(h)} = ${num(p + h)} J each second, for ${num(min * 60)} seconds.` },
          wrong: [
            { value: ((h - p) * min * 60) / 1000, why: "You subtracted the work from the heat. But both of them leave the body, so the body pays for both.", mistake: "in-or-out", work: [`${num(h)} − ${p} = ${num(h - p)} J each second`, `${num(h - p)} × ${num(min * 60)} / 1,000 = ${num(((h - p) * min * 60) / 1000)} kJ`] },
            { value: (p * min * 60) / 1000, why: "That's only the work. Most of the energy leaves as heat.", mistake: "one-side-only", work: [`${p} × ${num(min * 60)} / 1,000 = ${num((p * min * 60) / 1000)} kJ`] },
            { value: (h * min * 60) / 1000, why: "That's only the heat. The work leaves the body as well.", mistake: "one-side-only", work: [`${num(h)} × ${num(min * 60)} / 1,000 = ${num((h * min * 60) / 1000)} kJ`] },
          ],
          typed: { unit: "kJ", hint: "Heat and work both leave the body. How much is that each second, and how many seconds are there?" },
          solution: [`Each second ${p} J go out as work and ${num(h)} J as heat, which makes ${num(p + h)} J.`, `${min} minutes are ${min} × 60 = ${num(min * 60)} seconds.`, `${num(p + h)} × ${num(min * 60)} = ${num((p + h) * min * 60)} J, or ${num(kJ)} kJ. The energy inside drops by that much, until the next meal.`],
          sense: `A slice of bread gives you about 300 kJ, so this is ${kJ < 450 ? "about one slice" : `about ${num(Math.round(kJ / 300))} slices`}.`,
          proof: () => { let used = 0; for (let s = 0; s < min * 60; s++) { used += p; used += h; } return used / 1000; },
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const P = r.pick([600, 700, 800, 900, 1000, 1200, 1400]), e = r.pick([0.32, 0.35, 0.36, 0.4, 0.45]), F = r.pick([40, 50, 60, 80, 100, 120, 150, 200]), fuel = r4(P / e), waste = fuel - P, warm = (mw: number) => (mw * 1e6) / (F * 1000 * WATER), dT = warm(waste);
        if (dT < 1.5 || dT > 9) return null;
        return maybeChoice(r, {
          question: `A power plant delivers ${num(P)} MW of electricity, which is ${num(e * 100)} percent of the heat from its fuel. The waste heat goes into a river that carries ${F} m³ of water past each second. By how many degrees does the river warm up? (1 m³ of water is 1,000 kg, and it takes 4,200 J to warm 1 kg by one degree.)`,
          right: { value: dT, why: `The fuel gives ${num(P)} / ${e} = ${n4(fuel)} MW, so ${n4(waste)} MW go into the river. Spread over ${num(F * 1000)} kg each second, that's ${num(dT)} degrees.` },
          wrong: [
            { value: warm(P), why: "You warmed the river with the electricity. That energy left through the wires, and the waste is the other part.", mistake: "work-or-waste", work: [`${num(P)} × 10⁶ / (${num(F * 1000)} × 4,200) = ${num(warm(P))}`] },
            { value: warm(fuel), why: "You sent all the heat from the fuel into the river, but part of it became electricity.", mistake: "one-side-only", work: [`${num(P)} / ${e} = ${n4(fuel)} MW`, `${n4(fuel)} × 10⁶ / (${num(F * 1000)} × 4,200) = ${num(warm(fuel))}`] },
            { value: warm(P * (1 - e)), why: `You took ${num((1 - e) * 100)} percent of the electricity. But the percentages are shares of the heat from the fuel.`, mistake: "wrong-base", work: [`${num(P)} × ${num(1 - e)} = ${num(P * (1 - e))} MW`, `${num(P * (1 - e))} × 10⁶ / (${num(F * 1000)} × 4,200) = ${num(warm(P * (1 - e)))}`] },
          ],
          typed: { unit: "degrees", hint: "First, how much heat does the fuel give each second? Then, how much of it goes into the river?" },
          solution: [
            `The ${num(P)} MW are ${num(e * 100)} percent of the heat, so the fuel gives ${num(P)} / ${e} = ${n4(fuel)} MW.`,
            `By the first law the rest has to go somewhere, so ${n4(fuel)} − ${num(P)} = ${n4(waste)} MW go into the river. That's ${n4(waste * 1e6)} J each second.`,
            `Each second ${F} m³ of water flow past, which is ${num(F * 1000)} kg.`,
            `Warming that by one degree takes ${num(F * 1000)} × 4,200 = ${num(F * 1000 * WATER)} J.`,
            `So the river warms up by ${n4(waste * 1e6)} / (${num(F * 1000 * WATER)}) = ${num(dT)} degrees.`,
          ],
          sense: dT > 3 ? "That would be hard on the fish, which is why many plants send their waste heat into the air through cooling towers." : "You'd notice that with a thermometer, but a river this size can take it.",
          // Another way: let the river warm up a little at a time until it carries off what the wires do not.
          proof: () => { let T = 0; const step = dT / 5000; while (F * 1000 * WATER * T < (P / e - P) * 1e6) T += step; return T; },
        });
      }
      if (kind === 1) {
        const M = r.pick([20, 25, 30, 40]), h = r.pick([1.5, 2, 2.5, 3]), n = r.pick([10, 20, 25, 30, 40]), m = r.pick([2, 2.5, 3, 4, 5]), work = round(n * M * g * h, 8), leak = 50 * r.int(2, Math.max(2, Math.floor((0.3 * work) / 50))), dT = (work - leak) / (m * WATER);
        if (dT < 0.1 || leak < 0.08 * work || !Number.isInteger(work)) return null;
        return maybeChoice(r, {
          question: `Like Joule, ${r.pick(PEOPLE)} lets weights with a total mass of ${M} kg sink by ${num(h)} m, so that they turn a paddle in ${num(m)} kg of water. This is done ${n} times, and meanwhile ${num(leak)} J of heat leak into the room. By how many degrees does the water warm up? (It takes 4,200 J to warm 1 kg by one degree.)`,
          right: { value: dT, why: `The weights do ${n} × ${M} × 9.8 × ${num(h)} = ${num(work)} J of work, and ${num(leak)} J leak away. The rest warms ${num(m)} kg of water.` },
          wrong: [
            { value: 0, why: "It's true that no heat went in. But the paddle did work on the water, and that warms it just as well.", mistake: "no-heat-no-change", work: ["No flame, no warming: 0 degrees"] },
            { value: work / (m * WATER), why: `You left out the leak. ${num(leak)} J didn't stay in the water.`, mistake: "one-side-only", work: [`${num(work)} / (${num(m)} × 4,200) = ${num(work / (m * WATER))}`] },
            { value: (work + leak) / (m * WATER), why: "You added the leak, but this heat goes out of the water, not in.", mistake: "in-or-out", work: [`${num(work)} + ${num(leak)} = ${num(work + leak)} J`, `${num(work + leak)} / (${num(m)} × 4,200) = ${num((work + leak) / (m * WATER))}`] },
            { value: (work / n - leak) / (m * WATER), why: `You let the weights sink only once, but they did it ${n} times.`, mistake: "stopped-early", work: [`${M} × 9.8 × ${num(h)} = ${num(work / n)} J`] },
          ].filter((w) => w.value >= 0),
          typed: { unit: "degrees", hint: "Work goes in and a little heat goes out. What's left stays in the water." },
          solution: [`Each time the weights do ${M} × 9.8 × ${num(h)} = ${num(work / n)} J of work on the water.`, `Doing that ${n} times makes ${num(work)} J.`, `${num(leak)} J go out as heat, so ${num(work)} − ${num(leak)} = ${num(work - leak)} J stay in the water.`, `Each degree takes ${num(m)} × 4,200 = ${num(m * WATER)} J, so the water warms up by ${num(work - leak)} / ${num(m * WATER)} = ${num(dT)} degrees.`],
          sense: "That's very little for so much lifting. Joule needed thermometers that could show hundredths of a degree.",
          proof: () => { let U = 0; for (let i = 0; i < n; i++) for (let cm = 0; cm < h * 100; cm++) U += M * g * 0.01; for (let j = 0; j < leak; j++) U -= 1; return U / m / WATER; },
        });
      }
      const n = r.pick([0.5, 1, 2, 3, 4]), T0 = r.pick([300, 320, 350, 400, 450, 500]), fall = r.int(30, 150), W = round(fall * n * 1.5 * R, 2), dT = round(W / (n * 1.5 * R)), T = T0 - dT;
      if (T < 120) return null;
      return maybeChoice(r, {
        question: `${n === 1 ? "One mole" : `${capital(n === 0.5 ? "half a mole" : `${n} moles`)}`} of helium at ${T0} K ${n > 1 ? "are" : "is"} wrapped in insulation, so no heat gets in or out. The gas expands and does ${num(W)} J of work on a piston. What temperature does it end up at? (The energy inside is 3/2 N k T, and N k is ${num(n * R)} J/K here.)`,
        right: { value: T, why: `The ${num(W)} J come out of the energy inside. Each degree is worth 1.5 × ${num(n * R)} = ${num(n * 1.5 * R)} J, so the gas cools by ${num(dT)} K.` },
        wrong: [
          { value: T0, why: "It's true that no heat went out. But work went out, and the gas had to pay for it with its own energy.", mistake: "no-heat-no-change", work: [`No heat, no change: ${T0} K`] },
          { value: T0 + dT, why: "You counted the work as going in. But the gas is doing the pushing, so it loses energy and gets colder.", mistake: "in-or-out", work: [`${T0} + ${num(dT)} = ${n4(T0 + dT)} K`] },
          { value: dT, why: "That's how much it cools. The question asks for the temperature at the end.", mistake: "stopped-early", work: [`${num(W)} / ${num(n * 1.5 * R)} = ${num(dT)} K`] },
        ],
        typed: { unit: "K", hint: "No heat comes in, so where does the energy for the work come from?" },
        solution: ["No heat goes in or out, so ΔU is just the work, and that work leaves the gas.", `The energy inside falls by ${num(W)} J.`, `Each degree is worth 1.5 × ${num(n * R)} = ${num(n * 1.5 * R)} J, so the gas cools by ${num(W)} / ${num(n * 1.5 * R)} = ${num(dT)} K.`, `It ends at ${T0} − ${num(dT)} = ${n4(T)} K.`],
        sense: "This is stroke two of Carnot's engine, where the gas gets cold without touching anything cold.",
        // Another way: follow the gas in small steps of volume, paying for each push at once.
        proof: () => { let t = T0, done = 0; const s = 1e-4; while (done < W) { const push = n * R * t * s; t -= push / (n * 1.5 * R); done += push; } return t; },
      });
    },
  },
  {
    id: "one-temperature", name: "Heat needs somewhere colder to go", concept: true,
    spot: "A machine runs on heat, or heat goes from a cold place to a warm one, and the question is whether that's possible.",
    teach: [
      "A mill wheel needs falling water. Put the mill in the middle of a big calm lake, and there's all the water you could want, but the wheel stands still, because the water is all at one height. What you need is a lower place for it to go.",
      "Heat is like that in one way. The sea, the air and the ground are full of energy, but if everything is equally warm, no heat flows anywhere. An engine needs a hot place and a colder one, and it lives off the heat going from one to the other. (In another way the picture is wrong. All of the water arrives at the bottom of the mill, but only part of the heat arrives at the cold place, because the rest has become work.)",
      "And just as water doesn't run uphill by itself, heat doesn't go from cold to hot by itself. You can pump water up, and a refrigerator pumps heat up, but it costs work every time.",
      "This is one law, not two. If you could get heat to run uphill for free, you could put it back above the engine, and the engine would run forever on the heat of the sea.",
    ],
    see: {
      demo: { plot: "carnot" },
      guess: "Set both sliders to 300 K. The hot place is full of energy, so what share of the heat can become work? Then make the hot side 350 K.",
      saw: "You get nothing at all, 0%, as long as both are equally warm. With only 50 K between them it's about 14%. So what drives an engine is the difference in temperature, not the amount of heat.",
    },
    plan: [
      "Ask where the heat comes from, and at what temperature.",
      "Look for something colder that part of it can go to. If there's nothing colder, you can't get work round after round.",
      "If heat goes from cold to hot, look for the work that pays for it.",
      "Ask whether anything else has changed for good, because the law is about what happens with no other change anywhere.",
    ],
    say: {
      ask: "The sea holds more energy than all the coal on Earth. Why doesn't any ship run on it?",
      points: ["The energy is there, so the first law isn't the problem", "The heat of the sea is all at one temperature", "An engine has to give part of its heat to something colder", "Without a colder place, no heat turns into work round after round"],
      model: "It's true that the energy is there. But the water around the ship is all equally warm, and an engine only works if it can take heat at a hot place and give part of it to a colder one. Here there's nothing colder, so no heat flows and nothing turns. If somebody pumped up cold water from far below, it would work a little.",
    },
    step: "The second law",
    before: { lesson: "conservation-of-energy", what: "that energy is never created or destroyed, only moved and changed" },
    make: fromCases({
      1: [
        (r) => {
          const [who, what, from] = r.pick([["A shipyard", "a ship that takes heat out of the sea, turns all of it into work and leaves a little ice behind", "sea"], ["A carmaker", "a car that takes heat out of the air around it, turns all of it into motion and leaves cold air behind", "air"], ["An energy company", "a power station that takes heat out of a large lake, turns all of it into electricity and leaves the lake a little cooler", "lake"], ["A watchmaker", "a diver's watch that takes heat out of the water around it and turns all of it into motion, so it never needs a battery", "water"], ["A farmer", "a pump that takes heat out of the ground, turns all of it into work and never needs any fuel", "ground"]] as const);
          return {
            question: `${who} announces ${what}. It doesn't need anything colder than the ${from}. Which law forbids it?`,
            right: ["The second law", `All the heat comes from a single temperature, and there's no colder place to give part of it to.`],
            wrong: [["The first law, because energy is made from nothing", `No energy is created. The work comes out of the ${from}, and the ${from} gets cooler, so the energy adds up.`, "energy-is-enough"], ["None, it only has to be built well enough", "The limit doesn't depend on how it's built, so no clever drawing gets around it.", "better-built"], ["None, because the energy is there", "The energy is there, and the first law is happy. But you can't keep turning heat from a single temperature into work, round after round.", "energy-is-enough"]],
            solution: [`Check the first law. The heat comes out of the ${from}, and the same amount of work appears, so energy is conserved.`, "Check the second law. The machine takes heat from a single temperature and turns all of it into work, again and again.", "That's exactly what the second law forbids. The machine would need something colder to throw part of the heat into."],
            sense: "People have tried to build machines like this for hundreds of years, and not one has worked.",
            because: `If it worked, you could use its work to rub something hot, and heat would have gone from the cooler ${from} to a hot thing with no other change. That never happens.`,
          };
        },
        (r) => {
          const [thing, place, end] = r.pick([["A cup of tea at 60 °C", "a room at 20 °C", "the tea begins to boil"], ["A bowl of soup at 50 °C", "a kitchen at 22 °C", "the soup begins to boil"], ["A stone at 40 °C", "a pond at 15 °C", "the stone gets as hot as an iron"], ["A warm bath at 38 °C", "a bathroom at 22 °C", "the bath gets too hot to sit in"]] as const), where = place.split(" at ")[0].replace(/^a /, "");
          return {
            question: `${thing} is in ${place}. Could heat go into it from the ${where} by itself, until ${end} and the ${where} is a little cooler?`,
            right: ["No, heat never goes from cold to hot by itself", "It goes the other way. The warm thing cools, and the place around it warms up a little."],
            wrong: [["Yes, if you wait long enough, since no energy is lost", "It's true that no energy would be lost. But no matter how long you wait, the heat goes the other way.", "energy-is-enough"], [`No, because there isn't enough energy in the ${where}`, `There's plenty. Even the air in one room gives up about 60,000 J when it cools by one degree, so energy isn't the problem.`, "energy-is-enough"], ["Yes, if the walls around it are made of the right material", "Good walls can only slow the cooling down. They can't turn it around.", "better-built"]],
            solution: ["Ask which of the two is hotter.", `The ${where} is cooler, so the heat would have to go from cold to hot.`, "It never does that by itself. The second law forbids it, even though the energy would add up."],
            sense: "You've seen hundreds of warm things cool down, and not one of them heat up by itself.",
            because: "If it could happen, you could run an engine between the two afterward, and in the end heat from a single temperature would have become work.",
          };
        },
        (r) => {
          const [device, cool, why] = r.pick([["a freezer run with its door wide open", "It gets cooler, because the freezer makes cold", "The freezer doesn't make cold. It takes heat in at the front and gives it out at the back, into the same room."], ["an air conditioner run in the middle of the room, with no pipe to the outside,", "It gets cooler, because the machine makes cold air", "It blows cool air out one side and hot air out the other, into the same room."], ["a large fan run at full speed", "It gets cooler, because moving air is cold", "Moving air feels cool because it dries your skin and carries heat away from it. The air itself doesn't get any colder."], ["a refrigerator run with its door closed", "It gets cooler, because a refrigerator is a cold thing", "It's cold inside, but the heat it takes from there comes out at the back, into the room."]] as const), who = r.pick(PEOPLE);
          return {
            question: `${who} closes all the doors and windows of a well-insulated room and lets ${device} for a few hours. What happens to the air in the room?`,
            right: ["It gets warmer", "Electricity keeps coming in, all of it ends up as heat, and nothing gets out."],
            wrong: [[cool, why, "cold-flows"], ["It stays the same, because the machine only moves things around", "It does move things around, but it also uses electricity, and that energy stays in the room as heat.", "one-side-only"]],
            solution: ["Draw a line around the whole room and ask what crosses it.", "No heat gets out, because the room is well insulated. Electrical energy comes in through the wire.", "So the energy in the room grows, and it ends up as warmth."],
            sense: "Feel the motor of any machine like this after an hour, and it's warm.",
            because: "The machine itself is the same after each round, so it doesn't keep any energy. Whatever the wire brings in must be in the room.",
          };
        },
        (r) => {
          const q = r.pick([50, 100, 200, 500, 1000]);
          return {
            question: `A machine runs round after round and is unchanged after each one. Which of these can it do with no other change anywhere?`,
            right: [`Turn ${num(q)} J of work into ${num(q)} J of heat`, "Any brake does this. Work can always become heat, all of it, at any temperature."],
            wrong: [[`Turn ${num(q)} J of heat from a warm lake into ${num(q)} J of work`, "The energy adds up. But this is heat from a single temperature turning into work, and that's forbidden.", "energy-is-enough"], [`Carry ${num(q)} J of heat from a cold cellar into a warm room`, "A heat pump can do it, but only if work goes in, and that would be another change.", "energy-is-enough"]],
            solution: ["All three conserve energy, so the first law doesn't decide.", "Turning heat from one temperature completely into work is what Kelvin's form of the second law forbids.", "Moving heat from cold to hot with no other change is what Clausius's form forbids.", "Turning work into heat is what every brake does, and it's allowed."],
            sense: "It's a one-way street. Rubbing your hands warms them up, but warm hands don't start rubbing by themselves.",
            because: "Rub two sticks together and let them cool. They're the same sticks as before, and all your work has become heat.",
          };
        },
      ],
      2: [
        (r) => {
          const q = 50 * r.int(2, 18), gas = r.pick(["A gas", "Some helium", "Some air", "A thin vapor"]);
          return {
            question: `${gas} in a cylinder sits on a warm plate and slowly expands, and its temperature stays the same. It takes in ${num(q)} J of heat from the plate and does ${num(q)} J of work on the piston, so all the heat has become work. Does that break the second law?`,
            right: ["No, because the gas is more spread out than before", "Something else has changed, so you can only do this once. To do it again you'd have to squeeze the gas back, and that costs work."],
            wrong: [["Yes, because heat from one temperature has all become work", "The law adds the words \"with no other change\", and here the gas has changed. It's spread out now.", "one-side-only"], [`No, because the gas has lost ${num(q)} J of its own energy`, `It gave ${num(q)} J of work, but it also took in ${num(q)} J of heat, so its energy is the same as before.`, "one-side-only"], ["Yes, and it shows that a good engine can turn all its heat into work", "An engine has to come back to its start. Squeezing the gas back costs work, and then heat goes out as well.", "better-built"]],
            solution: [`By the first law, ${num(q)} J came in and ${num(q)} J went out, so the energy inside hasn't changed. That fits the constant temperature.`, "The second law is about heat becoming work with no other change anywhere.", "Here something else has changed, because the gas is spread out now, and undoing that isn't free.", "So the law isn't broken. An engine has to come back to its start, and this gas hasn't."],
            sense: "It's like living on your savings for a month. It only works until they're gone.",
            because: "The plate has lost entropy, and the spread-out gas has gained just as much, so the total hasn't gone down.",
          };
        },
        (r) => {
          const p = r.pick([33, 35, 38, 40, 42, 45]), place = r.pick(["a river", "the sea", "the air above its cooling towers", "a lake"]);
          return {
            question: `A power station turns ${p} percent of its heat into electricity and gives the rest to ${place}. A letter in the newspaper says, "Better engineers would keep all that heat in and make electricity out of it too." What do you answer?`,
            right: ["An engine has to give some heat to a colder place to run round after round", "The two temperatures decide how much. A better plant gives away less, but never nothing."],
            wrong: [["The letter is right, it's only a question of money and skill", "Skill gets a plant closer to its limit. But the limit itself is set by the two temperatures, and it's well below 100 percent.", "better-built"], ["If all the heat became electricity, energy would be created out of nothing", "The energy would add up, with all the heat going in and just as much electricity coming out. It's the other law that forbids it.", "energy-is-enough"], ["The heat that goes out has done its work and has no energy left", "It still has all its joules. What's missing is an even colder place for it to go.", "energy-is-enough"]],
            solution: ["The first law would allow it, with heat going in and the same amount of electricity coming out.", "But then heat from a single temperature would become work with no other change, and the second law forbids that.", "So some heat has to go to a colder place. The best possible share is 1 − T₂/T₁, and that's less than 1 as long as the cold side is above absolute zero."],
            sense: "Every heat engine in the world needs something to cool it, like a radiator, a river or the open air.",
            because: "After each round the steam has to be water again, or the next round can't begin. And steam only turns back into water if it can give away heat.",
          };
        },
        (r) => {
          const q = r.pick([100, 200, 400, 500, 1000]), share = r.pick([0.2, 0.25, 0.3, 0.4]), w = q * share;
          return {
            question: `An engine takes ${num(q)} J of heat from a hot block, does ${num(w)} J of work and puts ${num(q - w)} J of heat into a cold block. Suppose heat could creep back from the cold block to the hot one by itself. What could you do then?`,
            right: [`Turn ${num(w)} J of heat from the hot block into work, with no other change`, `The ${num(q - w)} J creep back, so the cold block is as it was, and the hot one has only lost what became work.`],
            wrong: [[`Create ${num(w)} J of energy out of nothing`, `The work is paid for. The hot block gives ${num(q)} J and gets ${num(q - w)} J back, so it has ${num(w)} J less.`, "energy-is-enough"], [`Turn all ${num(q)} J into work in a single round`, `One round still gives only ${num(w)} J. But the other ${num(q - w)} J are back on the hot side and can be used again.`, "heat-passes-through"], ["Nothing new, because the heat that creeps back has done its work", `Heat doesn't remember what it has done. Back in the hot block, these ${num(q - w)} J are as good as any others.`, "heat-passes-through"]],
            solution: [`After one round the cold block has ${num(q - w)} J more. If they creep back, the cold block is just as it was.`, `The hot block gave ${num(q)} J and got ${num(q - w)} J back, so it has lost ${num(w)} J.`, `Those ${num(w)} J have become work, and nothing else has changed.`, "That's exactly what Kelvin's form of the second law forbids, so heat can't creep back by itself."],
            sense: "This is how we know that the two forms of the law are really the same law.",
            because: "Draw a line around the cold block and the engine together. They end up unchanged, so the work can only have come from the hot block outside.",
          };
        },
        (r) => {
          const [machine, cold, warm] = r.pick([["A refrigerator", "the cold milk", "the warm kitchen"], ["An air conditioner", "a cool bedroom", "the hot street"], ["A heat pump", "a cold garden", "a warm living room"], ["A freezer", "frozen peas", "the kitchen"], ["The cooling machine at an ice rink", "the ice", "the air outside"]] as const);
          return {
            question: `${machine} carries heat from ${cold} into ${warm}. But heat never goes from cold to hot by itself. How do those two fit together?`,
            right: ["It doesn't happen by itself, because a motor does work", "The law only forbids it when nothing else changes. Here work goes in and ends up as heat."],
            wrong: [["The machine doesn't move heat. It makes cold out of electricity", "Then nothing would be warm at the other end. But feel the grille, where the heat comes out.", "cold-flows"], ["The law doesn't apply to well-built machines", "It holds for every machine. Pull the plug, and heat goes the usual way again.", "better-built"], ["They don't fit. No energy is lost, and that's what counts", "Energy isn't lost, but that's only the first law. The second one isn't broken either, because work goes in.", "energy-is-enough"]],
            solution: ["The law says that heat never goes from cold to hot by itself, with no other change anywhere.", "Here there is another change. A motor puts work in, and that work ends up as heat at the warm end.", "So nothing is broken. We're paying to have the heat carried uphill."],
            sense: "Pull the plug, and sooner or later all that heat leaks back.",
            because: "Count the entropy. The warm end gets the heat from the cold place plus the work, and that's enough to make up for what the cold place lost.",
          };
        },
        (r) => {
          const [device, part] = r.pick([["A small fan on a hot stove runs on electricity it makes itself, from the difference between its hot foot and its cool fins", "the foot and the fins are"], ["A wheel with rubber bands for spokes turns while a lamp warms its right half", "both halves are"], ["A toy steam engine runs as long as its boiler is hot and its condenser is cool", "the boiler and the condenser are"]] as const);
          return {
            question: `${device}. Now somebody puts the whole thing into an oven where everything is equally hot. What does it do?`,
            right: ["It stops", `Now ${part} equally hot. Heat has nowhere to go, so nothing drives it.`],
            wrong: [["It runs faster, because it gets more heat", "It's hotter, but no heat flows. An engine lives off the difference in temperature, not off the heat.", "energy-is-enough"], ["It runs as before, because one part is still hot", "The hot part can't drive it alone. It needs a cooler part as well.", "one-side-only"]],
            solution: ["Ask what drove it before. Heat went in at the hot part and out at the cooler part.", `In the oven ${part} equally hot, so no heat flows from one to the other.`, "Without that flow there's no work, so it stops."],
            sense: "In the same way, a power station on the hot planet Venus would need something cooler than its surroundings.",
            because: "If it kept running, it would be turning heat from one temperature into work with no other change, which the second law forbids.",
          };
        },
      ],
      3: [
        (r) => {
          const w = r.pick([20, 30, 50, 80, 100]);
          return {
            question: `A perfect engine runs between a hot block and a cold block. All its work, ${w} J each round, drives a perfect heat pump between the same two blocks. What has happened after a hundred rounds?`,
            right: ["Nothing at all. Both blocks are as they were, and no work is left over", "The heat pump puts back exactly what the engine took, since a perfect engine run backward has the same numbers."],
            wrong: [["The hot block is hotter, because a heat pump delivers more than one joule for each joule of work", "It does, but the engine takes just as many joules from the hot block for each joule of work it gives.", "one-side-only"], ["Work is left over, because both machines are perfect", "If there were any left over, it would be heat from the cold block turned into work. Perfect means nothing is wasted, not that something is gained.", "better-built"]],
            solution: ["Write the engine's round with letters. Q₁ comes out of the hot block, Q₂ goes into the cold one, and W is the work.", "The heat pump is the same thing backward. W goes in, Q₂ comes out of the cold block, and Q₁ goes into the hot one.", "Every arrow is canceled by its partner, so overall nothing has moved and nothing is left over."],
            sense: "With real machines it would go worse. Heat would slowly leak from the hot block to the cold one, and the whole thing would stop.",
            because: "If the hot block gained heat this way, it could only come from the cold one, and heat would have gone uphill with no work from outside.",
          };
        },
        (r) => {
          const q = r.pick([50, 80, 100, 200, 500]), [cold, hot, tool] = r.pick([["a cold lake", "the hot stove", "a brake that rubs on a hot stove"], ["the winter air", "the hot water", "a paddle that stirs a pot of hot water"], ["the sea", "the glowing plate", "a file that rubs on a glowing iron plate"]] as const), source = cold.replace(/^a /, "the ");
          return {
            question: `Suppose there were a machine that took ${q} J of heat from ${cold} and turned it into ${q} J of work, with no other change. You use this work to drive ${tool}. What has happened overall?`,
            right: [`${q} J of heat have gone from ${source} to ${hot}, and that's all`, "The work was made and then used up again. What's left is heat that went from cold to hot."],
            wrong: [[`${q} J of new energy have been created`, `The energy at the hot place is the same energy the cold place lost, so it all adds up.`, "energy-is-enough"], [`${capital(source)} has lost ${q} J, and there are ${q} J of work left`, "The work is gone, because the rubbing or stirring turned it into heat.", "one-side-only"], ["Nothing, because the heat is back where it came from", "It isn't back where it came from. It was taken from a cold place and turned up at a hot one.", "heat-passes-through"]],
            solution: [`The machine takes ${q} J from ${source} and hands you ${q} J of work.`, `Rubbing or stirring turns all of that work into heat, no matter how hot the place is. So ${q} J arrive at ${hot}.`, "The work is used up again, so the only change left is that heat has gone from cold to hot.", "Clausius's form of the law forbids that. So if Kelvin's form fails, Clausius's fails too."],
            sense: "Friction makes heat at any temperature. A brake disk can get so hot that it glows.",
            because: "Draw a line around the machine and the tool together. All that crosses it is heat, going in on the cold side and out on the hot side.",
          };
        },
        (r) => {
          const [who, p] = r.pick([["A cyclist", 25], ["A rower", 22], ["A horse pulling a plow", 24], ["A mountain climber", 25]] as const);
          return {
            question: `${who} turns about ${p} percent of the energy in food into work. The body is at 37 °C and the air is at 20 °C. A perfect engine between those two temperatures turns only 5.5 percent of its heat into work. Does that break the second law?`,
            right: ["No, because muscles don't turn heat into work", "The limit is for heat that becomes work. Muscles use the chemical energy in food directly."],
            wrong: [["Yes, but the law doesn't apply to living things", "It holds for everything. Nobody has ever found an animal that lives off the warmth of its surroundings.", "better-built"], [`No, because ${100 - p} percent is thrown away, and that's more than 5.5`, `The limit is about the part that becomes work. ${p} percent is far above 5.5, so an engine running on heat could never do it.`, "work-or-waste"], ["No, because the energy in the food is conserved", "It is, but that's only the first law. The question is why the second one doesn't object.", "energy-is-enough"]],
            solution: ["The limit is 1 − 293/310, which is 0.055, or 5.5 percent.", "It applies to a machine that takes in heat at the hot temperature and gives the rest off at the cold one.", "A muscle doesn't do that. It turns chemical energy into work without turning it into heat first.", "So a muscle isn't a heat engine, and this limit doesn't apply to it."],
            sense: `If muscles were heat engines, they'd have to be at about ${num(293 / (1 - p / 100) - 273, 2)} °C to reach ${p} percent.`,
            because: "The same is true of a battery with a motor. It turns most of its energy into work, even though everything in it is close to room temperature.",
          };
        },
        (r) => {
          const [hot, cold] = r.pick([["a large tank of hot water", "a tank of cold water"], ["a hot block of iron", "a cold block of iron"], ["a pool filled from a hot spring", "a pool of melted snow"]] as const);
          return {
            question: `A perfect engine runs between ${hot} and ${cold}. Nobody heats the one or cools the other. What happens in the long run?`,
            right: ["They reach the same temperature, and the engine stops", "The engine takes heat from the hot one and gives part of it to the cold one. Once both are equally warm, nothing drives it."],
            wrong: [["It runs forever, because no energy is lost", "No energy is lost, but the difference in temperature gets used up, and that's what drives the engine.", "energy-is-enough"], ["It runs until the hot one has given up all its heat and is at absolute zero", "It stops long before that. As soon as both are equally warm, no more heat flows.", "energy-is-enough"], ["The cold one stays as it is, because a perfect engine turns the heat into work", "Even a perfect engine gives off heat, the share T₂/T₁. So the cold one warms up.", "work-or-waste"]],
            solution: ["Each round takes some heat out of the hot one, so it cools.", "Each round puts some heat into the cold one, so it warms.", "The two temperatures get closer, so the share 1 − T₂/T₁ gets smaller and smaller.", "When they're equal the share is zero, and the engine stops."],
            sense: "There's still a lot of energy in both, but none of it can become work without a third, colder place.",
            because: "If it kept running after that, it would be turning heat from a single temperature into work.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), box = r.pick(["a refrigerator", "a radio", "an electric fan", "an electric train"]);
          return {
            question: `${who} builds a room that lets nothing in or out, neither heat nor work. Inside, a big battery runs ${box} for a day. What's true about the room afterward?`,
            right: ["It has as much energy as before, but you can get less work out of it", "Nothing crossed the walls, so the energy is the same. But the battery is empty, and its energy is now warmth spread evenly through the room."],
            wrong: [["It has less energy, because the battery is empty", "The energy from the battery is still in the room, as warmth. Nothing could get out.", "one-side-only"], ["Everything is as good as before, because the energy is the same", "The energy is the same. But try running a motor off a room that's equally warm everywhere.", "energy-is-enough"]],
            solution: ["By the first law, nothing goes in or out, so the energy in the room stays the same.", "But it used to be in the battery, and now it's warmth, spread evenly through the room.", "By the second law, warmth at one temperature can't be turned into work without something colder.", "So the energy is all there, but you can't do much with it anymore."],
            sense: "That's what people really mean by using up energy. The joules stay, but the chance to do something with them is gone.",
            because: "The room's total entropy has grown, and in a sealed room it can't go down again, so there's no way back to a full battery.",
          };
        },
      ],
    }),
  },
  {
    id: "no-better-engine", name: "Nothing beats a perfect engine", concept: true,
    spot: "Two engines are compared, or somebody hopes to do better with a different gas, another size or finer building. Or the question is what makes an engine perfect.",
    teach: [
      "Think of two offices that change money, and neither one takes a fee. If one gave you a little more for your dollars than the other, you could change at one, change back at the other, and go round and round getting richer out of nothing. So two offices without a fee have to give the same rate.",
      "Engines are like that. An engine without a fee is one that can run both ways, so it has no friction, and no heat falls across a difference in temperature on its way in or out. Forward it changes heat into work, and backward it uses the same work to put the same heat back.",
      "Now suppose some engine got more work from the same heat. Let it drive the perfect one backward. The hot side would get back everything it had given, and there'd be work left over, round after round, out of the cold side alone. The second law forbids that. So nothing beats an engine that can run both ways, and two of those are always equal. Steam or air, large or small, the share is the same.",
    ],
    see: {
      demo: { plot: "carnotcycle" },
      guess: "The second slider makes the first stroke longer, so the gas takes in more heat each round. Pull it from 1.5 to 3. Will a larger share of the heat become work?",
      saw: "The loop gets much fatter, with more heat going in and more work coming out. But the share stays at 33% the whole time, and only the temperature of the cold side changes it.",
    },
    plan: [
      "Check what's being compared: work per round, or work from each joule of heat.",
      "For the share, look at the two temperatures and nothing else.",
      "Look for waste, which means something rubs, or heat crosses a difference in temperature.",
      "To test a claim, let the better engine drive the perfect one backward, and see where the extra work comes from.",
    ],
    say: {
      ask: "Could somebody invent a substance that makes a better engine than steam does?",
      points: ["A better real engine, yes, one with less friction and less waste", "But every perfect engine between the same two temperatures turns the same share into work", "A better one could drive the other backward and make work out of the cold side alone", "So only the temperatures can raise the limit"],
      model: "You might get a better real engine, because real ones lose a lot to friction and to heat that falls across a difference in temperature. But no substance can move the limit. If one perfect engine beat another, I could let it drive the other one backward and have work left over that came out of the cold side alone, and that never happens. To raise the limit you need hotter steam or a colder river.",
    },
    step: "Nobody can beat it",
    make: fromCases({
      1: [
        (r) => {
          const STUFF = [["steam", "it takes up so much heat when it boils", "Then it takes in more heat each round and gives more work each round. From the same 1,000 J, it gives the same."], ["helium", "its atoms are light and quick", "Quick atoms may allow more rounds per minute, but they don't change the share."], ["carbon dioxide", "its molecules are heavy and push harder", "How hard it pushes doesn't matter. A stronger push would just mean more heat in and more work out."], ["rubber bands", "they pull harder the hotter they get", "They do, and that's why they can drive an engine at all. But the share is the same as for a gas."], ["ammonia vapor", "it expands so much when it boils", "Expanding more means more work each round, but more heat in as well. The share stays the same."], ["air", "it's so easy to squeeze", "Then it takes less work to squeeze, but it also gives less when it expands. The share stays the same."]] as const;
          const [a, b] = r.some(STUFF, 2), hot = r.pick([450, 500, 600, 700]), cold = r.pick([280, 290, 300]);
          return {
            question: `Two perfect engines run between ${hot} K and ${cold} K. One is filled with ${a[0]}, the other with ${b[0]}. Which one gets more work out of 1,000 J of heat?`,
            right: ["Neither, they get the same", `What's inside doesn't matter. Both turn the share 1 − ${cold}/${hot} into work.`],
            wrong: [[`The one with ${a[0]}, because ${a[1]}`, a[2], "better-built"], [`The one with ${b[0]}, because ${b[1]}`, b[2], "better-built"]],
            solution: ["Both engines are perfect, so both can run backward.", "If one were better, it could drive the other backward, and there'd be work left over that came from the cold side alone.", "The second law forbids that, so they're equal."],
            sense: "That's the strength of Carnot's argument. It never asks what's inside.",
            because: "The formula for the share, 1 − T₂/T₁, contains two temperatures and nothing about any substance.",
          };
        },
        (r) => {
          const k = r.pick([5, 10, 20, 100]), who = r.pick(PEOPLE);
          return {
            question: `${who} compares two perfect engines that run between the same two temperatures. The cylinder of the large one holds ${k} times as much gas as the cylinder of the small one. What's different?`,
            right: ["The large one gives more work each round, but no more from each joule", `It takes in ${k} times the heat and gives ${k} times the work, so the share is the same.`],
            wrong: [["The large one turns a larger share of its heat into work", `It gives ${k} times the work, but it also takes in ${k} times the heat.`, "better-built"], ["Nothing, both give the same work each round", `The share is the same, but the large one starts with ${k} times the heat.`, "one-side-only"]],
            solution: [`Think of the large engine as ${k} small ones side by side.`, `Together they take in ${k} times the heat and give ${k} times the work.`, "So the work from one joule of heat is the same for all of them."],
            sense: "Being large doesn't make a power station better. Large ones often are better, but that's because they can use hotter steam.",
            because: `The area of the loop is ${k} times as big, and so is the heat of the first stroke. Divide one by the other, and the ${k} is gone.`,
          };
        },
        (r) => {
          const [good, reason] = r.pick([["A gas expands slowly on a plate a hair warmer than itself", "Make the plate a hair cooler, and the gas shrinks and gives the heat back."], ["Two equal weights hang over a frictionless wheel, and one slowly sinks", "Add a grain of sand to the other side, and it goes back."], ["Ice at 0 °C melts slowly in air a hair warmer than that", "Make the air a hair cooler than 0 °C, and the water freezes again."], ["An insulated gas slowly pushes a piston that presses back almost as hard", "Press a hair harder, and the piston goes back in and the gas is as warm as before."]] as const);
          const bad = r.some([["Hot gas is put on a cold plate and cools to the plate's temperature", "The heat falls across a large difference, and a tiny change doesn't send it back."], ["A box slides across a rough floor and slowly comes to rest", "Its motion has become warmth, and no tiny push brings that back."], ["Ice cubes melt slowly in a large glass of hot tea", "Cool the tea by a hair, and they still melt."], ["A gas rushes through an open valve into an empty box", "A little push won't bring it back. You'd have to squeeze it all the way."], ["Milk is slowly stirred into a cup of black coffee", "Stirring backward doesn't take it out again."]] as const, 2);
          return {
            question: "Which of these could be turned around by a tiny change?",
            right: [good, `${reason} That's what we call reversible.`],
            wrong: bad.map(([text, why]) => [text, `${why} No energy is lost here, but the chance to get work out of it is.`, "energy-is-enough"] as [string, string, string]),
            solution: ["For each one, ask if it would run the other way when you change something by a hair.", "It won't if something rubs, mixes, or lets heat fall across a difference in temperature.", `${good}. Here a hair is enough.`],
            sense: "In a perfect engine every step has to be like this.",
            because: "Only here are the two sides almost in balance, warmth against warmth or push against push. When they're far from balance, it can only go one way.",
          };
        },
        (r) => {
          const [hot, cold] = r.pick([[600, 300], [500, 300], [800, 300], [900, 300], [750, 300], [400, 280]] as const), limit = Math.round(100 * (1 - cold / hot)), claim = limit + r.pick([4, 6, 8, 10, 15]), seller = r.pick(["A salesman is offering", "An advertisement praises", "An inventor shows", "A website is selling"]);
          return {
            question: `${seller} an engine that takes in heat at ${hot} K, gives off heat at ${cold} K, and turns ${claim} percent of the heat into work. What do you say?`,
            right: ["It can't be true", `The limit for these temperatures is 1 − ${cold}/${hot}, which is ${limit} percent. No engine beats that.`],
            wrong: [["It might be true if it's built with great care", `Care gets an engine closer to ${limit} percent, but nothing gets it above.`, "better-built"], ["It can't be true, because energy would be created", `No energy would be created, since ${claim} percent as work and ${100 - claim} percent as heat make 100. It's the second law that's broken.`, "energy-is-enough"], [`It might be true, because even ${claim} percent is less than all of it`, "The first law only asks that it's no more than all of the heat. The second law sets a tighter limit.", "energy-is-enough"]],
            solution: [`The limit is 1 − ${cold}/${hot}, which is ${limit} percent.`, `The claim of ${claim} percent is more than that.`, "An engine like that could drive a perfect one backward and make work out of the cold side alone. So it can't exist."],
            sense: "You don't need to look at the drawings. The two temperatures are enough.",
            because: `Count the entropy for 100 J. The ${100 - claim} J given off at ${cold} K carry less entropy than the 100 J bring in at ${hot} K, so the total would go down.`,
          };
        },
      ],
      2: [
        (r) => {
          const Q = r.pick([100, 200, 500, 1000]), ours = r.pick([0.2, 0.25, 0.3, 0.4]) * Q, extra = r.pick([0.05, 0.08, 0.1]) * Q, w = num(ours), theirs = num(ours + extra), d = num(extra);
          return {
            question: `A perfect engine turns ${w} of ${num(Q)} J into work. Somebody claims to get ${theirs} J from the same ${num(Q)} J. If the new engine drives the perfect one backward, ${d} J of work are left over each round. Where would they have to come from?`,
            right: ["From the cold place", `It would get ${num(Q - ours - extra)} J and give ${num(Q - ours)} J, so it loses ${d} J each round.`],
            wrong: [["From the hot place", `It gives ${num(Q)} J to one engine and gets ${num(Q)} J back from the other, so it loses nothing.`, "one-side-only"], ["From nowhere, energy would be created", `Energy is conserved here, because the cold place loses the ${d} J. That's why the first law doesn't catch the false claim.`, "energy-is-enough"], ["From the better design of the new engine", "A design isn't a source of energy. The joules have to come out of something.", "better-built"]],
            solution: [`The new engine takes ${num(Q)} J from the hot place, does ${theirs} J of work and leaves ${num(Q - ours - extra)} J at the cold place.`, `The perfect one, running backward, needs ${w} J of work, takes ${num(Q - ours)} J from the cold place and puts ${num(Q)} J into the hot one.`, `The hot place is just as it was. The cold place has lost ${num(Q - ours)} − ${num(Q - ours - extra)} = ${d} J.`, "So heat from a single temperature would have become work. The second law forbids that, so the claim is false."],
            sense: "The particular numbers don't matter. Any extra work at all would have to come out of the cold place.",
            because: "The two engines are unchanged after each round, and so is the hot place. Only the cold place is left to pay.",
          };
        },
        (r) => {
          const Q = r.pick([100, 200, 1000]), best = r.pick([0.3, 0.4, 0.5]) * Q, less = r.pick([0.05, 0.08, 0.1]) * Q, real = best - less;
          return {
            question: `A perfect engine gets ${num(best)} J of work out of ${num(Q)} J of heat. A real one between the same two places gets only ${num(real)} J, because it has a little friction. Where are the missing ${num(less)} J?`,
            right: ["In the cold place, as extra waste heat", `The real engine gives off ${num(Q - real)} J there, and the perfect one only ${num(Q - best)} J.`],
            wrong: [["Nowhere, friction destroyed them", "Friction doesn't destroy energy. It turns work into heat.", "energy-is-enough"], ["Still in the hot place", `Both engines take the same ${num(Q)} J out of it.`, "one-side-only"], ["In the engine, which gets hotter every round", "After each round the engine is just as it was, so whatever it doesn't give as work it has to give off as heat.", "heat-passes-through"]],
            solution: [`Both take in ${num(Q)} J.`, "After a full round nothing stays in the engine, so whatever doesn't come out as work comes out as heat.", `The real one gives off ${num(Q)} − ${num(real)} = ${num(Q - real)} J, which is ${num(less)} J more than the perfect one.`],
            sense: "The joules are all still there, but in the cold place no engine can use them anymore.",
            because: "Touch the bearings of a running engine and they're warm. The cooling water carries that warmth away.",
          };
        },
        (r) => {
          const down = r.chance(0.5);
          return {
            question: down
              ? "In Carnot's engine the gas has just expanded on the hot plate. Before it touches the cold plate, it gets wrapped up and expands some more. Why not put it on the cold plate right away?"
              : "In Carnot's engine the gas has just been squeezed on the cold plate. Before it touches the hot plate, it gets wrapped up and squeezed some more. Why not put it on the hot plate right away?",
            right: ["Heat would rush across the difference in temperature and drive nothing", down ? "Wrapped up, the gas cools by pushing the piston, so it does work instead of letting heat run off." : "Wrapped up, the gas warms up as it's squeezed, and then it can touch the hot plate without any rush."],
            wrong: [[down ? "The cold would get into the gas and stop the engine" : "The cold gas would cool the hot plate too much", down ? "No cold goes into the gas. Heat comes out of it, and the trouble is that this heat does no work on the way." : "The plate is so big that it stays hot. The trouble is that the heat does no work on its way into the gas.", "cold-flows"], ["The gas has to keep its heat for the whole round", "Heat isn't stored in the gas. Even in the perfect engine it gives some off every round.", "heat-passes-through"], ["Otherwise the energy wouldn't add up", "It would add up either way. The first law doesn't mind heat running from hot to cold.", "energy-is-enough"]],
            solution: ["Heat that crosses a difference in temperature could have driven an engine on the way. If it just runs across, that chance is gone.", "So in a perfect engine, only things at the same temperature may touch.", down ? "The gas is hot and the plate is cold. So the gas gets wrapped up and expands first, until it's as cool as the plate." : "The gas is cold and the plate is hot. So the gas gets wrapped up and squeezed first, until it's as warm as the plate."],
            sense: "A rush of heat can't be turned around by a tiny change, and that's the mark of waste.",
            because: "Try running it backward. Here heat would have to go from the cold thing to the hot one, and it won't.",
          };
        },
        (r) => {
          const [change, why] = r.pick([["Steam that's 50 K hotter", "A higher T₁ makes T₂/T₁ smaller, so a larger share can become work."], ["Cooling water that's 15 K colder", "A lower T₂ makes T₂/T₁ smaller, so a larger share can become work."]] as const);
          const bad = r.some([["Bearings with less friction", "That gets the plant closer to its limit, but the limit stays where it is."], ["A boiler twice as large", "Then twice the heat goes in and twice the work comes out, so the share doesn't change."], ["A different vapor instead of steam", "The limit is the same whatever is inside."], ["Turbines that spin faster", "They might give more power, but they don't raise the limit for the share."], ["Better coal, burned at the same steam temperature", "Better coal gives more heat per ton. But the share of that heat that can become work is the same."]] as const, 2);
          return {
            question: `A coal power plant works with steam at ${r.pick([800, 820, 850])} K and a river at ${r.pick([285, 290, 295, 300])} K. Which of these raises the limit on the share of heat that any engine there could turn into work?`,
            right: [change, why],
            wrong: bad.map(([text, w]) => [text, w, "better-built"] as [string, string, string]),
            solution: ["The highest possible share is 1 − T₂/T₁.", "The two temperatures are the only things in it.", "So look for the change that moves one of the temperatures. The others can only bring the plant closer to the limit, or make it bigger."],
            sense: "That's why engineers look for steels that can stand hotter steam, and why power plants do a bit better in winter.",
            because: "With any of the other changes, Carnot's argument goes through word for word, and so the limit stays the same.",
          };
        },
      ],
      3: [
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} asks, "If a perfect engine is the best one, why doesn't anybody build one, or at least get very close?" What's the best answer?`,
            right: ["It would give almost no power", "In a perfect engine heat only crosses between things at nearly the same temperature, and there it hardly flows. One round would take forever."],
            wrong: [["It would turn almost none of its heat into work", "The share would be the best there is. But a large share of heat that comes in very slowly is still very little work each second.", "one-side-only"], ["Nobody has found the right gas for it yet", "The gas doesn't matter. Any gas would do.", "better-built"], ["It would give more energy than it takes in, and that's forbidden", "It gives less work than the heat it takes in, and the rest goes to the cold side. It doesn't break any law.", "energy-is-enough"]],
            solution: ["A perfect engine has no friction, and heat only crosses where the temperatures are nearly equal.", "But heat only flows quickly when there's a good difference in temperature. With a tiny difference it creeps.", "So the engine turns very slowly, and its power, the work it does each second, is almost nothing.", "Real engines give up some of the share to get more power."],
            sense: "A car needs its work now, not next year.",
            because: "Think of a kettle on a plate that's only a hair warmer than the water. You'd wait forever for your tea.",
          };
        },
        (r) => {
          const leak = r.pick(["a copper rod that touches the hot block and the cold block", "a thin metal wall between the hot steam and the cooling water", "hot air that flows from the hot block to the cold one"]);
          return {
            question: `A perfect engine runs between a hot block and a cold block. Next to it there's ${leak}. What does that do to the work you get from each joule that leaves the hot block?`,
            right: ["You get less, even though the engine is still perfect", "Some joules now go around the engine and drive nothing."],
            wrong: [["Nothing changes, because the engine is still perfect", "The engine is still perfect, but not every joule goes through it anymore.", "one-side-only"], ["You get more, because more heat reaches the cold side", "Heat that reaches the cold side hasn't become work. More of it there means more waste.", "work-or-waste"], ["You get less, because the leak destroys energy", "All the energy arrives in the cold block. It just didn't do any work on the way.", "energy-is-enough"]],
            solution: ["Follow the joules that leave the hot block. Now they have two ways to go.", "If they go through the engine, the share 1 − T₂/T₁ becomes work.", "If they go around it, they fall from hot to cold and drive nothing.", "So out of all of them together, a smaller share becomes work."],
            sense: "This is why hot pipes in a power plant have such thick insulation.",
            because: "The leak can't be turned around by a tiny change. So the whole setup isn't reversible, and only reversible ones reach the limit.",
          };
        },
        (r) => {
          const hot = r.pick([300, 400, 600, 1000]);
          return {
            question: `By the formula, a perfect engine between ${hot} K and a cold side at absolute zero would turn all its heat into work. Why doesn't that give us an engine with no waste?`,
            right: ["You can't get a cold side down to absolute zero", "You can get as close as you like, but each step of cooling does less than the one before. That follows from the third law."],
            wrong: [["We only need better refrigerators", "Clouds of atoms have been cooled to less than a billionth of a degree above it. But no refrigerator can reach zero itself, no matter how well it's built.", "better-built"], ["Even at absolute zero, half of the heat would be wasted", "The waste is T₂/T₁ of the heat, and with T₂ = 0 that's nothing. The trouble is getting a cold side like that.", "work-or-waste"], ["Energy would then be created out of nothing", "The first law would be fine with it, with all the heat going in and just as much work coming out.", "energy-is-enough"]],
            solution: [`The formula gives 1 − 0/${hot} = 1, so with a cold side at zero there'd be no waste.`, "But can you make a cold side like that? To cool a gas with nothing colder around, you squeeze it, let the heat out, wrap it up and let it expand.", "Near zero a squeeze hardly changes the entropy anymore, so every round cools it by less than the one before.", "You never reach zero, so there's always a little waste left."],
            sense: "And keeping a place colder than everything around it costs work, at least as much as the engine would gain from it.",
            because: "If you could have a cold side at zero, an engine could turn all its heat into work without passing any on. That comes very close to breaking the second law too.",
          };
        },
        (r) => {
          const Q = 100, a = r.pick([30, 40, 50]), b = a - r.pick([2, 3, 5]);
          return {
            question: `Two engines run between the same two temperatures, and both are said to be reversible. Somebody measures how much work they get out of ${Q} J of heat, and it's ${a} J for the first and ${b} J for the second. What do you conclude?`,
            right: ["The second one isn't really reversible, or the measurement is off", "Two engines that can both run backward have to give the same. The one that gives less is wasting something."],
            wrong: [["The second one is filled with a gas that isn't as good", "The gas makes no difference. Reversible engines are equal, whatever is inside.", "better-built"], ["Some energy gets lost in the second one", `No energy is lost. The second one gives off ${Q - b} J of heat, and the first one ${Q - a} J.`, "energy-is-enough"], ["The first one breaks the second law", "We can't say that. If it's reversible, it just reaches the limit, and that breaks no law. It's the second one that falls short.", "work-or-waste"]],
            solution: ["If both were reversible, the first could drive the second backward.", `Running backward, the second needs only ${b} J to put ${Q} J into the hot place, so ${a - b} J would be left over each round.`, "Those would come out of the cold place alone, and that's forbidden.", "So they can't both be reversible. Either the second engine wastes something, or somebody measured badly."],
            sense: "Without even looking inside, you know there's some friction or a leak in the second one, if the numbers are right.",
            because: `The share for a reversible engine is 1 − T₂/T₁, one number for these two temperatures. It can't be both ${a} and ${b} percent.`,
          };
        },
      ],
    }),
  },
  {
    id: "engine-limit", name: "How much of the heat can become work",
    spot: "You're given two temperatures, a hot side and a cold side, and asked for the best possible share, the work, or the waste heat.",
    teach: [
      "Imagine that heat has to buy tickets to cross a border, and the temperature decides how much one ticket is good for. At a border at 600 K, 600 J may cross on each ticket. At a border at 300 K, only 300 J may. A perfect engine doesn't print any tickets and doesn't lose any. So for every ticket 600 J come in, 300 J have to go out, and you get to keep the other 300 J as work.",
      "The number of tickets is heat over temperature, Q/T, and it's the same on both sides. That tells you the waste right away, because the cold side has to get T₂/T₁ of the heat. What's left, 1 − T₂/T₁, is the work.",
      "Look at what that means. Between 400 K and 300 K, three quarters of the heat is lost before you even start. Between 1,500 K and 300 K it's only a fifth. That's why engineers want everything as hot as the metal can stand.",
      "Real engines have friction and leaks, so they print extra tickets along the way, and each one costs heat at the cold side. That's why they stay below the limit, often far below.",
    ],
    see: {
      demo: { plot: "carnot" },
      guess: "With a cold side at 300 K and a hot side at 600 K, half the heat can become work. If you double the hot side to 1,200 K, will all of it become work?",
      saw: "It goes up to 75%, not to 100%. What gets cut in half is the waste, from 50 to 25 percent. The curve creeps up toward 1 but never gets there.",
    },
    plan: [
      "Turn both temperatures into kelvins by adding 273 to degrees Celsius.",
      "T₂/T₁, cold over hot, is the share that gets thrown away.",
      "1 − T₂/T₁ is the most that can become work.",
      "Multiply by the heat if the question asks for joules.",
      "Check your answer. A hotter hot side or a colder cold side must give a larger share, but never more than 1.",
    ],
    say: {
      ask: "Why does a power station throw away so much of its heat? Is that bad engineering?",
      points: ["For each kelvin of the cold side, a fixed amount of heat has to go out", "The best share is 1 − T₂/T₁", "With about 800 K and 300 K, that's about 60 percent", "Real plants lose some more to friction and leaks"],
      model: "Most of it isn't bad engineering. Heat over temperature has to be the same going in and coming out. With steam at 800 K and a river at 300 K, three eighths of the heat has to go into the river no matter what anybody builds, so at most about 60 percent can become work. Friction and leaks add to the waste. To do better, you need hotter steam or a colder river.",
    },
    step: "The rule of the perfect engine",
    make: (r, level): Made | null => {
      const pc = (x: number) => 100 * x;
      if (level === 1) {
        const [engine, hots] = r.pick([["A steam turbine", [600, 700, 750, 800, 850]], ["A gas turbine", [1000, 1200, 1400, 1500, 1600]], ["A small engine heated by a lamp", [400, 450, 500]], ["An engine heated by a mirror in the sun", [500, 600, 800, 900, 1000]], ["An engine at a hot spring", [350, 360, 375]], ["An engine with a wood fire", [600, 700, 800]]] as const);
        const h = r.pick(hots), c = r.pick([280, 290, 300, 310, 320]), waste = c / h, e = 1 - waste, kind = r.int(0, 2), Q = r.pick([500, 1000, 1200, 2000, 2500, 5000]), out = r4(Q * waste), gain = Q - out;
        if (Math.abs(e - 0.5) < 0.04) return null;
        const between = `${engine} takes in heat at ${num(h)} K and gives off heat at ${c} K`;
        if (kind === 0) return maybeChoice(r, {
          question: `${between}. What percent of the heat can become work, at most?`,
          right: { value: pc(e), why: `The cold side gets at least ${c}/${num(h)} of the heat. The rest, 1 − ${num(waste)} = ${num(1 - round(waste))}, can become work.` },
          wrong: [
            { value: pc(waste), why: "That's the share that has to be thrown away. The work is the rest.", mistake: "work-or-waste", work: [`${c} / ${num(h)} = ${num(waste)}`] },
            { value: pc((h - c) / c), why: `You divided the difference by the cold temperature. But the heat comes in at the hot side, so you divide by ${num(h)}.`, mistake: "wrong-base", work: [`(${num(h)} − ${c}) / ${c} = ${num((h - c) / c)}`] },
            { value: 100, why: "Getting all of it would take a cold side at absolute zero. Here, part of the heat has to go to the cold side.", mistake: "energy-is-enough", work: ["All the heat becomes work: 100%"] },
          ],
          typed: { unit: "%", hint: "First find the share that has to go to the cold side, which is cold over hot." },
          solution: ["Heat over temperature is the same on both sides of a perfect engine.", `So the cold side gets the share ${c}/${num(h)} = ${num(waste)} of the heat.`, `The rest can become work: 1 − ${num(waste)} = ${num(1 - round(waste))}, or about ${num(pc(e))} percent.`],
          sense: `${e < 0.3 ? "The two temperatures are close together, so it isn't much." : "The hot side is well above the cold one, so it's a good share."} A real engine gets less.`,
          proof: () => pc(shareOf(h, c)),
        });
        const work = kind === 1, ans = work ? gain : out;
        return maybeChoice(r, {
          question: `${between}. It gets ${num(Q)} J of heat. ${work ? "How much work can it do, at most?" : "How much heat does it have to give off, at least?"}`,
          right: { value: ans, why: `The cold side gets at least ${c}/${num(h)} of the heat, or ${n4(out)} J.${work ? ` What's left is ${n4(ans)} J.` : ""}` },
          wrong: [
            { value: work ? out : gain, why: work ? "That's the heat that has to go to the cold side. The work is the rest." : "That's the work. The question asks for the heat that's given off.", mistake: "work-or-waste", work: [work ? `${num(Q)} × ${c} / ${num(h)} = ${n4(out)} J` : `${num(Q)} × (1 − ${c} / ${num(h)}) = ${n4(gain)} J`] },
            work ? { value: (Q * (h - c)) / c, why: `You divided the difference by the cold temperature. But the heat comes in at ${num(h)} K, so you divide by ${num(h)}.`, mistake: "wrong-base", work: [`${num(Q)} × (${num(h)} − ${c}) / ${c} = ${num((Q * (h - c)) / c)} J`] }
              : { value: (Q * h) / c, why: "You turned the fraction upside down, so more heat would come out than went in.", mistake: "upside-down", work: [`${num(Q)} × ${num(h)} / ${c} = ${num((Q * h) / c)} J`] },
            work ? { value: Q, why: "Energy conservation would allow it. But an engine has to give part of the heat to its cold side.", mistake: "energy-is-enough", work: [`All ${num(Q)} J`] }
              : { value: Q, why: "Not all the heat comes out again, because part of it has become work.", mistake: "heat-passes-through", work: [`${num(Q)} J in, ${num(Q)} J out`] },
          ],
          typed: { unit: "J", hint: "Heat over temperature is the same on both sides. So how much goes out at the cold side?" },
          solution: ["Heat over temperature has to be at least as large at the cold side as at the hot side.", `So the cold side gets at least ${num(Q)} × ${c} / ${num(h)} = ${n4(out)} J.`, ...(work ? [`The rest is work: ${num(Q)} − ${n4(out)} = ${n4(gain)} J.`] : ["A real engine gives off more, because friction and leaks add to it."])],
          sense: `${n4(gain)} J of work and ${n4(out)} J of heat add up to ${num(Q)} J, just as the first law says.`,
          proof: () => { const o = oneRound(h, c); return (Q * (work ? o.work : o.heatOut)) / o.heatIn; },
        });
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [engine, hc, cc] = r.pick([["A steam turbine", [450, 500, 540, 580, 600], [10, 15, 20, 25, 30]], ["A power plant in the desert", [400, 500, 550], [35, 40, 45]], ["An engine at a hot spring", [80, 90, 110, 130, 150], [5, 10, 15, 20]], ["A ship's engine", [350, 400, 900], [8, 12, 18, 25]]] as const);
          const a = r.pick(hc), b = r.pick(cc), h = a + 273, c = b + 273, e = 1 - c / h;
          if (Math.abs(e - 0.5) < 0.03) return null;
          return maybeChoice(r, {
            question: `${engine} takes in heat at ${a} °C and gives off heat at ${b} °C. What percent of the heat can become work, at most?`,
            right: { value: pc(e), why: `In kelvins the two are ${num(h)} and ${c}, so the share is 1 − ${c}/${num(h)}, about ${num(pc(e))} percent.` },
            wrong: [
              { value: pc(1 - b / a), why: "You divided degrees Celsius. Their zero is the freezing point of water, which means nothing to an engine.", mistake: "celsius", work: [`1 − ${b} / ${a} = ${num(1 - b / a)}`] },
              { value: pc(c / h), why: "That's the share that has to be thrown away. The work is the rest.", mistake: "work-or-waste", work: [`${c} / ${num(h)} = ${num(c / h)}`] },
              { value: pc((h - c) / c), why: `You divided the difference by the cold temperature. But the heat goes in at the hot side, so you divide by ${num(h)}.`, mistake: "wrong-base", work: [`(${num(h)} − ${c}) / ${c} = ${num((h - c) / c)}`] },
            ],
            typed: { unit: "%", hint: "Add 273 to both temperatures first." },
            solution: [`Change to kelvins first: ${a} + 273 = ${num(h)} K and ${b} + 273 = ${c} K.`, `The cold side has to get ${c}/${num(h)} = ${num(c / h)} of the heat.`, `So at most 1 − ${num(c / h)} = ${num(1 - round(c / h))} of it becomes work, about ${num(pc(e))} percent.`],
            sense: e < 0.35 ? "That's why hot springs and other sources that aren't very hot give so little work, no matter how much heat they have." : "Good real engines reach half to two thirds of that. The rest is lost to friction, to leaks, and to heat that crosses a difference in temperature.",
            proof: () => pc(shareOf(h, c)),
          });
        }
        if (kind === 1) {
          const c = r.pick([270, 280, 290, 300, 310, 320]), e = r.pick([0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.6, 0.65, 0.7]), h = c / (1 - e);
          return maybeChoice(r, {
            question: `An engine gives off its waste heat at ${c} K, and we want it to turn ${num(pc(e))} percent of its heat into work. How hot does its hot side have to be, at least?`,
            right: { value: h, why: `${num(pc(1 - e))} percent of the heat may go to the cold side, so T₂/T₁ is ${num(1 - e)}, and ${c} / ${num(1 - e)} = ${num(h)} K.` },
            wrong: [
              { value: c / e, why: `You set T₂/T₁ equal to ${num(e)}. But that ratio is the share of the waste, and the waste is ${num(1 - e)}.`, mistake: "work-or-waste", work: [`${c} / ${num(e)} = ${num(c / e)} K`] },
              { value: c * (1 + e), why: `You added ${num(pc(e))} percent to the cold temperature. But the share is measured from the hot side, not from the cold one.`, mistake: "wrong-base", work: [`${c} × ${num(1 + e)} = ${num(c * (1 + e))} K`] },
              { value: c * (1 - e), why: "The fraction is upside down. Your hot side came out colder than the cold one.", mistake: "upside-down", work: [`${c} × ${num(1 - e)} = ${num(c * (1 - e))} K`] },
            ],
            typed: { unit: "K", hint: "What share of the heat may go to the cold side? That share is T₂/T₁." },
            solution: [`If ${num(pc(e))} percent becomes work, ${num(pc(1 - e))} percent goes to the cold side.`, `For a perfect engine that share is T₂/T₁, so ${c}/T₁ = ${num(1 - e)}.`, `T₁ = ${c} / ${num(1 - e)} = ${num(h)} K.`, "A real engine needs an even hotter side, because it wastes some."],
            sense: h > 800 ? "That's hot enough to make steel glow, so a good share has its price." : "It's no trouble to make steam as hot as that.",
            proof: () => solve((t) => shareOf(t, c) - e, c + 1, 5000),
          });
        }
        const [plant, h, c, real] = r.pick([["A coal power plant", 800, 300, [34, 37, 40, 43]], ["A nuclear power plant", 600, 300, [32, 33, 35]], ["A power plant at a hot spring", 450, 300, [12, 15, 18]], ["A gas turbine with a steam turbine behind it", 1600, 300, [55, 58, 60, 62]], ["An old steam engine", 450, 330, [4, 6, 8]], ["A solar tower", 850, 310, [35, 38, 40]]] as const);
        const p = r.pick(real), hot = h + r.pick([-20, 0, 20, 50]), limit = round(pc(1 - c / hot)), ans = pc(p / limit);
        return maybeChoice(r, {
          question: `${plant} works between ${num(hot)} K and ${c} K and turns ${p} percent of its heat into work. What percent of the best possible is that?`,
          right: { value: ans, why: `At most ${num(limit)} percent could become work, and the plant gets ${p} percent. That's ${p} / ${num(limit)}, or about ${num(ans / 100)} of it.` },
          wrong: [
            { value: limit, why: "That's the limit itself. Now compare what the plant really gets with it.", mistake: "stopped-early", work: [`1 − ${c} / ${num(hot)} = ${num(limit / 100)}`] },
            { value: limit - p, why: "You subtracted. The question asks what part of the possible the plant reaches, and that's a ratio.", mistake: "wrong-base", work: [`${num(limit)} − ${p} = ${num(limit - p)}`] },
            { value: round((p * limit) / 100), why: `You multiplied the two. That would be right if ${p} percent were its share of the limit, but that share is exactly what we're looking for.`, mistake: "upside-down", work: [`${p} × ${num(limit / 100)} = ${num(round((p * limit) / 100))}`] },
          ],
          typed: { unit: "%", hint: "Find the limit for these two temperatures first. Then ask what part of it the plant reaches." },
          solution: [`The limit is 1 − ${c}/${num(hot)} = ${num(limit / 100)}, or ${num(limit)} percent.`, `The plant gets ${p} percent.`, `${p} / ${num(limit)} = ${num(ans / 100)}, so it gets about ${num(ans)} percent of what's possible.`],
          sense: ans > 50 ? "Good plants reach more than half of what's possible. The rest is lost to friction, leaks, and heat that crosses a difference in temperature." : "There's a lot to gain here from better building, without touching the temperatures.",
          proof: () => solve((x) => (x / 100) * pc(shareOf(hot, c)) - p, 0.1, 100),
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const h = r.pick([500, 550, 600, 700, 750, 800]), c = r.pick([300, 320, 350, 380, 400]), d = r.pick([50, 60, 80, 100]), now = pc(1 - c / h), hotter = pc(1 - c / (h + d)), colder = pc(1 - (c - d) / h);
        if (h - c < 150) return null;
        return maybeChoice(r, {
          question: `A perfect engine works between ${h} K and ${c} K. You can make the hot side ${d} K hotter or the cold side ${d} K colder, but not both. What percent of the heat becomes work if you make the better choice?`,
          right: { value: colder, why: `Colder: 1 − ${c - d}/${h}, about ${num(colder)} percent. Hotter: 1 − ${c}/${h + d}, about ${num(hotter)} percent. The cold side wins.` },
          wrong: [
            { value: hotter, why: `That's what you get with the hotter side. But ${d} K is a larger part of ${c} than of ${h}, so it does more at the cold side.`, mistake: "grows-evenly", work: [`1 − ${c} / ${h + d} = ${num(hotter / 100)}`] },
            { value: now, why: "That's the share before you changed anything.", mistake: "stopped-early", work: [`1 − ${c} / ${h} = ${num(now / 100)}`] },
            { value: 100 - colder, why: "You made the better choice, but this is the share that gets thrown away.", mistake: "work-or-waste", work: [`${c - d} / ${h} = ${num(1 - colder / 100)}`] },
          ],
          typed: { unit: "%", hint: "Work out both and compare. What does each change do to T₂/T₁?" },
          solution: [`Right now it's 1 − ${c}/${h}, about ${num(now)} percent.`, `With the hot side at ${h + d} K: 1 − ${c}/${h + d} = ${num(hotter / 100)}, or ${num(hotter)} percent.`, `With the cold side at ${c - d} K: 1 − ${c - d}/${h} = ${num(colder / 100)}, or ${num(colder)} percent.`, "Taking the same step off the smaller number changes the ratio more, so the colder side is the better choice."],
          sense: "In real life engineers change the hot side, because they're stuck with the rivers and the air they have.",
          proof: () => pc(Math.max(shareOf(h + d, c), shareOf(h, c - d))),
        });
      }
      if (kind === 1) {
        const P = r.pick([300, 400, 500, 600, 800, 1000]), h = r.pick([750, 800, 820, 850, 900]), c = r.pick([290, 300, 310]), f = r.pick([0.55, 0.6, 0.65, 0.7]), [fuel, H] = r.pick([["coal", 24], ["coal", 28], ["coal", 30], ["heating oil", 42], ["natural gas", 50], ["wood", 15]] as const), e = round(1 - c / h), real = round(f * e), need = r4(P / real), ans = round(need / H);
        return maybeChoice(r, {
          question: `A power plant works between ${h} K and ${c} K and reaches ${num(pc(f))} percent of what a perfect engine would. It delivers ${num(P)} MW of electricity, and one kilogram of ${fuel} gives ${H} MJ of heat. How many kilograms does it burn each second?`,
          right: { value: ans, why: `The limit is ${num(pc(e))} percent, and the plant gets ${num(pc(real))} percent, so it needs ${n4(need)} MJ of heat each second.` },
          wrong: [
            { value: P / e / H, why: `You used the perfect engine. This plant reaches only ${num(pc(f))} percent of that, so it needs more fuel.`, mistake: "better-built", work: [`${num(P)} / ${num(e)} / ${H} = ${num(P / e / H)} kg`] },
            { value: P / H, why: "You turned all the heat from the fuel into electricity. But more than half of it goes to the cold side.", mistake: "energy-is-enough", work: [`${num(P)} / ${H} = ${num(P / H)} kg`] },
            { value: (P * real) / H, why: "You multiplied by the share. But the electricity is only part of the heat, so the heat has to be larger.", mistake: "upside-down", work: [`${num(P)} × ${num(real)} / ${H} = ${num((P * real) / H)} kg`] },
            { value: P / f / H, why: `${num(pc(f))} percent is the share of the limit, not of the heat. You have to include the limit itself as well.`, mistake: "wrong-base", work: [`${num(P)} / ${f} / ${H} = ${num(P / f / H)} kg`] },
          ],
          typed: { unit: "kg", hint: "First the limit, then the real share, then the heat needed each second." },
          solution: [`The limit is 1 − ${c}/${h} = ${num(e)}.`, `The plant reaches ${f} of that, so ${f} × ${num(e)} = ${num(real)} of the heat becomes electricity.`, `For ${num(P)} MJ of electricity each second it needs ${num(P)} / ${num(real)} = ${n4(need)} MJ of heat.`, `One kilogram gives ${H} MJ, so the plant burns ${n4(need)} / ${H} = ${num(ans)} kg each second.`],
          sense: `That's about ${num((ans * 86400) / 1e6, 2)} thousand tons a day. Large plants need long trains or a pipeline to bring that much.`,
          proof: () => solve((kg) => kg * H * f * shareOf(h, c) - P, 0, 1000),
        });
      }
        const top = r.pick([26, 27, 28]), deep = r.pick([4, 5, 6]), h = top + 273, c = deep + 273, d = r.pick([2, 2.5, 3, 4]), tons = r.pick([5, 10, 20, 50, 100, 200]), e = round(1 - c / h), naive = round(1 - deep / top), heat = (tons * 1000 * WATER * d) / 1e6, ans = round(heat * e);
        return maybeChoice(r, {
          question: `An engine in a warm sea takes in heat at ${top} °C and gives off heat to deep water at ${deep} °C. Each second ${num(tons)} tons of warm water flow in, and the engine takes enough heat out to cool them by ${num(d)} degrees. How much power can it give at most, in megawatts? (It takes 4,200 J to warm 1 kg of water by one degree, and a ton is 1,000 kg.)`,
          right: { value: ans, why: `The water gives ${num(heat)} MJ each second. Between ${h} K and ${c} K, at most ${num(pc(e))} percent of it becomes work.` },
          wrong: [
            { value: heat, why: "That's all the heat. Only a small share of it can become work, because the two temperatures are so close.", mistake: "energy-is-enough", work: [`${num(tons * 1000)} × 4,200 × ${num(d)} = ${num(heat * 1e6)} J`] },
            { value: round(heat * naive), why: "You divided degrees Celsius. In kelvins the two temperatures are almost the same, so the share is small.", mistake: "celsius", work: [`1 − ${deep} / ${top} = ${num(naive)}`, `${num(heat)} × ${num(naive)} = ${num(round(heat * naive))} MW`] },
            { value: (heat * c) / h, why: "That's the heat that goes on into the cold water. The work is the rest.", mistake: "work-or-waste", work: [`${num(heat)} × ${c} / ${h} = ${num((heat * c) / h)} MW`] },
          ],
          typed: { unit: "MW", hint: "There are two steps. How much heat comes in each second, and what share of it can become work?" },
          solution: [`Each second ${num(tons * 1000)} kg cool by ${num(d)} degrees: ${num(tons * 1000)} × 4,200 × ${num(d)} = ${num(heat * 1e6)} J, or ${num(heat)} MJ.`, `In kelvins the engine works between ${h} and ${c}.`, `The share is at most (${h} − ${c}) / ${h} = ${num(e)}.`, `${num(heat)} × ${num(e)} = ${num(ans)} MJ each second, which is the same number of MW.`],
          sense: `More than nine tenths of the heat goes into the cold water. The true limit is even a little lower, because the warm water cools on its way through. ${ans > 20 ? "But it would still be enough for a small town." : "And the pumps use up a good part of what's left."}`,
          proof: () => { const o = oneRound(h, c); return heat - (heat * o.heatOut) / o.heatIn; },
        });
    },
  },
  {
    id: "run-backward", name: "The engine run backward",
    spot: "Heat gets carried from a cold place to a warm one, by a refrigerator, a freezer, an air conditioner or a heat pump. The question is how much heat it carries, or how much work that costs.",
    teach: [
      "Say you have a cellar full of coal and a stove upstairs. You could wear yourself out carrying it up, or you could send it up in a small elevator that uses a little electricity. The warmth upstairs comes from the coal, and the electricity only pays for the ride. A heat pump works like that. The coal is the energy outside, and there's plenty of it even in air at −5 °C, however cold that feels.",
      "How much does the ride cost? Take a perfect machine between 270 K and 300 K. Heat over temperature is the same on both sides, so for every 270 J from outside, 300 J have to arrive inside. The difference, 30 J, is what you pay. So one joule of work brings 10 J into the house, and 9 of them came from outside.",
      "In general, one joule brings T₁/(T₁ − T₂) joules to the warm side, so a small step up is cheap and a big one is expensive. With a refrigerator you care about the other end, the heat taken out of the cold place. That's one joule less for each joule of work, T₂/(T₁ − T₂).",
    ],
    see: {
      demo: { plot: "carnot" },
      guess: "Set the sliders for a house at 300 K and a garden at 270 K. The graph tells you what share of the heat an engine could turn into work between them. What does that say about a heat pump?",
      saw: "It says 10%, so an engine would get 0.1 J of work out of each joule. Run it backward, and 0.1 J of work brings one joule into the house, so one joule of work brings ten. The smaller the engine's share, the better the heat pump.",
    },
    plan: [
      "Draw a box with three arrows: heat at the cold end, heat at the warm end, and work.",
      "The warm end gets the sum, Q₁ = Q₂ + W.",
      "For a perfect machine Q₁/T₁ = Q₂/T₂, in kelvins. So for T₁ joules at the warm end there are T₂ joules at the cold end, and the difference is work.",
      "See which of the three you're looking for, and which one you know.",
      "Check that the warm end gets the most. Normally you also move more heat than the work you put in.",
    ],
    say: {
      ask: "How can a heat pump give me four joules of heat for one joule of electricity? Isn't that energy out of nothing?",
      points: ["The heat pump doesn't make the heat, it carries it", "Three of the four joules come from the cold air or the ground outside", "The outside gets a little colder", "The electricity pays for carrying it from cold to warm"],
      model: "No energy gets created. The heat pump takes three joules of heat out of the air or the ground, which gets a little colder, and the joule of electricity is added on top. Together that's four. The electricity is needed because heat doesn't go from cold to warm by itself. The smaller the step in temperature, the more heat each joule can carry.",
    },
    step: "Now run it backward",
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 2) {
          const [machine, cold, warm] = r.pick([["A refrigerator", "the milk", "the kitchen"], ["An air conditioner", "the bedroom", "the street"], ["A heat pump", "the garden", "the house"], ["A freezer", "the ice tray", "the kitchen"], ["A heat pump", "the river", "the school"]] as const), W = 10 * r.int(3, 20), Q2 = W * r.pick([2, 2.5, 3, 3.5, 4, 5]), warmSide = r.chance(0.6);
          const Q1 = Q2 + W, ans = warmSide ? Q1 : Q2;
          return maybeChoice(r, {
            question: warmSide ? `${machine} takes ${num(Q2)} J of heat out of ${cold} and uses ${W} J of electricity to do it. How much heat does it give to ${warm}?` : `${machine} gives ${num(Q1)} J of heat to ${warm} and uses ${W} J of electricity to do it. How much heat does it take out of ${cold}?`,
            right: { value: ans, why: warmSide ? `The heat and the work both end up at the warm end: ${num(Q2)} + ${W} = ${num(Q1)} J.` : `${W} of the ${num(Q1)} J are the work. The rest, ${num(Q2)} J, came out of ${cold}.` },
            wrong: [
              { value: warmSide ? Q2 : Q1, why: warmSide ? `That's the heat at the cold end. The ${W} J of electricity end up at the warm end too.` : `That's the heat at the warm end, and the ${W} J of electricity are already part of it.`, mistake: "other-end", work: [`${num(warmSide ? Q2 : Q1)} J at both ends`] },
              { value: warmSide ? Q2 - W : Q1 + W, why: warmSide ? "You subtracted the work. But it goes into the machine and comes out again as heat at the warm end." : "You added the work. But it's already included in the heat at the warm end.", mistake: "in-or-out", work: [`${num(warmSide ? Q2 : Q1)} ${warmSide ? "−" : "+"} ${W} = ${num(warmSide ? Q2 - W : Q1 + W)} J`] },
              { value: W, why: "You let one joule of electricity move only one joule of heat. But the machine carries heat, it doesn't make it.", mistake: "one-for-one", work: [`${W} J in, ${W} J out`] },
            ],
            typed: { unit: "J", hint: "Draw three arrows: heat at the cold end, work, and heat at the warm end. Which one is the sum of the others?" },
            solution: ["After each round the machine is just as it was, so what goes in must come out.", warmSide ? `Two things go in, ${num(Q2)} J of heat from ${cold} and ${W} J of work.` : `Two things go in, heat from ${cold} and ${W} J of work. Together they come out as ${num(Q1)} J.`, warmSide ? `Both come out at the warm end: ${num(Q2)} + ${W} = ${num(Q1)} J.` : `So the heat from ${cold} is ${num(Q1)} − ${W} = ${num(Q2)} J.`],
            sense: "There's always more at the warm end than at the cold end, and the difference is what you pay for.",
            proof: () => solve((x) => (warmSide ? gasGains(Q2, -W) - gasGains(x, 0) : gasGains(x, -W) - gasGains(Q1, 0)), 0, 5000),
          });
        }
        const pump = kind === 0, frost = r.chance(0.5), h = pump ? r.pick([290, 293, 294, 295, 298, 300, 310, 320]) : r.pick([290, 293, 295, 298, 300, 303, 305]), c = pump ? h - r.pick([10, 12, 15, 20, 24, 25, 30, 35, 40, 45]) : r.pick(frost ? [245, 248, 250, 253, 255, 258] : [275, 276, 278, 280]), d = h - c, ans = (pump ? h : c) / d;
        const who = `A perfect heat pump warms ${r.pick(h > 304 ? ["the water for a shower", "the water in a floor heating system"] : ["a house", "an office", "a greenhouse", "a school"])}`, cold = pump ? r.pick(c < 276 ? ["the winter air", "the air outside", "the cold air outside"] : ["a lake", "the ground", "the garden", "the cellar"]) : r.pick(frost ? ["freezer", "chest freezer for fish"] : ["refrigerator", "drinks cooler"]);
        return maybeChoice(r, {
          question: pump ? `${who} to ${h} K. It takes heat from ${cold} at ${c} K. How many joules of heat does it deliver for each joule of electricity?` : `A perfect ${cold} stands in a kitchen at ${h} K, and inside it's ${c} K. How many joules of heat does it take out of the cold place for each joule of electricity?`,
          right: { value: ans, why: pump ? `Out of every ${h} J that arrive, ${c} J come from the cold place and ${d} J are work. So one joule of work brings ${h}/${d}, about ${num(ans)} J.` : `For every ${c} J taken out, ${h} J come out at the warm end, and the difference of ${d} J is work. That's ${c}/${d}, about ${num(ans)} J for each joule.` },
          wrong: [
            { value: (pump ? c : h) / d, why: pump ? "That's what comes from the cold place. The joule of electricity arrives too." : "That's what the warm end gets. One joule of it is the electricity.", mistake: "other-end", work: [`${pump ? c : h} / ${d} = ${num((pump ? c : h) / d)} J`] },
            { value: 1, why: "A heater gives one joule for one joule. A heat pump or refrigerator carries heat that's already there.", mistake: "one-for-one", work: ["1 J in, 1 J out"] },
            { value: d / h, why: "That's the share an engine would get as work. Here you need that fraction the other way up.", mistake: "upside-down", work: [`${d} / ${h} = ${num(d / h)}`] },
            { value: h / c, why: "That's the ratio of the two heats. The question compares a heat with the work, and the work goes with the difference.", mistake: "wrong-base", work: [`${h} / ${c} = ${num(h / c)}`] },
          ],
          typed: { unit: "J", hint: "The two heats have the same ratio as the temperatures, and the work is the difference." },
          solution: [`Heat over temperature is the same at both ends, so for ${c} J from the cold end, ${h} J arrive at the warm end.`, `The difference is the work: ${h} − ${c} = ${d} J.`, pump ? `For one joule of work, that makes ${h} / ${d} = ${num(ans)} J at the warm end.` : `For one joule of work, that makes ${c} / ${d} = ${num(ans)} J from the cold end.`],
          sense: "Real machines manage maybe a third or half of that, which usually still beats one for one easily.",
          proof: () => { const o = oneRound(h, c); return (pump ? o.heatIn : o.heatOut) / o.work; },
        });
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const a = r.pick([19, 20, 21, 22, 35]), b = r.pick([-15, -10, -8, -5, -2, 2, 4, 5, 8]), h = a + 273, c = b + 273, d = h - c, P = 500 * r.int(6, 24), ans = (P * d) / h;
          return maybeChoice(r, {
            question: a === 35 ? `A floor heating system has to give a house ${num(P)} J of heat each second. Its water is at ${a} °C, and the air outside is at ${num(b)} °C. A perfect heat pump brings the heat in from outside. How much electric power does it need?` : `A house is kept at ${a} °C. Outside it's ${num(b)} °C, and ${num(P)} J of heat leak out each second. A perfect heat pump replaces them with heat from outside. How much electric power does it need?`,
            right: { value: ans, why: `Out of every ${h} J that arrive, ${d} J are work. So the power is ${num(P)} × ${d}/${h}, about ${num(ans)} W.` },
            wrong: [
              { value: P, why: "That's what a plain heater would need. The heat pump gets most of the heat from outside.", mistake: "one-for-one", work: [`${num(P)} W of heat, ${num(P)} W of electricity`] },
              { value: (P * d) / c, why: `You divided by the cold temperature. But the ${num(P)} J arrive at the warm end, so they go with ${h}.`, mistake: "wrong-base", work: [`${num(P)} × ${d} / ${c} = ${num((P * d) / c)} W`] },
              { value: (P * d) / a, why: "You divided by degrees Celsius. The heats go with the temperatures counted from absolute zero.", mistake: "celsius", work: [`${num(P)} × ${d} / ${a} = ${num((P * d) / a)} W`] },
              { value: (P * c) / h, why: "That's the heat that comes in from outside each second. The work is the rest.", mistake: "other-end", work: [`${num(P)} × ${c} / ${h} = ${num((P * c) / h)} W`] },
            ],
            typed: { unit: "W", hint: "Use kelvins. What share of the heat that arrives is work?" },
            solution: [`In kelvins it's ${h} K at the warm end and ${c} K outside. The difference is ${d}.`, `For every ${h} J that arrive, ${c} J come from outside and ${d} J are work.`, `So the share ${d}/${h} = ${num(d / h)} of the heat is work.`, `${num(P)} × ${d} / ${h} = ${num(ans)} J each second, or ${num(ans)} W.`],
            sense: `A plain heater would need ${num(P)} W, about ${num(P / ans, 2)} times as much. Real heat pumps save less than that, but it's still a good deal.`,
            proof: () => { const o = oneRound(h, c); return solve((W) => (W * o.heatIn) / o.work - P, 0, P); },
          });
        }
        if (kind === 1) {
          const pump = r.chance(0.5), h = pump ? r.pick([293, 295, 300, 308]) : r.pick([295, 298, 300, 303]), d = pump ? r.pick([15, 20, 25, 30, 35]) : r.pick([20, 25, 40, 45]), c = h - d, f = r.pick([0.3, 0.35, 0.4, 0.45, 0.5]), perfect = round((pump ? h : c) / d), ans = f * perfect, machine = pump ? "heat pump" : d > 30 ? "freezer" : "refrigerator";
          if (machine === "refrigerator" && c < 273) return null;
          return maybeChoice(r, {
            question: `A real ${machine} works between ${c} K and ${h} K. For each joule of electricity it moves only ${num(f * 100)} percent of the heat a perfect one would. How many joules does it ${pump ? "bring into the house" : "take out of its inside"} for one joule of electricity?`,
            right: { value: ans, why: `A perfect one would move ${pump ? h : c}/${d}, about ${num(perfect)} J, and ${num(f * 100)} percent of that is about ${num(ans)} J.` },
            wrong: [
              { value: perfect, why: `That's what a perfect one does. This one manages ${num(f * 100)} percent of it.`, mistake: "stopped-early", work: [`${pump ? h : c} / ${d} = ${num(perfect)} J`] },
              { value: (f * (pump ? c : h)) / d, why: pump ? "You used the heat at the cold end, but the house gets the heat at the warm end." : "You used the heat at the warm end, but this is about the cold end.", mistake: "other-end", work: [`${f} × ${pump ? c : h} / ${d} = ${num((f * (pump ? c : h)) / d)} J`] },
              { value: f, why: `${num(f * 100)} percent is how it compares with the perfect machine, not with the electricity.`, mistake: "one-for-one", work: [`${num(f * 100)} percent of 1 J is ${num(f)} J`] },
            ],
            typed: { unit: "J", hint: "Start with the perfect machine between these two temperatures, then take the percentage." },
            solution: [`In a perfect machine, for every ${h} J that arrive at the warm end, ${c} J come from the cold end and ${d} J are work.`, `So one joule would ${pump ? "deliver" : "take out"} ${pump ? h : c} / ${d} = ${num(perfect)} J.`, `The real one moves ${f} × ${num(perfect)} = ${num(ans)} J.`],
            sense: ans > 1 ? `That's still more than the one joule a plain heater ${pump ? "gives" : "would give"}.` : "That isn't much. Such a big step in temperature is hard on a poor machine.",
            proof: () => { const o = oneRound(h, c); return solve((x) => x / ((pump ? o.heatIn : o.heatOut) / o.work) - f, 0, 100); },
          });
        }
        const [thing, inC] = r.pick([["A refrigerator", [3, 4, 5, 6]], ["A freezer", [-24, -20, -18]], ["A butcher's cold room", [-2, 0, 1]], ["A freezer in an ice cream shop", [-14, -12]]] as const), b = r.pick(inC), a = r.pick([20, 22, 25, 28, 30]), h = a + 273, c = b + 273, d = h - c, q = thing === "A butcher's cold room" ? 50 * r.int(6, 20) : 5 * r.int(6, 24), ans = (q * d) / c;
        return maybeChoice(r, {
          question: `${thing} is at ${num(b)} °C inside and stands in a room at ${a} °C. Each second ${num(q)} J of heat leak in through its walls. How much power does a perfect machine need to keep it cold?`,
          right: { value: ans, why: `For every ${c} J taken out, the work is ${h} − ${c} = ${d} J. So ${num(q)} J each second cost ${num(q)} × ${d}/${c}, about ${num(ans)} W.` },
          wrong: [
            { value: q, why: "You paid one joule for each joule. But a perfect machine carries several joules for one.", mistake: "one-for-one", work: [`${num(q)} J in, ${num(q)} J of work`] },
            { value: (q * d) / h, why: `You divided by the warm temperature. But the ${num(q)} J are taken out at the cold end, so they go with ${c}.`, mistake: "other-end", work: [`${num(q)} × ${d} / ${h} = ${num((q * d) / h)} W`] },
            { value: (q * c) / d, why: "The fraction is upside down. That would cost far more than one joule of work for each joule of heat.", mistake: "upside-down", work: [`${num(q)} × ${c} / ${d} = ${num((q * c) / d)} W`] },
            { value: (q * d) / a, why: "You divided by degrees Celsius. The heats go with the temperatures counted from absolute zero.", mistake: "celsius", work: [`${num(q)} × ${d} / ${a} = ${num((q * d) / a)} W`] },
          ],
          typed: { unit: "W", hint: "What leaks in has to be taken out again. How much work goes with each joule taken out at the cold end?" },
          solution: [`What leaks in has to be taken out again, ${num(q)} J each second.`, `In kelvins it's ${c} K inside and ${h} K in the room. The difference is ${d}.`, `In a perfect machine, taking out ${c} J costs ${d} J of work.`, `${num(q)} × ${d} / ${c} = ${num(ans)} J each second, or ${num(ans)} W.`],
          sense: `A real one needs two or three times as much. ${b < -5 ? "The colder it is inside, the more work each joule costs." : "It doesn't cost much, because the step in temperature is small."}`,
          proof: () => { const o = oneRound(h, c); return solve((W) => (W * o.heatOut) / o.work - q, 0, 5000); },
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const m = r.pick([0.2, 0.25, 0.5, 1, 1.5, 2, 5, 10]), a = r.pick([18, 20, 22, 25, 27, 30, 35]), h = a + 273, Q = m * MELT, W = 1000 * round((Q * a) / 273 / 1000), warm = r.chance(0.45), ans = warm ? (Q * h) / 273 / 1000 : W / 1000;
        return maybeChoice(r, {
          question: `A perfect ice machine stands in a room at ${a} °C and turns ${num(m)} kg of water at 0 °C into ice at 0 °C. It takes 334 kJ to melt 1 kg of ice, and just as much has to be taken out to freeze it. ${warm ? "How much heat does the machine give to the room?" : "How much work does it need?"}`,
          right: { value: ans, why: warm ? `The water gives ${num(Q / 1000)} kJ at 273 K. At ${h} K the heat is larger by the ratio ${h}/273.` : `The water gives ${num(Q / 1000)} kJ at 273 K. For every 273 J taken out, the work is ${h} − 273 = ${a} J.` },
          wrong: [
            { value: Q / 1000, why: warm ? "That's the heat that comes out of the water. The work of the motor ends up in the room as well." : "That's the heat that has to be carried. The work only pays for carrying it.", mistake: warm ? "other-end" : "one-for-one", work: [`${num(m)} × 334 = ${num(Q / 1000)} kJ`] },
            { value: warm ? W / 1000 : (Q * h) / 273 / 1000, why: warm ? "That's only the work. The heat from the water comes out into the room too." : "That's the heat that arrives in the room. The work is only part of it.", mistake: "stopped-early", work: [warm ? `${num(Q / 1000)} × ${a} / 273 = ${num(W / 1000)} kJ` : `${num(Q / 1000)} × ${h} / 273 = ${num((Q * h) / 273 / 1000)} kJ`] },
            { value: (warm ? Q - W : (Q * a) / h) / 1000, why: warm ? "You subtracted the work. But it goes into the machine and comes out as heat too." : `You divided by the warm temperature. But the ${num(Q / 1000)} kJ are taken out at 273 K, so they go with 273.`, mistake: warm ? "in-or-out" : "other-end", work: [warm ? `${num(Q / 1000)} − ${num(W / 1000)} = ${n4((Q - W) / 1000)} kJ` : `${num(Q / 1000)} × ${a} / ${h} = ${num((Q * a) / h / 1000)} kJ`] },
          ],
          typed: { unit: "kJ", hint: "How much heat has to leave the water? At what temperature is it taken out, and at what temperature is it given off?" },
          solution: [`To freeze, the water has to give away ${num(m)} × 334 = ${num(Q / 1000)} kJ, all of it at 273 K.`, `The room is at ${h} K. Heat over temperature is the same at both ends, so ${num(Q / 1000)} × ${h} / 273 = ${num((Q * h) / 273 / 1000)} kJ arrive there.`, `The difference is the work: ${num(Q / 1000)} × ${a} / 273 = ${num(W / 1000)} kJ.`, warm ? "The room gets the heat from the water and the work together." : "That's much less than the heat it moves."],
          sense: `Each joule of work moves about ${num(273 / a, 2)} J out of the water. A real ice machine moves 2 or 3.`,
          proof: () => { const o = oneRound(h, 273), rounds = Q / o.heatOut; return (rounds * (warm ? o.heatIn : o.work)) / 1000; },
        });
      }
      if (kind === 1) {
        const f = r.pick([900, 1000, 1200, 1500, 1800]), h = r.pick([300, 305, 310, 315, 320]), c = r.pick([255, 260, 265, 270, 275, 280]), d = h - c, waste = round(h / f), w = round(1 - waste), pump = round(h / d), up = round(w * pump), outside = round((w * c) / d), ans = up + waste;
        return maybeChoice(r, {
          question: `A house needs heat at ${h} K. A perfect engine runs on burning gas at ${num(f)} K and gives its waste heat to the house. Its work drives a perfect heat pump that brings in heat from outside, at ${c} K. How many joules of heat does the house get for each joule from the gas?`,
          right: { value: ans, why: `One joule from the gas gives ${num(w)} J of work and ${num(waste)} J of waste heat. The heat pump turns the work into ${num(w)} × ${num(pump)} = ${num(up)} J, and the waste heat is added on top.` },
          wrong: [
            { value: 1, why: "That's what you'd get by burning the gas in a stove. Here the gas also pays to carry heat in from outside.", mistake: "one-for-one", work: ["1 J from the gas, 1 J in the house"] },
            { value: pump, why: `That's what the heat pump delivers for each joule of work. But a joule from the gas gives only ${num(w)} J of work.`, mistake: "energy-is-enough", work: [`${h} / ${d} = ${num(pump)} J`] },
            { value: up, why: "You left out the waste heat of the engine, which goes into the house as well.", mistake: "one-side-only", work: [`${num(w)} × ${num(pump)} = ${num(up)} J`] },
            { value: outside + waste, why: "For the heat pump, you counted only the heat from outside. The work arrives in the house too.", mistake: "other-end", work: [`${num(w)} × ${c} / ${d} = ${num(outside)} J`, `${num(outside)} + ${num(waste)} = ${num(outside + waste)} J`] },
          ],
          typed: { unit: "J", hint: "Follow one joule from the gas. How much work and how much waste does the engine make from it, and what does the heat pump do with the work?" },
          solution: [`From one joule, the engine makes ${h}/${num(f)} = ${num(waste)} J of waste heat and ${num(w)} J of work.`, `In the heat pump, each joule of work brings ${h} / ${d} = ${num(pump)} J into the house.`, `So the work brings ${num(w)} × ${num(pump)} = ${num(up)} J.`, `The engine's waste heat is added on top: ${num(up)} + ${num(waste)} = ${num(ans)} J.`],
          sense: "It looks like magic, but no law is broken. Most of the heat came from outside. Using such a hot flame only to warm a room is a waste.",
          // Another way: no entropy is made, so what the gas and the garden bring must equal what the house gets.
          proof: () => solve((x) => 1 / f + (x - 1) / c - x / h, 0, 200),
        });
      }
      const d1 = r.pick([5, 8, 10, 12]), k = r.pick([1.5, 2, 2.5, 3, 4]), d2 = d1 * k, P1 = 10 * r.int(4, 30), ans = P1 * k * k, summer = r.chance(0.4);
      if (d2 > (summer ? 20 : 40) || !Number.isInteger(d2)) return null;
      return maybeChoice(r, {
        question: summer
          ? `A perfect air conditioner keeps a room cool. On a day that's ${d1} degrees hotter than the room, it uses ${P1} W. How much does it use on a day that's ${d2} degrees hotter than the room? (The heat that leaks in is proportional to the difference in temperature.)`
          : `A perfect heat pump keeps a house warm. On a day that's ${d1} degrees colder than the house, it uses ${P1} W. How much does it use on a day that's ${d2} degrees colder than the house? (The heat that leaks out is proportional to the difference in temperature.)`,
        right: { value: ans, why: `${num(k)} times the difference means ${num(k)} times the heat to carry, and each joule of it costs ${num(k)} times the work. That makes ${num(k * k)} times ${P1} W.` },
        wrong: [
          { value: P1 * k, why: `You counted only one of the two effects. There's ${num(k)} times as much heat to carry, and each joule also costs ${num(k)} times as much work.`, mistake: "grows-evenly", work: [`${P1} × ${num(k)} = ${num(P1 * k)} W`] },
          { value: P1, why: "Even a perfect machine has to work harder when the difference grows.", mistake: "better-built", work: ["A perfect machine uses the same every day."] },
        ],
        typed: { unit: "W", hint: "There are two questions here. How much more heat has to be carried, and how much more work does each joule of it cost?" },
        solution: [`The difference is ${d2} / ${d1} = ${num(k)} times as large.`, `First, ${num(k)} times as much heat leaks ${summer ? "in" : "out"}, and all of it has to be ${summer ? "carried back out" : "replaced"}.`, `Second, the work for each joule is the difference divided by the temperature ${summer ? "of the room" : "of the house"}, so that's ${num(k)} times as large too.`, `Together that's ${num(k)} × ${num(k)} = ${num(k * k)} times as much, and ${P1} × ${num(k * k)} = ${num(ans)} W.`],
        sense: summer ? "That's why power stations are busiest on the hottest afternoons." : "That's why good insulation pays off twice with a heat pump. Less heat leaks out, and it doesn't have to work as hard.",
        proof: () => {
          const inside = 295, cost = (d: number) => { const o = summer ? oneRound(inside + d, inside) : oneRound(inside, inside - d); return (d * o.work) / (summer ? o.heatOut : o.heatIn); };
          return (P1 * cost(d2)) / cost(d1);
        },
      });
    },
  },
  {
    id: "heats-tell-temperature", name: "Heat over temperature, the same on both sides",
    spot: "A perfect engine runs between two places, and one of four numbers is missing, either one of the two heats or one of the two temperatures.",
    teach: [
      "How would you compare the lengths of two sticks if there wasn't a ruler in the whole world? You'd lay them side by side and see how many times one fits into the other. That gives you a ratio, and everybody gets the same one.",
      "A perfect engine does that with temperatures. Run it between two places, and measure the heat it takes in at one and the heat it leaves at the other. If it takes in 600 J and leaves 200 J, the first place is three times as hot as the second. Every perfect engine agrees, whether it's filled with steam or made of rubber, so nobody has to argue about which thermometer is right.",
      "As a formula, that's Q₁/Q₂ = T₁/T₂, or Q₁/T₁ = Q₂/T₂. To get from ratios to a number of degrees, you still have to agree on one number for one place. The zero, though, comes for free. It's where the engine wouldn't have to leave any heat at all, and that's where kelvins are counted from.",
    ],
    see: {
      demo: { plot: "carnotcycle" },
      guess: "The hot side is at 600 K. Leave the cold side at 400 K and divide the heat in by the heat out. Then set the cold side to 300 K. What will the ratio be now?",
      saw: "At first it's 3,458 J and 2,305 J, a ratio of 1.5, just like 600/400. With 300 K the heat out drops to 1,729 J, and the ratio is 2. The heats tell you the temperatures.",
    },
    plan: [
      "Write down the two places, each with its heat and its temperature, and mark what's missing.",
      "If you know the work and only one heat, find the other heat first with Q₁ = Q₂ + W.",
      "Set heat over temperature equal on both sides, in kelvins.",
      "Solve for the missing number.",
      "Check that the hotter place has the larger heat.",
    ],
    say: {
      ask: "How can an engine be a thermometer?",
      points: ["Run a perfect engine between two places", "Measure the heat it takes in and the heat it gives off", "The ratio of the heats is the ratio of the temperatures", "It's the same for every perfect engine, so it doesn't depend on any liquid or gas"],
      model: "I run a perfect engine between a place whose temperature I know and the unknown one, and I measure the two heats. Their ratio is the ratio of the two temperatures. It can't depend on what the engine is made of, because all perfect engines are equal. So this way of defining temperature doesn't depend on mercury or alcohol or any other substance.",
    },
    step: "Call that number the temperature",
    before: { lesson: "gases", what: "the gas law, and how temperature is related to the motion of the atoms" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const t1 = r.pick([300, 320, 350, 400, 450, 500, 600, 750, 800, 1000]), t2 = r.pick([120, 150, 180, 200, 210, 240, 250, 270, 280, 300, 320]), k = r.pick([0.5, 1.5, 2, 2.5, 3, 4, 5]), Q1 = k * t1, Q2 = k * t2, kind = r.int(0, 3);
        if (t1 / t2 < 1.12 || Math.abs(t1 / t2 - 2) < 0.1) return null;
        const place = r.pick(["a tank", "a box in the laboratory", "a sealed chamber", "an unknown place", "a tank behind a wall"]), oven = r.pick(t1 < 330 ? ["a tank of water", "a rock in the sun", "a block of iron"] : t1 < 600 ? ["a hot plate", "a hot tank", "a hot block"] : ["an oven", "a furnace", "a hot block"]);
        const f = [
          { q: `A perfect engine takes in ${num(Q1)} J of heat at ${num(t1)} K and gives off its waste heat at ${t2} K. How much heat does it give off there?`, v: Q2, unit: "J", low: true, inv: (Q1 * t1) / t2, how: `${num(Q1)} × ${num(t1)} / ${t2}`, all: Q1, part: Q1 - Q2, sol: `${num(k)} × ${t2} = ${num(Q2)} J`, ratio: [Q1, t1] },
          { q: `A perfect engine gives off ${num(Q2)} J of heat at ${t2} K. Its hot side is at ${num(t1)} K. How much heat does it take in there?`, v: Q1, unit: "J", low: false, inv: (Q2 * t2) / t1, how: `${num(Q2)} × ${t2} / ${num(t1)}`, all: Q2, part: Q1 - Q2, sol: `${num(k)} × ${num(t1)} = ${num(Q1)} J`, ratio: [Q2, t2] },
          { q: `A perfect engine takes in ${num(Q1)} J of heat at ${num(t1)} K and leaves ${num(Q2)} J in ${place}. What is the temperature there?`, v: t2, unit: "K", low: true, inv: (t1 * Q1) / Q2, how: `${num(t1)} × ${num(Q1)} / ${num(Q2)}`, all: 0, part: t1 - t2, sol: `${num(Q2)} / ${num(k)} = ${t2} K`, ratio: [Q1, t1] },
          { q: `A perfect engine takes ${num(Q1)} J of heat out of ${oven} and leaves ${num(Q2)} J at a place at ${t2} K. What is the temperature of ${oven.replace(/^an? /, "the ")}?`, v: t1, unit: "K", low: false, inv: (t2 * Q2) / Q1, how: `${t2} × ${num(Q2)} / ${num(Q1)}`, all: 0, part: 0, sol: `${num(Q1)} / ${num(k)} = ${num(t1)} K`, ratio: [Q2, t2] },
        ][kind], heat = kind < 2;
        return maybeChoice(r, {
          question: f.q,
          right: { value: f.v, why: `Heat over temperature is ${num(f.ratio[0])} / ${num(f.ratio[1])} = ${num(k)} J/K on one side, and it has to be the same on the other: ${f.sol}.` },
          wrong: [
            { value: f.inv, why: `The ratio is upside down. The ${f.low ? "colder" : "hotter"} place has to come out with the ${f.low ? "smaller" : "larger"} number.`, mistake: "upside-down", work: [`${f.how} = ${num(f.inv)} ${f.unit}`] },
            ...(f.all ? [{ value: f.all, why: "Heat doesn't pass through an engine unchanged. Part of it becomes work.", mistake: "heat-passes-through", work: ["As much out as in"] }] : []),
            ...(f.part && heat ? [{ value: f.part, why: "That's the work, the difference between the two heats.", mistake: "work-or-waste", work: [`${num(Q1)} − ${num(Q2)} = ${num(f.part)} J`] }] : []),
            ...(heat ? [] : [{ value: f.low ? (t1 * (Q1 - Q2)) / Q1 : (t2 * (Q1 - Q2)) / Q2, why: "You used the work. But temperatures go with the heats, not with their difference.", mistake: "work-or-waste", work: [`${num(Q1)} − ${num(Q2)} = ${num(Q1 - Q2)} J`, f.low ? `${num(t1)} × ${num(Q1 - Q2)} / ${num(Q1)} = ${num((t1 * (Q1 - Q2)) / Q1)} K` : `${t2} × ${num(Q1 - Q2)} / ${num(Q2)} = ${num((t2 * (Q1 - Q2)) / Q2)} K`] }, { value: k, why: "That's heat over temperature. It's the same on both sides, and now you can use it to find the temperature.", mistake: "stopped-early", work: [`${num(f.ratio[0])} / ${num(f.ratio[1])} = ${num(k)}`] }]),
          ],
          typed: { unit: f.unit, hint: "Heat over temperature is the same on both sides of a perfect engine." },
          solution: [`On the side where you know both numbers, heat over temperature is ${num(f.ratio[0])} / ${num(f.ratio[1])} = ${num(k)} J/K.`, "In a perfect engine it's the same on the other side.", `So the missing number is ${f.sol}.`],
          sense: `The ${f.low ? "colder place has the smaller" : "hotter place has the larger"} heat, as it should. The difference of ${num(Q1 - Q2)} J has become work.`,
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
            question: hot ? `A perfect engine takes ${num(Q1)} J of heat out of a hot block and does ${num(W)} J of work. It gives off the rest at ${t2} K. What is the temperature of the block?` : `A perfect engine takes in ${num(Q1)} J of heat at ${t1} K and does ${num(W)} J of work. What is the temperature of the place where it gives off the rest?`,
            right: { value: ans, why: `${num(Q1)} − ${num(W)} = ${num(Q2)} J are given off. The temperatures have the same ratio as the heats, ${num(Q1)} to ${num(Q2)}.` },
            wrong: [
              { value: hot ? (t2 * Q1) / W : (t1 * W) / Q1, why: "You put the work where the waste heat belongs. Temperatures go with the two heats.", mistake: "work-or-waste", work: [hot ? `${t2} × ${num(Q1)} / ${num(W)} = ${num((t2 * Q1) / W)} K` : `${t1} × ${num(W)} / ${num(Q1)} = ${num((t1 * W) / Q1)} K`] },
              { value: hot ? (t2 * Q2) / Q1 : (t1 * Q1) / Q2, why: hot ? "The ratio is upside down. Your hot block came out colder than the cold side." : "The ratio is upside down. Your cold side came out hotter than the hot one.", mistake: "upside-down", work: [`${known} × ${num(hot ? Q2 : Q1)} / ${num(hot ? Q1 : Q2)} = ${num(hot ? (t2 * Q2) / Q1 : (t1 * Q1) / Q2)} K`] },
              { value: hot ? (t2 * Q1) / (Q1 + W) : (t1 * (Q1 + W)) / Q1, why: "You added the work to the heat. But the work came out of that heat, so less is given off.", mistake: "in-or-out", work: [`${num(Q1)} + ${num(W)} = ${num(Q1 + W)} J`, hot ? `${t2} × ${num(Q1)} / ${num(Q1 + W)} = ${num((t2 * Q1) / (Q1 + W))} K` : `${t1} × ${num(Q1 + W)} / ${num(Q1)} = ${num((t1 * (Q1 + W)) / Q1)} K`] },
            ],
            typed: { unit: "K", hint: "First find how much heat is given off. Then use the rule that heat over temperature is the same on both sides." },
            solution: [`The heat given off is whatever didn't become work: ${num(Q1)} − ${num(W)} = ${num(Q2)} J.`, "In a perfect engine the temperatures have the same ratio as the heats.", hot ? `T₁ = ${t2} × ${num(Q1)} / ${num(Q2)} = ${t1} K.` : `T₂ = ${t1} × ${num(Q2)} / ${num(Q1)} = ${num(t2)} K.`],
            sense: `The engine turned ${num(100 * share)} percent of the heat into work, and 1 − ${num(t2)}/${t1} gives the same.`,
            proof: () => solve((t) => (hot ? shareOf(t, t2) : shareOf(t1, t)) - share, hot ? t2 + 1 : 20, hot ? 5000 : t1 - 1),
          });
        }
        if (kind === 1) {
          const a = r.pick([20, 27, 30, 50, 100, 127, 200]), t1 = a + 273, b = r.pick([-150, -120, -100, -80, -60, -40, -30, -20, -10, 5, 10]), t2 = b + 273, k = r.pick([1, 2, 3, 4, 5]), Q1 = k * t1, Q2 = k * t2;
          if (t1 - t2 < 25) return null;
          return maybeChoice(r, {
            question: `A perfect engine takes in ${num(Q1)} J of heat at ${a} °C and leaves ${num(Q2)} J at an unknown cold place. What is the temperature there, in degrees Celsius?`,
            right: { value: b, why: `${a} °C is ${t1} K. The cold place is at ${t1} × ${num(Q2)}/${num(Q1)} = ${t2} K, and that's ${num(b)} °C.` },
            wrong: [
              { value: (a * Q2) / Q1, why: "You used degrees Celsius in the ratio. The heats go with temperatures counted from absolute zero.", mistake: "celsius", work: [`${a} × ${num(Q2)} / ${num(Q1)} = ${num((a * Q2) / Q1)} °C`] },
              { value: t2, why: "That's right in kelvins, but the question asks for degrees Celsius.", mistake: "stopped-early", work: [`${t1} × ${num(Q2)} / ${num(Q1)} = ${t2} K`] },
              { value: (t1 * Q1) / Q2 - 273, why: "The ratio is upside down. Your cold place came out hotter than the hot one.", mistake: "upside-down", work: [`${t1} × ${num(Q1)} / ${num(Q2)} = ${n4((t1 * Q1) / Q2)} K`, `${n4((t1 * Q1) / Q2)} − 273 = ${n4(r4((t1 * Q1) / Q2) - 273)} °C`] },
            ],
            typed: { unit: "°C", hint: "Change to kelvins, use the ratio of the heats, and change back." },
            solution: [`Change to kelvins first: ${a} + 273 = ${t1} K.`, `The temperatures have the same ratio as the heats: T₂ = ${t1} × ${num(Q2)} / ${num(Q1)} = ${t2} K.`, `Back to Celsius: ${t2} − 273 = ${num(b)} °C.`],
            sense: `It's colder than ${a} °C, as it should be, because less heat came out than went in.`,
            proof: () => solve((t) => { const o = oneRound(t1, t + 273); return o.heatOut / o.heatIn - Q2 / Q1; }, -250, a - 1),
          });
        }
        const p1 = r.pick([80, 90, 100, 110, 120]), factor = r.pick([1.25, 1.5, 1.6, 2.5, 3, 4, 0.8, 0.75, 0.6, 0.5, 0.4, 0.3]), p2 = p1 * factor, Q = r.pick([600, 900, 1200, 2400, 3000]), hotter = factor > 1, ans = hotter ? Q / factor : Q * factor;
        const [warm, cool] = hotter ? [factor < 1.3 ? "a pot of boiling water" : factor < 2 ? "a bread oven" : factor < 2.8 ? "a pizza oven" : "a furnace", "a room"] : ["a room", r.pick(["a tank of cold gas", "a very cold chamber"])];
        return maybeChoice(r, {
          question: `A closed flask of thin gas shows a pressure of ${p1} kPa in a room and ${num(p2)} kPa in ${hotter ? warm : cool}. A perfect engine takes ${num(Q)} J of heat out of ${hotter ? warm.replace(/^a /, "the ") : "the room"} and gives off its waste heat ${hotter ? "in the room" : `in ${cool.replace(/^a /, "the ")}`}. How much waste heat is that?`,
          right: { value: ans, why: `The pressure in the flask is proportional to the temperature, and so are the heats. So the waste is ${num(Q)} × ${num(hotter ? p1 : p2)}/${num(hotter ? p2 : p1)} = ${num(ans)} J.` },
          wrong: [
            { value: Q - ans, why: "That's the work. The question asks for the waste heat.", mistake: "work-or-waste", work: [`${num(Q)} − ${num(ans)} = ${num(Q - ans)} J`] },
            { value: hotter ? Q * factor : Q / factor, why: "The ratio is upside down, so more heat would come out than went in.", mistake: "upside-down", work: [`${num(Q)} × ${num(hotter ? p2 : p1)} / ${num(hotter ? p1 : p2)} = ${num(hotter ? Q * factor : Q / factor)} J`] },
            { value: Q, why: "Heat doesn't pass through an engine unchanged. Part of it becomes work.", mistake: "heat-passes-through", work: ["As much out as in"] },
          ],
          typed: { unit: "J", hint: "What does the pressure in a closed flask of thin gas tell you about the temperature?" },
          solution: ["In a closed flask the pressure of a thin gas is proportional to the temperature, so the pressures give you the ratio of the temperatures.", `Cold to hot, that's ${num(hotter ? p1 : p2)}/${num(hotter ? p2 : p1)}.`, "The heats of a perfect engine have that same ratio, because the gas and the engine agree on temperature.", `Waste heat: ${num(Q)} × ${num(hotter ? p1 : p2)} / ${num(hotter ? p2 : p1)} = ${num(ans)} J.`],
          sense: "You never needed to know a temperature in degrees. The ratio was enough.",
          proof: () => { const t = 300, o = hotter ? oneRound(t * factor, t) : oneRound(t, t * factor); return (Q * o.heatOut) / o.heatIn; },
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const h = r.pick([600, 700, 750, 800, 900, 1000]), c = r.pick([200, 240, 270, 300, 350, 400]), k = r.pick([1, 1, 1.5, 2, 3]), step = r4((h - c) / (1 + k)), m = c + step;
        if (h - c < 250) return null;
        const same = k === 1;
        return maybeChoice(r, {
          question: `Two perfect engines run in a row. The first works from ${num(h)} K down to a middle place, and the second picks up exactly its waste heat and works from there down to ${c} K. ${same ? "Both give the same work." : `The first gives ${num(k)} times as much work as the second.`} What is the temperature in the middle?`,
          right: { value: m, why: `The heats are proportional to the temperatures, so the work goes with the step in temperature. ${same ? "Equal work means equal steps." : `The first step must be ${num(k)} times the second.`}` },
          wrong: [
            { value: Math.sqrt(h * c), why: "At that temperature both engines would turn the same share into work. But the second one gets less heat, so its work would be smaller.", mistake: "wrong-base", work: [`√(${num(h)} × ${c}) = ${num(Math.sqrt(h * c))} K`] },
            { value: same ? h - c : (h + c) / 2, why: same ? "That's the whole step. Add only half of it to the cold temperature." : "That would make both engines give equal work.", mistake: "stopped-early", work: [same ? `${num(h)} − ${c} = ${num(h - c)} K` : `(${num(h)} + ${c}) / 2 = ${num((h + c) / 2)} K`] },
            ...(same ? [] : [{ value: h - step, why: `You gave the bigger step to the second engine. But the first one does ${num(k)} times the work, so it needs the bigger step.`, mistake: "other-end", work: [`${c} + ${n4(h - c - step)} = ${n4(h - step)} K`] }]),
            { value: step, why: "That's the step of the second engine. Add it to the temperature of the cold side.", mistake: "stopped-early", work: [`${num(h - c)} / ${num(1 + k)} = ${n4(step)} K`] },
          ],
          typed: { unit: "K", hint: "Let heat over temperature be 1 J/K everywhere. How big are the three heats, and how much work does each engine do?" },
          solution: ["The second engine picks up what the first gives off, so heat over temperature is the same at all three places. Let's call it 1 J/K.", `Then the heats are ${num(h)} J at the top, T J in the middle and ${c} J at the bottom.`, `The first engine does ${num(h)} − T joules of work, and the second T − ${c}.`, same ? `They're equal, so T is halfway between: (${num(h)} + ${c}) / 2 = ${n4(m)} K.` : `The first is ${num(k)} times the second, so we cut the step of ${num(h - c)} into ${num(1 + k)} parts, ${num(k)} for the first engine and 1 for the second.`, ...(same ? [] : [`T = ${c} + ${num(h - c)} / ${num(1 + k)} = ${n4(m)} K.`])],
          sense: `Together they do what one engine from ${num(h)} K to ${c} K would do. The stop in the middle doesn't gain or lose anything.`,
          proof: () => solve((t) => { const a = oneRound(h, t), b = oneRound(t, c); return a.work - (k * b.work * a.heatOut) / b.heatIn; }, c + 1, h - 1),
        });
      }
      if (kind === 1) {
        const [h, c, m] = r.pick([[900, 400, 600], [800, 200, 400], [1000, 250, 500], [900, 225, 450], [960, 240, 480], [640, 250, 400], [1000, 360, 600], [810, 250, 450], [1210, 250, 550], [980, 320, 560], [720, 320, 480], [845, 245, 455]] as const);
        return maybeChoice(r, {
          question: `Two perfect engines run in a row. The first works from ${num(h)} K down to a middle place, and the second picks up its waste heat and works from there down to ${c} K. Both turn the same share of their own heat into work. What is the temperature in the middle?`,
          right: { value: m, why: `Equal shares mean equal ratios: ${num(h)}/${m} = ${m}/${c}. So T × T = ${num(h)} × ${c}, and T = ${m} K.` },
          wrong: [
            { value: (h + c) / 2, why: "Halfway in degrees, the two engines do equal work. But the second one gets less heat, so its share would be larger.", mistake: "grows-evenly", work: [`(${num(h)} + ${c}) / 2 = ${num((h + c) / 2)} K`] },
            { value: h - c, why: "That's the whole step in temperature. The question asks where to split it.", mistake: "stopped-early", work: [`${num(h)} − ${c} = ${num(h - c)} K`] },
            { value: h * c, why: "That's T × T. You still have to take the square root.", mistake: "stopped-early", work: [`${num(h)} × ${c} = ${num(h * c)}`] },
            { value: (c * c) / m, why: "The ratio is upside down. Your middle came out colder than the cold side.", mistake: "upside-down", work: [`${c} × ${c} / ${m} = ${num((c * c) / m)} K`] },
          ],
          typed: { unit: "K", hint: "The share is 1 − cold/hot. When are the shares of the two engines equal?" },
          solution: [`The first engine turns the share 1 − T/${num(h)} into work, and the second the share 1 − ${c}/T.`, `Those are equal when T/${num(h)} = ${c}/T.`, `Multiply: T × T = ${num(h)} × ${c} = ${num(h * c)}.`, `The square root gives T = ${m} K.`],
          sense: `The ratio of ${num(h)} to ${m} is the same as the ratio of ${m} to ${c}. With temperatures, ratios are what counts.`,
          proof: () => solve((t) => shareOf(h, t) - shareOf(t, c), c + 1, h - 1),
        });
      }
        const n = r.pick([100, 50, 200, 300, 1000]), [name, t] = r.pick([["boiling water", 373], ["a warm hand", 307], ["the air on a summer day", 303], ["melting lead", 601], ["the surface of Venus", 737], ["boiling nitrogen", 77], ["the surface of Mars at night", 190], ["a pizza oven", 700]] as const), ans = (n * t) / 273;
        return maybeChoice(r, {
          question: `The people on a faraway island also measure temperature with perfect engines, so their scale has the same zero as the kelvin scale. But they've given melting ice (273 K) the number ${num(n)}. What number do they give to ${name}, which we say is at ${t} K?`,
          right: { value: ans, why: `An engine only gives ratios, and the ratio ${t}/273 is the same for them: ${num(n)} × ${t}/273 = ${num(ans)}.` },
          wrong: [
            { value: n + t - 273, why: "You used the difference in kelvins. But their degrees are a different size. What both scales share are the ratios.", mistake: "grows-evenly", work: [`${num(n)} ${t > 273 ? "+" : "−"} ${num(Math.abs(t - 273))} = ${num(n + t - 273)}`] },
            { value: (n * 273) / t, why: "The ratio is upside down. What's hotter for us has to be hotter for them too.", mistake: "upside-down", work: [`${num(n)} × 273 / ${t} = ${num((n * 273) / t)}`] },
            { value: t, why: "That's our number. They gave the ice a different one, so every other number changes with it.", mistake: "stopped-early", work: [`${t}, same as ours`] },
          ].filter((w) => w.value > 0),
          typed: { unit: "of their degrees", hint: "A perfect engine between the two places gives everybody the same ratio of heats." },
          solution: [`Run a perfect engine between ${name} and melting ice. The ratio of the two heats is ${t}/273 = ${num(t / 273)} for everybody.`, "Both scales are made so that temperatures have the same ratio as the heats.", `So their number is ${num(n)} × ${t} / 273 = ${num(ans)}.`],
          sense: `${t > 273 ? "It's hotter than ice, so the number is more than" : "It's colder than ice, so the number is less than"} ${num(n)}. We're free to choose the number for the ice, but not the ratio.`,
          proof: () => solve((x) => { const o = oneRound(Math.max(t, 273), Math.min(t, 273)); return (t > 273 ? x / n : n / x) - o.heatIn / o.heatOut; }, 1, 1e5),
        });
    },
  },
  {
    id: "belongs-to-the-state", name: "Entropy depends only on the state, so find a gentle path",
    spot: "Something melts, expands, warms up or rushes into an empty box, and you want its change in entropy. Or two ways between the same states are compared.",
    teach: [
      "You climb a hill by the steep path, and a friend takes the long road. You've taken different numbers of steps, but you end up at the same height. The steps depend on the path, and the height depends only on the place. Here, heat and work are like the steps, and energy and entropy are like the height.",
      "That gives you a lot of freedom. If you want to know how much higher the top is, you don't have to use the way you actually came. You can take any path where you're able to do the sum. For entropy that means a gentle path, one that could be turned around at every moment. Along that path, add up heat over temperature.",
      "If the temperature stays the same, it's one division. 1 kg of ice takes 334,000 J at 273 K, and 334,000/273 is about 1,220 J/K. When a gas doubles its volume at a constant temperature, heat over temperature comes to N k ln 2, or 5.76 J/K for one mole. And if it rushed into an empty box instead, with no heat at all, it's standing on the same hilltop. So its entropy has grown by the same 5.76 J/K.",
      "If the temperature changes along the way, every bit of heat has its own temperature. The shares ΔT/T then add up to the logarithm of the ratio of the temperatures.",
    ],
    see: {
      demo: { plot: "carnotcycle" },
      guess: "In the first stroke the gas takes in all its heat at 600 K while its volume doubles. Divide the heat in by 600 K. Then stretch the stroke to 3 times the volume. Will the entropy grow 1.5 times as much, because 3 is 1.5 times 2?",
      saw: "For the doubling, 3,458/600 is 5.76 J/K, which is 8.31 × ln 2. For three times the volume, 5,480/600 is 9.13 J/K, or 8.31 × ln 3. That's a little more than 1.5 times as much, because the entropy goes with the logarithm. The cold side doesn't matter for this number at all.",
    },
    plan: [
      "Write down the first state and the last one, with the temperature, the volume, and whether it's solid or liquid.",
      "Forget how it really happened, and choose a gentle path between the two.",
      "At a constant temperature, divide the heat by the temperature. For a gas that gives N k ln(V₂/V₁).",
      "When it warms up, multiply the heat for one degree by ln(T₂/T₁). For the simple gas in a closed box, the heat for one degree is 3/2 N k.",
      "Add up the parts, for each body separately.",
    ],
    say: {
      ask: "A gas rushes into an empty box and takes in no heat. How can its entropy have grown?",
      points: ["Entropy depends on the state, not on the path", "The rule ΔQ/T only holds for gentle steps, and a rush isn't gentle", "A gentle path to the same end lets the gas expand slowly while it takes in heat", "On that path you can do the sum, and it's more than zero"],
      model: "Entropy tells you something about the state the gas is in now, not about how it got there. In the rush no heat came in, but you can only count heat over temperature on a gentle path. So I think of another way to the same end. I let the gas expand slowly and push a piston, while heat flowing in keeps it warm. Dividing that heat by the temperature gives the growth in entropy. The gas that rushed ends up in the same state, so it has the same entropy.",
    },
    step: "Find a gentle path",
    before: { lesson: "gases", what: "the gas law, and what happens when a gas expands or is squeezed" },
    make: (r, level): Made | null => {
      const moles = (n: number) => (n === 1 ? "one mole" : n === 0.5 ? "half a mole" : `${num(n)} moles`);
      if (level === 1) {
        if (r.chance(0.5)) {
          const [thing, does, end, T, L, ms] = r.pick([["ice", "melts", "water", 273, 334000, [0.1, 0.2, 0.5, 1, 2, 5]], ["water", "boils away", "steam", 373, 2260000, [0.1, 0.2, 0.5, 1, 2]], ["lead", "melts", "liquid lead", 601, 23000, [0.5, 1, 2, 5, 10]], ["tin", "melts", "liquid tin", 505, 59000, [0.1, 0.2, 0.5, 1, 2]], ["gold", "melts", "liquid gold", 1337, 63700, [0.1, 0.2, 0.5, 1]], ["aluminum", "melts", "liquid aluminum", 933, 397000, [0.5, 1, 2, 5, 20]], ["liquid nitrogen", "boils away", "gas", 77, 199000, [0.2, 0.5, 1, 2, 5]], ["alcohol", "boils away", "vapor", 351, 846000, [0.1, 0.2, 0.5, 1]], ["iron", "melts", "liquid iron", 1811, 247000, [1, 2, 5, 10, 50]]] as const);
          const m = r.pick(ms), Q = m * L, S = Q / T, all = num(Q).includes("×") ? `(${num(Q)})` : num(Q);
          return maybeChoice(r, {
            question: `${num(m)} kg of ${thing} ${does} at a constant ${num(T)} K. Each kilogram takes ${num(L)} J of heat. By how much does the entropy of the ${thing} grow?`,
            right: { value: S, why: `All the heat, ${num(Q)} J, goes in at ${num(T)} K, so divide the heat by that temperature.` },
            wrong: [
              { value: Q, why: "That's the heat. To get the entropy, divide it by the temperature at which it goes in.", mistake: "heat-for-entropy", work: [`${num(m)} × ${num(L)} = ${num(Q)}`] },
              ...(m === 1 ? [] : [{ value: L / T, why: `That's for one kilogram, but here you have ${num(m)} kg.`, mistake: "one-side-only", work: [`${num(L)} / ${num(T)} = ${num(L / T)}`] }]),
              { value: Q / (T - 273), why: "You divided by degrees Celsius. Heat over temperature needs kelvins.", mistake: "celsius", work: [`${num(Q)} / ${num(T - 273)} = ${num(Q / (T - 273))}`] },
              { value: T / Q, why: "The fraction is upside down. More heat has to bring more entropy, so the heat goes on top.", mistake: "upside-down", work: [`${num(T)} / ${all} = ${num(T / Q)}`] },
            ].filter((w) => Number.isFinite(w.value) && w.value > 0),
            typed: { unit: "J/K", hint: "The temperature stays the same the whole time, so you can divide all the heat by it at once." },
            solution: [`The heat is ${num(m)} × ${num(L)} = ${num(Q)} J.`, `The temperature stays at ${num(T)} K until the last bit is ${end}, so every joule goes in at the same temperature.`, `ΔS = ${num(Q)} / ${num(T)} = ${num(S)} J/K.`],
            sense: T < 300 ? "The heat goes in at a low temperature, so it brings a lot of entropy." : `The atoms in ${end} are less orderly than before, and that fits with more entropy.`,
            proof: () => { let S2 = 0; for (let i = 0; i < 1000; i++) S2 += ((m / 1000) * L) / T; return S2; },
          });
        }
        const n = r.pick([0.5, 1, 2, 3, 4, 5]), k = r.pick([2, 3, 4, 5, 10, 1.5]), V = n * r.pick([1, 2, 4, 5, 10, 20]), T = r.pick([280, 300, 350, 400]), ln = round(Math.log(k)), S = round(n * R * ln), gas = r.pick(["helium", "neon", "air", "nitrogen", "argon"]);
        return {
          question: `${capital(moles(n))} of ${gas} slowly ${n > 1 ? "expand" : "expands"} from ${num(V)} to ${num(V * k)} liters at a constant ${T} K. By how much does the entropy of the gas grow? (N k is ${num(n * R)} J/K, and ln ${num(k)} is ${num(ln)}.)`,
          right: { value: S, why: `The heat taken in is N k T ln ${num(k)}. Divided by T, that's ${num(n * R)} × ${num(ln)}, about ${num(S)} J/K.` },
          wrong: [
            { value: n * R * k, why: `You multiplied by the ratio of the volumes. But as the gas expands, each extra liter counts for less, and the shares add up to the logarithm.`, mistake: "grows-evenly", work: [`${num(n * R)} × ${num(k)} = ${num(n * R * k)}`] },
            { value: n * R * T * ln, why: "That's the heat the gas takes in. Divide it by the temperature.", mistake: "heat-for-entropy", work: [`${num(n * R)} × ${T} × ${num(ln)} = ${num(n * R * T * ln)}`] },
            { value: n * R * (k - 1), why: "You compared the whole growth with the first volume. But the volume grows along the way, and each small step is a share of the volume at that moment.", mistake: "grows-evenly", work: [`${num(n * R)} × ${num(k - 1)} = ${num(n * R * (k - 1))}`] },
          ],
          typed: { unit: "J/K", hint: "The heat at a constant temperature is N k T ln(V₂/V₁). What's left when you divide by T?" },
          solution: ["At a constant temperature the energy of the gas stays the same, so all the heat goes into the work of expanding, N k T ln(V₂/V₁).", "The entropy is this heat divided by T, so T cancels.", `ΔS = ${num(n * R)} × ln ${num(k)} = ${num(n * R)} × ${num(ln)} = ${num(S)} J/K.`],
          sense: "The temperature doesn't matter. Only the ratio of the volumes counts, not the number of liters.",
          proof: () => { let v = V, s = 0; const d = (V * (k - 1)) / 4000; for (let i = 0; i < 4000; i++) { const P = (n * R * T) / (v + d / 2); s += (P * d) / T; v += d; } return s; },
        };
      }
      if (level === 2) {
        const kind = r.int(0, 3);
        if (kind === 0) {
          const n = r.pick([0.5, 1, 2, 3, 4]), k = r.pick([2, 3, 4, 5, 8, 10, 1.5, 2.5]), a = r.pick([1, 2, 5, 10, 20].filter((x) => x >= n)), empty = a * (k - 1), T = r.pick([290, 300, 320]), ln = round(Math.log(k)), S = round(n * R * ln), gas = r.pick(["helium", "neon", "argon", "air", "nitrogen"]);
          return maybeChoice(r, {
            question: `${capital(moles(n))} of ${gas} ${n > 1 ? "are" : "is"} in a flask of ${num(a)} ${a === 1 ? "liter" : "liters"} at ${T} K. Somebody opens a tap, and the gas rushes into an empty flask of ${num(empty)} ${empty === 1 ? "liter" : "liters"}. No heat goes in or out, and no work is done. By how much does its entropy grow? (N k is ${num(n * R)} J/K.)`,
            right: { value: S, why: `The gas now fills ${num(a + empty)} liters, ${num(k)} times the volume, at the same temperature. A gentle path to this state gives ${num(n * R)} × ln ${num(k)}, about ${num(S)} J/K.` },
            wrong: [
              { value: 0, why: "It's true that no heat came in. But heat over temperature only gives the entropy for gentle steps, and this was a rush.", mistake: "no-heat-no-change", work: ["ΔQ = 0, so ΔS = 0"] },
              { value: n * R * k, why: "You multiplied by the ratio of the volumes. But the shares of the growing volume add up to its logarithm.", mistake: "grows-evenly", work: [`${num(n * R)} × ${num(k)} = ${num(n * R * k)}`] },
              ...(k === 2 ? [] : [{ value: n * R * Math.log(k - 1), why: "You used the ratio of the two flasks. At the end the gas fills both of them, so the total volume counts.", mistake: "one-side-only", work: [`${num(n * R)} × ln ${num(k - 1)} = ${num(n * R * Math.log(k - 1))}`] }]),
              { value: n * R * T * ln, why: "That's the heat the gas would have taken in on the gentle path. Divide it by the temperature.", mistake: "heat-for-entropy", work: [`${num(n * R)} × ${T} × ${num(ln)} = ${num(n * R * T * ln)}`] },
            ].filter((w) => w.value >= 0),
            typed: { unit: "J/K", hint: "The entropy depends only on the first and last states. What gentle path leads from one to the other?" },
            solution: ["No heat and no work means the energy of the gas stays the same, and for a thin gas that means the temperature does too.", `So only the volume has changed, from ${num(a)} to ${num(a + empty)} liters, ${num(k)} times as much.`, "Now find a gentle path to the same end. Let the gas push a piston slowly while heat keeps it at the same temperature.", `On that path ΔS = N k ln ${num(k)} = ${num(n * R)} × ${num(ln)} = ${num(S)} J/K.`, "Entropy depends only on the state, so the gas that rushed has gained just as much."],
            sense: `At ${T} K, that means you missed out on ${num(n * R * T * ln)} J of work.`,
            proof: () => { let v = a, s = 0; const d = empty / 4000; for (let i = 0; i < 4000; i++) { s += ((n * R * T) / (v + d / 2)) * (d / T); v += d; } return s; },
          });
        }
        if (kind === 1) {
          const T = r.pick([200, 250, 280, 300, 320, 350, 400]), S = r.pick([2, 3, 4, 5, 6, 8, 12, 15]), Q = S * T, Q2 = Q * r.pick([1.2, 1.5, 0.7, 0.8]), who = r.pick(PEOPLE), rush = r.chance(0.5);
          return maybeChoice(r, {
            question: rush
              ? `${who} lets a gas expand slowly at a constant ${T} K. It takes in ${num(Q)} J of heat and ends up in state B. Then the same gas is brought back to the start, and this time it rushes into an empty space and ends up in the same state B, with no heat going in. By how much does its entropy grow in the rush?`
              : `A gas expands slowly at a constant ${T} K and takes in ${num(Q)} J of heat, going from state A to state B. ${who} finds another gentle path from A to B, where the gas takes in ${num(Q2)} J at various temperatures. By how much does the entropy of the gas grow on the second path?`,
            right: { value: S, why: `On the first path all the heat goes in at ${T} K, so the entropy grows by ${num(Q)}/${T} = ${S} J/K. Both paths end in the same state, so it's the same for both.` },
            wrong: [
              rush ? { value: 0, why: "You can only count ΔQ/T on a gentle path, and the rush wasn't gentle. The first path is, and it leads to the same state.", mistake: "no-heat-no-change", work: ["No heat, no entropy: 0"] }
                : { value: Q2 / T, why: `You divided the second heat by the temperature of the first path. On the second path, the heat went in at other temperatures.`, mistake: "wrong-base", work: [`${num(Q2)} / ${T} = ${num(Q2 / T)}`] },
              { value: Q, why: "That's an amount of heat. Divide it by the temperature at which it goes in.", mistake: "heat-for-entropy", work: [`${num(Q)} J in, so ${num(Q)}`] },
              { value: T / Q, why: "The fraction is upside down. Entropy is heat divided by temperature.", mistake: "upside-down", work: [`${T} / ${num(Q)} = ${num(T / Q)}`] },
            ],
            typed: { unit: "J/K", hint: "What depends only on the state, and what depends on the path? On which path can you do the sum?" },
            solution: ["Entropy depends only on the state. Both paths start in the same state and end in the same one, so the change is the same.", `Use the path where you can do the sum. There, all the heat goes in at ${T} K.`, `ΔS = ${num(Q)} / ${T} = ${S} J/K, on ${rush ? "the slow path and in the rush" : "the first path and on the second"}.`],
            sense: rush ? "In the rush nothing else lost any entropy, so all of this is brand new." : "The heats are different because heat depends on the path, so the gas must have done different amounts of work.",
            // Another way: turn the heat into a ratio of volumes, and count the entropy in small steps of volume.
            proof: () => { const grow = Math.exp(Q / T / R); return area((v) => R / v, 1, grow, 4000); },
          });
        }
        if (kind === 2) {
          const n = r.pick([0.5, 1, 2, 3, 4]), T1 = r.pick([200, 250, 280, 300, 400]), k = r.pick([1.2, 1.25, 1.5, 1.6, 2, 2.5, 3, 4]), T2 = T1 * k, C = 1.5 * n * R, ln = round(Math.log(k)), S = round(C * ln);
          return maybeChoice(r, {
            question: `${capital(moles(n))} of helium in a closed bottle ${n > 1 ? "are" : "is"} gently warmed from ${T1} K to ${num(T2)} K. The energy inside is 3/2 N k T, so each degree takes ${num(C)} J. By how much does the entropy of the helium grow?`,
            right: { value: S, why: `Each bit of heat is ${num(C)} × ΔT, and divided by T that's ${num(C)} × ΔT/T. The shares add up to ln(${num(T2)}/${T1}) = ${num(ln)}.` },
            wrong: [
              { value: C * (T2 - T1), why: "That's all the heat. To get the entropy, divide each bit of it by the temperature at that moment.", mistake: "heat-for-entropy", work: [`${num(C)} × ${num(T2 - T1)} = ${num(C * (T2 - T1))}`] },
              { value: (C * (T2 - T1)) / T1, why: "You divided all the heat by the temperature at the start. But the gas gets hotter, so the later joules bring less entropy.", mistake: "grows-evenly", work: [`${num(C)} × ${num(T2 - T1)} / ${T1} = ${num((C * (T2 - T1)) / T1)}`] },
              { value: (C * (T2 - T1)) / T2, why: "You divided all the heat by the temperature at the end. But the first joules went in at a lower temperature and brought more.", mistake: "grows-evenly", work: [`${num(C)} × ${num(T2 - T1)} / ${num(T2)} = ${num((C * (T2 - T1)) / T2)}`] },
              { value: C * k, why: "You multiplied by the ratio of the temperatures. But the shares ΔT/T add up to its logarithm.", mistake: "grows-evenly", work: [`${num(C)} × ${num(k)} = ${num(C * k)}`] },
            ],
            typed: { unit: "J/K", hint: "Every bit of heat goes in at a different temperature. What do all the shares ΔT/T add up to?" },
            solution: ["The bottle is closed, so no work is done and all the heat stays inside.", `For a small step ΔT the heat is ${num(C)} × ΔT, and the entropy grows by ${num(C)} × ΔT/T.`, `The shares ΔT/T from ${T1} to ${num(T2)} add up to ln(${num(T2)}/${T1}) = ln ${num(k)} = ${num(ln)}.`, `ΔS = ${num(C)} × ${num(ln)} = ${num(S)} J/K.`],
            sense: `That's between ${num((C * (T2 - T1)) / T2)}, as if all the heat had gone in at the end, and ${num((C * (T2 - T1)) / T1)}, as if it had all gone in at the start.`,
            proof: () => soak(C, T1, T2),
          });
        }
        const m = r.pick([0.25, 0.5, 1, 1.5, 2, 5]), a = r.pick([5, 10, 15, 20]), b = r.pick([40, 50, 60, 80, 90, 100]), T1 = a + 273, T2 = b + 273, ln = round(Math.log(T2 / T1)), S = round(m * WATER * ln), Q = m * WATER * (b - a);
        return maybeChoice(r, {
          question: `${num(m)} kg of water is warmed from ${a} °C to ${b} °C. Each kilogram takes 4,200 J per degree. By how much does the entropy of the water grow?`,
          right: { value: S, why: `The bits of heat, each divided by its own temperature, add up to ${num(m * WATER)} × ln(${T2}/${T1}), about ${num(S)} J/K.` },
          wrong: [
            { value: m * WATER * Math.log(b / a), why: "You used the ratio of degrees Celsius. In kelvins the temperature grows by a much smaller factor.", mistake: "celsius", work: [`${num(m * WATER)} × ln(${b}/${a}) = ${num(m * WATER * Math.log(b / a))}`] },
            { value: Q, why: "That's all the heat. To get the entropy, divide each bit of it by the temperature at that moment.", mistake: "heat-for-entropy", work: [`${num(m * WATER)} × ${b - a} = ${num(Q)}`] },
            { value: Q / T1, why: "You divided all the heat by the temperature at the start. But the later joules go in at a higher temperature and bring less.", mistake: "grows-evenly", work: [`${num(Q)} / ${T1} = ${num(Q / T1)}`] },
          ],
          typed: { unit: "J/K", hint: "Change to kelvins first. Then add up ΔT/T from start to end, which gives you a logarithm." },
          solution: [`Change to kelvins first: from ${T1} K to ${T2} K.`, `A small step ΔT takes ${num(m)} × 4,200 × ΔT = ${num(m * WATER)} × ΔT, and the entropy grows by ${num(m * WATER)} × ΔT/T.`, `The shares ΔT/T add up to ln(${T2}/${T1}) = ${num(ln)}.`, `ΔS = ${num(m * WATER)} × ${num(ln)} = ${num(S)} J/K.`],
          sense: `If all ${num(Q)} J had gone in at the average of ${num((T1 + T2) / 2)} K, it would be ${num(Q / ((T1 + T2) / 2))} J/K, which is nearly the same.`,
          proof: () => soak(m * WATER, T1, T2),
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const n = r.pick([1, 2, 3, 4]), kv = r.pick([1.5, 2, 3, 4, 0.5, 5]), T1 = r.pick([200, 250, 300, 400]), kt = r.pick([0.5, 0.75, 0.8, 1.5, 2, 3]), T2 = T1 * kt, V1 = n * r.pick([2, 4, 5, 10, 20]), a = r4(n * R * Math.log(kv)), b = r4(1.5 * n * R * Math.log(kt)), S = a + b;
        if (S < 3) return null;
        const part = (x: number) => (x < 0 ? `(${n4(x)})` : n4(x));
        return maybeChoice(r, {
          question: `${capital(moles(n))} of helium ${n > 1 ? "go" : "goes"} from ${V1} liters at ${T1} K to ${num(V1 * kv)} liters at ${num(T2)} K, in some rough way that nobody watched. By how much does the entropy of the gas grow? (N k is ${num(n * R)} J/K, and S = N k (ln V + 3/2 ln T) + constant.)`,
          right: { value: S, why: `The change in volume gives ${num(n * R)} × ln ${num(kv)}, about ${n4(a)} J/K, and the change in temperature gives ${num(1.5 * n * R)} × ln ${num(kt)}, about ${n4(b)} J/K.` },
          wrong: [
            { value: a, why: "That's the part from the change in volume. The temperature changed too.", mistake: "one-side-only", work: [`${num(n * R)} × ln ${num(kv)} = ${n4(a)}`] },
            { value: b, why: "That's the part from the change in temperature. The volume changed too.", mistake: "one-side-only", work: [`${num(1.5 * n * R)} × ln ${num(kt)} = ${n4(b)}`] },
            { value: a - b, why: `You subtracted the second part. But ${kt > 1 ? "a hotter gas has more entropy, so you add it" : "the gas got colder, so its logarithm is already negative"}.`, mistake: "in-or-out", work: [`${n4(a)} − ${part(b)} = ${n4(a - b)}`] },
            { value: a + b / 1.5, why: "You gave the temperature the same weight as the volume. But each degree takes 3/2 N k of heat, so the 3/2 belongs in front of ln T.", mistake: "stopped-early", work: [`${num(n * R)} × (ln ${num(kv)} + ln ${num(kt)}) = ${num(a + b / 1.5)}`] },
          ].filter((w) => w.value > 0.1),
          typed: { unit: "J/K", hint: "Take two gentle steps. First change the volume at a constant temperature, then change the temperature in a closed box." },
          solution: ["How it happened doesn't matter, because only the two states count. So let's choose two gentle steps.", `First let the volume change at a constant ${T1} K: ${num(n * R)} × ln ${num(kv)} = ${n4(a)} J/K.`, `Then ${kt > 1 ? "warm" : "cool"} it in a closed box: 3/2 × ${num(n * R)} × ln ${num(kt)} = ${n4(b)} J/K.`, `Together: ${n4(a)} ${b < 0 ? "−" : "+"} ${n4(Math.abs(b))} = ${num(S)} J/K.`],
          sense: b < 0 ? "Cooling took away some entropy, but the larger volume gave more." : a < 0 ? "The smaller volume took away some entropy, but the warming gave more." : "A larger volume and a higher temperature both add entropy.",
          // Another way: the other order of the steps, first the temperature, then the room, each in small steps.
          proof: () => area((T) => (1.5 * n * R) / T, T1, T2) + area((v) => (n * R) / v, V1, V1 * kv),
        });
      }
      if (kind === 1) {
        const [ga, gb] = r.pick([["helium", "argon"], ["nitrogen", "oxygen"], ["neon", "helium"], ["argon", "nitrogen"]] as const), n1 = r.pick([1, 2, 3, 4]), n2 = r.pick([1, 2, 3, 4]), v = r.pick([5, 10, 12, 20]), V1 = n1 * v, V2 = n2 * v, V = V1 + V2, s1 = r4(n1 * R * Math.log(V / V1)), s2 = r4(n2 * R * Math.log(V / V2)), S = s1 + s2, times1 = round(V / V1), times2 = round(V / V2);
        return maybeChoice(r, {
          question: `A box has a thin wall inside. On the left are ${V1} liters with ${moles(n1)} of ${ga}, and on the right ${V2} liters with ${moles(n2)} of ${gb}, both at the same temperature. The wall gets pulled out, and the gases mix. No heat goes in or out. By how much does the total entropy grow? (N k is 8.31 J/K for each mole.)`,
          right: { value: S, why: `Each gas now fills all ${V} liters. The ${ga} gains ${n4(s1)} J/K and the ${gb} ${n4(s2)} J/K.` },
          wrong: [
            { value: 0, why: "It's true that no heat came in. But each gas has spread into a larger volume, and it never goes back by itself.", mistake: "no-heat-no-change", work: ["ΔQ = 0, so ΔS = 0"] },
            { value: s1, why: `That's only the ${ga}. The ${gb} has a larger volume now too.`, mistake: "one-side-only", work: [`${num(n1 * R)} × ln(${V}/${V1}) = ${n4(s1)}`] },
            { value: s2, why: `That's only the ${gb}. The ${ga} has a larger volume now too.`, mistake: "one-side-only", work: [`${num(n2 * R)} × ln(${V}/${V2}) = ${n4(s2)}`] },
            { value: n1 * R * times1 + n2 * R * times2, why: "You used the ratios of the volumes. But the shares of a growing volume add up to its logarithm.", mistake: "grows-evenly", work: [`${num(n1 * R)} × ${num(times1)} + ${num(n2 * R)} × ${num(times2)} = ${num(n1 * R * times1 + n2 * R * times2)}`] },
          ],
          typed: { unit: "J/K", hint: "Look at each gas separately. How much volume did it have, and how much does it have now?" },
          solution: ["The atoms of thin gases hardly notice each other, so we can look at each gas separately. It has spread from its own part into the whole box.", `The ${ga}: from ${V1} to ${V} liters, ${num(n1 * R)} × ln(${V}/${V1}) = ${n4(s1)} J/K.`, `The ${gb}: from ${V2} to ${V} liters, ${num(n2 * R)} × ln(${V}/${V2}) = ${n4(s2)} J/K.`, `Together ${n4(s1)} + ${n4(s2)} = ${num(S)} J/K.`],
          sense: "Neither gas took in any heat, and nothing outside has changed. So all of this entropy is brand new, and that's why gases never unmix by themselves.",
          proof: () => { let s = 0; for (const [n, from] of [[n1, V1], [n2, V2]]) { let x = from; const d = (V - from) / 2000; for (let i = 0; i < 2000; i++) { s += ((n * R) / (x + d / 2)) * d; x += d; } } return s; },
        });
      }
      const metal = r.chance(0.5), [name, c, T, power] = metal ? [...r.pick([["copper", 11], ["silver", 6], ["platinum", 35], ["gold", 3.7]] as const), r.pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.6]), 1] as const : [...r.pick([["salt", 2], ["quartz", 0.56], ["silicon", 0.26]] as const), r.pick([2, 3, 4, 5, 6]), 3] as const;
      const heat = r4((c * T ** (power + 1)) / (power + 1)), S = (c * T ** power) / power, last = c * T ** power, law = power === 1 ? `${num(c)} × T` : `${num(c)} × T³`;
      return maybeChoice(r, {
        question: `By the third law, ${name} has no entropy at absolute zero. ${metal ? "Close to zero" : "At low temperatures"}, one kilogram of ${name} takes ${law} millijoules per degree, so the warmer it gets, the more it takes. How much entropy does it have at ${num(T)} K?`,
        right: { value: S, why: power === 1 ? `Each step brings ${num(c)} × T × ΔT of heat, which we divide by T. The T cancels, and ${num(c)} is left for every degree.` : `Each step brings ${num(c)} × T³ × ΔT of heat, which we divide by T. That leaves T², and the steps T² × ΔT add up to T³/3.` },
        wrong: [
          { value: heat, why: "That's all the heat that went in. Each bit of it has to be divided by the temperature at that moment.", mistake: "heat-for-entropy", work: [`${num(c)} × ${num(T)}${raised(power + 1)} / ${power + 1} = ${n4(heat)}`] },
          { value: heat / T, why: "You divided all the heat by the temperature at the end. But the heat went in at lower temperatures, where it brings more entropy.", mistake: "grows-evenly", work: [`${n4(heat)} / ${num(T)} = ${num(heat / T)}`] },
          ...(power === 3 ? [{ value: last, why: "That's the heat for one degree at the end. The entropy is the sum of all the steps along the way.", mistake: "stopped-early", work: [`${num(c)} × ${num(T)}³ = ${num(last)}`] }] : [{ value: 2 * S, why: "You divided by the average temperature, but used the heat per degree at the end. Both of them grow along the way.", mistake: "grows-evenly", work: [`${num(last)} × ${num(T)} / ${num(T / 2)} = ${num(2 * S)}`] }]),
        ],
        typed: { unit: "mJ/K", hint: "Go up from zero in small steps ΔT. How much heat does one step take, and what do you get when you divide it by T?" },
        solution: power === 1
          ? ["Start at absolute zero, where the entropy is zero, and warm it gently.", `A step ΔT at temperature T takes the heat ${num(c)} × T × ΔT.`, `Divided by T, that's an entropy of ${num(c)} × ΔT. The T has canceled, so every step counts the same.`, `All the steps up to ${num(T)} K add up to ${num(c)} × ${num(T)} = ${num(S)} mJ/K.`]
          : ["Start at absolute zero, where the entropy is zero, and warm it gently.", `A step ΔT at temperature T takes the heat ${num(c)} × T³ × ΔT.`, `Divided by T, that's an entropy of ${num(c)} × T² × ΔT.`, "The pieces T² × ΔT add up to T³/3, like the slices of a pyramid, whose volume is a third of the base times the height.", `So S = ${num(c)} × ${num(T)}³ / 3 = ${num(S)} mJ/K.`],
        sense: "There's no unknown constant here, because the third law gives entropy a zero to count from.",
        proof: () => area((t) => (c * t ** power) / t, 0, T),
      });
    },
  },
  {
    id: "entropy-grows", name: "Count everything's entropy",
    spot: "Heat leaks from hot to cold, something rubs, freezes or cools, or you have a claim to check. The question asks for the total change in entropy, or for the work that was lost.",
    teach: [
      "If you give 100 dollars to somebody who has 1,000, they have a tenth more. If you give it to somebody who has 100, you've doubled what they have. The same money means more where there's little. Heat works like that too. The same joule brings more entropy to a cold thing than to a hot one, because you divide it by a smaller temperature.",
      "Now let 1,000 J go from a stove at 500 K into a room at 250 K, just to have round numbers. The stove loses 1,000/500 = 2 J/K, and the room gains 1,000/250 = 4 J/K. So in total there are 2 J/K more than before, and they didn't come from anywhere. Whenever heat falls across a difference in temperature, it creates some entropy.",
      "One thing alone can certainly lose entropy. Water does when it freezes, and so does your tea as it cools. But then look around for what has gained some, like the air, the kitchen or the ground. If you count everything that takes part, the total never goes down.",
      "The entropy that gets created has a price. Multiply it by the temperature of the coldest place you have, and you get the work you could have had and didn't.",
    ],
    see: {
      demo: { plot: "blockentropy" },
      guess: "Two equal copper blocks touch, one at 360 K and one at 280 K. The curve shows how the total entropy changes as heat moves across. Where will its top be, and how hot are the two blocks there?",
      saw: "The top is at 154 kJ, and there both blocks are at 320 K. By then about 61 J/K have been created. Before the top the total can still grow, so heat keeps moving. At the top it stops.",
    },
    plan: [
      "List everything that gives or takes heat, with its temperature.",
      "For each one, divide the heat by its own temperature, plus if heat goes in and minus if it goes out. Work doesn't bring any entropy.",
      "If something warms up or cools down along the way, you need the logarithm: the heat for one degree times ln(end/start).",
      "Add them all up. The total must not be below zero.",
      "If the question asks for the lost work, multiply the total by the coldest temperature.",
    ],
    say: {
      ask: "My room gets tidier when I clean it, and water turns into neat ice. Doesn't entropy go down there?",
      points: ["Part of the world can certainly lose entropy", "The law is about the total", "The freezer gives heat to the kitchen, which gains more than the water lost", "You give off heat too while you work"],
      model: "For the water alone it does go down, and that's allowed, because the law is about everything that takes part. The freezer pumps heat out of the water and gives it to the kitchen, along with the work of its motor, so the kitchen gains more entropy than the water lost. It's the same with my room. The books are in order, but I got warm carrying them, and my heat went into the air. So if you find a loss somewhere, look for the bigger gain next to it.",
    },
    step: "It only goes up",
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.7)) {
          const [story, h, c, Qs] = r.pick([
            ["leak through the wall of a house, from the warm room to the winter air", [293, 295, 298], [250, 260, 265, 270], [1000, 2000, 5000, 10000, 20000]],
            ["go from a hot stove into the air of a kitchen", [450, 500, 600, 700], [290, 295, 300], [1000, 2000, 3000, 6000]],
            ["go from a large tank of hot water into the cold ground", [330, 340, 350, 360], [280, 285, 290], [2000, 5000, 10000, 40000]],
            ["leak from the kitchen into a freezer", [290, 295, 300], [250, 255, 258], [500, 1000, 3000, 5000]],
            ["go from a glowing iron plate into a river", [800, 1000, 1200], [280, 285, 290], [2000, 4000, 8000, 12000]],
            ["leak from a hot block into a cold block along a metal rod", [400, 450, 500, 600], [200, 250, 300], [600, 900, 1200, 1800, 3000]],
          ] as const);
          const hot = r.pick(h), cold = r.pick(c), Q = r.pick(Qs), gain = r4(Q / cold), loss = r4(Q / hot), S = gain - loss;
          return maybeChoice(r, {
            question: `${num(Q)} J of heat ${story}. It's ${num(hot)} K on the hot side and ${cold} K on the cold side, and both stay that way. By how much does the total entropy grow?`,
            right: { value: S, why: `The cold side gains ${num(Q)}/${cold}, about ${n4(gain)} J/K, and the hot side loses ${num(Q)}/${num(hot)}, about ${n4(loss)} J/K.` },
            wrong: [
              { value: 0, why: "The joules balance, because what one loses the other gains. But entropy is heat divided by temperature, and the two temperatures are different.", mistake: "heat-for-entropy", work: [`${num(Q)} − ${num(Q)} = 0`] },
              { value: gain, why: "That's only the gain of the cold side. The hot side lost some.", mistake: "one-side-only", work: [`${num(Q)} / ${cold} = ${n4(gain)}`] },
              { value: gain + loss, why: "You added both. But heat goes out of the hot side, so its entropy goes down.", mistake: "in-or-out", work: [`${n4(gain)} + ${n4(loss)} = ${num(gain + loss)}`] },
              { value: Q / (hot - cold), why: "You divided by the difference. But each side has its own temperature, so you need two divisions.", mistake: "wrong-base", work: [`${num(Q)} / ${num(hot - cold)} = ${num(Q / (hot - cold))}`] },
            ],
            typed: { unit: "J/K", hint: "You need two divisions, one for each side. Which side gains, and which one loses?" },
            solution: [`The hot side loses ${num(Q)} J at ${num(hot)} K, so its entropy goes down by ${num(Q)} / ${num(hot)} = ${n4(loss)} J/K.`, `The cold side gains the same joules at ${cold} K, so its entropy goes up by ${num(Q)} / ${cold} = ${n4(gain)} J/K.`, `In total: ${n4(gain)} − ${n4(loss)} = ${num(S)} J/K more than before.`],
            sense: "It has to be more than zero, because heat goes this way by itself and never comes back.",
            // Another way: the work that a perfect engine would have got, divided by the temperature of the cold side.
            proof: () => { const o = oneRound(hot, cold); return ((Q * o.work) / o.heatIn) / cold; },
          });
        }
        const [story, T, Ws] = r.pick([
          ["A car brakes, and its %W J of kinetic energy end up as heat in the air at %T K", [270, 280, 290, 300], [30000, 100000, 200000, 400000]],
          ["A box slides across a floor and comes to rest. Its %W J of kinetic energy end up as heat in the room at %T K", [290, 295, 300], [50, 100, 200, 500]],
          ["A paddle stirs a large lake at %T K and does %W J of work on it", [280, 285, 290], [500, 1000, 5000]],
          ["An electric heater turns %W J of electrical work into heat for a room at %T K", [290, 293, 295], [10000, 50000, 100000]],
          ["A waterfall brings down %W J of kinetic energy each second, and all of it warms the river at %T K", [280, 283, 290], [200000, 500000, 800000]],
          ["A skier glides down a slope at a constant speed, and %W J end up as heat in the snow and the air at %T K", [260, 265, 270], [50000, 100000, 300000]],
        ] as const), t = r.pick(T), W = r.pick(Ws), S = W / t;
        return {
          question: `${story.replace("%W", num(W)).replace("%T", String(t))}. By how much does the total entropy grow${story.includes("each second") ? " each second" : ""}?`,
          right: { value: S, why: `Work doesn't bring any entropy, but the heat it turns into does, ${num(W)}/${t} or about ${num(S)} J/K. Nothing else has lost any.` },
          wrong: [
            { value: 0, why: "It's true that no heat came from outside. But here work has turned into heat, and that heat brings entropy.", mistake: "no-heat-no-change", work: ["No heat from outside, so 0"] },
            { value: W, why: "That's the heat. To get the entropy, divide it by the temperature where it goes in.", mistake: "heat-for-entropy", work: [`${num(W)} J, so ${num(W)}`] },
            { value: W / (t - 273), why: "You divided by degrees Celsius. Heat over temperature needs kelvins.", mistake: "celsius", work: [`${num(W)} / ${num(t - 273)} = ${num(W / (t - 273))}`] },
          ].filter((w) => w.value >= 0),
          typed: { unit: "J/K", hint: "All the work becomes heat, at a single temperature." },
          solution: [`Here all the energy ends up as heat, ${num(W)} J at ${t} K.`, `That heat brings the entropy ${num(W)} / ${t} = ${num(S)} J/K.`, "Work carries no entropy, so nothing was lost anywhere to make up for it. All of this is brand new."],
          sense: "That's why friction never runs backward. The entropy would have to go down again.",
          proof: () => { let left = W, s = 0; for (let i = 0; i < 1000; i++) { s += W / 1000 / t; left -= W / 1000; } return Math.abs(left) < 1e-3 * W ? s : NaN; },
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        const h = r.pick([400, 450, 500, 600, 750, 800, 1000]), c = r.pick([250, 280, 300, 320]);
        if (kind === 0) {
          const k = r.pick([1, 2, 2.5, 3, 4, 5]), Q = k * h, best = 1 - c / h, share = round(best * r.pick([0.4, 0.5, 0.6, 0.7, 0.8]), 2), W = Q * share, half = r4((Q - W) / c), full = r4(Q / c), S = half - k;
          return maybeChoice(r, {
            question: `A real engine takes in ${num(Q)} J of heat at ${num(h)} K each round, does ${num(W)} J of work and gives off the rest at ${c} K. By how much does the total entropy grow each round?`,
            right: { value: S, why: `The hot side loses ${num(Q)}/${num(h)} = ${num(k)} J/K. The cold side gains ${n5(Q - W)}/${c}, about ${n4(half)} J/K. The engine is just as it was.` },
            wrong: [
              { value: full - k, why: "You let all the heat arrive at the cold side. But part of it has become work, and work carries no entropy.", mistake: "heat-passes-through", work: [`${n4(full)} − ${num(k)} = ${num(full - k)}`] },
              { value: half, why: "That's what the cold side gains. The hot side lost some.", mistake: "one-side-only", work: [`${n5(Q - W)} / ${c} = ${n4(half)}`] },
              { value: half + k, why: "You added both. But heat goes out of the hot side, so its entropy goes down.", mistake: "in-or-out", work: [`${n4(half)} + ${num(k)} = ${num(half + k)}`] },
              { value: half - W / h, why: `You counted only the work as coming out of the hot side. But all ${num(Q)} J came from there.`, mistake: "work-or-waste", work: [`${n4(half)} − ${num(W)} / ${num(h)} = ${num(half - W / h)}`] },
            ].filter((w) => w.value > 0),
            typed: { unit: "J/K", hint: "What gives heat, what gets heat, and at what temperature? The engine itself is unchanged after a round." },
            solution: [`The hot side gives ${num(Q)} J at ${num(h)} K, so it loses ${num(Q)} / ${num(h)} = ${num(k)} J/K.`, `The cold side gets ${num(Q)} − ${num(W)} = ${n5(Q - W)} J at ${c} K, so it gains ${n5(Q - W)} / ${c} = ${n4(half)} J/K.`, "The engine is just as it was, and the work carries no entropy.", `In total: ${n4(half)} − ${num(k)} = ${num(S)} J/K.`],
            sense: `A perfect engine wouldn't have created any, and it would have done ${num(Q * best)} J of work instead of ${num(W)}.`,
            // Another way: the work that is missing, divided by the cold temperature.
            proof: () => { const o = oneRound(h, c); return ((Q * o.work) / o.heatIn - W) / c; },
          });
        }
        if (kind === 1) {
          const k = r.pick([1, 2, 3, 4, 5, 6]), Q = k * h, full = r4(Q / c), made = r4(full - k), lost = Q - c * k;
          return maybeChoice(r, {
            question: `${num(Q)} J of heat leak from a block at ${num(h)} K into one at ${c} K, the coldest place around. How much work could a perfect engine have gotten out of this heat?`,
            right: { value: lost, why: `The leak creates ${num(Q)}/${c} − ${num(k)}, about ${n4(made)} J/K of entropy. Multiply by ${c} K, and that's about ${num(lost)} J of lost work.` },
            wrong: [
              { value: made, why: `That's the entropy that was created, in J/K. To get the work, multiply it by the ${c} K of the coldest place.`, mistake: "stopped-early", work: [`${n4(full)} − ${num(k)} = ${n4(made)}`] },
              { value: Q, why: "Not all of the heat could have become work. Even with a perfect engine, part of it has to go to the cold side.", mistake: "energy-is-enough", work: [`All ${num(Q)} J`] },
              { value: Q - lost, why: "That's the heat that has to go to the cold side in any case. The work is the other part.", mistake: "work-or-waste", work: [`${num(Q)} × ${c} / ${num(h)} = ${num(Q - lost)} J`] },
              { value: h * made, why: `You multiplied by the hot temperature. But the extra entropy ends up at the cold place, so use ${c} K.`, mistake: "wrong-base", work: [`${num(h)} × ${n4(made)} = ${num(h * made)} J`] },
            ],
            typed: { unit: "J", hint: "Work out how much entropy was created. Its price is that amount times the coldest temperature." },
            solution: [`The hot block loses ${num(Q)} / ${num(h)} = ${num(k)} J/K, and the cold one gains ${num(Q)} / ${c} = ${n4(full)} J/K.`, `So ${n4(full)} − ${num(k)} = ${n4(made)} J/K have been created.`, `Each of those costs ${c} J of work, because that much extra heat ends up in the cold place.`, `${c} × (${num(Q)} / ${c} − ${num(k)}) = ${num(Q)} − ${num(c * k)} = ${num(lost)} J.`],
            sense: `The rule for the perfect engine gives the same: ${num(Q)} × (1 − ${c}/${num(h)}) is ${num(lost)} J.`,
            proof: () => { const o = oneRound(h, c); return (Q * o.work) / o.heatIn; },
          });
        }
        const k = r.pick([1, 2, 4, 5]), Q = k * h, best = 1 - c / h, ok = r.chance(0.5), share = round(best * (ok ? r.pick([0.7, 0.8, 0.9]) : r.pick([1.12, 1.2, 1.3])), 2), W = Q * share, half = r4((Q - W) / c), all = r4(Q / c) - k, S = half - k;
        if (share > 0.9 || Math.abs(S) < 0.05 * k) return null;
        const verdict = (x: number) => `${num(x)} J/K, so it's ${x > 0 ? "possible" : "impossible"}`;
        return {
          question: `An inventor claims to have an engine that takes in ${num(Q)} J of heat at ${num(h)} K, does ${num(W)} J of work and gives off the rest at ${c} K. Check the claim with entropy. How much does the total change each round, and is the claim possible?`,
          right: { text: verdict(S), value: S, why: `The cold side gains ${n5(Q - W)}/${c}, about ${n4(half)} J/K, and the hot side loses ${num(k)} J/K. The total ${S > 0 ? "goes up, and that's allowed" : "would go down, and that never happens"}.` },
          wrong: [
            { text: verdict(-S), value: -S, why: "You subtracted the wrong way around. The cold side gains, because heat goes in there, and the hot side loses.", mistake: "in-or-out", work: [`${num(k)} − ${n4(half)} = ${num(-S)}`] },
            { text: verdict(all), value: all, why: `You let all ${num(Q)} J arrive at the cold side. But ${num(W)} J became work, and work carries no entropy.`, mistake: "heat-passes-through", work: [`${n4(all + k)} − ${num(k)} = ${num(all)}`] },
            { text: verdict(half), value: half, why: "That's only the gain of the cold side. The hot side lost some.", mistake: "one-side-only", work: [`${n5(Q - W)} / ${c} = ${n4(half)}`] },
          ],
          solution: [`The hot side gives ${num(Q)} J at ${num(h)} K, so it loses ${num(Q)} / ${num(h)} = ${num(k)} J/K.`, `The cold side gets ${num(Q)} − ${num(W)} = ${n5(Q - W)} J at ${c} K, so it gains ${n5(Q - W)} / ${c} = ${n4(half)} J/K.`, "The engine itself comes back to its start, so its entropy doesn't change.", `In total that's ${n4(half)} − ${num(k)} = ${num(S)} J/K. ${S > 0 ? "It goes up, so the claim is possible." : "It would go down, so there's no such engine."}`],
          sense: `The limit agrees. At most ${num(100 * best)} percent can become work, and the claim is ${num(100 * share)} percent.`,
          proof: () => { const o = oneRound(h, c); return ((Q * o.work) / o.heatIn - W) / c; },
        };
      }
      const kind = r.int(0, 3);
      if (kind === 0) {
        const m = r.pick([0.2, 0.25, 0.5, 1, 1.5, 2, 3]), a = r.pick([18, 20, 22, 25, 27, 30]), T = a + 273, Q = m * MELT, W = 1000 * Math.round((Q * r.pick([0.25, 0.3, 0.35, 0.4, 0.5])) / 1000), out = Q + W, gain = r4(out / T), loss = r4(Q / 273), alone = r4(Q / T), S = gain - loss;
        return maybeChoice(r, {
          question: `${num(m)} kg of water at 0 °C freezes to ice in a freezer, and ${num(Q / 1000)} kJ of heat have to come out of the water for that. The motor uses ${num(W / 1000)} kJ, and the kitchen is at ${a} °C. By how much does the total entropy grow?`,
          right: { value: S, why: `The water loses ${num(Q)}/273, about ${n4(loss)} J/K. The kitchen gets ${num(Q / 1000)} + ${num(W / 1000)} kJ at ${T} K and gains about ${n4(gain)} J/K.` },
          wrong: [
            { value: gain, why: "That's only the gain of the kitchen. The water lost some.", mistake: "one-side-only", work: [`${num(out)} / ${T} = ${n4(gain)}`] },
            { value: -loss, why: "That's only the water, and its entropy does go down. But the law is about the total, and the kitchen gains more.", mistake: "one-side-only", work: [`−${num(Q)} / 273 = ${n4(-loss)}`] },
            { value: alone - loss, why: "You left out the motor. Its work ends up as heat in the kitchen too, and that's what makes the total grow.", mistake: "one-side-only", work: [`${n4(alone)} − ${n4(loss)} = ${num(alone - loss)}`] },
            { value: gain + loss, why: "You added both. But heat goes out of the water, so its entropy goes down.", mistake: "in-or-out", work: [`${n4(gain)} + ${n4(loss)} = ${num(gain + loss)}`] },
          ],
          typed: { unit: "J/K", hint: "Two things take part, the water, which gives heat away at 273 K, and the kitchen. How much heat does the kitchen get?" },
          solution: [`The water gives away ${num(Q)} J at 273 K, so its entropy goes down by ${num(Q)} / 273 = ${num(loss, 4)} J/K.`, `The kitchen gets this heat plus the work of the motor: ${num(Q)} + ${num(W)} = ${num(out)} J.`, `At ${T} K it gains ${num(out)} / ${T} = ${num(gain, 4)} J/K.`, `In total: ${num(gain, 4)} − ${num(loss, 4)} = ${num(S)} J/K.`],
          sense: "The ice is more orderly than the water was, and the kitchen pays for it.",
          // Another way: a perfect freezer makes no entropy. What the motor uses beyond that ends up at the temperature of the kitchen.
          proof: () => { const o = oneRound(T, 273); return (W - (Q * o.work) / o.heatOut) / T; },
        });
      }
      if (kind === 1) {
        const [thing, C] = r.pick([["10 kg blocks of copper", 3850], ["2 kg blocks of iron", 900], ["5 kg buckets of water", 21000], ["glasses with 0.2 kg of water each", 840], ["1 kg blocks of aluminum", 900]] as const), c = r.pick([280, 290, 300]), h = c + r.pick([40, 50, 60, 70]), M = (h + c) / 2, up = round(C * Math.log(M / c), 5), down = round(C * Math.log(h / M), 5), S = up - down, Q = C * (h - M);
        return maybeChoice(r, {
          question: `Two equal ${thing}, one at ${h} K and one at ${c} K, are ${thing.includes("water") ? "poured together" : "brought together"}. For each of them, one degree takes ${num(C)} J. They end up at ${num(M)} K. By how much does the total entropy grow?`,
          right: { value: S, why: `The cold one gains ${num(C)} × ln(${num(M)}/${c}), and the hot one loses ${num(C)} × ln(${h}/${num(M)}). The difference is about ${num(S)} J/K.` },
          wrong: [
            { value: 0, why: "The joules balance. But the cold one takes them in at lower temperatures, so it gains more entropy than the hot one loses.", mistake: "heat-for-entropy", work: [`${num(Q)} − ${num(Q)} = 0`] },
            { value: Q / c - Q / h, why: "You used the starting temperatures the whole time. But the two get closer and closer, and the last joules create hardly any entropy.", mistake: "grows-evenly", work: [`${num(Q)} / ${c} − ${num(Q)} / ${h} = ${num(Q / c - Q / h)}`] },
            { value: up, why: "That's only the gain of the cold one. The hot one lost some.", mistake: "one-side-only", work: [`${num(C)} × ln(${num(M)} / ${c}) = ${num(up, 5)}`] },
          ],
          typed: { unit: "J/K", hint: "Each of them warms up or cools down along the way, so each needs a logarithm of its own two temperatures." },
          solution: [`The cold one warms from ${c} K to ${num(M)} K. Its bits of heat over temperature add up to ${num(C)} × ln(${num(M)}/${c}) = ${num(up, 5)} J/K.`, `The hot one cools from ${h} K to ${num(M)} K. It loses ${num(C)} × ln(${h}/${num(M)}) = ${num(down, 5)} J/K.`, `The total grows by ${num(up, 5)} − ${num(down, 5)}, about ${num(S)} J/K.`],
          sense: "It's small compared with what the cold one gains, because the hot one loses nearly as much. But it's above zero, so the two never go back to hot and cold by themselves.",
          proof: () => { const n = 4000, q = Q / n; let a = h, b = c, s = 0; for (let i = 0; i < n; i++) { s += q / (b + q / C / 2) - q / (a - q / C / 2); a -= q / C; b += q / C; } return s; },
        });
      }
      if (kind === 2) {
        const [thing, C] = r.pick([["horseshoe", 230], ["iron pan", 700], ["steel bolt", 50], ["copper pot", 390], ["steel bar", 2300]] as const), h = r.pick([500, 600, 700, 800, 900, 1000]), c = r.pick([280, 285, 290, 295]), [where, does] = r.pick([["the cold lake", "gets dropped into a cold lake"], ["the stream", "is held in a mountain stream"], ["the air", "is hung up in the open air"]] as const), Q = C * (h - c), gain = r4(Q / c), loss = r4(C * Math.log(h / c)), first = r4(Q / h), S = gain - loss;
        return maybeChoice(r, {
          question: `${capital(an(thing))} at ${num(h)} K ${does}, which stays at ${c} K. The ${thing} cools down to that temperature and gives off ${num(C)} J for each degree. By how much does the total entropy grow?`,
          right: { value: S, why: `${capital(where)} gains ${num(Q)}/${c}, about ${n4(gain)} J/K. The ${thing} loses ${num(C)} × ln(${num(h)}/${c}), about ${n4(loss)} J/K.` },
          wrong: [
            { value: gain, why: `That's only the gain of ${where}. The ${thing} lost some.`, mistake: "one-side-only", work: [`${num(Q)} / ${c} = ${n4(gain)}`] },
            { value: gain - first, why: `You let the ${thing} give off all its heat at ${num(h)} K. But it cools along the way, and the later joules take more entropy with them.`, mistake: "grows-evenly", work: [`${n4(gain)} − ${n4(first)} = ${num(gain - first)}`] },
            { value: gain + loss, why: `You added both. But heat goes out of the ${thing}, so its entropy goes down.`, mistake: "in-or-out", work: [`${n4(gain)} + ${n4(loss)} = ${num(gain + loss)}`] },
          ],
          typed: { unit: "J/K", hint: `${capital(where)} takes in everything at one temperature. But the ${thing} gives it off at a falling temperature, so you need a logarithm there.` },
          solution: [`The ${thing} gives off ${num(C)} × ${num(h - c)} = ${num(Q)} J.`, `${capital(where)} takes in all of it at ${c} K and gains ${num(Q)} / ${c} = ${num(gain, 4)} J/K.`, `The ${thing} cools along the way. Its bits of heat over temperature add up to ${num(C)} × ln(${num(h)}/${c}) = ${num(loss, 4)} J/K, and it loses that much.`, `In total: ${num(gain, 4)} − ${num(loss, 4)} = ${num(S)} J/K.`],
          sense: `The ${thing} alone loses entropy, and that's allowed, because the total goes up.`,
          proof: () => { const n = 4000, d = (h - c) / n; let t = h, s = 0; for (let i = 0; i < n; i++) { s += (C * d) / c - (C * d) / (t - d / 2); t -= d; } return s; },
        });
      }
      const h = r.pick([500, 600, 800, 900, 1000]), mid = r.pick([350, 400, 450]), c0 = r.pick([250, 270, 280, 300]), Q = r.pick([1200, 1800, 2400, 3600, 6000]), gain = round(Q / mid, 5), loss = round(Q / h, 5), made = round(gain - loss, 5), lost = c0 * made;
      return maybeChoice(r, {
        question: `${num(Q)} J of heat leak from a furnace at ${num(h)} K into a boiler at ${mid} K. The coldest place around is a river at ${c0} K. The heat in the boiler can still drive an engine. How much work did the leak cost?`,
        right: { value: lost, why: `The leak has created ${num(Q)}/${mid} − ${num(Q)}/${num(h)}, about ${n5(made)} J/K. All waste ends up in the river, so each J/K costs ${c0} J.` },
        wrong: [
          { value: mid * made, why: `You multiplied by the temperature of the boiler. But the waste can go all the way down to the river, so use its ${c0} K.`, mistake: "wrong-base", work: [`${mid} × ${n5(made)} = ${num(mid * made)} J`] },
          { value: Q * (1 - c0 / h), why: "That's the work you could have had at the start. But after the leak you can still get some of it out of the boiler.", mistake: "one-side-only", work: [`${num(Q)} × (1 − ${c0} / ${num(h)}) = ${num(Q * (1 - c0 / h))} J`] },
          { value: Q * (1 - c0 / mid), why: "That's the work you can still get after the leak. The question asks how much was lost.", mistake: "work-or-waste", work: [`${num(Q)} × (1 − ${c0} / ${mid}) = ${num(Q * (1 - c0 / mid))} J`] },
          { value: made, why: "That's the entropy that was created. Multiply it by the temperature of the coldest place.", mistake: "stopped-early", work: [`${n5(gain)} − ${n5(loss)} = ${n5(made)}`] },
        ],
        typed: { unit: "J", hint: "How much work could you have had before the leak, and how much can you still get after it? Or multiply the entropy that was created by the coldest temperature." },
        solution: [`The furnace loses ${num(Q)} / ${num(h)} = ${n5(loss)} J/K, and the boiler gains ${num(Q)} / ${mid} = ${n5(gain)} J/K.`, `So the leak created ${n5(made)} J/K.`, "In the end all of that entropy has to be thrown out at the coldest place, and each J/K carries away as many joules of heat as that place has kelvins.", `The lost work is ${c0} × ${n5(made)} = ${num(lost)} J.`],
        sense: `You can check it with engines. Before the leak, ${num(Q)} × (1 − ${c0}/${num(h)}) is about ${num(Q * (1 - c0 / h))} J. After it, ${num(Q)} × (1 − ${c0}/${mid}) is about ${num(Q * (1 - c0 / mid))} J.`,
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
        { value: 700, why: "You counted the work as coming in. But the gas is the one pushing, so these 200 J leave it.", mistake: "in-or-out", work: ["500 + 200 = 700 J"] },
        { value: 500, why: "You counted only the heat. The gas also paid 200 J for the push.", mistake: "one-side-only" },
        { value: 200, why: "200 J is the work, and that's the part that left the gas.", mistake: "one-side-only" },
      ],
      solution: ["Follow the energy of the gas. 500 J come in as heat.", "The gas pushes the piston out, so the gas does the work, and 200 J go out.", "In ΔU = Q + W, W is the work done on the gas. Here that's −200 J, because the gas is doing the work.", "500 − 200 = 300 J stay inside."],
      sense: "It's less than the heat that came in, which makes sense, because the gas had to pay for the push.",
    },
    // An inventor offers an engine that runs on the heat of the ocean.
    "1tqimov": {
      idea: "one-temperature", level: 1, options: [{ mistake: "energy-is-enough" }, { mistake: "better-built" }, null],
      solution: ["Check the first law. The ocean is full of energy, and the work would come out of it. Energy is conserved, so this law has nothing against it.", "Check the second law. All the heat comes from one temperature, and there's nothing colder to give part of it to.", "You can't turn heat from a single temperature completely into work with no other change, and that's exactly what this engine would have to do."],
      sense: "If it could be done, every ship would run like that, leaving ice behind instead of smoke.",
    },
    // Can you cool the kitchen by leaving the refrigerator door open?
    ahye8r: {
      idea: "one-temperature", level: 1, options: [{ mistake: "cold-flows" }, null, { mistake: "one-side-only" }],
      solution: ["Draw a line around the whole kitchen and ask what crosses it.", "The refrigerator takes heat in at the front and gives it out at the back. Both are in the kitchen, so that makes no difference overall.", "But electricity comes in through the wire, and all of it ends up as heat.", "So the kitchen gets warmer, by exactly the energy the electricity meter counts."],
      sense: "An air conditioner does cool a room, because its warm end is outside the window.",
    },
    // Two perfect engines run between the same hot and cold places. One is filled with helium, the other with steam.
    "1fc13ag": {
      idea: "no-better-engine", level: 1, options: [null, { mistake: "better-built" }, { mistake: "better-built" }],
      solution: ["Both engines are perfect, so both can run backward.", "Suppose the one with steam were better. Then let it drive the one with helium backward.", "The hot place gets back all its heat, and there's some work left over. It came out of the cold place alone, and the second law forbids that.", "The same argument works the other way around. So neither is better, and both get the same work from 1,000 J."],
      sense: "The formula for the share, 1 − T₂/T₁, contains two temperatures and nothing about helium or steam.",
    },
    // An ideal engine works between 500 K and 300 K.
    "1qcxn27": {
      idea: "engine-limit", level: 1,
      typed: [
        { value: 60, why: "60 percent is the share that has to be thrown away. The work is the rest.", mistake: "work-or-waste", work: ["300 / 500 = 0.6"] },
        { value: 66.7, why: "You divided the difference by the cold temperature. But the heat goes in at the hot side, so you divide by 500.", mistake: "wrong-base", work: ["(500 − 300) / 300 = 0.667"] },
        { value: 100, why: "Getting all of it would take a cold side at absolute zero. Here, part of the heat has to go to the cold side.", mistake: "energy-is-enough", work: ["All the heat becomes work: 100%"] },
        { value: 0.4, why: "0.4 is the share. The question asks for percent, and that's 40.", mistake: "stopped-early", work: ["1 − 300/500 = 0.4"] },
      ],
      solution: ["Heat over temperature is the same on both sides of a perfect engine.", "So the cold side gets 300/500 = 0.6 of the heat.", "The rest, 1 − 0.6 = 0.4, can become work. That's 40 percent."],
      sense: "It's less than half, even though the temperatures look far apart. A real engine between them might get 25 percent.",
    },
    // A perfect heat pump brings heat from a garden at 270 K into a house at 300 K.
    eb3yyz: {
      idea: "run-backward", level: 2,
      typed: [
        { value: 9, why: "That's what comes out of the garden. The joule of electricity arrives in the house too.", mistake: "other-end", work: ["270 / 30 = 9 J"] },
        { value: 1, why: "That's what a plain heater gives. A heat pump carries heat that's already there.", mistake: "one-for-one", work: ["1 J in, 1 J out"] },
        { value: 0.1, why: "That's the share an engine would get as work. For a heat pump you turn that fraction upside down.", mistake: "upside-down", work: ["30 / 300 = 0.1"] },
        { value: 1.11, why: "That's the ratio of the two heats. The question compares the heat with the work, and the work goes with the difference.", mistake: "wrong-base", work: ["300 / 270 = 1.11"] },
      ],
      solution: ["In a perfect machine heat over temperature is the same at both ends, so for every 270 J from the garden, 300 J arrive in the house.", "The difference of 30 J is the electricity.", "For one joule of electricity, that makes 300 / 30 = 10 J in the house.", "One of them is the joule you paid for, and the other nine come from the garden."],
      sense: "The step is only 30 degrees, a tenth of 300, so the work is a tenth of the heat.",
    },
    // You have no thermometer, only a perfect engine.
    "1owseax": {
      idea: "heats-tell-temperature", level: 1,
      typed: [
        { value: 375, why: "The ratio is upside down. Your cold place came out hotter than the hot one.", mistake: "upside-down", work: ["300 × 500 / 400 = 375 K"] },
        { value: 60, why: "You used the 100 J of work. But temperatures go with the two heats.", mistake: "work-or-waste", work: ["500 − 400 = 100 J", "300 × 100 / 500 = 60 K"] },
        { value: 200, why: "You subtracted the missing 100 J from 300. But joules aren't degrees. What the heats give you is a ratio.", mistake: "grows-evenly", work: ["500 − 400 = 100", "300 − 100 = 200"] },
        { value: 300, why: "That's the hot place. If both were equally warm, no heat would have become work.", mistake: "heat-passes-through" },
      ],
      solution: ["For a perfect engine the temperatures have the same ratio as the heats.", "The cold place gets 400 of the 500 J, which is four fifths.", "So its temperature is four fifths of 300 K, and 300 × 400 / 500 = 240 K."],
      sense: "It's colder than 300 K, as it should be, because less heat came out than went in. −33 °C is a cold winter day in Siberia.",
    },
    // You bring a gas from state A to state B by two different gentle paths.
    "1q41wqf": {
      idea: "belongs-to-the-state", level: 2, options: [{ mistake: "heat-passes-through" }, { mistake: "heat-passes-through" }, null],
      solution: ["For each quantity, ask if you could tell its value by looking at the gas now, without knowing its past.", "For the energy inside, yes. It depends only on the state, so its change is the same on every path.", "For the entropy, yes as well. The sum of all the ΔQ/T is the same for every gentle path, because otherwise a loop could turn heat from one temperature into work.", "For heat and work, no. On a path at higher pressure the gas does more work, and it needs more heat to end up in the same state."],
      sense: "Two hikers on the same hilltop are equally high up, but they may have walked very different distances.",
    },
    // 1200 J of heat leak from a block at 400 K to one at 300 K.
    "1aduxv5": {
      idea: "entropy-grows", level: 1,
      typed: [
        { value: 7, why: "You added both. But heat goes out of the hot block, so its entropy goes down.", mistake: "in-or-out", work: ["4 + 3 = 7"] },
        { value: 4, why: "That's only the gain of the cold block. The hot one lost some.", mistake: "one-side-only", work: ["1,200 / 300 = 4"] },
        { value: 0, why: "The joules balance. But entropy is heat divided by temperature, and the two temperatures are different.", mistake: "heat-for-entropy", work: ["1,200 − 1,200 = 0"] },
        { value: 12, why: "You divided by the difference. But each block has its own temperature, so you need two divisions.", mistake: "wrong-base", work: ["1,200 / 100 = 12"] },
      ],
      solution: ["The hot block gives 1,200 J at 400 K, so its entropy goes down by 1,200 / 400 = 3 J/K.", "The cold block gets the same joules at 300 K, so its entropy goes up by 1,200 / 300 = 4 J/K.", "In total: 4 − 3 = 1 J/K more than before."],
      sense: "It's more than zero, as it has to be for something that happens by itself. Times 300 K it's 300 J, exactly the work a perfect engine would have gotten.",
    },
    // One mole of gas rushes into an empty box and doubles its volume.
    "18gd7ty": {
      idea: "belongs-to-the-state", level: 2,
      typed: [
        { value: 0, why: "It's true that no heat came in. But heat over temperature only gives the entropy for gentle steps, and this was a rush.", mistake: "no-heat-no-change", work: ["ΔQ = 0, so ΔS = 0"] },
        { value: 16.62, why: "You multiplied by the ratio of the volumes. But the shares of the growing volume add up to its logarithm.", mistake: "grows-evenly", work: ["8.31 × 2 = 16.6"] },
        { value: 8.31, why: "You counted the growth as one whole share. But the volume grows along the way, and each step is a share of the volume at that moment. Those shares add up to 0.693.", mistake: "grows-evenly", work: ["8.31 × 1 = 8.31"] },
        { value: 1730, why: "That's the heat the gas would have taken in at 300 K on the gentle path. Divide it by the temperature.", mistake: "heat-for-entropy", work: ["8.31 × 300 × 0.693 = 1,730"] },
      ],
      solution: ["In the rush no heat comes in and no work is done, so the energy stays the same, and so does the temperature. Only the volume has doubled.", "Entropy depends only on the state, so find a gentle path to the same end. Let the gas expand slowly at a constant temperature.", "On that path the heat is N k T ln 2, and divided by T that's N k ln 2.", "8.31 × 0.693 = 5.76 J/K. The gas that rushed ends up in the same state, so it has gained the same."],
      sense: "Nothing else lost any entropy in the rush. All of it is brand new, and that's why the gas never goes back by itself.",
    },
    // Water in a freezer turns to ice, and its entropy goes down.
    "12ua5tw": {
      idea: "entropy-grows", level: 2, options: [{ mistake: "one-side-only" }, null, { mistake: "one-side-only" }],
      solution: ["The water gives heat away at 273 K, so its entropy does go down. For 1 kg that's 334,000 / 273, about 1,220 J/K.", "But where does this heat go? Into the kitchen, along with the work of the motor.", "Say the motor uses 100,000 J. Then 434,000 J go into the kitchen at 293 K, and that brings 434,000 / 293, about 1,480 J/K.", "So the total has gone up by about 260 J/K. The law is about everything that takes part, not just the water."],
      sense: "One part of the world can become more orderly, as long as another part pays for it by gaining even more entropy.",
    },
  },
};
