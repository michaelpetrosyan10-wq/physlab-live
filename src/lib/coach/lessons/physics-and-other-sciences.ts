/** The coach for "Physics and the other sciences". See README.md in the folder above. */
import { area, type Case, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import type { Random } from "../random";
import { capital, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "weight-decides", habit: "cause", name: "Let the weight decide",
    thinking: "The weight is the first number you meet for an atom, and the table was first put in order by weight. So it seems natural that heavy atoms are sluggish, and that neighbors in weight behave alike.",
    why: [
      "Argon and potassium weigh almost the same, 39.9 and 39.1. Argon sits in light bulbs and does nothing. Potassium catches fire when it touches water. If the weight decided, these two would be twins.",
      "Lithium and cesium are much more alike, though one weighs nineteen times as much as the other. Both have one loose outer electron. The weight sits in the nucleus, deep inside, and atoms meet each other with their outsides.",
    ],
    fix: "Ask how many electrons are in the outermost shell. Elements in one column have the same number there, and so the same habits.",
    always: "Look at the outermost shell, not at the weight.",
  },
  {
    id: "only-by-trying", habit: "everyday", name: "Only touching counts as knowing",
    thinking: "It feels honest to trust only what someone has held in the hand or tried out. What nobody has touched seems to be open, and in daily life that is a healthy caution.",
    why: [
      "In 1871 nobody had ever seen gallium. Mendeleev wrote down how heavy it would be, and that it would melt easily, only from the hole in his table. Four years later it was found. It melts in a warm hand.",
      "Nobody has ever touched the Sun, and yet we know what it is made of. A pattern that has been tested many times reaches farther than a hand. The trial still comes, but it comes last, and it has something to test.",
    ],
    fix: "Ask which pattern the case belongs to, and what that pattern says about it. Then try it out.",
    always: "First ask what the known pattern predicts. Then test it.",
  },
  {
    id: "wire-picture", habit: "picture", name: "Thought of a nerve as a wire",
    thinking: "The signal is electrical, and at home everything electrical runs through wires. So a nerve looks like a cable with electrons running in it, as quick as a light switch.",
    why: [
      "In a copper wire a signal would get from your toe to your head in about a hundred-millionth of a second. Measured on real nerves it takes a few hundredths of a second, millions of times longer. So something quite different is going on.",
      "A dentist's injection cuts nothing. It only keeps the gates in the wall of the nerve shut at one spot, and the nerve is silent. So the work is done in the wall, and not by a flow along the inside.",
    ],
    fix: "Think of a long row of small charged batteries. Each one is set off by the one before it, and that takes a moment every time.",
    always: "In a nerve, charged atoms cross the wall, spot after spot.",
  },
  {
    id: "stuff-travels", habit: "names", name: "Took the message for moving stuff",
    thinking: "A letter has to be carried, and water has to flow through the whole pipe. So when a message arrives, it seems that something must have made the whole trip.",
    why: [
      "Watch a wave run around a stadium. In less than a minute it has gone all the way, and everybody still has the same seat. Nobody ran.",
      "Or tip over the first domino in a long row. The last one falls, though the first never came near it. What traveled is the falling, and not a domino.",
    ],
    fix: "Ask how far each piece moves itself. If that is only a little way, then it is a pattern that runs along.",
    always: "Ask what really moves along: the stuff, or the pattern?",
  },
  {
    id: "enzyme-as-fuel", habit: "cause", name: "Took the enzyme for fuel or a push",
    thinking: "Without the enzyme the change hardly goes at all, and with it the change races. So the enzyme seems to put something in: energy, or a push in the right direction.",
    why: [
      "A fuel gets used up. There is an enzyme in your blood that breaks up a harmful substance. One molecule of it does its job millions of times a second, and afterwards it is the same molecule as before. What is never used up cannot be where the energy comes from.",
      "Think of a tunnel through a mountain. Cars get across much more easily, and in both directions. The tunnel pushes nobody and burns nothing. It only saves the climb.",
    ],
    fix: "Leave the two ends where they are, and lower only the hill between them. The knocks that carry a molecule over it come from the jiggling of heat, and they work both ways.",
    always: "An enzyme lowers the hill. It pushes nobody and gives nothing.",
  },
  {
    id: "speed-for-amount", habit: "change", name: "Mixed up how fast with how much",
    thinking: "When something goes faster, more seems to come out. After one minute that is even true, because more has happened by then. From there it is a short step to say that each piece gives more as well.",
    why: [
      "Empty a bottle through a narrow neck, and then the same bottle through a wide one. The wide neck is quicker, and the glass is just as full in the end.",
      "It has to be so. If the fast way down gave more energy than the slow way, you could go down the fast way, climb back the slow way, and have some left over. Do that all day, and you get energy out of nothing. Nobody has ever managed that.",
    ],
    fix: "Keep two questions apart. How much comes out is fixed by the start and the end. How fast it goes is decided by the hill between them.",
    always: "The two ends fix how much. The hill fixes how fast.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Added steps where they multiply",
    thinking: "Twice as much of one thing, twice as much of the other. That is true for prices and for walking, so it feels natural to add the same amount for every step.",
    why: [
      "Fold a sheet of paper. Each fold doubles the layers: 2, 4, 8, 16, 32. After five folds you do not have 10 layers but 32, and you can count them.",
      "The same happens here. Each letter multiplies the number of words by four. Each bit taken off the hill multiplies the speed. In a rule like the toy weather, each day multiplies the error.",
    ],
    fix: "Write down what one step does. If it says \"times\", then three steps are times, times, times.",
    always: "Ask whether each step adds or multiplies.",
  },
  {
    id: "one-match", habit: "part", name: "Let one match settle it",
    thinking: "You found a line in the right place. In a jigsaw puzzle a piece that fits is usually the right piece, so one good match feels like proof.",
    why: [
      "A star like the Sun has a strong dark line at 589 nanometers. Helium has a line at 588, nearly the same place. But helium also has lines at 447, 502 and 668, and there the star shows nothing. The line at 589 belongs to sodium.",
      "If a phone number ends in 7, just like your friend's, it is not your friend's number yet. All the digits have to agree.",
    ],
    fix: "Go through the whole set of lines, one after the other. An element counts as found when its strong lines are all there.",
    always: "One line is a hint. The whole set is the proof.",
  },
  {
    id: "unseen-absent", habit: "limits", name: "Not seen means not there",
    thinking: "If something is there, it should show. You look into the cupboard, see no bread, and there is no bread. This way of thinking works every day.",
    why: [
      "The surface of the Sun shows no helium lines, though about a quarter of the Sun's weight is helium. The surface is too cool to make helium show. In 1868 the hotter gas at the Sun's edge gave it away with a yellow line.",
      "Look for a black cat in a dark room. You see nothing, and that says more about the light than about the cat.",
    ],
    fix: "Before you say that something is missing, ask whether you would have seen it if it were there.",
    always: "Ask first: would it show if it were there?",
  },
  {
    id: "sounds-likely", habit: "everyday", name: "Went by what sounds likely",
    thinking: "You asked yourself how likely it sounds, and answered from that. In daily life this is quick and mostly right, because there you have seen many cases like it.",
    why: [
      "It sounded most unlikely that whole continents drift. For some fifty years most experts laughed at the idea. Then the sea floor was measured, and they do move, by a few centimeters a year.",
      "It sounded just as certain that heavy things fall faster than light ones. A coin and a stone, dropped side by side, settle it in one second. What sounds likely is a good place to begin and a poor place to stop.",
    ],
    fix: "Say what you would expect. Then ask what was really measured, or what could be.",
    always: "Ask what was measured, not how likely it sounds.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers and put them together the other way around: times instead of divided, or one number in the place of the other. With very large numbers it is hard to feel that something is off.",
    why: [
      "Try it with apples. If 3 apples go into each bag, 12 apples fill 12 ÷ 3 = 4 bags. Times would give 36 bags, and nobody would believe it. With joules and seconds the question is the same. Only the feeling for it is missing.",
      "For words of 3 letters with 4 choices each, start counting: 4 for the first letter, and for each of these 4 more. That gives 4 × 4 × 4. The other way around, 3 × 3 × 3 × 3, would be words of four letters with three choices.",
    ],
    fix: "Say the whole sentence with small numbers first. Then do the same thing with the large ones.",
    always: "Try it with small numbers, then do the same with the large ones.",
  },
  {
    id: "lost-unit", habit: "units", name: "Lost a unit on the way",
    thinking: "The way was right, and one step between the units slipped by: kilometers and centimeters, hours and seconds, or millions and billions. On paper a number looks the same whatever stands behind it.",
    why: [
      "5,000 divided by 2.5 is 2,000. But the 5,000 were kilometers and the 2.5 were centimeters, so this 2,000 has no meaning yet. A kilometer has 100,000 centimeters. That factor decides between the days of ancient Rome and the days of the dinosaurs.",
      "Or take a day. It is not 24 seconds long, but 24 × 60 × 60 = 86,400. Forget one 60, and a person gives off as much heat as three or four electric heaters.",
    ],
    fix: "Write the unit behind every number. Turn everything into the same units before you calculate.",
    always: "Same units first, then the sum.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you need it. But it is a number from the middle of the way, and it feels like the answer because it took some work to get there.",
    why: [
      "Suppose a star loses 4 billion kilograms in each second, and you are asked about a whole minute. The 4 billion are right. But a minute has sixty such seconds, and all of them count.",
      "Or DNA: if 60 of every 100 letters are A or T, then 40 are left. That is C and G together. If the question is about C alone, one step is missing.",
    ],
    fix: "Before you answer, say what your number is, with its unit. Then compare it with the last sentence of the question.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "rules-or-effort", habit: "cause", name: "Blamed the rules or the people",
    thinking: "When something cannot be foreseen, something seems to be at fault: a law that does not quite hold, pure chance, or people who did not work hard enough. In school a wrong result does mean one of these.",
    why: [
      "Take a case where the rule is known completely: tomorrow = 3.9 × today × (1 − today). Nothing is missing in it, there is no chance, and you can work it out yourself. Yet two starts that differ by 0.001 have nothing in common after two weeks.",
      "Or chess. The rules fit on one page, and people have studied the game for centuries. Still nobody can say how a game will end. The rules are fine. What follows from them is hard to work out.",
    ],
    fix: "Keep two questions apart: is the rule right, and how far can its results be followed?",
    always: "A right rule can still be hard to follow to the end.",
  },
  {
    id: "counted-hits", habit: "part", name: "Counted hits, not possible misses",
    thinking: "You looked at how often the claim comes out right or wrong. That seems fair, and for a clear claim it is exactly what one should do.",
    why: [
      "Suppose I say that tomorrow it will rain or it will not rain. I am right every day of the year, 365 hits out of 365. And you still do not know whether to take an umbrella.",
      "A hit counts only if a miss was possible. \"Rain before noon\" can go wrong, and that is why it is worth something when it comes true.",
    ],
    fix: "Before you count anything, ask which result would show that the claim is wrong. If there is none, there is nothing to count.",
    always: "Ask first what would prove it wrong.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "One thing in the question stands out, and you worked with that. A second one goes along with it quietly: the partner letter in DNA, another factor in the rule, or something else that happens at the same time.",
    why: [
      "Some of the highest mountains rise by about 5 mm a year. With that alone, they would grow 50 km in 10 million years. None is even 9 km high, because rain and ice wear them down all the while.",
      "In DNA every A stands opposite a T. If you count 30 letters A in a hundred, there are 30 letters T as well, whether anyone mentions them or not.",
    ],
    fix: "Make a list of everything that goes on before you calculate. At the end, tick off each item.",
    always: "Ask what else goes along with it.",
  },
];

/** Adds `each` as many times as `count` says, one by one, and the part that is left over at the end. */
const addUp = (each: number, count: number): number => {
  const whole = Math.floor(count + 1e-9);
  let sum = 0;
  for (let i = 0; i < whole; i++) sum += each;
  return sum + each * (count - whole);
};
/** How many times `each` fits into `total`, found by taking it away again and again. */
const howOften = (total: number, each: number): number => {
  let n = 0, left = total;
  while (left >= each) { left -= each; n++; }
  return n + left / each;
};
/** "10 million" and "50,000". */
const large = (x: number): string => (x >= 1e6 && x < 1e9 ? `${num(x / 1e6)} million` : num(x));
/** One of several ways to make a problem. */
const oneOf = (r: Random, ways: (() => Made | null)[]): Made | null => r.pick(ways)();

/** Elements of one column with their shells from the inside out, and the ones beside the first of them. */
const COLUMNS = [
  [["Magnesium", "2, 8, 2"], ["Calcium", "2, 8, 8, 2"], ["Sodium", "2, 8, 1"], ["Aluminum", "2, 8, 3"]],
  [["Fluorine", "2, 7"], ["Chlorine", "2, 8, 7"], ["Oxygen", "2, 6"], ["Neon", "2, 8"]],
  [["Sodium", "2, 8, 1"], ["Potassium", "2, 8, 8, 1"], ["Neon", "2, 8"], ["Magnesium", "2, 8, 2"]],
  [["Carbon", "2, 4"], ["Silicon", "2, 8, 4"], ["Boron", "2, 3"], ["Nitrogen", "2, 5"]],
  [["Oxygen", "2, 6"], ["Sulfur", "2, 8, 6"], ["Nitrogen", "2, 5"], ["Fluorine", "2, 7"]],
  [["Nitrogen", "2, 5"], ["Phosphorus", "2, 8, 5"], ["Carbon", "2, 4"], ["Oxygen", "2, 6"]],
  [["Neon", "2, 8"], ["Argon", "2, 8, 8"], ["Fluorine", "2, 7"], ["Sodium", "2, 8, 1"]],
] as const;

const elementCases: Record<Level, ((r: Random) => Case)[]> = {
  1: [
    (r) => {
      const [two, does, next, right, same] = r.pick([
        ["Fluorine and chlorine", "both grab an electron from a metal as soon as they can", "Bromine", "Grab an electron from a metal as well", "one electron short of a full shell"],
        ["Helium and neon", "both react with almost nothing", "Argon", "React with almost nothing either", "outermost shell is full"],
        ["Magnesium and calcium", "both give away two electrons when they join with oxygen", "Strontium", "Give away two electrons as well", "two outer electrons"],
        ["Carbon and silicon", "both like to hold on to four neighbors", "Germanium", "Hold on to four neighbors as well", "four outer electrons"],
        ["Lithium and sodium", "both fizz in water", "Potassium", "Fizz in water too, and even more wildly", "one loosely held outer electron"],
      ] as const);
      return {
        question: `${two} ${does}. ${next} stands just below them in the table and is much heavier. What do you expect it to do?`,
        right: [right, `It stands in the same column, so its outside is built alike: ${same}.`],
        wrong: [
          ["Something quite different, because it is much heavier", "The extra weight is in the nucleus and in full inner shells. Neither of them touches another atom.", "weight-decides"],
          ["Nobody could say before trying it", "Trying is the final test. But the column tells you what to expect, and it is right far more often than not.", "only-by-trying"],
        ],
        solution: ["Elements that stand in one column have the same number of electrons in the outermost shell.", `Here that means: ${same}.`, `The outermost shell is what other atoms meet, so ${next.toLowerCase()} should have the same habits.`],
        sense: "This is how Mendeleev could describe elements that nobody had found yet.",
        because: "Two atoms that meet touch with their outer electrons only, and what never touches cannot make a difference.",
      };
    },
    (r) => {
      const [one, twin, left, right] = r.pick(COLUMNS), last = (s: string) => s.split(", ").at(-1)!, count = Number(last(one[1])), other = r.shuffle([left, right]);
      return {
        question: `The electrons of ${one[0].toLowerCase()} fill the shells like this, from the inside out: ${one[1]}. Which of these elements behaves most like it?`,
        right: [`${twin[0]}, with ${twin[1]}`, `Its outermost shell also holds ${count} ${count === 1 ? "electron" : "electrons"}. The number of full shells below makes little difference.`],
        wrong: other.map((o) => [`${o[0]}, with ${o[1]}`, `It is close in weight, but it has ${last(o[1])} outer ${last(o[1]) === "1" ? "electron" : "electrons"} and not ${count}. That makes it behave quite differently.`, "weight-decides"]),
        solution: [`Look only at the last number: ${one[0].toLowerCase()} has ${count} in its outermost shell.`, `${twin[0]} has ${count} there too, one shell farther out.`, "The same outside means the same habits."],
        sense: `The two stand in the same column of the table, ${one[0].toLowerCase()} right above ${twin[0].toLowerCase()}.`,
        because: "Cover all the numbers but the last one with your hand. What is left is what a neighboring atom gets to see.",
      };
    },
  ],
  2: [
    (r) => {
      const [quiet, a, wild, b] = r.pick([["argon", 39.9, "potassium", 39.1], ["krypton", 83.8, "rubidium", 85.5], ["xenon", 131.3, "cesium", 132.9]] as const);
      return {
        question: `Take the lightest atom, hydrogen, as 1. Then an atom of ${quiet} weighs ${a}, and one of ${wild} ${b}, almost the same. Yet ${quiet} reacts with hardly anything, and ${wild} bursts into flame in water. Why?`,
        right: [`${capital(wild)} has one electron more, and it sits alone in a new shell`, `${capital(quiet)} has a full outermost shell. The next electron must start a new one, farther out, and there it is held loosely.`],
        wrong: [
          ["The small difference in weight changes everything", "Atoms of one element can differ in weight by more than that, and they behave alike.", "weight-decides"],
          ["Every element has its own nature, and one can only try it and see", "There is a pattern: in every column the outsides are alike. That is what makes the table useful.", "only-by-trying"],
        ],
        solution: [`${capital(quiet)} stands just before ${wild} in the table, so ${wild} has exactly one electron more.`, `The outermost shell of ${quiet} is full, and a full shell neither gives nor takes easily.`, `The one more electron of ${wild} begins a new shell. It is alone there and far out, so it is easily lost.`, "That loose electron is what makes it so wild in water."],
        sense: "The same jump comes after neon, with sodium, and after helium, with lithium.",
        because: `Take that one electron away from ${wild}, and what is left is as quiet as ${quiet}. That is the ${wild} you find in salts.`,
      };
    },
    (r) => {
      const [above, below, found, year, guess, real] = r.pick([["aluminum", "indium", "gallium", 1875, 68, 69.7], ["silicon", "tin", "germanium", 1886, 72, 72.6]] as const);
      return {
        question: `In 1871 there was a hole in Mendeleev's table between ${above} above and ${below} below. He wrote down how the missing element would react with oxygen and acids. In ${year} the element was found and named ${found}, and he had been right. How could he know?`,
        right: [`From ${above} and ${below}, because the habits repeat down the column`, "Elements that stand above each other have the same number of outer electrons. He did not know that reason, but he had seen the pattern."],
        wrong: [
          ["From the elements just before and after it, which are closest in weight", "These helped him to guess the weight. But neighbors in weight can behave in very different ways.", "weight-decides"],
          ["Somebody must have tried it out before", "Nobody had ever seen it. He knew it from the pattern alone, and that is why people were so impressed.", "only-by-trying"],
        ],
        solution: ["In a column the habits of the elements repeat.", `The hole had ${above} above it and ${below} below it, and both were well known.`, `So the element in between had to behave like them, about halfway between the two.`],
        sense: `He also said that its atom would weigh ${guess} times as much as hydrogen. It turned out to be ${real}.`,
        because: "Two known neighbors in the same column enclose the unknown one, as you can read a missing number off a smooth graph.",
      };
    },
    (r) => {
      const [story, right, why] = r.pick([
        ["Heavy hydrogen has an extra neutron in its nucleus and weighs twice as much as ordinary hydrogen. What happens when you light it in air?", "It burns to water, like ordinary hydrogen", "It has one electron, like all hydrogen, so it joins with oxygen in the same way."],
        ["Some carbon atoms have an extra neutron in the nucleus. A plant is given carbon dioxide made with them. What does the plant do with it?", "It builds sugar from it, as from any other", "These atoms have the same six electrons as other carbon atoms, and only the electrons matter here."],
        ["The gland in your neck collects iodine from your food. A doctor gives a patient iodine atoms with more neutrons than usual, which are radioactive. What does the gland do with them?", "It collects them like ordinary iodine", "The gland works by chemistry, and chemistry meets only the electrons. These are the same."],
      ] as const);
      return {
        question: story,
        right: [right, why],
        wrong: [
          ["Nothing, because these atoms are too heavy to react", "The extra weight is one or a few neutrons in the nucleus. The electrons outside notice hardly anything of it.", "weight-decides"],
          ["What the next heavier element in the table would do", "The next element has one more proton and so one more electron. A neutron adds only weight.", "weight-decides"],
        ],
        solution: ["A neutron has no charge, so an extra one does not bring an extra electron along.", "The shells are therefore the same as in the ordinary atom.", "The same outer electrons mean the same chemistry, though the atom is heavier."],
        sense: "Such marked atoms are used to follow a substance through a plant or a body.",
        because: "If they behaved differently, they would sort themselves out in nature. They are found evenly mixed with the ordinary ones nearly everywhere.",
      };
    },
  ],
  3: [
    (r) => r.pick<Case>([
      {
        question: "Sodium fizzes in water, potassium catches fire, and cesium explodes. All three have one outer electron. Why does it get wilder down the column?",
        right: ["The outer electron is farther from the nucleus each time, so it is easier to lose", "With each step down there is one more full shell in between. It keeps the electron at a distance and hides a part of the pull."],
        wrong: [
          ["The atoms are heavier each time, so they hit the water harder", "Drop a heavy lump of gold into water, and nothing happens. What counts is how easily the outer electron goes.", "weight-decides"],
          ["The heavier ones have more outer electrons to give", "They all have just one. The extra electrons fill the shells below and stay there.", "weight-decides"],
        ],
        solution: ["Sodium has the shells 2, 8, 1. Potassium has 2, 8, 8, 1, and cesium has two full shells more than potassium.", "So the lone outer electron sits farther and farther out.", "Farther out the pull of the nucleus is weaker, and the full shells in between hide part of it.", "The electron goes more and more easily, and the reaction gets wilder."],
        sense: "Measurements agree: it takes 5.1 eV to pull that electron off sodium, 4.3 eV off potassium and only 3.9 eV off cesium.",
        because: "At the top of the table, on the way to lithium, the electron sits closer in, and lithium is indeed the tamest of the family.",
      },
      {
        question: "Chlorine, bromine and iodine each lack one electron for a full shell. Chlorine is a poison gas, bromine burns the skin, and iodine is mild enough to put on a cut. Why does it get weaker down the column?",
        right: ["The empty place is farther from the nucleus each time, so an extra electron is pulled in less strongly", "The nucleus pulls the missing electron in. The farther out the empty place is, the weaker that pull."],
        wrong: [
          ["Heavier atoms are slower and cannot reach the other atoms", "They reach them all the time. What differs is how strongly they pull once they are there.", "weight-decides"],
          ["The heavier ones lack more than one electron", "Every one of them lacks exactly one. That is why they stand in one column.", "weight-decides"],
        ],
        solution: ["All three are one electron short of a full outermost shell.", "In chlorine this shell is the third one. In iodine it is the fifth, much farther out.", "Farther out the pull of the nucleus is weaker, and there are more full shells in between.", "So the pull on an extra electron gets weaker from chlorine to iodine."],
        sense: "Measurements agree: an atom that catches the missing electron gives off 3.6 eV if it is chlorine, 3.4 eV if it is bromine and 3.1 eV if it is iodine.",
        because: "For the metals on the other side of the table it is the reverse. They want to lose an electron, and there the lower ones are the wild ones.",
      },
    ]),
    (r) => {
      const [metal, wild, calm, where, count] = r.pick([
        ["sodium", "A lump of sodium metal fizzes wildly in water", "Table salt is made of sodium and chlorine, and it dissolves quietly", "salt", 1],
        ["calcium", "Calcium metal bubbles in water and slowly disappears", "Chalk also contains calcium, and in water it lies still for years", "chalk", 2],
        ["magnesium", "Magnesium metal burns with a blinding white light", "The white powder that climbers rub on their hands contains magnesium too, and it does not burn", "the powder", 2],
      ] as const);
      return {
        question: `${wild}. ${calm}. How can the same element be so different?`,
        right: [`In ${where} each ${metal} atom has already given away its ${count === 1 ? "outer electron" : "two outer electrons"}`, "What is left has a full outermost shell. It is as quiet as the nearest element that reacts with nothing."],
        wrong: [
          [`Together with the other atoms the ${metal} is too heavy to react`, "Joining does not make an atom heavier. What has changed is the outside of the atom, and with it the habits.", "weight-decides"],
          ["There is no reason. Every substance has its own nature, and one has to try each one", "There is a reason, and it can be foreseen: look at who has the outer electrons now.", "only-by-trying"],
        ],
        solution: [`A ${metal} atom has ${count === 1 ? "one loosely held outer electron" : "two loosely held outer electrons"}. In the metal ${count === 1 ? "it is" : "they are"} still there to be given away, and that is what reacts.`, `In ${where} the partner atoms have already taken ${count === 1 ? "it" : "them"}.`, "What remains is an ion with a full outermost shell.", "A full shell neither gives nor takes easily, so nothing dramatic happens any more."],
        sense: "The wildness was the giving away. It has already happened, long before the substance came into your house.",
        because: `To turn ${where} back into the metal one has to force the electrons back with a strong electric current. That shows where the difference lies.`,
      };
    },
    (r) => {
      const full = r.pick([10, 18, 36, 54]), step = r.pick([1, -1, 2] as const), n = full + step;
      const [text, why, line] = ({
        1: ["It gives one electron away easily", `Number ${full} has a full shell, so one electron is left over. It sits alone in a new shell.`, `One electron more than ${full}: it has to start a new shell, and it is alone there.`],
        [-1]: ["It eagerly takes one electron from others", `Number ${full} has a full shell, so this one lacks a single electron for it.`, `One electron fewer than ${full}: the outermost shell has one empty place.`],
        2: ["It gives two electrons away", `Number ${full} has a full shell, so two electrons are left over in a new one.`, `Two electrons more than ${full}: they begin a new shell together.`],
      } as const)[step];
      return {
        question: `An atom of element number 10 has 10 electrons, and so on. The elements with the numbers 2, 10, 18, 36 and 54 react with almost nothing, because their outermost shell is full. What do you expect of element number ${n}?`,
        right: [text, why],
        wrong: [
          [`It reacts with almost nothing, like number ${full}, for it weighs nearly the same`, "The weight is nearly the same, but the outside is not, and only the outside meets other atoms.", "weight-decides"],
          ["Nobody can say from a number alone", "The number is the number of electrons. Together with the list of full shells it tells you what the outside looks like.", "only-by-trying"],
        ],
        solution: [`The nearest full shell in the list is at ${full}.`, line, `So we expect: ${text.charAt(0).toLowerCase()}${text.slice(1)}.`],
        sense: `Number ${n} is ${({ 11: "sodium", 19: "potassium", 37: "rubidium", 55: "cesium", 9: "fluorine", 17: "chlorine", 35: "bromine", 53: "iodine", 12: "magnesium", 20: "calcium", 38: "strontium", 56: "barium" } as Record<number, string>)[n]}, and that is just what it does.`,
        because: `The same step from the numbers 10, 18, 36 and 54 leads each time to an element of one and the same column.`,
      };
    },
  ],
};

