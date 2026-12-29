/** The coach for "Physics and the other sciences". See README.md in the folder above. */
import { area, type Case, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import type { Random } from "../random";
import { capital, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "weight-decides", habit: "cause", name: "Let the weight decide",
    thinking: "The weight is the first number you hear about an atom, and the table was first put in order by weight. So it's natural to expect heavy atoms to be sluggish, and atoms of about the same weight to behave alike.",
    why: [
      "Argon and potassium weigh almost the same, 39.9 and 39.1. But argon sits in light bulbs and does nothing, while potassium catches fire when it touches water. If weight were in charge, they'd be twins.",
      "Lithium and cesium are much more alike, even though one weighs nineteen times as much as the other, because both have one loose outer electron. The weight sits deep inside, in the nucleus, and when atoms meet, it's their outsides that touch.",
    ],
    fix: "Ask how many electrons are in the outermost shell. Elements in the same column have the same number there, so they behave the same way.",
    always: "Look at the outermost shell, not the weight.",
  },
  {
    id: "only-by-trying", habit: "everyday", name: "Only trusted what's been tried",
    thinking: "It feels honest to trust only what somebody has held or tried out, and to leave everything else open. In daily life that's a healthy kind of caution.",
    why: [
      "In 1871 nobody had ever seen gallium, but Mendeleev used the hole in his table to say how heavy it would be and that it would melt easily. Four years later somebody found it, and it melts in a warm hand.",
      "Nobody has ever touched the Sun either, and yet we know what it's made of. A pattern that has passed many tests reaches farther than your hand can. We still try things out, but it helps to know what we expect to see.",
    ],
    fix: "Ask which pattern the case belongs to and what that pattern predicts. Then try it out.",
    always: "Ask what the pattern predicts, then test it.",
  },
  {
    id: "wire-picture", habit: "picture", name: "Pictured a nerve as a wire",
    thinking: "The signal is electrical, and everything electrical at home runs through wires. So it's easy to picture a nerve as a cable with electrons running through it, as quick as a light switch.",
    why: [
      "In a copper wire, a signal would get from your toe to your head in about a hundred-millionth of a second. In a real nerve it takes a couple of hundredths of a second at best, which is millions of times longer. So something very different must be going on.",
      "Think of a shot at the dentist's, too. It doesn't cut anything. It just keeps the gates in the wall of the nerve shut at one spot, and the nerve goes silent. So the work must be happening in the wall, not in a flow along the inside.",
    ],
    fix: "Picture a long row of small charged batteries. Each one gets set off by the one before it, and that takes a moment every time.",
    always: "In a nerve, charged atoms cross the wall, one spot after another.",
  },
  {
    id: "stuff-travels", habit: "names", name: "Thought the stuff makes the trip",
    thinking: "A letter has to be carried, and water has to flow through the whole pipe. So when a message arrives, it seems like something must have made the whole trip.",
    why: [
      "Watch a wave run around a stadium. In less than a minute it has gone all the way around, but everybody is still in the same seat.",
      "Or tip over the first domino in a long row. The last one falls even though the first never came near it, because what travels is the falling, not a domino.",
    ],
    fix: "Ask how far each piece moves. If it's only a little way, then what travels is a pattern.",
    always: "Ask what really travels: the stuff, or the pattern?",
  },
  {
    id: "enzyme-as-fuel", habit: "cause", name: "Took the enzyme for a fuel or a push",
    thinking: "Without the enzyme the reaction hardly goes at all, and with it the reaction races. So it looks as if the enzyme puts something in, like energy or a push in the right direction.",
    why: [
      "A fuel gets used up, but an enzyme doesn't. There's one in your blood that breaks up a harmful substance, and a single molecule of it can do that millions of times a second and still be the same molecule afterward. So the energy can't be coming from the enzyme.",
      "Think of a tunnel through a mountain. Cars get across much more easily, and in both directions. The tunnel doesn't push anyone or burn anything, it just saves them the climb.",
    ],
    fix: "Leave the two ends where they are and lower only the hill between them. What carries a molecule over the hill is still a knock from the jiggling of heat, and that works in both directions.",
    always: "An enzyme lowers the hill, but it doesn't push and it doesn't pay.",
  },
  {
    id: "speed-for-amount", habit: "change", name: "Mixed up how fast with how much",
    thinking: "When something goes faster, more seems to come out. After one minute that's even true, because more of it has happened by then. From there it's a short step to thinking that each piece gives more, too.",
    why: [
      "Empty a bottle through a narrow neck, and then empty the same bottle through a wide one. The wide neck is quicker, but you end up with just as much in the glass.",
      "It has to be that way. If the fast way down gave more energy than the slow way, you could go down the fast way, climb back up the slow way, and have some energy left over. Do that all day and you'd be getting energy out of nothing, which nobody has ever managed.",
    ],
    fix: "Keep two questions apart. The start and the end decide how much energy comes out, and the hill between them decides how fast it goes.",
    always: "The two ends set how much. The hill sets how fast.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Added where the steps multiply",
    thinking: "Buy twice as much and you pay twice as much, or walk twice as long and you get twice as far. So much in daily life works like that that it feels natural to add the same amount for every step.",
    why: [
      "Fold a sheet of paper. Each fold doubles the layers: 2, 4, 8, 16, 32. So after five folds you don't have 10 layers, you have 32, and you can count them.",
      "The same thing happens here. Each extra letter multiplies the number of words by four, each bit off the hill multiplies the speed, and in weather, even the toy kind, the error gets multiplied as the days go by.",
    ],
    fix: "Write down what one step does. If it says \"times\", then three steps are times, times, times.",
    always: "Ask whether each step adds or multiplies.",
  },
  {
    id: "one-match", habit: "part", name: "Let one match settle it",
    thinking: "You found a line in the right place, and in a jigsaw puzzle a piece that fits is usually the right piece. So one good match can feel like proof.",
    why: [
      "A star like the Sun has a strong dark line at 589 nanometers, and helium has one at 588, nearly the same place. But helium also has lines at 447, 502 and 668, and the star shows nothing there. The line at 589 belongs to sodium.",
      "If a phone number ends in 7, just like your friend's, that doesn't make it your friend's number. All the digits have to agree.",
    ],
    fix: "Go through the whole set of lines, one by one. You've found the element when all its strong lines are there.",
    always: "One line is a hint. The whole set is the proof.",
  },
  {
    id: "unseen-absent", habit: "limits", name: "Not seen, so not there",
    thinking: "If something is there, it should show. You look in the cupboard, you don't see any bread, and there isn't any. That works every day.",
    why: [
      "The surface of the Sun shows no helium lines, even though about a quarter of the Sun's weight is helium. The surface is just too cool for helium to show. In 1868 the hotter gas at the Sun's edge gave it away with a yellow line.",
      "Or look for a black cat in a dark room. You don't see anything, but that tells you more about the light than about the cat.",
    ],
    fix: "Before you say something is missing, ask whether you would have seen it if it were there.",
    always: "Ask first: if it were there, would it show?",
  },
  {
    id: "sounds-likely", habit: "everyday", name: "Went by what sounds right",
    thinking: "You asked yourself whether it sounds right and went with that. In daily life it's quick and it usually works, because you've seen so many similar cases.",
    why: [
      "It once sounded ridiculous that whole continents move, and for about fifty years most experts laughed at the idea. Then people measured the sea floor, and it turned out that they do move, by a few centimeters a year.",
      "It also sounds right that heavy things fall faster than light ones, until you drop a coin and a stone side by side and hear them land together. What sounds right is a good place to start, but you can't stop there.",
    ],
    fix: "Say what you'd expect. Then ask what has actually been measured, or what could be.",
    always: "Ask what was measured, not how it sounds.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers but put them together the other way around, multiplying instead of dividing, say, or swapping one number for the other. When the numbers or the units are unfamiliar, it's hard to feel that something is off.",
    why: [
      "Try it with apples. If 3 apples go into each bag, 12 apples fill 12 ÷ 3 = 4 bags. Multiplying would give you 36 bags, and you'd never believe that. Joules and seconds work the same way, but we don't have a feel for them yet.",
      "For words of 3 letters with 4 choices each, start counting: there are 4 for the first letter, and each of those can be followed by 4 more. That gives 4 × 4 × 4. The other way around, 3 × 3 × 3 × 3, would be words of four letters with three choices each.",
    ],
    fix: "Say the whole sentence with small numbers first. Then do the same thing with the real ones.",
    always: "Try it with small numbers, then do the same with the real ones.",
  },
  {
    id: "lost-unit", habit: "units", name: "Lost a unit on the way",
    thinking: "Your method was right, but one step between units slipped by: kilometers and centimeters, hours and seconds, or millions and billions. On paper, a number looks the same no matter what unit it's in.",
    why: [
      "5,000 divided by 2.5 is 2,000. But the 5,000 were kilometers and the 2.5 were centimeters, so that 2,000 doesn't mean anything yet. A kilometer is 100,000 centimeters, and that factor is the difference between ancient Rome and the dinosaurs.",
      "Or take a day. It isn't 24 seconds long, it's 24 × 60 × 60 = 86,400. Forget one 60, and a person gives off as much heat as three or four electric heaters.",
    ],
    fix: "Write the unit after every number, and get everything into the same units before you calculate.",
    always: "Same units first, then the math.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you need it. But it's a number from partway through, and it feels like the answer because it took some work to get there.",
    why: [
      "Suppose a star loses 4 billion kilograms every second, and the question is about a whole minute. The 4 billion is right, but a minute has sixty of those seconds, and they all count.",
      "Or take DNA. If 60 of every 100 letters are A or T, then 40 are left, but that's C and G together. If the question is about C alone, there's one more step.",
    ],
    fix: "Before you answer, say what your number is, with its unit. Then compare that with the last sentence of the question.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "rules-or-effort", habit: "cause", name: "Blamed the rules, luck or the people",
    thinking: "When something can't be predicted, it seems like something must be at fault: a law that doesn't quite hold, pure chance, or people who didn't work hard enough. In school, a wrong answer usually does come from something like that.",
    why: [
      "Take a case where we know the whole rule: tomorrow = 3.9 × today × (1 − today). Nothing is missing, there's no chance in it, and you can work it out yourself. Yet two starts that differ by 0.001 have nothing in common after two weeks.",
      "Or think of chess. The rules fit on one page and people have studied the game for centuries, but nobody can tell you how a game will end. The rules are fine. It's what follows from them that's hard to work out.",
    ],
    fix: "Keep two questions apart: is the rule right, and how far can we follow where it leads?",
    always: "Even a rule that's exactly right can be hard to follow to the end.",
  },
  {
    id: "counted-hits", habit: "part", name: "Counted hits, not possible misses",
    thinking: "You looked at how often the claim comes out right or wrong. That seems fair, and for a clear claim it's exactly the right thing to do.",
    why: [
      "Suppose I tell you that tomorrow it will either rain or not rain. I'll be right 365 days out of 365, and you still won't know whether to take an umbrella.",
      "A hit only counts if a miss was possible. \"Rain before noon\" can turn out wrong, and that's why it's worth something when it comes true.",
    ],
    fix: "Before you count anything, ask what result would show that the claim is wrong. If there isn't one, there's nothing to count.",
    always: "Ask first what would prove it wrong.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "One thing in the question stands out, so you worked with that. But something else quietly goes along with it, like the partner letter in DNA, another factor in the rule, or something that happens at the same time.",
    why: [
      "Some of the highest mountains rise by about 5 mm a year. If that were all, they'd grow 50 km in 10 million years. But none is even 9 km high, because rain and ice wear them down the whole time.",
      "In DNA, every A sits across from a T. If you count 30 A's in a hundred letters, there are 30 T's as well, whether anyone mentions them or not.",
    ],
    fix: "Before you calculate, list everything that's going on. At the end, check off each item.",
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
        ["Fluorine and chlorine", "both grab an electron from a metal as soon as they can", "Bromine", "Grab an electron from a metal too", "one electron short of a full shell"],
        ["Helium and neon", "hardly react with anything", "Argon", "Hardly react with anything either", "a full outermost shell"],
        ["Magnesium and calcium", "both give away two electrons when they combine with oxygen", "Strontium", "Give away two electrons as well", "two outer electrons"],
        ["Carbon and silicon", "both like to bond with four neighbors", "Germanium", "Bond with four neighbors as well", "four outer electrons"],
        ["Lithium and sodium", "both fizz in water", "Potassium", "Fizz in water too, and even more wildly", "one loosely held outer electron"],
      ] as const);
      return {
        question: `${two} ${does}. ${next} is just below them in the table and much heavier. What would you expect it to do?`,
        right: [right, `It's in the same column, so its outside is built the same way: ${same}.`],
        wrong: [
          ["Something quite different, because it's much heavier", "The extra weight is in the nucleus and the full inner shells, and neither of those touches another atom.", "weight-decides"],
          ["Nobody could say without trying it", "Trying it is the final test. But the column tells you what to expect, and it's right far more often than not.", "only-by-trying"],
        ],
        solution: ["Elements in the same column have their outermost shell filled in the same way.", `Here that means ${same}.`, `Other atoms only meet the outermost shell, so ${next.toLowerCase()} should behave the same way.`],
        sense: "That's how Mendeleev could describe elements nobody had found yet.",
        because: "When two atoms meet, only their outer electrons touch, and what never touches can't make a difference.",
      };
    },
    (r) => {
      const [one, twin, left, right] = r.pick(COLUMNS), last = (s: string) => s.split(", ").at(-1)!, count = Number(last(one[1])), other = r.shuffle([left, right]);
      return {
        question: `The electrons of ${one[0].toLowerCase()} fill its shells like this, from the inside out: ${one[1]}. Which of these elements behaves most like it?`,
        right: [`${twin[0]}, with ${twin[1]}`, `Its outermost shell also holds ${count} ${count === 1 ? "electron" : "electrons"}. The full shells underneath make little difference.`],
        wrong: other.map((o) => [`${o[0]}, with ${o[1]}`, `It's close in weight, but it has ${last(o[1])} outer ${last(o[1]) === "1" ? "electron" : "electrons"} instead of ${count}, so it behaves quite differently.`, "weight-decides"]),
        solution: [`Look at just the last number: ${one[0].toLowerCase()} has ${count} in its outermost shell.`, `${twin[0]} has ${count} there too, one shell farther out.`, "The same outside means the same behavior."],
        sense: `They're in the same column of the table, with ${one[0].toLowerCase()} right above ${twin[0].toLowerCase()}.`,
        because: "Cover every number except the last one with your hand. What's left is what a neighboring atom gets to see.",
      };
    },
  ],
  2: [
    (r) => {
      const [quiet, a, wild, b] = r.pick([["argon", 39.9, "potassium", 39.1], ["krypton", 83.8, "rubidium", 85.5], ["xenon", 131.3, "cesium", 132.9]] as const);
      return {
        question: `If a hydrogen atom, the lightest one, weighs 1, then an atom of ${quiet} weighs ${a} and one of ${wild} ${b}, almost the same. Yet ${quiet} hardly reacts with anything, and ${wild} bursts into flame in water. Why?`,
        right: [`${capital(wild)} has one more electron, and it sits alone in a new shell`, `${capital(quiet)} has a full outermost shell. The next electron has to start a new one, farther out, where it's held loosely.`],
        wrong: [
          ["The small difference in weight changes everything", "Even atoms of the same element can differ in weight by more than that, and they behave alike.", "weight-decides"],
          ["Every element has its own nature, and you can only try it and see", "There is a pattern: all the elements in a column have the same kind of outside. That's what makes the table useful.", "only-by-trying"],
        ],
        solution: [`${capital(quiet)} comes just before ${wild} in the table, so ${wild} has exactly one more electron.`, `The outermost shell of ${quiet} is full, and a full shell doesn't easily give or take electrons.`, `The extra electron of ${wild} has to start a new shell, where it's alone and far out, so it's easily lost.`, "That loose electron is what makes it so wild in water."],
        sense: "You get the same jump from neon to sodium, and from helium to lithium.",
        because: `Take that one electron away from ${wild}, and what's left is as quiet as ${quiet}. That's the form of ${wild} you find in salts.`,
      };
    },
    (r) => {
      const [above, below, found, year, guess, real] = r.pick([["aluminum", "indium", "gallium", 1875, 68, 69.7], ["silicon", "tin", "germanium", 1886, 72, 72.6]] as const);
      return {
        question: `In 1871 there was a hole in Mendeleev's table between ${above} above and ${below} below. He wrote down how the missing element would react with oxygen and acids. In ${year} somebody found the element, named it ${found}, and he'd been right. How could he know?`,
        right: [`From ${above} and ${below}, because behavior repeats down a column`, "Elements in the same column have the same number of outer electrons. He didn't know that was the reason, but he'd seen the pattern."],
        wrong: [
          ["From the elements just before and after it, which are closest in weight", "Those helped him guess the weight. But elements of nearly the same weight can behave very differently.", "weight-decides"],
          ["Somebody must have tried it out before", "Nobody had ever seen it. The pattern alone told him, and that's why people were so impressed.", "only-by-trying"],
        ],
        solution: ["Elements in the same column behave alike.", `This hole had ${above} above it and ${below} below it, and chemists knew both of them well.`, `So the element in between should behave like them, about halfway between the two.`],
        sense: `He also said its atom would weigh ${guess} times as much as a hydrogen atom. It turned out to be ${real}.`,
        because: "With a known element above and another one below, you can fill in the gap, just as you'd read a missing number off a smooth graph.",
      };
    },
    (r) => {
      const [story, right, why] = r.pick([
        ["Heavy hydrogen has an extra neutron in its nucleus and weighs twice as much as ordinary hydrogen. What happens when you light it in air?", "It burns to water, like ordinary hydrogen", "Like all hydrogen, it has one electron, so it combines with oxygen in the same way."],
        ["Some carbon atoms have an extra neutron in the nucleus. If you give a plant carbon dioxide made with them, what does the plant do with it?", "It builds sugar from it, as it always does", "These atoms have the same six electrons as other carbon atoms, and only the electrons matter here."],
        ["The gland in your neck collects iodine from your food. A doctor gives a patient iodine atoms with more neutrons than usual, which makes them radioactive. What does the gland do with them?", "It collects them like ordinary iodine", "The gland works by chemistry, and chemistry only meets the electrons, which are the same."],
      ] as const);
      return {
        question: story,
        right: [right, why],
        wrong: [
          ["Nothing, because these atoms are too heavy to react", "The extra weight is just a neutron or a few in the nucleus. The electrons outside hardly notice.", "weight-decides"],
          ["What the next heavier element in the table would do", "The next element has one more proton and so one more electron. A neutron only adds weight.", "weight-decides"],
        ],
        solution: ["A neutron has no charge, so an extra one doesn't bring an extra electron with it.", "That means the shells are the same as in the ordinary atom.", "The same outer electrons give the same chemistry, even though the atom is heavier."],
        sense: "That's why marked atoms like these are so good for following a substance through a plant or a body.",
        because: "If extra neutrons changed the chemistry, nature would have sorted heavy and light atoms apart long ago. Instead we find them mixed in nearly the same proportions almost everywhere.",
      };
    },
  ],
  3: [
    (r) => r.pick<Case>([
      {
        question: "Sodium fizzes in water, potassium catches fire, and cesium explodes. All three have one outer electron. Why does it get wilder as you go down the column?",
        right: ["The outer electron is farther out each time, so it's easier to lose", "With each step down there's one more full shell in between. It keeps the electron at a distance and hides part of the pull."],
        wrong: [
          ["The atoms are heavier each time, so they hit the water harder", "Drop a heavy lump of gold into water and nothing happens. What counts is how easily the outer electron leaves.", "weight-decides"],
          ["The heavier ones have more outer electrons to give away", "They all have just one. The extra electrons fill the shells underneath and stay there.", "weight-decides"],
        ],
        solution: ["Sodium has the shells 2, 8, 1. Potassium has 2, 8, 8, 1, and cesium has two more full shells than potassium.", "So the lone outer electron sits farther and farther out.", "The pull of the nucleus is weaker out there, and the full shells in between hide part of it.", "So the electron comes off more and more easily, and the reaction gets wilder."],
        sense: "Measurements agree: it takes 5.1 eV to pull that electron off sodium, 4.3 eV off potassium and only 3.9 eV off cesium.",
        because: "Go up the column instead, to lithium, and the electron sits closer in. Lithium is indeed the tamest of the family.",
      },
      {
        question: "Chlorine, bromine and iodine are each one electron short of a full shell. Chlorine is a poison gas, bromine burns your skin, and iodine is mild enough to put on a cut. Why do they get milder down the column?",
        right: ["The empty place is farther from the nucleus each time", "It's the nucleus that pulls the missing electron in, and the farther out the empty place is, the weaker that pull gets."],
        wrong: [
          ["Heavier atoms are slower and can't reach the other atoms", "They run into other atoms all the time. What differs is how strongly they pull once they're there.", "weight-decides"],
          ["The heavier ones are missing more than one electron", "Every one of them is missing exactly one. That's why they're in the same column.", "weight-decides"],
        ],
        solution: ["All three are one electron short of a full outermost shell.", "In chlorine that's the third shell. In iodine it's the fifth, much farther out.", "Farther out, the pull of the nucleus is weaker, and there are more full shells in between.", "So the pull on an extra electron gets weaker from chlorine to iodine."],
        sense: "Measurements agree: when an atom catches the missing electron, it gives off 3.6 eV if it's chlorine, 3.4 eV if it's bromine and 3.1 eV if it's iodine.",
        because: "The metals on the other side of the table do the opposite. They want to lose an electron, so there it's the lower ones that are wild.",
      },
    ]),
    (r) => {
      const [metal, wild, calm, where, count] = r.pick([
        ["sodium", "A lump of sodium metal fizzes wildly in water", "Table salt is made of sodium and chlorine, but it just dissolves quietly", "salt", 1],
        ["calcium", "Calcium metal bubbles in water and slowly disappears", "Chalk contains calcium too, but it can lie in water for years", "chalk", 2],
        ["magnesium", "Magnesium metal burns with a blinding white light", "The white powder climbers rub on their hands contains magnesium too, but it doesn't burn", "the powder", 2],
      ] as const);
      return {
        question: `${wild}. ${calm}. How can the same element be so different?`,
        right: [`In ${where}, each ${metal} atom has already given away its ${count === 1 ? "outer electron" : "two outer electrons"}`, "What's left has a full outermost shell, so it's as quiet as the nearest element that hardly reacts at all."],
        wrong: [
          [`Together with the other atoms, the ${metal} is too heavy to react`, "Joining other atoms doesn't make an atom heavier. What has changed is its outside, and that changes how it behaves.", "weight-decides"],
          ["There's no reason. Every substance has its own nature, and you have to try each one", "There is a reason, and you could have predicted it: look at who has the outer electrons now.", "only-by-trying"],
        ],
        solution: [`A ${metal} atom has ${count === 1 ? "one loosely held outer electron" : "two loosely held outer electrons"}. In the metal, ${count === 1 ? "it's" : "they're"} still there to be given away, and that's what reacts.`, `In ${where}, the partner atoms have already taken ${count === 1 ? "it" : "them"}.`, "What remains is an ion with a full outermost shell.", "A full shell doesn't easily give or take electrons, so nothing dramatic happens anymore."],
        sense: "The wild part was giving the electrons away, and that happened long before the stuff came into your house.",
        because: `To turn ${where} back into the metal, you have to force the electrons back on, for example with a strong electric current. So that's where the difference is.`,
      };
    },
    (r) => {
      const full = r.pick([10, 18, 36, 54]), step = r.pick([1, -1, 2] as const), n = full + step;
      const [text, why, line] = ({
        1: ["It gives one electron away easily", `Number ${full} has a full shell, so there's one electron left over. It sits alone in a new shell.`, `One electron more than ${full} has to start a new shell, and it's alone there.`],
        [-1]: ["It eagerly takes one electron from others", `Number ${full} has a full shell, and this one is a single electron short of that.`, `One electron fewer than ${full} leaves one empty place in the outermost shell.`],
        2: ["It gives two electrons away", `Number ${full} has a full shell, so there are two electrons left over in a new one.`, `Two electrons more than ${full} start a new shell together.`],
      } as const)[step];
      return {
        question: `An atom of element number 10 has 10 electrons, and so on. Elements number 2, 10, 18, 36 and 54 hardly react with anything, because their outermost shell is full. What would you expect of element number ${n}?`,
        right: [text, why],
        wrong: [
          [`It hardly reacts, like number ${full}, because it weighs nearly the same`, "The weight is nearly the same, but the outside isn't, and only the outside meets other atoms.", "weight-decides"],
          ["You can't tell from a number alone", "The number tells you how many electrons there are. Together with the list of full shells, that shows you what the outside looks like.", "only-by-trying"],
        ],
        solution: [`The nearest full shell in the list is at ${full}.`, line, `So we expect this: ${text.charAt(0).toLowerCase()}${text.slice(1)}.`],
        sense: `Number ${n} is ${({ 11: "sodium", 19: "potassium", 37: "rubidium", 55: "cesium", 9: "fluorine", 17: "chlorine", 35: "bromine", 53: "iodine", 12: "magnesium", 20: "calcium", 38: "strontium", 56: "barium" } as Record<number, string>)[n]}, and that's exactly what it does.`,
        because: `Take the same step from 10, 18, 36 or 54, and you always land in the same column of the table.`,
      };
    },
  ],
};

