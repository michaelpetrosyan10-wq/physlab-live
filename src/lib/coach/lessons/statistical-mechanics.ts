/** The coach for "Atoms in crowds". See README.md in the folder above. */
import { area, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { BOLTZMANN as k, CHARGE, HBAR, many, num, PEOPLE, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "same-amount", habit: "scaling", name: "Took away the same amount each time",
    thinking: "The first stretch took a certain amount, so the next one should take as much again. With a candle or a tank of fuel that is right: every hour takes the same.",
    why: [
      "Fold a strip of paper 20 cm long in half, and again, and again. It gets 10, 5, 2.5 cm long. Each fold takes half of what is left, so the pieces that go get smaller and smaller, and it never comes to nothing.",
      "With air there is a reason for it. What thins the air over the next meter is the weight of the air in that meter. Where less air is left, that meter weighs less, and less is lost. If every 5.5 km took the same amount, there would be nothing at all above 11 km. Yet airliners fly there, on wings.",
    ],
    fix: "Multiply by the same factor for every equal step. Do not subtract the same amount.",
    always: "Equal steps up: multiply, never subtract.",
  },
  {
    id: "half-the-trip", habit: "part", name: "Saw only half of the trip",
    thinking: "A molecule that climbs, or breaks loose from a liquid, loses speed on the way. And only the fast ones can make the trip. Both are true, and you saw one of the two. Taken alone it gives a clear answer.",
    why: [
      "Play it with coins. 8 people have no coin, 4 have one, 2 have two, and 1 has three. A gate costs one coin. The 8 must stay outside. Of those who get through, 4 now have none, 2 have one, and 1 has two.",
      "Before the gate it was 8, 4, 2, 1, and behind it is 4, 2, 1. There are fewer people, but the pattern is the same: each richer group is half as large. The toll made everybody poorer, and the gate kept the poor ones out. The two cancel exactly.",
    ],
    fix: "Ask two questions: what did the trip take from each one, and who was able to make the trip at all?",
    always: "The trip costs speed, and only fast ones make it. Count both.",
  },
  {
    id: "goes-with-speed", habit: "names", name: "Took something else for the speed",
    thinking: "Pressure, crowding, energy, heat and speed often go up together, as when you pump up a tire and it gets warm. So one of them seems to tell you all the others.",
    why: [
      "Put a full gas bottle and a nearly empty one side by side in a room for a day. One may have a hundred times the pressure of the other. But they have the same temperature, so the molecules in both fly equally fast. There are only fewer of them in one.",
      "Equal energy is not equal speed either. In the same warm air a hydrogen molecule is nearly four times as fast as one of nitrogen, because it is 14 times lighter. Their energies of motion are equal.",
    ],
    fix: "The speeds depend on two things: the temperature and the mass of one molecule. Look for these two and leave the rest aside.",
    always: "For the speed ask for temperature and mass, and for nothing else.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the ratio over",
    thinking: "You saw which numbers belong together, and then one of them landed on the wrong side of the fraction, or lost its minus sign. On paper both ways look equally good.",
    why: [
      "Try an extreme case. Make the molecule a thousand times heavier. It hardly gets off the ground, so the height at which half is left must shrink. If your way makes that height grow, the ratio is turned over.",
      "The same works everywhere: a costly place holds fewer molecules, a hotter gas is faster, and an atom that needs more time for the same way is slower.",
    ],
    fix: "Say in words first whether the answer must be larger or smaller. Then write the fraction that does it.",
    always: "Decide larger or smaller before you calculate.",
  },
  {
    id: "cost-counts-evenly", habit: "scaling", name: "Counted the cost as a plain number",
    thinking: "Twice the cost, twice as rare. That is how prices and distances work, and it seems natural that energy does the same here.",
    why: [
      "Say a toll gate lets one person in three through. Behind a second gate there is one in three of those, so one in nine. Behind a third it is one in 27. The tolls add up, but the chances multiply.",
      "That is what a power of e does. At a cost of 3 kT molecules are 20 times rarer, and at 10 kT they are 22,000 times rarer. If it were only 3 times and 10 times, there would be hardly any liquids in the world. Everything would fly apart.",
    ],
    fix: "Write the cost as a number of kT and put this number into the power of e. There is one factor of 2.72 for each kT.",
    always: "Costs add, chances multiply.",
  },
  {
    id: "energy-alone", habit: "part", name: "Let the energy decide alone",
    thinking: "Things roll downhill and come to rest at the lowest place. So all molecules should end up where their energy is lowest. For a marble in a bowl this is right, because rubbing takes its energy away for good.",
    why: [
      "Molecules never come to rest. Their neighbors bump them all the time, and now and then one gets enough to leave the cheap place.",
      "And places have a number. Think of a hall with one armchair and 10,000 stools. Everybody keeps changing seats, and the armchair is taken 100 times as often as any one stool. Even so there are 100 people on stools for each one in the armchair, because there are so many stools.",
    ],
    fix: "Weigh two things against each other: how cheap is each place, and how many places are there?",
    always: "Count the places, not only the price.",
  },
  {
    id: "needs-a-holder", habit: "cause", name: "Looked for something that holds them",
    thinking: "What is up must be held up, and what stays must be kept there. Shelves, ropes and boats work like that, so it is natural to look for the thing that does the holding.",
    why: [
      "Think of the hall of a train station at noon. There are always about 500 people in it, and nobody keeps them there. They come and go, and as many come as go. The number stays, though the people change.",
      "Molecules over water do the same. Each one flies about, hits the water and sticks, and meanwhile another one breaks loose. Pump out all the air above the water, and soon there is as much vapor as before. The air was not holding it.",
    ],
    fix: "Ask how many arrive in each second and how many leave. A steady number needs a balance and no support.",
    always: "A steady crowd means that as many come as go.",
  },
  {
    id: "one-direction", habit: "names", name: "Mixed up one direction and the whole speed",
    thinking: "A speed is a speed. So the part along one line and the whole of it seemed to be the same thing, and their formulas look nearly alike.",
    why: [
      "Throw many darts at a board. The most common miss to the side is about zero, and so is the most common miss up or down. Yet hardly any dart hits the exact center, because there both misses must be tiny at the same time.",
      "A molecule has three directions. It is rare that all three parts are small at once, so hardly any molecule is nearly at rest. And the typical whole speed is √3, or 1.73, times its typical part along one line.",
    ],
    fix: "Decide first which one is asked. Along one line there is one share of energy, ½ kT. For the whole speed there are three, and the number of ways to have it grows as v².",
    always: "Ask: along one line, or in all directions?",
  },
  {
    id: "curves-clash", habit: "viewpoint", name: "Took two views for a contradiction",
    thinking: "One curve is highest at zero, and the other is down at nothing there. So it seems that one of them must be wrong, or that they belong to two different gases.",
    why: [
      "Ask everybody in a city two questions: on which floor do you live, and how far is it to your work? The two charts look nothing alike, and yet they are about the same people.",
      "Here the two questions are: how fast does it move along one line, and how fast does it move at all? A molecule that flies level at 500 m/s has no upward speed. In the first chart it stands in the middle, in the second far out.",
    ],
    fix: "Before you compare two graphs, read what is written under each of them, and say what question it answers.",
    always: "Read what stands under the graph before you compare.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Gave a number from the middle",
    thinking: "What you worked out is right as far as it goes, and it took some work. But it is a station on the way, and the question asks for the end of the line.",
    why: [
      "A time in seconds cannot be a speed, and the share that is gone is not the share that is left.",
      "Or take γ. The number 0.4 says how far γ lies above 1, so γ itself is 1.4. A gas with a γ of 0.4 would get colder when you squeeze it. No bicycle pump does that.",
    ],
    fix: "Before you answer, say what your number is, with its unit. Then compare it with the last sentence of the question.",
    always: "Name your number, then read the question once more.",
  },
  {
    id: "every-motion-awake", habit: "limits", name: "Gave every motion its share",
    thinking: "The rule says that every way to hold energy gets ½ kT, and in Newton's world it has no exceptions. So you gave a share to every motion there is.",
    why: [
      "If the two atoms of nitrogen shook freely, its γ would be 1.29. Measure the speed of sound in air, and you find 1.40. The shaking takes nothing.",
      "Think of a machine that accepts only 20-dollar bills, while you get about one dollar of pocket money at a time. The machine is there, and nobody forbids you to use it. You just never have what it wants. The rule of equal shares holds only when kT is much larger than one lump.",
    ],
    fix: "Compare one lump with kT first. If the lump is much larger, leave this motion out. If it is much smaller, give it its full shares.",
    always: "First compare the lump with kT, then count the shares.",
  },
  {
    id: "miscounted", habit: "part", name: "Counted the pieces wrongly",
    thinking: "The plan was right. But such a question begins with counting: shares, halves, steps, places, parts of a turn. It looks too easy to check, and there one piece was left out, or one too many was counted.",
    why: [
      "A shaft with 100 turns a second needs 1/100 of a second for a whole turn and 1/400 for a quarter. Forget the quarter, and the atom seems four times slower than it is.",
      "A half gets lost just as quickly. Every way to hold energy gets ½ kT. If it were a whole kT, helium would have a γ of 1.33, and the measurement says 1.66.",
    ],
    fix: "Write the pieces in a list. Go through it once more and ask of each one: is it there at all, and is it a whole or a half?",
    always: "Write the pieces in a list before you calculate.",
  },
  {
    id: "lost-square", habit: "scaling", name: "Lost a square or a root",
    thinking: "You knew which things go together, and you let them grow in step. But one of them comes in with its square, or under a root, and that is easy to lose when you think in words.",
    why: [
      "The energy of motion goes with the square of the speed. So to make its molecules twice as fast you must make a gas four times as hot: from 300 K to 1,200 K, and not to 600.",
      "Tape two weights to a broomstick, close to your hand, and twist it back and forth. Then tape them twice as far out. They swing twice as far, so they move twice as fast, and they have a lever twice as long. It is four times as hard.",
    ],
    fix: "Write the formula down before you scale anything. Look for a small 2 and for a root.",
    always: "Look for the small 2 and the root before you scale.",
  },
  {
    id: "heavy-is-frozen", habit: "everyday", name: "Thought that the heavy ones freeze",
    thinking: "A heavy thing is hard to shake by hand. So heavy atoms should be the ones that refuse to shake. With your hand you feel the force it takes, and that does grow with the mass.",
    why: [
      "Hang a small key and a heavy lock on two equal rubber bands and pull them down a little. The key bobs up and down fast, the lock slowly. One lump of energy is ħ ω, so the fast one has the big lump.",
      "The measurements agree. Iodine vapor, with its very heavy atoms, shakes nearly freely in a warm room. Hydrogen, the lightest of all, has hardly begun at 1,000 K.",
    ],
    fix: "Ask how fast it would swing. Light atoms and stiff bonds swing fast. Their lumps are large, and they freeze out.",
    always: "Fast swing, big lump, frozen first.",
  },
  {
    id: "hits-in-the-way", habit: "cause", name: "Thought that the hits get in the way",
    thinking: "In a dense crowd you cannot swing your arms, because people keep bumping into you. So it seems that the many hits hold a molecule back.",
    why: [
      "A bell rings because something strikes it. In a gas, too, the hits are where a molecule gets its energy of shaking from. One that is never hit would never get any.",
      "If the hits were in the way, a hotter gas would be worse, for there they come harder. The opposite is measured. Heat oxygen to 2,000 K, and its molecules do shake.",
    ],
    fix: "Think of the hits as the ones who hand out energy, about kT each time. Ask whether that is enough.",
    always: "Hits bring the energy. Ask if they bring enough.",
  },
  {
    id: "units-mixed", habit: "units", name: "Mixed the units",
    thinking: "All the numbers were there, and the units beside them looked like small print. A temperature in °C is also a temperature, and thousandths of a second are also a time.",
    why: [
      "The T in kT counts from absolute zero. If you put in °C, then kT would be nothing at 0 °C, and in an ice cellar no molecule would move. In truth it is 273 K there, and the molecules of the air fly at about 500 m/s.",
      "The power of e must be a plain number, a cost divided by kT. That works only if both are in the same unit, both in joules or both in electronvolts.",
    ],
    fix: "Add 273 to turn °C into K. Bring both energies into one unit, and all times into seconds. Then calculate.",
    always: "Kelvins and seconds first, and one energy unit above and below.",
  },
];

/** One atomic mass unit in kg, and Boltzmann's constant in electronvolts per degree. */
const UNIT = 1.661e-27, K_EV = 8.617e-5;
const GASES = [["hydrogen", 2], ["helium", 4], ["methane", 16], ["neon", 20], ["nitrogen", 28], ["oxygen", 32], ["argon", 40], ["carbon dioxide", 44], ["krypton", 84], ["xenon", 131]] as const;
/** Colder than this they turn liquid or solid at normal pressure, so no problem may speak of them as a gas there. */
const BOILS: Record<string, number> = { hydrogen: 20, helium: 4, methane: 112, neon: 27, nitrogen: 77, oxygen: 90, argon: 87, "carbon dioxide": 195, krypton: 120, xenon: 165 };
/** Gases whose atoms fly alone. */
const SINGLE: string[] = ["helium", "neon", "argon", "krypton", "xenon"];
/** What is left of a crowd after a climb that costs so many kT: many thin slices, and each one takes its small share. */
const climb = (cost: number) => { const s = cost / 8000; let n = 1; for (let i = 0; i < 4000; i++) n *= (1 - s) / (1 + s); return n; };
/** Climbs in slices until half is left, and says how high that is. The weight of one molecule is in newtons. */
const halfway = (weight: number, T: number) => {
  const d = (k * T) / weight / 2000, keep = (1 - 1 / 4000) / (1 + 1 / 4000);
  let n = 1, h = 0;
  while (n * keep > 0.5) { n *= keep; h += d; }
  return h + (d * (n - 0.5)) / (n - n * keep);
};
/** The same problem with answers to choose from. */
const choose = (made: Made, say: (value: number) => string): Made => ({
  ...made, typed: undefined, right: { ...made.right, text: say(made.right.value as number) }, wrong: made.wrong.map((w) => ({ ...w, text: say(w.value as number) })),
});
/** A worked-out value, always with three digits that count. */
const n3 = (x: number, digits = 3) => num(round(x, digits), digits);
/** The same below a fraction bar, in brackets if it is a product. */
const under = (x: number, digits = 3) => (n3(x, digits).includes("×") ? `(${n3(x, digits)})` : n3(x, digits));
/** e to a power that is written with its digits. */
const e = (x: number) => (Number.isInteger(x) ? `e${raised(x)}` : `e^(${num(x)})`);

/** Still gas in real places: the gas, its mass in units, its temperature, the height in km that halves it, and the pull of gravity. */
const WORLDS = [["On the Earth", "nitrogen", 28, 285, 6, 9.8], ["On Mars", "carbon dioxide", 44, 210, 7.4, 3.7], ["On Titan, a cold moon of Saturn", "nitrogen", 28, 94, 14.3, 1.35], ["High up on Jupiter", "hydrogen", 2, 165, 19.2, 24.8]] as const;