interface Steady { does: string; did: string; each: readonly number[]; many: readonly number[]; unit: string; words: string; one: string; ones: string; rate: string; ask: string; sense: string }
const STEADY: Steady[] = [
  { does: "A plate of the Earth's skin moves", did: "A plate of the Earth's skin has moved", each: [2, 2.5, 3, 4, 5, 6, 8], many: [20, 30, 40, 50, 80, 100, 200], unit: "cm", words: "centimeters", one: "year", ones: "years", rate: "cm a year", ask: "How many centimeters is that each year?", sense: "Plates are about as fast as your fingernails grow." },
  { does: "A glacier creeps", did: "A glacier has crept", each: [0.2, 0.3, 0.5, 0.8, 2], many: [30, 50, 60, 80, 90, 100], unit: "m", words: "meters", one: "day", ones: "days", rate: "m a day", ask: "How many meters is that each day?", sense: "You cannot see it move, but poles set up on the ice show it within days." },
  { does: "A lamp passes on", did: "A lamp has passed on", each: [5, 8, 12, 20, 40, 60], many: [20, 30, 50, 80, 90, 120, 200], unit: "J", words: "joules", one: "second", ones: "seconds", rate: "W", ask: "How many watts is that?", sense: "One watt is one joule in each second." },
  { does: "The Moon moves away from the Earth by", did: "The Moon has moved away from the Earth by", each: [3.8], many: [10, 20, 25, 50, 80, 100, 200, 300], unit: "cm", words: "centimeters", one: "year", ones: "years", rate: "cm a year", ask: "How many centimeters is that each year?", sense: "This is really measured, with flashes of light that come back from mirrors on the Moon." },
  { does: "A dripstone in a cave grows by", did: "A dripstone in a cave has grown by", each: [5, 8, 12, 15, 20], many: [4, 6, 10, 15, 20, 30, 40], unit: "mm", words: "millimeters", one: "century", ones: "centuries", rate: "mm a century", ask: "How many millimeters is that each century?", sense: "That is slow. One touch can break off a thousand years." },
  { does: "Mud on the floor of the deep sea piles up by", did: "Mud on the floor of the deep sea has piled up by", each: [2, 3, 5, 8, 15], many: [20, 30, 50, 60, 100, 200], unit: "mm", words: "millimeters", one: "thousand years", ones: "thousand years", rate: "mm in a thousand years", ask: "How many millimeters is that in each thousand years?", sense: "A single layer of mud in the sea can hold the history of a whole ice age." },
];

/** Joules of food energy a day. */
const EATERS = [["A mouse", [4e4, 5e4, 6e4]], ["A house cat", [1e6, 1.2e6, 1.4e6]], ["A large dog", [4e6, 5e6, 6e6]], ["A small child", [5e6, 6e6, 7e6]], ["An adult who sits all day", [8e6, 9e6]], ["A farm worker", [1.4e7, 1.6e7, 1.8e7]], ["A cyclist in a long race", [2.2e7, 2.5e7]], ["A horse", [7e7, 8e7, 9e7]], ["An elephant", [2e8, 2.5e8]]] as const;
const DEVICES = [["An electric heater", [1000, 1500, 2000]], ["A television", [80, 100, 120]], ["A desktop computer", [150, 200, 250]], ["A slow cooker", [160, 220, 300]], ["A class of 20 people", [2300, 2400]]] as const;
/** Power in watts and mass in kilograms of some stars. */
const STARS = [["The Sun", 3.8e26, 2e30], ["The star Sirius", 9.6e27, 4.1e30], ["The star Vega", 1.5e28, 4.2e30], ["The star Alpha Centauri A", 5.8e26, 2.2e30], ["The star Procyon", 2.7e27, 3e30], ["The star Altair", 4.1e27, 3.6e30], ["The star Tau Ceti", 1.9e26, 1.6e30], ["The star Epsilon Eridani", 1.3e26, 1.6e30]] as const;
const C2 = 9e16;
const heatTalk = (w: number) => (w < 2 ? "That is hardly enough for a tiny night light." : w < 40 ? "That is about as much as a modern lamp." : w < 150 ? "That is in the range of an old-fashioned light bulb." : w < 400 ? "That is like a few old-fashioned light bulbs together." : "An electric heater for a room has 1,000 to 2,000 W.");

const makeRates = (r: Random, level: Level): Made | null => {
  if (level === 1) {
    const s = r.pick(STEADY), each = r.pick(s.each), n = r.pick(s.many), total = round(each * n, 6), kind = r.pick(s.each.length > 1 ? (["total", "count", "each"] as const) : (["total", "count"] as const));
    if (kind === "total") return {
      question: `${s.does} ${num(each)} ${s.words} each ${s.one}. How many ${s.words} does that make in ${n} ${s.ones}?`,
      right: { value: total, why: `Each ${s.one} brings ${num(each)}, and there are ${n} of them: ${num(each)} × ${n} = ${num(total)}.` },
      wrong: [
        { value: n / each, why: `You divided. But more ${s.ones} must make more ${s.words}.`, mistake: "upside-down", work: [`${n} ÷ ${num(each)} = ${num(n / each)}`] },
        { value: each / n, why: `You divided, and so ${n} ${s.ones} would bring less than a single one.`, mistake: "upside-down", work: [`${num(each)} ÷ ${n} = ${num(each / n)}`] },
        { value: each, why: `That is the share of one ${s.one}. The question is about ${n} ${s.ones}.`, mistake: "stopped-early" },
      ],
      typed: { unit: s.unit, hint: `How many ${s.words} are there after only 2 ${s.ones}?` },
      solution: [`Every ${s.one} brings the same ${num(each)} ${s.unit}.`, `You know how many there are, ${n}, so multiply: ${num(each)} × ${n} = ${num(total)} ${s.unit}.`],
      sense: s.sense,
      proof: () => addUp(each, n),
    };
    if (kind === "count") return {
      question: `${s.does} ${num(each)} ${s.words} each ${s.one}. ${s.ones === "thousand years" ? "How many thousand years" : `How many ${s.ones}`} does it take to make ${num(total)} ${s.words}?`,
      right: { value: n, why: `Ask how many times ${num(each)} fits into ${num(total)}: ${num(total)} ÷ ${num(each)} = ${n}.` },
      wrong: [
        { value: total * each, why: `You multiplied. But the faster it goes, the less time it needs, so the ${num(each)} belongs below.`, mistake: "upside-down", work: [`${num(total)} × ${num(each)} = ${num(total * each)}`] },
        { value: each / total, why: `The division is turned over. You want to know how often ${num(each)} fits into ${num(total)}, and not the reverse.`, mistake: "upside-down", work: [`${num(each)} ÷ ${num(total)} = ${num(each / total)}`] },
      ],
      typed: { unit: s.ones, hint: `How many times does ${num(each)} fit into ${num(total)}?` },
      solution: [`Each ${s.one} makes ${num(each)} ${s.unit}.`, `You are looking for how many of them are needed, so divide: ${num(total)} ÷ ${num(each)} = ${n} ${s.ones}.`],
      sense: `Check it: ${n} × ${num(each)} is ${num(total)} again.`,
      proof: () => howOften(total, each),
    };
    return {
      question: `${s.did} ${num(total)} ${s.words} in ${n} ${s.ones}, always at the same rate. ${s.ask}`,
      right: { value: each, why: `Share the ${num(total)} evenly among the ${n}: ${num(total)} ÷ ${n} = ${num(each)}.` },
      wrong: [
        { value: total * n, why: `You multiplied. One ${s.one} cannot bring more than all ${n} together.`, mistake: "upside-down", work: [`${num(total)} × ${n} = ${num(total * n)}`] },
        { value: n / total, why: "The division is turned over. What is shared out has to stand on top.", mistake: "upside-down", work: [`${n} ÷ ${num(total)} = ${num(n / total)}`] },
        { value: total, why: `That is what all ${n} ${s.ones} brought together. The question is about one.`, mistake: "stopped-early" },
      ],
      typed: { unit: s.rate, hint: `Share ${num(total)} evenly among ${n}.` },
      solution: [`In ${n} ${s.ones} it was ${num(total)} ${s.unit} altogether.`, `For one ${s.one} share it out evenly: ${num(total)} ÷ ${n} = ${num(each)}.`],
      sense: s.sense,
      proof: () => solve((x) => addUp(x, n) - total, 0, total + 1),
    };
  }
  if (level === 2) return oneOf(r, [
    () => {
      const [who, all] = r.pick(EATERS), E = r.pick(all), W = E / 86400;
      return {
        question: `${who} takes in food worth about ${large(E)} joules a day. Nearly all of it ends up as heat. How many watts is that?`,
        right: { value: W, why: `A day has 24 × 60 × 60 = 86,400 seconds, and ${large(E)} ÷ 86,400 = ${num(W)} joules in each second.` },
        wrong: [
          { value: E / 24, why: "That is how many joules there are in each hour. A watt is a joule in each second.", mistake: "lost-unit", work: [`${large(E)} ÷ 24 = ${num(E / 24)}`] },
          { value: E / 1440, why: "That is how many joules there are in each minute. There is one more 60 to go.", mistake: "lost-unit", work: ["24 × 60 = 1,440", `${large(E)} ÷ 1,440 = ${num(E / 1440)}`] },
          { value: E / 3600, why: "You divided by the seconds of one hour. The energy is spread over a whole day.", mistake: "lost-unit", work: [`${large(E)} ÷ 3,600 = ${num(E / 3600)}`] },
          { value: E * 86400, why: "You multiplied. One second cannot hold more than the whole day.", mistake: "upside-down", work: [`${large(E)} × 86,400 = ${num(E * 86400)}`] },
        ],
        typed: { unit: "W", hint: "How many seconds does a day have? A watt is one joule in each of them." },
        solution: ["Watts are joules in each second, so first turn the day into seconds: 24 × 60 × 60 = 86,400.", `Share the energy evenly among them: ${large(E)} ÷ 86,400 = ${num(W)}.`, `So it is ${num(W)} joules each second, which is ${num(W)} W.`],
        sense: heatTalk(W),
        proof: () => solve((w) => addUp(addUp(addUp(w, 60), 60), 24) - E, 0, 1e5),
      };
    },
    () => {
      const [what, all] = r.pick(DEVICES), P = r.pick(all), H = r.pick([2, 3, 4, 5, 6, 8, 10, 12]), M = (P * H * 3600) / 1e6;
      return {
        question: `${what} gives off ${num(P)} W. How many million joules is that in ${H} hours?`,
        right: { value: M, why: `${H} hours are ${num(H * 3600)} seconds, and ${num(P)} × ${num(H * 3600)} = ${num(M)} million joules.` },
        wrong: [
          { value: (P * H) / 1e6, why: "You multiplied by the hours. But the watts count joules for each second, and an hour has 3,600 of them.", mistake: "lost-unit", work: [`${num(P)} × ${H} = ${num(P * H)} J, or ${num((P * H) / 1e6)} million J`] },
          { value: (P * H * 60) / 1e6, why: "You turned the hours into minutes and stopped there. Each minute has 60 seconds more.", mistake: "lost-unit", work: [`${H} × 60 = ${H * 60}`, `${num(P)} × ${H * 60} = ${num(P * H * 60)} J, or ${num((P * H * 60) / 1e6)} million J`] },
          { value: (P * 3600) / 1e6, why: `That is the energy of a single hour. It runs for ${H}.`, mistake: "stopped-early", work: [`${num(P)} × 3,600 = ${num(P * 3600)} J, or ${num((P * 3600) / 1e6)} million J`] },
        ],
        typed: { unit: "million J", hint: `How many seconds are in ${H} hours? Each of them brings ${num(P)} J.` },
        solution: [`${num(P)} W means ${num(P)} joules in each second.`, `${H} hours are ${H} × 3,600 = ${num(H * 3600)} seconds.`, `${num(P)} × ${num(H * 3600)} = ${num(P * H * 3600)} J, which is ${num(M)} million joules.`],
        sense: "A candy bar holds about 1 million joules, so you can compare.",
        proof: () => addUp(addUp(addUp(P, 60), 60), H) / 1e6,
      };
    },
    () => {
      const spot = r.chance(0.5), r1 = r.pick(spot ? [5, 6, 7, 8, 9, 10] : [2, 2.5, 3, 4, 5]), D = r.pick(spot ? [200, 300, 500, 600, 800, 1200, 2400] : [1000, 1500, 2000, 3000, 4000, 6000]), T = D / (10 * r1);
      return {
        question: spot ? `Deep under a plate sits a hot spot. It builds one volcano after another while the plate creeps on above it at ${num(r1)} cm a year. One old volcano is now ${num(D)} km away from the hot spot. How many million years ago was it built?`
          : `Two pieces of land lie ${num(D)} km apart today and move away from each other by ${num(r1)} cm a year. If it was always like this, how many million years ago did they part?`,
        right: { value: T, why: `${num(D)} km are ${num(D / 10)} million cm, and ${num(D / 10)} million ÷ ${num(r1)} = ${num(T)} million years.` },
        wrong: [
          { value: D / r1, why: "You divided kilometers by centimeters. Before the two can meet, one of them has to be changed.", mistake: "lost-unit", work: [`${num(D)} ÷ ${num(r1)} = ${num(D / r1)}`] },
          { value: D / (1000 * r1), why: "You took 1,000 cm for a kilometer. It has 1,000 meters, and each of them has 100 cm.", mistake: "lost-unit", work: [`${num(D)} × 1,000 = ${num(D * 1000)} cm`, `${num(D * 1000)} ÷ ${num(r1)} = ${num((D * 1000) / r1)} years, or ${num(D / (1000 * r1))} million`] },
          { value: T * 1e6, why: "That is the number of years. The question asks for millions of years.", mistake: "lost-unit", work: [`${num(D * 1e5)} ÷ ${num(r1)} = ${num(T * 1e6)}`] },
          { value: (D * r1) / 10, why: "You multiplied. But the faster it goes, the shorter ago it was.", mistake: "upside-down", work: [`${num(D / 10)} × ${num(r1)} = ${num((D * r1) / 10)}`] },
        ],
        typed: { unit: "million years", hint: "A kilometer is 100,000 cm. How many centimeters are there in all, and how many go by each year?" },
        solution: [`A kilometer has 100,000 cm, so ${num(D)} km are ${num(D / 10)} million cm.`, `Each year makes ${num(r1)} cm. Ask how many years are needed: ${num(D / 10)} million ÷ ${num(r1)}.`, `That is ${num(T)} million years.`],
        sense: "A handy rule: 1 cm a year is 10 km in a million years.",
        proof: () => howOften(D * 1000, r1 * 100) / 100,
      };
    },
  ]);
  return oneOf(r, [
    () => {
      const [star, P, mass] = r.pick(STARS), [span, T] = r.pick([["minute", 60], ["hour", 3600], ["day", 86400]] as const), each = P / C2 / 1e9, M = each * T;
      if (M > 9e5) return null;
      return {
        question: `${star} sends out ${num(P)} joules every second. That energy has a mass, by E = m c², and c² is 9 × 10¹⁶. How many billion kilograms does it lose in one ${span}?`,
        right: { value: M, why: `Each second takes ${num(P)} ÷ (9 × 10¹⁶) = ${num(each)} billion kg away, and one ${span} has ${num(T)} seconds.` },
        wrong: [
          { value: each, why: `That is the loss in one second. The question asks for one ${span}.`, mistake: "stopped-early", work: [`${num(P)} ÷ (9 × 10¹⁶) = ${num(each * 1e9)} kg`] },
          { value: M * 1000, why: "Somewhere a factor of 1,000 was lost. A billion is 10⁹, and not 10⁶.", mistake: "lost-unit", work: [`${num(each * 1e9)} kg taken as ${num(each * 1000, 4)} billion kg`, `${num(each * 1000, 4)} × ${num(T)} = ${num(M * 1000)}`] },
          { value: each / T, why: `You divided by the ${num(T)} seconds. But more time must make the loss larger.`, mistake: "upside-down", work: [`${num(each)} ÷ ${num(T)} = ${num(each / T)}`] },
        ],
        typed: { unit: "billion kg", hint: `First one second: divide the digits, then subtract the powers. After that, count the seconds of one ${span}.` },
        solution: [
          "E = m c² is a price list: each kilogram that goes gives 9 × 10¹⁶ J. So ask how many times that fits into the energy of one second.",
          `${num(P)} ÷ (9 × 10¹⁶) = ${num(each * 1e9, 4)} kg, which is ${num(each, 4)} billion kg each second.`,
          `One ${span} has ${num(T)} seconds: ${num(each, 4)} × ${num(T)} = ${num(M)} billion kg.`,
        ],
        sense: `It sounds like a lot. But the star has about ${num(mass)} kg, so it will not notice for billions of years.`,
        proof: () => solve((m) => m * 1e9 * C2 - addUp(P, T), 0, 1e8),
      };
    },
    () => {
      const light = r.pick([0.7, 1.4, 2.1, 2.8, 3.5, 4.2, 5.6, 6.3, 7, 14, 21, 28, 35, 42, 105]), H = light / 0.007;
      return {
        question: `A star shines by turning hydrogen into helium. 0.7% of the mass of the hydrogen leaves as light. The star loses ${num(light)} billion kg each second in this way. How many billion kg of hydrogen does it turn into helium each second?`,
        right: { value: H, why: `Of each kilogram of hydrogen 0.007 kg becomes light. So it takes ${num(light)} ÷ 0.007 = ${num(H)} billion kg.` },
        wrong: [
          { value: light * 0.007, why: "You took 0.7% of the light. But the light is the small part, and the hydrogen is the whole.", mistake: "upside-down", work: [`${num(light)} × 0.007 = ${num(light * 0.007)}`] },
          { value: light / 0.7, why: "0.7% is not 0.7. It is 0.7 of a hundredth, so 0.007.", mistake: "lost-unit", work: [`${num(light)} ÷ 0.7 = ${num(light / 0.7)}`] },
          { value: light / 0.07, why: "0.7% is 0.007. One zero got lost.", mistake: "lost-unit", work: [`${num(light)} ÷ 0.07 = ${num(light / 0.07)}`] },
        ],
        typed: { unit: "billion kg", hint: "Take one kilogram of hydrogen first. How much of it leaves as light?" },
        solution: ["0.7% means 0.7 out of every 100, so of 1 kg hydrogen 0.007 kg leave as light.", `Now ask how many such kilograms it takes to make ${num(light)} billion kg of light.`, `${num(light)} ÷ 0.007 = ${num(H)} billion kg of hydrogen each second.`],
        sense: "It must be far more than what leaves as light, since nearly everything stays behind as helium.",
        proof: () => solve((h) => h - h * 0.993 - light, 0, 1e6),
      };
    },
    () => {
      const [star, P, M] = r.pick(STARS), [fuel, q] = r.pick([["coal", 3e7], ["dry wood", 1.6e7], ["gasoline", 4.5e7]] as const), E = M * q, s = E / P, T = s / 3.15e7;
      return {
        question: `${star} has a mass of ${num(M)} kg and sends out ${num(P)} J every second. Suppose it were made of ${fuel}, which gives ${num(q)} J for each kilogram when it burns. How many years could it shine? A year has 3.15 × 10⁷ seconds.`,
        right: { value: T, why: `All the fuel together holds ${num(E)} J. That lasts ${num(s)} seconds, or ${num(T)} years.` },
        wrong: [
          { value: s, why: "That is the time in seconds. The question asks for years.", mistake: "stopped-early", work: [`${num(E)} ÷ (${num(P)}) = ${num(s)}`] },
          { value: s / 86400, why: "You divided by the seconds of a day, so this is the number of days.", mistake: "lost-unit", work: [`${num(s)} ÷ 86,400 = ${num(s / 86400)}`] },
          { value: 1 / T, why: "The last division is turned over. More fuel must make it last longer.", mistake: "upside-down", work: [`${num(P * 3.15e7)} J a year ÷ (${num(E)} J) = ${num(1 / T)}`] },
        ],
        typed: { unit: "years", hint: "First the energy of all the fuel together. Then ask how many seconds it lasts, and turn them into years." },
        solution: [
          `Each kilogram gives ${num(q)} J, and there are ${num(M)} of them: together ${num(E)} J.`,
          `Every second ${num(P)} J go out, so it lasts ${num(E)} ÷ (${num(P)}) = ${num(s)} seconds.`,
          `In years: ${num(s)} ÷ (3.15 × 10⁷) = ${num(T)}.`,
        ],
        sense: "The oldest rocks on Earth are about 4 billion years old. So stars cannot be burning anything in the ordinary way.",
        proof: () => solve((y) => addUp(P * 3.15e7, y) - E, 0, 1e5),
      };
    },
    () => {
      const up = r.pick([4, 5, 6, 7, 8, 10]), down = r.pick([1, 2, 3, 4, 5, 6]), T = r.pick([0.5, 1, 1.5, 2, 3]), h = (up - down) * T;
      if (down >= up || h > 8.5) return null;
      return {
        question: `Two plates collide, and flat land at the level of the sea begins to rise by ${up} mm a year. At the same time rain and ice wear ${num(down)} mm a year off the top. How many kilometers high is it after ${num(T)} million years?`,
        right: { value: h, why: `What is left each year is ${up} − ${down} = ${up - down} mm, and 1 mm a year makes 1 km in a million years.` },
        wrong: [
          { value: up * T, why: `You counted only the rising. The rain takes ${down} mm of it away again each year.`, mistake: "one-part-only", work: [`${up} × ${num(T)} = ${num(up * T)} km`] },
          { value: (up + down) * T, why: "You added the two. But what the rain takes away makes the mountain lower.", mistake: "upside-down", work: [`${up} + ${down} = ${up + down} mm a year`, `${up + down} × ${num(T)} = ${num((up + down) * T)} km`] },
          { value: h * 1000, why: "That is the height in meters. The question asks for kilometers.", mistake: "lost-unit", work: [`${up - down} × ${num(T)} × 1,000 = ${num(h * 1000)}`] },
        ],
        typed: { unit: "km", hint: "What is left over in one year? And how many kilometers are a million millimeters?" },
        solution: [`Each year the land gains ${up} mm and loses ${down} mm. That leaves ${up - down} mm.`, "A million millimeters are 1,000 m, or 1 km. So 1 mm a year makes 1 km in a million years.", `${up - down} × ${num(T)} = ${num(h)} km.`],
        sense: h > 5 ? "Only a few mountain ranges on Earth are as high as that." : "That is a common height for mountains. The highest one on Earth has not quite 9 km.",
        proof: () => { let mm = 0; for (let i = 0; i < T * 1000; i++) mm = mm + up * 1000 - down * 1000; return mm / 1e6; },
      };
    },
  ]);
};

