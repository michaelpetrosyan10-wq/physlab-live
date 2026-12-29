/** The coach for the overview lesson: testing rules, the forces and how far they reach, waves, quantum rules, and what particles are made of. */
import type { Random } from "../random";
import { area, fromCases, slope, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, num, PEOPLE, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "protect-theory", habit: "everyday", name: "Stood up for the famous theory",
    thinking: "A theory that's in all the books has passed a lot of tests, so it seems wiser to leave it alone and look for the fault somewhere else. Very often that even turns out to be right.",
    why: [
      "For two hundred years, Newton's gravity got nearly everything right. But when the orbit of Mercury was measured very carefully, a tiny difference was left over, and it never went away, no matter who measured. In 1915 a new theory of gravity explained it, so the famous one had only been a very good approximation.",
      "The planet doesn't know what's in the books. When many careful people keep finding the same thing, and a rule says something else, then it's the rule that has a hole in it.",
    ],
    fix: "Ask how good the measurement is, not how famous the theory is. Once careful people have repeated it, the theory has to give way.",
    always: "Nature has the last word, no matter how famous the theory is.",
  },
  {
    id: "all-or-nothing", habit: "limits", name: "Proven forever, or worthless",
    thinking: "In school an answer is either right or wrong. So it seems a theory should be the same: proven forever, or no good at all.",
    why: [
      "A flat map of your town is wrong, because the Earth is round. But it still gets you to the station, since over a few miles the error is tiny. You only need a globe when you plan a trip around the world.",
      "And no number of tests can prove a rule forever. A turkey that gets fed every morning has a rule with hundreds of successes behind it, right up to the day before Thanksgiving.",
    ],
    fix: "Ask two things about any rule: how exact is it, and where has it been tested? Inside those limits, go ahead and use it.",
    always: "Don't ask if a rule is perfect. Ask how good it is, and how far it goes.",
  },
  {
    id: "evenly", habit: "scaling", name: "Used the factor the wrong number of times",
    thinking: "You saw what factor something changes by, and then used it by feel. Using it once feels natural, because prices and weights work that way. And after a few questions with squares, using it twice starts to feel natural everywhere.",
    why: [
      "Hold a flashlight close to a wall, then twice as far away. The spot gets twice as wide and also twice as high, so each bit of wall gets only a quarter of the light. The factor counts twice there, and it's the same with gravity.",
      "Now think of the crests of a wave. If you shake twice as fast, you get twice as many crests in each meter. A meter only has length, so here the factor counts once. And for a box with half the length, half the width and half the height, it counts three times, so the box holds only an eighth as much.",
    ],
    fix: "Ask what the thing is spread over. Along a line the factor counts once, over an area twice, and in a volume three times. If you have a formula, check whether the quantity is squared.",
    always: "Once, twice or three times? Decide before you use the factor.",
  },
  {
    id: "force-ends", habit: "picture", name: "Thought the force stops somewhere",
    thinking: "Astronauts float, a magnet lets go of the fridge when you pull it an inch away, and you never feel anything distant tugging on you. So it's easy to think that these forces stop somewhere.",
    why: [
      "The Moon is 380,000 km away, and the Earth's gravity still holds on to it. The Sun holds Neptune, which is thirty times as far out as we are.",
      "A quarter, a ninth, a sixteenth, a hundredth: you can keep going forever and never reach zero. Astronauts don't float because gravity has run out. Up there it's still about nine tenths as strong as down here, and they float because they're falling around the Earth.",
    ],
    fix: "Gravity and the electric force only get weaker with distance. If you don't feel anything, look for another reason, like a weak source, or pushes and pulls that cancel.",
    always: "One over the distance squared gets tiny, but it never gets to zero.",
  },
  {
    id: "unseen-is-weak", habit: "everyday", name: "Thought it was weak because nobody notices it",
    thinking: "You feel gravity all day long and hardly ever notice the electric force. So of course gravity seems like the strong one.",
    why: [
      "Rub a comb and hold it over a scrap of paper, and the paper jumps up. The few extra charges on that comb are beating the gravity of the entire Earth.",
      "We don't notice the electric force because it comes in two kinds, and they cancel almost perfectly. Gravity comes in only one kind, so it always adds up, and you have a whole planet adding.",
    ],
    fix: "Before you call a force weak, ask whether something cancels. Two huge forces in opposite directions can leave nothing over.",
    always: "Quiet doesn't mean weak. Maybe two strong things are canceling.",
  },
  {
    id: "neutral-is-empty", habit: "names", name: "Took neutral to mean empty",
    thinking: "\"Neutral\" sounds as if nothing is there. If there's no charge on the outside, it seems there can't be any charges inside either.",
    why: [
      "If you have 500 dollars in the bank and owe somebody 500 dollars, you're worth zero. That's not the same as never having had any money at all.",
      "A comb shows the same thing. It's neutral before you rub it, and rubbing doesn't make any charge. It just moves some electrons from your hair to the comb, so they must have been there all along.",
    ],
    fix: "When you read \"neutral\", think: the plus and the minus add up to zero. Then ask how many there are of each.",
    always: "Neutral means equal amounts, not none.",
  },
  {
    id: "zeros-lost", habit: "units", name: "Lost track of the zeros",
    thinking: "Your digits are right. But somewhere between centimeters, meters and kilometers, or in a power of ten, some zeros disappeared or snuck in. With this many zeros, nobody can spot that at a glance.",
    why: [
      "Compare your answer with something you know. If your router's waves came out as long as a truck or as short as a speck of dust, you'd notice that they don't go with an antenna the size of a finger.",
      "And you can count zeros. A hundred is 10² and a thousand is 10³. A kilometer is 1,000 meters of 100 centimeters each, so to get from one to the other you need 3 + 2 = 5 zeros.",
    ],
    fix: "Go through meters every time. Write each step as a power of ten, then add or subtract the powers.",
    always: "Turn everything into meters first, and count the zeros.",
  },
  {
    id: "wrong-way", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers, but they got combined the wrong way. Maybe you multiplied where you should divide, divided upside down, or added where you should multiply.",
    why: [
      "Try making one number huge and see what happens. If you shake much faster, the crests have to crowd together. So if your formula makes the wave longer, it's upside down.",
      "It works for the carrier of a force too. A heavier one can't get as far, so putting in a larger mass has to give you a shorter reach.",
    ],
    fix: "First say in words which way it goes, like \"more of this gives less of that\". Then check that your formula agrees.",
    always: "Does more of this give less of that? Say it before you calculate.",
  },
  {
    id: "stopped-early", habit: "reading", name: "True, but not what was asked",
    thinking: "The number you got really does mean something. But it's either a step on the way to the answer, or the answer to a slightly different question.",
    why: [
      "Take the question about the router, which asks for centimeters. In meters, 0.125 is right too, but if you cut an antenna to 0.125 cm, all you'd have is a crumb of wire.",
      "So put your number into a sentence: this is the length in meters, or this is the spread in momentum, or this is how many are left. Then you can hear whether it's the one you were asked for.",
    ],
    fix: "Before you answer, say your number in a sentence, with its unit. Then compare that with the last sentence of the question.",
    always: "Say your number in a sentence, then read the question again.",
  },
  {
    id: "two-rulebooks", habit: "limits", name: "One rulebook for small, another for large",
    thinking: "Balls and planets never do anything strange, and atoms do. So it seems the quantum rules must end somewhere, and that a different set of laws takes over for large things.",
    why: [
      "A ball is made of atoms and nothing else. If every one of them follows the quantum rules, there's nothing left in the ball that could follow different ones.",
      "Nobody has found a border in experiments either. Even molecules of two thousand atoms have been made to act like waves. The rules stay the same, and it's only their effect that gets too small to see, because the mass is so large.",
    ],
    fix: "Use the same rules for everything. Put in the mass, and see how big the effect comes out.",
    always: "The rules are the same for everything. Work out how big the effect is.",
  },
  {
    id: "blame-tools", habit: "picture", name: "Blamed the instruments",
    thinking: "When something was hidden from us in the past, better instruments usually found it in the end. So it's natural to think the exact answer is already there, and we just can't see it yet.",
    why: [
      "Think of a wave. A short blip has hardly any crests, so it doesn't have an exact wavelength. That's not because your ruler is bad. There's nothing more exact there to measure.",
      "Maybe each particle secretly carries its answer with it? People have tested that with pairs of photons, because hidden answers would leave traces in the results. The simple versions of the idea have been ruled out.",
    ],
    fix: "Ask whether the thing has an exact value in the first place. In quantum physics, a spread and some chances are often all there is.",
    always: "It isn't hidden from us. It was never exact to begin with.",
  },
  {
    id: "cut-the-photon", habit: "picture", name: "Split something that only comes whole",
    thinking: "A bright beam of light really does split, with some of it bouncing and the rest going through. So it's natural to think that every bit of the light gets divided the same way.",
    why: [
      "Put a detector on each path and send very faint light. The detectors click one at a time. You never get both clicking for the same photon, and no click is ever a small one.",
      "Say 4% of the kids in a school wear a red hat. No kid is wearing 4% of a hat. The 4% is about the crowd.",
    ],
    fix: "Let each photon go one way as a whole. The percentage tells you how often that happens when you send a lot of them.",
    always: "You get a whole photon or none at all.",
  },
  {
    id: "one-of-two", habit: "part", name: "Counted one thing and missed another",
    thinking: "One thing stood out, like the speed, the size or a percentage, and you worked with that. But something quieter matters too, like the mass, a second object, or how many are still left. It's easy to miss, because often nothing in the question points to it.",
    why: [
      "The quantum rule limits the spread in momentum, and momentum is mass times velocity. The same spread means wild motion for an electron and practically nothing for a ball.",
      "Imagine a bee bumping into your bicycle, and then bumping into another bee just as fast. You don't notice a thing, but the other bee goes tumbling through the air. The bump is about the same, but the masses are very different.",
    ],
    fix: "Write down everything that's in the rule, and check off each item as you use it. If you want a velocity, find the momentum first and then divide by the mass.",
    always: "Ask what else matters here. Very often it's the mass.",
  },
  {
    id: "name-of-force", habit: "names", name: "Went by the name of the force",
    thinking: "\"Strong\" sounds like a good push, \"weak\" sounds like something you can forget, and gravity is the one we all know. So it seems the name should tell you which force is at work.",
    why: [
      "The strong force is a giant with very short arms. It only reaches across a nucleus, which is a hundred thousand times smaller than an atom, and the nuclei in your hand never get that close to the ones in a door.",
      "There's gravity between you and the door too, but it can only pull, and it's weaker than the weight of a grain of sand. So when things touch, stick, rub or burn, it's the electric force between their electrons.",
    ],
    fix: "Ask how far apart the things are, and whether the force pulls or pushes. Usually that leaves only one of the four.",
    always: "Don't go by a force's name. Go by how far it reaches.",
  },
  {
    id: "lost-signs", habit: "direction", name: "Lost track of the plus and minus signs",
    thinking: "You went by the number of pieces, or by a recipe you remembered, instead of adding up the charges one by one. With thirds, and plus and minus mixed together, it's easy to lose the thread.",
    why: [
      "Think of an elevator. If it goes up two, up two, and down one, you end up three floors higher. If it goes up two, down one, and down one, you're back where you started.",
      "Now let each floor be a third of a charge. Up, up, down is a proton with charge 1, and up, down, down is a neutron with charge 0. Both have three pieces, and it's the signs that make the difference.",
    ],
    fix: "Write the charges in a row, each with its sign, and add from left to right.",
    always: "Write every charge with its sign, then add.",
  },
  {
    id: "chance-is-promise", habit: "limits", name: "Took a chance for a promise",
    thinking: "\"4 in 100\" sounds like a plan, as if every hundred had to contain exactly four. And when it hasn't happened for a long time, it feels as if it's due.",
    why: [
      "Roll a die six times. You'd expect one six, but often you get two, and about one time in three you don't get any. There's nothing wrong with the die.",
      "A die has no memory, and neither does a photon. It doesn't know what the last hundred did. It's only when you count a great many that the share gets close to the chance.",
    ],
    fix: "Use the chance to predict the average of a large crowd. For a single one, or just a few, expect surprises.",
    always: "A chance is about the crowd, and every new try starts fresh.",
  },
];

/** Speed of light as the lesson uses it. */
const C = 3e8;
/** Large and small numbers with their power of ten: 2.4 × 10⁹. Those in between are written as usual. */
const power = (x: number, digits = 3): string => {
  if (x >= 0.01 && x < 10000) return num(x, digits);
  const n = Math.floor(Math.log10(x) + 1e-9), first = num(round(x / 10 ** n, digits));
  return `${first === "1" ? "" : `${first} × `}10${raised(n)}`;
};
/** The same, but always with a front number, for a choice that begins with it: 1 × 10⁸. */
const front = (x: number, digits = 3): string => power(x, digits).replace(/^(?=10[⁻⁰¹²³⁴-⁹])/, "1 × ");
/** What stands below a slash: in brackets when it is a product. */
const below = (text: string): string => (text.includes("×") ? `(${text})` : text);
/** A division with powers of ten, the way the lesson teaches it: front numbers, powers, and both together. `plain` says that y stands there without its power of ten. */
function divided(x: number, y: number, end: string, plain = false): string {
  const split = (v: number): [number, number] => { const n = Math.floor(Math.log10(v) + 1e-9); return [round(v / 10 ** n, 4), n]; };
  const [a, i] = split(x), [b, j] = split(y), p = i - j, both = `${num(a / b)} × 10${raised(p)}`;
  const powers = plain && j === 0 ? `, and the power is still ${num(i)}.` : `. Powers: ${num(i)} − ${paren(j)} = ${num(p)}${p === 0 ? ", which means times 1" : ""}.`;
  return `${plain && j !== 0 ? `${num(y)} is ${num(b)} × 10${raised(j)}. ` : ""}Front numbers: ${num(a)} / ${num(b)} = ${num(a / b)}${powers} Together that makes ${p === 0 || end.startsWith(both) ? "" : `${both} = `}${end}.`;
}
const TIMES: Record<number, string> = { 2: "twice", 3: "three times", 4: "four times", 5: "five times", 6: "six times", 10: "ten times" };
const PARTS: Record<number, string> = { 2: "half", 3: "a third", 4: "a quarter", 5: "a fifth", 6: "a sixth", 10: "a tenth" };

const sum = (list: readonly number[]): number => list.reduce((a, b) => a + b, 0);

const theoryCases = fromCases({
  1: [
    (r) => {
      const [rule, fits, odd] = r.pick([
        ["All metals are solid at room temperature", "Iron, gold, copper and dozens of others all are", "But mercury is a metal, and it's a liquid"], ["Water boils at 100 °C", "Hundreds of pots in a town by the sea have done just that", "But high on a mountain it boils at 90 °C, and everyone who tries it there finds the same thing"],
        ["In this board game, only one piece moves in each turn", "It's been that way for a hundred games", "Then two pieces move in a single turn, and somebody gets it on video"], ["Things get bigger when you warm them up", "Metals, air and oil all do that", "But water at 1 °C shrinks when you warm it, in every lab that tries"], ["Every swan is white", "Somebody checked three hundred of them in Europe, and they all were", "But Australia has black swans, and thousands of people have seen them"],
      ] as const);
      return {
        question: `Someone has a rule: ${rule.charAt(0).toLowerCase()}${rule.slice(1)}. ${fits}. ${odd}. What does that do to the rule?`,
        right: ["It needs a limit, or a better rule in its place", "One solid exception is enough to show that the rule isn't the whole truth. It can still be useful where it was tested."],
        wrong: [["It stands, because nearly everything agrees with it", "If a rule is supposed to hold every time, it can't have a solid exception. The many cases that fit don't make this one go away.", "protect-theory"], ["It's worthless, and we should forget about it", "It's still a good guide most of the time. It just needs a note that says where it stops working.", "all-or-nothing"]],
        solution: ["A rule is a guess, and it has to agree with what we see every time.", "Here's a case where it doesn't agree, and that case has been checked well.", "So the rule is wrong as it stands. Now comes the interesting part, which is finding out what's different about this one case."],
        sense: "Some of the biggest steps in physics started with a case that didn't fit.",
        because: "If the rule were right with no limits, this case couldn't exist, and it does.",
      };
    },
    (r) => {
      const [who, thing] = [r.pick(PEOPLE), r.pick(["the air in a tire", "the water in a river", "the sand in a dune", "the crowd leaving a stadium"] as const)], one = { "the air in a tire": "molecule", "the water in a river": "drop", "the sand in a dune": "grain", "the crowd leaving a stadium": "person" }[thing];
      return {
        question: `${who} has a rule that does a great job of predicting what ${thing} does as a whole, but it says nothing about any single ${one}. Is that good physics?`,
        right: ["Yes, because it can be tested, and it holds for the crowd", "You can check what a rule says about the whole just as well as you can check anything else."],
        wrong: [[`No, without knowing every ${one} it's only a guess`, `The rule never claimed to know about a single ${one}. What it does claim can be measured.`, "all-or-nothing"], ["Yes, and since it works, it must be true for each one as well", `Nobody has tested it on a single ${one}, and it doesn't say anything about one.`, "protect-theory"]],
        solution: ["Ask what the rule predicts. Here it's something about the whole.", "We can measure that, so the rule can be tested.", `Nobody has to follow a single ${one} to do it. The gas rule from the first lesson works the same way.`],
        sense: "An insurance company works like this. It knows about how many houses will burn down this year, but not which ones.",
        because: "Try the rule on the next hundred cases. If it were only a guess, it would fail in most of them.",
      };
    },
  ],
  2: [
    (r) => {
      const [job, size] = r.pick([["builds a bridge", "less than one part in a billion"], ["plans a train schedule", "about one part in a hundred million million"], ["throws a ball to a friend", "far less than the width of an atom"]] as const);
      return {
        question: `Einstein's rules have replaced Newton's. For a person who ${job}, the two differ by ${size}. Which rules make sense there?`,
        right: ["Newton's, as long as you know where they stop working", "They're much easier, and here the difference is far too small to measure."],
        wrong: [["Only Einstein's, because Newton's have been shown to be wrong", "Newton's rules are wrong the way a flat map of your town is wrong. Here nobody could ever notice.", "all-or-nothing"], ["Newton's, and everywhere else too, because they've worked for centuries", "Experiments show that they fail for very fast things and near very heavy stars.", "protect-theory"]],
        solution: ["Ask how big the difference is in this case.", "It's far too small to matter, so both give you the same answer.", "Then you might as well use the easier one, and remember its limit: speeds far below the speed of light."],
        sense: "It's different for the satellites that tell your phone where you are. They're fast and high up, and with Newton's rules alone they'd be off by miles after a day.",
        because: "Work it out both ways, and the two answers agree in every digit you could possibly use.",
      };
    },
    (r) => {
      const [who, law] = [r.pick(PEOPLE), r.pick([["drops a ball down a stairwell and times it by hand", "that it speeds up by 8.7 m/s² instead of 9.8"], ["weighs a piece of ice, and then the water after it melts", "that 3 grams are missing"], ["measures the current in a wire once, with an old meter", "that some of the charge gets lost along the way"]] as const)];
      return {
        question: `${who} ${law[0]}, and finds ${law[1]}. That goes against a law that's been tested thousands of times. What's the best next step?`,
        right: ["Measure again, more carefully, and look for a mistake", "One quick measurement can easily be off. The law is only in trouble if the result survives a lot of checking."],
        wrong: [["Announce that the law is wrong", "It could be. But one quick measurement doesn't outweigh thousands of careful ones.", "all-or-nothing"], ["Write down the value from the book, since that must be right", "If everyone did that, nobody could ever find a mistake in a book. The measurement counts, but it has to be a good one.", "protect-theory"]],
        solution: ["An experiment has the last word, but it has to be a careful one that other people can repeat.", "This one was done once, and there are lots of ways it could be off: a slow finger, some water left behind, an old meter.", "So repeat it, and change one thing at a time. If it still disagrees after that, things get exciting."],
        sense: "In 2011 a team seemed to have found particles going faster than light. They spent months looking for the mistake, and it turned out to be a loose cable.",
        because: "Do it ten times and the results will be scattered. How widely they scatter tells you how much you can trust any one of them.",
      };
    },
    (r) => {
      const things = r.pick(["two theories of light", "two theories of gravity", "two rules for a game", "two ideas about the weather"]);
      return {
        question: `There are ${things}, and both agree with everything anyone has seen so far. How can we find out which one is better?`,
        right: ["Test a case where they predict different things", "You can only decide between them in a place where they disagree."],
        wrong: [["Take the one that's older and better known", "Being well known isn't evidence. So far the evidence for both is the same.", "protect-theory"], ["We can't, since neither can be proven and both are just opinions", "You can't prove them forever. But you can show that one of them is wrong, and that's worth a lot.", "all-or-nothing"]],
        solution: ["Cases where both say the same thing can never decide it.", "So work out what each one says about things nobody has looked at yet, until you find a place where they disagree.", "Then do that experiment. At least one of them has to lose."],
        sense: "In 1919 there were two theories of gravity that disagreed about how much starlight bends near the Sun. So people took telescopes to an eclipse and looked.",
        because: "Imagine two maps that are the same except for one street. To find out which is right, that's the only street you need to visit.",
      };
    },
  ],
  3: [
    (r) => {
      const [bold, found] = r.pick([["It arranged the known particles in a pattern, said that one was missing, and gave its charge and mass", "In 1964 that particle turned up"], ["From a tiny irregularity in the orbit of Uranus, it worked out where an unknown planet had to be", "The planet was found in 1846, on the first night anyone looked"], ["It said that light bends around a round disk and makes a bright spot in the middle of its shadow, which sounded absurd", "Somebody looked, and there was the spot"]] as const);
      return {
        question: `Theory A explains ten known facts, but for each of them somebody had to add a new piece to it afterward. Theory B made one bold prediction. ${bold}. ${found}. Which one has earned more trust?`,
        right: ["B, because it could have failed and it didn't", "Predicting something before anyone knows the answer is a real test. Pieces you add afterward always fit."],
        wrong: [["A, because ten facts are more than one", "If you already know the facts and add a patch for each, that's no test at all. The theory had no way to fail.", "protect-theory"], ["Neither, because one success proves nothing", "It doesn't prove B forever. But it's strong support, and it's much more than A has.", "all-or-nothing"]],
        solution: ["For each theory, ask whether it could have gone wrong.", "A was patched after every fact, so it would have been made to fit no matter what people saw.", "B said something nobody expected before anyone knew the answer. If it were wrong, that would most likely have shown."],
        sense: "It's easy to paint a target around an arrow that has already landed.",
        because: "Think about the chances. A wrong theory only gets a surprising prediction right by rare luck, but with patches it passes every time.",
      };
    },
    (r) => {
      const [story, unseen] = r.pick([["Stars near the edge of a galaxy orbit so fast that the pull of the matter we can see couldn't hold them", "matter we can't see"], ["Around 1845, Uranus wasn't moving quite the way Newton's gravity said it should", "a planet nobody had seen"], ["Around 1860, Mercury wasn't moving quite the way Newton's gravity said it should", "a planet very close to the Sun"], ["Around 1930, some energy seemed to be missing when certain nuclei fell apart", "a particle nobody could detect"]] as const);
      return {
        question: `${story}. Maybe the law is wrong, or maybe the law is right and there's ${unseen}. How can we decide?`,
        right: ["Work out what else each idea predicts, and go measure that", "Something unseen would show up in other ways too, and a different law would change other cases too."],
        wrong: [["The law has passed so many tests that there must be something unseen", "That was right for Uranus and wrong for Mercury. So trusting the law isn't enough to decide it.", "protect-theory"], ["The law disagrees with one case, so we have to drop it right away", "It could be the law, or it could be that something was left out of the calculation. First find out which.", "all-or-nothing"]],
        solution: ["A prediction always needs two things, the law and a list of what's there, and either one could be wrong.", "So follow each idea further. Where exactly would the unseen thing have to be? What else would a different law change?", "Then go and look. For Uranus, a new planet turned up in just the right place. For Mercury there wasn't one, and the law had to change."],
        sense: "For galaxies, the question is still open. Many different measurements point to matter we can't see, but nobody has ever caught a piece of it.",
        because: "Each explanation has been the right one at some time. If you always picked the same one, you'd have been wrong about either Uranus or Mercury.",
      };
    },
  ],
});

