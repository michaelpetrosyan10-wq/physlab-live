/** What stands behind the lesson "What makes gas push". See README.md in the folder above. */
import { area, fromCases, moving, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, many, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "celsius", habit: "units", name: "Counted from the wrong zero",
    thinking: "Weather reports, ovens and thermometers all speak Celsius, so you worked with those degrees. And 40 °C does sound twice as hot as 20 °C.",
    why: [
      "0 °C is just the point where water freezes. Air at 0 °C still pushes hard on every wall, and its molecules still fly at nearly 500 m/s. If the pressure went with Celsius degrees, every tire would be flat at 0 °C, and below that it would pull inward.",
      "The motion doesn't run out until −273 °C, so that's where we have to start counting. From there 20 °C is 293 and 40 °C is 313, which makes 40 °C only 7 percent more.",
    ],
    fix: "Add 273 to every Celsius temperature before you put it into a formula or compare it with another one.",
    always: "Add 273 to the Celsius first, then calculate.",
  },
  {
    id: "same-speed", habit: "names", name: "Mixed up temperature and speed",
    thinking: "Hot means the molecules fly fast, and for one gas that's exactly right. So it seems that the same temperature should mean the same speed, no matter what's flying.",
    why: [
      "Temperature goes with the energy of motion, ½ m v², and that has the mass in it. Give a table tennis ball and a bowling ball the same energy of motion, and the light one shoots off while the heavy one barely crawls.",
      "You can measure it, too. In the same room, hydrogen molecules fly at about 1,900 m/s and oxygen molecules at about 480 m/s, four times slower. Oxygen is 16 times heavier, and 4² = 16.",
    ],
    fix: "At the same temperature, set the energies equal, not the speeds. Then use the mass to find the speed.",
    always: "Same temperature, same energy, so the light ones are faster.",
  },
  {
    id: "one-of-two", habit: "part", name: "Counted only one of two things",
    thinking: "Two things work together here, and one of them stands out: the mass or the speed, how often it hits or how hard, one gas or the other, one side of an equation or the other. You went with that one, and its partner got left out.",
    why: [
      "A truck in a parking lot is heavy but has no energy of motion at all, while a bullet is light and has a lot. You can't tell from the mass alone or from the speed alone. It takes the product, ½ m v².",
      "A wall being hit by molecules is the same. Twice as many hits double the push, and so do hits that are twice as hard. If both happen at once, the push is four times as large.",
    ],
    fix: "Before you compare, write down everything that goes into the number, and follow each part separately.",
    always: "How many, how hard, how heavy, how fast: check all of them.",
  },
  {
    id: "only-rubbing", habit: "everyday", name: "Blamed it on friction",
    thinking: "When something gets hot from moving, it's nearly always friction: rubbing your hands, the brakes on a bike, a drill. A piston slides inside a pump, so it makes sense to expect the same thing here.",
    why: [
      "Try it. Move a pump's piston back and forth with the valve open. It rubs as much as ever, but the pump hardly warms up. Now hold the opening shut and squeeze hard a few times. The far end, where the air gets squeezed, turns hot.",
      "And if you let a gas push a piston out quickly, it gets cold, which friction could never do. So it must be the moving wall that changes the speed of the molecules.",
    ],
    fix: "Look at the wall. If it's coming in, it sends molecules back faster. If it's moving away, it sends them back slower.",
    always: "Ask which way the wall moves: in heats, out cools.",
  },
  {
    id: "crowded-is-more", habit: "names", name: "Mixed up crowded and more",
    thinking: "Two things sound almost the same here: how much gas there is, and how much there is in each liter. When the space changes, the second one changes and the first doesn't. In everyday talk, \"more air\" can mean either one.",
    why: [
      "Twenty people walk from a hall into an elevator. It's crowded in there, but there are still twenty of them. The number per square meter went up, and the number of people didn't.",
      "Nothing gets into or out of a closed pump, so the number N stays the same. What grows is n = N/V, the number in each cubic meter. That alone gives more hits, but it doesn't warm anything.",
    ],
    fix: "Keep two numbers apart: N, how many there are in all, and n, how many there are in each cubic meter.",
    always: "In a closed container N stays, and only n = N/V changes.",
  },
  {
    id: "slow-rule", habit: "limits", name: "Used the slow rule for a quick squeeze",
    thinking: "Half the space, twice the pressure. That's a true and famous rule, and it follows from the gas law. So you used it here, as if the temperature had stayed the same.",
    why: [
      "That rule needs time, because the heat from your work has to leak out while you squeeze. If you're quick, it stays inside. Then the molecules aren't just crowded, they're also faster, so they hit harder and more often.",
      "A diesel engine depends on this. It squeezes air to about a twentieth of its space. By the slow rule the air would stay cool and nothing would burn, but it actually gets hotter than 600 °C, and the fuel lights by itself.",
    ],
    fix: "Ask whether the heat has time to leave. If it does, P V stays the same. If it doesn't, P V^γ does.",
    always: "Quick or insulated? Then use γ.",
  },
  {
    id: "wrong-power", habit: "scaling", name: "Mixed up the powers of γ",
    thinking: "In a quick squeeze the pressure and the temperature both go up, and both formulas have γ in them. So it's easy to use one for the other, or to multiply by γ where it should be a power.",
    why: [
      "Test it with helium in an eighth of the space. The pressure grows by 8 to the power 5/3, which is 32. Of that, a factor of 8 comes from crowding, and the 4 that's left comes from heating. So the temperature only grows by 8 to the power 2/3, which is always less than the pressure.",
      "And γ is a power, not a factor. Multiplying 8 by 5/3 gives 13, far less than 32. For a squeeze of just one percent the two come out nearly the same, which is probably where the mix-up starts.",
    ],
    fix: "For the pressure, raise the squeeze to the power γ. For the temperature, use γ − 1. To check, divide the first by the second, and you should get the squeeze itself.",
    always: "Pressure factor = squeeze × temperature factor.",
  },
  {
    id: "square-or-root", habit: "scaling", name: "Lost track of a square",
    thinking: "There's a square between speed and energy, and it ended up in the wrong place. Either it got left out, or it got used again where it was already counted. That's easy to do, because most things in daily life don't involve a square at all.",
    why: [
      "A faster molecule does two things: it hits more often, and it hits harder. At twice the speed you get twice as many hits, each twice as hard, so the pressure is four times as large.",
      "Now go the other way. To make molecules twice as fast you need four times the absolute temperature, say from 300 K up to 1,200 K. You can see it in the first experiment of the lesson, where four times the temperature gives only twice as many hits.",
      "Pressure and temperature both go with v², so there's no square left between the two of them. Twice the kelvins in a closed can means twice the pressure.",
    ],
    fix: "Pressure, energy and temperature all go with the square of the speed, so the speed goes with their square root. Between those three there's no square at all.",
    always: "Temperature goes with speed squared, so speed goes with its square root.",
  },
  {
    id: "one-direction", habit: "part", name: "Lost the three directions",
    thinking: "In the first calculation all the atoms flew straight at the piston, and there was no 3 anywhere. That's the simplest picture, so it's natural to stay with it.",
    why: [
      "Real molecules fly every which way, and only their motion toward the wall presses on it. By Pythagoras, v² has three parts, one for each direction, and no direction is special. So any one wall only gets a third of v².",
      "The same three shows up in the energy. Each direction gets ½ k T, so the traveling motion has (3/2) k T in all. If you leave the 3 out, air at room temperature would fly at 300 m/s instead of 500.",
    ],
    fix: "Ask whether you're looking at one direction or at the whole motion. Going from one to the other takes a factor of 3.",
    always: "One wall feels a third of v², because there are three directions.",
  },
  {
    id: "gauge-only", habit: "part", name: "Took the gauge for the whole pressure",
    thinking: "The gauge on a tire shows a pressure, so you put that number into the law. Nothing on the dial tells you that something is missing.",
    why: [
      "The gauge on a flat tire shows 0, but the tire isn't empty. It's full of ordinary air pushing with 1 atmosphere, just as hard as the air outside. All the gauge shows is how much harder the inside pushes.",
      "The gas law counts every hit on the inside of the wall. So it needs the whole pressure, which is what the gauge says plus 1 atmosphere.",
    ],
    fix: "Add 1 atmosphere before you use the law. If the question asks for the gauge, take it off again at the end.",
    always: "Gauge plus one, calculate, then minus one.",
  },
  {
    id: "turned-over", habit: "sums", name: "Turned the factor around",
    thinking: "You had the right things and saw that they matter, but the connection came out backward. It gave more where it should be less, or you divided where you needed to multiply.",
    why: [
      "A quick test in words will show it. Less space has to give more pressure. Hotter has to give more pressure. Heavier has to fly slower. If your number says the opposite, the factor is upside down.",
      "Or make it extreme. If you squeeze a gas into a thousandth of its space, the walls get hit a thousand times as often. Any formula that gives less pressure for that can't be right.",
    ],
    fix: "First say in words whether the answer should be larger or smaller. Then decide whether to multiply or divide.",
    always: "Larger or smaller? Decide that before you calculate.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you need it. But it's a number from partway through, and it feels like the answer because it took some work to get there.",
    why: [
      "The unit gives it away. 267,000 square meters per second squared isn't a speed. It's the square of one, so you still have to take the square root.",
      "A factor isn't an answer yet, either. \"1.14 times as much\" only becomes a pressure when you say 1.14 times what.",
    ],
    fix: "Say what your number is, including its unit. Then read the last sentence of the question again.",
    always: "Name your number and its unit, then read the question again.",
  },
  {
    id: "whole-or-inside", habit: "names", name: "Took one part of the energy for another",
    thinking: "There are several energies here at once: a single share, the traveling, the spinning and vibrating, all of it together, and P V, the part a wall feels. They all come as some number of k T, so it's easy to take one for another.",
    why: [
      "Think of a swarm of bees drifting across a field. The swarm moves as a whole, and inside it the bees buzz around. If you only want the buzzing, you have to take away the drift of the whole swarm.",
      "For a molecule of r atoms, a single share is ½ k T, and traveling takes three of them, (3/2) k T, for any r. All the motion together is (3/2) r k T, and what's left after traveling is spinning and vibrating. P V is k T per molecule, two shares, no matter how big the molecule is.",
    ],
    fix: "List the energies with their names: one share, traveling, inside, all together, P V. Then point at the one the question wants.",
    always: "One share is ½ k T, and traveling takes three. The rest is inside.",
  },
  {
    id: "rule-everywhere", habit: "limits", name: "Used the rule where it doesn't hold",
    thinking: "The rule is simple and beautiful, and it worked so well before that it seems safe to use everywhere. The lesson itself trusted it for a long time.",
    why: [
      "Every rule has a condition. The 1/3 is for molecules flying in all directions, not for a wind from one side. The 2 m v is for a bounce, and a molecule that sticks gives only m v. The γ is for changes too quick for heat to flow. And the equal shares of ½ k T belong to Newton's world, where the vibration of oxygen would take its share. At room temperature it doesn't.",
      "Measurement has the last word. For oxygen the simple rule says γ = 1.29, and the instruments say 1.40. That's no small error, so something in the rule must fail.",
    ],
    fix: "Say the condition along with the rule: \"when they fly in all directions\", \"when it's quick\", \"when it's hot enough for all the motions to take part\".",
    always: "Say the rule together with its condition.",
  },
  {
    id: "light-as-atoms", habit: "limits", name: "Mixed up light and atoms",
    thinking: "Photons fly in all directions and bounce off walls, just like helium atoms. So you'd expect the same numbers to work for both. And 1/3 with 4/3 looks so much like 2/3 with 5/3 that it's easy to grab the wrong pair.",
    why: [
      "What a wall feels is momentum times speed, p v. For a slow atom that's m v², twice its energy of motion. For light the momentum is only E/c and the speed is c, so p v is just the energy E.",
      "So with the same energy, light pushes half as hard. P V is a third of U instead of two thirds, and γ is 4/3 instead of 5/3.",
    ],
    fix: "Ask what p v is for the thing that's flying. For slow atoms it's twice the energy of motion, and for light it's the energy itself.",
    always: "Atoms: two thirds of U. Light: one third.",
  },
  {
    id: "bounces-die", habit: "everyday", name: "Let the bouncing die out",
    thinking: "Every ball you've ever dropped bounced a little lower each time and then stopped. So it seems that molecules bouncing around all day should run down too.",
    why: [
      "Look at where a ball's energy goes. It ends up as jiggling of the atoms in the ball and the floor, and both get a tiny bit warmer. But a molecule has nothing smaller to pass its motion on to. It already is the jiggling.",
      "A sealed bottle of air proves it. After a hundred years it still pushes on its walls as hard as on the first day. If the molecules had come to rest, they'd be lying on the bottom like dust.",
    ],
    fix: "Ask where the energy could go. If the walls are as warm as the gas, they give back as much as they take.",
    always: "Molecules don't get tired. Their motion is the heat.",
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
    spot: "You know the speed, number or mass of the molecules and want the pressure or force on a wall. Or you want the energy in a gas.",
    teach: [
      "Hold a tray out in the rain. Each drop gives it a tiny knock, but in heavy rain you stop feeling the knocks and feel a steady push. Air is like that, except that it comes from all sides, and every square centimeter takes some 10²³ knocks a second.",
      "How hard is the push? That depends on how many knocks there are in a second and how hard each one is. If the drops fall twice as fast, twice as many arrive every second, and each one knocks twice as hard, so the push is four times as large. That's why the pressure goes with the square of the speed: n m v², with n molecules in each cubic meter.",
      "Molecules fly in all directions, though, and only the motion toward the wall counts. None of the three directions is special, so one wall gets a third: P = n m v²/3. And n m is the mass of a cubic meter of gas, which you can weigh.",
      "Since ½ m v² is the energy of motion, the same formula says P V = (2/3) U. So a pressure is really an energy per cubic meter in disguise.",
    ],
    see: {
      demo: { widget: "atoms" },
      guess: "Wait until the number of hits settles at 27 °C, which is 300 K. Then go up to about 930 °C, which is four times the absolute temperature. Will the walls get hit four times as often?",
      saw: "Only about twice as often, because the atoms fly twice as fast. But each hit is also twice as hard, so the pressure is four times as large. The box only counts the hits, so you have to add that half of the story yourself.",
    },
    plan: [
      "Write down what you know: the mass per cubic meter (n m), the speed, the volume or area.",
      "If the molecules fly in all directions, P = n m v²/3. If they all come from one side, there's no third.",
      "For the energy use P V = (2/3) U, so U = (3/2) P V.",
      "For a force, multiply the pressure by the area.",
      "Compare with ordinary air, 100,000 pascals.",
    ],
    say: {
      ask: "Why does the pressure go with the square of the speed, and not just with the speed?",
      points: ["The push depends on how many hits there are and how hard each one is", "Faster molecules arrive more often", "Faster molecules also hit harder", "Both go with the speed, so together they go with its square"],
      model: "Two things decide the push: how many molecules hit the wall in a second, and how hard each one hits. If they fly twice as fast, they're back at the wall twice as often, and each hit has twice the momentum. Twice as many hits, each twice as hard, makes four times the push. Each of the two brings in one v, and that's where v squared comes from.",
    },
    step: "Now count exactly",
    before: { lesson: "newtons-laws", what: "force as momentum per second, and what a wall gets from a ball that bounces back" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [gas, density, v] = r.pick([["Air", 1.2, 500], ["Helium", 0.17, 1340], ["Carbon dioxide", 1.8, 410], ["Argon", 1.7, 420], ["Steam", 0.6, 710], ["Neon", 0.85, 600], ["Hydrogen", 0.085, 1880]] as const), c = r.pick([0.5, 1, 2, 3, 4, 5, 6, 8, 10]), rho = round(density * c, 3), P = (rho * v * v) / 3;
          // Steam that is much denser than this would turn into water.
          if (gas === "Steam" && c > 1) return null;
          return {
            question: `${gas} in a ${c > 1 ? "steel bottle" : c < 1 ? "tank of thin gas" : "large bag"} has a mass of ${num(rho)} kg per cubic meter, and its ${pieces(gas.toLowerCase())} fly in all directions at about ${num(v)} m/s. What pressure do they make, in thousands of pascals?`,
            right: { value: P / 1000, why: `P = n m v²/3 = ${num(rho)} × ${num(v)}² / 3 = ${num(round(P))} pascals.` },
            wrong: [
              { value: (3 * P) / 1000, why: "You left out the third. This would be right if they all flew straight at the wall, but they fly in all directions.", mistake: "one-direction", work: [`${num(rho)} × ${num(v)}² = ${num(round(3 * P))} Pa`] },
              { value: (1.5 * P) / 1000, why: "That's the energy of motion in each cubic meter, ½ n m v². The pressure is two thirds of it.", mistake: "stopped-early", work: [`½ × ${num(rho)} × ${num(v)}² = ${num(round(1.5 * P))}`] },
              { value: (rho * v) / 3 / 1000, why: "You need the square of the speed, because faster molecules hit harder and also more often.", mistake: "square-or-root", work: [`${num(rho)} × ${num(v)} / 3 = ${num((rho * v) / 3)} Pa`] },
            ],
            typed: { unit: "thousand Pa", hint: "The mass of a cubic meter is n m. Then P = n m v²/3." },
            solution: [`All the gas in a cubic meter has the mass n m = ${num(rho)} kg.`, `P = n m v²/3 = ${num(rho)} × ${num(v * v)} / 3 = ${num(round(P))} Pa.`, `That's ${num(round(P / 1000))} thousand pascals.`],
            sense: `Ordinary air pushes with 100 thousand pascals, so this is ${Math.abs(P / 1e5 - 1) < 0.06 ? "just like the air around you" : `${num(P / 1e5, 2)} times as much`}.`,
            proof: () => wallPush(rho / 1e-26, 1e-26, v) / 1000,
          };
        }
        if (kind === 1) {
          const slower = r.chance(0.35), k = r.pick(slower ? [2, 3, 4, 5, 10] : [2, 3, 4, 5, 1.5, 10]), P0 = r.pick([1, 1.5, 2, 3, 4, 5]), next = slower ? P0 / (k * k) : P0 * k * k, times = slower ? `1/${k} of` : `${k} times`, sign = slower ? "/" : "×";
          return {
            question: `The atoms in a closed box press on its walls with ${P0} ${P0 === 1 ? "atmosphere" : "atmospheres"}. Suppose every one of them flew at ${times} its speed. What would the pressure be, in atmospheres?`,
            right: { value: next, why: `The wall gets ${times} the hits each second, and each one is ${times} the strength: ${P0} ${sign} ${num(k * k)} = ${num(next)}.` },
            wrong: [
              { value: slower ? P0 / k : P0 * k, why: `You only counted one effect. The wall gets ${times} the hits, but each hit also has ${times} the strength.`, mistake: "square-or-root", work: [`${P0} ${sign} ${k} = ${num(slower ? P0 / k : P0 * k)}`] },
              { value: P0, why: "The pressure only stays the same if nothing changes at the wall, and here every hit has changed.", mistake: "one-of-two", work: ["Same atoms, same box, same pressure"] },
              { value: slower ? P0 * k * k : P0 / (k * k), why: `It's the other way around. ${slower ? "Slower" : "Faster"} atoms push ${slower ? "less" : "more"}.`, mistake: "turned-over", work: [`${P0} ${slower ? "×" : "/"} ${num(k * k)} = ${num(slower ? P0 * k * k : P0 / (k * k))}`] },
              { value: k * k, why: `That's the factor. Now apply it to ${P0 === 1 ? "the 1 atmosphere" : `the ${P0} atmospheres`}.`, mistake: "stopped-early", work: [`${k}² = ${num(k * k)}`] },
            ],
            typed: { unit: "atmospheres", hint: "Follow two things: how many hits there are in a second, and how hard each one is." },
            solution: [`An atom at ${times} its speed takes ${slower ? `${k} times as long` : `1/${k} of the time`} to get back to the wall, so there are ${times} the hits.`, `Each hit delivers ${times} the momentum.`, `Put both together: ${P0} ${sign} ${k}² = ${many(next, "atmosphere")}.`],
            sense: `The energy of motion has changed by the same factor, ${slower ? "1/" : ""}${num(k * k)}, because pressure and energy go together.`,
            proof: () => (P0 * wallPush(1e25, 1e-26, slower ? 500 / k : 500 * k)) / wallPush(1e25, 1e-26, 500),
          };
        }
        const [thing, areas, dP, where] = r.pick([["The window of an airplane", [0.08, 0.1, 0.12], [50, 55, 60], "The air in the cabin pushes outward harder than the thin air outside"], ["A suction cup on a glass pane", [0.002, 0.004, 0.005, 0.01], [60, 70, 80], "The air outside pushes harder than the bit of air left under it"], ["The door of a space station", [0.5, 0.8, 1, 1.2], [70, 100], "The air inside pushes outward harder than the empty space outside"], ["The lid of a jam jar", [0.003, 0.004, 0.005], [40, 50, 60], "The air outside pushes harder than the thin air inside"], ["The window of a submarine", [0.05, 0.1, 0.2], [200, 300, 500], "The water outside pushes harder than the air inside"]] as const);
        const A = r.pick(areas), P = r.pick(dP), F = P * 1000 * A;
        return {
          question: `${thing} has an area of ${A} square meters. ${where}, by ${P},000 pascals. What is the force on it, in newtons?`,
          right: { value: F, why: `Pressure is the force on each square meter, so F = P A = ${num(P * 1000)} × ${A} = ${num(F)} N.` },
          wrong: [
            { value: (P * 1000) / A, why: "You divided, but more molecules hit a larger area, so the force grows with the area.", mistake: "turned-over", work: [`${num(P * 1000)} / ${A} = ${num(round((P * 1000) / A))}`] },
            { value: P * 1000, why: "That's the force on a whole square meter, and this one has a different area.", mistake: "stopped-early", work: [`${num(P * 1000)} on each square meter`] },
            { value: (P * 1000 * A) / 3, why: "The third is already in the pressure. It came in with the three directions, when we counted the molecules.", mistake: "rule-everywhere", work: [`${num(P * 1000)} × ${A} / 3 = ${num(F / 3)} N`] },
          ],
          typed: { unit: "N", hint: "P = F/A. Solve it for the force." },
          solution: ["Pressure is the force on each square meter: P = F/A.", `So F = P A = ${num(P * 1000)} × ${A} = ${num(F)} N.`],
          sense: `That's like the weight of ${num(F / 9.8, 2)} kg, and it comes from nothing but tiny hits.`,
          proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) sum += (P * 1000 * A) / 1000; return sum; },
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [gas, density] = r.pick([["Air", 1.2], ["Helium", 0.17], ["Carbon dioxide", 1.8], ["Argon", 1.7], ["Neon", 0.85], ["Hydrogen", 0.085], ["Methane", 0.67], ["Xenon", 5.5]] as const), c = r.pick(gas === "Xenon" || gas === "Carbon dioxide" ? [1, 1.5, 2, 3, 5] : [1, 2, 3, 5, 10, 20, 50]), hot = r.pick([1, 1.1, 1.2, 1.5]), rho = round(density * c, 3), P = Math.round(100 * c * hot), v = Math.sqrt((3 * P * 1000) / rho);
          return {
            question: `${gas} in a closed container presses on the walls with ${pascals(P)}. Each cubic meter of it has a mass of ${num(rho)} kg. How fast do its ${pieces(gas.toLowerCase())} fly, in m/s? (Give the speed whose square is the average of v².)`,
            right: { value: v, why: `P = n m v²/3, so v² = 3 P/(n m) = ${num(round(v * v))}, and the square root is ${num(round(v))} m/s.` },
            wrong: [
              { value: v / Math.sqrt(3), why: "You left out the 3. The gas flies in all directions, and only a third of v² counts for one wall.", mistake: "one-direction", work: [`√(${num(P * 1000)} / ${num(rho)}) = ${num(round(v / Math.sqrt(3)))} m/s`] },
              { value: v * v, why: "That's the square of the speed, so you still have to take the square root.", mistake: "stopped-early", work: [`3 × ${num(P * 1000)} / ${num(rho)} = ${num(round(v * v))}`] },
              { value: v / 3, why: "You multiplied by a third instead of by 3. P is a third of n m v², so n m v² is three times P.", mistake: "turned-over", work: [`√(${num(P * 1000)} / (3 × ${num(rho)})) = ${num(round(v / 3))} m/s`] },
            ],
            typed: { unit: "m/s", hint: "Write P = n m v²/3 and solve it for v². Then take the square root." },
            solution: ["The pressure comes from the hits: P = n m v²/3.", `Solve for v²: 3 × ${num(P * 1000)} / ${num(rho)} = ${num(round(v * v))}.`, `The square root is ${num(round(v))} m/s.`],
            sense: v < 340 ? "This is slower than sound in air, 340 m/s, because xenon atoms are so heavy. Sound in xenon is slower still." : `Sound in air travels at 340 m/s, and the molecules that carry it are faster than that. ${density < 0.5 ? "This gas is light, so it's much faster still." : ""}`.trim(),
            proof: () => solve((x) => wallPush(rho / 1e-26, 1e-26, x) - P * 1000, 0, 20000),
          };
        }
        if (kind === 1) {
          const [thing, gas, vols, ps] = r.pick([["A party balloon", "helium", [4, 5, 8, 10, 12], [100, 105]], ["A steel bottle", "helium", [10, 20, 40, 50], [5000, 10000, 15000, 20000]], ["A light bulb", "argon", [0.1, 0.15, 0.2], [80, 90]], ["A neon tube", "neon", [0.5, 1, 1.5, 2], [1, 1.5, 2]], ["A bottle for welding", "argon", [10, 20, 40, 50], [10000, 15000, 20000]], ["A small tank", "helium", [2, 3, 5], [300, 500, 800]]] as const);
          const V = r.pick(vols), P = r.pick(ps), U = 1.5 * P * V;
          if (P * V === 1e6) return null;
          return {
            question: `${thing} holds ${V} ${V === 1 ? "liter" : "liters"} of ${gas} at a pressure of ${pascals(P)}. How much energy of motion do its atoms have altogether, in joules? (A liter is a thousandth of a cubic meter.)`,
            right: { value: U, why: `P V = (2/3) U, so U = 1.5 × P V = 1.5 × ${num(P * V)} = ${num(U)} J.` },
            wrong: [
              { value: P * V, why: "That's P V. The energy of motion is one and a half times as much, because the wall only feels one of three directions.", mistake: "one-direction", work: [`${num(P * 1000)} × ${num(V / 1000)} = ${num(P * V)} J`] },
              { value: (2 * P * V) / 3, why: "The fraction is upside down. P V is two thirds of the energy, so the energy has to be more than P V.", mistake: "turned-over", work: [`2/3 × ${num(P * V)} = ${num((2 * P * V) / 3)} J`] },
              { value: 3 * P * V, why: "That would be right for light. For atoms, P V is two thirds of the energy, not one third.", mistake: "light-as-atoms", work: [`3 × ${num(P * V)} = ${num(3 * P * V)} J`] },
            ],
            typed: { unit: "J", hint: "P V = (2/3) U. First turn the pressure into pascals and the volume into cubic meters." },
            solution: ["Pressure times volume is two thirds of all the energy of motion: P V = (2/3) U.", `P V = ${num(P * 1000)} × ${num(V / 1000)} = ${num(P * V)} J.`, `U = (3/2) × ${num(P * V)} = ${num(U)} J.`],
            sense: U > 1e5 ? "That's a lot of energy in a small bottle, and one reason why such bottles must never break." : `It would lift a 1 kg bag of sugar by ${num(U / 9.8, 2)} m, and it's hidden in the motion of the atoms.`,
            // Another way: give the atoms a mass and a speed that make this pressure, and add up their energies.
            proof: () => { const rho = 1, v = solve((x) => wallPush(rho / 1e-26, 1e-26, x) - P * 1000, 0, 1e6); return ((rho * V) / 1000) * 0.5 * v * v; },
          };
        }
        const a = r.pick([2, 3, 1.5, 0.5]), b = r.pick([1, 2, 3, 0.5, 4]), c = r.pick([1, 2, 4, 5, 0.5]), f = (a * a * b) / c, P0 = r.pick([1, 2, 3, 6]);
        if ((b === 1 && c === 1) || Math.abs(f - 1) < 0.05) return null;
        const say = (x: number, word: string) => (x === 1 ? `the same ${word}` : x < 1 ? `half the ${word}` : `${x} times the ${word}`);
        return {
          question: `A box of gas has a pressure of ${P0} ${P0 === 1 ? "atmosphere" : "atmospheres"}. Another box has ${say(b, "number of atoms")} of the same kind and ${say(c, "volume")}, and its atoms fly at ${say(a, "speed")}. What is the pressure there, in atmospheres?`,
          right: { value: P0 * f, why: `P goes with n v², and n = N/V. So the factor is ${num(b)} / ${num(c)} × ${num(a)}² = ${num(f)}.` },
          wrong: [
            { value: (P0 * a * b) / c, why: "You counted the speed once. Faster atoms hit harder and also more often, so it has to be squared.", mistake: "square-or-root", work: [`${num(b)} / ${num(c)} × ${num(a)} = ${num((a * b) / c)}`] },
            ...(c === 1 ? [] : [{ value: P0 * a * a * b * c, why: "You multiplied by the volume, but in a larger box the same atoms hit each piece of wall less often.", mistake: "turned-over", work: [`${num(b)} × ${num(c)} × ${num(a)}² = ${num(a * a * b * c)}`] }, { value: P0 * a * a * b, why: "You left out the volume. What counts is how many atoms there are in each cubic meter.", mistake: "crowded-is-more", work: [`${num(b)} × ${num(a)}² = ${num(a * a * b)}`] }]),
            ...(b === 1 ? [] : [{ value: (P0 * a * a) / c, why: "You left out the number of atoms, but each of them adds its own hits.", mistake: "one-of-two", work: [`${num(a)}² / ${num(c)} = ${num((a * a) / c)}`] }]),
          ],
          typed: { unit: "atmospheres", hint: "P = n m v²/3, and n is the number of atoms divided by the volume. Follow each change separately." },
          solution: [`Number: the hits change by a factor of ${num(b)}.`, `Volume: n = N/V, so the factor is 1 / ${num(c)} = ${num(1 / c)}.`, `Speed: it gets squared, so the factor is ${num(a)}² = ${num(a * a)}.`, `Together that's ${num(b)} × ${num(1 / c)} × ${num(a * a)} = ${num(f)}, and ${P0} × ${num(f)} = ${many(P0 * f, "atmosphere")}.`],
          sense: "Take one change at a time and you can check each step: more atoms push more, more space pushes less, and more speed pushes a lot more.",
          proof: () => (P0 * wallPush((1e25 * b) / c, 1e-26, 400 * a)) / wallPush(1e25, 1e-26, 400),
        };
      }
      if (r.chance(0.55)) {
        const [lead, kind, tail, wall, n, unit, m, v, bounce] = r.pick([
          ["The solar wind blows at the Moon", "million protons", "The Moon absorbs every proton that hits it. A proton has a mass of 1.67 × 10⁻²⁷ kg.", "the side facing the wind", [4, 5, 6, 8, 10, 20], 1e6, 1.67e-27, [350, 400, 450, 500, 700], false],
          ["Far from the Sun, the solar wind meets the flat shield of a space probe", "million protons", "Suppose the shield bounces them straight back. A proton has a mass of 1.67 × 10⁻²⁷ kg.", "the shield", [1, 2, 3], 1e6, 1.67e-27, [350, 400, 450, 500], true],
          ["A space station plows through the last traces of air", "hundred million million oxygen atoms", "They stick to its front wall. An oxygen atom has a mass of 2.66 × 10⁻²⁶ kg.", "that wall", [1, 2, 3, 5, 8], 1e14, 2.66e-26, [7.7], false],
          ["In a laboratory a beam of atoms hits a wall", "million million atoms", "They stick to the wall. Each has a mass of 6.6 × 10⁻²⁶ kg.", "the wall", [20, 50, 80, 100], 1e12, 6.6e-26, [0.5, 0.6, 0.8, 1], false],
        ] as const);
        const count = r.pick(n), speed = r.pick(v), P = (bounce ? 2 : 1) * count * unit * m * (speed * 1000) ** 2, large = P > 1e-6, scale = large ? 1e-6 : 1e-9, name = large ? "millionths of a pascal" : "billionths of a pascal";
        return {
          question: `${lead}. Each cubic meter holds ${count} ${kind}, and they all come straight at it at ${speed} km/s. ${tail} What is the pressure on ${wall}, in ${name}?`,
          right: { value: P / scale, why: `They all come from one side, so there's no third. Each second n v of them arrive on a square meter, and each one gives ${bounce ? "2 m v" : "m v"}. So P = ${bounce ? "2 " : ""}n m v² = ${num(round(P))} Pa.` },
          wrong: [
            { value: P / 3 / scale, why: "The third is for a gas flying in all directions. Here everything comes straight at the wall.", mistake: "rule-everywhere", work: [`${four(P)} / 3 = ${num(round(P / 3))} Pa`] },
            { value: (bounce ? P / 2 : P * 2) / scale, why: bounce ? "They bounce back. The wall has to stop them and then throw them back the other way, so their momentum counts twice." : "The factor of 2 is for a bounce. These stay where they hit, so the wall gets their momentum only once.", mistake: bounce ? "one-of-two" : "rule-everywhere", work: [bounce ? `n m v² = ${num(round(P / 2))} Pa` : `2 n m v² = ${num(round(2 * P))} Pa`] },
            { value: (bounce ? P / 4 : P / 2) / scale, why: "You took ½ n m v². That's the energy in each cubic meter, not the push.", mistake: "stopped-early", work: [`½ n m v² = ${num(round(bounce ? P / 4 : P / 2))} Pa`] },
          ],
          typed: { unit: name, hint: "How many arrive on one square meter in a second? All of those within v meters. And how much momentum does each one deliver?" },
          solution: [`In one second, everything within ${num(speed * 1000)} m reaches the wall. On each square meter that's n v = ${num(round(count * unit))} × ${num(speed * 1000)} = ${num(round(count * unit * speed * 1000))} particles.`, `Each of them ${bounce ? "turns around, so it gives 2 m v" : "stops there, so it gives m v"} = ${num(round((bounce ? 2 : 1) * m * speed * 1000))} kg·m/s.`, `Multiply: P = ${num(round(P))} Pa, or ${num(round(P / scale))} ${name}.`, "There's no 1/3 and no 1/2, because they're all flying the same way."],
          sense: "Ordinary air pushes tens of millions of times harder, or more. Still, tiny pushes like this slowly bring satellites down and bend the tails of comets.",
          // Another way: line the particles up in front of the wall, let one second pass, and count what has arrived.
          proof: () => { const far = 2 * speed * 1000, parts = 10000, each = (count * unit * far) / parts; let push = 0; for (let i = 0; i < parts; i++) if (((i + 0.5) / parts) * far < speed * 1000) push += each * (m * speed * 1000 - (bounce ? -m * speed * 1000 : 0)); return push / scale; },
        };
      }
      const L = r.pick([0.1, 0.2, 0.25, 0.3, 0.5, 1]), [gas, m] = r.pick([["nitrogen", 4.65], ["oxygen", 5.31], ["argon", 6.63], ["helium", 0.665], ["neon", 3.35]] as const), v = r.pick(m < 1 ? [1000, 1200, 1400] : [300, 400, 500, 600]), N = r.pick([1, 2, 3, 5, 6]), F = (N * 1e23 * m * 1e-26 * v * v) / L;
      return {
        question: `Imagine a box with two walls ${L} m apart. ${N} × 10²³ ${pieces(gas)} of ${gas} fly straight back and forth between these walls, all at ${num(v)} m/s, and bounce without losing speed. Each has a mass of ${m} × 10⁻²⁶ kg. What is the force on one of the two walls, in newtons?`,
        right: { value: F, why: `Each one comes back to the same wall after 2 L/v and gives it 2 m v each time. That's m v²/L, and for all of them it adds up to ${num(round(F))} N.` },
        wrong: [
          { value: 2 * F, why: `You let each one come back after ${L} m. But it has to fly to the other wall and back, which is twice as far.`, mistake: "one-of-two", work: [`Time between hits taken as L/v = ${num(L / v)} s`, `2 m v² / L for each, ${num(round(2 * F))} N altogether`] },
          { value: F / 3, why: "The third is for a gas flying in all directions. Here they all move along this one line.", mistake: "rule-everywhere", work: [`${four(F)} / 3 = ${num(round(F / 3))} N`] },
          { value: F / 2, why: "A bounce counts twice. The wall stops the m v coming in, and then it sends the same amount back out.", mistake: "one-of-two", work: [`m v for each hit, ${num(round(F / 2))} N altogether`] },
        ],
        typed: { unit: "N", hint: "Follow one of them. How long does it take to hit the same wall again, and how much momentum does it give each time?" },
        solution: [`Follow one of them. To hit the same wall again it has to fly there and back, ${num(2 * L)} m. That takes ${num(2 * L)} / ${num(v)} = ${num(round((2 * L) / v))} s, so it hits ${four(v / (2 * L))} times a second.`, `Each time its momentum turns around, which gives the wall 2 m v = ${four(2 * m * 1e-26 * v)} kg·m/s.`, `Force is momentum per second: ${four(v / (2 * L))} × ${four(2 * m * 1e-26 * v)} = ${num(round(F / (N * 1e23)))} N from each one.`, `For all ${N} × 10²³ of them that's ${num(round(F))} N.`],
        sense: "In a real gas only a third of the v² is along this line, and that's how the 3 gets into P V = N m v²/3.",
        proof: () => { const flights = 4000; let t = 0, given = 0; for (let i = 0; i < flights; i++) { t += L / v; if (i % 2) given += 2 * m * 1e-26 * v; } return (N * 1e23 * given) / t; },
      };
    },
  },
  {
    id: "quick-squeeze", name: "A quick squeeze heats a gas",
    spot: "A gas gets squeezed or let out quickly, or with good insulation around it, and you're asked how the pressure or the temperature changes. Often γ is given.",
    teach: [
      "Hold a racket still, and a ball bounces off as fast as it came. Swing the racket toward the ball and it comes back faster, or draw the racket away and it comes back slower. A piston moving in is like a racket swinging at trillions of molecules. Each one that hits it leaves a little faster, and that's all there is to heating by squeezing.",
      "What does that do to the pressure? In half the space the walls get hit twice as often, just from crowding. If you go slowly, so the extra heat can leak out, that's the whole story. If you're quick, the molecules are faster as well, and the pressure more than doubles.",
      "How much more depends on γ, because P V^γ stays the same. If you squeeze the gas to 1/k of its space, the pressure grows by k to the power γ. A factor of k in that is crowding, and what's left, k to the power γ − 1, is heating.",
      "Single atoms can only travel, so all your work goes into that, and γ is large, 5/3. Air molecules also spin, which takes up part of the work without pushing on the walls. So for air γ is only 1.4.",
    ],
    see: {
      demo: { plot: "squeeze" },
      guess: "You squeeze air down to a tenth of its space. In a slow squeeze the pressure becomes 10 times as large. How large does it get in a quick one? And how hot does the air get if it started at 20 °C? Guess both, then move the slider to 0.1.",
      saw: "The pressure is 25 times as large, not 10, and the air is at 463 °C. Check it in kelvins: going from 293 to 736 K is a factor of 2.5, and 10 × 2.5 = 25. Crowding times heating gives the pressure.",
    },
    plan: [
      "Is there time for heat to leave? If so, P V stays the same. If not, P V^γ stays the same.",
      "Write the squeeze as a factor k, the old volume divided by the new one.",
      "Pressure: multiply by k to the power γ.",
      "Absolute temperature: multiply by k to the power γ − 1, which is the pressure factor divided by k.",
      "Check the direction: a squeezed gas gets hotter, and one that spreads out gets colder.",
    ],
    say: {
      ask: "Why does the air coming out of a tire valve feel cold?",
      points: ["Inside the tire the air is squeezed together", "When it comes out, it spreads and pushes the outside air away", "Molecules that bounce off something moving away come back slower", "There's no time for heat to flow in, so the air gets colder"],
      model: "Inside the tire the air is under high pressure. When it rushes out, it spreads and has to push the outside air away. That takes work, and the energy for it comes from the motion of its own molecules. They're bouncing off something that moves away from them, so they get slower. It all happens too quickly for heat to flow in, and slower molecules mean a lower temperature, so the air feels cold.",
    },
    step: "A squeeze with no escape",
    before: { lesson: "work", what: "that the work done on something becomes its energy" },
    make: (r, level): Made | null => {
      /** Things that are squeezed: name, γ, γ as it is written, and the shares it stands for. */
      const [gas, gamma, shown] = r.pick([["Air", 1.4, "1.4"], ["Air", 1.4, "1.4"], ["Helium", 5 / 3, "5/3"], ["Argon", 5 / 3, "5/3"], ["Hydrogen", 1.4, "1.4"], ["Methane", 1.3, "1.3"]] as const), share = gamma - 1;
      if (level === 1) {
        if (r.chance(0.25)) {
          const [story, out] = r.pick([["You press the valve of a bicycle tire, and air rushes out", true], ["In an engine the hot gas drives a piston outward", true], ["Compressed gas streams out of a spray can", true], ["You pump up a football with quick strokes. Think of the air in the pump during a stroke", false], ["Damp air rises quickly up the side of a mountain and spreads out, because the pressure is lower up there", true], ["Air sinks quickly from a mountain into the valley, where the pressure is higher", false], ["A diesel engine squeezes air into a small space in a hundredth of a second", false], ["Someone opens champagne, and the gas in the neck of the bottle bursts out with a pop", true]] as const);
          return {
            question: `${story}. What happens to the temperature of this gas, and why?`,
            right: { text: out ? "It falls, because the gas does work as it spreads" : "It rises, because work is done on the gas", value: out ? "down" : "up", why: out ? "Its molecules bounce off something that's moving away, so they come back slower. The gas pays for the work with their motion." : "Its molecules bounce off something that's coming at them, so they come back faster. The work goes into their motion." },
            wrong: [
              { text: out ? "It rises, because the gas rubs against things on its way out" : "It rises, but only because of friction", value: "rub", why: out ? "There's very little rubbing. A gas that spreads quickly gets colder, and friction could never do that." : "Friction adds a little, but the air itself gets hot, even far from any moving part.", mistake: "only-rubbing" },
              { text: "It stays the same, because nobody heats or cools it", value: "same", why: "It's true that no heat flows. But work is energy too, and here work is being done.", mistake: "slow-rule" },
              { text: out ? "It rises, because the gas gets more room to move" : "It falls, because the molecules have less room to move", value: out ? "room" : "less", why: "Having more or less room doesn't change how fast a molecule flies. A moving wall does.", mistake: "turned-over" },
            ],
            solution: [`Ask which way the edge of the gas is moving. Here it moves ${out ? "outward" : "inward"}.`, `Molecules bouncing off it come back ${out ? "slower" : "faster"}, like a ball from a racket that's ${out ? "being drawn back" : "swinging forward"}.`, `${out ? "Slower" : "Faster"} molecules mean a ${out ? "lower" : "higher"} temperature, and it happens too quickly for heat to even things out.`],
            sense: out ? "This is how clouds form and how refrigerators cool." : "The far end of a pump gets warm for the same reason.",
            proof: () => { let v = 500; const wall = out ? 1 : -1; let gap = 1; for (let i = 0; i < 50; i++) { gap += wall * 0.005; v -= 2 * wall * 0.5; } return gap > 1 === v < 500 ? (v > 500 ? "up" : "down") : "?"; },
          };
        }
        const k = r.pick([2, 3, 4, 5, 8, 10, 12, 15, 20]), P0 = r.pick([1, 1.5, 2, 3]), up = round(k ** gamma, 3), P = P0 * up;
        return {
          question: `${gas}, with γ = ${shown}, is at ${P0} ${P0 === 1 ? "atmosphere" : "atmospheres"} and gets squeezed quickly into 1/${k} of its space. No heat gets out. What is the pressure then, in atmospheres? (${k} to the power ${shown} is ${num(up)}.)`,
          right: { value: P, why: `P V^γ stays the same, so the pressure grows by ${k} to the power ${shown}: ${P0} × ${num(up)} = ${num(P)}.` },
          wrong: [
            { value: P0 * k, why: "That's the slow rule. It would be right if the heat could leak out while you squeeze, but here the gas also gets hot.", mistake: "slow-rule", work: [`${P0} × ${k} = ${num(P0 * k)}`] },
            { value: P0 * k * gamma, why: "You multiplied by γ, but it's a power, not a factor.", mistake: "wrong-power", work: [`${P0} × ${k} × ${shown} = ${num(P0 * k * gamma)}`] },
            { value: P0 * k ** share, why: `You used γ − 1, which gives the factor for the temperature. The pressure has the crowding in it as well.`, mistake: "wrong-power", work: [`${num(up)} / ${k} = ${four(up / k)}`, `${P0} × ${four(up / k)} = ${num((P0 * up) / k)}`] },
            { value: P0 / up, why: "You let the pressure fall, but less space has to give more pressure.", mistake: "turned-over", work: [`${P0} / ${num(up)} = ${num(P0 / up)}`] },
          ],
          typed: { unit: "atmospheres", hint: "P V^γ stays the same, and V gets smaller by the given factor. What does P have to do?" },
          solution: ["No heat gets out, so P V^γ stays the same.", `V becomes 1/${k}, so V^γ becomes 1/${num(up)}, and P grows by the factor ${num(up)}.`, `${P0} × ${num(up)} = ${many(P, "atmosphere")}.`],
          sense: `A slow squeeze would give ${num(P0 * k)}. The extra factor of ${num(k ** share)} comes from heating.`,
          proof: () => P0 * squeezed(share, k).pressure,
        };
      }
      if (level === 2) {
        const T0 = r.pick([280, 290, 300, 310, 320]), out = r.chance(0.35), k = out ? r.pick([2, 3, 4, 5, 6]) : r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 18, 20]), press = round(k ** gamma, 3), heat = round(press / k, 4), T = out ? T0 / heat : T0 * heat, start = T0 - 273;
        const [story, tail] = out ? r.pick([["spreads quickly", "of its first volume"], ["quickly pushes a piston out until it takes up", "of its first volume"]] as const) : r.pick([["is squeezed quickly into", "of its space"], ["is pushed by a fast piston into", "of its space"]] as const);
        const way = out ? `${story === "spreads quickly" ? "spreads quickly to" : story} ${k} times its first volume` : `${story} 1/${k} ${tail}`;
        if (r.chance(0.6)) return {
          question: `${gas}, with γ = ${shown}, starts at ${start} °C and ${way}. No heat gets in or out. What is its temperature then, in kelvins? (${k} to the power ${shown} is ${num(press)}, and 0 °C is 273 K.)`,
          right: { value: T, why: `The temperature changes by a factor of ${k} to the power γ − 1, which is ${num(press)} / ${k} = ${four(heat)}. So it's ${T0} ${out ? "/" : "×"} ${four(heat)} = ${num(T)} K.` },
          wrong: [
            { value: T0, why: "You kept the temperature the same. That takes a slow change, with time for heat to flow.", mistake: "slow-rule", work: [`${start} + 273 = ${T0} K`] },
            { value: out ? T0 / press : T0 * press, why: `That's the factor for the pressure. A factor of ${k} in it is just from ${out ? "having more space" : "crowding"}, so divide that out.`, mistake: "wrong-power", work: [`${T0} ${out ? "/" : "×"} ${num(press)} = ${num(out ? T0 / press : T0 * press)} K`] },
            { value: out ? start / heat + 273 : start * heat + 273, why: "You applied the factor to the Celsius degrees. It belongs to the temperature counted from absolute zero.", mistake: "celsius", work: [`${start} ${out ? "/" : "×"} ${four(heat)} = ${num(out ? start / heat : start * heat)} °C`, `plus 273: ${num(out ? start / heat + 273 : start * heat + 273)} K`] },
            { value: out ? T0 * heat : T0 / heat, why: out ? "That's the wrong way around. A gas that spreads and pushes something away gets colder." : "That's the wrong way around. A gas that gets squeezed heats up.", mistake: "turned-over", work: [`${T0} ${out ? "×" : "/"} ${four(heat)} = ${num(out ? T0 * heat : T0 / heat)} K`] },
          ],
          typed: { unit: "K", hint: `The pressure changes by a factor of ${num(press)}, and a factor of ${k} in that comes from ${out ? "having more space" : "crowding"}. What's left is the temperature.` },
          solution: [`Count from absolute zero: ${start} + 273 = ${T0} K.`, `The pressure ${out ? "falls" : "grows"} by ${k} to the power ${shown}, a factor of ${num(press)}.`, `P V goes with the temperature. V ${out ? "grows" : "shrinks"} by a factor of ${k}, so T ${out ? "falls" : "grows"} by a factor of ${num(press)} / ${k} = ${four(heat)}.`, `${T0} ${out ? "/" : "×"} ${four(heat)} = ${num(T)} K, which is ${num(round(T - 273))} °C.`],
          sense: out ? "This is how gases are turned into liquids: you let them spread out again and again." : T > 500 ? "That's hot enough to light diesel fuel, which catches fire at about 210 °C, without any spark." : "You'd burn your fingers on it, and that's without any flame.",
          proof: () => T0 * squeezed(share, out ? 1 / k : k).energy,
        };
        const nice = r.pick([8, 27, 64] as const), root = Math.round(Math.cbrt(nice)), P0 = r.pick([1, 2, 3, 4]), single = r.pick(["Helium", "Argon", "Neon"]), up = root ** 5, squeeze = r.chance(0.6);
        // Hundreds of atmospheres are real in laboratories. Beyond that no gas is thin any more.
        if (squeeze && P0 * up > 500) return null;
        return {
          question: `${single}, with γ = 5/3, has a pressure of ${P0} ${P0 === 1 ? "atmosphere" : "atmospheres"}. ${squeeze ? `It is squeezed quickly until the pressure is ${many(P0 * up, "atmosphere")}` : `Then it spreads quickly until the pressure is only 1/${num(up)} of that`}. How large is its volume then, compared with what it was at first? (${root} to the power 5 is ${num(up)}, and ${root} to the power 3 is ${nice}.)`,
          right: { value: squeeze ? 1 / nice : nice, why: `The volume factor to the power 5/3 has to be ${num(up)}. That's ${nice}, because ${nice} to the power 1/3 is ${root}, and ${root}⁵ = ${num(up)}. So the gas takes up ${squeeze ? `1/${nice} of the space` : `${nice} times the space`}.` },
          wrong: [
            { value: squeeze ? 1 / up : up, why: "That's the slow rule, P V = constant. In a quick change the temperature helps, so the volume doesn't have to change as much.", mistake: "slow-rule", work: [`Pressure ${squeeze ? "×" : "/"} ${num(up)}, volume ${squeeze ? "/" : "×"} ${num(up)}`] },
            { value: squeeze ? nice : 1 / nice, why: `The factor ${nice} is right, but it goes the other way. ${squeeze ? "More pressure means less space" : "Less pressure means more space"}.`, mistake: "turned-over", work: [`${num(up)} to the power 3/5 = ${nice}`] },
            { value: squeeze ? 5 / (3 * up) : (up * 3) / 5, why: "You multiplied or divided by γ. It's a power, so you have to undo it with a root.", mistake: "wrong-power", work: [squeeze ? `5/3 / ${num(up)} = ${num(5 / 3 / up)}` : `${num(up)} / (5/3) = ${num((up * 3) / 5)}`] },
          ],
          typed: { unit: "× the first volume", hint: "P V^γ stays the same. Which number to the power 5/3 gives the pressure factor? Take the cube root first, then the fifth power." },
          solution: ["There's no time for heat to flow, so P V^γ stays the same, with γ = 5/3.", `The pressure ${squeeze ? "grows" : "falls"} by a factor of ${num(up)}. So V to the power 5/3 must ${squeeze ? "fall" : "grow"} by a factor of ${num(up)}.`, `Try ${nice}. Its cube root is ${root}, and ${root} to the power 5 is ${num(up)}, so it fits.`, `So the volume is ${squeeze ? `1/${nice} = ${num(1 / nice)}` : nice} times what it was.`],
          sense: `The temperature has ${squeeze ? "grown" : "fallen"} by a factor of ${num(up)} / ${nice} = ${num(up / nice)}, so the volume didn't have to change as much as it would in a slow change.`,
          proof: () => { const factor = solve((x) => squeezed(2 / 3, x).pressure - up, 1.01, 200); return squeeze ? 1 / factor : factor; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const k = r.pick([2, 3, 4, 5, 6, 8, 10]), P0 = r.pick([1, 1.5, 2, 2.5]), up = round(k ** gamma, 3), heat = up / k, ask = r.chance(0.6), T0 = r.pick([290, 295, 300]);
        return {
          question: `${gas}, with γ = ${shown}, is at room temperature, ${T0} K, and at ${P0} ${P0 === 1 ? "atmosphere" : "atmospheres"}. It gets squeezed quickly to 1/${k} of its space, and the piston is locked there. Then you wait until the gas has cooled back down to room temperature. (${k} to the power ${shown} is ${num(up)}.) ${ask ? "What is the pressure in the end, in atmospheres?" : "By how many atmospheres does the pressure fall while it cools?"}`,
          right: { value: ask ? P0 * k : P0 * (up - k), why: ask ? `In the end the temperature is back where it started, and only the space has changed. So P V is the same as at the start: ${P0} × ${k} = ${num(P0 * k)}.` : `Right after the squeeze it's ${P0} × ${num(up)} = ${num(P0 * up)}. Once the gas is cool again it's ${P0} × ${k} = ${num(P0 * k)}. The difference is ${num(P0 * (up - k))}.` },
          wrong: [
            { value: P0 * up, why: ask ? "That's the pressure right after the squeeze, while the gas is still hot. As it cools, the pressure falls." : "That's the pressure right after the squeeze. We want to know how much it falls after that.", mistake: "stopped-early", work: [`${P0} × ${num(up)} = ${num(P0 * up)}`] },
            { value: ask ? P0 : P0 * up - P0, why: ask ? "The temperature is back to what it was, but the space isn't. The gas is still crowded." : "The gas doesn't go back to its first pressure, because it's still locked in the small space.", mistake: "one-of-two", work: [ask ? "Same temperature, same pressure" : `${num(P0 * up)} − ${P0} = ${num(P0 * up - P0)}`] },
            { value: ask ? P0 * heat : P0 * k, why: ask ? "That's the factor for the temperature, and the temperature has gone back to where it started." : "That's the pressure at the end, not how much it has fallen.", mistake: ask ? "wrong-power" : "stopped-early", work: [ask ? `${P0} × ${four(heat)} = ${num(P0 * heat)}` : `${P0} × ${k} = ${num(P0 * k)}`] },
          ],
          typed: { unit: "atmospheres", hint: "Take three snapshots: before, right after the squeeze, and at the end. What's the same in the first one and the last one?" },
          solution: ["It helps to take three snapshots: before, just squeezed, and cooled down.", `Just squeezed, with no heat lost, it's at ${P0} × ${num(up)} = ${num(P0 * up)} atmospheres. The gas is ${num(heat)} times as hot as before, ${num(round(T0 * heat))} K.`, `Cooled down, it's at ${T0} K again but in 1/${k} of the space. So the pressure is ${P0} × ${k} = ${many(P0 * k, "atmosphere")}.`, ...(ask ? [] : [`It has fallen by ${num(P0 * up)} − ${num(P0 * k)} = ${many(P0 * (up - k), "atmosphere")}.`])],
          sense: "You may have seen this with a tire you've just pumped up. An hour later the pressure is lower, even though no air has escaped.",
          // Another way: squeeze in small steps, then take away the extra energy bit by bit.
          proof: () => { const s = squeezed(share, k); let u = s.energy; const hot = u; while (u > 1.0001) u -= (u - 1) / 50; const end = s.pressure * (u / hot); return P0 * (ask ? end : s.pressure - end); },
        };
      }
      if (kind === 1) {
        const loss = r.pick([0.5, 1, 1.5, 2]), T0 = r.pick([280, 285, 290, 295, 300]), [story, sign] = r.pick([["Some dry air rises up the side of a hill and spreads out. Its pressure falls", -1], ["Dry air sinks from a mountain pass into a valley. Its pressure rises", 1], ["A little air is quickly let out of a sealed cabin. The pressure falls", -1], ["In a wind tunnel the air speeds up and spreads out. Its pressure falls", -1]] as const), drop = (0.4 / 1.4) * (loss / 100) * T0;
        return {
          question: `${story} by ${loss} percent, too quickly for heat to flow. The air was at ${T0} K, and for air γ = 1.4. By about how many kelvins does its temperature ${sign < 0 ? "fall" : "rise"}?`,
          right: { value: drop, why: `One percent of pressure goes with 1/1.4 = 0.714 percent of volume, in the opposite direction. P V changes by the difference, 0.286 percent, and so does the temperature. For ${loss} percent that's ${num(0.2857 * loss)} percent of ${T0} K, or ${num(round(drop))} K.` },
          wrong: [
            { value: (loss / 100) * T0, why: "You let the temperature change as much as the pressure. That's only right when the volume stays the same, and here the air also spreads out or shrinks.", mistake: "one-of-two", work: [`${loss} percent of ${T0} K = ${num((loss / 100) * T0)} K`] },
            { value: 0.4 * (loss / 100) * T0, why: `The γ − 1 = 0.4 goes with a change of volume, but here ${loss} percent is the change of the pressure.`, mistake: "wrong-power", work: [`0.4 × ${loss} = ${num(0.4 * loss)} percent`, `of ${T0} K that's ${num(0.4 * (loss / 100) * T0)} K`] },
            { value: (0.4 / 1.4) * (loss / 100) * (T0 - 273), why: "You took the percentage of the Celsius degrees. Count from absolute zero.", mistake: "celsius", work: [`${num(0.2857 * loss)} percent of ${T0 - 273} = ${num((0.4 / 1.4) * (loss / 100) * (T0 - 273))}`] },
          ],
          typed: { unit: "K", hint: "For small changes, P changes by γ percent when V changes by one percent. And the temperature goes with P V." },
          solution: [`In a quick change the volume changes by 1/γ percent for each percent of pressure, in the opposite direction. That's ${loss} / 1.4 = ${four(loss / 1.4)} percent.`, `The temperature goes with P V, so it changes by ${loss} − ${four(loss / 1.4)} = ${num(loss - loss / 1.4)} percent.`, `Out of ${T0} K, that's ${num(round(drop))} K.`],
          sense: "Air that rises 100 m loses about 1.2 percent of its pressure and gets about 1 degree colder. That's why it's cool up on a mountain.",
          proof: () => { const target = 1 + (sign * loss) / 100, k = solve((x) => squeezed(0.4, x).pressure - target, 0.8, 1.2); return Math.abs(squeezed(0.4, k).energy - 1) * T0; },
        };
      }
      const small = r.pick([0.001, 0.002, 0.005, 0.01, 0.02, 0.05]), [medium, g, text] = r.pick([["air", 1.4, "1.4"], ["helium", 5 / 3, "5/3"], ["carbon dioxide", 1.3, "1.3"], ["argon", 5 / 3, "5/3"]] as const), P0 = r.pick([100000, 80000, 200000]), dP = (g * small * P0) / 100;
      return {
        question: `A loud sound travels through ${medium}. In a crest of the wave the gas is squeezed by ${small} percent, and there's no time for heat to get away. The pressure at rest is ${num(P0)} pascals, and γ = ${text}. How much higher is the pressure in the crest, in pascals?`,
        right: { value: dP, why: `When the volume drops by one percent, the pressure climbs by γ percent. So ${small} percent gives ${num(g * small)} percent of ${num(P0)}, which is ${num(dP)} Pa.` },
        wrong: [
          { value: (small * P0) / 100, why: "That's the slow rule. Newton himself used it to work out the speed of sound, and his answer came out too low. Sound is too quick for heat to leave.", mistake: "slow-rule", work: [`${small} percent of ${num(P0)} = ${num((small * P0) / 100)} Pa`] },
          { value: ((g - 1) * small * P0) / 100, why: "γ − 1 tells you how much the temperature changes. The pressure also has the crowding in it.", mistake: "wrong-power", work: [`${num(g - 1)} × ${num((small * P0) / 100)} = ${num(((g - 1) * small * P0) / 100)} Pa`] },
          { value: g * small * P0, why: "You forgot that a percent is a hundredth.", mistake: "stopped-early", work: [`${text} × ${small} × ${num(P0)} = ${num(round(g * small * P0))}`] },
        ],
        typed: { unit: "Pa", hint: "For a small squeeze, one percent less volume means γ percent more pressure." },
        solution: ["Sound squeezes and stretches a gas hundreds of times a second, so heat has no time to leave.", `That means P V^γ stays the same, and ${small} percent less volume gives γ × ${small} = ${num(g * small)} percent more pressure.`, `${num(g * small)} percent of ${num(P0)} Pa is ${num(dP)} Pa.`],
        sense: "Ordinary talking changes the pressure by about 0.02 Pa. At 20 Pa and more it starts to hurt.",
        proof: () => (squeezed(g - 1, 1 / (1 - small / 100)).pressure - 1) * P0,
      };
    },
  },
  {
    id: "light-as-gas", name: "Light pushes too",
    spot: "Photons in a box, sunlight on a mirror, the inside of a star. You know the energy of the light and want its pressure, or the other way around.",
    teach: [
      "Point a hose at a wall and the wall gets pushed. Light does the same thing, only so weakly that you never feel it. In space it does matter: sunlight alone can slowly push a probe with a big sail away from the Sun.",
      "A photon of energy E carries the momentum E/c. If a black wall absorbs it, that's what the wall gets. If a mirror bounces it back, the wall gets twice as much, as with any ball that bounces.",
      "Now fill a box with light flying in all directions and count the same way as for atoms. The pressure is a third of n times the average of p v. For a photon p v is (E/c) × c = E, so the pressure is one third of the energy in each cubic meter, P V = U/3. For slow atoms p v was m v², twice the energy of motion, and that's why they got two thirds.",
      "So with the same energy, light pushes half as hard. It's also easier to squeeze, because γ − 1 is 1/3 and γ is 4/3. While you squeeze it, each photon gains energy when it bounces off the wall that's coming in, just like an atom does.",
    ],
    see: {
      demo: { plot: "gammasqueeze" },
      guess: "Set γ to 1.33, which is light, and squeeze it quickly to a tenth of its space. Will the pressure be higher or lower than for single atoms, with γ = 1.67? Write down a guess for both numbers.",
      saw: "Light goes up to 21 times the pressure, and single atoms go up to 47 times. Both are more than the 10 of a slow squeeze, but light is softer. A star held up by light alone gives way almost as easily as it resists, and that's what makes the heaviest stars unsteady.",
    },
    plan: [
      "Is it a beam or a box? A beam comes from one side, while in a box the light flies in all directions.",
      "Beam: the momentum per second is the power divided by c. A mirror doubles it.",
      "Box: P V = U/3.",
      "Quick squeeze: the same rules as for any gas, with γ = 4/3.",
      "Compare with a gas of atoms that has the same energy. There it would be two thirds.",
    ],
    say: {
      ask: "Why does light push only half as hard as a gas of atoms with the same energy?",
      points: ["A wall feels momentum times speed", "For a slow atom that is m v², twice its energy of motion", "A photon has the momentum E/c and the speed c, so the product is E", "So P V is one third of the energy for light, and two thirds for atoms"],
      model: "What a wall feels is how much momentum arrives in a second, so it goes with the momentum of each hit times the speed. For an atom that's m v times v, which is twice its energy ½ m v². For a photon the momentum is only E over c, and times the speed c that's just E. So with the same energy in the box, the atoms push twice as hard as the light.",
    },
    step: "A gas made of light",
    make: (r, level): Made | null => {
      /** Photons that fly every way: direction by direction, so many hits, each with twice the momentum toward the wall. */
      const lightPush = (energy: number) => area((c) => (energy / 2) * (LIGHT * c) * ((2 * c) / LIGHT), 0, 1, 400);
      if (level === 1) {
        if (r.chance(0.45)) {
          const [place, U, V, unit] = r.pick([["A box with perfect mirrors for walls", r.pick([6, 9, 12, 15, 30]), r.pick([1, 2, 3, 5]), ""], ["A white-hot furnace", r.pick([3, 6, 9, 12]), r.pick([1, 2, 4]), "thousandths of a joule"], ["A chunk of a hot star", r.pick([6, 9, 12, 24, 30]), r.pick([1, 2, 5]), "million joules"], ["A small room of mirrors, just after a flash,", r.pick([3, 6, 12, 18]), r.pick([1, 2, 4]), "joules"]] as const), P = U / V / 3, name = unit === "" ? "joules" : unit, ask = unit === "thousandths of a joule" ? "thousandths of a pascal" : unit === "million joules" ? "millions of pascals" : "pascals";
          if (P === 1) return null;
          return {
            question: `${place} has ${U} ${name} of light in a volume of ${V} cubic ${V === 1 ? "meter" : "meters"}, flying in all directions. How hard does the light press on what's around it, in ${ask}?`,
            right: { value: P, why: `For light P V = U/3, so P = ${U} / (3 × ${V}) = ${num(P)}.` },
            wrong: [
              { value: 2 * P, why: "Two thirds is for slow atoms. For light p v is just the energy, not twice the energy, so it's one third.", mistake: "light-as-atoms", work: [`2 × ${U} / (3 × ${V}) = ${num(2 * P)}`] },
              { value: 3 * P, why: "You left out the third. The light flies in all directions, and only one of the three presses on a wall.", mistake: "one-direction", work: [`${U} / ${V} = ${num(3 * P)}`] },
              ...(V === 1 ? [{ value: 1.5 * P, why: "The ½ belongs to ½ m v². For light the pressure is one third of the energy in a cubic meter.", mistake: "light-as-atoms" as const, work: [`${U} / 2 = ${num(1.5 * P)}`] }] : [{ value: P * V, why: "You left out the volume. The same light in more space pushes less.", mistake: "crowded-is-more" as const, work: [`${U} / 3 = ${num(P * V)}`] }]),
            ],
            typed: { unit: ask, hint: "For light P V = U/3. A joule in each cubic meter is a pascal." },
            solution: ["What a wall feels from a photon is p v = (E/c) × c = E, and a third of that counts for one direction.", `So P V = U/3, and P = ${U} / (3 × ${V}) = ${num(P)} ${ask}.`],
            sense: `The air around us presses with 100,000 pascals. ${unit === "million joules" ? "Inside a star, light can push harder than that." : "The push of this light is far too weak to feel."}`,
            proof: () => lightPush(U / V),
          };
        }
        const [what, eV] = r.pick([["A photon of red light", r.pick([1.8, 1.9, 2])], ["A photon of green light", r.pick([2.3, 2.4, 2.5])], ["A photon of blue light", r.pick([2.7, 2.8])], ["A photon of X-rays", r.pick([5000, 8000, 12000, 20000, 60000])], ["A photon of ultraviolet light", r.pick([4, 5, 6, 10])]] as const), p = round((eV * 1.6e-19) / LIGHT, 4), mirror = r.chance(0.5), back = eV > 1000 ? "crystal" : "mirror", power = Math.floor(Math.log10((mirror ? 2 : 1) * p)), scale = 10 ** power, value = ((mirror ? 2 : 1) * p) / scale;
        return {
          question: `${what} has an energy of ${num(eV * 1.6e-19)} joules. It ${mirror ? `bounces straight back from a ${back}` : "is absorbed by a black wall"}. How much momentum does the ${mirror ? back : "wall"} get, in units of ${num(scale)} kg·m/s? Light travels at 3 × 10⁸ m/s.`,
          right: { value, why: `The photon carries E/c = ${num(p)} kg·m/s${mirror ? ", and because it turns around it gives twice that" : ", and all of it goes into the wall"}.` },
          wrong: [
            { value: mirror ? value / 2 : value * 2, why: mirror ? `The ${back} first stops the photon and then sends it back, so it gets the momentum twice.` : "Twice would be right for a mirror, but a black wall keeps the photon.", mistake: mirror ? "one-of-two" : "rule-everywhere", work: [`${mirror ? "" : "2 × "}E/c = ${num((mirror ? 1 : 2) * p)}`] },
            ...(mirror ? [{ value: value * 2, why: "You used p = 2 E/v, as for a slow atom. For light the momentum is E/c.", mistake: "light-as-atoms" as const, work: [`p = 2 E/c = ${four(2 * p)}, and twice that is ${num(4 * p)}`] }] : []),
            { value: value / 3, why: "The third is for light flying in all directions in a box. This photon comes straight at the wall.", mistake: "rule-everywhere", work: [`${four((mirror ? 2 : 1) * p)} / 3 = ${num(((mirror ? 2 : 1) * p) / 3)}`] },
          ],
          typed: { unit: `× ${num(scale)} kg·m/s`, hint: "The momentum of a photon is E/c. Does the wall stop it, or bounce it back?" },
          solution: [`A photon with the energy E has the momentum E/c = ${num(eV * 1.6e-19)} / (3 × 10⁸) = ${four(p)} kg·m/s.`, mirror ? `The ${back} turns it around, so it gets this twice: ${num(2 * p)} kg·m/s.` : "The black wall stops it and gets exactly that much."],
          sense: "It takes an enormous number of photons to push anything. Sunlight delivers about 4 × 10²¹ of them to each square meter every second.",
          // Another way: E = p c, read as the place where the energy fits, and the change from +p to −p for the mirror.
          proof: () => { const q = solve((x) => x * LIGHT - eV * 1.6e-19, 0, 1e-15); return ((mirror ? q - -q : q) / scale); },
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind <= 1) {
          const k = r.pick([2, 3, 4, 5, 6, 8, 10, 27]), up = round(k ** (4 / 3), 3), warm = round(k ** (1 / 3), 3), out = r.chance(0.35), start = r.pick([1, 2, 3, 5, 6, 12]), energy = r.chance(0.4), f = energy ? warm : up, sign = out ? "/" : "×", change = (x: number, by: number) => (out ? x / by : x * by), value = change(start, f);
          return {
            question: `A box with perfect mirrors for walls is full of light, γ = 4/3. ${energy ? `The light in it has ${start} ${start === 1 ? "joule" : "joules"} of energy` : `The light presses on the walls with ${start} ${start === 1 ? "pascal" : "pascals"}`}. The box is quickly ${out ? `pulled out to ${k} times its volume` : `squeezed to 1/${k} of its volume`}. ${energy ? "How much energy does the light have then, in joules?" : "How hard does it press then, in pascals?"} (${k} to the power 1/3 is ${num(warm)}, and to the power 4/3 it's ${num(up)}.)`,
            right: { value, why: energy ? `The pressure ${out ? "falls" : "grows"} by a factor of ${num(up)}, and the volume ${out ? "grows" : "shrinks"} by a factor of ${k}. The energy goes with P V, so it ${out ? "falls" : "grows"} by a factor of ${num(up)} / ${k} = ${num(warm)}.` : `P V^γ stays the same, so the pressure ${out ? "falls" : "grows"} by a factor of ${k} to the power 4/3 = ${num(up)}.` },
            wrong: energy ? [
              { value: start, why: "The energy doesn't stay the same. Every photon gains or loses a little when it bounces off a moving wall.", mistake: "slow-rule", work: [`Still ${start} J`] },
              { value: change(start, up), why: "That's the factor for the pressure. Divide the change in volume out of it.", mistake: "wrong-power", work: [`${start} ${sign} ${num(up)} = ${num(change(start, up))}`] },
              { value: change(start, 1 / warm), why: `That's the wrong way around. When the box ${out ? "grows, the light does the pushing, and that costs it energy" : "shrinks, the walls push on the light, and that gives it energy"}.`, mistake: "turned-over", work: [`${start} ${out ? "×" : "/"} ${num(warm)} = ${num(change(start, 1 / warm))}`] },
            ] : [
              { value: change(start, k), why: "That's the slow rule. But no light can get out here, and each photon's energy changes at the moving wall.", mistake: "slow-rule", work: [`${start} ${sign} ${k} = ${num(change(start, k))}`] },
              { value: change(start, k ** (5 / 3)), why: "You used γ = 5/3, which is for single atoms. For light it's 4/3.", mistake: "light-as-atoms", work: [`${k} to the power 5/3 = ${four(k ** (5 / 3))}`, `${start} ${sign} ${four(k ** (5 / 3))} = ${num(change(start, k ** (5 / 3)))}`] },
              { value: change(start, warm), why: `That's the factor for the energy. The pressure also has the ${out ? "extra space" : "crowding"} in it.`, mistake: "wrong-power", work: [`${start} ${sign} ${num(warm)} = ${num(change(start, warm))}`] },
            ],
            typed: { unit: energy ? "J" : "Pa", hint: energy ? "The energy is 3 P V. How does P change, and how does V?" : "P V^γ stays the same, with γ = 4/3 for light." },
            solution: ["No light gets out, so P V^γ stays the same, with γ = 4/3.", `The volume ${out ? "grows" : "shrinks"} by a factor of ${k}, so the pressure ${out ? "falls" : "grows"} by ${k} to the power 4/3, a factor of ${num(up)}.`, ...(energy ? [`The energy is 3 P V. It ${out ? "falls" : "grows"} by a factor of ${num(up)} / ${k} = ${num(warm)}.`] : []), `${start} ${out ? "/" : "×"} ${num(f)} = ${num(value)} ${energy ? "J" : "Pa"}.`],
            sense: out ? "The universe has done this. The light from its hot beginning has been stretched so much that today it's only faint radio waves." : "Every photon has gained the same fraction of its energy, so the light has become bluer.",
            proof: () => { const s = squeezed(1 / 3, out ? 1 / k : k); return start * (energy ? s.energy : s.pressure); },
          };
        }
        const u = r.pick([3, 6, 9, 12, 15, 30, 60]), [atoms, who] = [r.pick(["helium", "argon", "neon"]), r.pick(PEOPLE)], half = r.pick([0.25, 0.5, 0.75]), P = u * half * (1 / 3) + u * (1 - half) * (2 / 3);
        return {
          question: `${who} has a hot box with ${u} million joules of energy in every cubic meter. ${half === 0.5 ? "Half" : half === 0.25 ? "A quarter" : "Three quarters"} of it is light, and the rest is the motion of ${atoms} atoms. What is the total pressure, in millions of pascals?`,
          right: { value: P, why: `The light gives a third of its energy, ${num((u * half) / 3)}, and the atoms give two thirds of theirs, ${num((u * (1 - half) * 2) / 3)}. Together that's ${num(P)}.` },
          wrong: [
            { value: (2 * u) / 3, why: "You treated everything like atoms, but light gives only one third of its energy as pressure.", mistake: "light-as-atoms", work: [`2/3 × ${u} = ${num((2 * u) / 3)}`] },
            { value: u / 3, why: "You treated everything like light, but atoms give two thirds of their energy of motion.", mistake: "light-as-atoms", work: [`${u} / 3 = ${num(u / 3)}`] },
            { value: u, why: "You left out the thirds. Light and atoms fly in all directions, and only one of the three presses on a wall.", mistake: "one-direction", work: [`${u} million joules in a cubic meter`] },
          ],
          typed: { unit: "million Pa", hint: "Split the energy into its two parts. Which one gives a third, and which one gives two thirds?" },
          solution: [`The light has ${num(half)} × ${u} = ${num(u * half)} million joules in a cubic meter, and a third of that is ${num((u * half) / 3)}.`, `The atoms have ${num(u * (1 - half))}, and two thirds of that is ${num((u * (1 - half) * 2) / 3)}.`, `The pressures add up: ${num((u * half) / 3)} + ${num((u * (1 - half) * 2) / 3)} = ${num(P)} million pascals.`],
          sense: `The result has to be between a third of ${u}, for all light, and two thirds of it, for all atoms. It is.`,
          proof: () => lightPush(u * half) + wallPush(1e25, 1e-26, Math.sqrt((2 * u * (1 - half) * 1e6) / (1e25 * 1e-26))) / 1e6,
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [where, I] = r.pick([["at the Earth's distance from the Sun, where sunlight brings 1,360 watts to each square meter", 1360], ["near Venus, where sunlight brings 2,600 watts to each square meter", 2600], ["near Mars, where sunlight brings 590 watts to each square meter", 590], ["near Mercury, where sunlight brings 9,100 watts to each square meter", 9100]] as const), [A, m] = r.pick([[32, 5], [100, 10], [100, 20], [200, 20], [200, 50], [600, 50], [600, 100], [1200, 50], [1200, 100], [1600, 60], [1600, 100]] as const), F = (2 * I * A) / LIGHT, days = r.pick([1, 10, 30]), v = (F / m) * days * 86400, askSpeed = r.chance(0.5);
        return {
          question: `A solar sail is ${where}. It's a flat mirror of ${num(A)} square meters facing the Sun. ${askSpeed ? `Together with its probe it has a mass of ${m} kg. How much speed, in m/s, does the light alone give it in ${days === 1 ? "one day" : `${days} days`}, if the light stays this strong? (A day has 86,400 seconds.)` : "How hard does the light push, in thousandths of a newton?"}`,
          right: { value: askSpeed ? v : F * 1000, why: `Each second the light brings a momentum of ${num(I * A)} / (3 × 10⁸) kg·m/s, and the mirror doubles it: ${num(F)} N.${askSpeed ? ` For ${m} kg that's ${num(F / m)} m/s², and over ${days === 1 ? "a day" : `${days} days`} it adds up to ${num(v)} m/s.` : ""}` },
          wrong: [
            { value: (askSpeed ? v : F * 1000) / 2, why: "That's for a black sail that absorbs the light. A mirror bounces it back and gets the momentum twice.", mistake: "one-of-two", work: [`${num(I)} × ${num(A)} / (3 × 10⁸) = ${num(F / 2)} N`] },
            { value: (askSpeed ? v : F * 1000) / 3, why: "The third is for light flying in all directions, as in a hot box. Sunlight comes from one side.", mistake: "rule-everywhere", work: [`${four(F)} / 3 = ${num(F / 3)} N`] },
            { value: (askSpeed ? v : F * 1000) * 2, why: "You used 2 E/c for the momentum, as for slow atoms, but a photon has only E/c. The only 2 here comes from the mirror.", mistake: "light-as-atoms", work: [`4 × ${num(I)} × ${num(A)} / (3 × 10⁸) = ${num(2 * F)} N`] },
          ],
          typed: { unit: askSpeed ? "m/s" : "thousandths of a N", hint: "Force is momentum per second. Light with a power W brings the momentum W/c each second. What does a mirror do to it?" },
          solution: [`The sail catches ${num(I)} × ${num(A)} = ${num(I * A)} joules every second.`, `Light of energy E has the momentum E/c, so ${num(I * A)} / (3 × 10⁸) = ${four(F / 2)} kg·m/s arrive every second.`, `The mirror sends the light back, so it gets twice that: ${four(F)} N.`, ...(askSpeed ? [`The acceleration is ${four(F)} / ${m} = ${num(F / m)} m/s².`, `In ${num(days * 86400)} seconds that adds up to ${num(v)} m/s.`] : [])],
          sense: "It's a small push, but it never stops. In 2010 a Japanese probe, IKAROS, flew past Venus on a sail like this.",
          proof: () => { const each = 4e-19, count = (I * A) / each, push = count * (each / LIGHT - -each / LIGHT); return askSpeed ? moving({}, () => [push / m, 0], (b) => b.t >= days * 86400 - 1, days * 10).vx : push * 1000; },
        };
      }
      if (kind === 1) {
        const k = r.pick([2, 3, 4, 5, 10]), [star, shares] = r.pick([["A star like the Sun", [0.0004, 0.0005, 0.0006]], ["A star a little heavier than the Sun", [0.001, 0.002, 0.003]], ["A star three times as heavy as the Sun", [0.005, 0.01]], ["A model star in a computer", [0.0005, 0.001, 0.002, 0.005, 0.01, 0.02]]] as const), share = r.pick<number>(shares);
        if (Math.abs(share * k ** 3 - 1) < 0.01) return null;
        return {
          question: `${star} gets most of its pressure from gas, and the light in it presses only ${num(share)} times as hard. Imagine that the inside became ${k} times as hot in kelvins, with the same amount of gas in the same space. The energy of the light in a hot place goes with T⁴. How large would the pressure of the light be then, compared with that of the gas?`,
          right: { value: share * k ** 3, why: `The gas pressure goes with T, so it grows ${k} times. The light grows ${k}⁴ = ${num(k ** 4)} times. So the ratio grows ${num(k ** 4)} / ${k} = ${num(k ** 3)} times, to ${num(share * k ** 3)}.` },
          wrong: [
            { value: share * k ** 4, why: "That's how much the light grows. But the gas also pushes harder when it's hotter, so the ratio grows less.", mistake: "one-of-two", work: [`${num(share)} × ${num(k ** 4)} = ${num(share * k ** 4)}`] },
            { value: share, why: "That would be right if both grew by the same factor. But the gas goes with T, and the light goes with T⁴.", mistake: "light-as-atoms", work: ["Both hotter, same ratio"] },
            { value: share * k, why: "The powers are 4 and 1, so the ratio grows with the third power, not with the first.", mistake: "square-or-root", work: [`${num(share)} × ${k} = ${num(share * k)}`] },
          ],
          typed: { unit: "times the gas pressure", hint: "How does N k T/V change? How does the light change, if its energy goes with T⁴? Then take the ratio." },
          solution: [`Gas: P = N k T/V. N and V are the same, so it grows ${k} times.`, `Light: P is a third of the energy in a cubic meter, which goes with T⁴. So it grows ${k}⁴ = ${num(k ** 4)} times.`, `The ratio grows ${num(k ** 4)} / ${k} = ${num(k ** 3)} times: ${num(share)} × ${num(k ** 3)} = ${num(share * k ** 3)}.`],
          sense: "This is why light matters little in the Sun and a lot in the heaviest stars, which are hotter and thinner inside.",
          // Another way: real numbers. Put in a temperature, give the gas the density that makes the first ratio, and heat it.
          proof: () => { const light = (T: number) => lightPush(7.566e-16 * T ** 4), T = 1e7, n = light(T) / share / (K * T); return light(k * T) / (n * K * k * T); },
        };
      }
      const k = r.pick([8, 27, 64] as const), root = Math.round(Math.cbrt(k)), U = r.pick([2, 3, 4, 5, 6, 10, 12, 20]), atoms = r.chance(0.4), f = atoms ? root * root : root, work = U * (f - 1);
      return {
        question: `${atoms ? `A well insulated cylinder holds helium, γ = 5/3, whose atoms have ${U} joules of energy of motion altogether` : `A box with perfect mirrors for walls holds ${U} joules of light, γ = 4/3`}. It is squeezed quickly to 1/${k} of its volume. How many joules of work does that take? (${k} to the power 1/3 is ${root}, and to the power 2/3 it's ${root * root}.)`,
        right: { value: work, why: `The energy grows by a factor of ${k} to the power γ − 1, which is ${f}. That makes ${num(U * f)} J, so ${num(work)} J were added as work.` },
        wrong: [
          { value: U * f, why: "That's the energy at the end, but some of it was there from the start.", mistake: "stopped-early", work: [`${U} × ${f} = ${num(U * f)} J`] },
          { value: U * ((atoms ? root : root * root) - 1), why: atoms ? "You used the power 1/3, which is for light. For single atoms γ − 1 is 2/3." : "You used the power 2/3, which is for single atoms. For light γ − 1 is 1/3.", mistake: "light-as-atoms", work: [`${U} × ${atoms ? root : root * root} − ${U} = ${num(U * ((atoms ? root : root * root) - 1))} J`] },
          { value: U * (k - 1), why: `The energy doesn't grow by a factor of ${k}. That's just the crowding. The energy goes with P V, and the V in there has shrunk.`, mistake: "wrong-power", work: [`${U} × ${k} − ${U} = ${num(U * (k - 1))} J`] },
        ],
        typed: { unit: "J", hint: "No heat gets in or out, so all the work ends up in the energy. How much has the energy grown?" },
        solution: ["No energy can leave, so the work is whatever the energy has gained.", `The energy goes with P V, so it grows by ${k} to the power γ − 1. Here γ − 1 = ${atoms ? "2/3" : "1/3"}, which gives ${f}.`, `At the end there are ${U} × ${f} = ${num(U * f)} J.`, `${num(U * f)} − ${U} = ${num(work)} J came from whoever did the pushing.`],
        sense: atoms ? "Light with the same energy would take less work, because it's softer to squeeze." : "Helium with the same energy would take more work, because light is softer to squeeze.",
        // Another way: add up P dV along the way, with the pressure from P V^γ.
        proof: () => { const g = atoms ? 5 / 3 : 4 / 3, p0 = (g - 1) * U; let sum = 0, v = 1; const step = k ** (-1 / 4000); for (let i = 0; i < 4000; i++) { const next = v * step, mid = Math.sqrt(v * next); sum += p0 * mid ** -g * (v - next); v = next; } return sum; },
      };
    },
  },
  {
    id: "same-energy", name: "Same temperature, same energy", concept: true,
    spot: "You compare two kinds of molecules: which is faster, which has more energy, what happens when they meet. Or somebody asks what temperature really is.",
    teach: [
      "Picture a crowded dance floor where everyone keeps bumping into everyone, a big heavy dancer and a small light one among them. After a thousand bumps, who has more energy of motion? You might bet on the big one or on the quick one, but it's neither. The bumps share out the energy until everyone has the same on average, so the light ones end up quick and the heavy ones slow.",
      "That shared amount is what we call temperature. It doesn't tell you how fast the molecules fly. It tells you how much energy of motion each one has on average, and that's the same for hydrogen, for oxygen, and even for a speck of dust floating among them.",
      "Why do they share it equally? Look at two that collide. Their center of mass goes on just as before, and only the direction in which they fly apart is new. After many collisions that direction has nothing to do with where the center is going. If you work that out, you find that m₁ v₁² must equal m₂ v₂² on average.",
      "It even works through a wall. A piston between two gases trembles a little, and it passes energy from the side with more per atom to the side with less, until both are equal.",
    ],
    see: {
      demo: { plot: "mixing" },
      guess: "Hot light atoms meet cold heavy ones, and both kinds end up with the same energy. When will that take more collisions, when the heavy ones are 16 times as heavy or when both have the same mass? Guess, then compare 1 and 16.",
      saw: "With equal masses, one collision each closes the whole gap. At 16 times the mass it closes only 22 percent, and at 50 times only 8, because a table tennis ball that hits a bowling ball flies off nearly as fast as it came. But in the end the two curves always meet.",
    },
    plan: [
      "Same temperature? Then the average energy of traveling is the same, (3/2) k T, no matter what's flying.",
      "For the speed, bring in the mass. ½ m v² is equal, so the lighter one is faster.",
      "Different temperatures? Then energy goes from the side with more per molecule to the side with less.",
      "Ask whether the question is about traveling alone or about all the energy inside.",
    ],
    say: {
      ask: "A friend says: \"Hot air is air with fast molecules, so at the same temperature all molecules are equally fast.\" What's right about that, and what's wrong?",
      points: ["Within one gas, hotter does mean faster", "Temperature goes with the average energy, ½ m v²", "Molecules with less mass need more speed for the same energy", "So hydrogen is faster than oxygen in the same air"],
      model: "For one kind of molecule it's right that hotter means faster. But temperature measures the average energy of motion, and that has the mass in it too. In the same air, a light hydrogen molecule and a heavy oxygen molecule have the same energy on average. With only a sixteenth of the mass, hydrogen has to fly four times as fast to get there.",
    },
    step: "What temperature is",
    make: fromCases({
      1: [
        (r) => {
          const [light, heavy, times] = r.pick([["helium", "argon", "3 times"], ["hydrogen", "nitrogen", "nearly 4 times"], ["helium", "xenon", "nearly 6 times"], ["neon", "krypton", "2 times"], ["water vapor", "carbon dioxide", "1.6 times"]] as const), place = r.pick(["in the same bottle", "in the air of the same room", "in the same balloon"]);
          return {
            question: `${capital(light)} and ${heavy} are mixed ${place}. Which of the two is faster on average?`,
            right: [`The ${light}, because it's lighter`, `Both have the same energy of motion on average. With less mass that takes more speed, here ${times} as much.`],
            wrong: [["Both are equally fast, because the temperature is the same", "The temperature makes their energies equal, and the energy has the mass in it too.", "same-speed"], [`The ${heavy}, because it's heavier`, "It's the other way around. With the same energy, the heavy one has to fly more slowly.", "turned-over"]],
            solution: ["The two kinds have been bumping into each other for a long time, so they have the same temperature.", "Same temperature means the same average energy, ½ m v².", `${capital(light)} has the smaller m, so it needs the larger v.`],
            sense: "You can notice it with smells, too. Light molecules spread through a room a little sooner than heavy ones.",
            because: `If both flew equally fast, each ${heavy} ${pieces(heavy).slice(0, -1)} would carry more energy. In collisions it would pass some of that on until the ${light} was faster.`,
          };
        },
        (r) => {
          const [small, big] = r.pick([["a helium atom", "a molecule of perfume"], ["a neon atom", "a molecule of alcohol"], ["a water molecule", "a molecule of candle wax"], ["an argon atom", "a molecule of mint scent"]] as const);
          return {
            question: `In the same warm air, ${small} and ${big} are flying around. Which one has more energy from traveling through the air, on average?`,
            right: ["Neither, it's the same for both", "Each has (3/2) k T for traveling. The big one moves more slowly, and that makes up for its mass."],
            wrong: [["The big one, because it's heavier", "It's heavier but also slower, and in ½ m v² the two balance.", "one-of-two"], ["The small one, because it's faster", "It's faster but also lighter, and in ½ m v² the two balance.", "one-of-two"]],
            solution: ["Both get bumped by the same air, so both have its temperature.", "Temperature means an average of (3/2) k T for traveling, for any molecule, large or small.", "The big one can have more energy in all, because it can also spin and vibrate. But that wasn't the question."],
            sense: "Even a speck of dust in the air has the same (3/2) k T on average. That's why it trembles under a microscope.",
            because: "Suppose one kind had more. Then in each collision, on average, some energy would pass to the other kind, and that would go on until neither had more.",
          };
        },
        (r) => {
          const [box, years] = [r.pick(["a sealed glass bottle", "a closed steel can", "a welded pipe", "a sealed tank"]), r.pick([10, 50, 100])];
          return {
            question: `Gas has been kept in ${box} for ${years} years, always at room temperature. Its molecules have bounced off the walls trillions of times. How fast are they now, compared with the first day?`,
            right: ["Just as fast on average", "They have nowhere to lose their energy to. The walls are as warm as the gas, so they give back what they take."],
            wrong: [["Much slower, because every bounce costs a little", "A ball loses energy because it warms up its own atoms and the floor. A molecule has nothing smaller to warm up.", "bounces-die"], ["They've come to rest and are lying on the bottom", "Then the pressure would be gone. But open an old bottle and the gas is still there, pushing as before.", "bounces-die"]],
            solution: ["Ask where the energy could go. The only place is the walls.", "The walls are just as warm. Their atoms jiggle with the same average energy, so they give as much as they take.", "So the average speed stays the same for as long as the temperature does."],
            sense: "You can see it in old sealed instruments, where the gas still pushes after a century.",
            because: "If the molecules slowed down by themselves, a closed bottle would get colder than the room without giving heat to anything, and nobody has ever seen that happen.",
          };
        },
        (r) => {
          const [a, b] = r.pick([["hydrogen", "oxygen"], ["helium", "nitrogen"], ["neon", "xenon"]] as const), T = r.pick([20, 25, 100]);
          return {
            question: `One bottle holds ${a} and another holds ${b}, both at ${T} °C. What's the same for the molecules in the two bottles?`,
            right: ["The average energy of traveling per molecule", "That's what temperature measures, for any kind of molecule."],
            wrong: [["Their average speed", `The same temperature only means the same speed within one gas. ${capital(a)} is lighter, so it flies faster.`, "same-speed"], ["The momentum each one brings to the wall", "The momentum m v isn't equal. With the same energy, a heavy molecule brings more momentum with each hit, and it hits less often.", "one-of-two"]],
            solution: ["Temperature is the average of ½ m v² per molecule, apart from the factor that turns joules into kelvins.", `At ${T} °C that's (3/2) k T in both bottles.`, "The masses are different, so the speeds and the momenta have to be different as well."],
            sense: "A thermometer can't tell the two bottles apart, even though the molecules hit it in quite different ways.",
            because: "Put the bottles in contact and no heat flows from one to the other. So on average no molecule passes energy on, and that only happens when they all have the same.",
          };
        },
      ],
      2: [
        (r) => {
          const [left, right] = r.pick([["a few very fast atoms", "many slow ones"], ["a little hot helium", "a lot of cold helium"], ["thin hot argon", "dense cold argon"]] as const);
          return {
            question: `A piston slides freely in a long pipe. The left side holds ${left}, the right side ${right}, and the piston is sitting where the pressures are equal. What happens if you leave it alone for a long time?`,
            right: ["Energy goes to the right, until the average per atom is the same", "The trembling piston carries it across. The pressures even out right away, but the temperatures have to wait for this slow trembling."],
            wrong: [["Nothing more, because the pressures are equal", "The pushes balance on average, but the single hits don't, so the piston trembles. That trembling passes energy on.", "one-of-two"], ["Energy goes to the side with fewer atoms, until both sides have the same in all", "It's the energy of each atom that becomes equal, not the total on each side. Keep apart how many atoms there are and how much each one has.", "one-of-two"]],
            solution: ["The pressures are equal, so the piston doesn't run off to one side.", "But it gets hit unevenly and trembles. Fast atoms on the left give it kicks, and it passes them on to the slow ones on the right.", "This goes on until the average energy per atom is the same. Then the temperatures are equal, and the piston has slowly moved to a new place."],
            sense: "The hot side cools and the cold side warms up, just as when heat passes through any wall.",
            because: "At the start, an atom on the left has far more energy than one on the right. The kicks back and forth only cancel on average when those energies are equal.",
          };
        },
        (r) => {
          const [cold, hot] = r.pick([["cold heavy krypton", "hot light helium"], ["cold xenon", "hot neon"], ["cold carbon dioxide", "hot hydrogen"]] as const);
          return {
            question: `You mix ${cold} and ${hot}, with the same number of molecules of each, in a well insulated box. How do the two kinds compare in the end?`,
            right: ["Both have the same average energy of traveling, and the light ones are faster", "Collisions share out the energy of traveling equally. The same ½ m v² with less mass means more speed."],
            wrong: [["Both fly at the same speed, because they have bumped into each other so often", "Collisions make the energies of traveling equal, not the speeds.", "same-speed"], ["The heavy ones have more energy of traveling, because they have more mass", "They have more mass but less speed. The collisions share out the energy equally.", "one-of-two"]],
            solution: ["On average, the one with more energy gives some of it to the other in a collision.", "This goes on until neither kind gives more than it gets, and that's when the average energy of traveling is the same.", "Then the light ones are faster, by the square root of the mass ratio."],
            sense: "It takes many collisions when the masses are very different, because a light ball bounces off a heavy one with nearly all its energy.",
            because: "In the graph of the lesson, the two energy curves come together for every mass ratio. And with equal energies and unequal masses, the speeds can't be equal.",
          };
        },
        (r) => {
          const [body, gone, stays] = r.pick([["The Moon", "every gas it ever had", "no air at all, because its gravity is weak"], ["The Earth", "nearly all its hydrogen and helium", "nitrogen and oxygen"], ["Mars", "most of its lighter gases", "mostly carbon dioxide"]] as const);
          return {
            question: `${body} has lost ${gone} to space and has kept ${stays}. Why do light gases get away more easily?`,
            right: ["Light molecules are faster at the same temperature", "The energy is the same for all of them, so a small mass means a high speed. And it's the speed that decides who escapes."],
            wrong: [["Gravity pulls less on light things, so they float away", "Each kilogram gets pulled just as hard. If you throw a light thing and a heavy thing up at the same speed, they climb equally high.", "one-of-two"], ["Light molecules have more energy at the same temperature", "They have the same energy on average. What they have more of is speed.", "one-of-two"]],
            solution: ["High up, a molecule escapes if it's faster than a certain speed, and that speed is the same for all kinds.", "All the gases there have the same temperature, so they have the same average energy.", "Light ones are faster on average, so many more of them are above the limit. Over billions of years they disappear."],
            sense: "At room temperature hydrogen flies at about 1,900 m/s and oxygen at 480 m/s. Leaving the Earth takes 11,200 m/s, so only the rare fastest ones make it.",
            because: "Large cold planets such as Jupiter have kept their hydrogen. There the escape speed is five times higher, and the molecules are slower.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), [light, heavy, factor] = r.pick([["helium", "argon", 10], ["hydrogen", "nitrogen", 14], ["neon", "krypton", 4]] as const), what = single(light) && single(heavy) ? "atoms" : "molecules", one = what.slice(0, -1);
          return {
            question: `Two equal bottles hold the same number of ${what} at the same temperature. One holds ${light} and the other ${heavy}, which is ${factor} times as heavy. ${who} thinks the heavy gas must press harder on its walls. Is that right?`,
            right: ["No, both press equally hard", `The heavy ${what} hit harder, but they're slower and hit less often. In n m v² the two cancel, because m v² is the same.`],
            wrong: [[`Yes, because each heavy ${one} hits harder`, `It's true that each hit is harder. But the slower ${what} also take longer to get back to the wall.`, "one-of-two"], ["No, the light gas presses harder, because it's faster", "It hits more often, but each hit is weaker, and the two cancel exactly.", "one-of-two"]],
            solution: ["The pressure is n m v²/3, and n is the same in both bottles.", "At the same temperature m v² is the same too, because it's twice the average energy of traveling.", "So the pressures are equal, and the kind of gas has dropped out."],
            sense: "This is why the gas law P V = N k T doesn't care which gas it is.",
            because: `Try it with numbers. With ${factor} times the mass and 1/√${factor} of the speed, the hits are √${factor} times as hard and 1/√${factor} times as frequent, and the product is 1.`,
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), thing = r.pick(["a tiny particle from a grain of pollen", "a speck of soot", "a tiny droplet of milk fat"]);
          return {
            question: `${who} looks through a microscope at ${thing} in still water at 20 °C. It never stops trembling. How does its energy of motion compare with that of a water molecule next to it?`,
            right: ["On average it's the same, no matter how heavy it is", "The molecules bump it until it has its share, (3/2) k T. With its huge mass, that's only a very small speed."],
            wrong: [["It has far more, because it's billions of times heavier", "It's far heavier, but it's also far slower. The bumps share out the energy equally, whatever the size.", "one-of-two"], ["It has less and less, because the water keeps slowing it down", "The water does slow it down. But the same molecules also kick it, and on average they give back what they take. It goes on trembling for years.", "bounces-die"]],
            solution: ["It gets hit by molecules from all sides, and never quite evenly.", "It behaves like one enormous, slow molecule, and it shares energy with the others.", "So on average it has the same (3/2) k T for its traveling as each of them."],
            sense: "It moves back and forth at only some millimeters a second, and it turns around so often that all you see is a trembling.",
            because: "If it had less than its share, the bumps would speed it up. If it had more, it would lose energy by running into the molecules.",
          };
        },
      ],
      3: [
        (r) => {
          const lamp = r.pick(["the tube of a glowing sign", "a fluorescent lamp", "a gas laser"]), T = r.pick(["11,000", "15,000", "20,000"]);
          return {
            question: `In ${lamp}, the free electrons have a temperature of ${T} K, while the atoms around them are hardly warmer than the room. How can that last, when the two kinds keep bumping into each other?`,
            right: ["The electric field drives the electrons, and each collision costs them very little", "The atom is thousands of times heavier, or more, so an electron bounces off it nearly as fast as it came. Each collision closes only a tiny part of the gap."],
            wrong: [["The atoms lose their motion in all those collisions, so they never get a chance to warm up", "Atoms don't get tired. In a collision with a hot electron, an atom even gains a little. It stays cool because the gain is tiny and gets passed on to the glass.", "bounces-die"], ["Electrons are fast because they are light, and their energy is the same as that of the atoms", "Being light would make them fast even at equal energy. But here their energy really is much larger, and that's what the higher temperature tells you.", "same-speed"]],
            solution: ["Think of a table tennis ball that hits a bowling ball. It bounces off nearly as fast as it came.", "In the same way, an electron gives an atom only a few parts in ten thousand of its energy in a collision, or less.", "The electric field keeps making up for that loss, so the electrons stay hot and the atoms stay cool."],
            sense: "That's why you can touch a tube like this, even though the electrons inside are hotter than the surface of the Sun.",
            because: "Switch off the field, and after many collisions the electrons are as cool as the atoms. So the rule of equal energies holds for them too, and only the field keeps them apart.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), [a, b] = r.pick([["helium", "neon"], ["argon", "hydrogen"], ["oxygen", "nitrogen"]] as const);
          return {
            question: `${who} is following the proof that ${a} and ${b} share their energy equally. It sets the average of w · V to zero, where w is the velocity of one molecule as seen from the other, and V is the velocity of their center of mass. Why is that allowed after many collisions?`,
            right: ["Because in the end w can point any way, no matter what V is", "Each collision turns w in a new direction that has nothing to do with V. So w points along V as often as against it, and the products average out to zero."],
            wrong: [["Because w itself becomes zero after many collisions", "The molecules never come to rest next to each other. They fly apart as fast as they came, just in a new direction.", "bounces-die"], ["Because V itself becomes zero after many collisions", "The center of mass of each pair keeps its velocity in the collision, so nothing brings it to rest.", "bounces-die"]],
            solution: ["In a collision V stays the same, because nothing outside is pushing.", "The size of w stays the same too. Only its direction changes, and it can come out any way.", "After many collisions w points along V as often as against it. So the dot product is positive as often as negative, and its average is zero."],
            sense: "A product can average to zero even when neither number is ever zero. Toss two coins, count heads as +1 and tails as −1, and multiply.",
            because: "Suppose w pointed along V a little more often. The next collisions would scatter the directions again, so a preference like that couldn't last.",
          };
        },
        (r) => {
          const [mono, poly, r2] = r.pick([["helium", "carbon dioxide", 3], ["neon", "methane", 5], ["argon", "ammonia", 4]] as const), T = r.pick([300, 400, 500]);
          return {
            question: `Two equal bottles, one of ${mono} and one of ${poly}, hold the same number of ${mono === "helium" || mono === "neon" || mono === "argon" ? "atoms or molecules" : "molecules"}, both at ${T} K. What can you say about the energy of motion in them?`,
            right: [`${capital(poly)} has more in all, but no more for traveling`, `Each one travels with (3/2) k T. But the ${r2} atoms in a molecule of ${poly} also spin around each other and, when it's hot, vibrate. That's extra energy.`],
            wrong: [["It's the same in both, because the temperature is the same", "The temperature only tells you about each independent way of moving, and the larger molecule has more of those.", "whole-or-inside"], [`${capital(mono)} has more, because its atoms are free to fly`, "All molecules are free to fly, and they all have the same energy for it. The larger ones have something extra.", "turned-over"]],
            solution: ["Every molecule has (3/2) k T for traveling as a whole, no matter what it's made of.", `${capital(an(mono))} atom can't do anything else.`, `A molecule of ${poly} also spins, and it vibrates when it's hot enough. Each of those ways takes a share, so it takes more heat to reach the same temperature.`],
            sense: `The pressure is the same in both bottles, because only the traveling pushes on the walls.`,
            because: `Put each bottle in a bowl of ice water, and the one with ${poly} melts more ice, even though both started equally warm.`,
          };
        },
        (r) => {
          const [a, b] = r.pick([["helium", "argon"], ["hydrogen", "oxygen"], ["neon", "xenon"]] as const), side = r.pick(["left", "right"]);
          return {
            question: `A piston separates ${a} from ${b}, so no molecule of one gas ever touches one of the other. Still, both end up with the same energy per molecule. What does the piston have to do with that?`,
            right: ["It trembles from the hits of both gases and passes energy on", `It shares energy with each of them, like one enormous slow molecule. The gas on the ${side} ends up level with the piston, and so does the other one, so they're level with each other.`],
            wrong: [["Nothing. It only keeps the pressures equal, and equal pressure means equal energy", "The pressure also depends on how many molecules there are. With equal pressures, one side can still have fewer molecules with more energy each.", "one-of-two"], ["It rubs against the pipe and warms both gases equally", "Then both would get warmer and warmer. This works without any friction.", "only-rubbing"]],
            solution: ["If you look closely, the piston is never at rest, because it gets kicked unevenly from both sides.", "It trades energy with each gas in the collisions, just as a molecule would.", "In the end it has the same average energy as the molecules on either side, so those must be equal too."],
            sense: "Every wall between a warm room and a cold one does this, atom by atom. We call it heat flowing through.",
            because: "Imagine three people in a row, where neighbors share money until they have the same. The first and the last end up equal, even though they never meet.",
          };
        },
        (r) => {
          const [gas, l, h] = r.pick([["uranium", "349", "352"], ["neon", "20", "22"]] as const), wall = r.pick(["a wall with very fine pores", "a very fine filter"]);
          return {
            question: `A gas ${gas === "uranium" ? "with uranium in it" : "of neon"} has two kinds of ${gas === "uranium" ? "molecules" : "atoms"}, with masses of ${l} and ${h} units. It gets pushed through ${wall}, and what comes through first has slightly more of the light kind. Why only slightly more?`,
            right: ["At the same energy, the light ones are only a little faster", `The speeds only differ by the square root of the mass ratio, and √(${h}/${l}) is ${num(Math.sqrt(Number(h) / Number(l)), 4)}. So the light ones reach the pores only a little more often.`],
            wrong: [["The light ones have a little more energy", "Their energies are equal on average. It's the speed that's a little different.", "one-of-two"], ["It's pure chance, because at one temperature both kinds are equally fast", "They aren't equally fast. The difference is small, but it always favors the light kind.", "same-speed"]],
            solution: ["Both kinds bump into each other, so they have the same temperature and the same average ½ m v².", `So v goes with 1/√m, and the ratio of the speeds is √(${h}/${l}) = ${num(Math.sqrt(Number(h) / Number(l)), 4)}.`, "Faster molecules hit the pores more often, by this small factor. To separate the two kinds well, you have to repeat the step many times."],
            sense: gas === "uranium" ? "In the factories that did this, the gas went through well over a thousand of these walls, one after the other." : "This is how the two kinds of neon were first partly separated, in 1913.",
            because: "Take what came through and push it through again, over and over. Each time the light kind gains by about the same small factor, which chance could never do.",
          };
        },
      ],
    }),
  },
  {
    id: "how-fast", name: "How fast they fly",
    spot: "You know the temperature and the kind of molecule and want the speed, or you know the speed and want the temperature.",
    teach: [
      "Once you know the temperature, you know the average energy of a molecule: ½ m v² = (3/2) k T. The number k only turns kelvins into joules, like an exchange rate between two currencies. So all that's left is to solve for v.",
      "Double both sides to get rid of the halves: m v² = 3 k T. Then divide by the mass and take the square root: v = √(3 k T/m).",
      "Here's what the formula says in words. Four times the temperature gives only twice the speed, because of the square root. Sixteen times the mass gives a quarter of the speed. So light gases are quick, and you have to cool a gas a lot to slow it down.",
      "Two numbers are worth remembering: in a room, nitrogen flies at about 500 m/s and hydrogen at about 1,900. You can get everything else from these with square roots. (This v is the root mean square speed, the square root of the average of v². The plain average is about 8 percent lower.)",
    ],
    see: {
      demo: { plot: "gasspeeds" },
      guess: "At 200 K the average speed of nitrogen is 389 m/s. Now you raise the temperature to 800 K, four times as much. Will the average speed be four times as large, and will every molecule be faster than before?",
      saw: "It's 778 m/s, only twice as much. And the hill gets wide and flat, so there are still slow molecules, but now also some at 1,500 m/s and more. The temperature only tells you about the average, never about a single molecule.",
    },
    plan: [
      "Temperature in kelvins: Celsius plus 273.",
      "Mass of one molecule, in kilograms.",
      "Work out v² = 3 k T/m first.",
      "Then take the square root. If the question only wants a factor, take the square root of the factor.",
      "Compare with 500 m/s, which is air at room temperature.",
    ],
    say: {
      ask: "If you heat a gas from 300 K to 600 K, do its molecules get twice as fast?",
      points: ["Twice the temperature is twice the average energy", "The energy goes with the square of the speed", "So the speed grows only by the square root of 2", "That is about 1.4 times"],
      model: "No. Twice the absolute temperature means twice the average energy of motion. But the energy is ½ m v², and the speed is squared in there. So for twice the energy, the speed only has to grow by the square root of 2, about 1.4 times. To get twice the speed I'd need four times the temperature, 1,200 K.",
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
            right: { value: next, why: `The temperature changes by a factor of ${cold ? `1/${num(k * k)}` : num(k * k)}, and the speed by the square root of that, ${cold ? `1/${k}` : k}. That gives ${num(next)} m/s.` },
            wrong: [
              { value: cold ? v / k ** 2 : v * k ** 2, why: "You let the speed change as much as the temperature. But the temperature goes with the energy, and the speed is squared in there.", mistake: "square-or-root", work: [`${num(v)} ${cold ? "/" : "×"} ${num(k * k)} = ${num(cold ? v / k ** 2 : v * k ** 2)} m/s`] },
              { value: cold ? v * k : v / k, why: `That's the wrong way around. ${cold ? "Colder" : "Hotter"} means ${cold ? "slower" : "faster"}.`, mistake: "turned-over", work: [`${num(v)} ${cold ? "×" : "/"} ${k} = ${num(cold ? v * k : v / k)} m/s`] },
              { value: k, why: `${k} is the factor for the speed. Now apply it to ${num(v)} m/s.`, mistake: "stopped-early", work: [`√${num(k * k)} = ${k}`] },
            ],
            typed: { unit: "m/s", hint: "By what factor does the temperature change? The speed changes by the square root of that." },
            solution: ["The average energy ½ m v² goes with the absolute temperature.", `${num(T2)} / ${T} = ${cold ? `1/${num(k * k)}` : num(k * k)}, so v² changes by this factor, and v changes by its square root, ${cold ? `1/${k}` : k}.`, `${num(v)} ${cold ? "/" : "×"} ${k} = ${num(next)} m/s.`],
            sense: "Because of the square root, even a big change in temperature changes the speeds by a much smaller factor.",
            proof: () => fromMole(m, T2),
          };
        }
        const [light, heavy, q] = r.pick([["hydrogen", "oxygen", 16], ["hydrogen", "helium", 2], ["helium", "methane", 4], ["hydrogen", "methane", 8], ["helium", "sulfur dioxide", 16], ["hydrogen", "sulfur dioxide", 32], ["neon", "krypton", 4.2], ["helium", "argon", 10], ["hydrogen", "neon", 10], ["methane", "sulfur dioxide", 4]] as const), T = r.pick([250, 300, 350, 400]), mass = light === "hydrogen" ? 0.335 : light === "helium" ? 0.665 : light === "neon" ? 3.35 : 2.66, base = round(typical(mass, T)), down = r.chance(0.6), given = down ? base : round(base / Math.sqrt(q)), next = down ? given / Math.sqrt(q) : given * Math.sqrt(q);
        return {
          question: `${capital(light)} and ${heavy} are mixed at ${T} K. ${onePiece(heavy)} of ${heavy} has ${q} times the mass of ${onePiece(light).toLowerCase()} of ${light}. The ${down ? light : heavy} flies at about ${num(given)} m/s. How fast is the ${down ? heavy : light}, in m/s?`,
          right: { value: next, why: `The same temperature means the same ½ m v². With ${q} times the mass, v² is ${q} times smaller, and v is √${q} = ${four(Math.sqrt(q))} times smaller. That gives ${num(round(next))} m/s.` },
          wrong: [
            { value: given, why: "The same temperature means the same energy, not the same speed, because the masses are different.", mistake: "same-speed", work: [`Both ${num(given)} m/s`] },
            { value: down ? given / q : given * q, why: "You applied the mass factor directly to the speed. In ½ m v² the speed is squared, so take the square root.", mistake: "square-or-root", work: [`${num(given)} ${down ? "/" : "×"} ${q} = ${num(round(down ? given / q : given * q))} m/s`] },
            { value: down ? given * Math.sqrt(q) : given / Math.sqrt(q), why: "That's the wrong way around. At the same energy the light ones are faster.", mistake: "turned-over", work: [`${num(given)} ${down ? "×" : "/"} ${four(Math.sqrt(q))} = ${num(round(down ? given * Math.sqrt(q) : given / Math.sqrt(q)))} m/s`] },
          ],
          typed: { unit: "m/s", hint: "What's equal for the two, and what does that tell you about v²?" },
          solution: ["In a mixture the temperature is the same, so the average ½ m v² is the same.", `${capital(heavy)} has ${q} times the mass, so its v² is ${q} times smaller and its v is √${q} = ${four(Math.sqrt(q))} times smaller.`, `${num(given)} ${down ? "/" : "×"} ${four(Math.sqrt(q))} = ${num(round(next))} m/s.`],
          sense: `The lighter gas has to be faster, and ${capital(light)} is.`.replace(capital(light), light),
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
            { value: 3 * T2, why: "You left out the 3. The energy has three parts, one for each direction, and each is ½ k T.", mistake: "one-direction", work: [`${four(both)} / (1.38 × 10⁻²³) = ${num(round(3 * T2))}`] },
            { value: T2 / 2, why: "You used ½ m v² = 3 k T. It's (3/2) k T, so the halves cancel.", mistake: "one-of-two", work: [`½ × ${four(both)} / (4.14 × 10⁻²³) = ${num(round(T2 / 2))}`] },
            ...(Math.abs(T2 - 273) > 15 ? [{ value: T2 - 273, why: "That's in Celsius degrees. The question asks for kelvins, and that's what the formula gives you directly.", mistake: "celsius" as const, work: [`${four(T2)} − 273 = ${num(Math.round((T2 - 273) * 10) / 10)}`] }] : []),
          ],
          typed: { unit: "K", hint: "½ m v² = (3/2) k T. Solve it for T." },
          solution: ["The average energy of traveling is ½ m v² = (3/2) k T, so m v² = 3 k T.", `m v² = ${m} × 10⁻²⁶ × ${num(given)}² = ${four(both)} J.`, `Divide by 3 k = 4.14 × 10⁻²³: T = ${num(round(T2))} K.`],
          sense: `That's about ${num(round(T2 - 273, 2))} °C.`,
          proof: () => solve((x) => fromMole(m, x) - given, 20, 4000),
        };
        return {
          question: `${onePiece(gas)} of ${gas} has a mass of ${m} × 10⁻²⁶ kg. The gas is at ${num(start)} °C. What is its typical speed √(3 k T/m), in m/s? (k is 1.38 × 10⁻²³ joules per kelvin.)`,
          right: { value: v, why: `T = ${T} K, so 3 k T = ${four(top)} J. Divided by the mass that's ${num(round(v * v))}, and the square root is ${num(round(v))} m/s.` },
          wrong: [
            ...(start > 0 ? [{ value: typical(m, start), why: `You put ${start} degrees Celsius into the formula, but it counts from absolute zero: ${start} + 273 = ${T} K.`, mistake: "celsius" as const, work: [`√(3 × 1.38 × 10⁻²³ × ${start} / (${m} × 10⁻²⁶)) = ${num(round(typical(m, start)))} m/s`] }] : []),
            { value: v / Math.sqrt(3), why: "You left out the 3. There are three directions, and each of them has ½ k T.", mistake: "one-direction", work: [`√(1.38 × 10⁻²³ × ${T} / (${m} × 10⁻²⁶)) = ${num(round(v / Math.sqrt(3)))} m/s`] },
            { value: v * v, why: "That's the square of the speed, so you still have to take the square root.", mistake: "stopped-early", work: [`${four(top)} / (${m} × 10⁻²⁶) = ${num(round(v * v))}`] },
          ],
          typed: { unit: "m/s", hint: "First get the temperature in kelvins. Then work out 3 k T, divide by m, and take the square root at the end." },
          solution: [`Count from absolute zero: ${num(start)} + 273 = ${T} K.`, `3 k T = 3 × 1.38 × 10⁻²³ × ${T} = ${four(top)} J.`, `Divide by the mass: v² = ${four(top)} / (${m} × 10⁻²⁶) = ${num(round(v * v))}.`, `The square root is ${num(round(v))} m/s.`],
          sense: `Nitrogen at room temperature has about 500 m/s. ${m < 4.6 ? "This gas is lighter" : m > 4.7 ? "This gas is heavier" : "This is the same gas"}${T > 310 ? " and hotter" : T < 285 ? " and colder" : ""}, so ${num(round(v))} is reasonable.`,
          proof: () => fromMole(m, T),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [slow, fast] = r.pick([["nitrogen", "helium"], ["oxygen", "neon"], ["argon", "neon"], ["carbon dioxide", "methane"], ["neon", "helium"], ["oxygen", "methane"], ["krypton", "argon"], ["methane", "helium"], ["nitrogen", "neon"]] as const), T = r.pick([200, 250, 300, 350]), of = (name: string) => HEAVY.find((g) => g[0] === name)![1], [ms, mf] = [of(slow), of(fast)], T2 = (T * ms) / mf, back = r.chance(0.35), T3 = (T * mf) / ms;
        const [who, other, mw, mo, value] = back ? [fast, slow, mf, ms, T3] : [slow, fast, ms, mf, T2];
        if (T < LIQUID[other] || value < LIQUID[who]) return null;
        return {
          question: `${capital(other)} ${pieces(other)} have a mass of ${mo} × 10⁻²⁶ kg, and ${who} ${pieces(who)} have ${mw} × 10⁻²⁶ kg. To what temperature, in kelvins, do you have to ${back ? "cool" : "heat"} ${who} so that its ${pieces(who)} are just as fast as those of ${other} at ${T} K?`,
          right: { value, why: `For equal speeds, T has to go with the mass: ${T} × ${mw} / ${mo} = ${num(round(value))} K.` },
          wrong: [
            { value: T, why: "At the same temperature the energies are equal, not the speeds. The one with more mass is slower.", mistake: "same-speed", work: [`${T} K for both`] },
            { value: (T * mo) / mw, why: `That's the wrong way around. ${back ? "The light gas is too fast and has to be cooled" : "The heavy gas is too slow and has to be heated"}.`, mistake: "turned-over", work: [`${T} × ${mo} / ${mw} = ${num(round((T * mo) / mw))} K`] },
            { value: T * Math.sqrt(mw / mo), why: "You took the square root, which would be right for a speed. The temperature goes with m v², and since v is the same here, it goes with m itself.", mistake: "square-or-root", work: [`${T} × √(${mw} / ${mo}) = ${num(round(T * Math.sqrt(mw / mo)))} K`] },
          ],
          typed: { unit: "K", hint: "m v² = 3 k T for both, and the speed is the same. So what does T go with?" },
          solution: ["For each gas, m v² = 3 k T.", "We want equal speeds, so v² is the same, and T has to go with the mass.", `${mw} / ${mo} = ${four(mw / mo)}, so T = ${T} × ${four(mw / mo)} = ${num(round(value))} K.`],
          sense: back ? "The light gas has to get quite cold before it's as slow as the heavy one." : "The heavy gas has to get much hotter, because each of its molecules needs more energy for the same speed.",
          proof: () => solve((x) => fromMole(mw, x) - fromMole(mo, T), 5, 5000),
        };
      }
      if (kind === 1) {
        const [start, m, T, single, unit, u, remark] = r.pick([
          ["A speck of smoke floats in air at", r.pick([1e-18, 2e-18, 5e-18, 1e-17]), 300, true, "mm/s", 1e3, "It trembles back and forth so quickly that nobody can follow this speed. All you see is a slow wandering."],
          ["A drop of fog hangs in air at", r.pick([1e-12, 2e-12, 5e-12]), 280, true, "millionths of a m/s", 1e6, "The bumps are still there, but such a large drop hardly notices them."],
          ["A cloud of rubidium atoms has been cooled by lasers to", 1.44e-25, r.pick([1e-6, 2e-6, 5e-6, 1e-5, 1e-4]), false, "cm/s", 100, "At room temperature the same atoms fly at nearly 300 m/s. A snail does about 0.1 cm/s."],
          ["Neutrons in a reactor have bounced around in water until they're as warm as it is, at", 1.67e-27, r.pick([300, 320, 350, 400, 580]), false, "m/s", 1, "They're as light as hydrogen atoms, so they're fast, a few kilometers per second."],
          ["A virus floats in warm water at", r.pick([1e-19, 5e-19, 1e-18]), 310, true, "mm/s", 1e3, "The water stops it right away and starts it moving again, billions of times a second."],
          ["The free electrons in a hot gas have a temperature of", 9.1e-31, r.pick([10000, 12000, 20000, 50000]), false, "km/s", 1e-3, "They're so light that they're by far the fastest things in a gas like this."],
        ] as const), v = Math.sqrt((3 * K * T) / m), below = num(m).includes("×") ? `(${num(m)})` : num(m);
        return {
          question: `${start} ${num(T)} K. ${single ? "The molecules around it bump it until it has its share of energy, like one enormous molecule. Its mass is" : "Each of them has a mass of"} ${num(m)} kg, and k is 1.38 × 10⁻²³ joules per kelvin. What is ${single ? "its" : "their"} typical speed √(3 k T/m), in ${unit}?`,
          right: { value: v * u, why: `3 k T = ${four(3 * K * T)} J. Divided by the mass that's ${num(round(v * v))}, and the square root is ${num(round(v))} m/s.` },
          wrong: [
            { value: (v * u) / Math.sqrt(3), why: "You left out the 3. There are three directions, each with ½ k T.", mistake: "one-direction", work: [`√(k T/m) = ${num(round(v / Math.sqrt(3)))} m/s`] },
            { value: 500 * u, why: "That's the speed of air molecules. At the same temperature the energy is equal, not the speed.", mistake: "same-speed", work: ["500 m/s, like nitrogen in a room"] },
            { value: v * v * u, why: "That's the square of the speed, so you still have to take the square root.", mistake: "stopped-early", work: [`${four(3 * K * T)} / ${below} = ${num(round(v * v))}`] },
          ],
          typed: { unit, hint: "The rule holds for everything that has shared its energy, large or small: ½ m v² = (3/2) k T." },
          solution: ["All we need is a temperature and a mass. The rule works for atoms, for specks of dust and for single electrons.", `3 k T = 3 × 1.38 × 10⁻²³ × ${num(T)} = ${four(3 * K * T)} J.`, `v² = ${four(3 * K * T)} / ${below} = ${num(round(v * v))}, and v = ${num(round(v))} m/s.`, ...(u === 1 ? [] : [`That's ${num(round(v * u))} ${unit}.`])],
          sense: remark,
          // Another way: give the mass a push of energy (1/2) k T along each of the three directions, one after the other.
          proof: () => { const one = solve((x) => 0.5 * m * x * x - 0.5 * K * T, 0, 1e8); return Math.hypot(Math.hypot(one, one), one) * u; },
        };
      }
      const [gas, m] = r.pick([["hydrogen", 0.335], ["helium", 0.665], ["neon", 3.35], ["nitrogen", 4.65], ["oxygen", 5.31]] as const), [body, escape] = r.pick([["the Moon", 2380], ["Mars", 5030], ["the Earth", 11200], ["a small moon", 1500], ["Mercury", 4250]] as const), T = (m * 1e-26 * (escape / 6) ** 2) / (3 * K);
      if (T < 15 || T > 4000) return null;
      return {
        question: `A planet or moon only keeps a gas for billions of years if the typical speed of its molecules is less than about a sixth of the escape speed. For ${body} the escape speed is ${num(escape)} m/s. Up to what temperature, in kelvins, can it keep ${gas}? (${onePiece(gas)} has a mass of ${m} × 10⁻²⁶ kg, and k = 1.38 × 10⁻²³ joules per kelvin.)`,
        right: { value: T, why: `The typical speed can be at most ${num(escape)} / 6 = ${num(round(escape / 6))} m/s. Then T = m v²/(3 k) = ${num(round(T))} K.` },
        wrong: [
          { value: T * 36, why: "You let the typical molecule fly at the full escape speed. Long before that, the fastest ones are gone, and then the next fastest, until nothing is left.", mistake: "stopped-early", work: [`${m} × 10⁻²⁶ × ${num(escape)}² / (4.14 × 10⁻²³) = ${num(round(T * 36))} K`] },
          { value: T * 6, why: "A sixth of the speed means a thirty-sixth of the temperature. You divided by 6 only once.", mistake: "square-or-root", work: [`${four(T * 36)} / 6 = ${num(round(T * 6))} K`] },
          { value: T * 3, why: "You left out the 3 in m v² = 3 k T.", mistake: "one-direction", work: [`m v²/k = ${num(round(T * 3))} K`] },
        ],
        typed: { unit: "K", hint: "First find the largest typical speed allowed. Then use ½ m v² = (3/2) k T." },
        solution: [`The typical speed can be at most ${num(escape)} / 6 = ${four(escape / 6)} m/s.`, `m v² = ${m} × 10⁻²⁶ × ${four(escape / 6)}² = ${four(m * 1e-26 * (escape / 6) ** 2)} J.`, `That's 3 k T, so T = ${four(m * 1e-26 * (escape / 6) ** 2)} / (4.14 × 10⁻²³) = ${num(round(T))} K.`],
        sense: "High in an atmosphere it's often much hotter than on the ground. Far above the Earth it's about 1,000 K, and that's where the escaping happens.",
        proof: () => solve((x) => fromMole(m, x) * 6 - escape, 5, 20000),
      };
    },
  },
  {
    id: "gas-law", name: "The gas law",
    spot: "You're given the pressure, volume, temperature and amount of a gas, some of them change, and you want one of them. It might be a tire, a can, a balloon or a bottle.",
    teach: [
      "Picture a room full of children running around and bumping into the walls. The walls get bumped more when there are more children, when the room is smaller, and when the children are livelier. That's the whole gas law: P = N k T/V. N is how many there are, V is the space, and T tells you how lively they are.",
      "Most questions compare before and after, and then you don't need k at all. Write down what changes and by what factor. Twice the molecules means times 2, twice the space means divided by 2, and going from 300 K to 330 K means times 1.1. Multiply the factors, and you're done.",
      "There are two traps. You have to count the temperature from absolute zero, because that's where the bouncing ends. And you need the whole pressure, while a gauge only shows how much more there is inside than outside, so add 1 atmosphere.",
      "It doesn't matter what kind of gas it is. In a mixture, each gas presses as if it were alone, and the pressures add up.",
    ],
    see: {
      demo: { widget: "atoms" },
      guess: "Set the temperature to 20 °C and let the hits settle. Then go to 40 °C, twice as many degrees. How much will change? After that, look for a temperature with about half as many hits as at 20 °C.",
      saw: "Going from 20 to 40 °C hardly does anything, only about 3 percent more hits, because in kelvins it's a step from 293 to 313. To get half as many hits you have to go down to about −200 °C, which is 73 K, a quarter of 293. The atoms don't care where water freezes.",
    },
    plan: [
      "Turn every temperature into kelvins: Celsius plus 273.",
      "Turn every gauge pressure into the whole pressure: plus 1 atmosphere.",
      "List what changes and what stays the same among N, V and T.",
      "Multiply the old value by one factor for each change, and ask each time whether it gives more or less.",
      "If the question asks for a gauge reading, take 1 atmosphere off at the end.",
    ],
    say: {
      ask: "The weather report says it'll be 20 °C here today and 40 °C in the desert. Is the pressure in a closed bottle there twice as high?",
      points: ["The pressure goes with the temperature counted from absolute zero", "20 °C is 293 K, and 40 °C is 313 K", "That's only about 7 percent more", "So the pressure is also about 7 percent higher"],
      model: "No. The molecules don't stop moving at 0 °C, that's only where water freezes. Their motion ends at −273 °C, so I have to count from there. That makes it 293 K here and 313 K in the desert, only about 7 percent more. The pressure in the closed bottle goes with that, so it's 7 percent higher, not twice as high.",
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
              { value: (P0 * T1) / T2, why: `That's the wrong way around. ${T2 > T1 ? "Hotter gas presses harder" : "Colder gas presses less"}.`, mistake: "turned-over", work: [`${P0} × ${T1} / ${T2} = ${num((P0 * T1) / T2)}`] },
              { value: P0 * (T2 / T1) ** 2, why: "You squared the factor. It's the speed that gets squared, and the temperature already stands for v².", mistake: "square-or-root", work: [`${P0} × (${T2} / ${T1})² = ${num(P0 * (T2 / T1) ** 2)}`] },
              { value: (P0 * (T2 - 273)) / (T1 - 273), why: "You turned the kelvins into Celsius degrees first. The law counts from absolute zero, so the kelvins were right.", mistake: "celsius", work: [`${T1} K = ${num(T1 - 273)} °C, ${T2} K = ${num(T2 - 273)} °C`, `${P0} × ${num(T2 - 273)} / ${num(T1 - 273) } = ${num((P0 * (T2 - 273)) / (T1 - 273))}`] },
            ].filter((w) => w.value > 0),
            typed: { unit: "atmospheres", hint: "The number of molecules and the space don't change. So what does the pressure go with?" },
            solution: ["The container is closed and keeps its size, so in P = N k T/V only T changes.", `T changes by a factor of ${T2} / ${T1} = ${num(T2 / T1)}.`, `P = ${P0} × ${num(T2 / T1)} = ${many(P, "atmosphere")}.`],
            sense: T2 > T1 ? "This is why you should never throw a closed can into a fire." : "As the gas cools, the molecules hit more gently and less often.",
            proof: () => (P0 * count(1, 10, T2)) / count(1, 10, T1),
          };
        }
        if (kind === 1) {
          const [thing, V1] = r.pick([["A cylinder with a piston", r.pick([2, 3, 4, 6, 12])], ["A syringe with its opening blocked", r.pick([0.02, 0.05, 0.06])], ["A bellows with its opening blocked", r.pick([3, 6, 9])]] as const), k = r.pick([2, 3, 4, 5, 1.5]), smaller = r.chance(0.6), V2 = smaller ? V1 / k : V1 * k, P0 = r.pick([1, 1.5, 2, 3]), P = smaller ? P0 * k : P0 / k;
          return {
            question: `${thing} holds ${V1} liters of air at ${P0} ${P0 === 1 ? "atmosphere" : "atmospheres"}. The space is slowly changed to ${many(V2, "liter")}, and the air stays at room temperature. What is the pressure then, in atmospheres?`,
            right: { value: P, why: `N and T stay the same, so P V stays the same: ${P0} × ${V1} / ${num(V2)} = ${num(P)}.` },
            wrong: [
              { value: smaller ? P0 / k : P0 * k, why: `That's the wrong way around. In ${smaller ? "less" : "more"} space, each piece of wall gets hit ${smaller ? "more" : "less"} often.`, mistake: "turned-over", work: [`${P0} × ${num(V2)} / ${V1} = ${num(smaller ? P0 / k : P0 * k)}`] },
              { value: P0 * (smaller ? k ** 1.4 : k ** -1.4), why: "You used γ, which is for a quick change, when heat has no time to flow. This one is slow, so the temperature stays the same.", mistake: "rule-everywhere", work: [`${P0} ${smaller ? "×" : "/"} ${k} to the power 1.4 = ${num(P0 * (smaller ? k ** 1.4 : k ** -1.4))}`] },
              { value: P0, why: "The number of molecules is the same, but now they're more or less crowded than before. What counts is how many there are in each liter.", mistake: "crowded-is-more", work: ["Same air, same pressure"] },
            ],
            typed: { unit: "atmospheres", hint: "The amount of air and the temperature stay the same, so P × V does too." },
            solution: ["No air gets out and the temperature stays the same, so P V = N k T doesn't change.", `Before, it was ${P0} × ${V1} = ${num(P0 * V1)}. After, P × ${num(V2)} has to be the same.`, `P = ${num(P0 * V1)} / ${num(V2)} = ${many(P, "atmosphere")}.`],
            sense: `${smaller ? "Less space means more hits on each piece of wall" : "More space means fewer hits on each piece of wall"}.`,
            proof: () => (P0 * count(1, V2, 293)) / count(1, V1, 293),
          };
        }
        const [thing, V1s] = r.pick([["A balloon", [2, 3, 4, 5]], ["The gas in a cylinder with a loose piston", [1, 2, 6, 10]], ["The air in a soft plastic bag", [0.5, 1, 2]], ["A party balloon filled with helium", [6, 8, 12]]] as const), V1 = r.pick(V1s), T1 = r.pick([280, 290, 300, 320, 250]), T2 = r.pick(thing.startsWith("The gas in a cylinder") ? [200, 210, 240, 270, 300, 330, 350, 360, 400, 450] : [200, 210, 220, 240, 250, 270, 330, 340, 350]), V = (V1 * T2) / T1;
        if (Math.abs(T2 / T1 - 1) < 0.08) return null;
        return {
          question: `${thing} takes up ${V1} ${V1 === 1 ? "liter" : "liters"} at ${T1} K. It is ${T2 > T1 ? "warmed" : "cooled"} to ${T2} K, while the pressure stays equal to that of the air outside. How many liters does it take up now?`,
          right: { value: V, why: `N and P stay the same, so V goes with T: ${V1} × ${T2} / ${T1} = ${num(V)} liters.` },
          wrong: [
            { value: (V1 * T1) / T2, why: `That's the wrong way around. ${T2 > T1 ? "Warmer gas needs more space" : "Colder gas needs less space"} at the same pressure.`, mistake: "turned-over", work: [`${V1} × ${T1} / ${T2} = ${num((V1 * T1) / T2)}`] },
            { value: V1, why: "The number of molecules is the same, but their speed isn't. To keep the same pressure at a new speed, they have to be more or less crowded than before.", mistake: "one-of-two", work: ["Same gas, same volume"] },
            { value: V1 * (T2 / T1) ** 2, why: "You squared the factor, but the temperature already stands for the square of the speed.", mistake: "square-or-root", work: [`${V1} × (${T2} / ${T1})² = ${num(V1 * (T2 / T1) ** 2)}`] },
          ],
          typed: { unit: "liters", hint: "In P V = N k T, which two stay the same? And what do the other two do?" },
          solution: ["The wall is soft or free to move, so the pressure stays equal to the one outside. N stays the same too.", "So in P V = N k T, the volume goes with the absolute temperature.", `V = ${V1} × ${T2} / ${T1} = ${num(V)} liters.`],
          sense: "You can try it. Put a balloon in the freezer and watch it get smaller, then warm it up again.",
          proof: () => { const n = 1, before = count(n, V1, T1); return solve((x) => before - count(n, x, T2), 0.01, 500); },
        };
      }
      if (level === 2) {
        const kind = r.int(0, 1);
        if (kind === 0) {
          const [thing, gauge] = r.pick([["A car tire", r.pick([2, 2.2, 2.4, 2.5])], ["A bicycle tire", r.pick([3, 4, 5, 6])], ["The tire of a truck", r.pick([7, 8])], ["A football", r.pick([0.6, 0.8, 0.9])], ["The tire of an airplane", r.pick([12, 14])]] as const), a = r.pick([-10, 0, 5, 7, 10, 15, 20]), b = r.pick([27, 35, 40, 47, 50, 60]), cool = r.chance(0.3), [t1, t2] = cool ? [b, a] : [a, b], T1 = t1 + 273, T2 = t2 + 273, P = ((gauge + 1) * T2) / T1 - 1;
          if (Math.abs(P - gauge) < 0.035 * gauge || Math.abs(t1) < 1) return null;
          return {
            question: `${thing} is at ${num(t1)} °C, and its gauge says ${gauge} atmospheres. No air gets in or out, and its size hardly changes. What does the gauge say at ${num(t2)} °C, in atmospheres?`,
            right: { value: P, why: `The whole pressure is ${gauge} + 1 = ${num(gauge + 1)}. Going from ${T1} K to ${T2} K makes it ${num(round(P + 1))}. The gauge shows 1 less: ${num(round(P))}.` },
            wrong: [
              { value: (gauge * T2) / T1, why: "You put the gauge number into the law. The molecules inside make the whole pressure, which is 1 atmosphere more than the gauge says.", mistake: "gauge-only", work: [`${gauge} × ${T2} / ${T1} = ${num((gauge * T2) / T1)}`] },
              { value: P + 1, why: "That's the whole pressure. The gauge only shows how much of it is above the air outside, so it says 1 less.", mistake: "stopped-early", work: [`${num(gauge + 1)} × ${T2} / ${T1} = ${num(P + 1)}`] },
              { value: ((gauge + 1) * t2) / t1 - 1, why: "You used Celsius degrees, but the law counts from absolute zero, so add 273 to both.", mistake: "celsius", work: [`${num(gauge + 1)} × ${num(t2)} / ${t1 < 0 ? `(${num(t1)})` : t1} − 1 = ${num(((gauge + 1) * t2) / t1 - 1)}`] },
              { value: ((gauge + 1) * T1) / T2 - 1, why: `That's the wrong way around. ${cool ? "Colder means less pressure" : "Warmer means more pressure"}.`, mistake: "turned-over", work: [`${num(gauge + 1)} × ${T1} / ${T2} − 1 = ${num(((gauge + 1) * T1) / T2 - 1)}`] },
            ].filter((w) => w.value > 0),
            typed: { unit: "atmospheres", hint: "There are two things to fix first: the zero of the temperature and the zero of the gauge." },
            solution: [`Count the temperatures from absolute zero: ${T1} K and ${T2} K.`, `Get the whole pressure: ${gauge} + 1 = ${many(gauge + 1, "atmosphere")}.`, `N and V stay the same, so P goes with T: ${num(gauge + 1)} × ${T2} / ${T1} = ${num(round(P + 1))}.`, `The gauge shows 1 atmosphere less: ${num(round(P))}.`],
            sense: `That's ${cool ? "a loss" : "a gain"} of ${many(round(Math.abs(P - gauge), 2), "atmosphere")}. ${cool ? "On the first cold night of fall, many cars warn that a tire is low." : "This is why you should check tires before the trip, while they're cold."}`,
            proof: () => { const n = (gauge + 1) / count(1, 30, T1); return count(n, 30, T2) - 1; },
          };
        }
        const [thing, V, P, t] = r.pick([["The lungs of a diver", r.pick([4, 5, 6]), r.pick([1, 2, 3]), 37], ["An open, empty bottle", r.pick([0.5, 0.75, 1, 1.5]), 1, r.pick([0, 10, 20, 27])], ["A steel bottle for diving", r.pick([10, 12, 15]), r.pick([150, 200]), r.pick([10, 20, 27])], ["The cabin of a small car", r.pick([2000, 2500, 3000]), 1, r.pick([0, 20, 30])], ["A hot oven", r.pick([50, 60, 70]), 1, r.pick([180, 200, 227, 250])], ["A light bulb", r.pick([0.1, 0.15]), 0.8, r.pick([20, 27])]] as const), T = t + 273, Pa = round(P * 101.325), pv = round(Pa * V, 4), rt = round(R * T, 4), n = pv / rt;
        return {
          question: `${thing} ${thing === "The lungs of a diver" ? "hold" : "holds"} ${many(V, "liter")} of gas at ${num(t)} °C and a whole pressure of ${P} ${P === 1 ? "atmosphere" : "atmospheres"}, which is ${num(Pa)} thousand pascals. How many moles is that? (R = 8.31 joules per kelvin for a mole. A liter is a thousandth of a cubic meter.)`,
          right: { value: n, why: `ν = P V/(R T) = ${four(pv)} / (8.31 × ${T}) = ${num(round(n))} moles.` },
          wrong: [
            ...(t > 5 ? [{ value: pv / (R * t), why: `You put ${t} degrees Celsius into the law, but it counts from absolute zero: ${T} K.`, mistake: "celsius" as const, work: [`${four(pv)} / (8.31 × ${t}) = ${num(round(pv / (R * t)))}`] }] : []),
            { value: rt / pv, why: "The fraction is upside down. More space and more pressure have to mean more gas.", mistake: "turned-over", work: [`8.31 × ${T} / ${four(pv)} = ${num(round(rt / pv))}`] },
            { value: (2 * n) / 3, why: "You divided by (3/2) R T, which is the energy of motion of a mole. P V is only R T per mole, two thirds of that.", mistake: "whole-or-inside", work: [`${four(pv)} / (1.5 × 8.31 × ${T}) = ${num(round((2 * n) / 3))}`] },
          ],
          typed: { unit: "moles", hint: "P V = ν R T. Thousand pascals times liters gives joules." },
          solution: [`Absolute temperature: ${num(t)} + 273 = ${T} K.`, `P V = ${num(Pa)} thousand pascals × ${many(V, "liter")} = ${four(pv)} joules.`, `For one mole, P V would be R T = 8.31 × ${T} = ${four(rt)} joules.`, `So there are ${four(pv)} / ${four(rt)} = ${num(round(n))} moles.`],
          sense: `At 0 °C and 1 atmosphere, a mole fills 22.4 liters. By that rule of thumb it would be about ${num(round((V * P) / 22.4, 2))} moles, ${t > 5 ? "more than there really are, because this gas is warmer" : "and that's what we get here"}.`,
          proof: () => solve((x) => count(x, V, T) - P, 0, 1e4),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [Va, Vb, Pa, Pb] = [r.pick([2, 3, 4, 5, 6, 10, 12]), r.pick([1, 2, 3, 5, 8, 10]), r.pick([2, 3, 4, 5, 6, 8]), r.pick([0, 1, 1, 1.5, 2])], P = (Pa * Va + Pb * Vb) / (Va + Vb);
        if (Va === Vb || Pa === Pb) return null;
        const [ga, gb] = r.pick([["helium", "argon"], ["nitrogen", "oxygen"], ["neon", "helium"], ["air", "carbon dioxide"]] as const);
        return {
          question: `A ${Va}-liter bottle holds ${ga} at ${Pa} atmospheres. A second bottle, with ${Vb} ${Vb === 1 ? "liter" : "liters"}, ${Pb === 0 ? "is completely empty" : `holds ${gb} at ${Pb} ${Pb === 1 ? "atmosphere" : "atmospheres"}`}. You open a valve between them. The temperature is the same at the start and in the end. What is the final pressure, in atmospheres?`,
          right: { value: P, why: `The amounts go with P V: ${num(Pa * Va)} ${Pb === 0 ? "and nothing" : `and ${num(Pb * Vb)}`}. Together that's ${num(Pa * Va + Pb * Vb)} in ${Va + Vb} liters, or ${many(P, "atmosphere")}.` },
          wrong: [
            { value: (Pa + Pb) / 2, why: "You took the average of the two pressures. That's only right for two equal bottles, because a larger one counts for more.", mistake: "one-of-two", work: [`(${Pa} + ${Pb}) / 2 = ${num((Pa + Pb) / 2)}`] },
            { value: Pa + Pb, why: "The pressures of two gases add up when both are in the same space. But here each one first spreads into both bottles, which makes it thinner.", mistake: "crowded-is-more", work: [`${Pa} + ${Pb} = ${num(Pa + Pb)}`] },
            { value: (Pa * Va + Pb * Vb) / Va, why: `You left out the space in the second bottle. The gas now has ${Va + Vb} liters.`, mistake: "one-of-two", work: [`${num(Pa * Va + Pb * Vb)} / ${Va} = ${num((Pa * Va + Pb * Vb) / Va)}`] },
          ],
          typed: { unit: "atmospheres", hint: "At the same temperature, the amount of gas goes with P × V. Add up the amounts, then spread them over the whole space." },
          solution: ["At the same temperature, the number of molecules goes with P V, for every kind of gas.", `First bottle: ${Pa} × ${Va} = ${num(Pa * Va)}. Second bottle: ${Pb === 0 ? "0" : `${Pb} × ${Vb} = ${num(Pb * Vb)}`}.`, `Together that's ${num(Pa * Va + Pb * Vb)}, now in ${Va} + ${Vb} = ${Va + Vb} liters.`, `P = ${num(Pa * Va + Pb * Vb)} / ${Va + Vb} = ${many(P, "atmosphere")}.`],
          sense: `It's between ${Pb} and ${Pa}, and closer to the pressure of the larger bottle.`,
          proof: () => { const a = Pa / count(1, Va, 295), b = Pb / count(1, Vb, 295); return count(a, Va + Vb, 295) + count(b, Va + Vb, 295); },
        };
      }
      if (kind === 1) {
        const [km, share, cold] = r.pick([[5, 0.53, -18], [10, 0.26, -50], [15, 0.12, -56], [20, 0.055, -56], [30, 0.012, -47]] as const), V1 = r.pick([1, 1.5, 2, 2.5, 3, 4, 5]), t1 = r.pick([10, 15, 20, 25, 27]), T1 = t1 + 273, T2 = cold + 273, V = (V1 * T2) / (share * T1);
        return {
          question: `A soft weather balloon takes up ${many(V1, "cubic meter")} of helium on the ground, at ${t1} °C and 1 atmosphere. At a height of ${km} km the air is down to ${share} atmospheres and ${num(cold)} °C. The balloon always has the same pressure and temperature as the air around it. How many cubic meters does it take up there?`,
          right: { value: V, why: `The lower pressure makes it grow by a factor of 1 / ${share} = ${four(1 / share)}, and the cold shrinks it by a factor of ${T2} / ${T1} = ${four(T2 / T1)}. Together that gives ${num(round(V))} cubic meters.` },
          wrong: [
            { value: V1 / share, why: "You only followed the pressure. It's also much colder up there, and that makes the gas shrink.", mistake: "one-of-two", work: [`${num(V1)} / ${share} = ${num(round(V1 / share))} cubic meters`] },
            { value: (V1 * T1) / (share * T2), why: "The temperature went in upside down. Colder gas takes up less space.", mistake: "turned-over", work: [`${num(V1)} / ${share} × ${T1} / ${T2} = ${num(round((V1 * T1) / (share * T2)))}`] },
            { value: (V1 * share * T2) / T1, why: "The pressure went in upside down. Less pressure from outside lets the balloon grow.", mistake: "turned-over", work: [`${num(V1)} × ${share} × ${T2} / ${T1} = ${num(round((V1 * share * T2) / T1))}`] },
          ],
          typed: { unit: "cubic meters", hint: "Two things change, P and T. Find a factor for each, and ask each time whether it makes the balloon larger or smaller." },
          solution: [`Absolute temperatures: ${T1} K on the ground, ${T2} K up there.`, "N stays the same, so V goes with T/P.", `Pressure: it goes from 1 to ${share}, so the volume grows by a factor of 1 / ${share} = ${four(1 / share)}.`, `Temperature: the volume shrinks by a factor of ${T2} / ${T1} = ${four(T2 / T1)}.`, `${num(V1)} × ${four(1 / share)} × ${four(T2 / T1)} = ${num(round(V))} cubic meters.`],
          sense: "That's why weather balloons are only partly filled on the ground. They need room to grow, and high up they burst in the end.",
          proof: () => { const n = 1 / count(1, V1, T1); return solve((x) => share - count(n, x, T2), 1e-3, 1e7); },
        };
      }
      const V = r.pick([5, 10, 12, 20, 40, 50]), P1 = r.pick([60, 80, 100, 150, 200]), t1 = r.pick([-10, 0, 7, 10, 20]), t2 = r.pick([27, 30, 40, 47]), used = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]), T1 = t1 + 273, T2 = t2 + 273, P = P1 * (1 - used) * (T2 / T1), gas = r.pick(["oxygen", "air", "helium", "nitrogen"]);
      return {
        question: `A steel bottle of ${V} liters is full of ${gas} at ${P1} atmospheres and ${num(t1)} °C. You let out ${num(100 * used)} percent of the gas. Then you close the bottle and leave it in the sun until it's at ${t2} °C. What is the pressure in it then, in atmospheres?`,
        right: { value: P, why: `The number of molecules is down to ${num(1 - used)} of what it was, and the temperature goes from ${T1} K to ${T2} K: ${P1} × ${num(1 - used)} × ${four(T2 / T1)} = ${num(P)}.` },
        wrong: [
          { value: P1 * (1 - used), why: "You counted the gas that's left, but forgot that it gets warmer.", mistake: "one-of-two", work: [`${P1} × ${num(1 - used)} = ${num(P1 * (1 - used))}`] },
          { value: (P1 * T2) / T1, why: "You counted the warming, but forgot that some of the gas is gone.", mistake: "one-of-two", work: [`${P1} × ${T2} / ${T1} = ${num((P1 * T2) / T1)}`] },
          { value: P1 * used * (T2 / T1), why: "You used the part that was let out. What presses on the walls is the part that's still inside.", mistake: "one-of-two", work: [`${P1} × ${num(used)} × ${four(T2 / T1)} = ${num(P1 * used * (T2 / T1))}`] },
          ...(t1 > 0 ? [{ value: (P1 * (1 - used) * t2) / t1, why: "You used Celsius degrees, but the law counts from absolute zero.", mistake: "celsius" as const, work: [`${P1} × ${num(1 - used)} × ${t2} / ${t1} = ${num((P1 * (1 - used) * t2) / t1)}`] }] : []),
        ],
        typed: { unit: "atmospheres", hint: "Two things change: how many molecules there are, and the temperature. Find a factor for each. The size of the bottle doesn't matter." },
        solution: ["The bottle keeps its size, so P goes with N T.", `N: ${num(100 * used)} percent is gone, so ${num(100 * (1 - used))} percent is left, a factor of ${num(1 - used)}.`, `T: from ${T1} K to ${T2} K, a factor of ${four(T2 / T1)}.`, `P = ${P1} × ${num(1 - used)} × ${four(T2 / T1)} = ${many(P, "atmosphere")}.`],
        sense: `You didn't need the ${V} liters. They stay the same, so they cancel.`,
        proof: () => { const n = P1 / count(1, V, T1); return count(n * (1 - used), V, T2); },
      };
    },
  },
  {
    id: "ways-of-moving", name: "An equal share for every way of moving",
    spot: "Molecules of several atoms: how much energy goes into traveling, how much into spinning and vibrating, and what that means for γ or for heating the gas.",
    teach: [
      "Imagine that energy gets handed out like pocket money, ½ k T for every independent way something can move. A single atom can move left and right, up and down, forward and back. That's three ways, so it gets (3/2) k T, and there's nothing else it can do.",
      "Two atoms joined by a spring have six ways in all, three for each atom. You can sort those another way: three for traveling as a whole, two for spinning, and one for vibrating along the spring. The traveling still gets (3/2) k T, and the rest is inside.",
      "So for r atoms, all the motion together is (3/2) r k T, traveling is (3/2) k T, and the inside is (3/2)(r − 1) k T. (A vibrating bond also stores a share in its stretch.) Only the traveling pushes on the walls, and that's why P V = N k T works for large and small molecules alike.",
      "Here's what it means for γ. If each molecule has f shares, then P V is k T while the energy is f times ½ k T, so γ − 1 = 2/f. Three shares give 5/3, and five give 7/5. And this is where Newton's laws break down, because at room temperature the vibration of air molecules takes almost no share at all. That's the first sign of quantum mechanics in a gas.",
    ],
    see: {
      demo: { plot: "frozen" },
      guess: "This is a gas with two atoms in each molecule, and the old theory gives γ = 1.29 at every temperature. What will the real curve do at 300 K, at 1,000 K and at 3,000 K? At which end will the old theory be right?",
      saw: "At 300 K γ is 1.40, and the vibration takes only 3 percent of its share. At 1,000 K it's 1.32, and the vibration takes 65 percent. By 3,000 K γ has come down to 1.29. So the old theory is only right when it's hot, and at lower temperatures the vibration refuses its share.",
    },
    plan: [
      "How many atoms does the molecule have? Call it r.",
      "Which energy does the question want: traveling, the inside, or all of it?",
      "Traveling: always (3/2) k T. All motion: (3/2) r k T. Inside: the difference.",
      "For γ, count the shares f that really take part: γ = 1 + 2/f.",
      "Ask whether the rule holds here. At room temperature small molecules spin but hardly vibrate.",
    ],
    say: {
      ask: "Why does it take more heat to warm a gas of large molecules by one degree than a gas of single atoms?",
      points: ["The temperature is about the energy of each way of moving", "A single atom has only three ways, all of them traveling", "A large molecule can also spin and vibrate", "Each of these ways takes its share of the heat"],
      model: "When I warm a gas by one degree, every way of moving that takes part has to get its bit of extra energy. A single atom can only travel, so it needs three shares. A large molecule also spins and vibrates, and those take shares too. The thermometer only feels the traveling, and that gets just part of the heat. So I need more heat for the same degree.",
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
        const what = ["of motion in all", "of spinning and vibrating", "of traveling as a whole"][ask];
        if (warm) {
          const T = r.pick([400, 500, 600, 800, 1000]), kT = K * T * 1e21;
          return {
            question: `${capital(name)}, with ${atoms} atoms in each molecule, is at ${num(T)} K. Take the rule at its word. How much energy ${what} does each molecule have on average, in units of 10⁻²¹ joules? (k is 1.38 × 10⁻²³ joules per kelvin.)`,
            right: { value: value * kT, why: `k T is ${num(kT)} of these units. ${["All the motion together is (3/2) r k T", "The inside has (3/2)(r − 1) k T", "Traveling has (3/2) k T, for every molecule"][ask]}, so it's ${num(value)} × ${num(kT)} = ${num(value * kT)}.` },
            wrong: [
              ...(ask !== 0 ? [{ value: all * kT, why: `That's all the motion together. ${ask === 1 ? "You have to take away the traveling of the molecule as a whole" : "Traveling gets only (3/2) k T of it"}.`, mistake: "whole-or-inside", work: [`${num(all)} × ${num(kT)} = ${num(all * kT)}`] }] : []),
              ...(ask !== 1 ? [{ value: inside * kT, why: `That's only the spinning and vibrating. ${ask === 0 ? "You still have to add the traveling" : "The question is about the traveling"}.`, mistake: "whole-or-inside", work: [`${num(inside)} × ${num(kT)} = ${num(inside * kT)}`] }] : []),
              ...(ask !== 2 ? [{ value: 1.5 * kT, why: "That's the traveling alone.", mistake: "whole-or-inside", work: [`1.5 × ${num(kT)} = ${num(1.5 * kT)}`] }] : []),
              { value: (value * kT) / 1.5, why: "You used k T for each atom. It's ½ k T for each direction, and there are three directions, so (3/2) k T.", mistake: "one-direction", work: [`${num(value / 1.5)} × ${num(kT)} = ${num((value * kT) / 1.5)}`] },
            ],
            typed: { unit: "× 10⁻²¹ J", hint: "First find how many k T it is, then what k T is in joules." },
            solution: [`Each of the ${atoms} atoms has (3/2) k T, and that makes ${num(all)} k T of motion in all.`, `Traveling as a whole gets (3/2) k T of it, and the inside gets the rest, ${num(inside)} k T.`, `k T = 1.38 × 10⁻²³ × ${num(T)} = ${num(kT)} × 10⁻²¹ J.`, `So the answer is ${num(value)} × ${num(kT)} = ${num(value * kT)}.`],
            sense: "Photons of visible light have about 400 of these units, so a warm gas doesn't glow.",
            proof: () => (ask === 0 ? handOut(atoms) : ask === 1 ? handOut(atoms) - handOut(1) : handOut(1)) * kT,
          };
        }
        const who = r.pick(PEOPLE);
        return {
          question: `${who} takes the rule at its word for hot ${name}, with ${atoms} atoms in each molecule. How much energy ${what} does each molecule have on average, in units of k T?`,
          right: { value, why: [`Each atom has (3/2) k T, and there are ${atoms} of them, which makes ${num(all)} k T.`, `All the motion is ${num(all)} k T, and 1.5 of that is traveling, so ${num(inside)} k T are left.`, "The molecule as a whole travels like a single atom, with (3/2) k T, no matter how many atoms it has."][ask] },
          wrong: [
            ...(ask !== 0 ? [{ value: all, why: ask === 1 ? "That's all the motion together. Take away the 1.5 for traveling as a whole." : "That's all the motion together, including the spinning and vibrating.", mistake: "whole-or-inside", work: [`1.5 × ${atoms} = ${num(all)}`] }] : []),
            ...(ask !== 1 ? [{ value: inside, why: ask === 0 ? "That's only the spinning and vibrating. You still have to add the traveling." : "That's the spinning and vibrating. Traveling is the other part.", mistake: "whole-or-inside", work: [`1.5 × ${atoms - 1} = ${num(inside)}`] }] : []),
            ...(ask !== 2 ? [{ value: 1.5, why: "That's the traveling alone, or one single atom.", mistake: "whole-or-inside", work: ["(3/2) k T"] }] : []),
            { value: value * 2, why: "You used a whole k T for each direction. It's ½ k T.", mistake: "whole-or-inside", work: [`3 × ${num(value / 1.5)} = ${num(value * 2)}`] },
            { value: value / 3, why: "You counted only one direction. Each atom has three, with ½ k T each.", mistake: "one-direction", work: [`½ × ${num(value / 1.5)} = ${num(value / 3)}`] },
          ],
          typed: { unit: "k T", hint: "Each atom has (3/2) k T. The molecule traveling as a whole also has (3/2) k T. Which one does the question want?" },
          solution: [`Each of the ${atoms} atoms has (3/2) k T, bound or not, which makes ${num(all)} k T in all.`, "The molecule as a whole travels like one single atom, with (3/2) k T.", `The rest, ${num(all)} − 1.5 = ${num(inside)} k T, is spinning and vibrating. ${["We want all of it", "That's the part we want", "We want the traveling"][ask]}: ${num(value)} k T.`],
          sense: ask === 2 ? "The answer doesn't depend on the kind of molecule, and that's why the gas law doesn't either." : "The larger the molecule, the more of its energy is hidden inside.",
          proof: () => (ask === 0 ? handOut(atoms) : ask === 1 ? handOut(atoms) - handOut(1) : handOut(1)),
        };
      }
      if (level === 2) {
        const CASES = [["helium, whose atoms can only travel", 3, "3 for traveling"], ["nitrogen at room temperature, whose molecules travel and spin but don't vibrate", 5, "3 for traveling and 2 for spinning"], ["hydrogen at −220 °C, whose molecules travel but don't spin or vibrate", 3, "3 for traveling"], ["ammonia at a temperature where its molecules travel and spin in three ways but don't vibrate", 6, "3 for traveling and 3 for spinning"], ["oxygen so hot that it also vibrates, with one share for the motion and one for the stretched bond", 7, "3 for traveling, 2 for spinning and 2 for vibrating"], ["argon, whose atoms can only travel", 3, "3 for traveling"], ["air at room temperature, whose molecules travel and spin but don't vibrate", 5, "3 for traveling and 2 for spinning"], ["carbon monoxide at room temperature, whose molecules travel and spin but don't vibrate", 5, "3 for traveling and 2 for spinning"], ["methane in the cold, whose molecules travel and spin in three ways but don't vibrate", 6, "3 for traveling and 3 for spinning"]] as const;
        const [gas, f, list] = r.pick(CASES), gamma = 1 + 2 / f;
        if (r.chance(0.25)) return {
          question: `Take ${gas}. Every share is ½ k T. What is γ for this gas?`,
          right: { value: gamma, why: `There are ${f} shares, so the energy per molecule is ${f}/2 of k T, while P V is k T. That gives γ − 1 = 2/${f} and γ = ${num(gamma)}.` },
          wrong: [
            { value: 2 / f, why: "That's γ − 1, so you still have to add the 1.", mistake: "stopped-early", work: [`2 / ${f} = ${num(2 / f)}`] },
            { value: 1 + f / 2, why: "The fraction is upside down. More ways of moving take up more of the work, so γ has to get smaller.", mistake: "turned-over", work: [`1 + ${f} / 2 = ${num(1 + f / 2)}`] },
            ...(f === 3 ? [{ value: 1.4, why: "1.4 is for pairs of atoms that also spin. Here only the three directions of traveling take a share.", mistake: "rule-everywhere" as const, work: ["γ = 1.4, as for air"] }] : [{ value: 5 / 3, why: "5/3 is for a gas that can only travel. Here the molecules have other ways to move as well.", mistake: "rule-everywhere" as const, work: ["γ = 5/3, as for helium"] }]),
          ],
          typed: { unit: "", hint: "Count the shares f. The energy per molecule is f × ½ k T, and P V = (γ − 1) U." },
          solution: [`Count the shares: ${list}, so f = ${f}.`, `Each molecule has the energy ${f} × ½ k T, and P V per molecule is k T.`, `P V = (γ − 1) U gives γ − 1 = 1 / (${f}/2) = 2/${f}.`, `γ = 1 + ${num(2 / f)} = ${num(gamma)}.`],
          sense: "γ is never more than 5/3, and the more ways there are to move, the closer it gets to 1.",
          proof: () => measured(f),
        };
        // Warmed by more than this, cold hydrogen would begin to turn.
        const moles = r.pick([0.5, 1, 2, 3, 4, 5, 10]), dT = r.pick(gas.startsWith("hydrogen") ? [5, 10] : [5, 10, 20, 30, 40, 50]), Q = (f / 2) * R * moles * dT;
        return {
          question: `A closed steel bottle holds ${moles} ${moles === 1 ? "mole" : "moles"} of ${gas}. How many joules does it take to warm the gas by ${dT} kelvins? (R = N₀ k = 8.31 joules per kelvin. Ignore the bottle itself.)`,
          right: { value: Q, why: `There are ${f} shares, each worth ½ R per mole and kelvin: ${f}/2 × 8.31 × ${moles} × ${dT} = ${num(round(Q))} J.` },
          wrong: [
            ...(f === 3 ? [{ value: (5 / 3) * Q, why: "You counted spinning as well, but here the molecules only travel.", mistake: "rule-everywhere" as const, work: [`5/2 × 8.31 × ${moles} × ${dT} = ${num(round((5 / 3) * Q))} J`] }] : [{ value: (3 / f) * Q, why: "You counted only the traveling, but the other ways of moving take their shares of the heat too.", mistake: "whole-or-inside" as const, work: [`3/2 × 8.31 × ${moles} × ${dT} = ${num(round((3 / f) * Q))} J`] }]),
            { value: 2 * Q, why: "Each share is ½ k T, not a whole k T.", mistake: "whole-or-inside", work: [`${f} × 8.31 × ${moles} × ${dT} = ${num(round(2 * Q))} J`] },
            { value: (2 * Q) / f, why: "That's one R T per mole, which is P V. The energy has a share for every way of moving.", mistake: "whole-or-inside", work: [`8.31 × ${moles} × ${dT} = ${num(round((2 * Q) / f))} J`] },
          ],
          typed: { unit: "J", hint: "Count the shares. For one mole, each of them takes ½ R for every kelvin." },
          solution: [`Count the shares: ${list}, so f = ${f}.`, `The volume doesn't change, so no work is done, and all the heat goes into ${f === 3 ? "traveling" : "the motion of the molecules"}.`, `For each mole and each kelvin that's ${f}/2 × 8.31 = ${num((f / 2) * R)} J.`, `Times ${moles} × ${dT}: ${num(round(Q))} J.`],
          sense: `A gram of water needs 4.2 J per kelvin, so this is as much as ${num(Q / 4.18 / dT, 2)} grams of water would take.`,
          proof: () => { let heat = 0; for (let way = 0; way < f; way++) heat += 0.5 * 1.381e-23 * dT * 6.022e23 * moles; return heat; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [gas, atomsIn, g, T] = r.pick([["Hydrogen", 2, 1.67, 40], ["Hydrogen", 2, 1.4, 300], ["Oxygen", 2, 1.4, 300], ["Oxygen", 2, 1.29, 3500], ["Nitrogen", 2, 1.4, 290], ["Chlorine", 2, 1.29, 1500], ["Mercury vapor", 1, 1.67, 700], ["Methane", 5, 1.33, 200], ["Ammonia", 4, 1.33, 250], ["Carbon monoxide", 2, 1.4, 300]] as const), f = 2 / (g - 1), whole = Math.round(f), full = atomsIn === 1 ? 3 : 3 * atomsIn + (atomsIn === 2 ? 1 : 3 * atomsIn - 6), askEnergy = r.chance(0.6), n = r.pick([1, 2, 3, 4, 5]), dT = r.pick(T === 40 ? [5, 10] : [10, 20, 50, 100]), Q = (whole / 2) * R * n * dT;
        const reading = whole === 3 ? "Those are the 3 shares for traveling, and nothing else takes part" : whole === 5 ? "That's 3 for traveling and 2 for spinning. The vibration takes none" : whole === 6 ? "That's 3 for traveling and 3 for spinning. The vibration takes none" : "That's 3 for traveling, 2 for spinning and 2 for vibrating";
        if (askEnergy) return {
          question: `In an experiment, γ of ${gas.toLowerCase()}, with ${atomsIn} ${atomsIn === 1 ? "atom" : "atoms"} in a molecule, is measured at about ${num(T)} K. It comes out as ${g}. Going by this measurement, how many joules does it take to warm ${n} ${n === 1 ? "mole" : "moles"} of it by ${dT} kelvins in a closed bottle? (R = 8.31 joules per kelvin.)`,
          right: { value: Q, why: `γ − 1 = 2/f gives f = 2/${num(g - 1)}, ${Math.abs(f - whole) < 0.005 ? "" : "about "}${whole} shares. So it takes ${whole}/2 × 8.31 × ${n} × ${dT} = ${num(round(Q))} J.` },
          wrong: [
            ...(full !== whole ? [{ value: (full / whole) * Q, why: `You trusted the full rule with all ${full} shares. But the measured γ says that some of the motions take none.`, mistake: "rule-everywhere" as const, work: [`${full}/2 × 8.31 × ${n} × ${dT} = ${num(round((full / whole) * Q))} J`] }] : []),
            ...(whole !== 3 ? [{ value: (3 / whole) * Q, why: "You counted only the traveling. But the measured γ says that more ways of moving take part.", mistake: "whole-or-inside" as const, work: [`3/2 × 8.31 × ${n} × ${dT} = ${num(round((3 / whole) * Q))} J`] }] : []),
            { value: (g - 1) * R * n * dT, why: "You multiplied by γ − 1. The energy is P V divided by γ − 1.", mistake: "turned-over", work: [`${num(g - 1)} × 8.31 × ${n} × ${dT} = ${num(round((g - 1) * R * n * dT))} J`] },
            { value: 2 * Q, why: "Each share is ½ k T, not a whole one.", mistake: "whole-or-inside", work: [`${whole} × 8.31 × ${n} × ${dT} = ${num(round(2 * Q))} J`] },
          ],
          typed: { unit: "J", hint: "P V = (γ − 1) U, and for a mole P V = R T. So how much energy is there for each kelvin?" },
          solution: [`P V = (γ − 1) U, and for a mole P V = R T. So U = R T/(γ − 1).`, `1/(γ − 1) = 1/${num(g - 1)} = ${num(1 / (g - 1))}, ${Math.abs(f - whole) < 0.005 ? "and that is" : "about"} ${whole}/2. So ${whole} shares take part.`, `For each mole and kelvin that's ${whole}/2 × 8.31 = ${num((whole / 2) * R)} J.`, `Times ${n} × ${dT}: ${num(round(Q))} J.`],
          sense: "You can get γ from the speed of sound, and it tells you how much heat a gas takes up. Two very different measurements fit together.",
          proof: () => { const share = solve((x) => measured(2 / x) - (1 + 2 / whole), 0.05, 1); return (R * n * dT) / share; },
        };
        return {
          question: `${gas} has ${atomsIn} ${atomsIn === 1 ? "atom" : "atoms"} in a molecule. At about ${num(T)} K its γ is measured to be ${g}. How many shares of ½ k T does each molecule take at this temperature?`,
          right: { value: whole, why: `γ − 1 = 2/f, so f = 2 / ${num(g - 1)}, which is ${Math.abs(f - whole) < 0.005 ? "" : "about "}${whole}.` },
          wrong: [
            ...(full !== whole ? [{ value: full, why: `That's what you'd expect in Newton's world. But then γ would be ${num(1 + 2 / full)}, and the measurement says ${g}.`, mistake: "rule-everywhere" as const, work: [`All ways of moving, plus the stretched bonds: ${full}`] }] : []),
            { value: 3 * atomsIn === whole ? whole / 2 : 3 * atomsIn, why: 3 * atomsIn === whole ? "You used a whole k T for each share. It's ½ k T." : "You counted three ways for each atom, as if they all took part. The measurement says otherwise.", mistake: 3 * atomsIn === whole ? "whole-or-inside" : "rule-everywhere", work: [3 * atomsIn === whole ? `1 / ${num(g - 1)} = ${num(1 / (g - 1))}` : `3 × ${atomsIn} = ${3 * atomsIn}`] },
            { value: 1 / (g - 1), why: "That's the energy in units of k T. Each share is only half of that, so there are twice as many.", mistake: "whole-or-inside", work: [`1 / ${num(g - 1)} = ${num(1 / (g - 1))}`] },
          ],
          typed: { unit: "shares", hint: "The energy of a molecule is f × ½ k T, and P V per molecule is k T. So γ − 1 = 2/f." },
          solution: ["For each molecule, P V is k T and the energy is f × ½ k T. So γ − 1 = 2/f.", `f = 2 / (γ − 1) = 2 / ${num(g - 1)} = ${num(f)}${Math.abs(f - whole) < 0.005 ? "" : `, so ${whole}`}.`, `${reading}.`],
          sense: whole < full ? "Some of the motions refuse their share. Newton's laws can't explain that, but quantum mechanics can: their steps of energy are too big for this temperature." : "Here all the motions take part, as the old rule says they should.",
          proof: () => Math.round(solve((x) => measured(x) - g, 1.5, 30)),
        };
      }
      if (kind === 1) {
        const [a, fa, b, fb] = r.pick([["helium", 3, "nitrogen", 5], ["argon", 3, "air", 5], ["neon", 3, "oxygen", 5], ["helium", 3, "ammonia", 6], ["argon", 3, "hydrogen", 5]] as const), na = r.pick([1, 2, 3, 4, 5]), nb = r.pick([1, 2, 3, 4, 5]), f = (na * fa + nb * fb) / (na + nb), gamma = 1 + 2 / f, middle = (na * (1 + 2 / fa) + nb * (1 + 2 / fb)) / (na + nb);
        return {
          question: `${na} ${na === 1 ? "mole" : "moles"} of ${a} (${fa} shares of ½ k T for each atom) ${na === 1 ? "is" : "are"} mixed with ${nb} ${nb === 1 ? "mole" : "moles"} of ${b} (${fb} shares for each molecule). How many shares does a particle of the mixture have on average?`,
          right: { value: f, why: `The shares add up: (${na} × ${fa} + ${nb} × ${fb}) / ${na + nb} = ${num(f)}. That makes γ = 1 + 2/${num(f)} = ${num(gamma)}.` },
          wrong: [
            ...(na === nb ? [{ value: fa + fb, why: "That's what one atom and one molecule have together, so divide it between the two.", mistake: "stopped-early" as const, work: [`${fa} + ${fb} = ${fa + fb}`] }] : [{ value: (fa + fb) / 2, why: "You took the average of the two numbers. That's only right for equal amounts.", mistake: "one-of-two" as const, work: [`(${fa} + ${fb}) / 2 = ${num((fa + fb) / 2)}`] }]),
            { value: na * fa + nb * fb, why: "That's all the shares of all the moles together. Divide by the number of moles.", mistake: "stopped-early", work: [`${na} × ${fa} + ${nb} × ${fb} = ${na * fa + nb * fb}`] },
            { value: (na * fb + nb * fa) / (na + nb), why: "The two amounts got swapped.", mistake: "turned-over", work: [`(${na} × ${fb} + ${nb} × ${fa}) / ${na + nb} = ${num((na * fb + nb * fa) / (na + nb))}`] },
          ],
          typed: { unit: "shares", hint: "Add up the shares of everything in the bottle, then divide by the number of particles." },
          solution: [`${capital(a)}: ${na} × ${fa} = ${na * fa} shares. ${capital(b)}: ${nb} × ${fb} = ${nb * fb} shares.`, `Together that's ${na * fa + nb * fb} shares for ${na + nb} moles.`, `On average that's ${na * fa + nb * fb} / ${na + nb} = ${num(f)} per particle.`],
          sense: `So γ of the mixture is 1 + 2/${num(f)} = ${num(gamma)}. Averaging the two γ would give ${num(middle)}, which is close but not the same, because it's the energies that add up.`,
          // Another way: squeeze both together in small steps, and see how much the pressure grows.
          proof: () => { const total = (na * fa + nb * fb) / 2 / (na + nb); return 2 / (Math.log(squeezed(1 / total, 1.3).pressure) / Math.log(1.3) - 1); },
        };
      }
      const [gas, f, words] = r.pick([["air", 5, "Its molecules travel and spin, with 5 shares of ½ k T"], ["helium", 3, "Its atoms can only travel, with 3 shares of ½ k T"], ["nitrogen", 5, "Its molecules travel and spin, with 5 shares of ½ k T"], ["hot oxygen", 7, "Its molecules travel, spin and vibrate, with 7 shares of ½ k T"], ["ammonia", 6, "Its molecules travel and spin, with 6 shares of ½ k T"]] as const), Q = r.pick([100, 200, 300, 500, 600, 1000, 1200]), flight = (3 / f) * Q, push = (2 / f) * Q, pressure = r.chance(0.5);
      return {
        question: `You put ${num(Q)} joules of heat into a closed bottle of ${gas}. ${words}. ${pressure ? "By how many joules does P V grow?" : `How many of these joules go into the traveling, the part that pushes on the walls?`}`,
        right: { value: pressure ? push : flight, why: pressure ? `P V is k T per molecule, and that's 2 of the ${f} shares: 2/${f} × ${num(Q)} = ${num(push)} J.` : `Every share gets the same, and 3 of the ${f} are for traveling: 3/${f} × ${num(Q)} = ${num(flight)} J.` },
        wrong: [
          ...(!pressure && f === 3 ? [] : [{ value: Q, why: pressure ? "All the heat goes into the energy U, but P V is only part of that, (γ − 1) U." : "The heat is shared among all ways of moving, and traveling only gets its part.", mistake: "whole-or-inside" as const, work: [`All ${num(Q)} J`] }]),
          ...(pressure ? (f === 3 ? [] : [{ value: (2 / 3) * Q, why: "Two thirds is only right when the molecules do nothing but travel.", mistake: "rule-everywhere" as const, work: [`2/3 × ${num(Q)} = ${num((2 / 3) * Q)} J`] }]) : [{ value: Q / f, why: "That's a single share, one direction. Traveling has three.", mistake: "one-direction" as const, work: [`${num(Q)} / ${f} = ${num(Q / f)} J`] }]),
          { value: pressure ? flight : push, why: pressure ? "That's the part that goes into traveling. P V is 2 shares, and traveling has 3, so P V is two thirds of it." : "That's how much P V grows, and it's two thirds of what goes into traveling.", mistake: "whole-or-inside", work: [pressure ? `3/${f} × ${num(Q)} = ${num(flight)} J` : `2/${f} × ${num(Q)} = ${num(push)} J`] },
          ...(pressure && f === 3 ? [{ value: Q / 3, why: "A third is for light. For atoms P V is two thirds of the energy.", mistake: "light-as-atoms" as const, work: [`${num(Q)} / 3 = ${num(Q / 3)} J`] }] : []),
        ],
        typed: { unit: "J", hint: pressure ? "P V is k T per molecule. How many of the shares of ½ k T is that?" : "All shares get the same amount of heat. How many of them are for traveling?" },
        solution: [`The heat is divided equally among ${f} shares, ${num(Q)} / ${f} = ${num(Q / f)} J for each.`, `Traveling has 3 of them, ${num(flight)} J.`, pressure ? `P V is k T per molecule, two thirds of the traveling, and that's 2 shares: ${num(push)} J.` : `${f - 3 === 0 ? "There are no other shares here, so everything goes into traveling" : `The other ${f - 3} shares, ${num(Q - flight)} J, are inside the molecules`}.`],
        sense: f === 3 ? "Single atoms have nowhere else to put the heat. That's why the pressure of helium goes up so much when you heat it." : `The same heat would raise the pressure more in helium, because there everything goes into traveling.`,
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
        { value: 300, why: "You left out the third. The molecules fly in all directions, and only one of the three presses on a wall.", mistake: "one-direction", work: ["1.2 × 500² = 300,000 Pa"] },
        { value: 150, why: "That's the energy of motion in each cubic meter, ½ n m v². The pressure is two thirds of it.", mistake: "stopped-early", work: ["½ × 1.2 × 500² = 150,000"] },
        { value: 0.2, why: "You didn't square the speed. Fast molecules hit harder, and they also hit more often.", mistake: "square-or-root", work: ["1.2 × 500 / 3 = 200 Pa, or 0.2 thousand"] },
        { value: 200, why: "You took two thirds of n m v². The two thirds goes with the energy ½ m v². With m v² itself it's one third.", mistake: "one-of-two", work: ["2/3 × 1.2 × 500² = 200,000 Pa"] },
      ],
      solution: ["The mass of all the molecules in a cubic meter is n m, and that's 1.2 kg.", "Faster molecules hit harder and also more often, so v comes in squared. One wall gets a third of it: P = n m v²/3.", "500² = 250,000, and 1.2 × 250,000 = 300,000.", "300,000 / 3 = 100,000 pascals, or 100 thousand."],
      sense: "That's the pressure of the air around you, 1 atmosphere. So what a barometer measures is this hail of molecules.",
    },
    // Pump up a bicycle tire quickly and the pump gets hot. Why?
    tw0793: {
      idea: "quick-squeeze", level: 1, options: [{ mistake: "only-rubbing" }, null, { mistake: "crowded-is-more" }],
      solution: ["Follow one molecule. It flies toward the piston while the piston comes toward it.", "It bounces off faster than it came, like a ball from a racket that's swinging forward.", "This happens to trillions of molecules on every stroke. Faster molecules mean hotter air, and the air heats the pump.", "The work you do with your arm has gone into the motion of the molecules."],
      sense: "Feel the pump at its far end, where the air gets squeezed. That's the hottest part, not the place where the piston rubs.",
    },
    // Helium, with γ = 5/3, is squeezed quickly into one eighth of its volume.
    pbgeee: {
      idea: "quick-squeeze", level: 2,
      typed: [
        { value: 8, why: "That's the slow rule. It would be right if the heat could leak out, but in a quick squeeze the gas also gets hot.", mistake: "slow-rule", work: ["1/8 of the space, 8 times the pressure"] },
        { value: 4, why: "The temperature grows by 4. The pressure also has the crowding in it, another factor of 8.", mistake: "wrong-power", work: ["8 to the power 2/3 = 2² = 4"] },
        { value: 13.33, why: "You multiplied by γ, but it's a power, not a factor.", mistake: "wrong-power", work: ["8 × 5/3 = 13.3"] },
        { value: 16, why: "You used the power 4/3, which is γ for light. For single atoms it's 5/3.", mistake: "light-as-atoms", work: ["2⁴ = 16"] },
      ],
      solution: ["The squeeze is quick, so no heat gets out, and P V^γ stays the same.", "V becomes 8 times smaller, so P has to grow by 8 to the power 5/3.", "Take the cube root first: 8 to the power 1/3 is 2, because 2 × 2 × 2 = 8.", "Then the fifth power: 2 × 2 × 2 × 2 × 2 = 32."],
      sense: "In the 32, a factor of 8 is crowding and a factor of 4 is heating. If the gas starts at 300 K, it goes up to 1,200 K.",
    },
    // A box of light with perfect mirrors for walls, γ = 4/3, is squeezed to one eighth of its volume.
    rveje8: {
      idea: "light-as-gas", level: 2,
      typed: [
        { value: 32, why: "You used 5/3, which is γ for single atoms. For light P V is only a third of the energy, and γ is 4/3.", mistake: "light-as-atoms", work: ["2⁵ = 32"] },
        { value: 8, why: "That's the slow rule. But no light can get out of the box, and each photon gains energy at the walls coming in.", mistake: "slow-rule", work: ["1/8 of the space, 8 times the pressure"] },
        { value: 2, why: "The energy grows by 2. The pressure also has the crowding in it, a factor of 8.", mistake: "wrong-power", work: ["8 to the power 1/3 = 2"] },
        { value: 10.67, why: "You multiplied by γ, but it's a power, not a factor.", mistake: "wrong-power", work: ["8 × 4/3 = 10.7"] },
      ],
      solution: ["The mirrors keep all the light inside, so P V^γ stays the same, with γ = 4/3.", "V becomes 8 times smaller, so P grows by 8 to the power 4/3.", "8 to the power 1/3 is 2, and 2 to the power 4 is 16.", "Check with the energy: P V grows by 16 / 8 = 2, so the energy in the box has doubled."],
      sense: "That's less than the 32 for helium, because light is softer to squeeze.",
    },
    // In a mixture of hydrogen and oxygen at the same temperature, which molecules are faster?
    "16l4xv5": {
      idea: "same-energy", level: 1, options: [null, { mistake: "turned-over" }, { mistake: "same-speed" }],
      solution: ["In a mixture, the molecules have bumped into each other so often that both kinds have the same temperature.", "The same temperature means the same average energy, ½ m v².", "An oxygen molecule is 16 times as heavy. For the same energy its v² has to be 16 times smaller, so its v is 4 times smaller.", "So hydrogen is faster, by a factor of 4."],
      sense: "At room temperature that's about 1,900 m/s for hydrogen and 480 m/s for oxygen.",
    },
    // A nitrogen molecule has a mass of 4.65 × 10⁻²⁶ kg. The room is at 300 K. What is its typical speed?
    "6ttqge": {
      idea: "how-fast", level: 2,
      typed: [
        { value: 267000, why: "That's the square of the speed, so you still have to take the square root.", mistake: "stopped-early", work: ["1.242 × 10⁻²⁰ / (4.65 × 10⁻²⁶) = 267,000"] },
        { value: 298, why: "You left out the 3. There are three directions, and each has ½ k T.", mistake: "one-direction", work: ["√(4.14 × 10⁻²¹ / (4.65 × 10⁻²⁶)) = 298 m/s"] },
        { value: 155, why: "You used 27 °C instead of 300 K, but the formula counts from absolute zero.", mistake: "celsius", work: ["√(3 × 1.38 × 10⁻²³ × 27 / (4.65 × 10⁻²⁶)) = 155 m/s"] },
        { value: 365, why: "You lost a factor of 2 along the way. There's a ½ on both sides, ½ m v² = (3/2) k T, so the halves cancel and m v² = 3 k T.", mistake: "one-of-two", work: ["√(267,000 / 2) = 365 m/s"] },
      ],
      solution: ["The average energy of traveling is ½ m v² = (3/2) k T. The halves cancel, so m v² = 3 k T.", "Divide by the mass: v² = 1.242 × 10⁻²⁰ / (4.65 × 10⁻²⁶) = 267,000.", "Take the square root: v = 517 m/s."],
      sense: "Sound travels at 340 m/s in air. These molecules pass it along, so it has to be a little slower than they are.",
    },
    // A sealed can at 300 K has a pressure of 1 atmosphere. It is heated to 600 K.
    "1jjf6z4": {
      idea: "gas-law", level: 1,
      typed: [
        { value: 12.1, why: "You turned the kelvins into Celsius degrees, 27 and 327. The law counts from absolute zero, so the kelvins were right.", mistake: "celsius", work: ["327 / 27 = 12.1"] },
        { value: 0.5, why: "That's the wrong way around. A hotter gas hits its walls harder and more often.", mistake: "turned-over", work: ["1 × 300 / 600 = 0.5"] },
        { value: 4, why: "You squared the factor. The speed gets squared, but the temperature already stands for the square of the speed.", mistake: "square-or-root", work: ["(600 / 300)² = 4"] },
        { value: 1.41, why: "That's how much faster the molecules fly. They hit more often and also harder, so the pressure grows by the square of that.", mistake: "square-or-root", work: ["√2 = 1.41"] },
      ],
      solution: ["The can is sealed, so N stays the same. It keeps its size, so V stays the same too.", "In P = N k T/V only the temperature changes. It goes from 300 K to 600 K, which is twice as much.", "So the pressure doubles too, to 2 atmospheres."],
      sense: "Many cans can't take much extra pressure, and that's why they carry a warning about fire.",
    },
    // Take the rule at its word for carbon dioxide, a molecule of 3 atoms.
    "1atkzeb": {
      idea: "ways-of-moving", level: 2,
      typed: [
        { value: 4.5, why: "That's all the motion together. You have to take away the 1.5 for traveling as a whole.", mistake: "whole-or-inside", work: ["(3/2) × 3 = 4.5"] },
        { value: 1.5, why: "That's the traveling as a whole. The question is about the spinning and vibrating inside.", mistake: "whole-or-inside", work: ["(3/2) k T"] },
        { value: 2, why: "You counted r − 1 = 2, but forgot the (3/2) that goes with it.", mistake: "stopped-early", work: ["3 − 1 = 2"] },
        { value: 6, why: "You used a whole k T for each direction. It's ½ k T.", mistake: "whole-or-inside", work: ["3 × 2 = 6"] },
      ],
      solution: ["Each of the 3 atoms has (3/2) k T of motion, bound or not, which makes 4.5 k T in all.", "The molecule as a whole travels like a single atom, with (3/2) k T.", "What's left is the motion inside, spinning and vibrating: 4.5 − 1.5 = 3 k T."],
      sense: "At room temperature the real molecule has less than that inside, because most of its vibrations don't take their full share. The question takes the rule at its word.",
    },
    // A helium atom and a big, wobbling molecule of gasoline vapor fly in the same warm air.
    "1cu52z9": {
      idea: "same-energy", level: 1, options: [{ mistake: "one-of-two" }, { mistake: "one-of-two" }, null],
      solution: ["Both get bumped by the same air, so both have the same temperature.", "Temperature means (3/2) k T for the traveling of any molecule as a whole, large or small.", "The heavy one is slower and the light one is faster, by just enough that ½ m v² comes out the same.", "The gasoline molecule has more energy in all, but the extra is in its spinning and vibrating."],
      sense: "The question only asks about traveling through the air, not about all the energy.",
    },
  },
};
