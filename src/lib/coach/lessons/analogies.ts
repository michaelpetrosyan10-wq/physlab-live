/** Heat, rubber sheets, neutrons, water and lamplight, all with the equations of electricity. */
import type { Random } from "../random";
import { area, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, many, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "roles-mixed", habit: "names", name: "Mixed up height, flow and source",
    thinking: "How hot a thing is, how much heat streams out of it, whether it makes heat, and what it is made of all go together in daily life. A stove that is on has all four at once. So it is easy to give one of these parts to the wrong letter.",
    why: [
      "Take a potato out of the oven and lay it beside a sleeping cat. The potato has 90 °C, the cat 38. Two hours later the potato is cold, and the cat is as warm as before. The cat makes heat all the time, so the cat is a source. The potato was only high up in the landscape.",
      "The units tell them apart too. Temperature comes in degrees, like a height. A flow comes in watts through each square meter, and a source in watts for each cubic meter. Three units, three different things.",
    ],
    fix: "Ask of each thing: is it the height, the flow, the source, or the material in between? Then look for the partner with the same part.",
    always: "Height, flow, source, material: name the part before you name the partner.",
  },
  {
    id: "same-stuff", habit: "cause", name: "Same equation, so the same stuff",
    thinking: "Things that behave alike are often alike inside. Two loaves that taste the same came from the same dough. So when heat and electricity obey one equation, a common hidden stuff seems to be the best explanation. And where no such stuff can be found, it looks as if people had arranged it so.",
    why: [
      "Three apples and two apples make five, and three days and two days make five. Nobody thinks that days are made of apples. The rule is about counting, not about what you count.",
      "It is the same here. Rubber, neutrons and lamplight have nothing in common inside. They share something plainer: a value at each point, no special direction, and nothing lost on the way. And the likeness ends where these end. Two plus charges push each other apart, and two candles do not.",
    ],
    fix: "Take over the landscape and the flow, for they follow from the two sentences. What a thing is made of, and what else it does, is a new question.",
    always: "The same equation gives the same answers, not the same stuff.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the rule over",
    thinking: "You had the right numbers and put one of them on the wrong side of the line, below instead of above or the other way around. With five letters in one formula that happens quickly.",
    why: [
      "Ask your bed. A thicker blanket lets less heat out, so the thickness has to stand below the line. If your way says that a thicker blanket leaves you colder, one number has changed sides.",
      "Or go to an extreme. A wall one kilometer thick lets almost nothing through, and a wall as thin as paper a great deal. A rule that says the opposite is upside down.",
    ],
    fix: "Before you calculate, say of each number: if this one grows, does the answer grow or shrink?",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "part-left-out", habit: "part", name: "Counted only a part",
    thinking: "One thing in the question stands out, and you worked with that. The other is easy to miss because it is quiet: a second layer, a second way out, a number in the middle of the sentence, or the mirror image that stands for a surface.",
    why: [
      "A room loses heat through the wall and through the window at the same time. If you count only the wall, the bill for the heating will tell you that something is missing.",
      "A closed surface is just as quiet. The heat that may not get out does not vanish. It turns back and warms the ground in addition. Something has to stand for it in the sum, and that is the image.",
    ],
    fix: "Make a list of everything that takes part: each layer, each way out, each neighbor, each image. Then give every item its number.",
    always: "Write the whole list first, and point at each item once more at the end.",
  },
  {
    id: "row-or-side", habit: "adding", name: "Mixed up in a row and side by side",
    thinking: "There are two layers or two ways, so two numbers have to be put together. Which numbers add, the watts or the resistances, looks like a detail, because something is added in both cases.",
    why: [
      "Think of a crowd that leaves a hall. Through two doors side by side twice as many people come out each minute. There the flows add. With two doors one behind the other nobody gets out faster. Everyone has to pass both, so the delays add.",
      "So a second layer in the way must make the watts fewer, and a second window must make them more. Hold your result against that.",
    ],
    fix: "Follow one bit of heat. Must it cross both? Then add the resistances. Can it take the one or the other? Then add the watts.",
    always: "One behind the other: add resistances. Side by side: add flows.",
  },
  {
    id: "flat-for-round", habit: "limits", name: "Used the flat wall for something round",
    thinking: "In a flat wall every centimeter does the same work, and the slope is the same everywhere. That is true, and it is easy. Something round looks like a wall that somebody has bent, so the rule seems to be allowed here as well.",
    why: [
      "Cut an onion across. The outer rings are much longer than the inner ones. Heat that moves outward through a round layer finds more and more room, so an outer centimeter holds back less than an inner one.",
      "With numbers: from 1 to 2 cm the radius doubles, and ln 2 is 0.69. From 10 to 11 cm it grows by a tenth, and ln 1.1 is 0.095. The same centimeter does only a seventh of the work.",
    ],
    fix: "Around a pipe use the ratio of the radii and its logarithm, ln(b/a). Only a thin layer on a thick pipe is nearly flat.",
    always: "Something round? Compare the radii and forget the centimeters.",
  },
  {
    id: "wrong-power", habit: "scaling", name: "Took the wrong power",
    thinking: "One thing can go with another evenly, with the square, with one over the distance, or only with the logarithm. You took a rule that you know well, and here another one holds. Twice as much for twice as much is the one that the hand writes by itself.",
    why: [
      "Hold a lamp over a table. At twice the height its light covers a spot twice as long and twice as wide, which is four times the table. So it is four times weaker, and not twice.",
      "Around a long wire or pipe it has one direction less to spread in, and at twice the distance it is only half as strong. The extra field of a dipole gets eight times weaker. And a logarithm climbs from 1 to 2 as much as from 100 to 200. Each rule has its own factor.",
    ],
    fix: "Say which curve the rule has: r, 1/r, 1/r², 1/r³ or ln. Then put the factor in.",
    always: "Ask for the power before you double anything.",
  },
  {
    id: "image-sign", habit: "direction", name: "Gave the image the wrong sign",
    thinking: "You used a mirror image, and that is the right idea. But there are two kinds of surfaces with two kinds of images. Near metal the image is opposite, under a blanket it is alike, and it is easy to remember only one of the two.",
    why: [
      "Stand on the surface. An opposite image takes away there just what the heater gives, so the warming is zero everywhere on it. That fits a cover of melting ice, which stays at 0 °C. It cannot fit a blanket, because heat that is held back makes the place warmer.",
      "With an equal image, what streams up from the heater meets just as much streaming down from the image. Nothing crosses the surface, and that is what a blanket does.",
    ],
    fix: "First say what the surface does. If it holds a fixed value, the image is opposite. If nothing may cross, the image is equal.",
    always: "Fixed surface, opposite image. Closed surface, equal image.",
  },
  {
    id: "sideways-for-straight", habit: "names", name: "Took one distance for another",
    thinking: "There are several distances and directions in the picture: up or down, along the surface, and the straight line between two points. You used one of them in the place of another. The one that the rule wants is often not given, so it is easy to overlook.",
    why: [
      "Stand on the ground right above a buried heater. Along the ground you are 0 m away from it. If that were the distance that counts, the ground would be endlessly hot there.",
      "Go 3 m to the side of a heater that lies 4 m deep. Now it is 5 m away from your feet, neither 3 nor 4. The heat streams straight through the ground, along the slanted line.",
    ],
    fix: "Draw the right triangle: one side down, one along the surface, and the long slanted side. The r in the rules is the slanted side.",
    always: "Draw the triangle. The r in the rule is its long side.",
  },
  {
    id: "bump-by-itself", habit: "everyday", name: "A dent can stay by itself",
    thinking: "A dent in a car door stays, and nobody holds it there. A hot spot in a pan stays for a while too. So a low spot in a sheet or a warm spot in a block seems possible, if only the edges have the right shape.",
    why: [
      "A car door is stiff, and a stretched sheet is not. Press your finger into a toy balloon or a trampoline and let go. The dent is gone at once, however small it was.",
      "At the bottom of a dent the sheet rises on all sides, so every side pulls up and nobody pulls down. It is the same with a hottest spot: every neighbor is cooler, so heat runs out on every side. Without a heater it cools down until it is no longer the hottest.",
    ],
    fix: "Look at the neighbors. Where there is no source, a point has the average value of what lies around it, so it cannot lie above or below them all.",
    always: "No source, no peak and no pit. The extremes sit at the edge.",
  },
  {
    id: "slope-for-bend", habit: "change", name: "Took the slope for the bend",
    thinking: "The sheet is steep there, so it seems to pull hard. It does pull hard, but on both sides of the piece. What pushes the piece up or down is only what the two sides leave over.",
    why: [
      "Think of a tug of war between two equal teams. The rope is under a great pull, and the knot in the middle does not move. A sheet that is steep and straight is like that.",
      "With numbers: each edge is pulled with 10 N, and the slope is 0.5 at both. The right edge pulls up with 5 N, and the left one pulls down with 5 N. Nothing is left. Only when the slopes differ, such as 0.5 and 0.6, is 1 N left over.",
    ],
    fix: "Work out the upward part at each edge, and then take the difference. Only the difference counts.",
    always: "Slope pulls on both sides. Only a change of slope is left over.",
  },
  {
    id: "outside-rule-inside", habit: "limits", name: "Used the outside rule inside",
    thinking: "Outside a ball everything looks as if it came from one point at the center. That is an easy rule to keep. From there it is a short step to use it inside as well, though there a part of the sources lies farther out than you.",
    why: [
      "Go to the very center. A rule with 1/r² would make the flow endlessly strong there. But at the center no side differs from any other, so which way should it flow? It must be zero.",
      "Inside, only what lies closer to the center than you counts. At half the radius that is an eighth of the ball, for ½ × ½ × ½ is an eighth. It crosses a quarter of the area. So the flow there is half as strong as at the edge.",
    ],
    fix: "First ask whether you are inside or outside the ball. Inside, count only the sources that lie closer to the center than you.",
    always: "Inside or outside? Decide that before you take a formula.",
  },
  {
    id: "obstacle-slows", habit: "everyday", name: "An obstacle slows everything down",
    thinking: "A stone in a stream is in the way, and what is in the way slows you down. Right in front of it the water really comes to a stop. So it seems that the whole stream near the stone has to be slower.",
    why: [
      "Put your thumb over half of the end of a garden hose. The water gets faster, because nearly as much has to get out each second through less room.",
      "A stone takes room away too. The water that cannot go through it must squeeze past at the sides, together with the water that was there already. You know it from the wind: at the corner of a tall house it blows hardest.",
    ],
    fix: "Ask how much room is left for the same amount. Less room means more speed. Only right in front and right behind does the stream stand still.",
    always: "The same flow with less room is faster.",
  },
  {
    id: "conditions-unchecked", habit: "limits", name: "Did not check the conditions",
    thinking: "The rule is right and has worked well so far, so it seems to hold everywhere. And if nature disagrees, it seems that somebody has calculated wrongly. The small words in front of a rule, such as steady, smooth or without whirls, are easy to read over.",
    why: [
      "A recipe for bread is right, and with salt in place of the flour it still gives no bread. The mistake is not in the recipe.",
      "The stream past a ball was worked out for a liquid that does not stick and does not whirl. Stir a cup of tea with some leaves in it. Right at the wall of the cup the leaves hardly move, because real tea sticks. So the answer is right, but for a liquid that nobody can pour.",
    ],
    fix: "When an answer and nature disagree, do not begin with the algebra. Read the list of what was assumed, and ask of each item whether it is true here.",
    always: "Say the conditions along with the rule.",
  },
  {
    id: "same-amount-each-step", habit: "scaling", name: "Added where every step multiplies",
    thinking: "Every step does the same, so two steps do twice as much. That is right for stairs and for wages. Here the same thing in each step is a factor, and not an amount.",
    why: [
      "Fold a sheet of paper again and again. One fold makes 2 layers, two folds make 4, and three folds make 8, not 6. Each fold doubles what is already there.",
      "The ripple under the lamps is like that, only downward. One step leaves a 23rd of it. The next step leaves a 23rd of that, which is one part in 529 and not one in 46.",
    ],
    fix: "When equal steps bring equal factors, multiply the factors. After n steps it is the factor to the power n.",
    always: "Equal steps, equal factors: multiply, do not add.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true and you need it. But it is a number from the middle of the way, and it feels like the answer because it took some work to get there.",
    why: [
      "The unit shows it most of the time. A resistance in degrees for each watt is not yet a heat in watts. And ln 3 = 1.10 is a plain number, not a temperature.",
      "Sometimes even the unit is right and it is still another thing: the loss of one meter and not of ten, or the part of the temperature that is lost and not the part that is left.",
    ],
    fix: "Before you answer, say what your number is, with its unit. Then compare it with the last sentence of the question.",
    always: "Name your number and its unit, then read the question once more.",
  },
];

/** A likely wrong number: how it came about, whose mistake it is, and the work. */
const slip = (value: number, why: string, mistake: string, ...work: string[]): Made["wrong"][number] & { value: number } => ({ value, why, mistake, ...(work.length > 0 && { work }) });
/** Asks a typed problem as a choice in some of the cases. */
const orChoose = (r: Random, m: Made, share = 0.35): Made => {
  if (!m.typed || !r.chance(share)) return m;
  const { typed, ...rest } = m, text = (v: unknown) => `${num(v as number)} ${typed.unit}`.replace(" %", "%").trim();
  return { ...rest, right: { ...m.right, text: text(m.right.value) }, wrong: (r.chance(0.5) ? r.some(m.wrong, r.int(2, 3)) : m.wrong).map((w) => ({ ...w, text: text(w.value) })) };
};
/** Light straight below one lamp. Which of these a real lamp can give depends on its height. */
const LUX = [8, 10, 12, 15, 16, 20, 25, 30, 40, 50, 60, 80, 100, 120, 125, 150] as const;
/** The side of a right triangle: down, along, straight. */
const TRIPLES = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [1.5, 2, 2.5], [2, 1.5, 2.5], [2.4, 1.8, 3], [1.8, 2.4, 3], [5, 12, 13], [12, 5, 13], [2.4, 3.2, 4], [3.2, 2.4, 4]] as const;
/** The sum of f from `from` to endlessly far away. */
const tail = (f: (s: number) => number, from: number, strips = 3000) => area((u) => f(from + u / (1 - u)) / (1 - u) ** 2, 0, 1, strips);

// The cast of the play: height, flow, source, material.
type Part = 0 | 1 | 2 | 3;
const PARTS = ["the height of the landscape", "what flows", "a source, where flow begins", "a number of the material, which stands in front of the slope"];
const CAST: readonly (readonly [string, readonly [string, string, string, string]])[] = [
  ["electricity", ["the voltage φ", "κ E", "the electric charge", "the dielectric constant κ"]],
  ["heat", ["the temperature", "the heat that crosses each square meter", "a heater", "the conductivity K"]],
  ["neutrons in graphite", ["the number of neutrons in each cubic meter", "the neutrons that cross each square meter", "a sample that sends out new neutrons", "the number D that says how well they spread"]],
  ["rainwater that creeps through sand", ["the pressure of the water", "the water that crosses each square meter", "a leaking pipe in the sand", "the number that says how easily the sand lets water pass"]],
];
const FORMULAS = [
  { shape: "a point charge q in a material", electric: "φ = q / (4π κ ε₀ r)", heat: ["a small heater that gives H watts, buried deep in the ground", "T = H / (4π K r)", "T = H K / (4π r)", "T = H / (4π K r²)"], neutrons: ["a tiny sample that sends out M neutrons each second into a large block", "N = M / (4π D r)", "N = M D / (4π r)", "N = M / (4π D r²)"], better: "In a material that lets things flow easily, a gentler slope is enough, so the landscape is lower. The number of the material has to stand below the line.", power: "One over r² is how the flow thins out. The height of the landscape falls as 1/r." },
  { shape: "two wide plates with an insulator between them", electric: "Q/ε₀ = κ A V / d", heat: ["a flat wall with the thickness d", "H = K A (T₁ − T₂) / d", "H = A (T₁ − T₂) / (K d)", "H = K A (T₁ − T₂) / d²"], neutrons: ["a flat slab of graphite with the thickness d", "M = D A (N₁ − N₂) / d", "M = A (N₁ − N₂) / (D d)", "M = D A (N₁ − N₂) / d²"], better: "A material that lets things pass easily must let more through. The number of the material has to stand above the line.", power: "Twice the thickness gives half the slope, and so half the flow. A square of d would give a quarter." },
  { shape: "a cable, with a round wire of radius a in a round shield of radius b,", electric: "Q/ε₀ = 2π κ L V / ln(b/a)", heat: ["a hot pipe in a round layer of insulation", "H = 2π K L (T₁ − T₂) / ln(b/a)", "H = 2π K L (T₁ − T₂) × ln(b/a)", "H = 2π K L (T₁ − T₂) × (a/b)"], neutrons: ["a thin tube full of sources along the middle of a round column of graphite", "M = 2π D L (N₁ − N₂) / ln(b/a)", "M = 2π D L (N₁ − N₂) × ln(b/a)", "M = 2π D L (N₁ − N₂) × (a/b)"], better: "A thicker round layer lets less through. So the logarithm, which grows with b, has to stand below the line.", power: "Outward through a round layer the slope goes as 1/r, and that adds up to a logarithm of b/a, not to b/a itself." },
] as const;

const dictionaryCases = fromCases({
  1: [
    (r) => {
      const [one, two] = r.some(CAST, 2), part = r.int(0, 3) as Part, others = r.some(([0, 1, 2, 3] as Part[]).filter((p) => p !== part), 3);
      return {
        question: `The same two sentences hold for ${one[0]} and for ${two[0]}: something flows downhill, and nothing is lost on the way. In the first, ${one[1][part]} has a certain part to play. What plays that part for ${two[0]}?`,
        right: [capital(two[1][part]), `Both are ${PARTS[part]}.`],
        wrong: others.map((p) => [capital(two[1][p]), `That is ${PARTS[p]}. It goes with ${one[1][p]}.`, "roles-mixed"]),
        solution: [`Ask which part it plays: ${one[1][part]} is ${PARTS[part]}.`, `Now look for the same part in the other play. For ${two[0]} that is ${two[1][part]}.`],
        sense: "Read both sentences aloud with the new names. If they still make sense, the partner is right.",
        because: `Put the pairs next to each other in the order height, flow, source, material. Then ${one[1][part]} and ${two[1][part]} stand in the same place of both lists.`,
      };
    },
    (r) => {
      const [source, does] = r.pick([["A sleeping cat", "Its body turns food into heat all night"], ["A light bulb that is on", "The current makes new heat in it all the time"], ["A rotting compost heap", "Tiny living things in it make new heat all the time"], ["A phone that is charging", "The current makes new heat in it all the time"], ["A lump of ore with uranium in it", "Its atoms fall apart, and each one that does gives off heat"]] as const);
      const hot = r.pick(["A brick in the middle of a warm wall, with the same temperature for days", "A stone in a sauna, as hot as the air around it for hours", "A spoon that has been in a pot of hot soup for a long time", "The warm air in the middle of a closed room that nobody heats"]);
      const cover = r.pick(["A thick wool blanket", "A sheet of foam", "A layer of cork", "A coat of straw"]);
      return {
        question: "Lines of the electric field begin on plus charge. Which of these acts like plus charge in the world of heat?",
        right: [source, `${does}, so a flow of heat begins there.`],
        wrong: [[hot, "It is warm, but it makes no heat. As much goes out of it as comes in. That is like a place at a high voltage with no charge on it.", "roles-mixed"], [cover, "That is only a material through which heat passes badly. It goes with a small κ, not with a charge.", "roles-mixed"]],
        solution: ["Field lines begin on plus charge. So look for the place where a flow of heat begins.", `${source}: ${does.charAt(0).toLowerCase()}${does.slice(1)}. There new heat comes into the world and must flow away.`],
        sense: "The test is not how warm a thing is, but whether it stays warm by itself in a cold room.",
        because: "Put each of the three alone into a cold box and come back the next day. Only one of them has kept the box warm.",
      };
    },
    (r) => {
      const [sink, does] = r.pick([["A block of melting ice", "It takes in heat all the time while it melts"], ["The cold coil inside a freezer", "The fluid in it takes heat in and carries it off"], ["A pipe with cold water running through it", "The water takes heat in and carries it away"], ["A wet towel that is drying", "The water takes up heat all the time as it turns into vapor"]] as const);
      const cold = r.pick(["A stone that has long been as cold as the cellar around it", "A coin that has lain in the snow for days", "The cold air in a closed cellar, which has not changed for weeks"]);
      const cover = r.pick(["A thick layer of straw", "A sheet of foam", "A wool blanket"]);
      return {
        question: "Field lines end on minus charge. Which of these acts like minus charge in the world of heat?",
        right: [sink, `${does}, so heat flow ends there.`],
        wrong: [[cold, "It is cold, but it takes nothing in any more. As much goes out as comes in. It is only a low place in the landscape.", "roles-mixed"], [cover, "That holds the heat back. It is a material with a small K, like a small κ, and no place where the flow ends.", "roles-mixed"]],
        solution: ["Field lines end on minus charge. So look for a place where heat flows in and does not come out again.", `${sink}: ${does.charAt(0).toLowerCase()}${does.slice(1)}. The flow ends there.`],
        sense: "A swallower of heat stays cold even in a warm room, for as long as it works.",
        because: "Draw a closed surface around each of the three. Only for one of them does more heat go in than come out, hour after hour.",
      };
    },
  ],
  2: [
    (r) => {
      const f = r.pick(FORMULAS), kind = r.pick(["heat", "neutrons"] as const), [what, right, turned, power] = f[kind];
      return {
        question: `For ${f.shape} we know ${f.electric}. What is the formula for ${what}?`,
        right: [right, kind === "heat" ? "Each letter was replaced by its partner: temperature for voltage, watts for Q/ε₀, and K for κ." : "Each letter was replaced by its partner: N for voltage, neutrons each second for Q/ε₀, and D for κ."],
        wrong: [[turned, f.better, "upside-down"], [power, f.power, "wrong-power"]],
        solution: [`Write the old formula down: ${f.electric}. Here charge over ε₀ is all that starts at the source.`, kind === "heat" ? "Its partner is H, the heat made each second. The voltage becomes a temperature, and κ becomes K." : "Its partner is M, the neutrons sent out each second. The voltage becomes the number N in each cubic meter, and κ becomes D.", `Everything else is geometry and stays as it is: ${right}.`],
        sense: "Lengths and radii do not change their names. The shape is the same in both plays.",
        because: "Test it with an extreme case, a perfect conductor or a huge thickness. Only this one of the formulas then behaves as it should.",
      };
    },
    (r) => {
      const [story, wall] = r.pick([["A stove was lit five minutes ago in an ice-cold hut with thick stone walls", "stone"], ["The sun has just come out and shines on a thick concrete roof", "concrete"], ["Hot water was let into a cold pipe a moment ago, and the pipe has thick insulation", "insulation"], ["A fire has broken out on one side of a thick brick wall one minute ago", "bricks"]] as const);
      return {
        question: `${story}. You know the temperatures on both sides at this moment. Does the formula for the steady flow give the heat that comes out on the far side?`,
        right: ["No, a part of the heat is still staying behind on the way", "The second sentence says that nothing stays behind on the way. That is true only when nothing is warming up any more."],
        wrong: [["Yes, a formula holds at every moment", "It holds under its condition, and the condition is that no temperature changes any more.", "conditions-unchecked"], ["Yes, what goes in on one side comes out on the other", `The ${wall} in between ${wall === "bricks" ? "take" : "takes"} a share, because something has to warm ${wall === "bricks" ? "them" : "it"} up first.`, "part-left-out"]],
        solution: ["The likeness with electricity at rest needs both sentences: downhill, and nothing left behind on the way.", `Here the ${wall} ${wall === "bricks" ? "are" : "is"} still cold inside. The first heat to arrive is used up in warming the first centimeters.`, "So more goes in than comes out. The steady formula holds only later, when all the temperatures have settled."],
        sense: "Everybody knows it from an old stone house. It takes a day until the walls are warm.",
        because: "Lay your hand on the far side. It is still cold there, so hardly any heat can have come through, whatever the formula says.",
      };
    },
    (r) => {
      const shape = r.pick(["a bent spoon of metal", "a metal star", "a metal ring", "a metal hook", "a key", "a hollow metal cube"]), at = r.pick(["100 volts", "12 volts", "230 volts", "50 volts"]);
      return {
        question: `Somebody has worked out the voltage all around ${shape} that is held at ${at}. Which heat problem is solved along with it?`,
        right: ["The temperature around a piece of the same shape that is held at one temperature", "Metal has one voltage all over its surface. The partner of that is one temperature all over the surface."],
        wrong: [["The temperature around a piece of the same shape whose surface gives off equally much everywhere", "That would be a surface with the same charge everywhere. On metal the charge crowds at the tips, and only the voltage is even.", "roles-mixed"], ["The temperature around a piece of the same shape that lets no heat in or out", "That is another condition at the surface. Field lines do end on metal, so heat must be able to enter or leave the piece.", "conditions-unchecked"]],
        solution: ["The equation in the space around it is the same for both. So everything depends on the edges.", `The surface of metal is at one voltage, here ${at}.`, "Voltage goes with temperature. So the piece must have one temperature all over, like a piece of copper with hot water inside."],
        sense: "The heat then leaves mostly at the tips and corners, just as the charge crowds there.",
        because: "One equation with the same values on all the edges has only one answer. The other two problems have other edges, so they have other answers.",
      };
    },
  ],
  3: [
    (r) => {
      const [two, pair] = r.pick([["Two small heaters lie side by side in the ground", "heaters"], ["Two neutron sources lie side by side in a block of graphite", "sources"], ["Two candles stand side by side in still air", "candles"]] as const);
      return {
        question: `Two plus charges side by side push each other apart. ${two}, and they play the part of charges. Do they push each other apart as well?`,
        right: ["No, the likeness says nothing about forces", "It covers the landscape and the flow. The force on a charge, q E, is a further law about electricity. It is not in the two sentences that both have in common."],
        wrong: [[`Yes, because the ${pair} obey the same equation`, "The equation tells how the landscape looks. That the landscape pushes on a source is something extra, and of these it is true only for charges.", "same-stuff"], ["Yes, but too weakly to notice", "It is not a weak effect. Nothing in the two sentences says anything about a push.", "same-stuff"]],
        solution: ["Write down what is alike: something flows downhill, and it begins only at the sources.", "From these two sentences you get the whole landscape around the sources, and nothing else.", "That a charge is pushed along the field is a separate law, F = q E. It has no partner here, so no push follows."],
        sense: "Two heaters on one shelf stay where you put them.",
        because: `Cut the string of one of the ${pair}, or set it on wheels, and it does not roll away from the other.`,
      };
    },
    (r) => {
      const [a, b] = r.some(["smoke that spreads in still air", "water that creeps through sand", "salt that wanders through still water", "current in a thick block of carbon", "moisture that creeps through a wooden beam"], 2), who = r.pick(PEOPLE);
      return {
        question: `${who} finds that ${a} and ${b} follow the very same equation, once everything is steady. What may ${who} conclude?`,
        right: ["A solution for one also serves the other", "The same equation with the same edges has the same solution. Only the names are new. That is all, and it is a lot."],
        wrong: [["Both are, deep inside, made of the same stuff", "The equation never asked what they are made of. It speaks only of a smooth quantity without a special direction.", "same-stuff"], ["The same force must drive both of them", "One may be driven by a pressure and the other by blind wandering. Different causes can lead to one equation.", "same-stuff"]],
        solution: ["Ask what goes into such an equation: a value at each point, a flow that goes with the slope, and nothing lost on the way.", "Nearly everything that is smooth and has no special direction does this, whatever it is made of.", "So nothing follows about the stuff. But every solution can be used twice."],
        sense: "This is how engineers once measured the flow of water under a dam: with a sheet of paper that conducts, a battery and a voltmeter.",
        because: "If the equation told us the stuff, then a rubber sheet would have to be made of electricity, for it follows the same equation too.",
      };
    },
    (r) => {
      const [story, lost] = r.pick([["Neutrons spread through water. Water nuclei swallow quite a few of them on the way", "neutrons"], ["Neutrons spread through graphite with a little boron in it, and the boron swallows many of them", "neutrons"], ["A smell spreads through a room, and the curtains and carpets soak it up on the way", "scent"], ["A gas that falls apart by itself spreads from a leak through still air", "gas"]] as const);
      return {
        question: `${story}. Which of the two sentences behind the likeness with electricity does not hold any more?`,
        right: ["Nothing is lost on the way", `Here a part of the ${lost} is lost on the way, far from any source. The equation gets an extra term.`],
        wrong: [["It flows downhill", `The ${lost} still ${lost === "neutrons" ? "go" : "goes"} from where there is much to where there is little. That part stays true.`, "roles-mixed"], ["Neither, both hold for everything that spreads", "They are conditions, and conditions can fail. Here a part goes missing on the way.", "conditions-unchecked"]],
        solution: ["Take the two sentences one by one: downhill, and nothing lost on the way.", "Downhill: it still moves from much to little, and the steeper the more.", "Nothing lost: here some of it goes missing in every box on the way. So less flows out of a box than in, and the equation needs one more term."],
        sense: "The amount then falls off faster than 1/r, because fewer and fewer are left to go on.",
        because: "Count what crosses a large sphere around the source each second. It is less than the source gives, and that could never happen to field lines in empty space.",
      };
    },
    (r) => {
      const free = 2.5, near = r.pick([1, 2, 3, 4, 5]), who = r.pick(PEOPLE);
      return {
        question: `In a block of graphite a slow neutron flies about ${free} cm between two hits. ${who} wants to use the rule "the flow goes with the slope" to find out what happens ${near} mm from a tiny source. Is that allowed?`,
        right: ["No, most neutrons have hit nothing yet", "Over so short a way most of them fly straight. The rule comes from many hits. Closer than the distance between two hits there is no wandering, and so no slope to follow."],
        wrong: [["Yes, the equation holds at every point", "It is written for points, but it is true only for averages over many hits.", "conditions-unchecked"], ["Yes, it only takes a larger D", "D is already made of the speed and the distance between hits. No value of D turns a straight flight into wandering.", "conditions-unchecked"]],
        solution: ["Where does the rule come from? Neutrons are knocked about many times, and more wander out of a crowded place than into it.", `That takes many hits, and there is one about every ${free} cm.`, `At ${near} mm hardly any of them has hit anything. They fly straight out like light from a lamp. The rule begins to hold only after several hits, some ten centimeters away and farther.`],
        sense: "A picture on a screen is smooth from far and made of dots from near. It is the same with this rule.",
        because: "Near the source all neutrons move outward and none come back. With wandering neutrons nearly as many come back as go out, so it is not the same kind of motion.",
      };
    },
    (r) => {
      const [right, wrong, why] = r.pick([["Two long parallel wires, seen from their end", "Two small charged balls", "Balls have a third dimension to spread into, and the sheet has none."], ["A long round cable, cut across", "A round metal ball in a hollow metal ball", "Around a ball the voltage goes as 1/r. A sheet around a post falls like a logarithm."], ["The long deflecting plates of an electron tube, seen from the end", "A single charged point", "Around a point the voltage goes as 1/r. A sheet pushed up by a thin rod falls like a logarithm instead."]] as const), who = r.pick(PEOPLE);
      return {
        question: `${who} stretches a rubber sheet over a frame and pushes rods up from below to imitate voltages. For which of these does the height of the sheet give the right voltage?`,
        right: [right, "It is the same all along one direction, so nothing is lost when only a flat cut through it is shown."],
        wrong: [[wrong, why, "conditions-unchecked"], ["For both, because the equation is the same", "The equation is the same, but a sheet has only two directions to bend in. It can stand only for things that do not change along the third.", "conditions-unchecked"]],
        solution: ["The sheet has a height at each place of a flat surface. So it knows two directions and no third one.", "It is right for things that look the same all along the third direction, such as long wires, pipes and long plates.", `So it fits here: ${right.charAt(0).toLowerCase()}${right.slice(1)}.`],
        sense: "Think of slicing a long sausage. Every slice shows the same picture, and one slice is enough.",
        because: "Follow the flow outward. On the sheet it spreads over a circle, which grows with r. Around a ball it spreads over a sphere, which grows with r². Only things that are long can match the circle.",
      };
    },
  ],
});
/** One spot between two shapes: the same share of the way up, whatever the landscape is made of. */
const sameShare = (r: Random): Made => {
  const v = r.pick([15, 20, 30, 35, 40, 60, 65, 70, 80]), cold = r.pick([5, 10, 15, 20]), rise = r.pick([20, 40, 60, 80]), hot = cold + rise, up = (v / 100) * rise, t = cold + up, who = r.pick(PEOPLE);
  return orChoose(r, {
    question: `${who} puts two metal shapes into a glass tank full of water. One shape is held at 0 volts and the other at 100, and at a certain spot between them there are ${v} volts. A second tank of the same size is filled with sand and wrapped so that no heat gets out. Two shapes just like the first ones lie in it in the same places, one kept at ${cold} °C and the other at ${hot} °C. How warm is that spot once things are steady?`,
    right: { value: t, why: `The spot lies ${v}% of the way up from the low shape to the high one, for the voltage and for the temperature. ${v}% of ${rise} degrees is ${num(up)}, and ${cold} + ${num(up)} = ${num(t)} °C.` },
    wrong: [
      slip((v / 100) * hot, `You took ${v}% of ${hot}. But the low shape is not at zero here. From ${cold} to ${hot} there are only ${rise} degrees to climb.`, "part-left-out", `${v}% of ${hot} is ${num((v / 100) * hot)}`),
      slip(up, `That is how much warmer it is there than at the cold shape. The cold shape itself is already at ${cold} °C.`, "stopped-early", `${v}% of ${rise} is ${num(up)}`),
      slip((cold + hot) / 2, "That is the middle between the two temperatures. It would be right only at a spot with 50 volts.", "part-left-out", `(${cold} + ${hot}) / 2 = ${num((cold + hot) / 2)}`),
      slip(hot - up, `You went ${v}% down from the hot shape. The volts were counted upward from the low one.`, "upside-down", `${hot} − ${num(up)} = ${num(hot - up)}`),
    ],
    typed: { unit: "°C", hint: "How far up is the spot on the way from the low shape to the high one? It is the same share for the temperature." },
    solution: ["The shapes and places are the same, and so is the equation. So the landscape has the same form, only with other heights.", `At this spot the voltage has climbed ${v}% of the way from the low shape to the high one.`, `The temperature climbs the same share. From ${cold} to ${hot} are ${rise} degrees, and ${v}% of that is ${num(up)}.`, `So it is ${cold} + ${num(up)} = ${num(t)} °C there.`],
    sense: `It lies between ${cold} and ${hot}, as it must. Without a source in the sand no place in between can be hotter or colder than both shapes.`,
    // A chain of 100 points, each one the average of its neighbors, from the cold shape to the hot one.
    proof: () => { const walk = (step: number, to: number) => { let [before, now] = [cold, cold + step]; for (let i = 1; i < to; i++) [before, now] = [now, 2 * now - before]; return now; }; return walk(solve((s) => walk(s, 100) - hot, 0, 100), v); },
  });
};