const ideas: Idea[] = [
  {
    id: "same-share", name: "Every step up takes the same share",
    spot: "Something thins out with height: air, one gas in a mixture, grains in a drop of water. You are asked how much is left, how high it is, or how heavy the pieces are.",
    teach: [
      "Imagine a crowd on a staircase without end. On every landing each person flips a coin. Heads goes on up, tails goes home. If 800 start, about 400 pass the first landing, 200 the second, 100 the third. Nobody has decided that the crowd ends at a certain floor. It only gets thinner, always by the same factor.",
      "The air does the same, and it has a reason. The air at any height carries what is above it. Climb a little, and you have left the weight of one thin slice below you. Where the air is thin, that slice is light too. So each slice takes away the same share, not the same amount.",
      "How far apart are the landings? That is a contest between heat and weight. One kT is what heat has to give, and m g is what one molecule pays for each meter. So kT/(m g) meters leave 37 percent, and 0.69 times as many meters leave one half. A molecule twice as heavy has its landings twice as close together. Gas twice as hot has them twice as far apart.",
    ],
    see: {
      demo: { plot: "barometer" },
      guess: "At 280 K the air is down to a half at 5.7 km. How much will be left at 11.4 km: nothing, or something? And if you set 400 K instead of 200 K, how do the two halving heights compare?",
      saw: "At 11.4 km a quarter is left, and at 17.1 km an eighth. The curve comes close to zero but never reaches it. At 200 K the pressure halves every 4.1 km and at 400 K every 8.1 km, so twice the temperature makes everything twice as high.",
    },
    plan: [
      "Find the height that halves it, or get it from kT and m g.",
      "Ask how many of these heights fit into the climb.",
      "Multiply by ½ once for each of them. Never subtract.",
      "For another gas, temperature or planet: does m g grow or kT? A heavier molecule brings the halves closer together, heat spreads them out.",
    ],
    say: {
      ask: "Where does the atmosphere end?",
      points: ["It has no edge", "Every few kilometers half of what is left goes", "It loses a share because a slice of thin air weighs less", "So it only gets thinner and thinner"],
      model: "It does not end anywhere. About every 5 or 6 km half of the air that is left is gone, then half of that, and so on. That is because climbing takes away the weight of the air you leave below, and where the air is thin that is little. So it gets thinner and thinner, but there is no height at which it stops.",
    },
    step: "Weigh one thin slice",
    before: { lesson: "gases", what: "what pressure is, and why P = n k T" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [what, unit, sizes, word] = r.pick([
          ["In a tall column of still air the pressure", "km", [5, 5.5, 6], "The pressure"],
          ["On a distant planet the pressure of the still air", "km", [4, 7, 8, 9, 12, 15, 20], "The pressure"],
          ["In a drop of water under a microscope the number of floating resin grains", "thousandths of a millimeter", [10, 15, 20, 25, 30, 40], "The number of grains"],
          ["In a deep, still shaft the amount of a very heavy gas", "km", [0.5, 1, 1.2, 1.5], "The amount of gas"],
        ] as const);
        const H = r.pick(sizes), n = r.int(2, 5), left = 100 / 2 ** n, up = n * H;
        const whole = word.replace("The", "the"), halves = Array.from({ length: n }, (_, i) => num(100 / 2 ** (i + 1))).join(", then ");
        if (r.chance(0.5)) {
          const made: Made = {
            question: `${what} falls to one half every ${H} ${unit} of height. What percent of ${whole} at the bottom is left ${num(up)} ${unit} up?`,
            right: { value: left, why: `${num(up)} / ${H} = ${n} halvings: ${halves} percent.` },
            wrong: [
              { value: 100 - left, why: `That share is gone. The question asks for what is left.`, mistake: "stopped-early", work: [`100 − ${num(left)} = ${num(100 - left)}`] },
              { value: left * 2, why: `You halved ${n === 2 ? "once" : n === 3 ? "twice" : `${n - 1} times`}. In ${num(up)} ${unit} there is room for ${n} halvings.`, mistake: "miscounted", work: [`100 / 2^${n - 1} = ${num(left * 2)}`] },
              { value: 100 / (2 * n), why: `You divided by 2 × ${n}. But each halving divides again by 2, and that makes 2^${n} = ${2 ** n}.`, mistake: "cost-counts-evenly", work: [`100 / (2 × ${n}) = ${num(100 / (2 * n))}`] },
              { value: 0, why: "You took away 50 of the 100 at every step. But each step takes half of what is still there.", mistake: "same-amount", work: ["100 − 50 − 50 = 0"] },
            ],
            typed: { unit: "%", hint: `How many times does ${H} fit into ${num(up)}? Halve that many times.` },
            solution: [`${num(up)} ${unit} are ${n} steps of ${H}.`, `Each step leaves half of what was there: 100, then ${halves}.`, `So ${num(left)} percent is left.`],
            sense: "There is still something left, as there always is. Halving never comes to zero.",
            proof: () => { let share = 100; const thin = Math.LN2 / 1000 / 2; for (let i = 0; i < n * 1000; i++) share *= (1 - thin) / (1 + thin); return share; },
          };
          return n <= 4 && r.chance(0.4) ? choose(made, (v) => `${num(v)}%`) : made;
        }
        return {
          question: `${what} falls to one half every ${H} ${unit} of height. How high must you go until only ${num(left)} percent of ${whole} at the bottom is left?`,
          right: { value: up, why: `100 has to be halved ${n} times to give ${num(left)}, and ${n} × ${H} = ${num(up)} ${unit}.` },
          wrong: [
            { value: 2 ** n * H, why: `${num(left)} percent is 1/${2 ** n}, that is right. But this takes only ${n} halvings, because 2^${n} = ${2 ** n}.`, mistake: "cost-counts-evenly", work: [`100 / ${num(left)} = ${2 ** n}`, `${2 ** n} × ${H} = ${num(2 ** n * H)}`] },
            { value: (2 - left / 50) * H, why: `You let every ${H} ${unit} take 50 of the 100. The second step takes only half as much as the first.`, mistake: "same-amount", work: [`100 − ${num(left)} = ${num(100 - left)}`, `${num(100 - left)} / 50 × ${H} = ${num((2 - left / 50) * H)}`] },
            { value: (n - 1) * H, why: `That is one halving too few. There ${num(2 * left)} percent is left.`, mistake: "miscounted", work: [`${n - 1} × ${H} = ${num((n - 1) * H)}`] },
          ],
          typed: { unit, hint: `Halve 100 again and again until you get ${num(left)}. How many times was that?` },
          solution: [`Halve until you get there: 100, then ${halves}. That is ${n} times.`, `Each halving takes ${H} ${unit}, so the height is ${n} × ${H} = ${num(up)} ${unit}.`],
          sense: `${word} never reaches zero. It takes one more step of the same size for every further half.`,
          proof: () => solve((h) => 100 * climb((Math.LN2 * h) / H) - left, 0, 10 * H),
        };
      }
      if (level === 2) {
        const [place, gas, M, T, H, pull] = r.pick(WORLDS), kind = r.int(0, 2);
        if (kind === 0) {
          const [other, M2] = r.pick(GASES.filter(([name]) => name !== gas && BOILS[name] <= T)), value = (H * M) / M2;
          return {
            question: `${place}, still ${gas} thins to one half every ${H} km. Its molecules have a mass of ${M} units. In how many km would ${other} thin to one half in the same place? Its ${SINGLE.includes(other) ? "atoms" : "molecules"} have ${M2} units.`,
            right: { value, why: `Mass times height must come out the same: ${H} × ${M} / ${M2} = ${num(value)} km.` },
            wrong: [
              { value: (H * M2) / M, why: `You turned the ratio over. ${M2 > M ? "The heavier gas pays more for each meter, so it must thin out sooner." : "The lighter gas pays less for each meter, so it must reach higher."}`, mistake: "upside-down", work: [`${H} × ${M2} / ${M} = ${num((H * M2) / M)} km`] },
              { value: H * Math.sqrt(M / M2), why: "The root of the mass belongs to the speed. The cost of climbing is m g h, with the plain mass.", mistake: "lost-square", work: [`${H} × √(${M} / ${M2}) = ${num(H * Math.sqrt(M / M2))} km`] },
              { value: H, why: "You left out the mass. In still air every gas makes its own atmosphere, as if the others were not there.", mistake: "miscounted", work: [`The same ${H} km for every gas`] },
            ],
            typed: { unit: "km", hint: "Half is left when m g h has reached a certain number of kT. T and g are the same. What must happen to h when m changes?" },
            solution: ["One half is left where the cost m g h has grown to 0.69 kT. That holds for every gas.", `T and g are the same here, so m times h must be the same: ${M} × ${H} = ${M2} × h.`, `So h = ${num(M * H)} / ${M2} = ${num(value)} km.`],
            sense: `${M2 > M ? "Heavier, so it stays lower down." : "Lighter, so it reaches higher."} In a real atmosphere wind stirs the gases, and they sort themselves only very high up.`,
            proof: () => (H * halfway(M2 * UNIT * pull, T)) / halfway(M * UNIT * pull, T),
          };
        }
        if (kind === 1) {
          const celsius = place === "On the Earth" && r.chance(0.6), T1 = celsius ? 280 : T, H1 = celsius ? 5.9 : H, T2 = celsius ? r.pick([350, 420, 490, 560, 210, 224, 240]) : round(T * r.pick([0.75, 0.8, 0.9, 1.2, 1.25, 1.3, 1.4]), 3);
          const show = (t: number) => (celsius ? `${num(t - 273)} °C` : `${num(t)} K`), value = (H1 * T2) / T1;
          if (T2 < BOILS[gas]) return null;
          return {
            question: `${place}, still ${gas} at ${show(T1)} thins to one half every ${H1} km. In how many km would it thin to one half at ${show(T2)}?`,
            right: { value, why: `The height goes with the absolute temperature: ${H1} × ${T2} / ${T1} = ${num(value)} km.` },
            wrong: [
              ...(celsius ? [{ value: (H1 * (T2 - 273)) / (T1 - 273), why: "You took the ratio of the degrees Celsius. kT counts from absolute zero, so add 273 to both first.", mistake: "units-mixed", work: [`${H1} × ${T2 - 273 < 0 ? `(${num(T2 - 273)})` : T2 - 273} / ${T1 - 273} = ${num((H1 * (T2 - 273)) / (T1 - 273))} km`] }] : []),
              { value: (H1 * T1) / T2, why: `You turned the ratio over. ${T2 > T1 ? "Warmer gas has more to spend, so it must reach higher." : "Colder gas has less to spend, so it must stay lower."}`, mistake: "upside-down", work: [`${H1} × ${T1} / ${T2} = ${num((H1 * T1) / T2)} km`] },
              { value: H1 * Math.sqrt(T2 / T1), why: "The root of the temperature belongs to the speed. The height goes with kT itself.", mistake: "lost-square", work: [`${H1} × √(${T2} / ${T1}) = ${num(H1 * Math.sqrt(T2 / T1))} km`] },
              { value: H1 * (T2 / T1) ** 2, why: "You used the ratio twice. The height goes with kT, and not with its square.", mistake: "lost-square", work: [`${H1} × (${T2} / ${T1})² = ${num(H1 * (T2 / T1) ** 2)} km`] },
            ],
            typed: { unit: "km", hint: `Half is left when m g h is a fixed part of kT.${celsius ? " And T counts from absolute zero." : ""}` },
            solution: [...(celsius ? [`Count from absolute zero: ${show(T1)} is ${T1} K, and ${show(T2)} is ${T2} K.`] : []), "One half is left where m g h is 0.69 kT. The weight m g stays the same, so h goes with T.", `The temperature changes by the factor ${T2} / ${T1} = ${num(T2 / T1)}.`, `So h = ${H1} × ${T2} / ${T1} = ${num(value)} km.`],
            sense: T2 > T1 ? "Warm gas is more spread out, so it thins out more slowly with height." : "Cold gas lies closer together, so it thins out faster with height.",
            proof: () => (H1 * halfway(M * UNIT * pull, T2)) / halfway(M * UNIT * pull, T1),
          };
        }
        const size = r.pick([20, 24, 30, 32, 40, 48, 60, 64, 80]), f = r.pick([2, 1.2, 0.5, 1.5]), value = size / f ** 3, stuff = r.pick(["resin", "plastic", "glass"]), who = r.pick(PEOPLE);
        const times = f === 0.5 ? "half" : `${f} times`, weight = 1e-16;
        return {
          question: `${who} watches tiny balls of ${stuff} in a drop of water. Their number halves every ${size} thousandths of a millimeter of height. Now ${who} takes balls of the same ${stuff} with ${times} the radius. In how many thousandths of a millimeter does their number halve?`,
          right: { value, why: `The weight grows with the cube of the radius, by ${f}³ = ${num(f ** 3)}. So the height is ${size} / ${num(f ** 3)} = ${num(value)}.` },
          wrong: [
            { value: size / f, why: `You divided by the radius. But a ball with ${times} the radius has ${num(f ** 3)} times the weight, because it is ${f > 1 ? "wider" : "narrower"} in all three directions.`, mistake: "lost-square", work: [`${size} / ${f} = ${num(size / f)}`] },
            { value: size / f ** 2, why: "The square of the radius gives the surface. The weight goes with the volume, and that is the cube.", mistake: "lost-square", work: [`${size} / ${f}² = ${num(size / f ** 2)}`] },
            { value: size * f ** 3, why: `You turned it over. ${f > 1 ? "Heavier balls must stay closer to the bottom." : "Lighter balls must reach higher."}`, mistake: "upside-down", work: [`${size} × ${num(f ** 3)} = ${num(size * f ** 3)}`] },
          ],
          typed: { unit: "thousandths of a mm", hint: "How does the weight of a ball change with its radius? And how does the height go with the weight?" },
          solution: [`A ball with ${times} the radius has ${times} the length, the width and the height. Its volume and its weight change by ${f} × ${f} × ${f} = ${num(f ** 3)}.`, "The water carries a part of each ball, but that part changes by the same factor.", "One half is left where weight times height is 0.69 kT. So the height changes the other way.", `${size} / ${num(f ** 3)} = ${num(value)} thousandths of a millimeter.`],
          sense: "For this reason the experiment needs grains that are very equal in size. A small difference in the radius shows at once.",
          proof: () => (size * halfway(weight * f * f * f, 293)) / halfway(weight, 293),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const H = r.pick([8, 10, 12, 15, 18, 20, 25, 30, 40, 50]), t = r.pick([7, 12, 17, 20, 22, 27]), T = t + 273, w = ((k * T * Math.LN2) / (H * 1e-6)) * 1e16, kT = round(k * T * 1e21);
        const [thing, where] = r.pick([["grains of resin", "water"], ["balls of plastic", "water"], ["specks of clay", "water"], ["tiny glass balls", "alcohol"]] as const);
        return {
          question: `Under a microscope the number of ${thing} in a drop of ${where} at ${t} °C halves every ${H} thousandths of a millimeter of height. How much does one of them weigh in the ${where}? (k = 1.38 × 10⁻²³ J/K)`,
          right: { value: w, why: `Half is left where weight × height = 0.693 kT. So the weight is 0.693 × ${kT} × 10⁻²¹ J divided by ${H} × 10⁻⁶ m.` },
          wrong: [
            { value: w / Math.LN2, why: "At a cost of one whole kT only 37 percent is left. For one half the cost is 0.693 kT.", mistake: "miscounted", work: [`${kT} × 10⁻²¹ / (${H} × 10⁻⁶) = ${n3(w / Math.LN2)} × 10⁻¹⁶ N`] },
            { value: (w / Math.LN2) * 0.5, why: "You set the cost to half a kT, as if the crowd shrank evenly. It shrinks as a power of e, and that is down to one half at 0.693 kT.", mistake: "same-amount", work: [`0.5 × ${kT} × 10⁻²¹ / (${H} × 10⁻⁶) = ${num((w / Math.LN2) * 0.5)} × 10⁻¹⁶ N`] },
            { value: (w * t) / T, why: `You used ${t} for the temperature. kT counts from absolute zero, and there it is ${T} K.`, mistake: "units-mixed", work: [`0.693 × 1.38 × 10⁻²³ × ${t} / (${H} × 10⁻⁶) = ${num((w * t) / T)} × 10⁻¹⁶ N`] },
          ],
          typed: { unit: "× 10⁻¹⁶ N", hint: "At the height that leaves one half, the cost of the climb, weight times height, is 0.693 kT." },
          solution: [`The number falls as e^(−U/(k T)), and U is the weight in ${where} times the height.`, "One half is left when the power is −0.693, because e^(−0.693) = ½. So weight × height = 0.693 kT.", `kT = 1.38 × 10⁻²³ × ${T} = ${kT} × 10⁻²¹ J.`, `Weight = 0.693 × ${kT} × 10⁻²¹ J / (${H} × 10⁻⁶ m) = ${num(w)} × 10⁻¹⁶ N.`],
          sense: "No scale with a pan could weigh such a grain. Turned around, this experiment was one of the first ways to find k and to count atoms.",
          proof: () => solve((x) => halfway(x * 1e-16, T) - H * 1e-6, w / 9, w * 9),
        };
      }
      if (kind === 1) {
        const [a, Ha, b, Hb] = r.pick([["nitrogen", 6, "helium", 42], ["argon", 4.2, "helium", 42], ["carbon dioxide", 3.8, "neon", 8.4], ["nitrogen", 6, "neon", 8.4], ["krypton", 2, "neon", 8.4], ["oxygen", 5.3, "methane", 10.5], ["krypton", 2, "nitrogen", 6], ["argon", 4.2, "methane", 10.5]] as const);
        const j = r.int(2, 7), value = j / (1 / Ha - 1 / Hb);
        return {
          question: `In a very tall column of still gas at 285 K there is ${2 ** j} times as much ${a} as ${b} at the bottom. The ${a} halves every ${Ha} km, the ${b} every ${Hb} km. How high up are there equally many molecules of both?`,
          right: { value, why: `Per km the ratio halves 1/${Ha} − 1/${Hb} times. It has to halve ${j} times, and that takes ${num(value)} km.` },
          wrong: [
            { value: j * Ha, why: `You let only the ${a} thin out. The ${b} gets thinner on the way up as well, so it takes longer until they meet.`, mistake: "miscounted", work: [`${2 ** j} = 2^${j}`, `${j} × ${Ha} = ${num(j * Ha)} km`] },
            { value: 2 ** j / (1 / Ha - 1 / Hb), why: `${2 ** j} times as much is only ${j} halvings away, not ${2 ** j}.`, mistake: "cost-counts-evenly", work: [`${2 ** j} / (1/${Ha} − 1/${Hb}) = ${num(2 ** j / (1 / Ha - 1 / Hb))} km`] },
            { value: j / (1 / Ha + 1 / Hb), why: `You added the two. But the ${b} thins out too, and that helps the ${a} to stay ahead. So take the difference.`, mistake: "upside-down", work: [`${j} / (1/${Ha} + 1/${Hb}) = ${num(j / (1 / Ha + 1 / Hb))} km`] },
          ],
          typed: { unit: "km", hint: `In each km the ${a} is halved 1/${Ha} times and the ${b} 1/${Hb} times. How often is their ratio halved in each km?` },
          solution: [
            `${2 ** j} is 2^${j}. So the ratio of the two has to be halved ${j} times.`,
            `After h km the ${a} has been halved h/${Ha} times, and the ${b} h/${Hb} times.`,
            `The ratio is halved by the difference: h × (1/${Ha} − 1/${Hb}) = h × ${num(1 / Ha - 1 / Hb, 4)}.`,
            `Set this equal to ${j}: h = ${j} / ${num(1 / Ha - 1 / Hb, 4)} = ${num(value)} km.`,
          ],
          sense: `It is more than ${num(j * Ha)} km, the answer if the ${b} did not thin out at all. In this way the light gases win very high up.`,
          proof: () => { const d = value / 4000; let A = 2 ** j, B = 1, h = 0; while (A > B && h < 1e4) { const [p, q] = [(Math.LN2 * d) / Ha / 2, (Math.LN2 * d) / Hb / 2]; A *= (1 - p) / (1 + p); B *= (1 - q) / (1 + q); h += d; } return h; },
        };
      }
      const [place, gas, M, T, , pull] = r.pick(WORLDS), h = r.pick([3, 4, 5, 8, 10, 12, 15, 18, 20, 22, 25, 30, 40]), scale = (k * T) / (M * UNIT * pull) / 1000, x = h / scale, left = 100 * Math.exp(-x);
      if (x < 0.3 || x > 2.4) return null;
      return {
        question: `${place}, let still ${gas} have ${T} K at every height. One molecule has a mass of ${n3(M * UNIT)} kg, and gravity is ${pull} m/s². What percent of the amount at the ${place.startsWith("High") ? `starting point is left ${h} km farther up` : `ground is left ${h} km up`}? (k = 1.38 × 10⁻²³ J/K)`,
        right: { value: left, why: `The climb costs m g h = ${num(x, 4)} kT, and ${e(-round(x, 4))} is ${num(left)} percent.` },
        wrong: [
          { value: 100 * 0.5 ** x, why: "One whole kT leaves 37 percent, not one half. The factor for each kT is 1/e.", mistake: "miscounted", work: [`½^${num(x, 4)} = ${num(0.5 ** x)}, or ${num(100 * 0.5 ** x)}%`] },
          ...(x < 0.95 ? [{ value: 100 * (1 - x), why: "You took away the same amount for every meter. But the higher you are, the less there is to lose.", mistake: "same-amount", work: [`100 − ${num(100 * x, 4)} = ${num(100 * (1 - x))}%`] }] : [{ value: 100 / x, why: `You divided by ${num(x)}. The cost belongs in the power of e.`, mistake: "cost-counts-evenly", work: [`100 / ${num(x)} = ${num(100 / x)}%`] }]),
          { value: 100 - left, why: "That share is gone. The question asks for what is left.", mistake: "stopped-early", work: [`100 − ${num(left, 4)} = ${num(100 - left)}%`] },
          { value: 100 * Math.exp(-1 / x), why: "You divided kT by the cost. More height must give a larger number in the power.", mistake: "upside-down", work: [`k T/(m g h) = ${num(1 / x, 4)}`, `${e(-round(1 / x, 4))} = ${num(Math.exp(-1 / x))}, or ${num(100 * Math.exp(-1 / x))}%`] },
        ],
        typed: { unit: "%", hint: "First the cost of the climb for one molecule, m g h. Then divide it by kT. Then e to the power of minus that number." },
        solution: [
          `The cost for one molecule is m g h = ${n3(M * UNIT)} × ${pull} × ${num(h * 1000)} = ${n3(M * UNIT * pull * h * 1000, 4)} J.`,
          `The budget is kT = 1.38 × 10⁻²³ × ${T} = ${n3(k * T, 4)} J.`,
          `The cost is ${n3(M * UNIT * pull * h * 1000, 4)} / ${under(k * T, 4)} = ${num(x, 4)} kT.`,
          `What is left is ${e(-round(x, 4))} = ${num(left / 100)}, or ${num(left)} percent.`,
        ],
        sense: `One kT pays for ${num(scale)} km here, and that leaves 37 percent. ${h} km is ${x > 1 ? "more, so less is left" : "less, so more is left"}.`,
        proof: () => 100 * climb((M * UNIT * pull * h * 1000) / (k * T)),
      };
    },
  },
  {
    id: "cost-against-kt", name: "The cost against kT",
    spot: "A place or a state costs energy, and you are asked how many times rarer or more common it is. Or the crowding is known, and the cost or the temperature is asked.",
    teach: [
      "Give each of 1,000 people one coin. Now let them play all evening: again and again somebody picked by chance hands a coin to somebody else picked by chance. In the end the coins are far from even. About 500 people have none, 250 have one, 125 have two, and so on. Each further coin is half as common as the one before, because it needs one more piece of luck.",
      "Molecules play this game with energy, and every hit is one move. The average purse is about kT. To hold one kT more, a molecule must be e = 2.72 times as lucky. Two more: 2.72 × 2.72. Three more: 2.72 × 2.72 × 2.72, about 20.",
      "So first write the cost as a number of kT, U/(k T). Then the crowd at that place, compared with a place that costs nothing, is e^(−U/(k T)). A place that is cheaper instead of costlier has more: the same power without the minus.",
      "This power is very sensitive. Something that costs 20 kT is as rare as one in half a billion. Warm it up by a tenth, so that it costs only a little over 18 kT, and it is six times as common.",
    ],
    see: {
      demo: { plot: "ladder" },
      guess: "Each step of the graph is a state that costs one lump more than the step before. With kT as large as one lump, the second step holds 23% and the first 63%. That is 0.37 times as much. Make kT half as large, 0.5. Will the second step then hold half as much, compared with the first?",
      saw: "It is much less than half. Now the second step has 12% and the first 86%, which is 0.14 times as much. The cost has gone from 1 kT to 2 kT, so the factor 0.37 stands there twice: 0.37 × 0.37 = 0.14.",
    },
    plan: [
      "How much more does this place cost than the other? Is it costlier or cheaper?",
      "Bring the cost and kT into the same unit, with T in kelvins.",
      "Divide: the cost is so many kT.",
      "Raise e to that power. Costlier means rarer, cheaper means more crowded.",
    ],
    say: {
      ask: "Why can a reaction go twice as fast when it gets only 10 degrees warmer? That is just 3 percent more heat in each molecule.",
      points: ["Only a few molecules have the energy it needs", "It costs many times kT", "The cost stands in the power of e", "A small change of kT changes that power by a lot"],
      model: "The average molecule hardly notices the 10 degrees. But the reaction is made by the rare ones that have perhaps 20 times kT. How rare they are is e to the power of minus 20. With 3 percent more kT the same energy is only a little over 19 kT, and e to the power of minus 19.4 is nearly twice as much. So there are nearly twice as many of them.",
    },
    step: "Any force, not just gravity",
    before: { lesson: "algebra", what: "what a power is, and where the number e comes from" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const c = r.pick([1.5, 2, 2.5, 3, 3.5, 4, 5, 6]), f = Math.exp(c), kind = r.int(0, 3);
        if (kind === 3) {
          const q = r.pick([2, 3, 4, 5, 6, 8, 10, 12]), n = r.pick([2, 2, 3]), word = n === 2 ? "twice" : "three times";
          const [story, cheap] = r.pick([["Fine grains gather at the bottom of a drop of water. A little higher up", "at the bottom"], ["Cold atoms are caught in a trap made of light. Near its rim", "in the middle of the trap"], ["Molecules gather at a wall that attracts them. A little away from it", "at the wall"], ["Heavy molecules gather at the edge of a fast spinning drum. Farther in", "at the edge"]] as const);
          return {
            question: `${story} they are ${q} times rarer, because it costs them energy to be there. At another place, just as warm, it costs them ${word} as much. How many times rarer are they there than ${cheap}?`,
            right: { value: q ** n, why: `The costs add, so the factors multiply: ${Array(n).fill(q).join(" × ")} = ${num(q ** n)}.` },
            wrong: [
              { value: q * n, why: `You let the rareness grow evenly with the cost. But the second part of the cost thins out what the first has left.`, mistake: "cost-counts-evenly", work: [`${n} × ${q} = ${n * q}`] },
              { value: q, why: "That is the factor for the cost taken once. A costlier place must be rarer still.", mistake: "stopped-early", work: [`${q} times, as before`] },
              { value: q ** (n + 1), why: `You used the factor ${n + 1} times. The cost is only ${word} as large.`, mistake: "miscounted", work: [`${Array(n + 1).fill(q).join(" × ")} = ${num(q ** (n + 1))}`] },
            ],
            typed: { unit: "times", hint: `Go there in ${n} equal steps. What does each step do to the crowd?` },
            solution: [`Think of the way there as ${n} steps that all cost the same, as much as the first place did.`, `The first step leaves 1/${q} of the crowd, and every further step leaves 1/${q} of that.`, `So they are ${Array(n).fill(q).join(" × ")} = ${num(q ** n)} times rarer.`],
            sense: "Costs add up, chances multiply. This holds for any force and any temperature.",
            proof: () => 1 / climb(n * solve((x) => 1 / climb(x) - q, 0, 5)),
          };
        }
        const [story, up, who = "molecules"] = r.pick([
          [`It costs a molecule ${c} kT more to be in the upper part of a trap than at its bottom.`, "in the upper part than at the bottom"],
          [`Charged atoms in water are pushed away from a wall. Close to the wall their energy is ${c} kT higher than far from it.`, "close to the wall than far from it", "charged atoms"],
          [`In still air a molecule needs ${c} kT to climb from the ground to a certain height.`, "at this height than at the ground"],
          [`In a spinning drum a heavy molecule needs ${c} kT to get from the rim to the middle.`, "in the middle than at the rim", "heavy molecules"],
          [`A molecule can be in two shapes. The bent one costs ${c} kT more than the straight one.`, "in the bent shape than in the straight one"],
          [`To sit in a narrow pore costs a molecule ${c} kT more than to be outside.`, "in the pore than outside, at places of the same size"],
        ] as const);
        const cheaper = kind === 1;
        return {
          question: cheaper ? `Molecules are drawn to one spot, where each of them has ${c} kT less energy than elsewhere in the gas. How many times as crowded as elsewhere is this spot?` : `${story} How many times rarer are ${who} ${up}?`,
          right: { value: f, why: `The factor is e for each kT: 2.718^${c} = ${num(f)}.` },
          wrong: [
            { value: c, why: `The cost is ${c} kT, but the crowd does not change evenly with it. There is a factor of 2.718 for each kT.`, mistake: "cost-counts-evenly", work: [`${c} kT, so ${c} times`] },
            { value: Math.E * c, why: `You multiplied 2.718 by ${c}. It has to be raised to the power ${c}.`, mistake: "cost-counts-evenly", work: [`2.718 × ${c} = ${num(Math.E * c)}`] },
            { value: 1 / f, why: cheaper ? "That is the factor for a place that costs more. This spot is cheaper, so there must be more molecules." : "That is how much is left there, compared with the cheap place. How many times rarer is the other way around.", mistake: "upside-down", work: [`${e(-c)} = ${num(1 / f)}`] },
            { value: f / Math.E, why: "That is one factor of e too few.", mistake: "miscounted", work: [`2.718^${c - 1} = ${num(f / Math.E)}`] },
          ],
          typed: { unit: "times", hint: `There is one factor of 2.718 for each kT, and here there are ${c} of them.` },
          solution: ["By Boltzmann's law the crowd goes as e to the power of minus the energy, counted in kT.", `The two places differ by ${c} kT, so the crowds differ by the factor 2.718^${c} = ${num(f)}.`, cheaper ? "The spot is cheaper, so it is the more crowded one." : "The place that costs more has fewer."],
          sense: `At 1 kT the factor is 2.7, and at 10 kT it is already 22,000.`,
          proof: () => 1 / climb(c),
        };
      }
      if (level === 2) {
        const E = r.pick([0.03, 0.04, 0.05, 0.06, 0.08, 0.1, 0.12, 0.15, 0.2]), t = r.pick([-73, -23, 7, 17, 27, 37, 57, 77, 127, 227]), T = t + 273, kT = K_EV * T, x = E / kT, f = Math.exp(x), below = r.chance(0.35);
        if (x < 0.8 || x > 6.2) return null;
        const [story, ask, cheap] = r.pick([
          ["A molecule can lie in a groove of a metal surface or on top of a ridge. The ridge costs it", "are molecules on a ridge than in an equally large groove", false],
          ["Charged atoms in water keep away from a wall with a charge like their own. Close to it their energy is higher by", "are they close to the wall than far away", false],
          ["The bent shape of a molecule costs more energy than the straight one. The difference is", "is the bent shape than the straight one", false],
          ["Two gas molecules attract each other. At the best distance their energy is lower by", "is this distance than chance alone would make it", true],
          ["Charged atoms in water are drawn to a wall with the opposite charge. Close to it their energy is lower by", "are they close to the wall than far away", true],
          ["Gas molecules are attracted by the surface of a crystal. Close to it their energy is lower by", "are they there than farther out, in a layer of the same thickness", true],
        ] as const);
        if (story.includes("water") && (t < 1 || t > 99)) return null;
        const made: Made = {
          question: `${story} ${E} electronvolts. At ${num(t)} °C, how many times ${cheap ? "more common" : "rarer"} ${ask}? (k = 8.62 × 10⁻⁵ eV/K)`,
          right: { value: f, why: `kT is ${n3(kT, 4)} eV, so the difference is ${num(x, 4)} kT, and ${e(round(x, 4))} = ${num(f)}.` },
          wrong: [
            { value: x, why: `${num(x)} is the ${cheap ? "gain" : "cost"} counted in kT. The crowd changes by e to this power.`, mistake: "cost-counts-evenly", work: [`${E} / ${under(kT, 4)} = ${num(x)}`] },
            { value: Math.exp(x / 1.5), why: "You divided by 3/2 kT, the average energy of motion. In Boltzmann's law a single kT stands below.", mistake: "miscounted", work: [`${E} / (1.5 × ${n3(kT, 4)}) = ${num(x / 1.5, 4)}`, `${e(round(x / 1.5, 4))} = ${num(Math.exp(x / 1.5))}`] },
            { value: Math.exp(1 / x), why: `You turned the fraction over. ${cheap ? "A deeper valley" : "A higher cost"} must make the difference larger, not smaller.`, mistake: "upside-down", work: [`${n3(kT, 4)} / ${E} = ${n3(1 / x)}`, `${e(round(1 / x, 3))} = ${num(Math.exp(1 / x))}`] },
            { value: Math.exp(2 * x), why: "You divided by ½ kT, the share of one way to move. In Boltzmann's law a whole kT stands below.", mistake: "miscounted", work: [`${E} / (½ × ${n3(kT, 4)}) = ${num(2 * x, 4)}`, `${e(round(2 * x, 4))} = ${num(Math.exp(2 * x))}`] },
            ...(t >= 77 ? [{ value: Math.exp(E / (K_EV * t)), why: `You put ${t} into kT. It counts from absolute zero, and there it is ${T} K.`, mistake: "units-mixed", work: [`8.62 × 10⁻⁵ × ${t} = ${num(K_EV * t, 4)} eV`, `${E} / ${num(K_EV * t, 4)} = ${num(E / (K_EV * t), 4)}`, `${e(round(E / (K_EV * t), 4))} = ${num(Math.exp(E / (K_EV * t)))}`] }] : []),
          ],
          typed: { unit: "times", hint: "First turn the temperature into kelvins and find kT in electronvolts. Then see how many kT the energy is." },
          solution: [`From absolute zero, ${num(t)} °C is ${T} K.`, `kT = 8.62 × 10⁻⁵ × ${T} = ${n3(kT, 4)} eV.`, `The energy differs by ${E} / ${under(kT, 4)} = ${num(x, 4)} kT.`, `So the crowds differ by the factor ${e(round(x, 4))} = ${num(f)}. The place with the lower energy has more.`],
          sense: `In a warm room kT is about 0.025 eV. ${x > 3 ? `So ${E} eV is a lot for a molecule, and the difference is large.` : x > 1.5 ? `So ${E} eV is only a few kT, and that is enough to be noticed.` : `So ${E} eV is only about one kT, and even the costly place is well filled.`}`,
          proof: () => 1 / climb((E * CHARGE) / (k * T)),
        };
        if (x <= 2.6 && !below) return made;
        return choose({ ...made, wrong: [made.wrong[0], ...r.shuffle(made.wrong.slice(1).filter((w) => (w.value as number) < 1e6))] }, (v) => `${num(v)} times`);
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const p = r.pick([4, 5, 6, 8, 9, 10]), T1 = r.pick([240, 280, 300, 320, 400]), ratio = r.pick([1.1, 1.2, 1.25, 4 / 3, 1.5, 2]), T2 = T1 * ratio, more = 10 ** (p - p / ratio);
        if (!Number.isInteger(T2) || more > 1e5) return null;
        const story = r.pick(["find the energy to break loose from a surface", "find the energy that a certain reaction needs", "be found in a state that costs much energy", "find enough energy to jump to the next place in a crystal"]);
        const say = (v: number) => `${v >= 1000 ? round(v).toLocaleString("en-US") : num(round(v))} times`, less = num(p / ratio, 4), rest = num(p - p / ratio, 4), now = num(round(10 ** (p / ratio)));
        return choose({
          question: `At ${T1} K only one molecule in 10${raised(p)} can ${story}. At ${T2} K, how many times as many of them can?`,
          right: { value: more, why: `The same energy counts for fewer kT, so the power of ten shrinks from ${p} to ${less}. That makes 10 to the power ${rest}, or ${num(more)} times as many.` },
          wrong: r.shuffle([
            { value: ratio, why: "You let the number grow with the temperature. But the temperature stands in the power, and there a little does a lot.", mistake: "cost-counts-evenly", work: [`${T2} / ${T1} = ${num(ratio)}`] },
            { value: 10 ** (p / ratio), why: `Now it is one in ${now}. The question asks how many times more common that is than before.`, mistake: "stopped-early", work: [`${p} × ${T1} / ${T2} = ${less}`, `10 to the power ${less} is ${now}`] },
            // "1 times" would give itself away.
            ...(Math.abs(p - p / ratio - 1) < 1e-9 ? [] : [{ value: p - p / ratio, why: `The power of ten has shrunk by ${rest}. The number itself changes by 10 to this power.`, mistake: "stopped-early", work: [`${p} × ${T1} / ${T2} = ${less}`, `${p} − ${less} = ${rest}`] }]),
            { value: 10 ** (p * ratio - p), why: "You multiplied the power by the ratio of the temperatures. kT stands below in U/(k T), so a hotter gas makes the power smaller.", mistake: "upside-down", work: [`${p} × ${T2} / ${T1} = ${num(p * ratio, 4)}`, `The power has changed by ${num(p * ratio, 4)} − ${p} = ${num(p * ratio - p, 4)}`] },
          ]),
          solution: [
            "The share is e^(−U/(k T)). The energy U stays the same, and kT grows.",
            `At ${T1} K the share is one in 10${raised(p)}. In the power stands U divided by kT, so at ${T2} K the power is only ${T1}/${T2} of what it was.`,
            `${p} × ${T1} / ${T2} = ${less}, so now it is one in 10 to the power ${less}.`,
            `The power has shrunk by ${rest}, and 10 to the power ${rest} is ${num(more)}. So ${num(more)} times as many of them can.`,
          ],
          sense: `The temperature has grown by a factor of only ${num(ratio)}. The average molecule hardly changes, and the rare ones change a lot.`,
          proof: () => { const U = solve((u) => Math.log(climb(u / T1)) + p * Math.LN10, 0, 30 * T1); return climb(U / T2) / climb(U / T1); },
        }, say);
      }
      if (kind === 1) {
        const R = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 30, 50, 100]), T = r.pick([250, 280, 290, 300, 310, 350, 400, 500]), kT = K_EV * T * 1000, L = round(Math.log(R)), value = kT * L;
        const [story, ask] = r.pick([
          [`At ${T} K a molecule is found ${R} times as often in its straight shape as in its bent one.`, "How much energy does the bend cost?"],
          [`Close to a charged wall there are ${R} times as many charged atoms as farther out in the water. The water is at ${T} K.`, "By how much is their energy lower at the wall?"],
          [`In a thin gas at ${T} K, two molecules are found at their best distance ${R} times as often as an even spread would have it.`, "How deep is the valley of their attraction?"],
          [`On a metal at ${T} K, atoms sit in the grooves ${R} times as often as on the equally large ridges.`, "How much more does the ridge cost?"],
        ] as const);
        return {
          question: `${story} ${ask} (k = 8.62 × 10⁻⁵ eV/K, and e^(${num(L)}) = ${R})`,
          right: { value, why: `${R} = ${e(round(L, 3))}, so the difference is ${num(L)} kT. And ${num(L)} × ${n3(kT, 4)} = ${num(value)} thousandths of an eV.` },
          wrong: [
            { value: kT * R, why: `You took ${R} kT. But ${R} kT would make a factor of e to the power ${R}, which is far more than ${R}.`, mistake: "cost-counts-evenly", work: [`${R} × ${n3(kT, 4)} = ${n3(R * kT)}`] },
            { value: kT, why: "That is one kT, and it makes a factor of 2.72.", mistake: "stopped-early", work: [`8.62 × 10⁻⁵ × ${T} = ${n3(kT / 1000)} eV`] },
            { value: kT / L, why: `You divided by ${num(L)}. A larger factor must mean a larger difference in energy.`, mistake: "upside-down", work: [`${n3(kT)} / ${num(L)} = ${num(kT / L)}`] },
            { value: 1.5 * value, why: "You used 3/2 kT, the average energy of motion. In the power of e stands a single kT.", mistake: "miscounted", work: [`1.5 × ${n3(kT)} × ${num(L)} = ${num(1.5 * value)}`] },
          ],
          typed: { unit: "thousandths of an eV", hint: `To which power must you raise e to get ${R}? That is the cost in kT.` },
          solution: [`Boltzmann's law, read backward: the factor ${R} is e^(U/(k T)).`, `e to the power ${num(L)} is ${R}, so U is ${num(L)} kT.`, `kT = 8.62 × 10⁻⁵ × ${T} = ${n3(kT / 1000, 4)} eV, or ${n3(kT, 4)} thousandths of an eV.`, `U = ${num(L)} × ${n3(kT, 4)} = ${num(value)} thousandths of an eV.`],
          sense: "This is how one finds such tiny energies without touching a single molecule: count how often each arrangement turns up.",
          proof: () => solve((u) => 1 / climb(u / kT) - R, 0, 8 * kT),
        };
      }
      const [gas, M] = r.pick([["sulfur hexafluoride", 146], ["xenon", 131], ["krypton", 84], ["uranium hexafluoride", 352], ["argon", 40]] as const), one = SINGLE.includes(gas) ? "atom" : "molecule", v = r.pick([100, 120, 150, 180, 200, 220, 250, 300, 350]), T = r.pick([290, 300, 320, 350]), cost = (0.5 * M * UNIT * v * v) / (k * T), f = Math.exp(cost);
      if (cost < 0.25 || cost > 3) return null;
      return {
        question: `${gas[0].toUpperCase()}${gas.slice(1)} spins along with a fast drum, at ${T} K everywhere. The rim moves at ${v} m/s. To bring one ${one} from the rim to the middle takes the energy ½ m v², with this v and m = ${n3(M * UNIT)} kg. How many times more crowded is it at the rim than in the middle? (k = 1.38 × 10⁻²³ J/K)`,
        right: { value: f, why: `The middle costs ${num(cost, 4)} kT more than the rim, and ${e(round(cost, 4))} = ${num(f)}.` },
        wrong: [
          { value: Math.exp(2 * cost), why: "The ½ got lost. On the way in the pull gets weaker and weaker, and on average it is half of what it is at the rim.", mistake: "miscounted", work: [`m v² / (k T) = ${num(2 * cost, 4)}`, `${e(round(2 * cost, 4))} = ${num(Math.exp(2 * cost))}`] },
          { value: 1 + cost, why: "You added the cost as a plain share. It belongs in the power of e.", mistake: "cost-counts-evenly", work: [`1 + ${num(cost, 4)} = ${num(1 + cost)}`] },
          { value: 1 / f, why: "That would make the rim emptier than the middle. The rim is the cheap place, so the gas gathers there.", mistake: "upside-down", work: [`${e(-round(cost, 4))} = ${num(1 / f)}`] },
        ],
        typed: { unit: "times", hint: "Boltzmann's law holds for any force. The cost is ½ m v². How many kT is that?" },
        solution: [
          `The cost of the middle is ½ m v² = ½ × ${n3(M * UNIT)} × ${v}² = ${n3(cost * k * T, 4)} J.`,
          `kT = 1.38 × 10⁻²³ × ${T} = ${n3(k * T, 4)} J, so the cost is ${num(cost, 4)} kT.`,
          `By Boltzmann's law the middle is rarer, and the rim more crowded, by the factor ${e(round(cost, 4))} = ${num(f)}.`,
        ],
        sense: `The ${one}s of ${gas} fly at about ${num(Math.sqrt((3 * k * T) / (M * UNIT)), 2)} m/s by themselves. A drum matters only when its rim moves about as fast as that.`,
        proof: () => { const n = 4000; let crowd = 1; for (let i = 0; i < n; i++) { const step = ((M * UNIT * v * v * ((i + 0.5) / n)) / (k * T)) / n / 2; crowd *= (1 + step) / (1 - step); } return crowd; },
      };
    },
  },
  {
    id: "same-mix", name: "The temperature alone sets the speeds", concept: true,
    spot: "The question compares how fast molecules are at two places: high and low, in a liquid and above it, crowded and thin.",
    teach: [
      "Two things happen to a crowd of molecules that has to climb. Each one that climbs gets slower. That is the trip taking its toll. And the slow ones do not get up at all, because they turn around on the way. That is the gate. The toll makes the crowd up there slower, the gate makes it faster.",
      "You might expect that one of the two wins a little. It does not. Look at all those who set off upward, and at the energy each has for climbing. It is spread in one special way: for every further kT there are e times fewer. Take one kT from everybody and lose those who cannot pay, and the pattern that is left is the very same, only with fewer in it.",
      "So the price of a place decides how many are there, and never how fast they are. High up, close to a wall that attracts them, in water or in the vapor above it: with one temperature everywhere the mix of speeds is the same everywhere. For the speeds you need the temperature and the mass of a molecule, and nothing else.",
    ],
    see: {
      demo: { plot: "gasspeeds" },
      guess: "This is the mix of speeds in nitrogen. There is a slider for the temperature. Why is there none for the height, or for the pressure? Before you move anything, guess what would happen to the curve at half the pressure.",
      saw: "Nothing would happen to it. The curve shows which share of the molecules has which speed, and that is set by the temperature and the kind of gas. At half the pressure there are half as many molecules, with the same shares. Move the temperature, and the curve does change.",
    },
    plan: [
      "Is it the same temperature at both places? Then every kind of molecule has the same mix of speeds at both.",
      "Is one place costlier than the other? Then there are fewer molecules, and no slower ones.",
      "Do two different molecules come in? At one temperature they have equal energies of motion, and the lighter ones are faster.",
      "Is the temperature really the same? If not, the warmer place has the faster ones, whatever the pressure.",
    ],
    say: {
      ask: "Every molecule that flies up in a tall room gets slower. So why is it not colder under the ceiling, in air that is quite still?",
      points: ["Each one that climbs does slow down", "But the slowest ones never get up there", "The two effects cancel exactly", "So there are fewer molecules above, with the same mix of speeds"],
      model: "Each molecule does slow down on its way up. But the ones that start slowly turn around before they arrive, so only the faster ones get there. Those lose some speed, and what arrives has just the same mix of speeds as below. There are only fewer of them. So still air has one temperature at every height.",
    },
    step: "Who can climb to height h?",
    before: { lesson: "gases", what: "what temperature is, and why light molecules are faster than heavy ones" },
    make: fromCases({
      1: [
        (r) => {
          const who = r.pick(PEOPLE), h = r.pick([2, 3, 4]), t = r.pick([18, 20, 22]);
          return {
            question: `${who} heats a room in the valley and a hut on a mountain ${h} km higher, both to ${t} °C. How fast are the nitrogen molecules in the hut, compared with those in the valley?`,
            right: ["Just as fast", "Both rooms have the same temperature, and that alone sets the speeds."],
            wrong: [["Slower, because the air there had to climb", "Climbing takes speed, that is true. But only fast ones get up, and then the stove sets the temperature anyway.", "half-the-trip"], ["Slower, because the air there is thinner", "Thinner means fewer molecules in each cubic meter. It says nothing about how fast each of them flies.", "goes-with-speed"]],
            solution: ["The speeds of a gas depend on its temperature and on the mass of its molecules.", "Both are the same here. Only the number of molecules in each cubic meter is smaller in the hut."],
            sense: "The pressure in the hut is lower because fewer molecules hit the walls, and each one hits as hard as in the valley.",
            because: `A thermometer reads ${t} °C in both rooms, and what a thermometer feels is the average energy of the hits.`,
          };
        },
        (r) => {
          const [gas, part] = [r.pick(["oxygen", "methane", "carbon dioxide", "nitrogen"]), r.pick(["half", "two thirds", "three quarters"])];
          return {
            question: `A steel bottle full of ${gas} has stood in a room for days. Then ${part} of the gas is let out very slowly, so that the bottle stays as warm as the room. How fast are the molecules that are left?`,
            right: ["As fast as before", "The temperature is the same, and so is the mix of speeds. There are only fewer molecules."],
            wrong: [["Slower, because the pressure has dropped", "The pressure has dropped because fewer of them hit the wall. Each one flies as fast as before.", "goes-with-speed"], ["Faster, because they have more room now", "More room means fewer hits between them. Flying farther between two hits does not make a molecule faster.", "goes-with-speed"]],
            solution: ["Pressure depends on two things: how many molecules there are, and how fast they fly.", `Here the number has changed. The temperature has not, so the ${gas} molecules fly just as before.`],
            sense: "If the gas is let out quickly, the bottle gets cold, and for a while the molecules are slower. That is why the question says slowly.",
            because: "The molecules keep hitting the steel wall, which is at room temperature, and so they end up with the energies that belong to that temperature.",
          };
        },
        (r) => {
          const liquid = r.pick(["water", "alcohol", "gasoline", "mercury"]), what = liquid === "mercury" ? "atoms" : "molecules";
          return {
            question: `A closed jar holds ${liquid} and its vapor, and both have had time to come to the same temperature. The ${what} in the liquid pull hard on each other. How fast are they, compared with those in the vapor?`,
            right: ["The same mix of speeds in both", "The pulls set the price of a place. They do not set the speeds."],
            wrong: [["Slower in the liquid, because the others hold them", "The pulls keep them close together. But inside they still jiggle with 3/2 kT each, as in the vapor.", "hits-in-the-way"], ["Slower in the vapor, because breaking loose cost them speed", "It did cost them speed. But only the fast ones could break loose, and the two cancel.", "half-the-trip"]],
            solution: ["The chance of a place and a speed goes as e to the power of minus the total energy over kT. It splits into one factor for the place and one for the speed.", "The factor for the speed knows only the mass and the temperature, and both are the same here."],
            sense: "This surprises nearly everyone, because a liquid looks so much calmer than a gas.",
            because: "If the vapor had the slower ones, heat would flow into it out of the liquid by itself, though both are equally warm. That never happens.",
          };
        },
        (r) => {
          const [a, b] = r.pick([["helium", "xenon"], ["neon", "krypton"], ["helium", "nitrogen"], ["hydrogen", "nitrogen"]] as const);
          return {
            question: `A balloon holds a mixture of ${a} and ${b}, at one temperature. ${a[0].toUpperCase()}${a.slice(1)} is much lighter. Which of the two gases has the faster molecules or atoms, and in which one does each of them have more energy of motion?`,
            right: [`${a[0].toUpperCase()}${a.slice(1)} is faster, and the energies are equal`, "One temperature means equal average energy, 3/2 kT. For the same energy the lighter one must be faster."],
            wrong: [["Both are equally fast, for the temperature is the same", "The same temperature gives the same energy, not the same speed.", "goes-with-speed"], [`Equally fast, but ${b} has more energy, because it is heavier`, `Then ${b} would give energy to ${a} in every hit, until the energies were equal.`, "goes-with-speed"]],
            solution: ["At one temperature every molecule has the same average energy of motion, 3/2 kT.", `½ m v² is the same for both, so the smaller mass of ${a} goes with the larger speed.`],
            sense: `Prick the balloon with a tiny hole, and the ${a} gets out faster.`,
            because: "In every hit energy is traded, and the trade stops only when both kinds have the same average energy.",
          };
        },
      ],
      2: [
        (r) => {
          const [place, h] = r.pick([["a closed mine shaft", 1], ["a tall sealed tower", 0.8], ["an imaginary pipe", 10], ["a cooling tower that has been closed and left alone", 0.2]] as const);
          return {
            question: `The air in ${place}, ${h} km high, is quite still and has one temperature from bottom to top. Yet each molecule that flies up loses speed. Why is the air at the top not cooler?`,
            right: ["Only the faster ones get up there, and that makes up for it exactly", "Slow ones turn around on the way. Those who arrive have lost speed, but they started with more."],
            wrong: [["The molecules below push them up, so they lose nothing", "Nothing carries a molecule between two hits. It slows down like a ball thrown upward.", "needs-a-holder"], ["It is cooler, but too little to measure", "It is not cooler at all, however high you go. You counted what the climb costs, and forgot who can make the climb.", "half-the-trip"]],
            solution: ["On the way up every molecule pays m g h out of its energy of motion.", "Those with less than that turn around before they get there.", "Among those who set off, each further kT of energy for climbing is e times rarer. Take the same amount from all, drop those who cannot pay, and the same pattern is left.", "So the top has fewer molecules with the same mix of speeds."],
            sense: "Mountain air is colder for another reason: it is not still. Rising air swells and cools.",
            because: "If the top were cooler, one could run an engine between bottom and top forever, with no fuel at all.",
          };
        },
        (r) => {
          const [ions, wall] = r.pick([["Sodium atoms with a positive charge", "a glass wall with a negative charge"], ["Chlorine atoms with a negative charge", "a metal plate with a positive charge"], ["Calcium atoms with a double positive charge", "a clay grain with a negative charge"]] as const), n = r.pick([5, 8, 10, 20]);
          return {
            question: `${ions} float in water. Near ${wall} they are ${n} times as crowded as elsewhere. The water has one temperature. Are those that crowd there faster than the others?`,
            right: ["No, they have the same mix of speeds as everywhere", "The attraction makes the place cheap, so more of them are there. The speeds belong to the temperature."],
            wrong: [["Yes, they were pulled in and gained speed", "Each one that comes in does gain speed. But there are also many slow ones that cannot get out again.", "half-the-trip"], [`No, they are slower, because it is ${n} times as crowded there`, "Crowding changes how often they hit each other, and not how fast they are on average.", "goes-with-speed"]],
            solution: ["Coming in is like falling: it speeds each one up.", "But the attraction also keeps those that are too slow to climb out. They add to the slow ones there.", "The two effects cancel, because the energy of the place and the energy of motion stand in two separate factors.", `So there are ${n} times as many, at the same speeds.`],
            sense: "Think of a mountain upside down. The place that attracts is a valley, and valleys are crowded, not hot.",
            because: "The water around them has the same temperature everywhere, and it hands out the same hits there as far away.",
          };
        },
        (r) => {
          const gas = r.pick(["methane", "nitrogen", "carbon dioxide", "oxygen"]), hot = r.pick([60, 80, 100, 120]), cold = r.pick([0, 5, 10]);
          return {
            question: `Two equal bottles hold ${gas} at the same pressure. One is at ${cold} °C, the other at ${hot} °C. In which one are the molecules faster?`,
            right: ["In the warmer one", "The temperature sets the speeds. The warm bottle has fewer molecules, and each of them hits harder."],
            wrong: [["In neither, because equal pressure means equal speed", "Pressure is the number of molecules times what each one does. The same product can come from fewer and faster ones.", "goes-with-speed"], ["In the colder one, because it must hold more molecules", "It does hold more of them. But more molecules are not faster molecules.", "goes-with-speed"]],
            solution: ["P = n k T. The two pressures are equal.", "In the warm bottle T is larger, so n must be smaller.", `The mix of speeds knows only T and the mass. The mass is the same, so the ${gas} at ${hot} °C is faster.`],
            sense: `Not by very much: the speed goes with the root of the absolute temperature, here by a factor of ${num(Math.sqrt((hot + 273) / (cold + 273)))}.`,
            because: `Join the two bottles by a copper wire, and heat flows from the one at ${hot} °C to the other. It carries energy from the faster molecules to the slower ones.`,
          };
        },
        (r) => {
          const share = r.pick([1, 2, 5]), v = r.pick([900, 1000, 1200]), n = r.pick([4, 6, 10]);
          return {
            question: `A very tall column of still gas has one temperature. At the bottom it is ${n} times as dense as at the top. Up there ${share} in every 1,000 molecules ${share === 1 ? "is" : "are"} faster than ${num(v)} m/s. And at the bottom?`,
            right: [`${share} in every 1,000 as well`, "The share belongs to the temperature. Only the number of molecules is larger below."],
            wrong: [[`${share * n} in every 1,000`, `There are ${n} times as many fast ones, but also ${n} times as many slow ones. The share does not change.`, "goes-with-speed", [`${n} × ${share} = ${n * share}`]], [`More than ${share} in every 1,000, because they fell down there`, "Those that come down have gained speed. But the slow ones that never got up are there as well.", "half-the-trip"]],
            solution: ["The mix of speeds is the same at every height, as long as the temperature is.", `Below there are ${n} times as many molecules of every speed, of fast ones and of slow ones.`, `So the share of those faster than ${num(v)} m/s is still ${share} in 1,000.`],
            sense: `In one cubic meter there are ${n} times as many fast ones below, and also ${n} times as many molecules in all.`,
            because: "Take a photograph of the gas at both heights and count: the lower picture is fuller, but sorted by speed the two have the same shares.",
          };
        },
      ],
      3: [
        (r) => {
          const who = r.pick(PEOPLE), h = r.pick([500, 800, 1000, 2000]);
          return {
            question: `${who} wants to build an engine without fuel: a closed tower of still air, ${num(h)} m high. "Climbing molecules get slower, so the top must become cold and the bottom warm. Between warm and cold I can run an engine." Will it work?`,
            right: ["No. Left alone, the air ends up equally warm at all heights", "Climbing slows each molecule, but it also keeps the slow ones below. The two cancel, and there is nothing to run on."],
            wrong: [["Yes, but only weakly, because the difference is small", "There is no difference at all, not even a small one. The slow ones never reach the top, and that makes up for it exactly.", "half-the-trip"], ["No, because the hits stop the molecules before they get to the top", "The hits do stop most of them, but for each one knocked away another is knocked onto its way. That is not what makes the plan fail.", "hits-in-the-way"]],
            solution: ["Each climbing molecule does pay m g h, so it arrives slower.", "But only those that can pay arrive at all. The slowest are missing up there.", "With the mix of energies in a gas, the two effects cancel exactly at every height.", "So there is no warm and no cold side, and the engine stands still."],
            sense: "Whenever a plan gives work for nothing, look for the half of the story that was left out.",
            because: "If this worked, one could draw work from still air forever, and no machine has ever done that.",
          };
        },
        (r) => {
          const mountain = r.pick(["Mont Blanc", "Mount Everest", "Kilimanjaro", "Mount Fuji"]);
          return {
            question: `It is icy at the top of ${mountain} and mild in the valley. Does this contradict the law that still air has the same mix of speeds at every height?`,
            right: ["No. Real air is stirred, and rising air swells and cools, so it does not have one temperature", "The law speaks of still air that has been left alone long enough. Sun and wind never leave ours alone."],
            wrong: [["Yes. It shows that molecules get slower as they climb", "Each one does, but that alone would not cool the air, since the slow ones stay below. The cold has another cause.", "half-the-trip"], ["No. Thin air is always cold air", "Thin and cold are two things. Several hundred kilometers up the air is extremely thin, and often over 1,000 K hot.", "goes-with-speed"]],
            solution: ["The law was made for still air with one temperature.", "The Sun warms the ground, and the ground warms the air next to it. Warm air rises.", "Rising air comes to places with less pressure. It swells and does work, and that costs it energy: it cools.", "So the molecules up there really are slower, but because the air is colder and not because they climbed."],
            sense: "Moving air cools by up to about 10 degrees for each kilometer it rises, and on average the air is about 6.5 degrees colder with each kilometer.",
            because: "On calm winter nights the valley can be colder than the slope above it, and that could never be if climbing alone made air cold.",
          };
        },
        (r) => {
          const liquid = r.pick(["water", "alcohol", "acetone", "ether"]);
          return {
            question: `Only the fastest molecules can break out of a dish of ${liquid}. What does that mean for the vapor just above it, when both are left together in a closed box until nothing changes any more?`,
            right: [`It has the same temperature as the ${liquid}`, "Only the fast ones get out, and getting out costs them just the extra that they had. What arrives is the same mix."],
            wrong: [["It is hotter, because it is made of the fast ones", "They were fast before they left. On the way out the others pulled them back, and that took their extra speed.", "half-the-trip"], ["It is colder, because getting out has cost them so much speed", "It has cost them a lot. But those who could pay it had more than the others to begin with.", "half-the-trip"]],
            solution: ["To get out, a molecule must climb out of the pull of its neighbors. That is like climbing a mountain.", "Only the fast ones can do it, and they arrive with less than they had.", "Both effects together leave exactly the mix that was there before.", "So liquid and vapor have one temperature and one mix of speeds."],
            sense: `A dish of ${liquid} in the open does get cold, because the fast ones leave for good and take their energy with them. In the closed box as many come back.`,
            because: "Otherwise heat would flow by itself between two things that have long come to rest with each other, and it never does.",
          };
        },
        (r) => {
          const [metal, T] = r.pick([["sodium", 700], ["cesium", 500], ["silver", 1300], ["potassium", 600], ["thallium", 900]] as const);
          return {
            question: `An oven holds ${metal} vapor at ${num(T)} K. Through a tiny hole a beam flies out into a vacuum. The atoms of the beam are on average faster than those inside the oven. Why?`,
            right: ["Fast atoms come to the hole more often than slow ones", "The oven has the usual mix. But a fast atom crosses its space more often, so it has more chances to find the hole."],
            wrong: [["The beam must be hotter than the oven", "Nothing heats it. The atoms in it were in the oven a moment ago, at the same speeds. Only the choice of atoms is different.", "goes-with-speed"], ["They speed up, because there is no pressure outside", "A vacuum does not pull, and no force acts on them at the hole. No pressure means that nobody is there. It says nothing about speed.", "goes-with-speed"]],
            solution: ["Inside, the mix of speeds belongs to the temperature.", "How often does an atom come to the hole? One that is twice as fast flies to and fro twice as often.", "So in the beam every speed counts once more in proportion to itself, and the fast ones are favored.", "A single speed is not changed. The sample is."],
            sense: "Stand at a road and note the speeds of the cars that pass. The fast cars come by more often than their share in the traffic.",
            because: "The oven has to be heated a little all the time to keep its temperature. So what leaves takes more energy with it than its fair share, and those must be the fast ones.",
          };
        },
        (r) => {
          const [a, b] = r.pick([["hydrogen", "nitrogen"], ["helium", "oxygen"], ["helium", "argon"], ["hydrogen", "argon"]] as const);
          return {
            question: `In a very tall column of still gas at one temperature, ${b} dominates at the bottom and ${a} at the top. A molecule picked at the top is on average faster than one picked at the bottom. Does that break the rule that height does not change the speeds?`,
            right: [`No. Each gas has the same mix at every height, but at the top most molecules are light ones`, `At one temperature ${a} is faster than ${b} at every height. What changes with height is how many there are of each.`],
            wrong: [["Yes. In a mixture the rule must fail", "It holds for each gas by itself, in a mixture as well. Look at one kind of molecule at a time.", "goes-with-speed"], ["No, because the light ones lose less speed on the way up", "They lose less energy, but that is not the reason. For each gas the loss is made up for by the slow ones that stay below.", "half-the-trip"]],
            solution: [`Look at ${b} alone: the same mix of speeds at the bottom and at the top, only thinner.`, `Look at ${a} alone: the same mix as well, and it thins out more slowly.`, `At the same temperature the light ${a} is faster than ${b}.`, `So the average over all molecules rises with height, because there are more and more of the light ones among them.`],
            sense: "The average energy of motion of a molecule is 3/2 kT at both ends of the column, whatever it is.",
            because: "The rule compares molecules with the same mass, and here the two samples do not have the same masses in them.",
          };
        },
      ],
    }),
  },
  {
    id: "price-and-places", name: "Cheap places against many places", concept: true,
    spot: "Something could sit in a cheap place or be free in very many places: vapor over water, a gas that turns liquid, a drop that dries up, atoms that stick to a wall.",
    teach: [
      "A hall has one armchair and 10,000 stools. People keep changing their seats, and the armchair is so nice that it is taken 100 times as often as any one stool. Walk in at some moment. Where do you find most people? On stools. Each stool is rarely taken, but there are so many of them.",
      "Now change the price. If people like the armchair a million times better than a stool, you find it taken nearly always. So there are two numbers to compare: by how much one cheap place beats one costly place, and how many more costly places there are.",
      "For molecules the first number is e^(U/(k T)), where U is the energy that sitting together saves. It is huge in the cold and small in the heat. The second number is the room that a free molecule has. When it is cold, the price wins: liquid or solid. When it is hot, or when there is very much room, the places win: gas.",
      "Neither side ever wins completely. Above the coldest water a few molecules are in the air.",
    ],
    see: {
      demo: { plot: "paircrowd" },
      guess: "The readout says how crowded the best distance is, compared with an even spread. At kT = 1 depth of the valley it is 2.72. Will it be twice as much at kT = 0.5? And what is left of the attraction at kT = 5?",
      saw: "At 0.5 it is 7.39, which is 2.72 × 2.72. At 5 it is only 1.22: the molecules hardly notice that they attract each other. The valley is the same all the time. What has changed is kT, and with it how much a cheap place counts.",
    },
    plan: [
      "Which place is cheap in energy, and which one is costly?",
      "Compare the difference with kT. Large: the cheap place is favored strongly. Small: hardly at all.",
      "How many places are there of each kind? Count room, and not only price.",
      "In a closed box both sides are filled in the end, and as many go as come.",
      "What was changed: the price, kT, or the number of places?",
    ],
    say: {
      ask: "Laundry dries on a cold day, far below the boiling point of water. How can that be?",
      points: ["Now and then a molecule gets enough energy to leave", "In the open it finds very many places in the air", "The wind carries it off, so few come back", "No boiling is needed for that"],
      model: "The molecules in the wet cloth keep bumping into each other, and now and then one gets enough energy to break loose. That is rare in the cold, but it happens all the time somewhere. Outside there is a huge number of places where it can go, and the wind takes it away before it comes back. So one after the other they leave, long before the water gets anywhere near boiling.",
    },
    step: "Clumping against freedom",
    make: fromCases({
      1: [
        (r) => {
          const [t, where] = r.pick([[8, "on a cool, dry morning"], [12, "on a dry autumn day"], [15, "in the shade"], [5, "on a windy winter day"]] as const);
          return {
            question: `A puddle dries up ${where}, at ${t} °C. How can that happen so far below the boiling point?`,
            right: ["Now and then a molecule gets enough energy by chance, leaves, and finds plenty of room", "Each molecule has only a tiny chance, but there are very many hits, and the open air has countless free places."],
            wrong: [["It cannot. Below 100 °C the water must have run into the ground", "Then a wet plate would never dry on a kitchen shelf. Molecules leave at every temperature.", "energy-alone"], ["The air soaks the water up like a sponge and holds it", "Air holds nothing. It would work just as well without any air. The molecules fly off by themselves.", "needs-a-holder"]],
            solution: ["Being in the water is cheap in energy, so most molecules stay there at any one moment.", "But hits hand out energy by chance, and now and then one molecule gets enough to leave. In the open it has endless room, and hardly any come back."],
            sense: "At the boiling point something else happens as well: the vapor is strong enough to form bubbles inside the water.",
            because: "You can smell perfume from an open bottle at any room temperature, and a smell is made of molecules that have left the liquid.",
          };
        },
        (r) => {
          const vessel = r.pick(["closed jar", "tightly closed bottle", "sealed glass box"]), time = r.pick(["a year", "ten years", "a month"]);
          return {
            question: `A ${vessel} half full of water stands in a cellar that is always equally warm. How much vapor is above the water after ${time}?`,
            right: ["As much as after the first few hours", "Soon as many molecules fall back as break loose. From then on the number stays the same."],
            wrong: [["None, because all of them have gone back to where their energy is lower", "Going back is cheap, but the space above has very many places. So a part of them is always up there.", "energy-alone"], ["More and more, since the air carries what has come out", "Nothing carries them. Each molecule that hits the water is likely to stick, and the more there are, the more hits there are.", "needs-a-holder"]],
            solution: ["Molecules keep breaking loose from the water, always about equally many each second.", "The more vapor there is, the more of them hit the water and stick. The number grows until as many come back as leave, and there it stays."],
            sense: "Steady does not mean still. The individual molecules change places all the time.",
            because: "Start with too much vapor instead, and drops form on the glass until the same amount is left. Both ways lead to the same balance.",
          };
        },
        (r) => {
          const [gas, t] = r.pick([["Nitrogen", 77], ["Argon", 87], ["Oxygen", 90], ["Methane", 112]] as const);
          return {
            question: `${gas} is a gas in a warm room. Cooled to ${t} K at normal pressure, it turns liquid. What has changed?`,
            right: ["kT has become small compared with the attraction, so now the cheap energy of a clump counts", "The attraction between two molecules is the same as before. What has shrunk is the heat that shakes them apart."],
            wrong: [["The molecules want to be together anyway, and only now have they come to rest", "They never come to rest, not even in the liquid. In the warm room they would stay a gas forever.", "energy-alone"], ["The cold presses the molecules together and holds them there", "Cold is no force. The pressure outside is the same as before. They stay together because they attract each other.", "needs-a-holder"]],
            solution: ["Two things compete: a clump saves energy, but there are far more ways to be spread out.", "How much the energy counts is decided by the ratio of the attraction to kT. In the cold kT is small, so the energy wins."],
            sense: `At ${t} K a molecule has only about ${num((100 * t) / 295, 2)} percent of the kT that it has in a warm room.`,
            because: "Helium attracts itself most weakly of all, and it must be cooled the farthest before it turns liquid, to 4 K.",
          };
        },
        (r) => {
          const thing = r.pick(["grass", "a car roof", "a spider's web", "a garden table"]);
          return {
            question: `After a mild, damp evening the air cools during the night, and in the morning there is dew on ${thing}. Why do molecules leave the air?`,
            right: ["With a smaller kT fewer of them can pay for a place in the air", "The places in the air are as many as before. But each of them has become less likely."],
            wrong: [["Cold air is weaker and cannot carry the water any more", "Air never carried it. The water molecules fly by themselves, in warm air and in cold air.", "needs-a-holder"], ["They were always on their way to the water, and the night gave them time", "In a warm night they would have had the same time, and no dew forms then.", "energy-alone"]],
            solution: ["A place in the vapor costs energy, and its chance is e to the power of minus this cost over kT.", "At night kT gets smaller, so the chance falls, and falls a lot. What is too much for the air goes to the cold surfaces as drops."],
            sense: "Your glasses do the same when you come in from the cold: the thin layer of air on them is suddenly cool.",
            because: "In the morning Sun the drops go back into the same air, and nothing about the air has changed except its temperature.",
          };
        },
      ],
      2: [
        (r) => {
          const n = r.pick([2, 3, 4, 5, 6]);
          return {
            question: `Two closed bottles at one temperature have some water at the bottom. The second one has ${n} times as much empty space above the water. Compare the vapor once nothing changes any more.`,
            right: [`${n} times as much vapor in the second, equally dense in both`, "Every bit of space is filled to the same density, and the second bottle has more of it."],
            wrong: [["The same amount in both, so it is thinner in the second", "The vapor is not a fixed portion that has to share the room. More water leaves until every place is as likely to be taken as in the first bottle.", "miscounted", [`The same amount in ${n} times the space`]], ["None in the second, since there is not enough air pressure to hold it", "No pressure holds the vapor up, and the amount of air makes no difference.", "needs-a-holder"]],
            solution: ["The chance that a certain place above the water is taken depends on the price of leaving and on kT. Both are the same in the two bottles.", "So the density of the vapor is the same.", `The second bottle has ${n} times as many places above the water, so it has ${n} times as much vapor in all.`],
            sense: "This holds as long as some water is left at the bottom.",
            because: `Think of the large space as ${n} spaces like the small one, side by side, with thin walls between them. Taking the walls away changes nothing.`,
          };
        },
        (r) => {
          const [t1, t2, f, up] = r.pick([[20, 40, 3, 7], [10, 30, 3.2, 7], [0, 20, 3.6, 7], [30, 50, 2.7, 7]] as const);
          return {
            question: `A closed jar with some water in it is warmed from ${t1} to ${t2} °C. The vapor in it becomes about ${f} times as dense, though kT has grown by only ${up} percent. How does that fit together?`,
            right: ["Leaving the water costs many times kT, and this cost stands in the power of e", "A small change of a large number in the power changes the chance of every place in the air a lot."],
            wrong: [["The gaps between the molecules of warm air are wider, so more water fits in", "There is always far more empty space than the vapor needs. It has nothing to do with gaps in the air.", "needs-a-holder"], [`The vapor should grow by ${up} percent. The rest must come from drops on the glass`, "The chance does not grow evenly with kT. It goes as e to the power of minus the cost over kT.", "cost-counts-evenly", [`${up} percent more heat, ${up} percent more vapor`]]],
            solution: ["The chance of a place in the vapor goes as e^(−U/(k T)).", "For water the cost U is about 18 kT in a cool room.", `If kT grows by ${up} percent, then U is only 16.8 kT, and e^(−16.8) is about three times e^(−18).`, "So a small step in temperature makes a large step in vapor."],
            sense: "Everybody who dries laundry knows it: a little warmer helps a lot.",
            because: "If the vapor grew only as kT does, hot soup would steam hardly more than cold soup.",
          };
        },
        (r) => {
          const [fast, slow] = r.pick([["ether", "water"], ["acetone", "water"], ["alcohol", "water"], ["gasoline", "motor oil"]] as const), heavier = fast !== "gasoline";
          return {
            question: `At the same temperature there is much more vapor over ${fast} than over ${slow}. What is the reason?`,
            right: [`The molecules of ${fast} are bound less tightly in the liquid, so leaving is cheaper`, "A lower price in the power of e makes every place in the vapor far more likely."],
            wrong: [[`The molecules of ${fast} are lighter, so they float up`, `${heavier ? `They are in fact heavier than those of ${slow}. And vapor` : "Vapor"} does not float up out of a liquid. Each molecule has to break loose.`, "needs-a-holder"], [`The molecules of ${fast} have more energy of motion at this temperature`, "At one temperature all molecules have the same average energy of motion, 3/2 kT.", "goes-with-speed"]],
            solution: ["At one temperature kT is the same for both liquids.", `So the difference must lie in the price U of leaving, and it is smaller for ${fast}.`, "The price stands in the power of e, so a somewhat smaller price gives very much more vapor."],
            sense: `That is why you smell ${fast} at once when you open the bottle.`,
            because: `${fast[0].toUpperCase()}${fast.slice(1)} also boils at a lower temperature, and that is one more sign that its molecules hold on to each other less tightly.`,
          };
        },
        (r) => {
          const [gas, solid] = r.pick([["nitrogen", "Cold charcoal"], ["water vapor", "A cold bag of drying grains"], ["argon", "Cold charcoal"], ["carbon dioxide", "A cold crystal with fine pores"]] as const);
          return {
            question: `${solid} takes up a lot of ${gas} from its surroundings. Warm it, and the gas comes out again. Why?`,
            right: ["With more kT the many places outside win over the cheap places on the walls", "The walls attract the molecules as before. But the saving counts for fewer kT now."],
            wrong: [["The warm walls no longer attract the gas, or it would stay", "They attract it just as much. A cheap place alone does not keep a molecule, if there are enough other places.", "energy-alone"], ["In the cold the pores close and keep the gas in", "Nothing is shut in. All the time molecules come and go. In the cold they stay longer.", "needs-a-holder"]],
            solution: [`Sticking to the walls saves the molecules of ${gas} some energy U.`, "In the cold U is many times kT, so a place on the wall is favored strongly.", "Outside there are far more places. When kT grows, U counts for less, and the number of places wins.", "So the gas comes out."],
            sense: "Drying bags are made new in this way: a few hours in a warm oven.",
            because: "Cool it down again, and it takes the gas up once more, so its attraction cannot have been destroyed.",
          };
        },
      ],
      3: [
        (r) => {
          const [drop, hall] = [r.pick(["0.05 g", "0.1 g", "0.2 g"]), r.pick(["a dry, closed gymnasium", "a dry, empty warehouse", "a dry concert hall"])];
          return {
            question: `A drop of water of ${drop} in a closed bottle of 1 liter dries up only in part. The same drop in ${hall} at the same temperature disappears completely. A place in the air costs the same in both. Why the difference?`,
            right: ["The hall has so many places that even with a tiny chance for each the whole drop fits in", "The vapor has the same density at most. In a huge room this density takes in much more than the drop."],
            wrong: [["In the hall leaving the drop costs less energy", "The price is set by the neighbors in the drop, and they are the same.", "energy-alone"], ["In the hall there is more air to carry the water", "The air carries nothing. Without any air the drop would disappear just as well.", "needs-a-holder"]],
            solution: ["At 20 °C the vapor over water holds about 17 g in each cubic meter when it is in balance.", "In 1 liter that is 0.017 g, less than the drop. So a part of the drop stays.", `The hall has thousands of cubic meters. It could take many kilograms, so ${drop} vanish long before the balance is reached.`, "The price of each place is the same. The number of places is not."],
            sense: "The laundry dries outdoors for the same reason: outside there are places without end.",
            because: "Carry in water by the bucket, and in the end some of it would be left lying in the hall, too.",
          };
        },
        (r) => {
          const T = r.pick([8000, 9000, 10000]), kT = K_EV * T;
          return {
            question: `To pull the electron off a hydrogen atom costs 13.6 eV. In thin gas near a hot star, at ${num(T)} K, kT is only ${num(round(kT))} eV. Yet many atoms there have lost their electron. How is that possible?`,
            right: ["The gas is so thin that a free electron has an enormous number of places", "Each of these places is very unlikely. But there are so many that together they outweigh the one cheap place in the atom."],
            wrong: [["It is not possible. The electron must go where its energy is lowest", "That would be so if there were only one free place for each place in an atom. Here there are many millions.", "energy-alone"], ["Out there nothing holds the electron, because the other atoms are so far away", "It is its own nucleus that holds the electron, and that pull is the same everywhere.", "needs-a-holder"]],
            solution: [`The cost is 13.6 / ${num(round(kT))} = ${num(13.6 / kT)} kT, so a single free place is millions of times less likely than the one in the atom.`, "But in a very thin gas there is a huge empty space for every electron, and so a huge number of free places.", "The two numbers pull against each other, and the thinner the gas is, the more the places win."],
            sense: "Squeeze the same gas together at the same temperature, and most of the electrons go back to their atoms.",
            because: "Look at the coming and going. Light and hits tear electrons loose, and a free one is caught only when it meets a nucleus. The thinner the gas, the longer that takes. So at any moment many are free.",
          };
        },
        (r) => {
          // Measured just below the melting point: one empty place in so many, and what one costs.
          const [metal, among, cost] = r.pick([["copper", 5000, 1.2], ["gold", 1400, 0.9], ["silver", 6000, 1.1], ["aluminum", 1100, 0.7]] as const);
          return {
            question: `In a piece of ${metal} just below its melting point, about one place in ${num(among)} in the crystal is empty. An empty place costs energy, about ${cost} eV. Why are there any at all, even in the most perfect crystal?`,
            right: ["There are so many places where a hole could be that some of them are holes by chance", "Each place has only a tiny chance to be empty, and a crystal has an enormous number of places."],
            wrong: [["They are faults from the casting. Given time, the crystal would close them all", "It closes some and opens others. At this temperature a certain number is always there, however long you wait.", "energy-alone"], ["Something in the crystal must keep these places open", "Nothing does. Atoms jump into the holes all the time, and leave new ones behind.", "needs-a-holder"]],
            solution: ["The full crystal has the lowest energy, so each single place is nearly always taken.", "But kT is not zero, and with e^(−U/(k T)) each place has a small chance of being empty.", "Multiply this chance by the huge number of places, and you get a certain number of holes at every temperature."],
            sense: "Atoms in a solid can wander, because now and then a hole comes by. This is how two metals pressed together mix over the years.",
            because: "Cool the metal slowly, and the holes get rarer. Warm it, and they are back. A fault from the casting would not know the temperature.",
          };
        },
        (r) => {
          const [gas, thing] = r.pick([["Butane", "a cigarette lighter"], ["Propane", "a camping bottle"], ["Carbon dioxide", "a fire extinguisher"], ["Ammonia", "a cooling machine"]] as const);
          return {
            question: `${gas} is a gas at room temperature. In ${thing} it has been squeezed into a small bottle and is liquid, at the same temperature. What has made it liquid?`,
            right: ["There are now far fewer places to be free, so the cheap places in a clump win", "The price and kT are the same as before. The number of places has changed."],
            wrong: [["Squeezing has made the molecules colder and slower", "The bottle is as warm as the room, so they are as fast as before.", "goes-with-speed"], ["The walls of the bottle press the molecules together and hold them as a liquid", "The walls only take away the room. In a little of the space above the liquid some of it is still a gas, between the same walls.", "needs-a-holder"]],
            solution: ["Two things compete: a clump saves energy, and being free offers many places.", "The energy saved is the same, and so is kT. So each cheap place is favored as much as before.", "But the room has shrunk several hundred times, and with it the number of free places.", "Now the cheap places win, and most molecules sit in the liquid."],
            sense: "Open the valve, and there is room again. The liquid boils at once and gets cold on the way.",
            because: "Cooling at the same pressure does it as well, so squeezing and cooling must work on the two sides of one balance.",
          };
        },
        (r) => {
          const p = r.pick([4, 6, 8]), what = r.pick(["a crystal and the space around it", "a liquid and the space above it", "a cold wall and the gas in front of it"]);
          return {
            question: `Look at ${what}. At some temperature a molecule is 10${raised(p)} times less likely to be found at a free place than at a bound one. Now the absolute temperature is cut to a half. What is that number then?`,
            right: [`10${raised(2 * p)}`, "The cost is the same, but it now counts for twice as many kT. Twice the power is the square of the number."],
            wrong: [[`2 × 10${raised(p)}`, "You let it grow evenly. But kT stands in the power, so the number is squared and not doubled.", "cost-counts-evenly", [`10${raised(p)} × 2`]], [`10${raised(p / 2)}`, "You halved the power. That would be right for twice the temperature. In the cold the same cost counts for more kT, so the power grows.", "upside-down", [`half of ${p} is ${p / 2}`]]],
            solution: [`The number is e^(U/(k T)), and it is 10${raised(p)} at first.`, "Half the temperature makes U/(k T) twice as large.", `So the new number is e^(2 U/(k T)), which is 10${raised(p)} × 10${raised(p)} = 10${raised(2 * p)}.`],
            sense: "This is why strong cooling freezes the last traces of a gas out of a vacuum.",
            because: `Take the cost in two halves. At the old temperature the whole cost gave 10${raised(p)}. Now each half alone counts as much as the whole did, and the two factors multiply.`,
          };
        },
      ],
    }),
  },
  {
    id: "spread-of-speeds", name: "One direction or the whole speed",
    spot: "The question gives or wants a typical speed, or asks how common a speed is. Watch for whether it means the part along one line or the whole speed.",
    teach: [
      "Throw a thousand darts at the center of a board. Count only how far each one missed to the side: small misses are the most common, and the chart is a bell with its middle at zero. Now measure how far each dart is from the center. Hardly any is within a millimeter, because that spot is tiny. Most are in a ring some way out. The ring is less popular for each square centimeter, but it is much larger.",
      "Velocities do the same, with three directions instead of two. Along one line you get the bell, highest at zero. For the whole speed there are v² times as many ways to have it, and that turns the bell into a hump.",
      "Two things set the size of both curves: the temperature and the mass. Along one line ½ m u² is ½ kT on average, so u is typically √(k T/m). With all three directions ½ m v² is 3/2 kT, and v is typically √(3 k T/m). There is a root in both. Four times as hot or a quarter of the mass means twice as fast.",
    ],
    see: {
      demo: { plot: "gasspeeds" },
      guess: "At 100 K the most likely speed of nitrogen is 244 m/s. Go to 900 K, nine times as hot. Will the top of the hump move nine times as far out?",
      saw: "It moves to 731 m/s, only three times as far, because the speed goes with the root of the temperature. The hump gets flatter and wider at the same time. The area under it stays the same, since all the molecules are still there.",
    },
    plan: [
      "One line or the whole speed? Along one line it is √(k T/m), for the whole speed √(3 k T/m).",
      "To compare two gases or two temperatures, take the ratio of T/m and then its root.",
      "Temperatures in kelvins, masses in kg or as a ratio.",
      "How common is a whole speed? Multiply the number of ways, v², by e to the power of minus ½ m v²/(k T).",
    ],
    say: {
      ask: "If the most likely upward speed is zero, why are there hardly any molecules that stand still?",
      points: ["Zero upward speed still leaves two other directions", "To stand still all three parts must be zero at once", "That is one single way, while a high speed can point anywhere", "So speeds near zero are rare, and there is a hump"],
      model: "No upward speed only means that it is not moving up or down. It can still race sideways. To stand still, a molecule must have almost no speed in all three directions at once, and that is a rare accident. A speed of 500 m/s can point in very many directions, so there are many more ways to have it. That is why the curve for the whole speed starts at nothing and has a hump.",
    },
    step: "From one direction to three",
    before: { lesson: "probability", what: "the bell curve, and what its width σ means" },
    make: (r, level): Made | null => {
      const typical = (m: number, T: number) => Math.sqrt((3 * k * T) / (m * UNIT));
      /** The root of the average square, from adding up the whole curve strip by strip. */
      const measured = (m: number, T: number, ways: number) => { const w = Math.sqrt((k * T) / (m * UNIT)), bell = (v: number) => v ** ways * Math.exp(-((v / w) ** 2) / 2); return Math.sqrt(area((v) => v * v * bell(v), 0, 9 * w) / area(bell, 0, 9 * w)); };
      if (level === 1) {
        const [gas, m] = r.pick(GASES);
        if (r.chance(0.5)) {
          const celsius = r.chance(0.5), T1 = celsius ? r.pick([280, 290, 300]) : r.pick([100, 150, 200, 250, 300, 400]), f = r.pick([1.5, 2, 3, 4, 0.5, 2.25]), T2 = round(T1 * f, 4), v = round(typical(m, T1)), value = v * Math.sqrt(f);
          if (T2 < 70 || T2 > 1300 || (T1 > 350 && f > 3) || Math.min(T1, T2) < BOILS[gas] || (gas === "methane" && T2 > 900)) return null;
          const show = (t: number) => (celsius ? `${num(t - 273)} °C` : `${num(t)} K`), bad = (T2 - 273) / (T1 - 273);
          return {
            question: `The ${SINGLE.includes(gas) ? "atoms" : "molecules"} of ${gas} fly at typically ${num(v)} m/s at ${show(T1)}. How fast are they at ${show(T2)}?`,
            right: { value, why: `The temperature changes by the factor ${num(f)}, so the speed changes by √${num(f)} = ${num(Math.sqrt(f))}.` },
            wrong: [
              { value: v * f, why: "You let the speed grow evenly with the temperature. It is the energy that does, and that goes with the square of the speed.", mistake: "lost-square", work: [`${num(v)} × ${num(f)} = ${num(v * f)} m/s`] },
              ...(celsius && bad > 0 ? [{ value: v * Math.sqrt(bad), why: "You took the ratio of the degrees Celsius. The energy counts from absolute zero.", mistake: "units-mixed", work: [`${T2 - 273} / ${T1 - 273} = ${num(bad)}`, `${num(v)} × √${num(bad)} = ${num(v * Math.sqrt(bad))} m/s`] }] : []),
              { value: v / Math.sqrt(f), why: `You turned the ratio over. ${f > 1 ? "Hotter must mean faster." : "Colder must mean slower."}`, mistake: "upside-down", work: [`${num(v)} / √${num(f)} = ${num(v / Math.sqrt(f))} m/s`] },
              { value: v * f * f, why: "You squared the ratio. The speed goes with its root.", mistake: "lost-square", work: [`${num(v)} × ${num(f)}² = ${num(v * f * f)} m/s`] },
            ],
            typed: { unit: "m/s", hint: `½ m v² is 3/2 kT.${celsius ? " Count the temperatures from absolute zero first." : ""} What does that say about v?` },
            solution: [...(celsius ? [`Count from absolute zero: ${T1} K and ${num(T2)} K.`] : []), `The energy of motion goes with the temperature: ${num(T2)} / ${T1} = ${num(f)} times as much.`, `The speed goes with the root of the energy: ${num(v)} × √${num(f)} = ${num(value)} m/s.`],
            sense: `The speed changes less than the temperature does. Twice as fast takes four times as hot.`,
            proof: () => measured(m, T2, 2),
          };
        }
        const [other, m2] = r.pick(GASES.filter(([, q]) => q !== m)), T = r.pick([250, 273, 293, 300, 350, 400, 500]), v = round(typical(m, T)), value = v * Math.sqrt(m / m2);
        return {
          question: `At ${T} K ${gas} (${m} units of mass) flies at typically ${num(v)} m/s. How fast is ${other} (${m2} units) in the same mixture?`,
          right: { value, why: `The energies are equal, so m v² is the same for both: ${num(v)} × √(${m} / ${m2}) = ${num(value)} m/s.` },
          wrong: [
            { value: v, why: "In a mixture they have the same temperature. That means equal energy, not equal speed.", mistake: "goes-with-speed", work: [`The same ${num(v)} m/s for both`] },
            { value: (v * m) / m2, why: "You let the speed change evenly with the mass. In the energy it stands with its square, so take the root.", mistake: "lost-square", work: [`${num(v)} × ${m} / ${m2} = ${num((v * m) / m2)} m/s`] },
            { value: v * Math.sqrt(m2 / m), why: `You turned the ratio over. For the same energy the ${m2 > m ? "heavier one must be slower" : "lighter one must be faster"}.`, mistake: "upside-down", work: [`${num(v)} × √(${m2} / ${m}) = ${num(v * Math.sqrt(m2 / m))} m/s`] },
          ],
          typed: { unit: "m/s", hint: "Both have the same average ½ m v²." },
          solution: ["In a mixture both gases have the same temperature, so the same average energy ½ m v².", `${m} × ${num(v)}² = ${m2} × v², so v = ${num(v)} × √(${m} / ${m2}) = ${num(value)} m/s.`],
          sense: `${m2 > m ? "Heavier and slower" : "Lighter and faster"}, as it must be.`,
          proof: () => measured(m2, T, 2),
        };
      }
      if (level === 2) {
        const [gas, m] = r.pick(GASES), T = r.pick([150, 200, 250, 273, 300, 350, 400, 500, 600]), u = Math.sqrt((k * T) / (m * UNIT)), kg = n3(m * UNIT);
        if (m > 40 && T < 200) return null;
        const [one, line] = r.pick([["upward or downward part of the speed", "vertical"], ["part of the speed along the length of a tube", "along the tube"], ["part of the speed straight toward or away from a wall", "toward or away from the wall"]] as const);
        if (r.chance(0.4)) {
          const v = round(u * Math.sqrt(3));
          return {
            question: `In ${gas} at ${T} K the typical whole speed is ${num(v)} m/s. What is the typical ${one}? (Both are roots of the average square.)`,
            right: { value: v / Math.sqrt(3), why: `One direction has a third of the average of v², so its typical speed is ${num(v)} / √3 = ${num(v / Math.sqrt(3))} m/s.` },
            wrong: [
              { value: v, why: "That is the whole speed. The motion is shared among three directions.", mistake: "one-direction", work: [`${num(v)} m/s along every line`] },
              { value: v / 3, why: "It is the square of the speed that is shared among three directions. So divide by √3 and not by 3.", mistake: "lost-square", work: [`${num(v)} / 3 = ${num(v / 3)} m/s`] },
              { value: v * Math.sqrt(3), why: "A part cannot be larger than the whole.", mistake: "upside-down", work: [`${num(v)} × √3 = ${num(v * Math.sqrt(3))} m/s`] },
            ],
            typed: { unit: "m/s", hint: "By Pythagoras v² is the sum of the squares of its three parts, and on average the three are equal." },
            solution: ["By Pythagoras the square of the whole speed is the sum of three squares, one for each direction.", "No direction is special, so each has one third of it on average.", `So the average square along one line is ${num(v)}² / 3, and its root is ${num(v)} / √3 = ${num(v / Math.sqrt(3))} m/s.`],
            sense: "The three parts together give the whole again: 3 × one third, and then the root.",
            proof: () => measured(m, T, 0),
          };
        }
        const whole = r.chance(0.4), s = whole ? 3 : 1, value = u * Math.sqrt(s), other = u * Math.sqrt(4 - s);
        return {
          question: `${gas[0].toUpperCase()}${gas.slice(1)} is at ${T} K. One ${SINGLE.includes(gas) ? "atom" : "molecule"} has a mass of ${kg} kg. What is ${whole ? "its typical speed, in whatever direction" : `the typical ${one}`}? Take the root of the average square. (k = 1.38 × 10⁻²³ J/K)`,
          right: { value, why: `${whole ? "All three directions count" : "Only one direction counts"}, so ½ m v² is ${whole ? "3/2" : "½"} kT, and the speed is √(${whole ? "3 " : ""}k T/m) = ${num(value)} m/s.` },
          wrong: [
            { value: other, why: whole ? "That is the typical part along one line. The question is about the whole speed, with three directions." : `That is the whole speed, with all three directions in it. Only the part ${line} is asked.`, mistake: "one-direction", work: [`√(${whole ? "" : "3 "}k T/m) = ${num(other)} m/s`] },
            { value: value * value, why: "That is the average square of the speed. The root is still missing.", mistake: "lost-square", work: [`${whole ? "3 × " : ""}${n3(k * T, 4)} / (${kg}) = ${num(value * value)}`] },
            { value: value / Math.sqrt(2), why: "A factor of ½ was left on one side only. It stands on both sides, in ½ m v² and in the shares of ½ kT, and cancels.", mistake: "miscounted", work: [`√(${whole ? "3 " : ""}k T/(2 m)) = ${num(value / Math.sqrt(2))} m/s`] },
          ],
          typed: { unit: "m/s", hint: `How many shares of ½ kT belong to ${whole ? "the whole motion" : "one direction"}? Set them equal to ½ m v².` },
          solution: [`Each direction has ½ kT of motion on average. ${whole ? "The whole speed has three of them, 3/2 kT." : "Here only one is asked."}`, `So ½ m v² = ${whole ? "3/2" : "½"} k T, and v² = ${whole ? "3 " : ""}k T/m.`, `kT = 1.38 × 10⁻²³ × ${T} = ${n3(k * T, 4)} J, so v² = ${whole ? "3 × " : ""}${n3(k * T, 4)} / (${kg}) = ${num(value * value)}.`, `The root is ${num(value)} m/s.`],
          sense: whole ? (gas === "nitrogen" ? "For comparison, sound goes through a warm room at about 345 m/s, a little more slowly than the molecules that carry it." : "For comparison, nitrogen at 300 K has about 517 m/s.") : `The whole speed is √3 times as large, ${num(u * Math.sqrt(3))} m/s.`,
          proof: () => measured(m, T, s - 1),
        };
      }
      if (r.chance(0.4)) {
        const v = r.pick([2, 3, 4, 5, 6, 8, 10]), n = r.pick([2, 3, 4, 5]), [gas, m] = r.pick([["helium", 4], ["hydrogen", 2], ["neon", 20], ["nitrogen", 28]] as const), T = r.pick([300, 400, 500]), w = Math.sqrt((k * T) / (m * UNIT));
        if ((n * v) / w > 0.16) return null;
        const line = r.chance(0.3), value = line ? n : n ** 3, below = (top: number) => area((x) => (line ? 1 : x * x) * Math.exp(-((x / w) ** 2) / 2), 0, top, 400);
        return {
          question: `In ${gas} at ${T} K the ${SINGLE.includes(gas) ? "atoms" : "molecules"} fly at typically ${num(typical(m, T))} m/s. A few have by chance ${line ? `an upward or downward speed below ${v} m/s, whatever they do sideways` : `a whole speed below ${v} m/s`}. How many times as many have one below ${v * n} m/s?`,
          right: { value, why: line ? `So close to the middle the bell is flat. ${n} times the width holds ${n} times as many.` : `All these velocities are arrows that end inside a small ball. A ball with ${n} times the radius has ${n}³ = ${n ** 3} times the room.` },
          wrong: [
            { value: line ? n ** 3 : n, why: line ? "That would be so for the whole speed, where all three parts have to be small. Here only one is asked." : "That would be so for one direction. Here all three parts of the speed have to be small, and each of them gets more room.", mistake: "one-direction", work: [line ? `${n} × ${n} × ${n} = ${n ** 3}` : `${v * n} / ${v} = ${n}`] },
            { value: n ** 2, why: line ? "There is only one direction here, so the room grows evenly." : "The square belongs to one thin shell of the ball. Everything below a speed fills the whole ball, and that goes with the cube.", mistake: "lost-square", work: [`${n}² = ${n * n}`] },
            { value: 1 / value, why: "A wider limit must let more of them in, not fewer.", mistake: "upside-down", work: [`1 / ${value} = ${num(1 / value)}`] },
          ],
          typed: { unit: "times", hint: line ? "Look at the bell for one direction. What does it look like very close to its middle?" : "Draw every velocity as an arrow from one point. Where do the arrows shorter than a certain length end?" },
          solution: [
            line ? "Along one line the speeds follow the bell, and its middle is at zero." : "Draw every velocity as an arrow from one point. All arrows shorter than a certain speed end inside a ball.",
            `${v * n} m/s is far below the typical speed, so e to the power of minus ½ m v²/(k T) is nearly 1 here. All places are about equally full.`,
            line ? `So count the room: ${n} times the width of speeds.` : `So count the room: ${n} times the radius means ${n} × ${n} × ${n} times the volume.`,
            `That makes ${value} times as many.`,
          ],
          sense: line ? "Near its top the bell is almost flat." : `This is why hardly any molecule is nearly at rest. Halve the limit, and only an eighth of them are left.`,
          proof: () => below(n * v) / below(v),
        };
      }
      const top = r.pick([400, 420, 500, 600, 800, 1000, 1200, 300, 350, 250]), [a, b] = r.pick([[2, 1], [1.5, 1], [2.5, 1], [2, 0.5], [2.5, 1.5], [2, 1.5], [3, 1], [3, 2], [2.5, 2]] as const), D = a * a - b * b, value = Math.exp(D) * (b / a) ** 2;
      const [v1, v2] = [a * top, b * top], sq = (n: number) => num(n * n);
      return choose({
        question: `In a gas the most likely speed is ${num(top)} m/s. (There ½ m v² is just kT.) How many times rarer are molecules near ${num(v1)} m/s than near ${num(v2)} m/s, in a band of speeds that is equally wide?`,
        right: { value, why: `The energy makes them e^(${sq(a)} − ${sq(b)}) = ${num(Math.exp(D))} times rarer. But there are (${num(a)} / ${num(b)})² = ${num((a / b) ** 2)} times as many directions, so divide by that.` },
        wrong: r.shuffle([
          { value: a / b, why: "You let the crowd shrink evenly with the speed. But the energy of motion stands in a power of e, and there it does much more.", mistake: "cost-counts-evenly", work: [`${num(v1)} / ${num(v2)} = ${num(a / b)}`] },
          { value: Math.exp(D), why: "That is right for the speed along one line. The whole speed also has more ways the larger it is, as v².", mistake: "one-direction", work: [`e^(${sq(a)} − ${sq(b)}) = ${num(Math.exp(D))}`] },
          { value: Math.exp(D) * (a / b) ** 2, why: "You multiplied by the number of ways. But more ways make the fast ones more common, so divide.", mistake: "upside-down", work: [`${num(Math.exp(D))} × ${num((a / b) ** 2)} = ${num(Math.exp(D) * (a / b) ** 2)}`] },
          { value: Math.exp(a - b), why: "The energy goes with the square of the speed. You put the plain speeds into the power.", mistake: "lost-square", work: [`e^(${num(a)} − ${num(b)}) = ${num(Math.exp(a - b))}`] },
          { value: Math.exp(D) * (b / a), why: "The number of directions goes with the surface of a ball, so with the square of the speed.", mistake: "lost-square", work: [`${num(Math.exp(D))} × ${num(b)} / ${num(a)} = ${num((Math.exp(D) * b) / a)}`] },
        ]),
        solution: [
          `Measure the speeds in units of the most likely one: ${num(v1)} m/s is ${num(a)}, and ${num(v2)} m/s is ${num(b)}.`,
          `There ½ m v² is ${num(a)}² = ${sq(a)} kT and ${num(b)}² = ${sq(b)} kT. By Boltzmann's law one such velocity is e^(${sq(a)} − ${sq(b)}) = ${num(Math.exp(D))} times rarer than the other.`,
          `But the number of directions grows as v², so there are (${num(a)} / ${num(b)})² = ${num((a / b) ** 2)} times as many ways to be that fast.`,
          `Together: ${num(Math.exp(D))} / ${num((a / b) ** 2)} = ${num(value)} times rarer.`,
        ],
        sense: "Two things pull against each other: the price of a high speed, and the many directions it can have. Far out the price always wins.",
        // Another way: hold the upward part still and add up the rings of sideways velocities that make up the thin shell.
        proof: () => { const shell = (v: number) => area((u) => Math.exp(-u * u) * 2 * Math.PI * v * Math.exp(-(v * v - u * u)), -v, v, 500); return shell(b) / shell(a); },
      }, (v) => `${num(v)} times`);
    },
  },
  {
    id: "turning-gate", name: "A gate that lets one speed through",
    spot: "Two disks with slots sit on one turning shaft, and something flies from the first to the second. You are asked for the speed, the time, or how fast the shaft must turn.",
    teach: [
      "On some roads the traffic lights are set for a green wave. The second light turns green a fixed time after the first. Drive too slowly and it is red again, drive too fast and it is still red. Only cars with one speed get through without stopping. You can work out that speed without looking at any car: the distance between the lights, divided by the delay.",
      "The two slotted disks do this to atoms. The delay is the time in which the shaft turns by the angle between the slots. A shaft with 100 turns a second needs 1/100 of a second for one turn, and for a quarter of a turn only 1/400.",
      "So there are always two small steps: from the turning to a time, and from the time to a speed. A very slow atom can get through as well, if it arrives exactly one whole turn later. It has the same way, but far more time.",
    ],
    see: {
      demo: { plot: "gasspeeds" },
      guess: "Two disks sit 0.2 m apart, the second slot a tenth of a turn behind, and the shaft makes 211 turns a second. Which speed gets through, and where does it lie on this curve at 300 K? To find the top of the curve at 1,000 K, must the shaft turn about three times as fast, or less than that?",
      saw: "A tenth of a turn takes 1/2,110 of a second, and 0.2 m in this time is 422 m/s: just the most likely speed at 300 K. At 1,000 K the top is at 771 m/s. For that the shaft needs about 385 turns a second, not even twice as many. This is how the curve was measured, rate by rate. (One corrects for the fast ones, which come to the hole more often.)",
    },
    plan: [
      "How long does one whole turn take? It is 1 divided by the turns per second.",
      "Which part of a turn lies between the two slots? Take that part of the time.",
      "The atom has just this time for the way between the disks. Speed is way divided by time.",
      "For slower atoms that also get through, add one whole turn to the time.",
    ],
    say: {
      ask: "How can two turning disks measure the speed of a single atom that nobody can see?",
      points: ["The first slot starts the clock", "The second slot is open only at one moment later", "Way and time together give the speed", "Turn the shaft at another rate, and another speed gets through"],
      model: "An atom that gets through the first slot has started at a known moment. The second slot is a bit behind, so it passes the beam only a certain time later. An atom that comes through both has covered the known way in just that time, so I know its speed. If I turn the shaft faster, I pick out faster atoms, and by counting at every rate I get the whole curve of speeds.",
    },
    step: "Checking it with a spinning shaft",
    before: { lesson: "describing-motion", what: "how speed, way and time belong together" },
    make: (r, level): Made | null => {
      const N = r.pick([40, 50, 60, 80, 100, 120, 125, 150, 200, 250]), deg = r.pick([20, 24, 30, 36, 40, 45, 60, 72, 90, 120]), p = 360 / deg, d = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8]), t = 1 / (N * p), v = d / t;
      /** Each with a speed that hardly any of them exceeds, coming from a hot oven (or, for neutrons, from a warm block). */
      const [beam, most] = r.pick([["Silver atoms", 1200], ["Sodium atoms", 2000], ["Cesium atoms", 750], ["Potassium atoms", 1500], ["Slow neutrons", 3000], ["Mercury atoms", 650]] as const), one = beam.replace(/.*(atoms|neutrons)$/, (_, w: string) => w.slice(0, -1));
      /** Lets one particle fly in small steps and says how many degrees the shaft has turned when it arrives. */
      const turned = (speed: number, rate: number, way: number) => { const dt = way / speed / 500; let x = 0, angle = 0; while (x < way * (1 - 1e-9)) { x += speed * dt; angle += 360 * rate * dt; } return angle; };
      if (v < 30 || v > most) return null;
      if (level === 1) {
        if (r.chance(0.5)) return {
          question: `A shaft makes ${N} turns a second. How long does it take to turn by ${deg} degrees, in thousandths of a second?`,
          right: { value: t * 1000, why: `One turn takes ${num(1000 / N)} thousandths of a second, and ${deg}° is ${deg}/360 of a turn.` },
          wrong: [
            { value: 1000 / N, why: `That is the time for a whole turn. ${deg}° is only a part of it.`, mistake: "miscounted", work: [`1 / ${N} s = ${num(1000 / N)} thousandths of a second`] },
            { value: (1000 * p) / N, why: `You multiplied by ${num(p)}. A part of a turn must take less time than a whole one.`, mistake: "upside-down", work: [`${num(1000 / N)} × ${num(p)} = ${num((1000 * p) / N)}`] },
            { value: t, why: "That is the time in seconds. The question asks for thousandths of a second.", mistake: "units-mixed", work: [`1 / ${N} × ${deg} / 360 = ${num(t)} s`] },
          ],
          typed: { unit: "thousandths of a second", hint: "How long does a whole turn take? And which part of a turn is this?" },
          solution: [`A whole turn takes 1/${N} of a second, which is ${num(1000 / N)} thousandths.`, `${deg}° is ${deg}/360 of a turn. So it takes ${num(1000 / N)} × ${deg} / 360 = ${many(round(t * 1000), "thousandth")} of a second.`],
          sense: "Short, but an atom covers a hand's breadth or more in such a time.",
          proof: () => { let angle = 0, time = 0; const dt = t / 1000; while (angle < deg * (1 - 1e-9)) { angle += N * 360 * dt; time += dt; } return time * 1000; },
        };
        const ms = round(t * 1000, 3), speed = (d * 1000) / ms;
        return {
          question: `${beam} pass a first gate. ${many(ms, "thousandth")} of a second later a second gate opens for a moment, ${d} m behind the first. How fast is ${one === "atom" ? "an atom" : "a neutron"} that gets through both?`,
          right: { value: speed, why: `It covers ${d} m in ${num(ms / 1000)} s, and ${d} / ${under(ms / 1000)} = ${num(speed)} m/s.` },
          wrong: [
            { value: d / ms, why: "You divided by the number of thousandths of a second. That gives meters in each thousandth of a second, which is 1,000 times too small.", mistake: "units-mixed", work: [`${d} / ${num(ms)} = ${num(d / ms)}`] },
            { value: ms / d, why: "You divided the time by the way. More time for the same way must mean a slower one.", mistake: "upside-down", work: [`${num(ms)} / ${d} = ${num(ms / d)}`] },
            { value: d * ms, why: "You multiplied way and time. The longer the flight takes, the slower it must be, so the time belongs below.", mistake: "upside-down", work: [`${d} × ${num(ms)} = ${num(d * ms)}`] },
          ],
          typed: { unit: "m/s", hint: "Turn the time into seconds first. Speed is way divided by time." },
          solution: [`In seconds the time is ${num(ms)} / 1,000 = ${num(ms / 1000)} s.`, `In this time it has to cover the ${d} m between the gates: ${d} / ${under(ms / 1000)} = ${num(speed)} m/s.`],
          sense: `Faster ones come too early and hit the closed gate, slower ones come too late.`,
          proof: () => { let speed2 = 1; while (speed2 * (ms / 1000) < d) speed2 *= 1.0005; return speed2; },
        };
      }
      if (level === 2) {
        if (r.chance(0.65)) return {
          question: `${beam} fly toward two disks on one shaft, ${d} m apart. The shaft turns ${N} times a second, and the slot in the second disk is ${deg} degrees behind the first one. What is the highest speed at which ${one === "atom" ? "an atom" : "a neutron"} can pass both slots?`,
          right: { value: v, why: `To turn by ${deg}° takes ${many(round(t * 1000), "thousandth")} of a second, and ${d} m in this time is ${num(v)} m/s.` },
          wrong: [
            { value: d * N, why: `You gave it the time of a whole turn. The second slot is open after only ${deg}/360 of it.`, mistake: "miscounted", work: [`1 / ${N} = ${num(1 / N)} s`, `${d} / ${num(1 / N)} = ${num(d * N)} m/s`] },
            { value: (d * N) / p, why: "You turned the part over. A shorter time for the way needs a higher speed than a whole turn would.", mistake: "upside-down", work: [`${d} × ${N} × ${deg} / 360 = ${num((d * N) / p)} m/s`] },
            { value: (d * N) / (1 + 1 / p), why: "This one gets through too, but it lets the shaft turn once more on the way. A faster one can do it as well.", mistake: "miscounted", work: [`1 + ${deg}/360 = ${num(1 + 1 / p, 4)} turns`, `${d} × ${N} / ${num(1 + 1 / p, 4)} = ${num((d * N) / (1 + 1 / p))} m/s`] },
            { value: t * 1000, why: "That is the time for the way, in thousandths of a second. The speed is still to be found.", mistake: "stopped-early", work: [`1 / ${N} × ${deg} / 360 = ${num(t)} s`] },
          ],
          typed: { unit: "m/s", hint: `How long does the shaft need for ${deg} degrees? The flight must take just as long.` },
          solution: [`A whole turn takes 1/${N} of a second.`, `The second slot is ${deg}/360 of a turn behind, so it is open after 1/${N} × ${deg}/360 = ${num(t)} s.`, `The flight over ${d} m must take just this time: ${d} / ${under(t)} = ${num(v)} m/s.`],
          sense: `Slower ones can pass if they arrive one or more whole turns later, but no faster one can.`,
          proof: () => solve((s) => deg - turned(s, N, d), v / 7, v * 9),
        };
        const want = r.pick([100, 150, 200, 250, 300, 400, 500, 600, 800]), rate = want / (d * p);
        if (rate < 20 || rate > 500 || want > most) return null;
        return {
          question: `You want to pick out ${beam.toLowerCase()} that fly at ${want} m/s. Two disks with slots sit ${d} m apart on one shaft, and the second slot is ${deg} degrees behind the first. How many turns a second must the shaft make?`,
          right: { value: rate, why: `The flight takes ${d} / ${want} = ${num(d / want)} s. In that time the shaft must turn by ${deg}/360 of a turn.` },
          wrong: [
            { value: want / d, why: `At this rate the shaft makes a whole turn during the flight. It should make only ${deg}/360 of one.`, mistake: "miscounted", work: [`${want} / ${d} = ${num(want / d)}`] },
            { value: (want * p) / d, why: `You multiplied by ${num(p)}. A smaller angle needs a slower shaft for the same flight.`, mistake: "upside-down", work: [`${want} / ${d} × ${num(p)} = ${num((want * p) / d)}`] },
            { value: (d / want) * 1000, why: "That is the time of the flight, in thousandths of a second.", mistake: "stopped-early", work: [`${d} / ${want} = ${num(d / want)} s`] },
          ],
          typed: { unit: "turns a second", hint: "How long does the flight take? Which part of a turn must fit into it?" },
          solution: [`At ${want} m/s the ${d} m take ${d} / ${want} = ${num(d / want, 4)} s.`, `In this time the shaft has to turn by ${deg}/360 = ${num(1 / p, 4)} of a turn.`, `So in one second it makes ${num(1 / p, 4)} / ${under(d / want, 4)} = ${num(rate)} turns.`],
          sense: "A dentist's drill makes several thousand turns a second, so this is not hard to build.",
          proof: () => solve((n) => turned(want, n, d) - deg, rate / 9, rate * 7),
        };
      }
      if (r.chance(0.5)) {
        const [atom, m, temps] = r.pick([["sodium", 23, [700, 750, 800, 850]], ["potassium", 39, [600, 650, 700, 750]], ["rubidium", 85, [500, 550, 600]], ["cesium", 133, [450, 500, 550, 600]], ["silver", 108, [1200, 1300, 1400]], ["thallium", 204, [850, 900, 950]]] as const), T = r.pick(temps), s = Math.sqrt((3 * k * T) / (m * UNIT)), rate = s / (d * p);
        if (rate < 30 || rate > 600) return null;
        return {
          question: `An oven sends out ${atom} atoms (${n3(m * UNIT)} kg each) at ${num(T)} K. Two disks with slots sit ${d} m apart on one shaft, the second slot ${deg} degrees behind. How many turns a second let atoms with the speed √(3 k T/m) pass? (k = 1.38 × 10⁻²³ J/K)`,
          right: { value: rate, why: `The speed is ${num(s)} m/s, the flight takes ${num((d / s) * 1000)} thousandths of a second, and in this time the shaft must make ${num(1 / p)} of a turn.` },
          wrong: [
            { value: s / d, why: `At this rate the shaft makes a whole turn during the flight. It should turn by ${deg} degrees only.`, mistake: "miscounted", work: [`${num(s)} / ${d} = ${num(s / d)}`] },
            { value: rate / Math.sqrt(3), why: "You used the speed along one line inside the gas, √(k T/m). The question names √(3 k T/m).", mistake: "one-direction", work: [`√(k T/m) = ${num(s / Math.sqrt(3))} m/s`, `${num(s / Math.sqrt(3))} / ${d} / ${num(p)} = ${num(rate / Math.sqrt(3))}`] },
            { value: s, why: "That is the speed of the atoms. The rate of the shaft is still to be found.", mistake: "stopped-early", work: [`√(3 k T/m) = ${num(s)} m/s`] },
            { value: (s * p) / d, why: `You multiplied by ${num(p)}. A smaller angle needs a slower shaft.`, mistake: "upside-down", work: [`${num(s)} / ${d} × ${num(p)} = ${num((s * p) / d)}`] },
          ],
          typed: { unit: "turns a second", hint: "First the speed from the temperature, then the time of the flight, then the part of a turn that has to fit into it." },
          solution: [`3 k T/m = 3 × 1.38 × 10⁻²³ × ${num(T)} / ${under(m * UNIT)} = ${num(s * s)}, so the speed is ${num(s)} m/s.`, `The flight over ${d} m takes ${d} / ${num(s)} = ${num(d / s, 4)} s.`, `In this time the shaft has to turn by ${deg}/360 = ${num(1 / p, 4)} of a turn.`, `So it makes ${num(1 / p, 4)} / ${under(d / s, 4)} = ${num(rate)} turns in one second.`],
          sense: "If you count the atoms at many rates of the shaft, the curve of speeds grows on the paper point by point.",
          proof: () => { const w = Math.sqrt((k * T) / (m * UNIT)), hump = (x: number) => x * x * Math.exp(-((x / w) ** 2) / 2), speed = Math.sqrt(area((x) => x * x * hump(x), 0, 9 * w) / area(hump, 0, 9 * w)); return solve((n) => turned(speed, n, d) - deg, rate / 9, rate * 7); },
        };
      }
      const second = (d * N) / (1 + 1 / p);
      return {
        question: `Two disks sit ${d} m apart on a shaft that makes ${N} turns a second. The second slot is ${deg} degrees behind the first. The fastest ${beam.toLowerCase().replace("slow ", "")} that get through both have ${num(v)} m/s. What is the next lower speed that gets through as well?`,
        right: { value: second, why: `They arrive one whole turn later, after 1 + ${deg}/360 turns. That takes ${num((1 + 1 / p) / N, 4)} s, and ${d} m in this time is ${num(second)} m/s.` },
        wrong: [
          { value: d * N, why: `After exactly one turn the first slot is back at its place, but the second one is still ${deg} degrees behind.`, mistake: "miscounted", work: [`${d} × ${N} = ${num(d * N)} m/s`] },
          { value: v / 2, why: `Twice the time would be ${2 * deg} degrees, and there is no slot at that place.`, mistake: "miscounted", work: [`${num(v)} / 2 = ${num(v / 2)} m/s`] },
          { value: d * N * (1 + 1 / p), why: "You multiplied by the number of turns. More turns during the flight mean more time, so a lower speed.", mistake: "upside-down", work: [`${d} × ${N} × ${num(1 + 1 / p, 4)} = ${num(d * N * (1 + 1 / p))} m/s`] },
        ],
        typed: { unit: "m/s", hint: "When does the second slot come by for the second time?" },
        solution: [`The second slot passes the beam for the first time after ${deg}/360 of a turn.`, `After that it needs one whole turn to come by again: 1 + ${deg}/360 = ${num(1 + 1 / p, 4)} turns.`, `That takes ${num(1 + 1 / p, 4)} / ${N} = ${num((1 + 1 / p) / N, 4)} s.`, `${one === "atom" ? "An atom" : "A neutron"} that needs just this time flies at ${d} / ${num((1 + 1 / p) / N, 4)} = ${num(second)} m/s.`],
        sense: `That is much slower than ${num(v)} m/s, so one more disk in between is enough to stop them.`,
        proof: () => { let s = v * 0.97; for (; s > 1; s *= 0.9995) { const a = turned(s, N, d) % 360; if (Math.abs(a - deg) < 0.4) break; } return solve((q) => deg + 360 - turned(q, N, d), s * 0.9, s * 1.1); },
      };
    },
  },
  {
    id: "equal-shares", name: "Half a kT for each way to hold energy",
    spot: "The question speaks of shares or ways to move, of γ, or of the heat that a gas takes up.",
    teach: [
      "Think of a molecule as a coat with pockets. Heat puts the same amount, ½ kT on average, into each pocket. A helium atom has only three pockets, for flying along three directions. A pair of atoms has two more for turning. If its atoms shake, there are another two: one for the motion of the shaking and one for the stretched bond.",
      "Only flying pushes on a wall. So P V is kT for each molecule, whatever else it has in its pockets. But whoever wants to warm the gas must fill all the pockets.",
      "That is what γ measures: γ − 1 is the push, kT, divided by all the energy, ½ kT for each share. With s shares that is γ = 1 + 2/s. Few pockets: γ is large, and a quick squeeze makes the gas very hot, for all the work goes into the flying. Many pockets: the work is spread over all of them, little of it goes into the flying, and γ is close to 1.",
    ],
    see: {
      demo: { plot: "gammasqueeze" },
      guess: "Squeeze helium, γ = 1.67, quickly into half the space, and it goes from 300 K to 477 K. Now take γ = 1.40, for pairs of atoms that turn, and then 1.29, for pairs that shake as well. Will they get hotter than helium or less hot, from the same squeeze?",
      saw: "Less and less hot: 396 K and 367 K. A molecule with more pockets puts more of the work into turning and shaking, and less is left for flying.",
    },
    plan: [
      "List the shares: 3 for flying, 2 or 3 for turning, and 2 for each way of shaking that is awake.",
      "The energy of a molecule is ½ kT for each share.",
      "P V is kT for each molecule, so γ − 1 = 2 divided by the number of shares.",
      "Asked for heat? The same heat warms a molecule with more shares less.",
    ],
    say: {
      ask: "Why does the same heat warm helium more than it warms oxygen, for equal numbers of molecules?",
      points: ["Helium has only three ways to hold energy", "Oxygen also turns, which makes five", "Every way takes the same share", "So in oxygen the heat is spread over more shares, and each gets less"],
      model: "Temperature tells how much energy sits in each single way of moving. A helium atom can only fly, and that is three ways. An oxygen molecule can also turn, so it has five. If both get the same heat, helium splits it into three parts and oxygen into five. Each part is smaller in oxygen, so its temperature rises less.",
    },
    step: "Counting the places where energy can hide",
    before: { lesson: "gases", what: "why a quick squeeze heats a gas, and what γ is" },
    make: (r, level): Made | null => {
      /** Squeezes a gas with s shares a little, in tiny steps, and reads γ off the pressure. */
      const squeezed = (s: number, to = 0.9) => {
        const q = to ** (1 / 3000);
        let V = 1, T = 1;
        // The work P × (lost space) goes into the energy, s/2 for each degree. The pressure is the average of before and after.
        for (let i = 0; i < 3000; i++) { const next = V * q, lost = V - next, guess = T + ((T / V) * lost) / (s / 2); T += (((T / V + guess / next) / 2) * lost) / (s / 2); V = next; }
        return { T, gamma: Math.log(T / V) / -Math.log(V) };
      };
      if (level === 1) {
        const s = r.not(3, 12, [4]), kind = r.int(0, 2), molecule = r.pick(["A molecule of a gas", "In a certain vapor each molecule", "A molecule of a hot gas", "In an experiment each molecule of a gas"]);
        if (kind === 0) return {
          question: `${molecule} holds energy in ${s} equal shares: it ${s === 3 ? "only flies" : s < 7 ? "flies and turns" : "flies, turns and shakes"}. How much energy is that on average, in units of kT?`,
          right: { value: s / 2, why: `Each share is ½ kT, so ${s} of them make ${num(s / 2)} kT.` },
          wrong: [
            { value: s, why: "You gave a whole kT to each share. It is only half of that.", mistake: "miscounted", work: [`${s} × 1 = ${s}`] },
            ...(s !== 3 ? [{ value: 1.5, why: "That is the energy of flying alone, with three shares. Here there are more.", mistake: "miscounted", work: ["3 × ½ = 1.5"] }] : []),
            { value: 1 + 2 / s, why: "That is γ. The question asks for the energy.", mistake: "stopped-early", work: [`1 + 2/${s} = ${num(1 + 2 / s)}`] },
            { value: 2 / s, why: "You divided by the number of shares. More shares must hold more energy.", mistake: "upside-down", work: [`2 / ${s} = ${num(2 / s)}`] },
          ],
          typed: { unit: "kT", hint: "How much does each way to hold energy get?" },
          solution: ["In the old physics every independent way to hold energy as a square gets ½ kT on average.", `${s} shares hold ${s} × ½ = ${num(s / 2)} kT.`],
          sense: "A single helium atom has 1.5 kT. No molecule can have less, because all of them fly.",
          proof: () => { const half = area((x) => x * x * Math.exp(-x * x), -8, 8) / area((x) => Math.exp(-x * x), -8, 8); let sum = 0; for (let i = 0; i < s; i++) sum += half; return sum; },
        };
        const g1 = 1 + 2 / s;
        if (kind === 1) return {
          question: `${molecule} holds ${num(s / 2)} kT of energy on average. What is γ? (P V is kT for each molecule.)`,
          right: { value: g1, why: `γ − 1 is kT divided by ${num(s / 2)} kT, so γ = 1 + 1/${num(s / 2)} = ${num(g1)}.` },
          wrong: [
            { value: 1 / (s / 2), why: "That is γ − 1. The 1 is still missing.", mistake: "stopped-early", work: [`1 / ${num(s / 2)} = ${num(2 / s)}`] },
            { value: 1 + s / 2, why: "You turned the fraction over. More energy in the molecule must bring γ closer to 1.", mistake: "upside-down", work: [`1 + ${num(s / 2)} = ${num(1 + s / 2)}`] },
            { value: 1 + 1 / s, why: `You divided by ${s} kT. The energy is ${num(s / 2)} kT.`, mistake: "miscounted", work: [`1 + 1/${s} = ${num(1 + 1 / s)}`] },
          ],
          typed: { unit: "", hint: "P V = (γ − 1) × energy. Write it down for one molecule." },
          solution: ["For one molecule P V is kT, and P V is also (γ − 1) times its energy.", `So γ − 1 = kT / (${num(s / 2)} kT) = ${num(2 / s)}, and γ = ${num(g1)}.`],
          sense: `γ lies between 1 and 1.67 for every gas. The more a molecule can hold, the closer it is to 1.`,
          proof: () => squeezed(s).gamma,
        };
        return {
          question: `A thin gas has γ = ${num(g1, 4)}. How much energy does each molecule hold on average, in units of kT?`,
          right: { value: s / 2, why: `kT divided by the energy is γ − 1 = ${num(2 / s, 4)}, so the energy is 1 / ${num(2 / s, 4)} = ${num(s / 2)} kT.` },
          wrong: [
            { value: s, why: `That is the number of shares. Each of them holds only ½ kT.`, mistake: "stopped-early", work: [`2 / ${num(2 / s, 4)} = ${s}`] },
            { value: 1 / g1, why: `You forgot to take away the 1 first. It is γ − 1 that is kT divided by the energy.`, mistake: "miscounted", work: [`1 / ${num(g1, 4)} = ${num(1 / g1)}`] },
            { value: 2 / s, why: "That is γ − 1. The energy is one divided by it.", mistake: "upside-down", work: [`${num(g1, 4)} − 1 = ${num(2 / s, 4)}`] },
          ],
          typed: { unit: "kT", hint: "γ − 1 is kT divided by the energy of one molecule." },
          solution: [`P V = (γ − 1) × energy, and for one molecule P V is kT.`, `So the energy is kT / (γ − 1) = kT / ${num(2 / s, 4)} = ${num(s / 2)} kT.`],
          sense: s === 3 ? "Helium and argon are such gases. Their atoms only fly." : "Compare with helium: γ is 1.67, and it holds 1.5 kT.",
          proof: () => solve((q) => squeezed(2 * q).gamma - g1, 1, 9),
        };
      }
      if (level === 2) {
        const [name, turn, ways, shape] = r.pick([["water vapor", 3, 3, "bent"], ["carbon dioxide", 2, 4, "straight"], ["ammonia", 3, 6, "a small pyramid"], ["methane", 3, 9, "a carbon atom with four hydrogen atoms around it"], ["nitrogen", 2, 1, "a pair of atoms"], ["carbon monoxide", 2, 1, "a pair of atoms"], ["sulfur dioxide", 3, 3, "bent"], ["acetylene", 2, 7, "straight"]] as const);
        const awake = r.int(0, ways), s = 3 + turn + 2 * awake, all = 3 + turn + 2 * ways, once = 3 + turn + awake, energy = r.chance(0.35), show = (q: number) => (energy ? q / 2 : 1 + 2 / q);
        const T = r.pick(awake ? ["in the heat of a flame", "at a certain temperature", "in an experiment"] : ["in a cold pipe", "at a certain temperature", "in an experiment"]);
        return {
          question: `A molecule of ${name} is ${shape}. It flies in 3 directions, turns about ${turn} axes, and can shake in ${ways === 1 ? "one way" : `${ways} ways`}. Each way of shaking takes two shares, for motion and for stretch. Suppose that ${T} ${awake === 0 ? "none of the shaking is" : awake === ways ? `${ways === 1 ? "the shaking is" : "all of them are"}` : `${awake} of the ways to shake ${awake === 1 ? "is" : "are"}`} awake. ${energy ? "How much energy does the molecule hold, in units of kT?" : "What is γ?"}`,
          right: { value: show(s), why: `3 + ${turn}${awake ? ` + 2 × ${awake}` : ""} = ${s} shares. ${energy ? `Each has ½ kT, which makes ${num(s / 2)} kT.` : `γ = 1 + 2/${s} = ${num(1 + 2 / s)}.`}` },
          wrong: [
            ...(awake < ways ? [{ value: show(all), why: `You counted ${ways === 1 ? "the shaking" : `all ${ways} ways to shake`}. What is frozen takes no share.`, mistake: "every-motion-awake", work: [`3 + ${turn} + 2 × ${ways} = ${all} shares`, energy ? `${all} / 2 = ${num(all / 2)}` : `1 + 2/${all} = ${num(1 + 2 / all)}`] }] : []),
            ...(awake > 0 ? [{ value: show(once), why: "You gave one share to each way of shaking. It has two, one for the motion and one for the stretch.", mistake: "miscounted", work: [`3 + ${turn} + ${awake} = ${once} shares`, energy ? `${once} / 2 = ${num(once / 2)}` : `1 + 2/${once} = ${num(1 + 2 / once)}`] }] : []),
            { value: show(s - turn), why: "You left out the turning. It takes its shares as well.", mistake: "miscounted", work: [awake ? `3 + 2 × ${awake} = ${s - turn} shares` : "3 shares", energy ? `${s - turn} / 2 = ${num((s - turn) / 2)}` : `1 + 2/${s - turn} = ${num(1 + 2 / (s - turn))}`] },
            { value: energy ? s : 1 + 1 / s, why: "You gave a whole kT to each share. It is ½ kT.", mistake: "miscounted", work: [energy ? `${s} × 1 = ${s}` : `1 + 1/${s} = ${num(1 + 1 / s)}`] },
            ...(energy ? [] : [{ value: 2 / s, why: "That is γ − 1. The 1 is still missing.", mistake: "stopped-early", work: [`2 / ${s} = ${num(2 / s)}`] }]),
          ],
          typed: { unit: energy ? "kT" : "", hint: "Make a list: flying, turning, shaking. Only what is awake counts, and each way of shaking counts twice." },
          solution: [`Flying takes 3 shares and turning ${turn}.`, awake ? `Shaking: ${awake} ${awake === 1 ? "way" : "ways"} with two shares each, ${2 * awake} in all.` : "The shaking is frozen and takes nothing.", `Together that is ${s} shares of ½ kT, so ${num(s / 2)} kT for each molecule.`, ...(energy ? [] : [`γ − 1 = kT / (${num(s / 2)} kT) = ${num(2 / s)}, so γ = ${num(1 + 2 / s)}.`])],
          sense: awake ? "The more is awake, the more energy it holds and the closer γ comes to 1." : `With ${turn === 2 ? "2 axes to turn about, 1.40 is the value you know from air" : "3 axes to turn about, γ is 1.33"}.`,
          proof: () => (energy ? 0.5 * s * (area((x) => 2 * x * x * Math.exp(-x * x), -8, 8) / area((x) => Math.exp(-x * x), -8, 8)) : squeezed(s).gamma),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [single, pair] = [r.pick(["helium", "argon", "neon"]), r.pick(["nitrogen", "oxygen", "hydrogen"])], [a, b] = [r.int(1, 6), r.int(1, 6)], mean = (1.5 * a + 2.5 * b) / (a + b), value = 1 + 1 / mean;
        const made: Made = {
          question: `A tank at room temperature holds ${a} ${a === 1 ? "part" : "parts"} of ${single} and ${b} ${b === 1 ? "part" : "parts"} of ${pair}, counted in molecules. ${single[0].toUpperCase()}${single.slice(1)} only flies, and ${pair} flies and turns about two axes. What is γ of the mixture?`,
          right: { value, why: `On average a molecule holds (${a} × 1.5 + ${b} × 2.5) / ${a + b} = ${num(mean)} kT, so γ = 1 + 1/${num(mean)} = ${num(value)}.` },
          typed: { unit: "", hint: "What does an average molecule of the mixture hold? And P V is still kT for each of them." },
          wrong: r.shuffle([
            { value: 1 + 0.5 / mean, why: "You gave a whole kT to each share. It is ½ kT.", mistake: "miscounted", work: [`1 + 1/${num(2 * mean)} = ${num(1 + 0.5 / mean)}`] },
            { value: 1.4, why: `That is ${pair} alone. The ${single} holds less, so it brings γ up.`, mistake: "miscounted", work: ["1 + 1/2.5 = 1.4"] },
            { value: 1 + 1 / ((1.5 * a + 3.5 * b) / (a + b)), why: `You let the ${pair} shake as well. At room temperature its shaking is frozen.`, mistake: "every-motion-awake", work: [`(${a} × 1.5 + ${b} × 3.5) / ${a + b} = ${num((1.5 * a + 3.5 * b) / (a + b))}`, `1 + 1/${num((1.5 * a + 3.5 * b) / (a + b))} = ${num(1 + (a + b) / (1.5 * a + 3.5 * b))}`] },
            { value: 5 / 3, why: `That is ${single} alone. The ${pair} takes more energy for the same push.`, mistake: "miscounted", work: ["1 + 1/1.5 = 1.67"] },
            { value: 1 + mean, why: "You turned the fraction over. γ − 1 is the push divided by the energy.", mistake: "upside-down", work: [`1 + ${num(mean)} = ${num(1 + mean)}`] },
          ]),
          solution: [`Every molecule adds the same kT to P V, whatever it is.`, `The energies differ: ${single} has 3 shares, 1.5 kT, and ${pair} has 5 shares, 2.5 kT.`, `The average over ${a + b} molecules is (${num(1.5 * a)} + ${num(2.5 * b)}) / ${a + b} = ${num(mean, 4)} kT.`, `γ − 1 = 1/${num(mean, 4)} = ${num(1 / mean)}, so γ = ${num(value)}.`],
          sense: "It must lie between 1.40 and 1.67, and closer to the gas of which there is more.",
          proof: () => squeezed((3 * a + 5 * b) / (a + b)).gamma,
        };
        return r.chance(0.5) ? choose(made, (v) => num(v)) : made;
      }
      const [gas, s, what, pieces, frozen] = r.pick([["helium", 3, "atoms that only fly", "atoms", false], ["argon", 3, "atoms that only fly", "atoms", false], ["nitrogen", 5, "pairs of atoms that fly and turn, with the shaking frozen", "molecules", true], ["oxygen", 5, "pairs of atoms that fly and turn, with the shaking frozen", "molecules", true], ["iodine vapor", 7, "pairs of atoms that fly, turn and shake", "molecules", false], ["steam", 6, "bent molecules that fly and turn about three axes, with the shaking frozen", "molecules", false], ["methane", 6, "molecules that fly and turn about three axes, with the shaking frozen", "molecules", false]] as const);
      if (kind === 1) {
        const [base, sb, rest] = s === 3 ? (["nitrogen", 5, ", which has 5 shares"] as const) : (["helium", 3, ", which has 3 shares"] as const), dT = r.pick([10, 12, 15, 20, 30, 40, 50, 60]), value = (dT * sb) / s;
        return {
          question: `A certain heat warms ${base}${rest}, by ${dT} degrees in a closed bottle. The same heat goes into ${gas}: ${what}. There are as many ${pieces} of it as there were ${sb === 3 ? "atoms" : "molecules"} of ${base}. By how many degrees does it get warmer?`,
          right: { value, why: `The heat is spread over ${s} shares and not over ${sb}: ${dT} × ${sb} / ${s} = ${num(value)} degrees.` },
          wrong: [
            { value: (dT * s) / sb, why: `You turned the ratio over. More shares to fill means less for each, so a smaller rise.`, mistake: "upside-down", work: [`${dT} × ${s} / ${sb} = ${num((dT * s) / sb)}`] },
            { value: dT, why: "The same heat is not the same rise. It depends on how many shares have to be filled.", mistake: "miscounted", work: [`${dT} degrees for both`] },
            ...(frozen ? [{ value: (dT * 3) / 7, why: "You counted the shaking too. It is frozen and takes nothing.", mistake: "every-motion-awake", work: [`${dT} × 3 / 7 = ${num((dT * 3) / 7)}`] }] : [{ value: Math.abs(dT * (1 - sb / s)), why: "That is the difference between the two. The question asks for the rise itself.", mistake: "stopped-early", work: [`${dT} and ${num(value)} differ by ${num(Math.abs(dT - value))}`] }]),
          ],
          typed: { unit: "degrees", hint: "Heat = number of molecules × number of shares × ½ k × rise in temperature." },
          solution: ["In a closed bottle no work is done, so all the heat stays in the gas.", `One degree more means ½ k more in every share. ${base[0].toUpperCase()}${base.slice(1)} has ${sb} shares, ${gas} has ${s}.`, `So the rise times the number of shares is the same for both: ${dT} × ${sb} = rise × ${s}.`, `Rise = ${dT * sb} / ${s} = ${num(value)} degrees.`],
          sense: s > sb ? "More pockets to fill, so each gets less." : "Fewer pockets to fill, so each gets more.",
          proof: () => { let heat = dT * sb * 500, rise = 0; while (heat > 0) { heat -= s; rise += 0.002; } return rise; },
        };
      }
      const T = r.pick(gas === "iodine vapor" ? [480, 500, 550, 600] : gas === "steam" ? [380, 400, 420, 450] : [280, 290, 300, 320, 400]), f = r.pick([2, 3, 4, 5, 6, 8]), value = T * f ** (2 / s);
      // Much hotter than this the shaking would no longer be frozen.
      if ((s === 5 || s === 6) && value > 600) return null;
      return {
        question: `${gas[0].toUpperCase()}${gas.slice(1)} at ${T} K consists of ${what}. It is squeezed into 1/${f} of its space, so quickly that no heat escapes. How hot does it get, in kelvins? (P V^γ stays the same, and P V goes with T.)`,
        right: { value, why: `γ − 1 = 2/${s}, and T grows by the factor ${f}^(2/${s}) = ${num(f ** (2 / s))}. That gives ${num(value)} K.` },
        wrong: [
          { value: T * f, why: `You let the temperature grow as much as the space shrinks. It grows only by the power γ − 1 of that.`, mistake: "lost-square", work: [`${T} × ${f} = ${num(T * f)} K`] },
          { value: T * f ** (1 + 2 / s), why: "You used the power γ. That belongs to the pressure. For the temperature it is γ − 1.", mistake: "miscounted", work: [`γ = 1 + 2/${s} = ${s + 2}/${s}`, `${T} × ${f}^(${s + 2}/${s}) = ${num(T * f ** (1 + 2 / s))} K`] },
          frozen ? { value: T * f ** (2 / 7), why: "You counted the shaking too, with 7 shares. In so short a time and at such temperatures it takes nearly nothing.", mistake: "every-motion-awake", work: ["γ − 1 = 2/7", `${T} × ${f}^(2/7) = ${num(T * f ** (2 / 7))} K`] } : { value: T * f ** (1 / s), why: `You gave a whole kT to each share, so that γ − 1 came out as 1/${s}. Each share is ½ kT, and γ − 1 is 2/${s}.`, mistake: "miscounted", work: [`${T} × ${f}^(1/${s}) = ${num(T * f ** (1 / s))} K`] },
        ],
        typed: { unit: "K", hint: "From P V^γ = constant and P V going with T you get: T × V^(γ − 1) stays the same." },
        solution: [`${s} shares mean γ − 1 = 2/${s} = ${num(2 / s)}.`, `P V^γ is P V times V^(γ − 1), and P V goes with T. So T × V^(γ − 1) stays the same.`, `The space shrinks to 1/${f}, so T grows by the factor ${f}^(2/${s}) = ${num(f ** (2 / s), 4)}.`, `${T} × ${num(f ** (2 / s), 4)} = ${num(value)} K.`],
        sense: s === 3 ? "All the work goes into flying, so atoms that fly alone get the hottest." : "The other shares take a part of the work, so it gets less hot than helium would.",
        proof: () => T * squeezed(s, 1 / f).T,
      };
    },
  },
  {
    id: "lump-against-kt", name: "One lump against kT",
    spot: "Energy comes in lumps here: a molecule shakes or turns, and you are asked how big a lump is, or whether this motion is awake at some temperature.",
    teach: [
      "A drinks machine takes only 20-dollar bills. People get pocket money by chance, about one dollar at a time. Is anybody drinking? Hardly ever, though the machine is running and nobody is forbidden to use it. Hand out 200 dollars on average, and nearly everyone does. The machine has not changed.",
      "A molecule that shakes or turns is such a machine. It takes energy only in lumps. The hits hand out about kT. The chance to hold one lump is e^(−lump/(k T)), so what counts is one number: how many kT is one lump? Much more than 1: frozen. Much less than 1: awake, with its full share.",
      "What makes a lump big? For shaking it is ħ ω, so whatever swings fast: light atoms on a stiff bond. For turning it is ħ²/I, so whatever is easy to swing around: light atoms close together. Both times the light, small, stiff things are frozen, and the heavy, loose ones are awake.",
    ],
    see: {
      demo: { plot: "frozen" },
      guess: "Set one lump to 0.5 eV, as in hydrogen, and read off at 300 K. How much of the shaking is awake? Then set 0.03 eV, as in iodine. Iodine atoms are 127 times heavier. Are they more frozen or less?",
      saw: "In hydrogen it is 0%, and γ is 1.40. In iodine it is 89%, and γ is about 1.29. The heavy atoms swing slowly, so their lumps are small, and kT can pay for them. At 3,000 K hydrogen is about 74% awake as well.",
    },
    plan: [
      "Find the size of one lump: given, or ħ ω for shaking, or ħ²/I for turning.",
      "Find kT in the same unit. In a warm room it is about 0.025 eV.",
      "Divide the lump by kT. Far above 1 means frozen, far below 1 means awake.",
      "To compare two molecules, ask how the mass, the stiffness or the distance changes ω or I. Watch for squares and roots.",
    ],
    say: {
      ask: "If hits hand out energy all the time, why does nitrogen in a warm room not shake at all?",
      points: ["Shaking takes energy only in lumps", "One lump of nitrogen is about 11 kT in a warm room", "A hit offers about kT", "So hardly any molecule ever gets a whole lump"],
      model: "A molecule cannot take a little bit of shaking. It takes a whole lump or nothing. For nitrogen one lump is about eleven times as much as the kT that a hit has to offer in a warm room. Now and then a hit brings that much, but only for about one molecule in 75,000. So the shaking takes up practically no heat. In a hot flame it is different.",
    },
    step: "Energy comes in lumps",
    before: { lesson: "waves-and-particles", what: "why something trapped can have only certain energies" },
    make: (r, level): Made | null => {
      const SHAKES = [["hydrogen", 0.52], ["nitrogen", 0.29], ["oxygen", 0.19], ["carbon monoxide", 0.27], ["nitric oxide", 0.23], ["fluorine", 0.11], ["chlorine", 0.069], ["bromine", 0.04], ["iodine", 0.027], ["hydrogen chloride", 0.36]] as const;
      /** Below this there is hardly any vapor left of them, in kelvins. */
      const vapor = (gas: string) => (gas === "iodine" ? 350 : gas === "bromine" ? 280 : 240);
      if (level === 1) {
        const [gas, lump] = r.pick(SHAKES), T = r.pick([200, 250, 300, 400, 500, 600, 800, 1000, 1500, 2000, 3000]), kT = K_EV * T, x = lump / kT;
        // Loosely bound pairs come apart when it is very hot, and they are no gas when it is cold.
        const cold = lump < 0.1 && T < vapor(gas);
        if (r.chance(0.35)) return {
          question: `One lump of shaking in ${gas} is ${lump} eV. At which temperature is kT just as big as this lump? (k = 8.62 × 10⁻⁵ eV/K)`,
          right: { value: lump / K_EV, why: `T = ${lump} / (8.62 × 10⁻⁵) = ${num(lump / K_EV)} K.` },
          wrong: [
            { value: (lump / K_EV) * (2 / 3), why: "You set 3/2 kT equal to the lump. The question asks where a single kT is as big.", mistake: "miscounted", work: [`${lump} / (1.5 × 8.62 × 10⁻⁵) = ${num((lump / K_EV) * (2 / 3))} K`] },
            { value: lump / K_EV - 273, why: "That is the temperature in °C. The question asks for kelvins, which count from absolute zero.", mistake: "units-mixed", work: [`${num(lump / K_EV, 4)} − 273 = ${num(lump / K_EV - 273, 4)}`] },
            { value: lump / 0.025, why: `That is how many kT the lump is in a warm room. It is not yet a temperature.`, mistake: "stopped-early", work: [`${lump} / 0.025 = ${num(lump / 0.025)}`] },
          ],
          typed: { unit: "K", hint: "Set k T equal to the lump and solve for T." },
          solution: [`We want k T = ${lump} eV.`, `T = ${lump} / (8.62 × 10⁻⁵) = ${num(lump / K_EV)} K.`],
          sense: `In a room, at 295 K, one lump is about ${num(lump / (K_EV * 295), 2)} kT. So there this motion is ${lump > 0.15 ? "frozen" : lump > 0.05 ? "only partly awake" : "largely awake"}.`,
          proof: () => { let T2 = 0; const step = (0.1 * CHARGE) / k / 5000; for (let e2 = 0; e2 < lump * CHARGE; e2 += k * step) T2 += step; return T2; },
        };
        if (cold || (lump < 0.15 && T > 1000)) return null;
        return {
          question: `One lump of shaking in ${gas} is ${lump} eV. How many kT is that at ${num(T)} K? (k = 8.62 × 10⁻⁵ eV/K)`,
          right: { value: x, why: `kT is ${n3(kT, 4)} eV, and ${lump} / ${under(kT, 4)} = ${num(x)}.` },
          wrong: [
            { value: 1 / x, why: "You divided kT by the lump. That tells which part of a lump kT is.", mistake: "upside-down", work: [`${n3(kT, 4)} / ${lump} = ${n3(1 / x)}`] },
            { value: x / 1.5, why: "You used 3/2 kT, the energy of flying. The question asks for a single kT.", mistake: "miscounted", work: [`${lump} / (1.5 × ${n3(kT, 4)}) = ${num(x / 1.5)}`] },
            { value: lump / (K_EV * (T - 273)), why: `You took away 273. But ${num(T)} K already counts from absolute zero.`, mistake: "units-mixed", work: [`${num(T)} − 273 = ${num(T - 273)}`, `${lump} / (8.62 × 10⁻⁵ × ${num(T - 273)}) = ${num(lump / (K_EV * (T - 273)))}`] },
          ].filter((w) => w.value > 0),
          typed: { unit: "kT", hint: "First find kT in electronvolts." },
          solution: [`kT = 8.62 × 10⁻⁵ × ${num(T)} = ${n3(kT, 4)} eV.`, `One lump is ${lump} / ${under(kT, 4)} = ${num(x)} kT.`],
          sense: x > 4 ? "That is more than a hit usually brings, so nearly all molecules sit on the lowest rung." : x < 1.2 ? "A hit can easily pay for that, so this motion is awake." : "Some hits can pay for that and most cannot, so this motion is only partly awake.",
          proof: () => { let left = lump * CHARGE, count = 0; const bit = (k * T) / 1000; while (left > 0) { left -= bit; count++; } return count / 1000; },
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [gas, m, w] = r.pick([["nitrogen", 14, 1.48], ["oxygen", 16, 1.63], ["fluorine", 19, 1.91], ["chlorine", 35.5, 2.68], ["bromine", 80, 3.08], ["iodine", 127, 3.6], ["heavy hydrogen", 2, 1], ["lithium vapor", 7, 3.61], ["sodium vapor", 23, 4.16]] as const), grow = m * w * w, inK = r.chance(0.5), value = inK ? 175 / grow : grow;
          return {
            question: `In ${gas} each atom is ${m} times as heavy as in hydrogen, and the two are ${w === 1 ? "just as far" : `${w} times as far`} apart. Hydrogen's first lump of turning is worth 175 K. ${inK ? `How many kelvins is the first lump of ${gas} worth?` : `How many times smaller is the first lump of ${gas}?`}`,
            right: { value, why: `I = ½ m d² is ${m} × ${w}² = ${num(grow)} times as large, and the lump is ħ²/I.${inK ? ` So 175 / ${num(grow)} = ${num(value)} K.` : ""}` },
            wrong: [
              { value: inK ? 175 / (m * w) : m * w, why: "The distance counts with its square, because I = ½ m d².", mistake: "lost-square", work: [`${m} × ${w} = ${num(m * w)}`, ...(inK ? [`175 / ${num(m * w)} = ${num(175 / (m * w))} K`] : [])] },
              { value: inK ? 175 / m : m, why: "You counted only the mass. The distance between the atoms matters as well, and with its square.", mistake: "miscounted", work: [inK ? `175 / ${m} = ${num(175 / m)} K` : `${m} times as heavy, ${m} times smaller`] },
              { value: inK ? 175 * grow : 1 / grow, why: "It is the other way around. What is hard to turn has a small lump, because I stands below in ħ²/I.", mistake: "upside-down", work: [inK ? `175 × ${num(grow)} = ${num(175 * grow)} K` : `1 / ${num(grow)} = ${num(1 / grow)}`] },
              { value: inK ? 175 / Math.sqrt(grow) : Math.sqrt(grow), why: "The root belongs to shaking, where the lump is ħ ω. For turning it is ħ²/I, with no root.", mistake: "lost-square", work: [`√${num(grow)} = ${num(Math.sqrt(grow))}`, ...(inK ? [`175 / ${num(Math.sqrt(grow))} = ${num(175 / Math.sqrt(grow))} K`] : [])] },
            ],
            typed: { unit: inK ? "K" : "times", hint: "The lump is ħ²/I, and I = ½ m d². How many times larger is I?" },
            solution: ["The first lump of turning is E = ħ²/I, with I = ½ m d² for two equal atoms.", `The mass is ${m} times as large. ${w === 1 ? "The distance is the same." : `The distance is ${w} times as large, and its square ${num(w * w)} times.`}`, `So I is ${m} × ${num(w * w)} = ${num(grow)} times as large, and the lump is ${num(grow)} times smaller${inK ? `: 175 / ${num(grow)} = ${num(value)} K` : ""}.`],
            sense: m === 2 ? "Heavy hydrogen has the same bond and only heavier nuclei. It stops turning at about half the temperature." : `Long before it gets that cold, ${gas.replace(" vapor", "")} is a solid or a liquid. So as a gas it always turns freely.`,
            proof: () => { const lump = (mm: number, dd: number) => { const p = (Math.SQRT2 * HBAR) / dd; return (p * p) / mm; }; const a = lump(1.67e-27, 0.74e-10), b = lump(1.67e-27 * m, 0.74e-10 * w); return inK ? (175 * b) / a : a / b; },
          };
        }
        if (kind === 1) {
          const [gas, lump] = r.pick(SHAKES), by = r.pick(["mass", "bond"] as const), f = r.pick(by === "mass" ? [2, 3, 4, 1.5, 9] : [2, 4, 9, 0.5, 0.25, 3]), up = by === "bond", value = lump * (up ? Math.sqrt(f) : 1 / Math.sqrt(f)), mV = value * 1000, L = lump * 1000;
          return {
            question: `One lump of shaking in ${gas} is ${num(L)} thousandths of an eV. Think of a molecule ${up ? `with the same atoms, but with a bond ${f < 1 ? `only ${f} times as stiff` : `${f} times as stiff`}` : `with the same bond, but with atoms ${f} times as heavy`}. How big is one lump there?`,
            right: { value: mV, why: `ω = √(K/m), so the lump changes by √${num(f)} = ${num(Math.sqrt(f))}, and it gets ${mV > L ? "larger" : "smaller"}.` },
            wrong: [
              { value: up ? L * f : L / f, why: `You let the lump change evenly with the ${up ? "stiffness" : "mass"}. But ω goes with the root.`, mistake: "lost-square", work: [`${num(L)} ${up ? "×" : "/"} ${f} = ${num(up ? L * f : L / f)}`] },
              { value: up ? L / Math.sqrt(f) : L * Math.sqrt(f), why: up ? `A ${f > 1 ? "stiffer bond swings faster" : "softer bond swings more slowly"}, so its lump is ${f > 1 ? "larger" : "smaller"}.` : "Heavier atoms swing more slowly on the same bond, so the lump is smaller.", mistake: up ? "upside-down" : "heavy-is-frozen", work: [`${num(L)} ${up ? "/" : "×"} √${f} = ${num(up ? L / Math.sqrt(f) : L * Math.sqrt(f))}`] },
              { value: L, why: `The lump is ħ ω, and ω depends on the ${up ? "stiffness" : "mass"}.`, mistake: "miscounted", work: [`${num(L)}, as before`] },
            ],
            typed: { unit: "thousandths of an eV", hint: "The lump is ħ ω, and for a mass on a spring ω = √(K/m)." },
            solution: ["The lump is ħ ω, so ask how fast it swings.", `On a spring ω = √(K/m). ${up ? `The stiffness K is ${f} times as large` : `The mass is ${f} times as large`}, so ω changes by the factor ${up ? `√${f}` : `1/√${f}`} = ${num(value / lump)}.`, `${num(L)} × ${num(value / lump)} = ${num(mV)} thousandths of an eV.`],
            sense: !up && f === 2 ? "Heavy hydrogen is just such a case. Its atoms are twice as heavy as those of plain hydrogen, and one lump is 0.37 eV and not 0.52." : `In a warm room kT is about 25 thousandths of an eV. So there this motion is ${mV > 160 ? "frozen" : mV < 40 ? "largely awake" : "partly awake"}.`,
            // Swing it once in small steps, and compare the times.
            proof: () => { const quarter = (K: number, m: number) => { let x = 1, v = 0, t = 0; const dt = 1 / 2000 / Math.sqrt(K / m); while (x > 0) { v -= (K / m) * x * dt; x += v * dt; t += dt; } return t; }; return (L * quarter(1, 1)) / quarter(up ? f : 1, up ? 1 : f); },
          };
        }
        const PAIRS = [["hydrogen", 1, 575], ["heavy hydrogen", 2, 575], ["nitrogen", 14, 2290], ["oxygen", 16, 1180], ["fluorine", 19, 470], ["chlorine", 35.5, 320], ["bromine", 80, 245], ["iodine", 127, 170], ["sodium vapor", 23, 17], ["lithium vapor", 7, 25]] as const;
        const three = r.some(PAIRS, 3).toSorted((a, b) => b[2] / b[1] - a[2] / a[1]), [first] = three, heavy = three.reduce((a, b) => (b[1] > a[1] ? b : a)), rest = three.filter((g2) => g2 !== first && g2 !== heavy)[0], w = (g2: readonly [string, number, number]) => HBAR * Math.sqrt((2 * g2[2]) / (g2[1] * UNIT)) / CHARGE;
        if (first === heavy || w(first) < 1.25 * w(three[1])) return null;
        const list = r.shuffle(three).map((g2) => `${g2[0]} (each atom ${g2[1]} ${g2[1] === 1 ? "unit" : "units"}, stiffness ${num(g2[2])} N/m)`).join(", ");
        return {
          question: `Three gases of paired atoms are very hot, and all their molecules shake: ${list}. All three are cooled together. In which one does the shaking freeze first?`,
          right: { text: `In ${first[0]}`, value: first[0], why: `It has the largest stiffness for its mass, so it swings fastest, and its lump of ${num(w(first), 2)} eV is the largest.` },
          wrong: [
            { text: `In ${heavy[0]}, because its atoms are the hardest to shake`, value: heavy[0], why: `Heavy atoms swing slowly, so their lumps are small. In ${heavy[0]} one lump is only ${num(w(heavy), 2)} eV.`, mistake: "heavy-is-frozen" },
            { text: "In all of them at the same moment, since they have the same temperature", value: "all", why: "kT is the same for all of them. But the lumps are not, and what counts is the lump compared with kT.", mistake: "every-motion-awake" },
            { text: `In ${rest[0]}`, value: rest[0], why: `${rest[2] > first[2] ? "Its bond is stiffer, that is true. But its atoms are heavier as well, and here that counts for more." : rest[1] < first[1] ? "Its atoms are lighter, that is true. But its bond is softer as well, and here that counts for more." : "Mass and stiffness both count."} One lump is only ${num(w(rest), 2)} eV, so kT can pay for it down to a lower temperature than in ${first[0]}.`, mistake: "miscounted" },
          ],
          solution: ["A motion freezes when kT falls below the size of one lump. So look for the largest lump.", "The lump is ħ ω, and ω = √(K/m). So compare stiffness divided by mass.", `${three.map((g2) => `${num(g2[2])} / ${g2[1]} = ${num(g2[2] / g2[1])} for ${g2[0]}`).join(", ")}.`, `The largest is ${first[0]}, so it freezes first.`],
          sense: "Light atoms on a stiff bond freeze first, heavy atoms on a soft bond last.",
          proof: () => { /* How long the bond takes to snap back. */ const swing = ([, m, K]: readonly [string, number, number]) => { let x = 1, v = 0, t = 0; while (x > 0) { v -= (K / m) * x * 1e-4; x += v * 1e-4; t += 1e-4; } return t; }; return three.toSorted((a, b) => swing(a) - swing(b))[0][0]; },
        };
      }
      if (r.chance(0.5)) {
        const [gas, m, d] = r.pick([["hydrogen", 1.008, 0.74], ["heavy hydrogen", 2.014, 0.74], ["nitrogen", 14.0, 1.1], ["oxygen", 16.0, 1.21], ["fluorine", 19.0, 1.42], ["lithium vapor", 7.0, 2.67], ["tritium, the heaviest kind of hydrogen,", 3.016, 0.74], ["chlorine", 35.5, 1.99], ["bromine", 79.9, 2.28]] as const), n = r.pick([1, 1, 1, 2, 3]), I = (0.5 * m * UNIT * (d * 1e-10) ** 2), one = 1.055e-34 ** 2 / I / k, value = one * n;
        const step = `${n === 1 ? "first lump of turning, the step" : "step"} from n = ${n - 1} to n = ${n}`;
        return {
          question: `In ${gas} each atom has ${n3(m * UNIT)} kg, and the two are ${d} × 10⁻¹⁰ m apart. The energy of turning is n (n + 1) ħ²/(2 I). Take the ${step}, and divide its energy by k. How many kelvins is it worth? (ħ = 1.055 × 10⁻³⁴ J·s, k = 1.38 × 10⁻²³ J/K)`,
          right: { value, why: `I = ½ m d² = ${n3(I, 4)} kg·m². The step is ${n === 1 ? "" : `${n} `}ħ²/I = ${n3(value * k, 4)} J, and divided by k that is ${num(value)} K.` },
          wrong: [
            { value: value / 2, why: "You took I = m d². But each atom circles at only ½ d from the middle, and two of them make 2 × m × (½ d)² = ½ m d².", mistake: "miscounted", work: [`I = m d² = ${n3(2 * I, 4)}`, `${n3(value * k, 4)} / 2 / (1.38 × 10⁻²³) = ${num(value / 2)} K`] },
            { value: value / 4, why: "You let each atom circle at the full distance d. They circle around the middle between them, so at ½ d.", mistake: "miscounted", work: [`I = 2 m d² = ${n3(4 * I)}`, `The lump comes out 4 times too small: ${num(value / 4)} K`] },
            ...(n > 1 ? [{ value: one, why: `That is the first step, from n = 0 to n = 1. Higher up the steps get larger.`, mistake: "miscounted", work: [`ħ²/I / k = ${num(one)} K`] }, { value: (one * n * (n + 1)) / 2, why: `That is the whole energy at n = ${n}. The step is only what is added after n = ${n - 1}.`, mistake: "stopped-early", work: [`${n} × ${n + 1} / 2 × ${num(one, 4)} = ${num((one * n * (n + 1)) / 2)} K`] }] : [{ value: value * d, why: "The distance goes in with its square.", mistake: "lost-square", work: [`I = ½ m d, with ${d} only once`] }]),
          ],
          typed: { unit: "K", hint: "Each atom circles at half the distance, so I = 2 × m × (½ d)² = ½ m d². Put n and n − 1 into the energy and take the difference." },
          solution: [
            `Each atom circles at ½ d around the middle, so I = 2 × m × (½ d)² = ½ m d² = ${n3(I, 4)} kg·m².`,
            n === 1 ? "At n = 0 the energy is zero, and at n = 1 it is 2 ħ²/(2 I) = ħ²/I. The step is ħ²/I." : `At n = ${n} the energy is ${n * (n + 1)} ħ²/(2 I), and at n = ${n - 1} it is ${n * (n - 1)} ħ²/(2 I). The step is ${2 * n} ħ²/(2 I) = ${n} ħ²/I.`,
            `ħ²/I = (1.055 × 10⁻³⁴)² / ${under(I, 4)} = ${n3(one * k, 4)} J${n === 1 ? "" : `, and ${n} times that is ${n3(value * k, 4)} J`}.`,
            `Divide by k = 1.38 × 10⁻²³ J/K: ${num(value)} K.`,
          ],
          sense: m > 6 ? "This is far below the temperature at which the gas turns liquid. So it never stops turning as a gas." : "Every kind of hydrogen turns liquid only at 20 to 25 K. So in the cold one can watch this gas stop turning.",
          // Another way: the momentum of each atom from its angular momentum, and then the energy of two flying atoms.
          proof: () => { const energy = (q: number) => { const L = Math.sqrt(q * (q + 1)) * HBAR, p = L / 2 / ((d * 1e-10) / 2); return (2 * p * p) / (2 * m * UNIT); }; return (energy(n) - energy(n - 1)) / k; },
        };
      }
      const [gas, lump] = r.pick(SHAKES), N = r.pick([5, 10, 20, 50, 100, 1000]), L = round(Math.log(N)), T = lump / (K_EV * L);
      if (T < vapor(gas) || T > 3500) return null;
      return {
        question: `One lump of shaking in ${gas} is ${lump} eV. At which temperature is there one molecule on the second rung for every ${num(N)} on the lowest? (k = 8.62 × 10⁻⁵ eV/K, and e^(${num(L)}) = ${num(N)})`,
        right: { value: T, why: `The second rung is rarer by e^(lump/(k T)) = ${num(N)}, so the lump is ${num(L)} kT, and T = ${lump} / (${num(L)} × 8.62 × 10⁻⁵) = ${num(T)} K.` },
        wrong: [
          { value: lump / K_EV, why: "There kT is as big as a whole lump, and the second rung holds one for every 2.7. So much heat is not needed.", mistake: "miscounted", work: [`${lump} / (8.62 × 10⁻⁵) = ${num(lump / K_EV)} K`] },
          { value: lump / K_EV / N, why: `You divided by ${num(N)}. The ratio stands in a power of e, so divide by ${num(L)}.`, mistake: "cost-counts-evenly", work: [`${num(lump / K_EV)} / ${num(N)} = ${num(lump / K_EV / N)} K`] },
          { value: (lump / K_EV) * L, why: `You multiplied by ${num(L)}. A rarer second rung means a colder gas, so divide.`, mistake: "upside-down", work: [`${num(lump / K_EV, 4)} × ${num(L)} = ${num((lump / K_EV) * L)} K`] },
        ],
        typed: { unit: "K", hint: `How many kT must the lump be, so that e to that power is ${num(N)}?` },
        solution: ["By Boltzmann's law the second rung is rarer than the lowest by the factor e^(lump/(k T)).", `This factor has to be ${num(N)}, so the lump must be ${num(L)} kT.`, `k T = ${lump} / ${num(L)} = ${num(lump / L, 4)} eV.`, `T = ${num(lump / L, 4)} / (8.62 × 10⁻⁵) = ${num(T)} K.`],
        sense: `${lump > 0.15 ? "In a warm room this motion is nearly asleep." : "Even in a warm room or not far above it this motion has begun."} It wakes up bit by bit, and there is no temperature at which it switches on.`,
        proof: () => solve((t) => climb((lump * CHARGE) / (k * t)) - 1 / N, T / 5, T * 5),
      };
    },
  },
];

