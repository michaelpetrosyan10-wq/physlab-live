/** The coach for "The dance of tiny grains". See README.md in the folder above. */
import { area, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { AVOGADRO, BOLTZMANN as k, G_EARTH as g, LIGHT, many, num, PEOPLE, PLANCK, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "calm-means-nothing", habit: "everyday", name: "Took calm for nothing happening",
    thinking: "You see no motion, so it seems that nothing is going on: no hits, no push, no traffic. In daily life a thing that keeps still is mostly left in peace.",
    why: [
      "Hold your hand still in the air. Every square centimeter of it is hit some 10²³ times a second, on the palm and on the back. You feel nothing, because the two sides cancel.",
      "Two teams that pull equally hard on a rope also keep it still. Calm can mean that nothing acts, or that very much acts and cancels.",
    ],
    fix: "Ask what comes and what goes on each side. Then ask how well the two cancel, and when they fail to.",
    always: "Calm is often a balance of very many things.",
  },
  {
    id: "only-small-things", habit: "limits", name: "Kept heat for the small things",
    thinking: "Only the tiny grains are seen to dance, while balls and boats lie still. So it looks as if heat could shake small things only.",
    why: [
      "The law gives every free thing the same 3/2 kT of motion, from a molecule to a ship. But ½ m v² with a huge m means a tiny v. A ball of 1 g gets about 4 millionths of a millimeter per second. It does move. You just cannot see it.",
      "Look more closely, and the large things show it. The mirrors that catch gravitational waves weigh 40 kg, and their trembling from heat has to be taken into account.",
    ],
    fix: "Give everything its 3/2 kT first. Then work out what this means for the speed or the size of the trembling.",
    always: "Heat shakes everything. Only the size of the shaking differs.",
  },
  {
    id: "runs-down", habit: "everyday", name: "Thought that the dance must run down",
    thinking: "A swing left alone comes to rest, and so does a stirred cup of tea. So a grain that dances without a motor should also get tired after a while.",
    why: [
      "Where does the motion of the swing go? Into the jiggling of the molecules of the air and the hinge. The grain is already dancing with these molecules. There is no calmer place where its motion could go.",
      "What the water takes from the grain by drag, it gives back by kicks. Some crystals hold a droplet of water that was shut in millions of years ago, and the specks in it are dancing to this day.",
    ],
    fix: "Ask where the energy could go. If everything around has the same temperature, as much comes back as goes.",
    always: "At one temperature the dance never ends.",
  },
  {
    id: "one-of-two", habit: "part", name: "Saw one of two effects",
    thinking: "What you noticed is true. But something else changes along with it and works the other way, and that second effect is easy to miss, because the first one already gives a clear answer.",
    why: [
      "Pump out the air around a trembling mirror. There are fewer kicks, true. But there is also less air to brake it. Whoever gives the kicks also does the braking, so the two go down together.",
      "It is like a tank with an inlet and an outlet. Open both twice as wide, and the water stays at the same level. If you look at only one of the two pipes, you are sure that the tank must run over, or run dry.",
    ],
    fix: "For every gain look for the loss that belongs to it: kicks and drag, giving out and taking in.",
    always: "Ask what gives and what takes, and count both.",
  },
  {
    id: "looked-for-fault", habit: "cause", name: "Blamed something else",
    thinking: "Something trembles, hisses or looks different, and nobody planned it. So it seems that some other thing must be to blame: a broken part, a leak, a draft, the air in between. With most machines that is a good guess.",
    why: [
      "Take a radio that hisses. Replace every part with a perfect one, close it in a metal box, and the hiss is still there. Cool the same parts, and it gets weaker. A fault would not care about the temperature in just this way.",
      "The cause lies in the thing itself. It is made of atoms and electrons. At any temperature above absolute zero they jiggle, and because they jiggle they also push, hiss and give out light.",
    ],
    fix: "Ask first what heat alone must do to the thing itself. Only what goes beyond that needs another cause.",
    always: "Work out what heat does before you blame something else.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put a number on the wrong side",
    thinking: "You had the right numbers, and one of them went to the wrong side of the fraction. In a formula with four or five letters that happens quickly.",
    why: [
      "Try it with an extreme. A fiber as stiff as a steel rod hardly trembles, so the stiffness must stand below. Honey holds a grain nearly still, so the drag must stand below as well.",
      "If your way makes the honey help the grain along, one number is on the wrong side.",
    ],
    fix: "Go through the letters one by one: if this one gets larger, must the answer grow or shrink?",
    always: "Ask of each number: does more of it mean more or less?",
  },
  {
    id: "lost-root", habit: "scaling", name: "Lost the square or the root",
    thinking: "You knew what goes with what, and let both grow in step. But the law speaks about a square: the average of x², of V², of θ². It is easy to forget that when you want the plain size.",
    why: [
      "In its first two minutes a grain gets about 10 thousandths of a millimeter away. For twice as far it needs not four minutes but eight. You can watch it in the graph of the lesson: the curve gets flatter and flatter.",
      "The same with noise. A quarter of the temperature gives a quarter of V², so half of V.",
    ],
    fix: "Write down the law for the square first. Do all changes there. Take the root at the very end.",
    always: "Heat sets the square. Take the root last.",
  },
  {
    id: "steps-in-a-row", habit: "adding", name: "Added the steps like a straight march",
    thinking: "So many steps of so many meters make so many meters. That is right for the length of the path, and for anyone who walks straight ahead.",
    why: [
      "Flip a coin ten times and take a step forward for heads and back for tails. You will hardly ever end up 10 steps away. That happens once in about 500 tries. Mostly you end within 4 steps of the start.",
      "In a random walk many steps undo each other. What is left over grows only as the root of their number.",
    ],
    fix: "Add the squares of the steps and not the steps. Then take the root.",
    always: "Random steps: add the squares, then take the root.",
  },
  {
    id: "chance-cancels", habit: "adding", name: "Let chance cancel to nothing",
    thinking: "All directions are equally likely, so in the long run everything should cancel and the walker should be back at the start. For the average place this is even true.",
    why: [
      "Flip 100 coins. Do you get exactly 50 heads? That happens only 8 times in 100 tries. Mostly you miss by about 5, now to one side and now to the other. The misses have an average of zero, but each one is a real miss.",
      "The average place of many walkers is the start, and yet nearly nobody is standing there. That is why one averages the square of the distance. It cannot cancel.",
    ],
    fix: "Do not ask for the average place. Ask for the average of its square. Squares are never negative, so they add up.",
    always: "Pluses and minuses cancel, squares do not.",
  },
  {
    id: "always-full-kt", habit: "limits", name: "Gave every oscillator a full kT",
    thinking: "Every motion gets its share of heat, and for an oscillator this is kT, half for the motion and half for the spring. In the old physics there is no exception to that.",
    why: [
      "If it were so, each of the endlessly many fast waves in an oven would also hold kT. Open the door, and a flood of ultraviolet light and X-rays would hit you. Every baker shows that this is wrong.",
      "The share is full only if kT is many lumps. If one lump is as large as kT, the average is only 0.58 kT, and if a lump is 10 kT, it is less than a two-thousandth.",
    ],
    fix: "Find out first how many kT one lump ħ ω is. Then use Planck's formula.",
    always: "First the lump against kT, then the average energy.",
  },
  {
    id: "known-source", habit: "everyday", name: "Knew only the usual source",
    thinking: "You know where such light or motion usually comes from: X-rays from a machine at the doctor's, glowing from a lamp or a fire. So without that source it should not be there.",
    why: [
      "A stone at room temperature glows as well, only in infrared, which your eyes cannot see. A heat camera shows it, and it shows your face in a dark room.",
      "What glows, and in which colors, is decided by the temperature. At a million degrees everything shines in X-rays, without any machine.",
    ],
    fix: "Ask for the temperature, and compare kT with one lump of the light in question.",
    always: "Everything glows. Ask at which temperature and in which light.",
  },
  {
    id: "weight-for-drag", habit: "names", name: "Used the weight where the drag belongs",
    thinking: "A big grain is heavy, and heavy things are sluggish. So its weight seems to decide how far it gets. In the first tiny moment after a kick this is even true.",
    why: [
      "Drop two balls of the same size into honey, one of steel and one of glass. Push both from the side, equally hard. After a moment both creep sideways equally fast, though the steel one sinks faster. The honey sets the speed, and the honey feels only their size.",
      "For a grain in water the mass drops out in a tiny fraction of a second. What is left in x² = 2 k T t/μ is the drag μ, and for a ball it goes with the radius. The weight would go with its cube.",
    ],
    fix: "Ask how large the thing is and how thick the liquid is. Leave the mass out.",
    always: "Wandering: size and liquid count, the mass does not.",
  },
  {
    id: "miscounted", habit: "part", name: "Lost or doubled a piece",
    thinking: "The law was the right one. But a small piece in it went missing or came in twice: a 2 or a 4 in front, a −1 below, one direction in place of three.",
    why: [
      "Such pieces have a meaning, and that helps to keep them. The 2 in 2 k T t/μ is there because x² grows at the rate 2 x v. Three directions make it 6. The −1 in Planck's formula comes from adding up all the rungs.",
      "They also have a size. For lumps as large as kT, 1/e is 0.37, and 1/(e − 1) is 0.58. Without the −1 more than a third of the energy would be missing.",
    ],
    fix: "Write the whole law down before you put numbers in, and tick off every piece of it.",
    always: "Write the whole law first, then tick off each piece.",
  },
  {
    id: "units-mixed", habit: "units", name: "Lost a unit or a power of ten",
    thinking: "In this field the numbers are tiny: thousandths of a millimeter, millionths of a volt, 10⁻²¹ joules. The digits were right, and one power of ten or one unit slipped away.",
    why: [
      "Under a root a power of ten is halved: √(10⁻⁸) is 10⁻⁴. If the power is odd, shift the point first: √(4 × 10⁻⁷) is √(40 × 10⁻⁸), about 6.3 × 10⁻⁴.",
      "And T counts from absolute zero. At 20 °C it is 293 K. With 20 in its place a grain would get only a quarter as far as it does.",
    ],
    fix: "Turn everything into meters, kilograms, seconds and kelvins first. Change into millionths only at the end.",
    always: "Plain units first, small units only at the end.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped at the square",
    thinking: "You did the long calculation, and a good number came out. But it is one step before the end: a square, a time or a single part, and not yet what the last sentence asks for.",
    why: [
      "Look at the unit. An average of x² comes in square meters, and no distance is measured in square meters. V² comes in square volts.",
      "A square can also look wildly wrong and still be right. 5 × 10⁻¹¹ m² sounds like nothing, and its root is 7 thousandths of a millimeter, just what one sees in a microscope.",
    ],
    fix: "Say what your number is, with its unit. If it is a square, take the root. Then read the last sentence again.",
    always: "Check the unit: is it a square or the thing itself?",
  },
];

/** A worked-out value with three digits that count. */
const n3 = (x: number, digits = 3) => num(round(x, digits), digits);
/** The same below a fraction bar, in brackets if it is a product. */
const under = (x: number, digits = 3) => (n3(x, digits).includes("×") ? `(${n3(x, digits)})` : n3(x, digits));
/** The same problem with answers to choose from. */
const choose = (made: Made, say: (value: number) => string, mix = (w: Made["wrong"]) => w): Made => ({
  ...made, typed: undefined, right: { ...made.right, text: say(made.right.value as number) }, wrong: mix(made.wrong).map((w) => ({ ...w, text: say(w.value as number) })),
});
/** "1 thousandth of a radian", "3 thousandths of a radian". The unit is given in the plural. */
const amount = (x: number, unit: string) => `${num(x)} ${x === 1 ? unit.replace(/^([a-z]+)s\b/, "$1") : unit}`;
/** "twice as long", "3 times as long". */
const times = (f: number) => (f === 2 ? "twice" : `${num(f)} times`);
/** The typical size of a trembling, from adding up all sizes with the chance of each, strip by strip. */
const trembling = (stiffness: number, kT: number) => {
  const w = Math.sqrt(kT / stiffness), chance = (x: number) => Math.exp((-0.5 * stiffness * x * x) / kT);
  return Math.sqrt(area((x) => x * x * chance(x), -9 * w, 9 * w, 1200) / area(chance, -9 * w, 9 * w, 1200));
};