/** The ideal stream past a ball of radius 1, as the slope of a hill: x for the even stream and a dipole, chosen so that nothing enters the ball. Along the stream and across it. */
const pastBall = (d: number, deg: number): [number, number] => {
  const hill = (m: number, x: number, y: number) => x + (m * x) / Math.hypot(x, y) ** 3, [c, s] = [Math.cos(0.7), Math.sin(0.7)], w = 1e-4;
  const m = solve((q) => hill(q, c * (1 + w), s * (1 + w)) - hill(q, c * (1 - w), s * (1 - w)), -5, 5), x = d * Math.cos((deg * Math.PI) / 180), y = d * Math.sin((deg * Math.PI) / 180);
  return [(hill(m, x + w, y) - hill(m, x - w, y)) / 2 / w, (hill(m, x, y + w) - hill(m, x, y - w)) / 2 / w];
};
const CONDITIONS = ["No whirls", "The stream cannot be squeezed", "Nothing flows into the ball", "The stream slides along the ball without sticking"];
const MOVERS = [["A swimmer", "holds on to a rope in a river", "water"], ["A cyclist", "rides on a day without wind", "air"], ["A fisher", "stands up to the hips in a stream", "water"], ["A child", "holds a balloon on a string in the wind", "air"], ["A diver", "clings to a rock in a current", "water"]] as const;
const streamCases = fromCases({
  1: [
    (r) => {
      const [story, broken, shows] = r.pick([
        ["Behind a bridge pier the river is full of swirls that drift downstream", 0, "that the water circles"], ["Behind a rock in a brook a leaf turns round and round on the same spot", 0, "that the water circles"],
        ["A ball flies through the air at nearly the speed of sound, and in front of it the air is packed together", 1, "that the air gets denser"], ["A blast wave runs past a round tank. For a moment the air there is much denser than before", 1, "that the air gets denser"],
        ["Water streams past a ball of sponge, and a part of it soaks into the sponge", 2, "that some of the water goes in"], ["A round ball of wire mesh hangs in a stream, and some of the water goes straight through it", 2, "that some of the water goes in"],
        ["Honey creeps past a marble, and right at the glass it does not move at all", 3, "that it sticks to the surface"], ["A fan has been turning for weeks, and still there is dust on its blades. Right at the blade the air moves along with it", 3, "that the air sticks to the surface"],
      ] as const);
      return {
        question: `${story}. The calculation for a stream past a ball rests on four conditions. Which of them is plainly broken here?`,
        right: [CONDITIONS[broken], `The story shows ${shows}. That is just what this condition rules out.`],
        wrong: ([0, 1, 2, 3] as const).filter((i) => i !== broken).map((i) => [CONDITIONS[i], `Nothing in the story speaks against this one. It shows ${shows}.`, "conditions-unchecked"]),
        solution: ["Go through the list: no whirls, no squeezing, nothing goes in, and it slides along freely.", `The story shows ${shows}. So the broken condition is: ${CONDITIONS[broken].charAt(0).toLowerCase()}${CONDITIONS[broken].slice(1)}.`],
        sense: "One broken condition is enough to spoil the answer, at least in the places where it is broken.",
        because: `Take that one thing out of the story, and everything else in it could happen in the ideal stream as well. So ${CONDITIONS[broken].toLowerCase()} is the only condition in question.`,
      };
    },
    (r) => {
      const [stream, ball] = r.pick([["A slow river", "a round stone"], ["A gentle wind", "a round balloon"], ["A steady current in the sea", "a round buoy under water"], ["A slow stream of air", "a tennis ball on a thin thread"]] as const);
      return {
        question: `${stream} streams smoothly past ${ball}. Leave out whirls and sticking. Where near the ball is it slower than far away, and where faster?`.replace("river streams", "river flows").replace("stream of air streams", "stream of air flows").replace("current in the sea streams", "current in the sea flows").replace("wind streams", "wind blows"),
        right: ["Slower in front and behind, faster at the sides", "It must turn aside in front, and at the sides more has to get through less room."],
        wrong: [["Slower everywhere around the ball", "In front, yes. But what is held up there has to get past at the sides, and there it must hurry.", "obstacle-slows"], ["Equally fast everywhere, because nothing gets lost", "That nothing gets lost is just the reason why it must be faster at the sides. The ball has taken away some of the room.", "part-left-out"]],
        solution: ["In front the stream runs straight at the ball and has to turn aside. At the very front it stands still, and at the back as well.", "At the sides the ball takes away room. The same amount each second has to get through, so it runs faster, up to 1.5 times as fast."],
        sense: "You feel it at the corners of a tall house on a windy day.",
        because: "Look at the plane through the middle of the ball, across the stream. As much must cross it as without the ball, but there is less open area in it.",
      };
    },
  ],
  2: [
    (r) => {
      const [who, does, what] = r.pick(MOVERS);
      return {
        question: `The calculation says that a smooth stream does not push a ball along at all. ${who} ${does} and clearly feels a push from the ${what}. What follows?`,
        right: [`Real ${what} breaks a condition of the calculation`, `Real ${what} sticks to the body and leaves whirls behind it. Both were ruled out in the calculation.`],
        wrong: [["Somebody has made a mistake in solving the equation", "The answer meets every condition that was set. The trouble lies in the conditions.", "conditions-unchecked"], [`Equations like this do not apply to ${what} at all`, "They do, wherever the conditions hold. In front of the body, a little away from its surface, the answer is very good.", "conditions-unchecked"]],
        solution: ["The solution was checked: far away an even stream, nothing goes into the ball, no whirls, no sources. So the mathematics is fine.", "A right deduction with a wrong result means that something in the starting point does not fit.", `Real ${what} sticks to the surface. This slow layer tears off behind the body and whirls, so the pressure behind is lower than in front.`],
        sense: "Swirls behind a bridge pier are easy to see. They are what the calculation left out.",
        because: "Make the body long and tapering, so that hardly any whirls form, and the push nearly goes away. So the whirls are what makes the difference.",
      };
    },
    (r) => {
      const [stream, ball] = r.pick([["water", "a ball"], ["air", "a round balloon"], ["water", "a round stone"], ["air", "a ball on a thread"]] as const);
      return {
        question: `In the ideal case, without whirls and sticking, ${stream} does not push ${ball} along at all, though it streams past all the time. Why not?`,
        right: ["It presses equally hard in front and behind", "The stream closes up behind the ball just as it parted in front. The two are mirror images, so the pressures are too, and they cancel."],
        wrong: [["It never touches the ball, but always turns away before", "It runs right along the surface. It does press on the ball, only equally hard from both sides.", "conditions-unchecked"], ["It is slowed down evenly all around the ball", "It is not slower all around. At the sides it is one and a half times as fast.", "obstacle-slows"]],
        solution: ["The speeds near the ball are v₀ cos θ (1 − a³/r³) and v₀ sin θ (1 + a³/(2r³)).", "Exchange front and back, and the sizes of both stay the same. So the pressures in front and behind are equal, place by place.", "The pushes from both sides cancel, and nothing is left to carry the ball along."],
        sense: "This annoyed people in the 1700s, for every boatman knew better. The missing piece was the stickiness of real water.",
        because: "Watch how fast the stream is before it reaches the ball and after it has passed. In the ideal case it leaves with all the speed that it had, so it has given nothing to the ball.",
      };
    },
    (r) => {
      const [stream, ball] = r.pick([["a river", "a round boulder"], ["the wind", "a round water tower"], ["a brook", "a round stone"], ["a current in the sea", "a round buoy"]] as const);
      return {
        question: `Where does the ideal answer describe ${stream} around ${ball} quite well, although real streams stick and whirl?`,
        right: ["In front of it, a little away from the surface", "The sticky layer is thin there, and the whirls form only behind. At the sides, outside the thin layer, it is good as well."],
        wrong: [["Right at its surface, all the way around it", "There it fails most plainly. The ideal stream slides along at up to 1.5 times the speed, and the real one stands still.", "conditions-unchecked"], ["Behind it, where the stream closes again", "Behind it a real stream does not close smoothly. It tears off and swirls.", "conditions-unchecked"]],
        solution: ["Ask at each place whether the conditions hold: no whirls, no sticking.", "Right at the surface the real stream sticks. Behind, the slow layer has torn off and whirls.", "In front, and at the sides outside a thin layer, neither has any effect yet. There the ideal answer is good."],
        sense: "This is how airplanes are designed: with the ideal flow outside, and a thin sticky layer worked out by itself.",
        because: "Drop some dye in upstream. Its lines part in front just as the calculation draws them, and get muddled only after they have passed the middle.",
      };
    },
  ],
  3: [
    (r) => {
      const [block, hole] = r.pick([["a block of steel", "a round bubble of gas"], ["a wall of concrete", "a ball of foam"], ["a block of glass", "a round bubble of air"], ["a very thick plate of ice", "a round hollow filled with air"]] as const);
      return {
        question: `Heat streams evenly through ${block} and meets ${hole}, through which practically no heat passes. The formula is the same as for the ideal stream of water past a ball. For real water it fails behind the ball. Is it true to nature for the heat?`,
        right: ["Yes, heat meets all the conditions of the formula", "Heat always flows down the slope of the temperature, so it cannot whirl. And it has no stickiness that could tear off."],
        wrong: [["No, the same equation must fail in the same place", "The equation did not fail. For water a condition did, and for heat that condition holds.", "conditions-unchecked"], ["No, behind the hole the heat whirls, as water does", "That takes something from water that is not in the equation. A flow that goes with a slope has no whirls at all.", "same-stuff"]],
        solution: ["Water in a river: the condition without whirls is broken behind the ball. That is why the formula fails there.", "Heat: its flow is always K times the slope of the temperature, and whatever is a slope never goes around in circles.", "Nothing enters the hole, nothing is made on the way, and far off the flow is even. So here all the conditions hold, and so does the answer, in front and behind."],
        sense: "So right behind the hole the flow of heat is zero, just as in front. The place behind it lies in a shadow, but a short one.",
        because: "If heat went around in a circle, it would run downhill all the way and still come back to the same height. That cannot be.",
      };
    },
    (r) => {
      const [body, other] = r.pick([["A trout", "a ball of the same width"], ["The strut of an old airplane, shaped like a long drop,", "a round rod of the same width"], ["A submarine", "a ball of the same width"], ["A penguin", "a ball of the same width"]] as const);
      return {
        question: `${body} is pushed back far less by the real stream than ${other}, though it has much more surface. What does the calculation for the ideal stream have to do with that?`,
        right: ["Past the long body the real stream comes closer to the ideal one", "Behind the long tapering body it closes with hardly any whirls. In the ideal stream there is no push at all. The better its conditions hold, the smaller the push."],
        wrong: [["Nothing, since the ideal stream does not exist", "It does not exist, but one can come close to it. The conditions tell what has to be avoided: whirls.", "conditions-unchecked"], ["The long body slows the water less, because it is less in the way", "Both are equally wide, so both are equally in the way. What differs is how the stream closes behind them.", "obstacle-slows"]],
        solution: ["In the ideal stream nothing is pushed, whatever its shape. There the stream closes smoothly behind every body.", "Real water sticks, and behind a blunt body it tears off and leaves a wide swirling wake.", "Along a body that gets thinner slowly, the stream can stay on the surface to the end. Few whirls are left, and the push is small."],
        sense: "So the back of a body matters more than its front. Fast fish are round in front and pointed behind.",
        because: "Look at the wake. The energy in its whirls must come from somewhere, and it comes from the push. A small wake means a small push.",
      };
    },
    (r) => {
      const [body, stream] = r.pick([["a ball", "water"], ["a round stone", "a river"], ["a balloon", "air"], ["a round buoy", "sea water"], ["a pearl", "water"]] as const), who = r.pick(PEOPLE);
      return {
        question: `${who} has two films of ${stream} streaming past ${body}. One was calculated for the ideal stream, the other shows a real one. ${who} plays both backward. What can be seen?`,
        right: ["The ideal one looks right, and the real one looks wrong", "In the ideal stream front and back are alike. In the real one they are not: run backward, it has its whirls in front of the body."],
        wrong: [["Both look right, because a stream may go either way", "Only one without a wake may. In the real film the whirls would come first and then vanish at the body.", "conditions-unchecked"], ["Both look wrong, because the body has to slow the stream", "The ideal stream is not slowed down in all. It arrives and leaves with the same speed.", "obstacle-slows"]],
        solution: ["In the ideal answer the speed depends on a³/r³ and on the sine and cosine. Exchange front and back, and all the sizes stay the same.", "So the film of it, run backward, shows the same stream going the other way.", "In the real film the wake lies behind the body. Run backward, whirls come in with the stream and vanish at the body. No real stream does that."],
        sense: "The same mirror tells why the ideal stream does not push: what happens in front happens behind as well.",
        because: "Whirls use up motion and turn it into heat, and that never runs backward by itself. A stream that has none of them has no direction in time.",
      };
    },
  ],
});

/** Goes through a wall in thin slices. In each the temperature falls by the flow times the slice over K A. */
const farSide = (hot: number, watts: number, layers: readonly (readonly [k: number, area: number, d: number])[]) => { let t = hot; for (const [k, a, d] of layers) for (let i = 0; i < 100; i++) t -= (watts * d) / 100 / (k * a); return t; };
const wattsBetween = (hot: number, cold: number, layers: readonly (readonly [number, number, number])[]) => solve((h) => farSide(hot, h, layers) - cold, 0, 1e6);
/** What a wall is made of, its K, and sensible thicknesses, areas and temperatures. */
const WALLS = [
  ["brick wall", "brick", 0.6, [0.12, 0.2, 0.24, 0.3], [8, 10, 12, 15, 20], [20, 21, 22], [0, 2, 5, 8, 10]],
  ["wooden door", "this wood", 0.15, [0.03, 0.04, 0.05], [1.8, 2], [18, 20, 22], [0, 4, 6, 8, 10]],
  ["concrete cellar wall", "concrete", 1.5, [0.2, 0.25, 0.3], [10, 12, 15, 20], [18, 20], [8, 10, 12, 14]],
  ["snow wall of an igloo", "packed snow", 0.25, [0.2, 0.25, 0.3, 0.4], [8, 10, 12], [0, 2, 4], [-20, -25, -30]],
  ["straw wall of a hut", "straw", 0.06, [0.3, 0.4, 0.5], [10, 15, 20, 25], [18, 20, 22], [-10, -5, 0]],
] as const;
/** Layers with a round resistance for one square meter: what, K, thickness, d / K. */
const HEAVY = [["12 cm of brick", 0.6, 0.12, 0.2], ["24 cm of brick", 0.6, 0.24, 0.4], ["30 cm of brick", 0.6, 0.3, 0.5], ["15 cm of concrete", 1.5, 0.15, 0.1], ["30 cm of concrete", 1.5, 0.3, 0.2], ["6 cm of wood", 0.15, 0.06, 0.4]] as const;
const FOAM = [[2, 0.5], [4, 1], [6, 1.5], [8, 2], [10, 2.5], [12, 3], [16, 4]] as const;
/** Adding up the narrow rings around a pipe: the sum of (step / radius) from a to b. */
const rings = (a: number, b: number) => area((x) => 1 / x, a, b);
const PIPES = [["hot-water pipe", [55, 60, 65, 70], [10, 15, 20]], ["heating pipe", [60, 70, 80], [5, 10, 15]], ["steam pipe", [110, 120, 130], [20, 25, 30]]] as const;
/** A person at rest gives off about 100 W. */
const people = (watts: number) => (watts < 70 ? "less than one person gives off" : watts < 150 ? "about what one person gives off" : `about what ${num(round(watts / 100, 1))} people give off`);