const nerveCases: Record<Level, ((r: Random) => Case)[]> = {
  1: [
    (r) => {
      const [story, right, why, wrong1, wrong2, sense] = r.pick([
        ["A wave runs around a stadium and passes 800 seats in 40 seconds. What has traveled all that way?", "Only the pattern of standing up and sitting down", "Every person stays at one seat. Each one stands up when the neighbor does.", ["The people, each a few seats along", "Look at one person: up, down, and still in the same seat."], ["The air that the people push along", "Nobody needs to push any air. A wave works just as well behind glass."], "The wave passes 20 seats a second. No person could run along that fast through the rows."],
        ["You tip the first of 300 dominoes in a row. A little later the last one falls. What has traveled along the row?", "Only the falling", "Each domino falls against the next one and then lies still, close to where it stood.", ["The first domino, pushed along by the others", "The first one lies where it fell. You can go and look."], ["A little bit of each domino", "Nothing comes off. Afterwards every domino is whole and near its place."], "Set them up again, and the row can carry another message."],
        ["You light one end of a long fuse. The flame runs along it, and a while later it reaches the other end. What has traveled?", "Only the burning", "Each bit of powder burns where it lies and heats the next bit until that one burns as well.", ["The powder, blown along by the flame", "The powder burns where it lies. The ash is left all along the way."], ["The heat of the first spark, carried from one end to the other", "That heat is gone after a moment. Every bit of powder brings its own."], "In one way it differs from a nerve: a fuse can be used only once."],
        ["A row of people pass on a squeeze: each one squeezes the next hand after feeling it. At the end of the row the last person feels it. What has traveled?", "Only the squeezing", "Each person uses their own muscles. What goes along is that it is now the next one's turn.", ["The strength of the first person", "The last squeeze can be stronger than the first. Everybody uses their own strength."], ["Something that flows from hand to hand", "Nothing passes through the skin. With gloves on it works just as well."], "It takes a moment for each person, and that sets the speed of the whole thing."],
      ] as const);
      return {
        question: story, right: [right, why],
        wrong: [[...wrong1, "stuff-travels"], [...wrong2, "stuff-travels"]],
        solution: ["Pick out one single piece and follow only that one.", "It moves a little, sets off its neighbor, and stays where it is.", "So no piece makes the trip. What runs along is a pattern, and in a nerve it is the same."],
        sense, because: "Mark one piece with paint. When the message has arrived at the far end, the paint is still where it was.",
      };
    },
    (r) => r.pick<Case>([
      {
        question: "At rest the inside of a nerve is about 0.07 volts negative, compared with the outside. Where does this come from?",
        right: ["Potassium ions leak out, and each takes its positive charge with it", "When positive charge leaves, the inside is left a little negative."],
        wrong: [["Electrons have run in along the nerve, as in a wire", "Hardly any free electrons run in a nerve. The charges that move here are whole ions, and they go through the wall.", "wire-picture"], ["A negative liquid has flowed in from the brain", "Nothing flows in from the end. It happens at every spot by itself, through the wall right there.", "stuff-travels"]],
        solution: ["Pumps in the wall bring potassium in and sodium out.", "Potassium can leak back out a little, and a potassium ion is positive.", "So positive charge leaves, and the inside is left negative."],
        sense: "It is a small voltage. A flashlight battery has about twenty times as much.",
        because: "Put more potassium into the liquid outside, so that less leaks out, and the measured voltage gets smaller.",
      },
      {
        question: "For about a thousandth of a second, one spot inside a nerve turns from negative to positive. What brings the positive charge?",
        right: ["Sodium ions that rush in through gates in the wall", "They were pumped out before. Now the gates open, and they come in right at this spot."],
        wrong: [["Electrons that flow away along the nerve, as in a wire", "The gates are in the wall, and what goes through them are ions. No current of electrons runs down the nerve.", "wire-picture"], ["Positive ions that have come all the way from where the pulse began", "They come from just outside the wall, a tiny step away. Next to every spot there are plenty.", "stuff-travels"]],
        solution: ["The pumps have pushed sodium ions out of the nerve beforehand.", "When a spot is disturbed, small gates in its wall open.", "Sodium ions are positive. They rush in, and for a moment the inside is positive."],
        sense: "Then the spot goes back to rest, and it is soon ready for the next pulse.",
        because: "In a bath without any sodium a nerve makes no pulses. Give the sodium back, and it works again.",
      },
    ]),
  ],
  2: [
    (r) => {
      const [what, end] = r.pick([["A dentist's injection", "the tooth does not hurt, though it is being drilled"], ["The poison of the puffer fish", "the muscles no longer hear from the brain"], ["A numbing cream", "you do not feel the needle"]] as const);
      return {
        question: `${what} keeps the sodium gates in the wall of a nerve shut at one spot. What happens to a pulse that comes along the nerve to this spot?`,
        right: ["It ends there, because this spot cannot be set off", "Every spot must make the pulse anew. If one cannot, the next one is never disturbed."],
        wrong: [["It goes on, because the electrons still flow through the inside", "No flow of electrons carries the pulse. It lives from the ions that cross the wall, and that has just been stopped.", "wire-picture"], ["It goes on more slowly, because the sodium has to find another way along the tube", "Sodium does not travel along the tube. It only crosses the wall, spot by spot.", "stuff-travels"]],
        solution: ["A pulse is made again at every spot: the gates open, sodium comes in, and this disturbs the next spot.", "Where the gates stay shut, no sodium comes in.", "The next spot is not disturbed, so the pulse ends.", `The result: ${end}.`],
        sense: "Take one domino out of a row, and the falling stops at the gap.",
        because: "The nerve is whole, and beyond the blocked spot it still works. Set it off there, and a new pulse runs on.",
      };
    },
    (r) => {
      const [who, d] = r.pick([["a giraffe's leg", "2 m"], ["a whale's back", "15 m"], ["your leg", "1 m"], ["an elephant's leg", "2 m"]] as const);
      return {
        question: `A pulse runs ${d} along a nerve in ${who} and is just as strong at the end as at the beginning. A shout gets weaker on its way. Why not the pulse?`,
        right: ["Every spot makes the pulse anew, from its own stored charge", "The energy does not come from the start. Each piece of wall was charged beforehand and adds its own."],
        wrong: [["A nerve conducts so well that nothing gets lost", "Measured as a wire, a nerve is very poor. Without the gates a signal would fade within millimeters.", "wire-picture"], ["The sodium that came in at the start is kept together all the way", "That sodium stays near where it came in. A little farther on, other sodium does the same.", "stuff-travels"]],
        solution: ["A shout spreads the energy of one mouth over more and more air, so it gets weaker.", "In a nerve the pumps have charged every bit of the wall beforehand.", "The pulse only sets this charge free, spot after spot.", "So at each spot it is as strong as at the first."],
        sense: "The flame on a fuse does not get weaker either, because the powder is there all the way.",
        because: "Start a pulse in the middle of the nerve with a weaker or a stronger touch. As soon as it starts at all, it has the same size everywhere.",
      };
    },
    (r) => {
      const [hit, d] = r.pick([["You stub your toe", 1.6], ["A stone falls on your foot", 1.7], ["You drop a hammer on your foot", 1.4]] as const), slow = r.pick([0.9, 1, 1.2]), fast = r.pick([50, 60]);
      return {
        question: `${hit}. You feel the knock at once, and a dull, burning pain comes ${num(d / slow, 2)} seconds later. The way to the head is the same, ${num(d)} m. What is behind it?`,
        right: ["There are different nerves, and the one for the dull pain is far slower", `At ${fast} m/s the knock needs ${num(d / fast, 2)} s, and at ${num(slow)} m/s the pain needs ${num(d / slow, 2)} s.`],
        wrong: [["Both signals arrive at the speed of light, and the brain takes longer to notice the pain", "Neither is anywhere near the speed of light. On the slow nerves one can measure the pulse as it creeps along.", "wire-picture"], ["The pain is a substance that has to flow from the foot to the head", "No substance flows up. At that speed it would have to race through the tube, and nothing pushes it.", "stuff-travels"]],
        solution: ["Depending on the nerve, a pulse runs at 1 to 100 m/s.", `The knock comes along a fast one: ${num(d)} ÷ ${fast} = ${num(d / fast, 2)} s.`, `The dull pain comes along a thin, slow one: ${num(d)} ÷ ${num(slow)} = ${num(d / slow, 2)} s.`],
        sense: "Bump your forehead instead, and the two come nearly together, because the way is short.",
        because: `The delay grows with the distance to the head. A decision in the brain would take the same time from everywhere.`,
      };
    },
  ],
  3: [
    (r) => r.pick<Case>([
      {
        question: "All pulses in one nerve have the same size. So how does it tell the brain whether you are touching something lightly or pressing hard?",
        right: ["By how many pulses it sends each second", "Light pressure gives a few pulses a second, strong pressure gives many. Each single one is the same."],
        wrong: [["By sending more electrons with each pulse, like a stronger current in a wire", "The size of a pulse is fixed by the charge stored in the wall. Pressing harder does not change that.", "wire-picture"], ["By sending more of a substance along the tube", "Nothing flows along the tube. The substance at the far end is let go anew for each pulse.", "stuff-travels"]],
        solution: ["A spot is set off or it is not. Once it is, it gives everything that was stored there.", "So a single pulse says only that there is something.", "What can still vary is how quickly one follows the other, from a few up to several hundred a second.", "The brain reads the strength from this number."],
        sense: "It is like knocking on a door: the more urgent it is, the faster you knock.",
        because: "Record the pulses of one nerve while a weight presses on the skin. Add weight, and the peaks stay equally high but stand closer together.",
      },
      {
        question: "Right after its pulse, a spot of the nerve is deaf for about a thousandth of a second: its gates cannot open again yet. What would happen without this rest?",
        right: ["Each spot could set off the one behind it, again and again", "A positive spot disturbs its neighbors on both sides. Only the rest keeps the one behind quiet. Without it pulses would run both ways without end."],
        wrong: [["The pulse would be faster, because the electrons would not have to wait", "The pulse runs into fresh parts of the nerve that are not resting anyway. And no electrons are waiting.", "wire-picture"], ["The sodium would pile up at the end of the nerve", "Sodium does not go along the nerve. It crosses the wall and is pumped out again at the same place.", "stuff-travels"]],
        solution: ["A spot that is positive disturbs the wall on both sides of it, ahead and behind.", "Ahead the nerve is fresh, and there the pulse goes on.", "Behind it the spot has just had its pulse. If it could answer again at once, a second pulse would start backward.", "The short rest prevents that, so the pulse runs one way."],
        sense: "In a stadium it is the same: whoever has just sat down is not yet ready to jump up again.",
        because: "Set off a nerve in the middle, where both sides are fresh, and two pulses do run off, one in each direction.",
      },
      {
        question: "A poison stops the pumps in the wall of a nerve. The gates still work. What happens to the nerve?",
        right: ["It still sends pulses, but slowly it runs down like a battery", "The pumps store the charge beforehand. The pulses only use it up, a little each time."],
        wrong: [["Nothing changes, because the signal is electrical and needs no pumps", "The electricity comes from sodium and potassium being apart, and it was the pumps that parted them.", "wire-picture"], ["It is silent at once, because the pumps push the signal along", "The pumps push nothing along the nerve. They work across the wall, long before the pulse comes.", "stuff-travels"]],
        solution: ["The pumps bring sodium out and potassium in, and so they charge every spot of the wall.", "A single pulse lets only a tiny part of the ions through.", "So the store lasts for a good while without the pumps.", "But every pulse and every leak uses up some of it, and in the end inside and outside are alike."],
        sense: "This is also why a nerve needs food and oxygen all the time, even when it sends nothing.",
        because: "The experiment has been done on the giant nerves of squid: with the pumps poisoned, they fired on many thousands of times.",
      },
    ]),
  ],
};
const makeNerve = (r: Random, level: Level): Made | null => {
  if (level === 1 && r.chance(0.45)) {
    const [who, all] = r.pick([["a cat", [0.4]], ["a tall man", [1.2, 1.4]], ["a horse", [1.8, 2.5]], ["a giraffe", [4, 5]], ["a blue whale", [15, 18, 24]]] as const), d = r.pick(all), v = r.pick([25, 40, 50, 80, 100]), t = d / v;
    return {
      question: `In ${who} the nerves from the far end of the body to the head are ${num(d)} m long. A pulse runs along them at ${v} m/s. How long does it take?`,
      right: { text: `${num(t)} seconds`, value: t, why: `At ${v} m in each second it needs ${num(d)} ÷ ${v} = ${num(t)} s.` },
      wrong: [
        { text: `${num(d / 2e8)} seconds`, value: d / 2e8, why: `That would be right for a copper wire, where a signal runs at about 200 million m/s. The nerve does ${v} m/s.`, mistake: "wire-picture", work: [`${num(d)} ÷ (2 × 10⁸) = ${num(d / 2e8)} s`] },
        { text: `${num(v / d)} seconds`, value: v / d, why: "The division is turned over. A longer way must take more time.", mistake: "upside-down", work: [`${v} ÷ ${num(d)} = ${num(v / d)}`] },
        { text: `${num(v * d)} seconds`, value: v * d, why: "You multiplied. A faster pulse must take less time.", mistake: "upside-down", work: [`${v} × ${num(d)} = ${num(v * d)}`] },
      ].slice(r.int(0, 1)), // Without the copper wire the right time is the shortest one, so it does not always stand at the same place.
      solution: [`The pulse makes ${v} m in every second.`, `For ${num(d)} m it needs ${num(d)} ÷ ${v} = ${num(t)} seconds.`],
      sense: t > 0.12 ? "That is long enough to notice. A big animal really hears late from its tail." : "It is less than a blink, and still millions of times longer than in a wire.",
      proof: () => { let x = 0, s = 0; const dt = t / 5000; while (x < d - 1e-9) { x += v * dt; s += dt; } return s; },
    };
  }
  if (level === 3 && r.chance(0.3)) {
    const who = r.pick(PEOPLE), hot = r.pick(["a hot plate", "a thorn", "a hot pan", "the glass of a hot oven door"]), d1 = r.pick([0.8, 0.9, 1]), v1 = r.pick([20, 25, 40, 50]), d2 = r.pick([0.4, 0.5, 0.6]), v2 = r.pick([50, 80, 100]), gaps = r.pick([2, 3, 4, 5]), t1 = (d1 / v1) * 1000, t2 = (d2 / v2) * 1000, all = t1 + gaps + t2;
    return {
      question: `${who} touches ${hot}. A pulse runs ${num(d1)} m from the finger to the thick cord of nerves in the back, at ${v1} m/s. There the message has to cross ${gaps} gaps between cells, and each gap takes a thousandth of a second. Then a pulse runs ${num(d2)} m to a muscle of the arm at ${v2} m/s. After how many thousandths of a second does the muscle get the message to pull the hand away?`,
      right: { value: all, why: `In thousandths of a second: ${num(t1)} on the way in, ${gaps} for the gaps and ${num(t2)} on the way out, together ${num(all)}.` },
      wrong: [
        { value: t1 + gaps, why: `The way out to the muscle is missing. That is another ${num(d2)} m.`, mistake: "one-part-only", work: [`${num(t1)} + ${gaps} = ${num(t1 + gaps)}`] },
        { value: t1 + t2, why: `The gaps are missing. At each of them a chemical has to drift across, and that takes time.`, mistake: "one-part-only", work: [`${num(t1)} + ${num(t2)} = ${num(t1 + t2)}`] },
        { value: all / 1000, why: "That is the time in seconds. The question counts in thousandths of a second.", mistake: "lost-unit", work: [`${num(d1)} ÷ ${v1} + ${num(gaps / 1000)} + ${num(d2)} ÷ ${v2} = ${num(all / 1000)}`] },
        { value: v1 / d1 + gaps + v2 / d2, why: "The divisions are turned over. A faster pulse must take less time.", mistake: "upside-down", work: [`${v1} ÷ ${num(d1)} + ${gaps} + ${v2} ÷ ${num(d2)} = ${num(v1 / d1 + gaps + v2 / d2)}`] },
      ],
      typed: { unit: "thousandths of a second", hint: "Three parts, one after the other: the way in, the gaps, the way out. Work out each one, then add." },
      solution: [
        `The way in: ${num(d1)} ÷ ${v1} = ${num(t1 / 1000)} s, which is ${num(t1)} thousandths.`,
        `At the end of each cell a chemical drifts across a gap to the next one. ${gaps} gaps take ${gaps} thousandths.`,
        `The way out: ${num(d2)} ÷ ${v2} = ${num(t2 / 1000)} s, which is ${num(t2)} thousandths.`,
        `Together ${num(t1)} + ${gaps} + ${num(t2)} = ${num(all)} thousandths of a second.`,
      ],
      sense: "The brain was not asked. The slow, burning pain needs a second or so to get there, and by then the hand is long gone.",
      proof: () => { let ms = 0, x = 0; while (x < d1 - 1e-9) { x += v1 / 1e5; ms += 0.01; } for (let i = 0; i < gaps; i++) ms++; x = 0; while (x < d2 - 1e-9) { x += v2 / 1e5; ms += 0.01; } return ms; },
    };
  }
  if (level === 3 && r.chance(0.4)) {
    const v = r.pick([25, 30, 40, 50, 60]), wait = r.pick([3, 4, 5]), a = r.pick([4, 5, 10]), b = r.pick([30, 35, 40, 50]), t1 = round(wait + (a * 10) / v, 5), t2 = round(wait + (b * 10) / v, 5), T1 = Math.round(t1 * 100) / 100, T2 = Math.round(t2 * 100) / 100, got = ((b - a) * 10) / (T2 - T1);
    if (Math.abs(got / v - 1) > 0.004) return null;
    return {
      question: `You touch the nerve of a muscle with a weak current and measure when the muscle twitches. Touched ${a} cm away from the muscle, it twitches after ${num(T1, 4)} thousandths of a second. Touched ${b} cm away, after ${num(T2, 4)} thousandths. A part of the time is always lost at the muscle itself. How fast does the pulse run along the nerve?`,
      right: { value: v, why: `The two trips differ only by ${b - a} cm of nerve and ${num(T2 - T1)} thousandths of a second. The time lost at the muscle is in both, so it drops out.` },
      wrong: [
        { value: (b * 10) / T2, why: "That time also contains what is lost at the muscle. So the nerve seems slower than it is.", mistake: "one-part-only", work: [`${num(b / 100)} m ÷ ${num(T2 / 1000, 4)} s = ${num((b * 10) / T2)} m/s`] },
        { value: (a * 10) / T1, why: "Here most of the time is lost at the muscle, and hardly any of it on the nerve.", mistake: "one-part-only", work: [`${num(a / 100)} m ÷ ${num(T1 / 1000, 4)} s = ${num((a * 10) / T1)} m/s`] },
        { value: v / 10, why: "The centimeters and the thousandths of a second did not both become meters and seconds.", mistake: "lost-unit", work: [`${b - a} ÷ ${num(T2 - T1)} = ${num(v / 10)}`] },
      ],
      typed: { unit: "m/s", hint: "Both times contain the same delay at the muscle. What is different about the two trips?" },
      solution: [
        "Each time has two parts: the run along the nerve, and a delay at the muscle that is always the same.",
        `Take the difference of the two times: ${num(T2, 4)} − ${num(T1, 4)} = ${num(T2 - T1)} thousandths of a second. The delay is gone.`,
        `In this time the pulse runs the extra ${b} − ${a} = ${b - a} cm.`,
        `${num((b - a) / 100)} m ÷ ${num((T2 - T1) / 1000)} s = ${v} m/s.`,
      ],
      sense: "It lies between 1 and 100 m/s, as it should. In 1850 the speed of a nerve was first measured in just this way.",
      proof: () => solve((s) => T2 - (b * 10) / s - (T1 - (a * 10) / s), 5, 300),
    };
  }
  return fromCases(nerveCases)(r, level);
};

