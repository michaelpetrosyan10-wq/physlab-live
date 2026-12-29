/** The coach for "Energy is never lost". See README.md in the folder above. */
import type { Random } from "../random";
import { area, type Case, fromCases, moving, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { an, capital, G_EARTH as g, num, PEOPLE, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "energy-is-stuff", habit: "picture", name: "Pictured energy as a substance",
    thinking: "We say that energy is stored, that it flows, that it leaks out. So it's natural to picture some fine fluid sitting inside things, and if it stops coming out, it must still be stuck in there.",
    why: [
      "Drop a ball. Halfway down, half of its energy is in height and half is in motion. So where in the ball would you find the height fluid? Nothing inside the ball knows how high up it is.",
      "People once thought heat was a fluid like that. Then somebody drilled into a cannon under water with a blunt drill, and the water boiled. The heat kept coming for as long as the horses turned the drill, and a fluid would have run out.",
    ],
    fix: "Treat energy as a number you calculate from heights, speeds, temperatures and so on. Then ask how big it is now, and which forms it's in.",
    always: "Energy is a number you calculate, not a substance you can find.",
  },
  {
    id: "each-kind-stays", habit: "part", name: "Kept each kind of energy fixed",
    thinking: "The law says energy stays the same, so it sounds as if everything in it should stay the same too: the energy of height, the energy of motion, even the speed.",
    why: [
      "Say you have money in two pockets, and you move some coins from the left one to the right one. One pocket has less now and the other has more, but you're exactly as rich as before. The law is about you, not about either pocket.",
      "Toss your keys straight up and watch them. At the top they stop for an instant, so the energy of motion has dropped to nothing, and the energy of height has grown by just as much.",
    ],
    fix: "Write down every kind of energy and add them up. Only the total is fixed.",
    always: "Only the total is fixed. The parts can change.",
  },
  {
    id: "used-up", habit: "everyday", name: "Thought energy gets used up",
    thinking: "The ball has stopped, the battery is dead, the tank is empty. It really looks as if something ate the energy, whether that was the lamp, friction or gravity. We even say that we \"use\" energy.",
    why: [
      "Rub your hands together hard for ten seconds and then stop. The motion is gone, but your palms are warm, and that's where it went.",
      "James Joule measured this by letting weights sink and stir some water. The same work warmed the water by the same amount every time, so nothing went missing. Gravity doesn't eat energy either, because whatever it takes on the way up, it gives back on the way down.",
    ],
    fix: "When energy seems to be gone, look for where it went next: heat, sound, light, or something that got out of the box.",
    always: "Ask where it went, because it's always somewhere.",
  },
  {
    id: "clever-machine", habit: "everyday", name: "Hoped a better design could do it",
    thinking: "People have built so many amazing things, and a better design usually does a better job. So it seems the right design might manage this too, especially when nobody can point to the mistake.",
    why: [
      "Follow the machine once around. Every weight, wheel and magnet is back where it started, so whatever each one gave on the way down, it took back on the way up. That leaves nothing over for a lamp, no matter how many parts there are.",
      "People have been trying for some eight hundred years, with thousands of designs, and not one has ever worked. Nobody made up this law to spoil their fun. It's what all those failures taught us.",
    ],
    fix: "Don't hunt for the mistake in the details. Draw a box around the machine and ask what goes in and what comes out each time around.",
    always: "Draw a box around it. What goes in, and what comes out?",
  },
  {
    id: "forgot-rubbing", habit: "limits", name: "Left out friction",
    thinking: "Lots of physics problems ignore friction, so things in them swing and spin forever. It's easy to start thinking that real things do that too, or to forget the small part that turns into heat.",
    why: [
      "Turn a bicycle upside down and spin the front wheel. It's beautifully made, and it still comes to rest after a few minutes. If you listen closely, you'll hear a soft hum, and that's some of its energy on the way out.",
      "Even a small leak is enough. If a wheel loses one percent of its energy on every turn, then after 500 turns it has less than one percent left.",
    ],
    fix: "Check whether the question says \"without friction\". If it doesn't, set some of the energy aside for heat.",
    always: "Real machines always lose a little to heat.",
  },
  {
    id: "left-out", habit: "part", name: "Counted only one part",
    thinking: "One number in the question stood out, and you worked with that. But there's a quieter one that goes with it: a second weight, the height, a factor in the formula, or something else that changes.",
    why: [
      "Carry one bag of flour up one floor. Then carry four bags up one floor, and then four bags up three floors. Your legs will tell you that both numbers count, how much and how high.",
      "It's the same with money. If you forget to check one pocket, it looks as if some of your money vanished, or came out of nowhere.",
    ],
    fix: "Before you calculate, list everything that changes and every factor in the formula. Then check them off at the end.",
    always: "List every part first, and only then calculate.",
  },
  {
    id: "mass-is-weight", habit: "names", name: "Took kilograms for newtons",
    thinking: "In everyday life mass and weight are the same thing. So it's easy to lose track of which number still needs the 9.8 and which one already has it.",
    why: [
      "A joule is one newton times one meter, and a kilogram isn't a newton, because the Earth pulls on each kilogram with 9.8 of them. A liter of milk pulls your hand down like ten small apples, not like one.",
      "On the Moon, that same 3 kg cat on the same 2 m fence would have stored only 10 J. The kilograms and the meters haven't changed, so g has to be in the formula.",
    ],
    fix: "If you're given kilograms, multiply by 9.8 to get the weight. If you're given newtons, that's already been done.",
    always: "Kilograms need the 9.8. Newtons already have it.",
  },
  {
    id: "force-alone", habit: "part", name: "Looked only at the forces",
    thinking: "Two things are holding each other in balance, so it seems they must be pulling equally hard. On a kitchen balance that's true, but only because its two arms are the same length.",
    why: [
      "Push a door open with one finger at the handle. Now try it with the same finger close to the hinge, and the door hardly moves. Where you push matters as much as how hard.",
      "On a seesaw, a child can lift an adult who sits close to the middle. The child goes down a long way while the adult comes up only a little, and that's the price of using a smaller force.",
    ],
    fix: "Ask how far each one would move if the whole thing tilted a tiny bit. Multiply every force by its distance, and compare those numbers.",
    always: "What balances is force times distance, not force alone.",
  },
  {
    id: "high-means-fast", habit: "names", name: "Took highest for fastest",
    thinking: "The highest point has the most energy of height, and that's where a swing looks wildest. So it seems the speed should be greatest up there too.",
    why: [
      "Watch a kid on a swing. At the highest point the swing hangs still for an instant, and that's the moment you can grab it. At the bottom, you'd better not stand in its way.",
      "The energy is either in the height or in the motion, so whatever one of them has, the other one is missing. That's why the greatest height goes with the smallest speed.",
    ],
    fix: "Ask how much height has been given up so far. That's what the motion has now.",
    always: "Highest is slowest, lowest is fastest.",
  },
  {
    id: "forgot-square", habit: "scaling", name: "Forgot the square",
    thinking: "Twice the speed, twice the energy. Half the height, half the speed. That kind of thinking works for so many things that we do it without noticing.",
    why: [
      "On a dry road, a car going 50 km/h needs about 14 m to brake to a stop. At 100 km/h it needs about 55 m, four times as far. The brakes don't push any harder, so there must have been four times as much energy to take away.",
      "Or work it out for 1 kg. At 2 m/s it has ½ × 2 × 2 = 2 J, and at 4 m/s it has ½ × 4 × 4 = 8 J. Doubling the speed made the energy four times as big.",
    ],
    fix: "Write v² as v × v, so you can see that both of them change with the speed. To get from energy back to speed, take a square root.",
    always: "Twice as fast means four times the energy.",
  },
  {
    id: "mass-matters", habit: "everyday", name: "Thought the mass must matter",
    thinking: "A heavy thing hits harder and has more energy, and that's true. From there it's a short step to thinking it must also be faster, or that you can't answer without knowing how heavy it is.",
    why: [
      "Let a child and an adult go from the same height on two equal swings, side by side. They stay together all the way down.",
      "Something with twice the mass has twice the energy to give, but it also takes twice the energy to get it up to the same speed. The two cancel, whatever the mass is.",
    ],
    fix: "Write m g h = ½ m v² and look at the m. It's on both sides, so it drops out.",
    always: "If the mass is on both sides, cross it out.",
  },
  {
    id: "lost-unit", habit: "units", name: "Lost a unit on the way",
    thinking: "You had the right idea, but a unit slipped past you: grams and kilograms, millimeters and meters, minutes and seconds, or a power of ten. On paper, a number looks the same whatever unit goes with it.",
    why: [
      "The formulas are made for kilograms, meters and seconds. One gram is 0.001 kg, and if you put in 1 instead, a paper clip would hold as much energy as a full bottle of water.",
      "Test it on something you know. Lifting a small apple by one meter takes one joule. Put in the apple's 100 grams as if they were 100 kilograms, and it's as heavy as a grown man with a suitcase.",
    ],
    fix: "Turn everything into kilograms, meters and seconds before you use a formula. If the question wants another unit, convert at the very end.",
    always: "Kilograms, meters and seconds first, then the formula.",
  },
  {
    id: "upside-down", habit: "sums", name: "Combined the numbers the wrong way",
    thinking: "You had the right numbers but combined them the wrong way: times instead of divided by, plus instead of minus, or two numbers switched. It's easy to flip a formula when the numbers don't mean much to you yet.",
    why: [
      "There's a quick test. Make one number much bigger and ask what should happen. If you push on a lever much farther out, you should need less force, so if your formula gives more, it's upside down.",
      "It works for plus and minus too. Whatever one side gains, the other has to give up, so if both gain at once, you've made energy out of nothing.",
    ],
    fix: "Before you trust it, say it in words: if I have more of this, do I get more of that, or less?",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "only-one-law", habit: "part", name: "Used only one of the laws",
    thinking: "This lesson is about energy, so it seems that only the energy has to come out even and everything else is free to change.",
    why: [
      "Rub a balloon on your hair. The balloon becomes negative, and your hair becomes positive by exactly the same amount. You didn't make any charge, you only moved it.",
      "Nature keeps several accounts at once. It's like a trip that takes both money and time: having plenty of one doesn't help if you've run out of the other.",
    ],
    fix: "Go through the accounts one at a time: energy, charge, baryons, leptons. Every one of them has to come out even.",
    always: "Check every account, not just the energy.",
  },
  {
    id: "still-usable", habit: "limits", name: "Still there, so still usable",
    thinking: "If energy is never lost, you should be able to gather it up and use it again. With money or water, that's just how it works.",
    why: [
      "Let a drop of ink fall into a glass of water. After a while the whole glass is light blue, and all the ink is still in there. Now try to get your drop back.",
      "The air in your room is holding more than ten million joules of heat right now, and you can't even boil an egg with it. Heat only does something on its way to a colder place, and everything around you is equally warm.",
    ],
    fix: "Ask two separate questions: how much energy is there, and how spread out is it?",
    always: "Ask how much there is, and also how spread out it is.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you do need it. But it's a number from the middle of the problem, and it feels like the answer because it took some work to get there.",
    why: [
      "The unit gives it away. If v² = 16, then 16 isn't a speed, because its unit is meters squared per second squared, and no speedometer reads that. The speed is the square root, 4 m/s.",
      "On a seesaw, 300 N × 2 m = 600 isn't a push yet. It tells you what your push has to make up for, and the push itself still depends on how far out you are.",
    ],
    fix: "Before you answer, say what your number is, with its unit. Then compare it with the last sentence of the question.",
    always: "Say what your number is, then read the question once more.",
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
      const [place, what, moved, turns] = r.pick([["a sealed space station", "Somebody pedals an exercise bike, a lamp is on and a pot of soup cools down", "The soup has less than before, and the air has more.", "food into motion, light into heat"], ["a closed, well insulated barn", "A cat chases a ball, a candle burns and a block of ice melts", "The candle has less than before, and the air and the ice have more.", "food into motion, candle wax into light and heat"], ["a sealed submarine", "The motor hums, people eat and a clock ticks", "The battery and the food have less than before, and the air has more.", "the battery's energy into motion, motion into heat"], ["a sealed box", "A toy car's spring unwinds, and the car hits the wall and stops", "The spring has less than before, and the wall, the car and the air have more.", "the spring's energy into motion, motion into heat"]] as const);
      return {
        question: `Imagine ${place} whose walls don't let any heat or light through. ${what}. What does the law say about the energy inside?`,
        right: ["Added up, it's the same number as before", "Every kind changes, but whatever one gives up, the others take on, so the total stays the same."],
        wrong: [
          ["Each kind of energy stays the same", "Just look at the energy of motion, which comes and goes. Only the total is fixed.", "each-kind-stays"],
          ["There's less of it, because some was used up", "What was used has only changed form. Most of it is now heat in the air and the walls.", "used-up"],
          ["The energy stays in the things that had it at the start", `It isn't a substance that sits inside things. ${moved}`, "energy-is-stuff"],
        ],
        solution: ["Nothing crosses the walls, so no energy is added and none is taken away.", `Inside, one kind keeps turning into another: ${turns}.`, "Add up all the kinds before and after, and the two totals are equal."],
        sense: "We didn't need to know any details of what goes on inside. That's what makes the law so powerful.",
        because: "If the total could change by itself, you could wait until it had grown, take out the extra and run a machine on it forever.",
      };
    },
    (r) => {
      const [story, warm, better] = r.pick([["You let go of a swing, and after a few minutes it comes to rest", "the air, the ropes and the bearings", "In thinner air and with better bearings, it would swing longer."], ["You stir your tea, and after a while it stops swirling", "the tea itself", "Honey stops much sooner than tea, because there's more friction in it."], ["A sled slides down a hill and comes to a stop on the flat field below", "the snow, the runners and the air", "On ice it goes farther, because it loses less on every meter."], ["You drop a ball, and it bounces lower and lower until it lies still", "the ball, the floor and the air", "Squash players warm up the ball by hitting it."]] as const);
      return {
        question: `${story}. Where is the energy now?`,
        right: [`It's a little heat in ${warm}`, "Friction turns orderly motion into the jiggling of atoms. It's too little heat to feel, but it can be measured."],
        wrong: [
          ["It's gone, because it got used up bit by bit along the way", "No experiment has ever found energy missing. It has only taken a form you can't see.", "used-up"],
          ["Gravity took it back and is keeping it now", "Gravity trades height for speed and back again without any loss. It doesn't keep anything.", "used-up"],
        ],
        solution: ["At the start there was energy of height or energy of motion.", "At the end nothing is high up and nothing is moving, so the energy must be somewhere else.", `There was friction the whole time, and friction warms things up. So the energy is now heat in ${warm}.`],
        sense: better,
        because: "Do it a thousand times in a well insulated box, and a thermometer inside will climb by just the right amount.",
      };
    },
  ],
  2: [
    (r) => {
      const [box, more, comes, goes] = r.pick([["a house in winter", "The heating is running, but the house is still getting colder", "the fuel or electricity for the heating", "heat, through the walls, the windows and the roof"], ["a pot of water on a low flame", "The flame is burning, but the water has stopped getting hotter", "the heat of the flame", "heat from the pot, and with the steam"], ["your body", "You eat every day, but you don't get any heavier or warmer", "your food", "heat, and as the work you do"]] as const);
      return {
        question: `Look at ${box}. ${more}. Does the law of energy fail here?`,
        right: ["No, but you also have to count what goes out", "The total only stays the same in a sealed box. If the box is open, it changes by what comes in minus what goes out."],
        wrong: [
          ["Yes, some of the energy is destroyed", "It goes out as heat, and if you looked outside you could find and measure all of it.", "used-up"],
          ["No, because the energy inside always stays the same", "That's only true if nothing comes in and nothing goes out. Here both are happening all the time.", "each-kind-stays"],
        ],
        solution: ["Draw a line around it and ask what crosses the line.", `Energy comes in with ${comes}.`, `Energy goes out as ${goes}.`, "The energy inside changes by the difference between the two, so the law holds as long as you count what crosses the line."],
        sense: "It's like a bathtub with the tap on and the drain open. The water can rise, fall or stay level.",
        because: "Draw a much bigger box around everything, including the air outside, and the total in that box doesn't change at all.",
      };
    },
  ],
  3: [
    (r) => {
      const [thing, hope, truth] = r.pick([
        ["the refrigerator running with its door open", "to cool down the kitchen", "The back of the refrigerator gives off all the heat it took from the kitchen, plus the heat from its motor."],
        ["a big electric fan running", "to cool down an empty room for later", "The fan stirs the air, friction brings the air to rest again, and all the electricity ends up as heat."],
      ] as const);
      return {
        question: `On a hot day somebody leaves ${thing}, ${hope}. The windows and doors are shut. What happens to the temperature in the room?`,
        right: ["It goes up, because electricity comes in and nothing goes out", truth],
        wrong: [
          ["It goes down, because the machine is made for cooling", "Look at the whole room. The machine only moves heat around inside it, and adds some of its own.", "left-out"],
          ["It stays the same, because the energy in a closed room can't change", "The room isn't closed to electricity. Whatever comes in through the wire stays inside as heat.", "left-out"],
        ],
        solution: ["Draw a box around the whole room.", "Energy keeps coming in through the wire.", "At first, hardly any goes out through the walls and windows.", "So the energy inside grows, and it all ends up as heat. The room gets warmer."],
        sense: "To cool a room, a machine has to put the heat outside. That's why part of an air conditioner sits on the outside wall.",
        because: "Touch the machine and you'll feel that its motor is warm. A room with one more warm thing in it, and nothing going out, can't get colder.",
      };
    },
  ],
};
const makeTotal = (r: Random, level: Level): Made | null => {
  if (level === 1 && r.chance(0.55)) return oneOf(r, [
    () => {
      const [thing, sizes] = r.pick([["A roller coaster car", [40000, 60000, 90000]], ["A child on a swing", [120, 150, 240]], ["A skateboarder in a half-pipe", [600, 900, 1200]], ["A pendulum", [5, 8, 12, 20]]] as const), E = r.pick(sizes), h = round(E * r.pick([0.2, 0.3, 0.4, 0.6, 0.75]), 4);
      return {
        question: `${thing} starts from rest at its highest point with ${num(E)} J, all of it energy of height. A moment later ${num(h)} J of that is still in the height. How much is energy of motion now, if there's no friction?`,
        right: { value: E - h, why: `Together they still have to make ${num(E)} J, so ${num(E)} − ${num(h)} = ${num(E - h)} J is energy of motion.` },
        wrong: [
          { value: E, why: `Then there would be ${num(E + h)} J altogether, more than at the start. What's still in the height can't be in the motion too.`, mistake: "each-kind-stays", work: [`The energy stays ${num(E)} J.`] },
          { value: h, why: "The two don't have to be equal. It's their sum that has to be right.", mistake: "left-out", work: [`The same as in the height: ${num(h)} J`] },
          { value: E + h, why: "You added. The motion only gets what the height has given up.", mistake: "upside-down", work: [`${num(E)} + ${num(h)} = ${num(E + h)} J`] },
        ],
        typed: { unit: "J", hint: "What do the height and the motion add up to at every moment?" },
        solution: [`At the start the total is ${num(E)} J, and nothing gets lost.`, `So height and motion together make ${num(E)} J at every moment.`, `The height has ${num(h)} J, so the motion has ${num(E)} − ${num(h)} = ${num(E - h)} J.`],
        sense: "At the lowest point the height has given up everything, and it's all energy of motion.",
        proof: () => { let height = E, movement = 0; const bit = (E - h) / 1000; while (height > h + bit / 2) { height -= bit; movement += bit; } return movement; },
      };
    },
    () => {
      const F = r.pick([8, 9, 10, 11, 12, 14]), W = r.pick([0.5, 1, 1.5, 2]), S = r.pick([0.5, 1, 1.5, 2]), heat = F - W - S, who = r.pick(PEOPLE);
      if (W > 0.17 * F) return null; // Muscles cannot turn more than about a quarter of what they burn into work.
      return {
        question: `${who} eats food with ${F} million joules in one day. Of that, ${num(W)} million goes into work done outside the body, and ${num(S)} million is stored as fat. How many million joules leave the body as heat?`,
        right: { value: heat, why: `Everything that comes in has to go somewhere: ${F} = ${num(W)} + ${num(S)} + heat, so the heat is ${num(heat)}.` },
        wrong: [
          { value: F - W, why: `The ${num(S)} million in the fat hasn't left the body.`, mistake: "left-out", work: [`${F} − ${num(W)} = ${num(F - W)}`] },
          { value: F, why: "Not all of it becomes heat. Some did work, and some is stored.", mistake: "left-out", work: [`All ${F} million`] },
          { value: W + S, why: "That's the part that didn't become heat. The question asks for the rest.", mistake: "stopped-early", work: [`${num(W)} + ${num(S)} = ${num(W + S)}`] },
        ],
        typed: { unit: "million J", hint: "Set it up like an account: what comes in on one side, and everything it turns into on the other." },
        solution: [`${F} million J comes in.`, `It splits three ways: ${num(W)} for work, ${num(S)} for fat, and the rest for heat.`, `Heat = ${F} − ${num(W)} − ${num(S)} = ${num(heat)}, in million J.`],
        sense: "Most of our food ends up as heat, which is why a crowded room gets warm.",
        proof: () => solve((x) => x + S + W - F, 0, 20),
      };
    },
  ]);
  if (level === 2 && r.chance(0.7)) {
    const [thing, m] = r.pick([["A child on a sled, 40 kg together,", 40], ["A skier with boots and skis, 80 kg together,", 80], ["A 70 kg snowboarder", 70], ["A 20 kg crate", 20], ["A cyclist, 90 kg together with the bike, doesn't pedal. The cyclist", 90]] as const), h = r.pick([3, 5, 8, 10, 12]), v = r.pick([4, 5, 6, 7, 8, 9, 10, 12]), top = m * 10 * h, move = (m * v * v) / 2, heat = top - move;
    if (heat < 0.1 * top || heat > 0.85 * top) return null;
    return {
      question: `${thing} starts from rest and comes down a slope that is ${h} m high, reaching ${v} m/s at the bottom. How much energy has turned into heat? ${G10}`,
      right: { value: heat, why: `The height gave ${m} × 10 × ${h} = ${num(top)} J, but the energy of motion is only ½ × ${m} × ${v}² = ${num(move)} J.` },
      wrong: [
        { value: top, why: "That's all the energy the height gave. Some of it is now energy of motion.", mistake: "left-out", work: [`${m} × 10 × ${h} = ${num(top)} J`] },
        { value: move, why: "That's the energy of motion at the bottom. The heat is the part that's missing.", mistake: "stopped-early", work: [`½ × ${m} × ${v}² = ${num(move)} J`] },
        { value: top - (m * v) / 2, why: "The speed wasn't squared.", mistake: "forgot-square", work: [`½ × ${m} × ${v} = ${num((m * v) / 2)}`, `${num(top)} − ${num((m * v) / 2)} = ${num(top - (m * v) / 2)} J`] },
        { value: top + move, why: "You added. But the energy that's still in the motion hasn't become heat.", mistake: "upside-down", work: [`${num(top)} + ${num(move)} = ${num(top + move)} J`] },
      ],
      typed: { unit: "J", hint: "How much did the height give? How much of that is now energy of motion?" },
      solution: [`At the top it's all energy of height: ${m} × 10 × ${h} = ${num(top)} J.`, `At the bottom, the energy of motion is ½ × ${m} × ${v} × ${v} = ${num(move)} J.`, `The rest isn't lost. It turned into heat: ${num(top)} − ${num(move)} = ${num(heat)} J.`],
      sense: `Without any friction, the speed would have been ${num(Math.sqrt(20 * h))} m/s.`,
      // The rubbing force that leads to just this speed, times the length of the slope, for a slope twice as long as it is high.
      proof: () => { const long = 2 * h, rub = solve((f) => moving({}, () => [5 - f / m, 0], (b) => b.x >= long, 0.0005).vx - v, 0, m * 5 * 0.95); return rub * long; },
    };
  }
  if (level === 3 && r.chance(0.85)) return oneOf(r, [
    () => {
      const [ball, m, shares] = r.pick([["basketball", 0.6, [0.5, 0.6]], ["tennis ball", 0.06, [0.5]], ["rubber ball", 0.1, [0.64, 0.75, 0.8]], ["volleyball", 0.27, [0.5, 0.6]], ["table tennis ball", 0.0027, [0.75, 0.8]]] as const), share = r.pick(shares), H = r.pick([0.8, 1, 1.25, 1.5, 2]), h = H * share, E = m * 10 * H, need = E / share, push = need - E;
      return {
        question: `You drop a ${num(m * 1000)} g ${ball} from a height of ${num(H)} m, and it bounces back up to ${num(h)} m. Every bounce turns the same fraction of its energy into heat. Now you throw it down from ${num(H)} m, so that it comes back up to exactly ${num(H)} m. How many joules does your hand have to give it? ${G10}`,
        right: { value: push, why: `Only ${num(share * 100)}% of the energy survives a bounce. So the ball needs ${num(E)} ÷ ${share} = ${num(need)} J before it, and the height supplies ${num(E)} J of that.` },
        wrong: [
          { value: E - E * share, why: "That's how much the first bounce turned into heat. But the bounce also takes a fraction of whatever your hand adds.", mistake: "left-out", work: [`${num(m)} × 10 × ${num(H)} − ${num(m)} × 10 × ${num(h)} = ${num(E - E * share)} J`] },
          { value: need, why: `That's everything it needs just before the bounce. The height already gives ${num(E)} J of it.`, mistake: "stopped-early", work: [`${num(E)} ÷ ${share} = ${num(need)} J`] },
          { value: need + E, why: "You added the energy of height. It helps you, so your hand has to give that much less.", mistake: "upside-down", work: [`${num(need)} + ${num(E)} = ${num(need + E)} J`] },
        ],
        typed: { unit: "J", hint: "What fraction of its energy does the ball keep in a bounce? How much does it need beforehand, so that enough is left?" },
        solution: [`From ${num(H)} m it has ${num(m)} × 10 × ${num(H)} = ${num(E)} J. It came back to ${num(h)} m, and ${num(h)} ÷ ${num(H)} = ${share}, so ${num(share * 100)}% survives a bounce and the rest becomes heat.`, `To get back up to ${num(H)} m, it needs ${num(E)} J after the bounce.`, `That's ${num(share * 100)}% of what it has before the bounce, so before it, the ball needs ${num(E)} ÷ ${share} = ${num(need)} J.`, `The height gives ${num(E)} J of that, and your hand gives the rest: ${num(need)} − ${num(E)} = ${num(push)} J.`],
        sense: `It's more than the ${num(E - E * share)} J that went missing the first time, because a harder bounce makes more heat.`,
        // Throw it down, let it bounce, and see how high it comes.
        proof: () => solve((p) => { const down = moving({ y: H, vy: -Math.sqrt((2 * p) / m) }, () => [0, -10], (b) => b.y <= 0, 0.0005).vy; return moving({ vy: -down * Math.sqrt(share) }, () => [0, -10], (b) => b.vy <= 0, 0.0005).y - H; }, 0, 10 * E),
      };
    },
    () => {
      const air = r.pick([200, 240, 250, 300]), n = r.pick([20, 25, 30]), lamps = r.pick([200, 300, 400]), out = r.pick([1000, 1200, 1500, 2000]), t = r.pick([5, 10, 15, 20]), gain = n * 100 + lamps - out, up = (gain * t * 60) / (air * 1000);
      if (up < 1 || up > 9) return null;
      return {
        question: `${n} people sit in a closed classroom, and each one gives off 100 J of heat per second. The lamps add ${lamps} J per second, and ${num(out)} J per second goes out through the walls and windows. The air in the room has a mass of ${air} kg, and warming 1 kg of air by one degree takes 1,000 J. If all the heat that stays goes into the air, by how many degrees does it warm up in ${t} minutes?`,
        right: { value: up, why: `Every second ${num(gain)} J stays in the room. In ${t} minutes that makes ${num(gain * t * 60)} J, shared among ${air} kg of air.` },
        wrong: [
          { value: ((n * 100 + lamps) * t * 60) / (air * 1000), why: `You left out the ${num(out)} J that goes out every second. The box isn't closed.`, mistake: "left-out", work: [`${num(n * 100 + lamps)} × ${num(t * 60)} ÷ ${num(air * 1000)} = ${num(((n * 100 + lamps) * t * 60) / (air * 1000))}`] },
          { value: up / 60, why: `You multiplied by ${t}. But the joules are per second, and ${t} minutes is ${num(t * 60)} seconds.`, mistake: "lost-unit", work: [`${num(gain)} × ${t} ÷ ${num(air * 1000)} = ${num(up / 60)}`] },
          { value: ((n * 100 + lamps + out) * t * 60) / (air * 1000), why: "You added what goes out through the walls. It has to be subtracted.", mistake: "upside-down", work: [`${num(n * 100)} + ${lamps} + ${num(out)} = ${num(n * 100 + lamps + out)} J per second`, `${num(n * 100 + lamps + out)} × ${num(t * 60)} ÷ ${num(air * 1000)} = ${num(((n * 100 + lamps + out) * t * 60) / (air * 1000))}`] },
        ],
        typed: { unit: "°C", hint: "Start with one second: what comes in, what goes out, and what stays? Then do all the seconds, and only then the degrees." },
        solution: [`Every second ${n} × 100 + ${lamps} = ${num(n * 100 + lamps)} J comes in and ${num(out)} J goes out, so ${num(gain)} J stays.`, `${t} minutes is ${num(t * 60)} seconds: ${num(gain)} × ${num(t * 60)} = ${full(gain * t * 60)} J.`, `Warming all the air by one degree takes ${air} × 1,000 = ${num(air * 1000)} J.`, `${full(gain * t * 60)} ÷ ${num(air * 1000)} = ${num(up)} degrees.`],
        sense: "In a real room the walls and tables take up a lot of the heat, so it goes more slowly. But everybody knows how warm a full classroom gets.",
        proof: () => { let warm = 0; for (let i = 0; i < t * 60; i++) { for (let p = 0; p < n; p++) warm += 100 / (air * 1000); warm += lamps / (air * 1000); warm -= out / (air * 1000); } return warm; },
      };
    },
    () => {
      const Q = r.pick([0.32, 0.55, 0.78, 1.17, 1.31, 1.71, 2.28, 3.54]), e = round(Q * r.pick([0.2, 0.3, 0.4, 0.6, 0.7]), 2), left = Q - e;
      return {
        question: `Whenever a certain kind of nucleus falls apart, ${num(Q)} MeV of energy is released. (An MeV is a small unit of energy that suits nuclei.) This time an electron comes out with ${num(e)} MeV, the nucleus left behind hardly moves, and the detectors see nothing else. What's the best conclusion?`,
        right: { text: `Something unseen carried off ${num(left)} MeV`, value: left, why: `${num(Q)} − ${num(e)} = ${num(left)} MeV has to be somewhere. That's how the neutrino was found on paper, 26 years before anyone caught one.` },
        wrong: [
          { text: "The missing energy was used up when the nucleus broke", value: 0, why: "Energy is never used up. If the count comes up short, we've missed a hiding place.", mistake: "used-up" },
          { text: `Something unseen carried off ${num(e)} MeV, as much as the electron`, value: e, why: "The two don't have to share evenly. Only their sum is fixed.", mistake: "left-out" },
          { text: `Something unseen carried off ${num(Q + e)} MeV`, value: Q + e, why: "Then more energy would have come out than was released.", mistake: "upside-down", work: [`${num(Q)} + ${num(e)} = ${num(Q + e)} MeV`] },
        ],
        solution: [`Before: ${num(Q)} MeV is released.`, `After: the electron has ${num(e)} MeV, and the heavy nucleus has next to nothing.`, "The count comes up short. Whenever physicists trusted the law in a case like this, the missing part turned up.", `So something unseen must have ${num(Q)} − ${num(e)} = ${num(left)} MeV.`],
        sense: "The electron gets a different amount each time, and the unseen particle always has exactly the rest.",
        proof: () => solve((x) => x + e - Q, 0, 10),
      };
    },
    () => {
      const k = r.pick([200, 300, 400, 500, 800]), x = r.pick([0.05, 0.06, 0.08, 0.1, 0.12]), m = r.pick([0.02, 0.05, 0.1, 0.2]), spring = (k * x * x) / 2, h = round((spring / (m * 10)) * r.pick([0.7, 0.75, 0.8, 0.85]), 2), up = m * 10 * h, heat = spring - up;
      if (h < 0.5 || h > 6 || heat < 0.12 * spring) return null;
      return {
        question: `A toy gun has a spring with k = ${k} N/m. You push it in by ${num(x * 100)} cm, and it shoots a ${num(m * 1000)} g ball straight up. The ball gets ${num(h)} m above where it sat on the squeezed spring. How many joules turned into heat? A spring holds ½ k x². ${G10}`,
        right: { value: heat, why: `The spring held ½ × ${k} × ${x}² = ${num(spring)} J, and the height only got ${num(m)} × 10 × ${num(h)} = ${num(up)} J.` },
        wrong: [
          { value: spring, why: "That's everything the spring held. Most of it is now energy of height.", mistake: "left-out", work: [`½ × ${k} × ${x}² = ${num(spring)} J`] },
          { value: up, why: "That's the energy of height. The heat is the part that's missing.", mistake: "stopped-early", work: [`${num(m)} × 10 × ${num(h)} = ${num(up)} J`] },
          { value: 2 * spring - up, why: "You left out the ½ in the spring's energy. Its force grows from zero, so on average it's only half of the full force.", mistake: "left-out", work: [`${k} × ${x}² = ${num(2 * spring)} J`, `${num(2 * spring)} − ${num(up)} = ${num(2 * spring - up)} J`] },
          { value: (k * x) / 2 - up, why: "The distance wasn't squared.", mistake: "forgot-square", work: [`½ × ${k} × ${x} = ${num((k * x) / 2)}`, `${num((k * x) / 2)} − ${num(up)} = ${num((k * x) / 2 - up)} J`] },
        ],
        typed: { unit: "J", hint: "Compare what the spring held with what's in the height at the top. Turn centimeters and grams into meters and kilograms first." },
        solution: [`In the spring: ½ × ${k} × ${x} × ${x} = ${num(spring)} J.`, `At the top the ball stops for an instant, so it's all energy of height: ${num(m)} kg × 10 × ${num(h)} m = ${num(up)} J.`, `The difference became heat, in the spring and in the air: ${num(spring)} − ${num(up)} = ${num(heat)} J.`],
        sense: `Without any loss, the ball would get ${num(spring / (m * 10))} m high.`,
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
        "A water wheel runs a pump, and the pump lifts the water back up to the wheel",
        "A motor turns a generator, and the electricity from the generator runs the motor",
        "A strong magnet at the top of a ramp pulls an iron ball up. At the top the ball drops through a hole and rolls back to the start",
        "A wheel carries hinged hammers that fall outward on one side, so that side always seems to be heavier",
        "A belt of sponges soaks up water on one side and gets squeezed dry on the other, so one side is always heavier",
        "Hollow balls rise through a tall tank of water, turn a wheel, and drop back in at the bottom",
      ]);
      return {
        question: `${design}. The inventor says it will run forever and light a lamp as well. What do you say?`,
        right: ["It will stop, because nothing goes in", "Each time around, everything ends up back in place, so it hasn't given anything. The lamp runs on the first push, and that runs down."],
        wrong: [
          ["If it's built carefully enough, it could work", "Good building makes the losses smaller. It can't make something come out when nothing goes in.", "clever-machine"],
          ["It will run forever, but only without the lamp", "There's still friction in the bearings and the air. It slows down more gently, but it stops too.", "forgot-rubbing"],
        ],
        solution: ["Draw a box around the whole thing. Nothing goes in: no fuel, no wire, no sunlight.", "Light comes out, and so does a little heat from friction.", "Each time around, all the parts end up where they were, so they have nothing to give.", "That means the light and heat can only come from the motion, which gets weaker until it stops."],
        sense: "You didn't have to find the mistake in the drawing. That's the beauty of the law.",
        because: "If it did run, you could connect a hundred lamps to a hundred of these machines and never pay for light again. In eight hundred years of trying, nobody has built even one.",
      };
    },
    (r) => {
      const [story, h] = r.pick([["You let a steel ball go on a track that dips down and rises again", "1 m"], ["A skateboarder rolls from rest into a half-pipe, without pushing", "3 m"], ["A roller coaster car without a motor rolls from rest into a valley and up the next hill", "30 m"], ["A sled slides from rest into an icy hollow and up the far side", "5 m"]] as const);
      return {
        question: `${story}. The start is ${h} above the lowest point. Somebody says: "With the right shape, the ride will go higher than ${h} on the other side." What do you say?`,
        right: [`No shape can do that. The ride ends a bit below ${h}`, "All it has is the energy of the starting height, and a little of that goes to friction along the way."],
        wrong: [
          ["It could, but you'd have to find a very clever shape", "The shape decides how fast it goes at each point. It can't add energy, and more height takes more energy.", "clever-machine"],
          [`It ends at exactly ${h}, because energy is never lost`, "It's true that none is lost. But the track and the air always turn a little of it into heat.", "forgot-rubbing"],
        ],
        solution: [`At the start nothing is moving, so the only energy is the energy of ${h} of height.`, "Nobody pushes and there's no motor, so nothing gets added on the way.", "Friction and the air turn some of it into heat.", `What's left isn't enough for the full ${h}.`],
        sense: "If a roller coaster has no motor along the way, its first hill is always the highest.",
        because: "If it got higher, you could let it do some work on the way back down to its old height, and you'd have that work for free every time around.",
      };
    },
  ],
  2: [
    (r) => {
      const n = r.pick([2, 3, 4, 5, 10]), more = r.pick([0.1, 0.2, 0.5]), thing = r.pick(["crates", "sacks of sand", "barrels", "blocks of stone"]);
      return {
        question: `In a perfect machine ${n} equal ${thing} sink 1 m and raise one by ${n} m. An inventor says that in his new machine, the same ${n} sinking 1 m will raise one by ${num(n + more)} m. What would follow if he were right?`,
        right: ["You could use it to get work for nothing", `Use his machine to go up ${num(n + more)} m, let the load do some work on the last ${num(more)} m, and then run the perfect machine backward.`],
        wrong: [
          ["Nothing special", "Machines do keep getting better, but they only get closer and closer to the perfect one. Beating it would be something else entirely.", "clever-machine"],
          ["The perfect machine must have had some friction", "A perfect machine has none at all. That's what the word means here, so there's nothing left to improve.", "clever-machine"],
        ],
        solution: [`His machine lifts the load by ${num(n + more)} m.`, `Let the load sink by ${num(more)} m and do something useful on the way.`, `Then run the perfect machine backward: the load sinks ${n} m and lifts the ${n} ${thing} back up.`, "Everything is back where it was, and you got some work for free. Nobody has ever seen that happen, so he must be wrong."],
        sense: `So ${n} m is the most any machine can do, whatever it's made of.`,
        because: "The argument never asks how his machine works. It applies to any design at all, so no design can beat the perfect one.",
      };
    },
    (r) => {
      const [a, b] = r.pick([["made of levers", "made of gear wheels"], ["with a single long lever", "with twenty ropes and wheels"], ["filled with oil and pistons", "made of ropes and wheels"], ["built around 1600 out of wood", "built today out of steel"]] as const), n = r.pick([3, 4, 6]);
      return {
        question: `Take two perfect machines without any friction, one ${a} and one ${b}. In both of them ${n} equal weights sink 1 m and raise one more weight just like them. Which one raises it higher?`,
        right: [`Neither one. Both raise it by ${n} m`, "If one did better, it could run the other one backward, and there would be work left over every time."],
        wrong: [
          ["The cleverer one, because it makes better use of the force", "A clever machine can turn a small force over a long distance into a big one over a short distance. It can't add anything.", "clever-machine"],
          ["The simpler one, because it has fewer parts", "It's true that a simple machine usually loses less. But here we said that nothing at all is lost.", "clever-machine"],
        ],
        solution: ["Suppose one of them raised the weight higher.", "Then you could use that one forward and the other one backward.", "All the weights would be back in place, with some height left over for free, again and again.", `Nobody has ever seen that, so both of them do the same: ${n} m.`],
        sense: "That's why we can pick the simplest machine to find the rule, and it will hold for all the others.",
        because: `Weight times height comes out the same for both: ${n} weights times 1 m, and one weight times ${n} m.`,
      };
    },
    (r) => {
      const [what, source, how] = r.pick([["A wind turbine", "the wind", "The air behind it moves more slowly."], ["A watch that never needs a battery and is worn every day", "your moving arm", "Put it in a drawer, and it stops after two days."], ["A power station at a dam", "the Sun, by way of the rain", "Without rain, the lake would run dry."], ["A power station that uses the tides", "the spinning of the Earth", "The Earth spins a tiny bit more slowly each century, as very old records of eclipses show."], ["A small solar lamp in the garden", "sunlight", "Cover it for a few days, and it stays dark."]] as const);
      return {
        question: `${what} runs year after year, and nobody ever puts in any fuel. Is it a perpetual motion machine?`,
        right: [`No, its energy comes from ${source}`, `${how} So something does go in, even though nobody pays for it.`],
        wrong: [
          ["Yes, because nobody puts anything in", "Nobody does, but something does. Look for it at the edge of the box.", "left-out"],
          ["Yes, it shows that a good design can get around the law", "No design ever has. Here too, whatever comes out went in first.", "clever-machine"],
        ],
        solution: ["Draw a box around it and look at everything that crosses the edge.", `Something does come in: energy from ${source}.`, "What comes out is never more than that, so the law holds."],
        sense: "Free of charge isn't the same as coming from nothing.",
        because: `Measure what comes in from ${source} and what goes out. The second number is never bigger than the first.`,
      };
    },
  ],
  3: [
    (r) => {
      const [what, idle] = r.pick([["The Earth has been orbiting the Sun for more than four billion years", "The Earth in its orbit"], ["Jupiter has been orbiting the Sun for more than four billion years", "Jupiter in its orbit"], ["A space probe has been coasting for forty years with its engine off", "The probe"]] as const);
      return {
        question: `${what}, and nothing drives it. Is this the perpetual motion that the law forbids?`,
        right: ["No, because it isn't giving us any work", `${idle} keeps its energy because hardly anything takes it away, which is exactly what the law says should happen.`],
        wrong: [
          ["Yes, so the law must be wrong", "Moving doesn't use anything up. The law says energy stays the same, and here it does. It would only fail if work kept coming out.", "used-up"],
          ["No, because something keeps pushing it forward all the time", "Gravity can bend its path, but nothing keeps pushing it along. Without friction, motion doesn't need a push.", "used-up"],
        ],
        solution: ["What the law forbids is energy coming out while nothing goes in.", "Here nothing comes out, because out there is almost no gas to rub against.", "So the energy stays what it is, and the motion keeps going.", "If you tried to take work from it, it would lose exactly that much energy and its path would change."],
        sense: "In empty space, moving forever is allowed. Working forever isn't.",
        because: "Compare it with a spinning wheel. The wheel only stops because of friction, and if you took the friction away, it would keep going in just the same way.",
      };
    },
    (r) => {
      const [idea, back, forth] = r.pick([
        ["puts a small wind turbine on the roof of an electric car, so that it charges the battery while driving", "The turbine holds the car back, so the motor has to work harder.", "the turbine"],
        ["puts a little wind turbine on an electric drone, so that the wind charges the battery in flight", "The turbine holds the drone back, so the motors have to work harder.", "the turbine"],
        ["makes the wheels of an electric bicycle turn a second generator that feeds its own motor", "The generator is hard to turn, and the motor has to turn it.", "the generator"],
        ["hangs a small water wheel under an electric boat, so that it charges the battery during the trip", "The wheel slows the boat down, so the motor has to work harder.", "the wheel"],
      ] as const);
      return {
        question: `Somebody ${idea}. The idea is that the battery will last much longer, or even forever. What really happens?`,
        right: ["It runs down sooner than it would without this", `Less comes back than goes in. ${back}`],
        wrong: [
          ["It lasts longer, because energy that would be wasted gets used", `There isn't any leftover energy to collect. ${capital(forth)} is one more load, and what it gives came out of the same battery.`, "clever-machine"],
          ["It lasts forever", "In a perfect world the energy could go around and around, but then it couldn't do anything else. In the real one, some becomes heat each time.", "forgot-rubbing"],
        ],
        solution: ["Draw a box around the whole thing, with the battery inside. Nothing comes in from outside.", `Whatever ${forth} gives was taken from the battery first.`, "On the way there and back, some of it becomes heat.", "So the battery always loses more than it gets back, and it would last longer without the new part."],
        sense: "It's like trying to get rich by moving money from one of your pockets to the other and paying a fee each time.",
        because: "If more came back than went in, you could take the battery out after the start and everything would keep running. That's a wheel that turns forever.",
      };
    },
    (r) => {
      const E = r.pick([500, 1000, 2000]), a = r.pick([75, 80, 90]), b = r.pick([70, 80, 85, 95]), moved = (E * a) / 100, back = (moved * b) / 100;
      return {
        question: `A motor turns a generator, and the generator feeds the motor. The motor turns ${a}% of the electricity into motion, and the generator turns ${b}% of the motion back into electricity. A battery gives ${num(E)} J to start them and is then taken away. How much electricity is there after one round?`,
        right: [`${num(back)} J, and less after every round`, `The motor turns the electricity into ${num(moved)} J of motion, and the generator turns that into ${num(back)} J of electricity.`],
        wrong: [
          [`${num(E)} J, so it keeps running forever`, `That would take a motor and a generator that lose nothing. Here ${num(E - back)} J has become heat in the wires and bearings.`, "forgot-rubbing"],
          [`${num(moved)} J, and less after every round`, "That's only what's left after the motor. The generator loses some too.", "left-out"],
          [`More than ${num(E)} J, because two machines give more than one`, "Two machines mean two losses, not two gains. Nothing comes in from outside.", "clever-machine"],
        ],
        solution: [`The motor: ${a}% of ${num(E)} J is ${num(moved)} J of motion.`, `The generator: ${b}% of ${num(moved)} J is ${num(back)} J of electricity.`, `The other ${num(E - back)} J is now heat. No energy is lost, but this part doesn't go around again.`, `The next round starts with ${num(back)} J and ends with even less. Soon it all stops.`],
        sense: "The best motors and generators reach well over 95%. But two numbers below 100% never multiply to 100%.",
        because: "If the pair kept all of it, you could take out a little on every round, and that little bit would have come from nowhere.",
      };
    },
  ],
};

