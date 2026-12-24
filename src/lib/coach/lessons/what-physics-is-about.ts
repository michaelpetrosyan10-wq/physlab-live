/** The coach for the overview lesson: testing rules, the forces and how far they reach, waves, quantum rules, and what particles are made of. */
import type { Random } from "../random";
import { area, fromCases, slope, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, num, PEOPLE, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "protect-theory", habit: "everyday", name: "Protected the theory",
    thinking: "A theory that stands in all the books has passed many tests. So it seems wiser to leave it alone and to look for the fault somewhere else. Very often that even turns out to be right.",
    why: [
      "For two hundred years Newton's gravity got everything right. Then the orbit of Mercury was measured so well that a tiny difference was left over, and it stayed, whoever measured. In 1915 a new theory of gravity explained it. The famous one had been a very good approximation.",
      "The planet does not know what is in the books. It goes where it goes. When many careful people find the same thing, a rule that says otherwise has a hole.",
    ],
    fix: "Ask how good the measurement is, not how famous the theory is. Once it has been repeated with care, the theory has to give way.",
    always: "Nature has the last word, not the most famous name.",
  },
  {
    id: "all-or-nothing", habit: "limits", name: "Proven forever, or worthless",
    thinking: "In school an answer is right or wrong. So a theory should be either proven for all time and complete, or no good at all.",
    why: [
      "A flat map of your town is wrong, for the Earth is round. You still find the station with it. It is right to within a few centimeters, and only for a trip around the world do you need the globe.",
      "And no number of tests proves a rule for all time. A turkey that is fed every morning has a rule with a thousand successes, until the day before the holiday.",
    ],
    fix: "Ask two things about every rule: how exactly does it hold, and where was it tested? Inside those limits, use it.",
    always: "Not proven or worthless, but: how good, and up to where?",
  },
  {
    id: "evenly", habit: "scaling", name: "Used the factor the wrong number of times",
    thinking: "You saw by what factor something changes, and used it by feel. Most things go in step, prices and weights for example, so once feels natural. And after a few questions with squares, twice feels natural everywhere.",
    why: [
      "Hold a flashlight close to a wall, and then twice as far away. The spot is twice as wide and also twice as high. So each bit of the wall gets a quarter of the light. The factor counts twice, and with gravity it is the same.",
      "Now the crests of a wave. Shake twice as fast, and there are twice as many crests on every meter. A meter of road has only a length, so here the factor counts once. And a box with half the length, half the width and half the height holds an eighth. There it counts three times.",
    ],
    fix: "Ask how the thing is spread out. Along a line the factor counts once, over an area twice, in a volume three times. In a formula, look how often the quantity stands there.",
    always: "Once, twice or three times? Ask before you use the factor.",
  },
  {
    id: "force-ends", habit: "picture", name: "Gave the force an edge",
    thinking: "Astronauts float, a magnet lets go of the fridge a hand's width away, and you never feel a distant thing pull. So it looks as if such forces stop somewhere.",
    why: [
      "The Moon is 380,000 km away, and the Earth's gravity holds it. The Sun holds Neptune, which is thirty times as far away as we are.",
      "A quarter, a ninth, a sixteenth, a hundredth: this goes on and on and never arrives at zero. Astronauts float because they are falling around the Earth. The pull up there is still about nine tenths of what it is here.",
    ],
    fix: "Gravity and the electric force only get weaker. If nothing is felt, look for another reason: a weak source, or pushes and pulls that cancel.",
    always: "One over the distance squared gets small, but never zero.",
  },
  {
    id: "unseen-is-weak", habit: "everyday", name: "Not noticed, so it must be weak",
    thinking: "Gravity is felt all day long, and the electric force hardly ever. So gravity seems to be the strong one of the two.",
    why: [
      "Rub a comb and hold it over a scrap of paper. The paper jumps up. A few charges on a comb win against the gravity of the whole Earth.",
      "We do not notice the electric force because it comes in two kinds that cancel almost perfectly. Gravity has only one kind. It always adds up, and the whole Earth is adding.",
    ],
    fix: "Ask first whether something cancels. A force can be huge on both sides and leave nothing over.",
    always: "Quiet does not mean weak. Maybe two strong things cancel.",
  },
  {
    id: "neutral-is-empty", habit: "names", name: "Took neutral for empty",
    thinking: "Neutral sounds like nothing is there. No charge on the outside, so it seems that there are no charges inside either.",
    why: [
      "A bank account with 500 dollars of savings and 500 dollars of debt stands at zero. That is not the same as an account that was never used.",
      "You can see it with a comb. Before you rub it, it is neutral. Rubbing makes no charge. It only moves some electrons from your hair to the comb, so they must have been there all along.",
    ],
    fix: "Read neutral as: the plus and the minus add up to zero. Then ask how many there are of each.",
    always: "Neutral means equal amounts, not none.",
  },
  {
    id: "zeros-lost", habit: "units", name: "Lost some zeros on the way",
    thinking: "The digits are right. But between centimeters, meters and kilometers, or with a power of ten, some zeros slipped away or came along. With so many zeros nobody can see it at a glance.",
    why: [
      "Compare with something you know. If a wave of your router came out as long as a truck, or as short as a grain of dust, you would notice that it does not fit an antenna the size of a finger.",
      "Zeros can be counted. A hundred is 10², a thousand 10³. A kilometer is 1,000 meters of 100 centimeters each, so 3 + 2 = 5 zeros.",
    ],
    fix: "Go through meters every time. Write each step as a power of ten and add or subtract the powers.",
    always: "Turn everything into meters first, and count the zeros.",
  },
  {
    id: "wrong-way", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers. Then they were put together the wrong way: multiplied instead of divided, divided the wrong way around, or added where they should multiply.",
    why: [
      "Make one number huge and see what happens. Shake much faster, and the crests must crowd together. If your way makes the wave longer, it is turned over.",
      "The same with the carrier of a force. A heavier one gets less far. So a larger mass must give a smaller reach, and never a larger one.",
    ],
    fix: "Say in words first: more of this gives less of that. Then check that your formula does the same.",
    always: "More of this, less of that? Say it before you calculate.",
  },
  {
    id: "stopped-early", habit: "reading", name: "True, but not what was asked",
    thinking: "What you worked out is a true number. But it comes from the middle of the way, or it answers a question that stands close to the one that was asked.",
    why: [
      "The question about the router asks for centimeters. 0.125 is right too, in meters. Somebody who cuts an antenna to 0.125 cm has a crumb of wire.",
      "So say your number with its unit and in a sentence: this is the length in meters, this is the spread of the momentum, this is the share that is left. Then you hear whether it is the one asked for.",
    ],
    fix: "Before you answer, put your number into a sentence. Then compare it with the last sentence of the question.",
    always: "Say your number in a sentence, then read the question again.",
  },
  {
    id: "two-rulebooks", habit: "limits", name: "One rulebook for small, another for large",
    thinking: "Balls and planets never act strangely, and atoms do. So it seems that the quantum rules end somewhere, and that another set of laws takes over for large things.",
    why: [
      "A ball is made of atoms and nothing else. If each of them follows the quantum rules, nobody is left in the ball who could follow others.",
      "Experiments find no border. Molecules of two thousand atoms have been made to behave like waves. The rules stay the same. Only their effect gets too small to see, because the mass is so large.",
    ],
    fix: "Use one set of rules for all. Put the mass in, and see how large the effect comes out.",
    always: "The rules are the same. Work out how large the effect is.",
  },
  {
    id: "blame-tools", habit: "picture", name: "Blamed the instruments",
    thinking: "Whenever something was hidden so far, better instruments have found it in the end. So the exact value seems to be there already, and it is only we who cannot see it yet.",
    why: [
      "Take a wave. A short blip has hardly any crests, so it has no exact wavelength. That is not because your ruler is bad. There is nothing there that could be measured more exactly.",
      "The idea that each particle secretly carries its answer with it has been tested, with pairs of photons. Such hidden notes would leave traces in the results. In the simple forms people hoped for, they are ruled out.",
    ],
    fix: "Ask whether the thing has an exact value at all. In quantum physics often only the spread and the chances are there.",
    always: "Not hidden from us. It is not fixed at all.",
  },
  {
    id: "cut-the-photon", habit: "picture", name: "Cut up what comes only whole",
    thinking: "Bright light does split: a part bounces and a part goes through. So it is natural to think that each bit of the light is shared out in the same way.",
    why: [
      "Hold very faint light in front of two detectors, one for each way. They click one at a time. Never do both click for one photon, and no click is ever a small one.",
      "It is like a class where 4% of the children wear a red hat. No child wears 4% of a hat. The 4% belongs to the crowd.",
    ],
    fix: "Let each photon go one way as a whole. The percentage tells how often that happens among many.",
    always: "A photon comes whole or not at all.",
  },
  {
    id: "one-of-two", habit: "part", name: "Counted one thing and missed another",
    thinking: "One thing stands out, such as the speed, the size or a percentage, and you worked with that. Something quieter counts as well: the mass, a second body, or how many are still left. It is easy to miss, because the rule often does not say the word.",
    why: [
      "The quantum rule limits the spread of the momentum, and momentum is mass times velocity. The same spread is a wild motion for an electron and nothing at all for a ball.",
      "A bee bumps into your bicycle, and then into another bee, just as fast. You do not notice, and the other bee tumbles through the air. It is the same knock, on two very different masses.",
    ],
    fix: "Write down everything that is in the rule, and point at each item once. For a velocity, take the momentum first and then divide by the mass.",
    always: "Ask what else counts here. Very often it is the mass.",
  },
  {
    id: "name-of-force", habit: "names", name: "Went by the name of the force",
    thinking: "Strong sounds like a good push, weak like something you can forget, and gravity is the one we all know. So the name seems to tell which force is at work.",
    why: [
      "The strong force is a giant with very short arms. It ends a hundred thousand times closer in than the edge of an atom. Your hand and a door never get their nuclei that near to each other.",
      "Gravity between you and a door is there, but it can only pull, and it is less than the weight of a grain of sand. What is left for touching, holding, rubbing and burning is the electric force between electrons.",
    ],
    fix: "Ask how far apart the things are, and whether it pulls or pushes. Then only one of the four is left in most cases.",
    always: "Not the name but the reach decides which force it is.",
  },
  {
    id: "lost-signs", habit: "direction", name: "Did not follow the charges with their signs",
    thinking: "You went by the number of pieces, or by a recipe you remembered, and did not add up the charges one by one. With thirds, and with plus and minus mixed, it is easy to lose the thread.",
    why: [
      "Think of floors in a building. Up two, up two, down one is not the same as up two, down one, down one. The first ends three floors up, the second where it began.",
      "Now call each floor a third. Up, up, down is a proton with charge 1. Up, down, down is a neutron with charge 0. The number of pieces is the same. The signs make the difference.",
    ],
    fix: "Write each charge with its sign in a row, and add from left to right.",
    always: "Write every charge with its sign, then add.",
  },
  {
    id: "chance-is-promise", habit: "limits", name: "Took a chance for a promise",
    thinking: "4 in 100 sounds like a plan: among a hundred there have to be four. And after a long time without one, the next one seems to be due.",
    why: [
      "Throw a die six times. A six ought to come up once. Often it comes up twice, and in one round out of three it does not come up at all. Nothing is wrong with the die.",
      "The die has no memory. A photon has none either, and it does not know what the last hundred did. What gets more and more exact is only the share among very many.",
    ],
    fix: "Use the chance for the average of a large crowd. For a single one, or a small number, expect surprises.",
    always: "A chance tells about many, and each new try starts fresh.",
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
  const powers = plain && j === 0 ? `, and the power stays ${num(i)}.` : `. Powers: ${num(i)} − ${paren(j)} = ${num(p)}${p === 0 ? ", which means times 1" : ""}.`;
  return `${plain && j !== 0 ? `${num(y)} is ${num(b)} × 10${raised(j)}. ` : ""}Front numbers: ${num(a)} / ${num(b)} = ${num(a / b)}${powers} Together ${p === 0 || end.startsWith(both) ? "" : `${both} = `}${end}.`;
}
const TIMES: Record<number, string> = { 2: "twice", 3: "three times", 4: "four times", 5: "five times", 6: "six times", 10: "ten times" };
const PARTS: Record<number, string> = { 2: "half", 3: "a third", 4: "a quarter", 5: "a fifth", 6: "a sixth", 10: "a tenth" };

const sum = (list: readonly number[]): number => list.reduce((a, b) => a + b, 0);