interface Steady { does: string; did: string; each: readonly number[]; many: readonly number[]; unit: string; words: string; one: string; ones: string; rate: string; ask: string; sense: string }
const STEADY: Steady[] = [
  { does: "A plate of the Earth's skin moves", did: "A plate of the Earth's skin has moved", each: [2, 2.5, 3, 4, 5, 6, 8], many: [20, 30, 40, 50, 80, 100, 200], unit: "cm", words: "centimeters", one: "year", ones: "years", rate: "cm a year", ask: "How many centimeters is that each year?", sense: "Plates move about as fast as your fingernails grow." },
  { does: "A glacier creeps", did: "A glacier has crept", each: [0.2, 0.3, 0.5, 0.8, 2], many: [30, 50, 60, 80, 90, 100], unit: "m", words: "meters", one: "day", ones: "days", rate: "m a day", ask: "How many meters is that each day?", sense: "You can't see it move, but poles set up on the ice show it within days." },
  { does: "A lamp gives off", did: "A lamp has given off", each: [5, 8, 12, 20, 40, 60], many: [20, 30, 50, 80, 90, 120, 200], unit: "J", words: "joules", one: "second", ones: "seconds", rate: "W", ask: "How many watts is that?", sense: "One watt is one joule per second." },
  { does: "The Moon moves away from the Earth by", did: "The Moon has moved away from the Earth by", each: [3.8], many: [10, 20, 25, 50, 80, 100, 200, 300], unit: "cm", words: "centimeters", one: "year", ones: "years", rate: "cm a year", ask: "How many centimeters is that each year?", sense: "We can actually measure this, with flashes of light that bounce back from mirrors on the Moon." },
  { does: "A dripstone in a cave grows by", did: "A dripstone in a cave has grown by", each: [5, 8, 12, 15, 20], many: [4, 6, 10, 15, 20, 30, 40], unit: "mm", words: "millimeters", one: "century", ones: "centuries", rate: "mm a century", ask: "How many millimeters is that each century?", sense: "That's slow. Touch the tip once and you can break off centuries of growth." },
  { does: "Mud on the floor of the deep sea piles up by", did: "Mud on the floor of the deep sea has piled up by", each: [2, 3, 5, 8, 15], many: [20, 30, 50, 60, 100, 200], unit: "mm", words: "millimeters", one: "thousand years", ones: "thousand years", rate: "mm in a thousand years", ask: "How many millimeters is that in each thousand years?", sense: "So a meter or so of mud can hold the history of a whole ice age." },
];

/** Joules of food energy a day. */
const EATERS = [["A mouse", [4e4, 5e4, 6e4]], ["A house cat", [1e6, 1.2e6, 1.4e6]], ["A large dog", [4e6, 5e6, 6e6]], ["A small child", [5e6, 6e6, 7e6]], ["An adult who sits all day", [8e6, 9e6]], ["A farm worker", [1.4e7, 1.6e7, 1.8e7]], ["A cyclist in a long race", [2.2e7, 2.5e7]], ["A horse", [7e7, 8e7, 9e7]], ["An elephant", [2e8, 2.5e8]]] as const;
const DEVICES = [["An electric heater", [1000, 1500, 2000]], ["A television", [80, 100, 120]], ["A desktop computer", [150, 200, 250]], ["A slow cooker", [160, 220, 300]], ["A class of 20 people", [2300, 2400]]] as const;
/** Power in watts and mass in kilograms of some stars. */
const STARS = [["The Sun", 3.8e26, 2e30], ["The star Sirius", 9.6e27, 4.1e30], ["The star Vega", 1.5e28, 4.2e30], ["The star Alpha Centauri A", 5.8e26, 2.2e30], ["The star Procyon", 2.7e27, 3e30], ["The star Altair", 4.1e27, 3.6e30], ["The star Tau Ceti", 1.9e26, 1.6e30], ["The star Epsilon Eridani", 1.3e26, 1.6e30]] as const;
const C2 = 9e16;
const heatTalk = (w: number) => (w < 2 ? "That's hardly enough for a tiny night light." : w < 40 ? "That's about as much as a modern lamp." : w < 150 ? "That's in the range of an old-fashioned light bulb." : w < 400 ? "That's like a few old-fashioned light bulbs together." : "For comparison, an electric heater for a room gives off 1,000 to 2,000 W.");

const makeRates = (r: Random, level: Level): Made | null => {
  if (level === 1) {
    const s = r.pick(STEADY), each = r.pick(s.each), n = r.pick(s.many), total = round(each * n, 6), kind = r.pick(s.each.length > 1 ? (["total", "count", "each"] as const) : (["total", "count"] as const));
    if (kind === "total") return {
      question: `${s.does} ${num(each)} ${s.words} each ${s.one}. How many ${s.words} is that in ${n} ${s.ones}?`,
      right: { value: total, why: `Each ${s.one} adds ${num(each)}, and there are ${n} of them: ${num(each)} × ${n} = ${num(total)}.` },
      wrong: [
        { value: n / each, why: `You divided. But with every ${s.one} that passes, you get more ${s.words}.`, mistake: "upside-down", work: [`${n} ÷ ${num(each)} = ${num(n / each)}`] },
        { value: each / n, why: `You divided, so ${n} ${s.ones} would add up to less than a single one.`, mistake: "upside-down", work: [`${num(each)} ÷ ${n} = ${num(each / n)}`] },
        { value: each, why: `That's the amount for one ${s.one}. The question is about ${n} ${s.ones}.`, mistake: "stopped-early" },
      ],
      typed: { unit: s.unit, hint: `How many ${s.words} do you have after just 2 ${s.ones}?` },
      solution: [`Every ${s.one} adds the same ${num(each)} ${s.unit}.`, `You know how many there are, ${n}, so multiply: ${num(each)} × ${n} = ${num(total)} ${s.unit}.`],
      sense: s.sense,
      proof: () => addUp(each, n),
    };
    if (kind === "count") return {
      question: `${s.does} ${num(each)} ${s.words} each ${s.one}. ${s.ones === "thousand years" ? "How many thousand years" : `How many ${s.ones}`} does it take to add up to ${num(total)} ${s.words}?`,
      right: { value: n, why: `Ask how many times ${num(each)} fits into ${num(total)}: ${num(total)} ÷ ${num(each)} = ${n}.` },
      wrong: [
        { value: total * each, why: `You multiplied. But the faster it goes, the less time it needs, so you have to divide by the ${num(each)}.`, mistake: "upside-down", work: [`${num(total)} × ${num(each)} = ${num(total * each)}`] },
        { value: each / total, why: `You divided the wrong way around. You want to know how many times ${num(each)} fits into ${num(total)}.`, mistake: "upside-down", work: [`${num(each)} ÷ ${num(total)} = ${num(each / total)}`] },
      ],
      typed: { unit: s.ones, hint: `How many times does ${num(each)} fit into ${num(total)}?` },
      solution: [`Each ${s.one} adds ${num(each)} ${s.unit}.`, `You want to know how many of them it takes, so divide: ${num(total)} ÷ ${num(each)} = ${n} ${s.ones}.`],
      sense: `To check, multiply back: ${n} × ${num(each)} is ${num(total)} again.`,
      proof: () => howOften(total, each),
    };
    return {
      question: `${s.did} ${num(total)} ${s.words} in ${n} ${s.ones}, always at the same rate. ${s.ask}`,
      right: { value: each, why: `Share the ${num(total)} evenly among the ${n}: ${num(total)} ÷ ${n} = ${num(each)}.` },
      wrong: [
        { value: total * n, why: `You multiplied. But one ${s.one} can't bring more than all ${n} together.`, mistake: "upside-down", work: [`${num(total)} × ${n} = ${num(total * n)}`] },
        { value: n / total, why: "You divided the wrong way around. What you're sharing out goes on top.", mistake: "upside-down", work: [`${n} ÷ ${num(total)} = ${num(n / total)}`] },
        { value: total, why: `That's the total for all ${n} ${s.ones}. The question is about just one.`, mistake: "stopped-early" },
      ],
      typed: { unit: s.rate, hint: `Share ${num(total)} evenly among ${n}.` },
      solution: [`In ${n} ${s.ones} it was ${num(total)} ${s.unit} altogether.`, `For one ${s.one}, share that out evenly: ${num(total)} ÷ ${n} = ${num(each)}.`],
      sense: s.sense,
      proof: () => solve((x) => addUp(x, n) - total, 0, total + 1),
    };
  }
  if (level === 2) return oneOf(r, [
    () => {
      const [who, all] = r.pick(EATERS), E = r.pick(all), W = E / 86400;
      return {
        question: `${who} takes in food worth about ${large(E)} joules a day, and nearly all of it ends up as heat. How many watts is that?`,
        right: { value: W, why: `A day has 24 × 60 × 60 = 86,400 seconds, and ${large(E)} ÷ 86,400 = ${num(W)} joules per second.` },
        wrong: [
          { value: E / 24, why: "That's how many joules there are in each hour. A watt is a joule per second.", mistake: "lost-unit", work: [`${large(E)} ÷ 24 = ${num(E / 24)}`] },
          { value: E / 1440, why: "That's how many joules there are in each minute. You still have to divide by one more 60.", mistake: "lost-unit", work: ["24 × 60 = 1,440", `${large(E)} ÷ 1,440 = ${num(E / 1440)}`] },
          { value: E / 3600, why: "You divided by the seconds in one hour, but the energy is spread over a whole day.", mistake: "lost-unit", work: [`${large(E)} ÷ 3,600 = ${num(E / 3600)}`] },
          { value: E * 86400, why: "You multiplied. But one second can't get more than the whole day.", mistake: "upside-down", work: [`${large(E)} × 86,400 = ${num(E * 86400)}`] },
        ],
        typed: { unit: "W", hint: "How many seconds are in a day? A watt is one joule in each of them." },
        solution: ["Watts are joules per second, so first turn the day into seconds: 24 × 60 × 60 = 86,400.", `Then share the energy evenly among them: ${large(E)} ÷ 86,400 = ${num(W)}.`, `So it's ${num(W)} joules per second, which is ${num(W)} W.`],
        sense: heatTalk(W),
        proof: () => solve((w) => addUp(addUp(addUp(w, 60), 60), 24) - E, 0, 1e5),
      };
    },
    () => {
      const [what, all] = r.pick(DEVICES), P = r.pick(all), H = r.pick([2, 3, 4, 5, 6, 8, 10, 12]), M = (P * H * 3600) / 1e6;
      return {
        question: `${what} gives off ${num(P)} W. How many million joules is that in ${H} hours?`,
        right: { value: M, why: `${H} hours is ${num(H * 3600)} seconds, and ${num(P)} × ${num(H * 3600)} = ${num(M)} million joules.` },
        wrong: [
          { value: (P * H) / 1e6, why: "You multiplied by the hours. But watts are joules per second, and an hour has 3,600 seconds.", mistake: "lost-unit", work: [`${num(P)} × ${H} = ${num(P * H)} J, or ${num((P * H) / 1e6)} million J`] },
          { value: (P * H * 60) / 1e6, why: "You turned the hours into minutes and stopped there. Each minute has 60 seconds.", mistake: "lost-unit", work: [`${H} × 60 = ${H * 60}`, `${num(P)} × ${H * 60} = ${num(P * H * 60)} J, or ${num((P * H * 60) / 1e6)} million J`] },
          { value: (P * 3600) / 1e6, why: `That's the energy for a single hour. This goes on for ${H} hours.`, mistake: "stopped-early", work: [`${num(P)} × 3,600 = ${num(P * 3600)} J, or ${num((P * 3600) / 1e6)} million J`] },
        ],
        typed: { unit: "million J", hint: `How many seconds are in ${H} hours? Each of them brings ${num(P)} J.` },
        solution: [`${num(P)} W means ${num(P)} joules every second.`, `${H} hours is ${H} × 3,600 = ${num(H * 3600)} seconds.`, `${num(P)} × ${num(H * 3600)} = ${num(P * H * 3600)} J, which is ${num(M)} million joules.`],
        sense: "To get a feel for it, a candy bar holds about 1 million joules.",
        proof: () => addUp(addUp(addUp(P, 60), 60), H) / 1e6,
      };
    },
    () => {
      const spot = r.chance(0.5), r1 = r.pick(spot ? [5, 6, 7, 8, 9, 10] : [2, 2.5, 3, 4, 5]), D = r.pick(spot ? [200, 300, 500, 600, 800, 1200, 2400] : [1000, 1500, 2000, 3000, 4000, 6000]), T = D / (10 * r1);
      return {
        question: spot ? `Deep under a plate there's a hot spot. It builds one volcano after another while the plate creeps along above it at ${num(r1)} cm a year. One old volcano is now ${num(D)} km away from the hot spot. How many million years ago was it built?`
          : `Two pieces of land are ${num(D)} km apart today and moving away from each other by ${num(r1)} cm a year. If they've always moved like that, how many million years ago did they separate?`,
        right: { value: T, why: `${num(D)} km is ${num(D / 10)} million cm, and ${num(D / 10)} million ÷ ${num(r1)} = ${num(T)} million years.` },
        wrong: [
          { value: D / r1, why: "You divided kilometers by centimeters. Turn one into the other before you divide.", mistake: "lost-unit", work: [`${num(D)} ÷ ${num(r1)} = ${num(D / r1)}`] },
          { value: D / (1000 * r1), why: "You used 1,000 cm for a kilometer. It has 1,000 meters, and each of those has 100 cm.", mistake: "lost-unit", work: [`${num(D)} × 1,000 = ${num(D * 1000)} cm`, `${num(D * 1000)} ÷ ${num(r1)} = ${num((D * 1000) / r1)} years, or ${num(D / (1000 * r1))} million`] },
          { value: T * 1e6, why: "That's the number of years. The question asks for millions of years.", mistake: "lost-unit", work: [`${num(D * 1e5)} ÷ ${num(r1)} = ${num(T * 1e6)}`] },
          { value: (D * r1) / 10, why: "You multiplied. But the faster they move, the less time it took.", mistake: "upside-down", work: [`${num(D / 10)} × ${num(r1)} = ${num((D * r1) / 10)}`] },
        ],
        typed: { unit: "million years", hint: "A kilometer is 100,000 cm. How many centimeters is that altogether, and how many go by each year?" },
        solution: [`A kilometer has 100,000 cm, so ${num(D)} km is ${num(D / 10)} million cm.`, `Each year adds ${num(r1)} cm, so ask how many years it takes: ${num(D / 10)} million ÷ ${num(r1)}.`, `That's ${num(T)} million years.`],
        sense: "A handy rule to remember: 1 cm a year is 10 km in a million years.",
        proof: () => howOften(D * 1000, r1 * 100) / 100,
      };
    },
  ]);
  return oneOf(r, [
    () => {
      const [star, P, mass] = r.pick(STARS), [span, T] = r.pick([["minute", 60], ["hour", 3600], ["day", 86400]] as const), each = P / C2 / 1e9, M = each * T;
      if (M > 9e5) return null;
      return {
        question: `${star} sends out ${num(P)} joules every second. By E = m c², that energy has a mass, and c² is 9 × 10¹⁶. How many billion kilograms does it lose in one ${span}?`,
        right: { value: M, why: `Each second takes away ${num(P)} ÷ (9 × 10¹⁶) = ${num(each)} billion kg, and one ${span} has ${num(T)} seconds.` },
        wrong: [
          { value: each, why: `That's the loss in one second. The question asks for one ${span}.`, mistake: "stopped-early", work: [`${num(P)} ÷ (9 × 10¹⁶) = ${num(each * 1e9)} kg`] },
          { value: M * 1000, why: "A factor of 1,000 got lost somewhere. A billion is 10⁹, not 10⁶.", mistake: "lost-unit", work: [`${num(each * 1e9)} kg taken as ${num(each * 1000, 4)} billion kg`, `${num(each * 1000, 4)} × ${num(T)} = ${num(M * 1000)}`] },
          { value: each / T, why: `You divided by the ${num(T)} seconds. But more time should make the loss bigger.`, mistake: "upside-down", work: [`${num(each)} ÷ ${num(T)} = ${num(each / T)}`] },
        ],
        typed: { unit: "billion kg", hint: `Start with one second: divide the digits, then subtract the exponents. After that, count the seconds in one ${span}.` },
        solution: [
          "E = m c² works like a price: each kilogram that disappears gives 9 × 10¹⁶ J. So ask how many times that fits into the energy of one second.",
          `${num(P)} ÷ (9 × 10¹⁶) = ${num(each * 1e9, 4)} kg, which is ${num(each, 4)} billion kg every second.`,
          `One ${span} has ${num(T)} seconds, and ${num(each, 4)} × ${num(T)} = ${num(M)} billion kg.`,
        ],
        sense: `It sounds like a lot. But the star has about ${num(mass)} kg, so it's a tiny loss even over many millions of years.`,
        proof: () => solve((m) => m * 1e9 * C2 - addUp(P, T), 0, 1e8),
      };
    },
    () => {
      const light = r.pick([0.7, 1.4, 2.1, 2.8, 3.5, 4.2, 5.6, 6.3, 7, 14, 21, 28, 35, 42, 105]), H = light / 0.007;
      return {
        question: `A star shines by turning hydrogen into helium, and 0.7% of the mass of the hydrogen leaves as light. A star loses ${num(light)} billion kg every second this way. How many billion kg of hydrogen does it turn into helium each second?`,
        right: { value: H, why: `Out of every kilogram of hydrogen, 0.007 kg becomes light. So it takes ${num(light)} ÷ 0.007 = ${num(H)} billion kg.` },
        wrong: [
          { value: light * 0.007, why: "You took 0.7% of the light. But the light is the small part, and the hydrogen is the whole.", mistake: "upside-down", work: [`${num(light)} × 0.007 = ${num(light * 0.007)}`] },
          { value: light / 0.7, why: "0.7% isn't 0.7. It's 0.7 of a hundredth, so 0.007.", mistake: "lost-unit", work: [`${num(light)} ÷ 0.7 = ${num(light / 0.7)}`] },
          { value: light / 0.07, why: "0.7% is 0.007. You lost one zero.", mistake: "lost-unit", work: [`${num(light)} ÷ 0.07 = ${num(light / 0.07)}`] },
        ],
        typed: { unit: "billion kg", hint: "Start with one kilogram of hydrogen. How much of it leaves as light?" },
        solution: ["0.7% means 0.7 out of every 100, so out of 1 kg of hydrogen, 0.007 kg leaves as light.", `Now ask how many of those kilograms it takes to make ${num(light)} billion kg of light.`, `${num(light)} ÷ 0.007 = ${num(H)} billion kg of hydrogen every second.`],
        sense: "It has to be far more than what leaves as light, because nearly everything stays behind as helium.",
        proof: () => solve((h) => h - h * 0.993 - light, 0, 1e6),
      };
    },
    () => {
      const [star, P, M] = r.pick(STARS), [fuel, q] = r.pick([["coal", 3e7], ["dry wood", 1.6e7], ["gasoline", 4.5e7]] as const), E = M * q, s = E / P, T = s / 3.15e7;
      return {
        question: `${star} has a mass of ${num(M)} kg and sends out ${num(P)} J every second. Suppose it were made of ${fuel}, which gives ${num(q)} J per kilogram when it burns. How many years could it shine? A year has 3.15 × 10⁷ seconds.`,
        right: { value: T, why: `All the fuel together holds ${num(E)} J. That lasts ${num(s)} seconds, or ${num(T)} years.` },
        wrong: [
          { value: s, why: "That's the time in seconds. The question asks for years.", mistake: "stopped-early", work: [`${num(E)} ÷ (${num(P)}) = ${num(s)}`] },
          { value: s / 86400, why: "You divided by the seconds in a day, so this is the number of days.", mistake: "lost-unit", work: [`${num(s)} ÷ 86,400 = ${num(s / 86400)}`] },
          { value: 1 / T, why: "You did the last division the wrong way around. More fuel should make it last longer.", mistake: "upside-down", work: [`${num(P * 3.15e7)} J a year ÷ (${num(E)} J) = ${num(1 / T)}`] },
        ],
        typed: { unit: "years", hint: "First find the energy of all the fuel together. Then ask how many seconds it lasts, and turn that into years." },
        solution: [
          `Each kilogram gives ${num(q)} J, and there are ${num(M)} of them, so together that's ${num(E)} J.`,
          `Every second uses up ${num(P)} J, so it lasts ${num(E)} ÷ (${num(P)}) = ${num(s)} seconds.`,
          `In years, that's ${num(s)} ÷ (3.15 × 10⁷) = ${num(T)}.`,
        ],
        sense: "The oldest rocks on Earth are about 4 billion years old. So stars like the Sun can't be ordinary fires.",
        proof: () => solve((y) => addUp(P * 3.15e7, y) - E, 0, 1e5),
      };
    },
    () => {
      const up = r.pick([4, 5, 6, 7, 8, 10]), down = r.pick([1, 2, 3, 4, 5, 6]), T = r.pick([0.5, 1, 1.5, 2, 3]), h = (up - down) * T;
      if (down >= up || h > 8.5) return null;
      return {
        question: `Two plates collide, and flat land at sea level begins to rise by ${up} mm a year. At the same time, rain and ice wear ${num(down)} mm a year off the top. How many kilometers high is it after ${num(T)} million years?`,
        right: { value: h, why: `Each year it gains ${up} − ${down} = ${up - down} mm, and 1 mm a year adds up to 1 km in a million years.` },
        wrong: [
          { value: up * T, why: `You counted only the rising. Rain and ice take ${down} mm of it away again each year.`, mistake: "one-part-only", work: [`${up} × ${num(T)} = ${num(up * T)} km`] },
          { value: (up + down) * T, why: "You added the two. But what the rain and ice take away makes the mountain lower.", mistake: "upside-down", work: [`${up} + ${down} = ${up + down} mm a year`, `${up + down} × ${num(T)} = ${num((up + down) * T)} km`] },
          { value: h * 1000, why: "That's the height in meters. The question asks for kilometers.", mistake: "lost-unit", work: [`${up - down} × ${num(T)} × 1,000 = ${num(h * 1000)}`] },
        ],
        typed: { unit: "km", hint: "How much is left over in one year? And how many kilometers is a million millimeters?" },
        solution: [`Each year the land gains ${up} mm and loses ${down} mm, which leaves ${up - down} mm.`, "A million millimeters is 1,000 m, or 1 km. So 1 mm a year adds up to 1 km in a million years.", `${up - down} × ${num(T)} = ${num(h)} km.`],
        sense: h > 5 ? "Only a few mountain ranges on Earth are that high." : "Plenty of mountains are about that high. The highest one on Earth is not quite 9 km.",
        proof: () => { let mm = 0; for (let i = 0; i < T * 1000; i++) mm = mm + up * 1000 - down * 1000; return mm / 1e6; },
      };
    },
  ]);
};