/** "+2", "−1", "0", and thirds as "+2/3". `thirds` counts thirds of a proton's charge. */
const charge = (thirds: number): string => { const n = Math.abs(thirds), sign = thirds > 0 ? "+" : thirds < 0 ? "−" : ""; return sign + (n % 3 === 0 ? String(n / 3) : `${n}/3`); };
/** "+2/3 + 2/3 − 1/3": charges written in a row. */
const inARow = (list: readonly number[]): string => list.map((q, i) => (i === 0 ? charge(q) : `${q < 0 ? "−" : "+"} ${charge(Math.abs(q)).slice(1)}`)).join(" ");

/** Elements: name, number of protons, neutrons, and the electrons it usually gains or loses. */
const ELEMENTS = [["lithium", 3, 4, -1], ["oxygen", 8, 8, 2], ["fluorine", 9, 10, 1], ["sodium", 11, 12, -1], ["magnesium", 12, 12, -2], ["aluminum", 13, 14, -3], ["sulfur", 16, 16, 2], ["chlorine", 17, 18, 1], ["potassium", 19, 20, -1], ["calcium", 20, 20, -2], ["iron", 26, 30, -3], ["copper", 29, 34, -2], ["zinc", 30, 34, -2], ["bromine", 35, 44, 1], ["silver", 47, 60, -1], ["iodine", 53, 74, 1]] as const;

function ion(r: Random): Made {
  const [name, p, n, gained] = r.pick(ELEMENTS), e = p + gained, q = p - e, text = (x: number) => charge(3 * x);
  return {
    question: `${capital(/^[aeiou]/.test(name) ? "an" : "a")} ${name} atom that has taken part in a reaction holds ${p} protons, ${n} neutrons and ${e} electrons. What is its charge, in proton charges?`,
    right: { text: text(q), value: q, why: `${p} plus and ${e} minus leave ${text(q)}. The neutrons don't add anything.` },
    wrong: [
      { text: text(-q), value: -q, why: `You've got the right size. But there are ${q > 0 ? "fewer electrons than protons, so what's left over is plus" : "more electrons than protons, so what's left over is minus"}.`, mistake: "lost-signs", work: [`${e} − ${p} = ${text(-q)}`] },
      { text: "0", value: 0, why: "It would be neutral if it had as many electrons as protons. But this atom has lost or gained some electrons, so the numbers don't match.", mistake: "one-of-two", work: ["It's an atom, and atoms are neutral, so 0"] },
      { text: text(p), value: p, why: "That's only the protons. The electrons have charge too.", mistake: "one-of-two", work: [`${p} protons, so ${text(p)}`] },
      { text: text(p + n - e), value: p + n - e, why: "You counted the neutrons as plus, but they don't have any charge.", mistake: "lost-signs", work: [`${p} + ${n} − ${e} = ${text(p + n - e)}`] },
    ],
    solution: [`Protons: ${p} times +1. Neutrons: 0. Electrons: ${e} times −1.`, `Add them: ${p} − ${e} = ${text(q)}.`],
    sense: `${gained < 0 ? "It gave away" : "It took"} ${Math.abs(gained) === 1 ? "one electron" : `${Math.abs(gained)} electrons`}. We call an atom like that an ion.`,
    // Another way: pair each proton with an electron, and see what is left over.
    proof: () => { let plus = p, minus: number = e; while (plus > 0 && minus > 0) { plus--; minus--; } return plus > 0 ? plus : -minus; },
  };
}

