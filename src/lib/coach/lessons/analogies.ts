/** Heat, rubber sheets, neutrons, water and lamplight, all with the equations of electricity. */
import type { Random } from "../random";
import { area, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, many, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "roles-mixed", habit: "names", name: "Mixed up height, flow and source",
    thinking: "In daily life, how hot something is, how much heat comes off it, whether it makes heat and what it's made of all seem to go together. A stove that's on has all four at once. So it's easy to hand one of these parts to the wrong letter.",
    why: [
      "Take a potato out of the oven and put it next to a sleeping cat. The potato is at 90 °C and the cat at 38. Two hours later the potato is cold, while the cat is as warm as ever, because it keeps making heat. So the cat is a source, and the potato was only high up in the landscape.",
      "The units tell them apart too. Temperature comes in degrees, like a height. A flow comes in watts through each square meter, and a source in watts for each cubic meter. Three different units, so three different things.",
    ],
    fix: "For each thing, ask if it's the height, the flow, the source or the material in between. Then look for the partner that plays the same part.",
    always: "First name the part (height, flow, source or material), then name the partner.",
  },
  {
    id: "same-stuff", habit: "cause", name: "Same equation, so the same stuff",
    thinking: "Things that behave alike often are alike inside. If two loaves taste the same, they probably came from the same dough. So when heat and electricity obey one equation, it makes sense to look for some hidden stuff they share. And if there isn't any, it can look as if people arranged it that way.",
    why: [
      "Three apples and two apples make five, and three days and two days make five. But nobody thinks days are made of apples, because the rule is about counting and not about what you count.",
      "It's the same here. Rubber, neutrons and lamplight have nothing in common inside. What they share is plainer: a value at each point, no special direction, and nothing lost on the way. And that's also where the likeness ends. Two plus charges push each other apart, but two candles don't.",
    ],
    fix: "Carry over the landscape and the flow, because they follow from the two sentences. What something is made of, and what else it does, is a separate question.",
    always: "The same equation gives the same answers, not the same stuff.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the rule upside down",
    thinking: "You had the right numbers, but one of them went in the wrong way around. You divided where you should multiply, or you counted from the wrong end. With five letters in one formula that happens quickly.",
    why: [
      "Think of your bed. A thicker blanket lets less heat out, so the thickness has to go on the bottom of the fraction. If your formula says a thicker blanket leaves you colder, something is upside down.",
      "Or try an extreme case. A wall a kilometer thick lets almost nothing through, while a wall as thin as paper lets a lot through. If your rule says the opposite, turn it over.",
    ],
    fix: "Before you calculate, ask about each number: if this one grows, should the answer grow or shrink?",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "part-left-out", habit: "part", name: "Counted only one part",
    thinking: "One thing in the question stood out, and you worked with that. The other one was easy to miss because it's quiet, like a second layer, a second way out, a number in the middle of a sentence, or the image that stands for a surface.",
    why: [
      "A room loses heat through the wall and the window at the same time. If you count only the wall, your heating bill will tell you that something is missing.",
      "A closed surface is just as easy to overlook. The heat it holds in doesn't vanish. It turns back and warms the ground even more, so something has to stand for it in the sum, and that's what the image does.",
    ],
    fix: "List everything that takes part: each layer, each way out, each neighbor, each image. Then give every item its number.",
    always: "Write the whole list first, then check off every item.",
  },
  {
    id: "row-or-side", habit: "adding", name: "Mixed up in a row and side by side",
    thinking: "There are two layers or two ways out, so two numbers have to be added. You add something in both cases, so it looks like a detail whether that's the watts or the resistances.",
    why: [
      "Think of a crowd leaving a hall. If there are two doors side by side, twice as many people get out each minute, so the flows add. But if there are two doors one behind the other, nobody gets out faster. Everyone has to go through both, so the delays add.",
      "So a second layer in the way has to give you fewer watts, and a second window has to give you more. Check your result against that.",
    ],
    fix: "Follow one bit of heat. If it has to cross both, add the resistances. If it can take one or the other, add the watts.",
    always: "One behind the other, add resistances. Side by side, add flows.",
  },
  {
    id: "flat-for-round", habit: "limits", name: "Used the flat wall for something round",
    thinking: "In a flat wall every centimeter does the same work, and the slope is the same everywhere. That's true, and it's easy to use. Something round looks like a wall that somebody bent, so it seems like the same rule should work.",
    why: [
      "Cut an onion in half. The outer rings are much longer than the inner ones. In the same way, heat moving outward through a round layer finds more and more room, so a centimeter far out holds back less than one close in.",
      "Try it with numbers. From 1 to 2 cm the radius doubles, and ln 2 is 0.69. From 10 to 11 cm it grows by only a tenth, and ln 1.1 is 0.095. It's the same centimeter, but it does only a seventh of the work.",
    ],
    fix: "Around a pipe, use the ratio of the radii and its logarithm, ln(b/a). Only a thin layer on a thick pipe is nearly flat.",
    always: "If it's round, compare the radii and forget the centimeters.",
  },
  {
    id: "wrong-power", habit: "scaling", name: "Used the wrong power",
    thinking: "One thing can grow evenly with another, or with its square, or as one over the distance, or only with the logarithm. You used a rule you know well, but a different one holds here. “Twice as far, so twice as much” is the one we all write down without thinking.",
    why: [
      "Hold a lamp over a table, then raise it to twice the height. Its light now covers a patch twice as long and twice as wide, which is four times the area. So it's four times weaker, not twice.",
      "Around a long wire or pipe there's one less direction to spread in, so at twice the distance it's only half as strong. The field of a dipole gets eight times weaker. And a logarithm climbs as much from 1 to 2 as from 100 to 200. Each rule has its own factor.",
    ],
    fix: "Say which curve the rule follows: r, 1/r, 1/r², 1/r³ or ln. Then put in the factor.",
    always: "Find the power before you double anything.",
  },
  {
    id: "image-sign", habit: "direction", name: "Gave the image the wrong sign",
    thinking: "You used an image, and that's the right idea. But there are two kinds of surfaces, and each needs its own kind of image. Near metal the image is opposite, under a blanket it's equal, and it's easy to remember only one of the two.",
    why: [
      "Put yourself on the surface. An opposite image takes away exactly what the heater gives there, so the surface doesn't warm up at all. That fits a cover of melting ice, which stays at 0 °C. It can't fit a blanket, because holding heat back makes a place warmer.",
      "With an equal image, the heat coming up from the heater meets just as much coming down from the image. So nothing crosses the surface, and that's exactly what a blanket does.",
    ],
    fix: "First say what the surface does. If it holds a fixed value, the image is opposite. If it lets nothing cross, the image is equal.",
    always: "Fixed surface, opposite image. Closed surface, equal image.",
  },
  {
    id: "sideways-for-straight", habit: "names", name: "Took one distance for another",
    thinking: "There are several distances and directions in the picture: up and down, along the surface, and the straight line between two points. You used one of them where another one belonged. The one the rule needs often isn't given, so it's easy to overlook.",
    why: [
      "Stand on the ground directly above a buried heater. Along the ground you're 0 m away from it. If that were the distance that counts, the ground there would be infinitely hot.",
      "Now go 3 m to the side of a heater that's 4 m deep. It's 5 m away from your feet, not 3 or 4, because the straight line to it through the ground is slanted.",
    ],
    fix: "Draw the right triangle, with one side down, one along the surface, and the long slanted side. That slanted side is the r in the rules.",
    always: "Draw the triangle, and use its long side for r.",
  },
  {
    id: "bump-by-itself", habit: "everyday", name: "Thought a dent could stay by itself",
    thinking: "A dent in a car door stays, and nobody is holding it there. A hot spot in a pan lasts for a while too. So it seems possible to have a low spot in a sheet or a warm spot in a block, as long as the edges have the right shape.",
    why: [
      "A car door is stiff, but a stretched sheet isn't. Press your finger into a balloon or a trampoline and let go. The dent is gone right away, however small it was.",
      "At the bottom of a dent the sheet rises on all sides, so every side pulls up and nothing pulls down. It's the same with a hottest spot. Every neighbor is cooler, so heat runs out on every side, and without a heater it cools until it isn't the hottest anymore.",
    ],
    fix: "Look at the neighbors. Where there's no source, a point has the average value of what's around it, so it can't be above all of them or below all of them.",
    always: "No source, no peak and no pit. The extremes are at the edge.",
  },
  {
    id: "slope-for-bend", habit: "change", name: "Took the slope for the bend",
    thinking: "The sheet is steep there, so it seems like it should pull hard. It does, but on both sides of the piece. What moves the piece up or down is only what's left when you put the two sides together.",
    why: [
      "Think of a tug of war between two equal teams. The rope is pulled very hard, and yet the knot in the middle doesn't move. A sheet that's steep but straight is like that.",
      "Say each edge is pulled with 10 N and the slope is 0.05 at both. Then the right edge pulls up with 0.5 N, the left one pulls down with 0.5 N, and nothing is left. Only when the slopes are different, like 0.05 and 0.06, is there something left over, here 0.1 N.",
    ],
    fix: "Work out the upward part at each edge, then take the difference. Only the difference counts.",
    always: "Slope pulls on both sides, and only a change of slope leaves something over.",
  },
  {
    id: "outside-rule-inside", habit: "limits", name: "Used the outside rule inside",
    thinking: "Outside a ball, everything looks as if it came from a single point at the center. That's an easy rule to remember, so it's a short step to using it inside as well. But in there, some of the sources are farther out than you are.",
    why: [
      "Go to the exact center. A 1/r² rule would make the flow infinitely strong there. But at the center every direction is the same, so which way would it flow? It has to be zero.",
      "Inside, only what's closer to the center than you are counts. At half the radius that's an eighth of the ball, since ½ × ½ × ½ is an eighth, and it has a quarter of the area to cross. So the flow there is half as strong as at the edge.",
    ],
    fix: "First ask if you're inside or outside the ball. Inside, count only the sources that are closer to the center than you are.",
    always: "Decide if you're inside or outside before you pick a formula.",
  },
  {
    id: "obstacle-slows", habit: "everyday", name: "Thought an obstacle slows everything down",
    thinking: "A stone in a stream is in the way, and things in the way slow you down. Right in front of it the water really does come to a stop. So it seems like the whole stream near the stone should be slower.",
    why: [
      "Put your thumb over half the end of a garden hose. The water speeds up, because nearly as much has to get out each second through less room.",
      "A stone takes away room too. The water it blocks has to squeeze past at the sides, along with the water that was already there. You know this from the wind, which blows hardest at the corner of a tall building.",
    ],
    fix: "Ask how much room is left for the same amount. Less room means more speed. The stream stands still only at the very front and the very back.",
    always: "The same flow through less room goes faster.",
  },
  {
    id: "conditions-unchecked", habit: "limits", name: "Didn't check the conditions",
    thinking: "The rule is right and has worked well so far, so it seems like it should hold everywhere. And if nature disagrees, it seems like somebody must have made a mistake in the math. The small words that come with a rule, like steady, smooth or without whirls, are easy to read past.",
    why: [
      "A bread recipe can be perfectly good, but if you use salt instead of flour you won't get bread. The mistake isn't in the recipe.",
      "The stream past a ball was worked out for a liquid that doesn't stick and doesn't whirl. Stir a cup of tea with some leaves in it, and right at the wall of the cup the leaves hardly move, because real tea sticks. So the answer is right, but for a liquid nobody can pour.",
    ],
    fix: "When an answer and nature disagree, don't start with the algebra. Go through the list of what was assumed, and ask if each thing is true here.",
    always: "Whenever you say the rule, say its conditions too.",
  },
  {
    id: "same-amount-each-step", habit: "scaling", name: "Added where every step multiplies",
    thinking: "Every step does the same thing, so two steps should do twice as much. That's right for stairs and for wages. But here the thing that's the same in each step is a factor, not an amount.",
    why: [
      "Fold a sheet of paper a few times. One fold makes 2 layers, two folds make 4, and three folds make 8, not 6, because each fold doubles what's already there.",
      "The ripple under the lamps works like that, except that it shrinks. One step leaves a 23rd of it. The next step leaves a 23rd of that, which is one part in 529, not one in 46.",
    ],
    fix: "When equal steps give equal factors, multiply the factors. After n steps you have the factor to the power n.",
    always: "Equal steps give equal factors, so multiply, don't add.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is right, and you need it. But it's a number from partway through, and it feels like the answer because it took some work to get there.",
    why: [
      "The unit often gives it away. A resistance in degrees for each watt isn't a heat in watts yet. And ln 3 = 1.10 is a plain number, not a temperature.",
      "Sometimes even the unit is right and it's still something else, like the loss from one meter instead of ten, or the part of the temperature that's been lost instead of the part that's left.",
    ],
    fix: "Before you answer, say what your number is, with its unit. Then compare it with the last sentence of the question.",
    always: "Name your number and its unit, then read the question again.",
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
const PARTS = ["the height of the landscape", "what flows", "a source, where the flow starts", "a number for the material, which goes in front of the slope"];
const CAST: readonly (readonly [string, readonly [string, string, string, string]])[] = [
  ["electricity", ["the voltage φ", "κ E", "the electric charge", "the dielectric constant κ"]],
  ["heat", ["the temperature", "the heat that crosses each square meter", "a heater", "the conductivity K"]],
  ["neutrons in graphite", ["the number of neutrons in each cubic meter", "the neutrons that cross each square meter", "a sample that sends out new neutrons", "the number D that says how easily they spread"]],
  ["rainwater creeping through sand", ["the pressure of the water", "the water that crosses each square meter", "a leaking pipe in the sand", "the number that says how easily the sand lets water through"]],
];
const FORMULAS = [
  { shape: "a point charge q in a material", electric: "φ = q / (4π κ ε₀ r)", heat: ["a small heater that gives off H watts, buried deep in the ground", "T = H / (4π K r)", "T = H K / (4π r)", "T = H / (4π K r²)"], neutrons: ["a tiny sample that sends out M neutrons each second into a large block", "N = M / (4π D r)", "N = M D / (4π r)", "N = M / (4π D r²)"], better: "If a material lets things flow easily, a gentler slope is enough, so the landscape is lower. That means the number for the material belongs on the bottom.", power: "1/r² is how the flow thins out. The height of the landscape falls off as 1/r." },
  { shape: "two wide plates with an insulator between them", electric: "Q/ε₀ = κ A V / d", heat: ["a flat wall of thickness d", "H = K A (T₁ − T₂) / d", "H = A (T₁ − T₂) / (K d)", "H = K A (T₁ − T₂) / d²"], neutrons: ["a flat slab of graphite of thickness d", "M = D A (N₁ − N₂) / d", "M = A (N₁ − N₂) / (D d)", "M = D A (N₁ − N₂) / d²"], better: "A material that lets things through easily has to let more through, so its number belongs on top.", power: "Twice the thickness gives half the slope, and so half the flow. With d² you'd get a quarter." },
  { shape: "a cable, with a round wire of radius a in a round shield of radius b,", electric: "Q/ε₀ = 2π κ L V / ln(b/a)", heat: ["a hot pipe in a round layer of insulation", "H = 2π K L (T₁ − T₂) / ln(b/a)", "H = 2π K L (T₁ − T₂) × ln(b/a)", "H = 2π K L (T₁ − T₂) × (a/b)"], neutrons: ["a thin tube full of sources along the middle of a round column of graphite", "M = 2π D L (N₁ − N₂) / ln(b/a)", "M = 2π D L (N₁ − N₂) × ln(b/a)", "M = 2π D L (N₁ − N₂) × (a/b)"], better: "A thicker round layer lets less through, so the logarithm, which grows with b, has to go on the bottom.", power: "As you go outward through a round layer the slope goes as 1/r, and that adds up to the logarithm of b/a, not to b/a itself." },
] as const;

const dictionaryCases = fromCases({
  1: [
    (r) => {
      const [one, two] = r.some(CAST, 2), part = r.int(0, 3) as Part, others = r.some(([0, 1, 2, 3] as Part[]).filter((p) => p !== part), 3);
      return {
        question: `The same two sentences hold for ${one[0]} and for ${two[0]}: something flows downhill, and nothing is lost on the way. For ${one[0]}, one of the parts is played by ${one[1][part]}. What plays the same part for ${two[0]}?`,
        right: [capital(two[1][part]), `Each of them is ${PARTS[part]}.`],
        wrong: others.map((p) => [capital(two[1][p]), `That's ${PARTS[p]}. It goes with ${one[1][p]}.`, "roles-mixed"]),
        solution: [`First ask which part is played by ${one[1][part]}. It's ${PARTS[part]}.`, `Now find the same part on the other side. For ${two[0]}, that's ${two[1][part]}.`],
        sense: "Read both sentences aloud with the new names. If they still make sense, you have the right partner.",
        because: `Write both lists in the order height, flow, source, material. Then ${one[1][part]} and ${two[1][part]} are in the same place on both.`,
      };
    },
    (r) => {
      const [source, does] = r.pick([["A sleeping cat", "Its body turns food into heat all night"], ["A light bulb that's on", "The current keeps making new heat in it"], ["A rotting compost heap", "Tiny living things in it keep making new heat"], ["A phone that's charging", "The current keeps making new heat in it"], ["A lump of ore with uranium in it", "Its atoms keep decaying, and each one that does gives off heat"]] as const);
      const hot = r.pick(["A brick in the middle of a warm wall that's been at the same temperature for days", "A stone in a sauna that's been as hot as the air around it for hours", "A spoon that's been in a pot of hot soup for a long time", "The warm air in the middle of a closed room that nobody heats"]);
      const cover = r.pick(["A thick wool blanket", "A sheet of foam", "A layer of cork", "A coat of straw"]);
      return {
        question: "Electric field lines begin on plus charge. Which of these acts like plus charge when it comes to heat?",
        right: [source, `${does}, so a flow of heat starts there.`],
        wrong: [[hot, "It's warm, but it makes no heat, so as much flows out of it as flows in. That's like a place at a high voltage with no charge on it.", "roles-mixed"], [cover, "That's only a material that heat has trouble getting through. It goes with a small κ, not with a charge.", "roles-mixed"]],
        solution: ["Field lines begin on plus charge, so look for the place where a flow of heat begins.", `${source}: ${does.charAt(0).toLowerCase()}${does.slice(1)}. That new heat has to flow away.`],
        sense: "Don't ask how warm a thing is. Ask if it would stay warm by itself in a cold room.",
        because: "Put each of the three alone in a cold box and come back the next day. Only one of them has kept its box warm.",
      };
    },
    (r) => {
      const [sink, does] = r.pick([["A block of melting ice", "It keeps taking in heat while it melts"], ["The cold coil inside a freezer", "The fluid in it takes in heat and carries it off"], ["A pipe with cold water running through it", "The water takes in heat and carries it away"], ["A wet towel that's drying", "The water keeps taking in heat as it turns into vapor"]] as const);
      const cold = r.pick(["A stone that's long been as cold as the cellar around it", "A coin that's been lying in the snow for days", "The cold air in a closed cellar, which hasn't changed for weeks"]);
      const cover = r.pick(["A thick layer of straw", "A sheet of foam", "A wool blanket"]);
      return {
        question: "Electric field lines end on minus charge. Which of these acts like minus charge when it comes to heat?",
        right: [sink, `${does}, so the flow of heat ends there.`],
        wrong: [[cold, "It's cold, but it isn't taking in heat anymore. As much flows out as flows in, so it's only a low place in the landscape.", "roles-mixed"], [cover, "That holds heat back. It's a material with a small K, like a small κ, and no flow ends there.", "roles-mixed"]],
        solution: ["Field lines end on minus charge, so look for a place where heat flows in and doesn't come out again.", `${sink}: ${does.charAt(0).toLowerCase()}${does.slice(1)}. The flow ends there.`],
        sense: "Something that absorbs heat stays cold even in a warm room, for as long as it keeps absorbing.",
        because: "Draw a closed surface around each of the three. For only one of them does more heat go in than come out, hour after hour.",
      };
    },
  ],
  2: [
    (r) => {
      const f = r.pick(FORMULAS), kind = r.pick(["heat", "neutrons"] as const), [what, right, turned, power] = f[kind];
      return {
        question: `For ${f.shape} we know that ${f.electric}. What's the formula for ${what}?`,
        right: [right, kind === "heat" ? "We swapped each letter for its partner: temperature for voltage, watts for Q/ε₀, and K for κ." : "We swapped each letter for its partner: N for voltage, neutrons each second for Q/ε₀, and D for κ."],
        wrong: [[turned, f.better, "upside-down"], [power, f.power, "wrong-power"]],
        solution: [`Start with the formula we know: ${f.electric}. The charge over ε₀ is everything that starts at the source.`, kind === "heat" ? "Its partner is H, the heat made each second. The voltage becomes a temperature, and κ becomes K." : "Its partner is M, the neutrons sent out each second. The voltage becomes the number N in each cubic meter, and κ becomes D.", `Everything else is geometry and stays the way it is: ${right}.`],
        sense: "Lengths and radii keep their names, because the shape is the same in both problems.",
        because: "Double one letter at a time, here and in the electric formula. Only this one changes by the same factor every time.",
      };
    },
    (r) => {
      const [story, wall] = r.pick([["A stove was lit five minutes ago in an ice-cold hut with thick stone walls", "stone"], ["The sun has just come out and is shining on a thick concrete roof", "concrete"], ["Hot water was let into a cold pipe a moment ago, and the pipe has thick insulation", "insulation"], ["A fire broke out on one side of a thick brick wall one minute ago", "bricks"]] as const);
      return {
        question: `${story}. You know the temperatures on both sides at this moment. Does the formula for steady flow tell you how much heat comes out on the far side?`,
        right: ["No, some of the heat is still staying behind on the way", "The second sentence says that nothing stays behind, and that's true only once nothing is warming up anymore."],
        wrong: [["Yes, a formula holds at every moment", "It holds under its condition, which is that no temperature is changing anymore.", "conditions-unchecked"], ["Yes, what goes in on one side comes out on the other", `The ${wall} in between ${wall === "bricks" ? "take" : "takes"} a share, because ${wall === "bricks" ? "they have" : "it has"} to warm up first.`, "part-left-out"]],
        solution: ["The likeness with static electricity needs both sentences: it flows downhill, and nothing stays behind on the way.", `Here the ${wall} ${wall === "bricks" ? "are" : "is"} still cold inside, so the first heat to arrive gets used up warming the first few centimeters.`, "So more goes in than comes out. The steady formula works only later, when all the temperatures have settled."],
        sense: "You may know this from an old stone house, where it takes a day for the walls to warm up.",
        because: "Put your hand on the far side. It's still cold there, so hardly any heat can have come through, whatever the formula says.",
      };
    },
    (r) => {
      const shape = r.pick(["a bent metal spoon", "a metal star", "a metal ring", "a metal hook", "a key", "a hollow metal cube"]), at = r.pick(["100 volts", "12 volts", "230 volts", "50 volts"]);
      return {
        question: `Somebody has worked out the voltage all around ${shape} that's held at ${at}. Which heat problem does that solve as well?`,
        right: ["The temperature around the same shape when it's held at one temperature", "Metal has one voltage all over its surface, and the partner of that is one temperature all over the surface."],
        wrong: [["The temperature around the same shape when it gives off equal heat everywhere", "That would be a surface with the same charge everywhere. On metal the charge crowds at the tips, and only the voltage is the same all over.", "roles-mixed"], ["The temperature around the same shape when it lets no heat in or out", "That's a different condition at the surface. Field lines do end on metal, so heat has to be able to enter or leave.", "conditions-unchecked"]],
        solution: ["In the space around the shape the equation is the same for both, so everything depends on the edges.", `The surface of the metal is at one voltage, here ${at}.`, "Voltage goes with temperature, so the shape must have one temperature all over, as if it were copper with hot water inside."],
        sense: "Most of the heat then leaves at the tips and corners, just as the charge crowds there.",
        because: "One equation with the same values on all the edges has only one answer. The other two problems have different edges, so they have different answers.",
      };
    },
  ],
  3: [
    (r) => {
      const [two, pair] = r.pick([["Two small heaters lie side by side in the ground", "heaters"], ["Two neutron sources lie side by side in a block of graphite", "sources"], ["Two candles stand side by side in still air", "candles"]] as const);
      return {
        question: `Two plus charges side by side push each other apart. ${two}, and they play the part of the charges. Do they push each other apart as well?`,
        right: ["No, the likeness says nothing about forces", "It covers the landscape and the flow. The force on a charge, q E, is a separate law of electricity, and it isn't in the two sentences they share."],
        wrong: [[`Yes, because the ${pair} obey the same equation`, "The equation tells you how the landscape looks. That the landscape also pushes on a source is something extra, and here it's true only for charges.", "same-stuff"], ["Yes, but too weakly to notice", "It isn't a weak effect. Nothing in the two sentences says anything about a push.", "same-stuff"]],
        solution: ["Write down what's alike: something flows downhill, and it starts only at the sources.", "Those two sentences give you the whole landscape around the sources, but nothing else.", "That a charge is pushed along the field is a separate law, F = q E. It has no partner here, so there's no reason to expect a push."],
        sense: "Two heaters on a shelf stay where you put them.",
        because: `Put one of the ${pair} on wheels, and it still doesn't roll away from the other.`,
      };
    },
    (r) => {
      const [a, b] = r.some(["smoke spreading in still air", "water creeping through sand", "salt wandering through still water", "current in a thick block of carbon", "moisture creeping through a wooden beam"], 2), who = r.pick(PEOPLE);
      return {
        question: `${who} finds that ${a} and ${b} follow the very same equation once everything is steady. What can ${who} conclude?`,
        right: ["A solution for one also works for the other", "The same equation with the same edges has the same solution, and only the names change. That's all you can conclude, but it's a lot."],
        wrong: [["Deep down, both are made of the same stuff", "The equation never asked what they're made of. It's only about a smooth quantity with no special direction.", "same-stuff"], ["The same force must drive both of them", "One might be driven by pressure and the other by random wandering. Different causes can lead to the same equation.", "same-stuff"]],
        solution: ["Ask what goes into an equation like this: a value at each point, a flow that goes with the slope, and nothing lost on the way.", "Nearly everything that's smooth and has no special direction fits, whatever it's made of.", "So you learn nothing about the stuff, but you can use every solution twice."],
        sense: "Engineers once used this to find out how water flows under a dam, with a sheet of conducting paper, a battery and a voltmeter.",
        because: "If the equation told us the stuff, a rubber sheet would have to be made of electricity, because it follows the same equation too.",
      };
    },
    (r) => {
      const [story, lost] = r.pick([["Neutrons spread through water, and the nuclei in the water absorb quite a few of them", "neutrons"], ["Neutrons spread through graphite with a little boron in it, and the boron absorbs many of them", "neutrons"], ["A smell spreads through a room, and the curtains and carpets soak some of it up", "scent"], ["A gas that slowly breaks down by itself spreads from a leak through still air", "gas"]] as const);
      return {
        question: `${story}. Which of the two sentences behind the likeness with electricity no longer holds?`,
        right: ["Nothing is lost on the way", `We lose some of the ${lost} on the way, far from any source, so the equation gets an extra term.`],
        wrong: [["It flows downhill", `The ${lost} still ${lost === "neutrons" ? "go" : "goes"} from crowded places to emptier ones. That part stays true.`, "roles-mixed"], ["Neither, both hold for everything that spreads", "They're conditions, and conditions can fail. Here the second one does, because something goes missing on the way.", "conditions-unchecked"]],
        solution: ["Take the two sentences one at a time: it flows downhill, and nothing is lost on the way.", "The first one still works. The flow goes from crowded places to emptier ones, and it's stronger where the slope is steeper.", "But the second one fails, because a little goes missing in every box on the way. So less flows out of a box than in, and the equation needs one more term."],
        sense: "The amount then falls off faster than 1/r, because there's less and less left to go on.",
        because: "Count what crosses a large sphere around the source each second. It's less than the source gives off, and that could never happen to field lines in empty space.",
      };
    },
    (r) => {
      const free = 2.5, near = r.pick([1, 2, 3, 4, 5]), who = r.pick(PEOPLE);
      return {
        question: `In a block of graphite a slow neutron flies about ${free} cm between two hits. ${who} wants to use the rule "the flow goes with the slope" to find out what happens ${near} mm from a tiny source. Does that work?`,
        right: ["No, most neutrons haven't hit anything yet", "Over such a short distance most of them fly straight. The rule comes from many hits, so closer than the distance between two hits there's no wandering, and no slope to follow."],
        wrong: [["Yes, the equation holds at every point", "It's written for points, but it's true only for averages over many hits.", "conditions-unchecked"], ["Yes, but it takes a larger D", "D already contains the speed and the distance between hits. No value of D turns a straight flight into wandering.", "conditions-unchecked"]],
        solution: ["Where does the rule come from? Neutrons get knocked around many times, and more of them wander out of a crowded place than into it.", `That takes many hits, and there's only one about every ${free} cm.`, `At ${near} mm hardly any of them has hit anything, so they fly straight out like light from a lamp. The rule starts to work only after several hits, ten centimeters away or more.`],
        sense: "A picture on a screen looks smooth from far away and turns into dots up close. It's the same with this rule.",
        because: "Near the source all the neutrons move outward and none come back. When neutrons wander, nearly as many come back as go out, so this is a different kind of motion.",
      };
    },
    (r) => {
      const [right, wrong, why] = r.pick([["Two long parallel wires, seen from their end", "Two small charged balls", "Balls have a third direction to spread into, and the sheet doesn't."], ["A long round cable, cut across", "A round metal ball in a hollow metal ball", "Around a ball the voltage goes as 1/r, but a sheet around a post falls off like a logarithm."], ["The long deflecting plates of an electron tube, seen from the end", "A single charged point", "Around a point the voltage goes as 1/r, but a sheet pushed up by a thin rod falls off like a logarithm."]] as const), who = r.pick(PEOPLE);
      return {
        question: `${who} stretches a rubber sheet over a frame and pushes rods up from below to imitate voltages. For which of these does the height of the sheet give the right voltage?`,
        right: [right, "It's the same all along its length, so one flat slice through it shows you everything."],
        wrong: [[wrong, why, "conditions-unchecked"], ["Both, because the equation is the same", "The equation is the same, but a sheet spreads out in only two directions. So it works only for things that don't change along the third.", "conditions-unchecked"]],
        solution: ["The sheet has a height at each place on a flat surface, so it knows two directions and no third one.", "That's fine for things that look the same all along the third direction, like long wires, pipes and long plates.", `So this is the one that fits: ${right.charAt(0).toLowerCase()}${right.slice(1)}.`],
        sense: "Think of slicing a long sausage. Every slice looks the same, so one is enough.",
        because: "Follow the flow outward. On the sheet it spreads over a circle, which grows with r, but around a ball it spreads over a sphere, which grows with r². Only long things can match the circle.",
      };
    },
  ],
});
/** One spot between two shapes: the same share of the way up, whatever the landscape is made of. */
const sameShare = (r: Random): Made => {
  const v = r.pick([15, 20, 30, 35, 40, 60, 65, 70, 80]), cold = r.pick([5, 10, 15, 20]), rise = r.pick([20, 40, 60, 80]), hot = cold + rise, up = (v / 100) * rise, t = cold + up, who = r.pick(PEOPLE);
  return orChoose(r, {
    question: `${who} puts two metal shapes into a glass tank full of water. One is held at 0 volts and the other at 100, and at a certain spot between them the voltage is ${v} volts. A second tank of the same size is filled with sand and wrapped so that no heat gets out. It has two shapes just like the first ones in the same places, one kept at ${cold} °C and the other at ${hot} °C. How warm is the same spot in the sand once things are steady?`,
    right: { value: t, why: `The spot is ${v}% of the way up from the low shape to the high one, in voltage and in temperature. ${v}% of ${rise} degrees is ${num(up)}, and ${cold} + ${num(up)} = ${num(t)} °C.` },
    wrong: [
      slip((v / 100) * hot, `You took ${v}% of ${hot}. But the low shape isn't at zero here, so from ${cold} to ${hot} there are only ${rise} degrees to climb.`, "part-left-out", `${v}% of ${hot} is ${num((v / 100) * hot)}`),
      slip(up, `That's how much warmer the spot is than the cold shape. The cold shape itself is already at ${cold} °C.`, "stopped-early", `${v}% of ${rise} is ${num(up)}`),
      slip((cold + hot) / 2, "That's the middle between the two temperatures. It would be right only for a spot at 50 volts.", "part-left-out", `(${cold} + ${hot}) / 2 = ${num((cold + hot) / 2)}`),
      slip(hot - up, `You went ${v}% down from the hot shape, but the volts were counted up from the low one.`, "upside-down", `${hot} − ${num(up)} = ${num(hot - up)}`),
    ],
    typed: { unit: "°C", hint: "How far up is the spot on the way from the low shape to the high one? The share is the same for the temperature." },
    solution: ["The shapes, their places and the equation are all the same. So the landscape has the same form too, only with other heights.", `At this spot the voltage has climbed ${v}% of the way from the low shape to the high one.`, `The temperature climbs by the same share. From ${cold} to ${hot} is ${rise} degrees, and ${v}% of that is ${num(up)}.`, `So the spot is at ${cold} + ${num(up)} = ${num(t)} °C.`],
    sense: `It's between ${cold} and ${hot}, as it has to be. Without a source in the sand, no place in between can be hotter or colder than both shapes.`,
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
const CONDITIONS = ["No whirls", "The stream can't be squeezed", "Nothing flows into the ball", "The stream slides along the ball without sticking"];
const MOVERS = [["A swimmer", "holds on to a rope in a river", "water"], ["A cyclist", "rides on a day without wind", "air"], ["An angler", "stands hip-deep in a stream", "water"], ["A child", "holds a balloon on a string in the wind", "air"], ["A diver", "clings to a rock in a current", "water"]] as const;
const streamCases = fromCases({
  1: [
    (r) => {
      const [story, broken, shows] = r.pick([
        ["Behind a bridge pier the river is full of swirls that drift downstream", 0, "that the water goes around in circles"], ["Behind a rock in a brook a leaf keeps turning around on the same spot", 0, "that the water goes around in circles"],
        ["A ball flies through the air at nearly the speed of sound, and the air in front of it is packed together", 1, "that the air gets denser"], ["A blast wave runs past a round tank, and for a moment the air there is much denser than before", 1, "that the air gets denser"],
        ["Water streams past a ball of sponge, and some of it soaks in", 2, "that some of the water goes in"], ["A round ball of wire mesh hangs in a stream, and some of the water goes straight through it", 2, "that some of the water goes in"],
        ["Honey creeps past a marble, and right at the glass it doesn't move at all", 3, "that the honey sticks to the surface"], ["A fan has been turning for weeks, but there's still dust on its blades, because right at the blade the air moves along with it", 3, "that the air sticks to the surface"],
      ] as const);
      return {
        question: `${story}. The calculation for a stream past a ball rests on four conditions. Which one is clearly broken here?`,
        right: [CONDITIONS[broken], `The story shows ${shows}, and that's exactly what this condition rules out.`],
        wrong: ([0, 1, 2, 3] as const).filter((i) => i !== broken).map((i) => [CONDITIONS[i], `Nothing in the story goes against this one. What it shows is ${shows}.`, "conditions-unchecked"]),
        solution: ["Go through the list: no whirls, no squeezing, nothing goes in, and it slides along freely.", `The story shows ${shows}. So this is the broken condition: ${CONDITIONS[broken].charAt(0).toLowerCase()}${CONDITIONS[broken].slice(1)}.`],
        sense: "One broken condition is enough to spoil the answer, at least in the places where it's broken.",
        because: `Take that one thing out of the story, and everything else in it could happen in the ideal stream too. So only one condition is in question: ${CONDITIONS[broken].toLowerCase()}.`,
      };
    },
    (r) => {
      const [stream, ball] = r.pick([["A slow river", "a round stone"], ["A gentle wind", "a round balloon"], ["A steady current in the sea", "a round buoy under water"], ["A slow stream of air", "a tennis ball on a thin thread"]] as const);
      return {
        question: `${stream} streams smoothly past ${ball}. Ignore whirls and sticking. Where near the ball is it slower than far away, and where is it faster?`.replace("river streams", "river flows").replace("stream of air streams", "stream of air flows").replace("current in the sea streams", "current in the sea flows").replace("wind streams", "wind blows"),
        right: ["Slower in front and behind, faster at the sides", "It has to turn aside in front, and at the sides more has to get through less room."],
        wrong: [["Slower everywhere around the ball", "In front, yes. But whatever gets held up there has to get past at the sides, so it goes faster there.", "obstacle-slows"], ["The same speed everywhere, because nothing gets lost", "It's true that nothing gets lost, and that's exactly why it has to be faster at the sides. The ball has taken away some of the room.", "part-left-out"]],
        solution: ["In front, the stream runs straight at the ball and has to turn aside. At the very front it stands still, and at the very back too.", "At the sides the ball takes away room. The same amount still has to get through each second, so it runs faster, up to 1.5 times as fast."],
        sense: "You can feel it at the corners of a tall building on a windy day.",
        because: "Picture a plane across the stream, through the middle of the ball. As much has to cross it as without the ball, but there's less open area to do it in.",
      };
    },
  ],
  2: [
    (r) => {
      const [who, does, what] = r.pick(MOVERS);
      return {
        question: `The calculation says that a smooth stream doesn't push a ball along at all. ${who} ${does} and clearly feels a push from the ${what}. What does that tell you?`,
        right: [`Real ${what} breaks a condition of the calculation`, `Real ${what} sticks to the body and leaves whirls behind it, and the calculation assumed that neither happens.`],
        wrong: [["Somebody made a mistake in solving the equation", "The answer meets every condition that was set. It's the conditions that don't fit.", "conditions-unchecked"], [`Equations like this don't apply to ${what} at all`, "They do, wherever the conditions hold. In front of the body, a little away from its surface, the answer is very good.", "conditions-unchecked"]],
        solution: ["The solution was checked: an even stream far away, nothing going into the ball, no whirls, no sources. So the math is fine.", "When correct math gives a wrong result, something we assumed at the start doesn't fit.", `Real ${what} sticks to the surface. That slow layer tears off behind the body and whirls, so the pressure behind is lower than in front.`],
        sense: "You can easily see the swirls behind a bridge pier. They're what the calculation left out.",
        because: "Make the body long and tapered, so that hardly any whirls form, and most of the push goes away. So it's the whirls that make the difference.",
      };
    },
    (r) => {
      const [stream, ball] = r.pick([["water", "a ball"], ["air", "a round balloon"], ["water", "a round stone"], ["air", "a ball on a thread"]] as const);
      return {
        question: `In the ideal case, without whirls or sticking, ${stream} doesn't push ${ball} along at all, even though it streams past the whole time. Why not?`,
        right: ["It presses equally hard in front and behind", "The stream closes up behind the ball just as it parted in front. The two are mirror images, so the pressures are too, and they cancel."],
        wrong: [["It always turns away before it touches the ball", "It runs right along the surface. It does press on the ball, but equally hard from both sides.", "conditions-unchecked"], ["It's slowed down evenly all around the ball", "It isn't slower all around. At the sides it's one and a half times as fast.", "obstacle-slows"]],
        solution: ["Near the ball the speed is v₀ cos θ (1 − a³/r³) away from the center and v₀ sin θ (1 + a³/(2r³)) around it.", "Swap front and back, and both keep the same size. So the pressures in front and behind are equal, place by place.", "The pushes from the two sides cancel, and nothing is left to carry the ball along."],
        sense: "This bothered people in the 1700s, because every boatman knew better. The missing piece was that real water sticks.",
        because: "Compare the stream's speed before it reaches the ball and after it has passed. In the ideal case it leaves as fast as it came, so it hasn't given anything to the ball.",
      };
    },
    (r) => {
      const [stream, ball] = r.pick([["a river", "a round boulder"], ["the wind", "a round water tower"], ["a brook", "a round stone"], ["a current in the sea", "a round buoy"]] as const);
      return {
        question: `Where does the ideal answer describe ${stream} around ${ball} quite well, even though real streams stick and whirl?`,
        right: ["In front of it, a little away from the surface", "The layer that sticks is thin there, and the whirls form only behind. At the sides, outside the thin layer, it's good as well."],
        wrong: [["Right at its surface, all the way around it", "That's where it fails most clearly. The ideal stream slides along at up to 1.5 times the speed, while the real one stands still.", "conditions-unchecked"], ["Behind it, where the stream closes again", "Behind it a real stream doesn't close smoothly. It tears off and swirls.", "conditions-unchecked"]],
        solution: ["At each place, ask if the conditions hold: no whirls, no sticking.", "Right at the surface the real stream sticks. Behind the body, the slow layer has torn off and whirls.", "In front, and at the sides outside a thin layer, neither one matters yet. That's where the ideal answer is good."],
        sense: "Airplanes are designed this way, with the ideal flow outside and a thin sticky layer that's worked out separately.",
        because: "Let some dye or smoke into the stream far ahead. Its lines part in front just as the calculation says, and they get muddled only after they've passed the middle.",
      };
    },
  ],
  3: [
    (r) => {
      const [block, hole] = r.pick([["a block of steel", "a round bubble of gas"], ["a wall of concrete", "a ball of foam"], ["a block of glass", "a round bubble of air"], ["a very thick plate of ice", "a round hollow filled with air"]] as const);
      return {
        question: `Heat streams evenly through ${block} and meets ${hole}, which lets practically no heat through. The formula is the same as for the ideal stream of water past a ball. For real water it fails behind the ball. Does it work for the heat?`,
        right: ["Yes, heat meets all the conditions of the formula", "Heat always flows down the slope of the temperature, so it can't whirl. And there's no layer that sticks and tears off."],
        wrong: [["No, the same equation must fail in the same place", "The equation didn't fail. For water a condition did, and for heat that condition holds.", "conditions-unchecked"], ["No, behind the hole the heat whirls, just like water", "That borrows something from water that isn't in the equation. A flow that goes with a slope has no whirls at all.", "same-stuff"]],
        solution: ["In a river, the condition of no whirls is broken behind the ball. That's why the formula fails there.", "The flow of heat is always K times the slope of the temperature, and a flow that follows a slope never goes around in circles.", "Nothing enters the hole, nothing is made on the way, and far away the flow is even. So all the conditions hold here, and the answer is right both in front and behind."],
        sense: "So right behind the hole the flow of heat is zero, just as in front. The hole casts a kind of shadow, but a short one.",
        because: "If heat went around in a circle, it would run downhill the whole way and still end up at the height where it started. That can't happen.",
      };
    },
    (r) => {
      const [body, other] = r.pick([["A trout", "a ball of the same width"], ["The strut of an old airplane, shaped like a long teardrop,", "a round rod of the same width"], ["A submarine", "a ball of the same width"], ["A penguin", "a ball of the same width"]] as const);
      return {
        question: `${body} is pushed back far less by the real stream than ${other}, even though it has much more surface. What does the calculation for the ideal stream have to do with that?`,
        right: ["Past the long body the real stream comes closer to the ideal one", "Behind the long, tapered body the stream closes with hardly any whirls. In the ideal stream there's no push at all, so the better its conditions hold, the smaller the push."],
        wrong: [["Nothing, since the ideal stream doesn't exist", "It doesn't exist, but you can get close to it. The conditions tell you what to avoid, and that's whirls.", "conditions-unchecked"], ["The long body slows the stream less, because it's less in the way", "Both are equally wide, so they're equally in the way. What's different is how the stream closes behind them.", "obstacle-slows"]],
        solution: ["In the ideal stream nothing gets pushed, whatever its shape, because the stream closes smoothly behind every body.", "A real stream sticks, and behind a blunt body it tears off and leaves a wide, swirling wake.", "If the body gets thinner slowly, the stream can follow the surface all the way to the end. Then there are few whirls, and the push is small."],
        sense: "So the back of a body matters more than its front. Fast fish are round in front and pointed behind.",
        because: "Look at the wake. The energy in its whirls has to come from somewhere, and it comes from the push. A small wake means a small push.",
      };
    },
    (r) => {
      const [body, stream] = r.pick([["a ball", "water"], ["a round stone", "a river"], ["a balloon", "air"], ["a round buoy", "sea water"], ["a pearl", "water"]] as const), who = r.pick(PEOPLE);
      return {
        question: `${who} has two films of ${stream} streaming past ${body}. One was calculated for the ideal stream, and the other shows a real one. ${who} plays both backward. How do they look?`,
        right: ["The ideal one looks right, and the real one looks wrong", "In the ideal stream the front and the back are alike. In the real one they aren't, so when you run it backward, the whirls are in front of the body."],
        wrong: [["Both look right, because a stream can go either way", "That's true only without a wake. In the real film the whirls would come first and then vanish at the body.", "conditions-unchecked"], ["Both look wrong, because the body has to slow the stream", "Overall, the ideal stream isn't slowed down. It arrives and leaves at the same speed.", "obstacle-slows"]],
        solution: ["In the ideal answer the speed depends on a³/r³ and on the sine and cosine. Swap front and back, and all the sizes stay the same.", "So when you run that film backward, you see the same stream going the other way.", "In the real film the wake is behind the body. Run it backward, and whirls come in with the stream and vanish at the body. No real stream does that."],
        sense: "The same symmetry tells you why the ideal stream doesn't push: whatever happens in front happens behind as well.",
        because: "Whirls use up motion and turn it into heat, and that never runs backward by itself. A stream without whirls looks just as natural backward as forward.",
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
    spot: "The question asks what goes with what, which formula to borrow, why so many things follow one equation, or where the likeness ends.",
    teach: [
      "Think of a play that's put on in many theaters. The parts are always the same: a height, a flow that runs downhill, a source where the flow starts, and a material that makes it easy or hard. Only the actors change. In one theater the height is a voltage, in the next it's a temperature, and in the third it's the number of neutrons in each cubic meter.",
      "Once you know the parts, you can walk into any of these theaters. Say a person at 37 °C sits next to a warm stone at 60 °C. Who's the source? It's the person, who makes about 100 watts all day long. The stone is only higher up, and it will cool down.",
      "The whole play comes from two sentences: something flows downhill, and nothing is lost on the way. They give you the entire landscape, but nothing more. They don't tell you what the thing is made of, and they don't say that two sources push each other.",
      "They're also conditions. If a wall is still warming up, if neutrons get absorbed on the way, or if you look closer than the distance between two hits, one of the sentences fails, and the likeness fails with it.",
    ],
    plan: [
      "Say the two sentences for the thing in front of you. What flows downhill, and what isn't lost on the way?",
      "Give each quantity its part: height, flow, source or material.",
      "Swap each letter for its partner. Lengths and shapes stay as they are.",
      "Ask if both sentences are really true here. Is it steady, is nothing absorbed, and are you looking from far enough away?",
    ],
    say: {
      ask: "Heat comes out of a hot stone. Does that make it like a charge?",
      points: ["Being hot is a height, like a high voltage", "A charge is a source, where a flow starts and never stops", "A stone makes no heat, so it cools down", "A heater, a lamp or a living body is a source"],
      model: "No. The stone is only high up in the landscape, like something at a high voltage. Heat runs out of it for a while, and then it's as cold as everything around it. A charge is a place where the flow starts and keeps going. Its partner is something that makes new heat all the time, like a heater, a lamp or a sleeping cat.",
    },
    step: "Put them side by side",
    before: { lesson: "electrostatics", what: "how the voltage makes a landscape, and how field lines begin on charge" },
    make: (r, level) => (level === 2 && r.chance(0.35) ? sameShare(r) : dictionaryCases(r, level)),
  },
  {
    id: "walls", name: "A wall is a resistor",
    spot: "Heat goes through something flat, like a wall, a door, a window or several layers. A thickness, an area or a temperature changes, or you're asked to find one.",
    teach: [
      "Think of a wall as a row of people passing buckets along. The bigger the temperature difference, the harder they work. But a thicker wall is a longer row, so each person feels only a small part of the difference. That's why the heat goes with the difference, and with one over the thickness.",
      "Now give every layer a number, its resistance: the thickness over K times the area, d / (K A). It tells you how many degrees you need to push one watt through. So the watts are the degrees divided by the resistance.",
      "If there are two layers, one behind the other, every watt has to cross both, so the resistances add. With 0.2 and 0.8 degrees for each watt you have 1 in all, and 20 degrees push 20 watts through. The first layer uses up 0.2 × 20 = 4 of those degrees and the second one 16. So the poor conductor takes most of the drop.",
      "If there are two ways side by side, like a wall and a window, each one has the full 20 degrees to itself. Work out the watts for each and add them.",
    ],
    see: {
      demo: { module: "circuit", params: { voltage: 20, resistance1: 2, resistance2: 8, parallel: 0 }, sliders: ["parallel", "resistance1", "resistance2"] },
      guess: "The battery is a difference of 20 degrees, and the bulbs are a brick layer with a resistance of 2 and a foam layer with 8. How large is the current, which stands for the heat? And if you could double one of the two layers, which one would help more? Guess, then try both.",
      saw: "In a row the current is 20 / (2 + 8) = 2. If you double the brick it's 20 / 12 = 1.67, and if you double the foam it's 20 / 18 = 1.11. So work on the layer that already resists most. Side by side the current jumps to 10 + 2.5 = 12.5, because each one has all 20 to itself.",
    },
    plan: [
      "Sketch where the heat goes. Does it have to cross everything in a row, or can it take one way or another?",
      "Give each part its resistance, d / (K A), with d in meters.",
      "In a row, add the resistances. Side by side, work out the watts for each way and add them.",
      "The watts are the degrees divided by the resistance. The drop in one layer is the watts times that layer's own resistance.",
      "Check it: thicker has to mean less heat, and larger or better conducting has to mean more.",
    ],
    say: {
      ask: "Once a wall has foam on it, why does it help so little to make the brick thicker?",
      points: ["The same heat has to cross both layers", "Their resistances add", "The foam already has most of the resistance", "Doubling a small number in a sum hardly changes the sum"],
      model: "Every bit of heat has to cross both the brick and the foam, so their resistances add up. The foam conducts so badly that it makes up nearly all of the sum. If I double the brick, I double the small number, and the sum hardly grows. If I double the foam, I nearly double the sum, and that cuts the loss nearly in half.",
    },
    step: "A wall is a resistor",
    before: { lesson: "fields", what: "how heat flows through a brick wall, and what the conductivity means" },
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.5)) {
          const [thing, stuff, K, ds, as, ins, outs] = r.pick(WALLS), d = r.pick(ds), A = r.pick(as), t1 = r.pick(ins), t2 = r.pick(outs), dt = t1 - t2, H = (K * A * dt) / d, diff = `${t1} − ${t2 < 0 ? `(${num(t2)})` : t2} = ${dt}`;
          return orChoose(r, {
            question: `${capital(an(thing))} has an area of ${num(A)} square meters and is ${num(d)} m thick. Its inner side is at ${t1} °C and its outer side at ${num(t2)} °C. For ${stuff}, K is ${K}. How much heat goes through it?`,
            right: { value: H, why: `The difference is ${dt} degrees, and ${K} × ${num(A)} × ${dt} / ${num(d)} = ${num(H)} W.` },
            wrong: [
              slip(H / A, `That's what goes through one square meter, and there are ${num(A)} of them.`, "stopped-early", `${K} × ${dt} / ${num(d)} = ${num(H / A)}`),
              slip(K * A * dt * d, "You multiplied by the thickness. Then a thicker wall would let more heat through.", "upside-down", `${K} × ${num(A)} × ${dt} × ${num(d)} = ${num(K * A * dt * d)}`),
              slip((K * A * t1) / d, `You used only the ${t1} °C inside. What drives the heat is the difference between the two sides.`, "part-left-out", `${K} × ${num(A)} × ${t1} / ${num(d)} = ${num((K * A * t1) / d)}`),
              slip(K * A * dt, `The thickness is missing. The same ${dt} degrees over a shorter distance would make a steeper slope.`, "part-left-out", `${K} × ${num(A)} × ${dt} = ${num(K * A * dt)}`),
            ].filter((w) => w.value > 0),
            typed: { unit: "W", hint: "H = K A (T₁ − T₂) / d. What drives the heat is the difference between the two temperatures." },
            solution: [`The difference between the two sides drives the heat: ${diff} degrees.`, `That drop is spread over ${num(d)} m, so the slope is ${dt} / ${num(d)} = ${num(dt / d)} degrees per meter.`, `K times the slope gives you the flow through one square meter: ${K} × ${num(dt / d)} = ${num((K * dt) / d)} W.`, `For ${num(A)} square meters that makes ${num(H)} W.`],
            sense: `A person at rest gives off about 100 W, so this is ${people(H)}.`,
            proof: () => wattsBetween(t1, t2, [[K, A, d]]),
          });
        }
        const H = r.pick([24, 36, 48, 60, 72, 90, 120, 180, 240, 300, 360]), n = r.pick([2, 3, 4]), many = ["", "", "twice", "three times", "four times"][n];
        const [change, up, why, letter] = r.pick([
          [`You make the insulation ${many} as thick`, false, `The same drop in temperature is spread over ${many} the distance, so the slope is ${n} times gentler`, 2],
          [`You switch to insulation with ${many} the resistance`, false, "The watts are the degrees divided by the resistance", 2],
          [`The temperature difference becomes ${many} as large`, true, `The slope is ${n} times as steep, and the flow goes with the slope`, 3],
          [`The area becomes ${many} as large, with the same thickness and temperatures`, true, `Every square meter lets through as much as before, and there are ${n} times as many`, 1],
          [`The insulation gets wet and now conducts ${many} as well`, true, "The flow is K times the slope, and the slope hasn't changed", 0],
        ] as const), out = up ? H * n : H / n, turned = up ? H / n : H * n;
        return orChoose(r, {
          question: `${r.pick(["The heat going through a flat wall", "The heat leaking in through the side of a cold store", "The heat leaking in through the flat ceiling of a cold room", "The heat going through a flat roof"])} is ${H} watts. ${change}, and nothing else changes. How many watts is it now?`,
          right: { value: out, why: `${why}: ${H} ${up ? "×" : "/"} ${n} = ${num(out)} W.` },
          wrong: [
            slip(turned, `That goes the wrong way. ${up ? "This change helps the heat through." : "This change holds the heat back."}`, "upside-down", `${H} ${up ? "/" : "×"} ${n} = ${num(turned)}`),
            slip(up ? H * n * n : H / n / n, `You used the factor ${n} twice, as if the square counted. In a flat wall it counts only once.`, "wrong-power", `${H} ${up ? "×" : "/"} ${n * n} = ${num(up ? H * n * n : H / n / n)}`),
            slip(H, "That would mean the change makes no difference.", "part-left-out", `Still ${H} W`),
          ],
          typed: { unit: "W", hint: "H = K A (T₁ − T₂) / d. Which part of it has changed, and is that part on the top or the bottom?" },
          solution: [`The rule is H = K A (T₁ − T₂) / d, and one part of it is now ${n} times as large.`, `${why}.`, `So the heat is ${up ? `${n} times as much` : `divided by ${n}`}: ${num(out)} W.`],
          sense: up ? "More watts, and whoever pays the bill will notice." : "Fewer watts, and that's what insulation is for.",
          proof: () => { const base = [0.04, 10, 0.1, 20] as const, b = base.map((x, i) => (i === letter ? x * n : x)); return (H * wattsBetween(b[3], 0, [[b[0], b[1], b[2]]])) / wattsBetween(20, 0, [[0.04, 10, 0.1]]); },
        });
      }
      const [heavy, k1, d1, r1] = r.pick(HEAVY), [cm, r2] = r.pick(FOAM), rs = r1 + r2;
      if (level === 2) {
        const t1 = r.pick([18, 20, 22]), t2 = r.pick([-10, -6, -5, -2, 0, 2, 4]), dt = t1 - t2, q = dt / rs, A = r.pick([10, 15, 20, 30, 40, 60]), kind = r.int(0, 2);
        const wall = `A house wall has ${heavy} on the inside and ${cm} cm of foam on the outside. K is ${k1} for the first layer and 0.04 for the foam.`, temps = `The inner side is at ${t1} °C and the outer side at ${num(t2)} °C`;
        const resist = [`Take one square meter. The first layer has a resistance of ${d1} / ${k1} = ${r1} degrees for each watt, and the foam has ${num(cm / 100)} / 0.04 = ${r2}.`, `The heat has to cross both, so they add: ${r1} + ${r2} = ${num(rs)}.`];
        if (kind === 0) return orChoose(r, {
          question: `${wall} ${temps}. How much heat goes through ${A} square meters of it?`,
          right: { value: A * q, why: `In a row the resistances add. One square meter has ${r1} + ${r2} = ${num(rs)}, so ${dt} / ${num(rs)} = ${num(q)} W go through it, and ${A} times as much through the whole area.` },
          wrong: [
            slip((A * dt) / r1 + (A * dt) / r2, "You added the watts of the two layers, as if the heat could choose between them. But it has to cross both, one after the other.", "row-or-side", `${A} × ${dt} / ${r1} = ${num((A * dt) / r1)}`, `${A} × ${dt} / ${r2} = ${num((A * dt) / r2)}`, `Together ${num((A * dt) / r1 + (A * dt) / r2)} W`),
            slip((A * dt) / r2, "You counted only the foam, but the other layer resists as well.", "part-left-out", `${A} × ${dt} / ${r2} = ${num((A * dt) / r2)}`),
            slip(q, `That's what goes through one square meter. The wall has ${A}.`, "stopped-early", `${dt} / ${num(rs)} = ${num(q)}`),
            slip((A * dt) / r1, "That would be the loss without the foam.", "part-left-out", `${A} × ${dt} / ${r1} = ${num((A * dt) / r1)}`),
          ],
          typed: { unit: "W", hint: "Find each layer's resistance d / K for one square meter. The heat has to cross both." },
          solution: [...resist, `The difference of ${dt} degrees pushes ${dt} / ${num(rs)} = ${num(q, 4)} W through each square meter.`, `Through ${A} square meters that makes ${A} × ${num(q, 4)} = ${num(A * q)} W.`],
          sense: `Without the foam it would be ${num((A * dt) / r1)} W, ${num(rs / r1, 2)} times as much.`,
          proof: () => wattsBetween(t1, t2, [[k1, A, d1], [0.04, A, cm / 100]]),
        });
        if (kind === 1) {
          const joint = t1 - q * r1, tenth = (x: number) => Math.round(10 * x) / 10, loss = tenth(q * r1), other = tenth(q * r2);
          return orChoose(r, {
            question: `${wall} ${temps}. How warm is it between the two layers?`,
            right: { value: tenth(joint), why: `Each square meter lets ${num(q, 4)} W through, and it takes ${num(q, 4)} × ${r1} = ${many(loss, "degree")} to push that across the first layer. So it's ${t1} − ${num(loss)} = ${num(tenth(joint))} °C there.` },
            wrong: [
              slip((t1 + t2) / 2, "You took the middle. That's right only when both layers resist equally, and foam resists far more for its thickness.", "part-left-out", `(${t1} + ${num(t2)}) / 2 = ${num((t1 + t2) / 2)}`.replace("+ −", "− ")),
              slip(tenth(t1 - other), "You gave the foam's drop to the first layer. The layer that resists more takes more of the drop.", "upside-down", `${num(q, 4)} × ${r2} = ${num(other)}`, `${t1} − ${num(other)} = ${num(tenth(t1 - other))}`),
              slip(loss, "That's how many degrees are lost in the first layer. Subtract it from the temperature inside.", "stopped-early", `${num(q, 4)} × ${r1} = ${num(loss)}`),
            ].filter((w) => Math.abs(w.value) > 1e-9),
            typed: { unit: "°C", hint: "First find the watts through one square meter. How many degrees does it take to push them through the first layer?" },
            solution: [...resist, `So ${dt} / ${num(rs)} = ${num(q, 4)} W go through each square meter.`, `Pushing them through the first layer takes ${num(q, 4)} × ${r1} = ${many(loss, "degree")}.`, `So between the layers it's ${t1} − ${num(loss)} = ${num(tenth(joint))} °C.`],
            sense: joint > 10 ? "The heavy layer stays warm, which is why builders put the foam on the outside." : "The first layer resists quite a lot here, so it takes a good part of the drop.",
            // As much must arrive at the joint as leaves it.
            proof: () => solve((t) => (k1 * (t1 - t)) / d1 - (0.04 * (t - t2)) / (cm / 100), t2, t1),
          });
        }
        const area2 = r.pick([20, 25, 30, 40, 50, 60]), diff = r.pick([15, 20, 25, 30]), [room, machine, thicks] = r.pick([["cold store", "The cooling machine can remove", [5, 8, 10, 12, 15, 20]], ["mountain hut", "The small stove can give off", [5, 6, 8, 10, 12, 15, 20]], ["camping van", "The heater can give off", [3, 4, 5, 6]]] as const), thick = r.pick(thicks), limit = (0.04 * area2 * diff) / (thick / 100);
        return orChoose(r, {
          question: `A ${room} has ${area2} square meters of walls, floor and roof, all made of foam with K = 0.04. The two sides of the foam differ by ${diff} degrees. ${machine} ${num(limit)} watts. How many centimeters thick does the foam have to be for that to be just enough?`,
          right: { value: thick, why: `Solving H = K A (T₁ − T₂) / d for d gives 0.04 × ${area2} × ${diff} / ${num(limit)} = ${num(thick / 100)} m.` },
          wrong: [
            slip(thick / 100, `That's right in meters, but the question asks for centimeters.`, "stopped-early", `0.04 × ${area2} × ${diff} / ${num(limit)} = ${num(thick / 100)}`),
            slip(100 / thick, "You divided the wrong way around. A stronger machine should allow thinner foam.", "upside-down", `${num(limit)} / (0.04 × ${area2} × ${diff}) = ${num(100 / thick)}`),
            slip((4 * diff) / limit, "The area is missing. Every square meter lets its share of heat through.", "part-left-out", `0.04 × ${diff} / ${num(limit)} = ${num((0.04 * diff) / limit)} m`),
          ],
          typed: { unit: "cm", hint: "Solve H = K A (T₁ − T₂) / d for d. The rule works in meters." },
          solution: [`Start with H = K A (T₁ − T₂) / d and solve for the thickness: d = K A (T₁ − T₂) / H.`, `On top you get 0.04 × ${area2} × ${diff} = ${num(0.04 * area2 * diff)}.`, `Divide that by ${num(limit)} W and you have ${num(thick / 100)} m, or ${thick} cm.`],
          sense: `Half of that would let ${num(2 * limit)} W through, which is too much. To be safe, you'd want a bit more than ${thick} cm.`,
          proof: () => 100 * solve((d) => limit - wattsBetween(diff, 0, [[0.04, area2, d]]), 0.001, 2),
        });
      }
      const kind = r.int(0, 3), who = r.pick(PEOPLE);
      if (kind === 0) {
        const n = r.pick([3, 4, 5, 6, 8, 10]), need = (n - 1) * r1, d = need * 4, before = r.pick([60, 80, 90, 120]) * r.pick([10, 20]);
        return orChoose(r, {
          question: `${who} has a wall of ${heavy}, with K = ${k1}, that loses ${num(before)} W. ${who} wants to add foam with K = 0.04, so that the wall loses only one ${["", "", "", "third", "fourth", "fifth", "sixth", "", "eighth", "", "tenth"][n]} of that at the same temperatures. How many centimeters of foam does that take?`,
          right: { value: d, why: `The resistance has to become ${n} times as large. The wall itself brings one part, so the foam has to bring the other ${n - 1}: ${n - 1} × ${r1} = ${num(need)} for one square meter, and ${num(need)} × 0.04 = ${num(d / 100)} m.` },
          wrong: [
            slip(n * r1 * 4, `You made the foam alone ${n} times as good as the wall. But the wall is still there and brings its own part.`, "part-left-out", `${n} × ${r1} × 0.04 = ${num((n * r1 * 4) / 100)} m`),
            slip((n - 1) * d1 * 100, `That's how much more of the same material you'd need. Foam conducts ${num(k1 / 0.04)} times worse, so much less of it is enough.`, "part-left-out", `${n - 1} × ${num(d1 * 100)} = ${num((n - 1) * d1 * 100)}`),
            slip(r1 * 4, `With that much foam, the foam and the wall have the same resistance. That cuts the loss in half, not to one part in ${n}.`, "stopped-early", `${r1} × 0.04 = ${num(r1 * 0.04)} m`),
          ],
          typed: { unit: "cm", hint: "For a fixed temperature difference, the loss goes as one over the resistance. How much of the new resistance do you already have?" },
          solution: [`One square meter of the wall has a resistance of ${d1} / ${k1} = ${r1}.`, `To lose only one part in ${n}, the total resistance has to be ${n} times as large: ${num(n * r1)}.`, `The two layers are in a row, so their resistances add. The wall brings ${r1}, so the foam has to bring ${num(n * r1)} − ${r1} = ${num(need)}.`, `For foam d / 0.04 = ${num(need)}, so d = ${num(d / 100)} m, which is ${num(d)} cm.`],
          sense: `The watts and the area cancel out, so every wall of ${heavy} needs the same foam for this.`,
          proof: () => 100 * solve((x) => wattsBetween(20, 0, [[k1, 1, d1]]) / n - wattsBetween(20, 0, [[k1, 1, d1], [0.04, 1, x]]), 0, 3),
        });
      }
      if (kind === 1) {
        const wall = r.pick([15, 18, 20, 24, 30]), win = r.pick([2, 3, 4, 5, 6]), dt = r.pick([15, 20, 25]), rw = r.pick([2, 2.5, 3, 4]), g = r.pick([0.4, 0.5]), a = (wall * dt) / rw, b = (win * dt) / g, share = (100 * b) / (a + b);
        return orChoose(r, {
          question: `An outside wall of a room has ${wall} square meters of masonry and ${win} square meters of window. One square meter of masonry has a resistance of ${rw} degrees for each watt, and one of window has ${g}. The temperature difference is ${dt} degrees. What percentage of the heat leaves through the window?`,
          right: { value: share, why: `Side by side, each one has all ${dt} degrees. The masonry loses ${num(a)} W and the window ${num(b)} W, so the window's share is ${num(b)} of ${num(a + b)} W.` },
          wrong: [
            slip((100 * win) / (wall + win), "You compared only the areas. But a square meter of window lets much more heat through than one of masonry.", "part-left-out", `${win} / (${wall} + ${win}) = ${num(win / (wall + win))}`),
            slip((100 * g) / (rw + g), "You added the resistances, as if the heat had to cross the masonry and then the window. But it takes one way or the other.", "row-or-side", `${g} / (${rw} + ${g}) = ${num(g / (rw + g))}`),
            slip((100 * a) / (a + b), "That's the masonry's share.", "stopped-early", `${num(a)} / ${num(a + b)} = ${num(a / (a + b))}`),
          ],
          typed: { unit: "%", hint: "The two ways are side by side. Work out the watts for each one, then compare." },
          solution: [`The heat takes one way or the other, so work them out separately. Both have the full ${dt} degrees.`, `Masonry: ${dt} / ${rw} = ${num(dt / rw, 4)} W through each square meter, times ${wall} is ${num(a)} W.`, `Window: ${dt} / ${g} = ${num(dt / g, 4)} W through each, times ${win} is ${num(b)} W.`, `Together they lose ${num(a + b)} W, and ${num(b)} / ${num(a + b)} is ${num(share)}%.`],
          sense: `The window has only ${num((100 * win) / (wall + win), 2)}% of the area. The degrees cancel out, so on a colder day both lose more, but the shares stay the same.`,
          proof: () => { const [m, w] = [wattsBetween(dt + 5, 5, [[0.04, wall, 0.04 * rw]]), wattsBetween(dt + 5, 5, [[1, win, g]])]; return (100 * w) / (m + w); },
        });
      }
      if (kind === 2) {
        const A = r.pick([5, 10, 15, 20, 25]), dcm = r.pick([8, 10, 16, 20]), dt = r.pick([20, 25, 30]), [metal, km] = r.pick([["steel", 50], ["stainless steel", 15], ["aluminum", 200]] as const), s = r.pick([4, 6, 8, 10, 15, 20, 30, 40]), foam = (0.04 * A * dt * 100) / dcm, bolts = (km * s * 1e-4 * dt * 100) / dcm, sum = foam + bolts;
        if (bolts / foam < 0.12 || bolts / foam > 2) return null;
        return orChoose(r, {
          question: `${A} square meters of foam, ${dcm} cm thick with K = 0.04, are held on by ${metal} bolts that go straight through. For ${metal}, K is ${km}, and all the bolts together have a cross-section of ${s} square centimeters. The two sides differ by ${dt} degrees. How much heat goes through in all?`,
          right: { value: sum, why: `The foam and the bolts are side by side, so their watts add: ${num(foam)} + ${num(bolts)} = ${num(sum)} W.` },
          wrong: [
            slip(foam, `That's the foam alone. The bolts look too thin to matter, but ${metal} conducts ${num(round(km / 0.04, 2))} times better.`, "part-left-out", `0.04 × ${A} × ${dt} / ${num(dcm / 100)} = ${num(foam)}`),
            slip(bolts, "That's the heat through the bolts alone, but the foam lets some through as well.", "part-left-out", `${km} × ${num(s * 1e-4)} × ${dt} / ${num(dcm / 100)} = ${num(bolts)}`),
            slip((foam * bolts) / sum, "You added the resistances, as if the heat had to cross the foam and then the bolts. But they're side by side.", "row-or-side", `1 / (1/${num(foam)} + 1/${num(bolts)}) = ${num((foam * bolts) / sum)}`),
          ],
          typed: { unit: "W", hint: "The heat can go through the foam or along a bolt. First turn the square centimeters into square meters." },
          solution: ["The heat has two ways side by side, and each one has the full temperature difference.", `Foam: 0.04 × ${A} × ${dt} / ${num(dcm / 100)} = ${num(foam)} W.`, `${s} square centimeters are ${num(s * 1e-4)} square meters. Bolts: ${km} × ${num(s * 1e-4)} × ${dt} / ${num(dcm / 100)} = ${num(bolts)} W.`, `Side by side, the flows add: ${num(foam)} + ${num(bolts)} = ${num(sum)} W.`],
          sense: `The bolts are only one part in ${num(round((A * 1e4) / s, 2))} of the area, but they carry ${num((100 * bolts) / sum, 2)}% of the heat. Builders call this a thermal bridge.`,
          proof: () => wattsBetween(dt, 0, [[0.04, A, dcm / 100]]) + wattsBetween(dt, 0, [[km, s * 1e-4, dcm / 100]]),
        });
      }
      const V = r.pick([60, 100, 120, 200, 240, 300]), [m1, e1] = r.pick([["glass", 6], ["mica", 5], ["porcelain", 6]] as const), [m2, e2] = r.pick([["plastic", 2], ["paper", 3], ["oil", 2]] as const), t1 = r.pick([1, 2, 3, 4]), t2 = r.pick([1, 2, 3]), a = t1 / e1, b = t2 / e2, v2 = (V * b) / (a + b);
      return orChoose(r, {
        question: `Two wide metal plates are at 0 and ${V} volts. Between them are a sheet of ${m1}, ${t1} mm thick with κ = ${e1}, and a layer of ${m2}, ${t2} mm thick with κ = ${e2}. By how many volts does the voltage drop in the ${m2} alone? Think of heat going through two layers.`,
        right: { value: v2, why: `The same κ E crosses both, just as the same heat would. Each layer takes a drop that goes with d / κ: ${num(b)} for the ${m2} and ${num(a)} for the ${m1}, in the same units.` },
        wrong: [
          slip((V * t2) / (t1 + t2), "You shared the volts by thickness alone. The material counts too, just as brick and foam don't share the degrees by thickness.", "part-left-out", `${V} × ${t2} / (${t1} + ${t2}) = ${num((V * t2) / (t1 + t2))}`),
          slip((V * a) / (a + b), `That's the drop in the ${m1}.`, "stopped-early", `${V} × ${num(a)} / ${num(a + b)} = ${num((V * a) / (a + b))}`),
          slip((V * t2 * e2) / (t1 * e1 + t2 * e2), "You let the larger κ take more of the drop. But κ works like the conductivity, and a good conductor takes less.", "upside-down", `${V} × ${t2 * e2} / (${t1 * e1} + ${t2 * e2}) = ${num((V * t2 * e2) / (t1 * e1 + t2 * e2))}`),
        ],
        typed: { unit: "V", hint: "κ plays the part of K, and volts play the part of degrees. So d / κ is the resistance of a layer." },
        solution: ["Nothing starts or ends between the plates, so the same flow κ E crosses both layers. It's a wall with two layers, with volts for degrees and κ for K.", `The resistances go as d / κ: ${t1} / ${e1} = ${num(a)} and ${t2} / ${e2} = ${num(b)}.`, `In a row they add up to ${num(a + b)}, and each layer takes its share of the ${V} volts.`, `The ${m2} takes ${V} × ${num(b)} / ${num(a + b)} = ${num(v2)} V.`],
        sense: `The rest, ${num(V - v2)} V, is the drop in the ${m1}. For its thickness, the layer with the smaller κ always takes more.`,
        // The same flow must leave the joint as arrives there.
        proof: () => solve((x) => (e2 * x) / t2 - (e1 * (V - x)) / t1, 0, V),
      });
    },
  },
  {
    id: "pipes", name: "Round layers and the logarithm",
    spot: "Heat or a field goes outward around something long and round, like a pipe, a wire or a cable. You're given two radii, and often there's an ln.",
    teach: [
      "Cut an onion in half and look at the rings. Say heat comes from the middle and has to get through them all. The same heat crosses every ring, but the outer rings are longer. At twice the radius there's twice the room, so each square meter gets half as much heat, and half the flow needs only half the slope. That's where the 1/r comes from.",
      "Now imagine rings that are each 10 percent larger than the one before. The next ring is 10 percent thicker, but the slope there is gentler by the same factor, so the temperature drops by the same amount in each of them. What counts is how many times you can grow by 10 percent on the way out, not how many centimeters it takes.",
      "From 1 to 2 cm the radius doubles. It doubles again from 2 to 4, and it also doubles from 10 to 20. Each doubling uses up the same number of degrees, and the logarithm keeps count of them: ln 2 = 0.69 for one doubling, ln 4 = 1.39 for two, ln 8 = 2.08 for three.",
      "So the resistance of a round layer is ln(b/a) / (2π K L), where a flat wall has d / (K A).",
    ],
    see: {
      demo: { plot: "pipeheat" },
      guess: "The pipe has a radius of 2 cm, and with insulation out to 4 cm it loses 21.8 W per meter. Now go out to 8 cm, which makes the insulation three times as thick. Will the loss be a third? Guess, then move the outer radius from 4 to 8.",
      saw: "It's half, 10.9 W. From 2 to 4 is one doubling and from 2 to 8 is two, so the logarithm has only doubled. Look at the curve too. Close to the pipe it drops steeply, and far out it's nearly flat, because the heat is spread thin there.",
    },
    plan: [
      "Draw the two circles. The inner radius is a and the outer one is b, both measured from the center of the pipe.",
      "For the flow or the slope at one place, use 1/r: twice as far out, half as much.",
      "For the whole loss, or for a drop in temperature, take the ratio b/a and its logarithm.",
      "If ln(b/a) gets larger, the loss gets smaller by the same factor.",
      "Check it: thicker insulation has to help, but less than it would on a flat wall.",
    ],
    say: {
      ask: "Why does the tenth centimeter of insulation around a pipe do so much less than the first?",
      points: ["The same heat has to cross every ring", "The outer rings are larger, so the heat is spread thinner there", "A thinner flow needs a gentler slope, so it uses up fewer degrees", "What counts is the factor by which the radius grows"],
      model: "All the heat that leaves the pipe has to cross every ring around it. Close to the pipe the ring is small, so the heat is crowded together, and the temperature has to drop steeply to push it through. Farther out the ring is large, the same heat is spread thin, and hardly any drop is needed. So a centimeter far out uses up only a few degrees and holds back very little.",
    },
    step: "The heat that a pipe loses",
    before: { lesson: "gauss-law", what: "the field around a charged wire, which falls off as 1/r for the same reason" },
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.5)) {
          const k = r.pick([1.5, 2, 2.5, 3, 4, 5]), r1 = r.pick([1, 2, 3, 4]), r2 = r1 * k, small = r.pick([4, 6, 8, 10, 12, 15, 20, 24, 30]), v1 = small * k;
          const [story, unit, what] = r.pick([
            [`A hot pipe is wrapped in thick insulation. At ${r1} cm from the center of the pipe the temperature drops by ${num(v1)} degrees per centimeter. How many degrees per centimeter does it drop`, "degrees per cm", "slope"],
            [`Heat streams outward from a long hot pipe through its insulation. At ${r1} cm from the center, ${num(v1)} watts cross each square meter. How many watts cross each square meter`, "W", "flow"],
            [`Inside a cable, the field ${r1} mm from the center of the wire is ${num(v1)} kilovolts per meter. The space around the wire is filled evenly with plastic. How strong is the field`, "kV/m", "field"],
          ] as const), len = unit === "kV/m" ? "mm" : "cm";
          // From one ring to the other the temperature must not fall by more than a real pipe has to offer.
          if (what === "slope" && v1 * r1 * Math.log(k) > 90) return null;
          return orChoose(r, {
            question: `${story} at ${num(r2)} ${len} from the center?`,
            right: { value: small, why: `It's ${num(k)} times as far out, so the ring around the center is ${num(k)} times as large and the ${what} is ${num(k)} times smaller: ${num(v1)} / ${num(k)} = ${small}.` },
            wrong: [
              slip(small / k, "You used 1/r², the rule for a point. Around something long the flow can spread in only two directions, not three.", "wrong-power", `${num(k)} × ${num(k)} = ${num(k * k)}`, `${num(v1)} / ${num(k * k)} = ${num(small / k)}`),
              slip(v1, "That would be right for a flat wall. Here the rings grow on the way out, so the same amount is spread over more room.", "flat-for-round", `Still ${num(v1)}`),
              slip(v1 * k, "Farther out it has to get weaker, not stronger.", "upside-down", `${num(v1)} × ${num(k)} = ${num(v1 * k)}`),
            ],
            typed: { unit, hint: "The same amount crosses every ring. How much larger is the outer ring?" },
            solution: [`Nothing is lost on the way out, so the same amount crosses the ring at ${r1} ${len} and the one at ${num(r2)} ${len}.`, `The outer ring is ${num(r2)} / ${r1} = ${num(k)} times as large.`, `So each piece of it gets ${num(k)} times less: ${num(v1)} / ${num(k)} = ${small} ${unit}.`],
            sense: "This is the 1/r rule. It works for heat around a pipe, for the field around a wire and for water seeping out of a long pipe.",
            // Cut the ring open and count what crosses it.
            proof: () => { const total = area(() => v1 * r1, 0, 2 * Math.PI, 100); return total / area(() => r2, 0, 2 * Math.PI, 100); },
          });
        }
        const base = r.pick([2, 3]), n = r.pick(base === 2 ? [2, 3] : [2]), a = r.pick(base === 2 ? [1, 1.5, 2, 2.5, 3] : [1, 1.5, 2]), b1 = a * base, b2 = a * base ** n, out = r.pick([5, 6, 7, 8, 9, 10, 12, 14, 15, 16, 18, 20]), H = out * n, where = r.pick(["per meter", "along its whole length", "on its way through the cellar"]);
        const growth = base === 2 ? "doubles" : "triples", noun = base === 2 ? "doubling" : "tripling";
        return orChoose(r, {
          question: `A pipe with a radius of ${num(a)} cm has insulation out to ${num(b1)} cm and loses ${H} W ${where}. You add more of the same insulation, out to ${num(b2)} cm. How much does it lose ${where} now, at the same temperatures?`,
          right: { value: out, why: `From ${num(a)} to ${num(b1)} the radius ${growth} once, and from ${num(a)} to ${num(b2)} ${n === 2 ? "twice" : "three times"}. So ln(b/a) is ${n} times as large: ${H} / ${n} = ${out} W.` },
          wrong: [
            slip((H * (b1 - a)) / (b2 - a), `The insulation is now ${num((b2 - a) / (b1 - a))} times as thick, and you divided by that. That would be right for a flat wall.`, "flat-for-round", `${num(b1)} − ${num(a)} = ${num(b1 - a)} and ${num(b2)} − ${num(a)} = ${num(b2 - a)}`, `${H} × ${num(b1 - a)} / ${num(b2 - a)} = ${num((H * (b1 - a)) / (b2 - a))}`),
            slip((H * b1) / b2, "You divided by how much the outer radius has grown. What counts is the logarithm of the ratio, and that grows more slowly.", "wrong-power", `${num(b2)} / ${num(b1)} = ${num(b2 / b1)}`, `${H} / ${num(b2 / b1)} = ${num((H * b1) / b2)}`),
            slip(H, "That would mean the new insulation does nothing.", "part-left-out", `Still ${H} W`),
            slip(H * n, "More insulation can't let more heat out.", "upside-down", `${H} × ${n} = ${H * n}`),
          ],
          typed: { unit: "W", hint: `ln(b/a) counts how many times the radius ${growth}. Count it for both cases.` },
          solution: [`The loss goes as 1 / ln(b/a), and this logarithm counts how many times the radius ${growth} on the way out.`, `Before, it went from ${num(a)} to ${num(b1)}, which is one ${noun}. Now it goes from ${num(a)} to ${num(b2)}, which is ${n === 2 ? "two" : "three"}.`, `So the logarithm is ${n} times as large, and the loss is ${H} / ${n} = ${out} W.`],
          sense: `It took ${num((b2 - a) / (b1 - a))} times the thickness to get there, because the outer layers do little.`,
          proof: () => (H * rings(a, b1)) / rings(a, b2),
        });
      }
      if (level === 2) {
        const [pipe, hots, rooms] = r.pick(PIPES), T1 = r.pick(hots), T2 = r.pick(rooms), dt = T1 - T2, a = r.pick([1, 1.5, 2, 2.5, 3, 4]), th = r.pick([1, 2, 3, 4, 5]), b = a + th, ln = Math.log(b / a), kind = r.int(0, 2);
        if (kind === 0) {
          const K = r.pick([0.035, 0.04, 0.045, 0.05]), L = r.pick([1, 5, 10, 12, 20, 25]), H = (2 * Math.PI * K * L * dt) / ln, top = 2 * Math.PI * K * L * dt, flat = (K * 2 * Math.PI * (a / 100) * L * dt) / (th / 100), skin = num(2 * Math.PI * (a / 100) * L, 4);
          return orChoose(r, {
            question: `A ${pipe} with a radius of ${num(a)} cm is ${L} m long and is at ${T1} °C. Its insulation has K = ${K} and reaches out to ${num(b)} cm from the center, where it's ${T2} °C. How much heat does the pipe lose?`,
            right: { value: H, why: `The temperature drops by ${dt} degrees. The top of the formula is 2π × ${K} × ${L} × ${dt} = ${num(top, 4)}, the bottom is ln(${num(b)}/${num(a)}) = ${num(ln, 4)}, and dividing them gives ${num(H)} W.` },
            wrong: [
              slip(flat, `You treated it as a flat wall with the area of the pipe. But the rings get larger on the way out, from ${num(a)} to ${num(b)} cm.`, "flat-for-round", `2π × ${num(a / 100)} × ${L} = ${skin} square meters`, `${K} × ${skin} × ${dt} / ${num(th / 100)} = ${num(flat)}`),
              slip((top * a) / b, `You divided by the ratio ${num(b)}/${num(a)} itself. The rule uses its logarithm.`, "wrong-power", `${num(top, 4)} / ${num(b / a, 4)} = ${num((top * a) / b)}`),
              slip(top, "That's only the top of the fraction. You still have to divide it by the logarithm.", "stopped-early", `2π × ${K} × ${L} × ${dt} = ${num(top)}`),
              slip(top * ln, "The logarithm grows when the insulation gets thicker, so it belongs on the bottom.", "upside-down", `${num(top, 4)} × ${num(ln, 4)} = ${num(top * ln)}`),
            ],
            typed: { unit: "W", hint: "H = 2π K L (T₁ − T₂) / ln(b/a). You can leave the radii in centimeters, because only their ratio counts." },
            solution: [`From the pipe to the outside, the temperature drops by ${T1} − ${T2} = ${dt} degrees.`, `Top of the formula: 2π × ${K} × ${L} × ${dt} = ${num(top, 4)}.`, `Bottom: the ratio of the radii is ${num(b)} / ${num(a)} = ${num(b / a, 4)}, and its logarithm is ${num(ln, 4)}.`, `So the loss is ${num(top, 4)} / ${num(ln, 4)} = ${num(H)} W.`],
            sense: `It has to be between two flat walls of this thickness. One as large as the surface of the pipe would lose ${num(flat)} W, and one as large as the outside of the insulation would lose ${num((flat * b) / a)} W.`,
            // Ring after ring: each uses up H × dr / (K × 2π r L) degrees. Together they must use up the whole fall.
            proof: () => solve((h) => area((x) => h / (K * 2 * Math.PI * x * L), a / 100, b / 100) - dt, 0, 1e5),
          });
        }
        if (kind === 1) {
          const mid = a + th / 2, share = Math.log(mid / a) / ln, t = T1 - dt * share;
          return orChoose(r, {
            question: `A ${pipe} with a radius of ${num(a)} cm is at ${T1} °C. Its insulation reaches out to ${num(b)} cm from the center, where it's ${T2} °C. How warm is it halfway through the insulation, at ${num(mid)} cm?`,
            right: { value: t, why: `Going from ${num(a)} to ${num(mid)} cm covers ${num(100 * share)}% of the logarithm, so it uses up ${num(100 * share)}% of the ${dt} degrees.` },
            wrong: [
              slip((T1 + T2) / 2, "You took the middle of the two temperatures. That's right in a flat wall, but around a pipe the inner half does more than half of the work.", "flat-for-round", `(${T1} + ${T2}) / 2 = ${num((T1 + T2) / 2)}`),
              slip(dt * share, "That's how much has been lost on the way. Subtract it from the temperature of the pipe.", "stopped-early", `${dt} × ${num(share)} = ${num(dt * share)}`),
              slip(T2 + dt * share, "You counted the drop from the wrong end. The steep part is at the pipe, so more than half is lost by the middle.", "upside-down", `${T2} + ${num(dt * share)} = ${num(T2 + dt * share)}`),
            ],
            typed: { unit: "°C", hint: `The temperature drops by the same amount whenever the radius grows by the same factor. Compare ln(${num(mid)}/${num(a)}) with ln(${num(b)}/${num(a)}).` },
            solution: [`As you go outward, the temperature drops as the logarithm of r/a.`, `All the way out that's ln(${num(b)}/${num(a)}) = ${num(ln, 4)}, and it goes with the whole drop of ${T1} − ${T2} = ${dt} degrees.`, `Out to ${num(mid)} cm it's ln(${num(mid)}/${num(a)}) = ${num(ln * share, 4)}, which is ${num(share)} of that.`, `So ${num(share)} × ${dt} = ${num(dt * share)} degrees are used up, and that leaves ${T1} − ${num(dt * share)} = ${num(t)} °C.`],
            sense: `That's below ${num((T1 + T2) / 2)} °C, the middle of the two temperatures, because the curve drops steeply at first and gently later.`,
            proof: () => T1 - (dt * rings(a, mid)) / rings(a, b),
          });
        }
        const k = r.pick([2, 3, 5, 10]), B = b * k, A = a * k, loss = r.pick([6, 8, 9, 10, 12, 15, 18, 20, 24]);
        if (B > 40) return null;
        return orChoose(r, {
          question: `A ${pipe} with a radius of ${num(a)} cm has insulation out to ${num(b)} cm and loses ${loss} W per meter. A thicker pipe with a radius of ${num(A)} cm has the same kind of insulation out to ${num(B)} cm, at the same temperatures. How much does the thick pipe lose per meter?`,
          right: { value: loss, why: `Only the ratio of the radii counts, and ${num(B)}/${num(A)} is the same as ${num(b)}/${num(a)}. So the loss is the same.` },
          wrong: [
            slip(loss * k, `It's true that the thick pipe has ${k} times the surface. But its insulation is also ${k} times as thick, and the two cancel.`, "part-left-out", `${k} × ${loss} = ${k * loss}`),
            slip(loss / k, `It's true that the insulation is ${k} times as thick. But it also has ${k} times as much area to cover, and the two cancel.`, "part-left-out", `${loss} / ${k} = ${num(loss / k)}`),
            slip(loss * k * k, "You used the area of a cut across the pipe. Heat leaves through the surface around it, and the insulation is thicker as well.", "wrong-power", `${k} × ${k} × ${loss} = ${num(k * k * loss)}`),
          ],
          typed: { unit: "W", hint: "Which numbers of the two pipes go into the formula, and how are they combined?" },
          solution: ["In H = 2π K L (T₁ − T₂) / ln(b/a) the radii only show up as the ratio b/a.", `Thin pipe: ${num(b)} / ${num(a)} = ${num(b / a)}. Thick pipe: ${num(B)} / ${num(A)} = ${num(b / a)}.`, `The ratios are equal, and so is everything else in the formula. So the thick pipe loses ${loss} W per meter too.`],
          sense: `It has ${k} times the area to cover, and ${k} times the thickness to do it with.`,
          proof: () => (loss * rings(a, b)) / rings(A, B),
        });
      }
      const kind = r.int(0, 3);
      if (kind === 0) {
        const a = r.pick([1, 1.5, 2, 2.5, 3, 4]), q = r.pick([1.5, 2, 2.5, 3]), n = q <= 2 ? r.pick([2, 3]) : 2, b = a * q, B = a * q ** n, half = n === 2 ? "half" : "a third", who = r.pick(PEOPLE);
        if (B > 36) return null;
        return orChoose(r, {
          question: `A pipe with a radius of ${num(a)} cm has insulation out to ${num(b)} cm. ${who} wants to cut the loss to ${half} with more of the same insulation. How many centimeters from the center does it have to reach?`,
          right: { value: B, why: `The logarithm of b/a has to become ${n} times as large. That happens when you raise the ratio to the power ${n}: ${num(q)}${n === 2 ? "²" : "³"} = ${num(q ** n, 4)}, and ${num(q ** n, 4)} × ${num(a)} = ${num(B)} cm.` },
          wrong: [
            slip(a + n * (b - a), `You made the insulation ${n} times as thick. That's enough for a flat wall, but around a pipe the outer layers do less.`, "flat-for-round", `${n} × ${num(b - a)} = ${num(n * (b - a))} cm of insulation`, `${num(a)} + ${num(n * (b - a))} = ${num(a + n * (b - a))}`),
            slip(b * n, `You took ${n} times the outer radius. But it's the logarithm of the ratio that has to grow that much, not the radius itself.`, "wrong-power", `${n} × ${num(b)} = ${num(b * n)}`),
            slip(B - a, "That's the thickness of the insulation. The question asks for the distance from the center.", "stopped-early", `${num(B)} − ${num(a)} = ${num(B - a)}`),
          ],
          typed: { unit: "cm", hint: "The loss goes as 1 / ln(b/a). When you multiply numbers, their logarithms add." },
          solution: [`The loss goes as 1 / ln(b/a), so to get ${half} of it the logarithm has to be ${n} times as large.`, `Right now the ratio is ${num(b)} / ${num(a)} = ${num(q)}.`, `Logarithms add when you multiply numbers. So ${n} times the logarithm belongs to the ratio ${n === 2 ? `${num(q)} × ${num(q)}` : `${num(q)} × ${num(q)} × ${num(q)}`} = ${num(q ** n, 4)}.`, `So the insulation has to reach out to ${num(q ** n, 4)} × ${num(a)} = ${num(B)} cm.`],
          sense: `The thickness grows from ${num(b - a)} cm to ${num(B - a)} cm. That's ${num((B - a) / (b - a))} times as much, to get down to ${half} of the loss.`,
          proof: () => solve((x) => rings(a, x) - n * rings(a, b), a, 100 * a),
        });
      }
      if (kind === 1) {
        const a = r.pick([1, 1.5, 2, 2.5, 3, 4, 5]), q = r.pick([1.5, 2, 2.5, 3, 4]), b = a * q * q, T1 = r.pick([60, 70, 80, 90, 120]), T2 = r.pick([10, 20]);
        if (b > 40) return null;
        return orChoose(r, {
          question: `A pipe with a radius of ${num(a)} cm is at ${T1} °C. Its insulation reaches out to ${num(b)} cm from the center, where it's ${T2} °C. How many centimeters from the center is it exactly ${num((T1 + T2) / 2)} °C?`,
          right: { value: a * q, why: `${num((T1 + T2) / 2)} °C is half of the drop, so half of the logarithm. Half the logarithm belongs to the square root of the ratio: √${num(q * q, 4)} = ${num(q)}, and ${num(q)} × ${num(a)} = ${num(a * q)} cm.` },
          wrong: [
            slip((a + b) / 2, "You took the middle of the insulation. In a flat wall, that's where half of the drop is used up. Around a pipe it happens closer to the pipe.", "flat-for-round", `(${num(a)} + ${num(b)}) / 2 = ${num((a + b) / 2)}`),
            slip(b / 2, `You took half of the outer radius. But you need half of the logarithm, and that starts counting at ${num(a)} cm.`, "wrong-power", `${num(b)} / 2 = ${num(b / 2)}`),
            slip(a * q - a, "That's the distance from the surface of the pipe. The question counts from the center.", "stopped-early", `${num(a * q)} − ${num(a)} = ${num(a * q - a)}`),
          ],
          typed: { unit: "cm", hint: "Equal factors in the radius use up equal numbers of degrees. Which factor, used twice, takes you from the pipe to the outside?" },
          solution: [`${num((T1 + T2) / 2)} °C is halfway between ${T1} and ${T2}, so half of the drop is used up there.`, `The drop goes with ln(r/a), so we need half of ln(${num(b)}/${num(a)}).`, `Equal factors use up equal numbers of degrees, so we want the factor that gives ${num(b / a, 4)} when you use it twice: ${num(q)} × ${num(q)} = ${num(q * q, 4)}.`, `So the distance is ${num(q)} × ${num(a)} = ${num(a * q)} cm.`],
          sense: `The first ${num(a * q - a)} cm of insulation use up as many degrees as the other ${num(b - a * q)} cm.`,
          proof: () => solve((x) => rings(a, x) - rings(x, b), a, b),
        });
      }
      if (kind === 2) {
        const a = r.pick([1, 1.5, 2, 3]), t = r.pick([1, 2, 3, 4]), [good, kg, bad, kb] = r.pick([["mineral wool", 0.04, "cork granules", 0.08], ["rubber foam", 0.035, "loose straw", 0.07], ["glass wool", 0.04, "wood fiber", 0.06], ["plastic foam", 0.03, "clay with straw", 0.12]] as const);
        const inFirst = rings(a, a + t) / kg + rings(a + t, a + 2 * t) / kb, outFirst = rings(a, a + t) / kb + rings(a + t, a + 2 * t) / kg, best = `The ${good} inside, right on the pipe`;
        return {
          question: `A hot pipe has a radius of ${num(a)} cm. It gets two layers of insulation, each ${num(t)} cm thick: one of ${good} with K = ${kg} and one of ${bad} with K = ${kb}. Which order loses less heat, if the temperatures at the pipe and on the outside stay the same?`,
          right: { text: best, value: best, why: "The inner layer counts for more, because the heat is crowded into a small ring there. So that's where the better insulator belongs." },
          wrong: [
            { text: "The order makes no difference", value: "The order makes no difference", why: "In a flat wall that's true. But around a pipe, a centimeter close in resists more than one farther out.", mistake: "flat-for-round" },
            { text: `The ${good} outside, where it covers the larger area`, value: "outside", why: "It does cover more there. But where the area is large the heat is spread thin, so a good insulator has less to hold back.", mistake: "part-left-out" },
          ],
          solution: ["The heat has to cross both layers in a row, so their resistances add. For a round layer the resistance goes as ln(outer/inner) / K.", `Inner layer: ln(${num(a + t)}/${num(a)}) = ${num(Math.log((a + t) / a))}. Outer layer: ln(${num(a + 2 * t)}/${num(a + t)}) = ${num(Math.log((a + 2 * t) / (a + t)))}. So the inner one has the larger logarithm.`, `The larger logarithm should be divided by the smaller K, so the ${good} goes inside.`, `The sums are ${num(inFirst)} with it inside and ${num(outFirst)} with it outside, and a larger resistance means a smaller loss.`],
          sense: `The better order loses ${num(100 * (1 - outFirst / inFirst), 2)}% less, with the same two materials and the same thicknesses.`,
          proof: () => (solve((h) => h * inFirst - 60, 0, 1000) < solve((h) => h * outFirst - 60, 0, 1000) ? best : "outside"),
        };
      }
      const a = r.pick([0.4, 0.5, 0.6, 0.8, 1]), q = r.pick([3, 4, 5, 6]), b = a * q, kappa = r.pick([2.1, 2.3, 2.5, 3, 4]), one = 55.6, C = (one * kappa) / Math.log(q);
      return orChoose(r, {
        question: `A pipe of length L loses H = 2π K L (T₁ − T₂) / ln(b/a). The charge on a cable follows the same formula with κ ε₀ in place of K, and 2π ε₀ is ${one} picofarads per meter. A cable has a wire with a radius of ${num(a)} mm, plastic with κ = ${kappa}, and a shield with a radius of ${num(b)} mm. How many picofarads does each meter have? (That's how much charge it holds for each volt.)`,
        right: { value: C, why: `The charge for each volt is 2π ε₀ κ / ln(b/a) = ${one} × ${kappa} / ln ${q} = ${num(C)} pF per meter.` },
        wrong: [
          slip((one * kappa) / q, `You divided by the ratio ${q}, but the rule uses its logarithm.`, "wrong-power", `${one} × ${kappa} / ${q} = ${num((one * kappa) / q)}`),
          slip((one * kappa) / (q - 1), "You treated the plastic as a flat layer on the wire. But it's much thicker than the wire's radius, so that's far off.", "flat-for-round", `${one} × ${kappa} × ${num(a)} / ${num(b - a)} = ${num((one * kappa) / (q - 1))}`),
          slip(one / Math.log(q), "κ is missing. It goes where K was, so the material counts.", "part-left-out", `${one} / ${num(Math.log(q), 4)} = ${num(one / Math.log(q))}`),
        ],
        typed: { unit: "pF", hint: "Heat for each degree becomes charge for each volt. The radii only show up as a ratio." },
        solution: ["Translate: heat H becomes charge, degrees become volts, and K becomes κ ε₀.", "So for one volt, the charge on one meter is 2π ε₀ κ / ln(b/a).", `The ratio of the radii is ${num(b)} / ${num(a)} = ${q}, and ln ${q} = ${num(Math.log(q), 4)}.`, `${one} × ${kappa} / ${num(Math.log(q), 4)} = ${num(C)} pF.`],
        sense: "A real antenna cable has between 50 and 100 pF per meter. If you know the pipe, you know the cable.",
        // Volts for a given charge, ring by ring.
        proof: () => 1 / area((x) => 1 / (one * kappa * x), a, b),
      });
    },
  },
  {
    id: "images", name: "A mirror image for a surface",
    spot: "There's a heater, a charge or a source near a flat surface, and the surface lets nothing through or is held at one value.",
    teach: [
      "Hold a candle in front of a large mirror in a dark room. The wall behind you gets brighter, just as if a second candle stood behind the glass, equally far away. There's nothing behind the glass, but on your side you can't tell the difference.",
      "A surface that lets no heat through does the same to heat. The heat that would have gone out comes back into the ground, as if it came from a twin of the heater, equally far away on the other side. So imagine the twin there, forget the surface, and add the warming from the two.",
      "Some surfaces are held at a fixed temperature instead, by melting ice or running water, so the warming there has to be zero. To cancel the heater everywhere on the surface, you need a twin that absorbs as much heat as the heater gives off. So this image has the opposite sign, like the image of a charge in metal.",
      "And how much does one heater warm a place? By a fixed number divided by the straight-line distance r. Three meters away it warms a third as much as one meter away.",
    ],
    see: {
      demo: { plot: "groundheat" },
      guess: "The heater is 2 m deep, under a cover that lets no heat out, and it warms the ground directly above it by 6 °C. Put it twice as deep, at 4 m. How much will it warm the ground there now? And how far to the side do you have to go until only half of that is left?",
      saw: "It's 3 °C, half as much, because the heater and its image are both twice as far away. Half of that is left 6.9 m to the side, where before it was 3.5 m. Compare the two curves as well. With the cover the warming is twice as large everywhere on the ground, not only above the heater.",
    },
    plan: [
      "Ask what the surface does. If nothing can cross it, the image is equal. If it's held at a fixed value, the image is opposite.",
      "Draw the image as far behind the surface as the source is in front of it.",
      "Find the straight-line distance from the source to your place, and from the image to your place.",
      "Work out what each one does there by itself: a number divided by its distance.",
      "Add the two with their signs. If two surfaces meet at a corner, there are more images.",
    ],
    say: {
      ask: "The image isn't really there. How can something that doesn't exist warm the ground?",
      points: ["The real cause is the heat that the surface sends back", "In the ground, the image makes the same temperatures as the surface does", "With the image nothing crosses the surface, just as it should be", "Only one answer fits all the edges, so this is the right one"],
      model: "The image doesn't warm anything. The cover does, because it lets no heat out, so the heat has to turn back into the ground. But the image gives exactly the same temperatures in the ground, because with it nothing crosses the surface either. There's only one answer that fits all the edges, so it doesn't matter how I found it. It's the right one.",
    },
    step: "A mirror image that heats",
    before: { lesson: "dipoles", what: "the mirror for charges: a charge in front of a metal plate and its image" },
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE);
      if (level === 1) {
        const near = r.pick([1, 1.5, 2, 2.5, 3, 4, 5]), k = r.pick([1, 1, 1.5, 2, 3, 4]), a = near * k, at = r.pick([1, 1.5, 2, 3, 4, 5, 6]) * k, ice = r.chance(0.3), T = at / k;
        const [cover, seal] = ice ? r.pick([["by melting ice, which keeps the whole surface at 0 °C", ""], ["by a pond whose water keeps the surface at one temperature", ""]] as const) : r.pick([["a thick blanket that lets no heat out", "blanket"], ["a thick layer of foam that lets no heat out", "foam"], ["a thick layer of straw that lets practically no heat out", "straw"]] as const);
        if (a > 8) return null;
        const story = `Deep in rock, a small heater warms a place ${num(near)} m away by ${num(at)} °C. Now the same heater lies ${num(a)} m below flat ground that's covered ${ice ? "" : "with "}${cover}. By how much does it warm the ground directly above it?`;
        const reach = k === 1 ? `At ${num(a)} m the heater alone gives ${num(at)} °C.` : `The warming goes as 1/r. At ${num(a)} m, which is ${num(k)} times as far, the heater alone gives ${num(at)} / ${num(k)} = ${num(T)} °C.`;
        if (ice) return {
          question: story,
          right: { text: "0 °C", value: 0, why: "The surface is held at its temperature. The image absorbs heat, and on the surface it takes away exactly what the heater gives." },
          wrong: [
            { ...slip(2 * T, "That's the answer for a surface that lets nothing through. This one is held at a fixed temperature, so the image is opposite.", "image-sign", `${num(T)} + ${num(T)} = ${num(2 * T)}`), text: `${num(2 * T)} °C` },
            { ...slip(T, "That's what the heater does alone. But the surface takes part too, and it carries off whatever arrives.", "part-left-out", `The heater alone: ${num(T)} °C`), text: `${num(T)} °C` },
          ],
          solution: ["First ask what the surface does. Here it stays at one temperature, no matter what arrives from below.", "So the warming on it has to be zero. An image that absorbs as much heat as the heater gives off makes that happen at every spot on the surface.", `${num(T)} − ${num(T)} = 0. The ground gets warmer only below the surface.`],
          sense: "The heat does come out here. It melts the ice or goes into the water, but the surface keeps its temperature.",
          proof: () => { const t = 1 / a - 1 / Math.hypot(0, -a); return t; },
        };
        return orChoose(r, {
          question: story,
          right: { value: 2 * T, why: `${reach} The image is just as far away and adds the same: ${num(T)} + ${num(T)} = ${num(2 * T)} °C.` },
          wrong: [
            slip(T, `That's the heater alone. The heat that can't get out through the ${seal} warms the ground as well.`, "part-left-out", `The heater alone: ${num(T)} °C`),
            slip(0, "That's what a surface held at a fixed temperature does. This one lets nothing through, so its image is an equal heater.", "image-sign", `${num(T)} − ${num(T)} = 0`),
            slip(1.5 * T, `You put the image twice as far away. It's ${num(2 * a)} m from the heater, but only ${num(a)} m from the ground.`, "sideways-for-straight", `${num(T)} + ${num(T)} / 2 = ${num(1.5 * T)}`),
            ...(k === 1 ? [] : [slip((2 * at) / (k * k), "The flow of heat falls off as 1/r², but the warming only as 1/r.", "wrong-power", `${num(at)} / ${num(k * k)} = ${num(at / k / k)}, and twice that is ${num((2 * at) / k / k)}`), slip(2 * at, `You doubled the ${num(at)} °C, but the ground is ${num(a)} m from the heater, not ${num(near)} m.`, "sideways-for-straight", `2 × ${num(at)} = ${num(2 * at)}`)]),
          ],
          typed: { unit: "°C", hint: "The surface acts like a second, equal heater above it. How far is that one from the spot?" },
          solution: [reach, "Nothing can cross the surface, so its image is an equal heater, as far above the ground as the real one is below.", `The spot is ${num(a)} m from each of them, so together they warm it by ${num(T)} + ${num(T)} = ${num(2 * T)} °C.`],
          sense: "That's twice the warming you'd get in open rock, because the heat has only half of the space to go to.",
          proof: () => 2 * tail((s) => (near * at * s) / (s * s + a * a) ** 1.5, 0),
        });
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const [a, x, d] = r.pick(TRIPLES), c = r.pick([4, 5, 6, 8, 10, 12, 15, 20, 24]), T = (2 * c) / d;
          return orChoose(r, {
            question: `Deep in even rock, a small heater warms a place 1 m away by ${c} °C. Now it lies ${num(a)} m below ground that's covered so that no heat gets out. By how much does it warm a spot on the ground ${num(x)} m to the side of the point directly above it?`,
            right: { value: T, why: `The straight-line distance is √(${num(a)}² + ${num(x)}²) = ${num(d)} m, from the heater and from its image. Each one warms the spot by ${c} / ${num(d)} = ${num(c / d)} °C, so together that's ${num(T)} °C.` },
            wrong: [
              slip(c / d, "That's the heater alone. Its image warms the spot by the same amount.", "part-left-out", `${c} / ${num(d)} = ${num(c / d)}`),
              slip((2 * c) / x, `You used the distance along the ground. But the heat goes straight through the rock, and that distance is ${num(d)} m.`, "sideways-for-straight", `2 × ${c} / ${num(x)} = ${num((2 * c) / x)}`),
              slip((2 * c) / a, "You used the depth. That's right only directly above the heater.", "sideways-for-straight", `2 × ${c} / ${num(a)} = ${num((2 * c) / a)}`),
              slip((2 * c) / (a + x), "You added the two sides. The slanted distance is shorter than that.", "sideways-for-straight", `2 × ${c} / (${num(a)} + ${num(x)}) = ${num((2 * c) / (a + x))}`),
              slip((2 * c) / d / d, "The flow falls off as 1/r², but the warming only as 1/r.", "wrong-power", `2 × ${c} / ${num(d)}² = ${num((2 * c) / d / d)}`),
            ],
            typed: { unit: "°C", hint: "Draw the right triangle: down, along the ground, and straight through the rock." },
            solution: [`Down and along are at a right angle, so the straight-line distance is √(${num(a * a)} + ${num(x * x)}) = √${num(d * d)} = ${num(d)} m.`, `The warming goes as 1/r, so the heater alone gives ${c} / ${num(d)} = ${num(c / d)} °C there.`, "No heat crosses the surface, so the image is an equal heater above the ground, just as far from the spot.", `Together that's 2 × ${num(c / d)} = ${num(T)} °C.`],
            sense: `Directly above the heater it's ${num((2 * c) / a)} °C, and to the side it has to be less.`,
            // Walk in along the ground from far away and add up the slopes of both.
            proof: () => 2 * tail((s) => (c * s) / (s * s + a * a) ** 1.5, x),
          });
        }
        const back = r.chance(0.4), n = r.pick([2, 2, 3, 4, 5]), a = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6]), x = a * Math.sqrt(n * n - 1), given = round(x, 3), part = ["", "", "half", "a third", "a quarter", "a fifth"][n], right = back ? given / Math.sqrt(n * n - 1) : x;
        return orChoose(r, {
          question: back ? `${who} walks over ground that lets no heat out and measures how much warmer it is than elsewhere. At ${num(given)} m from the warmest spot, the warming has dropped to ${part}. How deep below the warmest spot is the small heater?` : `A small heater lies ${num(a)} m below ground that lets no heat out. How far does ${who} have to walk from the point directly above it until the warming of the ground is only ${part} of what it is there?`,
          right: { value: right, why: `${capital(part)} of the warming means ${n} times the straight-line distance. That makes the distance along the ground √(${n * n} − 1) = ${num(Math.sqrt(n * n - 1))} times the depth.` },
          wrong: [
            slip(back ? given / n : a * n, `${capital(part)} of the warming means ${n} times the straight-line distance, not ${n} times the depth along the ground.`, "sideways-for-straight", back ? `${num(given)} / ${n} = ${num(given / n)}` : `${n} × ${num(a)} = ${num(n * a)}`),
            slip(back ? given * Math.sqrt(n * n - 1) : a / Math.sqrt(n * n - 1), `The factor ${num(Math.sqrt(n * n - 1))} went to the wrong side. The distance along the ground has to be longer than the depth.`, "upside-down", back ? `${num(given)} × ${num(Math.sqrt(n * n - 1))} = ${num(given * Math.sqrt(n * n - 1))}` : `${num(a)} / ${num(Math.sqrt(n * n - 1))} = ${num(a / Math.sqrt(n * n - 1))}`),
            slip(back ? given / Math.sqrt(n - 1) : a * Math.sqrt(n - 1), "You used a 1/r² rule, which is right for the flow. The warming falls off as 1/r.", "wrong-power", back ? `${num(given)} / √(${n} − 1) = ${num(given / Math.sqrt(n - 1))}` : `√(${n} − 1) × ${num(a)} = ${num(a * Math.sqrt(n - 1))}`),
          ],
          typed: { unit: "m", hint: `The warming goes as 1 over the straight-line distance. So where ${part} of it is left, that distance is ${n} times the depth.` },
          solution: ["The heater and its image are equally far from every spot on the ground, so the warming goes as 1 over that one distance.", `Directly above the heater, the distance is the depth a. For ${part} of the warming it has to be ${n} a.`, `Pythagoras: a² + x² = ${n * n} a², so x² = ${n * n - 1} a² and x = ${num(Math.sqrt(n * n - 1))} a.`, back ? `Here x is ${num(given)} m, so a = ${num(given)} / ${num(Math.sqrt(n * n - 1))} = ${num(right)} m.` : `With a = ${num(a)} m that's ${num(right)} m.`],
          sense: back ? "You didn't need to know how strong the heater is. The width of the warm spot alone tells you the depth." : "The image doubles the warming everywhere, so it doesn't change this distance.",
          proof: () => (back ? solve((q) => 1 / Math.hypot(q, given) - 1 / q / n, 0.01 * given, 10 * given) : solve((q) => 1 / a / n - 1 / Math.hypot(a, q), 0, 20 * a)),
        });
      }
      const kind = r.int(0, 2), c = r.pick([6, 8, 9, 10, 12, 15, 18, 20, 24, 30]);
      if (kind === 0) {
        const a = r.pick([2, 3, 4, 5, 6]), z = r.pick([1, 2, 3, 4].filter((q) => q < a)), ice = r.chance(0.5), one = c / (a - z), two = c / (a + z), T = ice ? one - two : one + two;
        return orChoose(r, {
          question: `Deep in even rock, a small heater warms a place 1 m away by ${c} °C. Now it lies ${a} m below flat ground. The ground is ${ice ? "covered with melting ice, which keeps the surface at 0 °C" : "covered with thick insulation that lets no heat out"}. By how much does the heater warm the rock at a depth of ${z} m, directly above it?`,
          right: { value: T, why: `The heater is ${a - z} m away and gives ${num(one, 4)} °C. The image is ${a} + ${z} = ${a + z} m away and ${ice ? "takes away" : "adds"} ${num(two, 4)} °C.` },
          wrong: [
            slip(ice ? one + two : one - two, ice ? "The surface is held at a fixed temperature, so the image absorbs heat, and you have to subtract its part." : "Nothing crosses the surface, so the image is an equal heater, and you have to add its part.", "image-sign", `${num(one, 4)} ${ice ? "+" : "−"} ${num(two, 4)} = ${num(ice ? one + two : one - two)}`),
            slip(one, "That's the heater alone. But the surface changes the temperatures in the rock as well.", "part-left-out", `${c} / ${a - z} = ${num(one, 4)}`),
            slip(ice ? 0 : 2 * one, ice ? "The warming is zero on the surface. Below it the heater is closer than the image, so something is left." : `You doubled it, which is right on the surface. But here the image is ${a + z} m away and does less.`, "sideways-for-straight", ice ? `${num(one, 4)} − ${num(one, 4)} = 0` : `2 × ${num(one, 4)} = ${num(2 * one)}`),
          ].filter((w) => w.value > 0),
          typed: { unit: "°C", hint: `The image is ${a} m above the ground. How far is it from a place ${z} m below the ground?` },
          solution: [`The heater is ${a} − ${z} = ${a - z} m from the place, so alone it gives ${c} / ${a - z} = ${num(one, 4)} °C.`, `The image is ${a} m above the ground, so it's ${a} + ${z} = ${a + z} m from the place. Its part is ${c} / ${a + z} = ${num(two, 4)} °C.`, ice ? "The surface is held at one temperature, so the image absorbs heat, and we subtract its part." : "Nothing can cross the surface, so the image is an equal heater, and we add its part.", `${num(one, 4)} ${ice ? "−" : "+"} ${num(two, 4)} = ${num(T)} °C.`],
          sense: ice ? "That's less than in endless rock, because the ice carries heat away." : "That's more than in endless rock, because the cover holds the heat back.",
          proof: () => tail((s) => c * s * (1 / (s * s + (a - z) ** 2) ** 1.5 + (ice ? -1 : 1) / (s * s + (a + z) ** 2) ** 1.5), 0),
        });
      }
      if (kind === 1) {
        const [p, q, d] = r.pick(TRIPLES), T = (4 * c) / d;
        return orChoose(r, {
          question: `A large block of rock has two flat faces that meet at a right angle, and both are covered so that no heat gets out. A small heater inside is ${num(p)} m from one face and ${num(q)} m from the other. In endless rock it would warm a place 1 m away by ${c} °C. By how much does it warm the nearest point on the edge where the faces meet?`,
          right: { value: T, why: `Two faces make three images: one behind each face and one across the corner. With the heater that's four, all √(${num(p)}² + ${num(q)}²) = ${num(d)} m from the edge, and each gives ${c} / ${num(d)} = ${num(c / d)} °C.` },
          wrong: [
            slip((3 * c) / d, "You counted one image for each face. But each image also has an image in the other face, across the corner.", "part-left-out", `3 × ${c} / ${num(d)} = ${num((3 * c) / d)}`),
            slip((2 * c) / d, "That's right for one covered face, but here there are two.", "part-left-out", `2 × ${c} / ${num(d)} = ${num((2 * c) / d)}`),
            slip(c / d, "That's the heater alone, as in endless rock.", "part-left-out", `${c} / ${num(d)} = ${num(c / d)}`),
            slip((4 * c) / (p + q), "You added the two distances. The straight line to the edge is shorter.", "sideways-for-straight", `4 × ${c} / (${num(p)} + ${num(q)}) = ${num((4 * c) / (p + q))}`),
          ],
          typed: { unit: "°C", hint: "Think of two mirrors that meet at a right angle, with a candle between them. How many candles do you see?" },
          solution: [`The edge is √(${num(p * p)} + ${num(q * q)}) = ${num(d)} m from the heater.`, "Each face needs an equal image behind it, so that makes two.", "But the image behind the first face also has to be balanced at the second one. So there's a third image across the corner, and with it nothing crosses either face.", `All four are equally far from the edge: 4 × ${c} / ${num(d)} = ${num(T)} °C.`],
          sense: "The heat has only a quarter of the space to go to, so the warming is four times as large as in endless rock.",
          proof: () => { let sum = 0; for (const x of [p, -p]) for (const y of [q, -q]) sum += tail((s) => (c * s) / (s * s + x * x + y * y) ** 1.5, 0, 1000); return sum; },
        });
      }
      const [a, x, d] = r.pick(TRIPLES), H = r.pick([200, 300, 400, 500, 600, 800, 1000]), flow = (2 * H * x) / (4 * Math.PI * d ** 3), one = H / (4 * Math.PI * d * d);
      return orChoose(r, {
        question: `A small heater gives off ${num(H)} W and lies ${num(a)} m below ground that lets no heat out, so at the surface the heat has to stream along the ground. How strong is this flow ${num(x)} m to the side of the point directly above the heater, in watts per square meter?`,
        right: { value: flow, why: `At ${num(d)} m, the heater and the image each send H / (4π r²) = ${num(one)} W through a square meter. Only the share ${num(x)}/${num(d)} of each runs along the ground, and those two parts add.` },
        wrong: [
          slip(2 * one, "You added the two flows like plain numbers. But they come in at a slant, one from below and one from above, and only the parts along the ground add.", "sideways-for-straight", `2 × ${num(one)} = ${num(2 * one)}`),
          slip((one * x) / d, "That's the heater alone. The image adds an equal part along the ground.", "part-left-out", `${num(one)} × ${num(x)} / ${num(d)} = ${num((one * x) / d)}`),
          slip((2 * one * a) / d, "You took the share that points up and down. Those two parts cancel at the surface.", "sideways-for-straight", `2 × ${num(one)} × ${num(a)} / ${num(d)} = ${num((2 * one * a) / d)}`),
        ],
        typed: { unit: "W/m²", hint: "A flow is an arrow. Split the heater's arrow and the image's arrow into a part along the ground and a part that points up or down." },
        solution: [`The spot is √(${num(a * a)} + ${num(x * x)}) = ${num(d)} m from the heater and from its image.`, `Alone, each one sends ${num(H)} / (4π × ${num(d * d)}) = ${num(one, 4)} W through a square meter that faces it.`, "The heater's arrow slants upward and the image's slants downward. The up and down parts cancel, and the parts along the ground add.", `The share along the ground is ${num(x)}/${num(d)}, so the flow is 2 × ${num(one, 4)} × ${num(x)} / ${num(d)} = ${num(flow)} W for each square meter.`],
        sense: "Directly above the heater this flow is zero, because the two arrows point exactly against each other there.",
        // The slope of the summed temperatures, taken in a tiny step along the ground.
        proof: () => { const t = (s: number) => (2 * H) / (4 * Math.PI * Math.hypot(a, s)), h = 1e-4; return (t(x - h) - t(x + h)) / (2 * h); },
      });
    },
  },
  {
    id: "sheet", name: "No bump without a push",
    spot: "There's something without a source inside, like a stretched sheet, a block without a heater, or empty space. Or you have two slopes and a tension, and you want to know what's left over.",
    teach: [
      "Pull a scarf tight by its two ends. It's straight, and however you wiggle your hands, you can't give it a hump in the middle that stays. For that, somebody has to push from below, and the more it bends at the hump, the harder they have to push.",
      "That's because a stretched thing pulls each of its pieces both ways. If the piece is on an even slope, the two pulls cancel, no matter how steep it is. Something is left over only when the slope on one side is different from the slope on the other.",
      "You can also say it with neighbors. A free point of a sheet is exactly at the average height of the points around it, and an average is never above all of them or below all of them. So a free point is never the top of a hump or the bottom of a dimple.",
      "The same goes for temperature and voltage. If a point is warmer than the average around it, there must be a heater there. And in empty space the voltage has no pit where a charge could rest.",
    ],
    see: {
      demo: { plot: "relaxing" },
      guess: "Read the volts as heights. A strip of rubber is held at 0 on the left and at 100 on the right, and it starts out with the wrong shape. In every round, each point moves to the average of its two neighbors. What shape is left after many rounds, and does a bump or a dip survive? Raise the rounds from 2 to 40.",
      saw: "After 2 rounds the middle hasn't moved yet. After 10 it's at 21, and after 40 it's at nearly 49, close to the true 50. Every bend gets worn away until the strip is straight, and its highest and lowest points are at the ends, where it's held.",
    },
    plan: [
      "Ask if something pushes there, like a rod, a weight, a heater or a charge.",
      "If nothing does, the point is at the average of its surroundings, so it can't be a peak or a pit.",
      "If something does, look at the two edges of a small piece. At each one, the upward part is the pull times the slope.",
      "Take the difference of the two, and divide by the area if you want the push on each square meter.",
    ],
    say: {
      ask: "Could I shape a room so cleverly that one spot in the air stays warmer than everything around it, without a heater there?",
      points: ["At a warmest spot every neighbor is cooler", "So heat would run out on every side", "Without a source, nothing replaces it", "It's the same for sheets and voltages, whatever shape the edges have"],
      model: "No. If one spot were the warmest, all its neighbors would be cooler, and heat would run out of it on every side. Nothing there makes new heat, so it would cool until it wasn't the warmest anymore. The shape of the walls doesn't matter, because I only looked at the spot and its neighbors. The warmest place is always at an edge or at a heater.",
    },
    step: "What a bend leaves over",
    before: { lesson: "finding-fields", what: "why each point in empty space has the average voltage of its neighbors" },
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE);
      if (level === 1) {
        if (r.chance(0.5)) {
          const [story, unit, what, base] = r.pick([["The temperatures in a thin metal plate have settled, and no heat is made in it", "°C", "temperature", 30], ["The voltage was measured in empty space", "V", "voltage", 50], ["A rubber sheet hangs free inside its frame, and its weight doesn't matter", "mm", "height", 40], ["Water creeps steadily through wet sand, and nobody pumps there", "kPa", "pressure", 60]] as const);
          const vals = Array.from({ length: 4 }, () => base + r.int(-18, 18)), sum = vals.reduce((p, q) => p + q), mean = sum / 4, high = Math.max(...vals), low = Math.min(...vals);
          if (sum % 2 || high - low < 12) return null;
          return orChoose(r, {
            question: `${story}. Four places are close around a point, equally far to the left, right, front and back. The ${what} there is ${vals.slice(0, 3).join(", ")} and ${vals[3]} ${unit}. What is it at the point in the middle?`,
            right: { value: mean, why: `There's no source there, so the middle has the average: ${sum} / 4 = ${num(mean)} ${unit}.` },
            wrong: [
              slip((high + low) / 2, "You took the middle between the highest and the lowest. But the other two neighbors count just as much.", "part-left-out", `(${high} + ${low}) / 2 = ${num((high + low) / 2)}`),
              slip(high, "Then it would be as high as its highest neighbor and get pulled down by the others. It couldn't stay there.", "bump-by-itself", `The highest of them is ${high}`),
              slip(sum, "That's the sum of the four. Now divide it by four.", "stopped-early", `${vals.join(" + ")} = ${sum}`),
              slip(low, "Then it would be as low as its lowest neighbor, with nothing to hold it down.", "bump-by-itself", `The lowest of them is ${low}`),
            ],
            typed: { unit, hint: "Without a source, how does a point compare with its neighbors?" },
            solution: ["There's no source at this point, so whatever comes in from the higher neighbors goes out to the lower ones.", "That only balances if the middle has the average of the four.", `(${vals.join(" + ")}) / 4 = ${sum} / 4 = ${num(mean)} ${unit}.`],
            sense: `It's between ${low} and ${high}, as every average is.`,
            // The flows to the four neighbors must add up to nothing.
            proof: () => solve((m) => vals.reduce((s, v) => s + (m - v), 0), low - 1, high + 1),
          });
        }
        const [story, spot, right, tricky, small] = r.pick([
          ["A thin soap film sits in a bent loop of wire, and its weight doesn't matter", "Can a bump rise in the middle of it, higher than everything around it", "bump", "the wire is bent wildly enough", "bump"],
          ["Nothing makes heat in a thick block of stone, and its faces are held at different temperatures", "Can a spot deep inside be hotter than everything around it", "hot spot", "the faces are heated in the right pattern", "hot spot"],
          ["A box has walls at many different voltages and no charge inside", "Can the voltage have a pit in the middle, a place lower than everything around it", "pit", "the walls are shaped cleverly", "pit"],
          ["A block of graphite lies between several neutron sources, with none inside it", "Can the neutrons be more crowded at one spot inside than everywhere around it", "crowded spot", "the sources outside are placed well", "crowded spot"],
          ["Water sits in wet sand between several wells and ponds, and nothing is pumped in or out in between", "Can its pressure be highest at one spot in the middle of the sand", "peak", "the ponds lie in the right places", "peak"],
        ] as const);
        const ok = `No, not without a source at that spot`;
        return {
          question: `${story}. ${who} waits until everything has settled. ${spot}?`,
          right: { text: ok, value: ok, why: "Around a spot like that everything slopes the same way on every side, so the pulls or flows can't balance." },
          wrong: [
            { text: `Yes, if ${tricky}`, value: "edges", why: `The edges do decide the whole shape, but they can't do this. At a ${right} all the neighbors are on the same side, and that can never balance.`, mistake: "bump-by-itself" },
            { text: `Yes, but only a very small ${small}`, value: "small", why: "The size doesn't matter. Even a tiny one gets flattened in the same way.", mistake: "bump-by-itself" },
          ],
          solution: ["Look only at the spot and its neighbors. Without a source, it has the average value of what's around it.", "An average is always between the largest and the smallest of its numbers, so it can't be above all of them or below all of them.", `So a ${right} needs a source right there. Otherwise the extremes are at the edges.`],
          sense: "This is true for any shape of the edges, because we never used the edges.",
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
            question: `A square piece of a rubber sheet has edges of ${s} m. The tension pulls with ${tau} N on each meter of edge. Going to the right the sheet rises, with a slope of ${num(left)} at the left edge and ${num(right)} at the right edge. From front to back it's level. How large is the ${up ? "downward" : "upward"} push on each square meter that holds this piece at rest?`,
            right: { value: f, why: `The slope changes by ${num(change)} over ${s} m, which is ${num(change / s)} for each meter. Times the tension that's ${tau} × ${num(change / s)} = ${num(f)} N on each square meter.` },
            wrong: [
              slip((tau * right) / s, "You used the slope at one edge. But the other edge pulls the opposite way, and you have to subtract that.", "slope-for-bend", `${tau} × ${num(right)} / ${s} = ${num((tau * right) / s)}`),
              slip((tau * (left + right)) / s, "You added the two edges. But on a sheet that rises to the right, the right edge pulls up and the left edge pulls down.", "slope-for-bend", `${tau} × (${num(left)} + ${num(right)}) / ${s} = ${num((tau * (left + right)) / s)}`),
              slip(net, `That's what's left over on the whole little piece. The question asks for each square meter, and the piece has only ${num(s * s)} of them.`, "stopped-early", `${num(F)} × ${num(change)} = ${num(net)} N`),
              slip(tau * change, `You didn't divide the change of slope by the ${s} m over which it happens. What counts is the change of slope for each meter.`, "stopped-early", `${tau} × ${num(change)} = ${num(tau * change)}`),
            ],
            typed: { unit: "N/m²", hint: "The upward part of a pull is the pull times the slope. The two edges pull opposite ways, so take the difference." },
            solution: [`Each edge is pulled with ${tau} × ${s} = ${num(F)} N, along the sheet.`, `Right edge: ${num(F)} × ${num(right)} = ${num(F * right)} N up. Left edge: ${num(F)} × ${num(left)} = ${num(F * left)} N down.`, `That leaves ${num(net)} N ${up ? "up" : "down"}, on ${s} × ${s} = ${num(s * s)} square meters.`, `That's ${num(net)} / ${num(s * s)} = ${num(f)} N for each square meter, so something has to push just as hard ${up ? "down" : "up"}.`],
            sense: `If both slopes were ${num(left)}, nothing would be left over, however steep the sheet was. ${up ? "This piece curves upward like a bowl, so it takes a weight to hold it." : "This piece curves downward like a hill, so it takes a push from below."}`,
            // Walk across in 100 small steps, bending under a push all the way, and arrive with the right slope.
            proof: () => solve((q) => { let m = 0; for (let i = 0; i < 100; i++) m += (q / tau) * (s / 100); return m - change; }, 0, 1000),
          });
        }
        const names = ["A", "B", "C"], hot = r.int(60, 90), low = r.int(20, 40), extra = r.pick([4, 6, 8, 10]);
        const around = (m: number) => { const p = r.int(3, 15), q = r.int(3, 15); return [m + p, m - q, m - p, m + q]; };
        const plain = [hot, around(hot)] as const, plain2 = [low, around(low)] as const, m = r.int(42, 56), source = [m, around(m - extra)] as const;
        const placed = r.shuffle([[plain, "hot"], [plain2, "low"], [source, "yes"]] as const), text = (w: string) => `At point ${names[placed.findIndex((p) => p[1] === w)]}`;
        const [thing, maker, unit] = r.pick([["The temperatures in a metal plate have settled", "a small heater", "°C"], ["The voltage was measured in a space where there may be charges", "a plus charge", "V"], ["The heights of a stretched sheet were measured", "a rod that pushes up", "mm"]] as const);
        return {
          question: `${thing}. Here are three points, each with its four neighbors to the left, right, front and back. ${placed.map(([[v, n]], i) => `Point ${names[i]} is at ${v} ${unit}, and its neighbors are at ${n.join(", ")}.`).join(" ")} At which of them is there ${maker}?`,
          right: { text: text("yes"), value: "yes", why: `Its neighbors average ${num(m - extra)}, but the point itself is at ${m}. That's ${extra} above its surroundings, so something must be holding it up there.` },
          wrong: [
            { text: text("hot"), value: "hot", why: `It has the largest value, ${hot}. But its neighbors average ${hot} too, so as much comes in as goes out.`, mistake: "roles-mixed", work: [`(${plain[1].join(" + ")}) / 4 = ${hot}`] },
            { text: text("low"), value: "low", why: `It has the smallest value, ${low}, but that's just the average of its neighbors. So there's no source and no drain either.`, mistake: "roles-mixed", work: [`(${plain2[1].join(" + ")}) / 4 = ${low}`] },
          ],
          solution: ["You can tell a source by how far a point stands above the average of its neighbors, not by how high it is.", `The point at ${hot} has neighbors that average ${hot}, and the one at ${low} has neighbors that average ${low}. Both are in balance.`, `The point at ${m} has neighbors that average (${source[1].join(" + ")}) / 4 = ${num(m - extra)}. It stands ${extra} higher.`, `So more flows out of it than in, and there must be ${maker} there.`],
          sense: "A high place isn't a source. A place that's higher than the average around it is one.",
          proof: () => placed.map(([[v, n], w]) => [n.reduce((s, x) => s + (v - x), 0), w] as const).toSorted((p, q) => q[0] - p[0])[0][1],
        };
      }
      if (r.chance(0.5)) {
        const a = r.pick([1, 1.5, 2, 2.5, 3]), q = r.pick([4, 5, 6, 8, 10, 12, 15]), b = a * q, tau = r.pick([40, 50, 60, 80, 100, 120]), F = r.pick([1, 1.5, 2, 2.5, 3, 4, 5, 6]), u = (100 * F * Math.log(q)) / (2 * Math.PI * tau);
        if (F / (2 * Math.PI * tau * a * 0.01) > 0.35) return null;
        return orChoose(r, {
          question: `A round rubber sheet with a radius of ${num(b)} cm is fixed at its rim under a tension of ${tau} N for each meter. In the middle, a round post with a radius of ${num(a)} cm pushes it up with ${num(F)} N. How many centimeters does the post raise the sheet? Think of the hot pipe.`,
          right: { value: u, why: `Each ring passes on the whole ${num(F)} N, so the slope is F / (2π r τ), a fixed number times 1/r. That adds up to F ln(b/a) / (2π τ) = ${num(F)} × ${num(Math.log(q), 4)} / (2π × ${tau}) = ${num(u / 100)} m.` },
          wrong: [
            slip((100 * F * (q - 1)) / (2 * Math.PI * tau), "You let the slope at the post continue all the way to the rim. But the rings get longer, so the sheet gets flatter on the way out.", "flat-for-round", `${num(F)} / (2π × ${num(a / 100)} × ${tau}) = ${num((100 * F) / (2 * Math.PI * tau * a))}`, `Times ${num(b - a)} cm that is ${num((100 * F * (q - 1)) / (2 * Math.PI * tau))}`),
            slip((100 * F) / tau, "Force over tension has the right unit, but it ignores how large the post and the sheet are.", "part-left-out", `${num(F)} / ${tau} = ${num(F / tau)} m`),
            slip((100 * F * q) / (2 * Math.PI * tau), "You used the ratio of the radii. A slope of 1/r adds up to its logarithm.", "wrong-power", `${num(F)} × ${q} / (2π × ${tau}) = ${num((F * q) / (2 * Math.PI * tau))} m`),
          ],
          typed: { unit: "cm", hint: "Height plays the part of temperature, the push plays the heat, and the tension plays K. Every ring has to pass on the whole push." },
          solution: [`Nothing touches the sheet between the post and the rim, so every ring around the post passes on the whole push of ${num(F)} N.`, `A ring of radius r has 2π r meters of edge. Its upward pull is 2π r × τ × slope, and that has to be ${num(F)} N.`, "So the slope goes as 1/r, just like the slope of the temperature around a pipe, and it adds up to a logarithm: height = F ln(b/a) / (2π τ).", `ln(${num(b)}/${num(a)}) = ${num(Math.log(q), 4)}. The height is ${num(F)} × ${num(Math.log(q), 4)} / (2π × ${tau}) = ${num(u / 100)} m, or ${num(u)} cm.`],
          sense: `At the post the slope is ${num(F / (2 * Math.PI * tau * a * 0.01), 2)}, which is still gentle enough for the rule to work.`,
          proof: () => 100 * area((x) => F / (2 * Math.PI * x * tau), a, b),
        });
      }
      const film = r.chance(0.35), sheet = !film && r.chance(0.5), P = r.pick(film ? [0.5, 1, 1.5, 2] : sheet ? [5, 8, 10, 15] : [20, 30, 50, 80, 100]), A = r.pick(film ? [2, 3, 4] : sheet ? [20, 30, 40] : [100, 150, 200]), T = film ? 0.05 : r.pick(sheet ? [40, 50, 60, 80] : [800, 1000, 1500]);
      const [unit, k] = film || sheet ? ["mm", 1000] : ["cm", 100], a = A / 100, u = (k * P * a * a) / (4 * T), edge = (P * a) / (2 * T), press = `${num(P)} N on each square meter`;
      if (edge > 0.35) return null;
      return orChoose(r, {
        question: `${film ? `A round soap film with a radius of ${A} cm is pulled with ${T} N on each meter of its rim. ${who} blows on it gently and evenly, with ${press}` : sheet ? `A round rubber sheet with a radius of ${A} cm is stretched with ${T} N on each meter of its rim. Its own weight presses with ${press}` : `A round tarp with a radius of ${num(a)} m is stretched with ${num(T)} N on each meter of its rim. Rainwater lies on it evenly and presses with ${press}`}. How many ${unit === "mm" ? "millimeters" : "centimeters"} does that move its middle?`,
        right: { value: u, why: `The slope grows evenly from zero in the middle to p a / (2 τ) = ${num(edge)} at the rim. On average it's half of that, so the middle moves by p a² / (4 τ) = ${num(u / k)} m.` },
        wrong: [
          slip(2 * u, "You used the slope at the rim for the whole distance. In the middle the slope is zero, so on average it's only half as large.", "flat-for-round", `${num(edge)} × ${num(a)} = ${num((2 * u) / k)} m`),
          slip(4 * u, "The letters are right, but a number that comes from the shape is missing. The disk has an area of π a², its rim is 2π a long, and the average slope is half of the slope at the rim.", "part-left-out", `${num(P)} × ${num(a)}² / ${num(T)} = ${num((4 * u) / k)} m`),
          slip(u / k, `That's right in meters. Now turn it into ${unit === "mm" ? "millimeters" : "centimeters"}.`, "stopped-early", `${num(u / k)} m`),
        ],
        typed: { unit, hint: "Take a circle of radius r in the sheet. The pull around its edge has to hold the push on its area. How does the slope grow with r?" },
        solution: ["Take a circle of radius r around the middle. The push on it is p π r².", "Only the pull along its edge can hold it: 2π r × τ × slope. So the slope is p r / (2 τ), which grows evenly from zero in the middle.", `At the rim it's ${num(P)} × ${num(a)} / (2 × ${num(T)}) = ${num(edge)}. Between the middle and the rim it's half of that on average.`, `So the middle moves by ½ × ${num(edge)} × ${num(a)} = ${num(u / k)} m, or ${num(u)} ${unit}.`],
        sense: "It's the ball full of neutrons again. A source spread evenly gives a slope that grows evenly, so the shape is a parabola.",
        // Ring after ring, each with its own slope, from the push on what lies inside it.
        proof: () => { let [h, load] = [0, 0]; const n = 2000, w = a / n; for (let i = 0; i < n; i++) { const x = (i + 0.5) * w; load += P * 2 * Math.PI * x * w; h += (load / (2 * Math.PI * (x + w / 2) * T)) * w; } return h * k; },
      });
    },
  },
  {
    id: "source-ball", name: "A ball full of sources",
    spot: "A whole ball makes heat or neutrons, or is charged, evenly all through, and you're asked about the center, the edge or a place farther out.",
    teach: [
      "Think of a round town where every house sends one car out into the country each minute. As you drive outward from the middle, there are more and more houses behind you, so the traffic grows. At the last house it's heaviest. Out in the country no new cars join, and they spread over more and more roads, so the traffic thins out again.",
      "It's the same in the ball. Inside, the flow through each square meter grows evenly with r, from zero at the center to its largest value at the edge. Outside it falls off as 1/r², and out there you can't tell if it comes from a large ball or from a single point.",
      "The number of neutrons, or the temperature, is the height of a hill whose slope goes with this flow. At the center the hill is flat on top, because no direction is different there. Toward the edge it gets steeper, and outside it runs out as 1/r.",
      "One number is worth remembering: the center is one and a half times as high as the edge, counted from far away. The climb from far away to the edge is one part, and the climb from the edge to the center is half a part.",
    ],
    see: {
      demo: { plot: "neutronball" },
      guess: "The ball has a radius of 1.5 m, and its center is at 1.00. Now pack the same sources into a ball with half that radius, 0.75 m. What happens at the center? And what happens 4 m away? Guess, then move the slider.",
      saw: "The center goes up to 2.00, twice as high, and the edge goes from 0.67 to 1.33. At 4 m nothing changes at all, because outside the ball the curve is always the same 1/r. And whatever the size, the center is one and a half times as high as the edge.",
    },
    plan: [
      "Mark the place. Is it inside or outside the ball?",
      "For the flow, count the sources that are closer to the center than your place, and spread what they make over the sphere through it.",
      "Inside, the flow goes as r. Outside, it goes as 1/r².",
      "For the height (temperature, number or voltage), use 1/r outside. The center is 1.5 times as high as the edge.",
      "That works only if the material is the same inside and outside. If it isn't, work out the two climbs one at a time.",
    ],
    say: {
      ask: "The neutrons are most crowded at the center of the ball. So why is there no flow right there?",
      points: ["A flow needs a slope, not a height", "At the center every direction looks the same", "The hill is flat at its top", "The flow grows outward, because there are more sources behind you"],
      model: "Neutrons flow from more to less, so what matters is how quickly the number changes, not how large it is. At the very center the hill has its flat top. No direction is different from any other, so there's no way for them to flow. Farther out there are more and more sources behind me, and everything they send out has to come past. So the flow is strongest at the edge.",
    },
    step: "The center and the edge",
    before: { lesson: "gauss-law", what: "the field inside and outside a ball that's filled evenly with charge" },
    make: (r, level): Made | null => {
      const [ball, above, unit, vals] = r.pick([
        ["Deep inside cool rock, a ball of rock makes a little heat, evenly all through. It conducts just as well as the rock around it", "warmer than the rock far away", "°C", [6, 9, 12, 15, 18, 21, 24, 27, 30, 36, 45]],
        ["Neutron sources are mixed evenly into a ball in the middle of a very large block of graphite. Far away there are practically no neutrons", "neutrons in each cubic centimeter", "", [60, 90, 120, 150, 180, 240, 300, 600, 900]],
        ["A cloud of dust in the shape of a ball is charged evenly all through. Far away the voltage is zero", "volts", "V", [30, 60, 90, 120, 150, 240, 300, 600, 900]],
        ["Deep in wet sand there's a loose tangle of thin leaking hoses in the shape of a ball. Water seeps out evenly all through it, and far away you notice nothing", "kPa of extra pressure", "kPa", [3, 6, 9, 12, 15, 18]],
      ] as const), C = r.pick(vals), e = (2 * C) / 3, show = (v: number) => (unit === "°C" ? `${num(v)} °C ${above}` : `at ${num(v)} ${above}`);
      if (level === 1) {
        if (r.chance(0.55)) {
          const out = r.chance(0.5), right = out ? e : C, given = out ? C : e;
          return orChoose(r, {
            question: `${ball}. ${out ? "The center" : "The edge"} of the ball is ${show(given)}. What about ${out ? "its edge" : "its center"}, measured in the same way?`,
            right: { value: right, why: `The center is one and a half times as high as the edge: ${num(given)} ${out ? "/" : "×"} 1.5 = ${num(right)}.` },
            wrong: [
              slip(out ? C * 1.5 : e / 1.5, "You went the wrong way. The center is highest, because everything flows away from it.", "upside-down", `${num(given)} ${out ? "×" : "/"} 1.5 = ${num(out ? C * 1.5 : e / 1.5)}`),
              slip(out ? C / 2 : e * 2, "You took a factor of two. But the center is higher by only half of what the edge has, not by all of it.", "wrong-power", `${num(given)} ${out ? "/" : "×"} 2 = ${num(out ? C / 2 : e * 2)}`),
              slip(given, "It isn't the same all through the ball. Everything flows outward, and a flow needs a slope.", "roles-mixed", `Still ${num(given)}`),
              slip(out ? C / 3 : e / 2, "That's only the climb from the edge to the center.", "stopped-early", out ? `${num(C)} / 3 = ${num(C / 3)}` : `${num(e)} / 2 = ${num(e / 2)}`),
            ],
            typed: { unit, hint: "As you go in from the edge, the slope shrinks evenly to zero. How much more does the hill climb there?" },
            solution: ["Outside, the height goes as 1/r. So at the edge it equals the slope there times the radius.", "On the way in the slope shrinks evenly to zero, so on average it's half as steep. That makes the climb inside half of the height at the edge.", `So the center is 1.5 times as high as the edge. ${out ? `That puts the edge at ${num(C)} / 1.5 = ${num(e)}.` : `That puts the center at 1.5 × ${num(e)} = ${num(C)}.`}`],
            sense: "You didn't need the size of the ball. The factor is one and a half for a pea and for a planet.",
            proof: () => { const flow = (s: number) => (s < 1 ? s : 1 / s ** 2), rest = tail(flow, 1), inner = area(flow, 0, 1); return (given * (out ? rest : rest + inner)) / (out ? rest + inner : rest); },
          });
        }
        const [thing, says, u] = r.pick([["Neutron sources are spread evenly through a ball in a large block of graphite", (n: string) => `${n} neutrons cross each square centimeter in a second`, ""], ["A ball of compost makes heat evenly all through", (n: string) => `${n} watts cross each square meter`, "W"], ["A cloud of dust in the shape of a ball is charged evenly all through", (n: string) => `the field is ${n} volts per meter`, "V/m"]] as const);
        const f = r.pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5]] as const), a = f[1] * r.pick([5, 10, 15, 20]), x = (a * f[0]) / f[1], j = f[1] * r.pick(u === "W" ? [2, 3, 4, 5] : [20, 30, 40, 60, 100]), right = (j * f[0]) / f[1];
        return orChoose(r, {
          question: `${thing}. The ball has a radius of ${a} cm. At its edge ${says(String(j))}. What is this number inside the ball, ${x} cm from the center?`,
          right: { value: right, why: `Inside, the flow grows evenly with the distance from the center. ${x} of ${a} cm is ${f[0]}/${f[1]} of the way, and ${f[0]}/${f[1]} of ${j} is ${num(right)}.` },
          wrong: [
            slip((j * f[1] ** 2) / f[0] ** 2, "You used 1/r², the rule for outside. In here some of the sources are farther out than this place, and they don't count.", "outside-rule-inside", `${j} × (${a}/${x})² = ${num((j * f[1] ** 2) / f[0] ** 2)}`),
            slip((j * f[0] ** 3) / f[1] ** 3, "You took the share of the sources that are closer in. But what they send out also has a smaller sphere to cross.", "stopped-early", `(${f[0]}/${f[1]})³ × ${j} = ${num((j * f[0] ** 3) / f[1] ** 3)}`),
            slip(j, "There are fewer sources behind you here than at the edge, so the flow is weaker.", "part-left-out", `Still ${j}`),
          ],
          typed: { unit: u, hint: "The number of sources inside goes with r³, and the sphere they have to cross goes with r²." },
          solution: [`Only the sources within ${x} cm count, and their number goes with r³.`, "What they make crosses the sphere of that radius, and its area goes with r².", `r³ over r² is r. So at ${x} cm the flow is ${f[0]}/${f[1]} of what it is at the edge: ${num(right)}${u ? ` ${u}` : ""}.`],
          sense: "At the very center it's zero, and at the edge it's strongest.",
          proof: () => { const inside = (q: number) => area((s) => 4 * Math.PI * s * s, 0, q, 400) / (4 * Math.PI * q * q); return (j * inside(x)) / inside(a); },
        });
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const outside = r.chance(0.5), k = r.pick([2, 3, 4, 5]), f = r.pick([0.2, 0.4, 0.5, 0.6, 0.8]), right = outside ? e / k : (e * (3 - f * f)) / 2, places = ["", "", "two", "three", "four", "five"];
          return orChoose(r, {
            question: outside ? `${ball}. The center of the ball is ${show(C)}. What about a place ${places[k]} radii from the center?` : `${ball}. The edge of the ball is ${show(e)}. What about a place inside, ${num(100 * f)}% of the way from the center to the edge?`,
            right: { value: right, why: outside ? `The edge is at ${num(C)} / 1.5 = ${num(e)}. Outside it falls off as 1/r, so at ${places[k]} radii it's ${num(e)} / ${k} = ${num(right)}.` : `Inside, the hill is a parabola, (3 − (r/a)²) / 2 times the edge. With r/a = ${f} that's ${num((3 - f * f) / 2, 4)} × ${num(e)} = ${num(right)}.` },
            wrong: outside ? [
              slip(C / k, "You used 1/r starting from the center. But that curve holds only outside the ball, so start at the edge.", "outside-rule-inside", `${num(C)} / ${k} = ${num(C / k)}`),
              slip(e / k / k, "The flow falls off as 1/r², but the height only as 1/r.", "wrong-power", `${num(e)} / ${k * k} = ${num(e / k / k)}`),
              slip(e, "That's the edge of the ball. From there it keeps falling.", "stopped-early", `${num(C)} / 1.5 = ${num(e)}`),
            ] : [
              slip(e / f, "You used 1/r, the rule for outside. At the center it would give you something infinitely large.", "outside-rule-inside", `${num(e)} / ${f} = ${num(e / f)}`),
              slip(e * (1.5 - f / 2), "You let it fall evenly from the center to the edge. But the slope starts at zero, so at first it hardly falls.", "wrong-power", `${num(e)} × (1.5 − ${num(f / 2)}) = ${num(e * (1.5 - f / 2))}`),
              slip(1.5 * e, "That's the center.", "stopped-early", `1.5 × ${num(e)} = ${num(1.5 * e)}`),
              slip(e * f, "It's highest at the center, not at the edge. The flow grows on the way out, but the height falls.", "roles-mixed", `${f} × ${num(e)} = ${num(e * f)}`),
            ],
            typed: { unit, hint: outside ? "First go from the center to the edge. Then use the rule for outside." : "The slope grows evenly from the center, so the hill is a parabola. The center is 1.5 times as high as the edge." },
            solution: outside ? ["Two rules meet at the edge, so go there first.", `The center is 1.5 times as high as the edge, so the edge is at ${num(C)} / 1.5 = ${num(e)}.`, `Outside, the ball acts like a point, and the height goes as 1/r. At ${places[k]} times the radius it's ${num(e)} / ${k} = ${num(right)}.`] : [`The center is at 1.5 × ${num(e)} = ${num(1.5 * e)}, and from there to the edge it falls by ${num(e / 2)}.`, "The slope grows evenly from zero, so the fall goes with the square of the distance.", `At ${num(100 * f)}% of the way, ${f}² = ${num(f * f)} of the fall is used up: ${num(f * f)} × ${num(e / 2)} = ${num((f * f * e) / 2)}.`, `So at that place it's ${num(1.5 * e)} − ${num((f * f * e) / 2)} = ${num(right)}.`],
            sense: outside ? `If all the sources sat at a single point, you'd get the same ${num(right)} there.` : `It's between the edge, ${num(e)}, and the center, ${num(1.5 * e)}.`,
            proof: () => { const flow = (s: number) => (s < 1 ? s : 1 / s ** 2), rest = tail(flow, 1), inner = area(flow, 0, 1); return outside ? (C * tail(flow, k)) / (rest + inner) : (e * (rest + area(flow, f, 1))) / rest; },
          });
        }
        const heat = r.chance(0.5), S = r.pick(heat ? [6, 9, 12, 15, 18, 24, 30] : [600, 900, 1200, 1500, 3000]), a = r.pick(heat ? [0.6, 0.8, 1, 1.2] : [0.2, 0.3, 0.4, 0.5]), out = r.chance(0.5), x = round(a * r.pick(out ? [1.5, 2, 2.5, 3] : [0.25, 0.5, 0.75]), 3), J = out ? (S * a ** 3) / (3 * x * x) : (S * x) / 3, u = heat ? "W" : "neutrons";
        const other = out ? (S * x) / 3 : (S * a ** 3) / (3 * x * x);
        return orChoose(r, {
          question: heat ? `A ball-shaped heap of compost with a radius of ${num(a)} m is buried in earth. It makes ${S} W of heat in each cubic meter, evenly all through. How many watts cross each square meter ${num(x)} m from its center once things are steady?` : `Inside a large block of graphite there's a ball with a radius of ${num(a)} m, where sources send out ${num(S)} neutrons a second in each cubic meter. How many neutrons cross each square meter in a second, ${num(x)} m from the center?`,
          right: { value: J, why: out ? `This place is outside, so all the sources count: S × 4π a³/3, spread over 4π r². That's ${num(S)} × ${num(a)}³ / (3 × ${num(x)}²) = ${num(J)}.` : `This place is inside, so only the sources within ${num(x)} m count. That gives S r / 3 = ${num(S)} × ${num(x)} / 3 = ${num(J)}.` },
          wrong: [
            slip(other, out ? "You used S r / 3, the rule for inside. But past the edge there are no more sources to add." : "You counted all the sources in the ball, but the ones farther out than this place don't count.", "outside-rule-inside", out ? `${num(S)} × ${num(x)} / 3 = ${num(other)}` : `${num(S)} × ${num(a)}³ / (3 × ${num(x)}²) = ${num(other)}`),
            slip((S * 4 * Math.PI * Math.min(a, x) ** 3) / 3, "That's everything that comes out each second. You still have to divide it among the square meters of the sphere.", "stopped-early", `${num(S)} × 4π × ${num(Math.min(a, x))}³ / 3 = ${num((S * 4 * Math.PI * Math.min(a, x) ** 3) / 3)}`),
            slip((S * a) / 3, "That's the flow at the edge of the ball.", "sideways-for-straight", `${num(S)} × ${num(a)} / 3 = ${num((S * a) / 3)}`),
          ],
          typed: { unit: u, hint: "Which sources are closer to the center than this place? Spread what they make over the sphere through it." },
          solution: [`This place is ${out ? "outside" : "inside"} the ball, so ${out ? "all the sources count" : `only the sources within ${num(x)} m count`}: ${num(S)} × 4π × ${num(Math.min(a, x))}³ / 3 = ${num((S * 4 * Math.PI * Math.min(a, x) ** 3) / 3)} each second.`, `What they make crosses the sphere through this place, which has 4π × ${num(x)}² = ${num(4 * Math.PI * x * x)} square meters.`, `Divide, and you get ${num(J)} ${u} through each square meter.`],
          sense: `At the edge it's ${num((S * a) / 3)}. ${out ? "Farther out it's spread thinner." : "Closer in there's less behind it."}`,
          proof: () => area((s) => (s < a ? S * 4 * Math.PI * s * s : 0), 0, x, 6000) / (4 * Math.PI * x * x),
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const S = r.pick([4, 5, 6, 8, 10, 12, 15]), a = r.pick([0.5, 0.6, 0.8, 1, 1.2]), K = r.pick([0.2, 0.25, 0.3, 0.4, 0.5]), T = r.pick([15, 18, 20, 25, 30]), climb = (S * a * a) / (6 * K), t = T + climb, [what, where] = r.pick([["heap of compost", "in a garden"], ["ball of damp hay", "in a barn"], ["ball of silage", "on a farm"]] as const);
        if (climb < 1.5 || t > 60) return null;
        return orChoose(r, {
          question: `A round ${what} ${where} has a radius of ${num(a)} m. It makes ${S} W in each cubic meter, evenly all through, and has K = ${K}. Its surface is at ${T} °C. How warm is the center once things are steady?`,
          right: { value: t, why: `At the edge the slope is S a / (3 K) = ${num((S * a) / (3 * K))} degrees per meter. On the way in it shrinks evenly to zero, so the climb is half of that times ${num(a)} m, or ${num(climb)} degrees.` },
          wrong: [
            slip(T + 2 * climb, "You used the slope at the edge for the whole way in. But it shrinks to zero toward the center, so take half.", "flat-for-round", `${num((S * a) / (3 * K))} × ${num(a)} = ${num(2 * climb)}`, `${T} + ${num(2 * climb)} = ${num(T + 2 * climb)}`),
            slip(1.5 * T, "The factor 1.5 counts from the temperature far away, in the same material. Here you know the temperature of the surface instead, and the outside is something else.", "conditions-unchecked", `1.5 × ${T} = ${num(1.5 * T)}`),
            slip(climb, "That's how much warmer the center is than the surface.", "stopped-early", `${S} × ${num(a)}² / (6 × ${K}) = ${num(climb)}`),
            slip(T, "Heat is made in there and has to flow out, so there has to be a slope.", "roles-mixed", `Still ${T}`),
          ],
          typed: { unit: "°C", hint: "The flow at the edge is S a / 3. Divide it by K and you have the slope there. How large is the slope on average on the way in?" },
          solution: [`All the heat made inside crosses the surface, so S × 4π a³/3 over 4π a² gives S a / 3 = ${num((S * a) / 3)} W on each square meter.`, `Divide that by K to get the slope at the edge: ${num((S * a) / 3)} / ${K} = ${num((S * a) / (3 * K))} degrees per meter.`, "Toward the center the flow shrinks evenly to zero, and so does the slope. On average it's half of what it is at the edge.", `The climb is ½ × ${num((S * a) / (3 * K))} × ${num(a)} = ${num(climb)} degrees, so the center is at ${T} + ${num(climb)} = ${num(t)} °C.`],
          sense: "The climb goes with the square of the radius. That's why a small heap stays cool, while a very large pile of damp hay can get hot enough to burn.",
          proof: () => { let [q, made] = [T, 0]; const n = 4000, w = a / n; for (let i = 0; i < n; i++) { const s = (i + 0.5) * w; made += S * 4 * Math.PI * s * s * w; q += (made / (4 * Math.PI * s * s * K)) * w; } return q; },
        });
      }
      if (kind === 1) {
        const [k1, k2, inside, outside] = r.pick([[3, 1.5, "granite", "clay"], [2, 1, "sandstone", "dry earth"], [3, 6, "granite", "quartz rock"], [2, 3, "sandstone", "granite"], [1.5, 3, "clay", "granite"], [1, 3, "coal and slate", "granite"], [4, 2, "dolomite", "sandstone"], [1.5, 6, "clay", "rock salt"]] as const), edge = r.pick([4, 6, 8, 10, 12, 15, 18, 20, 24, 30]), climb = (edge * k2) / (2 * k1), t = edge + climb;
        return orChoose(r, {
          question: `A ball of ${inside} with K = ${k1} makes a little heat, evenly all through. The ${outside} all around it has K = ${k2} and makes none. The edge of the ball is ${edge} °C warmer than the rock far away. How much warmer than the rock far away is its center?`,
          right: { value: t, why: `In the same material the climb inside would be half of ${edge}. But the ball conducts ${num(k1 / k2)} times as well as its surroundings, so the climb is ${num(edge / 2)} / ${num(k1 / k2)} = ${num(climb)}, and ${edge} + ${num(climb)} = ${num(t)} °C.` },
          wrong: [
            slip(1.5 * edge, "The factor 1.5 works when the ball and its surroundings conduct alike. Here they don't.", "conditions-unchecked", `1.5 × ${edge} = ${num(1.5 * edge)}`),
            slip(edge + (edge * k1) / (2 * k2), "You swapped the two conductivities. A ball that conducts better needs less of a slope inside.", "upside-down", `${edge} + ${num(edge / 2)} × ${k1} / ${k2} = ${num(edge + (edge * k1) / (2 * k2))}`),
            slip(climb, "That's only the climb from the edge to the center.", "stopped-early", `${num(edge / 2)} × ${k2} / ${k1} = ${num(climb)}`),
          ],
          typed: { unit: "°C", hint: "The heat that crosses the edge is the same on both sides of it. How do the two slopes compare there?" },
          solution: [`Outside, the warming goes as 1/r, so just outside the edge the slope is ${edge} degrees for each radius.`, `The same heat crosses the edge from the inside, so K times the slope has to agree. That makes the slope just inside ${edge} × ${k2} / ${k1} = ${num(2 * climb)} for each radius.`, `Toward the center it shrinks evenly to zero, so the climb over one radius is half of that: ${many(climb, "degree")}.`, `Center: ${edge} + ${num(climb)} = ${num(t)} °C above the rock far away.`],
          sense: k1 > k2 ? "The ball conducts better than what's around it, so it's more even inside than the factor 1.5 would say." : "The ball conducts worse than what's around it, so more heat piles up inside than the factor 1.5 would say.",
          proof: () => { const outer = tail((s) => 1 / (3 * k2 * s * s), 1), inner = area((s) => s / (3 * k1), 0, 1); return edge * (1 + inner / outer); },
        });
      }
      const k = r.pick([2, 3, 4, 5]), more = r.chance(0.5), times = ["", "", "twice", "three times", "four times", "five times"][k], right = more ? C * k * k : C * k;
      return orChoose(r, {
        question: more ? `${ball}. The center of the ball is ${show(C)}. Another ball has ${times} the radius, with its sources packed just as densely. What about its center?` : `${ball}. The center of the ball is ${show(C)}. Now the same sources, no more and no fewer, are packed into a ball with only ${["", "", "half", "a third of", "a quarter of", "a fifth of"][k]} the radius. What about its center?`,
        right: { value: right, why: more ? `There are ${k * k * k} times the sources, and the edge is ${k} times as far out: ${k * k * k} / ${k} = ${k * k} times as high.` : `Outside nothing changes, but the 1/r curve now continues to an edge ${k} times closer in. So the edge and the center are both ${k} times as high.` },
        wrong: more ? [
          slip(C * k ** 3, `It's true that there are ${k ** 3} times as many sources. But they're also spread over a larger ball, and the edge is farther out.`, "wrong-power", `${num(C)} × ${k}³ = ${num(C * k ** 3)}`),
          slip(C * k, "It grows faster than that. The flow at the edge grows, and the way in gets longer as well.", "wrong-power", `${num(C)} × ${k} = ${num(C * k)}`),
          slip(C, "More sources in all have to pile up more.", "part-left-out", `Still ${num(C)}`),
        ] : [
          slip(C, "It's true that nothing changes far away. But the hill now keeps rising closer to the center.", "outside-rule-inside", `Still ${num(C)}`),
          slip(C * k ** 3, `The sources are packed ${k ** 3} times as densely, but the ball of them is also much smaller.`, "wrong-power", `${num(C)} × ${k}³ = ${num(C * k ** 3)}`),
          slip(C * k * k, `The flow at the edge is ${k * k} times as strong. But the distance from there to the center is ${k} times shorter.`, "wrong-power", `${num(C)} × ${k}² = ${num(C * k * k)}`),
        ],
        typed: { unit, hint: "The height at the edge is (all the sources) / (4π D a), or the partner of that. And the center is 1.5 times as high." },
        solution: ["Outside, the ball acts like a point, so the height at the edge goes as (all the sources) / (radius).", more ? `The sources go with the volume, so there are ${k}³ = ${k ** 3} times as many. Divided by ${k} times the radius, that makes the edge ${k * k} times as high.` : `The sources stay the same, and the radius is ${k} times smaller. So the edge is ${k} times as high.`, `The center is always 1.5 times as high as the edge, so it grows by the same factor: ${num(C)} × ${more ? k * k : k} = ${num(right)}.`],
        sense: more ? "So the center of a large ball is much higher than that of a small one made of the same stuff." : "If you packed it all into a single point, the center would be infinitely high. That's the 1/r curve without a ball.",
        proof: () => { const top = (S: number, q: number) => tail((s) => (S * q ** 3) / (3 * s * s), q) + area((s) => (S * s) / 3, 0, q); return (C * top(more ? 1 : k ** 3, more ? k : 1 / k)) / top(1, 1); },
      });
    },
  },
  {
    id: "past-a-ball", name: "A smooth stream past a ball", concept: true,
    spot: "Water, air or heat streams past something round. You're asked for a speed close to it, or why the pretty answer doesn't fit a real river.",
    teach: [
      "Think of a crowd walking down a wide street with a round fountain in the middle. The people heading straight for it have to stop and turn aside. The ones passing at its sides get company and have to hurry, because now more people have to get through beside the fountain. A few steps farther out nobody notices anything.",
      "The formula says the same thing. It takes the even stream and adds one extra piece, a dipole at the center of the ball. Straight ahead of the ball, the dipole works against the stream and leaves v₀ (1 − a³/r³), which is zero at the ball. Out to the side it helps, and there you get v₀ (1 + a³/(2r³)), which is 1.5 v₀ at the ball.",
      "The extra piece fades as one over the distance cubed. Two radii from the center an eighth of it is left, and three radii away one part in 27.",
      "Now look at the list of conditions: no whirls, no squeezing, nothing goes in, and the water slides along freely. For a stream like that the answer is right. But a real river sticks to the stone and whirls behind it, and that's why it pushes. When a correct solution disagrees with nature, look for the broken condition, not for a mistake in the algebra.",
    ],
    see: {
      demo: { plot: "pastball" },
      guess: "One curve goes out to the side of the ball, and the other goes straight ahead of it, upstream. How far do you have to go until the stream is within one percent of its even speed? Guess for each curve, then move the reader outward.",
      saw: "To the side it's 1.063 at two radii and 1.009 at 3.75, so there you're within one percent. Straight ahead it's 0.875 at two radii and still only 0.981 at 3.75, so you have to go out to 4.75, where it's 0.991. The slowing in front reaches farther than the speeding up at the side, because the dipole is twice as strong straight ahead.",
    },
    plan: [
      "Ask what you're after: a speed in the ideal stream, or the reason why a real one behaves differently.",
      "For a speed, find the place. Is it ahead or behind, out to the side, or at an angle on the surface?",
      "Ahead, use v₀ (1 − a³/r³). To the side, use v₀ (1 + a³/(2r³)). On the ball, use 1.5 v₀ sin θ.",
      "If nature disagrees, go through the conditions: no whirls, no squeezing, nothing goes in, slides freely.",
    ],
    say: {
      ask: "If the calculation is right, why does it say that a river doesn't push a stone at all?",
      points: ["The calculation assumes a stream without whirls that slides along freely", "Then the flow behind the stone mirrors the flow in front, and the pushes cancel", "Real water sticks to the stone and tears off behind it", "The math is right, but for a different liquid"],
      model: "Because it's about a different liquid. It assumes water that slides along the stone without sticking and never whirls. Water like that closes up behind the stone just as it parted in front, so it presses equally from both sides. Real water sticks to the surface. Behind the stone that slow layer tears off and leaves a swirling wake with less pressure, and so the river pushes.",
    },
    step: "How fast along the ball?",
    before: { lesson: "dipoles", what: "a metal ball in an even field, where the same dipole was used with the opposite sign" },
    make: (r, level): Made | null => {
      const [stream, ball, v, u] = r.pick([["Water streams evenly", "a round stone", r.pick([0.2, 0.4, 0.5, 0.6, 0.8, 1, 1.2]), "m/s"], ["A gentle wind blows evenly", "a round balloon on a string", r.pick([1, 2, 3, 4, 5, 6]), "m/s"], ["Heat streams evenly through a block of metal", "a ball-shaped hole that no heat can cross", r.pick([20, 40, 60, 80, 100, 200]), "W/m²"], ["Water streams evenly", "a round buoy that's held deep under water", r.pick([0.3, 0.5, 0.7, 1]), "m/s"]] as const);
      const smooth = u === "m/s" ? "Ignore whirls and sticking. " : "", says = u === "m/s" ? "How fast is it" : "How strong is the flow";
      if (level === 1) {
        if (r.chance(0.5)) {
          const back = r.chance(0.35), given = back ? 1.5 * v : v, right = back ? v : 1.5 * v;
          return orChoose(r, {
            question: back ? `${stream} past ${ball}. ${smooth}Right at the side of the ball it reaches ${num(given)} ${u}. What is it far away from the ball?` : `${stream} at ${num(v)} ${u} past ${ball}. ${smooth}${says} right at the side of the ball?`,
            right: { value: right, why: `At the side of a ball, an ideal stream is one and a half times as strong as far away: ${num(v)} × 1.5 = ${num(1.5 * v)} ${u}.` },
            wrong: [
              slip(back ? 1.5 * given : v / 1.5, back ? "That goes the wrong way. The stream is strongest at the side of the ball, not far away." : "The ball doesn't slow the stream at its side. The same amount has to get through less room there.", back ? "upside-down" : "obstacle-slows", back ? `${num(given)} × 1.5 = ${num(1.5 * given)}` : `${num(v)} / 1.5 = ${num(v / 1.5)}`),
              slip(given, "It isn't the same in both places. At the side the ball takes away room, so whatever it blocks has to get past there too.", "part-left-out", `Still ${num(given)}`),
              slip(back ? given / 2 : v * 2, "The factor isn't two. The dipole adds only half of the stream, not all of it.", "wrong-power", back ? `${num(given)} / 2 = ${num(given / 2)}` : `2 × ${num(v)} = ${num(2 * v)}`),
              ...(back ? [] : [slip(v / 2, "Half of the stream is what the dipole adds there. The stream itself is there as well.", "stopped-early", `${num(v)} / 2 = ${num(v / 2)}`)]),
            ],
            typed: { unit: u, hint: "You have the even stream, and right at the side the dipole in the ball adds half of it." },
            solution: ["Two things add up at the side: the even stream and the dipole that stands for the ball.", "Beside a dipole the field points against its arrow, and here that means along with the stream. Right at the ball it's half as strong as the stream.", `Together that's 1 + ½ = 1.5 times the stream: ${num(1.5 * v)} ${u} at the side for ${num(v)} ${u} far away.`],
            sense: "It's like the wind at the corner of a building. Whatever the building blocks has to hurry past the side.",
            proof: () => { const [x, y] = pastBall(1, 90); return back ? given / Math.hypot(x, y) : v * Math.hypot(x, y); },
          });
        }
        return streamCases(r, 1);
      }
      if (level === 2) {
        if (r.chance(0.45)) return streamCases(r, 2);
        const kind = r.int(0, 2), d = r.pick([1.2, 1.5, 2, 2.5, 3]), deg = r.pick([20, 30, 40, 45, 50, 60, 70]), s = Math.sin((deg * Math.PI) / 180), cube = num(d ** 3, 4);
        const right = kind === 0 ? v * (1 + 0.5 / d ** 3) : kind === 1 ? v * (1 - 1 / d ** 3) : 1.5 * v * s;
        const where = kind === 0 ? `out to the side, ${d} radii from the center of the ball` : kind === 1 ? `straight ahead of the ball, upstream, ${d} radii from its center` : `on the surface of the ball, where the line from its center makes an angle of ${deg}° with the stream`;
        return orChoose(r, {
          question: `${stream} at ${num(v)} ${u} past ${ball}. ${smooth}${says} ${where}?`,
          right: { value: right, why: kind === 2 ? `On the surface it's 1.5 times the stream times the sine of the angle: 1.5 × ${num(v)} × ${num(s)} = ${num(right)} ${u}.` : `The dipole has faded to 1/${d}³ = ${num(1 / d ** 3)} of what it is at the ball. ${kind === 0 ? `To the side it adds half of that: 1 + ${num(0.5 / d ** 3)}` : `Ahead it takes that away: 1 − ${num(1 / d ** 3)}`}, times ${num(v)} is ${num(right)} ${u}.` },
          wrong: kind === 2 ? [
            slip(v * s, "That's the even stream alone. Along the surface the dipole adds half as much again.", "part-left-out", `${num(v)} × ${num(s)} = ${num(v * s)}`),
            slip(1.5 * v * Math.cos((deg * Math.PI) / 180), "You took the cosine, which gives the part pointing away from the center. At the surface that part is zero. For the part along the surface you need the sine.", "sideways-for-straight", `1.5 × ${num(v)} × ${num(Math.cos((deg * Math.PI) / 180))} = ${num(1.5 * v * Math.cos((deg * Math.PI) / 180))}`),
            slip(1.5 * v, "That holds only right at the side, at 90°.", "stopped-early", `1.5 × ${num(v)} = ${num(1.5 * v)}`),
          ] : kind === 0 ? [
            slip(v * (1 - 0.5 / d ** 3), "To the side the ball makes the stream faster, not slower, because there's less room for the same amount.", "obstacle-slows", `${num(v)} × (1 − ${num(0.5 / d ** 3)}) = ${num(v * (1 - 0.5 / d ** 3))}`),
            slip(v * (1 + 0.5 / d), "The extra piece belongs to a dipole, so it fades as one over the distance cubed.", "wrong-power", `${num(v)} × (1 + 0.5 / ${d}) = ${num(v * (1 + 0.5 / d))}`),
            slip(1.5 * v, `That's what you get right at the ball. At ${d} radii less of the extra speed is left.`, "stopped-early", `1.5 × ${num(v)} = ${num(1.5 * v)}`),
          ] : [
            slip(v * (1 - 1 / d), "The extra piece belongs to a dipole. It fades as one over the distance cubed, not one over the distance.", "wrong-power", `${num(v)} × (1 − 1/${d}) = ${num(v * (1 - 1 / d))}`),
            slip(v * (1 + 0.5 / d ** 3), "That's the rule for the side. Straight ahead the ball is in the way, so the stream gets weaker.", "sideways-for-straight", `${num(v)} × (1 + ${num(0.5 / d ** 3)}) = ${num(v * (1 + 0.5 / d ** 3))}`),
            slip(v / d ** 3, "That's how much is missing there. Subtract it from the even stream.", "stopped-early", `${num(v)} / ${cube} = ${num(v / d ** 3)}`),
            slip(v, "The ball still makes a difference a few radii away.", "part-left-out", `Still ${num(v)}`),
          ],
          typed: { unit: u, hint: kind === 2 ? "Along the surface it's 1.5 v₀ sin θ. At the very front the angle is 180°, and at the side it's 90°." : `The dipole fades as 1/r³. ${kind === 0 ? "To the side it helps, with half of its strength." : "Ahead it works against the stream."}` },
          solution: kind === 2 ? ["At the surface nothing goes into the ball, so everything runs along it.", `The even stream runs along the surface with the share sin θ = sin ${deg}° = ${num(s)}.`, `The dipole adds half as much again, so it's 1.5 × ${num(v)} × ${num(s)} = ${num(right)} ${u}.`] : ["Two things add up: the even stream and the dipole that stands for the ball.", `The dipole fades as one over the distance cubed. ${d}³ = ${cube}, so 1/${cube} = ${num(1 / d ** 3)} of it is left.`, kind === 0 ? `To the side it helps with half of its strength: 1 + ½ × ${num(1 / d ** 3)} = ${num(1 + 0.5 / d ** 3, 4)}.` : `Straight ahead it works against the stream: 1 − ${num(1 / d ** 3)} = ${num(1 - 1 / d ** 3, 4)}.`, `Times ${num(v)} that's ${num(right)} ${u}.`],
          sense: kind === 2 ? "At the front and at the back the sine is zero, so the stream stands still there." : kind === 0 ? `At the ball it would be ${num(1.5 * v)}, and far away ${num(v)}. This is in between.` : `At the ball it would be zero, and far away ${num(v)}. This is in between.`,
          proof: () => { const [x, y] = kind === 2 ? pastBall(1, deg) : pastBall(d, kind === 0 ? 90 : 180); return v * Math.hypot(x, y); },
        });
      }
      if (r.chance(0.5)) return streamCases(r, 3);
      const kind = r.int(0, 2);
      if (kind === 0) {
        const p = r.pick([1, 2, 3, 4, 5, 8, 10, 20]), side = r.chance(0.5), a = r.pick([5, 10, 20, 30, 40, 50]), d = Math.cbrt((side ? 50 : 100) / p);
        if (d < 1.2) return null;
        return orChoose(r, {
          question: `${stream} past ${ball}. Its radius is ${a} cm. ${smooth}You move away from it ${side ? "out to the side" : "straight ahead, upstream"}. How many centimeters from its center is the flow back to within ${p}% of its even strength?`,
          right: { value: a * d, why: `${side ? `To the side, the extra piece a³/(2r³) has to be ${p / 100}` : `Ahead, the missing piece a³/r³ has to be ${p / 100}`}. So r³ = ${num((side ? 50 : 100) / p)} a³, and r = ${num(d)} a.` },
          wrong: [
            slip((a * (side ? 50 : 100)) / p, "You let the extra piece fade evenly with the distance. But it fades as one over the distance cubed, so it's gone much sooner.", "wrong-power", `${side ? "0.5" : "1"} / ${p / 100} = ${num((side ? 50 : 100) / p)} radii`, `${num((side ? 50 : 100) / p)} × ${a} = ${num((a * (side ? 50 : 100)) / p)}`),
            slip(a * Math.sqrt((side ? 50 : 100) / p), "You took the square root, as for a single charge. But a dipole fades as one over the distance cubed, so take the cube root.", "wrong-power", `√${num((side ? 50 : 100) / p)} = ${num(Math.sqrt((side ? 50 : 100) / p), 4)} radii`, `${num(Math.sqrt((side ? 50 : 100) / p), 4)} × ${a} = ${num(a * Math.sqrt((side ? 50 : 100) / p))}`),
            slip(a * Math.cbrt((side ? 100 : 50) / p), side ? "That's the distance straight ahead. To the side the dipole is only half as strong." : "That's the distance to the side. Straight ahead the dipole is twice as strong.", "sideways-for-straight", `The cube root of ${num((side ? 100 : 50) / p)} is ${num(Math.cbrt((side ? 100 : 50) / p), 4)}`, `${num(Math.cbrt((side ? 100 : 50) / p), 4)} × ${a} = ${num(a * Math.cbrt((side ? 100 : 50) / p))}`),
            slip(a * d - a, "That's the distance from the surface. The question counts from the center.", "stopped-early", `${num(a * d, 4)} − ${a} = ${num(a * d - a)}`),
          ],
          typed: { unit: "cm", hint: side ? "The flow to the side is v₀ (1 + a³/(2r³)). Set the extra piece equal to the given percentage." : "The flow ahead is v₀ (1 − a³/r³). Set the missing piece equal to the given percentage." },
          solution: [side ? "Out to the side the flow is v₀ (1 + a³/(2r³)). The extra piece is a³/(2r³)." : "Straight ahead the flow is v₀ (1 − a³/r³). The missing piece is a³/r³.", `Set it equal to ${p}%, which is ${p / 100}. Then r³/a³ = ${side ? "1 / (2 × " : "1 / "}${p / 100}${side ? ")" : ""} = ${num((side ? 50 : 100) / p)}.`, `The cube root of that is ${num(d, 4)}, so r = ${num(d, 4)} × ${a} = ${num(a * d)} cm.`],
          sense: "Even to get within one percent, you don't have to go five radii out. A ball disturbs the stream around it much less than you might think.",
          proof: () => a * solve((q) => Math.abs(Math.hypot(...pastBall(q, side ? 90 : 180)) - 1) - p / 100, 1.001, 40),
        });
      }
      if (kind === 1) {
        const d = r.pick([1.2, 1.5, 2]), deg = r.pick([30, 45, 60, 120, 135, 150]), t = (deg * Math.PI) / 180, away = Math.cos(t) * (1 - 1 / d ** 3), along = Math.sin(t) * (1 + 0.5 / d ** 3), right = v * Math.hypot(away, along);
        return orChoose(r, {
          question: `${stream} at ${num(v)} ${u} past ${ball}. ${smooth}A place is ${d} radii from the center of the ball, and the line to it makes an angle of ${deg}° with the direction of the stream. ${says} there, with both parts put together?`,
          right: { value: right, why: `Away from the center it's ${num(v)} × ${num(Math.cos(t))} × (1 − 1/${d}³) = ${num(v * away)}, and across that line it's ${num(v)} × ${num(Math.sin(t))} × (1 + 1/(2 × ${d}³)) = ${num(v * along)}. The two are at a right angle, so square them, add, and take the square root: ${num(right)} ${u}.` },
          wrong: [
            slip(v * (Math.abs(away) + along), "The two parts are at a right angle, so you can't add them like plain numbers.", "sideways-for-straight", `${num(Math.abs(v * away))} + ${num(v * along)} = ${num(v * (Math.abs(away) + along))}`),
            slip(v * along, "That's only the part that runs around the ball. The part toward or away from the center is missing.", "part-left-out", `${num(v)} × ${num(Math.sin(t))} × ${num(1 + 0.5 / d ** 3, 4)} = ${num(v * along)}`),
            slip(Math.abs(v * away), "That's only the part toward or away from the center.", "part-left-out", `${num(v)} × ${num(Math.abs(Math.cos(t)))} × ${num(1 - 1 / d ** 3, 4)} = ${num(Math.abs(v * away))}`),
          ],
          typed: { unit: u, hint: "Two parts at a right angle: v₀ cos θ (1 − a³/r³) and v₀ sin θ (1 + a³/(2r³)). Then use Pythagoras." },
          solution: [`At ${d} radii, r³/a³ is ${num(d ** 3, 4)}, so a³/r³ = ${num(1 / d ** 3, 4)}.`, `Away from the center: ${num(v)} × cos ${deg}° × (1 − ${num(1 / d ** 3, 4)}) = ${num(v * away, 4)}.`, `Across that line: ${num(v)} × sin ${deg}° × (1 + ${num(0.5 / d ** 3, 4)}) = ${num(v * along, 4)}.`, `The two are at a right angle: √(${num(Math.abs(v * away), 4)}² + ${num(v * along, 4)}²) = ${num(right)} ${u}.`],
          sense: `Without the ball it would be ${num(v)} ${u}. Close to it, the value is somewhere between zero and ${num(1.5 * v)}.`,
          proof: () => v * Math.hypot(...pastBall(d, deg)),
        });
      }
      const h = r.pick([10, 20, 30, 40, 50, 60, 80, 100, 150, 200]), d = r.pick([1, 1, 1.5, 2]), right = h * (1 + 2 / d ** 3), at = d === 1 ? "right at its front" : `${d} radii from its center, straight ahead of it`;
      return orChoose(r, {
        question: `Heat streams evenly through a large block of stone, ${h} W through each square meter. Inside the stone is a ball of copper, which conducts so well that all of it has one temperature. How many watts cross each square meter ${at}? Think of a metal ball in an even electric field.`,
        right: { value: right, why: d === 1 ? `At the front of a metal ball the field is three times as strong as far away, and the flow of heat does the same: 3 × ${h} = ${num(right)} W.` : `The copper adds a dipole along the stream, twice as strong as the stream at its front and fading as 1/r³: ${h} × (1 + 2/${d}³) = ${num(right)} W.` },
        wrong: [
          slip(h * (1 - 1 / d ** 3) || h * 1.5, d === 1 ? "That's the side of a ball that lets nothing in. Copper draws the heat in, so the flow is strongest at its front." : "That's the rule for a ball that nothing can enter. Copper draws the heat in, so its dipole points the other way.", "image-sign", d === 1 ? `1.5 × ${h} = ${num(1.5 * h)}` : `${h} × (1 − 1/${d}³) = ${num(h * (1 - 1 / d ** 3))}`),
          slip(h, "That's the even stream. But heat gets through copper easily, so the flow crowds toward it.", "part-left-out", `Still ${h}`),
          slip((2 * h) / d ** 3, "That's what the copper adds. The even stream is there as well.", "stopped-early", `2 × ${h}${d === 1 ? "" : ` / ${d}³`} = ${num((2 * h) / d ** 3)}`),
        ],
        typed: { unit: "W", hint: "One temperature all over the ball is like one voltage all over a metal ball. How strong was the field at its front?" },
        solution: ["Start with the surface. The copper has one temperature all over, just as metal has one voltage. So this is like the metal ball in an even field, not the ball in the water.", "There the answer was the even field plus a dipole that points along with it. Straight ahead, the dipole gives 2 a³/r³ of the field.", d === 1 ? `At the ball r = a, so it's 1 + 2 = 3 times the even flow: ${num(right)} W.` : `At ${d} radii that's 2 / ${num(d ** 3, 4)} = ${num(2 / d ** 3)}, so the flow is ${h} × ${num(1 + 2 / d ** 3)} = ${num(right)} W.`],
        sense: "A ball that lets nothing in gives zero at its front, and one that conducts perfectly gives three times the stream. It all depends on what the surface does.",
        // Choose the dipole so that the ball is level all around, then take the slope of the hill.
        proof: () => { const hill = (m: number, x: number, y: number) => x + (m * x) / Math.hypot(x, y) ** 3, m = solve((q) => hill(q, Math.cos(0.7), Math.sin(0.7)) - hill(q, 0, 1), -5, 5); return (h * (hill(m, d + 1e-4, 0) - hill(m, d - 1e-4, 0))) / 2e-4; },
      });
    },
  },
  {
    id: "lamps", name: "Lamps in place of charges",
    spot: "Light falls on a table from lamps above it. Or something shrinks by the same factor with every step, like the ripple above a row of wires.",
    teach: [
      "Hold a flashlight close to a wall, then twice as far away. The spot gets twice as wide and twice as high, so the same light covers four times the area and is four times weaker. Now tilt the flashlight. The spot stretches out and gets weaker still. The first effect is 1/r², and the second is the cosine of the angle.",
      "The downward part of the field under a charge has the same two factors. So under many lamps, the brightness of a table changes from place to place exactly as the downward field does under charges in the same places.",
      "Rows of lamps make bright and dark stripes. How fast do they fade when you raise the lamps? Every point on the table gets a mixture of light from all the lamps, and the higher they hang, the more even the mixture gets. Each step up takes away the same share of whatever ripple is still there.",
      "That's why it's an exponential, e^(−2π h/b). Going up half a spacing divides the ripple by 23, and a whole spacing divides it by 23 × 23. With a law like this you multiply at each step, you never add.",
    ],
    see: {
      demo: { plot: "lampgrid" },
      guess: "The rows are 2 m apart, and the lamps hang only 0.5 m above the table. Under a lamp the light is 1.525 times the average, and between two rows it's 0.656 times. Now raise the lamps to 1 m, and then to 2 m. What will these two numbers be? Guess before you move the height.",
      saw: "At 1 m they're 1.090 and 0.917, and at 2 m they're 1.004 and 0.996. At half a spacing the ripple is about 9 percent, and the next half spacing makes it 23 times smaller. If you go higher than one spacing, your eyes won't notice any more difference.",
    },
    plan: [
      "One lamp or many? For one lamp, find the straight-line distance r and the angle from straight down.",
      "The light on the table goes as cos θ / r², and the cosine is the height over r.",
      "For several lamps, work out the light from each one at that place and add.",
      "For the ripple of many rows, the same step up always divides by the same factor, so multiply the factors.",
    ],
    say: {
      ask: "If I take two steps up and each one divides the ripple by 23, why isn't that 46?",
      points: ["Each step works on what the step before has left", "The first leaves a 23rd", "The second leaves a 23rd of that 23rd", "So the factors multiply: 23 × 23 = 529"],
      model: "Because the second step doesn't start with the whole ripple. After the first step only a 23rd is left. The second step leaves a 23rd of that, and a 23rd of a 23rd is one part in 529. A step doesn't take away a fixed amount. It divides whatever it finds, and so the factors multiply.",
    },
    step: "Hang lamps like charges",
    before: { lesson: "finding-fields", what: "the fence of wires, whose ripple fades by the same factor with every step" },
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.55)) {
          const n = r.pick([2, 2, 3]), some = r.pick([4, 5, 6, 7, 8, 10]), [story, ask, q, what] = r.pick([
            ["Each time you raise the lamps over a table by half the space between the rows, the ripple in the light gets about 23 times smaller", `${n} such steps`, 23, "ripple"],
            ["Each time you raise the lamps over a table by a quarter of the space between the rows, the ripple in the light gets about 4.8 times smaller", `${n} such steps`, 4.8, "ripple"],
            [`Above a fence of charged wires the unevenness of the field gets ${some} times smaller with every centimeter`, `${n} centimeters`, some, "unevenness"],
            ["Every pane of dark glass lets a third of the light through, so the light gets 3 times weaker", `${n} such panes, one behind the other`, 3, "light"],
            ["Every 10 centimeters of concrete make a certain beam of gamma rays 4 times weaker", `${10 * n} centimeters of concrete`, 4, "beam"],
            [`In a certain tinted plastic each millimeter makes the light ${some} times weaker`, `${n} millimeters`, some, "light"],
          ] as const), right = q ** n;
          return orChoose(r, {
            question: `${story}. How many times ${what === "ripple" || what === "unevenness" ? "smaller" : "weaker"} does ${what === "light" || what === "beam" ? `the ${what}` : "it"} get after ${ask}?`,
            right: { value: right, why: `Every step divides what the step before has left: ${Array(n).fill(q).join(" × ")} = ${num(right)}.` },
            wrong: [
              slip(q * n, "You added the steps. But the second one doesn't start with the whole thing again. It starts with what's left.", "same-amount-each-step", `${n} × ${q} = ${num(q * n)}`),
              slip(q, `That's one step, and there are ${n} of them.`, "stopped-early", `${q}`),
              slip(q * n * n, `You squared the number of steps. But it's the factor ${q} that you have to use ${n === 2 ? "twice" : "three times"}.`, "wrong-power", `${n} × ${n} × ${q} = ${num(q * n * n)}`),
            ],
            typed: { unit: "times", hint: "After one step, part of it is left. What does the next step do with that part?" },
            solution: [`After the first step the ${what} is ${q} times ${what === "ripple" || what === "unevenness" ? "smaller" : "weaker"}.`, "The next step works on what's left and divides that by the same factor.", `So the factors multiply: ${Array(n).fill(q).join(" × ")} = ${num(right)}.`],
            sense: "Equal steps, equal factors. That's how you recognize an exponential, wherever it turns up.",
            proof: () => { let left = 1e6; for (let i = 0; i < n; i++) left -= left * (1 - 1 / q); return 1e6 / left; },
          });
        }
        const k = r.pick([1.5, 2, 2.5, 3, 4, 5]), h = r.pick([0.4, 0.5, 0.8, 1, 1.2, 1.5, 2]), up = r.chance(0.6), base = r.pick([20, 30, 40, 50, 60, 80, 100]), high = base * k * k, [given, right] = up ? [high, base] : [base, high], lamp = r.pick(["A small bare lamp", "A single bright bulb", "A small glowing globe"]), far = round(h * k, 3);
        // No single bulb gives more than some thousands of lumens, which is a few hundred lux at one meter.
        if (base * far * far > 300 || far > 4) return null;
        return orChoose(r, {
          question: `${lamp} hangs ${num(up ? h : far)} m above a table, and the spot directly below it gets ${num(given)} lux of light. Then the lamp is ${up ? "raised" : "lowered"} to ${num(up ? far : h)} m. How much light does the spot get now?`,
          right: { value: right, why: `The distance is ${num(k)} times ${up ? "as large" : "smaller"}, so the light covers an area ${num(k)} × ${num(k)} = ${num(k * k)} times ${up ? "as large" : "smaller"}: ${num(given)} ${up ? "/" : "×"} ${num(k * k)} = ${num(right)} lux.` },
          wrong: [
            slip(up ? given / k : given * k, "You let it change evenly with the distance. But the spot grows in two directions, so the square counts.", "wrong-power", `${num(given)} ${up ? "/" : "×"} ${num(k)} = ${num(up ? given / k : given * k)}`),
            slip(up ? given * k * k : given / k / k, `${up ? "Farther away" : "Closer"} it has to get ${up ? "darker, not brighter" : "brighter, not darker"}.`, "upside-down", `${num(given)} ${up ? "×" : "/"} ${num(k * k)} = ${num(up ? given * k * k : given / k / k)}`),
            slip(up ? given / k ** 3 : given * k ** 3, "That's one power too many. The light spreads over a surface, and that grows with the square.", "wrong-power", `${num(given)} ${up ? "/" : "×"} ${num(k)}³ = ${num(up ? given / k ** 3 : given * k ** 3)}`),
          ],
          typed: { unit: "lux", hint: "Directly below the lamp there's no slant. Only the distance counts, as 1/r²." },
          solution: [`The light spreads over a sphere around the lamp, and the area of a sphere grows as r².`, `${num(k)} times the distance means ${num(k * k)} times the area. So the light gets ${num(k * k)} times ${up ? "weaker" : "stronger"} when the lamp ${up ? "goes up" : "comes down"}.`, `${num(given)} ${up ? "/" : "×"} ${num(k * k)} = ${num(right)} lux.`],
          sense: "You need about 300 lux to read comfortably, and a candle one meter away gives about 1.",
          // Follow the light that goes through a small window, and see how large its spot on the table is.
          proof: () => { const spot = (z: number) => area(() => area(() => 1, 0, 0.01 * z, 10), 0, 0.01 * z, 10); return (given * spot(up ? h : h * k)) / spot(up ? h * k : h); },
        });
      }
      if (level === 2) {
        if (r.chance(0.55)) {
          const [h, x, d] = r.pick(TRIPLES.filter((t) => t[0] < 5)), E = r.pick(LUX.filter((q) => q * h * h <= 400)), right = E * (h / d) ** 3;
          return orChoose(r, {
            question: `A small bare lamp hangs ${num(h)} m above a wide floor. Directly below it the floor gets ${E} lux of light. How much does it get ${num(x)} m to the side of that spot?`,
            right: { value: right, why: `The straight-line distance is ${num(d)} m. The distance gives the factor (${num(h)}/${num(d)})², and the slant gives one more ${num(h)}/${num(d)}: ${E} × ${num((h / d) ** 3)} = ${num(right)} lux.` },
            wrong: [
              slip(E * (h / d) ** 2, "You counted the distance, but not the slant. The light hits the floor at an angle, so it's spread thinner.", "part-left-out", `${E} × (${num(h)}/${num(d)})² = ${num(E * (h / d) ** 2)}`),
              slip((E * h) / d, "You counted the slant, but not that the lamp is farther away from this spot.", "part-left-out", `${E} × ${num(h)}/${num(d)} = ${num((E * h) / d)}`),
              slip(E * (h / x) ** 2, `You used the ${num(x)} m along the floor. The light comes along the slanted line, which is ${num(d)} m long.`, "sideways-for-straight", `${E} × (${num(h)}/${num(x)})² = ${num(E * (h / x) ** 2)}`),
              slip((E * h * h * x) / d ** 3, "You used the wrong side for the slant. The cosine from straight down is the height over the straight-line distance.", "sideways-for-straight", `${E} × (${num(h)}/${num(d)})² × ${num(x)}/${num(d)} = ${num((E * h * h * x) / d ** 3)}`),
            ],
            typed: { unit: "lux", hint: "Two things make it weaker: the lamp is farther away, and the light arrives at a slant." },
            solution: [`The straight-line distance is √(${num(h * h)} + ${num(x * x)}) = ${num(d)} m, instead of ${num(h)} m directly below.`, `The distance makes it weaker by a factor of (${num(h)}/${num(d)})² = ${num((h / d) ** 2)}.`, `The slant makes it weaker by cos θ, the height over that distance: ${num(h)}/${num(d)} = ${num(h / d)}.`, `Together that's ${E} × ${num((h / d) ** 2)} × ${num(h / d)} = ${num(right)} lux.`],
            sense: "It's the same under charges, where the downward part of the field gets both factors too.",
            // The downward field of a charge is the slope of its voltage 1/r on the way down.
            proof: () => { const down = (s: number) => (1 / Math.hypot(h - 1e-4, s) - 1 / Math.hypot(h + 1e-4, s)) / 2e-4; return (E * down(x)) / down(0); },
          });
        }
        const b = r.pick([0.5, 0.6, 0.8, 1, 1.2, 1.5, 2, 2.4, 3]), f = r.pick([0.125, 0.2, 0.25, 0.3, 0.4, 0.5]), up = round(b * f, 3), power = 2 * Math.PI * f, right = 100 * Math.exp(-power);
        return orChoose(r, {
          question: `Long rows of lamps hang ${num(b)} m apart above a table and make stripes of light. The ripple fades as e^(−2π h/b). Now all the lamps are raised by ${num(up)} m. What percentage of the ripple is left?`,
          right: { value: right, why: `2π × ${num(up)} / ${num(b)} = ${num(power, 4)}, and e^(−${num(power, 4)}) = ${num(right / 100)}. So ${num(right)}% is left.` },
          wrong: [
            ...(f < 0.4 ? [slip(100 / 23.14, "That's what half a spacing leaves, but they went up by less than that.", "part-left-out", "e^(−3.142) = 0.0432")] : [slip(100 * Math.exp(-2 * Math.PI), "That's what a whole spacing leaves, but they went up by less than that.", "part-left-out", "e^(−6.283) = 0.00187")]),
            slip(100 - right, "That's the part that's gone. The question asks for what's left.", "stopped-early", `100 − ${num(right)} = ${num(100 - right)}`),
            slip(100 * Math.exp(-f), "The 2π is missing. Going up one whole spacing adds 2π in the exponent, not 1.", "part-left-out", `e^(−${num(f)}) = ${num(Math.exp(-f))}`),
            slip(100 * (1 - f), `You let the ripple shrink evenly with the height. It fades much faster, by equal factors for equal steps.`, "same-amount-each-step", `1 − ${num(up)}/${num(b)} = ${num(1 - f)}`),
            slip(100 / (1 + power), "You let it fade like one over the height. An exponential fades much faster.", "wrong-power", `1 / (1 + ${num(power)}) = ${num(1 / (1 + power))}`),
          ],
          typed: { unit: "%", hint: "Put the extra height in for h, and work out the number in the exponent first." },
          solution: [`The number in the exponent grows by 2π × ${num(up)} / ${num(b)} = ${num(power, 4)}.`, `e^(−${num(power, 4)}) is 1 divided by 2.718 to the power ${num(power, 4)}, which is ${num(right / 100)}.`, `So ${num(right)}% of the ripple is left, however large it was before.`],
          sense: `They went up by only ${num(100 * f)}% of a spacing. That's why a grid of lamps doesn't have to hang very high.`,
          // In 20,000 tiny steps each takes its small share of what is left.
          proof: () => { let left = 100; for (let i = 0; i < 20000; i++) left -= (left * 2 * Math.PI * up) / b / 20000; return left; },
        });
      }
      const kind = r.int(0, 2), b = r.pick([0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 2, 2.5, 3]);
      if (kind === 0) {
        const n = r.pick([2, 5, 10, 20, 50, 100, 200]), right = (b * Math.log(n)) / (2 * Math.PI), place = r.pick(["Above the tables of a greenhouse", "Above a long workbench", "Above a drawing table", "Above a bed of seedlings"]);
        return orChoose(r, {
          question: `${place} hang long rows of lamps, ${num(b)} m apart. The ripple in the light fades as e^(−2π h/b). By how many meters do you have to raise all the lamps to make the ripple ${n} times smaller?`,
          right: { value: right, why: `e^(2π h/b) has to be ${n}, so 2π h/b = ln ${n} = ${num(Math.log(n))}. Then h = ${num(Math.log(n))} × ${num(b)} / (2π) = ${num(right)} m.` },
          wrong: [
            slip(n * b / 23 / 2, "You let the factor grow evenly with the height, 23 for each half spacing. But equal steps multiply, so the height goes with the logarithm of the factor.", "same-amount-each-step", `${n} / 23 × ${num(b)} / 2 = ${num((n * b) / 46)}`),
            slip(b * Math.log(n), "The 2π is missing. It's in the exponent, so you have to divide by it.", "part-left-out", `${num(b)} × ${num(Math.log(n))} = ${num(b * Math.log(n))}`),
            slip((2 * Math.PI) / b / Math.log(n), "Your fraction is upside down. Rows that are farther apart need more height.", "upside-down", `2π / (${num(b)} × ${num(Math.log(n))}) = ${num((2 * Math.PI) / b / Math.log(n))}`),
          ],
          typed: { unit: "m", hint: `What power of 2.718 gives you ${n}? That's ln ${n}.` },
          solution: [`Raising the lamps by h multiplies the ripple by e^(−2π h/b), and that has to be 1/${n}.`, `So e^(2π h/b) = ${n}, and 2π h/b is the power that gives ${n}: ln ${n} = ${num(Math.log(n), 4)}.`, `h = ${num(Math.log(n), 4)} × ${num(b)} / (2π) = ${num(right)} m.`],
          sense: `That's ${num((100 * right) / b, 2)}% of the space between the rows, and it didn't matter how large the ripple was before.`,
          // Add up the light of 400 rows, under a lamp and between two, and look for the height.
          proof: () => { const light = (h: number, x: number) => { let s = 0; for (let i = -60; i <= 60; i++) s += h / (h * h + (x - i * b) ** 2); return s; }, ripple = (h: number) => light(h, 0) - light(h, b / 2), low = 0.9 * b; return solve((up) => ripple(low + up) * n - ripple(low), 0, 1.2 * b); },
        });
      }
      if (kind === 1) {
        // Thin lamps have a ripple of 2 e^(−2π h/b), so the height and the ripple belong together.
        const [f, now] = r.pick([[0.2, 57], [0.25, 42], [0.3, 30], [0.35, 22], [0.4, 16], [0.5, 9], [0.6, 5]] as const), h = round(b * f, 3), m = r.pick([2, 2, 3]), extra = 2 * Math.PI * f * (m - 1), right = now * Math.exp(-extra), many = m === 2 ? "twice as many rows, half as far apart" : "three times as many rows, a third as far apart";
        if (right < 0.02) return null;
        return orChoose(r, {
          question: `Rows of lamps ${num(b)} m apart hang ${num(h)} m above a table, and the ripple is ${now}% of the light. It fades as e^(−2π h/b). You replace them with ${many}, at the same height. The number in front of the e is the same for every spacing. What percentage is the ripple now?`,
          right: { value: right, why: `The exponent was 2π × ${num(h)} / ${num(b)} = ${num(2 * Math.PI * f)} and is now ${m} times that. So the ripple gets another factor of e^(−${num(extra, 4)}) = ${num(Math.exp(-extra))}, which leaves ${num(right)}%.` },
          wrong: [
            slip(now / m, `The spacing is in the exponent, so making it ${m} times smaller does far more than make the ripple ${m} times smaller.`, "wrong-power", `${now} / ${m} = ${num(now / m)}`),
            slip(now * Math.exp(-extra - 2 * Math.PI * f), "You used the whole new exponent. But the old one is already in the ripple you started with.", "stopped-early", `${now} × e^(−${num(extra + 2 * Math.PI * f, 4)}) = ${num(now * Math.exp(-extra - 2 * Math.PI * f))}`),
            slip(now, "The height is the same, but what counts is the height compared with the spacing.", "part-left-out", `Still ${now}%`),
          ],
          typed: { unit: "%", hint: "Work out 2π h/b for the old spacing and for the new one. Only the difference gives a new factor." },
          solution: [`Before, the exponent was 2π × ${num(h)} / ${num(b)} = ${num(2 * Math.PI * f, 4)}.`, `The new spacing is ${m} times smaller, so the exponent is ${m} times as large: ${num(2 * Math.PI * f * m, 4)}.`, `It grew by ${num(extra, 4)}, so the ripple shrinks by the factor e^(−${num(extra, 4)}) = ${num(Math.exp(-extra))}.`, `${now} × ${num(Math.exp(-extra))} = ${num(right)}%.`],
          sense: "Many weak lamps close together are far more even than a few strong ones at the same height.",
          proof: () => { let left = now; const step = (2 * Math.PI * h * m) / b - (2 * Math.PI * h) / b; for (let i = 0; i < 20000; i++) left -= (left * step) / 20000; return left; },
        }, 0.1);
      }
      const [h, x, d] = r.pick(TRIPLES.filter((t) => t[0] < 5)), E = r.pick(LUX.filter((q) => q * h * h <= 400)), n = r.pick([2, 4]), right = n * E * (h / d) ** 3;
      // Straight below one of them, with the light of the others added.
      const lit = (far: number) => E * (h / Math.hypot(h, far)) ** 3, below = n === 2 ? E + lit(2 * x) : E + 2 * lit(x * Math.SQRT2) + lit(2 * x);
      return orChoose(r, {
        question: `${n === 2 ? `Two equal bare lamps hang ${num(h)} m above a floor, ${num(2 * x)} m apart` : `Four equal bare lamps hang ${num(h)} m above a floor, at the corners of a square. Each one is ${num(x)} m to the side of the middle`}. One of them alone gives ${E} lux on the floor directly below it. How much light do ${n === 2 ? "both" : "all four"} together give on the floor ${n === 2 ? "halfway between them" : "in the middle"}?`,
        right: { value: right, why: `Each lamp is ${num(d)} m from that spot and gives ${E} × (${num(h)}/${num(d)})³ = ${num(right / n)} lux. ${n === 2 ? "Both" : "All four"} together give ${n} times that.` },
        wrong: [
          slip(n * E * (h / d) ** 2, "You counted the distance, but not the slant. The light hits the floor at an angle, so it's spread thinner.", "part-left-out", `${n} × ${E} × (${num(h)}/${num(d)})² = ${num(n * E * (h / d) ** 2)}`),
          slip(n * E, `That would be right if the lamps hung directly above the spot. But they're ${num(x)} m to the side.`, "sideways-for-straight", `${n} × ${E} = ${n * E}`),
          slip(n * E * (h / x) ** 2, `You used the ${num(x)} m along the floor instead of the slanted distance.`, "sideways-for-straight", `${n} × ${E} × (${num(h)}/${num(x)})² = ${num(n * E * (h / x) ** 2)}`),
          slip(right / n, `That's the light from one lamp, and there are ${n} of them.`, "stopped-early", `${E} × (${num(h)}/${num(d)})³ = ${num(right / n)}`),
        ],
        typed: { unit: "lux", hint: "Work out one lamp first, which is farther away and at a slant. Then add the light of the others." },
        solution: [`Each lamp is √(${num(h * h)} + ${num(x * x)}) = ${num(d)} m from the spot.`, `The distance gives the factor (${num(h)}/${num(d)})², and the slant gives another ${num(h)}/${num(d)}. Together that's ${num((h / d) ** 3)}.`, `One lamp gives ${E} × ${num((h / d) ** 3)} = ${num(right / n)} lux there.`, `Light adds up, just as the downward fields of charges do: ${n} × ${num(right / n)} = ${num(right)} lux.`],
        sense: `Directly below one of them it's ${num(below)} lux when ${n === 2 ? "both" : "all four"} are on. ${right < 0.85 * below ? "So this spot is clearly darker, and the lamps hang too low for an even floor." : right > 1.15 * below ? "So this spot is even brighter, because all of them are close to it." : "So the floor is lit quite evenly."}`,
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
      idea: "partners", level: 1, options: [{ mistake: "roles-mixed", work: ["Something hot gives off heat, just like a charge gives off field lines."] }, null, { mistake: "roles-mixed", work: ["An insulator has to do with charge, and it holds heat back."] }],
      solution: ["Field lines begin on charge, so look for the place where a flow of heat begins.", "A hot block gives off heat only until it's as cold as its surroundings. Once things are steady, as much flows out of it as flows in. So being hot is a height, like a high voltage.", "A heater makes new heat all the time, and that heat has to flow away. So the heater is the partner of charge.", "In symbols, ∇·(κ E) = ρ/ε₀ and ∇·h = s. So s, the heat that's made, stands where ρ/ε₀ stands."],
      sense: "Minus charge has a partner too: a place that absorbs heat, like melting ice.",
    },
    // Heat through an insulated wall is 60 watts. You double the thickness of the insulation.
    "1natekp": {
      idea: "walls", level: 1,
      typed: [
        { value: 120, why: "You multiplied by two. But a thicker wall holds back more heat, so the watts have to go down.", mistake: "upside-down", work: ["60 × 2 = 120"] },
        { value: 15, why: "You divided by two twice, as if the square of the thickness counted. In a flat wall it's just the thickness.", mistake: "wrong-power", work: ["60 / 4 = 15"] },
        { value: 60, why: "The thickness does make a difference. It's true that nothing is lost inside the wall, but less heat gets into it.", mistake: "part-left-out", work: ["Still 60 W"] },
      ],
      solution: ["The heat is K A (T₁ − T₂) / d, and only d has changed.", "The same drop in temperature is now spread over twice the distance, so the slope is half as steep.", "The flow goes with the slope, so it's cut in half too: 60 / 2 = 30 W."],
      sense: "You can also think of a circuit, where twice the resistance at the same voltage gives half the current.",
    },
    // A pipe with a radius of 2 cm has insulation out to 4 cm and loses 30 watts per meter. You add more, out to 8 cm.
    "17ovl3m": {
      idea: "pipes", level: 2,
      typed: [
        { value: 10, why: "The insulation is three times as thick, so you divided by three. That would be right for a flat wall.", mistake: "flat-for-round", work: ["8 − 2 = 6 cm in place of 4 − 2 = 2 cm", "30 / 3 = 10"] },
        { value: 7.5, why: "You divided by four. But what counts isn't the ratio of the radii, it's the logarithm of that ratio.", mistake: "wrong-power", work: ["8 / 2 = 4", "30 / 4 = 7.5"] },
        { value: 60, why: "More insulation can't let more heat out. The logarithm is on the bottom.", mistake: "upside-down", work: ["30 × 2 = 60"] },
        { value: 30, why: "You looked at the new layer alone. From 4 to 8 cm the radius doubles once, just as before. But the heat has to cross both layers, and that's two doublings.", mistake: "part-left-out", work: ["ln(8/4) = ln 2, so still 30"] },
      ],
      solution: ["The loss is 2π K L (T₁ − T₂) / ln(b/a), and only b has changed.", "From 2 to 4 cm the radius doubles once: ln 2 = 0.69. From 2 to 8 cm it doubles twice: ln 4 = 1.39.", "The logarithm is twice as large, so the loss is cut in half: 30 / 2 = 15 W."],
      sense: "The rings from 4 to 8 cm hold back just as much as the ones from 2 to 4, even though that layer is twice as thick. That's because those rings are also twice as long.",
    },
    // Deep in the rock a small heater warms a place 2 m away by 3 °C. Now it lies 2 m below a surface that lets no heat out.
    vu33r1: {
      idea: "images", level: 1,
      typed: [
        { value: 3, why: "That's the heater alone, as in endless rock. The heat that can't get out through the surface warms the ground as well.", mistake: "part-left-out", work: ["2 m away, so 3 °C"] },
        { value: 4.5, why: "You put the image twice as far away. It's 4 m from the heater, but only 2 m from the spot on the ground.", mistake: "sideways-for-straight", work: ["3 + 3 / 2 = 4.5"] },
        { value: 0, why: "That's what a surface held at a fixed temperature does. This one lets nothing through, so its image is an equal heater.", mistake: "image-sign", work: ["3 − 3 = 0"] },
        { value: 1.5, why: "The surface doesn't take a share of the heat. Whatever it holds back gets added.", mistake: "upside-down", work: ["3 / 2 = 1.5"] },
      ],
      solution: ["Nothing can cross the surface. You get that with an equal heater, as far above the ground as the real one is below.", "The spot is 2 m from the real heater, which gives 3 °C.", "It's 2 m from the image as well, which gives another 3 °C.", "Together that's 6 °C."],
      sense: "All the heat has to go down and to the sides. It has only half the space, so the warming is twice as large.",
    },
    // A rubber sheet is fixed to a bumpy frame, and nothing else touches it.
    wbsl3o: {
      idea: "sheet", level: 1, options: [{ mistake: "bump-by-itself", work: ["The frame decides the shape, so a wild frame can make any shape."] }, { mistake: "bump-by-itself" }, null],
      solution: ["Look only at the bottom of a dimple like that. From there the sheet rises on all sides.", "So the sheet around it pulls the lowest piece upward on every side.", "To hold it there, something would have to push down. But nothing touches the sheet, so the dimple goes away.", "We never used the shape of the frame, so this is true for every frame."],
      sense: "In symbols, ∇²u = 0, so a bend upward in one direction has to be paid for by a bend downward in the other. That allows a saddle, but not a dimple.",
    },
    // Deep in cool rock lies a ball of rock that makes a little heat, evenly all through.
    n8it2j: {
      idea: "source-ball", level: 1,
      typed: [
        { value: 45, why: "You multiplied. But the center is the warmest place, because all the heat flows away from it. So the edge has to have less.", mistake: "upside-down", work: ["30 × 1.5 = 45"] },
        { value: 15, why: "You took a factor of two. But the center is higher by only half of what the edge has, not by all of it.", mistake: "wrong-power", work: ["30 / 2 = 15"] },
        { value: 30, why: "Heat flows from the center to the edge, so the temperature has to drop between them.", mistake: "roles-mixed", work: ["Still 30 °C"] },
        { value: 10, why: "That's the drop from the center to the edge. The edge is still warmer than the rock far away.", mistake: "stopped-early", work: ["30 / 3 = 10"] },
      ],
      solution: ["It's the ball full of neutron sources with other names: heat for neutrons, and warming for their number.", "Outside, the warming goes as 1/r. So at the edge it equals the slope there times the radius.", "Inside, the slope shrinks evenly to zero at the center. On average it's half as steep, so the climb is half of what the edge has.", "So the center has 1.5 times the warming of the edge, which puts the edge at 30 / 1.5 = 20 °C."],
      sense: "The climb inside is 10 °C and the edge is at 20 °C, so one part and two parts. The size of the ball doesn't matter.",
    },
    // In this solution the flow looks just the same behind the ball as in front. Real rivers do push. What is wrong?
    "5uxa5e": {
      idea: "past-a-ball", level: 2, options: [null, { mistake: "conditions-unchecked", work: ["The result is wrong, so there must be a mistake in the calculation."] }, { mistake: "conditions-unchecked", work: ["One of the conditions must be broken. Maybe it's the squeezing."] }],
      solution: ["Check the math first. Far away the stream is even, nothing goes into the ball, and there are no whirls and no sources. So the equation was solved correctly.", "Then something we assumed must be wrong. Go through the conditions one at a time.", "Squeezing: river water keeps its volume very well, so that isn't the problem.", "No whirls, sliding freely: here real water is different. It sticks to the ball, tears off behind it and whirls. So the pressure behind the ball is lower than in front, and the river pushes."],
      sense: "You can see for yourself what the calculation left out. It's the swirls behind a stone in a brook.",
    },
    // Each time you raise the lamps by half the space between the rows, the ripple gets about 23 times smaller.
    h575m0: {
      idea: "lamps", level: 1,
      typed: [
        { value: 46, why: "You added the two steps. But the second step starts with what the first one has left, and divides that by 23 again.", mistake: "same-amount-each-step", work: ["2 × 23 = 46"] },
        { value: 23, why: "That's one step, half a space. A whole space is two of them.", mistake: "stopped-early", work: ["One step: 23"] },
        { value: 92, why: "You doubled the height and squared that two. But it's the factor 23 that has to be squared.", mistake: "wrong-power", work: ["2 × 2 × 23 = 92"] },
      ],
      solution: ["A whole space is two half spaces.", "After the first half, a 23rd of the ripple is left.", "The second half leaves a 23rd of that. So the factors multiply: 23 × 23 = 529."],
      sense: "With e^(−2π h/b) and h = b you get e^(2π) = 535. The small difference comes from rounding 23.1 to 23.",
    },
    // Why do so many different things follow one equation?
    jmju1v: {
      idea: "partners", level: 2, options: [{ mistake: "same-stuff", work: ["They behave alike, so they must be alike inside."] }, null, { mistake: "same-stuff", work: ["The equation says more about physicists than about nature."] }],
      solution: ["Ask what we used to get the equation. We never asked what the thing is made of.", "All we used was this: there's a value at each point, it changes smoothly, and no direction is special.", "Then the simplest thing you can say about a point is how it compares with the average around it. A place without a source has exactly that average.", "So many things end up with this rule, and all they share is that smoothness."],
      sense: "It also explains why the likeness may stop when you look closely enough. From very close up, neutrons, rubber and water aren't smooth.",
    },
  },
};
