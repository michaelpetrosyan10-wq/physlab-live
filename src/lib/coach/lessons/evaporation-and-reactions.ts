/** The coach for "Rare events that matter": evaporation, hot wires, atoms that come apart, chemistry, and light with atoms. */
import { area, type Case, fromCases, solve } from "../tools";
import type { Random } from "../random";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { an, capital, num, PEOPLE, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "balance-is-rest", habit: "change", name: "Thought balance means rest",
    thinking: "The level stays put and nothing seems to happen, so it looks as if the molecules have settled down. For most things around us that's a good guess, because what doesn't change is usually at rest.",
    why: [
      "Think of a busy shop with 30 people inside. Every minute five come in and five go out. Count them at one o'clock and again at two, and you get 30 both times, yet hardly anyone in there is the same person.",
      "You can check it with water, too. Put some marked vapor, containing a heavier kind of hydrogen, into a closed jar of water. The level stays where it was, but after some days the mark has spread all through the liquid.",
    ],
    fix: "When an amount stays the same, look for the two flows behind it. How much comes in each second, and how much goes out?",
    always: "If an amount doesn't change, look for two equal flows.",
  },
  {
    id: "average-decides", habit: "scaling", name: "Small change, small effect",
    thinking: "You treated the result as proportional to something that's really in the exponent, like the temperature or the height of a hill. Then a few percent there would change the result by only a few percent. Most things in daily life do work that way.",
    why: [
      "Compare two numbers: e⁻²⁰ is 2 billionths, and e⁻¹⁸ is 15 billionths. The exponent changed by only a tenth, but the result got more than seven times as large.",
      "The average molecule really does change by only a few percent, but it has far too little energy to matter here. The few that matter are far out in the tail, and even a small shift changes their number a lot.",
    ],
    fix: "Work out the exponent for both temperatures, subtract, and put the difference into e^x.",
    always: "In an exponent, what counts is the difference, not the percentage.",
  },
  {
    id: "price-must-be-paid", habit: "limits", name: "Waited until the average can pay",
    thinking: "Escaping costs much more than the average molecule or atom has. So it seems nothing can happen until it's hot enough for the average one to pay, like 100 °C for water or 160,000 degrees for hydrogen.",
    why: [
      "Hang a wet shirt on a line at 10 °C. By evening it's dry, and no part of it was ever anywhere near 100 °C.",
      "Energy gets passed around by chance. Most molecules have little, and a very few have ten or twenty times the average. Those few are enough if there are many tries, or a lot of free places to go. In a thin gas at 10,000 degrees kT is less than 1 eV, and still most hydrogen atoms have lost their electron, which costs 13.6 eV.",
    ],
    fix: "Don't ask whether the average has enough. Ask what fraction has enough by luck, and how many chances there are.",
    always: "The lucky few pay the price, not the average.",
  },
  {
    id: "wrong-bottleneck", habit: "cause", name: "Looked at the pull, not the supply",
    thinking: "With a battery and a lamp, a stronger pull does bring more current. So you looked at the pull, at what it does or what holds it back, and the number of electrons there are to be pulled never came up.",
    why: [
      "Hold a cup under a dripping tap. Lower it, raise it, or use a bucket instead, and you still catch the same number of drops each minute, because that's up to the tap and not the cup.",
      "The hot wire is the tap. Its temperature decides how many electrons come out. If the plate already catches them all, a stronger pull only makes them arrive faster. It can't make more of them.",
    ],
    fix: "Find the step in the chain that lets the least through. Only a change there will change the flow.",
    always: "Ask which step holds the flow back, and change that one.",
  },
  {
    id: "one-of-two", habit: "part", name: "Followed only one of two",
    thinking: "Two things matter here, and one of them gets all the attention: the way there but not the way back, one partner but not the other, or how fast it goes but not how much there is. You followed that one, and if it were the only one, you'd be right.",
    why: [
      "Make the escalators between two floors run twice as fast, both up and down. More people go up each minute, but more come down as well, so the upper floor doesn't fill up.",
      "It's the same with water and vapor, atoms and their electrons, catalysts, and light. Every step there has a step back. And when two partners have to meet, both of them count: with twice as many of each, there are four times as many meetings.",
    ],
    fix: "Write both down side by side: there and back, up and down, X and Y. Then ask what the change does to each one.",
    always: "Name both directions and both partners before you answer.",
  },
  {
    id: "faint-means-few", habit: "cause", name: "Thought faint means few",
    thinking: "The lines are an element's signature, so a faint signature seems to mean there isn't much of it. Astronomers thought the same for a long time.",
    why: [
      "Look at a neon sign that's switched off. All the neon is still in the tube, but you can't see any of it. It only shows when its atoms are in the right state.",
      "The visible lines of hydrogen come only from atoms whose electron has been lifted one level. At the surface of the Sun that's about one atom in 200 million. So the lines are modest, even though the Sun is mostly hydrogen.",
    ],
    fix: "Ask two questions: how many atoms are there, and what fraction of them is in the state that makes the line? The temperature decides the second one.",
    always: "A line shows how many atoms are in the right state, not how many there are.",
  },
  {
    id: "steps-added", habit: "adding", name: "Added where it multiplies",
    thinking: "Several steps or factors work together, and you combined them by adding, or by multiplying the number of steps by the factor. If you were counting equal slices of bread, that would be exactly right.",
    why: [
      "Fold a sheet of paper again and again and count the layers: 2, then 4, then 8, then 16. If each fold only added two layers, the fourth would give you 8.",
      "Each step starts with what the last one left. The second doubling doubles something that was already doubled. That's why equal steps in an exponent multiply, whether you go up or down.",
    ],
    fix: "Write the factor once for every step and multiply them all. Four doublings are 2 × 2 × 2 × 2.",
    always: "Equal steps in an exponent multiply. They never add.",
  },
  {
    id: "factor-for-exponent", habit: "names", name: "Mixed up a factor and its exponent",
    thinking: "Two numbers describe the same change: the factor something grows by, and the exponent that gives you that factor. They sit close together in the calculation, so it's easy for one to slip into the other's place.",
    why: [
      "If nothing changes, the factor is 1, but the exponent is 0, because e⁰ = 1. So even in the simplest case they're two different numbers.",
      "A few pairs are worth remembering. An exponent of 0.7 gives a factor of 2, an exponent of 1 gives 2.7, one of 2.3 gives 10, and one of 4.6 gives 100. While the exponent grows by adding, the factor grows by multiplying.",
    ],
    fix: "Label every number as a factor or an exponent. Then use e^x or ln to get from one to the other.",
    always: "e^x turns an exponent into a factor, and ln turns it back.",
  },
  {
    id: "wrong-hill", habit: "direction", name: "Measured the hill from the wrong side",
    thinking: "You had the right heights, but the piece you took isn't the climb the question asks about. Maybe a sign got flipped, or you measured from a different place. When all you see is numbers, those pieces look alike.",
    why: [
      "Say one village is at 500 m, the pass is at 1,200 m, and a second village behind it is at sea level. From the first village you climb 700 m. From the second you climb the full 1,200 m, because you start lower.",
      "A reaction that gives out energy ends lower than it began, so the way back starts lower and has a higher climb. If the climb back came out lower, the reaction would have taken energy in.",
    ],
    fix: "Sketch three heights: the start, the top and the end. A climb is the top minus the place where you're standing.",
    always: "A climb is the top minus where you stand. Sketch it first.",
  },
  {
    id: "lost-root", habit: "scaling", name: "Forgot that two have to meet",
    thinking: "You let the fraction follow the change evenly, as if an electron could come back all by itself. But the fraction is in the rule twice, once for the electrons and once for the ions, and that's easy to miss.",
    why: [
      "Think of a dance where couples split up and find each other again. With ten times as many singles on each side, ten times as many people are looking, and each one finds a partner ten times as easily. So a hundred times as many couples form every minute.",
      "To make up for a factor of 100, the fraction only has to change by 10, because 10 × 10 = 100. That's where the square root comes from.",
    ],
    fix: "Write the electrons and the ions each as fraction × density, and multiply the two. When you solve for the fraction, a square root appears.",
    always: "Two have to meet, so the fraction counts squared.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned it the wrong way around",
    thinking: "You had everything you needed and then used it the other way around: more where there should be less, the hot case instead of the cold one, or one divided by the answer.",
    why: [
      "Your own kitchen can tell you which way it goes. Milk keeps longer in the cold, and a wet towel dries faster in a warm room. If your result says the opposite, it's upside down.",
      "An extreme case helps too. If escaping cost an endless amount of energy, nothing would get out, and if it cost nothing, everything would. If your version says the reverse, swap top and bottom.",
    ],
    fix: "Before you calculate, say whether the answer should be above or below 1.",
    always: "First say more or less, and only then how much.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped at a number in the middle",
    thinking: "What you found is true, and it belongs to this problem. But it's a factor, a number of steps, an amount in another unit, or the other part of the whole, and the last sentence of the question asks for something else.",
    why: [
      "Say a jar of milk keeps for 48 hours, and it spoils four times as fast on the table. The 4 is right, but if someone asks how long it lasts there, they don't want to hear \"four\". It lasts 12 hours.",
      "Every number along the way has a name, so say it out loud: this is how many steps of ten degrees there are, or this is the climb in eV. Then you'll hear that it isn't the answer yet.",
    ],
    fix: "Name your number with its unit, and compare it with the last sentence of the question.",
    always: "Name your number, then read the question once more.",
  },
  {
    id: "celsius", habit: "units", name: "Left the temperature in Celsius",
    thinking: "Thermometers show Celsius, the question gives Celsius, and nothing in the formula warns you. So the number went in, or came out, just as it was.",
    why: [
      "Put 0 °C into W/(k T). You'd have to divide by zero, and nothing could evaporate at the freezing point. But wet laundry dries even in frost.",
      "kT is the energy of the jiggling. At 20 °C there isn't twice as much of it as at 10 °C, only 3.5 percent more. So you have to count from where the jiggling is at its least, and that's −273 °C.",
    ],
    fix: "Add 273 to every Celsius temperature before it goes into a formula with kT, and subtract it again at the end.",
    always: "Wherever you see kT, add 273 first.",
  },
  {
    id: "hot-does-anything", habit: "limits", name: "Thought enough heat lifts most of them",
    thinking: "Heat gives atoms energy, so they fly faster and more of them get lifted. It's natural to think that enough heat could do what a laser needs, and that in something really hot most of the atoms must be up.",
    why: [
      "Boltzmann's factor e^(−ħ ω/(k T)) tells you how many atoms are up for each one that's down. Make T as large as you like. The exponent goes to zero and the factor goes to 1, so you get one up for each one down, and never more than that.",
      "Whatever lifts atoms also brings them down, whether it's light or collisions. The more there are up, the more come down. At half and half the two are equal, and that's where it stops.",
    ],
    fix: "Ask whether something other than heat is moving the atoms, like a flash of light, an electric current, or a detour through a third level.",
    always: "Heat alone never puts more atoms up than down.",
  },
  {
    id: "wind-is-cold", habit: "everyday", name: "Thought the wind brings the cold",
    thinking: "Wind on wet skin feels cold, and so does water, so it seems the cold comes from them. Often the wind really is cooler than your skin, and then there's even some truth in it.",
    why: [
      "Point a fan at two thermometers in the same room, one dry and one wrapped in wet cloth. The dry one doesn't change at all, while the wet one drops by several degrees. Both get the same air, so the cold can't come from the air.",
      "The molecules that leave took much more than their share of energy with them, and what stays behind has to do without it. The wind just carries the vapor away, so that fewer come back.",
    ],
    fix: "Ask where the heat goes. Each molecule that leaves takes about the energy W away from what stays behind.",
    always: "Drying cools, because the molecules with the most energy leave.",
  },
  {
    id: "first-suspect", habit: "cause", name: "Blamed the nearest suspect",
    thinking: "Something in the story is easy to blame, and in other stories it does matter: the lid, the darkness, a larger resistance, lost energy, no fuel left. It sounds like a reason, so you went with it before testing it.",
    why: [
      "Put two bottles of the same milk in the dark, one in the refrigerator and one in a kitchen cupboard. If darkness kept milk fresh, both would last a week, but the one in the cupboard soon turns sour.",
      "A real cause passes a test: change it alone, and the effect comes or goes. It also has to be big enough. Something that hardly changes can't explain a factor of seven.",
    ],
    fix: "Imagine two cases that differ only in this one thing. Would they come out differently, and by that much?",
    always: "In your mind, change only the suspect and see what happens.",
  },
];

/** Boltzmann's constant in eV for each kelvin. */
const K = 8.617e-5;
/** Energy per step of temperature: how a number that goes as e^(−W/(k T)) grows from T1 to T2, found by warming it in small steps. */
const warmed = (W: number, T1: number, T2: number, steps = 2000): number => {
  const d = (T2 - T1) / steps;
  let n = 1;
  for (let i = 0; i < steps; i++) { const T = T1 + (i + 0.5) * d, u = (W * d) / (K * T * T); n *= 1 + u + (u * u) / 2; }
  return n;
};
/** What is left of a crowd that climbs a hill of energy E in small steps, each step losing its little share. */
const climbed = (E: number, kT: number, steps = 5000): number => { let n = 1; for (let i = 0; i < steps; i++) n *= 1 - E / steps / kT + (E / steps / kT) ** 2 / 2; return n; };
/** A number inside a longer line: "0.002", but "(3 × 10⁸)". */
const par = (n: number): string => { const text = num(n); return /[×⁻]/.test(text) ? `(${text})` : text; };
const times = (n: number): string => (n === 2 ? "twice" : `${num(n)} times`);
/** "1 hour", "2.5 hours": the word is given in the plural. */
const some = (n: number, words: string): string => `${num(n)} ${n === 1 ? words.slice(0, -1) : words}`;
const inWords = ["no", "one", "two", "three", "four", "five", "six", "seven"] as const;

/** Vapor over water in balance: °C, molecules in a cubic meter, average speed in m/s. */
const STEAM = [[5, 2.27e23, 572], [10, 3.14e23, 577], [20, 5.78e23, 587], [25, 7.69e23, 592], [30, 1.01e24, 597], [40, 1.71e24, 607], [50, 2.77e24, 616], [60, 4.34e24, 626]] as const;
/** How many molecules cross a square meter each second, added up over all slants instead of with the rule n v/4. */
const crossing = (n: number, v: number): number => area((a) => (n / 2) * Math.sin(a) * v * Math.cos(a), 0, Math.PI / 2);

const trafficCases: Record<Level, (Case | ((r: Random) => Case))[]> = {
  1: [
    (r) => {
      const [thing, stuff] = r.pick([["A bottle of perfume", "perfume"], ["A jar of water", "water"], ["A bottle of alcohol", "alcohol"], ["A can of paint thinner", "liquid"]] as const), long = r.pick(["a week", "a month", "a whole year"]);
      return {
        question: `${thing} has been standing closed on a shelf for ${long}, at a steady temperature. The level of the ${stuff} doesn't change. What are the molecules at its surface doing?`,
        right: ["They leave all the time, and just as many others come back", "The level stays the same because the two flows are equal, not because they've stopped."],
        wrong: [["They've settled down, because the air above the surface is full", "Air isn't a box that gets full. The liquid loses molecules just as fast as on the first day.", "balance-is-rest"], ["They can't get away because the lid presses the air down on them", "The air above has about the same pressure with or without a lid. The lid only keeps the vapor from drifting away.", "first-suspect"]],
        solution: ["The liquid is as warm as before, so it loses molecules as fast as before.", "But the level doesn't change, so just as many must be coming back from the vapor each second."],
        sense: "Take the lid off and the level drops. Nothing about the liquid has changed, only the way back.",
        because: "If molecules had stopped leaving, the vapor above would thin out, because its molecules still hit the surface and stick to it.",
      };
    },
    (r) => {
      // At 20 °C some 8.5 × 10²⁵ molecules leave each square meter in a second, so the numbers fit the width of the vessel.
      const [vessel, low, high] = r.pick([["closed jam jar", 3, 4], ["closed water bottle", 3, 5], ["covered bowl", 15, 25], ["covered pot", 20, 30]] as const), n = r.int(low, high), kg = (n * 1e23 * 3600) / 3.34e25;
      return {
        question: `In a ${vessel}, the water and its vapor have been in equilibrium for days at room temperature. Each second ${n} × 10²³ molecules leave the water. How many come back to it each second?`,
        right: [`${n} × 10²³, the same number`, "In equilibrium, what comes back each second equals what leaves."],
        wrong: [["None, because in equilibrium nothing moves any more", "In equilibrium the amounts stay the same, but the molecules never stop coming and going.", "balance-is-rest"], [`About ${num(n / 2)} × 10²³, because the rest stays in the vapor`, "Then there would be more vapor every second, but it's been the same for days.", "one-of-two"]],
        solution: ["In equilibrium the amount of vapor doesn't change.", `So the vapor must lose as many molecules each second as it gains, and it gains ${n} × 10²³.`],
        sense: "That's a huge amount of traffic, and yet from outside you see nothing at all.",
        because: `In an hour about ${num(kg, 2)} kg of water leaves through the surface. If fewer molecules came back, the ${vessel.split(" ").at(-1)} would soon be dry.`,
      };
    },
    (r) => {
      const [thing, bag, inside] = r.pick([["A wet towel", "a closed plastic bag", "the bag"], ["A wet swimsuit", "a closed bag", "the bag"], ["A wet sponge", "a closed lunch box", "the box"], ["Wet socks", "a closed plastic bag", "the bag"]] as const), many = thing === "Wet socks";
      return {
        question: `${thing} ${many ? "are" : "is"} still wet after three days in ${bag}. On a chair nearby ${many ? "they" : "it"} would dry in a day. Both places are equally warm. What makes the difference?`,
        right: [`In ${inside} the vapor can't get away`, "So the molecules keep coming back. They leave just as fast in both places, and only the way back is different."],
        wrong: [[`In ${inside} the water doesn't evaporate`, "It does, and just as fast as on the chair, because it's just as warm. But whatever leaves comes back.", "balance-is-rest"], [`In ${inside} it's dark, and light dries things`, "Things dry in a dark room too. Light hardly matters here.", "first-suspect"]],
        solution: ["How fast molecules leave depends only on the water and its temperature, and those are the same.", `How many come back depends on the vapor around it. In ${inside} the vapor stays, and on the chair it drifts away.`],
        sense: `Open ${inside} a little and some of the vapor gets out. Then things in it do dry, just slowly.`,
        because: `Put a dry cloth into ${inside} as well, and after a while it gets damp. So vapor must have been moving around in there all the time.`,
      };
    },
    (r) => {
      const [wet, t, when] = r.pick([["A puddle on the street", 10, "after a cloudy, windy day"], ["Laundry on the line", 8, "by the evening"], ["A mopped kitchen floor", 18, "after half an hour"], ["The dew on the grass", 12, "by noon"]] as const);
      return {
        question: `${wet} is dry again ${when}, even though it was never warmer than ${t} °C. Water only boils at 100 °C, so how can that be?`,
        right: ["At any temperature, a few molecules can leave by luck", "Energy is passed around by chance. The few that happen to have much more than the average can pay the price of getting out."],
        wrong: [["Some small spots must have been heated to 100 °C", "No spot has to get that hot. Even in cold water, a molecule sometimes gets a hard knock from its neighbors by chance.", "price-must-be-paid"], ["It soaked away or dripped off, because water can't leave below 100 °C", "A wet pane of glass lying flat dries too. Nothing soaks into glass and nothing drips off, so the water must have left as vapor, at a low temperature.", "price-must-be-paid"]],
        solution: ["To leave, a molecule needs much more energy than the average one has.", `At ${t} °C a tiny fraction has that much by luck. They leave, the energy gets passed around again, and others get lucky.`],
        sense: "Boiling is something else. That's when bubbles of vapor form deep inside the water.",
        because: "If only boiling water gave off vapor, there would be no clouds, because no ocean ever gets close to 100 °C.",
      };
    },
    (r) => {
      const [wet, blower] = r.pick([["A freshly mopped floor", "a fan blows over it"], ["A wet wooden board", "a fan blows on it"], ["A blackboard that was wiped with a wet sponge", "somebody waves a book in front of it"], ["Wet hair", "a hair dryer blows on it without heating"]] as const);
      return {
        question: `${wet} dries faster when ${blower}. It's just the air of the room, no warmer than before. What does the moving air do?`,
        right: ["It carries off the vapor above the water", "Just above a wet surface there's a layer full of vapor. The wind replaces it with drier air, so fewer molecules come back."],
        wrong: [["It tears more molecules out of the water", "How many leave is decided inside the water, by its temperature. The air changes the other flow, the way back.", "one-of-two"], ["It heats the water by rubbing against it", "A breeze doesn't warm a wet thing. It even gets a little cooler, as you can feel on a wet hand.", "first-suspect"]],
        solution: ["There are two flows, the molecules that leave and the ones that come back.", "How many leave depends on the water alone. The moving air takes the vapor away, so fewer come back and more water is lost."],
        sense: "That's why laundry dries better on a windy day than on a still one.",
        because: "In a closed box the fan could run for a week and nothing would dry, because the vapor would have nowhere to go.",
      };
    },
  ],
  2: [
    (r) => {
      const [who, place, air] = [r.pick(PEOPLE), r.pick(["a pool", "a lake", "the sea"]), r.pick([28, 30, 32])];
      return {
        question: `${who} climbs out of ${place} on a windy day and shivers, even though the air is at ${air} °C, warmer than the water. Once dry, ${who} finds the same wind pleasant. Where does the cold come from?`,
        right: ["Water that evaporates takes heat out of the skin", "Only the molecules with the most energy get away. What stays behind has less on average, so it's cooler, and it draws heat from the skin."],
        wrong: [["The wind itself, because moving air is colder", "It's warmer than the water was, and on dry skin it feels pleasant. It's the water on the skin that makes the difference.", "wind-is-cold"], [`The water has kept the cold of ${place.replace("a ", "the ")} in it`, "A thin film of water on warm skin warms up in seconds, but the shivering goes on for as long as the skin is wet.", "wind-is-cold"]],
        solution: ["The wind is the same before and after drying, so the cold must come from the water on the skin.", "A molecule can leave only if it has much more energy than the others, and it takes that energy along.", "The rest have less on average, so the water gets cooler and heat flows out of the skin to make up for it. The wind keeps this going by carrying the vapor away."],
        sense: "Sweat works the same way. In damp air it doesn't help much, because so many molecules come back.",
        because: "Wrap yourself in a raincoat while you're still wet and the shivering soon stops, even though your skin is no drier.",
      };
    },
    (r) => {
      const [t, wind] = [r.pick([22, 25, 28, 30]), r.pick(["A fan", "A hair dryer without heating", "A draft from an open door"])];
      return {
        question: `${wind} blows air at ${t} °C onto two thermometers. One is dry and the other is wrapped in a wet cloth. What do they show after five minutes?`,
        right: [`The dry one shows ${t} °C, and the wet one shows less`, "Air at the same temperature takes no heat from the dry one. The wet one loses the molecules with the most energy, and that costs heat."],
        wrong: [[`Both show less than ${t} °C, because moving air is colder`, `Moving air isn't colder than still air. A dry thing at ${t} °C has no reason to cool down in it.`, "wind-is-cold"], [`Both show ${t} °C, because the air is the same`, "The air is the same. But molecules leave the wet one, and they take more than their share of energy along.", "one-of-two"]],
        solution: [`The dry thermometer trades heat with the air until it's at ${t} °C, and at ${t} °C it stays, wind or no wind.`, "Molecules leave the wet cloth, and only those with a lot of energy can. So the cloth gets cooler.", "It keeps cooling until the heat flowing in from the air makes up for what the vapor takes away."],
        sense: "Weather stations use a pair like this to measure how damp the air is. In very damp air the two show nearly the same.",
        because: "In air that holds as much vapor as it can, as many molecules come back as leave, and then the wet one shows the same as the dry one.",
      };
    },
    (r) => {
      const thing = r.pick(["a jar of water", "a bottle of alcohol", "a pan with cold soup", "a jar of perfume"]);
      return {
        question: `Under its lid, ${thing} has long been in equilibrium with its vapor. You take the lid off, and a breeze carries the vapor away. What changes in that moment?`,
        right: ["Just as many leave as before, but hardly any come back", "The liquid decides how many leave, and it hasn't changed. But the way back is cut off."],
        wrong: [["The molecules begin to leave, which they couldn't do before", "They've been leaving all along, just as fast. Under the lid you couldn't tell, because just as many came back.", "balance-is-rest"], ["More molecules leave, because there's no lid holding them down any more", "The lid never touched the surface. The liquid doesn't even notice that it's gone.", "first-suspect"]],
        solution: ["Before, as many came back as left.", "How many leave depends only on the liquid and its temperature, and at first those haven't changed.", "How many come back depends on the vapor, and the breeze has carried that away. So the level begins to drop."],
        sense: "This is the trick from the lesson: count what comes back in equilibrium, and you know what leaves even when there's no equilibrium.",
        because: "A molecule at the surface only feels its nearest neighbors, and nothing about them changes when you lift a lid far above.",
      };
    },
    (r) => {
      const [t1, t2] = r.pick([[10, 30], [15, 25], [20, 40], [5, 20]] as const);
      return {
        question: `A sealed jar with some water in it is moved from a room at ${t1} °C to one at ${t2} °C. The next day it's in equilibrium again. What's different now?`,
        right: ["There's more vapor, and more molecules go each way", "Warmer water loses more molecules. The vapor built up until just as many came back, and then the two flows were equal again."],
        wrong: [["More molecules leave the water than come back", "That was true for a while, as it warmed up. If it were still true, the vapor would still be growing.", "one-of-two"], ["Nothing, because a sealed jar stays in equilibrium", "It's in equilibrium again, but a new one. Both flows are larger, and there's more vapor.", "balance-is-rest"]],
        solution: ["Warm water loses more molecules each second, because more of them happen to have enough energy.", "So for a while more left than came back, and the vapor built up.", "With more vapor, more molecules come back. By the time the flows were equal again, there was more vapor and more traffic both ways."],
        sense: "Cool the jar down again and the extra vapor has to come out. You see it as drops on the glass.",
        because: "You can tell from the pressure in the jar: it's higher than before, and it has stopped rising.",
      };
    },
    (r) => {
      const f = r.pick([3, 5, 10, 20]), stuff = r.pick(["water", "alcohol", "ether"]);
      return {
        question: `Two sealed jars stand side by side at the same temperature, each with a little ${stuff} at the bottom. In one of them the space above the liquid is ${f} times as large. In equilibrium, how does the vapor compare?`,
        right: ["Each cubic centimeter holds the same amount of vapor", "The temperature decides how dense the vapor has to be to send back as many as leave. The size of the space doesn't matter."],
        wrong: [[`In the large jar the vapor is ${f} times as thin, since it has more room`, `Then only 1/${f} as many would come back as leave, so more liquid would evaporate until the two matched.`, "one-of-two"], [`In the large jar the vapor is ${f} times as dense`, "There's more vapor in total, but it also fills more space. Per cubic centimeter it's the same.", "upside-down"]],
        solution: ["Each square centimeter of liquid loses equally many molecules in both jars, because they're equally warm.", "How many come back to it depends on how dense the vapor is just above.", `So in equilibrium the vapor must be equally dense in both. In the large jar, ${f} times as much liquid has to evaporate for that.`],
        sense: "If there's too little liquid for that, it all dries up. Only then does the size of the jar matter.",
        because: "Connect the two jars with a tube, and no vapor flows from one to the other. That would be strange if it were denser on one side.",
      };
    },
  ],
  3: [
    (r) => {
      const [t1, t2] = r.pick([[25, 15], [30, 10], [22, 5], [20, 12]] as const), left = r.chance(0.5);
      return {
        question: `Two bowls of water stand under one closed glass bell. The ${left ? "left" : "right"} one is kept at ${t1} °C and the other at ${t2} °C. What happens over many days?`,
        right: ["The warm bowl empties, and the cold one fills up", "The vapor in between is too thin for the warm bowl and too dense for the cold one."],
        wrong: [["Both levels stay the same, because the bell is closed", "A closed bell gives you equilibrium only if everything is at one temperature. These two bowls need different amounts of vapor.", "balance-is-rest"], ["Both bowls lose a little, and then nothing changes any more", "The vapor does settle at an amount in between, but then neither bowl is in equilibrium with it.", "one-of-two"]],
        solution: [`Water at ${t1} °C loses many more molecules each second than water at ${t2} °C.`, "Both are hit by the same vapor, which settles at an amount in between.", "So the warm bowl loses more than it gets back, and the cold one gets back more than it loses.", "Water travels from the warm bowl to the cold one until the warm one is empty."],
        sense: "This is how water is distilled, and it's why drops form on the coldest thing in a room.",
        because: "Suppose both levels stood still. Then the same vapor would be in equilibrium with water at two different temperatures, and that can't be.",
      };
    },
    (r) => {
      const [mark, days] = [r.pick(["heavy hydrogen in them", "a rare, heavier kind of oxygen in them"]), r.pick(["some days", "a week", "ten days"])];
      return {
        question: `A sealed bottle holds water and vapor in equilibrium. Without changing the amounts, you replace the molecules in the vapor with marked ones, with ${mark}. After ${days} the level is still the same. Where are the marked molecules?`,
        right: ["Mostly in the liquid, like all the other molecules", "Some come down and others go up, all the time. In the end the mark is spread over both, and nearly all the molecules are in the liquid."],
        wrong: [["Still in the vapor, because the level hasn't changed", "The level tells you that equally many go each way. It doesn't tell you that none of them go.", "balance-is-rest"], ["Half in the vapor and half in the liquid, because the traffic is equal both ways", "Equal flows don't mean equal amounts. The liquid holds many thousand times as many molecules, so that's where most of the marked ones end up.", "one-of-two"]],
        solution: ["In equilibrium as many molecules come back each second as leave the water.", "A marked one that hits the water stays there for a while, and an unmarked one goes up in its place.", "After a long time the marked fraction is about the same everywhere. Since nearly all the molecules are in the liquid, most of the marked ones are there too."],
        sense: "Scientists really do use marked molecules like these to follow water through clouds and underground.",
        because: "In the long run a marked molecule does the same as any other, and at any moment nearly all the molecules are in the liquid.",
      };
    },
    (r) => {
      const [thing, where, now] = r.pick([["Ice cubes", "in the tray of a freezer at −18 °C", "are clearly smaller"], ["A layer of snow", "on a roof, at −8 °C under a clear, windy sky,", "is clearly thinner"], ["The ice of a frozen puddle", "in dry air at −10 °C", "is clearly thinner"], ["Frozen laundry", "on a windy line at −6 °C", "is dry"]] as const);
      return {
        question: `${thing} ${where} ${now} after some days, and nothing ever melted. Moving air kept passing by. Where did the ice go?`,
        right: ["Single molecules left the ice straight into the air", "Molecules are held more tightly in ice than in water, but even there a few have enough energy by luck. The moving air kept them from coming back."],
        wrong: [["It must have melted for a short time without anyone noticing", "It never got close to 0 °C. A few lucky molecules can leave straight from the ice, at any temperature.", "price-must-be-paid"], ["The cold has squeezed the ice together", "Weigh it, and there really is less of it. Ice hardly shrinks when it gets colder.", "first-suspect"]],
        solution: ["Getting out costs energy here too, a little more than it does from water.", "In ice the energy is also passed around by chance, so a tiny fraction of the molecules can pay.", "In still, closed air just as many would come back. Moving air takes them away, so there's slowly less ice."],
        sense: "Some food is dried this way on purpose. It's frozen first and then put in a vacuum.",
        because: "In a tightly closed box at the same temperature, the ice keeps its size for months. So the open way out must be the reason.",
      };
    },
    (r) => {
      const [thing, t] = r.pick([["A cold bottle from the refrigerator", 25], ["A steel pot brought in from the frost", 21], ["The mirror in the bathroom", 26], ["The window in a bedroom on a winter night", 18]] as const);
      return {
        question: `${thing} is covered with tiny drops. The air in the room is at ${t} °C. How would you describe it with the two flows at the cold surface?`,
        right: ["More molecules arrive than leave the cold surface", "The vapor in the room sends as many as before. But a cold film of water loses only a few, so the film grows."],
        wrong: [["Molecules arrive, but none can leave cold water", "Some leave, as they do even from ice. There are just fewer of them than arrive.", "one-of-two"], ["The water comes out of the cold thing itself", "It also happens on a dry steel plate from the refrigerator, and there's no water in steel. The drops come out of the air.", "first-suspect"]],
        solution: ["The first molecules that stick form a thin film of water, as cold as the surface.", "How many leave this film depends on its temperature. It's cold, so not many do.", "How many arrive depends on the vapor in the room, and there's plenty of that.", "More arrive than leave, so the film grows into drops."],
        sense: "The drops stop growing once the surface has warmed up enough for the two flows to be equal.",
        because: "In very dry air the same cold surface stays clear. So little vapor arrives that even cold water loses more than it gains.",
      };
    },
  ],
};