const CHANGES = ["A large molecule is cut in two", "A piece of sugar is rearranged", "A fat molecule is taken apart", "Two small molecules join into one", "An old protein is cut up", "A molecule in a muscle changes its shape"] as const;
/** How many times faster a change goes when the hill is 0.1 eV lower. */
const HEATS = [["in a refrigerator at 4 °C", 66], ["on a cool day at 10 °C", 60], ["in a room at 20 °C", 52], ["at the 37 °C of your body", 42], ["in a hot spring at 60 °C", 33], ["in a washing machine at 40 °C", 41], ["in a hot spring at 80 °C", 27]] as const;
const FACTOR = 42;

/** Lets molecules hop both ways until nothing changes any more. Returns the share on the far side. */
const settled = (favor: number, faster: number): number => {
  const there = 0.0005 * Math.min(faster, 100), back = there / favor;
  let near = 1, far = 0;
  for (let i = 0; i < 60000; i++) { const go = near * there, come = far * back; near += come - go; far += go - come; }
  return far;
};

const makeHill = (r: Random, level: Level): Made | null => {
  const change = r.pick(CHANGES);
  if (level === 1) return oneOf(r, [
    () => {
      const D = r.int(1, 6) / 10, H = r.int(6, 11) / 10, l = r.int(1, 4) / 10;
      if (H - l < 0.15) return null;
      return {
        question: `${change}. The change ends ${num(D)} eV lower in energy than it began. In between is a hill ${num(H)} eV high. An enzyme lowers this hill by ${num(l)} eV. How much energy does the change give off now?`,
        right: { text: `${num(D)} eV`, value: D, why: "What comes out is the difference between the start and the end, and the enzyme moves neither of them." },
        wrong: [
          { text: `${num(D + l)} eV`, value: D + l, why: `You added the ${num(l)} eV. But they came off the hill, and not off the end.`, mistake: "speed-for-amount", work: [`${num(D)} + ${num(l)} = ${num(D + l)} eV`] },
          { text: `${num(H - l)} eV`, value: H - l, why: "That is the height of the hill now. It says how fast the change goes, and not how much it gives.", mistake: "speed-for-amount", work: [`${num(H)} − ${num(l)} = ${num(H - l)} eV`] },
          ...(D > l ? [{ text: `${num(D - l)} eV`, value: D - l, why: "The enzyme takes nothing for its work. It comes out of each round as it went in.", mistake: "enzyme-as-fuel", work: [`${num(D)} − ${num(l)} = ${num(D - l)} eV`] }] : []),
        ],
        solution: [`Before the change there is some energy, and after it ${num(D)} eV less. That difference comes out.`, `The enzyme lowers only the hill in between, from ${num(H)} to ${num(H - l)} eV.`, `So ${num(D)} eV come out, as before. They only come much sooner.`],
        sense: "If the enzyme changed this number, you could go down with it and back without it, and get energy from nothing.",
        // Follow the energy all the way: up the lowered hill, and down on the other side.
        proof: () => { const n = 1000, top = H - l; let out = 0, at = 0; for (let i = 1; i <= 2 * n; i++) { const next = i <= n ? (top * i) / n : top - ((top + D) * (i - n)) / n; out += at - next; at = next; } return out; },
      };
    },
    () => {
      const [where, f] = r.pick(HEATS), n = r.pick([2, 3]), right = f ** n;
      return {
        question: `Every 0.1 eV that is taken off its hill makes a change about ${f} times faster ${where}. An enzyme lowers the hill by 0.${n} eV. How many times faster does the change go?`,
        right: { value: right, why: `Each 0.1 eV multiplies the speed by ${f}: ${Array(n).fill(f).join(" × ")} = ${num(right)}.` },
        wrong: [
          { value: f * n, why: `You added ${f} for each step. But each step makes everything ${f} times faster, what the last one gained as well.`, mistake: "grows-evenly", work: [`${n} × ${f} = ${f * n}`] },
          { value: f, why: `That is the gain from the first 0.1 eV alone. There are ${n} such steps.`, mistake: "stopped-early" },
          { value: f ** (n + 1), why: `You multiplied one time too many. There are ${n} steps of 0.1 eV.`, mistake: "upside-down", work: [`${Array(n + 1).fill(f).join(" × ")} = ${num(f ** (n + 1))}`] },
        ],
        typed: { unit: "times", hint: `0.${n} eV are ${n} steps of 0.1 eV. What does each step do to the speed?` },
        solution: [`0.${n} eV are ${n} steps of 0.1 eV.`, `The first step makes it ${f} times faster. The second makes that ${f} times faster again${n === 3 ? ", and so does the third" : ""}.`, `${Array(n).fill(f).join(" × ")} = ${num(right)} times.`],
        sense: "A small change in the hill makes a huge change in the speed. That is why enzymes can do so much.",
        proof: () => Math.exp(n * Math.log(f)),
      };
    },
  ]);
  if (level === 2) return oneOf(r, [
    () => {
      const three = r.chance(0.4), t = three ? r.pick([5, 10, 20, 30, 60, 100]) : r.pick([1, 2, 3, 5, 8, 10, 12, 20, 48]), unit = three ? 86400 : 3600, n = three ? 3 : 2, s = t * unit, after = s / FACTOR ** n;
      const word = three ? "day" : "hour";
      return {
        question: `Without help a change in a cell takes ${t} ${t === 1 ? word : `${word}s`}. An enzyme lowers its hill by 0.${n} eV. At body temperature every 0.1 eV makes it 42 times faster. How many seconds does it take now?`,
        right: { value: after, why: `It goes ${Array(n).fill(42).join(" × ")} = ${num(FACTOR ** n)} times faster, and ${num(s)} s ÷ ${num(FACTOR ** n)} = ${num(after)} s.` },
        wrong: [
          { value: s / (FACTOR * n), why: `You counted 42 for each 0.1 eV and added. The steps multiply.`, mistake: "grows-evenly", work: [`${n} × 42 = ${42 * n}`, `${num(s)} ÷ ${42 * n} = ${num(s / (42 * n))} s`] },
          { value: s / FACTOR, why: `You used a single step. 0.${n} eV are ${n} steps of 0.1 eV.`, mistake: "stopped-early", work: [`${num(s)} ÷ 42 = ${num(s / 42)} s`] },
          { value: t / FACTOR ** n, why: `That is the time in ${word}s. The question asks for seconds.`, mistake: "lost-unit", work: [`${t} ÷ ${num(FACTOR ** n)} = ${num(t / FACTOR ** n)}`] },
        ],
        typed: { unit: "s", hint: `First the factor: ${n} steps of 0.1 eV. Then turn the ${t === 1 ? word : `${word}s`} into seconds.` },
        solution: [`0.${n} eV are ${n} steps, and each one makes the change 42 times faster: ${Array(n).fill(42).join(" × ")} = ${num(FACTOR ** n)}.`, `${t} ${t === 1 ? `${word} is` : `${word}s are`} ${num(s)} seconds.`, `${num(s)} ÷ ${num(FACTOR ** n)} = ${num(after)} seconds.`],
        sense: "A cell cannot wait for hours. With an enzyme it does not have to.",
        proof: () => { let left = s; for (let i = 0; i < n * 1000; i++) left /= FACTOR ** 0.001; return left; },
      };
    },
    () => {
      const D = r.int(2, 6) / 10, H = r.int(7, 12) / 10, l = r.int(2, 5) / 10, back = H - l + D;
      if (H - l < 0.15) return null;
      return {
        question: `${change}. The change ends ${num(D)} eV below where it began. The hill on the way is ${num(H)} eV high, seen from the start. An enzyme lowers it by ${num(l)} eV. Now and then a molecule goes the other way, from the end back to the start. How high is the hill for that one now?`,
        right: { value: back, why: `From the start the hill is now ${num(H)} − ${num(l)} = ${num(H - l)} eV high. The end lies ${num(D)} eV lower, so from there it is ${num(back)} eV.` },
        wrong: [
          { value: H + D, why: "The enzyme does not help in one direction only. The hill is one and the same from both sides, and it is lower.", mistake: "enzyme-as-fuel", work: [`${num(H)} + ${num(D)} = ${num(H + D)} eV`] },
          { value: H - l, why: `That is the climb from the start. From the end you begin ${num(D)} eV lower, so there is more to climb.`, mistake: "one-part-only", work: [`${num(H)} − ${num(l)} = ${num(H - l)} eV`] },
          ...(H - l > D ? [{ value: H - l - D, why: `The end lies lower than the start. That makes the climb longer, not shorter.`, mistake: "upside-down", work: [`${num(H - l)} − ${num(D)} = ${num(H - l - D)} eV`] }] : []),
        ],
        typed: { unit: "eV", hint: "Draw three heights: the start, the top of the hill, and the end. Where does this molecule begin its climb?" },
        solution: [`Call the energy at the start 0. The top of the hill is now at ${num(H)} − ${num(l)} = ${num(H - l)} eV.`, `The end is at −${num(D)} eV.`, `From the end up to the top it is ${num(H - l)} + ${num(D)} = ${num(back)} eV.`],
        sense: "The way back is the higher climb, so fewer molecules make it. That is why the change goes mostly one way.",
        proof: () => { let at = -D, up = 0; while (at < H - l - 1e-9) { at += 0.001; up += 0.001; } return up; },
      };
    },
  ]);
  return oneOf(r, [
    () => {
      const n = r.pick([1, 2, 3]), G = round(n * 0.5 + r.int(1, 9) / 10, 3), l = r.int(2, 4) / 10, left = G - n * 0.5, first = r.pick(["a piece of sugar goes", "a piece of fat goes", "a small molecule from your lunch goes", "a piece of starch goes"]);
      return {
        question: `Suppose ${first} downhill by ${num(G)} eV in one step. The enzyme for this step lowers the hill by ${num(l)} eV, and it lets the step happen only if ${n === 1 ? "one spent ATP is" : `${n} spent ATP are`} pushed back uphill at the same time, at 0.5 eV each. How much energy is left over as heat?`,
        right: { value: left, why: `The step gives ${num(G)} eV, and ${n} × 0.5 = ${num(n * 0.5)} eV of it is stored in ATP. The rest, ${num(left)} eV, becomes heat.` },
        wrong: [
          { value: G, why: "That is all that comes out. A part of it does not become heat, because it goes into the ATP.", mistake: "one-part-only", work: [`All of the ${num(G)} eV as heat`] },
          { value: left + l, why: `You added the ${num(l)} eV of the lowered hill. They say how fast it goes, and add no energy.`, mistake: "speed-for-amount", work: [`${num(G)} − ${num(n * 0.5)} + ${num(l)} = ${num(left + l)} eV`] },
          { value: G + n * 0.5, why: "You added the ATP. But pushing it uphill costs energy.", mistake: "upside-down", work: [`${num(G)} + ${num(n * 0.5)} = ${num(G + n * 0.5)} eV`] },
          ...(n > 1 ? [{ value: G - 0.5, why: `You counted a single ATP. There are ${n}.`, mistake: "one-part-only", work: [`${num(G)} − 0.5 = ${num(G - 0.5)} eV`] }] : []),
        ],
        typed: { unit: "eV", hint: "Keep an account: what comes in, what is stored, and what is left? The height of the hill does not belong in it." },
        solution: [`The account of energy has one income: ${num(G)} eV from the piece that goes downhill.`, `${n === 1 ? "One ATP stores" : `${n} ATP store ${n} × 0.5 =`} ${num(n * 0.5)} eV of it.`, "The enzyme and its hill do not appear, because the enzyme comes out as it went in.", `Left over: ${num(G)} − ${num(n * 0.5)} = ${num(left)} eV of heat.`],
        sense: "Something has to be left over. If nothing were lost to heat, the step would go backward just as easily as forward.",
        proof: () => solve((heat) => { let store = G; for (let i = 0; i < n; i++) store -= 0.5; return store - heat; }, -1, 5) ,
      };
    },
    () => {
      const [who, W] = r.pick([["A sleeping person", 80], ["A person who sits and reads", 100], ["A person who walks", 300], ["A person who climbs stairs", 600], ["A cyclist in a race", 1200], ["A cat on the sofa", 10], ["A dog that runs", 150], ["A person who swims", 500]] as const), share = r.pick([40, 50]), n = (W * share) / 100 / 8e-20 / 1e20;
      return {
        question: `${who} uses ${num(W)} joules of food energy each second, and about ${share}% of it passes through ATP. Each ATP carries 0.5 eV, which is 8 × 10⁻²⁰ J. How many ATP are used each second? Count in units of 10²⁰.`,
        right: { value: n, why: `${share}% of ${num(W)} J is ${num((W * share) / 100)} J, and ${num((W * share) / 100)} ÷ (8 × 10⁻²⁰) = ${num(n)} × 10²⁰.` },
        wrong: [
          { value: W / 8, why: `You used all ${num(W)} J. Only ${share}% of them pass through ATP.`, mistake: "one-part-only", work: [`${num(W)} ÷ (8 × 10⁻²⁰) = ${num(W / 8)} × 10²⁰`] },
          { value: (W * share) / 100 / 0.5, why: "You divided joules by electronvolts. Both have to be in the same unit first.", mistake: "lost-unit", work: [`${num((W * share) / 100)} ÷ 0.5 = ${num((W * share) / 50)}`] },
          { value: ((W * share) / 100) * 8, why: "You multiplied. You want to know how often the energy of one ATP fits into the whole.", mistake: "upside-down", work: [`${num((W * share) / 100)} × 8 = ${num((W * share * 8) / 100)}`] },
        ],
        typed: { unit: "× 10²⁰", hint: "How many joules pass through ATP in one second? How many times does the energy of one ATP fit into that?" },
        solution: [`Through ATP go ${share}% of ${num(W)} J, which is ${num((W * share) / 100)} J each second.`, "One ATP carries 8 × 10⁻²⁰ J.", `${num((W * share) / 100)} ÷ (8 × 10⁻²⁰) = ${num((W * share) / 800)} × 10²⁰, because dividing by 10⁻²⁰ is multiplying by 10²⁰.`],
        sense: "A person's whole body holds only a few spoonfuls of ATP. So each molecule is spent and charged again many hundred times a day.",
        proof: () => howOften((W * share) / 100, 8e-20 * 1e18) / 100,
      };
    },
    () => {
      const favor = r.pick([3, 4, 9, 19, 24, 49]), f = r.pick([42, 1000, 1800, 74000]), per = favor + 1, N = per * r.pick([100, 200, 300, 1000]), far = (N * favor) / per;
      if (N > 60000) return null;
      return {
        question: `${num(N)} molecules can change from form A to form B and back. Left alone, they settle after some months, with ${favor} of the form B for each one of the form A. Now an enzyme makes the change from A to B ${num(f)} times faster. How many molecules are in form B when nothing changes any more?`,
        right: { value: far, why: `The way back is ${num(f)} times faster too, so the balance stays at ${favor} to 1: ${num(N)} × ${favor} ÷ ${per} = ${num(far)}. It is only reached sooner.` },
        wrong: [
          { value: N, why: "The enzyme does not push them all over to B. It lowers the hill for the way back just as much.", mistake: "enzyme-as-fuel", work: [`${num(f)} times faster, so all ${num(N)} end as B`] },
          { value: N / per, why: `That is how many stay in form A: one out of every ${per}.`, mistake: "stopped-early", work: [`${num(N)} ÷ ${per} = ${num(N / per)}`] },
          { value: N / favor, why: `${favor} to 1 does not mean one out of ${favor}. Together these are ${per} parts, and ${favor} of them are B.`, mistake: "upside-down", work: [`${num(N)} ÷ ${favor} = ${num(N / favor)}`] },
        ],
        typed: { unit: "molecules", hint: "Does the lower hill help only the way from A to B? What does that do to the balance?" },
        solution: ["Molecules go both ways all the time. The balance is reached when as many go as come back.", `The hill is one and the same from both sides. If it is lower, both ways become ${num(f)} times faster.`, `So the balance stays where it was: ${favor} in form B for each one in form A, which is ${favor} parts out of ${per}.`, `${num(N)} × ${favor} ÷ ${per} = ${num(far)} molecules.`],
        sense: "The two ends decide where things settle, and the hill decides only how long you have to wait.",
        proof: () => N * settled(favor, f),
      };
    },
    () => {
      const [where, f] = r.pick(HEATS), n = r.pick([2, 3, 4, 5]), total = f ** n, show = total >= 1e6 ? `${num(round(total, 2) / 1e6)} million` : num(round(total, 2)), exact = round(total, 2);
      return {
        question: `A change is to go ${show} times faster than it does by itself. ${capital(where)}, every 0.1 eV off the hill makes it ${f} times faster. By how much must an enzyme lower the hill?`,
        right: { value: n / 10, why: `${Array(n).fill(f).join(" × ")} is about ${show}. That is ${n} steps of 0.1 eV.` },
        wrong: [
          { value: (exact / f) * 0.1, why: `You asked how many times ${f} fits into ${show}. That would be right if the steps added up, but they multiply.`, mistake: "grows-evenly", work: [`${show} ÷ ${f} = ${num(exact / f)}`, `${num(exact / f)} × 0.1 = ${num((exact / f) * 0.1)} eV`] },
          { value: n, why: `${n} is the number of steps. Each of them is 0.1 eV.`, mistake: "stopped-early" },
          { value: (n - 1) / 10, why: `With ${n - 1} ${n === 2 ? "step" : "steps"} it is only ${num(round(f ** (n - 1), 2))} times faster. One more is needed.`, mistake: "stopped-early", ...(n > 2 && { work: [`${Array(n - 1).fill(f).join(" × ")} is about ${num(round(f ** (n - 1), 2))}`] }) },
        ],
        typed: { unit: "eV", hint: `Multiply ${f} by itself until you get there, and count.` },
        solution: [`Every step of 0.1 eV multiplies the speed by ${f}.`, `So multiply until you reach the goal, about: ${Array.from({ length: n }, (_, i) => num(round(f ** (i + 1), 2))).join(", then ")}.`, `That took ${n} steps, so the hill must be ${num(n / 10)} eV lower.`],
        sense: `A hill is usually somewhere near 1 eV high, so this is ${n < 4 ? "only a part of it" : "a good part of it"}. The speed gains far more than the hill loses.`,
        proof: () => Math.round((Math.log10(exact) / Math.log10(f)) * 10) / 100,
      };
    },
  ]);
};

/** Counts the words by writing them all down, like the numbers on the wheels of a lock. */
const countWords = (signs: number, length: number): number => {
  if (signs ** length > 20000) return signs ** Math.floor(length / 2) * signs ** Math.ceil(length / 2);
  const wheels = Array<number>(length).fill(0);
  for (let n = 1; ; n++) { let i = 0; while (i < length && ++wheels[i] === signs) wheels[i++] = 0; if (i === length) return n; }
};
const an = (letter: string) => (letter === "A" ? "an A" : `a ${letter}`);
const PAIR: Record<string, string> = { A: "T", T: "A", C: "G", G: "C" };
const PROTEINS = [["A protein that helps your cells to breathe", 104], ["One chain of the red blood protein", 146], ["A muscle protein that holds oxygen", 153], ["An enzyme in your tears", 130], ["The glowing protein of a jellyfish", 238], ["An enzyme in your saliva", 496], ["The growth hormone", 191], ["A small protein of a virus", 75], ["A collagen chain in your skin", 1050]] as const;
/** Amino acids, and in how many ways each can be written. */
const WRITTEN = [["leucine", 6], ["methionine", 1], ["lysine", 2], ["glycine", 4], ["serine", 6], ["tryptophan", 1], ["alanine", 4], ["phenylalanine", 2], ["isoleucine", 3], ["valine", 4], ["histidine", 2]] as const;
const GENOMES = [["The DNA of a person has", 3.1e9, "a person"], ["The DNA of a common gut bacterium has", 4.6e6, "the bacterium"], ["The DNA of baker's yeast has", 1.2e7, "the yeast"], ["The DNA of a fruit fly has", 1.7e8, "the fly"], ["The DNA of a mouse has", 2.7e9, "the mouse"], ["The DNA of a small water flea has", 2e8, "the flea"], ["The DNA of a common cold virus has", 3.6e4, "the virus"], ["The DNA of a honey bee has", 2.3e8, "the bee"], ["The DNA of a chicken has", 1.1e9, "the chicken"]] as const;

