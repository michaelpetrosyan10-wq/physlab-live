/** The coach for "Rare events that matter": evaporation, hot wires, atoms that come apart, chemistry, and light with atoms. */
import { area, type Case, fromCases, solve } from "../tools";
import type { Random } from "../random";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { an, capital, num, PEOPLE, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "balance-is-rest", habit: "change", name: "Took balance for rest",
    thinking: "The level does not move and nothing seems to happen, so the molecules seem to have settled down. For most things around us that is a good guess: what does not change is at rest.",
    why: [
      "Think of a busy shop at noon with 30 people inside. Every minute five come in and five go out. Count them at one o'clock and again at two, and you find 30 both times. Yet hardly anyone in the shop is still the same.",
      "With water one can check it. Let some marked vapor, with a heavier kind of hydrogen in it, into a closed jar of water. The level stays where it was. But after some days the mark is found all through the liquid.",
    ],
    fix: "When an amount stays the same, look for the two flows behind it: how much comes in each second, and how much goes out?",
    always: "If an amount does not change, look for two equal flows.",
  },
  {
    id: "average-decides", habit: "scaling", name: "Small change, small effect",
    thinking: "You let the result go in plain proportion to something that stands in the exponent, such as the temperature or the height of a hill. Then a few percent there can make only a few percent here. With most things in daily life that is how it goes.",
    why: [
      "Take two numbers and look. e⁻²⁰ is 2 billionths, and e⁻¹⁸ is 15 billionths. The exponent has changed by a tenth, and the result is more than seven times as large.",
      "The average molecule does change by only a few percent. But it plays no part here, because it has far too little energy. The few that matter are far out in the tail, and there a small shift changes the number a great deal.",
    ],
    fix: "Work out the exponent for both temperatures, take the difference, and put that difference into e^x.",
    always: "In an exponent the difference counts, not the percentage.",
  },
  {
    id: "price-must-be-paid", habit: "limits", name: "Waited until the average can pay",
    thinking: "Getting away costs much more than the average molecule or atom has. So it seems that nothing can happen until it is hot enough for the average to pay, such as 100 °C for water or 160,000 degrees for hydrogen.",
    why: [
      "Hang a wet shirt on a line at 10 °C. By evening it is dry, and no part of it was ever near 100 °C.",
      "Energy is handed around by chance. Most get little, and a very few get ten or twenty times the average. Those few are enough if there are many tries, or many free places to go to. In a thin gas at 10,000 degrees kT is less than 1 eV, and still most hydrogen atoms have lost their electron, at a price of 13.6 eV.",
    ],
    fix: "Ask what share has enough by luck, and how many chances there are. Do not ask whether the average has enough.",
    always: "The lucky few pay the price, not the average.",
  },
  {
    id: "wrong-bottleneck", habit: "cause", name: "Looked at the pull, not at the supply",
    thinking: "With a battery and a lamp a stronger pull brings more current. So you looked at the pull: at what it does, or at what holds it up. How many electrons there are to be pulled did not come up.",
    why: [
      "Hold a cup under a dripping tap. Lower it, raise it, or take a bucket instead. You catch just as many drops each minute, because the tap decides and not the cup.",
      "The hot wire is the tap. How many electrons come out depends on the heat of the wire. If the plate already catches all of them, a stronger pull only makes them arrive faster. It cannot make more of them.",
    ],
    fix: "Find the step in the chain that lets the least through. Only a change there changes the flow.",
    always: "Ask which step holds the flow back, and change that one.",
  },
  {
    id: "one-of-two", habit: "part", name: "Followed only one of two",
    thinking: "Two things count here, and one of them is in the spotlight: the way there but not the way back, one partner but not the other, or how fast it goes but not how much there is. You followed that one, and for that one alone you would be right.",
    why: [
      "Let an escalator between two floors run twice as fast, up and down. More people go up each minute. But more come down as well, and the upper floor does not fill.",
      "It is the same with water and vapor, with atoms and their electrons, with a catalyst and with light. Each step there has its step back. And where two partners must meet, both of them count: with twice as many of each, there are four times as many meetings.",
    ],
    fix: "Write both down side by side: there and back, up and down, X and Y. Then ask what the change does to each of them.",
    always: "Name both directions and both partners before you answer.",
  },
  {
    id: "faint-means-few", habit: "cause", name: "Took faint for few",
    thinking: "The lines are the signature of an element. So a faint signature seems to mean that there is little of it. For a long time astronomers thought the same.",
    why: [
      "Look at a neon sign with the current switched off. All the neon is still in the tube, and you see none of it. It shows only when its atoms are in the right state.",
      "The visible lines of hydrogen come only from atoms whose electron has been lifted one level. At the surface of the Sun that is about one atom in 200 million. So the lines are modest, though the Sun is mostly hydrogen.",
    ],
    fix: "Ask two questions: how many atoms are there, and what share of them is in the state that makes the line? Heat decides the second one.",
    always: "A line shows how many are in the right state, not how many there are.",
  },
  {
    id: "steps-added", habit: "adding", name: "Added where it multiplies",
    thinking: "Several steps or factors work together, and you put them together by adding, or by taking the number of steps times the factor. With equal slices of bread that is the right way.",
    why: [
      "Fold a sheet of paper again and again and count the layers: 2, then 4, then 8, then 16. If each fold only added two layers, the fourth would give 8.",
      "Each step begins with what the last one has left. The second doubling doubles something that has been doubled already. That is why equal steps in an exponent multiply, up as well as down.",
    ],
    fix: "Write the factor once for every step and multiply them all: four doublings are 2 × 2 × 2 × 2.",
    always: "Equal steps in an exponent multiply. They never add.",
  },
  {
    id: "factor-for-exponent", habit: "names", name: "Mixed up a factor and its exponent",
    thinking: "Two numbers describe the same change: the factor by which something grows, and the exponent that makes this factor. They stand close together in the calculation, and one of them slipped into the place of the other.",
    why: [
      "If nothing changes, the factor is 1. The exponent for that is 0, because e⁰ = 1. So the two are different things even in the simplest case.",
      "Keep a few pairs in mind. An exponent of 0.7 makes a factor of 2, one of 1 makes 2.7, one of 2.3 makes 10, and one of 4.6 makes 100. While the exponent grows by adding, the factor grows by multiplying.",
    ],
    fix: "Label every number: this is a factor, or this is an exponent. Then use e^x or ln to get from one to the other.",
    always: "e^x turns an exponent into a factor, and ln turns it back.",
  },
  {
    id: "wrong-hill", habit: "direction", name: "Measured the hill from the wrong side",
    thinking: "You had the right heights, but the piece you took from them is not the climb that is asked about. A sign was turned, or it was measured from another place. In the numbers alone all these pieces look alike.",
    why: [
      "One village lies at 500 m, the pass at 1,200 m, and a second village behind it at sea level. From the first village you climb 700 m. From the second you climb all 1,200 m, because you start lower.",
      "A reaction that gives out energy ends lower than it began. So the way back starts lower, and its climb is higher. If the way back came out lower, the reaction would have taken energy in.",
    ],
    fix: "Sketch three heights: the start, the top and the end. A climb is the top minus the place where you stand.",
    always: "Climb is top minus where you stand. Sketch it first.",
  },
  {
    id: "lost-root", habit: "scaling", name: "Forgot that two pieces must meet",
    thinking: "You let the share follow the change evenly, as if one piece came back by itself. But the share stands in the rule twice, once for the electrons and once for the ions, and that is easy to overlook.",
    why: [
      "Think of a dance hall where couples part and find each other again. With ten times as many singles on each side, ten times as many are looking, and each of them finds a partner ten times as easily. So a hundred times as many couples form in a minute.",
      "To make up for a factor of 100, the share has to change only by 10, because 10 × 10 = 100. The square root comes from there.",
    ],
    fix: "Write each kind of piece as share × density, and multiply the two. Then solve for the share, and a square root appears.",
    always: "Two pieces must meet, so the share counts squared.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned it the wrong way around",
    thinking: "You had the right pieces in your hand, and then used them the other way around: more where there should be less, the hot case in place of the cold one, or one divided by the answer.",
    why: [
      "Your own kitchen tells you which way it goes. Milk keeps longer in the cold, and a wet towel dries faster in a warm room. If a result says the opposite, it has been turned over.",
      "An extreme case helps as well. With an endless cost nothing at all would get out, and with no cost everything would. If your way gives the reverse, exchange top and bottom.",
    ],
    fix: "Say in words whether the answer has to be above or below 1 before you calculate it.",
    always: "First say more or less, and only then how much.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Gave a number from the middle",
    thinking: "What you found is true, and it belongs to this problem. But it is a factor, a count of steps, an amount in another unit or the other part of a whole. The last sentence of the question asks for something else.",
    why: [
      "Say that a jar of milk keeps for 48 hours, and that it spoils four times as fast on the table. The 4 is right. But nobody who asks how long it lasts there wants to hear \"four\". It lasts 12 hours.",
      "Every number on the way has a name. Say it aloud: this is how many steps of ten degrees there are, this is the climb in eV. Then you hear that it is not the answer yet.",
    ],
    fix: "Name your number with its unit, and compare it with the last sentence of the question.",
    always: "Name your number, then read the question once more.",
  },
  {
    id: "celsius", habit: "units", name: "Left the temperature in Celsius",
    thinking: "Thermometers show Celsius, the question gives Celsius, and nothing in the formula warns you. So the number went in as it stood, or came out as it stood.",
    why: [
      "Put 0 °C into W/(k T). You would have to divide by zero, and at the freezing point nothing at all could evaporate. But wet laundry dries even in frost.",
      "kT stands for the energy of the jiggling. At 20 °C there is not twice as much of it as at 10 °C, but only 3.5 percent more. The count has to begin where jiggling is at its least, and that is at −273 °C.",
    ],
    fix: "Add 273 to every Celsius number before it goes into a formula with kT, and take it off again at the end.",
    always: "Wherever kT stands, add 273 first.",
  },
  {
    id: "hot-does-anything", habit: "limits", name: "Thought that enough heat lifts most of them",
    thinking: "Heat gives atoms energy: they fly faster, and more of them get lifted. So it seems that enough heat can do what a laser needs, and that in something really hot most of them must be above.",
    why: [
      "Boltzmann's factor e^(−ħ ω/(k T)) says how many are above for each one below. Make T as large as you like. The exponent goes to zero, and the factor goes to 1. It comes up to one above for each one below and never gets past that.",
      "What lifts atoms also brings them down, whether it is light or hits. The more there are above, the more come down. At half and half the two are equal, and there it stays.",
    ],
    fix: "Ask whether something other than heat sorts the atoms: a flash of light, an electric current, a detour over a third level.",
    always: "Heat alone never puts more above than below.",
  },
  {
    id: "wind-is-cold", habit: "everyday", name: "Took the cold for a thing in the wind",
    thinking: "Wind on wet skin feels cold, and so does water. So the cold seems to come from them. Often the wind really is cooler than your skin, and then the idea is not even wrong.",
    why: [
      "Point a fan at two thermometers in the same room, a dry one and one wrapped in wet cloth. The dry one does not move at all. The wet one falls by several degrees. The air is the same for both, so the cold does not come out of the air.",
      "The molecules that leave have taken much more than their share of energy with them. That energy is missing in what stays behind. The wind only carries the vapor off, so that fewer come back.",
    ],
    fix: "Ask where the heat goes. Each molecule that leaves takes about the energy W out of what stays behind.",
    always: "What dries gets cooler, because the richest molecules leave.",
  },
  {
    id: "first-suspect", habit: "cause", name: "Blamed the nearest suspect",
    thinking: "Something in the story is easy to blame, and in other stories it does matter: the lid, the darkness, a larger resistance, lost energy, no fuel left. It sounds like a reason, so you took it before testing it.",
    why: [
      "Put two bottles of milk from the same jug into the dark, one in the refrigerator and one in a kitchen cupboard. If darkness kept milk fresh, both would last a week. The one in the cupboard soon turns sour.",
      "A true cause passes such a test: change it alone, and the effect comes or goes. It must also be large enough. Something that hardly changes cannot explain a factor of seven.",
    ],
    fix: "Imagine two cases that differ in this one thing only. Would they come out differently, and by so much?",
    always: "Change only the suspect in your mind, and see what happens.",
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
        question: `${thing} stands closed on a shelf for ${long}, at a steady temperature. The level of the ${stuff} does not change. What are the molecules at its surface doing?`,
        right: ["They leave all the time, and just as many others come back", "The level stays because the two flows are equal, not because they have stopped."],
        wrong: [["They have settled down, now that the air above is full", "The air is not a box that gets full. The liquid loses molecules just as fast as on the first day.", "balance-is-rest"], ["They cannot get away because the lid presses the air down on them", "The air above is at about the same pressure with a lid or without. The lid only keeps the vapor from drifting off.", "first-suspect"]],
        solution: ["The liquid is as warm as before, so it loses molecules as fast as before.", "The level does not change. So just as many must come back from the vapor each second."],
        sense: "Take the lid off, and the level falls. The liquid has not changed, only the way back.",
        because: "If the leaving had stopped, the vapor above would thin out, since its molecules still hit the surface and stick to it.",
      };
    },
    (r) => {
      // At 20 °C some 8.5 × 10²⁵ molecules leave each square meter in a second, so the numbers fit the width of the vessel.
      const [vessel, low, high] = r.pick([["closed jam jar", 3, 4], ["closed water bottle", 3, 5], ["covered bowl", 15, 25], ["covered pot", 20, 30]] as const), n = r.int(low, high), kg = (n * 1e23 * 3600) / 3.34e25;
      return {
        question: `In a ${vessel} the water and its vapor have been in balance for days, at room temperature. Each second ${n} × 10²³ molecules leave the water. How many come back to it each second?`,
        right: [`${n} × 10²³, the same number`, "Balance means that what comes in each second equals what goes out."],
        wrong: [["None, because in balance nothing moves any more", "In balance the amounts stay the same. The molecules never stop coming and going.", "balance-is-rest"], [`About ${num(n / 2)} × 10²³, for the rest stays in the vapor`, "Then the vapor would get thicker each second. But it has been the same for days.", "one-of-two"]],
        solution: ["In balance the amount of vapor does not change.", `So the vapor must lose as many molecules each second as it gains, and it gains ${n} × 10²³.`],
        sense: "This is a huge amount of traffic, and yet from outside you see nothing at all.",
        because: `In an hour about ${num(kg, 2)} kg of water go out through the surface. If fewer molecules came back, the ${vessel.split(" ").at(-1)} would soon be dry.`,
      };
    },
    (r) => {
      const [thing, bag, inside] = r.pick([["A wet towel", "a closed plastic bag", "the bag"], ["A wet swimsuit", "a closed bag", "the bag"], ["A wet sponge", "a closed lunch box", "the box"], ["Wet socks", "a closed plastic bag", "the bag"]] as const), many = thing === "Wet socks";
      return {
        question: `${thing} ${many ? "are" : "is"} still wet after three days in ${bag}. On a chair nearby ${many ? "they" : "it"} would dry in a day. Both places are equally warm. What is different?`,
        right: [`In ${inside} the vapor cannot get away`, "So the molecules come back to the wet thing. They leave just as fast in both places, and only the way back is different."],
        wrong: [[`In ${inside} the water does not evaporate`, "It does, just as fast as on the chair, for it is just as warm. But whatever leaves comes back.", "balance-is-rest"], [`In ${inside} it is dark, and light dries things`, "Dry something in a dark room, and it dries as well. Light plays hardly any part here.", "first-suspect"]],
        solution: ["How fast molecules leave depends only on the water and its temperature, and that is the same.", `How many come back depends on the vapor around it. In ${inside} it stays, and on the chair it drifts off.`],
        sense: `Open ${inside} a little, and some of the vapor gets out. Then things in it do dry, only slowly.`,
        because: `Put a dry cloth into ${inside} as well, and after a while it is damp. So vapor must have been traveling in there all the time.`,
      };
    },
    (r) => {
      const [wet, t, when] = r.pick([["A puddle on the street", 10, "after a cloudy, windy day"], ["Laundry on the line", 8, "by the evening"], ["A mopped kitchen floor", 18, "after half an hour"], ["The dew on the grass", 12, "by noon"]] as const);
      return {
        question: `${wet} is dry again ${when}, though it was never warmer than ${t} °C. Water boils only at 100 °C. How can that be?`,
        right: ["At any temperature a few molecules can leave by luck", "Energy is shared out by chance. The few that happen to have much more than the average can pay for the way out."],
        wrong: [["Some small spots must have been heated to 100 °C", "No spot needs that. Single molecules get a hard knock from their neighbors by chance, even in cold water.", "price-must-be-paid"], ["It has soaked away or dripped off, for water cannot leave below 100 °C", "A wet pane of glass that lies flat gets dry as well. Nothing soaks into glass, and nothing drips off. The water has left as vapor, at a low temperature.", "price-must-be-paid"]],
        solution: ["To leave, a molecule needs much more energy than the average one has.", `At ${t} °C a tiny share has that much by luck. They leave, the energy is shared out anew, and others get lucky.`],
        sense: "Boiling is something else. There bubbles of vapor form in the middle of the water.",
        because: "If only boiling water gave off vapor, there would be no clouds, for no ocean ever gets near 100 °C.",
      };
    },
    (r) => {
      const [wet, blower] = r.pick([["A freshly mopped floor", "a fan blows over it"], ["A wet wooden board", "a fan blows on it"], ["A blackboard that was wiped with a wet sponge", "somebody waves a book in front of it"], ["Wet hair", "a hair dryer blows on it without heating"]] as const);
      return {
        question: `${wet} dries faster when ${blower}. It is the air of the room, no warmer than before. What does the moving air do?`,
        right: ["It carries off the vapor above the water", "Just above the wet surface there is a layer full of vapor. The wind replaces it by drier air, so fewer molecules come back."],
        wrong: [["It tears more molecules out of the water", "How many leave is decided inside the water, by its temperature. The air changes the other flow, the way back.", "one-of-two"], ["It heats the water by rubbing against it", "A breeze does not warm a wet thing. It even gets a little cooler, as you can feel on a wet hand.", "first-suspect"]],
        solution: ["Two flows count: what leaves and what comes back.", "What leaves depends on the water alone. The moving air takes the vapor away, so less comes back, and the loss is larger."],
        sense: "That is why laundry likes a windy day better than a still one.",
        because: "In a closed box the fan could run for a week and nothing would dry, for then the vapor has nowhere to go.",
      };
    },
  ],
  2: [
    (r) => {
      const [who, place, air] = [r.pick(PEOPLE), r.pick(["a pool", "a lake", "the sea"]), r.pick([28, 30, 32])];
      return {
        question: `${who} climbs out of ${place} on a windy day and shivers, though the air is at ${air} °C, warmer than the water. Once dry, ${who} finds the same wind pleasant. Where does the cold come from?`,
        right: ["Water that evaporates takes heat out of the skin", "Only the richest molecules get away, and they take their energy along. What stays behind has less on average. So it is cooler, and it draws heat from the skin."],
        wrong: [["The wind itself, because moving air is colder", "It is warmer than the water was, and on dry skin it feels pleasant. The water on the skin makes the difference.", "wind-is-cold"], [`The water has kept the cold of ${place.replace("a ", "the ")} in it`, "A thin film of water on warm skin warms up in seconds. The shivering goes on for as long as the skin is wet.", "wind-is-cold"]],
        solution: ["The wind is the same before and after drying. So the cold must come from the water on the skin.", "A molecule can leave only if it has much more energy than the others. It takes that energy along.", "The rest has less on average and is cooler, and heat flows out of the skin to make up for it. The wind keeps it going by carrying the vapor off."],
        sense: "Sweat works in the same way. In damp air it does not help much, for then as many molecules come back.",
        because: "Wrap yourself in a raincoat while still wet, and the shivering soon stops, although the skin is no drier.",
      };
    },
    (r) => {
      const [t, wind] = [r.pick([22, 25, 28, 30]), r.pick(["A fan", "A hair dryer without heating", "A draft from an open door"])];
      return {
        question: `${wind} blows air of ${t} °C on two thermometers. One is dry, the other is wrapped in a wet cloth. After five minutes, what do they show?`,
        right: [`The dry one shows ${t} °C, and the wet one shows less`, "Air of the same temperature takes no heat from the dry one. The wet one loses its richest molecules, and that costs heat."],
        wrong: [[`Both show less than ${t} °C, because moving air is colder`, `Moving air is not colder than still air. A dry thing at ${t} °C has no reason to cool down in it.`, "wind-is-cold"], [`Both show ${t} °C, because the air is the same`, "The air is the same. But from the wet one something leaves, and it takes more than its share of energy along.", "one-of-two"]],
        solution: [`The dry thermometer trades heat with air of ${t} °C until it is at ${t} °C, wind or no wind.`, "From the wet cloth molecules leave, and only those with much energy can. The cloth gets cooler.", "It cools until the heat that flows in from the air makes up for what the vapor takes away."],
        sense: "Weather stations use such a pair to measure how damp the air is. In very damp air the two show nearly the same.",
        because: "In air that holds as much vapor as it can, nothing leaves on balance, and then the wet one shows the same as the dry one.",
      };
    },
    (r) => {
      const thing = r.pick(["a jar of water", "a bottle of alcohol", "a pan with cold soup", "a jar of perfume"]);
      return {
        question: `Under its lid ${thing} has long been in balance with its vapor. You take the lid off, and a breeze carries the vapor away. What changes in that moment?`,
        right: ["Just as many leave as before, but hardly any come back", "What leaves is decided by the liquid, and it has not changed. The way back is cut off."],
        wrong: [["The molecules begin to leave, which they could not do before", "They have been leaving all along, just as fast. Under the lid nobody noticed, since as many came back.", "balance-is-rest"], ["More molecules leave, because no lid holds them down any more", "The lid never touched the surface. The liquid does not even notice that it is gone.", "first-suspect"]],
        solution: ["Before: as many leave as come back.", "How many leave depends only on the liquid and its temperature. In the first moment these are the same as before.", "How many come back depends on the vapor, and the breeze has carried it off. So the level begins to sink."],
        sense: "This is the trick of the lesson: count what comes back in balance, and you know what leaves without balance.",
        because: "A molecule at the surface feels only its nearest neighbors. Nothing about them changes when a lid is lifted far above.",
      };
    },
    (r) => {
      const [t1, t2] = r.pick([[10, 30], [15, 25], [20, 40], [5, 20]] as const);
      return {
        question: `A sealed jar with some water in it is brought from a room at ${t1} °C into one at ${t2} °C. The next day it is in balance again. What is different now?`,
        right: ["More vapor, and more molecules going each way", "Warmer water loses more. The vapor got thicker until just as many came back, and then the two were in balance again."],
        wrong: [["More molecules leave the water than come back", "That was true for a while, as it warmed up. If it were still so, the vapor would still be growing.", "one-of-two"], ["Nothing, because a sealed jar stays in balance", "It found a balance again, but a new one. Both flows are larger, and there is more vapor.", "balance-is-rest"]],
        solution: ["Warm water loses more molecules each second, because more of them happen to have enough energy.", "So for a while more left than came back, and the vapor got thicker.", "Thicker vapor sends more back. When the flows were equal again, there was more vapor, with more traffic both ways."],
        sense: "Cool the jar again, and the extra vapor has to come out. You see it as drops on the glass.",
        because: "The pressure in the jar shows it: it is higher than before and has stopped rising.",
      };
    },
    (r) => {
      const f = r.pick([3, 5, 10, 20]), stuff = r.pick(["water", "alcohol", "ether"]);
      return {
        question: `Two sealed jars stand side by side at the same temperature, each with a little ${stuff} at the bottom. In one of them the space above the liquid is ${f} times as large. In balance, how does the vapor compare?`,
        right: ["In each cubic centimeter there is the same amount of vapor", "The temperature decides how thick the vapor must be to send back as many as leave. The size of the space does not come in."],
        wrong: [[`In the large jar the vapor is ${f} times as thin, since it has more room`, `Then only 1/${f} as many would come back as leave, and more liquid would evaporate until it matched.`, "one-of-two"], [`In the large jar the vapor is ${f} times as thick`, "There is more vapor in all, but it also fills more space. Per cubic centimeter it is the same.", "upside-down"]],
        solution: ["Each square centimeter of liquid loses equally many molecules in both jars, for they are equally warm.", "How many come back to it depends on how thick the vapor is just above.", `For balance the vapor must have the same thickness in both. In the large jar ${f} times as much liquid has to evaporate for that.`],
        sense: "If there is too little liquid for that, it dries up, and only then does the size of the jar matter.",
        because: "Join the two jars by a tube, and no vapor flows from one to the other. That would be strange if it were thicker on one side.",
      };
    },
  ],
  3: [
    (r) => {
      const [t1, t2] = r.pick([[25, 15], [30, 10], [22, 5], [20, 12]] as const), left = r.chance(0.5);
      return {
        question: `Two bowls of water stand under one closed glass bell. The ${left ? "left" : "right"} one is kept at ${t1} °C and the other at ${t2} °C. What happens over many days?`,
        right: ["The warm bowl empties, and the cold one fills up", "The vapor in between is too thin for the warm bowl and too thick for the cold one."],
        wrong: [["Both levels stay, because the bell is closed", "A closed bell gives balance only when everything has one temperature. Here the two bowls ask for different amounts of vapor.", "balance-is-rest"], ["Both bowls lose a little, and then nothing changes any more", "The vapor does settle at an amount between the two. But with that amount neither bowl is in balance.", "one-of-two"]],
        solution: [`Water at ${t1} °C loses many more molecules each second than water at ${t2} °C.`, "Both are hit by the same vapor, which settles at an amount in between.", "The warm bowl loses more than comes back to it. The cold one gets back more than it loses.", "So water travels from the warm bowl to the cold one, until the warm one is empty."],
        sense: "This is how water is distilled, and why drops form on the coldest thing in a room.",
        because: "Suppose that both levels stood still. Then one and the same vapor would be in balance with water at two temperatures, and that cannot be.",
      };
    },
    (r) => {
      const [mark, days] = [r.pick(["heavy hydrogen in them", "a rare, heavier kind of oxygen in them"]), r.pick(["some days", "a week", "ten days"])];
      return {
        question: `A sealed bottle holds water and vapor in balance. Without changing the amounts, you replace the molecules in the vapor by marked ones, with ${mark}. After ${days} the level is still the same. Where are the marked molecules?`,
        right: ["Mostly in the liquid, like all the other molecules", "They come down and others go up, all the time. In the end the mark is spread over both, and nearly all the molecules are in the liquid."],
        wrong: [["Still in the vapor, for the level has not changed", "The level tells you that equally many go each way. It does not say that nobody goes.", "balance-is-rest"], ["Half in the vapor and half in the liquid, because the traffic is equal both ways", "Equal flows are not equal amounts. The liquid holds many thousand times as many molecules, so that is where most of the marked ones end up.", "one-of-two"]],
        solution: ["In balance as many molecules leave the water as come back, each second.", "A marked one that hits the water stays there for a while, and an unmarked one goes up in its place.", "After a long time the marked share is about the same everywhere. Since nearly all the molecules are in the liquid, most of the marked ones are there too."],
        sense: "Such marked molecules are how the traffic is really followed, in clouds and in the ground water.",
        because: "In the long run a marked molecule fares like any other. And at any moment nearly all the molecules are in the liquid.",
      };
    },
    (r) => {
      const [thing, where, now] = r.pick([["Ice cubes", "in the tray of a freezer at −18 °C", "are clearly smaller"], ["A layer of snow", "on a roof, at −8 °C under a clear, windy sky,", "is clearly thinner"], ["The ice of a frozen puddle", "in dry air at −10 °C", "is clearly thinner"], ["Frozen laundry", "on a windy line at −6 °C", "is dry"]] as const);
      return {
        question: `${thing} ${where} ${now} after some days, and nothing ever melted. Moving air kept passing by. Where did the ice go?`,
        right: ["Single molecules left the ice straight into the air", "Molecules in ice are bound more firmly than in water. But even there a few have enough energy by luck. The moving air kept them from coming back."],
        wrong: [["It must have melted for a short time without anyone noticing", "It never got near 0 °C. A few lucky molecules can leave straight from the ice, at any temperature.", "price-must-be-paid"], ["The cold has pressed the ice together", "Weigh it, and there is really less of it. Ice hardly shrinks when it gets colder.", "first-suspect"]],
        solution: ["The way out costs energy W here too, a little more than from water.", "In ice the energy is also shared out by chance, so a tiny share of the molecules can pay.", "In still, closed air as many would come back. The moving air takes them along, and the ice slowly gets less."],
        sense: "Food is dried in this way on purpose: frozen first, then brought into a vacuum.",
        because: "In a tightly closed box the ice keeps its size for months, at the same temperature. So the open way out must be the reason.",
      };
    },
    (r) => {
      const [thing, t] = r.pick([["A cold bottle from the refrigerator", 25], ["A steel pot brought in from the frost", 21], ["The mirror in the bathroom", 26], ["The window in a bedroom on a winter night", 18]] as const);
      return {
        question: `${thing} is covered with fine drops. The air in the room is at ${t} °C. Describe it by the two flows at the cold surface.`,
        right: ["More molecules arrive than leave the cold surface", "The room's vapor sends as many as before. But a cold film of water loses few, so the film grows."],
        wrong: [["Molecules arrive, but from cold water none can leave", "Some leave even from ice. They are only fewer than those that arrive.", "one-of-two"], ["The water comes out of the cold thing itself", "It also happens on a dry steel plate from the refrigerator, and there is no water in steel. The drops come out of the air.", "first-suspect"]],
        solution: ["The first molecules that stick make a thin film of water, as cold as the surface.", "How many leave this film depends on its temperature. It is cold, so there are few.", "How many arrive depends on the vapor in the room, and there is plenty.", "More come than go, so the film grows into drops."],
        sense: "The drops stop growing when the surface has warmed up so far that the two flows are equal.",
        because: "In very dry air the same cold surface stays clear. There so little vapor arrives that even cold water loses more than it gains.",
      };
    },
  ],
};