const theoryCases = fromCases({
  1: [
    (r) => {
      const [rule, fits, odd] = r.pick([
        ["All metals are solid at room temperature", "It holds for iron, gold, copper and fifty others", "Mercury is a metal, and it is liquid"], ["Water boils at 100 °C", "Hundreds of pots in a town by the sea agree", "High on a mountain it boils at 90 °C, and everybody who tries it there finds the same"],
        ["In this board game only one piece moves in a turn", "It has been so for a hundred games", "Then two pieces move together in one turn, and a camera has it on film"], ["Things that are warmed get larger", "Metals, air and oil all do", "Water at 1 °C shrinks when it is warmed, in every laboratory"], ["Every swan is white", "Three hundred swans in Europe were", "In Australia there are black ones, seen by thousands"],
      ] as const);
      return {
        question: `Someone has a rule: ${rule.charAt(0).toLowerCase()}${rule.slice(1)}. ${fits}. ${odd}. What about the rule?`,
        right: ["It needs a limit, or a better rule in its place", "One sure exception is enough to show that it is not the whole truth. It may still be useful where it was tested."],
        wrong: [["It stands, because nearly everything agrees with it", "A rule that says \"all\" or \"always\" cannot have a sure exception. The many cases that fit do not take it away.", "protect-theory"], ["It is worthless and should be forgotten", "It is still a good guide in most cases. What it needs is a note that says where it stops.", "all-or-nothing"]],
        solution: ["A rule is a guess that has to agree with what is seen, every time.", "Here one case does not agree, and it has been checked well.", "So as it stands the rule is wrong. The interesting part begins now: what is different in this one case?"],
        sense: "Such cases that did not fit have led to the greatest steps in physics.",
        because: "If the rule were right without a limit, this case could not exist. It does exist.",
      };
    },
    (r) => {
      const [who, thing] = [r.pick(PEOPLE), r.pick(["the air in a tire", "the water in a river", "the sand in a dune", "the crowd that leaves a stadium"] as const)], one = { "the air in a tire": "molecule", "the water in a river": "drop", "the sand in a dune": "grain", "the crowd that leaves a stadium": "person" }[thing];
      return {
        question: `${who} has a rule that tells very well what ${thing} does as a whole. It says nothing about any single ${one}. Is that good physics?`,
        right: ["Yes, it can be tested, and it holds for the crowd", "What a rule says about the whole can be checked just as well as anything else."],
        wrong: [[`No, without knowing every ${one} it is only a guess`, `The rule does not claim to know a single ${one}. What it does claim can be measured.`, "all-or-nothing"], ["Yes, and because it works it must hold for each one as well", `It has never been tested for a single ${one}, and there it says nothing.`, "protect-theory"]],
        solution: ["Ask what the rule predicts. It predicts something about the whole.", "That can be measured, so the rule can be tested.", `Nobody has to follow a single ${one} for that. The gas rule of the first lesson works in the same way.`],
        sense: "An insurance company works like this. It knows how many houses burn in a year, and not which ones.",
        because: "Try it on the next hundred cases. If it had only been a guess, it would fail in most of them.",
      };
    },
  ],
  2: [
    (r) => {
      const [job, size] = r.pick([["builds a bridge", "less than one part in a billion"], ["plans the timetable of a railway", "about one part in a hundred million million"], ["throws a ball in a game", "far less than the width of an atom"]] as const);
      return {
        question: `Einstein's rules have replaced Newton's. For a person who ${job}, the two differ by ${size}. Which rules should be used there?`,
        right: ["Newton's, knowing where they stop being good enough", "They are far easier, and here the difference is much smaller than anything that can be measured."],
        wrong: [["Only Einstein's, because Newton's have been shown to be wrong", "They are wrong in the way a flat town map is wrong. Here nobody could ever notice.", "all-or-nothing"], ["Newton's, and for everything else too, because they have worked for centuries", "For very fast things and near heavy stars they fail, as experiments show.", "protect-theory"]],
        solution: ["Ask how large the difference is in this case.", "It is far too small to matter, so both give the same answer.", "Then take the easier one, and remember its limit: speeds well below that of light."],
        sense: "The satellites that tell your phone where you are move fast and high up. There Newton alone would be off by kilometers after a day.",
        because: "Work it out both ways. The two answers agree in every digit that can be used here.",
      };
    },
    (r) => {
      const [who, law] = [r.pick(PEOPLE), r.pick([["drops a ball down the stairs and stops the time by hand", "that things fall with 8.7 m/s² and not with 9.8"], ["weighs a piece of ice and the water it becomes", "that 3 grams have disappeared"], ["measures the current in a wire once, with an old meter", "that some of the charge is lost on the way"]] as const)];
      return {
        question: `${who} ${law[0]}, and finds ${law[1]}. A law tested thousands of times says otherwise. What is the best next step?`,
        right: ["Measure again with more care, and look for a mistake", "A single quick measurement can easily be off. Only when it stays that way after many checks is the law in trouble."],
        wrong: [["Announce that the law is wrong", "It could be. But one quick measurement does not outweigh thousands of careful ones.", "all-or-nothing"], ["Write down the value from the book, since that must be right", "Then nobody could ever find a mistake in a book. The measurement counts, but it has to be a good one.", "protect-theory"]],
        solution: ["An experiment has the last word, but it must be a careful one that others can repeat.", "Here it was done once, and there are many ways to be off: a slow finger, a drop left on the scale, an old meter.", "So repeat it, and change one thing at a time. If it still disagrees, then it gets exciting."],
        sense: "In 2011 a team seemed to find particles faster than light. They searched for the fault for months, and found a loose cable.",
        because: "If you do it ten times, the results will scatter. The size of the scatter shows how much one of them is worth.",
      };
    },
    (r) => {
      const things = r.pick(["two theories of light", "two theories of gravity", "two rules for a game", "two ideas about the weather"]);
      return {
        question: `There are ${things}, and both agree with everything seen so far. How can we find out which one is better?`,
        right: ["Test a case where they predict different things", "Only a place where they differ can decide between them."],
        wrong: [["Take the one that is older and better known", "Being known is not evidence. Both have the same evidence so far.", "protect-theory"], ["Neither can be proven, so both are only opinions", "They cannot be proven for all time. But one of them can be shown to be wrong, and that is a lot.", "all-or-nothing"]],
        solution: ["Cases where both say the same can never decide.", "So work out what each says about something that nobody has looked at yet, until they disagree.", "Then do that experiment. At least one of them has to lose."],
        sense: "In 1919 two theories of gravity gave different bends for starlight near the Sun. Telescopes were taken to an eclipse to look.",
        because: "Think of two maps that are the same, except for one street. You need to go only to that street.",
      };
    },
  ],
  3: [
    (r) => {
      const [bold, found] = r.pick([["Laying out the known particles in a pattern, it said that one was missing, and gave its charge and mass", "The particle turned up in 1964"], ["From a tiny wobble in the path of Uranus, it said where an unknown planet must be", "The planet was found in 1846, in the first night of looking"], ["It said that light bends around a round disk so that a bright spot appears in the middle of the shadow, which sounded absurd", "The spot was there"]] as const);
      return {
        question: `Theory A explains ten known facts, but for each one a new piece had to be added to it afterward. Theory B made one bold prediction. ${bold}. ${found}. Which one has earned more trust?`,
        right: ["B, because it could have failed and did not", "A prediction made before the answer is known is a real test. Pieces added afterward always fit."],
        wrong: [["A, because ten facts are more than one", "Ten facts that were known beforehand, each with its own patch, are no test at all. The theory could not have failed.", "protect-theory"], ["Neither, because one success proves nothing", "It does not prove B for all time. But it is strong support, and much more than A has.", "all-or-nothing"]],
        solution: ["Ask of each theory: could this have gone wrong?", "A was mended after every fact. Whatever had been seen, it would have been made to fit.", "B said something that nobody expected, before anyone knew. If it were wrong, that would most likely have shown."],
        sense: "It is easy to draw a target around an arrow that has already landed.",
        because: "Count the chances. A wrong theory hits a surprising prediction only by rare luck, but it passes a test with patches every time.",
      };
    },
    (r) => {
      const [story, unseen] = r.pick([["Stars at the edge of galaxies move much faster than the visible matter could hold", "matter that we cannot see"], ["Around 1845 Uranus did not move quite as Newton's gravity said", "a planet that nobody had seen"], ["Around 1860 Mercury did not move quite as Newton's gravity said", "a planet very close to the Sun"], ["Around 1930 some energy seemed to be missing when certain nuclei fell apart", "a particle that nobody could see"]] as const);
      return {
        question: `${story}. Perhaps the law is wrong. Perhaps the law is right, and there is ${unseen}. How can one decide?`,
        right: ["Each of the two says something about other measurements, so make those", "Something unseen would show itself elsewhere too. A changed law would change other cases too."],
        wrong: [["The law has passed so many tests that there must be something unseen", "That was right for Uranus and wrong for Mercury. So the trust alone does not decide.", "protect-theory"], ["The law disagrees with one case, so it must go at once", "It may be the law, or it may be that something was left out of the sum. First find out which.", "all-or-nothing"]],
        solution: ["A prediction always uses two things: the law, and a list of what is there. Either one can be wrong.", "So follow each idea further. Where exactly must the unseen thing be? What else would a changed law do?", "Then look there. For Uranus a new planet was found, just in the right place. For Mercury none was, and the law had to change."],
        sense: "For galaxies the question is still open. Many different measurements speak for unseen matter, but nobody has caught a piece of it.",
        because: "Both ways out were right once. A method that always picks the same one would have been wrong in one of the two cases.",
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
    question: `${capital(/^[aeiou]/.test(name) ? "an" : "a")} ${name} atom that has taken part in a reaction holds ${p} protons, ${n} neutrons and ${e} electrons. What is its charge, counted in proton charges?`,
    right: { text: text(q), value: q, why: `${p} plus and ${e} minus leave ${text(q)}. The neutrons add nothing.` },
    wrong: [
      { text: text(-q), value: -q, why: `The size is right. But there are ${q > 0 ? "fewer electrons than protons, so plus is left over" : "more electrons than protons, so minus is left over"}.`, mistake: "lost-signs", work: [`${e} − ${p} = ${text(-q)}`] },
      { text: "0", value: 0, why: "It would be neutral with as many electrons as protons. Here some electrons have gone or come, and the numbers differ.", mistake: "one-of-two", work: ["It is an atom, and atoms are neutral, so 0"] },
      { text: text(p), value: p, why: "That counts the protons alone. The electrons carry charge too.", mistake: "one-of-two", work: [`${p} protons, so ${text(p)}`] },
      { text: text(p + n - e), value: p + n - e, why: "You counted the neutrons as plus. They have no charge.", mistake: "lost-signs", work: [`${p} + ${n} − ${e} = ${text(p + n - e)}`] },
    ],
    solution: [`Protons: ${p} times +1. Neutrons: nothing. Electrons: ${e} times −1.`, `Add them: ${p} − ${e} = ${text(q)}.`],
    sense: `${gained < 0 ? "It gave away" : "It took"} ${Math.abs(gained) === 1 ? "one electron" : `${Math.abs(gained)} electrons`}. An atom like that is called an ion.`,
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
    question: `A particle is made of ${meson ? "" : "three quarks, "}${words}. (In proton charges, ${kinds.map((name) => `${name} has ${charge(QUARKS.find((q) => q[0] === name)![1])}`).join(" and ").replace(/ and (?=.* and )/, ", ")}.${meson ? " An antiquark has the opposite charge of its quark." : ""}) What is the charge of the particle?`,
    right: { text: charge(total), value: total / 3, why: `${inARow(list)} = ${charge(total)}.` },
    wrong: [
      { text: charge(flat), value: flat / 3, why: meson ? "You gave the antiquark the charge of the quark. It has the opposite one." : `You counted pieces. But each charge is only a part of a whole one${list.some((q) => q < 0) ? ", and some of them are minus" : ""}.`, mistake: "lost-signs", work: [meson ? `${inARow([three[0][1], three[1][1]])} = ${charge(flat)}` : "Three quarks, so +3"] },
      { text: charge(-total), value: -total / 3, why: "The size is right and the sign is turned around.", mistake: "lost-signs" },
      { text: charge(size), value: size / 3, why: "You added all the sizes and left out the minus signs.", mistake: "lost-signs", work: [`${inARow(list.map(Math.abs))} = ${charge(size)}`] },
      ...(total === 0 ? [] : [{ text: "0", value: 0, why: "It would be neutral only if plus and minus were equal. Add them up.", mistake: "lost-signs" }]),
      ...(meson ? (total === 0 ? [{ text: "+1", value: 1, why: "That is the positive pion, an up with an antidown. Here the two charges are others, so add these.", mistake: "lost-signs", work: ["A quark with an antiquark, so +1"] }] : [])
        : total === 6 ? [] : [{ text: charge(total + 2), value: (total + 2) / 3, why: "One of the −1/3 went in as +1/3. Look at each sign once more.", mistake: "lost-signs", work: [`${inARow(list.map((q, i) => (i === 2 ? -q : q)))} = ${charge(total + 2)}`] }]),
    ],
    solution: [`Write each charge with its sign${meson ? ", and turn the sign around for the antiquark" : ""}.`, `${inARow(list)}.`, `In thirds: ${list.map((q, i) => (i ? `${q < 0 ? "−" : "+"} ${Math.abs(q)}` : num(q))).join(" ")} = ${num(total)}, so the charge is ${charge(total)}.`],
    sense: "Whatever quarks are put together this way, the thirds always come out as a whole number. No free particle has ever been found with a third of a charge.",
    // Another way: walk up and down a staircase of thirds.
    proof: () => { let at = 0; for (const q of list) for (let i = 0; i < Math.abs(q); i++) at += Math.sign(q); return at / 3; },
  };
}

/** Collisions and decays with one unseen piece: before, seen after, and the piece as [name, charge, baryon number]. */
const EVENTS = [
  ["A neutron left alone falls apart. A proton and an electron are seen", [0, 1], [["a proton", 1, 1], ["an electron", -1, 0]], "an antineutrino"],
  ["Two protons crash together. Afterward two protons, a neutron and an antiproton are seen", [2, 2], [["two protons", 2, 2], ["a neutron", 0, 1], ["an antiproton", -1, -1]], "a pion with charge +1"],
  ["Two protons crash together. Afterward a proton and a neutron are seen", [2, 2], [["a proton", 1, 1], ["a neutron", 0, 1]], "a pion with charge +1"],
  ["Two protons crash together with enormous energy. Afterward three protons are seen", [2, 2], [["three protons", 3, 3]], "an antiproton"],
  ["A pion with charge −1 is caught by a proton. Afterward a neutron is seen", [0, 1], [["a neutron", 0, 1]], "a photon, or a pion without charge"],
  ["A muon, a heavy cousin of the electron with charge −1, falls apart. An electron is seen", [-1, 0], [["an electron", -1, 0]], "a neutrino and an antineutrino, together"],
  ["A pion with charge +1 falls apart. An antimuon with charge +1 is seen", [1, 0], [["an antimuon", 1, 0]], "a neutrino"],
  ["A pion with charge −1 hits a neutron. Afterward two neutrons are seen", [-1, 1], [["two neutrons", 0, 2]], "an antiproton"],
  ["A photon hits a proton. Afterward a neutron is seen", [1, 1], [["a neutron", 0, 1]], "a pion with charge +1"],
] as const;
function missing(r: Random): Made {
  const [story, [q0, b0], seen, name] = r.pick(EVENTS), q = q0 - sum(seen.map((x) => x[1])), b = b0 - sum(seen.map((x) => x[2]));
  const text = (c: number, n: number) => `Charge ${charge(3 * c)} and baryon number ${charge(3 * n)}`;
  const others = ([[q, b === 0 ? 1 : 0, "The charge is right. But the count of baryons has to agree as well, with antiparticles as minus one.", "one-of-two"], [-q, b, "The missing piece must bring the total back to what it was before. You gave it the wrong sign.", "lost-signs"], [0, b, "No charge would do only if the seen ones had the right total already.", "lost-signs"], [1, b, "Add the charges of the seen ones again, with their signs.", "lost-signs"], [-1, b, "Add the charges of the seen ones again, with their signs.", "lost-signs"], [q, -b, "The charge is right, but the baryons do not add up. An antiparticle counts as minus one.", "lost-signs"]] as [number, number, string, string][]).filter(([c, n]) => c !== q || n !== b);
  return {
    question: `${story}. Something else must have come out that the detector did not show. What do we know about it? (Protons and neutrons are baryons and count 1, their antiparticles count −1, and everything else here counts 0.)`,
    right: { text: text(q, b), value: text(q, b), why: `Before, the charge is ${charge(3 * q0)} and the baryon number ${charge(3 * b0)}. The missing piece must make up the difference in both.` },
    wrong: others.map(([c, n, why, mistake]) => ({ text: text(c, n), value: text(c, n), why, mistake })),
    solution: [`Before: charge ${charge(3 * q0)}, baryon number ${charge(3 * b0)}.`, `Seen afterward: ${seen.map(([who, c, n]) => `${who} with charge ${charge(3 * c)} and baryon number ${charge(3 * n)}`).join(", ")}.`, `Charge: ${num(q0)} − ${paren(q0 - q)} = ${charge(3 * q)} is missing. Baryon number: ${num(b0)} − ${paren(b0 - b)} = ${charge(3 * b)} is missing.`, `That fits ${name}.`],
    sense: "Nobody has to see the piece. Two totals that never change are enough to say what kind it is.",
    // Another way: try every small charge and count until both totals agree.
    proof: () => { for (let c = -3; c <= 3; c++) for (let n = -3; n <= 3; n++) if (seen.reduce((t, x) => t + x[1], c) === q0 && seen.reduce((t, x) => t + x[2], n) === b0) return text(c, n); return ""; },
  };
}

/** The lesson's two lumps of copper, with other amounts and distances. */
function copper(r: Random): Made | null {
  const a = r.pick([1, 2, 3, 4, 5, 10]), b = r.pick([1, 2, 3, 4, 5, 10]), d = r.pick([1, 2, 3, 5, 10]), W = 1800, F = (W * a * b) / (d * d), many = (n: number) => (n === 1 ? "1 electron" : `${n} electrons`);
  if (a * b === 1 || d * d === a * b || F < 10) return null;
  return {
    question: `Two lumps of copper of 1 kg lie 1 m apart. Take 1 electron in every billion from each, and they push apart with a force like the weight of 1,800 tonnes. Now take ${many(a)} in every billion from the first and ${many(b)} from the second, at a distance of ${d} m. The push is like the weight of how many tonnes?`,
    right: { value: F, why: `The force goes with one charge times the other, ${a} × ${b} = ${a * b} times as much. ${d === 1 ? "The distance is the same." : `The distance makes it ${d * d} times weaker.`} So ${num(F)} tonnes.` },
    wrong: [
      { value: (W * (a + b)) / 2 / (d * d), why: "You added the two charges. Every bit of the first pushes on every bit of the second, so they multiply.", mistake: "wrong-way", work: [`${num(W)} × (${a} + ${b}) / 2 = ${num((W * (a + b)) / 2)}`, ...(d === 1 ? [] : [`${num((W * (a + b)) / 2)} / ${d * d} = ${num((W * (a + b)) / 2 / (d * d))}`])] },
      { value: W * a * b, why: "You left out that they are farther apart now.", mistake: "one-of-two", work: [`${num(W)} × ${a * b} = ${num(W * a * b)}`] },
      { value: (W * a * b) / d, why: "The distance counts twice.", mistake: "evenly", work: [`${num(W)} × ${a * b} / ${d} = ${num((W * a * b) / d)}`] },
      { value: (W * a) / (d * d), why: "You counted the change in one lump only. The other one is charged differently too.", mistake: "one-of-two", work: [`${num(W)} × ${a} / ${d * d} = ${num((W * a) / (d * d))}`] },
    ],
    typed: { unit: "tonnes", hint: "Change one thing at a time: the charge of the first lump, the charge of the second, and then the distance." },
    solution: [`A missing electron leaves a proton without its partner. So the first lump has ${a} ${a === 1 ? "unit" : "units"} of plus charge now, and the second ${b}.`, `Every unit in one pushes on every unit in the other. That is ${a} × ${b} = ${a * b} times the push: ${num(W)} × ${a * b} = ${num(W * a * b)} tonnes.`, d === 1 ? "The distance is 1 m as before, so nothing more changes." : `At ${d} m it is ${d} × ${d} = ${d * d} times weaker: ${num(W * a * b)} / ${d * d} = ${num(F)} tonnes.`],
    sense: "And all that from a few electrons in a billion. It shows how well the charges around us are balanced.",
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
        question: `${capital(/^[aeiou]/.test(name) ? "an" : "a")} ${name} atom has ${p} protons and ${n} neutrons, and as a whole it is neutral. What does that tell about its electrons?`,
        right: [`There are ${p} of them, one for each proton`, "Neutral means that plus and minus add up to zero."],
        wrong: [["There are none, or it would have a charge", `Then the ${p} protons would be left over, with a large plus charge.`, "neutral-is-empty"], [`There are ${p + n}, one for each particle in the nucleus`, "Neutrons have no charge, so they need no partner.", "lost-signs"]],
        solution: [`The protons bring ${p} plus charges. The neutrons bring none.`, `For a total of zero there must be ${p} minus charges, and each electron has one.`],
        sense: `The number ${p} is what makes it ${name}. It decides how many electrons there are, and with them the whole chemistry.`,
        because: "Take one electron away, and the atom is pulled toward anything negative. So before that it must have been exactly balanced.",
      };
    },
    (r) => {
      const [a, b] = r.pick([["a comb", "your dry hair"], ["a balloon", "a wool sweater"], ["a plastic ruler", "a paper towel"], ["your shoes", "the carpet"]] as const);
      return {
        question: `Before you rub ${a} on ${b}, nothing sticks to anything. Afterward both attract dust. Where did the charge come from?`,
        right: ["It was there already, and some moved over", "Plus and minus were there in equal amounts, and some electrons changed sides. One side has too many electrons now, and the other too few."],
        wrong: [["Rubbing made it out of nothing", "Total charge never changes. If one side got minus, the other must have got just as much plus.", "neutral-is-empty"], ["It came from electricity that is in the air", "It works in clean, dry air too, even better. The electrons go straight from one thing to the other.", "neutral-is-empty"]],
        solution: ["All things are full of plus and minus charges, in equal numbers.", "Rubbing brings the two surfaces close, and one of them holds on to electrons more strongly.", "Some electrons change sides. One thing has too many and the other too few, so both are charged, in opposite ways."],
        sense: "That is why they cling to each other afterward.",
        because: "Bring the two together again and let the electrons go back. Then both are neutral, and no charge is left over.",
      };
    },
  ],
  2: [
    (r) => {
      const [thing, wall] = r.pick([["A rubbed balloon", "a wall"], ["A rubbed comb", "scraps of paper"], ["A charged plastic film", "the kitchen counter"], ["A charged ruler", "a thin stream of water"]] as const);
      return {
        question: `${thing} and ${wall} pull on each other, though ${wall === "scraps of paper" ? "the scraps are" : `${wall.replace(/^a /, "the ").replace("thin stream of water", "water")} is`} neutral. How can something neutral be pulled?`,
        right: ["Its charges shift, and the near ones win", "The unlike charges come closer and the like ones move away. The force is stronger at the shorter distance."],
        wrong: [["It cannot. It must have got some charge before", "It is not necessary. A neutral thing holds both kinds, and they can shift.", "neutral-is-empty"], ["It is gravity between the two", "Gravity between such small things is far too weak, and it does not wait until you rub.", "unseen-is-weak"]],
        solution: ["Neutral means equal amounts of plus and minus, not none.", "The charged thing pulls the unlike charges a tiny bit closer and pushes the like ones a tiny bit away.", "The force falls off with the distance squared. So the pull on the near ones is a little stronger than the push on the far ones, and a pull is left over."],
        sense: "The force that makes neutral atoms cling to each other comes about in the same way.",
        because: "It works with plus and with minus charge alike. If the neutral thing had a charge of its own, one of the two would push it away.",
      };
    },
    (r) => {
      const [thing, cloth] = r.pick([["balloons", "sweater"], ["plastic rulers", "paper towel"], ["strips of plastic film", "scarf"], ["combs", "wool sock"]] as const);
      return {
        question: `You rub two ${thing} of the same kind on the same ${cloth} and hang them side by side on threads. What do they do to each other?`,
        right: ["They push each other away", "The same rubbing has given both the same kind of charge, and like charges push."],
        wrong: [["They pull each other close", "Charged alone does not say which way it goes. Here both have the same sign, and only unlike signs pull.", "lost-signs"], ["Nothing", "Charges cancel when plus meets as much minus. Here both have too much of the same kind.", "lost-signs"]],
        solution: [`Rubbing moves some electrons between the ${thing} and the ${cloth}.`, "Both are made of the same stuff and were rubbed in the same way. So both get the same kind of charge, and it makes no difference which one.", "Like charges push, so the two hang apart."],
        sense: `The ${cloth} got the opposite charge. It pulls on both of them.`,
        because: "Swap the two, and nothing changes. So neither can be the plus one while the other is the minus one.",
      };
    },
    (r) => {
      const [stuff, ions] = r.pick([["table salt", "sodium with +1 and chlorine with −1, as many of the one as of the other"], ["magnesium oxide", "magnesium with +2 and oxygen with −2, as many of the one as of the other"], ["the crystal called fluorite", "calcium with +2 and fluorine with −1, two of these for each calcium"]] as const);
      return {
        question: `A grain of ${stuff} is made of charged atoms: ${ions}. Still it does not pull on the grain beside it. Why not?`,
        right: ["The charges add up to zero, so pushes and pulls cancel", "The total is what counts from a distance, and here it is zero."],
        wrong: [["The charges were used up when the atoms joined", "Charge is never used up. All of it is still there, and it holds the grain together.", "neutral-is-empty"], ["The electric force between them is too weak to notice", "Between the charges in the grain it is so strong that the grain is hard and melts only in great heat.", "unseen-is-weak"]],
        solution: [stuff.includes("fluorite") ? "Take one calcium and its two fluorines: 2 − 1 − 1 = 0." : `Take one of each: ${stuff === "table salt" ? "1 − 1" : "2 − 2"} = 0.`, "So the whole grain adds up to zero, however large it is.", "A charge outside feels a push from one kind and an equally strong pull from the other, mixed so finely that nothing is left over."],
        sense: "Close up it does not cancel. In the grain the nearest neighbors are all of the other kind, and that is what holds it together.",
        because: "Dissolve the grain in water, and the charged atoms move about singly. They carry a current then, so the charges must have been there all along.",
      };
    },
  ],
  3: [
    (r) => {
      const other = r.pick(["the Earth and the Moon", "the Sun and the Earth", "two mountains", "two ships"]);
      return {
        question: `Between two protons the electric push is 10³⁶ times as strong as their gravity. Yet between ${other} only gravity is noticed. Suppose the protons and electrons had charges that differed by only 1 part in a billion. What would happen?`,
        right: ["Everything large would fly apart, for the push would win", "A billionth is 10⁻⁹, for each of the two bodies. 10³⁶ times 10⁻⁹ times 10⁻⁹ is still about 10¹⁸."],
        wrong: [["Nothing, because one part in a billion is as good as nothing", "It would be so if the electric force were not so gigantic. About 10¹⁸ times gravity would be left over.", "unseen-is-weak"], ["Nothing, because atoms are neutral and hold no charge", "They hold a lot, only balanced. Here the balance would be off.", "neutral-is-empty"]],
        solution: ["In every atom a little charge would be left over, a billionth of the charge of its protons, and everywhere with the same sign.", "The force goes with the charge of one body times the charge of the other. So the push would be 10⁻⁹ × 10⁻⁹ = 10⁻¹⁸ of the full one.", "The full one is 10³⁶ times gravity. What is left is about 10³⁶ × 10⁻¹⁸ = 10¹⁸ times gravity, and it pushes apart."],
        sense: "So the fact that there are planets at all shows how exactly the two charges are equal. Measurements say to better than 1 part in 10²⁰.",
        because: "Take the copper lumps of the lesson. One electron in a billion missing gives a push like the weight of 1,800 tonnes, and their gravity is far less than the weight of a grain of sand.",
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
        ["You sit on a chair, and it holds you up", "Electromagnetic", "The electrons in the chair resist being pushed together"], ["The tires of a car grip the road", "Electromagnetic", "Electrons in the rubber and in the road act on each other"], ["Glue holds two boards together", "Electromagnetic", "Atoms cling to each other by the electric forces between their charges"], ["A match burns", "Electromagnetic", "Atoms change partners, and electrons do that"],
        ["The protons in a lead nucleus stay together, though they push each other apart", "Strong", "Only this force is stronger than the electric push at such tiny distances"], ["Three quarks stay together in a proton", "Strong", "Quarks are held by gluons, the carriers of this force"], ["A neutron left alone turns into a proton, an electron and an antineutrino", "Weak", "Only this force can turn one kind of quark into another"], ["In the Sun a proton turns into a neutron, the first step of its fire", "Weak", "Only this force can turn one kind of quark into another"],
        ["The sea rises and falls twice a day", "Gravity", "The Moon and the Sun pull on the water over a huge distance"], ["The Moon stays near the Earth", "Gravity", "Both are neutral, so only the force that always adds up is left"], ["A cloud of thin gas in space shrinks and becomes a star", "Gravity", "Over such distances only the force that always adds up is left"],
      ] as const);
      const change = force === "Weak", inside = force === "Strong", whyNot = {
        Electromagnetic: change ? "It pushes and pulls on charges, but it never turns one kind of quark into another." : inside ? "In here it is too weak to hold them. Protons it even pushes apart." : "In such large bodies plus and minus cancel, so nothing of it is left over.",
        Strong: change ? "It holds quarks and nuclei together, but it never turns one kind of quark into another." : "It ends after about 10⁻¹⁵ m. Here the things are much farther apart than that.",
        Weak: "It lets particles change their kind. It hardly pushes or pulls on anything.", Gravity: "It only pulls, and between small things it is far too weak to notice.",
      }, telling = change ? ["Strong", "Electromagnetic", "Gravity"] as const : inside ? ["Electromagnetic", "Gravity", "Weak"] as const : force === "Gravity" ? ["Electromagnetic", "Strong", "Weak"] as const : ["Gravity", "Strong", "Weak"] as const;
      return {
        question: `${story}. Which of the four basic forces is at work?`,
        right: [force, `${reason}.`],
        wrong: telling.map((f) => [f, whyNot[f], f === "Electromagnetic" && force === "Gravity" ? "one-of-two" : "name-of-force"]),
        solution: ["Go through the four. Is it about the inside of a nucleus? Strong. Does a particle change its kind? Weak.", "Is it about huge neutral bodies and large distances? Gravity. Everything else that touches, holds, burns or shines is electromagnetic.", `Here: ${reason.charAt(0).toLowerCase()}${reason.slice(1)}. So it is ${force === "Gravity" ? "gravity" : `the ${force.toLowerCase()} force`}.`],
        sense: "In daily life there are only two: gravity, and the electric force in all its costumes.",
        because: force === "Gravity" ? "It works between neutral things and across empty space, and the more matter there is, the stronger it gets." : force === "Electromagnetic" ? "Take the same things with heavier nuclei of the same elements. The weight changes, and this does not. So it is the electrons that do it." : "It happens inside something as small as a nucleus, and nothing that chemists do from outside changes it.",
      };
    },
  ],
  2: [
    (r) => {
      const [a, b] = r.pick([["your two hands", "press them together"], ["two iron blocks", "press them together in a vise"], ["two steel balls", "let them crash into each other"]] as const);
      return {
        question: `The strong force pulls about a hundred times as hard as the electric force pushes, and there are nuclei in everything. You take ${a} and ${b}. Why do the nuclei of the two not grab each other?`,
        right: ["They stay a hundred thousand times too far apart for its short reach", "It ends after about 10⁻¹⁵ m. The electrons around the nuclei keep them about 10⁻¹⁰ m apart."],
        wrong: [["The strong force pulls only on things of the same body", "A proton does not know which body it belongs to. What counts is the distance.", "name-of-force"], ["Gravity holds them back", "Gravity is far too weak for that, and it pulls together, not apart.", "name-of-force"]],
        solution: ["The strong force acts only over about 10⁻¹⁵ m, the size of a nucleus.", "When things touch, their electron clouds meet and resist. The nuclei are still about 10⁻¹⁰ m apart.", "That is 10⁵ times too far. For the strong force the other nucleus might as well be on the Moon."],
        sense: "In the middle of the Sun it is so hot that a few nuclei do come close enough. Then they join, and the Sun shines.",
        because: "If mere pressing were enough, you would set off nuclear reactions whenever you clapped your hands.",
      };
    },
    (r) => {
      const [two, place] = r.pick([["Two protons", "in the hot middle of the Sun"], ["Two nuclei of heavy hydrogen", "in the hot gas of a fusion experiment"], ["A fast proton and a carbon nucleus", "in a laboratory"]] as const);
      return {
        question: `${two} fly toward each other ${place}. All the way they push each other apart, harder and harder. Only if they get as close as about 10⁻¹⁵ m does a strong pull take over. Why just there?`,
        right: ["There the strong force comes within its reach, and it beats the electric push", "Farther out it is not there at all, however strong it is close in."],
        wrong: [["There the electric push comes to an end", "The electric push has no edge. It is even stronger there than anywhere on the way. But now something stronger still is at work.", "force-ends"], ["At so small a distance gravity gets the upper hand", "Gravity grows in the same way as the electric push when they come closer. So it stays about 10³⁶ times weaker at every distance.", "name-of-force"]],
        solution: ["Both are positive, so they push each other apart, and four times as hard at half the distance.", "The strong force does not reach farther than about 10⁻¹⁵ m, because its carrier is heavy. Until then it does nothing.", "Once they are within its reach, it is much stronger than the push, and it pulls them together."],
        sense: "That is why fusion needs such heat. Only very fast nuclei get so close against the push.",
        because: "Shoot them at each other slowly, and nearly all of them turn back, as if only charges were there. The surprise comes only with those that get close enough.",
      };
    },
  ],
  3: [
    (r) => {
      const [name, p] = r.pick([["uranium, with 92 protons", 92], ["plutonium, with 94 protons", 94], ["radium, with 88 protons", 88]] as const);
      return {
        question: `Iron nuclei last forever. Nuclei of ${name}, fall apart sooner or later. Each proton and neutron is held by the strong force, and that reaches only to its nearest neighbors. Why is a very large nucleus in trouble?`,
        right: ["Each proton is held by a few neighbors but pushed by all the other protons", "The holding does not grow with the size, because of the short reach. The electric push reaches right across, and it does grow."],
        wrong: [["The strong force gets weaker the more particles there are", "Between two neighbors it is as strong as ever. But the ones on the far side are out of its reach.", "name-of-force"], ["The electric push gets stronger between each pair of protons", `Between each pair it is even weaker, as they are farther apart. But with ${p} protons there are so many pairs.`, "one-of-two"], ["Gravity pulls it out of shape", "Gravity between a few hundred particles is nothing here.", "name-of-force"]],
        solution: [`Look at one proton in it. The strong force holds it, but only by the neighbors that touch it. Their number is the same in a middling and in a huge nucleus.`, `The electric push comes from every other proton, ${p - 1} of them, wherever they sit. It reaches across the whole nucleus.`, "So with more protons the push grows and the hold does not. Beyond lead no nucleus is known that lasts forever."],
        sense: "That is also why heavy nuclei need extra neutrons. They add hold and no push.",
        because: "Compare what it takes to pull one particle out. For middling nuclei such as iron it is most, and then it gets less and less, just as this picture says.",
      };
    },
  ],
});

