/** The coach for "Energy is never lost". See README.md in the folder above. */
import type { Random } from "../random";
import { area, type Case, fromCases, moving, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { an, capital, G_EARTH as g, num, PEOPLE, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "energy-is-stuff", habit: "picture", name: "Pictured energy as a stuff",
    thinking: "We say that energy is stored, that it flows and leaks out. So it is natural to picture a fine fluid that sits in things. And what does not come out any more must still be sitting inside.",
    why: [
      "Let a ball drop. Halfway down, half of the energy is in its height and half in its movement. Which part of the ball would hold the fluid of height? Nothing inside the ball knows how high it is.",
      "People once took heat for such a fluid. Then somebody drilled a cannon under water with a blunt drill. The water boiled, and heat came for as long as the horses kept turning the drill. A stuff would have run out.",
    ],
    fix: "Treat energy as a number that you work out from heights, speeds, temperatures and so on. Ask how large it is now, and in which places.",
    always: "Energy is a number to work out, not a stuff to look for.",
  },
  {
    id: "each-kind-stays", habit: "part", name: "Kept each kind fixed",
    thinking: "The law says that energy stays the same. So it sounds as if every number in it stayed the same: the energy of height, the energy of movement, even the speed.",
    why: [
      "Take a purse with two pockets, and move some coins from the left one to the right one. The left one holds less, the right one holds more, and you are as rich as before. The law speaks of the purse, and not of the pockets.",
      "Throw your keys up and watch. At the top they stand still for an instant. The movement has gone down to nothing, and the height has grown by just as much.",
    ],
    fix: "Write all the kinds side by side and add them up. Only the sum is fixed.",
    always: "Only the sum is fixed. Each part may change.",
  },
  {
    id: "used-up", habit: "everyday", name: "Thought it gets used up",
    thinking: "The ball lies still, the battery is flat, the tank is empty. It looks as if the energy had been eaten: by the lamp, by the rubbing, or by gravity. We even say that we use energy.",
    why: [
      "Rub your hands together hard for ten seconds. The movement stops, and your palms are warm. That is where it went.",
      "James Joule measured it. He let weights sink and stir some water. For the same work the water got warmer by the same amount, every time. Nothing was missing. And gravity does not eat it either: it gives back on the way down what it took on the way up.",
    ],
    fix: "When energy seems to be gone, ask for the next place: heat, sound, light, or something that crossed the wall.",
    always: "Ask where it went. It is always somewhere.",
  },
  {
    id: "clever-machine", habit: "everyday", name: "Hoped a better design could do it",
    thinking: "People have built so many astonishing things, and a better design mostly does a better job. So it seems that the right design might manage this too, above all when nobody can point to the mistake.",
    why: [
      "Follow it once around. Then every weight, wheel and magnet is back where it was. What each of them gave on the way down it has taken again on the way up. Nothing is left over for a lamp, however many parts there are.",
      "People have tried for some eight hundred years, with thousands of designs. Not one has ever run. The law was not made to annoy them. It is what all these failures taught us.",
    ],
    fix: "Do not hunt for the mistake in the details. Draw a box around the machine, and ask what goes in and what comes out in one round.",
    always: "Draw a box around it. What goes in, and what comes out?",
  },
  {
    id: "forgot-rubbing", habit: "limits", name: "Left out the rubbing",
    thinking: "In many exercises friction is left out, and then things swing and turn for ever. It is tempting to take that for the real thing, or to forget the small part that goes into heat.",
    why: [
      "Turn a bicycle upside down and spin the front wheel. It is very well made, and yet after a few minutes it has come to rest. Listen, and you hear a soft hum. That is the spin on its way out.",
      "A small leak is enough. If a wheel loses one part in a hundred at every turn, then after 500 turns less than one part in a hundred is left.",
    ],
    fix: "Look whether the question says \"without friction\". If it does not, set a part aside for heat.",
    always: "Real machines always pay a little in heat.",
  },
  {
    id: "left-out", habit: "part", name: "Counted only one part",
    thinking: "One number in the question stands out, and you worked with that. Another one belongs to it quietly: the second weight, the height, a factor in the formula, or one more thing that changes.",
    why: [
      "Carry one bag of flour up one floor. Then carry four bags up one floor, and then four bags up three floors. Your legs tell you that both numbers count: how much, and how high.",
      "With money it is the same. If you forget one pocket when you count, some of it seems to have vanished, or to have come out of nothing.",
    ],
    fix: "Before you calculate, list everything that changes and every factor in the formula. At the end tick them off.",
    always: "List every part first, and only then calculate.",
  },
  {
    id: "mass-is-weight", habit: "names", name: "Took kilograms for newtons",
    thinking: "In daily life mass and weight are one thing. So it is easy to lose track of which number still needs the 9.8, and which one already has it inside.",
    why: [
      "A joule is one newton over one meter. A kilogram is not a newton: the Earth pulls each kilogram with 9.8 of them. A liter of milk pulls on your hand like ten small apples, and not like one.",
      "On the Moon the same 3 kg cat on the same 2 m fence would have stored only 10 J. The kilograms and the meters are the same there. So the g has to be in the formula.",
    ],
    fix: "If you are given kilograms, multiply by 9.8 to get the weight. If you are given newtons, that has already been done.",
    always: "Kilograms need the 9.8. Newtons have it inside already.",
  },
  {
    id: "force-alone", habit: "part", name: "Let the forces alone decide",
    thinking: "Two things hold each other in balance, so it seems that they must pull equally hard. On a kitchen balance that is right, because its two arms are equally long.",
    why: [
      "Push a door open with one finger at the handle. Now try it with the same finger close to the hinge. It hardly moves. Where you push counts as much as how hard.",
      "On a seesaw a child can lift a grown-up who sits close to the middle. The child goes down a long way, and the grown-up comes up only a little. That is the price for the smaller force.",
    ],
    fix: "Ask how far each one would move in a tiny tilt. Multiply every force by that distance, and compare those numbers.",
    always: "Force times distance balances, not the force alone.",
  },
  {
    id: "high-means-fast", habit: "names", name: "Took high for fast",
    thinking: "At the highest point there is the most energy of height, and the swing looks wildest up there. So it seems that the speed must be largest there too.",
    why: [
      "Watch a child on a swing. At the highest point it hangs still for an instant. That is the moment when you can take hold of the swing. At the bottom you had better not stand in its way.",
      "The energy can be in the height or in the movement. What is in the one is missing in the other. So the greatest height goes with the smallest speed.",
    ],
    fix: "Ask how much height has been given up so far. That is what the movement has now.",
    always: "Highest is slowest, lowest is fastest.",
  },
  {
    id: "forgot-square", habit: "scaling", name: "Forgot the square",
    thinking: "Twice the speed, twice the energy. Half the height, half the speed. Such even steps are right for so many things that one takes them without noticing.",
    why: [
      "On a dry road a car at 50 km/h needs about 14 m to brake to a stop. At 100 km/h it needs about 55 m, four times as much. The brakes push no harder, so there must have been four times the energy to take away.",
      "Or work it out for 1 kg. At 2 m/s it is ½ × 2 × 2 = 2 J. At 4 m/s it is ½ × 4 × 4 = 8 J. Twice the speed has made it four times as much.",
    ],
    fix: "Write v² as v × v. When the speed changes, both of them change. Going back from energy to speed takes a square root.",
    always: "Twice as fast is four times the energy.",
  },
  {
    id: "mass-matters", habit: "everyday", name: "Thought the mass must matter",
    thinking: "A heavy thing hits harder and has more energy, and that is true. From there it is a short step to say that it must also be faster, or that nothing can be said without knowing how heavy it is.",
    why: [
      "Let a child and a grown-up start from the same height on two equal swings, side by side. They stay together all the way down.",
      "Twice the mass has twice the energy to give. But it also takes twice the energy to bring it to the same speed. The two cancel, whatever the mass is.",
    ],
    fix: "Write m g h = ½ m v², and look: m stands on both sides, so it drops out.",
    always: "If the mass stands on both sides, strike it out.",
  },
  {
    id: "lost-unit", habit: "units", name: "Lost a unit on the way",
    thinking: "The way was right, and one step between the units slipped by: grams and kilograms, millimeters and meters, minutes and seconds, or a power of ten. On paper a number looks the same whatever stands behind it.",
    why: [
      "The formulas are made for kilograms, meters and seconds. One gram is 0.001 kg. Put in 1 instead, and a paper clip would hold as much energy as a full bottle of water.",
      "Test it with something you know. A small apple lifted by one meter takes one joule. If you forget that the apple has 100 grams and not 100 kilograms, it comes out as heavy as a grown-up with a suitcase.",
    ],
    fix: "Turn everything into kilograms, meters and seconds before you put it into a formula. Turn the result into the unit that is asked for at the very end.",
    always: "Kilograms, meters and seconds first, then the formula.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers and put them together the other way around: times instead of divided, plus instead of minus, or one number in the place of the other. A formula turns over easily when the numbers are strange.",
    why: [
      "A quick test shows it. Make one number much larger, and ask what should happen. If you push a lever much farther out, you should need less force. If your way gives more, it is turned over.",
      "The same with plus and minus. What one side gains, the other has to give. If both gain at once, you have made energy out of nothing.",
    ],
    fix: "Say it in words before you trust it: more of this makes more, or less, of that?",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "only-one-law", habit: "part", name: "Kept only one of the laws",
    thinking: "This lesson is about energy, so it seems that only the energy has to come out even, and that everything else is free to change.",
    why: [
      "Rub a balloon on your hair. It becomes negative, and your hair becomes positive by exactly the same amount. No charge was made. It only changed places.",
      "Nature keeps several accounts at the same time. For a trip you need money and also time. Having enough of the one does not help if the other is missing.",
    ],
    fix: "Go through the accounts one by one: energy, charge, baryons, leptons. Every one of them has to come out even.",
    always: "Check every count, not only the energy.",
  },
  {
    id: "still-usable", habit: "limits", name: "Still there, so still usable",
    thinking: "If energy is never lost, it should be possible to gather it up and use it again. With money or with water it is just like that.",
    why: [
      "Let a drop of ink fall into a glass of water. After a while the whole glass is light blue. All of the ink is still there. Now try to get the drop back.",
      "The air in your room holds more than ten million joules of heat at this moment. Yet you cannot boil an egg with it. Heat does something only on its way to a colder place, and everything around you is equally warm.",
    ],
    fix: "Ask two separate questions: how much energy is there, and how far has it spread?",
    always: "Ask how much there is, and also how spread out it is.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you need it. But it is a number from the middle of the way, and it feels like the answer because it took some work to get there.",
    why: [
      "The unit gives it away. If v² = 16, then 16 is not a speed. It is in meters squared per second squared, and nobody has ever driven at that. The speed is the root, 4 m/s.",
      "On a seesaw 300 N × 2 m = 600 is not a push yet. It says what your push has to make up for, and that still depends on how far out you push.",
    ],
    fix: "Before you answer, say what your number is, with its unit. Then compare it with the last sentence of the question.",
    always: "Name your number and its unit, then read the question once more.",
  },
];

const oneOf = (r: Random, ways: (() => Made | null)[]): Made | null => r.pick(ways)();
/** "1.2 million" for large numbers of joules. */
const large = (x: number): string => (Math.abs(x) >= 1e6 && Math.abs(x) < 1e9 ? `${num(x / 1e6)} million` : num(x));
/** A whole number with commas, also from a million on, for sums that are written out. */
const full = (x: number): string => Math.round(x).toLocaleString("en-US");
const G10 = "Take g = 10 m/s².";
/** The speed of something that slides or swings down without rubbing, found by falling in small steps. */
const fallSpeed = (h: number, gravity: number, start = 0) => { const b = moving({ y: h, vy: -start }, () => [0, -gravity], (q) => q.y <= 0, Math.sqrt((2 * h) / gravity) / 20000); return Math.abs(b.vy); };

const totalCases: Record<Level, ((r: Random) => Case)[]> = {
  1: [
    (r) => {
      const [place, what, moved, turns] = r.pick([["a sealed space station", "Somebody pedals on an exercise bike, a lamp burns and a pot of soup cools down", "The soup has less than before, and the air has more.", "food into movement, light into heat"], ["a closed, well insulated barn", "A cat chases a ball, a candle burns and a block of ice melts", "The candle has less than before, and the air and the ice have more.", "food into movement, the wax of the candle into light and heat"], ["a submarine that lets nothing in or out", "The motor hums, people eat and a clock ticks", "The battery and the food have less than before, and the air has more.", "the battery into movement, movement into heat"], ["a sealed box", "A toy car runs down its spring, hits the wall and stops", "The spring has less than before, and the wall, the car and the air have more.", "the spring into movement, movement into heat"]] as const);
      return {
        question: `Think of ${place} with walls that let no heat and no light through. ${what}. What does the law say about the energy inside?`,
        right: ["All kinds together make the same number as before", "Every kind changes, and what one gives up the others take on. The sum stays."],
        wrong: [
          ["Each kind of energy stays as large as it was", "Look at the movement alone: it comes and goes. Only the sum of all kinds is fixed.", "each-kind-stays"],
          ["There is less of it, because a part has been used up", "What was used has only changed its kind. Most of it is now heat in the air and the walls.", "used-up"],
          ["The energy stays in the things that had it at the start", `It does not sit in things like a stuff. ${moved}`, "energy-is-stuff"],
        ],
        solution: ["Nothing crosses the wall, so nothing is added and nothing is taken away.", `Inside, the kinds change into each other all the time: ${turns}.`, "Add up all kinds before and after, and the two sums are equal."],
        sense: "It works without knowing any detail of what goes on inside. That is the strength of the law.",
        because: "If the sum could change by itself, one could wait until it had grown, take the extra out and drive a machine with it for ever.",
      };
    },
    (r) => {
      const [story, warm, better] = r.pick([["A swing is let go and comes to rest after some minutes", "the air, the ropes and the bearing", "In thinner air and with better bearings it swings longer."], ["You stir your tea, and after a while it stands still again", "the tea itself", "Honey stops much sooner than tea, because it rubs harder."], ["A sled slides down a hill and stops in the flat field", "the snow, the runners and the air", "On ice it goes farther, because less is lost at each meter."], ["A dropped ball bounces lower and lower and lies still in the end", "the ball, the floor and the air", "Squash players warm up the ball by hitting it."]] as const);
      return {
        question: `${story}. Where is the energy now?`,
        right: [`It is a little heat in ${warm}`, "Rubbing turns ordered movement into the jiggling of atoms. It is too little to feel, but it can be measured."],
        wrong: [
          ["Nowhere any more, because it was used up bit by bit on the way", "No experiment has ever found energy missing. It has only taken a form that you do not see.", "used-up"],
          ["Gravity has taken it back and keeps it now", "Gravity trades height for speed and back without any loss. It keeps nothing for itself.", "used-up"],
        ],
        solution: ["At the start there was energy of height or of movement.", "At the end nothing is high and nothing moves, so it must be somewhere else.", `All the way there was rubbing, and rubbing warms things. So it is now heat in ${warm}.`],
        sense: better,
        because: "Do it a thousand times in a well insulated box, and a thermometer in the box climbs by just the right amount.",
      };
    },
  ],
  2: [
    (r) => {
      const [box, more, comes, goes] = r.pick([["a house in winter", "The heating keeps running, and yet the house gets colder", "the fuel or the current for the heating", "heat, through the walls, the windows and the roof"], ["a pot of water on a low flame", "The flame burns, and yet the water gets no hotter any more", "the heat of the flame", "heat from the pot, and with the steam"], ["your body", "You eat, and yet you do not get any heavier or warmer", "your food", "heat, and as the work that you do"]] as const);
      return {
        question: `Look at ${box}. ${more}. Does the law of energy fail here?`,
        right: ["No, but one must also count what goes out", "The law speaks of the total only for a closed box. In an open one the total changes by what comes in less what goes out."],
        wrong: [
          ["Yes, a part of the energy is destroyed", "It goes out as heat. Outside you could find and measure all of it.", "used-up"],
          ["No, because the energy inside always stays the same", "It does so only if nothing comes in and nothing goes out. Here both happen all the time.", "each-kind-stays"],
        ],
        solution: ["Draw a line around the thing. What crosses it?", `Energy comes in with ${comes}.`, `Energy goes out as ${goes}.`, "What is inside changes by the difference of the two. So the law holds, if you count what crosses the line."],
        sense: "It is like a bathtub with an open tap and an open drain. The water can rise, fall or stand still.",
        because: "Put a much larger box around everything, with the air outside in it, and for this box the total does not change at all.",
      };
    },
  ],
  3: [
    (r) => {
      const [thing, hope, truth] = r.pick([
        ["the refrigerator running with its door open", "to cool down the kitchen", "The back of the refrigerator gives off all the heat that it took from the kitchen, and the heat from its motor as well."],
        ["a strong electric fan running", "to cool down an empty room for later", "The fan stirs the air, the air rubs and comes to rest, and all the electricity ends up as heat."],
      ] as const);
      return {
        question: `On a hot day somebody leaves ${thing}, ${hope}. The windows and doors of the room are shut. What happens to the temperature in it?`,
        right: ["It goes up, because electricity comes in and nothing goes out", truth],
        wrong: [
          ["It goes down, because the machine is made for cooling", "Look at the whole room. The machine only moves heat about inside it, and adds its own.", "left-out"],
          ["It stays the same, because the energy in a closed room cannot change", "The room is not closed for electricity. What comes in through the wire stays inside as heat.", "left-out"],
        ],
        solution: ["Draw a box around the whole room.", "Through the wire energy comes in, joule after joule.", "Through walls and windows hardly anything goes out at first.", "So the energy inside grows, and in the end it is all heat. The room gets warmer."],
        sense: "A machine that cools a room has to put the heat outside. That is why air conditioners have a part on the outer wall.",
        because: "Touch the machine: its motor is warm. A box that contains one more warm thing, and loses nothing, cannot be colder.",
      };
    },
  ],
};
const makeTotal = (r: Random, level: Level): Made | null => {
  if (level === 1 && r.chance(0.55)) return oneOf(r, [
    () => {
      const [thing, sizes] = r.pick([["A roller coaster car", [40000, 60000, 90000]], ["A child on a swing", [120, 150, 240]], ["A skateboarder in a half-pipe", [600, 900, 1200]], ["A pendulum", [5, 8, 12, 20]]] as const), E = r.pick(sizes), h = round(E * r.pick([0.2, 0.3, 0.4, 0.6, 0.75]), 4);
      return {
        question: `${thing} starts from rest at the highest point with ${num(E)} J, all of it in the height. A moment later ${num(h)} J of it are still in the height. How much is in the movement now, if nothing rubs?`,
        right: { value: E - h, why: `Both together must still make ${num(E)} J, so ${num(E)} − ${num(h)} = ${num(E - h)} J are in the movement.` },
        wrong: [
          { value: E, why: `Then there would be ${num(E + h)} J altogether, more than at the start. What is in the movement is missing in the height.`, mistake: "each-kind-stays", work: [`The energy stays ${num(E)} J.`] },
          { value: h, why: "The two need not be equal. Their sum has to be right.", mistake: "left-out", work: [`As much as in the height: ${num(h)} J`] },
          { value: E + h, why: "You added. The movement gets only what the height has given up.", mistake: "upside-down", work: [`${num(E)} + ${num(h)} = ${num(E + h)} J`] },
        ],
        typed: { unit: "J", hint: "What do height and movement make together, at every moment?" },
        solution: [`At the start the sum is ${num(E)} J, and nothing gets lost.`, `So height and movement together are ${num(E)} J at every moment.`, `Height has ${num(h)} J, so movement has ${num(E)} − ${num(h)} = ${num(E - h)} J.`],
        sense: "At the lowest point the height has given up everything, and all of it is movement.",
        proof: () => { let height = E, movement = 0; const bit = (E - h) / 1000; while (height > h + bit / 2) { height -= bit; movement += bit; } return movement; },
      };
    },
    () => {
      const F = r.pick([8, 9, 10, 11, 12, 14]), W = r.pick([0.5, 1, 1.5, 2]), S = r.pick([0.5, 1, 1.5, 2]), heat = F - W - S, who = r.pick(PEOPLE);
      if (W > 0.17 * F) return null; // Muscles cannot turn more than about a quarter of what they burn into work.
      return {
        question: `${who} eats food with ${F} million joules in one day. ${num(W)} million go into work that is done outside the body, and ${num(S)} million are stored as fat. How many million joules leave the body as heat?`,
        right: { value: heat, why: `What comes in must go somewhere: ${F} = ${num(W)} + ${num(S)} + heat, so the heat is ${num(heat)}.` },
        wrong: [
          { value: F - W, why: `The ${num(S)} million in the fat have not left the body.`, mistake: "left-out", work: [`${F} − ${num(W)} = ${num(F - W)}`] },
          { value: F, why: "Not all of it becomes heat. A part did work, and a part is stored.", mistake: "left-out", work: [`All ${F} million`] },
          { value: W + S, why: "That is what did not become heat. The question asks for the rest.", mistake: "stopped-early", work: [`${num(W)} + ${num(S)} = ${num(W + S)}`] },
        ],
        typed: { unit: "million J", hint: "Make an account: what comes in on one side, everything it turns into on the other." },
        solution: [`In come ${F} million J.`, `It splits into three parts: work ${num(W)}, fat ${num(S)}, and heat.`, `Heat = ${F} − ${num(W)} − ${num(S)} = ${num(heat)}, counted in million J.`],
        sense: "Most of our food ends up as heat. That is why a full room gets warm.",
        proof: () => solve((x) => x + S + W - F, 0, 20),
      };
    },
  ]);
  if (level === 2 && r.chance(0.7)) {
    const [thing, m] = r.pick([["A child on a sled, 40 kg in all,", 40], ["A skier with boots and skis, 80 kg in all,", 80], ["A 70 kg snowboarder", 70], ["A 20 kg crate", 20], ["A cyclist with the bike, 90 kg in all, does not pedal. The cyclist", 90]] as const), h = r.pick([3, 5, 8, 10, 12]), v = r.pick([4, 5, 6, 7, 8, 9, 10, 12]), top = m * 10 * h, move = (m * v * v) / 2, heat = top - move;
    if (heat < 0.1 * top || heat > 0.85 * top) return null;
    return {
      question: `${thing} starts from rest and comes down a slope that is ${h} m high. At the bottom the speed is ${v} m/s. How much energy has gone into heat? ${G10}`,
      right: { value: heat, why: `The height gave ${m} × 10 × ${h} = ${num(top)} J, and the movement has only ½ × ${m} × ${v}² = ${num(move)} J.` },
      wrong: [
        { value: top, why: "That is all the energy of the height. A part of it is now in the movement.", mistake: "left-out", work: [`${m} × 10 × ${h} = ${num(top)} J`] },
        { value: move, why: "That is the energy of movement at the bottom. The heat is what is missing.", mistake: "stopped-early", work: [`½ × ${m} × ${v}² = ${num(move)} J`] },
        { value: top - (m * v) / 2, why: "The speed was not squared.", mistake: "forgot-square", work: [`½ × ${m} × ${v} = ${num((m * v) / 2)}`, `${num(top)} − ${num((m * v) / 2)} = ${num(top - (m * v) / 2)} J`] },
        { value: top + move, why: "You added. But what is in the movement has not become heat.", mistake: "upside-down", work: [`${num(top)} + ${num(move)} = ${num(top + move)} J`] },
      ],
      typed: { unit: "J", hint: "How much did the height give? How much of it do you find again in the movement?" },
      solution: [`At the top all the energy is height: ${m} × 10 × ${h} = ${num(top)} J.`, `At the bottom the movement has ½ × ${m} × ${v} × ${v} = ${num(move)} J.`, `The rest is not lost. It went into heat: ${num(top)} − ${num(move)} = ${num(heat)} J.`],
      sense: `Without any rubbing the speed would have been ${num(Math.sqrt(20 * h))} m/s.`,
      // The rubbing force that leads to just this speed, times the length of the slope, for a slope twice as long as it is high.
      proof: () => { const long = 2 * h, rub = solve((f) => moving({}, () => [5 - f / m, 0], (b) => b.x >= long, 0.0005).vx - v, 0, m * 5 * 0.95); return rub * long; },
    };
  }
  if (level === 3 && r.chance(0.85)) return oneOf(r, [
    () => {
      const [ball, m, shares] = r.pick([["basketball", 0.6, [0.5, 0.6]], ["tennis ball", 0.06, [0.5]], ["rubber ball", 0.1, [0.64, 0.75, 0.8]], ["volleyball", 0.27, [0.5, 0.6]], ["table tennis ball", 0.0027, [0.75, 0.8]]] as const), share = r.pick(shares), H = r.pick([0.8, 1, 1.25, 1.5, 2]), h = H * share, E = m * 10 * H, need = E / share, push = need - E;
      return {
        question: `A ${num(m * 1000)} g ${ball} is let go at a height of ${num(H)} m and comes back up to ${num(h)} m. At every bounce the same share of its energy becomes heat. Now you throw it down from ${num(H)} m, so that it comes back to just ${num(H)} m. How many joules must your hand give it? ${G10}`,
        right: { value: push, why: `Only ${num(share * 100)}% of the energy gets through a bounce. So before it there must be ${num(E)} ÷ ${share} = ${num(need)} J, and the height gives ${num(E)} J of that.` },
        wrong: [
          { value: E - E * share, why: "That is what the first bounce turned into heat. But of what your hand adds, a share becomes heat as well.", mistake: "left-out", work: [`${num(m)} × 10 × ${num(H)} − ${num(m)} × 10 × ${num(h)} = ${num(E - E * share)} J`] },
          { value: need, why: `That is all it needs just before the bounce. The height gives ${num(E)} J of it already.`, mistake: "stopped-early", work: [`${num(E)} ÷ ${share} = ${num(need)} J`] },
          { value: need + E, why: "You added the energy of the height. It helps, so your hand has to give that much less.", mistake: "upside-down", work: [`${num(need)} + ${num(E)} = ${num(need + E)} J`] },
        ],
        typed: { unit: "J", hint: "What share of its energy does the ball keep in a bounce? How much must it have before the bounce, so that enough is left?" },
        solution: [`From ${num(H)} m it has ${num(m)} × 10 × ${num(H)} = ${num(E)} J. It came back to ${num(h)} m, and ${num(h)} ÷ ${num(H)} = ${share}. So ${num(share * 100)}% get through a bounce, and the rest becomes heat.`, `To reach ${num(H)} m again it needs ${num(E)} J after the bounce.`, `These are ${num(share * 100)}% of what it has before the bounce. So there it must have ${num(E)} ÷ ${share} = ${num(need)} J.`, `The height gives ${num(E)} J of that, and your hand the rest: ${num(need)} − ${num(E)} = ${num(push)} J.`],
        sense: `It is more than the ${num(E - E * share)} J that went missing the first time, because the harder bounce makes more heat.`,
        // Throw it down, let it bounce, and see how high it comes.
        proof: () => solve((p) => { const down = moving({ y: H, vy: -Math.sqrt((2 * p) / m) }, () => [0, -10], (b) => b.y <= 0, 0.0005).vy; return moving({ vy: -down * Math.sqrt(share) }, () => [0, -10], (b) => b.vy <= 0, 0.0005).y - H; }, 0, 10 * E),
      };
    },
    () => {
      const air = r.pick([200, 240, 250, 300]), n = r.pick([20, 25, 30]), lamps = r.pick([200, 300, 400]), out = r.pick([1000, 1200, 1500, 2000]), t = r.pick([5, 10, 15, 20]), gain = n * 100 + lamps - out, up = (gain * t * 60) / (air * 1000);
      if (up < 1 || up > 9) return null;
      return {
        question: `${n} people sit in a closed classroom, and each gives off 100 J of heat in every second. The lamps give ${lamps} J each second, and ${num(out)} J each second go out through walls and windows. The air in the room weighs ${air} kg, and 1 kg of air needs 1,000 J for each degree. By how many degrees does the air get warmer in ${t} minutes, if it takes up all the heat that stays?`,
        right: { value: up, why: `In each second ${num(gain)} J stay in the room. In ${t} minutes that makes ${num(gain * t * 60)} J, shared by ${air} kg of air.` },
        wrong: [
          { value: ((n * 100 + lamps) * t * 60) / (air * 1000), why: `The ${num(out)} J that go out in each second are missing. The box is not closed.`, mistake: "left-out", work: [`${num(n * 100 + lamps)} × ${num(t * 60)} ÷ ${num(air * 1000)} = ${num(((n * 100 + lamps) * t * 60) / (air * 1000))}`] },
          { value: up / 60, why: `You multiplied by ${t}. But the joules are for each second, and ${t} minutes have ${num(t * 60)} of them.`, mistake: "lost-unit", work: [`${num(gain)} × ${t} ÷ ${num(air * 1000)} = ${num(up / 60)}`] },
          { value: ((n * 100 + lamps + out) * t * 60) / (air * 1000), why: "What goes out through the walls was added. It has to be taken away.", mistake: "upside-down", work: [`${num(n * 100)} + ${lamps} + ${num(out)} = ${num(n * 100 + lamps + out)} J each second`, `${num(n * 100 + lamps + out)} × ${num(t * 60)} ÷ ${num(air * 1000)} = ${num(((n * 100 + lamps + out) * t * 60) / (air * 1000))}`] },
        ],
        typed: { unit: "°C", hint: "First one second: what comes in, what goes out, what stays? Then all the seconds, and only then the degrees." },
        solution: [`In each second ${n} × 100 + ${lamps} = ${num(n * 100 + lamps)} J come in and ${num(out)} J go out. So ${num(gain)} J stay.`, `${t} minutes have ${num(t * 60)} seconds: ${num(gain)} × ${num(t * 60)} = ${full(gain * t * 60)} J.`, `One degree for all of the air costs ${air} × 1,000 = ${num(air * 1000)} J.`, `${full(gain * t * 60)} ÷ ${num(air * 1000)} = ${num(up)} degrees.`],
        sense: "In a real room the walls and tables take up a good part of it, so it goes more slowly. But everybody knows how warm a full classroom gets.",
        proof: () => { let warm = 0; for (let i = 0; i < t * 60; i++) { for (let p = 0; p < n; p++) warm += 100 / (air * 1000); warm += lamps / (air * 1000); warm -= out / (air * 1000); } return warm; },
      };
    },
    () => {
      const Q = r.pick([0.32, 0.55, 0.78, 1.17, 1.31, 1.71, 2.28, 3.54]), e = round(Q * r.pick([0.2, 0.3, 0.4, 0.6, 0.7]), 2), left = Q - e;
      return {
        question: `Whenever a nucleus of a certain kind falls apart, ${num(Q)} MeV are set free. (An MeV is a small amount of energy that suits nuclei.) This time an electron comes out with ${num(e)} MeV, the nucleus that stays behind hardly moves, and no detector sees anything else. What is the best conclusion?`,
        right: { text: `Something unseen has carried off ${num(left)} MeV`, value: left, why: `${num(Q)} − ${num(e)} = ${num(left)} MeV must be somewhere. In this way the neutrino was found on paper, 26 years before it was caught.` },
        wrong: [
          { text: "The missing energy was used up when the nucleus broke", value: 0, why: "Nothing is ever used up. If the count comes out short, a place has been overlooked.", mistake: "used-up" },
          { text: `Something unseen has carried off ${num(e)} MeV, as much as the electron`, value: e, why: "The two need not share evenly. Only their sum is fixed.", mistake: "left-out" },
          { text: `Something unseen has carried off ${num(Q + e)} MeV`, value: Q + e, why: "Then more would have come out than was set free.", mistake: "upside-down", work: [`${num(Q)} + ${num(e)} = ${num(Q + e)} MeV`] },
        ],
        solution: [`Before: ${num(Q)} MeV are set free.`, `After: the electron has ${num(e)} MeV, and the heavy nucleus has next to nothing.`, "The sum comes out short. Every time the law was trusted in such a case, the missing part was found.", `So something unseen must have ${num(Q)} − ${num(e)} = ${num(left)} MeV.`],
        sense: "The electron gets a different share each time, and the unseen particle always has just the rest.",
        proof: () => solve((x) => x + e - Q, 0, 10),
      };
    },
    () => {
      const k = r.pick([200, 300, 400, 500, 800]), x = r.pick([0.05, 0.06, 0.08, 0.1, 0.12]), m = r.pick([0.02, 0.05, 0.1, 0.2]), spring = (k * x * x) / 2, h = round((spring / (m * 10)) * r.pick([0.7, 0.75, 0.8, 0.85]), 2), up = m * 10 * h, heat = spring - up;
      if (h < 0.5 || h > 6 || heat < 0.12 * spring) return null;
      return {
        question: `A toy gun has a spring with k = ${k} N/m. It is pressed in by ${num(x * 100)} cm and shoots a ${num(m * 1000)} g ball straight up. The ball rises ${num(h)} m above the pressed spring. How many joules went into heat? The energy of a spring is ½ k x². ${G10}`,
        right: { value: heat, why: `The spring held ½ × ${k} × ${x}² = ${num(spring)} J, and the height took ${num(m)} × 10 × ${num(h)} = ${num(up)} J.` },
        wrong: [
          { value: spring, why: "That is all that was in the spring. Most of it is in the height now.", mistake: "left-out", work: [`½ × ${k} × ${x}² = ${num(spring)} J`] },
          { value: up, why: "That is the energy of the height. The heat is what is missing.", mistake: "stopped-early", work: [`${num(m)} × 10 × ${num(h)} = ${num(up)} J`] },
          { value: 2 * spring - up, why: "The ½ in the energy of the spring was left out. The pull grows from zero, so on average it is only half.", mistake: "left-out", work: [`${k} × ${x}² = ${num(2 * spring)} J`, `${num(2 * spring)} − ${num(up)} = ${num(2 * spring - up)} J`] },
          { value: (k * x) / 2 - up, why: "The distance was not squared.", mistake: "forgot-square", work: [`½ × ${k} × ${x} = ${num((k * x) / 2)}`, `${num((k * x) / 2)} − ${num(up)} = ${num((k * x) / 2 - up)} J`] },
        ],
        typed: { unit: "J", hint: "Two accounts: what was in the spring, and what is in the height at the top. Turn centimeters and grams into meters and kilograms." },
        solution: [`In the spring: ½ × ${k} × ${x} × ${x} = ${num(spring)} J.`, `At the top the ball stands still for an instant, and all its energy is height: ${num(m)} kg × 10 × ${num(h)} m = ${num(up)} J.`, `The difference went into heat, in the spring and in the air: ${num(spring)} − ${num(up)} = ${num(heat)} J.`],
        sense: `Without any loss the ball would rise to ${num(spring / (m * 10))} m.`,
        proof: () => area((s) => k * s, 0, x) - area(() => m * 10, 0, h),
      };
    },
  ]);
  return fromCases(totalCases)(r, level);
};