const nerveCases: Record<Level, ((r: Random) => Case)[]> = {
  1: [
    (r) => {
      const [story, right, why, wrong1, wrong2, sense] = r.pick([
        ["A wave runs around a stadium and passes 800 seats in 40 seconds. What has traveled all that way?", "Only the pattern of standing and sitting", "Everybody stays at their own seat. Each person stands up when the neighbor does.", ["The people, each a few seats along", "Watch one person: up, down, and still in the same seat."], ["The air that the people push along", "Nobody needs to push any air. The wave would work just as well with glass between the seats."], "The wave passes 20 seats every second. Nobody could run through the rows that fast."],
        ["You tip over the first of 300 dominoes in a row, and a little later the last one falls. What has traveled along the row?", "Only the falling", "Each domino falls against the next one and then lies still, close to where it stood.", ["The first domino, pushed along by the others", "The first one is lying where it fell. You can go and look."], ["A little bit of each domino", "Nothing comes off. Afterward every domino is whole and near its place."], "Set them up again, and the row can carry another message."],
        ["You light one end of a long fuse. The flame runs along it, and a while later it reaches the other end. What has traveled?", "Only the burning", "Each bit of powder burns where it is and heats up the next bit until that one burns too.", ["The powder, blown along by the flame", "The powder burns where it is. That's why there's ash all along the way."], ["The heat of the first spark, carried from one end to the other", "That heat is gone after a moment. Every bit of powder makes its own."], "In one way it's different from a nerve: you can only use a fuse once."],
        ["A row of people pass on a squeeze: when you feel your hand squeezed, you squeeze the next one. After a while the last person feels it. What has traveled?", "Only the squeezing", "Everybody uses their own muscles. What gets passed along is that it's now the next person's turn.", ["The strength of the first person", "The last squeeze can be stronger than the first, because everybody uses their own strength."], ["Something that flows from hand to hand", "Nothing passes through the skin. It works just as well with gloves on."], "Each person needs a moment to react, and that sets the speed of the whole thing."],
      ] as const);
      return {
        question: story, right: [right, why],
        wrong: [[...wrong1, "stuff-travels"], [...wrong2, "stuff-travels"]],
        solution: ["Pick out one single piece and follow only that one.", "It moves a little, sets off its neighbor, and that's it.", "So no piece makes the trip. What travels is a pattern, and it's the same in a nerve."],
        sense, because: "Mark one piece with paint. When the message has arrived at the far end, the paint is still where it was.",
      };
    },
    (r) => r.pick<Case>([
      {
        question: "When a nerve is at rest, its inside is about 0.07 volts negative compared with the outside. Where does this come from?",
        right: ["Potassium ions leak out, taking positive charge with them", "When positive charge leaves, the inside is left a little negative."],
        wrong: [["Electrons have run in along the nerve, as in a wire", "There's no stream of electrons in a nerve. The charges that move here are whole ions, and they go through the wall.", "wire-picture"], ["A negative liquid has flowed in from the brain", "Nothing flows in from the end. It happens at every spot separately, through the wall right there.", "stuff-travels"]],
        solution: ["Pumps in the wall bring potassium in and sodium out.", "Potassium can leak back out a little, and every potassium ion is positive.", "So positive charge leaves, and the inside is left negative."],
        sense: "It's a small voltage. A flashlight battery has about twenty times as much.",
        because: "If you put more potassium into the liquid outside, less of it leaks out, and the voltage you measure gets smaller.",
      },
      {
        question: "For about a thousandth of a second, one spot inside a nerve turns from negative to positive. What brings in the positive charge?",
        right: ["Sodium ions that rush in through gates in the wall", "They were pumped out earlier. Now the gates open, and they come in right at this spot."],
        wrong: [["Electrons that flow away along the nerve, as in a wire", "The gates are in the wall, and it's ions that go through them. No current of electrons runs down the nerve.", "wire-picture"], ["Positive ions that have come all the way from where the pulse began", "They come from just outside the wall, a tiny step away. There are plenty of them next to every spot.", "stuff-travels"]],
        solution: ["The pumps have already pushed sodium ions out of the nerve.", "When a spot is disturbed, small gates open in its wall.", "Sodium ions are positive. They rush in, and for a moment the inside is positive."],
        sense: "Then the spot goes back to rest, and soon it's ready for the next pulse.",
        because: "In a bath without any sodium, a nerve can't make a pulse. Put the sodium back, and it works again.",
      },
    ]),
  ],
  2: [
    (r) => {
      const [what, end] = r.pick([["A shot at the dentist's", "the tooth doesn't hurt, even though it's being drilled"], ["The poison of the puffer fish", "the muscles stop hearing from the brain"], ["A numbing cream", "you don't feel the needle"]] as const);
      return {
        question: `${what} keeps the sodium gates in the wall of a nerve shut at one spot. What happens to a pulse that comes along the nerve to this spot?`,
        right: ["It ends there, because this spot can't be set off", "Every spot has to make the pulse again. If one can't, the next one is never disturbed."],
        wrong: [["It goes on, because the electrons still flow through the inside", "No flow of electrons carries the pulse. It depends on ions crossing the wall, and that's exactly what has been stopped.", "wire-picture"], ["It goes on more slowly, because the sodium has to find another way along the tube", "Sodium doesn't travel along the tube. It only crosses the wall, spot by spot.", "stuff-travels"]],
        solution: ["Every spot makes the pulse again: the gates open, sodium comes in, and that disturbs the next spot.", "Where the gates stay shut, no sodium comes in.", "So the next spot isn't disturbed, and the pulse ends.", `The result is that ${end}.`],
        sense: "Take a few dominoes out of a row, and the falling stops at the gap.",
        because: "The nerve is whole, and it still works beyond the blocked spot. Set it off there, and a new pulse runs on.",
      };
    },
    (r) => {
      const [who, d] = r.pick([["a giraffe's leg", "2 m"], ["a whale's back", "15 m"], ["your leg", "1 m"], ["an elephant's leg", "2 m"]] as const);
      return {
        question: `A pulse runs ${d} along a nerve in ${who} and is just as strong at the end as at the beginning. A shout gets weaker on its way. Why doesn't the pulse?`,
        right: ["Every spot makes the pulse again, from its own stored charge", "The energy doesn't come from the start. Each piece of wall was charged ahead of time and adds its own."],
        wrong: [["A nerve conducts so well that nothing gets lost", "As a wire, a nerve is very poor. Without the gates, a signal would fade within millimeters.", "wire-picture"], ["The sodium that came in at the start is kept together all the way", "That sodium stays near where it came in. A little farther on, other sodium does the same thing.", "stuff-travels"]],
        solution: ["A shout spreads the energy from one mouth over more and more air, so it gets weaker.", "In a nerve, every bit of the wall has been charged ahead of time.", "The pulse only sets this charge free, spot after spot.", "So it's as strong at each spot as it was at the first."],
        sense: "The flame on a fuse doesn't get weaker either, because there's fresh powder all the way.",
        because: "Start a pulse in the middle of the nerve with a weaker or a stronger touch. If it starts at all, it's the same size everywhere.",
      };
    },
    (r) => {
      const [hit, d] = r.pick([["You stub your toe", 1.6], ["A stone falls on your foot", 1.7], ["You drop a hammer on your foot", 1.4]] as const), slow = r.pick([0.9, 1, 1.2]), fast = r.pick([50, 60]);
      return {
        question: `${hit}. You feel the knock right away, but a dull, burning pain comes ${num(d / slow, 2)} seconds later. Both have to travel the same ${num(d)} m to the head. What's behind the delay?`,
        right: ["There are different nerves, and the one for the dull pain is far slower", `At ${fast} m/s the knock needs ${num(d / fast, 2)} s, and at ${num(slow)} m/s the pain needs ${num(d / slow, 2)} s.`],
        wrong: [["Both signals arrive at the speed of light, and the brain takes longer to notice the pain", "Neither one is anywhere near the speed of light. In the slow nerves, you can measure the pulse as it creeps along.", "wire-picture"], ["The pain is a substance that has to flow from the foot to the head", "No substance flows up. To get there that soon it would have to race through the tube, and nothing pushes it.", "stuff-travels"]],
        solution: ["A pulse travels at 1 to 100 m/s, depending on the nerve.", `The knock comes along a fast one: ${num(d)} ÷ ${fast} = ${num(d / fast, 2)} s.`, `The dull pain comes along a thin, slow one: ${num(d)} ÷ ${num(slow)} = ${num(d / slow, 2)} s.`],
        sense: "If you bump your forehead instead, the two come almost together, because they don't have far to go.",
        because: `The delay grows with the distance to the head. If the brain were just slow to decide, the delay would be the same from everywhere.`,
      };
    },
  ],
  3: [
    (r) => r.pick<Case>([
      {
        question: "All pulses in one nerve are the same size. So how does it tell the brain whether you're touching something lightly or pressing hard?",
        right: ["By how many pulses it sends each second", "Light pressure gives a few pulses per second and strong pressure gives many. Each pulse is the same."],
        wrong: [["By sending more electrons with each pulse, like a stronger current in a wire", "The charge stored in the wall sets the size of a pulse, and pressing harder doesn't change that.", "wire-picture"], ["By sending more of a substance along the tube", "Nothing flows along the tube. The chemical at the far end is released again for each pulse.", "stuff-travels"]],
        solution: ["Either a spot gets set off or it doesn't. If it does, the pulse always has its full size.", "So a single pulse only says that something is there.", "What can still vary is how quickly one follows another, from a few up to several hundred per second.", "That number tells the brain how strong the touch is."],
        sense: "It's like knocking on a door: the more urgent it is, the faster you knock.",
        because: "Record the pulses of one nerve while a weight presses on the skin. Add weight, and the peaks stay just as high but come closer together.",
      },
      {
        question: "Right after its pulse, a spot of the nerve is deaf for about a thousandth of a second, because its gates can't open again yet. What would happen without this rest?",
        right: ["Each spot could set off the one behind it, again and again", "A positive spot disturbs its neighbors on both sides, and only the rest keeps the one behind quiet. Without it, pulses would keep running both ways."],
        wrong: [["The pulse would be faster, because the electrons wouldn't have to wait", "The pulse runs into fresh parts of the nerve, and those aren't resting anyway. And there aren't any electrons waiting.", "wire-picture"], ["The sodium would pile up at the end of the nerve", "Sodium doesn't go along the nerve. It crosses the wall and gets pumped out again at the same place.", "stuff-travels"]],
        solution: ["A spot that turns positive disturbs the wall on both sides of it, ahead and behind.", "Ahead, the nerve is fresh, so the pulse goes on.", "The spot behind has just had its pulse. If it could answer again right away, a second pulse would start backward.", "The short rest prevents that, so the pulse only runs one way."],
        sense: "It's the same in a stadium: if you've just sat down, you're not ready to jump up again yet.",
        because: "Set off a nerve in the middle, where both sides are fresh, and you do get two pulses, one in each direction.",
      },
      {
        question: "A poison stops the pumps in the wall of a nerve, but the gates still work. What happens to the nerve?",
        right: ["It still sends pulses, but slowly it runs down like a battery", "The pumps charge it up ahead of time. The pulses just use that up, a little each time."],
        wrong: [["Nothing changes, because the signal is electrical and needs no pumps", "The voltage is there because sodium and potassium are kept apart, and it was the pumps that separated them.", "wire-picture"], ["It is silent at once, because the pumps push the signal along", "The pumps don't push anything along the nerve. They work across the wall, long before the pulse comes.", "stuff-travels"]],
        solution: ["The pumps move sodium out and potassium in, and that keeps every spot of the wall charged.", "A single pulse lets only a tiny part of the ions through.", "So the store lasts for quite a while without the pumps.", "But every pulse and every leak uses up some of it, and in the end the inside and the outside are alike."],
        sense: "That's also why a nerve needs food and oxygen all the time, even when it isn't sending anything.",
        because: "People have tried this with the giant nerves of squid: with the pumps poisoned, the nerves kept firing many thousands of times.",
      },
    ]),
  ],
};
const makeNerve = (r: Random, level: Level): Made | null => {
  if (level === 1 && r.chance(0.45)) {
    const [who, all] = r.pick([["a cat", [0.4]], ["a tall man", [1.2, 1.4]], ["a horse", [1.8, 2.5]], ["a giraffe", [4, 5]], ["a blue whale", [15, 18, 24]]] as const), d = r.pick(all), v = r.pick([25, 40, 50, 80, 100]), t = d / v;
    return {
      question: `In ${who}, the nerves from the far end of the body to the head are ${num(d)} m long. A pulse runs along them at ${v} m/s. How long does it take?`,
      right: { text: `${num(t)} seconds`, value: t, why: `It covers ${v} m every second, so it needs ${num(d)} ÷ ${v} = ${num(t)} s.` },
      wrong: [
        { text: `${num(d / 2e8)} seconds`, value: d / 2e8, why: `That would be right for a copper wire, where a signal runs at about 200 million m/s. The nerve does ${v} m/s.`, mistake: "wire-picture", work: [`${num(d)} ÷ (2 × 10⁸) = ${num(d / 2e8)} s`] },
        { text: `${num(v / d)} seconds`, value: v / d, why: "You divided the wrong way around. A longer distance should take more time.", mistake: "upside-down", work: [`${v} ÷ ${num(d)} = ${num(v / d)}`] },
        { text: `${num(v * d)} seconds`, value: v * d, why: "You multiplied. But a faster pulse should take less time.", mistake: "upside-down", work: [`${v} × ${num(d)} = ${num(v * d)}`] },
      ].slice(r.int(0, 1)), // Without the copper wire the right time is the shortest one, so it does not always stand at the same place.
      solution: [`The pulse covers ${v} m every second.`, `So for ${num(d)} m it needs ${num(d)} ÷ ${v} = ${num(t)} seconds.`],
      sense: t > 0.12 ? "That's long enough to notice. A big animal really does hear late from its tail." : "That's less than a blink, but still millions of times longer than in a wire.",
      proof: () => { let x = 0, s = 0; const dt = t / 5000; while (x < d - 1e-9) { x += v * dt; s += dt; } return s; },
    };
  }
  if (level === 3 && r.chance(0.3)) {
    const who = r.pick(PEOPLE), hot = r.pick(["a hot plate", "a thorn", "a hot pan", "the glass of a hot oven door"]), d1 = r.pick([0.8, 0.9, 1]), v1 = r.pick([20, 25, 40, 50]), d2 = r.pick([0.4, 0.5, 0.6]), v2 = r.pick([50, 80, 100]), gaps = r.pick([2, 3, 4, 5]), t1 = (d1 / v1) * 1000, t2 = (d2 / v2) * 1000, all = t1 + gaps + t2;
    return {
      question: `${who} touches ${hot}. A pulse runs ${num(d1)} m from the finger to the thick cord of nerves in the back, at ${v1} m/s. There the message has to cross ${gaps} gaps between cells, and each gap takes a thousandth of a second. Then a pulse runs ${num(d2)} m to a muscle in the arm at ${v2} m/s. After how many thousandths of a second does the muscle get the message to pull the hand away?`,
      right: { value: all, why: `In thousandths of a second, it's ${num(t1)} on the way in, ${gaps} for the gaps and ${num(t2)} on the way out, which makes ${num(all)}.` },
      wrong: [
        { value: t1 + gaps, why: `You left out the trip to the muscle. That's another ${num(d2)} m.`, mistake: "one-part-only", work: [`${num(t1)} + ${gaps} = ${num(t1 + gaps)}`] },
        { value: t1 + t2, why: `You left out the gaps. At each one a chemical has to drift across, and that takes time.`, mistake: "one-part-only", work: [`${num(t1)} + ${num(t2)} = ${num(t1 + t2)}`] },
        { value: all / 1000, why: "That's the time in seconds. The question asks for thousandths of a second.", mistake: "lost-unit", work: [`${num(d1)} ÷ ${v1} + ${num(gaps / 1000)} + ${num(d2)} ÷ ${v2} = ${num(all / 1000)}`] },
        { value: v1 / d1 + gaps + v2 / d2, why: "You divided the wrong way around. A faster pulse should take less time.", mistake: "upside-down", work: [`${v1} ÷ ${num(d1)} + ${gaps} + ${v2} ÷ ${num(d2)} = ${num(v1 / d1 + gaps + v2 / d2)}`] },
      ],
      typed: { unit: "thousandths of a second", hint: "There are three parts: the way in, the gaps, and the way out. Work out each one, then add them up." },
      solution: [
        `The way in: ${num(d1)} ÷ ${v1} = ${num(t1 / 1000)} s, which is ${num(t1)} thousandths.`,
        `At the end of each cell, a chemical drifts across a gap to the next one. ${gaps} gaps take ${gaps} thousandths.`,
        `The way out: ${num(d2)} ÷ ${v2} = ${num(t2 / 1000)} s, which is ${num(t2)} thousandths.`,
        `Together that's ${num(t1)} + ${gaps} + ${num(t2)} = ${num(all)} thousandths of a second.`,
      ],
      sense: "Nobody asked the brain. The slow, burning pain takes a second or so to get there, and by then the hand is long gone.",
      proof: () => { let ms = 0, x = 0; while (x < d1 - 1e-9) { x += v1 / 1e5; ms += 0.01; } for (let i = 0; i < gaps; i++) ms++; x = 0; while (x < d2 - 1e-9) { x += v2 / 1e5; ms += 0.01; } return ms; },
    };
  }
  if (level === 3 && r.chance(0.4)) {
    const v = r.pick([25, 30, 40, 50, 60]), wait = r.pick([3, 4, 5]), a = r.pick([4, 5, 10]), b = r.pick([30, 35, 40, 50]), t1 = round(wait + (a * 10) / v, 5), t2 = round(wait + (b * 10) / v, 5), T1 = Math.round(t1 * 100) / 100, T2 = Math.round(t2 * 100) / 100, got = ((b - a) * 10) / (T2 - T1);
    if (Math.abs(got / v - 1) > 0.004) return null;
    return {
      question: `You touch the nerve of a muscle with a weak current and measure when the muscle twitches. If you touch it ${a} cm away from the muscle, it twitches after ${num(T1, 4)} thousandths of a second. If you touch it ${b} cm away, it takes ${num(T2, 4)} thousandths. Part of the time is always lost at the muscle itself. How fast does the pulse run along the nerve?`,
      right: { value: v, why: `The only difference between the two trips is ${b - a} cm of nerve and ${num(T2 - T1)} thousandths of a second. The time lost at the muscle is in both, so it drops out.` },
      wrong: [
        { value: (b * 10) / T2, why: "That time also includes the delay at the muscle, so the nerve seems slower than it is.", mistake: "one-part-only", work: [`${num(b / 100)} m ÷ ${num(T2 / 1000, 4)} s = ${num((b * 10) / T2)} m/s`] },
        { value: (a * 10) / T1, why: "That time includes the delay at the muscle, and on such a short trip the delay is most of it.", mistake: "one-part-only", work: [`${num(a / 100)} m ÷ ${num(T1 / 1000, 4)} s = ${num((a * 10) / T1)} m/s`] },
        { value: v / 10, why: "Watch the units: centimeters and thousandths of a second have to become meters and seconds.", mistake: "lost-unit", work: [`${b - a} ÷ ${num(T2 - T1)} = ${num(v / 10)}`] },
      ],
      typed: { unit: "m/s", hint: "Both times include the same delay at the muscle. What's different about the two trips?" },
      solution: [
        "Each time has two parts: the run along the nerve, and a delay at the muscle that's always the same.",
        `Subtract one time from the other: ${num(T2, 4)} − ${num(T1, 4)} = ${num(T2 - T1)} thousandths of a second. The delay is gone.`,
        `In that time the pulse runs the extra ${b} − ${a} = ${b - a} cm.`,
        `${num((b - a) / 100)} m ÷ ${num((T2 - T1) / 1000)} s = ${v} m/s.`,
      ],
      sense: "It's between 1 and 100 m/s, as it should be. This is how the speed of a nerve was first measured, around 1850.",
      proof: () => solve((s) => T2 - (b * 10) / s - (T1 - (a * 10) / s), 5, 300),
    };
  }
  return fromCases(nerveCases)(r, level);
};