const traffic: Idea = {
  id: "two-way-traffic", name: "In equilibrium, traffic runs both ways", concept: true,
  spot: "Something evaporates, dries, fogs up or stands in a closed jar, and you're asked what the molecules do, or why it goes fast, slowly or not at all.",
  teach: [
    "Turn on the tap over a bath and pull out the plug. The water rises until as much runs out as comes in. Then the level stands still, even though the water never rests. A jar with a lid does the same thing by itself. The water loses molecules at a steady rate, and the more vapor there is above it, the more come back. So the vapor builds up until both flows are equal.",
    "It helps to look at each flow separately. How many leave depends on the liquid, on the cost W and on its temperature, because the liquid can't know what's above it. How many come back depends only on the vapor just above the surface.",
    "So there are two ways to dry something. You can warm it, and more molecules leave, or you can carry the vapor away, and fewer come back. If nothing came back, a wet floor at 20 °C would lose 2.5 mm of water every second. In still air it loses a few millimeters in a day, so nearly everything does come back.",
    "The molecules that leave are the ones with the most energy. What stays behind has less on average, so it gets cooler unless you keep supplying heat.",
  ],
  plan: [
    "Name the two flows: how many leave each second, and how many come back.",
    "The liquid decides how many leave, by its temperature and the cost W.",
    "The vapor just above the surface decides how many come back.",
    "Ask which of the two the story changes. The larger flow wins.",
    "If nothing changes any more, the flows are equal. They haven't stopped.",
  ],
  say: {
    ask: "A closed bottle of water never gets any emptier. So has the evaporation stopped?",
    points: ["The water loses molecules as fast as ever, because it's as warm as ever", "Others come back from the vapor above", "The level stays because the two flows are equal", "Without the lid the vapor drifts away, and the level drops"],
    model: "No, it goes on all the time. The water doesn't notice the lid and loses molecules just as fast as in an open glass. But in the closed bottle the vapor can't get away, so its molecules hit the water and stick. After a while as many come back each second as leave. That's why the level stays the same, even though the molecules never come to rest.",
  },
  step: "Traffic both ways",
  before: { lesson: "atoms", what: "what evaporation looks like when you can see the molecules" },
  make: (r, level): Made | null => {
    if (level === 2 && r.chance(0.2)) {
      const h = r.pick([15, 20, 25, 30, 35, 60, 65, 70, 75, 80, 85, 90]), wet = r.pick(["a dish of water in a vacuum chamber", "the ice in a freeze dryer", "a film of oil in a vacuum still", "a little alcohol in a vacuum chamber", "a drop of mercury in an evacuated tube"]);
      return {
        question: `A pump draws the vapor away from ${wet}. Just above the surface there's only ${h} percent of the vapor there would be in equilibrium, and whatever hits the surface sticks. Of the molecules that leave in a second, what percentage is really lost?`,
        right: { value: 100 - h, why: `In equilibrium as many come back as leave. With ${h} percent of that vapor only ${h} percent come back, so ${100 - h} percent are lost.` },
        wrong: [
          { value: h, why: `${h} percent is what comes back. The loss is the rest.`, mistake: "stopped-early", work: [`${h} percent of the vapor, so ${h} percent`] },
          { value: 100, why: "It's true that all of them leave. But others come back in the same second.", mistake: "one-of-two", work: ["What has left is gone: 100 percent"] },
        ],
        typed: { unit: "%", hint: "In equilibrium everything that leaves is made up for. How much comes back if there's less vapor?" },
        solution: ["How many come back is proportional to the vapor just above the surface.", "In equilibrium that would be as many as leave.", `Here there's ${h} percent of that vapor, so ${h} of every 100 come back.`, `The other 100 − ${h} = ${100 - h} are lost.`],
        sense: "Over a puddle in still air it's very different. The air just above the water is nearly full of vapor, and out of some 86,000 molecules that leave, all but one come back.",
        proof: () => { let water = 0; for (let i = 0; i < 1000; i++) { water -= 100; for (let back = 0; back < h; back++) water += 1; } return -water / 1000; },
      };
    }
    if (level === 3 && r.chance(0.4)) {
      if (r.chance(0.5)) {
        const [t, n, v] = r.pick(STEAM), h = r.pick([0, 0, 10, 20, 25, 30, 40, 50]), J = (n * v) / 4, all = (J / 3.34e28) * 1000, lost = all * (1 - h / 100);
        return {
          question: `A thin film of water runs down a wall in a vacuum chamber and is kept at ${t} °C. In equilibrium its vapor would have ${num(n)} molecules in a cubic meter, with an average speed of ${v} m/s. A pump ${h ? `keeps the vapor at ${h} percent of that` : "takes away everything that leaves"}, and whatever hits the water sticks. How many millimeters of water are lost each second? A cubic meter of water holds 3.34 × 10²⁸ molecules.`,
          right: { value: lost, why: `As many leave as would come back in equilibrium: n v/4 = ${num(J)} from each square meter. ${h ? `Of these, ${100 - h} percent are lost. ` : ""}That's a layer of ${num(lost)} mm.` },
          wrong: [
            { value: lost * 4, why: "The 4 is missing. Half of the vapor flies away from the surface, and most of the rest comes in at a slant.", mistake: "one-of-two", work: [`${num(n)} × ${v} = ${num(n * v)}`, `${num(4 * lost)} mm`] },
            ...(h ? [{ value: all, why: `That's everything that leaves. But ${h} percent of it comes back.`, mistake: "one-of-two", work: [`${num(J)} / (3.34 × 10²⁸) m = ${num(all)} mm`] }, { value: (all * h) / 100, why: `That's what comes back. The question is about what's lost.`, mistake: "stopped-early", work: [`${h} percent of ${num(all)} mm`] }] : []),
            { value: lost / 1000, why: "That's the layer in meters. The question asks for millimeters.", mistake: "stopped-early", work: [`${num(J * (1 - h / 100))} / (3.34 × 10²⁸) = ${num(lost / 1000)}`] },
          ],
          typed: { unit: "mm", hint: "The water doesn't know what's above it. It loses as many molecules as would come back in equilibrium, n v/4 from each square meter." },
          solution: [
            "The number leaving is the same with or without vapor above. So count it in equilibrium, where it equals the number arriving.",
            `n v/4 molecules arrive on each square meter: ${num(n)} × ${v} / 4 = ${num(J)} each second.`,
            ...(h ? [`With ${h} percent of the vapor, ${h} percent come back. So ${100 - h} percent of these are lost: ${num(J * (1 - h / 100))}.`] : []),
            `A layer one meter thick has 3.34 × 10²⁸, so the lost layer is ${num(J * (1 - h / 100))} / (3.34 × 10²⁸) = ${num(lost / 1000)} m.`,
            `That's ${num(lost)} mm each second.`,
          ],
          sense: "This is far more than any puddle loses, because over a puddle nearly everything comes back.",
          proof: () => ((crossing(n, v) - crossing((n * h) / 100, v)) / 3.34e28) * 1000,
        };
      }
      const grams = r.pick([200, 300, 400, 500, 600, 800, 900, 1200]), who = r.pick(["A runner", "A cyclist", "A roofer in summer", "A hiker with a heavy pack", "A baker beside the oven"]), each = 3.34e22 * 0.43 * 1.602e-19, P = (grams * each) / 3600;
      return {
        question: `${who} loses ${num(grams)} grams of sweat in an hour, and all of it evaporates from the skin. Each molecule that leaves costs 0.43 eV. How much heat does this carry off each second, in watts? A gram of water holds 3.34 × 10²² molecules, and 1 eV is 1.602 × 10⁻¹⁹ J.`,
        right: { value: P, why: `Each gram costs ${num(each)} J. ${num(grams)} grams in 3,600 seconds is ${num(grams / 3600)} grams a second, so ${num(P)} W.` },
        wrong: [
          { value: each, why: "That's the heat for one gram. How many grams go each second?", mistake: "stopped-early", work: [`3.34 × 10²² × 0.43 × 1.602 × 10⁻¹⁹ = ${num(each)} J`] },
          { value: grams * each, why: "That's the heat for the whole hour. A watt is one joule each second.", mistake: "stopped-early", work: [`${num(grams)} × ${num(each)} = ${num(grams * each)} J`] },
          { value: (grams * each) / 60, why: "You divided by 60, so this is the heat for one minute. An hour has 3,600 seconds.", mistake: "stopped-early", work: [`${num(grams * each)} / 60 = ${num((grams * each) / 60)}`] },
        ],
        typed: { unit: "W", hint: "First find the heat for one gram, in joules, and then the grams in one second." },
        solution: ["Every molecule that leaves takes 0.43 eV out of the skin and the water on it.", `One gram: 3.34 × 10²² × 0.43 eV. Multiply by 1.602 × 10⁻¹⁹ to get joules, and it's ${num(each)} J.`, `One second: ${num(grams)} / 3,600 = ${num(grams / 3600)} grams.`, `Heat each second: ${num(grams / 3600)} × ${num(each)} = ${num(P)} J, which is ${num(P)} W.`],
        sense: "Hard work heats the body with several hundred watts. Sweat can carry that off, if the air is dry enough.",
        // Another way: from the measured heat of a mole of water, 18 grams. 0.43 eV a molecule is 41.5 kJ a mole.
        proof: () => ((grams / 18.03) * 41.48 * 1000) / 3600,
      };
    }
    return fromCases(trafficCases)(r, level);
  },
};

/** Things that evaporate, with the cost W of one molecule in eV, and where W/(k T) stays realistic. */
const VAPORS = [["water", 0.43, [5, 50]], ["alcohol", 0.41, [0, 45]], ["acetone", 0.3, [0, 40]], ["ether", 0.27, [-10, 25]], ["mercury", 0.61, [10, 60]], ["naphthalene, the stuff in mothballs,", 0.73, [10, 45]]] as const;
/** Changes that need a hill to be crossed, with its height H in eV and a sensible range of °C. */
const SLOW = [["The souring of milk", 0.75, [3, 30]], ["The hardening of concrete", 0.42, [5, 40]], ["The aging of a battery", 0.55, [10, 50]], ["The ripening of bananas", 0.65, [12, 28]], ["The hardening of a glue", 0.5, [15, 60]], ["The fading of an old color film", 0.9, [5, 35]], ["The rusting of a wet nail", 0.35, [5, 40]], ["The rising of yeast dough", 0.6, [15, 35]]] as const;
/** Steady factors for every 10 degrees, for things that people know: the factor, the lowest °C, how many steps, and the highest °C. */
const TENS = [["A capacitor in a power supply ages", 2, 45, [3, 4], 95], ["A two-part glue hardens", 2, 15, [3, 4, 5], 75], ["A battery on the shelf loses its charge", 2, 10, [3, 4], 60], ["Milk turns sour", 3, 4, [2, 3], 35], ["Old film in an archive fades", 3, 5, [2, 3], 45], ["Cut roses wilt", 3, 4, [2], 35], ["A color reaction in a school test tube runs", 2, 10, [3, 4, 5], 70], ["Yeast makes gas", 2, 4, [3], 38], ["A rubber seal gets brittle", 2, 40, [3, 4, 5, 6], 110]] as const;
/** Things that take a known time: the unit, the factor for every 10 degrees, the range of °C, the longest time, and what it is good for. */
const TIMES = [
  ["A sample of food", "spoils", "keeps for", "days", [2, 3], [4, 5, 8], 38, 60, "That's what a refrigerator is good for: just a few degrees less buys you a lot of time."],
  ["A coat of paint", "hardens", "needs", "hours", [2], [5, 8, 10, 15], 45, 100, "That's why painters like to wait for a warm day."],
  ["A medicine in solution", "breaks down", "keeps for", "days", [2, 3], [4, 5, 8], 38, 200, "That's why the label on the bottle says to keep it in a cool place."],
  ["A reaction in a school test tube", "runs", "takes", "minutes", [2, 3], [5, 10, 15, 20], 65, 200, "That's why chemists reach for the warm water bath when they're in a hurry."],
  ["A bowl of yeast dough", "rises", "needs", "hours", [2, 3], [4, 5, 8], 38, 48, "That's why bakers leave dough in the cold overnight, or in a warm place for an hour or two."],
] as const;
/** So many degrees, one after the other, when ten of them give the factor `f`. */
const degreeByDegree = (f: number, degrees: number): number => { let speed = 1; for (let i = 0; i < degrees; i++) speed *= Math.exp(Math.log(f) / 10); return speed; };