const freeCases: Record<Level, ((r: Random) => Case)[]> = {
  1: [
    (r) => {
      const design = r.pick([
        "A water wheel drives a pump, and the pump lifts the water back up to the wheel",
        "A motor turns a generator, and the current from the generator drives the motor",
        "A strong magnet at the top of a ramp pulls an iron ball up. There the ball drops through a hole and rolls back to the start",
        "A wheel carries hinged hammers. On one side they fall outward, so this side always seems to be the heavier one",
        "A belt of sponges soaks up water on one side and is squeezed dry on the other, so one side is always heavier",
        "Hollow balls rise in a tall tank of water, turn a wheel, and drop back in at the bottom",
      ]);
      return {
        question: `${design}. The inventor says that it runs for ever and lights a lamp as well. What do you say?`,
        right: ["It will stop, because nothing goes in", "After each round everything is back in its place and has given nothing. The lamp lives from the first push, and that runs down."],
        wrong: [
          ["With enough care it could work", "Care makes the losses smaller. It cannot make something come out where nothing goes in.", "clever-machine"],
          ["It will run for ever, but only without the lamp", "Even then there is rubbing in the bearings and in the air. It slows down more gently and stops as well.", "forgot-rubbing"],
        ],
        solution: ["Draw a box around the whole thing. Nothing goes in: no fuel, no wire, no sunlight.", "Light comes out, and a little heat from rubbing.", "After each round all the parts are where they were, so they have nothing to give.", "So the light and the heat come from the movement alone, and that gets less until it stops."],
        sense: "You did not have to find the mistake in the drawing. That is the beauty of the law.",
        because: "If it did run, one could connect a hundred lamps to a hundred such machines and never pay for light again. In eight hundred years of trying nobody has managed a single one.",
      };
    },
    (r) => {
      const [story, h] = r.pick([["A steel ball is let go on a track that dips down and rises again", "1 m"], ["A skateboarder rolls from rest into a half-pipe, without pushing", "3 m"], ["A roller coaster car without a motor rolls from rest into a valley and up the next hill", "30 m"], ["A sled slides from rest into an icy hollow and up on the far side", "5 m"]] as const);
      return {
        question: `${story}. The start is ${h} above the lowest point. Somebody says: "Give it the right shape, and the ride goes up to more than ${h} on the other side." What do you say?`,
        right: [`No shape can do that. It ends a little below ${h}`, "There is only the energy of the first height, and a little of that goes into rubbing on the way."],
        wrong: [
          ["It could, but one would have to find a very clever shape", "The shape decides how fast it goes at each place. It cannot add energy, and more height needs more energy.", "clever-machine"],
          [`It ends at exactly ${h}, for no energy is ever lost`, "None is lost, that is right. But the track and the air always turn a little of it into heat.", "forgot-rubbing"],
        ],
        solution: [`At the start nothing moves. The only energy is that of ${h} of height.`, "Nobody pushes, and there is no motor. So nothing is added on the way.", "Rubbing and air turn a part into heat.", `What is left is not enough for the full ${h}.`],
        sense: "In every roller coaster without a motor on the way, the first hill is the highest.",
        because: "If it came up higher, one could let it do some work on the extra height, send it back, and have that work for free in every round.",
      };
    },
  ],
  2: [
    (r) => {
      const n = r.pick([2, 3, 4, 5, 10]), more = r.pick([0.1, 0.2, 0.5]), thing = r.pick(["crates", "sacks of sand", "barrels", "blocks of stone"]);
      return {
        question: `In a perfect machine ${n} equal ${thing} sink 1 m and raise one by ${n} m. An inventor says that his new machine, with the same ${n} sinking 1 m, raises one by ${num(n + more)} m. What would follow if he were right?`,
        right: ["One could get work for nothing with it", `Use his to go up ${num(n + more)} m, let the load do some work on the last ${num(more)} m, and then run the perfect one backward.`],
        wrong: [
          ["Nothing special", "Machines do get better all the time. But they only get closer and closer to the perfect one. To pass it would be something else altogether.", "clever-machine"],
          ["The perfect machine must have had some friction", "A perfect machine has none at all. That is what the word means here, and so there is nothing left to improve.", "clever-machine"],
        ],
        solution: [`His machine lifts the load by ${num(n + more)} m.`, `Let the load sink by ${num(more)} m and do something useful on the way.`, `Then run the perfect machine backward: the load sinks ${n} m and puts all ${n} ${thing} back up.`, "Everything is where it was, and some work has been done for free. Since that has never been seen, he must be wrong."],
        sense: `And so ${n} m is the most that any machine can do, whatever it is made of.`,
        because: "The argument never asks how his machine works. It would hit any design at all, and so no design can beat the perfect one.",
      };
    },
    (r) => {
      const [a, b] = r.pick([["made of levers", "made of gear wheels"], ["with a single long lever", "with twenty ropes and wheels"], ["filled with oil and pistons", "made of ropes and wheels"], ["built around 1600 out of wood", "built today out of steel"]] as const), n = r.pick([3, 4, 6]);
      return {
        question: `Two perfect machines without any friction: one ${a}, one ${b}. In both of them ${n} equal weights sink 1 m and raise one such weight. Which one raises it higher?`,
        right: [`Neither. Both raise it by ${n} m`, "If one did better, it could drive the other one backward, and there would be work left over in every round."],
        wrong: [
          ["The cleverer one, which makes better use of the force", "A clever machine can turn a small force over a long way into a large one over a short way. It cannot add anything.", "clever-machine"],
          ["The simpler one", "In real machines less is lost in a simple one, that is right. But here we said that nothing at all is lost.", "clever-machine"],
        ],
        solution: ["Suppose one of them raised the weight higher.", "Then use this one forward and the other one backward.", "All weights would be back, and there would be some height left over for free, again and again.", `This has never been seen. So both do the same, ${n} m.`],
        sense: "This is why we may choose the simplest machine to find the rule, and it holds for all the others.",
        because: `Weight times height counts the same for both: ${n} weights times 1 m, and one weight times ${n} m.`,
      };
    },
    (r) => {
      const [what, source, how] = r.pick([["A wind turbine", "the wind", "The air behind it moves more slowly."], ["A watch that never needs a battery and is worn every day", "your moving arm", "Put it in a drawer, and it stops after two days."], ["A power station at a dam", "the Sun, by way of the rain", "Without rain the lake would run empty."], ["A power station that uses the tides", "the turning of the Earth", "The Earth turns more slowly by a hair each century. This is known from very old records of eclipses."], ["A small solar lamp in the garden", "sunlight", "Cover it for a few days, and it stays dark."]] as const);
      return {
        question: `${what} runs year after year, and nobody ever puts in any fuel. Is it a perpetual motion machine?`,
        right: [`No, its energy comes from ${source}`, `${how} So something does go in, though nobody pays for it.`],
        wrong: [
          ["Yes, for nobody puts anything in", "Nobody does, but something does. Look for it at the edge of the box.", "left-out"],
          ["Yes, it shows that a good design can get around the law", "No design ever has. Here too, what comes out has gone in before.", "clever-machine"],
        ],
        solution: ["Draw a box around it and look at everything that crosses the edge.", `Something does come in: energy from ${source}.`, "What comes out is never more than that. So the law is kept."],
        sense: "Free of charge is not the same as coming from nothing.",
        because: `Measure what comes in from ${source} and what goes out. The second number is never larger than the first.`,
      };
    },
  ],
  3: [
    (r) => {
      const [what, idle] = r.pick([["The Earth has gone around the Sun for more than four billion years", "The Earth on its orbit"], ["Jupiter has gone around the Sun for more than four billion years", "Jupiter on its orbit"], ["A space probe has been flying on without its engine for forty years", "The probe"]] as const);
      return {
        question: `${what}, and nothing drives it. Is this the perpetual motion that the law forbids?`,
        right: ["No, because no work is taken out of it", `${idle} keeps its energy because hardly anything takes it away. That is just what the law says.`],
        wrong: [
          ["Yes, and so the law is wrong", "Moving uses nothing up. The law says that energy stays the same, and here it does. It would fail only if work came out all the time.", "used-up"],
          ["No, because something keeps pushing it forward all the time", "Gravity pulls it to the side, but nothing pushes it along. A motion without rubbing needs no push.", "used-up"],
        ],
        solution: ["The law forbids that energy comes out while nothing goes in.", "Here nothing comes out. There is nearly no gas out there to rub against.", "So the energy stays as it is, and with it the motion.", "Try to take work from it, and it would lose exactly that much and change its path."],
        sense: "Moving for ever is allowed, in empty space. Working for ever is not.",
        because: "Take a wheel in place of it: it stops only because it rubs. Take away the rubbing, and what is left is just this kind of lasting motion.",
      };
    },
    (r) => {
      const [idea, back, forth] = r.pick([
        ["puts a small wind turbine on the roof of an electric car, so that it charges the battery during the ride", "The turbine holds the car back, and the motor has to work harder against it.", "the turbine"],
        ["puts a little wind turbine on an electric drone, so that the wind of the flight charges the battery", "The turbine holds the drone back, and the motors have to work harder against it.", "the turbine"],
        ["lets the wheels of an electric bicycle turn a second generator that feeds its own motor", "The generator is hard to turn, and the motor has to turn it.", "the generator"],
        ["hangs a small water wheel under an electric boat, so that it charges the battery during the trip", "The wheel brakes the boat, and the motor has to work harder against it.", "the wheel"],
      ] as const);
      return {
        question: `Somebody ${idea}. The battery is to last much longer in this way, or for ever. What is the truth?`,
        right: ["It is empty sooner than without this", `Less comes back than goes in. ${back}`],
        wrong: [
          ["It lasts longer, for energy that would be wasted is now used", `Nothing is left over that one could collect. ${capital(forth)} is one more load, and what it gives was first taken from the same battery.`, "clever-machine"],
          ["It lasts for ever", "In a perfect world the energy could go around and around, and then it would do nothing else. In a real one a part becomes heat each time.", "forgot-rubbing"],
        ],
        solution: ["Draw a box around the whole thing, with the battery inside. Nothing comes in from outside.", `What ${forth} gives was taken from the battery before.`, "On the way there and back a part becomes heat.", "So in every round the battery loses more than it gets, and it would last longer without the new part."],
        sense: "It is as if you wanted to get rich by paying money from one of your own pockets into the other, with a fee each time.",
        because: "If more came back than goes in, one could take out the battery after the start, and everything would run on. That is a wheel that turns for ever.",
      };
    },
    (r) => {
      const E = r.pick([500, 1000, 2000]), a = r.pick([75, 80, 90]), b = r.pick([70, 80, 85, 95]), moved = (E * a) / 100, back = (moved * b) / 100;
      return {
        question: `A motor turns a generator, and the generator feeds the motor. The motor turns ${a}% of the electricity into motion, and the generator turns ${b}% of the motion into electricity. A battery gives ${num(E)} J to start them and is then taken away. How much electricity is there after one round?`,
        right: [`${num(back)} J, and less after every round`, `The motor makes ${num(moved)} J of motion out of it, and the generator makes ${num(back)} J of electricity out of that.`],
        wrong: [
          [`${num(E)} J, so it runs on for ever`, `That would take a motor and a generator that lose nothing. Here ${num(E - back)} J have become heat in the wires and bearings.`, "forgot-rubbing"],
          [`${num(moved)} J, and less after every round`, "That is only what the motor leaves over. The generator takes its share as well.", "left-out"],
          [`More than ${num(E)} J, for two machines give more than one`, "Two machines have two losses and not two gains. From outside nothing comes in.", "clever-machine"],
        ],
        solution: [`The motor: ${a}% of ${num(E)} J are ${num(moved)} J of motion.`, `The generator: ${b}% of ${num(moved)} J are ${num(back)} J of electricity.`, `The other ${num(E - back)} J are now heat. No energy is lost, but this part no longer goes around.`, `The next round starts with ${num(back)} J and ends with less again. Soon it stands still.`],
        sense: "The best motors and generators reach well over 95%. But two numbers below 100% never multiply to 100%.",
        because: "If the pair kept all of it, one could take out a little in each round, and that little would have come from nowhere.",
      };
    },
  ],
};