const makeCode = (r: Random, level: Level): Made | null => {
  if (level === 1) {
    const [story, ask, k, n, sign, word] = r.pick([
      () => { const k = r.pick([2, 3, 5, 6, 8]), n = r.pick([2, 3, 4]); return [`Suppose that life on another world had ${k} letters in its DNA instead of 4, and read them ${n} at a time.`, "How many different words would there be?", k, n, "letter", "word"] as const; },
      () => { const n = r.pick([3, 4, 5]), k = r.pick([6, 8, 10]); return [`A lock has ${n} wheels, and each wheel shows one of ${k} numbers.`, "How many different settings are there?", k, n, "wheel", "setting"] as const; },
      () => { const n = r.pick([2, 3, 4]), k = r.pick([3, 5, 6, 7]); return [`A ship sends a message with ${n} flags in a row. Each flag has one of ${k} colors, and a color may come more than once.`, "How many different messages are possible?", k, n, "flag", "message"] as const; },
      () => { const n = r.pick([3, 4, 5, 6, 7, 8]); return [`A signal is made of ${n} flashes, each of them short or long.`, "How many different signals are there?", 2, n, "flash", "signal"] as const; },
      () => { const n = r.pick([2, 3]); return [`A protein is a chain of amino acids, and there are 20 common kinds. Take a tiny chain of only ${n}.`, "How many different chains can there be?", 20, n, "place", "chain"] as const; },
      () => { const n = r.pick([2, 4, 5, 6]); return [`A stretch of DNA is ${n} letters long. Each letter is A, T, C or G.`, "How many different stretches of this length are there?", 4, n, "letter", "stretch"] as const; },
    ])(), right = k ** n, times = Array(n).fill(k).join(" × ");
    return {
      question: `${story} ${ask}`,
      right: { value: right, why: `Each ${sign} has ${k} choices, whatever the others are: ${times} = ${num(right)}.` },
      wrong: [
        { value: k * n, why: `You added ${k} for each ${sign}. But each new ${sign} comes in ${k} versions for every ${word} you had before, so the choices multiply.`, mistake: "grows-evenly", work: [`${n} × ${k} = ${k * n}`] },
        { value: n ** k, why: `The two numbers changed places. There are ${n} ${sign === "flash" ? "flashes" : `${sign}s`} with ${k} choices each, and not the reverse.`, mistake: "upside-down", work: [`${n}${n ** k < 1e9 && k < 9 ? ` × ${n}`.repeat(k - 1) : ` taken ${k} times`} = ${num(n ** k)}`] },
        { value: k ** (n - 1), why: `That is one ${sign} too few.`, mistake: "stopped-early", ...(n > 2 && { work: [`${Array(n - 1).fill(k).join(" × ")} = ${num(k ** (n - 1))}`] }) },
      ],
      typed: { unit: `${word === "stretch" ? "stretches" : `${word}s`}`, hint: `How many are there with a single ${sign}? What happens when a second one is added?` },
      solution: [`One ${sign} alone gives ${k}.`, `For each of these, the next ${sign} can again be any of ${k}. So every ${sign} multiplies the number by ${k}.`, `With ${n}: ${times} = ${num(right)}.`],
      sense: `There must be more than ${k * n}, because every ${sign} multiplies.`,
      proof: () => countWords(k, n),
    };
  }
  if (level === 2) return oneOf(r, [
    () => {
      const [what, N] = r.pick(PROTEINS), forward = r.chance(0.6), L = 3 * N;
      if (forward) return {
        question: `${what} is made of ${num(N)} amino acids in a row. How many letters of DNA does it take to write down their order?`,
        right: { value: L, why: `Each amino acid is written with three letters: 3 × ${num(N)} = ${num(L)}.` },
        wrong: [
          { value: N, why: "One letter can say only four different things. That is not enough for 20 amino acids.", mistake: "one-part-only", work: [`${num(N)} amino acids, ${num(N)} letters`] },
          { value: N / 3, why: "You divided. But three letters are needed for each amino acid, so there must be more letters than amino acids.", mistake: "upside-down", work: [`${num(N)} ÷ 3 = ${num(N / 3)}`] },
          { value: 4 * N, why: "Four is the number of different letters. The number of letters in a word is three.", mistake: "upside-down", work: [`4 × ${num(N)} = ${num(4 * N)}`] },
        ],
        typed: { unit: "letters", hint: "How many letters make one word?" },
        solution: ["There are 20 kinds of amino acids. Two letters have only 4 × 4 = 16 words, and three have 64. So the cell uses three letters for each.", `The chain has ${num(N)} amino acids: ${num(N)} × 3 = ${num(L)} letters.`, "One word more at the end says \"stop\"."],
        sense: "The plan has to be longer than the thing it describes, because its alphabet is smaller.",
        proof: () => { let letters = 0; for (let i = 0; i < N; i++) { let words = 1; while (words < 20) { words *= 4; letters++; } } return letters; },
      };
      return {
        question: `A stretch of DNA with ${num(L)} letters holds the plan for a protein. How many amino acids does the chain have? (Leave out the word for "stop".)`,
        right: { value: N, why: `Three letters stand for one amino acid: ${num(L)} ÷ 3 = ${num(N)}.` },
        wrong: [
          { value: L * 3, why: "You multiplied. Three letters make only one amino acid, so there are fewer of them than letters.", mistake: "upside-down", work: [`${num(L)} × 3 = ${num(L * 3)}`] },
          { value: L, why: "One letter is not enough to name one of 20 amino acids. It takes three.", mistake: "one-part-only", work: [`${num(L)} letters, ${num(L)} amino acids`] },
          { value: L / 4, why: "Four is the number of different letters. A word has three.", mistake: "upside-down", work: [`${num(L)} ÷ 4 = ${num(L / 4)}`] },
        ],
        typed: { unit: "amino acids", hint: "Cut the row of letters into words. How long is each word?" },
        solution: ["The cell reads the letters three at a time, and each word names one amino acid.", `So count the words: ${num(L)} ÷ 3 = ${num(N)}.`, `The chain has ${num(N)} amino acids.`],
        sense: "Most proteins have between fifty and a few thousand amino acids.",
        proof: () => howOften(L, 3),
      };
    },
    () => {
      const [who, all] = r.pick([["a person", [30]], ["a gut bacterium", [25]], ["yeast", [31]], ["a soil bacterium", [14]], ["the malaria parasite", [40]], ["a chicken", [29]], ["wheat", [27]], ["an unknown microbe", [16, 18, 20, 22, 34, 36]], ["a newly found sea animal", [28, 32, 33]]] as const), a = r.pick(all), letter = r.pick(["A", "T"] as const), ask = r.pick(["C", "G"] as const), partner = PAIR[letter], both = 2 * a, c = 50 - a;
      return {
        question: `In the DNA of ${who}, ${a}% of all letters are ${letter}. What percentage are ${ask}?`,
        right: { value: c, why: `${partner} pairs with ${letter}, so it also has ${a}%. That leaves ${100 - both}% for C and G, which pair with each other: ${c}% each.` },
        wrong: [
          { value: 100 - a, why: `That is everything that is not ${letter}. It still contains ${partner}, C and G.`, mistake: "stopped-early", work: [`100 − ${a} = ${100 - a}%`] },
          { value: 100 - both, why: "That is C and G together. One of them alone has half of it.", mistake: "stopped-early", work: [`100 − 2 × ${a} = ${100 - both}%`] },
          { value: (100 - a) / 3, why: `You shared the rest evenly among three letters. But ${partner} is tied to ${letter}: opposite each ${letter} there is ${an(partner)}.`, mistake: "one-part-only", work: [`(100 − ${a}) ÷ 3 = ${num((100 - a) / 3)}%`] },
          { value: a, why: `${a}% is right for ${partner}, the partner of ${letter}. ${ask} belongs to the other pair.`, mistake: "one-part-only", work: [`${ask} has as much as ${letter}: ${a}%`] },
        ],
        typed: { unit: "%", hint: `Which letter always stands opposite ${letter}? How much of it must there be?` },
        solution: [`Opposite every ${letter} stands ${an(partner)}. So ${partner} makes up ${a}% as well, together ${both}%.`, `That leaves 100 − ${both} = ${100 - both}% for C and G.`, `They pair with each other, so they share it evenly: ${c}% each.`],
        sense: `All four together: ${a} + ${a} + ${c} + ${c} = 100.`,
        proof: () => { let first = 0, other = 0; for (let i = 0; i < 100; i++) { if (i < both) first++; else other++; } return first === both ? other / 2 : NaN; },
      };
    },
    () => {
      const strand = Array.from({ length: 6 }, () => r.pick(["A", "T", "C", "G"])).join(""), swap = (s: string, some: string) => [...s].map((c) => (some.includes(c) ? PAIR[c] : c)).join("");
      if (new Set(strand).size < 3) return null;
      const right = swap(strand, "ATCG"), one = swap(strand, "AT"), two = swap(strand, "CG");
      return {
        question: `One strand of a piece of DNA reads ${strand}. What stands opposite it on the other strand, letter by letter?`,
        right: { text: right, value: right, why: "A pairs with T, and C pairs with G. Go through the letters one by one." },
        wrong: [
          { text: strand, value: strand, why: "Like does not pair with like. The other strand is a partner and not a copy.", mistake: "one-part-only" },
          { text: one, value: one, why: "A and T are exchanged as they should be. But C and G were left as they are, and they pair as well.", mistake: "one-part-only" },
          { text: two, value: two, why: "C and G are exchanged as they should be. But A and T were left as they are, and they pair as well.", mistake: "one-part-only" },
        ],
        solution: ["The shapes fit in only one way: A with T, and C with G.", `Go through ${strand} letter by letter and write the partner below each one.`, `That gives ${right}.`],
        sense: "Do it once more with your result, and you get the first strand back. That is how a cell can copy its plan.",
        proof: () => [...strand].map((c) => "ACGT"[3 - "ACGT".indexOf(c)]).join(""),
      };
    },
    () => {
      const k = r.pick([2, 3, 4, 5]), M = r.pick([20, 24, 26, 30, 50, 60, 100, 150, 200, 500, 1000]), n = Math.ceil(Math.log(M) / Math.log(k) - 1e-9);
      const [story, sign] = r.pick([
        [`Somebody invents a secret code with ${k} different signs. All words are equally long, and there must be a word for each of ${num(M)} things.`, "sign"],
        [`Parcels get a row of colored stripes, in ${k} different colors. All rows are equally long, and each of ${num(M)} towns must have its own row.`, "stripe"],
        [`Suppose living things on another world wrote with ${k} different letters and had to name ${num(M)} kinds of amino acids. All words are equally long.`, "letter"],
        [`A lighthouse can flash in ${k} colors. Each of ${num(M)} messages must have its own row of flashes, and all rows are equally long.`, "flash"],
      ] as const), signs = sign === "flash" ? "flashes" : `${sign}s`;
      if (n < 2 || k ** n === M) return null;
      return {
        question: `${story} How many ${signs} must each one have at least?`,
        right: { value: n, why: `With ${n} there are ${num(k ** n)} different ones, which is enough. With ${n - 1} there are only ${num(k ** (n - 1))}.` },
        wrong: [
          { value: n - 1, why: `That gives only ${num(k ** (n - 1))} different ones, too few for ${num(M)}.`, mistake: "stopped-early", ...(n > 2 && { work: [`${Array(n - 1).fill(k).join(" × ")} = ${num(k ** (n - 1))}`] }) },
          { value: Math.ceil(M / k), why: `You divided ${num(M)} by ${k}, as if each ${sign} added ${k} more. It multiplies their number by ${k}.`, mistake: "grows-evenly", work: [`${num(M)} ÷ ${k} = ${num(M / k)}${M % k ? `, so ${Math.ceil(M / k)}` : ""}`] },
          { value: k, why: `${k} is how many kinds there are to choose from, not how many stand in a row.`, mistake: "upside-down" },
        ],
        typed: { unit: signs, hint: `With a single ${sign} there are ${k}. How many are there with two, with three?` },
        solution: [`Every ${sign} multiplies the number of different ones by ${k}.`, `So count: ${Array.from({ length: n }, (_, i) => num(k ** (i + 1))).join(", ")}.`, `The first number that reaches ${num(M)} is ${num(k ** n)}, with ${n} ${signs}.`],
        sense: "In the same way the cell needs three letters: 4 and 16 are too few for 20 amino acids, and 64 is enough.",
        proof: () => { let length = 1; while (countWords(k, length) < M) length++; return length; },
      };
    },
  ]);
  return oneOf(r, [
    () => {
      const n = r.pick([2, 3, 4, 5, 6]), start = r.pick([1, 5, 10, 100]), share = 200 / 2 ** n, all = start * 2 ** n;
      return {
        question: `${start === 1 ? "A bacterium has" : `${start} bacteria each have`} one double strand of DNA, built with marked atoms. Then ${start === 1 ? "it lives on ordinary food and divides. All that come from it divide as well, until there have been" : "they live on ordinary food and divide. All that come from them divide as well, until there have been"} ${n} rounds of dividing. What percentage of the double strands still contains a marked strand?`,
        right: { value: share, why: `Each old double strand has two marked strands, and these end up in two different new ones. So ${2 * start} out of ${num(all)} are marked: ${num(share)}%.` },
        wrong: [
          { value: share / 2, why: "You followed the old double strand as one piece. But it comes apart, and each of its two strands gets a new partner.", mistake: "one-part-only", work: [`${start} out of ${num(all)} = ${num(share / 2)}%`] },
          { value: 100 / n, why: "You let the share shrink evenly. Every division doubles the number of double strands.", mistake: "grows-evenly", work: [`100 ÷ ${n} = ${num(100 / n)}%`] },
          { value: 0, why: "Nothing removes the old strands. Each of them stays whole and gets a new partner.", mistake: "one-part-only" },
          { value: 100, why: "That is right only after the first division. After it, more and more double strands are entirely new.", mistake: "stopped-early" },
        ].filter((w) => w.value > 0),
        typed: { unit: "%", hint: "What happens to the two old strands when the double strand comes apart? How many double strands are there in the end?" },
        solution: [`Every division doubles the number: ${num(start)} × ${Array(n).fill(2).join(" × ")} = ${num(all)} double strands.`, "For copying, the two strands come apart, and each one gets a new partner from ordinary atoms.", `The ${2 * start} marked strands therefore stay whole and sit in ${2 * start} different double strands.`, `${2 * start} out of ${num(all)} is ${num(share)}%.`],
        sense: "This experiment was done in 1958, with heavy nitrogen as the mark. The numbers came out just so.",
        proof: () => { let pairs = Array.from({ length: 1 }, () => [1, 1]); for (let i = 0; i < n; i++) pairs = pairs.flatMap(([a, b]) => [[a, 0], [b, 0]]); return (100 * pairs.filter(([a, b]) => a + b > 0).length) / pairs.length; },
      };
    },
    () => {
      const chain = r.some(WRITTEN, r.pick([3, 4])), ways: number[] = chain.map((c) => c[1]), right = ways.reduce((a, b) => a * b, 1), sum = ways.reduce((a, b) => a + b, 0);
      if (right < 8) return null;
      return {
        question: `Most amino acids can be written in several ways. A short chain reads ${chain.map((c) => c[0]).join(", ")}. ${chain.map((c) => `For ${c[0]} there ${c[1] === 1 ? "is 1 word" : `are ${c[1]} words`}`).join(". ")}. How many different stretches of DNA say exactly this chain?`,
        right: { value: right, why: `Every way to write the first goes with every way to write the others: ${ways.join(" × ")} = ${right}.` },
        wrong: [
          { value: sum, why: "You added the ways. But each way to write one amino acid can go with each way to write the next.", mistake: "grows-evenly", work: [`${ways.join(" + ")} = ${sum}`] },
          { value: 64 ** ways.length, why: "That counts all possible stretches of this length. Most of them say another chain.", mistake: "one-part-only", work: [`${Array(ways.length).fill(64).join(" × ")} = ${num(64 ** ways.length)}`] },
          { value: 1, why: "The chain fixes the order of the amino acids. It does not fix the letters, because several words mean the same.", mistake: "one-part-only" },
        ],
        typed: { unit: "stretches", hint: "Take the first two amino acids only. How many ways are there to write both?" },
        solution: [`Each amino acid can be written independently of the others.`, `So the numbers of ways multiply: ${ways.join(" × ")}.`, `That gives ${right} different stretches with the same meaning.`],
        sense: "Because of this, a changed letter in the DNA often changes nothing in the protein.",
        proof: () => { let lines = [""]; ways.forEach((w, i) => { lines = lines.flatMap((l) => Array.from({ length: w }, (_, j) => `${l} ${i}.${j}`)); }); return new Set(lines).size; },
      };
    },
    () => {
      const [story, G, whose] = r.pick(GENOMES), part = r.pick([1, 1, 10]), size = G / part, n = Math.ceil(Math.log(size) / Math.log(4) - 1e-9), more = size / 4 ** n, less = size / 4 ** (n - 1);
      if (more > 0.85 || less < 1.2) return null;
      return {
        question: `${story} about ${large(G)} letters. You want a short piece that turns up by accident ${part === 1 ? "less than once in all of it" : `less than ${part} times in all of it`}. If the letters were in random order, how many letters long must the piece be at least?`,
        right: { value: n, why: `Each letter multiplies the number of different pieces by 4. With ${n} letters there are ${large(4 ** n)}, more than the ${large(size)} needed. With ${n - 1} there are only ${large(4 ** (n - 1))}.` },
        wrong: [
          { value: size / 4, why: "You let the number of pieces grow by 4 with each letter. Each letter multiplies it by 4, so a short piece is enough.", mistake: "grows-evenly", work: [`${large(size)} ÷ 4 = ${large(size / 4)}`] },
          { value: n - 1, why: `Then there are only ${large(4 ** (n - 1))} different pieces, and each comes about ${num(less * part, 2)} times.`, mistake: "stopped-early", work: [`4 taken ${n - 1} times is ${large(4 ** (n - 1))}`] },
          { value: 3, why: "Three letters are enough to name an amino acid. But there are only 64 such words, and each comes up again and again.", mistake: "one-part-only", work: [`${large(G)} ÷ 64 = ${large(round(G / 64, 2))} times each`] },
        ],
        typed: { unit: "letters", hint: "How many different pieces are there with 1 letter, 2 letters, 3 letters? When are there more of them than places in the DNA?" },
        solution: [
          `Each letter of the piece multiplies the number of different pieces by 4. The DNA has about ${large(G)} places where a piece can begin.`,
          `If all are equally common, each one turns up ${large(G)} divided by that number of times. So we need more than ${large(size)} different pieces.`,
          `Ten letters give about a million, and each further letter multiplies by 4. With ${n - 1} letters there are ${large(4 ** (n - 1))}, with ${n} letters ${large(4 ** n)}.`,
          `So ${n} letters are enough.`,
        ],
        sense: `So little is enough to point to one place in the DNA of ${whose}. Laboratories use pieces of about 20 letters to find a single gene.`,
        proof: () => { let length = 0, times = size; while (times >= 1) { times /= 4; length++; } return length; },
      };
    },
    () => {
      const [what, N] = r.pick(PROTEINS), [who, fast] = r.pick([["a human cell", 6], ["a human cell", 5], ["a bacterium", 17], ["a bacterium", 20], ["yeast", 10], ["yeast", 8]] as const), L = 3 * N, t = N / fast;
      return {
        question: `The plan for a protein${who === "a human cell" ? ` (${what.charAt(0).toLowerCase()}${what.slice(1)})` : ""} is ${num(L)} letters long. The ribosome of ${who} adds ${fast} amino acids each second. How many seconds does it need for one chain?`,
        right: { value: t, why: `${num(L)} letters are ${num(N)} amino acids, and ${num(N)} ÷ ${fast} = ${num(t)} s.` },
        wrong: [
          { value: L / fast, why: `You divided the letters by ${fast}. But the ribosome adds ${fast} amino acids a second, and each has three letters.`, mistake: "one-part-only", work: [`${num(L)} ÷ ${fast} = ${num(L / fast)} s`] },
          { value: N * fast, why: "You multiplied. A faster ribosome must need less time.", mistake: "upside-down", work: [`${num(N)} × ${fast} = ${num(N * fast)}`] },
          { value: N, why: `${num(N)} is the number of amino acids. One step is left: how long do they take?`, mistake: "stopped-early", work: [`${num(L)} ÷ 3 = ${num(N)}`] },
        ],
        typed: { unit: "s", hint: "First count the amino acids. How many letters are there for each?" },
        solution: [`Three letters name one amino acid: ${num(L)} ÷ 3 = ${num(N)} amino acids.`, `Every second ${fast} of them are added.`, `${num(N)} ÷ ${fast} = ${num(t)} seconds.`],
        sense: t > 90 ? "That is a few minutes for one molecule. So many ribosomes work on the same plan one behind the other." : "About a minute or less, for a chain folded in just the right way.",
        proof: () => { let s = 0, letters = 0; while (letters < L - 1e-9) { letters += fast * 3 * 0.001; s += 0.001; } return s; },
      };
    },
  ]);
};

/** Strong lines in whole nanometers. */
const LINES = { hydrogen: [410, 434, 486, 656], helium: [447, 502, 588, 668], mercury: [405, 436, 546, 578], cadmium: [468, 480, 509, 644], lithium: [460, 497, 610, 671], barium: [455, 493, 554, 614] } as const;
const list = (n: readonly number[]) => `${n.slice(0, -1).join(", ")} and ${n.at(-1)}`;