const ideas: Idea[] = [
  {
    id: "heat-shakes-all", name: "Heat shakes everything, and small things visibly", concept: true,
    spot: "Something floats in a liquid or a gas, and the question is whether it dances, why, for how long, or why one cannot see it.",
    teach: [
      "Imagine a big ball in the middle of a dense crowd of children who all push at random. With ten children around it, it often happens that seven push from one side and three from the other, and the ball lurches. With ten million around a huge ball, the two sides differ by a tiny part only. So a large thing gets far more pushes and far fewer surprises.",
      "Then there is the mass. The hits hand out energy until everything has the same average, 3/2 kT. A molecule turns this into 500 m/s. A grain with ten billion times the mass gets a speed 100,000 times smaller, a few millimeters a second. A marble gets a few millionths of a millimeter a second, and nobody has ever seen that.",
      "And it never stops. The water brakes the grain, and the same water kicks it. As long as everything has one temperature, the two are equal on average.",
    ],
    see: {
      demo: { plot: "tossshare" },
      guess: "Let heads be a hit from the left and tails a hit from the right. With 100 hits you typically miss the even split by 5. Will the miss be larger or smaller with 10,000 hits? And the miss as a share of all hits?",
      saw: "The miss grows from 5 to 50, but as a share it shrinks from 5% to 0.5%. A large ball feels a larger leftover push than a grain. But it has very much more mass to move, so nothing can be seen.",
    },
    plan: [
      "What hits it, and from which sides?",
      "How well do the hits cancel? Many hits cancel well, and few of them badly.",
      "How heavy is it? The same 3/2 kT means a small speed for a large mass.",
      "Does anything change with time? At one temperature the dance goes on forever.",
    ],
    say: {
      ask: "If molecules can push a grain around, why don't they push me around when I stand in still air?",
      points: ["I am hit by far more molecules than a grain", "The hits from both sides cancel almost perfectly", "I am very heavy, so the tiny push that is left over does nothing", "In truth I tremble too, but far too little to notice"],
      model: "They do hit me, and far more often than a grain. But with so many hits the two sides cancel almost perfectly, and the small push that is left over has to move my whole mass. In the end I have the same energy of trembling as a grain of dust, 3/2 kT. For something as heavy as me that means a speed much too small for anyone to notice.",
    },
    step: "A grain is a big molecule",
    before: { lesson: "gases", what: "why light and heavy atoms end up with the same average energy" },
    make: fromCases({
      1: [
        (r) => {
          const big = r.pick(["a table tennis ball", "a cork", "a toy boat", "a rubber duck"]), small = r.pick(["a speck of soot", "a grain of pollen dust", "a tiny drop of fat from milk"]);
          return {
            question: `In a bowl of quite still water float ${big} and ${small}, for a long time. Which of the two has more energy of motion on average, from the hits of the molecules?`,
            right: ["Both have the same", "The hits share out energy until each thing has 3/2 kT, whatever its size."],
            wrong: [["Only the small one has any, for the large one lies still", "It only looks still. The same energy in a heavy thing means a speed much too small to see.", "only-small-things"], ["The large one, because it is hit much more often", "It is hit more often, and it also loses more to the water. The two cancel at the same 3/2 kT.", "one-of-two"]],
            solution: ["Everything that floats freely trades energy with the molecules until it has the same average as they do, 3/2 kT.", "That holds for the small one and for the large one. But ½ m v² is the same, so the heavy one has a much smaller v."],
            sense: "The large one is some trillion times heavier, so its speed is about a million times smaller.",
            because: "If one of them had more, it would pass some of it on to the water and through the water to the other, until both had the same.",
          };
        },
        (r) => {
          const [grains, where] = r.pick([["drops of fat", "in thinned milk"], ["grains of ink", "in water"], ["clay dust", "in a drop from a pond"], ["specks of paint", "in water"]] as const), who = r.pick(PEOPLE);
          return {
            question: `${who} seals ${grains} ${where} between two small glass plates, sees them dance under the microscope, and puts the plates into a drawer. How do they move a year later, at the same temperature?`,
            right: ["Just as lively as on the first day", "What the water takes from them by drag, it gives back by kicks. That does not get used up."],
            wrong: [["They have come to rest, because the water has braked them", "It does brake them. But it also kicks them, and the two are in balance.", "one-of-two"], ["More weakly, because every motion dies away in time", "A swing dies away because its motion goes into the jiggling of molecules. These grains are a part of that jiggling already.", "runs-down"]],
            solution: ["The dance is not left over from the start. It is made anew at every moment by the hits of the molecules.", "The molecules move as fast as before, since the temperature is the same. So the grains do too."],
            sense: "It is no engine without fuel: no energy is won and none is lost. It only goes to and fro.",
            because: "If the grains slowed down, the water would have to become warmer by itself, though everything had the same temperature.",
          };
        },
        (r) => {
          const stuff = r.pick(["powdered glass", "dust from a very old stone", "fine metal powder", "soot from a candle"]);
          return {
            question: `Somebody sees tiny grains from ${r.pick(["a living plant", "a flower", "a blade of grass"])} dance in water and believes that they are alive. Which test would show best that life has nothing to do with it?`,
            right: [`Look at ${stuff}, with grains of the same size in the same water`, "It dances in just the same way, and it was never alive."],
            wrong: [["Wait until the grains get tired and stop", "They never stop, and neither does anything else of this size. So waiting tells you nothing.", "runs-down"], ["Put a large seed of the same plant into the water and see whether it dances", "It would lie still, but a pebble of that size would as well. The size decides, and not the life in it.", "only-small-things"]],
            solution: ["If life were the cause, dead things would have to keep still.", `So take something that was never alive, with grains as small as the others. ${stuff[0].toUpperCase()}${stuff.slice(1)} will do.`],
            sense: "Robert Brown did just that in 1827, even with a chip from the Sphinx.",
            because: "A good test changes one thing only. Here it changes living to never alive and keeps the size and the water.",
          };
        },
        (r) => {
          const [grain, room] = r.pick([["Smoke from a match in a small closed glass box", "is"], ["Fine dust in a closed box with a window", "is"], ["A mist of oil droplets in a closed chamber", "is"], ["Grains of soot in a sealed glass tube", "are"]] as const);
          return {
            question: `${grain} ${room} seen to tremble under a microscope, in tiny zigzags, each speck in its own way. What moves the specks?`,
            right: ["Molecules of the air that hit a little harder now on one side, now on the other", "Each hit is tiny. But the speck is so small that the hits never cancel quite."],
            wrong: [["Small drafts, because there is a leak somewhere", "A draft carries all the specks of a region the same way. Here two neighbors go different ways.", "looked-for-fault"], ["Nothing, since the air is still. It must be the eye of the observer that trembles", "Still air means that nothing moves on the whole. Its molecules fly at about 500 m/s.", "calm-means-nothing"]],
            solution: ["Two specks side by side move quite differently, so no common flow of air can be the cause.", "The cause must act on each speck by itself, and by chance. That is what the hits of single molecules do."],
            sense: "Each speck is hit so often that you never see a single hit, only what is left over from very many.",
            because: "Warm the whole vessel evenly, and the trembling gets livelier, just as the molecules do. The movement of a draft would not follow the temperature in this way.",
          };
        },
      ],
      2: [
        (r) => {
          const n = r.pick([100, 10000, 1000000]), s = Math.sqrt(n);
          return {
            question: `In a short moment about ${n.toLocaleString("en-US")} molecules hit a grain, each with the same chance from the left or from the right. How large is the difference between left and right, typically?`,
            right: [`About ${num(s)} hits`, `By the law of chance it grows as the root of the number: √${n.toLocaleString("en-US")} = ${num(s)}.`],
            wrong: [["Zero, because left and right are equally likely", "On average over many moments it is zero. In any single moment it hardly ever is.", "chance-cancels"], [`About ${n.toLocaleString("en-US")} hits`, "That would be so if every single hit came from the same side. With so many hits, chance never gets that one-sided.", "steps-in-a-row"]],
            solution: ["Each hit counts as plus one from the left and minus one from the right. That is a random walk.", `After ${n.toLocaleString("en-US")} steps it is typically √${n.toLocaleString("en-US")} = ${num(s)} away from zero.`, `So the leftover push is that of about ${num(s)} hits, now to one side and now to the other.`],
            sense: `That is ${num(100 / s)} percent of all the hits. The more hits there are, the smaller this share.`,
            because: "It is the same as with coins: the number of heads minus the number of tails is typically the root of the number of flips.",
          };
        },
        (r) => {
          const [f, sp] = r.pick([[100, 10], [10000, 100], [1000000, 1000]] as const), who = r.pick(PEOPLE);
          return {
            question: `${who} compares two grains in the same water. One has ${f.toLocaleString("en-US")} times the mass of the other. How do their average energies and their speeds compare?`,
            right: [`Equal energies, and the heavy one is ${num(sp)} times slower`, `½ m v² is the same for both, so v² is ${f.toLocaleString("en-US")} times smaller and v is ${num(sp)} times smaller.`],
            wrong: [[`Equal energies, and the heavy one is ${f.toLocaleString("en-US")} times slower`, "The energy holds the square of the speed. So take the root of the mass ratio.", "lost-root"], ["The heavy one has no energy of motion, since heat moves only small things", "It has the same 3/2 kT. In a heavy thing this makes less speed, but not no speed.", "only-small-things"]],
            solution: ["Both trade energy with the same molecules, so both have 3/2 kT on average.", `½ m v² is equal, and m is ${f.toLocaleString("en-US")} times larger. So v² is ${f.toLocaleString("en-US")} times smaller.`, `The speed is √${f.toLocaleString("en-US")} = ${num(sp)} times smaller.`],
            sense: "Go on like this up to a football, and the speed is far too small for any microscope.",
            because: "It is the same rule by which in a mixture of gases the heavy molecules are the slow ones.",
          };
        },
        (r) => {
          const t = r.pick([60, 70, 80, 90]), start = r.pick([10, 15, 20]);
          return {
            question: `Water with fine dust is warmed from ${start} to ${t} °C. The dance of the grains gets much livelier. There are two reasons. Which ones?`,
            right: ["The molecules kick harder, and warm water is thinner, so it brakes less", "Both help the grain to get farther. The second one even does more than the first."],
            wrong: [["The molecules kick harder, and that is all. The water stays the same", "Warm water is a good deal thinner than cold water. Oil in a pan shows the same even more clearly.", "one-of-two"], ["The heat makes currents, and they carry the grains to and fro", "Currents carry neighbors the same way. The dance is there without them, and each grain does its own.", "looked-for-fault"]],
            solution: ["How far a grain gets goes with kT and against the drag of the water.", `kT grows by only ${num(((t - start) / (start + 273)) * 100, 2)} percent, because the temperature counts from absolute zero.`, "But the drag falls to less than a half, because warm water flows more easily.", "Both work the same way, and the grains get farther."],
            sense: "Honey shows it in the kitchen: warm honey runs and cold honey hardly does.",
            because: "If only kT counted, the dance would hardly change between a cold and a hot day, and it does.",
          };
        },
        (r) => {
          const [thing, why2] = r.pick([["A sunken log", "log"], ["A large stone", "stone"], ["An anchored buoy", "buoy"], ["A steel ball on a thread", "ball"]] as const);
          return {
            question: `${thing} in a quiet lake is hit by far more molecules in a second than a speck of dust. Why does nobody see the ${why2} dance?`,
            right: ["So many hits cancel almost perfectly, and what is left has a large mass to move", "Both work the same way: a small push is left over, and it has much to move."],
            wrong: [["Molecules are too small to move something so large", "Together they carry the whole weight of a ship. They could move it, if they did not cancel so well.", "only-small-things"], ["The molecules flow around a large thing and do not hit it", "They hit every bit of its surface, all the time and from all sides. That is the pressure of the water.", "calm-means-nothing"]],
            solution: ["The number of hits is enormous, so the difference between the two sides is a tiny share of them.", "The small push that is left over would move a speck. Here it has to move something many trillions of times heavier.", `So the ${why2} trembles by an amount that nobody can see.`],
            sense: "The average energy of this trembling is the same as for the speck, 3/2 kT.",
            because: `Take fine powder with the same weight as the ${why2} and put it into the same lake, and every grain of it dances.`,
          };
        },
      ],
      3: [
        (r) => {
          const who = r.pick(PEOPLE), gap = r.pick([10, 20, 30]), real = r.pick(["2 mm", "5 mm", "3 mm"]);
          return {
            question: `By theory a certain grain in water has a speed of about ${real} per second. ${who} marks its place every ${gap} seconds, divides the way by the time, and gets a speed many thousand times smaller. What went wrong?`,
            right: ["Only the leftover of a long zigzag was measured", "Between two marks the grain turned countless times. The straight line from one to the other is not the way that the grain has gone."],
            wrong: [["The theory is wrong for such large things as grains", "It holds for them as well. Measured fast enough, the speed is just what the theory says.", "only-small-things"], ["The grain had already slowed down when the measuring began", "It does not slow down in the long run. At each moment it has the same average speed as before.", "runs-down"]],
            solution: ["The water stops the grain within less than a millionth of a second, and a new kick sends it another way.", `In ${gap} seconds this happens many millions of times.`, "The way back and forth cancels for the most part. The line between two marks is only what is left over.", "So dividing it by the time does not give the speed."],
            sense: "The way from home to work and back home has a length, though the leftover is zero.",
            because: `Mark the place ten times as often, and the "speed" found in this way comes out about three times larger. A real speed would not depend on how often one looks.`,
          };
        },
        (r) => {
          const f = r.pick([4, 9, 16, 25, 100]), s = Math.sqrt(f), T = r.pick([10, 20, 30, 40]);
          return {
            question: `A student marks the place of a dancing grain every ${T} seconds, joins the marks by straight lines and adds up their lengths. Then the same dance is marked ${f} times as often. How does the total length of the lines change?`,
            right: [`It gets about ${s} times longer`, `There are ${f} times as many lines, and each one is only √${f} = ${s} times shorter.`],
            wrong: [["It stays the same, for it is the same dance", "The dance is the same, but the lines cut off fewer corners now. The true path has more and more corners the closer you look.", "one-of-two"], [`It gets ${f} times longer`, `There are ${f} times as many lines, that is true. But each of them covers less time and is shorter.`, "one-of-two"]],
            solution: [`In a time ${f} times shorter the grain gets √${f} = ${s} times less far, because the distance goes with the root of the time.`, `So every line is ${s} times shorter.`, `But there are ${f} times as many of them: ${f} / ${s} = ${s} times the length in all.`],
            sense: "This goes on until you mark it so often that you see the grain fly straight between two kicks, after less than a millionth of a second.",
            because: "The same happens with a rugged coast: the shorter the measuring stick, the longer the coast.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), load = r.pick(["lift a tiny weight on a thread", "drive a tiny dynamo", "drive a tiny pump"]);
          return {
            question: `${who} wants to use the dance of a grain: a little wheel with a catch that lets it turn only one way. The kicks should then turn it and ${load}, without fuel, in water of one temperature. What happens?`,
            right: ["Nothing on average, for the catch trembles as well", "It lets the wheel slip back. A catch that light kicks can lift is itself lifted by kicks, just as often as needed to cancel the gain."],
            wrong: [["It works, but only very slowly", "It does not work at all on average. The catch jumps up by itself from time to time, and then the wheel turns back.", "one-of-two"], ["It works until the grain has used up its motion", "The grain does not run down. The trouble is the catch, which dances like everything else.", "runs-down"]],
            solution: ["To turn the wheel forward, a kick must lift the catch.", "If kicks of size kT can do that, then the catch also has the energy to jump by itself now and then.", "While it is up, the wheel can turn back.", "At one temperature the two happen equally often, so nothing is won."],
            sense: "If the catch were kept colder than the wheel, it would work. But then heat flows from warm to cold, and that is an ordinary engine.",
            because: "A machine that turned heat into work at one temperature would run on the warmth of the sea forever. All tries to build one have failed.",
          };
        },
        (r) => {
          const p = r.pick(["a tenth", "a hundredth"]), grain = r.pick(["A drop of oil", "A glass bead", "A speck of soot"]);
          return {
            question: `${grain} floats in air and is watched so fast that its true speed can be seen between two kicks. Then most of the air is pumped out, down to ${p}, at the same temperature. What happens to its average speed?`,
            right: ["It stays the same, though there are fewer kicks", "The average energy is 3/2 kT at any pressure. With fewer hits the grain only flies farther before it is turned."],
            wrong: [["It gets smaller, because there are fewer kicks", "There are fewer kicks, and also less drag. The two go down together.", "one-of-two"], ["It gets larger, because there is less air to brake it", "Less brakes it, that is true. But less kicks it as well.", "one-of-two"]],
            solution: ["The grain trades energy with the molecules of the air. In the long run this gives it 3/2 kT.", "Fewer molecules mean slower trading, but the balance is at the same place.", "So the speed is the same, and only the zigzag has longer pieces."],
            sense: "A spoon in hot tea also gets as warm as the tea, whether it is stirred fast or slowly. It only takes longer.",
            because: "The law ½ m v² = 3/2 k T has no pressure in it. If the speed did depend on the pressure, the grain could be warmer than the air around it.",
          };
        },
      ],
    }),
  },
  {
    id: "typical-trembling", name: "How far something trembles",
    spot: "Something is held in place by a spring, a fiber or a voltage, and heat makes it tremble. You are asked how much, or what would change it.",
    teach: [
      "Think of a marble in a bowl on a table that somebody keeps shaking. How far up the side does it roll? In a steep bowl hardly at all, in a flat one far. How the bowl is shaken in detail does not matter, only how strongly.",
      "Anything on a spring sits in such a bowl. Its energy is ½ × stiffness × distance², and heat gives this ½ kT on average. The halves cancel: distance² = kT/stiffness. The typical distance is the root of that. A twisted fiber obeys the same law with angles, and a capacitor with volts, where C stands in the place of the stiffness.",
      "See what is missing in the law: the air, the friction, the mass. They decide how the trembling looks, ragged or smooth, quick or slow. How wide it is depends on the temperature and the stiffness alone.",
    ],
    plan: [
      "What is stretched, twisted or charged, and what plays the part of the stiffness?",
      "Write ½ × stiffness × (size)² = ½ k T. The halves cancel.",
      "Divide kT by the stiffness, and take the root at the end.",
      "To compare, remember the root: four times the stiffness or a quarter of the temperature halves the trembling.",
      "Air or drag? They do not enter.",
    ],
    say: {
      ask: "An instrument trembles because molecules of air hit it. Why does it not help to pump the air away?",
      points: ["Without air there are fewer kicks", "But air also brakes the motion", "Both go down together", "The size depends only on temperature and stiffness", "Even without air the atoms of the fiber jiggle"],
      model: "The air does two things: it kicks the instrument, and it brakes it. If I take the air away, both get weaker together. Each kick matters more, because the swing lasts longer. The average size stays as it was, for it depends only on the temperature and on the stiffness. And in the end the atoms of the fiber itself keep it going. Only cooling or a stiffer fiber helps.",
    },
    step: "The mirror that will not rest",
    before: { lesson: "statistical-mechanics", what: "why every way to hold energy gets ½ kT" },
    make: (r, level): Made | null => {
      const kinds = [
        { thing: "A tiny mirror hangs on a fiber with a stiffness of", unit: "N·m per radian", ask: "By what angle does it typically tremble", out: "millionths of a radian", powers: [-15, -14, -13, -12], up: 1e6, stiff: "fiber", sizes: [1, 2, 4, 5, 8], what: "κ θ²" },
        { thing: "The fine needle of a microscope for atoms sits on a spring with a stiffness of", unit: "N/m", ask: "How far does its tip typically tremble", out: "millionths of a millimeter", powers: [-2, -1, 0], up: 1e9, stiff: "spring", sizes: [1, 2, 4, 5, 8], what: "K x²" },
        { thing: "A glass bead is held in water by a beam of light, as if on a spring with a stiffness of", unit: "N/m", ask: "How far does it typically tremble along one line", out: "millionths of a millimeter", powers: [-6, -5, -4], up: 1e9, stiff: "trap", sizes: [1, 2, 4, 5, 8], what: "K x²" },
        { thing: "A capacitor in a closed loop has", unit: "farads", ask: "By how much does its voltage typically tremble", out: "millionths of a volt", powers: [-13, -12, -11, -10], up: 1e6, stiff: "capacitor", sizes: [1, 2, 4, 5, 8], what: "C V²" },
      ] as const;
      const K = r.pick(kinds), a = r.pick(K.sizes), p = r.pick(K.powers), S = a * 10 ** p, T = r.pick([280, 290, 293, 300, 310, 320]), kT = k * T, size = Math.sqrt(kT / S) * K.up, exact = num(size, 4), plain = p >= -2, stiff = plain ? num(S) : `${a === 1 ? "" : `${a} × `}10${raised(p)}`, cap = K.stiff === "capacitor";
      if (level === 1) {
        if (r.chance(0.4)) {
          const f = r.pick([4, 9, 16, 25, 100]), by = r.int(0, 2), old = r.pick([0.2, 0.3, 0.4, 0.6, 1, 1.2, 1.5, 2, 3, 5]), value = by === 1 ? old * Math.sqrt(f) : old / Math.sqrt(f);
          const [change, letter] = ([[`the fiber is exchanged for one that is ${f} times stiffer`, "κ is"], [`the fiber is exchanged for one that is ${f} times softer`, "κ is"], [`everything is cooled to 1/${f} of the absolute temperature`, "T is"]] as const)[by];
          return {
            question: `A hanging mirror trembles from heat by typically ${amount(old, "thousandths of a radian")}. Now ${change}. By how much does it tremble then?`,
            right: { value, why: `θ² = k T/κ, and ${letter} ${by === 0 ? `${f} times larger` : `${f} times smaller`}. So θ² changes by ${f} and θ by √${f} = ${Math.sqrt(f)}.` },
            wrong: [
              { value: by === 1 ? old * f : old / f, why: "That would be right for θ². The angle itself changes only by the root.", mistake: "lost-root", work: [`${num(old)} ${by === 1 ? "×" : "/"} ${f} = ${num(by === 1 ? old * f : old / f)}`] },
              { value: by === 1 ? old / Math.sqrt(f) : old * Math.sqrt(f), why: by === 0 ? "A stiffer fiber holds the mirror better, so it must tremble less." : by === 1 ? "A softer fiber holds the mirror less well, so it must tremble more." : "Less heat must mean less trembling.", mistake: "upside-down", work: [`${num(old)} ${by === 1 ? "/" : "×"} ${Math.sqrt(f)} = ${num(by === 1 ? old / Math.sqrt(f) : old * Math.sqrt(f))}`] },
              { value: old, why: by === 2 ? "The fiber holds as before, that is true. But the kicks are weaker now." : `The kicks are as strong as before, that is true. But now the fiber holds the mirror ${by === 0 ? "more" : "less"} tightly.`, mistake: "one-of-two", work: ["As much as before"] },
            ],
            typed: { unit: "thousandths of a radian", hint: "½ κ θ² = ½ k T. What happens to θ², and what to θ?" },
            solution: ["On average ½ κ θ² = ½ k T, so θ² = k T/κ.", `Here ${letter} ${by === 0 ? `${f} times as large, so θ² is ${f} times smaller` : by === 1 ? `${f} times smaller, so θ² is ${f} times larger` : `${f} times smaller, so θ² is ${f} times smaller`}.`, `θ changes by the root of that, ${Math.sqrt(f)}: ${num(old)} ${by === 1 ? "×" : "/"} ${Math.sqrt(f)} = ${num(value)} thousandths of a radian.`],
            sense: by === 1 ? "A softer fiber also turns farther for the current that you want to measure. But it trembles more as well, so the gain is smaller than it looks." : "The root makes improvements expensive: ten times less trembling takes a hundred times the effort.",
            proof: () => (old * trembling(by === 0 ? f : by === 1 ? 1 / f : 1, by === 2 ? 1 / f : 1)) / trembling(1, 1),
          };
        }
        if (size < 0.02 || size > 9000) return null;
        return {
          question: `${K.thing} ${stiff} ${K.unit}. kT is ${n3(kT)} J. ${K.ask}? Give it in ${K.out}.`,
          right: { value: size, why: `½ ${K.what} = ½ k T, so the square is ${n3(kT)} / ${stiff.includes("×") ? `(${stiff})` : stiff}, and the root is ${num(size)} ${K.out}.` },
          wrong: [
            { value: size * Math.sqrt(3), why: `You used 3 kT, the share of motion in all three directions. ${cap ? "A capacitor holds its energy in one way only, and that way" : `There is only one way to ${K.stiff === "fiber" ? "twist" : "stretch"} here, and it`} gets a single ½ kT.`, mistake: "miscounted", work: [`√3 × ${exact} = ${num(size * Math.sqrt(3))}`] },
            { value: size / Math.sqrt(2), why: "The ½ stands on both sides, in the energy and in ½ kT. So it cancels.", mistake: "miscounted", work: [`${exact} / √2 = ${num(size / Math.sqrt(2))}`] },
            { value: size * 1000, why: "A power of ten has slipped. Under the root powers of ten are halved.", mistake: "units-mixed", work: [`1,000 times too large: ${num(size * 1000)}`] },
          ],
          typed: { unit: K.out, hint: `The stored energy is ½ ${K.what}, and heat gives it ½ kT.` },
          solution: [`Heat gives the stored energy ½ ${K.what} an average of ½ k T. The halves cancel.`, `The square is kT / ${cap ? "C" : "stiffness"} = ${n3(kT)} / ${stiff.includes("×") ? `(${stiff})` : stiff} = ${n3(kT / S)}.`, `Its root is ${n3(Math.sqrt(kT / S))}, which is ${num(size)} ${K.out}.`],
          sense: K.stiff === "fiber" ? "A beam of light that falls on the mirror is turned by twice this angle, and on a far wall that can be seen." : cap ? "Any amplifier joined to this capacitor hears the trembling as a hiss." : "An atom is about 0.2 millionths of a millimeter wide.",
          proof: () => trembling(S, kT) * K.up,
        };
      }
      if (level === 2) {
        if (cap || size < 0.02 || size > 9000) return null;
        const seen = round(size, 3), inPlain = seen / K.up, one = plain ? 1 : 10 ** p, value = kT / inPlain ** 2 / one, warm = r.chance(0.35);
        if (warm) {
          const T2 = round((S * inPlain * inPlain) / k, 3), t2 = r.pick([0.5, 0.6, 0.7, 0.8, 0.9]), T3 = T2 * t2 * t2;
          // The bead floats in water, which would freeze.
          if (K.stiff === "trap") return null;
          return {
            question: `${K.thing} ${stiff} ${K.unit}. At ${num(T2)} K it trembles by typically ${num(seen)} ${K.out}. You want to bring that down to ${num(100 * t2)} percent. To what temperature must you cool it, if nothing else may be changed?`,
            right: { value: T3, why: `The square goes with T, and ${t2}² = ${num(t2 * t2)}. So T = ${num(T2)} × ${num(t2 * t2)} = ${num(T3)} K.` },
            wrong: [
              { value: T2 * t2, why: "You let the trembling itself go with the temperature. It is the square that does.", mistake: "lost-root", work: [`${num(T2)} × ${t2} = ${num(T2 * t2)} K`] },
              { value: T2 * Math.sqrt(t2), why: "You took the root of the ratio. But the temperature goes with the square of the size, so square it.", mistake: "lost-root", work: [`${num(T2)} × √${t2} = ${num(T2 * Math.sqrt(t2))} K`] },
              { value: T3 - 273, why: "That is the temperature in °C, or nearly so. The question asks for kelvins.", mistake: "units-mixed", work: [`${num(T3)} − 273 = ${num(T3 - 273)}`] },
            ],
            typed: { unit: "K", hint: "The square of the trembling goes with T. By which factor must the square shrink?" },
            solution: [`The trembling has to shrink to ${t2} of what it is.`, `Its square then shrinks to ${t2} × ${t2} = ${num(t2 * t2)}.`, "The square is kT/stiffness, so the temperature must shrink by the same factor.", `T = ${num(T2)} × ${num(t2 * t2)} = ${num(T3)} K.`],
            sense: "Pumping out the air would not help at all. Only temperature and stiffness count.",
            proof: () => solve((q) => trembling(S, k * q) * K.up - seen * t2, 1, 400),
          };
        }
        return {
          question: `${K.thing.replace(" with a stiffness of", " of unknown stiffness")}. At ${T} K it trembles from heat by typically ${num(seen)} ${K.out}. How stiff is the ${K.stiff}? Give it in ${plain ? "" : `10${raised(p)} `}${K.unit}. (k = 1.38 × 10⁻²³ J/K)`,
          right: { value, why: `The stiffness is kT divided by the square of the trembling: ${n3(kT)} / (${n3(inPlain)})² = ${n3(value * one)} ${K.unit}.` },
          wrong: [
            { value: value * 3, why: "You used 3 kT. There is only one direction of stretching here, so ½ kT stands against ½ × stiffness × size².", mistake: "miscounted", work: [`3 × ${n3(kT)} / (${n3(inPlain)})² = ${n3(value * 3 * one)}`] },
            { value: value / 2, why: "The ½ stands on both sides and cancels.", mistake: "miscounted", work: [`${n3(kT)} / (2 × (${n3(inPlain)})²) = ${n3((value / 2) * one)}`] },
            { value: (value * (T - 273)) / T, why: `You used ${T - 273}, the temperature in °C. kT counts from absolute zero.`, mistake: "units-mixed", work: [`1.38 × 10⁻²³ × ${T - 273} / (${n3(inPlain)})² = ${n3(((value * (T - 273)) / T) * one)}`] },
          ].filter((w) => w.value > 0),
          typed: { unit: plain ? K.unit : `× 10${raised(p)} ${K.unit}`, hint: "½ × stiffness × (size)² = ½ k T. Solve for the stiffness, with everything in plain units." },
          solution: [`In plain units the trembling is ${n3(inPlain)} ${K.stiff === "fiber" ? "radians" : "m"}, and its square is ${n3(inPlain ** 2)}.`, `kT = 1.38 × 10⁻²³ × ${T} = ${n3(kT)} J.`, "½ × stiffness × (size)² = ½ k T, so the stiffness is kT divided by the square.", `${n3(kT)} / ${under(inPlain ** 2)} = ${n3(value * one)} ${K.unit}.`],
          sense: "This is how such soft springs are really measured: nobody touches them, one only watches them tremble.",
          proof: () => solve((q) => trembling(q, kT) - inPlain, S / 20, S * 20) / one,
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const kap = r.pick([1, 2, 4, 5, 8]) * 10 ** r.pick([-14, -13]), L = r.pick([2, 3, 4, 5, 6, 8, 10]), th = Math.sqrt(kT / kap), value = 2 * th * L * 1000;
        return {
          question: `A tiny mirror hangs on a fiber with a stiffness of ${num(kap)} N·m per radian, at ${T} K. A beam of light goes from the mirror to a wall ${L} m away. By how many millimeters does the spot on the wall typically wander? (k = 1.38 × 10⁻²³ J/K)`,
          right: { value, why: `The mirror trembles by √(k T/κ) = ${n3(th)} radians. The beam turns by twice that, and over ${L} m this is ${num(value)} mm.` },
          wrong: [
            { value: value / 2, why: "You let the beam turn with the mirror. A mirror that turns by θ turns the reflected beam by 2 θ.", mistake: "miscounted", work: [`${n3(th)} × ${L} m = ${num(value / 2)} mm`] },
            { value: th * 1e3, why: "That is the angle of the mirror, in thousandths of a radian. The question asks about the spot on the wall.", mistake: "stopped-early", work: [`√(k T/κ) = ${n3(th)}`] },
            { value: value * Math.sqrt(3), why: "You used 3 kT. The mirror can twist in one way only, and that way gets ½ kT.", mistake: "miscounted", work: [`√(3 k T/κ) = ${n3(th * Math.sqrt(3))}`, `2 × ${n3(th * Math.sqrt(3))} × ${L} m = ${num(value * Math.sqrt(3))} mm`] },
          ],
          typed: { unit: "mm", hint: "First the angle of the mirror. Then: by how much does a reflected beam turn when the mirror turns?" },
          solution: [`kT = 1.38 × 10⁻²³ × ${T} = ${n3(kT)} J.`, `θ² = k T/κ = ${n3(kT)} / ${under(kap)} = ${n3(th * th)}, so θ = ${n3(th)} radians.`, `The reflected beam turns by twice this angle, ${n3(2 * th)} radians.`, `Over ${L} m that moves the spot by ${n3(2 * th)} × ${L} = ${n3(value / 1000)} m, or ${num(value)} mm.`],
          sense: "You see the hits of single molecules, added up, with your bare eyes on a wall.",
          proof: () => Math.tan(2 * trembling(kap, kT)) * L * 1000,
        };
      }
      if (kind === 1) {
        const one = r.pick([0.2, 0.3, 0.4, 0.5, 0.8, 1, 2]), f = r.pick([4, 5, 10, 20, 25, 50]), [what, out] = r.pick([["mirror", "thousandths of a radian"], ["needle", "millimeters on its scale"], ["voltmeter", "millionths of a volt"]] as const), who = r.pick(PEOPLE);
        return {
          question: `A ${what} trembles from heat by typically ${amount(one, out)}. ${who} wants to know its true middle to within ${num(one / f)} ${out}, and takes the average of many looks, far enough apart in time to be independent. About how many looks does it take?`,
          right: { value: f * f, why: `The error of an average of N looks is ${one}/√N. It must be ${f} times smaller, so N = ${f}² = ${f * f}.` },
          wrong: [
            { value: f, why: "You let the error shrink evenly with the number of looks. The errors undo each other only in part, so it shrinks with the root.", mistake: "lost-root", work: [`${one} / ${num(one / f)} = ${f}`] },
            { value: 1, why: "A single look can be off by as much as the thing trembles. It hardly ever hits the exact middle.", mistake: "chance-cancels", work: ["The trembling is zero on average, so one look will do."] },
            { value: 2 * f * f, why: "There is no 2 in it. The squares of the errors add up, and their average is taken.", mistake: "miscounted", work: [`2 × ${f}² = ${2 * f * f}`] },
          ],
          typed: { unit: "looks", hint: "The sum of N random errors grows as √N. And the average is the sum divided by N." },
          solution: ["Each look is off by chance, as much to one side as to the other.", `The sum of N such errors is typically √N × ${one}, like a random walk.`, `The average is this sum divided by N, so its error is ${one} / √N.`, `This must be ${num(one / f)}. So √N = ${f}, and N = ${f * f}.`],
          sense: "Patience helps against the trembling, but it is costly: ten times better takes a hundred times as long.",
          proof: () => { let n = 0, left = one * one; do { n++; left = (one * one * n) / (n * n); } while (Math.sqrt(left) > (one / f) * (1 + 1e-9)); return n; },
        };
      }
      const f = r.pick([4, 9, 16, 25, 36]), signal = r.pick([2, 3, 4, 5, 6, 8]), soft = r.chance(0.5), s = Math.sqrt(f), now = signal * s;
      const whose = r.pick(["A weak current", "A tiny magnet nearby", "The pull of a small lead ball", "The push of a beam of light"]);
      return {
        question: `${whose} turns a hanging mirror by ${signal} times as much as the mirror trembles from heat. ${soft ? `Now the fiber is replaced by one that is ${f} times softer.` : `Now everything is cooled to 1/${f} of the absolute temperature, and the fiber keeps its stiffness.`} How many times larger than the trembling is the turn then?`,
        right: { value: now, why: soft ? `The turn grows ${f} times and the trembling √${f} = ${s} times. So the turn stands out ${s} times better: ${signal} × ${s} = ${now}.` : `The turn stays, and the trembling shrinks √${f} = ${s} times. So the turn stands out ${s} times better: ${signal} × ${s} = ${now}.` },
        wrong: [
          { value: signal * f, why: soft ? "The turn does grow that much. But the softer fiber also trembles more." : "It is the square of the trembling that goes with the temperature. The trembling itself shrinks by the root.", mistake: soft ? "one-of-two" : "lost-root", work: [`${signal} × ${f} = ${signal * f}`] },
          { value: signal, why: soft ? "Both grow, that is true. But the turn grows in step with the softness and the trembling only with its root." : "The trembling gets weaker in the cold, while the turn stays as it is.", mistake: "one-of-two", work: [`${signal}, as before`] },
          { value: signal / s, why: soft ? "Then a softer fiber would make things worse. Try the numbers: the turn gains more than the trembling." : "Cooling makes the trembling smaller, so the turn stands out better and not worse.", mistake: "upside-down", work: [`${signal} / ${s} = ${num(signal / s)}`] },
        ],
        typed: { unit: "times", hint: soft ? "The turn is force divided by stiffness. And how does the trembling depend on the stiffness?" : "How does the trembling depend on the temperature? And the turn?" },
        solution: soft
          ? [`The turn is the turning force divided by the stiffness, so it gets ${f} times as large.`, `The trembling is √(k T/κ), so it gets √${f} = ${s} times as large.`, `Their ratio grows by ${f} / ${s} = ${s}.`, `${signal} × ${s} = ${now}.`]
          : ["The turn is the turning force divided by the stiffness. Both are as before.", `The trembling is √(k T/κ), so it gets √${f} = ${s} times smaller.`, `So the ratio grows by ${s}.`, `${signal} × ${s} = ${now}.`],
        sense: soft ? "A softer fiber does help. The price is that everything becomes slower, and each look takes longer." : "This is why the finest instruments work close to absolute zero.",
        proof: () => { const [a1, a2] = [trembling(1, 1), trembling(soft ? 1 / f : 1, soft ? 1 : 1 / f)], twist = signal * a1; return (twist / (soft ? 1 / f : 1)) / a2; },
      };
    },
  },
  {
    id: "hiss", name: "The hiss of a resistor",
    spot: "A wire, a resistor, a radio or an amplifier makes a noise by itself. The formula is V² = 4 k T R Δf.",
    teach: [
      "Imagine a hall full of people who all shuffle about at random. Now and then a few more happen to stand on the left than on the right. The electrons in a wire do this all the time, and each small crowding is a small voltage, now one way and now the other. An amplifier turns it into a hiss.",
      "Why does the resistance come in? A resistor is what eats up a current: it turns it into the jiggling of its atoms. If it only ate, any loop would soon be dead quiet, colder than its surroundings. So it must give back as much as it eats, by random kicks. A stronger eater must also be a stronger kicker.",
      "The amount goes with the temperature, the resistance and the width of the band to which you listen: V² = 4 k T R Δf. Mind the square. It is the power of the hiss that goes with T. The voltage goes with the root of T.",
      "Two hisses that know nothing of each other add their squares, like the two short sides of a right triangle.",
    ],
    see: {
      demo: { plot: "tuner" },
      guess: "Tune this loop to 1,000 kHz with Q = 50, and read off how much it still hears of a station at 900 kHz. Then set Q = 25, which means twice the resistance. Will it hear a narrower or a wider piece of the hiss?",
      saw: "A wider one: 19% of the station at 900 kHz comes through, and not 9%. With twice the resistance the peak is twice as wide, but the same hiss would drive only half the current, a quarter of the square. Together that is half. Yet the coil must still get its ½ kT. So the hiss of twice the resistance must be twice as strong in the square, and that is why R stands in 4 k T R.",
    },
    plan: [
      "Which of T, R and Δf changes, and by which factor?",
      "V² changes by the same factor. If several change, multiply the factors.",
      "Take the root to get V.",
      "Several sources: add the squares, and take the root at the end.",
    ],
    say: {
      ask: "Why do radio astronomers cool the first amplifier of their telescope with liquid helium?",
      points: ["Its electrons jiggle with heat and make a hiss", "The signals from space are weaker than this hiss", "The square of the hiss goes with the temperature", "So cooling to a few kelvins makes it much smaller"],
      model: "The electrons in the parts of an amplifier jiggle, because the parts are warm. That gives a hiss that nobody can switch off, and a signal from a far galaxy can be weaker than that. The square of the hiss voltage goes with the absolute temperature. From 300 K down to 3 K it gets a hundred times smaller in power and ten times smaller in voltage. Then the galaxy can be heard.",
    },
    step: "The hiss in a wire",
    before: { lesson: "resonance", what: "how a loop of coil and capacitor answers near its own rhythm" },
    make: (r, level): Made | null => {
      /** The noise of a resistor from the balance in a loop: the coil must end up with ½ kT, whatever R and L are. */
      const fromLoop = (T: number, R: number, band: number, L = 0.02) => {
        // The area under 1/(1 + x²), added up in strips that get wider far out.
        const peak = area((u) => Math.cosh(u) / (1 + Math.sinh(u) ** 2), -14, 14, 3000);
        return Math.sqrt((((k * T) / L) * R * R * 2 * Math.PI) / (peak * (R / (2 * L))) * band);
      };
      const what = r.pick(["A resistor", "The input of an amplifier", "A long thin wire", "The antenna circuit of a receiver"]);
      if (level === 1) {
        const f = r.pick([4, 9, 16, 25, 100]), s = Math.sqrt(f), V = r.pick([2, 3, 4, 5, 6, 8, 12, 15, 20, 30]), up = r.chance(0.5), by = r.int(0, 2), value = up ? V * s : V / s;
        const change = [up ? `it is taken out of a deep cold box, and its temperature, counted from absolute zero, becomes ${f} times as high` : `it is cooled to 1/${f} of its absolute temperature`, `it is exchanged for one with ${up ? `${f} times the resistance` : `1/${f} of the resistance`}`, `a filter ${up ? `is opened, so that ${f} times as wide a band gets through` : `lets only 1/${f} of the band through`}`][by];
        if (value === 1) return null;
        return {
          question: `${what} makes a noise of ${V} millionths of a volt. Then ${change}. Nothing else changes. How large is the noise now?`,
          right: { value, why: `V² goes with ${["T", "R", "Δf"][by]}, so it gets ${f} times ${up ? "larger" : "smaller"}, and V gets √${f} = ${s} times ${up ? "larger" : "smaller"}.` },
          wrong: [
            { value: up ? V * f : V / f, why: "That is right for V². The voltage itself changes only by the root.", mistake: "lost-root", work: [`${V} ${up ? "×" : "/"} ${f} = ${num(up ? V * f : V / f)}`] },
            { value: V, why: "The noise is no fixed fault of the thing. It goes with temperature, resistance and band.", mistake: "looked-for-fault", work: [`${V}, as before`] },
            { value: up ? V / s : V * s, why: `More of ${["T", "R", "Δf"][by]} must mean more noise.`, mistake: "upside-down", work: [`${V} ${up ? "/" : "×"} ${s} = ${num(up ? V / s : V * s)}`] },
          ],
          typed: { unit: "millionths of a volt", hint: "V² = 4 k T R Δf. What happens to V², and then to V?" },
          solution: ["The law speaks about the square: V² = 4 k T R Δf.", `${["T", "R", "Δf"][by]} gets ${f} times ${up ? "larger" : "smaller"}, and so does V².`, `V changes by √${f} = ${s}: ${V} ${up ? "×" : "/"} ${s} = ${num(value)} millionths of a volt.`],
          sense: "Because of the root one has to change a lot to win a little.",
          proof: () => (V * fromLoop(by === 0 ? (up ? 300 * f : 300 / f) : 300, by === 1 ? (up ? 1000 * f : 1000 / f) : 1000, by === 2 ? (up ? f : 1 / f) : 1)) / fromLoop(300, 1000, 1),
        };
      }
      if (level === 2) {
        const R = r.pick([1000, 5000, 10000, 20000, 50000, 100000, 200000, 500000, 1000000]), band = r.pick([1000, 3000, 5000, 10000, 20000, 100000, 1000000]), T = r.pick([77, 200, 280, 290, 300, 350, 400]), V = Math.sqrt(4 * k * T * R * band) * 1e6;
        if (V < 0.1 || V > 500) return null;
        const rs = R >= 1e6 ? "1 million" : num(R), bs = band >= 1e6 ? "1 million" : num(band);
        if (r.chance(0.35)) {
          const f = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8]), T1 = r.pick([280, 290, 300, 320, 350, 400]), value = T1 * f * f;
          return {
            question: `${what} hisses at ${T1} K. By cooling alone you want to bring its voltage of noise down to ${num(100 * f)} percent of what it is. To what temperature must you cool it?`,
            right: { value, why: `V² goes with T, and ${f}² = ${num(f * f)}. So T = ${T1} × ${num(f * f)} = ${num(value)} K.` },
            wrong: [
              { value: T1 * f, why: "You let the voltage go with T. It is the square of the voltage that does.", mistake: "lost-root", work: [`${T1} × ${f} = ${num(T1 * f)} K`] },
              { value: T1 * Math.sqrt(f), why: "You took the root of the ratio. But T goes with V², so the ratio has to be squared.", mistake: "lost-root", work: [`${T1} × √${f} = ${num(T1 * Math.sqrt(f))} K`] },
              { value: T1 * (1 - f * f), why: "So many degrees it has to be cooled down. The question asks for the temperature where it ends.", mistake: "stopped-early", work: [`${T1} − ${num(value)} = ${num(T1 - value)}`] },
            ],
            typed: { unit: "K", hint: "V² goes with T. What must happen to V²?" },
            solution: [`The voltage has to go down to ${f} of its value.`, `Then its square goes down to ${f} × ${f} = ${num(f * f)}.`, `V² = 4 k T R Δf, so T has to go down by the same factor: ${T1} × ${num(f * f)} = ${num(value)} K.`],
            sense: `Air turns liquid at about 80 K, and helium at 4 K.`,
            proof: () => solve((t) => fromLoop(t, 1000, 1) - f * fromLoop(T1, 1000, 1), 0.01, T1),
          };
        }
        if (r.chance(0.3)) {
          const v = round(V), value = (v * 1e-6) ** 2 / (4 * k * R * band);
          return {
            question: `A resistor of ${rs} ohms serves as a thermometer. In a band of ${bs} cycles per second its hiss has ${num(v)} millionths of a volt. How hot is it, in kelvins? (k = 1.38 × 10⁻²³ J/K)`,
            right: { value, why: `T = V²/(4 k R Δf), and that is ${num(value)} K.` },
            wrong: [
              { value: value * 4, why: "The 4 in V² = 4 k T R Δf was left out.", mistake: "miscounted", work: [`V² / (k R Δf) = ${num(4 * value)} K`] },
              { value: value - 273, why: "That is the temperature in °C. The question asks for kelvins.", mistake: "units-mixed", work: [`${num(value, 4)} − 273 = ${num(round(round(value, 4) - 273, 4), 4)}`] },
              { value: value * 2, why: "It is 4 k T and not 2 k T. With a plain 2 the coil in the loop would not get its full ½ kT.", mistake: "miscounted", work: [`V² / (2 k R Δf) = ${num(2 * value)} K`] },
            ],
            typed: { unit: "K", hint: "Solve V² = 4 k T R Δf for T. Turn the voltage into volts first." },
            solution: [`V = ${num(v)} × 10⁻⁶ V, so V² = ${n3((v * 1e-6) ** 2, 4)}.`, `4 k R Δf = 4 × 1.38 × 10⁻²³ × ${rs === "1 million" ? "10⁶" : rs} × ${bs === "1 million" ? "10⁶" : bs} = ${n3(4 * k * R * band, 4)}.`, `T = ${n3((v * 1e-6) ** 2, 4)} / ${under(4 * k * R * band, 4)} = ${num(value)} K.`],
            sense: "Such thermometers need no other thermometer to set them right, for the law contains only k. They are used close to absolute zero.",
            proof: () => solve((t) => fromLoop(t, R, band) - v * 1e-6, 1, 5000),
          };
        }
        return {
          question: `${what} has ${rs} ohms and is at ${T} K. How large is its voltage of noise in a band of ${bs} cycles per second, in millionths of a volt? (k = 1.38 × 10⁻²³ J/K)`,
          right: { value: V, why: `V² = 4 k T R Δf = ${n3((V * 1e-6) ** 2)}, and the root is ${num(V)} millionths of a volt.` },
          wrong: [
            { value: V / 2, why: "The 4 was left out. Under the root it makes a factor of 2.", mistake: "miscounted", work: [`√(k T R Δf) = ${num(V / 2)} × 10⁻⁶ V`] },
            { value: V * 1000, why: "A power of ten has slipped. Under a root the powers of ten are halved.", mistake: "units-mixed", work: [`1,000 times too large: ${num(V * 1000)}`] },
            { value: V / Math.sqrt(2), why: "It is 4 k T R Δf and not 2 k T R Δf.", mistake: "miscounted", work: [`√(2 k T R Δf) = ${num(V / Math.sqrt(2))} × 10⁻⁶ V`] },
            ...(T > 273 ? [{ value: V * Math.sqrt((T - 273) / T), why: `You took away 273. But ${T} K counts from absolute zero already.`, mistake: "units-mixed", work: [`√(4 k × ${T - 273} × R Δf) = ${num(V * Math.sqrt((T - 273) / T))} × 10⁻⁶ V`] }] : []),
          ],
          typed: { unit: "millionths of a volt", hint: "V² = 4 k T R Δf. Put in plain units, and take the root at the end." },
          solution: [`4 k T = 4 × 1.38 × 10⁻²³ × ${T} = ${n3(4 * k * T, 4)} J.`, `Times R Δf: V² = ${n3(4 * k * T, 4)} × ${rs === "1 million" ? "10⁶" : rs} × ${bs === "1 million" ? "10⁶" : bs} = ${n3((V * 1e-6) ** 2)}.`, `The root is ${n3(V * 1e-6)} V, or ${num(V)} millionths of a volt.`],
          sense: "For comparison, a good microphone gives about a thousandth of a volt when somebody speaks.",
          proof: () => fromLoop(T, R, band) * 1e6,
        };
      }
      const [a, b, c] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17], [9, 12, 15], [12, 5, 13], [7, 24, 25], [20, 21, 29]] as const);
      if (r.chance(0.5)) {
        const f = r.pick([4, 9, 16]), s = Math.sqrt(f), value = Math.hypot(a / s, b), who = r.pick(PEOPLE);
        return {
          question: `At the output of ${who}'s receiver two hisses come together: ${a} millionths of a volt from the antenna circuit, and ${b} millionths of a volt from the amplifier, with no connection between the two. Now the antenna circuit alone is cooled to 1/${f} of its absolute temperature. How large is the whole hiss then?`,
          right: { value, why: `The first hiss falls to ${a}/${s} = ${num(a / s)}. The squares add: √(${num(a / s)}² + ${b}²) = ${num(value)}.` },
          wrong: [
            { value: a / s + b, why: "You added the voltages. The two hisses are as often against each other as together, so their squares add.", mistake: "steps-in-a-row", work: [`${num(a / s)} + ${b} = ${num(a / s + b)}`] },
            { value: Math.hypot(a / f, b), why: "The voltage of the cooled part falls only by the root of the temperature.", mistake: "lost-root", work: [`${a} / ${f} = ${num(a / f)}`, `√(${num(a / f)}² + ${b}²) = ${num(Math.hypot(a / f, b))}`] },
            { value: c, why: "That is the hiss before the cooling.", mistake: "stopped-early", work: [`√(${a}² + ${b}²) = ${c}`] },
            { value: a / s, why: "The amplifier goes on hissing as before. Cooling the antenna circuit does nothing to it.", mistake: "one-of-two", work: [`${a} / ${s} = ${num(a / s)}`] },
          ],
          typed: { unit: "millionths of a volt", hint: "First the cooled hiss alone. Then: how do two hisses add that know nothing of each other?" },
          solution: [`V² of the antenna circuit goes with its temperature. So it falls ${f} times, and V falls √${f} = ${s} times, to ${num(a / s)}.`, `The amplifier stays at ${b}.`, `The two are as often in step as out of step, so their squares add: ${num(a / s)}² + ${b}² = ${num(value * value)}.`, `The root is ${num(value)} millionths of a volt.`],
          sense: "The larger of the two hisses rules. It pays to cool the part that hisses most.",
          proof: () => { let sum = 0; for (const i of [1, -1]) for (const j of [1, -1]) sum += (i * (a / s) + j * b) ** 2; return Math.sqrt(sum / 4); },
        };
      }
      const kk = r.pick([1, 1, 2, 3]), R1 = a * a * kk, R2 = b * b * kk, unit = r.pick([4, 5, 8, 10, 15, 20]), first = a * unit;
      return {
        question: `A resistor of ${num(R1)} thousand ohms makes a hiss of ${num(first)} millionths of a volt. A second one of ${num(R2)} thousand ohms, equally warm, is joined to it in a row. How large is the hiss of both together, in the same band?`,
        right: { value: c * unit, why: `Together they have ${num(R1 + R2)} thousand ohms. V² grows by ${num(R1 + R2)}/${num(R1)}, and V by the root, ${c}/${a}.` },
        wrong: [
          { value: (a + b) * unit, why: `The second one alone makes ${num(b * unit)}. But the two hisses are not in step, so their squares add and not they themselves.`, mistake: "steps-in-a-row", work: [`${num(first)} + ${num(b * unit)} = ${num((a + b) * unit)}`] },
          { value: (first * (R1 + R2)) / R1, why: "You let the voltage grow with the resistance. It is V² that does.", mistake: "lost-root", work: [`${num(first)} × ${num(R1 + R2)} / ${num(R1)} = ${num((first * (R1 + R2)) / R1)}`] },
          { value: b * unit, why: "That is the hiss of the second one alone. The first one hisses as well.", mistake: "stopped-early", work: [`${num(first)} × √(${num(R2)} / ${num(R1)}) = ${num(b * unit)}`] },
        ],
        typed: { unit: "millionths of a volt", hint: "What is the resistance of both in a row? And how does V go with R?" },
        solution: [`In a row the resistances add: ${num(R1)} + ${num(R2)} = ${num(R1 + R2)} thousand ohms.`, `V² = 4 k T R Δf, so V² grows by the factor ${num(R1 + R2)} / ${num(R1)} = ${num((R1 + R2) / R1)}.`, `V grows by the root of that, ${c}/${a}.`, `${num(first)} × ${c} / ${a} = ${num(c * unit)} millionths of a volt.`],
        sense: `The other way: the second one alone makes ${num(b * unit)}, and ${num(first)}² + ${num(b * unit)}² = ${num(c * unit)}². Both ways agree.`,
        proof: () => { let sum = 0; for (const i of [1, -1]) for (const j of [1, -1]) sum += (i * first + j * first * (fromLoop(300, R2, 1) / fromLoop(300, R1, 1))) ** 2; return Math.sqrt(sum / 4); },
      };
    },
  },
  {
    id: "same-light", name: "Equal heat, equal light", concept: true,
    spot: "Things of different stuff, color or size are equally hot, and the question is which gives out more light, or which way light flows between them.",
    teach: [
      "Think of two rooms with a wide door between them, one with a deep carpet and one with bare tiles, and children throw balls about in both. The carpet stops nearly every ball that lands on it, the tiles let most of them bounce on. For the number of balls in the air to stay steady, the children on the carpet must keep throwing new ones, and those on the tiles hardly any. In the end as many balls go through the door one way as the other.",
      "Light in a hot, closed oven is like that. A black wall swallows nearly all that falls on it, and it gives out much. A shiny wall swallows little and gives out little, but it throws the rest back. From every spot of either wall the same light comes: what it gives out, plus what it throws back.",
      "It has to be so for each color by itself. Put a filter for one color between two equally hot ovens. If one sent more, it would cool down and the other would heat up, all by itself. So the light in a closed oven depends on the temperature and on nothing else.",
      "Out in the open there is little to throw back. There the black thing really shines brighter than the bare metal.",
    ],
    see: {
      demo: { plot: "hotglow" },
      guess: "This is the light in an oven, color by color. There is a slider for the temperature. Why is there none for what the oven is made of? And if you go from 3,000 K to 6,000 K, where will the peak move?",
      saw: "The stuff makes no difference, so there is nothing to set. The peak moves from 176 to 353, twice as far, and the curve gets much higher at every color. Only the temperature can change the light in a closed oven.",
    },
    plan: [
      "Are the things in a closed space with one temperature, or out in the open?",
      "Closed: from every wall comes the same light, given out plus thrown back.",
      "Open: only what it gives out itself counts. Good swallowers give out much, shiny things little.",
      "Test your answer: would one thing heat up by itself at the cost of an equally warm one? Then it is wrong.",
    ],
    say: {
      ask: "A black pot and a shiny pot stand in a closed, glowing kiln. Why can you hardly tell them apart?",
      points: ["Both have the temperature of the kiln", "The black pot gives out much light itself", "The shiny one gives out little and throws back the light of the walls", "Both sums are equal, in every color"],
      model: "Both pots are as hot as the walls. The black one swallows all the light that falls on it and gives out a lot of its own. The shiny one gives out little, but it reflects the glow of the walls. Given out plus thrown back comes to the same for both, for every color. If it did not, one pot would get hotter than the other by itself. So they look alike.",
    },
    step: "Do the balance",
    make: fromCases({
      1: [
        (r) => {
          const [pale, dark] = r.pick([["white cup", "black cup"], ["shiny steel ball", "dark stone"], ["glazed white tile", "rough dark brick"], ["polished gold ring", "lump of coal"]] as const);
          return {
            question: `A ${pale} and a ${dark} lie for hours in a closed, glowing kiln. You look in through a tiny hole. Which one looks brighter?`,
            right: ["Neither. They look the same", "Each one gives out light and throws light back. For things as hot as the walls the sum is always the same."],
            wrong: [[`The ${dark}, since it gives out more light`, `It does give out more. But the ${pale} throws back more of the glow around it.`, "one-of-two"], [`The ${pale}, since it throws back more`, "It does throw back more. But it gives out less by itself.", "one-of-two"]],
            solution: ["Both have the temperature of the kiln.", "What a thing does not swallow, it throws back. And what it does not swallow, it does not give out either. So the sum of both is the same for all things in the kiln."],
            sense: "Potters know it: when the kiln has one temperature, the pots can hardly be seen against the wall.",
            because: "If one of them sent out more than the other, it would lose more than it gets back, and it would grow colder than the kiln by itself.",
          };
        },
        (r) => {
          const thing = r.pick(["a wooden table", "a cat", "a brick wall", "an apple"]);
          return {
            question: `It is pitch dark in the room, and everything is at room temperature. Does ${thing} give out light?`,
            right: ["Yes, in infrared, which our eyes cannot see", "Everything glows. At room temperature the glow lies far beyond red."],
            wrong: [["No, only hot things give out light", "Hot things give out light that we can see. Colder things glow too, only in a light that a heat camera can see.", "known-source"], ["No, for then it would get colder and colder", "It would, if nothing came back. But the walls around it glow as well, and it takes in just as much.", "one-of-two"]],
            solution: ["The charges in every warm thing jiggle, and jiggling charges give out light.", "At about 300 K nearly all of it is infrared. The things around give out the same, so nothing gets colder."],
            sense: "Hold your hand close to a cold window: it feels cold, because less infrared comes back from there.",
            because: "Heat a stone slowly to 1,000 K, and it glows red, first weakly and then strongly. It would be strange if the glow had begun all at once somewhere on the way.",
          };
        },
        (r) => {
          const [hot, vessel, dark, shiny] = r.pick([["Hot tea", "pot", "black", "shiny"], ["Soup for a picnic", "can", "black", "shiny"], ["Coffee", "pot", "dull dark", "polished"]] as const);
          return {
            question: `${hot} is to stay hot on a table for as long as possible. Only the light that the ${vessel} gives out matters here. Which is better, a ${dark} ${vessel} or a ${shiny} one?`,
            right: [`The ${shiny} one, because it gives out less light`, `What swallows little light also gives out little. Out in the open little light comes back from the cool room. So what counts is how much the ${vessel} gives out.`],
            wrong: [["It makes no difference, since both are equally hot", `That would be so in a closed oven with walls as hot as the ${vessel}. Here the walls are cool.`, "one-of-two"], [`The ${dark} one, because a dark skin keeps the heat in`, "A dark skin swallows light well, and for this very reason it gives out light well.", "one-of-two"]],
            solution: [`The hot ${vessel} gives out infrared light, and the cool room gives back much less.`, `A dark skin gives out a lot, a bare shiny metal very little. So the ${shiny} ${vessel} keeps its heat longer.`],
            sense: "That is why a thermos bottle has a mirror inside.",
            because: `Put both empty in front of a glowing stove, and the dark ${vessel} warms faster, because it swallows more of the infrared. What is good at swallowing it is good at giving it out.`,
          };
        },
        (r) => {
          const box = r.pick(["a wooden box painted white inside", "a cardboard box", "a steel box with bare walls"]);
          return {
            question: `Somebody drills a tiny hole into ${box}. Everything is at room temperature. By daylight the hole looks black, blacker than any paint. Why?`,
            right: ["Light that falls in is swallowed after many bounces", "At every bounce the walls take a part of it. So next to nothing finds the way out again."],
            wrong: [["The air in the box swallows the light", "Air lets light through. With no air at all the hole would be just as black.", "looked-for-fault"], ["Nothing comes out of the hole at all, since the box is cold", "Its own glow does come out, but in infrared. Heat the box until it glows, and the hole is the brightest spot.", "known-source"]],
            solution: ["A ray that goes in hits a wall, loses a part, hits the next wall, and so on.", "The hole is tiny, so it takes very many bounces to find it again. By then nearly all is swallowed."],
            sense: "The windows of a house look dark by day for the same reason.",
            because: "Make the hole as large as the whole side of the box, and it is not black any more, because the light gets out after one bounce.",
          };
        },
      ],
      2: [
        (r) => {
          const [a, b, color] = [...r.pick([["porcelain", "steel"], ["graphite", "polished platinum"], ["brick", "copper"], ["quartz", "coal"]] as const), r.pick(["red", "yellow", "blue", "infrared"])];
          return {
            question: `One closed oven is lined with ${a}, another one with ${b}. Both are at 1,300 K. A tube joins them, with a filter that lets only ${color} light through. Which way does more ${color} light flow?`,
            right: ["Neither, for equally much flows both ways", "Otherwise one oven would heat up and the other cool down by themselves, though they are equally hot."],
            wrong: [["None flows at all, since both are equally hot", "Very much flows, in both directions. Only the difference is zero.", "calm-means-nothing"], [`From the one whose walls give out more ${color} light`, `Those walls also swallow more ${color} light, and throw less of it back. The two balance.`, "one-of-two"]],
            solution: ["Suppose more light went from the first oven to the second.", "Then the second would get hotter and the first colder, with no help from outside.", "Between equally hot things that never happens.", `So the ${color} light in both must be equally strong. And since the filter could have any color, this holds for each color.`],
            sense: "So a small hole in any oven is a perfect standard for the light of its temperature.",
            because: "In the balance of a charge on a spring, its loss of light stood on both sides and dropped out. So nothing about the walls could be left in the law.",
          };
        },
        (r) => {
          const n = r.pick([10, 50, 100, 1000]);
          return {
            question: `In a closed oven two charges sit on springs with the same rhythm. The first one gives out ${num(n)} times as much light per second as the second, when both have the energy kT. Does it need more light around it to stay at kT?`,
            right: ["No, for it also catches that much more light", "Whatever makes it a good sender makes it an equally good catcher."],
            wrong: [[`Yes, ${num(n)} times as much, or it would run down`, `It loses ${num(n)} times as much. But it also catches ${num(n)} times as much from the light that is there.`, "one-of-two"], ["Yes, but the gas atoms make up for the difference", "Without any gas the two would also stay at kT. The light alone keeps them there.", "looked-for-fault"]],
            solution: ["The charge loses the share γ of its energy each second, so γ × 3 k T.", "What it takes in from the light is ¾ λ² γ I, and this also goes with γ.", "Set the two equal, and γ drops out.", "So the same light I feeds both of them."],
            sense: "It had to be so, or the light in an oven would depend on which charges one puts into it.",
            because: "If the strong sender ran down, it would be colder than the weak one beside it in the same oven. Heat would have to flow by itself out of something colder.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), what = r.pick(["a cold iron rod", "a cold clay plate", "a cold steel spoon"]);
          return {
            question: `${who} puts ${what} into a glowing kiln and watches through a hole. At first it stands out dark against the wall. Later it can hardly be seen any more. What has happened?`,
            right: ["It has become as hot as the wall behind it", "At first it gave out hardly any light, because it was cold. Now as much light comes from it as from the wall."],
            wrong: [["The glow of the kiln has dazzled the eyes of the watcher", "A camera shows the same. It is the light of the thing that has changed.", "looked-for-fault"], ["It has swallowed so much light that it is full", "Nothing gets full of light. It swallows as much as before, and by now it gives out just as much.", "one-of-two"]],
            solution: ["At first it swallows light and gives out hardly any, because it is cold. So it looks dark.", "It takes in more than it gives, and so it gets hotter.", "Hotter things give out more, until giving and taking are equal. Then it has the temperature of the kiln.", "From then on given out plus thrown back is the same as from the wall."],
            sense: "Take it out quickly into a dark room, and you see it glow by itself.",
            because: "A glowing thing vanishes before a wall that glows equally strongly, just as a white cat does in snow.",
          };
        },
        (r) => {
          const f = r.pick([2, 3, 5, 10]), T = r.pick([900, 1100, 1500]);
          return {
            question: `Two closed ovens are at ${num(T)} K. One of them is ${f === 2 ? "twice" : `${f} times`} as wide, as high and as deep as the other. Each has a hole of 1 square millimeter. From which hole does more light come?`,
            right: ["Equally much from both, since they are equally hot", "The brightness of the light inside depends only on the temperature, and the holes are equally large."],
            wrong: [[`From the large one, since it holds ${num(f ** 3)} times as much light`, "It does hold that much more, but in a space that is larger by the same factor. Through each hole goes the light that is next to it.", "one-of-two"], ["From the small one, since its light comes by the hole more often", "It does come by more often. But there is less light in the small oven, by the same factor, and the two cancel.", "one-of-two"]],
            solution: ["The light in a closed oven has a fixed brightness for each color. It is set by the temperature alone.", "A larger oven has more walls that send and more walls that swallow. The balance is at the same place.", "The holes have the same size, so equally much comes out."],
            sense: "The larger one can keep this up longer without heating, for it has more light and more hot wall in store.",
            because: "Join the two holes with a short tube. If more came from one side, one oven would warm up at the cost of the other, though both are equally hot.",
          };
        },
      ],
      3: [
        (r) => {
          const who = r.pick(PEOPLE), [a, b] = r.pick([["clay", "gold"], ["coal", "silver"], ["glass", "iron"]] as const), color = r.pick(["blue", "green", "red"]);
          return {
            question: `${who} claims: "In an oven of ${a} there is more ${color} light than in an equally hot oven of ${b}." Suppose that were true. What could one build with it?`,
            right: ["An engine that runs without any fuel", `Let the ${color} light through a tube. One oven gets hotter by itself, and between hot and cold an engine can run.`],
            wrong: [["Nothing special, only a stronger lamp", "It would be much more than that. Light would flow from one to the other and make a difference in temperature out of nothing.", "one-of-two"], ["Nothing at all, for the light would even out at once", "It could not even out. By the claim the walls would make the difference anew at every moment.", "runs-down"]],
            solution: [`Join the two by a tube with a filter for ${color} light.`, `By the claim more light goes from ${a} to ${b} than back. So the ${b} oven gets hotter, and the other one colder.`, "Now an engine can run between hot and cold, and the tube makes the difference again.", "It would turn heat into work at one temperature, forever. No one has ever seen that, so the claim is wrong."],
            sense: "This is a strong kind of argument: we learn something about light without knowing anything about the walls.",
            because: "The balance of a single charge says the same: its size and its loss drop out, so the light cannot know what the walls are made of.",
          };
        },
        (r) => {
          const [place, it] = r.pick([["in a meadow", "The grass"], ["on the roof of a parked car", "The roof"], ["on a garden table", "The table"], ["on the lid of a garbage can", "The lid"]] as const);
          return {
            question: `On a clear, calm night the air stays at 3 °C, and yet there is frost ${place} in the morning. On a cloudy night at the same 3 °C there is none. Why?`,
            right: ["The clear sky sends back less infrared than clouds do", `${it} gives out infrared all night. Under a clear sky it gives more than it gets, so it gets colder than the air. Clouds are nearly as warm as ${it.toLowerCase()} and give back nearly as much.`],
            wrong: [["Clouds keep the cold from falling down", "Cold is nothing that falls. What counts is how much light goes up and how much comes back.", "looked-for-fault"], [`Without the Sun ${it.toLowerCase()} gives out no light, so the cold must come out of the air`, `${it} glows day and night, in infrared. That is just what cools it below the temperature of the air.`, "known-source"]],
            solution: ["Everything glows. At a few degrees this glow is infrared.", `If as much came back as goes out, ${it.toLowerCase()} would keep its temperature.`, `Clouds glow nearly as strongly as ${it.toLowerCase()}, so little is lost under them.`, `The clear sky gives back much less. ${it} loses heat and falls below 0 °C, though the air is warmer, and water from the air freezes on it.`],
            sense: "Under a tree or a roof there is often no frost, because they give back as much as clouds do.",
            because: `Spread a thin sheet a little above ${it.toLowerCase()}, and there is no frost under it, though it keeps out no cold air. It only sends infrared back.`,
          };
        },
        (r) => {
          const [stuff, clear] = r.pick([["a rod of hard glass", "clear"], ["a quartz rod", "clear"], ["a sapphire rod", "clear"]] as const), T = r.pick([1000, 1050]);
          return {
            question: `In the same flame at ${num(T)} K lie an iron rod and ${stuff}. The iron glows red, and the ${clear} rod hardly glows at all, though both are equally hot. Why?`,
            right: ["The clear rod swallows hardly any red light", "So it can hardly give any out. Giving out and swallowing go together, for every color by itself."],
            wrong: [["The clear rod must really be colder", "A thermometer shows the same for both. Equal temperature means equal glow only for things that swallow equally much.", "looked-for-fault"], ["Only metals can glow, because of their free electrons", "Coal, clay and stone glow just as well. They all swallow red light well.", "known-source"]],
            solution: ["How much a thing glows depends on two things: its temperature, and how well it swallows this light.", "Iron swallows most of the red light that falls on it. Clear stuff lets it pass.", "So the iron gives out nearly the full light for this temperature, and the clear rod only a small share.", "In a closed oven both would look alike, because the light of the walls would shine through the clear rod."],
            sense: "Paint a black dot on the clear rod, and the dot glows as brightly as the iron.",
            because: "If the clear rod did glow strongly without swallowing, it would get colder and colder in an oven full of red light, while everything around it stayed hot.",
          };
        },
        (r) => {
          const d = r.pick([2, 3, 4, 5]), planet = r.pick(["a round black stone", "a small black moon", "a black ball"]);
          return {
            question: `The Sun's light has the colors of 5,800 K. Yet ${planet} at our distance from the Sun gets only about as warm as the inside of a refrigerator, and at ${times(d)} the distance far colder. Why not 5,800 K?`,
            right: ["The sunlight comes from only one small spot of the sky", "The black thing gives out light to all sides. So it warms up only until its own glow equals the thin light that arrives. This happens at a much lower temperature."],
            wrong: [["The light has cooled down on its long way", "Light does not cool on its way through empty space. Its colors are the same here as close to the Sun. There is only less of it on each square meter.", "looked-for-fault"], ["It gives out no light itself, so it cannot get as hot as the Sun", "It does give out light, in infrared. If it gave out none, it would get hotter and hotter.", "known-source"]],
            solution: ["In a closed oven at 5,800 K light would come from every side, and the black thing would get just as hot.", "Here it comes from the small disk of the Sun. The rest of the sky is dark and cold.", "It gets hotter until it gives out as much as it takes in.", "Little comes in, so little has to go out, and for that a low temperature is enough."],
            sense: "Collect the light with a large mirror so that it comes from nearly all sides, and you can melt steel. But you can never get above 5,800 K.",
            because: `Moved ${d} times as far out, it gets 1/${d * d} of the light, and it settles at a lower temperature, with the same colors of sunlight falling on it.`,
          };
        },
      ],
    }),
  },
  {
    id: "planck-average", name: "The average energy with lumps",
    spot: "An oscillator can have only whole lumps ħ ω. You are asked for its average energy, for the share that is on a rung, or why fast light is missing in an oven.",
    teach: [
      "A shop sells one thing only, for 10 dollars, and people come in with whatever they happen to have, one dollar on average. Nearly all leave with nothing. If the same thing costs 10 cents, nearly everyone buys, and what people spend on average is close to what they have.",
      "An oscillator is such a customer. The price of one lump is ħ ω, and heat offers about kT. The fast ones have costly lumps. What matters is x = ħ ω/(k T), the price in units of kT. The second rung holds e^(−x) times as many as the lowest, the third again e^(−x) times as many as that.",
      "Add up what all of them hold and divide by their number, and you get one lump divided by e^x − 1. For cheap lumps that comes to nearly kT, a little less than the full share by about half a lump. For costly lumps it is nearly nothing.",
      "That saves us in front of the oven. The endlessly many fast oscillators in it cannot pay for a single lump, so they hold nothing.",
    ],
    see: {
      demo: { plot: "ladder" },
      guess: "Set kT to 5 lumps. The old theory says that the average energy is 5 lumps. What will the readout say? Then set kT to 0.2 lumps, where the old theory says 0.2.",
      saw: "At 5 lumps the average is 4.52, only about half a lump short. At 0.2 it is 0.007, which the readout rounds to 0.01. That is thirty times less than the old theory says. The old law is good when lumps are cheap, and it fails when they are costly.",
    },
    plan: [
      "Find x = ħ ω/(k T): how many kT is one lump?",
      "Small x: the old answer kT is nearly right. Large x: nearly nothing.",
      "In between: average energy = one lump divided by e^x − 1. Do not forget the −1.",
      "As a share of kT that is x/(e^x − 1).",
      "For light in an oven multiply by the number of oscillators, which goes as ω².",
    ],
    say: {
      ask: "The old theory said that a warm oven must flood us with X-rays. How do lumps of energy stop that?",
      points: ["Each oscillator can take only whole lumps of ħ ω", "For X-rays one lump is enormous compared with kT", "The chance to have one is e to the power of minus that number", "So these oscillators are nearly all empty and send out nothing"],
      model: "In the old theory every way of swinging gets kT, the very fast ones too, and there is no end to the fast ones. But energy comes in whole lumps, and for fast swinging a lump is large. In a warm oven an X-ray lump is many thousand times kT. The chance that heat brings together that much in one place is as good as zero. So the fast oscillators stay empty, and no X-rays come out.",
    },
    step: "Planck's ladder",
    before: { lesson: "statistical-mechanics", what: "why the chance of an energy E goes as e^(−E/(k T))" },
    make: (r, level): Made | null => {
      /** Fills the rungs one by one, and counts oscillators and lumps. */
      const rungs = (x: number) => { let all = 0, lumps = 0, on = 1; const q = Math.exp(-x); for (let n = 0; on > 1e-14 && n < 100000; n++, on *= q) { all += on; lumps += n * on; } return { lumps: lumps / all, lowest: 1 / all }; };
      const thing = r.pick(["An oscillator in an oven", "A vibrating atom in a crystal", "A charge on a spring", "A vibrating molecule"]);
      if (level === 1) {
        const x = r.pick([0.2, 0.5, 0.7, 1, 1.2, 1.5, 2, 2.5, 3, 3.5, 4, 5]), ex = round(Math.exp(x), 4), kind = r.int(0, 2), size = x === 1 ? "exactly as big as kT" : `${x} times as big as kT`;
        if (kind === 2) {
          const value = 100 * Math.exp(-x);
          return {
            question: `${thing} has lumps of energy ${size}. For every 100 of its kind on the lowest rung, how many are on the next rung up? (e^${x} = ${num(ex, 4)})`,
            right: { value, why: `Each rung is rarer than the one below by e^(−${x}) = 1/${num(ex, 4)}. So there are ${num(value)}.` },
            wrong: [
              { value: 100 / (ex - 1), why: "The −1 belongs to the average energy, where all the rungs are added up. From one rung to the next the factor is just e^(−x).", mistake: "miscounted", work: [`100 / (${num(ex, 4)} − 1) = ${num(100 / (ex - 1))}`] },
              { value: 100, why: "That would be so if a lump cost nothing. A costlier rung holds fewer.", mistake: "always-full-kt", work: ["Equally many on every rung"] },
              { value: value * Math.exp(-x), why: "That is two rungs up. The next rung costs one lump and not two.", mistake: "miscounted", work: [`${num(value)} / ${num(ex, 4)} = ${num(value * Math.exp(-x))}`] },
              { value: 100 * ex, why: "You multiplied. A costlier rung must hold fewer, not more.", mistake: "upside-down", work: [`100 × ${num(ex, 4)} = ${num(100 * ex)}`] },
            ],
            typed: { unit: "", hint: "By Boltzmann's law a state that costs x kT more is rarer by the factor e^(−x)." },
            solution: ["By Boltzmann's law each rung is rarer than the one below by the factor e^(−ħω/(k T)).", `Here ħ ω is ${x} kT, so the factor is 1/${num(ex, 4)}, and ${num(100 / ex)} of 100 are on the next rung.`],
            sense: "The rung after that holds the same share of these, and so on up the ladder.",
            proof: () => { const { lumps } = rungs(x); return (100 * lumps) / (1 + lumps); },
          };
        }
        const share = kind === 0, value = share ? x / (ex - 1) : 1 / (ex - 1);
        return {
          question: `${thing} has lumps of energy ${size}. What is its average energy, ${share ? "as a share of kT" : "counted in lumps"}? (e^${x} = ${num(ex, 4)})`,
          right: { value, why: `The average is one lump divided by ${num(ex, 4)} − 1, which is ${num(1 / (ex - 1))} lumps${share ? `, or ${num(value)} kT` : ""}.` },
          wrong: [
            ...(share ? [{ value: 1, why: "That is the old theory. A full kT is right only when a lump is much smaller than kT.", mistake: "always-full-kt", work: ["½ kT + ½ kT = 1 kT"] }] : [{ value: 1 / x, why: "That is kT counted in lumps, the answer of the old theory. It is right only for very small lumps.", mistake: "always-full-kt", work: [`1 / ${x} = ${num(1 / x)}`] }]),
            { value: (share ? x : 1) / ex, why: "The −1 below was left out. It comes from adding up all the rungs.", mistake: "miscounted", work: [`${share ? x : 1} / ${num(ex, 4)} = ${num((share ? x : 1) / ex)}`] },
            { value: share ? 1 / (ex - 1) : x / (ex - 1), why: share ? `That is the average counted in lumps. One lump is ${x} kT.` : "That is the average counted in kT. The question asks for lumps.", mistake: "stopped-early", work: [share ? `1 / (${num(ex, 4)} − 1) = ${num(1 / (ex - 1))} lumps` : `${x} / (${num(ex, 4)} − 1) = ${num(x / (ex - 1))} kT`] },
            { value: share ? (ex - 1) / x : ex - 1, why: "You turned the fraction over. Costly lumps must make the average small.", mistake: "upside-down", work: [`${share ? `(${num(ex, 4)} − 1) / ${x}` : `${num(ex, 4)} − 1`} = ${num(share ? (ex - 1) / x : ex - 1)}`] },
          ],
          typed: { unit: share ? "of kT" : "lumps", hint: "The average energy is one lump divided by e^x − 1, where x is the size of a lump in kT." },
          solution: [`By Planck's formula the average is one lump divided by e^x − 1, with x = ${x}.`, `e^${x} − 1 = ${num(ex, 4)} − 1 = ${num(ex - 1, 4)}, so the average is 1 / ${num(ex - 1, 4)} = ${num(1 / (ex - 1))} lumps.`, ...(share ? [`One lump is ${x === 1 ? "one" : x} kT, so that is ${num(value)} kT.`] : [])],
          sense: share ? `It must lie below 1, and the larger the lumps are, the further below.` : `The old theory would say ${num(1 / x)} lumps. The true value is always less.`,
          proof: () => rungs(x).lumps * (share ? x : 1),
        };
      }
      if (level === 2) {
        const [what, f] = r.pick([["A vibrating pair of oxygen atoms", 47.4], ["A vibrating pair of chlorine atoms", 16.8], ["An atom that swings in a crystal of lead", 1.8], ["An atom that swings in a crystal of copper", 6.5], ["An atom that swings in a diamond", 35], ["A charge that swings in the rhythm of far infrared light", 10], ["A charge that swings in the rhythm of microwaves", 0.1], ["A vibrating pair of iodine atoms", 6.4], ["A vibrating pair of nitrogen atoms", 70.7]] as const), T = r.pick([20, 50, 77, 150, 200, 300, 500, 800, 1000, 1500, 2000]), x = round((PLANCK * f * 1e12) / (k * T)), ex = Math.exp(x), value = x / (ex - 1);
        // Nobody measures a solid above its melting point, or a pair of atoms that has long come apart.
        if (x < 0.02 || x > 5 || T > (/lead/.test(what) ? 500 : /copper|iodine/.test(what) ? 1000 : /diamond|chlorine/.test(what) ? 1500 : 2000)) return null;
        const fs = f < 1 ? "10¹¹" : f === 10 ? "10¹³" : `${f} × 10¹²`;
        return choose({
          question: `${what} makes ${fs} swings a second. What is its average energy at ${num(T)} K, as a share of kT? (One lump is h f, with h = 6.63 × 10⁻³⁴ J·s and k = 1.38 × 10⁻²³ J/K)`,
          right: { value, why: `One lump is ${num(x)} kT, and ${num(x)} / (e^(${num(x)}) − 1) = ${num(value)}.` },
          wrong: [
            { value: 1, why: `That is the old theory. ${x < 0.2 ? "It is close here, but not quite." : `Here one lump is ${num(x)} kT, and that is too much for a full share.`}`, mistake: "always-full-kt", work: ["½ kT + ½ kT = 1 kT"] },
            { value: x / ex, why: "The −1 below was left out.", mistake: "miscounted", work: [`${num(x)} / e^(${num(x)}) = ${num(x / ex)}`] },
            { value: 1 / (ex - 1), why: "That is the average counted in lumps, and not in kT.", mistake: "stopped-early", work: [`1 / (e^(${num(x)}) − 1) = ${num(1 / (ex - 1))}`] },
            { value: x / 2 / Math.PI / (Math.exp(x / 2 / Math.PI) - 1), why: "You used ħ f. The swings per second go with h, and ħ belongs to radians per second.", mistake: "units-mixed", work: [`ħ f/(k T) = ${num(x / 2 / Math.PI)}`, `${num(x / 2 / Math.PI)} / (e^(${num(x / 2 / Math.PI)}) − 1) = ${num(x / 2 / Math.PI / (Math.exp(x / 2 / Math.PI) - 1))}`] },
          ],
          solution: [`One lump is h f = 6.63 × 10⁻³⁴ × ${fs} = ${n3(PLANCK * f * 1e12)} J.`, `kT = 1.38 × 10⁻²³ × ${num(T)} = ${n3(k * T)} J, so x = ${num(x)}.`, `The average energy is kT × x/(e^x − 1).`, `${num(x)} / (${num(ex, x < 0.3 ? 5 : 4)} − 1) = ${num(value)}.`],
          sense: x > 3 ? "The motion is nearly frozen. Heat it, and it wakes up." : x < 0.3 ? "The lumps are cheap, so the old theory is nearly right." : "The motion is partly awake. It takes in some heat, but not its full share.",
          proof: () => rungs(x).lumps * x,
        }, (v) => `${num(v)} kT`, (w) => (r.chance(0.5) ? w.filter((q) => q.mistake !== "miscounted") : r.shuffle(w)));
      }
      if (r.chance(0.5)) {
        const T = r.pick([1000, 2000, 3000, 4000, 5000, 5800]), hot = T >= 3000, f1 = r.pick(hot ? [100, 200, 300] : [50, 100, 150]), m = r.pick([2, 3, 4, 5]), f2 = f1 * m, x1 = (PLANCK * f1 * 1e12) / (k * T), x2 = x1 * m, bright = (x: number) => x ** 3 / (Math.exp(x) - 1), value = bright(x2) / bright(x1);
        const low = num(Math.exp(x1) - 1, 4), high = num(Math.exp(x2) - 1, 4);
        if (x2 > 12 || value < 1e-3) return null;
        return choose({
          question: `The light in an oven at ${num(T)} K has a brightness that goes as f³/(e^x − 1), where f is the frequency and x = h f/(k T). At ${num(f1)} × 10¹² per second x is ${num(x1, 4)}. How many times as bright is it at ${num(f2)} × 10¹² per second?`,
          right: { value, why: `f³ grows ${m ** 3} times. But e^x − 1 grows from ${low} to ${high}. Together that makes ${num(value)}.` },
          wrong: [
            { value: m * m, why: `That is the old law, brightness as f². It lets every oscillator have a full kT.`, mistake: "always-full-kt", work: [`${m}² = ${m * m}`] },
            { value: m ** 3 * Math.exp(x1 - x2), why: "The −1 was left out in both places. For small x that makes a big difference.", mistake: "miscounted", work: [`${m ** 3} × e^(${num(x1, 4)} − ${num(x2, 4)}) = ${num(m ** 3 * Math.exp(x1 - x2))}`] },
            { value: value / m ** 3, why: "You took only e^x − 1. The f³ in front has grown as well.", mistake: "one-of-two", work: [`${low} / ${high} = ${num(value / m ** 3)}`] },
            { value: m ** 3, why: "You took only f³. The average energy of the oscillators has changed as well.", mistake: "one-of-two", work: [`${m}³ = ${m ** 3}`] },
            { value: 1 / value, why: "You turned the ratio over.", mistake: "upside-down", work: [`${num(bright(x1))} / ${num(bright(x2))} = ${num(1 / value)}`] },
          ],
          solution: [`The frequency is ${m} times as high, so x is ${m} times as large: ${num(x2, 4)}.`, `f³ grows ${m} × ${m} × ${m} = ${m ** 3} times.`, `e^x − 1 is ${low} at first and ${high} then.`, `The brightness changes by ${m ** 3} × ${low} / ${high} = ${num(value)}.`],
          sense: `The peak lies where x is about 2.8. ${x1 > 2.8 ? "Both are beyond it, so it only goes down from here." : x2 < 2.8 ? "Both are before it, so it still goes up." : "One is before it and the other beyond, so the two effects fight each other."}`,
          // f² oscillators, each with the energy found by counting the rungs.
          proof: () => (m * m * rungs(x2).lumps * x2) / (rungs(x1).lumps * x1),
        }, (v) => `${num(v)} times`, (w) => (r.chance(0.4) ? r.shuffle(w.filter((q) => (q.value as number) > value)) : r.shuffle(w)));
      }
      const [what, lump] = r.pick([["a vibration in hydrogen gas", 0.52], ["a vibration in nitrogen gas", 0.29], ["a vibration in oxygen gas", 0.19], ["an oscillator that gives out yellow light", 2.1], ["an oscillator that gives out blue light", 2.7], ["an oscillator that gives out near infrared light", 1.2], ["a vibration of the atoms in a diamond", 0.15], ["a vibration in chlorine gas", 0.069]] as const), n = r.pick([1, 0.5, 0.25, 0.1, 2, 0.2]), L = round(Math.log(1 + 1 / n)), kev = 8.617e-5, value = lump / (kev * L);
      if (value > (/chlorine|diamond/.test(what) ? 1600 : / gas$/.test(what) ? 4000 : 60000) || value < 240) return null;
      return {
        question: `One lump of ${what} is ${lump} eV. At which temperature does it hold ${n === 1 ? "one lump" : `${n} lumps`} on average? (k = 8.62 × 10⁻⁵ eV/K, and e^(${num(L)}) = ${num(1 + 1 / n)})`,
        right: { value, why: `1/(e^x − 1) = ${n} gives e^x = ${num(1 + 1 / n)}, so x = ${num(L)} and T = ${lump} / (${num(L)} × 8.62 × 10⁻⁵) = ${num(value)} K.` },
        wrong: [
          { value: (n * lump) / kev, why: "You set kT equal to the average energy. That is the old theory, and with lumps the average is less than kT.", mistake: "always-full-kt", work: [`${n} × ${lump} / (8.62 × 10⁻⁵) = ${num((n * lump) / kev)} K`] },
          ...(n < 1 ? [{ value: lump / kev / Math.log(1 / n), why: `The −1 was left out. e^x − 1 has to be ${num(1 / n)}, so e^x is ${num(1 + 1 / n)}.`, mistake: "miscounted", work: [`e^x = ${num(1 / n)}, so x = ${num(Math.log(1 / n))}`, `T = ${num(lump / kev / Math.log(1 / n))} K`] }] : []),
          { value: (lump / kev) * L, why: `You multiplied by ${num(L)}. x = lump/(k T), so T is the lump divided by x k.`, mistake: "upside-down", work: [`${lump} / (8.62 × 10⁻⁵) × ${num(L)} = ${num((lump / kev) * L)} K`] },
          { value: value - 273, why: "That is the temperature in °C. The question asks for kelvins.", mistake: "units-mixed", work: [`${num(value, 4)} − 273 = ${num(value - 273, 4)}`] },
        ],
        typed: { unit: "K", hint: `The average in lumps is 1/(e^x − 1). What must e^x be, so that this is ${n}?` },
        solution: [`The average, counted in lumps, is 1/(e^x − 1), and it has to be ${n}.`, `So e^x − 1 = ${num(1 / n)}, and e^x = ${num(1 + 1 / n)}. That is x = ${num(L)}.`, `x = lump/(k T), so k T = ${lump} / ${num(L)} = ${n3(lump / L, 4)} eV.`, `T = ${n3(lump / L, 4)} / (8.62 × 10⁻⁵) = ${num(value)} K.`],
        sense: value > 6000 ? "That is hotter than the surface of the Sun. In a warm room this motion is as good as frozen." : value > 2000 ? "That is hotter than most furnaces. In a warm room this motion is as good as frozen." : "The old theory would ask for less heat than that, because it lets the motion have its share from the start.",
        proof: () => solve((t) => rungs(lump / (kev * t)).lumps - n, value / 6, value * 6),
      };
    },
  },
  {
    id: "random-walk", name: "How far a random walk gets",
    spot: "Many steps in directions chosen by chance: a lost hiker, a molecule among others, light in the Sun, a chain of freely turning links.",
    teach: [
      "Lay out two sticks of 1 m at random, end to end. If they point the same way, you are 2 m away. If they point back, 0. If they are at a right angle, 1.41 m. The average of the squares is 2 m², because for every angle that helps there is an opposite one that hurts just as much.",
      "A third stick adds another 1 m² on average, and so does each one after it. So the square of the distance is a bank account into which every step pays the same amount. After N steps of length L there is N L² in it.",
      "The distance itself is the root of that, √N × L. After 100 steps it is 10 steps, after 10,000 it is 100. That is why wandering is fast at first and then gets slower and slower. To get ten times as far takes a hundred times as long.",
      "This is a typical distance. Single walks end closer or farther out.",
    ],
    see: {
      demo: { widget: "walk" },
      guess: "Take 100 steps and look at the dotted ring, the typical distance of 10. Before you press again: where will the ring be after 400 steps, at 40 or at 20? And will your walk end on it?",
      saw: "The ring is at 20, for √400 = 20. Your own walk ends sometimes inside and sometimes outside of it. Start again a few times: about two walks in three end inside, and now and then one ends far outside.",
    },
    plan: [
      "How long is one step, and how many are there? If a time is given, count the steps in it.",
      "Square of the distance = N × L².",
      "Take the root: distance = √N × L.",
      "If the distance is given and the steps are asked, divide first and then square.",
      "Different kinds of steps? Add the squares of all of them.",
    ],
    say: {
      ask: "If all directions are equally likely, why doesn't a walker end up back at the start?",
      points: ["On average over many walkers the place is the start", "But hardly any single walker is there", "Each new step adds to the square of the distance, on average", "So the typical distance grows as the root of the number of steps"],
      model: "If I average the places of a thousand walkers, I do get the start, because for each one who went east there is one who went west. But that does not bring any of them back. Each step is as likely to help as to hurt, and on the square of the distance it adds its own square on average. So the typical distance keeps growing, as the root of the number of steps.",
    },
    step: "How far does a wanderer get?",
    before: { lesson: "probability", what: "the random walk with coins, and where the square root comes from" },
    make: (r, level): Made | null => {
      /** Moves a whole crowd one step at a time to both sides, and gives the average square of its places. */
      const crowd = (n: number) => { let p = [1]; for (let i = 0; i < n; i++) { const next = new Array<number>(p.length + 1).fill(0); p.forEach((c, j) => { next[j] += c / 2; next[j + 1] += c / 2; }); p = next; } return p.reduce((sum, c, j) => sum + c * (2 * j - n) ** 2, 0); };
      /** Any number of steps: follow the crowd for 60 of them and count how often they go into N. */
      const spread = (n: number) => (Number.isInteger(n) && n <= 60 ? crowd(n) : (crowd(60) * n) / 60);
      if (level === 1) {
        const s = r.pick([4, 5, 6, 7, 8, 9, 10, 12, 15, 20, 25, 30, 40, 50, 100]), n = s * s;
        const [who, unit, sizes] = r.pick([["A hiker in thick fog", "m", [0.6, 0.7, 0.8, 1]], ["A sleepwalker on a wide square", "m", [0.5, 0.6, 0.7]], ["A beetle on a large carpet", "cm", [0.5, 1, 2, 3]], ["A blindfolded child in a meadow", "m", [0.4, 0.5, 0.6]], ["A lost robot on a level field", "m", [0.5, 1, 2, 3, 5]]] as const), L = r.pick(sizes), value = s * L;
        if (r.chance(0.4)) return {
          question: `${who} takes steps of ${L} ${unit}, each in a direction chosen by chance. After how many steps is the typical distance from the start ${num(value)} ${unit}?`,
          right: { value: n, why: `${num(value)} / ${L} = ${s} steps in a straight line. A random walk needs the square of that, ${s}² = ${num(n)}.` },
          wrong: [
            { value: s, why: "So many steps would do in a straight line. At random most of them undo each other.", mistake: "steps-in-a-row", work: [`${num(value)} / ${L} = ${s}`] },
            { value: 2 * n, why: "There is no 2 in the law. R² is just N L².", mistake: "miscounted", work: [`2 × ${s}² = ${num(2 * n)}`] },
            ...(L === 1 ? [] : [{ value: value * value, why: `You squared the distance but left out the length of a step. Divide by ${L} first.`, mistake: "miscounted", work: [`${num(value)}² = ${num(value * value)}`] }]),
            { value: Math.sqrt(s), why: "You took the root. That goes from the number of steps to the distance. Here you want to go back, so square.", mistake: "lost-root", work: [`√${s} = ${num(Math.sqrt(s))}`] },
          ],
          typed: { unit: "steps", hint: "How many steps would it be in a straight line? A random walk needs the square of that." },
          solution: [`R² = N L², so N = (R/L)².`, `R/L = ${num(value)} / ${L} = ${s}, and ${s}² = ${num(n)} steps.`],
          sense: `In a straight line ${s} steps would be enough.`,
          proof: () => solve((q) => Math.sqrt((crowd(40) * q) / 40) * L - value, 1, 4 * n),
        };
        const made: Made = {
          question: `${who} takes ${num(n)} steps of ${L} ${unit}, each in a direction chosen by chance. About how far from the start does the walk typically end?`,
          right: { value, why: `√${num(n)} = ${s}, and ${s} × ${L} = ${num(value)} ${unit}.` },
          wrong: [
            { value: n * L, why: "That is the length of the whole way. But the steps point everywhere and mostly undo each other.", mistake: "steps-in-a-row", work: [`${num(n)} × ${L} = ${num(n * L)} ${unit}`] },
            { value: 0, why: "The average place of many walkers is the start. But a single walker hardly ever ends there.", mistake: "chance-cancels", work: ["All directions cancel: 0"] },
            { value: s * L * L, why: `The length of a step was squared, and no root was taken of it.`, mistake: "lost-root", work: [`√${num(n)} × ${L}² = ${num(s * L * L)}`] },
            { value: value * Math.SQRT2, why: "A 2 has slipped in under the root. It belongs to the grain in water, 2 k T t/μ. Here R² is just N L².", mistake: "miscounted", work: [`√(2 × ${num(n)}) × ${L} = ${num(value * Math.SQRT2)} ${unit}`] },
            { value: value / 2, why: "A half has slipped in. That is right for the number of heads, but the distance is √N steps.", mistake: "miscounted", work: [`½ × √${num(n)} × ${L} = ${num(value / 2)} ${unit}`] },
          ],
          typed: { unit, hint: "The square of the distance grows by the square of a step each time." },
          solution: [`Each step adds ${L}² to the square of the distance, on average.`, `After ${num(n)} steps R² = ${num(n)} × ${L}², so R = √${num(n)} × ${L} = ${s} × ${L} = ${num(value)} ${unit}.`],
          sense: `The way walked is ${num(n * L)} ${unit}, which is ${s} times as long.`,
          proof: () => Math.sqrt(spread(n)) * L,
        };
        return r.chance(0.3) ? choose(made, (v) => `${num(v)} ${unit}`, (w) => r.shuffle(w)) : made;
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const f = r.pick([4, 9, 16, 25, 100, 2, 3]), t = r.pick([1, 2, 5, 10, 30]), far = r.chance(0.5);
          // How far each of them really gets in one minute or hour, and how long one can go on watching.
          const [who, unit, time, firsts, longest] = r.pick([["A molecule of perfume in still air", "cm", "minute", [3, 4, 5], 5000], ["A bacterium that keeps turning at random", "tenths of a millimeter", "minute", [3, 4, 5], 1500], ["A molecule of dye in a jelly", "mm", "hour", [2, 3, 4], 5000], ["A tourist who turns at random at every corner", "blocks", "hour", [5, 6, 7, 8], 50]] as const), d = Math.round(r.pick(firsts) * Math.sqrt(t));
          if (t * f * (far ? f : 1) > longest) return null;
          const span = t === 1 ? `1 ${time}` : `${t} ${time}s`, value = far ? t * f * f : d * Math.sqrt(f);
          if (far && f > 25) return null;
          return {
            question: far ? `${who} is typically ${d} ${unit} from the start after ${span}. After how many ${time}s, counted from the start, is it typically ${times(f)} as far away?` : `${who} is typically ${d} ${unit} from the start after ${span}. How far from the start is it typically after ${num(t * f)} ${time}s?`,
            right: { value, why: far ? `${f} times as far takes ${f}² = ${f * f} times as long: ${f * f} × ${t} = ${num(value)} ${time}s.` : `In ${f} times the time it gets √${f} = ${num(Math.sqrt(f))} times as far: ${num(value)} ${unit}.` },
            wrong: far ? [
              { value: t * f, why: "That would be right for a straight walk at a steady speed. A random walk gets slower and slower.", mistake: "steps-in-a-row", work: [`${f} × ${t} = ${num(t * f)}`] },
              { value: t * Math.sqrt(f), why: "You turned the root around. Farther takes longer by the square, and not by the root.", mistake: "lost-root", work: [`√${f} × ${t} = ${num(t * Math.sqrt(f))}`] },
              { value: 2 * t * f * f, why: "A factor of 2 has slipped in.", mistake: "miscounted", work: [`2 × ${f * f} × ${t} = ${num(2 * t * f * f)}`] },
            ] : [
              { value: d * f, why: "That would be right for a straight walk at a steady speed. Here later steps undo many of the earlier ones.", mistake: "steps-in-a-row", work: [`${f} × ${d} = ${num(d * f)}`] },
              { value: d, why: "It does not stay where it is. The new steps are as often outward as inward, but on the square of the distance they add up.", mistake: "chance-cancels", work: [`${d}, as before`] },
              { value: d * f * f, why: "You squared the factor. The distance goes with the root of the time.", mistake: "lost-root", work: [`${f}² × ${d} = ${num(d * f * f)}`] },
            ],
            typed: { unit: far ? `${time}s` : unit, hint: "The square of the distance grows evenly with the time." },
            solution: far ? ["The number of steps goes with the time, and R² goes with the number of steps.", `${f} times the distance means ${f} × ${f} = ${f * f} times R².`, `So it takes ${f * f} times as long: ${f * f} × ${t} = ${num(value)} ${time}s.`] : ["The number of steps goes with the time, and R² goes with the number of steps.", `${f} times the time makes R² ${f} times as large.`, `So R is √${f} = ${num(Math.sqrt(f), 4)} times as large: ${num(Math.sqrt(f), 4)} × ${d} = ${num(value)} ${unit}.`],
            sense: far ? "This is why diffusion is quick inside a tiny cell and hopeless across a room." : "Most of the way is made at the beginning.",
            proof: () => (far ? solve((q) => Math.sqrt((crowd(30) * q) / t) - f * Math.sqrt(crowd(30)), t, t * f * f * 4) : (d * Math.sqrt(crowd(10 * f))) / Math.sqrt(crowd(10))),
          };
        }
        if (kind === 1) {
          const links = r.pick([100, 400, 900, 1600, 2500, 10000, 40000]), len = r.pick([0.3, 0.5, 0.6, 1, 1.5]), [chain, longest] = r.pick([["A long molecule of rubber", 40000], ["A long molecule of a plastic", 40000], ["A protein that has come undone", 900], ["A molecule of starch without branches", 2500]] as const);
          const value = Math.sqrt(links) * len;
          if (links > longest) return null;
          return {
            question: `${chain} is a chain of ${num(links)} stiff links, each ${len} nm long. In a liquid every link points in a direction of its own, by chance. How far apart are the two ends, typically?`,
            right: { value, why: `The chain is a random walk: √${num(links)} × ${len} = ${num(value)} nm.` },
            wrong: [
              { value: links * len, why: "That is the length of the chain when it is pulled straight. Left alone it is a tangle.", mistake: "steps-in-a-row", work: [`${num(links)} × ${len} = ${num(links * len)} nm`] },
              { value: 0, why: "On average over all directions the arrow from end to end is zero. Its length is not.", mistake: "chance-cancels", work: ["All directions cancel: 0"] },
              { value: Math.sqrt(links * len), why: "You took the root of the whole length. The root belongs to the number of links alone.", mistake: "lost-root", work: [`√(${num(links)} × ${len}) = ${num(Math.sqrt(links * len))}`] },
            ],
            typed: { unit: "nm", hint: "Go along the chain from one end to the other. Each link is a step in a random direction." },
            solution: ["Go along the chain: each link is one step, in a direction chosen by chance.", "So the square of the distance between the ends is N L² on average.", `R = √${num(links)} × ${len} = ${num(Math.sqrt(links))} × ${len} = ${num(value)} nm.`],
            sense: `Pulled straight it would be ${num(links * len)} nm. ${chain.includes("rubber") ? "That is why rubber can be stretched so far, and why it pulls itself together again, the more strongly the warmer it is." : "So a long molecule left alone in a liquid is a loose tangle and not a thread."}`,
            proof: () => Math.sqrt(spread(links)) * len,
          };
        }
        const [gas, path, hits] = r.pick([["air at normal pressure", 70, 7], ["air on a high mountain", 140, 3.5], ["helium at normal pressure", 180, 7], ["carbon dioxide at normal pressure", 45, 9]] as const), [t, says] = r.pick([[1, "1 second"], [60, "1 minute"], [600, "10 minutes"], [3600, "1 hour"], [36000, "10 hours"]] as const), n = hits * 1e9 * t, value = Math.sqrt(n) * path * 1e-9 * 100;
        return {
          question: `In ${gas} a molecule flies about ${path} nm between two hits, and it is hit ${hits} billion times a second. Each hit turns it in a new direction. How far does it typically get in ${says}, if nothing blows? Give it in cm.`,
          right: { value, why: `It makes ${n3(n)} steps. √N is ${n3(Math.sqrt(n), 4)}, and times ${path} nm that is ${num(value)} cm.` },
          wrong: [
            { value: n * path * 1e-7, why: "That is the whole zigzag way, laid out in a line. After every hit it flies somewhere else.", mistake: "steps-in-a-row", work: [`${n3(n)} × ${path} nm = ${n3(n * path * 1e-7)} cm`] },
            { value: value / 100, why: "That is the distance in meters. The question asks for centimeters.", mistake: "units-mixed", work: [`${n3(Math.sqrt(n), 4)} × ${path} × 10⁻⁹ m = ${n3(value / 100)} m`] },
            { value: path * 1e-7, why: "That is a single step. It makes billions of them, and what is left over still adds up.", mistake: "chance-cancels", work: [`${path} nm = ${n3(path * 1e-7)} cm`] },
          ],
          typed: { unit: "cm", hint: "How many steps does it make in this time? Then take the root of that number." },
          solution: [`In ${says} it makes ${hits} × 10⁹ × ${num(t)} = ${n3(n)} steps.`, `The root of that is ${n3(Math.sqrt(n), 4)}.`, `Each step is ${path} × 10⁻⁹ m long, so R = ${n3(Math.sqrt(n), 4)} × ${path} × 10⁻⁹ = ${n3(value / 100)} m.`, `That is ${num(value)} cm.`],
          sense: "The molecule is as fast as a bullet and still gets nowhere. If you smell perfume across a room at once, a draft has carried it.",
          proof: () => Math.sqrt(spread(n)) * path * 1e-7,
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const L = r.pick([0.2, 0.5, 1, 2, 5]), R = r.pick([3, 5, 7]) * 1e8, inner = R === 7e8 ? "the whole Sun, 7 × 10⁸ m" : `the inner ${num(R / 1e8)} × 10⁸ m of the Sun`, value = ((R * R) / (L * 1e-3) / LIGHT / 3.156e7) / 1000;
        return {
          question: `Light made in the middle of the Sun is thrown into a new direction after every ${L} mm or so. It has to get through ${inner}. How many thousands of years does that take, roughly? (Light flies 3 × 10⁸ m in a second, and a year has 3.16 × 10⁷ s.)`,
          right: { value, why: `It needs (R/L)² = ${n3((R / (L * 1e-3)) ** 2)} steps. Together they are ${n3((R * R) / (L * 1e-3))} m long, and light needs ${num(value)} thousand years for that.` },
          wrong: [
            { value: R / LIGHT, why: "That is the time for a straight flight, in seconds. But the light is thrown about after every tiny step.", mistake: "steps-in-a-row", work: [`${n3(R)} / (3 × 10⁸) = ${num(R / LIGHT)} s`] },
            { value: value * 1000, why: "That is the time in years. The question asks for thousands of years.", mistake: "units-mixed", work: [`${n3(value * 1000)} years`] },
            { value: value * 2, why: "There is no 2 in R² = N L².", mistake: "miscounted", work: [`2 (R/L)² steps give ${num(2 * value)}`] },
          ],
          typed: { unit: "thousand years", hint: "How many steps does a random walk need to get that far? How long are all of them together? And how long does light take for that?" },
          solution: [`In a straight line it would be R/L = ${n3(R / (L * 1e-3))} steps. At random it takes the square of that, ${n3((R / (L * 1e-3)) ** 2)}.`, `All these steps together are ${n3((R / (L * 1e-3)) ** 2)} × ${n3(L * 1e-3)} m = ${n3((R * R) / (L * 1e-3))} m long.`, `Light needs ${n3((R * R) / (L * 1e-3))} / (3 × 10⁸) = ${n3((R * R) / (L * 1e-3) / LIGHT)} s for that.`, `Divided by 3.16 × 10⁷ s in a year, that is ${n3(value * 1000)} years.`],
          sense: `A straight flight would take about ${many(Math.round(R / LIGHT), "second")}. The energy of the sunlight on your hand is very old.`,
          proof: () => { const steps = solve((q) => Math.sqrt((crowd(50) * q) / 50) * L * 1e-3 - R, 1e10, 1e28); return (steps * L * 1e-3) / LIGHT / 3.156e7 / 1000; },
        };
      }
      if (kind === 1) {
        const [a, b, c] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17], [12, 5, 13], [9, 12, 15]] as const), i = r.pick([10, 20, 5]), L1 = r.pick([1, 2, 0.5]), L2 = r.pick([1, 2, 3, 4].filter((q) => q !== L1)), n1 = ((a * i) / L1) ** 2, n2 = ((b * i) / L2) ** 2;
        if (!Number.isInteger(n1) || !Number.isInteger(n2) || n1 > 1e5 || n2 > 1e5) return null;
        const [who, first, second] = r.pick([["A hiker", "in a dark forest", "on an open heath"], ["A robot", "in slow gear", "in fast gear"], ["A lost dog", "in deep snow", "on hard ground"]] as const);
        // No hiker and no dog takes steps of 3 m, and nobody takes 50,000 of them.
        if (who !== "A robot" && (L1 !== 0.5 || L2 !== 1 || n1 + n2 > 20000)) return null;
        return {
          question: `${who} walks at random, a new direction before each step: ${num(n1)} steps of ${L1} m ${first}, and then ${num(n2)} steps of ${L2} m ${second}. How far from the start does the walk typically end?`,
          right: { value: c * i, why: `The first part alone gives ${num(a * i)} m, the second ${num(b * i)} m, and the squares add: √(${num(a * i)}² + ${num(b * i)}²) = ${num(c * i)} m.` },
          wrong: [
            { value: (a + b) * i, why: "You added the two distances as if both parts went the same way. The second part can point anywhere.", mistake: "steps-in-a-row", work: [`${num(a * i)} + ${num(b * i)} = ${num((a + b) * i)} m`] },
            { value: n1 * L1 + n2 * L2, why: "That is the whole way walked. Most of the steps undo each other.", mistake: "steps-in-a-row", work: [`${num(n1)} × ${L1} + ${num(n2)} × ${L2} = ${num(n1 * L1 + n2 * L2)} m`] },
            { value: Math.abs(b - a) * i, why: "The two parts do not cancel either. The second one is as likely to help as to hurt.", mistake: "chance-cancels", work: [`${num(Math.max(a, b) * i)} − ${num(Math.min(a, b) * i)} = ${num(Math.abs(b - a) * i)} m`] },
            { value: b * i, why: "That is the second part alone. The first one has already led away from the start.", mistake: "stopped-early", work: [`√${num(n2)} × ${L2} = ${num(b * i)} m`] },
          ],
          typed: { unit: "m", hint: "Every step pays its own square into R². Add up what both kinds pay in." },
          solution: [`Every step adds the square of its own length to R².`, `The first part adds ${num(n1)} × ${L1}² = ${num(n1 * L1 * L1)}, the second ${num(n2)} × ${L2}² = ${num(n2 * L2 * L2)}.`, `Together R² = ${num(c * c * i * i)}, and the root is ${num(c * i)} m.`],
          sense: `The larger part rules. Alone it would give ${num(Math.max(a, b) * i)} m.`,
          proof: () => Math.sqrt(spread(n1) * L1 * L1 + spread(n2) * L2 * L2),
        };
      }
      const L = r.pick([0.5, 0.6, 0.8, 1]), cm = r.pick([1, 2, 4, 5, 10]), n = round((L / (cm / 100)) ** 2, 9), who = r.pick(["A hiker in fog", "A robot on a gentle slope", "A sleepwalker on a windy square"]);
      if (!Number.isInteger(n)) return null;
      return {
        question: `${who} takes steps of ${L} m in random directions. But each step also ends ${cm} cm farther to the east than it was meant to. After how many steps is this steady drift as large as the typical distance from the wandering itself?`,
        right: { value: n, why: `The drift is ${cm} cm × N, the wandering ${num(L * 100)} cm × √N. They are equal when √N = ${num(L * 100)} / ${cm} = ${num((L * 100) / cm)}.` },
        wrong: [
          { value: (L * 100) / cm, why: "That would be right if the wandering did not grow at all. It grows too, as the root of the number of steps.", mistake: "one-of-two", work: [`${num(L * 100)} / ${cm} = ${num((L * 100) / cm)}`] },
          { value: Math.sqrt((L * 100) / cm), why: "√N is the ratio of the two lengths. To get N you have to square it, and not take another root.", mistake: "lost-root", work: [`√(${num(L * 100)} / ${cm}) = ${num(Math.sqrt((L * 100) / cm))}`] },
          { value: 2 * n, why: "A factor of 2 has slipped in.", mistake: "miscounted", work: [`2 × (${num(L * 100)} / ${cm})² = ${num(2 * n)}`] },
        ],
        typed: { unit: "steps", hint: "One of the two grows with N, the other with √N. Set them equal." },
        solution: [`The drift adds up plainly: after N steps it is N × ${cm} cm.`, `The wandering grows as the root: √N × ${num(L * 100)} cm.`, `They are equal when N × ${cm} = √N × ${num(L * 100)}, so √N = ${num(L * 100)} / ${cm} = ${num((L * 100) / cm)}.`, `N = ${num((L * 100) / cm)}² = ${num(n)} steps.`],
        sense: "In the long run a small steady drift always beats a large random motion. Careful measurements fail in this way: averaging removes the chance, but not a steady error.",
        proof: () => { let m = 0, square = 0; do { m++; square += L * L; } while (m * (cm / 100) < Math.sqrt(square) * (1 - 1e-9)); return m; },
      };
    },
  },
  {
    id: "wandering-grain", name: "How far a grain wanders",
    spot: "A grain or a droplet dances in a liquid, and the question is how far it gets in a certain time, or what changes that. The law is x² = 2 k T t/μ.",
    teach: [
      "Two things decide how a grain wanders. Heat pushes it about, so kT stands on top. The liquid holds it back, so the drag μ stands below. And because it is a random walk, the square of the distance grows with the time: x² = 2 k T t/μ along one line.",
      "Where is the mass? Give a light and a heavy grain of one size the same kick. The light one starts off faster, and the water stops it sooner. The heavy one starts slowly and coasts longer. Both come to rest after the same distance: it is the kick divided by the drag. So the mass has no say in it.",
      "What the drag depends on is the size and the thickness of the liquid. A ball with twice the radius has twice the drag, so x² is half, and x is 1/√2 of what it was. In honey the drag is thousands of times larger than in water, and there you see hardly any dance.",
      "Along one line it is 2 k T t/μ. In all three directions together it is three times that, 6 k T t/μ.",
    ],
    see: {
      demo: { plot: "grainwalk" },
      guess: "A grain with a radius of half a thousandth of a millimeter gets 7.2 thousandths of a millimeter away in one minute. How far will one get that is twice as large? Half as far?",
      saw: "It gets 5.1 away, not 3.6. The drag is twice as large, so x² is half, and x is 7.2/√2. Only a grain four times as large gets half as far. Thicker liquid does the same: four times as thick, half as far.",
    },
    plan: [
      "What has changed: temperature, time, size of the grain, or the liquid?",
      "The drag goes with the radius and the thickness of the liquid. The mass plays no part.",
      "Work out x² = 2 k T t/μ along one line, or R² = 6 k T t/μ in space.",
      "Take the root at the end.",
    ],
    say: {
      ask: "A gold grain and a plastic grain of the same size wander equally far in water. How can that be, when gold is so much heavier?",
      points: ["After each kick the light one is faster but is stopped sooner", "The heavy one is slower but coasts longer", "The way after a kick is the same for both", "The drag depends on size and shape only"],
      model: "A kick gives the plastic grain more speed, because it is light. But the water also stops it sooner. The gold grain starts slowly and coasts longer. If you work it out, both have gone the same way when they stop, because that way is the kick divided by the drag. The drag comes from the size and the shape, and those are equal. So they wander equally far, and only the sinking is different.",
    },
    step: "Take the average",
    make: (r, level): Made | null => {
      /** Follows the averages of x v and x² in small steps, for a grain that forgets its start quickly. Any mass will do. */
      const follow = (T: number, mu: number, t: number) => { const n = 4000, dt = t / n, m = (mu * t) / 400; let xv = 0, x2 = 0; for (let i = 0; i < n; i++) { const before = xv; xv = (xv * (1 - (mu * dt) / m / 2) + ((k * T) / m) * dt) / (1 + (mu * dt) / m / 2); x2 += (before + xv) * dt; } return x2 + (2 * k * T * m) / (mu * mu); };
      const drag = (a: number, thick = 1) => 6 * Math.PI * 1e-3 * a * 1e-6 * thick;
      const thing = r.pick(["grain of resin", "drop of fat", "plastic ball", "speck of clay", "glass bead"]);
      if (level === 1) {
        const f = r.pick([4, 9, 16, 25, 2, 3]), d = r.pick([2, 3, 4, 5, 6, 8, 10, 12]), by = r.int(0, 4), s = Math.sqrt(f), first = `A tiny ${thing} in water typically gets ${d} thousandths of a millimeter to the side in a certain time.`;
        const unit = "thousandths of a mm", hint = "x² = 2 k T t/μ. How does μ change, and how does x² change?";
        if (by !== 4 && [0, 3].includes(by) ? d * s === 1 : d / s === 1) return null;
        if (by === 4) {
          const [stuff, m] = r.pick([["gold", 19], ["lead", 11], ["iron", 8], ["silver", 10], ["glass", 2.5], ["copper", 9]] as const);
          return {
            question: `${first.replace(thing, "plastic ball")} A ball of ${stuff} has the same size but ${m} times the mass. How far does it get to the side in the same time and the same water?`,
            right: { value: d, why: "Equally far. The mass is not in x² = 2 k T t/μ, and the drag is the same, because it depends only on the size and the liquid." },
            wrong: [
              { value: d / Math.sqrt(m), why: "You let the weight hold it back. It does start more slowly after each kick, but it also coasts longer.", mistake: "weight-for-drag", work: [`${d} / √${m} = ${num(d / Math.sqrt(m))}`] },
              { value: d * Math.sqrt(m), why: "It does coast longer after each kick. But it also starts more slowly, and the two cancel.", mistake: "one-of-two", work: [`${d} × √${m} = ${num(d * Math.sqrt(m))}`] },
              { value: d / m, why: "The mass plays no part in how far it wanders, neither plainly nor with a root.", mistake: "weight-for-drag", work: [`${d} / ${m} = ${num(d / m)}`] },
            ],
            typed: { unit, hint },
            solution: ["x² = 2 k T t/μ. Go through the letters: k, T and t are the same.", "The drag μ of a ball depends on its radius and on the liquid, and both are the same.", `The mass is not in the law at all. So it gets just as far, ${d} thousandths of a millimeter.`],
            sense: `The ball of ${stuff} sinks faster, but that is a separate, steady motion downward.`,
            proof: () => { const far = (mass: number) => { let v = 1 / mass, x = 0; const dt = mass / 2000; while (v > 1e-5 / mass) { x += v * dt * 0.5; v -= (v / mass) * dt; x += v * dt * 0.5; } return x; }; return (d * far(m)) / far(1); },
          };
        }
        const up = by === 0 || by === 3, value = up ? d * s : d / s, heavy = f ** 3;
        const change = [`for ${times(f)} as long`, `in a liquid ${times(f)} as thick`, `if it is ${times(f)} as wide and so ${num(heavy)} times as heavy`, `if it is only 1/${f} as wide and so ${num(heavy)} times lighter`][by];
        return {
          question: `${first} How far does it get ${change}?`,
          right: { value, why: `x² goes ${up ? "up" : "down"} by the factor ${f}, so x goes ${up ? "up" : "down"} by the factor √${f} = ${num(s, 4)}.${by >= 2 ? " The drag goes with the width, and the mass does not count." : ""}` },
          wrong: [
            ...(by >= 2 ? [{ value: up ? d * f ** 1.5 : d / f ** 1.5, why: "You used the weight, which goes with the cube of the width. What counts is the drag, and that goes with the width itself.", mistake: "weight-for-drag", work: [`${d} ${up ? "×" : "/"} √${num(heavy)} = ${num(up ? d * f ** 1.5 : d / f ** 1.5)}`] }] : []),
            { value: up ? d * f : d / f, why: "That would be right for x². The distance itself changes by the root.", mistake: "lost-root", work: [`${d} ${up ? "×" : "/"} ${f} = ${num(up ? d * f : d / f)}`] },
            { value: up ? d / s : d * s, why: by === 0 ? "More time must bring it farther." : `${by === 1 ? "A thicker liquid" : up ? "A smaller grain" : "A larger grain"} ${up ? "is held back less, so it must get farther" : "means more drag, so it must get less far"}.`, mistake: "upside-down", work: [`${d} ${up ? "/" : "×"} ${num(s, 4)} = ${num(up ? d / s : d * s)}`] },
            ...(by === 0 ? [{ value: d, why: "It does not stay where it is. The new steps go back as often as forth, but on the square of the distance they add up.", mistake: "chance-cancels", work: [`${d}, as before`] }] : []),
            ...(by === 1 ? [{ value: d, why: "A thicker liquid kicks harder and brakes harder, that is true, and for the average speed the two cancel. But the same speed is lost sooner after each kick, so the pieces of the zigzag get shorter.", mistake: "one-of-two", work: [`${d}, as before`] }] : []),
          ],
          typed: { unit, hint },
          solution: [`x² = 2 k T t/μ, and the drag μ of a ball goes with its width and with the thickness of the liquid.${by >= 2 ? " The mass is not in it." : ""}`, `Here ${by === 0 ? `t is ${f} times as large, so x² is ${f} times as large` : up ? `μ is ${f} times smaller, so x² is ${f} times as large` : `μ is ${f} times as large, so x² is ${f} times smaller`}.`, `x changes by √${f} = ${num(s, 4)}: ${d} ${up ? "×" : "/"} ${num(s, 4)} = ${num(value)} thousandths of a millimeter.`],
          sense: "The root makes the differences smaller than one expects.",
          proof: () => d * Math.sqrt(follow(293, by === 0 ? 1e-8 : up ? 1e-8 / f : 1e-8 * f, by === 0 ? f : 1) / follow(293, 1e-8, 1)),
        };
      }
      const a = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.5, 2]), t = r.pick([10, 20, 30, 60, 100, 120, 300, 600]), tC = r.pick([17, 20, 22, 25]), T = tC + 273, mu = round(drag(a), 3);
      if (level === 2) {
        const space = r.chance(0.3), value = Math.sqrt((2 * k * T * t) / mu) * 1e6 * (space ? Math.sqrt(3) : 1), x2 = (value * 1e-6) ** 2;
        return {
          question: `A ${thing} in water at ${tC} °C has a drag of μ = ${num(mu)} kg/s. How far does it typically wander in ${t} seconds ${space ? "in space, all three directions together" : "along one line"}? Give it in thousandths of a millimeter. (k = 1.38 × 10⁻²³ J/K)`,
          right: { value, why: `${space ? "R² = 6 k T t/μ" : "x² = 2 k T t/μ"} = ${n3(x2)} m², and the root is ${num(value)} thousandths of a millimeter.` },
          wrong: [
            { value: space ? value / Math.sqrt(3) : value * Math.sqrt(3), why: space ? "That is the distance along one line. In space each of the three directions adds its share to R²." : "You counted all three directions. Along one line it is 2 k T t/μ, and not 6.", mistake: "miscounted", work: [`√(${space ? 2 : 6} k T t/μ) = ${num(space ? value / Math.sqrt(3) : value * Math.sqrt(3))}`] },
            { value: value / Math.sqrt(2), why: space ? "It is 6 k T t/μ and not 3 k T t/μ. x² grows at the rate 2 x v, and that brings the 2." : "The 2 was left out. x² grows at the rate 2 x v, and that is where it comes from.", mistake: "miscounted", work: [`√(${space ? "3 " : ""}k T t/μ) = ${num(value / Math.sqrt(2))}`] },
            { value: value * Math.sqrt(tC / T), why: `You used ${tC} for T. It counts from absolute zero, and there it is ${T} K.`, mistake: "units-mixed", work: [`√(${space ? 6 : 2} k × ${tC} × ${t} / μ) = ${num(value * Math.sqrt(tC / T))}`] },
          ],
          typed: { unit: "thousandths of a mm", hint: `${space ? "In space R² = 6 k T t/μ" : "Along one line x² = 2 k T t/μ"}, with T in kelvins. Take the root, and then change from meters.` },
          solution: [`T = ${T} K, so kT = 1.38 × 10⁻²³ × ${T} = ${n3(k * T)} J.`, `${space ? "R² = 6" : "x² = 2"} × ${n3(k * T)} × ${t} / ${under(mu)} = ${n3(x2)} m².`, `The root is ${n3(value * 1e-6)} m.`, `That is ${num(value)} thousandths of a millimeter.`],
          sense: `The ${thing} itself is about ${many(2 * a, "thousandth")} of a millimeter wide.`,
          proof: () => Math.sqrt(follow(T, mu, t) * (space ? 3 : 1)) * 1e6,
        };
      }
      if (r.chance(0.5)) {
        const way = r.pick([5, 10, 20, 50, 100]), value = ((way * 1e-6) ** 2 * mu) / (2 * k * T);
        if (value < 1 || value > 90000) return null;
        const [what, over] = r.pick([["A small particle in a cell", "to one side"], ["A bacterium that cannot swim", "through a layer of water"], ["A tiny drop of fat", "through a layer of milk"], ["A grain of ink", "across a thin film of water"]] as const);
        if (what.endsWith("cell") && way > 20) return null;
        return {
          question: `${what} has a drag of μ = ${num(mu)} kg/s. How many seconds does it typically take until it has wandered ${way} thousandths of a millimeter ${over}, along one line, at ${tC} °C? (k = 1.38 × 10⁻²³ J/K)`,
          right: { value, why: `t = μ x²/(2 k T) = ${num(value)} s.` },
          wrong: [
            { value: value * 2, why: "The 2 below was left out. x² = 2 k T t/μ.", mistake: "miscounted", work: [`μ x²/(k T) = ${num(value * 2)} s`] },
            { value: value / 3, why: "You used the law for all three directions. Along one line it is 2 k T t/μ.", mistake: "miscounted", work: [`μ x²/(6 k T) = ${num(value / 3)} s`] },
            { value: (value * T) / tC, why: `You used ${tC} for T. It counts from absolute zero, and there it is ${T} K.`, mistake: "units-mixed", work: [`μ x²/(2 k × ${tC}) = ${num((value * T) / tC)} s`] },
          ],
          typed: { unit: "s", hint: "Solve x² = 2 k T t/μ for t. Turn the distance into meters first." },
          solution: [`x² = 2 k T t/μ, so t = μ x²/(2 k T).`, `x = ${way} × 10⁻⁶ m, so x² = ${n3((way * 1e-6) ** 2)} m².`, `2 k T = 2 × 1.38 × 10⁻²³ × ${T} = ${n3(2 * k * T)} J.`, `t = ${n3(mu)} × ${n3((way * 1e-6) ** 2)} / ${under(2 * k * T)} = ${num(value)} s.`],
          sense: `For ten times the way it would take a hundred times as long. ${value > 3600 ? "This is why large bodies need blood that flows." : "Over such short ways wandering is quick enough, and small cells live by it."}`,
          proof: () => solve((q) => Math.sqrt(follow(T, mu, q)) - way * 1e-6, value / 9, value * 9),
        };
      }
      // How much heavier each kind is than water, in kg for each cubic meter.
      const [heavy, extra] = r.pick([["grain of resin", 190], ["plastic ball", 50], ["speck of clay", 1600], ["glass bead", 1500]] as const), weight = round((4 / 3) * Math.PI * (a * 1e-6) ** 3 * extra * g, 3), sink = round((weight / mu) * 1e6, 3);
      if (sink < 0.02 || sink > 20) return null;
      const m2 = weight / (sink * 1e-6), value = Math.sqrt((2 * k * T * t) / m2) * 1e6;
      return {
        question: `A ${heavy} weighs ${num(weight)} N in water. It sinks slowly and steadily, ${many(sink, "thousandth")} of a millimeter each second. How far does it wander to the left or right in ${t} seconds, typically, at ${tC} °C? Give it in thousandths of a millimeter. (k = 1.38 × 10⁻²³ J/K)`,
        right: { value, why: `The sinking gives the drag: μ = weight / speed = ${n3(m2)} kg/s. Then x² = 2 k T t/μ, and x is ${num(value)} thousandths of a millimeter.` },
        wrong: [
          { value: sink * t, why: "So far it sinks in this time. Sinking is a steady motion downward. The question asks for the wandering to the left or right.", mistake: "steps-in-a-row", work: [`${num(sink)} × ${t} = ${num(sink * t)}`] },
          { value: value * Math.sqrt(3), why: "Left or right is motion along one line, so 2 k T t/μ. With 6 you count all three directions.", mistake: "miscounted", work: [`√(6 k T t/μ) = ${num(value * Math.sqrt(3))}`] },
          { value: value * Math.sqrt(tC / T), why: `You used ${tC} for T. It counts from absolute zero, and there it is ${T} K.`, mistake: "units-mixed", work: [`√(2 k × ${tC} × ${t} / μ) = ${num(value * Math.sqrt(tC / T))}`] },
          { value: value / Math.sqrt(2), why: "The 2 in 2 k T t/μ was left out.", mistake: "miscounted", work: [`√(k T t/μ) = ${num(value / Math.sqrt(2))}`] },
        ],
        typed: { unit: "thousandths of a mm", hint: "When it sinks steadily, the drag μ v just holds up its weight. That gives μ." },
        solution: [`When it sinks steadily, the drag is as large as the weight: μ v = ${num(weight)} N.`, `So μ = ${num(weight)} / (${num(sink)} × 10⁻⁶) = ${n3(m2)} kg/s.`, `x² = 2 k T t/μ = 2 × 1.38 × 10⁻²³ × ${T} × ${t} / ${under(m2)} = ${n3((value * 1e-6) ** 2)} m².`, `The root is ${num(value)} thousandths of a millimeter.`],
        sense: sink * t > value ? "It sinks farther than it wanders here. Sinking grows with the time, wandering only with its root." : "In so short a time it wanders farther than it sinks. In a longer time the sinking wins.",
        proof: () => Math.sqrt(follow(T, m2, t)) * 1e6,
      };
    },
  },
  {
    id: "counting-atoms", name: "From a dancing grain to the number of atoms",
    spot: "Distances of grains are measured, and k, the number of molecules in a mole, or the mass of one molecule is wanted.",
    teach: [
      "Suppose you want to know how many beans are in a sack, and you may not open it. You can weigh the sack. If somebody tells you the weight of a single bean, you divide, and you are done.",
      "The gas law is the sack. The gas constant R = 8.31 J/K belongs to a whole mole, and it is k times the number of molecules in it. Everybody could measure R. The single bean is k, the share of one molecule, and it seemed far too small to be measured.",
      "The dancing grain gives us this bean. It has the share of heat of a single molecule, kT, and yet it is large enough to be seen. Its law x² = 2 k T t/μ has only one unknown in it, k. All the rest is a watch, a thermometer, a microscope, and the drag, which you find from how fast it sinks.",
      "Then R/k is the number of molecules in a mole, 6.0 × 10²³. And a mole of hydrogen is 2 grams, so you can weigh one molecule by dividing.",
    ],
    see: {
      demo: { plot: "grainwalk" },
      guess: "Read off how far a grain of radius 0.5 gets in a minute, and work out k = μ x²/(2 T t) with μ = 9.4 × 10⁻⁹ kg/s, T = 293 K and t = 60 s. Then take radius 1, with twice the drag. Will you get another k?",
      saw: "The distances are 7.2 and 5.1 thousandths of a millimeter. Both times k comes out at about 1.39 × 10⁻²³ J/K. The large grain is dragged twice as hard, and its x² is half. That the same number comes out for all grains is what convinced people.",
    },
    plan: [
      "Square the distances first, and then average the squares. Never the other way around.",
      "Solve x² = 2 k T t/μ for k: k = μ x²/(2 T t).",
      "Put in plain units: meters, kelvins, seconds, kg/s.",
      "The number in a mole is R/k. The mass of one molecule is the mass of a mole divided by this number.",
      "Compare with 1.38 × 10⁻²³ and 6.02 × 10²³. A few percent off is good for such a measurement.",
    ],
    say: {
      ask: "How can someone with a microscope and a watch find out how many atoms there are in a gram of hydrogen?",
      points: ["The grain has the same share of heat as one molecule", "From how far it wanders one gets this share, k", "The gas constant is k times the number in a mole", "So dividing gives the number", "Two atoms in each molecule, half a mole in a gram"],
      model: "I watch grains in water and note how far they get in half a minute. That distance depends on k, the share of heat that a single thing gets, because the grain behaves like one huge molecule. So I can work out k. From gases I know the constant for a whole mole, 8.31 joules per degree. It is k times the number of molecules. I divide the two, and I get 6 × 10²³ molecules in 2 grams of hydrogen. One gram holds half as many, but each has two atoms. So one gram of hydrogen is about 6 × 10²³ atoms.",
    },
    step: "Counting atoms",
    before: { lesson: "gases", what: "the gas law, the mole, and the constant R" },
    make: (r, level): Made | null => {
      const back = (T: number, mu: number, t: number, kk: number) => { let x2 = 0; for (let i = 0; i < 1000; i++) x2 += (2 * kk * T * (t / 1000)) / mu; return x2; };
      if (level === 1) {
        const [stuff, M, atoms] = r.pick([["hydrogen gas", 2, 2], ["helium", 4, 1], ["water", 18, 3], ["nitrogen gas", 28, 2], ["oxygen gas", 32, 2], ["carbon dioxide", 44, 3], ["table sugar", 342, 45], ["alcohol", 46, 9], ["iron", 56, 1], ["gold", 197, 1], ["copper", 63.5, 1], ["aluminum", 27, 1], ["lead", 207, 1]] as const), piece = atoms === 1 ? "atom" : "molecule";
        if (r.chance(0.5)) {
          const power = Math.floor(Math.log10(M / 1000 / AVOGADRO)), scale = 10 ** power, value = M / 1000 / AVOGADRO / scale;
          return {
            question: `A mole of ${stuff} is ${M} grams, and it holds 6.02 × 10²³ ${piece}s. What is the mass of one ${piece}, in units of 10${raised(power)} kg?`,
            right: { value, why: `${num(M / 1000)} kg / (6.02 × 10²³) = ${n3(value * scale)} kg.` },
            wrong: [
              { value: value * 1000, why: "You left the mass in grams. In kilograms it is a thousand times smaller.", mistake: "units-mixed", work: [`${M} / (6.02 × 10²³) = ${n3(value * scale * 1000)}`] },
              ...(atoms > 1 ? [{ value: value / atoms, why: `That would be the average mass of one atom. A molecule of ${stuff} has ${atoms} of them.`, mistake: "stopped-early", work: [`${n3(value * scale)} / ${atoms} = ${n3((value * scale) / atoms)} kg`] }] : [{ value: value / 2, why: "There is only one atom in each of these pieces, so no 2 is needed.", mistake: "miscounted", work: [`${n3(value * scale)} / 2 = ${n3((value * scale) / 2)} kg`] }]),
              { value: 6.022 / M, why: "You turned the fraction over. The mass is shared among the pieces, so the number of them stands below.", mistake: "upside-down", work: [`6.02 / ${M} = ${num(6.022 / M)}`] },
            ],
            typed: { unit: `× 10${raised(power)} kg`, hint: "Turn the grams into kilograms, and share them among all the pieces." },
            solution: [`${M} grams are ${num(M / 1000)} kg.`, `Shared among 6.02 × 10²³ ${piece}s that is ${num(M / 1000)} / (6.02 × 10²³) = ${n3(value * scale)} kg.`],
            sense: "A hydrogen atom has 1.67 × 10⁻²⁷ kg, and nothing that is an atom can be lighter.",
            proof: () => solve((q) => q * scale * AVOGADRO * 1000 - M, 1e-3, 1e3),
          };
        }
        const grams = r.pick([1, 2, 3, 5, 6, 10, 12, 20, 50, 100]), n = (grams / M) * AVOGADRO, power = Math.floor(Math.log10(n)), value = n / 10 ** power;
        return {
          question: `How many ${piece}s are in ${grams} ${grams === 1 ? "gram" : "grams"} of ${stuff}? A mole of it is ${M} grams and holds 6.02 × 10²³. Give the answer in units of 10${raised(power)}.`,
          right: { value, why: `${grams} / ${M} of a mole, times 6.02 × 10²³, is ${n3(n)}.` },
          wrong: [
            { value: ((M / grams) * AVOGADRO) / 10 ** power, why: "You turned the fraction over. More grams must hold more of them, so the grams stand on top.", mistake: "upside-down", work: [`${M} / ${grams} × 6.02 × 10²³ = ${n3((M / grams) * AVOGADRO)}`] },
            { value: (grams * AVOGADRO) / 10 ** power, why: `You counted a whole mole for each gram. A mole of ${stuff} is ${M} grams.`, mistake: "miscounted", work: [`${grams} × 6.02 × 10²³ = ${n3(grams * AVOGADRO)}`] },
            { value: value * 1000, why: "Grams and kilograms were mixed. Both masses are in grams here, so nothing has to be changed.", mistake: "units-mixed", work: [`1,000 × ${n3(n)}`] },
            ...(atoms > 1 ? [{ value: value * atoms, why: `That is the number of atoms. The question asks for molecules.`, mistake: "stopped-early", work: [`${atoms} × ${n3(n)} = ${n3(atoms * n)}`] }] : []),
          ],
          typed: { unit: `× 10${raised(power)}`, hint: "How many moles is it, or which part of one?" },
          solution: [`${grams} ${grams === 1 ? "gram is" : "grams are"} ${grams} / ${M} = ${num(grams / M, 4)} ${grams < M ? "of a mole" : grams === M ? "mole" : "moles"}.`, `So there are ${num(grams / M, 4)} × 6.02 × 10²³ = ${n3(n)} ${piece}s.`],
          sense: "All the people who ever lived are about 10¹¹. This number is as good as beyond imagination.",
          proof: () => grams / 1000 / (M / 1000 / AVOGADRO) / 10 ** power,
        };
      }
      const mu = round(6 * Math.PI * 1e-3 * r.pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8, 1]) * 1e-6, 2), T = r.pick([288, 290, 293, 295, 298]), t = r.pick([20, 30, 60, 100, 120]);
      if (level === 2) {
        const x2 = round(((2 * k * T * t) / mu) * r.pick([0.9, 0.93, 0.96, 0.98, 1.02, 1.05, 1.08, 1.12]), 2), kk = (mu * x2) / (2 * T * t), value = kk * 1e23, mole = r.chance(0.45);
        if (mole) {
          const own = (8.314 / kk) * 1e-23;
          return {
            question: `Grains in water at ${T} K have a drag of ${num(mu)} kg/s. In ${t} seconds the average of x² along one line is ${num(x2)} m². The gas constant is 8.31 J/K. What does this experiment give for the number of molecules in a mole, in units of 10²³?`,
            right: { value: own, why: `k = μ x²/(2 T t) = ${n3(kk)} J/K, and 8.31 / (${n3(kk)}) = ${num(own)} × 10²³.` },
            wrong: [
              { value: own / 2, why: "The 2 in 2 T t was left out, so k came out twice too large and the number half as large.", mistake: "miscounted", work: [`μ x²/(T t) = ${n3(2 * kk)}`, `8.31 / (${n3(2 * kk)}) = ${num(own / 2)} × 10²³`] },
              { value: own * 3, why: "You used the law for all three directions. x² along one line goes with 2, and not with 6.", mistake: "miscounted", work: [`μ x²/(6 T t) = ${n3(kk / 3)}`, `8.31 / (${n3(kk / 3)}) = ${num(own * 3)} × 10²³`] },
              { value: value, why: "That is k, in units of 10⁻²³ J/K. The number in a mole is R divided by it.", mistake: "stopped-early", work: [`k = ${n3(kk)} J/K`] },
            ],
            typed: { unit: "× 10²³", hint: "First k = μ x²/(2 T t). The gas constant is k times the number you want." },
            solution: [`From x² = 2 k T t/μ we get k = μ x²/(2 T t).`, `k = ${num(mu)} × ${num(x2)} / (2 × ${T} × ${t}) = ${n3(kk)} J/K.`, `The gas constant is k times the number in a mole, so the number is 8.31 / (${n3(kk)}) = ${n3(own * 1e23)}.`],
            sense: `The accepted value is 6.02 × 10²³. This is off by ${num(Math.abs(100 * (own / 6.022 - 1)), 1)} percent, which is good for a microscope and a watch.`,
            proof: () => solve((q) => back(T, mu, t, 8.314 / (q * 1e23)) - x2, 0.5, 60),
          };
        }
        return {
          question: `Many equal grains are followed for ${t} s in water at ${T} K. Their drag is ${num(mu)} kg/s, and the average of x² along one line comes out at ${num(x2)} m². What is Boltzmann's constant k by this measurement, in units of 10⁻²³ J/K?`,
          right: { value, why: `k = μ x²/(2 T t) = ${n3(kk)} J/K.` },
          wrong: [
            { value: value * 2, why: "The 2 was left out. x² = 2 k T t/μ along one line.", mistake: "miscounted", work: [`μ x²/(T t) = ${n3(2 * kk)}`] },
            { value: value / 3, why: "You used the law for all three directions together, with a 6. Here x² is along one line.", mistake: "miscounted", work: [`μ x²/(6 T t) = ${n3(kk / 3)}`] },
            { value: (value * T) / (T - 273), why: `You used ${T - 273}, the temperature in °C. But T counts from absolute zero.`, mistake: "units-mixed", work: [`μ x²/(2 × ${T - 273} × ${t}) = ${n3((kk * T) / (T - 273))}`] },
          ],
          typed: { unit: "× 10⁻²³ J/K", hint: "Solve x² = 2 k T t/μ for k." },
          solution: [`x² = 2 k T t/μ, so k = μ x²/(2 T t).`, `On top: ${num(mu)} × ${num(x2)} = ${n3(mu * x2, 4)}.`, `Below: 2 × ${T} × ${t} = ${num(2 * T * t)}.`, `k = ${n3(mu * x2, 4)} / ${num(2 * T * t)} = ${n3(kk)} J/K.`],
          sense: `The accepted value is 1.38. This is off by ${num(Math.abs(100 * (value / 1.381 - 1)), 1)} percent.`,
          proof: () => solve((q) => back(T, mu, t, q * 1e-23) - x2, 0.05, 20),
        };
      }
      const width = Math.sqrt((2 * k * T * t) / mu) * 1e6, steps = r.shuffle([1.6, -1.1, 0.4, -0.7, 0.9]).map((q) => Math.round(q * width * r.pick([0.85, 0.95, 1, 1.05, 1.1]) * (r.chance(0.5) ? 1 : -1))), squares = steps.map((q) => q * q), mean = squares.reduce((x, y) => x + y) / 5, plain = Math.abs(steps.reduce((x, y) => x + y)) / 5, size = steps.reduce((x, y) => x + Math.abs(y), 0) / 5, find = (m: number) => (mu * m * 1e-12) / (2 * T * t) * 1e23, value = find(mean);
      if (steps.some((q) => q === 0) || value < 0.9 || value > 1.9 || new Set(steps).size < 5) return null;
      return {
        question: `Five times you note how far a grain in water has moved to the right in ${t} seconds, in thousandths of a millimeter: ${steps.map((q) => num(q)).join(", ")}. (A minus means to the left.) Its drag is ${num(mu)} kg/s, and the water is at ${T} K. What do you get for k, in units of 10⁻²³ J/K?`,
        right: { value, why: `The average of the squares is ${num(mean)} × 10⁻¹² m², and k = μ x²/(2 T t) = ${num(value)} × 10⁻²³ J/K.` },
        wrong: [
          { value: find(plain * plain), why: "You averaged the moves with their signs and squared at the end. But pluses and minuses cancel. Square each one first.", mistake: "chance-cancels", work: [`The average of the moves is ${num(plain)}`, `${num(plain)}² = ${num(plain * plain)}, which gives k = ${num(find(plain * plain))}`] },
          { value: find(size * size), why: "You averaged the sizes and then squared. The law is about the average of the squares, and that is larger.", mistake: "lost-root", work: [`The average size is ${num(size)}`, `${num(size)}² = ${num(size * size)}, which gives k = ${num(find(size * size))}`] },
          { value: value * 5, why: "You added the squares but did not divide by 5.", mistake: "miscounted", work: [`The squares add up to ${num(mean * 5)}`, `That gives k = ${num(value * 5)}`] },
          { value: value * 2, why: "The 2 in 2 T t was left out.", mistake: "miscounted", work: [`μ x²/(T t) = ${num(value * 2)} × 10⁻²³`] },
        ],
        typed: { unit: "× 10⁻²³ J/K", hint: "Square every move first. Then average the squares, and put this into k = μ x²/(2 T t)." },
        solution: [
          `Square each move: ${squares.map((q) => num(q)).join(", ")}. The minus signs are gone.`,
          `Their average is ${num(mean * 5)} / 5 = ${num(mean)}, in units of 10⁻¹² m².`,
          `k = μ x²/(2 T t) = ${num(mu)} × ${num(mean)} × 10⁻¹² / (2 × ${T} × ${t}).`,
          `That is ${num(value)} × 10⁻²³ J/K.`,
        ],
        sense: "With only five moves chance still plays a large part, so it can easily be off by a third or more. Jean Perrin and his students used many hundreds.",
        proof: () => solve((q) => { let sum = 0; for (const s of steps) sum += (s * 1e-6) ** 2 - back(T, mu, t, q * 1e-23); return -sum; }, 0.01, 30),
      };
    },
  },
];