const LIFTS = [["A cat", "jumps onto a wall", [3, 4, 5], [1.2, 1.5, 2]], ["A hiker with a backpack", "climbs a hill", [70, 80, 90], [200, 300, 500, 800]], ["A bucket of water", "is pulled up from a well", [8, 10, 12], [6, 10, 15, 25]], ["A steel beam", "is lifted by a crane", [400, 600, 1500], [12, 20, 30, 40]], ["A suitcase", "is put on a rack", [12, 15, 20], [1.8, 2]], ["A child", "climbs a slide", [20, 25, 30], [2, 3, 4]], ["A bird", "flies up into a tree", [0.05, 0.1, 0.5], [8, 12, 20]]] as const;
const makeHeight = (r: Random, level: Level): Made | null => {
  if (level === 1) return oneOf(r, [
    () => {
      const [who, does, ms, hs] = r.pick(LIFTS), m = r.pick(ms), h = r.pick(hs), E = m * g * h;
      return {
        question: `${who} (${num(m)} kg) ${does}, ${num(h)} m up. With g = 9.8, how much energy of height does this take?`,
        right: { value: E, why: `The weight is ${num(m)} × 9.8 = ${num(m * g)} N, and ${num(m * g)} × ${num(h)} = ${num(E)} J.` },
        wrong: [
          { value: m * h, why: "The 9.8 is missing. Kilograms aren't newtons: the Earth pulls each one down with 9.8 N.", mistake: "mass-is-weight", work: [`${num(m)} × ${num(h)} = ${num(m * h)}`] },
          { value: m * g, why: `That's the weight in newtons. It still has to go up ${num(h)} m.`, mistake: "stopped-early", work: [`${num(m)} × 9.8 = ${num(m * g)}`] },
          { value: g * h, why: `That's the energy for 1 kg. Here we have ${num(m)} kg.`, mistake: "left-out", work: [`9.8 × ${num(h)} = ${num(g * h)}`] },
        ],
        typed: { unit: "J", hint: "Mass times g gives you the weight. Then multiply by the height." },
        solution: [`The Earth pulls each kilogram with 9.8 N, so the weight is ${num(m)} × 9.8 = ${num(m * g)} N.`, `That weight goes up ${num(h)} m: ${num(m * g)} × ${num(h)} = ${num(E)} J.`],
        sense: `Lifting a small apple 1 m takes about 1 J, so this is like ${num(E, 2)} ${E > 1.5 ? "apples" : "of an apple"}.`,
        proof: () => area(() => m * g, 0, h, 500),
      };
    },
    () => {
      const n = r.pick([2, 3, 4, 5, 6, 8]), d = r.pick([0.5, 1, 1.5, 2, 3]), what = r.pick(["crates", "sacks of flour", "buckets of water", "stones", "bricks"]), H = n * d;
      return {
        question: `In a perfect machine ${n} equal ${what} sink ${num(d)} m and raise one more just like them. How high does it go?`,
        right: { value: H, why: `Weight times height is the same on both sides: ${n} × ${num(d)} = 1 × ${num(H)}.` },
        wrong: [
          { value: d, why: `That would be right for one against one. Here ${n} are sinking, and every one of them helps.`, mistake: "left-out", work: ["One side goes up as far as the other goes down."] },
          { value: d / n, why: "You divided. One weighs less than all of them together, so it goes higher than they sink.", mistake: "upside-down", work: [`${num(d)} ÷ ${n} = ${num(d / n)} m`] },
          { value: n, why: `${n} is how many are sinking. They sink ${num(d)} m, and that counts too.`, mistake: "left-out" },
        ],
        typed: { unit: "m", hint: "Let them sink one at a time, each on the other end of a rope that runs over a wheel." },
        solution: [`Hang the load on one end of a rope over a smooth wheel, and one of the ${n} on the other end. It sinks ${num(d)} m, so the load rises ${num(d)} m.`, `Clamp the load, hook on the next one, and do it again. After ${n} times it's ${n} × ${num(d)} = ${num(H)} m up.`],
        sense: "No perfect machine can do better, because it could run this one backward, and you'd get work for nothing.",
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
        right: { value: up, why: `Weight times height has to match: ${M} × ${num(H)} = ${m} × height, so the height is ${num(up)} m. The g is on both sides and cancels.` },
        wrong: [
          { value: H, why: "That would be right for equal weights. The load is lighter, so it goes higher.", mistake: "left-out", work: ["Down on one side, up on the other, equally far"] },
          { value: (m * H) / M, why: "You switched the two weights. The lighter one has to go farther.", mistake: "upside-down", work: [`${m} × ${num(H)} ÷ ${M} = ${num((m * H) / M)} m`] },
          { value: M * H, why: `That's what the sinking weight gives, in kilograms times meters. Now ask how high that takes ${m} kg.`, mistake: "stopped-early", work: [`${M} × ${num(H)} = ${num(M * H)}`] },
          { value: (M * H * g) / m, why: "You multiplied one side by 9.8 but not the other. It belongs on both sides, so it cancels.", mistake: "mass-is-weight", work: [`${M} × 9.8 × ${num(H)} ÷ ${m} = ${num((M * H * g) / m)}`] },
        ],
        typed: { unit: "m", hint: "Whatever one side gives up, the other side gets, in weight times height." },
        solution: [`The sinking weight gives up ${M} × g × ${num(H)}.`, `The load gets ${m} × g × height, and in a perfect machine the two are equal.`, `The g cancels, so height = ${M} × ${num(H)} ÷ ${m} = ${num(up)} m.`],
        sense: `The sinking weight is ${num(M / m)} times as heavy as the load, so the load goes ${num(M / m)} times as far.`,
        proof: () => solve((y) => area(() => M * g, 0, H, 200) - area(() => m * g, 0, y, 200), 0, 100),
      };
    },
    () => {
      const [who, m] = r.pick([["a boy", 40], ["a woman", 60], ["a man", 80], ["a dog", 20], ["a goat", 50]] as const), E = r.pick([2000, 5000, 9800, 20000, 49000]), h = E / (m * g);
      if (h < 3 || h > 150) return null;
      return {
        question: `How high can ${who} of ${m} kg climb with ${num(E)} J, if all of it goes into height? Take g = 9.8.`,
        right: { value: h, why: `Each meter takes ${m} × 9.8 = ${num(m * g)} J, and ${num(E)} ÷ ${num(m * g)} = ${num(h)} m.` },
        wrong: [
          { value: E / m, why: "The 9.8 is missing. Lifting each kilogram by one meter takes 9.8 J, not 1 J.", mistake: "mass-is-weight", work: [`${num(E)} ÷ ${m} = ${num(E / m)}`] },
          { value: E / g, why: `That's how high 1 kg would get. Here we have ${m} kg.`, mistake: "left-out", work: [`${num(E)} ÷ 9.8 = ${num(E / g)}`] },
          { value: (E * g) / m, why: "You multiplied by the 9.8. If gravity pulls harder, you can't climb as high.", mistake: "upside-down", work: [`${num(E)} ÷ ${m} × 9.8 = ${num((E * g) / m)}`] },
        ],
        typed: { unit: "m", hint: "How many joules does it take to climb just one meter?" },
        solution: [`Climbing one meter takes ${m} × 9.8 = ${num(m * g)} J.`, `Now ask how many times that fits into ${num(E)} J.`, `${num(E)} ÷ ${num(m * g)} = ${num(h)} m.`],
        sense: `One floor of a house is about 3 m high, so this is about ${num(h / 3, 2)} floors.`,
        proof: () => { let left = E, up = 0; const step = h / 2000; while (left > (m * g * step) / 2) { left -= m * g * step; up += step; } return up; },
      };
    },
    () => {
      const m = r.pick([2, 3, 5, 8, 12]), low = r.pick([0.4, 0.5, 0.8, 1]), high = r.pick([1.5, 1.8, 2, 2.4, 3]), what = r.pick(["a box of books", "a potted plant", "a bag of rice", "a printer"]), E = m * g * (high - low), who = r.pick(PEOPLE);
      return {
        question: `${who} moves ${what} of ${m} kg from a shelf ${num(low)} m above the floor to one at ${num(high)} m. By how much does its energy of height grow? Take g = 9.8.`,
        right: { value: E, why: `Only the change counts: ${num(high)} − ${num(low)} = ${num(high - low)} m, and ${m} × 9.8 × ${num(high - low)} = ${num(E)} J.` },
        wrong: [
          { value: m * g * high, why: `You counted from the floor, but it was already ${num(low)} m up.`, mistake: "left-out", work: [`${m} × 9.8 × ${num(high)} = ${num(m * g * high)} J`] },
          { value: m * (high - low), why: "The 9.8 is missing. Kilograms aren't newtons yet.", mistake: "mass-is-weight", work: [`${m} × ${num(high - low)} = ${num(m * (high - low))}`] },
          { value: m * g * (high + low), why: "You added the two heights. What counts is how far it goes up.", mistake: "upside-down", work: [`${num(high)} + ${num(low)} = ${num(high + low)} m`, `${m} × 9.8 × ${num(high + low)} = ${num(m * g * (high + low))} J`] },
        ],
        typed: { unit: "J", hint: "How many meters does it actually go up?" },
        solution: [`It goes up from ${num(low)} m to ${num(high)} m, which is ${num(high - low)} m.`, `Its weight is ${m} × 9.8 = ${num(m * g)} N.`, `${num(m * g)} × ${num(high - low)} = ${num(E)} J.`],
        sense: "If you measured from the basement, both heights would be bigger, but the difference would be the same.",
        proof: () => m * g * (high + 100) - m * g * (low + 100),
      };
    },
  ]);
  return oneOf(r, [
    () => {
      const q = r.pick([20, 50, 80, 120, 300, 600]), h = r.pick([25, 40, 60, 100, 180]), eff = r.pick([80, 85, 90]), P = (q * 1000 * g * h * eff) / 100 / 1e6;
      return {
        question: `At a dam, ${q} tonnes of water a second come down from ${h} m higher up and drive turbines. ${eff}% of the energy becomes electricity. How many million joules of electricity is that each second? A tonne is 1,000 kg, and g = 9.8.`,
        right: { value: P, why: `${num(q * 1000)} × 9.8 × ${h} = ${large(q * 1000 * g * h)} J each second, and ${eff}% of that is ${num(P)} million.` },
        wrong: [
          { value: (P * 100) / eff, why: `That's all the energy the water gives. Only ${eff}% of it becomes electricity.`, mistake: "forgot-rubbing", work: [`${num(q * 1000)} × 9.8 × ${h} = ${large(q * 1000 * g * h)} J`] },
          { value: P / g, why: "The 9.8 is missing. You have to turn the kilograms of water into newtons.", mistake: "mass-is-weight", work: [`${num(q * 1000)} × ${h} × ${eff / 100} = ${num(P / g)} million`] },
          { value: P / 1000, why: "You used the tonnes as if they were kilograms.", mistake: "lost-unit", work: [`${q} × 9.8 × ${h} × ${eff / 100} = ${num(P * 1000)} J`, `That is ${num(P / 1000)} million J.`] },
        ],
        typed: { unit: "million J", hint: "Follow the water that comes down in one second. How much energy of height does it give up?" },
        solution: [`Follow the water from one second: ${q} tonnes is ${num(q * 1000)} kg.`, `It gives up ${num(q * 1000)} × 9.8 × ${h} = ${large(q * 1000 * g * h)} J.`, `${eff}% of that becomes electricity: ${num(P)} million J each second.`],
        sense: `A home uses about 1,200 J of electricity each second, so this is enough for about ${num(round((P * 1e6) / 1200, 2))} homes.`,
        proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) sum += (q * g * h) / 1e6; return sum * (1 - (100 - eff) / 100); },
      };
    },
    () => {
      const [snack, F] = r.pick([["a candy bar", 1], ["a banana", 0.4], ["a slice of pizza", 1.2], ["a plate of pasta", 2.5], ["an apple", 0.3]] as const), m = r.pick([50, 60, 70, 80]), h = (F * 1e6 * 0.25) / (m * g);
      return {
        question: `${capital(snack)} holds about ${full(F * 1e6)} joules. Your muscles turn a quarter of the energy in food into climbing, and the rest becomes heat. How many meters can a person of ${m} kg climb on it? Take g = 9.8.`,
        right: { value: h, why: `A quarter is ${full(F * 0.25e6)} J, and each meter takes ${m} × 9.8 = ${num(m * g)} J.` },
        wrong: [
          { value: 4 * h, why: "You used all of the energy. Three quarters of it becomes heat.", mistake: "forgot-rubbing", work: [`${full(F * 1e6)} ÷ ${num(m * g)} = ${num(4 * h)} m`] },
          { value: h * g, why: "The 9.8 is missing. Lifting each kilogram by one meter takes 9.8 J.", mistake: "mass-is-weight", work: [`${full(F * 0.25e6)} ÷ ${m} = ${num(h * g)}`] },
          { value: 3 * h, why: "Three quarters is the part that becomes heat. The climbing gets one quarter.", mistake: "upside-down", work: [`${full(F * 0.75e6)} ÷ ${num(m * g)} = ${num(3 * h)} m`] },
        ],
        typed: { unit: "m", hint: "How much of it goes into climbing? And how much does a single meter take?" },
        solution: [`A quarter goes into climbing: ${full(F * 1e6)} ÷ 4 = ${full(F * 0.25e6)} J.`, `Climbing one meter takes ${m} × 9.8 = ${num(m * g)} J.`, `${full(F * 0.25e6)} ÷ ${num(m * g)} = ${num(h)} m.`],
        sense: "Food packs a lot of energy for its size. That's why climbing stairs alone won't make you lose weight quickly.",
        proof: () => solve((y) => (area(() => m * g, 0, y, 100) * 4) / 1e6 - F, 0, 20000),
      };
    },
    () => {
      const car = r.pick([600, 800, 1000, 1200]), load = r.pick([150, 220, 300, 450]), counter = car + r.pick([100, 150, 200]), h = r.pick([12, 20, 30, 45]), net = car + load - counter, E = net * g * h;
      if (net < 40) return null;
      return {
        question: `An elevator car of ${num(car)} kg carries ${load} kg of people ${h} m up. A counterweight of ${num(counter)} kg on the other end of the cable comes down by the same distance. How much energy does the motor have to give, without friction? Take g = 9.8.`,
        right: { value: E, why: `${num(car + load)} kg goes up and ${num(counter)} kg comes down, so the motor only pays for the difference, ${net} kg.` },
        wrong: [
          { value: (car + load) * g * h, why: `The ${num(counter)} kg on the other side comes down and supplies a good part of this. That's what it's there for.`, mistake: "left-out", work: [`${num(car + load)} × 9.8 × ${h} = ${num((car + load) * g * h)} J`] },
          { value: load * g * h, why: "The car and the counterweight don't have the same mass, so they don't cancel completely.", mistake: "left-out", work: [`${load} × 9.8 × ${h} = ${num(load * g * h)} J`] },
          { value: (car + load + counter) * g * h, why: "You added the counterweight. It comes down, so it gives energy instead of taking it.", mistake: "upside-down", work: [`${num(car + load)} + ${num(counter)} = ${num(car + load + counter)} kg`, `${num(car + load + counter)} × 9.8 × ${h} = ${full((car + load + counter) * g * h)} J`] },
          { value: net * h, why: "The 9.8 is missing. You have to turn the kilograms into newtons.", mistake: "mass-is-weight", work: [`${net} × ${h} = ${num(net * h)}`] },
        ],
        typed: { unit: "J", hint: "One side gains height and the other gives some up. What's the difference?" },
        solution: [`Going up: ${num(car)} + ${load} = ${num(car + load)} kg, which takes ${num(car + load)} × 9.8 × ${h} = ${num((car + load) * g * h)} J.`, `Coming down: ${num(counter)} kg, which gives ${num(counter)} × 9.8 × ${h} = ${num(counter * g * h)} J.`, `The motor pays the difference: ${net} × 9.8 × ${h} = ${num(E)} J.`],
        sense: `Without the counterweight, the motor would need ${num((car + load) / net)} times as much.`,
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
        ["A crowbar rests on a small block of wood", "A stone presses down on the short end", [400, 600, 900, 1200], [5, 8, 10], [60, 80, 100, 120], "cm"],
        ["A plank rests on a log", "A rock presses down on the short end", [300, 450, 600, 800], [0.5, 1, 1.5], [2, 3, 4], "m"],
        ["You open a can of paint with a screwdriver that rests on the rim", "The lid holds back the short end", [90, 150, 200], [0.5, 1], [15, 18, 20], "cm"],
        ["A balance beam in a workshop turns on a pin", "A motor pulls down on the short arm", [500, 750, 900], [0.2, 0.3], [1.2, 1.5, 1.8], "m"],
      ] as const), W = r.pick(Ws), a = r.pick(as), b = r.pick(bs), F = (W * a) / b;
      return {
        question: `${tool}. ${load} with ${W} N, ${num(a)} ${unit} from the pivot. You push on the other side, ${num(b)} ${unit} from the pivot. How hard do you have to push to balance it?`,
        right: { value: F, why: `In a tiny tilt your end moves ${num(b / a)} times as far, so you need ${num(b / a)} times less force: ${W} × ${num(a)} ÷ ${num(b)} = ${num(F)} N.` },
        wrong: [
          { value: W, why: "Equal forces only balance at equal distances. You're much farther out.", mistake: "force-alone", work: [`${W} N against ${W} N`] },
          { value: (W * b) / a, why: "You switched the distances. Farther out you need less force, not more.", mistake: "upside-down", work: [`${W} × ${num(b)} ÷ ${num(a)} = ${num((W * b) / a)} N`] },
          { value: (W * a) / (a + b), why: "You measured your distance from the other end. What counts is the distance to the pivot.", mistake: "left-out", work: [`${num(a)} + ${num(b)} = ${num(a + b)}`, `${W} × ${num(a)} ÷ ${num(a + b)} = ${num((W * a) / (a + b))} N`] },
        ],
        typed: { unit: "N", hint: "Imagine a tiny tilt. How much farther does your end move than the other one?" },
        solution: [`Imagine that it tilts a little. Your end moves ${num(b)} ÷ ${num(a)} = ${num(b / a)} times as far as the load.`, `The tilt can't cost or give any energy, so force times distance is the same on both sides: push × ${num(b)} = ${W} × ${num(a)}.`, `The push is ${num(W * a)} ÷ ${num(b)} = ${num(F)} N.`],
        sense: "With a lever you can push less hard, as long as you push over a longer distance.",
        proof: () => solve((f) => tilt([[W, -a], [f, b]]), 0, W * 100),
      };
    },
    () => {
      const [H, L] = r.pick([[3, 5], [5, 13], [6, 10], [2, 8], [1, 4], [8, 17], [4, 10], [3, 12]] as const), W = r.pick([130, 260, 400, 520, 650, 850, 1000]), F = (W * H) / L, thing = W < 200 ? "cart" : W < 600 ? r.pick(["cart", "loaded wheelbarrow", "barrel on wheels"]) : r.pick(["heavy cart", "loaded garden trailer", "wheelchair with a person in it"]);
      return {
        question: `A ${thing} weighing ${num(W)} N stands on a smooth slope that is ${L} m long and rises ${H} m. A rope runs from it over a wheel at the top to a weight hanging straight down. How heavy does the hanging weight have to be to hold it?`,
        right: { value: F, why: `If it rolls all the way up, it gains ${H} m while the hanging weight sinks ${L} m: ${num(W)} × ${H} = weight × ${L}.` },
        wrong: [
          { value: W, why: "Equal weights would only balance if both hung straight down. Here the slope carries part of the load.", mistake: "force-alone", work: [`${num(W)} N on both sides`] },
          { value: (W * L) / H, why: "You switched the two lengths. The hanging weight travels farther, so it can be the lighter one.", mistake: "upside-down", work: [`${num(W)} × ${L} ÷ ${H} = ${num((W * L) / H)} N`] },
          { value: W * H, why: `That's the energy it gains on the way up. The hanging weight supplies it over ${L} m.`, mistake: "stopped-early", work: [`${num(W)} × ${H} = ${num(W * H)} J`] },
        ],
        typed: { unit: "N", hint: "Imagine it rolls all the way up. How high does it get, and how far does the weight sink?" },
        solution: [`Imagine it rolls all the way up. It gains ${H} m of height, and the hanging weight sinks ${L} m.`, `No energy can be gained or lost, so weight × ${L} = ${num(W)} × ${H}.`, `The weight is ${num(W * H)} ÷ ${L} = ${num(F)} N.`],
        sense: "On a gentler slope a smaller weight would do, and on level ground you wouldn't need any.",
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
        question: `A seesaw is balanced on its middle. On the left ${left} weighing ${W1} N sits ${num(d1)} m from the middle, and on the right ${right} weighing ${W2} N sits ${num(d2)} m from the middle. How hard do you have to push down on the right side, ${num(d3)} m from the middle, to hold it level?`.replace(/(crate|sack) weighing (\d+) N sits/g, "$1 weighing $2 N lies"),
        right: { value: F, why: `Left: ${W1} × ${num(d1)} = ${num(W1 * d1)}. Right: ${W2} × ${num(d2)} = ${num(W2 * d2)}. You have to supply the missing ${num(gap)}: ${num(gap)} ÷ ${num(d3)} = ${num(F)} N.` },
        wrong: [
          { value: W1 - W2, why: "You only balanced the forces. But where each force acts matters just as much.", mistake: "force-alone", work: [`${W1} − ${W2} = ${W1 - W2} N`] },
          { value: (W1 * d1) / d3, why: `You balanced the left side by yourself, but the ${W2} N on the right is helping you.`, mistake: "left-out", work: [`${W1} × ${num(d1)} ÷ ${num(d3)} = ${num((W1 * d1) / d3)} N`] },
          { value: gap, why: `${num(gap)} is what's missing, in newtons times meters. You push ${num(d3)} m from the middle, so divide by that.`, mistake: "stopped-early", work: [`${num(W1 * d1)} − ${num(W2 * d2)} = ${num(gap)}`] },
          { value: (W1 * d1 + W2 * d2) / d3, why: "You added the two sides. But the right one works against the left one.", mistake: "upside-down", work: [`${num(W1 * d1)} + ${num(W2 * d2)} = ${num(W1 * d1 + W2 * d2)}`, `${num(W1 * d1 + W2 * d2)} ÷ ${num(d3)} = ${num((W1 * d1 + W2 * d2) / d3)} N`] },
        ],
        typed: { unit: "N", hint: "Weight times distance has to add up to the same on both sides." },
        solution: ["Imagine a tiny tilt. Each point moves up or down in proportion to its distance from the middle, so weight times distance has to match on both sides.", `Left: ${W1} × ${num(d1)} = ${num(W1 * d1)}. Right so far: ${W2} × ${num(d2)} = ${num(W2 * d2)}.`, `The right side is short by ${num(W1 * d1)} − ${num(W2 * d2)} = ${num(gap)}.`, `You push ${num(d3)} m from the middle: ${num(gap)} ÷ ${num(d3)} = ${num(F)} N.`],
        sense: "Closer to the middle you'd have to push harder. Farther out you could push less.",
        proof: () => solve((f) => tilt([[W1, -d1], [W2, d2], [f, d3]]), 0, 5000),
      };
    },
    () => {
      const [tool, Ws, ways, steps] = r.pick([["A car jack", [4000, 5000, 6000, 8000], [1.2, 1.5, 1.57, 2, 3.14], [4, 5, 8]], ["The screw of a wine press", [9000, 12000, 15000], [3, 4, 5], [10, 12, 15]], ["The screw jack under a small house", [20000, 30000, 40000], [3, 4, 5], [6, 8, 10]]] as const), W = r.pick(Ws), way = r.pick(ways), step = r.pick(steps), F = (W * step) / 1000 / way;
      return {
        question: `${tool} is turned with a handle. Each time around, your hand moves ${num(way)} m and the screw moves ${step} mm. The screw has to push with ${num(W)} N. How hard do you have to push on the handle, without friction?`,
        right: { value: F, why: `Your hand moves ${num(way * 1000)} mm while the screw moves ${step} mm, which is ${num((way * 1000) / step)} times as far. So your push can be that many times smaller.` },
        wrong: [
          { value: W, why: "Your hand moves much farther than the screw, so it needs much less force.", mistake: "force-alone", work: [`${num(W)} N on both sides`] },
          { value: (W * step) / way, why: `You divided millimeters by meters. First turn the ${num(way)} m into ${num(way * 1000)} mm.`, mistake: "lost-unit", work: [`${num(W)} × ${step} ÷ ${num(way)} = ${num((W * step) / way)}`] },
          { value: (W * way * 1000) / step, why: "You switched the two distances. The longer distance goes with the smaller force.", mistake: "upside-down", work: [`${num(W)} × ${num(way * 1000)} ÷ ${step} = ${num((W * way * 1000) / step)} N`] },
        ],
        typed: { unit: "N", hint: "How far does the screw move in one turn, and how far does your hand move? Force times distance is the same for both." },
        solution: [`In one turn the screw gives ${num(W)} N × ${step / 1000} m = ${num((W * step) / 1000)} J.`, `Your hand has to supply those ${num((W * step) / 1000)} J over ${num(way)} m.`, `The push is ${num((W * step) / 1000)} ÷ ${num(way)} = ${num(F)} N.`],
        sense: `That's like holding up ${num(F / g, 2)} kg. In a real screw friction adds a lot more, but it also keeps the load from sinking back.`,
        proof: () => solve((f) => area(() => f, 0, way, 200) - area(() => W, 0, step / 1000, 200), 0, W),
      };
    },
    () => {
      const n = r.pick([2, 3, 4, 5, 6]), [what, Ws] = r.pick([["a piano", [2400, 3000]], ["an engine", [1200, 1500, 1800]], ["a wet sail", [240, 360, 480]], ["a rowboat", [600, 900]], ["a safe", [3000, 3600]]] as const), W = r.pick(Ws), h = r.pick([0.5, 1, 1.5, 2]), ask = r.chance(0.5);
      if (W / n > 600) return null; // More than one person can pull.
      return {
        question: `${capital(what)} hangs from a set of pulleys, held up by ${n} pieces of the same rope. It weighs ${num(W)} N, and you want to raise it ${num(h)} m. ${ask ? "How hard do you have to pull on the rope, without friction?" : "How many meters of rope do you have to pull in?"}`,
        right: ask ? { value: W / n, why: `To raise it 1 m, each of the ${n} pieces has to get 1 m shorter. So you pull ${n} times as far, with ${n} times less force.` } : { value: n * h, why: `Each of the ${n} pieces has to get ${num(h)} m shorter: ${n} × ${num(h)} = ${num(n * h)} m.` },
        wrong: ask ? [
          { value: W, why: "The pulleys are there to save you that. You pull farther than the load goes, so you need less force.", mistake: "force-alone", work: [`${num(W)} N on both ends`] },
          { value: W * n, why: "You multiplied. The more pieces share the load, the less each one has to hold.", mistake: "upside-down", work: [`${num(W)} × ${n} = ${num(W * n)} N`] },
          { value: (W * h) / n, why: `The ${num(h)} m doesn't matter for the force. A higher lift means pulling in more rope, not pulling harder.`, mistake: "upside-down", work: [`${num(W)} × ${num(h)} ÷ ${n} = ${num((W * h) / n)}`] },
        ] : [
          { value: h, why: `That would shorten only one of the ${n} pieces. They all have to get shorter, or the load won't come up.`, mistake: "left-out", work: [`${num(h)} m up, ${num(h)} m of rope`] },
          { value: h / n, why: "You divided. You're pulling with less force, so you have to pull farther than the load goes.", mistake: "upside-down", work: [`${num(h)} ÷ ${n} = ${num(h / n)} m`] },
          { value: n, why: `${n} m would be right for a height of 1 m. Here it's ${num(h)} m.`, mistake: "left-out" },
        ],
        typed: { unit: ask ? "N" : "m", hint: `If the load goes up 1 m, what happens to each of the ${n} pieces of rope?` },
        solution: ask ? [`Imagine the load goes up 1 m. Each of the ${n} pieces gets 1 m shorter, so you pull in ${n} m of rope.`, `No energy can be gained or lost, so pull × ${n} = ${num(W)} × 1.`, `The pull is ${num(W)} ÷ ${n} = ${num(W / n)} N.`] : [`The load hangs from ${n} pieces of rope.`, `To raise it ${num(h)} m, each of them has to get ${num(h)} m shorter.`, `So you pull in ${n} × ${num(h)} = ${num(n * h)} m.`],
        sense: ask ? `Your pull times ${n} m is the same as ${num(W)} N times 1 m.` : `It only takes a pull of ${num(W / n)} N. You save on force and pay with distance.`,
        proof: () => (ask ? solve((f) => area(() => f, 0, n * h, 100) - area(() => W, 0, h, 100), 0, W * 20) : solve((s) => (W / n) * s - W * h, 0, 100)),
      };
    },
  ]);
  return oneOf(r, [
    () => {
      const W1 = r.pick([300, 350, 400, 500, 600]), d1 = r.pick([1.5, 1.8, 2, 2.5]), W2 = r.pick([200, 250, 300]), d2 = r.pick([1, 1.2, 1.5]), W3 = r.pick([180, 220, 250, 320, 400]), d = (W1 * d1 - W2 * d2) / W3, [a, b, c] = r.some(PEOPLE, 3);
      if (d < 0.4 || d > 3) return null;
      return {
        question: `On the left side of a seesaw ${a}, who weighs ${W1} N, sits ${num(d1)} m from the middle. On the right ${b}, who weighs ${W2} N, sits ${num(d2)} m from the middle. ${c} weighs ${W3} N and wants to sit on the right too, so that everything balances. How far from the middle is that?`,
        right: { value: d, why: `The left side has ${W1} × ${num(d1)} = ${num(W1 * d1)}, but the right only has ${W2} × ${num(d2)} = ${num(W2 * d2)}. ${c} has to add ${num(W1 * d1 - W2 * d2)}, and dividing that by ${W3} gives ${num(d)} m.` },
        wrong: [
          { value: (W1 * d1) / W3, why: `You left out ${b}, who is already balancing part of it.`, mistake: "left-out", work: [`${num(W1 * d1)} ÷ ${W3} = ${num((W1 * d1) / W3)} m`] },
          { value: d1, why: `That would take equal weights and nobody else on the right. But ${b} is helping too.`, mistake: "left-out", work: [`As far out as ${a}: ${num(d1)} m`] },
          { value: (W1 * d1 + W2 * d2) / W3, why: `You added what ${b} does. But ${b} sits on the same side as ${c} and helps.`, mistake: "upside-down", work: [`${num(W1 * d1)} + ${num(W2 * d2)} = ${num(W1 * d1 + W2 * d2)}`, `${num(W1 * d1 + W2 * d2)} ÷ ${W3} = ${num((W1 * d1 + W2 * d2) / W3)} m`] },
          { value: d1 - d2, why: "You only balanced the distances and left out the weights.", mistake: "left-out", work: [`${num(d1)} − ${num(d2)} = ${num(d1 - d2)} m`] },
        ].filter((w) => w.value > 0),
        typed: { unit: "m", hint: `What is weight times distance on the left? How much of that does ${b} already balance?` },
        solution: [`Left: ${W1} × ${num(d1)} = ${num(W1 * d1)}.`, `Right, without ${c}: ${W2} × ${num(d2)} = ${num(W2 * d2)}.`, `So the right side is short by ${num(W1 * d1)} − ${num(W2 * d2)} = ${num(W1 * d1 - W2 * d2)}.`, `${c} weighs ${W3} N, so the distance from the middle has to be ${num(W1 * d1 - W2 * d2)} ÷ ${W3} = ${num(d)} m.`],
        sense: `Check it: the right side now has ${num(W2 * d2)} + ${num(W1 * d1 - W2 * d2)} = ${num(W1 * d1)}, the same as the left.`,
        proof: () => solve((x) => tilt([[W1, -d1], [W2, d2], [W3, x]]), 0, 50),
      };
    },
    () => {
      const L = r.pick([4, 5, 6]), a = 1, P = r.pick([60, 80, 100, 120, 160]), R = r.pick([400, 500, 600, 800]), mid = L / 2 - a, b = L - a, F = (R * a - P * mid) / b;
      if (F < 25) return null;
      return {
        question: `A uniform plank is ${L} m long and weighs ${P} N. It rests on a log ${a} m from its left end, and a rock weighing ${R} N sits on the left end. How hard do you have to push down on the right end to hold it level? This time count the plank's weight too, as if all of it sat at the middle of the plank.`,
        right: { value: F, why: `The middle of the plank is ${num(mid)} m to the right of the log, so its weight helps you: ${R} × 1 = ${P} × ${num(mid)} + push × ${b}.` },
        wrong: [
          { value: (R * a) / b, why: "You left out the plank. Most of it is on your side, so it presses down for you.", mistake: "left-out", work: [`${R} × 1 ÷ ${b} = ${num((R * a) / b)} N`] },
          { value: (R * a + P * mid) / b, why: "You put the plank's weight on the wrong side. Its middle is on your side of the log.", mistake: "upside-down", work: [`${R} + ${num(P * mid)} = ${num(R + P * mid)}`, `${num(R + P * mid)} ÷ ${b} = ${num((R + P * mid) / b)} N`] },
          { value: (R * a) / b - P, why: `You subtracted the whole ${P} N. But the plank presses down at its middle, ${num(mid)} m from the log, and you push ${b} m from it.`, mistake: "force-alone", work: [`${num((R * a) / b, 4)} − ${P} = ${num(Math.round(((R * a) / b - P) * 10) / 10)} N`] },
        ].filter((w) => w.value > 0),
        typed: { unit: "N", hint: "Where is the middle of the plank, compared with the log? Which side does its weight help?" },
        solution: [`The log is the pivot. The rock is 1 m to the left of it, and your hand is ${b} m to the right.`, `The middle of the plank is ${num(L / 2)} m from the left end, which is ${num(mid)} m to the right of the log.`, `Left: ${R} × 1 = ${R}. Right: the plank gives ${P} × ${num(mid)} = ${num(P * mid)}.`, `You have to supply ${R} − ${num(P * mid)} = ${num(R - P * mid)} from ${b} m out: ${num(R - P * mid)} ÷ ${b} = ${num(F)} N.`],
        sense: `Without the plank's weight it would be ${num(R / b)} N. The heavier the plank, the less you have to push.`,
        // Cut the plank into 1,000 slices and let each one press where it is.
        proof: () => solve((f) => tilt([[R, -a], [f, b], ...Array.from({ length: 1000 }, (_, i): [number, number] => [P / 1000, ((i + 0.5) * L) / 1000 - a])]), 0, 2000),
      };
    },
    () => {
      const [L1, L2] = r.pick([[5, 13], [6, 10], [4, 7], [5, 8], [10, 4], [12, 8], [3, 9]] as const), H = r.pick([2, 3]), W1 = r.pick([300, 450, 520, 600, 750, 900]), W2 = (W1 * L2) / L1;
      if (H >= Math.min(L1, L2)) return null;
      return {
        question: `Two smooth slopes meet at the top like the two sides of a roof, ${H} m high. The left one is ${L1} m long and the right one is ${L2} m long. There's a cart on each slope, and a rope over a wheel at the top connects them. The left cart weighs ${W1} N. How heavy does the right one have to be for them to stay still?`,
        right: { value: W2, why: `If the rope moves 1 m, the left cart's height changes by ${H}/${L1} m and the right one's by ${H}/${L2} m. So ${W1} ÷ ${L1} = weight ÷ ${L2}.` },
        wrong: [
          { value: W1, why: "Equal weights only balance on equally steep slopes.", mistake: "force-alone", work: [`${W1} N on both sides`] },
          { value: (W1 * L1) / L2, why: "You switched the lengths. The cart on the longer, gentler slope has to be the heavier one.", mistake: "upside-down", work: [`${W1} × ${L1} ÷ ${L2} = ${num((W1 * L1) / L2)} N`] },
          { value: (W1 * H) / L1, why: "That's the pull in the rope. You still have to turn it into the weight of a cart on the other slope.", mistake: "stopped-early", work: [`${W1} × ${H} ÷ ${L1} = ${num((W1 * H) / L1)} N`] },
        ],
        typed: { unit: "N", hint: "Imagine the rope moves 1 m. How much height does each cart gain or lose?" },
        solution: [`Imagine the rope moves 1 m. The left cart rises by ${H}/${L1} m, and the right one sinks by ${H}/${L2} m.`, `No energy can be gained or lost: ${W1} × ${H}/${L1} = weight × ${H}/${L2}.`, `The ${H} cancels: the weight is ${W1} × ${L2} ÷ ${L1} = ${num(W2)} N.`],
        sense: "It's Stevin's loop of chain again, where a longer piece on the gentle slope is held in place by a shorter piece on the steep one.",
        proof: () => solve((w) => w * Math.sin(Math.asin(H / L2)) - W1 * Math.sin(Math.asin(H / L1)), 0, 20000),
      };
    },
  ]);
};