const chanceCases = fromCases({
  1: [
    (r) => {
      const [story, p, yes, no] = r.pick([["A photon meets a window. It has a chance of 4% to bounce", 4, "bounces", "goes in"], ["A photon meets a thin mirror. It has a chance of 30% to bounce", 30, "bounces", "goes through"], ["A photon meets a pair of sunglasses. It has a chance of 20% to get through", 20, "gets through", "is swallowed"], ["An atom of a certain kind has a chance of 10% to fall apart within an hour", 10, "falls apart", "stays whole"]] as const), thing = story.startsWith("An atom") ? "atom" : "photon";
      return {
        question: `${story}. What will this one ${thing} do?`,
        right: [thing === "atom" ? "It falls apart or not, and no one can say which" : `It ${yes} or ${no}, and no one can say which`, `The ${p}% tells how often it happens among many. For a single one there is only the chance.`],
        wrong: [[`${p}% of it ${yes}, and the rest ${no}`, thing === "atom" ? "An atom falls apart or it does not. There is nothing in between." : "Nobody has ever found a part of a photon. It is one or the other.", "cut-the-photon"], [`It ${no}, because that is more likely`, `Most of the time it does. But about ${p} in 100 do the other thing, and this may be one of them.`, "chance-is-promise"], ["That is already fixed in it, only we cannot see it", "Tests with pairs of photons have looked for such hidden notes. In the simple forms people hoped for, they are not there.", "blame-tools"]],
        solution: [`${capital(thing)}s come whole. So there are only two things that can happen.`, "The theory gives the chance for each of them, and nothing more.", `Of 1,000 such ${thing}s about ${10 * p} will do the first thing. Which ones, nobody can tell beforehand.`],
        sense: `With ${thing === "atom" ? "a whole gram of them" : "a bright beam"} you never notice, because billions of ${thing}s make a very steady average.`,
        because: `Prepare many ${thing}s in exactly the same way, and some do one thing and some the other. So the preparation does not decide it.`,
      };
    },
  ],
  2: [
    (r) => {
      const [n, seen] = r.pick([[100, 7], [100, 1], [50, 5], [200, 13], [50, 0], [75, 6]] as const);
      return {
        question: `Theory: 4% of the photons bounce off a pane of glass. You count ${n} photons, and ${seen === 0 ? "none of them bounces" : `${seen} of them ${seen === 1 ? "bounces" : "bounce"}`}. What does that say about the 4%?`,
        right: ["Nothing yet. In small numbers such swings are normal", `Only a much longer count can test it. About ${n * 0.04} were to be expected, but a few more or less happen all the time.`],
        wrong: [["The theory is wrong, for it must be 4 in every 100", "A chance is not a promise. Only among very many does the share settle down near 4%.", "chance-is-promise"], ["The counter must have missed some or counted some twice", "It could be. But this happens just as often with a perfect counter.", "blame-tools"]],
        solution: [`On average ${n} photons give ${n} × 0.04 = ${n * 0.04} that bounce.`, "Each one decides for itself, so the number swings around this average.", "For a real test you need many. With 100,000 photons it should be 4,000, give or take about 60."],
        sense: "Flip a coin ten times, and seven heads surprise nobody. Seven thousand in ten thousand would.",
        because: "Do the same count ten times. The numbers will scatter, and only their average comes close to the 4%.",
      };
    },
    (r) => {
      const [what, streak] = r.pick([["a chance of 4% to bounce. The last 60 photons have all gone through", "bounce"], ["a chance of 50% to bounce off a thin mirror. The last 6 have all gone through", "bounce"], ["a chance of 20% to get through dark glass. The last 12 have all been stopped", "get through"]] as const), p = /\d+%/.exec(what)![0];
      return {
        question: `Photons arrive one after another. Each has ${what}. What about the next one?`,
        right: [`It has a chance of ${p}, whatever happened before`, "Each photon starts fresh. Nothing about the earlier ones is written anywhere."],
        wrong: [[`It is likely to ${streak} now, because one is overdue`, "Nobody keeps a list. The share evens out among very many photons, but not by making up for a streak.", "chance-is-promise"], [`It will not ${streak} either, for something has changed`, "Such streaks are normal. They turn up now and then in every long row.", "chance-is-promise"]],
        solution: ["The photons do not know of each other.", `For every single one the chance is ${p}, whatever came before.`, "A streak is not paid back. It only gets lost in the crowd when thousands more follow."],
        sense: "A die has no memory either. After ten rolls without a six, the chance is still one in six.",
        because: "Take the records of a long run and look only at the photons that came after such a streak. They bounce as often as all the others.",
      };
    },
  ],
  3: [
    (r) => {
      const [thing, half, waited] = r.pick([["A neutron outside a nucleus lives about 15 minutes on average", "minute", "an hour"], ["A certain radioactive atom lives about 8 days on average", "day", "three weeks"], ["A muon at rest lives about 2 millionths of a second on average", "millionth of a second", "6 millionths of a second"]] as const);
      return {
        question: `${thing}. One of them has by chance already lasted ${waited}. How likely is it to fall apart in the next ${half}, compared with one that was made just now?`,
        right: ["Just as likely, because nothing in it ages", "In every moment the chance is the same, no matter how long it has lasted."],
        wrong: [["More likely, because its time is up", "That is true for people and light bulbs, since they wear out. In a particle nothing wears out.", "chance-is-promise"], ["Less likely, because it is one of the tough ones", "There are no tough ones. All of them are exactly alike, and this one was lucky.", "blame-tools"]],
        solution: ["All particles of one kind are exactly alike. There is no worn spot, and no clock runs inside.", "So the chance to fall apart in the next moment is always the same.", "An average life only comes from many of them: some go early, some late, purely by chance."],
        sense: "This is why radioactivity fades by halves. Half are left, then a quarter, then an eighth, and never does it stop on a certain day.",
        because: "Take a million that have lasted so long already, and count. They fall apart at the same rate as a million fresh ones. This has been measured.",
      };
    },
    (r) => {
      const n = r.pick([10000, 40000, 250000, 1000000]), mean = n * 0.04, swing = round(Math.sqrt(n * 0.04 * 0.96), 2);
      return {
        question: `"If nobody can say what a single photon will do, quantum physics cannot be tested." A lab sends ${whole(n)} photons at glass where theory gives a chance of 4%. What does the theory say, and can it fail?`,
        right: [`About ${whole(mean)} bounce, give or take ${num(swing)}. Far off, it has failed`, "For the crowd the prediction is sharp, and it gets sharper the more photons you count."],
        wrong: [[`Exactly ${whole(mean)} bounce. One more or less, and it has failed`, "The chance holds for each photon by itself, so the number swings a little around the average.", "chance-is-promise"], ["Any number can come out, so it can never fail", `Any number could, but most of them are absurdly unlikely. If ${whole(2 * mean)} bounced, nobody would believe in the 4% any more.`, "all-or-nothing"]],
        solution: ["For one photon the theory gives only a chance.", `For ${whole(n)} it gives an average, ${whole(n)} × 0.04 = ${whole(mean)}, and also how far the count usually swings, here about ${num(swing)}.`, `That is only about ${num((100 * swing) / mean, 2)} percent of it. A wrong theory would be found out at once.`],
        sense: "Some predictions of quantum physics have been checked to better than one part in a billion. Hardly anything else we know has been tested so sharply.",
        because: "An insurance company does not know whose house will burn, and still it can tell very well how many will. A wrong table would ruin it.",
      };
    },
  ],
});
const whole = (n: number): string => Math.round(n).toLocaleString("en-US");

function average(r: Random): Made {
  const [what, p, thing, yes, no, each] = r.pick([["Glass reflects 4% of the light", 0.04, "photons", "bounce", "do not bounce", "bounces"], ["A thin mirror reflects 30% of the light", 0.3, "photons", "bounce", "do not bounce", "bounces"], ["Dark glasses let 15% of the light through", 0.15, "photons", "get through", "do not get through", "gets through"], ["A detector catches 60% of the photons", 0.6, "photons", "are caught", "are not caught", "is caught"], ["A sheet of plastic swallows 8% of the light", 0.08, "photons", "are swallowed", "are not swallowed", "is swallowed"], ["Atoms of one kind have a chance of 5% to fall apart in a day", 0.05, "atoms", "fall apart in a day", "are still whole after a day", "falls apart"]] as const);
  const n = r.pick([200, 500, 1000, 2500, 4000, 5000, 20000, 50000]), rest = r.chance(0.35), value = rest ? n * (1 - p) : n * p, pc = Math.round(100 * p);
  return {
    question: `${what}. ${thing === "atoms" ? `You have ${whole(n)} of them.` : `${whole(n)} photons arrive, one at a time.`} About how many ${rest ? no : yes}?`,
    right: { value, why: rest ? `${100 - pc}% do not. ${whole(n)} × ${num(1 - p)} = ${whole(value)}.` : `Each has a chance of ${pc}%, so on average ${whole(n)} × ${p} = ${whole(value)}.` },
    wrong: [
      { value: n - value, why: "That is the number of the others.", mistake: "stopped-early", work: [`${whole(n)} − ${whole(value)} = ${whole(n - value)}`] },
      { value: rest ? 100 - pc : pc, why: `That is how many in 100. Here there are ${whole(n)}.`, mistake: "stopped-early", work: [`${rest ? 100 - pc : pc} in every 100`] },
      { value: n, why: "That would be so if a part of each one did it. But each does it as a whole or not at all, and only some do.", mistake: "cut-the-photon", work: [`A part of each one ${each}, so all ${whole(n)}`] },
    ],
    typed: { unit: thing, hint: "Number times chance gives the average." },
    solution: [`Each of them goes one way or the other as a whole. The chance for this way is ${rest ? 100 - pc : pc}%.`, `Among many that is also the share: ${whole(n)} × ${num(rest ? 1 - p : p)} = ${whole(value)}.`],
    sense: `The real count will swing a little around this, by about ${num(Math.sqrt(n * p * (1 - p)), 2)}.`,
    // Another way: add up all possible counts, each times its chance.
    proof: () => { let chance = 1, all = 0; const q = value / n, tries = 100; chance = (1 - q) ** tries; for (let k = 0; k <= tries; k++) { all += k * chance; chance *= ((tries - k) / (k + 1)) * (q / (1 - q)); } return (all / tries) * n; },
  };
}