const traffic: Idea = {
  id: "two-way-traffic", name: "Balance is traffic both ways", concept: true,
  spot: "Something evaporates, dries, fogs up or stands in a closed jar, and the question is what the molecules do, or why it goes fast, slowly or not at all.",
  teach: [
    "Turn on the tap over a bath and pull out the plug. The water rises until as much runs out as comes in. Then the level stands still, though the water never rests. A jar with a lid does the same by itself. The water loses molecules at a steady rate. The more vapor there is above, the more come back. So the vapor grows until both flows are equal.",
    "Learn to look at each flow on its own. How many leave depends on the liquid: on the cost W and on its temperature. The liquid cannot know what is above it. How many come back depends on the vapor just above the surface, and on nothing else.",
    "So there are two ways to dry something. Warm it, and more leave. Or carry the vapor off, and fewer come back. A wet floor at 20 °C would lose 2.5 mm of water every second if nothing came back. In still air it loses a few millimeters in a day. Nearly everything does come back.",
    "And those who leave are the richest. What stays behind has less energy on average, so it gets cooler, unless you keep supplying heat.",
  ],
  plan: [
    "Name the two flows: what leaves each second, and what comes back.",
    "What leaves is decided by the liquid: its temperature, and the cost W.",
    "What comes back is decided by the vapor just above the surface.",
    "Ask which of the two the story changes. Then the larger flow wins.",
    "If nothing changes any more, the flows are equal. They have not stopped.",
  ],
  say: {
    ask: "A closed bottle of water never gets emptier. So has the evaporation stopped?",
    points: ["The water loses molecules as fast as ever, because it is as warm as ever", "The vapor above sends others back", "The level stays because the two flows are equal", "Without the lid the vapor drifts off, and the level sinks"],
    model: "No, it goes on all the time. The water does not notice the lid. It loses molecules just as fast as in an open glass. But in the closed bottle the vapor cannot get away, so its molecules hit the water and stick. After a while as many come back each second as leave. That is why the level stays the same, although no molecule has come to rest.",
  },
  step: "Traffic both ways",
  before: { lesson: "atoms", what: "what evaporation looks like when you can see the molecules" },
  make: (r, level): Made | null => {
    if (level === 2 && r.chance(0.2)) {
      const h = r.pick([15, 20, 25, 30, 35, 60, 65, 70, 75, 80, 85, 90]), wet = r.pick(["a dish of water in a vacuum chamber", "the ice in a freeze dryer", "a film of oil in a vacuum still", "a little alcohol in a vacuum chamber", "a drop of mercury in an evacuated tube"]);
      return {
        question: `A pump draws the vapor away from ${wet}. Just above the surface only ${h} percent of the vapor is left that would be there in balance, and what hits the surface sticks. Of the molecules that leave in a second, what share is really lost?`,
        right: { value: 100 - h, why: `In balance as many come back as leave. With ${h} percent of that vapor only ${h} percent come back, so ${100 - h} percent are lost.` },
        wrong: [
          { value: h, why: `${h} percent is what comes back. The loss is what is left over.`, mistake: "stopped-early", work: [`${h} percent of the vapor, so ${h} percent`] },
          { value: 100, why: "All of them leave, that is true. But others come back in the same second.", mistake: "one-of-two", work: ["What has left is gone: 100 percent"] },
        ],
        typed: { unit: "%", hint: "In balance everything that leaves is made up for. How much comes back if there is less vapor?" },
        solution: ["How many come back is in proportion to the vapor just above the surface.", "In balance it would be as many as leave.", `Here there is ${h} percent of that vapor, so ${h} of every 100 come back.`, `The other 100 − ${h} = ${100 - h} are lost.`],
        sense: "Over a puddle in still air it is quite different. There the air just above the water is nearly full of vapor, and of some 86,000 that leave all but one come back.",
        proof: () => { let water = 0; for (let i = 0; i < 1000; i++) { water -= 100; for (let back = 0; back < h; back++) water += 1; } return -water / 1000; },
      };
    }
    if (level === 3 && r.chance(0.4)) {
      if (r.chance(0.5)) {
        const [t, n, v] = r.pick(STEAM), h = r.pick([0, 0, 10, 20, 25, 30, 40, 50]), J = (n * v) / 4, all = (J / 3.34e28) * 1000, lost = all * (1 - h / 100);
        return {
          question: `A thin film of water runs down a wall in a vacuum chamber and is kept at ${t} °C. In balance its vapor would hold ${num(n)} molecules in a cubic meter, with an average speed of ${v} m/s. A pump ${h ? `keeps the vapor at ${h} percent of that` : "takes away everything that leaves"}, and whatever hits the water sticks. How many millimeters of water are lost each second? A cubic meter of water holds 3.34 × 10²⁸ molecules.`,
          right: { value: lost, why: `The water gives off as many as would come back in balance: n v/4 = ${num(J)} on each square meter. ${h ? `Of these ${100 - h} percent are lost. ` : ""}That is a layer of ${num(lost)} mm.` },
          wrong: [
            { value: lost * 4, why: "The 4 is missing. Half of the vapor flies away from the surface, and most of the rest comes in slanted.", mistake: "one-of-two", work: [`${num(n)} × ${v} = ${num(n * v)}`, `${num(4 * lost)} mm`] },
            ...(h ? [{ value: all, why: `That is all that leaves. But ${h} percent of it comes back.`, mistake: "one-of-two", work: [`${num(J)} / (3.34 × 10²⁸) m = ${num(all)} mm`] }, { value: (all * h) / 100, why: `That is what comes back. The question is about what is lost.`, mistake: "stopped-early", work: [`${h} percent of ${num(all)} mm`] }] : []),
            { value: lost / 1000, why: "That is the layer in meters. The question asks for millimeters.", mistake: "stopped-early", work: [`${num(J * (1 - h / 100))} / (3.34 × 10²⁸) = ${num(lost / 1000)}`] },
          ],
          typed: { unit: "mm", hint: "The water does not know what is above it. It gives off as many as would come back in balance, n v/4 on each square meter." },
          solution: [
            "What leaves is the same with or without vapor above. So count it in balance, where it equals what arrives.",
            `On each square meter n v/4 arrive: ${num(n)} × ${v} / 4 = ${num(J)} each second.`,
            ...(h ? [`With ${h} percent of the vapor, ${h} percent come back. So ${100 - h} percent of these are lost: ${num(J * (1 - h / 100))}.`] : []),
            `A layer one meter thick holds 3.34 × 10²⁸, so the lost layer is ${num(J * (1 - h / 100))} / (3.34 × 10²⁸) = ${num(lost / 1000)} m.`,
            `That is ${num(lost)} mm each second.`,
          ],
          sense: "This is far more than any puddle loses. Over a puddle nearly everything comes back.",
          proof: () => ((crossing(n, v) - crossing((n * h) / 100, v)) / 3.34e28) * 1000,
        };
      }
      const grams = r.pick([200, 300, 400, 500, 600, 800, 900, 1200]), who = r.pick(["A runner", "A cyclist", "A roofer in summer", "A hiker with a heavy pack", "A baker beside the oven"]), each = 3.34e22 * 0.43 * 1.602e-19, P = (grams * each) / 3600;
      return {
        question: `${who} loses ${num(grams)} grams of sweat in an hour, and all of it evaporates from the skin. Each molecule that leaves costs 0.43 eV. How much heat does this carry off each second, in watts? A gram of water holds 3.34 × 10²² molecules, and 1 eV is 1.602 × 10⁻¹⁹ J.`,
        right: { value: P, why: `A gram costs ${num(each)} J. ${num(grams)} grams in 3,600 seconds are ${num(grams / 3600)} grams a second, so ${num(P)} W.` },
        wrong: [
          { value: each, why: "That is the heat for one gram. How many grams go each second?", mistake: "stopped-early", work: [`3.34 × 10²² × 0.43 × 1.602 × 10⁻¹⁹ = ${num(each)} J`] },
          { value: grams * each, why: "That is the heat of the whole hour. A watt is a joule in each second.", mistake: "stopped-early", work: [`${num(grams)} × ${num(each)} = ${num(grams * each)} J`] },
          { value: (grams * each) / 60, why: "You divided by 60, so this is the heat for one minute. An hour has 3,600 seconds.", mistake: "stopped-early", work: [`${num(grams * each)} / 60 = ${num((grams * each) / 60)}`] },
        ],
        typed: { unit: "W", hint: "First the heat for one gram, in joules. Then the grams for one second." },
        solution: ["Every molecule that leaves takes 0.43 eV out of the skin and the water on it.", `One gram: 3.34 × 10²² × 0.43 eV, and in joules that is times 1.602 × 10⁻¹⁹, so ${num(each)} J.`, `One second: ${num(grams)} / 3,600 = ${num(grams / 3600)} grams.`, `Heat each second: ${num(grams / 3600)} × ${num(each)} = ${num(P)} J, which is ${num(P)} W.`],
        sense: "Hard work heats the body with several hundred watts. Sweat can carry that off, if the air is dry enough.",
        // Another way: from the measured heat of a mole of water, 18 grams. 0.43 eV a molecule is 41.5 kJ a mole.
        proof: () => ((grams / 18.03) * 41.48 * 1000) / 3600,
      };
    }
    return fromCases(trafficCases)(r, level);
  },
};

/** Things that evaporate, with the cost W of one molecule in eV, and where W/(k T) stays realistic. */
const VAPORS = [["water", 0.43, [5, 50]], ["alcohol", 0.41, [0, 45]], ["acetone", 0.3, [0, 40]], ["ether", 0.27, [-10, 25]], ["mercury", 0.61, [10, 60]], ["naphthalene, the stuff of mothballs,", 0.73, [10, 45]]] as const;
/** Changes that need a hill to be crossed, with its height H in eV and a sensible range of °C. */
const SLOW = [["The souring of milk", 0.75, [3, 30]], ["The hardening of concrete", 0.42, [5, 40]], ["The aging of a battery", 0.55, [10, 50]], ["The ripening of bananas", 0.65, [12, 28]], ["The hardening of a glue", 0.5, [15, 60]], ["The fading of an old color film", 0.9, [5, 35]], ["The rusting of a wet nail", 0.35, [5, 40]], ["The rising of a yeast dough", 0.6, [15, 35]]] as const;
/** Steady factors for every 10 degrees, for things that people know: the factor, the lowest °C, how many steps, and the highest °C. */
const TENS = [["A capacitor in a power supply ages", 2, 45, [3, 4], 95], ["A two-part glue hardens", 2, 15, [3, 4, 5], 75], ["A battery on the shelf loses its charge", 2, 10, [3, 4], 60], ["Milk turns sour", 3, 4, [2, 3], 35], ["Old film in an archive fades", 3, 5, [2, 3], 45], ["Cut roses wilt", 3, 4, [2], 35], ["A color reaction in a school test tube runs", 2, 10, [3, 4, 5], 70], ["Yeast makes gas", 2, 4, [3], 38], ["A rubber seal gets brittle", 2, 40, [3, 4, 5, 6], 110]] as const;
/** Things that take a known time: the unit, the factor for every 10 degrees, the range of °C, the longest time, and what it is good for. */
const TIMES = [
  ["A sample of food", "spoils", "keeps for", "days", [2, 3], [4, 5, 8], 38, 60, "That is what a refrigerator is good for: a few degrees less gain a lot of time."],
  ["A coat of paint", "hardens", "needs", "hours", [2], [5, 8, 10, 15], 45, 100, "That is why painters like to wait for a warm day."],
  ["A medicine in solution", "breaks down", "keeps for", "days", [2, 3], [4, 5, 8], 38, 200, "That is why it says on the bottle: keep in a cool place."],
  ["A reaction in a school test tube", "runs", "takes", "minutes", [2, 3], [5, 10, 15, 20], 65, 200, "That is why chemists reach for the warm water bath when they are in a hurry."],
  ["A bowl of yeast dough", "rises", "needs", "hours", [2, 3], [4, 5, 8], 38, 48, "That is why bakers leave a dough in the cold overnight and in the warm for an hour or two."],
] as const;
/** So many degrees, one after the other, when ten of them give the factor `f`. */
const degreeByDegree = (f: number, degrees: number): number => { let speed = 1; for (let i = 0; i < degrees; i++) speed *= Math.exp(Math.log(f) / 10); return speed; };