const DROPS = [["An apple falls from a branch # m above the grass", "the apple", [1.8, 3.2]], ["A stone drops from a bridge # m above the river", "the stone", [5, 7.2, 11.25, 20]], ["A child goes down a smooth water slide # m high", "the child", [1.8, 3.2, 5]], ["You let go of a swing # m above its lowest point", "the swing", [0.45, 0.8, 1.25, 1.8]], ["A diver steps off a tower # m above the water", "the diver", [3, 5, 7.5, 10]], ["A raindrop falls from a gutter # m above the street", "the raindrop", [3.2, 7.2]], ["A sled slides down an icy hill # m high", "the sled", [5, 7.2, 11.25, 16.2, 20]], ["A coin falls off a table # m high", "the coin", [0.8]], ["A bead slides down a smooth wire # m high", "the bead", [0.2, 0.45, 0.8]]] as const;
const makeSpeed = (r: Random, level: Level): Made | null => {
  if (level === 1) return oneOf(r, [
    () => {
      const [story, what, hs] = r.pick(DROPS), h = r.pick(hs), v = Math.sqrt(20 * h);
      return {
        question: `${story.replace("#", num(h))}. How fast is ${what} going at the bottom, if there's no friction? ${G10}`,
        right: { value: v, why: `m g h = ½ m v². The mass cancels, so v = √(2 × 10 × ${num(h)}) = √${num(20 * h)} = ${num(v)} m/s.` },
        wrong: [
          { value: 20 * h, why: "That's v², the speed times itself. You still have to take the square root.", mistake: "stopped-early", work: [`2 × 10 × ${num(h)} = ${num(20 * h)}`] },
          { value: Math.sqrt(10 * h), why: "You left out the ½ in ½ m v². That's where the 2 under the root comes from.", mistake: "left-out", work: [`√(10 × ${num(h)}) = ${num(Math.sqrt(10 * h))} m/s`] },
          { value: 10 * h, why: "The speed doesn't grow in proportion to the height. It's v² that does.", mistake: "forgot-square", work: [`10 × ${num(h)} = ${num(10 * h)}`] },
        ],
        typed: { unit: "m/s", hint: "Set m g h equal to ½ m v². What cancels?" },
        solution: ["At the start it isn't moving, so all its energy is height, m g h. At the bottom it's all motion, ½ m v².", `The mass is on both sides and cancels, whether the thing is light or heavy. What's left is v² = 2 g h = 2 × 10 × ${num(h)} = ${num(20 * h)}.`, `The square root of ${num(20 * h)} is ${num(v)}, so ${what} is going ${num(v)} m/s.`],
        sense: `That's ${num(v * 3.6)} km/h.`,
        proof: () => fallSpeed(h, 10),
      };
    },
    () => {
      const [who, what, vs] = r.pick([["throws a ball straight up", "the ball", [5, 6, 8, 10, 12, 14, 15, 20]], ["squirts water straight up from a hose", "the water", [4, 5, 6, 8, 10, 12, 14]], ["kicks a ball straight up", "the ball", [8, 10, 12, 14, 15, 20]], ["slides a puck up a smooth ramp", "the puck", [3, 4, 5, 6, 8]]] as const), v = r.pick(vs), h = (v * v) / 20;
      return {
        question: `${r.pick(PEOPLE)} ${who} at ${v} m/s. How high does ${what} get, without friction? ${G10}`,
        right: { value: h, why: `½ m v² = m g h, so h = v² ÷ (2 g) = ${v * v} ÷ 20 = ${num(h)} m.` },
        wrong: [
          { value: (v * v) / 10, why: "You left out the ½. The energy of motion is ½ m v².", mistake: "left-out", work: [`${v * v} ÷ 10 = ${num((v * v) / 10)} m`] },
          { value: v / 20, why: "The speed wasn't squared.", mistake: "forgot-square", work: [`${v} ÷ 20 = ${num(v / 20)} m`] },
          { value: (v * v) / 2, why: "The g is missing. If gravity pulls harder, it has to stop lower.", mistake: "left-out", work: [`½ × ${v * v} = ${num((v * v) / 2)}`] },
        ],
        typed: { unit: "m", hint: "At the top the speed is zero for an instant. Where is the energy then?" },
        solution: [`At the start it's all energy of motion, ½ m v². At the highest point it's all energy of height, m g h.`, `The mass cancels: h = v² ÷ (2 g) = ${v} × ${v} ÷ 20 = ${num(h)} m.`],
        sense: "At twice the speed, it would get four times as high.",
        proof: () => moving({ vy: v }, () => [0, -10], (b) => b.vy <= 0, v / 100000).y,
      };
    },
    () => {
      const hs = r.some([0.4, 0.8, 1.2, 1.6, 2, 2.4, 2.8], 3), start = r.pick([3, 3.2, 3.5, 4]), names = ["A", "B", "C"], low = names[hs.indexOf(Math.min(...hs))], high = names[hs.indexOf(Math.max(...hs))], thing = r.pick(["A marble", "A roller coaster car", "A skateboard", "A bead on a smooth wire"]);
      return {
        question: `${thing} starts from rest at a height of ${num(start * (thing.startsWith("A r") ? 10 : 1))} m and runs over hills and dips without friction. It passes A at ${names.map((n, i) => `${i ? `${n} at ` : ""}${num(hs[i] * (thing.startsWith("A r") ? 10 : 1))} m`).join(", ").replace(/, (?=C)/, " and ")}. Where is it fastest?`,
        right: { text: `At ${low}`, value: low, why: `${low} is the lowest point, so by then it has given up the most height, and the most energy is in the motion.` },
        wrong: [
          { text: `At ${high}`, value: high, why: `${high} is the highest point. The most energy is in the height there, so the least is in the motion.`, mistake: "high-means-fast" },
          { text: "It's equally fast everywhere, because no energy is lost", value: "same", why: "The total stays the same, but the energy of motion doesn't. It grows whenever the height shrinks.", mistake: "each-kind-stays" },
          { text: "You can't say without knowing its mass", value: "mass", why: "The mass is in both kinds of energy, so it cancels.", mistake: "mass-matters" },
        ],
        solution: ["Height and motion together always add up to the same number.", "So the energy of motion is greatest where the height is smallest.", `That's ${low}, at ${num(Math.min(...hs) * (thing.startsWith("A r") ? 10 : 1))} m.`],
        sense: "It doesn't matter in what order it passes them, or how steep the track is.",
        proof: () => names[hs.map((h) => fallSpeed(start - h, 10)).reduce((best, v, i, all) => (v > all[best] ? i : best), 0)],
      };
    },
  ]);
  if (level === 2) return oneOf(r, [
    () => {
      const [q, share] = r.pick([[0.5, "half"], [0.19, "19%"], [0.36, "36%"], [0.51, "51%"], [0.64, "64%"], [0.75, "three quarters"], [0.84, "84%"], [0.91, "91%"], [0.25, "a quarter"], [0.2, "a fifth"], [0.4, "40%"], [0.8, "80%"]] as const), rest = 100 * Math.sqrt(1 - q), [what, left, thing] = r.pick([["You throw a ball straight up", "your hand", "the ball"], ["A skateboarder rolls up a smooth ramp", "the bottom of the ramp", "the skateboarder"], ["A jet of water shoots straight up", "the nozzle", "the water"], ["A pendulum swings up from its lowest point", "the lowest point", "the pendulum"]] as const);
      return {
        question: `${what}. When ${thing} has climbed to ${share} of the greatest height, what percentage of the speed at ${left} is left? Ignore friction.`,
        right: { value: rest, why: `${num(q * 100)}% of the energy is in the height, so ${num(100 - q * 100)}% is still in the motion. The speed goes as the square root of that: √${num(1 - q)} = ${num(rest / 100)}.` },
        wrong: [
          { value: 100 * (1 - q), why: "That's the percentage of the energy that's still in the motion. The speed goes as its square root.", mistake: "forgot-square", work: [`100 − ${num(q * 100)} = ${num(100 - q * 100)}%`] },
          { value: 100 * Math.sqrt(q), why: `You took the root of the part that's already in the height. The motion has the other part.`, mistake: "left-out", work: [`√${q} = ${num(Math.sqrt(q))}, so ${num(100 * Math.sqrt(q))}%`] },
          { value: 100 * (1 - q) ** 2, why: "You squared it. To get from energy back to speed, you go the other way and take the square root.", mistake: "upside-down", work: [`${num(1 - q)}² = ${num((1 - q) ** 2)}, so ${num(100 * (1 - q) ** 2)}%`] },
        ],
        typed: { unit: "%", hint: "How much of the energy is still in the motion? And how does the speed depend on that?" },
        solution: [`At ${share} of the height, ${num(q * 100)}% of the energy is in the height.`, `So ${num(100 - q * 100)}% is still energy of motion, ½ m v².`, `If v² is down to ${num(1 - q)} of what it was, then v is down to √${num(1 - q)} = ${num(rest / 100)} of what it was, which is ${num(rest)}%.`],
        sense: "Most of the speed is lost near the top. That's why a ball you throw up seems to hang there.",
        proof: () => { const v = 20, top = moving({ vy: v }, () => [0, -10], (b) => b.vy <= 0, 0.0005).y; return (100 * moving({ vy: v }, () => [0, -10], (b) => b.y >= q * top, 0.0001).vy) / v; },
      };
    },
    () => {
      const v0 = r.pick([2, 3, 4, 5, 6, 8]), h = r.pick([0.8, 1.25, 1.8, 2.4, 3.2, 4, 5, 6]), v = Math.sqrt(v0 * v0 + 20 * h), fall = Math.sqrt(20 * h), [what, thing] = r.pick([["A cyclist rolls over the top of a small hill", "the cyclist"], ["A skateboarder rolls over the edge of a smooth bowl", "the skateboarder"], ["A sled gets a push at the top of an icy slope and starts off", "the sled"], ["A ball is thrown out of a window and leaves the hand", "the ball"]] as const);
      return {
        question: `${what} at ${v0} m/s. How fast is ${thing} going ${num(h)} m lower, without friction or any more pushing? ${G10}`,
        right: { value: v, why: `You add the energies, not the speeds: v² = ${v0}² + 2 × 10 × ${num(h)} = ${num(v * v)}, so v = ${num(v)} m/s.` },
        wrong: [
          { value: fall, why: `That would be right starting from rest. But it was already going ${v0} m/s.`, mistake: "left-out", work: [`√(2 × 10 × ${num(h)}) = ${num(fall)} m/s`] },
          { value: v0 + fall, why: "You added the two speeds. It's the energies that add up, and they go as the speed squared.", mistake: "forgot-square", work: [`${v0} + ${num(fall)} = ${num(v0 + fall)} m/s`] },
          { value: v * v, why: "That's v². You still have to take the square root.", mistake: "stopped-early", work: [`${v0 * v0} + ${num(20 * h)} = ${num(v * v)}`] },
        ],
        typed: { unit: "m/s", hint: "Write down the energy at the top, both height and motion. At the bottom it's all motion." },
        solution: [`At the top there's energy of height and energy of motion: m g h + ½ m × ${v0}².`, "At the bottom it's all motion, ½ m v². The mass cancels.", `Double both sides: v² = 2 × 10 × ${num(h)} + ${v0}² = ${num(20 * h)} + ${v0 * v0} = ${num(v * v)}.`, `The square root is ${num(v)} m/s.`],
        sense: `It's more than ${num(Math.max(fall, v0))} m/s, but less than the sum of the two speeds, ${num(v0 + fall)} m/s.`,
        // Thrown level: the speed across stays, and falling adds a part straight down.
        proof: () => { const b = moving({ y: h, vx: v0 }, () => [0, -10], (q) => q.y <= 0, 0.00005); return Math.hypot(b.vx, b.vy); },
      };
    },
    () => {
      const [who, road, ways, top] = r.pick([["A car", "dry road", [0.005, 0.006], 130], ["A bus", "dry road", [0.006, 0.008], 100], ["A motorcycle", "wet road", [0.008, 0.01], 120], ["A truck", "wet road", [0.01, 0.0125], 90]] as const), v1 = r.pick([20, 30, 40, 50, 60]), k = r.pick([1.5, 2, 2.5, 3]), d1 = v1 * v1 * r.pick(ways), v2 = v1 * k;
      if (v2 > top) return null;
      return {
        question: `${who} going ${v1} km/h needs ${num(d1)} m to brake to a stop on a ${road}. The brakes always push equally hard. How many meters does it need at ${num(v2)} km/h?`,
        right: { value: d1 * k * k, why: `${num(k)} times the speed means ${num(k)} × ${num(k)} = ${num(k * k)} times the energy. With the same push, that takes ${num(k * k)} times the distance.` },
        wrong: [
          { value: d1 * k, why: `You let the distance grow in proportion to the speed. But the energy goes as the speed squared.`, mistake: "forgot-square", work: [`${num(d1)} × ${num(k)} = ${num(d1 * k)} m`] },
          { value: d1, why: "The brakes push just as hard as before, but there's more energy to take away, so it takes a longer distance.", mistake: "left-out", work: ["The same brakes, the same distance"] },
          { value: d1 + (v2 - v1), why: "You added the extra speed to the distance. You can't add kilometers per hour to meters.", mistake: "lost-unit", work: [`${num(d1)} + ${num(v2 - v1)} = ${num(d1 + v2 - v1)}`] },
        ],
        typed: { unit: "m", hint: "How many times bigger is the energy ½ m v² now? The brakes take away the same amount on every meter." },
        solution: [`The speed is ${num(v2)} ÷ ${v1} = ${num(k)} times as big.`, `The energy ½ m v² goes as the speed squared, so it's ${num(k)} × ${num(k)} = ${num(k * k)} times as big.`, "The brakes take away the same amount of energy on every meter.", `So it needs ${num(k * k)} times the distance: ${num(d1)} × ${num(k * k)} = ${num(d1 * k * k)} m.`],
        sense: "On top of that comes the distance you cover before your foot reaches the brake. So driving a little slower makes a big difference.",
        proof: () => { const a = (v1 / 3.6) ** 2 / (2 * d1); return moving({ vx: v2 / 3.6 }, () => [-a, 0], (b) => b.vx <= 0, 0.0005).x; },
      };
    },
  ]);
  return oneOf(r, [
    () => {
      const [L, a, up] = r.pick([[5, 3, 4], [5, 4, 3], [10, 6, 8], [13, 5, 12], [2.5, 1.5, 2], [2.5, 2, 1.5], [17, 8, 15], [6.5, 2.5, 6]] as const), h = L - up, v = Math.sqrt(20 * h), name = r.pick(PEOPLE), [who, thing, rope] = r.pick([[`${name} hangs from a rope over a lake`, name, "rope"], ["A heavy ball hangs from a long cable", "the ball", "cable"], ["A trapeze artist hangs from a rope", "the artist", "rope"], ["A bucket hangs from a crane", "the bucket", "cable"]] as const);
      return {
        question: `${who}. The ${rope} is ${num(L)} m long. Now ${thing} is pulled ${num(a)} m to the side, with the ${rope} tight, and let go from rest. How fast is ${thing} going at the lowest point? ${G10}`,
        right: { value: v, why: `Pulled aside, ${thing} is √(${num(L)}² − ${num(a)}²) = ${num(up)} m below the hook, which is ${num(L)} − ${num(up)} = ${num(h)} m higher than at the bottom. v = √(20 × ${num(h)}) = ${num(v)} m/s.` },
        wrong: [
          { value: Math.sqrt(20 * a), why: `The ${num(a)} m is the distance to the side. What counts is how much height is given up.`, mistake: "left-out", work: [`√(20 × ${num(a)}) = ${num(Math.sqrt(20 * a))} m/s`] },
          { value: Math.sqrt(20 * up), why: `${num(up)} m is the distance below the hook. The height above the lowest point is ${num(L)} − ${num(up)}.`, mistake: "stopped-early", work: [`√(20 × ${num(up)}) = ${num(Math.sqrt(20 * up))} m/s`] },
          { value: 20 * h, why: "That's v². You still have to take the square root.", mistake: "stopped-early", work: [`2 × 10 × ${num(h)} = ${num(20 * h)}`] },
        ],
        typed: { unit: "m/s", hint: `Draw the ${rope} as the long side of a right triangle. How far below the hook is ${thing} now?` },
        solution: ["The speed only depends on the height that's given up, so find that first.", `The ${rope} is the long side of a right triangle, ${num(L)} m, and the side across is ${num(a)} m. So the side straight down is √(${num(L * L)} − ${num(a * a)}) = ${num(up)} m.`, `At the lowest point ${thing} is ${num(L)} m below the hook, so the drop is ${num(L)} − ${num(up)} = ${num(h)} m.`, `v = √(2 × 10 × ${num(h)}) = ${num(v)} m/s.`],
        sense: `The ${rope} pulls the whole time, but it only changes the direction of the motion. So we never needed to know how hard it pulls, or how long the swing takes.`,
        // Swing it in small steps, with the angle and how fast it turns.
        proof: () => { let angle = Math.asin(a / L), turn = 0; const dt = 0.00005; while (angle > 0) { turn -= (10 / L) * Math.sin(angle) * dt; angle += turn * dt; } return Math.abs(turn * L); },
      };
    },
    () => {
      const k = r.pick([100, 200, 400, 500, 800]), x = r.pick([0.05, 0.08, 0.1, 0.12, 0.15, 0.2]), m = r.pick([0.05, 0.1, 0.2, 0.25, 0.5]), v = x * Math.sqrt(k / m), E = (k * x * x) / 2;
      if (v < 1 || v > 15) return null;
      const what = r.pick(["a toy car", "a wooden block", "a small glider", "a puck"]);
      return {
        question: `You push in a spring with k = ${k} N/m by ${num(x * 100)} cm, and it shoots ${what} of ${num(m * 1000)} g along a smooth level track. How fast does it go? A spring holds ½ k x².`,
        right: { value: v, why: `The spring holds ½ × ${k} × ${x}² = ${num(E)} J. All of it becomes ½ m v², so v² = 2 × ${num(E)} ÷ ${num(m)} = ${num(v * v)}.` },
        wrong: [
          { value: v * v, why: "That's v². You still have to take the square root.", mistake: "stopped-early", work: [`2 × ${num(E)} ÷ ${num(m)} = ${num(v * v)}`] },
          { value: Math.sqrt((k * x) / m), why: `You didn't square the ${num(x)} m. Squeezing a spring twice as far takes four times the energy.`, mistake: "forgot-square", work: [`√(${k} × ${x} ÷ ${num(m)}) = ${num(Math.sqrt((k * x) / m))} m/s`] },
          { value: v / Math.sqrt(1000), why: "You put in the grams as if they were kilograms.", mistake: "lost-unit", work: [`v² = 2 × ${num(E)} ÷ ${num(m * 1000)}`, `v = ${num(v / Math.sqrt(1000))} m/s`] },
          { value: v * 100, why: "You put in the squeeze in centimeters.", mistake: "lost-unit", work: [`½ × ${k} × ${num(x * 100)}² = ${num(E * 1e4)}`, `√(2 × ${num(E * 1e4)} ÷ ${num(m)}) = ${num(v * 100)}`] },
        ],
        typed: { unit: "m/s", hint: "How many joules does the spring hold? All of that goes into ½ m v²." },
        solution: [`Start with the spring, in meters: ½ × ${k} × ${x} × ${x} = ${num(E)} J.`, `The track is level and smooth, so all of it becomes energy of motion: ½ × ${num(m)} × v² = ${num(E)}.`, `v² = 2 × ${num(E)} ÷ ${num(m)} = ${num(v * v)}, and v = ${num(v)} m/s.`],
        sense: `If you pushed it in twice as far, it would go twice as fast, because it would have four times the energy, and the square root of 4 is 2.`,
        proof: () => moving({ x: -x }, (b) => [(-k * b.x) / m, 0], (b) => b.x >= 0, Math.sqrt(m / k) / 20000).vx,
      };
    },
    () => {
      const H = r.pick([20, 25, 30, 40, 50]), h = r.pick([5, 8, 10, 15, 20, 25]), loss = r.pick([5, 10, 15, 20]), left = H * (1 - loss / 100) - h, v = Math.sqrt(20 * left), free = Math.sqrt(20 * (H - h));
      if (left < 4 || H - h < 5) return null;
      return {
        question: `A roller coaster car starts from rest at a height of ${H} m. By the time it reaches the top of the next hill, ${h} m high, ${loss}% of the energy it started with has become heat. How fast is it going there? ${G10}`,
        right: { value: v, why: `What's left is like starting from ${num(H * (1 - loss / 100))} m. The hill takes ${h} m of that, so ${num(left)} m is left for the speed: √(20 × ${num(left)}) = ${num(v)} m/s.` },
        wrong: [
          { value: free, why: `You left out the ${loss}% that became heat.`, mistake: "forgot-rubbing", work: [`√(20 × (${H} − ${h})) = ${num(free)} m/s`] },
          { value: Math.sqrt(20 * H * (1 - loss / 100)), why: `That would be the speed at the very bottom. On top of the hill, some of the energy is in the height.`, mistake: "left-out", work: [`√(20 × ${num(H * (1 - loss / 100))}) = ${num(Math.sqrt(20 * H * (1 - loss / 100)))} m/s`] },
          { value: free * (1 - loss / 100), why: `You took ${loss}% off the speed. It's the energy that lost ${loss}%, and energy goes as the speed squared.`, mistake: "forgot-square", work: [`${num(free)} × ${num(1 - loss / 100)} = ${num(free * (1 - loss / 100))} m/s`] },
          { value: 20 * left, why: "That's v². You still have to take the square root.", mistake: "stopped-early", work: [`20 × ${num(left)} = ${num(20 * left)}`] },
        ],
        typed: { unit: "m/s", hint: "Work it out for one kilogram. How much energy was there, how much became heat, and how much is in the height?" },
        solution: [`Take one kilogram, because the mass cancels anyway. At the start it has 10 × ${H} = ${10 * H} J.`, `${loss}% becomes heat, so ${num(10 * H * (1 - loss / 100))} J is left.`, `On the hill 10 × ${h} = ${10 * h} J is in the height, which leaves ${num(10 * left)} J for the motion.`, `½ v² = ${num(10 * left)}, so v² = ${num(20 * left)} and v = ${num(v)} m/s.`],
        sense: `That's ${num(v * 3.6)} km/h. If the next hill were higher than ${num(H * (1 - loss / 100))} m, the car wouldn't get over it.`,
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
        question: `How much energy is in ${n} ${unit}${n === 1 ? "" : "s"} of ${what} at rest? Use E = m c² with c = 3 × 10⁸ m/s, and give your answer in terajoules. One terajoule is 10¹² J.`,
        right: { value: E, why: `${n} ${unit}${n === 1 ? " is" : "s is"} ${num(kg)} kg, and ${num(kg)} × 9 × 10¹⁶ = ${num(kg * C2)} J.` },
        wrong: [
          { value: (n * C2) / 1e12, why: `You put in ${n} as if it were kilograms. The formula needs kilograms, and this is ${num(kg)} kg.`, mistake: "lost-unit", work: [`${n} × 9 × 10¹⁶ = ${num(n * C2)} J, or ${num((n * C2) / 1e12)} TJ`] },
          { value: (kg * 3e8) / 1e12, why: "The speed of light wasn't squared.", mistake: "forgot-square", work: [`${num(kg)} × 3 × 10⁸ = ${num(kg * 3e8)} J, or ${num((kg * 3e8) / 1e12)} TJ`] },
          { value: E * 1000, why: "You had the right joules but converted them wrong. A terajoule is a million million joules.", mistake: "lost-unit", work: [`${num(kg * C2)} J taken as ${num(E * 1000)} TJ`] },
        ],
        typed: { unit: "TJ", hint: `Start with the kilograms: one ${unit} is ${gram ? "0.001" : "0.000001"} kg. Then multiply c by c.` },
        solution: [`First turn it into kilograms: ${num(kg)} kg.`, `c² is 3 × 10⁸ × 3 × 10⁸ = 9 × 10¹⁶, so each kilogram is worth 9 × 10¹⁶ J: ${num(kg)} × 9 × 10¹⁶ = ${num(kg * C2)} J.`, `A terajoule is 10¹² J, so this is ${num(E)} TJ.`],
        sense: `It doesn't matter that it's ${what}. The formula only asks for the mass.`,
        proof: () => solve((t) => (t * 1e12) / C2 - kg, 0, 1e6),
      };
    },
    () => {
      const m = r.pick([0.25, 0.5, 1, 1.5, 2, 5, 10]), d = r.pick([5, 10, 20, 30, 60, 80]), E = m * WATER * d, what = m < 0.4 ? "a cup of water" : m < 3 ? "a pot of water" : "a bucket of water";
      return {
        question: `It takes 4,200 J to warm 1 kg of water by 1 °C. How many joules does it take to warm ${what}, ${num(m)} kg, by ${d} °C?`,
        right: { value: E, why: `Each kilogram takes 4,200 J for each degree: ${num(m)} × ${d} × 4,200 = ${num(E)} J.` },
        wrong: [
          { value: WATER * d, why: `That's for 1 kg. Here we have ${num(m)} kg.`, mistake: "left-out", work: [`4,200 × ${d} = ${num(WATER * d)} J`] },
          { value: WATER * m, why: `That's for a single degree. Here we need ${d}.`, mistake: "left-out", work: [`4,200 × ${num(m)} = ${num(WATER * m)} J`] },
          { value: (WATER * d) / m, why: "You divided by the mass. But more water needs more energy.", mistake: "upside-down", work: [`4,200 × ${d} ÷ ${num(m)} = ${num((WATER * d) / m)} J`] },
        ],
        typed: { unit: "J", hint: "It's 4,200 J for one kilogram and one degree. How many of each do you have?" },
        solution: [`Warming one kilogram by one degree takes 4,200 J.`, `So ${d} degrees takes ${d} × 4,200 = ${num(d * WATER)} J for each kilogram.`, `For ${num(m)} kg that's ${num(m)} × ${num(d * WATER)} = ${num(E)} J.`],
        sense: `The same energy could lift 1 tonne by ${num(E / 9800)} m. It takes a surprising amount to heat water.`,
        proof: () => { let sum = 0; for (let i = 0; i < d; i++) sum += area(() => WATER, 0, m, 50); return sum; },
      };
    },
  ]);
  if (level === 2) return oneOf(r, [
    () => {
      const d = r.pick([0.1, 0.2, 0.25, 0.5, 1, 1.5, 2]), h = (WATER * d) / g, back = r.chance(0.4), H = r.pick([20, 50, 100, 150, 250, 420, 979]), warm = (g * H) / WATER;
      if (back) return {
        question: `Water falls ${H} m down a waterfall. If all its energy of height became heat in the water, by how many degrees would the water warm up? 1 kg takes 4,200 J for each degree, and g = 9.8.`,
        right: { value: warm, why: `Each kilogram gives up 9.8 × ${H} = ${num(g * H)} J, and ${num(g * H)} ÷ 4,200 = ${num(warm)} degrees.` },
        wrong: [
          { value: H / WATER, why: "The 9.8 is missing. Each kilogram gives up 9.8 J for every meter.", mistake: "mass-is-weight", work: [`${H} ÷ 4,200 = ${num(H / WATER)}`] },
          { value: WATER / (g * H), why: "You divided the wrong way around. A higher waterfall has to warm the water more.", mistake: "upside-down", work: [`4,200 ÷ ${num(g * H)} = ${num(WATER / (g * H))}`] },
          { value: g * H, why: "That's the energy of each kilogram, in joules. There's one step left: how many degrees does it make?", mistake: "stopped-early", work: [`9.8 × ${H} = ${num(g * H)}`] },
        ],
        typed: { unit: "°C", hint: "Follow a single kilogram. How many joules does it give up, and how many does one degree take?" },
        solution: ["The amount of water doesn't matter, so follow 1 kg.", `It gives up 9.8 × ${H} = ${num(g * H)} J.`, `Each degree takes 4,200 J: ${num(g * H)} ÷ 4,200 = ${num(warm)} degrees.`],
        sense: "It's hard to measure, because the spray cools the water. They say Joule himself tried it on his honeymoon.",
        proof: () => solve((t) => area(() => WATER, 0, t, 50) - area(() => g, 0, H, 50), 0, 100),
      };
      return {
        question: `From what height would water have to fall to warm up by ${d} °C, if all its energy of height became heat in the water? 1 kg takes 4,200 J for each degree, and g = 9.8.`,
        right: { value: h, why: `1 kg needs ${num(WATER * d)} J, and it gets 9.8 J from every meter it falls: ${num(WATER * d)} ÷ 9.8 = ${num(h)} m.` },
        wrong: [
          { value: WATER * d, why: "That's the energy for 1 kg, in joules. Now ask how many meters it takes to get that much.", mistake: "stopped-early", work: [`4,200 × ${d} = ${num(WATER * d)}`] },
          { value: WATER * d * g, why: "You multiplied by the 9.8. If gravity pulls harder, a shorter fall is enough.", mistake: "upside-down", work: [`${num(WATER * d)} × 9.8 = ${num(WATER * d * g)}`] },
          { value: WATER / g, why: `That's the height for one whole degree. Here it's ${d}.`, mistake: "left-out", work: [`4,200 ÷ 9.8 = ${num(WATER / g)} m`] },
        ].filter((w) => d !== 1 || w.value !== h),
        typed: { unit: "m", hint: "Follow a single kilogram. How much energy does it need, and how much does it get from each meter?" },
        solution: ["The amount of water doesn't matter, so follow 1 kg.", `It needs 4,200 × ${d} = ${num(WATER * d)} J.`, "Every meter it falls gives it 9.8 J.", `${num(WATER * d)} ÷ 9.8 = ${num(h)} m.`],
        sense: "A little heat is worth a lot of height. That's why nobody notices that a dropped stone gets warmer.",
        proof: () => { let warm2 = 0, down = 0; const step = h / 5000; while (warm2 < d - (g * step) / WATER / 2) { warm2 += (g * step) / WATER; down += step; } return down; },
      };
    },
    () => {
      const [what, P] = r.pick([["A kettle", 2000], ["A small travel kettle", 1000], ["A camping stove", 1500], ["A hot plate", 1200]] as const), m = r.pick([0.5, 0.8, 1, 1.5, 2]), d = r.pick([60, 70, 75, 80, 85]), t = (m * WATER * d) / P / 60;
      return {
        question: `${what} gives ${num(P)} J to the water each second. How many minutes does it take to warm ${num(m)} kg of water by ${d} °C? 1 kg takes 4,200 J for each degree.`,
        right: { value: t, why: `It takes ${num(m)} × ${d} × 4,200 = ${num(m * WATER * d)} J. At ${num(P)} J each second that's ${num(t * 60)} seconds, or ${num(t)} minutes.` },
        wrong: [
          { value: t * 60, why: "That's the time in seconds. The question asks for minutes.", mistake: "lost-unit", work: [`${num(m * WATER * d)} ÷ ${num(P)} = ${num(t * 60)}`] },
          { value: t / d, why: "That's the time for a single degree.", mistake: "left-out", work: [`${num(m)} × 4,200 = ${num(m * WATER)} J`, `${num(m * WATER)} ÷ ${num(P)} ÷ 60 = ${num(t / d)}`] },
          { value: 1 / t, why: "You divided the wrong way around. More energy has to take more time.", mistake: "upside-down", work: [`${num(P)} × 60 = ${num(P * 60)} J each minute`, `${num(P * 60)} ÷ ${num(m * WATER * d)} = ${num(1 / t)}`] },
          { value: t / m, why: `That's the time for 1 kg. Here we have ${num(m)} kg.`, mistake: "left-out", work: [`4,200 × ${d} ÷ ${num(P)} = ${num((t * 60) / m)} s, or ${num(t / m)} minutes`] },
        ],
        typed: { unit: "minutes", hint: "First find how many joules the water needs. Then ask how many seconds it takes to deliver them." },
        solution: [`The water needs ${num(m)} × ${d} × 4,200 = ${num(m * WATER * d)} J.`, `It gets ${num(P)} J each second, so it takes ${num(m * WATER * d)} ÷ ${num(P)} = ${num(t * 60)} seconds.`, `${num(t * 60)} ÷ 60 = ${num(t)} minutes.`],
        sense: "In real life it takes a little longer, because the pot and the air warm up too.",
        proof: () => { let warm = 0, s = 0; const dt = t / 50; while (warm < d - (P * dt) / (m * WATER) / 2) { warm += (P * dt) / (m * WATER); s += dt; } return s / 60; },
      };
    },
    () => {
      const [snack, F] = r.pick([["a candy bar", 1e6], ["a banana", 4e5], ["a peanut", 2.5e4], ["a slice of bread", 3e5], ["a spoonful of oil", 5e5]] as const), m = r.pick([1, 2, 4, 5, 10]), d = F / (m * WATER);
      if (d < 0.5 || d > 78) return null;
      return {
        question: `${capital(snack)} holds about ${num(F)} J. You burn it completely under ${m} kg of water, and all the heat goes into the water. By how many degrees does the water warm up? 1 kg takes 4,200 J for each degree.`,
        right: { value: d, why: `One degree takes ${m} × 4,200 = ${num(m * WATER)} J for this much water, and ${num(F)} ÷ ${num(m * WATER)} = ${num(d)}.` },
        wrong: [
          { value: F / WATER, why: `That would be right for 1 kg. Here you have ${m} kg to warm.`, mistake: "left-out", work: [`${num(F)} ÷ 4,200 = ${num(F / WATER)}`] },
          { value: (F * m) / WATER, why: "You multiplied by the mass. But more water warms up less.", mistake: "upside-down", work: [`${num(F)} × ${m} ÷ 4,200 = ${num((F * m) / WATER)}`] },
          { value: m * WATER, why: "That's how many joules one degree takes for all the water. Now ask how many degrees you can get.", mistake: "stopped-early", work: [`${m} × 4,200 = ${num(m * WATER)}`] },
        ],
        typed: { unit: "°C", hint: "How many joules does one degree take for all the water?" },
        solution: [`One degree takes 4,200 J for each kilogram, so it's ${num(m * WATER)} J for ${m} kg.`, `Now ask how many times that fits into ${num(F)} J.`, `${num(F)} ÷ ${num(m * WATER)} = ${num(d)} degrees.`],
        sense: "This is how the energy in food really gets measured: you burn it and see how much it warms up some water.",
        proof: () => { let left = F, t = 0; while (left >= m * WATER) { left -= m * WATER; t++; } return t + left / (m * WATER); },
      };
    },
  ]);
  return oneOf(r, [
    () => {
      const [lamp, powers, f, color] = r.pick([["A green laser pointer", [0.001, 0.002, 0.003, 0.005], 5.6e14, "green"], ["A red laser pointer", [0.001, 0.002, 0.003, 0.005], 4.5e14, "red"], ["A small blue lamp", [0.2, 0.5, 1, 2], 6.4e14, "blue"], ["A yellow street light", [20, 30, 40, 60], 5.1e14, "yellow"], ["A radio station", [5e3, 1e4, 5e4, 1e5], 1e8, "radio"], ["A cell phone", [0.1, 0.2, 0.5, 1], 9e8, "radio"], ["A microwave oven", [600, 700, 800, 900], 2.45e9, "radio"]] as const), Pk = r.pick(powers), e = H_PLANCK * f, n = Pk / e, power = Math.floor(Math.log10(n) + 1e-9), front = n / 10 ** power;
      return {
        question: `${lamp} sends out ${num(Pk)} J each second, as ${color === "radio" ? "radio waves" : `${color} light`} with a frequency of ${num(f)} per second. The energy comes in packets called photons, each with E = h f, where h = 6.6 × 10⁻³⁴. How many photons does it send out each second? Count in units of 10${raised(power)}.`,
        right: { value: front, why: `One photon has 6.6 × 10⁻³⁴ × ${num(f)} = ${num(e)} J, and ${num(Pk)} ÷ (${num(e)}) = ${num(n)}.` },
        wrong: [
          { value: round(e, 3) * 10 ** -Math.floor(Math.log10(e)), why: "Those are the digits of the energy of a single photon. Now ask how many photons make up the total.", mistake: "stopped-early", work: [`6.6 × 10⁻³⁴ × ${num(f)} = ${num(e)} J`] },
          { value: front * 10, why: "You lost a power of ten. When you divide by a small number, subtract the powers and keep track of their signs.", mistake: "lost-unit" },
          { value: 10 / front, why: "You divided the wrong way around. You want to know how many times one photon fits into the energy of one second.", mistake: "upside-down", work: [`${num(e)} ÷ ${num(Pk)} = ${num(1 / n)}`] },
        ],
        typed: { unit: `× 10${raised(power)}`, hint: "First find the energy of a single photon. How many times does that fit into the energy of one second?" },
        solution: [`One photon: E = h f = 6.6 × 10⁻³⁴ × ${num(f)} = ${num(e)} J.`, `It sends out ${num(Pk)} J each second, so ask how many photons that makes.`, `${num(Pk)} ÷ (${num(e)}) = ${num(n)} photons each second.`, `In units of 10${raised(power)} that's ${num(front)}.`],
        sense: `There are so many of them that nobody notices single ones. ${color === "radio" ? "The waves seem" : "The light seems"} to flow smoothly.`,
        proof: () => solve((x) => x * 10 ** power * H_PLANCK * f - Pk, 0, 20),
      };
    },
    () => {
      const [a, b, m] = r.pick([["An electron", "positron", 9.1e-31], ["A proton", "antiproton", 1.67e-27], ["A muon, a heavy cousin of the electron,", "antimuon", 1.88e-28]] as const), ask = r.pick(["one", "both"] as const), pairs = r.pick([1, 1, 2, 5, 10, 100, 1000]), M = ask === "one" ? m : 2 * m * pairs, E = M * C2, power = Math.floor(Math.log10(E) + 1e-9), front = E / 10 ** power, unit = `10${raised(power)}`;
      // Only electrons and positrons at rest give two equal flashes as a rule. Protons give a spray of lighter particles.
      if (ask === "one" && (pairs !== 1 || m !== 9.1e-31)) return null;
      return {
        question: ask === "one" ? `${a} and its opposite, the ${b}, meet almost at rest. Both of them disappear, and two equal flashes of light fly apart. Each particle has a mass of ${num(m)} kg, and c² is 9 × 10¹⁶. How much energy does one flash have? Count in units of ${unit} J.`
          : `${pairs === 1 ? `${a} and its opposite, the ${b}, meet almost at rest, and both of them disappear` : `${num(pairs)} pairs of particles meet almost at rest, and all of them disappear. Each pair is ${a.charAt(0).toLowerCase()}${a.slice(1)} and its opposite, the ${b}`}. Each particle has a mass of ${num(m)} kg, and c² is 9 × 10¹⁶. How much energy comes out altogether, as light${m > 1e-30 ? " and lighter particles" : ""}? Count in units of ${unit} J.`,
        right: { value: front, why: ask === "one" ? `Together they have 2 m c², shared by two flashes. So each flash gets m c² = ${num(m)} × 9 × 10¹⁶ = ${num(E)} J.` : `The mass that disappears is ${num(M)} kg, and ${num(M)} × 9 × 10¹⁶ = ${num(E)} J.` },
        wrong: [
          ask === "one" ? { value: 2 * front, why: "That's the energy of both flashes together. They share it evenly.", mistake: "stopped-early", work: [`2 × ${num(m)} × 9 × 10¹⁶ = ${num(2 * E)} J`] } : { value: front / 2, why: "You only counted one particle of each pair. Both of them disappear, so both count.", mistake: "left-out", work: [`${num(M / 2)} × 9 × 10¹⁶ = ${num(E / 2)} J`] },
          ask === "one" ? { value: front / 2, why: "You split the energy of one particle in half. But there are two particles for the two flashes.", mistake: "left-out", work: [`${num(m)} × 9 × 10¹⁶ ÷ 2 = ${num(E / 2)} J`] } : { value: front / 4, why: "You used ½ m v² with the speed of light, and for only one particle. Mass at rest counts as m c², without the ½.", mistake: "left-out", work: [`½ × ${num(M / 2)} × 9 × 10¹⁶ = ${num(E / 4)} J`] },
          { value: front * 10, why: `You lost a power of ten. The mass brings 10${raised(Math.floor(Math.log10(M) + 1e-9))} and c² brings 10¹⁶. Add the two powers with their signs, and watch for an extra ten when you multiply the digits.`, mistake: "lost-unit" },
        ],
        typed: { unit: `× ${unit} J`, hint: "How much mass has disappeared in the end? Each kilogram of it is worth 9 × 10¹⁶ J." },
        solution: ask === "one" ? ["Before, there are two particles at rest, each with m c². After, there's only light, and it has the same total.", `Two equal flashes share 2 m c², so each one gets m c².`, `${num(m)} × 9 × 10¹⁶ = ${num(E)} J.`] : ["Before, there are only particles at rest, each with m c². Whatever comes out has the same total, whether it's light or lighter particles.", `The mass that disappears: ${pairs === 1 ? "" : `${num(pairs)} × `}2 × ${num(m)} = ${num(M)} kg.`, `${num(M)} × 9 × 10¹⁶ = ${num(E)} J.`],
        sense: "It's a tiny number, because the particles are tiny. But for the same mass, you can't get more energy out of anything.",
        proof: () => solve((x) => (x * 10 ** power * (ask === "one" ? 2 : 1)) / (ask === "one" ? 2 : 2 * pairs) / C2 / m - 1, 0, 20),
      };
    },
    () => {
      const m = r.pick([1, 2, 5, 10, 20, 100]), E = m * 0.007 * C2, homes = E / 4e10;
      return {
        question: `In the Sun hydrogen turns into helium, and 0.7% of its mass leaves as energy. Suppose we could do that with ${m} kg of hydrogen. How many homes could it supply for a year, if a home uses 4 × 10¹⁰ J a year? Use E = m c² with c = 3 × 10⁸ m/s.`,
        right: { value: homes, why: `0.7% of ${m} kg is ${num(m * 0.007)} kg. That gives ${num(E)} J, and dividing by 4 × 10¹⁰ gives ${num(homes)}.` },
        wrong: [
          { value: homes / 0.007, why: "You turned all of the hydrogen into energy. Most of it is still there afterward, as helium.", mistake: "left-out", work: [`${m} × 9 × 10¹⁶ = ${num(m * C2)} J`, `${num(m * C2)} ÷ (4 × 10¹⁰) = ${num(homes / 0.007)}`] },
          { value: homes * 100, why: "0.7% isn't 0.7. It's 0.7 of a hundredth, so 0.007.", mistake: "lost-unit", work: [`${m} × 0.7 = ${num(m * 0.7)} kg`, `${num(m * 0.7)} × 9 × 10¹⁶ ÷ (4 × 10¹⁰) = ${num(homes * 100)}`] },
          { value: homes / 3e8, why: "The speed of light wasn't squared.", mistake: "forgot-square", work: [`${num(m * 0.007)} × 3 × 10⁸ = ${num(m * 0.007 * 3e8)} J`, `${num(m * 0.007 * 3e8)} ÷ (4 × 10¹⁰) = ${num(homes / 3e8)}`] },
        ],
        typed: { unit: "homes", hint: "How many kilograms are really gone afterward? Only those go into m c²." },
        solution: [`Only 0.7% of the mass disappears: ${m} × 0.007 = ${num(m * 0.007)} kg.`, `c² is 9 × 10¹⁶, so E = m c² gives ${num(m * 0.007)} × 9 × 10¹⁶ = ${num(E)} J.`, `Each home needs 4 × 10¹⁰ J: ${num(E)} ÷ (4 × 10¹⁰) = ${num(homes)} homes.`],
        sense: "To get that much energy from coal, you'd have to burn more than ten million times as much mass.",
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
        ["a proton turns into a positron (charge +1) and a flash of light", "The charge works out: +1 before and +1 after", "protons and neutrons, which go from 1 to 0, and leptons too", "A positron is an antilepton, not a baryon. So the baryons go from 1 to 0, and the leptons go from 0 to −1."],
        ["a neutron turns into a proton (+1) and an electron (−1), and nothing else", "The charge works out: 0 before, +1 − 1 = 0 after", "leptons, which would go from 0 to 1", "The electron counts as one lepton. An antineutrino has to come out too, because it counts as minus one."],
        ["an electron (−1) meets a proton (+1), and nothing but light is left", "The charge works out: −1 + 1 = 0 before and 0 after", "protons and neutrons, which go from 1 to 0, and leptons too", "That's lucky for us, because every hydrogen atom is made of a pair like this."],
        ["two neutrons turn into nothing but light", "The charge works out: 0 before and 0 after", "protons and neutrons, which would go from 2 to 0", "A neutron and an antineutron can do it, because the antineutron counts as minus one."],
      ] as const);
      return {
        question: `Somebody suggests that ${change}. There would be enough energy for it, but nobody has ever seen it happen. Which count doesn't come out even?`,
        right: [capital(broken), how],
        wrong: [
          ["The charge", `${fits}. The trouble has to be somewhere else.`, "left-out"],
          ["None. If there's enough energy, it has to happen now and then", "Energy is only one of the accounts, and every one of them has to come out even.", "only-one-law"],
        ],
        solution: [`Go through the accounts one at a time. ${fits}.`, "There's enough energy, as the question says.", "Now count the baryons, which are protons and neutrons, and the leptons, such as electrons and neutrinos. An antiparticle counts as minus one.", `Here's the trouble: ${broken}.`],
        sense: "If only energy and charge had to work out, the atoms around us would have turned into light long ago.",
        because: "People have watched huge amounts of matter for many years, and these counts have never changed in any of it.",
      };
    },
  ],
};
/** Rows of decays as they go on in rocks: start, end, and how many helium nuclei and electrons fly out on the way. */
const CHAINS = [["uranium", 92, 238, "lead", 8, 6], ["uranium", 92, 235, "lead", 7, 4], ["thorium", 90, 232, "lead", 6, 4], ["uranium", 92, 238, "radium", 3, 2], ["uranium", 92, 238, "radon", 4, 2], ["radium", 88, 226, "lead", 5, 4], ["thorium", 90, 232, "radon", 3, 2]] as const;
const makeChain = (r: Random): Made => {
  const [from, Z, A, to, he, el] = r.pick(CHAINS), Z2 = Z - 2 * he + el, A2 = A - 4 * he, all = "protons and neutrons together";
  const sense = "This is going on in the rocks under your feet all the time, and it helps keep the inside of the Earth hot.";
  if (r.chance(0.5)) return {
    question: `A nucleus of ${from} has ${Z} protons, and ${A} ${all}. Step by step it turns into ${to}. On the way it throws out ${he} helium nuclei, each with 2 protons and 2 neutrons, and ${el} electrons, each with an antineutrino that has no charge. How many protons does the nucleus of ${to} have?`,
    right: { value: Z2, why: `The helium nuclei carry away ${2 * he} positive charges, and the electrons carry away ${el} negative ones: ${Z} − ${2 * he} + ${el} = ${Z2}.` },
    wrong: [
      { value: Z - 2 * he, why: `You left out the electrons. Each one carries away a charge of −1, and in return a neutron in the nucleus has become a proton.`, mistake: "left-out", work: [`${Z} − ${2 * he} = ${Z - 2 * he}`] },
      { value: Z - 2 * he - el, why: "You subtracted the electrons. But losing something negative makes the rest more positive.", mistake: "upside-down", work: [`${Z} − ${2 * he} − ${el} = ${Z - 2 * he - el}`] },
      { value: A2, why: `That's the number of ${all}. The question asks for just the protons.`, mistake: "stopped-early", work: [`${A} − 4 × ${he} = ${A2}`] },
    ],
    typed: { unit: "protons", hint: "Follow the charge. How much leaves with the helium nuclei, and how much with the electrons? Watch the signs." },
    solution: [`Follow the charge. Before, it's +${Z}.`, `${he} helium nuclei with +2 each carry away +${2 * he}. That alone would leave +${Z - 2 * he}.`, `The ${el} electrons carry away −${el}. For the total to stay +${Z}, the nucleus must have ${el} more: +${Z2}.`, `So ${to} has ${Z2} protons. Check: ${Z2} + ${2 * he} − ${el} = ${Z}.`],
    sense,
    proof: () => { let inside = Z as number; for (let i = 0; i < he; i++) for (let p = 0; p < 2; p++) inside--; for (let i = 0; i < el; i++) inside++; return inside; },
  };
  return {
    question: `A nucleus of ${from} has ${Z} protons, and ${A} ${all}. Step by step it turns into ${to}, with ${Z2} protons, or ${A2} counting the neutrons too. Only two things fly out on the way: helium nuclei, with 2 protons and 2 neutrons each, and electrons, each with an antineutrino that has no charge. How many electrons fly out?`,
    right: { value: el, why: `${A} − ${A2} = ${A - A2} are gone, so ${he} helium nuclei flew out. They took ${2 * he} protons, which would leave ${Z - 2 * he}. But there are ${Z2}, so ${el} neutrons have become protons.` },
    wrong: [
      { value: Z - Z2, why: `That's how much the number of protons went down overall. The helium nuclei took ${2 * he}, and the electrons explain the difference.`, mistake: "stopped-early", work: [`${Z} − ${Z2} = ${Z - Z2}`] },
      { value: he, why: "That's the number of helium nuclei. Electrons aren't protons or neutrons, so this count can't tell you about them. Now use the charge.", mistake: "stopped-early", work: [`(${A} − ${A2}) ÷ 4 = ${he}`] },
      { value: 2 * he, why: "That's how many protons the helium nuclei took with them. Compare it with how many are really missing.", mistake: "left-out", work: [`2 × ${he} = ${2 * he}`] },
    ],
    typed: { unit: "electrons", hint: `Use two counts, one after the other. The ${all} tell you how many helium nuclei there were, and then the charge tells you about the electrons.` },
    solution: [`First count the ${all}. Electrons aren't in that count, so only helium lowers it: ${A} − ${A2} = ${A - A2}, and ${A - A2} ÷ 4 = ${he} helium nuclei.`, `Now the charge. ${he} helium nuclei take away ${2 * he} protons: ${Z} − ${2 * he} = ${Z - 2 * he}.`, `But ${to} has ${Z2} protons, ${el} more than that.`, `Each electron that flies out leaves one more proton behind, so there were ${el} electrons.`],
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
      question: `${what[0]} with a charge of ${signed(start)} ${what[1]}. Two of them have charges of ${signed(a)} and ${signed(b)}. What is the charge of the third?`,
      right: { text: signed(c), value: c, why: `The charge was ${signed(start)} before, so the three together have to make ${signed(start)}. ${signed(a)} and ${signed(b)} make ${signed(a + b)}, and adding ${signed(c)} makes it work.` },
      wrong: [
        ...(start !== 0 ? [{ text: signed(-a - b), value: -a - b, why: `Then the three together would make 0. But the charge was ${signed(start)} at the start.`, mistake: "left-out", work: [`${signed(a)} and ${signed(b)} make ${a + b === 0 ? "0 already, so nothing is missing" : `${signed(a + b)}, so ${signed(-a - b)} to cancel it`}`] }] : []),
        { text: signed(-a), value: -a, why: `You only looked at the piece with ${signed(a)}. All three count together.`, mistake: "left-out" },
        { text: signed(c + other), value: c + other, why: `Add them up: ${signed(a)}, ${signed(b)} and ${signed(c + other)} make ${signed(start + other)}, not ${signed(start)}.`, mistake: "upside-down" },
        { text: "It can be anything, because only energy is fixed", value: "any", why: "Charge has its own law, and the total has never changed in any experiment.", mistake: "only-one-law" },
      ],
      solution: [`The charge was ${signed(start)} before, so it has to add up to ${signed(start)} afterward too.`, `The two known pieces make ${signed(a + b)} together.`, `Getting from ${signed(a + b)} to ${signed(start)} takes ${signed(c)}, and that's the third piece.`],
      sense: `Check: ${[a, b, c].map(signed).join(", ")} add up to ${signed(start)}.`,
      proof: () => { for (let q = -9; q <= 9; q++) if (a + b + q === start) return q; return NaN; },
    };
  }
  if (level === 2) return oneOf(r, [
    () => {
      const [from, Z, A, to] = r.pick(PARENTS), ask = r.pick(["all", "protons"] as const), right = ask === "all" ? A - 4 : Z - 2, start = ask === "all" ? A : Z, part = ask === "all" ? 4 : 2;
      return {
        question: `A nucleus of ${from} has ${Z} protons, and ${A} protons and neutrons together. It throws out a helium nucleus, with 2 protons and 2 neutrons, and turns into ${to}. ${ask === "all" ? `How many protons and neutrons together does the ${to} nucleus have?` : `How many protons does the ${to} nucleus have?`}`,
        right: { text: `${right}`, value: `${right}`, why: `None are made and none vanish: ${start} before, so ${right} + ${part} after.` },
        wrong: [
          { text: `${start}`, value: `${start}`, why: `The helium nucleus took ${part} of them with it.`, mistake: "left-out" },
          { text: `${start - part / 2}`, value: `${start - part / 2}`, why: `You only counted half of what left. The helium nucleus has ${ask === "all" ? "2 protons and 2 neutrons, which makes 4" : "2 protons"}.`, mistake: "left-out", work: [`${start} − ${part / 2} = ${start - part / 2}`] },
          { text: `${start + part}`, value: `${start + part}`, why: "You added. But what flies away has to come from the nucleus.", mistake: "upside-down", work: [`${start} + ${part} = ${start + part}`] },
          { text: "You can't say, because only the energy is fixed", value: "any", why: "The number of protons and neutrons has its own law, and nobody has ever seen it fail.", mistake: "only-one-law" },
        ],
        solution: [`There were ${start} before.`, `${part} fly away with the helium nucleus.`, `The rest has to be in the new nucleus: ${start} − ${part} = ${right}.`],
        sense: "The helium in balloons comes from nuclei like this, deep in the rocks of the Earth.",
        proof: () => { let n = 0; while (n + part < start) n++; return `${n}`; },
      };
    },
    () => {
      const [from, Z, A, to] = r.pick(BETA), ask = r.pick(["protons", "all"] as const), right = ask === "protons" ? Z + 1 : A;
      return {
        question: `A nucleus of ${from} has ${Z} protons and ${A - Z} neutrons. It throws out an electron (charge −1) and an antineutrino without charge, and turns into ${to}. How many ${ask === "protons" ? "protons" : "protons and neutrons together"} does the ${to} nucleus have?`,
        right: { text: `${right}`, value: `${right}`, why: ask === "protons" ? `The charge was +${Z} before. Now there's −1 outside, so there has to be +${Z + 1} inside.` : `It's the number of protons and neutrons together that stays the same: ${Z} + ${A - Z} = ${A}. The electron isn't part of that count.` },
        wrong: ask === "protons" ? [
          { text: `${Z - 1}`, value: `${Z - 1}`, why: "The electron carries away minus one. Losing something negative makes the rest more positive.", mistake: "upside-down", work: [`${Z} − 1 = ${Z - 1}`] },
          { text: `${Z}`, value: `${Z}`, why: `Then the charge would be +${Z} − 1 = +${Z - 1} in total, and before it was +${Z}.`, mistake: "left-out" },
          { text: "You can't say, because only the energy is fixed", value: "any", why: "The charge is fixed too, and here it gives you the answer.", mistake: "only-one-law" },
        ] : [
          { text: `${A - 1}`, value: `${A - 1}`, why: "The electron isn't a proton or a neutron, so losing it doesn't change this count.", mistake: "left-out", work: [`${A} − 1 = ${A - 1}`] },
          { text: `${A + 1}`, value: `${A + 1}`, why: "There's one more proton, but there's also one fewer neutron.", mistake: "left-out", work: [`${A} + 1 = ${A + 1}`] },
          { text: "You can't say, because only the energy is fixed", value: "any", why: "The number of protons and neutrons together is fixed too.", mistake: "only-one-law" },
        ],
        solution: ask === "protons" ? [`Charge before: +${Z}.`, "Charge that flies away: −1 with the electron, and 0 with the antineutrino.", `The new nucleus has to have +${Z + 1}, because +${Z + 1} − 1 = +${Z}. So it has ${Z + 1} protons, and a neutron must have become a proton.`] : [`Before, there are ${Z} + ${A - Z} = ${A} protons and neutrons.`, "The electron and the antineutrino belong to a different family, the leptons.", `So the count stays at ${A}. Inside, one neutron has become a proton.`],
        sense: "That's how you get a different element even though no protons or neutrons broke off the nucleus.",
        proof: () => { for (let n = 0; n < 400; n++) if (ask === "protons" ? n - 1 === Z : n === Z + 1 + (A - Z - 1)) return `${n}`; return "none"; },
      };
    },
  ]);
  if (r.chance(0.35)) return fromCases({ ...countCases })(r, 3);
  if (r.chance(0.5)) return makeChain(r);
  const [one, A1, two, A2] = r.pick(SPLITS), n = 236 - A1 - A2, kind = r.pick(["neutrons", "piece"] as const), k = r.pick([1, 10, 50, 200, 500]);
  if (kind === "neutrons") return {
    question: `A neutron hits a uranium nucleus that has 235 protons and neutrons. The nucleus splits into ${one} with ${A1} of them and ${two} with ${A2}, and some single neutrons fly out. ${k === 1 ? "How many single neutrons are there?" : `How many single neutrons fly out of ${k} splits like this altogether?`}`,
    right: { value: n * k, why: `Before, there are 235 + 1 = 236. The two pieces have ${A1} + ${A2} = ${A1 + A2}, so ${n} ${n === 1 ? "is" : "are"} left over${k === 1 ? "" : `, and ${num(n * k)} in ${k} splits`}.` },
    wrong: [
      { value: (n - 1) * k, why: "You left out the neutron that came in. It has to be counted too.", mistake: "left-out", work: [`235 − ${A1} − ${A2} = ${n - 1}${k === 1 ? "" : `, and ${n - 1} × ${k} = ${num((n - 1) * k)}`}`] },
      { value: (A1 + A2) * k, why: "That's how many are in the two large pieces. The question asks for the ones left over.", mistake: "stopped-early", work: [`${A1} + ${A2} = ${A1 + A2}${k === 1 ? "" : `, and ${A1 + A2} × ${k} = ${num((A1 + A2) * k)}`}`] },
      ...(k > 1 ? [{ value: n, why: `That's for one split. The question is about ${k}.`, mistake: "stopped-early" }] : []),
    ],
    typed: { unit: "neutrons", hint: "Count everything before, including the neutron that comes in. The same number has to be there afterward." },
    solution: ["Before: 235 in the uranium and 1 neutron, which makes 236.", `After: ${A1} + ${A2} = ${A1 + A2} in the two pieces.`, `The rest are single neutrons: 236 − ${A1 + A2} = ${n}${k === 1 ? "." : ` for each split.`}`, ...(k === 1 ? [] : [`For ${k} splits: ${k} × ${n} = ${num(n * k)}.`])],
    sense: "Each of them can split another nucleus, and that's how a chain reaction grows.",
    proof: () => { let loose = 0; for (let i = 0; i < k; i++) { let left = 236; for (const piece of [A1, A2]) for (let j = 0; j < piece; j++) left--; loose += left; } return loose; },
  };
  return {
    question: `A neutron hits a uranium nucleus that has 235 protons and neutrons, and the nucleus splits. Out come ${one}, with ${A1} of them, ${n} single neutrons, and a piece of ${two}. How many protons and neutrons are in the ${two}?`,
    right: { text: `${A2}`, value: `${A2}`, why: `Start with 236, take away ${A1} and ${n}, and ${A2} are left.` },
    wrong: [
      { text: `${A2 - 1}`, value: `${A2 - 1}`, why: "You left out the neutron that came in at the start. There are 236, not 235.", mistake: "left-out", work: [`235 − ${A1} − ${n} = ${A2 - 1}`] },
      { text: `${236 - A1}`, value: `${236 - A1}`, why: `You left out the ${n} single neutrons that flew away.`, mistake: "left-out", work: [`236 − ${A1} = ${236 - A1}`] },
      { text: "It can be any number, because only the energy is fixed", value: "any", why: "Protons and neutrons have a counting law of their own, and none of them can just vanish.", mistake: "only-one-law" },
    ],
    solution: ["Before: 235 + 1 = 236, including the neutron that comes in.", `After, we know about ${A1} in the ${one} and ${n} single ones, which makes ${A1 + n}.`, `The ${two} has the rest: 236 − ${A1 + n} = ${A2}.`],
    sense: "The masses don't add up quite so neatly. A little mass is missing, and that's the energy a nuclear power plant runs on.",
    proof: () => { let left = 236; for (let j = 0; j < A1; j++) left--; for (let j = 0; j < n; j++) left--; return `${left}`; },
  };
};