const CHANGES = ["A large molecule is cut in two", "A piece of sugar is rearranged", "A fat molecule is taken apart", "Two small molecules join into one", "An old protein is cut up", "A molecule in a muscle hands on a small piece of itself"] as const;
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
        question: `${change}. The reaction ends ${num(D)} eV lower in energy than it began, and in between there's a hill ${num(H)} eV high. An enzyme lowers this hill by ${num(l)} eV. How much energy does the reaction give off now?`,
        right: { text: `${num(D)} eV`, value: D, why: "What comes out is the difference between the start and the end, and the enzyme doesn't move either one." },
        wrong: [
          { text: `${num(D + l)} eV`, value: D + l, why: `You added the ${num(l)} eV. But that came off the hill, not off the end.`, mistake: "speed-for-amount", work: [`${num(D)} + ${num(l)} = ${num(D + l)} eV`] },
          { text: `${num(H - l)} eV`, value: H - l, why: "That's how high the hill is now. It tells you how fast the reaction goes, not how much it gives off.", mistake: "speed-for-amount", work: [`${num(H)} − ${num(l)} = ${num(H - l)} eV`] },
          ...(D > l ? [{ text: `${num(D - l)} eV`, value: D - l, why: "The enzyme doesn't keep anything for its work. It comes out of each round exactly as it went in.", mistake: "enzyme-as-fuel", work: [`${num(D)} − ${num(l)} = ${num(D - l)} eV`] }] : []),
        ],
        solution: [`After the reaction the molecules have ${num(D)} eV less energy than before. That difference comes out.`, `The enzyme only lowers the hill in between, from ${num(H)} to ${num(H - l)} eV.`, `So ${num(D)} eV comes out, the same as before. It just comes out much sooner.`],
        sense: "If the enzyme changed this number, you could go down with it, climb back without it, and get energy from nothing.",
        // Follow the energy all the way: up the lowered hill, and down on the other side.
        proof: () => { const n = 1000, top = H - l; let out = 0, at = 0; for (let i = 1; i <= 2 * n; i++) { const next = i <= n ? (top * i) / n : top - ((top + D) * (i - n)) / n; out += at - next; at = next; } return out; },
      };
    },
    () => {
      const [where, f] = r.pick(HEATS), n = r.pick([2, 3]), right = f ** n;
      return {
        question: `Every 0.1 eV you take off its hill makes a reaction about ${f} times faster ${where}. An enzyme lowers the hill by 0.${n} eV. How many times faster does the reaction go?`,
        right: { value: right, why: `Each 0.1 eV multiplies the speed by ${f}: ${Array(n).fill(f).join(" × ")} = ${num(right)}.` },
        wrong: [
          { value: f * n, why: `You added ${f} for each step. But each step makes the reaction ${f} times faster than it was just before.`, mistake: "grows-evenly", work: [`${n} × ${f} = ${f * n}`] },
          { value: f, why: `That's what the first 0.1 eV does alone. There are ${n} of those steps.`, mistake: "stopped-early" },
          { value: f ** (n + 1), why: `You multiplied one time too many. There are ${n} steps of 0.1 eV.`, mistake: "upside-down", work: [`${Array(n + 1).fill(f).join(" × ")} = ${num(f ** (n + 1))}`] },
        ],
        typed: { unit: "times", hint: `0.${n} eV is ${n} steps of 0.1 eV. What does each step do to the speed?` },
        solution: [`0.${n} eV is ${n} steps of 0.1 eV.`, `The first step makes it ${f} times faster. The second makes that ${f} times faster again${n === 3 ? ", and so does the third" : ""}.`, `${Array(n).fill(f).join(" × ")} = ${num(right)} times.`],
        sense: "A small change in the hill makes a huge change in the speed. That's why enzymes can do so much.",
        proof: () => Math.exp(n * Math.log(f)),
      };
    },
  ]);
  if (level === 2) return oneOf(r, [
    () => {
      const three = r.chance(0.4), t = three ? r.pick([5, 10, 20, 30, 60, 100]) : r.pick([1, 2, 3, 5, 8, 10, 12, 20, 48]), unit = three ? 86400 : 3600, n = three ? 3 : 2, s = t * unit, after = s / FACTOR ** n;
      const word = three ? "day" : "hour";
      return {
        question: `Without help, a reaction in a cell takes ${t} ${t === 1 ? word : `${word}s`}. An enzyme lowers its hill by 0.${n} eV. At body temperature, every 0.1 eV makes it 42 times faster. How many seconds does it take now?`,
        right: { value: after, why: `It goes ${Array(n).fill(42).join(" × ")} = ${num(FACTOR ** n)} times faster, and ${num(s)} s ÷ ${num(FACTOR ** n)} = ${num(after)} s.` },
        wrong: [
          { value: s / (FACTOR * n), why: `You added 42 for each 0.1 eV. But the steps multiply.`, mistake: "grows-evenly", work: [`${n} × 42 = ${42 * n}`, `${num(s)} ÷ ${42 * n} = ${num(s / (42 * n))} s`] },
          { value: s / FACTOR, why: `You used just one step. 0.${n} eV is ${n} steps of 0.1 eV.`, mistake: "stopped-early", work: [`${num(s)} ÷ 42 = ${num(s / 42)} s`] },
          { value: t / FACTOR ** n, why: `That's the time in ${word}s. The question asks for seconds.`, mistake: "lost-unit", work: [`${t} ÷ ${num(FACTOR ** n)} = ${num(t / FACTOR ** n)}`] },
        ],
        typed: { unit: "s", hint: `Find the factor first: ${n} steps of 0.1 eV. Then turn the ${t === 1 ? word : `${word}s`} into seconds.` },
        solution: [`0.${n} eV is ${n} steps, and each one makes the reaction 42 times faster: ${Array(n).fill(42).join(" × ")} = ${num(FACTOR ** n)}.`, `${t} ${t === 1 ? `${word} is` : `${word}s is`} ${num(s)} seconds.`, `${num(s)} ÷ ${num(FACTOR ** n)} = ${num(after)} seconds.`],
        sense: "A cell can't wait around that long, and with an enzyme it doesn't have to.",
        proof: () => { let left = s; for (let i = 0; i < n * 1000; i++) left /= FACTOR ** 0.001; return left; },
      };
    },
    () => {
      const D = r.int(2, 6) / 10, H = r.int(7, 12) / 10, l = r.int(2, 5) / 10, back = H - l + D;
      if (H - l < 0.15) return null;
      return {
        question: `${change}. The reaction ends ${num(D)} eV below where it began. The hill on the way is ${num(H)} eV high, seen from the start, and an enzyme lowers it by ${num(l)} eV. Now and then a molecule goes the other way, from the end back to the start. How high is the hill for that one now?`,
        right: { value: back, why: `From the start, the hill is now ${num(H)} − ${num(l)} = ${num(H - l)} eV high. The end is ${num(D)} eV lower, so from there it's ${num(back)} eV.` },
        wrong: [
          { value: H + D, why: "The enzyme doesn't help in just one direction. It's the same hill from both sides, and it's lower now.", mistake: "enzyme-as-fuel", work: [`${num(H)} + ${num(D)} = ${num(H + D)} eV`] },
          { value: H - l, why: `That's the climb from the start. From the end you begin ${num(D)} eV lower, so you have more to climb.`, mistake: "one-part-only", work: [`${num(H)} − ${num(l)} = ${num(H - l)} eV`] },
          ...(H - l > D ? [{ value: H - l - D, why: `The end is lower than the start. That makes the climb longer, not shorter.`, mistake: "upside-down", work: [`${num(H - l)} − ${num(D)} = ${num(H - l - D)} eV`] }] : []),
        ],
        typed: { unit: "eV", hint: "Draw three heights: the start, the top of the hill, and the end. Where does this molecule begin its climb?" },
        solution: [`Call the energy at the start 0. The top of the hill is now at ${num(H)} − ${num(l)} = ${num(H - l)} eV.`, `The end is at −${num(D)} eV.`, `So from the end up to the top it's ${num(H - l)} + ${num(D)} = ${num(back)} eV.`],
        sense: "The way back is the bigger climb, so fewer molecules make it. That's why the reaction goes mostly one way.",
        proof: () => { let at = -D, up = 0; while (at < H - l - 1e-9) { at += 0.001; up += 0.001; } return up; },
      };
    },
  ]);
  return oneOf(r, [
    () => {
      const n = r.pick([1, 2, 3]), G = round(n * 0.5 + r.int(1, 9) / 10, 3), l = r.int(2, 4) / 10, left = G - n * 0.5, first = r.pick(["a piece of sugar goes", "a piece of fat goes", "a small molecule from your lunch goes", "a piece of starch goes"]);
      return {
        question: `Suppose ${first} downhill by ${num(G)} eV in one step. The enzyme for this step lowers the hill by ${num(l)} eV, and it only lets the step happen if ${n === 1 ? "one spent ATP is" : `${n} spent ATP are`} pushed back uphill at the same time. Each ATP takes 0.5 eV. How much energy is left over as heat?`,
        right: { value: left, why: `The step gives ${num(G)} eV, and ${n} × 0.5 = ${num(n * 0.5)} eV of it gets stored in ATP. The rest, ${num(left)} eV, becomes heat.` },
        wrong: [
          { value: G, why: "That's everything that comes out. But part of it goes into the ATP instead of becoming heat.", mistake: "one-part-only", work: [`All of the ${num(G)} eV as heat`] },
          { value: left + l, why: `You added the ${num(l)} eV from the lowered hill. That changes how fast it goes, but it doesn't add any energy.`, mistake: "speed-for-amount", work: [`${num(G)} − ${num(n * 0.5)} + ${num(l)} = ${num(left + l)} eV`] },
          { value: G + n * 0.5, why: "You added the ATP. But pushing it uphill costs energy.", mistake: "upside-down", work: [`${num(G)} + ${num(n * 0.5)} = ${num(G + n * 0.5)} eV`] },
          ...(n > 1 ? [{ value: G - 0.5, why: `You counted just one ATP. There are ${n}.`, mistake: "one-part-only", work: [`${num(G)} − 0.5 = ${num(G - 0.5)} eV`] }] : []),
        ],
        typed: { unit: "eV", hint: "Keep an account: what comes in, what gets stored, and what's left? The height of the hill isn't part of it." },
        solution: [`The energy account has just one income: ${num(G)} eV from the piece that goes downhill.`, `${n === 1 ? "One ATP stores" : `${n} ATP store ${n} × 0.5 =`} ${num(n * 0.5)} eV of it.`, "The enzyme and its hill don't show up, because the enzyme comes out just as it went in.", `That leaves ${num(G)} − ${num(n * 0.5)} = ${num(left)} eV of heat.`],
        sense: "Something has to be left over. If nothing were lost as heat, the step would go backward just as easily as forward.",
        proof: () => solve((heat) => { let store = G; for (let i = 0; i < n; i++) store -= 0.5; return store - heat; }, -1, 5) ,
      };
    },
    () => {
      const [who, W] = r.pick([["A sleeping person", 80], ["A person sitting and reading", 100], ["A person out for a walk", 300], ["A person climbing stairs", 600], ["A cyclist in a race", 1200], ["A cat on the sofa", 10], ["A running dog", 150], ["A swimmer", 500]] as const), share = r.pick([40, 50]), n = (W * share) / 100 / 8e-20 / 1e20;
      return {
        question: `${who} uses ${num(W)} joules of food energy every second, and about ${share}% of it passes through ATP. Each ATP carries 0.5 eV, which is 8 × 10⁻²⁰ J. How many ATP get used every second? Count in units of 10²⁰.`,
        right: { value: n, why: `${share}% of ${num(W)} J is ${num((W * share) / 100)} J, and ${num((W * share) / 100)} ÷ (8 × 10⁻²⁰) = ${num(n)} × 10²⁰.` },
        wrong: [
          { value: W / 8, why: `You used all ${num(W)} J. Only ${share}% of that passes through ATP.`, mistake: "one-part-only", work: [`${num(W)} ÷ (8 × 10⁻²⁰) = ${num(W / 8)} × 10²⁰`] },
          { value: (W * share) / 100 / 0.5, why: "You divided joules by electronvolts. Get both into the same unit first.", mistake: "lost-unit", work: [`${num((W * share) / 100)} ÷ 0.5 = ${num((W * share) / 50)}`] },
          { value: ((W * share) / 100) * 8, why: "You multiplied. But you want to know how many times the energy of one ATP fits into the total.", mistake: "upside-down", work: [`${num((W * share) / 100)} × 8 = ${num((W * share * 8) / 100)}`] },
        ],
        typed: { unit: "× 10²⁰", hint: "How many joules pass through ATP in one second? How many times does the energy of one ATP fit into that?" },
        solution: [`${share}% of ${num(W)} J passes through ATP, which is ${num((W * share) / 100)} J every second.`, "One ATP carries 8 × 10⁻²⁰ J.", `${num((W * share) / 100)} ÷ (8 × 10⁻²⁰) = ${num((W * share) / 800)} × 10²⁰, because dividing by 10⁻²⁰ is the same as multiplying by 10²⁰.`],
        sense: "A person's whole body holds only a few spoonfuls of ATP. So each molecule gets spent and charged up again hundreds of times a day.",
        proof: () => howOften((W * share) / 100, 8e-20 * 1e18) / 100,
      };
    },
    () => {
      const favor = r.pick([3, 4, 9, 19, 24, 49]), f = r.pick([42, 1000, 1800, 74000]), per = favor + 1, N = per * r.pick([100, 200, 300, 1000]), far = (N * favor) / per;
      if (N > 60000) return null;
      return {
        question: `${num(N)} molecules can change from form A to form B and back. Left alone, they settle down after some months, with ${favor} of form B for each one of form A. Now an enzyme makes the change from A to B ${num(f)} times faster. How many molecules are in form B once things have settled?`,
        right: { value: far, why: `The way back is ${num(f)} times faster too, so the balance stays at ${favor} to 1: ${num(N)} × ${favor} ÷ ${per} = ${num(far)}. It just gets there sooner.` },
        wrong: [
          { value: N, why: "The enzyme doesn't push them all over to B. It lowers the hill for the way back just as much.", mistake: "enzyme-as-fuel", work: [`${num(f)} times faster, so all ${num(N)} end as B`] },
          { value: N / per, why: `That's how many stay in form A: one out of every ${per}.`, mistake: "stopped-early", work: [`${num(N)} ÷ ${per} = ${num(N / per)}`] },
          { value: N / favor, why: `${favor} to 1 doesn't mean one out of ${favor}. It makes ${per} parts altogether, and ${favor} of them are B.`, mistake: "upside-down", work: [`${num(N)} ÷ ${favor} = ${num(N / favor)}`] },
        ],
        typed: { unit: "molecules", hint: "Does the lower hill only help the way from A to B? What does that do to the balance?" },
        solution: ["Molecules go both ways all the time. Things have settled when as many go as come back.", `It's the same hill from both sides. If it's lower, both ways get ${num(f)} times faster.`, `So the balance stays where it was: ${favor} in form B for each one in form A, which is ${favor} parts out of ${per}.`, `${num(N)} × ${favor} ÷ ${per} = ${num(far)} molecules.`],
        sense: "The two ends decide where things settle. The hill only decides how long you have to wait.",
        proof: () => N * settled(favor, f),
      };
    },
    () => {
      const [where, f] = r.pick(HEATS), n = r.pick([2, 3, 4, 5]), total = f ** n, show = total >= 1e6 ? `${num(round(total, 2) / 1e6)} million` : num(round(total, 2)), exact = round(total, 2);
      return {
        question: `Suppose a reaction has to go ${show} times faster than it does by itself. ${capital(where)}, every 0.1 eV off the hill makes it ${f} times faster. By how much does an enzyme have to lower the hill?`,
        right: { value: n / 10, why: `${Array(n).fill(f).join(" × ")} is about ${show}. That's ${n} steps of 0.1 eV.` },
        wrong: [
          { value: (exact / f) * 0.1, why: `You asked how many times ${f} fits into ${show}. That would be right if the steps added up, but they multiply.`, mistake: "grows-evenly", work: [`${show} ÷ ${f} = ${num(exact / f)}`, `${num(exact / f)} × 0.1 = ${num((exact / f) * 0.1)} eV`] },
          { value: n, why: `${n} is the number of steps. Each one is 0.1 eV.`, mistake: "stopped-early" },
          { value: (n - 1) / 10, why: `With ${n - 1} ${n === 2 ? "step" : "steps"} it's only ${num(round(f ** (n - 1), 2))} times faster. You need one more.`, mistake: "stopped-early", ...(n > 2 && { work: [`${Array(n - 1).fill(f).join(" × ")} is about ${num(round(f ** (n - 1), 2))}`] }) },
        ],
        typed: { unit: "eV", hint: `Keep multiplying by ${f} until you get there, and count the steps.` },
        solution: [`Every step of 0.1 eV multiplies the speed by ${f}.`, `So keep multiplying until you reach the goal. It goes about like this: ${Array.from({ length: n }, (_, i) => num(round(f ** (i + 1), 2))).join(", then ")}.`, `That took ${n} steps, so the hill has to be ${num(n / 10)} eV lower.`],
        sense: `A hill is usually somewhere near 1 eV high, so this is ${n < 4 ? "only part of it" : "a good part of it"}. The speed gains far more than the hill loses.`,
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
const PROTEINS = [["A protein that helps your cells breathe", 104], ["One chain of the red blood protein", 146], ["A muscle protein that holds oxygen", 153], ["An enzyme in your tears", 130], ["The glowing protein of a jellyfish", 238], ["An enzyme in your saliva", 496], ["The growth hormone", 191], ["A small protein of a virus", 75], ["A collagen chain in your skin", 1050]] as const;
/** Amino acids, and in how many ways each can be written. */
const WRITTEN = [["leucine", 6], ["methionine", 1], ["lysine", 2], ["glycine", 4], ["serine", 6], ["tryptophan", 1], ["alanine", 4], ["phenylalanine", 2], ["isoleucine", 3], ["valine", 4], ["histidine", 2]] as const;
const GENOMES = [["The DNA of a person has", 3.1e9, "a person"], ["The DNA of a common gut bacterium has", 4.6e6, "the bacterium"], ["The DNA of baker's yeast has", 1.2e7, "the yeast"], ["The DNA of a fruit fly has", 1.7e8, "the fly"], ["The DNA of a mouse has", 2.7e9, "the mouse"], ["The DNA of a small water flea has", 2e8, "the flea"], ["The DNA of a common cold virus has", 3.6e4, "the virus"], ["The DNA of a honey bee has", 2.3e8, "the bee"], ["The DNA of a chicken has", 1.1e9, "the chicken"]] as const;

const makeCode = (r: Random, level: Level): Made | null => {
  if (level === 1) {
    const [story, ask, k, n, sign, word] = r.pick([
      () => { const k = r.pick([2, 3, 5, 6, 8]), n = r.pick([2, 3, 4]); return [`Suppose life on another world had ${k} letters in its DNA instead of 4, and read them ${n} at a time.`, "How many different words would there be?", k, n, "letter", "word"] as const; },
      () => { const n = r.pick([3, 4, 5]), k = r.pick([6, 8, 10]); return [`A lock has ${n} wheels, and each wheel shows one of ${k} numbers.`, "How many different settings are there?", k, n, "wheel", "setting"] as const; },
      () => { const n = r.pick([2, 3, 4]), k = r.pick([3, 5, 6, 7]); return [`A ship sends a message with ${n} flags in a row. Each flag has one of ${k} colors, and colors can repeat.`, "How many different messages are possible?", k, n, "flag", "message"] as const; },
      () => { const n = r.pick([3, 4, 5, 6, 7, 8]); return [`A signal is made of ${n} flashes, and each one is either short or long.`, "How many different signals are there?", 2, n, "flash", "signal"] as const; },
      () => { const n = r.pick([2, 3]); return [`A protein is a chain of amino acids, and there are 20 common kinds. Take a tiny chain of just ${n}.`, "How many different chains can there be?", 20, n, "place", "chain"] as const; },
      () => { const n = r.pick([2, 4, 5, 6]); return [`A stretch of DNA is ${n} letters long. Each letter is A, T, C or G.`, "How many different stretches of this length are there?", 4, n, "letter", "stretch"] as const; },
    ])(), right = k ** n, times = Array(n).fill(k).join(" × ");
    return {
      question: `${story} ${ask}`,
      right: { value: right, why: `Each ${sign} has ${k} choices, no matter what the others are: ${times} = ${num(right)}.` },
      wrong: [
        { value: k * n, why: `You added ${k} for each ${sign}. But each new ${sign} gives you ${k} versions of every ${word} you had before, so the choices multiply.`, mistake: "grows-evenly", work: [`${n} × ${k} = ${k * n}`] },
        { value: n ** k, why: `You swapped the two numbers. There are ${n} ${sign === "flash" ? "flashes" : `${sign}s`} with ${k} choices each, not the other way around.`, mistake: "upside-down", work: [`${n}${n ** k < 1e9 && k < 9 ? ` × ${n}`.repeat(k - 1) : ` taken ${k} times`} = ${num(n ** k)}`] },
        { value: k ** (n - 1), why: `That's one ${sign} too few.`, mistake: "stopped-early", ...(n > 2 && { work: [`${Array(n - 1).fill(k).join(" × ")} = ${num(k ** (n - 1))}`] }) },
      ],
      typed: { unit: `${word === "stretch" ? "stretches" : `${word}s`}`, hint: `How many are there with just one ${sign}? What happens when you add a second one?` },
      solution: [`One ${sign} alone gives you ${k}.`, `For each of these, the next ${sign} can be any of ${k} again. So every ${sign} multiplies the number by ${k}.`, `With ${n}: ${times} = ${num(right)}.`],
      sense: `There have to be more than ${k * n}, because every ${sign} multiplies.`,
      proof: () => countWords(k, n),
    };
  }
  if (level === 2) return oneOf(r, [
    () => {
      const [what, N] = r.pick(PROTEINS), forward = r.chance(0.6), L = 3 * N;
      if (forward) return {
        question: `${what} is made of ${num(N)} amino acids in a row. How many letters of DNA does it take to write down their order?`,
        right: { value: L, why: `It takes three letters to write each amino acid: 3 × ${num(N)} = ${num(L)}.` },
        wrong: [
          { value: N, why: "One letter can only say four different things. That's not enough for 20 amino acids.", mistake: "one-part-only", work: [`${num(N)} amino acids, ${num(N)} letters`] },
          { value: N / 3, why: "You divided. But each amino acid needs three letters, so there have to be more letters than amino acids.", mistake: "upside-down", work: [`${num(N)} ÷ 3 = ${num(N / 3)}`] },
          { value: 4 * N, why: "Four is the number of different letters. The number of letters in a word is three.", mistake: "upside-down", work: [`4 × ${num(N)} = ${num(4 * N)}`] },
        ],
        typed: { unit: "letters", hint: "How many letters make up one word?" },
        solution: ["There are 20 kinds of amino acids. Two letters give only 4 × 4 = 16 words, but three give 64. So the cell uses three letters for each.", `The chain has ${num(N)} amino acids: ${num(N)} × 3 = ${num(L)} letters.`, "At the end there's one more word, which says \"stop\"."],
        sense: "The plan has to be longer than the chain it describes, because its alphabet is smaller.",
        proof: () => { let letters = 0; for (let i = 0; i < N; i++) { let words = 1; while (words < 20) { words *= 4; letters++; } } return letters; },
      };
      return {
        question: `A stretch of DNA with ${num(L)} letters holds the plan for a protein. How many amino acids does the chain have? (Leave out the word for "stop".)`,
        right: { value: N, why: `It takes three letters to name one amino acid: ${num(L)} ÷ 3 = ${num(N)}.` },
        wrong: [
          { value: L * 3, why: "You multiplied. But it takes three letters to name just one amino acid, so there are fewer amino acids than letters.", mistake: "upside-down", work: [`${num(L)} × 3 = ${num(L * 3)}`] },
          { value: L, why: "One letter isn't enough to name one of 20 amino acids. It takes three.", mistake: "one-part-only", work: [`${num(L)} letters, ${num(L)} amino acids`] },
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
        right: { value: c, why: `${partner} pairs with ${letter}, so it also makes up ${a}%. That leaves ${100 - both}% for C and G, which pair with each other, so it's ${c}% each.` },
        wrong: [
          { value: 100 - a, why: `That's everything except ${letter}. It still includes ${partner}, C and G.`, mistake: "stopped-early", work: [`100 − ${a} = ${100 - a}%`] },
          { value: 100 - both, why: "That's C and G together. Each of them is half of it.", mistake: "stopped-early", work: [`100 − 2 × ${a} = ${100 - both}%`] },
          { value: (100 - a) / 3, why: `You shared the rest evenly among three letters. But ${partner} is tied to ${letter}: across from each ${letter} there's ${an(partner)}.`, mistake: "one-part-only", work: [`(100 − ${a}) ÷ 3 = ${num((100 - a) / 3)}%`] },
          { value: a, why: `${a}% is right for ${partner}, the partner of ${letter}. ${ask} belongs to the other pair.`, mistake: "one-part-only", work: [`${ask} has as much as ${letter}: ${a}%`] },
        ],
        typed: { unit: "%", hint: `Which letter is always across from ${letter}? How much of it does there have to be?` },
        solution: [`Across from every ${letter} there's ${an(partner)}. So ${partner} makes up ${a}% as well, and together that's ${both}%.`, `That leaves 100 − ${both} = ${100 - both}% for C and G.`, `They pair with each other, so they split it evenly: ${c}% each.`],
        sense: `To check, add up all four: ${a} + ${a} + ${c} + ${c} = 100.`,
        proof: () => { let first = 0, other = 0; for (let i = 0; i < 100; i++) { if (i < both) first++; else other++; } return first === both ? other / 2 : NaN; },
      };
    },
    () => {
      const strand = Array.from({ length: 6 }, () => r.pick(["A", "T", "C", "G"])).join(""), swap = (s: string, some: string) => [...s].map((c) => (some.includes(c) ? PAIR[c] : c)).join("");
      if (new Set(strand).size < 3) return null;
      const right = swap(strand, "ATCG"), one = swap(strand, "AT"), two = swap(strand, "CG");
      return {
        question: `One strand of a piece of DNA reads ${strand}. What does the other strand read, letter by letter?`,
        right: { text: right, value: right, why: "A pairs with T, and C pairs with G. Just go through the letters one by one." },
        wrong: [
          { text: strand, value: strand, why: "A letter doesn't pair with itself. The other strand is a partner, not a copy.", mistake: "one-part-only" },
          { text: one, value: one, why: "You swapped A and T, as you should. But you left C and G as they were, and they pair with each other too.", mistake: "one-part-only" },
          { text: two, value: two, why: "You swapped C and G, as you should. But you left A and T as they were, and they pair with each other too.", mistake: "one-part-only" },
        ],
        solution: ["The shapes only fit one way: A with T, and C with G.", `Go through ${strand} letter by letter and write down the partner of each one.`, `That gives ${right}.`],
        sense: "Do the same thing with your result and you get the first strand back. That's how a cell can copy its plan.",
        proof: () => [...strand].map((c) => "ACGT"[3 - "ACGT".indexOf(c)]).join(""),
      };
    },
    () => {
      const k = r.pick([2, 3, 4, 5]), M = r.pick([20, 24, 26, 30, 50, 60, 100, 150, 200, 500, 1000]), n = Math.ceil(Math.log(M) / Math.log(k) - 1e-9);
      const [story, sign] = r.pick([
        [`Somebody invents a secret code with ${k} different signs. All words are the same length, and there has to be a word for each of ${num(M)} things.`, "sign"],
        [`Parcels get a row of colored stripes, in ${k} different colors. All rows are the same length, and each of ${num(M)} towns has to have its own row.`, "stripe"],
        [`Suppose living things on another world wrote with ${k} different letters and had to name ${num(M)} kinds of amino acids. All words are the same length.`, "letter"],
        [`A lighthouse can flash in ${k} colors. Each of ${num(M)} messages has to have its own row of flashes, and all rows are the same length.`, "flash"],
      ] as const), signs = sign === "flash" ? "flashes" : `${sign}s`;
      if (n < 2 || k ** n === M) return null;
      return {
        question: `${story} What's the smallest number of ${signs} each one can have?`,
        right: { value: n, why: `With ${n} you get ${num(k ** n)} different ones, which is enough. With ${n - 1} you only get ${num(k ** (n - 1))}.` },
        wrong: [
          { value: n - 1, why: `That only gives you ${num(k ** (n - 1))} different ones, which is too few for ${num(M)}.`, mistake: "stopped-early", ...(n > 2 && { work: [`${Array(n - 1).fill(k).join(" × ")} = ${num(k ** (n - 1))}`] }) },
          { value: Math.ceil(M / k), why: `You divided ${num(M)} by ${k}, as if each ${sign} added ${k} more. But each one multiplies the number by ${k}.`, mistake: "grows-evenly", work: [`${num(M)} ÷ ${k} = ${num(M / k)}${M % k ? `, so ${Math.ceil(M / k)}` : ""}`] },
          { value: k, why: `${k} is how many kinds you can choose from, not how many there are in a row.`, mistake: "upside-down" },
        ],
        typed: { unit: signs, hint: `With just one ${sign} you get ${k}. How many do you get with two, and with three?` },
        solution: [`Every ${sign} multiplies the number of different ones by ${k}.`, `So count: ${Array.from({ length: n }, (_, i) => num(k ** (i + 1))).join(", ")}.`, `The first number that reaches ${num(M)} is ${num(k ** n)}, with ${n} ${signs}.`],
        sense: "The cell needs three letters for the same reason: 4 and 16 are too few for 20 amino acids, and 64 is enough.",
        proof: () => { let length = 1; while (countWords(k, length) < M) length++; return length; },
      };
    },
  ]);
  return oneOf(r, [
    () => {
      const n = r.pick([2, 3, 4, 5, 6]), start = r.pick([1, 5, 10, 100]), share = 200 / 2 ** n, all = start * 2 ** n;
      return {
        question: `${start === 1 ? "A bacterium has" : `${start} bacteria each have`} one double strand of DNA, built with marked atoms. Then ${start === 1 ? "it lives on ordinary food and divides. All its descendants divide too, until there have been" : "they live on ordinary food and divide. All their descendants divide too, until there have been"} ${n} rounds of dividing. What percentage of the double strands still contains a marked strand?`,
        right: { value: share, why: `Each old double strand has two marked strands, and those end up in two different new ones. So ${2 * start} out of ${num(all)} are marked, which is ${num(share)}%.` },
        wrong: [
          { value: share / 2, why: "You followed the old double strand as one piece. But it comes apart, and each of its two strands gets a new partner.", mistake: "one-part-only", work: [`${start} out of ${num(all)} = ${num(share / 2)}%`] },
          { value: 100 / n, why: "You let the share shrink evenly. But every division doubles the number of double strands.", mistake: "grows-evenly", work: [`100 ÷ ${n} = ${num(100 / n)}%`] },
          { value: 0, why: "Nothing gets rid of the old strands. Each one stays whole and gets a new partner.", mistake: "one-part-only" },
          { value: 100, why: "That's only right after the first division. After that, more and more double strands are entirely new.", mistake: "stopped-early" },
        ].filter((w) => w.value > 0),
        typed: { unit: "%", hint: "What happens to the two old strands when the double strand comes apart? How many double strands are there in the end?" },
        solution: [`Every division doubles the number: ${num(start)} × ${Array(n).fill(2).join(" × ")} = ${num(all)} double strands.`, "To make a copy, the two strands come apart, and each one gets a new partner made from ordinary atoms.", `So the ${2 * start} marked strands stay whole and sit in ${2 * start} different double strands.`, `${2 * start} out of ${num(all)} is ${num(share)}%.`],
        sense: "This experiment was done in 1958, with heavy nitrogen as the mark, and the numbers came out just like this.",
        proof: () => { let pairs = Array.from({ length: 1 }, () => [1, 1]); for (let i = 0; i < n; i++) pairs = pairs.flatMap(([a, b]) => [[a, 0], [b, 0]]); return (100 * pairs.filter(([a, b]) => a + b > 0).length) / pairs.length; },
      };
    },
    () => {
      const chain = r.some(WRITTEN, r.pick([3, 4])), ways: number[] = chain.map((c) => c[1]), right = ways.reduce((a, b) => a * b, 1), sum = ways.reduce((a, b) => a + b, 0);
      if (right < 8) return null;
      return {
        question: `Most amino acids can be written in several ways. A short chain reads ${chain.map((c) => c[0]).join(", ")}. ${chain.map((c) => `For ${c[0]} there ${c[1] === 1 ? "is 1 word" : `are ${c[1]} words`}`).join(". ")}. How many different stretches of DNA spell out exactly this chain?`,
        right: { value: right, why: `Every way to write the first one goes with every way to write the others: ${ways.join(" × ")} = ${right}.` },
        wrong: [
          { value: sum, why: "You added the ways. But each way to write one amino acid can go with each way to write the next.", mistake: "grows-evenly", work: [`${ways.join(" + ")} = ${sum}`] },
          { value: 64 ** ways.length, why: "That counts all possible stretches of this length. Most of them spell a different chain.", mistake: "one-part-only", work: [`${Array(ways.length).fill(64).join(" × ")} = ${num(64 ** ways.length)}`] },
          { value: 1, why: "The chain does fix the order of the amino acids. But it doesn't fix the letters, because several words can mean the same thing.", mistake: "one-part-only" },
        ],
        typed: { unit: "stretches", hint: "Take just the first two amino acids. How many ways are there to write both?" },
        solution: [`You can write each amino acid independently of the others.`, `So the numbers of ways multiply: ${ways.join(" × ")}.`, `That gives ${right} different stretches that mean the same thing.`],
        sense: "That's why a changed letter in the DNA often doesn't change the protein at all.",
        proof: () => { let lines = [""]; ways.forEach((w, i) => { lines = lines.flatMap((l) => Array.from({ length: w }, (_, j) => `${l} ${i}.${j}`)); }); return new Set(lines).size; },
      };
    },
    () => {
      const [story, G, whose] = r.pick(GENOMES), part = r.pick([1, 1, 10]), size = G / part, n = Math.ceil(Math.log(size) / Math.log(4) - 1e-9), more = size / 4 ** n, less = size / 4 ** (n - 1);
      if (more > 0.85 || less < 1.2) return null;
      return {
        question: `${story} about ${large(G)} letters. You want a short piece that turns up by accident ${part === 1 ? "less than once in all of it" : `fewer than ${part} times in all of it`}. If the letters were in random order, how many letters long would the piece have to be, at least?`,
        right: { value: n, why: `Each letter multiplies the number of different pieces by 4. With ${n} letters there are ${large(4 ** n)}, more than the ${large(size)} you need. With ${n - 1} there are only ${large(4 ** (n - 1))}.` },
        wrong: [
          { value: size / 4, why: "You let each letter add 4 more pieces. But each letter multiplies the number by 4, so a short piece is enough.", mistake: "grows-evenly", work: [`${large(size)} ÷ 4 = ${large(size / 4)}`] },
          { value: n - 1, why: `That gives only ${large(4 ** (n - 1))} different pieces, so each one turns up about ${num(less * part, 2)} times.`, mistake: "stopped-early", work: [`4 taken ${n - 1} times is ${large(4 ** (n - 1))}`] },
          { value: 3, why: "Three letters are enough to name an amino acid. But there are only 64 words like that, and each one turns up again and again.", mistake: "one-part-only", work: [`${large(G)} ÷ 64 = ${large(round(G / 64, 2))} times each`] },
        ],
        typed: { unit: "letters", hint: "How many different pieces are there with 1 letter, 2 letters, 3 letters? When are there more of them than places in the DNA?" },
        solution: [
          `Each letter of the piece multiplies the number of different pieces by 4. The DNA has about ${large(G)} places where a piece can begin.`,
          `If all pieces are equally common, each one turns up ${large(G)} divided by that number of times. So we need more than ${large(size)} different pieces.`,
          `Ten letters give about a million, and each letter more or less is a factor of 4. With ${n - 1} letters there are ${large(4 ** (n - 1))}, and with ${n} letters ${large(4 ** n)}.`,
          `So ${n} letters are enough.`,
        ],
        sense: `That's a very short piece, considering how long the DNA of ${whose} is. Laboratories use pieces of about 20 letters to find a single gene.`,
        proof: () => { let length = 0, times = size; while (times >= 1) { times /= 4; length++; } return length; },
      };
    },
    () => {
      const [what, N] = r.pick(PROTEINS), [who, fast] = r.pick([["a human cell", 6], ["a human cell", 5], ["a bacterium", 17], ["a bacterium", 20], ["yeast", 10], ["yeast", 8]] as const), L = 3 * N, t = N / fast;
      return {
        question: `The plan for a protein${who === "a human cell" ? ` (${what.charAt(0).toLowerCase()}${what.slice(1)})` : ""} is ${num(L)} letters long. The ribosome of ${who} adds ${fast} amino acids every second. How many seconds does it take to build one chain?`,
        right: { value: t, why: `${num(L)} letters are ${num(N)} amino acids, and ${num(N)} ÷ ${fast} = ${num(t)} s.` },
        wrong: [
          { value: L / fast, why: `You divided the letters by ${fast}. But the ribosome adds ${fast} amino acids a second, and each one takes three letters.`, mistake: "one-part-only", work: [`${num(L)} ÷ ${fast} = ${num(L / fast)} s`] },
          { value: N * fast, why: "You multiplied. But a faster ribosome should need less time.", mistake: "upside-down", work: [`${num(N)} × ${fast} = ${num(N * fast)}`] },
          { value: N, why: `${num(N)} is the number of amino acids. There's one more step: how long do they take?`, mistake: "stopped-early", work: [`${num(L)} ÷ 3 = ${num(N)}`] },
        ],
        typed: { unit: "s", hint: "Count the amino acids first. How many letters does each one take?" },
        solution: [`It takes three letters to name one amino acid: ${num(L)} ÷ 3 = ${num(N)} amino acids.`, `The ribosome adds ${fast} of them every second.`, `${num(N)} ÷ ${fast} = ${num(t)} seconds.`],
        sense: t > 90 ? "That's a long wait for one molecule, so many ribosomes work on the same plan at once, one behind the other." : "That's quick for a chain where every link has to be the right one.",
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
        question: star ? `${who} spreads out the light of a star and finds dark lines at ${list(seen)} nanometers. In the laboratory, ${yes} takes out the colors at ${list(LINES[yes])}, and ${no} takes out the ones at ${list(LINES[no])}. What does this show?`
          : `An old lamp has no label. ${who} spreads out its light and finds bright lines at ${list(seen)} nanometers. ${capital(yes)} is known to shine at ${list(LINES[yes])}, and ${no} at ${list(LINES[no])}. What does this show?`,
        right: [`It contains ${yes}, but we can't tell about ${no}`, `All four lines of ${yes} are there. For ${no} there's only the one at ${one}, and another element may have made that.`],
        wrong: [
          [`It contains both ${yes} and ${no}, since each has a line there`, `Only one of the four lines of ${no} is there. If ${no} made it, where are the other three?`, "one-match"],
          [`It contains ${no}, because its line at ${one} is clearly there`, `One line can be a coincidence. The other three lines of ${no} are missing, but all four of ${yes} are there.`, "one-match"],
          [`Nothing at all without a ${star ? "sample" : "bit of the gas"}`, "The light has already brought the message. A set of lines is as good as a signature.", "only-by-trying"],
        ],
        solution: [`Check ${yes}: ${list(LINES[yes])}. All four are in the light.`, `Check ${no}: ${LINES[no].map((l) => `${l} ${l === one ? "yes" : "no"}`).join(", ")}.`, `So we've found ${yes}, and the line at ${one} needs another explanation.`],
        sense: "With all the elements and ions there are, two of them sometimes have lines that fall close together.",
        because: `Take ${yes} away, and four lines have nothing to explain them. Take ${no} away, and it's only one.`,
      };
    },
    (r) => {
      const what = r.pick(["calcium", "sodium", "hydrogen", "magnesium", "nickel"]);
      return {
        question: `Nobody has ever been to a star. How do we know that some of them contain ${what}?`,
        right: [`Their light is missing exactly the colors of ${what}`, "Every element takes out its own set of colors. If the whole set is missing from the starlight, the element is there."],
        wrong: [
          [`We assume it, because the Earth has ${what} and formed in the same way`, "That would be a fair guess, but we don't have to guess. The light could have shown us that it isn't there.", "sounds-likely"],
          ["A probe brought some back", "No probe has ever come near another star. The light comes here by itself.", "only-by-trying"],
        ],
        solution: [`In the laboratory, ${what} takes out certain colors, always the same ones.`, "Spread out the light of the star and look for dark lines in the same places.", "They're there, each in its place, and a match like that can't be an accident."],
        sense: "It works no matter how far away the star is, as long as enough of its light gets here.",
        because: "The same test says no for other elements in the same star. So it's a real test, and it doesn't just say yes to everything.",
      };
    },
  ],
  2: [
    (r) => r.pick<Case>([
      {
        question: "The light from the Sun's surface shows no dark lines of helium. What does that tell you?",
        right: ["Not much yet, because it could be there and not show", "The surface is too cool for helium to take out any light we can see. About a quarter of the Sun's weight is helium all the same."],
        wrong: [["There is no helium in the Sun", "It was found there, in the hotter gas at the Sun's edge, even before anyone found it on Earth.", "unseen-absent"], ["Nobody can know, because no one can take a sample there", "We don't need a sample. Light from hotter gas on the Sun does show the lines of helium.", "only-by-trying"]],
        solution: ["You only see a line if two things come together: the element is there, and the gas has the right temperature.", "For helium, the surface of the Sun is too cool.", "So the missing lines don't settle it. You have to look at hotter gas, and there helium shows up."],
        sense: "The name comes from the Greek word for the Sun, because that's where people saw it first.",
        because: "Hotter stars, made of much the same mixture, do show strong helium lines. So the lines depend on the temperature as well.",
      },
      {
        question: "Hydrogen lines are very strong in the light of a star at 10,000 degrees. In the light of the cooler Sun they're weaker. Both stars are mostly hydrogen, so what makes the difference?",
        right: ["How hot the gas is that the light passes through", "Only atoms that have been knocked up to the right rung take out these colors, and that depends on the temperature."],
        wrong: [["The Sun must have much less hydrogen", "Both are mostly hydrogen. You can get a weak line from a lot of gas if few of its atoms are ready to show it.", "unseen-absent"], ["Hotter stars make more hydrogen, since heat makes everything stronger", "Heat doesn't make hydrogen. Stars actually use it up inside. And in even hotter stars, the lines get weaker again.", "sounds-likely"]],
        solution: ["The set of lines tells you which element is there.", "How strong they are depends on two things: how much of the element there is, and how many of its atoms are on the right rung.", "At 10,000 degrees, far more hydrogen atoms are on that rung than in the cooler Sun."],
        sense: "So the lines are a thermometer as well as a signature.",
        because: "Heat up some hydrogen in the laboratory. The amount stays the same, but these lines get stronger.",
      },
    ]),
    (r) => {
      const [glow, what] = r.pick([["the Sun's disk", "the thin glowing gas at the Sun's edge"], ["a bright lamp", "a thin glowing gas of sodium, less hot than the lamp"], ["a hot star", "a cloud of gas in front of it"]] as const);
      return {
        question: `The light of ${glow} shines through ${what}, and you see dark lines. Now somebody covers the bright light behind, so that only the gas itself is left to see. What do you find when you spread out its light?`,
        right: ["Bright lines where the dark ones were", "The gas gives off the same colors it takes out. Before, its own faint light was lost against the bright background."],
        wrong: [["Nothing at all", "It did look dark at these colors, but only next to the brighter light behind it. The gas was glowing the whole time.", "unseen-absent"], ["All colors except the ones that were dark", "That sounds reasonable, but a thin gas doesn't give off every color. It only gives off its own set.", "sounds-likely"]],
        solution: ["An atom can take in and give off only certain colors, and it's the same set both ways.", "With a brighter light behind it, the gas takes these colors out, so they look dark.", "Without that light, only the glow of the gas is left. It has the same colors, now bright on a dark background."],
        sense: "During a total eclipse of the Sun, you can watch the dark lines flash up bright for a few seconds.",
        because: "The dark lines were never completely black. Part of what's left in them is the faint light of the gas.",
      };
    },
    (r) => {
      const [thing, how] = r.pick([["the Moon", "moonlight"], ["the planet Venus", "the light of Venus"], ["a white cloud", "the light of a white cloud"]] as const);
      return {
        question: `Spread out ${how}, and you find nearly the same dark lines as in sunlight. What's the best explanation?`,
        right: [`It's sunlight that bounces off ${thing}`, "The lines were made at the Sun, and bouncing off something doesn't wash them out."],
        wrong: [[`${capital(thing)} is made of the same gas as the Sun`, "The match is real, but it tells you where the light was made. You also have to ask what happened to it on the way here.", "one-part-only"], [`${capital(thing)} is a small sun`, "It sounds natural, since it's so bright. But then it would also shine on the side turned away from the Sun.", "sounds-likely"]],
        solution: ["The lines show what gas the light has passed through.", "Here we find the whole set of lines from the Sun, all in the right places and just as strong.", `So this light comes from the Sun. ${capital(thing)} just reflects it to us.`],
        sense: "A white wall at noon shows the lines of the Sun too, and nobody would mistake it for a star.",
        because: "When sunlight doesn't reach it, the light and all its lines are gone together.",
      };
    },
  ],
  3: [
    (r) => {
      const f = r.pick([1.01, 1.02, 1.03, 1.04, 1.05, 1.08, 1.1]), el = r.pick(["hydrogen", "helium"] as const), seen = LINES[el].map((l) => Math.round(l * f));
      return {
        question: `In the light of a distant galaxy there are dark lines at ${list(seen)} nanometers. In the laboratory, ${el} has them at ${list(LINES[el])}. Divide each by its partner, and you get about ${num(f)} every time. What's the best way to read this?`,
        right: [`It's ${el}, with all its light stretched ${num(f)} times`, "Getting the same factor for all four lines is no accident. The pattern is there, just longer."],
        wrong: [
          [`It's not ${el}, because not one of the lines is in its place`, "Look at the whole pattern. If it were another element, the four factors would all be different.", "unseen-absent"],
          ["Out there the atoms follow other rules than here", "Then there'd be no reason for all four to share one factor. The same atoms and stretched light explain everything at once.", "rules-or-effort"],
        ],
        solution: ["Don't look at single lines, look at the whole set.", `${seen.map((s, i) => `${s} ÷ ${LINES[el][i]}`).join(", ")}: each is about ${num(f)}.`, `So the pattern of ${el} is there, with every wavelength ${num((f - 1) * 100, 2)}% longer.`, "Light gets stretched when its source moves away from us. A later lesson shows how."],
        sense: "A tune played in a lower key is still the same tune.",
        because: "Otherwise four separate numbers would all have to give the same factor by chance, and we see the same thing in thousands of galaxies.",
      };
    },
    (r) => {
      const age = r.pick([2, 3, 5]);
      return {
        question: `The element technetium always falls apart in the end. Even for its longest-lived kind, half of it is gone every 4 million years. We see its lines in an old star that has been around for ${age} billion years. What does that tell you?`,
        right: ["The star made it, and not long ago", `After ${age} billion years, nothing would be left of any that was there at the start. So there has to be a fresh supply.`],
        wrong: [
          ["It has been there since the star was formed", `It sounds natural, because that's true of most atoms in a star. But if you halve something every 4 million years, nothing is left after ${num((age * 1000) / 4)} halvings.`, "sounds-likely"],
          ["The lines must belong to something else, since such an element can't be there", "One line might. But here the whole set fits, so you have to take it seriously, however odd it sounds.", "sounds-likely"],
        ],
        solution: ["The whole set of lines is there, so the element is there.", `In ${age} billion years there's time for ${num(age * 1000)} ÷ 4 = ${num((age * 1000) / 4)} halvings. After just 100 halvings, less than one part in 10³⁰ is left.`, "So it can't be old. It was made in the star, within the last few tens of millions of years at most."],
        sense: "This was one of the first clear proofs that atoms really are made inside stars.",
        because: "If it could be left over from the beginning, we'd find it in old rocks on Earth too, and there's practically none.",
      };
    },
    (r) => r.pick<Case>([
      {
        question: "At sunset, some of the dark lines in sunlight get much stronger than at noon, while the others stay the same. What does that tell you about the ones that get stronger?",
        right: ["They are made in our own air", "The path through the Sun's gas is the same at all hours. Only the path through our air changes."],
        wrong: [["The Sun has more of these elements in the evening", "The Sun doesn't know when it's evening here. At the same moment, it's noon somewhere else.", "sounds-likely"], ["All the lines come from the Sun, so it must be a fault of the instrument", "The others don't change, so the instrument is fine. Not every line in sunlight has to come from the Sun.", "rules-or-effort"]],
        solution: ["A dark line shows that the light has passed through a certain gas. It doesn't say where that gas is.", "On its way to us, sunlight passes through two: the outer gas of the Sun and our air.", "At sunset the path through the air is many times longer, but the path through the Sun's gas hasn't changed.", "So the lines that get stronger belong to the air, mostly to oxygen and water."],
        sense: "From a satellite above the air, you don't see these lines at all.",
        because: "On a high mountain, with less air above you, the same lines are weaker, even though it's the same Sun.",
      },
      {
        question: "In 1869 people saw a green line in the light of the Sun's outermost, very thin gas. It didn't fit any lamp in any laboratory. What was the fair conclusion?",
        right: ["An unknown element, or a known one in an unknown state", "Both were possible. It took seventy years to find out that it was iron, so hot that it had lost 13 electrons."],
        wrong: [["It must be a new element, just as it had been with helium the year before", "That had worked once, and people gave this one a name too. But a single line can't prove it.", "one-match"], ["The laws of light must be different there, so far from any laboratory", "That should be the very last thing to try. The other lines from there fit the laws we know.", "rules-or-effort"]],
        solution: ["If a line doesn't fit any lamp, that only shows that no lamp so far has had these atoms in this state.", "The set of lines depends on the electrons, so an atom that has lost some of them has a new set.", "That leaves two possibilities: a new element, or a known one that's much hotter than in any lamp.", "Here it was the second. The gas is at more than a million degrees, which nobody had expected."],
        sense: "With helium it went the other way. That unknown element was real, and it was found on Earth in 1895.",
        because: "Later the table of elements had no empty place left for a new light element, so a new one looked less and less likely.",
      },
      {
        question: "A planet passes in front of its star, as seen from here. During these hours, and only then, the star's lines of sodium get a tiny bit darker. What does this show?",
        right: ["The planet has a layer of gas with sodium in it", "During these hours, some of the starlight passes through the planet's air, and that air leaves its mark too."],
        wrong: [["The star has a little more sodium for these hours", "A star doesn't change its mixture for a few hours. And why would it do that just when the planet passes?", "sounds-likely"], ["Nothing about the planet, because no one can go there and look", "The light has been there for us. It went through the planet's air and then came on to us.", "only-by-trying"]],
        solution: ["A dark line tells you what gas the light has gone through.", "Most of the time that's only the gas of the star itself.", "While the planet passes, a little of the light also goes through the rim of its air.", "If the sodium lines get darker just then, that air contains sodium."],
        sense: "This was first done in 2002. That's how people learned what's in the air of a world nobody has ever seen.",
        because: "It happens every time the planet passes, and only then. So it has to do with the planet, not the star.",
      },
    ]),
  ],
};

const chaosCases: Record<Level, ((r: Random) => Case)[]> = {
  1: [
    (r) => {
      const [two, place, noun] = r.pick([["two leaves", "drop side by side into a rushing stream", "leaf"], ["two corks", "are let go together below a waterfall", "cork"], ["two steel balls", "are dropped into a pinball machine, one after the other, from almost the same spot", "ball"], ["two soap bubbles", "drift side by side into a windy street", "bubble"], ["two snowflakes", "fall next to each other into a gusty wind", "snowflake"]] as const);
      return {
        question: `${capital(two)} ${place}. A minute later they're far apart. Why?`,
        right: ["A tiny difference at the start grew and grew", `At every bump and whirl, the ${noun} that was a hair farther to one side went a slightly different way.`],
        wrong: [
          ["It was pure chance, and no law had a say", "Each push follows the ordinary laws. It's just that here those laws make small differences bigger.", "rules-or-effort"],
          [`One ${noun} must have been quite different from the other`, "That would do it too, but you don't need it. Two that are perfectly alike drift apart just the same.", "sounds-likely"],
        ],
        solution: ["No two starts are ever exactly the same. There's always a hair of difference.", "Each whirl or bump makes this difference bigger, and the next one starts from the bigger difference.", "After enough of that, you can't tell anymore that they started together."],
        sense: "Without all the bumps and whirls, they would have stayed close together.",
        because: `Do it many times with the same ${noun}, as exactly as you can. It ends up in a different place each time.`,
      };
    },
    (r) => {
      const s = r.pick([0.2, 0.3, 0.35, 0.4, 0.15]), n = r.pick([30, 50, 100]);
      return {
        question: `A computer runs the toy weather, tomorrow = 3.9 × today × (1 − today), from ${s} for ${n} days. Then the same computer starts over from exactly ${s}. What does it get on day ${n}?`,
        right: ["Exactly the same number as before", "There's no chance in the rule. The same start leads to the same end, every time."],
        wrong: [
          ["Some other number, because this weather can't be predicted", "You can't predict it from a start that's only nearly right. But from the exact same start, it always goes the same way.", "rules-or-effort"],
          ["The same for the first days, and later something else", "For that, the starts would have to differ, even if only by a hair. Here they don't.", "rules-or-effort"],
        ],
        solution: ["Day 1 follows from the start, day 2 follows from day 1, and so on.", "Every step is plain arithmetic, and the same numbers give the same result.", `So day ${n} comes out the same.`],
        sense: "Real weather never starts twice from exactly the same state. That's why no two years are alike.",
        because: "You could write out the whole calculation on paper and check it line by line. No line leaves anything open.",
      };
    },
  ],
  2: [
    (r) => {
      const sure = r.pick(["You can look up the next hundred years of eclipses in printed tables", "You can buy a small book with the times of high tide for next summer", "Astronomers can announce the return of a comet decades ahead"]);
      return {
        question: `${sure}. But the weather three weeks from now is anybody's guess. The Moon, the planets and the air all follow the same laws of motion, so what's the difference?`,
        right: ["In the weather, small errors grow much faster", "The laws are just as good in both cases. What differs is how quickly a small error becomes a big one."],
        wrong: [
          ["The laws hold exactly in the sky and only roughly in the air", "They've been tested in air just as well. The laws aren't the weak point.", "rules-or-effort"],
          ["Astronomers have worked on it for longer", "Weather services have some of the biggest computers there are. It's not for lack of work.", "rules-or-effort"],
        ],
        solution: ["To predict something, you need the laws and the present state.", "The laws are the same, and in both cases we only know the present state approximately.", "For the Moon and the planets, an error of a kilometer is still small after years. In the air, a small error doubles within a day or two.", "So one forecast reaches far ahead, and the other only a couple of weeks."],
        sense: "Over many millions of years, even the planets can't be predicted exactly. Errors grow there too, just slowly.",
        because: "Give the computer a slightly wrong start in both cases and compare. One pair of runs stays together, and the other separates within weeks.",
      };
    },
    (r) => {
      const q = r.pick([10, 100]), now = r.pick([7, 8, 9]);
      return {
        question: `Today a forecast is good for about ${now} days. A newspaper writes: "With ${q} times better measurements, we'll see ${q} times as far, ${num(now * q)} days." What's really true?`,
        right: ["It would win a few more days, and that's all", `If the error grows tenfold every few days, a start that's ${q} times better is used up after ${q === 10 ? "one" : "two"} such ${q === 10 ? "step" : "steps"}.`],
        wrong: [
          [`The newspaper is right: ${q} times the care, ${q} times the reach`, "That would be true if the error grew by the same amount each day. But it gets multiplied each day.", "grows-evenly"],
          ["It would win nothing at all", "Weather does follow laws, and better measurements really have made forecasts longer, by about a day every ten years.", "rules-or-effort"],
        ],
        solution: ["An error at the start gets multiplied by about the same factor each day.", `Say it takes a few days to grow tenfold. Then a start that's ${q} times better is back to the old error after ${q === 10 ? "those few days" : "twice those few days"}.`, "From then on everything goes as before. So you gain some days, not a factor."],
        sense: "In the lesson's graph, the curves separate on day 11 if the starts differ by 0.001. With 0.000001, a thousand times finer, they separate on day 25. That's only two weeks more.",
        because: "Count backward from the day the forecast fails. A smaller error at the start only puts a few more steps before that day.",
      };
    },
  ],
  3: [
    (r) => r.pick<Case>([
      {
        question: "Nobody can say whether it will rain in Paris on one particular day in three months. So how can anyone say that July will be warmer there than January?",
        right: ["The average of many days doesn't depend on small errors", "A single day depends on whirls nobody can follow. The average depends on how much sunlight comes in."],
        wrong: [
          ["Nobody really can. If you can't predict the days, you can't predict their average", "Try it with a die. You can't predict one throw, but the average of a thousand will be very close to 3.5.", "rules-or-effort"],
          ["In summer the weather follows the laws more closely", "The laws are the same in every season. What helps is taking the average.", "rules-or-effort"],
        ],
        solution: ["A small error today decides which day in July will have a storm, and nobody can predict that.", "But every possible July has long days and a high Sun, and that warms all of them.", "The differences between the possible Julys mostly cancel out in the average.", "So we can know the average, even though we can't know the days."],
        sense: "In the same way, we know the pressure of a gas very well but not the path of a single molecule.",
        because: "Run the weather program a hundred times with slightly different starts. The rainy days fall differently each time, but every run has a warm July.",
      },
      {
        question: "Suppose somebody had the perfect laws and a computer without limits, but thermometers that are only good to a hundredth of a degree. Could they predict the weather for a whole year?",
        right: ["No, because the small error at the start would still grow", "The computer follows the rules perfectly, but it follows them from a start that's a little wrong."],
        wrong: [
          ["Yes, because an error of a hundredth of a degree stays a hundredth of a degree", "That sounds reasonable, and for a cup of tea it's true. But in the air, the error grows every day.", "sounds-likely"],
          ["No, because after some days pure chance takes over", "Chance never steps in and overrules the laws of the air. The trouble is in the start, not in the rules.", "rules-or-effort"],
        ],
        solution: ["The computer needs three things: the laws, enough speed and the present state.", "Here two of them are perfect. The third is off by up to a hundredth of a degree.", "That error gets multiplied each day, and after some weeks it's as big as the weather itself.", "From then on, the result is one possible weather, but not the one that comes."],
        sense: "The same goes for the toy weather, where we know the rule is perfect.",
        because: "Run this perfect computer twice, with starts that the thermometers can't tell apart. After some weeks the two disagree, so at most one of them can be right.",
      },
      {
        question: "You flip a coin, and it lands heads or tails. We know the laws of falling and turning very well. So why is a coin still good for a fair choice?",
        right: ["No hand can repeat a throw exactly enough", "The throw decides the result. But a tiny bit more speed means half a turn more in the end."],
        wrong: [
          ["A coin doesn't follow the laws of motion exactly", "It does. A machine that throws it the same way every time gets the same side nearly every time.", "rules-or-effort"],
          ["Nobody has worked out the motion of a coin in the air yet", "People have worked it out in detail. But knowing the motion doesn't help if you don't know the throw.", "rules-or-effort"],
        ],
        solution: ["In the air the coin turns over many times.", "How many times depends on the speed and the spin your hand gives it.", "A change of a few percent makes half a turn more or less, and that gives you the other side.", "No hand is that steady. So heads and tails come up almost equally often, even though the laws fix each throw."],
        sense: "That's why you want the coin to turn many times. If it only turns once, it's easy to cheat.",
        because: "Use a careful machine instead of a hand, and the coin comes down the same way again and again. So the chance was in the hand, not in the laws.",
      },
    ]),
  ],
};
const makeChaos = (r: Random, level: Level): Made | null => {
  if (level === 1 && r.chance(0.4)) {
    const k = r.pick([3.6, 3.7, 3.8, 3.9]), x = r.pick([0.1, 0.2, 0.3, 0.4, 0.6, 0.7, 0.8]), y = k * x * (1 - x);
    return {
      question: `A toy weather follows this rule: tomorrow = ${k} × today × (1 − today). Today it's at ${x}. What will it be tomorrow?`,
      right: { value: y, why: `${k} × ${x} × (1 − ${x}) = ${k} × ${x} × ${num(1 - x)} = ${num(y, 4)}.` },
      wrong: [
        { value: k * x, why: `You left out the last part, 1 − today. That's what brings high values back down.`, mistake: "one-part-only", work: [`${k} × ${x} = ${num(k * x, 4)}`] },
        { value: k * (1 - x), why: "You left out the \"today\" in the middle.", mistake: "one-part-only", work: [`${k} × ${num(1 - x)} = ${num(k * (1 - x), 4)}`] },
        { value: k * x - x, why: "You read the bracket as \"minus today\". First work out 1 − today, and then multiply by it.", mistake: "one-part-only", work: [`${k} × ${x} − ${x} = ${num(k * x - x, 4)}`] },
      ],
      typed: { unit: "", hint: "Work out the bracket first, then multiply all three." },
      solution: [`Start with the bracket: 1 − ${x} = ${num(1 - x)}.`, `Then multiply all three: ${k} × ${x} × ${num(1 - x)} = ${num(y, 4)}.`],
      sense: "It's between 0 and 1, as this weather always is. And there was no chance in it anywhere.",
      proof: () => area((s) => k * (1 - 2 * s), 0, x),
    };
  }
  if (level === 2 && r.chance(0.5)) {
    const d = r.pick([2, 3]), m = r.pick([3, 4, 5, 6]), e = r.pick([1, 2, 3, 5]), what = r.pick(["the center of a storm", "the edge of a rain cloud", "a cold front"]), end = e * 2 ** m;
    return {
      question: `A weather map shows ${what} ${e} km away from its true place. An error like that doubles about every ${d} days. How far off is the forecast for ${d * m} days ahead?`,
      right: { value: end, why: `In ${d * m} days it doubles ${m} times: ${e} × ${Array(m).fill(2).join(" × ")} = ${end} km.` },
      wrong: [
        { value: e * 2 * m, why: "You added the same amount each time. But each doubling starts from the error that's already there.", mistake: "grows-evenly", work: [`${m} × 2 × ${e} = ${e * 2 * m} km`] },
        { value: e * 2, why: `That's the error after the first ${d} days.`, mistake: "stopped-early", work: [`${e} × 2 = ${e * 2} km`] },
        { value: e * 2 ** (d * m), why: `You doubled it every day. But each doubling takes ${d} days.`, mistake: "one-part-only", work: [`${d * m} doublings of ${e} km make ${num(e * 2 ** (d * m))} km`] },
      ],
      typed: { unit: "km", hint: `How many times does it double in ${d * m} days?` },
      solution: [`${d * m} days gives you ${d * m} ÷ ${d} = ${m} doublings.`, `Go step by step, in km: ${[...Array(m + 1).keys()].map((i) => e * 2 ** i).join(", ")}.`, `So it's ${end} km off.`],
      sense: `It starts out harmless. But another ${d * m} days would make it ${num(end * 2 ** m)} km, and the map would be worthless.`,
      proof: () => { let x = e; for (let i = 0; i < m * 2000; i++) x += (x * Math.LN2) / 2000; return x; },
    };
  }
  if (level === 3 && r.chance(0.35)) {
    const [times, base, ds] = r.pick([["doubles", 2, [2, 3]], ["grows tenfold", 10, [4, 5, 6]]] as const), d = r.pick(ds), n = r.pick(base === 2 ? [2, 3, 4, 5] : [2, 3]), now = r.pick([5, 6, 7, 8, 9, 10]), extra = d * n, want = now + extra, better = base ** n, who = r.pick(["A weather service", "A harbor", "A small airline", "A fishing village"]);
    return {
      question: `The error of a forecast ${times} every ${d} days, and today the forecast is good for ${now} days. ${who} would like it to be good for ${want} days. How many times better would today's measurements have to be?`,
      right: { value: better, why: `That's ${extra} more days, and in that time the error ${times} ${n} times: ${Array(n).fill(base).join(" × ")} = ${num(better)}. The start has to be that much better to make up for it.` },
      wrong: [
        { value: want / now, why: `You let the care grow evenly with the days. But every ${d} days the error gets multiplied.`, mistake: "grows-evenly", work: [`${want} ÷ ${now} = ${num(want / now)}`] },
        { value: base * n, why: `You added ${base} for every ${d} days. But the factors multiply.`, mistake: "grows-evenly", work: [`${n} × ${base} = ${num(base * n)}`] },
        { value: n, why: `${n} is how often the error ${times} in the ${extra} extra days. Each time, the start has to be ${base} times better.`, mistake: "stopped-early", work: [`${extra} ÷ ${d} = ${n}`] },
      ],
      typed: { unit: "times", hint: `How many more days is that? How often does the error ${base === 2 ? "double" : "grow tenfold"} in that time?` },
      solution: [`They want ${want} − ${now} = ${extra} more days.`, `In ${extra} days the error ${times} ${extra} ÷ ${d} = ${n} times, so it gets ${Array(n).fill(base).join(" × ")} = ${num(better)} times as big.`, `To be no bigger than now at the end, it has to start out ${num(better)} times smaller.`],
      sense: `For ${extra} more days the measurements have to be ${num(better)} times as good, and for another ${extra} days it would be ${num(better * better)} times.`,
      proof: () => { let error = 1; for (let i = 0; i < extra * 1000; i++) error *= base ** (0.001 / d); return error; },
    };
  }
  if (level === 3 && r.chance(0.5)) {
    const d = r.pick([3, 4, 5, 6, 7]), e = r.pick([1, 10]), q = r.pick([10, 100]), limit = 1000, steps = Math.round(Math.log10((limit * q) / e)), T = d * steps, before = d * Math.round(Math.log10(limit / e));
    return {
      question: `In a forecast, the error grows tenfold every ${d} days. Today's maps are ${e} km off, and a forecast is worthless once it's off by 1,000 km. How many days ahead could it reach if the maps were ${q} times better?`,
      right: { value: T, why: `The start would be ${num(e / q)} km off. From there it takes ${steps} factors of ten to get to 1,000 km, and each one takes ${d} days, so that's ${T} days.` },
      wrong: [
        { value: before * q, why: `You let the reach grow as much as the care, ${q} times. But each factor of ten at the start is used up in ${d} days.`, mistake: "grows-evenly", work: [`${before} days × ${q} = ${num(before * q)} days`] },
        { value: before, why: `That's how far today's maps reach. The better ones win you ${T - before} more days.`, mistake: "stopped-early", work: [`${e} km to 1,000 km: ${before / d} × ${d} = ${before} days`] },
        { value: steps, why: `${steps} is how many times the error grows tenfold. Each time takes ${d} days.`, mistake: "stopped-early" },
      ],
      typed: { unit: "days", hint: "How far off are the better maps? Count the factors of ten from there up to 1,000 km." },
      solution: [`With maps ${q} times better, the forecast starts out ${e} ÷ ${q} = ${num(e / q)} km off.`, `Count the factors of ten: ${Array.from({ length: steps + 1 }, (_, i) => num((e / q) * 10 ** i)).join(", ")} km. That's ${steps} steps.`, `Each step takes ${d} days: ${steps} × ${d} = ${T} days.`, `With today's maps it was ${before} days, so you gain ${T - before} days.`],
      sense: `${q === 10 ? "Ten" : "A hundred"} times the care, and only ${T - before} more days. That's what happens when errors multiply.`,
      proof: () => { let x = e / q, days = 0; const step = 0.001, grow = 10 ** (step / d); while (x < limit * (1 - 1e-9)) { x *= grow; days += step; } return days; },
    };
  }
  return fromCases(chaosCases)(r, level);
};

const testCases: Record<Level, ((r: Random) => Case)[]> = {
  1: [
    (r) => {
      const [good, how] = r.pick([["Salt water freezes at a lower temperature than plain water", "Put both into a freezer and look"], ["Bean plants in blue light grow taller than in green light", "Grow two rows and measure them"], ["This pill brings a fever down within two hours", "Give it to half of the patients and compare"], ["A certain bright comet will come back in 2061", "Wait until then and look up"], ["Bees fly to yellow bowls more often than to red ones", "Set out bowls and count"], ["Cats sleep longer on rainy days", "Watch some cats for a month and keep a record"]] as const);
      const [b1, b2] = r.some(["Everything happens for a reason we can't know", "This stone helps everybody who's open to it", "Sooner or later you will meet somebody important", "Your dreams mean more than you think", "There's a hidden force at work that vanishes when you look for it", "Great changes are coming, if you let them"], 2);
      return {
        question: `${r.pick(PEOPLE)} has written down three claims from the internet: ${r.shuffle([good, b1, b2]).map((c) => `"${c}."`).join(" ")} Which one could be shown to be wrong, if it is wrong?`,
        right: [`"${good}"`, `It says what has to happen. ${how}, and you might find that it doesn't.`],
        wrong: [
          [`"${b1}"`, "Whatever happens, it will seem to fit. No result could ever count against it.", "counted-hits"],
          [`"${b2}"`, "Try to think of something that would prove it wrong. There's nothing, so it doesn't tell you anything.", "counted-hits"],
        ],
        solution: ["For each claim, ask what you'd have to see to say that it's wrong.", `For "${good}" there's an answer. ${how}.`, "For the other two, nothing comes to mind, because they fit every case."],
        sense: "Whether the claim is true doesn't matter yet. First it has to be possible to find out.",
        because: "Two people who disagree about this claim can agree on a test ahead of time. They could argue about the other two forever.",
      };
    },
    (r) => {
      const [claim, against, hits, odd] = r.pick([
        ["This tea helps people get over a cold sooner", "People who drink hot water get well just as quickly", "A hundred people drank it and were all well after two weeks", "Nobody can explain how a tea could do this"],
        ["Magnets in your shoes take away back pain", "Shoes with plain metal in them help just as much", "Many buyers write that they've felt better ever since", "Doctors find the idea strange"],
        ["Plants grow faster when you play music to them", "A row without music grows just as fast", "My plants had music, and they grew very well all summer", "Plants have no ears"],
        ["This stone keeps bears away", "Tents with it and without it get visited equally often", "I've carried it for many years and have never met a bear", "Nobody knows how a stone could scare a bear"],
      ] as const);
      return {
        question: `Somebody claims: "${claim}." Which finding would really count against it?`,
        right: [against, "It compares two cases that differ in just one thing. If they come out the same, the claim is wrong."],
        wrong: [
          [hits, "This looks like a success, but it doesn't tell you anything. It might have come out the same without it.", "counted-hits"],
          [odd, "Many true things sounded strange at first. That's a reason to test it, but it isn't a result.", "sounds-likely"],
        ],
        solution: ["The claim says that something is different with it than without it.", "So you have to look at both cases, and everything else about them has to be the same.", "If both come out the same, the claim has failed."],
        sense: "A lot of things end well by themselves. So a good ending alone doesn't show anything.",
        because: "If the claim were true, this finding couldn't happen. The other two could happen whether it's true or not.",
      };
    },
  ],
  2: [
    (r) => {
      const [who, says] = r.pick([
        ["A healer", "My treatment helps everyone who truly believes in it. If it didn't help you, you didn't believe enough."],
        ["A success coach", "My method makes you rich. If you aren't rich yet, your time hasn't come."],
        ["A man who can explain anybody", "If he's friendly, he's hiding his anger. If he's rude, he's showing it."],
        ["A fortune teller", "Your life is about to take a turn. Watch closely, because you may not notice it."],
        ["A man with a secret machine", "It works well, but never while somebody who doubts it is in the room."],
        ["A diet book", "The diet always works. If you aren't losing weight, you haven't really followed it."],
      ] as const);
      return {
        question: `${who} says: "${says}" What's wrong with this claim?`,
        right: ["It can't be wrong, whatever happens", "There's already an excuse for every case that doesn't fit. So it doesn't say anything about the world."],
        wrong: [
          ["It has turned out wrong too often", "It would be better if it could. Look closely: whatever happens, it claims to be right.", "counted-hits"],
          ["Nobody knows a way in which it could work", "That's a reason to doubt it, but it isn't a test. For many true things, people only found out much later how they work.", "sounds-likely"],
        ],
        solution: ["Ask what you'd have to see to prove the claim wrong.", "Take a case where it seems to fail. The claim comes with a way to explain that away.", "So there's no case left that could show a mistake, and the claim can never teach us anything."],
        sense: "Put a date and a number into it, so that it can fail. Then it would be worth testing.",
        because: "Suppose it's completely false. The world would look just the way it does if it's true, so the claim makes no difference.",
      };
    },
    (r) => {
      const [sharp, vague, name] = r.pick([
        ["Tomorrow it will rain before noon, and at noon it will be between 14 and 17 degrees", "Tomorrow the weather may have some surprises for us", "one"],
        ["The fever will be gone by Friday evening", "You'll get better, though it may take some time", "doctor"],
        ["If you drill here, you'll find water between 40 and 50 meters down", "There's water somewhere in the ground around here", "well digger"],
        ["The planet will be within one degree of this spot tonight", "There's something out there that we don't know about yet", "astronomer"],
      ] as const), flip = r.chance(0.5), [a, b] = flip ? ["second", "first"] : ["first", "second"];
      return {
        question: `Two people say what will happen. The first: "${flip ? vague : sharp}." The second: "${flip ? sharp : vague}." Both turn out to be right. Who has earned more of your trust?`,
        right: [`The ${a}, because it could easily have been wrong`, "It ruled out nearly everything else, and it still came true."],
        wrong: [
          ["Both the same, since both were right", `Count what could have gone wrong. Hardly anything could have proved the ${b} one wrong.`, "counted-hits"],
          [`The ${b}, because it sounds more careful and sensible`, "It only sounds careful because it says next to nothing. Being careful is good, as long as you still say something.", "sounds-likely"],
        ],
        solution: ["For each one, ask what would have been a miss.", `For the ${a} there were many ways to be wrong, and none of them happened.`, `For the ${b} there was hardly any, so being right is no surprise.`, "A hit only tells you something if it could have been a miss."],
        sense: `Next time you'd ask the ${a} ${name}, and you'd be right to.`,
        because: `Let somebody who doesn't know anything make both statements. The ${b} would come true again, and the ${a} probably wouldn't.`,
      };
    },
    (r) => {
      const [story, right, after] = r.pick([
        ["Mendeleev left a hole in his table and said what the missing element would be like. When somebody found it, it fit", "He said it ahead of time, and it could have failed", "His table already fit all the elements people knew"],
        ["Halley worked out that a certain comet would come back around the end of 1758. He was dead by then, but the comet came", "He said it ahead of time, and it could have failed", "His calculations already fit three visits of the comet in the past"],
        ["In 1846 two men worked out where an unknown planet had to be. On the first night of the search, it turned up close to that spot", "They said it ahead of time, and it could have failed", "Their calculations already fit the odd motion of the planet Uranus"],
      ] as const);
      return {
        question: `${story}. Why did this convince so many people?`,
        right: [right, "A claim that sticks its neck out like this and holds up has passed a real test."],
        wrong: [
          [after, "That's good, but it's easier. If you already know the facts, you can adjust things until they fit. The new case is what counts.", "counted-hits"],
          ["The idea had sounded reasonable from the start", "Many ideas sound reasonable. This one got tested, and that's the difference.", "sounds-likely"],
        ],
        solution: ["Nobody knew ahead of time how it would come out.", "The claim was so exact that nearly every other result would have been a miss.", "It came out just as predicted, and that's hard to explain by luck."],
        sense: "This is what \"tested\" means in physics: there was a real risk of being wrong.",
        because: "You can often explain the known facts in several ways. Only a few of them, if any, will also get the new case right.",
      };
    },
  ],
  3: [
    (r) => {
      const v = r.pick([3.2, 7.5, 12.4, 48, 0.62]), low = round(v * 0.97, 3), high = round(v * 1.03, 3), wide = v < 1 ? 10 : v < 20 ? 100 : 1000, thing = r.pick(["the time of a chemical reaction in seconds", "the width of a layer of gas in kilometers", "the speed of a pulse in meters per second", "the thickness of a rock layer in meters"]), flip = r.chance(0.5), [a, b] = flip ? ["second", "first"] : ["first", "second"];
      const narrow = `between ${num(low)} and ${num(high)}`, broad = `somewhere between 0 and ${num(wide)}`;
      return {
        question: `Two theories say something about ${thing}. The first says: ${flip ? broad : narrow}. The second says: ${flip ? narrow : broad}. Then somebody measures it and gets ${num(v)}. Which theory has gained more?`,
        right: [`The ${a}, because it could so easily have failed`, `Out of all the values up to ${num(wide)}, it allowed only a tiny part, and the measurement fell right into it.`],
        wrong: [
          ["Both the same", `The result does fall in both ranges. But a hit is only worth as much as the miss that was possible, and the ${b} one could hardly miss.`, "counted-hits"],
          [`The ${b}, because a wide range is more likely to be true`, "It is safer, that's true. But it's only safe because it says so little.", "sounds-likely"],
        ],
        solution: [`The ${a} theory allows a range of ${num(high - low)}, and the ${b} one a range of ${num(wide)}.`, `If the value could be just anywhere, it would land in the ${a} range only about once in ${num(round(wide / (high - low), 2))} tries.`, "It did land there, so it's probably not luck.", `The ${b} would have been right in any case, so we don't know any more about it than before.`],
        sense: "That's why physicists value narrow claims, such as a number that's right to nine places.",
        because: `Suppose both theories are wrong. Then the ${a} one would almost surely have failed here, and the ${b} one would still look fine.`,
      };
    },
    (r) => {
      const n = r.pick([200, 1000, 5000]), [law, place] = r.pick([["A law about how gases behave", "at very high pressure"], ["A law about the motion of planets", "very close to the Sun"], ["A law about friction", "at very high speeds"], ["A law about how metals conduct", "in extreme cold"]] as const);
      return {
        question: `${law} has passed ${num(n)} tests. Now it fails ${place}. Several groups measure it again with other instruments, and the law fails each time. What should we think?`,
        right: ["It's good where it was tested, but not everywhere", "One clear miss is enough to show a limit. It doesn't undo the cases where the law was right."],
        wrong: [
          ["Nothing, because one failure can't undo that many successes", `It is ${num(n)} to 1. But tests aren't votes. The hits show where the law works, and the miss shows where it doesn't.`, "counted-hits"],
          ["The measurements must be wrong, since the law makes so much sense", "It's true that you'd suspect them first. But others have repeated them in other ways, and then the experiment has the last word.", "sounds-likely"],
        ],
        solution: ["First doubt the measurement: repeat it, with other people and other instruments.", "They did that, and the result stands.", "So the law, as it was stated, isn't true everywhere.", `But the ${num(n)} tests stand too. So a better law has to give nearly the same results there, and a different one ${place}.`],
        sense: "This happened to Newton's laws, and we still use them for bridges and rockets.",
        because: "The law claimed to hold everywhere. If it fails in even one place, that claim is false.",
      };
    },
    (r) => {
      const [first, second, tool] = r.pick([
        ["A small planet circles that star. The telescope we're building will show it in ten years", "A small planet circles that star, but no instrument will ever be able to notice it", "telescope"],
        ["There's an unknown animal in this deep trench. A lamp and a camera on a long cable will show it", "There's an unknown animal in this deep trench that always hides before anyone looks", "camera"],
        ["There's an unknown particle. If it exists, a detector of this size will catch about ten of them a year", "There's an unknown particle that leaves no trace in anything at all", "detector"],
      ] as const), flip = r.chance(0.5), [a, b] = flip ? ["second", "first"] : ["first", "second"];
      return {
        question: `Compare two claims. The first: "${flip ? second : first}." The second: "${flip ? first : second}." Nobody can check either one today. Are they equally good?`,
        right: [`No, only the ${a} can ever be shown to be wrong`, `If the ${tool} finds nothing, the ${a} claim is in trouble. The ${b} one would be fine either way.`],
        wrong: [
          ["Yes, both are worthless, because nobody has seen it yet", `Something we haven't tested yet isn't the same as something we can't test. The ${a} one tells us exactly how to do it.`, "only-by-trying"],
          ["Yes, both sound possible", "Many things sound possible. What counts is whether we'll ever be able to find out.", "sounds-likely"],
        ],
        solution: ["For each claim, ask what would prove it wrong.", `For the ${a}, that's easy: the ${tool} is ready and shows nothing.`, `For the ${b} there's nothing, because it has excused itself from every test ahead of time.`, `So the ${a} is a real claim waiting for its test, and the ${b} isn't.`],
        sense: "Some claims have to wait a long time. One particle was proposed in 1930 and only caught in 1956.",
        because: `The ${a} claim tells people what to build and when to give up. The ${b} doesn't change anything anyone would do.`,
      };
    },
    (r) => {
      const well = r.pick([80, 85, 90]), what = r.pick(["cold drops", "a throat spray", "a cough syrup", "herbal pills"]);
      return {
        question: `An advertisement says: "${well} out of 100 people with a cold were well again within ten days after taking ${what}." What does this show?`,
        right: ["Nothing, as long as there's no comparison", "Most colds are over within ten days anyway. We'd have to know how many people get well without it."],
        wrong: [
          [`That it helps, since there are ${well} hits and only ${100 - well} misses`, `The ${well} would only count as hits if fewer people had gotten well without the medicine.`, "counted-hits"],
          ["That it helps, because such a medicine makes sense", "It may well make sense. But that's what was supposed to be tested, and there's no test here yet.", "sounds-likely"],
        ],
        solution: ["The claim behind it is that more people get well with the medicine than without it.", `We only have half of that here: ${well} out of 100 with it.`, "To test the claim, you need a second group that gets something that looks the same but has no medicine in it.", "Only if the first group does clearly better has the medicine shown anything."],
        sense: `If ${well} out of 100 also got well in the second group, there'd be no sign that the medicine does anything.`,
        because: "You could write the same sentence about a glass of water, or about the color of your socks.",
      };
    },
  ],
};

const ideas: Idea[] = [
  {
    id: "outer-electrons", name: "The outermost electrons decide", concept: true,
    spot: "Elements are being compared: which ones are alike, what a new one will do, or why one reacts and another doesn't.",
    teach: [
      "Buses wait at a stop, one behind the other. The first has 2 seats, the next two have 8 each, and a bus shuts its doors when it's full. Hydrogen brings 1 passenger, helium 2, and so on, one more for each element. Sodium brings 11: 2, then 8, and 1 sits all alone in the third bus. Neon, just before it, brings 10, so its last bus is exactly full.",
      "Now two atoms meet. The full buses have shut their doors and only the last one is open, so that's where any giving and taking happens. A passenger sitting alone is easy to give away, and a single empty seat fills up quickly. If the last bus is full too, nothing happens at all.",
      "Go on to potassium with 19: 2, 8, 8, and again 1 alone. It's a new bus, but the situation is the same, so potassium behaves like sodium. (The third shell does have more seats, but they're higher in energy and fill up later.) That's why the table repeats. The weight hardly matters, because nearly all of it is in the nucleus, deep inside, and the nuclei of two atoms never meet.",
    ],
    see: {
      demo: { plot: "takeone" },
      guess: "The graph shows how much energy it takes to pull one electron off an atom, for the first 36 elements. (Don't worry about codes like 3s¹ for now.) Sodium is number 11, with its one lonely outer electron. Potassium is number 19, and it's heavier. Will it hold its electron more tightly or less tightly? And which other elements stand out?",
      saw: "The deep valleys are lithium, sodium and potassium, at 5.4, 5.1 and 4.3 eV, each with one electron alone in a new shell. Just before each valley there's a peak: helium, neon and argon, at 24.6, 21.6 and 15.8 eV, each with a full shell. The pattern repeats, even though the atoms get heavier nearly all the way.",
    },
    plan: [
      "Find out how many electrons are in the outermost shell. The column of the table tells you.",
      "If there are one or two, the atom gives them away. If one or two are missing, it takes them from others. If the shell is full, hardly anything happens.",
      "Look for an element in the same column that you know. It behaves the same way.",
      "To see which one does it more strongly, ask how far out the shell is.",
    ],
    say: {
      ask: "Why does potassium behave like sodium, and not like argon, which weighs nearly the same?",
      points: ["Atoms meet with their outermost electrons", "Potassium and sodium both have one electron alone in the outermost shell", "Argon has a full outermost shell", "The weight is in the nucleus and stays out of it"],
      model: "When atoms meet, only their outermost electrons touch. Potassium has one electron alone in its outermost shell, and so does sodium. Both give it away easily, so they behave alike. Argon has one electron fewer than potassium, so its outermost shell is exactly full, and it doesn't give or take any. It does weigh about the same as potassium, but that makes no difference, because the weight is deep inside, in the nucleus.",
    },
    step: "Why the habits repeat",
    before: { lesson: "what-physics-is-about", what: "what's inside an atom, and why its electrons do the chemistry" },
    make: fromCases(elementCases),
  },
  {
    id: "so-much-for-each", name: "So much for each one",
    spot: "You have a total, an amount for each second, year or kilogram, and the number of these. Two are given and you want the third. The numbers are huge, and the units don't match yet.",
    teach: [
      "Start at the market, where apples cost 3 coins per kilogram. For 4 kilograms you pay 3 × 4 = 12 coins. If you have 12 coins, you ask how many times 3 fits into 12, and you get 4 kilograms. So you multiply when you know how many there are, and you divide when you want to know how many, or how much for one.",
      "Physics is full of prices like that. A watt is one joule per second. A plate of the Earth's skin moves a few centimeters per year. And E = m c² is a price too: each kilogram of mass that disappears gives 9 × 10¹⁶ joules. To find the kilograms, ask how many times 9 × 10¹⁶ fits into the joules you have.",
      "Two things make it look hard. The units have to match, so a day has to become 86,400 seconds, and a kilometer 100,000 centimeters, before you divide. And you handle powers of ten separately from the digits. When you multiply you add the exponents, and when you divide you subtract them: 10²⁶ ÷ 10¹⁶ = 10¹⁰. The rest is just buying apples.",
    ],
    see: {
      demo: { module: "motion", params: { velocity: 2.5, acceleration: 0, time: 4 }, sliders: ["velocity", "time"] },
      guess: "This car goes 2.5 meters every second. That's its price, so much for each one. How far does it get in 4 seconds? And how many seconds does it need for 20 meters? Guess both. Then run it, set the time you guessed for the 20 meters, and run it again.",
      saw: "In 4 seconds it goes 10 m. You knew how many seconds there were, so you multiplied: 2.5 × 4. For 20 m it needs 8 seconds. There you wanted to know how many, so you divided: 20 ÷ 2.5. Watts work the same way, with joules instead of meters.",
    },
    plan: [
      "Find the price: how much for each one? Say it with its unit.",
      "Get all the units to match: seconds with seconds, centimeters with centimeters.",
      "If you know how many there are, multiply. If you want to know how many, divide.",
      "Do the digits and the powers of ten separately.",
      "Compare the result with something you know, and check which unit the question asks for.",
    ],
    say: {
      ask: "A day's food holds 10 million joules. How can a person give off no more heat than a light bulb?",
      points: ["The 10 million joules are for a whole day", "A day has 86,400 seconds", "A watt is a joule per second, so divide", "About 116 joules per second is like an old light bulb"],
      model: "Ten million joules sounds like a lot, but it has to last the whole day, and a day has 86,400 seconds. If I share the energy out evenly, each second gets about 116 joules. One joule per second is one watt, so that's 116 watts, about as much as an old-fashioned light bulb.",
    },
    step: "Checking the account",
    before: { lesson: "what-physics-is-about", what: "how to divide with powers of ten, as you did for the length of a radio wave" },
    make: makeRates,
  },
  {
    id: "pattern-runs", name: "The pattern travels, the stuff stays", concept: true,
    spot: "Something runs along a nerve, a crowd or a row, and you want to know what really moves, how fast it goes, or what happens when one spot fails.",
    teach: [
      "Set up a long row of mousetraps, so close together that each one that snaps sets off its neighbor. Touch the first one. The snapping runs down the whole row until the last trap closes, but no trap has left its place. And the last one snaps as hard as the first, because each one has its own spring, wound up ahead of time.",
      "A nerve is a row like that. Pumps in its wall push sodium out and bring potassium in, and because some of the potassium leaks back out, the inside is about 0.07 volts negative. That's the wound spring. Disturb one spot, and gates open there. Sodium rushes in through the wall, the inside turns positive, and that disturbs the next spot. Then the first spot charges itself up again, and soon it's ready once more.",
      "This also explains the speed. Every spot needs its moment, so the pulse goes only 1 to 100 meters per second, far slower than a signal in a wire. How long does a message take? Divide the distance by the speed, as you would for a train.",
    ],
    see: {
      demo: { plot: "passing" },
      guess: "Set the size of the second squeeze to 0, so there's just one squeeze in the air. At time 0 it's at −2 m, and it travels 0.34 m in each thousandth of a second (ms). When will it get to +2 m? Guess, then move the time. And has any air made this trip of 4 m?",
      saw: "It gets to +2 m at about 11.8 ms, because 4 ÷ 0.34 is 11.8. You divide the distance by the speed, as for a train. But no air has made the trip. Each bit of air got squeezed for a moment, moved by less than a hair and stayed near its place. A nerve does something like that with ions, only more slowly. At 50 m/s, the 4 m would take 80 ms.",
    },
    plan: [
      "Pick out one piece, such as one ion or one person, and follow only that one.",
      "Ask how far it moves, and in which direction. In a nerve, that's across the wall.",
      "Ask what sets off the next spot, and where the energy comes from. It was stored there ahead of time.",
      "To find a time, divide the distance by the speed of the pulse.",
    ],
    say: {
      ask: "If nothing flows along a nerve, what do you mean when you say that a signal runs through it?",
      points: ["Ions cross the wall at one spot", "That disturbs the next spot, and the same thing happens there", "Each ion moves only a tiny way", "What travels is the pattern, like the wave in a stadium"],
      model: "At one spot, small gates open and sodium ions come in through the wall. That disturbs the wall next to it, so the gates open there too, and so on down the nerve. Each ion moves only a tiny way, through the wall. What travels is the event, from one spot to the next, just like the wave in a stadium, where nobody leaves their seat.",
    },
    step: "One pulse, moment by moment",
    make: makeNerve,
  },
  {
    id: "lower-the-hill", name: "Lowering the hill",
    spot: "A reaction is slow or fast, an enzyme comes in, and you want to know about the speed, the energy or the way back.",
    teach: [
      "Frogs live in a garden with a wall around it, and the ground outside is lower. They hop around all day, mostly in small hops, but once in a very long while there's a huge one. If the wall is high, a century may pass before a frog gets over it, even though it would land lower than it started. The hops are the jiggling of heat, and the wall is the hill.",
      "An enzyme takes some stones off the top of the wall. It doesn't push any frogs, and it doesn't dig the ground outside any deeper. So a frog that gets out comes down just as far as before, and that drop is the energy that comes out. It works both ways, too. A frog outside meets the same lower wall. It just has to start from lower ground.",
      "How much faster does it get? Count in steps. High hops are so much rarer than low ones that at body temperature, each 0.1 eV off the wall lets 42 times as many frogs over. Two steps make 42 × 42, about 1,800, and three make about 74,000, because the steps multiply. That's how a small change in the hill can turn a century into half a day.",
    ],
    see: {
      demo: { plot: "enzyme" },
      guess: "Lower the hill by 0.1 eV and read off the speed: 42 times. Now guess for 0.3 eV. Will it be 126 times, or more? And will the right end of the curve come down along with the hill?",
      saw: "At 0.3 eV the graph says 75,000 times. The steps multiply, so you don't get 126: 42 × 42 × 42 is 74,088, and with 42.2, the number before rounding to 42, it's 75,000. The two ends stay where they are. The right one is 0.4 eV below the left one, with the enzyme or without it.",
    },
    plan: [
      "Draw the picture: start, hill, end. Write the energies next to it.",
      "If the question is how much energy, look only at the two ends.",
      "If it's how fast, look only at the hill, and multiply by the factor once for each step.",
      "For the way back, start from the other end. The top of the hill is the same.",
    ],
    say: {
      ask: "If an enzyme makes a reaction a million times faster, why doesn't it give a million times the energy?",
      points: ["The energy that comes out is the difference between start and end", "The enzyme doesn't change either one", "It only lowers the hill in between", "So the same energy comes out, just sooner"],
      model: "The energy that comes out is the difference between where the molecule starts and where it ends, and the enzyme doesn't move either one. It only lowers the hill between them, so a knock that's hard enough comes along much sooner. Each molecule gives the same energy as before. It just doesn't have to wait a century to do it.",
    },
    step: "A pocket that lowers the hill",
    before: { lesson: "atoms", what: "how heat shakes molecules, and why only a few of them get a hard enough knock" },
    make: makeHill,
  },
  {
    id: "letters-and-words", name: "Choices multiply",
    spot: "Letters, words and pairs: how many words there are, how many letters a message needs, or what the other strand reads.",
    teach: [
      "Think of getting dressed in the morning. You have 4 shirts and 4 pairs of pants. Each shirt goes with any of the 4 pairs, so you have 4 × 4 = 16 outfits, not 8. Add 4 hats, and each outfit comes in 4 versions, which makes 64. Every new choice multiplies everything you had before.",
      "The letters of DNA are choices like that. One letter says one of 4 things, two letters one of 16, three letters one of 64. There are 20 amino acids to name, so two letters are too few and three are enough. Since each amino acid takes three letters, 300 letters make a chain of 100.",
      "The second strand doesn't add any new choices, because across from every A there's a T, and across from every C there's a G. It's like the print of a key in wax: it has a different shape, but the key decides every detail of it. So there are as many T's as A's and as many G's as C's, and from one strand you can always write down the other.",
    ],
    plan: [
      "Decide what the question asks for: how many different words, how many letters, or the partner strand.",
      "For different words, write down the number of choices once for each place, and multiply.",
      "For letters and amino acids, count three letters for each amino acid.",
      "For the partner strand, A goes with T and C with G, so the two letters of a pair come in equal numbers.",
    ],
    say: {
      ask: "Why does the cell read three letters at a time, and not two?",
      points: ["There are 20 amino acids to name", "Two letters give 4 × 4 = 16 words, which is too few", "Three letters give 4 × 4 × 4 = 64, which is enough", "The extra words get used too, so most amino acids have several"],
      model: "The cell has to name 20 different amino acids with only 4 letters. With two letters you get 4 times 4, so 16 words, and that isn't enough. With three you get 4 times 4 times 4, so 64. That's more than the cell needs, so most amino acids have several words. So three is the shortest length that works.",
    },
    step: "A message four letters long",
    make: makeCode,
  },
  {
    id: "starlight-lines", name: "Every element signs its name", concept: true,
    spot: "Light is spread out into colors with dark or bright lines, and you want to know what's in the star, or what the lines don't tell you.",
    teach: [
      "Drive through the country with the radio on. Every station has its own place on the dial. If you find all five stations from your home town, each in its usual place, you know where you are without looking out the window. One station alone wouldn't tell you, because lots of towns have something at 101.",
      "Atoms do the same thing with light. Their electrons can only take in and give off certain colors, and each element has its own set. A thin, hot gas gives those colors off, and you see bright lines. A cooler gas in front of a brighter light takes the same colors out, and you see dark lines in the same places. So you can put the light of a star next to the light of a lamp and compare them line by line.",
      "This works better in one direction than in the other. If the whole set is there, the element is there. If it isn't, the element may be missing, or the gas may just be too cool or too hot to show it. That's how the Sun hides its helium.",
    ],
    see: {
      demo: { plot: "starlight" },
      guess: "Set the lamp to 2, helium. It has four lines, and one of them is very close to a dark line of the star, at about 589. Is there helium in the light of this star? Decide first, then read off how many of the lines were found.",
      saw: "None of the 4 lines is found. The one near 589 is at 587.6, and the star's line there belongs to sodium, as lamp 3 shows. The other three fall where the star has nothing. One near miss doesn't prove much. It's the whole set that counts.",
    },
    plan: [
      "Write down the element's whole set of lines, as you'd see them in the laboratory.",
      "Look for each one in the light. If they're all there, the element is there. If it's just one of many, it could be a coincidence.",
      "If none are there, ask whether they'd show at all at this temperature.",
      "Ask which gases the light has passed through. Each one leaves its mark.",
    ],
    say: {
      ask: "How can you know what a star is made of, if nobody can ever go there?",
      points: ["Every element takes out its own set of colors", "We know the sets from the laboratory", "The dark lines in the starlight match, all of them", "With so many lines, that can't be chance"],
      model: "The light tells us. Every element takes certain colors out of light, always the same set, and we know those sets from lamps and gases in the laboratory. If I spread out the light of a star like the Sun, I find dark lines in exactly those places. For iron alone there are hundreds, all where they should be. That can't be chance, so there's iron in the star.",
    },
    step: "Astronomy: reading starlight",
    make: fromCases(lightCases),
  },
  {
    id: "growing-errors", name: "Right rules, short forecasts", concept: true,
    spot: "You know the rules, but something is still hard to predict: weather, a river, a coin. Or an error grows, and you want to know how long a forecast holds up.",
    teach: [
      "Stand a pencil on its tip and let go. You know every law that acts on it, but you still can't say which way it will fall. A breath of air decides it, or a tilt too small to see. There's nothing wrong with the laws. They just turn a tiny difference into a big one.",
      "Now let's count. Say the error in some forecast grows tenfold every 4 days, and you start 1 km off. After 4 days it's 10 km, after 8 days 100, after 12 days 1,000, and the forecast is worthless. So you measure ten times better and start 0.1 km off. What do you win? One step, 4 days. Ten times the care gives you 4 more days, not ten times the reach.",
      "Not everything is like this. For the Moon and the planets, a small error stays small for a very long time, and we know eclipses centuries ahead. The laws are the same. What's different is how fast small differences grow.",
    ],
    see: {
      demo: { plot: "chaos" },
      guess: "With the slider at 3, the two starts differ by 0.001, and the curves separate on day 11. At 6 they differ by a millionth, a thousand times less. Will they stay together a thousand times as long, or twice as long, or something in between?",
      saw: "At 6 they separate on day 25, only two weeks later. At 9, another thousand times finer, it's day 35. So each time you measure a thousand times better, you get ten to fourteen more days. And nothing in this toy is left to chance.",
    },
    plan: [
      "First ask whether we know the rules. If we do, don't blame them.",
      "Ask how well we know the start. We never know it exactly.",
      "Ask how fast an error grows: does it multiply in each step, and by what factor?",
      "Count the steps until the error is too big. That's how far a forecast reaches.",
    ],
    say: {
      ask: "If we know the laws of air and water, why can't anybody tell me the weather for one particular day next month?",
      points: ["We know the laws, and they aren't at fault", "We never know the present state exactly", "In the weather, a small error gets multiplied day after day", "Better measurements only win a few days"],
      model: "The laws are fine. But a forecast also needs to know what the air is doing everywhere right now, and we never know that exactly. In the weather a small error doubles every day or two, so after about two weeks it's as big as the weather itself. If you measure ten times better, you only win a few days, because the error soon catches up.",
    },
    step: "The old problem nobody has solved",
    make: makeChaos,
  },
  {
    id: "able-to-fail", name: "A claim has to be able to fail", concept: true,
    spot: "Somebody claims something, and you want to know whether it says anything, how to test it, or how much a success is worth.",
    teach: [
      "You've lost your key, and two friends try to help. One says: \"It's somewhere, and you'll find it when the time is right.\" The other says: \"It's in the left pocket of your gray coat.\" The first one can't be wrong. The second one can, and you'd know within five seconds. That's exactly why only the second one is any use to you.",
      "You can test any claim this way: ask what it forbids. \"The missing element weighs about 72 times as much as hydrogen\" forbids all other weights, so it meant something when 72.6 was found. \"You'll have a good week if you're ready for it\" doesn't forbid anything at all.",
      "So the best claims are the ones that stick their necks out and are still standing. A claim that failed was at least a real one, and we learned something from it. A claim that can never fail doesn't teach us anything, no matter how good it sounds or how often it seems to fit.",
    ],
    plan: [
      "Say in your own words what the claim forbids. What can't happen if it's true?",
      "If it doesn't forbid anything, stop here. It doesn't say anything about the world.",
      "If it does, look for exactly that case, and compare with what happens without the thing.",
      "Judge a success by how easily it could have been a miss.",
    ],
    say: {
      ask: "My horoscope is right nearly every week. Isn't that proof?",
      points: ["Ask what would count as a wrong horoscope", "It is written so that nearly every week fits", "A hit only counts if a miss was possible", "A real test: can people pick out their own horoscope from twelve?"],
      model: "Ask yourself what your week would have to be like for the horoscope to be wrong. It says things that fit nearly any week, so of course it fits yours. Being right only counts if you could have been wrong. Here's a real test: cut out all twelve without the names, and see whether people can find their own. That could fail.",
    },
    step: "Able to be wrong",
    before: { lesson: "what-physics-is-about", what: "how a guessed rule gets tested, and why the experiment has the last word" },
    make: fromCases(testCases),
  },
];

export const coach: LessonCoach = {
  lesson: "physics-and-other-sciences", mistakes, ideas,
  questions: {
    // Sodium and potassium both react violently with water. Rubidium stands just below them.
    "1mx6ktu": {
      idea: "outer-electrons", level: 2, options: [{ mistake: "weight-decides" }, { mistake: "only-by-trying" }, null],
      solution: ["Rubidium is in the same column as sodium and potassium, so its outermost shell is filled the same way, with just one electron.", "That electron is what the water meets, and all three metals give it away easily.", "So rubidium should react violently too.", "Its electron is even farther from the nucleus, so it's held more loosely. That should make rubidium the fiercest of the three."],
      sense: "People have tried it, and that's what happens. Rubidium can burst into flame even in damp air, so it's kept in sealed glass.",
    },
    // A person eats food worth about 10 million joules a day.
    "38x1vc": {
      idea: "so-much-for-each", level: 2,
      typed: [
        { value: 416667, why: "That's how many joules there are in each hour. A watt is a joule per second, so you have to turn the hours into seconds.", mistake: "lost-unit", work: ["10,000,000 ÷ 24 = 416,667"] },
        { value: 2778, why: "You divided by 3,600, the seconds in one hour. But the energy is spread over a day, which has 86,400.", mistake: "lost-unit", work: ["10,000,000 ÷ 3,600 = 2,778"] },
        { value: 6944, why: "You divided by the minutes in a day. That gives you joules per minute.", mistake: "lost-unit", work: ["24 × 60 = 1,440", "10,000,000 ÷ 1,440 = 6,944"] },
        { value: 8.64e11, why: "You multiplied by the seconds. But a single second can't get more than the whole day.", mistake: "upside-down", work: ["10,000,000 × 86,400 = 8.64 × 10¹¹"] },
        { value: 0.00864, why: "You divided the wrong way around. You're sharing out the joules among the seconds, so the joules go on top.", mistake: "upside-down", work: ["86,400 ÷ 10,000,000 = 0.00864"] },
      ],
      solution: ["A watt is one joule per second. So the question is how many joules each second gets.", "The 10,000,000 joules are spread over the 86,400 seconds of a day.", "10,000,000 ÷ 86,400 is about 116 joules per second, which is 116 W."],
      sense: "That's like an old-fashioned light bulb. Thirty people in a classroom make about 3,500 W, as much as two electric heaters.",
    },
    // What carries a signal along a nerve?
    "16manyu": {
      idea: "pattern-runs", level: 1, options: [{ mistake: "wire-picture" }, null, { mistake: "stuff-travels" }],
      solution: ["Pumps have crowded sodium outside the nerve, and the inside is a little negative because potassium leaks out.", "At a disturbed spot, gates open and sodium ions rush in through the wall. For a moment the inside is positive there.", "That disturbs the wall next to it, the same thing happens there, and so on.", "So ions cross the wall at one spot after another. What travels along the nerve is the pattern."],
      sense: "The speed fits, too. 1 to 100 m/s is far too slow for a wire, and far too fast for something drifting through a thin tube.",
    },
    // A change goes downhill in energy but is very slow. You add the right enzyme.
    "1cn8c1f": {
      idea: "lower-the-hill", level: 1, options: [null, { mistake: "speed-for-amount" }, { mistake: "enzyme-as-fuel" }],
      solution: ["Draw it: a start, a hill, and an end that's lower.", "The energy that comes out is the difference between the start and the end. The enzyme doesn't change either one, so this stays the same.", "The hill decides how often a molecule gets a knock that's hard enough to carry it over.", "The enzyme lowers the hill. So the reaction goes faster, and nothing else changes."],
      sense: "The enzyme comes out of every round exactly as it went in. If it doesn't give anything up, it can't be a source of energy.",
    },
    // One letter of DNA can say 4 different things. How many three-letter words?
    qhkhdg: {
      idea: "letters-and-words", level: 1,
      typed: [
        { value: 12, why: "You added 4 for each letter. But each new letter gives you 4 versions of every word you had before, so the choices multiply.", mistake: "grows-evenly", work: ["3 × 4 = 12"] },
        { value: 81, why: "You swapped the two numbers. There are 3 letters with 4 choices each, not 4 letters with 3 choices.", mistake: "upside-down", work: ["3 × 3 × 3 × 3 = 81"] },
        { value: 16, why: "That's right for two letters. The third one multiplies it by 4 once more.", mistake: "stopped-early", work: ["4 × 4 = 16"] },
      ],
      solution: ["The first letter can be any of 4.", "For each of those, the second can be any of 4 again. That makes 4 × 4 = 16 words of two letters.", "Each of those 16 can go on in 4 ways: 16 × 4 = 64."],
      sense: "That's more than the 20 we need. So most amino acids have several words, and three words can say \"stop here\".",
    },
    // How do we know there is iron in the Sun?
    "1eehup0": {
      idea: "starlight-lines", level: 1, options: [{ mistake: "only-by-trying" }, { mistake: "sounds-likely" }, null],
      solution: ["In the laboratory, iron vapor takes certain colors out of white light. They're always the same ones, and there are hundreds of them.", "Spread out sunlight, and you find dark lines in exactly those places.", "One line could be a coincidence. Hundreds of them, all in the right places, can't be.", "So the light has passed through iron, in the outer gas of the Sun."],
      sense: "The test could have failed. If only a few of the lines had been there, the light wouldn't have proved anything about iron.",
    },
    // The Sun sends out 3.8 × 10²⁶ joules every second.
    "1pe6wkb": {
      idea: "so-much-for-each", level: 2,
      typed: [
        { value: 0.422, why: "The digits are right. But 3.8 ÷ 9 = 0.422 still goes with 10¹⁰, and a billion is 10⁹. There's one factor of ten left.", mistake: "lost-unit", work: ["3.8 ÷ 9 = 0.422", "0.422 × 10¹⁰ kg taken as 0.422 billion"] },
        { value: 4.22e9, why: "That's the number of kilograms. The question asks for billions of kilograms.", mistake: "lost-unit", work: ["3.8 × 10²⁶ ÷ (9 × 10¹⁶) = 4.22 × 10⁹"] },
        { value: 2.37, why: "You divided 9 by 3.8. But you want to know how many times c² fits into the energy, so the energy goes on top.", mistake: "upside-down", work: ["9 ÷ 3.8 = 2.37"] },
        { value: 34.2, why: "You multiplied the 3.8 by 9. But each kilogram gives 9 × 10¹⁶ J, so to find the kilograms you divide.", mistake: "upside-down", work: ["3.8 × 9 = 34.2"] },
      ],
      solution: ["E = m c² tells you how much energy goes with each kilogram: 9 × 10¹⁶ J.", "So ask how many times that fits into the 3.8 × 10²⁶ J of one second.", "Start with the digits: 3.8 ÷ 9 = 0.422. Then the powers of ten: 10²⁶ ÷ 10¹⁶ = 10¹⁰.", "Together that's 0.422 × 10¹⁰ = 4.22 × 10⁹ kg, or 4.22 billion kg every second."],
      sense: "That's like losing a small mountain lake every second. But the Sun has 2 × 10³⁰ kg, so in 10 billion years it loses less than a thousandth this way.",
    },
    // The coasts of Africa and South America fit together like torn paper.
    "1mmvvg9": {
      idea: "so-much-for-each", level: 2,
      typed: [
        { value: 2000, why: "You divided kilometers by centimeters. Turn one into the other before you divide.", mistake: "lost-unit", work: ["5,000 ÷ 2.5 = 2,000"] },
        { value: 2, why: "You used 1,000 cm for a kilometer. It has 1,000 meters, and each of those has 100 cm.", mistake: "lost-unit", work: ["5,000 × 1,000 = 5,000,000 cm", "5,000,000 ÷ 2.5 = 2 million"] },
        { value: 2e8, why: "That's the number of years. The question asks for millions of years.", mistake: "lost-unit", work: ["500,000,000 ÷ 2.5 = 200,000,000"] },
        { value: 1250, why: "You multiplied. But if the plates moved faster, it would have taken less time, so you have to divide by the 2.5.", mistake: "upside-down", work: ["500 × 2.5 = 1,250"] },
      ],
      solution: ["A kilometer has 100,000 cm. So 5,000 km is 500,000,000 cm, or 500 million cm.", "Each year adds 2.5 cm, so ask how many years it takes to add up to all of that.", "500 million ÷ 2.5 = 200 million years."],
      sense: "That puts it in the age of the dinosaurs, and people have found fossils of the same land animals on both sides. Rocks from the sea floor say about 130 million years, so the plates must have been faster in the past.",
    },
    // We know the rules for water. Why is a rushing river still hard to predict?
    m2kj6v: {
      idea: "growing-errors", level: 1, options: [null, { mistake: "rules-or-effort" }, { mistake: "rules-or-effort" }],
      solution: ["We've known the rules for water since the 1840s, and every careful test agrees with them.", "But in rushing water, a tiny difference in one place grows from moment to moment.", "Nobody can know the start without any error, and after a short time the error is as big as the whirls themselves.", "So the trouble isn't in the rules. It's in working out where they lead."],
      sense: "In smooth, slow water the differences don't grow, and there the same rules predict everything very well.",
    },
    // A website says: "Your star sign promises a hard week."
    awyh0k: {
      idea: "able-to-fail", level: 1, options: [{ mistake: "sounds-likely" }, null, { mistake: "counted-hits" }],
      solution: ["Ask what would have to happen for the claim to be wrong.", "If you have a hard week, it was right. If you have an easy week, you were well prepared, so it was right again.", "There's no other kind of week, so nothing that could happen would count against it.", "A claim that fits everything tells you nothing about the week ahead."],
      sense: "Compare it with \"your bus will be late on Tuesday\". That can be wrong, so it does say something.",
    },
  },
};
