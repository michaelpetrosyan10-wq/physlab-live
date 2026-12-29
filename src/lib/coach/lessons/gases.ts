/** What stands behind the lesson "What makes gas push". See README.md in the folder above. */
import { area, fromCases, moving, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, many, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "celsius", habit: "units", name: "Counted from the wrong zero",
    thinking: "The weather report, the oven and the thermometer on the wall all speak in Celsius, so you worked with those degrees. 40 °C sounds twice as hot as 20 °C.",
    why: [
      "0 °C is only the point where water freezes. Air at 0 °C still pushes hard on every wall, and its molecules still fly at nearly 500 m/s. If the pressure went with Celsius degrees, every tire would be flat at 0 °C, and below that it would pull inward.",
      "The motion runs out at −273 °C. That is where counting has to begin. From there 20 °C is 293 and 40 °C is 313, so 40 °C is only 7 percent more.",
    ],
    fix: "Add 273 to every Celsius temperature before it goes into a formula. Only then may you form a ratio.",
    always: "Celsius plus 273, and only then calculate.",
  },
  {
    id: "same-speed", habit: "names", name: "Took temperature for speed",
    thinking: "Hot means that the molecules fly fast. That is right for one gas. So the same temperature seems to mean the same speed, whatever it is that flies.",
    why: [
      "Temperature goes with the energy of motion, ½ m v², and the mass is in it. Think of a table tennis ball and a bowling ball with the same energy of motion. The light one is a flash, the heavy one crawls.",
      "It can be measured. In the same room hydrogen molecules fly at about 1,900 m/s and oxygen molecules at about 480 m/s, four times slower. They are 16 times heavier, and 4² = 16.",
    ],
    fix: "At one temperature set the energies equal, not the speeds. Then find the speed with the mass.",
    always: "Same temperature, same energy. The light ones are faster.",
  },
  {
    id: "one-of-two", habit: "part", name: "Counted only one of two things",
    thinking: "Two things work together here, and one of them stands out: the mass or the speed, how often it hits or how hard, one gas or the other, one side of an equation or the other. You went by that one, and its partner was left out.",
    why: [
      "A truck in the parking lot is heavy and has no energy of motion at all. A bullet is light and has a lot. Neither the mass nor the speed decides alone. The product ½ m v² does.",
      "It is the same for a wall under fire. Twice as many hits, or hits twice as hard, both double the push. If both happen at once, the push is four times as large.",
    ],
    fix: "Before you compare, write down everything that goes into the number, and follow each part by itself.",
    always: "How many, how hard, how heavy, how fast: go through all of them.",
  },
  {
    id: "only-rubbing", habit: "everyday", name: "Blamed the rubbing",
    thinking: "When things get hot by moving, it is nearly always friction: rubbed hands, brakes, a drill. The piston slides in the pump, so the same should be at work here.",
    why: [
      "Try it. Move the piston of a pump back and forth with the valve open. It rubs just as before, and the pump hardly warms. Now hold the opening shut and squeeze hard a few times. The far end, where the air is pressed together, gets hot.",
      "Let gas push a piston out quickly, and it gets cold. Rubbing can never cool anything. So the heat must come from what the moving wall does to the molecules.",
    ],
    fix: "Look at the wall. A wall that comes closer sends molecules back faster, a wall that moves away sends them back slower.",
    always: "Ask which way the wall moves: in heats, out cools.",
  },
  {
    id: "crowded-is-more", habit: "names", name: "Took crowded for more",
    thinking: "Two things sound nearly the same here: how much gas there is, and how much there is in each liter. When the space changes, the second one changes and the first does not. In daily life \"more air\" can mean both.",
    why: [
      "Twenty people walk from a hall into an elevator. It is crowded in there, but they are still twenty. The number in each square meter went up, the number of people did not.",
      "Nothing gets in or out of a closed pump, so the number N stays the same. What grows is n = N/V, the number in each cubic meter. That alone gives more hits, but it warms nothing.",
    ],
    fix: "Keep two numbers apart: N, how many there are, and n, how many there are in each cubic meter.",
    always: "Closed container: N stays, only n = N/V changes.",
  },
  {
    id: "slow-rule", habit: "limits", name: "Used the slow rule for a quick squeeze",
    thinking: "Half the space, twice the pressure. That rule is true and well known, and it is in the gas law itself. So you used it here, as if the temperature had stayed the same.",
    why: [
      "That rule needs time. The heat that your work brings in must leak out while you squeeze. If you are quick, it stays inside, the molecules fly faster, and they hit harder and more often on top of being crowded.",
      "A diesel engine lives on this. It squeezes air to a twentieth of its space. By the slow rule the air would stay cool and nothing would burn. In fact it gets hotter than 600 °C, and the fuel lights by itself.",
    ],
    fix: "Ask whether heat has time to leave. If it does, P V stays the same. If not, P V^γ does.",
    always: "Quick or well wrapped? Then use γ.",
  },
  {
    id: "wrong-power", habit: "scaling", name: "Mixed up the powers of γ",
    thinking: "Pressure and temperature both go up in a quick squeeze, and both formulas have γ in them, so it is easy to take one for the other, or to multiply by γ where it stands as a power.",
    why: [
      "Test with helium in an eighth of the space. The pressure grows 8 to the power 5/3, which is 32 times. A factor of 8 of that comes from the crowding. What is left, 4, is the warming. So the temperature grows only 8 to the power 2/3, and never as much as the pressure.",
      "And γ is a power, not a factor. Multiplying 8 by 5/3 gives 13, much less than 32. For a squeeze by only one percent the two are nearly the same, and that is where the mix-up comes from.",
    ],
    fix: "Pressure: the squeeze to the power γ. Temperature: the squeeze to the power γ − 1. Check that the first divided by the second is the squeeze itself.",
    always: "Pressure factor = squeeze × temperature factor.",
  },
  {
    id: "square-or-root", habit: "scaling", name: "Put a square or a root wrong",
    thinking: "There is a square between speed and energy, and it landed in the wrong place: left out where it belongs, or used once more where it was already counted. Both happen easily, for most things in daily life have no square at all.",
    why: [
      "A faster molecule does two things. It hits more often, and it hits harder. Twice the speed is twice as many hits, each twice as hard, so four times the pressure.",
      "Read it the other way. To get molecules twice as fast you need four times the absolute temperature, from 300 K up to 1,200 K. In the first experiment of the lesson you can see it: at four times the temperature the walls are hit only twice as often.",
      "Pressure and temperature both go with v². So between these two there is no square left: twice the kelvins in a closed can, twice the pressure.",
    ],
    fix: "Pressure, energy and temperature go with the square of the speed. The speed goes with their root. Among themselves the three go evenly.",
    always: "Speed squared goes with temperature. Square it, or take the root.",
  },
  {
    id: "one-direction", habit: "part", name: "Lost the three directions",
    thinking: "In the first calculation all atoms flew straight at the piston, and there was no 3 in it. It is easy to stay with that picture, for it is the simplest one.",
    why: [
      "Real molecules fly every way. Only the part of the motion toward the wall presses on it. By Pythagoras v² has three parts, one for each direction, and none of them is special. So only a third of v² counts for one wall.",
      "The same three is in the energy. Each direction gets ½ k T, and there are three of them, so the whole flight has (3/2) k T. Leave the 3 out, and air at room temperature would fly at 300 m/s and not at 500.",
    ],
    fix: "Ask whether you look at one direction or at the whole motion. From one to all is a factor of 3.",
    always: "One wall feels a third of v². The whole flight has three parts.",
  },
  {
    id: "gauge-only", habit: "part", name: "Took the gauge for the whole pressure",
    thinking: "The gauge on a tire shows a pressure, so you put that number into the law. Nothing on the dial says that something is missing.",
    why: [
      "A gauge on a flat tire shows 0. But the tire is not empty. It is full of ordinary air that pushes with 1 atmosphere, just as hard as the air outside. The gauge shows only how much harder the inside pushes.",
      "The gas law counts hits on the wall, and all of them come from inside. So it wants the whole pressure: what the gauge says, plus 1 atmosphere.",
    ],
    fix: "Add 1 atmosphere before you use the law. Take it away again at the end if the gauge is asked.",
    always: "Gauge plus one, calculate, then minus one.",
  },
  {
    id: "turned-over", habit: "sums", name: "Turned the factor around",
    thinking: "You had the right things in hand and saw that they matter. Then the link between them came out the wrong way around: more where it should be less, or divided where multiplying is right.",
    why: [
      "A quick test in words shows it. Less space must give more pressure. Hotter must give more pressure. Heavier must fly slower. If your number says the opposite, the factor stands on its head.",
      "Make it extreme. Squeeze a gas into a thousandth of its space, and the walls are hit a thousand times as often. A formula that gives less pressure then cannot be right.",
    ],
    fix: "Say first in words whether the answer has to be larger or smaller. Then choose between multiplying and dividing.",
    always: "Larger or smaller? Decide that before you calculate.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you need it. But it is a number from the middle of the way, and it feels like the answer because it took some work to get there.",
    why: [
      "The unit shows it. 267,000 square meters per second squared is not a speed. It is the square of one, and the root is still missing.",
      "A factor is not an answer either. \"1.14 times as much\" becomes a pressure only when you say 1.14 times what.",
    ],
    fix: "Say what your number is, with its unit. Then read the last sentence of the question again.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "whole-or-inside", habit: "names", name: "Took one part of the energy for another",
    thinking: "There are several energies here at once: a single share, the flight, the turning and shaking, all of them together, and P V, the part that a wall feels. They all come as so many k T, so one is easily taken for another.",
    why: [
      "Think of a swarm of bees that drifts across a field. The swarm moves as a whole, and inside it the bees buzz about. If you want only the buzzing, you must take the drift of the whole away.",
      "For a molecule of r atoms it goes like this. A single share is ½ k T. The flight has three of them, (3/2) k T, for any r. All motion together is (3/2) r k T, and turning and shaking is what is left. P V is k T for each molecule, two shares, however large it is.",
    ],
    fix: "Write the energies below each other, each with its name: one share, the flight, the inside, all together, P V. Then point at the one that is asked.",
    always: "One share is ½ k T, the flight three of them. The rest is inside.",
  },
  {
    id: "rule-everywhere", habit: "limits", name: "Used the rule where it does not hold",
    thinking: "The rule is simple and beautiful, and it worked so well before that it seems safe to use it for everything. The lesson itself trusted it for a long time.",
    why: [
      "Every rule has a condition. The 1/3 belongs to molecules that fly every way. In a wind they all come from one side. The 2 m v belongs to a bounce. A molecule that sticks gives only m v. And γ belongs to changes that are too quick for heat to flow. The even share of ½ k T belongs to Newton's world. The shaking of oxygen at room temperature refuses its share.",
      "Measurement decides. For oxygen the simple rule says γ = 1.29, and the instruments say 1.40. That is no small error. So something in the rule must fail, and it does.",
    ],
    fix: "Say the condition along with the rule: \"when they fly every way\", \"when it is quick\", \"when it is hot enough for all the motions to wake up\".",
    always: "Say the rule together with its condition.",
  },
  {
    id: "light-as-atoms", habit: "limits", name: "Mixed up light and atoms",
    thinking: "Photons fly every way and bounce off walls, just as helium atoms do. So it seems that the same numbers should hold for both. And the two pairs, 1/3 with 4/3 and 2/3 with 5/3, look so alike that it is easy to reach for the wrong one.",
    why: [
      "What a wall feels is momentum times speed, p v. For a slow atom that is m v², twice its energy of motion. For light the momentum is only E/c and the speed is c, so p v is just E, once the energy.",
      "So for the same energy light pushes half as hard. P V is a third of U and not two thirds, and γ is 4/3 and not 5/3.",
    ],
    fix: "Ask what p v is for the thing that flies. For atoms it is twice the energy of motion, for light once.",
    always: "Atoms: two thirds of U. Light: one third.",
  },
  {
    id: "bounces-die", habit: "everyday", name: "Let the bouncing die out",
    thinking: "Every ball you have ever dropped bounced a little lower each time and then lay still. So molecules that bounce all day should get tired as well.",
    why: [
      "Look at where a ball's energy goes. It goes into the jiggling of the atoms in the ball and in the floor. Both get a tiny bit warmer. A molecule has nothing smaller to give its motion to. It is itself the jiggling.",
      "A sealed bottle of air proves it. After a hundred years it still pushes on its walls as hard as on the first day. If the molecules had come to rest, they would lie on the bottom like dust.",
    ],
    fix: "Ask where the energy could go. If the walls are as warm as the gas, they give back as much as they take.",
    always: "Molecules do not get tired. Heat is their motion.",
  },
];

const K = 1.38e-23, R = 8.31, LIGHT = 3e8;
/** What a wall feels from molecules that fly every way at speed v: direction by direction, so many hits, each so hard. */
const wallPush = (number: number, mass: number, v: number): number => area((c) => (number / 2) * (v * c) * (2 * mass * v * c), 0, 1, 400);
/** Squeezes a gas to 1/k of its space in many small steps. Its pressure is `share` × U/V, and all the work stays inside. */
const squeezed = (share: number, k: number): { pressure: number; energy: number } => {
  const steps = 2000, f = (1 / k) ** (1 / steps);
  let u = 1, v = 1;
  for (let i = 0; i < steps; i++) { const next = v * f, guess = u + ((share * u) / v) * (v - next); u += ((share * (u + guess)) / 2 / ((v + next) / 2)) * (v - next); v = next; }
  return { pressure: u / v, energy: u };
};
/** 300 is "300 thousand pascals", 15,000 is "15 million pascals". */
const pascals = (thousands: number) => (thousands < 1000 ? `${num(thousands)} thousand pascals` : `${num(thousands / 1000)} million pascals`);
/** Gases of single atoms have no molecules to speak of. */
const single = (gas: string): boolean => ["helium", "neon", "argon", "krypton", "xenon"].includes(gas);
const pieces = (gas: string): string => (single(gas) ? "atoms" : "molecules"), onePiece = (gas: string): string => (single(gas) ? "An atom" : "A molecule");
/** Four digits, for a number that is used again in the next line. */
const four = (x: number): string => num(x, 4);
const typical = (mass: number, T: number) => Math.sqrt((3 * K * T) / (mass * 1e-26));