const luckyFew: Idea = {
  id: "lucky-few", name: "A little hotter, many more lucky ones",
  spot: "Something gets a few degrees warmer or colder, and you're asked how many times as much vapor there is, or how much faster it goes.",
  teach: [
    "Think of a game with gates in a row. At each gate only 37 percent get through, and the others have to go back. Behind one gate 37 of every hundred are left, behind two there are 14, and behind seventeen only four in a hundred million. That's e⁻¹⁷, and water at 20 °C is just such a game. Each gate costs kT and the whole way out costs W, so a molecule has to get past W/(k T) = 17 gates.",
    "Now warm the water by ten degrees. Each molecule jiggles only 3 percent harder, but that makes each gate worth a bigger piece of the way, so fewer are needed: 16.44 instead of 17. About half a gate is gone. And half a gate less for everyone means 1.75 times as many get through, because e^0.56 = 1.75.",
    "So never compare the temperatures directly. Count the gates at both temperatures, subtract, and put the difference into e^x. The more gates there are, the more of them a little warming removes. That's why the rarest things react most sharply to heat.",
    "Equal steps multiply. If ten degrees double something, twenty degrees make it four times as much, and thirty degrees make it eight times.",
  ],
  see: {
    demo: { plot: "arrhenius" },
    guess: "Set the cost to 0.1 eV and read off the curve at 90 °C. Then set it to 1 eV, ten times as much, and read off 90 °C again. The curve is always 1 at 100 °C. How much do you lose over these ten degrees in the two cases?",
    saw: "At 0.1 eV the curve is still at 0.92, so ten degrees less cost you only 8 percent. At 1 eV it's down to 0.42, less than half. It's the same ten degrees, but where the lucky ones are rarer, you lose more than half of them.",
  },
  plan: [
    "Turn both temperatures into kelvin by adding 273.",
    "Work out W/(k T) for each one. That's the number of gates.",
    "Subtract. There are fewer gates when it's warmer.",
    "The factor is e to the power of this difference.",
    "Check the direction: warmer must mean more, or faster.",
  ],
  say: {
    ask: "On the absolute scale, ten degrees is hardly anything, only 3 percent. How can it nearly double the vapor over water?",
    points: ["The average molecule really does have only 3 percent more", "But the average molecule can't leave at all", "Only the rare ones with many times the average energy leave", "Their number is an exponential, so a small change in the exponent multiplies it"],
    model: "The average molecule really gets only 3 percent more energy, but it isn't the average one that leaves. Getting out takes about 17 times kT, and only a very few have that much, by luck. The number of them goes as e to the power −17. When the water gets warmer, the 17 turns into 16.4, and that's enough to give you 1.75 times as many lucky ones.",
  },
  step: "How much vapor is there?",
  before: { lesson: "statistical-mechanics", what: "Boltzmann's law: whatever costs more energy is rarer, by a factor e^(−energy/(k T))" },
  make: (r, level): Made | null => {
    if (level === 1) {
      if (r.chance(0.55)) {
        const wordFor = (f: number) => (f === 2 ? "twice" : "three times"), chainOf = (f: number, n: number) => Array(n).fill(f).join(" × ");
        if (r.chance(0.5)) {
          const [story, f, low, counts, top] = r.pick(TENS), n = r.pick(counts), t1 = low + 5 * r.int(0, 2), t2 = t1 + 10 * n, all = f ** n, word = wordFor(f), chain = chainOf(f, n);
          if (t2 > top) return null;
          return {
            question: `${story} ${word} as fast for every extra 10 °C. How many times as fast is it at ${num(t2)} °C as at ${t1} °C?`,
            right: { value: all, why: `From ${t1} to ${num(t2)} °C there are ${n} steps of ten degrees, and each one brings a factor of ${f}: ${chain} = ${all}.` },
            wrong: [
              { value: f * n, why: `You added the steps, but each one multiplies what the last one left.`, mistake: "steps-added", work: [`${n} steps × ${f} = ${f * n}`] },
              { value: n, why: `${n} is the number of steps. Each one brings a factor of ${f}.`, mistake: "stopped-early", work: [`(${t2} − ${t1}) / 10 = ${n}`] },
              { value: (t2 + 273) / (t1 + 273), why: "That's how much the absolute temperature grows. The speed grows far more, because it depends on the rare lucky molecules.", mistake: "average-decides", work: [`${t2 + 273} / ${t1 + 273} = ${num((t2 + 273) / (t1 + 273))}`] },
              { value: t2 / t1, why: "You compared the two Celsius numbers. The Celsius scale starts at an arbitrary point, and the speed isn't proportional to the temperature anyway.", mistake: "celsius", work: [`${t2} / ${t1} = ${num(t2 / t1)}`] },
            ],
            typed: { unit: "times", hint: "How many steps of ten degrees are there? What does each step do to the speed you already have?" },
            solution: [`From ${t1} to ${num(t2)} °C is ${t2 - t1} degrees, which makes ${n} steps of ten.`, `Each step makes it ${word} as fast as it was: ${chain} = ${all}.`],
            sense: `The absolute temperature has grown by only ${num((100 * (t2 - t1)) / (t1 + 273), 2)} percent. That's how sharply things like this depend on heat.`,
            proof: () => degreeByDegree(f, t2 - t1),
          };
        }
        const [thing, does, takes, unit, factors, lows, top, longest, moral] = r.pick(TIMES), f = r.pick(factors), t1 = r.pick(lows), n = f === 3 ? r.int(2, 3) : r.int(3, 5), t2 = t1 + 10 * n, all = f ** n, base = r.pick([2, 3, 4, 5, 6, 8, 10, 12]) * all, word = wordFor(f), chain = chainOf(f, n);
        if (t2 > top || base > longest) return null;
        return {
          question: `${thing} ${takes} ${base} ${unit} at ${t1} °C. For every extra 10 °C it ${does} ${word} as fast. What is that time at ${num(t2)} °C, in ${unit}?`,
          right: { value: base / all, why: `${n} steps of ten degrees make it ${chain} = ${all} times as fast, so the time is ${base} / ${all} = ${some(base / all, unit)}.` },
          wrong: [
            { value: base / (f * n), why: "You added the steps, but each one speeds up what the last one had already made faster.", mistake: "steps-added", work: [`${n} steps × ${f} = ${f * n}`, `${base} / ${f * n} = ${num(base / (f * n))}`] },
            { value: base * all, why: "Warmer is faster, so the time has to get shorter, not longer.", mistake: "upside-down", work: [`${base} × ${all} = ${num(base * all)}`] },
            { value: all, why: `${all} is how many times as fast it goes. The question asks for the time.`, mistake: "stopped-early", work: [`${chain} = ${all}`] },
            { value: base / f, why: `That's the time after one step of ten degrees. There are ${n}.`, mistake: "stopped-early", work: [`${base} / ${f} = ${num(base / f)}`] },
          ],
          typed: { unit, hint: "First find how many times as fast it goes at the higher temperature." },
          solution: [`From ${t1} to ${num(t2)} °C there are ${n} steps of ten degrees.`, `Each step makes it ${word} as fast as before, so altogether it's ${chain} = ${all} times as fast.`, `So it takes ${base} / ${all} = ${some(base / all, unit)}.`],
          sense: moral,
          proof: () => base / degreeByDegree(f, t2 - t1),
        };
      }
      const [stuff, W, [low, high]] = r.pick(VAPORS), t1 = low + 5 * r.int(0, 6), t2 = t1 + r.pick([5, 10, 15, 20]);
      if (t2 > high) return null;
      const x1 = round(W / (K * (t1 + 273)), 4), x2 = round(W / (K * (t2 + 273)), 4), d = round(x1 - x2, 3), f = Math.exp(d), cool = r.chance(0.35);
      const chill = Math.exp(-d), solid = stuff.startsWith("naphthalene");
      if (cool) return {
        question: `For ${stuff} W/(k T) is ${num(x1, 4)} at ${num(t1)} °C and ${num(x2, 4)} at ${num(t2)} °C. A closed jar at ${num(t2)} °C is cooled to ${num(t1)} °C. How much of the vapor is left in it, in percent?`,
        right: { value: 100 * chill, why: `The exponent grows by ${num(d)}, so the vapor drops to e^(−${num(d)}) = ${num(chill)} of what it was.` },
        wrong: [
          { value: (100 * (t1 + 273)) / (t2 + 273), why: "That's what's left of the absolute temperature, in percent. The vapor drops far more.", mistake: "average-decides", work: [`${t1 + 273} / ${t2 + 273} = ${num((t1 + 273) / (t2 + 273))}`] },
          { value: 100 * (1 - chill), why: `That's how much comes out as ${solid ? "small crystals" : "drops"}. The question is about what's left as vapor.`, mistake: "stopped-early", work: [`1 − ${num(chill)} = ${num(1 - chill)}`] },
          { value: 100 * d, why: `${num(d)} is the change in the exponent. The fraction left is e to the power −${num(d)}.`, mistake: "factor-for-exponent", work: [`${num(x1, 4)} − ${num(x2, 4)} = ${num(d)}`] },
        ],
        typed: { unit: "%", hint: "Subtract the two exponents. Then use e^x, with a minus sign because colder means less." },
        solution: ["The amount of vapor goes as e^(−W/(k T)).", `From the warm jar to the cold one, the exponent grows by ${num(x1, 4)} − ${num(x2, 4)} = ${num(d)}.`, `So e^(−${num(d)}) = ${num(chill)} of the vapor is left, which is ${num(100 * chill)} percent. The rest comes out as ${solid ? "small crystals" : "drops"} on the glass.`],
        sense: "This is how dew forms when a cool night follows a warm day.",
        proof: () => { let n = 100; for (let i = 0; i < 10000; i++) n -= (n * d) / 10000; return n; },
      };
      return {
        question: `For ${stuff} W/(k T) is ${num(x1, 4)} at ${num(t1)} °C and ${num(x2, 4)} at ${num(t2)} °C. In equilibrium, how many times as much vapor is there at ${num(t2)} °C as at ${num(t1)} °C?`,
        right: { value: f, why: `The exponents differ by ${num(d)}, and e^${num(d)} = ${num(f)}.` },
        wrong: [
          { value: x1 / x2, why: "You divided the exponents. But the amounts are e to these powers, so it's the difference that counts.", mistake: "average-decides", work: [`${num(x1, 4)} / ${num(x2, 4)} = ${num(x1 / x2)}`] },
          { value: d, why: `${num(d)} is the difference between the exponents. The factor is e to this power.`, mistake: "factor-for-exponent", work: [`${num(x1, 4)} − ${num(x2, 4)} = ${num(d)}`] },
          { value: 1 / f, why: "That would mean less vapor in the warm than in the cold. The fraction is upside down.", mistake: "upside-down", work: [`e^(${num(x2, 4)} − ${num(x1, 4)}) = ${num(1 / f)}`] },
          { value: 1 + d, why: "For very small exponents e^x is nearly 1 + x, but here x is too large for that.", mistake: "average-decides", work: [`1 + ${num(d)} = ${num(1 + d)}`] },
        ],
        typed: { unit: "times", hint: "Two numbers e^(−a) and e^(−b) have the ratio e^(b − a)." },
        solution: ["The amount of vapor goes as e^(−W/(k T)).", `The ratio of the two amounts is e to the power ${num(x1, 4)} − ${num(x2, 4)} = ${num(d)}.`, `e^${num(d)} = ${num(f)}, so there's ${num(f)} times as much.`],
        sense: `The absolute temperature grows by only ${num((100 * (t2 - t1)) / (t1 + 273), 2)} percent.`,
        proof: () => { let n = 1; for (let i = 0; i < 10000; i++) n *= 1 + d / 10000 + (d / 10000) ** 2 / 2; return n; },
      };
    }
    const vapor = level === 2 && r.chance(0.4), [thing, E, [low, high]] = vapor ? r.pick(VAPORS) : r.pick(SLOW), t1 = r.int(low, high - 8), t2 = r.int(t1 + 8, high), T1 = t1 + 273, T2 = t2 + 273;
    const x1 = round(E / (K * T1), 5), x2 = round(E / (K * T2), 5), d = round(x1 - x2, 4), f = Math.exp(d), letter = vapor ? "W" : "H";
    if (level === 2) {
      const back = r.chance(0.35), value = back ? 1 / f : f;
      const story = vapor ? `It costs ${num(E)} eV to free one molecule of ${thing.replace(/,.*/, "")}.` : `${thing} has to get over a hill of ${num(E)} eV.`;
      const ask = vapor
        ? back ? `A closed jar of it is cooled from ${t2} to ${num(t1)} °C. How many times as much vapor is there afterward as before?` : `How many times as much vapor is there over it at ${num(t2)} °C as at ${num(t1)} °C, in equilibrium?`
        : back ? `How many times as fast does it go at ${t1} °C as at ${num(t2)} °C?` : `How many times as fast does it go at ${num(t2)} °C as at ${t1} °C?`;
      return {
        question: `${story} ${ask} (k = 8.617 × 10⁻⁵ eV per kelvin)`,
        right: { value, why: `${letter}/(k T) is ${num(x1, 5)} at ${num(t1)} °C and ${num(x2, 5)} at ${num(t2)} °C. The difference is ${num(d, 4)}, and e^${back ? `(−${num(d, 4)})` : num(d, 4)} = ${num(value)}.` },
        wrong: [
          { value: back ? T1 / T2 : T2 / T1, why: "That's the ratio of the absolute temperatures. The number of lucky ones changes far more than the average does.", mistake: "average-decides", work: [back ? `${T1} / ${T2} = ${num(T1 / T2)}` : `${T2} / ${T1} = ${num(T2 / T1)}`] },
          { value: d, why: `${num(d, 4)} is the difference between the exponents. The factor is e to ${back ? "minus " : ""}this power.`, mistake: "factor-for-exponent", work: [`${num(x1, 5)} − ${num(x2, 5)} = ${num(d, 4)}`] },
          { value: 1 / value, why: back ? "Colder must mean less, so the answer has to be below 1." : "Warmer must mean more, so the answer has to be above 1.", mistake: "upside-down", work: [`e^${back ? num(d, 4) : `(−${num(d, 4)})`} = ${num(1 / value)}`] },
          ...(t1 > 0 ? [{ value: back ? t1 / t2 : t2 / t1, why: "You compared the Celsius numbers. Their zero is just the freezing point of water, and it isn't proportional anyway.", mistake: "celsius", work: [back ? `${t1} / ${t2} = ${num(t1 / t2)}` : `${t2} / ${t1} = ${num(t2 / t1)}`] }] : []),
        ],
        typed: { unit: "times", hint: "Go to kelvin first. Then find the two exponents, their difference, and e^x." },
        solution: [
          `In kelvin the temperatures are ${T1} and ${T2}.`,
          `At ${num(t1)} °C kT is 8.617 × 10⁻⁵ × ${T1} = ${num(K * T1, 4)} eV, so ${letter}/(k T) = ${num(x1, 5)}.`,
          `At ${num(t2)} °C kT is ${num(K * T2, 4)} eV, so ${letter}/(k T) = ${num(x2, 5)}.`,
          `The difference is ${num(x1, 5)} − ${num(x2, 5)} = ${num(d, 4)}. Warmer means more, so ${back ? "when we go to the colder side, the exponent is minus this" : "the factor has to be above 1"}.`,
          `e^${back ? `(−${num(d, 4)})` : num(d, 4)} = ${num(value)}.`,
        ],
        sense: vapor ? thing === "water" ? "This is why warm air can bring so much more rain than cold air." : "On a hot day, everything that evaporates gives off far more vapor than on a cool one." : `A rule of thumb says ten degrees make things go about twice as fast. Here it's ${t2 - t1} degrees.`,
        proof: () => (back ? 1 / warmed(E, T1, T2) : warmed(E, T1, T2)),
      };
    }
    // Level 3: the other way around, from what one sees to the hill, or to the temperature that is needed.
    if (r.chance(0.5)) {
      const seen = round(warmed(E, T1, T2), 2), H = (Math.log(seen) * K) / (1 / T1 - 1 / T2), inv = 1 / T1 - 1 / T2;
      if (seen < 1.6) return null;
      return {
        question: `You measure that ${thing.charAt(0).toLowerCase()}${thing.slice(1)} goes ${times(seen)} as fast at ${num(t2)} °C as at ${t1} °C. How high is the hill that sets the pace, in eV? (k = 8.617 × 10⁻⁵ eV per kelvin)`,
        right: { value: H, why: `The exponents must differ by ln ${num(seen)} = ${num(Math.log(seen))}. That's H/k × (1/${T1} − 1/${T2}), which gives H = ${num(H)} eV.` },
        wrong: [
          { value: (seen * K) / inv, why: `You used the factor ${num(seen)} itself. What belongs there is its exponent, ln ${num(seen)} = ${num(Math.log(seen))}.`, mistake: "factor-for-exponent", work: [`${num(seen)} × 8.617 × 10⁻⁵ / (${num(inv)}) = ${num((seen * K) / inv)} eV`] },
          { value: (Math.log10(seen) * K) / inv, why: "You counted in powers of ten, but the law uses powers of e, and one power of ten is 2.3 of those. So take ln.", mistake: "stopped-early", work: [`log ${num(seen)} = ${num(Math.log10(seen))}`, `H = ${num((Math.log10(seen) * K) / inv)} eV`] },
          { value: ((seen - 1) * K) / inv, why: `You used the growth of ${num(seen - 1)} as if it were the exponent. That works only for very small changes.`, mistake: "average-decides", work: [`${num(seen)} − 1 = ${num(seen - 1)}`, `H = ${num(((seen - 1) * K) / inv)} eV`] },
        ],
        typed: { unit: "eV", hint: "How much must the exponents differ to give this factor? Use ln. Then write the difference as H/k × (1/T₁ − 1/T₂)." },
        solution: [
          "The speed goes as e^(−H/(k T)), so the ratio of two speeds is e to the power H/k × (1/T₁ − 1/T₂).",
          `This ratio is ${num(seen)}, so the exponent is ln ${num(seen)} = ${num(Math.log(seen))}.`,
          `At ${T1} and ${T2} kelvin the bracket is 1/${T1} − 1/${T2} = ${num(inv)} per kelvin.`,
          `So H = ${num(Math.log(seen))} × 8.617 × 10⁻⁵ / (${num(inv)}) = ${num(H)} eV.`,
        ],
        sense: "Hills of about half an eV to one eV are normal for what happens in kitchens and gardens. You've measured one with just a clock and a thermometer, without ever looking at a molecule.",
        proof: () => solve((h) => warmed(h, T1, T2, 400) - seen, 0.05, 3),
      };
    }
    const faster = r.pick([2, 3, 4, 5]), need = 1 / (1 / T1 - (K * Math.log(faster)) / E), c = need - 273;
    if (c > high + 5 || c < t1 + 6) return null;
    const plain = t1 * faster, fast = ["", "", "twice", "three times", "four times", "five times"][faster], tens = t1 + 10 * faster;
    return {
      question: `${thing} has to get over a hill of ${num(E)} eV. At what temperature, in °C, does it go ${fast} as fast as at ${t1} °C? (k = 8.617 × 10⁻⁵ eV per kelvin)`,
      right: { value: c, why: `The exponent must drop by ln ${faster} = ${num(Math.log(faster))}, from ${num(E / (K * T1), 4)} to ${num(E / (K * T1) - Math.log(faster), 4)}. That happens at ${num(need, 4)} K, or ${num(c)} °C.` },
      wrong: [
        { value: need, why: "That's the temperature in kelvin. The question asks for Celsius, so subtract 273.", mistake: "celsius", work: [`T = ${num(need, 4)}`] },
        { value: plain, why: `You multiplied the Celsius number by ${faster}. A small rise is enough, because the number of lucky ones grows so fast.`, mistake: "average-decides", work: [`${faster} × ${t1} = ${plain}`] },
        { value: tens, why: "You allowed ten degrees for each unit of the factor. But equal steps of temperature multiply the speed, so count doublings instead.", mistake: "steps-added", work: [`${t1} + ${faster} × 10 = ${tens}`] },
        { value: 1 / (1 / T1 - (K * faster) / E) - 273, why: `You subtracted ${faster} from the exponent. It must drop by ln ${faster} = ${num(Math.log(faster))}.`, mistake: "factor-for-exponent", work: [`${num(E / (K * T1), 4)} − ${faster} = ${num(E / (K * T1) - faster, 4)}`] },
      ].filter((w) => w.value > 0),
      typed: { unit: "°C", hint: `How much must the exponent H/(k T) drop to make e^(−H/(k T)) ${faster} times as large?` },
      solution: [
        `At ${t1} °C, or ${T1} K, the exponent H/(k T) is ${num(E)} / (8.617 × 10⁻⁵ × ${T1}) = ${num(E / (K * T1), 4)}.`,
        `To go ${fast} as fast, it must be smaller by ln ${faster} = ${num(Math.log(faster))}, which makes it ${num(E / (K * T1) - Math.log(faster), 4)}.`,
        `So T = ${num(E)} / (8.617 × 10⁻⁵ × ${num(E / (K * T1) - Math.log(faster), 4)}) = ${num(need, 4)} K.`,
        `Subtract 273: ${num(c)} °C.`,
      ],
      sense: `It takes only ${num(c - t1, 2)} degrees more to go ${fast} as fast.`,
      proof: () => solve((T) => warmed(E, T1, T, 300) - faster, T1 + 0.5, T1 + 200) - 273,
    };
  },
};

/** Hot wires: what they are made of, the cost W of one electron in eV, and the temperatures at which they are used. */
const WIRES = [["a tungsten wire", 4.5, [2000, 2800]], ["a tantalum wire", 4.2, [1900, 2500]], ["a tungsten wire with a little thorium in it", 2.6, [1600, 2000]], ["a lanthanum boride tip", 2.7, [1500, 1900]], ["a nickel tube with an oxide coating", 1.2, [900, 1150]]] as const;

const hotWire: Idea = {
  id: "hot-wire", name: "Electrons that boil off",
  spot: "A wire glows in a vacuum and gives off electrons. You're asked how large the current is, what changes it, or how many electrons get to a negative plate.",
  teach: [
    "Think of a popcorn machine with a scoop next to it. The heat decides how much pops out each minute, and the scoop only decides how much of it you catch. Once you're catching everything, a larger scoop gives you nothing more. The hot wire is the machine, and the positive plate is the scoop.",
    "So there are two separate questions. The first is how many electrons come out. That's evaporation, with W for the metal, so the number goes as e^(−W/(k T)). For tungsten at 2,500 K the exponent is about 21, and a hundred degrees more bring out more than twice as many.",
    "The second is how many of them arrive. If the plate is positive, they all do, once the voltage is high enough to clear away the crowd in front of the wire. If the plate is negative, they have to climb a hill. One volt costs an electron 1 eV. Only those that happen to have that much get up, and that's a fraction e^(−1 eV/(k T)).",
    "Both are the same law with two different hills, one at the surface of the metal and one in the empty space beyond it. If there are two hills in a row, they add up in the exponent.",
  ],
  plan: [
    "Ask which one is meant: how many leave the wire, or how many reach the plate.",
    "For leaving, compare W/(k T) at the two temperatures and take e to the power of the difference.",
    "A positive plate that already catches them all can't get any more, whatever its voltage.",
    "A negative plate is a hill, and a fraction e^(−q × voltage/(k T)) gets up it.",
    "With one hill after another, the exponents add, so the fractions multiply.",
  ],
  say: {
    ask: "Why does a radio tube need a glowing wire inside, and why does more voltage stop helping at some point?",
    points: ["In cold metal hardly any electron has the energy to get out", "Heat gives a few of them enough, and that number rises very steeply", "The plate can only collect what comes out", "To get more, you have to heat the wire more"],
    model: "The metal holds its electrons the way water holds its molecules. Getting out costs far more than kT, so in a cold wire none come out, and in a hot one a few do. The voltage on the plate sweeps them across. But once it's sweeping up every one of them, there aren't any more for a higher voltage to find. Only a hotter wire gives more.",
  },
  step: "Electrons boiling off a wire",
  make: (r, level): Made | null => {
    if (level === 1) {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [T, V] = r.pick([[1000, 0.2], [1500, 0.3], [2000, 0.4], [2500, 0.5], [3000, 0.6]] as const), n = r.pick([2, 3, 4, 5]), all = 10 ** n;
        return {
          question: `A wire glows at ${num(T)} K, and the plate beside it is negative. At ${V} volts below the wire, one electron in ten still gets to the plate. Now the plate is set to ${some(V * n, "volts")} below the wire. One electron in how many gets there?`,
          right: { value: all, why: `${some(V * n, "volts")} ${V * n === 1 ? "is" : "are"} like ${n} hills of ${V} volts in a row, and each one lets one in ten through: ${Array(n).fill(10).join(" × ")} = ${num(all)}.` },
          wrong: [
            { value: 10 * n, why: `You multiplied by ${n}. But only a tenth get over the first hill, and only a tenth of those get over the next.`, mistake: "steps-added", work: [`${n} × 10 = ${10 * n}`] },
            { value: n, why: `${n} is the number of hills. Each one lets only one in ten through.`, mistake: "stopped-early", work: [`${num(V * n)} / ${V} = ${n}`] },
            { value: 10, why: "The hill is higher now. One in ten was for the low one.", mistake: "stopped-early", work: ["Still one in 10"] },
          ],
          typed: { unit: "electrons", hint: `Think of ${n} hills of ${V} volts, one after another.` },
          solution: [`A hill of ${some(V * n, "volts")} is ${n} times as high as one of ${V} volts.`, `Each piece of ${V} volts lets through a tenth of those that made it that far.`, `So one in ${Array(n).fill(10).join(" × ")} = ${num(all)} gets up.`],
          sense: "A hill of a few kT isn't much, but one ten times as high is nearly a wall.",
          proof: () => 1 / climbed(n * Math.LN10, 1),
        };
      }
      if (kind === 1) {
        const T = r.pick([1000, 1200, 1500, 1800, 2000, 2200, 2500, 2800]), kT = round(K * T, 3), V = r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8]), share = 100 * Math.exp(-V / kT);
        if (V / kT < 0.6 || V / kT > 4.5) return null;
        return {
          question: `A wire is so hot that kT is ${num(kT)} eV. The plate beside it is ${V} volts below the wire, so each electron has to climb a hill of ${V} eV. What percentage of the electrons that head for the plate get there?`,
          right: { value: share, why: `e^(−${V} / ${num(kT)}) = e^(−${num(V / kT)}) = ${num(share / 100)}.` },
          wrong: [
            { value: 100 - share, why: "That's how many have to turn back, in percent. The question is about those that make it.", mistake: "stopped-early", work: [`100 − ${num(share)} = ${num(100 - share)}`] },
            { value: (100 * kT) / V, why: "You compared kT with the hill as plain numbers, but the fraction that gets up is an exponential.", mistake: "average-decides", work: [`${num(kT)} / ${V} = ${num(kT / V)}`] },
            { value: (100 * V) / kT, why: `${num(V / kT)} is how many kT high the hill is. That belongs in the exponent, with a minus sign.`, mistake: "factor-for-exponent", work: [`${V} / ${num(kT)} = ${num(V / kT)}`] },
          ].filter((w) => w.value !== 100),
          typed: { unit: "%", hint: "The fraction that gets up a hill of energy E is e^(−E/(k T))." },
          solution: [`The hill costs ${V} eV, and kT is ${num(kT)} eV. So it's ${V} / ${num(kT)} = ${num(V / kT)} kT high.`, `The fraction that gets up is e^(−${num(V / kT)}) = ${num(share / 100)}, or ${num(share)} percent.`],
          sense: "It's just like the air above the ground: the higher you go, the thinner it gets.",
          proof: () => 100 * climbed(V, kT),
        };
      }
      const I = r.pick([2, 3, 4, 5, 6, 8, 12, 20]), f = r.pick([1.5, 2, 3, 4, 5]), V = r.pick([80, 100, 120, 200]), [wire] = r.pick(WIRES);
      return {
        question: `In a vacuum, ${wire} is kept at a steady glow and gives off electrons. A plate at ${V} volts catches every one of them, and the current is ${I} mA. What is the current when the plate is set to ${num(V * f)} volts?`,
        right: { value: I, why: "All the electrons that boil off are already being caught. The wire is as hot as before, so there aren't any more of them." },
        wrong: [
          { value: I * f, why: `That's how a plain resistor works. Here the wire gives off only ${I} mA, however hard the plate pulls.`, mistake: "wrong-bottleneck", work: [`${num(V * f)} / ${V} = ${f}`, `${f} × ${I} mA = ${num(I * f)} mA`] },
          { value: I / f, why: "A stronger pull doesn't push electrons back into the wire. They just arrive faster.", mistake: "upside-down", work: [`${I} mA / ${f} = ${num(I / f)} mA`] },
          { value: I * f * f, why: "That's how the heat in a plain resistor grows with the voltage. Here the hot wire alone sets the current.", mistake: "wrong-bottleneck", work: [`${f}² × ${I} mA = ${num(I * f * f)} mA`] },
        ],
        typed: { unit: "mA", hint: "What decides how many electrons there are to be caught, the wire or the plate?" },
        solution: ["The current tells you how many electrons cross each second, not how fast each one flies.", `At ${V} volts, every electron that comes out is already being caught.`, `The wire is just as hot when the plate is at ${num(V * f)} volts, so just as many come out: ${I} mA.`],
        sense: "To get more current, you turn up the heat of the wire, not the voltage on the plate.",
        // Count them: each short moment the wire puts out a few, and the plate takes all that are there.
        proof: () => { let caught = 0, waiting = 0; for (let i = 0; i < 1000; i++) { waiting += I; const taken = Math.min(waiting, I * f * 3); caught += taken; waiting -= taken; } return caught / 1000; },
      };
    }
    const [wire, W, [low, high]] = r.pick(WIRES), T1 = low + 50 * r.int(0, (high - low) / 50 - 1), T2 = T1 + 50 * r.int(1, 4);
    if (T2 > high) return null;
    const x1 = round(W / (K * T1), 5), x2 = round(W / (K * T2), 5);
    if (level === 2) {
      const d = round(x1 - x2, 3), f = Math.exp(d), cool = r.chance(0.4), value = cool ? 1 / f : f;
      return {
        question: `It costs ${W} eV to pull one electron out of ${wire}. ${cool ? `The heating is turned down a little, and it cools from ${num(T2)} to ${num(T1)} K. How many times as many electrons come out afterward as before?` : `How many times as many electrons come out at ${num(T2)} K as at ${num(T1)} K?`} Count only the exponential. (k = 8.617 × 10⁻⁵ eV per kelvin)`,
        right: { value, why: `W/(k T) is ${num(x1, 5)} at ${num(T1)} K and ${num(x2, 5)} at ${num(T2)} K. The difference is ${num(d)}, and e^${cool ? `(−${num(d)})` : num(d)} = ${num(value)}.` },
        wrong: [
          { value: cool ? T1 / T2 : T2 / T1, why: "That's the ratio of the temperatures. The electrons that get out are the rare ones, and their number changes far more.", mistake: "average-decides", work: [cool ? `${num(T1)} / ${num(T2)} = ${num(T1 / T2)}` : `${num(T2)} / ${num(T1)} = ${num(T2 / T1)}`] },
          { value: d, why: `${num(d)} is the difference between the exponents. The factor is e to ${cool ? "minus " : ""}this power.`, mistake: "factor-for-exponent", work: [`${num(x1, 5)} − ${num(x2, 5)} = ${num(d)}`] },
          { value: 1 / value, why: cool ? "A cooler wire gives off fewer electrons, so the answer must be below 1." : "A hotter wire gives off more electrons, so the answer must be above 1.", mistake: "upside-down", work: [`e^${cool ? num(d) : `(−${num(d)})`} = ${num(1 / value)}`] },
          { value: 1, why: "If the plate catches them all, its voltage makes no difference. But the temperature of the wire does.", mistake: "wrong-bottleneck", work: ["The plate catches all of them in both cases."] },
        ],
        typed: { unit: "times", hint: "Work out W/(k T) at both temperatures. The factor is e to the power of the difference." },
        solution: [
          "The number of electrons that come out goes as e^(−W/(k T)), just as with water.",
          `At ${num(T1)} K kT is ${num(K * T1, 4)} eV, so W/(k T) = ${num(x1, 5)}.`,
          `At ${num(T2)} K kT is ${num(K * T2, 4)} eV, so W/(k T) = ${num(x2, 5)}.`,
          `The difference is ${num(d)}, and the ${cool ? "cooler" : "hotter"} wire gives off ${cool ? "fewer" : "more"}: e^${cool ? `(−${num(d)})` : num(d)} = ${num(value)}.`,
        ],
        sense: `The temperature changes by only ${num((100 * (T2 - T1)) / T1, 2)} percent. That's why the heating has to be kept very steady.`,
        proof: () => (cool ? 1 / warmed(W, T1, T2) : warmed(W, T1, T2)),
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const T = 50 * r.int(18, 56), V1 = r.pick([0.2, 0.3, 0.4, 0.5]), dV = r.pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.6]), first = r.pick([20, 40, 50, 60, 80]), ratio = Math.exp(dV / (K * T)), second = round(first / ratio, 3), exact = dV / (K * Math.log(first / second)), V2 = V1 + dV;
      if (ratio < 2.5 || ratio > 40) return null;
      return {
        question: `You can't put a thermometer on a glowing wire inside a glass tube, but the electrons can tell you how hot it is. With the plate at ${V1} volts below the wire, ${first} microamperes arrive. At ${some(V2, "volts")} below it, only ${num(second)} microamperes do. How hot is the wire, in kelvin? (k = 8.617 × 10⁻⁵ eV per kelvin)`,
        right: { value: exact, why: `An extra ${num(dV)} volts cut the current by a factor of ${num(first / second)}. So ${num(dV)} / (k T) = ln ${num(first / second)} = ${num(Math.log(first / second))}, and T = ${num(exact)} K.` },
        wrong: [
          { value: V2 / (K * Math.log(first / second)), why: `You used the whole hill of ${some(V2, "volts")}. But the first ${V1} volts had already done their part when ${first} microamperes arrived.`, mistake: "one-of-two", work: [`${num(V2)} / (8.617 × 10⁻⁵ × ${num(Math.log(first / second))}) = ${num(V2 / (K * Math.log(first / second)))} K`] },
          { value: dV / (K * (first / second)), why: `You put the factor ${num(first / second)} where its exponent belongs. Take ln of it first.`, mistake: "factor-for-exponent", work: [`${num(dV)} / (8.617 × 10⁻⁵ × ${num(first / second)}) = ${num(dV / (K * (first / second)))} K`] },
          { value: dV / (K * Math.log10(first / second)), why: "You counted in powers of ten, but the law uses powers of e, and one power of ten is 2.3 of those. So take ln.", mistake: "stopped-early", work: [`log ${num(first / second)} = ${num(Math.log10(first / second))}`, `T = ${num(dV / (K * Math.log10(first / second)))} K`] },
          { value: dV / K, why: "That's the temperature at which kT is as large as the extra hill. The current would then have dropped by a factor of e, and it dropped by a different one.", mistake: "price-must-be-paid", work: [`${num(dV)} / (8.617 × 10⁻⁵) = ${num(dV / K)} K`] },
        ],
        typed: { unit: "K", hint: `The step from ${V1} to ${some(V2, "volts")} is a hill of its own. What fraction gets over it, and what does that tell you about kT?` },
        solution: [
          `The fraction that gets up a hill of E is e^(−E/(k T)). From ${V1} to ${some(V2, "volts")} the hill grows by ${num(dV)} eV.`,
          `The current drops from ${first} to ${num(second)}, by a factor of ${num(first / second)}.`,
          `So e^(${num(dV)}/(k T)) = ${num(first / second)}, which means ${num(dV)}/(k T) = ln ${num(first / second)} = ${num(Math.log(first / second))}.`,
          `kT = ${num(dV / Math.log(first / second))} eV, and T = ${num(dV / Math.log(first / second))} / (8.617 × 10⁻⁵) = ${num(exact)} K.`,
        ],
        sense: `At this temperature it glows ${T < 1300 ? "red to orange" : T < 2000 ? "yellow" : "nearly white"}. And you didn't need W or the size of the wire to find that out.`,
        proof: () => solve((q) => climbed(dV, K * q, 1500) - second / first, 300, 8000),
      };
    }
    if (kind === 1) {
      const V = r.pick([0.2, 0.3, 0.4, 0.5, 0.6]), y = round(V / (K * T2), 4), e = round(x1 - x2 - y, 3), value = Math.exp(e), gain = Math.exp(x1 - x2), loss = Math.exp(-y);
      return {
        question: `It costs ${W} eV to get one electron out of ${wire}. It glows at ${num(T1)} K, and a positive plate catches everything that comes out. Then two things are changed: it's heated to ${num(T2)} K, and the plate is set to ${V} volts below it. How many times as large as the old current is the new one? Count only the exponentials. (k = 8.617 × 10⁻⁵ eV per kelvin)`,
        right: { value, why: `${num(gain)} times as many come out, but only a fraction ${num(loss)} of them gets up the ${V} volts. Together that's a factor of ${num(value)}.` },
        wrong: [
          { value: gain, why: "That's only the gain from the heat. Now the electrons also have to climb to the plate.", mistake: "one-of-two", work: [`e^(${num(x1, 5)} − ${num(x2, 5)}) = ${num(gain)}`] },
          { value: loss, why: "That's only the loss on the new hill. The hotter wire also gives off more electrons.", mistake: "one-of-two", work: [`e^(−${V} / ${num(K * T2, 4)}) = ${num(loss)}`] },
          { value: gain + loss, why: "With two hills in a row the fractions multiply. You added them.", mistake: "steps-added", work: [`${num(gain)} + ${num(loss)} = ${num(gain + loss)}`] },
          { value: gain / loss, why: "The climb to the plate makes the current smaller, so its factor has to be below 1.", mistake: "upside-down", work: [`${num(gain)} / ${par(loss)} = ${num(gain / loss)}`] },
        ],
        typed: { unit: "times", hint: "There are two separate factors: how many more come out, and what fraction of them gets up to the plate." },
        solution: [
          `Coming out: W/(k T) drops from ${num(x1, 5)} to ${num(x2, 5)}, so ${num(gain)} times as many come out.`,
          `Getting up: at the new temperature the hill of ${V} eV is ${V} / ${num(K * T2, 4)} = ${num(y, 4)} kT high, so a fraction e^(−${num(y, 4)}) = ${num(loss)} gets up.`,
          `Both together: ${num(gain)} × ${num(loss)} = ${num(value)}.`,
        ],
        sense: value > 1 ? "The heat wins, even though the plate now pushes back." : "The hill wins, even though the heat now brings out more electrons.",
        proof: () => warmed(W, T1, T2) * climbed(V, K * T2),
      };
    }
    const [other, W2] = r.pick(WIRES.filter((w) => w[0] !== wire)), T = (T1 * W2) / W;
    if (T > 3300 || T < 450 || Math.abs(W2 / W - 1) < 0.15) return null;
    return {
      question: `At ${num(T1)} K a certain fraction of the electrons that run against the surface of ${wire} get out. Each one has to pay ${W} eV. At what temperature does the same fraction get out of ${other}, where the price is ${W2} eV?`,
      right: { value: T, why: `The fraction is e^(−W/(k T)), so W/T must be the same: ${W2} / T = ${W} / ${num(T1)}, and T = ${num(T)} K.` },
      wrong: [
        { value: T1, why: "At the same temperature the fractions would be enormously different, because the prices are.", mistake: "one-of-two", work: ["The same fraction, so the same temperature"] },
        { value: (T1 * W) / W2, why: `${W2 < W ? "The lower price needs less heat" : "The higher price needs more heat"}. Your fraction is upside down.`, mistake: "upside-down", work: [`${num(T1)} × ${W} / ${W2} = ${num((T1 * W) / W2)} K`] },
        { value: W2 / K, why: "That's where kT itself is as large as the price. Every metal would have boiled away long before that. Only a tiny fraction has to get out.", mistake: "price-must-be-paid", work: [`${W2} / (8.617 × 10⁻⁵) = ${num(W2 / K)} K`] },
      ],
      typed: { unit: "K", hint: "The fraction depends only on W/(k T). When is that the same for both?" },
      solution: ["The fraction that has enough energy is e^(−W/(k T)).", "It's the same when W/(k T) is the same. Since k never changes, W/T has to be the same.", `${W2} / T = ${W} / ${num(T1)}, so T = ${num(T1)} × ${W2} / ${W} = ${num(T)} K.`],
      sense: W2 < W ? "A lower price means the wire can be a lot cooler. That's why radio tubes got wires with special coatings, which hardly glow." : "The higher price needs a much hotter wire, and only metals with a very high melting point can take that.",
      proof: () => solve((q) => Math.log(climbed(W2, K * q, 20000)) - Math.log(climbed(W, K * T1, 20000)), 200, 6000),
    };
  },
};