function twoFaces(r: Random): Made {
  const [thing, p, k] = r.pick([["a thick pane of glass. At each of its two faces", 4, 2], ["two dirty panes, one behind the other. In each pane", 10, 2], ["three sheets of tinted plastic, one behind the other. In each sheet", 10, 3], ["two pairs of sunglasses, one behind the other. In each pair", 80, 2], ["three gray filters in a row. In each filter", 50, 3], ["two dusty windows, one behind the other. In each window", 20, 2], ["six thin layers of smoke, one behind the other. In each layer", 5, 6], ["four thin curtains, one behind the other. In each curtain", 30, 4]] as const), pane = p === 4, happens = pane ? "turned back" : "swallowed";
  const q = 1 - p / 100, end = 100 * q ** k, n = r.pick([1000, 2000, 5000, 10000]), count = r.chance(0.5), value = count ? Math.round((n * end) / 100) : end;
  /** The last line of a wrong way: the share, or the photons it makes. */
  const so = (percent: number) => (count ? [`${num(percent)}% of ${whole(n)} is ${num((n * percent) / 100)}`] : []);
  return {
    question: `Photons come one at a time to ${thing} a photon has a chance of ${p}% to be ${happens}, each time anew.${pane ? " (Leave out the few that are turned back more than once.)" : ""} ${count ? `Of ${whole(n)} photons, about how many get through everything?` : "What is the chance that a photon gets through everything, in percent?"}`,
    right: { value, why: `At each step ${100 - p}% go on. That happens ${k === 2 ? "twice" : `${k} times`} in a row, so ${Array(k).fill(num(q)).join(" × ")} = ${num(end / 100)}${count ? `, and of ${whole(n)} that is ${num(value)}` : ""}.` },
    wrong: [
      { value: count ? (n * (100 - k * p)) / 100 : 100 - k * p, why: `You took ${p}% away ${k === 2 ? "twice" : `${k} times`}. But each later step meets fewer photons, and takes its share of those.`, mistake: "one-of-two", work: [`100 − ${k} × ${p} = ${num(100 - k * p)}%`, ...so(100 - k * p)] },
      { value: count ? n * q : 100 * q, why: `That is after the first step only. There ${k === 2 ? "is one more" : `are ${k - 1} more`}.`, mistake: "stopped-early", work: [`100 − ${p} = ${100 - p}%`, ...so(100 - p)] },
      { value: count ? n - value : 100 - end, why: "That is the part that does not get through.", mistake: "stopped-early", work: [count ? `${whole(n)} − ${num(value)} = ${num(n - value)}` : `100 − ${num(end)} = ${num(100 - end)}%`] },
      { value: count ? n * (p / 100) ** k : 100 * (p / 100) ** k, why: `You multiplied the chances of being ${happens}. To get through, that must not happen, each time.`, mistake: "wrong-way", work: [`${Array(k).fill(num(p / 100)).join(" × ")} = ${num((p / 100) ** k)}, or ${num(100 * (p / 100) ** k)}%`, ...so(100 * (p / 100) ** k)] },
    ].filter((w) => w.value > 0),
    typed: { unit: count ? "photons" : "%", hint: "What is the chance to pass one step? It has to pass each of them." },
    solution: [`At one step the chance to go on is ${100 - p}%, or ${num(q)}.`, `The next step does not know what happened before. ${num(q)} of those that arrive go on again.`, `${k === 2 ? "Twice" : `${k} times`} in a row: ${Array(k).fill(num(q)).join(" × ")} = ${num(end / 100)}, or ${num(end)}%.`, ...(count ? [`Of ${whole(n)} photons that is about ${num(value)}.`] : [])],
    sense: "No photon gets through in part. This is the chance of a whole one.",
    // Another way: a crowd of 100 goes from step to step, and we count those that are lost.
    proof: () => { let on = 100, back = 0; for (let i = 0; i < k; i++) { const lost = (on * p) / 100; on -= lost; back += lost; } return count ? (n * (100 - back)) / 100 : 100 - back; },
  };
}

function atLeastOne(r: Random): Made | null {
  const [thing, p, does, doing] = r.pick([["A window reflects 4% of the light", 4, "bounces", "bounce"], ["A thin mirror reflects 30% of the light", 30, "bounces", "bounce"], ["Dark glass lets 10% of the light through", 10, "gets through", "get through"], ["A detector catches 20% of the photons", 20, "is caught", "get caught"], ["A thin film swallows 5% of the light", 5, "is swallowed", "get swallowed"]] as const), n = r.pick([2, 3, 4, 5, 8, 10, 20]), q = 1 - p / 100, none = 100 * q ** n, end = 100 - none, askNone = r.chance(0.35), value = askNone ? none : end;
  // Close to 100% nearly every guess would count as right.
  if (value < 1.5 || value > 95) return null;
  return {
    question: `${thing}. ${n} photons arrive, one after another. What is the chance that ${askNone ? "none of them" : "at least one of them"} ${does}, in percent?`,
    right: { value, why: `The chance that none does is ${num(q)}${raised(n)} = ${num(none / 100)}.${askNone ? "" : ` At least one is everything else: 100 − ${num(none)} = ${num(end)}%.`}` },
    wrong: [
      askNone ? { value: 100 - n * p, why: `You took ${p}% away ${n} times. But each photon takes its share only of the cases that are still left.`, mistake: "one-of-two", work: [`100 − ${n} × ${p} = ${num(100 - n * p)}%`] }
        : { value: n * p, why: `You added the chances. Then ${Math.floor(100 / p) + 1} photons would give more than 100%. Some of the cases are counted twice.`, mistake: "chance-is-promise", work: [`${n} × ${p} = ${n * p}%`] },
      { value: askNone ? end : none, why: askNone ? "That is the chance that at least one does." : "That is the chance that none of them does. The question asks for the rest.", mistake: "stopped-early", work: [askNone ? `100 − ${num(none)} = ${num(end)}%` : `${num(q)}${raised(n)} = ${num(none / 100)}, or ${num(none)}%`] },
      { value: askNone ? 100 - p : p, why: "That is the chance for one photon. There are more.", mistake: "one-of-two", work: [`${askNone ? 100 - p : p}%, whatever the number`] },
      { value: 100 * (p / 100) ** n, why: `That is the chance that ${n === 2 ? "both" : `all ${n}`} of them ${doing}.`, mistake: "wrong-way", work: [`${num(p / 100)}${raised(n)} = ${num((p / 100) ** n)}, or ${num(100 * (p / 100) ** n)}%`] },
    ].filter((w) => w.value > 1e-6),
    typed: { unit: "%", hint: askNone ? "What is the chance for one photon not to do it? Each of them has to go that way." : "It is easier to ask first: what is the chance that none of them does?" },
    solution: [askNone ? "None of them does. So every single one has to go the other way." : "Begin with the opposite: none of them does.", `For one photon that has a chance of ${num(q)}. Each one starts fresh, so for ${n} of them multiply ${n} such factors: ${num(q)}${raised(n)} = ${num(none / 100)}.`, askNone ? `That is ${num(none)}%.` : `In all other cases at least one does: 100 − ${num(none)} = ${num(end)}%.`],
    sense: askNone ? "The more photons, the less likely it is that none does. It never gets quite to zero." : "The more photons, the closer it comes to 100%, but it never gets there. There is no guarantee.",
    // Another way: add the chances for exactly one, exactly two, and so on.
    proof: () => { let some = 0, ways = 1; for (let k = 1; k <= n; k++) { ways = (ways * (n - k + 1)) / k; some += ways * (p / 100) ** k * q ** (n - k); } return askNone ? 100 * (1 - some) : 100 * some; },
  };
}

/** The reach of a force from the time for which its energy can be borrowed, in units of 10⁻¹⁵ m. ħ is 6.582 × 10⁻²² MeV·s. */
const wayBack = (mass: number): number => ((6.582e-22 / mass) * 2.998e8) / 1e-15;

function carrier(r: Random): Made {
  const back = r.chance(0.5), mass = r.pick([50, 70, 100, 135, 140, 200, 250, 300, 494, 548, 770, 938, 1020]), reach = back ? r.pick([0.4, 0.5, 0.7, 0.8, 1.2, 1.5, 1.6, 2, 2.2, 2.5, 3, 4, 5]) : 197 / mass, value = back ? 197 / reach : reach, given = back ? reach : mass;
  return {
    question: back ? `Suppose a force reaches about ${num(reach)} units, a unit being 10⁻¹⁵ m. By Yukawa's rule the reach in these units is 197 divided by the mass of the carrier in MeV. How heavy is its carrier?` : `Suppose the carrier of a force has a mass of ${num(mass)} MeV. By Yukawa's rule the reach is 197 divided by the mass, in units of 10⁻¹⁵ m. How far does the force reach, in these units?`,
    right: { value, why: `197 / ${num(given)} = ${num(value)}${back ? " MeV" : ""}.` },
    wrong: [
      { value: 197 * given, why: `You multiplied. But ${back ? "a longer reach needs a lighter carrier" : "a heavier carrier gets less far"}.`, mistake: "wrong-way", work: [`197 × ${num(given)} = ${num(197 * given)}`] },
      { value: given / 197, why: "You divided the wrong way around.", mistake: "wrong-way", work: [`${num(given)} / 197 = ${num(given / 197)}`] },
      { value: value * 10, why: "The digits are right. A zero slipped in.", mistake: "zeros-lost" },
    ],
    typed: { unit: back ? "MeV" : "× 10⁻¹⁵ m", hint: back ? "If reach = 197 ÷ mass, then mass = 197 ÷ reach." : "Reach = 197 ÷ mass." },
    solution: ["The heavier the carrier, the more energy has to be borrowed, and the sooner it must be back.", back ? `reach = 197 / mass, so mass = 197 / reach = 197 / ${num(reach)} = ${num(value)} MeV.` : `reach = 197 / mass = 197 / ${num(mass)} = ${num(value)} units.`],
    sense: "For comparison: the pion has 140 MeV and gets 1.4 units, about as far as from one proton in a nucleus to the next.",
    proof: () => (back ? solve((m) => wayBack(m) - reach, 1, 5000) : wayBack(mass)),
  };
}

function heavyCarrier(r: Random): Made {
  if (r.chance(0.5)) {
    const [name, mass] = r.pick([["The W particle, a carrier of the weak force,", 80400], ["The Z particle, a carrier of the weak force,", 91200], ["A carrier that somebody has made up", 5000], ["The Higgs particle", 125000], ["A carrier that nobody has found yet", 2000000], ["The rho particle, which also carries a part of the nuclear force,", 775], ["A carrier ten times as heavy as a proton", 9380]] as const), gev = mass >= 5000, value = 197 / mass, across = r.pick([[1.7, "a proton", "1.7 × 10⁻¹⁵ m"], [15, "a lead nucleus", "15 × 10⁻¹⁵ m"], [1e5, "an atom", "10⁻¹⁰ m"]] as const), times = across[0] / value;
    return {
      question: `${name} has a mass of ${gev ? `${num(mass / 1000)} GeV, and 1 GeV is 1,000 MeV` : `${mass} MeV`}. The reach of a force, in units of 10⁻¹⁵ m, is 197 divided by the mass of its carrier in MeV. How many times wider is ${across[1]}, which is ${across[2]} across, than this reach?`,
      right: { text: `About ${power(times, 2)} times`, value: times, why: `The reach is 197 / ${below(num(mass))} = ${power(value)} units. ${capital(across[1])} is ${num(across[0])} units across, and ${num(across[0])} / ${below(power(value))} is about ${power(times, 2)}.` },
      wrong: [
        ...(gev ? [{ text: `About ${power(times / 1000, 2)} times`, value: times / 1000, why: "The rule wants the mass in MeV. You put in GeV.", mistake: "zeros-lost", work: [`197 / ${num(mass / 1000)} = ${num(197000 / mass)}`] }] : []),
        { text: `About ${power(1 / times, 2)} times`, value: 1 / times, why: "The fraction is turned over. That is the reach compared with the thing.", mistake: "wrong-way", work: [`${power(value)} / ${num(across[0])} = ${power(1 / times, 2)}`] },
        { text: `About ${power((across[0] * 197) / mass, 2)} times`, value: across[0] * value, why: "You multiplied by the reach. To see how often something fits, divide.", mistake: "wrong-way", work: [`${num(across[0])} × ${power(value)} = ${power(across[0] * value, 2)}`] },
        { text: `About ${power(times * 100, 2)} times`, value: times * 100, why: "The digits are right, and two zeros slipped in.", mistake: "zeros-lost" },
      ],
      solution: [...(gev ? [`The mass in MeV is ${num(mass / 1000)} × 1,000 = ${num(mass)}.`] : ["The mass is in MeV already."]), `The reach is 197 / ${below(num(mass))} = ${power(value)} units of 10⁻¹⁵ m.`, `${capital(across[1])} is ${num(across[0])} units across. Divide: ${num(across[0])} / ${below(power(value))} = ${power(times)}.`],
      sense: "A force with so short a reach looks weak from outside, even if it is not weak at close range. That is the secret of the weak force.",
      proof: () => across[0] / wayBack(mass),
    };
  }
  const k = r.pick([2, 3, 4, 5, 6, 8, 10, 20]), heavier = r.chance(0.5), part = k === 2 ? "half" : `1/${k}`, start = r.pick([0.8, 1.2, 1.4, 2, 2.4, 3, 4]), value = heavier ? start / k : start * k;
  return {
    question: `A force reaches ${num(start)} units of 10⁻¹⁵ m. How far would it reach if its carrier were ${heavier ? `${k === 2 ? "twice" : `${k} times`} as heavy` : `only ${part} as heavy`}? Give the answer in the same units.`,
    right: { value, why: `The reach is a fixed number divided by the mass. ${heavier ? `${k === 2 ? "Twice" : `${k} times`} the mass means ${part} of the reach` : `${capital(part)} of the mass means ${k === 2 ? "twice" : `${k} times`} the reach`}: ${num(value)}.` },
    wrong: [
      { value: heavier ? start * k : start / k, why: "That goes the wrong way. More mass has to be borrowed for a shorter time, so it gets less far.", mistake: "wrong-way", work: [`${num(start)} ${heavier ? "×" : "/"} ${k} = ${num(heavier ? start * k : start / k)}`] },
      { value: heavier ? start / (k * k) : start * k * k, why: "The mass counts once here. The square belongs to the distance in the electric force.", mistake: "evenly", work: [`${num(start)} ${heavier ? "/" : "×"} ${k * k} = ${num(heavier ? start / (k * k) : start * k * k)}`] },
      { value: start, why: "The strength may stay the same, but the reach is set by the mass of the carrier.", mistake: "one-of-two", work: [`Still ${num(start)}`] },
    ],
    typed: { unit: "× 10⁻¹⁵ m", hint: "Reach = a fixed number ÷ mass. What does a change of the mass do to it?" },
    solution: ["The energy of the carrier is borrowed. The more it is, the sooner it must be back.", `So the reach goes as 1 / mass. The mass changes by ${heavier ? `the factor ${k}` : `the factor 1/${k}`}, and the reach by ${heavier ? `1/${k}` : k}.`, `${num(start)} ${heavier ? "/" : "×"} ${k} = ${num(value)} units.`],
    sense: "In the end a carrier without any mass would reach on without limit. That is the photon.",
    proof: () => { const m = solve((x) => wayBack(x) - start, 0.1, 5000); return wayBack(heavier ? m * k : m / k); },
  };
}

/** The rule itself, step by step: energy, time, distance. */
function borrowed(r: Random): Made {
  const [name, mass] = r.pick([["a pion", 140], ["a rho particle", 775], ["a kaon", 494], ["a W particle", 80400], ["an electron and a positron together", 1.02], ["a made-up light carrier", 20], ["a made-up carrier", 300], ["a muon and its antiparticle together", 211], ["a proton and an antiproton together", 1880]] as const), H = 6.6e-22, t = H / mass, way = t * C, askTime = r.chance(0.4), value = askTime ? t : way, unit = askTime ? "s" : "m", say = (x: number) => `About ${power(x, 2)} ${unit}`;
  return {
    question: `The energy to make ${name}, ${num(mass)} MeV, is borrowed. Energy times time is about ħ, which is 6.6 × 10⁻²² MeV·s. ${askTime ? "After how many seconds must it be back?" : "How far can anything get in that time, at most, at 3 × 10⁸ m/s?"}`,
    right: { text: say(value), value, why: askTime ? `6.6 × 10⁻²² / ${num(mass)} = ${power(t)} s.` : `It has 6.6 × 10⁻²² / ${num(mass)} = ${power(t)} s. Times 3 × 10⁸ m/s that is ${power(way, 2)} m.` },
    wrong: [
      { text: say(askTime ? H * mass : H * mass * C), value: askTime ? H * mass : H * mass * C, why: "You multiplied by the energy. But the more is borrowed, the shorter the time.", mistake: "wrong-way", work: [`6.6 × 10⁻²² × ${num(mass)} = ${power(H * mass)}`] },
      { text: say(askTime ? way : t), value: askTime ? way : t, why: askTime ? "That is the distance in meters. The question asks for the time." : "That is the time in seconds. Multiply it by the speed.", mistake: "stopped-early" },
      { text: say(value * 1e4), value: value * 1e4, why: "The front numbers are right, and the powers of ten went wrong. Add and subtract them once more.", mistake: "zeros-lost" },
      { text: say(askTime ? H : H * C), value: askTime ? H : H * C, why: "The mass of the carrier has not been used.", mistake: "one-of-two" },
    ],
    solution: ["Energy times time is about ħ. So time = ħ / energy.", `Here that is 6.6 × 10⁻²² / ${num(mass)}. ${divided(H, mass, `${power(t)} s`, true)}`, askTime ? "The more energy, the sooner it must be back." : `Nothing goes faster than light, so it gets at most 3 × 10⁸ × ${power(t)} = ${power(way)} m.`],
    sense: askTime ? `In that time even light gets only ${power(way, 2)} m far.` : way > 1e-13 ? "That is far more than the size of a nucleus. A light pair like this reaches much farther than the nuclear force does." : way > 5e-15 ? "That is about the size of a large nucleus. Such a force would reach right across it." : way > 1.2e-15 ? "That is about as far as from one proton in a nucleus to the next. So such a carrier can hold neighbors together." : "That is less than the size of a proton, about 1.7 × 10⁻¹⁵ m.",
    // Another way: through the rule 197 / mass, with the lengths in 10⁻¹⁵ m.
    proof: () => { const meters = (197.5 / mass) * 1e-15; return askTime ? meters / 2.998e8 : meters; },
  };
}