const lightCases: Record<Level, ((r: Random) => Case)[]> = {
  1: [
    (r) => {
      const [yes, no] = r.some(Object.keys(LINES) as (keyof typeof LINES)[], 2), one = r.pick(LINES[no]), star = r.chance(0.5), seen = [...new Set([...LINES[yes], one, ...r.some([517, 527, 438, 397], r.int(0, 1))])].toSorted((a, b) => a - b), who = r.pick(PEOPLE);
      return {
        question: star ? `${who} spreads out the light of a star and finds dark lines at ${list(seen)} nanometers. In the laboratory ${yes} takes out the colors at ${list(LINES[yes])}, and ${no} those at ${list(LINES[no])}. What does this show?`
          : `An old lamp has no label. ${who} spreads out its light and finds bright lines at ${list(seen)} nanometers. ${capital(yes)} is known to shine at ${list(LINES[yes])}, and ${no} at ${list(LINES[no])}. What does this show?`,
        right: [`It contains ${yes}, but ${no} is not proven`, `All four lines of ${yes} are there. Of ${no} there is only the one at ${one}, and another element may have made it.`],
        wrong: [
          [`It contains both ${yes} and ${no}, since each has a line there`, `Only one of the four lines of ${no} is there. If ${no} had made it, where are the other three?`, "one-match"],
          [`It contains ${no}, because its line at ${one} is clearly there`, `One line can be a coincidence. The other three lines of ${no} are missing, and all four of ${yes} are there.`, "one-match"],
          [`Nothing at all without a ${star ? "sample" : "bit of the gas"}`, "The light has already brought the message. The set of lines is as good as a signature.", "only-by-trying"],
        ],
        solution: [`Go through ${yes}: ${list(LINES[yes])}. All four are in the light.`, `Go through ${no}: ${LINES[no].map((l) => `${l} ${l === one ? "yes" : "no"}`).join(", ")}.`, `So ${yes} is proven, and the line at ${one} needs another explanation.`],
        sense: "Hundreds of elements and ions have lines, so now and then two of them lie close together.",
        because: `Take ${yes} away, and four lines would be left without any cause. Take ${no} away, and it is only one.`,
      };
    },
    (r) => {
      const what = r.pick(["calcium", "sodium", "hydrogen", "magnesium", "nickel"]);
      return {
        question: `Nobody has ever been to a star. How do we know that there is ${what} in some of them?`,
        right: [`Their light lacks just the colors of ${what}`, "Every element takes out its own set of colors. If the whole set is missing in the starlight, the element is there."],
        wrong: [
          [`We suppose it, because the Earth has ${what} and formed in the same way`, "It would be a fair guess, but we do not have to guess. The light could have shown that it is not there.", "sounds-likely"],
          ["A probe brought some back", "No probe has ever come near another star. The light comes here by itself.", "only-by-trying"],
        ],
        solution: [`In the laboratory ${what} takes out certain colors, always the same ones.`, "Spread out the light of the star, and look for dark lines at these places.", "They are there, each in its place. Such a match cannot be an accident."],
        sense: "It works however far away the star is, as long as enough of its light arrives.",
        because: "The same test says no for other elements in the same star, so it is a real test and not a habit of saying yes.",
      };
    },
  ],
  2: [
    (r) => r.pick<Case>([
      {
        question: "The light from the Sun's surface shows no dark lines of helium. What follows from this?",
        right: ["Not much yet: it may be there and not show", "The surface is too cool for helium to take out light. About a quarter of the Sun's weight is helium all the same."],
        wrong: [["There is no helium in the Sun", "It was found there, in the hotter gas at the Sun's edge, even before it was known on Earth.", "unseen-absent"], ["Nobody can know, because no one can take a sample there", "We need no sample. Other light, from hotter gas, does show the lines of helium.", "only-by-trying"]],
        solution: ["A line shows only if two things come together: the element is there, and the gas has the right temperature.", "For helium the surface of the Sun is too cool.", "So the missing lines do not decide the matter. One has to look at hotter gas, and there helium appears."],
        sense: "The name comes from the Greek word for the Sun, because that is where it was seen first.",
        because: "Hotter stars, made of much the same mixture, do show strong helium lines. So the lines depend on the heat as well.",
      },
      {
        question: "Hydrogen lines are very strong in the light of a star at 10,000 degrees. In the light of the cooler Sun they are weaker. Both stars are mostly hydrogen. What makes the difference?",
        right: ["How hot the gas is that the light passes through", "Only atoms that have been knocked into the right state take out these colors, and that depends on the heat."],
        wrong: [["The Sun must have much less hydrogen", "Both are mostly hydrogen. A weak line can come from a lot of gas that is not ready to show it.", "unseen-absent"], ["Hotter stars make more hydrogen, since heat makes everything stronger", "Heat makes no hydrogen. Inside a star hydrogen is used up. And still hotter stars show weaker lines again.", "sounds-likely"]],
        solution: ["The set of lines tells which element is there.", "How strong they are depends on two things: how much of it there is, and how many of its atoms are in the right state.", "At 10,000 degrees many hydrogen atoms are in that state. In the cooler Sun only a few are."],
        sense: "So the lines are a thermometer as well as a signature.",
        because: "Heat hydrogen in the laboratory. The amount stays the same, and the lines get stronger.",
      },
    ]),
    (r) => {
      const [glow, what] = r.pick([["the Sun's disk", "the thin glowing gas at the Sun's edge"], ["a bright lamp", "a thin glowing gas of sodium, less hot than the lamp"], ["a hot star", "a cloud of gas in front of it"]] as const);
      return {
        question: `The light of ${glow} shines through ${what}, and you see dark lines. Now the bright light behind is covered, and only the gas itself is left to see. What do you find when you spread out its light?`,
        right: ["Bright lines where the dark ones were", "The gas gives off the same colors that it takes out. Before, its own faint light was lost against the bright background."],
        wrong: [["Nothing at all", "At these colors it did seem dark, but only next to the brighter light behind. The gas was glowing all the time.", "unseen-absent"], ["All colors except the ones that were dark", "That sounds reasonable, but a thin gas does not give off all colors. It gives off just its own set.", "sounds-likely"]],
        solution: ["An atom can take in and give off only certain colors, and it is the same set both times.", "With a brighter light behind, the gas takes these colors out, and they look dark.", "Without the light behind, only the glow of the gas is left. It consists of the same colors, now bright on a dark ground."],
        sense: "During an eclipse of the Sun you can watch the dark lines flash up bright for a few seconds.",
        because: "The dark lines were never quite black. What was left in them is the faint light of the gas.",
      };
    },
    (r) => {
      const [thing, how] = r.pick([["the Moon", "moonlight"], ["the planet Venus", "the light of Venus"], ["a white cloud", "the light of a white cloud"]] as const);
      return {
        question: `Spread out ${how}, and you find nearly the same dark lines as in sunlight. What is the best explanation?`,
        right: [`It is sunlight that ${thing} throws back`, "The lines were made at the Sun. Throwing the light back does not wash them out."],
        wrong: [[`${capital(thing)} is made of the same gas as the Sun`, "The match is real, but it tells where the light was made. That this light was only thrown back is the second part of the story.", "one-part-only"], [`${capital(thing)} is a small sun`, "It sounds natural, since it is bright. But then it would shine on the side turned away from the Sun as well.", "sounds-likely"]],
        solution: ["The lines show through which gas the light has passed.", "Here it is the whole set of lines from the Sun, all in their places and strengths.", `So this light comes from the Sun. ${capital(thing)} only throws it back to us.`],
        sense: "Your white wall at noon shows the lines of the Sun too, and nobody would take it for a star.",
        because: "When the Sun does not reach it, the light and all its lines are gone together.",
      };
    },
  ],
  3: [
    (r) => {
      const f = r.pick([1.01, 1.02, 1.03, 1.04, 1.05, 1.08, 1.1]), el = r.pick(["hydrogen", "helium"] as const), seen = LINES[el].map((l) => Math.round(l * f));
      return {
        question: `In the light of a far galaxy there are dark lines at ${list(seen)} nanometers. In the laboratory ${el} has them at ${list(LINES[el])}. Divide each by its partner, and you get ${num(f)} every time. What is the best reading?`,
        right: [`It is ${el}, with all its light stretched ${num(f)} times`, "One and the same factor for all four lines is no accident. The pattern is there, only longer."],
        wrong: [
          [`It is not ${el}, because not one of the lines is in its place`, "Look at the whole pattern. If it were another element, the four factors would differ from each other.", "unseen-absent"],
          ["Out there the atoms follow other rules than here", "Then there would be no reason for one common factor. The same atoms and stretched light explain everything at once.", "rules-or-effort"],
        ],
        solution: ["Do not look at single lines, but at the whole set.", `${seen.map((s, i) => `${s} ÷ ${LINES[el][i]}`).join(", ")}: each is about ${num(f)}.`, `So the pattern of ${el} is there, with every wavelength ${num((f - 1) * 100, 2)}% longer.`, "Light gets stretched when its source moves away from us. A later lesson shows how."],
        sense: "A tune played in a lower key is still the same tune.",
        because: "Four free numbers would have to fall on one common factor by chance, and the same happens in thousands of galaxies.",
      };
    },
    (r) => {
      const age = r.pick([2, 3, 5]);
      return {
        question: `The element technetium has no lasting form. Even its longest-lived kind is half gone every 4 million years. Its lines are seen in an old star of ${age} billion years. What follows?`,
        right: ["The star itself has made it, not long ago", `After ${age} billion years nothing would be left of any that was there at the start. So there must be a fresh supply.`],
        wrong: [
          ["It has been there since the star was formed", `It sounds natural, for that is so with most atoms in a star. But halve something every 4 million years, and after ${num((age * 1000) / 4)} halvings nothing is left.`, "sounds-likely"],
          ["The lines must belong to something else, for such an element cannot be there", "One line might. But here the whole set fits, and then one has to take it seriously, however odd it sounds.", "sounds-likely"],
        ],
        solution: ["The whole set of lines is there, so the element is there.", `In ${age} billion years there is time for ${num(age * 1000)} ÷ 4 = ${num((age * 1000) / 4)} halvings. Already after 100 halvings not one part in 10³⁰ is left.`, "So it cannot be old. It has been made in the star, within the last few million years."],
        sense: "This was one of the first clear proofs that atoms are really made inside stars.",
        because: "If it were left over from the beginning, we should find it in old rocks on Earth too, and there is practically none.",
      };
    },
    (r) => r.pick<Case>([
      {
        question: "At sunset some of the dark lines in sunlight get much stronger than at noon. The others stay as they are. What does this tell about the lines that get stronger?",
        right: ["They are made in our own air", "The way through the Sun's gas is the same at all hours. Only the way through our air changes."],
        wrong: [["The Sun has more of these elements in the evening", "The Sun does not know our evenings. At the same moment it is noon somewhere else.", "sounds-likely"], ["All the lines come from the Sun, so it must be a fault of the instrument", "The others do not change, so the instrument is fine. Not every line in sunlight has to come from the Sun.", "rules-or-effort"]],
        solution: ["A dark line shows that the light has passed through a certain gas. It does not say where that gas is.", "On its way to us sunlight passes through two: the outer gas of the Sun and our air.", "At sunset the way through the air is many times longer, and the way through the Sun's gas is unchanged.", "So the lines that get stronger belong to the air, mostly to oxygen and water."],
        sense: "Seen from a satellite above the air, these lines are gone.",
        because: "On a high mountain, with less air above, the same lines are weaker, though the Sun is the same.",
      },
      {
        question: "In 1869 a green line was seen in the light of the Sun's outermost, very thin gas. It fitted no lamp in any laboratory. What was the fair conclusion?",
        right: ["An unknown element, or a known one in an unknown state", "Both were possible. It took seventy years to find that it was iron, so hot that it had lost 13 electrons."],
        wrong: [["It must be a new element, just as it had been with helium the year before", "That had worked once, and people gave this one a name too. But one line alone cannot prove it.", "one-match"], ["The laws of light must be different there, so far from any laboratory", "That would be the very last thing to try. The other lines from there fitted the known laws.", "rules-or-effort"]],
        solution: ["A line that fits no lamp shows only that no lamp so far contained these atoms in this state.", "The set of lines depends on the electrons. An atom that has lost some of them has a new set.", "So there are two ways out: a new element, or a known one that is much hotter than in any lamp.", "Here it was the second. The gas is at more than a million degrees, which nobody had expected."],
        sense: "Helium was the other case. There the unknown element was real and was found on Earth in 1895.",
        because: "The table of elements had no free place left for a new light element, which spoke against the first way out.",
      },
      {
        question: "A planet passes in front of its star, as seen from here. During these hours, and only then, the star's lines of sodium get a tiny bit darker. What does this show?",
        right: ["The planet has a layer of gas with sodium in it", "For these hours the starlight has passed through the planet's air, and it carries the mark of that air too."],
        wrong: [["The star has a little more sodium for these hours", "A star does not change its mixture for a few hours. And why should it do so just when the planet passes?", "sounds-likely"], ["Nothing about the planet, because no one can go there and look", "The light has been there for us. It went through the planet's air and then came on to us.", "only-by-trying"]],
        solution: ["A dark line tells through what gas the light has gone.", "Most of the time it is only the gas of the star itself.", "While the planet passes, a little of the light also goes through the rim of its air.", "If the sodium lines get darker just then, that air contains sodium."],
        sense: "This was done for the first time in 2002. The air of a world that nobody has ever seen was measured in this way.",
        because: "It comes back every time the planet passes, and only then. That ties it to the planet and not to the star.",
      },
    ]),
  ],
};

const chaosCases: Record<Level, ((r: Random) => Case)[]> = {
  1: [
    (r) => {
      const [two, place, noun] = r.pick([["two leaves", "drop side by side into a rushing stream", "leaf"], ["two corks", "are let go together below a waterfall", "cork"], ["two steel balls", "are dropped into a pinball machine, one after the other, from almost the same spot", "ball"], ["two soap bubbles", "drift side by side into a windy street", "bubble"], ["two snowflakes", "fall next to each other into a gusty wind", "snowflake"]] as const);
      return {
        question: `${capital(two)} ${place}. A minute later they are far apart. Why?`,
        right: ["A tiny difference at the start grew and grew", `At every bump and whirl the ${noun} that was a hair farther to one side went a slightly different way.`],
        wrong: [
          ["It was pure chance", "Each push follows the ordinary laws. It is only that these laws make small differences larger here.", "rules-or-effort"],
          [`One ${noun} must have been quite different from the other`, "That would do it too, but it is not needed. Two that are perfectly alike drift apart just the same.", "sounds-likely"],
        ],
        solution: ["No two starts are ever exactly equal. There is always a hair of difference.", "At each whirl or bump this difference grows, and the next one starts from the larger difference.", "After many such steps nothing is left of the common start."],
        sense: "In a slow, smooth stream they would have stayed together.",
        because: `Do it many times with one and the same ${noun}, as exactly as you can. It ends up in a different place each time.`,
      };
    },
    (r) => {
      const s = r.pick([0.2, 0.3, 0.35, 0.4, 0.15]), n = r.pick([30, 50, 100]);
      return {
        question: `A computer runs the toy weather, tomorrow = 3.9 × today × (1 − today), from ${s} for ${n} days. Then the same computer starts once more from exactly ${s}. What does it get on day ${n}?`,
        right: ["Exactly the same number as before", "There is no chance in the rule. The same start leads to the same end, every time."],
        wrong: [
          ["Some other number", "This weather cannot be foreseen from a start that is only nearly right. From the exact start it is fixed.", "rules-or-effort"],
          ["The same for the first days, and later something else", "For that the starts would have to differ, if only by a hair. Here they do not.", "rules-or-effort"],
        ],
        solution: ["Day 1 follows from the start, day 2 follows from day 1, and so on.", "Every step is plain arithmetic, and the same numbers give the same result.", `So day ${n} comes out the same.`],
        sense: "Real weather never starts twice from exactly the same state. That is why no two years are alike.",
        because: "You could write the whole calculation on paper and check it line by line. No line leaves anything open.",
      };
    },
  ],
  2: [
    (r) => {
      const sure = r.pick(["The next hundred years of eclipses are printed in tables", "The times of high tide for next summer can be bought as a small book", "The return of a comet is announced decades ahead"]);
      return {
        question: `${sure}. The weather three weeks from now is anybody's guess. Yet the Moon, planets and air all follow the same laws of motion. What is the difference?`,
        right: ["In the weather small errors grow much faster", "The laws are equally good in both cases. What differs is how quickly a small error becomes a large one."],
        wrong: [
          ["The laws hold exactly in the sky and only roughly in the air", "They have been tested in air just as well. The laws are not the weak point.", "rules-or-effort"],
          ["Astronomers have worked on it for longer", "Weather services have the largest computers there are. It is not for lack of work.", "rules-or-effort"],
        ],
        solution: ["To foresee something you need the laws and the present state.", "The laws are the same, and in both cases the present state is known only nearly.", "Among the Moon and the planets an error of a kilometer is still small after years. In the air a small error doubles within a day or two.", "So the forecast reaches far ahead in one case, and a couple of weeks in the other."],
        sense: "Over many millions of years even the planets cannot be foreseen exactly. Errors grow there too, only slowly.",
        because: "Give the computer a slightly wrong start in both cases and compare. One pair of runs stays together, and the other parts within weeks.",
      };
    },
    (r) => {
      const q = r.pick([10, 100]), now = r.pick([7, 8, 9]);
      return {
        question: `Today a forecast is good for about ${now} days. A newspaper writes: "With ${q} times better measurements we shall see ${q} times as far, ${num(now * q)} days." What is the truth?`,
        right: ["It would win a few more days, and that is all", `If the error grows tenfold every few days, a start that is ${q} times better is used up after ${q === 10 ? "one" : "two"} such ${q === 10 ? "step" : "steps"}.`],
        wrong: [
          [`The newspaper is right: ${q} times the care, ${q} times the reach`, "That would be so if the error grew by the same amount each day. But it is multiplied each day.", "grows-evenly"],
          ["It would win nothing at all", "Weather does follow laws, and better measurements have really made forecasts longer, by about a day in every ten years.", "rules-or-effort"],
        ],
        solution: ["An error in the start is multiplied by about the same factor each day.", `Say it takes a few days to grow tenfold. A start that is ${q} times better has the old error again after ${q === 10 ? "these few days" : "twice these few days"}.`, "From there on everything goes as before. So the gain is some days, and not a factor."],
        sense: "In the lesson's graph the curves part on day 11 if the starts differ by 0.001. With 0.000001, a thousand times finer, they part on day 25. That is only two weeks more.",
        because: "Count backward from the day when the forecast fails. A smaller start means only a few more steps before it, however you turn it.",
      };
    },
  ],
  3: [
    (r) => r.pick<Case>([
      {
        question: "Nobody can say whether it will rain in Paris on one certain day in three months. How can anyone say that July will be warmer there than January?",
        right: ["The average of many days does not hang on small errors", "The single day depends on whirls that nobody can follow. The average depends on how much sunlight comes in."],
        wrong: [
          ["Nobody really can. If the days cannot be foreseen, neither can their average", "Try it with a die. You cannot foresee one throw, but the average of a thousand will be very near 3.5.", "rules-or-effort"],
          ["In summer the weather follows the laws more closely", "The laws are the same in every season. What helps is taking the average.", "rules-or-effort"],
        ],
        solution: ["A small error today decides which day in July will have a storm. That cannot be foreseen.", "But every possible July has long days and a high Sun, and this warms all of them.", "The differences between the possible Julys mostly cancel in the average.", "So the average can be known, though the days cannot."],
        sense: "In the same way we know the pressure of a gas very well, and not the path of a single molecule.",
        because: "Run the weather program a hundred times with slightly different starts. The rainy days fall differently each time, and every one of the runs has a warm July.",
      },
      {
        question: "Suppose somebody had the perfect laws and a computer without limits, but thermometers good to a hundredth of a degree. Could the weather be foreseen for a whole year?",
        right: ["No, because the small error at the start would still grow", "The computer follows the rules without fault, but it follows them from a start that is a little wrong."],
        wrong: [
          ["Yes, because an error of a hundredth of a degree stays a hundredth of a degree", "That sounds reasonable, and for a cup of tea it is true. In the air the error grows with each day.", "sounds-likely"],
          ["No, because after some days pure chance takes over", "The laws of the air have no place where chance steps in. The trouble is in the start, and not in the rules.", "rules-or-effort"],
        ],
        solution: ["The computer needs three things: the laws, enough speed and the present state.", "Two of them are perfect here. The third is off by up to a hundredth of a degree.", "This error is multiplied each day, and after some weeks it is as large as the weather itself.", "From then on the result is one possible weather, but not the one that comes."],
        sense: "The same holds for the toy weather, where the rule is certainly perfect.",
        because: "Run this perfect computer twice, with starts that the thermometers cannot tell apart. After some weeks the two disagree, so at most one of them can be right.",
      },
      {
        question: "You drop a coin, and it lands heads or tails. The laws of falling and turning are well known. Why is a coin still good for a fair choice?",
        right: ["No hand can repeat a throw exactly enough", "The result is fixed by the throw. But a hair more speed means half a turn more in the end."],
        wrong: [
          ["A coin does not follow the laws of motion exactly", "It does. A machine that throws it the same way each time gets the same side nearly every time.", "rules-or-effort"],
          ["Nobody has worked out the motion of a coin in the air yet", "It has been worked out in detail. Knowing the motion does not help, as long as you do not know the throw.", "rules-or-effort"],
        ],
        solution: ["In the air the coin turns over many times.", "How many times depends on the speed and the spin that the hand gives it.", "A change of a few percent makes half a turn more or less, and so the other side.", "No hand is that steady. So heads and tails come up almost equally often, though each throw is fixed by the laws."],
        sense: "This is why one lets the coin turn many times. A coin that turns only once is easy to cheat with.",
        because: "With a careful machine instead of a hand the coin comes down the same way again and again. So the chance was in the hand, and not in the laws.",
      },
    ]),
  ],
};
const makeChaos = (r: Random, level: Level): Made | null => {
  if (level === 1 && r.chance(0.4)) {
    const k = r.pick([3.6, 3.7, 3.8, 3.9]), x = r.pick([0.1, 0.2, 0.3, 0.4, 0.6, 0.7, 0.8]), y = k * x * (1 - x);
    return {
      question: `A toy weather follows this rule: tomorrow = ${k} × today × (1 − today). Today it stands at ${x}. What will it be tomorrow?`,
      right: { value: y, why: `${k} × ${x} × (1 − ${x}) = ${k} × ${x} × ${num(1 - x)} = ${num(y, 4)}.` },
      wrong: [
        { value: k * x, why: `The last part, 1 − today, was left out. It is what brings high values down again.`, mistake: "one-part-only", work: [`${k} × ${x} = ${num(k * x, 4)}`] },
        { value: k * (1 - x), why: "The \"today\" in the middle was left out.", mistake: "one-part-only", work: [`${k} × ${num(1 - x)} = ${num(k * (1 - x), 4)}`] },
        { value: k * x - x, why: "The bracket was read as \"minus today\". First take 1 − today, and then multiply by it.", mistake: "one-part-only", work: [`${k} × ${x} − ${x} = ${num(k * x - x, 4)}`] },
      ],
      typed: { unit: "", hint: "Work out the bracket first, then multiply all three." },
      solution: [`The bracket first: 1 − ${x} = ${num(1 - x)}.`, `Then multiply all three: ${k} × ${x} × ${num(1 - x)} = ${num(y, 4)}.`],
      sense: "It lies between 0 and 1, as this weather always does. And there was no chance in it anywhere.",
      proof: () => area((s) => k * (1 - 2 * s), 0, x),
    };
  }
  if (level === 2 && r.chance(0.5)) {
    const d = r.pick([2, 3]), m = r.pick([3, 4, 5, 6]), e = r.pick([1, 2, 3, 5]), what = r.pick(["the center of a storm", "the edge of a rain cloud", "a cold front"]), end = e * 2 ** m;
    return {
      question: `A weather map shows ${what} ${e} km away from its true place. Such an error doubles about every ${d} days. How far off is the forecast ${d * m} days ahead?`,
      right: { value: end, why: `In ${d * m} days it doubles ${m} times: ${e} × ${Array(m).fill(2).join(" × ")} = ${end} km.` },
      wrong: [
        { value: e * 2 * m, why: "You added a doubling each time. But each doubling starts from the error that is already there.", mistake: "grows-evenly", work: [`${m} × 2 × ${e} = ${e * 2 * m} km`] },
        { value: e * 2, why: `That is the error after the first ${d} days.`, mistake: "stopped-early", work: [`${e} × 2 = ${e * 2} km`] },
        { value: e * 2 ** (d * m), why: `You doubled it every day. It takes ${d} days each time.`, mistake: "one-part-only", work: [`${d * m} doublings of ${e} km make ${num(e * 2 ** (d * m))} km`] },
      ],
      typed: { unit: "km", hint: `How many times does it double in ${d * m} days?` },
      solution: [`${d * m} days are ${d * m} ÷ ${d} = ${m} doublings.`, `Go step by step: ${[...Array(m + 1).keys()].map((i) => e * 2 ** i).join(", ")}.`, `So it is ${end} km off.`],
      sense: `It begins harmlessly. But another ${d * m} days would make it ${num(end * 2 ** m)} km, and the map would be worth nothing.`,
      proof: () => { let x = e; for (let i = 0; i < m * 2000; i++) x += (x * Math.LN2) / 2000; return x; },
    };
  }
  if (level === 3 && r.chance(0.35)) {
    const [times, base, ds] = r.pick([["doubles", 2, [2, 3]], ["grows tenfold", 10, [4, 5, 6]]] as const), d = r.pick(ds), n = r.pick(base === 2 ? [2, 3, 4, 5] : [2, 3]), now = r.pick([5, 6, 7, 8, 9, 10]), extra = d * n, want = now + extra, better = base ** n, who = r.pick(["A weather service", "A harbor", "A small airline", "A fishing village"]);
    return {
      question: `The error of a forecast ${times} every ${d} days, and today the forecast is good for ${now} days. ${who} would like it to be good for ${want} days. How many times better would today's measurements have to be?`,
      right: { value: better, why: `It is ${extra} days more, and in these days the error ${times} ${n} times: ${Array(n).fill(base).join(" × ")} = ${num(better)}. The start must be that much better to make up for it.` },
      wrong: [
        { value: want / now, why: `You let the care grow evenly with the days. But in each ${d} days the error is multiplied.`, mistake: "grows-evenly", work: [`${want} ÷ ${now} = ${num(want / now)}`] },
        { value: base * n, why: `You added ${base} for each ${d} days. The factors multiply.`, mistake: "grows-evenly", work: [`${n} × ${base} = ${num(base * n)}`] },
        { value: n, why: `${n} is how often the error ${times} in the ${extra} extra days. Each time the start has to be ${base} times better.`, mistake: "stopped-early", work: [`${extra} ÷ ${d} = ${n}`] },
      ],
      typed: { unit: "times", hint: `How many days more is that? How often does the error ${base === 2 ? "double" : "grow tenfold"} in them?` },
      solution: [`${want} − ${now} = ${extra} days more are wanted.`, `In ${extra} days the error ${times} ${extra} ÷ ${d} = ${n} times, so it becomes ${Array(n).fill(base).join(" × ")} = ${num(better)} times as large.`, `To be no larger than now at the end, it must begin ${num(better)} times smaller.`],
      sense: `For ${extra} more days the work must be ${num(better)} times as careful, and for another ${extra} days it would be ${num(better * better)} times.`,
      proof: () => { let error = 1; for (let i = 0; i < extra * 1000; i++) error *= base ** (0.001 / d); return error; },
    };
  }
  if (level === 3 && r.chance(0.5)) {
    const d = r.pick([3, 4, 5, 6, 7]), e = r.pick([1, 10]), q = r.pick([10, 100]), limit = 1000, steps = Math.round(Math.log10((limit * q) / e)), T = d * steps, before = d * Math.round(Math.log10(limit / e));
    return {
      question: `In a forecast the error grows tenfold every ${d} days. Today's maps are ${e} km off, and a forecast is worthless once it is off by 1,000 km. How many days ahead could it reach if the maps were ${q} times better?`,
      right: { value: T, why: `The start would be ${num(e / q)} km off. From there it takes ${steps} factors of ten to 1,000 km, each ${d} days: ${T} days.` },
      wrong: [
        { value: before * q, why: `You let the reach grow as much as the care: ${q} times. But each factor of ten in the start is used up in ${d} days.`, mistake: "grows-evenly", work: [`${before} days × ${q} = ${num(before * q)} days`] },
        { value: before, why: `That is the reach with today's maps. The better ones win ${T - before} days more.`, mistake: "stopped-early", work: [`${e} km to 1,000 km: ${before / d} × ${d} = ${before} days`] },
        { value: steps, why: `${steps} is how many times the error grows tenfold. Each time takes ${d} days.`, mistake: "stopped-early" },
      ],
      typed: { unit: "days", hint: "How far off are the better maps? Count the factors of ten from there up to 1,000 km." },
      solution: [`With ${q} times better maps the forecast starts ${e} ÷ ${q} = ${num(e / q)} km off.`, `Count the factors of ten: ${Array.from({ length: steps + 1 }, (_, i) => num((e / q) * 10 ** i)).join(", ")} km. These are ${steps} steps.`, `Each step takes ${d} days: ${steps} × ${d} = ${T} days.`, `With today's maps it was ${before} days, so the gain is ${T - before} days.`],
      sense: `${q === 10 ? "Ten" : "A hundred"} times the care, and only ${T - before} days more. That is the price of growing errors.`,
      proof: () => { let x = e / q, days = 0; const step = 0.001, grow = 10 ** (step / d); while (x < limit * (1 - 1e-9)) { x *= grow; days += step; } return days; },
    };
  }
  return fromCases(chaosCases)(r, level);
};