/** Atoms that lose an electron: the name, the price W in eV, and a range of temperatures where only a small share is apart. */
const IONS = [["sodium", 5.14, [1800, 2600]], ["potassium", 4.34, [1500, 2200]], ["cesium", 3.89, [1400, 2000]], ["calcium", 6.11, [2200, 3000]], ["hydrogen", 13.6, [5000, 6500]]] as const;
/**
 * Lets whole ones come apart and pieces meet again until nothing changes, starting with everything whole. `apart` is the chance to come apart
 * in a unit of time, and `meet` the chance of a piece to meet a partner when all of them are apart. Returns the share that is apart.
 */
const settled = (apart: number, meet: number): number => {
  let x = 0;
  for (let i = 0; i < 200000; i++) {
    const change = apart * (1 - x) - meet * x * x, fast = apart + 2 * meet * x + Math.sqrt(apart * meet);
    x += (0.2 * change) / fast;
    if (Math.abs(change) < 1e-9 * apart) break;
  }
  return x;
};

const tornApart: Idea = {
  id: "torn-apart", name: "Electrons times ions over whole atoms",
  spot: "Something comes apart and joins again, atoms or molecules, and is in equilibrium. You're asked how many are apart when the density, the amounts or the temperature change.",
  teach: [
    "Picture a big hall full of dancing couples. Now and then a couple splits up, and now and then two singles bump into each other and become a couple. How many couples split up each minute depends on the number of couples. How many form depends on the number of single men times the number of single women, because it takes one of each.",
    "In equilibrium the two are equal. So singles times singles is proportional to couples, and the ratio singles × singles / couples is a fixed number. Only the mood of the evening can change it, and for atoms the mood is the temperature. That's n₁ n₂/n₃.",
    "Now make the hall a hundred times as large, with the same people in it. Couples split up as easily as before, but a single has to look a hundred times as long, so the singles pile up. Once there are ten times as many of them, ten times as many are looking, and each one finds a partner ten times as easily. Since 10 × 10 = 100, the balance is back.",
    "So a hundred times the room gives you ten times the fraction. You get a square root like this whenever one thing breaks into two that have to find each other again.",
  ],
  see: {
    demo: { plot: "ionized" },
    guess: "Read off the fraction at 6,000 K with the first slider, the density, at 20. Then set that slider to 18, which makes the gas 100 times thinner. If the fraction just followed the room, it would grow 100 times. What do you expect?",
    saw: "It grows from 0.64 to 6.3 percent, about ten times, which is the square root of 100. Go on to 16 and it's 47 percent, not 63. By now so many atoms are apart that there are fewer whole ones left, and that slows the growth.",
  },
  plan: [
    "Write down the rule: at a fixed temperature, electrons × ions / whole atoms stays the same.",
    "Express each number with the fraction x and the density n: electrons and ions are x n each, and whole atoms are (1 − x) n.",
    "If few are apart, 1 − x is nearly 1, and x² n stays the same.",
    "Solve for x. That's where the square root comes from.",
    "Check it: more should be apart in a thinner gas, and in a hotter one as well.",
  ],
  say: {
    ask: "Why does more of a hot gas come apart when you just give it more room, without heating it?",
    points: ["An atom loses its electron just as easily in a thin gas", "But the free electron doesn't meet an ion as often", "So fewer atoms get put back together", "The fraction that's apart grows until the two are equal again, as the square root of the room"],
    model: "How easily an atom comes apart doesn't depend on its neighbors. But to become whole again, an electron has to find an ion, and in a thin gas that takes longer. So for a while more atoms come apart than are put back together. The fraction that's apart grows until the two happen equally often again. With a hundred times the room, that fraction is ten times as large.",
  },
  step: "Atoms coming apart",
  before: { lesson: "statistical-mechanics", what: "Boltzmann's law, which tells you how many are in a place that costs more energy" },
  make: (r, level): Made | null => {
    if (level === 1) {
      if (r.chance(0.5)) {
        const ions = r.pick([12, 20, 24, 30, 36, 40, 48, 60]), f = r.pick([2, 3, 4, 5, 6, 10]), more = r.chance(0.6), now = more ? ions / f : ions * f, [atom] = r.pick(IONS.filter((i) => i[0] !== "cesium")), pow = `10${raised(r.int(14, 17))}`;
        return {
          question: `In a hot gas a few of the ${atom} atoms have lost an electron. There are ${ions} × ${pow} ${atom} ions in a cubic meter. Then ${more ? "cesium, which loses its electrons much more easily, is added" : "some of the cesium in it, which loses its electrons much more easily, is taken out"}, and the number of free electrons ${more ? `becomes ${times(f)} as large` : `drops to 1/${f} of what it was`}. The temperature stays the same. How many ${atom} ions are there in a cubic meter now?`,
          right: { value: now, why: `Electrons × ions / atoms stays the same, and there are nearly as many whole atoms as before. ${more ? `${capital(times(f))} as many electrons means 1/${f} of` : `1/${f} of the electrons means ${times(f)}`} the ions: ${num(now)}.` },
          wrong: [
            { value: ions, why: `It does matter to the ${atom} ions. They now meet an electron ${more ? `${times(f)} as often` : `only 1/${f} as often`}.`, mistake: "one-of-two", work: [`Nothing was done to the ${atom}, so still ${ions}`] },
            { value: more ? ions * f : ions / f, why: more ? "With more electrons around, more ions get caught, so there are fewer of them, not more." : "With fewer electrons around, an ion doesn't get caught as often, so there are more of them, not fewer.", mistake: "upside-down", work: [more ? `${ions} × ${f} = ${ions * f}` : `${ions} / ${f} = ${num(ions / f)}`] },
          ],
          typed: { unit: `× ${pow}`, hint: "At a fixed temperature, electrons times ions divided by whole atoms stays the same." },
          solution: [`At a fixed temperature n₁ n₂/n₃ stays the same. The number of whole atoms n₃ hardly changes, because only a few are apart.`, `There are now ${more ? `${times(f)} as many electrons n₁` : `1/${f} as many electrons n₁`}. So the ions n₂ must ${more ? `drop to 1/${f}` : `become ${times(f)} as many`}: ${ions} ${more ? "/" : "×"} ${f} = ${num(now)}.`],
          sense: more ? "Astronomers know this well. A trace of a metal that gives up electrons easily keeps the other atoms whole." : "With fewer electrons around, an ion has to wait longer for one, so more ions stay ions.",
          // Another way: let the ions catch electrons and the atoms part until the number of ions stands still.
          proof: () => { const e = more ? f : 1 / f; let n = ions; for (let i = 0; i < 4000; i++) n += (0.05 / e) * (ions - e * n); return n; },
        };
      }
      const [X, Y, XY] = r.pick([["iodine atoms of the light kind", "iodine atoms of the heavy kind", "mixed pairs"], ["X", "Y", "XY"], ["sodium ions", "free electrons", "sodium atoms"], ["free places on a filter", "gas molecules", "filled places"]] as const);
      const a = r.int(2, 9), b = r.int(2, 9), c = r.pick([2, 3, 4, 5, 6, 8, 10, 12]), a2 = r.int(2, 12), c2 = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), S = (a * b) / c, b2 = (S * c2) / a2;
      if (a2 === a || c2 === c || !Number.isInteger(b2 * 2) || b2 > 60 || b2 < 1 || Math.abs(b2 - b) < 0.5) return null;
      return {
        question: `A small volume in equilibrium holds ${a} ${X}, ${b} ${Y} and ${c} ${XY}, all counted in billions. Another volume of the same size and temperature is also in equilibrium. It holds ${a2} billion ${X} and ${c2} billion ${XY}. How many billion ${Y} are in it?`,
        right: { value: b2, why: `The product of the two separate kinds, divided by the joined kind, is ${a} × ${b} / ${c} = ${num(S)} in both. So ${a2} × n / ${c2} = ${num(S)}, and n = ${num(b2)}.` },
        wrong: [
          { value: b, why: `That was the number in the first volume. Here there are ${a2 > a ? "more" : "fewer"} ${X} and a different number of ${XY}, so it has to change.`, mistake: "one-of-two", work: [`Same temperature, so still ${b}`] },
          { value: (a2 * c) / (c2 * b) * a, why: "One of the ratios is upside down. Put your number into separate × separate / joined and see whether you get the same as in the first volume.", mistake: "upside-down", work: [`${a} × ${a2} × ${c} / (${b} × ${c2}) = ${num((a * a2 * c) / (b * c2))}`] },
          { value: Math.abs(a + b - c + c2 - a2), why: "You kept sums and differences the same. What really stays the same is the product of the separate ones, divided by the joined ones.", mistake: "steps-added", work: [`${a} + ${b} − ${c} = ${num(a + b - c)}`, `${num(a + b - c)} + ${c2} − ${a2} = ${num(a + b - c + c2 - a2)}`] },
          { value: S, why: `${num(S)} is the fixed ratio. You still have to use it to find the number of ${Y}.`, mistake: "stopped-early", work: [`${a} × ${b} / ${c} = ${num(S)}`] },
        ].filter((w) => w.value > 0),
        typed: { unit: "billion", hint: "Work out separate × separate / joined for the first volume. It's the same in the second." },
        solution: ["Both volumes have the same temperature, so separate × separate / joined is the same number in both.", `First volume: ${a} × ${b} / ${c} = ${num(S)}.`, `Second volume: ${a2} × n / ${c2} = ${num(S)}, so n = ${num(S)} × ${c2} / ${a2} = ${num(b2)}.`],
        sense: "This one rule works for atoms that lose electrons, for chemistry, and even for places that fill up and empty out.",
        proof: () => solve((n) => a2 * n * (c / (a * b)) - c2, 0, 5000),
      };
    }
    if (level === 2) {
      const D = r.pick([4, 9, 10, 16, 25, 50, 100, 400, 1000, 10000]), thin = r.chance(0.65), root = Math.sqrt(D), [atom, , [low, high]] = r.pick(IONS), T = low + 100 * r.int(0, (high - low) / 100), x = r.pick([0.02, 0.03, 0.05, 0.1, 0.2]), kind = r.int(0, 2);
      const act = thin ? `The gas is thinned to 1/${num(D)} of its density` : `The gas is squeezed until it's ${num(D)} times as dense`;
      const start = `At ${num(T)} K, only a small fraction of the ${atom} atoms in a gas have lost an electron, and nothing else in the gas gives off any.`;
      const same = "When few atoms are apart, nearly all of them are whole, so x² n has to stay the same.";
      if (kind === 0) {
        const value = thin ? root : 1 / root;
        return {
          question: `${start} ${act}, at the same temperature. How many times as large does the fraction become?`,
          right: { value, why: `x² n stays the same. The density n becomes ${thin ? `1/${num(D)} of what it was, so x² becomes ${num(D)} times as large` : `${num(D)} times as large, so x² becomes 1/${num(D)} of what it was`}, and x changes by the root, ${num(root)}.` },
          wrong: [
            { value: thin ? D : 1 / D, why: "Take the root. An electron has to meet an ion, so the fraction counts for both of them.", mistake: "lost-root", work: [`Density ${thin ? "1/" + num(D) : num(D) + " times"}, fraction ${thin ? num(D) + " times" : "1/" + num(D)}`] },
            { value: 1, why: "The temperature decides how easily an atom comes apart. But the density decides how often an electron and an ion meet again.", mistake: "one-of-two", work: ["Same temperature, same fraction"] },
            { value: 1 / value, why: thin ? "In a thinner gas electrons and ions don't meet as often, so more stay apart." : "In a denser gas electrons and ions meet more often, so fewer stay apart.", mistake: "upside-down", work: [`${thin ? `1/√${num(D)}` : `√${num(D)}`} = ${num(1 / value)}`] },
          ],
          typed: { unit: "times", hint: "Call the fraction x and the density n. Electrons and ions are both x n, and the whole atoms are nearly n. What stays the same?" },
          solution: ["Electrons and ions are x n each, and the whole atoms are nearly n. So n₁ n₂/n₃ is x n × x n / n = x² n.", "At a fixed temperature this doesn't change.", `The density n becomes ${thin ? `1/${num(D)} of what it was` : `${num(D)} times as large`}, so x² becomes ${thin ? `${num(D)} times as large` : `1/${num(D)} of what it was`}. Then x becomes ${thin ? `√${num(D)} = ${num(root)} times as large` : `1/√${num(D)} = ${num(1 / root)} times as large`}.`],
          sense: thin ? "In a thinner gas more are apart, because an electron has more room to get lost in." : "In a denser gas more are whole, because electrons and ions find each other sooner.",
          proof: () => settled(1e-8, thin ? 1 / D : D) / settled(1e-8, 1),
        };
      }
      if (kind === 1) {
        const share = thin ? x * root : x / root;
        if (share > 2.1) return null;
        return {
          question: `At ${num(T)} K, ${x} percent of the ${atom} atoms in a gas have lost an electron, and nothing else in the gas gives off any. ${act}, at the same temperature. What percentage have lost one now?`,
          right: { value: share, why: `x² n stays the same, so the fraction ${thin ? "grows" : "drops"} by a factor of √${num(D)} = ${num(root)}: ${x} ${thin ? "×" : "/"} ${num(root)} = ${num(share)} percent.` },
          wrong: [
            { value: thin ? x * D : x / D, why: `You used ${num(D)} itself. The fraction is in the rule twice, so take the root.`, mistake: "lost-root", work: [`${x} ${thin ? "×" : "/"} ${num(D)} = ${num(thin ? x * D : x / D)}`] },
            { value: x, why: "It's true that atoms come apart as easily as before. But electrons and ions now meet at a different rate.", mistake: "one-of-two", work: ["Same temperature, same fraction"] },
            { value: thin ? x / root : x * root, why: thin ? "In a thinner gas electrons and ions don't meet as often, so more stay apart, not fewer." : "In a denser gas electrons and ions meet more often, so fewer stay apart, not more.", mistake: "upside-down", work: [`${x} ${thin ? "/" : "×"} ${num(root)} = ${num(thin ? x / root : x * root)}`] },
          ].filter((w) => w.value <= 100),
          typed: { unit: "%", hint: "When only a few are apart, which combination of the fraction x and the density n stays the same?" },
          solution: [same, `The density is now ${thin ? `1/${num(D)} of` : `${num(D)} times`} what it was, so x² must be ${thin ? `${num(D)} times as large` : `1/${num(D)} of what it was`}.`, `x changes by the root, √${num(D)} = ${num(root)}: ${x} ${thin ? "×" : "/"} ${num(root)} = ${num(share)} percent.`],
          sense: "It's still a small fraction, so it was fair to treat nearly all atoms as whole.",
          proof: () => { const s = (x / 100) ** 2 / (1 - x / 100); return 100 * settled(s, thin ? 1 / D : D); },
        };
      }
      const value = thin ? 1 / root : root;
      return {
        question: `${start} ${act}, at the same temperature. How many times as many free electrons are there in each cubic meter as before?`,
        right: { value, why: `The number of electrons is x n. The density n becomes ${thin ? `1/${num(D)} of what it was` : `${num(D)} times as large`}, and the fraction x ${thin ? `${num(root)} times as large` : `1/${num(root)} of what it was`}. Together that's ${num(value)}.` },
        wrong: [
          { value: thin ? 1 / D : D, why: `That's how the number of atoms changes. But ${thin ? "a larger" : "a smaller"} fraction of them is apart now.`, mistake: "one-of-two", work: [`${thin ? "1/" + num(D) : num(D) + " times"} the atoms, ${thin ? "1/" + num(D) : num(D) + " times"} the electrons`] },
          { value: 1 / value, why: "That's how the fraction changes. But the number of atoms in each cubic meter has changed too.", mistake: "stopped-early", work: [`x becomes ${thin ? `√${num(D)}` : `1/√${num(D)}`} = ${num(1 / value)} times as large`] },
          { value: 1, why: "The rule keeps electrons × ions / atoms the same, not the electrons alone. And the number of atoms has changed.", mistake: "one-of-two", work: ["Only the temperature decides"] },
        ],
        typed: { unit: "times", hint: "Electrons times ions is proportional to the whole atoms. And there are as many electrons as ions." },
        solution: ["There are as many electrons as ions, so the temperature fixes n₁ × n₁ / n₃.", `Nearly all atoms are whole, so the number n₃ in each cubic meter becomes ${thin ? `1/${num(D)} of what it was` : `${num(D)} times as large`}.`, `So n₁ × n₁ changes by the same factor, and n₁ by its root: ${thin ? `1/√${num(D)}` : `√${num(D)}`} = ${num(value)}.`],
        sense: thin ? `There are fewer electrons in each cubic meter, but still ${num(root)} times as many for each atom.` : "There are more electrons, but they grew by less than the atoms did, because a larger part of them is caught now.",
        proof: () => { const n = thin ? 1 / D : D; return (n * settled(1e-8, n)) / settled(1e-8, 1); },
      };
    }
    if (r.chance(0.5)) {
      const p = r.int(15, 22), up = r.pick([1, 2, 3, 4, 5, 6, 8]), dn = r.pick([1, 2, 3, 4, 5, 6, 8]), q = up / dn, x = (-q + Math.sqrt(q * q + 4 * q)) / 2, pow = `10${raised(p)}`;
      if (q < 0.12 || q > 4) return null;
      const stuff = r.pick(["hydrogen", "sodium", "cesium", "potassium"]);
      const g = dn === 1 ? pow : `${dn} × ${pow}`, S = up === 1 ? pow : `${up} × ${pow}`;
      return {
        question: `In a hot gas of ${stuff}, n₁ n₂/n₃ is ${S} for each cubic meter at the present temperature. The gas has ${g} ${stuff} atoms in a cubic meter, counting whole ones and ions together. What percentage of them have lost their electron?`,
        right: { value: 100 * x, why: `If x is the fraction, the rule says x²/(1 − x) = ${up} / ${dn} = ${num(q)}. The solution is x = ${num(x)}.` },
        wrong: [
          { value: 100 * Math.sqrt(q), why: "You treated all the atoms as whole. That's fair only while few are apart. Here many are, so fewer whole ones are left.", mistake: "one-of-two", work: [`x² = ${num(q)}`, `x = ${num(Math.sqrt(q))}`] },
          { value: (100 * q) / (1 + q), why: "You wrote x/(1 − x), as if an electron could come back by itself. It has to meet an ion, so x counts squared.", mistake: "lost-root", work: [`x/(1 − x) = ${num(q)}`, `x = ${num(q / (1 + q))}`] },
          { value: 100 * (1 - x), why: "That's how many are still whole, in percent. The question is about the others.", mistake: "stopped-early", work: [`1 − ${num(x)} = ${num(1 - x)}`] },
          { value: 100 * q, why: `You compared the two numbers directly. But ${num(q)} is what x²/(1 − x) has to be, not x itself.`, mistake: "lost-root", work: [`${up} / ${dn} = ${num(q)}`] },
        ].filter((w) => w.value < 99.5),
        typed: { unit: "%", hint: "If there are n atoms in all, there are x n electrons, x n ions and (1 − x) n whole atoms. Put these into the rule." },
        solution: [
          "Let x be the fraction that's apart and n the number of all atoms together. Then n₁ = n₂ = x n, and n₃ = (1 − x) n.",
          `The rule becomes x² n/(1 − x) = ${S}. Divide by n: x²/(1 − x) = ${num(q)}.`,
          `So x² + ${q === 1 ? "" : `${num(q)} `}x − ${num(q)} = 0.`,
          `The positive solution is x = (−${num(q)} + √(${num(q)}² + 4 × ${num(q)})) / 2 = ${num(x)}, or ${num(100 * x)} percent.`,
        ],
        sense: `Check it: ${num(x)}² / ${num(1 - x)} = ${num(round(x, 3) ** 2 / round(1 - x, 3), 2)}, as it should be.`,
        proof: () => 100 * settled(q, 1),
      };
    }
    const [atom, W, [low, high]] = r.pick(IONS), T1 = low + 50 * r.int(0, 6), T2 = T1 + 50 * r.int(2, 8), x0 = r.pick([0.001, 0.002, 0.005, 0.01]);
    if (T2 > high) return null;
    const a = round(W / (K * T1), 4), b = round(W / (K * T2), 4), d = round(a - b, 3), f = Math.exp(d / 2), full = Math.exp(d);
    if (x0 * f > 1.5 || d < 0.6) return null;
    return {
      question: `At ${num(T1)} K, ${x0} percent of the ${atom} atoms in a gas have lost an electron, which costs ${W} eV. What percentage have lost one at ${num(T2)} K, at the same density? Ignore the slow change of V, the volume that belongs to one electron. (k = 8.617 × 10⁻⁵ eV per kelvin)`,
      right: { value: x0 * f, why: `x² n goes as e^(−W/(k T)), which becomes ${num(full)} times as large. So x grows by the root of that, ${num(f)} times.` },
      wrong: [
        { value: x0 * full, why: `${num(full)} times is how x² grows. To get x itself, take the root.`, mistake: "lost-root", work: [`e^${num(d)} = ${num(full)}`, `${x0} × ${num(full)} = ${num(x0 * full)}`] },
        { value: (x0 * T2) / T1, why: "You let the fraction grow like the temperature. It goes with an exponential, which grows far faster.", mistake: "average-decides", work: [`${num(T2)} / ${num(T1)} = ${num(T2 / T1)}`, `${x0} × ${num(T2 / T1)} = ${num((x0 * T2) / T1)}`] },
        { value: x0 * (d / 2), why: `${num(d / 2)} is the exponent. The factor is e to this power.`, mistake: "factor-for-exponent", work: [`${num(d)} / 2 = ${num(d / 2)}`, `${x0} × ${num(d / 2)} = ${num((x0 * d) / 2)}`] },
      ],
      typed: { unit: "%", hint: "First ask how n₁ n₂/n₃ grows. Then remember that the fraction is squared in it." },
      solution: [
        `W/(k T) is ${num(a, 4)} at ${num(T1)} K and ${num(b, 4)} at ${num(T2)} K, so the difference is ${num(d)}.`,
        `So n₁ n₂/n₃ grows by e^${num(d)} = ${num(full)}.`,
        "With few atoms apart this is x² n, and n doesn't change. So x² grows by that factor.",
        `x grows by its root, √${num(full)} = ${num(f)}: ${x0} × ${num(f)} = ${num(x0 * f)} percent.`,
      ],
      sense: `The gas got only ${num((100 * (T2 - T1)) / T1, 2)} percent hotter. The fraction is still small, so the short form of the rule was fair.`,
      proof: () => { const s = (x0 / 100) ** 2 / (1 - x0 / 100); return 100 * settled(s * warmed(W, T1, T2), 1); },
    };
  },
};