const ideas: Idea[] = [
  {
    id: "test-guess", name: "Guess, test, and know the limits", concept: true,
    spot: "The question is not about a thing but about a rule: whether to believe it, what an experiment says about it, or where it holds.",
    teach: [
      "Think of a detective. From a few traces she guesses who did it. The guess is worth nothing yet. She asks: if it was him, what else must be true? His boots must be wet. She looks at the boots. If they are dry, the guess is dead, however clever it was. If they are wet, it lives on, until the next test.",
      "Physics works like that. The strong part is that a guess can fail. A theory that could never fail, whatever is seen, tells you nothing.",
      "Then there is a finer point. Few theories die completely. Most turn out to be right within limits. Newton's rules send probes to Saturn, though they fail near the speed of light. So good physicists say two things about every rule: how exact it is, and where it was tested.",
    ],
    plan: [
      "What does the rule say, exactly? What would have to happen if it were true?",
      "What was really seen? Once or many times, with care or in a hurry?",
      "If good measurements disagree, the rule needs a limit or a replacement.",
      "If they agree, trust it as far as it was tested, and not further.",
    ],
    say: {
      ask: "If theories keep getting replaced, why should I believe any of them?",
      points: ["Each one was tested, and works very well within its limits", "The new one gives nearly the same answers where the old one was good", "What changes is mostly the edge, where nobody had looked yet", "So the trust belongs to the tests, not to the name"],
      model: "Because a new theory does not make the old tests go away. Bridges built with Newton's rules did not fall down when Einstein came. The new theory has to give the same answers wherever the old one had been tested. It adds something at the edge, for very fast or very small things. So I trust each rule as far as it has been tested.",
    },
    step: "Watching a game without the rulebook",
    make: theoryCases,
  },
  {
    id: "inverse-square", name: "Twice as far, a quarter as strong",
    spot: "Gravity or the electric force between two things, and the distance between them changes.",
    teach: [
      "Picture a firework that bursts into sparks, evenly in all directions. A window 10 meters from the burst catches 36 of them. How many would it catch at 20 meters? By then the sparks have spread. The gaps between them are twice as wide and also twice as high, so only a quarter of them hit the window: 9. At 30 meters the gaps are three times as wide and three times as high. That leaves a ninth: 4.",
      "Gravity and the electric force thin out in just this way. The factor of the distance counts twice. Ten times as far is a hundredth.",
      "Closer works too. Half the distance makes the force 2 × 2 = 4 times as strong. And the distance is always taken from the middle of a ball to the other thing. On the ground you are not at distance zero from the Earth. You are one Earth radius from its middle.",
    ],
    see: {
      demo: { plot: "nuclearreach" },
      guess: "Look only at the electric force here. Set the distance to 2, then to 3, then to 6. If 25% is left at 2, how much will there be at 6: a third of it, or less?",
      saw: "At 2 it is 25%, at 3 it is 11.1%, and at 6 only 2.8%. From 2 to 6 is three times as far, so it is a ninth of 25%, and not a third. The other curve is the nuclear force. It falls much faster still, but that is another story.",
    },
    plan: [
      "Find the two distances, both from the middle of the thing that pulls.",
      "Divide them: by what factor has the distance changed?",
      "Use this factor twice. Farther means divide by it twice, closer means multiply.",
      "If a mass or charge has changed as well, multiply by that factor once.",
    ],
    say: {
      ask: "Why does the force drop to a quarter and not to a half when I go twice as far?",
      points: ["What spreads out from a point covers an area", "Twice as far, the area is twice as wide and twice as high", "That is four times the area", "The same amount on four times the area is a quarter everywhere"],
      model: "It is like light from a lamp. Twice as far away the same light has to cover an area that is twice as wide and also twice as high. That is four times the area, so each bit gets a quarter. Gravity and the electric force spread in the same way, and so they fall to a quarter as well.",
    },
    step: "Why a quarter and not a half?",
    make: (r, level): Made | null => {
      if (level === 1) {
        const [a, b, unit] = r.pick([["Two stars", "gravity pulls each of them", "billion billion billion N"], ["Two charged balls", "the electric force pushes each of them", "thousandths of a N"], ["A moon and its planet", "gravity pulls each of them", "billion billion N"], ["Two charged drops of rain", "the electric force pushes each of them", "billionths of a N"]] as const);
        const k = r.pick([2, 3, 4, 5, 10]), F = r.pick([1, 2, 3, 4, 5, 8]) * k * k * r.pick([1, 1, 2]), away = r.chance(0.65), now = away ? F / (k * k) : F;
        const start = away ? F : F / (k * k), end = away ? now : F;
        return {
          question: `${a} are some way apart, and ${b} with ${num(start)} ${unit}. Then the distance becomes ${away ? `${TIMES[k]} as large` : `${PARTS[k]} of what it was`}. How strong is the force now, in the same unit?`,
          right: { value: end, why: `The factor ${k} counts twice, so ${num(start)} ${away ? "/" : "×"} ${k * k} = ${num(end)}.` },
          wrong: [
            { value: away ? start / k : start * k, why: `You used the factor ${k} once. The force spreads over width and height, so it counts twice.`, mistake: "evenly", work: [`${num(start)} ${away ? "/" : "×"} ${k} = ${num(away ? start / k : start * k)}`] },
            { value: away ? start * k * k : start / (k * k), why: `That goes the wrong way. ${away ? "Farther apart the force must be weaker" : "Closer together the force must be stronger"}.`, mistake: "wrong-way", work: [`${num(start)} ${away ? "×" : "/"} ${k * k} = ${num(away ? start * k * k : start / (k * k))}`] },
            { value: k * k, why: `${k * k} is by what factor it changes. You still have to use it on the ${num(start)}.`, mistake: "stopped-early", work: [`${k} × ${k} = ${k * k}`] },
          ],
          typed: { unit, hint: `Does the force get stronger or weaker? And how often does the factor ${k} count?` },
          solution: [`The distance changes by the factor ${k}.`, `The force goes as one over the distance squared, so it changes by ${k} × ${k} = ${k * k}.`, `${away ? "Farther apart means weaker" : "Closer means stronger"}: ${num(start)} ${away ? "/" : "×"} ${k * k} = ${num(end)}.`],
          sense: `${away ? "It is weaker, but it is not gone" : b.startsWith("gravity") ? "Such a gain from getting closer is why things that fall together speed up so much at the end" : "That is why it gets harder and harder to press like charges together"}.`,
          // Another way: the force is how quickly the energy −1/r changes with the distance.
          proof: () => { const at = (d: number) => slope((x) => -1 / x, d); return (start * at(away ? k : 1 / k)) / at(1); },
        };
      }
      if (level === 2) {
        const [planet, R, suited] = r.pick([["Earth", 6400, [1200, 1800]], ["Mars", 3400, [500, 600]], ["Moon", 1700, [200, 240]], ["Venus", 6000, [1200]]] as const), thing = r.pick(["A probe", "An astronaut in a suit", "A crate of tools", "A small satellite"]);
        const k = r.pick([2, 3, 4, 5, 10]), W = r.pick(thing.startsWith("An") ? suited : [500, 600, 720, 800, 900, 1200, 1800]), h = (k - 1) * R, end = W / (k * k);
        return {
          question: `${thing} weighs ${num(W)} N on the ground of ${planet === "Earth" || planet === "Moon" ? "the " : ""}${planet}, which has a radius of ${num(R)} km. How strong is the pull at a height of ${num(h)} km above the ground?`,
          right: { value: end, why: `From the middle it is ${num(R)} + ${num(h)} = ${num(R + h)} km, ${TIMES[k]} as far as on the ground. So the pull is ${num(W)} / ${k * k} = ${num(end)} N.` },
          wrong: [
            { value: W / k, why: `The factor ${k} is right. But it counts twice, once for the width and once for the height.`, mistake: "evenly", work: [`${num(W)} / ${k} = ${num(W / k)} N`] },
            ...(k > 2 ? [{ value: W / ((k - 1) * (k - 1)), why: "You took the height for the distance. On the ground it is already one radius away from the middle.", mistake: "stopped-early", work: [`${num(h)} / ${num(R)} = ${k - 1}`, `${num(W)} / ${(k - 1) * (k - 1)} = ${num(W / ((k - 1) * (k - 1)))} N`] }] : [{ value: W, why: `The height is one radius, and the ground is one radius from the middle too. But the two add up: up there it is twice as far away.`, mistake: "stopped-early", work: [`${num(h)} / ${num(R)} = 1`, `${num(W)} / 1 = ${num(W)} N`] }]),
            { value: W * k * k, why: "That goes the wrong way. Higher up the pull must be weaker.", mistake: "wrong-way", work: [`${num(W)} × ${k * k} = ${num(W * k * k)} N`] },
          ],
          typed: { unit: "N", hint: "How far is it from the middle on the ground, and how far up there?" },
          solution: [`The distance counts from the middle. On the ground that is ${num(R)} km.`, `Up there it is ${num(R)} + ${num(h)} = ${num(R + h)} km, which is ${TIMES[k]} as far.`, `So the pull is ${k} × ${k} = ${k * k} times weaker: ${num(W)} / ${k * k} = ${num(end)} N.`],
          sense: `It is still ${num(100 / (k * k))}% of the weight on the ground. Gravity does not end where space begins.`,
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
          right: { value: end, why: `The mass gives the factor ${num(m)}, and the distance to the middle the factor 1 / ${num(k)}². So ${W} × ${num(m)} / ${num(k * k)} = ${num(end)} N.` },
          wrong: [
            { value: W * m, why: "You counted only the mass. But the ground there is at another distance from the middle.", mistake: "one-of-two", work: [`${W} × ${num(m)} = ${num(W * m)} N`] },
            { value: (W * m) / k, why: `The factor for the distance counts twice.`, mistake: "evenly", work: [`${W} × ${num(m)} / ${num(k)} = ${num((W * m) / k)} N`] },
            { value: W / (k * k), why: `You counted only the size. A planet with ${part(m)} the mass also pulls ${part(m)} as hard.`, mistake: "one-of-two", work: [`${W} / ${num(k * k)} = ${num(W / (k * k))} N`] },
            { value: W * m * k * k, why: `That goes the wrong way. ${k > 1 ? "Farther from the middle means a weaker pull" : "Closer to the middle means a stronger pull"}.`, mistake: "wrong-way", work: [`${W} × ${num(m)} × ${num(k * k)} = ${num(W * m * k * k)} N`] },
          ],
          typed: { unit: "N", hint: "Two things are different: how much mass pulls, and how far its middle is. What does each of them do?" },
          solution: ["Change one thing at a time.", `${capital(part(m))} the mass pulls ${part(m)} as hard: ${W} × ${num(m)} = ${num(W * m)} N.`, `The ground is ${part(k)} as far from the middle. That counts twice, so divide by ${num(k)} × ${num(k)} = ${num(k * k)}.`, `${num(W * m)} / ${num(k * k)} = ${num(end)} N.`],
          sense: `${end > W ? "Heavier" : "Lighter"} than here. Saturn has 95 times our mass, and yet you would weigh nearly the same at its clouds, because it is so wide.`,
          // Another way: fill both planets with thin shells and add up the pull of each at the ground.
          proof: () => { const ground = (mass: number, R: number) => area((x) => (3 * x * x * mass) / R ** 3, 0, R) / (R * R); return (W * ground(m, k)) / ground(1, 1); },
        };
      }
      const [q, D] = [r.pick([2, 3, 4, 5, 8, 9]), r.pick([100, 200, 300, 400, 500, 600])], [big, small, unit] = r.pick([["star", "smaller star", "million km"], ["planet", "moon", "thousand km"]] as const), x = (D * q) / (q + 1);
      return {
        question: `A ${big} has ${q * q} times the mass of a ${small}, and they are ${D} ${unit} apart. Somewhere between them a probe is pulled equally hard by both. How far from the ${big} is that place?`,
        right: { value: x, why: `The ${big} pulls ${q * q} times as hard at equal distances. To make up for that, the probe must be √${q * q} = ${q} times as far from it: ${D} × ${q} / ${q + 1} = ${num(x)} ${unit}.` },
        wrong: [
          { value: (D * q * q) / (q * q + 1), why: `You made it ${q * q} times as far away. But the distance counts twice, so ${q} times is enough.`, mistake: "evenly", work: [`${D} × ${q * q} / ${q * q + 1} = ${num((D * q * q) / (q * q + 1))} ${unit}`] },
          { value: D - x, why: `That is the distance from the ${small}. The question asks for the other one.`, mistake: "stopped-early", work: [`${D} / ${q + 1} = ${num(D - x)} ${unit}`] },
          { value: D / 2, why: `In the middle the ${big} pulls ${q * q} times as hard as the ${small}.`, mistake: "one-of-two", work: [`${D} / 2 = ${D / 2} ${unit}`] },
        ],
        typed: { unit, hint: "How many times as far from the heavy one must it be, so that the pulls are equal? Remember that this factor counts twice." },
        solution: [`At equal distances the ${big} pulls ${q * q} times as hard.`, `A distance ${q} times as large makes a pull ${q} × ${q} = ${q * q} times weaker. That is just what is needed.`, `So divide the ${D} ${unit} into ${q + 1} equal parts: ${q} of them on the side of the ${big} and 1 on the side of the ${small}.`, `${D} × ${q} / ${q + 1} = ${num(x)} ${unit}.`],
        sense: "The Moon has 1/81 of the mass of the Earth. There this place is nine tenths of the way out.",
        proof: () => solve((d) => (q * q) / (d * d) - 1 / ((D - d) * (D - d)), D * 0.01, D * 0.99),
      };
    },
  },
  {
    id: "charge-adds", name: "Charges add up, and can cancel", concept: true,
    spot: "Protons, electrons, quarks or ions are put together, something is neutral, or a particle falls apart and one piece is unknown.",
    teach: [
      "Think of a scorecard with plus and minus points. A team that made 50 plus and 50 minus stands at zero, and so does a team that never played. From the final score you cannot tell them apart. But let one minus point slip away, and the first team stands at plus one, while the other had none to lose.",
      "An apple is like the first team. It holds some 3 × 10²⁵ protons and just as many electrons. The forces between two apples are gigantic, pushes and pulls alike, and they cancel to the last digit. That is why gravity, so much weaker, seems to be the only one around.",
      "Inside a proton the same game goes on with thirds. An up quark has +2/3 and a down quark −1/3. Two ups and a down give 2/3 + 2/3 − 1/3 = 1.",
      "And the score never changes. Whatever collides or falls apart, the total charge is the same before and after. So one missing piece can be worked out, even if nobody saw it.",
    ],
    see: {
      demo: { plot: "dipole" },
      guess: "One curve is the field of a single charge. The other belongs to a plus and a minus side by side, which are neutral as a whole. Read off both at distance 4. Does the neutral pair have no field at all? Then go out to 8. The single charge falls to a quarter. Will the pair fall to a quarter too?",
      saw: "At 4 the single charge gives 0.250 and the pair 0.129. So neutral is not nothing: one of the two charges is always a little nearer. But at 8 the single one has 0.063 and the pair only 0.016, an eighth of before. From farther away plus and minus cancel better and better. That is why neighboring atoms cling, and two apples do nothing.",
    },
    plan: [
      "Write down every piece with its charge and its sign.",
      "Add them from left to right.",
      "If something falls apart, set the total before equal to the total after, and find the piece that is missing.",
      "If nothing is felt outside, ask whether it is empty or balanced. It is nearly always balanced.",
    ],
    say: {
      ask: "If the electric force is so much stronger than gravity, why do we feel gravity and not the electric force?",
      points: ["There are two kinds of charge, and they come in equal amounts", "Pushes and pulls cancel", "Gravity has only one kind and always pulls", "So with a whole planet gravity adds up and wins"],
      model: "There are two kinds of electric charge, and in everything around us they are mixed in equal amounts. For each push there is a pull of the same size, and they cancel. Gravity has only one kind of mass. It always pulls, and the pull of the whole Earth adds up. So the weak force wins, because the strong one is balanced.",
    },
    step: "A force that hides itself",
    before: { lesson: "atoms", what: "ions in a salt crystal, and what charges do to each other" },
    make: (r, level) => {
      if (level === 1 && r.chance(0.55)) return ion(r);
      if (level === 2 && r.chance(0.65)) return quarks(r);
      if (level === 3 && r.chance(0.75)) return r.chance(0.55) ? missing(r) : copper(r);
      return chargeCases(r, level);
    },
  },
  {
    id: "scale-model", name: "Sizes a hundred thousand times apart",
    spot: "Atom and nucleus are compared, or everything is blown up or shrunk to a size that you can picture.",
    teach: [
      "Put a pea in the middle of a football stadium 200 meters across. That is a lot of empty room: the stadium is about 30,000 times as wide as the pea. And still it is not enough. The atom is 100,000 times as wide as its nucleus. Around a nucleus like the pea it would be 700 meters across, more than three stadiums side by side.",
      "In a model you may choose one size as you like. After that nothing is free any more. Everything is stretched by the same factor, so the ratio between two things stays as it is. That is all you need: multiply by 100,000 to get from the nucleus to the atom, divide by it to come back.",
      "The rest is counting zeros. From centimeters to meters it is two, from meters to kilometers three. A hundred thousand has five. So 1 cm becomes 1 km, just like that.",
      "For the room that something takes up, the factor counts three times: long, wide and high. A nucleus fills only 1 part in 10¹⁵ of its atom.",
    ],
    plan: [
      "Which size is given, the small one or the large one?",
      "From the nucleus to the atom multiply by 10⁵, from the atom to the nucleus divide.",
      "Do it in meters, and count the zeros.",
      "Turn the result into the unit that is asked for.",
      "For a volume use the factor three times.",
    ],
    say: {
      ask: "They say that atoms are mostly empty. Then what makes a table feel solid?",
      points: ["The nucleus is a hundred thousand times smaller across than the atom", "The rest is the region of the electrons", "Electrons resist being pushed together", "So solid means that something pushes back, not that a space is filled"],
      model: "The nucleus is a hundred thousand times smaller across than its atom, like a pea in a stadium much larger than any real one. The rest belongs to a few light electrons. But they resist when other electrons are pushed into the same place. That push is what I feel when I lean on the table. Solid does not mean full. It means that it pushes back.",
    },
    step: "Mostly empty",
    before: { lesson: "atoms", what: "how small an atom is" },
    make: (r, level): Made | null => {
      const F = 1e5;
      if (level === 1) {
        const [thing, across] = r.pick([["a pinhead", [1, 2]], ["a poppy seed", [1]], ["a peppercorn", [4, 5]], ["a pea", [6, 7, 8]], ["a cherry", [18, 20, 22]], ["a table tennis ball", [40]], ["a tennis ball", [65]], ["a grain of salt", [0.3, 0.4, 0.5]], ["a marble", [12, 14, 15, 16]], ["an orange", [70, 75, 80]], ["a walnut", [30, 35]], ["a melon", [250, 300]], ["a grape", [16, 18]], ["a hazelnut", [13, 14]], ["a globe", [300, 350]], ["a blueberry", [9, 10, 11]], ["a coin", [20, 23, 25]], ["a soap bubble", [50, 60]], ["a lentil", [5]], ["a golf ball", [43]], ["a plum", [38, 45]], ["a basketball", [240]], ["a beach ball", [400, 450]]] as const);
        const mm = r.pick(across), cm = mm >= 10, shown = cm ? mm / 10 : mm, unit = cm ? "cm" : "mm", m = (mm / 1000) * F, km = m >= 1000, value = km ? m / 1000 : m, asked = km ? "kilometers" : "meters", short = km ? "km" : "m";
        return {
          question: `Blow up an atom until its nucleus is as large as ${thing}, ${num(shown)} ${unit} across. The atom is 100,000 times as large as the nucleus. How far across is it then, in ${asked}?`,
          right: { value, why: `${num(shown)} ${unit} × 100,000 = ${num(m)} m${km ? `, which is ${num(value)} km` : ""}.` },
          wrong: [
            { value: shown * F, why: `That is the size in ${cm ? "centimeters" : "millimeters"}. The question asks for ${asked}.`, mistake: "stopped-early", work: [`${num(shown)} × 100,000 = ${num(shown * F)} ${unit}`] },
            { value: value / 10, why: "One zero got lost. A hundred thousand has five of them.", mistake: "zeros-lost", work: [`${num(m / 10)} m`] },
            { value: value * (cm ? 10 : 100), why: `Count the zeros again on the way from ${cm ? "centimeters" : "millimeters"} to ${asked}.`, mistake: "zeros-lost" },
          ],
          typed: { unit: short, hint: `Multiply by 100,000. Then turn ${cm ? "centimeters" : "millimeters"} into meters: divide by ${cm ? "100" : "1,000"}.` },
          solution: ["In the model everything is enlarged by the same factor, so the atom stays 100,000 times as large as its nucleus.", `${num(shown)} ${unit} ${shown === 1 ? "is" : "are"} ${num(mm / 1000)} m. And ${num(mm / 1000)} × 100,000 = ${num(m)} m.`, ...(km ? [`Divide by 1,000 for kilometers: ${num(value)} km.`] : [])],
          sense: `${capital(thing)} in the middle, and the edge of the atom ${km ? `${num(value / 2)} km` : `${num(value / 2)} m`} away in every direction. In between there is hardly anything.`,
          // Another way: from the real sizes, 10⁻¹⁵ m and 10⁻¹⁰ m.
          proof: () => { const enlarged = mm / 1000 / 1e-15; return (enlarged * 1e-10) / (km ? 1000 : 1); },
        };
      }
      if (level === 2) {
        const [thing, meters] = r.pick([["a football stadium", [200, 250, 300]], ["a harbor", [900, 1200, 2500]], ["a park", [400, 500, 700]], ["a volcano", [2000, 5000, 10000]], ["a market square", [70, 90, 130]], ["a large hall", [40, 50, 60, 80]], ["a small town", [2000, 3000, 4000]], ["a big city", [20000, 25000, 30000, 40000]], ["a running track", [150, 180]], ["an airport", [5000, 6000, 8000]], ["a village", [600, 800, 900]], ["a sports field", [100, 110, 120]], ["a circus tent", [30, 35, 45]], ["a lake", [1000, 1500, 7000, 12000]], ["an island", [9000, 15000, 18000]]] as const);
        const big = r.pick(meters), inMm = (big * 1000) / F, cm = inMm >= 10, value = cm ? inMm / 10 : inMm, unit = cm ? "cm" : "mm";
        return {
          question: `Blow up an atom until it is as large as ${thing}, ${big >= 1000 ? `${num(big / 1000)} km` : `${num(big)} m`} across. How large is its nucleus then, in ${cm ? "centimeters" : "millimeters"}?`,
          right: { value, why: `The nucleus is 100,000 times smaller: ${num(big)} m / 100,000 = ${num(big / F)} m, which is ${num(value)} ${unit}.` },
          wrong: [
            { value: value * 1000, why: "Three zeros got lost. The nucleus is a hundred thousand times smaller across, and not a hundred times.", mistake: "zeros-lost" },
            { value: big / F, why: `That is the size in meters. The question asks for ${cm ? "centimeters" : "millimeters"}.`, mistake: "stopped-early", work: [`${num(big)} / 100,000 = ${num(big / F)}`] },
            { value: value * 10, why: "One zero is too many. Go through meters step by step.", mistake: "zeros-lost" },
            { value: big * F, why: "You multiplied. But the nucleus is the small one.", mistake: "wrong-way", work: [`${num(big)} × 100,000 = ${num(big * F)}`] },
          ],
          typed: { unit, hint: `Divide by 100,000. Then turn meters into ${cm ? "centimeters: times 100" : "millimeters: times 1,000"}.` },
          solution: ["The atom is given, and the nucleus is 100,000 times smaller.", `${num(big)} m / 100,000 = ${num(big / F)} m.`, `In ${cm ? "centimeters" : "millimeters"} that is ${num(big / F)} × ${cm ? "100" : "1,000"} = ${num(value)} ${unit}.`],
          sense: `${inMm < 1.5 ? "A grain of coarse sand" : inMm < 5 ? "A peppercorn" : inMm < 12 ? "A pea" : inMm < 45 ? "A nut" : inMm < 130 ? "An orange" : "A ball"} in the middle of ${thing.replace(/^an? /, "the ")}, and nearly all the mass is in it.`,
          proof: () => { let size = big; for (let i = 0; i < 5; i++) size /= 10; return size * (cm ? 100 : 1000); },
        };
      }
      if (r.chance(0.5)) {
        const [thing, volume, tons] = r.pick([["The steel of a large ship", [4000, 5000, 6000, 7000, 8000, 9000, 12000], 7.9], ["The stone of a great pyramid", [1.5e6, 2e6, 2.5e6], 2.3], ["The iron of a tall tower", [800, 900, 1000, 1200], 7.8], ["The water of a small lake", [2e5, 3e5, 4e5, 5e5, 8e5], 1], ["The concrete of a big dam", [1e6, 2e6, 3e6, 5e6, 8e6], 2.4], ["A block of gold", [2, 3, 5, 8, 10, 15, 20], 19.3], ["The rock of a mountain", [1e9, 2e9, 3e9, 5e9], 2.7], ["The ice of an iceberg", [4e5, 6e5, 9e5], 0.9]] as const);
        const V = r.pick(volume), mm3 = (V / 1e15) * 1e9;
        return {
          question: `${thing} takes up ${V >= 1e6 ? power(V) : num(V)} m³. Suppose all its atoms were squeezed until only the nuclei were left, side by side. A nucleus is 10⁵ times smaller across than its atom. How much room would it all take, in cubic millimeters? (1 m³ is 10⁹ mm³.)`,
          right: { text: `${front(mm3)} mm³`, value: mm3, why: `Long, wide and high each shrink by 10⁵, so the volume shrinks by 10¹⁵. ${power(V)} m³ / 10¹⁵ = ${power(V / 1e15)} m³, which is ${power(mm3)} mm³.` },
          wrong: [
            { text: `${front(mm3 * 1e10)} mm³`, value: mm3 * 1e10, why: "You used the factor 10⁵ once. But it shrinks in length, in width and in height.", mistake: "evenly", work: [`${power(V)} / 10⁵ = ${power(V / 1e5)} m³`, `Times 10⁹, so ${power(V * 1e4)} mm³`] },
            ...r.pick([[0, 1], [0, 2], [1, 2], [1, 2]]).map((i) => [
              { text: `${front(mm3 * 1e5)} mm³`, value: mm3 * 1e5, why: "You used the factor twice, as for an area. A volume needs it three times.", mistake: "evenly", work: [`${power(V)} / 10¹⁰ = ${power(V / 1e10)} m³`] },
              { text: `${front(V / 1e15)} mm³`, value: V / 1e15, why: "The number is right in cubic meters. A cubic meter is 10⁹ cubic millimeters.", mistake: "zeros-lost", work: [`${power(V)} / 10¹⁵ = ${power(V / 1e15)}`] },
              { text: `${front(V / 1e12)} mm³`, value: V / 1e12, why: "A meter is 1,000 mm, but a cubic meter is 1,000 × 1,000 × 1,000 cubic millimeters.", mistake: "evenly", work: [`${power(V / 1e15)} × 1,000 = ${power(V / 1e12)}`] },
            ][i]),
          ],
          solution: ["Each length gets 10⁵ times smaller. The volume is length times width times height, so it gets 10⁵ × 10⁵ × 10⁵ = 10¹⁵ times smaller.", `${power(V)} / 10¹⁵ = ${power(V / 1e15)} m³.`, `Times 10⁹ for cubic millimeters: ${power(mm3)} mm³.`],
          sense: `It would still weigh ${power(V * tons, 2)} tonnes. Stars made of such stuff really exist, the neutron stars.`,
          // Another way: count the atoms. Each takes a cube of 10⁻¹⁰ m, and its nucleus one of 10⁻¹⁵ m.
          proof: () => (V / (1e-10) ** 3) * (1e-15) ** 3 * 1e9,
        };
      }
      const [thing, km] = r.pick([["the Sun", 1.4e6], ["the Earth", 12800], ["Jupiter", 1.4e5], ["the Moon", 3500], ["Mars", 6800], ["Saturn", 1.2e5], ["Neptune", 49000], ["Mercury", 4900]] as const);
      const [second, ratio, said, answer] = r.pick([["The Earth is 150 million km from the Sun", 1.5e8, "times the distance from the Earth to the Sun", "orbits"], ["The Moon is 380,000 km from the Earth", 3.8e5, "times the distance from the Earth to the Moon", "moon"], ["Neptune is 4.5 billion km from the Sun", 4.5e9, "times the distance from Neptune to the Sun", "orbits"]] as const);
      const half = (km * F) / 2, times = half / ratio;
      if (times < 2) return null;
      return {
        question: `Blow up an atom until its nucleus is as large as ${thing}, ${km >= 1e6 ? `${num(km / 1e6)} million` : num(km)} km across. ${second}. How far from the middle is the edge of the atom, compared with that? (The atom is 10⁵ times as large as its nucleus.)`,
        right: { text: `${num(times)} ${said}`, value: times, why: `The atom is ${power(km)} × 10⁵ = ${power(km * F)} km across. Its edge is half of that from the middle, ${power(half)} km. And ${power(half)} / ${below(power(ratio))} = ${num(times)}.` },
        wrong: [
          { text: `${num(2 * times)} ${said}`, value: 2 * times, why: "You took the whole width. From the middle to the edge it is only half of it.", mistake: "stopped-early", work: [`${power(km * F)} / ${below(power(ratio))} = ${num(2 * times)}`] },
          ...r.some([0.01, 0.001, 100, 1000], 2).map((off) => ({ text: `${num(times * off)} ${said}`, value: times * off, why: `The digits are right, but ${off < 1 ? "some zeros got lost" : "there are zeros too many"}. Write both as powers of ten, and subtract the powers.`, mistake: "zeros-lost" })),
        ],
        solution: [`The atom is 10⁵ times as large as the nucleus: ${power(km)} × 10⁵ = ${power(km * F)} km across.`, `From the middle to the edge that is half: ${power(half)} km.`, `Compare: ${power(half)} / ${below(power(ratio))}. ${divided(half, ratio, num(times))}`],
        sense: answer === "orbits" ? "Neptune, the farthest planet, is 30 times as far out as the Earth." : "The Moon already looks far away. This is a different kind of far.",
        proof: () => { const enlarged = (km * 1000) / 1e-15; return (enlarged * 0.5e-10) / (ratio * 1000); },
      };
    },
  },
  {
    id: "wave-family", name: "Shake faster, shorter wave",
    spot: "A frequency and a wavelength, or two members of the family: radio, light, X-rays. Or the size of a photon's energy.",
    teach: [
      "Two people walk at the same speed. One takes small steps and the other long ones. To keep up, the one with small steps has to take more of them each second. Steps per second times the length of a step is the speed, for both.",
      "All waves of light walk at one speed, 300,000 km in a second. So if a station shakes its electrons 100 million times in a second, 100 million crests must share those 300,000 km. That leaves 3 meters for each.",
      "With powers of ten you divide in two parts. First the front numbers, then the powers: 3 × 10⁸ divided by 2 × 10¹⁴ is 1.5, and 8 − 14 = −6, so 1.5 × 10⁻⁶ meters.",
      "One more thing goes with the frequency: the size of a lump. When a wave shakes twice as fast, each of its photons carries twice the energy. That is why X-rays can harm you and the waves of a radio station do not.",
    ],
    see: {
      demo: { plot: "emwave" },
      guess: "At 100 MHz one wave is 3 meters long. Set the frequency to 200 MHz. How many whole waves will now fit into the 12 meters of the picture: 4 as before, or 8?",
      saw: "Now it is 8, each of them 1.5 meters long. Twice as many crests leave the sender in a second, and they all run at the same speed, so they follow each other twice as closely. At 50 MHz only 2 waves fit, of 6 meters each.",
    },
    plan: [
      "Write the frequency as a number of shakes in a second, with a power of ten. MHz is 10⁶, GHz is 10⁹.",
      "Wavelength = speed ÷ frequency. For the frequency, divide the speed by the wavelength.",
      "Divide the front numbers, and subtract the powers.",
      "The result is in meters. Turn it into the unit that is asked for.",
      "Check: faster shaking must give a shorter wave.",
    ],
    say: {
      ask: "Radio, light and X-rays are so different. What is the same in all of them, and what is not?",
      points: ["All are ripples in the electric and magnetic field", "All run at the speed of light", "They differ in how often they shake each second", "Faster shaking means shorter waves and bigger lumps of energy"],
      model: "All of them are ripples of the same kind, in the electric and the magnetic field, and all run at the speed of light. The only difference is how fast they shake. That sets how long a wave is and how much energy one photon brings. Radio waves are meters long with tiny lumps, X-rays shorter than an atom with big ones.",
    },
    step: "How long is one wave?",
    make: (r, level): Made | null => {
      if (level === 1) {
        const [who, all] = r.pick([["An FM radio station", [8.8e7, 9.2e7, 9.6e7, 1e8, 1.02e8, 1.05e8]], ["A short wave station", [5e6, 6e6, 7.5e6, 1e7, 1.2e7, 1.5e7]], ["A long wave station", [1.5e5, 1.8e5, 2e5, 2.5e5]], ["A television sender", [2e8, 5e8, 6e8]], ["An AM radio station", [6e5, 7.5e5, 8e5, 1e6, 1.2e6, 1.5e6]], ["A ship radio", [1.5e8, 1.6e8]], ["The radio of a control tower", [1.2e8, 1.25e8, 1.3e8]], ["The radio of a truck driver", [2.7e7]], ["A radio for model planes", [3.5e7, 4e7, 7.2e7]], ["A baby monitor", [4e7, 4.5e8]], ["A radio beacon", [3e5, 4e5, 5e5]]] as const);
        const f = r.pick(all), l = C / f;
        if (r.chance(0.35)) {
          // Behind each name stands how many times as often it shakes. A minus means that many times less often.
          const [one, m, unit, others] = r.pick<readonly [string, number, "m" | "cm" | "nm", readonly (readonly [string, readonly number[]])[]]>([
            ["An FM station", 3, "m", [["a television sender", [2, 4, 5]], ["a mobile phone", [10]], ["a short wave station", [-5, -10]]]], ["An AM station", 300, "m", [["a short wave station", [5, 10]], ["a long wave station", [-4, -5]]]],
            ["A microwave oven", 12, "cm", [["the radar of a ship", [4]], ["a satellite for television", [5]], ["a baby monitor", [-5]]]], ["A lamp with red light", 700, "nm", [["an ultraviolet lamp", [2, 3, 5]], ["a hot stove", [-4, -5]], ["a warm wall", [-10]]]],
            ["A truck driver's radio", 11, "m", [["a baby monitor", [2]], ["an FM station", [4]], ["a short wave station", [-2, -3, -5]]]],
          ]), [other, by] = r.pick(others), times = r.pick(by), k = Math.abs(times), faster = times > 0, end = faster ? m / k : m * k, often = faster ? `${TIMES[k]} as often` : `only ${PARTS[k]} as often`;
          return {
            question: `${one} sends waves that are ${m} ${unit} long. The waves from ${other} shake ${often}. How long are they, in ${unit}?`,
            right: { value: end, why: `Both run at the same speed. Shaking ${often} makes the waves ${faster ? PARTS[k] : TIMES[k]} as long: ${num(end)} ${unit}.` },
            wrong: [
              { value: faster ? m * k : m / k, why: "That goes the wrong way. Faster shaking means that the crests follow each other more closely.", mistake: "wrong-way", work: [`${m} ${faster ? "×" : "/"} ${k} = ${num(faster ? m * k : m / k)} ${unit}`] },
              { value: m, why: "The speed is the same for all of them, that is true. The length of a wave is not.", mistake: "one-of-two", work: [`Same speed, so still ${m} ${unit}`] },
              { value: faster ? m / (k * k) : m * k * k, why: "The factor counts only once here. Nothing is squared.", mistake: "evenly", work: [`${m} ${faster ? "/" : "×"} ${k * k} = ${num(faster ? m / (k * k) : m * k * k)} ${unit}`] },
            ],
            typed: { unit, hint: "Frequency times wavelength is the speed, and that is the same for both." },
            solution: ["All waves of this family run at the speed of light. So frequency times wavelength is the same for both.", `The frequency is ${faster ? `${TIMES[k]} as high, so the length must be divided by ${k}` : `only ${PARTS[k]} as high, so the length must be multiplied by ${k}`}: ${m} ${faster ? "/" : "×"} ${k} = ${num(end)} ${unit}.`],
            sense: `${faster ? "Faster shaking, shorter waves" : "Slower shaking, longer waves"}.`,
            proof: () => { const meters = m * { m: 1, cm: 0.01, nm: 1e-9 }[unit], rate = (C / meters) * (faster ? k : 1 / k); return (C / rate / meters) * m; },
          };
        }
        return {
          question: `${who} shakes its electrons ${power(f)} times in a second. The waves run at 3 × 10⁸ m/s. How long is one wave, in meters?`,
          right: { value: l, why: `3 × 10⁸ / ${below(power(f))} = ${num(l)} m.` },
          wrong: [
            { value: f / C, why: "You divided the wrong way around. Faster shaking must give a shorter wave.", mistake: "wrong-way", work: [`${power(f)} / (3 × 10⁸) = ${num(f / C)}`] },
            { value: l * 10, why: "The front numbers are right, but the powers of ten are off by one. Subtract them once more.", mistake: "zeros-lost" },
            { value: l / 10, why: "The front numbers are right, but the powers of ten are off by one. Subtract them once more.", mistake: "zeros-lost" },
          ],
          typed: { unit: "m", hint: "Wavelength = speed ÷ frequency. Divide the front numbers, then subtract the powers." },
          solution: [`In one second ${power(f)} crests go out, and the first one is already 3 × 10⁸ m away.`, `So each has 3 × 10⁸ / ${below(power(f))} meters to itself.`, divided(C, f, `${num(l)} m`)],
          sense: l > 150 ? "Such long waves bend around hills, and so they reach far." : l > 8 ? "Senders of such waves need long wires as antennas." : "Antennas are about as long as a half or a quarter of the wave.",
          // Another way: follow a crest in tiny steps of time until the next one leaves the sender.
          proof: () => { let way = 0, turned = 0; const dt = 1 / f / 1000; while (turned < 1 - 5e-4) { way += C * dt; turned += f * dt; } return way; },
        };
      }
      if (level === 2) {
        const back = r.chance(0.45);
        if (!back) {
          const [who, f, unit, per] = r.pick([["A microwave oven", 2.45e9, "cm", 100], ["A wireless network", r.pick([5e9, 6e9]), "cm", 100], ["A mobile phone", r.pick([8e8, 9e8, 1.8e9, 2e9, 2.5e9, 3.5e9]), "cm", 100], ["The radar of a ship", r.pick([3e9, 9e9, 1e10]), "cm", 100], ["The radar of a car", r.pick([2.4e10, 7.5e10, 7.7e10]), "mm", 1000], ["A satellite for television", r.pick([1.1e10, 1.2e10, 1.25e10]), "mm", 1000], ["A warm wall", r.pick([2e13, 2.5e13, 3e13]), "thousandths of a mm", 1e6], ["A lamp with red light", r.pick([4e14, 4.3e14, 4.6e14]), "nm", 1e9], ["A lamp with green light", r.pick([5.5e14, 5.7e14]), "nm", 1e9], ["A lamp with violet light", r.pick([7.2e14, 7.5e14]), "nm", 1e9]] as const);
          const m = C / f, value = m * per, say = per === 100 ? "A meter has 100 cm" : per === 1000 ? "A meter has 1,000 mm" : per === 1e6 ? "A meter has a million of them" : "A nanometer, nm, is 10⁻⁹ m";
          return {
            question: `${who} sends out waves that shake ${power(f)} times in a second. They run at 3 × 10⁸ m/s. How long is one wave, in ${unit}?${per === 1e9 ? " (1 nm is 10⁻⁹ m.)" : ""}`,
            right: { value, why: `3 × 10⁸ / ${below(power(f))} = ${power(m)} m, which is ${num(value)} ${unit}.` },
            wrong: [
              { value: m, why: `That is the length in meters. The question asks for ${unit}.`, mistake: "stopped-early", work: [`3 × 10⁸ / ${below(power(f))} = ${power(m)}`] },
              { value: f / C, why: "You divided the wrong way around. Faster shaking must give a shorter wave.", mistake: "wrong-way", work: [`${power(f)} / (3 × 10⁸) = ${power(f / C)}`] },
              { value: value * 10, why: "The digits are right, but one zero is too many. Subtract the powers of ten once more.", mistake: "zeros-lost" },
              { value: value / 10, why: "The digits are right, but one zero is missing. Subtract the powers of ten once more.", mistake: "zeros-lost" },
            ],
            typed: { unit, hint: "Wavelength = speed ÷ frequency gives meters. Then change the unit." },
            solution: [`Wavelength = speed ÷ frequency = 3 × 10⁸ / ${below(power(f))}.`, divided(C, f, `${power(m)} m`), per === 1e9 ? `A nanometer is 10⁻⁹ m. Divide by it, and the power goes up by 9: ${num(value)} nm.` : `${say}, so it is ${num(value)} ${unit}.`],
            sense: per === 1e9 ? "Visible light runs from about 400 nm, violet, to 750 nm, red. An atom is a few tenths of a nm." : per === 1e6 ? "Our eyes do not see it, but the skin feels it as warmth." : "Antennas for it are about this size or a bit smaller.",
            proof: () => solve((l) => (l / per) * f - C, 0, (3 * C * per) / f),
          };
        }
        const l = r.pick([0.03, 0.06, 0.12, 0.15, 0.3, 0.5, 0.6, 1.5, 2, 2.5, 5, 6, 7.5, 12, 15, 20, 25, 30, 50, 60]), f = C / l, giga = f >= 1e9, unit = giga ? "GHz" : "MHz", per = giga ? 1e9 : 1e6, shown = l < 1 ? `${num(l * 100)} cm` : `${num(l)} m`;
        return {
          question: `The waves of a radio sender are ${shown} long, from crest to crest. They run at 3 × 10⁸ m/s. What is the frequency, in ${unit}? (1 ${unit} is ${power(per)} times in a second.)`,
          right: { value: f / per, why: `Frequency = speed ÷ wavelength = 3 × 10⁸ / ${num(l)} = ${power(f)} times in a second, or ${num(f / per)} ${unit}.` },
          wrong: [
            { value: (C * l) / per, why: "You multiplied. But longer waves pass by less often, so the frequency must go down when the wave gets longer.", mistake: "wrong-way", work: [`3 × 10⁸ × ${num(l)} = ${power(C * l)}`] },
            ...(l < 1 ? [{ value: C / (l * 100) / per, why: `The ${num(l * 100)} are centimeters. For a speed in meters the length has to be in meters too.`, mistake: "zeros-lost", work: [`3 × 10⁸ / ${num(l * 100)} = ${power(C / (l * 100))}`] }] : []),
            { value: (f / per) * 10, why: "The digits are right. One zero is too many.", mistake: "zeros-lost" },
            { value: f / per / 10, why: "The digits are right. One zero is missing.", mistake: "zeros-lost" },
          ],
          typed: { unit, hint: `In one second 3 × 10⁸ m of waves go by. How many waves of ${shown} is that?` },
          solution: [`In one second a piece of the wave 3 × 10⁸ m long goes by.`, `Each wave takes ${num(l)} m of it, so there are 3 × 10⁸ / ${num(l)} of them.`, divided(C, l, power(f), true), `That many in a second is ${num(f / per)} ${unit}.`],
          sense: f > 8.7e7 && f < 1.1e8 ? "That is in the FM band." : "FM radio is near 100 MHz, with waves of 3 m.",
          proof: () => { let shaken = 0; const bit = C / 1e5; for (let i = 0; i < 1e5; i++) shaken += bit / l; return shaken / per; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const cm = r.pick([3, 4, 5, 6, 7.5, 10, 12.5, 15, 25, 30, 50, 60, 75, 100]), part = r.pick([[4, "a quarter of", "a quarter of a"], [2, "half of", "half a"]] as const), l = (cm / 100) * part[0], f = C / l, thing = r.pick(["a car", "a small boat", "a toy helicopter", "a door opener", "a weather station"]);
        return {
          question: `The rod antenna of ${thing} is ${num(cm)} cm long. Such a rod works best when it is ${part[2]} wave long. For which frequency was it made, in MHz? The waves run at 3 × 10⁸ m/s.`,
          right: { value: f / 1e6, why: `The whole wave is ${part[0]} × ${num(cm)} cm = ${num(l)} m, and 3 × 10⁸ / ${num(l)} = ${power(f)} times in a second.` },
          wrong: [
            { value: (f * part[0]) / 1e6, why: `You took the rod for the whole wave. It is only ${part[1]} it.`, mistake: "one-of-two", work: [`3 × 10⁸ / ${num(cm / 100)} = ${power(f * part[0])}`] },
            { value: (f * part[0] * part[0]) / 1e6, why: `You divided the length by ${part[0]}. But the wave is longer than the rod, not shorter.`, mistake: "wrong-way", work: [`${num(cm)} / ${part[0]} = ${num(cm / part[0])} cm`, `3 × 10⁸ / ${num(cm / part[0] / 100)} = ${power(f * part[0] * part[0])}`] },
            { value: f / 1e8, why: `The length has to be in meters, because the speed is in meters per second.`, mistake: "zeros-lost", work: [`3 × 10⁸ / ${num(l * 100)} = ${power(f / 100)}`] },
          ],
          typed: { unit: "MHz", hint: `First the whole wave, in meters. Then frequency = speed ÷ wavelength.` },
          solution: [`The rod is ${part[1]} the wave, so the wave is ${part[0]} × ${num(cm)} = ${num(l * 100)} cm, or ${num(l)} m.`, `Frequency = speed ÷ wavelength = 3 × 10⁸ / ${num(l)}.`, divided(C, l, `${power(f)} times in a second`, true), `One MHz is a million times in a second, so it is ${num(f / 1e6)} MHz.`],
          sense: "The antenna of a car radio is about 75 cm long, a quarter of the 3 m waves of FM.",
          proof: () => solve((x) => C / (x * 1e6) / part[0] - cm / 100, 1, 1e5),
        };
      }
      if (kind === 1) {
        const [a, fa] = r.pick([["red light", 4e14], ["green light", 5.5e14], ["an FM station", 1e8], ["a microwave oven", 2.45e9], ["the heat rays of a warm wall", 3e13]] as const), [b, fb] = r.pick([["X-rays", r.pick([1e18, 2e18, 5e18])], ["gamma rays", r.pick([1e20, 3e20])], ["ultraviolet light", r.pick([1.2e15, 1.5e15, 3e15])], ["violet light", 7.5e14]] as const), k = fb / fa;
        if (k < 1.5) return null;
        return {
          question: `The waves of ${a} shake ${power(fa)} times in a second, those of ${b} ${power(fb)} times. The energy of one photon is h × f, with the same h for all. How many photons of ${a} does it take to have the energy of one photon of ${b}?`,
          right: { text: `About ${power(k)}`, value: k, why: `The energy goes with the frequency, and ${power(fb)} / ${below(power(fa))} = ${power(k)}.` },
          wrong: [
            { text: "One, for a photon is a photon", value: 1, why: "All photons are single lumps, but the lumps are not equally large. The faster the shaking, the larger.", mistake: "one-of-two" },
            ...r.some([
              { text: `About ${power(1 / k)}`, value: 1 / k, why: `The fraction is turned over. The photon of ${b} has more energy, so it takes many of the others.`, mistake: "wrong-way", work: [`${power(fa)} / ${below(power(fb))} = ${power(1 / k)}`] },
              ...[100, 1e4, 0.01].map((off) => ({ text: `About ${power(k * off)}`, value: k * off, why: "The front number is right, but some zeros are not. Subtract the powers of ten once more.", mistake: "zeros-lost" })),
            ], 2),
          ],
          solution: ["The energy of a photon is h × f. The h is the same for both, so it drops out when you compare.", `What is left is the ratio of the frequencies: ${power(fb)} / ${below(power(fa))}.`, divided(fb, fa, power(k))],
          sense: "Many small lumps do not do what one large one does. That is why one X-ray photon can break a molecule. Radio waves, however strong, can only warm it.",
          proof: () => { const h = 6.626e-34; return (h * fb) / (h * fa); },
        };
      }
      const [from, to, d, said] = r.pick([["a router", "a laptop", r.pick([3, 6, 9, 12]), "m"], ["a phone mast", "a phone", r.pick([600, 900, 1500, 3000]), "m"], ["a car key", "a car", r.pick([6, 15, 30]), "m"]] as const), f = from === "a router" ? r.pick([2.4e9, 5e9]) : from === "a car key" ? r.pick([3e8, 4.5e8, 9e8]) : r.pick([8e8, 1.8e9, 2e9]), l = C / f, n = d / l;
      return {
        question: `The waves from ${from} shake ${power(f)} times in a second and run at 3 × 10⁸ m/s. ${capital(to)} is ${num(d)} ${said} away. How many waves lie between the two at any moment?`,
        right: { value: n, why: `One wave is 3 × 10⁸ / ${below(power(f))} = ${num(l)} m long, and ${num(d)} / ${num(l)} = ${num(n)}.` },
        wrong: [
          { value: l, why: `${num(l)} is the length of one wave in meters. Now see how often it fits into ${num(d)} m.`, mistake: "stopped-early", work: [`3 × 10⁸ / ${below(power(f))} = ${num(l)}`] },
          { value: d * l, why: "You multiplied. The shorter the wave, the more of them must fit.", mistake: "wrong-way", work: [`${num(d)} × ${num(l)} = ${num(d * l)}`] },
          { value: f / C, why: `So many waves lie in one meter. The distance is ${num(d)} m.`, mistake: "stopped-early", work: [`${power(f)} / (3 × 10⁸) = ${num(f / C)}`] },
        ],
        typed: { unit: "waves", hint: "First find how long one wave is. Then see how often it fits into the distance." },
        solution: [`One wave is 3 × 10⁸ / ${below(power(f))} meters long.`, divided(C, f, `${num(l)} m`), `Now see how often it fits into ${num(d)} m: ${num(d)} / ${num(l)} = ${num(n)} waves lie between them.`],
        sense: `The first one needs only ${power(d / C)} seconds for the trip, and in that time the sender has shaken ${num(n)} times.`,
        proof: () => (d / C) * f,
      };
    },
  },
  {
    id: "uncertainty", name: "Where and how fast, not both exactly",
    spot: "A position is known to within some distance, or something is locked into a tiny space, and the question is about its momentum, its speed or its size.",
    teach: [
      "Whistle a very short blip. Which note was it? Nobody can say, for there was hardly a whole vibration to listen to. A long tone has a clear note, but it has no clear moment. Short and clear in pitch at once: that does not exist, and no better ear would help.",
      "A particle is like such a wave. How closely it is packed in space tells where it is. How many crests it has in a meter tells its momentum. Pack it tightly, and the momentum gets blurred. The two blurs multiplied are at least ħ/2, about 5 × 10⁻³⁵ in standard units.",
      "Momentum is mass times velocity. So for the same blur in place, a light thing gets a large blur in its speed and a heavy one a tiny one. For an electron in an atom it is a thousand kilometers in a second. For a ball it is far less than an atom's width in a thousand years.",
      "This is what gives atoms their size. Press the electron closer to the nucleus, and it must move more wildly. That costs energy, and at some size it costs more than the pull brings in.",
    ],
    see: {
      demo: { plot: "atomsize" },
      guess: "Read off the total energy for sizes of 0.03, 0.053 and 0.1 nanometers. The nucleus pulls inward. So will the smallest atom have the lowest energy?",
      saw: "No. The totals are about −5.7, −13.6 and −10.6 eV. In the small atom the electric energy is lower, but the energy of motion has grown much more, to over 42 eV. The lowest point is at 0.053, and there the atom stays.",
    },
    plan: [
      "Take the blur in place, Δx, in meters.",
      "Divide 5 × 10⁻³⁵ by it. That is the least blur in momentum, Δp.",
      "For a speed, divide by the mass in kilograms.",
      "Compare the result with something you know. Is it large enough to matter?",
    ],
    say: {
      ask: "If I had a perfect microscope, could I not see exactly where an electron is and how fast it goes?",
      points: ["It is not about the microscope", "An electron behaves like a wave, and its momentum is in the number of crests", "A wave packed into one spot has no clear number of crests", "So it does not have both values exactly at once"],
      model: "No, and it is not the fault of the microscope. The electron behaves like a wave. Its place is where the wave is, and its momentum is in how closely the crests follow each other. If the wave is packed into one spot, there are too few crests to say how close they are. So there is no exact momentum that I could find.",
    },
    step: "The smallest spread there is",
    before: { lesson: "atoms", what: "that atoms never stop moving, even at absolute zero" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [thing] = r.pick(THINGS.slice(0, 6)), n = r.pick([1, 2, 2.5, 4, 5, 8]), k = r.pick([-6, -7, -8, -9, -10, -11]), dx = n * 10 ** k, dp = LEAST / dx, say = (x: number) => `${front(x)} kg·m/s`;
        if (r.chance(0.3)) {
          const times = r.pick([2, 3, 4, 5, 10, 20, 50, 100, 1000]);
          return {
            question: `The place of ${thing} is known to within ${power(dx)} m. In a second experiment it is known ${times === 2 ? "twice" : `${num(times)} times`} as exactly. By what factor does the least possible spread of its momentum change?`,
            right: { text: `It gets ${num(times)} times larger`, value: times, why: "The two spreads multiplied keep the same least value. Divide one by a number, and the other must be multiplied by it." },
            wrong: [
              { text: `It gets ${num(times)} times smaller`, value: 1 / times, why: "Then both would get better at once, and the product would fall below what is allowed.", mistake: "wrong-way" },
              r.pick([
                { text: "It stays the same", value: 1, why: "Place and momentum of a thing are tied together. Pinning down one of them blurs the other.", mistake: "blame-tools" },
                { text: `It gets ${num(times * times)} times larger`, value: times * times, why: "The factor counts only once here. There is a plain product, and nothing is squared.", mistake: "evenly" },
              ]),
            ],
            solution: ["Spread in place times spread in momentum is at least ħ/2.", `The place is ${num(times)} times sharper, so its spread is divided by ${num(times)}.`, `To keep the product, the other one must be multiplied by ${num(times)}.`],
            sense: "It is like a balloon that you squeeze at one end. It bulges at the other.",
            proof: () => spreadOfWave(dx / times) / spreadOfWave(dx),
          };
        }
        return {
          question: `The place of ${thing} is known to within ${power(dx)} m. How small can the spread of its momentum be at best? (Δx × Δp is at least 5 × 10⁻³⁵ in standard units.)`,
          right: { text: say(dp), value: dp, why: `5 × 10⁻³⁵ / ${below(power(dx))} = ${power(dp)}.` },
          wrong: [
            { text: say(LEAST * dx), value: LEAST * dx, why: "You multiplied. But a sharper place must give a larger spread in momentum.", mistake: "wrong-way", work: [`5 × 10⁻³⁵ × ${power(dx)} = ${power(LEAST * dx)}`] },
            ...r.some([
              { text: say(LEAST), value: LEAST, why: "That is the least value of the product. The spread in place has not been used.", mistake: "stopped-early" },
              ...[100, 1e4, 1e5, 0.001].map((off) => ({ text: say(dp * off), value: dp * off, why: "The front number is right. The powers of ten went wrong: subtract the lower one from the upper one.", mistake: "zeros-lost" })),
            ], 2),
          ],
          solution: ["The rule says Δx × Δp is at least 5 × 10⁻³⁵.", `So Δp is at least 5 × 10⁻³⁵ / ${below(power(dx))}.`, `Front numbers: 5 / ${num(n)} = ${num(5 / n)}. Powers: −35 − (${num(k)}) = ${num(-35 - k)}. Together ${power(dp)} kg·m/s.`],
          sense: "Whether that is much depends on the mass. For an electron it is, for a grain of dust it is nothing.",
          proof: () => spreadOfWave(dx),
        };
      }
      if (level === 2) {
        const [thing, m] = r.pick(THINGS), small = m < 1e-20, dx = r.pick([1, 2, 5]) * 10 ** (small ? r.pick([-9, -10, -11]) : r.pick([-6, -7, -8, -9])), dp = LEAST / dx, dv = dp / m, say = (x: number) => `${power(x, 2)} m/s`;
        if (dv > 3e7) return null;
        const wait = power(1e-10 / dv, 1), seen = dv > 1 ? "That is a lot. A thing so light cannot sit still in so small a space." : dv > 1e-9 ? "Slow, but with fine instruments it can be noticed." : `At that speed it takes about ${wait === "1" ? "a second" : `${wait} seconds`} to move by the width of an atom. A year has about 3 × 10⁷ seconds.`;
        return {
          question: `The place of ${thing} is known to within ${power(dx)} m. Its mass is ${power(m)} kg. How large must the spread of its velocity be at least? (Δx × Δp is at least 5 × 10⁻³⁵ in standard units.)`,
          right: { text: `About ${say(dv)}`, value: dv, why: `Δp is 5 × 10⁻³⁵ / ${below(power(dx))} = ${power(dp)}. Divided by the mass that is about ${power(dv, 2)} m/s.` },
          wrong: [
            { text: `About ${say(dp)}`, value: dp, why: "That is the spread of the momentum. For the velocity, divide by the mass.", mistake: "one-of-two", work: [`5 × 10⁻³⁵ / ${below(power(dx))} = ${power(dp)}`] },
            ...r.some([
              { text: `About ${say(dp * m)}`, value: dp * m, why: "You multiplied by the mass. Then heavy things would be the restless ones.", mistake: "wrong-way", work: [`${power(dp)} × ${power(m)} = ${power(dp * m)}`] },
              { text: "Zero, with good enough instruments", value: 0, why: "The limit does not come from the instruments. There is no exact velocity to be found when the place is so sharp.", mistake: "blame-tools" },
              // Nothing goes faster than light, so such a choice would give itself away.
              ...[100, 1e3, 1e4].filter((off) => dv * off < C).map((off) => ({ text: `About ${say(dv * off)}`, value: dv * off, why: "The front numbers are right, but some zeros are not. Add and subtract the powers of ten once more.", mistake: "zeros-lost" })),
            ], 2),
          ],
          solution: [`The least spread in momentum is Δp = 5 × 10⁻³⁵ / ${below(power(dx))} = ${power(dp)} kg·m/s.`, `Momentum is mass times velocity, so divide by the mass: ${power(dp)} / ${below(power(m))}.`, divided(dp, m, `${power(dv)} m/s`, m >= 0.01)],
          sense: seen,
          proof: () => spreadOfWave(dx) / m,
        };
      }
      if (r.chance(0.45)) {
        const [name, k] = r.pick([["a muon", 207], ["a pion with a minus charge", 273], ["a particle like an electron, but twice as heavy,", 2], ["a particle like an electron, but 5 times as heavy,", 5], ["a particle like an electron, but 10 times as heavy,", 10], ["a particle like an electron, but 50 times as heavy,", 50]] as const), [atom, start] = r.pick([["a hydrogen atom", 53], ["a helium atom that has only one electron left", 26.5], ["a lithium atom that has only one electron left", 17.7]] as const), a = start / k, fold = k === 2 ? "twice" : `${k} times`;
        return {
          question: `In ${atom}, the electron stays about ${start} pm from the nucleus. (1 pm is 10⁻¹² m.) Replace it by ${name}${k > 200 ? `, which has the same charge and is ${k} times as heavy` : " with the same charge"}. How far from the nucleus does the new one stay, in pm? (Take the nucleus as so heavy that it stays where it is. The electric energy goes as 1 / size. The energy of motion is the momentum squared, divided by twice the mass.)`,
          right: { value: a, why: `A particle ${fold} as heavy can be packed ${fold} as tightly before its motion costs too much: ${start} / ${k} = ${num(a)} pm.` },
          wrong: [
            { value: start, why: "The pull is the same, that is true. But the spread of velocity, and with it the energy of motion, depends on the mass.", mistake: "one-of-two", work: [`Same charges, so still ${start} pm`] },
            { value: start * k, why: "That goes the wrong way. A heavier particle can be packed more tightly, because it moves less for the same momentum.", mistake: "wrong-way", work: [`${start} × ${k} = ${num(start * k)} pm`] },
            { value: start / Math.sqrt(k), why: "With only the energy of motion in view, the root looks right. But the electric energy changes with the size too, and the balance lies further in.", mistake: "one-of-two", work: [`${start} / √${k} = ${num(start / Math.sqrt(k))} pm`] },
            { value: start / (k * k), why: "The mass counts once here, not twice.", mistake: "evenly", work: [`${start} / ${k}² = ${num(start / (k * k))} pm`] },
          ],
          typed: { unit: "pm", hint: "Two energies fight. For a size a, the momentum is about ħ / a. So how does the energy of motion change with the mass and with a? At which size is the balance the same as before?" },
          solution: ["Packed into a size a, the particle has a momentum p of about ħ / a. Its energy of motion is p² / 2m, so it goes as 1 / (m a²).", "The electric energy goes as 1 / a. The atom rests at the size where making it smaller costs just as much in the first as it gains in the second.", `Make m ${fold} as large and divide a by ${k}. Then 1 / (m a²) gets ${num(k * k)} / ${k} = ${k} times as large, and 1 / a also gets ${k} times as large. The balance is kept.`, `So the new distance is ${start} / ${k} = ${num(a)} pm.`],
          sense: k > 200 ? "Such atoms have really been made. The heavy particle moves so close to the nucleus that it can be used to measure the size of the nucleus." : "All of chemistry has the size it has because the electron is so light.",
          // Another way: try all sizes, and take the one with the lowest total energy.
          proof: () => { const E = (x: number) => (start * start) / (x * x) / k - (2 * start) / x; return solve((x) => slope(E, x, x * 1e-4), start / k / 5, start * 3); },
        };
      }
      const [thing, m] = r.pick(THINGS.slice(0, 7)), light = m < 1e-20, dx = r.pick([1, 2, 5]) * 10 ** (light ? r.pick([-8, -9, -10]) : r.pick([-7, -8])), [t, said] = light ? r.pick([[1e-6, "a millionth of a second"], [1e-3, "a thousandth of a second"], [1, "one second"]] as const) : r.pick([[3.2e7, "a year, or 3.2 × 10⁷ seconds,"], [3.2e9, "a hundred years, or 3.2 × 10⁹ seconds,"], [86400, "a day, or 86,400 seconds,"]] as const), dp = LEAST / dx, dv = dp / m, way = dv * t, say = (x: number) => `About ${power(x, 2)} m`;
      if (dv > 3e7 || (way > dx / 5 && way < dx * 5)) return null;
      return {
        question: `${capital(thing)}, with a mass of ${power(m)} kg, is found at a place that is sharp to ${power(dx)} m. Then it is left alone. By how much has its place got blurred after ${said} from the spread of its velocity alone?`,
        right: { text: say(way), value: way, why: `The spread of momentum is ${power(dp)}, that of velocity ${power(dv)} m/s. In ${num(t)} s this makes ${power(way)} m.` },
        wrong: [
          { text: say(dp * t), value: dp * t, why: "You used the spread of the momentum as if it were a velocity. Divide by the mass first.", mistake: "one-of-two", work: [`${power(dp)} × ${num(t)} = ${power(dp * t, 2)}`] },
          ...r.some([
            { text: `Not at all. It stays sharp to ${power(dx)} m`, value: dx, why: "A sharp place means a blurred velocity. So one part of the possibilities runs ahead and another stays behind.", mistake: "blame-tools" },
            ...[1e4, 1e3, 1e-3].map((off) => ({ text: say(way * off), value: way * off, why: "The front numbers are right. The powers of ten went wrong on the way.", mistake: "zeros-lost" })),
          ], 2),
        ],
        solution: [`First the momentum: Δp = 5 × 10⁻³⁵ / ${below(power(dx))} = ${power(dp)} kg·m/s.`, `Then the velocity, momentum divided by mass: ${power(dp)} / ${below(power(m))}.`, divided(dp, m, `${power(dv)} m/s`), `In ${num(t)} s that makes ${power(dv)} × ${num(t)} = ${power(way)} m.`],
        sense: way > dx ? `That is ${power(way / dx, 1)} times the spread it started with. The sharper the start, the faster it blurs.` : "That is less than the spread it started with. For such a heavy thing nobody will ever notice.",
        proof: () => { const v = spreadOfWave(dx) / m; let at = 0; for (let i = 0; i < 1000; i++) at += (v * t) / 1000; return at; },
      };
    },
  },
  {
    id: "only-chances", name: "Chances for one, laws for many", concept: true,
    spot: "A percentage is given for photons, atoms or particles, and the question is what one of them does, or what a crowd does.",
    teach: [
      "Light that is made very faint does not get weaker and weaker clicks out of a detector. The clicks stay just as loud. They only come less often. So light arrives in whole lumps, and at a window each lump goes one way as a whole.",
      "Which way? Think of a coin that lands heads 4 times in 100. With a real coin you could say: if I knew the push and the air exactly, I could work it out. With a photon there is no such hidden push. It has been looked for, and the simple versions are ruled out.",
      "Is this the end of exact science? No. One photon is open, and yet a million of them are very predictable. About 40,000 bounce, and hardly ever is it more than a few hundred off. So the theory can be tested very sharply, only with crowds.",
    ],
    see: {
      demo: { widget: "coins" },
      guess: "Each result here is the number of heads in 100 fair coins. Do it 100 times. How many of the 100 results will be exactly 50? And how many between 45 and 55?",
      saw: "Only about 8 of 100 are exactly 50. But some 73 of 100 lie between 45 and 55, and do it a few times more, and that share hardly changes. Each result is open, and still the hill has a fixed shape. With photons it is the same.",
    },
    plan: [
      "Is the question about one, or about many?",
      "One: it goes one way or the other as a whole, and only the chance is known.",
      "Many: number times chance gives the average. Expect swings, large ones in small crowds.",
      "Several in a row: each starts fresh. For \"this and that\" multiply the chances.",
    ],
    say: {
      ask: "Einstein said that God does not play dice. Surely the photon has some hidden reason to go one way or the other?",
      points: ["It is a natural thought, and people have looked for such a reason", "Photons prepared in the same way still do different things", "Experiments with pairs of photons rule out the simple hidden reasons", "The chances themselves follow exact laws"],
      model: "Many people thought so, and it is a sensible thought. But photons that are prepared in exactly the same way still do different things. Experiments with pairs of photons have looked for hidden reasons, and the simple kinds are ruled out. What is left is a chance. That chance, though, follows an exact law, and for many photons it can be checked very sharply.",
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
    id: "reach", name: "Each force has its reach", concept: true,
    spot: "The question asks which basic force is at work, how far a force reaches, or how heavy the particle is that carries it.",
    teach: [
      "Imagine you may borrow money without asking, on one condition: the more you take, the sooner it must be back. With 10 dollars you can walk about town for a day. With a million you must turn around at the door.",
      "Forces are carried by particles, and to make a carrier costs energy, its mass times c². Nature lets it be borrowed for about ħ divided by that energy. A heavy carrier has to be back almost at once, so it gets nowhere. A light one gets farther. The photon has no mass and may go as far as it likes, so the electric force reaches across the universe.",
      "In numbers: reach in units of 10⁻¹⁵ m is 197 divided by the mass in MeV. A pion with 140 MeV gets 1.4 units, just the size of a small nucleus.",
      "So when you ask which force is at work, begin with the distance. Beyond the size of a nucleus only two are left, electricity and gravity.",
    ],
    see: {
      demo: { plot: "yukawafield" },
      guess: "The carrier has a mass of 140 MeV, like the pion. Read off its reach. Then make it five times as heavy, 700 MeV. Will the reach be a fifth, or much less?",
      saw: "The reach goes from 1.41 to 0.28 units, a fifth. But look at the strength at distance 2. With 140 MeV about 24% of the massless force is left there, and with 700 MeV only 0.1%. A few times the reach away there is as good as nothing.",
    },
    plan: [
      "How far apart are the things? Beyond 10⁻¹⁵ m the strong and the weak force are out.",
      "Then: are the charges balanced, and are the bodies huge? That is gravity. Everything else is electric.",
      "For numbers: reach = 197 / mass, with MeV and units of 10⁻¹⁵ m. Turned around, mass = 197 / reach.",
      "Check the direction: heavier must mean shorter.",
    ],
    say: {
      ask: "If the strong force is so strong, why do I never feel it?",
      points: ["Its reach is about the size of a nucleus", "Nuclei in ordinary things are 100,000 times farther apart", "The electrons keep them apart", "What I do feel is the electric force and gravity"],
      model: "Because it ends so soon. The strong force reaches only about as far as a nucleus is wide. In my hand and in the table the nuclei stay a hundred thousand times farther apart than that, because the electrons around them resist. So it holds each nucleus together and is not noticed outside. What I feel when I touch something is the electric force between electrons, and what keeps me on the ground is gravity.",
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
      solution: ["A theory says what should happen. The experiment shows what does happen.", "One quick measurement could be off. But this one was repeated with care, by many people, and they all found the same.", "So the theory needs a limit or a replacement. It may still be good wherever it agreed before."],
      sense: "Newton's gravity was the most famous theory of all, and it still had to give way at the orbit of Mercury.",
    },
    // Two stars drift apart until the distance between them is three times what it was.
    "1u5anc1": {
      idea: "inverse-square", level: 1, options: [null, { mistake: "evenly" }, { mistake: "force-ends" }],
      solution: ["Gravity thins out as it spreads, over the width and over the height.", "At three times the distance both are three times as large, so it is spread over 3 × 3 = 9 times the area.", "Everywhere there is a ninth left."],
      sense: "Check with the factor you know: twice as far gives 1 / (2 × 2), a quarter.",
    },
    // Two apples lie side by side. Both are full of electric charge.
    h5c477: {
      idea: "charge-adds", level: 1, options: [{ mistake: "force-ends" }, { mistake: "unseen-is-weak" }, null],
      solution: ["In each apple there are as many electrons as protons.", "A plus charge in one apple is pulled by the minus charges in the other, and pushed by the plus charges, equally hard.", "Added up, nothing is left. Only gravity remains, and between two apples it is far too weak to notice."],
      sense: "Upset the balance a little, as with a rubbed comb, and things begin to jump.",
    },
    // Suppose the nucleus were as big as a football, 22 cm across.
    "1wievso": {
      idea: "scale-model", level: 1,
      typed: [
        { value: 2200000, why: "That is the size in centimeters. The question asks for kilometers.", mistake: "stopped-early", work: ["22 × 100,000 = 2,200,000 cm"] },
        { value: 22000, why: "That is the size in meters. A kilometer is 1,000 of them.", mistake: "stopped-early", work: ["2,200,000 / 100 = 22,000 m"] },
        { value: 2.2, why: "The digits are right and a zero is missing. From centimeters to kilometers it is five zeros, two and three.", mistake: "zeros-lost", work: ["2,200,000 / 1,000,000 = 2.2"] },
        { value: 220, why: "The digits are right and one zero is too many. From centimeters to kilometers it is five zeros, two and three.", mistake: "zeros-lost", work: ["2,200,000 / 10,000 = 220"] },
      ],
      solution: ["In the model everything grows by the same factor. So the atom stays 100,000 times as large as its nucleus.", "22 cm × 100,000 = 2,200,000 cm.", "Divide by 100 for meters: 22,000 m. Divide by 1,000 for kilometers: 22 km."],
      sense: "A hundred thousand centimeters are just one kilometer. So every centimeter of the nucleus becomes a kilometer of the atom.",
    },
    // A wireless router shakes its field 2.4 billion times a second.
    "16fmkg7": {
      idea: "wave-family", level: 2,
      typed: [
        { value: 0.125, why: "That is right in meters. The question asks for centimeters.", mistake: "stopped-early", work: ["(3 × 10⁸) / (2.4 × 10⁹) = 0.125 m"] },
        { value: 8, why: "You divided the wrong way around. Faster shaking must give a shorter wave. The 8 tells how many waves fit into a meter.", mistake: "wrong-way", work: ["(2.4 × 10⁹) / (3 × 10⁸) = 8"] },
        { value: 125, why: "The digits are right and a zero is too many. 10⁸ / 10⁹ is 0.1, not 1.", mistake: "zeros-lost", work: ["3 / 2.4 = 1.25 m, so 125 cm"] },
        { value: 1.25, why: "3 / 2.4 is 1.25, but the powers of ten and the change to centimeters are still to come.", mistake: "stopped-early", work: ["3 / 2.4 = 1.25"] },
      ],
      solution: ["In one second 2.4 × 10⁹ waves leave the router, and they fill 3 × 10⁸ m.", "Each gets 3 × 10⁸ / (2.4 × 10⁹) m. The front numbers give 3 / 2.4 = 1.25, and the powers 10⁸ / 10⁹ = 0.1.", "That is 1.25 × 0.1 = 0.125 m, or 12.5 cm."],
      sense: "8 waves in a meter, each 12.5 cm: 8 × 12.5 = 100 cm. It fits.",
    },
    // Why don't we notice quantum effects when we throw a ball?
    k280t6: {
      idea: "uncertainty", level: 2, options: [{ mistake: "two-rulebooks" }, { mistake: "one-of-two" }, null],
      solution: ["The rule holds for the ball as for an electron: spread in place times spread in momentum is at least ħ/2.", "But momentum is mass times velocity. A ball of 0.2 kg is about 2 × 10²⁹ times as heavy as an electron.", "So for the same sharpness in place, the spread in its velocity is 2 × 10²⁹ times smaller. Nobody could ever measure it."],
      sense: "Speed has nothing to do with it. A resting ball shows no blur either.",
    },
    // A certain photon has a 4% chance of bouncing off a window.
    "149uiu1": {
      idea: "only-chances", level: 1, options: [null, { mistake: "cut-the-photon" }, { mistake: "blame-tools" }],
      solution: ["A photon is one lump. A detector finds the whole of it or nothing.", "So 4% cannot be a part of the photon. It is how often this happens when many come.", "Of 100 photons about 4 bounce. Which ones they will be, nothing decides beforehand, as far as anyone can tell."],
      sense: "In bright light there are so many that the 4% look like a steady dim reflection.",
    },
    // Do what Yukawa did.
    "10f4281": {
      idea: "reach", level: 2,
      typed: [
        { value: 275.8, why: "You multiplied. Reach times mass is 197, so to find the mass you have to divide.", mistake: "wrong-way", work: ["197 × 1.4 = 275.8"] },
        { value: 0.00711, why: "You divided the wrong way around. The 197 belongs on top.", mistake: "wrong-way", work: ["1.4 / 197 = 0.00711"] },
        { value: 197, why: "197 is the mass for a reach of exactly 1 unit. Here it is 1.4 units, so the carrier must be lighter.", mistake: "one-of-two", work: ["197 / 1 = 197"] },
        { value: 1407, why: "The digits are right and a zero slipped in.", mistake: "zeros-lost" },
      ],
      solution: ["The rule is reach = 197 / mass, with the reach in units of 10⁻¹⁵ m and the mass in MeV.", "Turn it around: mass = 197 / reach.", "The reach is 1.4 units, so the mass is 197 / 1.4 = 141 MeV."],
      sense: "Between an electron, 0.5 MeV, and a proton, 938 MeV, just as the lesson expected.",
    },
    // A neutron has no electric charge. Which three quarks could it be made of?
    y1xbz5: {
      idea: "charge-adds", level: 2, options: [{ mistake: "lost-signs" }, null, { mistake: "neutral-is-empty" }],
      solution: ["An up quark has +2/3 and a down quark −1/3. The three together must give zero.", "Two ups and a down: 2/3 + 2/3 − 1/3 = 1. That is a proton.", "One up and two downs: 2/3 − 1/3 − 1/3 = 0. That is a neutron."],
      sense: "Neutral means that the charges add up to zero, and here you can see how.",
    },
    // You push a door open. Which basic force is really doing the pushing?
    "1c2n43v": {
      idea: "reach", level: 1, options: [null, { mistake: "name-of-force" }, { mistake: "name-of-force" }],
      solution: ["Ask first how far apart things are. The nuclei of hand and door stay about 10⁻¹⁰ m apart, and the strong and the weak force end long before that.", "Gravity reaches far enough, but it only pulls, and between a hand and a door it is next to nothing.", "What is left is the electromagnetic force. The electrons of hand and door resist being pushed into each other."],
      sense: "That is what touching is: electrons that keep each other at a distance.",
    },
  },
};