const LIFTS = [["A cat", "jumps onto a wall", [3, 4, 5], [1.2, 1.5, 2]], ["A hiker with a backpack", "climbs a hill", [70, 80, 90], [200, 300, 500, 800]], ["A bucket of water", "is pulled up from a well", [8, 10, 12], [6, 10, 15, 25]], ["A steel beam", "is lifted by a crane", [400, 600, 1500], [12, 20, 30, 40]], ["A suitcase", "is put on a rack", [12, 15, 20], [1.8, 2]], ["A child", "climbs up a slide", [20, 25, 30], [2, 3, 4]], ["A bird", "flies up into a tree", [0.05, 0.1, 0.5], [8, 12, 20]]] as const;
const makeHeight = (r: Random, level: Level): Made | null => {
  if (level === 1) return oneOf(r, [
    () => {
      const [who, does, ms, hs] = r.pick(LIFTS), m = r.pick(ms), h = r.pick(hs), E = m * g * h;
      return {
        question: `${who} of ${num(m)} kg ${does}, ${num(h)} m up. With g = 9.8, how much energy of height does this take?`,
        right: { value: E, why: `The weight is ${num(m)} × 9.8 = ${num(m * g)} N, and ${num(m * g)} × ${num(h)} = ${num(E)} J.` },
        wrong: [
          { value: m * h, why: "The 9.8 is missing. Kilograms are not newtons: each one is pulled down with 9.8 N.", mistake: "mass-is-weight", work: [`${num(m)} × ${num(h)} = ${num(m * h)}`] },
          { value: m * g, why: `That is the weight in newtons. It still has to be lifted ${num(h)} m.`, mistake: "stopped-early", work: [`${num(m)} × 9.8 = ${num(m * g)}`] },
          { value: g * h, why: `That is the energy for 1 kg. Here it is ${num(m)} kg.`, mistake: "left-out", work: [`9.8 × ${num(h)} = ${num(g * h)}`] },
        ],
        typed: { unit: "J", hint: "Mass times g gives the weight. Then multiply by the height." },
        solution: [`The Earth pulls each kilogram with 9.8 N, so the weight is ${num(m)} × 9.8 = ${num(m * g)} N.`, `This weight is raised by ${num(h)} m: ${num(m * g)} × ${num(h)} = ${num(E)} J.`],
        sense: `A small apple raised by 1 m takes about 1 J, so this is like ${num(E, 2)} ${E > 1.5 ? "apples" : "of an apple"}.`,
        proof: () => area(() => m * g, 0, h, 500),
      };
    },
    () => {
      const n = r.pick([2, 3, 4, 5, 6, 8]), d = r.pick([0.5, 1, 1.5, 2, 3]), what = r.pick(["crates", "sacks of flour", "buckets of water", "stones", "bricks"]), H = n * d;
      return {
        question: `In a perfect machine ${n} equal ${what} sink ${num(d)} m, and this raises one that weighs the same as each of them. How high does it go?`,
        right: { value: H, why: `Weight times height is the same on both sides: ${n} × ${num(d)} = 1 × ${num(H)}.` },
        wrong: [
          { value: d, why: `That would be right for one against one. Here ${n} are sinking, and all of them give something.`, mistake: "left-out", work: ["One side goes up as far as the other goes down."] },
          { value: d / n, why: "You divided. One is lighter than all of them together, so it has to go higher and not less high.", mistake: "upside-down", work: [`${num(d)} ÷ ${n} = ${num(d / n)} m`] },
          { value: n, why: `${n} is how many are sinking. They sink ${num(d)} m, and that counts as well.`, mistake: "left-out" },
        ],
        typed: { unit: "m", hint: "Let them sink one after the other, each time on the other end of a rope that runs over a wheel." },
        solution: [`Hang the load on one end of a rope over a smooth wheel, and one of the ${n} on the other. It sinks ${num(d)} m, and the load rises ${num(d)} m.`, `Hold the load, hook on the next one, and do it again. After ${n} times it is ${n} × ${num(d)} = ${num(H)} m up.`],
        sense: "No other perfect machine can do better, or one could be used to drive the other backward.",
        proof: () => { let up = 0; for (let i = 0; i < n; i++) for (let j = 0; j < 100; j++) up += d / 100; return up; },
      };
    },
  ]);
  if (level === 2) return oneOf(r, [
    () => {
      const M = r.pick([20, 30, 40, 60, 80, 120]), H = r.pick([0.5, 1, 1.5, 2, 3]), m = r.pick([5, 8, 10, 12, 15, 24]), up = (M * H) / m;
      if (M / m < 1.6 || up > 25) return null;
      return {
        question: `In a perfect machine ${an(M)} kg weight sinks ${num(H)} m and raises a load of ${m} kg. How high does the load go?`,
        right: { value: up, why: `Weight times height must match: ${M} × ${num(H)} = ${m} × height, so the height is ${num(up)} m. The g stands on both sides and cancels.` },
        wrong: [
          { value: H, why: "That would be right for equal weights. The load is lighter, so it goes higher.", mistake: "left-out", work: ["Down on one side, up on the other, equally far"] },
          { value: (m * H) / M, why: "The two weights changed places. The lighter one has to make the longer way.", mistake: "upside-down", work: [`${m} × ${num(H)} ÷ ${M} = ${num((m * H) / M)} m`] },
          { value: M * H, why: `That is what the sinking weight gives, in kilograms times meters. Now ask how high it takes ${m} kg.`, mistake: "stopped-early", work: [`${M} × ${num(H)} = ${num(M * H)}`] },
          { value: (M * H * g) / m, why: "You multiplied one side by 9.8 and not the other. It belongs to both and cancels.", mistake: "mass-is-weight", work: [`${M} × 9.8 × ${num(H)} ÷ ${m} = ${num((M * H * g) / m)}`] },
        ],
        typed: { unit: "m", hint: "What one side gives up, the other side gets: weight times height." },
        solution: [`The sinking weight gives up ${M} × g × ${num(H)}.`, `The load gets ${m} × g × height, and in a perfect machine the two are equal.`, `The g cancels: height = ${M} × ${num(H)} ÷ ${m} = ${num(up)} m.`],
        sense: `The load is ${num(M / m)} times lighter, so it goes ${num(M / m)} times as far.`,
        proof: () => solve((y) => area(() => M * g, 0, H, 200) - area(() => m * g, 0, y, 200), 0, 100),
      };
    },
    () => {
      const [who, m] = r.pick([["a boy", 40], ["a woman", 60], ["a man", 80], ["a dog", 20], ["a goat", 50]] as const), E = r.pick([2000, 5000, 9800, 20000, 49000]), h = E / (m * g);
      if (h < 3 || h > 150) return null;
      return {
        question: `How high can ${who} of ${m} kg climb with ${num(E)} J, if all of it goes into the height? Take g = 9.8.`,
        right: { value: h, why: `Each meter takes ${m} × 9.8 = ${num(m * g)} J, and ${num(E)} ÷ ${num(m * g)} = ${num(h)} m.` },
        wrong: [
          { value: E / m, why: "The 9.8 is missing. Each kilogram costs 9.8 J for each meter, and not 1 J.", mistake: "mass-is-weight", work: [`${num(E)} ÷ ${m} = ${num(E / m)}`] },
          { value: E / g, why: `That is how high 1 kg would get. Here it is ${m} kg.`, mistake: "left-out", work: [`${num(E)} ÷ 9.8 = ${num(E / g)}`] },
          { value: (E * g) / m, why: "You multiplied by the 9.8. A stronger pull must make the climb shorter.", mistake: "upside-down", work: [`${num(E)} ÷ ${m} × 9.8 = ${num((E * g) / m)}`] },
        ],
        typed: { unit: "m", hint: "How many joules does it take to climb a single meter?" },
        solution: [`One meter up takes ${m} × 9.8 = ${num(m * g)} J.`, `Ask how often that fits into ${num(E)} J.`, `${num(E)} ÷ ${num(m * g)} = ${num(h)} m.`],
        sense: `A floor of a house is about 3 m high, so this is about ${num(h / 3, 2)} floors.`,
        proof: () => { let left = E, up = 0; const step = h / 2000; while (left > (m * g * step) / 2) { left -= m * g * step; up += step; } return up; },
      };
    },
    () => {
      const m = r.pick([2, 3, 5, 8, 12]), low = r.pick([0.4, 0.5, 0.8, 1]), high = r.pick([1.5, 1.8, 2, 2.4, 3]), what = r.pick(["a box of books", "a pot plant", "a bag of rice", "a printer"]), E = m * g * (high - low), who = r.pick(PEOPLE);
      return {
        question: `${who} moves ${what} of ${m} kg from a shelf at ${num(low)} m to one at ${num(high)} m above the floor. By how much does its energy of height grow? Take g = 9.8.`,
        right: { value: E, why: `Only the change counts: ${num(high)} − ${num(low)} = ${num(high - low)} m, and ${m} × 9.8 × ${num(high - low)} = ${num(E)} J.` },
        wrong: [
          { value: m * g * high, why: `That is counted from the floor. It was already ${num(low)} m up.`, mistake: "left-out", work: [`${m} × 9.8 × ${num(high)} = ${num(m * g * high)} J`] },
          { value: m * (high - low), why: "The 9.8 is missing. Kilograms are not newtons yet.", mistake: "mass-is-weight", work: [`${m} × ${num(high - low)} = ${num(m * (high - low))}`] },
          { value: m * g * (high + low), why: "You added the two heights. What counts is how far it goes up.", mistake: "upside-down", work: [`${num(high)} + ${num(low)} = ${num(high + low)} m`, `${m} × 9.8 × ${num(high + low)} = ${num(m * g * (high + low))} J`] },
        ],
        typed: { unit: "J", hint: "How many meters does it really go up?" },
        solution: [`It goes up from ${num(low)} m to ${num(high)} m, which is ${num(high - low)} m.`, `Its weight is ${m} × 9.8 = ${num(m * g)} N.`, `${num(m * g)} × ${num(high - low)} = ${num(E)} J.`],
        sense: "Measured from the cellar both heights would be larger, and the difference would be the same.",
        proof: () => m * g * (high + 100) - m * g * (low + 100),
      };
    },
  ]);
  return oneOf(r, [
    () => {
      const q = r.pick([20, 50, 80, 120, 300, 600]), h = r.pick([25, 40, 60, 100, 180]), eff = r.pick([80, 85, 90]), P = (q * 1000 * g * h * eff) / 100 / 1e6;
      return {
        question: `At a dam ${q} tonnes of water come down each second, from ${h} m higher up, and drive turbines. ${eff}% of the energy becomes electricity. How many million joules is that each second? A tonne is 1,000 kg, and g = 9.8.`,
        right: { value: P, why: `${num(q * 1000)} × 9.8 × ${h} = ${large(q * 1000 * g * h)} J each second, and ${eff}% of that is ${num(P)} million.` },
        wrong: [
          { value: (P * 100) / eff, why: `That is all the water gives. Only ${eff}% of it becomes electricity.`, mistake: "forgot-rubbing", work: [`${num(q * 1000)} × 9.8 × ${h} = ${large(q * 1000 * g * h)} J`] },
          { value: P / g, why: "The 9.8 is missing. The kilograms of water have to become newtons.", mistake: "mass-is-weight", work: [`${num(q * 1000)} × ${h} × ${eff / 100} = ${num(P / g)} million`] },
          { value: P / 1000, why: "You took the tonnes for kilograms.", mistake: "lost-unit", work: [`${q} × 9.8 × ${h} × ${eff / 100} = ${num(P * 1000)} J`, `That is ${num(P / 1000)} million J.`] },
        ],
        typed: { unit: "million J", hint: "Follow the water of a single second. How much energy of height does it give up?" },
        solution: [`Follow the water of one second: ${q} tonnes are ${num(q * 1000)} kg.`, `It gives up ${num(q * 1000)} × 9.8 × ${h} = ${large(q * 1000 * g * h)} J.`, `${eff}% of this becomes electricity: ${num(P)} million J each second.`],
        sense: `A home uses about 1,200 J each second, so this is enough for about ${num(round((P * 1e6) / 1200, 2))} homes.`,
        proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) sum += (q * g * h) / 1e6; return sum * (1 - (100 - eff) / 100); },
      };
    },
    () => {
      const [snack, F] = r.pick([["a candy bar", 1], ["a banana", 0.4], ["a slice of pizza", 1.2], ["a plate of pasta", 2.5], ["an apple", 0.3]] as const), m = r.pick([50, 60, 70, 80]), h = (F * 1e6 * 0.25) / (m * g);
      return {
        question: `${capital(snack)} holds about ${full(F * 1e6)} joules. Muscles turn a quarter of the energy of food into climbing, and the rest becomes heat. How many meters can a person of ${m} kg climb with it? Take g = 9.8.`,
        right: { value: h, why: `A quarter is ${full(F * 0.25e6)} J, and each meter costs ${m} × 9.8 = ${num(m * g)} J.` },
        wrong: [
          { value: 4 * h, why: "You used all of the energy. Three quarters of it become heat.", mistake: "forgot-rubbing", work: [`${full(F * 1e6)} ÷ ${num(m * g)} = ${num(4 * h)} m`] },
          { value: h * g, why: "The 9.8 is missing. Each kilogram costs 9.8 J for each meter.", mistake: "mass-is-weight", work: [`${full(F * 0.25e6)} ÷ ${m} = ${num(h * g)}`] },
          { value: 3 * h, why: "Three quarters is the part that becomes heat. The climbing gets one quarter.", mistake: "upside-down", work: [`${full(F * 0.75e6)} ÷ ${num(m * g)} = ${num(3 * h)} m`] },
        ],
        typed: { unit: "m", hint: "How much of it goes into climbing? And how much does a single meter cost?" },
        solution: [`Into climbing goes a quarter: ${full(F * 1e6)} ÷ 4 = ${full(F * 0.25e6)} J.`, `One meter up costs ${m} × 9.8 = ${num(m * g)} J.`, `${full(F * 0.25e6)} ÷ ${num(m * g)} = ${num(h)} m.`],
        sense: "Food holds a great deal of energy for its size. That is why climbing stairs alone makes nobody thin quickly.",
        proof: () => solve((y) => (area(() => m * g, 0, y, 100) * 4) / 1e6 - F, 0, 20000),
      };
    },
    () => {
      const car = r.pick([600, 800, 1000, 1200]), load = r.pick([150, 220, 300, 450]), counter = car + r.pick([100, 150, 200]), h = r.pick([12, 20, 30, 45]), net = car + load - counter, E = net * g * h;
      if (net < 40) return null;
      return {
        question: `An elevator car of ${num(car)} kg carries ${load} kg of people ${h} m up. A counterweight of ${num(counter)} kg hangs on the other end of the cable and comes down by the same distance. How much energy must the motor give, without friction? Take g = 9.8.`,
        right: { value: E, why: `${num(car + load)} kg go up and ${num(counter)} kg come down. Only the difference, ${net} kg, has to be paid for.` },
        wrong: [
          { value: (car + load) * g * h, why: `The ${num(counter)} kg on the other side come down and give a good part of it. That is what they are there for.`, mistake: "left-out", work: [`${num(car + load)} × 9.8 × ${h} = ${num((car + load) * g * h)} J`] },
          { value: load * g * h, why: "The car and the counterweight do not have the same mass, so they do not cancel completely.", mistake: "left-out", work: [`${load} × 9.8 × ${h} = ${num(load * g * h)} J`] },
          { value: (car + load + counter) * g * h, why: "You added the counterweight. It comes down, so it gives and does not take.", mistake: "upside-down", work: [`${num(car + load)} + ${num(counter)} = ${num(car + load + counter)} kg`, `${num(car + load + counter)} × 9.8 × ${h} = ${full((car + load + counter) * g * h)} J`] },
          { value: net * h, why: "The 9.8 is missing. The kilograms have to become newtons.", mistake: "mass-is-weight", work: [`${net} × ${h} = ${num(net * h)}`] },
        ],
        typed: { unit: "J", hint: "One side gains height and the other gives some up. What is the difference?" },
        solution: [`Up go ${num(car)} + ${load} = ${num(car + load)} kg. They need ${num(car + load)} × 9.8 × ${h} = ${num((car + load) * g * h)} J.`, `Down come ${num(counter)} kg. They give ${num(counter)} × 9.8 × ${h} = ${num(counter * g * h)} J.`, `The motor pays the difference: ${net} × 9.8 × ${h} = ${num(E)} J.`],
        sense: `Without the counterweight it would need ${num((car + load) / net)} times as much.`,
        proof: () => area(() => (car + load) * g, 0, h, 300) - area(() => counter * g, 0, h, 300),
      };
    },
  ]);
};