/** Quarks with their charge in thirds: up, down, strange, charm, bottom. */
const QUARKS = [["up", 2], ["down", -1], ["strange", -1], ["charm", 2], ["bottom", -1]] as const;
function quarks(r: Random): Made | null {
  const meson = r.chance(0.35), three = Array.from({ length: meson ? 2 : 3 }, () => r.pick(QUARKS)).toSorted((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  const list: number[] = three.map(([, q], i) => (meson && i === 1 ? -q : q)), total = sum(list), count = new Map<string, number>();
  three.forEach(([name]) => count.set(name, (count.get(name) ?? 0) + 1));
  const words = meson ? `one ${three[0][0]} quark and one anti-${three[1][0]} quark` : [...count].map(([name, n]) => `${["one", "two", "three"][n - 1]} ${name}`).join(" and ").replace(/ and (?=.* and )/, ", "), kinds = [...new Set(three.map(([name]) => name))];
  const size = sum(list.map(Math.abs)), flat = meson ? three[0][1] + three[1][1] : list.length * 3;
  return {
    question: `A particle is made of ${meson ? "" : "three quarks, "}${words}. (In proton charges, ${kinds.map((name) => `${name} has ${charge(QUARKS.find((q) => q[0] === name)![1])}`).join(" and ").replace(/ and (?=.* and )/, ", ")}.${meson ? " An antiquark has the opposite charge." : ""}) What is the charge of the particle?`,
    right: { text: charge(total), value: total / 3, why: `${inARow(list)} = ${charge(total)}.` },
    wrong: [
      { text: charge(flat), value: flat / 3, why: meson ? "You gave the antiquark the same charge as its quark, but it has the opposite charge." : `You counted the pieces. But each quark has only a fraction of a whole charge${list.some((q) => q < 0) ? ", and there are minus signs too" : ""}.`, mistake: "lost-signs", work: [meson ? `${inARow([three[0][1], three[1][1]])} = ${charge(flat)}` : "Three quarks, so +3"] },
      { text: charge(-total), value: -total / 3, why: "You've got the right size, but the wrong sign.", mistake: "lost-signs" },
      { text: charge(size), value: size / 3, why: "You added up all the sizes and left out the minus signs.", mistake: "lost-signs", work: [`${inARow(list.map(Math.abs))} = ${charge(size)}`] },
      ...(total === 0 ? [] : [{ text: "0", value: 0, why: "It's only neutral if the plus and the minus are equal. Try adding them up.", mistake: "lost-signs" }]),
      ...(meson ? (total === 0 ? [{ text: "+1", value: 1, why: "That's right for a positive pion, which is an up and an antidown. This pair has different charges, so add these two.", mistake: "lost-signs", work: ["A quark with an antiquark, so +1"] }] : [])
        : total === 6 ? [] : [{ text: charge(total + 2), value: (total + 2) / 3, why: "One of the signs got flipped. Go through them one more time.", mistake: "lost-signs", work: [`${inARow(list.map((q, i) => (i === 2 ? -q : q)))} = ${charge(total + 2)}`] }]),
    ],
    solution: [`Write each charge with its sign${meson ? ", and flip the sign for the antiquark" : ""}.`, `${inARow(list)}.`, `In thirds: ${list.map((q, i) => (i ? `${q < 0 ? "−" : "+"} ${Math.abs(q)}` : num(q))).join(" ")} = ${num(total)}, so the charge is ${charge(total)}.`],
    sense: "However you put quarks together this way, the thirds always add up to a whole number. Nobody has ever found a free particle with a third of a charge.",
    // Another way: walk up and down a staircase of thirds.
    proof: () => { let at = 0; for (const q of list) for (let i = 0; i < Math.abs(q); i++) at += Math.sign(q); return at / 3; },
  };
}

/** Collisions and decays with one unseen piece: before, seen after, and the piece as [name, charge, baryon number]. */
const EVENTS = [
  ["A neutron left alone falls apart. We see a proton and an electron", [0, 1], [["a proton", 1, 1], ["an electron", -1, 0]], "an antineutrino"],
  ["Two protons crash. Afterward we see two protons, a neutron and an antiproton", [2, 2], [["two protons", 2, 2], ["a neutron", 0, 1], ["an antiproton", -1, -1]], "a pion with charge +1"],
  ["Two protons crash. Afterward we see a proton and a neutron", [2, 2], [["a proton", 1, 1], ["a neutron", 0, 1]], "a pion with charge +1"],
  ["Two protons crash with enormous energy. Afterward we see three protons", [2, 2], [["three protons", 3, 3]], "an antiproton"],
  ["A proton catches a pion with charge −1. Afterward we see a neutron", [0, 1], [["a neutron", 0, 1]], "a photon, or a pion without charge"],
  ["A muon, which is like a heavy electron with charge −1, falls apart. We see an electron", [-1, 0], [["an electron", -1, 0]], "a neutrino and an antineutrino together"],
  ["A pion with charge +1 falls apart. We see an antimuon with charge +1", [1, 0], [["an antimuon", 1, 0]], "a neutrino"],
  ["A pion with charge −1 hits a neutron. Afterward we see two neutrons", [-1, 1], [["two neutrons", 0, 2]], "an antiproton"],
  ["A photon hits a proton. Afterward we see a neutron", [1, 1], [["a neutron", 0, 1]], "a pion with charge +1"],
] as const;
function missing(r: Random): Made {
  const [story, [q0, b0], seen, name] = r.pick(EVENTS), q = q0 - sum(seen.map((x) => x[1])), b = b0 - sum(seen.map((x) => x[2]));
  const text = (c: number, n: number) => `Charge ${charge(3 * c)} and baryon number ${charge(3 * n)}`;
  const others = ([[q, b === 0 ? 1 : 0, "The charge is right. But the number of baryons has to stay the same too, with antiparticles counting as minus one.", "one-of-two"], [-q, b, "The missing piece has to bring the total back to what it was before, so you've got the wrong sign.", "lost-signs"], [0, b, "It could only have no charge if the pieces we saw already had the right total.", "lost-signs"], [1, b, "Add up the charges of the pieces we saw again, with their signs.", "lost-signs"], [-1, b, "Add up the charges of the pieces we saw again, with their signs.", "lost-signs"], [q, -b, "The charge is right, but the baryons don't add up. Remember that an antiparticle counts as minus one.", "lost-signs"]] as [number, number, string, string][]).filter(([c, n]) => c !== q || n !== b);
  return {
    question: `${story}. The detector missed something else that came out. What do we know about it? (Protons and neutrons are baryons and count as 1, their antiparticles count as −1, and everything else here counts as 0.)`,
    right: { text: text(q, b), value: text(q, b), why: `Before, the charge was ${charge(3 * q0)} and the baryon number ${charge(3 * b0)}. The missing piece has to make up the difference in both.` },
    wrong: others.map(([c, n, why, mistake]) => ({ text: text(c, n), value: text(c, n), why, mistake })),
    solution: [`Before: charge ${charge(3 * q0)}, baryon number ${charge(3 * b0)}.`, `What we saw afterward: ${seen.map(([who, c, n]) => `${who} with charge ${charge(3 * c)} and baryon number ${charge(3 * n)}`).join(", ")}.`, `Charge: ${num(q0)} − ${paren(q0 - q)} = ${charge(3 * q)} is missing. Baryon number: ${num(b0)} − ${paren(b0 - b)} = ${charge(3 * b)} is missing.`, `That fits ${name}.`],
    sense: "Nobody has to see the missing piece. Two totals that never change are enough to tell you what kind of particle it was.",
    // Another way: try every small charge and count until both totals agree.
    proof: () => { for (let c = -3; c <= 3; c++) for (let n = -3; n <= 3; n++) if (seen.reduce((t, x) => t + x[1], c) === q0 && seen.reduce((t, x) => t + x[2], n) === b0) return text(c, n); return ""; },
  };
}

/** The lesson's two lumps of copper, with other amounts and distances. */
function copper(r: Random): Made | null {
  const a = r.pick([1, 2, 3, 4, 5, 10]), b = r.pick([1, 2, 3, 4, 5, 10]), d = r.pick([1, 2, 3, 5, 10]), W = 1800, F = (W * a * b) / (d * d), many = (n: number) => (n === 1 ? "1 electron" : `${n} electrons`);
  if (a * b === 1 || d * d === a * b || F < 10) return null;
  return {
    question: `Two lumps of copper, 1 kg each, are 1 m apart. If you take 1 electron in every billion out of each lump, they push each other apart with a force equal to the weight of 1,800 tonnes. Suppose you take ${many(a)} in every billion out of the first and ${many(b)} in every billion out of the second, and put them ${d} m apart. The push now equals the weight of how many tonnes?`,
    right: { value: F, why: `The force goes as one charge times the other, so that's ${a} × ${b} = ${a * b} times as much. ${d === 1 ? "The distance hasn't changed." : `But at ${d} m it's also ${d * d} times weaker.`} That makes ${num(F)} tonnes.` },
    wrong: [
      { value: (W * (a + b)) / 2 / (d * d), why: "You added the two charges. But every charge in one lump pushes on every charge in the other, so we multiply.", mistake: "wrong-way", work: [`${num(W)} × (${a} + ${b}) / 2 = ${num((W * (a + b)) / 2)}`, ...(d === 1 ? [] : [`${num((W * (a + b)) / 2)} / ${d * d} = ${num((W * (a + b)) / 2 / (d * d))}`])] },
      { value: W * a * b, why: "You left out that they're farther apart now.", mistake: "one-of-two", work: [`${num(W)} × ${a * b} = ${num(W * a * b)}`] },
      { value: (W * a * b) / d, why: "You divided by the distance once, but it counts twice.", mistake: "evenly", work: [`${num(W)} × ${a * b} / ${d} = ${num((W * a * b) / d)}`] },
      { value: (W * a) / (d * d), why: "You only counted the first lump. The charge on the other one matters too.", mistake: "one-of-two", work: [`${num(W)} × ${a} / ${d * d} = ${num((W * a) / (d * d))}`] },
    ],
    typed: { unit: "tonnes", hint: "Change one thing at a time: first the charge of one lump, then the charge of the other, and then the distance." },
    solution: [`Every missing electron leaves a proton without a partner. So the first lump now has ${a} ${a === 1 ? "unit" : "units"} of positive charge, and the second has ${b}.`, `Every unit in one lump pushes on every unit in the other. That makes ${a} × ${b} = ${a * b} times the push: ${num(W)} × ${a * b} = ${num(W * a * b)} tonnes.`, d === 1 ? "The distance is still 1 m, so nothing else changes." : `At ${d} m it's ${d} × ${d} = ${d * d} times weaker: ${num(W * a * b)} / ${d * d} = ${num(F)} tonnes.`],
    sense: "And all of that comes from a few electrons in a billion. It shows you how well the charges around us must be balanced.",
    // Another way: from the charges themselves. A kilogram of copper holds 2.75 × 10²⁶ electrons.
    proof: () => { const unit = 2.748e26 * 1e-9 * 1.602e-19, push = (x: number, y: number, far: number) => (8.988e9 * x * unit * y * unit) / (far * far); return (W * push(a, b, d)) / push(1, 1, 1); },
  };
}
const paren = (n: number): string => (n < 0 ? `(${num(n)})` : num(n));

const chargeCases = fromCases({
  1: [
    (r) => {
      const [name, p, n] = r.pick(ELEMENTS);
      return {
        question: `${capital(/^[aeiou]/.test(name) ? "an" : "a")} ${name} atom has ${p} protons and ${n} neutrons, and it's neutral as a whole. What does that tell you about its electrons?`,
        right: [`There are ${p} of them, one for each proton`, "Neutral means that the plus and the minus add up to zero."],
        wrong: [["There are none, or it would have a charge", `Then nothing would balance the ${p} protons, and it would have a large positive charge.`, "neutral-is-empty"], [`There are ${p + n}, one for each particle in the nucleus`, "Neutrons don't have any charge, so they don't need a partner.", "lost-signs"]],
        solution: [`The protons bring ${p} positive charges, and the neutrons don't bring any.`, `To get a total of zero, there have to be ${p} negative charges too, and each electron has one.`],
        sense: `The number ${p} is what makes it ${name}. It sets the number of electrons, and with that almost all of the chemistry.`,
        because: "If you take one electron away, the atom gets pulled toward anything negative. So before that, it must have been exactly balanced.",
      };
    },
    (r) => {
      const [a, b] = r.pick([["a comb", "your dry hair"], ["a balloon", "a wool sweater"], ["a plastic ruler", "a paper towel"], ["your shoes", "the carpet"]] as const);
      return {
        question: `Before you rub ${a} on ${b}, neither one attracts anything. Afterward they both attract dust. Where did the charge come from?`,
        right: ["It was there all along, and some of it moved over", "Both had equal amounts of plus and minus, and then some electrons moved across. Now one has too many electrons and the other has too few."],
        wrong: [["Rubbing made it out of nothing", "The total charge never changes. If one side ended up negative, the other must have ended up just as positive.", "neutral-is-empty"], ["It came from the electricity that's in the air", "It works in clean, dry air too, and even better. The electrons go straight from one thing to the other.", "neutral-is-empty"]],
        solution: ["Everything is full of positive and negative charges, in equal amounts.", "Rubbing presses the two surfaces together, and one of them holds on to electrons more tightly than the other.", "So some electrons change sides. One thing ends up with too many and the other with too few, and now they have opposite charges."],
        sense: "That's also why they cling to each other afterward.",
        because: "If you put them back together and let the electrons go home, both are neutral again, with no charge left over.",
      };
    },
  ],
  2: [
    (r) => {
      const [thing, wall] = r.pick([["A rubbed balloon", "a wall"], ["A rubbed comb", "scraps of paper"], ["A charged plastic film", "the kitchen counter"], ["A charged ruler", "a thin stream of water"]] as const);
      return {
        question: `${thing} and ${wall} attract each other, even though ${wall === "scraps of paper" ? "the scraps are" : `${wall.replace(/^a /, "the ").replace("thin stream of water", "water")} is`} neutral. How can something neutral be attracted?`,
        right: ["Its charges shift, and the nearer ones win", "The opposite charges move a little closer and the like ones a little farther away, and the force is stronger at the shorter distance."],
        wrong: [["It can't, so it must have picked up some charge before", "It doesn't have to. A neutral thing contains both kinds of charge, and they can shift.", "neutral-is-empty"], ["It's the gravity between the two", "Gravity between things this small is far too weak, and it wouldn't wait until something is charged.", "unseen-is-weak"]],
        solution: ["Neutral means equal amounts of plus and minus, not none.", "The charged thing pulls the opposite charges a tiny bit closer and pushes the like ones a tiny bit away.", "The force gets weaker with the distance squared, so the pull on the near ones is a little stronger than the push on the far ones. What's left over is a pull."],
        sense: "Neutral atoms cling to each other for much the same reason.",
        because: "It works whether the charge is positive or negative. If the neutral thing had a charge of its own, one of the two would push it away.",
      };
    },
    (r) => {
      const [thing, cloth] = r.pick([["balloons", "sweater"], ["plastic rulers", "paper towel"], ["strips of plastic film", "scarf"], ["combs", "wool sock"]] as const);
      return {
        question: `You rub two ${thing} of the same kind on the same ${cloth} and hang them side by side on threads. What happens?`,
        right: ["They push each other away", "Rubbing them the same way gives them the same kind of charge, and like charges repel."],
        wrong: [["They pull each other close", "Being charged doesn't tell you which way the force goes. These have the same sign, and only opposite signs attract.", "lost-signs"], ["Nothing", "Charges cancel when there's as much plus as minus. Here both have too much of the same kind.", "lost-signs"]],
        solution: [`Rubbing moves some electrons between the ${thing} and the ${cloth}.`, "Both are made of the same stuff and got rubbed the same way, so they get the same kind of charge. It doesn't matter which kind.", "Like charges repel, so the two hang apart."],
        sense: `The ${cloth} ended up with the opposite charge, so it attracts both of them.`,
        because: "If you swapped the two, nothing would change. So it can't be that one is positive and the other is negative.",
      };
    },
    (r) => {
      const [stuff, ions] = r.pick([["table salt", "sodium with +1 and chlorine with −1, in equal numbers"], ["magnesium oxide", "magnesium with +2 and oxygen with −2, in equal numbers"], ["the crystal called fluorite", "calcium with +2 and fluorine with −1, with two fluorines for each calcium"]] as const);
      return {
        question: `A grain of ${stuff} is made of charged atoms: ${ions}. But it doesn't pull on the grain next to it. Why not?`,
        right: ["The charges add up to zero, so pushes and pulls cancel", "From a distance only the total counts, and here that's zero."],
        wrong: [["The charges got used up when the atoms joined together", "Charge never gets used up. It's all still in there, and it's what holds the grain together.", "neutral-is-empty"], ["The electric force between them is too weak to notice", "Inside the grain it's so strong that the grain is hard and only melts when it gets extremely hot.", "unseen-is-weak"]],
        solution: [stuff.includes("fluorite") ? "Take one calcium and its two fluorines: 2 − 1 − 1 = 0." : `Take one of each: ${stuff === "table salt" ? "1 − 1" : "2 − 2"} = 0.`, "So the whole grain adds up to zero, no matter how big it is.", "A charge outside feels a push from one kind and an equally strong pull from the other, and they're mixed so finely that nothing is left over."],
        sense: "Close up, it doesn't cancel. Inside the grain, the nearest neighbors are always of the opposite kind, and that's what holds it together.",
        because: "When you melt the crystal, the charged atoms can move around on their own and carry a current. So the charges must have been there all along.",
      };
    },
  ],
  3: [
    (r) => {
      const other = r.pick(["the Earth and the Moon", "the Sun and the Earth", "two mountains", "two ships"]);
      return {
        question: `Between two protons, the electric push is 10³⁶ times as strong as gravity. But between ${other}, all we notice is gravity. What if the charges of the proton and the electron differed by just 1 part in a billion?`,
        right: ["Big things would fly apart, because the push would win", "A billionth is 10⁻⁹, and it counts once for each of the two bodies. 10³⁶ times 10⁻⁹ times 10⁻⁹ is still about 10¹⁸."],
        wrong: [["Nothing, because one part in a billion is practically nothing", "That would be true if the electric force weren't so gigantic. You'd have about 10¹⁸ times gravity left over.", "unseen-is-weak"], ["Nothing, because atoms are neutral and don't contain any charge", "They contain a lot of it, but it's balanced. Here the balance would be off.", "neutral-is-empty"]],
        solution: ["Every atom would have a little charge left over, a billionth of the charge of its protons, and it would have the same sign everywhere.", "The force goes as the charge of one body times the charge of the other. So the push would be 10⁻⁹ × 10⁻⁹ = 10⁻¹⁸ of what the protons alone would give.", "That full push is 10³⁶ times gravity. So what's left is about 10³⁶ × 10⁻¹⁸ = 10¹⁸ times gravity, and it pushes things apart."],
        sense: "So the fact that there are any planets at all tells you how exactly the two charges match. Measurements say it's to better than 1 part in 10²⁰.",
        because: "Think of the copper lumps in the lesson. Take away one electron in a billion, and the push is like the weight of 1,800 tonnes, while the gravity between them is far less than the weight of a grain of sand.",
      };
    },
  ],
});

/** ħ/2 as the problems give it, in kg·m²/s. */
const LEAST = 5e-35;
/** The spread in momentum of a real wave: a smooth hill of this width, and how steeply it rises and falls. */
const spreadOfWave = (dx: number): number => {
  const hill = (u: number) => Math.exp((-u * u) / 4), up = (u: number) => (-u / 2) * hill(u);
  return (2 * LEAST * Math.sqrt(area((u) => up(u) ** 2, -12, 12) / area((u) => hill(u) ** 2, -12, 12))) / dx;
};
/** Things that can be pinned down, with their mass in kg. */
const THINGS = [["an electron", 9e-31], ["a proton", 1.7e-27], ["a gold atom", 3.3e-25], ["a virus", 1e-18], ["a bacterium", 1e-15], ["a grain of dust", 1e-12], ["a grain of sand", 2e-7], ["a mosquito", 2.5e-6], ["a marble", 5e-3], ["a tennis ball", 0.06]] as const;

const forceCases = fromCases({
  1: [
    (r) => {
      const [story, force, reason] = r.pick([
        ["You sit on a chair, and it holds you up", "Electromagnetic", "The electrons in you and in the chair resist being crowded together"], ["The tires of a car grip the road", "Electromagnetic", "The electrons in the rubber and in the road act on each other"], ["Glue holds two boards together", "Electromagnetic", "Atoms cling to each other because of the electric forces between their charges"], ["A match burns", "Electromagnetic", "The atoms change partners, and it's their electrons that do it"],
        ["The protons in a lead nucleus stay together, even though they push each other apart", "Strong", "At such tiny distances, it's the only force that beats the electric push"], ["Three quarks stay together in a proton", "Strong", "Quarks are held together by gluons, the carriers of this force"], ["A neutron left alone turns into a proton, an electron and an antineutrino", "Weak", "It's the only force that can turn one kind of quark into another"], ["In the Sun, a proton turns into a neutron", "Weak", "It's the only force that can turn one kind of quark into another"],
        ["The sea rises and falls twice a day", "Gravity", "The Moon and the Sun pull on the water from a huge distance"], ["The Moon stays near the Earth", "Gravity", "Both are neutral, so all that's left is the force that always adds up"], ["A thin cloud of gas in space shrinks and becomes a star", "Gravity", "Over such distances, all that's left is the force that always adds up"],
      ] as const);
      const change = force === "Weak", inside = force === "Strong", whyNot = {
        Electromagnetic: change ? "It pushes and pulls on charges, but it never turns one kind of quark into another." : inside ? "In here it's too weak to hold them together. It even pushes protons apart." : "In things that big, plus and minus cancel, so there's nothing left of it.",
        Strong: change ? "It holds quarks and nuclei together, but it never turns one kind of quark into another." : "It only reaches about 10⁻¹⁵ m, and things here are much farther apart than that.",
        Weak: "It lets particles change from one kind to another, but it hardly pushes or pulls on anything.", Gravity: "It only pulls, and between small things it's far too weak to notice.",
      }, telling = change ? ["Strong", "Electromagnetic", "Gravity"] as const : inside ? ["Electromagnetic", "Gravity", "Weak"] as const : force === "Gravity" ? ["Electromagnetic", "Strong", "Weak"] as const : ["Gravity", "Strong", "Weak"] as const;
      return {
        question: `${story}. Which of the four basic forces is at work?`,
        right: [force, `${reason}.`],
        wrong: telling.map((f) => [f, whyNot[f], f === "Electromagnetic" && force === "Gravity" ? "one-of-two" : "name-of-force"]),
        solution: ["Go through the four. If it's about the inside of a nucleus, it's strong. If a particle changes into another kind, it's weak.", "If it's about huge neutral bodies far apart, it's gravity. Everything else that touches, sticks, burns or shines is electromagnetic.", `Here, ${reason.charAt(0).toLowerCase()}${reason.slice(1)}. So it's ${force === "Gravity" ? "gravity" : `the ${force.toLowerCase()} force`}.`],
        sense: "In daily life you only ever notice two of them, gravity and the electromagnetic force, which shows up in many disguises.",
        because: force === "Gravity" ? "It works between neutral things and across empty space, and it gets stronger the more matter there is." : force === "Electromagnetic" ? "Give every nucleus a few extra neutrons. The weight changes, but this hardly does, so it must be the electrons that do it." : "It happens inside something as small as a nucleus, and nothing that chemists do from the outside changes it.",
      };
    },
  ],
  2: [
    (r) => {
      const [a, b] = r.pick([["your two hands", "press them together"], ["two iron blocks", "press them together in a vise"], ["two steel balls", "smash them into each other"]] as const);
      return {
        question: `The strong force can pull about a hundred times as hard as the electric force pushes, and there are nuclei in everything. So when you take ${a} and ${b}, why don't their nuclei grab each other?`,
        right: ["They're still a hundred thousand times too far apart", "The strong force only reaches about 10⁻¹⁵ m, and the electrons around the nuclei keep them about 10⁻¹⁰ m apart."],
        wrong: [["The strong force only pulls on things in the same object", "A proton has no idea which object it belongs to. What matters is the distance.", "name-of-force"], ["Gravity is what holds them back", "Gravity is far too weak for that, and it pulls things together, not apart.", "name-of-force"]],
        solution: ["The strong force only acts over about 10⁻¹⁵ m, the size of a small nucleus.", "When two things touch, it's their electrons that meet and resist. The nuclei are still about 10⁻¹⁰ m apart.", "That's 10⁵ times too far. As far as the strong force is concerned, the other nucleus might as well be on the Moon."],
        sense: "In the middle of the Sun it's so hot that a few nuclei do get close enough. Then they join, and that's why the Sun shines.",
        because: "If pressing were enough, you'd set off nuclear reactions every time you clapped your hands.",
      };
    },
    (r) => {
      const [two, place] = r.pick([["Two protons", "in the hot center of the Sun"], ["Two nuclei of heavy hydrogen", "in the hot gas of a fusion experiment"], ["A fast proton and a carbon nucleus", "in a laboratory"]] as const);
      return {
        question: `${two} fly toward each other ${place}. All the way in, they push each other apart, harder and harder. Only if they get within about 10⁻¹⁵ m does a strong pull take over. Why there?`,
        right: ["That's where the strong force can reach, and it beats the push", "Farther out you don't feel it at all, no matter how strong it is up close."],
        wrong: [["That's where the electric push finally comes to an end and lets go", "The electric push has no edge. It's stronger there than anywhere on the way in, but now something even stronger is at work.", "force-ends"], ["At such a small distance, gravity finally gets the upper hand", "When they get closer, gravity grows just as the electric push does. So it's about 10³⁶ times weaker at every distance.", "name-of-force"]],
        solution: ["Both are positive, so they repel each other, and at half the distance the push is four times as hard.", "The strong force doesn't reach much farther than about 10⁻¹⁵ m, because its carrier is heavy. Until then it does nothing.", "Once they're within its reach, it's much stronger than the push, so it pulls them together."],
        sense: "That's why fusion needs so much heat. Only very fast nuclei can get that close against the push.",
        because: "If you shoot them at each other slowly, nearly all of them turn back, as if there were nothing but the charges. The surprise only comes with the ones that get close enough.",
      };
    },
  ],
  3: [
    (r) => {
      const [name, p] = r.pick([["uranium, with 92 protons", 92], ["plutonium, with 94 protons", 94], ["radium, with 88 protons", 88]] as const);
      return {
        question: `Iron nuclei last forever, but nuclei of ${name}, fall apart sooner or later. The strong force holds each proton and neutron, but it only reaches the nearest neighbors. Why is a very large nucleus in trouble?`,
        right: ["A few neighbors hold each proton, but all the other protons push on it", "The hold doesn't grow with the size, because the reach is so short. The electric push reaches all the way across, so it does grow."],
        wrong: [["The strong force gets weaker when there are more particles to hold together", "Between two neighbors it's as strong as ever. It just doesn't reach the ones on the far side.", "name-of-force"], ["The electric push between each pair of protons gets stronger", `Between most pairs it's even weaker, because they're farther apart. But with ${p} protons, there are so many pairs.`, "one-of-two"], ["Gravity pulls it out of shape", "Gravity between a few hundred particles is practically nothing.", "name-of-force"]],
        solution: [`Look at one proton inside. The strong force holds it, but only through the neighbors that touch it, and it has about as many of those in a medium nucleus as in a huge one.`, `The electric push comes from all the other protons, ${p - 1} of them, no matter where they sit, because it reaches across the whole nucleus.`, "So as you add protons, the push grows and the hold doesn't. We don't know of any nucleus heavier than lead that lasts forever."],
        sense: "That's also why heavy nuclei need extra neutrons. They add hold without adding any push.",
        because: "Measure how much energy it takes to pull one particle out. It's highest for medium nuclei like iron, and then it slowly goes down, just as this picture says.",
      };
    },
  ],
});

const chanceCases = fromCases({
  1: [
    (r) => {
      const [story, p, yes, no] = r.pick([["A photon hits a window. It has a 4% chance of bouncing off", 4, "bounces", "goes in"], ["A photon hits a thin mirror. It has a 30% chance of bouncing off", 30, "bounces", "goes through"], ["A photon hits a pair of sunglasses. It has a 20% chance of getting through", 20, "gets through", "gets absorbed"], ["An atom of a certain kind has a 10% chance of falling apart within an hour", 10, "falls apart", "stays whole"]] as const), thing = story.startsWith("An atom") ? "atom" : "photon";
      return {
        question: `${story}. What will this particular ${thing} do?`,
        right: [thing === "atom" ? "It falls apart or it doesn't, and nobody can say which" : `It ${yes} or ${no}, and nobody can say which`, `The ${p}% tells you how often it happens in a big crowd. For a single one, a chance is all we have.`],
        wrong: [[`${p}% of it ${yes}, and the rest ${no}`, thing === "atom" ? "An atom falls apart or it doesn't. There's nothing in between." : "Nobody has ever found a piece of a photon. The whole thing goes one way or the other.", "cut-the-photon"], [`It ${no}, because that's more likely`, `Most of the time, yes. But about ${p} in 100 do the other thing, and this could be one of them.`, "chance-is-promise"], ["That's already decided inside it, and we just can't see it", "People have looked for hidden answers like that with pairs of photons, and the simple versions of the idea have been ruled out.", "blame-tools"]],
        solution: [`${capital(thing)}s only come whole, so there are just two things that can happen.`, `The theory gives us the chance that it ${yes}, and nothing more.`, `Out of 1,000 ${thing}s like this, that's about ${10 * p}. Nobody can tell you in advance which ones.`],
        sense: `With ${thing === "atom" ? "a whole gram of them" : "a bright beam"} you never notice any of this, because billions of ${thing}s give you a very steady average.`,
        because: `Prepare many ${thing}s in exactly the same way, and some do one thing while others do the other. So the way you prepare them doesn't decide it.`,
      };
    },
  ],
  2: [
    (r) => {
      const [n, seen] = r.pick([[100, 7], [100, 1], [50, 5], [200, 13], [50, 0], [75, 6]] as const);
      return {
        question: `In theory, 4% of photons bounce off a pane of glass. You send ${n} photons, and ${seen === 0 ? "none of them bounces" : `${seen} of them ${seen === 1 ? "bounces" : "bounce"}`}. What does that tell you about the 4%?`,
        right: ["Nothing yet, because small numbers jump around like that", `It takes a much longer count to test it. You'd expect about ${n * 0.04}, but a few more or a few less is perfectly normal.`],
        wrong: [["The theory is wrong, because it has to be 4 in every 100", "A chance isn't a promise. The share only settles down near 4% when you count a great many.", "chance-is-promise"], ["The counter must have missed some or counted some twice", "It could have. But you'd get results like this with a perfect counter too.", "blame-tools"]],
        solution: [`On average, ${n} photons give you ${n} × 0.04 = ${n * 0.04} that bounce.`, "Each photon goes its own way, so the count jumps around that average.", "For a real test you need a lot of them. With 100,000 photons you should get 4,000, give or take about 60."],
        sense: "If you flip a coin ten times and get seven heads, nobody is surprised. Seven thousand heads in ten thousand flips would be another matter.",
        because: "Repeat the same count ten times. The numbers will be scattered, and only their average will come close to the 4%.",
      };
    },
    (r) => {
      const [what, streak] = r.pick([["a 4% chance of bouncing off a window. The last 60 have all gone through", "bounce"], ["a 50% chance of bouncing off a thin mirror. The last 6 have all gone through", "bounce"], ["a 20% chance of getting through dark glass. The last 12 have all been stopped", "get through"]] as const), p = /\d+%/.exec(what)![0];
      return {
        question: `Photons arrive one after another, and each has ${what}. What about the next one?`,
        right: [`Its chance is still ${p}, whatever happened before`, "Every photon starts fresh. Nothing keeps track of the earlier ones."],
        wrong: [[`It's likely to ${streak} now, because one is overdue`, "Nobody is keeping a list. The share does settle down over a great many photons, but not by making up for a streak.", "chance-is-promise"], [`It won't ${streak} either, because something has changed`, "Streaks like this are normal. If you watch long enough, you'll see them now and then.", "chance-is-promise"]],
        solution: ["The photons don't know about each other.", `For every single one the chance is ${p}, no matter what came before.`, "A streak never gets paid back. It just gets lost in the crowd as thousands more arrive."],
        sense: "A die has no memory either. If you roll ten times without a six, the chance of a six on the next roll is still one in six.",
        because: `Go through the records of a long run and look only at the photons that came right after a streak like this. They ${streak} just as often as all the others.`,
      };
    },
  ],
  3: [
    (r) => {
      const [thing, half, waited] = r.pick([["A neutron outside a nucleus lives about 15 minutes on average", "minute", "an hour"], ["A certain kind of radioactive atom lives about 8 days on average", "day", "three weeks"], ["A muon sitting still lives about 2 millionths of a second on average", "millionth of a second", "6 millionths of a second"]] as const);
      return {
        question: `${thing}. One of them happens to have lasted ${waited} already. How likely is it to fall apart in the next ${half}, compared with a brand new one?`,
        right: ["Just as likely, because nothing in it ages", "The chance is the same at every moment, no matter how long it has already lasted."],
        wrong: [["More likely, because its time is up", "That's true for people and light bulbs, because they wear out. Nothing in a particle wears out.", "chance-is-promise"], ["Less likely, because it's one of the tough ones", "There are no tough ones. They're all exactly alike, and this one got lucky.", "blame-tools"]],
        solution: ["All particles of one kind are exactly alike. Nothing inside gets worn, and there's no clock running.", "So the chance of falling apart in the next moment is always the same.", "The average life only shows up when you have a lot of them. Some go early and some go late, purely by chance."],
        sense: "That's why radioactivity fades by halves. Half of the atoms are left, then a quarter, then an eighth, and there's no day when it suddenly stops.",
        because: "Take a million that have already lasted that long and count. They fall apart at the same rate as a million fresh ones, and people have measured that.",
      };
    },
    (r) => {
      const n = r.pick([10000, 40000, 250000, 1000000]), mean = n * 0.04, swing = round(Math.sqrt(n * 0.04 * 0.96), 2);
      return {
        question: `"If nobody can say what a single photon will do, quantum physics cannot be tested." Now a lab sends ${whole(n)} photons at a piece of glass, and in theory each has a 4% chance of bouncing. What does the theory predict, and can it fail?`,
        right: [`About ${whole(mean)} bounce, give or take ${num(swing)}. If it's far off, it has failed`, "For the crowd the prediction is sharp, and it gets sharper the more photons you count."],
        wrong: [[`Exactly ${whole(mean)} bounce. If it's one more or one less, it has failed`, "Each photon has its own separate chance, so the count jumps around the average a little.", "chance-is-promise"], ["Any number of them can bounce, so the theory can never fail", `Any number could, but most of them are ridiculously unlikely. If ${whole(2 * mean)} bounced, nobody would believe in the 4% anymore.`, "all-or-nothing"]],
        solution: ["For one photon, the theory only gives a chance.", `For ${whole(n)} it gives an average, ${whole(n)} × 0.04 = ${whole(mean)}, and it also tells you how far off the count usually is, here about ${num(swing)}.`, `That's only about ${num((100 * swing) / mean, 2)} percent of the average, so a theory that's badly wrong would get caught.`],
        sense: "Some predictions of quantum physics have been checked to better than one part in a billion. Hardly anything else we know has been tested that well.",
        because: "An insurance company doesn't know whose house will burn down, but it can predict very well how many will. If its numbers were wrong, it would go broke.",
      };
    },
  ],
});
const whole = (n: number): string => Math.round(n).toLocaleString("en-US");

function average(r: Random): Made {
  const [what, p, thing, yes, no, each] = r.pick([["Glass reflects 4% of the light", 0.04, "photons", "bounce", "don't bounce", "bounces"], ["A thin mirror reflects 30% of the light", 0.3, "photons", "bounce", "don't bounce", "bounces"], ["Dark glasses let 15% of the light through", 0.15, "photons", "get through", "don't get through", "gets through"], ["A detector catches 60% of the photons", 0.6, "photons", "get caught", "don't get caught", "gets caught"], ["A sheet of plastic absorbs 8% of the light", 0.08, "photons", "get absorbed", "don't get absorbed", "gets absorbed"], ["Atoms of one kind have a 5% chance of falling apart in a day", 0.05, "atoms", "fall apart in a day", "are still whole after a day", "falls apart"]] as const);
  const n = r.pick([200, 500, 1000, 2500, 4000, 5000, 20000, 50000]), rest = r.chance(0.35), value = rest ? n * (1 - p) : n * p, pc = Math.round(100 * p);
  return {
    question: `${what}. ${thing === "atoms" ? `You have ${whole(n)} of them.` : `${whole(n)} photons arrive, one at a time.`} About how many ${rest ? no : yes}?`,
    right: { value, why: rest ? `${100 - pc}% of them ${no}. ${whole(n)} × ${num(1 - p)} = ${whole(value)}.` : `Each one has a ${pc}% chance, so on average that's ${whole(n)} × ${p} = ${whole(value)}.` },
    wrong: [
      { value: n - value, why: "That's how many go the other way.", mistake: "stopped-early", work: [`${whole(n)} − ${whole(value)} = ${whole(n - value)}`] },
      { value: rest ? 100 - pc : pc, why: `That's how many it is out of 100. Here there are ${whole(n)}.`, mistake: "stopped-early", work: [`${rest ? 100 - pc : pc} in every 100`] },
      { value: n, why: "All of them would count only if every one split. But each one goes one way or the other as a whole, so only some do.", mistake: "cut-the-photon", work: [`Part of each one ${each}, so all ${whole(n)}`] },
    ],
    typed: { unit: thing, hint: "Multiply the number by the chance to get the average." },
    solution: [`Each one goes one way or the other as a whole. The chance of going this way is ${rest ? 100 - pc : pc}%.`, `In a big crowd, that's also the share that does: ${whole(n)} × ${num(rest ? 1 - p : p)} = ${whole(value)}.`],
    sense: `If you really counted, you'd usually be off by something like ${num(Math.sqrt(n * p * (1 - p)), 2)}, because it's all chance.`,
    // Another way: add up all possible counts, each times its chance.
    proof: () => { let chance = 1, all = 0; const q = value / n, tries = 100; chance = (1 - q) ** tries; for (let k = 0; k <= tries; k++) { all += k * chance; chance *= ((tries - k) / (k + 1)) * (q / (1 - q)); } return (all / tries) * n; },
  };
}

function twoFaces(r: Random): Made {
  const [thing, p, k] = r.pick([["a thick pane of glass. At each of its two faces", 4, 2], ["two dirty panes, one behind the other. In each pane", 10, 2], ["three sheets of tinted plastic, one behind the other. In each sheet", 10, 3], ["two pairs of sunglasses, one behind the other. In each pair", 80, 2], ["three gray filters in a row. In each filter", 50, 3], ["two dusty windows, one behind the other. In each window", 20, 2], ["six thin layers of smoke, one behind the other. In each layer", 5, 6], ["four thin curtains, one behind the other. In each curtain", 30, 4]] as const), pane = p === 4, happens = pane ? "being turned back" : "being absorbed";
  const q = 1 - p / 100, end = 100 * q ** k, n = r.pick([1000, 2000, 5000, 10000]), count = r.chance(0.5), value = count ? Math.round((n * end) / 100) : end;
  /** The last line of a wrong way: the share, or the photons it makes. */
  const so = (percent: number) => (count ? [`${num(percent)}% of ${whole(n)} is ${num((n * percent) / 100)}`] : []);
  return {
    question: `Photons come one at a time to ${thing} a photon has a ${p}% chance of ${happens}, no matter what happened before.${pane ? " (Ignore the few that get turned back more than once.)" : ""} ${count ? `Of ${whole(n)} photons, about how many make it all the way through?` : "What's the chance that a photon makes it all the way through, in percent?"}`,
    right: { value, why: `At each step ${100 - p}% keep going. That happens ${k === 2 ? "twice" : `${k} times`} in a row, so ${Array(k).fill(num(q)).join(" × ")} = ${num(end / 100)}${count ? `, and for ${whole(n)} photons that's ${num(value)}` : ""}.` },
    wrong: [
      { value: count ? (n * (100 - k * p)) / 100 : 100 - k * p, why: `You took ${p}% away ${k === 2 ? "twice" : `${k} times`}. But fewer photons reach each later step, and it only takes its share of those.`, mistake: "one-of-two", work: [`100 − ${k} × ${p} = ${num(100 - k * p)}%`, ...so(100 - k * p)] },
      { value: count ? n * q : 100 * q, why: `That's only after the first step. There ${k === 2 ? "is one more" : `are ${k - 1} more`} to go.`, mistake: "stopped-early", work: [`100 − ${p} = ${100 - p}%`, ...so(100 - p)] },
      { value: count ? n - value : 100 - end, why: "That's the part that doesn't make it through.", mistake: "stopped-early", work: [count ? `${whole(n)} − ${num(value)} = ${num(n - value)}` : `100 − ${num(end)} = ${num(100 - end)}%`] },
      { value: count ? n * (p / 100) ** k : 100 * (p / 100) ** k, why: `You multiplied the chances of ${happens}. But to make it through, a photon has to avoid that every time.`, mistake: "wrong-way", work: [`${Array(k).fill(num(p / 100)).join(" × ")} = ${num((p / 100) ** k)}, or ${num(100 * (p / 100) ** k)}%`, ...so(100 * (p / 100) ** k)] },
    ].filter((w) => w.value > 0),
    typed: { unit: count ? "photons" : "%", hint: "What's the chance of making it past one step? A photon has to make it past all of them." },
    solution: [`At one step, the chance of making it is ${100 - p}%, or ${num(q)}.`, `The next step doesn't know what happened before, so ${num(q)} of the photons that reach it make it past that one too.`, `That happens ${k === 2 ? "twice" : `${k} times`} in a row, which makes ${Array(k).fill(num(q)).join(" × ")} = ${num(end / 100)}, or ${num(end)}%.`, ...(count ? [`For ${whole(n)} photons, that's about ${num(value)}.`] : [])],
    sense: "No photon makes it through in part. This is the chance for a whole one.",
    // Another way: a crowd of 100 goes from step to step, and we count those that are lost.
    proof: () => { let on = 100, back = 0; for (let i = 0; i < k; i++) { const lost = (on * p) / 100; on -= lost; back += lost; } return count ? (n * (100 - back)) / 100 : 100 - back; },
  };
}

function atLeastOne(r: Random): Made | null {
  const [thing, p, does, doing] = r.pick([["A window reflects 4% of the light", 4, "bounces", "bounce"], ["A thin mirror reflects 30% of the light", 30, "bounces", "bounce"], ["Dark glass lets 10% of the light through", 10, "gets through", "get through"], ["A detector catches 20% of the photons", 20, "gets caught", "get caught"], ["A thin film absorbs 5% of the light", 5, "gets absorbed", "get absorbed"]] as const), n = r.pick([2, 3, 4, 5, 8, 10, 20]), q = 1 - p / 100, none = 100 * q ** n, end = 100 - none, askNone = r.chance(0.35), value = askNone ? none : end;
  // Close to 100% nearly every guess would count as right.
  if (value < 1.5 || value > 95) return null;
  return {
    question: `${thing}. ${n} photons arrive, one after another. What's the chance that ${askNone ? "not one of them" : "at least one of them"} ${does}, in percent?`,
    right: { value, why: `The chance that not one of them ${does} is ${num(q)}${raised(n)} = ${num(none / 100)}.${askNone ? "" : ` In all the other cases, at least one does: 100 − ${num(none)} = ${num(end)}%.`}` },
    wrong: [
      askNone ? { value: 100 - n * p, why: `You took ${p}% away ${n} times. But each photon only takes its share of the cases that are still left.`, mistake: "one-of-two", work: [`100 − ${n} × ${p} = ${num(100 - n * p)}%`] }
        : { value: n * p, why: `You added the chances. But then ${Math.floor(100 / p) + 1} photons would give you more than 100%. It counts some of the cases twice.`, mistake: "chance-is-promise", work: [`${n} × ${p} = ${n * p}%`] },
      { value: askNone ? end : none, why: askNone ? "That's the chance that at least one of them does." : "That's the chance that none of them does. The question asks for all the other cases.", mistake: "stopped-early", work: [askNone ? `100 − ${num(none)} = ${num(end)}%` : `${num(q)}${raised(n)} = ${num(none / 100)}, or ${num(none)}%`] },
      { value: askNone ? 100 - p : p, why: `That's the chance for just one photon, and here there are ${n}.`, mistake: "one-of-two", work: [`${askNone ? 100 - p : p}%, no matter how many there are`] },
      { value: 100 * (p / 100) ** n, why: `That's the chance that ${n === 2 ? "both" : `all ${n}`} of them ${doing}.`, mistake: "wrong-way", work: [`${num(p / 100)}${raised(n)} = ${num((p / 100) ** n)}, or ${num(100 * (p / 100) ** n)}%`] },
    ].filter((w) => w.value > 1e-6),
    typed: { unit: "%", hint: askNone ? "What's the chance that one photon doesn't do it? All of them have to go that way." : "It's easier to start with the opposite: what's the chance that none of them does?" },
    solution: [askNone ? "If none of them does it, every single one has to go the other way." : "Start with the opposite, that none of them does it.", `For one photon, the chance of that is ${num(q)}. Each one starts fresh, so for ${n} photons we multiply ${n} of those factors: ${num(q)}${raised(n)} = ${num(none / 100)}.`, askNone ? `That's ${num(none)}%.` : `In all the other cases, at least one does: 100 − ${num(none)} = ${num(end)}%.`],
    sense: askNone ? "The more photons you send, the less likely it is that none of them does it. But the chance never quite gets to zero." : "The more photons you send, the closer you get to 100%, but you never quite get there. There's no guarantee.",
    // Another way: add the chances for exactly one, exactly two, and so on.
    proof: () => { let some = 0, ways = 1; for (let k = 1; k <= n; k++) { ways = (ways * (n - k + 1)) / k; some += ways * (p / 100) ** k * q ** (n - k); } return askNone ? 100 * (1 - some) : 100 * some; },
  };
}

/** The reach of a force from the time for which its energy can be borrowed, in units of 10⁻¹⁵ m. ħ is 6.582 × 10⁻²² MeV·s. */
const wayBack = (mass: number): number => ((6.582e-22 / mass) * 2.998e8) / 1e-15;

function carrier(r: Random): Made {
  const back = r.chance(0.5), mass = r.pick([50, 70, 100, 135, 140, 200, 250, 300, 494, 548, 770, 938, 1020]), reach = back ? r.pick([0.4, 0.5, 0.7, 0.8, 1.2, 1.5, 1.6, 2, 2.2, 2.5, 3, 4, 5]) : 197 / mass, value = back ? 197 / reach : reach, given = back ? reach : mass;
  return {
    question: back ? `Suppose a force reaches about ${num(reach)} units, where a unit is 10⁻¹⁵ m. By Yukawa's rule, the reach in these units is 197 divided by the mass of the carrier in MeV. How heavy is the carrier?` : `Suppose the carrier of a force has a mass of ${num(mass)} MeV. By Yukawa's rule, the reach is 197 divided by the mass, in units of 10⁻¹⁵ m. How far does the force reach, in these units?`,
    right: { value, why: `197 / ${num(given)} = ${num(value)}${back ? " MeV" : ""}.` },
    wrong: [
      { value: 197 * given, why: `You multiplied. But ${back ? "a longer reach needs a lighter carrier" : "a heavier carrier can't get as far"}.`, mistake: "wrong-way", work: [`197 × ${num(given)} = ${num(197 * given)}`] },
      { value: given / 197, why: "You divided upside down. The 197 belongs on top.", mistake: "wrong-way", work: [`${num(given)} / 197 = ${num(given / 197)}`] },
      { value: value * 10, why: "Your digits are right, but an extra zero snuck in.", mistake: "zeros-lost" },
    ],
    typed: { unit: back ? "MeV" : "× 10⁻¹⁵ m", hint: back ? "If reach = 197 ÷ mass, then mass = 197 ÷ reach." : "Reach = 197 ÷ mass." },
    solution: ["The heavier the carrier, the more energy it has to borrow, and the sooner that's due back.", back ? `reach = 197 / mass, so mass = 197 / reach = 197 / ${num(reach)} = ${num(value)} MeV.` : `reach = 197 / mass = 197 / ${num(mass)} = ${num(value)} units.`],
    sense: "To compare, the pion has a mass of 140 MeV and a reach of 1.4 units. That's about the distance from one proton in a nucleus to its neighbor.",
    proof: () => (back ? solve((m) => wayBack(m) - reach, 1, 5000) : wayBack(mass)),
  };
}

function heavyCarrier(r: Random): Made {
  if (r.chance(0.5)) {
    const [name, mass] = r.pick([["The W particle, a carrier of the weak force,", 80400], ["The Z particle, a carrier of the weak force,", 91200], ["A carrier that somebody has made up", 5000], ["The Higgs particle", 125000], ["A carrier that nobody has found yet", 2000000], ["The rho particle, which also carries part of the nuclear force,", 775], ["A carrier ten times as heavy as a proton", 9380]] as const), gev = mass >= 5000, value = 197 / mass, across = r.pick([[1.7, "a proton", "1.7 × 10⁻¹⁵ m"], [15, "a lead nucleus", "15 × 10⁻¹⁵ m"], [1e5, "an atom", "10⁻¹⁰ m"]] as const), times = across[0] / value;
    return {
      question: `${name} has a mass of ${gev ? `${num(mass / 1000)} GeV, and 1 GeV is 1,000 MeV` : `${mass} MeV`}. The reach of a force, in units of 10⁻¹⁵ m, is 197 divided by the mass of its carrier in MeV. ${capital(across[1])} is ${across[2]} across. How many times the reach is that?`,
      right: { text: `About ${power(times, 2)} times`, value: times, why: `The reach is 197 / ${below(num(mass))} = ${power(value)} units. ${capital(across[1])} is ${num(across[0])} units across, and ${num(across[0])} / ${below(power(value))} is about ${power(times, 2)}.` },
      wrong: [
        ...(gev ? [{ text: `About ${power(times / 1000, 2)} times`, value: times / 1000, why: "The rule needs the mass in MeV, and you put in GeV.", mistake: "zeros-lost", work: [`197 / ${num(mass / 1000)} = ${num(197000 / mass)}`] }] : []),
        { text: `About ${power(1 / times, 2)} times`, value: 1 / times, why: "Your fraction is upside down. That's the reach divided by the width.", mistake: "wrong-way", work: [`${power(value)} / ${num(across[0])} = ${power(1 / times, 2)}`] },
        { text: `About ${power((across[0] * 197) / mass, 2)} times`, value: across[0] * value, why: "You multiplied by the reach. To see how many times something fits, divide.", mistake: "wrong-way", work: [`${num(across[0])} × ${power(value)} = ${power(across[0] * value, 2)}`] },
        { text: `About ${power(times * 100, 2)} times`, value: times * 100, why: "Your digits are right, but two extra zeros snuck in.", mistake: "zeros-lost" },
      ],
      solution: [...(gev ? [`In MeV, the mass is ${num(mass / 1000)} × 1,000 = ${num(mass)}.`] : ["The mass is already in MeV."]), `The reach is 197 / ${below(num(mass))} = ${power(value)} units of 10⁻¹⁵ m.`, `${capital(across[1])} is ${num(across[0])} units across. So we divide: ${num(across[0])} / ${below(power(value))} = ${power(times)}.`],
      sense: "A force with such a short reach looks weak from the outside, even if it isn't weak up close. That's the secret of the weak force.",
      proof: () => across[0] / wayBack(mass),
    };
  }
  const k = r.pick([2, 3, 4, 5, 6, 8, 10, 20]), heavier = r.chance(0.5), part = k === 2 ? "half" : `1/${k}`, start = r.pick([0.8, 1.2, 1.4, 2, 2.4, 3, 4]), value = heavier ? start / k : start * k;
  return {
    question: `A force has a reach of ${num(start)} units, where a unit is 10⁻¹⁵ m. How far would it reach if its carrier were ${heavier ? `${k === 2 ? "twice" : `${k} times`} as heavy` : `only ${part} as heavy`}? Answer in the same units.`,
    right: { value, why: `The reach is a fixed number divided by the mass. ${heavier ? `${k === 2 ? "Twice" : `${k} times`} the mass means ${part} the reach` : `${capital(part)} of the mass means ${k === 2 ? "twice" : `${k} times`} the reach`}: ${num(value)}.` },
    wrong: [
      { value: heavier ? start * k : start / k, why: "That goes the wrong way. A heavier carrier has to borrow more energy, so it has less time and can't get as far.", mistake: "wrong-way", work: [`${num(start)} ${heavier ? "×" : "/"} ${k} = ${num(heavier ? start * k : start / k)}`] },
      { value: heavier ? start / (k * k) : start * k * k, why: "The mass only counts once here. It's the distance in the electric force that gets squared.", mistake: "evenly", work: [`${num(start)} ${heavier ? "/" : "×"} ${k * k} = ${num(heavier ? start / (k * k) : start * k * k)}`] },
      { value: start, why: "The strength might stay the same, but the mass of the carrier decides the reach.", mistake: "one-of-two", work: [`Still ${num(start)}`] },
    ],
    typed: { unit: "× 10⁻¹⁵ m", hint: "Reach = a fixed number ÷ mass. What happens to that when the mass changes?" },
    solution: ["The carrier's energy is borrowed. The more it borrows, the sooner that's due back.", `So the reach goes as 1 / mass. The mass changes by a factor of ${heavier ? k : `1/${k}`}, so the reach changes by a factor of ${heavier ? `1/${k}` : k}.`, `${num(start)} ${heavier ? "/" : "×"} ${k} = ${num(value)} units.`],
    sense: "If you keep making the carrier lighter, the reach keeps growing. With no mass at all there's no limit, and that's the photon.",
    proof: () => { const m = solve((x) => wayBack(x) - start, 0.1, 5000); return wayBack(heavier ? m * k : m / k); },
  };
}

/** The rule itself, step by step: energy, time, distance. */
function borrowed(r: Random): Made {
  const [name, mass] = r.pick([["a pion", 140], ["a rho particle", 775], ["a kaon", 494], ["a W particle", 80400], ["an electron and a positron together", 1.02], ["a made-up light carrier", 20], ["a made-up carrier", 300], ["a muon and its antiparticle together", 211], ["a proton and an antiproton together", 1880]] as const), H = 6.6e-22, t = H / mass, way = t * C, askTime = r.chance(0.4), value = askTime ? t : way, unit = askTime ? "s" : "m", say = (x: number) => `About ${power(x, 2)} ${unit}`;
  return {
    question: `To make ${name}, nature has to borrow ${num(mass)} MeV of energy. Energy times time is about ħ, which is 6.6 × 10⁻²² MeV·s. ${askTime ? "After about how many seconds does it have to be back?" : "At 3 × 10⁸ m/s, how far can anything get in that time?"}`,
    right: { text: say(value), value, why: askTime ? `6.6 × 10⁻²² / ${num(mass)} = ${power(t)} s.` : `It has 6.6 × 10⁻²² / ${num(mass)} = ${power(t)} s. Multiply that by 3 × 10⁸ m/s to get ${power(way, 2)} m.` },
    wrong: [
      { text: say(askTime ? H * mass : H * mass * C), value: askTime ? H * mass : H * mass * C, why: "You multiplied by the energy. But the more you borrow, the shorter the time.", mistake: "wrong-way", work: [`6.6 × 10⁻²² × ${num(mass)} = ${power(H * mass)}`] },
      { text: say(askTime ? way : t), value: askTime ? way : t, why: askTime ? "That's the distance in meters. The question asks for the time." : "That's the time in seconds. Now multiply it by the speed.", mistake: "stopped-early" },
      { text: say(value * 1e4), value: value * 1e4, why: "Your front numbers are right, but something went wrong with the powers of ten. Go through them one more time.", mistake: "zeros-lost" },
      { text: say(askTime ? H : H * C), value: askTime ? H : H * C, why: "You haven't used the mass of the carrier.", mistake: "one-of-two" },
    ],
    solution: ["Energy times time is about ħ, so time = ħ / energy.", `Here that's 6.6 × 10⁻²² / ${num(mass)}. ${divided(H, mass, `${power(t)} s`, true)}`, askTime ? "The more energy you borrow, the sooner it has to be back." : `Nothing goes faster than light, so the farthest it can get is 3 × 10⁸ × ${power(t)} = ${power(way)} m.`],
    sense: askTime ? `In that time, even light only gets ${power(way, 2)} m.` : way > 1e-13 ? "That's far bigger than a nucleus. A pair this light reaches much farther than the nuclear force does." : way > 5e-15 ? "That's about the size of a large nucleus, so a force like this would reach right across it." : way > 1.2e-15 ? "That's about the distance from one proton in a nucleus to its neighbor, so a carrier like this can hold neighbors together." : "That's smaller than a proton, which is about 1.7 × 10⁻¹⁵ m across.",
    // Another way: through the rule 197 / mass, with the lengths in 10⁻¹⁵ m.
    proof: () => { const meters = (197.5 / mass) * 1e-15; return askTime ? meters / 2.998e8 : meters; },
  };
}

const ideas: Idea[] = [
  {
    id: "test-guess", name: "Guess, test, and know the limits", concept: true,
    spot: "The question is about a rule: whether to believe it, what an experiment says about it, or where it works.",
    teach: [
      "Think of a detective who has a few clues and a guess about who did it. The guess isn't worth anything yet. So she asks herself what else would have to be true if it was him. He must have come through the rain, so his boots should be wet. She checks his boots. If they're dry, the guess is dead, no matter how clever it was. If they're wet, it survives until the next test.",
      "Physics works the same way, and its strength is that a guess can fail. If a theory would fit no matter what you saw, it wouldn't be telling you anything.",
      "There's one more thing, though. Most theories don't die completely. They turn out to be right within limits. Newton's rules can steer a probe to Saturn, even though they fail near the speed of light. So a good physicist tells you two things about any rule: how exact it is, and where it's been tested.",
    ],
    plan: [
      "What exactly does the rule say? If it's true, what has to happen?",
      "What did people really see? Was it once or many times, carefully or in a hurry?",
      "If good measurements disagree with the rule, it needs a limit or a replacement.",
      "If they agree, trust the rule as far as it's been tested, and no further.",
    ],
    say: {
      ask: "If theories keep getting replaced, why should I believe any of them?",
      points: ["Each one was tested, and works very well within its limits", "The new one gives nearly the same answers wherever the old one worked", "What changes is mostly at the edge, where nobody had looked yet", "So we trust the tests, not the name"],
      model: "Because a new theory doesn't erase the old tests. The bridges people built with Newton's rules didn't fall down when Einstein came along. A new theory has to give the same answers wherever the old one passed its tests, and it adds something at the edge, for very fast or very small things. So I trust each rule as far as it's been tested.",
    },
    step: "Watching a game without the rulebook",
    make: theoryCases,
  },
  {
    id: "inverse-square", name: "Twice as far, a quarter as strong",
    spot: "Gravity or the electric force acts between two things, and the distance between them changes.",
    teach: [
      "Picture a firework bursting into sparks that fly out evenly in all directions. A window 10 meters away catches 36 of them. How many would it catch at 20 meters? By then the sparks have spread out, and the gaps between them are twice as wide and also twice as high. So only a quarter of them hit the window, which is 9. At 30 meters the gaps are three times as wide and three times as high, so it's a ninth, which is 4.",
      "Gravity and the electric force thin out in just the same way. The factor in the distance counts twice, so at ten times the distance you get a hundredth of the force.",
      "It works in the other direction too. At half the distance, the force is 2 × 2 = 4 times as strong. Just remember to measure from the center of a planet, not from its surface. When you're standing on the ground, your distance from the Earth isn't zero. You're one Earth radius from its center.",
    ],
    see: {
      demo: { plot: "nuclearreach" },
      guess: "Look only at the electric force here. Set the distance to 2, then 3, then 6. If you have 25% left at 2, how much will be left at 6? A third of that, or less?",
      saw: "At 2 it's 25%, at 3 it's 11.1%, and at 6 it's only 2.8%. Going from 2 to 6 is three times as far, so you get a ninth of 25%, not a third. The other curve is the nuclear force, which drops much faster still, but that's another story.",
    },
    plan: [
      "Find the two distances, both measured from the center of whatever is pulling.",
      "Divide one by the other. By what factor has the distance changed?",
      "Use that factor twice. If it's farther, divide by it twice, and if it's closer, multiply by it twice.",
      "If a mass or a charge has changed too, use that factor once.",
    ],
    say: {
      ask: "Why does the force drop to a quarter and not a half when I go twice as far away?",
      points: ["Whatever spreads out from a point covers an area", "Twice as far away, that area is twice as wide and twice as high", "So it's four times the area", "The same amount over four times the area leaves a quarter everywhere"],
      model: "It's like the light from a lamp. Twice as far away, the same light has to cover an area that's twice as wide and also twice as high. That's four times the area, so each bit gets only a quarter. Gravity and the electric force thin out the same way, so they drop to a quarter too.",
    },
    step: "Why a quarter and not a half?",
    make: (r, level): Made | null => {
      if (level === 1) {
        const [a, b, unit] = r.pick([["Two stars", "gravity pulls on each of them", "billion billion billion N"], ["Two charged balls", "the electric force pushes on each of them", "× 10⁻³ N"], ["A moon and its planet", "gravity pulls on each of them", "billion billion N"], ["Two charged raindrops", "the electric force pushes on each of them", "× 10⁻⁹ N"]] as const);
        const k = r.pick([2, 3, 4, 5, 10]), F = r.pick([1, 2, 3, 4, 5, 8]) * k * k * r.pick([1, 1, 2]), away = r.chance(0.65), now = away ? F / (k * k) : F;
        const start = away ? F : F / (k * k), end = away ? now : F;
        return {
          question: `${a} are some way apart, and ${b} with ${num(start)} ${unit}. Then the distance changes to ${away ? `${TIMES[k]} what it was` : `${PARTS[k]} of what it was`}. How strong is the force on each one now, in the same unit?`,
          right: { value: end, why: `The factor ${k} counts twice, so ${num(start)} ${away ? "/" : "×"} ${k * k} = ${num(end)}.` },
          wrong: [
            { value: away ? start / k : start * k, why: `You used the factor ${k} once. But the force thins out in width and in height, so the factor counts twice.`, mistake: "evenly", work: [`${num(start)} ${away ? "/" : "×"} ${k} = ${num(away ? start / k : start * k)}`] },
            { value: away ? start * k * k : start / (k * k), why: `That goes the wrong way. ${away ? "Farther apart, the force has to be weaker" : "Closer together, the force has to be stronger"}.`, mistake: "wrong-way", work: [`${num(start)} ${away ? "×" : "/"} ${k * k} = ${num(away ? start * k * k : start / (k * k))}`] },
            { value: k * k, why: `The force does change by a factor of ${k * k}. Now you have to use that on the ${num(start)}.`, mistake: "stopped-early", work: [`${k} × ${k} = ${k * k}`] },
          ],
          typed: { unit, hint: `Does the force get stronger or weaker? And how many times does the factor ${k} count?` },
          solution: [`The distance changes by a factor of ${k}.`, `The force goes as one over the distance squared, so it changes by a factor of ${k} × ${k} = ${k * k}.`, `${away ? "Farther apart means weaker" : "Closer means stronger"}: ${num(start)} ${away ? "/" : "×"} ${k * k} = ${num(end)}.`],
          sense: `${away ? "It's weaker, but it isn't gone" : b.startsWith("gravity") ? "The pull grows this fast as things get closer, so two things falling toward each other really speed up at the end" : "That's why it gets harder and harder to push like charges together"}.`,
          // Another way: the force is how quickly the energy −1/r changes with the distance.
          proof: () => { const at = (d: number) => slope((x) => -1 / x, d); return (start * at(away ? k : 1 / k)) / at(1); },
        };
      }
      if (level === 2) {
        const [planet, R, suited] = r.pick([["Earth", 6400, [1200, 1800]], ["Mars", 3400, [500, 600]], ["Moon", 1700, [200, 240]], ["Venus", 6000, [1200]]] as const), thing = r.pick(["A probe", "An astronaut in a suit", "A crate of tools", "A small satellite"]);
        const k = r.pick([2, 3, 4, 5, 10]), W = r.pick(thing.startsWith("An") ? suited : [500, 600, 720, 800, 900, 1200, 1800]), h = (k - 1) * R, end = W / (k * k);
        return {
          question: `${thing} weighs ${num(W)} N on the ground of ${planet === "Earth" || planet === "Moon" ? "the " : ""}${planet}, which has a radius of ${num(R)} km. How strong is the pull at a height of ${num(h)} km?`,
          right: { value: end, why: `The distance from the center is ${num(R)} + ${num(h)} = ${num(R + h)} km, which is ${TIMES[k]} as far as on the ground. So the pull is ${num(W)} / ${k * k} = ${num(end)} N.` },
          wrong: [
            { value: W / k, why: `You've got the right factor, ${k}, but it counts twice, once for width and once for height.`, mistake: "evenly", work: [`${num(W)} / ${k} = ${num(W / k)} N`] },
            ...(k > 2 ? [{ value: W / ((k - 1) * (k - 1)), why: "You used the height as the distance. But even on the ground, it's already one radius away from the center.", mistake: "stopped-early", work: [`${num(h)} / ${num(R)} = ${k - 1}`, `${num(W)} / ${(k - 1) * (k - 1)} = ${num(W / ((k - 1) * (k - 1)))} N`] }] : [{ value: W, why: `The height is one radius, and so is the distance from the ground to the center. But the two add up, so it's twice as far away up there.`, mistake: "stopped-early", work: [`${num(h)} / ${num(R)} = 1`, `${num(W)} / 1 = ${num(W)} N`] }]),
            { value: W * k * k, why: "That goes the wrong way. Higher up, the pull has to be weaker.", mistake: "wrong-way", work: [`${num(W)} × ${k * k} = ${num(W * k * k)} N`] },
          ],
          typed: { unit: "N", hint: "How far is the ground from the center, and how far is it from the center to that height?" },
          solution: [`Distances count from the center. On the ground, that's ${num(R)} km.`, `Up there it's ${num(R)} + ${num(h)} = ${num(R + h)} km, which is ${TIMES[k]} as far.`, `So the pull is ${k} × ${k} = ${k * k} times weaker: ${num(W)} / ${k * k} = ${num(end)} N.`],
          sense: `That's still ${num(100 / (k * k))}% of the weight on the ground. Gravity doesn't stop where space begins.`,
          proof: () => { const at = (d: number) => slope((x) => -R / x, d, 1); return (W * at(R + h)) / at(R); },
        };
      }
      if (r.chance(0.5)) {
        const m = r.pick([0.1, 0.2, 0.5, 2, 3, 5, 8, 10, 15, 20, 60, 100, 300]), k = r.pick([0.5, 1.5, 2, 3, 4, 5, 6, 10]), W = r.pick([500, 600, 700, 800]), end = (W * m) / (k * k), dense = m / k ** 3;
        // Real planets are from an eighth as dense as the Earth to about twice as dense.
        if (dense < 0.12 || dense > 2 || end > 5 * W || Math.abs(m / (k * k) - 1) < 0.1) return null;
        const part = (x: number) => (x < 1 ? (x === 0.5 ? "half" : `${num(x)} times`) : (TIMES[x] ?? `${num(x)} times`));
        return {
          question: `Another planet has ${part(m)} the mass of the Earth and ${part(k)} its radius. How much would a person who weighs ${W} N here weigh on its ground?`,
          right: { value: end, why: `The mass gives a factor of ${num(m)}, and the distance to the center gives 1 / ${num(k)}². So we get ${W} × ${num(m)} / ${num(k * k)} = ${num(end)} N.` },
          wrong: [
            { value: W * m, why: "You only counted the mass. But the ground there isn't at the same distance from the center.", mistake: "one-of-two", work: [`${W} × ${num(m)} = ${num(W * m)} N`] },
            { value: (W * m) / k, why: `The factor in the distance counts twice.`, mistake: "evenly", work: [`${W} × ${num(m)} / ${num(k)} = ${num((W * m) / k)} N`] },
            { value: W / (k * k), why: `You only counted the size. But a planet with ${part(m)} the mass also pulls ${part(m)} as hard.`, mistake: "one-of-two", work: [`${W} / ${num(k * k)} = ${num(W / (k * k))} N`] },
            { value: W * m * k * k, why: `That goes the wrong way. ${k > 1 ? "Farther from the center means a weaker pull" : "Closer to the center means a stronger pull"}.`, mistake: "wrong-way", work: [`${W} × ${num(m)} × ${num(k * k)} = ${num(W * m * k * k)} N`] },
          ],
          typed: { unit: "N", hint: "Two things are different here, the mass that's pulling and the distance to its center. What does each one do?" },
          solution: ["Change one thing at a time.", `${capital(part(m))} the mass pulls ${part(m)} as hard: ${W} × ${num(m)} = ${num(W * m)} N.`, `The ground is ${part(k)} as far from the center. That counts twice, so divide by ${num(k)} × ${num(k)} = ${num(k * k)}.`, `${num(W * m)} / ${num(k * k)} = ${num(end)} N.`],
          sense: `That's ${end > W ? "heavier" : "lighter"} than here. Saturn has 95 times our mass, and you'd still weigh nearly the same at the top of its clouds, because it's so wide.`,
          // Another way: fill both planets with thin shells and add up the pull of each at the ground.
          proof: () => { const ground = (mass: number, R: number) => area((x) => (3 * x * x * mass) / R ** 3, 0, R) / (R * R); return (W * ground(m, k)) / ground(1, 1); },
        };
      }
      const [q, D] = [r.pick([2, 3, 4, 5, 8, 9]), r.pick([100, 200, 300, 400, 500, 600])], [big, small, unit] = r.pick([["star", "smaller star", "million km"], ["planet", "moon", "thousand km"]] as const), x = (D * q) / (q + 1);
      return {
        question: `A ${big} has ${q * q} times the mass of a ${small}, and they are ${D} ${unit} apart. Somewhere between them, both pull equally hard on a probe. How far from the ${big} is that place?`,
        right: { value: x, why: `At equal distances the ${big} pulls ${q * q} times as hard. To make up for that, the probe has to be √${q * q} = ${q} times as far from it: ${D} × ${q} / ${q + 1} = ${num(x)} ${unit}.` },
        wrong: [
          { value: (D * q * q) / (q * q + 1), why: `You made it ${q * q} times as far away. But the distance counts twice, so ${q} times is enough.`, mistake: "evenly", work: [`${D} × ${q * q} / ${q * q + 1} = ${num((D * q * q) / (q * q + 1))} ${unit}`] },
          { value: D - x, why: `That's the distance from the ${small}. The question asks for the one from the ${big}.`, mistake: "stopped-early", work: [`${D} / ${q + 1} = ${num(D - x)} ${unit}`] },
          { value: D / 2, why: `Halfway between them, the ${big} pulls ${q * q} times as hard as the ${small}.`, mistake: "one-of-two", work: [`${D} / 2 = ${D / 2} ${unit}`] },
        ],
        typed: { unit, hint: "For the pulls to be equal, how many times as far from the heavy one does it have to be? Remember that this factor counts twice." },
        solution: [`At equal distances, the ${big} pulls ${q * q} times as hard.`, `If the probe is ${q} times as far from it, that pull gets ${q} × ${q} = ${q * q} times weaker, which is exactly what we need.`, `So divide the ${D} ${unit} into ${q + 1} equal parts, with ${q} of them on the side of the ${big} and 1 on the side of the ${small}.`, `${D} × ${q} / ${q + 1} = ${num(x)} ${unit}.`],
        sense: "The Moon has 1/81 of the Earth's mass. For those two, this place is nine tenths of the way to the Moon.",
        proof: () => solve((d) => (q * q) / (d * d) - 1 / ((D - d) * (D - d)), D * 0.01, D * 0.99),
      };
    },
  },
  {
    id: "charge-adds", name: "Charges add up, and can cancel", concept: true,
    spot: "Protons, electrons, quarks or ions get put together, something is neutral, or a particle falls apart and one piece is missing.",
    teach: [
      "Think of a game where you can win and lose points. A team that won 50 and lost 50 has a score of zero, and so does a team that never played. You can't tell them apart from the score. But if you take away just one of the lost points, the first team is suddenly at plus one, and the other team has nothing to take away.",
      "An apple is like the first team. It has about 3 × 10²⁵ protons and just as many electrons. The pushes and pulls between two apples are gigantic, but they cancel almost perfectly. That's why it looks as if there's only gravity, which is so much weaker.",
      "Inside a proton it's the same game, played with thirds. An up quark has +2/3 and a down quark has −1/3, so two ups and a down give you 2/3 + 2/3 − 1/3 = 1.",
      "And the total never changes. Whatever crashes or falls apart, the charge is the same before and after. So if one piece is missing, you can work out its charge even if nobody saw it.",
    ],
    see: {
      demo: { plot: "dipole" },
      guess: "One curve is the field of a single charge. The other is for a plus and a minus side by side, which are neutral as a whole. Read off both at distance 4. Does the neutral pair have no field at all? Then go out to 8, where the single charge drops to a quarter. Will the pair drop to a quarter too?",
      saw: "At 4 the single charge gives 0.250 and the pair gives 0.129. So neutral doesn't mean nothing, because one of the two charges is always a little nearer. At 8 the single charge gives 0.063, but the pair gives only 0.016, an eighth of what it was. The farther you go, the better plus and minus cancel. That's why neighboring atoms cling together while two apples don't do anything.",
    },
    plan: [
      "Write down every piece with its charge, including the sign.",
      "Add them from left to right.",
      "If something falls apart, the total before has to equal the total after. Use that to find the missing piece.",
      "If you don't feel anything from outside, ask whether it's empty or balanced. It's nearly always balanced.",
    ],
    say: {
      ask: "If the electric force is so much stronger than gravity, why do we feel gravity and not the electric force?",
      points: ["There are two kinds of charge, and things contain equal amounts of both", "So the pushes and pulls cancel", "Gravity has only one kind, and it always pulls", "With a whole planet pulling, gravity adds up and wins"],
      model: "There are two kinds of electric charge, and everything around us contains equal amounts of both, mixed together. For every push there's a pull of the same size, so they cancel. Gravity only pulls, so the pull of the whole Earth adds up. The weaker force wins because the stronger one is balanced.",
    },
    step: "A force that hides itself",
    before: { lesson: "atoms", what: "ions in a salt crystal, and how charges push and pull on each other" },
    make: (r, level) => {
      if (level === 1 && r.chance(0.55)) return ion(r);
      if (level === 2 && r.chance(0.65)) return quarks(r);
      if (level === 3 && r.chance(0.75)) return r.chance(0.55) ? missing(r) : copper(r);
      return chargeCases(r, level);
    },
  },
  {
    id: "scale-model", name: "Sizes a hundred thousand times apart",
    spot: "The question compares an atom with its nucleus, or blows everything up or shrinks it to a size you can picture.",
    teach: [
      "Put a pea in the middle of a football stadium 200 meters across. That's a lot of empty space, since the stadium is about 30,000 times as wide as the pea. But it's not even close to enough. An atom is 100,000 times as wide as its nucleus, so if the nucleus were the pea, the atom would be 700 meters across. That's more than three stadiums side by side.",
      "When you make a model, you get to choose one size. After that everything is fixed, because it all gets stretched by the same factor, and the ratio between two sizes stays the same. So multiply by 100,000 to go from the nucleus to the atom, and divide by 100,000 to come back.",
      "The rest is counting zeros. It's two from centimeters to meters, and three more from meters to kilometers. A hundred thousand has five zeros too, so 1 cm in the nucleus becomes 1 km in the atom.",
      "When you want the space something takes up, the factor counts three times, for length, width and height. That's why a nucleus fills only 1 part in 10¹⁵ of its atom.",
    ],
    plan: [
      "Which size do you know, the nucleus or the atom?",
      "To go from the nucleus to the atom, multiply by 10⁵. To go from the atom to the nucleus, divide by 10⁵.",
      "Work in meters, and count the zeros.",
      "Turn the result into the unit you're asked for.",
      "For a volume, use the factor three times.",
    ],
    say: {
      ask: "If atoms are mostly empty, what makes a table feel solid?",
      points: ["The nucleus is a hundred thousand times smaller across than the atom", "The rest of the atom belongs to the electrons", "Electrons resist being crowded together", "So solid means that something pushes back, not that the space is full"],
      model: "The nucleus is a hundred thousand times smaller across than its atom, and the rest belongs to a few light electrons. But electrons resist when you try to crowd other electrons into the same place. That resistance is what I feel when I lean on the table. Solid doesn't mean full. It means that something pushes back.",
    },
    step: "Mostly empty",
    before: { lesson: "atoms", what: "how small atoms are" },
    make: (r, level): Made | null => {
      const F = 1e5;
      if (level === 1) {
        const [thing, across] = r.pick([["a pinhead", [1, 2]], ["a poppy seed", [1]], ["a peppercorn", [4, 5]], ["a pea", [6, 7, 8]], ["a cherry", [18, 20, 22]], ["a table tennis ball", [40]], ["a tennis ball", [65]], ["a grain of salt", [0.3, 0.4, 0.5]], ["a marble", [12, 14, 15, 16]], ["an orange", [70, 75, 80]], ["a walnut", [30, 35]], ["a melon", [250, 300]], ["a grape", [16, 18]], ["a hazelnut", [13, 14]], ["a globe", [300, 350]], ["a blueberry", [9, 10, 11]], ["a coin", [20, 23, 25]], ["a soap bubble", [50, 60]], ["a lentil", [5]], ["a golf ball", [43]], ["a plum", [38, 45]], ["a basketball", [240]], ["a beach ball", [400, 450]]] as const);
        const mm = r.pick(across), cm = mm >= 10, shown = cm ? mm / 10 : mm, unit = cm ? "cm" : "mm", m = (mm / 1000) * F, km = m >= 1000, value = km ? m / 1000 : m, asked = km ? "kilometers" : "meters", short = km ? "km" : "m";
        return {
          question: `Blow up an atom until its nucleus is as big as ${thing}, ${num(shown)} ${unit} across. An atom is 100,000 times as wide as its nucleus. How far across is the whole atom now, in ${asked}?`,
          right: { value, why: `${num(shown)} ${unit} × 100,000 = ${num(m)} m${km ? `, which is ${num(value)} km` : ""}.` },
          wrong: [
            { value: shown * F, why: `That's the size in ${cm ? "centimeters" : "millimeters"}. The question asks for ${asked}.`, mistake: "stopped-early", work: [`${num(shown)} × 100,000 = ${num(shown * F)} ${unit}`] },
            { value: value / 10, why: "You lost a zero. A hundred thousand has five of them.", mistake: "zeros-lost", work: [`${num(m / 10)} m`] },
            { value: value * (cm ? 10 : 100), why: `Count the zeros again as you go from ${cm ? "centimeters" : "millimeters"} to ${asked}.`, mistake: "zeros-lost" },
          ],
          typed: { unit: short, hint: `Multiply by 100,000. Then divide by ${cm ? "100" : "1,000"} to turn ${cm ? "centimeters" : "millimeters"} into meters.` },
          solution: ["Everything gets blown up by the same factor, so the atom is still 100,000 times as wide as its nucleus.", `${num(shown)} ${unit} is ${num(mm / 1000)} m, and ${num(mm / 1000)} × 100,000 = ${num(m)} m.`, ...(km ? [`Divide by 1,000 to get kilometers: ${num(value)} km.`] : [])],
          sense: `Picture ${thing} in the middle, with the edge of the atom ${km ? `${num(value / 2)} km` : `${num(value / 2)} m`} away in every direction. In between there are only a few electrons.`,
          // Another way: from the real sizes, 10⁻¹⁵ m and 10⁻¹⁰ m.
          proof: () => { const enlarged = mm / 1000 / 1e-15; return (enlarged * 1e-10) / (km ? 1000 : 1); },
        };
      }
      if (level === 2) {
        const [thing, meters] = r.pick([["a football stadium", [200, 250, 300]], ["a harbor", [900, 1200, 2500]], ["a park", [400, 500, 700]], ["a volcano", [2000, 5000, 10000]], ["a town square", [70, 90, 130]], ["a large hall", [40, 50, 60, 80]], ["a small town", [2000, 3000, 4000]], ["a city", [20000, 25000, 30000, 40000]], ["a running track", [150, 180]], ["an airport", [5000, 6000, 8000]], ["a village", [600, 800, 900]], ["a sports field", [100, 110, 120]], ["a circus tent", [30, 35, 45]], ["a lake", [1000, 1500, 7000, 12000]], ["an island", [9000, 15000, 18000]]] as const);
        const big = r.pick(meters), inMm = (big * 1000) / F, cm = inMm >= 10, value = cm ? inMm / 10 : inMm, unit = cm ? "cm" : "mm";
        return {
          question: `Blow up an atom until it's as big as ${thing}, ${big >= 1000 ? `${num(big / 1000)} km` : `${num(big)} m`} across. How far across is its nucleus now, in ${cm ? "centimeters" : "millimeters"}?`,
          right: { value, why: `The nucleus is 100,000 times smaller: ${num(big)} m / 100,000 = ${num(big / F)} m, which is ${num(value)} ${unit}.` },
          wrong: [
            { value: value * 1000, why: "You lost three zeros. The nucleus is a hundred thousand times smaller across, not a hundred times.", mistake: "zeros-lost" },
            { value: big / F, why: `That's the size in meters. The question asks for ${cm ? "centimeters" : "millimeters"}.`, mistake: "stopped-early", work: [`${num(big)} / 100,000 = ${num(big / F)}`] },
            { value: value * 10, why: "You have one zero too many. Go through meters, one step at a time.", mistake: "zeros-lost" },
            { value: big * F, why: "You multiplied, but the nucleus is the small one, so you need to divide.", mistake: "wrong-way", work: [`${num(big)} × 100,000 = ${num(big * F)}`] },
          ],
          typed: { unit, hint: `Divide by 100,000. Then multiply by ${cm ? "100 to get centimeters" : "1,000 to get millimeters"}.` },
          solution: ["We know the size of the atom, and the nucleus is 100,000 times smaller across.", `${num(big)} m / 100,000 = ${num(big / F)} m.`, `In ${cm ? "centimeters" : "millimeters"} that's ${num(big / F)} × ${cm ? "100" : "1,000"} = ${num(value)} ${unit}.`],
          sense: `${inMm < 1.5 ? "A grain of coarse sand" : inMm < 5 ? "A peppercorn" : inMm < 12 ? "A pea" : inMm < 45 ? "A nut" : inMm < 130 ? "An orange" : "A ball"} in the middle of ${thing.replace(/^an? /, "the ")}, with nearly all the mass in it.`,
          proof: () => { let size = big; for (let i = 0; i < 5; i++) size /= 10; return size * (cm ? 100 : 1000); },
        };
      }
      if (r.chance(0.5)) {
        const [thing, volume, tons] = r.pick([["The steel in a large ship", [4000, 5000, 6000, 7000, 8000, 9000, 12000], 7.9], ["The stone in a great pyramid", [1.5e6, 2e6, 2.5e6], 2.3], ["The iron in a tall tower", [800, 900, 1000, 1200], 7.8], ["The water in a small lake", [2e5, 3e5, 4e5, 5e5, 8e5], 1], ["The concrete in a big dam", [1e6, 2e6, 3e6, 5e6, 8e6], 2.4], ["A block of gold", [2, 3, 5, 8, 10, 15, 20], 19.3], ["The rock in a mountain", [1e9, 2e9, 3e9, 5e9], 2.7], ["The ice in an iceberg", [4e5, 6e5, 9e5], 0.9]] as const);
        const V = r.pick(volume), mm3 = (V / 1e15) * 1e9;
        return {
          question: `${thing} takes up ${V >= 1e6 ? power(V) : num(V)} m³. Suppose you could squeeze all its atoms until there was nothing but nuclei, packed side by side. A nucleus is 10⁵ times smaller across than its atom. How much space would it all take up, in cubic millimeters? (1 m³ is 10⁹ mm³.)`,
          right: { text: `${front(mm3)} mm³`, value: mm3, why: `Length, width and height each shrink by a factor of 10⁵, so the volume shrinks by a factor of 10¹⁵. ${power(V)} m³ / 10¹⁵ = ${power(V / 1e15)} m³, which is ${power(mm3)} mm³.` },
          wrong: [
            { text: `${front(mm3 * 1e10)} mm³`, value: mm3 * 1e10, why: "You used the factor 10⁵ once. But it shrinks in length, width and height, so the factor counts three times.", mistake: "evenly", work: [`${power(V)} / 10⁵ = ${power(V / 1e5)} m³`, `Times 10⁹ is ${power(V * 1e4)} mm³`] },
            ...r.pick([[0, 1], [0, 2], [1, 2], [1, 2]]).map((i) => [
              { text: `${front(mm3 * 1e5)} mm³`, value: mm3 * 1e5, why: "You used the factor twice, which is right for an area. For a volume you need it three times.", mistake: "evenly", work: [`${power(V)} / 10¹⁰ = ${power(V / 1e10)} m³`] },
              { text: `${front(V / 1e15)} mm³`, value: V / 1e15, why: "That's the right number in cubic meters, but each of those is 10⁹ cubic millimeters.", mistake: "zeros-lost", work: [`${power(V)} / 10¹⁵ = ${power(V / 1e15)}`] },
              { text: `${front(V / 1e12)} mm³`, value: V / 1e12, why: "A meter is 1,000 mm. But a cubic meter is 1,000 × 1,000 × 1,000 cubic millimeters.", mistake: "evenly", work: [`${power(V / 1e15)} × 1,000 = ${power(V / 1e12)}`] },
            ][i]),
          ],
          solution: ["Every length gets 10⁵ times smaller. A volume is length times width times height, so it gets 10⁵ × 10⁵ × 10⁵ = 10¹⁵ times smaller.", `${power(V)} / 10¹⁵ = ${power(V / 1e15)} m³.`, `Multiply by 10⁹ to get cubic millimeters: ${power(mm3)} mm³.`],
          sense: `It would still weigh ${power(V * tons, 2)} tonnes. Matter packed like that really exists, in neutron stars.`,
          // Another way: count the atoms. Each takes a cube of 10⁻¹⁰ m, and its nucleus one of 10⁻¹⁵ m.
          proof: () => (V / (1e-10) ** 3) * (1e-15) ** 3 * 1e9,
        };
      }
      const [thing, km] = r.pick([["the Sun", 1.4e6], ["the Earth", 12800], ["Jupiter", 1.4e5], ["the Moon", 3500], ["Mars", 6800], ["Saturn", 1.2e5], ["Neptune", 49000], ["Mercury", 4900]] as const);
      const [second, ratio, said, answer] = r.pick([["The Earth is 150 million km from the Sun", 1.5e8, "times the distance from the Earth to the Sun", "orbits"], ["The Moon is 380,000 km from the Earth", 3.8e5, "times the distance from the Earth to the Moon", "moon"], ["Neptune is 4.5 billion km from the Sun", 4.5e9, "times the distance from Neptune to the Sun", "orbits"]] as const);
      const half = (km * F) / 2, times = half / ratio;
      if (times < 2) return null;
      return {
        question: `Blow up an atom until its nucleus is as big as ${thing}, ${km >= 1e6 ? `${num(km / 1e6)} million` : num(km)} km across. ${second}. Compared with that, how far is it from the center of the atom to its edge? (An atom is 10⁵ times as wide as its nucleus.)`,
        right: { text: `${num(times)} ${said}`, value: times, why: `The atom is ${power(km)} × 10⁵ = ${power(km * F)} km across. From the center to the edge is half of that, ${power(half)} km, and ${power(half)} / ${below(power(ratio))} = ${num(times)}.` },
        wrong: [
          { text: `${num(2 * times)} ${said}`, value: 2 * times, why: "You used the whole width. From the center to the edge is only half of that.", mistake: "stopped-early", work: [`${power(km * F)} / ${below(power(ratio))} = ${num(2 * times)}`] },
          ...r.some([0.01, 0.001, 100, 1000], 2).map((off) => ({ text: `${num(times * off)} ${said}`, value: times * off, why: `Your digits are right, but ${off < 1 ? "some zeros got lost" : "there are too many zeros"}. Write both distances as powers of ten, and subtract the powers.`, mistake: "zeros-lost" })),
        ],
        solution: [`The atom is 10⁵ times as wide as the nucleus: ${power(km)} × 10⁵ = ${power(km * F)} km across.`, `From the center to the edge is half of that: ${power(half)} km.`, `Now compare: ${power(half)} / ${below(power(ratio))}. ${divided(half, ratio, num(times))}`],
        sense: answer === "orbits" ? "Neptune, the farthest planet, is 30 times as far from the Sun as the Earth is." : "The Moon already looks far away, and this is far beyond it.",
        proof: () => { const enlarged = (km * 1000) / 1e-15; return (enlarged * 0.5e-10) / (ratio * 1000); },
      };
    },
  },
  {
    id: "wave-family", name: "Shake faster, shorter wave",
    spot: "The question gives a frequency or a wavelength, compares two members of the family like radio, light and X-rays, or asks how much energy a photon has.",
    teach: [
      "Two people are walking side by side at the same speed. One takes short steps and the other takes long ones, so the one with the short steps has to take more of them each second. For both of them, steps per second times the length of a step gives the speed.",
      "All light waves travel at the same speed, 300,000 km a second. So if a station shakes its electrons 100 million times a second, then 100 million crests have to share those 300,000 km, and that leaves 3 meters for each one.",
      "With powers of ten, you divide in two parts, first the front numbers and then the powers. Take 3 × 10⁸ divided by 2 × 10¹⁴. The front numbers give 1.5, the powers give 8 − 14 = −6, and so you get 1.5 × 10⁻⁶ meters.",
      "One more thing goes with the frequency, and that's the size of the lumps. If a wave shakes twice as fast, each of its photons carries twice the energy. That's why X-rays can harm you and the waves from a radio station don't.",
    ],
    see: {
      demo: { plot: "emwave" },
      guess: "At 100 MHz, one wave is 3 meters long. Now set the frequency to 200 MHz. How many whole waves will fit into the 12 meters of the picture? Still 4, or 8?",
      saw: "Now there are 8, and each one is 1.5 meters long. Twice as many crests leave the antenna each second, and they all travel at the same speed, so they follow each other twice as closely. At 50 MHz only 2 waves fit, each 6 meters long.",
    },
    plan: [
      "Write the frequency as shakes per second, with a power of ten. MHz means 10⁶ and GHz means 10⁹.",
      "Wavelength = speed ÷ frequency. If you want the frequency, divide the speed by the wavelength.",
      "Divide the front numbers, and subtract the powers.",
      "The result is in meters. Turn it into the unit you're asked for.",
      "Check that faster shaking gives you a shorter wave.",
    ],
    say: {
      ask: "Radio, light and X-rays seem so different. What's the same about all of them, and what isn't?",
      points: ["They're all ripples in the electric and magnetic fields", "They all travel at the speed of light", "They differ in how many times a second they shake", "Faster shaking means shorter waves and bigger lumps of energy"],
      model: "They're all the same kind of ripple in the electric and magnetic fields, and they all travel at the speed of light. The only difference is how fast they shake. That sets how long one wave is and how much energy each photon carries. Radio waves can be meters long and come in tiny lumps, while X-rays are about as short as an atom and come in big ones.",
    },
    step: "How long is one wave?",
    make: (r, level): Made | null => {
      if (level === 1) {
        const [who, all] = r.pick([["An FM radio station", [8.8e7, 9.2e7, 9.6e7, 1e8, 1.02e8, 1.05e8]], ["A shortwave station", [5e6, 6e6, 7.5e6, 1e7, 1.2e7, 1.5e7]], ["A longwave station", [1.5e5, 1.8e5, 2e5, 2.5e5]], ["A TV station", [2e8, 5e8, 6e8]], ["An AM radio station", [6e5, 7.5e5, 8e5, 1e6, 1.2e6, 1.5e6]], ["A ship's radio", [1.5e8, 1.6e8]], ["The radio in a control tower", [1.2e8, 1.25e8, 1.3e8]], ["A truck driver's radio", [2.7e7]], ["A remote control for model planes", [3.5e7, 4e7, 7.2e7]], ["A baby monitor", [4e7, 4.5e8]], ["A radio beacon", [3e5, 4e5, 5e5]]] as const);
        const f = r.pick(all), l = C / f;
        if (r.chance(0.35)) {
          // Behind each name stands how many times as often it shakes. A minus means that many times less often.
          const [one, m, unit, others] = r.pick<readonly [string, number, "m" | "cm" | "nm", readonly (readonly [string, readonly number[]])[]]>([
            ["An FM station", 3, "m", [["a TV station", [2, 4, 5]], ["a cell phone", [10]], ["a shortwave station", [-5, -10]]]], ["An AM station", 300, "m", [["a shortwave station", [5, 10]], ["a longwave station", [-4, -5]]]],
            ["A microwave oven", 12, "cm", [["a ship's radar", [4]], ["a TV satellite", [5]], ["a baby monitor", [-5]]]], ["A lamp with red light", 700, "nm", [["an ultraviolet lamp", [2, 3, 5]], ["a hot stove", [-4, -5]], ["a warm wall", [-10]]]],
            ["A truck driver's radio", 11, "m", [["a baby monitor", [2]], ["an FM station", [4]], ["a shortwave station", [-2, -3, -5]]]],
          ]), [other, by] = r.pick(others), times = r.pick(by), k = Math.abs(times), faster = times > 0, end = faster ? m / k : m * k, often = faster ? `${TIMES[k]} as often` : `only ${PARTS[k]} as often`;
          return {
            question: `${one} sends waves that are ${m} ${unit} long. The waves from ${other} shake ${often}. How long are they, in ${unit}?`,
            right: { value: end, why: `Both travel at the same speed, so shaking ${often} makes the waves ${faster ? PARTS[k] : TIMES[k]} as long: ${num(end)} ${unit}.` },
            wrong: [
              { value: faster ? m * k : m / k, why: "That goes the wrong way. When you shake faster, the crests follow each other more closely.", mistake: "wrong-way", work: [`${m} ${faster ? "×" : "/"} ${k} = ${num(faster ? m * k : m / k)} ${unit}`] },
              { value: m, why: "It's true that they all have the same speed. But that doesn't mean they have the same wavelength.", mistake: "one-of-two", work: [`Same speed, so still ${m} ${unit}`] },
              { value: faster ? m / (k * k) : m * k * k, why: "The factor only counts once here, because nothing is squared.", mistake: "evenly", work: [`${m} ${faster ? "/" : "×"} ${k * k} = ${num(faster ? m / (k * k) : m * k * k)} ${unit}`] },
            ],
            typed: { unit, hint: "Frequency times wavelength gives the speed, and that's the same for both." },
            solution: ["All the waves in this family travel at the speed of light, so frequency times wavelength is the same for both.", `The frequency is ${faster ? `${TIMES[k]} as high, so we divide the wavelength by ${k}` : `only ${PARTS[k]} as high, so we multiply the wavelength by ${k}`}: ${m} ${faster ? "/" : "×"} ${k} = ${num(end)} ${unit}.`],
            sense: `${faster ? "Faster shaking makes shorter waves" : "Slower shaking makes longer waves"}.`,
            proof: () => { const meters = m * { m: 1, cm: 0.01, nm: 1e-9 }[unit], rate = (C / meters) * (faster ? k : 1 / k); return (C / rate / meters) * m; },
          };
        }
        return {
          question: `${who} shakes its electrons ${power(f)} times a second. The waves travel at 3 × 10⁸ m/s. How long is one wave, in meters?`,
          right: { value: l, why: `3 × 10⁸ / ${below(power(f))} = ${num(l)} m.` },
          wrong: [
            { value: f / C, why: "You divided upside down. Faster shaking has to give you a shorter wave.", mistake: "wrong-way", work: [`${power(f)} / (3 × 10⁸) = ${num(f / C)}`] },
            { value: l * 10, why: "Your front numbers are right, but the powers of ten are off by one. Try subtracting them again.", mistake: "zeros-lost" },
            { value: l / 10, why: "Your front numbers are right, but the powers of ten are off by one. Try subtracting them again.", mistake: "zeros-lost" },
          ],
          typed: { unit: "m", hint: "Wavelength = speed ÷ frequency. Divide the front numbers, then subtract the powers." },
          solution: [`In one second ${power(f)} crests go out, and by then the first one is already 3 × 10⁸ m away.`, `They share that distance, so each one gets 3 × 10⁸ / ${below(power(f))} meters.`, divided(C, f, `${num(l)} m`)],
          sense: l > 150 ? "Waves this long bend around hills, so they reach a long way." : l > 8 ? "Waves like these need long antennas." : "Antennas are often about a half or a quarter as long as the wave.",
          // Another way: follow a crest in tiny steps of time until the next one leaves the sender.
          proof: () => { let way = 0, turned = 0; const dt = 1 / f / 1000; while (turned < 1 - 5e-4) { way += C * dt; turned += f * dt; } return way; },
        };
      }
      if (level === 2) {
        const back = r.chance(0.45);
        if (!back) {
          const [who, f, unit, per] = r.pick([["A microwave oven", 2.45e9, "cm", 100], ["A wireless network", r.pick([5e9, 6e9]), "cm", 100], ["A cell phone", r.pick([8e8, 9e8, 1.8e9, 2e9, 2.5e9, 3.5e9]), "cm", 100], ["A ship's radar", r.pick([3e9, 9e9, 1e10]), "cm", 100], ["A car's radar", r.pick([2.4e10, 7.5e10, 7.7e10]), "mm", 1000], ["A TV satellite", r.pick([1.1e10, 1.2e10, 1.25e10]), "mm", 1000], ["A warm wall", r.pick([2e13, 2.5e13, 3e13]), "thousandths of a mm", 1e6], ["A lamp with red light", r.pick([4e14, 4.3e14, 4.6e14]), "nm", 1e9], ["A lamp with green light", r.pick([5.5e14, 5.7e14]), "nm", 1e9], ["A lamp with violet light", r.pick([7.2e14, 7.5e14]), "nm", 1e9]] as const);
          const m = C / f, value = m * per, say = per === 100 ? "There are 100 cm in a meter" : per === 1000 ? "There are 1,000 mm in a meter" : per === 1e6 ? "There are a million of those in a meter" : "A nanometer, nm, is 10⁻⁹ m";
          return {
            question: `${who} sends out waves that shake ${power(f)} times a second. They travel at 3 × 10⁸ m/s. How long is one wave, in ${unit}?${per === 1e9 ? " (1 nm is 10⁻⁹ m.)" : ""}`,
            right: { value, why: `3 × 10⁸ / ${below(power(f))} = ${power(m)} m, which is ${num(value)} ${unit}.` },
            wrong: [
              { value: m, why: `That's the length in meters. The question asks for ${unit}.`, mistake: "stopped-early", work: [`3 × 10⁸ / ${below(power(f))} = ${power(m)}`] },
              { value: f / C, why: "You divided upside down. Faster shaking has to give you a shorter wave.", mistake: "wrong-way", work: [`${power(f)} / (3 × 10⁸) = ${power(f / C)}`] },
              { value: value * 10, why: "Your digits are right, but you have one zero too many. Try subtracting the powers of ten again.", mistake: "zeros-lost" },
              { value: value / 10, why: "Your digits are right, but you've lost a zero. Try subtracting the powers of ten again.", mistake: "zeros-lost" },
            ],
            typed: { unit, hint: "Wavelength = speed ÷ frequency gives you meters. Then change the unit." },
            solution: [`Wavelength = speed ÷ frequency = 3 × 10⁸ / ${below(power(f))}.`, divided(C, f, `${power(m)} m`), per === 1e9 ? `A nanometer is 10⁻⁹ m. When we divide by that, the power goes up by 9, and we get ${num(value)} nm.` : `${say}, so that's ${num(value)} ${unit}.`],
            sense: per === 1e9 ? "Visible light goes from about 400 nm for violet to 750 nm for red. An atom is only a few tenths of a nm across." : per === 1e6 ? "Your eyes can't see it, but your skin feels it as warmth." : "The antennas for it are about this size or a bit smaller.",
            proof: () => solve((l) => (l / per) * f - C, 0, (3 * C * per) / f),
          };
        }
        const l = r.pick([0.03, 0.06, 0.12, 0.15, 0.3, 0.5, 0.6, 1.5, 2, 2.5, 5, 6, 7.5, 12, 15, 20, 25, 30, 50, 60]), f = C / l, giga = f >= 1e9, unit = giga ? "GHz" : "MHz", per = giga ? 1e9 : 1e6, shown = l < 1 ? `${num(l * 100)} cm` : `${num(l)} m`;
        return {
          question: `The waves from a radio antenna are ${shown} long, from crest to crest. They travel at 3 × 10⁸ m/s. What is their frequency, in ${unit}? (1 ${unit} is ${power(per)} times a second.)`,
          right: { value: f / per, why: `Frequency = speed ÷ wavelength = 3 × 10⁸ / ${num(l)} = ${power(f)} times a second, or ${num(f / per)} ${unit}.` },
          wrong: [
            { value: (C * l) / per, why: "You multiplied. But long waves pass by less often, so a longer wave has to give you a lower frequency.", mistake: "wrong-way", work: [`3 × 10⁸ × ${num(l)} = ${power(C * l)}`] },
            ...(l < 1 ? [{ value: C / (l * 100) / per, why: `That ${num(l * 100)} is in centimeters. The speed is in meters a second, so the length has to be in meters too.`, mistake: "zeros-lost", work: [`3 × 10⁸ / ${num(l * 100)} = ${power(C / (l * 100))}`] }] : []),
            { value: (f / per) * 10, why: "Your digits are right, but you have one zero too many.", mistake: "zeros-lost" },
            { value: f / per / 10, why: "Your digits are right, but you've lost a zero.", mistake: "zeros-lost" },
          ],
          typed: { unit, hint: `In one second, 3 × 10⁸ m of waves go by. How many waves is that, if each one is ${shown} long?` },
          solution: [`In one second, a stretch of waves 3 × 10⁸ m long goes by.`, `Each wave takes up ${num(l)} m of that, so there are 3 × 10⁸ / ${num(l)} of them.`, divided(C, l, power(f), true), `That many a second is ${num(f / per)} ${unit}.`],
          sense: f > 8.7e7 && f < 1.1e8 ? "That's in the FM band." : "To compare, FM radio is near 100 MHz, and its waves are about 3 m long.",
          proof: () => { let shaken = 0; const bit = C / 1e5; for (let i = 0; i < 1e5; i++) shaken += bit / l; return shaken / per; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const cm = r.pick([3, 4, 5, 6, 7.5, 10, 12.5, 15, 25, 30, 50, 60, 75, 100]), part = r.pick([[4, "a quarter of", "a quarter of a"], [2, "half of", "half a"]] as const), l = (cm / 100) * part[0], f = C / l, thing = r.pick(["a car", "a small boat", "a toy helicopter", "a garage door opener", "a weather station"]);
        return {
          question: `The rod antenna on ${thing} is ${num(cm)} cm long. A rod like this works best when it's ${part[2]} wavelength long. What frequency was it made for, in MHz? The waves travel at 3 × 10⁸ m/s.`,
          right: { value: f / 1e6, why: `The whole wave is ${part[0]} × ${num(cm)} cm = ${num(l)} m, and 3 × 10⁸ / ${num(l)} = ${power(f)} times a second.` },
          wrong: [
            { value: (f * part[0]) / 1e6, why: `You used the rod as the whole wave, but it's only ${part[1]} it.`, mistake: "one-of-two", work: [`3 × 10⁸ / ${num(cm / 100)} = ${power(f * part[0])}`] },
            { value: (f * part[0] * part[0]) / 1e6, why: `You divided the length by ${part[0]}. But the wave is longer than the rod, not shorter.`, mistake: "wrong-way", work: [`${num(cm)} / ${part[0]} = ${num(cm / part[0])} cm`, `3 × 10⁸ / ${num(cm / part[0] / 100)} = ${power(f * part[0] * part[0])}`] },
            { value: f / 1e8, why: `The speed is in meters a second, so the length has to be in meters too.`, mistake: "zeros-lost", work: [`3 × 10⁸ / ${num(l * 100)} = ${power(f / 100)}`] },
          ],
          typed: { unit: "MHz", hint: `First find the length of the whole wave, in meters. Then frequency = speed ÷ wavelength.` },
          solution: [`The rod is ${part[1]} the wave, so the wave is ${part[0]} × ${num(cm)} = ${num(l * 100)} cm, or ${num(l)} m.`, `Frequency = speed ÷ wavelength = 3 × 10⁸ / ${num(l)}.`, divided(C, l, `${power(f)} times a second`, true), `One MHz is a million times a second, so that's ${num(f / 1e6)} MHz.`],
          sense: "The rod antenna on a car is often about 75 cm long, which is a quarter of a 3 m FM wave.",
          proof: () => solve((x) => C / (x * 1e6) / part[0] - cm / 100, 1, 1e5),
        };
      }
      if (kind === 1) {
        const [a, fa] = r.pick([["red light", 4e14], ["green light", 5.5e14], ["FM radio", 1e8], ["microwaves", 2.45e9], ["heat rays from a warm wall", 3e13]] as const), [b, fb] = r.pick([["X-rays", r.pick([1e18, 2e18, 5e18])], ["gamma rays", r.pick([1e20, 3e20])], ["ultraviolet light", r.pick([1.2e15, 1.5e15, 3e15])], ["violet light", 7.5e14]] as const), k = fb / fa;
        if (k < 1.5) return null;
        return {
          question: `The frequency of ${a} is ${power(fa)} shakes a second, and the frequency of ${b} is ${power(fb)}. The energy of a photon is h × f, with the same h for all of them. How many photons of ${a} have as much energy as one photon of ${b}?`,
          right: { text: `About ${power(k)}`, value: k, why: `The energy goes as the frequency, and ${power(fb)} / ${below(power(fa))} = ${power(k)}.` },
          wrong: [
            { text: "One, because a photon is a photon", value: 1, why: "Every photon is one lump, but the lumps aren't all the same size. The faster the shaking, the bigger the lump.", mistake: "one-of-two" },
            ...r.some([
              { text: `About ${power(1 / k)}`, value: 1 / k, why: `Your fraction is upside down. A photon of ${b} has more energy, so it takes more than one of the others.`, mistake: "wrong-way", work: [`${power(fa)} / ${below(power(fb))} = ${power(1 / k)}`] },
              ...[100, 1e4, 0.01].map((off) => ({ text: `About ${power(k * off)}`, value: k * off, why: "Your front number is right, but the zeros aren't. Try subtracting the powers of ten again.", mistake: "zeros-lost" })),
            ], 2),
          ],
          solution: ["The energy of a photon is h × f. Since h is the same for both, it drops out when we compare them.", `That leaves the ratio of the frequencies: ${power(fb)} / ${below(power(fa))}.`, divided(fb, fa, power(k))],
          sense: "Many small lumps can't do what one big one does. A single X-ray photon can break a molecule, but radio waves can only warm it up, no matter how strong they are.",
          proof: () => { const h = 6.626e-34; return (h * fb) / (h * fa); },
        };
      }
      const [from, to, d, said] = r.pick([["a router", "a laptop", r.pick([3, 6, 9, 12]), "m"], ["a cell tower", "a phone", r.pick([600, 900, 1500, 3000]), "m"], ["a car key", "a car", r.pick([6, 15, 30]), "m"]] as const), f = from === "a router" ? r.pick([2.4e9, 5e9]) : from === "a car key" ? r.pick([3e8, 4.5e8, 9e8]) : r.pick([8e8, 1.8e9, 2e9]), l = C / f, n = d / l;
      return {
        question: `The waves from ${from} shake ${power(f)} times a second and travel at 3 × 10⁸ m/s. ${capital(to)} is ${num(d)} ${said} away. How many waves are there between the two at any moment?`,
        right: { value: n, why: `One wave is 3 × 10⁸ / ${below(power(f))} = ${num(l)} m long, and ${num(d)} / ${num(l)} = ${num(n)}.` },
        wrong: [
          { value: l, why: `${num(l)} is the length of one wave in meters. Now see how many times that fits into ${num(d)} m.`, mistake: "stopped-early", work: [`3 × 10⁸ / ${below(power(f))} = ${num(l)}`] },
          { value: d * l, why: "You multiplied. But the shorter the waves are, the more of them have to fit.", mistake: "wrong-way", work: [`${num(d)} × ${num(l)} = ${num(d * l)}`] },
          { value: f / C, why: `That's how many waves there are in one meter. The distance is ${num(d)} m.`, mistake: "stopped-early", work: [`${power(f)} / (3 × 10⁸) = ${num(f / C)}`] },
        ],
        typed: { unit: "waves", hint: "First find how long one wave is. Then see how many times it fits into the distance." },
        solution: [`One wave is 3 × 10⁸ / ${below(power(f))} meters long.`, divided(C, f, `${num(l)} m`), `Now see how many times that fits into ${num(d)} m: ${num(d)} / ${num(l)} = ${num(n)} waves.`],
        sense: `The first wave only needs ${power(d / C)} seconds to get there, and in that time the antenna has shaken its electrons ${num(n)} times.`,
        proof: () => (d / C) * f,
      };
    },
  },
  {
    id: "uncertainty", name: "Position and momentum can't both be exact",
    spot: "You know a position to within some distance, or something is locked into a tiny space, and the question is about its momentum, its speed or its size.",
    teach: [
      "Whistle a very short blip. Which note was it? Nobody can say, because there was hardly any vibration to listen to. A long whistle has a clear note, but it doesn't happen at one clear moment. You can't have a sound that's very short and also has an exact pitch, and better ears wouldn't help.",
      "A particle is a wave like that. Where the wave is tells you the position, and the number of crests per meter tells you the momentum. If you squeeze the wave into a small space, the momentum gets spread out. When you multiply the two spreads, you always get at least ħ/2, which is about 5 × 10⁻³⁵ in meters, kilograms and seconds.",
      "Momentum is mass times velocity. So with the same spread in position, a light thing has a large spread in velocity and a heavy thing has a tiny one. For an electron in an atom, it's a thousand kilometers a second. For a ball, it wouldn't add up to the width of an atom in a thousand years.",
      "This is what gives atoms their size. If you squeeze the electron closer to the nucleus, it has to move faster. That costs energy, and at some size it costs more than the electron gains by being closer.",
    ],
    see: {
      demo: { plot: "atomsize" },
      guess: "Read off the total energy at sizes of 0.03, 0.053 and 0.1 nanometers. The nucleus pulls the electron in, so will the smallest atom have the lowest energy?",
      saw: "No. The totals are about −5.7, −13.6 and −10.6 eV. The electric energy is lower in the smallest atom, but the energy of motion has gone up much more, to over 42 eV. The lowest total is at 0.053, so that's the size the atom has.",
    },
    plan: [
      "Take the spread in position, Δx, in meters.",
      "Divide 5 × 10⁻³⁵ by it. That's the smallest possible spread in momentum, Δp.",
      "If you want a velocity, divide by the mass in kilograms.",
      "Compare the result with something you know. Is it big enough to matter?",
    ],
    say: {
      ask: "If I had a perfect microscope, couldn't I see exactly where an electron is and how fast it's going?",
      points: ["It has nothing to do with the microscope", "An electron acts like a wave, and the crests per meter tell you its momentum", "A wave squeezed into one spot doesn't have a definite number of crests per meter", "So the electron doesn't have an exact value for both at once"],
      model: "No, and the microscope isn't the problem. An electron acts like a wave. Its position is where the wave is, and its momentum depends on how close together the crests are. If the wave is squeezed into one spot, there are too few crests to say how far apart they are. So there isn't any exact momentum for me to find.",
    },
    step: "The smallest spread there is",
    before: { lesson: "atoms", what: "why atoms never stop moving, even at absolute zero" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [thing] = r.pick(THINGS.slice(0, 6)), n = r.pick([1, 2, 2.5, 4, 5, 8]), k = r.pick([-6, -7, -8, -9, -10, -11]), dx = n * 10 ** k, dp = LEAST / dx, say = (x: number) => `${front(x)} kg·m/s`;
        if (r.chance(0.3)) {
          const times = r.pick([2, 3, 4, 5, 10, 20, 50, 100, 1000]);
          return {
            question: `The position of ${thing} is known to within ${power(dx)} m. In a second experiment, it's known ${times === 2 ? "twice" : `${num(times)} times`} as exactly. What happens to the smallest possible spread in its momentum?`,
            right: { text: `It gets ${num(times)} times larger`, value: times, why: "The product of the two spreads has the same smallest value as before. So if you divide one of them by a number, you have to multiply the other by it." },
            wrong: [
              { text: `It gets ${num(times)} times smaller`, value: 1 / times, why: "Then both would get more exact at once, and their product would be smaller than the rule allows.", mistake: "wrong-way" },
              r.pick([
                { text: "It stays the same", value: 1, why: "Position and momentum are tied together. If you pin down one, the other gets more spread out.", mistake: "blame-tools" },
                { text: `It gets ${num(times * times)} times larger`, value: times * times, why: "The factor only counts once here. The rule just multiplies the two spreads, and nothing is squared.", mistake: "evenly" },
              ]),
            ],
            solution: ["The spread in position times the spread in momentum is at least ħ/2.", `The position is known ${num(times)} times as exactly, so its spread is divided by ${num(times)}.`, `To keep the product the same, we have to multiply the other spread by ${num(times)}.`],
            sense: "It's like squeezing one end of a balloon. The other end bulges.",
            proof: () => spreadOfWave(dx / times) / spreadOfWave(dx),
          };
        }
        return {
          question: `The position of ${thing} is known to within ${power(dx)} m. What is the smallest possible spread in its momentum? (Δx × Δp is at least 5 × 10⁻³⁵ in meters, kilograms and seconds.)`,
          right: { text: say(dp), value: dp, why: `5 × 10⁻³⁵ / ${below(power(dx))} = ${power(dp)}.` },
          wrong: [
            { text: say(LEAST * dx), value: LEAST * dx, why: "You multiplied. But a more exact position has to give you a larger spread in momentum.", mistake: "wrong-way", work: [`5 × 10⁻³⁵ × ${power(dx)} = ${power(LEAST * dx)}`] },
            ...r.some([
              { text: say(LEAST), value: LEAST, why: "That's the smallest value of the product. You haven't used the spread in position yet.", mistake: "stopped-early" },
              ...[100, 1e4, 1e5, 0.001].map((off) => ({ text: say(dp * off), value: dp * off, why: "Your front number is right, but the power of ten isn't. Subtract the power on the bottom from the one on top.", mistake: "zeros-lost" })),
            ], 2),
          ],
          solution: ["The rule says Δx × Δp is at least 5 × 10⁻³⁵.", `So Δp is at least 5 × 10⁻³⁵ / ${below(power(dx))}.`, `Front numbers: 5 / ${num(n)} = ${num(5 / n)}. Powers: −35 − (${num(k)}) = ${num(-35 - k)}. Together that makes ${power(dp)} kg·m/s.`],
          sense: "Whether that's a lot depends on the mass. For an electron it's huge, and for a grain of dust it's nothing.",
          proof: () => spreadOfWave(dx),
        };
      }
      if (level === 2) {
        const [thing, m] = r.pick(THINGS), small = m < 1e-20, dx = r.pick([1, 2, 5]) * 10 ** (small ? r.pick([-9, -10, -11]) : r.pick([-6, -7, -8, -9])), dp = LEAST / dx, dv = dp / m, say = (x: number) => `${power(x, 2)} m/s`;
        if (dv > 3e7) return null;
        const wait = power(1e-10 / dv, 1), seen = dv > 1 ? "That's a lot. Something this light can't sit still in such a small space." : dv > 1e-9 ? "That's slow, but you could notice it with good instruments." : `At that speed it takes about ${wait === "1" ? "a second" : `${wait} seconds`} to move by the width of an atom. A year is about 3 × 10⁷ seconds.`;
        return {
          question: `The position of ${thing} is known to within ${power(dx)} m. Its mass is ${power(m)} kg. What is the smallest possible spread in its velocity? (Δx × Δp is at least 5 × 10⁻³⁵ in meters, kilograms and seconds.)`,
          right: { text: `About ${say(dv)}`, value: dv, why: `Δp is 5 × 10⁻³⁵ / ${below(power(dx))} = ${power(dp)}. Divide that by the mass and you get about ${power(dv, 2)} m/s.` },
          wrong: [
            { text: `About ${say(dp)}`, value: dp, why: "That's the spread in momentum. To get the velocity, divide by the mass.", mistake: "one-of-two", work: [`5 × 10⁻³⁵ / ${below(power(dx))} = ${power(dp)}`] },
            ...r.some([
              { text: `About ${say(dp * m)}`, value: dp * m, why: "You multiplied by the mass. That would make heavy things the restless ones.", mistake: "wrong-way", work: [`${power(dp)} × ${power(m)} = ${power(dp * m)}`] },
              { text: "Zero, with good enough instruments", value: 0, why: "The limit doesn't come from the instruments. When the position is this exact, there's no exact velocity to find.", mistake: "blame-tools" },
              // Nothing goes faster than light, so such a choice would give itself away.
              ...[100, 1e3, 1e4].filter((off) => dv * off < C).map((off) => ({ text: `About ${say(dv * off)}`, value: dv * off, why: "Your front numbers are right, but the zeros aren't. Go through the powers of ten one more time.", mistake: "zeros-lost" })),
            ], 2),
          ],
          solution: [`The smallest spread in momentum is Δp = 5 × 10⁻³⁵ / ${below(power(dx))} = ${power(dp)} kg·m/s.`, `Momentum is mass times velocity, so we divide by the mass: ${power(dp)} / ${below(power(m))}.`, divided(dp, m, `${power(dv)} m/s`, m >= 0.01)],
          sense: seen,
          proof: () => spreadOfWave(dx) / m,
        };
      }
      if (r.chance(0.45)) {
        const [name, k] = r.pick([["a muon", 207], ["a negative pion", 273], ["a particle like an electron, but twice as heavy,", 2], ["a particle like an electron, but 5 times as heavy,", 5], ["a particle like an electron, but 10 times as heavy,", 10], ["a particle like an electron, but 50 times as heavy,", 50]] as const), [atom, start] = r.pick([["a hydrogen atom", 53], ["a helium atom that has only one electron left", 26.5], ["a lithium atom that has only one electron left", 17.7]] as const), a = start / k, fold = k === 2 ? "twice" : `${k} times`;
        return {
          question: `In ${atom}, the electron is typically about ${start} pm from the nucleus. (1 pm is 10⁻¹² m.) Now replace it with ${name}${k > 200 ? `, which has the same charge and is ${k} times as heavy` : " with the same charge"}. How far from the nucleus is the new particle, in pm? (Assume the nucleus is so heavy that it doesn't move. The electric energy goes as 1 / size, and the energy of motion is the momentum squared divided by twice the mass.)`,
          right: { value: a, why: `If the particle is ${fold} as heavy, you can squeeze it ${fold} as tightly before its motion costs too much: ${start} / ${k} = ${num(a)} pm.` },
          wrong: [
            { value: start, why: "It's true that the pull is the same. But the energy of motion depends on the mass.", mistake: "one-of-two", work: [`Same charges, so still ${start} pm`] },
            { value: start * k, why: "That goes the wrong way. You can squeeze a heavier particle more tightly, because the same momentum costs it less energy.", mistake: "wrong-way", work: [`${start} × ${k} = ${num(start * k)} pm`] },
            { value: start / Math.sqrt(k), why: "If you only think about the energy of motion, the square root looks right. But the electric energy changes with the size too, and that moves the balance farther in.", mistake: "one-of-two", work: [`${start} / √${k} = ${num(start / Math.sqrt(k))} pm`] },
            { value: start / (k * k), why: "The mass only counts once here, not twice.", mistake: "evenly", work: [`${start} / ${k}² = ${num(start / (k * k))} pm`] },
          ],
          typed: { unit: "pm", hint: "Two energies are in a contest. At a size a, the momentum is about ħ / a. So how does the energy of motion depend on the mass and on a? At what size do the two balance again?" },
          solution: ["When the particle is squeezed into a size a, its momentum p is about ħ / a. Its energy of motion is p² / 2m, so it goes as 1 / (m a²).", "The electric energy goes as 1 / a. The atom settles at the size where shrinking a little more would cost as much energy of motion as it gains in electric energy.", `Now make m ${fold} as large and divide a by ${k}. Then 1 / (m a²) gets ${num(k * k)} / ${k} = ${k} times as large, and 1 / a gets ${k} times as large too, so the two still balance.`, `So the new distance is ${start} / ${k} = ${num(a)} pm.`],
          sense: k > 200 ? "People have really made atoms like this. The heavy particle gets so close to the nucleus that you can use it to measure how big the nucleus is." : "So atoms are as big as they are because the electron is so light.",
          // Another way: try all sizes, and take the one with the lowest total energy.
          proof: () => { const E = (x: number) => (start * start) / (x * x) / k - (2 * start) / x; return solve((x) => slope(E, x, x * 1e-4), start / k / 5, start * 3); },
        };
      }
      const [thing, m] = r.pick(THINGS.slice(0, 7)), light = m < 1e-20, dx = r.pick([1, 2, 5]) * 10 ** (light ? r.pick([-8, -9, -10]) : r.pick([-7, -8])), [t, said] = light ? r.pick([[1e-6, "a millionth of a second"], [1e-3, "a thousandth of a second"], [1, "one second"]] as const) : r.pick([[3.2e7, "a year, or 3.2 × 10⁷ seconds,"], [3.2e9, "a hundred years, or 3.2 × 10⁹ seconds,"], [86400, "a day, or 86,400 seconds,"]] as const), dp = LEAST / dx, dv = dp / m, way = dv * t, say = (x: number) => `About ${power(x, 2)} m`;
      if (dv > 3e7 || (way > dx / 5 && way < dx * 5)) return null;
      return {
        question: `${capital(thing)}, with a mass of ${power(m)} kg, has a position known to within ${power(dx)} m. Then it's left alone. After ${said} how much spread in position has come from the spread in its velocity?`,
        right: { text: say(way), value: way, why: `The spread in momentum is ${power(dp)} kg·m/s, so the spread in velocity is ${power(dv)} m/s. In ${num(t)} s that makes ${power(way)} m.` },
        wrong: [
          { text: say(dp * t), value: dp * t, why: "You used the spread in momentum as if it were a velocity. Divide by the mass first.", mistake: "one-of-two", work: [`${power(dp)} × ${num(t)} = ${power(dp * t, 2)}`] },
          ...r.some([
            { text: `None. It's still within ${power(dx)} m`, value: dx, why: "An exact position comes with a spread in velocity. So the places where you might find it drift farther and farther apart.", mistake: "blame-tools" },
            ...[1e4, 1e3, 1e-3].map((off) => ({ text: say(way * off), value: way * off, why: "Your front numbers are right, but something went wrong with the powers of ten.", mistake: "zeros-lost" })),
          ], 2),
        ],
        solution: [`First we need the momentum: Δp = 5 × 10⁻³⁵ / ${below(power(dx))} = ${power(dp)} kg·m/s.`, `Then we divide by the mass to get the velocity: ${power(dp)} / ${below(power(m))}.`, divided(dp, m, `${power(dv)} m/s`), `In ${num(t)} s that makes ${power(dv)} × ${num(t)} = ${power(way)} m.`],
        sense: way > dx ? `That's ${power(way / dx, 1)} times the spread it started with. The more exact the start, the faster it spreads out.` : "That's less than the spread it started with. For something this heavy, nobody will ever notice.",
        proof: () => { const v = spreadOfWave(dx) / m; let at = 0; for (let i = 0; i < 1000; i++) at += (v * t) / 1000; return at; },
      };
    },
  },
  {
    id: "only-chances", name: "Chances for one, laws for many", concept: true,
    spot: "You get a percentage for photons, atoms or particles, and the question is what one of them does, or what a crowd does.",
    teach: [
      "If you make light very faint, the clicks from a detector don't get any softer. They're just as loud as before, and they only come less often. So light arrives in whole lumps, and at a window each lump goes one way as a whole.",
      "Which way will it go? Think of a trick coin that lands on heads 4 times in 100. With a real coin you could say that if you knew the push and the air exactly, you could work out how it lands. With a photon, as far as anyone can tell, there's no hidden push like that. People have looked, and the simple versions are ruled out.",
      "So is that the end of exact science? No, because even though you can't predict one photon, a million of them are very predictable. About 40,000 bounce, and the count is hardly ever off by more than a few hundred. You can test the theory very precisely, as long as you use crowds.",
    ],
    see: {
      demo: { widget: "coins" },
      guess: "Each result here is the number of heads when you flip 100 fair coins. Do it 100 times. How many of your 100 results will be exactly 50? And how many will be between 45 and 55?",
      saw: "Only about 8 out of 100 are exactly 50, but about 73 out of 100 are between 45 and 55. If you do it a few more times, that share hardly changes. You can't predict any single result, but the hill always has the same shape. It's the same with photons.",
    },
    plan: [
      "Is the question about one, or about many?",
      "If it's about one, it goes one way or the other as a whole, and all you know is the chance.",
      "If it's about many, multiply the number by the chance to get the average. The count will jump around it, and in small crowds it jumps a lot.",
      "If there are several in a row, each one starts fresh. To get \"this and also that\", multiply the chances.",
    ],
    say: {
      ask: "Einstein said that God doesn't play dice. Doesn't the photon have some hidden reason to go one way or the other?",
      points: ["It's a natural idea, and people have looked for a reason like that", "Photons prepared in the same way still do different things", "Experiments with pairs of photons rule out the simple hidden reasons", "The chances themselves follow exact laws"],
      model: "A lot of people thought so, and it's a sensible idea. But you can prepare photons in exactly the same way, and they still do different things. Experiments with pairs of photons have looked for hidden reasons and ruled out the simple kinds. So as far as anyone can tell, all we have is a chance. But that chance follows an exact law, and with a lot of photons we can check it very precisely.",
    },
    step: "Only the chances",
    make: (r, level) => {
      if (level === 1 && r.chance(0.55)) return average(r);
      if (level === 2 && r.chance(0.45)) return twoFaces(r);
      if (level === 3 && r.chance(0.5)) return atLeastOne(r);
      return chanceCases(r, level);
    },
  },
  {
    id: "reach", name: "How far each force reaches", concept: true,
    spot: "The question asks which basic force is at work, how far a force reaches, or how heavy the particle that carries it is.",
    teach: [
      "Imagine you could borrow money without asking, on one condition: the more you take, the sooner you have to bring it back. With 10 dollars you could walk around town all day. With a million, you'd have to turn around at the door.",
      "Forces are carried by particles, and making a carrier costs energy, its mass times c². Roughly speaking, nature lets it borrow that energy for a time of about ħ divided by the energy. A heavy carrier has to pay it back almost at once, so it can't get far. A light one gets farther. The photon has no mass, so there's no limit on how far it can go, and that's why the electric force reaches across the universe.",
      "In numbers, the reach in units of 10⁻¹⁵ m is 197 divided by the mass in MeV. A pion with 140 MeV gets 1.4 units, which is about the distance between neighbors in a nucleus.",
      "So when you want to know which force is at work, start with the distance. If things are farther apart than the size of a nucleus, only electricity and gravity are left.",
    ],
    see: {
      demo: { plot: "yukawafield" },
      guess: "The carrier has a mass of 140 MeV, like the pion. Read off its reach. Then make it five times as heavy, 700 MeV. Will the reach be a fifth of what it was, or much less?",
      saw: "The reach goes from 1.41 to 0.28 units, which is a fifth. But look at the strength at distance 2. With 140 MeV, you still have about 24% of what a force with a massless carrier would have there, and with 700 MeV only 0.1%. Once you're a few times farther out than the reach, there's practically nothing left.",
    },
    plan: [
      "How far apart are the things? Beyond a few times 10⁻¹⁵ m, the strong and weak forces are out.",
      "Are the charges balanced, and are the bodies huge? Then it's gravity. Everything else is electric.",
      "For numbers, use reach = 197 / mass, with the mass in MeV and the reach in units of 10⁻¹⁵ m. Turned around, it's mass = 197 / reach.",
      "Check that a heavier carrier gives you a shorter reach.",
    ],
    say: {
      ask: "If the strong force is so strong, why do I never feel it?",
      points: ["It only reaches about as far as a small nucleus is wide", "The nuclei in ordinary things are about 100,000 times farther apart than that", "The electrons keep them apart", "What I do feel is the electric force and gravity"],
      model: "Because it doesn't reach far enough. The strong force only reaches about as far as a small nucleus is wide. The nuclei in my hand and in a table stay about a hundred thousand times farther apart than that, because the electrons around them resist. So it holds each nucleus together, and outside you don't notice it. What I feel when I touch something is the electric force between electrons, and what keeps me on the ground is gravity.",
    },
    step: "How far can the carrier get?",
    make: (r, level) => {
      if (level === 1 && r.chance(0.5)) return carrier(r);
      if (level === 2 && r.chance(0.75)) return heavyCarrier(r);
      if (level === 3 && r.chance(0.75)) return borrowed(r);
      return forceCases(r, level);
    },
  },
];

export const coach: LessonCoach = {
  lesson: "what-physics-is-about", mistakes, ideas,
  questions: {
    // An experiment, repeated carefully by many people, disagrees with a famous theory.
    "18o8f9t": {
      idea: "test-guess", level: 1, options: [{ mistake: "protect-theory" }, null, { mistake: "protect-theory" }],
      solution: ["A theory tells you what should happen, and the experiment tells you what does happen.", "One quick measurement could be off. But many people repeated this one carefully, and they all found the same thing.", "So the theory needs a limit or a replacement. It can still be useful wherever it agreed before."],
      sense: "Newton's gravity was the most famous theory of all, and it still had to give way because of Mercury's orbit.",
    },
    // Two stars drift apart until the distance between them is three times what it was.
    "1u5anc1": {
      idea: "inverse-square", level: 1, options: [null, { mistake: "evenly" }, { mistake: "force-ends" }],
      solution: ["Gravity thins out as it spreads, in width and also in height.", "At three times the distance, both are three times as large, so it's spread over 3 × 3 = 9 times the area.", "That leaves a ninth of the pull."],
      sense: "You can check this with the one you already know. Twice as far gives 1 / (2 × 2), or a quarter.",
    },
    // Two apples lie side by side. Both are full of electric charge.
    h5c477: {
      idea: "charge-adds", level: 1, options: [{ mistake: "force-ends" }, { mistake: "unseen-is-weak" }, null],
      solution: ["Each apple has as many electrons as protons.", "So a positive charge in one apple gets pulled by the negative charges in the other and pushed by the positive ones, equally hard.", "Those cancel, and all that's left is gravity. Between two apples, that's far too weak to notice."],
      sense: "If you upset the balance just a little, as you do when you rub a comb, things start to jump.",
    },
    // Suppose the nucleus were as big as a football, 22 cm across.
    "1jxiecn": {
      idea: "scale-model", level: 1,
      typed: [
        { value: 2200000, why: "That's the size in centimeters. The question asks for kilometers.", mistake: "stopped-early", work: ["22 × 100,000 = 2,200,000 cm"] },
        { value: 22000, why: "That's the size in meters, and there are 1,000 meters in a kilometer.", mistake: "stopped-early", work: ["2,200,000 / 100 = 22,000 m"] },
        { value: 2.2, why: "Your digits are right, but you've lost a zero. From centimeters to kilometers it's five zeros, two and then three more.", mistake: "zeros-lost", work: ["2,200,000 / 1,000,000 = 2.2"] },
        { value: 220, why: "Your digits are right, but you have one zero too many. From centimeters to kilometers it's five zeros, two and then three more.", mistake: "zeros-lost", work: ["2,200,000 / 10,000 = 220"] },
      ],
      solution: ["Everything gets blown up by the same factor, so the atom is still 100,000 times as wide as its nucleus.", "22 cm × 100,000 = 2,200,000 cm.", "Divide by 100 to get meters: 22,000 m. Divide by 1,000 to get kilometers: 22 km."],
      sense: "A hundred thousand centimeters make exactly one kilometer. So every centimeter of the nucleus becomes a kilometer of the atom.",
    },
    // A wireless router shakes its field 2.4 billion times a second.
    "16fmkg7": {
      idea: "wave-family", level: 2,
      typed: [
        { value: 0.125, why: "That's right in meters, but the question asks for centimeters.", mistake: "stopped-early", work: ["(3 × 10⁸) / (2.4 × 10⁹) = 0.125 m"] },
        { value: 8, why: "You divided upside down. Faster shaking has to give you a shorter wave. Your 8 is the number of waves that fit into a meter.", mistake: "wrong-way", work: ["(2.4 × 10⁹) / (3 × 10⁸) = 8"] },
        { value: 125, why: "Your digits are right, but you have one zero too many. 10⁸ / 10⁹ is 0.1, not 1.", mistake: "zeros-lost", work: ["3 / 2.4 = 1.25 m, so 125 cm"] },
        { value: 1.25, why: "It's true that 3 / 2.4 is 1.25, but you still have to do the powers of ten and change to centimeters.", mistake: "stopped-early", work: ["3 / 2.4 = 1.25"] },
      ],
      solution: ["In one second, 2.4 × 10⁹ waves leave the router, and together they stretch over 3 × 10⁸ m.", "So each one gets 3 × 10⁸ / (2.4 × 10⁹) m. The front numbers give 3 / 2.4 = 1.25, and the powers give 10⁸ / 10⁹ = 0.1.", "That makes 1.25 × 0.1 = 0.125 m, or 12.5 cm."],
      sense: "Let's check. If each wave is 12.5 cm, then 8 of them are 8 × 12.5 = 100 cm. That's 8 waves in a meter, which is just what 2.4 × 10⁹ / (3 × 10⁸) gives.",
    },
    // Why don't we notice quantum effects when we throw a ball?
    k280t6: {
      idea: "uncertainty", level: 2, options: [{ mistake: "two-rulebooks" }, { mistake: "one-of-two" }, null],
      solution: ["The rule holds for a ball just as it does for an electron: the spread in position times the spread in momentum is at least ħ/2.", "But momentum is mass times velocity, and a 0.2 kg ball is about 2 × 10²⁹ times as heavy as an electron.", "So if you know both positions equally well, the spread in the ball's velocity can be 2 × 10²⁹ times smaller. Nobody could ever measure that."],
      sense: "Throwing it slower wouldn't help. Even with the ball lying on the grass, the effect is still far too small to see.",
    },
    // A certain photon has a 4% chance of bouncing off a window.
    "149uiu1": {
      idea: "only-chances", level: 1, options: [null, { mistake: "cut-the-photon" }, { mistake: "blame-tools" }],
      solution: ["A photon is a single lump. A detector finds all of it or none of it.", "So the 4% can't be a piece of the photon. It tells you how often this happens when you send a lot of them.", "Out of 100 photons, about 4 bounce. As far as anyone can tell, nothing decides in advance which ones."],
      sense: "In bright light there are so many photons that the 4% looks like a steady, dim reflection.",
    },
    // Do what Yukawa did.
    "10f4281": {
      idea: "reach", level: 2,
      typed: [
        { value: 275.8, why: "You multiplied. Reach times mass is 197, so to find the mass you have to divide.", mistake: "wrong-way", work: ["197 × 1.4 = 275.8"] },
        { value: 0.00711, why: "You divided upside down. The 197 belongs on top.", mistake: "wrong-way", work: ["1.4 / 197 = 0.00711"] },
        { value: 197, why: "You'd get 197 for a reach of exactly 1 unit. Here it's 1.4 units, so the carrier has to be lighter.", mistake: "one-of-two", work: ["197 / 1 = 197"] },
        { value: 1407, why: "Your digits are right, but an extra zero snuck in.", mistake: "zeros-lost" },
      ],
      solution: ["The rule is reach = 197 / mass, with the reach in units of 10⁻¹⁵ m and the mass in MeV.", "Turn it around: mass = 197 / reach.", "The reach is 1.4 units, so the mass is 197 / 1.4 = 141 MeV."],
      sense: "That's between an electron, with 0.5 MeV, and a proton, with 938 MeV, just as the lesson expected.",
    },
    // A neutron has no electric charge. Which three quarks could it be made of?
    y1xbz5: {
      idea: "charge-adds", level: 2, options: [{ mistake: "lost-signs" }, null, { mistake: "neutral-is-empty" }],
      solution: ["An up quark has +2/3 and a down quark has −1/3, and the three together have to give zero.", "Two ups and a down give 2/3 + 2/3 − 1/3 = 1, so that's a proton.", "One up and two downs give 2/3 − 1/3 − 1/3 = 0, so that's a neutron."],
      sense: "Neutral just means that the charges add up to zero, and here you can see them do it.",
    },
    // You push a door open. Which basic force is really doing the pushing?
    "1c2n43v": {
      idea: "reach", level: 1, options: [null, { mistake: "name-of-force" }, { mistake: "name-of-force" }],
      solution: ["First ask how far apart things are. The nuclei in your hand and in the door stay about 10⁻¹⁰ m apart, and the strong and weak forces don't reach nearly that far.", "Gravity does reach that far, but it only pulls, and between a hand and a door it's next to nothing.", "That leaves the electromagnetic force. The electrons in your hand and in the door resist being crowded together."],
      sense: "That's really what touching is: electrons keeping each other at a distance.",
    },
  },
};