const roomCases: Record<Level, (Case | ((r: Random) => Case))[]> = {
  1: [
    (r) => {
      const [atom, W, T, guess] = r.pick([["hydrogen", 13.6, 10000, "160,000"], ["sodium", 5.1, 4000, "60,000"], ["cesium", 3.9, 3000, "45,000"]] as const), kT = num(K * T, 2);
      return {
        question: `It costs ${W} eV to pull an electron out of ${an(atom)} atom. In a thin gas at ${num(T)} degrees kT is only ${kT} eV, and yet most of the atoms have lost their electron. Why?`,
        right: ["Once out, an electron has so many free places that it seldom comes back", "Leaving is rare, but so is meeting an ion again. If there's enough room, most of the electrons are out."],
        wrong: [[`The gas must really be at about ${guess} degrees, where kT is as large as the price`, "The average electron doesn't have to pay. A few can pay by luck, and once they're out they stay out for a long time.", "price-must-be-paid"], ["Something besides the heat must tear at the atoms, like a high voltage", "Heat alone is enough. The number of free places explains it, and Saha's formula gives the right fraction.", "first-suspect"]],
        solution: ["Two things compete here. The price favors the atom, and the number of places favors freedom.", "Because of the price, the place at an ion counts as much as a lot of free places. But there are even more free places than that for each atom."],
        sense: "It's like a sunny Sunday, when most people aren't at home. Home is cozier than any other single place, but there are so many other places.",
        because: "Squeeze the same gas at the same temperature, and the atoms become whole again. So the room must be what kept them apart.",
      };
    },
    (r) => {
      const [name, T] = r.pick([["A red star", 3000], ["A red star", 3300], ["An orange star", 4000], ["A deep red giant star", 3400]] as const);
      return {
        question: `${name} has a surface temperature of ${num(T)} K. Its light shows only faint lines of hydrogen. What's the reason?`,
        right: ["Hardly any of its hydrogen atoms have a lifted electron", "Only atoms with a lifted electron make the visible lines. The first lift costs 10.2 eV, and at this temperature almost no atom has that much."],
        wrong: [["There's hardly any hydrogen in it", "It's mostly hydrogen, like nearly all stars. But its atoms are in a state that makes no visible lines.", "faint-means-few"], ["Nearly all its hydrogen atoms have lost their electron", "That happens in very hot stars. This one is much too cool for it.", "upside-down"]],
        solution: ["The visible lines of hydrogen need atoms whose electron is in the second level.", `Lifting it there costs 10.2 eV, and at ${num(T)} K kT is ${num(K * T, 2)} eV. So hardly any atoms are lifted, and the lines are faint.`],
        sense: "Stars like this show other lines instead, from metals whose electrons are easy to lift.",
        because: "Heat the same gas to 9,000 K and the lines get strong, without adding a single hydrogen atom.",
      };
    },
    (r) => {
      const [name, T] = r.pick([["A blue star", 30000], ["A blue-white star", 25000], ["One of the hottest stars", 40000], ["A blue giant star", 35000]] as const);
      return {
        question: `${name} has a surface temperature of about ${num(T)} K. Its light shows only faint lines of hydrogen. What's the reason?`,
        right: ["Nearly all its hydrogen atoms have lost their electron", "A bare nucleus has no electron that could jump, so it makes no lines. Only the few whole atoms still show up."],
        wrong: [["There's hardly any hydrogen in it", "It's mostly hydrogen, like nearly all stars. But most of its atoms have come apart.", "faint-means-few"], ["It's too cool to lift the electrons of its hydrogen", "That's the reason in red stars. Here the electrons haven't just been lifted, they've been torn off.", "upside-down"]],
        solution: ["Lines of hydrogen come from atoms that still have their electron.", `At ${num(T)} K nearly all of them have lost it, even though kT is only ${num(K * T, 2)} eV. So there's little left to make lines.`],
        sense: "The same stars show lines of helium, which holds on to its electrons more tightly.",
        because: "Let the same gas cool to 9,000 K, and electrons and nuclei join again. Then the hydrogen lines are strong.",
      };
    },
    (r) => {
      const [a, b] = r.pick([["Vega", "the Sun"], ["Sirius", "a yellow star nearby"], ["a white star", "a yellow star"], ["a white star", "a red star"]] as const);
      return {
        question: `${capital(a)} shows very strong lines of hydrogen, and ${b} shows much weaker ones. Both are made of nearly the same mixture. What's different?`,
        right: ["The temperature of the surface", "The temperature decides how many of the hydrogen atoms are in the state that makes the visible lines."],
        wrong: [[`${capital(a)} must contain much more hydrogen after all`, "Both are mostly hydrogen. But the lines count only atoms whose electron is lifted and not lost.", "faint-means-few"], ["The distance, since lines get weaker over a long way", "All the light gets weaker on the way, both the lines and what's between them. The pattern stays the same.", "first-suspect"]],
        solution: ["How strong a line is depends on how many atoms are in the right state for it.", "With the same mixture, that depends on the temperature. White stars are at about 10,000 K, which is best for hydrogen lines."],
        sense: "So the lines are more of a thermometer than a list of what's in the star.",
        because: "The colors tell you the same thing without any lines: a white surface is hotter than a yellow or a red one.",
      };
    },
  ],
  2: [
    (r) => {
      const [a, b, c] = r.pick([[4000, 10000, 30000], [5000, 9500, 25000], [4500, 10000, 40000], [3500, 9000, 28000]] as const);
      return {
        question: `Imagine a star whose surface gets hotter and hotter, from ${num(a)} K past ${num(b)} K to ${num(c)} K. What happens to its visible lines of hydrogen?`,
        right: ["They get stronger and then weaker again", "First more and more electrons are lifted. Then more and more are torn off completely."],
        wrong: [["They keep getting stronger, since more electrons are lifted", "That's the first half of the story. Above about 10,000 K the atoms lose their electrons altogether.", "one-of-two"], ["They stay the same, because the amount of hydrogen doesn't change", "The amount stays the same, but the lines count only atoms in the right state, and that fraction changes a lot.", "faint-means-few"]],
        solution: ["The lines need atoms whose electron is in the second level.", `At ${num(a)} K hardly any electron has been lifted, so the lines are faint.`, `Near ${num(b)} K many are lifted and enough atoms are still whole, so the lines are strong.`, `At ${num(c)} K nearly all atoms have lost their electron, so the lines are faint again.`],
        sense: "So a faint line can mean two different things, and you need the lines of other atoms to tell which one it is.",
        because: "At both ends the number of useful atoms goes to zero, for different reasons. So there has to be a peak somewhere in between.",
      };
    },
    (r) => {
      const f = r.pick([100, 1000, 10000]), [atom, T] = r.pick([["hydrogen", 8000], ["sodium", 3000], ["potassium", 2500], ["calcium", 3500]] as const);
      return {
        question: `Two clouds of ${atom} are at the same temperature, ${num(T)} K. One is ${num(f)} times as dense as the other. In which one has the larger fraction of the atoms lost an electron?`,
        right: ["In the thin one, because an electron seldom meets an ion there", "To come apart, an atom needs no partner. But to be whole again, an electron has to meet an ion, and in the thin cloud that's rare."],
        wrong: [["In the dense one, because more collisions knock electrons loose there", "There are more collisions, but there are also more electrons that find an ion, and that second effect grows faster.", "one-of-two"], ["It's the same in both, because only the temperature counts", "The temperature fixes electrons × ions / atoms. The fraction itself also depends on the room.", "one-of-two"]],
        solution: ["In equilibrium as many atoms come apart as are put back together.", "To come apart, an atom needs no partner. But to be whole again, an electron has to find an ion.", `The dense cloud has ${num(f)} times as many atoms in the same space, so electrons and ions find each other far more easily.`, "So more atoms are whole in the dense cloud, and more are apart in the thin one."],
        sense: "Take it to the extreme. A single atom in an endless, hot, empty box would lose its electron sooner or later and never find it again.",
        because: "In the thin cloud there are more places for each free electron to be, so it spends a larger part of its time outside.",
      };
    },
    (r) => {
      const [metal, more] = r.pick([["calcium", "nearly half a million"], ["iron", "about thirty thousand"]] as const);
      return {
        question: `In the light of the Sun, the lines of ${metal} are ${metal === "calcium" ? "stronger than" : "as clear as"} those of hydrogen. But there are ${more} times as many hydrogen atoms. How is that possible?`,
        right: [`A far larger fraction of the ${metal} can make its lines`, "A line counts only the atoms in the right state for it. Hydrogen needs 10.2 eV before it can make a visible line, but the metal can do it from its lowest level."],
        wrong: [[`The count must be wrong, and there's more ${metal} than hydrogen`, "That's what people believed until 1925. But a line counts only the atoms in the right state.", "faint-means-few"], ["The hydrogen is hidden deep inside the Sun", "The surface is mostly hydrogen too. It's there, but at this temperature it doesn't show itself.", "first-suspect"]],
        solution: ["The strength of a line depends on the number of atoms times the fraction in the right state.", "At 5,800 K about one hydrogen atom in 200 million has its electron in the second level.", `For ${metal} the lines start from the lowest level, where a fair fraction of its atoms are.`, "A tiny fraction of a huge number and a fair fraction of a small number can come out about the same."],
        sense: "Cecilia Payne worked this out in 1925. People could hardly believe how much hydrogen she found.",
        because: "In a star of 10,000 K made of the same mixture, it's the other way around: the hydrogen lines stand out, and the metal is hard to see.",
      };
    },
    (r) => {
      const T = r.pick([5000, 5800, 6500, 7000]), who = r.pick(PEOPLE);
      return {
        question: `${who} finds no helium lines in the light of a star with a surface at ${num(T)} K. It costs about 20 eV to lift an electron in helium. What can ${who} conclude about the helium in the star?`,
        right: ["Nothing, because helium shows no lines at this temperature", "Hardly any helium atom has 20 eV to spare. Without a lifted electron it makes no visible lines, even if there's plenty of helium."],
        wrong: [["There's hardly any helium in it", "The surface of the Sun shows no such lines either, and a quarter of the Sun's mass is helium.", "faint-means-few"], ["All its helium atoms have lost their electrons", "Tearing one off costs 24.6 eV, even more than lifting it. At this temperature neither one happens.", "upside-down"]],
        solution: [`kT at ${num(T)} K is ${num(K * T, 2)} eV, and the lift costs about ${num(20 / (K * T), 2)} times as much.`, "So practically no helium atoms are lifted.", "Without them there are no lines, whether there's a lot of helium or only a little."],
        sense: "Helium was first seen at the edge of the Sun during an eclipse, in gas that's much hotter than the surface.",
        because: "A missing line tells you something only if you know the line would be there when the atoms are. Here it wouldn't be.",
      };
    },
    (r) => {
      const [T1, T2] = r.pick([[3000, 6000], [3200, 7000], [2800, 5800]] as const);
      return {
        question: `Red stars at ${num(T1)} K show wide dark bands, made by molecules of titanium and oxygen. In stars at ${num(T2)} K the bands are gone. At ${num(T2)} K kT is ${num(K * T2, 2)} eV, and it costs about 7 eV to pull such a molecule apart. What happened to the bands?`,
        right: ["The molecules have come apart, even though kT is so small", "It's the same story as with electrons and ions. The price is high, but the free atoms have so much room that they seldom meet again."],
        wrong: [["Hot stars have no titanium", "They do have it, and its atoms show lines of their own. Only the molecules are gone.", "faint-means-few"], ["The heat can't have done it, since kT is far below 7 eV", "The average molecule doesn't need 7 eV. A few break by luck, and in a thin gas the two atoms seldom meet again.", "price-must-be-paid"]],
        solution: ["A molecule comes apart when it happens to be hit with enough energy, and that gets far more frequent with heat.", "The two atoms fly off and get lost among all the others, so they seldom join again.", "In equilibrium hardly any molecules are left, long before kT is as large as the price."],
        sense: "This is why there's chemistry on a planet and hardly any in a hot star.",
        because: "The lines of single titanium atoms get stronger just as the bands get weaker.",
      };
    },
    (r) => {
      const metal = r.pick(["calcium", "strontium", "iron"]), first = r.chance(0.5);
      const [A, B] = first ? ["A", "B"] : ["B", "A"];
      return {
        question: `Star ${A} shows strong lines of whole ${metal} atoms and hardly any of ${metal} ions. In star ${B} it's the other way around. The outer gas of both is equally dense. Which star is hotter?`,
        right: [`Star ${B}, because its atoms have lost electrons`, "The hotter it is, the more atoms have lost an electron. In star " + B + " most of the " + metal + " has."],
        wrong: [[`Star ${A}, because its atoms are still whole`, "Whole atoms are a sign of less heat, not more. Heat takes them apart.", "upside-down"], [`You can't tell. Star ${A} might just contain more ${metal}`, "Compare the two kinds of lines within one star. Then the amount of metal cancels, and only the temperature is left.", "faint-means-few"]],
        solution: [`An atom and its ion have different lines, so you can count both kinds of ${metal}.`, "If the density is the same, the ratio of ions to whole atoms depends only on the temperature.", `In star ${B} there are more ions for each whole atom, so it is hotter.`],
        sense: "Comparing two states of the same element is the best thermometer for a star, because the amount drops out.",
        because: `Imagine cooling star ${B}. Its ions would catch their electrons again, and it would look like star ${A}.`,
      };
    },
  ],
  3: [
    (r) => {
      const metal = r.pick(["iron", "titanium", "strontium"]), T = r.pick([5000, 5500, 6000]);
      return {
        question: `Two stars have the same color, so both surfaces are at ${num(T)} K. One is a small star like the Sun, and the other is a giant. In the giant, the lines of ${metal} ions are stronger compared with those of whole ${metal} atoms. What does that show?`,
        right: ["The outer gas of the giant is thinner", "With more room for each atom, a freed electron seldom finds an ion. So more atoms stay apart at the same temperature."],
        wrong: [[`The giant contains more ${metal}`, "Then both kinds of lines would be stronger. Here it's the balance between the two that has shifted.", "faint-means-few"], ["The giant is hotter, because only heat can take atoms apart", "The color tells you that both are at the same temperature. More room does it just as well as heat.", "one-of-two"]],
        solution: ["Ions × electrons / whole atoms depends only on the temperature, and that's the same in both.", "So if there are more ions for each whole atom, there must be fewer free electrons in each cubic meter.", "That means a thinner gas. A giant's wide outer layers feel only weak gravity, so they're thin."],
        sense: "This lets astronomers tell a giant from a dwarf by its light alone, and so find out how far away it is.",
        because: "Squeeze the giant's outer gas to the density of the small star, and its ions would catch electrons until the lines looked alike.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), T = r.pick(["a blue", "a very blue", "a blue-white"]);
      return {
        question: `${capital(T)} star shows almost no hydrogen lines. ${who} says: "It has used up its hydrogen." You think it's just too hot. Which observation would settle it?`,
        right: ["Look for lines of helium that has lost an electron, which appear only in great heat", "If they're there, the star is so hot that its hydrogen must have come apart. Then the missing lines prove nothing."],
        wrong: [["Measure the hydrogen lines more exactly, because their strength tells you the amount", "It doesn't. The same faint line could mean a little hydrogen in the right state or a lot of it in the wrong one.", "faint-means-few"], ["Look at a star next to it, to see whether hydrogen is rare in that region", "The neighbor could be cooler or hotter, and then its lines tell you nothing about this star.", "first-suspect"]],
        solution: ["There are two possible reasons for the faint lines: little hydrogen, or hydrogen in the wrong state.", "The state depends on the temperature, so you need another way to measure that.", "Helium holds on to its electrons much more tightly than hydrogen. If even helium has lost one, hydrogen has lost nearly all of its own.", "So lines of helium ions show that the star is too hot for hydrogen lines."],
        sense: "That's exactly how the hottest stars are sorted.",
        because: "A good test has to come out differently for the two explanations. Only a thermometer that doesn't use hydrogen can do that.",
      };
    },
    (r) => {
      const [n, years] = r.pick([["ten", "ten thousand"], ["a hundred", "a thousand"], ["one", "a hundred thousand"]] as const);
      return {
        question: `A hot star has taken the hydrogen around it apart. Then the star goes out. The gas around it, with only ${n} ${n === "one" ? "atom" : "atoms"} in a cubic centimeter, stays ionized for about ${years} years. Why so long?`,
        right: ["An electron needs that long to meet a nucleus by chance", "Nothing is holding them apart. They're just spread so thin that they hardly ever meet."],
        wrong: [["The gas must be hotter than 100,000 degrees all that time", "It cools to a few thousand degrees and stays apart anyway. Heat isn't what keeps electrons and nuclei from joining.", "price-must-be-paid"], ["The electrons have left the cloud, so there's nothing for the nuclei to catch", "If they had, the cloud would have a huge charge and pull them back. There are as many electrons as nuclei.", "one-of-two"]],
        solution: ["To make a whole atom, a nucleus and an electron must meet.", "How often an electron meets a nucleus depends on the number of nuclei in each cubic centimeter.", `Air has some 10¹⁹ molecules in that space, and here there ${n === "one" ? "is" : "are"} only ${n}. So a meeting that takes a tiny part of a second in air takes ages here.`],
        sense: "The red glow of clouds like this comes from the few that do meet and catch each other.",
        because: "If the same cloud is ten times as dense in one spot, it becomes whole ten times sooner there.",
      };
    },
    (r) => {
      const T = r.pick([7000, 7500, 8000, 8500, 9000, 9500, 10000, 10500, 11000, 12000]), p = r.int(18, 23), price = Math.exp(157888 / T), places = (2.414e21 * T ** 1.5) / 10 ** p, q = places / price;
      const apart = q > 0.5, odds = q > 2.2 || q < 0.12 ? true : false;
      if (!odds) return {
        question: "A single hydrogen atom is locked in a hot, completely empty box. Does the size of the box matter for what happens to it?",
        right: ["Yes, in a larger box it's more often found apart", "A larger box has more free places for the electron, but there's still only one place at the nucleus."],
        wrong: [["No, only the temperature of the box counts", "The temperature tells you how much the place at the nucleus is favored. But it also matters how many other places there are.", "one-of-two"], ["No, below 160,000 degrees it stays whole in any box", "Now and then it gets enough energy from the walls by luck. In a huge box the electron then hardly ever finds its way back.", "price-must-be-paid"]],
        solution: ["The electron spends time in every place it can be, and cheap ones are favored by e^(W/(k T)).", "The place at the nucleus is by far the cheapest, but there's only one of it.", "The larger the box, the more free places there are. If it's large enough, they win."],
        sense: "The space between the stars is a box like that, and most of the hydrogen near hot stars has come apart.",
        because: "Count how long the free electron takes to find its way back. In a box with twice the volume it takes twice as long, while the electron leaves as often as before.",
      };
      return {
        question: `In a hydrogen gas at ${num(T)} K, the place at a nucleus is favored ${num(price, 2)} times over any one free place, because it costs 13.6 eV less. But for each atom there are ${num(places, 2)} free places. What state are most of the atoms in?`,
        right: apart ? ["Apart, because the free places outnumber the advantage of the bound one", `${num(places, 2)} free places against a weight of ${num(price, 2)} for the bound one, so the free ones win.`] : ["Whole, because the bound place's advantage is larger than the number of free ones", `A weight of ${num(price, 2)} for the bound place against ${num(places, 2)} free ones, so the bound one wins.`],
        wrong: apart
          ? [[`Whole, because the bound place is ${num(price, 2)} times as good`, `It's that much better than any one free place. But there are ${num(places, 2)} of the others.`, "one-of-two"], ["Whole, because kT is much smaller than 13.6 eV", "That makes leaving rare, and the first number tells you how rare. You still have to compare it with the number of places.", "price-must-be-paid"]]
          : [["Apart, because there are so many free places", "There are a lot of them. But even all together they count for less than the one place at the nucleus.", "one-of-two"], ["Half of them whole and half apart, because in equilibrium the two flows are equal", "It's true that the two flows are equal. But how many atoms are in each state is another question, and the two numbers above answer it.", "one-of-two"]],
        solution: ["Give each place a weight. A free one has a weight of 1, and the bound one e^(W/(k T)).", `The bound one weighs ${num(price, 2)}.`, `All the free ones together weigh ${num(places, 2)}.`, `${apart ? "The free ones win, so most atoms are apart." : "The bound one wins, so most atoms are whole."}`],
        sense: apart ? "In a denser gas there would be fewer places for each atom, so more atoms would be whole." : "In a thinner gas there would be more places for each atom, so more of them would come apart.",
        because: `Saha's formula says that about ${num((100 * (-q + Math.sqrt(q * q + 4 * q))) / 2, 2)} percent have come apart here, which fits.`,
      };
    },
    (r) => {
      const [salt, atom] = r.pick([["a pinch of cesium salt", "cesium"], ["a little potassium salt", "potassium"]] as const);
      return {
        question: `Hot gas from a burner, at 2,500 K, hardly conducts electricity. With ${salt} in it, it conducts well, even though the flame is no hotter than before. ${capital(atom)} gives up an electron for about 4 eV, while the gases in the flame need 10 eV or more. What does the salt do?`,
        right: [`Many of its atoms come apart at a temperature where those of the flame stay whole`, "The price is in the exponent. If it's less than half as high, the fraction gets about a million times larger."],
        wrong: [["Not much can come from the salt, because even 4 eV is far more than kT", "It's true that kT is only 0.22 eV. But a free electron has so much room that a fair fraction of the atoms comes apart.", "price-must-be-paid"], ["The grains of salt themselves carry the current from one side to the other", "Then sand would work as well, and it doesn't. What counts is how easily the atoms give up an electron.", "first-suspect"]],
        solution: ["To conduct, a gas needs free charges.", "The fraction of atoms that come apart goes as the root of e^(−W/(k T)), and at 2,500 K kT is 0.22 eV.", "At 10 eV or more the exponent is above 46, so there are practically no free electrons.", "At 4 eV it's about 19, and in a thin gas that's enough for a good fraction of the atoms."],
        sense: "People have tried building power stations that let a salted hot gas like this flow past a magnet and draw current from it.",
        because: "The more tightly the metal in a salt holds its electrons, the less it helps. Lithium does less than cesium, even though it colors a flame just as brightly.",
      };
    },
  ],
};

const roomAndPrice: Idea = {
  id: "room-and-price", name: "The price of leaving, and the room outside", concept: true,
  spot: "Atoms lose electrons far below the temperature that seems right, or a star shows strong or faint lines, and you have to say what that means.",
  teach: [
    "Lose a coin in your room and you'll find it. Lose it on a beach and it's gone, even though nobody has hidden it. An electron that leaves its atom in a thin gas is a coin on a beach. The place at the atom is by far the best one, but there's only one of it, and there are millions of others.",
    "So two numbers compete. One is the price: the place at the nucleus counts e^(W/(k T)) times as much as a free one. The other is the room: how many free places there are for each atom. In a thin gas at 10,000 degrees, the price makes a factor of 7 million and the room makes 24 million. The room wins and most of the atoms come apart, even though kT isn't even a tenth of the price.",
    "You can see this in starlight. An atom absorbs its lines only if its electron is in the right place. The visible lines of hydrogen need an electron that's been lifted by 10.2 eV but not lost. In a cool star hardly any are lifted, and in a very hot one hardly any are left. Near 10,000 degrees the lines are strongest.",
    "So a faint line doesn't mean there isn't much of the stuff. Ask first how many of its atoms are in the state that makes the line.",
  ],
  see: {
    demo: { plot: "ionized" },
    guess: "kT doesn't reach 13.6 eV until 158,000 degrees. Set the first slider to 14, a very thin gas. At what temperature do you expect half of the hydrogen to have come apart?",
    saw: "Half of it has already come apart at about 5,200 degrees, where kT is less than half an eV. Set the slider to 20, and it takes about 9,000 degrees. With less room, you need more heat.",
  },
  plan: [
    "Ask which state of the atom is meant: whole, lifted or apart.",
    "Look at the price. How many times kT does this state cost? That makes it rare.",
    "Look at the room. How many places are there for a free electron? In a thin gas that makes free ones common.",
    "For a line in starlight, is the star too cool for it, too hot, or just right?",
    "Say something about the amount of stuff only once you know the state.",
  ],
  say: {
    ask: "People once thought that stars with faint hydrogen lines have little hydrogen. What did they miss?",
    points: ["The visible lines come only from atoms with a lifted electron", "In cool stars hardly any electrons are lifted", "In very hot stars nearly all are torn off", "So the lines depend more on the temperature than on the amount"],
    model: "They thought the lines counted all the atoms. But a hydrogen atom makes visible lines only when its electron has been lifted one level and is still there. In a cool star almost none are lifted, and in a very hot star almost none have an electron left. So the same amount of hydrogen can give strong lines or hardly any. The lines tell you the temperature first, and only then the amount.",
  },
  step: "Reading the stars",
  before: { lesson: "statistical-mechanics", what: "Boltzmann's law, and how one cheap place competes with many others" },
  make: fromCases(roomCases),
};

/** Real pairs that react, with the hill there and the energy given out, in eV, and some made up ones. */
const PAIRS = [["carbon monoxide and nitrogen dioxide", 1.4, 2.3], ["nitric oxide and ozone", 0.1, 2.1], ["hydrogen and iodine", 1.7, 0.1]] as const;
/** Walks along a line of heights from left to right and adds up only what goes uphill. */
const uphill = (heights: number[]): number => heights.slice(1).reduce((sum, h, i) => sum + Math.max(0, h - heights[i]), 0);

const hill: Idea = {
  id: "hill", name: "Over the hill, there and back",
  spot: "Two kinds of molecules join or come apart, and you're given a hill, an energy given out or taken in, or the numbers of X and Y.",
  teach: [
    "Put a chair on a stair and a ball on the chair. If the ball gets to the floor it gives out energy, and yet it can lie there for years, because the seat is hollow and something first has to lift the ball over the rim. A mixture of paper and air is like that. The rim is the hill H, and the floor is the state after the burning.",
    "Think of three heights: the start, the top of the pass and the end. The climb there is the top minus the start, and the climb back is the top minus the end. If the reaction gives out W, the end is lower by W, so the way back is the longer climb, H + W. If it takes energy in, the end is higher and the way back is shorter.",
    "How often does it happen? First the partners have to meet. Twice as many X means twice as many meetings, and twice as many Y doubles them again. Then the pair has to be lucky enough to have the energy H, and a fraction e^(−H/(k T)) of them is. Together that gives R = a n₁ n₂ e^(−H/(k T)).",
    "Heat helps with every climb, but it helps the higher one more. That's why hot molecules fall to pieces.",
  ],
  see: {
    demo: { plot: "reactionhill" },
    guess: "Leave the hill at 0.8 eV and change only the energy given out, from 0.5 to 1 eV. Which climb changes, the one there or the one back? Decide first, and then read off both.",
    saw: "The climb there stays at 0.7 eV with the helper. The climb back grows from 1.2 to 1.7 eV, because the end is lower now. How much energy comes out tells you nothing about how hard it is to get started.",
  },
  plan: [
    "Sketch three heights: start, top and end.",
    "Does the reaction give energy out? Then the end is lower than the start.",
    "Each climb is the top minus the place where you're standing.",
    "How often it happens depends on the numbers of both partners times e^(−climb/(k T)).",
    "Check it: the higher climb is the slower one, and heat helps it more.",
  ],
  say: {
    ask: "Paper and air would give out a lot of energy by burning. So why doesn't a book burst into flames by itself?",
    points: ["Before new bonds can form, old ones have to be loosened", "That's a hill, and at room temperature hardly any molecule has the energy for it", "A match lifts a few over", "Those give out enough heat to lift the next ones"],
    model: "The energy comes out at the end, but something has to be paid first. The molecules of the paper and the air have to be stretched or broken before new ones can form, and at room temperature almost none of them have that much energy. A match gives it to a few. When those react, they heat their neighbors, and then the fire keeps itself going.",
  },
  step: "Over the hill",
  before: { lesson: "conservative-forces", what: "hills and valleys of energy, and what it takes to get out of a valley" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const kind = r.int(0, 3), real = kind !== 1 && r.chance(0.25), [pair, h0, w0] = real ? r.pick(PAIRS) : ["X and Y", r.int(3, 16) / 10, r.int(1, 12) / 10] as const;
      const H = kind === 1 ? round(h0 + w0, 3) : h0, W = w0, B = round(kind === 1 ? H - W : H + W, 3), joined = real ? "the new molecules" : "XY";
      const back = real ? "for the new molecules to turn back again" : "for XY to come apart again", sum = "Sketch the start, the top and the end side by side.";
      if (kind === 0) return {
        question: `To react, ${pair} must get over a hill of ${num(H)} eV, and the reaction gives out ${num(W)} eV. How high is the hill ${back}, in eV?`,
        right: { value: B, why: `The way back starts ${num(W)} eV lower, so it has to climb ${num(H)} + ${num(W)} = ${num(B)} eV.` },
        wrong: [
          { value: Math.abs(H - W), why: `That would mean the way back starts higher up. But the reaction gave out energy, so ${joined} ${real ? "are" : "is"} lower.`, mistake: "wrong-hill", work: [`${num(Math.max(H, W))} − ${num(Math.min(H, W))} = ${num(Math.abs(H - W))} eV`] },
          { value: H, why: "That's the hill on the way there. The way back starts at a different height.", mistake: "one-of-two", work: ["The same pass, so the same climb"] },
          { value: W, why: "That only gets you from the end back up to the height of the start. The hill still rises above that.", mistake: "stopped-early", work: [`Get the ${num(W)} eV back`] },
        ],
        typed: { unit: "eV", hint: sum },
        solution: [`Take the start as height 0. The top is at ${num(H)} eV.`, `The reaction gives out ${num(W)} eV, so the end is at −${num(W)} eV.`, `From there to the top it's ${num(H)} + ${num(W)} = ${num(B)} eV.`],
        sense: "A reaction that gives out energy has a higher climb on the way back. That's why reactions like this don't undo themselves.",
        proof: () => uphill([-W, H, 0]),
      };
      if (kind === 1) return {
        question: `To react, ${pair} must get over a hill of ${num(H)} eV. This time the reaction takes in ${num(W)} eV, so the end is higher than the start. How high is the hill ${back}, in eV?`,
        right: { value: B, why: `The way back starts ${num(W)} eV higher, which leaves only ${num(H)} − ${num(W)} = ${num(B)} eV to climb.` },
        wrong: [
          { value: H + W, why: "You put the end lower than the start. That's right when energy is given out, but here it's taken in.", mistake: "wrong-hill", work: [`${num(H)} + ${num(W)} = ${num(H + W)} eV`] },
          { value: H, why: "That's the hill on the way there. The way back starts at a different height.", mistake: "one-of-two", work: ["The same pass, so the same climb"] },
          { value: W, why: "That's how far the end is above the start. It doesn't tell you how far it is from there to the top.", mistake: "stopped-early", work: [`The end is at ${num(W)} eV`] },
        ],
        typed: { unit: "eV", hint: sum },
        solution: [`Take the start as height 0. The top is at ${num(H)} eV.`, `The reaction takes in ${num(W)} eV, so the end is at +${num(W)} eV.`, `From there to the top it's ${num(H)} − ${num(W)} = ${num(B)} eV.`],
        sense: "The way back is the easier one here, so XY comes apart more easily than it forms.",
        proof: () => uphill([W, H, 0]),
      };
      if (kind === 2) return {
        question: `When ${pair} react, the hill there is ${num(H)} eV high and the hill back is ${num(B)} eV high. How much energy does the reaction give out, in eV?`,
        right: { value: W, why: `Both climbs end at the same top. The start is ${num(H)} eV below it and the end is ${num(B)} eV below it, so the end is ${num(B)} − ${num(H)} = ${num(W)} eV lower.` },
        wrong: [
          { value: B + H, why: "You added the two climbs. That's the way up from both sides, not the difference between the two ends.", mistake: "wrong-hill", work: [`${num(B)} + ${num(H)} = ${num(B + H)} eV`] },
          { value: B, why: "All of that does come out on the way down from the top. But the climb to the top had to be paid first.", mistake: "one-of-two", work: [`It falls ${num(B)} eV from the top`] },
          { value: H, why: "That's what you put in to get over the top. It comes back on the way down, and more comes with it.", mistake: "one-of-two", work: [`The hill is ${num(H)} eV`] },
        ],
        typed: { unit: "eV", hint: "Both climbs lead to the same top. How far apart are the two feet of the hill?" },
        solution: ["Measure everything from the top.", `The start is ${num(H)} eV below it, and the end is ${num(B)} eV below it.`, `So the end is ${num(B)} − ${num(H)} = ${num(W)} eV lower than the start, and that much is given out.`],
        sense: "The height of the pass drops out. For the energy, only the two ends count.",
        proof: () => solve((w) => uphill([-w, H, 0]) - B, 0, 20),
      };
      return {
        question: `When ${pair} react, ${num(W)} eV is given out. For ${joined} to go back, there's a hill of ${num(B)} eV to climb. How high is the hill on the way there, in eV?`,
        right: { value: H, why: `The way there starts ${num(W)} eV higher, so it only has to climb ${num(B)} − ${num(W)} = ${num(H)} eV.` },
        wrong: [
          { value: B + W, why: "You put the start lower than the end. But the reaction gives out energy, so it ends up lower than it began.", mistake: "wrong-hill", work: [`${num(B)} + ${num(W)} = ${num(B + W)} eV`] },
          { value: B, why: "That's the climb on the way back. The way there starts at a different height.", mistake: "one-of-two", work: ["The same pass, so the same climb"] },
          { value: W, why: "That's the difference between the two ends. It tells you nothing about the pass between them.", mistake: "stopped-early", work: [`${num(W)} eV given out`] },
        ],
        typed: { unit: "eV", hint: sum },
        solution: [`Take the end as height 0. The top is at ${num(B)} eV.`, `The start is ${num(W)} eV above the end, because that much was given out.`, `From the start to the top it's ${num(B)} − ${num(W)} = ${num(H)} eV.`],
        sense: "The way there is the lower climb, as it has to be if energy comes out.",
        proof: () => solve((h) => uphill([-W, h, 0]) - B, 0, 20),
      };
    }
    if (level === 2) {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const c = r.pick([2, 3, 4, 5, 6, 8, 10]), all = r.chance(0.5), value = all ? c : c * c, [mix, place] = r.pick([["Fuel vapor and air", "a cylinder"], ["Two gases, X and Y,", "a pump"], ["Hydrogen and iodine vapor", "a strong tube"], ["Carbon monoxide and oxygen", "a chamber"]] as const), who = r.pick(PEOPLE);
        return {
          question: `${mix} react slowly with each other in ${place}. ${who} squeezes the mixture into 1/${c} of the space, at the same temperature. How many times as many pairs react each second ${all ? "in the whole vessel" : "in each cubic centimeter"}?`,
          right: { value, why: all ? `Each cubic centimeter now has ${c} × ${c} = ${c * c} times as many meetings. But there's only 1/${c} of the space, so overall it's ${c} times.` : `Both kinds are ${c} times as dense. So there are ${c} × ${c} = ${c * c} times as many meetings.` },
          wrong: all
            ? [
              { value: c * c, why: `That's true for each cubic centimeter. But now there's only 1/${c} as much space.`, mistake: "stopped-early", work: [`${c} × ${c} = ${c * c}`] },
              { value: 1, why: "There are just as many molecules as before, but they're closer together, so they meet more often.", mistake: "one-of-two", work: ["The same molecules, the same temperature"] },
              { value: 1 / c, why: "In less space the molecules find each other sooner, not later.", mistake: "upside-down", work: [`1/${c} of the space`] },
            ]
            : [
              { value: c, why: `You counted only one kind. X is ${c} times as dense, but so is Y, and they have to meet.`, mistake: "one-of-two", work: [`${c} times as dense, ${c} times as fast`] },
              { value: 2 * c, why: "You added the two kinds. To count meetings, you multiply their numbers.", mistake: "steps-added", work: [`${c} + ${c} = ${2 * c}`] },
              { value: 1, why: "It's true that the hill is the same. But the partners meet more often.", mistake: "one-of-two", work: ["The same temperature, the same speed"] },
            ],
          typed: { unit: "times", hint: "How often one X meets a Y depends on how dense the Y are. And how many X are there to begin with?" },
          solution: [
            "The rate in each cubic centimeter is R = a n₁ n₂ e^(−H/(k T)). The temperature stays the same, so the exponential does too.",
            `Both n₁ and n₂ become ${c} times as large, so R becomes ${c} × ${c} = ${c * c} times as large.`,
            all ? `But the mixture now fills only 1/${c} of the space, so in all it's ${c * c} / ${c} = ${c} times.` : "That's what the question asks for, the rate in each cubic centimeter.",
          ],
          sense: "Engines squeeze their mixture before they light it, and this is one of the reasons.",
          // Count the meetings of single molecules: each one meets the partners in the little space it sweeps out.
          proof: () => { let pairs = 0; const N = 1200, sweep = 1e-4; for (let i = 0; i < N; i++) pairs += (N * c) * sweep; const before = N * N * sweep; return all ? pairs / before : (pairs / before) * c; },
        };
      }
      if (kind === 1) {
        const a = r.pick([2, 3, 4, 5]), b = r.pick([0.5, 2, 3, 4, 0.25]), value = a * b, less = b < 1;
        if (Math.abs(value - 1) < 0.05 || a + b === a * b) return null;
        return {
          question: `X and Y react, and how often they meet sets the pace. Now there are ${times(a)} as many X in each cubic meter, and ${less ? `only ${b === 0.5 ? "half" : "a quarter"} as many Y` : `${times(b)} as many Y`}. The temperature is the same. How many times as fast does the reaction go?`,
          right: { value, why: `The rate goes as n₁ n₂: ${a} × ${b} = ${num(value)}.` },
          wrong: [
            { value: a, why: `That's the effect of the X. But the number of Y has changed too.`, mistake: "one-of-two", work: [`${capital(times(a))} as many X`] },
            { value: a + b, why: "You added the two changes. But each X now meets a different number of Y, so they multiply.", mistake: "steps-added", work: [`${a} + ${b} = ${num(a + b)}`] },
            { value: a / b, why: less ? "Fewer Y make it slower. You divided by the small number, and that makes it faster." : "More Y make it faster. You divided where you should have multiplied.", mistake: "upside-down", work: [`${a} / ${b} = ${num(a / b)}`] },
            { value: 1, why: "It's true that the hill hasn't changed. But the number of meetings has.", mistake: "one-of-two", work: ["The same temperature, the same speed"] },
          ],
          typed: { unit: "times", hint: "Each X meets the Y around it. And how many X are there?" },
          solution: ["The rate is R = a n₁ n₂ e^(−H/(k T)). At the same temperature, only n₁ and n₂ can change it.", `Each X now meets ${num(b)} times as many Y in a second.`, `And there are ${times(a)} as many X, so it's ${a} × ${num(b)} = ${num(value)}.`],
          sense: "If one of the two were missing completely, nothing could happen, however much there was of the other. A product shows that and a sum doesn't.",
          proof: () => { let pairs = 0; const X = 60, Y = 80; for (let i = 0; i < X * a; i++) for (let j = 0; j < Y * b; j++) pairs++; return pairs / (X * Y); },
        };
      }
      const [T, W] = r.pick([[300, 0.1], [300, 0.15], [300, 0.2], [300, 0.25], [500, 0.2], [500, 0.3], [600, 0.3], [800, 0.4], [1000, 0.3], [1000, 0.5], [1200, 0.6]] as const), H = r.pick([0.4, 0.5, 0.6, 0.7, 0.8, 0.9]), kT = round(K * T, 3), value = Math.exp(W / kT);
      return {
        question: `The hill from X + Y to XY is ${H} eV high, and ${W} eV is given out. At ${num(T)} K kT is ${num(kT)} eV. Say a pair X and Y in contact and a molecule XY make equally many tries each second. How many times as often does the pair get over as the XY gets back?`,
        right: { value, why: `The climbs are ${H} and ${num(H + W)} eV, so the fractions that succeed differ by a factor of e^(${W} / ${num(kT)}) = ${num(value)}. The ${H} eV cancels.` },
        wrong: [
          { value: W / kT, why: `${num(W / kT)} is the exponent. The factor is e to this power.`, mistake: "factor-for-exponent", work: [`${W} / ${num(kT)} = ${num(W / kT)}`] },
          { value: Math.exp(H / kT), why: `You used the hill itself. It's part of both climbs, so it cancels. Only the ${W} eV between the two ends is left.`, mistake: "wrong-hill", work: [`e^(${H} / ${num(kT)}) = ${num(Math.exp(H / kT))}`] },
          { value: (H + W) / H, why: "You compared the two climbs as plain numbers. How often they succeed is an exponential.", mistake: "average-decides", work: [`${num(H + W)} / ${H} = ${num((H + W) / H)}`] },
        ],
        typed: { unit: "times", hint: "Write down both climbs. A fraction e^(−climb/(k T)) of the tries succeeds. Divide one by the other." },
        solution: [`There, the climb is ${H} eV, and the fraction that succeeds is e^(−${H}/${num(kT)}).`, `Back, the climb is ${H} + ${W} = ${num(H + W)} eV, and the fraction is e^(−${num(H + W)}/${num(kT)}).`, `Divide the two. The ${H} cancels, which leaves e^(${W}/${num(kT)}) = e^${num(W / kT)} = ${num(value)}.`],
        sense: "The height of the pass doesn't matter for this ratio. That's why a helper that lowers the pass can't shift the balance.",
        proof: () => climbed(H, kT) / climbed(H + W, kT),
      };
    }
    if (r.chance(0.5)) {
      const H = r.pick([0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1]), W = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1]), f = r.pick([1.5, 2, 3, 4, 5]), B = H + W, value = f ** (B / H);
      if (value > 60) return null;
      return {
        question: `The hill from X + Y to XY is ${num(H)} eV high, and ${num(W)} eV is given out. You warm everything a little, and the way there gets ${times(f)} as fast. How many times as fast does the way back get? Ignore the slow changes in a and a′.`,
        right: { value, why: `The way back climbs ${num(B)} eV, which is ${num(B / H)} times as high. So its exponent changes ${num(B / H)} times as much, and ${f}^${num(B / H)} = ${num(value)}.` },
        wrong: [
          { value: f, why: "Both get faster, but not equally. The same warming helps the higher climb more. It's a catalyst that gives equal factors.", mistake: "one-of-two", work: ["The same warming, the same factor"] },
          { value: f * (B / H), why: `You multiplied the factor by ${num(B / H)}. But it's the exponent that changes ${num(B / H)} times as much, so raise the factor to that power.`, mistake: "factor-for-exponent", work: [`${f} × ${num(B / H)} = ${num(f * (B / H))}`] },
          { value: f ** (H / B), why: "You gave the higher climb the smaller gain. But the rarer the lucky ones are, the more a little heat helps.", mistake: "upside-down", work: [`${f}^${num(H / B)} = ${num(f ** (H / B))}`] },
          { value: f ** (W / H), why: `You used the ${num(W)} eV as the climb. But the way back has to get over the top as well, so it's ${num(H)} + ${num(W)} eV.`, mistake: "wrong-hill", work: [`${f}^(${num(W)}/${num(H)}) = ${num(f ** (W / H))}`] },
        ],
        typed: { unit: "times", hint: `The factor ${f} is e to some power. That power is proportional to the height of the climb.` },
        solution: [
          `The way there climbs ${num(H)} eV, and the way back climbs ${num(H)} + ${num(W)} = ${num(B)} eV.`,
          "Warming changes the exponent −climb/(k T), and the change is proportional to the climb.",
          `For the way there the exponent changes by ln ${f} = ${num(Math.log(f))}. For the way back it's ${num(B)} / ${num(H)} = ${num(B / H, 4)} times that, or ${num(Math.log(f) * (B / H))}.`,
          `e^${num(Math.log(f) * (B / H))} = ${num(value)}.`,
        ],
        sense: "So whenever joining gives out energy, heat shifts the balance toward coming apart.",
        proof: () => { const T = 300, T2 = solve((q) => warmed(H, T, q, 300) - f, T + 0.1, 600); return warmed(B, T, T2, 1500); },
      };
    }
    const T1c = r.pick([20, 25, 30, 40, 60, 80]), HA = r.pick([0.4, 0.5, 0.6, 0.7]), dH = r.pick([0.2, 0.3, 0.4, 0.5]), HB = round(HA + dH, 3), lead = r.pick([5, 10, 20, 50, 100, 200]), T1 = T1c + 273, T = 1 / (1 / T1 - (K * Math.log(lead)) / dH), c = T - 273;
    if (c > 300 || c - T1c < 25) return null;
    const [A, B] = r.pick([["the reaction you want", "a second one that spoils the product"], ["a glue setting", "the glue turning brown"], ["a resin hardening", "the resin slowly burning"], ["a dye forming", "the dye breaking down"]] as const);
    return {
      question: `In a pot two things happen at once: ${A}, with a hill of ${num(HA)} eV, and ${B}, with a hill of ${num(HB)} eV. At ${T1c} °C the first goes ${lead} times as fast as the second. At what temperature, in °C, would they both go equally fast? (k = 8.617 × 10⁻⁵ eV per kelvin)`,
      right: { value: c, why: `The lead of ${lead} shrinks as the pot warms up, by a factor e^(${num(dH)}/k × (1/T₁ − 1/T)). It's gone at ${num(T, 4)} K, or ${num(c)} °C.` },
      wrong: [
        { value: T, why: "That's the temperature in kelvin. The question asks for Celsius, so subtract 273.", mistake: "celsius", work: [`T = ${num(T, 4)}`] },
        { value: 1 / (1 / T1 - (K * Math.log(lead)) / HB) - 273, why: `You warmed only the second one, but the first gets faster as well. What counts is the difference between the hills, ${num(dH)} eV.`, mistake: "one-of-two", work: [`${num(HB)}/k × (1/${T1} − 1/T) = ln ${lead}`, `T = ${num(1 / (1 / T1 - (K * Math.log(lead)) / HB) - 273)} °C`] },
        { value: (T1 * HB) / HA - 273, why: `You warmed the second one until its exponent was as small as the first one's at ${T1c} °C. But the first gets warmer too, so its exponent also drops.`, mistake: "one-of-two", work: [`${T1} × ${num(HB)} / ${num(HA)} = ${num((T1 * HB) / HA)} K`, `${num((T1 * HB) / HA)} − 273 = ${num((T1 * HB) / HA - 273)} °C`] },
        { value: T1c + (10 * lead) / 2, why: "You allowed ten degrees for each doubling and then found the number of doublings by dividing. But factors multiply step by step.", mistake: "steps-added", work: [`${lead} / 2 = ${lead / 2} steps of ten degrees`, `${T1c} + ${num((10 * lead) / 2)} = ${num(T1c + (10 * lead) / 2)} °C`] },
      ].filter((w) => w.value > 0),
      typed: { unit: "°C", hint: "Write down the ratio of the two rates. Only the difference between the two hills is left in its exponent." },
      solution: [
        "Heat helps more with the higher hill, so the second one catches up.",
        `The ratio of the two changes by e^(${num(dH)}/k × (1/T₁ − 1/T)), because the hills differ by ${num(HB)} − ${num(HA)} = ${num(dH)} eV.`,
        `This must make up for ${lead}, so the exponent is ln ${lead} = ${num(Math.log(lead))}.`,
        `1/T = 1/${T1} − ${num(Math.log(lead))} × 8.617 × 10⁻⁵ / ${num(dH)} = ${num(1 / T, 4)}, so T = ${num(T, 4)} K, or ${num(c)} °C.`,
      ],
      sense: "Above this temperature the second one is faster. That's why cooks and chemists choose their temperature with care, and often go low and slow.",
      proof: () => solve((q) => warmed(HB, T1, q, 400) / warmed(HA, T1, q, 400) - lead, T1 + 1, T1 + 600) - 273,
    };
  },
};