/** What a tiny tilt of a plank gives: each force times how far its place goes down. */
const tilt = (loads: [force: number, place: number][], angle = 0.001) => loads.reduce((sum, [f, x]) => sum + f * x * Math.sin(angle), 0) / Math.sin(angle);
const makeTilt = (r: Random, level: Level): Made | null => {
  if (level === 1) return oneOf(r, [
    () => {
      const [tool, load, Ws, as, bs, unit] = r.pick([
        ["A crowbar rests on a small block", "A stone presses on the short end", [400, 600, 900, 1200], [5, 8, 10], [60, 80, 100, 120], "cm"],
        ["A plank lies over a log", "A rock sits on the short end", [300, 450, 600, 800], [0.5, 1, 1.5], [2, 3, 4], "m"],
        ["You open a can of paint with a screwdriver that rests on the rim", "The lid holds the short end", [90, 150, 200], [0.5, 1], [15, 18, 20], "cm"],
        ["A balance beam in a workshop turns about a pin", "A motor hangs on the short arm", [500, 750, 900], [0.2, 0.3], [1.2, 1.5, 1.8], "m"],
      ] as const), W = r.pick(Ws), a = r.pick(as), b = r.pick(bs), F = (W * a) / b;
      return {
        question: `${tool}. ${load} with ${W} N, ${num(a)} ${unit} from the turning point. You push on the other side, ${num(b)} ${unit} from the turning point. How hard must you push to balance it?`,
        right: { value: F, why: `In a tiny tilt your end moves ${num(b / a)} times as far, so the force is ${num(b / a)} times smaller: ${W} × ${num(a)} ÷ ${num(b)} = ${num(F)} N.` },
        wrong: [
          { value: W, why: "Equal forces balance only at equal distances. You are much farther out.", mistake: "force-alone", work: [`${W} N against ${W} N`] },
          { value: (W * b) / a, why: "The distances changed places. Farther out you need less force, and not more.", mistake: "upside-down", work: [`${W} × ${num(b)} ÷ ${num(a)} = ${num((W * b) / a)} N`] },
          { value: (W * a) / (a + b), why: "You measured your distance from the other end. What counts is the distance to the turning point.", mistake: "left-out", work: [`${num(a)} + ${num(b)} = ${num(a + b)}`, `${W} × ${num(a)} ÷ ${num(a + b)} = ${num((W * a) / (a + b))} N`] },
        ],
        typed: { unit: "N", hint: "Imagine a tiny tilt. How much farther does your end move than the other?" },
        solution: [`Imagine that it tilts a little. Your end moves ${num(b)} ÷ ${num(a)} = ${num(b / a)} times as far as the load.`, `The tilt must cost nothing, so force times distance is the same on both sides: push × ${num(b)} = ${W} × ${num(a)}.`, `The push is ${num(W * a)} ÷ ${num(b)} = ${num(F)} N.`],
        sense: "Less force over a longer way: that is the bargain of every lever.",
        proof: () => solve((f) => tilt([[W, -a], [f, b]]), 0, W * 100),
      };
    },
    () => {
      const [H, L] = r.pick([[3, 5], [5, 13], [6, 10], [2, 8], [1, 4], [8, 17], [4, 10], [3, 12]] as const), W = r.pick([130, 260, 400, 520, 650, 850, 1000]), F = (W * H) / L, thing = W < 200 ? "cart" : W < 600 ? r.pick(["cart", "loaded wheelbarrow", "barrel on wheels"]) : r.pick(["heavy cart", "loaded garden trailer", "wheelchair with a person in it"]);
      return {
        question: `A ${thing} weighs ${num(W)} N and stands on a smooth slope that is ${L} m long and rises ${H} m. A rope runs from it over a wheel at the top to a weight that hangs straight down. How heavy must the hanging weight be to hold it?`,
        right: { value: F, why: `If it rolls all the way up, it gains ${H} m while the weight sinks ${L} m: ${num(W)} × ${H} = weight × ${L}.` },
        wrong: [
          { value: W, why: "Equal weights would balance only if both hung straight down. The slope carries a part of it.", mistake: "force-alone", work: [`${num(W)} N on both sides`] },
          { value: (W * L) / H, why: "The two lengths changed places. The hanging weight goes the longer way, so it can be the smaller one.", mistake: "upside-down", work: [`${num(W)} × ${L} ÷ ${H} = ${num((W * L) / H)} N`] },
          { value: W * H, why: `That is the energy it gains on the whole way up. The hanging weight gives this over its ${L} m.`, mistake: "stopped-early", work: [`${num(W)} × ${H} = ${num(W * H)} J`] },
        ],
        typed: { unit: "N", hint: "Imagine that it rolls all the way up. How high does it get, and how far does the weight sink?" },
        solution: [`Let it roll all the way up in your mind. It gains ${H} m of height, and the hanging weight sinks ${L} m.`, `Nothing may be gained or lost, so weight × ${L} = ${num(W)} × ${H}.`, `The weight is ${num(W * H)} ÷ ${L} = ${num(F)} N.`],
        sense: "On a flatter slope a smaller weight would do, and on level ground none at all.",
        proof: () => W * Math.sin(Math.asin(H / L)),
      };
    },
  ]);
  if (level === 2) return oneOf(r, [
    () => {
      const [left, right, W1s, W2s] = r.pick([["a child", "a smaller child", [250, 300, 350, 400], [150, 200, 250]], ["a crate", "a sack", [400, 450, 500, 600], [150, 200, 250, 350]], ["a father", "his daughter", [700, 750, 800], [250, 300, 350]], ["a big dog", "a small dog", [300, 350, 400], [80, 100, 120]]] as const);
      const W1 = r.pick(W1s), d1 = r.pick([1.2, 1.5, 1.8, 2, 2.4]), W2 = r.pick(W2s), d2 = r.pick([1, 1.2, 1.5, 1.8, 2]), d3 = r.pick([1.6, 2, 2.2, 2.5, 3]), gap = W1 * d1 - W2 * d2, F = gap / d3;
      if (F < 30 || F > 400 || d3 === d2) return null;
      return {
        question: `A seesaw turns about its middle. On the left ${left} weighing ${W1} N sits ${num(d1)} m from the middle, and on the right ${right} weighing ${W2} N sits ${num(d2)} m from the middle. How hard must you push down on the right side, ${num(d3)} m from the middle, to keep it level?`.replace(/(crate|sack) weighing (\d+) N sits/g, "$1 weighing $2 N lies"),
        right: { value: F, why: `Left: ${W1} × ${num(d1)} = ${num(W1 * d1)}. Right: ${W2} × ${num(d2)} = ${num(W2 * d2)}. The missing ${num(gap)} has to come from you: ${num(gap)} ÷ ${num(d3)} = ${num(F)} N.` },
        wrong: [
          { value: W1 - W2, why: "You balanced the forces alone. The three of them act at different distances, and that counts as much.", mistake: "force-alone", work: [`${W1} − ${W2} = ${W1 - W2} N`] },
          { value: (W1 * d1) / d3, why: `You balanced the left side alone. The ${W2} N on the right are helping you.`, mistake: "left-out", work: [`${W1} × ${num(d1)} ÷ ${num(d3)} = ${num((W1 * d1) / d3)} N`] },
          { value: gap, why: `${num(gap)} is what is missing, in newtons times meters. You push ${num(d3)} m from the middle, so divide by that.`, mistake: "stopped-early", work: [`${num(W1 * d1)} − ${num(W2 * d2)} = ${num(gap)}`] },
          { value: (W1 * d1 + W2 * d2) / d3, why: "You added the two. But the right one works against the left one.", mistake: "upside-down", work: [`${num(W1 * d1)} + ${num(W2 * d2)} = ${num(W1 * d1 + W2 * d2)}`, `${num(W1 * d1 + W2 * d2)} ÷ ${num(d3)} = ${num((W1 * d1 + W2 * d2) / d3)} N`] },
        ],
        typed: { unit: "N", hint: "Weight times distance has to add up to the same on both sides." },
        solution: ["Imagine a tiny tilt. Each place moves up or down in step with its distance from the middle, so weight times distance has to match on both sides.", `Left: ${W1} × ${num(d1)} = ${num(W1 * d1)}. Right so far: ${W2} × ${num(d2)} = ${num(W2 * d2)}.`, `On the right ${num(W1 * d1)} − ${num(W2 * d2)} = ${num(gap)} are missing.`, `You push ${num(d3)} m from the middle: ${num(gap)} ÷ ${num(d3)} = ${num(F)} N.`],
        sense: "Push farther in, and you need more. Push farther out, and you need less.",
        proof: () => solve((f) => tilt([[W1, -d1], [W2, d2], [f, d3]]), 0, 5000),
      };
    },
    () => {
      const [tool, Ws, ways, steps] = r.pick([["A car jack", [4000, 5000, 6000, 8000], [1.2, 1.5, 1.57, 2, 3.14], [4, 5, 8]], ["The screw of a wine press", [9000, 12000, 15000], [3, 4, 5], [10, 12, 15]], ["The screw jack under a small house", [20000, 30000, 40000], [3, 4, 5], [6, 8, 10]]] as const), W = r.pick(Ws), way = r.pick(ways), step = r.pick(steps), F = (W * step) / 1000 / way;
      return {
        question: `${tool} is worked with a handle. Once around, your hand moves ${num(way)} m, and the screw moves by ${step} mm. It has to push with ${num(W)} N. How hard must you push on the handle, without friction?`,
        right: { value: F, why: `Your hand moves ${num(way * 1000)} mm for ${step} mm of the screw, which is ${num((way * 1000) / step)} times as far. So the push is that many times smaller.` },
        wrong: [
          { value: W, why: "Your hand moves much farther than the screw. So it needs much less force.", mistake: "force-alone", work: [`${num(W)} N on both sides`] },
          { value: (W * step) / way, why: `You divided millimeters by meters. First turn the ${num(way)} m into ${num(way * 1000)} mm.`, mistake: "lost-unit", work: [`${num(W)} × ${step} ÷ ${num(way)} = ${num((W * step) / way)}`] },
          { value: (W * way * 1000) / step, why: "The two distances changed places. The longer way goes with the smaller force.", mistake: "upside-down", work: [`${num(W)} × ${num(way * 1000)} ÷ ${step} = ${num((W * way * 1000) / step)} N`] },
        ],
        typed: { unit: "N", hint: "What does the screw do in one turn? What does your hand do? Force times distance is the same for both." },
        solution: [`In one turn the screw does ${num(W)} N × ${step / 1000} m = ${num((W * step) / 1000)} J.`, `Your hand has to give these ${num((W * step) / 1000)} J over ${num(way)} m.`, `The push is ${num((W * step) / 1000)} ÷ ${num(way)} = ${num(F)} N.`],
        sense: `That is like holding ${num(F / g, 2)} kg. In a real screw friction adds a good deal, and it also keeps the load from sinking back.`,
        proof: () => solve((f) => area(() => f, 0, way, 200) - area(() => W, 0, step / 1000, 200), 0, W),
      };
    },
    () => {
      const n = r.pick([2, 3, 4, 5, 6]), [what, Ws] = r.pick([["a piano", [2400, 3000]], ["an engine", [1200, 1500, 1800]], ["a wet sail", [240, 360, 480]], ["a rowing boat", [600, 900]], ["a safe", [3000, 3600]]] as const), W = r.pick(Ws), h = r.pick([0.5, 1, 1.5, 2]), ask = r.chance(0.5);
      if (W / n > 600) return null; // More than one person can pull.
      return {
        question: `${capital(what)} hangs on a set of wheels, so that ${n} pieces of one and the same rope carry it. It weighs ${num(W)} N, and it is to go up ${num(h)} m. ${ask ? "How hard must you pull on the rope, without friction?" : "How many meters of rope must you pull in?"}`,
        right: ask ? { value: W / n, why: `For 1 m up, each of the ${n} pieces has to get 1 m shorter. So you pull ${n} times as far, with ${n} times less force.` } : { value: n * h, why: `Each of the ${n} pieces has to get ${num(h)} m shorter: ${n} × ${num(h)} = ${num(n * h)} m.` },
        wrong: ask ? [
          { value: W, why: "The wheels are there to spare you that. You pull farther than the load goes, and so with less force.", mistake: "force-alone", work: [`${num(W)} N on both ends`] },
          { value: W * n, why: "You multiplied. The more pieces carry the load, the less each of them has to do.", mistake: "upside-down", work: [`${num(W)} × ${n} = ${num(W * n)} N`] },
          { value: (W * h) / n, why: `The ${num(h)} m do not matter for the force. A higher lift takes longer, and not a stronger pull.`, mistake: "upside-down", work: [`${num(W)} × ${num(h)} ÷ ${n} = ${num((W * h) / n)}`] },
        ] : [
          { value: h, why: `Then only one of the ${n} pieces would get shorter. All of them have to, or the load does not come up.`, mistake: "left-out", work: [`${num(h)} m up, ${num(h)} m of rope`] },
          { value: h / n, why: "You divided. You pull with less force, so you have to pull farther and not less far.", mistake: "upside-down", work: [`${num(h)} ÷ ${n} = ${num(h / n)} m`] },
          { value: n, why: `${n} m would be right for 1 m of height. Here it is ${num(h)} m.`, mistake: "left-out" },
        ],
        typed: { unit: ask ? "N" : "m", hint: `If the load goes up 1 m, what happens to each of the ${n} pieces of rope?` },
        solution: ask ? [`Imagine that the load goes up 1 m. Each of the ${n} pieces gets 1 m shorter, so you pull in ${n} m of rope.`, `Nothing may be gained or lost: pull × ${n} = ${num(W)} × 1.`, `The pull is ${num(W)} ÷ ${n} = ${num(W / n)} N.`] : [`The load hangs on ${n} pieces of rope.`, `To raise it ${num(h)} m, each of them has to get ${num(h)} m shorter.`, `So you pull in ${n} × ${num(h)} = ${num(n * h)} m.`],
        sense: ask ? `Your pull times ${n} m is as much as ${num(W)} N times 1 m.` : `You need only ${num(W / n)} N for it. You pay for the smaller force with a longer way.`,
        proof: () => (ask ? solve((f) => area(() => f, 0, n * h, 100) - area(() => W, 0, h, 100), 0, W * 20) : solve((s) => (W / n) * s - W * h, 0, 100)),
      };
    },
  ]);
  return oneOf(r, [
    () => {
      const W1 = r.pick([300, 350, 400, 500, 600]), d1 = r.pick([1.5, 1.8, 2, 2.5]), W2 = r.pick([200, 250, 300]), d2 = r.pick([1, 1.2, 1.5]), W3 = r.pick([180, 220, 250, 320, 400]), d = (W1 * d1 - W2 * d2) / W3, [a, b, c] = r.some(PEOPLE, 3);
      if (d < 0.4 || d > 3) return null;
      return {
        question: `On the left side of a seesaw ${a}, ${W1} N, sits ${num(d1)} m from the middle. On the right ${b}, ${W2} N, sits ${num(d2)} m from the middle. ${c}, ${W3} N, wants to sit on the right too, so that all three are in balance. How far from the middle?`,
        right: { value: d, why: `Left there is ${W1} × ${num(d1)} = ${num(W1 * d1)}, right only ${W2} × ${num(d2)} = ${num(W2 * d2)}. ${c} has to add ${num(W1 * d1 - W2 * d2)}, and that divided by ${W3} is ${num(d)} m.` },
        wrong: [
          { value: (W1 * d1) / W3, why: `You left out ${b}, who already does a part of it.`, mistake: "left-out", work: [`${num(W1 * d1)} ÷ ${W3} = ${num((W1 * d1) / W3)} m`] },
          { value: d1, why: `Equal distances balance only equal weights. ${a} and ${c} do not weigh the same, and ${b} helps as well.`, mistake: "left-out", work: [`As far out as ${a}: ${num(d1)} m`] },
          { value: (W1 * d1 + W2 * d2) / W3, why: `You added what ${b} does. But ${b} sits on the same side as ${c} and helps.`, mistake: "upside-down", work: [`${num(W1 * d1)} + ${num(W2 * d2)} = ${num(W1 * d1 + W2 * d2)}`, `${num(W1 * d1 + W2 * d2)} ÷ ${W3} = ${num((W1 * d1 + W2 * d2) / W3)} m`] },
          { value: d1 - d2, why: "You balanced the distances alone, without the weights.", mistake: "left-out", work: [`${num(d1)} − ${num(d2)} = ${num(d1 - d2)} m`] },
        ].filter((w) => w.value > 0),
        typed: { unit: "m", hint: `What does weight times distance make on the left? How much of it does ${b} already balance?` },
        solution: [`Left: ${W1} × ${num(d1)} = ${num(W1 * d1)}.`, `Right, without ${c}: ${W2} × ${num(d2)} = ${num(W2 * d2)}.`, `So ${num(W1 * d1)} − ${num(W2 * d2)} = ${num(W1 * d1 - W2 * d2)} are missing on the right.`, `${c} weighs ${W3} N and must sit ${num(W1 * d1 - W2 * d2)} ÷ ${W3} = ${num(d)} m from the middle.`],
        sense: `Check it: on the right there is now ${num(W2 * d2)} + ${num(W1 * d1 - W2 * d2)} = ${num(W1 * d1)}, as much as on the left.`,
        proof: () => solve((x) => tilt([[W1, -d1], [W2, d2], [W3, x]]), 0, 50),
      };
    },
    () => {
      const L = r.pick([4, 5, 6]), a = 1, P = r.pick([60, 80, 100, 120, 160]), R = r.pick([400, 500, 600, 800]), mid = L / 2 - a, b = L - a, F = (R * a - P * mid) / b;
      if (F < 25) return null;
      return {
        question: `An even plank is ${L} m long and weighs ${P} N. It rests on a log ${a} m from its left end. A rock of ${R} N sits on the left end. How hard must you push down on the right end to hold it? This time count the weight of the plank as well, as if all of it sat in the middle of the plank.`,
        right: { value: F, why: `The middle of the plank is ${num(mid)} m to the right of the log, so its weight helps you: ${R} × 1 = ${P} × ${num(mid)} + push × ${b}.` },
        wrong: [
          { value: (R * a) / b, why: "You left out the plank. Most of it lies on your side and presses down for you.", mistake: "left-out", work: [`${R} × 1 ÷ ${b} = ${num((R * a) / b)} N`] },
          { value: (R * a + P * mid) / b, why: "You put the weight of the plank on the wrong side. Its middle lies on your side of the log.", mistake: "upside-down", work: [`${R} + ${num(P * mid)} = ${num(R + P * mid)}`, `${num(R + P * mid)} ÷ ${b} = ${num((R + P * mid) / b)} N`] },
          { value: (R * a) / b - P, why: `You took off the whole ${P} N. But the plank presses at its middle, ${num(mid)} m from the log, and you push ${b} m from it.`, mistake: "force-alone", work: [`${num((R * a) / b, 4)} − ${P} = ${num(Math.round(((R * a) / b - P) * 10) / 10)} N`] },
        ].filter((w) => w.value > 0),
        typed: { unit: "N", hint: "Where is the middle of the plank, seen from the log? On which side does its weight work?" },
        solution: [`The log is the turning point. The rock is 1 m to the left of it, your hand ${b} m to the right.`, `The middle of the plank is ${num(L / 2)} m from the left end, so ${num(mid)} m to the right of the log.`, `Left: ${R} × 1 = ${R}. Right: the plank gives ${P} × ${num(mid)} = ${num(P * mid)}.`, `You have to add ${R} − ${num(P * mid)} = ${num(R - P * mid)}, over ${b} m: ${num(R - P * mid)} ÷ ${b} = ${num(F)} N.`],
        sense: `Without the weight of the plank it would be ${num(R / b)} N. The heavier the plank, the less you have to do.`,
        // Cut the plank into 1,000 slices and let each one press where it is.
        proof: () => solve((f) => tilt([[R, -a], [f, b], ...Array.from({ length: 1000 }, (_, i): [number, number] => [P / 1000, ((i + 0.5) * L) / 1000 - a])]), 0, 2000),
      };
    },
    () => {
      const [L1, L2] = r.pick([[5, 13], [6, 10], [4, 7], [5, 8], [10, 4], [12, 8], [3, 9]] as const), H = r.pick([2, 3]), W1 = r.pick([300, 450, 520, 600, 750, 900]), W2 = (W1 * L2) / L1;
      if (H >= Math.min(L1, L2)) return null;
      return {
        question: `Two smooth slopes meet at the top like the two sides of a roof, both ${H} m high. The left one is ${L1} m long, and the right one ${L2} m. Two carts are joined by a rope over a wheel at the top, one on each slope. The left cart weighs ${W1} N. How heavy must the right one be, so that they stand still?`,
        right: { value: W2, why: `If the rope moves by 1 m, the left cart changes its height by ${H}/${L1} m and the right one by ${H}/${L2} m. So ${W1} ÷ ${L1} = weight ÷ ${L2}.` },
        wrong: [
          { value: W1, why: "Equal weights balance only on equally steep slopes.", mistake: "force-alone", work: [`${W1} N on both sides`] },
          { value: (W1 * L1) / L2, why: "The lengths changed places. On the longer, flatter slope the cart has to be the heavier one.", mistake: "upside-down", work: [`${W1} × ${L1} ÷ ${L2} = ${num((W1 * L1) / L2)} N`] },
          { value: (W1 * H) / L1, why: "That is the pull in the rope. It has to be turned back into the weight of a cart on the other slope.", mistake: "stopped-early", work: [`${W1} × ${H} ÷ ${L1} = ${num((W1 * H) / L1)} N`] },
        ],
        typed: { unit: "N", hint: "Let the rope move by 1 m in your mind. How much height does each cart gain or lose?" },
        solution: [`Let the rope move by 1 m in your mind. The left cart rises by ${H}/${L1} m, and the right one sinks by ${H}/${L2} m.`, `Nothing may be gained or lost: ${W1} × ${H}/${L1} = weight × ${H}/${L2}.`, `The ${H} cancels: the weight is ${W1} × ${L2} ÷ ${L1} = ${num(W2)} N.`],
        sense: "This is Stevin's loop of chain: the longer piece on the flatter slope balances the shorter piece on the steeper one.",
        proof: () => solve((w) => w * Math.sin(Math.asin(H / L2)) - W1 * Math.sin(Math.asin(H / L1)), 0, 20000),
      };
    },
  ]);
};