const testCases: Record<Level, ((r: Random) => Case)[]> = {
  1: [
    (r) => {
      const [good, how] = r.pick([["Salt water freezes at a lower temperature than plain water", "Put both into a freezer and look"], ["Bean plants in blue light grow taller than in green light", "Grow two rows and measure them"], ["This pill brings a fever down within two hours", "Give it to half of the patients and compare"], ["A certain bright comet will come back in 2061", "Wait and look up"], ["Bees fly to yellow bowls more often than to red ones", "Set out bowls and count"], ["Cats sleep longer on rainy days", "Watch some cats for a month and write it down"]] as const);
      const [b1, b2] = r.some(["Everything happens for a reason that we cannot know", "This stone helps everybody who is open to it", "Sooner or later you will meet somebody important", "Your dreams mean more than you think", "A hidden force is at work that vanishes when you look for it", "Great changes are coming, if you let them"], 2);
      return {
        question: `${r.pick(PEOPLE)} has written down three claims from the internet: ${r.shuffle([good, b1, b2]).map((c) => `"${c}."`).join(" ")} Which one could be shown to be wrong, if it is wrong?`,
        right: [`"${good}"`, `It says what must happen. ${how}, and it may fail.`],
        wrong: [
          [`"${b1}"`, "Whatever happens, it will seem to fit. No result could ever count against it.", "counted-hits"],
          [`"${b2}"`, "Try to think of something that would prove it wrong. There is nothing, and so it tells you nothing.", "counted-hits"],
        ],
        solution: ["For each claim ask: what would I have to see to say that it is wrong?", `For "${good}" there is an answer. ${how}.`, "For the other two nothing comes to mind, because they fit every case."],
        sense: "It does not matter yet whether the claim is true. First it has to be possible to find out.",
        because: "Two people who disagree about this claim can agree on a test beforehand. For the other two they could argue for ever.",
      };
    },
    (r) => {
      const [claim, against, hits, odd] = r.pick([
        ["This tea helps people to get over a cold sooner", "People who drink hot water get well just as quickly", "A hundred people drank it and were all well after two weeks", "Nobody can explain how a tea could do this"],
        ["Magnets in your shoes take away back pain", "Shoes with plain metal in them help just as much", "Many buyers write that they have felt better ever since", "Doctors find the idea strange"],
        ["Plants grow faster when you play music to them", "A row without music grows just as fast", "My plants had music, and they grew very well all summer", "Plants have no ears"],
        ["This stone keeps bears away", "Tents with and without it are visited equally often", "I have carried it for many years and have never met a bear", "Nobody knows how a stone could scare a bear"],
      ] as const);
      return {
        question: `Somebody claims: "${claim}." Which finding would really count against it?`,
        right: [against, "It compares with the same case without the thing. If there is no difference, the claim is wrong."],
        wrong: [
          [hits, "This looks like a success, but it says nothing. It might have come out the same without it.", "counted-hits"],
          [odd, "Many true things sounded strange at first. That is a reason to test, and not a result.", "sounds-likely"],
        ],
        solution: ["The claim says that something is different with it than without it.", "So one has to look at both cases, and they must be alike in everything else.", "If both come out the same, the claim has failed."],
        sense: "Much ends well by itself. So a good ending alone shows nothing.",
        because: "If the claim were true, this finding could not happen. The other two could happen whether it is true or not.",
      };
    },
  ],
  2: [
    (r) => {
      const [who, says] = r.pick([
        ["A healer", "My treatment helps everyone who truly believes in it. If it did not help you, you did not believe enough."],
        ["A teacher of success", "My method makes you rich. If you are not rich yet, your time has not come."],
        ["Somebody who explains people", "If he is friendly, he hides his anger. If he is rude, he shows it."],
        ["A fortune teller", "There will be a turn in your life. Watch closely, for you may not notice it."],
        ["A man with a secret machine", "It works well, but never while someone who doubts it is in the room."],
        ["A diet book", "The diet always works. Whoever does not lose weight has not really followed it."],
      ] as const);
      return {
        question: `${who} says: "${says}" What is wrong with this claim?`,
        right: ["It cannot be wrong, whatever happens", "For every case that does not fit there is already an excuse. So it says nothing about the world."],
        wrong: [
          ["It has turned out wrong too often", "It would be better if it could. Look closely: whatever happens, it claims to be right.", "counted-hits"],
          ["Nobody knows a way in which it could work", "That is a reason for doubt, and no test. For many true things the way was found only much later.", "sounds-likely"],
        ],
        solution: ["Ask what one would have to see to prove the claim wrong.", "Take the case where it seems to fail. The second half of the claim explains that away.", "So no case is left that could show a mistake, and it can never teach us anything."],
        sense: "Put a date and a number into it, so that it can fail. Then it would be worth a test.",
        because: "Suppose it is completely false. The world would look just as it does if it is true, and so the claim makes no difference.",
      };
    },
    (r) => {
      const [sharp, vague, name] = r.pick([
        ["Tomorrow it will rain before noon, and at noon it will be between 14 and 17 degrees", "Tomorrow the weather may have some surprises for us", "one"],
        ["The fever will be gone by Friday evening", "You will get better, though it may take its time", "doctor"],
        ["If you drill here, you will find water between 40 and 50 meters down", "There is water somewhere in the ground around here", "well digger"],
        ["The planet will be within one degree of this spot tonight", "There is something out there that we do not know yet", "astronomer"],
      ] as const), flip = r.chance(0.5), [a, b] = flip ? ["second", "first"] : ["first", "second"];
      return {
        question: `Two people say what will happen. The first: "${flip ? vague : sharp}." The second: "${flip ? sharp : vague}." Both turn out to be right. Which one has earned more trust?`,
        right: [`The ${a}, because it could easily have been wrong`, "It ruled out nearly everything else, and it still held."],
        wrong: [
          ["Both the same, since both were right", `Count what could have gone wrong. The ${b} one had nothing to fear from any result.`, "counted-hits"],
          [`The ${b}, because it sounds more careful and sensible`, "It is careful because it says next to nothing. Being careful is good only if something is left to say.", "sounds-likely"],
        ],
        solution: ["Ask of each one: what would have been a miss?", `For the ${a} there are many ways to be wrong, and none of them happened.`, `For the ${b} there was hardly any, so being right is no surprise.`, "Only a hit that could have been a miss tells you something."],
        sense: `Next time you would ask the ${a} ${name}, and rightly so.`,
        because: `Let somebody who knows nothing make both statements. The ${b} would come true again, and the ${a} almost never.`,
      };
    },
    (r) => {
      const [story, right, after] = r.pick([
        ["Mendeleev left a hole in his table and said what the missing element would be like. When it was found, it fitted", "He said it beforehand, and it could have failed", "His table already fitted all the elements that were known"],
        ["Halley worked out that a certain comet would come back around the end of 1758. He was dead by then, but the comet came", "He said it beforehand, and it could have failed", "His sums already fitted three visits of the comet in the past"],
        ["In 1846 two men worked out where an unknown planet had to be. On the first night of the search it was found, close to the spot", "They said it beforehand, and it could have failed", "Their sums already fitted the odd motion of the planet Uranus"],
      ] as const);
      return {
        question: `${story}. Why did this convince people so much?`,
        right: [right, "A claim that sticks its neck out like this and holds has passed a real test."],
        wrong: [
          [after, "That is good, but it is easier. With known facts one can adjust things until they fit. The new case is what counts.", "counted-hits"],
          ["The idea had sounded reasonable from the start", "Many ideas sound reasonable. This one was put to the test, and that is the difference.", "sounds-likely"],
        ],
        solution: ["Beforehand nobody knew how it would come out.", "The claim was so exact that nearly every other result would have been a miss.", "It came out as said. That is hard to explain by luck."],
        sense: "This is what \"tested\" means in physics: the risk was real.",
        because: "Many others had explained the known facts as well, each in another way. Only one of these ways also got the new case right.",
      };
    },
  ],
  3: [
    (r) => {
      const v = r.pick([3.2, 7.5, 12.4, 48, 0.62]), low = round(v * 0.97, 3), high = round(v * 1.03, 3), wide = v < 1 ? 10 : v < 20 ? 100 : 1000, thing = r.pick(["the time of a chemical reaction in seconds", "the width of a layer of gas in kilometers", "the speed of a pulse in meters per second", "the thickness of a rock layer in meters"]), flip = r.chance(0.5), [a, b] = flip ? ["second", "first"] : ["first", "second"];
      const narrow = `between ${num(low)} and ${num(high)}`, broad = `somewhere between 0 and ${num(wide)}`;
      return {
        question: `Two theories say something about ${thing}. The first says: ${flip ? broad : narrow}. The second says: ${flip ? narrow : broad}. Then ${num(v)} is measured. Which theory has gained more?`,
        right: [`The ${a}, because it could so easily have failed`, `Of all the values up to ${num(wide)} it allowed only a tiny part, and the measurement fell right into it.`],
        wrong: [
          ["Both the same", `The result does lie in both ranges. But a hit is worth as much as the miss that was possible. The ${b} one could hardly miss.`, "counted-hits"],
          [`The ${b}, because a wide range is more likely to be true`, "It is safer, that is so. But it is safe because it says so little.", "sounds-likely"],
        ],
        solution: [`The ${a} theory allows a range of ${num(high - low)}, the ${b} one of ${num(wide)}.`, `If the value were just anywhere, the ${a} would be hit only once in about ${num(round(wide / (high - low), 2))} tries.`, "It was hit, so it is probably not luck.", `The ${b} would have been hit in any case. We know as little about it as before.`],
        sense: "In physics the narrow claims are the valued ones, such as a number that is right to nine places.",
        because: `Suppose both theories are wrong. Then the ${a} one would almost surely have failed here, and the ${b} would still look fine.`,
      };
    },
    (r) => {
      const n = r.pick([200, 1000, 5000]), [law, place] = r.pick([["A law about how gases behave", "at very high pressure"], ["A law about the motion of planets", "very close to the Sun"], ["A law about friction", "at very high speeds"], ["A law about how metals conduct", "in extreme cold"]] as const);
      return {
        question: `${law} has passed ${num(n)} tests. Now it fails ${place}. Several groups measure it again with other instruments, and the law fails each time. What should we think?`,
        right: ["It is good where it was tested, but not everywhere", "One clear miss is enough to show a limit. It does not undo the cases where the law was right."],
        wrong: [
          ["Nothing has to change", `It does stand ${num(n)} to 1. But tests are not votes. All the hits together only show where the law works. The miss shows where it does not.`, "counted-hits"],
          ["The measurements must be wrong, for the law makes so much sense", "One would suspect them first, that is true. But others have repeated them, in other ways. Then the experiment has the last word.", "sounds-likely"],
        ],
        solution: ["First doubt the measurement: repeat it, with other people and other instruments.", "This was done, and the result stands.", "So the law, as it was stated, is not true everywhere.", `But ${num(n)} tests also stand. So a better law must give nearly the same results there, and a different one ${place}.`],
        sense: "This happened to Newton's laws. We still use them for bridges and for rockets.",
        because: "The law claimed to hold everywhere. For \"everywhere\" a single place where it fails is enough to make it false.",
      };
    },
    (r) => {
      const [first, second, tool] = r.pick([
        ["A small planet circles that star. The telescope that is being built will show it in ten years", "A small planet circles that star, but no instrument will ever be able to notice it", "telescope"],
        ["There is an unknown animal in this deep trench. A lamp and a camera on a long cable will show it", "There is an unknown animal in this deep trench that always hides before anyone looks", "camera"],
        ["There is an unknown particle. If it exists, a detector of this size will catch about ten of them a year", "There is an unknown particle that leaves no trace in anything at all", "detector"],
      ] as const), flip = r.chance(0.5), [a, b] = flip ? ["second", "first"] : ["first", "second"];
      return {
        question: `Compare two claims. The first: "${flip ? second : first}." The second: "${flip ? first : second}." Neither can be checked today. Are they equally good?`,
        right: [`No, only the ${a} can ever be shown to be wrong`, `If the ${tool} finds nothing, the ${a} claim is in trouble. The ${b} would only nod.`],
        wrong: [
          ["Yes, both are worthless, because nobody has seen it yet", `Not yet tested is not the same as impossible to test. The ${a} one tells us just how to do it.`, "only-by-trying"],
          ["Yes, both sound possible", "Many things sound possible. What counts is whether we shall ever be able to find out.", "sounds-likely"],
        ],
        solution: ["Ask for each claim what would prove it wrong.", `For the ${a}: the ${tool} is ready and shows nothing.`, `For the ${b}: nothing, because it has excused itself from every test beforehand.`, `So the ${a} is a real claim that waits for its test, and the ${b} is not.`],
        sense: "Some claims had to wait for a long time. One particle was proposed in 1930 and caught only in 1956.",
        because: `The ${a} claim tells people what to build and when to give up. The ${b} changes nothing that anyone would do.`,
      };
    },
    (r) => {
      const well = r.pick([80, 85, 90]), what = r.pick(["cold drops", "a throat spray", "a cough syrup", "herbal pills"]);
      return {
        question: `An advertisement says: "${well} out of 100 people with a cold were well again within ten days after taking ${what}." What does this show?`,
        right: ["Nothing, as long as there is no comparison", "Most colds end within ten days in any case. We would have to know how many get well without it."],
        wrong: [
          [`That it helps, since there are ${well} hits and only ${100 - well} misses`, `The ${well} would count as hits only if without the medicine fewer had got well.`, "counted-hits"],
          ["That it helps, because such a medicine makes sense", "It may well make sense. But this was to be tested, and here is no test yet.", "sounds-likely"],
        ],
        solution: ["The claim behind it is: with the medicine more people get well than without it.", `Here we have only the one half, ${well} out of 100 with it.`, "To test the claim, a second group must get something that looks the same and contains nothing.", "Only if the first group does clearly better has the medicine shown anything."],
        sense: `If ${well} out of 100 also got well in the second group, the medicine would do nothing at all.`,
        because: "The same sentence would be true for a glass of water, or for the color of your socks.",
      };
    },
  ],
};