const ideas: Idea[] = [
  {
    id: "partners", name: "Who plays which part", concept: true,
    spot: "The question asks what goes with what, which formula to take over, why so many things follow one equation, or where the likeness ends.",
    teach: [
      "Think of a play that is put on in many theaters. The parts are always the same: a height, a flow that runs downhill, a source where the flow begins, and a material that makes it easy or hard. Only the actors change. In one theater the height is a voltage, in the next a temperature, in the third the number of neutrons in each cubic meter.",
      "Learn the parts, and you can walk into any of these theaters. A person at 37 °C beside a warm stone at 60 °C: who is the source? The person, who makes about 100 watts all day. The stone is only higher up, and it will cool.",
      "Two sentences make the play: something flows downhill, and nothing is lost on the way. From them comes the whole landscape, and nothing more. They do not say what the thing is made of, and they do not say that two sources push each other.",
      "And they are conditions. Is a wall still warming up, are neutrons swallowed on the way, or do we look closer than the distance between two hits? Then one of the sentences fails, and so does the likeness.",
    ],
    plan: [
      "Say the two sentences for the thing in front of you: what flows downhill, and what is not lost on the way?",
      "Give each quantity its part: height, flow, source or material.",
      "Replace each letter by its partner. Lengths and shapes stay as they are.",
      "Ask whether both sentences are really true here: steady, nothing swallowed, not too close to the grains.",
    ],
    say: {
      ask: "Is a hot stone like a charge, because heat comes out of it?",
      points: ["Being hot is a height, like a high voltage", "A charge is a source, where flow begins and never stops", "A stone makes no heat, so it cools down", "A heater, a lamp or a living body is a source"],
      model: "No. The stone is only high up in the landscape, like something at a high voltage. Heat runs out of it for a while, and then it is as cold as its surroundings. A charge is a place where the flow begins for good. The partner of that is something that makes new heat all the time, such as a heater, a lamp or a sleeping cat.",
    },
    step: "Put them side by side",
    before: { lesson: "electrostatics", what: "how the voltage makes a landscape, and how field lines begin on charge" },
    make: (r, level) => (level === 2 && r.chance(0.35) ? sameShare(r) : dictionaryCases(r, level)),
  },
  {
    id: "walls", name: "A wall is a resistor",
    spot: "Heat goes through something flat: a wall, a door, a window, or several layers. A thickness, an area or a temperature is changed or asked for.",
    teach: [
      "Think of a wall as a row of people who pass buckets along. The larger the difference in temperature, the more eagerly they pass. The thicker the wall, the longer the row, and the more the eagerness is spread out: each one feels only a small part of the difference. So the heat goes with the difference, and with one over the thickness.",
      "Now give every layer a number, its resistance: thickness over K times area, d / (K A). It tells how many degrees you need to press one watt through. The watts are the degrees divided by the resistance.",
      "Two layers one behind the other: every watt must cross both, so the resistances add. With 0.2 and 0.8 degrees for each watt you have 1 in all, and 20 degrees press 20 watts through. The first layer uses up 0.2 × 20 = 4 degrees of them and the second 16. The poor conductor takes most of the fall.",
      "Two ways side by side, a wall and a window: each has the full 20 degrees for itself. Work out the watts of each and add those.",
    ],
    see: {
      demo: { module: "circuit", params: { voltage: 20, resistance1: 2, resistance2: 8, parallel: 0 }, sliders: ["parallel", "resistance1", "resistance2"] },
      guess: "The battery is a difference of 20 degrees, and the bulbs are a brick layer with resistance 2 and a foam layer with 8. How large is the current, which is the heat? You may double one of the two layers. Which one helps more? Guess, then try both.",
      saw: "In a row the current is 20 / (2 + 8) = 2. With the brick doubled it is 20 / 12 = 1.67, with the foam doubled 20 / 18 = 1.11. Work on the layer that already resists most. Side by side the current jumps to 10 + 2.5 = 12.5, because each way has all 20 for itself.",
    },
    plan: [
      "Sketch the way of the heat. Must it cross everything in a row, or can it choose between ways?",
      "Give each part its resistance, d / (K A), with d in meters.",
      "In a row add the resistances. Side by side work out the watts of each way and add them.",
      "Watts are degrees divided by resistance. The fall in one layer is the watts times its own resistance.",
      "Check: thicker must mean less, larger or better conducting must mean more.",
    ],
    say: {
      ask: "Why does it help so little to make the brick thicker, once a wall has foam on it?",
      points: ["The same heat must cross both layers", "Their resistances add", "Foam has most of the resistance already", "Doubling a small number in a sum changes the sum only a little"],
      model: "Every bit of heat has to cross the brick and the foam, so their resistances add up. The foam conducts so badly that nearly all of the sum is foam. If I double the brick, I double the small number, and the sum hardly grows. If I double the foam, I nearly double the sum, and the loss is nearly halved.",
    },
    step: "A wall is a resistor",
    before: { lesson: "fields", what: "how heat flows through a brick wall, and what the conductivity means" },
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.5)) {
          const [thing, stuff, K, ds, as, ins, outs] = r.pick(WALLS), d = r.pick(ds), A = r.pick(as), t1 = r.pick(ins), t2 = r.pick(outs), dt = t1 - t2, H = (K * A * dt) / d, diff = `${t1} − ${t2 < 0 ? `(${num(t2)})` : t2} = ${dt}`;
          return orChoose(r, {
            question: `${capital(an(thing))} has ${num(A)} square meters and is ${num(d)} m thick. Its inner side is at ${t1} °C and its outer side at ${num(t2)} °C. For ${stuff} K is ${K}. How much heat goes through?`,
            right: { value: H, why: `The difference is ${dt} degrees, and ${K} × ${num(A)} × ${dt} / ${num(d)} = ${num(H)} W.` },
            wrong: [
              slip(H / A, `That goes through one square meter. There are ${num(A)} of them.`, "stopped-early", `${K} × ${dt} / ${num(d)} = ${num(H / A)}`),
              slip(K * A * dt * d, "You multiplied by the thickness. Then a thicker wall would let more heat through.", "upside-down", `${K} × ${num(A)} × ${dt} × ${num(d)} = ${num(K * A * dt * d)}`),
              slip((K * A * t1) / d, `You used the ${t1} °C inside alone. What drives the heat is the difference between the two sides.`, "part-left-out", `${K} × ${num(A)} × ${t1} / ${num(d)} = ${num((K * A * t1) / d)}`),
              slip(K * A * dt, `The thickness is missing. The same fall of ${dt} degrees over a shorter way would be steeper.`, "part-left-out", `${K} × ${num(A)} × ${dt} = ${num(K * A * dt)}`),
            ].filter((w) => w.value > 0),
            typed: { unit: "W", hint: "H = K A (T₁ − T₂) / d. What drives the heat is the difference of the two temperatures." },
            solution: [`The difference of the two sides drives the heat: ${diff} degrees.`, `That fall is spread over ${num(d)} m, so the slope is ${dt} / ${num(d)} = ${num(dt / d)} degrees per meter.`, `K times the slope is the flow through one square meter: ${K} × ${num(dt / d)} = ${num((K * dt) / d)} W.`, `Times ${num(A)} square meters that is ${num(H)} W.`],
            sense: `A person at rest gives off about 100 W. So this is ${people(H)}.`,
            proof: () => wattsBetween(t1, t2, [[K, A, d]]),
          });
        }
        const H = r.pick([24, 36, 48, 60, 72, 90, 120, 180, 240, 300, 360]), n = r.pick([2, 3, 4]), many = ["", "", "twice", "three times", "four times"][n];
        const [change, up, why, letter] = r.pick([
          [`You make the insulation ${many} as thick`, false, `The same fall in temperature is spread over ${many} the way, so the slope is ${n} times gentler`, 2],
          [`You take another insulation with ${many} the resistance`, false, "Watts are degrees divided by resistance", 2],
          [`The difference in temperature becomes ${many} as large`, true, `The slope is ${n} times as steep, and the flow goes with the slope`, 3],
          [`The area becomes ${many} as large, with the same thickness and temperatures`, true, `Every square meter lets through what it did before, and there are ${n} times as many`, 1],
          [`The insulation gets wet and now conducts ${many} as well`, true, "The flow is K times the slope, and the slope has stayed the same", 0],
        ] as const), out = up ? H * n : H / n, turned = up ? H / n : H * n;
        return orChoose(r, {
          question: `${r.pick(["Heat through a flat wall", "The loss through the side of a cold store", "The heat that leaks in through the flat ceiling of a cold room", "Heat through a flat roof"])} is ${H} watts. ${change}, and nothing else changes. How many watts now?`,
          right: { value: out, why: `${why}: ${H} ${up ? "×" : "/"} ${n} = ${num(out)} W.` },
          wrong: [
            slip(turned, `That goes the wrong way. ${up ? "This change helps the heat through." : "This change holds the heat back."}`, "upside-down", `${H} ${up ? "/" : "×"} ${n} = ${num(turned)}`),
            slip(up ? H * n * n : H / n / n, `You used the factor ${n} twice, as if the square counted. In a flat wall the flow goes evenly with each of these.`, "wrong-power", `${H} ${up ? "×" : "/"} ${n * n} = ${num(up ? H * n * n : H / n / n)}`),
            slip(H, "That would mean that the change makes no difference.", "part-left-out", `Still ${H} W`),
          ],
          typed: { unit: "W", hint: "H = K A (T₁ − T₂) / d. Which letter has changed, and does it stand above or below the line?" },
          solution: [`The rule is H = K A (T₁ − T₂) / d. Here one part of it has become ${n} times as large.`, `${why}.`, `So the heat is ${up ? `${n} times as much` : `divided by ${n}`}: ${num(out)} W.`],
          sense: up ? "More watts: whoever pays for the heating will notice." : "Fewer watts: that is what insulation is for.",
          proof: () => { const base = [0.04, 10, 0.1, 20] as const, b = base.map((x, i) => (i === letter ? x * n : x)); return (H * wattsBetween(b[3], 0, [[b[0], b[1], b[2]]])) / wattsBetween(20, 0, [[0.04, 10, 0.1]]); },
        });
      }
      const [heavy, k1, d1, r1] = r.pick(HEAVY), [cm, r2] = r.pick(FOAM), rs = r1 + r2;
      if (level === 2) {
        const t1 = r.pick([18, 20, 22]), t2 = r.pick([-10, -6, -5, -2, 0, 2, 4]), dt = t1 - t2, q = dt / rs, A = r.pick([10, 15, 20, 30, 40, 60]), kind = r.int(0, 2);
        const wall = `A house wall has ${heavy} on the inside and ${cm} cm of foam on the outside. K is ${k1} for the first and 0.04 for the foam.`, temps = `The inner side is at ${t1} °C and the outer side at ${num(t2)} °C`;
        const resist = [`Take one square meter. The first layer has the resistance ${d1} / ${k1} = ${r1} degrees for each watt, the foam ${num(cm / 100)} / 0.04 = ${r2}.`, `The heat must cross both, so they add: ${r1} + ${r2} = ${num(rs)}.`];
        if (kind === 0) return orChoose(r, {
          question: `${wall} ${temps}. How much heat goes through ${A} square meters of it?`,
          right: { value: A * q, why: `In a row the resistances add. One square meter has ${r1} + ${r2} = ${num(rs)}, so ${dt} / ${num(rs)} = ${num(q)} W pass through it, and ${A} times as much through all.` },
          wrong: [
            slip((A * dt) / r1 + (A * dt) / r2, "You added the watts of the two layers, as if the heat could choose between them. It has to cross both, one after the other.", "row-or-side", `${A} × ${dt} / ${r1} = ${num((A * dt) / r1)}`, `${A} × ${dt} / ${r2} = ${num((A * dt) / r2)}`, `Together ${num((A * dt) / r1 + (A * dt) / r2)} W`),
            slip((A * dt) / r2, "You counted the foam alone. The other layer resists as well.", "part-left-out", `${A} × ${dt} / ${r2} = ${num((A * dt) / r2)}`),
            slip(q, `That goes through one square meter. The wall has ${A}.`, "stopped-early", `${dt} / ${num(rs)} = ${num(q)}`),
            slip((A * dt) / r1, "That would be the loss without the foam.", "part-left-out", `${A} × ${dt} / ${r1} = ${num((A * dt) / r1)}`),
          ],
          typed: { unit: "W", hint: "Give each layer its resistance d / K for one square meter. The heat must cross both." },
          solution: [...resist, `The difference of ${dt} degrees presses ${dt} / ${num(rs)} = ${num(q, 4)} W through each square meter.`, `Through ${A} square meters go ${A} × ${num(q, 4)} = ${num(A * q)} W.`],
          sense: `Without the foam it would be ${num((A * dt) / r1)} W, ${num(rs / r1, 2)} times as much.`,
          proof: () => wattsBetween(t1, t2, [[k1, A, d1], [0.04, A, cm / 100]]),
        });
        if (kind === 1) {
          const joint = t1 - q * r1, tenth = (x: number) => Math.round(10 * x) / 10, loss = tenth(q * r1), other = tenth(q * r2);
          return orChoose(r, {
            question: `${wall} ${temps}. How warm is it between the two layers?`,
            right: { value: tenth(joint), why: `Each square meter lets ${num(q, 4)} W through, and they need ${num(q, 4)} × ${r1} = ${many(loss, "degree")} to cross the first layer. So ${t1} − ${num(loss)} = ${num(tenth(joint))} °C are left.` },
            wrong: [
              slip((t1 + t2) / 2, "You took the middle. That is right only when both layers resist equally much, and foam resists far more for its thickness.", "part-left-out", `(${t1} + ${num(t2)}) / 2 = ${num((t1 + t2) / 2)}`.replace("+ −", "− ")),
              slip(tenth(t1 - other), "You gave the fall of the foam to the first layer. The layer that resists more takes the larger part of the fall.", "upside-down", `${num(q, 4)} × ${r2} = ${num(other)}`, `${t1} − ${num(other)} = ${num(tenth(t1 - other))}`),
              slip(loss, "That is how many degrees are lost in the first layer. Take them away from the temperature inside.", "stopped-early", `${num(q, 4)} × ${r1} = ${num(loss)}`),
            ].filter((w) => Math.abs(w.value) > 1e-9),
            typed: { unit: "°C", hint: "First find the watts through one square meter. How many degrees do they need for the first layer?" },
            solution: [...resist, `So ${dt} / ${num(rs)} = ${num(q, 4)} W go through each square meter.`, `To press them through the first layer takes ${num(q, 4)} × ${r1} = ${many(loss, "degree")}.`, `Between the layers it is ${t1} − ${num(loss)} = ${num(tenth(joint))} °C.`],
            sense: joint > 10 ? "The heavy layer stays warm, which is why builders put the foam outside." : "The first layer resists quite a lot here, so it takes a good part of the fall.",
            // As much must arrive at the joint as leaves it.
            proof: () => solve((t) => (k1 * (t1 - t)) / d1 - (0.04 * (t - t2)) / (cm / 100), t2, t1),
          });
        }
        const area2 = r.pick([20, 25, 30, 40, 50, 60]), diff = r.pick([15, 20, 25, 30]), [room, machine, thicks] = r.pick([["cold store", "The cooling machine can carry off", [5, 8, 10, 12, 15, 20]], ["mountain hut", "The small stove can give", [5, 6, 8, 10, 12, 15, 20]], ["camping van", "The heater can give", [3, 4, 5, 6]]] as const), thick = r.pick(thicks), limit = (0.04 * area2 * diff) / (thick / 100);
        return orChoose(r, {
          question: `A ${room} has ${area2} square meters of walls, floor and roof, all of foam with K = 0.04. The two sides of the foam differ by ${diff} degrees. ${machine} ${num(limit)} watts. How thick must the foam be, in centimeters, so that this is just enough?`,
          right: { value: thick, why: `From H = K A (T₁ − T₂) / d follows d = 0.04 × ${area2} × ${diff} / ${num(limit)} = ${num(thick / 100)} m.` },
          wrong: [
            slip(thick / 100, `That is right in meters. The question asks for centimeters.`, "stopped-early", `0.04 × ${area2} × ${diff} / ${num(limit)} = ${num(thick / 100)}`),
            slip(100 / thick, "The division is turned around. A stronger machine must allow thinner foam.", "upside-down", `${num(limit)} / (0.04 × ${area2} × ${diff}) = ${num(100 / thick)}`),
            slip((4 * diff) / limit, "The area was left out. Every square meter lets its share of heat through.", "part-left-out", `0.04 × ${diff} / ${num(limit)} = ${num((0.04 * diff) / limit)} m`),
          ],
          typed: { unit: "cm", hint: "Solve H = K A (T₁ − T₂) / d for d. The rule wants meters." },
          solution: [`Write H = K A (T₁ − T₂) / d and solve for the thickness: d = K A (T₁ − T₂) / H.`, `On top: 0.04 × ${area2} × ${diff} = ${num(0.04 * area2 * diff)}.`, `Divided by ${num(limit)} W that is ${num(thick / 100)} m, or ${thick} cm.`],
          sense: `Half of it would let ${num(2 * limit)} W through, too much for the machine. So it should be a bit more than ${thick} cm to be safe.`,
          proof: () => 100 * solve((d) => limit - wattsBetween(diff, 0, [[0.04, area2, d]]), 0.001, 2),
        });
      }
      const kind = r.int(0, 3), who = r.pick(PEOPLE);
      if (kind === 0) {
        const n = r.pick([3, 4, 5, 6, 8, 10]), need = (n - 1) * r1, d = need * 4, before = r.pick([60, 80, 90, 120]) * r.pick([10, 20]);
        return orChoose(r, {
          question: `${who} has a wall of ${heavy}, with K = ${k1}, that loses ${num(before)} W. ${who} wants to put foam on it, with K = 0.04, so that it loses only one ${["", "", "", "third", "fourth", "fifth", "sixth", "", "eighth", "", "tenth"][n]} of that at the same temperatures. How many centimeters of foam does that take?`,
          right: { value: d, why: `The resistance must become ${n} times as large. The wall itself brings one part, so the foam has to bring the other ${n - 1}: ${n - 1} × ${r1} = ${num(need)} for one square meter, and ${num(need)} × 0.04 = ${num(d / 100)} m.` },
          wrong: [
            slip(n * r1 * 4, `You made the foam alone ${n} times as good as the wall. The wall is still there and brings its own part.`, "part-left-out", `${n} × ${r1} × 0.04 = ${num((n * r1 * 4) / 100)} m`),
            slip((n - 1) * d1 * 100, `That is how much more of the same material it would take. Foam conducts ${num(k1 / 0.04)} times worse, so much less is enough.`, "part-left-out", `${n - 1} × ${num(d1 * 100)} = ${num((n - 1) * d1 * 100)}`),
            slip(r1 * 4, `So much foam has the same resistance as the wall. That brings the loss to half, not to one part in ${n}.`, "stopped-early", `${r1} × 0.04 = ${num(r1 * 0.04)} m`),
          ],
          typed: { unit: "cm", hint: "For a fixed difference in temperature the loss goes as one over the resistance. How much of the new resistance is there already?" },
          solution: [`One square meter of the wall has the resistance ${d1} / ${k1} = ${r1}.`, `To lose only one part in ${n}, the whole resistance must be ${n} times as large: ${num(n * r1)}.`, `The two layers stand in a row, so their resistances add. The wall brings ${r1}, and the foam has to bring ${num(n * r1)} − ${r1} = ${num(need)}.`, `For foam d / 0.04 = ${num(need)}, so d = ${num(d / 100)} m, which is ${num(d)} cm.`],
          sense: `The watts and the area drop out. Every wall of ${heavy} needs the same foam for this.`,
          proof: () => 100 * solve((x) => wattsBetween(20, 0, [[k1, 1, d1]]) / n - wattsBetween(20, 0, [[k1, 1, d1], [0.04, 1, x]]), 0, 3),
        });
      }
      if (kind === 1) {
        const wall = r.pick([15, 18, 20, 24, 30]), win = r.pick([2, 3, 4, 5, 6]), dt = r.pick([15, 20, 25]), rw = r.pick([2, 2.5, 3, 4]), g = r.pick([0.4, 0.5]), a = (wall * dt) / rw, b = (win * dt) / g, share = (100 * b) / (a + b);
        return orChoose(r, {
          question: `An outer wall of a room has ${wall} square meters of good masonry and ${win} square meters of window. One square meter has a resistance of ${rw} degrees for each watt in the masonry and ${g} in the window. The difference in temperature is ${dt} degrees. What share of the heat leaves through the window, in percent?`,
          right: { value: share, why: `Side by side each way has all ${dt} degrees. The masonry loses ${num(a)} W and the window ${num(b)} W, so the window has ${num(b)} of ${num(a + b)} W.` },
          wrong: [
            slip((100 * win) / (wall + win), "You compared only the areas. A square meter of window lets much more heat through than one of masonry.", "part-left-out", `${win} / (${wall} + ${win}) = ${num(win / (wall + win))}`),
            slip((100 * g) / (rw + g), "You added the resistances, as if the heat had to cross the masonry and then the window. It takes the one way or the other.", "row-or-side", `${g} / (${rw} + ${g}) = ${num(g / (rw + g))}`),
            slip((100 * a) / (a + b), "That is the share of the masonry.", "stopped-early", `${num(a)} / ${num(a + b)} = ${num(a / (a + b))}`),
          ],
          typed: { unit: "%", hint: "Two ways side by side. Work out the watts of each one, then compare." },
          solution: [`The heat takes the one way or the other, so work out each by itself. Both have the full ${dt} degrees.`, `Masonry: ${dt} / ${rw} = ${num(dt / rw, 4)} W through each square meter, times ${wall} is ${num(a)} W.`, `Window: ${dt} / ${g} = ${num(dt / g, 4)} W through each, times ${win} is ${num(b)} W.`, `Together they lose ${num(a + b)} W, and ${num(b)} / ${num(a + b)} is ${num(share)}%.`],
          sense: `The window has only ${num((100 * win) / (wall + win), 2)}% of the area. The degrees drop out: on a colder day both lose more, and the share stays.`,
          proof: () => { const [m, w] = [wattsBetween(dt + 5, 5, [[0.04, wall, 0.04 * rw]]), wattsBetween(dt + 5, 5, [[1, win, g]])]; return (100 * w) / (m + w); },
        });
      }
      if (kind === 2) {
        const A = r.pick([5, 10, 15, 20, 25]), dcm = r.pick([8, 10, 16, 20]), dt = r.pick([20, 25, 30]), [metal, km] = r.pick([["steel", 50], ["stainless steel", 15], ["aluminum", 200]] as const), s = r.pick([4, 6, 8, 10, 15, 20, 30, 40]), foam = (0.04 * A * dt * 100) / dcm, bolts = (km * s * 1e-4 * dt * 100) / dcm, sum = foam + bolts;
        if (bolts / foam < 0.12 || bolts / foam > 2) return null;
        return orChoose(r, {
          question: `${A} square meters of foam, ${dcm} cm thick with K = 0.04, are held on by bolts of ${metal} that go straight through. For ${metal} K is ${km}, and all the bolts together have a cross-section of ${s} square centimeters. The two sides differ by ${dt} degrees. How much heat goes through in all?`,
          right: { value: sum, why: `Foam and bolts lie side by side, so their watts add: ${num(foam)} + ${num(bolts)} = ${num(sum)} W.` },
          wrong: [
            slip(foam, `That is the foam alone. The bolts look too thin to matter, but ${metal} conducts ${num(round(km / 0.04, 2))} times better.`, "part-left-out", `0.04 × ${A} × ${dt} / ${num(dcm / 100)} = ${num(foam)}`),
            slip(bolts, "That is the heat through the bolts alone. The foam lets some through as well.", "part-left-out", `${km} × ${num(s * 1e-4)} × ${dt} / ${num(dcm / 100)} = ${num(bolts)}`),
            slip((foam * bolts) / sum, "You added the resistances, as if the heat had to cross the foam and then the bolts. They lie side by side.", "row-or-side", `1 / (1/${num(foam)} + 1/${num(bolts)}) = ${num((foam * bolts) / sum)}`),
          ],
          typed: { unit: "W", hint: "The heat can go through the foam or along a bolt. Turn square centimeters into square meters first." },
          solution: ["The heat has two ways side by side, and each has the full difference in temperature.", `Foam: 0.04 × ${A} × ${dt} / ${num(dcm / 100)} = ${num(foam)} W.`, `${s} square centimeters are ${num(s * 1e-4)} square meters. Bolts: ${km} × ${num(s * 1e-4)} × ${dt} / ${num(dcm / 100)} = ${num(bolts)} W.`, `Side by side the flows add: ${num(foam)} + ${num(bolts)} = ${num(sum)} W.`],
          sense: `The bolts fill only one part in ${num(round((A * 1e4) / s, 2))} of the area, and they carry ${num((100 * bolts) / sum, 2)}% of the heat. Builders call this a cold bridge.`,
          proof: () => wattsBetween(dt, 0, [[0.04, A, dcm / 100]]) + wattsBetween(dt, 0, [[km, s * 1e-4, dcm / 100]]),
        });
      }
      const V = r.pick([60, 100, 120, 200, 240, 300]), [m1, e1] = r.pick([["glass", 6], ["mica", 5], ["porcelain", 6]] as const), [m2, e2] = r.pick([["plastic", 2], ["paper", 3], ["oil", 2]] as const), t1 = r.pick([1, 2, 3, 4]), t2 = r.pick([1, 2, 3]), a = t1 / e1, b = t2 / e2, v2 = (V * b) / (a + b);
      return orChoose(r, {
        question: `Two wide metal plates are at 0 and ${V} volts. Between them lie a sheet of ${m1}, ${t1} mm thick with κ = ${e1}, and a layer of ${m2}, ${t2} mm thick with κ = ${e2}. How many volts does the voltage fall in the ${m2} alone? Think of heat through two layers.`,
        right: { value: v2, why: `The same κ E crosses both, as the same heat would. Each layer takes a fall that goes with d / κ: ${num(b)} for the ${m2} and ${num(a)} for the ${m1}, in the same units.` },
        wrong: [
          slip((V * t2) / (t1 + t2), "You shared the volts by the thickness alone. The material counts as well, just as brick and foam do not share the degrees by thickness.", "part-left-out", `${V} × ${t2} / (${t1} + ${t2}) = ${num((V * t2) / (t1 + t2))}`),
          slip((V * a) / (a + b), `That is the fall in the ${m1}.`, "stopped-early", `${V} × ${num(a)} / ${num(a + b)} = ${num((V * a) / (a + b))}`),
          slip((V * t2 * e2) / (t1 * e1 + t2 * e2), "You let a larger κ take more of the fall. But κ goes with the conductivity, and a good conductor takes less.", "upside-down", `${V} × ${t2 * e2} / (${t1 * e1} + ${t2 * e2}) = ${num((V * t2 * e2) / (t1 * e1 + t2 * e2))}`),
        ],
        typed: { unit: "V", hint: "κ plays the part of K, and volts the part of degrees. So d / κ is the resistance of a layer." },
        solution: ["Nothing starts or ends between the plates, so the same flow κ E crosses both layers. It is a wall of two layers, with volts for degrees and κ for K.", `The resistances go as d / κ: ${t1} / ${e1} = ${num(a)} and ${t2} / ${e2} = ${num(b)}.`, `In a row they add to ${num(a + b)}, and each layer takes its share of the ${V} volts.`, `The ${m2} takes ${V} × ${num(b)} / ${num(a + b)} = ${num(v2)} V.`],
        sense: `The rest, ${num(V - v2)} V, falls in the ${m1}. For its thickness the layer with the smaller κ always takes more.`,
        // The same flow must leave the joint as arrives there.
        proof: () => solve((x) => (e2 * x) / t2 - (e1 * (V - x)) / t1, 0, V),
      });
    },
  },
  {
    id: "pipes", name: "Round layers and the logarithm",
    spot: "Heat, or a field, goes outward around something long and round: a pipe, a wire, a cable. Two radii are given, and often a ln.",
    teach: [
      "Cut an onion across and look at the rings. Say that heat comes from the middle and has to pass them all. Every ring is crossed by the same heat, but the outer rings are longer. At twice the radius there is twice the room, so each square meter gets half as much. Half the flow needs only half the slope. That is where the 1/r comes from.",
      "Now think of rings that are each 10 percent larger than the one before. The next ring is 10 percent thicker, and the slope there is 10 percent gentler. So the temperature falls by the same amount in each of them. What counts is how many times you can grow by 10 percent on the way out, and not how many centimeters it takes.",
      "From 1 to 2 cm the radius doubles. So it does from 2 to 4 and from 10 to 20. Each doubling uses up the same number of degrees. The logarithm is nothing but this counting: ln 2 = 0.69 for one doubling, ln 4 = 1.39 for two, ln 8 = 2.08 for three.",
      "So the resistance of a round layer is ln(b/a) / (2π K L). It stands in the place where a flat wall has d / (K A).",
    ],
    see: {
      demo: { plot: "pipeheat" },
      guess: "The pipe has a radius of 2 cm, and with insulation out to 4 cm it loses 21.8 W on each meter. Now go out to 8 cm, which is three times as much insulation. Will the loss be a third? Guess, then move the outer radius from 4 to 8.",
      saw: "It is half, 10.9 W. From 2 to 4 is one doubling and from 2 to 8 is two, so the logarithm has only doubled. Look at the curve too: close to the pipe it falls steeply, and far out it is nearly flat. There the insulation has little left to do.",
    },
    plan: [
      "Draw the two circles. The inner radius is a, the outer one is b, both from the middle of the pipe.",
      "For the flow or the slope at one place use 1/r: twice as far out, half as much.",
      "For the whole loss, or a fall in temperature, take the ratio b/a and its logarithm.",
      "If ln(b/a) gets larger, the loss gets smaller by the same factor.",
      "Check: thicker insulation must help, but less than a flat wall would make you hope.",
    ],
    say: {
      ask: "Why does the tenth centimeter of insulation around a pipe do so much less than the first?",
      points: ["The same heat has to cross every ring", "The outer rings are larger, so the heat is spread thinner there", "A thinner flow needs a gentler slope, so fewer degrees are used up", "What counts is by which factor the radius grows"],
      model: "All the heat that leaves the pipe has to cross every ring around it. Close to the pipe the ring is small, so the heat is crowded and the temperature must fall steeply to press it through. Farther out the ring is large, the same heat is spread thin, and hardly any fall is needed. So an outer centimeter uses up only a few degrees and holds back little.",
    },
    step: "The heat that a pipe loses",
    before: { lesson: "gauss-law", what: "the field around a charged wire, which falls as 1/r for the same reason" },
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.5)) {
          const k = r.pick([1.5, 2, 2.5, 3, 4, 5]), r1 = r.pick([1, 2, 3, 4]), r2 = r1 * k, small = r.pick([4, 6, 8, 10, 12, 15, 20, 24, 30]), v1 = small * k;
          const [story, unit, what] = r.pick([
            [`A hot pipe is wrapped in thick insulation. At ${r1} cm from the middle of the pipe the temperature falls by ${num(v1)} degrees on each centimeter. How steeply does it fall`, "degrees per cm", "slope"],
            [`Heat streams outward from a long hot pipe through its insulation. At ${r1} cm from the middle ${num(v1)} watts cross each square meter. How many watts cross each square meter`, "W", "flow"],
            [`Inside a cable the field at ${r1} mm from the middle of the wire is ${num(v1)} kilovolts per meter. The space around the wire is filled evenly with plastic. How strong is the field`, "kV/m", "field"],
          ] as const), len = unit === "kV/m" ? "mm" : "cm";
          // From one ring to the other the temperature must not fall by more than a real pipe has to offer.
          if (what === "slope" && v1 * r1 * Math.log(k) > 90) return null;
          return orChoose(r, {
            question: `${story} at ${num(r2)} ${len} from the middle?`,
            right: { value: small, why: `It is ${num(k)} times as far out, so the ring around the middle is ${num(k)} times as large and the ${what} is ${num(k)} times weaker: ${num(v1)} / ${num(k)} = ${small}.` },
            wrong: [
              slip(small / k, "You used 1/r², the rule for a point. Around something long the flow can spread in only two directions, and not in three.", "wrong-power", `${num(k)} × ${num(k)} = ${num(k * k)}`, `${num(v1)} / ${num(k * k)} = ${num(small / k)}`),
              slip(v1, "That would be right for a flat wall. Here the rings grow on the way out, and the same amount is spread over more room.", "flat-for-round", `Still ${num(v1)}`),
              slip(v1 * k, "Farther out it must get weaker, not stronger.", "upside-down", `${num(v1)} × ${num(k)} = ${num(v1 * k)}`),
            ],
            typed: { unit, hint: "The same amount crosses every ring. How much larger is the outer ring?" },
            solution: [`Nothing is lost on the way out, so the same amount crosses the ring at ${r1} ${len} and the ring at ${num(r2)} ${len}.`, `The outer ring is ${num(r2)} / ${r1} = ${num(k)} times as large.`, `So each piece of it gets ${num(k)} times less: ${num(v1)} / ${num(k)} = ${small} ${unit}.`],
            sense: "This is the rule 1/r. It holds for heat around a pipe, for the field around a wire and for water that seeps out of a long pipe.",
            // Cut the ring open and count what crosses it.
            proof: () => { const total = area(() => v1 * r1, 0, 2 * Math.PI, 100); return total / area(() => r2, 0, 2 * Math.PI, 100); },
          });
        }
        const base = r.pick([2, 3]), n = r.pick(base === 2 ? [2, 3] : [2]), a = r.pick(base === 2 ? [1, 1.5, 2, 2.5, 3] : [1, 1.5, 2]), b1 = a * base, b2 = a * base ** n, out = r.pick([5, 6, 7, 8, 9, 10, 12, 14, 15, 16, 18, 20]), H = out * n, where = r.pick(["on each meter", "along its whole length", "on its way through the cellar"]);
        const growth = base === 2 ? "doubles" : "triples", noun = base === 2 ? "doubling" : "tripling";
        return orChoose(r, {
          question: `A pipe with a radius of ${num(a)} cm has insulation out to ${num(b1)} cm and loses ${H} W ${where}. More of the same insulation is put on, out to ${num(b2)} cm. How much does it lose ${where} now, for the same temperatures?`,
          right: { value: out, why: `From ${num(a)} to ${num(b1)} the radius ${growth} once, and from ${num(a)} to ${num(b2)} ${n === 2 ? "twice" : "three times"}. So ln(b/a) is ${n} times as large: ${H} / ${n} = ${out} W.` },
          wrong: [
            slip((H * (b1 - a)) / (b2 - a), `The insulation is ${num((b2 - a) / (b1 - a))} times as thick, and you divided by that. In a flat wall this would be right.`, "flat-for-round", `${num(b1)} − ${num(a)} = ${num(b1 - a)} and ${num(b2)} − ${num(a)} = ${num(b2 - a)}`, `${H} × ${num(b1 - a)} / ${num(b2 - a)} = ${num((H * (b1 - a)) / (b2 - a))}`),
            slip((H * b1) / b2, "You divided by how much the outer radius has grown. The logarithm of the ratio counts, and that grows more slowly.", "wrong-power", `${num(b2)} / ${num(b1)} = ${num(b2 / b1)}`, `${H} / ${num(b2 / b1)} = ${num((H * b1) / b2)}`),
            slip(H, "That would mean that the new insulation does nothing.", "part-left-out", `Still ${H} W`),
            slip(H * n, "More insulation cannot let more heat out.", "upside-down", `${H} × ${n} = ${H * n}`),
          ],
          typed: { unit: "W", hint: `ln(b/a) counts how often the radius ${growth}. Count it for both cases.` },
          solution: [`The loss goes as 1 / ln(b/a), and this logarithm counts how often the radius ${growth} on the way out.`, `Before: from ${num(a)} to ${num(b1)}, one ${noun}. Now: from ${num(a)} to ${num(b2)}, ${n === 2 ? "two" : "three"} of them.`, `So the logarithm is ${n} times as large, and the loss is ${H} / ${n} = ${out} W.`],
          sense: `It took ${num((b2 - a) / (b1 - a))} times as much thickness to get there. The outer layers do little.`,
          proof: () => (H * rings(a, b1)) / rings(a, b2),
        });
      }
      if (level === 2) {
        const [pipe, hots, rooms] = r.pick(PIPES), T1 = r.pick(hots), T2 = r.pick(rooms), dt = T1 - T2, a = r.pick([1, 1.5, 2, 2.5, 3, 4]), th = r.pick([1, 2, 3, 4, 5]), b = a + th, ln = Math.log(b / a), kind = r.int(0, 2);
        if (kind === 0) {
          const K = r.pick([0.035, 0.04, 0.045, 0.05]), L = r.pick([1, 5, 10, 12, 20, 25]), H = (2 * Math.PI * K * L * dt) / ln, top = 2 * Math.PI * K * L * dt, flat = (K * 2 * Math.PI * (a / 100) * L * dt) / (th / 100), skin = num(2 * Math.PI * (a / 100) * L, 4);
          return orChoose(r, {
            question: `A ${pipe} with a radius of ${num(a)} cm is ${L} m long and ${T1} °C hot. Its insulation reaches out to ${num(b)} cm from the middle and conducts with K = ${K}. The outside of the insulation is at ${T2} °C. How much heat does the pipe lose?`,
            right: { value: H, why: `The fall is ${dt} degrees. On top stands 2π × ${K} × ${L} × ${dt} = ${num(top, 4)}, below ln(${num(b)}/${num(a)}) = ${num(ln, 4)}, and that gives ${num(H)} W.` },
            wrong: [
              slip(flat, `You took a flat wall with the area of the pipe. But the rings get larger on the way out, from ${num(a)} to ${num(b)} cm.`, "flat-for-round", `2π × ${num(a / 100)} × ${L} = ${skin} square meters`, `${K} × ${skin} × ${dt} / ${num(th / 100)} = ${num(flat)}`),
              slip((top * a) / b, `You divided by ${num(b)}/${num(a)} itself. The rule wants the logarithm of this ratio.`, "wrong-power", `${num(top, 4)} / ${num(b / a, 4)} = ${num((top * a) / b)}`),
              slip(top, "That is only the top of the fraction. It still has to be divided by the logarithm.", "stopped-early", `2π × ${K} × ${L} × ${dt} = ${num(top)}`),
              slip(top * ln, "The logarithm grows when the insulation gets thicker, so it belongs below the line.", "upside-down", `${num(top, 4)} × ${num(ln, 4)} = ${num(top * ln)}`),
            ],
            typed: { unit: "W", hint: "H = 2π K L (T₁ − T₂) / ln(b/a). The radii may stay in centimeters, since only their ratio counts." },
            solution: [`From the pipe to the outside the temperature falls by ${T1} − ${T2} = ${dt} degrees.`, `Top of the formula: 2π × ${K} × ${L} × ${dt} = ${num(top, 4)}.`, `Bottom: the ratio of the radii is ${num(b)} / ${num(a)} = ${num(b / a, 4)}, and its logarithm is ${num(ln, 4)}.`, `The loss is ${num(top, 4)} / ${num(ln, 4)} = ${num(H)} W.`],
            sense: `It must lie between two flat walls of this thickness. One as large as the skin of the pipe would lose ${num(flat)} W, and one as large as the outside of the insulation ${num((flat * b) / a)} W.`,
            // Ring after ring: each uses up H × dr / (K × 2π r L) degrees. Together they must use up the whole fall.
            proof: () => solve((h) => area((x) => h / (K * 2 * Math.PI * x * L), a / 100, b / 100) - dt, 0, 1e5),
          });
        }
        if (kind === 1) {
          const mid = a + th / 2, share = Math.log(mid / a) / ln, t = T1 - dt * share;
          return orChoose(r, {
            question: `A ${pipe} with a radius of ${num(a)} cm is ${T1} °C hot. Its insulation reaches out to ${num(b)} cm from the middle, where it is ${T2} °C. How warm is it halfway through the insulation, at ${num(mid)} cm?`,
            right: { value: t, why: `The way from ${num(a)} to ${num(mid)} cm is ${num(100 * share)}% of the logarithm, so ${num(100 * share)}% of the ${dt} degrees are used up there.` },
            wrong: [
              slip((T1 + T2) / 2, "You took the middle of the two temperatures. That is right in a flat wall. Around a pipe the inner half does more than half of the work.", "flat-for-round", `(${T1} + ${T2}) / 2 = ${num((T1 + T2) / 2)}`),
              slip(dt * share, "That is how much has been lost on the way. Take it away from the temperature of the pipe.", "stopped-early", `${dt} × ${num(share)} = ${num(dt * share)}`),
              slip(T2 + dt * share, "You counted the fall from the wrong end. The steep part lies at the pipe, so more than half is lost by the middle.", "upside-down", `${T2} + ${num(dt * share)} = ${num(T2 + dt * share)}`),
            ],
            typed: { unit: "°C", hint: `The temperature falls by the same amount whenever the radius grows by the same factor. Compare ln(${num(mid)}/${num(a)}) with ln(${num(b)}/${num(a)}).` },
            solution: [`Going outward the temperature falls as a logarithm of r/a.`, `All the way out it is ln(${num(b)}/${num(a)}) = ${num(ln, 4)}, and that goes with the whole fall of ${T1} − ${T2} = ${dt} degrees.`, `As far as ${num(mid)} cm it is ln(${num(mid)}/${num(a)}) = ${num(ln * share, 4)}, which is ${num(share)} of that.`, `So ${num(share)} × ${dt} = ${num(dt * share)} degrees are used up, and ${T1} − ${num(dt * share)} = ${num(t)} °C are left.`],
            sense: `It is below ${num((T1 + T2) / 2)} °C, the middle of the two temperatures, because the curve falls steeply at first and gently later.`,
            proof: () => T1 - (dt * rings(a, mid)) / rings(a, b),
          });
        }
        const k = r.pick([2, 3, 5, 10]), B = b * k, A = a * k, loss = r.pick([6, 8, 9, 10, 12, 15, 18, 20, 24]);
        if (B > 40) return null;
        return orChoose(r, {
          question: `A ${pipe} with a radius of ${num(a)} cm has insulation out to ${num(b)} cm and loses ${loss} W on each meter. A much thicker pipe with a radius of ${num(A)} cm has the same kind of insulation out to ${num(B)} cm, and the temperatures are the same too. How much does the thick pipe lose on each meter?`,
          right: { value: loss, why: `Only the ratio of the radii counts, and ${num(B)}/${num(A)} is the same as ${num(b)}/${num(a)}. So the loss is the same.` },
          wrong: [
            slip(loss * k, `The thick pipe has ${k} times the surface, that is true. But its insulation is also ${k} times as thick, and the two cancel.`, "part-left-out", `${k} × ${loss} = ${k * loss}`),
            slip(loss / k, `The insulation is ${k} times as thick, that is true. But there is also ${k} times as much area to guard, and the two cancel.`, "part-left-out", `${loss} / ${k} = ${num(loss / k)}`),
            slip(loss * k * k, "You took the area of the cut across the pipe. Heat leaves through the surface around it, and its insulation is thicker as well.", "wrong-power", `${k} × ${k} × ${loss} = ${num(k * k * loss)}`),
          ],
          typed: { unit: "W", hint: "Which numbers of the two pipes go into the formula, and in what combination?" },
          solution: ["In H = 2π K L (T₁ − T₂) / ln(b/a) the radii appear only as the ratio b/a.", `Thin pipe: ${num(b)} / ${num(a)} = ${num(b / a)}. Thick pipe: ${num(B)} / ${num(A)} = ${num(b / a)}.`, `The ratios are equal, and so is everything else in the formula. The thick pipe loses ${loss} W on each meter, too.`],
          sense: `${k} times the area to guard, and ${k} times the thickness to guard it with.`,
          proof: () => (loss * rings(a, b)) / rings(A, B),
        });
      }
      const kind = r.int(0, 3);
      if (kind === 0) {
        const a = r.pick([1, 1.5, 2, 2.5, 3, 4]), q = r.pick([1.5, 2, 2.5, 3]), n = q <= 2 ? r.pick([2, 3]) : 2, b = a * q, B = a * q ** n, half = n === 2 ? "half" : "a third", who = r.pick(PEOPLE);
        if (B > 36) return null;
        return orChoose(r, {
          question: `A pipe with a radius of ${num(a)} cm has insulation out to ${num(b)} cm. ${who} wants to cut the loss to ${half} with more of the same insulation. How far from the middle must it reach then, in centimeters?`,
          right: { value: B, why: `The logarithm of b/a must become ${n} times as large. That happens when the ratio is multiplied by itself: ${num(q)}${n === 2 ? "²" : "³"} = ${num(q ** n, 4)}, and ${num(q ** n, 4)} × ${num(a)} = ${num(B)} cm.` },
          wrong: [
            slip(a + n * (b - a), `You made the insulation ${n} times as thick. That is enough for a flat wall. Around a pipe the outer layers do less.`, "flat-for-round", `${n} × ${num(b - a)} = ${num(n * (b - a))} cm of insulation`, `${num(a)} + ${num(n * (b - a))} = ${num(a + n * (b - a))}`),
            slip(b * n, `You took ${n} times the outer radius. The logarithm of the ratio has to grow, not the radius itself.`, "wrong-power", `${n} × ${num(b)} = ${num(b * n)}`),
            slip(B - a, "That is the thickness of the insulation. The question asks for the distance from the middle.", "stopped-early", `${num(B)} − ${num(a)} = ${num(B - a)}`),
          ],
          typed: { unit: "cm", hint: "The loss goes as 1 / ln(b/a). When you multiply numbers, their logarithms add." },
          solution: [`The loss goes as 1 / ln(b/a). For ${half} of it the logarithm must be ${n} times as large.`, `Now the ratio is ${num(b)} / ${num(a)} = ${num(q)}.`, `Logarithms add when numbers are multiplied. So ${n} times the logarithm belongs to the ratio ${n === 2 ? `${num(q)} × ${num(q)}` : `${num(q)} × ${num(q)} × ${num(q)}`} = ${num(q ** n, 4)}.`, `The insulation must reach out to ${num(q ** n, 4)} × ${num(a)} = ${num(B)} cm.`],
          sense: `The thickness grows from ${num(b - a)} cm to ${num(B - a)} cm, which is ${num((B - a) / (b - a))} times as much for ${half} of the loss.`,
          proof: () => solve((x) => rings(a, x) - n * rings(a, b), a, 100 * a),
        });
      }
      if (kind === 1) {
        const a = r.pick([1, 1.5, 2, 2.5, 3, 4, 5]), q = r.pick([1.5, 2, 2.5, 3, 4]), b = a * q * q, T1 = r.pick([60, 70, 80, 90, 120]), T2 = r.pick([10, 20]);
        if (b > 40) return null;
        return orChoose(r, {
          question: `A pipe with a radius of ${num(a)} cm is ${T1} °C hot. Its insulation reaches out to ${num(b)} cm from the middle, where it is ${T2} °C. At what distance from the middle is it exactly ${num((T1 + T2) / 2)} °C, in centimeters?`,
          right: { value: a * q, why: `${num((T1 + T2) / 2)} °C is half of the fall, so half of the logarithm. Half the logarithm belongs to the root of the ratio: √${num(q * q, 4)} = ${num(q)}, and ${num(q)} × ${num(a)} = ${num(a * q)} cm.` },
          wrong: [
            slip((a + b) / 2, "You took the middle of the insulation. In a flat wall half the temperature is reached there. Around a pipe it happens much closer to the pipe.", "flat-for-round", `(${num(a)} + ${num(b)}) / 2 = ${num((a + b) / 2)}`),
            slip(b / 2, `You took half of the outer radius. Half of the logarithm is asked for, and that begins at ${num(a)} cm.`, "wrong-power", `${num(b)} / 2 = ${num(b / 2)}`),
            slip(a * q - a, "That is the distance from the surface of the pipe. The question counts from the middle.", "stopped-early", `${num(a * q)} − ${num(a)} = ${num(a * q - a)}`),
          ],
          typed: { unit: "cm", hint: "Equal factors in the radius use up equal numbers of degrees. Which factor, taken twice, leads from the pipe to the outside?" },
          solution: [`${num((T1 + T2) / 2)} °C lies halfway between ${T1} and ${T2}. So half of the fall is used up there.`, `The fall goes with ln(r/a), so we need half of ln(${num(b)}/${num(a)}).`, `Equal factors use up equal numbers of degrees. We look for the factor that gives ${num(b / a, 4)} when it is taken twice: ${num(q)} × ${num(q)} = ${num(q * q, 4)}.`, `So the place is at ${num(q)} × ${num(a)} = ${num(a * q)} cm.`],
          sense: `The first ${num(a * q - a)} cm of insulation use up as many degrees as the other ${num(b - a * q)} cm.`,
          proof: () => solve((x) => rings(a, x) - rings(x, b), a, b),
        });
      }
      if (kind === 2) {
        const a = r.pick([1, 1.5, 2, 3]), t = r.pick([1, 2, 3, 4]), [good, kg, bad, kb] = r.pick([["mineral wool", 0.04, "cork granules", 0.08], ["rubber foam", 0.035, "loose straw", 0.07], ["glass wool", 0.04, "wood fiber", 0.06], ["plastic foam", 0.03, "clay with straw", 0.12]] as const);
        const inFirst = rings(a, a + t) / kg + rings(a + t, a + 2 * t) / kb, outFirst = rings(a, a + t) / kb + rings(a + t, a + 2 * t) / kg, best = `The ${good} inside, right on the pipe`;
        return {
          question: `A hot pipe has a radius of ${num(a)} cm. It gets two layers of insulation, each ${num(t)} cm thick: one of ${good} with K = ${kg} and one of ${bad} with K = ${kb}. Which order loses less heat, if the temperatures at the pipe and outside stay the same?`,
          right: { text: best, value: best, why: "The inner layer counts for more, because there the heat is crowded into a small ring. So the better insulator belongs there." },
          wrong: [
            { text: "The order makes no difference", value: "The order makes no difference", why: "In a flat wall that is true. Around a pipe an inner centimeter resists more than an outer one.", mistake: "flat-for-round" },
            { text: `The ${good} outside, where it covers the larger area`, value: "outside", why: "It does cover more there. But where the area is large, the heat is spread thin and there is little fall in temperature to hold on to.", mistake: "part-left-out" },
          ],
          solution: ["The heat must cross both layers in a row, so their resistances add. For a round layer the resistance goes as ln(outer/inner) / K.", `Inner layer: ln(${num(a + t)}/${num(a)}) = ${num(Math.log((a + t) / a))}. Outer layer: ln(${num(a + 2 * t)}/${num(a + t)}) = ${num(Math.log((a + 2 * t) / (a + t)))}. The inner one has the larger logarithm.`, `The larger logarithm should be divided by the smaller K. So ${good} goes inside.`, `The sums are ${num(inFirst)} with it inside and ${num(outFirst)} with it outside. A larger resistance means a smaller loss.`],
          sense: `The better order loses ${num(100 * (1 - outFirst / inFirst), 2)}% less, with the same two materials and thicknesses.`,
          proof: () => (solve((h) => h * inFirst - 60, 0, 1000) < solve((h) => h * outFirst - 60, 0, 1000) ? best : "outside"),
        };
      }
      const a = r.pick([0.4, 0.5, 0.6, 0.8, 1]), q = r.pick([3, 4, 5, 6]), b = a * q, kappa = r.pick([2.1, 2.3, 2.5, 3, 4]), one = 55.6, C = (one * kappa) / Math.log(q);
      return orChoose(r, {
        question: `A pipe of length L loses H = 2π K L (T₁ − T₂) / ln(b/a). The charge on a cable follows the same formula with κ ε₀ in place of K, and 2π ε₀ is ${one} picofarads per meter. A cable has a wire with a radius of ${num(a)} mm, plastic with κ = ${kappa}, and a shield of ${num(b)} mm radius. How many picofarads does each meter have, that is, how much charge for each volt?`,
        right: { value: C, why: `Charge for each volt is 2π ε₀ κ / ln(b/a) = ${one} × ${kappa} / ln ${q} = ${num(C)} pF on each meter.` },
        wrong: [
          slip((one * kappa) / q, `You divided by the ratio ${q}. The rule wants its logarithm.`, "wrong-power", `${one} × ${kappa} / ${q} = ${num((one * kappa) / q)}`),
          slip((one * kappa) / (q - 1), "You treated the plastic as a flat layer on the wire. It is several times as thick as the wire, so that is far off.", "flat-for-round", `${one} × ${kappa} × ${num(a)} / ${num(b - a)} = ${num((one * kappa) / (q - 1))}`),
          slip(one / Math.log(q), "κ is missing. It stands where K stood, so the material counts.", "part-left-out", `${one} / ${num(Math.log(q), 4)} = ${num(one / Math.log(q))}`),
        ],
        typed: { unit: "pF", hint: "Heat for each degree becomes charge for each volt. The radii go in only as a ratio." },
        solution: ["Translate: heat H becomes charge, degrees become volts, and K becomes κ ε₀.", "So the charge on one meter, for one volt, is 2π ε₀ κ / ln(b/a).", `The ratio of the radii is ${num(b)} / ${num(a)} = ${q}, and ln ${q} = ${num(Math.log(q), 4)}.`, `${one} × ${kappa} / ${num(Math.log(q), 4)} = ${num(C)} pF.`],
        sense: "A real antenna cable has between 50 and 100 pF on each meter. Whoever knows the pipe knows the cable.",
        // Volts for a given charge, ring by ring.
        proof: () => 1 / area((x) => 1 / (one * kappa * x), a, b),
      });
    },
  },
  {
    id: "images", name: "A mirror image for a surface",
    spot: "A heater, a charge or a source lies near a flat surface that lets nothing through, or that is held at one value.",
    teach: [
      "Hold a candle in front of a large mirror in a dark room. The wall behind you gets brighter, just as if a second candle stood behind the glass, equally far away. Behind the glass there is nothing. But for everything on your side it is as good as real.",
      "A surface that lets no heat through acts on heat in this way. The heat that would have gone out comes back into the ground, as if from a twin of the heater, equally far on the other side. So put the twin there in thought, forget the surface, and add the warming of the two.",
      "Another surface may be held at a fixed temperature, by melting ice or running water. There the warming has to be zero. What cancels a heater exactly, everywhere on the plane between them, is a twin that swallows as much heat as the heater gives. So this image has the opposite sign, like the image of a charge in metal.",
      "And how much does one heater warm a place? By a fixed number divided by the straight distance r. Three meters away it warms a third as much as one meter away.",
    ],
    see: {
      demo: { plot: "groundheat" },
      guess: "The heater lies 2 m deep under a cover that lets no heat out, and it warms the ground straight above it by 6 °C. Put it twice as deep, at 4 m. What will the warming be there? And how far to the side must you go now until half of it is left?",
      saw: "It is 3 °C, half as much, for both the heater and its image are twice as far away. Half of that is left at 6.9 m to the side, where before it was 3.5 m. Compare the two curves as well: with the cover it is twice as warm everywhere on the ground, not only above the heater.",
    },
    plan: [
      "Ask what the surface does. Nothing may cross: equal image. Held at a fixed value: opposite image.",
      "Draw the image as far behind the surface as the source is in front of it.",
      "Find the straight distance from the source to your place, and from the image to your place.",
      "Work out what each one does there alone, as a number divided by its distance.",
      "Add the two with their signs. If there are two surfaces at a corner, there are more images.",
    ],
    say: {
      ask: "The image isn't really there. How can something that does not exist warm the ground?",
      points: ["The real cause is the heat that the surface sends back", "In the ground the image makes the same temperatures as the surface does", "With it nothing crosses the surface, as it has to be", "Only one answer fits all the edges, so this is the right one"],
      model: "The image warms nothing. The cover does it, because it lets no heat out, and the heat has to turn and stay longer in the ground. But the image gives just the same temperatures in the ground, because with it nothing crosses the surface either. There is only one answer that fits all the edges. So however I found it, it is the true one.",
    },
    step: "A mirror image that heats",
    before: { lesson: "dipoles", what: "the mirror for charges: a charge in front of a metal plate and its image" },
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE);
      if (level === 1) {
        const near = r.pick([1, 1.5, 2, 2.5, 3, 4, 5]), k = r.pick([1, 1, 1.5, 2, 3, 4]), a = near * k, at = r.pick([1, 1.5, 2, 3, 4, 5, 6]) * k, ice = r.chance(0.3), T = at / k;
        const [cover, seal] = ice ? r.pick([["by melting ice, which keeps the whole surface at 0 °C", ""], ["by a pond whose water keeps the surface at one temperature", ""]] as const) : r.pick([["a thick blanket that lets no heat out", "blanket"], ["a thick layer of foam that lets no heat out", "foam"], ["a thick layer of straw that lets practically no heat out", "straw"]] as const);
        if (a > 8) return null;
        const story = `Deep in rock a small heater warms a place ${num(near)} m away by ${num(at)} °C. The same heater now lies ${num(a)} m below flat ground that is covered ${ice ? "" : "with "}${cover}. By how much does it warm the ground straight above it?`;
        const reach = k === 1 ? `At ${num(a)} m the heater alone warms by ${num(at)} °C.` : `The warming goes as 1/r. At ${num(a)} m, ${num(k)} times as far, the heater alone warms by ${num(at)} / ${num(k)} = ${num(T)} °C.`;
        if (ice) return {
          question: story,
          right: { text: "0 °C", value: 0, why: "The surface is held at its temperature. The image swallows heat, and on the surface it takes away just what the heater gives." },
          wrong: [
            { ...slip(2 * T, "That is the answer for a surface that lets nothing through. This one is held at a fixed temperature, so the image is opposite.", "image-sign", `${num(T)} + ${num(T)} = ${num(2 * T)}`), text: `${num(2 * T)} °C` },
            { ...slip(T, "That is what the heater does alone. The surface takes part, and it carries off whatever arrives.", "part-left-out", `The heater alone: ${num(T)} °C`), text: `${num(T)} °C` },
          ],
          solution: ["Ask first what the surface does. Here it stays at one temperature, whatever arrives from below.", "So the warming on it must be zero. An image that swallows as much heat as the heater gives does this, on every spot of the surface.", `${num(T)} − ${num(T)} = 0. Only below the surface does the ground get warmer.`],
          sense: "The heat does come out here, more easily than anywhere else. It melts ice or warms the water, but the surface keeps its temperature.",
          proof: () => { const t = 1 / a - 1 / Math.hypot(0, -a); return t; },
        };
        return orChoose(r, {
          question: story,
          right: { value: 2 * T, why: `${reach} The image is just as far away and adds the same: ${num(T)} + ${num(T)} = ${num(2 * T)} °C.` },
          wrong: [
            slip(T, `That is the heater alone. The heat that may not get out through the ${seal} warms the ground as well.`, "part-left-out", `The heater alone: ${num(T)} °C`),
            slip(0, "That is what a surface held at a fixed temperature does. This one lets nothing through, so its image is an equal heater.", "image-sign", `${num(T)} − ${num(T)} = 0`),
            slip(1.5 * T, `You put the image twice as far away. It is ${num(2 * a)} m from the heater, but only ${num(a)} m from the ground.`, "sideways-for-straight", `${num(T)} + ${num(T)} / 2 = ${num(1.5 * T)}`),
            ...(k === 1 ? [] : [slip((2 * at) / (k * k), "The flow of heat falls as 1/r², but the warming falls only as 1/r.", "wrong-power", `${num(at)} / ${num(k * k)} = ${num(at / k / k)}, and twice that is ${num((2 * at) / k / k)}`), slip(2 * at, `You doubled the ${num(at)} °C, but the ground is ${num(a)} m from the heater, not ${num(near)} m.`, "sideways-for-straight", `2 × ${num(at)} = ${num(2 * at)}`)]),
          ],
          typed: { unit: "°C", hint: "The surface acts like a second, equal heater above it. How far is that one from the spot?" },
          solution: [reach, "Nothing may cross the surface, so its image is an equal heater, as far above the ground as the real one is below.", `The spot is ${num(a)} m from each of them. Together they warm it by ${num(T)} + ${num(T)} = ${num(2 * T)} °C.`],
          sense: "Twice the warming of open rock. The heat has only half of the space to go to.",
          proof: () => 2 * tail((s) => (near * at * s) / (s * s + a * a) ** 1.5, 0),
        });
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const [a, x, d] = r.pick(TRIPLES), c = r.pick([4, 5, 6, 8, 10, 12, 15, 20, 24]), T = (2 * c) / d;
          return orChoose(r, {
            question: `A small heater warms a place 1 m away by ${c} °C, deep in even rock. Now it lies ${num(a)} m below ground that is covered so that no heat gets out. By how much does it warm a spot on the ground that is ${num(x)} m to the side of the point straight above it?`,
            right: { value: T, why: `The straight distance is √(${num(a)}² + ${num(x)}²) = ${num(d)} m, from the heater and from its image. Each warms by ${c} / ${num(d)} = ${num(c / d)} °C, together ${num(T)} °C.` },
            wrong: [
              slip(c / d, "That is the heater alone. Its image warms the spot by the same amount.", "part-left-out", `${c} / ${num(d)} = ${num(c / d)}`),
              slip((2 * c) / x, `You used the way along the ground. The heat goes straight through the rock, and that way is ${num(d)} m.`, "sideways-for-straight", `2 × ${c} / ${num(x)} = ${num((2 * c) / x)}`),
              slip((2 * c) / a, "You used the depth. That is right only straight above the heater.", "sideways-for-straight", `2 × ${c} / ${num(a)} = ${num((2 * c) / a)}`),
              slip((2 * c) / (a + x), "You added the two sides. The slanted way is shorter than that.", "sideways-for-straight", `2 × ${c} / (${num(a)} + ${num(x)}) = ${num((2 * c) / (a + x))}`),
              slip((2 * c) / d / d, "The flow falls as 1/r², but the warming only as 1/r.", "wrong-power", `2 × ${c} / ${num(d)}² = ${num((2 * c) / d / d)}`),
            ],
            typed: { unit: "°C", hint: "Draw the right triangle: down, along the ground, and straight through the rock." },
            solution: [`Down and along are at a right angle. The straight way is √(${num(a * a)} + ${num(x * x)}) = √${num(d * d)} = ${num(d)} m.`, `The warming goes as 1/r, so the heater alone gives ${c} / ${num(d)} = ${num(c / d)} °C there.`, "No heat crosses the surface, so the image is an equal heater above the ground, and it is just as far from the spot.", `Together that is 2 × ${num(c / d)} = ${num(T)} °C.`],
            sense: `Straight above the heater it is ${num((2 * c) / a)} °C. To the side it must be less.`,
            // Walk in along the ground from far away and add up the slopes of both.
            proof: () => 2 * tail((s) => (c * s) / (s * s + a * a) ** 1.5, x),
          });
        }
        const back = r.chance(0.4), n = r.pick([2, 2, 3, 4, 5]), a = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6]), x = a * Math.sqrt(n * n - 1), given = round(x, 3), part = ["", "", "half", "a third", "a quarter", "a fifth"][n], right = back ? given / Math.sqrt(n * n - 1) : x;
        return orChoose(r, {
          question: back ? `${who} walks over ground that lets no heat out and measures how much warmer it is than elsewhere. ${num(given)} m from the warmest spot the warming has dropped to ${part}. How deep does the small heater lie below the warmest spot?` : `A small heater lies ${num(a)} m below ground that lets no heat out. How far from the point straight above it must ${who} walk until the warming of the ground is only ${part} of what it is there?`,
          right: { value: right, why: `${capital(part)} of the warming means ${n} times the straight distance. Then the way along the ground is √(${n * n} − 1) = ${num(Math.sqrt(n * n - 1))} times the depth.` },
          wrong: [
            slip(back ? given / n : a * n, `${capital(part)} of the warming means ${n} times the straight distance, and not ${n} times the depth along the ground.`, "sideways-for-straight", back ? `${num(given)} / ${n} = ${num(given / n)}` : `${n} × ${num(a)} = ${num(n * a)}`),
            slip(back ? given * Math.sqrt(n * n - 1) : a / Math.sqrt(n * n - 1), `The factor ${num(Math.sqrt(n * n - 1))} went to the wrong side. The way along the ground must be longer than the depth.`, "upside-down", back ? `${num(given)} × ${num(Math.sqrt(n * n - 1))} = ${num(given * Math.sqrt(n * n - 1))}` : `${num(a)} / ${num(Math.sqrt(n * n - 1))} = ${num(a / Math.sqrt(n * n - 1))}`),
            slip(back ? given / Math.sqrt(n - 1) : a * Math.sqrt(n - 1), "You took a rule with 1/r², which is right for the flow. The warming falls as 1/r.", "wrong-power", back ? `${num(given)} / √(${n} − 1) = ${num(given / Math.sqrt(n - 1))}` : `√(${n} − 1) × ${num(a)} = ${num(a * Math.sqrt(n - 1))}`),
          ],
          typed: { unit: "m", hint: `The warming goes as 1 over the straight distance. So at the place with ${part} of it, that distance is ${n} times the depth.` },
          solution: ["Heater and image are equally far from every spot of the ground, so the warming goes as 1 over that one straight distance.", `Straight above, the distance is the depth a. For ${part} of the warming it must be ${n} a.`, `Pythagoras: a² + x² = ${n * n} a², so x² = ${n * n - 1} a² and x = ${num(Math.sqrt(n * n - 1))} a.`, back ? `Here x is ${num(given)} m, so a = ${num(given)} / ${num(Math.sqrt(n * n - 1))} = ${num(right)} m.` : `With a = ${num(a)} m that is ${num(right)} m.`],
          sense: back ? "The strength of the heater was not needed. The width of the warm spot alone tells the depth." : "The image doubles the warming everywhere, so it changes nothing about this distance.",
          proof: () => (back ? solve((q) => 1 / Math.hypot(q, given) - 1 / q / n, 0.01 * given, 10 * given) : solve((q) => 1 / a / n - 1 / Math.hypot(a, q), 0, 20 * a)),
        });
      }
      const kind = r.int(0, 2), c = r.pick([6, 8, 9, 10, 12, 15, 18, 20, 24, 30]);
      if (kind === 0) {
        const a = r.pick([2, 3, 4, 5, 6]), z = r.pick([1, 2, 3, 4].filter((q) => q < a)), ice = r.chance(0.5), one = c / (a - z), two = c / (a + z), T = ice ? one - two : one + two;
        return orChoose(r, {
          question: `A small heater warms a place 1 m away by ${c} °C, deep in even rock. It lies ${a} m below flat ground. The ground is ${ice ? "covered with melting ice, which keeps the surface at 0 °C" : "covered with thick insulation that lets no heat out"}. By how much does the heater warm the rock at a depth of ${z} m, straight above it?`,
          right: { value: T, why: `The heater is ${a - z} m away and gives ${num(one, 4)} °C. The image is ${a} + ${z} = ${a + z} m away and ${ice ? "takes" : "gives"} ${num(two, 4)} °C.` },
          wrong: [
            slip(ice ? one + two : one - two, ice ? "The surface is held at a fixed temperature, so the image is a swallower of heat and has to be taken away." : "Nothing crosses the surface, so the image is an equal heater and has to be added.", "image-sign", `${num(one, 4)} ${ice ? "+" : "−"} ${num(two, 4)} = ${num(ice ? one + two : one - two)}`),
            slip(one, "That is the heater alone. The surface changes the temperatures in the rock as well.", "part-left-out", `${c} / ${a - z} = ${num(one, 4)}`),
            slip(ice ? 0 : 2 * one, ice ? "The warming is zero on the surface. Below it the heater is closer than the image, so something is left." : `You doubled it. That is right on the surface. Here the image is ${a + z} m away and does less.`, "sideways-for-straight", ice ? `${num(one, 4)} − ${num(one, 4)} = 0` : `2 × ${num(one, 4)} = ${num(2 * one)}`),
          ].filter((w) => w.value > 0),
          typed: { unit: "°C", hint: `The image lies ${a} m above the ground. How far is it from a place ${z} m below the ground?` },
          solution: [`From the heater to the place it is ${a} − ${z} = ${a - z} m, so the heater alone gives ${c} / ${a - z} = ${num(one, 4)} °C.`, `The image lies ${a} m above the ground, so it is ${a} + ${z} = ${a + z} m from the place. Its part is ${c} / ${a + z} = ${num(two, 4)} °C.`, ice ? "The surface is held at one temperature, so the image swallows heat, and its part is taken away." : "Nothing may cross the surface, so the image is an equal heater, and its part is added.", `${num(one, 4)} ${ice ? "−" : "+"} ${num(two, 4)} = ${num(T)} °C.`],
          sense: ice ? "It is less than in endless rock, for the ice carries heat away." : "It is more than in endless rock, for the cover holds the heat back.",
          proof: () => tail((s) => c * s * (1 / (s * s + (a - z) ** 2) ** 1.5 + (ice ? -1 : 1) / (s * s + (a + z) ** 2) ** 1.5), 0),
        });
      }
      if (kind === 1) {
        const [p, q, d] = r.pick(TRIPLES), T = (4 * c) / d;
        return orChoose(r, {
          question: `A large block of rock has two flat faces that meet at a right angle, and both are covered so that no heat gets out. A small heater inside is ${num(p)} m from one face and ${num(q)} m from the other. In endless rock it would warm a place 1 m away by ${c} °C. By how much does it warm the nearest point of the edge where the faces meet?`,
          right: { value: T, why: `Two faces make three images: one behind each face, and one across the corner. All four are √(${num(p)}² + ${num(q)}²) = ${num(d)} m from the edge, and each gives ${c} / ${num(d)} = ${num(c / d)} °C.` },
          wrong: [
            slip((3 * c) / d, "You counted one image for each face. But each image also has an image in the other face, across the corner.", "part-left-out", `3 × ${c} / ${num(d)} = ${num((3 * c) / d)}`),
            slip((2 * c) / d, "That is right for one covered face. Here there are two.", "part-left-out", `2 × ${c} / ${num(d)} = ${num((2 * c) / d)}`),
            slip(c / d, "That is the heater alone, as in endless rock.", "part-left-out", `${c} / ${num(d)} = ${num(c / d)}`),
            slip((4 * c) / (p + q), "You added the two distances. The straight way to the edge is shorter.", "sideways-for-straight", `4 × ${c} / (${num(p)} + ${num(q)}) = ${num((4 * c) / (p + q))}`),
          ],
          typed: { unit: "°C", hint: "Think of two mirrors that meet at a right angle, with a candle between them. How many candles do you see?" },
          solution: [`The edge is √(${num(p * p)} + ${num(q * q)}) = ${num(d)} m from the heater.`, "Each face needs an equal image behind it. That makes two.", "But the image behind the first face must also be balanced at the second one. So a third image lies across the corner, and with it nothing crosses either face.", `All four are equally far from the edge: 4 × ${c} / ${num(d)} = ${num(T)} °C.`],
          sense: "The heat has only a quarter of the space to go to, so it is four times as warm as in endless rock.",
          proof: () => { let sum = 0; for (const x of [p, -p]) for (const y of [q, -q]) sum += tail((s) => (c * s) / (s * s + x * x + y * y) ** 1.5, 0, 1000); return sum; },
        });
      }
      const [a, x, d] = r.pick(TRIPLES), H = r.pick([200, 300, 400, 500, 600, 800, 1000]), flow = (2 * H * x) / (4 * Math.PI * d ** 3), one = H / (4 * Math.PI * d * d);
      return orChoose(r, {
        question: `A small heater gives ${num(H)} W and lies ${num(a)} m below ground that lets no heat out. At the surface the heat has to stream along the ground. How strong is this flow ${num(x)} m to the side of the point straight above the heater, in watts for each square meter?`,
        right: { value: flow, why: `Heater and image each send H / (4π r²) = ${num(one)} W through a square meter at ${num(d)} m. Of each only the share ${num(x)}/${num(d)} runs along the ground, and these two add.` },
        wrong: [
          slip(2 * one, "You added the two flows like plain numbers. They come in at a slant, one from below and one from above, and only the parts along the ground add.", "sideways-for-straight", `2 × ${num(one)} = ${num(2 * one)}`),
          slip((one * x) / d, "That is the heater alone. The image adds an equal part along the ground.", "part-left-out", `${num(one)} × ${num(x)} / ${num(d)} = ${num((one * x) / d)}`),
          slip((2 * one * a) / d, "You took the share that points up and down. Those two parts cancel at the surface.", "sideways-for-straight", `2 × ${num(one)} × ${num(a)} / ${num(d)} = ${num((2 * one * a) / d)}`),
        ],
        typed: { unit: "W/m²", hint: "A flow is an arrow. Split the arrow of the heater and that of the image into a part along the ground and a part across it." },
        solution: [`The spot is √(${num(a * a)} + ${num(x * x)}) = ${num(d)} m from the heater and from its image.`, `Alone each sends ${num(H)} / (4π × ${num(d * d)}) = ${num(one, 4)} W through a square meter that faces it.`, "The arrow of the heater slants upward and that of the image downward. The parts across the ground cancel, and the parts along it add.", `The share along the ground is ${num(x)}/${num(d)}. So the flow is 2 × ${num(one, 4)} × ${num(x)} / ${num(d)} = ${num(flow)} W for each square meter.`],
        sense: "Straight above the heater this flow is zero, for there the two arrows point exactly against each other.",
        // The slope of the summed temperatures, taken in a tiny step along the ground.
        proof: () => { const t = (s: number) => (2 * H) / (4 * Math.PI * Math.hypot(a, s)), h = 1e-4; return (t(x - h) - t(x + h)) / (2 * h); },
      });
    },
  },
  {
    id: "sheet", name: "No bump without a push",
    spot: "Something without a source inside: a stretched sheet, a block without a heater, empty space. Or two slopes and a tension, and what they leave over.",
    teach: [
      "Hold a scarf by its two ends and pull it tight. It is straight, and no wiggle of your hands can put a hump in the middle that stays. To make one, somebody has to push from below. The more it bends at the hump, the stronger the push must be.",
      "The reason is that a stretched thing pulls each of its pieces both ways. If the piece lies on an even slope, the two pulls cancel, no matter how steep it is. Only when the slope on one side differs from that on the other is something left over.",
      "Said with neighbors: a free point of a sheet lies exactly at the average height of the points around it. An average is never larger than all of them and never smaller than all of them. So a free point is never the top of a hump or the bottom of a dimple.",
      "Read temperature or voltage in place of height, and the same words tell you this: if a point is warmer than the average around it, a heater must sit there. And in empty space the voltage has no pit where a charge could rest.",
    ],
    see: {
      demo: { plot: "relaxing" },
      guess: "Read the volts as heights. A strip of rubber is held at 0 on the left and at 100 on the right, and it begins with a wrong shape. In every round each point goes to the average of its two neighbors. Which shape is left after many rounds, and will a bump or a dip survive? Raise the rounds from 2 to 40.",
      saw: "After 2 rounds the middle has not moved yet. After 10 it is at 21, and after 40 at nearly 49, close to the true 50. Every bend is worn away until the strip is straight. Its highest and lowest points sit at the ends, where it is held.",
    },
    plan: [
      "Ask whether something pushes there: a rod, a weight, a heater, a charge.",
      "If nothing does, the point lies at the average of its surroundings, and cannot be a peak or a pit.",
      "If something does, look at the two edges of a small piece. Upward part = pull × slope, at each edge.",
      "Take the difference of the two, and divide by the area if the push on each square meter is asked for.",
    ],
    say: {
      ask: "Could I shape a room so cleverly that one spot in the air stays warmer than everything around it, without a heater there?",
      points: ["At a warmest spot every neighbor is cooler", "So heat would flow out on every side", "Without a source nothing replaces it", "It works the same for sheets and voltages, with any shape of the edges"],
      model: "No. If one spot were the warmest, all its neighbors would be cooler, and heat would run out of it on every side. Nothing there makes new heat, so it would cool until it was no longer the warmest. The shape of the walls does not matter, because this looks only at the spot and its neighbors. The warmest place is always at an edge or at a heater.",
    },
    step: "What a bend leaves over",
    before: { lesson: "finding-fields", what: "why each point of empty space has the average voltage of its neighbors" },
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE);
      if (level === 1) {
        if (r.chance(0.5)) {
          const [story, unit, what, base] = r.pick([["A thin metal plate has settled, and no heat is made in it", "°C", "temperature", 30], ["In empty space the voltage was measured", "V", "voltage", 50], ["A rubber sheet hangs free inside its frame, and its weight does not matter", "mm", "height", 40], ["Water creeps steadily through wet sand, and nobody pumps there", "kPa", "pressure", 60]] as const);
          const vals = Array.from({ length: 4 }, () => base + r.int(-18, 18)), sum = vals.reduce((p, q) => p + q), mean = sum / 4, high = Math.max(...vals), low = Math.min(...vals);
          if (sum % 2 || high - low < 12) return null;
          return orChoose(r, {
            question: `${story}. Four places lie close around a point, equally far to the left, the right, the front and the back. The ${what} there is ${vals.slice(0, 3).join(", ")} and ${vals[3]} ${unit}. What is it at the point in the middle?`,
            right: { value: mean, why: `There is no source there, so the middle has the average: ${sum} / 4 = ${num(mean)} ${unit}.` },
            wrong: [
              slip((high + low) / 2, "You took the middle between the highest and the lowest. The other two neighbors count just as much.", "part-left-out", `(${high} + ${low}) / 2 = ${num((high + low) / 2)}`),
              slip(high, "Then it would be as high as its highest neighbor and pulled down by the other three. It could not stay there.", "bump-by-itself", `The highest of them is ${high}`),
              slip(sum, "That is the sum of the four. Share it among them.", "stopped-early", `${vals.join(" + ")} = ${sum}`),
              slip(low, "Then it would lie as low as its lowest neighbor, with nothing to hold it down.", "bump-by-itself", `The lowest of them is ${low}`),
            ],
            typed: { unit, hint: "Without a source, how does a point compare with its neighbors?" },
            solution: ["There is no source at this point. So what comes in from the higher neighbors goes out to the lower ones.", "That balance holds only when the middle has the average of the four.", `(${vals.join(" + ")}) / 4 = ${sum} / 4 = ${num(mean)} ${unit}.`],
            sense: `It lies between ${low} and ${high}, as every average does.`,
            // The flows to the four neighbors must add up to nothing.
            proof: () => solve((m) => vals.reduce((s, v) => s + (m - v), 0), low - 1, high + 1),
          });
        }
        const [story, spot, right, tricky, small] = r.pick([
          ["A thin soap film sits in a bent loop of wire. Its weight does not matter", "Can a bump rise in the middle of it, higher than everything around it", "bump", "the wire is bent wildly enough", "bump"],
          ["In a thick block of stone nothing makes heat, and its faces are held at different temperatures", "Can a spot deep inside be hotter than everything around it", "hot spot", "the faces are heated in the right pattern", "hot spot"],
          ["A box has walls at many different voltages, and no charge inside", "Can the voltage have a pit in the middle, a place lower than everything around it", "pit", "the walls are shaped cleverly", "pit"],
          ["A block of graphite lies between several neutron sources, and none is inside it", "Can the neutrons be more crowded at one spot inside than everywhere around that spot", "crowded spot", "the sources outside are placed well", "crowded spot"],
          ["Water stands in wet sand between several wells and ponds, and nothing is pumped in or out in between", "Can its pressure be highest at one spot in the middle of the sand", "peak", "the ponds lie in the right places", "peak"],
        ] as const);
        const ok = `No, not without a source at that spot`;
        return {
          question: `${story}. ${spot}? ${who} has all the time in the world, and everything has settled.`,
          right: { text: ok, value: ok, why: "Around such a spot everything slopes the same way on every side, so the pulls or flows cannot balance." },
          wrong: [
            { text: `Yes, if ${tricky}`, value: "edges", why: `The edges decide the whole shape, but not this. At a ${right} all neighbors lie on the same side, and that can never balance.`, mistake: "bump-by-itself" },
            { text: `Yes, but only a very small ${small}`, value: "small", why: "The size does not matter. A tiny one is flattened in the same way.", mistake: "bump-by-itself" },
          ],
          solution: ["Look at the spot and its neighbors only. Without a source it has the average value of what lies around it.", "An average lies between the largest and the smallest of its numbers. It cannot be above all of them or below all of them.", `So a ${right} needs a source right there. The extremes sit at the edges.`],
          sense: "This holds for every shape of the edges, because the edges were never used.",
          // Hold the rim of a small net at wild heights, let every knot go to the average of its neighbors, and look for a peak or a pit.
          proof: () => {
            const n = 9, u = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_x, j) => 50 + 50 * Math.sin(7 * i + 3 * j + who.length)));
            for (let k = 0; k < 120; k++) for (let i = 1; i < n - 1; i++) for (let j = 1; j < n - 1; j++) u[i][j] = (u[i - 1][j] + u[i + 1][j] + u[i][j - 1] + u[i][j + 1]) / 4;
            for (let i = 1; i < n - 1; i++) for (let j = 1; j < n - 1; j++) { const around = [u[i - 1][j], u[i + 1][j], u[i][j - 1], u[i][j + 1]]; if (u[i][j] > Math.max(...around) + 1e-6 || u[i][j] < Math.min(...around) - 1e-6) return "found one"; }
            return ok;
          },
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const tau = r.pick([20, 30, 40, 50, 60, 80]), s = r.pick([0.05, 0.1, 0.2]), left = r.int(2, 20) / 100, change = r.pick([0.01, 0.02, 0.03, 0.04, 0.05]), up = r.chance(0.5), right = up ? left + change : left - change, F = tau * s, net = F * change, f = (tau * change) / s;
          if (right < 0.01) return null;
          return orChoose(r, {
            question: `A square piece of a rubber sheet has edges of ${s} m. The tension pulls with ${tau} N on each meter of edge. Going to the right the sheet rises, with a slope of ${num(left)} at the left edge and ${num(right)} at the right edge. From front to back it is level. How large is the push that has to hold this piece at rest, ${up ? "downward" : "upward"}, on each square meter?`,
            right: { value: f, why: `The slope changes by ${num(change)} on ${s} m, which is ${num(change / s)} for each meter. Times the tension: ${tau} × ${num(change / s)} = ${num(f)} N on each square meter.` },
            wrong: [
              slip((tau * right) / s, "You used the slope at one edge. The other edge pulls the opposite way and takes most of it back.", "slope-for-bend", `${tau} × ${num(right)} / ${s} = ${num((tau * right) / s)}`),
              slip((tau * (left + right)) / s, "You added the two edges. On a sheet that rises to the right, the right edge pulls up and the left edge pulls down.", "slope-for-bend", `${tau} × (${num(left)} + ${num(right)}) / ${s} = ${num((tau * (left + right)) / s)}`),
              slip(net, `That is what is left over on the whole little piece. The question asks for each square meter, and the piece has only ${num(s * s)} of them.`, "stopped-early", `${num(F)} × ${num(change)} = ${num(net)} N`),
              slip(tau * change, `The change of slope was not divided by the ${s} m on which it happens. A bend is a change of slope for each meter.`, "stopped-early", `${tau} × ${num(change)} = ${num(tau * change)}`),
            ],
            typed: { unit: "N/m²", hint: "Upward part of a pull = pull × slope. The two edges pull opposite ways, so take the difference." },
            solution: [`Each edge is pulled with ${tau} × ${s} = ${num(F)} N, along the sheet.`, `Right edge: ${num(F)} × ${num(right)} = ${num(F * right)} N up. Left edge: ${num(F)} × ${num(left)} = ${num(F * left)} N down.`, `Left over: ${num(net)} N ${up ? "up" : "down"}, on ${s} × ${s} = ${num(s * s)} square meters.`, `That is ${num(net)} / ${num(s * s)} = ${num(f)} N for each square meter. Something has to push just as hard ${up ? "down" : "up"}.`],
            sense: `If both slopes were ${num(left)}, nothing would be left over, however steep the sheet is. ${up ? "This piece curves upward like a bowl, so it needs a weight on it." : "This piece curves downward like a hill, so it needs a push from below."}`,
            // Walk across in 100 small steps, bending under a push all the way, and arrive with the right slope.
            proof: () => solve((q) => { let m = 0; for (let i = 0; i < 100; i++) m += (q / tau) * (s / 100); return m - change; }, 0, 1000),
          });
        }
        const names = ["A", "B", "C"], hot = r.int(60, 90), low = r.int(20, 40), extra = r.pick([4, 6, 8, 10]);
        const around = (m: number) => { const p = r.int(3, 15), q = r.int(3, 15); return [m + p, m - q, m - p, m + q]; };
        const plain = [hot, around(hot)] as const, plain2 = [low, around(low)] as const, m = r.int(42, 56), source = [m, around(m - extra)] as const;
        const placed = r.shuffle([[plain, "hot"], [plain2, "low"], [source, "yes"]] as const), text = (w: string) => `At point ${names[placed.findIndex((p) => p[1] === w)]}`;
        const [thing, maker, unit] = r.pick([["A plate of metal has settled at steady temperatures", "a small heater", "°C"], ["The voltage was measured in a space where charges may sit", "a plus charge", "V"], ["The heights of a stretched sheet were measured", "a rod that pushes up", "mm"]] as const);
        return {
          question: `${thing}. Three points were measured, each with its four neighbors to the left, right, front and back. ${placed.map(([[v, n]], i) => `Point ${names[i]} has ${v} ${unit}, and its neighbors ${n.join(", ")}.`).join(" ")} At which of them is there ${maker}?`,
          right: { text: text("yes"), value: "yes", why: `Its neighbors have ${num(m - extra)} on average, and the point itself has ${m}. It stands ${extra} above its surroundings, so something holds it up there.` },
          wrong: [
            { text: text("hot"), value: "hot", why: `It has the largest value, ${hot}. But its neighbors have ${hot} on average, so as much comes in as goes out.`, mistake: "roles-mixed", work: [`(${plain[1].join(" + ")}) / 4 = ${hot}`] },
            { text: text("low"), value: "low", why: `It has the smallest value, ${low}, and that is just the average of its neighbors. So there is no source and no drain either.`, mistake: "roles-mixed", work: [`(${plain2[1].join(" + ")}) / 4 = ${low}`] },
          ],
          solution: ["A source shows itself by how far a point stands above the average of its neighbors, and not by how high it is.", `The point with ${hot} has neighbors with ${hot} on average, and the one with ${low} has ${low}. Both are in balance.`, `The point with ${m} has neighbors with (${source[1].join(" + ")}) / 4 = ${num(m - extra)} on average. It stands ${extra} higher.`, `So more flows out of it than in, and ${maker} must be there.`],
          sense: "A high place is not a source. A place that is higher than its surroundings allow is one.",
          proof: () => placed.map(([[v, n], w]) => [n.reduce((s, x) => s + (v - x), 0), w] as const).toSorted((p, q) => q[0] - p[0])[0][1],
        };
      }
      if (r.chance(0.5)) {
        const a = r.pick([1, 1.5, 2, 2.5, 3]), q = r.pick([4, 5, 6, 8, 10, 12, 15]), b = a * q, tau = r.pick([40, 50, 60, 80, 100, 120]), F = r.pick([1, 1.5, 2, 2.5, 3, 4, 5, 6]), u = (100 * F * Math.log(q)) / (2 * Math.PI * tau);
        if (F / (2 * Math.PI * tau * a * 0.01) > 0.35) return null;
        return orChoose(r, {
          question: `A round rubber sheet with a radius of ${num(b)} cm is fixed at its rim under a tension of ${tau} N for each meter. A round post with a radius of ${num(a)} cm pushes up in the middle with ${num(F)} N. By how many centimeters does it raise the sheet there? Use the likeness with the hot pipe.`,
          right: { value: u, why: `Each ring passes on the whole ${num(F)} N, so the slope is F / (2π r τ), a fixed number times 1/r. That adds up to F ln(b/a) / (2π τ) = ${num(F)} × ${num(Math.log(q), 4)} / (2π × ${tau}) = ${num(u / 100)} m.` },
          wrong: [
            slip((100 * F * (q - 1)) / (2 * Math.PI * tau), "You let the slope at the post go on all the way to the rim. The rings get longer, so the sheet gets flatter on the way out.", "flat-for-round", `${num(F)} / (2π × ${num(a / 100)} × ${tau}) = ${num((100 * F) / (2 * Math.PI * tau * a))}`, `Times ${num(b - a)} cm that is ${num((100 * F * (q - 1)) / (2 * Math.PI * tau))}`),
            slip((100 * F) / tau, "Force over tension has the right unit, but it knows nothing about the size of the post and of the sheet.", "part-left-out", `${num(F)} / ${tau} = ${num(F / tau)} m`),
            slip((100 * F * q) / (2 * Math.PI * tau), "You used the ratio of the radii. The slope 1/r adds up to its logarithm.", "wrong-power", `${num(F)} × ${q} / (2π × ${tau}) = ${num((F * q) / (2 * Math.PI * tau))} m`),
          ],
          typed: { unit: "cm", hint: "Height plays the part of temperature, the push that of the heat, and the tension that of K. Every ring has to pass on the whole push." },
          solution: [`Between post and rim nothing touches the sheet. So every ring around the post passes on the whole push of ${num(F)} N.`, `A ring of radius r has 2π r meters of edge. Its upward pull is 2π r × τ × slope, and that must be ${num(F)} N.`, "So the slope goes as 1/r, as the temperature does around a pipe, and it adds up to a logarithm: height = F ln(b/a) / (2π τ).", `ln(${num(b)}/${num(a)}) = ${num(Math.log(q), 4)}. The height is ${num(F)} × ${num(Math.log(q), 4)} / (2π × ${tau}) = ${num(u / 100)} m, or ${num(u)} cm.`],
          sense: `At the post the slope is ${num(F / (2 * Math.PI * tau * a * 0.01), 2)}, which is still gentle, as the rule needs it.`,
          proof: () => 100 * area((x) => F / (2 * Math.PI * x * tau), a, b),
        });
      }
      const film = r.chance(0.35), sheet = !film && r.chance(0.5), P = r.pick(film ? [0.5, 1, 1.5, 2] : sheet ? [5, 8, 10, 15] : [20, 30, 50, 80, 100]), A = r.pick(film ? [2, 3, 4] : sheet ? [20, 30, 40] : [100, 150, 200]), T = film ? 0.05 : r.pick(sheet ? [40, 50, 60, 80] : [800, 1000, 1500]);
      const [unit, k] = film || sheet ? ["mm", 1000] : ["cm", 100], a = A / 100, u = (k * P * a * a) / (4 * T), edge = (P * a) / (2 * T), press = `${num(P)} N on each square meter`;
      if (edge > 0.35) return null;
      return orChoose(r, {
        question: `${film ? `A round soap film with a radius of ${A} cm is pulled with ${T} N on each meter of its rim. ${who} blows on it gently and evenly, with ${press}` : sheet ? `A round rubber sheet with a radius of ${A} cm is stretched with ${T} N on each meter of its rim. Its own weight presses with ${press}` : `A round tarpaulin with a radius of ${num(a)} m is stretched with ${num(T)} N on each meter of its rim. Rainwater lies on it evenly and presses with ${press}`}. How far does its middle move out of the flat position, in ${unit === "mm" ? "millimeters" : "centimeters"}?`,
        right: { value: u, why: `The slope grows evenly from zero in the middle to p a / (2 τ) = ${num(edge)} at the rim. On average it is half of that, so the middle moves by p a² / (4 τ) = ${num(u / k)} m.` },
        wrong: [
          slip(2 * u, "You used the slope at the rim for the whole way. In the middle the slope is zero, so on average it is only half as large.", "flat-for-round", `${num(edge)} × ${num(a)} = ${num((2 * u) / k)} m`),
          slip(4 * u, "The letters are right, but a number from the shape is missing. The disk has the area π a², its rim the length 2π a, and the slope is on average half of that at the rim.", "part-left-out", `${num(P)} × ${num(a)}² / ${num(T)} = ${num((4 * u) / k)} m`),
          slip(u / k, `That is right in meters. Now turn it into ${unit === "mm" ? "millimeters" : "centimeters"}.`, "stopped-early", `${num(u / k)} m`),
        ],
        typed: { unit, hint: "Take a circle of radius r in the sheet. The push on its area must be held by the pull around its edge. How does the slope grow with r?" },
        solution: ["Take a circle of radius r around the middle. The push on it is p π r².", "Only the pull along its edge can hold it: 2π r × τ × slope. So the slope is p r / (2 τ). It grows evenly from zero in the middle.", `At the rim it is ${num(P)} × ${num(a)} / (2 × ${num(T)}) = ${num(edge)}. On the way in from the rim it is half of that on average.`, `So the middle moves by ½ × ${num(edge)} × ${num(a)} = ${num(u / k)} m, or ${num(u)} ${unit}.`],
        sense: "It is the ball full of neutrons once more: a source spread evenly gives a slope that grows evenly, and a hill in the shape of a parabola.",
        // Ring after ring, each with its own slope, from the push on what lies inside it.
        proof: () => { let [h, load] = [0, 0]; const n = 2000, w = a / n; for (let i = 0; i < n; i++) { const x = (i + 0.5) * w; load += P * 2 * Math.PI * x * w; h += (load / (2 * Math.PI * (x + w / 2) * T)) * w; } return h * k; },
      });
    },
  },
  {
    id: "source-ball", name: "A ball full of sources",
    spot: "Heat, neutrons or charge come evenly out of a whole ball, and the center, the edge or a place farther out is asked about.",
    teach: [
      "Think of a round town where every house sends one car out into the country each minute. Drive outward from the middle. The farther you get, the more houses lie behind you, so the traffic grows. At the last house it is strongest. Out in the country no new cars join, and they spread over more and more roads, so it gets thinner again.",
      "Inside the ball, then, the flow through each square meter grows evenly with r, from zero in the center to its largest value at the edge. Outside it falls as 1/r². And outside you cannot tell whether it comes from a large ball or from one point.",
      "The number of neutrons, or the temperature, is the height of a hill whose slope goes with this flow. In the center the hill is flat on top, for no side is different there. Toward the edge it gets steeper, and outside it runs out as 1/r.",
      "One number to keep: the center stands one and a half times as high as the edge, counted from far away. The way out from the edge costs one part, and the way from the center to the edge half a part.",
    ],
    see: {
      demo: { plot: "neutronball" },
      guess: "The ball has a radius of 1.5 m, and its center stands at 1.00. Now pack the same sources into a ball of half that radius, 0.75 m. What happens to the center? And what happens 4 m away? Guess, then move the slider.",
      saw: "The center goes up to 2.00, twice as high, and the edge from 0.67 to 1.33. At 4 m nothing changes at all: outside, the curve is always 1/r. And for every size the center stands one and a half times as high as the edge.",
    },
    plan: [
      "Mark the place: is it inside or outside the ball?",
      "For the flow, count the sources that lie closer to the center, and share them out over the sphere through your place.",
      "Inside, the flow goes as r. Outside, it goes as 1/r².",
      "For the height (temperature, number, voltage): outside it goes as 1/r, and the center stands 1.5 times as high as the edge.",
      "That needs the same material inside and outside. If not, work out the two climbs one by one.",
    ],
    say: {
      ask: "In the center of the ball the neutrons are most crowded. Why does no stream of them flow there?",
      points: ["A flow needs a slope, not a height", "In the center every direction looks the same", "The hill is flat at its top", "The flow grows outward, because more sources lie behind you"],
      model: "A flow runs from more to less, so what matters is how quickly the number changes, and not how large it is. In the very center the hill has its flat top. No direction is different from any other, so there is no way to flow. Farther out more and more sources lie behind me, and all that they send out has to come past. So the flow is strongest at the edge.",
    },
    step: "The center and the edge",
    before: { lesson: "gauss-law", what: "the field inside and outside a ball that is filled evenly with charge" },
    make: (r, level): Made | null => {
      const [ball, above, unit, vals] = r.pick([
        ["A ball of rock deep inside cool rock makes a little heat, evenly all through. It conducts just as well as the rock around it", "warmer than the rock far away", "°C", [6, 9, 12, 15, 18, 21, 24, 27, 30, 36, 45]],
        ["Neutron sources are mixed evenly into a ball in the middle of a very large block of graphite. Far away there are practically no neutrons", "neutrons in each cubic centimeter", "", [60, 90, 120, 150, 180, 240, 300, 600, 900]],
        ["A round cloud of charged dust has the shape of a ball, and its charge is spread evenly. Far away the voltage is zero", "volts", "V", [30, 60, 90, 120, 150, 240, 300, 600, 900]],
        ["Deep in wet sand lies a loose tangle of thin leaking hoses in the shape of a ball. Water seeps out of it evenly all through, and far away nothing is noticed of it", "kPa of extra pressure", "kPa", [3, 6, 9, 12, 15, 18]],
      ] as const), C = r.pick(vals), e = (2 * C) / 3, show = (v: number) => (unit === "°C" ? `${num(v)} °C ${above}` : `at ${num(v)} ${above}`);
      if (level === 1) {
        if (r.chance(0.55)) {
          const out = r.chance(0.5), right = out ? e : C, given = out ? C : e;
          return orChoose(r, {
            question: `${ball}. ${out ? "The center" : "The edge"} of the ball is ${show(given)}. What about ${out ? "its edge" : "its center"}, counted in the same way?`,
            right: { value: right, why: `The center stands one and a half times as high as the edge: ${num(given)} ${out ? "/" : "×"} 1.5 = ${num(right)}.` },
            wrong: [
              slip(out ? C * 1.5 : e / 1.5, "You went the wrong way. The center lies highest, since everything flows away from it.", "upside-down", `${num(given)} ${out ? "×" : "/"} 1.5 = ${num(out ? C * 1.5 : e / 1.5)}`),
              slip(out ? C / 2 : e * 2, "You took a factor of two. The center is higher by half of the edge, and not by all of it.", "wrong-power", `${num(given)} ${out ? "/" : "×"} 2 = ${num(out ? C / 2 : e * 2)}`),
              slip(given, "It is not even all through the ball. Everything flows outward, and a flow needs a slope.", "roles-mixed", `Still ${num(given)}`),
              slip(out ? C / 3 : e / 2, "That is only the climb from the edge to the center.", "stopped-early", out ? `${num(C)} / 3 = ${num(C / 3)}` : `${num(e)} / 2 = ${num(e / 2)}`),
            ],
            typed: { unit, hint: "Going in from the edge, the slope shrinks evenly to zero. How much more does the hill climb there?" },
            solution: ["Outside the height goes as 1/r. So at the edge it is the slope there times the radius.", "On the way in the slope shrinks evenly to zero, so on average it is half as steep. The climb inside is half of the height at the edge.", `Center = 1.5 × edge. ${out ? `So the edge has ${num(C)} / 1.5 = ${num(e)}.` : `So the center has 1.5 × ${num(e)} = ${num(C)}.`}`],
            sense: "The size of the ball was not needed. It is one and a half for a pea and for a planet.",
            proof: () => { const flow = (s: number) => (s < 1 ? s : 1 / s ** 2), rest = tail(flow, 1), inner = area(flow, 0, 1); return (given * (out ? rest : rest + inner)) / (out ? rest + inner : rest); },
          });
        }
        const [thing, says, u] = r.pick([["Neutron sources are spread evenly through a ball in a large block of graphite", (n: string) => `${n} neutrons cross each square centimeter in a second`, ""], ["A round ball of compost makes heat evenly all through", (n: string) => `${n} watts cross each square meter`, "W"], ["A round cloud of dust in the shape of a ball is charged evenly all through", (n: string) => `the field has ${n} volts for each meter`, "V/m"]] as const);
        const f = r.pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5]] as const), a = f[1] * r.pick([5, 10, 15, 20]), x = (a * f[0]) / f[1], j = f[1] * r.pick(u === "W" ? [2, 3, 4, 5] : [20, 30, 40, 60, 100]), right = (j * f[0]) / f[1];
        return orChoose(r, {
          question: `${thing}. It has a radius of ${a} cm. At its edge ${says(String(j))}. What is this number inside the ball, ${x} cm from the center?`,
          right: { value: right, why: `Inside the flow grows evenly with the distance from the center. ${x} of ${a} cm is ${f[0]}/${f[1]} of the way, and ${f[0]}/${f[1]} of ${j} is ${num(right)}.` },
          wrong: [
            slip((j * f[1] ** 2) / f[0] ** 2, "You used 1/r², the rule for outside. In here a part of the sources lies farther out than the place, and does not count.", "outside-rule-inside", `${j} × (${a}/${x})² = ${num((j * f[1] ** 2) / f[0] ** 2)}`),
            slip((j * f[0] ** 3) / f[1] ** 3, "You took the share of the sources that lie closer in. But what they send out crosses a smaller sphere, too.", "stopped-early", `(${f[0]}/${f[1]})³ × ${j} = ${num((j * f[0] ** 3) / f[1] ** 3)}`),
            slip(j, "Fewer sources lie behind you here than at the edge, so the flow is weaker.", "part-left-out", `Still ${j}`),
          ],
          typed: { unit: u, hint: "The sources inside go with r³, and the sphere that they cross with r²." },
          solution: [`Only the sources within ${x} cm count, and their number goes with r³.`, "They all cross the sphere of that radius, and its area goes with r².", `r³ over r² is r. So the flow at ${x} cm is ${f[0]}/${f[1]} of that at the edge: ${num(right)}${u ? ` ${u}` : ""}.`],
          sense: "In the very center it is zero, and it is strongest at the edge.",
          proof: () => { const inside = (q: number) => area((s) => 4 * Math.PI * s * s, 0, q, 400) / (4 * Math.PI * q * q); return (j * inside(x)) / inside(a); },
        });
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const outside = r.chance(0.5), k = r.pick([2, 3, 4, 5]), f = r.pick([0.2, 0.4, 0.5, 0.6, 0.8]), right = outside ? e / k : (e * (3 - f * f)) / 2, places = ["", "", "two", "three", "four", "five"];
          return orChoose(r, {
            question: outside ? `${ball}. The center of the ball is ${show(C)}. What about a place ${places[k]} radii away from the center?` : `${ball}. The edge of the ball is ${show(e)}. What about a place inside, ${num(100 * f)}% of the way from the center to the edge?`,
            right: { value: right, why: outside ? `The edge has ${num(C)} / 1.5 = ${num(e)}. Outside it falls as 1/r, so at ${places[k]} radii it is ${num(e)} / ${k} = ${num(right)}.` : `Inside the hill is a parabola, (3 − (r/a)²) / 2 times the edge. With r/a = ${f} that is ${num((3 - f * f) / 2, 4)} × ${num(e)} = ${num(right)}.` },
            wrong: outside ? [
              slip(C / k, "You used 1/r from the center on. That curve holds only outside the ball. Begin at the edge.", "outside-rule-inside", `${num(C)} / ${k} = ${num(C / k)}`),
              slip(e / k / k, "The flow falls as 1/r². The height falls only as 1/r.", "wrong-power", `${num(e)} / ${k * k} = ${num(e / k / k)}`),
              slip(e, "That is the edge of the ball. From there it goes on falling.", "stopped-early", `${num(C)} / 1.5 = ${num(e)}`),
            ] : [
              slip(e / f, "You used 1/r, the rule for outside. In the center it would give an endless value.", "outside-rule-inside", `${num(e)} / ${f} = ${num(e / f)}`),
              slip(e * (1.5 - f / 2), "You let it fall evenly from the center to the edge. But the slope begins at zero, so at first it hardly falls.", "wrong-power", `${num(e)} × (1.5 − ${num(f / 2)}) = ${num(e * (1.5 - f / 2))}`),
              slip(1.5 * e, "That is the center.", "stopped-early", `1.5 × ${num(e)} = ${num(1.5 * e)}`),
              slip(e * f, "It is highest in the center, not at the edge. The flow grows on the way out, and the height falls.", "roles-mixed", `${f} × ${num(e)} = ${num(e * f)}`),
            ],
            typed: { unit, hint: outside ? "First go from the center to the edge. Then use the rule for outside." : "The slope grows evenly from the center, so the hill is a parabola. The center stands at 1.5 times the edge." },
            solution: outside ? ["Two rules meet at the edge, so go there first.", `The center stands 1.5 times as high as the edge: ${num(C)} / 1.5 = ${num(e)} at the edge.`, `Outside, the ball acts like a point, and the height goes as 1/r. At ${places[k]} times the radius it is ${num(e)} / ${k} = ${num(right)}.`] : [`The center has 1.5 × ${num(e)} = ${num(1.5 * e)}, and from there it falls by ${num(e / 2)} to the edge.`, "The slope grows evenly from zero, so the fall goes with the square of the distance.", `At ${num(100 * f)}% of the way, ${f}² = ${num(f * f)} of the fall is used up: ${num(f * f)} × ${num(e / 2)} = ${num((f * f * e) / 2)}.`, `So there it is ${num(1.5 * e)} − ${num((f * f * e) / 2)} = ${num(right)}.`],
            sense: outside ? `A single point with all the sources in it would give the same ${num(right)} there.` : `It lies between the edge, ${num(e)}, and the center, ${num(1.5 * e)}.`,
            proof: () => { const flow = (s: number) => (s < 1 ? s : 1 / s ** 2), rest = tail(flow, 1), inner = area(flow, 0, 1); return outside ? (C * tail(flow, k)) / (rest + inner) : (e * (rest + area(flow, f, 1))) / rest; },
          });
        }
        const heat = r.chance(0.5), S = r.pick(heat ? [6, 9, 12, 15, 18, 24, 30] : [600, 900, 1200, 1500, 3000]), a = r.pick(heat ? [0.6, 0.8, 1, 1.2] : [0.2, 0.3, 0.4, 0.5]), out = r.chance(0.5), x = round(a * r.pick(out ? [1.5, 2, 2.5, 3] : [0.25, 0.5, 0.75]), 3), J = out ? (S * a ** 3) / (3 * x * x) : (S * x) / 3, u = heat ? "W" : "neutrons";
        const other = out ? (S * x) / 3 : (S * a ** 3) / (3 * x * x);
        return orChoose(r, {
          question: heat ? `A round heap of compost, a ball with a radius of ${num(a)} m, is buried in earth and makes ${S} W of heat in each cubic meter, evenly all through. How many watts cross each square meter ${num(x)} m from its center, once things are steady?` : `In a ball with a radius of ${num(a)} m inside a large block of graphite, sources send out ${num(S)} neutrons a second in each cubic meter. How many neutrons cross each square meter in a second, ${num(x)} m from the center?`,
          right: { value: J, why: out ? `This place is outside, so all the sources count: S × 4π a³/3, spread over 4π r². That is ${num(S)} × ${num(a)}³ / (3 × ${num(x)}²) = ${num(J)}.` : `This place is inside, so only the sources within ${num(x)} m count. That gives S r / 3 = ${num(S)} × ${num(x)} / 3 = ${num(J)}.` },
          wrong: [
            slip(other, out ? "You used S r / 3, the rule for inside. But beyond the edge there are no more sources to add." : "You counted all the sources of the ball. Those farther out than this place do not count.", "outside-rule-inside", out ? `${num(S)} × ${num(x)} / 3 = ${num(other)}` : `${num(S)} × ${num(a)}³ / (3 × ${num(x)}²) = ${num(other)}`),
            slip((S * 4 * Math.PI * Math.min(a, x) ** 3) / 3, "That is all that comes out each second. It still has to be shared among the square meters of the sphere.", "stopped-early", `${num(S)} × 4π × ${num(Math.min(a, x))}³ / 3 = ${num((S * 4 * Math.PI * Math.min(a, x) ** 3) / 3)}`),
            slip((S * a) / 3, "That is the flow at the edge of the ball.", "sideways-for-straight", `${num(S)} × ${num(a)} / 3 = ${num((S * a) / 3)}`),
          ],
          typed: { unit: u, hint: "Which sources lie closer to the center than this place? Share what they make over the sphere through it." },
          solution: [`The place is ${out ? "outside" : "inside"} the ball, so ${out ? "all the sources count" : `only the sources within ${num(x)} m count`}: ${num(S)} × 4π × ${num(Math.min(a, x))}³ / 3 = ${num((S * 4 * Math.PI * Math.min(a, x) ** 3) / 3)} each second.`, `They cross the sphere through this place, which has 4π × ${num(x)}² = ${num(4 * Math.PI * x * x)} square meters.`, `Divide: ${num(J)} ${u} through each square meter.`],
          sense: `At the edge it is ${num((S * a) / 3)}. ${out ? "Farther out it is spread thinner." : "Closer in there is less behind it."}`,
          proof: () => area((s) => (s < a ? S * 4 * Math.PI * s * s : 0), 0, x, 6000) / (4 * Math.PI * x * x),
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const S = r.pick([4, 5, 6, 8, 10, 12, 15]), a = r.pick([0.5, 0.6, 0.8, 1, 1.2]), K = r.pick([0.2, 0.25, 0.3, 0.4, 0.5]), T = r.pick([15, 18, 20, 25, 30]), climb = (S * a * a) / (6 * K), t = T + climb, [what, where] = r.pick([["heap of compost", "in the garden"], ["ball of damp hay", "in a barn"], ["ball of silage", "on a farm"]] as const);
        if (climb < 1.5 || t > 60) return null;
        return orChoose(r, {
          question: `A round ${what} ${where} has a radius of ${num(a)} m. It makes ${S} W in each cubic meter, evenly all through, and conducts with K = ${K}. Its surface is at ${T} °C. How warm is the center once things are steady?`,
          right: { value: t, why: `At the edge the slope is S a / (3 K) = ${num((S * a) / (3 * K))} degrees per meter. On the way in it shrinks evenly to zero, so the climb is half of that times ${num(a)} m: ${num(climb)} degrees.` },
          wrong: [
            slip(T + 2 * climb, "You used the slope at the edge for the whole way in. It shrinks to zero toward the center, so take half.", "flat-for-round", `${num((S * a) / (3 * K))} × ${num(a)} = ${num(2 * climb)}`, `${T} + ${num(2 * climb)} = ${num(T + 2 * climb)}`),
            slip(1.5 * T, "The factor 1.5 counts from the temperature far away, in the same material. Here the surface is at a known temperature, and the outside is something else.", "conditions-unchecked", `1.5 × ${T} = ${num(1.5 * T)}`),
            slip(climb, "That is how much warmer the center is than the surface.", "stopped-early", `${S} × ${num(a)}² / (6 × ${K}) = ${num(climb)}`),
            slip(T, "Heat is made in there and has to flow out, so there must be a slope.", "roles-mixed", `Still ${T}`),
          ],
          typed: { unit: "°C", hint: "The flow at the edge is S a / 3. Divided by K it is the slope there. How large is the slope on average on the way in?" },
          solution: [`All the heat made inside crosses the surface: S × 4π a³/3 over 4π a² is S a / 3 = ${num((S * a) / 3)} W on each square meter.`, `Divided by K that is the slope at the edge: ${num((S * a) / 3)} / ${K} = ${num((S * a) / (3 * K))} degrees per meter.`, "Toward the center the flow shrinks evenly to zero, and the slope with it. On average it is half of that.", `The climb is ½ × ${num((S * a) / (3 * K))} × ${num(a)} = ${num(climb)} degrees, so the center has ${T} + ${num(climb)} = ${num(t)} °C.`],
          sense: "The climb goes with the square of the radius. That is why a small heap stays cool, and why a very large pile of damp hay can get hot enough to burn.",
          proof: () => { let [q, made] = [T, 0]; const n = 4000, w = a / n; for (let i = 0; i < n; i++) { const s = (i + 0.5) * w; made += S * 4 * Math.PI * s * s * w; q += (made / (4 * Math.PI * s * s * K)) * w; } return q; },
        });
      }
      if (kind === 1) {
        const [k1, k2, inside, outside] = r.pick([[3, 1.5, "granite", "clay"], [2, 1, "sandstone", "dry earth"], [3, 6, "granite", "quartz rock"], [2, 3, "sandstone", "granite"], [1.5, 3, "clay", "granite"], [1, 3, "coal and slate", "granite"], [4, 2, "dolomite", "sandstone"], [1.5, 6, "clay", "rock salt"]] as const), edge = r.pick([4, 6, 8, 10, 12, 15, 18, 20, 24, 30]), climb = (edge * k2) / (2 * k1), t = edge + climb;
        return orChoose(r, {
          question: `A ball of ${inside} with K = ${k1} makes a little heat, evenly all through. All around it lies ${outside} with K = ${k2}, which makes none. The edge of the ball is ${edge} °C warmer than the rock far away. How much warmer than the rock far away is its center?`,
          right: { value: t, why: `With the same material the climb inside would be half of ${edge}. The ball conducts ${num(k1 / k2)} times as well as its surroundings, so the climb is ${num(edge / 2)} / ${num(k1 / k2)} = ${num(climb)}, and ${edge} + ${num(climb)} = ${num(t)} °C.` },
          wrong: [
            slip(1.5 * edge, "The factor 1.5 holds when ball and surroundings conduct alike. Here they do not.", "conditions-unchecked", `1.5 × ${edge} = ${num(1.5 * edge)}`),
            slip(edge + (edge * k1) / (2 * k2), "The two conductivities changed places. A ball that conducts better needs less of a slope inside.", "upside-down", `${edge} + ${num(edge / 2)} × ${k1} / ${k2} = ${num(edge + (edge * k1) / (2 * k2))}`),
            slip(climb, "That is only the climb from the edge to the center.", "stopped-early", `${num(edge / 2)} × ${k2} / ${k1} = ${num(climb)}`),
          ],
          typed: { unit: "°C", hint: "The heat that crosses the edge is the same on both sides of it. How do the two slopes compare there?" },
          solution: [`Outside the warming goes as 1/r, so just outside the edge the slope is ${edge} degrees for each radius.`, `The same heat crosses the edge from the inside. K times the slope must agree, so just inside the slope is ${edge} × ${k2} / ${k1} = ${num(2 * climb)} for each radius.`, `Toward the center it shrinks evenly to zero. The climb over one radius is half of that: ${many(climb, "degree")}.`, `Center: ${edge} + ${num(climb)} = ${num(t)} °C above the rock far away.`],
          sense: k1 > k2 ? "The ball conducts better than what lies around it, so it is more even inside than the factor 1.5 would say." : "The ball conducts worse than what lies around it, so more heat is dammed up inside than the factor 1.5 would say.",
          proof: () => { const outer = tail((s) => 1 / (3 * k2 * s * s), 1), inner = area((s) => s / (3 * k1), 0, 1); return edge * (1 + inner / outer); },
        });
      }
      const k = r.pick([2, 3, 4, 5]), more = r.chance(0.5), times = ["", "", "twice", "three times", "four times", "five times"][k], right = more ? C * k * k : C * k;
      return orChoose(r, {
        question: more ? `${ball}. The center of the ball is ${show(C)}. Another ball has ${times} the radius and just as much source in each cubic meter. What about its center?` : `${ball}. The center of the ball is ${show(C)}. Now the same sources, no more and no fewer, are packed into a ball with only ${["", "", "half", "a third of", "a quarter of", "a fifth of"][k]} the radius. What about its center?`,
        right: { value: right, why: more ? `${k * k * k} times the sources, and the center lies ${k} times as far from the outside: ${k * k * k} / ${k} = ${k * k} times as high.` : `Outside nothing changes, but the 1/r curve now goes on up to an edge ${k} times closer in. So edge and center are both ${k} times as high.` },
        wrong: more ? [
          slip(C * k ** 3, `There are ${k ** 3} times as many sources, that is true. But they are also spread over a larger ball, and the edge lies farther out.`, "wrong-power", `${num(C)} × ${k}³ = ${num(C * k ** 3)}`),
          slip(C * k, "It grows faster than evenly. The flow at the edge grows, and the way in gets longer as well.", "wrong-power", `${num(C)} × ${k} = ${num(C * k)}`),
          slip(C, "More sources in all must pile up more.", "part-left-out", `Still ${num(C)}`),
        ] : [
          slip(C, "Far away nothing changes, that is true. But the hill now goes on rising closer to the center.", "outside-rule-inside", `Still ${num(C)}`),
          slip(C * k ** 3, `The sources lie ${k ** 3} times as dense, but there is also a much smaller ball of them.`, "wrong-power", `${num(C)} × ${k}³ = ${num(C * k ** 3)}`),
          slip(C * k * k, `The flow at the edge is ${k * k} times as strong. But the way from there to the center is ${k} times shorter.`, "wrong-power", `${num(C)} × ${k}² = ${num(C * k * k)}`),
        ],
        typed: { unit, hint: "The edge stands at (all the sources) / (4π D a), or the partner of that. And the center stands 1.5 times as high." },
        solution: ["Outside the ball acts like a point, so the edge stands at a height that goes as (all the sources) / (radius).", more ? `The sources go with the volume, so there are ${k}³ = ${k ** 3} times as many. Divided by ${k} times the radius that makes ${k * k} times the height.` : `The sources stay the same, and the radius is ${k} times smaller. So the edge stands ${k} times as high.`, `The center is always 1.5 times as high as the edge, so it grows by the same factor: ${num(C)} × ${more ? k * k : k} = ${num(right)}.`],
        sense: more ? "So a large ball gets much hotter inside than a small one of the same stuff." : "Packed into a single point, the center would be endlessly high. That is the 1/r curve without a ball.",
        proof: () => { const top = (S: number, q: number) => tail((s) => (S * q ** 3) / (3 * s * s), q) + area((s) => (S * s) / 3, 0, q); return (C * top(more ? 1 : k ** 3, more ? k : 1 / k)) / top(1, 1); },
      });
    },
  },
  {
    id: "past-a-ball", name: "A smooth stream past a ball", concept: true,
    spot: "Water, air or heat streams past something round. A speed close to it is asked for, or why the pretty answer does not fit a real river.",
    teach: [
      "Think of a crowd that walks down a wide street, and in the middle stands a round fountain. Those who head straight for it have to stop and turn aside. Those who pass at its sides get company and must hurry, because more people have to get through beside the fountain than before. A few steps farther out nobody notices anything.",
      "The formula says just this, with one extra piece added to the even stream: a dipole in the center of the ball. Straight ahead of the ball the piece works against the stream and leaves v₀ (1 − a³/r³), which is zero at the ball. Out to the side it helps, and there it is v₀ (1 + a³/(2r³)), which is 1.5 v₀ at the ball.",
      "The extra piece fades with the third power. Two radii from the center an eighth of it is left, three radii away one part in 27.",
      "Now read the list of conditions: no whirls, no squeezing, nothing goes in, and the water slides along freely. The answer is right for a stream like that. A real river sticks to the stone and whirls behind it, and so it pushes. When a right solution disagrees with nature, look for the broken condition, not for a slip in the algebra.",
    ],
    see: {
      demo: { plot: "pastball" },
      guess: "One curve goes out to the side of the ball, and the other goes straight ahead of it, up the stream. How far must you go until the stream is within one percent of its even speed? Guess for each curve, then move the reader outward.",
      saw: "To the side it is 1.063 at two radii and 1.009 at 3.75, so there the last percent is reached. Straight ahead it is 0.875 at two radii and still 0.981 at 3.75. There you have to go out to 4.75, where it shows 0.991. The slowing in front reaches farther than the hurry at the side, for the extra piece is twice as strong ahead.",
    },
    plan: [
      "Ask what is wanted: a speed in the ideal stream, or the reason why a real one behaves differently.",
      "For a speed, find the place: ahead or behind, out to the side, or at an angle on the surface.",
      "Ahead use v₀ (1 − a³/r³), to the side v₀ (1 + a³/(2r³)), and on the ball 1.5 v₀ sin θ.",
      "For a disagreement, go through the conditions: no whirls, no squeezing, nothing goes in, slides freely.",
    ],
    say: {
      ask: "If the calculation is right, why does it say that a river does not push a stone at all?",
      points: ["The calculation assumes a stream without whirls that slides along freely", "Then the flow behind the stone mirrors the flow in front, and the pushes cancel", "Real water sticks to the stone and tears off behind it", "The mathematics is right, but for another liquid"],
      model: "Because it speaks of another liquid. It assumes water that slides along the stone without sticking and never whirls. Such water closes up behind the stone just as it parted in front, so it presses equally from both sides. Real water sticks to the surface. Behind the stone that slow layer tears off and leaves a swirling wake with less pressure, and so the river pushes.",
    },
    step: "How fast along the ball?",
    before: { lesson: "dipoles", what: "a metal ball in an even field, where the same dipole was used with another sign" },
    make: (r, level): Made | null => {
      const [stream, ball, v, u] = r.pick([["Water streams evenly", "a round stone", r.pick([0.2, 0.4, 0.5, 0.6, 0.8, 1, 1.2]), "m/s"], ["A gentle wind blows evenly", "a round balloon on a string", r.pick([1, 2, 3, 4, 5, 6]), "m/s"], ["Heat streams evenly through a block of metal", "a ball-shaped hole that no heat can cross", r.pick([20, 40, 60, 80, 100, 200]), "W/m²"], ["Water streams evenly", "a round buoy that is held deep under water", r.pick([0.3, 0.5, 0.7, 1]), "m/s"]] as const);
      const smooth = u === "m/s" ? "Leave out whirls and sticking. " : "", says = u === "m/s" ? "How fast does it stream" : "How strong is the flow";
      if (level === 1) {
        if (r.chance(0.5)) {
          const back = r.chance(0.35), given = back ? 1.5 * v : v, right = back ? v : 1.5 * v;
          return orChoose(r, {
            question: back ? `${stream} past ${ball}. ${smooth}Right at the side of the ball it reaches ${num(given)} ${u}. What is it far away from the ball?` : `${stream} at ${num(v)} ${u} past ${ball}. ${smooth}${says} right at the side of the ball?`,
            right: { value: right, why: `At the side of a ball an ideal stream is one and a half times as strong as far away: ${num(v)} × 1.5 = ${num(1.5 * v)} ${u}.` },
            wrong: [
              slip(back ? 1.5 * given : v / 1.5, back ? "That goes the wrong way. The stream is strongest at the side of the ball, not far away." : "The ball does not slow the stream at its side. The same amount has to get past through less room.", back ? "upside-down" : "obstacle-slows", back ? `${num(given)} × 1.5 = ${num(1.5 * given)}` : `${num(v)} / 1.5 = ${num(v / 1.5)}`),
              slip(given, "Far away the stream is even. At the side the ball takes away room, and what cannot go through it has to go past there too.", "part-left-out", `Still ${num(given)}`),
              slip(back ? given / 2 : v * 2, "It is not a factor of two. The dipole adds half of the stream, not all of it.", "wrong-power", back ? `${num(given)} / 2 = ${num(given / 2)}` : `2 × ${num(v)} = ${num(2 * v)}`),
              ...(back ? [] : [slip(v / 2, "Half of the stream is what the dipole adds there. The stream itself is there as well.", "stopped-early", `${num(v)} / 2 = ${num(v / 2)}`)]),
            ],
            typed: { unit: u, hint: "The even stream is there, and the dipole in the ball adds half of it right at the side." },
            solution: ["Two things add up at the side: the even stream, and the dipole that stands for the ball.", "Beside a dipole the field points against its arrow, and here that is along the stream. Right at the ball it is half as strong as the stream.", `Together 1 + ½ = 1.5 times the stream: ${num(1.5 * v)} ${u} at the side for ${num(v)} ${u} far away.`],
            sense: "It is like the wind at the corner of a house. What finds its place taken has to hurry past.",
            proof: () => { const [x, y] = pastBall(1, 90); return back ? given / Math.hypot(x, y) : v * Math.hypot(x, y); },
          });
        }
        return streamCases(r, 1);
      }
      if (level === 2) {
        if (r.chance(0.45)) return streamCases(r, 2);
        const kind = r.int(0, 2), d = r.pick([1.2, 1.5, 2, 2.5, 3]), deg = r.pick([20, 30, 40, 45, 50, 60, 70]), s = Math.sin((deg * Math.PI) / 180), cube = num(d ** 3, 4);
        const right = kind === 0 ? v * (1 + 0.5 / d ** 3) : kind === 1 ? v * (1 - 1 / d ** 3) : 1.5 * v * s;
        const where = kind === 0 ? `out to the side, ${d} radii from the center of the ball` : kind === 1 ? `straight ahead of the ball, up the stream, ${d} radii from its center` : `on the surface of the ball, where the line from its center makes an angle of ${deg}° with the stream`;
        return orChoose(r, {
          question: `${stream} at ${num(v)} ${u} past ${ball}. ${smooth}${says} ${where}?`,
          right: { value: right, why: kind === 2 ? `On the surface it is 1.5 times the stream times the sine of the angle: 1.5 × ${num(v)} × ${num(s)} = ${num(right)} ${u}.` : `The extra piece has faded to 1/${d}³ = ${num(1 / d ** 3)} of what it is at the ball. ${kind === 0 ? `To the side it adds half of that: 1 + ${num(0.5 / d ** 3)}` : `Ahead it takes that away: 1 − ${num(1 / d ** 3)}`}, times ${num(v)} is ${num(right)} ${u}.` },
          wrong: kind === 2 ? [
            slip(v * s, "That is the even stream alone. Along the surface the dipole adds another half.", "part-left-out", `${num(v)} × ${num(s)} = ${num(v * s)}`),
            slip(1.5 * v * Math.cos((deg * Math.PI) / 180), "You took the cosine, the share that points away from the center. At the surface that part is zero. Along the surface goes the sine.", "sideways-for-straight", `1.5 × ${num(v)} × ${num(Math.cos((deg * Math.PI) / 180))} = ${num(1.5 * v * Math.cos((deg * Math.PI) / 180))}`),
            slip(1.5 * v, "That holds only right at the side, at 90°.", "stopped-early", `1.5 × ${num(v)} = ${num(1.5 * v)}`),
          ] : kind === 0 ? [
            slip(v * (1 - 0.5 / d ** 3), "To the side the ball makes the stream faster, not slower. Less room is left for the same amount.", "obstacle-slows", `${num(v)} × (1 − ${num(0.5 / d ** 3)}) = ${num(v * (1 - 0.5 / d ** 3))}`),
            slip(v * (1 + 0.5 / d), "The extra piece belongs to a dipole. It fades with the third power of the distance.", "wrong-power", `${num(v)} × (1 + 0.5 / ${d}) = ${num(v * (1 + 0.5 / d))}`),
            slip(1.5 * v, `That is right at the ball. At ${d} radii less of the extra speed is left.`, "stopped-early", `1.5 × ${num(v)} = ${num(1.5 * v)}`),
          ] : [
            slip(v * (1 - 1 / d), "The extra piece belongs to a dipole. It fades with the third power of the distance, not with the first.", "wrong-power", `${num(v)} × (1 − 1/${d}) = ${num(v * (1 - 1 / d))}`),
            slip(v * (1 + 0.5 / d ** 3), "That is the rule for the side. Straight ahead the ball stands in the way, and the stream gets weaker.", "sideways-for-straight", `${num(v)} × (1 + ${num(0.5 / d ** 3)}) = ${num(v * (1 + 0.5 / d ** 3))}`),
            slip(v / d ** 3, "That is how much is missing there. Take it away from the even stream.", "stopped-early", `${num(v)} / ${cube} = ${num(v / d ** 3)}`),
            slip(v, "The ball is felt out to a few radii.", "part-left-out", `Still ${num(v)}`),
          ],
          typed: { unit: u, hint: kind === 2 ? "Along the surface it is 1.5 v₀ sin θ. At the very front the angle is 180°, and at the side 90°." : `The dipole fades as 1/r³. ${kind === 0 ? "To the side it helps, with half of its strength." : "Ahead it works against the stream."}` },
          solution: kind === 2 ? ["At the surface nothing goes into the ball, so everything runs along it.", `Along the surface the even stream has the share sin θ = sin ${deg}° = ${num(s)}.`, `The dipole adds half as much again, so it is 1.5 × ${num(v)} × ${num(s)} = ${num(right)} ${u}.`] : ["Two things add up: the even stream and the dipole that stands for the ball.", `The dipole fades with the third power: ${d}³ = ${cube}, so 1/${cube} = ${num(1 / d ** 3)} of it is left.`, kind === 0 ? `To the side it helps with half of its strength: 1 + ½ × ${num(1 / d ** 3)} = ${num(1 + 0.5 / d ** 3, 4)}.` : `Straight ahead it works against the stream: 1 − ${num(1 / d ** 3)} = ${num(1 - 1 / d ** 3, 4)}.`, `Times ${num(v)} that is ${num(right)} ${u}.`],
          sense: kind === 2 ? "At the front and at the back the sine is zero. There the stream stands still." : kind === 0 ? `At the ball it would be ${num(1.5 * v)}, and far away ${num(v)}. This lies in between.` : `At the ball it would be zero, and far away ${num(v)}. This lies in between.`,
          proof: () => { const [x, y] = kind === 2 ? pastBall(1, deg) : pastBall(d, kind === 0 ? 90 : 180); return v * Math.hypot(x, y); },
        });
      }
      if (r.chance(0.5)) return streamCases(r, 3);
      const kind = r.int(0, 2);
      if (kind === 0) {
        const p = r.pick([1, 2, 3, 4, 5, 8, 10, 20]), side = r.chance(0.5), a = r.pick([5, 10, 20, 30, 40, 50]), d = Math.cbrt((side ? 50 : 100) / p);
        if (d < 1.2) return null;
        return orChoose(r, {
          question: `${stream} past ${ball}. Its radius is ${a} cm. ${smooth}You move away from it ${side ? "out to the side" : "straight ahead, up the stream"}. How many centimeters from its center has the flow come back to within ${p}% of its even strength?`,
          right: { value: a * d, why: `${side ? `To the side a³/(2r³) is too much, and that must be ${p / 100}` : `Ahead a³/r³ is missing, and that must be ${p / 100}`}. So r³ = ${num((side ? 50 : 100) / p)} a³, and r = ${num(d)} a.` },
          wrong: [
            slip((a * (side ? 50 : 100)) / p, "You let the extra piece fade evenly with the distance. It fades with the third power, so it is gone much sooner.", "wrong-power", `${side ? "0.5" : "1"} / ${p / 100} = ${num((side ? 50 : 100) / p)} radii`, `${num((side ? 50 : 100) / p)} × ${a} = ${num((a * (side ? 50 : 100)) / p)}`),
            slip(a * Math.sqrt((side ? 50 : 100) / p), "You took the square root, as for a single charge. A dipole fades with the third power, so take the third root.", "wrong-power", `√${num((side ? 50 : 100) / p)} = ${num(Math.sqrt((side ? 50 : 100) / p), 4)} radii`, `${num(Math.sqrt((side ? 50 : 100) / p), 4)} × ${a} = ${num(a * Math.sqrt((side ? 50 : 100) / p))}`),
            slip(a * Math.cbrt((side ? 100 : 50) / p), side ? "That is the distance straight ahead. To the side the extra piece is only half as strong." : "That is the distance to the side. Straight ahead the extra piece is twice as strong.", "sideways-for-straight", `The third root of ${num((side ? 100 : 50) / p)} is ${num(Math.cbrt((side ? 100 : 50) / p), 4)}`, `${num(Math.cbrt((side ? 100 : 50) / p), 4)} × ${a} = ${num(a * Math.cbrt((side ? 100 : 50) / p))}`),
            slip(a * d - a, "That is the distance from the surface. The question counts from the center.", "stopped-early", `${num(a * d, 4)} − ${a} = ${num(a * d - a)}`),
          ],
          typed: { unit: "cm", hint: side ? "The flow to the side is v₀ (1 + a³/(2r³)). Set the extra piece equal to the given share." : "The flow ahead is v₀ (1 − a³/r³). Set the missing piece equal to the given share." },
          solution: [side ? "Out to the side the flow is v₀ (1 + a³/(2r³)). The extra piece is a³/(2r³)." : "Straight ahead the flow is v₀ (1 − a³/r³). The missing piece is a³/r³.", `Set it equal to ${p}%, which is ${p / 100}. Then r³/a³ = ${side ? "1 / (2 × " : "1 / "}${p / 100}${side ? ")" : ""} = ${num((side ? 50 : 100) / p)}.`, `The third root of that is ${num(d, 4)}, so r = ${num(d, 4)} × ${a} = ${num(a * d)} cm.`],
          sense: "Even one percent is reached before five radii. A ball disturbs the stream around it much less than one might think.",
          proof: () => a * solve((q) => Math.abs(Math.hypot(...pastBall(q, side ? 90 : 180)) - 1) - p / 100, 1.001, 40),
        });
      }
      if (kind === 1) {
        const d = r.pick([1.2, 1.5, 2]), deg = r.pick([30, 45, 60, 120, 135, 150]), t = (deg * Math.PI) / 180, away = Math.cos(t) * (1 - 1 / d ** 3), along = Math.sin(t) * (1 + 0.5 / d ** 3), right = v * Math.hypot(away, along);
        return orChoose(r, {
          question: `${stream} at ${num(v)} ${u} past ${ball}. ${smooth}A place lies ${d} radii from the center of the ball, and the line to it makes an angle of ${deg}° with the direction of the stream. ${says} there in all, both parts taken together?`,
          right: { value: right, why: `Away from the center it is ${num(v)} × ${num(Math.cos(t))} × (1 − 1/${d}³) = ${num(v * away)}, across that line ${num(v)} × ${num(Math.sin(t))} × (1 + 1/(2 × ${d}³)) = ${num(v * along)}. The two are at a right angle, so together √ of the squares: ${num(right)} ${u}.` },
          wrong: [
            slip(v * (Math.abs(away) + along), "The two parts stand at a right angle. They do not add like plain numbers.", "sideways-for-straight", `${num(Math.abs(v * away))} + ${num(v * along)} = ${num(v * (Math.abs(away) + along))}`),
            slip(v * along, "That is only the part that runs around the ball. The part toward or away from the center is missing.", "part-left-out", `${num(v)} × ${num(Math.sin(t))} × ${num(1 + 0.5 / d ** 3, 4)} = ${num(v * along)}`),
            slip(Math.abs(v * away), "That is only the part toward or away from the center.", "part-left-out", `${num(v)} × ${num(Math.abs(Math.cos(t)))} × ${num(1 - 1 / d ** 3, 4)} = ${num(Math.abs(v * away))}`),
          ],
          typed: { unit: u, hint: "Two parts at a right angle: v₀ cos θ (1 − a³/r³) and v₀ sin θ (1 + a³/(2r³)). Then Pythagoras." },
          solution: [`At ${d} radii the third power is ${num(d ** 3, 4)}, so a³/r³ = ${num(1 / d ** 3, 4)}.`, `Away from the center: ${num(v)} × cos ${deg}° × (1 − ${num(1 / d ** 3, 4)}) = ${num(v * away, 4)}.`, `Across that line: ${num(v)} × sin ${deg}° × (1 + ${num(0.5 / d ** 3, 4)}) = ${num(v * along, 4)}.`, `They are at a right angle: √(${num(Math.abs(v * away), 4)}² + ${num(v * along, 4)}²) = ${num(right)} ${u}.`],
          sense: `Without the ball it would be ${num(v)} ${u}. Close to it the value lies somewhere between zero and ${num(1.5 * v)}.`,
          proof: () => v * Math.hypot(...pastBall(d, deg)),
        });
      }
      const h = r.pick([10, 20, 30, 40, 50, 60, 80, 100, 150, 200]), d = r.pick([1, 1, 1.5, 2]), right = h * (1 + 2 / d ** 3), at = d === 1 ? "right at its front" : `${d} radii from its center, straight ahead of it`;
      return orChoose(r, {
        question: `Heat streams evenly through a large block of stone, ${h} W through each square meter. In the stone sits a ball of copper, which conducts so well that all of it has one temperature. How many watts cross each square meter ${at}? Think of the metal ball in an even electric field.`,
        right: { value: right, why: d === 1 ? `In front of a metal ball the field is three times as strong as far away, and the flow of heat goes the same way: 3 × ${h} = ${num(right)} W.` : `The copper adds a dipole along the stream, twice as strong as the stream at its front and fading as 1/r³: ${h} × (1 + 2/${d}³) = ${num(right)} W.` },
        wrong: [
          slip(h * (1 - 1 / d ** 3) || h * 1.5, d === 1 ? "That is the side of a ball that lets nothing in. Copper draws the heat in, and at its front the flow is strongest." : "That is the rule for a ball that nothing can enter. Copper draws the heat in, so its image dipole points the other way.", "image-sign", d === 1 ? `1.5 × ${h} = ${num(1.5 * h)}` : `${h} × (1 − 1/${d}³) = ${num(h * (1 - 1 / d ** 3))}`),
          slip(h, "That is the even stream. The copper is an easy way for the heat, and the flow crowds toward it.", "part-left-out", `Still ${h}`),
          slip((2 * h) / d ** 3, "That is what the copper adds. The even stream is there as well.", "stopped-early", `2 × ${h}${d === 1 ? "" : ` / ${d}³`} = ${num((2 * h) / d ** 3)}`),
        ],
        typed: { unit: "W", hint: "One temperature all over the ball is like one voltage all over a metal ball. How strong was the field at the front of it?" },
        solution: ["First the surface. The copper has one temperature all over, as metal has one voltage. So this is the metal ball in an even field, and not the ball in the water.", "There the answer was the even field plus a dipole that points along with it. Straight ahead the dipole gives 2 a³/r³ of the field.", d === 1 ? `At the ball r = a, so it is 1 + 2 = 3 times the even flow: ${num(right)} W.` : `At ${d} radii that is 2 / ${num(d ** 3, 4)} = ${num(2 / d ** 3)}. So the flow is ${h} × ${num(1 + 2 / d ** 3)} = ${num(right)} W.`],
        sense: "A ball that lets nothing in gives zero at its front, and one that conducts perfectly gives three times the stream. The surface decides.",
        // Choose the dipole so that the ball is level all around, then take the slope of the hill.
        proof: () => { const hill = (m: number, x: number, y: number) => x + (m * x) / Math.hypot(x, y) ** 3, m = solve((q) => hill(q, Math.cos(0.7), Math.sin(0.7)) - hill(q, 0, 1), -5, 5); return (h * (hill(m, d + 1e-4, 0) - hill(m, d - 1e-4, 0))) / 2e-4; },
      });
    },
  },
  {
    id: "lamps", name: "Lamps in place of charges",
    spot: "Light falls on a table from lamps above it. Or something shrinks by the same factor with every step, such as the ripple above a row of wires.",
    teach: [
      "Hold a flashlight close to a wall, then twice as far away. The spot gets twice as wide and twice as high. The same light covers four times the wall, so it is four times weaker. Now tilt the flashlight, and the spot is drawn out and gets weaker once more. The first effect is 1/r², and the second is the cosine of the angle.",
      "The downward part of the field under a charge has the same two factors. So a table under many lamps is as bright, place by place, as the downward field is strong under charges in the same places.",
      "Rows of lamps make bright and dark stripes. How fast do they fade when the lamps go up? Every point of the table sees a mixture of all the lamps, and with each bit of height the mixture gets more even. A step up always takes away the same share of the ripple that is still there.",
      "That is why it is e to the minus something: e^(−2π h/b). Half a spacing up divides the ripple by 23, a whole spacing by 23 × 23. Such laws multiply with each step. They never add.",
    ],
    see: {
      demo: { plot: "lampgrid" },
      guess: "The rows are 2 m apart, and the lamps hang only 0.5 m above the table. Under a lamp the light is 1.525 times the average, and between two rows 0.656 times. Now raise the lamps to 1 m, and then to 2 m. What will these two numbers be? Guess before you move the height.",
      saw: "At 1 m they are 1.090 and 0.917, and at 2 m 1.004 and 0.996. At half a spacing the ripple is about 9 percent, and the next half spacing makes it 23 times smaller. Going higher than one spacing brings nothing more that an eye could see.",
    },
    plan: [
      "One lamp or many? For one lamp find the straight distance r and the angle from straight down.",
      "Light on the table goes as cos θ / r². The cosine is the height over r.",
      "Several lamps: work out the light of each at that place and add.",
      "For the ripple of many rows: the same step up always divides by the same factor. Multiply the factors.",
    ],
    say: {
      ask: "Two steps up, and each divides the ripple by 23. Why is that not 46?",
      points: ["Each step works on what the step before has left", "The first leaves a 23rd", "The second leaves a 23rd of that 23rd", "So the factors multiply: 23 × 23 = 529"],
      model: "Because the second step does not start with the whole ripple. After the first step only a 23rd is left. The second step takes that small rest and leaves a 23rd of it. A 23rd of a 23rd is one part in 529. The steps do not each take away a fixed amount. Each one divides what it finds, and so the factors multiply.",
    },
    step: "Hang lamps like charges",
    before: { lesson: "finding-fields", what: "the fence of wires, whose ripple fades by the same factor with every step" },
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.55)) {
          const n = r.pick([2, 2, 3]), some = r.pick([4, 5, 6, 7, 8, 10]), [story, ask, q, what] = r.pick([
            ["Each time the lamps over a table are raised by half the space between the rows, the ripple in the light gets about 23 times smaller", `${n} such steps`, 23, "ripple"],
            ["Each time the lamps over a table are raised by a quarter of the space between the rows, the ripple in the light gets about 4.8 times smaller", `${n} such steps`, 4.8, "ripple"],
            [`Above a fence of charged wires the unevenness of the field gets ${some} times smaller with every centimeter`, `${n} centimeters`, some, "unevenness"],
            ["Every pane of a dark glass lets a third of the light through, so it makes it 3 times weaker", `${n} such panes, one behind the other`, 3, "light"],
            ["Every 10 centimeters of concrete make a certain beam of gamma rays 4 times weaker", `${10 * n} centimeters of concrete`, 4, "beam"],
            [`In a certain tinted plastic each millimeter makes the light ${some} times weaker`, `${n} millimeters`, some, "light"],
          ] as const), right = q ** n;
          return orChoose(r, {
            question: `${story}. How many times ${what === "ripple" || what === "unevenness" ? "smaller" : "weaker"} does ${what === "light" || what === "beam" ? `the ${what}` : "it"} get after ${ask}?`,
            right: { value: right, why: `Every step divides what the step before has left. ${Array(n).fill(q).join(" × ")} = ${num(right)}.` },
            wrong: [
              slip(q * n, "You added the steps. But the second one does not begin with the whole again. It begins with what is left.", "same-amount-each-step", `${n} × ${q} = ${num(q * n)}`),
              slip(q, `That is one step. There are ${n} of them.`, "stopped-early", `${q}`),
              slip(q * n * n, `You squared the number of steps. It is the factor ${q} that has to be taken ${n === 2 ? "twice" : "three times"}.`, "wrong-power", `${n} × ${n} × ${q} = ${num(q * n * n)}`),
            ],
            typed: { unit: "times", hint: "After one step a part is left. What does the next step do with that part?" },
            solution: [`After the first step the ${what} is ${q} times ${what === "ripple" || what === "unevenness" ? "smaller" : "weaker"}.`, "The next step works on what is left, and divides that by the same factor.", `So the factors multiply: ${Array(n).fill(q).join(" × ")} = ${num(right)}.`],
            sense: "Equal steps, equal factors. That is the mark of an e-to-the-minus law, wherever it turns up.",
            proof: () => { let left = 1e6; for (let i = 0; i < n; i++) left -= left * (1 - 1 / q); return 1e6 / left; },
          });
        }
        const k = r.pick([1.5, 2, 2.5, 3, 4, 5]), h = r.pick([0.4, 0.5, 0.8, 1, 1.2, 1.5, 2]), up = r.chance(0.6), base = r.pick([20, 30, 40, 50, 60, 80, 100]), high = base * k * k, [given, right] = up ? [high, base] : [base, high], lamp = r.pick(["A small bare lamp", "A single bright bulb", "A small glowing globe"]), far = round(h * k, 3);
        // No single bulb gives more than some thousands of lumens, which is a few hundred lux at one meter.
        if (base * far * far > 300 || far > 4) return null;
        return orChoose(r, {
          question: `${lamp} hangs ${num(up ? h : far)} m above a table, and the spot straight below it gets ${num(given)} lux of light. Now the lamp is ${up ? "raised" : "lowered"} to ${num(up ? far : h)} m. How much light does that spot get then?`,
          right: { value: right, why: `The distance is ${num(k)} times ${up ? "as large" : "smaller"}, so the same light is spread over ${num(k)} × ${num(k)} = ${num(k * k)} times ${up ? "as much" : "less"} table: ${num(given)} ${up ? "/" : "×"} ${num(k * k)} = ${num(right)} lux.` },
          wrong: [
            slip(up ? given / k : given * k, "You let it change evenly with the distance. The spot grows in two directions, so the square counts.", "wrong-power", `${num(given)} ${up ? "/" : "×"} ${num(k)} = ${num(up ? given / k : given * k)}`),
            slip(up ? given * k * k : given / k / k, `${up ? "Farther away" : "Closer"} it must get ${up ? "darker, not brighter" : "brighter, not darker"}.`, "upside-down", `${num(given)} ${up ? "×" : "/"} ${num(k * k)} = ${num(up ? given * k * k : given / k / k)}`),
            slip(up ? given / k ** 3 : given * k ** 3, "One power too many. The light spreads over a surface, and that grows with the square.", "wrong-power", `${num(given)} ${up ? "/" : "×"} ${num(k)}³ = ${num(up ? given / k ** 3 : given * k ** 3)}`),
          ],
          typed: { unit: "lux", hint: "Straight below the lamp there is no slant. Only the distance counts, as 1/r²." },
          solution: [`The light spreads over a sphere around the lamp, and its skin grows as r².`, `${num(k)} times the distance means ${num(k * k)} times the area. So the light is ${num(k * k)} times ${up ? "weaker" : "stronger"} ${up ? "up there" : "down here"}.`, `${num(given)} ${up ? "/" : "×"} ${num(k * k)} = ${num(right)} lux.`],
          sense: "Reading takes about 300 lux, and a candle one meter away gives about 1.",
          // Follow the light that goes through a small window, and see how large its spot on the table is.
          proof: () => { const spot = (z: number) => area(() => area(() => 1, 0, 0.01 * z, 10), 0, 0.01 * z, 10); return (given * spot(up ? h : h * k)) / spot(up ? h * k : h); },
        });
      }
      if (level === 2) {
        if (r.chance(0.55)) {
          const [h, x, d] = r.pick(TRIPLES.filter((t) => t[0] < 5)), E = r.pick(LUX.filter((q) => q * h * h <= 400)), right = E * (h / d) ** 3;
          return orChoose(r, {
            question: `A small bare lamp hangs ${num(h)} m above a wide floor. Straight below it the floor gets ${E} lux of light. How much does it get ${num(x)} m to the side of that spot?`,
            right: { value: right, why: `The straight distance is ${num(d)} m. The distance brings the factor (${num(h)}/${num(d)})², the slant one more ${num(h)}/${num(d)}: ${E} × ${num((h / d) ** 3)} = ${num(right)} lux.` },
            wrong: [
              slip(E * (h / d) ** 2, "You counted the distance, but not the slant. The light strikes the floor at an angle and is spread thinner.", "part-left-out", `${E} × (${num(h)}/${num(d)})² = ${num(E * (h / d) ** 2)}`),
              slip((E * h) / d, "You counted the slant, but not that the lamp is farther away from this spot.", "part-left-out", `${E} × ${num(h)}/${num(d)} = ${num((E * h) / d)}`),
              slip(E * (h / x) ** 2, `You used the ${num(x)} m along the floor. The light comes along the slanted line, which is ${num(d)} m long.`, "sideways-for-straight", `${E} × (${num(h)}/${num(x)})² = ${num(E * (h / x) ** 2)}`),
              slip((E * h * h * x) / d ** 3, "You took the wrong share for the slant. The cosine from straight down is the height over the straight distance.", "sideways-for-straight", `${E} × (${num(h)}/${num(d)})² × ${num(x)}/${num(d)} = ${num((E * h * h * x) / d ** 3)}`),
            ],
            typed: { unit: "lux", hint: "Two things make it weaker: the lamp is farther away, and the light arrives at a slant." },
            solution: [`The straight way is √(${num(h * h)} + ${num(x * x)}) = ${num(d)} m, instead of ${num(h)} m straight below.`, `The distance makes it weaker by (${num(h)}/${num(d)})² = ${num((h / d) ** 2)}.`, `The slant makes it weaker by cos θ, the height over the straight way: ${num(h)}/${num(d)} = ${num(h / d)}.`, `Together ${E} × ${num((h / d) ** 2)} × ${num(h / d)} = ${num(right)} lux.`],
            sense: "Under charges it is the same: the downward part of the field also gets both factors.",
            // The downward field of a charge is the slope of its voltage 1/r on the way down.
            proof: () => { const down = (s: number) => (1 / Math.hypot(h - 1e-4, s) - 1 / Math.hypot(h + 1e-4, s)) / 2e-4; return (E * down(x)) / down(0); },
          });
        }
        const b = r.pick([0.5, 0.6, 0.8, 1, 1.2, 1.5, 2, 2.4, 3]), f = r.pick([0.125, 0.2, 0.25, 0.3, 0.4, 0.5]), up = round(b * f, 3), power = 2 * Math.PI * f, right = 100 * Math.exp(-power);
        return orChoose(r, {
          question: `Long rows of lamps hang ${num(b)} m apart above a table and make stripes of light. The ripple fades as e^(−2π h/b). All the lamps are raised by ${num(up)} m. What percentage of the ripple is left?`,
          right: { value: right, why: `2π × ${num(up)} / ${num(b)} = ${num(power, 4)}, and e^(−${num(power, 4)}) = ${num(right / 100)}. So ${num(right)}% is left.` },
          wrong: [
            ...(f < 0.4 ? [slip(100 / 23.14, "That is what half a spacing leaves. They went up by less than that.", "part-left-out", "e^(−3.142) = 0.0432")] : [slip(100 * Math.exp(-2 * Math.PI), "That is what a whole spacing leaves. They went up by less than that.", "part-left-out", "e^(−6.283) = 0.00187")]),
            slip(100 - right, "That is the part that has gone. The question asks for what is left.", "stopped-early", `100 − ${num(right)} = ${num(100 - right)}`),
            slip(100 * Math.exp(-f), "The 2π is missing. One whole spacing up is 2π in the exponent, not 1.", "part-left-out", `e^(−${num(f)}) = ${num(Math.exp(-f))}`),
            slip(100 * (1 - f), `You took away an even share for the height. The ripple fades much faster, and by equal factors.`, "same-amount-each-step", `1 − ${num(up)}/${num(b)} = ${num(1 - f)}`),
            slip(100 / (1 + power), "You let it fade like one over the height. An e-to-the-minus law is much quicker.", "wrong-power", `1 / (1 + ${num(power)}) = ${num(1 / (1 + power))}`),
          ],
          typed: { unit: "%", hint: "Put the extra height in for h, and work out the number in the exponent first." },
          solution: [`The number in the exponent grows by 2π × ${num(up)} / ${num(b)} = ${num(power, 4)}.`, `e^(−${num(power, 4)}) is 1 divided by 2.718 to the power ${num(power, 4)}, and that is ${num(right / 100)}.`, `So ${num(right)}% of the ripple is left, however large it was before.`],
          sense: `They went up by only ${num(100 * f)}% of a spacing. No wonder that a lamp grid need not hang high.`,
          // In 20,000 tiny steps each takes its small share of what is left.
          proof: () => { let left = 100; for (let i = 0; i < 20000; i++) left -= (left * 2 * Math.PI * up) / b / 20000; return left; },
        });
      }
      const kind = r.int(0, 2), b = r.pick([0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 2, 2.5, 3]);
      if (kind === 0) {
        const n = r.pick([2, 5, 10, 20, 50, 100, 200]), right = (b * Math.log(n)) / (2 * Math.PI), place = r.pick(["Above the tables of a greenhouse", "Above a long workbench", "Above a drawing table", "Above a green wall for vegetables"]);
        return orChoose(r, {
          question: `${place} hang long rows of lamps, ${num(b)} m apart. The ripple in the light fades as e^(−2π h/b). By how many meters must all the lamps be raised to make the ripple ${n} times smaller?`,
          right: { value: right, why: `e^(2π h/b) must be ${n}, so 2π h/b = ln ${n} = ${num(Math.log(n))}. Then h = ${num(Math.log(n))} × ${num(b)} / (2π) = ${num(right)} m.` },
          wrong: [
            slip(n * b / 23 / 2, "You let the factor grow evenly with the height, 23 for each half spacing. But equal steps multiply, so the height goes with the logarithm of the factor.", "same-amount-each-step", `${n} / 23 × ${num(b)} / 2 = ${num((n * b) / 46)}`),
            slip(b * Math.log(n), "The 2π is missing. It stands in the exponent, so you have to divide by it.", "part-left-out", `${num(b)} × ${num(Math.log(n))} = ${num(b * Math.log(n))}`),
            slip((2 * Math.PI) / b / Math.log(n), "The fraction is upside down. Rows that are farther apart need more height.", "upside-down", `2π / (${num(b)} × ${num(Math.log(n))}) = ${num((2 * Math.PI) / b / Math.log(n))}`),
          ],
          typed: { unit: "m", hint: `To which power must you raise 2.718 to get ${n}? That is ln ${n}.` },
          solution: [`Raising the lamps by h multiplies the ripple by e^(−2π h/b). This has to be 1/${n}.`, `So e^(2π h/b) = ${n}, and 2π h/b is the power that gives ${n}: ln ${n} = ${num(Math.log(n), 4)}.`, `h = ${num(Math.log(n), 4)} × ${num(b)} / (2π) = ${num(right)} m.`],
          sense: `That is only ${num((100 * right) / b, 2)}% of the space between the rows. It did not matter how large the ripple was before.`,
          // Add up the light of 400 rows, under a lamp and between two, and look for the height.
          proof: () => { const light = (h: number, x: number) => { let s = 0; for (let i = -60; i <= 60; i++) s += h / (h * h + (x - i * b) ** 2); return s; }, ripple = (h: number) => light(h, 0) - light(h, b / 2), low = 0.9 * b; return solve((up) => ripple(low + up) * n - ripple(low), 0, 1.2 * b); },
        });
      }
      if (kind === 1) {
        // Thin lamps have a ripple of 2 e^(−2π h/b), so the height and the ripple belong together.
        const [f, now] = r.pick([[0.2, 57], [0.25, 42], [0.3, 30], [0.35, 22], [0.4, 16], [0.5, 9], [0.6, 5]] as const), h = round(b * f, 3), m = r.pick([2, 2, 3]), extra = 2 * Math.PI * f * (m - 1), right = now * Math.exp(-extra), many = m === 2 ? "twice as many rows, half as far apart" : "three times as many rows, a third as far apart";
        if (right < 0.02) return null;
        return orChoose(r, {
          question: `Rows of lamps ${num(b)} m apart hang ${num(h)} m above a table, and the ripple is ${now}% of the light. It fades as e^(−2π h/b). They are exchanged for ${many}, at the same height. The number in front of the e is the same for every spacing. How many percent is the ripple now?`,
          right: { value: right, why: `The exponent was 2π × ${num(h)} / ${num(b)} = ${num(2 * Math.PI * f)} and is now ${m} times that. The ripple gets another factor e^(−${num(extra, 4)}) = ${num(Math.exp(-extra))}: ${num(right)}%.` },
          wrong: [
            slip(now / m, `The spacing stands in the exponent. ${m} times closer does far more than make it ${m} times smaller.`, "wrong-power", `${now} / ${m} = ${num(now / m)}`),
            slip(now * Math.exp(-extra - 2 * Math.PI * f), "You took the whole new exponent. But the old one is already in the ripple that you began with.", "stopped-early", `${now} × e^(−${num(extra + 2 * Math.PI * f, 4)}) = ${num(now * Math.exp(-extra - 2 * Math.PI * f))}`),
            slip(now, "The height is the same, but what counts is the height compared with the spacing.", "part-left-out", `Still ${now}%`),
          ],
          typed: { unit: "%", hint: "Work out 2π h/b for the old and for the new spacing. Only the difference makes a new factor." },
          solution: [`Before, the exponent was 2π × ${num(h)} / ${num(b)} = ${num(2 * Math.PI * f, 4)}.`, `The new spacing is ${m} times smaller, so the exponent is ${m} times as large: ${num(2 * Math.PI * f * m, 4)}.`, `It has grown by ${num(extra, 4)}, so the ripple shrinks by the factor e^(−${num(extra, 4)}) = ${num(Math.exp(-extra))}.`, `${now} × ${num(Math.exp(-extra))} = ${num(right)}%.`],
          sense: "Many weak lamps close together are far more even than a few strong ones at the same height.",
          proof: () => { let left = now; const step = (2 * Math.PI * h * m) / b - (2 * Math.PI * h) / b; for (let i = 0; i < 20000; i++) left -= (left * step) / 20000; return left; },
        }, 0.1);
      }
      const [h, x, d] = r.pick(TRIPLES.filter((t) => t[0] < 5)), E = r.pick(LUX.filter((q) => q * h * h <= 400)), n = r.pick([2, 4]), right = n * E * (h / d) ** 3;
      // Straight below one of them, with the light of the others added.
      const lit = (far: number) => E * (h / Math.hypot(h, far)) ** 3, below = n === 2 ? E + lit(2 * x) : E + 2 * lit(x * Math.SQRT2) + lit(2 * x);
      return orChoose(r, {
        question: `${n === 2 ? `Two equal bare lamps hang ${num(h)} m above a floor, ${num(2 * x)} m apart` : `Four equal bare lamps hang ${num(h)} m above a floor, at the corners of a square. Each of them is ${num(x)} m to the side of the middle`}. One of them alone gives ${E} lux on the floor straight below it. How much light do ${n === 2 ? "both" : "all four"} together give on the floor ${n === 2 ? "halfway between them" : "in the middle"}?`,
        right: { value: right, why: `Each lamp is ${num(d)} m from that spot and gives ${E} × (${num(h)}/${num(d)})³ = ${num(right / n)} lux. ${n === 2 ? "Both" : "All four"} together give ${n} times that.` },
        wrong: [
          slip(n * E * (h / d) ** 2, "You counted the distance, but not the slant at which the light arrives.", "part-left-out", `${n} × ${E} × (${num(h)}/${num(d)})² = ${num(n * E * (h / d) ** 2)}`),
          slip(n * E, `That would be right if all the lamps hung straight above the spot. They are ${num(x)} m to the side.`, "sideways-for-straight", `${n} × ${E} = ${n * E}`),
          slip(n * E * (h / x) ** 2, `You used the ${num(x)} m along the floor in place of the slanted way.`, "sideways-for-straight", `${n} × ${E} × (${num(h)}/${num(x)})² = ${num(n * E * (h / x) ** 2)}`),
          slip(right / n, `That is the light of one lamp. There are ${n} of them.`, "stopped-early", `${E} × (${num(h)}/${num(d)})³ = ${num(right / n)}`),
        ],
        typed: { unit: "lux", hint: "Work out one lamp first: farther away and at a slant. The light of several lamps adds." },
        solution: [`Each lamp is √(${num(h * h)} + ${num(x * x)}) = ${num(d)} m from the spot.`, `The distance gives the factor (${num(h)}/${num(d)})², and the slant gives another ${num(h)}/${num(d)}. Together ${num((h / d) ** 3)}.`, `One lamp gives ${E} × ${num((h / d) ** 3)} = ${num(right / n)} lux there.`, `Light adds, as the downward fields of charges do: ${n} × ${num(right / n)} = ${num(right)} lux.`],
        sense: `Straight below one of them it is ${num(below)} lux, when ${n === 2 ? "both" : "all four"} are on. ${right < 0.85 * below ? "So this spot is clearly darker, and the lamps hang too low for an even floor." : right > 1.15 * below ? "So this spot is even brighter, for here all of them are close." : "So the floor is lit quite evenly."}`,
        proof: () => { const down = (s: number) => (1 / Math.hypot(h - 1e-4, s) - 1 / Math.hypot(h + 1e-4, s)) / 2e-4; let sum = 0; for (let i = 0; i < n; i++) sum += down(x); return (E * sum) / down(0); },
      });
    },
  },
];