const DROPS = [["An apple falls from a branch # m above the grass", "the apple", [1.8, 3.2]], ["A stone drops from a bridge # m above the river", "the stone", [5, 7.2, 11.25, 20]], ["A child slides down a smooth water slide # m high", "the child", [1.8, 3.2, 5]], ["A swing is let go # m above its lowest point", "the swing", [0.45, 0.8, 1.25, 1.8]], ["A diver steps off a tower # m above the water", "the diver", [3, 5, 7.5, 10]], ["A drop of rain falls from a gutter # m above the street", "the drop", [3.2, 7.2]], ["A sled runs down an icy hill # m high", "the sled", [5, 7.2, 11.25, 16.2, 20]], ["A coin falls off a table # m high", "the coin", [0.8]], ["A bead slides down a smooth wire # m high", "the bead", [0.2, 0.45, 0.8]]] as const;
const makeSpeed = (r: Random, level: Level): Made | null => {
  if (level === 1) return oneOf(r, [
    () => {
      const [story, what, hs] = r.pick(DROPS), h = r.pick(hs), v = Math.sqrt(20 * h);
      return {
        question: `${story.replace("#", num(h))}. How fast is ${what} at the bottom, if nothing rubs? ${G10}`,
        right: { value: v, why: `m g h = ½ m v². The mass cancels, and v = √(2 × 10 × ${num(h)}) = √${num(20 * h)} = ${num(v)} m/s.` },
        wrong: [
          { value: 20 * h, why: "That is v², the speed times itself. The root is still missing.", mistake: "stopped-early", work: [`2 × 10 × ${num(h)} = ${num(20 * h)}`] },
          { value: Math.sqrt(10 * h), why: "The ½ in ½ m v² was left out. It makes the 2 under the root.", mistake: "left-out", work: [`√(10 × ${num(h)}) = ${num(Math.sqrt(10 * h))} m/s`] },
          { value: 10 * h, why: "The speed does not grow evenly with the height. It is v² that does.", mistake: "forgot-square", work: [`10 × ${num(h)} = ${num(10 * h)}`] },
        ],
        typed: { unit: "m/s", hint: "Set m g h equal to ½ m v². What drops out?" },
        solution: ["At the start it stands still, so all the energy is height: m g h. At the bottom all of it is movement: ½ m v².", `The mass stands on both sides and cancels, for a light thing and a heavy one alike. What stays is v² = 2 g h = 2 × 10 × ${num(h)} = ${num(20 * h)}.`, `The root of ${num(20 * h)} is ${num(v)}, so ${what} moves at ${num(v)} m/s.`],
        sense: `That is ${num(v * 3.6)} km/h.`,
        proof: () => fallSpeed(h, 10),
      };
    },
    () => {
      const [who, what, vs] = r.pick([["throws a ball straight up", "the ball", [5, 6, 8, 10, 12, 14, 15, 20]], ["squirts water straight up from a hose", "the water", [4, 5, 6, 8, 10, 12, 14]], ["kicks a ball straight up", "the ball", [8, 10, 12, 14, 15, 20]], ["slides a puck up a smooth ramp", "the puck", [3, 4, 5, 6, 8]]] as const), v = r.pick(vs), h = (v * v) / 20;
      return {
        question: `${r.pick(PEOPLE)} ${who} at ${v} m/s. How high does ${what} get, without friction? ${G10}`,
        right: { value: h, why: `½ m v² = m g h, so h = v² ÷ (2 g) = ${v * v} ÷ 20 = ${num(h)} m.` },
        wrong: [
          { value: (v * v) / 10, why: "The ½ was left out. The energy of movement is ½ m v².", mistake: "left-out", work: [`${v * v} ÷ 10 = ${num((v * v) / 10)} m`] },
          { value: v / 20, why: "The speed was not squared.", mistake: "forgot-square", work: [`${v} ÷ 20 = ${num(v / 20)} m`] },
          { value: (v * v) / 2, why: "The g is missing. A stronger pull must make it stop lower.", mistake: "left-out", work: [`½ × ${v * v} = ${num((v * v) / 2)}`] },
        ],
        typed: { unit: "m", hint: "At the top the speed is zero for an instant. Where is the energy then?" },
        solution: [`At the start all the energy is movement, ½ m v². At the highest point all of it is height, m g h.`, `The mass cancels: h = v² ÷ (2 g) = ${v} × ${v} ÷ 20 = ${num(h)} m.`],
        sense: "Twice the speed would take it four times as high.",
        proof: () => moving({ vy: v }, () => [0, -10], (b) => b.vy <= 0, v / 100000).y,
      };
    },
    () => {
      const hs = r.some([0.4, 0.8, 1.2, 1.6, 2, 2.4, 2.8], 3), start = r.pick([3, 3.2, 3.5, 4]), names = ["A", "B", "C"], low = names[hs.indexOf(Math.min(...hs))], high = names[hs.indexOf(Math.max(...hs))], thing = r.pick(["A marble", "A roller coaster car", "A skateboard", "A bead on a smooth wire"]);
      return {
        question: `${thing} is let go at a height of ${num(start * (thing.startsWith("A r") ? 10 : 1))} m and runs over hills and dips without friction. It passes A at ${names.map((n, i) => `${i ? `${n} at ` : ""}${num(hs[i] * (thing.startsWith("A r") ? 10 : 1))} m`).join(", ").replace(/, (?=C)/, " and ")}. Where is it fastest?`,
        right: { text: `At ${low}`, value: low, why: `${low} is the lowest. There it has given up the most height, so the most energy is in the movement.` },
        wrong: [
          { text: `At ${high}`, value: high, why: `${high} is the highest. There the most energy is in the height, and so the least in the movement.`, mistake: "high-means-fast" },
          { text: "It is equally fast everywhere, because no energy is lost", value: "same", why: "The sum stays the same. The movement alone does not: it grows whenever the height shrinks.", mistake: "each-kind-stays" },
          { text: "One cannot say without its mass", value: "mass", why: "The mass is in both kinds of energy, so it drops out.", mistake: "mass-matters" },
        ],
        solution: ["Height and movement together always make the same sum.", "So the movement is largest where the height is smallest.", `That is ${low}, at ${num(Math.min(...hs) * (thing.startsWith("A r") ? 10 : 1))} m.`],
        sense: "The order in which it passes them does not matter, nor how steep the track is.",
        proof: () => names[hs.map((h) => fallSpeed(start - h, 10)).reduce((best, v, i, all) => (v > all[best] ? i : best), 0)],
      };
    },
  ]);
  if (level === 2) return oneOf(r, [
    () => {
      const [q, share] = r.pick([[0.5, "half"], [0.19, "19%"], [0.36, "36%"], [0.51, "51%"], [0.64, "64%"], [0.75, "three quarters"], [0.84, "84%"], [0.91, "91%"], [0.25, "a quarter"], [0.2, "a fifth"], [0.4, "40%"], [0.8, "80%"]] as const), rest = 100 * Math.sqrt(1 - q), [what, left, thing] = r.pick([["A ball is thrown straight up", "the hand", "the ball"], ["A skateboarder rolls up a smooth ramp", "the foot of the ramp", "the skateboarder"], ["A jet of water shoots straight up", "the nozzle", "the water"], ["A pendulum swings up from its lowest point", "the lowest point", "the pendulum"]] as const);
      return {
        question: `${what}. When ${thing} has climbed to ${share} of the greatest height, what percentage of the speed at ${left} is left? Leave out friction.`,
        right: { value: rest, why: `${num(q * 100)}% of the energy is in the height, so ${num(100 - q * 100)}% is left in the movement. The speed goes with the root: √${num(1 - q)} = ${num(rest / 100)}.` },
        wrong: [
          { value: 100 * (1 - q), why: "That is the share of the energy that is still in the movement. The speed goes with its root.", mistake: "forgot-square", work: [`100 − ${num(q * 100)} = ${num(100 - q * 100)}%`] },
          { value: 100 * Math.sqrt(q), why: `You took the root of the part that is already in the height. The movement has the other part.`, mistake: "left-out", work: [`√${q} = ${num(Math.sqrt(q))}, so ${num(100 * Math.sqrt(q))}%`] },
          { value: 100 * (1 - q) ** 2, why: "You squared the share. From energy to speed it goes the other way, with the root.", mistake: "upside-down", work: [`${num(1 - q)}² = ${num((1 - q) ** 2)}, so ${num(100 * (1 - q) ** 2)}%`] },
        ],
        typed: { unit: "%", hint: "How much of the energy is still in the movement? And how does the speed go with it?" },
        solution: [`At ${share} of the height, ${num(q * 100)}% of the energy is in the height.`, `So ${num(100 - q * 100)}% is still in the movement, ½ m v².`, `If v² has shrunk to ${num(1 - q)} of what it was, then v has shrunk to √${num(1 - q)} = ${num(rest / 100)}, which is ${num(rest)}%.`],
        sense: "It loses most of its speed near the top. That is why a thrown ball seems to hang there.",
        proof: () => { const v = 20, top = moving({ vy: v }, () => [0, -10], (b) => b.vy <= 0, 0.0005).y; return (100 * moving({ vy: v }, () => [0, -10], (b) => b.y >= q * top, 0.0001).vy) / v; },
      };
    },
    () => {
      const v0 = r.pick([2, 3, 4, 5, 6, 8]), h = r.pick([0.8, 1.25, 1.8, 2.4, 3.2, 4, 5, 6]), v = Math.sqrt(v0 * v0 + 20 * h), fall = Math.sqrt(20 * h), [what, thing] = r.pick([["A cyclist rolls over the top of a small hill", "the cyclist"], ["A skateboarder rolls over the edge of a smooth bowl", "the skateboarder"], ["A sled gets a push at the top of an icy slope and starts", "the sled"], ["A ball is thrown out of a window and leaves the hand", "the ball"]] as const);
      return {
        question: `${what} at ${v0} m/s. How fast is ${thing} ${num(h)} m lower, without friction and without any more pushing? ${G10}`,
        right: { value: v, why: `The energies add, not the speeds: v² = ${v0}² + 2 × 10 × ${num(h)} = ${num(v * v)}, so v = ${num(v)} m/s.` },
        wrong: [
          { value: fall, why: `That would be right for a start from rest. It already had ${v0} m/s.`, mistake: "left-out", work: [`√(2 × 10 × ${num(h)}) = ${num(fall)} m/s`] },
          { value: v0 + fall, why: "You added the two speeds. It is the energies that add up, and they go with the squares.", mistake: "forgot-square", work: [`${v0} + ${num(fall)} = ${num(v0 + fall)} m/s`] },
          { value: v * v, why: "That is v². The root is still missing.", mistake: "stopped-early", work: [`${v0 * v0} + ${num(20 * h)} = ${num(v * v)}`] },
        ],
        typed: { unit: "m/s", hint: "Write the energy at the top: height and movement. At the bottom it is all movement." },
        solution: [`At the top it has both: m g h + ½ m × ${v0}².`, "At the bottom all of it is movement, ½ m v². The mass cancels.", `Double both sides: v² = 2 × 10 × ${num(h)} + ${v0}² = ${num(20 * h)} + ${v0 * v0} = ${num(v * v)}.`, `The root is ${num(v)} m/s.`],
        sense: `It is more than ${num(Math.max(fall, v0))} m/s and less than the sum of the two speeds, ${num(v0 + fall)} m/s.`,
        // Thrown level: the speed across stays, and falling adds a part straight down.
        proof: () => { const b = moving({ y: h, vx: v0 }, () => [0, -10], (q) => q.y <= 0, 0.00005); return Math.hypot(b.vx, b.vy); },
      };
    },
    () => {
      const [who, road, ways, top] = r.pick([["A car", "dry road", [0.005, 0.006], 130], ["A bus", "dry road", [0.006, 0.008], 100], ["A motorcycle", "wet road", [0.008, 0.01], 120], ["A truck", "wet road", [0.01, 0.0125], 90]] as const), v1 = r.pick([20, 30, 40, 50, 60]), k = r.pick([1.5, 2, 2.5, 3]), d1 = v1 * v1 * r.pick(ways), v2 = v1 * k;
      if (v2 > top) return null;
      return {
        question: `${who} at ${v1} km/h needs ${num(d1)} m to brake to a stop on a ${road}. The brakes always push equally hard. How many meters does it need at ${num(v2)} km/h?`,
        right: { value: d1 * k * k, why: `${num(k)} times the speed is ${num(k)} × ${num(k)} = ${num(k * k)} times the energy. With the same push it takes ${num(k * k)} times the way.` },
        wrong: [
          { value: d1 * k, why: `You let the way grow evenly with the speed. But the energy goes with the square.`, mistake: "forgot-square", work: [`${num(d1)} × ${num(k)} = ${num(d1 * k)} m`] },
          { value: d1, why: "The brakes push as before, but there is more energy to take away. So it takes a longer way.", mistake: "left-out", work: ["The same brakes, the same way"] },
          { value: d1 + (v2 - v1), why: "You added the extra speed to the way. Kilometers per hour and meters cannot be added.", mistake: "lost-unit", work: [`${num(d1)} + ${num(v2 - v1)} = ${num(d1 + v2 - v1)}`] },
        ],
        typed: { unit: "m", hint: "How many times as large is the energy ½ m v² now? The brakes take away the same amount on every meter." },
        solution: [`The speed is ${num(v2)} ÷ ${v1} = ${num(k)} times as large.`, `The energy ½ m v² goes with the square: ${num(k)} × ${num(k)} = ${num(k * k)} times as much.`, "On every meter the brakes take away the same amount.", `So it needs ${num(k * k)} times the way: ${num(d1)} × ${num(k * k)} = ${num(d1 * k * k)} m.`],
        sense: "To this comes the way you drive before your foot is on the brake. So a little less speed makes a great difference.",
        proof: () => { const a = (v1 / 3.6) ** 2 / (2 * d1); return moving({ vx: v2 / 3.6 }, () => [-a, 0], (b) => b.vx <= 0, 0.0005).x; },
      };
    },
  ]);
  return oneOf(r, [
    () => {
      const [L, a, up] = r.pick([[5, 3, 4], [5, 4, 3], [10, 6, 8], [13, 5, 12], [2.5, 1.5, 2], [2.5, 2, 1.5], [17, 8, 15], [6.5, 2.5, 6]] as const), h = L - up, v = Math.sqrt(20 * h), name = r.pick(PEOPLE), [who, thing, rope] = r.pick([[`${name} hangs on a rope over a lake`, name, "rope"], ["A heavy ball hangs on a long cable", "the ball", "cable"], ["A trapeze artist hangs on a rope", "the artist", "rope"], ["A bucket hangs on a crane", "the bucket", "cable"]] as const);
      return {
        question: `${who}. The ${rope} is ${num(L)} m long. Now ${thing} is pulled ${num(a)} m to the side, with the ${rope} tight, and let go from rest. How fast does ${thing} pass the lowest point? ${G10}`,
        right: { value: v, why: `Pulled aside, ${thing} hangs √(${num(L)}² − ${num(a)}²) = ${num(up)} m below the hook, which is ${num(L)} − ${num(up)} = ${num(h)} m higher than at the bottom. v = √(20 × ${num(h)}) = ${num(v)} m/s.` },
        wrong: [
          { value: Math.sqrt(20 * a), why: `The ${num(a)} m are the way to the side. What counts is how much height is given up.`, mistake: "left-out", work: [`√(20 × ${num(a)}) = ${num(Math.sqrt(20 * a))} m/s`] },
          { value: Math.sqrt(20 * up), why: `${num(up)} m is how far it hangs below the hook. The height above the lowest point is ${num(L)} − ${num(up)}.`, mistake: "stopped-early", work: [`√(20 × ${num(up)}) = ${num(Math.sqrt(20 * up))} m/s`] },
          { value: 20 * h, why: "That is v². The root is still missing.", mistake: "stopped-early", work: [`2 × 10 × ${num(h)} = ${num(20 * h)}`] },
        ],
        typed: { unit: "m/s", hint: `Draw the ${rope} as the long side of a right triangle. How far below the hook is ${thing} now?` },
        solution: ["The speed needs only the height that is given up, so find that first.", `The ${rope}, ${num(L)} m, is the long side of a right triangle, and ${num(a)} m is the side across. The side straight down is √(${num(L * L)} − ${num(a * a)}) = ${num(up)} m.`, `At the lowest point ${thing} hangs ${num(L)} m below the hook. So the way down is ${num(L)} − ${num(up)} = ${num(h)} m.`, `v = √(2 × 10 × ${num(h)}) = ${num(v)} m/s.`],
        sense: `The ${rope} pulls all the time, but it only turns the motion. So neither its pull nor the time was needed.`,
        // Swing it in small steps, with the angle and how fast it turns.
        proof: () => { let angle = Math.asin(a / L), turn = 0; const dt = 0.00005; while (angle > 0) { turn -= (10 / L) * Math.sin(angle) * dt; angle += turn * dt; } return Math.abs(turn * L); },
      };
    },
    () => {
      const k = r.pick([100, 200, 400, 500, 800]), x = r.pick([0.05, 0.08, 0.1, 0.12, 0.15, 0.2]), m = r.pick([0.05, 0.1, 0.2, 0.25, 0.5]), v = x * Math.sqrt(k / m), E = (k * x * x) / 2;
      if (v < 1 || v > 15) return null;
      const what = r.pick(["a toy car", "a wooden block", "a small glider", "a puck"]);
      return {
        question: `A spring with k = ${k} N/m is pressed in by ${num(x * 100)} cm and shoots ${what} of ${num(m * 1000)} g along a smooth level track. How fast does it go? A spring holds ½ k x².`,
        right: { value: v, why: `The spring holds ½ × ${k} × ${x}² = ${num(E)} J. All of it becomes ½ m v², so v² = 2 × ${num(E)} ÷ ${num(m)} = ${num(v * v)}.` },
        wrong: [
          { value: v * v, why: "That is v². The root is still missing.", mistake: "stopped-early", work: [`2 × ${num(E)} ÷ ${num(m)} = ${num(v * v)}`] },
          { value: Math.sqrt((k * x) / m), why: `The ${num(x)} m were not squared. Twice the squeeze is four times the energy.`, mistake: "forgot-square", work: [`√(${k} × ${x} ÷ ${num(m)}) = ${num(Math.sqrt((k * x) / m))} m/s`] },
          { value: v / Math.sqrt(1000), why: "The grams were put in as kilograms.", mistake: "lost-unit", work: [`v² = 2 × ${num(E)} ÷ ${num(m * 1000)}`, `v = ${num(v / Math.sqrt(1000))} m/s`] },
          { value: v * 100, why: "The squeeze was put in as centimeters.", mistake: "lost-unit", work: [`½ × ${k} × ${num(x * 100)}² = ${num(E * 1e4)}`, `√(2 × ${num(E * 1e4)} ÷ ${num(m)}) = ${num(v * 100)}`] },
        ],
        typed: { unit: "m/s", hint: "How many joules are in the spring? All of them go into ½ m v²." },
        solution: [`First the spring, in meters: ½ × ${k} × ${x} × ${x} = ${num(E)} J.`, `The track is level and smooth, so all of it becomes movement: ½ × ${num(m)} × v² = ${num(E)}.`, `v² = 2 × ${num(E)} ÷ ${num(m)} = ${num(v * v)}, and v = ${num(v)} m/s.`],
        sense: `Pressed in twice as far, it would go twice as fast: four times the energy, and the root of 4 is 2.`,
        proof: () => moving({ x: -x }, (b) => [(-k * b.x) / m, 0], (b) => b.x >= 0, Math.sqrt(m / k) / 20000).vx,
      };
    },
    () => {
      const H = r.pick([20, 25, 30, 40, 50]), h = r.pick([5, 8, 10, 15, 20, 25]), loss = r.pick([5, 10, 15, 20]), left = H * (1 - loss / 100) - h, v = Math.sqrt(20 * left), free = Math.sqrt(20 * (H - h));
      if (left < 4 || H - h < 5) return null;
      return {
        question: `A roller coaster car starts from rest at a height of ${H} m. By the time it reaches the top of the next hill, ${h} m high, ${loss}% of the energy it had at the start has become heat. How fast is it there? ${G10}`,
        right: { value: v, why: `What is left is like a start from ${num(H * (1 - loss / 100))} m. ${h} m of that are in the height, so ${num(left)} m are left for the speed: √(20 × ${num(left)}) = ${num(v)} m/s.` },
        wrong: [
          { value: free, why: `You left out the ${loss}% that became heat.`, mistake: "forgot-rubbing", work: [`√(20 × (${H} − ${h})) = ${num(free)} m/s`] },
          { value: Math.sqrt(20 * H * (1 - loss / 100)), why: `That would be the speed at the very bottom. On the hill a part of the energy is in the height.`, mistake: "left-out", work: [`√(20 × ${num(H * (1 - loss / 100))}) = ${num(Math.sqrt(20 * H * (1 - loss / 100)))} m/s`] },
          { value: free * (1 - loss / 100), why: `You took ${loss}% off the speed. It is the energy that lost ${loss}%, and it goes with the square of the speed.`, mistake: "forgot-square", work: [`${num(free)} × ${num(1 - loss / 100)} = ${num(free * (1 - loss / 100))} m/s`] },
          { value: 20 * left, why: "That is v². The root is still missing.", mistake: "stopped-early", work: [`20 × ${num(left)} = ${num(20 * left)}`] },
        ],
        typed: { unit: "m/s", hint: "Count the energy for each kilogram. How much was there, how much became heat, how much is in the height?" },
        solution: [`Take one kilogram; the mass cancels anyway. At the start it has 10 × ${H} = ${10 * H} J.`, `${loss}% become heat, so ${num(10 * H * (1 - loss / 100))} J are left.`, `On the hill 10 × ${h} = ${10 * h} J are in the height. For the movement ${num(10 * left)} J remain.`, `½ v² = ${num(10 * left)}, so v² = ${num(20 * left)} and v = ${num(v)} m/s.`],
        sense: `That is ${num(v * 3.6)} km/h. If the next hill were higher than ${num(H * (1 - loss / 100))} m, the car would not get over it.`,
        proof: () => solve((s) => (s * s) / 2 + 10 * h + (loss / 100) * 10 * H - 10 * H, 0, 100),
      };
    },
  ]);
};

const C2 = 9e16, H_PLANCK = 6.6e-34, WATER = 4200;
const makePrice = (r: Random, level: Level): Made | null => {
  if (level === 1) return oneOf(r, [
    () => {
      const gram = r.chance(0.5), n = r.pick(gram ? [2, 3, 5, 10, 20, 50] : [1, 2, 5, 10, 20, 50, 200]), kg = n * (gram ? 1e-3 : 1e-6), E = (kg * C2) / 1e12, what = r.pick(["dust", "gold", "sand", "water", "iron", "paper"]), unit = gram ? "gram" : "milligram";
      return {
        question: `How much energy is in ${n} ${unit}${n === 1 ? "" : "s"} of ${what} at rest? Use E = m c² with c = 3 × 10⁸ m/s, and answer in terajoules. One terajoule is 10¹² J.`,
        right: { value: E, why: `${n} ${unit}${n === 1 ? " is" : "s are"} ${num(kg)} kg, and ${num(kg)} × 9 × 10¹⁶ = ${num(kg * C2)} J.` },
        wrong: [
          { value: (n * C2) / 1e12, why: `You put in ${n} as if it were kilograms. The formula wants kilograms, and this is ${num(kg)} kg.`, mistake: "lost-unit", work: [`${n} × 9 × 10¹⁶ = ${num(n * C2)} J, or ${num((n * C2) / 1e12)} TJ`] },
          { value: (kg * 3e8) / 1e12, why: "The speed of light was not squared.", mistake: "forgot-square", work: [`${num(kg)} × 3 × 10⁸ = ${num(kg * 3e8)} J, or ${num((kg * 3e8) / 1e12)} TJ`] },
          { value: E * 1000, why: "The joules were turned into the wrong unit. A terajoule is a million million joules.", mistake: "lost-unit", work: [`${num(kg * C2)} J taken as ${num(E * 1000)} TJ`] },
        ],
        typed: { unit: "TJ", hint: `First the kilograms: one ${unit} is ${gram ? "0.001" : "0.000001"} kg. Then c times c.` },
        solution: [`Turn it into kilograms: ${num(kg)} kg.`, `c² is 3 × 10⁸ × 3 × 10⁸ = 9 × 10¹⁶. So each kilogram stands for 9 × 10¹⁶ J: ${num(kg)} × 9 × 10¹⁶ = ${num(kg * C2)} J.`, `A terajoule is 10¹² J, so this is ${num(E)} TJ.`],
        sense: `It does not matter that it is ${what}. The formula asks only for the mass.`,
        proof: () => solve((t) => (t * 1e12) / C2 - kg, 0, 1e6),
      };
    },
    () => {
      const m = r.pick([0.25, 0.5, 1, 1.5, 2, 5, 10]), d = r.pick([5, 10, 20, 30, 60, 80]), E = m * WATER * d, what = m < 0.4 ? "a cup of water" : m < 3 ? "a pot of water" : "a bucket of water";
      return {
        question: `To warm 1 kg of water by 1 °C takes 4,200 J. How many joules does it take to warm ${what}, ${num(m)} kg, by ${d} °C?`,
        right: { value: E, why: `Each kilogram and each degree costs 4,200 J: ${num(m)} × ${d} × 4,200 = ${num(E)} J.` },
        wrong: [
          { value: WATER * d, why: `That is for 1 kg. Here it is ${num(m)} kg.`, mistake: "left-out", work: [`4,200 × ${d} = ${num(WATER * d)} J`] },
          { value: WATER * m, why: `That is for a single degree. Here there are ${d}.`, mistake: "left-out", work: [`4,200 × ${num(m)} = ${num(WATER * m)} J`] },
          { value: (WATER * d) / m, why: "You divided by the mass. More water must take more energy.", mistake: "upside-down", work: [`4,200 × ${d} ÷ ${num(m)} = ${num((WATER * d) / m)} J`] },
        ],
        typed: { unit: "J", hint: "4,200 J is the price for one kilogram and one degree. How many of each are there?" },
        solution: [`One kilogram warmed by one degree costs 4,200 J.`, `${d} degrees cost ${d} × 4,200 = ${num(d * WATER)} J for each kilogram.`, `For ${num(m)} kg that is ${num(m)} × ${num(d * WATER)} = ${num(E)} J.`],
        sense: `With the same energy you could raise 1 tonne by ${num(E / 9800)} m. Heat is surprisingly dear.`,
        proof: () => { let sum = 0; for (let i = 0; i < d; i++) sum += area(() => WATER, 0, m, 50); return sum; },
      };
    },
  ]);
  if (level === 2) return oneOf(r, [
    () => {
      const d = r.pick([0.1, 0.2, 0.25, 0.5, 1, 1.5, 2]), h = (WATER * d) / g, back = r.chance(0.4), H = r.pick([20, 50, 100, 150, 250, 420, 979]), warm = (g * H) / WATER;
      if (back) return {
        question: `Water falls ${H} m down a waterfall. If all the energy of height became heat in the water, by how many degrees would it get warmer? 1 kg needs 4,200 J for each degree, and g = 9.8.`,
        right: { value: warm, why: `Each kilogram gives up 9.8 × ${H} = ${num(g * H)} J, and ${num(g * H)} ÷ 4,200 = ${num(warm)} degrees.` },
        wrong: [
          { value: H / WATER, why: "The 9.8 is missing. Each kilogram gives 9.8 J for every meter.", mistake: "mass-is-weight", work: [`${H} ÷ 4,200 = ${num(H / WATER)}`] },
          { value: WATER / (g * H), why: "The division is turned over. A higher fall must warm the water more.", mistake: "upside-down", work: [`4,200 ÷ ${num(g * H)} = ${num(WATER / (g * H))}`] },
          { value: g * H, why: "That is the energy of each kilogram, in joules. One step is left: how many degrees does it make?", mistake: "stopped-early", work: [`9.8 × ${H} = ${num(g * H)}`] },
        ],
        typed: { unit: "°C", hint: "Follow a single kilogram. How many joules does it give up, and how many does one degree cost?" },
        solution: ["The amount of water does not matter, so follow 1 kg.", `It gives up 9.8 × ${H} = ${num(g * H)} J.`, `Each degree costs 4,200 J: ${num(g * H)} ÷ 4,200 = ${num(warm)} degrees.`],
        sense: "It is hard to measure, because spray cools the water. Joule himself is said to have tried it on his honeymoon.",
        proof: () => solve((t) => area(() => WATER, 0, t, 50) - area(() => g, 0, H, 50), 0, 100),
      };
      return {
        question: `From what height would water have to fall to get warmer by ${d} °C, if all the energy of height became heat in it? 1 kg needs 4,200 J for each degree, and g = 9.8.`,
        right: { value: h, why: `1 kg needs ${num(WATER * d)} J, and it gets 9.8 J from every meter: ${num(WATER * d)} ÷ 9.8 = ${num(h)} m.` },
        wrong: [
          { value: WATER * d, why: "That is the energy for 1 kg, in joules. Now ask from how many meters it comes.", mistake: "stopped-early", work: [`4,200 × ${d} = ${num(WATER * d)}`] },
          { value: WATER * d * g, why: "You multiplied by the 9.8. Where the pull is stronger, a lower fall is enough.", mistake: "upside-down", work: [`${num(WATER * d)} × 9.8 = ${num(WATER * d * g)}`] },
          { value: WATER / g, why: `That is the height for one whole degree. Here it is ${d}.`, mistake: "left-out", work: [`4,200 ÷ 9.8 = ${num(WATER / g)} m`] },
        ].filter((w) => d !== 1 || w.value !== h),
        typed: { unit: "m", hint: "Follow a single kilogram. How much energy does it need, and how much does each meter give?" },
        solution: ["The amount of water does not matter, so follow 1 kg.", `It needs 4,200 × ${d} = ${num(WATER * d)} J.`, "Every meter of falling gives it 9.8 J.", `${num(WATER * d)} ÷ 9.8 = ${num(h)} m.`],
        sense: "A little heat is worth a great deal of height. That is why nobody notices the warmth of a dropped stone.",
        proof: () => { let warm2 = 0, down = 0; const step = h / 5000; while (warm2 < d - (g * step) / WATER / 2) { warm2 += (g * step) / WATER; down += step; } return down; },
      };
    },
    () => {
      const [what, P] = r.pick([["A kettle", 2000], ["A small travel kettle", 1000], ["A camping stove", 1500], ["A hot plate", 1200]] as const), m = r.pick([0.5, 0.8, 1, 1.5, 2]), d = r.pick([60, 70, 75, 80, 85]), t = (m * WATER * d) / P / 60;
      return {
        question: `${what} gives ${num(P)} J to the water each second. How many minutes does it take to warm ${num(m)} kg of water by ${d} °C? 1 kg needs 4,200 J for each degree.`,
        right: { value: t, why: `It takes ${num(m)} × ${d} × 4,200 = ${num(m * WATER * d)} J. At ${num(P)} J each second that is ${num(t * 60)} seconds, or ${num(t)} minutes.` },
        wrong: [
          { value: t * 60, why: "That is the time in seconds. The question asks for minutes.", mistake: "lost-unit", work: [`${num(m * WATER * d)} ÷ ${num(P)} = ${num(t * 60)}`] },
          { value: t / d, why: "That is the time for a single degree.", mistake: "left-out", work: [`${num(m)} × 4,200 = ${num(m * WATER)} J`, `${num(m * WATER)} ÷ ${num(P)} ÷ 60 = ${num(t / d)}`] },
          { value: 1 / t, why: "The division is turned over. More energy must take more time.", mistake: "upside-down", work: [`${num(P)} × 60 = ${num(P * 60)} J each minute`, `${num(P * 60)} ÷ ${num(m * WATER * d)} = ${num(1 / t)}`] },
          { value: t / m, why: `That is the time for 1 kg. Here it is ${num(m)} kg.`, mistake: "left-out", work: [`4,200 × ${d} ÷ ${num(P)} = ${num((t * 60) / m)} s, or ${num(t / m)} minutes`] },
        ],
        typed: { unit: "minutes", hint: "First the joules that the water needs. Then ask how many seconds it takes to deliver them." },
        solution: [`The water needs ${num(m)} × ${d} × 4,200 = ${num(m * WATER * d)} J.`, `${num(P)} J come each second, so it takes ${num(m * WATER * d)} ÷ ${num(P)} = ${num(t * 60)} seconds.`, `${num(t * 60)} ÷ 60 = ${num(t)} minutes.`],
        sense: "A real one takes a little longer, because the pot and the air get warm as well.",
        proof: () => { let warm = 0, s = 0; const dt = t / 50; while (warm < d - (P * dt) / (m * WATER) / 2) { warm += (P * dt) / (m * WATER); s += dt; } return s / 60; },
      };
    },
    () => {
      const [snack, F] = r.pick([["a candy bar", 1e6], ["a banana", 4e5], ["a peanut", 2.5e4], ["a slice of bread", 3e5], ["a spoonful of oil", 5e5]] as const), m = r.pick([1, 2, 4, 5, 10]), d = F / (m * WATER);
      if (d < 0.5 || d > 78) return null;
      return {
        question: `${capital(snack)} holds about ${num(F)} J. You burn it completely under ${m} kg of water, and all the heat goes into the water. By how many degrees does it get warmer? 1 kg needs 4,200 J for each degree.`,
        right: { value: d, why: `One degree costs ${m} × 4,200 = ${num(m * WATER)} J for this water, and ${num(F)} ÷ ${num(m * WATER)} = ${num(d)}.` },
        wrong: [
          { value: F / WATER, why: `That is right for 1 kg. Here ${m} kg have to be warmed.`, mistake: "left-out", work: [`${num(F)} ÷ 4,200 = ${num(F / WATER)}`] },
          { value: (F * m) / WATER, why: "You multiplied by the mass. More water must get less warm.", mistake: "upside-down", work: [`${num(F)} × ${m} ÷ 4,200 = ${num((F * m) / WATER)}`] },
          { value: m * WATER, why: "That is what one degree costs for all of the water, in joules. Now ask how many degrees you can pay for.", mistake: "stopped-early", work: [`${m} × 4,200 = ${num(m * WATER)}`] },
        ],
        typed: { unit: "°C", hint: "What does one degree cost for all of the water?" },
        solution: [`One degree costs 4,200 J for each kilogram, so ${num(m * WATER)} J for ${m} kg.`, `Ask how often this fits into ${num(F)} J.`, `${num(F)} ÷ ${num(m * WATER)} = ${num(d)} degrees.`],
        sense: "This is how the energy of food is really measured: it is burned, and the warming of some water is read off.",
        proof: () => { let left = F, t = 0; while (left >= m * WATER) { left -= m * WATER; t++; } return t + left / (m * WATER); },
      };
    },
  ]);
  return oneOf(r, [
    () => {
      const [lamp, powers, f, color] = r.pick([["A green laser pointer", [0.001, 0.002, 0.003, 0.005], 5.6e14, "green"], ["A red laser pointer", [0.001, 0.002, 0.003, 0.005], 4.5e14, "red"], ["A small blue lamp", [0.2, 0.5, 1, 2], 6.4e14, "blue"], ["A yellow street lamp", [20, 30, 40, 60], 5.1e14, "yellow"], ["A radio station", [5e3, 1e4, 5e4, 1e5], 1e8, "radio"], ["A cell phone", [0.1, 0.2, 0.5, 1], 9e8, "radio"], ["A microwave oven", [600, 700, 800, 900], 2.45e9, "radio"]] as const), Pk = r.pick(powers), e = H_PLANCK * f, n = Pk / e, power = Math.floor(Math.log10(n) + 1e-9), front = n / 10 ** power;
      return {
        question: `${lamp} sends out ${num(Pk)} J each second, as ${color === "radio" ? "radio waves" : `${color} light`} of frequency ${num(f)} per second. The energy comes in packets of E = h f, with h = 6.6 × 10⁻³⁴. How many packets leave it each second? Count in units of 10${raised(power)}.`,
        right: { value: front, why: `One packet has 6.6 × 10⁻³⁴ × ${num(f)} = ${num(e)} J, and ${num(Pk)} ÷ (${num(e)}) = ${num(n)}.` },
        wrong: [
          { value: round(e, 3) * 10 ** -Math.floor(Math.log10(e)), why: "Those are the digits of the energy of a single packet. Now ask how many of them make up the whole.", mistake: "stopped-early", work: [`6.6 × 10⁻³⁴ × ${num(f)} = ${num(e)} J`] },
          { value: front * 10, why: "A power of ten was lost. When you divide by a small number, the powers have to be subtracted with their signs.", mistake: "lost-unit" },
          { value: 10 / front, why: "The division is turned over. You want to know how often one packet fits into the energy of one second.", mistake: "upside-down", work: [`${num(e)} ÷ ${num(Pk)} = ${num(1 / n)}`] },
        ],
        typed: { unit: `× 10${raised(power)}`, hint: "First the energy of a single packet. How many times does it fit into the energy of one second?" },
        solution: [`One packet: E = h f = 6.6 × 10⁻³⁴ × ${num(f)} = ${num(e)} J.`, `It sends out ${num(Pk)} J each second. Ask how many packets that makes.`, `${num(Pk)} ÷ (${num(e)}) = ${num(n)} packets each second.`, `In units of 10${raised(power)} that is ${num(front)}.`],
        sense: `There are so many that nobody notices single ones. ${color === "radio" ? "The waves seem" : "The light seems"} to flow evenly.`,
        proof: () => solve((x) => x * 10 ** power * H_PLANCK * f - Pk, 0, 20),
      };
    },
    () => {
      const [a, b, m] = r.pick([["An electron", "positron", 9.1e-31], ["A proton", "antiproton", 1.67e-27], ["A muon, a heavy cousin of the electron,", "antimuon", 1.88e-28]] as const), ask = r.pick(["one", "both"] as const), pairs = r.pick([1, 1, 2, 5, 10, 100, 1000]), M = ask === "one" ? m : 2 * m * pairs, E = M * C2, power = Math.floor(Math.log10(E) + 1e-9), front = E / 10 ** power, unit = `10${raised(power)}`;
      // Only electrons and positrons at rest give two equal flashes as a rule. Protons give a spray of lighter particles.
      if (ask === "one" && (pairs !== 1 || m !== 9.1e-31)) return null;
      return {
        question: ask === "one" ? `${a} and its opposite, the ${b}, meet almost at rest. Both are gone, and two equal flashes of light fly apart. Each particle has a mass of ${num(m)} kg, and c² is 9 × 10¹⁶. How much energy has one flash? Count in units of ${unit} J.`
          : `${pairs === 1 ? `${a} and its opposite, the ${b}, meet almost at rest, and both are gone` : `${num(pairs)} pairs of particles meet almost at rest, and all of them are gone. Each pair is ${a.charAt(0).toLowerCase()}${a.slice(1)} and its opposite, the ${b}`}. Each particle has a mass of ${num(m)} kg, and c² is 9 × 10¹⁶. How much energy comes out altogether, as light${m > 1e-30 ? " and lighter particles" : ""}? Count in units of ${unit} J.`,
        right: { value: front, why: ask === "one" ? `Both together have 2 m c², shared by two flashes. So each one has m c² = ${num(m)} × 9 × 10¹⁶ = ${num(E)} J.` : `The mass that goes is ${num(M)} kg, and ${num(M)} × 9 × 10¹⁶ = ${num(E)} J.` },
        wrong: [
          ask === "one" ? { value: 2 * front, why: "That is the energy of both flashes together. They share it evenly.", mistake: "stopped-early", work: [`2 × ${num(m)} × 9 × 10¹⁶ = ${num(2 * E)} J`] } : { value: front / 2, why: "You counted only one particle of each pair. Both are gone afterwards, so both count.", mistake: "left-out", work: [`${num(M / 2)} × 9 × 10¹⁶ = ${num(E / 2)} J`] },
          ask === "one" ? { value: front / 2, why: "You halved the energy of one particle. But there are two particles for the two flashes.", mistake: "left-out", work: [`${num(m)} × 9 × 10¹⁶ ÷ 2 = ${num(E / 2)} J`] } : { value: front / 4, why: "You used ½ m v² with the speed of light, and one particle only. Mass at rest counts as m c², without the ½.", mistake: "left-out", work: [`½ × ${num(M / 2)} × 9 × 10¹⁶ = ${num(E / 4)} J`] },
          { value: front * 10, why: `A power of ten was lost. The mass brings 10${raised(Math.floor(Math.log10(M) + 1e-9))} and c² brings 10¹⁶. Add these small numbers with their signs, and mind the tens in the digits.`, mistake: "lost-unit" },
        ],
        typed: { unit: `× ${unit} J`, hint: "How much mass is gone in the end? Each kilogram of it stands for 9 × 10¹⁶ J." },
        solution: ask === "one" ? ["Before: two particles at rest, each with m c². After: only light, and it has the same sum.", `Two equal flashes share 2 m c², so each one gets m c².`, `${num(m)} × 9 × 10¹⁶ = ${num(E)} J.`] : ["Before: only particles at rest, each with m c². What comes out has the same sum, whether it is light or lighter particles.", `The mass that goes: ${pairs === 1 ? "" : `${num(pairs)} × `}2 × ${num(m)} = ${num(M)} kg.`, `${num(M)} × 9 × 10¹⁶ = ${num(E)} J.`],
        sense: "It is a tiny number, because the particles are tiny. For their size it is the most that can be got out of anything.",
        proof: () => solve((x) => (x * 10 ** power * (ask === "one" ? 2 : 1)) / (ask === "one" ? 2 : 2 * pairs) / C2 / m - 1, 0, 20),
      };
    },
    () => {
      const m = r.pick([1, 2, 5, 10, 20, 100]), E = m * 0.007 * C2, homes = E / 4e10;
      return {
        question: `In the Sun hydrogen turns into helium, and 0.7% of its mass leaves as energy. Suppose we could do this with ${m} kg of hydrogen. How many homes could that supply for a year, if a home uses 4 × 10¹⁰ J a year? Use E = m c² with c = 3 × 10⁸ m/s.`,
        right: { value: homes, why: `0.7% of ${m} kg is ${num(m * 0.007)} kg. That gives ${num(E)} J, and divided by 4 × 10¹⁰ it is ${num(homes)}.` },
        wrong: [
          { value: homes / 0.007, why: "You turned all of the hydrogen into energy. Most of it stays behind as helium.", mistake: "left-out", work: [`${m} × 9 × 10¹⁶ = ${num(m * C2)} J`, `${num(m * C2)} ÷ (4 × 10¹⁰) = ${num(homes / 0.007)}`] },
          { value: homes * 100, why: "0.7% is not 0.7. It is 0.7 of a hundredth, so 0.007.", mistake: "lost-unit", work: [`${m} × 0.7 = ${num(m * 0.7)} kg`, `${num(m * 0.7)} × 9 × 10¹⁶ ÷ (4 × 10¹⁰) = ${num(homes * 100)}`] },
          { value: homes / 3e8, why: "The speed of light was not squared.", mistake: "forgot-square", work: [`${num(m * 0.007)} × 3 × 10⁸ = ${num(m * 0.007 * 3e8)} J`, `${num(m * 0.007 * 3e8)} ÷ (4 × 10¹⁰) = ${num(homes / 3e8)}`] },
        ],
        typed: { unit: "homes", hint: "How many kilograms are really gone afterwards? Only those go into m c²." },
        solution: [`Only 0.7% of the mass goes: ${m} × 0.007 = ${num(m * 0.007)} kg.`, `c² is 9 × 10¹⁶, so by E = m c² this is ${num(m * 0.007)} × 9 × 10¹⁶ = ${num(E)} J.`, `Each home needs 4 × 10¹⁰ J: ${num(E)} ÷ (4 × 10¹⁰) = ${num(homes)} homes.`],
        sense: "To get as much from coal one would have to burn more than ten million times the weight.",
        proof: () => solve((n) => (n * 4e10) / C2 + m * 0.993 - m, 0, 1e8),
      };
    },
  ]);
};