const HELPERS = ["an enzyme", "a platinum surface", "a finely ground metal", "a clay with tiny pores"] as const;
/**
 * X + Y and XY trade molecules in small steps until time t, beginning with everything apart. `there` and `back` are the shares that change over
 * in a unit of time. Returns the share that is joined.
 */
const traded = (there: number, back: number, t: number): number => {
  let joined = 0;
  const steps = 20000, dt = t / steps;
  for (let i = 0; i < steps; i++) { const flow = there * (1 - joined) - back * joined, next = joined + flow * dt; joined += (dt / 2) * (flow + there * (1 - next) - back * next); }
  return joined;
};

const catalyst: Idea = {
  id: "catalyst", name: "A lower pass, the same balance",
  spot: "Something helps a reaction along and comes out unchanged, like an enzyme, a metal surface or some other catalyst. How much faster does the reaction go, and what stays as it was?",
  teach: [
    "Two valleys are joined by a road over a high pass, and a few people cross in each direction. Then somebody digs a tunnel, and now many cross every day, both ways. But the valleys are as high up as before, and people like them just as much, so in the end as many live in each one as before. Only the moving goes faster. A catalyst is the tunnel.",
    "How much faster? The fraction that gets over is e^(−H/(k T)). Take c off the hill and that fraction grows by a factor e^(c/(k T)). At room temperature kT is 0.026 eV, and every 0.06 eV off the hill gives you a factor of ten. Half an eV off gives more than eight such factors, some 250 million times.",
    "Now look at it from the other side. The climb back is H + W, and the same c is taken off it. So the way back speeds up by exactly the same factor, and the balance stays where it was.",
    "It has to be that way. If putting in a piece of metal shifted the balance, you could keep taking it out and putting it back in and get work out of it forever.",
  ],
  see: {
    demo: { plot: "reactionhill" },
    guess: "Set the last slider, how much the helper lowers the hill, to 0.12 eV and then to 0.24 eV. If the first makes the reaction about 100 times as fast, what will twice as much do?",
    saw: "0.12 eV gives 104 times, and 0.24 eV gives about 10,800 times, not 208. If you take twice as much off the hill, you get the factor twice over, 104 × 104. Watch the two ends as you do it. They don't move, so the balance doesn't either.",
  },
  plan: [
    "How much is taken off the hill? Call it c.",
    "The factor is e^(c/(k T)). Near room temperature, that's ten times for each 0.06 eV.",
    "Give this factor to both directions.",
    "The balance n₁ n₂/n₃ depends only on W and T, so leave it as it is.",
  ],
  say: {
    ask: "If a catalyst makes a reaction a million times faster, do you get more of the product in the end?",
    points: ["It lowers the hill on the way there and on the way back", "Both directions get faster by the same factor", "So the balance stays where it was", "You just reach it sooner"],
    model: "No, you just get it sooner. The reaction doesn't run in only one direction. The more product there is, the more of it goes back, until the two rates are equal. The catalyst lowers the same hill for both directions, so both get a million times faster, and they're equal at the same place as before. What would have taken two years is there after a minute.",
  },
  step: "Where it stops, and what a catalyst can do",
  before: { lesson: "statistical-mechanics", what: "Boltzmann's law, with energy against kT in the exponent" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const helper = r.pick(HELPERS), Helper = capital(helper);
      const n = r.int(2, 5), c = round(0.06 * n, 3), f = 10 ** n, kind = r.int(0, 2);
      if (kind === 0) return {
        question: `At room temperature, every 0.06 eV off the hill makes a reaction ten times as fast. ${Helper} lowers the hill by ${num(c)} eV. How many times as fast does the reaction go with it?`,
        right: { value: f, why: `${num(c)} eV is ${n} steps of 0.06 eV, and each one brings a factor of ten: 10${raised(n)} = ${num(f)}.` },
        wrong: [
          { value: 10 * n, why: "You added the steps. But each one multiplies the speed by ten again.", mistake: "steps-added", work: [`${num(c)} / 0.06 = ${n}`, `${n} × 10 = ${10 * n}`] },
          { value: n, why: `${n} is the number of 0.06 eV steps. Each one stands for a factor of ten.`, mistake: "stopped-early", work: [`${num(c)} / 0.06 = ${n}`] },
          { value: 1 / f, why: "A lower hill is easier to get over, so the reaction gets faster, not slower.", mistake: "upside-down", work: [`1 / 10${raised(n)}`] },
        ],
        typed: { unit: "times", hint: "How many steps of 0.06 eV have been taken off? What does each one do?" },
        solution: [`Count the steps: ${num(c)} / 0.06 = ${n}.`, `Each one makes it ten times as fast as it was: ${Array(n).fill(10).join(" × ")} = ${num(f)}.`],
        sense: `What took ${n < 4 ? "a day now takes a quarter of an hour or less" : "a year now takes less than an hour"}.`,
        proof: () => 1 / climbed(n * Math.LN10, 1),
      };
      if (kind === 1) return {
        question: `At room temperature, every 0.06 eV off the hill makes a reaction ten times as fast. You need it ${num(f)} times as fast. By how much must ${helper} lower the hill, in eV?`,
        right: { value: c, why: `${num(f)} is ${inWords[n]} factors of ten multiplied together. Each ten costs 0.06 eV, and ${n} × 0.06 = ${num(c)} eV.` },
        wrong: [
          { value: 0.006 * f, why: `You took 0.06 eV for each ten in ${num(f)}, as if they added up. But the tens multiply, and there are only ${n} of them.`, mistake: "steps-added", work: [`${num(f)} / 10 = ${num(f / 10)}`, `${num(f / 10)} × 0.06 = ${num(0.006 * f)} eV`] },
          { value: 0.06, why: "That's only enough for a factor of ten.", mistake: "stopped-early", work: ["0.06 eV off the hill"] },
          { value: n, why: `${n} is how many factors of ten there are. Each one costs 0.06 eV.`, mistake: "stopped-early", work: [`10${raised(n)} = ${num(f)}`] },
        ],
        typed: { unit: "eV", hint: `Write ${num(f)} as a power of ten.` },
        solution: [`${num(f)} = 10${raised(n)}, so it takes ${n} factors of ten.`, `Each one needs 0.06 eV off the hill: ${n} × 0.06 = ${num(c)} eV.`],
        sense: "That's a small part of a typical hill of about one eV. Enzymes manage it easily.",
        proof: () => solve((e) => 1 / climbed(e / 0.06, 1 / Math.LN10, 800) - f, 0.01, 1),
      };
      const p = r.pick([10, 20, 25, 30, 40, 60, 70, 75, 80, 90]), times10 = r.pick([10, 100, 1000]);
      return {
        question: `In equilibrium ${p} percent of the molecules are joined as XY, and the rest are apart. Then ${helper} is added, which makes joining ${num(times10)} times as fast. What percentage are joined once everything has settled?`,
        right: { text: `Still ${p} percent`, value: p, why: `Coming apart gets ${num(times10)} times as fast too, because the same hill has been lowered from both sides.` },
        wrong: [
          { text: "Very nearly 100 percent", value: 100, why: "That would be true if only joining got faster. But the way back uses the same lower pass.", mistake: "one-of-two", work: [`Joining ${num(times10)} times as fast, so everything gets joined`] },
          { text: `${num(100 - p)} percent`, value: 100 - p, why: "That would turn the balance around, and nothing here does that. Both directions speed up by the same factor.", mistake: "upside-down", work: [`100 − ${p} = ${100 - p}`] },
          ...(p <= 25 || p >= 75 ? [{ text: "50 percent", value: 50, why: "Equal flows don't mean equal amounts. The flows were equal before too, with a different percentage joined.", mistake: "one-of-two" }] : []),
        ],
        solution: ["In equilibrium the flow there equals the flow back.", `The helper lowers the pass for both, so both flows become ${num(times10)} times as large.`, `They're still equal, so nothing changes: ${p} percent.`],
        sense: "The balance depends on how high the two ends are, and the helper doesn't touch them.",
        proof: () => 100 * traded((times10 * p) / 100, times10 * (1 - p / 100), 30 / times10),
      };
    }
    if (level === 2) {
      const T = r.pick([280, 290, 300, 310, 350, 400, 500, 600, 700]), c = r.pick([0.08, 0.1, 0.12, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4]), kT = round(K * T, 3), f = Math.exp(c / kT), kind = r.int(0, 2), H = r.pick([0.6, 0.7, 0.8, 0.9, 1]), Helper = capital(r.pick(T > 320 ? HELPERS.slice(1) : HELPERS));
      if (c / kT < 2 || c / kT > 13) return null;
      if (kind === 0) {
        const back = r.chance(0.6), W = r.pick([0.2, 0.3, 0.4, 0.5]);
        return {
          question: `There's a hill of ${num(H)} eV between X + Y and XY, and ${W} eV is given out. At ${T} K kT is ${num(kT)} eV. ${Helper} lowers the hill by ${c} eV. How many times as fast ${back ? "does XY come apart now" : "do X and Y join now"}?`,
          right: { value: f, why: `The climb ${back ? "back" : "there"} is ${c} eV lower, whatever it was before. That gives a factor of e^(${c} / ${num(kT)}) = ${num(f)}.` },
          wrong: [
            { value: c / kT, why: `${num(c / kT, 4)} is the exponent. The factor is e to this power.`, mistake: "factor-for-exponent", work: [`${c} / ${num(kT)} = ${num(c / kT, 4)}`] },
            ...(back ? [{ value: 1, why: "The way back goes over the same pass, and that's been lowered. So it gets faster too.", mistake: "one-of-two", work: ["The helper is there for joining, so the way back stays as it was"] }] : []),
            { value: (back ? H + W : H) / ((back ? H + W : H) - c), why: "You compared the old climb with the new one as plain numbers. How often it succeeds is an exponential.", mistake: "average-decides", work: [`${num(back ? H + W : H)} / ${num((back ? H + W : H) - c)} = ${num((back ? H + W : H) / ((back ? H + W : H) - c))}`] },
            { value: 1 / f, why: "A lower climb succeeds more often, so the factor is above 1.", mistake: "upside-down", work: [`e^(−${c} / ${num(kT)}) = ${num(1 / f)}`] },
          ],
          typed: { unit: "times", hint: "Compare e^(−climb/(k T)) before and after. What's left when you divide?" },
          solution: [`Before, the climb ${back ? "back" : "there"} was ${back ? `${num(H)} + ${W} = ${num(H + W)}` : num(H)} eV. Now it's ${c} eV less.`, `When you divide the two fractions, the height itself cancels, and e^(${c}/(k T)) is left.`, `${c} / ${num(kT)} = ${num(c / kT, 4)}, and e^${num(c / kT, 4)} = ${num(f)}.`],
          sense: `The way ${back ? "there" : "back"} gets faster by exactly the same factor.`,
          proof: () => { const E = back ? H + W : H; return climbed(E - c, kT) / climbed(E, kT); },
        };
      }
      if (kind === 1) {
        const [amount, unit, seconds] = r.pick([[1, "day", 86400], [2, "days", 86400], [5, "days", 86400], [10, "days", 86400], [30, "days", 86400], [3, "hours", 3600], [12, "hours", 3600], [2, "years", 31557600], [50, "years", 31557600]] as const), total = amount * seconds, after = total / f;
        if (after < 0.5 || after > 5000) return null;
        return {
          question: `Without help, a reaction needs ${amount} ${unit} to get halfway to equilibrium at ${T} K, where kT is ${num(kT)} eV. ${Helper} lowers the hill by ${c} eV. How many seconds does it need now?`,
          right: { value: after, why: `It goes e^(${c} / ${num(kT)}) = ${num(f)} times as fast. Divide ${num(total)} seconds by that and you get ${num(after)} seconds.` },
          wrong: [
            { value: total / (c / kT), why: `${num(c / kT, 4)} is the exponent, not the factor. Take e to this power first.`, mistake: "factor-for-exponent", work: [`${num(total)} / ${num(c / kT, 4)} = ${num(total / (c / kT))} s`] },
            { value: f, why: `${num(f)} is how many times as fast it goes. The question asks for the time.`, mistake: "stopped-early", work: [`e^${num(c / kT, 4)} = ${num(f)}`] },
            { value: total * f, why: "Faster means less time, so divide by the factor.", mistake: "upside-down", work: [`${num(total)} × ${num(f)} = ${num(total * f)} s`] },
            { value: amount / f, why: `That's the time in ${unit === "day" ? "days" : unit}. The question asks for seconds.`, mistake: "stopped-early", work: [`${amount} / ${num(f)} = ${num(amount / f)}`] },
          ],
          typed: { unit: "s", hint: "First the factor e^(c/(k T)). Then turn the time into seconds and divide." },
          solution: [`${c} / ${num(kT)} = ${num(c / kT, 4)}, and e^${num(c / kT, 4)} = ${num(f)}. That's how many times as fast it goes.`, `${amount} ${unit} ${amount === 1 ? "is" : "are"} ${num(total)} seconds.`, `${num(total)} / ${num(f)} = ${num(after)} seconds.`],
          sense: "It ends up in the same place as without the helper. It just gets there sooner.",
          proof: () => (total * climbed(H + c, kT)) / climbed(H, kT),
        };
      }
      const seen = round(f, 2), exact = kT * Math.log(seen);
      return {
        question: `${Helper} makes a reaction ${num(seen)} times as fast at ${T} K, where kT is ${num(kT)} eV. By how much does it lower the hill, in eV?`,
        right: { value: exact, why: `e^(c/(k T)) = ${num(seen)}, so c = ${num(kT)} × ln ${num(seen)} = ${num(exact)} eV.` },
        wrong: [
          { value: kT * Math.log10(seen), why: "You counted in powers of ten, but the law uses powers of e, and one power of ten is 2.3 of those. So take ln.", mistake: "stopped-early", work: [`log ${num(seen)} = ${num(Math.log10(seen))}`, `${num(kT)} × ${num(Math.log10(seen))} = ${num(kT * Math.log10(seen))} eV`] },
          { value: kT * seen, why: "You put the factor itself where its exponent belongs. Take ln of it first.", mistake: "factor-for-exponent", work: [`${num(kT)} × ${num(seen)} = ${num(kT * seen)} eV`] },
          { value: Math.log(seen), why: `That's how many kT the hill was lowered by. One kT is ${num(kT)} eV.`, mistake: "stopped-early", work: [`ln ${num(seen)} = ${num(Math.log(seen))}`] },
        ],
        typed: { unit: "eV", hint: "The factor is e^(c/(k T)). Use ln to undo it." },
        solution: ["Taking c off the hill multiplies the speed by e^(c/(k T)).", `So c/(k T) = ln ${num(seen)} = ${num(Math.log(seen))}.`, `c = ${num(Math.log(seen))} × ${num(kT)} = ${num(exact)} eV.`],
        sense: "You don't need to know how high the hill was. The factor only tells you how much was taken off.",
        proof: () => solve((q) => climbed(1, kT) / climbed(1 + q, kT) - seen, 0, 1.5),
      };
    }
    if (r.chance(0.5)) {
      const tc = r.pick([5, 10, 15, 20, 25, 30, 37]), T1 = tc + 273, H = r.pick([0.7, 0.75, 0.8, 0.9, 1, 1.1, 1.2]), c = r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4]), T2 = (T1 * H) / (H - c), t2 = T2 - 273, body = tc === 37 ? "In your body, at 37 °C," : `At ${tc} °C`;
      return {
        question: `${body} an enzyme lowers a hill of ${num(H)} eV by ${c} eV. How hot, in °C, would you have to make the reaction for it to go just as fast without the enzyme? Count only the exponential.`,
        right: { value: t2, why: `H/T must be the same: ${num(H)} / T = ${num(H - c)} / ${T1}. That gives T = ${num(T2, 4)} K, or ${num(t2)} °C.` },
        wrong: [
          { value: T2, why: "That's the temperature in kelvin. The question asks for Celsius, so subtract 273.", mistake: "celsius", work: [`${T1} × ${num(H)} / ${num(H - c)} = ${num(T2, 4)}`] },
          { value: (tc * H) / (H - c), why: `You put ${tc} °C into the ratio. That works only for temperatures counted from absolute zero, so use ${T1} K.`, mistake: "celsius", work: [`${tc} × ${num(H)} / ${num(H - c)} = ${num((tc * H) / (H - c))}`] },
          { value: (T1 * H) / c - 273, why: `You used the ${c} eV that was taken off. What's left with the enzyme is ${num(H)} − ${c} = ${num(H - c)} eV.`, mistake: "wrong-hill", work: [`${T1} × ${num(H)} / ${c} − 273 = ${num((T1 * H) / c - 273)} °C`] },
        ],
        typed: { unit: "°C", hint: "The speed goes as e^(−climb/(k T)). When is climb/T the same in both cases? Use kelvin." },
        solution: [`With the enzyme the climb is ${num(H)} − ${c} = ${num(H - c)} eV, at ${T1} K.`, `Without it the climb is ${num(H)} eV. The speed is the same if climb/T is the same.`, `So T = ${T1} × ${num(H)} / ${num(H - c)} = ${num(T2, 4)} K.`, `Subtract 273: ${num(t2)} °C.`],
        sense: t2 > 60 ? `None of your cells could survive that. The enzyme does it at ${tc} °C.` : `So the enzyme is worth ${num(t2 - tc, 2)} degrees of warming.`,
        proof: () => solve((q) => warmed(H, T1, q, 500) - climbed(H - c, K * T1) / climbed(H, K * T1), T1 + 1, T1 + 900) - 273,
      };
    }
    const helper = r.pick(HELPERS), p = r.pick([20, 30, 40, 50, 60, 70, 80, 90]), days = r.pick([4, 5, 8, 10, 20, 30, 40]), n = r.pick([2, 3, 4]), after = r.pick([1, 2]), f = 10 ** n, plain = p * (1 - 2 ** (-after / days)), tell = `${num(round(plain, 3))} percent`;
    if ((f * after) / days < 9) return null;
    return {
      question: `X and Y are mixed. In equilibrium ${p} percent of them would be joined, and it takes ${days} days to get halfway there. Now ${helper} is put in, and joining goes ${num(f)} times as fast. What percentage are joined after ${after === 1 ? "one day" : "two days"}?`,
      right: { text: `${p} percent`, value: `${p} percent`, why: `Getting halfway now takes ${num((days * 24 * 60) / f)} minutes, so after ${after === 1 ? "a day" : "two days"} it reached equilibrium long ago. And that's still at ${p} percent.` },
      wrong: [
        { text: "Practically all, 100 percent", value: "100 percent", why: `It gets there ${num(f)} times as fast, but it doesn't go any further. Coming apart has become faster too.`, mistake: "one-of-two", work: [`Joining goes ${num(f)} times as fast, so everything is joined`] },
        { text: `About ${tell}`, value: tell, why: `That's how many there would be without the helper. With it everything goes ${num(f)} times as fast.`, mistake: "stopped-early", work: [`${p} × (1 − 2^(−${after}/${days})) = ${num(round(plain, 3))}`] },
        { text: `${num(p / 2)} percent`, value: `${num(p / 2)} percent`, why: "That's halfway, and it got there long before.", mistake: "stopped-early", work: [`${p} / 2 = ${num(p / 2)}`] },
      ],
      solution: [`Where the balance lies depends on the two ends of the hill, and the helper doesn't touch them. It stays at ${p} percent.`, `How soon it gets there depends on the pass. Halfway takes ${days} days / ${num(f)}, which is ${num((days * 24 * 60) / f)} minutes.`, `${after === 1 ? "A day is" : "Two days are"} many times longer than that, so ${p} percent are joined.`],
      sense: "Speed and balance are two different questions. The pass answers the first, and the two valleys answer the second.",
      proof: () => { const all = Math.LN2 / days, there = (all * p) / 100; return `${num(Math.round(100 * traded(there * f, (all - there) * f, Math.min(after, (40 * days) / f))))} percent`; },
    };
  },
};