export const coach: LessonCoach = {
  lesson: "brownian-motion", mistakes, ideas,
  questions: {
    // Why does a large ball in water not jiggle like a grain of dust?
    pv145v: {
      idea: "heat-shakes-all", level: 1, options: [{ mistake: "calm-means-nothing" }, null, { mistake: "only-small-things" }],
      solution: ["The ball is hit from all sides, far more often than the grain.", "But with so many hits the two sides cancel almost perfectly. The difference is only a tiny share.", "And what is left over has a very large mass to move. The ball has the same 3/2 kT as the grain, and for its mass that is a speed far too small to see."],
      sense: "A ball of 1 g gets about 4 millionths of a millimeter per second. That is about as fast as a hair grows.",
    },
    // A fiber has a stiffness of κ = 10⁻¹³ newton meters per radian. What is the typical trembling angle?
    ovemva: {
      idea: "typical-trembling", level: 1,
      typed: [
        { value: 0.04, why: "That is the square of the angle, counted in thousandths times thousandths. The root is still missing: √0.04 = 0.2.", mistake: "stopped-early", work: ["4 × 10⁻²¹ / 10⁻¹³ = 4 × 10⁻⁸", "4 × 10⁻⁸ = 0.04 × 10⁻³ × 10⁻³"] },
        { value: 0.346, why: "You used 3 kT. The mirror can twist in one way only, and that way gets a single ½ kT.", mistake: "miscounted", work: ["√(3 × 4 × 10⁻⁸) = 3.46 × 10⁻⁴"] },
        { value: 0.141, why: "The ½ stands on both sides, in ½ κ θ² and in ½ kT, so it cancels.", mistake: "miscounted", work: ["√(½ × 4 × 10⁻⁸) = 1.41 × 10⁻⁴"] },
        { value: 0.0002, why: "That is the angle in radians. The question asks for thousandths of a radian.", mistake: "units-mixed", work: ["√(4 × 10⁻⁸) = 2 × 10⁻⁴ radians"] },
      ],
      solution: ["Heat gives the energy of twisting ½ k T on average: ½ κ θ² = ½ k T.", "The halves cancel, so θ² = k T/κ = 4 × 10⁻²¹ / 10⁻¹³ = 4 × 10⁻⁸.", "The root is θ = 2 × 10⁻⁴ radians, or 0.2 thousandths of a radian."],
      sense: "As an angle that is about a hundredth of a degree. But a beam of light 5 m long makes 2 mm of it on the wall.",
    },
    // Someone wants to stop the trembling and pumps out nearly all the air around the mirror.
    "2z6mqc": {
      idea: "typical-trembling", level: 2, options: [{ mistake: "one-of-two" }, { mistake: "one-of-two" }, null],
      solution: ["The air does two things: its molecules kick the mirror, and they brake it.", "With less air there are fewer kicks and less drag. Each one alone would change the trembling, but in opposite ways.", "The law says how it ends: ½ κ θ² = ½ k T. There is no air in it, only the temperature and the stiffness.", "So the size stays the same. The motion only gets smoother, for the mirror swings longer between two kicks."],
      sense: "Even with no air at all the atoms of the fiber jiggle and keep the mirror going.",
    },
    // A very sensitive radio makes a faint hiss with no station at all.
    "1s5bzln": {
      idea: "hiss", level: 1, options: [null, { mistake: "looked-for-fault" }, { mistake: "looked-for-fault" }],
      solution: ["The electrons in every wire and resistor jiggle with heat, like grains in water.", "Now there are a few more at one end, now at the other. That is a small voltage that changes at random.", "The radio makes it louder, and you hear a hiss."],
      sense: "Cool the first amplifier, and the hiss gets weaker. A fault or a far station would not care.",
    },
    // A resistor hisses at 300 K. You want its voltage of noise to be half as large.
    "1o5vvqz": {
      idea: "hiss", level: 2,
      typed: [
        { value: 150, why: "You let the voltage go with T. It is the square of the voltage that does: V² = 4 k T R Δf.", mistake: "lost-root", work: ["300 / 2 = 150 K"] },
        { value: 212, why: "You divided by √2. The root goes the other way: to halve V you must quarter T.", mistake: "lost-root", work: ["300 / √2 = 212 K"] },
        { value: 1200, why: "Less noise needs less heat, so T must go down.", mistake: "upside-down", work: ["300 × 4 = 1,200 K"] },
      ],
      solution: ["The law is V² = 4 k T R Δf. R and Δf stay as they are, so V² goes with T.", "Half the voltage means ½ × ½ = ¼ of its square.", "So T must be ¼ of 300 K, which is 75 K."],
      sense: "A little below the temperature at which nitrogen boils, 77 K. Liquid nitrogen nearly does the job.",
    },
    // An iron oven and a clay oven are equally hot. A pipe joins them, with a filter for green light.
    jwvltc: {
      idea: "same-light", level: 2, options: [{ mistake: "one-of-two" }, { mistake: "one-of-two" }, null],
      solution: ["Suppose more green light went from the clay oven to the iron one than back.", "Then the iron oven would get hotter and the clay oven colder, by themselves, though they began equally hot. That never happens.", "So as much goes one way as the other. The clay gives out more, and the iron throws back more, and the sums are equal.", "The filter could have had any color. So the light in the two ovens is the same, color by color."],
      sense: "If it were not so, one could run an engine between the two without any fuel.",
    },
    // An oscillator has lumps exactly as big as kT. What is its average energy, as a share of kT?
    qc6cu2: {
      idea: "planck-average", level: 1,
      typed: [
        { value: 1, why: "That is the old theory, with a full kT for every oscillator. It is right only when a lump is much smaller than kT.", mistake: "always-full-kt", work: ["½ kT + ½ kT = 1 kT"] },
        { value: 0.368, why: "The −1 below was left out. It comes from adding up all the rungs.", mistake: "miscounted", work: ["1 / 2.718 = 0.368"] },
        { value: 1.718, why: "You turned the fraction over. With lumps the average must be less than kT.", mistake: "upside-down", work: ["2.718 − 1 = 1.718"] },
        { value: 0.632, why: "That is the share of the oscillators on the lowest rung, 1 − 1/e. The question asks for the average energy.", mistake: "stopped-early", work: ["1 − 1 / 2.718 = 0.632"] },
      ],
      solution: ["Planck's average energy is one lump divided by e^x − 1, where x is the size of a lump in kT. Here x = 1.", "So it is kT divided by 2.718 − 1 = 1.718.", "1 / 1.718 = 0.582 of kT."],
      sense: "You can count it up. Of 1,000 oscillators 632 hold nothing, 233 hold one lump, 86 two, 31 three, 12 four, and a few more. That makes 582 lumps.",
    },
    // Why does a warm oven not give out X-rays, although the old theory says it must?
    "1n2j5tx": {
      idea: "planck-average", level: 2, options: [{ mistake: "one-of-two" }, null, { mistake: "known-source" }],
      solution: ["In the old theory every oscillator has kT, the very fast ones too. Then a warm oven would be full of X-rays.", "But an oscillator can hold only whole lumps ħ ω. For X-rays one lump is many thousand times as large as the kT of a warm oven.", "The chance to have one is e^(−ħω/(k T)), and for so large a number that is practically zero.", "So those oscillators are empty, and they give out nothing."],
      sense: "The hotter it is, the higher the frequencies that can be paid for. At a million degrees X-rays do come out.",
    },
    // The hiker takes 900 random steps of 1 m.
    "19c9jv8": {
      idea: "random-walk", level: 1,
      typed: [
        { value: 900, why: "That is the length of the whole way. But the steps point everywhere, and most of them undo each other.", mistake: "steps-in-a-row", work: ["900 × 1 = 900 m"] },
        { value: 0, why: "The average place of many hikers is the start. But a single one hardly ever ends just there.", mistake: "chance-cancels", work: ["All directions cancel: 0"] },
        { value: 15, why: "A half has slipped in. With coins ½√N is the number of heads too many. The distance is √N steps.", mistake: "miscounted", work: ["½ × √900 = 15 m"] },
        { value: 450, why: "You took half of the way. It is the root that counts, not a fixed share.", mistake: "lost-root", work: ["900 / 2 = 450 m"] },
      ],
      solution: ["Each step adds the square of its length to the average of R². Here that is 1 m² for every step.", "After 900 steps R² is 900 m².", "The typical distance is the root of that: √900 = 30 m."],
      sense: "In a straight line it would take her only 30 steps. That is how much is lost by not knowing the way.",
    },
    // A gold grain and a plastic grain have the same size and shape.
    gzkt0x: {
      idea: "wandering-grain", level: 2, options: [{ mistake: "one-of-two" }, { mistake: "one-of-two" }, null],
      solution: ["The law is x² = 2 k T t/μ. Look for the mass in it: it is not there.", "After a kick the light grain is faster, but the water stops it sooner. The heavy one is slower and coasts longer. Both get equally far.", "What is left is the drag μ. It depends on size and shape, and those are equal.", "So both wander equally far on average."],
      sense: "Downward it is different. The gold grain sinks much faster, because there its weight pulls.",
    },
    // Many equal grains are followed for t = 60 s at T = 293 K. Find k = μ x²/(2 T t).
    n0ib1q: {
      idea: "counting-atoms", level: 2,
      typed: [
        { value: 2.73, why: "The 2 below was left out.", mistake: "miscounted", work: ["47.9 × 10⁻²⁰ / (293 × 60) = 2.73 × 10⁻²³"] },
        { value: 0.454, why: "You used the law for all three directions, with a 6. Here x² is along one line.", mistake: "miscounted", work: ["47.9 × 10⁻²⁰ / (6 × 293 × 60) = 0.454 × 10⁻²³"] },
        { value: 81.8, why: "The 60 seconds were left out. x² grows with the time, so it has to be divided by it.", mistake: "miscounted", work: ["47.9 × 10⁻²⁰ / (2 × 293) = 81.8 × 10⁻²³"] },
        { value: 19.98, why: "You put 20 °C into the formula. T counts from absolute zero, and there it is 293 K.", mistake: "units-mixed", work: ["47.9 × 10⁻²⁰ / (2 × 20 × 60) = 20 × 10⁻²³"] },
      ],
      solution: ["On top: 9.4 × 10⁻⁹ × 5.1 × 10⁻¹¹ = 47.9 × 10⁻²⁰.", "Below: 2 × 293 × 60 = 35,160.", "47.9 × 10⁻²⁰ / 35,160 = 1.36 × 10⁻²³ J/K."],
      sense: "The accepted value is 1.38 × 10⁻²³. A microscope and a watch come within about one percent.",
    },
  },
};