const spreadCases: Record<Level, ((r: Random) => Case)[]> = {
  1: [
    (r) => {
      const [story, was, now] = r.pick([
        ["A phone plays music in a closed, well insulated room until its battery is dead", "in the battery", "the air and the walls"],
        ["A candle burns down in a closed, well insulated room", "in the wax and the oxygen", "the air and the walls"],
        ["A toy train runs in a closed, well insulated room until its spring has unwound", "in the spring", "the rails and the air"],
        ["A cup of hot tea sits in a closed, well insulated room until it's as warm as the room", "in the tea", "the whole room"],
      ] as const);
      return {
        question: `${story}. What is true afterward?`,
        right: ["It's all still there, but too spread out to be much use", `First it was all together ${was}. Now it's a little warmth everywhere in ${now}.`],
        wrong: [
          ["There is less energy in the room", "Nothing left the room. The energy only moved from one place to many.", "used-up"],
          ["It's all still there, so you could gather it up and use it again", "It's true that it's all still there. But nobody can gather up warmth that's the same everywhere.", "still-usable"],
          [`The energy is still ${was}, but you can't get at it`, "It really did leave. You'll find it in the warmth of the room.", "energy-is-stuff"],
        ],
        solution: ["Nothing crosses the walls, so the total hasn't changed.", `Before, the energy was all together ${was}.`, `Now it's heat, spread thinly over ${now}.`, "All of it is still there, but you can hardly use any of it."],
        sense: "That's what we really mean by \"using energy\": letting it spread out.",
        because: "To run the whole thing backward, a million million million atoms would all have to push the same way at the same moment. Nobody has ever seen that.",
      };
    },
    (r) => {
      const [a, b] = r.pick([["1 kg of water at 100 °C and 1 kg at 0 °C", "2 kg of water at 50 °C"], ["a hot stone and a cold stone", "the same two stones when they're both lukewarm"], ["a room full of hot air next to a room full of cold air", "two rooms full of lukewarm air"]] as const), flip = r.chance(0.5), [x, y] = flip ? ["second", "first"] : ["first", "second"];
      return {
        question: `Compare ${flip ? b : a} with ${flip ? a : b}. The energy is the same in both cases. In which one could you still run a small machine?`,
        right: [`Only the ${x} one, because heat can still flow there`, "A machine like that runs on the flow of heat. If everything is equally warm, nothing flows."],
        wrong: [
          ["In both equally well, because the energy is the same", "The amount isn't what decides it. The heat also needs somewhere to go.", "still-usable"],
          ["In neither one, because heat is used-up energy", "Heat isn't energy that has been used up. As long as there's something colder nearby, some of it can do work.", "used-up"],
        ],
        solution: ["A machine that runs on heat needs a hot side and a cold side.", `The ${x} case has both. Heat flows across, and some of it can be turned into work.`, `In the ${y} case everything is equally warm, so nothing flows and the machine stands still.`],
        sense: "Once you mix the two, the chance is gone, even though not a single joule is missing.",
        because: `If you just wait, the ${x} turns into the ${y} all by itself. The ${y} never turns back into the ${x}.`,
      };
    },
  ],
  2: [
    (r) => {
      const [who, source] = r.pick([["A ship", "scoops up sea water, takes the heat out of it, and throws ice overboard"], ["A car", "takes its energy from the heat of the air and leaves cold air behind"], ["A house", "runs its lamps on the heat of its own walls"]] as const);
      return {
        question: `An inventor has a plan: ${who.toLowerCase()} ${source}. It needs no fuel, and it wouldn't break the law of energy. So why won't it work?`,
        right: ["There's nothing colder for the heat to flow to", "Heat only does work on its way to a colder place. Here everything is equally warm, so it stays where it is."],
        wrong: [
          ["It would work, but nobody has built it well enough yet", "Many people have tried. The energy is there, but without a colder place, no design can get it out.", "still-usable"],
          ["That heat is energy that has already been used up", "Energy is never used up. The heat is there, and there's a huge amount of it: more than ten million joules in the air of a single room, and far more in the sea.", "used-up"],
        ],
        solution: ["First, is there enough energy? Yes, far more than enough.", "Second, can it do work? For that, heat has to flow from a warm place to a colder one.", "Everything around it is at the same temperature, so nothing flows by itself.", "That's a second law, separate from the law of energy, and it says no."],
        sense: "If there is something colder, it does work. A few experimental power plants run on warm sea water from the surface and cold water from deep down.",
        because: "If you could do it, you could run a refrigerator on it and make hot things hotter and cold things colder for free. Nobody has ever seen that.",
      };
    },
    (r) => {
      const [what, how] = r.pick([["the lights in an empty room", "The electricity turned into light and then into a little warmth in the walls"], ["the engine of a parked car", "The gasoline turned into warm air in the street"], ["a running hot water tap", "The hot water mixed with cold water in the drain"]] as const);
      return {
        question: `A child asks: "If energy is never lost, why should I turn off ${what}?" What's a good answer?`,
        right: ["Because it turns into heat that nobody can use", `${how}. It's all still there, but nobody can do anything with it.`],
        wrong: [
          ["Because otherwise the energy is destroyed and gone forever", "It isn't destroyed. The child is right about that. But it becomes useless.", "used-up"],
          ["You don't really have to, because none of it is lost", "The energy is still there, but in practice nobody can gather it up again.", "still-usable"],
        ],
        solution: ["The child is right that the total stays the same.", "But some energy can still do something, like the energy in a battery, in fuel or in water behind a dam.", "And some has spread out into slightly warmer air, where it can't do much anymore.", "It's the first kind that we try to save."],
        sense: "We aren't running out of energy. What we can run out of is energy that hasn't spread out yet.",
        because: "You pay the power company for electricity. Nobody would pay a cent for the same number of joules in lukewarm air.",
      };
    },
    (r) => {
      const [store, how] = r.pick([["in a charged battery", "A battery can turn a motor."], ["in the water of a mountain lake", "The water can run down and turn a wheel."], ["in a wound-up spring", "The spring can turn an axle as it unwinds."], ["in a can of gasoline", "Gasoline burns much hotter than anything around it, so its heat can flow and drive an engine."]] as const), [lukewarm, short] = r.pick([["the lukewarm water of a tub, in a room that is just as warm", "the tub"], ["the still air of a room", "the air"], ["a stone floor, as warm as the air above it", "the floor"]] as const);
      return {
        question: `Suppose you have the same number of joules twice, once ${store} and once as heat in ${lukewarm}. You want a machine to lift a heavy box. Which of the two can run it?`,
        right: ["Only the first, where the energy is still together", `${how} Nothing around is colder than ${short}, so that heat has nowhere to flow.`],
        wrong: [
          ["Both equally well, because joules are joules", "If you're just counting, they're the same. For doing work, it matters how spread out they are.", "still-usable"],
          ["Only the second, because heat is what drives engines", `Heat only drives an engine on its way to something colder, and nothing around is colder than ${short}.`, "still-usable"],
        ],
        solution: ["First, how much is there? The same amount in both.", "Second, how spread out is it? In the first it's all together, and it can still flow somewhere.", "In the second it's a little jiggling in very many atoms, and everything around is equally warm.", "So only the first can lift the box."],
        sense: "That's why we pay for the first kind and never even think about the other.",
        because: "You can use the first to warm the second. Nobody has ever seen it go the other way by itself.",
      };
    },
    (r) => {
      const [good, old] = r.pick([["An electric car", "a car with ordinary brakes"], ["A new electric train", "an old train with brake pads"], ["An electric bus", "a bus with ordinary brakes"], ["An electric scooter", "a kick scooter with a foot brake"]] as const);
      return {
        question: `${good} brakes with its motor, which works as a generator and charges the battery. Next to it, ${old} stops from the same speed, and there something gets hot. How do the two compare?`,
        right: ["Neither loses energy, but only the battery's can be used again", "In both cases the energy of motion goes somewhere. In the battery it stays together, but as heat it drifts off into the air."],
        wrong: [
          ["The second one destroys its energy, and the first one saves it", "The hot parts have it. Nothing was destroyed, it only became heat.", "used-up"],
          ["They're the same, because the heat can drive the wheels again later", "The hot parts soon cool down, and then the heat is spread over everything around them. Nobody can gather that up.", "still-usable"],
        ],
        solution: ["Before braking, both have their energy of motion, ½ m v².", "In the first, a good part of it goes back into the battery, and some becomes heat.", "In the second, all of it becomes heat where things rub.", "If you count everything, nothing is missing in either one. But only the battery can turn the wheels again."],
        sense: "If you stop often, as in city traffic, this makes a real difference.",
        because: "Think about starting up again. The first can do part of it with the energy it saved while braking. The second needs new energy for all of it, however hot its brakes are.",
      };
    },
  ],
  3: [
    (r) => r.pick<Case>([
      {
        question: "The Earth sends about as much energy out into space as it gets from the Sun. If nothing stays here, what do we need the sunlight for?",
        right: ["It comes in gathered and leaves spread out", "It arrives as sunlight from something very hot and leaves as faint heat rays. The amount is the same, but life and wind run on the difference."],
        wrong: [
          ["The Earth uses up the energy, and what goes out is something else", "The same number of joules goes out as came in. Nothing gets used up along the way.", "used-up"],
          ["The amounts can't be equal, or nothing could happen here", "They're very nearly equal. If more came in than went out, the Earth would keep getting hotter.", "used-up"],
        ],
        solution: ["The total hardly changes, because as much goes out as comes in.", "Sunlight comes from a very hot place, and its energy comes in fairly few, large packets.", "The Earth's heat rays carry the same energy in many more small packets, sent out in all directions.", "In between, the energy spreads out, and on the way it lifts water, drives the wind and grows plants."],
        sense: "For each packet that comes in, about twenty go out.",
        because: "If the whole sky were as warm as the ground and sent us the same energy, nothing would grow, even though not a single joule would be missing.",
      },
      {
        question: "A power plant burns gas to make electricity, but more than a third of the heat ends up in a river or in the air. Could better engineers get rid of this loss?",
        right: ["No, because some of the heat has to flow into the cold", "The cold river is part of the machine. Without it the heat wouldn't flow, and nothing would turn."],
        wrong: [
          ["Yes, with enough care all of the heat could become electricity", "Good engineering gets it closer to a limit, but that limit is well below 100%. It depends on how hot and how cold the two sides are.", "still-usable"],
          ["Yes, because this part is only lost through friction", "Friction only takes a small part. Even without any friction, some heat would have to flow into the cold.", "still-usable"],
        ],
        solution: ["The burning gas gives us heat at a high temperature.", "Heat only does work on its way from hot to cold, just as water only does work on its way down.", "So some of it has to arrive at the cold side, and that's what the river takes.", "Better engineers can make the hot side hotter, but they can't do without the cold side."],
        sense: "The best plants turn about 60% of the heat into electricity. Some also use the rest to heat houses, which is a very good idea.",
        because: "Without the cold side, the plant would be like the ship that runs on the heat of the sea, and that has never worked.",
      },
    ]),
    (r) => {
      const k = r.pick([3, 4, 5]);
      return {
        question: `An electric heater turns 1 joule of electricity into 1 joule of heat. A heat pump takes 1 joule of electricity and brings ${k} joules of heat into the house. Does the heat pump break the law of energy?`,
        right: [`No, because the other ${k - 1} joules come from the air outside`, `${capital(["three", "four", "five"][k - 3])} joules go in and just as many come out. The electricity pays for moving heat from cold to warm, where it wouldn't go by itself.`],
        wrong: [
          ["Yes, because more comes out than goes in", "That's only true if you just count the wire. Look at everything that crosses the edge of the box, because heat comes in from outside too.", "left-out"],
          ["No, because a well built machine can make more out of the same energy", "No machine makes energy, however well it's built. This one gets it from somewhere else.", "clever-machine"],
        ],
        solution: ["Draw a box around the heat pump and count what crosses the edge.", `${k} joules of heat come out, into the house.`, `Only 1 joule goes in through the wire, so ${k - 1} more must come in somewhere.`, "They come from the air outside, which gets a little colder. Even cold air holds a lot of heat."],
        sense: "The part that stands outside really does blow out air that's colder than the air it takes in.",
        because: "If you wrapped up the outdoor part so that no air could get to it, the heat coming into the house would soon drop to what comes through the wire.",
      };
    },
    (r) => {
      const [film, lift, floor] = r.pick([
        ["a puddle on the floor pulling itself together, jumping up into a glass and coming to rest there", "the water would rise", "To lift the water"],
        ["a ball lying on the floor that starts to hop and bounces higher and higher into somebody's hand", "the ball would rise", "To lift the ball"],
        ["a sled standing at the bottom of a hill that starts to slide uphill by itself until it's at the top", "the sled would rise", "To push the sled"],
      ] as const);
      return {
        question: `A film shows ${film}. Not a single joule would be missing. How do you know the film is running backward?`,
        right: ["Because spread-out energy doesn't gather itself up again", "Billions of billions of atoms would have to push together at the same moment. The law of energy allows it, but it never happens."],
        wrong: [
          ["Because the energy wouldn't come out even", "It would. The heat in the ground is more than enough for it.", "left-out"],
          ["You can't know, because anything that keeps the energy the same can really happen", "Keeping the energy the same is only the first condition. Things also have to go toward being more spread out.", "still-usable"],
        ],
        solution: [`Count the energy: the ground would cool a little, and ${lift}. That comes out even.`, "So the law of energy has nothing against it.", `But heat is the random jiggling of very many atoms. ${floor}, all of them would have to push the same way.`, "That's so unlikely that nobody will ever see it, and there's a second law that says so."],
        sense: "The law of energy says what has to stay the same. It doesn't say which way things go.",
        because: "Play a film of a frictionless pendulum backward, and nobody can tell. But as soon as something spreads out, everybody can.",
      };
    },
  ],
};