/** Kinds of light with the energy of one lump, in eV. */
const LIGHTS = [["red light", 1.9], ["green light", 2.4], ["infrared light", 0.12], ["infrared light", 0.3], ["infrared light", 0.05], ["far infrared light", 0.02]] as const;
/** Sends a beam through many thin slices. In each one the atoms above add light and those below take it away. */
const beam = (up: number, down: number, reach: number): number => { let I = 1; const n = 20000; for (let i = 0; i < n; i++) { const mid = I * (1 + ((up - down) * reach) / n / 2); I += (mid * (up - down) * reach) / n; } return I; };
/** The brightness at which the traffic up and down is equal, with A = B = 1, for a given number above for each one below. `push` is 1 if light also pushes down. */
const balancedLight = (above: number, push: number): number => solve((I) => I - above * (1 + push * I), 0, 1e7);

const lightAndAtoms: Idea = {
  id: "light-and-atoms", name: "Up and down with light",
  spot: "Light meets atoms with two energy levels. You're asked how many go up and down, what heat can do, or when a beam grows.",
  teach: [
    "Think of a narrow staircase with a doorman who pushes everyone he meets. If you're at the bottom you go up, and if you're at the top you come down, no matter where you came from. So with 700 people below and 300 above, he sends more up than down. Light is this doorman. Each push up takes one photon out of the beam. Each push down adds one, going the same way and exactly in step.",
    "So the beam grows if more atoms are up than down, and fades if more are down. If there are equally many, nothing changes and the material is clear.",
    "Now and then atoms also fall by themselves, without any light, and that's where the light in an oven starts. Einstein saw that the push down has to exist, and that it has to be as strong as the push up. Without it, the light in an oven couldn't keep getting brighter as you heat it.",
    "Heat alone always leaves fewer atoms up than down: e^(−ħ ω/(k T)) for each one that's down, which is never more than 1. So a laser needs a pump, something that lifts atoms by a detour and lets them pile up in the upper level.",
  ],
  see: {
    demo: { plot: "lasergain" },
    guess: "Set the fraction of atoms in the upper level to 25%, then to 75%. If the beam drops to about a third in the first case, what will it do in the second?",
    saw: "At 25% it fades to 0.37 of what went in. At 75% it grows to 2.72 times, which is just one divided by 0.37. At 50% it stays the same all the way through. What decides is the difference between up and down, not the number that are up.",
  },
  plan: [
    "How many atoms are up, and how many are down?",
    "Light moves both kinds with the same chance. So take the difference, up minus down.",
    "If it's positive, the beam grows. If it's negative, the beam fades.",
    "With heat alone there are e^(−ħ ω/(k T)) up for each one down, which is always less than one.",
    "An atom can fall by itself without any light. That's what starts a laser and keeps an oven glowing.",
  ],
  say: {
    ask: "Why can't you make a laser by just heating a gas until most of its atoms are lifted?",
    points: ["Heat lifts atoms, but it also brings them down", "Boltzmann's law always leaves fewer atoms up than down", "Even endless heat only gives you equally many", "So you need a pump, like a flash and a third level"],
    model: "Because heat never gets most of them up. The more atoms are up, the more fall back or get pushed down. By Boltzmann's law there are always fewer in the high level than in the low one, and even endless heat would only make them equal. Then the light is absorbed as often as it's given out. To get more up than down, you have to lift them through a third level, with a flash or a current, so that they pile up.",
  },
  step: "Light that makes more light",
  before: { lesson: "brownian-motion", what: "photons of energy ħ ω, and Planck's law for the light of a hot body" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const kind = r.int(0, 2), unit = r.pick([1000, 2000, 5000, 10000]);
      if (kind === 0) {
        const up = (r.pick([1, 2, 3, 4, 6, 7, 8, 9]) * unit) / 10, down = unit - up, rate = r.pick([1, 2, 5]), a = (up * rate) / 100, b = (down * rate) / 100, net = a - b, grows = net > 0;
        return {
          question: `Out of ${num(unit)} atoms, ${num(up)} are in the upper level and ${num(down)} in the lower one. A flash of light that fits the step comes through and moves each atom to the other level with a chance of ${rate} percent. How many photons does the light ${grows ? "gain" : "lose"} on average?`,
          right: { value: Math.abs(net), why: `The light pushes down ${num(a)} of the upper atoms and lifts ${num(b)} of the lower ones. Each push down adds a photon and each lift takes one, so the difference is ${num(Math.abs(net))}.` },
          wrong: [
            { value: grows ? a : b, why: `That counts only the ones that ${grows ? "come down" : "go up"}. The light also ${grows ? "lifts atoms, and that costs it photons" : "pushes atoms down, and that gives it photons back"}.`, mistake: "one-of-two", work: [`${rate} percent of ${num(grows ? up : down)} = ${num(grows ? a : b)}`] },
            { value: a + b, why: "That's the number of all the jumps. But jumps up take light away and jumps down add some, so they work against each other.", mistake: "stopped-early", work: [`${num(a)} + ${num(b)} = ${num(a + b)}`] },
            { value: Math.abs(up - down), why: `That's how much the two levels differ. But only ${rate} percent of the atoms jump.`, mistake: "stopped-early", work: [`${num(Math.max(up, down))} − ${num(Math.min(up, down))} = ${num(Math.abs(up - down))}`] },
          ],
          typed: { unit: "photons", hint: "Count the photons added and the photons taken, and then compare." },
          solution: [`Of the ${num(up)} atoms in the upper level, ${rate} percent come down. Each adds a photon, which makes ${num(a)}.`, `Of the ${num(down)} atoms in the lower level, ${rate} percent go up. Each takes a photon, which makes ${num(b)}.`, `So altogether ${num(Math.max(a, b))} − ${num(Math.min(a, b))} = ${num(Math.abs(net))} photons are ${grows ? "gained" : "lost"}.`],
          sense: grows ? "More atoms are up than down, so the beam grows. You can't get there with heat alone." : "More atoms are down than up, so the beam fades. That's the usual case.",
          proof: () => { let lumps = 0; for (let i = 0; i < unit; i++) lumps += (i < up ? 1 : -1) * (rate / 100); return Math.abs(lumps); },
        };
      }
      const s = r.pick([10, 20, 30, 40, 45, 50, 55, 60, 70, 80, 90]), hot = r.chance(0.4), [light, E] = r.pick(LIGHTS), stuff = r.pick(["a gas", "a rod of ruby", "a glass tube of gas", "a small crystal", "a dye in a flask"]);
      if (hot) {
        const options = ["It fades", "It grows", "It stays the same"] as const;
        const [glowing, heats] = r.pick([["a gas in a furnace", [1000, 1500, 2000]], ["the gas in a flame", [1500, 2000, 2500]], ["a crystal in a hot oven", [800, 1000, 1200]], ["the gas in an electric arc", [6000, 8000, 10000]], ["a cloud of gas beside a hot star", [8000, 10000, 20000]]] as const), T = r.pick(heats);
        return {
          question: `${capital(glowing)} is kept at ${num(T)} K, the same temperature all the way through. You send in a beam of ${light} that fits a step of its atoms. Ignore the light the atoms give off by themselves. What does the beam do?`,
          right: { text: options[0], value: "fades", why: "At any temperature there are fewer atoms up than down, so more light is absorbed than given out." },
          wrong: [
            { text: options[1], value: "grows", why: "For that, more atoms would have to be up than down. Heat lifts atoms, but it never gets that far.", mistake: "hot-does-anything", work: [`${num(T)} K is very hot, so most atoms are lifted`] },
            { text: options[2], value: "same", why: "That needs equally many atoms up and down, and only endless heat would give you that.", mistake: "hot-does-anything", work: ["At such heat both levels are equally full"] },
          ],
          solution: ["Boltzmann's law gives the number of atoms up for each one down: e^(−ħ ω/(k T)).", "The exponent is negative at every temperature, so this is less than 1.", "With fewer up than down, more light is absorbed than given out, so the beam fades."],
          sense: "It may fade only a tiny bit, if the step is small and the gas is hot. But it never grows.",
          proof: () => { const out = beam(Math.exp(-E / (K * T)), 1, 1); return out < 0.99999 ? "fades" : out > 1.00001 ? "grows" : "same"; },
        };
      }
      const verdict = (x: number) => (x > 50 ? "grows" : x < 50 ? "fades" : "same"), text = { grows: "It grows", fades: "It fades", same: "It stays the same" }, now = verdict(s);
      return {
        question: `In ${stuff}, ${s} percent of the atoms are in the upper level and the others are in the lower one. You send in a weak beam of ${light} that fits this step. What happens to its brightness?`,
        right: { text: text[now], value: now, why: `${s} percent are up and ${100 - s} percent are down. Light moves both kinds with the same chance, so ${now === "same" ? "as much is given out as absorbed" : now === "grows" ? "more is given out than absorbed" : "more is absorbed than given out"}.` },
        wrong: (["grows", "fades", "same"] as const).filter((v) => v !== now).map((v) => ({
          text: text[v], value: v,
          why: v === "grows" ? `There are atoms up, and they do give out light. But ${s === 50 ? "just as many are down and absorb it" : "more are down and absorb it"}.` : v === "fades" ? `The atoms that are down do absorb light. But ${s === 50 ? "just as many are up and give it out" : "more are up and give it out"}.` : `That happens only with 50 percent up. Here the two sides aren't equal.`,
          mistake: "one-of-two", work: [v === "grows" ? `${s} percent can give out light` : v === "fades" ? `${100 - s} percent can absorb light` : "Light goes in and light comes out"],
        })),
        solution: ["Light lifts an atom just as easily as it pushes one down.", `Out of every 100 atoms, ${s} can add a photon and ${100 - s} can absorb one.`, `So overall ${now === "same" ? "nothing changes" : `the light ${now}`}.`],
        sense: now === "same" ? "A material like this is perfectly clear for this light." : now === "grows" ? "This is a laser material that has been pumped. Heat alone can't get it there." : "This is how nearly everything around us behaves.",
        proof: () => { const out = beam(s / 100, 1 - s / 100, 2); return out > 1.0001 ? "grows" : out < 0.9999 ? "fades" : "same"; },
      };
    }
    if (level === 2) {
      if (r.chance(0.5)) {
        const x = r.pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 1, 1.2, 1.5, 2, 2.5, 3]), value = 1 / (Math.exp(x) - 1), where = r.pick(["an oven", "a furnace", "a closed hot box", "the core of a star"]);
        return {
          question: `Atoms and light are in equilibrium in ${where}. For one kind of step ħ ω/(k T) is ${x}. For every atom that falls by itself, how many does the light push down, on average?`,
          right: { value, why: `The number pushed down for each one that falls is B I/A, and equilibrium makes that 1/(e^${x} − 1) = 1/(${num(Math.exp(x), 4)} − 1) = ${num(value)}.` },
          wrong: [
            { value: Math.exp(-x), why: `When you balanced up and down, you only let atoms fall by themselves. The ones that get pushed come down as well.`, mistake: "one-of-two", work: [`${num(Math.exp(x), 4)} p = 1`, `p = ${num(Math.exp(-x))}`] },
            { value: Math.exp(x) - 1, why: "The fraction is upside down. That's how many fall by themselves for each one that's pushed.", mistake: "upside-down", work: [`e^${x} − 1 = ${num(Math.exp(x) - 1)}`] },
            { value: Math.exp(x), why: "That's how many atoms are down for each one that's up. You need it for the balance, but you still have to solve the balance.", mistake: "stopped-early", work: [`e^${x} = ${num(Math.exp(x))}`] },
          ],
          typed: { unit: "atoms", hint: "In equilibrium, lifted = fallen + pushed. Lifted and pushed have the same B I for each atom, and there are e^(ħ ω/(k T)) down for each one up." },
          solution: [
            "Say one atom falls by itself, and in the same time p atoms are pushed down, on average. So 1 + p come down.",
            `Light lifts an atom as easily as it pushes one down. There are e^${x} = ${num(Math.exp(x), 4)} times as many down as up, so ${num(Math.exp(x), 4)} × p go up.`,
            `In equilibrium up equals down: ${num(Math.exp(x), 4)} p = 1 + p.`,
            `So p = 1 / (${num(Math.exp(x), 4)} − 1) = ${num(value)}.`,
          ],
          sense: x < 0.65 ? "When the step is small compared with kT, the pushing wins. That's one reason it was first put to use with microwaves." : x <= 1.2 ? "Here the step is about as large as kT, and both ways down matter. In a hotter oven the pushing would win." : "When the step is large compared with kT, most atoms fall by themselves. For visible light in a room, that's practically all of them.",
          proof: () => balancedLight(Math.exp(-x), 1),
        };
      }
      const [light, E] = r.pick(LIGHTS), T = r.pick([300, 600, 1000, 1500, 2000, 2500, 3000, 4000, 5000, 6000]), x = E / (K * T), value = 1000 * Math.exp(-x);
      if (value < 1 || value > 930) return null;
      return {
        question: `One photon of a certain ${light} has ${E} eV, and it fits a step of some atoms that are kept at ${num(T)} K. For every 1,000 atoms in the lower level, how many are in the upper one? (k = 8.617 × 10⁻⁵ eV per kelvin)`,
        right: { value, why: `kT is ${num(K * T)} eV, so the step is ${num(x)} kT high, and 1,000 × e^(−${num(x)}) = ${num(value)}.` },
        wrong: [
          { value: 1000 / x, why: `You divided by ${num(x)}, as if the number dropped evenly. It drops exponentially.`, mistake: "average-decides", work: [`${E} / ${num(K * T)} = ${num(x)}`, `1,000 / ${num(x)} = ${num(1000 / x)}`] },
          { value: 1000 * Math.exp(x), why: "That puts more atoms up than down, and heat never does that.", mistake: "hot-does-anything", work: [`1,000 × e^${num(x)} = ${num(1000 * Math.exp(x))}`] },
          { value: 1000 - value, why: "That's how many fewer there are up than down. The question asks how many are up.", mistake: "stopped-early", work: [`1,000 − ${num(value)} = ${num(1000 - value)}`] },
        ].filter((w) => w.value < 1e7),
        typed: { unit: "atoms", hint: "How many kT is the step? Then use Boltzmann's factor." },
        solution: [`At ${num(T)} K kT is 8.617 × 10⁻⁵ × ${num(T)} = ${num(K * T)} eV.`, `The step costs ${E} / ${num(K * T)} = ${num(x)} times that.`, `So for every 1,000 atoms down there are 1,000 × e^(−${num(x)}) = ${num(value)} up.`],
        sense: "It's fewer than 1,000, as it has to be when there's only heat. So a gas like this absorbs more of this light than it gives out.",
        proof: () => 1000 * climbed(E, K * T),
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const s1 = r.pick([60, 65, 70, 75, 80, 90]), s2 = r.pick([20, 30, 40, 55, 60, 65, 70, 75, 80, 90]), g = r.pick([1.05, 1.1, 1.2, 1.3, 1.5, 2]), p = (2 * s2 - 100) / (2 * s1 - 100), value = g ** p;
      if (Math.abs(p) === 1 || Math.abs(value - 1) < 0.02) return null;
      return {
        question: `When ${s1} percent of the atoms in a rod are in the upper level, a beam comes out ${times(g)} as bright as it went in. By what factor does the brightness change when ${s2} percent are in the upper level?`,
        right: { value, why: `What counts is up minus down. That goes from ${2 * s1 - 100} to ${num(2 * s2 - 100)} percent, so the exponent becomes ${num(p)} times the old one: ${g}^${p < 0 ? `(${num(p)})` : num(p)} = ${num(value, 4)}.` },
        wrong: [
          { value: g ** (s2 / s1), why: "You compared only the atoms that are up. The ones that are down absorb light, so it's the difference that counts.", mistake: "one-of-two", work: [`${s2} / ${s1} = ${num(s2 / s1)}`, `${g}^${num(s2 / s1)} = ${num(g ** (s2 / s1), 4)}`] },
          { value: g * p, why: `You multiplied the factor by ${num(p)}. But the beam changes by the same factor in every slice, so ${num(p)} belongs in the exponent.`, mistake: "factor-for-exponent", work: [`${g} × ${num(p)} = ${num(g * p)}`] },
          { value: 1 / value, why: s2 > 50 ? "With more atoms up than down the beam grows, so the factor is above 1." : "With more atoms down than up the beam fades, so the factor is below 1.", mistake: "upside-down", work: [`1 / ${num(value, 4)} = ${num(1 / value, 4)}`] },
          { value: (g * s2) / s1, why: "You made the brightness proportional to the number of lifted atoms. Then without any lifted atoms there would be no light at all.", mistake: "average-decides", work: [`${g} × ${s2} / ${s1} = ${num((g * s2) / s1)}`] },
        ].filter((w) => w.value > 0),
        typed: { unit: "times", hint: "The beam goes as e to a power, and that power is proportional to up minus down." },
        solution: [
          "In every thin slice, the fraction the beam gains or loses is proportional to up minus down. So it goes as e^(c × (up − down)).",
          `At first this difference is ${s1} − ${100 - s1} = ${2 * s1 - 100} percent. Then it's ${s2} − ${100 - s2} = ${num(2 * s2 - 100)} percent.`,
          `So the exponent is ${num(2 * s2 - 100)} / ${2 * s1 - 100} = ${num(p)} times the old one.`,
          `The factor is ${g}^${p < 0 ? `(${num(p)})` : num(p)} = ${num(value, 4)}.`,
        ],
        sense: s2 > 50 ? "Above one half the beam always grows, and the more atoms are up, the more it grows." : "Below one half, the same rod absorbs light instead of adding to it.",
        proof: () => { const reach = solve((q) => beam(s1 / 100, 1 - s1 / 100, q) - g, 0, 20); return beam(s2 / 100, 1 - s2 / 100, reach); },
      };
    }
    if (kind === 1) {
      const x = r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5]), value = 1 / (1 - Math.exp(-x));
      return {
        question: `Somebody works out the light in a hot oven but forgets that light can also push atoms down. So the only processes in the balance are lifting and falling by itself. For a step with ħ ω/(k T) = ${x}, how many times as bright as this result is the real oven?`,
        right: { value, why: `Without the push, the balance gives e^(−${x}) = ${num(Math.exp(-x))} times A/B. The true brightness is 1/(e^${x} − 1) = ${num(1 / (Math.exp(x) - 1))} times A/B. The ratio is ${num(value)}.` },
        wrong: [
          { value: 1 / (Math.exp(x) - 1), why: "That's the true brightness in units of A/B. You still have to compare it with the wrong one.", mistake: "stopped-early", work: [`1/(e^${x} − 1) = ${num(1 / (Math.exp(x) - 1))}`] },
          { value: 1 - Math.exp(-x), why: "That would make the real oven darker than the result. But the push down lets more light build up, because every pushed atom adds some.", mistake: "upside-down", work: [`1 − e^(−${x}) = ${num(1 - Math.exp(-x))}`] },
          { value: Math.exp(-x), why: "That's what you get without the push down, in units of A/B. You still have to make the comparison.", mistake: "stopped-early", work: [`e^(−${x}) = ${num(Math.exp(-x))}`] },
          { value: 1, why: "The push down adds light, and the more light there is, the more it adds. In a hot oven that changes the balance.", mistake: "one-of-two", work: ["Leave out one way down, and the balance is the same"] },
        ],
        typed: { unit: "times", hint: "Write up = down twice, once with the push B I and once without it. Solve both for I." },
        solution: [
          `For each atom that's up there are e^${x} = ${num(Math.exp(x), 4)} that are down.`,
          `Without the push: ${num(Math.exp(x), 4)} × B I = A, so I = ${num(Math.exp(-x))} × A/B.`,
          `With it: ${num(Math.exp(x), 4)} × B I = A + B I, so I = A/B / (${num(Math.exp(x), 4)} − 1) = ${num(1 / (Math.exp(x) - 1))} × A/B.`,
          `The real oven is ${num(1 / (Math.exp(x) - 1))} / ${num(Math.exp(-x))} = ${num(value)} times as bright.`,
        ],
        sense: "The hotter the oven, the smaller ħ ω/(k T) is and the worse the wrong result gets. It could never go above A/B, while real ovens just keep getting brighter.",
        proof: () => balancedLight(Math.exp(-x), 1) / balancedLight(Math.exp(-x), 0),
      };
    }
    const g = r.pick([1.05, 1.08, 1.1, 1.15, 1.2, 1.3, 1.5]), R = r.pick([0.9, 0.95, 0.98, 0.99]), goal = r.pick([10, 100, 1000, 10000]), net = g * R, n = Math.log(goal) / Math.log(net);
    if (net < 1.02 || n > 200 || n < 8) return null;
    const whole = Math.ceil(n);
    return {
      question: `In a laser, light goes back and forth between two mirrors. On each pass the rod makes it ${g} times as bright, and each mirror sends back a fraction ${R} of it. After how many passes, each with its mirror, is it at least ${num(goal)} times as bright for the first time?`,
      right: { value: whole, why: `One pass with its mirror gives ${g} × ${R} = ${num(net, 4)}, and ${num(net, 4)}^${whole} is the first power of that above ${num(goal)}.` },
      wrong: [
        { value: Math.ceil(Math.log(goal) / Math.log(g)), why: "You left out what's lost at the mirrors. Each pass brings the gain and the loss together.", mistake: "one-of-two", work: [`ln ${num(goal)} / ln ${g} = ${num(Math.log(goal) / Math.log(g))}`, `So ${Math.ceil(Math.log(goal) / Math.log(g))} passes`] },
        { value: (goal - 1) / (net - 1), why: `You added the same gain of ${num(net - 1)} each time, counted from the start. But each pass builds on what the last one made.`, mistake: "steps-added", work: [`${num(goal - 1)} / ${num(net - 1)} = ${num((goal - 1) / (net - 1))}`] },
        { value: goal / net, why: `You divided by the factor for one pass. You have to multiply it by itself until it gives ${num(goal)}.`, mistake: "steps-added", work: [`${num(goal)} / ${num(net, 4)} = ${num(goal / net)}`] },
      ],
      typed: { unit: "passes", hint: "What does one pass with its mirror do altogether? How many times do you have to multiply by that?" },
      solution: [
        `One pass and one mirror: ${g} × ${R} = ${num(net, 4)}.`,
        `After n passes the light is ${num(net, 4)}^n times as bright.`,
        `This reaches ${num(goal)} when n = ln ${num(goal)} / ln ${num(net, 4)} = ${num(Math.log(goal))} / ${num(Math.log(net))} = ${num(n, 4)}.`,
        `So ${whole - 1} passes aren't enough, and ${whole} are.`,
      ],
      sense: "Each pass takes light only a few billionths of a second, so all this takes less than a millionth of a second. It stops growing when the lifted atoms are used up.",
      proof: () => { let I = 1, passes = 0; while (I < goal && passes < 1000) { I *= g; I *= R; passes++; } return passes; },
    };
  },
};