const ideas: Idea[] = [
  {
    id: "outer-electrons", name: "The outermost electrons decide", concept: true,
    spot: "Elements are compared: which ones are alike, what a new one will do, or why one reacts and another does not.",
    teach: [
      "Buses wait at a stop, one behind the other. The first has 2 seats, the next two have 8 each, and a bus shuts its doors when it is full. Hydrogen brings 1 passenger, helium 2, and so on, one more for each element. Sodium brings 11: 2, then 8, and 1 sits all alone in the third bus. Neon, just before it, brings 10, and its last bus is exactly full.",
      "Now two atoms meet. The full buses have shut their doors. Only the last one is open, so whatever is given or taken is given or taken there. A passenger who sits alone is easily given away. A single empty seat is quickly filled. And if the last bus is full as well, nothing happens at all.",
      "Go on to potassium with 19: 2, 8, 8, and again 1 alone. The bus is a new one, but the situation is the same, and so are the habits. (The third shell does have more places, but they lie higher and are filled only later.) This is why the table repeats. The weight hardly matters. Nearly all of it is in the nucleus, deep inside, and the nuclei of two atoms never meet.",
    ],
    see: {
      demo: { plot: "takeone" },
      guess: "The graph shows how much energy it takes to pull one electron off an atom, for the first 36 elements. (Leave aside codes such as 3s¹ for now.) Sodium is number 11, with its one lonely outer electron. Will potassium, number 19 and heavier, hold its electron more tightly or less? And which others stand out?",
      saw: "The deep valleys are lithium, sodium and potassium, at 5.4, 5.1 and 4.3 eV: one electron alone in a new shell. Just before each valley stands a peak, helium, neon and argon, at 24.6, 21.6 and 15.8 eV: a full shell. The pattern repeats, though the atoms get heavier nearly all the way.",
    },
    plan: [
      "Find out how many electrons are in the outermost shell. The column of the table tells you.",
      "One or two there: they are given away. One or two missing: they are taken. Full: nothing happens.",
      "Look for an element of the same column that you know. It has the same habits.",
      "For more or less of the same habit, ask how far out the shell is.",
    ],
    say: {
      ask: "Why does potassium behave like sodium, and not like argon, which weighs nearly the same?",
      points: ["Atoms meet with their outermost electrons", "Potassium and sodium both have one electron alone in the outermost shell", "Argon has a full outermost shell", "The weight is in the nucleus and takes no part"],
      model: "When atoms meet, only their outermost electrons touch. Potassium has one electron alone in its outermost shell, and so has sodium. Both give it away easily, so they behave alike. Argon has one electron fewer, and its outermost shell is just full. It neither gives nor takes. That it weighs the same makes no difference, because the weight is in the nucleus, deep inside.",
    },
    step: "Why the habits repeat",
    before: { lesson: "what-physics-is-about", what: "what is inside an atom, and why its electrons do the chemistry" },
    make: fromCases(elementCases),
  },
  {
    id: "so-much-for-each", name: "So much for each one",
    spot: "A total, an amount for each second, year or kilogram, and the number of these: two are given and the third is asked. The numbers are huge, and the units do not match yet.",
    teach: [
      "Start at the market. Apples cost 3 coins for each kilogram. For 4 kilograms you pay 3 × 4 = 12 coins. If you have 12 coins, you ask how many times 3 fits into 12, and get 4 kilograms. So: times when you know how many there are, and divided when you want to know how many, or how much for one.",
      "Physics is full of such prices. A watt is one joule for each second. A plate of the Earth's skin moves a few centimeters for each year. And E = m c² is a price as well: each kilogram of mass that goes away gives 9 × 10¹⁶ joules. To find the kilograms, ask how many times 9 × 10¹⁶ fits into the joules you have.",
      "Two things make it look hard. The units must match, so a day has to become 86,400 seconds, and a kilometer 100,000 centimeters, before you divide. And powers of ten are handled apart from the digits. Times adds the powers, divided subtracts them: 10²⁶ ÷ 10¹⁶ = 10¹⁰. The rest is buying apples.",
    ],
    see: {
      demo: { module: "motion", params: { velocity: 2.5, acceleration: 0, time: 4 }, sliders: ["velocity", "time"] },
      guess: "This car goes 2.5 meters in each second. That is its price: so much for each one. How far does it get in 4 seconds? And how many seconds does it need for 20 meters? Guess both. Then run it, set the time you guessed for the 20 meters, and run it again.",
      saw: "In 4 seconds it goes 10 m. You knew how many seconds there are, so it was times: 2.5 × 4. For 20 m it needs 8 seconds. Here you asked how many there are, so it was divided: 20 ÷ 2.5. A watt works in the same way, with joules in place of the meters.",
    },
    plan: [
      "Find the price: how much for each one? Say it with its unit.",
      "Bring all units into line: seconds with seconds, centimeters with centimeters.",
      "Do you know how many there are? Then multiply. Do you want to know how many? Then divide.",
      "Do the digits and the powers of ten apart from each other.",
      "Compare the result with something you know, and check which unit was asked for.",
    ],
    say: {
      ask: "A day's food holds 10 million joules. How can a person give off no more heat than a light bulb?",
      points: ["The 10 million joules are for a whole day", "A day has 86,400 seconds", "A watt is a joule in each second, so divide", "About 116 joules in each second is like an old light bulb"],
      model: "Ten million joules sounds like a lot, but it has to last the whole day. A day has 86,400 seconds. If I share the energy out evenly among them, each second gets about 116 joules. One joule each second is one watt, so that is 116 watts, about as much as an old-fashioned light bulb.",
    },
    step: "Checking the account",
    before: { lesson: "what-physics-is-about", what: "how to divide with powers of ten, as with the length of a radio wave" },
    make: makeRates,
  },
  {
    id: "pattern-runs", name: "The pattern runs, the stuff stays", concept: true,
    spot: "Something runs along a nerve, a crowd or a row, and you are asked what really moves, how fast it is, or what happens when one spot fails.",
    teach: [
      "Set up a long row of mousetraps, each so close to the next that one that snaps sets off its neighbor. Touch the first. A snapping runs down the whole row, and at the far end the last trap closes. No trap has left its place. And the last one snaps as hard as the first, because each brings its own spring, wound up beforehand.",
      "A nerve is such a row. Pumps in its wall push sodium out all the time, and so the inside is about 0.07 volts negative. That is the wound spring. Disturb one spot, and gates open there. Sodium rushes in across the wall, the inside turns positive, and this disturbs the next spot. The first one winds itself up again and is soon ready once more.",
      "This also explains the speed. Every spot needs its moment. So the pulse makes 1 to 100 meters in a second, faster than a runner and far slower than a signal in a wire. How long does a message take? Divide the way by the speed, as you would for a train.",
    ],
    see: {
      demo: { plot: "passing" },
      guess: "Set the size of the second squeeze to 0. One squeeze in the air is left. At time 0 it stands at −2 m, and it runs 0.34 m in each thousandth of a second (ms). At what time will it get to +2 m? Guess, then move the time. And has any air made this trip of 4 m?",
      saw: "It stands at +2 m at about 11.8 ms, because 4 ÷ 0.34 is 11.8. You divide the way by the speed, as for a train. But no air has made the trip. Each bit of air was pressed for a moment, moved by less than a hair and stayed near its place. A nerve does the same with ions, only more slowly. At 50 m/s the 4 m would take 80 ms.",
    },
    plan: [
      "Pick out one piece, such as one ion or one person, and follow only that one.",
      "Ask how far it moves itself, and in which direction. In a nerve that is across the wall.",
      "Ask what sets off the next spot, and where the energy comes from. It was stored there beforehand.",
      "For a time, divide the distance by the speed of the pulse.",
    ],
    say: {
      ask: "If nothing flows along a nerve, what do you mean when you say that a signal runs through it?",
      points: ["Ions cross the wall at one spot", "This disturbs the next spot, and the same happens there", "Each ion moves only a tiny way", "What runs along is the pattern, like the wave in a stadium"],
      model: "At one spot small gates open, and sodium ions come in through the wall. That disturbs the wall next to it, so the gates open there too, and so on down the nerve. Every ion moves only a tiny way, straight through the wall. What runs along is the event, from one spot to the next, just like the wave in a stadium, where nobody leaves the seat.",
    },
    step: "One pulse, moment by moment",
    make: makeNerve,
  },
  {
    id: "lower-the-hill", name: "Lowering the hill",
    spot: "A change is slow or fast, an enzyme comes in, and you are asked about the speed, the energy or the way back.",
    teach: [
      "Frogs live in a garden with a wall around it. Outside, the ground lies lower. The frogs hop about all day, mostly in small hops, and once in a very long while there is a huge one. If the wall is high, a century may pass before one of them gets over it, though it would land lower than it started. The hops are the jiggling of heat, and the wall is the hill.",
      "An enzyme takes some stones off the top of the wall. It pushes no frog, and it does not dig the ground outside any deeper. So every frog that gets out comes down just as far as before, and that drop is the energy that comes out. And it helps both ways. A frog outside meets the same lower wall. It only has to begin from lower ground.",
      "How much faster? Count in steps. High hops are so much rarer than low ones that at body temperature each 0.1 eV off the wall makes it 42 times easier. Two steps make 42 × 42, about 1,800, and three make about 74,000. The steps multiply. This is how a small change in the hill can turn a century into half a day.",
    ],
    see: {
      demo: { plot: "enzyme" },
      guess: "Lower the hill by 0.1 eV and read off the speed: 42 times. Now guess for 0.3 eV. Will it be 126 times, or more? And will the right end of the curve sink along with the hill?",
      saw: "At 0.3 eV the readout says 75,000 times. The steps multiply and do not add up to 126: 42 × 42 × 42 is 74,088, and with the 42.2 behind the rounded 42 it is 75,000. The two ends stay where they are. The right one lies 0.4 eV below the left one, with the enzyme and without it.",
    },
    plan: [
      "Draw the picture: start, hill, end. Write the energies beside it.",
      "Is it about how much energy? Then look only at the two ends.",
      "Is it about how fast? Then look only at the hill, and multiply the factor once for each step.",
      "For the way back, start from the other end. The top of the hill is the same.",
    ],
    say: {
      ask: "If an enzyme makes a change a million times faster, why does it not give a million times the energy?",
      points: ["The energy that comes out is the difference between start and end", "The enzyme changes neither of them", "It lowers only the hill in between", "So the same energy comes out, only sooner"],
      model: "The energy that comes out is the difference between where the molecule starts and where it ends. The enzyme moves neither of the two. It only lowers the hill between them, so a knock that is hard enough comes much sooner. Each molecule gives the same energy as before. It just does not have to wait for a century.",
    },
    step: "A pocket that lowers the hill",
    before: { lesson: "atoms", what: "how heat shakes molecules, and why only a few of them get a hard enough knock" },
    make: makeHill,
  },
  {
    id: "letters-and-words", name: "Choices multiply",
    spot: "Letters, words and pairs: how many words there are, how many letters a message needs, or what stands on the other strand.",
    teach: [
      "Get dressed in the morning. You have 4 shirts and 4 pairs of pants. For each shirt there are 4 ways to go on, so there are 4 × 4 = 16 outfits, and not 8. Add 4 hats, and each outfit comes in 4 versions: 64. Every new choice multiplies all that was there before.",
      "The letters of DNA are such choices. One letter says one of 4 things, two letters one of 16, three letters one of 64. There are 20 amino acids to name, so two letters are too few and three are enough. Each amino acid costs three letters. So 300 letters make a chain of 100.",
      "The second strand adds no new choices. Opposite every A stands a T, and opposite every C stands a G. It is like the print of a key in wax: another shape, and yet fixed by the first in every detail. So there are as many T as A and as many G as C. And from one strand you can always write down the other.",
    ],
    plan: [
      "Decide what is asked: how many different words, how many letters, or the partner strand.",
      "Different words: write down the number of choices once for each place, and multiply.",
      "Letters and amino acids: three letters for each amino acid.",
      "Partner strand: A with T, C with G. So these come in equal numbers.",
    ],
    say: {
      ask: "Why does the cell read three letters at a time, and not two?",
      points: ["There are 20 amino acids to name", "Two letters give 4 × 4 = 16 words, which is too few", "Three letters give 4 × 4 × 4 = 64, which is enough", "The words left over are used too, so most amino acids have several"],
      model: "The cell has to name 20 different amino acids with only 4 letters. With two letters there are 4 times 4, so 16 words, and that is not enough. With three there are 4 times 4 times 4, so 64. That is more than it needs, and most amino acids have several words. So three is the shortest length that works.",
    },
    step: "A message four letters long",
    make: makeCode,
  },
  {
    id: "starlight-lines", name: "Every element signs its name", concept: true,
    spot: "Light is spread out into colors, there are dark or bright lines, and you are asked what is in the star, or what the lines do not tell.",
    teach: [
      "Drive through the country with the radio on. Every station has its own place on the dial. If you find all five stations of your home town, each in its usual place, you know where you are without looking out of the window. One station alone would not tell you. Many towns have something at 101.",
      "Atoms do the same with light. Their electrons can take in and give off only certain colors, and each element has its own set. A thin hot gas gives them off, and you see bright lines. If cooler gas stands in front of a brighter light, it takes the same colors out, and you see dark lines in the same places. So you can lay the light of a star beside that of a lamp and compare, line by line.",
      "This works better in one direction than in the other. If the whole set is there, the element is there. If it is not, the element may be missing, or the gas may be too cool or too hot to show it. The Sun hides its helium in this way.",
    ],
    see: {
      demo: { plot: "starlight" },
      guess: "Set the lamp to 2, helium. It has four lines. One of them stands very close to a dark line of the star, at about 589. Is there helium in the light of this star? Decide first, then read off how many of the lines were found.",
      saw: "None of the 4 lines is found. The one near 589 is at 587.6, and the star's line there belongs to sodium, as lamp 3 shows. The other three stand where the star has nothing. One near miss proves little. The whole set counts.",
    },
    plan: [
      "Write down the whole set of lines of the element, as it is in the laboratory.",
      "Look for each one in the light. All there: the element is there. One of many: a coincidence is possible.",
      "None there: ask whether they would show at all at this temperature.",
      "Ask through which gases the light has passed. Each of them leaves its mark.",
    ],
    say: {
      ask: "How can you know what a star is made of, if nobody can ever go there?",
      points: ["Every element takes out its own set of colors", "The sets are known from the laboratory", "The dark lines in the starlight match them, all of them", "A match of so many lines cannot be chance"],
      model: "The light tells us. Every element takes certain colors out of light, always the same set, and we know these sets from lamps and gases in the laboratory. If I spread out the light of a star, I find dark lines at exactly those places. For iron alone there are hundreds, all where they should be. That cannot be chance, so there is iron in the star.",
    },
    step: "Astronomy: reading starlight",
    make: fromCases(lightCases),
  },
  {
    id: "growing-errors", name: "Right rules, short forecasts", concept: true,
    spot: "The rules are known, and still something is hard to foresee: weather, a river, a coin. Or an error grows, and you are asked how long a forecast holds.",
    teach: [
      "Stand a pencil on its tip and let go. You know every law that acts on it, and still you cannot say which way it will fall. A breath of air decides it, or a tilt too small to see. Nothing is wrong with the laws. They turn a tiny difference into a big one.",
      "Now count. Say the error in some forecast grows tenfold every 4 days. You begin 1 km off. After 4 days it is 10 km, after 8 days 100, after 12 days 1,000, and the forecast is worth nothing. So measure ten times better and begin 0.1 km off. What have you won? One step, 4 days. Ten times the care gives you 4 more days, and not ten times the reach.",
      "This is not so with everything. For the Moon and the planets a small error stays small for a very long time, and eclipses are known centuries ahead. The laws are just the same. What differs is how fast small differences grow.",
    ],
    see: {
      demo: { plot: "chaos" },
      guess: "With the slider at 3 the two starts differ by 0.001, and the curves part on day 11. At 6 they differ by a millionth, a thousand times less. Will they stay together a thousand times as long, or twice as long, or something in between?",
      saw: "At 6 they part on day 25, only two weeks later. At 9, once more a thousand times finer, it is day 35. A thousand times the care buys ten to fourteen days each time. And nothing in this toy is left to chance.",
    },
    plan: [
      "Ask first whether the rules are known. If they are, do not blame them.",
      "Ask how well the start is known. It is never known exactly.",
      "Ask how fast an error grows: does it multiply in each step, and by what factor?",
      "Count the steps until the error is too large. That is how far a forecast reaches.",
    ],
    say: {
      ask: "If we know the laws of air and water, why can nobody tell me the weather for one day next month?",
      points: ["The laws are known and not at fault", "The present state is never known exactly", "In the weather a small error is multiplied day after day", "Better measurements win only a few days"],
      model: "The laws are fine. But a forecast also needs to know what the air is doing everywhere right now, and that is never known exactly. In the weather a small error doubles every day or two. After about two weeks it is as large as the weather itself. If you measure ten times better, you win only a few days, because the error soon catches up.",
    },
    step: "The old problem nobody has solved",
    make: makeChaos,
  },
  {
    id: "able-to-fail", name: "A claim must be able to fail", concept: true,
    spot: "Somebody claims something, and you are asked whether it says anything, how to test it, or how much a success is worth.",
    teach: [
      "You have lost your key, and two friends help. One says: \"It is somewhere, and you will find it when the time is right.\" The other says: \"It is in the left pocket of your gray coat.\" The first cannot be wrong. The second can, within five seconds. And for that very reason only the second is of any use to you.",
      "This is the test for every claim: ask what it forbids. \"The missing element weighs about 72 times as much as hydrogen\" forbids all other weights. So it meant something when 72.6 was found. \"You will have a good week if you are ready for it\" forbids nothing at all.",
      "So the best claims stick their neck out far and are still standing. A claim that failed was at least a real one, and we learned from it. One that can never fail teaches us nothing, however good it sounds and however often it seems to fit.",
    ],
    plan: [
      "Say in your own words what the claim forbids. What must not happen if it is true?",
      "If nothing is forbidden, stop here. It says nothing about the world.",
      "If something is, look for just that case, and compare with how it goes without.",
      "Weigh a success by how easily it could have been a miss.",
    ],
    say: {
      ask: "My horoscope is right nearly every week. Is that not a proof?",
      points: ["Ask what would count as a wrong horoscope", "It is written so that nearly every week fits", "A hit counts only if a miss was possible", "A real test: can people pick out their own horoscope from twelve?"],
      model: "Ask yourself what your week would have to be like for the horoscope to be wrong. It says things that fit nearly any week, so of course it fits yours. Being right counts only if you could have been wrong. Here is a real test: cut out all twelve without the names, and see whether people can find their own. That could fail.",
    },
    step: "Able to be wrong",
    before: { lesson: "what-physics-is-about", what: "how a guessed rule is tested, and why the experiment has the last word" },
    make: fromCases(testCases),
  },
];

export const coach: LessonCoach = {
  lesson: "physics-and-other-sciences", mistakes, ideas,
  questions: {
    // Sodium and potassium both react violently with water. Rubidium stands just below them.
    "1mx6ktu": {
      idea: "outer-electrons", level: 2, options: [{ mistake: "weight-decides" }, { mistake: "only-by-trying" }, null],
      solution: ["Rubidium stands in the same column as sodium and potassium, so its outermost shell is filled in the same way: with one single electron.", "This electron is what the water meets, and all three give it away easily.", "So rubidium should react violently too.", "Its electron is even farther from the nucleus and is held more loosely. So it should be the fiercest of the three."],
      sense: "It has been tried, and it is so. Rubidium bursts into flame even in damp air, and it is kept in sealed glass.",
    },
    // A person eats food worth about 10 million joules a day.
    "38x1vc": {
      idea: "so-much-for-each", level: 2,
      typed: [
        { value: 416667, why: "That is how many joules there are in each hour. A watt is a joule in each second, so the hours have to become seconds.", mistake: "lost-unit", work: ["10,000,000 ÷ 24 = 416,667"] },
        { value: 2778, why: "You divided by 3,600, the seconds of one hour. The energy is spread over a day, and that has 86,400.", mistake: "lost-unit", work: ["10,000,000 ÷ 3,600 = 2,778"] },
        { value: 6944, why: "You divided by the minutes of a day. That gives joules in each minute.", mistake: "lost-unit", work: ["24 × 60 = 1,440", "10,000,000 ÷ 1,440 = 6,944"] },
        { value: 8.64e11, why: "You multiplied by the seconds. But a single second cannot get more than the whole day.", mistake: "upside-down", work: ["10,000,000 × 86,400 = 8.64 × 10¹¹"] },
        { value: 0.00864, why: "The division is turned over. The joules are shared out among the seconds, so they stand on top.", mistake: "upside-down", work: ["86,400 ÷ 10,000,000 = 0.00864"] },
      ],
      solution: ["A watt is one joule in each second. So the question is: how many joules does each second get?", "The 10,000,000 joules are spread over the 86,400 seconds of a day.", "10,000,000 ÷ 86,400 is about 116 joules for each second, which is 116 W."],
      sense: "It is like an old-fashioned light bulb. Thirty people in a classroom make about 3,500 W, as much as two electric heaters.",
    },
    // What carries a signal along a nerve?
    "16manyu": {
      idea: "pattern-runs", level: 1, options: [{ mistake: "wire-picture" }, null, { mistake: "stuff-travels" }],
      solution: ["Pumps have pushed sodium ions out of the nerve, so the inside is a little negative.", "At a disturbed spot gates open, and sodium ions rush in through the wall. For a moment the inside is positive there.", "This disturbs the wall next to it, and the same happens there, and so on.", "So ions cross the wall at one spot after another. What runs along the nerve is the pattern."],
      sense: "The speed fits: 1 to 100 m/s. That is far too slow for a wire, and far too fast for something that has to drift through a thin tube.",
    },
    // A change goes downhill in energy but is very slow. You add the right enzyme.
    "1cn8c1f": {
      idea: "lower-the-hill", level: 1, options: [null, { mistake: "speed-for-amount" }, { mistake: "enzyme-as-fuel" }],
      solution: ["Draw it: a start, a hill, and an end that lies lower.", "The energy that comes out is the difference between start and end. The enzyme changes neither, so this stays the same.", "The hill decides how often a molecule gets a knock that is hard enough to carry it over.", "The enzyme lowers the hill. So the change goes faster, and nothing else is altered."],
      sense: "The enzyme comes out of every round as it went in. What gives nothing away cannot be a source of energy.",
    },
    // One letter of DNA can say 4 different things. How many three-letter words?
    qhkhdg: {
      idea: "letters-and-words", level: 1,
      typed: [
        { value: 12, why: "You added 4 for each letter. But each new letter comes in 4 versions for every word that you had before, so the choices multiply.", mistake: "grows-evenly", work: ["3 × 4 = 12"] },
        { value: 81, why: "The two numbers changed places. There are 3 letters with 4 choices each, and not 4 letters with 3 choices.", mistake: "upside-down", work: ["3 × 3 × 3 × 3 = 81"] },
        { value: 16, why: "That is right for two letters. The third one multiplies it by 4 once more.", mistake: "stopped-early", work: ["4 × 4 = 16"] },
      ],
      solution: ["The first letter can be any of 4.", "For each of these the second can again be any of 4. That makes 4 × 4 = 16 words of two letters.", "Each of these 16 can go on in 4 ways: 16 × 4 = 64."],
      sense: "It is more than the 20 that are needed. So most amino acids have several words, and three words can say \"stop here\".",
    },
    // How do we know there is iron in the Sun?
    "1eehup0": {
      idea: "starlight-lines", level: 1, options: [{ mistake: "only-by-trying" }, { mistake: "sounds-likely" }, null],
      solution: ["In the laboratory iron vapor takes certain colors out of white light, always the same ones, and there are hundreds of them.", "Spread out sunlight, and there are dark lines at exactly these places.", "One line could be a coincidence. Hundreds in their right places cannot.", "So the light has passed through iron, in the outer gas of the Sun."],
      sense: "The test could have failed. If only a few of the lines had been there, the light would have proven nothing about iron.",
    },
    // The Sun sends out 3.8 × 10²⁶ joules every second.
    "1pe6wkb": {
      idea: "so-much-for-each", level: 2,
      typed: [
        { value: 0.422, why: "The digits are right. But 3.8 ÷ 9 = 0.422 still goes with 10¹⁰, and a billion is 10⁹. One factor of ten is left.", mistake: "lost-unit", work: ["3.8 ÷ 9 = 0.422", "0.422 × 10¹⁰ kg taken as 0.422 billion"] },
        { value: 4.22e9, why: "That is the number of kilograms. The question counts in billions of kilograms.", mistake: "lost-unit", work: ["3.8 × 10²⁶ ÷ (9 × 10¹⁶) = 4.22 × 10⁹"] },
        { value: 2.37, why: "You divided 9 by 3.8. You want to know how often c² fits into the energy, so the energy stands on top.", mistake: "upside-down", work: ["9 ÷ 3.8 = 2.37"] },
        { value: 34.2, why: "You multiplied the 3.8 by 9. Each kilogram gives 9 × 10¹⁶ J, so to find the kilograms you divide.", mistake: "upside-down", work: ["3.8 × 9 = 34.2"] },
      ],
      solution: ["E = m c² says how much energy goes with each kilogram: 9 × 10¹⁶ J.", "Ask how many times this fits into the 3.8 × 10²⁶ J of one second.", "First the digits: 3.8 ÷ 9 = 0.422. Then the powers: 10²⁶ ÷ 10¹⁶ = 10¹⁰.", "Together 0.422 × 10¹⁰ = 4.22 × 10⁹ kg, which is 4.22 billion kg each second."],
      sense: "It is about the weight of a small mountain lake every second. The Sun has 2 × 10³⁰ kg, so in 10 billion years it loses less than a thousandth in this way.",
    },
    // The coasts of Africa and South America fit together like torn paper.
    "1mmvvg9": {
      idea: "so-much-for-each", level: 2,
      typed: [
        { value: 2000, why: "You divided kilometers by centimeters. One of them has to be changed before the two can meet.", mistake: "lost-unit", work: ["5,000 ÷ 2.5 = 2,000"] },
        { value: 2, why: "You took 1,000 cm for a kilometer. It has 1,000 meters, and each of them has 100 cm.", mistake: "lost-unit", work: ["5,000 × 1,000 = 5,000,000 cm", "5,000,000 ÷ 2.5 = 2 million"] },
        { value: 2e8, why: "That is the number of years. The question counts in millions of years.", mistake: "lost-unit", work: ["500,000,000 ÷ 2.5 = 200,000,000"] },
        { value: 1250, why: "You multiplied. But if the plates were faster, it would be a shorter time ago, so the 2.5 belongs below.", mistake: "upside-down", work: ["500 × 2.5 = 1,250"] },
      ],
      solution: ["A kilometer has 100,000 cm. So 5,000 km are 500,000,000 cm, or 500 million cm.", "Each year makes 2.5 cm. Ask how many years are needed for all of it.", "500 million ÷ 2.5 = 200 million years."],
      sense: "It falls into the age of the dinosaurs, and fossils of the same land animals are indeed found on both sides. Rocks from the sea floor give about 130 million years, so the plates were faster in the past.",
    },
    // We know the rules for water. Why is a rushing river still hard to predict?
    m2kj6v: {
      idea: "growing-errors", level: 1, options: [null, { mistake: "rules-or-effort" }, { mistake: "rules-or-effort" }],
      solution: ["The rules for water have been known since the 1840s, and every careful test agrees with them.", "But in rushing water a tiny difference at one place grows from moment to moment.", "No one can know the start without any error, and after a short time the error is as large as the whirls themselves.", "So the trouble is not in the rules. It is in following them to their results."],
      sense: "In smooth, slow water the differences do not grow, and there the same rules predict everything very well.",
    },
    // A website says: "Your star sign promises a hard week."
    awyh0k: {
      idea: "able-to-fail", level: 1, options: [{ mistake: "sounds-likely" }, null, { mistake: "counted-hits" }],
      solution: ["Ask what would have to happen for the claim to be wrong.", "A hard week? Then it was right. An easy week? Then you were well prepared, and it was right again.", "There are no other weeks. So nothing that could happen would count against it.", "A claim that fits everything says nothing about the week that is coming."],
      sense: "Compare it with \"your bus will be late on Tuesday\". That can be wrong, and so it says something.",
    },
  },
};