const signed = (n: number): string => (n === 0 ? "0" : n > 0 ? `+${n}` : `−${-n}`);
const PARENTS = [["uranium", 92, 238, "thorium"], ["radium", 88, 226, "radon"], ["radon", 86, 222, "polonium"], ["polonium", 84, 210, "lead"], ["thorium", 90, 232, "radium"], ["plutonium", 94, 239, "uranium"], ["americium", 95, 241, "neptunium"]] as const;
const BETA = [["carbon", 6, 14, "nitrogen"], ["cobalt", 27, 60, "nickel"], ["strontium", 38, 90, "yttrium"], ["iodine", 53, 131, "xenon"], ["cesium", 55, 137, "barium"], ["phosphorus", 15, 32, "sulfur"], ["gold", 79, 198, "mercury"]] as const;
const SPLITS = [["barium", 141, "krypton", 92], ["xenon", 140, "strontium", 94], ["cesium", 140, "rubidium", 93], ["barium", 144, "krypton", 89], ["lanthanum", 147, "bromine", 87], ["tellurium", 135, "zirconium", 98]] as const;
const countCases: Record<Level, ((r: Random) => Case)[]> = {
  1: [],
  2: [],
  3: [
    (r) => {
      const [change, fits, broken, how] = r.pick([
        ["a proton turns into a positron (charge +1) and a flash of light", "The charge fits: +1 before and +1 after", "the count of protons and neutrons, which would go from 1 to 0, and the count of leptons as well", "A positron is no baryon but an antilepton. So the baryons go from 1 to 0, and the leptons from 0 to −1."],
        ["a neutron turns into a proton (+1) and an electron (−1), and into nothing else", "The charge fits: 0 before, +1 − 1 = 0 after", "the count of leptons, which would go from 0 to 1", "The electron counts as one lepton. An antineutrino has to come along, which counts as minus one."],
        ["an electron (−1) meets a proton (+1), and only light is left", "The charge fits: −1 + 1 = 0 before and 0 after", "the count of protons and neutrons, which would go from 1 to 0, and the count of leptons as well", "This is a good thing, for every hydrogen atom consists of such a pair."],
        ["two neutrons turn into nothing but light", "The charge fits: 0 before and 0 after", "the count of protons and neutrons, which would go from 2 to 0", "A neutron and an antineutron may do so, since the antineutron counts as minus one."],
      ] as const);
      return {
        question: `Somebody proposes that ${change}. There would be enough energy for it. Yet it has never been seen. Which count does not come out even?`,
        right: [capital(broken), how],
        wrong: [
          ["The charge", `${fits}. The trouble must be somewhere else.`, "left-out"],
          ["None. If the energy is enough, it has to happen now and then", "Energy is only one of the accounts. All of them have to come out even.", "only-one-law"],
        ],
        solution: [`Go through the accounts one by one. ${fits}.`, "The energy is enough, as the question says.", "Now the baryons, which are protons and neutrons, and the leptons, such as electrons and neutrinos. An antiparticle counts as minus one.", `Here is the trouble: ${broken}.`],
        sense: "If only energy and charge had to fit, the atoms around us would long since have turned into light.",
        because: "People have watched huge amounts of matter for many years, and in all of it these counts never changed.",
      };
    },
  ],
};
/** Rows of decays as they go on in rocks: start, end, and how many helium nuclei and electrons fly out on the way. */
const CHAINS = [["uranium", 92, 238, "lead", 8, 6], ["uranium", 92, 235, "lead", 7, 4], ["thorium", 90, 232, "lead", 6, 4], ["uranium", 92, 238, "radium", 3, 2], ["uranium", 92, 238, "radon", 4, 2], ["radium", 88, 226, "lead", 5, 4], ["thorium", 90, 232, "radon", 3, 2]] as const;
const makeChain = (r: Random): Made => {
  const [from, Z, A, to, he, el] = r.pick(CHAINS), Z2 = Z - 2 * he + el, A2 = A - 4 * he, all = "protons and neutrons together";
  const sense = "This goes on in the rocks under your feet all the time, and it helps to keep the inside of the Earth hot.";
  if (r.chance(0.5)) return {
    question: `A nucleus of ${from} has ${Z} protons and ${A} ${all}. Step by step it turns into ${to}. On the way ${he} helium nuclei fly out, each with 2 protons and 2 neutrons, and ${el} electrons, each with an antineutrino without charge. How many protons does the nucleus of ${to} have?`,
    right: { value: Z2, why: `The helium nuclei take ${2 * he} positive charges away, and the electrons take ${el} negative ones: ${Z} − ${2 * he} + ${el} = ${Z2}.` },
    wrong: [
      { value: Z - 2 * he, why: `The electrons were left out. Each one takes a charge of −1 away, and inside a neutron has become a proton.`, mistake: "left-out", work: [`${Z} − ${2 * he} = ${Z - 2 * he}`] },
      { value: Z - 2 * he - el, why: "You took the electrons off. But to lose something negative makes the rest more positive.", mistake: "upside-down", work: [`${Z} − ${2 * he} − ${el} = ${Z - 2 * he - el}`] },
      { value: A2, why: `That is the number of ${all}. The question asks for the protons alone.`, mistake: "stopped-early", work: [`${A} − 4 × ${he} = ${A2}`] },
    ],
    typed: { unit: "protons", hint: "Follow the charge. How much goes out with the helium nuclei, and how much with the electrons? Mind the signs." },
    solution: [`Follow the charge. Before there are +${Z}.`, `${he} helium nuclei with +2 each take +${2 * he} away. That would leave +${Z - 2 * he}.`, `${el} electrons take −${el} away. For the sum to stay +${Z}, the nucleus must have ${el} more: +${Z2}.`, `So ${to} has ${Z2} protons. Check: ${Z2} + ${2 * he} − ${el} = ${Z}.`],
    sense,
    proof: () => { let inside = Z as number; for (let i = 0; i < he; i++) for (let p = 0; p < 2; p++) inside--; for (let i = 0; i < el; i++) inside++; return inside; },
  };
  return {
    question: `A nucleus of ${from} has ${Z} protons and ${A} ${all}. Step by step it turns into ${to}, with ${Z2} protons and ${A2} together. Only two things fly out on the way: helium nuclei, with 2 protons and 2 neutrons each, and electrons, each with an antineutrino without charge. How many electrons fly out?`,
    right: { value: el, why: `${A} − ${A2} = ${A - A2} have gone, so ${he} helium nuclei. They take ${2 * he} protons, which would leave ${Z - 2 * he}. There are ${Z2}, so ${el} neutrons have become protons.` },
    wrong: [
      { value: Z - Z2, why: `That is by how many the protons went down in all. The helium nuclei took ${2 * he}, and the electrons are there for the difference.`, mistake: "stopped-early", work: [`${Z} − ${Z2} = ${Z - Z2}`] },
      { value: he, why: "That is the number of helium nuclei. Electrons do not count as protons or neutrons, so this count cannot tell about them. Now use the charge.", mistake: "stopped-early", work: [`(${A} − ${A2}) ÷ 4 = ${he}`] },
      { value: 2 * he, why: "That is how many protons the helium nuclei take along. Compare it with how many are really missing.", mistake: "left-out", work: [`2 × ${he} = ${2 * he}`] },
    ],
    typed: { unit: "electrons", hint: `Two counts, one after the other. The ${all} tell you how many helium nuclei there were. Then the charge tells you about the electrons.` },
    solution: [`First count the ${all}. Electrons do not belong there, so only helium lowers this number: ${A} − ${A2} = ${A - A2}, and ${A - A2} ÷ 4 = ${he} helium nuclei.`, `Now the charge. ${he} helium nuclei take ${2 * he} protons: ${Z} − ${2 * he} = ${Z - 2 * he}.`, `But ${to} has ${Z2} protons, ${el} more than that.`, `Each electron that flies out leaves one proton more behind. So there were ${el} electrons.`],
    sense,
    // Try every number of helium nuclei and electrons, and keep the pair for which both counts come out even.
    proof: () => { for (let a = 0; a < 60; a++) for (let e = 0; e < 60; e++) if (A2 + 4 * a === A && Z2 + 2 * a - e === Z) return e; return NaN; },
  };
};
const makeCounts = (r: Random, level: Level): Made | null => {
  if (level === 1) {
    const start = r.pick([-1, 0, 0, 1, 1, 2]), a = r.pick([-1, 1, 1, 2, 0]), b = r.pick([-2, -1, -1, 1, 0]), c = start - a - b, what = r.pick([...([start, a, b, c].every((q) => Math.abs(q) < 2) ? [["A particle", "falls apart into three"]] : []), ["A small cluster of atoms", "breaks into three pieces"], ["A small dust grain", "splits into three grains"]]);
    if (Math.abs(c) > 3 || (a === 0 && b === 0)) return null;
    const other = r.pick([1, -1]);
    return {
      question: `${what[0]} with a charge of ${signed(start)} ${what[1]}. Two of them have the charges ${signed(a)} and ${signed(b)}. What is the charge of the third?`,
      right: { text: signed(c), value: c, why: `Before there was ${signed(start)}, so the three together must make ${signed(start)}: ${signed(a)} and ${signed(b)} make ${signed(a + b)}, and with ${signed(c)} it fits.` },
      wrong: [
        ...(start !== 0 ? [{ text: signed(-a - b), value: -a - b, why: `Then the three together would make 0. But there was ${signed(start)} at the start.`, mistake: "left-out", work: [`${signed(a)} and ${signed(b)} make ${a + b === 0 ? "0 already, so nothing is missing" : `${signed(a + b)}, so ${signed(-a - b)} to cancel it`}`] }] : []),
        { text: signed(-a), value: -a, why: `That balances only the piece with ${signed(a)}. All of them count together.`, mistake: "left-out" },
        { text: signed(c + other), value: c + other, why: `Add them up: ${signed(a)}, ${signed(b)} and ${signed(c + other)} make ${signed(start + other)}, and not ${signed(start)}.`, mistake: "upside-down" },
        { text: "It can be anything, for only energy is fixed", value: "any", why: "Charge has its own law. In no experiment has the sum ever changed.", mistake: "only-one-law" },
      ],
      solution: [`Before: ${signed(start)}. So after it the sum must be ${signed(start)} too.`, `The two known pieces make ${signed(a + b)} together.`, `From ${signed(a + b)} to ${signed(start)} it is ${signed(c)}. That is the third piece.`],
      sense: `Check: ${[a, b, c].map(signed).join(", ")} add up to ${signed(start)}.`,
      proof: () => { for (let q = -9; q <= 9; q++) if (a + b + q === start) return q; return NaN; },
    };
  }
  if (level === 2) return oneOf(r, [
    () => {
      const [from, Z, A, to] = r.pick(PARENTS), ask = r.pick(["all", "protons"] as const), right = ask === "all" ? A - 4 : Z - 2, start = ask === "all" ? A : Z, part = ask === "all" ? 4 : 2;
      return {
        question: `A nucleus of ${from} has ${Z} protons and ${A} protons and neutrons together. It throws out a helium nucleus, with 2 protons and 2 neutrons, and turns into ${to}. ${ask === "all" ? `How many protons and neutrons together does the ${to} nucleus have?` : `How many protons does the ${to} nucleus have?`}`,
        right: { text: `${right}`, value: `${right}`, why: `Nothing is made and nothing vanishes: ${start} before, so ${right} + ${part} after.` },
        wrong: [
          { text: `${start}`, value: `${start}`, why: `The helium nucleus took ${part} of them along.`, mistake: "left-out" },
          { text: `${start - part / 2}`, value: `${start - part / 2}`, why: `You counted only half of what left. The helium nucleus has ${ask === "all" ? "2 protons and 2 neutrons, which makes 4" : "2 protons"}.`, mistake: "left-out", work: [`${start} − ${part / 2} = ${start - part / 2}`] },
          { text: `${start + part}`, value: `${start + part}`, why: "You added. What flies away has to come from somewhere.", mistake: "upside-down", work: [`${start} + ${part} = ${start + part}`] },
          { text: "One cannot say, for only the energy is fixed", value: "any", why: "The number of protons and neutrons has its own law, and it has never been seen to fail.", mistake: "only-one-law" },
        ],
        solution: [`Count before: ${start}.`, `Count what flies away: ${part}.`, `The rest must be in the new nucleus: ${start} − ${part} = ${right}.`],
        sense: "The helium in balloons comes from such nuclei, deep in the rocks of the Earth.",
        proof: () => { let n = 0; while (n + part < start) n++; return `${n}`; },
      };
    },
    () => {
      const [from, Z, A, to] = r.pick(BETA), ask = r.pick(["protons", "all"] as const), right = ask === "protons" ? Z + 1 : A;
      return {
        question: `A nucleus of ${from} has ${Z} protons and ${A - Z} neutrons. It throws out an electron (charge −1) and an antineutrino without charge, and turns into ${to}. How many ${ask === "protons" ? "protons" : "protons and neutrons together"} does the ${to} nucleus have?`,
        right: { text: `${right}`, value: `${right}`, why: ask === "protons" ? `The charge before was +${Z}. After it there is −1 outside, so +${Z + 1} must be inside.` : `Protons and neutrons are only counted together, and that count stays: ${Z} + ${A - Z} = ${A}. The electron does not belong to it.` },
        wrong: ask === "protons" ? [
          { text: `${Z - 1}`, value: `${Z - 1}`, why: "The electron carries away minus one. To lose something negative makes the rest more positive.", mistake: "upside-down", work: [`${Z} − 1 = ${Z - 1}`] },
          { text: `${Z}`, value: `${Z}`, why: `Then the charge would be +${Z} − 1 = +${Z - 1} in all, and before it was +${Z}.`, mistake: "left-out" },
          { text: "One cannot say, for only the energy is fixed", value: "any", why: "The charge is fixed as well, and it decides the matter here.", mistake: "only-one-law" },
        ] : [
          { text: `${A - 1}`, value: `${A - 1}`, why: "The electron is neither a proton nor a neutron. Losing it takes nothing from this count.", mistake: "left-out", work: [`${A} − 1 = ${A - 1}`] },
          { text: `${A + 1}`, value: `${A + 1}`, why: "There is one proton more, but also one neutron fewer.", mistake: "left-out", work: [`${A} + 1 = ${A + 1}`] },
          { text: "One cannot say, for only the energy is fixed", value: "any", why: "The count of protons and neutrons together is fixed as well.", mistake: "only-one-law" },
        ],
        solution: ask === "protons" ? [`Charge before: +${Z}.`, "Charge that flies away: −1 with the electron, 0 with the antineutrino.", `The new nucleus must have +${Z + 1}, for +${Z + 1} − 1 = +${Z}. So it has ${Z + 1} protons. A neutron has become a proton.`] : [`Before there are ${Z} + ${A - Z} = ${A} protons and neutrons.`, "The electron and the antineutrino belong to another family, the leptons.", `So the count stays ${A}. Inside, one neutron has become a proton.`],
        sense: "That is why another element comes out, though nothing of the nucleus was split off.",
        proof: () => { for (let n = 0; n < 400; n++) if (ask === "protons" ? n - 1 === Z : n === Z + 1 + (A - Z - 1)) return `${n}`; return "none"; },
      };
    },
  ]);
  if (r.chance(0.35)) return fromCases({ ...countCases })(r, 3);
  if (r.chance(0.5)) return makeChain(r);
  const [one, A1, two, A2] = r.pick(SPLITS), n = 236 - A1 - A2, kind = r.pick(["neutrons", "piece"] as const), k = r.pick([1, 10, 50, 200, 500]);
  if (kind === "neutrons") return {
    question: `A neutron hits a nucleus of uranium with 235 protons and neutrons. It splits into ${one} with ${A1} of them and ${two} with ${A2}, and some single neutrons fly out. ${k === 1 ? "How many are there?" : `How many single neutrons fly out of ${k} such splits together?`}`,
    right: { value: n * k, why: `Before there are 235 + 1 = 236. The two pieces have ${A1} + ${A2} = ${A1 + A2}, so ${n} ${n === 1 ? "is" : "are"} left over${k === 1 ? "" : `, and ${num(n * k)} in ${k} splits`}.` },
    wrong: [
      { value: (n - 1) * k, why: "You left out the neutron that came in. It has to be counted too.", mistake: "left-out", work: [`235 − ${A1} − ${A2} = ${n - 1}${k === 1 ? "" : `, and ${n - 1} × ${k} = ${num((n - 1) * k)}`}`] },
      { value: (A1 + A2) * k, why: "That is how many sit in the two large pieces. The question asks for those that are left over.", mistake: "stopped-early", work: [`${A1} + ${A2} = ${A1 + A2}${k === 1 ? "" : `, and ${A1 + A2} × ${k} = ${num((A1 + A2) * k)}`}`] },
      ...(k > 1 ? [{ value: n, why: `That is for one split. The question is about ${k}.`, mistake: "stopped-early" }] : []),
    ],
    typed: { unit: "neutrons", hint: "Count everything before, with the neutron that comes in. After it the same number must be there." },
    solution: ["Before: 235 in the uranium and 1 neutron, together 236.", `After: ${A1} + ${A2} = ${A1 + A2} in the two pieces.`, `The rest are single neutrons: 236 − ${A1 + A2} = ${n}${k === 1 ? "." : ` for each split.`}`, ...(k === 1 ? [] : [`For ${k} splits: ${k} × ${n} = ${num(n * k)}.`])],
    sense: "Each of them can split another nucleus. That is how a chain reaction grows.",
    proof: () => { let loose = 0; for (let i = 0; i < k; i++) { let left = 236; for (const piece of [A1, A2]) for (let j = 0; j < piece; j++) left--; loose += left; } return loose; },
  };
  return {
    question: `A neutron hits a nucleus of uranium with 235 protons and neutrons, and it splits. Out come ${one}, with ${A1} of them, ${n} single neutrons, and a piece of ${two}. How many protons and neutrons are in the ${two}?`,
    right: { text: `${A2}`, value: `${A2}`, why: `236 before, less ${A1} and ${n}, leaves ${A2}.` },
    wrong: [
      { text: `${A2 - 1}`, value: `${A2 - 1}`, why: "You left out the neutron that came in at the start. There are 236, not 235.", mistake: "left-out", work: [`235 − ${A1} − ${n} = ${A2 - 1}`] },
      { text: `${236 - A1}`, value: `${236 - A1}`, why: `You left out the ${n} single neutrons that flew away.`, mistake: "left-out", work: [`236 − ${A1} = ${236 - A1}`] },
      { text: "It can be any number, for only the energy is fixed", value: "any", why: "Protons and neutrons are counted by a law of their own. None of them can vanish.", mistake: "only-one-law" },
    ],
    solution: ["Before: 235 + 1 = 236, with the neutron that comes in.", `Known after it: ${A1} in the ${one} and ${n} single ones, together ${A1 + n}.`, `The ${two} has the rest: 236 − ${A1 + n} = ${A2}.`],
    sense: "The masses do not add up quite so evenly. A little of the mass is gone, and that is the energy of the power plant.",
    proof: () => { let left = 236; for (let j = 0; j < A1; j++) left--; for (let j = 0; j < n; j++) left--; return `${left}`; },
  };
};

