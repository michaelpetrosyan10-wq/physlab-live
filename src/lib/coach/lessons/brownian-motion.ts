/** The coach for "The dance of tiny grains". See README.md in the folder above. */
import { area, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { AVOGADRO, BOLTZMANN as k, G_EARTH as g, LIGHT, many, num, PEOPLE, PLANCK, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "calm-means-nothing", habit: "everyday", name: "Took calm to mean nothing happens",
    thinking: "Nothing is moving, so it seems that nothing is going on: no hits, no push, no traffic. In daily life, a thing that keeps still has usually just been left alone.",
    why: [
      "Hold your hand still in the air. Every square centimeter of it is being hit some 10²³ times a second, on the palm and on the back. You feel nothing, because the two sides cancel.",
      "A rope also keeps still when two teams pull on it equally hard. So calm can mean that nothing acts, or that a great deal acts and cancels.",
    ],
    fix: "Ask what arrives and what leaves on each side. Then ask how well the two cancel, and when they don't.",
    always: "Calm is often a balance of a huge number of things.",
  },
  {
    id: "only-small-things", habit: "limits", name: "Thought heat only shakes small things",
    thinking: "You can see tiny grains dance, while balls and boats lie still. So it looks as if heat can only shake small things.",
    why: [
      "Every free thing gets the same 3/2 kT of motion, from a molecule to a ship. But when m is huge, ½ m v² gives a tiny v. A ball of 1 g gets about 4 millionths of a millimeter per second, so it does move. You just can't see it.",
      "With a good enough instrument, you can see it in large things too. The mirrors in gravitational wave detectors weigh 40 kg, and the people who build them have to allow for their trembling from heat.",
    ],
    fix: "Give everything its 3/2 kT first. Then work out what that means for its speed, or for how far it trembles.",
    always: "Heat shakes everything. Only the size of the shaking differs.",
  },
  {
    id: "runs-down", habit: "everyday", name: "Thought the dance must run down",
    thinking: "A swing you leave alone comes to rest, and so does a cup of tea after you stir it. So a grain that dances without a motor should get tired sooner or later, too.",
    why: [
      "Where does the motion of the swing go? Into the jiggling of molecules, in the air and in the hinge. But the grain is already part of that jiggling, so there's no calmer place for its motion to go.",
      "Whatever the water takes from the grain by drag, it gives back in kicks. Some crystals hold a droplet of water that was sealed in millions of years ago, and the specks in it are still dancing.",
    ],
    fix: "Ask where the energy could go. If everything around is at the same temperature, as much comes back as leaves.",
    always: "As long as the temperature stays the same, the dance never ends.",
  },
  {
    id: "one-of-two", habit: "part", name: "Saw only one of two effects",
    thinking: "What you noticed is true. But something else changes along with it and works the other way, and that's easy to miss when the first effect already seems to settle the question.",
    why: [
      "Say you pump out the air around a trembling mirror. That means fewer kicks, but it also means less air to slow the mirror down. The kicks and the drag come from the same molecules, so they go down together.",
      "Think of a tank with one pipe in and one pipe out. If you open both twice as wide, the water stays at the same level. Look at only one of the pipes, and you'd swear the tank must overflow or run dry.",
    ],
    fix: "For every gain, look for the loss that comes with it: kicks and drag, giving out and taking in.",
    always: "Ask what gives and what takes, and count both.",
  },
  {
    id: "looked-for-fault", habit: "cause", name: "Blamed something else",
    thinking: "Something trembles, hisses or looks different, and nobody planned it. So you look for something to blame: a broken part, a leak, a draft, the air in between. With most machines, that's a good guess.",
    why: [
      "Take a radio that hisses. Replace every part with a perfect one and put it in a metal box, and it still hisses. But cool those same parts, and the hiss gets weaker. A fault wouldn't follow the temperature like that.",
      "The cause is in the thing itself. It's made of atoms and electrons, and at any temperature above absolute zero they jiggle. Because they jiggle, they also push, hiss and give out light.",
    ],
    fix: "Ask first what heat alone does to the thing. Only what goes beyond that needs another cause.",
    always: "Work out what heat does before you blame anything else.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put a number on the wrong side",
    thinking: "You had the right numbers, but one of them ended up on the wrong side of the fraction. With four or five letters in a formula, that happens easily.",
    why: [
      "Try an extreme case. A fiber as stiff as a steel rod hardly trembles, so the stiffness has to be on the bottom. Honey holds a grain nearly still, so the drag has to be on the bottom too.",
      "If your version says that honey helps the grain along, something is on the wrong side.",
    ],
    fix: "Go through the letters one by one. If this one gets larger, should the answer grow or shrink?",
    always: "For each number, ask: does more of it mean more or less?",
  },
  {
    id: "lost-root", habit: "scaling", name: "Lost the square or the root",
    thinking: "You knew which quantity depends on which, and you let them grow in step. But the law is about a square, the average of x², V² or θ², and that's easy to forget when you want the plain size.",
    why: [
      "In its first two minutes, a grain gets about 10 thousandths of a millimeter away. To get twice as far it needs eight minutes, not four. You can see it in the lesson's graph, where the curve gets flatter and flatter.",
      "Noise works the same way. A quarter of the temperature gives a quarter of V², and so half of V.",
    ],
    fix: "Write down the law for the square and make all your changes there. Take the root at the very end.",
    always: "Heat sets the square. Take the root last.",
  },
  {
    id: "steps-in-a-row", habit: "adding", name: "Added the steps like a straight march",
    thinking: "So many steps of so many meters make so many meters. That's right for the length of the path, and for anyone who walks straight ahead.",
    why: [
      "Flip a coin ten times, and step forward for heads and back for tails. You'll hardly ever end up 10 steps away, because that happens only about once in 500 tries. Usually you end within 4 steps of the start.",
      "In a random walk, many of the steps undo each other. What's left over grows only as the root of their number.",
    ],
    fix: "Add the squares of the steps, not the steps themselves. Then take the root.",
    always: "For random steps, add the squares and then take the root.",
  },
  {
    id: "chance-cancels", habit: "adding", name: "Let chance cancel to nothing",
    thinking: "All directions are equally likely, so it seems that everything should cancel in the long run and leave the walker back at the start. For the average position, that's even true.",
    why: [
      "Flip 100 coins. Do you get exactly 50 heads? That happens only about 8 times in 100 tries. Usually you miss by about 5, sometimes above and sometimes below. The misses average to zero, but each one is a real miss.",
      "If you average the positions of many walkers, you get the start, and yet almost nobody is standing there. That's why we average the square of the distance, which can't cancel.",
    ],
    fix: "Don't ask for the average position. Ask for the average of its square. Squares are never negative, so they add up.",
    always: "Pluses and minuses cancel, but squares don't.",
  },
  {
    id: "always-full-kt", habit: "limits", name: "Gave every oscillator a full kT",
    thinking: "Every motion gets its share of heat, and for an oscillator that's kT, half for the motion and half for the spring. In the old physics, there was no exception to that.",
    why: [
      "If that were always true, every one of the endlessly many fast waves in an oven would hold kT too. Open the door, and you'd be hit by a flood of ultraviolet light and X-rays. Every baker knows that doesn't happen.",
      "An oscillator gets its full share only if kT is many lumps. If one lump is as large as kT, the average is only 0.58 kT, and if a lump is 10 kT, it's less than a two-thousandth.",
    ],
    fix: "First find out how many kT one lump ħ ω is. Then use Planck's formula.",
    always: "Compare the lump with kT first, then work out the average energy.",
  },
  {
    id: "known-source", habit: "everyday", name: "Knew only the usual source",
    thinking: "You know where this kind of light or motion usually comes from: X-rays from a machine at the doctor's, a glow from a lamp or a fire. So without that source, it seems it shouldn't be there.",
    why: [
      "A stone at room temperature glows too, but in infrared, which your eyes can't see. A heat camera can, and it will even show your face in a dark room.",
      "The temperature decides how things glow and in which colors. At a million degrees, matter shines in X-rays without any machine.",
    ],
    fix: "Find the temperature, and compare kT with one lump of the light in question.",
    always: "Everything glows. Ask how hot it is, and in what kind of light.",
  },
  {
    id: "weight-for-drag", habit: "names", name: "Used the weight instead of the drag",
    thinking: "A big grain is heavy, and heavy things are hard to move. So it seems that its weight decides how far it gets. In the first tiny moment after a kick, that's even true.",
    why: [
      "Drop two balls of the same size into honey, one steel and one glass, and push both sideways equally hard. In a moment both are creeping sideways at the same speed, though the steel one sinks faster. The honey sets that speed, and all it feels is their size.",
      "For a grain in water, the mass stops mattering after a tiny fraction of a second. What's left in x² = 2 k T t/μ is the drag μ, and for a ball that goes as the radius. The weight would go as its cube.",
    ],
    fix: "Ask how large the thing is and how thick the liquid is, and leave the mass out.",
    always: "For wandering, size and liquid count, and the mass doesn't.",
  },
  {
    id: "miscounted", habit: "part", name: "Lost or doubled a piece",
    thinking: "You had the right law, but a small piece of it went missing or got in twice: a 2 or a 4 in front, a −1 on the bottom, or one direction instead of three.",
    why: [
      "These pieces are easier to keep if you know what they mean. The 2 in 2 k T t/μ is there because x² grows at the rate 2 x v. Three directions turn it into a 6. The −1 in Planck's formula comes from adding up all the rungs.",
      "They also matter. For lumps as large as kT, 1/e is 0.37, but 1/(e − 1) is 0.58. Without the −1, you'd lose more than a third of the energy.",
    ],
    fix: "Write down the whole law before you put in numbers, and check off every piece of it.",
    always: "Write the whole law first, then check off each piece.",
  },
  {
    id: "units-mixed", habit: "units", name: "Lost a unit or a power of ten",
    thinking: "The numbers here are tiny: thousandths of a millimeter, millionths of a volt, 10⁻²¹ joules. Your digits were right, but a power of ten or a unit slipped away.",
    why: [
      "Under a root, a power of ten is halved, so √(10⁻⁸) is 10⁻⁴. If the power is odd, move the decimal point first: √(4 × 10⁻⁷) is √(40 × 10⁻⁸), about 6.3 × 10⁻⁴.",
      "And T counts from absolute zero, so 20 °C is 293 K. If you put in 20 instead, the grain would get only about a quarter as far as it really does.",
    ],
    fix: "Turn everything into meters, kilograms, seconds and kelvins first. Go to millionths only at the end.",
    always: "Plain units first, small units only at the end.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped at the square",
    thinking: "You did the long calculation and got a good number. But it's one step short: a square, a time or just one part, and not yet what the last sentence asks for.",
    why: [
      "Look at the unit. An average of x² comes in square meters, and no distance is measured in square meters. In the same way, V² comes in square volts.",
      "A square can also look completely wrong and still be right. 5 × 10⁻¹¹ m² sounds like nothing, but its root is 7 thousandths of a millimeter, which is just what you see in a microscope.",
    ],
    fix: "Say what your number is, with its unit. If it's a square, take the root. Then read the last sentence again.",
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
    id: "heat-shakes-all", name: "Heat shakes everything, but only small things visibly", concept: true,
    spot: "Something floats in a liquid or a gas, and you have to say whether it dances, why, for how long, or why you can't see it.",
    teach: [
      "Imagine a big ball in the middle of a crowd of children who all push at random. With ten children around it, you'll often get seven pushing from one side and three from the other, and the ball lurches. With ten million around a huge ball, the two sides differ by only a tiny fraction. So a large thing gets far more pushes, but they cancel far better.",
      "Then there's the mass. The hits hand out energy until everything has the same average, 3/2 kT. For a molecule, that means 500 m/s. A grain with ten billion times the mass moves 100,000 times slower, at a few millimeters a second. A marble gets a few millionths of a millimeter a second, and nobody has ever seen that.",
      "And it never stops. The water slows the grain down, and the same water kicks it. As long as everything is at one temperature, the two are equal on average.",
    ],
    see: {
      demo: { plot: "tossshare" },
      guess: "Let heads be a hit from the left and tails a hit from the right. With 100 hits, you typically miss an even split by 5. Will the miss be larger or smaller with 10,000 hits? And what about the miss as a fraction of all the hits?",
      saw: "The miss grows from 5 to 50, but as a fraction of the hits it shrinks from 5% to 0.5%. So a large ball does get a larger leftover push than a grain. But it has so much more mass to move that you can't see anything happen.",
    },
    plan: [
      "What hits it, and from which sides?",
      "How well do the hits cancel? Many hits cancel well, and a few cancel badly.",
      "How heavy is it? With the same 3/2 kT, a large mass moves slowly.",
      "Does anything change with time? At one temperature, the dance goes on forever.",
    ],
    say: {
      ask: "If molecules can push a grain around, why don't they push me around when I stand in still air?",
      points: ["Far more molecules hit me than hit a grain", "The hits from both sides cancel almost perfectly", "I'm very heavy, so the tiny push that's left over does nothing I'd notice", "I do tremble too, but far too little to see"],
      model: "They do hit me, and far more often than they hit a grain. But with that many hits, the two sides cancel almost perfectly, and the small push that's left over has to move my whole mass. In the end I have the same average energy from the hits as a grain of dust, 3/2 kT. For something as heavy as me, that means a speed much too small for anyone to notice.",
    },
    step: "A grain is a big molecule",
    before: { lesson: "gases", what: "why light and heavy atoms end up with the same average energy" },
    make: fromCases({
      1: [
        (r) => {
          const big = r.pick(["a table tennis ball", "a cork", "a toy boat", "a rubber duck"]), small = r.pick(["a speck of soot", "a speck of pollen dust", "a tiny drop of milk fat"]);
          return {
            question: `A bowl of still water has been standing for a long time, with ${big} and ${small} floating in it. Which of the two has more energy of motion on average, from the hits of the molecules?`,
            right: ["They both have the same", "The hits keep trading energy until each thing has 3/2 kT, whatever its size."],
            wrong: [["Only the small one has any, because the large one lies still", "It only looks still. In a heavy thing, the same energy means a speed much too small to see.", "only-small-things"], ["The large one, because it gets hit much more often", "It does get hit more often, but it also loses more to the water. The two balance at the same 3/2 kT.", "one-of-two"]],
            solution: ["Everything that floats freely trades energy with the molecules until it has the same average as they do, 3/2 kT.", "That's true for the small one and for the large one. But since ½ m v² is the same, the heavy one has a much smaller v."],
            sense: "The large one is some trillion times heavier, so it's about a million times slower.",
            because: "If one of them had more, it would pass some of it on through the water to the other, until they both had the same.",
          };
        },
        (r) => {
          const [grains, where] = r.pick([["drops of fat", "in watered-down milk"], ["grains of ink", "in water"], ["clay dust", "in a drop from a pond"], ["specks of paint", "in water"]] as const), who = r.pick(PEOPLE);
          return {
            question: `${who} seals ${grains} ${where} between two small glass plates, sees them dance under the microscope, and puts the plates away in a drawer. How do they move a year later, at the same temperature?`,
            right: ["Just as much as on the first day", "What the water takes from them by drag, it gives back in kicks. That never gets used up."],
            wrong: [["They've come to rest, because the water slowed them down", "It does slow them down. But it also kicks them, and the two balance.", "one-of-two"], ["More weakly, because every motion dies away in time", "A swing dies away because its motion goes into the jiggling of molecules. These grains are already part of that jiggling.", "runs-down"]],
            solution: ["The dance isn't left over from the first day. The hits of the molecules make it new at every moment.", "The temperature is the same, so the molecules are as fast as before, and so are the grains."],
            sense: "The dance needs no fuel, because no energy is lost. It only goes back and forth between the grains and the water.",
            because: "If the grains slowed down, the water would have to warm up by itself, even though everything started at the same temperature.",
          };
        },
        (r) => {
          const stuff = r.pick(["powdered glass", "dust from a very old rock", "fine metal powder", "soot from a candle"]);
          return {
            question: `Someone sees tiny grains from ${r.pick(["a living plant", "a flower", "a blade of grass"])} dance in water and thinks they must be alive. Which test would best show that life has nothing to do with it?`,
            right: [`Look at ${stuff} in the same water, with grains just as small`, "It dances in just the same way, and it was never alive."],
            wrong: [["Wait until the grains get tired and stop", "They never stop, and neither does anything else of this size. So waiting tells you nothing.", "runs-down"], ["Put a large seed of the same plant into the water and see whether it dances", "It would lie still, but so would a pebble of that size. What matters is the size, not the life in it.", "only-small-things"]],
            solution: ["If life were the cause, dead things would have to keep still.", `So take something that was never alive, with grains just as small. ${stuff[0].toUpperCase()}${stuff.slice(1)} will do.`],
            sense: "That's just what Robert Brown did in 1827, even with a chip of the Sphinx.",
            because: "A good test changes only one thing. This one goes from living to never alive, and keeps the size and the water the same.",
          };
        },
        (r) => {
          const [grain, room] = r.pick([["Smoke from a match in a small closed glass box", "is"], ["Fine dust in a closed box with a glass window", "is"], ["A mist of oil droplets in a closed chamber", "is"], ["Grains of soot in a sealed glass tube", "are"]] as const);
          return {
            question: `${grain} ${room} trembling under a microscope, in tiny zigzags, with each speck going its own way. What moves the specks?`,
            right: ["Air molecules that hit a little harder now on one side, now on the other", "Each hit is tiny, but the speck is so small that the hits never quite cancel."],
            wrong: [["Small drafts, because there must be a leak somewhere", "A draft carries neighboring specks the same way. Here two neighbors go different ways.", "looked-for-fault"], ["Nothing, since the air is still. It must be the observer's eye that trembles", "Still air only means that the air isn't going anywhere as a whole. Its molecules are flying around at about 500 m/s.", "calm-means-nothing"]],
            solution: ["Two specks side by side move quite differently, so it can't be a flow of air that carries them both.", "Whatever it is has to act on each speck separately, and at random. That's what the hits of single molecules do."],
            sense: "Each speck is hit so often that you never see a single hit, only what's left over from a huge number of them.",
            because: "Warm the whole container evenly, and the trembling gets livelier, just as the molecules do. A draft wouldn't follow the temperature like that.",
          };
        },
      ],
      2: [
        (r) => {
          const n = r.pick([100, 10000, 1000000]), s = Math.sqrt(n);
          return {
            question: `In a short moment, about ${n.toLocaleString("en-US")} molecules hit a grain, each as likely to come from the left as from the right. How large is the difference between left and right, typically?`,
            right: [`About ${num(s)} hits`, `For random hits it grows as the root of their number: √${n.toLocaleString("en-US")} = ${num(s)}.`],
            wrong: [["Zero, because left and right are equally likely", "Averaged over many moments, it's zero. In any single moment, it hardly ever is.", "chance-cancels"], [`About ${n.toLocaleString("en-US")} hits`, "For that, every single hit would have to come from the same side. With so many hits, chance never gets that one-sided.", "steps-in-a-row"]],
            solution: ["Count each hit from the left as plus one and each hit from the right as minus one. That's a random walk.", `After ${n.toLocaleString("en-US")} steps it's typically √${n.toLocaleString("en-US")} = ${num(s)} away from zero.`, `So the leftover push is worth about ${num(s)} hits, sometimes to one side and sometimes to the other.`],
            sense: `That's ${num(100 / s)} percent of all the hits. The more hits there are, the smaller this fraction gets.`,
            because: "It's the same with coins: the number of heads minus the number of tails is typically the root of the number of flips.",
          };
        },
        (r) => {
          const [f, sp] = r.pick([[100, 10], [10000, 100], [1000000, 1000]] as const), who = r.pick(PEOPLE);
          return {
            question: `${who} compares two grains in the same water. One has ${f.toLocaleString("en-US")} times the mass of the other. How do their average energies and their speeds compare?`,
            right: [`Equal energies, and the heavy one is ${num(sp)} times slower`, `½ m v² is the same for both, so v² is ${f.toLocaleString("en-US")} times smaller and v is ${num(sp)} times smaller.`],
            wrong: [[`Equal energies, and the heavy one is ${f.toLocaleString("en-US")} times slower`, "The energy goes as the square of the speed, so you have to take the root of the mass ratio.", "lost-root"], ["The heavy one has no energy of motion, since heat only moves small things", "It has the same 3/2 kT. In a heavy thing that means less speed, but not zero.", "only-small-things"]],
            solution: ["Both trade energy with the same molecules, so both have 3/2 kT on average.", `½ m v² is equal and m is ${f.toLocaleString("en-US")} times larger, so v² is ${f.toLocaleString("en-US")} times smaller.`, `The speed is √${f.toLocaleString("en-US")} = ${num(sp)} times smaller.`],
            sense: "Keep going up to a football, and the speed gets far too small for any microscope.",
            because: "It's the same in a mixture of gases, where the heavy molecules are the slow ones.",
          };
        },
        (r) => {
          const t = r.pick([60, 70, 80, 90]), start = r.pick([10, 15, 20]);
          return {
            question: `You warm water with fine dust in it from ${start} to ${t} °C, and the grains dance much more. There are two reasons for that. What are they?`,
            right: ["The molecules kick harder, and warm water is thinner, so there's less drag", "Both help the grain get farther, and the second one does even more than the first."],
            wrong: [["The molecules kick harder, and that's all. The water itself stays the same", "Warm water is a good deal thinner than cold water. You can see it even more clearly with oil in a pan.", "one-of-two"], ["The heat makes currents, and they carry the grains back and forth", "A current carries neighbors the same way. In the dance each grain goes its own way, and it's there without any current.", "looked-for-fault"]],
            solution: ["How far a grain gets goes up with kT and down with the drag of the water.", `kT grows by only ${num(((t - start) / (start + 273)) * 100, 2)} percent, because the temperature counts from absolute zero.`, "But the drag falls to less than half, because warm water flows more easily.", "Both work in the same direction, so the grains get farther."],
            sense: "You can see this with honey: when it's warm it runs, and when it's cold it hardly does.",
            because: "If only kT counted, you'd hardly see a difference between a cold day and a hot one, but you do.",
          };
        },
        (r) => {
          const [thing, why2] = r.pick([["A sunken log", "log"], ["A large stone", "stone"], ["An anchored buoy", "buoy"], ["A steel ball hanging on a thread", "ball"]] as const);
          return {
            question: `${thing} in a quiet lake is hit by far more molecules in a second than a speck of dust is. So why does nobody see the ${why2} dance?`,
            right: ["The hits cancel almost perfectly, and it's very heavy", "With so many hits, the two sides are nearly even. And the small push that's left over has a large mass to move."],
            wrong: [["Molecules are too small to move something that large", "Together they hold up whole ships. They could move it, if they didn't cancel so well.", "only-small-things"], ["The molecules flow around a large thing and never hit it", "They hit every bit of its surface, all the time and from all sides. That's what the pressure of the water is.", "calm-means-nothing"]],
            solution: ["There are so many hits that the difference between the two sides is only a tiny fraction of them.", "The small push that's left over would be enough for a speck. Here it has to move something many trillions of times heavier.", `So the ${why2} does tremble, but far too little for anyone to see.`],
            sense: "The average energy of this trembling is the same as for the speck, 3/2 kT.",
            because: `Put a fine powder with the same total weight as the ${why2} into the same lake, and every grain of it dances.`,
          };
        },
      ],
      3: [
        (r) => {
          const who = r.pick(PEOPLE), gap = r.pick([10, 20, 30]), real = r.pick(["2 mm", "5 mm", "3 mm"]);
          return {
            question: `In theory, a certain grain in water should have a speed of about ${real} per second. ${who} marks its position every ${gap} seconds, divides the distance by the time, and gets a speed thousands of times smaller. What went wrong?`,
            right: ["Only the leftover of a long zigzag was measured", "Between two marks, the grain turned countless times. The straight line from one to the next isn't the path it took."],
            wrong: [["The theory is wrong for things as large as grains", "It works for them too. If you measure fast enough, the speed is just what the theory says.", "only-small-things"], ["The grain had already slowed down when the measuring began", "It doesn't slow down in the long run. At any moment it has the same average speed as before.", "runs-down"]],
            solution: ["The water stops the grain in less than a millionth of a second, and a new kick sends it off in another direction.", `In ${gap} seconds this happens many millions of times.`, "Most of that back and forth cancels, and the line between two marks is only what's left over.", "So dividing it by the time doesn't give you the speed."],
            sense: "When you go to work and back home, you've traveled some distance, but the leftover is zero.",
            because: `Mark the position ten times as often, and the "speed" you get this way comes out about three times larger. A real speed wouldn't depend on how often you look.`,
          };
        },
        (r) => {
          const f = r.pick([4, 9, 16, 25, 100]), s = Math.sqrt(f), T = r.pick([10, 20, 30, 40]);
          return {
            question: `A student marks the position of a dancing grain every ${T} seconds, joins the marks with straight lines and adds up their lengths. Then the same dance is marked ${f} times as often. How does the total length of the lines change?`,
            right: [`It gets about ${s} times longer`, `There are ${f} times as many lines, and each one is only √${f} = ${s} times shorter.`],
            wrong: [["It stays the same, because it's the same dance", "It's the same dance, but now the lines cut off fewer corners. The closer you look, the more corners the true path has.", "one-of-two"], [`It gets ${f} times longer`, `There are ${f} times as many lines, but each of them covers less time, so it's shorter.`, "one-of-two"]],
            solution: [`In ${f} times less time, the grain gets √${f} = ${s} times less far, because the distance goes as the root of the time.`, `So every line is ${s} times shorter.`, `But there are ${f} times as many of them, so the total length is ${f} / ${s} = ${s} times as long.`],
            sense: "This only ends when you mark it so often that you catch the grain flying straight between kicks, in less than a millionth of a second.",
            because: "A rugged coastline does the same thing: the shorter your measuring stick, the longer the coast.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), load = r.pick(["lift a tiny weight on a thread", "drive a tiny dynamo", "drive a tiny pump"]);
          return {
            question: `${who} wants to put the dance of a grain to work, with a little wheel and a catch that lets it turn only one way. The kicks should then turn the wheel and ${load}, without fuel, in water at one temperature. What happens?`,
            right: ["Nothing on average, because the catch trembles too", "Whenever it jumps, the wheel can slip back. If light kicks can lift the catch, it also gets lifted by accident, just often enough to cancel the gain."],
            wrong: [["It works, but only very slowly", "On average it doesn't work at all. From time to time the catch jumps up by itself, and then the wheel turns back.", "one-of-two"], ["It works until the grain has used up its motion", "The grain doesn't run down. The trouble is the catch, which dances like everything else.", "runs-down"]],
            solution: ["To turn the wheel forward, a kick has to lift the catch.", "But if kicks of size kT can do that, then the catch also has enough energy to jump by itself now and then.", "While it's up, the wheel can turn back.", "At one temperature the two happen equally often, so nothing is gained."],
            sense: "If you kept the catch colder than the wheel, it would work. But then heat flows from warm to cold, and that's an ordinary engine.",
            because: "A machine that turned heat into work at one temperature could run on the warmth of the sea forever. Every attempt to build one has failed.",
          };
        },
        (r) => {
          const p = r.pick(["a tenth", "a hundredth"]), grain = r.pick(["A drop of oil", "A glass bead", "A speck of soot"]);
          return {
            question: `${grain} floats in air, and you watch it so fast that you can see its true speed between two kicks. Then most of the air is pumped out, until only ${p} is left, at the same temperature. What happens to its average speed?`,
            right: ["It stays the same, though there are fewer kicks", "The average energy is 3/2 kT at any pressure. With fewer hits, the grain just flies farther before it gets turned."],
            wrong: [["It gets smaller, because there are fewer kicks", "There are fewer kicks, but there's also less drag. The two go down together.", "one-of-two"], ["It gets larger, because there's less air to slow it down", "There's less air to slow it down, but there's also less air to kick it.", "one-of-two"]],
            solution: ["The grain trades energy with the air molecules, and in the long run that gives it 3/2 kT.", "With fewer molecules the trading is slower, but it settles at the same balance.", "So the speed is the same, and only the straight pieces of the zigzag get longer."],
            sense: "A spoon in hot tea ends up as hot as the tea, whether you stir fast or slowly. It just takes longer.",
            because: "There's no pressure in the law ½ m v² = 3/2 k T. If the speed did depend on the pressure, the grain could be warmer than the air around it.",
          };
        },
      ],
    }),
  },
  {
    id: "typical-trembling", name: "How far something trembles",
    spot: "Something is held in place by a spring, a fiber or a voltage, and heat makes it tremble. You have to say by how much, or what would change it.",
    teach: [
      "Think of a marble in a bowl, on a table that someone keeps shaking. How far up the side does it roll? In a steep bowl hardly at all, and in a flat one quite far. The details of the shaking don't matter, only how strong it is.",
      "Anything on a spring is in a bowl like that. Its energy is ½ × stiffness × distance², and heat makes that ½ kT on average. The halves cancel, so distance² = kT/stiffness, and the root of that is the typical distance. A twisted fiber follows the same law with angles, and a capacitor follows it with volts, where C plays the part of the stiffness.",
      "Notice what isn't in the law: the air, the friction and the mass. They decide what the trembling looks like, ragged or smooth, quick or slow. But how wide it is depends only on the temperature and the stiffness.",
    ],
    plan: [
      "What is being stretched, twisted or charged, and what plays the part of the stiffness?",
      "Write ½ × stiffness × (size)² = ½ k T. The halves cancel.",
      "Divide kT by the stiffness, and take the root at the end.",
      "To compare two cases, remember the root: four times the stiffness, or a quarter of the temperature, halves the trembling.",
      "What about air or drag? They aren't in it.",
    ],
    say: {
      ask: "An instrument trembles because air molecules hit it. So why doesn't it help to pump the air out?",
      points: ["Without air there are fewer kicks", "But air also slows the motion down", "Both go down together", "The size depends only on temperature and stiffness", "Even without air, the atoms of the fiber jiggle"],
      model: "The air does two things: it kicks the instrument, and it slows it down. If I take the air away, both get weaker together. There are fewer kicks, but each swing lasts longer. So the average size stays the same, because it depends only on the temperature and the stiffness. Even with no air at all, the jiggling atoms of the fiber would keep it going. Only cooling or a stiffer fiber helps.",
    },
    step: "The mirror that will not rest",
    before: { lesson: "statistical-mechanics", what: "why every way of holding energy gets ½ kT" },
    make: (r, level): Made | null => {
      const kinds = [
        { thing: "A tiny mirror hangs on a fiber with a stiffness of", unit: "N·m per radian", ask: "How large is its typical trembling angle", out: "millionths of a radian", powers: [-15, -14, -13, -12], up: 1e6, stiff: "fiber", sizes: [1, 2, 4, 5, 8], what: "κ θ²" },
        { thing: "The fine needle of a microscope that can feel atoms sits on a spring with a stiffness of", unit: "N/m", ask: "How far does its tip typically tremble", out: "millionths of a millimeter", powers: [-2, -1, 0], up: 1e9, stiff: "spring", sizes: [1, 2, 4, 5, 8], what: "K x²" },
        { thing: "A glass bead in water is held by a beam of light, as if on a spring with a stiffness of", unit: "N/m", ask: "How far does it typically tremble along one direction", out: "millionths of a millimeter", powers: [-6, -5, -4], up: 1e9, stiff: "trap", sizes: [1, 2, 4, 5, 8], what: "K x²" },
        { thing: "A capacitor in a closed loop has", unit: "farads", ask: "How large is the typical trembling of its voltage", out: "millionths of a volt", powers: [-13, -12, -11, -10], up: 1e6, stiff: "capacitor", sizes: [1, 2, 4, 5, 8], what: "C V²" },
      ] as const;
      const K = r.pick(kinds), a = r.pick(K.sizes), p = r.pick(K.powers), S = a * 10 ** p, T = r.pick([280, 290, 293, 300, 310, 320]), kT = k * T, size = Math.sqrt(kT / S) * K.up, exact = num(size, 4), plain = p >= -2, stiff = plain ? num(S) : `${a === 1 ? "" : `${a} × `}10${raised(p)}`, cap = K.stiff === "capacitor";
      if (level === 1) {
        if (r.chance(0.4)) {
          const f = r.pick([4, 9, 16, 25, 100]), by = r.int(0, 2), old = r.pick([0.2, 0.3, 0.4, 0.6, 1, 1.2, 1.5, 2, 3, 5]), value = by === 1 ? old * Math.sqrt(f) : old / Math.sqrt(f);
          const [change, letter] = ([[`the fiber is replaced by one that's ${f} times stiffer`, "κ is"], [`the fiber is replaced by one that's ${f} times softer`, "κ is"], [`everything is cooled to 1/${f} of the absolute temperature`, "T is"]] as const)[by];
          return {
            question: `Heat makes a hanging mirror tremble by typically ${amount(old, "thousandths of a radian")}. Now ${change}. How large is the trembling then?`,
            right: { value, why: `θ² = k T/κ, and ${letter} ${by === 0 ? `${f} times larger` : `${f} times smaller`}. So θ² changes by a factor of ${f}, and θ by √${f} = ${Math.sqrt(f)}.` },
            wrong: [
              { value: by === 1 ? old * f : old / f, why: "That would be right for θ². The angle itself changes only by the root of that.", mistake: "lost-root", work: [`${num(old)} ${by === 1 ? "×" : "/"} ${f} = ${num(by === 1 ? old * f : old / f)}`] },
              { value: by === 1 ? old / Math.sqrt(f) : old * Math.sqrt(f), why: by === 0 ? "A stiffer fiber holds the mirror more tightly, so it has to tremble less." : by === 1 ? "A softer fiber holds the mirror more loosely, so it has to tremble more." : "Less heat has to mean less trembling.", mistake: "upside-down", work: [`${num(old)} ${by === 1 ? "/" : "×"} ${Math.sqrt(f)} = ${num(by === 1 ? old / Math.sqrt(f) : old * Math.sqrt(f))}`] },
              { value: old, why: by === 2 ? "It's true that the fiber holds as tightly as before. But now the kicks are weaker." : `It's true that the kicks are as strong as before. But now the fiber holds the mirror ${by === 0 ? "more" : "less"} tightly.`, mistake: "one-of-two", work: ["Same as before"] },
            ],
            typed: { unit: "thousandths of a radian", hint: "½ κ θ² = ½ k T. What happens to θ², and then to θ?" },
            solution: ["On average ½ κ θ² = ½ k T, so θ² = k T/κ.", `Here ${letter} ${by === 0 ? `${f} times as large, so θ² is ${f} times smaller` : by === 1 ? `${f} times smaller, so θ² is ${f} times larger` : `${f} times smaller, so θ² is ${f} times smaller`}.`, `θ changes by the root of that, ${Math.sqrt(f)}: ${num(old)} ${by === 1 ? "×" : "/"} ${Math.sqrt(f)} = ${num(value)} thousandths of a radian.`],
            sense: by === 1 ? "A softer fiber also turns farther for the current you want to measure. But since it trembles more too, you gain less than you'd think." : "The root makes it hard to improve things: for ten times less trembling, you need to change the stiffness or the temperature a hundred times.",
            proof: () => (old * trembling(by === 0 ? f : by === 1 ? 1 / f : 1, by === 2 ? 1 / f : 1)) / trembling(1, 1),
          };
        }
        if (size < 0.02 || size > 9000) return null;
        return {
          question: `${K.thing} ${stiff} ${K.unit}. kT is ${n3(kT)} J. ${K.ask}? Answer in ${K.out}.`,
          right: { value: size, why: `½ ${K.what} = ½ k T, so the square is ${n3(kT)} / ${stiff.includes("×") ? `(${stiff})` : stiff}, and its root is ${num(size)} ${K.out}.` },
          wrong: [
            { value: size * Math.sqrt(3), why: `You used 3 kT, which is for motion in all three directions. ${cap ? "A capacitor holds its energy in only one way, and that way" : `There's only one way to ${K.stiff === "fiber" ? "twist" : "stretch"} here, and it`} gets a single ½ kT.`, mistake: "miscounted", work: [`√3 × ${exact} = ${num(size * Math.sqrt(3))}`] },
            { value: size / Math.sqrt(2), why: "The ½ is on both sides, in the stored energy and in ½ kT, so it cancels.", mistake: "miscounted", work: [`${exact} / √2 = ${num(size / Math.sqrt(2))}`] },
            { value: size * 1000, why: "A power of ten slipped. Under a root, powers of ten are halved.", mistake: "units-mixed", work: [`1,000 times too large: ${num(size * 1000)}`] },
          ],
          typed: { unit: K.out, hint: `The stored energy is ½ ${K.what}, and heat makes that ½ kT on average.` },
          solution: [`Heat gives the stored energy ½ ${K.what} an average of ½ k T, and the halves cancel.`, `The square is kT / ${cap ? "C" : "stiffness"} = ${n3(kT)} / ${stiff.includes("×") ? `(${stiff})` : stiff} = ${n3(kT / S)}.`, `Its root is ${n3(Math.sqrt(kT / S))}, which is ${num(size)} ${K.out}.`],
          sense: K.stiff === "fiber" ? "A beam of light bouncing off the mirror turns by twice this angle, and on a wall far away you can see that." : cap ? "If you connect an amplifier to this capacitor, you hear the trembling as a hiss." : "For comparison, an atom is about 0.2 millionths of a millimeter wide.",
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
            question: `${K.thing} ${stiff} ${K.unit}. At ${num(T2)} K it trembles by typically ${num(seen)} ${K.out}. You want to bring that down to ${num(100 * t2)} percent by cooling alone. What temperature do you need?`,
            right: { value: T3, why: `The square is proportional to T, and ${t2}² = ${num(t2 * t2)}. So T = ${num(T2)} × ${num(t2 * t2)} = ${num(T3)} K.` },
            wrong: [
              { value: T2 * t2, why: "You let the trembling itself go as the temperature. It's the square of it that does.", mistake: "lost-root", work: [`${num(T2)} × ${t2} = ${num(T2 * t2)} K`] },
              { value: T2 * Math.sqrt(t2), why: "You took the root of the ratio. But the temperature goes as the square of the size, so the ratio has to be squared.", mistake: "lost-root", work: [`${num(T2)} × √${t2} = ${num(T2 * Math.sqrt(t2))} K`] },
              { value: T3 - 273, why: "That's roughly the temperature in °C. The question asks for kelvins.", mistake: "units-mixed", work: [`${num(T3)} − 273 = ${num(T3 - 273)}`] },
            ],
            typed: { unit: "K", hint: "The square of the trembling is proportional to T. By what factor does that square have to shrink?" },
            solution: [`The trembling has to shrink to ${t2} of what it is now.`, `So its square has to shrink to ${t2} × ${t2} = ${num(t2 * t2)}.`, "The square is kT/stiffness, so the temperature has to shrink by the same factor.", `T = ${num(T2)} × ${num(t2 * t2)} = ${num(T3)} K.`],
            sense: "Pumping out the air wouldn't help at all. Only temperature and stiffness count.",
            proof: () => solve((q) => trembling(S, k * q) * K.up - seen * t2, 1, 400),
          };
        }
        return {
          question: `${K.thing.replace(" with a stiffness of", " of unknown stiffness")}. At ${T} K heat makes it tremble by typically ${num(seen)} ${K.out}. How stiff is the ${K.stiff}? Answer in ${plain ? "" : `10${raised(p)} `}${K.unit}. (k = 1.38 × 10⁻²³ J/K)`,
          right: { value, why: `The stiffness is kT divided by the square of the trembling: ${n3(kT)} / (${n3(inPlain)})² = ${n3(value * one)} ${K.unit}.` },
          wrong: [
            { value: value * 3, why: "You used 3 kT. There's only one way to move here, so it's ½ kT that equals ½ × stiffness × size².", mistake: "miscounted", work: [`3 × ${n3(kT)} / (${n3(inPlain)})² = ${n3(value * 3 * one)}`] },
            { value: value / 2, why: "The ½ is on both sides, so it cancels.", mistake: "miscounted", work: [`${n3(kT)} / (2 × (${n3(inPlain)})²) = ${n3((value / 2) * one)}`] },
            { value: (value * (T - 273)) / T, why: `You used ${T - 273}, the temperature in °C. In kT, the temperature counts from absolute zero.`, mistake: "units-mixed", work: [`1.38 × 10⁻²³ × ${T - 273} / (${n3(inPlain)})² = ${n3(((value * (T - 273)) / T) * one)}`] },
          ].filter((w) => w.value > 0),
          typed: { unit: plain ? K.unit : `× 10${raised(p)} ${K.unit}`, hint: "½ × stiffness × (size)² = ½ k T. Solve for the stiffness, with everything in plain units." },
          solution: [`In plain units the trembling is ${n3(inPlain)} ${K.stiff === "fiber" ? "radians" : "m"}, and its square is ${n3(inPlain ** 2)}.`, `kT = 1.38 × 10⁻²³ × ${T} = ${n3(kT)} J.`, "½ × stiffness × (size)² = ½ k T, so the stiffness is kT divided by the square.", `${n3(kT)} / ${under(inPlain ** 2)} = ${n3(value * one)} ${K.unit}.`],
          sense: "Springs this soft really are measured like that, without touching them, just by watching them tremble.",
          proof: () => solve((q) => trembling(q, kT) - inPlain, S / 20, S * 20) / one,
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const kap = r.pick([1, 2, 4, 5, 8]) * 10 ** r.pick([-14, -13]), L = r.pick([2, 3, 4, 5, 6, 8, 10]), th = Math.sqrt(kT / kap), value = 2 * th * L * 1000;
        return {
          question: `A tiny mirror hangs on a fiber with a stiffness of ${num(kap)} N·m per radian, at ${T} K. A beam of light goes from the mirror to a wall ${L} m away. How many millimeters does the spot on the wall typically wander? (k = 1.38 × 10⁻²³ J/K)`,
          right: { value, why: `The mirror trembles by √(k T/κ) = ${n3(th)} radians. The beam turns by twice that, which makes ${num(value)} mm over ${L} m.` },
          wrong: [
            { value: value / 2, why: "You let the beam turn just as far as the mirror. When a mirror turns by θ, the reflected beam turns by 2 θ.", mistake: "miscounted", work: [`${n3(th)} × ${L} m = ${num(value / 2)} mm`] },
            { value: th * 1e3, why: "That's the angle of the mirror, in thousandths of a radian. The question asks about the spot on the wall.", mistake: "stopped-early", work: [`√(k T/κ) = ${n3(th)}`] },
            { value: value * Math.sqrt(3), why: "You used 3 kT. The mirror can only twist one way, and that way gets ½ kT.", mistake: "miscounted", work: [`√(3 k T/κ) = ${n3(th * Math.sqrt(3))}`, `2 × ${n3(th * Math.sqrt(3))} × ${L} m = ${num(value * Math.sqrt(3))} mm`] },
          ],
          typed: { unit: "mm", hint: "Start with the angle of the mirror. When a mirror turns, by how much does the reflected beam turn?" },
          solution: [`kT = 1.38 × 10⁻²³ × ${T} = ${n3(kT)} J.`, `θ² = k T/κ = ${n3(kT)} / ${under(kap)} = ${n3(th * th)}, so θ = ${n3(th)} radians.`, `The reflected beam turns by twice this angle, ${n3(2 * th)} radians.`, `Over ${L} m, that moves the spot by ${n3(2 * th)} × ${L} = ${n3(value / 1000)} m, or ${num(value)} mm.`],
          sense: "So the hits of single molecules, all added up, are something you can see on a wall with your bare eyes.",
          proof: () => Math.tan(2 * trembling(kap, kT)) * L * 1000,
        };
      }
      if (kind === 1) {
        const one = r.pick([0.2, 0.3, 0.4, 0.5, 0.8, 1, 2]), f = r.pick([4, 5, 10, 20, 25, 50]), [what, out] = r.pick([["mirror", "thousandths of a radian"], ["needle", "millimeters on its scale"], ["voltmeter", "millionths of a volt"]] as const), who = r.pick(PEOPLE);
        return {
          question: `Heat makes a ${what} tremble by typically ${amount(one, out)}. ${who} wants to know the true middle of that trembling to within ${num(one / f)} ${out}, and averages many looks, far enough apart in time to be independent. About how many looks does that take?`,
          right: { value: f * f, why: `The error of an average of N looks is ${one}/√N. It has to be ${f} times smaller, so N = ${f}² = ${f * f}.` },
          wrong: [
            { value: f, why: "You let the error shrink in step with the number of looks. But the errors only partly cancel, so it shrinks as the root.", mistake: "lost-root", work: [`${one} / ${num(one / f)} = ${f}`] },
            { value: 1, why: "A single look can be off by as much as the thing trembles. It hardly ever catches the exact middle.", mistake: "chance-cancels", work: ["The trembling averages to zero, so one look is enough"] },
            { value: 2 * f * f, why: "There's no 2 in it. The error of the average is just the error of one look divided by √N.", mistake: "miscounted", work: [`2 × ${f}² = ${2 * f * f}`] },
          ],
          typed: { unit: "looks", hint: "The sum of N random errors grows as √N, and the average is that sum divided by N." },
          solution: ["Each look is off at random, as often to one side as to the other.", `The sum of N such errors is typically √N × ${one}, like a random walk.`, `The average is this sum divided by N, so its error is ${one} / √N.`, `That has to be ${num(one / f)}. So √N = ${f}, and N = ${f * f}.`],
          sense: "Patience does help against the trembling, but it costs you: to do ten times better, you need a hundred times as many looks.",
          proof: () => { let n = 0, left = one * one; do { n++; left = (one * one * n) / (n * n); } while (Math.sqrt(left) > (one / f) * (1 + 1e-9)); return n; },
        };
      }
      const f = r.pick([4, 9, 16, 25, 36]), signal = r.pick([2, 3, 4, 5, 6, 8]), soft = r.chance(0.5), s = Math.sqrt(f), now = signal * s;
      const whose = r.pick(["A weak current", "A tiny magnet nearby", "The pull of a small lead ball", "The push of a beam of light"]);
      return {
        question: `${whose} turns a hanging mirror ${signal} times as far as heat makes it tremble. ${soft ? `Now the fiber is replaced by one that's ${f} times softer.` : `Now everything is cooled to 1/${f} of the absolute temperature, and the fiber keeps its stiffness.`} How many times as large as the trembling is the turn now?`,
        right: { value: now, why: soft ? `The turn grows ${f} times and the trembling √${f} = ${s} times. So the turn stands out ${s} times better: ${signal} × ${s} = ${now}.` : `The turn stays the same, and the trembling shrinks √${f} = ${s} times. So the turn stands out ${s} times better: ${signal} × ${s} = ${now}.` },
        wrong: [
          { value: signal * f, why: soft ? "The turn does grow that much. But the softer fiber also trembles more." : "It's the square of the trembling that goes as the temperature. The trembling itself shrinks only as the root.", mistake: soft ? "one-of-two" : "lost-root", work: [`${signal} × ${f} = ${signal * f}`] },
          { value: signal, why: soft ? "Both grow, but not equally. The turn grows in step with the softness, and the trembling only as its root." : "The trembling gets weaker in the cold, while the turn stays the same.", mistake: "one-of-two", work: [`${signal}, as before`] },
          { value: signal / s, why: soft ? "That would mean a softer fiber makes things worse. Try the numbers: the turn gains more than the trembling does." : "Cooling makes the trembling smaller, so the turn stands out better, not worse.", mistake: "upside-down", work: [`${signal} / ${s} = ${num(signal / s)}`] },
        ],
        typed: { unit: "times", hint: soft ? "The turn is force divided by stiffness. And how does the trembling depend on the stiffness?" : "How does the trembling depend on the temperature? And does the turn?" },
        solution: soft
          ? [`The turn is the turning force divided by the stiffness, so it gets ${f} times as large.`, `The trembling is √(k T/κ), so it gets √${f} = ${s} times as large.`, `Their ratio grows by ${f} / ${s} = ${s}.`, `${signal} × ${s} = ${now}.`]
          : ["The turn is the turning force divided by the stiffness, and neither of those has changed.", `The trembling is √(k T/κ), so it gets √${f} = ${s} times smaller.`, `So the ratio grows by ${s}.`, `${signal} × ${s} = ${now}.`],
        sense: soft ? "So a softer fiber does help. The price is that everything gets slower, and each look takes longer." : "That's why the finest instruments work close to absolute zero.",
        proof: () => { const [a1, a2] = [trembling(1, 1), trembling(soft ? 1 / f : 1, soft ? 1 : 1 / f)], twist = signal * a1; return (twist / (soft ? 1 / f : 1)) / a2; },
      };
    },
  },
  {
    id: "hiss", name: "The hiss of a resistor",
    spot: "A wire, a resistor, a radio or an amplifier makes noise all by itself. The formula is V² = 4 k T R Δf.",
    teach: [
      "Imagine a hall full of people who all shuffle around at random. Every now and then, a few more of them happen to be on the left than on the right. The electrons in a wire do that all the time, and each little crowding is a small voltage, now one way and now the other. An amplifier turns it into a hiss.",
      "Why does the resistance matter? A resistor drains a current by turning it into the jiggling of its atoms. If draining were all it did, any circuit would soon go dead quiet, colder than its surroundings. So it has to give back as much as it takes, in random kicks. The more strongly it drains, the more strongly it has to kick.",
      "How much hiss you get depends on the temperature, the resistance and the width of the band you listen to: V² = 4 k T R Δf. Watch out for the square. The power of the hiss goes as T, and the voltage only as the root of T.",
      "When two hisses have nothing to do with each other, their squares add, like the two short sides of a right triangle.",
    ],
    see: {
      demo: { plot: "tuner" },
      guess: "Tune this circuit to 1,000 kHz with Q = 50, and read off how much it still picks up of a station at 900 kHz. Then set Q = 25, which means twice the resistance. Will it pick up a narrower or a wider piece of the hiss?",
      saw: "A wider one: 19% of the station at 900 kHz gets through instead of 9%. With twice the resistance the peak is twice as wide, but the same hiss would drive only half the current, which is a quarter of the square. Together that makes half. Yet the coil still has to get its ½ kT. So with twice the resistance, the square of the hiss has to be twice as large, and that's why there's an R in 4 k T R.",
    },
    plan: [
      "Which of T, R and Δf changes, and by what factor?",
      "V² changes by the same factor. If several of them change, multiply the factors.",
      "Take the root to get V.",
      "With several sources, add the squares and take the root at the end.",
    ],
    say: {
      ask: "Why do radio astronomers cool the first amplifier of their telescope with liquid helium?",
      points: ["Its electrons jiggle with heat, and that makes a hiss", "The signals from space are weaker than this hiss", "The square of the hiss goes as the temperature", "So cooling to a few kelvins makes it much smaller"],
      model: "The electrons in the amplifier jiggle because its parts are warm. That makes a hiss nobody can switch off, and a signal from a distant galaxy can be weaker than that. The square of the hiss voltage goes as the absolute temperature. So if you cool the amplifier from 300 K to 3 K, the hiss gets a hundred times smaller in power and ten times smaller in voltage. Then you can hear the galaxy.",
    },
    step: "The hiss in a wire",
    before: { lesson: "resonance", what: "how a circuit of coil and capacitor responds near its natural frequency" },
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
        const change = [up ? `it's taken out of a very cold box, and its absolute temperature becomes ${f} times as high` : `it's cooled to 1/${f} of its absolute temperature`, `it's replaced by one with ${up ? `${f} times the resistance` : `1/${f} of the resistance`}`, `a filter ${up ? `is opened up to let through a band ${f} times as wide` : `lets only 1/${f} of the band through`}`][by];
        if (value === 1) return null;
        return {
          question: `${what} makes a noise of ${V} millionths of a volt. Then ${change}. Nothing else changes. How large is the noise now?`,
          right: { value, why: `V² is proportional to ${["T", "R", "Δf"][by]}, so it gets ${f} times ${up ? "larger" : "smaller"}, and V gets √${f} = ${s} times ${up ? "larger" : "smaller"}.` },
          wrong: [
            { value: up ? V * f : V / f, why: "That's right for V². The voltage itself changes only by the root of that.", mistake: "lost-root", work: [`${V} ${up ? "×" : "/"} ${f} = ${num(up ? V * f : V / f)}`] },
            { value: V, why: "The noise isn't a fixed fault of the thing. It depends on temperature, resistance and band.", mistake: "looked-for-fault", work: [`${V}, as before`] },
            { value: up ? V / s : V * s, why: `More ${["T", "R", "Δf"][by]} has to mean more noise.`, mistake: "upside-down", work: [`${V} ${up ? "/" : "×"} ${s} = ${num(up ? V / s : V * s)}`] },
          ],
          typed: { unit: "millionths of a volt", hint: "V² = 4 k T R Δf. What happens to V², and then to V?" },
          solution: ["The law is about the square: V² = 4 k T R Δf.", `${["T", "R", "Δf"][by]} gets ${f} times ${up ? "larger" : "smaller"}, and so does V².`, `V changes by √${f} = ${s}: ${V} ${up ? "×" : "/"} ${s} = ${num(value)} millionths of a volt.`],
          sense: "Because of the root, you have to change a lot to gain a little.",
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
            question: `${what} hisses at ${T1} K. You want to bring its noise voltage down to ${num(100 * f)} percent of what it is, just by cooling. What temperature do you need?`,
            right: { value, why: `V² is proportional to T, and ${f}² = ${num(f * f)}. So T = ${T1} × ${num(f * f)} = ${num(value)} K.` },
            wrong: [
              { value: T1 * f, why: "You let the voltage go as T. It's the square of the voltage that does.", mistake: "lost-root", work: [`${T1} × ${f} = ${num(T1 * f)} K`] },
              { value: T1 * Math.sqrt(f), why: "You took the root of the ratio. But T goes as V², so the ratio has to be squared.", mistake: "lost-root", work: [`${T1} × √${f} = ${num(T1 * Math.sqrt(f))} K`] },
              { value: T1 * (1 - f * f), why: "That's how many degrees you have to cool it down. The question asks for the temperature you end up at.", mistake: "stopped-early", work: [`${T1} − ${num(value)} = ${num(T1 - value)}`] },
            ],
            typed: { unit: "K", hint: "V² is proportional to T. What has to happen to V²?" },
            solution: [`The voltage has to go down to ${f} of its value.`, `So its square has to go down to ${f} × ${f} = ${num(f * f)}.`, `V² = 4 k T R Δf, so T has to go down by the same factor: ${T1} × ${num(f * f)} = ${num(value)} K.`],
            sense: "For comparison, air turns liquid at about 80 K, and helium at 4 K.",
            proof: () => solve((t) => fromLoop(t, 1000, 1) - f * fromLoop(T1, 1000, 1), 0.01, T1),
          };
        }
        if (r.chance(0.3)) {
          const v = round(V), value = (v * 1e-6) ** 2 / (4 * k * R * band);
          return {
            question: `A resistor of ${rs} ohms is used as a thermometer. In a band of ${bs} cycles per second, its noise voltage is ${num(v)} millionths of a volt. How hot is it, in kelvins? (k = 1.38 × 10⁻²³ J/K)`,
            right: { value, why: `T = V²/(4 k R Δf), and that's ${num(value)} K.` },
            wrong: [
              { value: value * 4, why: "You left out the 4 in V² = 4 k T R Δf.", mistake: "miscounted", work: [`V² / (k R Δf) = ${num(4 * value)} K`] },
              { value: value - 273, why: "That's the temperature in °C. The question asks for kelvins.", mistake: "units-mixed", work: [`${num(value, 4)} − 273 = ${num(round(round(value, 4) - 273, 4), 4)}`] },
              { value: value * 2, why: "It's 4 k T, not 2 k T. With only a 2, the coil in the circuit wouldn't get its full ½ kT.", mistake: "miscounted", work: [`V² / (2 k R Δf) = ${num(2 * value)} K`] },
            ],
            typed: { unit: "K", hint: "Solve V² = 4 k T R Δf for T, and turn the voltage into volts first." },
            solution: [`V = ${num(v)} × 10⁻⁶ V, so V² = ${n3((v * 1e-6) ** 2, 4)}.`, `4 k R Δf = 4 × 1.38 × 10⁻²³ × ${rs === "1 million" ? "10⁶" : rs} × ${bs === "1 million" ? "10⁶" : bs} = ${n3(4 * k * R * band, 4)}.`, `T = ${n3((v * 1e-6) ** 2, 4)} / ${under(4 * k * R * band, 4)} = ${num(value)} K.`],
            sense: "A thermometer like this doesn't need another one to set it right, because the only constant in the law is k. People use them close to absolute zero.",
            proof: () => solve((t) => fromLoop(t, R, band) - v * 1e-6, 1, 5000),
          };
        }
        return {
          question: `${what} has a resistance of ${rs} ohms and is at ${T} K. How large is its noise voltage in a band of ${bs} cycles per second, in millionths of a volt? (k = 1.38 × 10⁻²³ J/K)`,
          right: { value: V, why: `V² = 4 k T R Δf = ${n3((V * 1e-6) ** 2)}, and the root is ${num(V)} millionths of a volt.` },
          wrong: [
            { value: V / 2, why: "You left out the 4. Under the root, it makes a factor of 2.", mistake: "miscounted", work: [`√(k T R Δf) = ${num(V / 2)} × 10⁻⁶ V`] },
            { value: V * 1000, why: "A power of ten slipped. Under a root, powers of ten are halved.", mistake: "units-mixed", work: [`1,000 times too large: ${num(V * 1000)}`] },
            { value: V / Math.sqrt(2), why: "It's 4 k T R Δf, not 2 k T R Δf.", mistake: "miscounted", work: [`√(2 k T R Δf) = ${num(V / Math.sqrt(2))} × 10⁻⁶ V`] },
            ...(T > 273 ? [{ value: V * Math.sqrt((T - 273) / T), why: `You subtracted 273, but ${T} K already counts from absolute zero.`, mistake: "units-mixed", work: [`√(4 k × ${T - 273} × R Δf) = ${num(V * Math.sqrt((T - 273) / T))} × 10⁻⁶ V`] }] : []),
          ],
          typed: { unit: "millionths of a volt", hint: "V² = 4 k T R Δf. Put in plain units, and take the root at the end." },
          solution: [`4 k T = 4 × 1.38 × 10⁻²³ × ${T} = ${n3(4 * k * T, 4)} J.`, `Multiply by R Δf: V² = ${n3(4 * k * T, 4)} × ${rs === "1 million" ? "10⁶" : rs} × ${bs === "1 million" ? "10⁶" : bs} = ${n3((V * 1e-6) ** 2)}.`, `The root is ${n3(V * 1e-6)} V, or ${num(V)} millionths of a volt.`],
          sense: "For comparison, a good microphone gives about a thousandth of a volt when someone speaks into it.",
          proof: () => fromLoop(T, R, band) * 1e6,
        };
      }
      const [a, b, c] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17], [9, 12, 15], [12, 5, 13], [7, 24, 25], [20, 21, 29]] as const);
      if (r.chance(0.5)) {
        const f = r.pick([4, 9, 16]), s = Math.sqrt(f), value = Math.hypot(a / s, b), who = r.pick(PEOPLE);
        return {
          question: `Two hisses come together at the output of ${who}'s receiver: ${a} millionths of a volt from the antenna circuit and ${b} millionths of a volt from the amplifier. They have nothing to do with each other. Now only the antenna circuit is cooled, to 1/${f} of its absolute temperature. How large is the total hiss then?`,
          right: { value, why: `The first hiss falls to ${a}/${s} = ${num(a / s)}. The squares add: √(${num(a / s)}² + ${b}²) = ${num(value)}.` },
          wrong: [
            { value: a / s + b, why: "You added the voltages. The two hisses work against each other as often as together, so it's their squares that add.", mistake: "steps-in-a-row", work: [`${num(a / s)} + ${b} = ${num(a / s + b)}`] },
            { value: Math.hypot(a / f, b), why: "The voltage of the cooled part falls only as the root of the temperature.", mistake: "lost-root", work: [`${a} / ${f} = ${num(a / f)}`, `√(${num(a / f)}² + ${b}²) = ${num(Math.hypot(a / f, b))}`] },
            { value: c, why: "That's the hiss before the cooling.", mistake: "stopped-early", work: [`√(${a}² + ${b}²) = ${c}`] },
            { value: a / s, why: "The amplifier keeps hissing as before. Cooling the antenna circuit does nothing to it.", mistake: "one-of-two", work: [`${a} / ${s} = ${num(a / s)}`] },
          ],
          typed: { unit: "millionths of a volt", hint: "Work out the cooled hiss by itself first. How do two hisses add when they have nothing to do with each other?" },
          solution: [`V² of the antenna circuit is proportional to its temperature. So it falls ${f} times, and V falls √${f} = ${s} times, to ${num(a / s)}.`, `The amplifier stays at ${b}.`, `The two are in step as often as out of step, so their squares add: ${num(a / s)}² + ${b}² = ${num(value * value)}.`, `The root is ${num(value)} millionths of a volt.`],
          sense: "The larger of two hisses dominates, so it pays to cool the part that hisses most.",
          proof: () => { let sum = 0; for (const i of [1, -1]) for (const j of [1, -1]) sum += (i * (a / s) + j * b) ** 2; return Math.sqrt(sum / 4); },
        };
      }
      const kk = r.pick([1, 1, 2, 3]), R1 = a * a * kk, R2 = b * b * kk, unit = r.pick([4, 5, 8, 10, 15, 20]), first = a * unit;
      return {
        question: `A resistor of ${num(R1)} thousand ohms makes a hiss of ${num(first)} millionths of a volt. A second one of ${num(R2)} thousand ohms, at the same temperature, is connected in series with it. How large is the hiss of the two together, in the same band?`,
        right: { value: c * unit, why: `Together they have ${num(R1 + R2)} thousand ohms. V² grows by ${num(R1 + R2)}/${num(R1)}, and V by the root of that, ${c}/${a}.` },
        wrong: [
          { value: (a + b) * unit, why: `The second one alone does make ${num(b * unit)}. But the two hisses aren't in step, so you have to add their squares, not the voltages.`, mistake: "steps-in-a-row", work: [`${num(first)} + ${num(b * unit)} = ${num((a + b) * unit)}`] },
          { value: (first * (R1 + R2)) / R1, why: "You let the voltage grow in step with the resistance. It's V² that does.", mistake: "lost-root", work: [`${num(first)} × ${num(R1 + R2)} / ${num(R1)} = ${num((first * (R1 + R2)) / R1)}`] },
          { value: b * unit, why: "That's the hiss of the second one alone. The first one hisses too.", mistake: "stopped-early", work: [`${num(first)} × √(${num(R2)} / ${num(R1)}) = ${num(b * unit)}`] },
        ],
        typed: { unit: "millionths of a volt", hint: "What's the resistance of the two in series? And how does V depend on R?" },
        solution: [`In series the resistances add: ${num(R1)} + ${num(R2)} = ${num(R1 + R2)} thousand ohms.`, `V² = 4 k T R Δf, so V² grows by the factor ${num(R1 + R2)} / ${num(R1)} = ${num((R1 + R2) / R1)}.`, `V grows by the root of that, ${c}/${a}.`, `${num(first)} × ${c} / ${a} = ${num(c * unit)} millionths of a volt.`],
        sense: `You can check it another way: the second one alone makes ${num(b * unit)}, and ${num(first)}² + ${num(b * unit)}² = ${num(c * unit)}². Both ways agree.`,
        proof: () => { let sum = 0; for (const i of [1, -1]) for (const j of [1, -1]) sum += (i * first + j * first * (fromLoop(300, R2, 1) / fromLoop(300, R1, 1))) ** 2; return Math.sqrt(sum / 4); },
      };
    },
  },
  {
    id: "same-light", name: "Equal heat, equal light", concept: true,
    spot: "Things of different material, color or size are equally hot, and you have to say which one gives out more light, or which way light flows between them.",
    teach: [
      "Picture two rooms with a wide door between them, one with a deep carpet and one with bare tiles, and children throwing balls around in both. The carpet stops nearly every ball that lands on it, while the tiles let most of them bounce on. To keep the number of balls in the air steady, the children on the carpet have to keep throwing new ones, and those on the tiles hardly any. In the end, as many balls go through the door one way as the other.",
      "Light in a hot, closed oven works like that. A black wall absorbs nearly all the light that falls on it, and gives out a lot. A shiny wall absorbs little and gives out little, but it reflects the rest. So every spot on either wall sends you the same light, if you count what it gives out plus what it reflects.",
      "This has to be true for each color separately. Put a filter for one color between two equally hot ovens. If one of them sent more light, it would cool down while the other heated up, all by themselves. So the light in a closed oven depends on the temperature and on nothing else.",
      "Out in the open, there's little light around to reflect. There, the black thing really does glow brighter than the bare metal.",
    ],
    see: {
      demo: { plot: "hotglow" },
      guess: "This is the light in an oven, color by color. You can set the temperature with a slider, but why isn't there a slider for what the oven is made of? And if you go from 3,000 K to 6,000 K, where will the peak move?",
      saw: "The material makes no difference, so there's nothing to set. The peak moves from 176 to 353, twice as far out, and the curve gets much higher at every color. Only the temperature can change the light in a closed oven.",
    },
    plan: [
      "Are the things in a closed space at one temperature, or out in the open?",
      "Closed: every wall sends the same light, given out plus reflected.",
      "Open: only what a thing gives out itself counts. Things that absorb well give out a lot, and shiny things give out little.",
      "Test your answer. Would one thing heat up by itself while an equally hot one cooled down? Then it's wrong.",
    ],
    say: {
      ask: "There's a black pot and a shiny pot in a closed, glowing kiln. Why can you hardly tell them apart?",
      points: ["Both are at the temperature of the kiln", "The black pot gives out a lot of light itself", "The shiny one gives out little, but reflects the light of the walls", "The totals are equal, in every color"],
      model: "Both pots are as hot as the walls. The black one absorbs all the light that falls on it and gives out a lot of its own. The shiny one gives out little, but it reflects the glow of the walls. Given out plus reflected comes to the same total for both, in every color. If it didn't, one pot would get hotter than the other by itself. So they look the same.",
    },
    step: "Do the balance",
    make: fromCases({
      1: [
        (r) => {
          const [pale, dark] = r.pick([["white cup", "black cup"], ["shiny steel ball", "dark stone"], ["glazed white tile", "rough dark brick"], ["polished gold ring", "lump of coal"]] as const);
          return {
            question: `A ${pale} and a ${dark} have been in a closed, glowing kiln for hours. You look in through a tiny hole. Which one looks brighter?`,
            right: ["Neither. They look the same", "Each one gives out some light and reflects some. When things are as hot as the walls, the total is always the same."],
            wrong: [[`The ${dark}, since it gives out more light`, `It does give out more. But the ${pale} reflects more of the glow around it.`, "one-of-two"], [`The ${pale}, since it reflects more light`, "It does reflect more. But it gives out less of its own.", "one-of-two"]],
            solution: ["Both are at the temperature of the kiln.", "What a thing doesn't absorb, it reflects, and the less it absorbs, the less it gives out. So the total of the two is the same for everything in the kiln."],
            sense: "Potters know this. When the kiln is at one temperature, you can hardly see the pots against the wall.",
            because: "If one of them sent out more than the other, it would lose more than it gets back, and it would get colder than the kiln all by itself.",
          };
        },
        (r) => {
          const thing = r.pick(["a wooden table", "a book", "a brick wall", "an apple"]);
          return {
            question: `It's pitch dark in the room, and everything is at room temperature. Does ${thing} give out light?`,
            right: ["Yes, in infrared, which our eyes can't see", "Everything glows. At room temperature, the glow is far beyond red."],
            wrong: [["No, only hot things give out light", "Hot things give out light that we can see. Colder things glow too, but you need a heat camera to see it.", "known-source"], ["No, because then it would get colder and colder", "It would, if nothing came back. But the walls around it glow too, and it absorbs just as much.", "one-of-two"]],
            solution: ["The charges in every warm thing jiggle, and jiggling charges give out light.", "At about 300 K, nearly all of it is infrared. The things around it give out the same amount, so nothing gets colder."],
            sense: "Hold your hand close to a cold window, and it feels cold, partly because less infrared comes back from there.",
            because: "If you heat a stone slowly to 1,000 K, it glows red, weakly at first and then more strongly. It would be strange if the glow had switched on suddenly somewhere along the way.",
          };
        },
        (r) => {
          const [hot, vessel, dark, shiny] = r.pick([["Hot tea", "pot", "black", "shiny"], ["Soup for a picnic", "can", "black", "shiny"], ["Coffee", "pot", "dull dark", "polished"]] as const);
          return {
            question: `${hot} should stay hot on a table for as long as possible. Only the light that the ${vessel} gives out matters here. Which is better, a ${dark} ${vessel} or a ${shiny} one?`,
            right: [`The ${shiny} one, because it gives out less light`, `What absorbs little light also gives out little. The room is cool and sends little light back, so what counts is how much the ${vessel} gives out.`],
            wrong: [["It makes no difference, since both are equally hot", `That would be true in a closed oven with walls as hot as the ${vessel}. Here the walls are cool.`, "one-of-two"], [`The ${dark} one, because a dark surface keeps the heat in`, "A dark surface absorbs light well, and that's exactly why it also gives out light well.", "one-of-two"]],
            solution: [`The hot ${vessel} gives out infrared light, and the cool room sends back much less.`, `A dark surface gives out a lot, and bare shiny metal very little. So the ${shiny} ${vessel} stays hot longer.`],
            sense: "That's why a thermos bottle has a mirror surface inside.",
            because: `Put both in front of a glowing stove, empty, and the dark ${vessel} warms up faster, because it absorbs more of the infrared. And whatever absorbs it well gives it out well.`,
          };
        },
        (r) => {
          const box = r.pick(["a wooden box painted white inside", "a cardboard box", "a steel box with bare walls"]);
          return {
            question: `Someone drills a tiny hole into ${box}. Everything is at room temperature. In daylight the hole looks black, blacker than any paint. Why?`,
            right: ["Light that falls in is absorbed after many bounces", "At every bounce, the walls take part of it, so next to nothing finds its way out again."],
            wrong: [["The air in the box absorbs the light", "Air lets light through. With no air at all, the hole would be just as black.", "looked-for-fault"], ["Nothing comes out of the hole at all, since the box is cold", "Its own glow does come out, but in infrared. Heat the box until it glows, and the hole is the brightest spot.", "known-source"]],
            solution: ["A ray that goes in hits a wall, loses part of its light, hits the next wall, and so on.", "The hole is tiny, so it takes a lot of bounces to find it again. By then, nearly everything has been absorbed."],
            sense: "It's the same reason that the windows of a house look dark during the day.",
            because: "Make the hole as large as the whole side of the box, and it isn't black anymore, because the light gets out after a bounce or two.",
          };
        },
      ],
      2: [
        (r) => {
          const [a, b, color] = [...r.pick([["porcelain", "steel"], ["graphite", "polished platinum"], ["brick", "copper"], ["quartz", "coal"]] as const), r.pick(["red", "yellow", "blue", "infrared"])];
          return {
            question: `One closed oven is lined with ${a}, and another with ${b}. Both are at 1,300 K. A tube joins them, with a filter that lets only ${color} light through. Which way does more ${color} light flow?`,
            right: ["Neither, because the same amount flows both ways", "Otherwise one oven would heat up and the other cool down by themselves, even though they're equally hot."],
            wrong: [["None flows at all, since both are equally hot", "A lot of it flows, in both directions. Only the difference is zero.", "calm-means-nothing"], [`From the one whose walls give out more ${color} light`, `Those walls also absorb more ${color} light and reflect less of it. The two balance.`, "one-of-two"]],
            solution: ["Suppose more light went from the first oven to the second.", "Then the second would get hotter and the first colder, with no help from outside.", "Between equally hot things, that never happens.", `So the ${color} light in both has to be equally strong. And since the filter could have been any color, this is true for every color.`],
            sense: "That's why a small hole in any oven is a perfect standard for the light of its temperature.",
            because: "When we balanced a charge on a spring in the lesson, the fraction of its energy that it loses as light was on both sides and canceled. So nothing about the walls could be left in the law.",
          };
        },
        (r) => {
          const n = r.pick([10, 50, 100, 1000]);
          return {
            question: `In a closed oven, there are two charges on springs with the same natural frequency. When both have the energy kT, the first one gives out ${num(n)} times as much light per second as the second. Does it need more light around it to stay at kT?`,
            right: ["No, because it also catches that much more light", "Whatever makes it good at sending out light makes it just as good at catching it."],
            wrong: [[`Yes, ${num(n)} times as much, or it would run down`, `It loses ${num(n)} times as much. But it also catches ${num(n)} times as much of the light that's there.`, "one-of-two"], ["Yes, but the gas atoms make up for the difference", "Without any gas, the two would still stay at kT. The light alone keeps them there.", "looked-for-fault"]],
            solution: ["The charge loses the fraction γ of its energy each second, so it gives out γ × 3 k T.", "What it takes in from the light is ¾ λ² γ I, and that's proportional to γ too.", "Set the two equal, and γ cancels.", "So the same light I is enough for both of them."],
            sense: "It had to be this way, or the light in an oven would depend on which charges you put into it.",
            because: "If the strong sender ran down, it would be colder than the weak one next to it in the same oven, and that never happens by itself.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), what = r.pick(["a cold iron rod", "a cold clay plate", "a cold steel spoon"]);
          return {
            question: `${who} puts ${what} into a glowing kiln and watches through a hole. At first it looks dark against the wall. Later you can hardly see it anymore. What has happened?`,
            right: ["It has become as hot as the wall behind it", "At first it gave out hardly any light, because it was cold. Now you get as much light from it as from the wall."],
            wrong: [["The glow of the kiln has dazzled the observer's eyes", "A camera would show the same thing. It's the light from the object that has changed.", "looked-for-fault"], ["It has absorbed so much light that it's full", "Nothing gets full of light. It absorbs as much as before, but by now it gives out just as much.", "one-of-two"]],
            solution: ["At first it absorbs light and gives out hardly any, because it's cold. So it looks dark.", "It takes in more than it gives out, so it gets hotter.", "Hotter things give out more, and this goes on until the two are equal. Then it's at the temperature of the kiln.", "From then on, given out plus reflected is the same as for the wall."],
            sense: "Take it out quickly into a dark room, and you can see it glow by itself.",
            because: "A glowing thing disappears in front of a wall that glows just as strongly, the way a white cat disappears in snow.",
          };
        },
        (r) => {
          const f = r.pick([2, 3, 5, 10]), T = r.pick([900, 1100, 1500]);
          return {
            question: `Two closed ovens are at ${num(T)} K. One of them is ${f === 2 ? "twice" : `${f} times`} as wide, as high and as deep as the other. Each has a hole of 1 square millimeter. From which hole does more light come?`,
            right: ["The same from both, since they're equally hot", "The brightness of the light inside depends only on the temperature, and the holes are the same size."],
            wrong: [[`The large one, since it holds ${num(f ** 3)} times as much light`, "It does hold that much more, but in a space that's larger by the same factor. What goes through a hole is only the light right next to it.", "one-of-two"], ["The small one, since its light comes past the hole more often", "It does come past more often. But the small oven holds less light by the same factor, so the two cancel.", "one-of-two"]],
            solution: ["The light in a closed oven has a fixed brightness for each color, set by the temperature alone.", "A larger oven has more wall that gives out light and more wall that absorbs it, so the balance is the same.", "The holes are the same size, so the same amount comes out."],
            sense: "The large one can keep this up longer without being heated, because it has more light and more hot wall in store.",
            because: "Join the two holes with a short tube. If more light came from one side, one oven would warm up while the other cooled down, though they started equally hot.",
          };
        },
      ],
      3: [
        (r) => {
          const who = r.pick(PEOPLE), [a, b] = r.pick([["clay", "gold"], ["coal", "silver"], ["glass", "iron"]] as const), color = r.pick(["blue", "green", "red"]);
          return {
            question: `${who} says: "In an oven of ${a} there's more ${color} light than in an equally hot oven of ${b}." Suppose that were true. What could you build with it?`,
            right: ["An engine that runs without any fuel", `Let the ${color} light through a tube. One oven gets hotter by itself, and an engine can run between hot and cold.`],
            wrong: [["Nothing special, just a stronger lamp", "It would be much more than that. Light would flow from one to the other and create a temperature difference out of nothing.", "one-of-two"], ["Nothing at all, because the light would even out at once", "It couldn't even out. If the claim were true, the walls would keep bringing the difference back.", "runs-down"]],
            solution: [`Join the two with a tube that has a filter for ${color} light.`, `If the claim is true, more light goes from ${a} to ${b} than back. So the ${b} oven gets hotter, and the other one colder.`, "Now an engine can run between hot and cold, and the tube keeps restoring the difference.", "It would turn heat into work at one temperature, forever. No one has ever seen that happen, so the claim is wrong."],
            sense: "What's nice about this argument is that we learn something about light without knowing anything about the walls.",
            because: "The balance of a single charge says the same thing. Its size and its loss cancel, so the light can't know what the walls are made of.",
          };
        },
        (r) => {
          const [place, it] = r.pick([["in a meadow", "The grass"], ["on the roof of a parked car", "The roof"], ["on a garden table", "The table"], ["on the lid of a garbage can", "The lid"]] as const);
          return {
            question: `On a clear, calm night the air stays at 3 °C, and yet there's frost ${place} in the morning. On a cloudy night at the same 3 °C there isn't any. Why?`,
            right: ["The clear sky sends back less infrared than clouds do", `${it} gives out infrared all night. Under a clear sky it gives out more than it gets back, so it gets colder than the air. Clouds are nearly as warm as ${it.toLowerCase()} and send back nearly as much.`],
            wrong: [["Clouds keep the cold from falling down", "Cold isn't something that falls. What counts is how much light goes up and how much comes back.", "looked-for-fault"], [`Without the Sun ${it.toLowerCase()} gives out no light, so the cold must come from the air`, `${it} glows day and night, in infrared. That's exactly what cools it below the temperature of the air.`, "known-source"]],
            solution: ["Everything glows, and at a few degrees Celsius it glows in infrared.", `If as much came back as goes out, ${it.toLowerCase()} would keep its temperature.`, `Clouds glow nearly as strongly as ${it.toLowerCase()}, so little heat is lost under them.`, `The clear sky sends back much less. ${it} loses heat and falls below 0 °C even though the air is warmer, and water from the air freezes on it.`],
            sense: "Under a tree or a roof there's often no frost, because they send back as much as clouds do.",
            because: `Spread a thin sheet a little above ${it.toLowerCase()}, and there's no frost under it, though the sheet doesn't warm the air. It just sends infrared back.`,
          };
        },
        (r) => {
          const [stuff, clear] = r.pick([["a rod of hard glass", "clear"], ["a quartz rod", "clear"], ["a sapphire rod", "clear"]] as const), T = r.pick([1000, 1050]);
          return {
            question: `An iron rod and ${stuff} are in the same flame, both at ${num(T)} K. The iron glows red, but the ${clear} rod hardly glows at all. Why, if they're equally hot?`,
            right: ["The clear rod absorbs hardly any red light", "So it can hardly give any out. Giving out and absorbing go together, for every color separately."],
            wrong: [["The clear rod must really be colder", "A thermometer shows the same for both. Equal temperature means equal glow only for things that absorb equally well.", "looked-for-fault"], ["Only metals can glow, because of their free electrons", "Coal, clay and stone glow just as well. All of them absorb red light well.", "known-source"]],
            solution: ["How much a thing glows depends on two things: its temperature, and how well it absorbs that kind of light.", "Iron absorbs a good part of the red light that falls on it. The clear rod lets it pass through.", "So the iron gives out a lot of the light possible at this temperature, and the clear rod only a small fraction.", "In a closed oven they would look the same, because the light of the walls would shine through the clear rod."],
            sense: "Paint a black dot on the clear rod, and the dot glows at least as brightly as the iron.",
            because: "If the clear rod glowed strongly without absorbing, it would get colder and colder in an oven full of red light, while everything around it stayed hot.",
          };
        },
        (r) => {
          const d = r.pick([2, 3, 4, 5]), planet = r.pick(["a round black stone", "a small black moon", "a black ball"]);
          return {
            question: `The Sun's light has the colors of 5,800 K. Yet ${planet} at our distance from the Sun only gets about as warm as the inside of a refrigerator, and at ${times(d)} the distance it stays far colder. Why doesn't it reach 5,800 K?`,
            right: ["The sunlight comes from only one small spot in the sky", "But the black object gives out light in all directions. So it only warms up until its own glow matches the thin light that arrives, and that happens at a much lower temperature."],
            wrong: [["The light has cooled down on its long trip", "Light doesn't cool on its way through empty space. Its colors are the same here as close to the Sun. There's just less of it on each square meter.", "looked-for-fault"], ["It gives out no light itself, so it can't get as hot as the Sun", "It does give out light, in infrared. If it didn't, it would get hotter and hotter.", "known-source"]],
            solution: ["In a closed oven at 5,800 K, light would come from every side, and the black object would get just as hot.", "Here the light comes only from the small disk of the Sun. The rest of the sky is dark and cold.", "It gets hotter until it gives out as much as it takes in.", "Since little comes in, little has to go out, and a low temperature is enough for that."],
            sense: "If you collect the light with a large mirror, so that it comes from many more directions, you can melt steel. But you can never get above 5,800 K.",
            because: `Move it ${d} times as far out, and it gets 1/${d * d} of the light. The sunlight still has the same colors, but the object settles at a lower temperature.`,
          };
        },
      ],
    }),
  },
  {
    id: "planck-average", name: "The average energy when energy comes in lumps",
    spot: "An oscillator can only have whole lumps ħ ω. You have to find its average energy, how many are on each rung, or why fast light is missing in an oven.",
    teach: [
      "A shop sells only one thing, for 10 dollars, and people come in with whatever they happen to have, one dollar on average. Nearly all of them leave with nothing. But if the thing costs 10 cents, nearly everyone buys, and what people spend comes close to what they have.",
      "An oscillator is a customer like that. One lump costs ħ ω, and heat offers it about kT. For the fast ones, the lumps are expensive. What matters is x = ħ ω/(k T), the price measured in kT. The second rung holds e^(−x) times as many as the lowest, and the third holds e^(−x) times as many as the second.",
      "Add up the energy all of them have, divide by how many there are, and you get one lump divided by e^x − 1. When lumps are cheap, that's nearly kT, short by about half a lump. When they're expensive, it's nearly nothing.",
      "And that's what makes an oven safe. It has endlessly many fast oscillators, but they can't afford even one lump, so they hold nothing.",
    ],
    see: {
      demo: { plot: "ladder" },
      guess: "Set kT to 5 lumps. The old theory says that the average energy is 5 lumps. What will the readout say? Then set kT to 0.2 lumps, where the old theory says 0.2.",
      saw: "At 5 lumps the average is 4.52, only about half a lump short. At 0.2 it's 0.007, which the readout rounds to 0.01, and that's thirty times less than the old theory says. So the old law is good when lumps are cheap and fails when they're expensive.",
    },
    plan: [
      "Find x = ħ ω/(k T). How many kT is one lump?",
      "If x is small, the old answer kT is nearly right. If x is large, the average is nearly zero.",
      "In between, the average energy is one lump divided by e^x − 1. Don't forget the −1.",
      "As a fraction of kT, that's x/(e^x − 1).",
      "For light in an oven, multiply by the number of oscillators, which goes as ω².",
    ],
    say: {
      ask: "The old theory said that a warm oven should flood us with X-rays. How do lumps of energy stop that?",
      points: ["Each oscillator can only take whole lumps of ħ ω", "For X-rays, one lump is enormous compared with kT", "The chance of having one is e to the power of minus that number", "So nearly all of these oscillators are empty and send out nothing"],
      model: "In the old theory, every oscillator gets kT, even the very fast ones, and there's no end to the fast ones. But energy comes in whole lumps, and the faster the oscillator, the larger its lumps. In a warm oven, an X-ray lump is many thousand times kT. The chance that heat brings that much together in one place is practically zero. So the fast oscillators stay empty, and no X-rays come out.",
    },
    step: "Planck's ladder",
    before: { lesson: "statistical-mechanics", what: "why the chance of having an energy E goes as e^(−E/(k T))" },
    make: (r, level): Made | null => {
      /** Fills the rungs one by one, and counts oscillators and lumps. */
      const rungs = (x: number) => { let all = 0, lumps = 0, on = 1; const q = Math.exp(-x); for (let n = 0; on > 1e-14 && n < 100000; n++, on *= q) { all += on; lumps += n * on; } return { lumps: lumps / all, lowest: 1 / all }; };
      const thing = r.pick(["An oscillator in an oven", "A vibrating atom in a crystal", "A charge on a spring", "A vibrating molecule"]);
      if (level === 1) {
        const x = r.pick([0.2, 0.5, 0.7, 1, 1.2, 1.5, 2, 2.5, 3, 3.5, 4, 5]), ex = round(Math.exp(x), 4), kind = r.int(0, 2), size = x === 1 ? "exactly as large as kT" : `${x} times as large as kT`;
        if (kind === 2) {
          const value = 100 * Math.exp(-x);
          return {
            question: `${thing} has lumps of energy ${size}. For every 100 of these on the lowest rung, how many are on the next rung up? (e^${x} = ${num(ex, 4)})`,
            right: { value, why: `Each rung is rarer than the one below by the factor e^(−${x}) = 1/${num(ex, 4)}. So there are ${num(value)}.` },
            wrong: [
              { value: 100 / (ex - 1), why: "The −1 belongs to the average energy, where you add up all the rungs. From one rung to the next, the factor is just e^(−x).", mistake: "miscounted", work: [`100 / (${num(ex, 4)} − 1) = ${num(100 / (ex - 1))}`] },
              { value: 100, why: "That would be true if a lump cost nothing. A rung that costs more holds fewer.", mistake: "always-full-kt", work: ["The same number on every rung"] },
              { value: value * Math.exp(-x), why: "That's two rungs up. The next rung costs one lump, not two.", mistake: "miscounted", work: [`${num(value)} / ${num(ex, 4)} = ${num(value * Math.exp(-x))}`] },
              { value: 100 * ex, why: "You multiplied. But a rung that costs more has to hold fewer.", mistake: "upside-down", work: [`100 × ${num(ex, 4)} = ${num(100 * ex)}`] },
            ],
            typed: { unit: "", hint: "By Boltzmann's law, a state that costs x kT more is rarer by the factor e^(−x)." },
            solution: ["By Boltzmann's law, each rung is rarer than the one below by the factor e^(−ħω/(k T)).", `Here ħ ω is ${x} kT, so the factor is 1/${num(ex, 4)}. For every 100 on the lowest rung, ${num(100 / ex)} are on the next.`],
            sense: "The rung after that holds the same fraction of these, and so on up the ladder.",
            proof: () => { const { lumps } = rungs(x); return (100 * lumps) / (1 + lumps); },
          };
        }
        const share = kind === 0, value = share ? x / (ex - 1) : 1 / (ex - 1);
        return {
          question: `${thing} has lumps of energy ${size}. What is its average energy, ${share ? "as a fraction of kT" : "counted in lumps"}? (e^${x} = ${num(ex, 4)})`,
          right: { value, why: `The average is one lump divided by ${num(ex, 4)} − 1, which is ${num(1 / (ex - 1))} lumps${share ? `, or ${num(value)} kT` : ""}.` },
          wrong: [
            ...(share ? [{ value: 1, why: "That's the old theory. A full kT is right only when a lump is much smaller than kT.", mistake: "always-full-kt", work: ["½ kT + ½ kT = 1 kT"] }] : [{ value: 1 / x, why: "That's kT counted in lumps, which is the old theory's answer. It's right only for very small lumps.", mistake: "always-full-kt", work: [`1 / ${x} = ${num(1 / x)}`] }]),
            { value: (share ? x : 1) / ex, why: "You left out the −1 on the bottom. It comes from adding up all the rungs.", mistake: "miscounted", work: [`${share ? x : 1} / ${num(ex, 4)} = ${num((share ? x : 1) / ex)}`] },
            { value: share ? 1 / (ex - 1) : x / (ex - 1), why: share ? `That's the average counted in lumps. One lump is ${x} kT.` : "That's the average counted in kT. The question asks for lumps.", mistake: "stopped-early", work: [share ? `1 / (${num(ex, 4)} − 1) = ${num(1 / (ex - 1))} lumps` : `${x} / (${num(ex, 4)} − 1) = ${num(x / (ex - 1))} kT`] },
            { value: share ? (ex - 1) / x : ex - 1, why: "You turned the fraction over. Expensive lumps have to make the average small.", mistake: "upside-down", work: [`${share ? `(${num(ex, 4)} − 1) / ${x}` : `${num(ex, 4)} − 1`} = ${num(share ? (ex - 1) / x : ex - 1)}`] },
          ],
          typed: { unit: share ? "of kT" : "lumps", hint: "The average energy is one lump divided by e^x − 1, where x is how many kT one lump is." },
          solution: [`By Planck's formula, the average is one lump divided by e^x − 1, with x = ${x}.`, `e^${x} − 1 = ${num(ex, 4)} − 1 = ${num(ex - 1, 4)}, so the average is 1 / ${num(ex - 1, 4)} = ${num(1 / (ex - 1))} lumps.`, ...(share ? [`One lump is ${x === 1 ? "one" : x} kT, so that's ${num(value)} kT.`] : [])],
          sense: share ? "It has to be less than 1, and the larger the lumps, the smaller it gets." : `The old theory would say ${num(1 / x)} lumps. The true value is always less.`,
          proof: () => rungs(x).lumps * (share ? x : 1),
        };
      }
      if (level === 2) {
        const [what, f] = r.pick([["A vibrating pair of oxygen atoms", 47.4], ["A vibrating pair of chlorine atoms", 16.8], ["An atom vibrating in a lead crystal", 1.8], ["An atom vibrating in a copper crystal", 6.5], ["An atom vibrating in a diamond", 35], ["A charge vibrating in step with far infrared light", 10], ["A charge vibrating in step with microwaves", 0.1], ["A vibrating pair of iodine atoms", 6.4], ["A vibrating pair of nitrogen atoms", 70.7]] as const), T = r.pick([20, 50, 77, 150, 200, 300, 500, 800, 1000, 1500, 2000]), x = round((PLANCK * f * 1e12) / (k * T)), ex = Math.exp(x), value = x / (ex - 1);
        // Nobody measures a solid above its melting point, or a pair of atoms that has long come apart.
        if (x < 0.02 || x > 5 || T > (/lead/.test(what) ? 500 : /copper|iodine/.test(what) ? 1000 : /diamond|chlorine/.test(what) ? 1500 : 2000)) return null;
        const fs = f < 1 ? "10¹¹" : f === 10 ? "10¹³" : `${f} × 10¹²`;
        return choose({
          question: `${what} has a frequency of ${fs} cycles per second. What is its average energy at ${num(T)} K, as a fraction of kT? (One lump is h f, with h = 6.63 × 10⁻³⁴ J·s and k = 1.38 × 10⁻²³ J/K)`,
          right: { value, why: `One lump is ${num(x)} kT, and ${num(x)} / (e^(${num(x)}) − 1) = ${num(value)}.` },
          wrong: [
            { value: 1, why: `That's the old theory. ${x < 0.2 ? "It's close here, but not quite right." : `Here one lump is ${num(x)} kT, and that's too much for a full share.`}`, mistake: "always-full-kt", work: ["½ kT + ½ kT = 1 kT"] },
            { value: x / ex, why: "You left out the −1 on the bottom.", mistake: "miscounted", work: [`${num(x)} / e^(${num(x)}) = ${num(x / ex)}`] },
            { value: 1 / (ex - 1), why: "That's the average counted in lumps, not in kT.", mistake: "stopped-early", work: [`1 / (e^(${num(x)}) − 1) = ${num(1 / (ex - 1))}`] },
            { value: x / 2 / Math.PI / (Math.exp(x / 2 / Math.PI) - 1), why: "You used ħ f. But h goes with cycles per second, and ħ goes with radians per second.", mistake: "units-mixed", work: [`ħ f/(k T) = ${num(x / 2 / Math.PI)}`, `${num(x / 2 / Math.PI)} / (e^(${num(x / 2 / Math.PI)}) − 1) = ${num(x / 2 / Math.PI / (Math.exp(x / 2 / Math.PI) - 1))}`] },
          ],
          solution: [`One lump is h f = 6.63 × 10⁻³⁴ × ${fs} = ${n3(PLANCK * f * 1e12)} J.`, `kT = 1.38 × 10⁻²³ × ${num(T)} = ${n3(k * T)} J, so x = ${num(x)}.`, "The average energy is kT × x/(e^x − 1).", `${num(x)} / (${num(ex, x < 0.3 ? 5 : 4)} − 1) = ${num(value)}.`],
          sense: x > 3 ? "The motion is nearly frozen. Heat it up, and it wakes up." : x < 0.3 ? "The lumps are cheap, so the old theory is nearly right." : "The motion is partly awake. It takes in some heat, but not its full share.",
          proof: () => rungs(x).lumps * x,
        }, (v) => `${num(v)} kT`, (w) => (r.chance(0.5) ? w.filter((q) => q.mistake !== "miscounted") : r.shuffle(w)));
      }
      if (r.chance(0.5)) {
        const T = r.pick([1000, 2000, 3000, 4000, 5000, 5800]), hot = T >= 3000, f1 = r.pick(hot ? [100, 200, 300] : [50, 100, 150]), m = r.pick([2, 3, 4, 5]), f2 = f1 * m, x1 = (PLANCK * f1 * 1e12) / (k * T), x2 = x1 * m, bright = (x: number) => x ** 3 / (Math.exp(x) - 1), value = bright(x2) / bright(x1);
        const low = num(Math.exp(x1) - 1, 4), high = num(Math.exp(x2) - 1, 4);
        if (x2 > 12 || value < 1e-3) return null;
        return choose({
          question: `The light in an oven at ${num(T)} K has a brightness that goes as f³/(e^x − 1), where f is the frequency and x = h f/(k T). At ${num(f1)} × 10¹² cycles per second, x is ${num(x1, 4)}. How many times as bright is the light at ${num(f2)} × 10¹² cycles per second?`,
          right: { value, why: `f³ grows ${m ** 3} times. But e^x − 1 grows from ${low} to ${high}. Together that makes ${num(value)}.` },
          wrong: [
            { value: m * m, why: "That's the old law, where the brightness goes as f². It gives every oscillator a full kT.", mistake: "always-full-kt", work: [`${m}² = ${m * m}`] },
            { value: m ** 3 * Math.exp(x1 - x2), why: "You left out the −1 in both places. When x is small, that makes a big difference.", mistake: "miscounted", work: [`${m ** 3} × e^(${num(x1, 4)} − ${num(x2, 4)}) = ${num(m ** 3 * Math.exp(x1 - x2))}`] },
            { value: value / m ** 3, why: "You only took e^x − 1. But the f³ in front has grown too.", mistake: "one-of-two", work: [`${low} / ${high} = ${num(value / m ** 3)}`] },
            { value: m ** 3, why: "You only took f³. But the average energy of the oscillators has changed too.", mistake: "one-of-two", work: [`${m}³ = ${m ** 3}`] },
            { value: 1 / value, why: "You turned the ratio over.", mistake: "upside-down", work: [`${num(bright(x1))} / ${num(bright(x2))} = ${num(1 / value)}`] },
          ],
          solution: [`The frequency is ${m} times as high, so x is ${m} times as large: ${num(x2, 4)}.`, `f³ grows ${m} × ${m} × ${m} = ${m ** 3} times.`, `e^x − 1 goes from ${low} to ${high}.`, `The brightness changes by ${m ** 3} × ${low} / ${high} = ${num(value)}.`],
          sense: `The peak is where x is about 2.8. ${x1 > 2.8 ? "Both are past it, so the curve is already going down." : x2 < 2.8 ? "Both are before it, so the curve is still going up." : "One is before it and the other past it, so the two effects work against each other."}`,
          // f² oscillators, each with the energy found by counting the rungs.
          proof: () => (m * m * rungs(x2).lumps * x2) / (rungs(x1).lumps * x1),
        }, (v) => `${num(v)} times`, (w) => (r.chance(0.4) ? r.shuffle(w.filter((q) => (q.value as number) > value)) : r.shuffle(w)));
      }
      const [what, lump] = r.pick([["a vibration in hydrogen gas", 0.52], ["a vibration in nitrogen gas", 0.29], ["a vibration in oxygen gas", 0.19], ["an oscillator that gives out yellow light", 2.1], ["an oscillator that gives out blue light", 2.7], ["an oscillator that gives out near infrared light", 1.2], ["a vibration of the atoms in a diamond", 0.15], ["a vibration in chlorine gas", 0.069]] as const), n = r.pick([1, 0.5, 0.25, 0.1, 2, 0.2]), L = round(Math.log(1 + 1 / n)), kev = 8.617e-5, value = lump / (kev * L);
      if (value > (/chlorine|diamond/.test(what) ? 1600 : / gas$/.test(what) ? 4000 : 60000) || value < 240) return null;
      return {
        question: `For ${what}, one lump is ${lump} eV. At what temperature does it hold ${n === 1 ? "one lump" : `${n} lumps`} on average? (k = 8.62 × 10⁻⁵ eV/K, and e^(${num(L)}) = ${num(1 + 1 / n)})`,
        right: { value, why: `1/(e^x − 1) = ${n} gives e^x = ${num(1 + 1 / n)}, so x = ${num(L)} and T = ${lump} / (${num(L)} × 8.62 × 10⁻⁵) = ${num(value)} K.` },
        wrong: [
          { value: (n * lump) / kev, why: "You set kT equal to the average energy. That's the old theory, but with lumps the average is less than kT.", mistake: "always-full-kt", work: [`${n} × ${lump} / (8.62 × 10⁻⁵) = ${num((n * lump) / kev)} K`] },
          ...(n < 1 ? [{ value: lump / kev / Math.log(1 / n), why: `You left out the −1. e^x − 1 has to be ${num(1 / n)}, so e^x is ${num(1 + 1 / n)}.`, mistake: "miscounted", work: [`e^x = ${num(1 / n)}, so x = ${num(Math.log(1 / n))}`, `T = ${num(lump / kev / Math.log(1 / n))} K`] }] : []),
          { value: (lump / kev) * L, why: `You multiplied by ${num(L)}. But x = lump/(k T), so T is the lump divided by x k.`, mistake: "upside-down", work: [`${lump} / (8.62 × 10⁻⁵) × ${num(L)} = ${num((lump / kev) * L)} K`] },
          { value: value - 273, why: "That's the temperature in °C. The question asks for kelvins.", mistake: "units-mixed", work: [`${num(value, 4)} − 273 = ${num(value - 273, 4)}`] },
        ],
        typed: { unit: "K", hint: `The average in lumps is 1/(e^x − 1). What does e^x have to be to make this ${n}?` },
        solution: [`The average, counted in lumps, is 1/(e^x − 1), and it has to be ${n}.`, `So e^x − 1 = ${num(1 / n)}, and e^x = ${num(1 + 1 / n)}. That makes x = ${num(L)}.`, `x = lump/(k T), so k T = ${lump} / ${num(L)} = ${n3(lump / L, 4)} eV.`, `T = ${n3(lump / L, 4)} / (8.62 × 10⁻⁵) = ${num(value)} K.`],
        sense: value > 6000 ? "That's hotter than the surface of the Sun. In a warm room, this motion is practically frozen." : value > 2000 ? "That's hotter than most furnaces. In a warm room, this motion is practically frozen." : "The old theory would need less heat than that, because it gives the motion its full share from the start.",
        proof: () => solve((t) => rungs(lump / (kev * t)).lumps - n, value / 6, value * 6),
      };
    },
  },
  {
    id: "random-walk", name: "How far a random walk gets",
    spot: "Many steps in random directions: a lost hiker, a molecule among others, light in the Sun, or a chain of links that turn freely.",
    teach: [
      "Lay two 1 m sticks end to end, in random directions. If they point the same way, you're 2 m away. If the second points back, you're at 0, and if they're at a right angle, 1.41 m. The squares average to 2 m², because for every angle that helps, there's an opposite one that hurts just as much.",
      "A third stick adds another 1 m² on average, and so does every one after it. So the square of the distance is like a bank account, and every step pays in the same amount. After N steps of length L, there's N L² in it.",
      "The distance itself is the root of that, √N × L. After 100 steps it's 10 steps, and after 10,000 it's 100. That's why wandering gets you away quickly at first and then more and more slowly. To get ten times as far, you need a hundred times as long.",
      "That's a typical distance. A single walk can end closer or farther out.",
    ],
    see: {
      demo: { widget: "walk" },
      guess: "Take 100 steps and look at the dotted ring, which marks the typical distance of 10. Before you press again: where will the ring be after 400 steps, at 40 or at 20? And will your walk end on it?",
      saw: "The ring is at 20, because √400 = 20. Your own walk sometimes ends inside it and sometimes outside. Start over a few times: about two walks in three end inside, and now and then one ends far outside.",
    },
    plan: [
      "How long is one step, and how many are there? If you're given a time, count the steps in it.",
      "Square of the distance = N × L², on average.",
      "Take the root: distance = √N × L.",
      "If you know the distance and want the steps, divide first and then square.",
      "Different kinds of steps? Add the squares of all of them.",
    ],
    say: {
      ask: "If all directions are equally likely, why doesn't a walker end up back at the start?",
      points: ["Averaged over many walkers, the position is the start", "But hardly any single walker is there", "Each new step adds to the square of the distance, on average", "So the typical distance grows as the root of the number of steps"],
      model: "If I average the positions of a thousand walkers, I do get the start, because for each one who went east there's one who went west. But that doesn't bring any of them back. A new step is as likely to help as to hurt, but on average it still adds its own square to the square of the distance. So the typical distance keeps growing, as the root of the number of steps.",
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
        const [who, unit, sizes] = r.pick([["A hiker in thick fog", "m", [0.6, 0.7, 0.8, 1]], ["A sleepwalker in a big empty square", "m", [0.5, 0.6, 0.7]], ["A beetle on a large carpet", "cm", [0.5, 1, 2, 3]], ["A blindfolded child in a meadow", "m", [0.4, 0.5, 0.6]], ["A lost robot on a level field", "m", [0.5, 1, 2, 3, 5]]] as const), L = r.pick(sizes), value = s * L;
        if (r.chance(0.4)) return {
          question: `${who} takes steps of ${L} ${unit}, each in a random direction. After how many steps is the typical distance from the start ${num(value)} ${unit}?`,
          right: { value: n, why: `In a straight line it would take ${num(value)} / ${L} = ${s} steps. A random walk needs the square of that, ${s}² = ${num(n)}.` },
          wrong: [
            { value: s, why: "That's enough steps in a straight line. In a random walk, most of them undo each other.", mistake: "steps-in-a-row", work: [`${num(value)} / ${L} = ${s}`] },
            { value: 2 * n, why: "There's no 2 in this law. R² is just N L².", mistake: "miscounted", work: [`2 × ${s}² = ${num(2 * n)}`] },
            ...(L === 1 ? [] : [{ value: value * value, why: `You squared the distance but left out the length of a step. Divide by ${L} first.`, mistake: "miscounted", work: [`${num(value)}² = ${num(value * value)}`] }]),
            { value: Math.sqrt(s), why: "You took the root. That's how you go from the number of steps to the distance. Here you're going back, so square.", mistake: "lost-root", work: [`√${s} = ${num(Math.sqrt(s))}`] },
          ],
          typed: { unit: "steps", hint: "How many steps would it take in a straight line? A random walk needs the square of that." },
          solution: [`R² = N L², so N = (R/L)².`, `R/L = ${num(value)} / ${L} = ${s}, and ${s}² = ${num(n)} steps.`],
          sense: `In a straight line, ${s} steps would be enough.`,
          proof: () => solve((q) => Math.sqrt((crowd(40) * q) / 40) * L - value, 1, 4 * n),
        };
        const made: Made = {
          question: `${who} takes ${num(n)} steps of ${L} ${unit}, each in a random direction. About how far from the start does the walk typically end?`,
          right: { value, why: `√${num(n)} = ${s}, and ${s} × ${L} = ${num(value)} ${unit}.` },
          wrong: [
            { value: n * L, why: "That's the length of the whole path. But the steps point in all directions, and most of them undo each other.", mistake: "steps-in-a-row", work: [`${num(n)} × ${L} = ${num(n * L)} ${unit}`] },
            { value: 0, why: "Averaged over many walkers, the position is the start. But a single walker hardly ever ends there.", mistake: "chance-cancels", work: ["All directions cancel: 0"] },
            { value: s * L * L, why: "You squared the length of a step and never took the root of it.", mistake: "lost-root", work: [`√${num(n)} × ${L}² = ${num(s * L * L)}`] },
            { value: value * Math.SQRT2, why: "A 2 slipped in under the root. It belongs to the grain in water, 2 k T t/μ. Here R² is just N L².", mistake: "miscounted", work: [`√(2 × ${num(n)}) × ${L} = ${num(value * Math.SQRT2)} ${unit}`] },
            { value: value / 2, why: "A half slipped in. It belongs to counting heads with coins, but here the distance is √N steps.", mistake: "miscounted", work: [`½ × √${num(n)} × ${L} = ${num(value / 2)} ${unit}`] },
          ],
          typed: { unit, hint: "With each step, the square of the distance grows by the square of a step, on average." },
          solution: [`Each step adds ${L}² to the square of the distance, on average.`, `After ${num(n)} steps R² = ${num(n)} × ${L}², so R = √${num(n)} × ${L} = ${s} × ${L} = ${num(value)} ${unit}.`],
          sense: `The whole path is ${num(n * L)} ${unit} long, which is ${s} times as much.`,
          proof: () => Math.sqrt(spread(n)) * L,
        };
        return r.chance(0.3) ? choose(made, (v) => `${num(v)} ${unit}`, (w) => r.shuffle(w)) : made;
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const f = r.pick([4, 9, 16, 25, 100, 2, 3]), t = r.pick([1, 2, 5, 10, 30]), far = r.chance(0.5);
          // How far each of them really gets in one minute or hour, and how long one can go on watching.
          const [who, unit, time, firsts, longest] = r.pick([["A molecule of perfume in still air", "cm", "minute", [3, 4, 5], 5000], ["A bacterium that keeps turning in random directions", "tenths of a millimeter", "minute", [3, 4, 5], 1500], ["A molecule of dye in a jelly", "mm", "hour", [2, 3, 4], 5000], ["A tourist who picks a random direction at every corner", "blocks", "hour", [5, 6, 7, 8], 50]] as const), d = Math.round(r.pick(firsts) * Math.sqrt(t));
          if (t * f * (far ? f : 1) > longest) return null;
          const span = t === 1 ? `1 ${time}` : `${t} ${time}s`, value = far ? t * f * f : d * Math.sqrt(f);
          if (far && f > 25) return null;
          return {
            question: far ? `${who} is typically ${d} ${unit} from the start after ${span}. After how many ${time}s, counted from the start, is it typically ${times(f)} as far away?` : `${who} is typically ${d} ${unit} from the start after ${span}. What is the typical distance from the start after ${num(t * f)} ${time}s?`,
            right: { value, why: far ? `To get ${f} times as far takes ${f}² = ${f * f} times as long: ${f * f} × ${t} = ${num(value)} ${time}s.` : `In ${f} times the time, the distance gets √${f} = ${num(Math.sqrt(f))} times as large: ${num(value)} ${unit}.` },
            wrong: far ? [
              { value: t * f, why: "That would be right for a straight walk at a steady speed. A random walk gets away more and more slowly.", mistake: "steps-in-a-row", work: [`${f} × ${t} = ${num(t * f)}`] },
              { value: t * Math.sqrt(f), why: "You used the root the wrong way around. Going farther takes longer by the square, not by the root.", mistake: "lost-root", work: [`√${f} × ${t} = ${num(t * Math.sqrt(f))}`] },
              { value: 2 * t * f * f, why: "A factor of 2 slipped in.", mistake: "miscounted", work: [`2 × ${f * f} × ${t} = ${num(2 * t * f * f)}`] },
            ] : [
              { value: d * f, why: "That would be right for a straight walk at a steady speed. Here, later steps undo many of the earlier ones.", mistake: "steps-in-a-row", work: [`${f} × ${d} = ${num(d * f)}`] },
              { value: d, why: "The distance does keep growing. New steps go back as often as forward, but the square of the distance still adds up.", mistake: "chance-cancels", work: [`${d}, same as before`] },
              { value: d * f * f, why: "You squared the factor. The distance goes as the root of the time.", mistake: "lost-root", work: [`${f}² × ${d} = ${num(d * f * f)}`] },
            ],
            typed: { unit: far ? `${time}s` : unit, hint: "The square of the distance grows steadily with the time." },
            solution: far ? ["The number of steps is proportional to the time, and R² is proportional to the number of steps.", `${f} times the distance means ${f} × ${f} = ${f * f} times R².`, `So it takes ${f * f} times as long: ${f * f} × ${t} = ${num(value)} ${time}s.`] : ["The number of steps is proportional to the time, and R² is proportional to the number of steps.", `${f} times the time makes R² ${f} times as large.`, `So R is √${f} = ${num(Math.sqrt(f), 4)} times as large: ${num(Math.sqrt(f), 4)} × ${d} = ${num(value)} ${unit}.`],
            sense: far ? "That's why diffusion is quick inside a tiny cell and hopeless across a room." : "A random walk makes its quickest progress at the beginning.",
            proof: () => (far ? solve((q) => Math.sqrt((crowd(30) * q) / t) - f * Math.sqrt(crowd(30)), t, t * f * f * 4) : (d * Math.sqrt(crowd(10 * f))) / Math.sqrt(crowd(10))),
          };
        }
        if (kind === 1) {
          const links = r.pick([100, 400, 900, 1600, 2500, 10000, 40000]), len = r.pick([0.3, 0.5, 0.6, 1, 1.5]), [chain, longest] = r.pick([["A long molecule of rubber", 40000], ["A long molecule of a plastic", 40000], ["A protein that has come unfolded", 900], ["A molecule of starch without branches", 2500]] as const);
          const value = Math.sqrt(links) * len;
          if (links > longest) return null;
          return {
            question: `${chain} is a chain of ${num(links)} stiff links, each ${len} nm long. In a liquid, every link points in its own random direction. How far apart are the two ends, typically?`,
            right: { value, why: `The chain is a random walk: √${num(links)} × ${len} = ${num(value)} nm.` },
            wrong: [
              { value: links * len, why: "That's how long the chain is when you pull it straight. Left alone, it's a tangle.", mistake: "steps-in-a-row", work: [`${num(links)} × ${len} = ${num(links * len)} nm`] },
              { value: 0, why: "Averaged over all directions, the arrow from one end to the other is zero. But its length isn't.", mistake: "chance-cancels", work: ["All directions cancel: 0"] },
              { value: Math.sqrt(links * len), why: "You took the root of the whole length. The root belongs only to the number of links.", mistake: "lost-root", work: [`√(${num(links)} × ${len}) = ${num(Math.sqrt(links * len))}`] },
            ],
            typed: { unit: "nm", hint: "Follow the chain from one end to the other. Each link is a step in a random direction." },
            solution: ["Follow the chain, and each link is one step in a random direction.", "So the square of the distance between the ends is N L² on average.", `R = √${num(links)} × ${len} = ${num(Math.sqrt(links))} × ${len} = ${num(value)} nm.`],
            sense: `Pulled straight, it would be ${num(links * len)} nm. ${chain.includes("rubber") ? "That's why you can stretch rubber so far, and why it pulls itself back together, more strongly the warmer it is." : "So a long molecule left alone in a liquid is a loose tangle, not a straight thread."}`,
            proof: () => Math.sqrt(spread(links)) * len,
          };
        }
        const [gas, path, hits] = r.pick([["air at normal pressure", 70, 7], ["air on a high mountain", 140, 3.5], ["helium at normal pressure", 180, 7], ["carbon dioxide at normal pressure", 45, 9]] as const), [t, says] = r.pick([[1, "1 second"], [60, "1 minute"], [600, "10 minutes"], [3600, "1 hour"], [36000, "10 hours"]] as const), n = hits * 1e9 * t, value = Math.sqrt(n) * path * 1e-9 * 100;
        return {
          question: `In ${gas}, a molecule flies about ${path} nm between two hits, and it's hit ${hits} billion times a second. Each hit sends it off in a new direction. How far does it typically get in ${says}, if there's no wind? Answer in cm.`,
          right: { value, why: `It takes ${n3(n)} steps. √N is ${n3(Math.sqrt(n), 4)}, and times ${path} nm that's ${num(value)} cm.` },
          wrong: [
            { value: n * path * 1e-7, why: "That's the whole zigzag path, stretched out into a line. But every hit sends the molecule in a new direction.", mistake: "steps-in-a-row", work: [`${n3(n)} × ${path} nm = ${n3(n * path * 1e-7)} cm`] },
            { value: value / 100, why: "That's the distance in meters. The question asks for centimeters.", mistake: "units-mixed", work: [`${n3(Math.sqrt(n), 4)} × ${path} × 10⁻⁹ m = ${n3(value / 100)} m`] },
            { value: path * 1e-7, why: "That's a single step. The molecule takes billions of them, and what's left over still adds up.", mistake: "chance-cancels", work: [`${path} nm = ${n3(path * 1e-7)} cm`] },
          ],
          typed: { unit: "cm", hint: "How many steps does it take in this time? Then take the root of that number." },
          solution: [`In ${says} it takes ${hits} × 10⁹ × ${num(t)} = ${n3(n)} steps.`, `The root of that is ${n3(Math.sqrt(n), 4)}.`, `Each step is ${path} × 10⁻⁹ m long, so R = ${n3(Math.sqrt(n), 4)} × ${path} × 10⁻⁹ = ${n3(value / 100)} m.`, `That's ${num(value)} cm.`],
          sense: "The molecule is as fast as a bullet and still hardly gets anywhere. If you smell perfume across a room right away, a draft carried it.",
          proof: () => Math.sqrt(spread(n)) * path * 1e-7,
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const L = r.pick([0.2, 0.5, 1, 2, 5]), R = r.pick([3, 5, 7]) * 1e8, inner = R === 7e8 ? "the whole Sun, 7 × 10⁸ m" : `the inner ${num(R / 1e8)} × 10⁸ m of the Sun`, value = ((R * R) / (L * 1e-3) / LIGHT / 3.156e7) / 1000;
        return {
          question: `Light made in the middle of the Sun gets sent in a new direction after every ${L} mm or so. It has to get through ${inner}. Roughly how many thousands of years does that take? (Light travels 3 × 10⁸ m in a second, and a year has 3.16 × 10⁷ s.)`,
          right: { value, why: `It needs (R/L)² = ${n3((R / (L * 1e-3)) ** 2)} steps. Together they're ${n3((R * R) / (L * 1e-3))} m long, and light needs ${num(value)} thousand years for that.` },
          wrong: [
            { value: R / LIGHT, why: "That's the time for a straight flight, in seconds. But the light gets a new direction after every tiny step.", mistake: "steps-in-a-row", work: [`${n3(R)} / (3 × 10⁸) = ${num(R / LIGHT)} s`] },
            { value: value * 1000, why: "That's the time in years. The question asks for thousands of years.", mistake: "units-mixed", work: [`${n3(value * 1000)} years`] },
            { value: value * 2, why: "There's no 2 in R² = N L².", mistake: "miscounted", work: [`2 (R/L)² steps give ${num(2 * value)}`] },
          ],
          typed: { unit: "thousand years", hint: "How many steps does a random walk need to get that far? How long are they all together, and how long does light take for that?" },
          solution: [`In a straight line it would be R/L = ${n3(R / (L * 1e-3))} steps. A random walk needs the square of that, ${n3((R / (L * 1e-3)) ** 2)}.`, `All these steps together are ${n3((R / (L * 1e-3)) ** 2)} × ${n3(L * 1e-3)} m = ${n3((R * R) / (L * 1e-3))} m long.`, `Light needs ${n3((R * R) / (L * 1e-3))} / (3 × 10⁸) = ${n3((R * R) / (L * 1e-3) / LIGHT)} s for that.`, `A year has 3.16 × 10⁷ s, so that's ${n3(value * 1000)} years.`],
          sense: `A straight flight would take about ${many(Math.round(R / LIGHT), "second")}. So the energy in the sunlight on your hand is very old.`,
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
          question: `${who} walks at random, with a new direction before each step: ${num(n1)} steps of ${L1} m ${first}, and then ${num(n2)} steps of ${L2} m ${second}. How far from the start does the walk typically end?`,
          right: { value: c * i, why: `The first part alone gives ${num(a * i)} m and the second ${num(b * i)} m. The squares add: √(${num(a * i)}² + ${num(b * i)}²) = ${num(c * i)} m.` },
          wrong: [
            { value: (a + b) * i, why: "You added the two distances as if both parts went in the same direction. The second part can go anywhere.", mistake: "steps-in-a-row", work: [`${num(a * i)} + ${num(b * i)} = ${num((a + b) * i)} m`] },
            { value: n1 * L1 + n2 * L2, why: "That's the length of the whole path. Most of the steps undo each other.", mistake: "steps-in-a-row", work: [`${num(n1)} × ${L1} + ${num(n2)} × ${L2} = ${num(n1 * L1 + n2 * L2)} m`] },
            { value: Math.abs(b - a) * i, why: "The two parts don't cancel either. The second one is as likely to help as to hurt.", mistake: "chance-cancels", work: [`${num(Math.max(a, b) * i)} − ${num(Math.min(a, b) * i)} = ${num(Math.abs(b - a) * i)} m`] },
            { value: b * i, why: "That's the second part alone. But the first one already led away from the start.", mistake: "stopped-early", work: [`√${num(n2)} × ${L2} = ${num(b * i)} m`] },
          ],
          typed: { unit: "m", hint: "Every step adds its own square to R², on average. Add up what both kinds put in." },
          solution: ["On average, every step adds the square of its own length to R².", `The first part adds ${num(n1)} × ${L1}² = ${num(n1 * L1 * L1)}, and the second ${num(n2)} × ${L2}² = ${num(n2 * L2 * L2)}.`, `Together R² = ${num(c * c * i * i)}, and the root is ${num(c * i)} m.`],
          sense: `The larger part dominates. By itself it would give ${num(Math.max(a, b) * i)} m.`,
          proof: () => Math.sqrt(spread(n1) * L1 * L1 + spread(n2) * L2 * L2),
        };
      }
      const L = r.pick([0.5, 0.6, 0.8, 1]), cm = r.pick([1, 2, 4, 5, 10]), n = round((L / (cm / 100)) ** 2, 9), who = r.pick(["A hiker in fog", "A robot on a gentle slope", "A sleepwalker in a windy square"]);
      if (!Number.isInteger(n)) return null;
      return {
        question: `${who} takes steps of ${L} m in random directions. But each step also ends ${cm} cm farther east than intended. After how many steps is this steady drift as large as the typical distance from the wandering itself?`,
        right: { value: n, why: `The drift is ${cm} cm × N, and the wandering is ${num(L * 100)} cm × √N. They're equal when √N = ${num(L * 100)} / ${cm} = ${num((L * 100) / cm)}.` },
        wrong: [
          { value: (L * 100) / cm, why: "That would be right if the wandering didn't grow at all. But it grows too, as the root of the number of steps.", mistake: "one-of-two", work: [`${num(L * 100)} / ${cm} = ${num((L * 100) / cm)}`] },
          { value: Math.sqrt((L * 100) / cm), why: "√N is the ratio of the two lengths. To get N you have to square it, not take another root.", mistake: "lost-root", work: [`√(${num(L * 100)} / ${cm}) = ${num(Math.sqrt((L * 100) / cm))}`] },
          { value: 2 * n, why: "A factor of 2 slipped in.", mistake: "miscounted", work: [`2 × (${num(L * 100)} / ${cm})² = ${num(2 * n)}`] },
        ],
        typed: { unit: "steps", hint: "One of the two grows as N, the other as √N. Set them equal." },
        solution: [`The drift just adds up. After N steps it's N × ${cm} cm.`, `The wandering grows as the root: √N × ${num(L * 100)} cm.`, `They're equal when N × ${cm} = √N × ${num(L * 100)}, so √N = ${num(L * 100)} / ${cm} = ${num((L * 100) / cm)}.`, `N = ${num((L * 100) / cm)}² = ${num(n)} steps.`],
        sense: "In the long run, a small steady drift always beats a large random motion. That's a danger in careful measurements: averaging gets rid of random errors, but not of a steady one.",
        proof: () => { let m = 0, square = 0; do { m++; square += L * L; } while (m * (cm / 100) < Math.sqrt(square) * (1 - 1e-9)); return m; },
      };
    },
  },
  {
    id: "wandering-grain", name: "How far a grain wanders",
    spot: "A grain or a droplet dances in a liquid, and you have to find how far it gets in a certain time, or what changes that. The law is x² = 2 k T t/μ.",
    teach: [
      "Two things decide how a grain wanders. Heat pushes it around, so kT is on top. The liquid holds it back, so the drag μ is on the bottom. And because it's a random walk, the square of the distance grows with the time: x² = 2 k T t/μ along one line.",
      "Where is the mass? Give a light grain and a heavy grain of the same size the same kick. The light one starts off faster, but the water stops it sooner. The heavy one starts slowly and coasts longer. Both stop after the same distance, the kick divided by the drag, so the mass doesn't matter.",
      "The drag depends on the size of the grain and on how thick the liquid is. A ball with twice the radius has twice the drag, so x² is half as large, and x is 1/√2 of what it was. In honey the drag is thousands of times larger than in water, so you hardly see any dance there.",
      "Along one line it's 2 k T t/μ. In all three directions together it's three times that, 6 k T t/μ.",
    ],
    see: {
      demo: { plot: "grainwalk" },
      guess: "A grain with a radius of half a thousandth of a millimeter gets 7.2 thousandths of a millimeter away in one minute. How far will a grain twice as large get? Half as far?",
      saw: "It gets 5.1 away, not 3.6. The drag is twice as large, so x² is half, and x is 7.2/√2. To get only half as far, a grain has to be four times as large. Thicker liquid does the same: four times as thick, half as far.",
    },
    plan: [
      "What has changed: the temperature, the time, the size of the grain, or the liquid?",
      "The drag goes as the radius and as the thickness of the liquid. The mass doesn't matter.",
      "Work out x² = 2 k T t/μ along one line, or R² = 6 k T t/μ in space.",
      "Take the root at the end.",
    ],
    say: {
      ask: "A gold grain and a plastic grain of the same size wander equally far in water. How can that be, when gold is so much heavier?",
      points: ["After each kick, the light one is faster but gets stopped sooner", "The heavy one is slower but coasts longer", "The distance after a kick is the same for both", "The drag depends only on size and shape"],
      model: "A kick gives the plastic grain more speed, because it's light. But the water also stops it sooner. The gold grain starts slowly and coasts longer. If you work it out, both have gone the same distance when they stop, because that distance is the kick divided by the drag. The drag depends on size and shape, and those are the same. So they wander equally far, and only the sinking is different.",
    },
    step: "Take the average",
    make: (r, level): Made | null => {
      /** Follows the averages of x v and x² in small steps, for a grain that forgets its start quickly. Any mass will do. */
      const follow = (T: number, mu: number, t: number) => { const n = 4000, dt = t / n, m = (mu * t) / 400; let xv = 0, x2 = 0; for (let i = 0; i < n; i++) { const before = xv; xv = (xv * (1 - (mu * dt) / m / 2) + ((k * T) / m) * dt) / (1 + (mu * dt) / m / 2); x2 += (before + xv) * dt; } return x2 + (2 * k * T * m) / (mu * mu); };
      const drag = (a: number, thick = 1) => 6 * Math.PI * 1e-3 * a * 1e-6 * thick;
      const thing = r.pick(["grain of resin", "drop of fat", "plastic ball", "speck of clay", "glass bead"]);
      if (level === 1) {
        const f = r.pick([4, 9, 16, 25, 2, 3]), d = r.pick([2, 3, 4, 5, 6, 8, 10, 12]), by = r.int(0, 4), s = Math.sqrt(f), first = `A tiny ${thing} in water typically gets ${d} thousandths of a millimeter to the side in a certain time.`;
        const unit = "thousandths of a mm", hint = "x² = 2 k T t/μ. How does μ change, and what does that do to x²?";
        if (by !== 4 && [0, 3].includes(by) ? d * s === 1 : d / s === 1) return null;
        if (by === 4) {
          const [stuff, m] = r.pick([["gold", 19], ["lead", 11], ["iron", 8], ["silver", 10], ["glass", 2.5], ["copper", 9]] as const);
          return {
            question: `${first.replace(thing, "plastic ball")} A ball of ${stuff} is the same size but has ${m} times the mass. How far to the side does it get in the same time, in the same water?`,
            right: { value: d, why: "Equally far. There's no mass in x² = 2 k T t/μ, and the drag is the same, because it depends only on the size and the liquid." },
            wrong: [
              { value: d / Math.sqrt(m), why: "You let the weight hold it back. It does start more slowly after each kick, but it also coasts longer.", mistake: "weight-for-drag", work: [`${d} / √${m} = ${num(d / Math.sqrt(m))}`] },
              { value: d * Math.sqrt(m), why: "It does coast longer after each kick. But it also starts more slowly, and the two cancel.", mistake: "one-of-two", work: [`${d} × √${m} = ${num(d * Math.sqrt(m))}`] },
              { value: d / m, why: "The mass doesn't affect how far it wanders at all, with a root or without one.", mistake: "weight-for-drag", work: [`${d} / ${m} = ${num(d / m)}`] },
            ],
            typed: { unit, hint },
            solution: ["x² = 2 k T t/μ. Go through the letters: k, T and t are the same.", "The drag μ of a ball depends on its radius and on the liquid, and those are the same too.", `The mass isn't in the law at all. So it gets just as far, ${d} thousandths of a millimeter.`],
            sense: `The ball of ${stuff} does sink faster, but that's a separate, steady motion downward.`,
            proof: () => { const far = (mass: number) => { let v = 1 / mass, x = 0; const dt = mass / 2000; while (v > 1e-5 / mass) { x += v * dt * 0.5; v -= (v / mass) * dt; x += v * dt * 0.5; } return x; }; return (d * far(m)) / far(1); },
          };
        }
        const up = by === 0 || by === 3, value = up ? d * s : d / s, heavy = f ** 3;
        const change = [`in ${times(f)} the time`, `in the same time if the liquid is ${times(f)} as thick`, `in the same time if it's ${times(f)} as wide, and so ${num(heavy)} times as heavy`, `in the same time if it's only 1/${f} as wide, and so ${num(heavy)} times lighter`][by];
        return {
          question: `${first} How far does it get ${change}?`,
          right: { value, why: `x² goes ${up ? "up" : "down"} by a factor of ${f}, so x goes ${up ? "up" : "down"} by a factor of √${f} = ${num(s, 4)}.${by >= 2 ? " The drag goes as the width, and the mass doesn't count." : ""}` },
          wrong: [
            ...(by >= 2 ? [{ value: up ? d * f ** 1.5 : d / f ** 1.5, why: "You used the weight, which goes as the cube of the width. What counts is the drag, and that goes as the width itself.", mistake: "weight-for-drag", work: [`${d} ${up ? "×" : "/"} √${num(heavy)} = ${num(up ? d * f ** 1.5 : d / f ** 1.5)}`] }] : []),
            { value: up ? d * f : d / f, why: "That would be right for x². The distance itself changes only by the root of that.", mistake: "lost-root", work: [`${d} ${up ? "×" : "/"} ${f} = ${num(up ? d * f : d / f)}`] },
            { value: up ? d / s : d * s, why: by === 0 ? "With more time, it has to get farther." : `${by === 1 ? "A thicker liquid" : up ? "A smaller grain" : "A larger grain"} ${up ? "is held back less, so it has to get farther" : "means more drag, so it has to get less far"}.`, mistake: "upside-down", work: [`${d} ${up ? "/" : "×"} ${num(s, 4)} = ${num(up ? d / s : d * s)}`] },
            ...(by === 0 ? [{ value: d, why: "The distance does keep growing. New steps go back as often as forward, but the square of the distance still adds up.", mistake: "chance-cancels", work: [`${d}, same as before`] }] : []),
            ...(by === 1 ? [{ value: d, why: "A thicker liquid does kick harder and drag harder, and for the average speed the two cancel. But the grain loses that speed sooner after each kick, so the pieces of the zigzag get shorter.", mistake: "one-of-two", work: [`${d}, same as before`] }] : []),
          ],
          typed: { unit, hint },
          solution: [`x² = 2 k T t/μ, and the drag μ of a ball goes as its width and as the thickness of the liquid.${by >= 2 ? " There's no mass in it." : ""}`, `Here ${by === 0 ? `t is ${f} times as large, so x² is ${f} times as large` : up ? `μ is ${f} times smaller, so x² is ${f} times as large` : `μ is ${f} times as large, so x² is ${f} times smaller`}.`, `x changes by √${f} = ${num(s, 4)}: ${d} ${up ? "×" : "/"} ${num(s, 4)} = ${num(value)} thousandths of a millimeter.`],
          sense: "The root makes the differences smaller than you'd expect.",
          proof: () => d * Math.sqrt(follow(293, by === 0 ? 1e-8 : up ? 1e-8 / f : 1e-8 * f, by === 0 ? f : 1) / follow(293, 1e-8, 1)),
        };
      }
      const a = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.5, 2]), t = r.pick([10, 20, 30, 60, 100, 120, 300, 600]), tC = r.pick([17, 20, 22, 25]), T = tC + 273, mu = round(drag(a), 3);
      if (level === 2) {
        const space = r.chance(0.3), value = Math.sqrt((2 * k * T * t) / mu) * 1e6 * (space ? Math.sqrt(3) : 1), x2 = (value * 1e-6) ** 2;
        return {
          question: `A ${thing} in water at ${tC} °C has a drag of μ = ${num(mu)} kg/s. How far does it typically wander in ${t} seconds ${space ? "in space, all three directions together" : "along one line"}? Answer in thousandths of a millimeter. (k = 1.38 × 10⁻²³ J/K)`,
          right: { value, why: `${space ? "R² = 6 k T t/μ" : "x² = 2 k T t/μ"} = ${n3(x2)} m², and the root is ${num(value)} thousandths of a millimeter.` },
          wrong: [
            { value: space ? value / Math.sqrt(3) : value * Math.sqrt(3), why: space ? "That's the distance along one line. In space, each of the three directions adds its part to R²." : "You counted all three directions. Along one line it's 2 k T t/μ, not 6.", mistake: "miscounted", work: [`√(${space ? 2 : 6} k T t/μ) = ${num(space ? value / Math.sqrt(3) : value * Math.sqrt(3))}`] },
            { value: value / Math.sqrt(2), why: space ? "It's 6 k T t/μ, not 3 k T t/μ. x² grows at the rate 2 x v, and that brings in the 2." : "You left out the 2. It's there because x² grows at the rate 2 x v.", mistake: "miscounted", work: [`√(${space ? "3 " : ""}k T t/μ) = ${num(value / Math.sqrt(2))}`] },
            { value: value * Math.sqrt(tC / T), why: `You used ${tC} for T. But T counts from absolute zero, so it's ${T} K.`, mistake: "units-mixed", work: [`√(${space ? 6 : 2} k × ${tC} × ${t} / μ) = ${num(value * Math.sqrt(tC / T))}`] },
          ],
          typed: { unit: "thousandths of a mm", hint: `${space ? "In space R² = 6 k T t/μ" : "Along one line x² = 2 k T t/μ"}, with T in kelvins. Take the root, and then convert from meters.` },
          solution: [`T = ${T} K, so kT = 1.38 × 10⁻²³ × ${T} = ${n3(k * T)} J.`, `${space ? "R² = 6" : "x² = 2"} × ${n3(k * T)} × ${t} / ${under(mu)} = ${n3(x2)} m².`, `The root is ${n3(value * 1e-6)} m.`, `That's ${num(value)} thousandths of a millimeter.`],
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
          question: `${what} has a drag of μ = ${num(mu)} kg/s. How many seconds does it typically take to wander ${way} thousandths of a millimeter ${over}, along one line, at ${tC} °C? (k = 1.38 × 10⁻²³ J/K)`,
          right: { value, why: `t = μ x²/(2 k T) = ${num(value)} s.` },
          wrong: [
            { value: value * 2, why: "You left out the 2 on the bottom. x² = 2 k T t/μ.", mistake: "miscounted", work: [`μ x²/(k T) = ${num(value * 2)} s`] },
            { value: value / 3, why: "You used the law for all three directions. Along one line it's 2 k T t/μ.", mistake: "miscounted", work: [`μ x²/(6 k T) = ${num(value / 3)} s`] },
            { value: (value * T) / tC, why: `You used ${tC} for T. But T counts from absolute zero, so it's ${T} K.`, mistake: "units-mixed", work: [`μ x²/(2 k × ${tC}) = ${num((value * T) / tC)} s`] },
          ],
          typed: { unit: "s", hint: "Solve x² = 2 k T t/μ for t, and turn the distance into meters first." },
          solution: [`x² = 2 k T t/μ, so t = μ x²/(2 k T).`, `x = ${way} × 10⁻⁶ m, so x² = ${n3((way * 1e-6) ** 2)} m².`, `2 k T = 2 × 1.38 × 10⁻²³ × ${T} = ${n3(2 * k * T)} J.`, `t = ${n3(mu)} × ${n3((way * 1e-6) ** 2)} / ${under(2 * k * T)} = ${num(value)} s.`],
          sense: `To get ten times as far, it would need a hundred times as long. ${value > 3600 ? "That's why large bodies need blood that flows." : "Over distances this short, wandering is quick enough, and small cells live by it."}`,
          proof: () => solve((q) => Math.sqrt(follow(T, mu, q)) - way * 1e-6, value / 9, value * 9),
        };
      }
      // How much heavier each kind is than water, in kg for each cubic meter.
      const [heavy, extra] = r.pick([["grain of resin", 190], ["plastic ball", 50], ["speck of clay", 1600], ["glass bead", 1500]] as const), weight = round((4 / 3) * Math.PI * (a * 1e-6) ** 3 * extra * g, 3), sink = round((weight / mu) * 1e6, 3);
      if (sink < 0.02 || sink > 20) return null;
      const m2 = weight / (sink * 1e-6), value = Math.sqrt((2 * k * T * t) / m2) * 1e6;
      return {
        question: `A ${heavy} weighs ${num(weight)} N in water. It sinks slowly and steadily, ${many(sink, "thousandth")} of a millimeter each second. How far does it typically wander to the left or right in ${t} seconds, at ${tC} °C? Answer in thousandths of a millimeter. (k = 1.38 × 10⁻²³ J/K)`,
        right: { value, why: `The sinking gives you the drag: μ = weight / speed = ${n3(m2)} kg/s. Then x² = 2 k T t/μ, and x is ${num(value)} thousandths of a millimeter.` },
        wrong: [
          { value: sink * t, why: "That's how far it sinks in this time. Sinking is a steady motion downward, but the question asks about the wandering to the left or right.", mistake: "steps-in-a-row", work: [`${num(sink)} × ${t} = ${num(sink * t)}`] },
          { value: value * Math.sqrt(3), why: "Left or right is motion along one line, so it's 2 k T t/μ. With a 6, you count all three directions.", mistake: "miscounted", work: [`√(6 k T t/μ) = ${num(value * Math.sqrt(3))}`] },
          { value: value * Math.sqrt(tC / T), why: `You used ${tC} for T. But T counts from absolute zero, so it's ${T} K.`, mistake: "units-mixed", work: [`√(2 k × ${tC} × ${t} / μ) = ${num(value * Math.sqrt(tC / T))}`] },
          { value: value / Math.sqrt(2), why: "You left out the 2 in 2 k T t/μ.", mistake: "miscounted", work: [`√(k T t/μ) = ${num(value / Math.sqrt(2))}`] },
        ],
        typed: { unit: "thousandths of a mm", hint: "When it sinks steadily, the drag μ v exactly balances its weight in water. That gives you μ." },
        solution: [`When it sinks steadily, the drag exactly balances the weight: μ v = ${num(weight)} N.`, `So μ = ${num(weight)} / (${num(sink)} × 10⁻⁶) = ${n3(m2)} kg/s.`, `x² = 2 k T t/μ = 2 × 1.38 × 10⁻²³ × ${T} × ${t} / ${under(m2)} = ${n3((value * 1e-6) ** 2)} m².`, `The root is ${num(value)} thousandths of a millimeter.`],
        sense: sink * t > value ? "Here it sinks farther than it wanders. Sinking grows with the time, and wandering only as its root." : "In such a short time it wanders farther than it sinks. Give it longer, and the sinking wins.",
        proof: () => Math.sqrt(follow(T, m2, t)) * 1e6,
      };
    },
  },
  {
    id: "counting-atoms", name: "From a dancing grain to the number of atoms",
    spot: "You're given measured distances of grains, and you want k, the number of molecules in a mole, or the mass of one molecule.",
    teach: [
      "Say you want to know how many beans are in a sack, but you're not allowed to open it. You can weigh the sack. If someone also tells you what a single bean weighs, you divide, and you're done.",
      "The gas law is the sack. The gas constant R = 8.31 J/K is for a whole mole, and it's k times the number of molecules in it. Anyone could measure R. The single bean is k, which sets one molecule's share of heat, and it seemed far too small to measure.",
      "The dancing grain gives us that bean. It has the same share of heat as a single molecule, and yet it's large enough to see. In its law x² = 2 k T t/μ, k is the only unknown. For the rest you need a watch, a thermometer, a microscope, and the drag, which you get from how fast the grain sinks.",
      "Then R/k is the number of molecules in a mole, 6.0 × 10²³. And since a mole of hydrogen is 2 grams, you can find the mass of one molecule by dividing.",
    ],
    see: {
      demo: { plot: "grainwalk" },
      guess: "Read off how far a grain of radius 0.5 gets in a minute, and work out k = μ x²/(2 T t) with μ = 9.4 × 10⁻⁹ kg/s, T = 293 K and t = 60 s. Then take radius 1, with twice the drag. Will you get a different k?",
      saw: "The distances are 7.2 and 5.1 thousandths of a millimeter, and both times k comes out at about 1.39 × 10⁻²³ J/K. The large grain has twice the drag, but its x² is half as large. Every grain gives the same number, and that's what convinced people.",
    },
    plan: [
      "Square the distances first, and then average the squares, never the other way around.",
      "Solve x² = 2 k T t/μ for k: k = μ x²/(2 T t).",
      "Put in plain units: meters, kelvins, seconds, kg/s.",
      "The number of molecules in a mole is R/k. The mass of one molecule is the mass of a mole divided by that number.",
      "Compare with 1.38 × 10⁻²³ and 6.02 × 10²³. Within a few percent is good for a measurement like this.",
    ],
    say: {
      ask: "How can someone with a microscope and a watch find out how many atoms there are in a gram of hydrogen?",
      points: ["The grain has the same share of heat as one molecule", "How far it wanders tells you k, which sets that share", "The gas constant is k times the number of molecules in a mole", "So dividing gives you that number", "There are two atoms in each molecule, and half a mole in a gram"],
      model: "I watch grains in water and note how far they get in half a minute. That distance depends on k, which sets how much heat energy a single thing gets, because the grain behaves like one huge molecule. So I can work out k. From gases I know the constant for a whole mole, 8.31 joules per degree, and that's k times the number of molecules. I divide the two and get 6 × 10²³ molecules in 2 grams of hydrogen. One gram has half as many, but each has two atoms. So one gram of hydrogen is about 6 × 10²³ atoms.",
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
            question: `A mole of ${stuff} is ${M} grams, and it contains 6.02 × 10²³ ${piece}s. What is the mass of one ${piece}, in units of 10${raised(power)} kg?`,
            right: { value, why: `${num(M / 1000)} kg / (6.02 × 10²³) = ${n3(value * scale)} kg.` },
            wrong: [
              { value: value * 1000, why: "You left the mass in grams. In kilograms, the number is a thousand times smaller.", mistake: "units-mixed", work: [`${M} / (6.02 × 10²³) = ${n3(value * scale * 1000)}`] },
              ...(atoms > 1 ? [{ value: value / atoms, why: `That would be the average mass of one atom. A molecule of ${stuff} has ${atoms} of them.`, mistake: "stopped-early", work: [`${n3(value * scale)} / ${atoms} = ${n3((value * scale) / atoms)} kg`] }] : [{ value: value / 2, why: "Each of these pieces is a single atom, so you don't need a 2.", mistake: "miscounted", work: [`${n3(value * scale)} / 2 = ${n3((value * scale) / 2)} kg`] }]),
              { value: 6.022 / M, why: "You turned the fraction over. The mass is shared among the pieces, so their number goes on the bottom.", mistake: "upside-down", work: [`6.02 / ${M} = ${num(6.022 / M)}`] },
            ],
            typed: { unit: `× 10${raised(power)} kg`, hint: "Turn the grams into kilograms, and share them among all the pieces." },
            solution: [`${M} grams are ${num(M / 1000)} kg.`, `Shared among 6.02 × 10²³ ${piece}s, that makes ${num(M / 1000)} / (6.02 × 10²³) = ${n3(value * scale)} kg.`],
            sense: "For comparison, a hydrogen atom has a mass of 1.67 × 10⁻²⁷ kg, and no other atom is lighter.",
            proof: () => solve((q) => q * scale * AVOGADRO * 1000 - M, 1e-3, 1e3),
          };
        }
        const grams = r.pick([1, 2, 3, 5, 6, 10, 12, 20, 50, 100]), n = (grams / M) * AVOGADRO, power = Math.floor(Math.log10(n)), value = n / 10 ** power;
        return {
          question: `How many ${piece}s are there in ${grams} ${grams === 1 ? "gram" : "grams"} of ${stuff}? A mole of it is ${M} grams and contains 6.02 × 10²³. Answer in units of 10${raised(power)}.`,
          right: { value, why: `${grams} / ${M} of a mole, times 6.02 × 10²³, is ${n3(n)}.` },
          wrong: [
            { value: ((M / grams) * AVOGADRO) / 10 ** power, why: "You turned the fraction over. More grams have to contain more of them, so the grams go on top.", mistake: "upside-down", work: [`${M} / ${grams} × 6.02 × 10²³ = ${n3((M / grams) * AVOGADRO)}`] },
            { value: (grams * AVOGADRO) / 10 ** power, why: `You counted a whole mole for each gram. But a mole of ${stuff} is ${M} grams.`, mistake: "miscounted", work: [`${grams} × 6.02 × 10²³ = ${n3(grams * AVOGADRO)}`] },
            { value: value * 1000, why: "You mixed up grams and kilograms. Both masses are in grams here, so you don't need to convert anything.", mistake: "units-mixed", work: [`1,000 × ${n3(n)}`] },
            ...(atoms > 1 ? [{ value: value * atoms, why: "That's the number of atoms. The question asks for molecules.", mistake: "stopped-early", work: [`${atoms} × ${n3(n)} = ${n3(atoms * n)}`] }] : []),
          ],
          typed: { unit: `× 10${raised(power)}`, hint: "How many moles is that, or what fraction of one?" },
          solution: [`${grams} ${grams === 1 ? "gram is" : "grams are"} ${grams} / ${M} = ${num(grams / M, 4)} ${grams < M ? "of a mole" : grams === M ? "mole" : "moles"}.`, `So there are ${num(grams / M, 4)} × 6.02 × 10²³ = ${n3(n)} ${piece}s.`],
          sense: "For comparison, all the people who ever lived come to about 10¹¹. This number is practically impossible to imagine.",
          proof: () => grams / 1000 / (M / 1000 / AVOGADRO) / 10 ** power,
        };
      }
      const mu = round(6 * Math.PI * 1e-3 * r.pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8, 1]) * 1e-6, 2), T = r.pick([288, 290, 293, 295, 298]), t = r.pick([20, 30, 60, 100, 120]);
      if (level === 2) {
        const x2 = round(((2 * k * T * t) / mu) * r.pick([0.9, 0.93, 0.96, 0.98, 1.02, 1.05, 1.08, 1.12]), 2), kk = (mu * x2) / (2 * T * t), value = kk * 1e23, mole = r.chance(0.45);
        if (mole) {
          const own = (8.314 / kk) * 1e-23;
          return {
            question: `Grains in water at ${T} K have a drag of ${num(mu)} kg/s. In ${t} seconds, the average of x² along one line is ${num(x2)} m². The gas constant is 8.31 J/K. How many molecules are in a mole according to this experiment, in units of 10²³?`,
            right: { value: own, why: `k = μ x²/(2 T t) = ${n3(kk)} J/K, and 8.31 / (${n3(kk)}) = ${num(own)} × 10²³.` },
            wrong: [
              { value: own / 2, why: "You left out the 2 in 2 T t, so k came out twice too large and the number half as large.", mistake: "miscounted", work: [`μ x²/(T t) = ${n3(2 * kk)}`, `8.31 / (${n3(2 * kk)}) = ${num(own / 2)} × 10²³`] },
              { value: own * 3, why: "You used the law for all three directions. Along one line, x² goes with a 2, not a 6.", mistake: "miscounted", work: [`μ x²/(6 T t) = ${n3(kk / 3)}`, `8.31 / (${n3(kk / 3)}) = ${num(own * 3)} × 10²³`] },
              { value: value, why: "That's k, in units of 10⁻²³ J/K. The number of molecules in a mole is R divided by k.", mistake: "stopped-early", work: [`k = ${n3(kk)} J/K`] },
            ],
            typed: { unit: "× 10²³", hint: "First find k = μ x²/(2 T t). The gas constant is k times the number you want." },
            solution: [`From x² = 2 k T t/μ we get k = μ x²/(2 T t).`, `k = ${num(mu)} × ${num(x2)} / (2 × ${T} × ${t}) = ${n3(kk)} J/K.`, `The gas constant is k times the number of molecules in a mole, so that number is 8.31 / (${n3(kk)}) = ${n3(own * 1e23)}.`],
            sense: `The accepted value is 6.02 × 10²³. This one is off by ${num(Math.abs(100 * (own / 6.022 - 1)), 1)} percent, which is good for a microscope and a watch.`,
            proof: () => solve((q) => back(T, mu, t, 8.314 / (q * 1e23)) - x2, 0.5, 60),
          };
        }
        return {
          question: `Many equal grains are followed for ${t} s in water at ${T} K. Their drag is ${num(mu)} kg/s, and the average of x² along one line comes out at ${num(x2)} m². What does this measurement give for Boltzmann's constant k, in units of 10⁻²³ J/K?`,
          right: { value, why: `k = μ x²/(2 T t) = ${n3(kk)} J/K.` },
          wrong: [
            { value: value * 2, why: "You left out the 2. Along one line, x² = 2 k T t/μ.", mistake: "miscounted", work: [`μ x²/(T t) = ${n3(2 * kk)}`] },
            { value: value / 3, why: "You used the law for all three directions together, with a 6. Here x² is along one line.", mistake: "miscounted", work: [`μ x²/(6 T t) = ${n3(kk / 3)}`] },
            { value: (value * T) / (T - 273), why: `You used ${T - 273}, the temperature in °C. But T counts from absolute zero.`, mistake: "units-mixed", work: [`μ x²/(2 × ${T - 273} × ${t}) = ${n3((kk * T) / (T - 273))}`] },
          ],
          typed: { unit: "× 10⁻²³ J/K", hint: "Solve x² = 2 k T t/μ for k." },
          solution: [`x² = 2 k T t/μ, so k = μ x²/(2 T t).`, `The top is ${num(mu)} × ${num(x2)} = ${n3(mu * x2, 4)}.`, `The bottom is 2 × ${T} × ${t} = ${num(2 * T * t)}.`, `k = ${n3(mu * x2, 4)} / ${num(2 * T * t)} = ${n3(kk)} J/K.`],
          sense: `The accepted value is 1.38. This one is off by ${num(Math.abs(100 * (value / 1.381 - 1)), 1)} percent.`,
          proof: () => solve((q) => back(T, mu, t, q * 1e-23) - x2, 0.05, 20),
        };
      }
      const width = Math.sqrt((2 * k * T * t) / mu) * 1e6, steps = r.shuffle([1.6, -1.1, 0.4, -0.7, 0.9]).map((q) => Math.round(q * width * r.pick([0.85, 0.95, 1, 1.05, 1.1]) * (r.chance(0.5) ? 1 : -1))), squares = steps.map((q) => q * q), mean = squares.reduce((x, y) => x + y) / 5, plain = Math.abs(steps.reduce((x, y) => x + y)) / 5, size = steps.reduce((x, y) => x + Math.abs(y), 0) / 5, find = (m: number) => (mu * m * 1e-12) / (2 * T * t) * 1e23, value = find(mean);
      if (steps.some((q) => q === 0) || value < 0.9 || value > 1.9 || new Set(steps).size < 5) return null;
      return {
        question: `Five times, you note how far a grain in water has moved to the right in ${t} seconds, in thousandths of a millimeter: ${steps.map((q) => num(q)).join(", ")}. (A minus sign means to the left.) Its drag is ${num(mu)} kg/s, and the water is at ${T} K. What do you get for k, in units of 10⁻²³ J/K?`,
        right: { value, why: `The average of the squares is ${num(mean)} × 10⁻¹² m², and k = μ x²/(2 T t) = ${num(value)} × 10⁻²³ J/K.` },
        wrong: [
          { value: find(plain * plain), why: "You averaged the moves with their signs and squared at the end. But then pluses and minuses cancel. Square each one first.", mistake: "chance-cancels", work: [`The average of the moves is ${num(plain)}`, `${num(plain)}² = ${num(plain * plain)}, which gives k = ${num(find(plain * plain))}`] },
          { value: find(size * size), why: "You averaged the sizes and then squared. The law is about the average of the squares, and that's larger.", mistake: "lost-root", work: [`The average size is ${num(size)}`, `${num(size)}² = ${num(size * size)}, which gives k = ${num(find(size * size))}`] },
          { value: value * 5, why: "You added up the squares but didn't divide by 5.", mistake: "miscounted", work: [`The squares add up to ${num(mean * 5)}`, `That gives k = ${num(value * 5)}`] },
          { value: value * 2, why: "You left out the 2 in 2 T t.", mistake: "miscounted", work: [`μ x²/(T t) = ${num(value * 2)} × 10⁻²³`] },
        ],
        typed: { unit: "× 10⁻²³ J/K", hint: "Square every move first. Then average the squares, and put that into k = μ x²/(2 T t)." },
        solution: [
          `Square each move: ${squares.map((q) => num(q)).join(", ")}. That gets rid of the minus signs.`,
          `Their average is ${num(mean * 5)} / 5 = ${num(mean)}, in units of 10⁻¹² m².`,
          `k = μ x²/(2 T t) = ${num(mu)} × ${num(mean)} × 10⁻¹² / (2 × ${T} × ${t}).`,
          `That's ${num(value)} × 10⁻²³ J/K.`,
        ],
        sense: "With only five moves, chance still matters a lot, so you can easily be off by a third or more. Jean Perrin and his students used many hundreds.",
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
      solution: ["Molecules hit the ball from all sides, far more often than they hit the grain.", "But with that many hits, the two sides cancel almost perfectly. The difference is only a tiny fraction.", "And what's left over has a very large mass to move. The ball has the same 3/2 kT as the grain, but with its mass, that means a speed far too small to see."],
      sense: "A ball of 1 g gets about 4 millionths of a millimeter per second, which is about as fast as a hair grows.",
    },
    // A fiber has a stiffness of κ = 10⁻¹³ newton meters per radian. What is the typical trembling angle?
    ovemva: {
      idea: "typical-trembling", level: 1,
      typed: [
        { value: 0.04, why: "That's the square of the angle, counted in thousandths times thousandths. You still need the root: √0.04 = 0.2.", mistake: "stopped-early", work: ["4 × 10⁻²¹ / 10⁻¹³ = 4 × 10⁻⁸", "4 × 10⁻⁸ = 0.04 × 10⁻³ × 10⁻³"] },
        { value: 0.346, why: "You used 3 kT. The mirror can only twist one way, and that way gets a single ½ kT.", mistake: "miscounted", work: ["√(3 × 4 × 10⁻⁸) = 3.46 × 10⁻⁴"] },
        { value: 0.141, why: "The ½ is on both sides, in ½ κ θ² and in ½ kT, so it cancels.", mistake: "miscounted", work: ["√(½ × 4 × 10⁻⁸) = 1.41 × 10⁻⁴"] },
        { value: 0.0002, why: "That's the angle in radians. The question asks for thousandths of a radian.", mistake: "units-mixed", work: ["√(4 × 10⁻⁸) = 2 × 10⁻⁴ radians"] },
      ],
      solution: ["On average, heat makes the energy of twisting ½ k T, so ½ κ θ² = ½ k T.", "The halves cancel, so θ² = k T/κ = 4 × 10⁻²¹ / 10⁻¹³ = 4 × 10⁻⁸.", "The root is θ = 2 × 10⁻⁴ radians, or 0.2 thousandths of a radian."],
      sense: "As an angle, that's only about a hundredth of a degree. But a beam of light 5 m long turns it into 2 mm on the wall.",
    },
    // Someone wants to stop the trembling and pumps out nearly all the air around the mirror.
    "2z6mqc": {
      idea: "typical-trembling", level: 2, options: [{ mistake: "one-of-two" }, { mistake: "one-of-two" }, null],
      solution: ["The air does two things: its molecules kick the mirror, and they also slow it down.", "With less air there are fewer kicks and less drag. Each of those alone would change the trembling, but in opposite directions.", "The law tells us how it ends: ½ κ θ² = ½ k T. There's no air in it, only the temperature and the stiffness.", "So the size stays the same. The motion just gets smoother, because the mirror swings longer between kicks."],
      sense: "Even with no air at all, the jiggling atoms of the fiber would keep the mirror going.",
    },
    // A very sensitive radio makes a faint hiss with no station at all.
    "1s5bzln": {
      idea: "hiss", level: 1, options: [null, { mistake: "looked-for-fault" }, { mistake: "looked-for-fault" }],
      solution: ["The electrons in every wire and resistor jiggle with heat, like grains in water.", "Sometimes there are a few more at one end, sometimes at the other. That makes a small voltage that changes at random.", "The radio amplifies it, and you hear a hiss."],
      sense: "Cool the first amplifier, and the hiss gets weaker. A fault or a distant station wouldn't care.",
    },
    // A resistor hisses at 300 K. You want its voltage of noise to be half as large.
    s96zgq: {
      idea: "hiss", level: 2,
      typed: [
        { value: 150, why: "You let the voltage go as T. It's the square of the voltage that does: V² = 4 k T R Δf.", mistake: "lost-root", work: ["300 / 2 = 150 K"] },
        { value: 212, why: "You divided by √2. The root works the other way around: to halve V, you need a quarter of T.", mistake: "lost-root", work: ["300 / √2 = 212 K"] },
        { value: 1200, why: "For less noise you need less heat, so T has to go down.", mistake: "upside-down", work: ["300 × 4 = 1,200 K"] },
      ],
      solution: ["The law is V² = 4 k T R Δf. R and Δf stay the same, so V² is proportional to T.", "Half the voltage means ½ × ½ = ¼ of its square.", "So T has to be ¼ of 300 K, which is 75 K."],
      sense: "That's a little below the temperature at which nitrogen boils, 77 K. So liquid nitrogen nearly does the job.",
    },
    // An iron oven and a clay oven are equally hot. A pipe joins them, with a filter for green light.
    jwvltc: {
      idea: "same-light", level: 2, options: [{ mistake: "one-of-two" }, { mistake: "one-of-two" }, null],
      solution: ["Suppose more green light went from the clay oven to the iron one than back.", "Then the iron oven would get hotter and the clay oven colder, all by themselves, even though they started equally hot. That never happens.", "So as much goes one way as the other. The clay gives out more, the iron reflects more, and the totals are equal.", "The filter could have been any color. So the light in the two ovens is the same, color by color."],
      sense: "Otherwise you could run an engine between the two without any fuel.",
    },
    // An oscillator has lumps exactly as big as kT. What is its average energy, as a share of kT?
    qc6cu2: {
      idea: "planck-average", level: 1,
      typed: [
        { value: 1, why: "That's the old theory, with a full kT for every oscillator. It's right only when a lump is much smaller than kT.", mistake: "always-full-kt", work: ["½ kT + ½ kT = 1 kT"] },
        { value: 0.368, why: "You left out the −1 on the bottom. It comes from adding up all the rungs.", mistake: "miscounted", work: ["1 / 2.718 = 0.368"] },
        { value: 1.718, why: "You turned the fraction over. With lumps, the average has to be less than kT.", mistake: "upside-down", work: ["2.718 − 1 = 1.718"] },
        { value: 0.632, why: "That's the fraction of the oscillators on the lowest rung, 1 − 1/e. The question asks for the average energy.", mistake: "stopped-early", work: ["1 − 1 / 2.718 = 0.632"] },
      ],
      solution: ["Planck's average energy is one lump divided by e^x − 1, where x is how many kT one lump is. Here x = 1.", "So it's kT divided by 2.718 − 1 = 1.718.", "1 / 1.718 = 0.582 of kT."],
      sense: "You can check by counting. Of 1,000 oscillators, 632 hold nothing, 233 hold one lump, 86 two, 31 three, 12 four, and a few hold more. That makes 582 lumps.",
    },
    // Why does a warm oven not give out X-rays, although the old theory says it must?
    "1n2j5tx": {
      idea: "planck-average", level: 2, options: [{ mistake: "one-of-two" }, null, { mistake: "known-source" }],
      solution: ["In the old theory every oscillator has kT, even the very fast ones. Then a warm oven would be full of X-rays.", "But an oscillator can only hold whole lumps ħ ω. For X-rays, one lump is many thousand times as large as kT in a warm oven.", "The chance of having one is e^(−ħω/(k T)), and with a number that large, it's practically zero.", "So those oscillators are empty, and they give out nothing."],
      sense: "The hotter it gets, the higher the frequencies it can afford. At a million degrees, X-rays do come out.",
    },
    // The hiker takes 900 random steps of 1 m.
    "19c9jv8": {
      idea: "random-walk", level: 1,
      typed: [
        { value: 900, why: "That's the length of the whole path. But the steps point in all directions, and most of them undo each other.", mistake: "steps-in-a-row", work: ["900 × 1 = 900 m"] },
        { value: 0, why: "Averaged over many hikers, the position is the start. But a single one hardly ever ends up right there.", mistake: "chance-cancels", work: ["All directions cancel: 0"] },
        { value: 15, why: "A half slipped in. With coins, ½√N tells you how many heads too many you get. The distance is √N steps.", mistake: "miscounted", work: ["½ × √900 = 15 m"] },
        { value: 450, why: "You took half of the path. But it's the root that counts, not a fixed fraction.", mistake: "lost-root", work: ["900 / 2 = 450 m"] },
      ],
      solution: ["On average, each step adds the square of its length to R². Here that's 1 m² for every step.", "After 900 steps, R² is 900 m².", "The typical distance is the root of that: √900 = 30 m."],
      sense: "In a straight line, it would take her only 30 steps. That's what it costs her not to know the way.",
    },
    // A gold grain and a plastic grain have the same size and shape.
    gzkt0x: {
      idea: "wandering-grain", level: 2, options: [{ mistake: "one-of-two" }, { mistake: "one-of-two" }, null],
      solution: ["The law is x² = 2 k T t/μ. Look for the mass in it, and you won't find it.", "After a kick, the light grain is faster, but the water stops it sooner. The heavy one is slower and coasts longer. Both get equally far.", "What's left is the drag μ. It depends on size and shape, and those are the same.", "So both wander equally far on average."],
      sense: "Going down is different. The gold grain sinks much faster, because there its weight pulls it.",
    },
    // Many equal grains are followed for t = 60 s at T = 293 K. Find k = μ x²/(2 T t).
    n0ib1q: {
      idea: "counting-atoms", level: 2,
      typed: [
        { value: 2.73, why: "You left out the 2 on the bottom.", mistake: "miscounted", work: ["47.9 × 10⁻²⁰ / (293 × 60) = 2.73 × 10⁻²³"] },
        { value: 0.454, why: "You used the law for all three directions, with a 6. Here x² is along one line.", mistake: "miscounted", work: ["47.9 × 10⁻²⁰ / (6 × 293 × 60) = 0.454 × 10⁻²³"] },
        { value: 81.8, why: "You left out the 60 seconds. x² grows with the time, so you have to divide by it.", mistake: "miscounted", work: ["47.9 × 10⁻²⁰ / (2 × 293) = 81.8 × 10⁻²³"] },
        { value: 19.98, why: "You put 20 °C into the formula. But T counts from absolute zero, so it's 293 K.", mistake: "units-mixed", work: ["47.9 × 10⁻²⁰ / (2 × 20 × 60) = 20 × 10⁻²³"] },
      ],
      solution: ["The top is 9.4 × 10⁻⁹ × 5.1 × 10⁻¹¹ = 47.9 × 10⁻²⁰.", "The bottom is 2 × 293 × 60 = 35,160.", "47.9 × 10⁻²⁰ / 35,160 = 1.36 × 10⁻²³ J/K."],
      sense: "The accepted value is 1.38 × 10⁻²³, so a microscope and a watch get within about one percent.",
    },
  },
};