const luckyFew: Idea = {
  id: "lucky-few", name: "A little hotter, many more lucky ones",
  spot: "Something gets a few degrees warmer or colder, and the question is how many times more vapor there is, or how much faster it goes.",
  teach: [
    "Think of a game with gates in a row. At each gate only 37 percent get through, and the others have to go back. Behind one gate there are 37 of every hundred left, behind two there are 14, and behind seventeen only four in a hundred million. That is e⁻¹⁷. Water at 20 °C is such a game. A molecule must get past W/(k T) = 17 gates, for kT is what one gate costs, and W is the whole way out.",
    "Now warm the water by ten degrees. Each molecule jiggles only 3 percent harder. But now one gate stands for a larger piece of the way, so fewer are needed: 16.44 instead of 17. About half a gate has gone. Half a gate less for everyone means 1.75 times as many at the end, because e^0.56 = 1.75.",
    "So never compare the temperatures directly. Count the gates at both temperatures, take the difference, and put it into e^x. The more gates there are, the more of them a small warming removes. That is why the rarest things react most sharply to heat.",
    "Equal steps multiply. If ten degrees double something, twenty degrees make it four times as much, and thirty degrees eight times.",
  ],
  see: {
    demo: { plot: "arrhenius" },
    guess: "Set the cost to 0.1 eV and read off the curve at 90 °C. Then set it to 1 eV, ten times as much, and read off 90 °C again. The curve is always 1 at 100 °C. How much do you lose by these ten degrees in the two cases?",
    saw: "At 0.1 eV the curve is still at 0.92, so ten degrees less cost you only 8 percent. At 1 eV it is down to 0.42, less than a half. The same ten degrees, but where the lucky ones are rarer, more than half of them are gone.",
  },
  plan: [
    "Turn both temperatures into kelvin by adding 273.",
    "Work out W/(k T) for each of them. These are the numbers of gates.",
    "Take the difference. Fewer gates when it is warmer.",
    "The factor is e to the power of this difference.",
    "Check the direction: warmer must mean more, or faster.",
  ],
  say: {
    ask: "Ten degrees are hardly anything on the absolute scale, only 3 percent. How can they nearly double the vapor over water?",
    points: ["The average molecule does have only 3 percent more", "But the average molecule cannot leave at all", "Only the rare ones with many times the average energy leave", "Their number is an exponential, and a small change in the exponent multiplies it"],
    model: "The average molecule really gets only 3 percent more energy. But it is not the average one that leaves. To get out takes about 17 times kT, and only a very few have that much, by luck. How many there are goes as e to the power −17. When it gets warmer, the 17 turns into 16.4, and that is enough to make the number of lucky ones 1.75 times as large.",
  },
  step: "How much vapor is there?",
  before: { lesson: "statistical-mechanics", what: "Boltzmann's law: what costs more energy is rarer by e^(−energy/(k T))" },
  make: (r, level): Made | null => {
    if (level === 1) {
      if (r.chance(0.55)) {
        const wordFor = (f: number) => (f === 2 ? "twice" : "three times"), chainOf = (f: number, n: number) => Array(n).fill(f).join(" × ");
        if (r.chance(0.5)) {
          const [story, f, low, counts, top] = r.pick(TENS), n = r.pick(counts), t1 = low + 5 * r.int(0, 2), t2 = t1 + 10 * n, all = f ** n, word = wordFor(f), chain = chainOf(f, n);
          if (t2 > top) return null;
          return {
            question: `${story} ${word} as fast for every 10 °C more. How many times as fast is it at ${num(t2)} °C as at ${t1} °C?`,
            right: { value: all, why: `From ${t1} to ${num(t2)} °C there are ${n} steps of ten degrees, and each brings a factor of ${f}: ${chain} = ${all}.` },
            wrong: [
              { value: f * n, why: `You added the steps. But each one multiplies what the last one has left.`, mistake: "steps-added", work: [`${n} steps × ${f} = ${f * n}`] },
              { value: n, why: `${n} is the number of steps. Each of them brings a factor of ${f}.`, mistake: "stopped-early", work: [`(${t2} − ${t1}) / 10 = ${n}`] },
              { value: (t2 + 273) / (t1 + 273), why: "That is how much the absolute temperature grows. The speed grows far more, because it depends on rare lucky molecules.", mistake: "average-decides", work: [`${t2 + 273} / ${t1 + 273} = ${num((t2 + 273) / (t1 + 273))}`] },
              { value: t2 / t1, why: "You compared the two Celsius numbers. They begin to count at an arbitrary place, and the speed does not go in proportion to the temperature anyway.", mistake: "celsius", work: [`${t2} / ${t1} = ${num(t2 / t1)}`] },
            ],
            typed: { unit: "times", hint: "How many steps of ten degrees are there? What does each step do to what is there already?" },
            solution: [`From ${t1} to ${num(t2)} °C are ${t2 - t1} degrees, which is ${n} steps of ten.`, `Each step makes it ${word} as fast as it was: ${chain} = ${all}.`],
            sense: `The absolute temperature has grown by only ${num((100 * (t2 - t1)) / (t1 + 273), 2)} percent. That is how sharply such things depend on heat.`,
            proof: () => degreeByDegree(f, t2 - t1),
          };
        }
        const [thing, does, takes, unit, factors, lows, top, longest, moral] = r.pick(TIMES), f = r.pick(factors), t1 = r.pick(lows), n = f === 3 ? r.int(2, 3) : r.int(3, 5), t2 = t1 + 10 * n, all = f ** n, base = r.pick([2, 3, 4, 5, 6, 8, 10, 12]) * all, word = wordFor(f), chain = chainOf(f, n);
        if (t2 > top || base > longest) return null;
        return {
          question: `${thing} ${takes} ${base} ${unit} at ${t1} °C. For every 10 °C more it ${does} ${word} as fast. What is that time at ${num(t2)} °C, in ${unit}?`,
          right: { value: base / all, why: `${n} steps of ten degrees make it ${chain} = ${all} times as fast, so the time is ${base} / ${all} = ${some(base / all, unit)}.` },
          wrong: [
            { value: base / (f * n), why: "You added the steps. But each one makes it faster than the last one had already made it.", mistake: "steps-added", work: [`${n} steps × ${f} = ${f * n}`, `${base} / ${f * n} = ${num(base / (f * n))}`] },
            { value: base * all, why: "Warmer is faster, so the time must get shorter and not longer.", mistake: "upside-down", work: [`${base} × ${all} = ${num(base * all)}`] },
            { value: all, why: `${all} is how many times faster it goes. The question asks for the time.`, mistake: "stopped-early", work: [`${chain} = ${all}`] },
            { value: base / f, why: `That is the time after one step of ten degrees. There are ${n}.`, mistake: "stopped-early", work: [`${base} / ${f} = ${num(base / f)}`] },
          ],
          typed: { unit, hint: "First find how many times faster it goes at the higher temperature." },
          solution: [`From ${t1} to ${num(t2)} °C there are ${n} steps of ten degrees.`, `Each step makes it ${word} as fast as before, so in all ${chain} = ${all} times as fast.`, `Then it takes ${base} / ${all} = ${some(base / all, unit)}.`],
          sense: moral,
          proof: () => base / degreeByDegree(f, t2 - t1),
        };
      }
      const [stuff, W, [low, high]] = r.pick(VAPORS), t1 = low + 5 * r.int(0, 6), t2 = t1 + r.pick([5, 10, 15, 20]);
      if (t2 > high) return null;
      const x1 = round(W / (K * (t1 + 273)), 4), x2 = round(W / (K * (t2 + 273)), 4), d = round(x1 - x2, 3), f = Math.exp(d), cool = r.chance(0.35);
      const chill = Math.exp(-d), solid = stuff.startsWith("naphthalene");
      if (cool) return {
        question: `For ${stuff} W/(k T) is ${num(x1, 4)} at ${num(t1)} °C and ${num(x2, 4)} at ${num(t2)} °C. A closed jar at ${num(t2)} °C is cooled to ${num(t1)} °C. What share of the vapor is left in it, in percent?`,
        right: { value: 100 * chill, why: `The exponent grows by ${num(d)}, so the vapor falls to e^(−${num(d)}) = ${num(chill)} of what it was.` },
        wrong: [
          { value: (100 * (t1 + 273)) / (t2 + 273), why: "That is how much the absolute temperature falls. The vapor falls far more.", mistake: "average-decides", work: [`${t1 + 273} / ${t2 + 273} = ${num((t1 + 273) / (t2 + 273))}`] },
          { value: 100 * (1 - chill), why: `That is the share that comes out as ${solid ? "small crystals" : "drops"}. The question is about what is left as vapor.`, mistake: "stopped-early", work: [`1 − ${num(chill)} = ${num(1 - chill)}`] },
          { value: 100 * d, why: `${num(d)} is the change of the exponent. The share is e to the power −${num(d)}.`, mistake: "factor-for-exponent", work: [`${num(x1, 4)} − ${num(x2, 4)} = ${num(d)}`] },
        ],
        typed: { unit: "%", hint: "Take the difference of the two exponents. Then use e^x, with a minus sign, because colder means less." },
        solution: ["The amount of vapor goes as e^(−W/(k T)).", `From the warm to the cold jar the exponent grows by ${num(x1, 4)} − ${num(x2, 4)} = ${num(d)}.`, `So e^(−${num(d)}) = ${num(chill)} of the vapor is left, which is ${num(100 * chill)} percent. The rest comes out as ${solid ? "small crystals" : "drops"} on the glass.`],
        sense: "This is how dew comes about when a warm day is followed by a cool night.",
        proof: () => { let n = 100; for (let i = 0; i < 10000; i++) n -= (n * d) / 10000; return n; },
      };
      return {
        question: `For ${stuff} W/(k T) is ${num(x1, 4)} at ${num(t1)} °C and ${num(x2, 4)} at ${num(t2)} °C. How many times as much vapor is there in balance at ${num(t2)} °C?`,
        right: { value: f, why: `The exponents differ by ${num(d)}, and e^${num(d)} = ${num(f)}.` },
        wrong: [
          { value: x1 / x2, why: "You divided the exponents. But the amounts are e to these powers, and there the difference counts.", mistake: "average-decides", work: [`${num(x1, 4)} / ${num(x2, 4)} = ${num(x1 / x2)}`] },
          { value: d, why: `${num(d)} is the difference of the exponents. The factor is e to this power.`, mistake: "factor-for-exponent", work: [`${num(x1, 4)} − ${num(x2, 4)} = ${num(d)}`] },
          { value: 1 / f, why: "That would mean less vapor in the warm than in the cold. The fraction is turned over.", mistake: "upside-down", work: [`e^(${num(x2, 4)} − ${num(x1, 4)}) = ${num(1 / f)}`] },
          { value: 1 + d, why: "For very small exponents e^x is nearly 1 + x. Here x is too large for that.", mistake: "average-decides", work: [`1 + ${num(d)} = ${num(1 + d)}`] },
        ],
        typed: { unit: "times", hint: "Two numbers e^(−a) and e^(−b) have the ratio e^(b − a)." },
        solution: ["The amount of vapor goes as e^(−W/(k T)).", `The ratio of the two is e to the power ${num(x1, 4)} − ${num(x2, 4)} = ${num(d)}.`, `e^${num(d)} = ${num(f)}, so there is ${num(f)} times as much.`],
        sense: `The absolute temperature grows by only ${num((100 * (t2 - t1)) / (t1 + 273), 2)} percent.`,
        proof: () => { let n = 1; for (let i = 0; i < 10000; i++) n *= 1 + d / 10000 + (d / 10000) ** 2 / 2; return n; },
      };
    }
    const vapor = level === 2 && r.chance(0.4), [thing, E, [low, high]] = vapor ? r.pick(VAPORS) : r.pick(SLOW), t1 = r.int(low, high - 8), t2 = r.int(t1 + 8, high), T1 = t1 + 273, T2 = t2 + 273;
    const x1 = round(E / (K * T1), 5), x2 = round(E / (K * T2), 5), d = round(x1 - x2, 4), f = Math.exp(d), letter = vapor ? "W" : "H";
    if (level === 2) {
      const back = r.chance(0.35), value = back ? 1 / f : f;
      const story = vapor ? `To free one molecule of ${thing.replace(/,.*/, "")} costs ${num(E)} eV.` : `${thing} has to cross a hill of ${num(E)} eV.`;
      const ask = vapor
        ? back ? `A closed jar with it is cooled from ${t2} to ${num(t1)} °C. How many times as much vapor is there afterward as before?` : `How many times as much vapor stands over it at ${num(t2)} °C as at ${num(t1)} °C?`
        : back ? `How many times as fast does it go at ${t1} °C as at ${num(t2)} °C?` : `How many times as fast does it go at ${num(t2)} °C as at ${t1} °C?`;
      return {
        question: `${story} ${ask} (k = 8.617 × 10⁻⁵ eV per kelvin)`,
        right: { value, why: `${letter}/(k T) is ${num(x1, 5)} at ${num(t1)} °C and ${num(x2, 5)} at ${num(t2)} °C. The difference is ${num(d, 4)}, and e^${back ? `(−${num(d, 4)})` : num(d, 4)} = ${num(value)}.` },
        wrong: [
          { value: back ? T1 / T2 : T2 / T1, why: "That is the ratio of the absolute temperatures. The lucky ones change far more than the average.", mistake: "average-decides", work: [back ? `${T1} / ${T2} = ${num(T1 / T2)}` : `${T2} / ${T1} = ${num(T2 / T1)}`] },
          { value: d, why: `${num(d, 4)} is the difference of the exponents. The factor is e to ${back ? "minus " : ""}this power.`, mistake: "factor-for-exponent", work: [`${num(x1, 5)} − ${num(x2, 5)} = ${num(d, 4)}`] },
          { value: 1 / value, why: back ? "Colder must mean less, so the answer has to be below 1." : "Warmer must mean more, so the answer has to be above 1.", mistake: "upside-down", work: [`e^${back ? num(d, 4) : `(−${num(d, 4)})`} = ${num(1 / value)}`] },
          ...(t1 > 0 ? [{ value: back ? t1 / t2 : t2 / t1, why: "You compared the Celsius numbers. Their zero is only the freezing point of water, and it is not in proportion anyway.", mistake: "celsius", work: [back ? `${t1} / ${t2} = ${num(t1 / t2)}` : `${t2} / ${t1} = ${num(t2 / t1)}`] }] : []),
        ],
        typed: { unit: "times", hint: "Kelvin first. Then the two exponents, their difference, and e^x." },
        solution: [
          `In kelvin the temperatures are ${T1} and ${T2}.`,
          `At ${num(t1)} °C kT is 8.617 × 10⁻⁵ × ${T1} = ${num(K * T1, 4)} eV, and ${letter}/(k T) = ${num(x1, 5)}.`,
          `At ${num(t2)} °C kT is ${num(K * T2, 4)} eV, and ${letter}/(k T) = ${num(x2, 5)}.`,
          `The difference is ${num(x1, 5)} − ${num(x2, 5)} = ${num(d, 4)}. Warmer means more, so ${back ? "going to the colder side the exponent is minus this" : "the factor is above 1"}.`,
          `e^${back ? `(−${num(d, 4)})` : num(d, 4)} = ${num(value)}.`,
        ],
        sense: vapor ? thing === "water" ? "This is why warm air can bring so much more rain than cold air." : "On a hot day everything that evaporates gives off far more vapor than on a cool one." : `A rule of thumb says about twice as fast for ten degrees. Here there are ${t2 - t1} degrees.`,
        proof: () => (back ? 1 / warmed(E, T1, T2) : warmed(E, T1, T2)),
      };
    }
    // Level 3: the other way around, from what one sees to the hill, or to the temperature that is needed.
    if (r.chance(0.5)) {
      const seen = round(warmed(E, T1, T2), 2), H = (Math.log(seen) * K) / (1 / T1 - 1 / T2), inv = 1 / T1 - 1 / T2;
      if (seen < 1.6) return null;
      return {
        question: `Somebody measures: ${thing.charAt(0).toLowerCase()}${thing.slice(1)} goes ${times(seen)} as fast at ${num(t2)} °C as at ${t1} °C. How high is the hill that sets the pace, in eV? (k = 8.617 × 10⁻⁵ eV per kelvin)`,
        right: { value: H, why: `The exponents must differ by ln ${num(seen)} = ${num(Math.log(seen))}. That is H/k × (1/${T1} − 1/${T2}), which gives H = ${num(H)} eV.` },
        wrong: [
          { value: (seen * K) / inv, why: `You used the factor ${num(seen)} itself. What belongs there is its exponent, ln ${num(seen)} = ${num(Math.log(seen))}.`, mistake: "factor-for-exponent", work: [`${num(seen)} × 8.617 × 10⁻⁵ / (${num(inv)}) = ${num((seen * K) / inv)} eV`] },
          { value: (Math.log10(seen) * K) / inv, why: "You counted in powers of ten. The law counts in powers of e, and one power of ten is 2.3 of those. So take ln.", mistake: "stopped-early", work: [`log ${num(seen)} = ${num(Math.log10(seen))}`, `H = ${num((Math.log10(seen) * K) / inv)} eV`] },
          { value: ((seen - 1) * K) / inv, why: `You let the growth of ${num(seen - 1)} stand for the exponent. That works only for very small changes.`, mistake: "average-decides", work: [`${num(seen)} − 1 = ${num(seen - 1)}`, `H = ${num(((seen - 1) * K) / inv)} eV`] },
        ],
        typed: { unit: "eV", hint: "What must the exponents differ by, to give this factor? Use ln. Then write the difference as H/k × (1/T₁ − 1/T₂)." },
        solution: [
          "The speed goes as e^(−H/(k T)). The ratio of two speeds is e to the power H/k × (1/T₁ − 1/T₂).",
          `This ratio is ${num(seen)}, so the exponent is ln ${num(seen)} = ${num(Math.log(seen))}.`,
          `With ${T1} and ${T2} kelvin the bracket is 1/${T1} − 1/${T2} = ${num(inv)} per kelvin.`,
          `So H = ${num(Math.log(seen))} × 8.617 × 10⁻⁵ / (${num(inv)}) = ${num(H)} eV.`,
        ],
        sense: "Hills of about half an eV to one eV are usual for what happens in kitchens and gardens. Without looking at a single molecule, a clock and a thermometer have measured one.",
        proof: () => solve((h) => warmed(h, T1, T2, 400) - seen, 0.05, 3),
      };
    }
    const faster = r.pick([2, 3, 4, 5]), need = 1 / (1 / T1 - (K * Math.log(faster)) / E), c = need - 273;
    if (c > high + 5 || c < t1 + 6) return null;
    const plain = t1 * faster, fast = ["", "", "twice", "three times", "four times", "five times"][faster], tens = t1 + 10 * faster;
    return {
      question: `${thing} has to cross a hill of ${num(E)} eV. At what temperature, in °C, does it go ${fast} as fast as at ${t1} °C? (k = 8.617 × 10⁻⁵ eV per kelvin)`,
      right: { value: c, why: `The exponent must fall by ln ${faster} = ${num(Math.log(faster))}, from ${num(E / (K * T1), 4)} to ${num(E / (K * T1) - Math.log(faster), 4)}. That happens at ${num(need, 4)} K, or ${num(c)} °C.` },
      wrong: [
        { value: need, why: "That is the temperature in kelvin. The question asks for Celsius, so take off 273.", mistake: "celsius", work: [`T = ${num(need, 4)}`] },
        { value: plain, why: `You took ${faster} times the Celsius number. A small rise is enough, because the lucky ones multiply so fast.`, mistake: "average-decides", work: [`${faster} × ${t1} = ${plain}`] },
        { value: tens, why: "You gave ten degrees for each unit of the factor. Equal steps of temperature multiply the speed, so count the doublings instead.", mistake: "steps-added", work: [`${t1} + ${faster} × 10 = ${tens}`] },
        { value: 1 / (1 / T1 - (K * faster) / E) - 273, why: `You took ${faster} off the exponent. It must fall by ln ${faster} = ${num(Math.log(faster))}.`, mistake: "factor-for-exponent", work: [`${num(E / (K * T1), 4)} − ${faster} = ${num(E / (K * T1) - faster, 4)}`] },
      ].filter((w) => w.value > 0),
      typed: { unit: "°C", hint: `By how much must the exponent H/(k T) fall, so that e^x grows ${faster} times?` },
      solution: [
        `At ${t1} °C, or ${T1} K, the exponent H/(k T) is ${num(E)} / (8.617 × 10⁻⁵ × ${T1}) = ${num(E / (K * T1), 4)}.`,
        `To go ${fast} as fast it must be smaller by ln ${faster} = ${num(Math.log(faster))}: ${num(E / (K * T1) - Math.log(faster), 4)}.`,
        `So T = ${num(E)} / (8.617 × 10⁻⁵ × ${num(E / (K * T1) - Math.log(faster), 4)}) = ${num(need, 4)} K.`,
        `Take off 273: ${num(c)} °C.`,
      ],
      sense: `Only ${num(c - t1, 2)} degrees more, and it goes ${fast} as fast.`,
      proof: () => solve((T) => warmed(E, T1, T, 300) - faster, T1 + 0.5, T1 + 200) - 273,
    };
  },
};

/** Hot wires: what they are made of, the cost W of one electron in eV, and the temperatures at which they are used. */
const WIRES = [["a tungsten wire", 4.5, [2000, 2800]], ["a tantalum wire", 4.2, [1900, 2500]], ["a tungsten wire with a little thorium in it", 2.6, [1600, 2000]], ["a tip of lanthanum boride", 2.7, [1500, 1900]], ["a nickel tube with an oxide coat", 1.2, [900, 1150]]] as const;