const spreadCases: Record<Level, ((r: Random) => Case)[]> = {
  1: [
    (r) => {
      const [story, was, now] = r.pick([
        ["A phone plays music in a closed, well insulated room until its battery is empty", "in the battery", "the air and the walls"],
        ["A candle burns down in a closed, well insulated room", "in the wax and the oxygen", "the air and the walls"],
        ["A toy train runs in a closed, well insulated room until its spring has run down", "in the spring", "the rails and the air"],
        ["A cup of hot tea stands in a closed, well insulated room until it is as warm as the room", "in the tea", "the whole room"],
      ] as const);
      return {
        question: `${story}. What is true afterwards?`,
        right: ["It is all still there, but spread out and of little use", `First it was together ${was}. Now it is a little warmth everywhere in ${now}.`],
        wrong: [
          ["There is less energy in the room", "Nothing left the room. It has only moved from one place to many.", "used-up"],
          ["It is all still there, so one could gather it up and use it again", "It is all still there, that is right. But nobody can gather up a warmth that is the same everywhere.", "still-usable"],
          [`The energy is still ${was}, only one cannot get at it`, "It did leave that place. Look for it in the warmth of the room.", "energy-is-stuff"],
        ],
        solution: ["Nothing crosses the walls, so the total is what it was.", `Before, the energy was together ${was}.`, `Now it is heat, spread thinly over ${now}.`, "All of it is there, and hardly any of it can still be used."],
        sense: "That is what we mean by \"using energy\": letting it spread.",
        because: "To run the whole thing backward, a million million million atoms would have to push the same way at the same moment. Nobody has ever seen that.",
      };
    },
    (r) => {
      const [a, b] = r.pick([["1 kg of water at 100 °C and 1 kg at 0 °C", "2 kg of water at 50 °C"], ["a hot stone and a cold stone", "the same two stones, both lukewarm"], ["a room full of hot air beside a room full of cold air", "two rooms full of lukewarm air"]] as const), flip = r.chance(0.5), [x, y] = flip ? ["second", "first"] : ["first", "second"];
      return {
        question: `Compare ${flip ? b : a} with ${flip ? a : b}. There is the same energy in both cases. In which of them could you still drive a small machine?`,
        right: [`Only in the ${x}, where heat can still flow`, "A machine lives from the flow of heat. Where everything is equally warm, nothing flows."],
        wrong: [
          ["In both equally well, since the energy is the same", "How much there is does not decide it. It also has to have somewhere to go.", "still-usable"],
          ["In neither of them", "Heat is not energy that has been used up. As long as there is something colder, a part of it can do work.", "used-up"],
        ],
        solution: ["A machine that runs on heat needs a hot side and a cold side.", `In the ${x} case there are both. Heat flows across, and a part of it can be turned into work.`, `In the ${y} case both sides are equally warm. Nothing flows, and the machine stands still.`],
        sense: "Mix the two, and the chance is gone, though not one joule is missing.",
        because: `The ${x} turns into the ${y} all by itself, if you only wait. The ${y} never turns back into the ${x}.`,
      };
    },
  ],
  2: [
    (r) => {
      const [who, source] = r.pick([["A ship", "scoops up sea water, takes the heat out of it, and throws ice overboard"], ["A car", "takes its energy from the heat of the air and leaves cold air behind"], ["A house", "lights its lamps with the heat of its own walls"]] as const);
      return {
        question: `An inventor plans this: ${who.toLowerCase()} ${source}. No fuel is needed. The law of energy would be kept. Why does it still not work?`,
        right: ["There is nothing colder for the heat to flow to", "Heat does work only on its way to a colder place. Here all is equally warm, so it stays where it is."],
        wrong: [
          ["It would work, and nobody has built it well enough yet", "Many have tried. The energy is there, but no way of building gets it out without a colder place.", "still-usable"],
          ["That heat is energy that has already been used up", "Nothing is ever used up. The heat is there, and a huge amount of it: the air in a single room holds more than ten million joules, and the sea far more.", "used-up"],
        ],
        solution: ["The first question is: is there enough energy? Yes, far more than enough.", "The second question is: can it do work? For this, heat must flow from a warm place to a colder one.", "Everything around has the same temperature, so nothing flows by itself.", "That is a second law beside the law of energy, and it says no."],
        sense: "If there is something colder, it works. Some power stations run on warm sea water from the surface and cold water from the deep.",
        because: "If it could be done, one could drive a refrigerator with it and make hot things hotter and cold things colder for nothing. This has never been seen.",
      };
    },
    (r) => {
      const [what, how] = r.pick([["the lights in an empty room", "Electricity turned into light and then into a little warmth on the walls"], ["the engine of a waiting car", "Gasoline turned into warm air on the street"], ["a hot tap that runs", "Hot water mixed with cold water in the drain"]] as const);
      return {
        question: `A child asks: "If energy is never lost, why should I turn off ${what}?" What is a good answer?`,
        right: ["Because it turns into heat that nobody can use", `${how}. It is all still there, and it is of no use to anyone.`],
        wrong: [
          ["Because otherwise the energy is destroyed and gone for ever", "It is not destroyed. The child is right about that. But it becomes useless.", "used-up"],
          ["There is no need to do it", "In principle the energy is still there. In practice nobody can gather it up again.", "still-usable"],
        ],
        solution: ["The child is right: the total stays the same.", "But there is energy that can do something, as in a battery, in fuel or in water behind a dam.", "And there is energy that has spread out into slightly warmer air. That one can do nothing more.", "What we save is the first kind."],
        sense: "What runs short is not energy. It is energy that has not spread yet.",
        because: "One pays the power company for electricity. Nobody would pay a cent for the same number of joules in lukewarm air.",
      };
    },
    (r) => {
      const [store, how] = r.pick([["in a charged battery", "A battery can turn a motor."], ["in the water of a lake up on a hill", "The water can run down and turn a wheel."], ["in a wound-up spring", "The spring can turn an axle as it unwinds."], ["in a can of gasoline", "Gasoline burns far hotter than anything around it, and so its heat can flow and drive an engine."]] as const), [lukewarm, short] = r.pick([["the lukewarm water of a tub, in a room that is just as warm", "the tub"], ["the still air of a room", "the air"], ["a stone floor, as warm as the air above it", "the floor"]] as const);
      return {
        question: `Take the same number of joules twice: once ${store}, and once as heat in ${lukewarm}. You want a machine to lift a heavy box. Which of the two can drive it?`,
        right: ["Only the first, where the energy is still together", `${how} Around ${short} there is nothing colder, so that heat does not flow anywhere.`],
        wrong: [
          ["Both equally well, because joules are joules", "For the count they are the same. For work it matters how they are gathered.", "still-usable"],
          ["Only the second, because heat is what drives engines", `Heat drives an engine only on its way to something colder. Around ${short} nothing is colder.`, "still-usable"],
        ],
        solution: ["The first question is how much there is: the same in both.", "The second question is how it is spread. In the first it is gathered, and it can still flow somewhere.", "In the second it is a little jiggling in very many atoms, and everything around is equally warm.", "So only the first can lift the box."],
        sense: "This is why we pay for the one and never think of the other.",
        because: "One can use the first to warm the second. Nobody has ever seen it go the other way by itself.",
      };
    },
    (r) => {
      const [good, old] = r.pick([["An electric car", "a car with ordinary brakes"], ["A new electric train", "an old train with brake blocks"], ["An electric bus", "a bus with ordinary brakes"], ["An electric scooter", "a scooter that is braked with the shoe"]] as const);
      return {
        question: `${good} brakes with its motor, which then works as a generator and charges the battery. Beside it ${old} stops from the same speed, and there something gets hot. How do the two compare?`,
        right: ["Neither loses energy, but only the battery's share can be used again", "In both cases the energy of movement goes somewhere. In the battery it stays together. As warmth it drifts off into the air."],
        wrong: [
          ["The second one destroys its energy, and the first one saves it", "The hot parts have it. Nothing was destroyed, it only became heat.", "used-up"],
          ["They are the same, since the warmth can drive the wheels again later", "What got hot soon cools down, and its heat is then spread over everything around. Nobody gathers that up.", "still-usable"],
        ],
        solution: ["Before braking both have the energy of their movement, ½ m v².", "In the first a good part of it goes back into the battery, and a little becomes heat.", "In the second all of it becomes heat where things rub.", "Count everything, and nothing is missing in either. But only the battery can turn the wheels again."],
        sense: "Where one stops often, as in a city, this makes a clear difference.",
        because: "Drive on afterwards. The first gets going again partly with what it saved while braking. The second needs fresh fuel for all of it, however hot its brakes are.",
      };
    },
  ],
  3: [
    (r) => r.pick<Case>([
      {
        question: "The Earth sends out into space about as much energy as it gets from the Sun. If nothing stays here, what do we need the sunlight for?",
        right: ["It comes gathered and leaves spread out", "It arrives as hot light and leaves as faint heat rays. The amount is the same, but life and wind run on the difference."],
        wrong: [
          ["The Earth uses up the energy, and what goes out is something else", "The number of joules is the same, in and out. Nothing is used up on the way.", "used-up"],
          ["The amounts cannot be equal, or nothing could happen here", "They are very nearly equal. If more came than went, the Earth would get hotter and hotter.", "used-up"],
        ],
        solution: ["The total does not change much, since as much goes out as comes in.", "Sunlight comes from a very hot place, and its energy sits in few large packets.", "The heat rays of the Earth carry the same energy in many more small packets, sent out in all directions.", "Between the two, energy spreads. On the way it lifts water, drives the wind and builds plants."],
        sense: "For each packet that comes in, about twenty go out.",
        because: "If the whole sky were as warm as the ground and sent us the same energy, nothing would grow, although not one joule would be missing.",
      },
      {
        question: "A power plant burns gas and makes electricity from it, but more than a third of the heat goes out into a river or into the air. Could better engineers get rid of this loss?",
        right: ["No, for some of the heat must flow into the cold", "The cold river is a part of the machine. Without it the heat would not flow, and nothing would turn."],
        wrong: [
          ["Yes, with enough care all of the heat could become electricity", "Care brings it closer to a limit, but this limit lies well below 100%. It depends on how hot and how cold the two sides are.", "still-usable"],
          ["Yes, because this part is lost only through friction", "Friction takes only a small part. Even without any friction some heat would have to flow into the cold.", "still-usable"],
        ],
        solution: ["The burning gives heat at a high temperature.", "Heat does work only on its way from hot to cold, as water does only on its way down.", "So a part of it has to arrive at the cold side. That is what the river takes.", "Better engineers can make the hot side hotter. They cannot do without the cold side."],
        sense: "The best plants turn about 60% into electricity. Some use the rest to heat houses, and that is a very good idea.",
        because: "Without the cold side the plant would be the ship that sails on the heat of the sea, and that has never worked.",
      },
    ]),
    (r) => {
      const k = r.pick([3, 4, 5]);
      return {
        question: `An electric heater turns 1 joule of electricity into 1 joule of heat. A heat pump takes 1 joule of electricity and brings ${k} joules of heat into the house. Does the heat pump break the law of energy?`,
        right: [`No, for the other ${k - 1} joules come from the air outside`, `${capital(["three", "four", "five"][k - 3])} go in and as many come out. The electricity pays for moving heat from cold to warm, where it would not go by itself.`],
        wrong: [
          ["Yes, because more comes out than goes in", "That is so only if you count the wire alone. Look at everything that crosses the edge of the box: heat comes in from outside too.", "left-out"],
          ["No, because a well built machine can make more out of the same energy", "No machine makes energy, however well it is built. This one fetches it from somewhere else.", "clever-machine"],
        ],
        solution: ["Draw a box around the heat pump and count what crosses the edge.", `Out come ${k} joules of heat, into the house.`, `In goes 1 joule through the wire. So ${k - 1} more must come in somewhere.`, "They come from the air outside, which gets a little colder. Cold air still holds a great deal of heat."],
        sense: "The part that stands outside really blows out air that is colder than the air it takes in.",
        because: "Wrap up the outer part so that no air gets to it, and the heat in the house soon drops to what comes through the wire.",
      };
    },
    (r) => {
      const [film, lift, floor] = r.pick([
        ["a puddle on the floor drawing itself together, jumping up into a glass and standing there still", "the water would rise", "To lift the water"],
        ["a ball that lies on the floor, begins to hop, and bounces higher and higher into somebody's hand", "the ball would rise", "To lift the ball"],
        ["a sled standing at the foot of a hill, which begins to slide uphill by itself until it is at the top", "the sled would rise", "To push the sled"],
      ] as const);
      return {
        question: `A film shows ${film}. Not one joule would be missing. How do you know that the film runs backward?`,
        right: ["Because spread-out energy does not gather itself up", "Billions of billions of atoms would have to push together at the same moment. The count of energy allows it, and still it never happens."],
        wrong: [
          ["Because the energy would not come out even", "It would. The warmth of the ground is more than enough for it.", "left-out"],
          ["One cannot know, because whatever keeps the energy the same can really happen", "Keeping the energy is only the first condition. Things also have to go toward being more spread out.", "still-usable"],
        ],
        solution: [`Count the energy: the ground would cool a little, and ${lift}. That comes out even.`, "So the law of energy has nothing against it.", `But heat is the disordered jiggling of very many atoms. ${floor} all of them would have to push the same way.`, "This is so unlikely that nobody will ever see it. A second law says so."],
        sense: "The law of energy says what must stay the same. It does not say which way things go.",
        because: "Show a film of a swinging pendulum without friction backward, and nobody can tell. As soon as something spreads, everybody can.",
      };
    },
  ],
};