export const coach: LessonCoach = {
  lesson: "statistical-mechanics", mistakes, ideas,
  questions: {
    // If pressure halves every 5.5 km, what fraction is left at 11 km?
    "1atcb58": {
      idea: "same-share", level: 1,
      typed: [
        { value: 0, why: "You took away 50 for the first 5.5 km and 50 for the second. But the second stretch takes half of what is still there.", mistake: "same-amount", work: ["100 − 50 − 50 = 0"] },
        { value: 50, why: "That is what is left at 5.5 km. In 11 km there is room for a second halving.", mistake: "miscounted", work: ["100 / 2 = 50"] },
        { value: 12.5, why: "That is one halving too many. It is what is left at 16.5 km.", mistake: "miscounted", work: ["100, 50, 25, 12.5"] },
        { value: 75, why: "That share is gone. The question asks for what is left.", mistake: "stopped-early", work: ["100 − 25 = 75"] },
      ],
      solution: ["11 km are two stretches of 5.5 km.", "The first one leaves half of 100 percent, which is 50.", "The second one leaves half of these 50, which is 25 percent."],
      sense: "At the top of Everest, at 8.8 km, about a third is left. So at 11 km it must be less than that, and still more than nothing.",
    },
    // Air becomes thinner with height. Are the molecules higher up slower?
    "1xfq7ow": {
      idea: "same-mix", level: 2, options: [{ mistake: "half-the-trip" }, { mistake: "goes-with-speed" }, null],
      solution: ["Each molecule that climbs pays m g h and gets slower. That much is true.", "But the slow ones turn around before they arrive. Only those that started fast get up there.", "The two effects cancel exactly, because in a gas each further kT of energy is rarer by the same factor.", "So the temperature is the same and the mix of speeds is the same. There are only fewer molecules."],
      sense: "On real mountains it is colder. That comes from wind and rising air, and not from the climbing of single molecules.",
    },
    // In still air at 285 K, nitrogen halves about every 6 km. In how many km does helium halve?
    "1ciwd51": {
      idea: "same-share", level: 2,
      typed: [
        { value: 0.857, why: "You divided by 7. But the lighter gas pays less for each meter, so it must reach higher, not stay lower.", mistake: "upside-down", work: ["6 / 7 = 0.86 km"] },
        { value: 6, why: "You left out the mass. In still air every gas makes its own atmosphere, as if the others were not there.", mistake: "miscounted", work: ["6 km, as for nitrogen"] },
        { value: 15.87, why: "The root of the mass belongs to the speed. The cost of climbing is m g h, with the plain mass.", mistake: "lost-square", work: ["6 × √7 = 15.9 km"] },
        { value: 294, why: "You used the factor 7 twice. In m g h the mass stands only once.", mistake: "lost-square", work: ["6 × 7 × 7 = 294 km"] },
      ],
      solution: ["One half is left where the climb has cost one molecule a certain amount, 0.69 kT. That is the same amount for every gas.", "The cost is m g h, and T and g are the same for both.", "The helium atom has one seventh of the mass, so it can climb seven times as high for the same cost: 7 × 6 = 42 km."],
      sense: "Lighter means higher. In the real air you do not find this so low down, because the wind stirs everything up to about 100 km.",
    },
    // One place costs a molecule 3 kT more than another. How many times rarer are molecules there?
    oekhwa: {
      idea: "cost-against-kt", level: 1,
      typed: [
        { value: 3, why: "The cost is 3 kT. But the crowd does not shrink evenly with it. There is a factor of 2.718 for each kT.", mistake: "cost-counts-evenly", work: ["3 kT, so 3 times"] },
        { value: 8.154, why: "You multiplied 2.718 by 3. It has to be multiplied by itself, three times in all.", mistake: "cost-counts-evenly", work: ["3 × 2.718 = 8.15"] },
        { value: 7.39, why: "That is the factor for 2 kT. One more is missing.", mistake: "miscounted", work: ["2.718 × 2.718 = 7.39"] },
        { value: 0.0498, why: "That is the share that is left there, about 5 percent. How many times rarer is one divided by this.", mistake: "upside-down", work: ["e^(−3) = 0.0498"] },
      ],
      solution: ["By Boltzmann's law the crowd goes as e^(−U/(k T)). Here U/(k T) is 3.", "Take the 3 kT one at a time. The first makes them 2.718 times rarer, the second again 2.718 times, and the third once more.", "2.718 × 2.718 × 2.718 = 20.1."],
      sense: "So about 5 in every 100 are left compared with the cheap place. A few kT already make a big difference.",
    },
    // In a closed jar half full of water, some molecules are always in the air above. Why don't they all go back in?
    "1x0uuwn": {
      idea: "price-and-places", level: 2, options: [null, { mistake: "needs-a-holder" }, { mistake: "energy-alone" }],
      solution: ["In the water a molecule has low energy, because the others attract it. So a place in the water is cheap, and a place in the air is costly.", "The chance of one certain place in the air is e to the power of minus the cost over kT. That is tiny, but it is not zero.", "And there are a great many such places, because the vapor is so thin. All these tiny chances together make up a certain amount of vapor.", "Then each second as many molecules come back as break loose, and the amount stays."],
      sense: "Warm the jar, and there is more vapor. Cool it, and drops form on the glass. The price is the same, but kT has changed.",
    },
    // The bell says that the most likely upward speed is zero. The hump says that almost no molecule is nearly at rest.
    "13uyg5s": {
      idea: "spread-of-speeds", level: 2, options: [{ mistake: "curves-clash" }, null, { mistake: "curves-clash" }],
      solution: ["The two curves answer two questions. The bell is about the speed along one line, up or down. The hump is about the whole speed, in any direction.", "No upward speed is common, because the molecule can still race sideways.", "To be nearly at rest, all three parts of the speed must be small at once. That is a rare accident.", "In numbers: 13 in 100 have an upward part below 50 m/s, and only 1 in 800 has a whole speed below 50 m/s."],
      sense: "It is like darts. The most common miss to the side is about zero, and yet hardly any dart hits the exact center.",
    },
    // Two disks sit 0.5 m apart on a shaft that turns 100 times a second.
    "2wrd5i": {
      idea: "turning-gate", level: 2,
      typed: [
        { value: 50, why: "You gave the atom the time of a whole turn. The second slot is open after only a quarter of it.", mistake: "miscounted", work: ["1 / 100 = 0.01 s", "0.5 / 0.01 = 50 m/s"] },
        { value: 40, why: "This speed gets through too, after one and a quarter turns. But the question asks for the highest one.", mistake: "miscounted", work: ["1.25 / 100 = 0.0125 s", "0.5 / 0.0125 = 40 m/s"] },
        { value: 12.5, why: "You turned the quarter over. A quarter of a turn takes less time than a whole one, not four times as much.", mistake: "upside-down", work: ["4 / 100 = 0.04 s", "0.5 / 0.04 = 12.5 m/s"] },
        { value: 0.0025, why: "That is the time for the way, in seconds. The speed is still to be found.", mistake: "stopped-early", work: ["1 / 100 / 4 = 0.0025 s"] },
      ],
      solution: ["The shaft makes 100 turns in a second, so one turn takes 1/100 of a second.", "The second slot is a quarter turn behind, so it is open 1/400 = 0.0025 s after the first.", "In this time the atom has to cover 0.5 m: 0.5 / 0.0025 = 200 m/s."],
      sense: "Heavy atoms from a hot oven fly at a few hundred meters a second, so this shaft would let some of them pass.",
    },
    // Suppose a molecule stores only 5 shares, 5/2 kT, because it does not vibrate. What is γ?
    en3svm: {
      idea: "equal-shares", level: 1,
      typed: [
        { value: 0.4, why: "That is γ − 1. The 1 is still missing.", mistake: "stopped-early", work: ["1 / 2.5 = 0.4"] },
        { value: 3.5, why: "You turned the fraction over. γ − 1 is kT divided by the energy, and not the other way around.", mistake: "upside-down", work: ["1 + 2.5 = 3.5"] },
        { value: 1.2, why: "You gave a whole kT to each of the 5 shares. They hold ½ kT each, so 2.5 kT in all.", mistake: "miscounted", work: ["1 + 1/5 = 1.2"] },
        { value: 1.286, why: "You counted the shaking as well, with 7 shares. Here the molecule does not shake.", mistake: "every-motion-awake", work: ["1 + 2/7 = 1.29"] },
      ],
      solution: ["For each molecule P V is kT. And P V is (γ − 1) times the energy.", "The energy is 5 shares of ½ kT, which is 2.5 kT.", "So γ − 1 = 1 / 2.5 = 0.4, and γ = 1.4."],
      sense: "It lies between 1.67 for single atoms and 1.29 for pairs that also shake. And it is what one measures in air.",
    },
    // In nitrogen each atom is 14 times as heavy as in hydrogen, and the two are 1.5 times as far apart.
    xpgstv: {
      idea: "lump-against-kt", level: 2,
      typed: [
        { value: 21, why: "The distance counts with its square, because I = ½ m d².", mistake: "lost-square", work: ["14 × 1.5 = 21"] },
        { value: 14, why: "You counted only the mass. The atoms are also farther apart, and that makes them harder to turn.", mistake: "miscounted", work: ["14 times the mass, 14 times smaller"] },
        { value: 294, why: "You squared the mass. In I = ½ m d² the square belongs to the distance.", mistake: "lost-square", work: ["14² × 1.5 = 294"] },
        { value: 0.0317, why: "That is the new lump as a part of the old one. How many times smaller is one divided by this.", mistake: "upside-down", work: ["1 / 31.5 = 0.0317"] },
      ],
      solution: ["The first lump of turning is ħ²/I, so it shrinks by the factor by which I grows.", "I = ½ m d². The mass is 14 times as large.", "The distance is 1.5 times as large, and its square is 1.5 × 1.5 = 2.25 times as large.", "So I is 14 × 2.25 = 31.5 times as large, and the lump is 31.5 times smaller."],
      sense: "175 K / 31.5 is less than 6 K. Nitrogen turns liquid at 77 K and is frozen solid below 63 K, so as a gas it always turns.",
    },
    // Why do some vibrations in a gas take no heat at room temperature?
    "8bk9wf": {
      idea: "lump-against-kt", level: 2, options: [{ mistake: "hits-in-the-way" }, null, { mistake: "heavy-is-frozen" }],
      solution: ["A motion that shakes can take energy only in lumps of ħ ω. Less than one lump is not possible.", "The energy comes from hits, and a hit has about kT to offer, 0.025 eV in a warm room.", "In nitrogen one lump is 0.29 eV, more than ten times as much. So nearly every hit has too little.", "The motion stays on its lowest rung and takes no heat."],
      sense: "In a hot flame kT is several times larger, and the same molecules do begin to shake.",
    },
  },
};