const ideas: Idea[] = [
  {
    id: "one-total", name: "One total, many places", concept: true,
    spot: "Something seems to have lost or gained energy, and you're asked where it is, how much is missing, or what exactly stays the same.",
    teach: [
      "Think of a family that keeps its money at home. Some of it moves from a purse into a jar, from the jar into a coat pocket, and back again. If you only watch the jar, it keeps getting fuller and emptier. But if you count the purse, the jar and the pocket together, the total stays the same, as long as nobody brings money into the house or takes any out.",
      "Energy is a total like that, with one number for height, one for motion, one for a stretched spring, one for heat, and so on. Say a child sits at the top of a playground slide with 600 J of height and reaches the bottom with 350 J of motion. Then the other 250 J must be somewhere, and you know that before you've even looked. Ask the child, whose pants will be warm.",
      "Two things follow from this. If the count comes up short, you've missed a hiding place, or something got out through the wall. And you never need to know how it all happened, because before and after are enough.",
    ],
    see: {
      demo: { module: "incline", params: { angle: 35, mass: 5, staticFriction: 0.5, kineticFriction: 0.3 }, sliders: ["kineticFriction"] },
      guess: "This 5 kg block starts from rest with 141 J of height, counted from the bottom of the ramp, and slides 5 m down a ramp with friction. How many joules of motion will it have at the bottom? Guess, run it, and work it out from the final speed: ½ × 5 × speed × speed. Then set the sliding friction to 0.1 and do it again.",
      saw: "It gets to the bottom at 5.67 m/s, which is 80 J. So where are the other 61 J? The friction reads 12.1 N, and over 5 m that makes about 60 J, which is now heat. With 0.1 it arrives at 6.94 m/s, or about 120 J, and 4.0 N over 5 m makes 20 J of heat. The split changes, but apart from rounding the total is 141 J both times.",
    },
    plan: [
      "Draw a line around whatever you're looking at.",
      "List the energy before, in every place that has some.",
      "List the energy after in the same way, and don't forget heat.",
      "Include anything that crossed the line. Then the two totals have to be equal, and the missing number is your answer.",
    ],
    say: {
      ask: "A friend says: \"My ball stopped bouncing, so its energy is gone.\" What do you tell them?",
      points: ["Energy is never gone, it only moves or changes form", "Some of it became heat and sound on every bounce", "The ball, the floor and the air are a tiny bit warmer now", "Added up, there's as much as at the start"],
      model: "It isn't gone, you just can't see it anymore. Every time the ball hit the floor, some of its energy turned into heat and a bit of sound, until all of it had gone that way. The ball, the floor and the air are a tiny bit warmer than before. If you could measure that and add it up, you'd get exactly as much as the ball had when you let it go.",
    },
    step: "A number that never changes",
    make: makeTotal,
  },
  {
    id: "no-free-work", name: "Nothing for nothing", concept: true,
    spot: "Somebody says a machine runs forever, gives more than it gets, or beats all the others.",
    teach: [
      "Imagine hiking around a mountain on a trail that ends where it began. It goes up here and down there, but however cleverly it winds, you end up exactly as high as you started. No trail in the world lets you walk downhill all the way around. A wheel with weights on it is a trail like that, because after one turn every weight is back at its old height.",
      "So when a machine gets back to where it started, its own weights, springs and magnets haven't given it anything. If it lit a lamp in the meantime, something must have come in from outside. If nothing came in, the lamp is running on the first push, and that runs down.",
      "You can even find laws with this one little idea. Suppose some machine could lift better than a perfect one. Then you could use the better one forward and the perfect one backward, and get free work every time around. That can't happen, so no machine beats a perfect one, and all perfect ones do equally well, whatever they're made of.",
    ],
    see: {
      demo: { module: "pendulum", params: { length: 1, mass: 2, angle: 60 }, sliders: ["length", "mass", "angle"] },
      guess: "This pendulum starts at 60° and has no friction at all. How far will it climb on the other side? Guess, run it, and watch the angle. Then look for a trick: change the length, the weight or the starting angle, and see whether you can get it to climb higher than it started.",
      saw: "It climbs to 60° on the other side and never goes past that, whatever the length and the weight. Without friction it always gets back to its old height, and that's the best there is. If some setting gave you even one extra degree, you could take that bit out on every swing and run a mill with it forever.",
    },
    plan: [
      "Draw a box around the whole machine and forget what's inside.",
      "Ask what comes in each time around: fuel, electricity, light, wind, a push.",
      "Ask what goes out: work, light, and always a little heat.",
      "If more goes out than comes in, it will stop. You don't have to find the part that fails.",
    ],
    say: {
      ask: "I saw a video of a wheel with magnets that turns forever and lights a bulb. How can you be so sure it's a trick?",
      points: ["After each turn everything is back in place", "So the magnets and weights haven't given anything", "The bulb takes energy out the whole time", "If nothing comes in it has to stop, or there's a hidden battery"],
      model: "Because after each turn, every magnet and every weight is back where it was, so none of them can have given anything. But the bulb takes energy out the whole time. If nothing comes in, the wheel has to slow down and stop. If it doesn't stop, something is feeding it, maybe a hidden battery. I don't even have to find it to know it's there.",
    },
    step: "Can a machine give something for nothing?",
    make: fromCases(freeCases),
  },
  {
    id: "weight-times-height", name: "Weight times height",
    spot: "Something gets lifted or sinks, and you're asked how high, how heavy, or how many joules.",
    teach: [
      "Think about carrying groceries upstairs. Two bags up one floor is twice as much work as one bag, and one bag up two floors is also twice as much. So what counts is the two multiplied together, how heavy times how high, and the energy of height is exactly that number.",
      "How heavy means how hard the Earth pulls, in newtons, and it pulls every kilogram with 9.8 N. So lifting 1 kg by 1 m takes 9.8 J, and lifting 5 kg by 3 m takes 5 × 9.8 × 3 = 147 J. That's all there is to m g h.",
      "In a perfect machine, whatever one side gives up, the other side gets. If you let 60 kg sink by 1 m, you can raise 20 kg by 3 m, or 10 kg by 6 m, but never more, whatever the machine looks like. Here you can even leave out the 9.8, because it's on both sides.",
    ],
    see: {
      demo: { module: "pendulum", params: { length: 1, mass: 2, angle: 60 }, sliders: ["mass", "length"] },
      guess: "Don't run it yet. This 2 kg weight is held 60° to the side, and at that angle its height above the lowest point is half the length of the string, so 0.5 m. Its height energy reads 9.81 J. What will it read for 4 kg? And for 4 kg on a string of 2 m? Guess both, then set them.",
      saw: "With 4 kg it's 19.62 J, twice as much. On the longer string the weight is 1 m up instead of 0.5 m, and it's 39.24 J: 4 × 9.81 × 1. Twice as heavy and twice as high makes four times the energy, because you multiply the two.",
    },
    plan: [
      "Find the weight. Kilograms need the 9.8, newtons don't.",
      "Find how far it really goes up or down, which is the difference between the two heights.",
      "Multiply the two, and you have the energy of height in joules.",
      "If there are several things, whatever sinks gives and whatever rises takes. In a perfect machine the two are equal.",
      "If only part of the energy gets used, take that part before you go on.",
    ],
    say: {
      ask: "Four crates sink one meter and lift one crate. Why does it go up exactly four meters, and not a little more with a better machine?",
      points: ["Weight times height is the same on both sides", "Four times 1 m is the same as one times 4 m", "With more, you could run a perfect machine backward and come out ahead", "Nobody has ever gotten work for nothing"],
      model: "The four crates give up four weights times one meter, and the one crate gets one weight times its height. In the best machine those are equal, so it goes up four meters. If some machine did better, I could let the crate sink back down to four meters, get some work out of it on the way, and use a perfect machine to raise the four again. That would be work for nothing, and nobody has ever seen that.",
    },
    step: "Weight times height",
    make: makeHeight,
  },
  {
    id: "tiny-move", name: "Imagine a tiny motion",
    spot: "Something is held in balance, such as a lever, a seesaw, a cart on a slope, a screw, or a rope over pulleys, and you're asked for a force or a place.",
    teach: [
      "Lay a ruler across a pencil and press down on both ends. Now move the pencil toward one end. The long side makes a big sweep while the short side hardly moves, and your finger on the long side can feel how easy it has become. The side that moves far is easy to push, and the side that hardly moves is hard.",
      "Here's the rule behind it. If things are in balance, a tiny motion doesn't cost anything or give anything. So imagine that everything moves a little, and for each force write down force times how far it goes. If the motion goes the way the force pushes, count it as plus, and if it goes against the force, count it as minus. The total has to be zero.",
      "Take a wheelbarrow. Its load weighs 600 N and sits 0.5 m behind the wheel, and you lift the handles 1.5 m behind the wheel. If you raised the handles by 3 cm, the load would rise by 1 cm, because it's three times closer to the wheel. So your lift × 3 = 600 × 1, and 200 N is enough. You can do exactly the same with a screw, a slope or a set of pulleys.",
    ],
    see: {
      demo: { module: "incline", params: { angle: 30, mass: 10, staticFriction: 0.01, kineticFriction: 0, gravity: 10, appliedForce: 0 }, sliders: ["appliedForce"] },
      guess: "This slope is 10 m long and rises 5 m, and it has hardly any friction. The block on it weighs 100 N, and you push it up along the slope. Which push just holds it, so that a touch would send it either way? Imagine a small motion first, then set your push and run it. Try 1 N more and 1 N less too.",
      saw: "With 50 N it stays put, and the friction reads 0.0 N, so your push is holding it alone. With 51 N it creeps up, and with 49 N it creeps down. Over the whole slope your push goes 10 m while the block only rises 5 m: 50 × 10 = 100 × 5.",
    },
    plan: [
      "Imagine it moving a tiny bit, in whatever way it can move.",
      "For each force, ask how far the point where it acts would go. On a lever, that's in proportion to the distance from the pivot.",
      "Multiply each force by that distance.",
      "What gives and what takes have to be equal. Solve for the one you don't know.",
      "Check it: whichever side moves farther needs less force.",
    ],
    say: {
      ask: "How can a child lift a car with a jack? Isn't that getting something for nothing?",
      points: ["The child's hand moves a long way, the car only a little", "Force times distance is the same on both sides", "A small force over a long distance does as much as a big force over a short one", "You don't gain anything, you only trade"],
      model: "It isn't for nothing. Each time the handle goes around, the child's hand travels a meter or more, and the car only rises a few millimeters. Force times distance has to be the same on both sides, so a small force over a long distance does as much as a huge force over a short one. The child pays for it by turning the handle many, many times.",
    },
    step: "Work one through: a plank on a log",
    make: makeTilt,
  },
  {
    id: "height-into-speed", name: "Height turns into speed",
    spot: "Something falls, swings, slides, gets thrown up or is shot by a spring, and you're asked for a speed, a height or a braking distance.",
    teach: [
      "Two children start at the top of two smooth slides, one steep and one long and winding, both 5 m high. Who's going faster at the bottom? Neither one. The child on the steep slide gets there sooner, but they've both given up the same 5 m, so they both arrive at 10 m/s.",
      "Where does the 10 come from? With g = 10, the 5 m of height is worth 10 × 5 = 50 J for each kilogram. In motion, a kilogram is worth ½ v². So ½ v² = 50, which gives v² = 100 and v = 10. A heavier child has more energy to give, but there's also more to get moving, so the mass drops out.",
      "The square is what trips people up. To arrive twice as fast, you need four times the height, 20 m. And halfway down, only half of the energy is in the motion, but the speed isn't half. It's √½ = 0.71 of the final speed.",
    ],
    see: {
      demo: { module: "pendulum", params: { length: 1, mass: 1, angle: 60 }, sliders: ["mass", "angle"] },
      guess: "Let this 1 kg weight go from 60° and write down its greatest speed. Then make it 10 kg. Will it be faster at the bottom? And will it have more energy of motion there?",
      saw: "They both pass the bottom at 3.13 m/s. But the light one has 4.9 J of motion there, and the heavy one has 49 J. With ten times the mass there's ten times the energy to give, and ten times as much mass to get moving.",
    },
    plan: [
      "Choose two moments: one where you know everything, and the one the question asks about.",
      "For each of them, write down what energy there is: m g h, ½ m v², ½ k x².",
      "If the question says some of it became heat, subtract that. Then set the two equal.",
      "If m is in every term, cross it out.",
      "Solve for v² first, and take the square root last.",
    ],
    say: {
      ask: "Why do a heavy child and a light child reach the bottom of a smooth slide at the same speed?",
      points: ["The heavy one has more energy of height to give", "But it also takes more energy to get more mass up to the same speed", "The mass is in both formulas and cancels", "So only the height matters"],
      model: "The heavy child does have more energy of height to give. But it also takes more energy to get a heavy child up to the same speed. Twice the mass gives twice as much and needs twice as much. So the mass cancels, and only the height of the slide decides how fast they're going at the bottom.",
    },
    step: "Work one through: a swing",
    make: makeSpeed,
  },
  {
    id: "one-price-each", name: "Every form has its price",
    spot: "The energy is in heat, food, light or mass, and you're asked how much there is, or what it would be worth in another form.",
    teach: [
      "Imagine a school fair where you pay for everything with tokens. A ride costs 5, a lemonade 2 and a dance 3. Every booth has its own price list, but the tokens are the same everywhere. With energy, the token is the joule, and each form has its own rule that tells you how many joules it's worth.",
      "Height is worth 9.8 J for each kilogram and meter. Warm water is worth 4,200 J for each kilogram and degree. Light is worth h f for each photon. And mass is worth c², which is 90,000,000,000,000,000 J for each kilogram. To get from one form to another, go to joules first, and then on from there.",
      "What's surprising is how different the prices are. Warming a cup of water by one degree takes as much energy as lifting that cup 430 m. And a single gram of matter is worth as much as all the electricity that more than two thousand homes use in a year. We never notice, because ordinary matter has no way to let it out.",
    ],
    plan: [
      "Write down the rule for the form you have, with its units.",
      "Turn everything into kilograms, meters, seconds and degrees.",
      "Calculate the joules.",
      "If the question wants another form, use its rule backward: how much of it do these joules buy?",
      "Do the digits first and then the powers of ten.",
    ],
    say: {
      ask: "How do we know that heat really is energy, and not just something that happens along with it?",
      points: ["Joule let weights sink and stir water, and the water warmed up", "The same work always warmed it by the same amount", "It's about 4,200 J for each kilogram and degree, however you do it", "If the exchange rate never changes, it's the same thing in another form"],
      model: "Joule let weights sink and turn a paddle in water, and measured how much the water warmed up. The same work always warmed it by the same amount, about 4,200 joules for each kilogram and degree. He also did it with electricity and by rubbing iron, and got nearly the same number. If the rate is always the same, however you do it, then heat really is energy in another form.",
    },
    step: "Light, nuclei and mass itself",
    make: makePrice,
  },
  {
    id: "counts-that-stay", name: "Counts that never change", concept: true,
    spot: "Particles or nuclei turn into others, and you're asked for the missing one, for its charge, or whether the change can happen at all.",
    teach: [
      "Kids are trading marbles in a schoolyard. The marbles go from hand to hand, but if you count all of them before and after, you get the same number, and if one is missing, it's in somebody's pocket. Nature keeps several counts like this at the same time.",
      "The simplest one is charge. Count +1 for each proton and −1 for each electron, and the total stays the same. For example, a neutron, with charge 0, can turn into a proton, +1, and an electron, −1. That's fine, because +1 − 1 = 0, but it means that anything else that comes out must have no charge.",
      "Protons and neutrons are counted together, as baryons, and electrons and neutrinos are counted together, as leptons. An antiparticle counts as minus one. In our example, the electron alone would take the leptons from 0 to 1, so an antineutrino has to come out with it. A change can only happen if every single count comes out even, and the energy too.",
    ],
    plan: [
      "Make a table with one row for each count, before on the left and after on the right.",
      "Fill in the charge first, and watch the signs.",
      "Then count the protons and neutrons together, and the electrons and neutrinos together. Antiparticles count as minus one.",
      "The missing piece is whatever makes every row come out even.",
    ],
    say: {
      ask: "Why can an electron and a positron vanish into light, but an electron and a proton can't?",
      points: ["The charge comes out even in both cases", "The positron counts as minus one lepton, so the leptons come out even too", "The proton counts as one baryon, and light has none", "Every count has to come out even, not just the charge"],
      model: "The charge is fine in both cases, because plus one and minus one make zero. An electron counts as one lepton and a positron as minus one, so together they make zero, and light has no leptons either. That works. But a proton counts as one baryon, and light has no baryons. That count would have to go from one to zero, and nobody has ever seen it change. That's lucky for us, because every atom has both electrons and protons in it.",
    },
    step: "Laws of plain counting",
    before: { lesson: "what-physics-is-about", what: "what protons, neutrons, electrons and antiparticles are" },
    make: makeCounts,
  },
  {
    id: "spread-out", name: "All there, but spread out", concept: true,
    spot: "The energy is still there, and the question is whether anyone can use it, why we should save it, or why something never runs backward.",
    teach: [
      "Dump a box of a thousand marbles onto the floor of a gym. You haven't lost a single one, but try playing with them now. What made the box useful was having them all together in one place. Energy is like that. When it's gathered in a battery, in fuel or in water behind a dam, it can do something. When it's spread out as a little warmth in everything, it can't.",
      "Heat is a special case. It can still do work, but only while it's flowing from something hot to something colder, just as water only does work on its way down. A mountain lake can run a mill. The sea can't, even though there's far more water in it.",
      "Left alone, energy spreads out and never gathers itself up again. That's a second law, separate from the law of energy. The first one says that nothing is ever lost, and the second one says that it gets harder and harder to use.",
    ],
    see: {
      demo: { plot: "carnot" },
      guess: "The graph shows how much of the heat an engine can turn into work at best. Leave the cold side at 300 K, which is about room temperature. If the hot side is at 600 K, how much can it be? And how much if the hot side is only as warm as the room?",
      saw: "At 600 K, at most half of it becomes work. At 300 K you get nothing at all, because the heat is there but has nowhere colder to go. The hotter the source, the more its heat is worth.",
    },
    plan: [
      "First ask how much energy there is. If nothing crossed the walls, that hasn't changed.",
      "Then ask how spread out it is. Is it gathered in one place, or is there a little everywhere?",
      "If it's heat, ask whether there's something colder it can flow to.",
      "Answer both questions separately, because \"still there\" and \"still usable\" are two different things.",
    ],
    say: {
      ask: "If energy can never be lost, why does everybody tell us to save it?",
      points: ["The total amount really does stay the same", "In fuel and batteries, energy is gathered in one place", "Using it spreads it out as faint heat", "You can't gather up spread-out heat and use it again"],
      model: "It's true that the energy isn't lost. But in fuel or in a battery it's gathered in one place, where it can do something for us. When we use it, it spreads out and ends up as a little warmth in the air and the walls. It's all still there, but nobody can gather it up again. So what we need to save isn't energy in general, it's energy that hasn't spread out yet.",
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
      solution: ["Energy is a number. There's a formula for each form it can take: height, motion, heat and so on.", "Put in what you measure and add up all the parts. Then let something happen, and do it again.", "The parts have changed, but the total hasn't. That's all the law says."],
      sense: "The law doesn't tell you how the change happens, or how fast. But it can tell you right away that some changes are impossible.",
    },
    // A drawing of a wheel with sliding weights and magnets.
    "1tu4mc1": {
      idea: "no-free-work", level: 1, options: [{ mistake: "clever-machine" }, { mistake: "forgot-rubbing" }, null],
      solution: ["Draw a box around the wheel. Nothing goes in: no fuel, no wire, no wind.", "After each turn, all the weights and magnets are back in place. Whatever they gave on the way down, they took back on the way up.", "The lamp takes energy out the whole time, and friction takes a little too.", "So it all has to come from the spin of the wheel, and that runs down. The wheel stops."],
      sense: "You don't have to find the mistake in the drawing, because the law works without looking inside.",
    },
    // Four equal crates sink 1 meter and raise one crate of the same weight.
    "1sy5qvk": {
      idea: "weight-times-height", level: 1, options: [{ mistake: "left-out" }, null, { mistake: "clever-machine" }],
      solution: ["Hang the single crate on one end of a rope over a smooth wheel, and one of the four on the other end. They balance.", "Give it a touch, and that crate sinks 1 m while the load rises 1 m. Clamp the load there.", "Do the same with the second, the third and the fourth. Each one raises the load another meter.", "So the load ends up 4 m high, and four crates times 1 m is the same as one crate times 4 m."],
      sense: "No machine can do more than 4 m. If one did, you could use it to run a perfect one backward and get work for nothing.",
    },
    // A 3 kg cat climbs a 2 m fence.
    "1j61k07": {
      idea: "weight-times-height", level: 1,
      typed: [
        { value: 6, why: "The 9.8 is missing. The Earth pulls each kilogram with 9.8 N, and joules are newtons times meters.", mistake: "mass-is-weight", work: ["3 × 2 = 6"] },
        { value: 29.4, why: "That's the weight of the cat in newtons. It still has to go up 2 m.", mistake: "stopped-early", work: ["3 × 9.8 = 29.4 N"] },
        { value: 19.6, why: "That's the energy for 1 kg. The cat has a mass of 3 kg.", mistake: "left-out", work: ["9.8 × 2 = 19.6"] },
      ],
      solution: ["The weight of the cat is m g = 3 × 9.8 = 29.4 N.", "It goes up 2 m, and energy of height is weight times height.", "29.4 × 2 = 58.8 J."],
      sense: "One joule lifts a small apple by a meter. The cat weighs about as much as 30 apples and goes up two meters, so about 60 J makes sense.",
    },
    // A seesaw is balanced on its middle.
    "1efaw01": {
      idea: "tiny-move", level: 2,
      typed: [
        { value: 100, why: "You only balanced the weights. The three of you are at different distances from the middle, and that matters just as much.", mistake: "force-alone", work: ["300 − 200 = 100 N"] },
        { value: 240, why: "You balanced the left child by yourself. The child on the right is already doing part of it.", mistake: "left-out", work: ["300 × 2 = 600", "600 ÷ 2.5 = 240 N"] },
        { value: 300, why: "300 is what's missing on the right, in newtons times meters. You push 2.5 m from the middle, so divide by that.", mistake: "stopped-early", work: ["600 − 300 = 300"] },
        { value: 360, why: "You added the two sides. But the child on the right works against the one on the left.", mistake: "upside-down", work: ["600 + 300 = 900", "900 ÷ 2.5 = 360 N"] },
      ],
      solution: ["Imagine the board tips a tiny bit. Each point moves up or down in proportion to its distance from the middle.", "So weight times distance has to add up to the same on both sides, or the tip would give you something for nothing.", "Left: 300 × 2 = 600. Right: 200 × 1.5 = 300, so another 300 is missing.", "You push 2.5 m from the middle: 300 ÷ 2.5 = 120 N."],
      sense: "That's about what a 12 kg bag weighs. Closer to the middle you'd have to push harder.",
    },
    // At which point is the pendulum moving fastest?
    "1ovpyf5": {
      idea: "height-into-speed", level: 1, options: [{ mistake: "high-means-fast" }, null, { mistake: "each-kind-stays" }],
      solution: ["Height and motion together always add up to the same number.", "At the highest point it's all in the height, and the weight stops for an instant.", "At the lowest point it has given up all the height it can. So the energy of motion is at its largest, and that's where it's fastest."],
      sense: "You know this from the swing in the playground, where the wind in your face is strongest at the bottom.",
    },
    // A 1 kg ball falls 5 m with no air.
    "34917c": {
      idea: "height-into-speed", level: 1,
      typed: [
        { value: 100, why: "That's v², the speed times itself. You still have to take the square root.", mistake: "stopped-early", work: ["2 × 10 × 5 = 100"] },
        { value: 7.07, why: "You left out the ½ in ½ m v². That's where the 2 under the root comes from.", mistake: "left-out", work: ["√(10 × 5) = 7.07 m/s"] },
        { value: 50, why: "50 J is the energy of the ball. To get the speed, set it equal to ½ m v².", mistake: "stopped-early", work: ["1 × 10 × 5 = 50"] },
        { value: 5, why: "You divided by the 2 instead of multiplying. Double both sides of g h = ½ v², and you get v² = 2 g h.", mistake: "upside-down", work: ["√(10 × 5 ÷ 2) = 5 m/s"] },
      ],
      solution: ["At the top it's all energy of height, m g h. At the bottom it's all energy of motion, ½ m v².", "The mass is on both sides and cancels: g h = ½ v².", "Double both sides: v² = 2 × 10 × 5 = 100.", "The square root of 100 is 10, so the ball is going 10 m/s."],
      sense: "The fall takes 1 second, and gravity adds 10 m/s every second. So you get the same number in a different way.",
    },
    // You throw a ball straight up. When it has climbed to half its greatest height...
    "1eoo3hl": {
      idea: "height-into-speed", level: 2, options: [null, { mistake: "forgot-square" }, { mistake: "mass-matters" }],
      solution: ["At the start it's all energy of motion. At the greatest height it's all energy of height.", "At half the height, half of the energy is in the height, so the other half is still energy of motion.", "Energy of motion goes as v². If v² is half of what it was, v is √½ = 0.71 of what it was.", "So the ball still has about 70% of its speed."],
      sense: "The ball loses only 30% of its speed on the first half of the way up, and the other 70% on the second half. It's slower up there, so gravity has more time to work on it.",
    },
    // A ball bounces lower and lower until it stops.
    fx0v2g: {
      idea: "one-total", level: 1, options: [{ mistake: "used-up" }, { mistake: "used-up" }, null],
      solution: ["At the start the ball had energy of height.", "On the way down and back up, gravity only trades height for speed and back again. It doesn't keep anything.", "But on every bounce the ball and the floor get squeezed and rub inside, and a click goes out into the air. That takes some of the energy each time.", "In the end it's all heat, spread out over the ball, the floor and the air."],
      sense: "Hit a squash ball hard for a few minutes and then feel it. It gets quite warm.",
    },
    // How much energy is in 1 gram of matter at rest?
    "1jxsj6h": {
      idea: "one-price-each", level: 1,
      typed: [
        { value: 90000, why: "You put in 1 for the gram. The formula needs kilograms, and 1 gram is 0.001 kg.", mistake: "lost-unit", work: ["1 × 9 × 10¹⁶ = 9 × 10¹⁶ J", "9 × 10¹⁶ J = 90,000 TJ"] },
        { value: 9e13, why: "That's the energy in joules. The question asks for terajoules, and each of those is 10¹² J.", mistake: "lost-unit", work: ["0.001 × 9 × 10¹⁶ = 9 × 10¹³ J"] },
        { value: 3e-7, why: "The speed of light wasn't squared.", mistake: "forgot-square", work: ["0.001 × 3 × 10⁸ = 300,000 J", "300,000 J = 3 × 10⁻⁷ TJ"] },
        { value: 9, why: "The digit is right, but you lost a power of ten. 9 × 10¹³ J is 90 × 10¹² J, which is 90 TJ.", mistake: "lost-unit", work: ["9 × 10¹³ J taken as 9 × 10¹² J"] },
      ],
      solution: ["The formula needs kilograms and meters per second. 1 gram is 0.001 kg.", "c² = 3 × 10⁸ × 3 × 10⁸ = 9 × 10¹⁶.", "E = 0.001 × 9 × 10¹⁶ = 9 × 10¹³ J.", "A terajoule is 10¹² J, so this is 90 TJ."],
      sense: "More than 2,000 homes use that much electricity in a year. Burning a gram of fuel gives only about 45,000 J, two billion times less.",
    },
    // A neutron falls apart into a proton, an electron and a third particle.
    nphzw6: {
      idea: "counts-that-stay", level: 1, options: [null, { mistake: "left-out" }, { mistake: "only-one-law" }],
      solution: ["Charge before: 0, because that's what the neutron has.", "Charge after: +1 from the proton and −1 from the electron make 0, and then there's the third particle.", "The total still has to be 0, so the third particle has no charge."],
      sense: "That's also why it went unnoticed for so long, because a particle without charge leaves no track.",
    },
    // A battery lamp is left on overnight in a closed room.
    "57xcvy": {
      idea: "spread-out", level: 1, options: [null, { mistake: "used-up" }, { mistake: "energy-is-stuff" }],
      solution: ["The room is closed, so no energy has left it. The total is the same as it was in the evening.", "The battery gave its chemical energy to the lamp. The lamp made light and heat, and the light warmed the walls.", "So now it's all a little warmth, spread out over the walls and the air.", "To light the lamp again, it would all have to gather in one place, and that doesn't happen by itself."],
      sense: "The room is warmer than before by a tiny fraction of a degree, and that's where the energy is.",
    },
  },
};