const ideas: Idea[] = [
  {
    id: "counting-hits", name: "Pressure is counted hits",
    spot: "Molecules with a known speed, number or mass, and the pressure or the force they make on a wall. Or the energy that is in a gas.",
    teach: [
      "Hold a tray in the rain. Each drop gives it a tiny knock. In heavy rain you no longer feel knocks, you feel a steady push. Air is such a rain, only it comes from all sides, and every square centimeter gets some 10²³ knocks a second.",
      "How hard is the push? Count two things: how many knocks in a second, and how hard each one is. If the drops fall twice as fast, twice as many arrive in each second, and each one knocks twice as hard. Together that is four times the push. So the pressure goes with the square of the speed: n m v², with n molecules in each cubic meter.",
      "Molecules fly every way, and only the motion toward the wall counts. There are three directions, none of them special, so one wall gets a third: P = n m v²/3. And n m is the mass in a cubic meter, which you can weigh.",
      "Since ½ m v² is the energy of motion, the same line says P V = (2/3) U. A pressure is an energy in each cubic meter in disguise.",
    ],
    see: {
      demo: { widget: "atoms" },
      guess: "Wait until the number of hits settles at 27 °C, which is 300 K. Now you go up to about 930 °C, which is four times the absolute temperature. Will the walls be hit four times as often?",
      saw: "Only about twice as often, since the atoms fly twice as fast. But each hit is also twice as hard. Twice as many, twice as hard: the pressure is four times as large. The box counts only the hits, so half of the story you must add yourself.",
    },
    plan: [
      "Write down what you know: mass in each cubic meter (n m), speed, volume or area.",
      "Molecules that fly every way: P = n m v²/3. All from one side: no third.",
      "For energy use P V = (2/3) U, so U = (3/2) P V.",
      "For a force multiply the pressure by the area.",
      "Compare with ordinary air: 100,000 pascals.",
    ],
    say: {
      ask: "Why does the pressure go with the square of the speed, and not with the speed itself?",
      points: ["The push depends on how many hits there are and how hard each one is", "Faster molecules arrive more often", "Faster molecules also hit harder", "Both go with the speed, so together with its square"],
      model: "Two things decide the push: how many molecules hit the wall in a second, and how hard each one hits. If they fly twice as fast, they are back at the wall twice as often, and each hit has twice the momentum. Twice as many hits, each twice as hard, is four times the push. One v comes from each of the two, and that makes v squared.",
    },
    step: "Now count exactly",
    before: { lesson: "newtons-laws", what: "force as momentum in each second, and what a ball does that bounces back" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [gas, density, v] = r.pick([["Air", 1.2, 500], ["Helium", 0.17, 1340], ["Carbon dioxide", 1.8, 410], ["Argon", 1.7, 420], ["Steam", 0.6, 710], ["Neon", 0.85, 600], ["Hydrogen", 0.085, 1880]] as const), c = r.pick([0.5, 1, 2, 3, 4, 5, 6, 8, 10]), rho = round(density * c, 3), P = (rho * v * v) / 3;
          // Steam that is much denser than this would turn into water.
          if (gas === "Steam" && c > 1) return null;
          return {
            question: `${gas} in a ${c > 1 ? "steel bottle" : c < 1 ? "tank with thin gas" : "large bag"} has a mass of ${num(rho)} kg in each cubic meter. Its ${pieces(gas.toLowerCase())} fly at about ${num(v)} m/s, in every direction. What pressure do they make, in thousands of pascals?`,
            right: { value: P / 1000, why: `P = n m v²/3 = ${num(rho)} × ${num(v)}² / 3 = ${num(round(P))} pascals.` },
            wrong: [
              { value: (3 * P) / 1000, why: "The third is missing. That would be right if all molecules flew straight at the wall. They fly every way.", mistake: "one-direction", work: [`${num(rho)} × ${num(v)}² = ${num(round(3 * P))} Pa`] },
              { value: (1.5 * P) / 1000, why: "That is the energy of motion in each cubic meter, ½ n m v². The pressure is two thirds of it.", mistake: "stopped-early", work: [`½ × ${num(rho)} × ${num(v)}² = ${num(round(1.5 * P))}`] },
              { value: (rho * v) / 3 / 1000, why: "The speed has to be squared. Fast molecules hit harder, and they also hit more often.", mistake: "square-or-root", work: [`${num(rho)} × ${num(v)} / 3 = ${num((rho * v) / 3)} Pa`] },
            ],
            typed: { unit: "thousand Pa", hint: "The mass in a cubic meter is n m. Then P = n m v²/3." },
            solution: [`The mass of everything in a cubic meter is n m = ${num(rho)} kg.`, `P = n m v²/3 = ${num(rho)} × ${num(v * v)} / 3 = ${num(round(P))} Pa.`, `That is ${num(round(P / 1000))} thousand pascals.`],
            sense: `Ordinary air pushes with 100 thousand pascals, so this is ${Math.abs(P / 1e5 - 1) < 0.06 ? "just like the air around you" : `${num(P / 1e5, 2)} times as much`}.`,
            proof: () => wallPush(rho / 1e-26, 1e-26, v) / 1000,
          };
        }
        if (kind === 1) {
          const slower = r.chance(0.35), k = r.pick(slower ? [2, 3, 4, 5, 10] : [2, 3, 4, 5, 1.5, 10]), P0 = r.pick([1, 1.5, 2, 3, 4, 5]), next = slower ? P0 / (k * k) : P0 * k * k, times = slower ? `1/${k} of` : `${k} times`, sign = slower ? "/" : "×";
          return {
            question: `The atoms in a closed box press on its walls with ${P0} ${P0 === 1 ? "atmosphere" : "atmospheres"}. Suppose every one of them flew at ${times} its speed. What would the pressure be, in atmospheres?`,
            right: { value: next, why: `There are ${times} the hits in each second, and each has ${times} the strength: ${P0} ${sign} ${num(k * k)} = ${num(next)}.` },
            wrong: [
              { value: slower ? P0 / k : P0 * k, why: `You counted only one effect. There are ${times} the hits, and each hit also has ${times} the strength.`, mistake: "square-or-root", work: [`${P0} ${sign} ${k} = ${num(slower ? P0 / k : P0 * k)}`] },
              { value: P0, why: "It would stay the same only if nothing changed at the wall. But every hit has changed.", mistake: "one-of-two", work: ["Same atoms, same box, same pressure"] },
              { value: slower ? P0 * k * k : P0 / (k * k), why: `Turned around. ${slower ? "Slower" : "Faster"} atoms push ${slower ? "less" : "more"}.`, mistake: "turned-over", work: [`${P0} ${slower ? "×" : "/"} ${num(k * k)} = ${num(slower ? P0 * k * k : P0 / (k * k))}`] },
              { value: k * k, why: `That is the factor. Apply it to ${P0 === 1 ? "the 1 atmosphere" : `the ${P0} atmospheres`}.`, mistake: "stopped-early", work: [`${k}² = ${num(k * k)}`] },
            ],
            typed: { unit: "atmospheres", hint: "Follow two things: how many hits there are in a second, and how hard each one is." },
            solution: [`An atom at ${times} its speed is back at the wall after ${slower ? `${k} times` : `1/${k} of`} the time. So there are ${times} the hits.`, `Each hit gives ${times} the momentum.`, `Both together: ${P0} ${sign} ${k}² = ${many(next, "atmosphere")}.`],
            sense: `The energy of motion has changed by the same factor, ${slower ? "1/" : ""}${num(k * k)}. Pressure and energy go together.`,
            proof: () => (P0 * wallPush(1e25, 1e-26, slower ? 500 / k : 500 * k)) / wallPush(1e25, 1e-26, 500),
          };
        }
        const [thing, areas, dP, where] = r.pick([["The window of an airplane", [0.08, 0.1, 0.12], [50, 55, 60], "The air in the cabin pushes outward harder than the thin air outside"], ["A suction cup on a glass pane", [0.002, 0.004, 0.005, 0.01], [60, 70, 80], "The air outside pushes harder than the little air that is left under it"], ["The door of a space station", [0.5, 0.8, 1, 1.2], [70, 100], "The air inside pushes outward harder than the empty space outside"], ["The lid of a jam jar", [0.003, 0.004, 0.005], [40, 50, 60], "The air outside pushes harder than the thin air inside"], ["The window of a diving boat", [0.05, 0.1, 0.2], [200, 300, 500], "The water outside pushes harder than the air inside"]] as const);
        const A = r.pick(areas), P = r.pick(dP), F = P * 1000 * A;
        return {
          question: `${thing} has an area of ${A} square meters. ${where}, by ${P},000 pascals. How large is the force on it, in newtons?`,
          right: { value: F, why: `Pressure is force on each square meter, so F = P A = ${num(P * 1000)} × ${A} = ${num(F)} N.` },
          wrong: [
            { value: (P * 1000) / A, why: "You divided. But a larger area is hit by more molecules, so the force grows with the area.", mistake: "turned-over", work: [`${num(P * 1000)} / ${A} = ${num(round((P * 1000) / A))}`] },
            { value: P * 1000, why: "That is the force on a whole square meter. This one is not that large.", mistake: "stopped-early", work: [`${num(P * 1000)} on each square meter`] },
            { value: (P * 1000 * A) / 3, why: "The third is already in the pressure. It came from the three directions when the molecules were counted.", mistake: "rule-everywhere", work: [`${num(P * 1000)} × ${A} / 3 = ${num(F / 3)} N`] },
          ],
          typed: { unit: "N", hint: "P = F/A. Solve it for the force." },
          solution: ["Pressure is the force on each square meter: P = F/A.", `So F = P A = ${num(P * 1000)} × ${A} = ${num(F)} N.`],
          sense: `That is like the weight of ${num(F / 9.8, 2)} kg, and it comes from nothing but tiny hits.`,
          proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) sum += (P * 1000 * A) / 1000; return sum; },
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [gas, density] = r.pick([["Air", 1.2], ["Helium", 0.17], ["Carbon dioxide", 1.8], ["Argon", 1.7], ["Neon", 0.85], ["Hydrogen", 0.085], ["Methane", 0.67], ["Xenon", 5.5]] as const), c = r.pick(gas === "Xenon" || gas === "Carbon dioxide" ? [1, 1.5, 2, 3, 5] : [1, 2, 3, 5, 10, 20, 50]), hot = r.pick([1, 1.1, 1.2, 1.5]), rho = round(density * c, 3), P = Math.round(100 * c * hot), v = Math.sqrt((3 * P * 1000) / rho);
          return {
            question: `${gas} in a closed container presses on the walls with ${pascals(P)}. Each cubic meter of it has a mass of ${num(rho)} kg. How fast do its ${pieces(gas.toLowerCase())} fly, in m/s? (Give the speed whose square is the average of v².)`,
            right: { value: v, why: `P = n m v²/3, so v² = 3 P/(n m) = ${num(round(v * v))}, and the root is ${num(round(v))} m/s.` },
            wrong: [
              { value: v / Math.sqrt(3), why: "The 3 is missing. The molecules fly every way, and only a third of v² counts for one wall.", mistake: "one-direction", work: [`√(${num(P * 1000)} / ${num(rho)}) = ${num(round(v / Math.sqrt(3)))} m/s`] },
              { value: v * v, why: "That is the square of the speed. The root is still missing.", mistake: "stopped-early", work: [`3 × ${num(P * 1000)} / ${num(rho)} = ${num(round(v * v))}`] },
              { value: v / 3, why: "You multiplied by the third instead of 3. P is a third of n m v², so n m v² is three times P.", mistake: "turned-over", work: [`√(${num(P * 1000)} / (3 × ${num(rho)})) = ${num(round(v / 3))} m/s`] },
            ],
            typed: { unit: "m/s", hint: "Write P = n m v²/3 and solve it for v². Then take the root." },
            solution: ["The pressure comes from the hits: P = n m v²/3.", `Solve for v²: 3 × ${num(P * 1000)} / ${num(rho)} = ${num(round(v * v))}.`, `The root is ${num(round(v))} m/s.`],
            sense: v < 340 ? "This is slower than sound in air, 340 m/s, because xenon atoms are so heavy. Sound in xenon is slower still." : `Sound in air goes 340 m/s, and the molecules of air are faster than their sound. ${density < 0.5 ? "This gas is light, so it is much faster still." : ""}`.trim(),
            proof: () => solve((x) => wallPush(rho / 1e-26, 1e-26, x) - P * 1000, 0, 20000),
          };
        }
        if (kind === 1) {
          const [thing, gas, vols, ps] = r.pick([["A party balloon", "helium", [4, 5, 8, 10, 12], [100, 105]], ["A steel bottle", "helium", [10, 20, 40, 50], [5000, 10000, 15000, 20000]], ["A light bulb", "argon", [0.1, 0.15, 0.2], [80, 90]], ["A neon tube", "neon", [0.5, 1, 1.5, 2], [1, 1.5, 2]], ["A bottle for welding", "argon", [10, 20, 40, 50], [10000, 15000, 20000]], ["A small tank", "helium", [2, 3, 5], [300, 500, 800]]] as const);
          const V = r.pick(vols), P = r.pick(ps), U = 1.5 * P * V;
          if (P * V === 1e6) return null;
          return {
            question: `${thing} holds ${V} ${V === 1 ? "liter" : "liters"} of ${gas} at a pressure of ${pascals(P)}. How much energy of motion do its atoms have in all, in joules? (A liter is a thousandth of a cubic meter.)`,
            right: { value: U, why: `P V = (2/3) U, so U = 1.5 × P V = 1.5 × ${num(P * V)} = ${num(U)} J.` },
            wrong: [
              { value: P * V, why: "That is P V. The energy of motion is one and a half times as much, because the wall feels only one of three directions.", mistake: "one-direction", work: [`${num(P * 1000)} × ${num(V / 1000)} = ${num(P * V)} J`] },
              { value: (2 * P * V) / 3, why: "The fraction is turned over. P V is two thirds of the energy, so the energy is more than P V.", mistake: "turned-over", work: [`2/3 × ${num(P * V)} = ${num((2 * P * V) / 3)} J`] },
              { value: 3 * P * V, why: "That would be right for light. For atoms P V is two thirds of the energy, not one third.", mistake: "light-as-atoms", work: [`3 × ${num(P * V)} = ${num(3 * P * V)} J`] },
            ],
            typed: { unit: "J", hint: "P V = (2/3) U. Turn the pressure into pascals and the volume into cubic meters." },
            solution: ["Pressure times volume is two thirds of all energy of motion: P V = (2/3) U.", `P V = ${num(P * 1000)} × ${num(V / 1000)} = ${num(P * V)} J.`, `U = (3/2) × ${num(P * V)} = ${num(U)} J.`],
            sense: U > 1e5 ? "That is a lot of energy in a small bottle. It is one reason why such bottles must never break." : `It would lift a 1 kg bag of sugar by ${num(U / 9.8, 2)} m, and it is hidden in the flight of the atoms.`,
            // Another way: give the atoms a mass and a speed that make this pressure, and add up their energies.
            proof: () => { const rho = 1, v = solve((x) => wallPush(rho / 1e-26, 1e-26, x) - P * 1000, 0, 1e6); return ((rho * V) / 1000) * 0.5 * v * v; },
          };
        }
        const a = r.pick([2, 3, 1.5, 0.5]), b = r.pick([1, 2, 3, 0.5, 4]), c = r.pick([1, 2, 4, 5, 0.5]), f = (a * a * b) / c, P0 = r.pick([1, 2, 3, 6]);
        if ((b === 1 && c === 1) || Math.abs(f - 1) < 0.05) return null;
        const say = (x: number, word: string) => (x === 1 ? `the same ${word}` : x < 1 ? `half the ${word}` : `${x} times the ${word}`);
        return {
          question: `A box of gas has a pressure of ${P0} ${P0 === 1 ? "atmosphere" : "atmospheres"}. Another box has ${say(b, "number of atoms")} of the same kind and ${say(c, "volume")}, and its atoms fly at ${say(a, "speed")}. What is the pressure there, in atmospheres?`,
          right: { value: P0 * f, why: `P goes with n v², and n = N/V. The factor is ${num(b)} / ${num(c)} × ${num(a)}² = ${num(f)}.` },
          wrong: [
            { value: (P0 * a * b) / c, why: "You took the speed once. Faster atoms hit harder and also more often, so the speed counts squared.", mistake: "square-or-root", work: [`${num(b)} / ${num(c)} × ${num(a)} = ${num((a * b) / c)}`] },
            ...(c === 1 ? [] : [{ value: P0 * a * a * b * c, why: "You let more space give more pressure. In a larger box the same atoms hit each piece of wall less often.", mistake: "turned-over", work: [`${num(b)} × ${num(c)} × ${num(a)}² = ${num(a * a * b * c)}`] }, { value: P0 * a * a * b, why: "The volume was left out. What counts is how many atoms there are in each cubic meter.", mistake: "crowded-is-more", work: [`${num(b)} × ${num(a)}² = ${num(a * a * b)}`] }]),
            ...(b === 1 ? [] : [{ value: (P0 * a * a) / c, why: "The number of atoms was left out. Each of them brings its own hits.", mistake: "one-of-two", work: [`${num(a)}² / ${num(c)} = ${num((a * a) / c)}`] }]),
          ],
          typed: { unit: "atmospheres", hint: "P = n m v²/3, and n is the number of atoms divided by the volume. Follow each change by itself." },
          solution: [`Number: the hits change by the factor ${num(b)}.`, `Volume: n = N/V, so the factor is 1 / ${num(c)} = ${num(1 / c)}.`, `Speed: it counts squared, so the factor is ${num(a)}² = ${num(a * a)}.`, `Together ${num(b)} × ${num(1 / c)} × ${num(a * a)} = ${num(f)}, and ${P0} × ${num(f)} = ${many(P0 * f, "atmosphere")}.`],
          sense: "Do it one change at a time, and each step can be checked: more atoms push more, more space pushes less, more speed pushes much more.",
          proof: () => (P0 * wallPush((1e25 * b) / c, 1e-26, 400 * a)) / wallPush(1e25, 1e-26, 400),
        };
      }
      if (r.chance(0.55)) {
        const [lead, kind, tail, wall, n, unit, m, v, bounce] = r.pick([
          ["The solar wind blows at the Moon", "million protons", "The Moon swallows all that hit it. A proton has 1.67 × 10⁻²⁷ kg.", "the side that faces the wind", [4, 5, 6, 8, 10, 20], 1e6, 1.67e-27, [350, 400, 450, 500, 700], false],
          ["Far from the Sun, the solar wind meets the flat shield of a space probe", "million protons", "Suppose that the shield throws them straight back. A proton has 1.67 × 10⁻²⁷ kg.", "the shield", [1, 2, 3], 1e6, 1.67e-27, [350, 400, 450, 500], true],
          ["A space station runs into the last thin air", "hundred million million oxygen atoms", "They stick to its front wall. An oxygen atom has 2.66 × 10⁻²⁶ kg.", "that wall", [1, 2, 3, 5, 8], 1e14, 2.66e-26, [7.7], false],
          ["In a laboratory a beam of atoms meets a wall", "million million atoms", "They stick to the wall. Each has 6.6 × 10⁻²⁶ kg.", "the wall", [20, 50, 80, 100], 1e12, 6.6e-26, [0.5, 0.6, 0.8, 1], false],
        ] as const);
        const count = r.pick(n), speed = r.pick(v), P = (bounce ? 2 : 1) * count * unit * m * (speed * 1000) ** 2, large = P > 1e-6, scale = large ? 1e-6 : 1e-9, name = large ? "millionths of a pascal" : "billionths of a pascal";
        return {
          question: `${lead}. In each cubic meter there are ${count} ${kind}, and all of them come straight at it at ${speed} km/s. ${tail} How large is the pressure on ${wall}, in ${name}?`,
          right: { value: P / scale, why: `They all come from one side, so there is no third. Each second n v of them arrive on a square meter, and each gives ${bounce ? "2 m v" : "m v"}: P = ${bounce ? "2 " : ""}n m v² = ${num(round(P))} Pa.` },
          wrong: [
            { value: P / 3 / scale, why: "The third belongs to a gas that flies every way. Here all of them come straight at the wall.", mistake: "rule-everywhere", work: [`${four(P)} / 3 = ${num(round(P / 3))} Pa`] },
            { value: (bounce ? P / 2 : P * 2) / scale, why: bounce ? "They are thrown back. First their momentum is stopped, and then it is given to them the other way, so it counts twice." : "The factor 2 belongs to a bounce. These stay where they hit, so the wall gets their momentum only once.", mistake: bounce ? "one-of-two" : "rule-everywhere", work: [bounce ? `n m v² = ${num(round(P / 2))} Pa` : `2 n m v² = ${num(round(2 * P))} Pa`] },
            { value: (bounce ? P / 4 : P / 2) / scale, why: "You took ½ n m v². That is the energy in each cubic meter, not the push.", mistake: "stopped-early", work: [`½ n m v² = ${num(round(bounce ? P / 4 : P / 2))} Pa`] },
          ],
          typed: { unit: name, hint: "How many arrive on one square meter in a second? All of those within v meters. And how much momentum does each one bring?" },
          solution: [`In one second everything within ${num(speed * 1000)} m reaches the wall. On each square meter that is n v = ${num(round(count * unit))} × ${num(speed * 1000)} = ${num(round(count * unit * speed * 1000))} particles.`, `Each of them ${bounce ? "turns around, so it gives 2 m v" : "stops there, so it gives m v"} = ${num(round((bounce ? 2 : 1) * m * speed * 1000))} kg·m/s.`, `Multiply: P = ${num(round(P))} Pa, or ${num(round(P / scale))} ${name}.`, "There is no 1/3 and no 1/2, since none of them flies another way."],
          sense: "Ordinary air pushes tens of millions of times harder, or more. Still, such a tiny push slowly brings satellites down and bends the tails of comets.",
          // Another way: line the particles up in front of the wall, let one second pass, and count what has arrived.
          proof: () => { const far = 2 * speed * 1000, parts = 10000, each = (count * unit * far) / parts; let push = 0; for (let i = 0; i < parts; i++) if (((i + 0.5) / parts) * far < speed * 1000) push += each * (m * speed * 1000 - (bounce ? -m * speed * 1000 : 0)); return push / scale; },
        };
      }
      const L = r.pick([0.1, 0.2, 0.25, 0.3, 0.5, 1]), [gas, m] = r.pick([["nitrogen", 4.65], ["oxygen", 5.31], ["argon", 6.63], ["helium", 0.665], ["neon", 3.35]] as const), v = r.pick(m < 1 ? [1000, 1200, 1400] : [300, 400, 500, 600]), N = r.pick([1, 2, 3, 5, 6]), F = (N * 1e23 * m * 1e-26 * v * v) / L;
      return {
        question: `Imagine a box with two walls ${L} m apart. ${N} × 10²³ ${pieces(gas)} of ${gas} fly straight back and forth between these two walls, all at ${num(v)} m/s, and bounce without loss. Each has a mass of ${m} × 10⁻²⁶ kg. How large is the force on one of the two walls, in newtons?`,
        right: { value: F, why: `Each of them comes back to the same wall after 2 L/v and gives 2 m v each time. That is m v²/L, and for all of them ${num(round(F))} N.` },
        wrong: [
          { value: 2 * F, why: `You let each one come back after ${L} m. But it has to fly to the other wall and back, twice that far.`, mistake: "one-of-two", work: [`Time between hits taken as L/v = ${num(L / v)} s`, `2 m v² / L for each, ${num(round(2 * F))} N in all`] },
          { value: F / 3, why: "The third belongs to a gas that flies every way. Here all of them move along this one line.", mistake: "rule-everywhere", work: [`${four(F)} / 3 = ${num(round(F / 3))} N`] },
          { value: F / 2, why: "A bounce counts twice: the m v that comes in is stopped, and then it goes out the other way.", mistake: "one-of-two", work: [`m v for each hit, ${num(round(F / 2))} N in all`] },
        ],
        typed: { unit: "N", hint: "Follow one of them. How long until it hits the same wall again? How much momentum does it give each time?" },
        solution: [`Follow one of them. To hit the same wall again it flies there and back, ${num(2 * L)} m. That takes ${num(2 * L)} / ${num(v)} = ${num(round((2 * L) / v))} s, so it hits ${four(v / (2 * L))} times a second.`, `Each time its momentum turns around, which gives 2 m v = ${four(2 * m * 1e-26 * v)} kg·m/s.`, `Force is momentum per second: ${four(v / (2 * L))} × ${four(2 * m * 1e-26 * v)} = ${num(round(F / (N * 1e23)))} N from each one.`, `For ${N} × 10²³ of them that is ${num(round(F))} N.`],
        sense: "In a real gas only a third of the motion goes this way, and that is how the 3 gets into P V = N m v²/3.",
        proof: () => { const flights = 4000; let t = 0, given = 0; for (let i = 0; i < flights; i++) { t += L / v; if (i % 2) given += 2 * m * 1e-26 * v; } return (N * 1e23 * given) / t; },
      };
    },
  },
  {
    id: "quick-squeeze", name: "A quick squeeze heats",
    spot: "A gas is pressed together or let out quickly, or in a thick coat, and the question is how the pressure or the temperature changes. Often γ is given.",
    teach: [
      "Hold a racket still, and a ball comes back from it as fast as it came. Swing the racket toward the ball, and it comes back faster. Draw the racket away, and it comes back slower. A piston that moves in is a racket that moves toward trillions of molecules. Every one that meets it leaves a little faster. That is what heating by squeezing is.",
      "Now count what this does to the pressure. In half the space the walls are hit twice as often, just from crowding. That is the whole story if you go slowly, so that the extra heat can leak out. If you are quick, the molecules are faster as well, and the pressure rises by more than two.",
      "How much more is what γ tells: P V^γ stays the same. Squeeze to 1/k of the space, and the pressure grows k to the power γ. A factor k of that is crowding. The rest, k to the power γ − 1, is warming.",
      "Single atoms can only fly, so all the work goes into flight, and γ is large, 5/3. Molecules of air also spin, and that takes a part of the work without pushing on the wall. So γ is only 1.4.",
    ],
    see: {
      demo: { plot: "squeeze" },
      guess: "The space for the air goes down to a tenth. In a slow squeeze the pressure becomes 10 times as large. How much will it be in a quick one? And how hot will air get that was at 20 °C? Guess both, then move the slider to 0.1.",
      saw: "The pressure is 25 times as large, not 10, and the air is at 463 °C. Check it in kelvins: from 293 to 736 K is a factor of 2.5, and 10 × 2.5 = 25. Crowding times warming gives the pressure.",
    },
    plan: [
      "Is there time for heat to leave? Yes: P V stays the same. No: P V^γ stays the same.",
      "Write the squeeze as a factor k, old volume divided by new.",
      "Pressure: times k to the power γ.",
      "Absolute temperature: times k to the power γ − 1, which is the pressure factor divided by k.",
      "Check the direction: squeezed gets hotter, let out gets colder.",
    ],
    say: {
      ask: "Why does the air that comes out of a tire valve feel cold?",
      points: ["Inside the tire the air is squeezed together", "When it comes out, it pushes the outside air away and spreads", "Molecules that bounce off something that moves away come back slower", "There is no time for heat to come in, so the air is colder"],
      model: "Inside the tire the air is under high pressure. When it rushes out, it spreads and pushes the air outside away. That is work, and it has to come from the motion of its own molecules. They bounce off something that moves away from them, so they get slower. It happens too quickly for heat to flow in. Slower molecules mean a lower temperature, so the air feels cold.",
    },
    step: "A squeeze with no escape",
    before: { lesson: "work", what: "that work done on something becomes its energy" },
    make: (r, level): Made | null => {
      /** Things that are squeezed: name, γ, γ as it is written, and the shares it stands for. */
      const [gas, gamma, shown] = r.pick([["Air", 1.4, "1.4"], ["Air", 1.4, "1.4"], ["Helium", 5 / 3, "5/3"], ["Argon", 5 / 3, "5/3"], ["Hydrogen", 1.4, "1.4"], ["Methane", 1.3, "1.3"]] as const), share = gamma - 1;
      if (level === 1) {
        if (r.chance(0.25)) {
          const [story, out] = r.pick([["Air rushes out of a bicycle tire when you press the valve", true], ["In an engine the hot gas drives a piston outward", true], ["Compressed gas streams out of a spray can", true], ["You pump up a football with quick strokes. Think of the air inside the pump during a stroke", false], ["Damp air rises quickly along a mountain and spreads, since the pressure is lower up there", true], ["Air sinks quickly from a mountain into the valley, where the pressure is higher", false], ["A diesel engine presses air into a small space in a hundredth of a second", false], ["Champagne is opened, and the gas in the neck of the bottle spreads out with a bang", true]] as const);
          return {
            question: `${story}. What happens to the temperature of this gas, and why?`,
            right: { text: out ? "It falls, because the gas does work as it spreads" : "It rises, because work is done on the gas", value: out ? "down" : "up", why: out ? "Its molecules bounce off something that moves away, and they come back slower. The gas pays for the work with their motion." : "Its molecules bounce off something that comes closer, and they come back faster. The work goes into their motion." },
            wrong: [
              { text: out ? "It rises, because the gas rubs against everything it passes" : "It rises, but only because of the rubbing", value: "rub", why: out ? "The rubbing is small. A gas that spreads quickly gets colder, and rubbing cannot do that." : "Rubbing adds a little. The air itself gets hot, even far from any moving part.", mistake: "only-rubbing" },
              { text: "It stays the same, because nobody heats or cools it", value: "same", why: "No heat flows, that is true. But work is energy as well, and here work is done.", mistake: "slow-rule" },
              { text: out ? "It rises, because the gas gets more room to move" : "It falls, because the molecules have less room to move", value: out ? "room" : "less", why: "Room alone does not change the speed of anything. What changes it is a wall that moves.", mistake: "turned-over" },
            ],
            solution: [`Ask which way the wall of the gas moves. Here it moves ${out ? "away" : "inward"}.`, `Molecules that bounce off it come back ${out ? "slower" : "faster"}, like a ball from a racket that is ${out ? "drawn back" : "swung forward"}.`, `${out ? "Slower" : "Faster"} molecules mean a ${out ? "lower" : "higher"} temperature, and it happens too quickly for heat to make up for it.`],
            sense: out ? "This is how clouds form and how refrigerators cool." : "The far end of a pump gets warm for the same reason.",
            proof: () => { let v = 500; const wall = out ? 1 : -1; let gap = 1; for (let i = 0; i < 50; i++) { gap += wall * 0.005; v -= 2 * wall * 0.5; } return gap > 1 === v < 500 ? (v > 500 ? "up" : "down") : "?"; },
          };
        }
        const k = r.pick([2, 3, 4, 5, 8, 10, 12, 15, 20]), P0 = r.pick([1, 1.5, 2, 3]), up = round(k ** gamma, 3), P = P0 * up;
        return {
          question: `${gas}, with γ = ${shown}, is at ${P0} ${P0 === 1 ? "atmosphere" : "atmospheres"} and is squeezed quickly into 1/${k} of its space. No heat gets out. What is the pressure then, in atmospheres? (${k} to the power ${shown} is ${num(up)}.)`,
          right: { value: P, why: `P V^γ stays the same, so the pressure grows by ${k} to the power ${shown}: ${P0} × ${num(up)} = ${num(P)}.` },
          wrong: [
            { value: P0 * k, why: "That is the slow rule. It would be right if the heat could leak out while you squeeze. Here the gas also gets hot.", mistake: "slow-rule", work: [`${P0} × ${k} = ${num(P0 * k)}`] },
            { value: P0 * k * gamma, why: "You multiplied by γ. It is a power, not a factor.", mistake: "wrong-power", work: [`${P0} × ${k} × ${shown} = ${num(P0 * k * gamma)}`] },
            { value: P0 * k ** share, why: `You took γ − 1. That gives the factor for the temperature. The pressure has the crowding in it as well.`, mistake: "wrong-power", work: [`${num(up)} / ${k} = ${four(up / k)}`, `${P0} × ${four(up / k)} = ${num((P0 * up) / k)}`] },
            { value: P0 / up, why: "You let the pressure fall. Less space must give more pressure.", mistake: "turned-over", work: [`${P0} / ${num(up)} = ${num(P0 / up)}`] },
          ],
          typed: { unit: "atmospheres", hint: "P V^γ stays the same. V gets smaller by the factor given. What must P do?" },
          solution: ["No heat gets out, so P V^γ stays the same.", `V becomes 1/${k}, so V^γ becomes 1/${num(up)}, and P grows by the factor ${num(up)}.`, `${P0} × ${num(up)} = ${many(P, "atmosphere")}.`],
          sense: `A slow squeeze would give ${num(P0 * k)}. The other factor, ${num(k ** share)}, comes from the heat.`,
          proof: () => P0 * squeezed(share, k).pressure,
        };
      }
      if (level === 2) {
        const T0 = r.pick([280, 290, 300, 310, 320]), out = r.chance(0.35), k = out ? r.pick([2, 3, 4, 5, 6]) : r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 18, 20]), press = round(k ** gamma, 3), heat = round(press / k, 4), T = out ? T0 / heat : T0 * heat, start = T0 - 273;
        const [story, tail] = out ? r.pick([["spreads quickly", "of its first volume"], ["quickly pushes a piston out until it takes up", "of its first volume"]] as const) : r.pick([["is squeezed quickly into", "of its space"], ["is pressed by a fast piston into", "of its space"]] as const);
        const way = out ? `${story === "spreads quickly" ? "spreads quickly to" : story} ${k} times its first volume` : `${story} 1/${k} ${tail}`;
        if (r.chance(0.6)) return {
          question: `${gas}, with γ = ${shown}, starts at ${start} °C and ${way}. No heat gets in or out. What is its temperature then, in kelvins? (${k} to the power ${shown} is ${num(press)}, and 0 °C is 273 K.)`,
          right: { value: T, why: `The temperature changes by ${k} to the power γ − 1, which is ${num(press)} / ${k} = ${four(heat)}. So ${T0} ${out ? "/" : "×"} ${four(heat)} = ${num(T)} K.` },
          wrong: [
            { value: T0, why: "You let the temperature stay the same. That needs a slow change, with time for heat to flow.", mistake: "slow-rule", work: [`${start} + 273 = ${T0} K`] },
            { value: out ? T0 / press : T0 * press, why: `That factor belongs to the pressure. A factor of ${k} in it is only the ${out ? "thinning" : "crowding"}. Divide it out.`, mistake: "wrong-power", work: [`${T0} ${out ? "/" : "×"} ${num(press)} = ${num(out ? T0 / press : T0 * press)} K`] },
            { value: out ? start / heat + 273 : start * heat + 273, why: "You used the factor on the Celsius degrees. It belongs to the temperature counted from absolute zero.", mistake: "celsius", work: [`${start} ${out ? "/" : "×"} ${four(heat)} = ${num(out ? start / heat : start * heat)} °C`, `and 273 more: ${num(out ? start / heat + 273 : start * heat + 273)} K`] },
            { value: out ? T0 * heat : T0 / heat, why: out ? "It got the wrong way around. A gas that spreads and pushes something away gets colder." : "It got the wrong way around. A gas that is squeezed gets hotter.", mistake: "turned-over", work: [`${T0} ${out ? "×" : "/"} ${four(heat)} = ${num(out ? T0 * heat : T0 / heat)} K`] },
          ],
          typed: { unit: "K", hint: `Of the pressure factor ${num(press)}, a factor of ${k} comes from the ${out ? "thinning" : "crowding"}. What is left is the temperature.` },
          solution: [`Count from absolute zero: ${start} + 273 = ${T0} K.`, `The pressure ${out ? "falls" : "grows"} by ${k} to the power ${shown}, a factor of ${num(press)}.`, `P V goes with the temperature. V ${out ? "grows" : "shrinks"} by a factor of ${k}, so T ${out ? "falls" : "grows"} by a factor of ${num(press)} / ${k} = ${four(heat)}.`, `${T0} ${out ? "/" : "×"} ${four(heat)} = ${num(T)} K, which is ${num(round(T - 273))} °C.`],
          sense: out ? "This is how gases are made liquid: let them spread again and again." : T > 500 ? "Hot enough to light diesel fuel, which catches fire at about 210 °C, without any spark." : "You would burn your fingers on it, and nobody has used a flame.",
          proof: () => T0 * squeezed(share, out ? 1 / k : k).energy,
        };
        const nice = r.pick([8, 27, 64] as const), root = Math.round(Math.cbrt(nice)), P0 = r.pick([1, 2, 3, 4]), single = r.pick(["Helium", "Argon", "Neon"]), up = root ** 5, squeeze = r.chance(0.6);
        // Hundreds of atmospheres are real in laboratories. Beyond that no gas is thin any more.
        if (squeeze && P0 * up > 500) return null;
        return {
          question: `${single}, with γ = 5/3, has a pressure of ${P0} ${P0 === 1 ? "atmosphere" : "atmospheres"}. ${squeeze ? `It is squeezed quickly until the pressure is ${many(P0 * up, "atmosphere")}` : `Then it spreads quickly until the pressure is only 1/${num(up)} of that`}. How large is its volume then, compared with the first volume? (${root} to the power 5 is ${num(up)}, and ${root} to the power 3 is ${nice}.)`,
          right: { value: squeeze ? 1 / nice : nice, why: `The volume factor to the power 5/3 must be ${num(up)}. That is ${nice}, since ${nice} to the power 1/3 is ${root} and ${root}⁵ = ${num(up)}. So ${squeeze ? `1/${nice} of the space` : `${nice} times the space`}.` },
          wrong: [
            { value: squeeze ? 1 / up : up, why: "That is the slow rule, P V = constant. In a quick change the temperature takes part, so less change of volume is enough.", mistake: "slow-rule", work: [`Pressure ${squeeze ? "×" : "/"} ${num(up)}, volume ${squeeze ? "/" : "×"} ${num(up)}`] },
            { value: squeeze ? nice : 1 / nice, why: `The factor ${nice} is right, but it goes the other way. ${squeeze ? "More pressure means less space" : "Less pressure means more space"}.`, mistake: "turned-over", work: [`${num(up)} to the power 3/5 = ${nice}`] },
            { value: squeeze ? 5 / (3 * up) : (up * 3) / 5, why: "You multiplied or divided by γ. It is a power, so you have to take the root that goes with it.", mistake: "wrong-power", work: [squeeze ? `5/3 / ${num(up)} = ${num(5 / 3 / up)}` : `${num(up)} / (5/3) = ${num((up * 3) / 5)}`] },
          ],
          typed: { unit: "× the first volume", hint: "P V^γ stays the same. Which number to the power 5/3 gives the pressure factor? Take the third root first, then the fifth power." },
          solution: ["No time for heat to flow, so P V^γ stays the same, with γ = 5/3.", `The pressure ${squeeze ? "grows" : "falls"} by a factor of ${num(up)}. So V to the power 5/3 must ${squeeze ? "fall" : "grow"} by a factor of ${num(up)}.`, `Try ${nice}: its third root is ${root}, and ${root} to the power 5 is ${num(up)}. That fits.`, `So the volume is ${squeeze ? `1/${nice} = ${num(1 / nice)}` : nice} times the first one.`],
          sense: `The temperature has ${squeeze ? "grown" : "fallen"} by ${num(up)} / ${nice} = ${num(up / nice)}, so the pressure needed less change of volume than in a slow squeeze.`,
          proof: () => { const factor = solve((x) => squeezed(2 / 3, x).pressure - up, 1.01, 200); return squeeze ? 1 / factor : factor; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const k = r.pick([2, 3, 4, 5, 6, 8, 10]), P0 = r.pick([1, 1.5, 2, 2.5]), up = round(k ** gamma, 3), heat = up / k, ask = r.chance(0.6), T0 = r.pick([290, 295, 300]);
        return {
          question: `${gas}, with γ = ${shown}, is at room temperature, ${T0} K, and at ${P0} ${P0 === 1 ? "atmosphere" : "atmospheres"}. It is squeezed quickly to 1/${k} of its space, and the piston is locked. Then you wait until the gas has cooled down to room temperature again. (${k} to the power ${shown} is ${num(up)}.) ${ask ? "What is the pressure in the end, in atmospheres?" : "By how many atmospheres does the pressure fall while it cools?"}`,
          right: { value: ask ? P0 * k : P0 * (up - k), why: ask ? `In the end only the space has changed, and the temperature is the old one. So P V is the same as at the start: ${P0} × ${k} = ${num(P0 * k)}.` : `Right after the squeeze it is ${P0} × ${num(up)} = ${num(P0 * up)}. Cold again it is ${P0} × ${k} = ${num(P0 * k)}. The difference is ${num(P0 * (up - k))}.` },
          wrong: [
            { value: P0 * up, why: ask ? "That is the pressure right after the squeeze, while the gas is still hot. As it cools, the pressure falls." : "That is the pressure right after the squeeze. The question is by how much it falls afterwards.", mistake: "stopped-early", work: [`${P0} × ${num(up)} = ${num(P0 * up)}`] },
            { value: ask ? P0 : P0 * up - P0, why: ask ? "The temperature is back, but the space is not. The gas is still crowded." : "The gas does not go back to its first pressure. It is still locked into the small space.", mistake: "one-of-two", work: [ask ? "Same temperature, same pressure" : `${num(P0 * up)} − ${P0} = ${num(P0 * up - P0)}`] },
            { value: ask ? P0 * heat : P0 * k, why: ask ? "That factor is the one for the temperature, and the temperature has gone back to the old value." : "That is the pressure at the end, not how much it has fallen.", mistake: ask ? "wrong-power" : "stopped-early", work: [ask ? `${P0} × ${four(heat)} = ${num(P0 * heat)}` : `${P0} × ${k} = ${num(P0 * k)}`] },
          ],
          typed: { unit: "atmospheres", hint: "Make three snapshots: before, right after the squeeze, and at the end. Which things are the same in the first and the last one?" },
          solution: ["Three snapshots help: before, just squeezed, cooled down.", `Just squeezed, with no heat lost: ${P0} × ${num(up)} = ${num(P0 * up)} atmospheres, and the gas is ${num(heat)} times as hot as before, ${num(round(T0 * heat))} K.`, `Cooled down: the temperature is ${T0} K again and the space is 1/${k}. So the pressure is ${P0} × ${k} = ${many(P0 * k, "atmosphere")}.`, ...(ask ? [] : [`It has fallen by ${num(P0 * up)} − ${num(P0 * k)} = ${many(P0 * (up - k), "atmosphere")}.`])],
          sense: "Whoever pumps up a tire knows it: an hour later the pressure is lower, though no air has escaped.",
          // Another way: squeeze in small steps, then take away the extra energy bit by bit.
          proof: () => { const s = squeezed(share, k); let u = s.energy; const hot = u; while (u > 1.0001) u -= (u - 1) / 50; const end = s.pressure * (u / hot); return P0 * (ask ? end : s.pressure - end); },
        };
      }
      if (kind === 1) {
        const loss = r.pick([0.5, 1, 1.5, 2]), T0 = r.pick([280, 285, 290, 295, 300]), [story, sign] = r.pick([["A parcel of dry air rises along a hill and spreads. Its pressure falls", -1], ["Dry air sinks from a pass into a valley. Its pressure grows", 1], ["The air in a sealed cabin is let out a little, quickly. The pressure falls", -1], ["In a wind tunnel the air speeds up and spreads. Its pressure falls", -1]] as const), drop = (0.4 / 1.4) * (loss / 100) * T0;
        return {
          question: `${story} by ${loss} percent, too quickly for heat to flow. The air was at ${T0} K, and for air γ = 1.4. By about how many kelvins does its temperature ${sign < 0 ? "fall" : "rise"}?`,
          right: { value: drop, why: `One percent of pressure goes with 1/1.4 = 0.714 percent of volume. P V changes by the difference, 0.286 percent, and so does the temperature. For ${loss} percent that is ${num(0.2857 * loss)} percent of ${T0} K, or ${num(round(drop))} K.` },
          wrong: [
            { value: (loss / 100) * T0, why: "You let the temperature change as much as the pressure. That is right only when the volume stays the same. Here the air also spreads or shrinks.", mistake: "one-of-two", work: [`${loss} percent of ${T0} K = ${num((loss / 100) * T0)} K`] },
            { value: 0.4 * (loss / 100) * T0, why: `The power γ − 1 = 0.4 belongs to a change of volume. Here ${loss} percent is the change of the pressure.`, mistake: "wrong-power", work: [`0.4 × ${loss} = ${num(0.4 * loss)} percent`, `of ${T0} K that is ${num(0.4 * (loss / 100) * T0)} K`] },
            { value: (0.4 / 1.4) * (loss / 100) * (T0 - 273), why: "You took the percent of the Celsius degrees. Count from absolute zero.", mistake: "celsius", work: [`${num(0.2857 * loss)} percent of ${T0 - 273} = ${num((0.4 / 1.4) * (loss / 100) * (T0 - 273))}`] },
          ],
          typed: { unit: "K", hint: "For small changes: P by γ percent when V changes by one percent. And the temperature goes with P V." },
          solution: [`In a quick change the volume changes by 1/γ percent for each percent of pressure, the other way: ${loss} / 1.4 = ${four(loss / 1.4)} percent.`, `The temperature goes with P V. So it changes by ${loss} − ${four(loss / 1.4)} = ${num(loss - loss / 1.4)} percent.`, `Of ${T0} K that is ${num(round(drop))} K.`],
          sense: "Air that rises 100 m loses about 1.2 percent of its pressure and gets about 1 degree colder. That is why it is cool on mountains.",
          proof: () => { const target = 1 + (sign * loss) / 100, k = solve((x) => squeezed(0.4, x).pressure - target, 0.8, 1.2); return Math.abs(squeezed(0.4, k).energy - 1) * T0; },
        };
      }
      const small = r.pick([0.001, 0.002, 0.005, 0.01, 0.02, 0.05]), [medium, g, text] = r.pick([["air", 1.4, "1.4"], ["helium", 5 / 3, "5/3"], ["carbon dioxide", 1.3, "1.3"], ["argon", 5 / 3, "5/3"]] as const), P0 = r.pick([100000, 80000, 200000]), dP = (g * small * P0) / 100;
      return {
        question: `A loud sound runs through ${medium}. In a crest of the wave the gas is squeezed by ${small} percent, and there is no time for heat to get away. The pressure at rest is ${num(P0)} pascals, and γ = ${text}. By how many pascals is the pressure higher in the crest?`,
        right: { value: dP, why: `One percent less space gives γ percent more pressure. So ${small} percent gives ${num(g * small)} percent of ${num(P0)}, which is ${num(dP)} Pa.` },
        wrong: [
          { value: (small * P0) / 100, why: "That is the slow rule. Newton himself worked out the speed of sound with it and got a value that was too small. Sound is too quick for heat to leave.", mistake: "slow-rule", work: [`${small} percent of ${num(P0)} = ${num((small * P0) / 100)} Pa`] },
          { value: ((g - 1) * small * P0) / 100, why: "γ − 1 is what the temperature changes by. The pressure also has the crowding in it.", mistake: "wrong-power", work: [`${num(g - 1)} × ${num((small * P0) / 100)} = ${num(((g - 1) * small * P0) / 100)} Pa`] },
          { value: g * small * P0, why: "You forgot that a percent is a hundredth.", mistake: "stopped-early", work: [`${text} × ${small} × ${num(P0)} = ${num(round(g * small * P0))}`] },
        ],
        typed: { unit: "Pa", hint: "For a small squeeze: one percent less volume, γ percent more pressure." },
        solution: ["Sound squeezes and stretches a gas hundreds of times a second. Heat has no time to leave.", `So P V^γ stays the same, and ${small} percent less volume means γ × ${small} = ${num(g * small)} percent more pressure.`, `${num(g * small)} percent of ${num(P0)} Pa is ${num(dP)} Pa.`],
        sense: "Ordinary talk changes the pressure by about 0.02 Pa. At 20 Pa and more it begins to hurt.",
        proof: () => (squeezed(g - 1, 1 / (1 - small / 100)).pressure - 1) * P0,
      };
    },
  },
  {
    id: "light-as-gas", name: "Light pushes too",
    spot: "Photons in a box, sunlight on a mirror, the inside of a star. The energy of light is given and its pressure is asked, or the other way around.",
    teach: [
      "Send a stream of water against a wall and the wall is pushed. Light does the same, only so weakly that you never feel it. In space you do notice it: the sail of a probe is slowly pushed away from the Sun by nothing but sunlight.",
      "A photon of energy E brings the momentum E/c. If a black wall swallows it, the wall gets just that. If a mirror throws it back, the wall gets it twice, as with any ball that bounces.",
      "Now fill a box with light flying every way. Count as for atoms: the pressure is a third of n times the average of p v. For a photon p v is (E/c) × c = E. So the pressure is one third of the energy in each cubic meter, P V = U/3. For slow atoms p v is m v², twice the energy of motion, and there it was two thirds.",
      "So for the same energy light pushes half as hard, and it is softer to squeeze: γ − 1 is 1/3, so γ is 4/3. When you squeeze it, each photon gains energy as it bounces off the wall that comes in, like an atom does.",
    ],
    see: {
      demo: { plot: "gammasqueeze" },
      guess: "Set γ to 1.33, which is light, and squeeze it quickly to a tenth of its space. Will the pressure be higher or lower than for single atoms, with γ = 1.67? Write down both numbers.",
      saw: "Light goes up to 21 times the pressure, single atoms to 47 times. Both are more than the 10 of a slow squeeze. Light is the softer gas. A star that is held up by light alone gives way almost as easily as it resists, and that makes the heaviest stars unsteady.",
    },
    plan: [
      "Is it a beam or a box? A beam comes from one side, in a box light flies every way.",
      "Beam: the momentum in each second is the power divided by c. A mirror doubles it.",
      "Box: P V = U/3.",
      "Quick squeeze: the same rules as for a gas, with γ = 4/3.",
      "Compare with a gas of atoms that has the same energy: there it would be two thirds.",
    ],
    say: {
      ask: "Why does light push only half as hard as a gas of atoms with the same energy?",
      points: ["A wall feels momentum times speed", "For a slow atom that is m v², twice its energy of motion", "A photon has the momentum E/c and the speed c, so the product is E", "So light gives one third of the energy as pressure, and atoms give two thirds"],
      model: "What a wall feels is how much momentum arrives in a second, so the momentum of each hit times the speed. For an atom that is m v times v, and that is twice its energy ½ m v². For a photon the momentum is only E over c, times the speed c gives just E. So with the same energy in the box, the atoms push twice as hard as the light.",
    },
    step: "A gas made of light",
    make: (r, level): Made | null => {
      /** Photons that fly every way: direction by direction, so many hits, each with twice the momentum toward the wall. */
      const lightPush = (energy: number) => area((c) => (energy / 2) * (LIGHT * c) * ((2 * c) / LIGHT), 0, 1, 400);
      if (level === 1) {
        if (r.chance(0.45)) {
          const [place, U, V, unit] = r.pick([["A box with perfect mirrors for walls", r.pick([6, 9, 12, 15, 30]), r.pick([1, 2, 3, 5]), ""], ["A white-hot furnace", r.pick([3, 6, 9, 12]), r.pick([1, 2, 4]), "thousandths of a joule"], ["A piece of a hot star", r.pick([6, 9, 12, 24, 30]), r.pick([1, 2, 5]), "million joules"], ["A small room of mirrors, just after a flash,", r.pick([3, 6, 12, 18]), r.pick([1, 2, 4]), "joules"]] as const), P = U / V / 3, name = unit === "" ? "joules" : unit, ask = unit === "thousandths of a joule" ? "thousandths of a pascal" : unit === "million joules" ? "millions of pascals" : "pascals";
          if (P === 1) return null;
          return {
            question: `${place} has ${U} ${name} of light in a volume of ${V} cubic ${V === 1 ? "meter" : "meters"}. The light flies every way. How hard does it press on what is around it, in ${ask}?`,
            right: { value: P, why: `For light P V = U/3, so P = ${U} / (3 × ${V}) = ${num(P)}.` },
            wrong: [
              { value: 2 * P, why: "Two thirds belongs to slow atoms. For light p v is only once the energy, so it is one third.", mistake: "light-as-atoms", work: [`2 × ${U} / (3 × ${V}) = ${num(2 * P)}`] },
              { value: 3 * P, why: "The third is missing. The light flies every way, and only one of three directions presses on a wall.", mistake: "one-direction", work: [`${U} / ${V} = ${num(3 * P)}`] },
              ...(V === 1 ? [{ value: 1.5 * P, why: "The factor ½ belongs to ½ m v². For light the pressure is one third of the energy in a cubic meter.", mistake: "light-as-atoms" as const, work: [`${U} / 2 = ${num(1.5 * P)}`] }] : [{ value: P * V, why: "The volume was left out. The same light in more space pushes less.", mistake: "crowded-is-more" as const, work: [`${U} / 3 = ${num(P * V)}`] }]),
            ],
            typed: { unit: ask, hint: "For light P V = U/3. A joule in each cubic meter is a pascal." },
            solution: ["What a photon does to a wall is p v = (E/c) × c = E, and a third of that counts for one direction.", `So P V = U/3, and P = ${U} / (3 × ${V}) = ${num(P)} ${ask}.`],
            sense: `The air around us presses with 100,000 pascals. ${unit === "million joules" ? "Inside a star light can push harder than that." : "The push of light is far too weak to feel."}`,
            proof: () => lightPush(U / V),
          };
        }
        const [what, eV] = r.pick([["A photon of red light", r.pick([1.8, 1.9, 2])], ["A photon of green light", r.pick([2.3, 2.4, 2.5])], ["A photon of blue light", r.pick([2.7, 2.8])], ["A photon of X-rays", r.pick([5000, 8000, 12000, 20000, 60000])], ["A photon of ultraviolet light", r.pick([4, 5, 6, 10])]] as const), p = round((eV * 1.6e-19) / LIGHT, 4), mirror = r.chance(0.5), back = eV > 1000 ? "crystal" : "mirror", power = Math.floor(Math.log10((mirror ? 2 : 1) * p)), scale = 10 ** power, value = ((mirror ? 2 : 1) * p) / scale;
        return {
          question: `${what} has an energy of ${num(eV * 1.6e-19)} joules. It ${mirror ? `bounces straight back from a ${back}` : "is swallowed by a black wall"}. How much momentum does the ${mirror ? back : "wall"} get, in units of ${num(scale)} kg·m/s? Light goes 3 × 10⁸ m/s.`,
          right: { value, why: `The photon brings E/c = ${num(p)} kg·m/s${mirror ? ", and by turning around it gives twice that" : ", and all of it stays in the wall"}.` },
          wrong: [
            { value: mirror ? value / 2 : value * 2, why: mirror ? `The ${back} first stops the photon and then sends it back. So it gets the momentum twice.` : "Twice would be right for a mirror. A black wall keeps the photon.", mistake: mirror ? "one-of-two" : "rule-everywhere", work: [`${mirror ? "" : "2 × "}E/c = ${num((mirror ? 1 : 2) * p)}`] },
            ...(mirror ? [{ value: value * 2, why: "You used p = 2 E/v, as for a slow atom. For light the momentum is E/c.", mistake: "light-as-atoms" as const, work: [`p = 2 E/c = ${four(2 * p)}, and twice that is ${num(4 * p)}`] }] : []),
            { value: value / 3, why: "The third belongs to light that flies every way in a box. This photon comes straight at the wall.", mistake: "rule-everywhere", work: [`${four((mirror ? 2 : 1) * p)} / 3 = ${num(((mirror ? 2 : 1) * p) / 3)}`] },
          ],
          typed: { unit: `× ${num(scale)} kg·m/s`, hint: "The momentum of a photon is E/c. Does the wall stop it, or throw it back?" },
          solution: [`A photon with the energy E has the momentum E/c = ${num(eV * 1.6e-19)} / (3 × 10⁸) = ${four(p)} kg·m/s.`, mirror ? `The ${back} turns it around, so it gets this twice: ${num(2 * p)} kg·m/s.` : "The black wall stops it and gets just that."],
          sense: "It takes an enormous number of photons to push anything. Sunlight has about 4 × 10²¹ of them on each square meter in a second.",
          // Another way: E = p c, read as the place where the energy fits, and the change from +p to −p for the mirror.
          proof: () => { const q = solve((x) => x * LIGHT - eV * 1.6e-19, 0, 1e-15); return ((mirror ? q - -q : q) / scale); },
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind <= 1) {
          const k = r.pick([2, 3, 4, 5, 6, 8, 10, 27]), up = round(k ** (4 / 3), 3), warm = round(k ** (1 / 3), 3), out = r.chance(0.35), start = r.pick([1, 2, 3, 5, 6, 12]), energy = r.chance(0.4), f = energy ? warm : up, sign = out ? "/" : "×", change = (x: number, by: number) => (out ? x / by : x * by), value = change(start, f);
          return {
            question: `A box with perfect mirrors is full of light, γ = 4/3. ${energy ? `The light in it has ${start} ${start === 1 ? "joule" : "joules"} of energy` : `The light presses on the walls with ${start} ${start === 1 ? "pascal" : "pascals"}`}. The box is quickly ${out ? `pulled out to ${k} times its volume` : `squeezed to 1/${k} of its volume`}. ${energy ? "How much energy has the light then, in joules?" : "How hard does it press then, in pascals?"} (${k} to the power 1/3 is ${num(warm)}, and to the power 4/3 it is ${num(up)}.)`,
            right: { value, why: energy ? `The pressure ${out ? "falls" : "grows"} by a factor of ${num(up)}, the volume ${out ? "grows" : "shrinks"} by ${k}. The energy goes with P V, so it ${out ? "falls" : "grows"} by a factor of ${num(up)} / ${k} = ${num(warm)}.` : `P V^γ stays the same, so the pressure ${out ? "falls" : "grows"} by a factor of ${k} to the power 4/3 = ${num(up)}.` },
            wrong: energy ? [
              { value: start, why: "The energy does not stay the same. The moving walls give energy to every photon that bounces off them, or take it away.", mistake: "slow-rule", work: [`Still ${start} J`] },
              { value: change(start, up), why: "That factor belongs to the pressure. Divide the change of volume out of it.", mistake: "wrong-power", work: [`${start} ${sign} ${num(up)} = ${num(change(start, up))}`] },
              { value: change(start, 1 / warm), why: `Turned around. A box that ${out ? "grows lets the light push, and that costs it energy" : "shrinks pushes the light, and that gives it energy"}.`, mistake: "turned-over", work: [`${start} ${out ? "×" : "/"} ${num(warm)} = ${num(change(start, 1 / warm))}`] },
            ] : [
              { value: change(start, k), why: "That is the slow rule. No photon can get out here, and each one changes its energy at the moving wall.", mistake: "slow-rule", work: [`${start} ${sign} ${k} = ${num(change(start, k))}`] },
              { value: change(start, k ** (5 / 3)), why: "You used γ = 5/3. That is for single atoms. For light it is 4/3.", mistake: "light-as-atoms", work: [`${k} to the power 5/3 = ${four(k ** (5 / 3))}`, `${start} ${sign} ${four(k ** (5 / 3))} = ${num(change(start, k ** (5 / 3)))}`] },
              { value: change(start, warm), why: `That is the factor for the energy. The pressure also has the ${out ? "thinning" : "crowding"} in it.`, mistake: "wrong-power", work: [`${start} ${sign} ${num(warm)} = ${num(change(start, warm))}`] },
            ],
            typed: { unit: energy ? "J" : "Pa", hint: energy ? "The energy is 3 P V. How does P change, and how does V?" : "P V^γ stays the same, with γ = 4/3 for light." },
            solution: ["No light gets out, so P V^γ stays the same, with γ = 4/3.", `The volume ${out ? "grows" : "shrinks"} by a factor of ${k}, so the pressure ${out ? "falls" : "grows"} by ${k} to the power 4/3, a factor of ${num(up)}.`, ...(energy ? [`The energy is 3 P V. It ${out ? "falls" : "grows"} by a factor of ${num(up)} / ${k} = ${num(warm)}.`] : []), `${start} ${out ? "/" : "×"} ${num(f)} = ${num(value)} ${energy ? "J" : "Pa"}.`],
            sense: out ? "The universe has done this. The light of its hot beginning has been stretched so much that today it is only faint radio waves." : "Every photon has gained the same share of energy, so the light has become bluer.",
            proof: () => { const s = squeezed(1 / 3, out ? 1 / k : k); return start * (energy ? s.energy : s.pressure); },
          };
        }
        const u = r.pick([3, 6, 9, 12, 15, 30, 60]), [atoms, who] = [r.pick(["helium", "argon", "neon"]), r.pick(PEOPLE)], half = r.pick([0.25, 0.5, 0.75]), P = u * half * (1 / 3) + u * (1 - half) * (2 / 3);
        return {
          question: `${who} has a hot box with ${u} million joules of energy in every cubic meter. ${half === 0.5 ? "Half" : half === 0.25 ? "A quarter" : "Three quarters"} of it is light, and the rest is the motion of ${atoms} atoms. How large is the whole pressure, in millions of pascals?`,
          right: { value: P, why: `Light gives a third of its energy, ${num((u * half) / 3)}, and the atoms two thirds of theirs, ${num((u * (1 - half) * 2) / 3)}. Together ${num(P)}.` },
          wrong: [
            { value: (2 * u) / 3, why: "You treated everything like atoms. The light gives only one third of its energy as pressure.", mistake: "light-as-atoms", work: [`2/3 × ${u} = ${num((2 * u) / 3)}`] },
            { value: u / 3, why: "You treated everything like light. The atoms give two thirds of their energy of motion.", mistake: "light-as-atoms", work: [`${u} / 3 = ${num(u / 3)}`] },
            { value: u, why: "The thirds are missing. Light and atoms fly every way, and only one of three directions presses on a wall.", mistake: "one-direction", work: [`${u} million joules in a cubic meter`] },
          ],
          typed: { unit: "million Pa", hint: "Split the energy into its two parts. For which one is it a third, and for which one two thirds?" },
          solution: [`The light has ${num(half)} × ${u} = ${num(u * half)} million joules in a cubic meter. A third of that is ${num((u * half) / 3)}.`, `The atoms have ${num(u * (1 - half))}. Two thirds of that is ${num((u * (1 - half) * 2) / 3)}.`, `The pressures add: ${num((u * half) / 3)} + ${num((u * (1 - half) * 2) / 3)} = ${num(P)} million pascals.`],
          sense: `The result must lie between a third of ${u}, all light, and two thirds, all atoms. It does.`,
          proof: () => lightPush(u * half) + wallPush(1e25, 1e-26, Math.sqrt((2 * u * (1 - half) * 1e6) / (1e25 * 1e-26))) / 1e6,
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [where, I] = r.pick([["at the Earth's distance from the Sun, where sunlight brings 1,360 watts to each square meter", 1360], ["near Venus, where sunlight brings 2,600 watts to each square meter", 2600], ["near Mars, where sunlight brings 590 watts to each square meter", 590], ["near Mercury, where sunlight brings 9,100 watts to each square meter", 9100]] as const), [A, m] = r.pick([[32, 5], [100, 10], [100, 20], [200, 20], [200, 50], [600, 50], [600, 100], [1200, 50], [1200, 100], [1600, 60], [1600, 100]] as const), F = (2 * I * A) / LIGHT, days = r.pick([1, 10, 30]), v = (F / m) * days * 86400, askSpeed = r.chance(0.5);
        return {
          question: `A solar sail is ${where}. It is a flat mirror of ${num(A)} square meters that faces the Sun. ${askSpeed ? `With its probe it has a mass of ${m} kg. How much speed, in m/s, does the light alone give it in ${days === 1 ? "one day" : `${days} days`}, if the light stays as strong as this? (A day has 86,400 seconds.)` : "How large is the push of the light, in thousandths of a newton?"}`,
          right: { value: askSpeed ? v : F * 1000, why: `Each second the light brings the momentum ${num(I * A)} / (3 × 10⁸) kg·m/s, and the mirror doubles it: ${num(F)} N.${askSpeed ? ` For ${m} kg that is ${num(F / m)} m/s², and over ${days === 1 ? "a day" : `${days} days`} ${num(v)} m/s.` : ""}` },
          wrong: [
            { value: (askSpeed ? v : F * 1000) / 2, why: "That is for a black sail that swallows the light. A mirror throws it back and gets the momentum twice.", mistake: "one-of-two", work: [`${num(I)} × ${num(A)} / (3 × 10⁸) = ${num(F / 2)} N`] },
            { value: (askSpeed ? v : F * 1000) / 3, why: "The third belongs to light that flies every way, as in a hot box. Sunlight comes from one side.", mistake: "rule-everywhere", work: [`${four(F)} / 3 = ${num(F / 3)} N`] },
            { value: (askSpeed ? v : F * 1000) * 2, why: "You took 2 E/c for the momentum, as for slow atoms. A photon has only E/c. The mirror's 2 is the only one.", mistake: "light-as-atoms", work: [`4 × ${num(I)} × ${num(A)} / (3 × 10⁸) = ${num(2 * F)} N`] },
          ],
          typed: { unit: askSpeed ? "m/s" : "thousandths of a N", hint: "Force is momentum per second. Light that brings a power W brings the momentum W/c in each second. What does a mirror do to it?" },
          solution: [`The sail catches ${num(I)} × ${num(A)} = ${num(I * A)} joules every second.`, `Light of energy E has the momentum E/c, so ${num(I * A)} / (3 × 10⁸) = ${four(F / 2)} kg·m/s arrive in each second.`, `The mirror sends the light back, so it gets twice that: ${four(F)} N.`, ...(askSpeed ? [`The acceleration is ${four(F)} / ${m} = ${num(F / m)} m/s².`, `In ${num(days * 86400)} seconds that makes ${num(v)} m/s.`] : [])],
          sense: "A small push that never stops. In 2010 a Japanese probe, IKAROS, flew past Venus on such a sail.",
          proof: () => { const each = 4e-19, count = (I * A) / each, push = count * (each / LIGHT - -each / LIGHT); return askSpeed ? moving({}, () => [push / m, 0], (b) => b.t >= days * 86400 - 1, days * 10).vx : push * 1000; },
        };
      }
      if (kind === 1) {
        const k = r.pick([2, 3, 4, 5, 10]), [star, shares] = r.pick([["A star like the Sun", [0.0004, 0.0005, 0.0006]], ["A star a little heavier than the Sun", [0.001, 0.002, 0.003]], ["A star three times as heavy as the Sun", [0.005, 0.01]], ["A model star in a computer", [0.0005, 0.001, 0.002, 0.005, 0.01, 0.02]]] as const), share = r.pick<number>(shares);
        if (Math.abs(share * k ** 3 - 1) < 0.01) return null;
        return {
          question: `${star} has a pressure of light that is ${num(share)} times the pressure of its gas. Imagine that its inside became ${k} times as hot in kelvins, with the same amount of gas in the same space. The energy of the light in a hot place goes with T⁴. How large would the pressure of the light be then, compared with that of the gas?`,
          right: { value: share * k ** 3, why: `The gas pressure grows ${k} times, as T. The light grows ${k}⁴ = ${num(k ** 4)} times. So the ratio grows ${num(k ** 4)} / ${k} = ${num(k ** 3)} times, to ${num(share * k ** 3)}.` },
          wrong: [
            { value: share * k ** 4, why: "That is how much the light grows. But the gas pushes harder as well when it is hotter, so the ratio grows less.", mistake: "one-of-two", work: [`${num(share)} × ${num(k ** 4)} = ${num(share * k ** 4)}`] },
            { value: share, why: "That would be right if both grew alike. The gas goes with T, the light with T⁴.", mistake: "light-as-atoms", work: ["Both hotter, same ratio"] },
            { value: share * k, why: "The powers are 4 and 1, so the ratio grows with the third power, not with the first.", mistake: "square-or-root", work: [`${num(share)} × ${k} = ${num(share * k)}`] },
          ],
          typed: { unit: "times the gas pressure", hint: "How does N k T/V change? How does the light change, if its energy goes with T⁴? Then form the ratio." },
          solution: [`Gas: P = N k T/V. N and V are the same, so it grows ${k} times.`, `Light: P is a third of its energy in a cubic meter, and that goes with T⁴. So it grows ${k}⁴ = ${num(k ** 4)} times.`, `The ratio grows ${num(k ** 4)} / ${k} = ${num(k ** 3)} times: ${num(share)} × ${num(k ** 3)} = ${num(share * k ** 3)}.`],
          sense: "This is why light matters little in the Sun and a lot in the heaviest stars, which are hotter and thinner inside.",
          // Another way: real numbers. Put in a temperature, give the gas the density that makes the first ratio, and heat it.
          proof: () => { const light = (T: number) => lightPush(7.566e-16 * T ** 4), T = 1e7, n = light(T) / share / (K * T); return light(k * T) / (n * K * k * T); },
        };
      }
      const k = r.pick([8, 27, 64] as const), root = Math.round(Math.cbrt(k)), U = r.pick([2, 3, 4, 5, 6, 10, 12, 20]), atoms = r.chance(0.4), f = atoms ? root * root : root, work = U * (f - 1);
      return {
        question: `${atoms ? `A well wrapped cylinder holds helium, γ = 5/3, whose atoms have ${U} joules of energy of motion in all` : `A box with perfect mirrors holds ${U} joules of light, γ = 4/3`}. It is squeezed quickly to 1/${k} of its volume. How many joules of work does that take? (${k} to the power 1/3 is ${root}, and to the power 2/3 it is ${root * root}.)`,
        right: { value: work, why: `The energy grows by ${k} to the power γ − 1 = ${f}, to ${num(U * f)} J. The ${num(work)} J that came in are the work.` },
        wrong: [
          { value: U * f, why: "That is the energy at the end. A part of it was there from the beginning.", mistake: "stopped-early", work: [`${U} × ${f} = ${num(U * f)} J`] },
          { value: U * ((atoms ? root : root * root) - 1), why: atoms ? "You used the power 1/3. That belongs to light. For single atoms γ − 1 is 2/3." : "You used the power 2/3. That belongs to single atoms. For light γ − 1 is 1/3.", mistake: "light-as-atoms", work: [`${U} × ${atoms ? root : root * root} − ${U} = ${num(U * ((atoms ? root : root * root) - 1))} J`] },
          { value: U * (k - 1), why: `The energy does not grow by ${k}. That is the crowding. The energy goes with P V, and there the volume has shrunk.`, mistake: "wrong-power", work: [`${U} × ${k} − ${U} = ${num(U * (k - 1))} J`] },
        ],
        typed: { unit: "J", hint: "No heat gets in or out, so all the work is in the energy at the end. By how much has the energy grown?" },
        solution: ["No energy can leave, so the work is what the energy has gained.", `The energy goes with P V, so it grows by ${k} to the power γ − 1. Here γ − 1 = ${atoms ? "2/3" : "1/3"}, which gives ${f}.`, `At the end there are ${U} × ${f} = ${num(U * f)} J.`, `${num(U * f)} − ${U} = ${num(work)} J came from the one who pushed.`],
        sense: atoms ? "Light with the same energy would take less work. It is a softer gas." : "Helium with the same energy would take more work. Light is a softer gas.",
        // Another way: add up P dV along the way, with the pressure from P V^γ.
        proof: () => { const g = atoms ? 5 / 3 : 4 / 3, p0 = (g - 1) * U; let sum = 0, v = 1; const step = k ** (-1 / 4000); for (let i = 0; i < 4000; i++) { const next = v * step, mid = Math.sqrt(v * next); sum += p0 * mid ** -g * (v - next); v = next; } return sum; },
      };
    },
  },
  {
    id: "same-energy", name: "Same temperature, same energy", concept: true,
    spot: "Two kinds of molecules are compared: which is faster, which has more energy, what happens when they meet. Or somebody asks what temperature really is.",
    teach: [
      "Picture a dance floor where everybody keeps bumping into everybody. A big heavy dancer and a small light one. After a thousand bumps, who has more energy of motion? You might bet on the big one, or on the quick one. Neither. The bumps share the energy out, until on average everyone has the same. The light ones end up quick and the heavy ones slow.",
      "That shared amount is what we call temperature. It does not say how fast the molecules fly. It says how much energy of motion each one has on average, and it is the same for hydrogen, for oxygen, and even for a speck of dust that floats among them.",
      "Why do they share evenly? Look at two that collide. Their common center of mass goes on as before. Only the direction in which they fly apart is new, and after many bumps it has nothing to do with where the center is going. Work that out, and m₁ v₁² must equal m₂ v₂² on average.",
      "It works through a wall too. A piston between two gases trembles a little, and it passes energy on, from the side with more for each atom to the side with less, until both are equal.",
    ],
    see: {
      demo: { plot: "mixing" },
      guess: "Hot light atoms meet cold heavy ones. Both kinds end up with the same energy. Will that take more bumps when the heavy ones are 16 times as heavy, or when both have the same mass? Guess, then compare 1 and 16.",
      saw: "With equal masses one bump each closes the whole gap. At 16 times the mass it closes only 22 percent, and at 50 times only 8. A table tennis ball that hits a bowling ball flies off nearly as fast as it came. But in the end the two curves always meet.",
    },
    plan: [
      "Same temperature? Then the average energy of flight is the same, (3/2) k T, whatever flies.",
      "For the speed, put in the mass: ½ m v² is equal, so the lighter one is faster.",
      "Different temperatures? Then energy goes from the one with more for each molecule to the one with less.",
      "Ask whether the question is about the flight alone or about all the energy inside.",
    ],
    say: {
      ask: "A friend says: \"Hot air is air with fast molecules, so at the same temperature all molecules are equally fast.\" What is right in this, and what is wrong?",
      points: ["For one and the same gas, hotter does mean faster", "Temperature goes with the average energy, ½ m v²", "Molecules with less mass need more speed for the same energy", "So hydrogen is faster than oxygen in the same air"],
      model: "For one kind of molecule it is right that hotter means faster. But temperature measures the average energy of motion, and in that energy there is also the mass. In the same air a light hydrogen molecule and a heavy oxygen molecule have the same energy on average. To have it with only a sixteenth of the mass, hydrogen must fly four times as fast.",
    },
    step: "What temperature is",
    make: fromCases({
      1: [
        (r) => {
          const [light, heavy, times] = r.pick([["helium", "argon", "3 times"], ["hydrogen", "nitrogen", "nearly 4 times"], ["helium", "xenon", "nearly 6 times"], ["neon", "krypton", "2 times"], ["water vapor", "carbon dioxide", "1.6 times"]] as const), place = r.pick(["in the same bottle", "in the air of the same room", "in the same balloon"]);
          return {
            question: `${capital(light)} and ${heavy} are mixed ${place}. Which of the two fly faster on average?`,
            right: [`Those of ${light}, because they are lighter`, `Both have the same energy of motion on average. With less mass that takes more speed, here ${times} as much.`],
            wrong: [["Both are equally fast, because the temperature is the same", "The temperature makes their energies equal, and in the energy there is also the mass.", "same-speed"], [`Those of ${heavy}, because they are heavier`, "It is the other way around. A heavy one with the same energy flies more slowly.", "turned-over"]],
            solution: ["The two kinds have bumped into each other for a long time, so their temperature is the same.", "Same temperature means the same average energy, ½ m v².", `${capital(light)} has the smaller m, so it must have the larger v.`],
            sense: "Smells show it too. Light molecules spread through a room a little sooner than heavy ones.",
            because: `If both flew equally fast, each ${heavy} ${pieces(heavy).slice(0, -1)} would carry more energy, and in the bumps it would pass some of it on until the ${light} was faster.`,
          };
        },
        (r) => {
          const [small, big] = r.pick([["a helium atom", "a molecule of perfume"], ["a neon atom", "a molecule of alcohol"], ["a water molecule", "a molecule of candle wax vapor"], ["an argon atom", "a molecule from the smell of mint"]] as const);
          return {
            question: `In the same warm air fly ${small} and ${big}. Which of the two has more energy of flying along, on average?`,
            right: ["Neither, it is the same for both", "Each has (3/2) k T for its flight. The big one flies more slowly, and that makes up for its mass."],
            wrong: [["The big one, because it is heavier", "It is heavier, but also slower. In ½ m v² the two balance.", "one-of-two"], ["The small one, because it is faster", "It is faster, but also lighter. In ½ m v² the two balance.", "one-of-two"]],
            solution: ["Both are bumped by the same air, so both have its temperature.", "Temperature is the average energy of flight, (3/2) k T for each molecule, large or small.", "The big one has more energy in all, because it also turns and shakes. But that was not the question."],
            sense: "Even a speck of dust in the air has the same (3/2) k T on average. That is why it trembles under a microscope.",
            because: "Suppose one kind had more. Then in each collision, on average, some energy would pass to the other kind, and this would go on until neither had more.",
          };
        },
        (r) => {
          const [box, years] = [r.pick(["a sealed glass bottle", "a closed steel can", "a welded pipe", "the tank of an old instrument"]), r.pick([10, 50, 100])];
          return {
            question: `Gas has been shut into ${box} for ${years} years, always at room temperature. Its molecules have bounced off the walls trillions of times. How fast do they fly now, compared with the first day?`,
            right: ["Just as fast on average", "They have nowhere to lose their energy to. The walls are as warm as the gas and give back what they take."],
            wrong: [["Much slower, because every bounce takes a little", "A ball loses energy because it warms its own atoms and the floor. A molecule has nothing smaller to warm.", "bounces-die"], ["They have come to rest and lie on the bottom", "Then the pressure would be gone. But open an old bottle and the gas is still there, pushing as before.", "bounces-die"]],
            solution: ["Ask where the energy could go. It could go only into the walls.", "The walls are just as warm. Their atoms shake with the same average energy, so they give as much as they take.", "So the average speed stays the same for as long as the temperature does."],
            sense: "The pressure of old sealed instruments shows it: it has not changed in a century.",
            because: "If the molecules slowed down by themselves, a closed bottle would become colder than the room without giving heat to anything, and nobody has ever seen that.",
          };
        },
        (r) => {
          const [a, b] = r.pick([["hydrogen", "oxygen"], ["helium", "nitrogen"], ["neon", "xenon"]] as const), T = r.pick([20, 25, 100]);
          return {
            question: `One bottle holds ${a} and another holds ${b}, both at ${T} °C. What is the same for the molecules in the two bottles?`,
            right: ["The average energy of flight of each molecule", "That is what temperature measures, whatever the kind of molecule."],
            wrong: [["Their average speed", `Only for one and the same gas does the same temperature mean the same speed. ${capital(a)} is lighter and flies faster.`, "same-speed"], ["The force with which each one hits the wall", "The momentum m v is not equal. For the same energy a heavy molecule brings more momentum with each hit, and hits less often.", "one-of-two"]],
            solution: ["Temperature is the average of ½ m v² for each molecule, up to the factor k.", `At ${T} °C it is (3/2) k T in both bottles.`, "The masses differ, so the speeds and the momenta must differ as well."],
            sense: "A thermometer cannot tell the two bottles apart, though the molecules hit it in quite different ways.",
            because: "Put the bottles in contact and no heat flows from one to the other, so on average no molecule passes energy on, and that is only so when each has the same.",
          };
        },
      ],
      2: [
        (r) => {
          const [left, right] = r.pick([["a few very fast atoms", "many slow ones"], ["a little hot helium", "a lot of cold helium"], ["thin hot argon", "dense cold argon"]] as const);
          return {
            question: `A piston slides freely in a long pipe. The left side holds ${left}, the right side ${right}, and the piston stands where the pressures are equal. Leave it alone for a long time. What happens?`,
            right: ["Energy goes to the right, until the average for each atom is the same", "The trembling piston carries it across. Equal pressure is reached at once. Equal temperature takes this slow, uneven trembling."],
            wrong: [["Nothing more, because the pressures are equal", "The pushes balance on average, but each hit is uneven, and the piston trembles. That trembling passes energy on.", "one-of-two"], ["Energy goes to the side with fewer atoms, until both sides have the same energy in all", "It is the energy of each atom that becomes equal, not the total of each side. Count two things, how many there are and how much each one has.", "one-of-two"]],
            solution: ["The pressures are equal, so the piston does not run away to one side.", "But it is hit unevenly and trembles. Fast atoms from the left give it kicks, and it passes them on to the slow ones on the right.", "This goes on until the average energy for each atom is the same. Then the temperatures are equal, and the piston has slowly moved to a new place."],
            sense: "The hot side cools, the cold side warms up. That is just what heat does when it passes through a wall.",
            because: "At the start a single atom of the left has far more energy than one of the right, and only for equal energies do the kicks back and forth cancel on average.",
          };
        },
        (r) => {
          const [cold, hot] = r.pick([["cold heavy krypton", "hot light helium"], ["cold xenon", "hot neon"], ["cold carbon dioxide", "hot hydrogen"]] as const);
          return {
            question: `You mix ${cold} and ${hot}, the same number of molecules of each, in a well wrapped box. How do the two kinds compare in the end?`,
            right: ["On average both fly with the same energy, and the light ones faster", "Collisions share the energy out evenly for the flight. Equal ½ m v² with less mass means more speed."],
            wrong: [["Both fly at the same speed, because they have bumped so often", "Collisions make the energies of flight equal, not the speeds.", "same-speed"], ["The heavy ones have more energy of flight, because of their mass", "They have more mass and less speed. The bumps share the energy evenly between them.", "one-of-two"]],
            solution: ["In each collision the faster partner tends to give energy to the other.", "This goes on until neither kind gives more than it gets. That is when the average energy of flight is the same.", "Then the light ones are faster by the root of the ratio of the masses."],
            sense: "It takes many bumps when the masses are very different. A light ball flies off a heavy one with nearly all its energy.",
            because: "In the graph of the lesson the two curves of energy run together for every ratio of the masses. And equal energies with unequal masses cannot be equal speeds.",
          };
        },
        (r) => {
          const [body, gone, stays] = r.pick([["The Moon", "every gas it ever had", "no air at all, because its pull is weak"], ["The Earth", "nearly all its hydrogen and helium", "nitrogen and oxygen"], ["Mars", "most of its lighter gases", "mostly carbon dioxide"]] as const);
          return {
            question: `${body} has lost ${gone} to space and has kept ${stays}. Why do light gases get away more easily?`,
            right: ["Light molecules fly faster at the same temperature", "The energy is the same for all, so a small mass means a high speed. To escape, it is the speed that counts."],
            wrong: [["Gravity pulls less on light things, so they float away", "Each kilogram is pulled just as hard. Thrown up at the same speed, light and heavy things climb equally high.", "one-of-two"], ["Light molecules have more energy at the same temperature", "They have the same energy on average. What they have more of is speed.", "one-of-two"]],
            solution: ["High up, a molecule escapes if it flies faster than a certain speed, and that speed is the same for all kinds.", "All gases there have the same temperature, so the same average energy.", "Light ones are faster on average, and many more of them are above the limit. Over billions of years they are gone."],
            sense: "Hydrogen flies at about 1,900 m/s here, oxygen at 480 m/s. To leave the Earth takes 11,200 m/s. Only the rare fastest ones get there.",
            because: "The large cold planets, such as Jupiter, have kept their hydrogen: there the limit is five times higher and the molecules are slower.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), [light, heavy, factor] = r.pick([["helium", "argon", 10], ["hydrogen", "nitrogen", 14], ["neon", "krypton", 4]] as const), what = single(light) && single(heavy) ? "atoms" : "molecules", one = what.slice(0, -1);
          return {
            question: `Two equal bottles hold the same number of ${what} at the same temperature, one ${light}, the other ${heavy}, which is ${factor} times as heavy. ${who} thinks that the heavy gas must press harder on its walls. Is that so?`,
            right: ["No, both press equally hard", `The heavy ${what} hit harder, but they fly more slowly and hit less often. In n m v² the two cancel, since m v² is the same.`],
            wrong: [[`Yes, because each heavy ${one} hits harder`, `Each hit is harder, that is true. But the slower ${what} also come back to the wall less often.`, "one-of-two"], ["No, the light gas presses harder, because it is faster", "It hits more often, but each hit is weaker. The two cancel exactly.", "one-of-two"]],
            solution: ["The pressure is n m v²/3, and n is the same in both bottles.", "At the same temperature m v² is the same too, twice the average energy of flight.", "So the pressures are equal. The kind of gas has dropped out."],
            sense: "This is why the gas law P V = N k T does not ask which gas it is.",
            because: `Take numbers: ${factor} times the mass at 1/√${factor} of the speed gives hits √${factor} times as hard and 1/√${factor} times as many, and the product is 1.`,
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), thing = r.pick(["a tiny bit from inside a grain of pollen", "a speck of soot", "a tiny drop of fat from milk"]);
          return {
            question: `${who} looks through a microscope at ${thing} in still water of 20 °C. It never stops trembling. How does its energy of motion compare with that of a water molecule beside it?`,
            right: ["On average it has the same, however heavy it is", "It is bumped by the molecules until it has its share, (3/2) k T. With its huge mass that is only a very small speed."],
            wrong: [["It has far more, because it is billions of times heavier", "It is far heavier, and also far slower. The bumps share the energy evenly, for large and small.", "one-of-two"], ["Its energy gets less and less, because the water slows it down all the time", "The water does brake it. But the same molecules that brake it also kick it, and on average they give back what they take. It trembles for years.", "bounces-die"]],
            solution: ["The grain is hit by molecules from all sides, and never quite evenly.", "It behaves like one enormous, slow molecule, and it shares energy with the others.", "So on average it has the same (3/2) k T for its motion as each of them."],
            sense: "It moves only some millimeters in a second, back and forth, and so quickly that the eye sees just a trembling.",
            because: "If it had less than its share, the bumps would speed it up, and if it had more, it would lose energy by running into the molecules.",
          };
        },
      ],
      3: [
        (r) => {
          const lamp = r.pick(["the tube of a glowing sign", "a fluorescent lamp", "a gas laser"]), T = r.pick(["11,000", "15,000", "20,000"]);
          return {
            question: `In ${lamp} the free electrons have a temperature of ${T} K, while the atoms around them are hardly warmer than the room. How can that last, when the two kinds bump into each other all the time?`,
            right: ["The electric field drives the electrons, and each bump costs them very little", "The atom is thousands of times heavier, or more, so an electron flies off it nearly as fast as it came. Each bump closes only a tiny share of the gap."],
            wrong: [["The atoms lose their motion in the many bumps and get tired, so they stay cool", "Atoms do not get tired. In a bump with a hot electron an atom even gains a little. It stays cool because the gain is tiny and is passed on to the glass.", "bounces-die"], ["Electrons are fast because they are light. Their energy is the same as that of the atoms", "Being light alone would make them fast with equal energy. But here their energy really is much larger, and that is what the higher temperature says.", "same-speed"]],
            solution: ["Think of a table tennis ball that hits a bowling ball. It flies off nearly as fast as it came.", "In the same way an electron gives an atom only a few parts in ten thousand of its energy in a bump, or less.", "The electric field makes up for that loss again and again. So the electrons stay hot, and the atoms stay cool."],
            sense: "That is why you can touch such a tube, though the electrons in it are hotter than the surface of the Sun.",
            because: "Switch off the field, and after many bumps the electrons are as cool as the atoms. So only the field keeps them apart, and the rule of equal energies holds for both.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), [a, b] = r.pick([["helium", "neon"], ["argon", "hydrogen"], ["oxygen", "nitrogen"]] as const);
          return {
            question: `${who} follows the proof that ${a} and ${b} share their energy evenly. In it the average of w · V is set to zero, where w is the velocity of one molecule seen from the other, and V is the velocity of their common center of mass. Why is that allowed after many collisions?`,
            right: ["Because in the end w can point any way, whatever V is", "Each collision turns w into a new direction that has nothing to do with V. So w points along V as often as against it, and the products average out to zero."],
            wrong: [["Because w itself becomes zero after many collisions", "The molecules never come to rest beside each other. They fly apart as fast as they came, only in a new direction.", "bounces-die"], ["Because V itself becomes zero after many collisions", "The center of mass of each pair keeps its velocity in the collision. Nothing brings it to rest.", "bounces-die"]],
            solution: ["In a collision V stays as it is, because nothing from outside pushes.", "The size of w stays as well. Only its direction changes, and it can come out any way.", "After many collisions w points along V as often as against it. So the dot product is as often plus as minus, and its average is zero."],
            sense: "The average of a product can be zero though neither of the two is ever zero. Throw two coins, count heads as +1 and tails as −1, and multiply.",
            because: "Suppose w pointed along V a little more often. The next collisions would scatter these directions again, so such a preference could not last.",
          };
        },
        (r) => {
          const [mono, poly, r2] = r.pick([["helium", "carbon dioxide", 3], ["neon", "methane", 5], ["argon", "ammonia", 4]] as const), T = r.pick([300, 400, 500]);
          return {
            question: `Two equal bottles, one of ${mono} and one of ${poly}, have the same number of ${mono === "helium" || mono === "neon" || mono === "argon" ? "atoms or molecules" : "molecules"}, both at ${T} K. What can you say about the energy of motion in them?`,
            right: [`${capital(poly)} has more in all, but not more for the flight`, `Each one flies with (3/2) k T. The ${r2} atoms in a molecule of ${poly} also turn around each other and, when it is hot, shake. That energy comes on top.`],
            wrong: [["It is the same in both, because the temperature is the same", "The temperature speaks only of each independent way of moving. The larger molecule has more of them.", "whole-or-inside"], [`${capital(mono)} has more, because its atoms are free to fly`, "All molecules are free to fly, and all have the same for it. The larger ones have something more.", "turned-over"]],
            solution: ["The flight of each molecule as a whole has (3/2) k T, whatever it is made of.", `${capital(an(mono))} atom can do nothing else.`, `A molecule of ${poly} also turns, and it shakes when it is hot enough. Each of those ways takes a share. So it takes more heat to bring it to the same temperature.`],
            sense: `The pressure is the same in both bottles, since only the flight pushes on the walls.`,
            because: `Put each bottle into a bowl of ice water: the one with ${poly} melts more ice, though both started equally warm.`,
          };
        },
        (r) => {
          const [a, b] = r.pick([["helium", "argon"], ["hydrogen", "oxygen"], ["neon", "xenon"]] as const), side = r.pick(["left", "right"]);
          return {
            question: `A piston separates ${a} from ${b}. No molecule of one gas ever touches one of the other. Still both end up with the same energy for each molecule. What does the piston have to do with it?`,
            right: ["It trembles from the hits of both gases and passes energy on", `It shares energy with each of them, like one enormous slow molecule. The gas on the ${side} gets level with the piston, and so does the other one. So they are level with each other.`],
            wrong: [["Nothing. It only keeps the pressures equal, and equal pressure means equal energy", "The pressure also depends on how many molecules there are. With equal pressure one side can still have fewer and more energetic ones.", "one-of-two"], ["It rubs against the pipe and warms both gases equally", "Then both would get warmer and warmer. It works without any rubbing.", "only-rubbing"]],
            solution: ["Look closely, and the piston is never at rest. It is kicked unevenly from both sides.", "With each gas it exchanges energy in the bumps, just as a molecule would.", "In the end it has the same average energy as the molecules on either side. So these must be equal too."],
            sense: "Every wall between a warm and a cold room does this, atom by atom. We call it heat flowing through.",
            because: "Think of a chain of three people who share money until neighbors have the same: the first and the last end up equal, though they never meet.",
          };
        },
        (r) => {
          const [gas, l, h] = r.pick([["uranium", "349", "352"], ["neon", "20", "22"]] as const), wall = r.pick(["a wall with very fine pores", "a very fine filter"]);
          return {
            question: `A gas ${gas === "uranium" ? "with uranium in it" : "of neon"} has two kinds of ${gas === "uranium" ? "molecules" : "atoms"}, with masses of ${l} and ${h} units. It is pressed through ${wall}, and what comes through first has a little more of the light kind. Why only a little?`,
            right: ["The light ones are only a little faster at the same energy", `The speeds differ only by the root of the mass ratio, and √(${h}/${l}) is ${num(Math.sqrt(Number(h) / Number(l)), 4)}. So the light ones reach the pores only a little more often.`],
            wrong: [["The light ones have a little more energy", "Their energies are equal on average. It is the speed that differs a little.", "one-of-two"], ["It is pure chance, for at one temperature both kinds are equally fast", "They are not equally fast. The difference is small, but it is always in favor of the light kind.", "same-speed"]],
            solution: ["Both kinds bump into each other, so they have the same temperature and the same average ½ m v².", `So v goes with 1/√m, and the ratio of the speeds is √(${h}/${l}) = ${num(Math.sqrt(Number(h) / Number(l)), 4)}.`, "Faster molecules hit the pores more often, by this small factor. To separate them well, the step has to be repeated many times."],
            sense: gas === "uranium" ? "In the factories that did this, the gas went through well over a thousand such walls, one after the other." : "This is how the two kinds of neon were first partly separated, in 1913.",
            because: "Take the gas that came through and press it through again: each time the share of the light kind grows by about the same small factor, which chance could never do.",
          };
        },
      ],
    }),
  },
  {
    id: "how-fast", name: "How fast they fly",
    spot: "A temperature and a kind of molecule are given and the speed is asked, or a speed is given and the temperature is asked.",
    teach: [
      "You know the energy of each molecule as soon as you know the temperature: ½ m v² = (3/2) k T. The number k only turns kelvins into joules, like an exchange rate between two currencies. So the speed is a matter of solving for v.",
      "Double both sides to get rid of the halves: m v² = 3 k T. Divide by the mass and take the root: v = √(3 k T/m).",
      "Read the formula in words. Four times the temperature gives twice the speed, because of the root. Sixteen times the mass gives a quarter of the speed. So light gases are quick, and cooling slows things down only slowly.",
      "Two numbers to keep: nitrogen in a room flies at about 500 m/s, and hydrogen at about 1,900. Everything else you can get from these by roots. (This v is the root of the average of v². The plain average is about 8 percent less.)",
    ],
    see: {
      demo: { plot: "gasspeeds" },
      guess: "At 200 K the average speed of nitrogen is 389 m/s. You raise the temperature to 800 K, four times as much. Will the average speed be four times as large, and will all molecules be faster than before?",
      saw: "It is 778 m/s, only twice as much. And the hill gets wide and flat: there are still slow molecules, but now also some at 1,500 m/s and more. The temperature speaks about the average, never about a single one.",
    },
    plan: [
      "Temperature in kelvins: Celsius plus 273.",
      "Mass of one molecule, in kilograms.",
      "v² = 3 k T/m. Work this out first.",
      "Take the root. If only a factor is asked, take the root of the factor.",
      "Compare with 500 m/s for air at room temperature.",
    ],
    say: {
      ask: "If you heat a gas from 300 K to 600 K, do its molecules fly twice as fast?",
      points: ["Twice the temperature is twice the average energy", "The energy goes with the square of the speed", "So the speed grows only by the root of 2", "That is about 1.4 times"],
      model: "No. Twice the absolute temperature means twice the average energy of motion. But the energy is ½ m v², and the speed stands squared in it. For twice the energy the speed has to grow only by the root of 2, about 1.4 times. For twice the speed I would need four times the temperature, 1,200 K.",
    },
    step: "Putting numbers on it",
    make: (r, level): Made | null => {
      /** The speed another way: a mole at 0 °C fills 22.4 liters at 101,325 pascals. Its weight in that space, and the hits, give the speed. */
      const fromMole = (mass: number, T: number) => { const rho = (mass * 1e-26 * 6.022e23) / 0.022414, v0 = solve((x) => wallPush(rho / 1e-26, 1e-26, x) - 101325, 0, 50000); let v = v0; const steps = 200, f = (T / 273.15) ** (1 / steps); for (let i = 0; i < steps; i++) v *= Math.sqrt(f); return v; };
      const HEAVY = [["hydrogen", 0.335], ["helium", 0.665], ["methane", 2.66], ["neon", 3.35], ["nitrogen", 4.65], ["oxygen", 5.31], ["argon", 6.63], ["carbon dioxide", 7.31], ["krypton", 13.9], ["xenon", 21.8]] as const;
      /** Below these temperatures, in kelvins, the gas turns liquid at ordinary pressure. */
      const LIQUID: Record<string, number> = { hydrogen: 21, helium: 5, methane: 112, neon: 28, nitrogen: 78, oxygen: 91, argon: 88, "carbon dioxide": 195, krypton: 120, xenon: 166 };
      if (level === 1) {
        if (r.chance(0.5)) {
          const [gas, m] = r.pick(HEAVY), T = r.pick([200, 250, 300, 400]), k = r.pick([2, 3, 4, 1.5]), v = round(typical(m, T)), cold = r.chance(0.35) && k !== 1.5, T2 = cold ? T / (k * k) : T * k * k, next = cold ? v / k : v * k;
          if (T2 > 3500 || Math.min(T, T2) < LIQUID[gas] || !Number.isInteger(T2)) return null;
          return {
            question: `At ${T} K the ${pieces(gas)} of ${gas} fly at about ${num(v)} m/s. How fast do they fly at ${num(T2)} K, in m/s?`,
            right: { value: next, why: `The temperature changes by a factor of ${cold ? `1/${num(k * k)}` : num(k * k)}, and the speed by the root of that, ${cold ? `1/${k}` : k}. So ${num(next)} m/s.` },
            wrong: [
              { value: cold ? v / k ** 2 : v * k ** 2, why: "You let the speed change as much as the temperature. The temperature goes with the energy, and there the speed stands squared.", mistake: "square-or-root", work: [`${num(v)} ${cold ? "/" : "×"} ${num(k * k)} = ${num(cold ? v / k ** 2 : v * k ** 2)} m/s`] },
              { value: cold ? v * k : v / k, why: `Turned around. ${cold ? "Colder" : "Hotter"} means ${cold ? "slower" : "faster"}.`, mistake: "turned-over", work: [`${num(v)} ${cold ? "×" : "/"} ${k} = ${num(cold ? v * k : v / k)} m/s`] },
              { value: k, why: `${k} is the factor for the speed. Apply it to ${num(v)} m/s.`, mistake: "stopped-early", work: [`√${num(k * k)} = ${k}`] },
            ],
            typed: { unit: "m/s", hint: "How many times the temperature? The speed goes with the root of it." },
            solution: ["The average energy ½ m v² goes with the absolute temperature.", `${num(T2)} / ${T} = ${cold ? `1/${num(k * k)}` : num(k * k)}, so v² changes by this factor, and v by its root, ${cold ? `1/${k}` : k}.`, `${num(v)} ${cold ? "/" : "×"} ${k} = ${num(next)} m/s.`],
            sense: "Because of the root, even great heat or cold changes the speeds only by a small factor.",
            proof: () => fromMole(m, T2),
          };
        }
        const [light, heavy, q] = r.pick([["hydrogen", "oxygen", 16], ["hydrogen", "helium", 2], ["helium", "methane", 4], ["hydrogen", "methane", 8], ["helium", "sulfur dioxide", 16], ["hydrogen", "sulfur dioxide", 32], ["neon", "krypton", 4.2], ["helium", "argon", 10], ["hydrogen", "neon", 10], ["methane", "sulfur dioxide", 4]] as const), T = r.pick([250, 300, 350, 400]), mass = light === "hydrogen" ? 0.335 : light === "helium" ? 0.665 : light === "neon" ? 3.35 : 2.66, base = round(typical(mass, T)), down = r.chance(0.6), given = down ? base : round(base / Math.sqrt(q)), next = down ? given / Math.sqrt(q) : given * Math.sqrt(q);
        return {
          question: `${capital(light)} and ${heavy} are mixed at ${T} K. ${onePiece(heavy)} of ${heavy} has ${q} times the mass of one of ${light}. Those of ${down ? light : heavy} fly at about ${num(given)} m/s. How fast are those of ${down ? heavy : light}, in m/s?`,
          right: { value: next, why: `Equal temperature means equal ½ m v². With ${q} times the mass, v² is ${q} times smaller, and v is √${q} = ${four(Math.sqrt(q))} times smaller. So ${num(round(next))} m/s.` },
          wrong: [
            { value: given, why: "The same temperature is the same energy, not the same speed. The masses are different.", mistake: "same-speed", work: [`Both ${num(given)} m/s`] },
            { value: down ? given / q : given * q, why: "You passed the factor of the mass straight on. In ½ m v² the speed stands squared, so take the root.", mistake: "square-or-root", work: [`${num(given)} ${down ? "/" : "×"} ${q} = ${num(round(down ? given / q : given * q))} m/s`] },
            { value: down ? given * Math.sqrt(q) : given / Math.sqrt(q), why: "Turned around. At the same energy the light ones are faster.", mistake: "turned-over", work: [`${num(given)} ${down ? "×" : "/"} ${four(Math.sqrt(q))} = ${num(round(down ? given * Math.sqrt(q) : given / Math.sqrt(q)))} m/s`] },
          ],
          typed: { unit: "m/s", hint: "What is equal for the two, and what follows for v²?" },
          solution: ["In a mixture the temperature is the same, so the average ½ m v² is the same.", `${capital(heavy)} has ${q} times the mass, so its v² is ${q} times smaller and its v is √${q} = ${four(Math.sqrt(q))} times smaller.`, `${num(given)} ${down ? "/" : "×"} ${four(Math.sqrt(q))} = ${num(round(next))} m/s.`],
          sense: `The light ones must be faster, and ${capital(light)} is.`.replace(capital(light), light),
          proof: () => { const E = 0.5 * given * given * (down ? 1 : q); return solve((x) => 0.5 * (down ? q : 1) * x * x - E, 0, 1e5); },
        };
      }
      if (level === 2) {
        const [gas, m] = r.pick(HEAVY), start = r.pick([-73, -50, -20, 0, 20, 27, 50, 100, 127, 200, 327, 500]), T = start + 273, v = typical(m, T), top = 3 * K * T, askT = r.chance(0.3), given = round(v), both = round(m * 1e-26 * given * given, 4), T2 = both / (3 * K);
        if (T < LIQUID[gas]) return null;
        if (askT) return {
          question: `The ${pieces(gas)} of ${gas} in a tank fly at about ${num(given)} m/s. Each has a mass of ${m} × 10⁻²⁶ kg, and k is 1.38 × 10⁻²³ joules per kelvin. What is the temperature of the gas, in kelvins?`,
          right: { value: T2, why: `m v² = 3 k T, so T = m v²/(3 k) = ${four(both)} / (4.14 × 10⁻²³) = ${num(round(T2))} K.` },
          wrong: [
            { value: 3 * T2, why: "The 3 is missing. The energy has three parts, one for each direction, and each is ½ k T.", mistake: "one-direction", work: [`${four(both)} / (1.38 × 10⁻²³) = ${num(round(3 * T2))}`] },
            { value: T2 / 2, why: "You took ½ m v² = 3 k T. It is (3/2) k T, so the halves cancel.", mistake: "one-of-two", work: [`½ × ${four(both)} / (4.14 × 10⁻²³) = ${num(round(T2 / 2))}`] },
            ...(Math.abs(T2 - 273) > 15 ? [{ value: T2 - 273, why: "That is in Celsius degrees. The question asks for kelvins, and the formula gives them directly.", mistake: "celsius" as const, work: [`${four(T2)} − 273 = ${num(Math.round((T2 - 273) * 10) / 10)}`] }] : []),
          ],
          typed: { unit: "K", hint: "½ m v² = (3/2) k T. Solve it for T." },
          solution: ["The average energy of flight is ½ m v² = (3/2) k T, so m v² = 3 k T.", `m v² = ${m} × 10⁻²⁶ × ${num(given)}² = ${four(both)} J.`, `Divide by 3 k = 4.14 × 10⁻²³: T = ${num(round(T2))} K.`],
          sense: `That is about ${num(round(T2 - 273, 2))} °C.`,
          proof: () => solve((x) => fromMole(m, x) - given, 20, 4000),
        };
        return {
          question: `${onePiece(gas)} of ${gas} has a mass of ${m} × 10⁻²⁶ kg. The gas is at ${num(start)} °C. What is its typical speed √(3 k T/m), in m/s? (k is 1.38 × 10⁻²³ joules per kelvin.)`,
          right: { value: v, why: `T = ${T} K, so 3 k T = ${four(top)} J. Divided by the mass that is ${num(round(v * v))}, and the root is ${num(round(v))} m/s.` },
          wrong: [
            ...(start > 0 ? [{ value: typical(m, start), why: `You put ${start} degrees Celsius into the formula. It counts from absolute zero: ${start} + 273 = ${T} K.`, mistake: "celsius" as const, work: [`√(3 × 1.38 × 10⁻²³ × ${start} / (${m} × 10⁻²⁶)) = ${num(round(typical(m, start)))} m/s`] }] : []),
            { value: v / Math.sqrt(3), why: "The 3 is missing. There are three directions, and each of them has ½ k T.", mistake: "one-direction", work: [`√(1.38 × 10⁻²³ × ${T} / (${m} × 10⁻²⁶)) = ${num(round(v / Math.sqrt(3)))} m/s`] },
            { value: v * v, why: "That is the square of the speed. The root is still missing.", mistake: "stopped-early", work: [`${four(top)} / (${m} × 10⁻²⁶) = ${num(round(v * v))}`] },
          ],
          typed: { unit: "m/s", hint: "First the temperature in kelvins. Then 3 k T, divided by m, and the root at the end." },
          solution: [`Count from absolute zero: ${num(start)} + 273 = ${T} K.`, `3 k T = 3 × 1.38 × 10⁻²³ × ${T} = ${four(top)} J.`, `Divide by the mass: v² = ${four(top)} / (${m} × 10⁻²⁶) = ${num(round(v * v))}.`, `The root is ${num(round(v))} m/s.`],
          sense: `Nitrogen at room temperature has about 500 m/s. ${m < 4.6 ? "This gas is lighter" : m > 4.7 ? "This gas is heavier" : "This is the same gas"}${T > 310 ? " and hotter" : T < 285 ? " and colder" : ""}, so ${num(round(v))} is sensible.`,
          proof: () => fromMole(m, T),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [slow, fast] = r.pick([["nitrogen", "helium"], ["oxygen", "neon"], ["argon", "neon"], ["carbon dioxide", "methane"], ["neon", "helium"], ["oxygen", "methane"], ["krypton", "argon"], ["methane", "helium"], ["nitrogen", "neon"]] as const), T = r.pick([200, 250, 300, 350]), of = (name: string) => HEAVY.find((g) => g[0] === name)![1], [ms, mf] = [of(slow), of(fast)], T2 = (T * ms) / mf, back = r.chance(0.35), T3 = (T * mf) / ms;
        const [who, other, mw, mo, value] = back ? [fast, slow, mf, ms, T3] : [slow, fast, ms, mf, T2];
        if (T < LIQUID[other] || value < LIQUID[who]) return null;
        return {
          question: `${capital(other)} ${pieces(other)} have ${mo} × 10⁻²⁶ kg, ${who} ${pieces(who)} ${mw} × 10⁻²⁶ kg. To what temperature, in kelvins, must you ${back ? "cool" : "heat"} ${who} so that its ${pieces(who)} are just as fast as those of ${other} at ${T} K?`,
          right: { value, why: `Equal speed needs T in step with the mass: ${T} × ${mw} / ${mo} = ${num(round(value))} K.` },
          wrong: [
            { value: T, why: "At the same temperature the energies are equal, not the speeds. The one with more mass is slower.", mistake: "same-speed", work: [`${T} K for both`] },
            { value: (T * mo) / mw, why: `Turned around. ${back ? "The light gas is too fast and has to be cooled" : "The heavy gas is too slow and has to be heated"}.`, mistake: "turned-over", work: [`${T} × ${mo} / ${mw} = ${num(round((T * mo) / mw))} K`] },
            { value: T * Math.sqrt(mw / mo), why: "You took the root. That would be right for a speed. The temperature goes with m v², and here v is the same, so it goes with m itself.", mistake: "square-or-root", work: [`${T} × √(${mw} / ${mo}) = ${num(round(T * Math.sqrt(mw / mo)))} K`] },
          ],
          typed: { unit: "K", hint: "m v² = 3 k T for both. The speed is the same. What does T go with, then?" },
          solution: ["For each gas m v² = 3 k T.", "The speeds are to be equal, so v² is the same, and T must go in step with the mass.", `${mw} / ${mo} = ${four(mw / mo)}, so T = ${T} × ${four(mw / mo)} = ${num(round(value))} K.`],
          sense: back ? "The light gas has to become quite cold before it is as slow as the heavy one." : "The heavy gas has to get much hotter, because each of its molecules needs more energy for the same speed.",
          proof: () => solve((x) => fromMole(mw, x) - fromMole(mo, T), 5, 5000),
        };
      }
      if (kind === 1) {
        const [start, m, T, single, unit, u, remark] = r.pick([
          ["A speck of smoke floats in air at", r.pick([1e-18, 2e-18, 5e-18, 1e-17]), 300, true, "mm/s", 1e3, "It trembles so quickly back and forth that nobody can follow this speed. One sees only a slow wandering."],
          ["A drop of fog hangs in air at", r.pick([1e-12, 2e-12, 5e-12]), 280, true, "millionths of a m/s", 1e6, "The bumps are still there, but such a large drop hardly notices them."],
          ["A cloud of rubidium atoms has been cooled by lasers to", 1.44e-25, r.pick([1e-6, 2e-6, 5e-6, 1e-5, 1e-4]), false, "cm/s", 100, "At room temperature the same atoms fly at nearly 300 m/s. A snail does about 0.1 cm in a second."],
          ["Neutrons in a reactor have bounced about in water until they are as warm as it is, at", 1.67e-27, r.pick([300, 320, 350, 400, 580]), false, "m/s", 1, "They are as light as hydrogen atoms, so they are fast, a few kilometers a second."],
          ["A virus floats in warm water at", r.pick([1e-19, 5e-19, 1e-18]), 310, true, "mm/s", 1e3, "The water stops it again at once and starts it anew, billions of times a second."],
          ["The free electrons in a hot gas have a temperature of", 9.1e-31, r.pick([10000, 12000, 20000, 50000]), false, "km/s", 1e-3, "They are so light that they are by far the fastest things in such a gas."],
        ] as const), v = Math.sqrt((3 * K * T) / m), below = num(m).includes("×") ? `(${num(m)})` : num(m);
        return {
          question: `${start} ${num(T)} K. ${single ? "It is bumped by the molecules around it until it has its share of energy, like one enormous molecule. Its mass is" : "Each of them has a mass of"} ${num(m)} kg, and k is 1.38 × 10⁻²³ joules per kelvin. What is ${single ? "its" : "their"} typical speed √(3 k T/m), in ${unit}?`,
          right: { value: v * u, why: `3 k T = ${four(3 * K * T)} J. Divided by the mass that is ${num(round(v * v))}, and the root is ${num(round(v))} m/s.` },
          wrong: [
            { value: (v * u) / Math.sqrt(3), why: "The 3 is missing: three directions, each with ½ k T.", mistake: "one-direction", work: [`√(k T/m) = ${num(round(v / Math.sqrt(3)))} m/s`] },
            { value: 500 * u, why: "You gave it the speed of the air molecules. At the same temperature the energy is equal, not the speed.", mistake: "same-speed", work: ["500 m/s, like nitrogen in a room"] },
            { value: v * v * u, why: "That is the square of the speed. The root is still missing.", mistake: "stopped-early", work: [`${four(3 * K * T)} / ${below} = ${num(round(v * v))}`] },
          ],
          typed: { unit, hint: "The rule holds for everything that has shared its energy, large or small: ½ m v² = (3/2) k T." },
          solution: ["The rule asks only for a temperature and a mass. It holds for atoms, for specks of dust and for single electrons.", `3 k T = 3 × 1.38 × 10⁻²³ × ${num(T)} = ${four(3 * K * T)} J.`, `v² = ${four(3 * K * T)} / ${below} = ${num(round(v * v))}, and v = ${num(round(v))} m/s.`, ...(u === 1 ? [] : [`That is ${num(round(v * u))} ${unit}.`])],
          sense: remark,
          // Another way: give the mass a push of energy (1/2) k T along each of the three directions, one after the other.
          proof: () => { const one = solve((x) => 0.5 * m * x * x - 0.5 * K * T, 0, 1e8); return Math.hypot(Math.hypot(one, one), one) * u; },
        };
      }
      const [gas, m] = r.pick([["hydrogen", 0.335], ["helium", 0.665], ["neon", 3.35], ["nitrogen", 4.65], ["oxygen", 5.31]] as const), [body, escape] = r.pick([["the Moon", 2380], ["Mars", 5030], ["the Earth", 11200], ["a small moon", 1500], ["Mercury", 4250]] as const), T = (m * 1e-26 * (escape / 6) ** 2) / (3 * K);
      if (T < 15 || T > 4000) return null;
      return {
        question: `A planet or moon keeps a gas for billions of years only if the typical speed of its molecules is less than about a sixth of the speed that is needed to escape. For ${body} the speed to escape is ${num(escape)} m/s. Up to which temperature, in kelvins, can it keep ${gas}? (${onePiece(gas)} has ${m} × 10⁻²⁶ kg, k = 1.38 × 10⁻²³ joules per kelvin.)`,
        right: { value: T, why: `The typical speed may be ${num(escape)} / 6 = ${num(round(escape / 6))} m/s. Then T = m v²/(3 k) = ${num(round(T))} K.` },
        wrong: [
          { value: T * 36, why: "You let the typical molecule fly at the full escape speed. Long before that the fastest ones are gone, and then the next fastest, until nothing is left.", mistake: "stopped-early", work: [`${m} × 10⁻²⁶ × ${num(escape)}² / (4.14 × 10⁻²³) = ${num(round(T * 36))} K`] },
          { value: T * 6, why: "A sixth of the speed is a thirty-sixth of the temperature. You divided only once by 6.", mistake: "square-or-root", work: [`${four(T * 36)} / 6 = ${num(round(T * 6))} K`] },
          { value: T * 3, why: "The 3 is missing in m v² = 3 k T.", mistake: "one-direction", work: [`m v²/k = ${num(round(T * 3))} K`] },
        ],
        typed: { unit: "K", hint: "First find the largest typical speed that is allowed. Then use ½ m v² = (3/2) k T." },
        solution: [`The typical speed may be at most ${num(escape)} / 6 = ${four(escape / 6)} m/s.`, `m v² = ${m} × 10⁻²⁶ × ${four(escape / 6)}² = ${four(m * 1e-26 * (escape / 6) ** 2)} J.`, `This is 3 k T, so T = ${four(m * 1e-26 * (escape / 6) ** 2)} / (4.14 × 10⁻²³) = ${num(round(T))} K.`],
        sense: "High in an atmosphere it is often much hotter than on the ground, about 1,000 K above the Earth. That is where the escaping happens.",
        proof: () => solve((x) => fromMole(m, x) * 6 - escape, 5, 20000),
      };
    },
  },
  {
    id: "gas-law", name: "The gas law",
    spot: "Pressure, volume, temperature and amount of a gas: some of them change, and one is asked. A tire, a can, a balloon, a bottle.",
    teach: [
      "Think of a room full of children who run around and bump into the walls. The walls are bumped more when there are more children, when the room is smaller, and when the children are livelier. That is the whole gas law: P = N k T/V. N is how many there are, V is the space, and T says how lively they are.",
      "Most questions compare a before with an after. Then you do not need k at all. Write down what changes and by what factor. Twice the molecules: times 2. Twice the space: divided by 2. From 300 K to 330 K: times 1.1. Multiply the factors, and you are done.",
      "Two traps wait here. The temperature must be counted from absolute zero, for that is where the bouncing ends. And the pressure must be the whole pressure. A gauge shows only how much more there is inside than outside, so add 1 atmosphere.",
      "What kind of gas it is does not matter. In a mixture each gas presses as if it were alone, and the pressures add.",
    ],
    see: {
      demo: { widget: "atoms" },
      guess: "Set the temperature to 20 °C and let the hits settle. Then go to 40 °C, twice as many degrees. How much will change? After that, find a setting with about half as many hits as at 20 °C.",
      saw: "From 20 to 40 °C hardly anything happens, only about 3 percent more hits. In kelvins it is a step from 293 to 313. Half as many hits you get only near −200 °C, which is 73 K, a quarter of 293. The atoms do not care where water freezes.",
    },
    plan: [
      "Turn every temperature into kelvins: Celsius plus 273.",
      "Turn every gauge pressure into the whole pressure: plus 1 atmosphere.",
      "List what changes, N, V, T, and what stays.",
      "Multiply the old value by one factor for each change. Ask each time: more or less?",
      "If a gauge is asked, take 1 atmosphere away at the end.",
    ],
    say: {
      ask: "The weather report says it will be 20 °C today and 40 °C in the desert. Is the pressure in a closed bottle there twice as high?",
      points: ["The pressure goes with the temperature counted from absolute zero", "20 °C is 293 K, and 40 °C is 313 K", "That is only about 7 percent more", "So the pressure is also about 7 percent higher"],
      model: "No. The molecules do not stop moving at 0 °C, that is only where water freezes. Their motion ends at −273 °C, so I have to count from there. Then it is 293 K here and 313 K in the desert, only about 7 percent more. The pressure in the closed bottle goes with that, so it is 7 percent higher and not twice as high.",
    },
    step: "The gas law",
    make: (r, level): Made | null => {
      /** The pressure in atmospheres from counting: molecules, each with (3/2) k T, and P = (2/3) U/V. */
      const count = (moles: number, liters: number, T: number) => ((2 / 3) * moles * 6.022e23 * 1.5 * 1.381e-23 * T) / (liters / 1000) / 101325;
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [T1, T2] = r.pick([[300, 600], [300, 450], [300, 390], [250, 300], [280, 350], [300, 360], [600, 300], [400, 300], [300, 240], [300, 200], [290, 580], [350, 280]] as const), P0 = r.pick([1, 1.2, 1.5, 2, 3, 4, 5]), P = (P0 * T2) / T1, thing = r.pick(["A sealed can", "A steel bottle", "A closed glass bulb", "A locked pressure cooker without water", "A welded tank"]);
          return {
            question: `${thing} holds gas at ${T1} K with a pressure of ${P0} ${P0 === 1 ? "atmosphere" : "atmospheres"}. It is ${T2 > T1 ? "heated" : "cooled"} to ${T2} K. What is the pressure now, in atmospheres?`,
            right: { value: P, why: `N and V stay the same, so P goes with T: ${P0} × ${T2} / ${T1} = ${num(P)}.` },
            wrong: [
              { value: (P0 * T1) / T2, why: `Turned around. ${T2 > T1 ? "Hotter gas presses harder" : "Colder gas presses less"}.`, mistake: "turned-over", work: [`${P0} × ${T1} / ${T2} = ${num((P0 * T1) / T2)}`] },
              { value: P0 * (T2 / T1) ** 2, why: "You squared the factor. It is the speed that goes in squared. The temperature already stands for v².", mistake: "square-or-root", work: [`${P0} × (${T2} / ${T1})² = ${num(P0 * (T2 / T1) ** 2)}`] },
              { value: (P0 * (T2 - 273)) / (T1 - 273), why: "You turned the kelvins into Celsius degrees first. The law counts from absolute zero, and the kelvins were right.", mistake: "celsius", work: [`${T1} K = ${num(T1 - 273)} °C, ${T2} K = ${num(T2 - 273)} °C`, `${P0} × ${num(T2 - 273)} / ${num(T1 - 273) } = ${num((P0 * (T2 - 273)) / (T1 - 273))}`] },
            ].filter((w) => w.value > 0),
            typed: { unit: "atmospheres", hint: "The number of molecules and the space do not change. What does the pressure go with, then?" },
            solution: ["The container is closed and does not change its size. So in P = N k T/V only T changes.", `T changes by the factor ${T2} / ${T1} = ${num(T2 / T1)}.`, `P = ${P0} × ${num(T2 / T1)} = ${many(P, "atmosphere")}.`],
            sense: T2 > T1 ? "This is why nobody should throw a closed can into a fire." : "As it cools, the molecules hit more gently and less often.",
            proof: () => (P0 * count(1, 10, T2)) / count(1, 10, T1),
          };
        }
        if (kind === 1) {
          const [thing, V1] = r.pick([["A cylinder with a piston", r.pick([2, 3, 4, 6, 12])], ["A syringe with its opening shut", r.pick([0.02, 0.05, 0.06])], ["A bellows with its opening shut", r.pick([3, 6, 9])]] as const), k = r.pick([2, 3, 4, 5, 1.5]), smaller = r.chance(0.6), V2 = smaller ? V1 / k : V1 * k, P0 = r.pick([1, 1.5, 2, 3]), P = smaller ? P0 * k : P0 / k;
          return {
            question: `${thing} holds ${V1} liters of air at ${P0} ${P0 === 1 ? "atmosphere" : "atmospheres"}. The space is slowly changed to ${many(V2, "liter")}, and the air keeps the temperature of the room. What is the pressure then, in atmospheres?`,
            right: { value: P, why: `N and T stay the same, so P V stays the same: ${P0} × ${V1} / ${num(V2)} = ${num(P)}.` },
            wrong: [
              { value: smaller ? P0 / k : P0 * k, why: `Turned around. In ${smaller ? "less" : "more"} space each piece of wall is hit ${smaller ? "more" : "less"} often.`, mistake: "turned-over", work: [`${P0} × ${num(V2)} / ${V1} = ${num(smaller ? P0 / k : P0 * k)}`] },
              { value: P0 * (smaller ? k ** 1.4 : k ** -1.4), why: "You used γ. That is for a quick change, when heat has no time to flow. Here it goes slowly and the temperature stays.", mistake: "rule-everywhere", work: [`${P0} ${smaller ? "×" : "/"} ${k} to the power 1.4 = ${num(P0 * (smaller ? k ** 1.4 : k ** -1.4))}`] },
              { value: P0, why: "The number of molecules is the same, but they are now more or less crowded. What counts is how many there are in each liter.", mistake: "crowded-is-more", work: ["Same air, same pressure"] },
            ],
            typed: { unit: "atmospheres", hint: "The amount of air and the temperature stay the same. So does P × V." },
            solution: ["No air gets out, and the temperature stays, so P V = N k T does not change.", `Before: ${P0} × ${V1} = ${num(P0 * V1)}. After: P × ${num(V2)} must be the same.`, `P = ${num(P0 * V1)} / ${num(V2)} = ${many(P, "atmosphere")}.`],
            sense: `${smaller ? "Less space, more hits on each piece of wall" : "More space, fewer hits on each piece of wall"}.`,
            proof: () => (P0 * count(1, V2, 293)) / count(1, V1, 293),
          };
        }
        const [thing, V1s] = r.pick([["A balloon", [2, 3, 4, 5]], ["The gas in a cylinder with a loose piston", [1, 2, 6, 10]], ["The air in a soft plastic bag", [0.5, 1, 2]], ["A party balloon filled with helium", [6, 8, 12]]] as const), V1 = r.pick(V1s), T1 = r.pick([280, 290, 300, 320, 250]), T2 = r.pick(thing.startsWith("The gas in a cylinder") ? [200, 210, 240, 270, 300, 330, 350, 360, 400, 450] : [200, 210, 220, 240, 250, 270, 330, 340, 350]), V = (V1 * T2) / T1;
        if (Math.abs(T2 / T1 - 1) < 0.08) return null;
        return {
          question: `${thing} takes up ${V1} ${V1 === 1 ? "liter" : "liters"} at ${T1} K. It is ${T2 > T1 ? "warmed" : "cooled"} to ${T2} K, and the pressure stays as it was, equal to that of the air outside. How many liters does it take up now?`,
          right: { value: V, why: `N and P stay the same, so V goes with T: ${V1} × ${T2} / ${T1} = ${num(V)} liters.` },
          wrong: [
            { value: (V1 * T1) / T2, why: `Turned around. ${T2 > T1 ? "Warmer gas needs more space" : "Colder gas needs less space"} at the same pressure.`, mistake: "turned-over", work: [`${V1} × ${T1} / ${T2} = ${num((V1 * T1) / T2)}`] },
            { value: V1, why: "The number of molecules is the same, but not the space they need. If they hit harder, fewer of them near each wall are enough for the same pressure.", mistake: "one-of-two", work: ["Same gas, same volume"] },
            { value: V1 * (T2 / T1) ** 2, why: "You squared the factor. The temperature itself already stands for the square of the speed.", mistake: "square-or-root", work: [`${V1} × (${T2} / ${T1})² = ${num(V1 * (T2 / T1) ** 2)}`] },
          ],
          typed: { unit: "liters", hint: "In P V = N k T, which two stay the same? What do the other two do?" },
          solution: ["The wall is soft or free to move, so the pressure stays equal to the one outside. N stays too.", "So in P V = N k T the volume goes with the absolute temperature.", `V = ${V1} × ${T2} / ${T1} = ${num(V)} liters.`],
          sense: "Put a balloon into the freezer and watch it get smaller, then warm it up again.",
          proof: () => { const n = 1, before = count(n, V1, T1); return solve((x) => before - count(n, x, T2), 0.01, 500); },
        };
      }
      if (level === 2) {
        const kind = r.int(0, 1);
        if (kind === 0) {
          const [thing, gauge] = r.pick([["A car tire", r.pick([2, 2.2, 2.4, 2.5])], ["A bicycle tire", r.pick([3, 4, 5, 6])], ["The tire of a truck", r.pick([7, 8])], ["A football", r.pick([0.6, 0.8, 0.9])], ["The tire of an airplane", r.pick([12, 14])]] as const), a = r.pick([-10, 0, 5, 7, 10, 15, 20]), b = r.pick([27, 35, 40, 47, 50, 60]), cool = r.chance(0.3), [t1, t2] = cool ? [b, a] : [a, b], T1 = t1 + 273, T2 = t2 + 273, P = ((gauge + 1) * T2) / T1 - 1;
          if (Math.abs(P - gauge) < 0.035 * gauge || Math.abs(t1) < 1) return null;
          return {
            question: `${thing} is at ${num(t1)} °C, and its gauge says ${gauge} atmospheres. No air gets in or out, and it hardly changes its size. What does the gauge say when it is at ${num(t2)} °C, in atmospheres?`,
            right: { value: P, why: `The whole pressure is ${gauge} + 1 = ${num(gauge + 1)}. It goes from ${T1} K to ${T2} K, so it becomes ${num(round(P + 1))}. The gauge shows 1 less: ${num(round(P))}.` },
            wrong: [
              { value: (gauge * T2) / T1, why: "You put the number from the gauge into the law. The molecules inside make the whole pressure, 1 atmosphere more than the gauge says.", mistake: "gauge-only", work: [`${gauge} × ${T2} / ${T1} = ${num((gauge * T2) / T1)}`] },
              { value: P + 1, why: "That is the whole pressure. The gauge shows how much of it is above the air outside, so 1 less.", mistake: "stopped-early", work: [`${num(gauge + 1)} × ${T2} / ${T1} = ${num(P + 1)}`] },
              { value: ((gauge + 1) * t2) / t1 - 1, why: "You used Celsius degrees. The law counts from absolute zero, so add 273 to both.", mistake: "celsius", work: [`${num(gauge + 1)} × ${num(t2)} / ${t1 < 0 ? `(${num(t1)})` : t1} − 1 = ${num(((gauge + 1) * t2) / t1 - 1)}`] },
              { value: ((gauge + 1) * T1) / T2 - 1, why: `Turned around. ${cool ? "Colder means less pressure" : "Warmer means more pressure"}.`, mistake: "turned-over", work: [`${num(gauge + 1)} × ${T1} / ${T2} − 1 = ${num(((gauge + 1) * T1) / T2 - 1)}`] },
            ].filter((w) => w.value > 0),
            typed: { unit: "atmospheres", hint: "Two things to put right first: the zero of the temperature, and the zero of the gauge." },
            solution: [`Temperatures from absolute zero: ${T1} K and ${T2} K.`, `Whole pressure: ${gauge} + 1 = ${many(gauge + 1, "atmosphere")}.`, `N and V stay, so P goes with T: ${num(gauge + 1)} × ${T2} / ${T1} = ${num(round(P + 1))}.`, `The gauge shows 1 atmosphere less: ${num(round(P))}.`],
            sense: `The change is ${cool ? "a loss" : "a gain"} of ${many(round(Math.abs(P - gauge), 2), "atmosphere")}. ${cool ? "In the first cold night of autumn many cars warn that a tire is low." : "This is why tires should be checked before the trip, while they are cold."}`,
            proof: () => { const n = (gauge + 1) / count(1, 30, T1); return count(n, 30, T2) - 1; },
          };
        }
        const [thing, V, P, t] = r.pick([["The lungs of a diver", r.pick([4, 5, 6]), r.pick([1, 2, 3]), 37], ["An open bottle without water in it", r.pick([0.5, 0.75, 1, 1.5]), 1, r.pick([0, 10, 20, 27])], ["A steel bottle for diving", r.pick([10, 12, 15]), r.pick([150, 200]), r.pick([10, 20, 27])], ["The cabin of a small car", r.pick([2000, 2500, 3000]), 1, r.pick([0, 20, 30])], ["A hot oven", r.pick([50, 60, 70]), 1, r.pick([180, 200, 227, 250])], ["A light bulb", r.pick([0.1, 0.15]), 0.8, r.pick([20, 27])]] as const), T = t + 273, Pa = round(P * 101.325), pv = round(Pa * V, 4), rt = round(R * T, 4), n = pv / rt;
        return {
          question: `${thing} ${thing === "The lungs of a diver" ? "hold" : "holds"} ${many(V, "liter")} of gas at ${num(t)} °C and a whole pressure of ${P} ${P === 1 ? "atmosphere" : "atmospheres"}, which is ${num(Pa)} thousand pascals. How many moles is that? (R = 8.31 joules per kelvin for a mole. A liter is a thousandth of a cubic meter.)`,
          right: { value: n, why: `ν = P V/(R T) = ${four(pv)} / (8.31 × ${T}) = ${num(round(n))} moles.` },
          wrong: [
            ...(t > 5 ? [{ value: pv / (R * t), why: `You put ${t} degrees Celsius into the law. It counts from absolute zero: ${T} K.`, mistake: "celsius" as const, work: [`${four(pv)} / (8.31 × ${t}) = ${num(round(pv / (R * t)))}`] }] : []),
            { value: rt / pv, why: "The fraction is upside down. More space and more pressure must mean more gas.", mistake: "turned-over", work: [`8.31 × ${T} / ${four(pv)} = ${num(round(rt / pv))}`] },
            { value: (2 * n) / 3, why: "You divided by (3/2) R T. That is the energy of motion of a mole. P V is only R T for each mole, two thirds of it.", mistake: "whole-or-inside", work: [`${four(pv)} / (1.5 × 8.31 × ${T}) = ${num(round((2 * n) / 3))}`] },
          ],
          typed: { unit: "moles", hint: "P V = ν R T. Thousand pascals times liters gives joules." },
          solution: [`Absolute temperature: ${num(t)} + 273 = ${T} K.`, `P V = ${num(Pa)} thousand pascals × ${many(V, "liter")} = ${four(pv)} joules.`, `For each mole P V would be R T = 8.31 × ${T} = ${four(rt)} joules.`, `So there are ${four(pv)} / ${four(rt)} = ${num(round(n))} moles.`],
          sense: `At 0 °C and 1 atmosphere a mole fills 22.4 liters. By that rule of thumb it would be about ${num(round((V * P) / 22.4, 2))} moles, ${t > 5 ? "more than there really are, because this gas is warmer" : "and so it is here"}.`,
          proof: () => solve((x) => count(x, V, T) - P, 0, 1e4),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [Va, Vb, Pa, Pb] = [r.pick([2, 3, 4, 5, 6, 10, 12]), r.pick([1, 2, 3, 5, 8, 10]), r.pick([2, 3, 4, 5, 6, 8]), r.pick([0, 1, 1, 1.5, 2])], P = (Pa * Va + Pb * Vb) / (Va + Vb);
        if (Va === Vb || Pa === Pb) return null;
        const [ga, gb] = r.pick([["helium", "argon"], ["nitrogen", "oxygen"], ["neon", "helium"], ["air", "carbon dioxide"]] as const);
        return {
          question: `A bottle of ${Va} liters holds ${ga} at ${Pa} atmospheres. A second bottle of ${Vb} ${Vb === 1 ? "liter" : "liters"} ${Pb === 0 ? "is completely empty" : `holds ${gb} at ${Pb} ${Pb === 1 ? "atmosphere" : "atmospheres"}`}. A valve between them is opened. The temperature is the same at the start and in the end. What is the pressure in the end, in atmospheres?`,
          right: { value: P, why: `The amounts go with P V: ${num(Pa * Va)} ${Pb === 0 ? "and nothing" : `and ${num(Pb * Vb)}`}. Together ${num(Pa * Va + Pb * Vb)} in ${Va + Vb} liters, which is ${many(P, "atmosphere")}.` },
          wrong: [
            { value: (Pa + Pb) / 2, why: "You took the middle of the two pressures. That is right only for two equal bottles. The larger one brings more gas.", mistake: "one-of-two", work: [`(${Pa} + ${Pb}) / 2 = ${num((Pa + Pb) / 2)}`] },
            { value: Pa + Pb, why: "Pressures of two gases add when both are in the same space. Here each first spreads into both bottles, and that makes it thinner.", mistake: "crowded-is-more", work: [`${Pa} + ${Pb} = ${num(Pa + Pb)}`] },
            { value: (Pa * Va + Pb * Vb) / Va, why: `You left out the space of the second bottle. The gas now has ${Va + Vb} liters.`, mistake: "one-of-two", work: [`${num(Pa * Va + Pb * Vb)} / ${Va} = ${num((Pa * Va + Pb * Vb) / Va)}`] },
          ],
          typed: { unit: "atmospheres", hint: "At one temperature the amount of gas goes with P × V. Add the amounts, then share them over the whole space." },
          solution: ["At the same temperature the number of molecules goes with P V, for every kind of gas.", `First bottle: ${Pa} × ${Va} = ${num(Pa * Va)}. Second bottle: ${Pb === 0 ? "0" : `${Pb} × ${Vb} = ${num(Pb * Vb)}`}.`, `Together ${num(Pa * Va + Pb * Vb)}, now in ${Va} + ${Vb} = ${Va + Vb} liters.`, `P = ${num(Pa * Va + Pb * Vb)} / ${Va + Vb} = ${many(P, "atmosphere")}.`],
          sense: `It lies between ${Pb} and ${Pa}, and closer to the pressure of the larger bottle.`,
          proof: () => { const a = Pa / count(1, Va, 295), b = Pb / count(1, Vb, 295); return count(a, Va + Vb, 295) + count(b, Va + Vb, 295); },
        };
      }
      if (kind === 1) {
        const [km, share, cold] = r.pick([[5, 0.53, -18], [10, 0.26, -50], [15, 0.12, -56], [20, 0.055, -56], [30, 0.012, -47]] as const), V1 = r.pick([1, 1.5, 2, 2.5, 3, 4, 5]), t1 = r.pick([10, 15, 20, 25, 27]), T1 = t1 + 273, T2 = cold + 273, V = (V1 * T2) / (share * T1);
        return {
          question: `A soft weather balloon takes up ${many(V1, "cubic meter")} of helium on the ground, at ${t1} °C and 1 atmosphere. At a height of ${km} km the air has only ${share} atmospheres and is at ${num(cold)} °C. The balloon always has the pressure and the temperature of the air around it. How many cubic meters does it take up there?`,
          right: { value: V, why: `The lower pressure lets it grow by 1 / ${share} = ${four(1 / share)}, the cold shrinks it by ${T2} / ${T1} = ${four(T2 / T1)}. Together ${num(round(V))} cubic meters.` },
          wrong: [
            { value: V1 / share, why: "You followed the pressure alone. It is also much colder up there, and that makes the gas shrink.", mistake: "one-of-two", work: [`${num(V1)} / ${share} = ${num(round(V1 / share))} cubic meters`] },
            { value: (V1 * T1) / (share * T2), why: "The temperature went in upside down. Colder gas takes up less space.", mistake: "turned-over", work: [`${num(V1)} / ${share} × ${T1} / ${T2} = ${num(round((V1 * T1) / (share * T2)))}`] },
            { value: (V1 * share * T2) / T1, why: "The pressure went in the wrong way. Less pressure from outside lets the balloon grow.", mistake: "turned-over", work: [`${num(V1)} × ${share} × ${T2} / ${T1} = ${num(round((V1 * share * T2) / T1))}`] },
          ],
          typed: { unit: "cubic meters", hint: "Two things change, P and T. Find a factor for each, and ask each time: does it make the balloon larger or smaller?" },
          solution: [`Absolute temperatures: ${T1} K below, ${T2} K above.`, "N stays the same, so V goes with T/P.", `Pressure: from 1 to ${share}, so the volume grows by 1 / ${share} = ${four(1 / share)}.`, `Temperature: it shrinks by ${T2} / ${T1} = ${four(T2 / T1)}.`, `${num(V1)} × ${four(1 / share)} × ${four(T2 / T1)} = ${num(round(V))} cubic meters.`],
          sense: "Weather balloons are filled only a little on the ground. They must have room to grow, and high up they burst in the end.",
          proof: () => { const n = 1 / count(1, V1, T1); return solve((x) => share - count(n, x, T2), 1e-3, 1e7); },
        };
      }
      const V = r.pick([5, 10, 12, 20, 40, 50]), P1 = r.pick([60, 80, 100, 150, 200]), t1 = r.pick([-10, 0, 7, 10, 20]), t2 = r.pick([27, 30, 40, 47]), used = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]), T1 = t1 + 273, T2 = t2 + 273, P = P1 * (1 - used) * (T2 / T1), gas = r.pick(["oxygen", "air", "helium", "nitrogen"]);
      return {
        question: `A steel bottle of ${V} liters is full of ${gas} at ${P1} atmospheres and ${num(t1)} °C. ${num(100 * used)} percent of the gas is let out. Then the bottle is closed and stands in the sun until it is at ${t2} °C. What is the pressure in it then, in atmospheres?`,
        right: { value: P, why: `${num(1 - used)} of the molecules are left, and the temperature goes from ${T1} K to ${T2} K: ${P1} × ${num(1 - used)} × ${four(T2 / T1)} = ${num(P)}.` },
        wrong: [
          { value: P1 * (1 - used), why: "You counted the gas that is left and forgot that it gets warmer.", mistake: "one-of-two", work: [`${P1} × ${num(1 - used)} = ${num(P1 * (1 - used))}`] },
          { value: (P1 * T2) / T1, why: "You counted the warming and forgot that some of the gas is gone.", mistake: "one-of-two", work: [`${P1} × ${T2} / ${T1} = ${num((P1 * T2) / T1)}`] },
          { value: P1 * used * (T2 / T1), why: "You used the part that was let out. What presses on the walls is the part that is still inside.", mistake: "one-of-two", work: [`${P1} × ${num(used)} × ${four(T2 / T1)} = ${num(P1 * used * (T2 / T1))}`] },
          ...(t1 > 0 ? [{ value: (P1 * (1 - used) * t2) / t1, why: "You used Celsius degrees. The law counts from absolute zero.", mistake: "celsius" as const, work: [`${P1} × ${num(1 - used)} × ${t2} / ${t1} = ${num((P1 * (1 - used) * t2) / t1)}`] }] : []),
        ],
        typed: { unit: "atmospheres", hint: "Two things change: how many molecules there are, and the temperature. Find a factor for each. The size of the bottle does not matter." },
        solution: ["The bottle keeps its size, so P goes with N T.", `N: ${num(100 * used)} percent are gone, so ${num(100 * (1 - used))} percent are left, a factor of ${num(1 - used)}.`, `T: from ${T1} K to ${T2} K, a factor of ${four(T2 / T1)}.`, `P = ${P1} × ${num(1 - used)} × ${four(T2 / T1)} = ${many(P, "atmosphere")}.`],
        sense: `The ${V} liters were not needed. They stay the same, so they cancel.`,
        proof: () => { const n = P1 / count(1, V, T1); return count(n * (1 - used), V, T2); },
      };
    },
  },
  {
    id: "ways-of-moving", name: "A share for every way of moving",
    spot: "Molecules of several atoms: how much energy is in the flight, how much in turning and shaking, and what that means for γ or for heating the gas.",
    teach: [
      "Imagine that energy is handed out like pocket money: ½ k T for every way in which something can move by itself. A single atom can move left and right, up and down, forward and back. That is three ways, so (3/2) k T. It has nothing else to do.",
      "Two atoms joined by a spring make six ways in all, three for each atom. Sort them anew: three for flying as a whole, two for turning, one for shaking along the spring. The flight still gets (3/2) k T. The rest is inside.",
      "So for r atoms all motion together is (3/2) r k T, the flight is (3/2) k T, and the inside is (3/2)(r − 1) k T. (A shaking bond also stores a share in its stretch.) Only the flight pushes on the walls. That is why P V = N k T holds for large and small molecules alike.",
      "Here is what it means for γ. If each molecule has f shares, then P V is k T while the energy is f times ½ k T, so γ − 1 = 2/f. Three shares give 5/3, five give 7/5. And here Newton's world breaks: at room temperature the shaking takes no share at all. That is the first sign of quantum mechanics in a gas.",
    ],
    see: {
      demo: { plot: "frozen" },
      guess: "This is a gas with two atoms in each molecule. The old theory gives γ = 1.29 at every temperature. What will the real curve do at 300 K, at 1,000 K and at 3,000 K? At which end will the old theory be right?",
      saw: "At 300 K γ is 1.40, and only 3 percent of the shaking is awake. At 1,000 K it is 1.32, with 65 percent awake. At 3,000 K it has come down to 1.29. The old theory is right only when it is hot. In the cold the shaking sleeps.",
    },
    plan: [
      "How many atoms has the molecule? Call it r.",
      "Which energy is asked: the flight, the inside, or all of it?",
      "Flight: (3/2) k T, always. All motion: (3/2) r k T. Inside: the difference.",
      "For γ count the shares f that are awake: γ = 1 + 2/f.",
      "Ask whether the rule holds here. At room temperature small molecules turn but hardly shake.",
    ],
    say: {
      ask: "Why does it take more heat to warm a gas of large molecules by one degree than a gas of single atoms?",
      points: ["The temperature is about the energy of each way of moving", "A single atom has only three ways, its flight", "A large molecule can also turn and shake", "Each of these ways takes its share of the heat"],
      model: "When I warm a gas by one degree, every way of moving that is awake has to get its bit of extra energy. A single atom can only fly, so it needs three shares. A large molecule also turns and shakes, and those ways take shares too. The flight, which the thermometer feels, gets only a part of the heat. So I need more heat for the same degree.",
    },
    step: "Molecules that turn and shake",
    make: (r, level): Made | null => {
      const MOLECULES = [["oxygen", 2], ["carbon monoxide", 2], ["carbon dioxide", 3], ["water vapor", 3], ["sulfur dioxide", 3], ["ammonia", 4], ["methane", 5], ["ethylene", 6], ["ethane", 8], ["alcohol vapor", 9], ["propane", 11], ["benzene vapor", 12], ["gasoline vapor", 26]] as const;
      /** Goes through the atoms one by one and hands out a share for every direction in which each can move. */
      const handOut = (atoms: number) => { let shares = 0; for (let a = 0; a < atoms; a++) for (let direction = 0; direction < 3; direction++) shares += 0.5; return shares; };
      /** Squeezes a gas with f shares a little, step by step, and reads γ off the pressure. */
      const measured = (f: number) => Math.log(squeezed(2 / f, 1.2).pressure) / Math.log(1.2);
      const [name, atoms] = r.pick(MOLECULES);
      if (level === 1) {
        const ask = r.int(0, 2), all = 1.5 * atoms, inside = all - 1.5, value = [all, inside, 1.5][ask], warm = r.chance(0.35);
        const what = ["of motion in all", "of turning and shaking", "of flying along as a whole"][ask];
        if (warm) {
          const T = r.pick([400, 500, 600, 800, 1000]), kT = K * T * 1e21;
          return {
            question: `${capital(name)}, with ${atoms} atoms in each molecule, is at ${num(T)} K. Take the rule at its word. How much energy ${what} does each molecule have on average, in units of 10⁻²¹ joules? (k is 1.38 × 10⁻²³ joules per kelvin.)`,
            right: { value: value * kT, why: `k T is ${num(kT)} of these units. ${["All motion together is (3/2) r k T", "The inside has (3/2)(r − 1) k T", "The flight has (3/2) k T, for every molecule"][ask]}, so ${num(value)} × ${num(kT)} = ${num(value * kT)}.` },
            wrong: [
              ...(ask !== 0 ? [{ value: all * kT, why: `That is all motion together. ${ask === 1 ? "The flight of the molecule as a whole has to be taken away" : "The flight as a whole has only (3/2) k T of it"}.`, mistake: "whole-or-inside", work: [`${num(all)} × ${num(kT)} = ${num(all * kT)}`] }] : []),
              ...(ask !== 1 ? [{ value: inside * kT, why: `That is only the turning and shaking. ${ask === 0 ? "The flight comes on top" : "The question is about the flight"}.`, mistake: "whole-or-inside", work: [`${num(inside)} × ${num(kT)} = ${num(inside * kT)}`] }] : []),
              ...(ask !== 2 ? [{ value: 1.5 * kT, why: "That is the flight alone.", mistake: "whole-or-inside", work: [`1.5 × ${num(kT)} = ${num(1.5 * kT)}`] }] : []),
              { value: (value * kT) / 1.5, why: "You took k T for each piece. It is ½ k T for each direction, and there are three directions, so (3/2) k T.", mistake: "one-direction", work: [`${num(value / 1.5)} × ${num(kT)} = ${num((value * kT) / 1.5)}`] },
            ],
            typed: { unit: "× 10⁻²¹ J", hint: "First how many k T, then what k T is in joules." },
            solution: [`Each of the ${atoms} atoms has (3/2) k T. That makes ${num(all)} k T of motion in all.`, `The flight as a whole has (3/2) k T of it, and the inside has the rest, ${num(inside)} k T.`, `k T = 1.38 × 10⁻²³ × ${num(T)} = ${num(kT)} × 10⁻²¹ J.`, `So the answer is ${num(value)} × ${num(kT)} = ${num(value * kT)}.`],
            sense: "Visible photons have about 400 of these units. So a warm gas does not glow.",
            proof: () => (ask === 0 ? handOut(atoms) : ask === 1 ? handOut(atoms) - handOut(1) : handOut(1)) * kT,
          };
        }
        const who = r.pick(PEOPLE);
        return {
          question: `${who} takes the rule at its word for hot ${name}, with ${atoms} atoms in each molecule. How much energy ${what} does each molecule have on average, in units of k T?`,
          right: { value, why: [`Each atom has (3/2) k T, and there are ${atoms}: ${num(all)} k T.`, `All motion is ${num(all)} k T, and 1.5 of it belongs to the flight. ${num(inside)} k T are left.`, "The molecule as a whole flies like a single atom, with (3/2) k T, however many atoms it has."][ask] },
          wrong: [
            ...(ask !== 0 ? [{ value: all, why: ask === 1 ? "That is all motion together. Take away the 1.5 for the flight as a whole." : "That is all motion together, with the turning and shaking.", mistake: "whole-or-inside", work: [`1.5 × ${atoms} = ${num(all)}`] }] : []),
            ...(ask !== 1 ? [{ value: inside, why: ask === 0 ? "That is the turning and shaking only. The flight comes on top." : "That is the turning and shaking. The flight is the other part.", mistake: "whole-or-inside", work: [`1.5 × ${atoms - 1} = ${num(inside)}`] }] : []),
            ...(ask !== 2 ? [{ value: 1.5, why: "That is the flight alone, or one single atom.", mistake: "whole-or-inside", work: ["(3/2) k T"] }] : []),
            { value: value * 2, why: "You took a whole k T for each direction. It is ½ k T.", mistake: "whole-or-inside", work: [`3 × ${num(value / 1.5)} = ${num(value * 2)}`] },
            { value: value / 3, why: "You counted one direction only. Each atom has three, with ½ k T each.", mistake: "one-direction", work: [`½ × ${num(value / 1.5)} = ${num(value / 3)}`] },
          ],
          typed: { unit: "k T", hint: "Each atom has (3/2) k T. The molecule flying as a whole also has (3/2) k T. What is asked?" },
          solution: [`Each of the ${atoms} atoms has (3/2) k T, bound or not: ${num(all)} k T in all.`, "The molecule as a whole flies like one single atom, with (3/2) k T.", `The rest, ${num(all)} − 1.5 = ${num(inside)} k T, is turning and shaking. ${["All of it was asked", "This part was asked", "The flight was asked"][ask]}: ${num(value)} k T.`],
          sense: ask === 2 ? "The answer does not depend on the kind of molecule. That is why the gas law does not either." : "The larger the molecule, the more of its energy is hidden inside.",
          proof: () => (ask === 0 ? handOut(atoms) : ask === 1 ? handOut(atoms) - handOut(1) : handOut(1)),
        };
      }
      if (level === 2) {
        const CASES = [["helium, whose atoms can only fly", 3, "3 ways to fly"], ["nitrogen at room temperature, whose molecules fly and turn but do not shake", 5, "3 ways to fly and 2 to turn"], ["hydrogen at −220 °C, whose molecules fly but neither turn nor shake", 3, "3 ways to fly"], ["ammonia at a temperature where its molecules fly and turn in three ways but do not shake", 6, "3 ways to fly and 3 to turn"], ["oxygen so hot that it also shakes, with one share for the motion and one for the stretched bond", 7, "3 ways to fly, 2 to turn, and 2 shares for the shaking"], ["argon, whose atoms can only fly", 3, "3 ways to fly"], ["air at room temperature, whose molecules fly and turn but do not shake", 5, "3 ways to fly and 2 to turn"], ["carbon monoxide at room temperature, whose molecules fly and turn but do not shake", 5, "3 ways to fly and 2 to turn"], ["methane in the cold, whose molecules fly and turn in three ways but do not shake", 6, "3 ways to fly and 3 to turn"]] as const;
        const [gas, f, list] = r.pick(CASES), gamma = 1 + 2 / f;
        if (r.chance(0.25)) return {
          question: `Think of ${gas}. Every share is ½ k T. What is γ for this gas?`,
          right: { value: gamma, why: `There are ${f} shares, so the energy is ${f}/2 of k T for each molecule, while P V is k T. γ − 1 = 2/${f}, and γ = ${num(gamma)}.` },
          wrong: [
            { value: 2 / f, why: "That is γ − 1. Add the 1.", mistake: "stopped-early", work: [`2 / ${f} = ${num(2 / f)}`] },
            { value: 1 + f / 2, why: "The fraction is turned over. More ways of moving take up more of the work, so γ must get smaller.", mistake: "turned-over", work: [`1 + ${f} / 2 = ${num(1 + f / 2)}`] },
            ...(f === 3 ? [{ value: 1.4, why: "1.4 belongs to pairs of atoms that also turn. Here only the three ways to fly take a share.", mistake: "rule-everywhere" as const, work: ["γ = 1.4, as for air"] }] : [{ value: 5 / 3, why: "5/3 is for a gas that can only fly. Here the molecules also have other ways to move.", mistake: "rule-everywhere" as const, work: ["γ = 5/3, as for helium"] }]),
          ],
          typed: { unit: "", hint: "Count the shares f. The energy is f × ½ k T for each molecule, and P V = (γ − 1) U." },
          solution: [`Count the shares: ${list}, so f = ${f}.`, `Each molecule has the energy ${f} × ½ k T, and P V for each molecule is k T.`, `P V = (γ − 1) U gives γ − 1 = 1 / (${f}/2) = 2/${f}.`, `γ = 1 + ${num(2 / f)} = ${num(gamma)}.`],
          sense: "It always lies between 1 and 5/3. The more ways to move, the closer to 1.",
          proof: () => measured(f),
        };
        // Warmed by more than this, cold hydrogen would begin to turn.
        const moles = r.pick([0.5, 1, 2, 3, 4, 5, 10]), dT = r.pick(gas.startsWith("hydrogen") ? [5, 10] : [5, 10, 20, 30, 40, 50]), Q = (f / 2) * R * moles * dT;
        return {
          question: `A closed steel bottle holds ${moles} ${moles === 1 ? "mole" : "moles"} of ${gas}. How many joules does it take to warm the gas by ${dT} kelvins? (R = N₀ k = 8.31 joules per kelvin. Leave the bottle itself out.)`,
          right: { value: Q, why: `There are ${f} shares of ½ R for each mole and kelvin: ${f}/2 × 8.31 × ${moles} × ${dT} = ${num(round(Q))} J.` },
          wrong: [
            ...(f === 3 ? [{ value: (5 / 3) * Q, why: "You counted turning as well. Here the molecules only fly.", mistake: "rule-everywhere" as const, work: [`5/2 × 8.31 × ${moles} × ${dT} = ${num(round((5 / 3) * Q))} J`] }] : [{ value: (3 / f) * Q, why: "You counted only the flight. The other ways of moving take their shares of the heat as well.", mistake: "whole-or-inside" as const, work: [`3/2 × 8.31 × ${moles} × ${dT} = ${num(round((3 / f) * Q))} J`] }]),
            { value: 2 * Q, why: "Each share is ½ k T, not a whole k T.", mistake: "whole-or-inside", work: [`${f} × 8.31 × ${moles} × ${dT} = ${num(round(2 * Q))} J`] },
            { value: (2 * Q) / f, why: "That is one R T for each mole, which is P V. The energy has a share for every way of moving.", mistake: "whole-or-inside", work: [`8.31 × ${moles} × ${dT} = ${num(round((2 * Q) / f))} J`] },
          ],
          typed: { unit: "J", hint: "Count the shares. For one mole each of them takes ½ R for every kelvin." },
          solution: [`Count the shares: ${list}, so f = ${f}.`, `The space does not change, so no work is done, and all the heat stays in the ${f === 3 ? "flight of the atoms or molecules" : "molecules"}.`, `For each mole and each kelvin that is ${f}/2 × 8.31 = ${num((f / 2) * R)} J.`, `Times ${moles} × ${dT}: ${num(round(Q))} J.`],
          sense: `A gram of water needs 4.2 J for one kelvin. This is as much as ${num(Q / 4.18 / dT, 2)} grams of water would take.`,
          proof: () => { let heat = 0; for (let way = 0; way < f; way++) heat += 0.5 * 1.381e-23 * dT * 6.022e23 * moles; return heat; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [gas, atomsIn, g, T] = r.pick([["Hydrogen", 2, 1.67, 40], ["Hydrogen", 2, 1.4, 300], ["Oxygen", 2, 1.4, 300], ["Oxygen", 2, 1.29, 3500], ["Nitrogen", 2, 1.4, 290], ["Chlorine", 2, 1.29, 1500], ["Mercury vapor", 1, 1.67, 700], ["Methane", 5, 1.33, 200], ["Ammonia", 4, 1.33, 250], ["Carbon monoxide", 2, 1.4, 300]] as const), f = 2 / (g - 1), whole = Math.round(f), full = atomsIn === 1 ? 3 : 3 * atomsIn + (atomsIn === 2 ? 1 : 3 * atomsIn - 6), askEnergy = r.chance(0.6), n = r.pick([1, 2, 3, 4, 5]), dT = r.pick(T === 40 ? [5, 10] : [10, 20, 50, 100]), Q = (whole / 2) * R * n * dT;
        const reading = whole === 3 ? "Only the 3 shares of the flight are awake" : whole === 5 ? "These are 3 for the flight and 2 for the turning. The shaking takes none" : whole === 6 ? "These are 3 for the flight and 3 for the turning. The shaking takes none" : "These are 3 for the flight, 2 for the turning and 2 for the shaking";
        if (askEnergy) return {
          question: `In an experiment γ of ${gas.toLowerCase()}, with ${atomsIn} ${atomsIn === 1 ? "atom" : "atoms"} in a molecule, is measured at about ${num(T)} K. It is ${g}. How many joules does it take, by this measurement, to warm ${n} ${n === 1 ? "mole" : "moles"} of it by ${dT} kelvins in a closed bottle? (R = 8.31 joules per kelvin.)`,
          right: { value: Q, why: `γ − 1 = 2/f gives f = 2/${num(g - 1)}, ${Math.abs(f - whole) < 0.005 ? "" : "about "}${whole} shares. So ${whole}/2 × 8.31 × ${n} × ${dT} = ${num(round(Q))} J.` },
          wrong: [
            ...(full !== whole ? [{ value: (full / whole) * Q, why: `You trusted the full rule with all ${full} shares. The measured γ says that some of the motions take none.`, mistake: "rule-everywhere" as const, work: [`${full}/2 × 8.31 × ${n} × ${dT} = ${num(round((full / whole) * Q))} J`] }] : []),
            ...(whole !== 3 ? [{ value: (3 / whole) * Q, why: "You counted only the flight. The measured γ says that more ways take part.", mistake: "whole-or-inside" as const, work: [`3/2 × 8.31 × ${n} × ${dT} = ${num(round((3 / whole) * Q))} J`] }] : []),
            { value: (g - 1) * R * n * dT, why: "You multiplied by γ − 1. The energy is P V divided by γ − 1.", mistake: "turned-over", work: [`${num(g - 1)} × 8.31 × ${n} × ${dT} = ${num(round((g - 1) * R * n * dT))} J`] },
            { value: 2 * Q, why: "Each share is ½ k T, not a whole one.", mistake: "whole-or-inside", work: [`${whole} × 8.31 × ${n} × ${dT} = ${num(round(2 * Q))} J`] },
          ],
          typed: { unit: "J", hint: "P V = (γ − 1) U. For a mole P V = R T. So how much energy is there for each kelvin?" },
          solution: [`P V = (γ − 1) U, and for a mole P V = R T. So U = R T/(γ − 1).`, `1/(γ − 1) = 1/${num(g - 1)} = ${num(1 / (g - 1))}, ${Math.abs(f - whole) < 0.005 ? "and that is" : "about"} ${whole}/2. So ${whole} shares are awake.`, `For each mole and kelvin: ${whole}/2 × 8.31 = ${num((whole / 2) * R)} J.`, `Times ${n} × ${dT}: ${num(round(Q))} J.`],
          sense: "So γ, which one can hear in the speed of sound, tells how much heat a gas can take. Two very different measurements fit together.",
          proof: () => { const share = solve((x) => measured(2 / x) - (1 + 2 / whole), 0.05, 1); return (R * n * dT) / share; },
        };
        return {
          question: `${gas} has ${atomsIn} ${atomsIn === 1 ? "atom" : "atoms"} in a molecule. At about ${num(T)} K its γ is measured, and it is ${g}. How many shares of ½ k T does each molecule take at this temperature?`,
          right: { value: whole, why: `γ − 1 = 2/f, so f = 2 / ${num(g - 1)}, which is ${Math.abs(f - whole) < 0.005 ? "" : "about "}${whole}.` },
          wrong: [
            ...(full !== whole ? [{ value: full, why: `That is what the rule of Newton's world gives. But then γ would be ${num(1 + 2 / full)}, and it was measured to be ${g}.`, mistake: "rule-everywhere" as const, work: [`All ways of moving, and the stretched bonds: ${full}`] }] : []),
            { value: 3 * atomsIn === whole ? whole / 2 : 3 * atomsIn, why: 3 * atomsIn === whole ? "You took a whole k T for each share. It is ½ k T." : "You counted three ways for each atom, as if all of them took part. The measurement says otherwise.", mistake: 3 * atomsIn === whole ? "whole-or-inside" : "rule-everywhere", work: [3 * atomsIn === whole ? `1 / ${num(g - 1)} = ${num(1 / (g - 1))}` : `3 × ${atomsIn} = ${3 * atomsIn}`] },
            { value: 1 / (g - 1), why: "That is the energy counted in k T. Each share is only half of that, so there are twice as many.", mistake: "whole-or-inside", work: [`1 / ${num(g - 1)} = ${num(1 / (g - 1))}`] },
          ],
          typed: { unit: "shares", hint: "The energy of a molecule is f × ½ k T, and P V for one molecule is k T. Then γ − 1 = 2/f." },
          solution: ["For each molecule P V is k T and the energy is f × ½ k T. So γ − 1 = 2/f.", `f = 2 / (γ − 1) = 2 / ${num(g - 1)} = ${num(f)}${Math.abs(f - whole) < 0.005 ? "" : `, so ${whole}`}.`, `${reading}.`],
          sense: whole < full ? "Some of the motions refuse their share. Newton's laws cannot explain that, and quantum mechanics can: the steps of energy are too high for them." : "Here all the motions take part, as the old rule wants.",
          proof: () => Math.round(solve((x) => measured(x) - g, 1.5, 30)),
        };
      }
      if (kind === 1) {
        const [a, fa, b, fb] = r.pick([["helium", 3, "nitrogen", 5], ["argon", 3, "air", 5], ["neon", 3, "oxygen", 5], ["helium", 3, "ammonia", 6], ["argon", 3, "hydrogen", 5]] as const), na = r.pick([1, 2, 3, 4, 5]), nb = r.pick([1, 2, 3, 4, 5]), f = (na * fa + nb * fb) / (na + nb), gamma = 1 + 2 / f, middle = (na * (1 + 2 / fa) + nb * (1 + 2 / fb)) / (na + nb);
        return {
          question: `${na} ${na === 1 ? "mole" : "moles"} of ${a} (${fa} shares of ½ k T for each atom) ${na === 1 ? "is" : "are"} mixed with ${nb} ${nb === 1 ? "mole" : "moles"} of ${b} (${fb} shares for each molecule). How many shares does a molecule of the mixture have on average?`,
          right: { value: f, why: `The shares add up: (${na} × ${fa} + ${nb} × ${fb}) / ${na + nb} = ${num(f)}. With this γ is 1 + 2/${num(f)} = ${num(gamma)}.` },
          wrong: [
            ...(na === nb ? [{ value: fa + fb, why: "That is what one atom and one molecule have together. Share it between the two of them.", mistake: "stopped-early" as const, work: [`${fa} + ${fb} = ${fa + fb}`] }] : [{ value: (fa + fb) / 2, why: "You took the middle of the two. That is right only for equal amounts.", mistake: "one-of-two" as const, work: [`(${fa} + ${fb}) / 2 = ${num((fa + fb) / 2)}`] }]),
            { value: na * fa + nb * fb, why: "That is all shares of all moles together. Divide by the number of moles.", mistake: "stopped-early", work: [`${na} × ${fa} + ${nb} × ${fb} = ${na * fa + nb * fb}`] },
            { value: (na * fb + nb * fa) / (na + nb), why: "The two amounts got swapped.", mistake: "turned-over", work: [`(${na} × ${fb} + ${nb} × ${fa}) / ${na + nb} = ${num((na * fb + nb * fa) / (na + nb))}`] },
          ],
          typed: { unit: "shares", hint: "Add up the shares of everything in the bottle, then divide by the number of molecules." },
          solution: [`${capital(a)}: ${na} × ${fa} = ${na * fa} shares. ${capital(b)}: ${nb} × ${fb} = ${nb * fb} shares.`, `Together ${na * fa + nb * fb} shares for ${na + nb} moles.`, `On average ${na * fa + nb * fb} / ${na + nb} = ${num(f)} for each molecule.`],
          sense: `From this γ of the mixture is 1 + 2/${num(f)} = ${num(gamma)}. The average of the two γ would be ${num(middle)}, close, but not the same. It is the energies that add.`,
          // Another way: squeeze both together in small steps, and see how much the pressure grows.
          proof: () => { const total = (na * fa + nb * fb) / 2 / (na + nb); return 2 / (Math.log(squeezed(1 / total, 1.3).pressure) / Math.log(1.3) - 1); },
        };
      }
      const [gas, f, words] = r.pick([["air", 5, "Its molecules fly and turn, 5 shares of ½ k T"], ["helium", 3, "Its atoms can only fly, 3 shares of ½ k T"], ["nitrogen", 5, "Its molecules fly and turn, 5 shares of ½ k T"], ["hot oxygen", 7, "Its molecules fly, turn and shake, 7 shares of ½ k T"], ["ammonia", 6, "Its molecules fly and turn, 6 shares of ½ k T"]] as const), Q = r.pick([100, 200, 300, 500, 600, 1000, 1200]), flight = (3 / f) * Q, push = (2 / f) * Q, pressure = r.chance(0.5);
      return {
        question: `You put ${num(Q)} joules of heat into a closed bottle of ${gas}. ${words}. ${pressure ? "By how many joules does P V grow?" : "How many of these joules end up in the flight of the molecules, the part that pushes on the walls?"}`,
        right: { value: pressure ? push : flight, why: pressure ? `P V is k T for each molecule, and that is 2 of the ${f} shares: 2/${f} × ${num(Q)} = ${num(push)} J.` : `Every share gets the same, and 3 of the ${f} are for the flight: 3/${f} × ${num(Q)} = ${num(flight)} J.` },
        wrong: [
          ...(!pressure && f === 3 ? [] : [{ value: Q, why: pressure ? "All the heat goes into the energy U. P V is only a part of that, (γ − 1) U." : "The heat is shared among all ways of moving. The flight gets only its part.", mistake: "whole-or-inside" as const, work: [`All ${num(Q)} J`] }]),
          ...(pressure ? (f === 3 ? [] : [{ value: (2 / 3) * Q, why: "Two thirds is right only when the molecules do nothing but fly.", mistake: "rule-everywhere" as const, work: [`2/3 × ${num(Q)} = ${num((2 / 3) * Q)} J`] }]) : [{ value: Q / f, why: "That is a single share, one direction. The flight has three.", mistake: "one-direction" as const, work: [`${num(Q)} / ${f} = ${num(Q / f)} J`] }]),
          { value: pressure ? flight : push, why: pressure ? "That is the part in the flight. P V is two thirds of it, because a wall feels one direction out of three, and feels it twice." : "That is how much P V grows. It is two thirds of what is in the flight.", mistake: "whole-or-inside", work: [pressure ? `3/${f} × ${num(Q)} = ${num(flight)} J` : `2/${f} × ${num(Q)} = ${num(push)} J`] },
          ...(pressure && f === 3 ? [{ value: Q / 3, why: "A third is right for light. For atoms P V is two thirds of the energy.", mistake: "light-as-atoms" as const, work: [`${num(Q)} / 3 = ${num(Q / 3)} J`] }] : []),
        ],
        typed: { unit: "J", hint: pressure ? "P V is k T for each molecule. How many shares of ½ k T is that, out of all of them?" : "The heat is shared evenly among all shares. How many of them belong to the flight?" },
        solution: [`The heat is divided evenly among ${f} shares: ${num(Q)} / ${f} = ${num(Q / f)} J for each.`, `The flight has 3 of them: ${num(flight)} J.`, pressure ? `P V is two thirds of the flight, or k T for each molecule, which is 2 shares: ${num(push)} J.` : `The other ${f - 3 === 0 ? "shares do not exist here, so everything is in the flight" : `${f - 3} shares, ${num(Q - flight)} J, are inside the molecules`}.`],
        sense: f === 3 ? "With single atoms nothing gets lost inside. That is why helium pushes back so hard when it is heated." : `Helium would do more with the same heat, for there everything goes into the flight.`,
        proof: () => { const before = squeezed(2 / f, 1).energy, u = before * Q, slice = u / 1000; let fly = 0, pv = 0; for (let i = 0; i < 1000; i++) { fly += (slice * 3) / f; pv += ((slice * 3) / f) * (2 / 3); } return pressure ? pv : fly; },
      };
    },
  },
];

export const coach: LessonCoach = {
  lesson: "gases", mistakes, ideas,
  questions: {
    // One cubic meter of air has a mass of 1.2 kg. Its molecules fly at about 500 m/s. What pressure does this give?
    "1lgd7b5": {
      idea: "counting-hits", level: 1,
      typed: [
        { value: 300, why: "The third is missing. The molecules fly every way, and only one of three directions presses on a wall.", mistake: "one-direction", work: ["1.2 × 500² = 300,000 Pa"] },
        { value: 150, why: "That is the energy of motion in each cubic meter, ½ n m v². The pressure is two thirds of it.", mistake: "stopped-early", work: ["½ × 1.2 × 500² = 150,000"] },
        { value: 0.2, why: "The speed was not squared. Fast molecules hit harder, and they also hit more often.", mistake: "square-or-root", work: ["1.2 × 500 / 3 = 200 Pa, or 0.2 thousand"] },
        { value: 200, why: "You took two thirds of n m v². The two thirds belong to the energy ½ m v². With m v² itself it is one third.", mistake: "one-of-two", work: ["2/3 × 1.2 × 500² = 200,000 Pa"] },
      ],
      solution: ["n m is the mass of all molecules in a cubic meter, and that is 1.2 kg.", "Each molecule hits harder the faster it is, and also more often, so v comes in squared. A third counts for one wall: P = n m v²/3.", "500² = 250,000, and 1.2 × 250,000 = 300,000.", "300,000 / 3 = 100,000 pascals, or 100 thousand."],
      sense: "It is the pressure of the air around you, 1 atmosphere. So a barometer weighs the hail of molecules.",
    },
    // Pump up a bicycle tire quickly and the pump gets hot. Why?
    tw0793: {
      idea: "quick-squeeze", level: 1, options: [{ mistake: "only-rubbing" }, null, { mistake: "crowded-is-more" }],
      solution: ["Follow one molecule. It flies toward the piston, and the piston comes toward it.", "It bounces off faster than it came, like a ball from a racket that swings forward.", "This happens to trillions of molecules with every stroke. Faster molecules mean hotter air, and the air heats the pump.", "The work you do with your arm has gone into the motion of the molecules."],
      sense: "Feel the pump at its far end, where the air is squeezed. It is hottest there, and not where the piston rubs.",
    },
    // Helium, with γ = 5/3, is squeezed quickly into one eighth of its volume.
    pbgeee: {
      idea: "quick-squeeze", level: 2,
      typed: [
        { value: 8, why: "That is the slow rule. It would be right if the heat could leak out. In a quick squeeze the gas also gets hot.", mistake: "slow-rule", work: ["1/8 of the space, 8 times the pressure"] },
        { value: 4, why: "4 is how much the temperature grows. The pressure also has the crowding in it, another factor of 8.", mistake: "wrong-power", work: ["8 to the power 2/3 = 2² = 4"] },
        { value: 13.33, why: "You multiplied by γ. It is a power, not a factor.", mistake: "wrong-power", work: ["8 × 5/3 = 13.3"] },
        { value: 16, why: "You took the power 4/3. That is γ for light. For single atoms it is 5/3.", mistake: "light-as-atoms", work: ["2⁴ = 16"] },
      ],
      solution: ["The squeeze is quick, so no heat gets out, and P V^γ stays the same.", "V becomes 8 times smaller, so P must grow by 8 to the power 5/3.", "Take the root first: 8 to the power 1/3 is 2, because 2 × 2 × 2 = 8.", "Then the fifth power: 2 × 2 × 2 × 2 × 2 = 32."],
      sense: "Of the 32, a factor of 8 is crowding and a factor of 4 is heat. From 300 K the gas goes up to 1,200 K.",
    },
    // A box of light with perfect mirrors for walls, γ = 4/3, is squeezed to one eighth of its volume.
    rveje8: {
      idea: "light-as-gas", level: 2,
      typed: [
        { value: 32, why: "You used 5/3, the γ of single atoms. For light the push is only a third of the energy, and γ is 4/3.", mistake: "light-as-atoms", work: ["2⁵ = 32"] },
        { value: 8, why: "That is the slow rule. But no light can get out of the box, and each photon gains energy at the approaching walls.", mistake: "slow-rule", work: ["1/8 of the space, 8 times the pressure"] },
        { value: 2, why: "2 is how much the energy grows. The pressure also has the crowding in it, a factor of 8.", mistake: "wrong-power", work: ["8 to the power 1/3 = 2"] },
        { value: 10.67, why: "You multiplied by γ. It is a power, not a factor.", mistake: "wrong-power", work: ["8 × 4/3 = 10.7"] },
      ],
      solution: ["The mirrors keep all the light inside, so P V^γ stays the same, with γ = 4/3.", "V becomes 8 times smaller, so P grows by 8 to the power 4/3.", "8 to the power 1/3 is 2, and 2 to the power 4 is 16.", "Check with the energy: P V grows by 16 / 8 = 2, so the energy in the box has doubled."],
      sense: "Less than the 32 for helium. Light is the softer gas.",
    },
    // In a mixture of hydrogen and oxygen at the same temperature, which molecules are faster?
    "16l4xv5": {
      idea: "same-energy", level: 1, options: [null, { mistake: "turned-over" }, { mistake: "same-speed" }],
      solution: ["In a mixture the molecules have bumped into each other so often that both kinds have the same temperature.", "The same temperature means the same average energy, ½ m v².", "An oxygen molecule is 16 times as heavy. For the same energy its v² must be 16 times smaller, and its v 4 times smaller.", "So hydrogen is faster, by a factor of 4."],
      sense: "In a room that is about 1,900 m/s against 480 m/s.",
    },
    // A nitrogen molecule has a mass of 4.65 × 10⁻²⁶ kg. The room is at 300 K. What is its typical speed?
    "6ttqge": {
      idea: "how-fast", level: 2,
      typed: [
        { value: 267000, why: "That is the square of the speed. The root is still missing.", mistake: "stopped-early", work: ["1.242 × 10⁻²⁰ / (4.65 × 10⁻²⁶) = 267,000"] },
        { value: 298, why: "The 3 is missing. There are three directions, and each has ½ k T.", mistake: "one-direction", work: ["√(4.14 × 10⁻²¹ / (4.65 × 10⁻²⁶)) = 298 m/s"] },
        { value: 155, why: "You used 27 °C instead of 300 K. The formula counts from absolute zero.", mistake: "celsius", work: ["√(3 × 1.38 × 10⁻²³ × 27 / (4.65 × 10⁻²⁶)) = 155 m/s"] },
        { value: 365, why: "You set ½ m v² equal to ½ × 3 k T and then lost a 2 on one side. The halves cancel: m v² = 3 k T.", mistake: "one-of-two", work: ["√(267,000 / 2) = 365 m/s"] },
      ],
      solution: ["The average energy of flight is ½ m v² = (3/2) k T. The halves cancel: m v² = 3 k T.", "Divide by the mass: v² = 1.242 × 10⁻²⁰ / (4.65 × 10⁻²⁶) = 267,000.", "Take the root: v = 517 m/s."],
      sense: "Sound moves at 340 m/s in air. It is handed on by these molecules, so it must be a little slower than they are.",
    },
    // A sealed can at 300 K has a pressure of 1 atmosphere. It is heated to 600 K.
    "1jjf6z4": {
      idea: "gas-law", level: 1,
      typed: [
        { value: 12.1, why: "You turned the kelvins into Celsius degrees, 27 and 327. The law counts from absolute zero, so the kelvins were right.", mistake: "celsius", work: ["327 / 27 = 12.1"] },
        { value: 0.5, why: "Turned around. A hotter gas hits its walls harder and more often.", mistake: "turned-over", work: ["1 × 300 / 600 = 0.5"] },
        { value: 4, why: "You squared the factor. The speed goes in squared, but the temperature already stands for the square of the speed.", mistake: "square-or-root", work: ["(600 / 300)² = 4"] },
        { value: 1.41, why: "That is how much faster the molecules fly. They hit more often and also harder, so the pressure grows by the square of that.", mistake: "square-or-root", work: ["√2 = 1.41"] },
      ],
      solution: ["The can is sealed, so N stays the same. It keeps its size, so V stays the same.", "In P = N k T/V only the temperature changes, from 300 K to 600 K. That is twice as much.", "So the pressure doubles as well: 2 atmospheres."],
      sense: "Twice the pressure is too much for many cans. That is why they carry a warning about fire.",
    },
    // Take the rule at its word for carbon dioxide, a molecule of 3 atoms.
    "1atkzeb": {
      idea: "ways-of-moving", level: 2,
      typed: [
        { value: 4.5, why: "That is all motion together. The flight of the molecule as a whole, 1.5, has to be taken away.", mistake: "whole-or-inside", work: ["(3/2) × 3 = 4.5"] },
        { value: 1.5, why: "That is the flight as a whole. The question is about the turning and shaking inside.", mistake: "whole-or-inside", work: ["(3/2) k T"] },
        { value: 2, why: "You counted r − 1 = 2 and forgot the (3/2) that goes with it.", mistake: "stopped-early", work: ["3 − 1 = 2"] },
        { value: 6, why: "You took a whole k T for each direction. It is ½ k T.", mistake: "whole-or-inside", work: ["3 × 2 = 6"] },
      ],
      solution: ["Each of the 3 atoms has (3/2) k T of motion, bound or not. That makes 4.5 k T in all.", "The molecule as a whole flies like a single atom, with (3/2) k T.", "What is left is the motion inside, turning and shaking: 4.5 − 1.5 = 3 k T."],
      sense: "At room temperature the real molecule has less than that inside, because most of its shaking is asleep. The question takes the rule at its word.",
    },
    // A helium atom and a big, wobbling molecule of gasoline vapor fly in the same warm air.
    "1cu52z9": {
      idea: "same-energy", level: 1, options: [{ mistake: "one-of-two" }, { mistake: "one-of-two" }, null],
      solution: ["Both are bumped by the same air, so both have the same temperature.", "For the flight of a molecule as a whole, temperature means (3/2) k T, large or small.", "The heavy one is slower and the light one is faster, just so much that ½ m v² comes out the same.", "The gasoline molecule has more energy in all, but the extra is in its turning and shaking."],
      sense: "Read the question to its end: it asks about flying along, and not about all the energy.",
    },
  },
};