export const coach: LessonCoach = {
  lesson: "analogies", mistakes, ideas,
  questions: {
    // Voltage goes with temperature. What goes with electric charge?
    "1qbll11": {
      idea: "partners", level: 1, options: [{ mistake: "roles-mixed", work: ["Something hot gives off heat, as a charge gives off field lines."] }, null, { mistake: "roles-mixed", work: ["An insulator has to do with charge, and it holds heat back."] }],
      solution: ["Field lines begin on charge. So look for the place where a flow of heat begins.", "A hot block gives heat off only until it is as cold as its surroundings. When things are steady, as much goes out of it as comes in. Hot is a height, like a high voltage.", "A heater makes new heat all the time, and that heat must flow away. So the heater is the partner of charge.", "In symbols: ∇·(κ E) = ρ/ε₀ and ∇·h = s, so s, the heat made, stands where ρ/ε₀ stands."],
      sense: "Minus charge has a partner too: a place that swallows heat, such as melting ice.",
    },
    // Heat through an insulated wall is 60 watts. You double the thickness of the insulation.
    "1natekp": {
      idea: "walls", level: 1,
      typed: [
        { value: 120, why: "You multiplied by two. But a thicker wall holds more heat back, so the watts must go down.", mistake: "upside-down", work: ["60 × 2 = 120"] },
        { value: 15, why: "You divided by two twice, as if the square of the thickness counted. In a flat wall it is the thickness itself.", mistake: "wrong-power", work: ["60 / 4 = 15"] },
        { value: 60, why: "The thickness makes a difference. Nothing is lost inside the wall, that is true, but less gets into it.", mistake: "part-left-out", work: ["Still 60 W"] },
      ],
      solution: ["The heat is K A (T₁ − T₂) / d. Only d has changed.", "The same fall in temperature is now spread over twice the way. So the slope is half as steep.", "The flow goes with the slope, so it is halved too: 60 / 2 = 30 W."],
      sense: "Or as a circuit: twice the resistance at the same voltage gives half the current.",
    },
    // A pipe with a radius of 2 cm has insulation out to 4 cm and loses 30 watts per meter. You add more, out to 8 cm.
    "17ovl3m": {
      idea: "pipes", level: 2,
      typed: [
        { value: 10, why: "The insulation is three times as thick, and you divided by three. That would be right for a flat wall.", mistake: "flat-for-round", work: ["8 − 2 = 6 cm in place of 4 − 2 = 2 cm", "30 / 3 = 10"] },
        { value: 7.5, why: "You divided by four. But the loss does not go with the ratio of the radii, it goes with the logarithm of it.", mistake: "wrong-power", work: ["8 / 2 = 4", "30 / 4 = 7.5"] },
        { value: 60, why: "More insulation cannot let more heat out. The logarithm stands below the line.", mistake: "upside-down", work: ["30 × 2 = 60"] },
        { value: 30, why: "You looked at the new layer alone. From 4 to 8 cm the radius doubles once, just as before. But the heat must cross both layers, and that is two doublings.", mistake: "part-left-out", work: ["ln(8/4) = ln 2, so still 30"] },
      ],
      solution: ["The loss is 2π K L (T₁ − T₂) / ln(b/a). Only b has changed.", "From 2 to 4 cm the radius doubles once: ln 2 = 0.69. From 2 to 8 cm it doubles twice: ln 4 = 1.39.", "The logarithm is twice as large, so the loss is half: 30 / 2 = 15 W."],
      sense: "The rings from 4 to 8 cm hold back just as much as those from 2 to 4, though the layer is twice as thick. They are also twice as long.",
    },
    // Deep in the rock a small heater warms a place 2 m away by 3 °C. Now it lies 2 m below a surface that lets no heat out.
    vu33r1: {
      idea: "images", level: 1,
      typed: [
        { value: 3, why: "That is the heater alone, as in endless rock. The heat that cannot get out through the surface warms the ground as well.", mistake: "part-left-out", work: ["2 m away, so 3 °C"] },
        { value: 4.5, why: "You put the image twice as far away. It is 4 m from the heater, but only 2 m from the spot on the ground.", mistake: "sideways-for-straight", work: ["3 + 3 / 2 = 4.5"] },
        { value: 0, why: "That is what a surface held at a fixed temperature does. This one lets nothing through, so its image is an equal heater.", mistake: "image-sign", work: ["3 − 3 = 0"] },
        { value: 1.5, why: "The heat is not shared with the surface. What the surface holds back is added.", mistake: "upside-down", work: ["3 / 2 = 1.5"] },
      ],
      solution: ["Nothing may cross the surface. An equal heater, as far above the ground as the real one is below, brings that about.", "The spot is 2 m from the real heater, which gives 3 °C.", "It is 2 m from the image as well, which gives another 3 °C.", "Together 6 °C."],
      sense: "All the heat has to go down and to the sides. It has only half the space, so it warms that twice as much.",
    },
    // A rubber sheet is fixed to a bumpy frame, and nothing else touches it.
    wbsl3o: {
      idea: "sheet", level: 1, options: [{ mistake: "bump-by-itself", work: ["The frame decides the shape, so a wild frame can make any shape."] }, { mistake: "bump-by-itself" }, null],
      solution: ["Look only at the bottom of such a dimple. There the sheet rises on all sides.", "So the sheet around it pulls the lowest piece upward on every side.", "To hold it down, something would have to push down. Nothing touches it, so the dimple goes away.", "The shape of the frame was never used. So it is true for every frame."],
      sense: "In symbols ∇²u = 0: a bend upward in one direction must be paid for by a bend downward in the other. A saddle is allowed, a dimple is not.",
    },
    // Deep in cool rock lies a ball of rock that makes a little heat, evenly all through.
    n8it2j: {
      idea: "source-ball", level: 1,
      typed: [
        { value: 45, why: "You multiplied. The center is the warmest place, for all the heat flows away from it. So the edge must have less.", mistake: "upside-down", work: ["30 × 1.5 = 45"] },
        { value: 15, why: "The center is higher by half of what the edge has, and not by all of it.", mistake: "wrong-power", work: ["30 / 2 = 15"] },
        { value: 30, why: "Heat flows from the center to the edge, so there must be a fall between them.", mistake: "roles-mixed", work: ["Still 30 °C"] },
        { value: 10, why: "That is the fall from the center to the edge. The edge is still warmer than the rock far away.", mistake: "stopped-early", work: ["30 / 3 = 10"] },
      ],
      solution: ["It is the ball full of neutron sources with other names: heat for neutrons, warming for their number.", "Outside, the warming goes as 1/r. So at the edge it is the slope there times the radius.", "Inside, the slope shrinks evenly to zero in the center. On average it is half as steep, so the climb is half of what the edge has.", "The center has 1.5 times the warming of the edge: 30 / 1.5 = 20 °C."],
      sense: "The climb inside is 10 °C and the edge has 20 °C, one part and two parts. The size of the ball does not matter.",
    },
    // In this solution the flow looks just the same behind the ball as in front. Real rivers do push. What is wrong?
    "5uxa5e": {
      idea: "past-a-ball", level: 2, options: [null, { mistake: "conditions-unchecked", work: ["The result is wrong, so there must be a mistake in the calculation."] }, { mistake: "conditions-unchecked", work: ["One of the conditions must be broken. Perhaps it is the squeezing."] }],
      solution: ["Check the mathematics first. Far away the stream is even, at the ball nothing goes in, and it has no whirls and no sources. So the equation is solved rightly.", "Then the starting point must be at fault. Go through its conditions one by one.", "Squeezing: river water keeps its volume very well, so that is no problem.", "No whirls, sliding freely: here real water is different. It sticks to the stone, tears off behind it and whirls. So behind the stone the pressure is lower than in front, and the river pushes."],
      sense: "The swirls behind a stone in a brook are what the calculation left out. You can see them.",
    },
    // Each time you raise the lamps by half the space between the rows, the ripple gets about 23 times smaller.
    h575m0: {
      idea: "lamps", level: 1,
      typed: [
        { value: 46, why: "You added the two steps. But the second step begins with what the first has left, and divides that by 23 once more.", mistake: "same-amount-each-step", work: ["2 × 23 = 46"] },
        { value: 23, why: "That is one step, half a space. A whole space is two of them.", mistake: "stopped-early", work: ["One step: 23"] },
        { value: 92, why: "You doubled the height and took the square of two. The factor 23 itself has to be squared.", mistake: "wrong-power", work: ["2 × 2 × 23 = 92"] },
      ],
      solution: ["A whole space is two half spaces.", "After the first half a 23rd of the ripple is left.", "The second half leaves a 23rd of that. So the factors multiply: 23 × 23 = 529."],
      sense: "With e^(−2π h/b) and h = b it is e^(2π) = 535. The small difference comes from rounding 23.1 to 23.",
    },
    // Why do so many different things follow one equation?
    jmju1v: {
      idea: "partners", level: 2, options: [{ mistake: "same-stuff", work: ["They behave alike, so they must be alike inside."] }, null, { mistake: "same-stuff", work: ["The equation says more about physicists than about nature."] }],
      solution: ["Ask what was used to get the equation. Never what the thing is made of.", "Only this was used: there is a value at each point, it changes gently, and no direction is special.", "Then the simplest thing one can say about a point is how it compares with the average around it. A place without a source has that average.", "So many things end up with this rule, and they share nothing but this smoothness."],
      sense: "It also explains why the likeness may stop when one looks closely enough: from very near, neutrons, rubber and water are not smooth.",
    },
  },
};
