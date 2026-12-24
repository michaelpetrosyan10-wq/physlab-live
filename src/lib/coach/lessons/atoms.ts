/** The coach for the first lesson: what atoms do to each other, how they move, and how they trade places and partners. */
import { fromCases, moving, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { BOLTZMANN, capital, num as write, PEOPLE, round } from "../write";
import type { Random } from "../random";

const mistakes: Mistake[] = [
  {
    id: "atoms-like-stuff", habit: "picture", name: "Gave atoms what belongs to the stuff",
    thinking: "The things you can see and hold swell when they get warm. They stick, tear, bend, and act only when they touch. So it is natural to picture an atom as such a thing in small, or heat as a kind of stuff inside. We meet things every day, and never a single atom.",
    why: [
      "Picture a crowd on a square. The music starts, everybody dances, and the crowd takes up more room. Nobody in it has grown. Warm stuff is like that: the same atoms, with more space between them.",
      "Hard, soft, warm and sticky are words for what billions of atoms do together. One atom alone has no softness. It is only fast or slow, and near to its neighbors or far from them. And heat is no stuff between them. It is how hard they jiggle.",
    ],
    fix: "Leave each atom as it is. Ask two things only: how far apart are they, and how fast do they move?",
    always: "Atoms keep their size. Only distances and speeds change.",
  },
  {
    id: "still-means-idle", habit: "change", name: "Nothing changes, so nothing happens",
    thinking: "You see no change. The level stands still, the weight stays the same, the thing lies there and you feel nothing. When nothing changes in front of us, it is fair to think that nothing is going on.",
    why: [
      "Watch a busy store from across the street. For an hour there are always about fifty people in it. That does not mean the doors are locked. As many walk in as walk out.",
      "It has been tested with water. Put a few marked molecules, which can be found again later, into the water of a closed jar. The level never moves, and yet after some days there are marked molecules in the air above it.",
    ],
    fix: "When something stands still, ask what could be canceling. Two pushes? Or two flows, one going and one coming?",
    always: "Nothing seems to happen? Look for two things that cancel.",
  },
  {
    id: "only-one-force", habit: "part", name: "Saw only the pull, or only the push",
    thinking: "You explained it with one kind of force. A pull explains why things hold together, and a push explains why they cannot be squashed. Each of them is right about one half.",
    why: [
      "With the pull alone, every stone would shrink to a point. With the push alone, it would run apart like dry sand. A stone does neither, so both must be there.",
      "Which one wins depends on the distance. Very close, the push wins. A little too far, the pull wins. In between is a place where they are equal, and the atoms come back to it from both sides.",
    ],
    fix: "Compare with the distance where the atoms rest. Closer than that means push, a little farther means pull, very far means nothing.",
    always: "Too close, they push. A little too far, they pull.",
  },
  {
    id: "celsius-ratio", habit: "units", name: "Compared the Celsius numbers",
    thinking: "The thermometer shows degrees Celsius, so you worked with those numbers. With lengths or prices that is fine: twice the number is twice as much.",
    why: [
      "Zero Celsius is only the point where water freezes. It does not mean no jiggling. If 10 °C had ten times the jiggling of 1 °C, then −5 °C would have less than none.",
      "Test it with a tire. It is 1 °C at dawn and 20 °C at noon. By the Celsius numbers the pressure would be twenty times as high, and every tire would burst before lunch. In kelvins it goes from 274 to 293, and the pressure grows by 7 percent.",
    ],
    fix: "Add 273 to every Celsius temperature before you do anything else with it. If the question wants Celsius, turn the result back at the end.",
    always: "Add 273 first. Compare only kelvins.",
  },
  {
    id: "suction", habit: "cause", name: "Let the low pressure do the work",
    thinking: "A straw sucks, a vacuum cleaner sucks, a suction cup holds on. It feels as if low pressure or empty space did something by itself, such as pulling or squeezing.",
    why: [
      "Put a straw into a full bottle and close the mouth of the bottle tightly around it with your lips. Now drink. After a sip or two nothing comes any more, however hard you suck. No air can get in to push the drink up.",
      "Molecules have no hooks. A gas can only hit things, and so it can only push. Where it is thin there are fewer hits, and the side with more hits wins. What looks like a pull is a stronger push from the other side.",
    ],
    fix: "Find the side where more molecules hit. That side does the pushing. The thin side only pushes back less.",
    always: "Nothing sucks. The side with more pressure pushes.",
  },
  {
    id: "matter-vanishes", habit: "everyday", name: "Let matter appear or vanish",
    thinking: "The puddle is gone, the candle is gone, and a wet glass got its water from nowhere. What we cannot see looks like nothing, so matter seems to come and go.",
    why: [
      "Light a small candle in a big jar, close the lid tightly, and put the jar on a scale. The candle burns down a little and goes out, and the reading has not moved. All that left the candle is still in the jar, as a gas.",
      "A cold bottle from the refrigerator gets wet on the outside. That water was in the air around you all the time. You only could not see it, because its molecules were flying one by one.",
    ],
    fix: "Follow the atoms. If some are missing, ask where they went. If some are new, ask where they came from.",
    always: "Atoms are not made or lost. Ask where they went.",
  },
  {
    id: "judged-by-looks", habit: "names", name: "Judged the change by its looks",
    thinking: "Steam looks nothing like ice, and sugar seems gone once the tea is stirred. So great a change for the eye looks like a change of the stuff itself. And a quiet change, such as rust, can look like no real change at all.",
    why: [
      "Hold a cold spoon in the steam of a pot, and drops of plain water form on it. Let a saucer of sugar water dry, and the sugar is back. What comes back so easily was never gone.",
      "Now let bread turn to black toast, or a nail to rust. No cooling and no drying brings back the bread or the iron. There the atoms have new partners, and a new substance has been made.",
    ],
    fix: "Ask whether the molecules are still the same ones afterward. If they only spread out, moved or lined up, it is the same substance.",
    always: "Same molecules, same stuff. New partners, new stuff.",
  },
  {
    id: "must-be-air", habit: "everyday", name: "Thought it must be air",
    thinking: "Something you cannot see takes up room, and the invisible thing that we all know is air. Most of the time that is a good guess.",
    why: [
      "Let a pot boil for an hour, and more than a thousand liters of bubbles come up. A liter of cold water has only about 20 milliliters of air in it, and no air gets in at the bottom of a pot.",
      "Many gases cannot be seen. Water vapor is one, and so is carbon dioxide. The white cloud above a kettle is no gas any more. It is a mist of tiny drops.",
    ],
    fix: "Ask which molecules were there before, and whether air had any way to get in.",
    always: "Invisible does not mean air. Ask which molecules were there.",
  },
  {
    id: "from-outside", habit: "cause", name: "Looked for heat or cold from outside",
    thinking: "When something gets warm, we look for a flame, the sun, or something that rubs. When it gets cold, some cold seems to have come in. In a kitchen that is nearly always how it goes.",
    why: [
      "Dab some rubbing alcohol on your hand, from a bottle that has stood in the room for days. It feels cold at once, though the bottle is just as warm as the room. No cold came in. The fastest molecules flew off and took energy with them.",
      "Or pump up a tire quickly. The pump gets hot at the end where the air is squeezed, not along the middle, where the piston rubs the whole time.",
    ],
    fix: "Ask how the energy of the jiggling can change right here. Is a gas being squeezed? Is it pushing something away? Are the fast ones leaving?",
    always: "First ask what changes the jiggling right here.",
  },
  {
    id: "any-amount", habit: "everyday", name: "Thought any amount would do",
    thinking: "In the kitchen you can stir in a little more sugar or a little less, just as you like. So the exact amounts look like an accident, of the heat perhaps, or of the scale, and not like a message.",
    why: [
      "Look into a hundred pockets full of 1-dollar coins. You find 3 dollars, or 4, and never 3.40. That is not because you count badly. A coin is a whole thing.",
      "Sugar in tea only gets in between the molecules, and there any amount will do. When atoms join it is different. Each one takes one partner or two, and never a part of one.",
    ],
    fix: "Divide the two amounts by each other. A plain ratio, such as exactly 2, says that whole pieces are being counted.",
    always: "Atoms join as whole pieces. Look for plain ratios.",
  },
  {
    id: "one-of-two", habit: "part", name: "Counted one thing and missed the other",
    thinking: "One thing in the question stands out, and you worked with that one. The second one counts as well, but it is quiet: the air on the other side, the temperature, the flow that comes back, or the second atom.",
    why: [
      "Air pushes on an empty plastic bottle hard enough to crush it. Why does nothing happen? Because there is air inside as well, and it pushes back. Pump out the inside, and the bottle folds up at once.",
      "Most things in this lesson have two sides. The pressure depends on how many molecules there are and on how warm they are. A level depends on those that leave and on those that come back.",
    ],
    fix: "Before you answer, say the pair out loud: this side and that side, how many and how warm, going and coming.",
    always: "Ask what else counts here before you answer.",
  },
  {
    id: "wrong-way", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers. Then they went together the wrong way: a fraction turned over, a minus where a plus belongs, or something added that should multiply.",
    why: [
      "Take the ratio of 330 to 300. It is easy to put the wrong one on top. But the gas got warmer, so the pressure must go up, and the factor has to be above 1. With 300 / 330 it would be below.",
      "An extreme case tells as well. Spread the same push over a huge area, as a snowshoe does, and each bit of snow gets less of it. If your way gives more, it is turned over.",
    ],
    fix: "Say first whether the answer has to be larger or smaller than the number you start from. Then calculate, and compare.",
    always: "Larger or smaller? Decide before you calculate.",
  },
  {
    id: "square-units", habit: "units", name: "Changed the unit with the wrong factor",
    thinking: "The digits are fine. But on the way from one unit to another the factor was not the right one. One meter is 100 centimeters, so a square meter looks like 100 square centimeters. And between nanometers and millimeters, or minutes and seconds, a step is easily left out.",
    why: [
      "Cover a square of 1 m by 1 m with little tiles of 1 cm by 1 cm. One row takes 100 tiles, and you need 100 rows. That makes 10,000 tiles, not 100.",
      "The same check helps with every unit: how many of the small ones make one large one? In half an hour there are not 30 seconds but 30 times 60. And a millimeter is not a thousand nanometers but a thousand times a thousand.",
    ],
    fix: "Write the factor down before you use it, and say it in words: so many of these make one of those. For areas use it twice, once for each side.",
    always: "How many small ones make one large one? 1 m² is 10,000 cm².",
  },
  {
    id: "stopped-early", habit: "reading", name: "True, but not what was asked",
    thinking: "What you worked out is a true number. But it comes from the middle of the way, or it is the neighbor of the one that was asked for, such as what has gone instead of what is left. It took some work to get there, and so it feels like the answer.",
    why: [
      "Say your number with its unit. 330 K is a temperature. If the question asks for a pressure, or for degrees Celsius, there is still a step to go.",
      "Another good sign is a number in the question that you have not touched yet. If it says 200 kPa, and those 200 are nowhere in your work, you are probably not done.",
    ],
    fix: "Before you answer, name your number and its unit. Then compare it with the last sentence of the question.",
    always: "Name your number and its unit, then read the question again.",
  },
  {
    id: "weight-is-number", habit: "names", name: "Took the weight for the number",
    thinking: "You compared the grams as if equal weights held equally many atoms. With things of one kind, such as nails from one box, that is true.",
    why: [
      "A kilogram of cherries is more than a hundred cherries. A kilogram of melon is one melon. Equal weights, and very different numbers.",
      "An oxygen atom weighs as much as 16 hydrogen atoms. So 1 gram of hydrogen holds as many atoms as 16 grams of oxygen. That is why water, by weight nearly all oxygen, still has two hydrogen atoms for each oxygen.",
    ],
    fix: "Divide each weight by the weight of one atom. Then you have numbers of atoms, and those you may compare.",
    always: "Grams divided by the weight of one atom, and then count.",
  },
  {
    id: "all-alike", habit: "limits", name: "Took all molecules to be alike",
    thinking: "The water has one temperature, so it seems that all its molecules move equally fast. Then either all of them could get away or none, and nothing would leave below 100 °C.",
    why: [
      "A puddle dries up on a cool day, and it never comes near 100 °C. So some of its molecules must be able to leave long before it boils.",
      "A temperature is an average, like the average height of a school class. In almost every class someone is much taller. In the air of your room the molecules fly at about 500 m/s on average, and yet about one in a hundred does more than 1,000.",
    ],
    fix: "Think of a crowd with slow, middling and very fast members. Then ask what the fast end of the crowd does.",
    always: "A temperature is an average. Some are always much faster.",
  },
];

/** Large whole numbers with commas. */
const whole = (n: number): string => Math.round(n).toLocaleString("en-US");
/** Writes numbers as usual, but never as powers of ten. Those come only in the next lesson. */
const num = (x: number, digits = 3): string => {
  const size = Math.abs(x);
  if (size >= 1e6) return whole(round(x, digits));
  return size > 0 && size < 1e-3 ? `${x < 0 ? "−" : ""}${round(size, digits).toFixed(12).replace(/0+$/, "")}` : write(x, digits);
};
/** "1 hour", "2.5 hours". */
const many = (n: number, word: string): string => `${num(n)} ${n === 1 ? word : `${word}s`}`;
/** One place after the point, so that kelvins less 273 come out as they are written. */
const tenths = (x: number): string => num(Math.round(x * 10) / 10);
/** Turns degrees Celsius into kelvins, as the lesson does. */
const K = (celsius: number): number => celsius + 273;
/** "twice", "3 times". */
const times = (k: number): string => (k === 2 ? "twice" : `${num(k)} times`);
/** "an oxygen atom", "a carbon atom". */
const an = (word: string): string => `${/^[aeiou]/.test(word) ? "an" : "a"} ${word}`;
const sum = (list: readonly number[]): number => list.reduce((a, b) => a + b, 0);
/** How hard a gas in a box pushes, in kPa, from its molecules in a cubic meter and its temperature in kelvins. */
const push = (perCubicMeter: number, kelvins: number): number => (perCubicMeter * BOLTZMANN * kelvins) / 1000;
/** How many molecules a cubic meter must hold for this pressure in kPa. */
const crowd = (kPa: number, kelvins: number): number => (kPa * 1000) / (BOLTZMANN * kelvins);
/** Throws a ball at a heavy springy wall that moves, and follows the bounce in tiny steps. `wall` is the wall's speed toward the ball. */
const bounce = (ball: number, wall: number): number => {
  const at = (t: number) => 0.2 - wall * t;
  let touched = false;
  return -moving({ vx: ball }, (b) => { const deep = b.x - at(b.t); if (deep > 0) touched = true; return [deep > 0 ? -1e6 * deep : 0, 0]; }, (b) => touched && b.x < at(b.t), 2e-5).vx;
};

/** Changes that make a new substance, and changes that do not: what happens, and what the molecules do. */
const REACTIONS: readonly (readonly [string, string])[] = [
  ["A candle flame burning", "wax and oxygen turn into carbon dioxide and water"], ["Bread turning black in a toaster", "the sugar and starch come apart and leave carbon behind"],
  ["An iron gate rusting", "iron atoms join with oxygen"], ["Gas burning on a stove", "carbon and hydrogen part and join with oxygen"],
  ["A silver spoon turning black", "silver atoms join with sulfur from the air"], ["Charcoal glowing in a grill", "carbon joins with oxygen"], ["Milk turning sour", "sugar in the milk is turned into an acid"],
];
const REARRANGED: readonly (readonly [string, string])[] = [
  ["Butter melting in a pan", "the molecules only let go of their places"], ["Wet laundry drying on a line", "whole water molecules fly off into the air"], ["Fog forming over a lake", "water molecules in the air gather into drops"],
  ["Sugar dissolving in lemonade", "the sugar molecules spread out, each one whole"], ["Candle wax getting hard again", "the molecules settle into fixed places"], ["Alcohol boiling in a flask", "whole molecules let go of each other"],
  ["Frost growing on a window", "water molecules from the air line up as ice"], ["The smell of perfume filling a room", "whole molecules drift through the air"],
];

/** Atoms that join, with the weight of one atom: name, sign, how many, weight. */
const COMPOUNDS = [
  ["carbon monoxide", "CO", ["carbon", 1, 12], ["oxygen", 1, 16]], ["carbon dioxide", "CO₂", ["carbon", 1, 12], ["oxygen", 2, 16]],
  ["water", "H₂O", ["hydrogen", 2, 1], ["oxygen", 1, 16]], ["ammonia", "NH₃", ["nitrogen", 1, 14], ["hydrogen", 3, 1]],
  ["methane, the gas in a stove", "CH₄", ["carbon", 1, 12], ["hydrogen", 4, 1]], ["sulfur dioxide", "SO₂", ["sulfur", 1, 32], ["oxygen", 2, 16]],
  ["magnesium oxide", "MgO", ["magnesium", 1, 24], ["oxygen", 1, 16]], ["black copper oxide", "CuO", ["copper", 1, 64], ["oxygen", 1, 16]],
  ["nitrogen dioxide", "NO₂", ["nitrogen", 1, 14], ["oxygen", 2, 16]], ["iron sulfide", "FeS", ["iron", 1, 56], ["sulfur", 1, 32]],
] as const;

const gcd = (a: number, b: number): number => (b < 1e-9 ? a : gcd(b, a % b));
/** The ratio of two amounts in small whole numbers, or null when it takes large ones. */
function plain(a: number, b: number): [number, number] | null {
  for (let n = 1; n <= 40; n++) { const m = (a / b) * n; if (m >= 0.99 && m <= 40 && Math.abs(m - Math.round(m)) < 1e-6) return [Math.round(m), n]; }
  return null;
}

/** How many atoms fit side by side along something thin or short. */
function row(r: Random): Made {
  const [thing, nm, said, metals] = r.pick([["a beaten leaf", 100, "100 nanometers", ["gold", "silver"]], ["a coat on glass", 50, "50 nanometers", ["silver", "gold", "platinum"]], ["a foil", 16000, "0.016 millimeters", ["copper", "lead", "silver"]], ["a wire like a hair", 70000, "0.07 millimeters", ["copper", "silver", "platinum"]], ["a sheet", 1e6, "1 millimeter", ["iron", "copper", "lead"]], ["a plate", 2e6, "2 millimeters", ["iron", "copper", "lead"]], ["a coin", 1.5e6, "1.5 millimeters", ["copper", "silver", "gold"]]] as const);
  const metal = r.pick(metals), size = { iron: 0.25, gold: 0.29, copper: 0.26, lead: 0.35, silver: 0.29, platinum: 0.28 }[metal], given = nm < 1000;
  const n = nm / size, text = (x: number) => (x < 1 ? "Less than one" : `About ${whole(round(x, 3))}`);
  return {
    question: `In ${metal} the atoms sit ${size} nanometers apart. You have ${thing}, made of ${metal} and ${said} thick. How many atoms is that, one behind the other? (A millimeter is 1,000,000 nanometers.)`,
    right: { text: text(n), value: n, why: `There is one atom for every ${size} nanometers, and ${whole(nm)} / ${size} = ${whole(round(n, 3))}.` },
    wrong: [
      { text: text(nm * size), value: nm * size, why: "You multiplied. But the smaller the atoms are, the more of them must fit.", mistake: "wrong-way", work: [`${whole(nm)} × ${size} = ${num(nm * size)}`] },
      { text: text(nm), value: nm, why: `That is the thickness in nanometers. An atom takes only ${size} of a nanometer, so more of them fit.`, mistake: given ? "one-of-two" : "stopped-early", work: [`${whole(nm)} nanometers, one atom for each`] },
      given ? { text: text(nm * 10), value: nm * 10, why: `That would be ten atoms in each nanometer. So close sit only the smallest ones. In ${metal} they are ${size} nanometers apart.`, mistake: "one-of-two", work: [`${whole(nm)} × 10 = ${whole(nm * 10)}`] }
        : { text: text(n / 1000), value: n / 1000, why: "A factor of a thousand got lost on the way from millimeters to nanometers. There are a million nanometers in a millimeter.", mistake: "square-units", work: [`${said} taken as ${whole(nm / 1000)} nanometers`, `${whole(nm / 1000)} / ${size} = ${whole(round(n / 1000, 3))}`] },
    ],
    solution: [given ? "Both numbers are in nanometers already." : `First put both into the same unit: ${said} ${nm === 1e6 ? "is" : "are"} ${whole(nm)} nanometers.`, `Every ${size} nanometers there is one more atom.`, `So there are ${whole(nm)} / ${size} = ${whole(round(n, 3))} of them, one behind the other.`],
    sense: `Three or four atoms take one nanometer, so there must be three to four times as many as ${whole(nm)}.`,
    proof: () => { let at = 0, count = 0; const some = size * Math.max(1, Math.round(n / 5000)); while (at < nm - some / 2) { at += some; count += some / size; } return count; },
  };
}

/** A long thing gets a little longer. How much does each gap between two atoms grow? */
function stretch(r: Random): Made {
  const [thing, meters, mm, how] = r.pick([["steel cable of a crane", r.pick([20, 40, 50]), r.pick([10, 20, 25, 30]), "when it lifts a load"], ["piano wire", r.pick([1, 1.5]), r.pick([2, 3, 4]), "when it is tuned"], ["copper wire", r.pick([2, 4, 5]), r.pick([0.5, 1, 2]), "when a lamp hangs from it"], ["railway rail", r.pick([25, 30, 50]), r.pick([5, 6, 8, 10]), "on a hot day"], ["steel bridge", r.pick([100, 120, 200]), r.pick([40, 50, 60]), "from winter to summer"]] as const);
  const gap = 250, part = mm / (meters * 1000), more = gap * part;
  return {
    question: `A ${thing} is ${meters} m long and gets ${mm} mm longer ${how}. Its atoms sit ${gap} pm apart. (1 pm, a picometer, is a thousandth of a nanometer.) By how much does the distance between two neighbors grow?`,
    right: { value: more, why: `The whole length grows by ${mm} parts in ${num(meters * 1000)}. Every gap grows by the same share: ${gap} × ${mm} / ${num(meters * 1000)} = ${num(more)} pm.` },
    wrong: [
      { value: part, why: "That is the share by which everything grows. Take this share of the distance between two atoms.", mistake: "stopped-early", work: [`${mm} / ${num(meters * 1000)} = ${num(part)}`] },
      { value: (gap * mm) / meters, why: `You compared millimeters with meters. ${meters} m are ${num(meters * 1000)} mm.`, mistake: "square-units", work: [`${gap} × ${mm} / ${meters} = ${num((gap * mm) / meters)}`] },
      { value: gap + more, why: "That is the new distance between two neighbors. The question asks by how much it grew.", mistake: "stopped-early", work: [`${gap} + ${num(more)} = ${num(gap + more, 5)}`] },
    ],
    typed: { unit: "pm", hint: "The atoms themselves do not get longer. Every gap grows by the same share as the whole length." },
    solution: ["The atoms keep their size and nothing slips in between, so all the gaps together must make up the extra length.", `The length grows from ${num(meters * 1000)} mm by ${mm} mm. That is a share of ${mm} / ${num(meters * 1000)} = ${num(part)}.`, `Each gap grows by the same share: ${gap} × ${num(part)} = ${num(more)} pm.`],
    sense: `That is about 1 part in ${num(1 / part, 2)}. ${how.startsWith("when") ? "The atoms hardly leave their resting places, and so the metal springs back when the load is gone." : "So small a change in each gap, and the whole length grows by something you can see."}`,
    // Another way: count the gaps along the length and share the extra length among them.
    proof: () => { const gaps = (meters * 1e12) / gap; return (mm * 1e9) / gaps; },
  };
}

/** Pairs of gas atoms and the distance where they rest, in nanometers. */
const PAIRS = [["neon", 0.31], ["argon", 0.38], ["krypton", 0.4], ["xenon", 0.44]] as const;
/** Where substances boil, in °C, the weakest cling first. */
const BOILS = [["helium", -269], ["neon", -246], ["nitrogen", -196], ["argon", -186], ["oxygen", -183], ["krypton", -153], ["xenon", -108]] as const;

const clingCases = fromCases({
  1: [
    (r) => {
      const pull = r.chance(0.5), [thing, doing] = pull ? r.pick([["steel wire", "is pulled tight"], ["guitar string", "is tuned a little higher"], ["tow rope of steel", "pulls a car"], ["copper rod", "is stretched slightly in a machine"]] as const) : r.pick([["steel block", "is pressed in a vise"], ["stone pillar", "carries a heavy roof"], ["table leg", "carries a full table"], ["glass marble", "is squeezed between two plates"]] as const);
      return {
        question: `A ${thing} ${doing}. What is different about its atoms now?`,
        right: pull ? ["They sit slightly farther apart and pull on each other", "A little beyond their resting distance the pull wins, and all these small pulls together hold against the load."] : ["They sit slightly closer together and push each other away", "Inside their resting distance the push wins, and all these small pushes together hold against the load."],
        wrong: [[`The atoms are ${pull ? "longer and thinner" : "flatter and wider"}, with the same gaps between them`, `The atoms keep their size. What has changed is the distance between them.`, "atoms-like-stuff"], ["Nothing, because the atoms in a solid cannot move", "They shake all the time, and they can be shifted a little. If nothing had changed, nothing would hold against the load.", "still-means-idle"], [pull ? "They sit slightly farther apart and push each other away" : "They sit slightly closer together and pull on each other", pull ? "Then it would get longer by itself. A push comes only when they are too close." : "Then it would shrink by itself. A pull comes only when they are too far apart.", "only-one-force"]],
        solution: [`${pull ? "Pulling makes" : "Pressing makes"} the thing a tiny bit ${pull ? "longer" : "shorter"}.`, `The atoms keep their size, so the gaps between them must have become ${pull ? "larger" : "smaller"}.`, `${pull ? "A little beyond" : "Inside"} the resting distance neighbors ${pull ? "pull on each other" : "push each other away"}. That is what holds against the load.`],
        sense: "Take the load away, and the atoms go back to their resting places. The thing has its old length again.",
        because: `Cut the thing in two in your mind. Something must carry the load across the cut, and the only things that meet there are atoms that ${pull ? "pull" : "push"} on each other.`,
      };
    },
    (r) => {
      const [gas, rest] = r.pick(PAIRS), where = r.pick(["close", "near", "far"] as const), d = round(rest * (where === "close" ? r.pick([0.9, 0.93]) : where === "near" ? r.pick([1.1, 1.2, 1.3]) : r.pick([4, 5])), 2);
      const answers = { close: "They push each other apart", near: "They pull on each other", far: "As good as nothing" };
      const why = { close: `At ${d} they are closer than their resting distance, and there the push wins.`, near: `At ${d} they are a little farther apart than their resting distance, and there the pull wins.`, far: `At ${d} they are several times too far apart. The pull has faded away.` };
      const others = (["close", "near", "far"] as const).filter((w) => w !== where);
      return {
        question: `Two ${gas} atoms, left alone, settle ${num(rest)} nanometers apart. Right now they are ${num(d)} nanometers apart. What do they do to each other?`,
        right: [answers[where], why[where]],
        wrong: others.map((o) => [answers[o], o === "close" ? `The push acts only when they are closer than ${num(rest)}.` : o === "near" ? (where === "close" ? `The pull wins only beyond ${num(rest)}. Closer in, the push is far stronger.` : "The pull reaches only a little way beyond the resting distance. Then it fades.") : `That is true only when they are several times farther apart than ${num(rest)}.`, o === "far" ? "atoms-like-stuff" : "only-one-force"]),
        solution: [`Compare ${num(d)} with the resting distance, ${num(rest)}.`, where === "close" ? "It is less, so the atoms are too close." : where === "near" ? "It is a little more, so the atoms are slightly too far apart." : "It is several times as much, so each atom is far outside the reach of the other.", why[where]],
        sense: "At the resting distance itself, pull and push are equally strong, and the total is zero.",
        because: where === "far" ? "In a gas the atoms are about this far apart and more, and there each one flies straight on as if it were alone." : `If it were otherwise, the atoms would move away from ${num(rest)} when they are disturbed, and they could not settle there.`,
      };
    },
    (r) => {
      const [thing, base] = r.pick([["A vase stands", "shelf"], ["You stand", "floor"], ["A car is parked", "road"], ["A book lies", "table"], ["A statue stands", "stone base"]] as const);
      return {
        question: `${thing} on a ${base}. Gravity pulls down all the time. Seen atom by atom, why does nothing fall through?`,
        right: [`The atoms of the ${base} are pressed together and push back`, "Pressed a little inside their resting distance, they push. They give way just as far as it takes to carry the weight."],
        wrong: [[`The ${base} is solid, so nothing has to happen there`, "Solid is only a word for what the atoms do. Something has to push up against the weight, all the time.", "still-means-idle"], [`The atoms of the ${base} cling to whatever stands on it`, "A pull between the two would hold it down, not up. Against the weight you need a push.", "only-one-force"]],
        solution: [`The weight presses the top atoms of the ${base} together.`, "They are now a tiny bit closer than their resting distance, so they push.", "They give way until all these pushes together are as strong as the weight. Then it rests."],
        sense: "On a mattress you can see how far you sink in. On stone it is the same, only far too little to see.",
        because: `Put on twice the weight, and the ${base} is pressed down twice as far. Sensitive instruments can measure this.`,
      };
    },
  ],
  2: [
    (r) => {
      const [thing, stuff] = r.pick([["cup", "clay"], ["plate", "clay"], ["clay tile", "clay"], ["window pane", "glass"], ["drinking glass", "glass"]] as const);
      return {
        question: `A ${thing} breaks into two pieces that fit perfectly. You press them together, hard, and let go. They fall apart. Atoms that are close pull on each other. So why does it not hold?`,
        right: ["Only at a few spots do the two sides come close enough", "The pull reaches less than a nanometer. The two faces are rough and have dust and moisture on them, so nearly everywhere the gap is far too wide."],
        wrong: [["The atoms at the break have lost their pull", "An atom cannot wear out. If you could bring them close enough again, they would pull just as before.", "atoms-like-stuff"], [`Atoms only push. It was the ${stuff} that held them together`, `The ${stuff} is atoms and nothing else. If they only pushed, the thing would never have held together at all.`, "only-one-force"]],
        solution: ["Neighbors pull on each other only over a tiny distance, less than a nanometer.", "The two faces look as if they fit, but seen close up they are mountains with a film of dust and moisture on them.", "They touch at a few peaks. Everywhere else the gap is thousands of atoms wide, and there is no pull.", "Glue helps because it is liquid at first. It flows into all the gaps, until there are neighbors everywhere."],
        sense: "Really clean and really flat faces do stick together. Two such pieces of glass can become one.",
        because: "In a furnace the same two pieces can be joined without any glue. The heat makes them soft, the gaps close, and the pull was there all along.",
      };
    },
    (r) => {
      const [[a, ta], [b, tb]] = r.pick(BOILS.flatMap((x, i) => BOILS.slice(i + 1).filter((y) => y[1] - x[1] > 9).map((y) => [x, y] as const)));
      return {
        question: `Liquid ${a} boils at ${num(ta)} °C, and liquid ${b} at ${num(tb)} °C. What does that say about how their particles hold on to each other?`,
        right: [`Those of ${b} pull on each other more strongly`, `They stay together in stronger jiggling, up to ${num(tb)} °C. Those of ${a} are shaken apart at ${num(ta)} °C already.`],
        wrong: [[`Those of ${a} only push each other away`, `Then there could be no liquid ${a} at all. A liquid holds together, so they must pull, only more weakly.`, "only-one-force"], [`Those of ${b} are warmer by nature`, "Warm is a word for how fast they move, and that can be anything. What belongs to them is how strongly they cling.", "atoms-like-stuff"], [`Nothing. Every liquid boils when it is heated`, "Every one does, but not at the same temperature. The question is how much jiggling it takes.", "one-of-two"]],
        solution: ["In a liquid the particles hold on to each other. Heating makes them jiggle harder.", "It boils when the jiggling is strong enough to tear them loose in great numbers.", `${capital(b)} needs a higher temperature for that, so its particles hold on more strongly.`],
        sense: "The atoms of iron hold on so strongly that it takes nearly 2,900 °C to boil it.",
        because: `A little below ${num(tb)} °C ${b} is still a liquid, while ${a} has long been a gas. The jiggling is equally strong in both, so it is the hold that differs.`,
      };
    },
  ],
  3: [
    (r) => {
      const what = r.pick(["The steel rails of a railway get longer when they get warm, and so gaps are left between them", "A long bridge of steel gets longer when it gets warm, and so it rests on rollers at one end", "The metal lid of a jam jar gets wider when it gets warm, and so it comes loose under hot water", "The long pipe of a steam plant gets longer when it gets warm, and so it has a bend that can give way"]);
      return {
        question: `${what}. But atoms do not swell. Look at the force between two atoms: a steep push close in, a gentle pull farther out. Why does stronger jiggling make the average distance larger?`,
        right: ["They can swing farther out than in", "Inward the push stops them at once. Outward the pull gives way more easily, so they spend their time farther apart on average."],
        wrong: [["Warm atoms push harder than cold ones", "The force depends on the distance only. What is different is how far the atoms swing.", "atoms-like-stuff"], ["The pull goes away when it gets warm", "Then it would fall apart. The pull is still there and brings them back every time, only from farther out.", "only-one-force"], ["Heat gets in between them and takes up room", "Heat is not a stuff. It is the jiggling itself, and nothing gets in between.", "atoms-like-stuff"]],
        solution: ["Two neighbors swing in and out around their resting distance. Warmer means wider swings.", "On the way in they soon meet the steep push and turn around.", "On the way out the pull is gentler, so they go farther before they turn.", "The middle of the swing moves outward, and with billions of gaps in a row you can see it."],
        sense: "Steel grows by about 1 part in 80,000 for each degree. That is nothing for one gap, but about 1 cm for a bridge of 40 m when it gets 20 degrees warmer.",
        because: "If the force were equally steep on both sides, the swings would be even, and the average would stay where it is, no matter how warm it got.",
      };
    },
    (r) => {
      const thing = r.pick(["guitar string", "thin glass rod", "glass fiber", "piano wire"]);
      return {
        question: `You pull on a ${thing}, harder and harder. It gets a tiny bit longer and holds. Then, all at once, it snaps. Think of the force between neighbors as their distance grows. Why so suddenly?`,
        right: ["Beyond a certain distance the pull between them gets weaker", "Up to there, moving apart brings a stronger pull. After that it brings a weaker one. Nothing stops the neighbors any more, and the gap runs open by itself."],
        wrong: [["The atoms themselves are torn in two", "The break runs between atoms. Tearing an atom apart takes far more than a hand or a machine can do.", "atoms-like-stuff"], ["The pull keeps growing until the atoms are worn out", "Atoms do not tire. And the pull does not keep growing: it is strongest a little beyond the resting distance, and then it fades.", "only-one-force"], ["When it is long enough, the atoms begin to push each other apart", "They push only when they are too close. Here they are too far apart.", "only-one-force"]],
        solution: ["Stretching moves neighbors a little beyond their resting distance. The pull grows, and it holds your hand's force.", "But the pull has a greatest value, a short way beyond the resting distance. For two argon atoms it is only 0.04 nanometers beyond.", "Pull harder than that, and the neighbors move farther apart, where the pull is weaker still.", "So nothing holds any more, and the weakest place opens in a moment."],
        sense: "In real things the break begins at a tiny flaw, where the load is greatest. That is why a scratch makes glass so easy to break.",
        because: "If the pull grew without end, as in a perfect spring, nothing could ever break. It would only get longer.",
      };
    },
    (r) => {
      const [gas] = r.pick(PAIRS);
      return {
        question: `Two ${gas} atoms fly slowly toward each other through empty space, with nothing else near. They pull on each other as soon as they are close. Will they stay together as a pair?`,
        right: ["No. They bounce off and fly apart again", "The pull makes them faster on the way in. This speed is just enough to climb out again after the push has turned them around."],
        wrong: [["Yes, because atoms that are close pull on each other", "They do. But the pull also made them faster, and nothing takes that speed away again.", "only-one-force"], ["Yes, they stop where pull and push balance", "The total force is zero there, but the atoms arrive with speed. They rush through this place, like a ball through the bottom of a valley.", "one-of-two"], ["No, because single atoms only push each other away", "They do pull at first. If they did not, there would be no liquid of them at any temperature.", "only-one-force"]],
        solution: ["Think of a ball that rolls down into a valley. The pull brings the atoms together faster and faster.", "At the bottom, the resting distance, no force acts, but they are at their fastest. They run on, up the steep side, and the push turns them around.", "They come back through the bottom with the same speed, and that carries them up the gentle side and out again."],
        sense: "To become a pair, they must lose some of the speed. A third atom that is hit at the right moment can carry it away. In a thin gas this happens rarely.",
        because: "The energy they came with cannot disappear. A pair at rest would have less of it, and there is nobody around to take the difference.",
      };
    },
  ],
});

/** A ball meets a heavy paddle or wall that moves toward it, or away. The same happens to an atom at a piston. */
function paddle(r: Random, toward: boolean): Made | null {
  const v = r.pick([8, 10, 12, 15, 16, 20, 24, 25, 30]), u = r.pick([2, 3, 4, 5, 6, 8, 10]), out = toward ? v + 2 * u : v - 2 * u;
  if (out < 2 || u / v < 0.15) return null;
  const [ball, wall, it] = r.pick([["A rubber ball", "the flat front of a truck", "truck"], ["A table tennis ball", "a heavy paddle", "paddle"], ["A tennis ball", "a heavy racket", "racket"], ["A small ball in a model of a gas", "a steel piston", "piston"]] as const);
  return {
    question: `${ball} flies at ${v} m/s straight at ${wall}, which ${toward ? "comes toward it" : "draws back from it"} at ${u} m/s. It bounces without any loss. How fast does it fly off?`,
    right: { value: out, why: `Seen from the ${it}, it arrives with ${v} ${toward ? "+" : "−"} ${u} = ${toward ? v + u : v - u} m/s and leaves with the same. For us the ${it}'s own ${u} m/s ${toward ? "come on top" : "still have to be taken away"}: ${out} m/s.` },
    wrong: [
      { value: v, why: `That is right for a wall that stands still. This one moves, and it ${toward ? "gives speed to" : "takes speed from"} everything that hits it.`, mistake: "one-of-two", work: [`It bounces without loss, so still ${v} m/s`] },
      { value: toward ? v + u : v - u, why: `That is the speed as the ${it} sees it. The ${it} is moving as well, so its ${u} m/s count once more.`, mistake: "stopped-early", work: [`${v} ${toward ? "+" : "−"} ${u} = ${toward ? v + u : v - u} m/s`] },
      { value: toward ? v - 2 * u : v + 2 * u, why: `That goes the wrong way. A wall that ${toward ? "comes toward the ball hits it harder" : "draws back gives way"}.`, mistake: "wrong-way", work: [`${v} ${toward ? "−" : "+"} 2 × ${u} = ${toward ? v - 2 * u : v + 2 * u} m/s`] },
    ].filter((w) => w.value > 0),
    typed: { unit: "m/s", hint: `Ride along on the ${it}. How fast does the ball come toward you, and how fast does it leave? Then step off again.` },
    solution: [`Ride along on the ${it}. From there the ball comes in at ${v} ${toward ? "+" : "−"} ${u} = ${toward ? v + u : v - u} m/s.`, "It bounces without loss, so from there it also leaves at that speed.", `Now step off. The ${it} itself moves ${toward ? "the way the ball flies off, so its speed is added" : "away from where the ball goes, so its speed is taken off"}: ${toward ? v + u : v - u} ${toward ? "+" : "−"} ${u} = ${out} m/s.`],
    sense: `The ball is ${toward ? "faster" : "slower"} than before. An atom at a piston that ${toward ? "comes in gains speed in the same way, so the gas gets hot" : "draws back loses speed in the same way, so the gas gets cold"}.`,
    // Another way: let the wall be a stiff spring and follow the bounce in tiny steps.
    proof: () => bounce(v, toward ? u : -u),
  };
}

function thenCool(r: Random): Made {
  const byHand = r.chance(0.5), [share, part] = r.pick([[2, "half"], [3, "a third"], [4, "a quarter"], [5, "a fifth"], [8, "an eighth"], [10, "a tenth"]].slice(0, byHand ? 3 : 6) as [number, string][]), p = r.pick(byHand ? [95, 98, 100, 102] : [95, 98, 100, 102, 200]), t = r.pick([17, 20, 22, 27]), quick = p * share ** 1.4, hot = K(t) * share ** 0.4 - 273, end = p * share;
  const shown = round(quick, 3), hotShown = round(hot, 3), thing = r.pick(byHand ? ["a pump with its hose closed", "a large syringe with a closed tip", "a strong glass tube with a plunger"] : ["a steel cylinder with a piston", "a strong steel tube with a plunger"]);
  return {
    question: `The air in ${thing} is at ${p} kPa and ${t} °C. You press it quickly into ${part} of its space. For a moment it is at ${num(shown)} kPa and ${num(hotShown)} °C. You hold the piston where it is and wait until the air is at ${t} °C again. What is the pressure then?`,
    right: { value: end, why: `At the old temperature only the crowding is left. ${capital(times(share))} as many molecules in each bit of space make ${times(share)} the pressure: ${num(end)} kPa.` },
    wrong: [
      { value: shown, why: "The space has not changed since, that is true. But the air has cooled, and slower molecules hit less hard.", mistake: "one-of-two", work: [`The piston does not move, so still ${num(shown)} kPa`] },
      { value: p, why: "The temperature is back where it was. But the molecules are still crowded into less space.", mistake: "one-of-two", work: [`Back to ${t} °C, so back to ${p} kPa`] },
      { value: (shown * t) / hotShown, why: "You compared the Celsius numbers. Turn them into kelvins first.", mistake: "celsius-ratio", work: [`${num(shown)} × ${t} / ${num(hotShown)} = ${num((shown * t) / hotShown)} kPa`] },
    ],
    typed: { unit: "kPa", hint: "Compare the beginning with the end, and forget what happened in between. Which of the two dials, crowding or warmth, is different?" },
    solution: ["The quick squeeze did two things: it crowded the molecules, and it made them faster. Both raise the pressure.", `While you wait, the extra energy leaks away through the wall. At ${t} °C the molecules are as fast as in the beginning.`, `What is left is the crowding. The same molecules are in ${part} of the space, so there are ${times(share)} as many in each bit of it.`, `So the pressure is ${times(share)} the first one: ${p} × ${share} = ${num(end)} kPa.`],
    sense: `It falls from ${num(shown)} to ${num(end)} kPa. That is just where a slow squeeze would have brought you.`,
    // Another way: start from the hot moment and cool it down in kelvins, molecules counted.
    proof: () => push(crowd(quick, hot + 273), K(t)),
  };
}

const squeezeCases = fromCases({
  1: [
    (r) => {
      const thing = r.pick(["A fire piston is a tube with a plunger. You slam the plunger in, and a bit of dry tinder at the bottom catches fire", "In a diesel engine a piston squeezes air to a twentieth of its space, and the fuel that is sprayed in burns at once, without a spark", "You pump up a bicycle tire quickly, and the far end of the pump gets hot", "A cylinder of air is closed by a piston. A hammer blow drives the piston in, and a thermometer inside jumps up"]);
      return {
        question: `${thing}. Where does the heat come from?`,
        right: ["From the piston, which sends the molecules back faster", "It comes toward them, so every molecule that hits it gains speed. Faster molecules are what we call hotter air."],
        wrong: [["From the piston, which rubs along the wall", "That gives a little heat, all along the wall. But the air itself gets hot, right where it is squeezed, even if the piston is well oiled.", "from-outside"], ["From the air, which held it the way a sponge holds water", "Heat is not a liquid that sits in the air. It is the motion of the molecules, and the piston adds to it.", "atoms-like-stuff"]],
        solution: ["The piston moves toward the molecules. Each one that hits it bounces back faster than it came, like a ball from a paddle that swings toward it.", "They pass the extra speed on to the others. The motion of all of them gets stronger, and that is a higher temperature.", "It has to go quickly, or the extra energy leaks out through the wall."],
        sense: "Squeezed to a twentieth of its space, air gets hotter than 600 °C. Fuel catches fire long before that.",
        because: "You have to work to drive the piston in. That energy is not in the piston afterward, for it stands still again. So it must be in the air.",
      };
    },
    (r) => {
      const [thing, who] = r.pick([["Hot gas in the cylinder of a car engine drives the piston down", "gas"], ["Compressed air in a toy gun shoots out a cork", "air"], ["Steam pushes the piston of an old locomotive", "steam"], ["Compressed air quickly lifts a car on the lift of a workshop", "air"]] as const);
      return {
        question: `${thing}. No heat goes in or out during this short time. What happens to the temperature of the ${who}?`,
        right: ["It falls, because its molecules bounce back slower", "The wall they hit is moving away. What it gains in energy, the molecules lose."],
        wrong: [["It stays the same, because no heat went in or out", "Heat is only one way to change the energy of a gas. Pushing something away costs energy too.", "one-of-two"], ["It rises, because moving parts rub and make heat", "Rubbing makes a little heat in the parts. The gas itself does the pushing, and that costs it energy.", "from-outside"]],
        solution: [`The ${who} pushes something away. That takes energy.`, "No heat comes in from outside, so the energy can come only from the motion of its own molecules.", "They bounce back slower from a wall that moves away. The gas gets colder."],
        sense: "In tools that run on compressed air, the outlet can get so cold that ice forms on it.",
        because: `Run the film backward. Then something presses into the ${who} and makes it hotter. So forward it must get colder.`,
      };
    },
  ],
  2: [
    (r) => {
      const [wind, land] = r.pick([["the foehn", "the Alps"], ["the chinook", "the Rocky Mountains"], ["the zonda", "the Andes"]] as const);
      return {
        question: `Some days a dry wind, ${wind}, falls from the snowy tops of ${land} into the valleys. It arrives warm and can melt the snow in a day. How can air from the snow be warm?`,
        right: ["It is squeezed by the pressure lower down", "The air around it presses it together, and squeezed air gets warmer: about 1 °C for every 100 m."],
        wrong: [["It rubs against the slopes on its way down", "Air slides over the ground without much rubbing, and only its lowest part. The whole wind gets warm, also the part high above the slope.", "from-outside"], ["It is warmed by the sunny rocks that it passes", "The wind blows just as warm at night, and over snow.", "from-outside"]],
        solution: ["High up the air around is thin. Down in the valley much more air lies on top, so the pressure is higher.", "Air that falls is squeezed by the air around it. That works like a piston from all sides.", "It happens fast enough that little heat gets out, so the air gets warmer the farther it falls."],
        sense: "From 2,500 m down to 500 m it warms by about 20 °C. So air at −5 °C at the top arrives with about 15 °C.",
        because: "Air that rises over the other side of the same mountains gets colder and drops its rain there. What happens on the way up runs backward on the way down.",
      };
    },
    (r) => {
      const drink = r.pick(["cola", "lemonade", "sparkling water", "beer"]);
      return {
        question: `You open a cold bottle of ${drink}. It hisses, and for a moment a little cloud of mist hangs in the neck. Where does it come from?`,
        right: ["Water vapor that was in the neck turns into drops", "The gas in the neck pushes its way out, and that costs it energy. For a moment it is so cold that the water molecules in it stick together."],
        wrong: [["Cold air from the room falls into the neck", "The room is warmer than the bottle. And nothing falls in while the gas rushes out.", "from-outside"], ["The low pressure pulls fine drops out of the drink", "Low pressure cannot pull. And the mist is there even when the drink is far below the neck.", "suction"]],
        solution: ["In the closed bottle the gas above the drink is under high pressure, and there is water vapor in it.", "When you open it, this gas swells and pushes the air above it away. It has to pay for that with its own motion, and it gets colder.", "In cold gas water molecules stick when they meet. They form drops, too small to fall: a tiny cloud."],
        sense: "After a second the room has warmed it up, and the cloud is gone. A real cloud is the same thing, made by rising air.",
        because: "Open a bottle that has gone flat. There is no pressure, so nothing swells, and no mist appears, though the bottle is just as cold.",
      };
    },
  ],
  3: [
    (r) => {
      const [gas, other] = r.pick([["Compressed air", "an empty one of the same size"], ["Argon", "an empty tank twice as large"], ["Helium", "an empty tank next to it"]] as const);
      return {
        question: `${gas} is in one tank, and ${other} is joined to it by a closed valve. No air is in the second tank, and no heat gets in or out. You open the valve, and the gas fills both. When all is quiet again, how warm is the gas, compared with before?`,
        right: ["About as warm as before, for it had nothing to push away", "It swelled, but into empty space. No wall drew back, so in total the molecules lost no speed."],
        wrong: [["Much colder, because a gas that swells gets colder", "It gets colder when it pushes something away. Here there is nothing in the second tank that it could push.", "one-of-two"], ["Warmer, because the gas rushes through the valve and rubs", "The rush does turn into jiggling again. But that energy came from the jiggling in the first place, so nothing is gained.", "from-outside"]],
        solution: ["Swelling alone does not cool a gas. What costs energy is pushing something away.", "The second tank is empty, and its walls stand still. Molecules that fly over find more room, and they bounce off walls that do not move.", "No energy leaves the gas, so in the end the motion is as strong as before. Only the pressure is lower."],
        sense: "In a real gas the molecules pull on each other a little. Moving apart slows them slightly, so it gets a tiny bit colder. In helium the change can hardly be found at all.",
        because: "Add up the energy. No heat went in or out, and no piston moved. So the energy of the molecules is the same as before, and with it the temperature.",
      };
    },
    (r) => {
      const [tank, minutes] = r.pick([["a diver's tank", 10], ["a steel bottle of nitrogen", 30], ["the air tank of a truck", 20]] as const);
      return {
        question: `You let gas out of ${tank} quickly and shut the valve. The gauge shows a certain pressure. You touch nothing. ${minutes} minutes later the gauge shows clearly more. Where does the extra pressure come from?`,
        right: ["The cold gas that is left is warmed by the room", "It got cold while it pushed the rest out. Now the number of molecules stays the same, but they get faster, so they hit harder and more often."],
        wrong: [["Some gas has come back in through the valve", "The valve is shut, and outside the pressure is far lower. Nothing could get in.", "matter-vanishes"], ["The gas keeps swelling until it fills the tank", "A gas fills its tank in a moment. And spreading out would not raise the pressure.", "one-of-two"]],
        solution: ["While gas streams out, the rest swells and pushes it. That costs energy, so what stays in the tank gets cold.", "Now the valve is shut. The number of molecules and the space are fixed.", "The warm room heats the cold gas through the metal. The pressure goes with the temperature in kelvins, so it rises until the gas is as warm as the room."],
        sense: "From −20 °C back to 20 °C the pressure rises by about 16 percent. You can see that on a gauge.",
        because: "Do the same very slowly, so that the gas stays at the temperature of the room all the time. Then the gauge does not move after you shut the valve.",
      };
    },
    {
      question: "A piston creeps into a cylinder of air. It goes so slowly that each molecule gains hardly any speed when it hits the piston. In the end the air has half the space and is no warmer than the room. Did the piston give the molecules any energy?",
      right: ["Yes, and all of it leaked out into the room", "Each hit adds very little, but there are very many more hits on the long way in. The metal passes the energy on to the room."],
      wrong: [["No, a slow piston does not speed up the molecules", "Each hit does give a little. And a slow piston is hit many more times before it arrives.", "one-of-two"], ["No, or the air would be warmer now", "The temperature tells what is left in the air. It does not tell what went through it.", "still-means-idle"]],
      solution: ["The air pushes back on the piston all the way. So whoever moves it must work, slowly or not.", "A molecule gains only twice the speed of the piston at each hit. That is tiny here. But the way takes much longer, so there are many more hits, and the sum does not become small.", "The air has all the time in the world to pass this energy on through the metal. So it leaves as fast as it comes, and the air stays at the temperature of the room."],
      sense: "It is like a leaking bucket under a dripping tap. The level stands still, and yet a lot of water runs through.",
      because: "Wrap the cylinder in thick wool that lets no heat out. Now the air gets hot even with a slow piston, so the energy must have been going in all along.",
    },
    (r) => {
      const [cold, warm] = r.pick([[0.5, 1], [0.6, 1]] as const);
      return {
        question: `Dry air that rises cools by ${warm} °C for every 100 m. Inside a cloud, where drops are forming all the time, rising air cools by only about ${cold} °C for every 100 m. Why less?`,
        right: ["Vapor that turns into drops gives out heat", "It is evaporation run backward. A molecule that falls into a drop is pulled in, and it brings energy with it. That makes up for a part of the cooling."],
        wrong: [["In a cloud the air does not swell as much", "The pressure around it falls in the same way as outside the cloud, so it swells just as much and pushes just as much.", "one-of-two"], ["The drops shield the air from the cold of the sky", "Cold does not come in from the sky. The air cools because it pushes other air away.", "from-outside"], ["Warm air is sucked into the cloud from below", "Nothing sucks. And air that comes from below has cooled on its way in the same manner.", "suction"]],
        solution: ["Two things happen at once. The rising air swells and pays for it with its motion. That cools it by 1 °C for every 100 m.", "At the same time vapor turns into drops. A molecule that joins a drop is pulled in by the others and arrives fast. That warms the air around it.", `The second makes up for a part of the first, and about ${cold} °C for every 100 m is left.`],
        sense: "So a rising cloud can stay warmer than the air around it. Warm air is lighter, and it rises even more. That is how thunderclouds grow to 10 km.",
        because: "Steam that turns to water on your hand burns it. The same heat is set free in a cloud, only spread out over a lot of air.",
      };
    },
  ],
});

/** Four things that happen. Which one makes a new substance, or which one does not? */
function whichChange(r: Random): Made {
  const chemical = r.chance(0.6), [[thing, what]] = r.some(chemical ? REACTIONS : REARRANGED, 1), others = r.some(chemical ? REARRANGED : REACTIONS, r.pick([2, 3]));
  return {
    question: chemical ? `Only one of these is a chemical reaction. Which one?` : `In only one of these do the molecules stay whole, so that no new substance is made. Which one?`,
    right: { text: thing, value: thing, why: `Here ${what}. ${chemical ? "Atoms get new partners, and a new substance is made." : "Each molecule is still what it was."}` },
    wrong: others.map(([text, how]) => ({ text, value: text, why: `Here ${how}. ${chemical ? "The molecules are the same ones as before." : "So atoms have changed partners, and something new is made."}`, mistake: "judged-by-looks" })),
    solution: ["Do not ask how different it looks. Ask whether the molecules afterward are the same ones.", `${thing}: ${what}. ${chemical ? "The atoms have new partners." : "Nothing has come apart, and nothing new was joined."}`, `In the others ${chemical ? "the molecules only move, spread out or line up." : "atoms let go of each other and join with new ones."}`],
    sense: chemical ? "You cannot get the old stuff back by cooling, warming or drying." : "It can be turned back by cooling, warming or drying alone.",
    proof: `${chemical ? "Test what is there afterward. It smells, tastes, melts and burns in another way than before, so it must be made of other molecules." : "Smell, taste and boiling point of the stuff are the same as before, once it is brought back into its first form."}`,
  };
}

/** How much room water needs when it freezes. */
function iceRoom(r: Random): Made {
  const ml = r.pick([200, 250, 330, 400, 500, 600, 700, 750, 800]), extra = 0.09 * ml, back = r.chance(0.35), who = r.pick(PEOPLE);
  if (back) {
    const ice = round(ml * 1.09, 4);
    return {
      question: `${who} finds a block of ice that takes up ${num(ice, 4)} milliliters. When water freezes, it needs 9% more room. How many milliliters of water will the block make when it melts?`,
      right: { value: ml, why: `The ice takes 1.09 times the room of the water, so ${num(ice, 4)} / 1.09 = ${ml} milliliters.` },
      wrong: [
        { value: ice * 1.09, why: "You made it grow once more. Melting goes the other way: the water takes less room than the ice.", mistake: "wrong-way", work: [`${num(ice, 4)} × 1.09 = ${num(ice * 1.09)}`] },
        { value: ice - ml, why: "That is only what it shrinks by. The question asks how much water there is.", mistake: "stopped-early", work: [`${num(ice, 4)} − ${ml} = ${num(ice - ml)}`] },
        { value: ice, why: "The molecules are the same, that is true. But when the open rings break, the holes in them fill up.", mistake: "one-of-two", work: [`The same water, so still ${num(ice, 4)}`] },
      ],
      typed: { unit: "milliliters", hint: "Water needs 9% more room when it freezes. So the ice is 1.09 times as large as the water was." },
      solution: ["In ice the molecules stand in open rings with holes in the middle. When it melts, the rings break and the holes fill up.", "The water became 1.09 times as large when it froze. So the ice is 1.09 times the water.", `Go back: ${num(ice, 4)} / 1.09 = ${ml} milliliters.`],
      sense: `Less than ${num(ice, 4)}, as it must be. The weight is the same before and after.`,
      proof: () => solve((w) => w + 0.09 * w - ice, 1, 5000),
    };
  }
  const what = r.pick(["pours", "measures"] as const), box = r.pick(["a plastic box", "a jar", "an ice bag", "a bottle"]);
  return {
    question: `${who} ${what} ${ml} milliliters of water into ${box} and puts it into the freezer. Freezing water needs 9% more room. How much room does the ice take up, in milliliters?`,
    right: { value: ml + extra, why: `9% of ${ml} is ${num(extra)}, and ${ml} + ${num(extra)} = ${num(ml + extra)}.` },
    wrong: [
      { value: extra, why: `That is the extra room alone. The ${ml} milliliters were there already.`, mistake: "stopped-early", work: [`0.09 × ${ml} = ${num(extra)}`] },
      { value: ml - extra, why: "Water is the odd one. It gets larger when it freezes, because its molecules lock into open rings.", mistake: "wrong-way", work: [`${ml} − ${num(extra)} = ${num(ml - extra)}`] },
      { value: ml, why: "The number of molecules stays the same, that is true. But in ice they stand in rings with holes in the middle, and the holes need room too.", mistake: "one-of-two", work: [`The same water, so still ${ml}`] },
    ],
    typed: { unit: "milliliters", hint: "Find 9% of the water. Does the ice need more room or less?" },
    solution: ["When water freezes, its molecules lock into rings with empty space in the middle. The same molecules need more room.", `9% of ${ml} is 0.09 × ${ml} = ${num(extra)} milliliters.`, `So the ice takes up ${ml} + ${num(extra)} = ${num(ml + extra)} milliliters.`],
    sense: "When something is full to the rim, the ice breaks it or lifts the lid. Always leave a tenth of the space free.",
    // Another way: freeze it in a thousand small portions.
    proof: () => { let all = 0; for (let i = 0; i < 1000; i++) all += (ml / 1000) * 1.09; return all; },
  };
}

const changeCases = fromCases({
  1: [
    (r) => {
      const [story, stuff, made] = r.pick([["A pan of alcohol boils in a laboratory", "alcohol", "carbon and hydrogen"], ["A lump of dry ice, which is frozen carbon dioxide, gets smaller and smoke seems to pour from it", "carbon dioxide", "carbon and oxygen"], ["Liquid nitrogen boils in an open cup", "nitrogen", "single atoms that burn"], ["Water boils in a glass kettle, and has done so for a quarter of an hour", "water", "hydrogen and oxygen"]] as const);
      return {
        question: `${story}. What is the gas that comes off?`,
        right: [`The same ${stuff} molecules, now flying freely`, "The warmth only frees the molecules from each other. Each of them stays whole."],
        wrong: [[`${capital(made)}, because heat breaks the molecules`, "To break the molecules takes many times more energy than to part them from each other. A stove or a warm room cannot do that.", "judged-by-looks"], ["Air that was hidden in it", `There may have been a little air in it at first. But in the end the whole stuff turns into gas, far more than any air it could hold.`, "must-be-air"]],
        solution: ["To make a gas, the molecules only have to let go of each other.", "The atoms inside a molecule hold on far more strongly, and this warmth is not enough to part them.", `So the gas is ${stuff}, molecule by molecule.`],
        sense: `Catch the gas and cool it enough, and you have the ${stuff} back.`,
        because: "Weigh what is lost from the vessel and what you catch and cool again. It is the same stuff and the same weight.",
      };
    },
    (r) => {
      const [story, thing] = r.pick([["Water has got into a crack in a mountain rock", "rock"], ["Water has soaked into a clay pot in the garden", "pot"], ["Rain has run into small cracks in a road", "road"], ["Water was left in a garden pipe", "pipe"]] as const);
      return {
        question: `${story}. After a freezing night the ${thing} has split. What did the splitting?`,
        right: ["The water molecules locked into open rings", "Such rings need more room. Ice takes about 9% more room than the water it was made of, and it pushes with enormous force when there is none."],
        wrong: [["Each water molecule got larger in the cold", "A molecule keeps its size. In ice they stand differently, with holes between them.", "atoms-like-stuff"], ["The cold drew air in, and the air swelled", "Air shrinks in the cold. And it can go out the way it came.", "must-be-air"], ["Ice is heavier than water and presses harder", "It weighs just as much, for no molecule was added. It only takes up more room.", "judged-by-looks"]],
        solution: ["In liquid water the molecules lie close, in no fixed order.", "In ice each one holds four neighbors, and together they build six-sided rings with a hole in the middle.", "The same molecules now need about 9% more room. If there is none, they make it."],
        sense: "Frost breaks mountains in this way, a little every winter.",
        because: "Put oil there instead. It shrinks when it gets cold and stiff, as most things do, and nothing splits.",
      };
    },
    (r) => {
      const [thing, wet] = r.pick([["You breathe on a cold mirror, and it gets foggy", "breath"], ["A bottle from the refrigerator stands on the table, and soon it is wet on the outside", "air of the room"], ["In the morning the grass is wet, though it has not rained", "night air"], ["Your glasses fog up when you come in from the cold", "air of the room"]] as const);
      return {
        question: `${thing}. Where does this water come from?`,
        right: [`It was in the ${wet} as single molecules`, "At the cold surface they are too slow to bounce off again, and they stick together."],
        wrong: [["The cold has turned a part of the air into water", "Air is made of other molecules, nitrogen and oxygen. They do not turn into water.", "judged-by-looks"], ["The cold surface makes new water by itself", "Atoms are not made by cold. The molecules must have been there before.", "matter-vanishes"]],
        solution: [`In the ${wet} there are always some water molecules, flying alone. You cannot see them.`, "At a cold surface they lose speed. Slow molecules stick to each other when they meet.", "So they gather into drops. The molecules are the same as before, only their arrangement is new."],
        sense: "Warm the surface with a hair dryer, and the same molecules fly off again.",
        because: "In very dry air, as in a desert or a heated room in deep winter, a cold bottle stays dry. It is just as cold there, but the water molecules are missing.",
      };
    },
  ],
  2: [
    (r) => {
      const thing = r.pick(["candle wax", "chocolate", "lead", "coconut oil"]);
      return {
        question: `Fill one cup with melted ${thing} and one with water, both exactly to the rim, and let both get hard. The ${thing} ends up with a dip in the middle, the ice with a hill. What makes the difference?`,
        right: [`Ice locks into open rings, while ${thing} packs closer`, `In ${thing} the particles settle closer together. In ice each molecule holds four neighbors at a distance that leaves holes.`],
        wrong: [["Water draws in air while it freezes", "No air is needed. Water that was boiled first, so that it has no air in it, makes a hill too.", "must-be-air"], [`Some of the ${thing} got lost while it cooled`, "Weigh it. It is as heavy as before, and only takes up less room.", "matter-vanishes"], ["Water molecules grow in the cold, and the others shrink", "No molecule changes its size. It is the gaps between them that get larger or smaller.", "atoms-like-stuff"]],
        solution: ["In both cups the number of particles stays the same. Only the way they are packed can change the space.", `In ${thing}, as in most stuff, the particles come to lie closer when they stop moving about. It shrinks.`, "Water is an odd one. Its molecules hold on in rings with a hole in the middle, and that pattern needs 9% more room."],
        sense: "That is why ice floats, while a piece of hard wax sinks in melted wax.",
        because: `Put a piece of each into its own liquid. The ice floats, the hard ${thing} sinks. So ice is the thinner one, and the other is the denser one.`,
      };
    },
    (r) => {
      const [thing, half, spread] = r.pick([["A candle", "short stump", "The wax only melted and ran down"], ["A log in the fireplace", "handful of ash", "The wood only fell to dust"], ["The gas in a camping bottle", "nearly empty bottle", "The gas only spread out in the air"], ["The oil in a lamp", "nearly empty lamp", "The oil only soaked into the wick"]] as const);
      return {
        question: `${thing} has burned for a while, and only a ${half} is left. Where have the missing atoms gone?`,
        right: ["Into the air, joined with oxygen as invisible gases", "They are in carbon dioxide and water vapor now. Every atom is still there, only with new partners, and as a gas you cannot see it."],
        wrong: [["Into heat and light, as the fuel was used up", "Heat and light are energy, set free when the atoms change partners. The atoms themselves are all still there.", "matter-vanishes"], [`They have not changed at all. ${spread}`, "A little of it may do that. But most of it went through the flame, and what came out is a new substance. It does not even burn any more.", "judged-by-looks"]],
        solution: ["The stuff is made mostly of carbon and hydrogen.", "In the flame these atoms part and join with oxygen from the air.", "That makes carbon dioxide and water, both as invisible gases. They drift away, and with them all the missing atoms."],
        sense: "Hold a cold spoon high over a candle flame for a moment, and it fogs up. That is the water.",
        because: "Catch all the gases and weigh them. They weigh even more than the stuff that burned, because the oxygen is in them too.",
      };
    },
    (r) => {
      const [stuff, liquid] = r.pick([["sugar", "tea"], ["sugar", "water"], ["honey", "warm milk"]] as const), g = r.pick([10, 15, 20, 25]), w = r.pick([200, 250, 300]);
      return {
        question: `You stir ${g} g of ${stuff} into ${w} g of ${liquid} until nothing of it can be seen. What does the cup hold now, by weight, and what has become of the ${stuff}?`,
        right: [`${w + g} g, and its molecules are spread out whole`, "They only let go of each other. None of them is lost, and none is changed."],
        wrong: [[`${w} g, because what has dissolved weighs nothing`, "What you cannot see still weighs something. You put it in, and it did not get out.", "matter-vanishes"], [`${w + g} g, and it has turned into a new substance`, "The weight is right. But it is still the same stuff. You can taste it, and it comes back when the liquid dries up.", "judged-by-looks"]],
        solution: [`The liquid pulls the molecules of the ${stuff} loose from each other, one by one.`, "They drift about singly, too small to see. Each one is whole.", `All ${w} g and all ${g} g are still in the cup: ${w + g} g.`],
        sense: "Your tongue finds them at once, though your eyes do not.",
        because: `Put the cup on a kitchen scale before you stir. The reading does not move while the ${stuff} disappears.`,
      };
    },
  ],
  3: [
    (r) => {
      const [thing, metal] = r.pick([["A tuft of steel wool hangs on a scale", "iron"], ["A coil of magnesium lies in a small covered pot on a scale", "magnesium"], ["A thin copper sheet hangs on a scale", "copper"]] as const);
      return {
        question: `${thing}. It is heated in air until it has burned or turned dark. The scale now shows more than before. How can something get heavier by burning?`,
        right: [`Oxygen atoms from the air have joined the ${metal}`, "A log loses weight because what it turns into flies off as a gas. Here the new substance stays on the scale."],
        wrong: [["The heat has weight, and it has gone in", "Heat is motion of the atoms. If you let the thing cool, the extra weight is still there.", "atoms-like-stuff"], ["It cannot. Burning always makes things lighter", "It makes things lighter when the new substance is a gas and drifts away. The atoms are not lost there either.", "matter-vanishes"], [`The ${metal} atoms have swelled in the heat`, "Atoms keep their size. And a larger thing does not weigh more just because it is larger.", "atoms-like-stuff"]],
        solution: ["To burn or to turn dark means to join with oxygen.", `The oxygen atoms come from the air and settle among the ${metal} atoms. The new substance is solid, so it stays.`, `The scale shows the ${metal} and the oxygen together.`],
        sense: metal === "iron" ? "The most common rust holds 3 oxygen atoms for every 2 of iron. That makes it 43% heavier than the iron alone." : metal === "magnesium" ? "Each magnesium atom of 24 takes one oxygen of 16. So 24 g become 40 g." : "Each copper atom of 64 takes one oxygen of 16. If all of it turned black, 64 g would become 80 g.",
        because: "Do it in a closed glass vessel and weigh everything together. The reading does not change at all, so whatever the metal gained, the air has lost.",
      };
    },
    (r) => {
      const [where, vessel] = r.pick([["in a glass of water, filled to the rim", "glass"], ["in a full bathtub", "tub"], ["in a bucket of water, full to the brim", "bucket"]] as const);
      return {
        question: `A large piece of ice floats ${where}. A part of it stands out above the water. What happens to the level when the ice melts?`,
        right: ["It stays exactly where it was", "The melted ice fits exactly into the hole that the ice had made in the water."],
        wrong: [[`It rises, and the ${vessel} runs over`, "The ice does add water. But it also held a place in the water before, and that place becomes free.", "one-of-two"], ["It falls, because water needs less room than ice", "It does need less room. But that is made up for by the part that stood out above the water.", "one-of-two"]],
        solution: ["Floating ice sinks in until it has pushed away as much water as it weighs itself.", "When it melts, it is still the same molecules with the same weight, but now as water.", "Water of that weight takes up just the room of the water that was pushed away. So it fills the hole exactly, and the level stays."],
        sense: "Ice that floats on the sea hardly raises it when it melts. Ice that lies on land does, because it held no place in the water before.",
        because: "Take 109 milliliters of ice, made of 100 g of water. It pushes away 100 g of water, which is 100 milliliters, and 9 stand out. Melted, it is 100 milliliters again.",
      };
    },
    (r) => {
      const [one, other, how] = r.pick([["a diamond", "the soft black graphite of a pencil", "In a diamond each carbon atom holds four others in all directions. In graphite they form flat sheets that slip off each other."], ["the stuff that smells of spearmint", "the stuff that smells of caraway", "The two kinds of molecules have the same atoms joined in the same order, but one is the mirror image of the other."], ["table sugar", "milk sugar", "Both molecules have 12 carbons, 22 hydrogens and 11 oxygens, joined in a different way."]] as const);
      return {
        question: `Take ${one} and ${other}. A chemist takes both apart and finds the same kinds of atoms in the same proportions. How can they be so different?`,
        right: ["The atoms are arranged differently", how],
        wrong: [["The chemist must have missed another kind of atom", "It has been tested with great care, and there is none. The list of atoms is only half of the story.", "one-of-two"], ["The atoms in one of them are of a harder or stronger sort", "A carbon atom is a carbon atom. Hardness, taste and smell come from the way the atoms stand together.", "atoms-like-stuff"]],
        solution: ["To know a substance you need two things: which atoms there are, and how they are joined.", how, "Everything we notice, such as hardness, taste or smell, depends on the shape that the atoms make together."],
        sense: "With the same letters you can write \"listen\" or \"silent\".",
        because: "Burn equal weights of the two, and you get the same gases in the same amounts. So the list of atoms cannot be what makes the difference.",
      };
    },
  ],
});

/** Water leaves a wet surface at a fixed rate and comes back in step with the dampness of the air. In grams an hour, as such things really dry. */
function dampAir(r: Random): Made {
  const [what, rates] = r.pick([["a wet towel", [200, 240, 300, 400]], ["a damp shirt", [120, 150, 180]], ["a puddle", [150, 250, 500]], ["a wet kitchen floor", [800, 1200, 2000]], ["an open bowl of water", [10, 15, 20]]] as const), rate = r.pick(rates), damp = r.pick([20, 25, 30, 40, 50, 60, 70, 75, 80, 90]), back = (rate * damp) / 100, net = rate - back, askBack = r.chance(0.3);
  return {
    question: `In perfectly dry air nothing comes back, and ${what} loses ${num(rate)} g of water in an hour. In air that is completely full of vapor just as much would come back as leaves. Today it is just as warm, and the air holds ${damp}% of what it can hold. How many grams ${askBack ? "come back" : "does it lose in total"} in an hour?`,
    right: { value: askBack ? back : net, why: `The return goes with how crowded the air is: ${damp}% of ${num(rate)} is ${num(back)} g.${askBack ? "" : ` So ${num(rate)} − ${num(back)} = ${num(net)} g are lost.`}` },
    wrong: [
      { value: askBack ? net : back, why: askBack ? "That is what is lost in total. The question asks how much comes back." : "That is how much comes back. The loss is what leaves less what returns.", mistake: "stopped-early", work: [askBack ? `${num(rate)} − ${num(back)} = ${num(net)} g` : `${damp}% of ${num(rate)} = ${num(back)} g`] },
      { value: rate, why: askBack ? "So much would come back only if the air were full." : "That counts only what leaves. The air is damp, so a part of it comes back.", mistake: "one-of-two", work: [askBack ? `As much as leaves: ${num(rate)} g` : `${num(rate)} g leave, so ${num(rate)} g are lost`] },
      { value: rate + back, why: "What comes back does not add to the loss. It makes up for a part of it.", mistake: "wrong-way", work: [`${num(rate)} + ${num(back)} = ${num(rate + back)} g`] },
    ],
    typed: { unit: "g", hint: "How much leaves depends on the warmth of the water. How much comes back depends on how much vapor is in the air already." },
    solution: [`Leaving: ${num(rate)} g in every hour. The vapor in the air has no say in this, for a molecule that breaks loose knows nothing of the others above.`, `Coming back: at 100% it would be ${num(rate)} g as well. With ${damp}% as many molecules in the air, ${damp}% as many hit the water and stick: ${num(back)} g.`, askBack ? `So ${num(back)} g come back in every hour, and the other ${num(net)} g are lost.` : `In total it loses ${num(rate)} − ${num(back)} = ${num(net)} g in every hour.`],
    sense: "At 100% the two flows would be equal, and nothing would ever dry.",
    // Another way: follow a hundred that leave, and count one by one which of them have a partner coming back.
    proof: () => { let lost = 0; for (let i = 0; i < 100; i++) if (i >= damp) lost += rate / 100; return askBack ? rate - lost : lost; },
  };
}

function dryingTime(r: Random): Made | null {
  const a = r.pick([20, 25, 30, 40, 50, 60]), b = r.pick([60, 70, 75, 80, 85, 90, 95]), hours = r.pick([1, 1.5, 2, 3, 4]), end = (hours * (100 - a)) / (100 - b), thing = r.pick(["A towel", "A shirt", "A pair of jeans", "A painted wall", "A bed sheet"]);
  if (b - a < 15 || end > 60) return null;
  return {
    question: `${thing} dries in ${hours} ${hours === 1 ? "hour" : "hours"} when the air holds ${a}% of the vapor it can hold. How many hours does it take in equally warm air that is ${b}% full?`,
    right: { value: end, why: `Of 100 molecules that leave, ${a} come back in the dry air and ${b} in the damp air. So ${100 - a} are lost in one case and only ${100 - b} in the other. It takes ${100 - a} / ${100 - b} = ${num((100 - a) / (100 - b))} times as long.` },
    wrong: [
      { value: (hours * b) / a, why: "You compared how damp the air is. What dries it is the difference between leaving and coming back.", mistake: "one-of-two", work: [`${hours} × ${b} / ${a} = ${many((hours * b) / a, "hour")}`] },
      { value: (hours * (100 - b)) / (100 - a), why: "The fraction is turned over. In damp air it must take longer.", mistake: "wrong-way", work: [`${hours} × ${100 - b} / ${100 - a} = ${many((hours * (100 - b)) / (100 - a), "hour")}`] },
      { value: hours, why: "Just as many molecules leave in both cases, that is true. But in damp air many more of them come back.", mistake: "one-of-two", work: [`Equally warm, so still ${hours} ${hours === 1 ? "hour" : "hours"}`] },
      { value: (100 - a) / (100 - b), why: `That is how many times as long it takes. In the dry air it took ${hours} ${hours === 1 ? "hour" : "hours"}.`, mistake: "stopped-early", work: [`${100 - a} / ${100 - b} = ${num((100 - a) / (100 - b))}`] },
    ],
    typed: { unit: "hours", hint: "Of every 100 molecules that leave, how many come back in each case? Only the difference dries the thing." },
    solution: ["Equally warm means that molecules leave at the same rate in both cases. (Let the wind be the same too.)", `In the dry air ${a} come back for every 100 that leave, so ${100 - a} are lost. In the damp air ${b} come back, so only ${100 - b} are lost.`, `The same water has to go, at ${100 - b} instead of ${100 - a} each time. That takes ${100 - a} / ${100 - b} = ${num((100 - a) / (100 - b), 4)} times as long.`, `${hours} × ${num((100 - a) / (100 - b), 4)} = ${many(end, "hour")}.`],
    sense: "The last bit counts most. Close to 100% nearly as many come back as leave, and at 100% it would never dry.",
    // Another way: let the water go bit by bit and count the hours.
    proof: () => { const water = hours * (1 - a / 100), dt = end / 20000; let left = water, t = 0; while (left > water / 40000) { left -= (1 - b / 100) * dt; t += dt; } return t; },
  };
}

const balanceCases = fromCases({
  1: [
    (r) => {
      const [solid, liquid] = r.pick([["sugar", "tea"], ["salt", "water"], ["sugar", "syrup"], ["blue copper salt", "water"]] as const);
      return {
        question: `Some ${solid} lies at the bottom of a closed jar of ${liquid} and no longer gets less, however long you wait. The ${liquid} is saturated. What happens at the surface of the grains?`,
        right: ["As many particles come loose as settle down again", `The ${liquid} is so full of them that one lands for every one that leaves.`],
        wrong: [["Nothing any more, for the water is full", "It does take up more, all the time. But at the same time it gives as many back.", "still-means-idle"], ["Particles only settle, because the water is full", "Then the grains would grow. They stay the same.", "one-of-two"]],
        solution: [`Water molecules pull particles of ${solid} loose, now as before.`, "The more of them drift around, the more often one bumps into a grain and stays.", "Saturated means that the two rates are equal. The amount stays the same, and still there is traffic."],
        sense: "Pour in a little fresh water, and the grains get smaller at once: now fewer come back than leave.",
        because: "After months in the closed jar small grains have changed their shape, though their weight together is the same. So particles must have moved.",
      };
    },
    (r) => {
      const n = r.pick([60, 70, 80, 90, 110]), hours = r.pick(["some hours", "a day", "two days"]);
      return {
        question: `You pour water into a jar with dry air and close it. From each square millimeter of the water about ${num(n)} billion billion molecules leave in every second, right from the start. The level sinks a tiny bit and stands still after ${hours}. How many come back to each square millimeter in a second then?`,
        right: [`About ${num(n)} billion billion`, "The level stands still only if as many come back as leave."],
        wrong: [["None, or the level would rise", `It would rise if more came back than leave. But ${num(n)} billion billion still leave in every second.`, "one-of-two"], ["None are leaving or coming back any more", "The water is as warm as before, so molecules break loose just as before.", "still-means-idle"], [`About ${num(n / 2)} billion billion, half of them`, "Then the other half would be missing in every second, and the level would keep sinking.", "one-of-two"]],
        solution: ["The leaving depends on the warmth of the water, and that has not changed.", "At first few come back, so the level sinks a little. The air fills up, and more and more come back.", "The level stands still when the two flows are equal."],
        sense: "The top layer of molecules is exchanged several million times in every second, and you see nothing of it.",
        because: `If fewer came back, the water would keep getting less. If more came back, it would keep getting more. Neither happens.`,
      };
    },
    (r) => {
      const [one, other] = r.pick([["A glass of water in a dry room", "a glass with a saucer on top"], ["A pot of soup on the table", "the same pot with a lid"], ["An aquarium without a cover", "one with a glass cover"]] as const);
      return {
        question: `${one} slowly gets empty, but ${other} does not. The water is equally warm in both. What is different?`,
        right: ["How many molecules return to the water", "Under the cover the air fills with vapor until as many return as leave. In the open room they drift away."],
        wrong: [["How many molecules leave the water", "That depends on how warm the water is, and it is the same in both.", "still-means-idle"], ["The cover presses the molecules down", "The cover touches only the air. A gas passes a push on, but it does not hold single molecules back.", "atoms-like-stuff"]],
        solution: ["In both, equally many molecules break loose, because the water is equally warm.", "Without a cover they wander off into the room, and few find their way back.", "Under the cover they stay near. The air gets crowded with them, and more and more fall back in, until the two flows are equal."],
        sense: "That is why a covered pot loses so little water.",
        because: "Put the open one into a room where the air is full of vapor, and it stays full too. So it is the return that matters.",
      };
    },
  ],
  2: [
    (r) => {
      const jar = r.pick(["a jar of water", "a bottle of alcohol", "a box with a wet sponge in it"]);
      return {
        question: `For weeks the lid has been on ${jar}, and all is in balance. Now you take the lid off. What changes first?`,
        right: ["Fewer molecules return to the liquid", "The vapor drifts away into the room. The leaving goes on as before, and now the liquid gets less."],
        wrong: [["More molecules leave the liquid", "They leave as before. How many break loose depends on the warmth, and nobody has warmed it.", "one-of-two"], ["Molecules begin to leave the liquid", "They have been leaving all the time. As long as the lid was on, just as many came back.", "still-means-idle"], ["The room sucks the vapor out", "Nothing sucks. The molecules fly about in all directions, and without a lid some of them never return.", "suction"]],
        solution: ["In balance the two flows were equal.", "The lid has nothing to do with the leaving. It kept the vapor in, and so it kept up the return.", "Without it the vapor thins out, and fewer molecules come back. More leave than return, and the liquid gets less."],
        sense: "It is like a store at closing time: people still go out, but nobody comes in.",
        because: "Put a wet cloth around the open jar, so that the air stays damp. Now hardly anything is lost, though the lid is off.",
      };
    },
    (r) => {
      const [jar, from, to] = r.pick([["A closed jar, half full of water,", 20, 40], ["A closed bottle, half full of water,", 15, 35], ["A sealed glass box with a dish of water", 10, 30]] as const);
      return {
        question: `${jar} has been standing at ${from} °C, in balance. You bring it into a room at ${to} °C. What happens inside?`,
        right: ["More molecules leave than return, until both flows are equal", "Warmth lets more molecules break loose. The return catches up only when the air has become more crowded."],
        wrong: [["Both flows stay as they are, because the lid is still closed", "The lid does not set the flows. Warmer water loses more molecules in each second.", "still-means-idle"], ["All the water turns into vapor, a little at a time", "As the air fills up, more and more come back. Long before the water is gone, the flows are equal.", "one-of-two"]],
        solution: ["Balance means equal flows. Now ask which flow the warmth changes at once: the leaving.", "More molecules break loose than come back, so the air gets more crowded.", "The more crowded it gets, the more come back. When they catch up, there is a new balance with more vapor and a tiny bit less water."],
        sense: "Take it back into the cold, and the opposite happens. The extra vapor turns into drops on the glass.",
        because: `Air at ${to} °C can hold about ${from === 20 ? "3 times" : "3 to 4 times"} as much vapor as at ${from} °C. This has been measured with just such closed vessels.`,
      };
    },
    (r) => {
      const drink = r.pick(["cola", "sparkling water", "lemonade"]);
      return {
        question: `You drink half a bottle of ${drink} and close it tightly again. The next day it is less fizzy, though no gas has got out. Where is the missing carbon dioxide?`,
        right: ["In the space above the drink, which is larger now", "It left the drink until the space was so crowded with it that as much came back as left."],
        wrong: [["It got used up while the drink was fizzing", "Atoms do not get used up. The bottle was closed, so the gas must still be in there.", "matter-vanishes"], ["Still in the drink, but it has stopped moving", "The molecules never stop. And the drink really holds less of it now, which you can taste.", "still-means-idle"]],
        solution: ["In the full bottle there was little space above the drink. A small amount of gas was enough to crowd it, and then the flows were equal.", "Now the space is much larger, and at first it holds only air.", "Carbon dioxide leaves the drink faster than it comes back, until the space above is crowded again. All of that is missing in the drink."],
        sense: "Squeeze a soft bottle until the drink stands at the top, and then close it. Now little space is left at first. But the bottle slowly gets round again, so it helps less than you would hope.",
        because: "Open the bottle the next day, and it hisses. So there is gas under pressure above the drink, and it can only have come from there.",
      };
    },
  ],
  3: [
    (r) => {
      const stuff = r.pick(["salt", "sugar"]), box = r.pick(["a sealed glass box", "a closed cupboard of glass", "a bell of glass that lets nothing in or out"]);
      return {
        question: `Two open glasses stand side by side in ${box}. One holds pure water, the other water with a lot of ${stuff} in it. Both are equally warm. You come back after some months. What do you see?`,
        right: [`The glass with ${stuff} is fuller, and the other has less`, `From the ${stuff} solution fewer water molecules break loose, but it catches as many from the air as the other glass. So it gains.`],
        wrong: [["Both are as full as before, because the box is closed", "Closed means that nothing is lost in total. But each glass has its own two flows, and only one kind of air for both.", "still-means-idle"], [`The pure water is fuller, because ${stuff} pushes water out`, `It is the other way around. The ${stuff} holds water molecules back, so fewer of them get away.`, "only-one-force"], ["Both have become less, because open water dries up", "In a closed box the air soon holds as much vapor as it can keep. After that, what leaves one surface has to land on another.", "one-of-two"]],
        solution: ["Both glasses stand in the same air, so equally many molecules come back to each surface.", `In the ${stuff} solution a part of the surface is taken by other particles, and these also hold on to the water. So fewer water molecules leave it.`, "The air settles so that it is a little too dry for the pure water and a little too damp for the solution.", "So water moves over, molecule by molecule, until the glass of pure water is empty."],
        sense: "In the same way salt in a shaker gets wet in damp air. It catches more water than it lets go.",
        because: "Try the only other end: both levels standing still. For that the same air would have to be in balance with a surface that loses many molecules and with one that loses few. That cannot be.",
      };
    },
    (r) => {
      const [stuff, drink] = r.pick([["salt", "salt water"], ["sugar", "syrup"], ["ice", "ice water at exactly 0 °C"]] as const);
      return {
        question: `Many tiny crystals of ${stuff} and one large one lie in a sealed jar of ${stuff === "ice" ? drink : `saturated ${drink}`}. After a very long time the tiny ones are gone, and the large one has grown. The total weight has not changed. Why the large one?`,
        right: ["Particles come loose more easily from tiny crystals", "At corners and edges a particle is held by fewer neighbors, and tiny crystals are nearly all edge. So the tiny ones lose a bit more than they get back. What they lose settles on the large one."],
        wrong: [["The large one pulls the small ones in", "The pull between particles reaches only to the nearest neighbors. The crystals do not feel each other across the jar.", "only-one-force"], ["Nothing is exchanged. The tiny ones only stick to the large one", "Then you would still find them, stuck on as lumps. But the large one is a single crystal, only bigger.", "still-means-idle"]],
        solution: ["For the whole jar as many particles leave as settle. That does not have to hold for each single crystal.", "A particle on a flat face has many neighbors that hold it. At an edge or corner it has few, and it breaks loose more easily.", "Tiny crystals have many edges for their size, so they lose a little more than they get. The large one gets a little more than it loses."],
        sense: "The same happens in ice cream that is kept too long. It gets coarse and icy, because small ice crystals have turned into large ones.",
        because: "Chip the large crystal, and the rough places change first, while its hollows fill up. The particles always end up where they have the most neighbors.",
      };
    },
    (r) => {
      const t = r.pick([20, 25, 30, 40]);
      return {
        question: `A cylinder at ${t} °C holds some water and above it only water vapor, in balance. You push the piston in slowly until the vapor has half the space, always at ${t} °C, and wait. What is the pressure of the vapor now?`,
        right: ["The same as before, because vapor turned into water", "Crowded into half the space, more molecules fell back into the water than left. That went on until the crowd was as thin as before."],
        wrong: [["Twice as high, because it has half the space", "That holds when no molecule can leave the gas. Here they can go into the water, and half of them do.", "one-of-two"], ["Half as high, because half the vapor has turned into water", "Half of it did. But the rest also has only half the space, so it is just as crowded as before.", "one-of-two"]],
        solution: ["In balance as many molecules leave the water as come back. The leaving depends only on the warmth, and that has not changed.", "The push crowds the vapor. Now more come back than leave, and the vapor gets thinner.", "This stops when the return is again as large as the leaving. For that the vapor must be just as crowded as at the start.", "Equally crowded and equally warm means the same pressure."],
        sense: "So water at a given temperature has one pressure of its vapor and no other. For 20 °C it is 2.3 kPa, for 100 °C it is 101 kPa.",
        because: "Pull the piston back, and a little water turns into vapor until the pressure is the same once more. The water always fills up or takes away what is needed.",
      };
    },
  ],
});

/** The one with the most energy leaves. What is the average of those that stay? */
function leaver(r: Random): Made | null {
  const count = r.pick([4, 5, 6]), slow = Array.from({ length: count - 1 }, () => r.int(1, 7)), need = r.pick([9, 10, 12]), fast = need + r.int(1, 8), all = r.shuffle([...slow, fast]), before = sum(all) / count, after = sum(slow) / (count - 1);
  if (Math.max(...slow) - Math.min(...slow) < 3 || !Number.isInteger(after * 4)) return null;
  const list = `${all.slice(0, -1).join(", ")} and ${all[count - 1]}`, add = slow.join(" + ");
  return {
    question: `${["Four", "Five", "Six"][count - 4]} molecules at the surface of water have the energies ${list}, in some unit. It takes at least ${need} to break free. The one that can leave does. What is the average energy of those that stay?`,
    right: { value: after, why: `Only the one with ${fast} can leave. The others have ${sum(slow)} together, and ${sum(slow)} / ${count - 1} = ${num(after)}.` },
    wrong: [
      { value: before, why: `That was the average before it left. Without the ${fast} it is lower.`, mistake: "stopped-early", work: [`(${add} + ${fast}) / ${count} = ${num(before)}`] },
      { value: sum(slow) / count, why: `You divided by ${count}. But only ${count - 1} are left to share it.`, mistake: "one-of-two", work: [`${sum(slow)} / ${count} = ${num(sum(slow) / count)}`] },
      { value: sum(slow), why: `That is what the ${count - 1} have together. For the average, divide it among them.`, mistake: "stopped-early", work: [`${add} = ${sum(slow)}`] },
    ],
    typed: { unit: "units", hint: `Which one has at least ${need}? Take it out of the list. Then share what is left among those that stay.` },
    solution: [`Only one has at least ${need}: the one with ${fast}. It flies off.`, `The others stay, with ${add} = ${sum(slow)} together.`, `There are ${count - 1} of them, so the average is ${sum(slow)} / ${count - 1} = ${num(after)}.`],
    sense: `Before, the average was ${num(before)}. None of those that stay has lost anything, and yet the average is lower. A lower average means colder water.`,
    // Another way: from the average before. The one that leaves takes more than its share, and the others miss the difference.
    proof: () => before - (fast - before) / (count - 1),
  };
}

function sweat(r: Random): Made {
  const [who, extra] = r.pick([["A cyclist", [400, 500, 600, 700]], ["A runner", [600, 700, 800]], ["A worker in a warm hall", [250, 300, 350]], ["A dancer", [300, 400, 500]], ["A hiker on a steep path", [400, 500, 600]]] as const), heat = r.pick(extra), minutes = r.pick([30, 45, 60, 90, 120]), joules = heat * minutes * 60, g = joules / 2400;
  return {
    question: `${who} has to get rid of ${heat} joules of heat in every second. (A joule is a small unit of energy.) It is as warm outside as the skin, so only sweat can do it. Each gram that evaporates takes 2,400 joules along. How many grams of sweat must evaporate in ${minutes} minutes?`,
    right: { value: g, why: `${minutes} minutes are ${num(minutes * 60)} seconds. ${heat} × ${num(minutes * 60)} = ${words(joules)} joules, and at 2,400 for each gram that takes ${num(g)} g.` },
    wrong: [
      { value: g / 60, why: `You used ${minutes} seconds. The question says minutes, and each of them has 60 seconds.`, mistake: "square-units", work: [`${heat} × ${minutes} / 2,400 = ${num(g / 60)} g`] },
      { value: 2400 / heat, why: "That is how many seconds one gram lasts. Now find how many grams the whole time needs.", mistake: "stopped-early", work: [`2,400 / ${heat} = ${num(2400 / heat)}`] },
      { value: (heat * 60) / 2400, why: "That is the sweat for one minute.", mistake: "stopped-early", work: [`${heat} × 60 / 2,400 = ${num((heat * 60) / 2400)} g`] },
    ],
    typed: { unit: "g", hint: "How much heat is it in the whole time, in joules? How many grams can carry that away?" },
    solution: ["The fastest molecules leave the sweat and take their energy along. For a whole gram that is 2,400 joules.", `In ${minutes} minutes, or ${num(minutes * 60)} seconds, there are ${heat} × ${num(minutes * 60)} = ${words(joules)} joules to carry off.`, `${words(joules)} / 2,400 = ${num(g)} g.`],
    sense: `That is ${num(g / 1000, 2)} ${g / 1000 === 1 ? "liter" : "liters"} of water, and it has to be drunk again. Sweat that drips off takes hardly any heat along. It has to evaporate.`,
    // Another way: go second by second and let the grams evaporate.
    proof: () => { let gone = 0; for (let s = 0; s < minutes * 60; s++) gone += heat / 2400; return gone; },
  };
}
const words = (n: number): string => (n >= 1e6 ? `${num(round(n / 1e6, 4), 4)} million` : num(n));

const leavingCases = fromCases({
  1: [
    (r) => {
      const [liquid, before] = r.pick([["rubbing alcohol", "The bottle has been in the bathroom for days, so it is no colder than the room"], ["nail polish remover", "The bottle has been on the shelf for weeks, so it is no colder than the room"], ["aftershave", "The bottle has been in the cabinet for months, so it is no colder than the room"], ["water", "You held it in your hand first, until it was as warm as you"]] as const);
      return {
        question: `You put a drop of ${liquid} on your arm. ${before}. Still it feels cold until it is gone, and most of all when you wave your arm. Why?`,
        right: ["The fastest of its molecules fly off", "The average of those that stay goes down. That is a lower temperature, and the skin gives warmth to them."],
        wrong: [["It brings its own cold with it", "It was as warm as everything around it. There is no cold in it that could come out.", "from-outside"], ["Its molecules are cold ones by nature", "A single molecule is not cold or warm. What counts is how fast they move on average.", "atoms-like-stuff"]],
        solution: ["In every liquid some molecules are much faster than the others.", "The fastest ones at the surface break loose and take their energy along.", "What is left is slower on average, so it is colder. Your skin feels that. Waving your arm keeps the lost ones from coming back."],
        sense: "Alcohol cools more than water, because its molecules hold on to each other less and leave faster.",
        because: "Cover the drop with a bit of plastic film so that nothing can fly off. Now it does not feel cold for long.",
      };
    },
    (r) => {
      const [thing, t] = r.pick([["A puddle on the road", 12], ["A wet towel in the shade", 18], ["Spilled water on a table", 20], ["Morning dew on the grass", 10]] as const);
      return {
        question: `${thing} dries up in a few hours, at ${t} °C. But water boils at 100 °C. How can it get away?`,
        right: [`A few molecules are fast enough to break loose at ${t} °C`, "The temperature tells only the average. In the crowd there are always some that got several hard knocks in a row."],
        wrong: [["Somewhere the water must have become 100 °C for a moment", "It never comes near that. Boiling is only the case where whole bubbles of vapor can form inside.", "all-alike"], ["It does not turn into vapor. The water breaks up and is gone", "Water does not disappear. Its molecules are in the air now, and may come down as rain.", "matter-vanishes"]],
        solution: [`At ${t} °C the average molecule is far too slow to leave.`, "But they are not all alike. By chance a few get hard knocks and are much faster.", "If one of those is at the surface, it flies off. Bit by bit all of the water goes this way."],
        sense: "The warmer it is, the more fast ones there are. So the same water dries much sooner in summer.",
        because: "You can smell coffee at any temperature. The smell is molecules that have left it, long before it boils.",
      };
    },
    (r) => {
      const drink = r.pick(["cup of tea", "bowl of soup", "mug of cocoa"]);
      return {
        question: `Put a saucer on a hot ${drink}, and it stays hot much longer. What is the most important thing that the saucer does?`,
        right: ["It lets many of the escaped molecules fall back in", "Most of the heat of an open cup leaves with the fast molecules. Under a cover many of them come back, and their energy with them."],
        wrong: [["It keeps the cold of the room from getting in", "Cold is not a thing that gets in. What cools the cup is energy that goes out.", "from-outside"], ["It keeps the molecules from leaving the liquid", "They leave as before. The saucer is far above them. What it changes is how many come back.", "still-means-idle"]],
        solution: ["The fastest molecules leave the hot liquid and take a lot of energy along. That is how an open cup loses most of its heat.", "Under a saucer the vapor cannot drift away. The air gets full of it.", "Now many molecules fall back in, and each one gives its energy back."],
        sense: "Look at the underside of the saucer after a while. It is wet and hot.",
        because: "A thin sheet of plastic, which hardly keeps heat in at all, works nearly as well as a thick saucer. So it is the vapor that counts.",
      };
    },
  ],
  2: [
    (r) => {
      const t = r.pick([24, 26, 28, 30]), wind = r.pick(["a fan", "a steady wind", "a hair dryer set to cold"]);
      return {
        question: `Two equal thermometers hang in a room at ${t} °C, in front of ${wind}. One is dry. Around the bulb of the other there is a wet cloth. What do they show?`,
        right: [`The dry one ${t} °C, the wet one clearly less`, "Moving air is not colder. But it carries off the molecules that leave the cloth, and what stays behind is colder."],
        wrong: [[`Both less than ${t} °C, because moving air is colder`, "It is the same air, only moving. It cools you because you are warmer than the air, or wet. A dry thermometer is neither.", "from-outside"], [`Both ${t} °C, because they are in the same room`, "The cloth loses its fastest molecules all the time, and those that stay are slower. So it is colder than the room.", "one-of-two"]],
        solution: ["The dry bulb is as warm as the air, whether the air moves or not.", "From the wet cloth the fastest water molecules fly off, and the moving air carries them away before they can return.", "The water that stays gets colder, until as much heat flows in from the warm air as the leaving ones take along."],
        sense: "The drier the air, the larger the difference. This is a common way to measure how damp the air is.",
        because: `Put the wet one under a glass bell. Soon the air in there is full of vapor, and the thermometer climbs back to ${t} °C.`,
      };
    },
    (r) => {
      const [a, b] = r.pick([["In a desert town", "in a harbor in the tropics"], ["In a dry sauna", "in a steam bath"], ["On a dry summer day in the mountains", "on a damp day just before a thunderstorm"]] as const);
      return {
        question: `${a} you can bear more heat than ${b}, where you soon feel miserable. You sweat in both. What makes the difference?`,
        right: ["In damp air many molecules come back to the skin", "Each one that sticks brings its energy with it. Sweat cools only when more molecules leave than return."],
        wrong: [["In damp air no molecule can leave the skin", "They leave just as before. What has changed is how many come back.", "still-means-idle"], ["Damp air is hotter than dry air", "The thermometer can show the same or even less. The difference is what your sweat can do in it.", "from-outside"], ["In dry air the sweat is colder when it comes out", "It comes out as warm as your body in both cases. It gets cold only when its fast molecules leave.", "from-outside"]],
        solution: ["Sweat cools because its fastest molecules fly off with their energy.", "Damp air is full of water molecules. Many of them land on the skin, and each one that sticks gives its energy back.", "If nearly as many land as leave, nearly nothing is won. The sweat only runs down."],
        sense: "In air that is completely full of vapor and as warm as the skin, sweat cannot cool at all. That is dangerous.",
        because: "A fan in the damp room helps, but only a little, for it brings in more air that is just as full.",
      };
    },
    (r) => {
      const place = r.pick(["your hand", "your arm", "your finger"]);
      return {
        question: `Steam from a kettle and boiling water are both at 100 °C. A gram of steam burns ${place} far worse than a gram of the water. Why?`,
        right: ["Steam that turns to water on the skin gives out heat", "Its molecules are pulled into the drop, faster and faster. All the energy that it took to set them free goes into your skin."],
        wrong: [["Steam is really hotter than 100 °C", "Right at the kettle it is at 100 °C, like the water. The difference comes when it touches you.", "one-of-two"], ["Single molecules are sharper than water and get deeper in", "Molecules have no edges. They are the same ones in both.", "atoms-like-stuff"]],
        solution: ["To get out of the water, each molecule had to break away from its neighbors. That took energy.", "On the cool skin the molecules join together again. The same energy comes out, and it goes into the skin.", "After that there is still a gram of hot water on you, which cools down as the other one does."],
        sense: "Turning to water gives about 2,260 joules for a gram. Cooling that gram from 100 °C to 37 °C gives only about 260.",
        because: "A kettle needs more than six times as long to boil dry as it took to get from cold to boiling. All that energy is in the steam.",
      };
    },
  ],
  3: [
    (r) => {
      const pump = r.pick(["A pump takes the air and the vapor out all the time", "A strong pump runs without a break and takes away everything that flies about"]);
      return {
        question: `A bowl of water at 20 °C stands under a bell of glass. ${pump}. The water begins to bubble. After some minutes, still bubbling, it turns to ice. How can it boil and freeze at once?`,
        right: ["The fastest molecules keep leaving, and the rest get slower", "With no air pressing on it, bubbles can form even in cold water. They carry the fast molecules off, and none come back."],
        wrong: [["The pump makes it cold inside, because empty space is cold", "Empty space has no temperature to pass on, and it hardly takes heat away. A dry stone under the same bell stays warm.", "from-outside"], ["The low pressure pulls the molecules apart, and that freezes them", "Low pressure cannot pull. And in ice they sit side by side, holding on to each other.", "suction"], ["The bubbles are air, and cold air freezes the water", "A little air comes out at first. After that the bubbles are water vapor, and the cold comes from the vapor that leaves.", "must-be-air"]],
        solution: ["At any temperature the fastest molecules can leave. Here the pump takes them away, so none returns.", "There is no air pressing on the water. So vapor can form bubbles inside it, though it is only at 20 °C. That is boiling.", "The energy goes out with the vapor, and no flame brings any in. The water gets colder and colder.", "At 0 °C the slow molecules that are left lock into ice."],
        sense: "About one seventh of the water has to leave as vapor to freeze the rest. Coffee powder is dried in much the same way.",
        because: "Shut the valve to the pump. Vapor gathers under the bell, and soon as many molecules return as leave. The bubbles stop, and it gets no colder. So the cold comes from the molecules that are taken away.",
      };
    },
    (r) => {
      const [a, b, wa, wb] = r.pick([["ether", "water", 0.28, 0.45], ["water", "engine oil", 0.45, 0.9], ["gasoline", "glycerin", 0.35, 0.95]] as const);
      return {
        question: `A molecule needs about ${wa} electronvolts to break free from ${a}, and ${num(wb)} from ${b}. Both liquids are warmed from 20 °C to 40 °C. For which of them does the number that can escape grow by the larger factor?`,
        right: [`For ${b}, because its molecules get away less easily`, "The more energy it takes, the farther out at the fast end the escapers are. There a little warmth changes the most."],
        wrong: [[`For ${a}, because its molecules get away more easily`, `More molecules leave ${a} at both temperatures, that is true. But the question is by what factor the number grows.`, "one-of-two"], ["For both by the same factor, because the warming is the same", "It would be so if all molecules were alike and only the average counted. But escaping is a matter of the fast few.", "all-alike"]],
        solution: ["Only molecules above a certain energy can leave. They are the fast end of the crowd.", `For ${a} the limit is low, and many are above it even at 20 °C. For ${b} it is high, and very few are.`, "Warming moves the whole crowd up a little. Close to the middle that hardly changes the numbers. Far out at the end it multiplies them.", `So the number for ${b} grows by the larger factor.`],
        sense: "In the graph of the lesson you can see it: raise the energy, and the curve gets steeper.",
        because: `Worked out with the formula behind the graph, the number grows about ${num(Math.exp(wa * 2.528), 2)} times for ${a} and about ${num(Math.exp(wb * 2.528), 2)} times for ${b}.`,
      };
    },
    (r) => {
      const [thing, t] = r.pick([["wet laundry", -8], ["a wet bed sheet", -5], ["a wet towel", -10]] as const);
      return {
        question: `On a clear, windy winter day you hang up ${thing} at ${num(t)} °C. Soon it is frozen stiff. Two days later it is soft and dry, though it never got warmer than ${num(t)} °C. How did the ice get out?`,
        right: ["Now and then a molecule broke loose from the ice itself and flew off", "The molecules in ice are not all alike either. A few are fast enough, and the wind keeps them from coming back."],
        wrong: [["The sun must have melted it for a while", "It was never above freezing. Ice can go into the air without becoming water in between.", "from-outside"], ["Ice cannot lose molecules, so the water must have dripped out before it froze", "Some dripped out. But the cloth was stiff with ice, and later it was not.", "all-alike"]],
        solution: ["In ice the molecules shake in their places, some harder than others.", "At the surface one now and then gets such a knock that it breaks loose and flies off, just as from water.", "In dry, windy air hardly any come back. So the ice gets less, day by day, without melting."],
        sense: "Snow gets less in this way too, in weeks of frost without any thaw. And ice cubes shrink in the freezer.",
        because: "The ice cubes at the back of a freezer get small and round over months, and nothing in there was ever above freezing.",
      };
    },
  ],
});

const ideas: Idea[] = [
  {
    id: "cling-push", name: "Neighbors pull and push", concept: true,
    spot: "The question asks why solids keep their shape, why something cannot be squashed, why things stick or break, or how far apart atoms sit.",
    teach: [
      "Imagine a valley with a ball lying at the bottom. On one side the ground rises like a cliff. On the other side it rises gently, and after a while it is flat land. Wherever you put the ball near the bottom, it rolls back to the same spot. Two atoms have such a spot: a distance from each other where they rest.",
      "Press them closer, and you push the ball up the cliff. That gets hard at once, so you cannot squash a stone. Pull them apart, and you go up the gentle side. It gets steeper for a short way, and the atoms hold on harder. Then it gets flatter, they hold on less and less, and on the flat land nothing holds them any more. That is how a wire snaps.",
      "Now let the ball roll back and forth: that is warmth. A little of it, and the atom stays in its valley: a solid. A lot of it, and the ball rolls out onto the flat land: a gas. The atoms are the same in both. Only the motion differs.",
      "In a metal these resting places are about a quarter of a nanometer apart. A nanometer is a millionth of a millimeter, so four million metal atoms fit side by side in one millimeter. (Of the smallest atoms of all it takes ten million.)",
    ],
    see: {
      demo: { plot: "atomforce" },
      guess: "Read off the force at 0.36, 0.42, 0.5 and 0.9 nanometers. Before you do: will the pull be strongest just outside the resting place, or the farther apart the atoms are?",
      saw: "At 0.36 they push with about 33 piconewtons. The pull is strongest at about 0.42, only 0.04 beyond the resting place, with nearly 12. At 0.5 it is down to about 6, and at 0.9 almost nothing is left. So a stretched wire holds only up to a certain point, and then it gives way all at once.",
    },
    plan: [
      "Find out how far apart the atoms are now, compared with their resting distance.",
      "Closer means push. A little farther means pull. Very far means nothing.",
      "Ask how strong the jiggling is. Can it carry an atom out of its place?",
      "Never let the atoms themselves stretch, soften or swell.",
    ],
    say: {
      ask: "Why can you squeeze the air in a pump, but not water?",
      points: ["Air molecules are far apart, with empty space between them", "Water molecules already lie side by side", "At that distance they push back hard when pressed closer", "The molecules themselves are not softer or harder"],
      model: "In air there is a lot of empty space between the molecules, about ten times their own size. Squeezing only takes away some of that space. In water the molecules already lie side by side, at the distance where pull and push balance. Press them closer, and the push rises like a wall. It has nothing to do with soft or hard molecules.",
    },
    step: "Why they settle in between",
    make: (r, level) => {
      if (level === 2 && r.chance(0.3)) return row(r);
      if (level === 3 && r.chance(0.35)) return stretch(r);
      return clingCases(r, level);
    },
  },
  {
    id: "pressure", name: "Pressure is a push on each square meter",
    spot: "A pressure and an area are given or asked: a window, a lid, a tire, a suction cup, a heel, a column of water.",
    teach: [
      "Walk over deep snow in shoes, and you sink in. Put on skis, and you stay on top. You weigh the same both times. The difference is how much snow shares the work. Pressure is just that: how much push there is for each square meter.",
      "Now the air. On every square centimeter, about the size of a fingernail, it pushes with 10 newtons, the weight of a 1 kg bag of sugar. A palm has about 100 of those square centimeters, so 1,000 newtons press on it. A square meter has 10,000 of them, so 100,000 newtons press there.",
      "Why does a window not break under that? Because the air on the other side pushes back just as hard. Only a difference shows. When you find something that air seems to hold, bend or crush, look at both sides and subtract.",
    ],
    see: {
      demo: { plot: "barometer" },
      guess: "An airplane flies at 10 km. Its cabin is kept at about 0.8 of the pressure at sea level. Read off the pressure outside. Then guess: how hard is a window of 0.1 square meters pushed outward?",
      saw: "The curve shows about 0.3 at 10 km. The difference is 0.8 − 0.3 = 0.5 of sea level, or about 50,000 newtons on each square meter. On 0.1 square meters that is 5,000 newtons, the weight of 500 kg. That is why the windows are small and thick.",
    },
    plan: [
      "Write the pressure in newtons on each square meter. 1 kPa is 1,000 of them.",
      "Write the area in square meters. 1 m² is 10,000 cm².",
      "Is there something on the other side that pushes back? Then subtract its pressure first.",
      "Force = pressure × area. For the pressure, divide the force by the area.",
    ],
    say: {
      ask: "If air pushes on my chest with thousands of newtons, why am I not crushed?",
      points: ["The air really does push that hard", "Air and flesh inside push back just as hard", "Only a difference between two sides does something", "Take away one side, and you see the force"],
      model: "The air does push on my chest with several thousand newtons. But the air in my lungs and the flesh behind push back exactly as hard, so nothing moves. A pressure does something only when the two sides differ. Pump the air out of a can, and you can watch the outside air crumple it.",
    },
    step: "Pressure is drumming",
    make: (r, level): Made | null => {
      if (level === 1) {
        const [place, p] = r.pick([["At sea level", 100], ["In a town at 2,000 m", 80], ["In a village at 3,000 m", 70], ["In a mountain camp at 5,500 m", 50], ["On a day with a storm at the coast", 97]] as const);
        const [thing, area] = r.pick([["a tabletop", 1.2], ["a door", 2], ["a closed book", 0.05], ["a phone", 0.01], ["a shop window", 4], ["a sheet of paper", 0.06], ["a drum skin", 0.2], ["the roof of a car", 2.5], ["a pizza box", 0.12], ["a flat TV screen", 0.8]] as const);
        const each = p * 1000, F = each * area;
        if (r.chance(0.35)) return {
          question: `${place} the air pushes on one side of ${thing} with ${num(F)} N. The area is ${area} m². What is the pressure of the air, in kPa? (1 kPa is 1,000 N on each square meter.)`,
          right: { value: p, why: `${num(F)} / ${area} = ${num(each)} N on each square meter, and that is ${p} kPa.` },
          wrong: [
            { value: (F * area) / 1000, why: "You multiplied by the area. The pressure is the share of one square meter, so the force has to be divided.", mistake: "wrong-way", work: [`${num(F)} × ${area} = ${num(F * area)}`, `${num(F * area)} / 1,000 = ${num((F * area) / 1000)}`] },
            { value: each, why: `${num(each)} is the push on each square meter in newtons. In kilopascals it is a thousand times smaller.`, mistake: "stopped-early", work: [`${num(F)} / ${area} = ${num(each)}`] },
            { value: F / 1000, why: `That is the whole force, only counted in thousands. The area of ${area} m² has not been used yet.`, mistake: "one-of-two", work: [`${num(F)} / 1,000 = ${num(F / 1000)}`] },
          ],
          typed: { unit: "kPa", hint: "Pressure = force ÷ area. That gives newtons on each square meter. Then count them in thousands." },
          solution: ["The pressure is the force that falls on one square meter.", `${num(F)} / ${area} = ${num(each)} N on each square meter.`, `One kPa is 1,000 of these, so it is ${p} kPa.`],
          sense: "At sea level it is about 100 kPa, and it gets less the higher you go.",
          proof: () => solve((q) => q * 1000 * area - F, 1, 1000),
        };
        return {
          question: `${place} the air pushes with ${num(each)} N on each square meter. How hard does it push on one side of ${thing} with an area of ${area} m²?`,
          right: { value: F, why: `Force = pressure × area: ${num(each)} × ${area} = ${num(F)} N.` },
          wrong: [
            { value: each / area, why: `You divided by the area. But a ${area < 1 ? "small area catches less than a full square meter" : "larger area catches more air"}, so the push must be ${area < 1 ? "smaller" : "larger"} than ${num(each)} N.`, mistake: "wrong-way", work: [`${num(each)} / ${area} = ${num(each / area)} N`] },
            { value: each, why: `That is the push on one whole square meter. Here the area is ${area} m².`, mistake: "one-of-two", work: [`All ${num(each)} N`] },
            { value: 2 * F, why: "That counts both sides. The question asks for one side. And the two sides do not add up, for they are pushed in opposite directions.", mistake: "wrong-way", work: [`2 × ${num(F)} = ${num(2 * F)} N`] },
          ],
          typed: { unit: "N", hint: "Every square meter gets the same push. How many square meters are there?" },
          solution: [`Each square meter gets ${num(each)} N.`, `Here there are ${area} m²: ${num(each)} × ${area} = ${num(F)} N.`],
          sense: `That is the weight of about ${num(F / 9.8, 2)} kg. You do not notice, because the air on the other side pushes back just as hard.`,
          // Another way: lay tiles of one square centimeter and add up what falls on each.
          proof: () => { let all = 0; for (let i = 0; i < Math.round(area * 1e4); i++) all += each / 1e4; return all; },
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const [what, inside, outside, areas] = r.pick([
            ["the window of an airplane", [75, 80], [20, 25, 30], [0.06, 0.08, 0.1, 0.12]],
            ["the window of a pressurized balloon cabin", [70, 90], [10, 15, 20], [0.05, 0.1, 0.15]],
            ["the lid of a vacuum box for coffee", [10, 20, 30], [98, 100, 102], [0.01, 0.02, 0.03]],
          ] as const);
          const a = r.pick(inside), b = r.pick(outside), A = r.pick(areas), high = Math.max(a, b), low = Math.min(a, b), F = (high - low) * 1000 * A;
          return {
            question: `The pressure on the inside of ${what} is ${a} kPa, and outside there is air at ${b} kPa. The area is ${A} m². How large is the total push on it?`,
            right: { value: F, why: `The sides push against each other, so the difference counts: ${high} − ${low} = ${num(high - low)} kPa. And ${num((high - low) * 1000)} × ${A} = ${num(F)} N.` },
            wrong: [
              { value: high * 1000 * A, why: `That is the side with ${high} kPa alone. The air on the other side pushes back with ${low} kPa.`, mistake: "one-of-two", work: [`${num(high * 1000)} × ${A} = ${num(high * 1000 * A)} N`] },
              { value: (high + low) * 1000 * A, why: "You added the two. They push from opposite sides, so one takes away from the other.", mistake: "wrong-way", work: [`${high} + ${low} = ${num(high + low)} kPa`, `${num((high + low) * 1000)} × ${A} = ${num((high + low) * 1000 * A)} N`] },
              { value: (high - low) * A, why: "The difference is in kilopascals. Each of them is 1,000 N on a square meter, and that step is missing.", mistake: "stopped-early", work: [`${num(high - low)} × ${A} = ${num((high - low) * A)}`] },
            ],
            typed: { unit: "N", hint: "Two sides push against each other. What is left over? Then force = pressure × area." },
            solution: [`From one side the push is ${high} kPa and from the other ${low} kPa. They work against each other.`, `What is left is ${high} − ${low} = ${num(high - low)} kPa, or ${num((high - low) * 1000)} N on each square meter.`, `Force = pressure × area = ${num((high - low) * 1000)} × ${A} = ${num(F)} N, toward the ${a > b ? "outside" : "inside"}.`],
            sense: `That is the weight of about ${num(F / 9.8, 2)} kg. ${a > b ? "It is why such things are built so strongly." : "It is why such a lid is so hard to lift until you let some air in."}`,
            proof: () => solve((f) => low * 1000 + f / A - high * 1000, 0, 1e6),
          };
        }
        const [who, W, what, areas] = r.pick([["A dancer", 550, "one narrow heel", [1, 1.5, 2]], ["A hiker", 750, "one boot", [200, 250]], ["A skier", 800, "two skis", [2500, 3200, 4000]], ["A cat", 40, "four paws", [16, 20]], ["An elephant", 50000, "four feet", [4000, 5000]], ["A skater", 600, "one skate", [6, 8, 10]], ["A camel", 5000, "four feet", [1600, 2000]], ["A person with snowshoes", 700, "two snowshoes", [2000, 2800]]] as const);
        const cm2 = r.pick(areas), p = W / (cm2 / 1e4) / 1000;
        return {
          question: `${who} weighs ${num(W)} N and stands on ${what}, ${num(cm2)} cm² in all. What is the pressure on the ground, in kPa? (1 kPa is 1,000 N on each square meter.)`,
          right: { value: p, why: `${num(cm2)} cm² are ${num(cm2 / 1e4)} m². ${num(W)} / ${num(cm2 / 1e4)} = ${num(p * 1000)} N on each square meter, which is ${num(p)} kPa.` },
          wrong: [
            { value: p / 100, why: "You took 1 m² for 100 cm². It is 100 rows of 100, so 10,000 cm².", mistake: "square-units", work: [`${num(cm2)} / 100 = ${num(cm2 / 100)} m²`, `${num(W)} / ${num(cm2 / 100)} = ${num(p * 10)}, so ${num(p / 100)} kPa`] },
            { value: W / cm2, why: `That is the push in newtons on each square centimeter. A kilopascal counts a whole square meter, in thousands.`, mistake: "stopped-early", work: [`${num(W)} / ${num(cm2)} = ${num(W / cm2)}`] },
            { value: (W * cm2) / 1e7, why: "You multiplied by the area. But a larger area must make the pressure smaller. That is what skis are for.", mistake: "wrong-way", work: [`${num(W)} × ${num(cm2 / 1e4)} = ${num((W * cm2) / 1e4)}, so ${num((W * cm2) / 1e7)} kPa`] },
          ],
          typed: { unit: "kPa", hint: "Turn the area into square meters. Then pressure = force ÷ area, counted in thousands." },
          solution: [`The area is ${num(cm2)} / 10,000 = ${num(cm2 / 1e4)} m².`, `Pressure = force ÷ area = ${num(W)} / ${num(cm2 / 1e4)} = ${num(p * 1000)} N on each square meter.`, `In thousands that is ${num(p)} kPa.`],
          sense: p > 1000 ? "That is far more than under an elephant, which has about 100 kPa under its feet. Narrow heels leave dents in wooden floors." : p < 5 ? "So little pressure hardly dents fresh snow. Under shoes it would be ten times as much." : `The air pushes with about 100 kPa, so this is ${p < 60 ? "less than" : p < 150 ? "about as much as" : "more than"} the push of the air.`,
          proof: () => solve((q) => q * 1000 * (cm2 / 1e4) - W, 0, 1e5),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [what, n, inside, patches] = r.pick([["car", 4, [300, 320, 340], [120, 130, 140, 150, 160]], ["motorcycle", 2, [300, 320, 350], [40, 50, 60]], ["bicycle with its rider", 2, [500, 600, 700], [8, 9, 10]], ["small truck", 6, [500, 550, 600], [150, 180, 200]]] as const);
        const p = r.pick(inside), cm2 = r.pick(patches), A = (n * cm2) / 1e4, W = (p - 100) * 1000 * A;
        return {
          question: `You want to weigh a ${what} without a scale. The air in its ${n} tires is at ${p} kPa, and the air outside is at 100 kPa. Each tire is pressed flat on ${cm2} cm² of road. How large is the weight, in newtons?`,
          right: { value: W, why: `The difference of ${p - 100} kPa carries it, on ${n} × ${cm2} = ${n * cm2} cm² or ${num(A)} m². ${num((p - 100) * 1000)} × ${num(A)} = ${num(W)} N.` },
          wrong: [
            { value: p * 1000 * A, why: "You used all the pressure inside. But a flat tire has 100 kPa in it as well, like the air outside, and it carries nothing.", mistake: "one-of-two", work: [`${num(p * 1000)} × ${num(A)} = ${num(p * 1000 * A)} N`] },
            { value: W / n, why: `That is what one tire carries. There are ${n} of them.`, mistake: "stopped-early", work: [`${num((p - 100) * 1000)} × ${num(cm2 / 1e4)} = ${num(W / n)} N`] },
            { value: (p + 100) * 1000 * A, why: "You added the outside pressure. It works against the one inside.", mistake: "wrong-way", work: [`${p} + 100 = ${p + 100} kPa`, `${num((p + 100) * 1000)} × ${num(A)} = ${num((p + 100) * 1000 * A)} N`] },
            { value: W * 100, why: "You took 1 m² for 100 cm². It is 10,000 cm².", mistake: "square-units", work: [`${n * cm2} / 100 = ${num(A * 100)} m²`, `${num((p - 100) * 1000)} × ${num(A * 100)} = ${num(W * 100)} N`] },
          ],
          typed: { unit: "N", hint: "A flat tire has air at 100 kPa in it and carries nothing. So which part of the pressure carries the load, and on what area in all?" },
          solution: ["A flat tire still has air at 100 kPa in it, as much as outside, and it carries nothing. So the first 100 kPa do not count.", `Only what is above that carries the load: ${p} − 100 = ${p - 100} kPa, or ${num((p - 100) * 1000)} N on each square meter.`, `The patches together are ${n} × ${cm2} = ${n * cm2} cm², which is ${num(A)} m².`, `Weight = ${num((p - 100) * 1000)} × ${num(A)} = ${num(W)} N.`],
          sense: `That is about ${num(W / 9.8, 2)} kg, which is right for a ${what}. Let some air out, and the patches must get larger to carry the same weight.`,
          proof: () => solve((w) => 100 + w / A / 1000 - p, 0, 1e7),
        };
      }
      if (kind === 1) {
        const [story, hot, cold, areas] = r.pick([
          ["You open a freezer, and warm air at 20 °C flows in. You close the door. The air inside cools to −18 °C, and no air leaks in", 20, -18, [0.3, 0.4, 0.5, 0.6]],
          ["A big jar is closed while the dry air in it is at 97 °C. It cools to 20 °C", 97, 20, [0.004, 0.005, 0.006, 0.008]],
          ["A steel drum is closed on a hot day, when the air in it is at 47 °C. At night it cools to 7 °C", 47, 7, [0.2, 0.25, 0.3]],
          ["An oven is sealed with air at 227 °C inside and then cools to 27 °C", 227, 27, [0.1, 0.15, 0.2]],
        ] as const);
        const A = r.pick(areas), out = r.pick([95, 98, 100, 102]), p = (out * K(cold)) / K(hot), F = (out - p) * 1000 * A, lid = story.includes("door") ? "door" : story.includes("oven") ? "oven door" : "lid";
        const c = (t: number) => (t < 0 ? `(${num(t)})` : num(t));
        const wrongP = (out * cold) / hot;
        return {
          question: `${story}. The air outside is at ${out} kPa, and so was the air inside when it was closed. How hard does the air hold the ${lid} shut, if its area is ${A} m²?`,
          right: { value: F, why: `Inside, the pressure falls to ${out} × ${K(cold)} / ${K(hot)} = ${num(p)} kPa. The difference to the outside, ${num(out - p)} kPa, presses on ${A} m²: ${num(F)} N.` },
          wrong: [
            { value: p * 1000 * A, why: "That is the push of the air inside alone. The air outside pushes harder, and the difference is what holds it shut.", mistake: "one-of-two", work: [`${out} × ${K(cold)} / ${K(hot)} = ${num(p)} kPa`, `${num(p * 1000)} × ${A} = ${num(p * 1000 * A)} N`] },
            { value: (out - wrongP) * 1000 * A, why: "You compared the Celsius numbers. They do not start where the jiggling is smallest.", mistake: "celsius-ratio", work: [`${out} × ${c(cold)} / ${hot} = ${num(wrongP)} kPa`, `${out} − ${c(round(wrongP))} = ${num(out - wrongP)} kPa`, `${num((out - wrongP) * 1000)} × ${A} = ${num((out - wrongP) * 1000 * A)} N`] },
            { value: out * 1000 * A, why: "That would be right if there were nothing inside. But the cooler air is still there and pushes back.", mistake: "one-of-two", work: [`${num(out * 1000)} × ${A} = ${num(out * 1000 * A)} N`] },
            { value: out - p, why: `${num(out - p)} kPa is the difference of the pressures. One step is left: multiply by the area.`, mistake: "stopped-early", work: [`${out} − ${num(p)} = ${num(out - p)} kPa`] },
          ],
          typed: { unit: "N", hint: "First the gas rule: what does the pressure inside fall to? Use kelvins. Then look at both sides." },
          solution: [`In kelvins the air inside goes from ${hot} + 273 = ${K(hot)} to ${num(cold)} + 273 = ${K(cold)}.`, `Nothing gets in or out, so the pressure goes with the temperature: ${out} × ${K(cold)} / ${K(hot)} = ${num(p)} kPa.`, `Outside it is still ${out} kPa. The difference is ${num(out - p)} kPa, or ${num((out - p) * 1000)} N on each square meter.`, `On ${A} m² that makes ${num((out - p) * 1000)} × ${A} = ${num(F)} N.`],
          sense: `That is the weight of about ${num(F / 9.8, 2)} kg. ${lid === "door" ? "Nobody could pull it open. A real freezer lets a little air in past the seal, and so it is hard to open only for the first minute or two." : "Let a little air in, and it opens easily."}`,
          // Another way: count the molecules that were locked in, and let them drum at the new temperature.
          proof: () => { const n = crowd(out, K(hot)); return (push(crowd(out, K(cold)), K(cold)) - push(n, K(cold))) * 1000 * A; },
        };
      }
      const [liquid, w] = r.pick([["water", 9800], ["sea water", 10050], ["olive oil", 9000], ["glycerin", 12360], ["honey", 13900], ["mercury", 133000]] as const), [place, p] = r.pick([["at sea level", 100], ["in a town at 1,000 m", 90], ["in a town at 2,000 m", 80], ["in a village at 3,000 m", 70], ["in a mountain camp at 5,500 m", 50]] as const), h = (p * 1000) / w;
      return {
        question: `A long tube stands in an open tank of ${liquid}, and a pump takes all the air out of its top. One cubic meter of ${liquid} weighs ${num(w)} N. How high can the ${liquid} rise in the tube ${place}, where the air is at ${p} kPa?`,
        right: { value: h, why: `The outside air pushes the ${liquid} up with ${num(p * 1000)} N on each square meter. It can carry a column of ${num(p * 1000)} / ${num(w)} = ${num(h)} m.` },
        wrong: [
          ...(w === 9800 ? [] : [{ value: (p * 1000) / 9800, why: `That would be right for water, which weighs 9,800 N in each cubic meter. The ${liquid} weighs ${num(w)} N.`, mistake: "one-of-two", work: [`${num(p * 1000)} / 9,800 = ${num((p * 1000) / 9800)} m`] }]),
          { value: w / (p * 1000), why: "The fraction is turned over. Heavier liquid must rise less high, not higher.", mistake: "wrong-way", work: [`${num(w)} / ${num(p * 1000)} = ${num(w / (p * 1000))}`] },
          { value: (p * 1000) / w * 2, why: "You counted the push of the air twice. It pushes on the tank, and at the top of the tube there is no air that could add anything.", mistake: "suction", work: [`The air pushes and the pump pulls: 2 × ${num(h)} = ${num(2 * h)} m`] },
          { value: p, why: `${p} is the pressure in kPa. How high it lifts the ${liquid} depends on how much the ${liquid} weighs.`, mistake: "one-of-two", work: [`${p} kPa, so ${p} m`] },
        ],
        typed: { unit: "m", hint: `The pump does not pull. The air on the tank pushes. How many meters of ${liquid} on one square meter weigh ${num(p * 1000)} N?` },
        solution: ["The pump cannot pull, because an empty space has no hooks. It only takes away the air that pushed down inside the tube.", `The air on the open tank now pushes the ${liquid} up, with ${num(p * 1000)} N on each square meter.`, `A column on one square meter weighs ${num(w)} N for each meter of its height.`, `It rises until the two are equal: ${num(p * 1000)} / ${num(w)} = ${num(h)} m.`],
        sense: w > 1e5 ? "That is how the first barometers worked: the height of the mercury told the pressure of the air." : "No pump at the top can lift it higher, however strong it is. Deep wells have their pump at the bottom, where it can push.",
        // Another way: pile up thin slices until they are too heavy for the air.
        proof: () => { let height = 0, weight = 0; const slice = h / 5000; while (weight + w * slice * 0.5 < p * 1000) { weight += w * slice; height += slice; } return height; },
      };
    },
  },
  {
    id: "gas-rule", name: "How many molecules, and how warm",
    spot: "A gas is shut in, and it is warmed, cooled, pumped up or partly let out. A pressure, a temperature or a share of the gas is asked.",
    teach: [
      "Two dials set the pressure in a tank. One is how many molecules there are in each bit of space. The other is how warm they are. Turn either one to twice its value, and the pressure doubles. Turn both, and it goes up four times.",
      "The first dial is easy to read. The second one has a trap. Imagine a measuring tape from which somebody has cut off the first 273 centimeters, and the numbers begin anew at the cut. You measure two small trees with it and read 27 and 57. Is the second tree twice as tall? No. The missing piece belongs to both of them. They are 300 and 330 centimeters tall, so the second is only a tenth taller.",
      "Celsius is such a tape. It begins where water freezes, and the 273 degrees below that are cut off. Put them back, and you have kelvins: 27 °C is 300 K, and 57 °C is 330 K. That is only a tenth more jiggling, so the pressure grows by a tenth.",
      "Every question of this kind is a before and an after. Ask of each dial by what factor it has changed. Then multiply the old pressure by both factors.",
    ],
    see: {
      demo: { widget: "atoms" },
      guess: "Set the box to 20 °C and let the number of hits settle. Now go to 900 °C. In kelvins that is four times as warm. Will there be four times as many hits?",
      saw: "Only about twice as many. If the counter showed 14 hits a second at first, it now settles near 28. (The first number depends a little on the size of your screen.) The atoms fly twice as fast, so they hit twice as often. But each hit is also twice as hard. Twice as many, each twice as hard: that is four times the pressure, just as the kelvins say.",
    },
    plan: [
      "Write down before and after: pressure, temperature, and how many molecules there are.",
      "Add 273 to every Celsius temperature.",
      "Find the factor for each dial that changed. Warmer or more crowded means a factor above 1.",
      "Multiply the old pressure by the factors, or solve for the one that is asked.",
      "Check the direction. Turn kelvins back into Celsius only if the question wants it.",
    ],
    say: {
      ask: "The weather gets twice as warm, from 10 °C to 20 °C. Does the pressure in my tires double?",
      points: ["Zero Celsius is not the point of no jiggling", "In kelvins it goes from 283 to 293", "That is only about 4 percent more", "So the pressure grows by about 4 percent"],
      model: "No. The 10 and the 20 count from the point where water freezes, and the molecules know nothing about that. Counted from where the jiggling is smallest, it goes from 283 to 293 kelvins. That is only about 4 percent more, so the pressure in the tire goes up by about 4 percent as well.",
    },
    step: "The gas rule on one line",
    make: (r, level): Made | null => {
      if (level === 1) {
        const p = r.pick([80, 100, 120, 150, 200, 240, 300, 400, 500]), thing = r.pick(["steel bottle", "storage tank", "strong glass flask", "thick rubber hose with closed ends", "closed boiler with nothing but air in it"].slice(0, p < 100 ? 3 : 5));
        if (r.chance(0.5)) {
          const out = r.chance(0.4), k = out ? r.pick([2, 3, 4, 5]) : r.pick([1.5, 2, 2.5, 3, 4]), q = out ? p / k : p * k, part = out ? ["half", "a third", "a quarter", "a fifth"][k - 2] : times(k);
          return {
            question: out ? `The gas in a ${thing} is at ${p} kPa. Some of it is let out, until only ${part} of the molecules ${k === 2 ? "are" : "is"} left. The temperature stays the same. What is the pressure now?` : `The gas in a ${thing} is at ${p} kPa. More gas is pumped in, until there are ${part} as many molecules. The temperature stays the same. What is the pressure now?`,
            right: { value: q, why: `${capital(part)} ${out ? "of" : "as many"} the molecules make ${part} ${out ? "of" : "as many"} the hits: ${p} ${out ? "/" : "×"} ${k} = ${num(q)} kPa.`.replace(/as many the/g, "as many") },
            wrong: [
              { value: out ? p * k : p / k, why: `That goes the wrong way. ${out ? "Fewer" : "More"} molecules must mean ${out ? "less" : "more"} pressure.`, mistake: "wrong-way", work: [`${p} ${out ? "×" : "/"} ${k} = ${num(out ? p * k : p / k)} kPa`] },
              { value: p, why: "The temperature is the same, that is true. But the number of molecules counts as well, and it has changed.", mistake: "one-of-two", work: [`Same temperature, so still ${p} kPa`] },
              ...(out ? [] : [{ value: p * (k + 1), why: `There are ${part} as many molecules in all. You counted the old ones once more on top.`, mistake: "wrong-way", work: [`${p} + ${p} × ${k} = ${num(p * (k + 1))} kPa`] }]),
            ],
            typed: { unit: "kPa", hint: "At one temperature, the pressure goes with the number of molecules." },
            solution: ["The space and the temperature stay the same, so each molecule hits the walls just as often and as hard as before.", `Now there ${out && k !== 2 ? "is" : "are"} ${part} ${out ? "of" : "as many"} the molecules, and so ${part} ${out ? "of" : "as many"} the hits.`.replace(/as many the/g, "as many"), `${p} ${out ? "/" : "×"} ${k} = ${num(q)} kPa.`],
            sense: `${out ? "Less" : "More"} gas, ${out ? "less" : "more"} pressure. Ordinary air is at about 100 kPa.`,
            proof: () => push(crowd(p, 300) * (out ? 1 / k : k), 300),
          };
        }
        const T1 = r.pick([200, 240, 250, 300, 320]), T2 = r.pick([200, 250, 300, 360, 400, 450, 500, 600]), q = (p * T2) / T1;
        if (Math.abs(T2 / T1 - 1) < 0.15) return null;
        return {
          question: `The gas in a ${thing} is at ${p} kPa and ${T1} K. It is ${T2 > T1 ? "heated" : "cooled"} to ${T2} K, and nothing gets in or out. What is the pressure now?`,
          right: { value: q, why: `The temperature is ${num(T2 / T1)} times what it was, and so is the pressure: ${p} × ${T2} / ${T1} = ${num(q)} kPa.` },
          wrong: [
            { value: (p * T1) / T2, why: `The fraction is turned over. The gas got ${T2 > T1 ? "warmer, so the pressure must go up" : "colder, so the pressure must go down"}.`, mistake: "wrong-way", work: [`${p} × ${T1} / ${T2} = ${num((p * T1) / T2)} kPa`] },
            { value: p + T2 - T1, why: `You ${T2 > T1 ? "added" : "took away"} the ${Math.abs(T2 - T1)} kelvins ${T2 > T1 ? "to" : "from"} the pressure. Kelvins and kilopascals are different things. What counts is by what factor the temperature changed.`, mistake: "wrong-way", work: [`${p} ${T2 > T1 ? "+" : "−"} ${Math.abs(T2 - T1)} = ${num(p + T2 - T1)} kPa`] },
            { value: p, why: "The number of molecules is the same, that is true. But they now fly at another speed.", mistake: "one-of-two", work: [`Same gas, so still ${p} kPa`] },
          ].filter((w) => w.value > 0),
          typed: { unit: "kPa", hint: "The temperatures are in kelvins already. By what factor did the temperature change?" },
          solution: ["Nothing gets in or out, so only the temperature counts, and it is given in kelvins already.", `It changes by the factor ${T2} / ${T1} = ${num(T2 / T1)}. The pressure changes by the same factor.`, `${p} × ${T2} / ${T1} = ${num(q)} kPa.`],
          sense: `${T2 > T1 ? "Warmer" : "Colder"} gas in the same box, so ${T2 > T1 ? "more" : "less"} pressure than ${p} kPa.`,
          proof: () => push(crowd(p, T1), T2),
        };
      }
      if (level === 2) {
        const [thing, story, p, t1, t2] = r.pick([
          ["spray can", "An empty spray can, closed, is forgotten in the sun", 100, r.pick([17, 20, 22, 27]), r.pick([50, 60, 70])], ["car tire", "A car tire gets hot on the highway", r.pick([300, 310, 320]), r.pick([10, 15, 20]), r.pick([45, 50, 60])],
          ["steel bottle", "A steel bottle of nitrogen stands near a fire", r.pick([8000, 10000, 15000]), r.pick([15, 20, 25]), r.pick([90, 120, 200])], ["glass jar", "A closed glass jar with nothing but air in it is put into a freezer", 100, r.pick([20, 25, 30]), r.pick([-18, -20, -25])],
          ["bicycle tire", "A bicycle stands outside on a winter night", r.pick([500, 600, 700]), r.pick([18, 20, 22]), r.pick([-5, -8, -12])], ["glass tube", "A sealed glass tube of argon is heated in an oven", r.pick([100, 110]), r.pick([20, 27]), r.pick([400, 500, 627])], ["diver's tank", "A diver's tank has been lying in the sun and is now in cold water", r.pick([20000, 22000]), r.pick([45, 50]), r.pick([4, 8, 12])],
        ] as const);
        const q = (p * K(t2)) / K(t1), warm = t2 > t1, c = (t: number) => (t < 0 ? `(${num(t)})` : num(t));
        if (r.chance(0.45)) {
          const shown = round(q, 3), t = (shown / p) * K(t1) - 273, C = num(Math.round(t * 10) / 10), kelvins = num(Math.round((t + 273) * 10) / 10);
          // Near zero Celsius an answer rounded to a whole kelvin would already count as wrong.
          if (Math.abs(t) < 18) return null;
          return {
            question: `The gas in a ${thing} is at ${num(p)} kPa and ${t1} °C. Nothing gets in or out, and the space stays the same. Later the pressure is ${num(shown)} kPa. What is the temperature now, in °C?`,
            right: { value: t, why: `${t1} °C is ${K(t1)} K. The pressure changed by the factor ${num(shown / p, 4)}, so the temperature is ${K(t1)} × ${num(shown / p, 4)} = ${kelvins} K, or ${C} °C.` },
            wrong: [
              { value: t + 273, why: "That is right, but in kelvins. The question asks for degrees Celsius.", mistake: "stopped-early", work: [`${K(t1)} × ${num(shown)} / ${num(p)} = ${kelvins} K`] },
              { value: (t1 * shown) / p, why: `You used ${t1} °C as it stands. Celsius does not count from the point where the jiggling is smallest.`, mistake: "celsius-ratio", work: [`${t1} × ${num(shown)} / ${num(p)} = ${num((t1 * shown) / p)} °C`] },
              { value: (K(t1) * p) / shown - 273, why: `The fraction is turned over. The pressure went ${warm ? "up, so the gas must be warmer" : "down, so the gas must be colder"}.`, mistake: "wrong-way", work: [`${K(t1)} × ${num(p)} / ${num(shown)} = ${tenths((K(t1) * p) / shown)} K`, `${tenths((K(t1) * p) / shown)} − 273 = ${tenths((K(t1) * p) / shown - 273)} °C`] },
            ],
            typed: { unit: "°C", hint: "Turn the first temperature into kelvins. The temperature changes by the same factor as the pressure. At the end go back to Celsius." },
            solution: [`Before: ${num(p)} kPa at ${t1} + 273 = ${K(t1)} K.`, `Nothing gets in or out, so temperature and pressure change by the same factor: ${num(shown)} / ${num(p)} = ${num(shown / p, 4)}.`, `The temperature is now ${K(t1)} × ${num(shown / p, 4)} = ${kelvins} K.`, `In Celsius that is ${kelvins} − 273 = ${C} °C.`],
            sense: `The pressure went ${warm ? "up, so it must be warmer" : "down, so it must be colder"} than ${t1} °C.`,
            proof: () => solve((x) => push(crowd(p, K(t1)), x) - shown, 1, 3000) - 273,
          };
        }
        return {
          question: `${story}. The gas in the ${thing} goes from ${t1} °C to ${num(t2)} °C. Nothing gets in or out, and the space stays the same. At first it is at ${num(p)} kPa. What is the pressure at the end?`,
          right: { value: q, why: `${t1} °C is ${K(t1)} K and ${num(t2)} °C is ${K(t2)} K. The pressure goes with the kelvins: ${num(p)} × ${K(t2)} / ${K(t1)} = ${num(q)} kPa.` },
          wrong: [
            { value: (p * t2) / t1, why: `You compared ${num(t2)} with ${t1}. ${t2 < 0 ? "That even gives a pressure below zero, which cannot be." : "Celsius numbers do not start where the jiggling does."}`, mistake: "celsius-ratio", work: [`${num(p)} × ${c(t2)} / ${t1} = ${num((p * t2) / t1)} kPa`] },
            { value: (p * K(t1)) / K(t2), why: `The fraction is turned over. The gas gets ${warm ? "warmer, so the pressure must go up" : "colder, so the pressure must go down"}.`, mistake: "wrong-way", work: [`${num(p)} × ${K(t1)} / ${K(t2)} = ${num((p * K(t1)) / K(t2))} kPa`] },
            { value: K(t2), why: `${K(t2)} is the new temperature in kelvins. The question asks for the pressure.`, mistake: "stopped-early", work: [`${num(t2)} + 273 = ${K(t2)}`] },
            { value: p + t2 - t1, why: "You changed the pressure by as many kilopascals as there are degrees. What counts is the factor, not the difference.", mistake: "wrong-way", work: [`${num(p)} ${warm ? "+" : "−"} ${Math.abs(t2 - t1)} = ${num(p + t2 - t1)} kPa`] },
          ],
          typed: { unit: "kPa", hint: "Add 273 to each temperature. By what factor did it change?" },
          solution: [`Turn both into kelvins: ${t1} + 273 = ${K(t1)} K, and ${num(t2)} + 273 = ${K(t2)} K.`, `The temperature changes by the factor ${K(t2)} / ${K(t1)} = ${num(K(t2) / K(t1), 4)}.`, `The molecules are the same, in the same space, so the pressure changes by the same factor: ${num(p)} × ${K(t2)} / ${K(t1)} = ${num(q)} kPa.`],
          sense: t2 < 0 ? "By the Celsius numbers the pressure would be below zero, and there is no such thing." : `By the Celsius numbers it would be ${num(t2 / t1)} times the old pressure, and that is far off.`,
          proof: () => push(crowd(p, K(t1)), K(t2)),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [thing, p1, t1, p2, t2] = r.pick([
          ["The argon in a welder's bottle", r.pick([15000, 18000, 20000]), r.pick([27, 30, 35]), r.pick([5000, 8000, 10000]), r.pick([5, 8, 12])], ["The air in a diver's tank", r.pick([20000, 22000]), r.pick([35, 40, 45]), r.pick([5000, 6000, 9000]), r.pick([4, 7, 10])],
          ["The air in a car tire with a slow leak", r.pick([320, 330, 340]), r.pick([12, 15, 18]), r.pick([240, 260, 280]), r.pick([40, 45, 50])], ["The gas in a tank in a field", r.pick([400, 600, 900]), r.pick([-10, -5, 2]), r.pick([200, 300]), r.pick([30, 33, 38])],
        ] as const);
        const share = (100 * p2 * K(t1)) / (p1 * K(t2)), who = r.pick(PEOPLE);
        return {
          question: `${thing} is at ${num(p1)} kPa and ${num(t1)} °C. Some days later ${who} measures again. Now it is at ${num(p2)} kPa and ${num(t2)} °C. What share of the gas is still there, in percent?`,
          right: { value: share, why: `The pressure is ${num(p2 / p1)} of what it was. A part of that comes from the temperature, a factor of ${num(K(t2) / K(t1))}. So the molecules are ${num(p2 / p1)} / ${num(K(t2) / K(t1))} = ${num(share / 100)} of what they were.` },
          wrong: [
            { value: (100 * p2) / p1, why: "That would be right at the same temperature. But the gas is " + (t2 > t1 ? "warmer now, so fewer molecules are enough for this pressure." : "colder now, so it takes more molecules to make this pressure."), mistake: "one-of-two", work: [`${num(p2)} / ${num(p1)} = ${num(p2 / p1)}, so ${num((100 * p2) / p1)}%`] },
            { value: (100 * p2 * K(t2)) / (p1 * K(t1)), why: `The factor for the temperature is turned over. ${t2 > t1 ? "Warm molecules push harder, so there are fewer of them than the pressure suggests, not more." : "Cold molecules push less, so there are more of them than the pressure suggests, not fewer."}`, mistake: "wrong-way", work: [`${num(p2 / p1)} × ${K(t2)} / ${K(t1)} = ${num((p2 * K(t2)) / (p1 * K(t1)))}, so ${num((100 * p2 * K(t2)) / (p1 * K(t1)))}%`] },
            { value: 100 - share, why: "That is the share that has gone. The question asks for what is still there.", mistake: "stopped-early", work: [`100 − ${num(share)} = ${num(100 - share)}%`] },
            ...(t1 > 0 ? [{ value: (100 * p2 * t1) / (p1 * t2), why: "You used the Celsius numbers. Both have to be turned into kelvins first.", mistake: "celsius-ratio", work: [`${num(p2)} × ${t1} / (${num(p1)} × ${t2}) = ${num((p2 * t1) / (p1 * t2))}, so ${num((100 * p2 * t1) / (p1 * t2))}%`] }] : []),
          ],
          typed: { unit: "%", hint: "Two things changed: how many molecules there are, and how warm they are. p goes with n × T, so n goes with p ÷ T." },
          solution: [`In kelvins: ${num(t1)} °C is ${K(t1)} K, and ${num(t2)} °C is ${K(t2)} K.`, "The pressure goes with n × T. So the number of molecules goes with p ÷ T.", `Before: ${num(p1)} / ${K(t1)} = ${num(p1 / K(t1), 4)}. After: ${num(p2)} / ${K(t2)} = ${num(p2 / K(t2), 4)}.`, `The share that is left is ${num(p2 / K(t2), 4)} / ${num(p1 / K(t1), 4)} = ${num(share / 100)}, which is ${num(share)}%.`],
          sense: `By the pressure alone it would look like ${num((100 * p2) / p1)}%. ${t2 > t1 ? "The gas is warmer now and pushes harder, so there is less of it than that." : "The gas is colder now and pushes less, so there is more of it than that."}${p1 > 10000 ? " (Gas that is packed so tightly follows the rule only to within a few percent.)" : ""}`,
          proof: () => (100 * solve((n) => push(n, K(t2)) - p2, 0, 1e29)) / crowd(p1, K(t1)),
        };
      }
      if (kind === 1) {
        const [p1, t1] = [r.pick([98, 100, 102]), r.pick([7, 12, 17, 22, 27])], [height, p2, t2] = r.pick([[5.5, 50, -20], [8, 36, -37], [10, 26, -50], [12, 19, -56], [16, 10, -56], [20, 5.5, -56]] as const), V = r.pick([2, 3, 4, 5, 6, 10]), grown = (p1 * K(t2)) / (p2 * K(t1)), end = V * grown;
        return {
          question: `A weather balloon holds ${V} m³ of helium on the ground, at ${p1} kPa and ${t1} °C. It is soft, so the gas inside always has the pressure of the air around it. At ${height} km that is ${p2} kPa, at ${num(t2)} °C. How large is the balloon there, in m³?`,
          right: { value: end, why: `The pressure is ${num(p1 / p2)} times lower, which makes it that much larger. The cold makes it smaller, by the factor ${K(t2)} / ${K(t1)} = ${num(K(t2) / K(t1))}. Together: ${num(end)} m³.` },
          wrong: [
            { value: (V * p1) / p2, why: "That would be right at the same temperature. But up there the gas is colder, and slower molecules need less room.", mistake: "one-of-two", work: [`${V} × ${p1} / ${p2} = ${num((V * p1) / p2)} m³`] },
            { value: (V * p1 * K(t1)) / (p2 * K(t2)), why: "The factor for the temperature is turned over. Cold gas takes less room, not more.", mistake: "wrong-way", work: [`${V} × ${p1} / ${p2} × ${K(t1)} / ${K(t2)} = ${num((V * p1 * K(t1)) / (p2 * K(t2)))} m³`] },
            { value: (V * p2 * K(t1)) / (p1 * K(t2)), why: "The whole thing is turned over. With less pressure around it, the balloon must grow.", mistake: "wrong-way", work: [`${V} × ${p2} / ${p1} × ${K(t1)} / ${K(t2)} = ${num((V * p2 * K(t1)) / (p1 * K(t2)))} m³`] },
            { value: grown, why: `${num(grown)} is how many times larger it gets. It started with ${V} m³.`, mistake: "stopped-early", work: [`${num(p1 / p2)} × ${num(K(t2) / K(t1))} = ${num(grown)}`] },
          ],
          typed: { unit: "m³", hint: "No helium gets out. In p = a fixed number × n × T, n is the number in each cubic meter. When the balloon grows, n goes down. What must n be up there?" },
          solution: [`In kelvins it goes from ${K(t1)} K to ${num(t2)} + 273 = ${K(t2)} K.`, "p goes with n × T, and n is the number of molecules in each cubic meter. So n goes with p ÷ T.", `Up there n is (${p2} / ${K(t2)}) ÷ (${p1} / ${K(t1)}) = ${num(1 / grown, 4)} of what it was.`, `The molecules are the same, so they fill 1 / ${num(1 / grown, 4)} = ${num(grown, 4)} times the space: ${V} × ${num(grown, 4)} = ${num(end)} m³.`],
          sense: "That is why weather balloons are let go while they are still small. They grow and grow on the way up, and in the end they burst.",
          proof: () => { const all = crowd(p1, K(t1)) * V; return solve((v) => p2 - push(all / v, K(t2)), V, V * 60); },
        };
      }
      const [story, cold, warm] = r.pick([["A living room was cold after a holiday. Now it is heated", r.pick([3, 5, 8, 10]), r.pick([20, 22, 24])], ["An oven with a narrow gap in its door is heated", r.pick([17, 20, 27]), r.pick([127, 227, 327, 427])], ["A sauna is heated with its door a little open", r.pick([15, 18, 20]), r.pick([80, 90, 100])], ["The air in a hot-air balloon, which is open at the bottom, is heated", r.pick([5, 10, 15, 20]), r.pick([90, 100, 110])], ["A greenhouse with open cracks warms up on a sunny morning", r.pick([5, 8, 10]), r.pick([30, 35, 40])]] as const);
      const gone = 100 * (1 - K(cold) / K(warm));
      return {
        question: `${story}, from ${cold} °C to ${warm} °C. The air can get out, so the pressure inside stays the same as outside. What share of the molecules leaves, in percent?`,
        right: { value: gone, why: `For the same pressure at ${num(K(warm) / K(cold))} times the temperature, only ${K(cold)} / ${K(warm)} = ${num(K(cold) / K(warm))} of the molecules are needed. The other ${num(gone)}% leave.` },
        wrong: [
          { value: 100 - gone, why: "That is the share that stays. The question asks for the share that leaves.", mistake: "stopped-early", work: [`${K(cold)} / ${K(warm)} = ${num(K(cold) / K(warm))}, so ${num(100 - gone)}%`] },
          { value: 100 * (1 - cold / warm), why: "You compared the Celsius numbers. Turn both into kelvins first.", mistake: "celsius-ratio", work: [`${cold} / ${warm} = ${num(cold / warm)}`, `1 − ${num(cold / warm)} = ${num(1 - cold / warm)}, so ${num(100 * (1 - cold / warm))}%`] },
          { value: 100 * (K(warm) / K(cold) - 1), why: `The temperature grows by that much. But the share is taken of all the molecules that were there at first, and the ones that stay are ${K(cold)} / ${K(warm)} of them.`, mistake: "wrong-way", work: [`${K(warm)} / ${K(cold)} − 1 = ${num(K(warm) / K(cold) - 1)}, so ${num(100 * (K(warm) / K(cold) - 1))}%`] },
        ],
        typed: { unit: "%", hint: "The pressure stays the same, and it goes with n × T. If T goes up by some factor, what must happen to n? Keep three digits until the end." },
        solution: [`In kelvins: from ${K(cold)} K to ${K(warm)} K. That is ${num(K(warm) / K(cold), 4)} times as warm.`, "The pressure is n × T times a fixed number, and it stays the same. So n must go down by the same factor.", `What stays is ${K(cold)} / ${K(warm)} = ${num(K(cold) / K(warm), 4)} of the molecules.`, `So 1 − ${num(K(cold) / K(warm), 4)} = ${num(gone / 100, 3)} of them leave, which is ${num(gone)}%.`],
        sense: story.includes("balloon") ? "That is why it flies: the bag holds less air than the same space outside, so it is lighter." : "Warming does not make it fuller. It makes it emptier, and nobody notices.",
        proof: () => { const before = crowd(100, K(cold)); return 100 * (1 - solve((n) => push(n, K(warm)) - 100, 0, before) / before); },
      };
    },
  },
  {
    id: "squeeze", name: "Squeezing heats, swelling cools", concept: true,
    spot: "A gas is squeezed quickly, or it pushes something away: pumps, engines, spray, wind over mountains, clouds.",
    teach: [
      "Think of table tennis. Move your paddle toward the ball, and it comes back faster than it arrived. Draw the paddle back at the touch, and the ball drops off it slowly. A wall that comes in gives speed to every atom that hits it. A wall that draws back takes speed away.",
      "There is an account behind this. To push a piston into a gas you have to work, for the gas pushes back. The energy of your work must go somewhere, and it goes into the jiggling. When the gas pushes a piston or the air around it away, the gas does the work, and it pays with its own jiggling. It gets colder, though no cold came in.",
      "Why does it matter whether you go quickly? A warm gas passes its extra energy on to the walls. Squeeze slowly, and it leaks away as fast as you put it in, so the gas stays at the temperature of the room. Squeeze quickly, and there is no time for that.",
    ],
    see: {
      demo: { plot: "squeeze" },
      guess: "Set the space left to 0.5 and read off the pressure for the slow and the quick squeeze. Now guess for 0.25: with a quarter of the space, will the quick one be twice as high as before?",
      saw: "It is more than that. At half the space the quick squeeze gives 2.6 times the pressure, at 114 °C. At a quarter it gives 7.0 times, at 237 °C. So halving the space once more makes it 2.6 times as high again, and not only twice. Slowly it is just 2 and then 4. The quick one gains more at every step, because the gas is more crowded and also hotter.",
    },
    plan: [
      "Ask what moves: is something pressing into the gas, or is the gas pushing something away?",
      "Pressed in: the atoms bounce back faster, and the gas gets warmer.",
      "Pushing away: they bounce back slower, and the gas gets colder.",
      "Ask whether there is time for heat to leak in or out. If there is, the temperature evens out again.",
      "Nothing moves away and nothing presses in? Then this effect is not there.",
    ],
    say: {
      ask: "Clouds form in rising air. But why should air get cold just because it rises?",
      points: ["Higher up the pressure around it is lower", "So the rising air swells and pushes the air around it away", "Pushing takes energy, and it comes from the jiggling of its own molecules", "Slower molecules mean colder air, and then water vapor gathers into drops"],
      model: "Higher up the air around it presses less, so the rising air swells. To swell it has to push the other air out of the way, and that takes energy. The energy comes from the motion of its own molecules. They get slower, so the air gets colder. When it is cold enough, water molecules stick together when they meet, and a cloud appears.",
    },
    step: "A ball and a moving wall",
    make: (r, level) => {
      if (level === 1 && r.chance(0.4)) return paddle(r, true);
      if (level === 2 && r.chance(0.4)) return paddle(r, false);
      if (level === 3 && r.chance(0.35)) return thenCool(r);
      return squeezeCases(r, level);
    },
  },
  {
    id: "same-molecules", name: "New arrangement or new substance", concept: true,
    spot: "Something melts, freezes, boils, dissolves, burns or rusts, and the question is what has become of the molecules, or how much room or weight there is afterward.",
    teach: [
      "Imagine a dance hall full of couples. First they stand in rows, every couple in its place. Then the music starts, and they turn and slip past each other. Then the doors open, and they run out into the park. Rows, crowd, park: that is ice, water, vapor. It looks different each time, and all the time every couple holds hands.",
      "Now somebody calls: change partners! That is a chemical reaction. The people are the same as before, but the couples are new. When wax burns, its carbon and hydrogen let go of each other and join with oxygen. What comes out, carbon dioxide and water, is not wax in any form.",
      "Nobody gets lost in either case. Count the atoms before and after, and the numbers agree. So the weights agree as well, if you also catch the gases.",
      "One arrangement is special. In ice the molecules hold hands at arm's length, in rings with a hole in the middle. When the rings break, the holes fill up. So water takes less room than ice. Freeze it, and it needs about 9% more.",
    ],
    see: {
      demo: { plot: "boilstrip" },
      guess: "One kilogram of water is one liter, 0.001 cubic meters. Along the bottom of this graph is the room it takes while it turns into steam. Leave the temperature at 100 °C and look at the curve called Cooler. It runs flat as long as there is still water left, and bends down where the last drop has become steam. Guess first: will the steam need 10 times as much room as the water, 100 times, or over 1,000 times?",
      saw: "The flat part ends at about 1.7 cubic meters. That is 1,700 times the room of the water. No molecule has grown and none was added. They only fly about 12 times as far apart as before, and 12 × 12 × 12 is about 1,700. (What else the graph can tell comes much later in the course.)",
    },
    plan: [
      "Name the molecules before the change.",
      "Name them afterward. Are they still whole, and the same?",
      "The same: only the arrangement is new. Look at distances and at how freely they move.",
      "Different: atoms have changed partners, and it is a new substance.",
      "Count every atom in and out, also those that come from the air or go into it.",
    ],
    say: {
      ask: "Steam, ice and water look so different. How can you say that they are the same thing?",
      points: ["All three are made of the same molecules, two hydrogens and one oxygen", "Only the arrangement and the motion differ", "You can go from one to the other and back by warming and cooling", "In a reaction such as burning you cannot go back that way, because the atoms have new partners"],
      model: "All three are made of the same small groups, one oxygen with two hydrogens. In ice they stand in a fixed pattern, in water they slip past each other, and in steam they fly alone. I can go from one to the other and back only by warming and cooling. If I burn something, that does not work, because there the atoms have changed partners.",
    },
    step: "Solid, liquid, gas",
    make: (r, level) => {
      if (level === 1 && r.chance(0.45)) return whichChange(r);
      if (level === 2 && r.chance(0.35)) return iceRoom(r);
      return changeCases(r, level);
    },
  },
  {
    id: "balance", name: "A standstill can be two busy flows", concept: true,
    spot: "Nothing changes any more in a closed place: a level, a weight, the amount dissolved. Or something disturbs such a balance.",
    teach: [
      "Open the tap of a bathtub and pull the plug as well. The water rises at first. But the deeper it gets, the harder it presses at the drain, and the faster it runs out. After a while as much runs out as comes in, and the level stands still. The level is quiet. The water is not.",
      "A closed jar works in the same way. Molecules leave the water at a steady rate, which depends on how warm it is. How many come back depends on how crowded the air above has become. At first few return. The air fills up, more and more return, and in the end the two flows are equal.",
      "So ask two things about every balance: what sets the rate of leaving, and what sets the rate of return? If you change one of them, the balance tips, and things move until the flows are equal again, at a new level.",
      "Salt in water is the same story. Ions leave the crystal, and the more of them swim around, the more come back.",
    ],
    see: {
      demo: { plot: "vaporcurve" },
      guess: "Think of a closed jar with water and nothing but its vapor above it. The rising curve shows how hard the vapor pushes once as many molecules come back as leave, at each temperature. (1 bar is 100 kPa.) Use the flat line as a ruler: set it to 0.5 bar and read off where it crosses the curve. How much warmer must the jar be for twice that pressure: twice as warm, or only a little warmer?",
      saw: "The lines cross at 81 °C for 0.5 bar and at 100 °C for 1 bar. Only 19 degrees more, and the vapor pushes twice as hard, mostly because it is nearly twice as crowded. Warm water lets many more molecules go, so the air above fills up until just as many return. It is a new balance, busier than the old one, and again nothing seems to move. (Where the lines cross, water boils. That is why the graph says so.)",
    },
    plan: [
      "Name the two flows: who leaves, and who comes back?",
      "Ask what each flow depends on. Leaving goes with the warmth and the surface, coming back with how crowded it is outside.",
      "Equal flows: nothing changes in total, though single molecules change places all the time.",
      "If something was changed, ask which flow it changed at once. Follow it until the two are equal again.",
    ],
    say: {
      ask: "If water keeps leaving a glass in a closed jar, why does the glass not go dry?",
      points: ["Molecules leave all the time, that is true", "But they stay in the jar, and some hit the water and stick", "The more vapor there is, the more come back", "In the end as many return as leave"],
      model: "Molecules do leave the water all the time. But in a closed jar they cannot go far. They fly around above the water, and now and then one hits it and stays. The more of them there are in the air, the more often that happens. After a while just as many come back as leave, and then the level stands still.",
    },
    step: "Traffic at the water's surface",
    make: (r, level) => {
      if (level !== 1 && r.chance(level === 2 ? 0.3 : 0.25)) return level === 2 ? dampAir(r) : dryingTime(r);
      return balanceCases(r, level);
    },
  },
  {
    id: "fast-leave", name: "The fast ones get away",
    concept: true,
    spot: "Something wet cools, dries or evaporates below its boiling point: sweat, wind on a wet skin, soup, steam that burns.",
    teach: [
      "Five children compare their pocket money: 2, 3, 4, 5 and 16 dollars. On average that is 6. Now the one with 16 goes home. The other four have lost nothing, and yet the average drops to 3.50. That is how evaporation cools. The molecules with the most energy leave, and the average of those who stay goes down.",
      "Why the ones with the most? Because leaving costs something. A molecule at the surface is held by its neighbors, and only one that is moving very fast can break free. There are always a few of those, even in cold water. So a puddle dries up without ever boiling.",
      "It also runs backward. A molecule of vapor that falls into the water is pulled in by the others, faster and faster, and brings all that energy back. So whatever stops the return makes things colder: wind, dry air, a pump. And whatever brings the molecules back keeps them warm: a lid, damp air.",
    ],
    see: {
      demo: { plot: "gasspeeds" },
      guess: "These are the speeds of the molecules in nitrogen, the main part of air. At 300 K, read the curve at 1,000 m/s. Then warm it to 600 K, twice as warm. Will there be twice as many molecules near 1,000 m/s?",
      saw: "Near 1,000 m/s it goes from about 1% to about 6%, six times as many. A bit of warmth changes the middle of the crowd only a little and its fast end a lot. In water it is the fast end that gets away. That is why warm water dries so much faster.",
    },
    plan: [
      "Ask who can leave: only the few with enough energy.",
      "Ask what is left behind: a crowd that is slower on average, so colder.",
      "Ask what happens to those that left. Do they come back and bring their energy, or are they carried off?",
      "Put it together: more leaving than returning cools, more returning than leaving warms.",
    ],
    say: {
      ask: "Why does sweating help on a dry day, and hardly at all in a steam bath?",
      points: ["The fastest water molecules leave the skin and take energy along", "Those that stay are slower, so the skin is cooled", "In damp air just as many molecules come back", "They bring the energy back with them"],
      model: "The sweat on my skin loses its fastest molecules, and what stays behind is cooler. That cools me. In dry air hardly any of them come back. In a steam bath the air is already full of water molecules. As many land on my skin as leave it, and each one brings its energy back. So the sweat only drips, and I stay hot.",
    },
    step: "Why the water gets colder",
    make: (r, level) => {
      if (level === 1 && r.chance(0.4)) return leaver(r);
      if (level === 3 && r.chance(0.3)) return sweat(r);
      return leavingCases(r, level);
    },
  },
  {
    id: "whole-pieces", name: "Atoms join as whole pieces",
    spot: "Grams of two substances that join are given or asked, or you have to find out from weights how many atoms go together.",
    teach: [
      "Think of a workshop that sells bolts with nuts on them, in closed bags. You cannot look inside, but you can read the label: 400 grams of bolts with 200 grams of nuts, or 400 grams of bolts with 400 grams of nuts. A bag with 300 grams of nuts never turns up. What does that tell you? That nuts come as whole things, and that each bolt has one nut on it or two.",
      "Chemists found out about atoms in just this way, long before anyone could see one. 12 grams of carbon take 16 grams of oxygen or 32, and nothing in between. So oxygen comes in pieces, one for each carbon atom or two.",
      "To count with weights you need the weight of one piece. Take a hydrogen atom as 1. Then carbon weighs 12, nitrogen 14, oxygen 16. So 12 grams of carbon and 16 grams of oxygen hold equally many atoms. Divide any weight by the weight of one atom, and you have a number that you can compare.",
      "Nothing is lost on the way. What goes in as grams comes out as grams, only with new partners.",
    ],
    plan: [
      "Divide each weight in grams by the weight of one atom. That gives numbers of atoms, counted in equal heaps.",
      "Compare these numbers: how many of one kind for each of the other?",
      "Or start from the formula, and find how many heaps of the second kind are needed.",
      "Multiply by the weight of one atom to get back to grams.",
      "Check the total: all grams that went in must come out.",
    ],
    say: {
      ask: "Nobody in 1800 could see an atom. How could they know that matter comes in pieces?",
      points: ["They weighed what joins with what", "The amounts came in fixed proportions", "When two elements make two substances, the amounts are in plain ratios such as 1 to 2", "That is what you get if whole pieces join, one or two at a time"],
      model: "They weighed what goes into a substance. For the same carbon there was either one amount of oxygen or exactly twice that, never anything in between. If matter were smooth like a cream, any amount would do. But if it comes in pieces, a carbon atom can take one oxygen or two, and never one and a half. That fits just what they measured.",
    },
    step: "Hydrogen and oxygen on the scale",
    make: (r, level): Made | null => {
      if (level === 1) {
        const [name, formula, a, b] = r.pick(COMPOUNDS), [first, second] = r.chance(0.5) ? [a, b] : [b, a], k = r.pick([0.5, 1, 2, 3, 4, 5, 10]);
        const given = first[1] * first[2] * k, need = second[1] * second[2] * k;
        if (given < 2 || Math.abs(need / given - 1) < 0.08) return null;
        const count = (n: number, of: string) => `${n} ${of} ${n === 1 ? "atom" : "atoms"}`;
        return {
          question: `In ${name}, ${formula}, there ${a[1] === 1 ? "is" : "are"} ${count(a[1], a[0])} for ${b[1] === 1 ? "each" : `every ${b[1]}`} ${b[0]} ${b[1] === 1 ? "atom" : "atoms"}. (Weight of one atom: ${a[0]} ${a[2]}, ${b[0]} ${b[2]}.) How many grams of ${second[0]} join with ${num(given)} g of ${first[0]}?`,
          right: { value: need, why: `By weight ${first[1] * first[2]} parts of ${first[0]} go with ${second[1] * second[2]} parts of ${second[0]}. So ${num(given)} g take ${num(given)} × ${second[1] * second[2]} / ${first[1] * first[2]} = ${num(need)} g.` },
          wrong: [
            ...(a[1] * b[1] > 1 ? [{ value: (given * second[2]) / first[2], why: `You compared one atom with one atom. But in ${formula} they are not one to one.`, mistake: "one-of-two", work: [`${num(given)} × ${second[2]} / ${first[2]} = ${num((given * second[2]) / first[2])} g`] }] : []),
            { value: given, why: `You took equal weights. But ${an(first[0])} atom and ${an(second[0])} atom do not weigh the same.`, mistake: "weight-is-number", work: [`${num(given)} g with ${num(given)} g`] },
            { value: (given * first[1] * first[2]) / (second[1] * second[2]), why: `The fraction is turned over. In ${formula} the ${second[1] * second[2] > first[1] * first[2] ? "greater" : "smaller"} part of the weight is ${second[0]}.`, mistake: "wrong-way", work: [`${num(given)} × ${first[1] * first[2]} / ${second[1] * second[2]} = ${num((given * first[1] * first[2]) / (second[1] * second[2]))} g`] },
            { value: given + need, why: `That is the weight of all the ${name.split(",")[0]} you get. The question asks for the ${second[0]} alone.`, mistake: "stopped-early", work: [`${num(given)} + ${num(need)} = ${num(given + need)} g`] },
          ],
          typed: { unit: "g", hint: `Weigh one little group ${formula}: how much ${first[0]} is in it, and how much ${second[0]}?` },
          solution: [`Look at one group ${formula}. It has ${first[1]} × ${first[2]} = ${first[1] * first[2]} parts of ${first[0]} and ${second[1]} × ${second[2]} = ${second[1] * second[2]} parts of ${second[0]}, by weight.`, `Every other amount has the same proportion. ${num(given)} g of ${first[0]} is ${num(k)} × ${first[1] * first[2]} g.`, `So it takes ${num(k)} × ${second[1] * second[2]} = ${num(need)} g of ${second[0]}.`],
          sense: `Together they make ${num(given)} + ${num(need)} = ${num(given + need)} g of ${name.split(",")[0]}. Nothing is lost.`,
          // Another way: build groups one by one, a thousandth of a gram at a time, until the first substance is used up.
          proof: () => { let used = 0, taken = 0; const unit = given / 1000 / first[1]; while (used < given - unit / 2) { for (let i = 0; i < first[1]; i++) used += unit; for (let i = 0; i < second[1]; i++) taken += (unit * second[2]) / first[2]; } return taken; },
        };
      }
      if (level === 2) {
        const [x, y, wx, wy, all] = r.pick([
          ["nitrogen", "oxygen", 14, 16, [[1, 1], [1, 2], [2, 1], [2, 3], [2, 5]]], ["iron", "oxygen", 56, 16, [[1, 1], [2, 3], [3, 4]]], ["copper", "oxygen", 64, 16, [[1, 1], [2, 1]]], ["sulfur", "oxygen", 32, 16, [[1, 2], [1, 3]]],
          ["carbon", "hydrogen", 12, 1, [[1, 4], [2, 6], [3, 8], [1, 2], [1, 1]]], ["hydrogen", "oxygen", 1, 16, [[2, 1], [1, 1]]], ["carbon", "oxygen", 12, 16, [[1, 1], [1, 2]]],
        ] as const);
        const [i, j] = r.pick<readonly [number, number]>(all), k = r.pick([0.25, 0.5, 1, 1.5, 2, 3]), gx = i * wx * k, gy = j * wy * k, g = gcd(i, j), p = i / g, q = j / g;
        const text = (m: number, n: number) => `${m} ${x} to ${n} ${y}`, id = (m: number, n: number) => { const d = gcd(m, n); return `${m / d}:${n / d}`; };
        const grams = plain(gx, gy);
        const wrong = ([
          [q, p, `You have the right numbers in the wrong places. ${num(gx)} / ${wx} belongs to ${x}, and ${num(gy)} / ${wy} to ${y}.`, "wrong-way", [`${num(gx)} / ${wx} = ${num(gx / wx)} and ${num(gy)} / ${wy} = ${num(gy / wy)}`, `Written down the wrong way around: ${q} to ${p}`]],
          ...(grams ? [[grams[0], grams[1], `That is the ratio of the grams. But ${an(x)} atom weighs ${wx} and ${an(y)} atom ${wy}, so equal weights are not equal numbers.`, "weight-is-number", [`${num(gx)} g and ${num(gy)} g, so ${grams[0]} to ${grams[1]}`]]] : []),
          [1, 1, `One to one would be the simplest. But then ${num(gx)} g of ${x} would take ${num((gx * wy) / wx)} g of ${y}, and here it is ${num(gy)} g.`, "one-of-two", [`${num(gx)} / ${wx} = ${num(gx / wx)}, and the ${y} the same`]],
          [p, q + 1, `Then there would be ${num(((q + 1) * gx * wy) / (p * wx))} g of ${y}, and there are only ${num(gy)} g.`, "any-amount", ["A little more or less does not matter"]],
          [p + 1, q, `Then ${num(gy)} g of ${y} would go with ${num(((p + 1) * gy * wx) / (q * wy))} g of ${x}, and there are only ${num(gx)} g.`, "any-amount", ["A little more or less does not matter"]],
        ] as [number, number, string, string, string[]][]).filter(([m, n]) => m <= 40 && n <= 40 && id(m, n) !== id(p, q));
        return {
          question: `${num(gx)} g of ${x} ${r.pick(["join", "go together"])} with exactly ${num(gy)} g of ${y}. (Weight of one atom: ${x} ${wx}, ${y} ${wy}.) How many atoms of each kind go together, in the smallest whole numbers?`,
          right: { text: text(p, q), value: id(p, q), why: `Counted in equal heaps of atoms, ${x} is ${num(gx)} / ${wx} = ${num(gx / wx)} and ${y} is ${num(gy)} / ${wy} = ${num(gy / wy)}. That is ${p} to ${q}.` },
          wrong: wrong.map(([m, n, why, mistake, work]) => ({ text: text(m, n), value: id(m, n), why, mistake, work })),
          solution: ["Equal weights are not equal numbers, so first turn the grams into numbers. Divide by the weight of one atom.", `${capital(x)}: ${num(gx)} / ${wx} = ${num(gx / wx)}. ${capital(y)}: ${num(gy)} / ${wy} = ${num(gy / wy)}. Each is a number of equal heaps of atoms.`, gx / wx === p ? `So there are ${p} ${x} for every ${q} ${y}.` : `Now compare: ${num(gx / wx)} to ${num(gy / wy)} is the same as ${p} to ${q}.`],
          sense: `Go back the other way: ${p} × ${wx} = ${p * wx} for the ${x} and ${q} × ${wy} = ${q * wy} for the ${y}. And ${num(gx)} g to ${num(gy)} g is the same proportion as ${p * wx} to ${q * wy}.`,
          // Another way: try every small group and see whose weights have the right proportion.
          proof: () => { for (let size = 2; size < 20; size++) for (let m = 1; m < size; m++) if (Math.abs((m * wx) / ((size - m) * wy) - gx / gy) < 1e-9) return id(m, size - m); return "none"; },
        };
      }
      if (r.chance(0.5)) {
        const c = r.pick([2, 3, 4, 5, 6, 8, 10]), o = r.int(c + 1, 2 * c - 1), two = o - c, one = c - two, ask = r.pick([[one, 28, "carbon monoxide, CO", "CO", two, 44], [two, 44, "carbon dioxide, CO₂", "CO₂", one, 28]] as const), [n, w, name, sign, m, v] = ask, grams = n * w;
        return {
          question: `${num(12 * c)} g of charcoal, which is carbon, burn in a closed box with ${num(16 * o)} g of oxygen. Both are used up completely. There is too little oxygen for carbon dioxide alone, so some carbon monoxide forms too. How many grams of ${name}, are there? (Carbon atoms weigh 12, oxygen atoms 16.)`,
          right: { value: grams, why: `There are ${c} heaps of carbon and ${o} of oxygen. Each carbon takes one oxygen, and the ${two} left over make ${two} of them CO₂. So there ${one === 1 ? "is 1 heap" : `are ${one} heaps`} of CO and ${two} of CO₂, and ${n} × ${w} = ${num(grams)} g.` },
          wrong: [
            { value: m * v, why: `That is the ${sign === "CO" ? "carbon dioxide" : "carbon monoxide"}. The two numbers of heaps changed places.`, mistake: "stopped-early", work: [`${m} × ${v} = ${num(m * v)} g`] },
            { value: c * w, why: `That would be all the carbon as ${sign}. ${sign === "CO" ? `But then ${two} ${two === 1 ? "heap" : "heaps"} of oxygen would be left over.` : `But for that you would need ${2 * c} heaps of oxygen, and there are only ${o}.`}`, mistake: "one-of-two", work: [`${num(12 * c)} / 12 = ${c}`, `${c} × ${w} = ${num(c * w)} g`] },
            { value: 12 * c + 16 * o, why: "That is the weight of everything together. It is shared between the two gases.", mistake: "stopped-early", work: [`${num(12 * c)} + ${num(16 * o)} = ${num(12 * c + 16 * o)} g`] },
            { value: 6 * c + 8 * o, why: "You split everything in half. Nothing says that the two gases weigh the same. The numbers of atoms decide.", mistake: "weight-is-number", work: [`(${num(12 * c)} + ${num(16 * o)}) / 2 = ${num(6 * c + 8 * o)} g`] },
          ],
          typed: { unit: "g", hint: "Turn both weights into heaps of atoms. Give each carbon one oxygen first. How much oxygen is left, and what does it do?" },
          solution: [`Count in heaps: ${num(12 * c)} / 12 = ${c} heaps of carbon atoms and ${num(16 * o)} / 16 = ${o} heaps of oxygen atoms.`, `Give each carbon one oxygen. That uses ${c} heaps, and ${two} ${two === 1 ? "is" : "are"} left. All the carbon would be CO now.`, `Each heap that is left turns one heap of CO into CO₂. So ${two} ${two === 1 ? "heap is" : "heaps are"} CO₂ and ${c} − ${two} = ${one} ${one === 1 ? "is" : "are"} CO.`, `One heap of CO weighs 12 + 16 = 28 g, one of CO₂ 12 + 32 = 44 g. So there are ${n} × ${w} = ${num(grams)} g of ${sign}.`],
          sense: `Check the total: ${one} × 28 + ${two} × 44 = ${num(28 * one + 44 * two)} g, and ${num(12 * c)} + ${num(16 * o)} = ${num(12 * c + 16 * o)} g went in. This is why a stove needs fresh air: with too little oxygen it makes poison.`,
          // Another way: try every split of the carbon until the total weight is right.
          proof: () => { for (let i = 0; i <= c; i++) if (Math.abs(28 * i + 44 * (c - i) - 12 * c - 16 * o) < 1e-9) return sign === "CO" ? 28 * i : 44 * (c - i); return -1; },
        };
      }
      // A cup is mixed into a large water. How many of its molecules come back in a second cup?
      const [cup, liters] = r.pick([["a glass", 0.25], ["a cup", 0.2], ["a bottle", 0.5], ["a bottle", 0.75], ["a jug", 1], ["a small glass", 0.1]] as const);
      const [sea, million] = r.pick([["all the oceans of the Earth", 1.3e15], ["the Mediterranean Sea", 3.75e12], ["the Atlantic Ocean", 3.1e14], ["the Baltic Sea", 2.1e10], ["the Black Sea", 5.5e11]] as const);
      // Molecules in billions of billions, and the sea in millions of liters: 1 liter of water holds 33.4 million billion billion molecules.
      const inCup = 33.4 * liters, cups = million / liters, back = (inCup * 1e24) / (cups * 1e6);
      const big = (x: number): string => { const [size, word] = ([[1e24, " million billion billion"], [1e21, " thousand billion billion"], [1e18, " billion billion"], [1e15, " million billion"], [1e12, " thousand billion"], [1e9, " billion"], [1e6, " million"], [1, ""]] as const).find(([s]) => x >= s * 0.9995) ?? [1, ""]; return `${whole(round(x / size, 3)) === "0" ? num(x / size) : size === 1 ? whole(round(x, 3)) : num(round(x / size, 3))}${word}`; };
      const say = (x: number) => `About ${big(x)}`, some = round(back, 2);
      return {
        question: `You pour ${cup} of water, ${liters} ${liters === 1 ? "liter" : "liters"}, into the sea. It holds ${big(inCup * 1e24)} molecules. Suppose they mix evenly into ${sea}, which would fill ${big(cups * 1e6)} such ${cup.includes("glass") ? "glasses" : cup.includes("cup") ? "cups" : cup.includes("jug") ? "jugs" : "bottles"}. Now you fill it again. How many of the first molecules are in it?`,
        right: { text: say(some), value: back, why: `The molecules are spread over ${big(cups * 1e6)} portions, so each one gets ${big(inCup * 1e24)} divided by that: about ${big(some)}.` },
        wrong: [
          { text: "Most likely none", value: "none", why: "The sea is huge, but the number of molecules is much larger still. One small portion holds far more molecules than there are such portions in the whole sea.", mistake: "matter-vanishes", work: ["So little in so much is as good as nothing"] },
          { text: say(cups * 1e6), value: cups * 1e6, why: "That is the number of portions in the sea. The molecules still have to be shared among them.", mistake: "stopped-early" },
          { text: "One or two", value: 1.5, why: "That would be so if there were about as many molecules in one portion as portions in the sea. There are far more molecules.", mistake: "matter-vanishes" },
        ],
        solution: [`${capital(cup)} holds ${big(inCup * 1e24)} molecules, each of them a whole piece.`, `After mixing, they are shared evenly among ${big(cups * 1e6)} portions.`, `So each portion gets the first number divided by the second: about ${big(some)}.`],
        sense: "So a glass of water holds molecules from nearly every glass that was poured out long ago. That is how small they are, and how many. (Strictly, water molecules trade hydrogen atoms with each other all the time. It is the oxygen atoms that you would meet again.)",
        // Another way: a molecule of water weighs 18 hydrogen atoms. Take the share of the sea that is yours, and count by weight.
        proof: () => { const share = liters / (million * 1e6), molecules = liters / (18.015 * 1.6605e-27); return molecules * share; },
      };
    },
  },
];

export const coach: LessonCoach = {
  lesson: "atoms", mistakes, ideas,
  questions: {
    // A steel spoon is hard to stretch and also hard to squash.
    gajccl: {
      idea: "cling-push", level: 1, options: [{ mistake: "still-means-idle" }, { mistake: "only-one-force" }, null],
      solution: ["Hard to squash means that something pushes back when the atoms get closer.", "Hard to stretch means that something pulls back when they get farther apart.", "One kind of force cannot do both. So there must be a distance where the pull and the push are equal, and the atoms sit there.", "Move them in or out, and one of the two wins and brings them back. Meanwhile they shake around this place all the time."],
      sense: "Bend the spoon gently and it springs back. That is billions of atoms going back to their places.",
    },
    // The palm of a hand is about 0.01 square meters.
    "1xy06v7": {
      idea: "pressure", level: 1,
      typed: [
        { value: 10000000, why: "You divided by the area. But a hand catches less of the air than a full square meter, so the push must be smaller than 100,000 N.", mistake: "wrong-way", work: ["100,000 / 0.01 = 10,000,000 N"] },
        { value: 100000, why: "That is the push on a whole square meter. A palm is only a hundredth of that.", mistake: "one-of-two", work: ["All 100,000 N on one palm"] },
        { value: 0, why: "You feel nothing, that is true. But the push is there. It is canceled by an equal push on the back of the hand.", mistake: "still-means-idle", work: ["I feel nothing, so 0 N"] },
        { value: 2000, why: "You counted both sides of the hand. The question is about the palm. And the two pushes point in opposite directions, so they do not add up.", mistake: "wrong-way", work: ["2 × 100,000 × 0.01 = 2,000 N"] },
      ],
      solution: ["Pressure tells how much push falls on each square meter: here 100,000 N.", "The palm is 0.01 of a square meter, so it gets 0.01 of that push.", "Force = pressure × area = 100,000 × 0.01 = 1,000 N."],
      sense: "That is the weight of a 100 kg person on your palm. The same push on the back of the hand holds the balance, and so you do not notice it.",
    },
    // You leave a sealed bottle of air in the sun.
    "6rasr6": {
      idea: "gas-rule", level: 1, options: [{ mistake: "matter-vanishes" }, null, { mistake: "atoms-like-stuff" }],
      solution: ["The bottle is sealed, so the number of molecules is the same as before. The space is the same too.", "What the sun changes is their speed. Warmer means that they move faster.", "Fast molecules reach the walls more often, and each hit is harder. More hits and harder hits are what we call a higher pressure."],
      sense: "In the evening they slow down again, and the pressure goes back to what it was. So nothing was added.",
    },
    // It was sealed at 27 °C with a pressure of 100 kPa. The sun warms it to 57 °C.
    w957zo: {
      idea: "gas-rule", level: 2,
      typed: [
        { value: 211, why: "You compared 57 with 27. Celsius numbers do not start where the jiggling is smallest, so their ratio means nothing.", mistake: "celsius-ratio", work: ["100 × 57 / 27 = 211 kPa"] },
        { value: 90.9, why: "The fraction is turned over. The air got warmer, so the pressure must go up.", mistake: "wrong-way", work: ["100 × 300 / 330 = 90.9 kPa"] },
        { value: 130, why: "You added the 30 degrees to the pressure. Degrees and kilopascals are different things. What counts is the factor by which the temperature grew.", mistake: "wrong-way", work: ["57 − 27 = 30", "100 + 30 = 130 kPa"] },
        { value: 330, why: "330 is the new temperature in kelvins. The question asks for the pressure.", mistake: "stopped-early", work: ["57 + 273 = 330"] },
      ],
      solution: ["Turn both temperatures into kelvins: 27 + 273 = 300 K, and 57 + 273 = 330 K.", "The temperature grew by the factor 330 / 300 = 1.1.", "The bottle is sealed and keeps its size, so the pressure grows by the same factor.", "1.1 × 100 = 110 kPa."],
      sense: "A tenth more is not much. That is why bottles do not burst in the sun every summer.",
    },
    // A full glass bottle of water is left in the freezer and cracks.
    "170y6je": {
      idea: "same-molecules", level: 1, options: [null, { mistake: "atoms-like-stuff" }, { mistake: "must-be-air" }],
      solution: ["Nothing gets into the closed bottle, so it holds the same molecules before and after.", "In liquid water they lie close together in no fixed order.", "In ice each one holds four neighbors, and together they build rings with a hole in the middle. This open pattern takes about 9% more room.", "The bottle was full. There was no room left, and so the ice broke the glass."],
      sense: "A bottle that is only nine tenths full has a good chance to survive.",
    },
    // A jar half full of water is tightly closed.
    pg1arz: {
      idea: "balance", level: 1, options: [{ mistake: "still-means-idle" }, null, { mistake: "still-means-idle" }],
      solution: ["Molecules at the surface get hard knocks from their neighbors, and now and then one breaks loose. The lid far above changes nothing about that.", "In the closed jar they stay near the water. Some hit it and stick.", "The more vapor there is, the more return. After a while as many return as leave.", "From then on the level stands still, though the traffic is as busy as ever."],
      sense: "Cool the jar on the outside, and drops appear on the glass. So water molecules were in the air all along.",
    },
    // You climb out of a pool on a warm but windy day and shiver.
    t0frkf: {
      idea: "fast-leave", level: 2, options: [{ mistake: "from-outside" }, { mistake: "from-outside" }, null],
      solution: ["The water on your skin loses its fastest molecules. What stays is slower on average, and that means colder.", "In still air a cloud of vapor hangs around you. Many of its molecules fall back on the skin and bring their energy back.", "The wind blows this cloud away. The leaving goes on, and hardly anything comes back.", "So the water gets much colder, and it takes the warmth from your skin."],
      sense: "Dry yourself, and the shivering stops, though the wind blows as before.",
    },
    // Damp air over warm ground rises.
    "1w3wx1m": {
      idea: "squeeze", level: 2, options: [{ mistake: "from-outside" }, null, { mistake: "suction" }],
      solution: ["The rising air swells, because the pressure around it gets lower. To swell, it must push the other air aside.", "Pushing takes energy. Heat from outside has hardly any time to get in, so the energy comes from the motion of its own molecules. The air gets colder.", "Among the slower molecules are those of the water vapor. When slow ones meet, they stick together, mostly on a speck of dust.", "More stick than break loose, so drops grow. Many of them are a cloud."],
      sense: "Dry air cools by about 1 °C for every 100 m it rises. After 1 km that is 10 °C, quite enough to make a cloud.",
    },
    // You chip a corner off a salt crystal.
    "1yd7dtq": {
      idea: "balance", level: 3, options: [null, { mistake: "still-means-idle" }, { mistake: "one-of-two" }],
      solution: ["The water is saturated. In every moment as many ions leave the crystal as settle on it, so the weight stays the same.", "But they need not leave and settle at the same places.", "At an edge or a rough spot an ion has few neighbors that hold it, so it leaves easily. In a dent it is held from many sides, so an ion that lands there stays.", "Little by little ions move from the sharp places into the gap, and the corner fills in."],
      sense: "If nothing moved at all, the crystal would keep its broken corner forever.",
    },
    // Which of these is a chemical reaction?
    "1b7vsy1": {
      idea: "same-molecules", level: 1, options: [null, { mistake: "judged-by-looks" }, { mistake: "judged-by-looks" }],
      solution: ["Ask of each one whether the molecules afterward are still the same.", "Ice melting: water molecules before, water molecules after. They only move more freely.", "Sugar in tea: each sugar molecule stays whole. They only spread out.", "A nail rusting: iron atoms join with oxygen. That makes rust, a new substance, so this is the reaction."],
      sense: "Freeze the water or dry the tea, and you have the ice and the sugar back. Rust does not turn back into a nail that way.",
    },
    // A pot of water has been boiling for ten minutes.
    "1fxoekv": {
      idea: "same-molecules", level: 2, options: [{ mistake: "must-be-air" }, { mistake: "judged-by-looks" }, null],
      solution: ["Cold water has a little air dissolved in it. That comes out while the water gets warm, and after ten minutes it is gone.", "To make hydrogen and oxygen, the molecules themselves would have to break. That takes about seven times as much energy as setting them free from each other, and a stove is not hot enough for it.", "What a stove can do is shake whole molecules loose from their neighbors. At the hot bottom so many get loose that they fill a bubble.", "So the big bubbles are water vapor and nothing else."],
      sense: "Hold a cold lid into the steam. What drips from it is water.",
    },
    // In one gas, 12 grams of carbon are joined with 16 grams of oxygen.
    "1s559zv": {
      idea: "whole-pieces", level: 2, options: [{ mistake: "any-amount" }, null, { mistake: "any-amount" }],
      solution: ["The carbon is the same in both, 12 grams, so compare the oxygen: 32 / 16 = 2, exactly.", "If oxygen were smooth stuff like a cream, any amount in between should turn up as well. None does.", "If it comes in pieces, each carbon atom can take one or two and nothing in between. That fits.", "So the first gas has one oxygen for each carbon, CO, and the second has two, CO₂."],
      sense: "By weight one oxygen atom and one carbon atom are 16 to 12, which is just the first gas.",
    },
  },
};