const ideas: Idea[] = [
  {
    id: "one-total", name: "One total, many places", concept: true,
    spot: "Something seems to have lost or gained energy, and you are asked where it is, how much is missing, or what exactly stays the same.",
    teach: [
      "Think of a family with one shared purse. Money goes from the purse into a jar, from the jar into a coat, and back again. If you look only at the jar, it gets fuller and emptier all the time. If you count purse, jar and coat together, the sum stays, as long as nobody brings money home or takes some out of the house.",
      "Energy is such a sum. One number for the height, one for the movement, one for a stretched spring, one for heat, and so on. A child sits at the top of a playground slide with 600 J of height and arrives below with 350 J of movement. Then 250 J must be somewhere, and you know it before you have looked. Ask the child. The seat of the pants is warm.",
      "Two things follow. If the count comes out short, you have forgotten a place, or something went out through the wall. And you never need to know how it all happened. Before and after are enough.",
    ],
    see: {
      demo: { module: "incline", params: { angle: 35, mass: 5, staticFriction: 0.5, kineticFriction: 0.3 }, sliders: ["kineticFriction"] },
      guess: "This 5 kg block starts from rest with 141 J of height, counted from the foot of the ramp, and slides 5 m down. The ramp rubs. How many joules of movement will it have at the bottom? Guess, run it, and work them out from the last speed: ½ × 5 × speed × speed. Then set the sliding friction to 0.1 and do it again.",
      saw: "It arrives at 5.67 m/s, and that is 80 J. Where are the other 61 J? The friction reads 12.1 N, and over 5 m that is about 60 J, now heat. With 0.1 it arrives at 6.94 m/s, about 120 J, and 4.0 N over 5 m make 20 J of heat. The split changes. The sum is 141 J both times, but for the rounding.",
    },
    plan: [
      "Draw a line around the thing you look at.",
      "List the energy before: every place that has some.",
      "List the energy after in the same way. Do not forget heat.",
      "Add what crossed the line. Then both sums must be equal, and the missing number is the answer.",
    ],
    say: {
      ask: "A friend says: \"My ball stopped bouncing, so its energy is gone.\" What do you answer?",
      points: ["Energy is never gone, it only changes its place", "At every bounce a part became heat and sound", "Ball, floor and air are a tiny bit warmer now", "Added up, it is as much as at the start"],
      model: "It is not gone, you only cannot see it any more. Each time the ball hit the floor, a part of its energy turned into heat and a bit of sound. In the end all of it had gone that way. The ball, the floor and the air are a tiny bit warmer than before. If you could measure that and add it up, you would find just as much as the ball had when you let it go.",
    },
    step: "A number that never changes",
    make: makeTotal,
  },
  {
    id: "no-free-work", name: "Nothing for nothing", concept: true,
    spot: "A machine is said to run for ever, to give more than it gets, or to beat all the others.",
    teach: [
      "Walk around a hill on a path that ends where it began. Up here, down there. However cleverly the path winds, at the end you are exactly as high as at the start. No path in the world lets you walk downhill all the way around. A wheel with weights is such a path: after one turn every weight is back at its old height.",
      "So a machine that comes back to its start has gained nothing from its own weights, springs or magnets. If it lights a lamp in the meantime, something must have come in from outside. If nothing came in, the lamp lives from the first push, and that runs down.",
      "This little sentence, nothing for nothing, is strong enough to find laws with. Suppose one machine could lift better than a perfect one. Then use the good one forward and the perfect one backward, and you would have free work in every round. So no machine beats a perfect one, and all perfect ones do equally well, whatever they are made of.",
    ],
    see: {
      demo: { module: "pendulum", params: { length: 1, mass: 2, angle: 60 }, sliders: ["length", "mass", "angle"] },
      guess: "This pendulum starts at 60° and does not rub at all. How far will it climb on the other side? Guess, run it, and watch the angle. Then hunt for a trick: change the length, the weight or the start. Can you find a setting that brings it up higher than it began?",
      saw: "It climbs to 60° on the other side and never beyond, for every length and every weight. Without rubbing it always comes back to its old height, and that is the best there is. If one setting gave a single degree more, you could take out this extra in every swing and drive a mill with it for ever.",
    },
    plan: [
      "Draw a box around the whole machine and forget what is inside.",
      "Ask what comes in during one round: fuel, current, light, wind, a push.",
      "Ask what goes out: work, light, and always a little heat.",
      "If more goes out than comes in, it will stop. You need not find the faulty part.",
    ],
    say: {
      ask: "I saw a video of a wheel with magnets that turns for ever and lights a bulb. How can you be so sure that it is a trick?",
      points: ["After each turn everything is back in its place", "So the magnets and weights have given nothing", "The bulb takes energy out all the time", "With nothing coming in it has to stop, or there is a hidden battery"],
      model: "Because after each turn every magnet and every weight is back where it was, so none of them can have given anything. But the bulb takes energy out all the time. If nothing comes in, the wheel must slow down and stop. If it does not, something is feeding it, a hidden battery perhaps. I do not even have to find it to know that.",
    },
    step: "Can a machine give something for nothing?",
    make: fromCases(freeCases),
  },
  {
    id: "weight-times-height", name: "Weight times height",
    spot: "Something is lifted or sinks, and you are asked how high, how heavy, or how many joules.",
    teach: [
      "Carry shopping up the stairs. Two bags to the first floor is twice the trouble of one bag. One bag to the second floor is also twice the trouble. So what counts is both together, multiplied: how heavy, times how high. The energy of height is just this number.",
      "Heavy means the pull of the Earth, in newtons. Each kilogram is pulled with 9.8 N. So lift 1 kg by 1 m, and it takes 9.8 J. Lift 5 kg by 3 m, and it takes 5 × 9.8 × 3 = 147 J. That is all of m g h.",
      "In a perfect machine what one side gives up the other side gets. Let 60 kg sink by 1 m, and you can raise 20 kg by 3 m, or 10 kg by 6 m. Never more, whatever the machine looks like. Here you may even leave the 9.8 out, because it stands on both sides.",
    ],
    see: {
      demo: { module: "pendulum", params: { length: 1, mass: 2, angle: 60 }, sliders: ["mass", "length"] },
      guess: "Do not run it yet. This weight of 2 kg is held 60° to the side, and there it is half as high above its lowest point as the string is long: 0.5 m. Its height energy reads 9.81 J. What will it read for 4 kg? And what for 4 kg on a string of 2 m? Guess both, then set them.",
      saw: "4 kg make 19.62 J, twice as much. With the longer string the weight is 1 m up instead of 0.5 m, and it is 39.24 J: 4 × 9.81 × 1. Twice as heavy and twice as high is four times the energy, because the two are multiplied.",
    },
    plan: [
      "Find the weight. Kilograms need the factor 9.8, newtons do not.",
      "Find how far it really goes up or down: the difference of the two heights.",
      "Multiply. That is the energy of height in joules.",
      "With several things: what sinks gives, what rises takes. In a perfect machine the two are equal.",
      "Is only a part of the energy used? Take that part before you go on.",
    ],
    say: {
      ask: "Four crates sink one meter and lift one crate. Why does it go up exactly four meters, and not a little more with a better machine?",
      points: ["Weight times height is the same on both sides", "Four times 1 m is as much as one times 4 m", "With more, one could run a perfect machine backward and gain something", "Nobody has ever got something for nothing"],
      model: "What the four give up is four weights times one meter. What the one gets is one weight times its height. In the best machine these are equal, so it goes four meters. If some machine did more, I could let the crate sink back to four meters, take out work on the way, and use a perfect machine to raise the four again. That would be work for nothing, and nobody has ever seen that.",
    },
    step: "Weight times height",
    make: makeHeight,
  },
  {
    id: "tiny-move", name: "Imagine a tiny motion",
    spot: "Something is held in balance: a lever, a seesaw, a slope, a screw, a rope over wheels. You are asked for a force or a place.",
    teach: [
      "Take a ruler, lay it across a pencil and press on both ends. Move the pencil toward one end. Now the long side makes a big sweep while the short side hardly moves. Your finger on the long side feels how easy it has become. Easy and far go together, and so do hard and near.",
      "Here is the rule behind it. If things are in balance, a tiny motion costs nothing and gives nothing. So let everything move a little in your mind, and write down for each force: force times how far it goes. What goes along with the force counts as plus, what goes against it as minus. The sum must be zero.",
      "Take a wheelbarrow. Its load weighs 600 N and sits 0.5 m behind the wheel. You lift at the handles, 1.5 m behind the wheel. Raise the handles by 3 cm in your mind, and the load rises by 1 cm, for it is three times nearer to the wheel. Your lift × 3 = 600 × 1, so 200 N is enough. For a screw, a slope or a set of wheels you do exactly the same.",
    ],
    see: {
      demo: { module: "incline", params: { angle: 30, mass: 10, staticFriction: 0.01, kineticFriction: 0, gravity: 10, appliedForce: 0 }, sliders: ["appliedForce"] },
      guess: "This slope is 10 m long and rises 5 m, and it hardly rubs. The block on it weighs 100 N, and you push it up along the slope. Which push just holds it, so that a touch would send it either way? Imagine a small motion first, then set your push and run it. Try 1 N more and 1 N less as well.",
      saw: "With 50 N it stays where it is, and the friction reads 0.0 N, so your push alone holds it. With 51 N it creeps up, and with 49 N it creeps down. Along the whole slope your push goes 10 m while the block rises only 5 m: 50 × 10 = 100 × 5.",
    },
    plan: [
      "Imagine that it moves a tiny bit, the way it can move.",
      "For each force ask how far its place goes. On a lever that is in step with the distance from the turning point.",
      "Multiply each force by that distance.",
      "What gives and what takes must be equal. Solve for the one you do not know.",
      "Check: whoever moves farther needs less force.",
    ],
    say: {
      ask: "How can a child lift a car with a jack? Is that not something for nothing?",
      points: ["The child's hand moves a long way, the car only a little", "Force times distance is the same on both sides", "A small force over a long way equals a large force over a short way", "Nothing is gained, only exchanged"],
      model: "It is not for nothing. For each turn of the handle the hand goes around by a meter or more, and the car rises by only a few millimeters. Force times distance has to be the same on both sides. So a small force over a long way does as much as a huge force over a short way. The child pays with many, many turns.",
    },
    step: "Work one through: a plank on a log",
    make: makeTilt,
  },
  {
    id: "height-into-speed", name: "Height turns into speed",
    spot: "Something falls, swings, slides, is thrown up or shot by a spring, and you are asked for a speed, a height or a braking distance.",
    teach: [
      "Two children start at the top of two smooth slides, one steep and one long and winding, both 5 m high. Who arrives faster at the bottom? Neither. The steep one gets there sooner, but both have given up the same 5 m, and so both arrive at 10 m/s.",
      "How does one get to the 10? For each kilogram 5 m of height are worth 10 × 5 = 50 J, with g = 10. In movement a kilogram is worth ½ v². So ½ v² = 50, v² = 100, v = 10. More kilograms bring more to give and more to move, and so the mass drops out.",
      "The square is where one trips. To arrive twice as fast takes four times the height, 20 m. And at half the height only half of the energy is in the movement, but the speed is not half. It is √½ = 0.71 of the full one.",
    ],
    see: {
      demo: { module: "pendulum", params: { length: 1, mass: 1, angle: 60 }, sliders: ["mass", "angle"] },
      guess: "Let this 1 kg weight go from 60° and note its greatest speed. Then make it 10 kg. Will it be faster at the bottom? And will its energy of movement there be larger?",
      saw: "Both pass the bottom at 3.13 m/s. But the light one has 4.9 J of movement there and the heavy one 49 J. Ten times the mass has ten times the energy to give and ten times as much to get moving.",
    },
    plan: [
      "Choose two moments: one where you know everything, and the one that is asked.",
      "For each of them write down what there is: m g h, ½ m v², ½ k x².",
      "Take off what became heat, if the question says so. Then set the two equal.",
      "If m stands on every side, strike it out.",
      "Solve for v² first, and take the root last.",
    ],
    say: {
      ask: "Why do a heavy and a light child reach the bottom of a smooth slide equally fast?",
      points: ["The heavy one has more energy of height to give", "But more mass also needs more energy to reach the same speed", "The mass is in both formulas and cancels", "So only the height decides"],
      model: "The heavy child does have more energy of height to give away. But it also takes more energy to bring a heavy child to the same speed. Twice the mass gives twice as much and needs twice as much. So the mass cancels, and only the height of the slide decides how fast they arrive.",
    },
    step: "Work one through: a swing",
    make: makeSpeed,
  },
  {
    id: "one-price-each", name: "Every form has its price",
    spot: "Energy is in heat, food, light or mass, and you are asked how much it is, or what it would be worth in another form.",
    teach: [
      "At a school fair everything is paid with tokens. A ride costs 5 of them, a lemonade 2, a dance 3. Each stand has its own price list, and the tokens are the same everywhere. With energy the token is the joule. Each form has its own rule that says how many joules it is worth.",
      "For height it is 9.8 J for each kilogram and meter. For warm water it is 4,200 J for each kilogram and degree. For light it is h f for each packet. For mass it is c², and that is 90,000,000,000,000,000 J for each kilogram. To change one form into another, go to joules first, and from there on.",
      "The rates are very different, and that is the surprise. Warming a cup of water by one degree costs as much as lifting that cup 430 m. And a single gram of matter stands for as much electricity as more than two thousand homes use in a year. We never notice, because ordinary matter has no way to pay it out.",
    ],
    plan: [
      "Write the rule for the form you have, with its units.",
      "Turn everything into kilograms, meters, seconds and degrees.",
      "Work out the joules.",
      "If another form is asked, use its rule backward: how many of its units do these joules buy?",
      "Handle the digits and the powers of ten one after the other.",
    ],
    say: {
      ask: "How do we know that heat is energy, and not only something that happens along with it?",
      points: ["Joule let weights sink and stir water, and the water got warmer", "The same work always gave the same warming", "About 4,200 J for each kilogram and degree, however it is done", "A fixed rate of exchange means that it is the same thing in another form"],
      model: "Joule let weights sink and turn a paddle in water, and measured how much the water warmed up. For the same work it was always the same warming, about 4,200 joules for each kilogram and degree. He also did it with electricity and by rubbing iron, and he found nearly the same number. If the rate is always the same, however you do it, then heat really is energy in another form.",
    },
    step: "Light, nuclei and mass itself",
    make: makePrice,
  },
  {
    id: "counts-that-stay", name: "Counts that never change", concept: true,
    spot: "Particles or nuclei turn into others, and you are asked for the missing one, for its charge, or whether the change can happen at all.",
    teach: [
      "Children trade marbles in the schoolyard. The marbles go from hand to hand, but whoever counts all of them before and after finds the same number. If one is missing, it is in somebody's pocket. Nature keeps several counts like this, one beside the other.",
      "The simplest one is charge. Count +1 for each proton and −1 for each electron, and the sum stays. A neutron, 0, turns into a proton, +1, and an electron, −1. That is fine: +1 − 1 = 0. Whatever else comes out must have no charge.",
      "Protons and neutrons are counted together, as baryons. Electrons and neutrinos are counted together, as leptons. An antiparticle counts as minus one. In the example the electron would make the leptons go from 0 to 1, so an antineutrino has to come along. A change happens only if every single count comes out even, and the energy as well.",
    ],
    plan: [
      "Make a table: one row for each count, before on the left, after on the right.",
      "Fill in the charge first. Mind the signs.",
      "Then the protons and neutrons together, and the electrons and neutrinos together. Antiparticles count as minus one.",
      "The missing piece is whatever makes every row come out even.",
    ],
    say: {
      ask: "Why can an electron and a positron vanish into light, but an electron and a proton cannot?",
      points: ["In both cases the charge comes out even", "The positron counts as minus one lepton, so the leptons come out even too", "The proton counts as one baryon, and light has none", "All counts have to be right, not only the charge"],
      model: "In both cases the charge is fine, plus one and minus one make zero. An electron counts as one lepton and a positron as minus one, so together they make none, and light has none either. That works. But a proton counts as one baryon, and in light there are no baryons. That count would go from one to zero, and it has never been seen to change. It is lucky for us, since every atom has both in it.",
    },
    step: "Laws of plain counting",
    before: { lesson: "what-physics-is-about", what: "what protons, neutrons, electrons and antiparticles are" },
    make: makeCounts,
  },
  {
    id: "spread-out", name: "All there, but spread out", concept: true,
    spot: "The energy is still there, and the question is whether anyone can use it, why we should save it, or why something never runs backward.",
    teach: [
      "Tip a box of a thousand marbles onto the floor of a gym. Not one of them is lost. But try to play with them now. What you had was not only the marbles. You had them together in one place. Energy is like that. Gathered in a battery, in fuel or in water behind a dam, it can do something. Spread out as a little warmth in everything, it cannot.",
      "Heat is a special case. It can still do work, but only while it flows from something hot to something colder, as water does work only on its way down. A lake up on a mountain drives a mill. The sea does not, though it holds far more water.",
      "Left alone, energy spreads and never gathers itself again. That is a second law, beside the law of energy. The first one says that nothing is lost. The second one says that it gets harder and harder to use.",
    ],
    see: {
      demo: { plot: "carnot" },
      guess: "The graph shows how much of the heat an engine can turn into work at best. Leave the cold side at 300 K, which is room temperature. With a hot side of 600 K, how much can it be? And how much if the hot side is only as warm as the room?",
      saw: "At 600 K at most half of it becomes work. At 300 K it is nothing at all. The heat is there, but it has nowhere colder to go. The hotter the source, the more it is worth.",
    },
    plan: [
      "Ask first how much energy there is. If nothing crosses the wall, that has not changed.",
      "Then ask how it is spread: gathered in one place, or a little everywhere?",
      "For heat ask: is there something colder that it can flow to?",
      "Answer both questions separately. \"Still there\" and \"still usable\" are two things.",
    ],
    say: {
      ask: "If energy can never be lost, why does everybody tell us to save it?",
      points: ["The total amount does stay the same", "Fuel and batteries hold energy that is gathered in one place", "Using it spreads it out as weak heat", "Spread-out heat cannot be gathered up and used again"],
      model: "The energy is not lost, that is true. But in fuel or in a battery it is gathered in one place, and there it can do something for us. When we use it, it spreads out and ends up as a little warmth in the air and the walls. It is all still there, but nobody can gather it up again. So what we should save is not energy as such. It is energy that has not spread yet.",
    },
    step: "If it is never lost, why save it?",
    make: fromCases(spreadCases),
  },
];

export const coach: LessonCoach = {
  lesson: "conservation-of-energy", mistakes, ideas,
  questions: {
    // What does the law of conservation of energy say?
    "1ib4q2g": {
      idea: "one-total", level: 1, options: [{ mistake: "energy-is-stuff" }, null, { mistake: "each-kind-stays" }],
      solution: ["Energy is a number. There is a formula for each place where it can be: height, movement, heat and so on.", "Put in what you measure and add up all the parts. Then let something happen, and do it again.", "The parts have changed. The sum has not. That is all the law says."],
      sense: "It does not tell how the change happens, or how quickly. But it can tell you at once that some changes are impossible.",
    },
    // A drawing of a wheel with sliding weights and magnets.
    "1tu4mc1": {
      idea: "no-free-work", level: 1, options: [{ mistake: "clever-machine" }, { mistake: "forgot-rubbing" }, null],
      solution: ["Draw a box around the wheel. Nothing goes in: no fuel, no wire, no wind.", "After each turn all weights and magnets are back in their places. What they gave on the way down they took again on the way up.", "The lamp takes energy out all the time, and rubbing takes a little too.", "So the spin has to pay for everything, and it runs down. The wheel stops."],
      sense: "You need not find the mistake in the drawing. The law works without looking inside.",
    },
    // Four equal crates sink 1 meter and raise one crate of the same weight.
    "1sy5qvk": {
      idea: "weight-times-height", level: 1, options: [{ mistake: "left-out" }, null, { mistake: "clever-machine" }],
      solution: ["Hang the single crate on one end of a rope over a smooth wheel, and one of the four on the other end. They balance.", "A touch, and the one sinks 1 m while the load rises 1 m. Hold the load there.", "Do the same with the second, the third and the fourth. Each one brings another meter.", "So the load ends up 4 m high: four crates times 1 m is as much as one crate times 4 m."],
      sense: "More than 4 m is impossible for any machine. Otherwise one could drive a perfect one backward with it and get work for nothing.",
    },
    // A 3 kg cat climbs a 2 m fence.
    "1j61k07": {
      idea: "weight-times-height", level: 1,
      typed: [
        { value: 6, why: "The 9.8 is missing. The Earth pulls each kilogram with 9.8 N, and joules are newtons times meters.", mistake: "mass-is-weight", work: ["3 × 2 = 6"] },
        { value: 29.4, why: "That is the weight of the cat in newtons. It still has to be lifted by 2 m.", mistake: "stopped-early", work: ["3 × 9.8 = 29.4 N"] },
        { value: 19.6, why: "That is the energy for 1 kg. The cat has 3 kg.", mistake: "left-out", work: ["9.8 × 2 = 19.6"] },
      ],
      solution: ["The weight of the cat is m g = 3 × 9.8 = 29.4 N.", "It is raised by 2 m, and energy of height is weight times height.", "29.4 × 2 = 58.8 J."],
      sense: "One joule lifts a small apple by a meter. The cat is as heavy as about 30 such apples and goes up two meters, so about 60 J fits.",
    },
    // A seesaw is balanced on its middle.
    "1efaw01": {
      idea: "tiny-move", level: 2,
      typed: [
        { value: 100, why: "You balanced the weights alone. The three of you are at different distances from the middle, and that counts as much.", mistake: "force-alone", work: ["300 − 200 = 100 N"] },
        { value: 240, why: "You balanced the left child alone. The child on the right already does a part of it.", mistake: "left-out", work: ["300 × 2 = 600", "600 ÷ 2.5 = 240 N"] },
        { value: 300, why: "300 is what is missing on the right, in newtons times meters. You push 2.5 m from the middle, so divide by that.", mistake: "stopped-early", work: ["600 − 300 = 300"] },
        { value: 360, why: "You added the two sides. But the child on the right works against the one on the left.", mistake: "upside-down", work: ["600 + 300 = 900", "900 ÷ 2.5 = 360 N"] },
      ],
      solution: ["Imagine that the board tips a tiny bit. Each place moves up or down in step with its distance from the middle.", "So weight times distance has to add up to the same on both sides, or the tip would give something for nothing.", "Left: 300 × 2 = 600. Right: 200 × 1.5 = 300, so 300 are missing.", "You push 2.5 m from the middle: 300 ÷ 2.5 = 120 N."],
      sense: "It is little more than the weight of a 12 kg bag. Closer to the middle you would have to push harder.",
    },
    // At which point is the pendulum moving fastest?
    "1ovpyf5": {
      idea: "height-into-speed", level: 1, options: [{ mistake: "high-means-fast" }, null, { mistake: "each-kind-stays" }],
      solution: ["Height and movement together always make the same number.", "At the highest point all of it is in the height, and the weight stands still for an instant.", "At the lowest point it has given up all the height it can. So the most is in the movement, and there it is fastest."],
      sense: "You know it from the swing in the playground: the wind in your face is strongest at the bottom.",
    },
    // A 1 kg ball falls 5 m with no air.
    "34917c": {
      idea: "height-into-speed", level: 1,
      typed: [
        { value: 100, why: "That is v², the speed times itself. The root is still missing.", mistake: "stopped-early", work: ["2 × 10 × 5 = 100"] },
        { value: 7.07, why: "The ½ in ½ m v² was left out. It makes the 2 under the root.", mistake: "left-out", work: ["√(10 × 5) = 7.07 m/s"] },
        { value: 50, why: "50 J is the energy of the ball. To get the speed, set it equal to ½ m v².", mistake: "stopped-early", work: ["1 × 10 × 5 = 50"] },
        { value: 5, why: "The 2 went below the line. Double both sides of g h = ½ v², and it stands on top: v² = 2 g h.", mistake: "upside-down", work: ["√(10 × 5 ÷ 2) = 5 m/s"] },
      ],
      solution: ["At the top all the energy is height, m g h. At the bottom all of it is movement, ½ m v².", "The mass stands on both sides and cancels: g h = ½ v².", "Double both sides: v² = 2 × 10 × 5 = 100.", "The root of 100 is 10, so the ball moves at 10 m/s."],
      sense: "The fall takes 1 second, and gravity adds 10 m/s in each second. That gives the same number in another way.",
    },
    // You throw a ball straight up. When it has climbed to half its greatest height...
    "1eoo3hl": {
      idea: "height-into-speed", level: 2, options: [null, { mistake: "forgot-square" }, { mistake: "mass-matters" }],
      solution: ["At the start all the energy is movement. At the greatest height all of it is height.", "At half the height, half of the energy is in the height. So the other half is still in the movement.", "The energy of movement goes with v². If v² is half of what it was, v is √½ = 0.71 of what it was.", "So the ball still has about 70% of its speed."],
      sense: "The ball loses only 30% of its speed on the first half of the way and the other 70% on the second half. Up there it is slow, so gravity has more time to work on it.",
    },
    // A ball bounces lower and lower until it stops.
    fx0v2g: {
      idea: "one-total", level: 1, options: [{ mistake: "used-up" }, { mistake: "used-up" }, null],
      solution: ["At the start the ball had energy of height.", "On the way down and up again, gravity only trades height for speed and back. It keeps nothing.", "But at each bounce the ball and the floor are squeezed and rub inside, and a click goes out into the air. This takes a part each time.", "In the end all of it is heat, spread over the ball, the floor and the air."],
      sense: "Hit a squash ball hard for a few minutes and feel it. It gets quite warm.",
    },
    // How much energy is in 1 gram of matter at rest?
    "1jxsj6h": {
      idea: "one-price-each", level: 1,
      typed: [
        { value: 90000, why: "You put in 1 for the gram. The formula wants kilograms, and 1 gram is 0.001 kg.", mistake: "lost-unit", work: ["1 × 9 × 10¹⁶ = 9 × 10¹⁶ J", "9 × 10¹⁶ J = 90,000 TJ"] },
        { value: 9e13, why: "That is the energy in joules. The question asks for terajoules, and each of them is 10¹² J.", mistake: "lost-unit", work: ["0.001 × 9 × 10¹⁶ = 9 × 10¹³ J"] },
        { value: 3e-7, why: "The speed of light was not squared.", mistake: "forgot-square", work: ["0.001 × 3 × 10⁸ = 300,000 J", "300,000 J = 3 × 10⁻⁷ TJ"] },
        { value: 9, why: "The digit is right, and one power of ten was lost. 9 × 10¹³ J are 90 × 10¹² J, and so 90 TJ.", mistake: "lost-unit", work: ["9 × 10¹³ J taken as 9 × 10¹² J"] },
      ],
      solution: ["The formula wants kilograms and meters per second. 1 gram is 0.001 kg.", "c² = 3 × 10⁸ × 3 × 10⁸ = 9 × 10¹⁶.", "E = 0.001 × 9 × 10¹⁶ = 9 × 10¹³ J.", "A terajoule is 10¹² J, so this is 90 TJ."],
      sense: "It is what more than 2,000 homes use in a year. A gram of fuel gives only about 45,000 J when it burns, two billion times less.",
    },
    // A neutron falls apart into a proton, an electron and a third particle.
    nphzw6: {
      idea: "counts-that-stay", level: 1, options: [null, { mistake: "left-out" }, { mistake: "only-one-law" }],
      solution: ["Charge before: the neutron has 0.", "Charge after: +1 from the proton and −1 from the electron make 0, and then there is the third one.", "The sum must still be 0, so the third particle has no charge."],
      sense: "That is just why nobody had noticed it for so long. A particle without charge leaves no track.",
    },
    // A battery lamp is left on overnight in a closed room.
    "57xcvy": {
      idea: "spread-out", level: 1, options: [null, { mistake: "used-up" }, { mistake: "energy-is-stuff" }],
      solution: ["The room is closed, so no energy has left it. The total is the same as in the evening.", "The battery gave its chemical energy to the lamp. The lamp made light and heat, and the light warmed the walls.", "So now it is all a little warmth, spread over the walls and the air.", "To light the lamp it would have to be gathered in one place again, and that does not happen by itself."],
      sense: "The room is warmer than before by a tiny part of a degree. That is where to look for it.",
    },
  },
};