const hotWire: Idea = {
  id: "hot-wire", name: "Electrons that boil off",
  spot: "A wire glows in a vacuum and gives off electrons. The question is how large the current is, what changes it, or how many get up to a negative plate.",
  teach: [
    "Think of a popcorn machine with a scoop beside it. The heat decides how much pops out each minute. The scoop decides only how much of it you catch. Once you catch everything, a larger scoop gives you nothing more. The hot wire is the machine, and the positive plate is the scoop.",
    "So there are two separate questions. How many electrons come out? That is evaporation, with W for the metal: the number goes as e^(−W/(k T)). For tungsten at 2,500 K the exponent is about 21, and a hundred degrees more bring out more than twice as many.",
    "And how many of them arrive? If the plate is positive, all of them, once the voltage is high enough to clear away the crowd in front of the wire. If the plate is negative, they have to run uphill. A hill of 1 volt costs one electron 1 eV. Only those who happen to have that much get up, and their share is e^(−1 eV/(k T)).",
    "Both are the same law with two different hills, one at the skin of the metal and one in the empty space behind it. Two hills after each other add up in the exponent.",
  ],
  plan: [
    "Ask which one is meant: how many leave the wire, or how many get to the plate.",
    "Leaving: compare W/(k T) for the two temperatures, and take e to the power of the difference.",
    "A positive plate that already catches all of them cannot bring more, whatever its voltage.",
    "A negative plate is a hill: the share e^(−q × voltage/(k T)) gets up.",
    "Hill after hill: the exponents add, so the shares multiply.",
  ],
  say: {
    ask: "Why does a radio tube need a glowing wire inside, and why does more voltage not help beyond some point?",
    points: ["In cold metal hardly any electron has the energy to get out", "Heat gives a few of them enough, and their number rises very sharply", "The plate can only collect what comes out", "To get more, one has to heat the wire more"],
    model: "The electrons are held in the metal as water molecules are held in water. Getting out costs far more than kT, so in the cold none come out, and in the heat a few do. The voltage on the plate sweeps them across. But when it already sweeps up every one of them, more voltage cannot find any others. Only a hotter wire gives more.",
  },
  step: "Electrons boiling off a wire",
  make: (r, level): Made | null => {
    if (level === 1) {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [T, V] = r.pick([[1000, 0.2], [1500, 0.3], [2000, 0.4], [2500, 0.5], [3000, 0.6]] as const), n = r.pick([2, 3, 4, 5]), all = 10 ** n;
        return {
          question: `A wire glows at ${num(T)} K, and a plate beside it is negative. At ${V} volts below the wire, one electron in ten still gets to the plate. The plate is now put at ${some(V * n, "volts")} below the wire. One electron in how many gets there?`,
          right: { value: all, why: `${some(V * n, "volts")} ${V * n === 1 ? "is" : "are"} ${n} hills of ${V} volts after each other, and each lets one in ten through: ${Array(n).fill(10).join(" × ")} = ${num(all)}.` },
          wrong: [
            { value: 10 * n, why: `You multiplied by ${n}. But of the tenth that gets over the first hill, only a tenth gets over the next.`, mistake: "steps-added", work: [`${n} × 10 = ${10 * n}`] },
            { value: n, why: `${n} is the number of hills. Each of them lets only one in ten through.`, mistake: "stopped-early", work: [`${num(V * n)} / ${V} = ${n}`] },
            { value: 10, why: "The hill is higher now. One in ten was for the low one.", mistake: "stopped-early", work: ["Still one in 10"] },
          ],
          typed: { unit: "electrons", hint: `Think of ${n} hills of ${V} volts, one behind the other.` },
          solution: [`A hill of ${some(V * n, "volts")} is ${n} times as high as one of ${V} volts.`, `Each piece of ${V} volts lets through a tenth of those that got so far.`, `So one in ${Array(n).fill(10).join(" × ")} = ${num(all)} gets up.`],
          sense: "A few times kT is a low hill, and ten times as much is nearly a wall.",
          proof: () => 1 / climbed(n * Math.LN10, 1),
        };
      }
      if (kind === 1) {
        const T = r.pick([1000, 1200, 1500, 1800, 2000, 2200, 2500, 2800]), kT = round(K * T, 3), V = r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8]), share = 100 * Math.exp(-V / kT);
        if (V / kT < 0.6 || V / kT > 4.5) return null;
        return {
          question: `A wire is so hot that kT is ${num(kT)} eV. The plate beside it is ${V} volts below the wire, so each electron has to climb a hill of ${V} eV. What percent of the electrons that come toward it get up?`,
          right: { value: share, why: `e^(−${V} / ${num(kT)}) = e^(−${num(V / kT)}) = ${num(share / 100)}.` },
          wrong: [
            { value: 100 - share, why: "That is the share that has to turn around. The question is about those who get up.", mistake: "stopped-early", work: [`100 − ${num(share)} = ${num(100 - share)}`] },
            { value: (100 * kT) / V, why: "You compared kT with the hill as plain numbers. The share is an exponential.", mistake: "average-decides", work: [`${num(kT)} / ${V} = ${num(kT / V)}`] },
            { value: (100 * V) / kT, why: `${num(V / kT)} is how many times kT the hill is. That belongs in the exponent, with a minus sign.`, mistake: "factor-for-exponent", work: [`${V} / ${num(kT)} = ${num(V / kT)}`] },
          ].filter((w) => w.value !== 100),
          typed: { unit: "%", hint: "The share that gets up a hill of energy E is e^(−E/(k T))." },
          solution: [`The hill costs ${V} eV, and kT is ${num(kT)} eV. So it is ${V} / ${num(kT)} = ${num(V / kT)} times kT high.`, `The share that gets up is e^(−${num(V / kT)}) = ${num(share / 100)}, or ${num(share)} percent.`],
          sense: "It is just like the air above the ground: the higher the hill, the thinner the crowd on top.",
          proof: () => 100 * climbed(V, kT),
        };
      }
      const I = r.pick([2, 3, 4, 5, 6, 8, 12, 20]), f = r.pick([1.5, 2, 3, 4, 5]), V = r.pick([80, 100, 120, 200]), [wire] = r.pick(WIRES);
      return {
        question: `In a vacuum ${wire} is kept at a steady glow and gives off electrons. A plate at ${V} volts catches every one of them, and the current is ${I} mA. What is the current when the plate is put at ${num(V * f)} volts?`,
        right: { value: I, why: "All the electrons that boil off are caught already. The wire is as hot as before, so there are no more of them." },
        wrong: [
          { value: I * f, why: `That would be so with a plain resistor. Here the wire gives off only ${I} mA, however hard the plate pulls.`, mistake: "wrong-bottleneck", work: [`${num(V * f)} / ${V} = ${f}`, `${f} × ${I} mA = ${num(I * f)} mA`] },
          { value: I / f, why: "A stronger pull does not chase electrons back into the wire. They only arrive with more speed.", mistake: "upside-down", work: [`${I} mA / ${f} = ${num(I / f)} mA`] },
          { value: I * f * f, why: "That is how the heat in a plain resistor grows with the voltage. The current here is set by the hot wire alone.", mistake: "wrong-bottleneck", work: [`${f}² × ${I} mA = ${num(I * f * f)} mA`] },
        ],
        typed: { unit: "mA", hint: "Who decides how many electrons there are to be caught, the wire or the plate?" },
        solution: ["The current counts how many electrons cross in a second, not how fast each one flies.", `At ${V} volts every electron that comes out is already caught.`, `The wire is just as hot at ${num(V * f)} volts, so just as many come out: ${I} mA.`],
        sense: "To get more current you turn up the heating of the wire, not the voltage of the plate.",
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
        question: `It costs ${W} eV to pull one electron out of ${wire}. ${cool ? `The heating is turned down a little, and the glow cools from ${num(T2)} to ${num(T1)} K. How many times as many electrons come out afterward as before?` : `How many times as many electrons come out at ${num(T2)} K as at ${num(T1)} K?`} Count only the exponential. (k = 8.617 × 10⁻⁵ eV per kelvin)`,
        right: { value, why: `W/(k T) is ${num(x1, 5)} at ${num(T1)} K and ${num(x2, 5)} at ${num(T2)} K. The difference is ${num(d)}, and e^${cool ? `(−${num(d)})` : num(d)} = ${num(value)}.` },
        wrong: [
          { value: cool ? T1 / T2 : T2 / T1, why: "That is the ratio of the temperatures. The electrons that get out are the rare ones, and their number changes far more.", mistake: "average-decides", work: [cool ? `${num(T1)} / ${num(T2)} = ${num(T1 / T2)}` : `${num(T2)} / ${num(T1)} = ${num(T2 / T1)}`] },
          { value: d, why: `${num(d)} is the difference of the exponents. The factor is e to ${cool ? "minus " : ""}this power.`, mistake: "factor-for-exponent", work: [`${num(x1, 5)} − ${num(x2, 5)} = ${num(d)}`] },
          { value: 1 / value, why: cool ? "A cooler wire gives off fewer electrons, so the answer must be below 1." : "A hotter wire gives off more electrons, so the answer must be above 1.", mistake: "upside-down", work: [`e^${cool ? num(d) : `(−${num(d)})`} = ${num(1 / value)}`] },
          { value: 1, why: "The voltage of the plate would make no difference, if it catches all of them. But the heat of the wire does.", mistake: "wrong-bottleneck", work: ["The plate catches all of them in both cases."] },
        ],
        typed: { unit: "times", hint: "Work out W/(k T) at both temperatures. The factor is e to the power of the difference." },
        solution: [
          "The number that comes out goes as e^(−W/(k T)), just as with water.",
          `At ${num(T1)} K kT is ${num(K * T1, 4)} eV, and W/(k T) = ${num(x1, 5)}.`,
          `At ${num(T2)} K kT is ${num(K * T2, 4)} eV, and W/(k T) = ${num(x2, 5)}.`,
          `The difference is ${num(d)}, and the ${cool ? "cooler" : "hotter"} wire gives ${cool ? "less" : "more"}: e^${cool ? `(−${num(d)})` : num(d)} = ${num(value)}.`,
        ],
        sense: `The temperature changes by only ${num((100 * (T2 - T1)) / T1, 2)} percent. This is why the heating has to be kept very steady.`,
        proof: () => (cool ? 1 / warmed(W, T1, T2) : warmed(W, T1, T2)),
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const T = 50 * r.int(18, 56), V1 = r.pick([0.2, 0.3, 0.4, 0.5]), dV = r.pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.6]), first = r.pick([20, 40, 50, 60, 80]), ratio = Math.exp(dV / (K * T)), second = round(first / ratio, 3), exact = dV / (K * Math.log(first / second)), V2 = V1 + dV;
      if (ratio < 2.5 || ratio > 40) return null;
      return {
        question: `Nobody can put a thermometer on a glowing wire in a glass tube. But the electrons tell. With the plate at ${V1} volts below the wire, ${first} microamperes arrive. At ${some(V2, "volts")} below it, only ${num(second)} microamperes arrive. How hot is the wire, in kelvin? (k = 8.617 × 10⁻⁵ eV per kelvin)`,
        right: { value: exact, why: `${num(dV)} volts more cut the current to 1/${num(first / second)}. So ${num(dV)} / (k T) = ln ${num(first / second)} = ${num(Math.log(first / second))}, and T = ${num(exact)} K.` },
        wrong: [
          { value: V2 / (K * Math.log(first / second)), why: `You used the whole hill of ${some(V2, "volts")}. But the first ${V1} volts had already done their part when ${first} microamperes arrived.`, mistake: "one-of-two", work: [`${num(V2)} / (8.617 × 10⁻⁵ × ${num(Math.log(first / second))}) = ${num(V2 / (K * Math.log(first / second)))} K`] },
          { value: dV / (K * (first / second)), why: `You put the factor ${num(first / second)} where its exponent belongs. Take ln of it first.`, mistake: "factor-for-exponent", work: [`${num(dV)} / (8.617 × 10⁻⁵ × ${num(first / second)}) = ${num(dV / (K * (first / second)))} K`] },
          { value: dV / (K * Math.log10(first / second)), why: "You counted in powers of ten. The law counts in powers of e, and one power of ten is 2.3 of those. So take ln.", mistake: "stopped-early", work: [`log ${num(first / second)} = ${num(Math.log10(first / second))}`, `T = ${num(dV / (K * Math.log10(first / second)))} K`] },
          { value: dV / K, why: "That is the temperature at which kT is as large as the step of the hill. But the current has fallen by another factor than e.", mistake: "price-must-be-paid", work: [`${num(dV)} / (8.617 × 10⁻⁵) = ${num(dV / K)} K`] },
        ],
        typed: { unit: "K", hint: `The step from ${V1} to ${some(V2, "volts")} is a hill of its own. What share gets over it, and what does that say about kT?` },
        solution: [
          `The share that gets up a hill of E is e^(−E/(k T)). From ${V1} to ${some(V2, "volts")} the hill grows by ${num(dV)} eV.`,
          `The current falls from ${first} to ${num(second)}, by a factor of ${num(first / second)}.`,
          `So e^(${num(dV)}/(k T)) = ${num(first / second)}, which means ${num(dV)}/(k T) = ln ${num(first / second)} = ${num(Math.log(first / second))}.`,
          `kT = ${num(dV / Math.log(first / second))} eV, and T = ${num(dV / Math.log(first / second))} / (8.617 × 10⁻⁵) = ${num(exact)} K.`,
        ],
        sense: `At this heat it glows ${T < 1300 ? "red to orange" : T < 2000 ? "yellow" : "nearly white"}. You need neither W nor the size of the wire for this.`,
        proof: () => solve((q) => climbed(dV, K * q, 1500) - second / first, 300, 8000),
      };
    }
    if (kind === 1) {
      const V = r.pick([0.2, 0.3, 0.4, 0.5, 0.6]), y = round(V / (K * T2), 4), e = round(x1 - x2 - y, 3), value = Math.exp(e), gain = Math.exp(x1 - x2), loss = Math.exp(-y);
      return {
        question: `One electron costs ${W} eV to get out of ${wire}. It glows at ${num(T1)} K, and a positive plate catches all that come out. Then two things are changed: it is heated to ${num(T2)} K, and the plate is put ${V} volts below it. How many times as large as the old current is the new one? Count only the exponentials. (k = 8.617 × 10⁻⁵ eV per kelvin)`,
        right: { value, why: `${num(gain)} times as many come out, but only the share ${num(loss)} of them gets up the ${V} volts. Together that is a factor of ${num(value)}.` },
        wrong: [
          { value: gain, why: "That is only the gain from the heat. The electrons must now also climb up to the plate.", mistake: "one-of-two", work: [`e^(${num(x1, 5)} − ${num(x2, 5)}) = ${num(gain)}`] },
          { value: loss, why: "That is only the loss on the new hill. The hotter wire also gives off more electrons.", mistake: "one-of-two", work: [`e^(−${V} / ${num(K * T2, 4)}) = ${num(loss)}`] },
          { value: gain + loss, why: "Two hills after each other multiply their shares. You added them.", mistake: "steps-added", work: [`${num(gain)} + ${num(loss)} = ${num(gain + loss)}`] },
          { value: gain / loss, why: "The climb to the plate makes the current smaller, so its factor must be below 1.", mistake: "upside-down", work: [`${num(gain)} / ${par(loss)} = ${num(gain / loss)}`] },
        ],
        typed: { unit: "times", hint: "Two separate factors: how many more come out, and what share of them gets up to the plate." },
        solution: [
          `Coming out: W/(k T) falls from ${num(x1, 5)} to ${num(x2, 5)}. So ${num(gain)} times as many come out.`,
          `Getting up: the hill of ${V} eV is ${V} / ${num(K * T2, 4)} = ${num(y, 4)} times kT high, at the new temperature. The share e^(−${num(y, 4)}) = ${num(loss)} gets up.`,
          `Both together: ${num(gain)} × ${num(loss)} = ${num(value)}.`,
        ],
        sense: value > 1 ? "The heat has won, though the plate now pushes back." : "The hill has won, though the heat now brings out more electrons.",
        proof: () => warmed(W, T1, T2) * climbed(V, K * T2),
      };
    }
    const [other, W2] = r.pick(WIRES.filter((w) => w[0] !== wire)), T = (T1 * W2) / W;
    if (T > 3300 || T < 450 || Math.abs(W2 / W - 1) < 0.15) return null;
    return {
      question: `At ${num(T1)} K a certain share of the electrons that run against the skin of ${wire} get out. Each has to pay ${W} eV. At what temperature does the same share get out of ${other}, where the price is ${W2} eV?`,
      right: { value: T, why: `The share is e^(−W/(k T)), so W/T must be the same: ${W2} / T = ${W} / ${num(T1)}, and T = ${num(T)} K.` },
      wrong: [
        { value: T1, why: "At the same temperature the shares would differ enormously, because the prices do.", mistake: "one-of-two", work: ["The same share, so the same temperature"] },
        { value: (T1 * W) / W2, why: `${W2 < W ? "The lower price needs less heat" : "The higher price needs more heat"}. Your fraction is turned over.`, mistake: "upside-down", work: [`${num(T1)} × ${W} / ${W2} = ${num((T1 * W) / W2)} K`] },
        { value: W2 / K, why: "That is where kT itself is as large as the price. Every metal would have boiled away long before. Only a tiny share has to get out.", mistake: "price-must-be-paid", work: [`${W2} / (8.617 × 10⁻⁵) = ${num(W2 / K)} K`] },
      ],
      typed: { unit: "K", hint: "The share depends only on W/(k T). When is this number the same for both?" },
      solution: ["The share that has enough energy is e^(−W/(k T)).", "It is the same when W/(k T) is the same. k is the same anyway, so W/T has to be.", `${W2} / T = ${W} / ${num(T1)}, so T = ${num(T1)} × ${W2} / ${W} = ${num(T)} K.`],
      sense: W2 < W ? "A lower price saves a lot of heat. That is why tubes got wires with special coats, which hardly glow." : "The higher price needs a much hotter wire. Only metals that melt very late can stand that.",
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
  id: "torn-apart", name: "Pieces times pieces over whole",
  spot: "Something comes apart and joins again, atoms or molecules, and is in balance. The question is how many are apart when the density, the amounts or the temperature change.",
  teach: [
    "Picture a big hall full of dancing couples. Now and then a couple parts, and now and then two singles bump into each other and become a couple. How many couples part each minute? That goes with the number of couples. How many form? That goes with the number of single men times the number of single women, because one of each has to meet.",
    "In balance the two are equal. So singles times singles is in proportion to couples, and the ratio singles × singles / couples is a fixed number. Only the mood of the evening can change it, and for atoms the mood is the temperature. That is n₁ n₂/n₃.",
    "Now make the hall a hundred times as large, with the same people in it. Couples part as easily as before, but a single now has to look a hundred times as long. So the singles pile up. When there are ten times as many, ten times as many are looking, and each needs only a tenth of the new time. 10 × 10 = 100, and the balance is back.",
    "So a hundred times the room gives ten times the share. The square root appears whenever one thing breaks into two pieces that must find each other again.",
  ],
  see: {
    demo: { plot: "ionized" },
    guess: "Read off the share at 6,000 K with a density of 20 on the first slider. Then set the slider to 18, so 100 times thinner. If the share went evenly with the room, it would grow 100 times. What do you expect?",
    saw: "It grows from 0.64 to 6.3 percent, about ten times. That is the square root of 100. Go on to 16 and it is 47 percent, not 63. By now so many are apart already that the whole ones are getting fewer, and that slows the growth.",
  },
  plan: [
    "Write down the rule: pieces × pieces / whole ones is fixed as long as the temperature is.",
    "Express each number by the share x and the density n: pieces are x n, and whole ones (1 − x) n.",
    "If few are apart, 1 − x is nearly 1, and x² n stays the same.",
    "Solve for x. A square root appears.",
    "Check: a thinner gas must be more apart, a hotter one as well.",
  ],
  say: {
    ask: "Why does a hot gas come apart more when you only give it more room, without heating it?",
    points: ["An atom loses its electron just as easily in a thin gas", "But the free electron meets an ion more seldom", "So fewer atoms are put together again", "The share that is apart grows until the two are equal again, as the square root of the room"],
    model: "How easily an atom comes apart does not depend on its neighbors. But to become whole again, an electron has to find an ion, and in a thin gas that takes longer. So for a while more come apart than are put together. The share of free ones grows until the meetings are as frequent as the partings again. With a hundred times the room it is ten times as large.",
  },
  step: "Atoms coming apart",
  before: { lesson: "statistical-mechanics", what: "Boltzmann's law, which says how many are in a place that costs more energy" },
  make: (r, level): Made | null => {
    if (level === 1) {
      if (r.chance(0.5)) {
        const ions = r.pick([12, 20, 24, 30, 36, 40, 48, 60]), f = r.pick([2, 3, 4, 5, 6, 10]), more = r.chance(0.6), now = more ? ions / f : ions * f, [atom] = r.pick(IONS.filter((i) => i[0] !== "cesium")), pow = `10${raised(r.int(14, 17))}`;
        return {
          question: `In a hot gas a few of the ${atom} atoms have lost an electron. There are ${ions} × ${pow} ${atom} ions in a cubic meter. Then ${more ? "cesium, which loses its electrons much more easily, is added" : "some cesium in it, which loses its electrons much more easily, is taken out"}, and the number of free electrons ${more ? `becomes ${times(f)} as large` : `falls to 1/${f}`}. The temperature stays the same. How many ${atom} ions are there in a cubic meter now?`,
          right: { value: now, why: `Electrons × ions / atoms stays the same, and the atoms are nearly as many as before. ${more ? `${capital(times(f))} as many electrons means 1/${f} of` : `${f} times fewer electrons means ${times(f)}`} the ions: ${num(now)}.` },
          wrong: [
            { value: ions, why: `The ${atom} ions do notice it. They now meet an electron ${more ? `${times(f)} as often` : `${f} times less often`}.`, mistake: "one-of-two", work: [`Nothing was done to the ${atom}, so still ${ions}`] },
            { value: more ? ions * f : ions / f, why: more ? "With more electrons around, more ions are caught. So there are fewer of them and not more." : "With fewer electrons around, an ion is caught less often. So there are more of them and not fewer.", mistake: "upside-down", work: [more ? `${ions} × ${f} = ${ions * f}` : `${ions} / ${f} = ${num(ions / f)}`] },
          ],
          typed: { unit: `× ${pow}`, hint: "Electrons times ions, divided by whole atoms, is fixed at a fixed temperature." },
          solution: [`At one temperature n₁ n₂/n₃ is a fixed number. The whole atoms n₃ hardly change, for only a few are apart.`, `The electrons n₁ ${more ? `have become ${times(f)} as many` : `have fallen to 1/${f}`}. So the ions n₂ must ${more ? `fall to 1/${f}` : `become ${times(f)} as many`}: ${ions} ${more ? "/" : "×"} ${f} = ${num(now)}.`],
          sense: more ? "Astronomers know this well: a trace of a metal that gives electrons easily keeps the other atoms whole." : "With fewer electrons around, an ion waits longer for one. So more ions stay ions.",
          // Another way: let the ions catch electrons and the atoms part until the number of ions stands still.
          proof: () => { const e = more ? f : 1 / f; let n = ions; for (let i = 0; i < 4000; i++) n += (0.05 / e) * (ions - e * n); return n; },
        };
      }
      const [X, Y, XY] = r.pick([["iodine atoms of the light kind", "iodine atoms of the heavy kind", "mixed pairs"], ["X", "Y", "XY"], ["sodium ions", "free electrons", "sodium atoms"], ["free places on a filter", "gas molecules", "filled places"]] as const);
      const a = r.int(2, 9), b = r.int(2, 9), c = r.pick([2, 3, 4, 5, 6, 8, 10, 12]), a2 = r.int(2, 12), c2 = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), S = (a * b) / c, b2 = (S * c2) / a2;
      if (a2 === a || c2 === c || !Number.isInteger(b2 * 2) || b2 > 60 || b2 < 1 || Math.abs(b2 - b) < 0.5) return null;
      return {
        question: `In balance a small volume holds ${a} ${X}, ${b} ${Y} and ${c} ${XY}, all counted in billions. Another volume of the same size and temperature is also in balance. It holds ${a2} billion ${X} and ${c2} billion ${XY}. How many billion ${Y} are in it?`,
        right: { value: b2, why: `Pieces × pieces / whole is ${a} × ${b} / ${c} = ${num(S)} in both. So ${a2} × n / ${c2} = ${num(S)}, and n = ${num(b2)}.` },
        wrong: [
          { value: b, why: `That was the number in the first volume. Here there are ${a2 > a ? "more" : "fewer"} ${X}, and another number of ${XY}, so it has to be different.`, mistake: "one-of-two", work: [`Same temperature, so still ${b}`] },
          { value: (a2 * c) / (c2 * b) * a, why: "One of the ratios is turned over. Put your number into pieces × pieces / whole, and see whether it gives the same as in the first volume.", mistake: "upside-down", work: [`${a} × ${a2} × ${c} / (${b} × ${c2}) = ${num((a * a2 * c) / (b * c2))}`] },
          { value: Math.abs(a + b - c + c2 - a2), why: "You kept sums and differences the same. But it is the product of the pieces, divided by the whole ones, that stays.", mistake: "steps-added", work: [`${a} + ${b} − ${c} = ${num(a + b - c)}`, `${num(a + b - c)} + ${c2} − ${a2} = ${num(a + b - c + c2 - a2)}`] },
          { value: S, why: `${num(S)} is the fixed ratio. From it you still have to find the number of ${Y}.`, mistake: "stopped-early", work: [`${a} × ${b} / ${c} = ${num(S)}`] },
        ].filter((w) => w.value > 0),
        typed: { unit: "billion", hint: "Work out pieces × pieces / whole for the first volume. It is the same in the second." },
        solution: ["The volumes have the same temperature, so pieces × pieces / whole is the same number in both.", `First volume: ${a} × ${b} / ${c} = ${num(S)}.`, `Second volume: ${a2} × n / ${c2} = ${num(S)}, so n = ${num(S)} × ${c2} / ${a2} = ${num(b2)}.`],
        sense: "This one rule holds for atoms that lose electrons, for chemistry, and even for places that are filled and emptied.",
        proof: () => solve((n) => a2 * n * (c / (a * b)) - c2, 0, 5000),
      };
    }
    if (level === 2) {
      const D = r.pick([4, 9, 10, 16, 25, 50, 100, 400, 1000, 10000]), thin = r.chance(0.65), root = Math.sqrt(D), [atom, , [low, high]] = r.pick(IONS), T = low + 100 * r.int(0, (high - low) / 100), x = r.pick([0.02, 0.03, 0.05, 0.1, 0.2]), kind = r.int(0, 2);
      const act = thin ? `The gas is thinned to 1/${num(D)} of its density` : `The gas is squeezed until it is ${num(D)} times as dense`;
      const start = `At ${num(T)} K only a small share of the ${atom} atoms in a gas have lost an electron, and nothing else in it gives any.`;
      const same = "When few are apart, the whole atoms are nearly all of them, so x² n has to stay the same.";
      if (kind === 0) {
        const value = thin ? root : 1 / root;
        return {
          question: `${start} ${act}, at the same temperature. How many times as large does the share become?`,
          right: { value, why: `x² n stays the same. The density n is ${thin ? `${num(D)} times smaller, so x² is ${num(D)} times larger` : `${num(D)} times larger, so x² is ${num(D)} times smaller`}, and x changes by the root, ${num(root)}.` },
          wrong: [
            { value: thin ? D : 1 / D, why: "Take the root. An electron must meet an ion, and the share counts for both of them.", mistake: "lost-root", work: [`Density ${thin ? "1/" + num(D) : num(D) + " times"}, share ${thin ? num(D) + " times" : "1/" + num(D)}`] },
            { value: 1, why: "The temperature decides how easily an atom comes apart. But how often the pieces meet again depends on the density.", mistake: "one-of-two", work: ["Same temperature, same share"] },
            { value: 1 / value, why: thin ? "In a thinner gas the pieces meet more seldom, so more stay apart." : "In a denser gas the pieces meet more often, so fewer stay apart.", mistake: "upside-down", work: [`${thin ? `1/√${num(D)}` : `√${num(D)}`} = ${num(1 / value)}`] },
          ],
          typed: { unit: "times", hint: "Call the share x and the density n. Electrons and ions are both x n, the whole atoms nearly n. What stays the same?" },
          solution: ["Electrons and ions are x n each, and the whole atoms are nearly n. So n₁ n₂/n₃ is x n × x n / n = x² n.", "At a fixed temperature this does not change.", `n becomes ${thin ? `1/${num(D)}` : `${num(D)} times as large`}. So x² becomes ${thin ? `${num(D)} times as large` : `1/${num(D)}`}, and x becomes ${thin ? `√${num(D)} = ${num(root)} times as large` : `1/√${num(D)} = ${num(1 / root)} times as large`}.`],
          sense: thin ? "Thinner means more apart, because the pieces have more room to get lost in." : "Denser means more whole, because the pieces find each other sooner.",
          proof: () => settled(1e-8, thin ? 1 / D : D) / settled(1e-8, 1),
        };
      }
      if (kind === 1) {
        const share = thin ? x * root : x / root;
        if (share > 2.1) return null;
        return {
          question: `At ${num(T)} K ${x} percent of the ${atom} atoms in a gas have lost an electron, and nothing else in it gives any. ${act}, at the same temperature. What percent have lost one now?`,
          right: { value: share, why: `x² n stays the same, so the share ${thin ? "grows" : "falls"} by √${num(D)} = ${num(root)}: ${x} ${thin ? "×" : "/"} ${num(root)} = ${num(share)} percent.` },
          wrong: [
            { value: thin ? x * D : x / D, why: `You used ${num(D)} itself. The share stands in the rule twice, so take the root.`, mistake: "lost-root", work: [`${x} ${thin ? "×" : "/"} ${num(D)} = ${num(thin ? x * D : x / D)}`] },
            { value: x, why: "Atoms come apart as easily as before, that is true. But the pieces now meet at another rate.", mistake: "one-of-two", work: ["Same temperature, same share"] },
            { value: thin ? x / root : x * root, why: thin ? "In a thinner gas the pieces meet more seldom, so more stay apart, not fewer." : "In a denser gas the pieces meet more often, so fewer stay apart, not more.", mistake: "upside-down", work: [`${x} ${thin ? "/" : "×"} ${num(root)} = ${num(thin ? x / root : x * root)}`] },
          ].filter((w) => w.value <= 100),
          typed: { unit: "%", hint: "Which combination of the share x and the density n stays the same, when only few are apart?" },
          solution: [same, `The density is now ${thin ? `1/${num(D)}` : `${num(D)} times`} what it was, so x² must be ${thin ? `${num(D)} times as large` : `1/${num(D)} of what it was`}.`, `x changes by the root, √${num(D)} = ${num(root)}: ${x} ${thin ? "×" : "/"} ${num(root)} = ${num(share)} percent.`],
          sense: "It is still a small share, so treating nearly all atoms as whole was fair.",
          proof: () => { const s = (x / 100) ** 2 / (1 - x / 100); return 100 * settled(s, thin ? 1 / D : D); },
        };
      }
      const value = thin ? 1 / root : root;
      return {
        question: `${start} ${act}, at the same temperature. How many times as many free electrons are there in each cubic meter as before?`,
        right: { value, why: `The electrons are x n. The density n becomes ${thin ? `1/${num(D)}` : `${num(D)} times as large`}, and the share x ${thin ? `${num(root)} times as large` : `1/${num(root)}`}. Together that is ${num(value)}.` },
        wrong: [
          { value: thin ? 1 / D : D, why: `That is how the atoms change. But of these atoms ${thin ? "more" : "fewer"} are apart now.`, mistake: "one-of-two", work: [`${thin ? "1/" + num(D) : num(D) + " times"} the atoms, ${thin ? "1/" + num(D) : num(D) + " times"} the electrons`] },
          { value: 1 / value, why: "That is how the share of atoms changes. In each cubic meter there is also another number of atoms.", mistake: "stopped-early", work: [`x becomes ${thin ? `√${num(D)}` : `1/√${num(D)}`} = ${num(1 / value)} times as large`] },
          { value: 1, why: "The rule keeps electrons × ions / atoms the same, and not the electrons alone. The atoms have changed.", mistake: "one-of-two", work: ["Only the temperature decides"] },
        ],
        typed: { unit: "times", hint: "Electrons times ions is in proportion to the whole atoms. And electrons and ions are equally many." },
        solution: ["Electrons and ions are equally many, so n₁ × n₁ / n₃ is fixed by the temperature.", `The whole atoms n₃ are nearly all of them. They become ${thin ? `1/${num(D)}` : `${num(D)} times as many`} in each cubic meter.`, `So n₁ × n₁ changes by the same factor, and n₁ by its root: ${thin ? `1/√${num(D)}` : `√${num(D)}`} = ${num(value)}.`],
        sense: thin ? `Fewer electrons in each cubic meter, but still ${num(root)} times as many for each atom.` : "More electrons, but by less than the atoms grew. A larger part of them is caught now.",
        proof: () => { const n = thin ? 1 / D : D; return (n * settled(1e-8, n)) / settled(1e-8, 1); },
      };
    }
    if (r.chance(0.5)) {
      const p = r.int(15, 22), up = r.pick([1, 2, 3, 4, 5, 6, 8]), dn = r.pick([1, 2, 3, 4, 5, 6, 8]), q = up / dn, x = (-q + Math.sqrt(q * q + 4 * q)) / 2, pow = `10${raised(p)}`;
      if (q < 0.12 || q > 4) return null;
      const stuff = r.pick(["hydrogen", "sodium", "cesium", "potassium"]);
      const g = dn === 1 ? pow : `${dn} × ${pow}`, S = up === 1 ? pow : `${up} × ${pow}`;
      return {
        question: `In a hot gas of ${stuff} n₁ n₂/n₃ has the value ${S} for each cubic meter, at the present temperature. The gas holds ${g} ${stuff} atoms in a cubic meter, whole ones and ions together. What percent of them have lost their electron?`,
        right: { value: 100 * x, why: `With the share x the rule says x²/(1 − x) = ${up} / ${dn} = ${num(q)}. That is solved by x = ${num(x)}.` },
        wrong: [
          { value: 100 * Math.sqrt(q), why: "You took all the atoms for whole ones. That is fair only while few are apart. Here many are, so fewer whole ones are left.", mistake: "one-of-two", work: [`x² = ${num(q)}`, `x = ${num(Math.sqrt(q))}`] },
          { value: (100 * q) / (1 + q), why: "You wrote x/(1 − x), as if one piece came back by itself. Two pieces have to meet, so x counts squared.", mistake: "lost-root", work: [`x/(1 − x) = ${num(q)}`, `x = ${num(q / (1 + q))}`] },
          { value: 100 * (1 - x), why: "That is the share that is still whole. The question is about the others.", mistake: "stopped-early", work: [`1 − ${num(x)} = ${num(1 - x)}`] },
          { value: 100 * q, why: `You compared the two numbers directly. ${num(q)} is what x²/(1 − x) has to be, not x itself.`, mistake: "lost-root", work: [`${up} / ${dn} = ${num(q)}`] },
        ].filter((w) => w.value < 99.5),
        typed: { unit: "%", hint: "With n atoms in all, x n are electrons, x n are ions, and (1 − x) n are still whole. Put these into the rule." },
        solution: [
          "Let x be the share that is apart, and n all atoms together. Then n₁ = n₂ = x n, and n₃ = (1 − x) n.",
          `The rule becomes x² n/(1 − x) = ${S}. Divide by n: x²/(1 − x) = ${num(q)}.`,
          `So x² + ${q === 1 ? "" : `${num(q)} `}x − ${num(q)} = 0.`,
          `The solution above zero is x = (−${num(q)} + √(${num(q)}² + 4 × ${num(q)})) / 2 = ${num(x)}, or ${num(100 * x)} percent.`,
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
      question: `At ${num(T1)} K ${x0} percent of the ${atom} atoms in a gas have lost an electron. It costs ${W} eV. What percent have lost one at ${num(T2)} K, at the same density? Leave out the slow change of the room V. (k = 8.617 × 10⁻⁵ eV per kelvin)`,
      right: { value: x0 * f, why: `x² n goes as e^(−W/(k T)), which grows ${num(full)} times. So x grows by the root of that, ${num(f)} times.` },
      wrong: [
        { value: x0 * full, why: `${num(full)} times is how x² grows. For x itself take the root.`, mistake: "lost-root", work: [`e^${num(d)} = ${num(full)}`, `${x0} × ${num(full)} = ${num(x0 * full)}`] },
        { value: (x0 * T2) / T1, why: "You let the share grow like the temperature. It goes with an exponential, which grows far faster.", mistake: "average-decides", work: [`${num(T2)} / ${num(T1)} = ${num(T2 / T1)}`, `${x0} × ${num(T2 / T1)} = ${num((x0 * T2) / T1)}`] },
        { value: x0 * (d / 2), why: `${num(d / 2)} is the exponent. The factor is e to this power.`, mistake: "factor-for-exponent", work: [`${num(d)} / 2 = ${num(d / 2)}`, `${x0} × ${num(d / 2)} = ${num((x0 * d) / 2)}`] },
      ],
      typed: { unit: "%", hint: "First ask how n₁ n₂/n₃ grows. Then remember that the share stands in it squared." },
      solution: [
        `W/(k T) is ${num(a, 4)} at ${num(T1)} K and ${num(b, 4)} at ${num(T2)} K. The difference is ${num(d)}.`,
        `So n₁ n₂/n₃ grows by e^${num(d)} = ${num(full)}.`,
        "With few atoms apart this is x² n, and n stays the same. So x² grows by that factor.",
        `x grows by its root, √${num(full)} = ${num(f)}: ${x0} × ${num(f)} = ${num(x0 * f)} percent.`,
      ],
      sense: `The gas got only ${num((100 * (T2 - T1)) / T1, 2)} percent hotter. The share is still small, so the short form of the rule was fair.`,
      proof: () => { const s = (x0 / 100) ** 2 / (1 - x0 / 100); return 100 * settled(s * warmed(W, T1, T2), 1); },
    };
  },
};

const roomCases: Record<Level, (Case | ((r: Random) => Case))[]> = {
  1: [
    (r) => {
      const [atom, W, T, guess] = r.pick([["hydrogen", 13.6, 10000, "160,000"], ["sodium", 5.1, 4000, "60,000"], ["cesium", 3.9, 3000, "45,000"]] as const), kT = num(K * T, 2);
      return {
        question: `To pull an electron out of ${an(atom)} atom costs ${W} eV. In a thin gas at ${num(T)} degrees kT is only ${kT} eV, and yet most of the atoms have lost their electron. Why?`,
        right: ["Once out, an electron has so many free places that it seldom comes back", "Leaving is rare, but finding an ion again is rare as well. With enough room most of the electrons are out."],
        wrong: [[`The gas must really be at about ${guess} degrees, where kT is as large as the price`, "The average does not have to pay. A few pay by luck, and once they are out they stay out for a long time.", "price-must-be-paid"], ["Something besides the heat must tear at the atoms, such as a high voltage", "Heat alone is enough. The count of free places explains it, and Saha's formula gives the right share.", "first-suspect"]],
        solution: ["Two things compete: the price, which favors the atom, and the number of places, which favors freedom.", "The price makes one place at an ion worth many free places. But there are even more free places than that for each atom."],
        sense: "In the same way most people are not at home on a sunny Sunday. The home is cozier than any other place, but there are so many other places.",
        because: "Press the same gas together at the same temperature, and the atoms become whole again. So room must be what kept them apart.",
      };
    },
    (r) => {
      const [name, T] = r.pick([["A red star", 3000], ["A red star", 3300], ["An orange star", 4000], ["A deep red giant star", 3400]] as const);
      return {
        question: `${name} has a surface of ${num(T)} K. Its light shows only faint lines of hydrogen. What is the reason?`,
        right: ["Hardly any of its hydrogen atoms have a lifted electron", "Only atoms with a lifted electron make the visible lines. The first lift costs 10.2 eV. At this temperature almost no atom has that much."],
        wrong: [["There is hardly any hydrogen in it", "It is mostly hydrogen, like nearly all stars. But its atoms are in the state that makes no visible lines.", "faint-means-few"], ["Nearly all its hydrogen atoms have lost their electron", "That happens in very hot stars. This one is much too cool for it.", "upside-down"]],
        solution: ["The visible lines of hydrogen need atoms whose electron is on the second level.", `Lifting it there costs 10.2 eV, and at ${num(T)} K kT is ${num(K * T, 2)} eV. So hardly any atom is lifted, and the lines are faint.`],
        sense: "Such stars show other lines instead, of metals whose electrons are easily lifted.",
        because: "Heat the same gas to 9,000 K, and the lines come out strongly, without a single atom of hydrogen being added.",
      };
    },
    (r) => {
      const [name, T] = r.pick([["A blue star", 30000], ["A blue-white star", 25000], ["One of the hottest stars", 40000], ["A blue giant star", 35000]] as const);
      return {
        question: `${name} has a surface of about ${num(T)} K. Its light shows only faint lines of hydrogen. What is the reason?`,
        right: ["Nearly all its hydrogen atoms have lost their electron", "A bare nucleus has no electron that could jump, so it makes no lines. Only the few whole atoms still show."],
        wrong: [["There is hardly any hydrogen in it", "It is mostly hydrogen, like nearly all stars. But most of it is in pieces.", "faint-means-few"], ["It is too cool to lift the electrons of its hydrogen", "That is the reason in red stars. Here the electrons have not only been lifted but torn off.", "upside-down"]],
        solution: ["Lines of hydrogen come from atoms that still have their electron.", `At ${num(T)} K nearly all have lost it, though kT is only ${num(K * T, 2)} eV. So there is little left that can make lines.`],
        sense: "The same stars show lines of helium, which holds its electrons more tightly.",
        because: "Let the same gas cool to 9,000 K, and electrons and nuclei join again. Then the lines of hydrogen are strong.",
      };
    },
    (r) => {
      const [a, b] = r.pick([["Vega", "the Sun"], ["Sirius", "a yellow star nearby"], ["a white star", "a yellow star"], ["a white star", "a red star"]] as const);
      return {
        question: `${capital(a)} shows very strong lines of hydrogen, and ${b} shows much weaker ones. Both are made of nearly the same mixture. What is different?`,
        right: ["The temperature of the surface", "Heat decides how many of the hydrogen atoms are in the state that makes the visible lines."],
        wrong: [[`${capital(a)} must contain much more hydrogen after all`, "Both are mostly hydrogen. The lines count only atoms whose electron is lifted and not lost.", "faint-means-few"], ["The distance, since the lines get weaker on a long way", "All the light gets weaker on the way, the lines and what is between them alike. The pattern stays the same.", "first-suspect"]],
        solution: ["A line is as strong as the number of atoms that are in the right state for it.", "With the same mixture that number depends on the temperature. White stars have about 10,000 K, and that is the best temperature for hydrogen lines."],
        sense: "So the lines are a thermometer more than a list of what is in the star.",
        because: "The colors say the same without any lines: a white surface is hotter than a yellow or a red one.",
      };
    },
  ],
  2: [
    (r) => {
      const [a, b, c] = r.pick([[4000, 10000, 30000], [5000, 9500, 25000], [4500, 10000, 40000], [3500, 9000, 28000]] as const);
      return {
        question: `Imagine a star whose surface gets hotter and hotter, from ${num(a)} K past ${num(b)} K to ${num(c)} K. What happens to its visible lines of hydrogen?`,
        right: ["They get stronger and then weaker again", "First more and more electrons are lifted. Then more and more are torn off."],
        wrong: [["They get stronger all the way, since more electrons are lifted", "That is the first half of the story. Above about 10,000 K the atoms lose their electrons altogether.", "one-of-two"], ["They stay the same, because the amount of hydrogen does not change", "The amount stays, but the lines count only atoms in the right state. That share changes a great deal.", "faint-means-few"]],
        solution: ["The lines need atoms with their electron on the second level.", `At ${num(a)} K hardly any electron has been lifted, so the lines are faint.`, `Near ${num(b)} K many are lifted and enough atoms are still whole. The lines are strong.`, `At ${num(c)} K nearly all atoms have lost their electron. The lines are faint again.`],
        sense: "So a faint line has two possible meanings. Only lines of other atoms tell which one is true.",
        because: "At both ends the number of useful atoms goes to zero, for different reasons. So it must have its peak somewhere in between.",
      };
    },
    (r) => {
      const f = r.pick([100, 1000, 10000]), [atom, T] = r.pick([["hydrogen", 8000], ["sodium", 3000], ["potassium", 2500], ["calcium", 3500]] as const);
      return {
        question: `Two clouds of ${atom} have the same temperature of ${num(T)} K. One is ${num(f)} times as dense as the other. In which one has the larger share of the atoms lost an electron?`,
        right: ["In the thin one, for there the pieces seldom meet", "To come apart, an atom needs no partner. To be whole again, an electron has to meet an ion, and in the thin cloud that is rare."],
        wrong: [["In the dense one, for there are more hits that knock electrons loose", "There are more hits, and also more electrons that find an ion. The second effect grows faster.", "one-of-two"], ["In both the same, because only the temperature counts", "The temperature fixes electrons × ions / atoms. The share itself also depends on the room.", "one-of-two"]],
        solution: ["In balance as many atoms come apart as are put together.", "To come apart, an atom needs no partner. To be whole again, an electron has to find an ion.", `In the dense cloud there are ${num(f)} times as many atoms in the same space, so the pieces find each other far more easily.`, "So in the dense cloud more are whole, and in the thin one more are apart."],
        sense: "Taken to the end, a single atom in an endless, hot and empty box would lose its electron sooner or later and never find it again.",
        because: "A free electron in the thin cloud has more places to be, for each atom. More places mean a larger share of the time spent outside.",
      };
    },
    (r) => {
      const [metal, more] = r.pick([["calcium", "nearly half a million"], ["iron", "about thirty thousand"]] as const);
      return {
        question: `In the light of the Sun the lines of ${metal} are ${metal === "calcium" ? "stronger than" : "as clear as"} those of hydrogen. But there are ${more} times as many hydrogen atoms. How is that possible?`,
        right: [`A far larger share of the ${metal} can make its lines`, "A line counts only the atoms that are in the right state for it. Hydrogen needs 10.2 eV before it can make a visible line. The metal can do it from its lowest level."],
        wrong: [[`The count must be wrong, and there is more ${metal} than hydrogen`, "This is what people believed until 1925. A line counts only the atoms in the right state.", "faint-means-few"], ["The hydrogen is hidden deep inside the Sun", "The surface too is mostly hydrogen. It is there, but it does not show itself at this temperature.", "first-suspect"]],
        solution: ["The strength of a line is the number of atoms times the share that is in the right state.", "At 5,800 K about one hydrogen atom in 200 million has its electron on the second level.", `For ${metal} the lines start from the lowest level, where a fair share of its atoms are.`, "A tiny share of a huge number and a fair share of a small number come out alike."],
        sense: "Cecilia Payne worked this out in 1925. People could hardly believe how much hydrogen came out.",
        because: "In a star of 10,000 K, made of the same mixture, it is the other way around: the hydrogen lines stand out, and the metal is hard to see.",
      };
    },
    (r) => {
      const T = r.pick([5000, 5800, 6500, 7000]), who = r.pick(PEOPLE);
      return {
        question: `${who} finds no line of helium in the light of a star with a surface of ${num(T)} K. It costs about 20 eV to lift an electron in helium. What can ${who} conclude about the helium in the star?`,
        right: ["Nothing, for helium shows no lines at this heat", "Hardly any helium atom has 20 eV to spare. Without a lifted electron it makes no visible line, even if there is plenty of helium."],
        wrong: [["There is hardly any helium in it", "The Sun shows no such lines from its surface either, and a quarter of its mass is helium.", "faint-means-few"], ["All its helium atoms have lost their electrons", "Tearing one off costs 24.6 eV, still more than lifting it. At this heat neither happens.", "upside-down"]],
        solution: [`kT at ${num(T)} K is ${num(K * T, 2)} eV. The lift costs about ${num(20 / (K * T), 2)} times as much.`, "So the share of lifted helium atoms is as good as zero.", "Without them there are no lines, whether there is much helium or little."],
        sense: "Helium was first seen at the edge of the Sun during an eclipse, in gas that is much hotter than the surface.",
        because: "To conclude something from a missing line, one has to know that it would be there if the atoms were. Here it would not.",
      };
    },
    (r) => {
      const [T1, T2] = r.pick([[3000, 6000], [3200, 7000], [2800, 5800]] as const);
      return {
        question: `Red stars of ${num(T1)} K show wide dark bands, made by molecules of titanium and oxygen. In stars of ${num(T2)} K the bands are gone. At ${num(T2)} K kT is ${num(K * T2, 2)} eV, and it costs about 7 eV to pull such a molecule apart. What has happened to the bands?`,
        right: ["The molecules have come apart, though kT is so small", "It is the same story as with electrons and ions. The price is high, but the free atoms have so much room that they seldom meet again."],
        wrong: [["Hot stars have no titanium", "They have it, and its atoms show lines of their own. Only the molecules are gone.", "faint-means-few"], ["The heat cannot have done it, since kT is far below 7 eV", "The average need not have 7 eV. A few molecules break by luck, and in a thin gas the pieces seldom meet again.", "price-must-be-paid"]],
        solution: ["A molecule comes apart when it is hit by chance with enough energy. That gets far more frequent with heat.", "The two pieces fly off and are lost among all the other atoms, so they seldom join again.", "In balance hardly any molecule is left, long before kT is as large as the price."],
        sense: "This is why there is chemistry on a planet and hardly any in a hot star.",
        because: "The lines of single titanium atoms get stronger just where the bands get weaker.",
      };
    },
    (r) => {
      const metal = r.pick(["calcium", "strontium", "iron"]), first = r.chance(0.5);
      const [A, B] = first ? ["A", "B"] : ["B", "A"];
      return {
        question: `Star ${A} shows strong lines of whole ${metal} atoms and hardly any of ${metal} ions. In star ${B} it is the other way around. The outer gas of both is equally dense. Which star is hotter?`,
        right: [`Star ${B}, for its atoms have lost electrons`, "More heat means that more atoms have lost an electron. In star " + B + " most of the " + metal + " has."],
        wrong: [[`Star ${A}, for its atoms shine as whole ones`, "Whole atoms are a sign of less heat, not of more. Heat takes them apart.", "upside-down"], [`One cannot say. Star ${A} just contains more ${metal}`, "Compare the two kinds of lines within one star. How much metal there is cancels out, and only the heat is left.", "faint-means-few"]],
        solution: [`An atom and its ion have different lines, so one can count both kinds of ${metal}.`, "At equal density the ratio of ions to whole atoms depends only on the temperature.", `In star ${B} there are more ions for each whole atom, so it is hotter.`],
        sense: "Comparing two states of one element is the best thermometer for a star, for the amount drops out.",
        because: `Cool star ${B} in your mind, and its ions catch their electrons again. Then it looks like star ${A}.`,
      };
    },
  ],
  3: [
    (r) => {
      const metal = r.pick(["iron", "titanium", "strontium"]), T = r.pick([5000, 5500, 6000]);
      return {
        question: `Two stars have the same color, and so the same ${num(T)} K at the surface. One is a small star like the Sun, the other a giant. In the giant the lines of ${metal} ions are stronger, compared with those of whole ${metal} atoms. What does that show?`,
        right: ["The outer gas of the giant is thinner", "With more room for each atom, a freed electron seldom finds an ion. So more atoms stay apart at the same temperature."],
        wrong: [[`The giant contains more ${metal}`, "Then both kinds of lines would be stronger. Here the balance between the two has shifted.", "faint-means-few"], ["The giant is hotter, for only heat can take atoms apart", "The color says that both have the same temperature. Room does it just as well as heat.", "one-of-two"]],
        solution: ["Ions × electrons / whole atoms depends only on the temperature, and that is the same in both.", "So if there are more ions for each whole atom, there must be fewer free electrons in each cubic meter.", "That means a thinner gas. A giant pulls weakly on its wide outer layers, so they are thin."],
        sense: "In this way astronomers can tell a giant from a dwarf by the light alone, and so find out how far away it is.",
        because: "Squeeze the outer gas of the giant to the density of the small star, and its ions would catch electrons until the lines looked alike.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), T = r.pick(["a blue", "a very blue", "a blue-white"]);
      return {
        question: `${capital(T)} star shows almost no hydrogen lines. ${who} says: "It has used up its hydrogen." You think that it is only too hot. Which observation would decide?`,
        right: ["Look for lines of helium that has lost an electron, which appear only in great heat", "If they are there, the star is so hot that hydrogen must be torn apart. Then the missing lines prove nothing."],
        wrong: [["Measure the hydrogen lines more exactly, for their strength tells the amount", "It does not. The same faint line fits a little hydrogen in the right state or a lot of it in the wrong one.", "faint-means-few"], ["Look at a star next to it, to see whether hydrogen is rare in that region", "The neighbor can be cooler or hotter, and then its lines say nothing about this star.", "first-suspect"]],
        solution: ["The faint lines have two possible reasons: little hydrogen, or hydrogen in the wrong state.", "The state depends on the temperature, so measure that in another way.", "Helium holds its electrons much more tightly than hydrogen. If even helium has lost one, hydrogen has lost nearly all.", "So lines of helium ions show that the star is too hot for hydrogen lines."],
        sense: "For the hottest stars this is just how one sorts them.",
        because: "A good test must come out differently for the two explanations. Only a thermometer that does not use hydrogen can do that.",
      };
    },
    (r) => {
      const [n, years] = r.pick([["ten", "ten thousand"], ["a hundred", "a thousand"], ["one", "a hundred thousand"]] as const);
      return {
        question: `A hot star has taken the hydrogen around it apart. Then the star goes out. The gas around it, with only ${n} atoms in a cubic centimeter, stays in pieces for about ${years} years. Why so long?`,
        right: ["An electron needs that long to meet a nucleus by chance", "Nothing holds the pieces apart. They are only so thinly spread that they hardly ever meet."],
        wrong: [["The gas must be hotter than 100,000 degrees all that time", "It cools to a few thousand degrees and stays apart all the same. The heat is not what keeps the pieces from joining.", "price-must-be-paid"], ["The electrons have left the cloud, so there is nothing for the nuclei to catch", "If they had, the cloud would have a huge charge and pull them back. There are as many electrons as nuclei.", "one-of-two"]],
        solution: ["To become whole, a nucleus and an electron must meet.", "How often one electron meets a nucleus goes with the number of nuclei in each cubic centimeter.", `In air there are some 10¹⁹ molecules in that space, and here only ${n}. So a meeting that takes a tiny part of a second in air takes ages here.`],
        sense: "The glow of such clouds, in red light, comes from the few that do meet and catch each other.",
        because: "Where the same cloud is ten times as dense, one finds that it becomes whole ten times sooner.",
      };
    },
    (r) => {
      const T = r.pick([7000, 7500, 8000, 8500, 9000, 9500, 10000, 10500, 11000, 12000]), p = r.int(18, 23), price = Math.exp(157888 / T), places = (2.414e21 * T ** 1.5) / 10 ** p, q = places / price;
      const apart = q > 0.5, odds = q > 2.2 || q < 0.12 ? true : false;
      if (!odds) return {
        question: "A single hydrogen atom is locked into a hot, completely empty box. Does it matter for its fate how large the box is?",
        right: ["Yes, in a larger box it is more often found in pieces", "A larger box has more free places for the electron. The place at the nucleus stays one."],
        wrong: [["No, only the temperature of the box counts", "The temperature says how much cheaper the place at the nucleus is. But how many other places there are counts as well.", "one-of-two"], ["No, below 160,000 degrees it stays whole in any box", "It gets enough energy from the walls by luck, now and then. In a huge box it then hardly ever finds its way back.", "price-must-be-paid"]],
        solution: ["The electron spends its time in all places it can have, and cheap ones are favored by e^(W/(k T)).", "The place at the nucleus is by far the cheapest. But there is only one of it.", "Free places grow with the size of the box. In a box that is large enough they win."],
        sense: "Space between the stars is such a box, and there most of the hydrogen near hot stars is in pieces.",
        because: "Count how long it takes the free electron to find its way back. In a box of twice the volume it takes twice as long, while the leaving goes on at the old rate.",
      };
      return {
        question: `In a gas of hydrogen at ${num(T)} K the place at a nucleus is favored ${num(price, 2)} times over any free place, because it costs 13.6 eV less. But for each atom there are ${num(places, 2)} free places. In what state are most of the atoms?`,
        right: apart ? ["In pieces, because the free places outnumber the advantage of the bound one", `${num(places, 2)} chances outside against a weight of ${num(price, 2)} inside: outside wins.`] : ["Whole, because the advantage of the bound place is larger than the number of free ones", `A weight of ${num(price, 2)} inside against ${num(places, 2)} chances outside: inside wins.`],
        wrong: apart
          ? [[`Whole, because the bound place is ${num(price, 2)} times as good`, `It is that much better than one free place. But there are ${num(places, 2)} of the others.`, "one-of-two"], ["Whole, because kT is much smaller than 13.6 eV", "That makes leaving rare, and the number above says how rare. It still has to be compared with the number of places.", "price-must-be-paid"]]
          : [["In pieces, because there are so many free places", "There are many. But even all of them together weigh less than the one place at the nucleus.", "one-of-two"], ["Half of them whole and half in pieces, because in balance the two ways are equal", "In balance the two flows are equal, that is true. How many there are of each is another question, and the two numbers above answer it.", "one-of-two"]],
        solution: ["Give each place a weight. A free one has the weight 1, and the bound one e^(W/(k T)).", `The bound one weighs ${num(price, 2)}.`, `All the free ones together weigh ${num(places, 2)}.`, `${apart ? "The free ones win, so most atoms are in pieces." : "The bound one wins, so most atoms are whole."}`],
        sense: apart ? "In a denser gas there would be fewer places for each atom, and more atoms would be whole." : "In a thinner gas there would be more places for each atom, and more of them would come apart.",
        because: `Saha's formula gives a share of about ${num((100 * (-q + Math.sqrt(q * q + 4 * q))) / 2, 2)} percent in pieces here, which fits.`,
      };
    },
    (r) => {
      const [salt, atom] = r.pick([["a pinch of cesium salt", "cesium"], ["a little potassium salt", "potassium"]] as const);
      return {
        question: `Hot gas from a burner, at 2,500 K, hardly conducts electricity. With ${salt} in it, it conducts well. The flame is no hotter than before. ${capital(atom)} gives up an electron for about 4 eV, and the gases of the flame ask for 10 eV and more. What does the salt do?`,
        right: [`Its atoms come apart in good number at a heat where those of the flame stay whole`, "The price stands in the exponent. A price less than half as high makes the share about a million times larger."],
        wrong: [["Not much can come from the salt, for even 4 eV is far more than kT", "kT is 0.22 eV, that is true. But a free electron has so much room that a fair share of the atoms comes apart.", "price-must-be-paid"], ["The grains of salt themselves carry the current from one side to the other", "Then sand would do it as well, and it does not. What counts is how easily the atoms give up an electron.", "first-suspect"]],
        solution: ["To conduct, a gas needs free charges.", "The share of atoms in pieces goes as the root of e^(−W/(k T)). At 2,500 K kT is 0.22 eV.", "With 10 eV or more the exponent is above 46, and there are as good as no free electrons.", "With 4 eV it is about 19. In a thin gas that is enough for a good share of the atoms."],
        sense: "Power stations have been tried that let such a salted hot gas flow past a magnet and draw current from it.",
        because: "The more tightly bound the atoms of a salt are, the less it helps. Lithium does less than cesium, though it burns in just as bright a color.",
      };
    },
  ],
};

const roomAndPrice: Idea = {
  id: "room-and-price", name: "The price of leaving, and the room outside", concept: true,
  spot: "Atoms lose electrons far below the temperature that seems right, or a star shows strong or faint lines, and you have to say what that means.",
  teach: [
    "Lose a coin in your room and you will find it. Lose it on a beach and it is gone, though nobody has hidden it. An electron that leaves its atom in a thin gas is a coin on a beach. The place at the atom is by far the best one. But there is only one of it, and there are millions of others.",
    "So two numbers compete. One is the price: the place at the nucleus counts e^(W/(k T)) times as much as a free one. The other is the room: how many free places there are for each atom. At 10,000 degrees and in a thin gas the price makes a factor of 7 million, and the room 24 million. The room wins, and most of the atoms are in pieces, though kT is not even a tenth of the price.",
    "Starlight tells of this. An atom takes out its lines only if its electron is in the right place. The visible lines of hydrogen need an electron that has been lifted by 10.2 eV, but not lost. In a cool star hardly any is lifted. In a very hot one hardly any is left. Near 10,000 degrees the lines are strongest.",
    "So a faint line does not mean that there is little of the stuff. Ask first how many of its atoms are in the state that makes the line.",
  ],
  see: {
    demo: { plot: "ionized" },
    guess: "kT is as large as 13.6 eV only at 158,000 degrees. Set the first slider to 14, a very thin gas. At which temperature do you expect half of the hydrogen to be in pieces?",
    saw: "Half of it is in pieces at about 5,200 degrees already, where kT is less than half an eV. Set the slider to 20, and it takes about 9,000 degrees. Less room, more heat.",
  },
  plan: [
    "Ask which state of the atom is meant: whole, lifted, or in pieces.",
    "The price: how many times kT does this state cost? That makes it rare.",
    "The room: how many places are there for a free electron? That makes free ones common in a thin gas.",
    "For a line in starlight: is the star too cool, too hot, or just right for it?",
    "Say something about the amount of stuff only after the state is known.",
  ],
  say: {
    ask: "People once thought that stars with faint hydrogen lines have little hydrogen. What did they miss?",
    points: ["The visible lines come only from atoms with a lifted electron", "In cool stars hardly any electron is lifted", "In very hot stars nearly all are torn off", "So the lines depend on the temperature more than on the amount"],
    model: "They took the lines for a count of all the atoms. But a hydrogen atom makes visible lines only when its electron has been lifted one level and is still there. In a cool star almost none are lifted, and in a very hot star almost none have an electron left. So the same amount of hydrogen can give strong lines or hardly any. The lines tell the temperature first, and only then the amount.",
  },
  step: "Reading the stars",
  before: { lesson: "statistical-mechanics", what: "Boltzmann's law, and how a cheap place competes with many places" },
  make: fromCases(roomCases),
};

/** Real pairs that react, with the hill there and the energy given out, in eV, and some made up ones. */
const PAIRS = [["carbon monoxide and nitrogen dioxide", 1.4, 2.3], ["nitric oxide and ozone", 0.1, 2.1], ["hydrogen and iodine", 1.7, 0.1]] as const;
/** Walks along a line of heights from left to right and adds up only what goes uphill. */
const uphill = (heights: number[]): number => heights.slice(1).reduce((sum, h, i) => sum + Math.max(0, h - heights[i]), 0);

const hill: Idea = {
  id: "hill", name: "Over the hill, there and back",
  spot: "Two kinds of molecules join or come apart. A hill, an energy given out or taken in, or the numbers of X and Y are given.",
  teach: [
    "Put a chair on a stair, and a ball on the chair. If the ball gets to the floor, it gives out energy. Still it lies there for years, because the seat is hollow and the ball must first be lifted over the rim. A mixture of paper and air is like that. The rim is the hill H, and the floor is the state after the burning.",
    "Think of three heights: the start, the top of the pass and the end. The climb there is the top minus the start. The climb back is the top minus the end. If the reaction gives out W, the end lies lower by W, so the way back is the longer climb: H + W. If it takes energy in, the end lies higher, and the way back is shorter.",
    "How often does it happen? First the partners have to meet. Twice as many X mean twice as many meetings, and twice as many Y double them once more. Then the pair needs the luck to have the energy H, and that has the share e^(−H/(k T)). Together: R = a n₁ n₂ e^(−H/(k T)).",
    "Heat helps every climb, and it helps the higher climb more. That is why hot molecules fall to pieces.",
  ],
  see: {
    demo: { plot: "reactionhill" },
    guess: "Leave the hill at 0.8 eV and change only the energy given out, from 0.5 to 1 eV. Which climb changes, the one there or the one back? Say it first, and then read off both.",
    saw: "The climb there stays at 0.7 eV with the helper. The climb back grows from 1.2 to 1.7 eV, because the end now lies deeper. How much energy comes out says nothing about how hard it is to begin.",
  },
  plan: [
    "Sketch three heights: start, top and end.",
    "Does the reaction give energy out? Then the end lies lower than the start.",
    "Each climb is the top minus the place where you stand.",
    "How often it happens: the numbers of both partners times e^(−climb/(k T)).",
    "Check: the higher climb is the slower one, and heat helps it more.",
  ],
  say: {
    ask: "Paper and air would give out a lot of energy by burning. Why does a book not go up in flames by itself?",
    points: ["Before new bonds form, old ones must be loosened", "That is a hill, and hardly any molecule has the energy for it at room temperature", "A match lifts a few over", "Those give out enough heat to lift the next ones"],
    model: "The energy would come out at the end, but first something has to be paid. The molecules of the paper and the air must be stretched or broken before the new ones can form. At room temperature almost none of them has that much energy. A match gives it to a few. When these have reacted, they heat their neighbors, and then the fire keeps itself going.",
  },
  step: "Over the hill",
  before: { lesson: "conservative-forces", what: "hills and valleys of energy, and what it takes to get out of a valley" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const kind = r.int(0, 3), real = kind !== 1 && r.chance(0.25), [pair, h0, w0] = real ? r.pick(PAIRS) : ["X and Y", r.int(3, 16) / 10, r.int(1, 12) / 10] as const;
      const H = kind === 1 ? round(h0 + w0, 3) : h0, W = w0, B = round(kind === 1 ? H - W : H + W, 3), joined = real ? "the new molecules" : "XY";
      const back = real ? "for the new molecules to go back again" : "for XY to come apart again", sum = "Sketch the start, the top and the end, one beside the other.";
      if (kind === 0) return {
        question: `To react, ${pair} must get over a hill of ${num(H)} eV, and the reaction gives out ${num(W)} eV. How high is the hill ${back}, in eV?`,
        right: { value: B, why: `The way back starts ${num(W)} eV lower, so it has to climb ${num(H)} + ${num(W)} = ${num(B)} eV.` },
        wrong: [
          { value: Math.abs(H - W), why: `That would mean that the way back starts higher up. But the reaction gave out energy, so ${joined} ${real ? "are" : "is"} lower.`, mistake: "wrong-hill", work: [`${num(Math.max(H, W))} − ${num(Math.min(H, W))} = ${num(Math.abs(H - W))} eV`] },
          { value: H, why: "That is the hill on the way there. The other side starts at another height.", mistake: "one-of-two", work: ["The same pass, so the same climb"] },
          { value: W, why: "That is only the way from the end back up to the height of the start. The hill still stands above that.", mistake: "stopped-early", work: [`Get the ${num(W)} eV back`] },
        ],
        typed: { unit: "eV", hint: sum },
        solution: [`Take the start as height 0. The top is at ${num(H)} eV.`, `The reaction gives out ${num(W)} eV, so the end is at −${num(W)} eV.`, `From there to the top it is ${num(H)} + ${num(W)} = ${num(B)} eV.`],
        sense: "What gives out energy climbs higher on the way back. That is why such things do not undo themselves.",
        proof: () => uphill([-W, H, 0]),
      };
      if (kind === 1) return {
        question: `To react, ${pair} must get over a hill of ${num(H)} eV. This time the reaction takes in ${num(W)} eV, so the end lies higher than the start. How high is the hill ${back}, in eV?`,
        right: { value: B, why: `The way back starts ${num(W)} eV higher, so only ${num(H)} − ${num(W)} = ${num(B)} eV are left to climb.` },
        wrong: [
          { value: H + W, why: "You let the end lie lower than the start. That is so when energy is given out. Here it is taken in.", mistake: "wrong-hill", work: [`${num(H)} + ${num(W)} = ${num(H + W)} eV`] },
          { value: H, why: "That is the hill on the way there. The other side starts at another height.", mistake: "one-of-two", work: ["The same pass, so the same climb"] },
          { value: W, why: "That is how far the end lies above the start. It does not say how far it is from there to the top.", mistake: "stopped-early", work: [`The end is at ${num(W)} eV`] },
        ],
        typed: { unit: "eV", hint: sum },
        solution: [`Take the start as height 0. The top is at ${num(H)} eV.`, `The reaction takes in ${num(W)} eV, so the end is at +${num(W)} eV.`, `From there to the top it is ${num(H)} − ${num(W)} = ${num(B)} eV.`],
        sense: "The way back is the easier one here, so XY comes apart more readily than it forms.",
        proof: () => uphill([W, H, 0]),
      };
      if (kind === 2) return {
        question: `When ${pair} react, the hill there is ${num(H)} eV high. The hill back is ${num(B)} eV high. How much energy does the reaction give out, in eV?`,
        right: { value: W, why: `Both climbs end at the same top. The start lies ${num(H)} eV below it and the end ${num(B)} eV, so the end is ${num(B)} − ${num(H)} = ${num(W)} eV lower.` },
        wrong: [
          { value: B + H, why: "You added the two climbs. That is the way up from both sides, not the difference between the two ends.", mistake: "wrong-hill", work: [`${num(B)} + ${num(H)} = ${num(B + H)} eV`] },
          { value: B, why: "On the way down from the top all of that comes out. But the climb to the top had to be paid first.", mistake: "one-of-two", work: [`It falls ${num(B)} eV from the top`] },
          { value: H, why: "That is what has to be put in to get over the top. It comes back on the way down, and something more with it.", mistake: "one-of-two", work: [`The hill is ${num(H)} eV`] },
        ],
        typed: { unit: "eV", hint: "Both climbs lead to the same top. How far apart are the two feet of the hill?" },
        solution: ["Take the top as the common point.", `The start lies ${num(H)} eV below it, and the end ${num(B)} eV below it.`, `So the end is ${num(B)} − ${num(H)} = ${num(W)} eV lower than the start, and that much is given out.`],
        sense: "The height of the pass itself drops out. Only the two ends count for the energy.",
        proof: () => solve((w) => uphill([-w, H, 0]) - B, 0, 20),
      };
      return {
        question: `When ${pair} react, ${num(W)} eV is given out. For ${joined} to go back, a hill of ${num(B)} eV has to be climbed. How high is the hill on the way there, in eV?`,
        right: { value: H, why: `The way there starts ${num(W)} eV higher, so it has only ${num(B)} − ${num(W)} = ${num(H)} eV to climb.` },
        wrong: [
          { value: B + W, why: "You let the start lie lower than the end. But the reaction gives out energy, so it goes downhill in the end.", mistake: "wrong-hill", work: [`${num(B)} + ${num(W)} = ${num(B + W)} eV`] },
          { value: B, why: "That is the climb on the way back. The way there starts at another height.", mistake: "one-of-two", work: ["The same pass, so the same climb"] },
          { value: W, why: "That is the difference between the two ends. It says nothing about the pass between them.", mistake: "stopped-early", work: [`${num(W)} eV given out`] },
        ],
        typed: { unit: "eV", hint: sum },
        solution: [`Take the end as height 0. The top is at ${num(B)} eV.`, `The start lies ${num(W)} eV above the end, because that much was given out.`, `From the start to the top it is ${num(B)} − ${num(W)} = ${num(H)} eV.`],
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
          right: { value, why: all ? `Each cubic centimeter now has ${c} × ${c} = ${c * c} times as many meetings. But there is only 1/${c} of the space, which leaves ${c} times.` : `Both kinds are ${c} times as dense. So there are ${c} × ${c} = ${c * c} times as many meetings.` },
          wrong: all
            ? [
              { value: c * c, why: `That holds for each cubic centimeter. But there are ${c} times fewer of them now.`, mistake: "stopped-early", work: [`${c} × ${c} = ${c * c}`] },
              { value: 1, why: "There are just as many molecules as before. But they are closer together, so they meet more often.", mistake: "one-of-two", work: ["The same molecules, the same temperature"] },
              { value: 1 / c, why: "In less space the molecules find each other sooner, not later.", mistake: "upside-down", work: [`1/${c} of the space`] },
            ]
            : [
              { value: c, why: `You counted one kind only. X is ${c} times as dense, and Y as well, and they have to meet.`, mistake: "one-of-two", work: [`${c} times as dense, ${c} times as fast`] },
              { value: 2 * c, why: "You added the two kinds. For meetings their numbers multiply.", mistake: "steps-added", work: [`${c} + ${c} = ${2 * c}`] },
              { value: 1, why: "The hill is the same, that is true. But the partners meet more often.", mistake: "one-of-two", work: ["The same temperature, the same speed"] },
            ],
          typed: { unit: "times", hint: "How often one X meets a Y goes with how dense the Y are. And how many X are there to begin with?" },
          solution: [
            "The rate in each cubic centimeter is R = a n₁ n₂ e^(−H/(k T)). The temperature stays, so the exponential does too.",
            `Both n₁ and n₂ become ${c} times as large, so R becomes ${c} × ${c} = ${c * c} times as large.`,
            all ? `The vessel now has only 1/${c} of the space. In all: ${c * c} / ${c} = ${c} times.` : "That is what is asked: the rate for each cubic centimeter.",
          ],
          sense: "Engines squeeze their mixture before they light it, and this is one reason why.",
          // Count the meetings of single molecules: each one meets the partners in the little space it sweeps out.
          proof: () => { let pairs = 0; const N = 1200, sweep = 1e-4; for (let i = 0; i < N; i++) pairs += (N * c) * sweep; const before = N * N * sweep; return all ? pairs / before : (pairs / before) * c; },
        };
      }
      if (kind === 1) {
        const a = r.pick([2, 3, 4, 5]), b = r.pick([0.5, 2, 3, 4, 0.25]), value = a * b, less = b < 1;
        if (Math.abs(value - 1) < 0.05 || a + b === a * b) return null;
        return {
          question: `X and Y react, and the pace is set by their meetings. Now there are ${times(a)} as many X in each cubic meter, and ${less ? `only ${b === 0.5 ? "half" : "a quarter"} as many Y` : `${times(b)} as many Y`}. The temperature is the same. How many times as fast does it go?`,
          right: { value, why: `The rate goes as n₁ n₂: ${a} × ${b} = ${num(value)}.` },
          wrong: [
            { value: a, why: `That is what the X do. The number of Y has changed as well.`, mistake: "one-of-two", work: [`${capital(times(a))} as many X`] },
            { value: a + b, why: "You added the two changes. Each X meets more or fewer Y, so they multiply.", mistake: "steps-added", work: [`${a} + ${b} = ${num(a + b)}`] },
            { value: a / b, why: less ? "Fewer Y make it slower. You divided by the small number, which makes it faster." : "More Y make it faster. You divided where you should multiply.", mistake: "upside-down", work: [`${a} / ${b} = ${num(a / b)}`] },
            { value: 1, why: "The hill has not changed, that is true. But the meetings have.", mistake: "one-of-two", work: ["The same temperature, the same speed"] },
          ],
          typed: { unit: "times", hint: "Each X meets the Y that are around it. And how many X are there?" },
          solution: ["The rate is R = a n₁ n₂ e^(−H/(k T)). At the same temperature only n₁ and n₂ change it.", `Each X now meets ${num(b)} times as many Y in a second.`, `And there are ${times(a)} as many X, so ${a} × ${num(b)} = ${num(value)}.`],
          sense: "If one of the two were missing altogether, nothing could happen, however many there are of the other. A product shows that, and a sum does not.",
          proof: () => { let pairs = 0; const X = 60, Y = 80; for (let i = 0; i < X * a; i++) for (let j = 0; j < Y * b; j++) pairs++; return pairs / (X * Y); },
        };
      }
      const [T, W] = r.pick([[300, 0.1], [300, 0.15], [300, 0.2], [300, 0.25], [500, 0.2], [500, 0.3], [600, 0.3], [800, 0.4], [1000, 0.3], [1000, 0.5], [1200, 0.6]] as const), H = r.pick([0.4, 0.5, 0.6, 0.7, 0.8, 0.9]), kT = round(K * T, 3), value = Math.exp(W / kT);
      return {
        question: `The hill from X + Y to XY is ${H} eV high, and ${W} eV is given out. At ${num(T)} K kT is ${num(kT)} eV. A pair X and Y in contact and a molecule XY make equally many tries in a second. How many times as often does the pair get over as the XY gets back?`,
        right: { value, why: `The climbs are ${H} and ${num(H + W)} eV. Their shares differ by e^(${W} / ${num(kT)}) = ${num(value)}. The ${H} eV cancels.` },
        wrong: [
          { value: W / kT, why: `${num(W / kT)} is the exponent. The factor is e to this power.`, mistake: "factor-for-exponent", work: [`${W} / ${num(kT)} = ${num(W / kT)}`] },
          { value: Math.exp(H / kT), why: `You used the hill itself. It stands in both ways and cancels. Only the ${W} eV between the two ends is left.`, mistake: "wrong-hill", work: [`e^(${H} / ${num(kT)}) = ${num(Math.exp(H / kT))}`] },
          { value: (H + W) / H, why: "You compared the two climbs as plain numbers. How often they succeed goes with an exponential.", mistake: "average-decides", work: [`${num(H + W)} / ${H} = ${num((H + W) / H)}`] },
        ],
        typed: { unit: "times", hint: "Write down both climbs. Each succeeds with the share e^(−climb/(k T)). Divide the two." },
        solution: [`There: the climb is ${H} eV, with the share e^(−${H}/${num(kT)}).`, `Back: the climb is ${H} + ${W} = ${num(H + W)} eV, with the share e^(−${num(H + W)}/${num(kT)}).`, `Divide the two. The ${H} cancels, and e^(${W}/${num(kT)}) = e^${num(W / kT)} = ${num(value)} is left.`],
        sense: "The height of the pass does not matter for this ratio. That is why a helper that lowers the pass cannot shift the balance.",
        proof: () => climbed(H, kT) / climbed(H + W, kT),
      };
    }
    if (r.chance(0.5)) {
      const H = r.pick([0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1]), W = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1]), f = r.pick([1.5, 2, 3, 4, 5]), B = H + W, value = f ** (B / H);
      if (value > 60) return null;
      return {
        question: `The hill from X + Y to XY is ${num(H)} eV high, and ${num(W)} eV is given out. By warming everything a little, the way there gets ${times(f)} as fast. How many times as fast does the way back get? Leave out the slow changes in a and a′.`,
        right: { value, why: `The way back climbs ${num(B)} eV, which is ${num(B / H)} times as high. So its exponent changes ${num(B / H)} times as much: ${f}^${num(B / H)} = ${num(value)}.` },
        wrong: [
          { value: f, why: "Both get faster, but not equally. The same warming helps the higher climb more. Equal factors are what a catalyst gives.", mistake: "one-of-two", work: ["The same warming, the same factor"] },
          { value: f * (B / H), why: `You multiplied the factor by ${num(B / H)}. It is the exponent that gets ${num(B / H)} times as large, so the factor is raised to that power.`, mistake: "factor-for-exponent", work: [`${f} × ${num(B / H)} = ${num(f * (B / H))}`] },
          { value: f ** (H / B), why: "You gave the higher climb the smaller gain. The rarer the lucky ones are, the more a little heat helps.", mistake: "upside-down", work: [`${f}^${num(H / B)} = ${num(f ** (H / B))}`] },
          { value: f ** (W / H), why: `You took the ${num(W)} eV for the climb. The way back has to get over the top as well, ${num(H)} + ${num(W)} eV.`, mistake: "wrong-hill", work: [`${f}^(${num(W)}/${num(H)}) = ${num(f ** (W / H))}`] },
        ],
        typed: { unit: "times", hint: `The factor ${f} is e to some power. This power goes with the height of the climb.` },
        solution: [
          `The way there climbs ${num(H)} eV, the way back ${num(H)} + ${num(W)} = ${num(B)} eV.`,
          "Warming changes the exponent −climb/(k T). The change goes with the climb.",
          `For the way there the exponent changes by ln ${f} = ${num(Math.log(f))}. For the way back it is ${num(B)} / ${num(H)} = ${num(B / H, 4)} times that: ${num(Math.log(f) * (B / H))}.`,
          `e^${num(Math.log(f) * (B / H))} = ${num(value)}.`,
        ],
        sense: "So heat shifts the balance toward the pieces, whenever joining gives out energy.",
        proof: () => { const T = 300, T2 = solve((q) => warmed(H, T, q, 300) - f, T + 0.1, 600); return warmed(B, T, T2, 1500); },
      };
    }
    const T1c = r.pick([20, 25, 30, 40, 60, 80]), HA = r.pick([0.4, 0.5, 0.6, 0.7]), dH = r.pick([0.2, 0.3, 0.4, 0.5]), HB = round(HA + dH, 3), lead = r.pick([5, 10, 20, 50, 100, 200]), T1 = T1c + 273, T = 1 / (1 / T1 - (K * Math.log(lead)) / dH), c = T - 273;
    if (c > 300 || c - T1c < 25) return null;
    const [A, B] = r.pick([["the wanted reaction", "a second one that spoils the product"], ["the setting of a glue", "its turning brown"], ["the hardening of a resin", "its slow burning"], ["the making of a dye", "its falling apart"]] as const);
    return {
      question: `In a pot two things happen at once: ${A}, with a hill of ${num(HA)} eV, and ${B}, with a hill of ${num(HB)} eV. At ${T1c} °C the first goes ${lead} times as fast as the second. At what temperature, in °C, would both go equally fast? (k = 8.617 × 10⁻⁵ eV per kelvin)`,
      right: { value: c, why: `The lead of ${lead} shrinks as e^(${num(dH)}/k × (1/T₁ − 1/T)). It is gone at ${num(T, 4)} K, or ${num(c)} °C.` },
      wrong: [
        { value: T, why: "That is the temperature in kelvin. The question asks for Celsius, so take off 273.", mistake: "celsius", work: [`T = ${num(T, 4)}`] },
        { value: 1 / (1 / T1 - (K * Math.log(lead)) / HB) - 273, why: `You warmed only the second one. The first gets faster as well. What counts is the difference of the hills, ${num(dH)} eV.`, mistake: "one-of-two", work: [`${num(HB)}/k × (1/${T1} − 1/T) = ln ${lead}`, `T = ${num(1 / (1 / T1 - (K * Math.log(lead)) / HB) - 273)} °C`] },
        { value: (T1 * HB) / HA - 273, why: `You warmed the second one until its exponent is as small as that of the first at ${T1c} °C. But the first gets warmer as well, and its exponent falls too.`, mistake: "one-of-two", work: [`${T1} × ${num(HB)} / ${num(HA)} = ${num((T1 * HB) / HA)} K`, `${num((T1 * HB) / HA)} − 273 = ${num((T1 * HB) / HA - 273)} °C`] },
        { value: T1c + (10 * lead) / 2, why: "You gave ten degrees for each doubling and then counted the doublings by dividing. But factors multiply step by step.", mistake: "steps-added", work: [`${lead} / 2 = ${lead / 2} steps of ten degrees`, `${T1c} + ${num((10 * lead) / 2)} = ${num(T1c + (10 * lead) / 2)} °C`] },
      ].filter((w) => w.value > 0),
      typed: { unit: "°C", hint: "Write the ratio of the two rates. Only the difference of the two hills stands in its exponent." },
      solution: [
        "Heat helps the higher hill more, so the second one catches up.",
        `The ratio of the two changes as e^(${num(dH)}/k × (1/T₁ − 1/T)), because the hills differ by ${num(HB)} − ${num(HA)} = ${num(dH)} eV.`,
        `This must make up for ${lead}, so the exponent is ln ${lead} = ${num(Math.log(lead))}.`,
        `1/T = 1/${T1} − ${num(Math.log(lead))} × 8.617 × 10⁻⁵ / ${num(dH)} = ${num(1 / T, 4)}, so T = ${num(T, 4)} K, or ${num(c)} °C.`,
      ],
      sense: "Above this the second one is faster. That is why cooks and chemists choose their temperature with care, and often take it low and slow.",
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
  spot: "Something helps a reaction along and comes out unchanged: an enzyme, a metal surface, a catalyst. How much faster does it go, and what does it leave as it was?",
  teach: [
    "Two valleys are joined by a road over a high pass. Few people cross, in both directions. Then somebody digs a tunnel. Now many cross each day, both ways. But the villages lie as high as before, and people like them as much as before. So in the end just as many live in each of them. Only the moving goes faster. A catalyst is the tunnel.",
    "How much faster? The share that gets over is e^(−H/(k T)). Take c off the hill and the share grows by e^(c/(k T)). At room temperature kT is 0.026 eV, and every 0.06 eV off the hill gives a factor of ten. Half an eV off gives more than eight such factors, some 250 million times.",
    "Now stand on the other side. The climb back is H + W, and the same c is taken off it. So the way back gets faster by the very same factor. Equal factors on both sides leave the balance where it was.",
    "It could not be otherwise. If putting a piece of metal in moved the balance, you could take it out and put it in again and draw work from it forever.",
  ],
  see: {
    demo: { plot: "reactionhill" },
    guess: "Set the last slider, how much the helper lowers the hill, to 0.12 eV and then to 0.24 eV. If the first makes it about 100 times as fast, what will twice as much do?",
    saw: "0.12 eV gives 104 times, and 0.24 eV about 10,800 times, not 208. Twice the piece off the hill gives the factor twice over, 104 × 104. Watch the two ends as you do it. They do not move, and so neither does the balance.",
  },
  plan: [
    "How much is taken off the hill? Call it c.",
    "The factor is e^(c/(k T)). Near room temperature: ten times for each 0.06 eV.",
    "Give this factor to both directions.",
    "The balance n₁ n₂/n₃ depends on W and T alone, so leave it as it is.",
  ],
  say: {
    ask: "If a catalyst makes a reaction a million times faster, do you get more of the product in the end?",
    points: ["It lowers the hill for the way there and for the way back", "Both directions get faster by the same factor", "So the balance stays where it was", "You only reach it sooner"],
    model: "No, only sooner. The reaction does not run in one direction alone. The more product there is, the more of it goes back, and in the end the two are equal. The catalyst lowers the same hill for both directions, so both get a million times faster, and they are equal at the same place as before. What would have taken two years is there after a minute.",
  },
  step: "Where it stops, and what a catalyst can do",
  before: { lesson: "statistical-mechanics", what: "Boltzmann's law, with energy against kT in the exponent" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const helper = r.pick(HELPERS), Helper = capital(helper);
      const n = r.int(2, 5), c = round(0.06 * n, 3), f = 10 ** n, kind = r.int(0, 2);
      if (kind === 0) return {
        question: `At room temperature every 0.06 eV off the hill makes a reaction ten times as fast. ${Helper} lowers the hill by ${num(c)} eV. How many times as fast is the reaction with it?`,
        right: { value: f, why: `${num(c)} eV are ${n} pieces of 0.06 eV, and each brings a factor of ten: 10${raised(n)} = ${num(f)}.` },
        wrong: [
          { value: 10 * n, why: "You added the pieces. Each of them multiplies the speed by ten once more.", mistake: "steps-added", work: [`${num(c)} / 0.06 = ${n}`, `${n} × 10 = ${10 * n}`] },
          { value: n, why: `${n} is the number of pieces of 0.06 eV. Each stands for a factor of ten.`, mistake: "stopped-early", work: [`${num(c)} / 0.06 = ${n}`] },
          { value: 1 / f, why: "A lower hill is easier to get over, so the reaction gets faster and not slower.", mistake: "upside-down", work: [`1 / 10${raised(n)}`] },
        ],
        typed: { unit: "times", hint: "How many pieces of 0.06 eV have been taken off? What does each of them do?" },
        solution: [`Count the pieces: ${num(c)} / 0.06 = ${n}.`, `Each one makes it ten times as fast as it was: ${Array(n).fill(10).join(" × ")} = ${num(f)}.`],
        sense: `What took ${n < 4 ? "a day now takes a quarter of an hour or less" : "a year now takes less than an hour"}.`,
        proof: () => 1 / climbed(n * Math.LN10, 1),
      };
      if (kind === 1) return {
        question: `At room temperature every 0.06 eV off the hill makes a reaction ten times as fast. Somebody needs it ${num(f)} times as fast. By how much must ${helper} lower the hill, in eV?`,
        right: { value: c, why: `${num(f)} is ten, ${inWords[n]} times over. Each ten costs 0.06 eV: ${n} × 0.06 = ${num(c)} eV.` },
        wrong: [
          { value: 0.006 * f, why: `You took 0.06 eV for each ten in ${num(f)}, as if they added up. But the tens multiply, and there are only ${n} of them.`, mistake: "steps-added", work: [`${num(f)} / 10 = ${num(f / 10)}`, `${num(f / 10)} × 0.06 = ${num(0.006 * f)} eV`] },
          { value: 0.06, why: "That is enough for a factor of ten only.", mistake: "stopped-early", work: ["0.06 eV off the hill"] },
          { value: n, why: `${n} is how often the ten goes into it. Each of them costs 0.06 eV.`, mistake: "stopped-early", work: [`10${raised(n)} = ${num(f)}`] },
        ],
        typed: { unit: "eV", hint: `Write ${num(f)} as a power of ten.` },
        solution: [`${num(f)} = 10${raised(n)}, so it takes ${n} factors of ten.`, `Each needs 0.06 eV off the hill: ${n} × 0.06 = ${num(c)} eV.`],
        sense: "This is a small part of a usual hill of about one eV. Enzymes manage it easily.",
        proof: () => solve((e) => 1 / climbed(e / 0.06, 1 / Math.LN10, 800) - f, 0.01, 1),
      };
      const p = r.pick([10, 20, 25, 30, 40, 60, 70, 75, 80, 90]), times10 = r.pick([10, 100, 1000]);
      return {
        question: `In balance ${p} percent of the molecules are joined to XY, and the rest are apart. Then ${helper} is added, which makes joining ${num(times10)} times as fast. What percent are joined once everything has settled?`,
        right: { text: `Still ${p} percent`, value: p, why: `Coming apart gets ${num(times10)} times as fast as well, for the same hill has been lowered from both sides.` },
        wrong: [
          { text: "Very nearly 100 percent", value: 100, why: "That would be so if only the joining got faster. But the way back uses the same lower pass.", mistake: "one-of-two", work: [`Joining ${num(times10)} times as fast, so everything gets joined`] },
          { text: `${num(100 - p)} percent`, value: 100 - p, why: "This turns the balance around, and nothing here does that. Both directions gain the same factor.", mistake: "upside-down", work: [`100 − ${p} = ${100 - p}`] },
          ...(p <= 25 || p >= 75 ? [{ text: "50 percent", value: 50, why: "Equal flows do not mean equal amounts. They were equal before, too, at another share.", mistake: "one-of-two" }] : []),
        ],
        solution: ["In balance the flow there equals the flow back.", `The helper lowers the pass for both, so both flows become ${num(times10)} times as large.`, `They are still equal, and so nothing changes: ${p} percent.`],
        sense: "The balance depends on how high the two ends lie, and the helper does not touch them.",
        proof: () => 100 * traded((times10 * p) / 100, times10 * (1 - p / 100), 30 / times10),
      };
    }
    if (level === 2) {
      const T = r.pick([280, 290, 300, 310, 350, 400, 500, 600, 700]), c = r.pick([0.08, 0.1, 0.12, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4]), kT = round(K * T, 3), f = Math.exp(c / kT), kind = r.int(0, 2), H = r.pick([0.6, 0.7, 0.8, 0.9, 1]), Helper = capital(r.pick(T > 320 ? HELPERS.slice(1) : HELPERS));
      if (c / kT < 2 || c / kT > 13) return null;
      if (kind === 0) {
        const back = r.chance(0.6), W = r.pick([0.2, 0.3, 0.4, 0.5]);
        return {
          question: `A hill of ${num(H)} eV stands between X + Y and XY, and ${W} eV is given out. At ${T} K kT is ${num(kT)} eV. ${Helper} lowers the hill by ${c} eV. How many times as fast ${back ? "does XY fall apart now" : "do X and Y join now"}?`,
          right: { value: f, why: `The climb ${back ? "back" : "there"} is ${c} eV lower, whatever it was before. That gives a factor of e^(${c} / ${num(kT)}) = ${num(f)}.` },
          wrong: [
            { value: c / kT, why: `${num(c / kT, 4)} is the exponent. The factor is e to this power.`, mistake: "factor-for-exponent", work: [`${c} / ${num(kT)} = ${num(c / kT, 4)}`] },
            ...(back ? [{ value: 1, why: "The way back uses the same pass, and that has been lowered. So it gets faster too.", mistake: "one-of-two", work: ["The helper is there for joining, so the way back stays as it was"] }] : []),
            { value: (back ? H + W : H) / ((back ? H + W : H) - c), why: "You compared the old climb with the new one as plain numbers. How often it succeeds goes with an exponential.", mistake: "average-decides", work: [`${num(back ? H + W : H)} / ${num((back ? H + W : H) - c)} = ${num((back ? H + W : H) / ((back ? H + W : H) - c))}`] },
            { value: 1 / f, why: "A lower climb succeeds more often, so the factor is above 1.", mistake: "upside-down", work: [`e^(−${c} / ${num(kT)}) = ${num(1 / f)}`] },
          ],
          typed: { unit: "times", hint: "Compare e^(−climb/(k T)) before and after. What is left when you divide?" },
          solution: [`Before, the climb ${back ? "back" : "there"} was ${back ? `${num(H)} + ${W} = ${num(H + W)}` : num(H)} eV. Now it is ${c} eV less.`, `Dividing the two shares leaves e^(${c}/(k T)), and the height itself cancels.`, `${c} / ${num(kT)} = ${num(c / kT, 4)}, and e^${num(c / kT, 4)} = ${num(f)}.`],
          sense: `The way ${back ? "there" : "back"} gets faster by just the same factor.`,
          proof: () => { const E = back ? H + W : H; return climbed(E - c, kT) / climbed(E, kT); },
        };
      }
      if (kind === 1) {
        const [amount, unit, seconds] = r.pick([[1, "day", 86400], [2, "days", 86400], [5, "days", 86400], [10, "days", 86400], [30, "days", 86400], [3, "hours", 3600], [12, "hours", 3600], [2, "years", 31557600], [50, "years", 31557600]] as const), total = amount * seconds, after = total / f;
        if (after < 0.5 || after > 5000) return null;
        return {
          question: `Without help a reaction needs ${amount} ${unit} to get halfway to its balance, at ${T} K, where kT is ${num(kT)} eV. ${Helper} lowers the hill by ${c} eV. How many seconds does it need now?`,
          right: { value: after, why: `It goes e^(${c} / ${num(kT)}) = ${num(f)} times as fast. ${num(total)} seconds divided by that are ${num(after)} seconds.` },
          wrong: [
            { value: total / (c / kT), why: `${num(c / kT, 4)} is the exponent and not the factor. Take e to this power first.`, mistake: "factor-for-exponent", work: [`${num(total)} / ${num(c / kT, 4)} = ${num(total / (c / kT))} s`] },
            { value: f, why: `${num(f)} is how many times as fast it goes. The question asks for the time.`, mistake: "stopped-early", work: [`e^${num(c / kT, 4)} = ${num(f)}`] },
            { value: total * f, why: "Faster means less time, so divide by the factor.", mistake: "upside-down", work: [`${num(total)} × ${num(f)} = ${num(total * f)} s`] },
            { value: amount / f, why: `That is the time in ${unit === "day" ? "days" : unit}. The question asks for seconds.`, mistake: "stopped-early", work: [`${amount} / ${num(f)} = ${num(amount / f)}`] },
          ],
          typed: { unit: "s", hint: "First the factor e^(c/(k T)). Then turn the time into seconds and divide." },
          solution: [`${c} / ${num(kT)} = ${num(c / kT, 4)}, and e^${num(c / kT, 4)} = ${num(f)}. That is how many times as fast it goes.`, `${amount} ${unit} ${amount === 1 ? "is" : "are"} ${num(total)} seconds.`, `${num(total)} / ${num(f)} = ${num(after)} seconds.`],
          sense: "The end point is the same as without the helper. It only comes sooner.",
          proof: () => (total * climbed(H + c, kT)) / climbed(H, kT),
        };
      }
      const seen = round(f, 2), exact = kT * Math.log(seen);
      return {
        question: `${Helper} makes a reaction ${num(seen)} times as fast at ${T} K, where kT is ${num(kT)} eV. By how much does it lower the hill, in eV?`,
        right: { value: exact, why: `e^(c/(k T)) = ${num(seen)}, so c = ${num(kT)} × ln ${num(seen)} = ${num(exact)} eV.` },
        wrong: [
          { value: kT * Math.log10(seen), why: "You counted in powers of ten. The law counts in powers of e, and one power of ten is 2.3 of those. So take ln.", mistake: "stopped-early", work: [`log ${num(seen)} = ${num(Math.log10(seen))}`, `${num(kT)} × ${num(Math.log10(seen))} = ${num(kT * Math.log10(seen))} eV`] },
          { value: kT * seen, why: "You put the factor itself where its exponent belongs. Take ln of it first.", mistake: "factor-for-exponent", work: [`${num(kT)} × ${num(seen)} = ${num(kT * seen)} eV`] },
          { value: Math.log(seen), why: `That is how many times kT the hill was lowered. One kT is ${num(kT)} eV.`, mistake: "stopped-early", work: [`ln ${num(seen)} = ${num(Math.log(seen))}`] },
        ],
        typed: { unit: "eV", hint: "The factor is e^(c/(k T)). Turn it around with ln." },
        solution: ["Taking c off the hill multiplies the speed by e^(c/(k T)).", `So c/(k T) = ln ${num(seen)} = ${num(Math.log(seen))}.`, `c = ${num(Math.log(seen))} × ${num(kT)} = ${num(exact)} eV.`],
        sense: "You need not know how high the hill was. The factor tells only how much was taken off.",
        proof: () => solve((q) => climbed(1, kT) / climbed(1 + q, kT) - seen, 0, 1.5),
      };
    }
    if (r.chance(0.5)) {
      const tc = r.pick([5, 10, 15, 20, 25, 30, 37]), T1 = tc + 273, H = r.pick([0.7, 0.75, 0.8, 0.9, 1, 1.1, 1.2]), c = r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4]), T2 = (T1 * H) / (H - c), t2 = T2 - 273, body = tc === 37 ? "In your body, at 37 °C," : `At ${tc} °C`;
      return {
        question: `${body} an enzyme lowers a hill of ${num(H)} eV by ${c} eV. How hot, in °C, would one have to make the reaction without the enzyme, to be just as fast? Count only the exponential.`,
        right: { value: t2, why: `H/T must be the same: ${num(H)} / T = ${num(H - c)} / ${T1}. That gives T = ${num(T2, 4)} K, or ${num(t2)} °C.` },
        wrong: [
          { value: T2, why: "That is the temperature in kelvin. The question asks for Celsius, so take off 273.", mistake: "celsius", work: [`${T1} × ${num(H)} / ${num(H - c)} = ${num(T2, 4)}`] },
          { value: (tc * H) / (H - c), why: `You put ${tc} °C into the ratio. It holds only for temperatures counted from absolute zero, so take ${T1} K.`, mistake: "celsius", work: [`${tc} × ${num(H)} / ${num(H - c)} = ${num((tc * H) / (H - c))}`] },
          { value: (T1 * H) / c - 273, why: `You used the ${c} eV that were taken off. What the enzyme leaves standing is ${num(H)} − ${c} = ${num(H - c)} eV.`, mistake: "wrong-hill", work: [`${T1} × ${num(H)} / ${c} − 273 = ${num((T1 * H) / c - 273)} °C`] },
        ],
        typed: { unit: "°C", hint: "The speed goes as e^(−climb/(k T)). When is climb/T the same in both cases? Use kelvin." },
        solution: [`With the enzyme the climb is ${num(H)} − ${c} = ${num(H - c)} eV, at ${T1} K.`, `Without it the climb is ${num(H)} eV. The speed is the same if climb/T is the same.`, `So T = ${T1} × ${num(H)} / ${num(H - c)} = ${num(T2, 4)} K.`, `Take off 273: ${num(t2)} °C.`],
        sense: t2 > 60 ? `None of your cells could stand such a heat. The enzyme does it at ${tc} °C.` : `So the enzyme is worth ${num(t2 - tc, 2)} degrees of warming.`,
        proof: () => solve((q) => warmed(H, T1, q, 500) - climbed(H - c, K * T1) / climbed(H, K * T1), T1 + 1, T1 + 900) - 273,
      };
    }
    const helper = r.pick(HELPERS), p = r.pick([20, 30, 40, 50, 60, 70, 80, 90]), days = r.pick([4, 5, 8, 10, 20, 30, 40]), n = r.pick([2, 3, 4]), after = r.pick([1, 2]), f = 10 ** n, plain = p * (1 - 2 ** (-after / days)), tell = `${num(round(plain, 3))} percent`;
    if ((f * after) / days < 9) return null;
    return {
      question: `X and Y are mixed. In balance ${p} percent of them would be joined, and it takes ${days} days to get halfway there. Now ${helper} is put in, and joining goes ${num(f)} times as fast. How many percent are joined after ${after === 1 ? "one day" : "two days"}?`,
      right: { text: `${p} percent`, value: `${p} percent`, why: `Halfway now takes ${num((days * 24 * 60) / f)} minutes, so after ${after === 1 ? "a day" : "two days"} the balance was reached long ago. And it is the same balance, at ${p} percent.` },
      wrong: [
        { text: "Practically all, 100 percent", value: "100 percent", why: `It gets to its goal ${num(f)} times sooner, but it does not get past it. Coming apart has become faster as well.`, mistake: "one-of-two", work: [`Joining goes ${num(f)} times as fast, so everything is joined`] },
        { text: `About ${tell}`, value: tell, why: `That is how many there would be without the helper. With it everything goes ${num(f)} times as fast.`, mistake: "stopped-early", work: [`${p} × (1 − 2^(−${after}/${days})) = ${num(round(plain, 3))}`] },
        { text: `${num(p / 2)} percent`, value: `${num(p / 2)} percent`, why: "That is halfway, and it was reached long before.", mistake: "stopped-early", work: [`${p} / 2 = ${num(p / 2)}`] },
      ],
      solution: [`Where the balance lies depends on the two ends of the hill, and the helper does not touch them. It stays at ${p} percent.`, `How soon it comes depends on the pass. Halfway takes ${days} days / ${num(f)}, and that is ${num((days * 24 * 60) / f)} minutes.`, `After ${after === 1 ? "a day" : "two days"} this has passed many times over. So ${p} percent are joined.`],
      sense: "Speed and balance are two questions. The pass answers the first, and the two valleys the second.",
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
  spot: "Light meets atoms on two levels. The question is how many go up and down, what heat can do, or when a beam grows.",
  teach: [
    "Think of a narrow stair with a doorman who gives a push to everyone he meets. Whoever stands below goes up, and whoever stands above comes down. He does not ask where they came from. So if 700 stand below and 300 above, he sends more up than down. Light is this doorman. Each push up takes one lump out of the beam. Each push down adds one, going the same way and in step.",
    "So the beam grows if more atoms stand above than below, and fades if more stand below. With equally many nothing changes, and the material is clear.",
    "Besides, atoms come down by themselves now and then, without any light. That is where the light in an oven comes from. Einstein saw that the push down has to exist, and be as strong as the push up. Without it the light of an oven could not get brighter and brighter as it heats up.",
    "Heat alone always leaves fewer above than below: e^(−ħ ω/(k T)) for each one below, which is never more than 1. So a laser needs a pump, something that lifts atoms by a detour and lets them pile up above.",
  ],
  see: {
    demo: { plot: "lasergain" },
    guess: "Set the share of atoms above to 25%, then to 75%. If the beam falls to about a third in the first case, what will it do in the second?",
    saw: "At 25% it fades to 0.37 of what went in. At 75% it grows to 2.72 times, which is just one divided by 0.37. At 50% it stays the same all the way. The difference between above and below decides, and not the number above alone.",
  },
  plan: [
    "How many atoms are above, and how many below?",
    "Light sends both kinds over with the same chance. So take the difference, above minus below.",
    "Above zero: the beam grows. Below zero: it fades.",
    "In heat alone there are e^(−ħ ω/(k T)) above for each one below. That is always less than one.",
    "Falling by itself needs no light. It starts a laser and keeps an oven glowing.",
  ],
  say: {
    ask: "Why can one not make a laser by just heating a gas until most of its atoms are lifted?",
    points: ["Heat lifts atoms, but it brings them down as well", "Boltzmann's law always leaves fewer above than below", "Even endless heat gives only equally many", "So one needs a pump, such as a flash and a third level"],
    model: "Because heat never gets most of them up. The more atoms are above, the more fall back or get pushed down. By Boltzmann's law there are always fewer on the high level than on the low one, and even endless heat would only make them equal. With equally many the light is taken as often as it is given. To get more above, one has to lift them over a third level, with a flash or a current, so that they pile up.",
  },
  step: "Light that makes more light",
  before: { lesson: "brownian-motion", what: "lumps of energy ħ ω, and Planck's law for the light of a hot body" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const kind = r.int(0, 2), unit = r.pick([1000, 2000, 5000, 10000]);
      if (kind === 0) {
        const up = (r.pick([1, 2, 3, 4, 6, 7, 8, 9]) * unit) / 10, down = unit - up, rate = r.pick([1, 2, 5]), a = (up * rate) / 100, b = (down * rate) / 100, net = a - b, grows = net > 0;
        return {
          question: `Of ${num(unit)} atoms ${num(up)} are on the upper level and ${num(down)} on the lower one. A flash of fitting light comes through and sends each atom to the other level with a chance of ${rate} percent. By how many lumps does the light ${grows ? "gain" : "lose"} on average?`,
          right: { value: Math.abs(net), why: `${num(a)} atoms are pushed down and give a lump each, and ${num(b)} are lifted and take one each. The difference is ${num(Math.abs(net))}.` },
          wrong: [
            { value: grows ? a : b, why: `That counts only those that ${grows ? "come down" : "go up"}. The light also ${grows ? "lifts atoms, and that costs it lumps" : "pushes atoms down, and that gives lumps back"}.`, mistake: "one-of-two", work: [`${rate} percent of ${num(grows ? up : down)} = ${num(grows ? a : b)}`] },
            { value: a + b, why: "That is the number of all the jumps. Those up take light away and those down add some, so they work against each other.", mistake: "stopped-early", work: [`${num(a)} + ${num(b)} = ${num(a + b)}`] },
            { value: Math.abs(up - down), why: `That is by how many the levels differ. Only ${rate} percent of the atoms jump.`, mistake: "stopped-early", work: [`${num(Math.max(up, down))} − ${num(Math.min(up, down))} = ${num(Math.abs(up - down))}`] },
          ],
          typed: { unit: "lumps", hint: "Count the lumps given and the lumps taken, and then compare." },
          solution: [`From above ${rate} percent of ${num(up)} come down: ${num(a)} lumps are added.`, `From below ${rate} percent of ${num(down)} go up: ${num(b)} lumps are taken.`, `On balance ${num(Math.max(a, b))} − ${num(Math.min(a, b))} = ${num(Math.abs(net))} lumps are ${grows ? "gained" : "lost"}.`],
          sense: grows ? "More above than below, so the beam grows. This cannot be reached with heat alone." : "More below than above, so the beam fades. That is the usual case.",
          proof: () => { let lumps = 0; for (let i = 0; i < unit; i++) lumps += (i < up ? 1 : -1) * (rate / 100); return Math.abs(lumps); },
        };
      }
      const s = r.pick([10, 20, 30, 40, 45, 50, 55, 60, 70, 80, 90]), hot = r.chance(0.4), [light, E] = r.pick(LIGHTS), stuff = r.pick(["a gas", "a rod of ruby", "a glass tube of gas", "a small crystal", "a dye in a flask"]);
      if (hot) {
        const options = ["It fades", "It grows", "It stays the same"] as const;
        const [glowing, heats] = r.pick([["a gas in a furnace", [1000, 1500, 2000]], ["the gas in a flame", [1500, 2000, 2500]], ["a crystal in a hot oven", [800, 1000, 1200]], ["the gas in an electric arc", [6000, 8000, 10000]], ["a cloud of gas beside a hot star", [8000, 10000, 20000]]] as const), T = r.pick(heats);
        return {
          question: `${capital(glowing)} is kept at ${num(T)} K and has this one temperature all through. A beam of ${light} that fits a step of its atoms is sent through. The light that the atoms give off by themselves does not count. What does the beam do?`,
          right: { text: options[0], value: "fades", why: "At any temperature there are fewer atoms above than below, so more light is taken than given." },
          wrong: [
            { text: options[1], value: "grows", why: "For that more atoms would have to be above than below. Heat lifts atoms, but it never gets that far.", mistake: "hot-does-anything", work: [`${num(T)} K is very hot, so most atoms are lifted`] },
            { text: options[2], value: "same", why: "That needs equally many above and below. Only endless heat would bring that about.", mistake: "hot-does-anything", work: ["In great heat both levels are equally full"] },
          ],
          solution: ["Boltzmann's law gives the number above for each one below: e^(−ħ ω/(k T)).", "The exponent is below zero at every temperature, so this is less than 1.", "Fewer above than below means that more light is taken than given. The beam fades."],
          sense: "It may fade by very little, if the step is small and the gas is hot. But it never grows.",
          proof: () => { const out = beam(Math.exp(-E / (K * T)), 1, 1); return out < 0.99999 ? "fades" : out > 1.00001 ? "grows" : "same"; },
        };
      }
      const verdict = (x: number) => (x > 50 ? "grows" : x < 50 ? "fades" : "same"), text = { grows: "It grows", fades: "It fades", same: "It stays the same" }, now = verdict(s);
      return {
        question: `In ${stuff} ${s} percent of the atoms are on the upper level, and the others on the lower one. A weak beam of ${light} that fits this step is sent through. What happens to its brightness?`,
        right: { text: text[now], value: now, why: `${s} above against ${100 - s} below. Light sends both kinds over with the same chance, so ${now === "same" ? "as much is given as taken" : now === "grows" ? "more is given than taken" : "more is taken than given"}.` },
        wrong: (["grows", "fades", "same"] as const).filter((v) => v !== now).map((v) => ({
          text: text[v], value: v,
          why: v === "grows" ? `There are lifted atoms, and they do give light. But ${s === 50 ? "just as many below take it" : "there are more below that take it"}.` : v === "fades" ? `The atoms below do take light. But ${s === 50 ? "just as many above give it" : "there are more above that give it"}.` : `That is so only with 50 percent above. Here the two sides are not equal.`,
          mistake: "one-of-two", work: [v === "grows" ? `${s} percent can give light` : v === "fades" ? `${100 - s} percent can take light` : "Light goes in and light comes out"],
        })),
        solution: ["Light lifts an atom from below just as easily as it pushes one down from above.", `Of every 100 atoms ${s} can give a lump and ${100 - s} can take one.`, `So on balance ${now === "same" ? "nothing changes" : `the light ${now}`}.`],
        sense: now === "same" ? "Such a material is perfectly clear for this light." : now === "grows" ? "This is a laser material that has been pumped. Heat alone cannot make it so." : "This is how nearly everything around us behaves.",
        proof: () => { const out = beam(s / 100, 1 - s / 100, 2); return out > 1.0001 ? "grows" : out < 0.9999 ? "fades" : "same"; },
      };
    }
    if (level === 2) {
      if (r.chance(0.5)) {
        const x = r.pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 1, 1.2, 1.5, 2, 2.5, 3]), value = 1 / (Math.exp(x) - 1), where = r.pick(["an oven", "a furnace", "a closed hot box", "the inside of a star"]);
        return {
          question: `Atoms and light are in balance in ${where}. For one kind of step ħ ω/(k T) is ${x}. For every atom that falls down by itself, how many are pushed down by the light, on average?`,
          right: { value, why: `Pushed over falling is B I/A, and the balance gives 1/(e^${x} − 1) = 1/(${num(Math.exp(x), 4)} − 1) = ${num(value)} for that.` },
          wrong: [
            { value: Math.exp(-x), why: `You let the atoms come down only by themselves when you wrote the balance. Those that are pushed come down as well.`, mistake: "one-of-two", work: [`${num(Math.exp(x), 4)} p = 1`, `p = ${num(Math.exp(-x))}`] },
            { value: Math.exp(x) - 1, why: "The fraction is turned over. That is how many fall by themselves for each one that is pushed.", mistake: "upside-down", work: [`e^${x} − 1 = ${num(Math.exp(x) - 1)}`] },
            { value: Math.exp(x), why: "That is how many atoms are below for each one above. It is needed for the balance, but the balance still has to be solved.", mistake: "stopped-early", work: [`e^${x} = ${num(Math.exp(x))}`] },
          ],
          typed: { unit: "atoms", hint: "In balance: lifted = fallen + pushed. Lifted and pushed have the same B I for each atom, and there are e^(ħ ω/(k T)) below for each one above." },
          solution: [
            "Let one atom above fall by itself, on average, and let p be pushed down in the same time. So 1 + p come down.",
            `Light lifts an atom below as easily as it pushes one down from above. There are e^${x} = ${num(Math.exp(x), 4)} times as many below, so ${num(Math.exp(x), 4)} × p go up.`,
            `In balance up equals down: ${num(Math.exp(x), 4)} p = 1 + p.`,
            `So p = 1 / (${num(Math.exp(x), 4)} − 1) = ${num(value)}.`,
          ],
          sense: x < 0.65 ? "When the step is small beside kT, the pushing wins. That is one reason why it was first put to use with microwaves." : x <= 1.2 ? "Here the step is about as large as kT, and both ways down matter. In a hotter oven the pushing would win." : "When the step is large beside kT, most atoms fall by themselves. For visible light in a room that is as good as all of them.",
          proof: () => balancedLight(Math.exp(-x), 1),
        };
      }
      const [light, E] = r.pick(LIGHTS), T = r.pick([300, 600, 1000, 1500, 2000, 2500, 3000, 4000, 5000, 6000]), x = E / (K * T), value = 1000 * Math.exp(-x);
      if (value < 1 || value > 930) return null;
      return {
        question: `One lump of a certain ${light} has ${E} eV, and it fits a step of some atoms. They are kept at ${num(T)} K. For every 1,000 atoms on the lower level, how many are on the upper one? (k = 8.617 × 10⁻⁵ eV per kelvin)`,
        right: { value, why: `kT is ${num(K * T)} eV, so the step is ${num(x)} times kT high. And 1,000 × e^(−${num(x)}) = ${num(value)}.` },
        wrong: [
          { value: 1000 / x, why: `You divided by ${num(x)}, as if the number fell evenly. It falls as an exponential.`, mistake: "average-decides", work: [`${E} / ${num(K * T)} = ${num(x)}`, `1,000 / ${num(x)} = ${num(1000 / x)}`] },
          { value: 1000 * Math.exp(x), why: "That puts more above than below. Heat never does that.", mistake: "hot-does-anything", work: [`1,000 × e^${num(x)} = ${num(1000 * Math.exp(x))}`] },
          { value: 1000 - value, why: "That is how many are missing above, compared with below. The question asks how many are there.", mistake: "stopped-early", work: [`1,000 − ${num(value)} = ${num(1000 - value)}`] },
        ].filter((w) => w.value < 1e7),
        typed: { unit: "atoms", hint: "How many times kT is the step? Then use Boltzmann's factor." },
        solution: [`At ${num(T)} K kT is 8.617 × 10⁻⁵ × ${num(T)} = ${num(K * T)} eV.`, `The step costs ${E} / ${num(K * T)} = ${num(x)} times that.`, `So for every 1,000 below there are 1,000 × e^(−${num(x)}) = ${num(value)} above.`],
        sense: "Fewer than 1,000, as it must be in heat. So such a gas takes more of this light than it gives.",
        proof: () => 1000 * climbed(E, K * T),
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const s1 = r.pick([60, 65, 70, 75, 80, 90]), s2 = r.pick([20, 30, 40, 55, 60, 65, 70, 75, 80, 90]), g = r.pick([1.05, 1.1, 1.2, 1.3, 1.5, 2]), p = (2 * s2 - 100) / (2 * s1 - 100), value = g ** p;
      if (Math.abs(p) === 1 || Math.abs(value - 1) < 0.02) return null;
      return {
        question: `When ${s1} percent of the atoms in a rod are on the upper level, a beam comes out ${times(g)} as bright as it went in. By what factor does the beam change when ${s2} percent are on the upper level?`,
        right: { value, why: `What counts is above minus below. That goes from ${2 * s1 - 100} to ${num(2 * s2 - 100)} percent, so the exponent becomes ${num(p)} times as large: ${g}^${p < 0 ? `(${num(p)})` : num(p)} = ${num(value, 4)}.` },
        wrong: [
          { value: g ** (s2 / s1), why: "You compared only the numbers above. The atoms below take light away, so the difference counts.", mistake: "one-of-two", work: [`${s2} / ${s1} = ${num(s2 / s1)}`, `${g}^${num(s2 / s1)} = ${num(g ** (s2 / s1), 4)}`] },
          { value: g * p, why: `You multiplied the factor by ${num(p)}. But the beam grows by the same factor in every slice, so ${num(p)} belongs in the exponent.`, mistake: "factor-for-exponent", work: [`${g} × ${num(p)} = ${num(g * p)}`] },
          { value: 1 / value, why: s2 > 50 ? "More above than below makes the beam grow, so the factor is above 1." : "With more below than above the beam fades, so the factor is below 1.", mistake: "upside-down", work: [`1 / ${num(value, 4)} = ${num(1 / value, 4)}`] },
          { value: (g * s2) / s1, why: "You let the brightness go evenly with the number of lifted atoms. Without any lifted atoms it would then be zero at once.", mistake: "average-decides", work: [`${g} × ${s2} / ${s1} = ${num((g * s2) / s1)}`] },
        ].filter((w) => w.value > 0),
        typed: { unit: "times", hint: "The beam goes as e to a power, and this power goes with above minus below." },
        solution: [
          "In every thin slice the beam gains or loses a share in proportion to above minus below. So it goes as e^(c × (above − below)).",
          `At first this difference is ${s1} − ${100 - s1} = ${2 * s1 - 100} percent. Then it is ${s2} − ${100 - s2} = ${num(2 * s2 - 100)} percent.`,
          `The exponent is therefore ${num(2 * s2 - 100)} / ${2 * s1 - 100} = ${num(p)} times the old one.`,
          `The factor is ${g}^${p < 0 ? `(${num(p)})` : num(p)} = ${num(value, 4)}.`,
        ],
        sense: s2 > 50 ? "Above a half the beam always grows, and more so the more atoms are up." : "Below a half the same rod swallows light instead of adding to it.",
        proof: () => { const reach = solve((q) => beam(s1 / 100, 1 - s1 / 100, q) - g, 0, 20); return beam(s2 / 100, 1 - s2 / 100, reach); },
      };
    }
    if (kind === 1) {
      const x = r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5]), value = 1 / (1 - Math.exp(-x));
      return {
        question: `Somebody works out the light in a hot oven but forgets that light can also push atoms down. So only lifting and falling by itself are balanced. For a step with ħ ω/(k T) = ${x}, how many times as bright is the real oven as this result?`,
        right: { value, why: `Without the push the balance gives e^(−${x}) = ${num(Math.exp(-x))} times A/B. The true one is 1/(e^${x} − 1) = ${num(1 / (Math.exp(x) - 1))} times A/B. The ratio is ${num(value)}.` },
        wrong: [
          { value: 1 / (Math.exp(x) - 1), why: "That is the true brightness in units of A/B. It still has to be compared with the wrong one.", mistake: "stopped-early", work: [`1/(e^${x} − 1) = ${num(1 / (Math.exp(x) - 1))}`] },
          { value: 1 - Math.exp(-x), why: "That would make the real oven darker than the result. But the push down lets more light build up, for every pushed atom adds some.", mistake: "upside-down", work: [`1 − e^(−${x}) = ${num(1 - Math.exp(-x))}`] },
          { value: Math.exp(-x), why: "That is what comes out without the push down, in units of A/B. It is not yet the comparison.", mistake: "stopped-early", work: [`e^(−${x}) = ${num(Math.exp(-x))}`] },
          { value: 1, why: "The push down adds light, and the more light there is, the more it adds. In a hot oven that changes the balance.", mistake: "one-of-two", work: ["Leave out one way, and the balance is the same"] },
        ],
        typed: { unit: "times", hint: "Write the balance up = down twice, once with the push B I and once without it. Solve both for I." },
        solution: [
          `For each atom above there are e^${x} = ${num(Math.exp(x), 4)} below.`,
          `Without the push: ${num(Math.exp(x), 4)} × B I = A, so I = ${num(Math.exp(-x))} × A/B.`,
          `With it: ${num(Math.exp(x), 4)} × B I = A + B I, so I = A/B / (${num(Math.exp(x), 4)} − 1) = ${num(1 / (Math.exp(x) - 1))} × A/B.`,
          `The real one is ${num(1 / (Math.exp(x) - 1))} / ${num(Math.exp(-x))} = ${num(value)} times as bright.`,
        ],
        sense: "The hotter the oven, the smaller ħ ω/(k T) gets, and the worse the wrong result. It could never pass A/B, while real ovens get brighter and brighter.",
        proof: () => balancedLight(Math.exp(-x), 1) / balancedLight(Math.exp(-x), 0),
      };
    }
    const g = r.pick([1.05, 1.08, 1.1, 1.15, 1.2, 1.3, 1.5]), R = r.pick([0.9, 0.95, 0.98, 0.99]), goal = r.pick([10, 100, 1000, 10000]), net = g * R, n = Math.log(goal) / Math.log(net);
    if (net < 1.02 || n > 200 || n < 8) return null;
    const whole = Math.ceil(n);
    return {
      question: `In a laser the light goes back and forth between two mirrors. On each pass the rod makes it ${g} times as bright, and at each mirror the share ${R} of it is sent back. After how many passes, each with its mirror, is it ${num(goal)} times as bright for the first time?`,
      right: { value: whole, why: `One pass with its mirror gives ${g} × ${R} = ${num(net, 4)}. And ${num(net, 4)} to the power ${whole} is the first that is above ${num(goal)}.` },
      wrong: [
        { value: Math.ceil(Math.log(goal) / Math.log(g)), why: "You left out what is lost at the mirrors. Each pass brings the gain and the loss together.", mistake: "one-of-two", work: [`ln ${num(goal)} / ln ${g} = ${num(Math.log(goal) / Math.log(g))}`, `So ${Math.ceil(Math.log(goal) / Math.log(g))} passes`] },
        { value: (goal - 1) / (net - 1), why: `You gave the same gain of ${num(net - 1)} each time, counted from the start. But each pass grows on what the last one has made.`, mistake: "steps-added", work: [`${num(goal - 1)} / ${num(net - 1)} = ${num((goal - 1) / (net - 1))}`] },
        { value: goal / net, why: `You divided by the factor of one pass. It has to be multiplied by itself until it gives ${num(goal)}.`, mistake: "steps-added", work: [`${num(goal)} / ${num(net, 4)} = ${num(goal / net)}`] },
      ],
      typed: { unit: "passes", hint: "What does one pass with its mirror do in all? Then ask how often you have to multiply by that." },
      solution: [
        `One pass and one mirror: ${g} × ${R} = ${num(net, 4)}.`,
        `After n passes the light is ${num(net, 4)}^n times as bright.`,
        `This reaches ${num(goal)} when n = ln ${num(goal)} / ln ${num(net, 4)} = ${num(Math.log(goal))} / ${num(Math.log(net))} = ${num(n, 4)}.`,
        `So ${whole - 1} passes are not enough, and ${whole} are.`,
      ],
      sense: "Light needs only a few billionths of a second for each pass, so all this takes less than a millionth of a second. It stops growing when the lifted atoms are used up.",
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
    "1cyu37h": {
      idea: "lucky-few", level: 1,
      typed: [
        { value: 1.034, why: "You divided the two exponents. But the amounts are e to these powers, and there the difference counts.", mistake: "average-decides", work: ["17.00 / 16.44 = 1.03"] },
        { value: 0.56, why: "0.56 is the difference of the exponents. The factor is e to this power.", mistake: "factor-for-exponent", work: ["17.00 − 16.44 = 0.56"] },
        { value: 1.5, why: "You compared 30 with 20. The Celsius scale begins at an arbitrary place, and the vapor does not go in proportion to the temperature anyway.", mistake: "celsius", work: ["30 / 20 = 1.5"] },
      ],
      solution: ["The vapor goes as e^(−W/(k T)). So the ratio of the two amounts is e^(−16.44) / e^(−17.00).", "Dividing two powers of e means taking the difference: 17.00 − 16.44 = 0.56.", "e^0.56 = 1.75, so there is 1.75 times as much vapor over the warmer water."],
      sense: "Warmer must mean more, and it does. But the absolute temperature has grown by only 3 percent, from 293 to 303 K.",
    },
    // Water stands in a sealed bottle for a month, and its level does not change.
    "13pdpj1": {
      idea: "two-way-traffic", level: 1, options: [{ mistake: "balance-is-rest" }, null, { mistake: "first-suspect" }],
      solution: ["How many molecules leave the water depends on the water: on its temperature, and on the energy W that it costs. A lid changes neither.", "So they leave as fast as on the first day.", "The level stays the same. Then just as many must come back from the vapor each second."],
      sense: "Open the bottle, and the level begins to sink. The leaving has not become any faster. Only the way back is missing now.",
    },
    // A hot wire gives off electrons. You double the voltage on the plate, and the current hardly changes.
    "6r58t5": {
      idea: "hot-wire", level: 1, options: [{ mistake: "wrong-bottleneck" }, { mistake: "wrong-bottleneck" }, null],
      solution: ["The current counts how many electrons arrive in a second.", "How many come out of the wire depends on its heat, by e^(−W/(k T)). The plate has no part in that.", "The plate pulls across all that come out, already before you doubled the voltage.", "So there are no more to be had. The electrons only arrive faster."],
      sense: "Turn up the heating of the wire instead, and the current rises at once. From 2,000 to 2,100 K it becomes three to four times as large.",
    },
    // The gas is thinned to 1/100 of its density. How many times larger is the share of atoms that are ionized?
    uigdd4: {
      idea: "torn-apart", level: 2,
      typed: [
        { value: 100, why: "Take the root. An electron has to meet an ion, and the share counts for both of them.", mistake: "lost-root", work: ["100 times thinner, 100 times the share"] },
        { value: 1, why: "The atoms come apart as easily as before, that is true. But the pieces now meet much more seldom.", mistake: "one-of-two", work: ["The same temperature, the same share: a factor of 1"] },
        { value: 0.1, why: "That is how the number of free electrons in a cubic meter changes. For each atom there are more of them, not fewer.", mistake: "upside-down", work: ["1 / √100 = 0.1"] },
        { value: 10000, why: "You squared the 100. The share itself stands squared in the rule, so you have to take a root.", mistake: "lost-root", work: ["100² = 10,000"] },
      ],
      solution: ["Let x be the share that is ionized, and n the number of atoms in a cubic meter. Then n₁ = n₂ = x n, and n₃ is nearly n.", "The rule n₁ n₂/n₃ becomes x² n. At a fixed temperature it does not change.", "n falls to 1/100, so x² must become 100 times as large.", "x becomes √100 = 10 times as large."],
      sense: "In each cubic meter there are now 100 times fewer atoms, and 10 times as large a share of them is apart. So there are 10 times fewer free electrons.",
    },
    // A star shows only faint lines of hydrogen. What can you conclude?
    "12ajl9z": {
      idea: "room-and-price", level: 2, options: [{ mistake: "faint-means-few" }, { mistake: "one-of-two" }, null],
      solution: ["The visible lines of hydrogen come only from atoms whose electron is lifted one level and still there.", "In a cool star hardly any electron is lifted, so the lines are faint.", "In a very hot star nearly all electrons are torn off, and the lines are faint again.", "So the star is either much cooler or much hotter than about 10,000 degrees. The lines of other atoms tell which."],
      sense: "The Sun is on the cool side. Its hydrogen lines are modest, though it is mostly hydrogen.",
    },
    // The hill from X + Y to XY is 0.7 eV high, and the reaction gives out 0.5 eV. The hill back?
    "1q0mjl1": {
      idea: "hill", level: 1,
      typed: [
        { value: 0.2, why: "That would mean that XY lies higher than X and Y did. But the reaction gave out energy, so XY lies lower.", mistake: "wrong-hill", work: ["0.7 − 0.5 = 0.2 eV"] },
        { value: 0.7, why: "That is the hill on the way there. XY starts from another height.", mistake: "one-of-two", work: ["The same pass, so the same climb: 0.7 eV"] },
        { value: 0.5, why: "That brings XY only back to the height of the start. The hill still stands above that.", mistake: "stopped-early", work: ["Put the 0.5 eV back in"] },
      ],
      solution: ["Take X and Y apart as height 0. The top of the hill is at 0.7 eV.", "The reaction gives out 0.5 eV, so XY lies at −0.5 eV.", "From there to the top it is 0.7 + 0.5 = 1.2 eV."],
      sense: "The way back is the harder climb. That is why XY keeps so well in the cold.",
    },
    // Milk keeps for a week in the refrigerator but spoils in a day on the table.
    "1t4ag5f": {
      idea: "lucky-few", level: 2, options: [{ mistake: "first-suspect" }, { mistake: "first-suspect" }, null],
      solution: ["To spoil the milk, molecules in it have to get over a hill. Only those with much more than the average energy can.", "How many have that much goes as e^(−H/(k T)). A few percent off T make the exponent a few percent larger.", "The exponent is about 30. Six percent of that is nearly 2, and e² is about 7.", "So in the cold it goes about seven times as slowly: a week instead of a day."],
      sense: "In the freezer it keeps for months, for the same reason and because the water is frozen.",
    },
    // A reaction doubles its speed for every 10 °C. How many times faster is it at 60 °C than at 20 °C?
    zx1h7c: {
      idea: "lucky-few", level: 1,
      typed: [
        { value: 8, why: "You added the doublings. But each one doubles what the last one has already doubled.", mistake: "steps-added", work: ["4 steps × 2 = 8"] },
        { value: 4, why: "4 is the number of steps. Each of them doubles the speed.", mistake: "stopped-early", work: ["(60 − 20) / 10 = 4"] },
        { value: 3, why: "You compared 60 with 20. The speed does not go in proportion to the temperature, and the Celsius scale begins at an arbitrary place.", mistake: "celsius", work: ["60 / 20 = 3"] },
        { value: 1.137, why: "That is how much the absolute temperature grows. The speed depends on the rare lucky molecules, and there are far more of them.", mistake: "average-decides", work: ["333 / 293 = 1.14"] },
      ],
      solution: ["From 20 to 60 °C are 40 degrees, so four steps of ten degrees.", "Each step makes it twice as fast as it was.", "2 × 2 × 2 × 2 = 16."],
      sense: "A thing that takes 16 hours at room temperature is done in one hour at 60 °C.",
    },
    // A reaction has come to balance with half of the molecules joined. You now add a catalyst.
    "3jvvs4": {
      idea: "catalyst", level: 1, options: [null, { mistake: "one-of-two" }, { mistake: "first-suspect" }],
      solution: ["In balance as many molecules join each second as come apart.", "The catalyst lowers the pass between the two sides. Both ways go over the same pass.", "So both get faster by the same factor, and they are still equal. The half stays a half."],
      sense: "It would have helped before the balance was reached. Then it would have been there much sooner.",
    },
    // Leave out the third process, so that light can lift atoms but never push them down.
    lkcke2: {
      idea: "light-and-atoms", level: 3, options: [null, { mistake: "one-of-two" }, { mistake: "first-suspect" }],
      solution: ["Without the push the balance is N₁ B I = N₂ A. So the light is I = (A/B) × N₂/N₁.", "Boltzmann says N₂/N₁ = e^(−ħ ω/(k T)), and that is always below 1.", "So I could never get above A/B, however hot the oven is.", "But a real oven gets brighter without limit as it heats up. So something is missing, and it is the push down by the light itself."],
      sense: "With the push the balance gives Planck's law, just as it is measured.",
    },
    // What must be true of the atoms in a laser that is never true of atoms simply kept hot?
    ledrty: {
      idea: "light-and-atoms", level: 1, options: [{ mistake: "hot-does-anything" }, null, { mistake: "first-suspect" }],
      solution: ["Light pushes atoms down as easily as it lifts them. So a beam grows only if more atoms are above than below.", "In heat there are e^(−ħ ω/(k T)) above for each one below. That is less than one at every temperature.", "So a laser needs what heat cannot do: more atoms on the upper level than on the lower one."],
      sense: "It takes a pump, for instance a flash that lifts atoms to a third level, from which they drop to the middle one and pile up.",
    },
  },
};