/** The numbers in a line of work, as they are written: "0.75", "1,200" and "3 × 10⁸". */
const written = (line: string): string[] => line.match(/−?(?:[\d,.]*\d × )?10[⁻⁰¹²³⁴-⁹]+|−?[\d,.]*\d/g) ?? [];
/**
 * Wrong work is of use only if it ends in the very number that was typed. Where the last line stops one step before that, because it was an
 * intermediate number, another unit or only words, this adds the end.
 */
const toTheEnd = (idea: Idea): Idea => ({
  ...idea,
  make: (r, level) => {
    const made = idea.make(r, level);
    if (!made?.typed) return made;
    const { unit } = made.typed;
    const end = (n: number) => (unit === "times" ? `a factor of ${num(n)}` : unit === "%" ? `${num(n)} percent` : `${num(n)} ${n === 1 && /^[a-z]{4,}s$/.test(unit) ? unit.slice(0, -1) : unit}`);
    return { ...made, wrong: made.wrong.map((w) => (w.work && typeof w.value === "number" && !written(w.work.at(-1)!).includes(num(w.value)) ? { ...w, work: [...w.work, `That gives ${end(w.value)}`] } : w)) };
  },
});

export const coach: LessonCoach = {
  lesson: "evaporation-and-reactions", mistakes, ideas: [traffic, luckyFew, hotWire, tornApart, roomAndPrice, hill, catalyst, lightAndAtoms].map(toTheEnd),
  questions: {
    // For water, W/(k T) is 17.00 at 20 °C and 16.44 at 30 °C. How many times more vapor?
    a5p7tp: {
      idea: "lucky-few", level: 1,
      typed: [
        { value: 1.034, why: "You divided the two exponents. But the amounts are e to these powers, so it's the difference that counts.", mistake: "average-decides", work: ["17.00 / 16.44 = 1.03"] },
        { value: 0.56, why: "0.56 is the difference between the exponents. The factor is e to this power.", mistake: "factor-for-exponent", work: ["17.00 − 16.44 = 0.56"] },
        { value: 1.5, why: "You compared 30 with 20. The Celsius scale starts at an arbitrary point, and the vapor isn't proportional to the temperature anyway.", mistake: "celsius", work: ["30 / 20 = 1.5"] },
      ],
      solution: ["The vapor goes as e^(−W/(k T)), so the ratio of the two amounts is e^(−16.44) / e^(−17.00).", "To divide two powers of e, subtract the exponents: 17.00 − 16.44 = 0.56.", "e^0.56 = 1.75, so there's 1.75 times as much vapor over the warmer water."],
      sense: "Warmer has to mean more, and it does. But the absolute temperature has grown by only 3 percent, from 293 to 303 K.",
    },
    // Water stands in a sealed bottle for a month, and its level does not change.
    "13pdpj1": {
      idea: "two-way-traffic", level: 1, options: [{ mistake: "balance-is-rest" }, null, { mistake: "first-suspect" }],
      solution: ["How many molecules leave depends on the water's temperature and on the energy W it costs. A lid changes neither one.", "So they leave as fast as on the first day.", "Since the level stays the same, just as many must come back from the vapor each second."],
      sense: "Open the bottle and the level begins to drop. The molecules aren't leaving any faster, but now hardly any come back.",
    },
    // A hot wire gives off electrons. You double the voltage on the plate, and the current hardly changes.
    "6r58t5": {
      idea: "hot-wire", level: 1, options: [{ mistake: "wrong-bottleneck" }, { mistake: "wrong-bottleneck" }, null],
      solution: ["The current tells you how many electrons arrive each second.", "How many come out of the wire depends on its temperature, by e^(−W/(k T)). The plate has nothing to do with that.", "The plate was already collecting all of them before you doubled the voltage.", "So there aren't any more to get. The electrons just arrive faster."],
      sense: "Turn up the heat of the wire instead, and the current rises at once. From 2,000 to 2,100 K it becomes three to four times as large.",
    },
    // The gas is thinned to 1/100 of its density. How many times larger is the share of atoms that are ionized?
    uigdd4: {
      idea: "torn-apart", level: 2,
      typed: [
        { value: 100, why: "Take the root. An electron has to meet an ion, so the fraction counts for both of them.", mistake: "lost-root", work: ["100 times thinner, 100 times the fraction"] },
        { value: 1, why: "It's true that the atoms come apart as easily as before. But now electrons and ions meet much less often.", mistake: "one-of-two", work: ["The same temperature, the same fraction: a factor of 1"] },
        { value: 0.1, why: "That's how the number of free electrons in a cubic meter changes. For each atom there are more of them, not fewer.", mistake: "upside-down", work: ["1 / √100 = 0.1"] },
        { value: 10000, why: "You squared the 100. The fraction is already squared in the rule, so you have to take a root.", mistake: "lost-root", work: ["100² = 10,000"] },
      ],
      solution: ["Let x be the fraction that's ionized and n the number of atoms in a cubic meter. Then n₁ = n₂ = x n, and n₃ is nearly n.", "The rule n₁ n₂/n₃ becomes x² n, and at a fixed temperature that doesn't change.", "n drops to 1/100, so x² must become 100 times as large.", "So x becomes √100 = 10 times as large."],
      sense: "Each cubic meter now has 1/100 as many atoms, and a fraction 10 times as large of them is apart. So there are 1/10 as many free electrons.",
    },
    // A star shows only faint lines of hydrogen. What can you conclude?
    "12ajl9z": {
      idea: "room-and-price", level: 2, options: [{ mistake: "faint-means-few" }, { mistake: "one-of-two" }, null],
      solution: ["The visible lines of hydrogen come only from atoms whose electron has been lifted one level and is still there.", "In a cool star hardly any electrons are lifted, so the lines are faint.", "In a very hot star nearly all electrons are torn off, so the lines are faint again.", "So the star is either much cooler or much hotter than about 10,000 degrees. The lines of other atoms tell you which."],
      sense: "The Sun is on the cool side. Its hydrogen lines are modest, even though it's mostly hydrogen.",
    },
    // The hill from X + Y to XY is 0.7 eV high, and the reaction gives out 0.5 eV. The hill back?
    "1q0mjl1": {
      idea: "hill", level: 1,
      typed: [
        { value: 0.2, why: "That would mean XY is higher than X and Y were. But the reaction gave out energy, so XY is lower.", mistake: "wrong-hill", work: ["0.7 − 0.5 = 0.2 eV"] },
        { value: 0.7, why: "That's the hill on the way there. XY starts from a different height.", mistake: "one-of-two", work: ["The same pass, so the same climb: 0.7 eV"] },
        { value: 0.5, why: "That only brings XY back to the height of the start. The hill still rises above that.", mistake: "stopped-early", work: ["Put the 0.5 eV back in"] },
      ],
      solution: ["Call the height of X and Y apart 0. The top of the hill is at 0.7 eV.", "The reaction gives out 0.5 eV, so XY is at −0.5 eV.", "From there to the top it's 0.7 + 0.5 = 1.2 eV."],
      sense: "The way back is the harder climb. That's why XY keeps so well in the cold.",
    },
    // Milk keeps for a week in the refrigerator but spoils in a day on the table.
    "1t4ag5f": {
      idea: "lucky-few", level: 2, options: [{ mistake: "first-suspect" }, { mistake: "first-suspect" }, null],
      solution: ["For milk to spoil, molecules in it have to get over a hill, and only those with much more than the average energy can.", "How many have that much goes as e^(−H/(k T)). If T is a few percent lower, the exponent is a few percent larger.", "The exponent is about 30. Six percent of that is nearly 2, and e² is about 7.", "So in the cold it goes only about a seventh as fast, and the milk lasts a week instead of a day."],
      sense: "In the freezer it keeps for months, for the same reason and also because the water is frozen.",
    },
    // A reaction doubles its speed for every 10 °C. How many times faster is it at 60 °C than at 20 °C?
    zx1h7c: {
      idea: "lucky-few", level: 1,
      typed: [
        { value: 8, why: "You added the doublings. But each one doubles what the last one already doubled.", mistake: "steps-added", work: ["4 steps × 2 = 8"] },
        { value: 4, why: "4 is the number of steps. Each one doubles the speed.", mistake: "stopped-early", work: ["(60 − 20) / 10 = 4"] },
        { value: 3, why: "You compared 60 with 20. The speed isn't proportional to the temperature, and the Celsius scale starts at an arbitrary point.", mistake: "celsius", work: ["60 / 20 = 3"] },
        { value: 1.137, why: "That's how much the absolute temperature grows. The speed depends on the rare lucky molecules, and their number grows far more.", mistake: "average-decides", work: ["333 / 293 = 1.14"] },
      ],
      solution: ["From 20 to 60 °C is 40 degrees, so there are four steps of ten degrees.", "Each step makes it twice as fast as it was.", "2 × 2 × 2 × 2 = 16."],
      sense: "Something that takes 16 hours at 20 °C is done in one hour at 60 °C.",
    },
    // A reaction has come to balance with half of the molecules joined. You now add a catalyst.
    "3jvvs4": {
      idea: "catalyst", level: 1, options: [null, { mistake: "one-of-two" }, { mistake: "first-suspect" }],
      solution: ["In equilibrium as many molecules join each second as come apart.", "The catalyst lowers the pass between the two sides, and both directions go over the same pass.", "So both get faster by the same factor, and they're still equal. The half stays a half."],
      sense: "It would have helped before equilibrium was reached. Then the reaction would have gotten there much sooner.",
    },
    // Leave out the third process, so that light can lift atoms but never push them down.
    lkcke2: {
      idea: "light-and-atoms", level: 3, options: [null, { mistake: "one-of-two" }, { mistake: "first-suspect" }],
      solution: ["Without the push the balance is N₁ B I = N₂ A, so the light is I = (A/B) × N₂/N₁.", "Boltzmann says N₂/N₁ = e^(−ħ ω/(k T)), and that's always below 1.", "So I could never get above A/B, however hot the oven is.", "But a real oven keeps getting brighter without limit as it heats up. So something is missing, and it's the light pushing atoms down."],
      sense: "With the push included, the balance gives Planck's law, which is exactly what people measure.",
    },
    // What must be true of the atoms in a laser that is never true of atoms simply kept hot?
    ledrty: {
      idea: "light-and-atoms", level: 1, options: [{ mistake: "hot-does-anything" }, null, { mistake: "first-suspect" }],
      solution: ["Light pushes atoms down as easily as it lifts them. So a beam grows only if more atoms are up than down.", "With heat alone there are e^(−ħ ω/(k T)) up for each one down, and that's less than one at every temperature.", "So a laser needs what heat can't give: more atoms in the upper level than in the lower one."],
      sense: "That takes a pump, like a flash that lifts atoms to a third level. From there they drop to the middle one and pile up.",
    },
  },
};
