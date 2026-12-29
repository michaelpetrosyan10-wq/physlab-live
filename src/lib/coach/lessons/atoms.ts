/** The coach for the first lesson: what atoms do to each other, how they move, and how they trade places and partners. */
import { fromCases, moving, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { BOLTZMANN, capital, num as write, PEOPLE, round } from "../write";
import type { Random } from "../random";

const mistakes: Mistake[] = [
  {
    id: "atoms-like-stuff", habit: "picture", name: "Pictured atoms as tiny everyday things",
    thinking: "Everything you can see and hold swells when it warms up. It sticks, tears, bends, and only acts on what it touches. So it's natural to picture an atom as a tiny version of that, or heat as some stuff that gets inside. We handle things every day, but never a single atom.",
    why: [
      "Think of a crowd on a square when the music starts. Everybody dances, so the crowd takes up more room, but nobody in it has grown. Warm things are like that: they're the same atoms with more space between them.",
      "Hard, soft, warm and sticky describe what billions of atoms do together. A single atom isn't soft or warm. All it can do is move fast or slowly, near its neighbors or far from them. And heat isn't something in between them. It's how hard they jiggle.",
    ],
    fix: "Leave the atoms themselves alone and ask only two things: how far apart are they, and how fast are they moving?",
    always: "Atoms keep their size. What changes is their distance and their speed.",
  },
  {
    id: "still-means-idle", habit: "change", name: "Thought nothing was happening",
    thinking: "You see no change at all. The level stays put, the weight stays the same, the thing just sits there. When nothing changes in front of us, it's fair to think that nothing is going on.",
    why: [
      "Watch a busy store from across the street. There may be about fifty people inside all afternoon, but that doesn't mean the doors are locked. It means that as many people walk in as walk out.",
      "You can test this with water. Add some marked molecules, ones you can recognize later, to the water in a closed jar. The level never moves, and yet a few days later there are marked molecules in the air above it.",
    ],
    fix: "When something stays the same, ask what could be canceling. It might be two pushes, or two flows, one going out and one coming back.",
    always: "If nothing seems to happen, look for two things that cancel.",
  },
  {
    id: "only-one-force", habit: "part", name: "Saw only the pull, or only the push",
    thinking: "You explained it with one kind of force. A pull does explain why things hold together, and a push does explain why you can't squash them. So you had a real reason, but it only covers half of what atoms do.",
    why: [
      "If atoms only pulled, every stone would shrink to a point. If they only pushed, it would fly apart. A stone does neither, so both forces have to be there.",
      "Which one wins depends on the distance. When atoms are very close, the push wins, and when they're a little too far apart, the pull wins. In between the two are equal, and that's where the atoms keep returning to.",
    ],
    fix: "Compare with the distance where the atoms rest. If they're closer than that, they push. A little farther out they pull, and very far apart they do almost nothing.",
    always: "Too close, they push. A little too far, they pull.",
  },
  {
    id: "celsius-ratio", habit: "units", name: "Compared the Celsius numbers",
    thinking: "The thermometer shows degrees Celsius, so you worked with those numbers. With lengths or prices that works fine, because twice the number really is twice as much.",
    why: [
      "But zero Celsius is only the point where water freezes, and there's plenty of jiggling left. If 10 °C had ten times the jiggling of 1 °C, then −5 °C would have to have less than none.",
      "Think of a tire that's at 1 °C at dawn and 20 °C at noon. If you could trust the Celsius numbers, the pressure would go up twenty times, and every tire would burst before lunch. In kelvins it goes from 274 to 293, so the pressure rises by only 7 percent.",
    ],
    fix: "Add 273 to every Celsius temperature before you do anything else with it. If the question wants Celsius, convert back at the end.",
    always: "Add 273 first, and only ever compare kelvins.",
  },
  {
    id: "suction", habit: "cause", name: "Thought low pressure could pull",
    thinking: "A straw sucks, a vacuum cleaner sucks, a suction cup holds on. It really feels as if low pressure or empty space could do something by itself, such as pull or squeeze.",
    why: [
      "Put a straw in a full bottle and seal the mouth of the bottle around it with your lips. Now drink. After a sip or two nothing more comes up, no matter how hard you suck, because no air can get in to push the drink up.",
      "Molecules have no hooks. A gas can only hit things, which means it can only push. Where the gas is thin there are fewer hits, so the other side wins. What looks like a pull is just a stronger push from the other side.",
    ],
    fix: "Find the side where more molecules hit. That's the side doing the pushing, and the thin side only pushes back less.",
    always: "Nothing sucks. The side with more pressure pushes.",
  },
  {
    id: "matter-vanishes", habit: "everyday", name: "Let matter appear or disappear",
    thinking: "The puddle is gone, the candle is gone, and a cold glass got wet out of nowhere. When we can't see something, it looks like nothing is there, so matter seems to come and go.",
    why: [
      "Light a small candle in a big jar, close the lid tightly, and put the jar on a scale. The candle burns down a bit and goes out, but the reading hasn't moved. Everything that left the candle is still in the jar, as a gas.",
      "A cold bottle from the refrigerator gets wet on the outside. That water was in the air around you the whole time. You just couldn't see it, because its molecules were flying around one by one.",
    ],
    fix: "Follow the atoms. If some are missing, ask where they went, and if some are new, ask where they came from.",
    always: "Atoms don't appear or disappear. Ask where they went.",
  },
  {
    id: "judged-by-looks", habit: "names", name: "Judged the change by its looks",
    thinking: "Steam looks nothing like ice, and sugar seems to be gone once you've stirred the tea. When something looks that different, it's easy to believe it has become something else. And a quiet change like rust can look like no real change at all.",
    why: [
      "Hold a cold spoon in the steam from a pot, and drops of plain water form on it. Let a saucer of sugar water dry, and the sugar is back. If you can get it back that easily, it was never gone.",
      "Now burn some toast, or let a nail rust. You can cool it or dry it all you want, but you won't get the bread or the iron back. There the atoms have new partners, and that makes a new substance.",
    ],
    fix: "Ask whether the molecules are still the same ones afterward. If they've only spread out, moved or lined up, it's still the same substance.",
    always: "Same molecules, same substance. New partners, new substance.",
  },
  {
    id: "must-be-air", habit: "everyday", name: "Assumed it was air",
    thinking: "Something you can't see is taking up room, and the invisible stuff we all know is air. Most of the time that's a good guess.",
    why: [
      "A pot that boils for an hour sends up more than a thousand liters of bubbles. But a liter of cold water has only about 20 milliliters of air in it, and no air can get in at the bottom of a pot.",
      "Lots of gases are invisible. Water vapor is one, and so is carbon dioxide. Even the white cloud above a kettle isn't a gas. It's a mist of tiny drops.",
    ],
    fix: "Ask which molecules were there to begin with, and whether air had any way to get in.",
    always: "Invisible doesn't mean air. Ask which molecules were there.",
  },
  {
    id: "from-outside", habit: "cause", name: "Looked for heat or cold from outside",
    thinking: "When something gets warm, we look for a flame, the sun, or something rubbing. When it gets cold, it seems that some cold must have come in. In a kitchen, that's nearly always how it goes.",
    why: [
      "Dab some rubbing alcohol on your hand from a bottle that's been in the room for days. It feels cold right away, even though the bottle is as warm as the room. No cold came in. The fastest molecules flew off and took their energy with them.",
      "Or pump up a tire quickly. The pump gets hot at the end where the air is squeezed, not along the middle, where the piston does its rubbing.",
    ],
    fix: "Ask how the energy of the jiggling can change right here. Is a gas being squeezed? Is it pushing something away? Are the fast molecules leaving?",
    always: "First ask what changes the jiggling right here.",
  },
  {
    id: "any-amount", habit: "everyday", name: "Thought any amount would do",
    thinking: "In the kitchen you can always stir in a little more sugar or a little less. So exact amounts look like an accident, something that comes from the heat or the scale, and it's easy to miss that they're telling you something.",
    why: [
      "Suppose you count the money in a hundred pockets full of 1-dollar coins. You'll find 3 dollars, or 4, but never 3.40. That isn't bad counting. Coins are whole things.",
      "Sugar in tea just spreads out between the water molecules, so any amount will do, at least until the tea is full. It's different when atoms join. Each one takes one partner, or two, but never part of one.",
    ],
    fix: "Divide one amount by the other. If you get a plain ratio, such as exactly 2, that tells you whole pieces are being counted.",
    always: "Atoms join as whole pieces, so look for plain ratios.",
  },
  {
    id: "one-of-two", habit: "part", name: "Counted one thing and missed another",
    thinking: "One thing in the question stands out, and you worked with that. A second one counts too, but it's quieter: the air on the other side, the temperature, the flow coming back, or the second atom.",
    why: [
      "The air pushes on an empty plastic bottle hard enough to crush it. The bottle survives only because there's air inside too, pushing back. Pump that air out and the bottle folds up at once.",
      "Most things in this lesson have two sides like that. Pressure depends on how many molecules there are and also on how warm they are. A water level depends on the molecules that leave and also on the ones that come back.",
    ],
    fix: "Before you answer, say the pair out loud: this side and that side, how many and how warm, going and coming.",
    always: "Before you answer, ask what else counts here.",
  },
  {
    id: "wrong-way", habit: "sums", name: "Combined the numbers the wrong way",
    thinking: "You had the right numbers, but they went together the wrong way: a fraction upside down, a minus where a plus belongs, or something added that should have been multiplied. It happens easily when you go straight to the calculation.",
    why: [
      "Say you need the ratio of 330 and 300. It's easy to put the wrong one on top. But if the gas got warmer, the pressure has to go up, so the factor must be above 1, and 300 / 330 is below 1.",
      "An extreme case helps too. A snowshoe spreads the same push over a much bigger area, so each bit of snow gets less of it. If your way of calculating says it gets more, something is upside down.",
    ],
    fix: "First say whether the answer should be larger or smaller than the number you start from. Then calculate, and compare.",
    always: "Larger or smaller? Decide before you calculate.",
  },
  {
    id: "square-units", habit: "units", name: "Changed the unit with the wrong factor",
    thinking: "You had the right idea, and the slip came on the way from one unit to another. One meter is 100 centimeters, so a square meter looks like 100 square centimeters. And between nanometers and millimeters, or minutes and seconds, it's easy to skip a step.",
    why: [
      "Cover a square of 1 m by 1 m with little tiles of 1 cm by 1 cm. It takes 100 tiles to make one row, and you need 100 rows. That makes 10,000 tiles, not 100.",
      "You can check any unit this way by asking how many small ones make one large one. Half an hour isn't 30 seconds but 30 times 60. And a millimeter isn't a thousand nanometers but a thousand times a thousand.",
    ],
    fix: "Write the factor down before you use it, and say it in words: this many of these make one of those. For areas you need it twice, once for each side.",
    always: "How many small ones make one large one? 1 m² is 10,000 cm².",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step too early",
    thinking: "The number you found is true. But it's from halfway through, or it's the neighbor of the one you were asked for, such as what's gone instead of what's left. It took some work to get there, so it feels like the answer.",
    why: [
      "Say your number out loud with its unit. 330 K is a temperature. If the question asks for a pressure, or for degrees Celsius, there's still a step to go.",
      "Another sign is a number in the question that you haven't touched yet. If it says 200 kPa and that 200 doesn't show up anywhere in your work, you're probably not done.",
    ],
    fix: "Before you answer, say what your number is and what unit it has. Then compare that with the last sentence of the question.",
    always: "Name your number and its unit, then read the question again.",
  },
  {
    id: "weight-is-number", habit: "names", name: "Mixed up weight and number",
    thinking: "You compared the grams, as if equal weights had to hold equally many atoms. When things are all the same kind, like nails from one box, that works.",
    why: [
      "A kilogram of cherries is more than a hundred cherries, but a kilogram of melon is one melon. The weights are equal and the numbers couldn't be more different.",
      "An oxygen atom weighs as much as 16 hydrogen atoms, so 1 gram of hydrogen has as many atoms as 16 grams of oxygen. That's why water is mostly oxygen by weight, even though it has two hydrogen atoms for every oxygen.",
    ],
    fix: "Divide each weight by the weight of one atom. That gives you numbers of atoms, and those you can compare.",
    always: "Divide the grams by the weight of one atom, then compare.",
  },
  {
    id: "all-alike", habit: "limits", name: "Treated all the molecules as alike",
    thinking: "The water has one temperature, so it seems that all its molecules should move equally fast. Then either all of them could escape or none of them could, and nothing would leave below 100 °C.",
    why: [
      "But a puddle dries up on a cool day without ever coming near 100 °C. So some of its molecules must be able to leave long before it boils.",
      "A temperature is an average, like the average height of a school class, and almost every class has someone much taller. The molecules in the air of your room fly at about 500 m/s on average, but about one in a hundred is doing more than 1,000.",
    ],
    fix: "Picture a crowd with slow, average and very fast members. Then ask what the fast ones do.",
    always: "A temperature is an average. Some molecules are always much faster.",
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
  ["A candle flame burning", "wax and oxygen turn into carbon dioxide and water"], ["Bread turning black in a toaster", "the sugar and starch break apart and leave carbon behind"],
  ["An iron gate rusting", "iron atoms join with oxygen"], ["Gas burning on a stove", "carbon and hydrogen separate and each joins with oxygen"],
  ["A silver spoon turning black", "silver atoms join with sulfur from the air"], ["Charcoal glowing in a grill", "carbon joins with oxygen"], ["Milk turning sour", "sugar in the milk turns into an acid"],
];
const REARRANGED: readonly (readonly [string, string])[] = [
  ["Butter melting in a pan", "the molecules only come loose from their places"], ["Wet laundry drying on a line", "whole water molecules fly off into the air"], ["Fog forming over a lake", "water molecules in the air gather into drops"],
  ["Sugar dissolving in lemonade", "the sugar molecules spread out, and each one stays whole"], ["Candle wax getting hard again", "the molecules settle into fixed places"], ["Alcohol boiling in a flask", "whole molecules let go of each other"],
  ["Frost growing on a window", "water molecules from the air line up as ice"], ["The smell of perfume filling a room", "whole molecules drift through the air"],
];

/** Atoms that join, with the weight of one atom: name, sign, how many, weight. */
const COMPOUNDS = [
  ["carbon monoxide", "CO", ["carbon", 1, 12], ["oxygen", 1, 16]], ["carbon dioxide", "CO₂", ["carbon", 1, 12], ["oxygen", 2, 16]],
  ["water", "H₂O", ["hydrogen", 2, 1], ["oxygen", 1, 16]], ["ammonia", "NH₃", ["nitrogen", 1, 14], ["hydrogen", 3, 1]],
  ["methane, the gas in a gas stove", "CH₄", ["carbon", 1, 12], ["hydrogen", 4, 1]], ["sulfur dioxide", "SO₂", ["sulfur", 1, 32], ["oxygen", 2, 16]],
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
  const [thing, nm, said, metals] = r.pick([["a hammered leaf", 100, "100 nanometers", ["gold", "silver"]], ["a coating on glass", 50, "50 nanometers", ["silver", "gold", "platinum"]], ["a foil", 16000, "0.016 millimeters", ["copper", "lead", "silver"]], ["a wire as thin as a hair", 70000, "0.07 millimeters", ["copper", "silver", "platinum"]], ["a sheet", 1e6, "1 millimeter", ["iron", "copper", "lead"]], ["a plate", 2e6, "2 millimeters", ["iron", "copper", "lead"]], ["a coin", 1.5e6, "1.5 millimeters", ["copper", "silver", "gold"]]] as const);
  const metal = r.pick(metals), size = { iron: 0.25, gold: 0.29, copper: 0.26, lead: 0.35, silver: 0.29, platinum: 0.28 }[metal], given = nm < 1000;
  const n = nm / size, text = (x: number) => (x < 1 ? "Less than one" : `About ${whole(round(x, 3))}`);
  return {
    question: `In ${metal} the atoms sit ${size} nanometers apart. Take ${thing}, made of ${metal} and ${said} thick. How many atoms thick is that? (A millimeter is 1,000,000 nanometers.)`,
    right: { text: text(n), value: n, why: `Each atom takes up ${size} nanometers, and ${whole(nm)} / ${size} = ${whole(round(n, 3))}.` },
    wrong: [
      { text: text(nm * size), value: nm * size, why: "You multiplied. But the smaller the atoms are, the more of them must fit.", mistake: "wrong-way", work: [`${whole(nm)} × ${size} = ${num(nm * size)}`] },
      { text: text(nm), value: nm, why: `That's the thickness in nanometers. Each atom takes up only ${size} of a nanometer, so more of them fit.`, mistake: given ? "one-of-two" : "stopped-early", work: [`${whole(nm)} nanometers, one atom for each`] },
      given ? { text: text(nm * 10), value: nm * 10, why: `That would be ten atoms in each nanometer, and only the smallest ones sit that close. In ${metal} they're ${size} nanometers apart.`, mistake: "one-of-two", work: [`${whole(nm)} × 10 = ${whole(nm * 10)}`] }
        : { text: text(n / 1000), value: n / 1000, why: "You lost a factor of a thousand on the way from millimeters to nanometers. A millimeter is a million nanometers.", mistake: "square-units", work: [`${said} taken as ${whole(nm / 1000)} nanometers`, `${whole(nm / 1000)} / ${size} = ${whole(round(n / 1000, 3))}`] },
    ],
    solution: [given ? "Both numbers are already in nanometers, so there's nothing to convert." : `First put both into the same unit: ${said} ${nm === 1e6 ? "is" : "are"} ${whole(nm)} nanometers.`, `As you go through the metal, you meet a new atom every ${size} nanometers.`, `So it's ${whole(nm)} / ${size} = ${whole(round(n, 3))} atoms thick.`],
    sense: `Three or four atoms fit into one nanometer, so the answer should be three to four times ${whole(nm)}.`,
    proof: () => { let at = 0, count = 0; const some = size * Math.max(1, Math.round(n / 5000)); while (at < nm - some / 2) { at += some; count += some / size; } return count; },
  };
}

/** A long thing gets a little longer. How much does each gap between two atoms grow? */
function stretch(r: Random): Made {
  const [thing, meters, mm, how] = r.pick([["steel crane cable", r.pick([20, 40, 50]), r.pick([10, 20, 25, 30]), "when it lifts a load"], ["piano wire", r.pick([1, 1.5]), r.pick([2, 3, 4]), "when it is tuned"], ["copper wire", r.pick([2, 4, 5]), r.pick([0.5, 1, 2]), "when a lamp hangs from it"], ["railroad rail", r.pick([25, 30, 50]), r.pick([5, 6, 8, 10]), "on a hot day"], ["steel bridge", r.pick([100, 120, 200]), r.pick([40, 50, 60]), "from winter to summer"]] as const);
  const gap = 250, part = mm / (meters * 1000), more = gap * part;
  return {
    question: `A ${thing} is ${meters} m long and gets ${mm} mm longer ${how}. Its atoms sit ${gap} pm apart. (1 pm, a picometer, is a thousandth of a nanometer.) By how much does the distance between two neighbors grow?`,
    right: { value: more, why: `The whole length grows by ${mm} parts in ${num(meters * 1000)}, and every gap grows by the same share: ${gap} × ${mm} / ${num(meters * 1000)} = ${num(more)} pm.` },
    wrong: [
      { value: part, why: "That's the share by which everything grows. Now take that share of the distance between two atoms.", mistake: "stopped-early", work: [`${mm} / ${num(meters * 1000)} = ${num(part)}`] },
      { value: (gap * mm) / meters, why: `You compared millimeters with meters. ${meters} m is ${num(meters * 1000)} mm.`, mistake: "square-units", work: [`${gap} × ${mm} / ${meters} = ${num((gap * mm) / meters)}`] },
      { value: gap + more, why: "That's the new distance between two neighbors. The question asks how much it grew.", mistake: "stopped-early", work: [`${gap} + ${num(more)} = ${num(gap + more, 5)}`] },
    ],
    typed: { unit: "pm", hint: "The atoms themselves don't get longer. Every gap grows by the same share as the whole length." },
    solution: ["The atoms keep their size and nothing slips in between them, so all the extra length has to come from the gaps.", `The length grows from ${num(meters * 1000)} mm by ${mm} mm. That's a share of ${mm} / ${num(meters * 1000)} = ${num(part)}.`, `Each gap grows by the same share: ${gap} × ${num(part)} = ${num(more)} pm.`],
    sense: `That's about 1 part in ${num(1 / part, 2)}. ${how.startsWith("when") ? "The atoms hardly leave their resting places, so the metal springs back when the load is gone." : "Each gap changes by almost nothing, but there are so many of them that you can see the whole length grow."}`,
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
      const pull = r.chance(0.5), [thing, doing] = pull ? r.pick([["steel wire", "is pulled tight"], ["guitar string", "is tuned a little higher"], ["steel tow rope", "pulls a car"], ["copper rod", "is stretched slightly in a machine"]] as const) : r.pick([["steel block", "is pressed in a vise"], ["stone pillar", "carries a heavy roof"], ["table leg", "carries a full table"], ["glass marble", "is squeezed between two plates"]] as const);
      return {
        question: `A ${thing} ${doing}. What's different about its atoms now?`,
        right: pull ? ["They sit slightly farther apart and pull on each other", "A little beyond their resting distance the pull wins, and all those tiny pulls together hold the load."] : ["They sit slightly closer together and push each other away", "Inside their resting distance the push wins, and all those tiny pushes together hold the load."],
        wrong: [[`The atoms are ${pull ? "longer and thinner" : "flatter and wider"}, with the same gaps between them`, `The atoms keep their size. What has changed is the distance between them.`, "atoms-like-stuff"], ["Nothing, because the atoms in a solid can't move", "They're jiggling all the time, and they can be shifted a little. If nothing had changed, nothing would hold the load.", "still-means-idle"], [pull ? "They sit slightly farther apart and push each other away" : "They sit slightly closer together and pull on each other", pull ? "Then it would keep getting longer by itself. Atoms only push when they're too close." : "Then it would keep shrinking by itself. Atoms only pull when they're too far apart.", "only-one-force"]],
        solution: [`${pull ? "Pulling makes" : "Pressing makes"} it a tiny bit ${pull ? "longer" : "shorter"}.`, `The atoms keep their size, so it's the gaps between them that must have become ${pull ? "larger" : "smaller"}.`, `${pull ? "A little beyond" : "Inside"} the resting distance, neighbors ${pull ? "pull on each other" : "push each other away"}, and that's what holds the load.`],
        sense: "Take the load away and the atoms go back to their resting places, so the thing has its old length again.",
        because: `Imagine cutting the thing in two. Something has to carry the load across the cut, and all that meets there is atoms that ${pull ? "pull" : "push"} on each other.`,
      };
    },
    (r) => {
      const [gas, rest] = r.pick(PAIRS), where = r.pick(["close", "near", "far"] as const), d = round(rest * (where === "close" ? r.pick([0.9, 0.93]) : where === "near" ? r.pick([1.1, 1.2, 1.3]) : r.pick([4, 5])), 2);
      const answers = { close: "They push each other apart", near: "They pull each other closer", far: "Almost nothing at all" };
      const why = { close: `At ${d} nanometers they're closer than their resting distance, and there the push wins.`, near: `At ${d} nanometers they're a little beyond their resting distance, and there the pull wins.`, far: `At ${d} nanometers they're so far apart that the pull has faded away.` };
      const others = (["close", "near", "far"] as const).filter((w) => w !== where);
      return {
        question: `If you leave two ${gas} atoms alone, they settle ${num(rest)} nanometers apart. Right now they're ${num(d)} nanometers apart. What do they do to each other?`,
        right: [answers[where], why[where]],
        wrong: others.map((o) => [answers[o], o === "close" ? `They only push when they're closer than ${num(rest)}.` : o === "near" ? (where === "close" ? `The pull only wins beyond ${num(rest)}. This close, the push is far stronger.` : "The pull only reaches a little way beyond the resting distance, and then it fades.") : `That's only true when they're several times farther apart than ${num(rest)}.`, o === "far" ? "atoms-like-stuff" : "only-one-force"]),
        solution: [`Compare ${num(d)} with the resting distance, ${num(rest)}.`, where === "close" ? "It's less, so the atoms are too close." : where === "near" ? "It's a little more, so the atoms are slightly too far apart." : "It's several times as much, so neither atom can reach the other.", why[where]],
        sense: "Exactly at the resting distance the pull and the push are equally strong, so they cancel.",
        because: where === "far" ? "In a gas the atoms are about this far apart or more, and each one flies straight on as if it were alone." : `Otherwise, atoms that got nudged away from ${num(rest)} would never come back, and they couldn't settle there.`,
      };
    },
    (r) => {
      const [thing, base] = r.pick([["A vase stands", "shelf"], ["You stand", "floor"], ["A car is parked", "road"], ["A book lies", "table"], ["A statue stands", "stone base"]] as const);
      return {
        question: `${thing} on a ${base}. Gravity pulls down all the time, so what are the atoms doing that keeps anything from falling through?`,
        right: [`The atoms of the ${base} are pressed together and push back`, "They're squeezed a little inside their resting distance, so they push. They give way just far enough to carry the weight."],
        wrong: [[`Nothing, because the ${base} is solid and just stays where it is`, "Solid is only our word for what the atoms do. Something has to push up against the weight all the time.", "still-means-idle"], [`The atoms of the ${base} cling to whatever stands on it`, "A pull between the two would hold it down, not up. To carry a weight you need a push.", "only-one-force"]],
        solution: [`The weight presses the top atoms of the ${base} together.`, "Now they're a tiny bit closer than their resting distance, so they push.", "They give way until all those pushes together are as strong as the weight. Then everything is at rest."],
        sense: "On a mattress you can see how far you sink in. Stone does the same thing, only far too little to see.",
        because: `Put on twice the weight, and the ${base} gives way twice as far. Sensitive instruments can measure this.`,
      };
    },
  ],
  2: [
    (r) => {
      const [thing, stuff] = r.pick([["cup", "clay"], ["plate", "clay"], ["clay tile", "clay"], ["window pane", "glass"], ["drinking glass", "glass"]] as const);
      return {
        question: `A ${thing} breaks into two pieces that fit together perfectly. You press them together hard and let go, and they fall apart. But atoms that are close pull on each other, so why doesn't it hold?`,
        right: ["Only at a few spots do the two sides get close enough", "The pull reaches less than a nanometer. The two faces are rough, with dust and moisture on them, so nearly everywhere the gap is far too wide."],
        wrong: [["The atoms at the break have lost their pull", "Atoms don't wear out. If you could bring them close enough again, they'd pull just as before.", "atoms-like-stuff"], [`Atoms only push. It was the ${stuff} that held them together`, `The ${stuff} is nothing but atoms. If they only pushed, the ${thing} would never have held together at all.`, "only-one-force"]],
        solution: ["Neighbors only pull on each other over a tiny distance, less than a nanometer.", "The two faces look as if they fit, but up close they're mountain ranges covered with a film of dust and moisture.", "They touch at a few peaks. Everywhere else the gap is far wider than an atom, so there's no pull.", "Glue helps because it starts out liquid. It flows into all the gaps, so now there are neighbors everywhere."],
        sense: "If the faces are really clean and really flat, they do stick. Two such pieces of glass can become one.",
        because: "In a furnace you can join the same two pieces without any glue. The heat softens them, the gaps close, and the pull was there all along.",
      };
    },
    (r) => {
      const [[a, ta], [b, tb]] = r.pick(BOILS.flatMap((x, i) => BOILS.slice(i + 1).filter((y) => y[1] - x[1] > 9).map((y) => [x, y] as const)));
      return {
        question: `Liquid ${a} boils at ${num(ta)} °C, and liquid ${b} at ${num(tb)} °C. What does that tell you about how their particles hold on to each other?`,
        right: [`Those in ${b} pull on each other more strongly`, `They stay together through stronger jiggling, up to ${num(tb)} °C, while the ones in ${a} are already shaken apart at ${num(ta)} °C.`],
        wrong: [[`Those in ${a} only push each other away`, `Then liquid ${a} couldn't exist. Its particles hold together too, only more weakly.`, "only-one-force"], [`Those in ${b} are naturally warmer`, "Warm only describes how fast they're moving, and that can be anything. What belongs to them is how strongly they hold on.", "atoms-like-stuff"], [`Nothing, because every liquid boils if you heat it enough`, "Every liquid does boil, but not at the same temperature. What matters is how much jiggling it takes.", "one-of-two"]],
        solution: ["In a liquid the particles hold on to each other, and heating makes them jiggle harder.", "It boils when the jiggling is strong enough to tear lots of them loose.", `${capital(b)} needs a higher temperature for that, so its particles must hold on more strongly.`],
        sense: "Iron atoms hold on so strongly that it takes nearly 2,900 °C to boil iron.",
        because: `Just below ${num(tb)} °C, ${b} is still a liquid, while ${a} has long been a gas. The jiggling is equally strong in both, so it must be the hold that's different.`,
      };
    },
  ],
  3: [
    (r) => {
      const what = r.pick(["The steel rails of a railroad get longer when they warm up, so gaps are left between them", "A long steel bridge gets longer when it warms up, so it rests on rollers at one end", "The metal lid of a jam jar gets wider when it warms up, so it comes loose under hot water", "The long pipe in a steam plant gets longer when it warms up, so it has a bend that can give way"]);
      return {
        question: `${what}. But atoms don't swell. Think of the force between two atoms, with its steep push close in and its gentle pull farther out. Why does stronger jiggling make the average distance larger?`,
        right: ["They can swing farther out than in", "On the way in the push stops them right away. On the way out the pull is gentler, so on average they end up farther apart."],
        wrong: [["Warm atoms push harder than cold ones", "The force only depends on the distance. What's different is how far the atoms swing.", "atoms-like-stuff"], ["The pull goes away when it gets warm", "Then the metal would fall apart. The pull is still there and brings them back every time, only from farther out.", "only-one-force"], ["Heat gets in between them and takes up room", "Heat isn't a substance. It's the jiggling itself, so nothing gets in between.", "atoms-like-stuff"]],
        solution: ["Two neighbors swing in and out around their resting distance, and the warmer it is, the wider they swing.", "On the way in they soon run into the steep push and turn around.", "On the way out the pull is gentler, so they get farther before they turn.", "That moves the middle of the swing outward, and with billions of gaps in a row you can see it."],
        sense: "Steel grows by about 1 part in 80,000 for each degree. That's nothing for a single gap, but a 40 m bridge gets about 1 cm longer when it warms up by 20 degrees.",
        because: "If the force were equally steep on both sides, the swings would be even, and the average distance would stay the same no matter how warm it got.",
      };
    },
    (r) => {
      const thing = r.pick(["guitar string", "thin glass rod", "glass fiber", "piano wire"]);
      return {
        question: `You pull harder and harder on a ${thing}. It gets a tiny bit longer and holds, and then all at once it snaps. Think of the force between neighbors as they move apart. Why does it happen so suddenly?`,
        right: ["Beyond a certain distance the pull between them gets weaker", "Up to there, moving apart makes the pull stronger. After that it gets weaker, so nothing stops the neighbors anymore and the gap runs open by itself."],
        wrong: [["The atoms themselves are torn in two", "The break runs between the atoms. Tearing an atom apart takes far more than your hands can do.", "atoms-like-stuff"], ["The pull keeps growing until the atoms are worn out", "Atoms don't get tired. And the pull doesn't keep growing: it's strongest a little beyond the resting distance, and then it fades.", "only-one-force"], ["When it's long enough, the atoms begin to push each other apart", "They only push when they're too close, and here they're too far apart.", "only-one-force"]],
        solution: ["Stretching moves neighbors a little beyond their resting distance. The pull grows, and it holds against your hand.", "But the pull can only get so strong, and it gets there soon. For two argon atoms it's only 0.04 nanometers beyond the resting distance.", "If you pull harder than that, the neighbors move farther apart, where the pull is even weaker.", "Now nothing can hold them, so the weakest place rips open in an instant."],
        sense: "In real things the break starts at a tiny flaw, where the load is greatest. That's why a scratch makes glass so easy to break.",
        because: "If the pull kept growing forever, like a perfect spring, nothing could ever break. It would only get longer.",
      };
    },
    (r) => {
      const [gas] = r.pick(PAIRS);
      return {
        question: `Two ${gas} atoms drift slowly toward each other through empty space, with nothing else nearby. Once they're close, they pull on each other. Will they stay together as a pair?`,
        right: ["No, they bounce off and fly apart again", "The pull makes them faster on the way in. That speed is just enough to get them out again after the push has turned them around."],
        wrong: [["Yes, because atoms that are close pull on each other", "They do. But the pull also made them faster, and there's nothing here to take that speed away.", "only-one-force"], ["Yes, they stop where pull and push balance", "The forces do cancel there, but the atoms get there with speed. They rush right through, like a ball through the bottom of a valley.", "one-of-two"], ["No, because single atoms only push each other away", "They do pull at first. If they didn't, you could never make a liquid out of them.", "only-one-force"]],
        solution: ["Think of a ball rolling down into a valley. The pull brings the atoms together faster and faster.", "At the bottom, the resting distance, there's no force on them, but that's where they're fastest. So they run on up the steep side, and the push turns them around.", "They come back through the bottom just as fast, and that carries them up the gentle side and out again."],
        sense: "To become a pair, they'd have to lose some of that speed. A third atom that happens to get hit at the right moment can carry it away, but in a thin gas that's rare.",
        because: "The energy they came with can't disappear. A pair at rest would have less of it, and there's nobody around to take the difference.",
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
    question: `${ball} flies at ${v} m/s straight at ${wall}, which ${toward ? "is coming toward it" : "is moving away from it"} at ${u} m/s. It bounces off without any loss. How fast does it fly away?`,
    right: { value: out, why: `Seen from the ${it}, it arrives at ${v} ${toward ? "+" : "−"} ${u} = ${toward ? v + u : v - u} m/s and leaves just as fast. For us, the ${it}'s own ${u} m/s ${toward ? "gets added on top" : "still has to come off"}: ${out} m/s.` },
    wrong: [
      { value: v, why: `That's right for a wall that stands still. This one is moving, so it ${toward ? "gives speed to" : "takes speed from"} everything that hits it.`, mistake: "one-of-two", work: [`It bounces without loss, so it's still ${v} m/s`] },
      { value: toward ? v + u : v - u, why: `That's the speed as seen from the ${it}. But the ${it} is moving too, so its ${u} m/s counts once more.`, mistake: "stopped-early", work: [`${v} ${toward ? "+" : "−"} ${u} = ${toward ? v + u : v - u} m/s`] },
      { value: toward ? v - 2 * u : v + 2 * u, why: `That's the wrong direction. A wall that ${toward ? "comes toward the ball hits it harder" : "moves away gives way"}.`, mistake: "wrong-way", work: [`${v} ${toward ? "−" : "+"} 2 × ${u} = ${toward ? v - 2 * u : v + 2 * u} m/s`] },
    ].filter((w) => w.value > 0),
    typed: { unit: "m/s", hint: `Imagine riding on the ${it}. How fast does the ball come at you, and how fast does it leave? Then get off again.` },
    solution: [`Imagine riding on the ${it}. From there, the ball comes in at ${v} ${toward ? "+" : "−"} ${u} = ${toward ? v + u : v - u} m/s.`, "It bounces without loss, so from there you also see it leave at that speed.", `Now get off. The ${it} itself is moving ${toward ? "the same way the ball flies off, so you add its speed" : "the opposite way, so you take its speed off"}: ${toward ? v + u : v - u} ${toward ? "+" : "−"} ${u} = ${out} m/s.`],
    sense: `The ball is ${toward ? "faster" : "slower"} than before. Atoms do the same at a piston that ${toward ? "is moving in: they gain speed, so the gas gets hot" : "is moving out: they lose speed, so the gas gets cold"}.`,
    // Another way: let the wall be a stiff spring and follow the bounce in tiny steps.
    proof: () => bounce(v, toward ? u : -u),
  };
}

function thenCool(r: Random): Made {
  const byHand = r.chance(0.5), [share, part] = r.pick([[2, "half"], [3, "a third"], [4, "a quarter"], [5, "a fifth"], [8, "an eighth"], [10, "a tenth"]].slice(0, byHand ? 3 : 6) as [number, string][]), p = r.pick(byHand ? [95, 98, 100, 102] : [95, 98, 100, 102, 200]), t = r.pick([17, 20, 22, 27]), quick = p * share ** 1.4, hot = K(t) * share ** 0.4 - 273, end = p * share;
  const shown = round(quick, 3), hotShown = round(hot, 3), thing = r.pick(byHand ? ["a pump with its hose closed", "a large syringe with a closed tip", "a thick glass tube with a plunger"] : ["a steel cylinder with a piston", "a strong steel tube with a plunger"]);
  return {
    question: `The air in ${thing} is at ${p} kPa and ${t} °C. You quickly press it into ${part} of its space, and for a moment it's at ${num(shown)} kPa and ${num(hotShown)} °C. Then you hold the piston where it is and wait until the air is back at ${t} °C. What's the pressure then?`,
    right: { value: end, why: `Back at the old temperature, only the crowding is left. ${capital(times(share))} as many molecules in each bit of space make ${times(share)} the pressure: ${num(end)} kPa.` },
    wrong: [
      { value: shown, why: "It's true that the space hasn't changed since then. But the air has cooled, and slower molecules hit less hard and less often.", mistake: "one-of-two", work: [`The piston doesn't move, so it's still ${num(shown)} kPa`] },
      { value: p, why: "The temperature is back where it was, but the molecules are still crowded into less space.", mistake: "one-of-two", work: [`Back to ${t} °C, so back to ${p} kPa`] },
      { value: (shown * t) / hotShown, why: "You compared the Celsius numbers. Convert them to kelvins first.", mistake: "celsius-ratio", work: [`${num(shown)} × ${t} / ${num(hotShown)} = ${num((shown * t) / hotShown)} kPa`] },
    ],
    typed: { unit: "kPa", hint: "Compare the beginning with the end and forget what happened in between. What's different now: how crowded the air is, or how warm?" },
    solution: ["The quick squeeze did two things: it crowded the molecules and it made them faster. Both raise the pressure.", `While you wait, the extra energy leaks out through the wall. At ${t} °C the molecules are as fast as they were at the start.`, `So only the crowding is left. The same molecules are in ${part} of the space, which makes ${times(share)} as many in each bit of it.`, `That means ${times(share)} the first pressure: ${p} × ${share} = ${num(end)} kPa.`],
    sense: `It falls from ${num(shown)} to ${num(end)} kPa, which is just where a slow squeeze would have taken you.`,
    // Another way: start from the hot moment and cool it down in kelvins, molecules counted.
    proof: () => push(crowd(quick, hot + 273), K(t)),
  };
}

const squeezeCases = fromCases({
  1: [
    (r) => {
      const thing = r.pick(["A fire piston is a tube with a plunger. You slam the plunger in, and a bit of dry tinder at the bottom catches fire", "In a diesel engine a piston squeezes air to a twentieth of its space, and the fuel sprayed into it burns at once, without a spark", "You pump up a bicycle tire quickly, and the far end of the pump gets hot", "A piston closes off a cylinder of air. A hammer blow drives it in, and a thermometer inside jumps up"]);
      return {
        question: `${thing}. Where does the heat come from?`,
        right: ["From the piston, which sends the molecules back faster", "It's coming toward them, so every molecule that hits it gains speed. And faster molecules are what we call hotter air."],
        wrong: [["From the piston, which rubs along the wall", "That gives a little heat, all along the wall. But the air itself gets hot, right where it's squeezed, even if the piston is well oiled.", "from-outside"], ["From the air, which held it the way a sponge holds water", "Heat isn't a liquid that sits in the air. It's the motion of the molecules, and the piston adds to it.", "atoms-like-stuff"]],
        solution: ["The piston is moving toward the molecules, so each one that hits it bounces back faster than it came, like a ball off a paddle that's swinging toward it.", "They pass the extra speed on to the others when they collide. Soon all of them are moving faster, and that's a higher temperature.", "It has to happen quickly, or the extra energy leaks out through the wall."],
        sense: "Squeeze air to a twentieth of its space and it gets hotter than 600 °C. Fuel catches fire long before that.",
        because: "You have to do work to drive the piston in. The piston doesn't have that energy afterward, because it's standing still again, so the energy must be in the air.",
      };
    },
    (r) => {
      const [thing, who] = r.pick([["Hot gas in the cylinder of a car engine drives the piston down", "gas"], ["Compressed air in a toy gun shoots out a cork", "air"], ["Steam pushes the piston of an old locomotive", "steam"], ["Compressed air quickly raises a car on a lift in a repair shop", "air"]] as const);
      return {
        question: `${thing}. It happens so fast that no heat gets in or out. What happens to the temperature of the ${who}?`,
        right: ["It falls, because its molecules bounce back slower", "The wall they hit is moving away. The energy it gains is energy the molecules lose."],
        wrong: [["It stays the same, because no heat went in or out", "Heat is only one way to change the energy of a gas. Pushing something away costs energy too.", "one-of-two"], ["It rises, because moving parts rub and make heat", "The rubbing does warm the parts a little. But it's the gas that does the pushing, and that costs it energy.", "from-outside"]],
        solution: [`The ${who} pushes something away, and that takes energy.`, "No heat comes in from outside, so the energy can only come from the motion of its own molecules.", `They bounce back slower from a wall that's moving away, so the ${who} gets colder.`],
        sense: "In tools that run on compressed air, the outlet can get so cold that ice forms on it.",
        because: `Run the film backward and you see something pressing into the ${who}, which makes it hotter. So forward it must get colder.`,
      };
    },
  ],
  2: [
    (r) => {
      const [wind, land] = r.pick([["the foehn", "the Alps"], ["the chinook", "the Rocky Mountains"], ["the zonda", "the Andes"]] as const);
      return {
        question: `Some days a dry wind, ${wind}, comes down from the snowy tops of ${land} into the valleys. It arrives warm and can melt the snow in a day. How can air that comes from the snow be warm?`,
        right: ["It gets squeezed by the higher pressure lower down", "The air around it presses it together, and squeezed air gets warmer, by about 1 °C for every 100 m."],
        wrong: [["It rubs against the slopes on its way down", "Only the lowest layer of air touches the ground, and it doesn't rub much. But the whole wind gets warm, even high above the slope.", "from-outside"], ["It gets warmed by the sunny rocks that it passes", "The wind is just as warm at night, and when it blows over snow.", "from-outside"]],
        solution: ["High up the air is thin. Down in the valley there's much more air on top, so the pressure is higher.", "As the air comes down, the air around it squeezes it, like a piston pushing in from every side.", "That happens fast enough that little heat gets out, so the air gets warmer the farther down it comes."],
        sense: "Coming down from 2,500 m to 500 m, it warms by about 20 °C. So air at −5 °C at the top arrives at about 15 °C.",
        because: "On the other side of the same mountains air is rising, and it gets colder and drops its rain there. What happens on the way up runs backward on the way down.",
      };
    },
    (r) => {
      const drink = r.pick(["cola", "lemonade", "sparkling water", "beer"]);
      return {
        question: `You open a cold bottle of ${drink}. It hisses, and for a moment there's a little cloud of mist in the neck. Where does the mist come from?`,
        right: ["Water vapor that was already in the neck turns into drops", "The gas in the neck pushes its way out, and that costs it energy. For a moment it's so cold that the water molecules in it stick together."],
        wrong: [["Cold air from the room falls into the neck", "The room is warmer than the bottle. And nothing can fall in while the gas is rushing out.", "from-outside"], ["The low pressure pulls fine drops out of the drink", "Low pressure can't pull. And you see the mist even when the drink is far below the neck.", "suction"]],
        solution: ["In the closed bottle, the gas above the drink is under high pressure, and there's some water vapor in it.", "When you open it, this gas swells and pushes the air above it away. It pays for that with its own motion, so it gets colder.", "In cold gas, water molecules stick when they meet. They form drops too small to fall, which is a tiny cloud."],
        sense: "A second later the room has warmed it up and the cloud is gone. A real cloud forms the same way, in rising air.",
        because: "Open a bottle that has gone flat. There's no pressure, so nothing swells, and you see no mist even though the bottle is just as cold.",
      };
    },
  ],
  3: [
    (r) => {
      const [gas, other] = r.pick([["Compressed air", "an empty one of the same size"], ["Argon", "an empty tank twice as large"], ["Helium", "an empty tank right next to it"]] as const);
      return {
        question: `${gas} is in one tank, and a closed valve connects it to ${other}. There's no air in the second tank, and no heat gets in or out. You open the valve, and the gas fills both. Once everything has settled down, how warm is the gas compared with before?`,
        right: ["About as warm as before, because it pushed nothing away", "It swelled, but into empty space. No wall was moving away, so on the whole the molecules lost no speed."],
        wrong: [["Much colder, because a gas that swells gets colder", "It gets colder when it pushes something away. But the second tank is empty, so there's nothing to push.", "one-of-two"], ["Warmer, because the gas rushes through the valve and rubs", "The rush does turn back into jiggling. But that's where its energy came from in the first place, so nothing is gained.", "from-outside"]],
        solution: ["Swelling alone doesn't cool a gas. What costs energy is pushing something away.", "The second tank is empty and its walls stand still. The molecules that fly over get more room, but they bounce off walls that don't move.", "So no energy leaves the gas, and in the end its molecules move as fast as before. Only the pressure is lower."],
        sense: "In a real gas the molecules pull on each other a little, so moving apart slows them down slightly, and most gases get a tiny bit colder. With helium you can hardly measure any change at all.",
        because: "Add up the energy. No heat went in or out and no piston moved, so the molecules have as much energy as before, and that means the same temperature.",
      };
    },
    (r) => {
      const [tank, minutes] = r.pick([["a diver's tank", 10], ["a steel bottle of nitrogen", 30], ["the air tank of a truck", 20]] as const);
      return {
        question: `You let gas out of ${tank} quickly, shut the valve and read the gauge. Then you leave everything alone. ${minutes} minutes later the gauge clearly shows more. Where does the extra pressure come from?`,
        right: ["The cold gas that's left gets warmed by the room", "It got cold while it pushed the rest out. Now no molecules are added, but they get faster, so they hit harder and more often."],
        wrong: [["Some gas has come back in through the valve", "The valve is shut, and the pressure outside is far lower. Nothing could get in.", "matter-vanishes"], ["The gas keeps swelling until it fills the tank", "A gas fills its tank in a moment. And spreading out wouldn't raise the pressure anyway.", "one-of-two"]],
        solution: ["While gas streams out, what's still inside swells and pushes it. That costs energy, so the gas in the tank gets cold.", "Now the valve is shut, so the number of molecules and the space are fixed.", "The warm room heats the cold gas through the metal. The pressure goes with the temperature in kelvins, so it rises until the gas is as warm as the room."],
        sense: "Going from −20 °C back to 20 °C raises the pressure by about 16 percent, and you can see that on a gauge.",
        because: "Let the gas out very slowly, so that it stays at room temperature the whole time. Then the gauge doesn't move after you shut the valve.",
      };
    },
    {
      question: "A piston creeps into a cylinder of air, so slowly that each molecule gains hardly any speed when it hits the piston. In the end the air has half the space and is no warmer than the room. Did the piston give the molecules any energy?",
      right: ["Yes, and all of it leaked out into the room", "Each hit adds very little, but the slow trip takes so long that there are very many more hits. The metal passes the energy on to the room."],
      wrong: [["No, a slow piston doesn't speed up the molecules", "Each hit does add a little, and a slow piston gets hit many more times before it arrives.", "one-of-two"], ["No, or the air would be warmer now", "The temperature tells you what's left in the air. It doesn't tell you what went through it.", "still-means-idle"]],
      solution: ["The air pushes back on the piston all the way in, so whoever moves it has to do work, slowly or not.", "A molecule gains only twice the piston's speed at each hit, which is tiny here. But the trip takes much longer, so there are many more hits, and the total doesn't become small.", "The air has all the time in the world to pass this energy on through the metal. It leaves as fast as it comes in, so the air stays at room temperature."],
      sense: "It's like a leaking bucket under a dripping tap. The level doesn't move, and yet a lot of water runs through.",
      because: "Wrap the cylinder in thick wool that lets no heat out. Now the air gets hot even with a slow piston, so the energy must have been going in all along.",
    },
    (r) => {
      const [cold, warm] = r.pick([[0.5, 1], [0.6, 1]] as const);
      return {
        question: `Rising dry air cools by ${warm} °C for every 100 m. Inside a cloud, where drops are forming all the time, rising air cools by only about ${cold} °C for every 100 m. Why less?`,
        right: ["Vapor that turns into drops gives off heat", "It's evaporation in reverse. A molecule that joins a drop gets pulled in and brings energy with it, and that makes up for part of the cooling."],
        wrong: [["In a cloud the air doesn't swell as much", "The pressure falls inside the cloud just as it does outside, so the air swells just as much and pushes just as much.", "one-of-two"], ["The drops shield the air from the cold of the sky", "No cold comes in from the sky. The air cools because it pushes other air away.", "from-outside"], ["Warm air is sucked into the cloud from below", "Nothing sucks. And air that comes up from below has cooled on its way in just the same way.", "suction"]],
        solution: ["Two things are happening at once. The rising air swells and pays for that with its motion, which cools it by 1 °C for every 100 m.", "Meanwhile vapor is turning into drops. A molecule that joins a drop is pulled in by the others and arrives fast, and that warms the air around it.", `The second makes up for part of the first, so only about ${cold} °C for every 100 m is left.`],
        sense: "That can keep a rising cloud warmer than the air around it. Warm air is lighter, so it rises even more, and that's how thunderclouds grow to 10 km.",
        because: "Steam that turns to water on your hand burns it. A cloud gives off the same heat, only spread out over a lot of air.",
      };
    },
  ],
});

/** Four things that happen. Which one makes a new substance, or which one does not? */
function whichChange(r: Random): Made {
  const chemical = r.chance(0.6), [[thing, what]] = r.some(chemical ? REACTIONS : REARRANGED, 1), others = r.some(chemical ? REARRANGED : REACTIONS, r.pick([2, 3]));
  return {
    question: chemical ? `Only one of these is a chemical reaction. Which one?` : `In only one of these do the molecules stay whole, so that no new substance is made. Which one?`,
    right: { text: thing, value: thing, why: `Here ${what}. ${chemical ? "The atoms get new partners, so there's a new substance." : "Each molecule is still what it was."}` },
    wrong: others.map(([text, how]) => ({ text, value: text, why: `Here ${how}. ${chemical ? "They're the same molecules as before." : "So atoms have changed partners, and there's a new substance."}`, mistake: "judged-by-looks" })),
    solution: ["Don't ask how different it looks. Ask whether you still have the same molecules afterward.", `${thing}: ${what}. ${chemical ? "The atoms have new partners." : "No molecule has come apart, and nothing new was joined."}`, `In the others ${chemical ? "the molecules only move, spread out or line up." : "atoms let go of each other and join with new ones."}`],
    sense: chemical ? "You can't get the old substance back by cooling, warming or drying." : "You can undo it just by cooling, warming or drying.",
    proof: `${chemical ? "Test what's there afterward. It smells, melts and burns differently than before, so it must be made of different molecules." : "Bring it back into its first form, and it smells the same, tastes the same and boils at the same temperature as before."}`,
  };
}

/** How much room water needs when it freezes. */
function iceRoom(r: Random): Made {
  const ml = r.pick([200, 250, 330, 400, 500, 600, 700, 750, 800]), extra = 0.09 * ml, back = r.chance(0.35), who = r.pick(PEOPLE);
  if (back) {
    const ice = round(ml * 1.09, 4);
    return {
      question: `${who} finds a block of ice that takes up ${num(ice, 4)} milliliters. Water needs 9% more room when it freezes. How many milliliters of water will the block make when it melts?`,
      right: { value: ml, why: `The ice takes up 1.09 times as much room as the water, so ${num(ice, 4)} / 1.09 = ${ml} milliliters.` },
      wrong: [
        { value: ice * 1.09, why: "You made it grow a second time. Melting goes the other way, because the water takes up less room than the ice.", mistake: "wrong-way", work: [`${num(ice, 4)} × 1.09 = ${num(ice * 1.09)}`] },
        { value: ice - ml, why: "That's only how much it shrinks. The question asks how much water there is.", mistake: "stopped-early", work: [`${num(ice, 4)} − ${ml} = ${num(ice - ml)}`] },
        { value: ice, why: "It's true that the molecules are the same. But when the open rings break, the holes in them fill up.", mistake: "one-of-two", work: [`The same water, so it's still ${num(ice, 4)}`] },
      ],
      typed: { unit: "milliliters", hint: "Water needs 9% more room when it freezes, so the ice is 1.09 times as large as the water was." },
      solution: ["In ice the molecules form open rings with holes in the middle. When it melts, the rings break and the holes fill up.", "The water became 1.09 times as large when it froze, so the ice is 1.09 times the water.", `To go back, divide: ${num(ice, 4)} / 1.09 = ${ml} milliliters.`],
      sense: `It's less than ${num(ice, 4)}, as it should be. Only the room changes, and the weight stays the same.`,
      proof: () => solve((w) => w + 0.09 * w - ice, 1, 5000),
    };
  }
  const what = r.pick(["pours", "measures"] as const), box = r.pick(["a plastic box", "a jar", "an ice bag", "a bottle"]);
  return {
    question: `${who} ${what} ${ml} milliliters of water into ${box} and puts it in the freezer. Water needs 9% more room when it freezes. How much room does the ice take up, in milliliters?`,
    right: { value: ml + extra, why: `9% of ${ml} is ${num(extra)}, and ${ml} + ${num(extra)} = ${num(ml + extra)}.` },
    wrong: [
      { value: extra, why: `That's only the extra room. The ${ml} milliliters were there already.`, mistake: "stopped-early", work: [`0.09 × ${ml} = ${num(extra)}`] },
      { value: ml - extra, why: "Water is the odd one. It gets larger when it freezes, because its molecules lock into open rings.", mistake: "wrong-way", work: [`${ml} − ${num(extra)} = ${num(ml - extra)}`] },
      { value: ml, why: "It's true that the number of molecules stays the same. But in ice they form rings with holes in the middle, and the holes take up room too.", mistake: "one-of-two", work: [`The same water, so it's still ${ml}`] },
    ],
    typed: { unit: "milliliters", hint: "Find 9% of the water. Does the ice need more room or less?" },
    solution: ["When water freezes, its molecules lock into rings with empty space in the middle, so the same molecules need more room.", `9% of ${ml} is 0.09 × ${ml} = ${num(extra)} milliliters.`, `So the ice takes up ${ml} + ${num(extra)} = ${num(ml + extra)} milliliters.`],
    sense: "If a container is full to the rim, the ice breaks it or lifts the lid. So always leave a tenth of the space free.",
    // Another way: freeze it in a thousand small portions.
    proof: () => { let all = 0; for (let i = 0; i < 1000; i++) all += (ml / 1000) * 1.09; return all; },
  };
}

const changeCases = fromCases({
  1: [
    (r) => {
      const [story, stuff, made] = r.pick([["A pan of alcohol boils in a laboratory", "alcohol", "carbon and hydrogen"], ["A lump of dry ice, which is frozen carbon dioxide, keeps shrinking in a warm room", "carbon dioxide", "carbon and oxygen"], ["Liquid nitrogen boils in an open cup", "nitrogen", "single atoms that burn"], ["Water has been boiling in a glass kettle for a quarter of an hour", "water", "hydrogen and oxygen"]] as const);
      return {
        question: `${story}. What is the gas that comes off?`,
        right: [`The same ${stuff} molecules, now flying freely`, "The warmth only frees the molecules from each other. Each of them stays whole."],
        wrong: [[`${capital(made)}, because heat breaks the molecules`, "Breaking the molecules takes many times more energy than freeing them from each other. A stove or a warm room can't do that.", "judged-by-looks"], ["Air that was hidden in it", `There may have been a little air in it at first. But in the end all of it turns into gas, far more than any air it could hold.`, "must-be-air"]],
        solution: ["To make a gas, the molecules only have to let go of each other.", "The atoms inside a molecule hold on to each other far more strongly, and this warmth isn't enough to part them.", `So the gas is still ${stuff}, molecule by molecule.`],
        sense: `If you catch the gas and cool it enough, you have the ${stuff} back.`,
        because: "Weigh what the container loses, then catch the gas, cool it and weigh that. It's the same substance and the same weight.",
      };
    },
    (r) => {
      const [story, thing] = r.pick([["Water has gotten into a crack in a mountain rock", "rock"], ["Water has soaked into a clay pot in the garden", "pot"], ["Rain has run into small cracks in a road", "road"], ["Someone left water in a garden pipe", "pipe"]] as const);
      return {
        question: `${story}. After a freezing night the ${thing} has split. What split it?`,
        right: ["The water molecules locked into open rings", "Those rings need more room. Ice takes up about 9% more than the water it was made of, and if there's no room, it pushes with enormous force."],
        wrong: [["Each water molecule got larger in the cold", "A molecule keeps its size. In ice they're just arranged differently, with holes between them.", "atoms-like-stuff"], ["The cold drew air in, and the air swelled", "Air shrinks in the cold. And it could go out the way it came in.", "must-be-air"], ["Ice is heavier than water and presses harder", "It weighs just as much, because no molecules were added. It only takes up more room.", "judged-by-looks"]],
        solution: ["In liquid water the molecules are close together, in no fixed order.", "In ice each one holds on to four neighbors, and together they build six-sided rings with a hole in the middle.", "Now the same molecules need about 9% more room. If there isn't any, they make it."],
        sense: "This is how frost breaks down mountains, a little every winter.",
        because: "Put oil there instead. Like most things, it shrinks when it gets cold and stiff, and nothing splits.",
      };
    },
    (r) => {
      const [thing, wet] = r.pick([["You breathe on a cold mirror, and it gets foggy", "air you breathed out"], ["A bottle from the refrigerator stands on the table, and soon it's wet on the outside", "room air"], ["In the morning the grass is wet, though it hasn't rained", "night air"], ["Your glasses fog up when you come in from the cold", "room air"]] as const);
      return {
        question: `${thing}. Where does this water come from?`,
        right: [`It was in the ${wet} as single molecules`, "When they hit the cold surface they slow down too much to bounce off again, and they stick together."],
        wrong: [["The cold has turned part of the air into water", "Air is made of other molecules, mostly nitrogen and oxygen, and they don't turn into water.", "judged-by-looks"], ["The cold surface makes new water by itself", "Cold can't make atoms. The molecules must have been there before.", "matter-vanishes"]],
        solution: [`There are always some water molecules in the ${wet}, flying around one by one, so you can't see them.`, "At a cold surface they lose speed, and slow molecules stick to each other when they meet.", "So they gather into drops. They're the same molecules as before, only arranged differently."],
        sense: "Warm the surface with a hair dryer, and the same molecules fly off again.",
        because: "In very dry air, in a desert or a heated room in deep winter, a cold bottle stays dry. It's just as cold, but the water molecules are missing.",
      };
    },
  ],
  2: [
    (r) => {
      const thing = r.pick(["candle wax", "chocolate", "lead", "coconut oil"]);
      return {
        question: `You fill one cup with melted ${thing} and one with water, both exactly to the rim, and let both turn solid. The ${thing} ends up with a dip in the middle and the ice with a bump. What makes the difference?`,
        right: [`Ice locks into open rings, while ${thing} packs closer`, `In ${thing} the particles settle closer together. In ice each molecule holds four neighbors at a distance that leaves holes.`],
        wrong: [["Water draws in air while it freezes", "It doesn't need any air. Boil the water first, so there's no air in it, and it still makes a bump.", "must-be-air"], [`Some of the ${thing} got lost while it cooled`, "Weigh it, and it's as heavy as before. It only takes up less room.", "matter-vanishes"], ["Water molecules grow in the cold, and the others shrink", "No molecule changes its size. It's the gaps between them that get larger or smaller.", "atoms-like-stuff"]],
        solution: ["In both cups the number of particles stays the same, so only the way they're packed can change the space.", `In ${thing}, as in most materials, the particles end up closer together once they stop moving around, so it shrinks.`, "Water is an odd one. Its molecules hold on in rings with a hole in the middle, and that pattern needs 9% more room."],
        sense: "That's why ice floats, while a piece of hard wax sinks in melted wax.",
        because: `Put a piece of each into its own liquid. The ice floats and the hard ${thing} sinks. So ice takes up more room than its liquid, and the ${thing} takes up less.`,
      };
    },
    (r) => {
      const [thing, half, spread] = r.pick([["A candle", "short stump", "The wax only melted and ran down"], ["A log in the fireplace", "handful of ash", "The wood only fell to dust"], ["The gas in a camping bottle", "nearly empty bottle", "The gas only spread out in the air"], ["The oil in a lamp", "nearly empty lamp", "The oil only soaked into the wick"]] as const);
      return {
        question: `${thing} has been burning for a while, and only a ${half} is left. Where did the missing atoms go?`,
        right: ["Into the air, joined with oxygen as invisible gases", "Now they're in carbon dioxide and water vapor. Every atom still exists, but it has new partners, and you can't see it because it's in a gas."],
        wrong: [["Into heat and light, as the fuel was used up", "Heat and light are energy, and you get it when the atoms change partners. The atoms themselves are all still there.", "matter-vanishes"], [`They haven't changed at all. ${spread}`, "A little of it may do that. But most of it went through the flame, and what came out is a new substance that doesn't even burn anymore.", "judged-by-looks"]],
        solution: ["What burned here is made mostly of carbon and hydrogen.", "In the flame these atoms come apart and join with oxygen from the air.", "That makes carbon dioxide and water, both as invisible gases. They drift away and take all the missing atoms with them."],
        sense: "Hold a cold spoon high over a candle flame for a moment, and it fogs up. That's the water.",
        because: "If you catch all the gases and weigh them, they weigh even more than what burned, because the oxygen is in them too.",
      };
    },
    (r) => {
      const [stuff, liquid] = r.pick([["sugar", "tea"], ["sugar", "water"], ["honey", "warm milk"]] as const), g = r.pick([10, 15, 20, 25]), w = r.pick([200, 250, 300]);
      return {
        question: `You stir ${g} g of ${stuff} into ${w} g of ${liquid} until you can't see any of it. What does everything in the cup weigh now, and what has become of the ${stuff}?`,
        right: [`${w + g} g, and its molecules are spread out whole`, "They've only let go of each other. None of them is lost, and none has changed."],
        wrong: [[`${w} g, because what has dissolved weighs nothing`, "Something you can't see still weighs something. You put it in, and it never got out.", "matter-vanishes"], [`${w + g} g, and it has turned into a new substance`, `The weight is right, but it's still ${stuff}. You can taste it, and it comes back when the liquid dries up.`, "judged-by-looks"]],
        solution: [`The liquid pulls the molecules of the ${stuff} loose from each other, one by one.`, "They drift around singly, too small to see, but each one is whole.", `All ${w} g and all ${g} g are still in the cup, so it's ${w + g} g.`],
        sense: "Your eyes can't find them, but your tongue finds them right away.",
        because: `Put the cup on a kitchen scale before you stir. The reading doesn't move while the ${stuff} disappears.`,
      };
    },
  ],
  3: [
    (r) => {
      const [thing, metal] = r.pick([["A tuft of steel wool hangs on a scale", "iron"], ["A coil of magnesium lies in a small covered pot on a scale", "magnesium"], ["A thin copper sheet hangs on a scale", "copper"]] as const);
      return {
        question: `${thing}. It's heated in air until it has burned or turned dark, and now the scale shows more than before. How can something get heavier by burning?`,
        right: [`Oxygen atoms from the air have joined the ${metal}`, "A log loses weight because what it turns into flies off as a gas. Here the new substance is solid, so it stays on the scale."],
        wrong: [["The heat has weight, and it has gone in", "Heat is the motion of the atoms. Let everything cool down, and the extra weight is still there.", "atoms-like-stuff"], ["It can't. Burning always makes things lighter", "It does when the new substance is a gas and drifts away. But even then the atoms aren't lost.", "matter-vanishes"], [`The ${metal} atoms have swelled in the heat`, "Atoms keep their size. And being larger wouldn't make a thing weigh more.", "atoms-like-stuff"]],
        solution: ["When a metal burns or turns dark, it's joining with oxygen.", `The oxygen atoms come from the air and settle in among the ${metal} atoms. The new substance is solid, so it stays.`, `So the scale shows the ${metal} and the oxygen together.`],
        sense: metal === "iron" ? "The most common rust has 3 oxygen atoms for every 2 of iron, which makes it 43% heavier than the iron alone." : metal === "magnesium" ? "Each magnesium atom weighs 24 and takes one oxygen, which weighs 16. So 24 g become 40 g." : "Each copper atom weighs 64 and takes one oxygen, which weighs 16. If all of it turned black, 64 g would become 80 g.",
        because: "Do it in a closed glass container and weigh everything together. The reading doesn't change at all, so whatever the metal gained, the air has lost.",
      };
    },
    (r) => {
      const [where, vessel] = r.pick([["in a glass of water, filled to the rim", "glass"], ["in a bathtub filled to the edge", "tub"], ["in a bucket of water, full to the brim", "bucket"]] as const);
      return {
        question: `A large piece of ice floats ${where}, with part of it sticking out above the water. What happens to the level when the ice melts?`,
        right: ["It stays exactly where it was", "The melted ice fits exactly into the hole that the ice had made in the water."],
        wrong: [[`It rises, and the ${vessel} runs over`, "The ice does add water. But it was already taking up space in the water, and that space is free now.", "one-of-two"], ["It falls, because water needs less room than ice", "It does need less room. But the part that stuck out above the water makes up for that.", "one-of-two"]],
        solution: ["Floating ice sinks in until it has pushed away exactly its own weight in water.", "When it melts, it's still the same molecules with the same weight, but now they're water.", "Water of that weight takes up just as much room as the water that was pushed away. So it fills the hole exactly, and the level stays put."],
        sense: "When ice floating on the sea melts, it hardly raises the level. Ice on land does, because it wasn't taking up any space in the water before.",
        because: "Take 109 milliliters of ice, made from 100 g of water. It pushes away 100 g of water, which is 100 milliliters, so 9 stick out. When it melts, it's 100 milliliters again.",
      };
    },
    (r) => {
      const [one, other, how] = r.pick([["a diamond", "the soft black graphite in a pencil", "In a diamond each carbon atom holds on to four others in all directions. In graphite they form flat sheets that slide off each other."], ["the molecules that smell of spearmint", "the ones that smell of caraway", "Both molecules have the same atoms joined in the same order, but one is the mirror image of the other."], ["table sugar", "milk sugar", "Both molecules have 12 carbons, 22 hydrogens and 11 oxygens, but they're joined differently."]] as const);
      return {
        question: `Take ${one} and ${other}. A chemist takes both apart and finds the same kinds of atoms in the same proportions. So how can they be so different?`,
        right: ["The atoms are arranged differently", how],
        wrong: [["The chemist must have missed another kind of atom", "People have checked very carefully, and there isn't one. The list of atoms is only half the story.", "one-of-two"], ["The atoms in one of them are a harder or stronger kind", "A carbon atom is a carbon atom. Hardness, taste and smell come from how the atoms are arranged.", "atoms-like-stuff"]],
        solution: ["To know a substance you need two things: which atoms are in it, and how they're joined.", how, "Everything we notice, such as hardness, taste or smell, depends on the shape the atoms make together."],
        sense: "It's like spelling: the same letters can make \"listen\" or \"silent\".",
        because: "Burn equal weights of the two, and you get the same gases in the same amounts. So the list of atoms can't be what makes the difference.",
      };
    },
  ],
});

/** Water leaves a wet surface at a fixed rate and comes back in step with the dampness of the air. In grams an hour, as such things really dry. */
function dampAir(r: Random): Made {
  const [what, rates] = r.pick([["a wet towel", [200, 240, 300, 400]], ["a damp shirt", [120, 150, 180]], ["a puddle", [150, 250, 500]], ["a wet kitchen floor", [800, 1200, 2000]], ["an open bowl of water", [10, 15, 20]]] as const), rate = r.pick(rates), damp = r.pick([20, 25, 30, 40, 50, 60, 70, 75, 80, 90]), back = (rate * damp) / 100, net = rate - back, askBack = r.chance(0.3);
  return {
    question: `In perfectly dry air, ${what} loses ${num(rate)} g of water in an hour, because nothing comes back. If the air were completely full of vapor, just as much would come back as leaves. Today it's just as warm, and the air holds ${damp}% of the vapor it can hold. How many grams ${askBack ? "come back" : "does it really lose"} in an hour?`,
    right: { value: askBack ? back : net, why: `How much comes back depends on how crowded the air is: ${damp}% of ${num(rate)} is ${num(back)} g.${askBack ? "" : ` So it loses ${num(rate)} − ${num(back)} = ${num(net)} g.`}` },
    wrong: [
      { value: askBack ? net : back, why: askBack ? "That's what it loses overall. The question asks how much comes back." : "That's how much comes back. The loss is what leaves minus what returns.", mistake: "stopped-early", work: [askBack ? `${num(rate)} − ${num(back)} = ${num(net)} g` : `${damp}% of ${num(rate)} = ${num(back)} g`] },
      { value: rate, why: askBack ? "That much would come back only if the air were full." : "That only counts what leaves. The air is damp, so part of it comes back.", mistake: "one-of-two", work: [askBack ? `As much as leaves: ${num(rate)} g` : `${num(rate)} g leave, so it loses ${num(rate)} g`] },
      { value: rate + back, why: "What comes back doesn't add to the loss. It makes up for part of it.", mistake: "wrong-way", work: [`${num(rate)} + ${num(back)} = ${num(rate + back)} g`] },
    ],
    typed: { unit: "g", hint: "How much leaves depends on how warm the water is. How much comes back depends on how much vapor is already in the air." },
    solution: [`Leaving: ${num(rate)} g every hour. The vapor in the air doesn't change that, because a molecule that's breaking loose can't know what's above the water.`, `Coming back: at 100% it would be ${num(rate)} g too. With only ${damp}% as many molecules in the air, only ${damp}% as many hit the water and stick, so it's ${num(back)} g.`, askBack ? `So ${num(back)} g come back every hour, and the other ${num(net)} g are lost.` : `Overall it loses ${num(rate)} − ${num(back)} = ${num(net)} g every hour.`],
    sense: "At 100% the two flows would be equal, and nothing would ever dry.",
    // Another way: follow a hundred that leave, and count one by one which of them have a partner coming back.
    proof: () => { let lost = 0; for (let i = 0; i < 100; i++) if (i >= damp) lost += rate / 100; return askBack ? rate - lost : lost; },
  };
}

function dryingTime(r: Random): Made | null {
  const a = r.pick([20, 25, 30, 40, 50, 60]), b = r.pick([60, 70, 75, 80, 85, 90, 95]), hours = r.pick([1, 1.5, 2, 3, 4]), end = (hours * (100 - a)) / (100 - b), thing = r.pick(["A towel", "A shirt", "A pair of jeans", "A painted wall", "A bed sheet"]);
  if (b - a < 15 || end > 60) return null;
  return {
    question: `${thing} dries in ${hours} ${hours === 1 ? "hour" : "hours"} when the air holds ${a}% of the vapor it can hold. How many hours does it take in equally warm air that's ${b}% full?`,
    right: { value: end, why: `Of every 100 molecules that leave, ${a} come back in the dry air and ${b} in the damp air. So ${100 - a} are lost in one case and only ${100 - b} in the other, and it takes ${100 - a} / ${100 - b} = ${num((100 - a) / (100 - b))} times as long.` },
    wrong: [
      { value: (hours * b) / a, why: "You compared how damp the air is. But what dries it is the difference between leaving and coming back.", mistake: "one-of-two", work: [`${hours} × ${b} / ${a} = ${many((hours * b) / a, "hour")}`] },
      { value: (hours * (100 - b)) / (100 - a), why: "The fraction is upside down. In damp air it has to take longer.", mistake: "wrong-way", work: [`${hours} × ${100 - b} / ${100 - a} = ${many((hours * (100 - b)) / (100 - a), "hour")}`] },
      { value: hours, why: "It's true that just as many molecules leave in both cases. But in damp air many more of them come back.", mistake: "one-of-two", work: [`Equally warm, so it's still ${hours} ${hours === 1 ? "hour" : "hours"}`] },
      { value: (100 - a) / (100 - b), why: `That's how many times as long it takes. In the dry air it took ${hours} ${hours === 1 ? "hour" : "hours"}.`, mistake: "stopped-early", work: [`${100 - a} / ${100 - b} = ${num((100 - a) / (100 - b))}`] },
    ],
    typed: { unit: "hours", hint: "Of every 100 molecules that leave, how many come back in each case? Only the difference does the drying." },
    solution: ["Equally warm means that molecules leave at the same rate in both cases. (Let's say the wind is the same too.)", `In the dry air ${a} come back for every 100 that leave, so ${100 - a} are lost. In the damp air ${b} come back, so only ${100 - b} are lost.`, `The same amount of water has to go, but only ${100 - b} are lost where it used to be ${100 - a}. That takes ${100 - a} / ${100 - b} = ${num((100 - a) / (100 - b), 4)} times as long.`, `${hours} × ${num((100 - a) / (100 - b), 4)} = ${many(end, "hour")}.`],
    sense: "The last few percent matter most. Close to 100% nearly as many come back as leave, and at 100% it would never dry.",
    // Another way: let the water go bit by bit and count the hours.
    proof: () => { const water = hours * (1 - a / 100), dt = end / 20000; let left = water, t = 0; while (left > water / 40000) { left -= (1 - b / 100) * dt; t += dt; } return t; },
  };
}

const balanceCases = fromCases({
  1: [
    (r) => {
      const [solid, liquid] = r.pick([["sugar", "tea"], ["salt", "water"], ["sugar", "syrup"], ["blue copper salt", "water"]] as const);
      return {
        question: `Some ${solid} is lying at the bottom of a closed jar of ${liquid}, and no matter how long you wait, no more of it dissolves. The ${liquid} is saturated. What's happening at the surface of the grains?`,
        right: ["As many particles come loose as settle back down", `The ${liquid} is so full of them that for every one that leaves, another one lands.`],
        wrong: [["Nothing anymore, because the water is full", "The water does keep taking up more. But it gives just as many back at the same time.", "still-means-idle"], ["Particles only settle, because the water is full", "Then the grains would grow, and they don't.", "one-of-two"]],
        solution: [`Water molecules keep pulling particles of ${solid} loose, just as before.`, "The more of them are drifting around, the more often one bumps into a grain and sticks.", "Saturated means that the two rates are equal. The amount stays the same, but the traffic never stops."],
        sense: "Pour in a little fresh water, and the grains start shrinking again, because now fewer come back than leave.",
        because: "After months in the closed jar, small grains have changed their shape even though they still weigh the same together. So particles must have moved.",
      };
    },
    (r) => {
      const n = r.pick([60, 70, 80, 90, 110]), hours = r.pick(["a few hours", "a day", "two days"]);
      return {
        question: `You pour water into a jar of dry air and close it. From the start, about ${num(n)} billion billion molecules leave each square millimeter of the water every second. The level sinks a tiny bit, and after ${hours} it stops moving. How many molecules come back to each square millimeter every second then?`,
        right: [`About ${num(n)} billion billion`, "The level can only stay put if as many come back as leave."],
        wrong: [["None, or the level would rise", `It would rise if more came back than left. But ${num(n)} billion billion are still leaving every second.`, "one-of-two"], ["None are leaving or coming back anymore", "The water is as warm as before, so molecules break loose just as before.", "still-means-idle"], [`About ${num(n / 2)} billion billion, half of them`, "Then the other half would be missing every second, and the level would keep sinking.", "one-of-two"]],
        solution: ["How many leave depends on how warm the water is, and that hasn't changed.", "At first few come back, so the level sinks a little. But the air fills up, and more and more come back.", "The level stops moving when the two flows are equal."],
        sense: "The top layer of molecules gets replaced several million times every second, and you don't see any of it.",
        because: `If fewer came back, there would be less and less water. If more came back, there would be more and more. Neither one happens.`,
      };
    },
    (r) => {
      const [one, other] = r.pick([["A glass of water in a dry room", "a glass with a saucer on top"], ["A pot of soup on the table", "the same pot with a lid on"], ["An aquarium without a cover", "one with a glass cover"]] as const);
      return {
        question: `${one} slowly empties, but ${other} doesn't. The water is equally warm in both. So what's different?`,
        right: ["How many molecules return to the water", "Under the cover the air fills with vapor until as many return as leave. In the open room they drift away."],
        wrong: [["How many molecules leave the water", "That depends on how warm the water is, so it's the same in both.", "still-means-idle"], ["The cover presses the molecules down", "The cover only touches the air above. It can't reach down and hold back single molecules.", "atoms-like-stuff"]],
        solution: ["The water is equally warm, so equally many molecules break loose in both.", "Without a cover they wander off into the room, and few find their way back.", "Under the cover they stay nearby. The air gets crowded with them, and more and more fall back in, until the two flows are equal."],
        sense: "That's why a covered pot loses so little water.",
        because: "Put the open one into a room where the air is full of vapor, and it stays full too. So it's the return that matters.",
      };
    },
  ],
  2: [
    (r) => {
      const jar = r.pick(["a jar of water", "a bottle of alcohol", "a box with a wet sponge in it"]);
      return {
        question: `The lid has been on ${jar} for weeks, and everything is in balance. Now you take the lid off. What changes first?`,
        right: ["Fewer molecules return to the liquid", "The vapor drifts away into the room. Molecules keep leaving as before, so now there's less and less liquid."],
        wrong: [["More molecules leave the liquid", "They leave as before. How many break loose depends on how warm the liquid is, and nobody has warmed it.", "one-of-two"], ["Molecules begin to leave the liquid", "They've been leaving all along. While the lid was on, just as many came back.", "still-means-idle"], ["The room sucks the vapor out", "Nothing sucks. The molecules fly around in all directions, and without a lid some of them never come back.", "suction"]],
        solution: ["While everything was in balance, the two flows were equal.", "The lid never had anything to do with the leaving. It kept the vapor in, and that kept the return going.", "Without it the vapor thins out, so fewer molecules come back. More leave than return, and the liquid gets less."],
        sense: "It's like a store at closing time: people are still going out, but nobody comes in.",
        because: "Wrap a wet cloth around the open jar so that the air stays damp. Now hardly anything is lost, even though the lid is off.",
      };
    },
    (r) => {
      const [jar, from, to] = r.pick([["A closed jar, half full of water,", 20, 40], ["A closed bottle, half full of water,", 15, 35], ["A sealed glass box with a dish of water", 10, 30]] as const);
      return {
        question: `${jar} has been standing at ${from} °C, in balance. You take it into a room at ${to} °C. What happens inside?`,
        right: ["More molecules leave than return, until both flows are equal", "When it's warmer, more molecules break loose. The return only catches up once the air has become more crowded."],
        wrong: [["Both flows stay as they are, because the lid is still closed", "The lid doesn't set the flows. Warmer water loses more molecules each second.", "still-means-idle"], ["All the water turns into vapor, a little at a time", "As the air fills up, more and more come back. The flows are equal long before the water is gone.", "one-of-two"]],
        solution: ["Balance means equal flows, so ask which flow the warmth changes right away. It's the leaving.", "More molecules break loose than come back, so the air gets more crowded.", "The more crowded it gets, the more come back. When they catch up, there's a new balance with more vapor and a tiny bit less water."],
        sense: "Take it back into the cold and the opposite happens. The extra vapor turns into drops on the glass.",
        because: `Air at ${to} °C can hold about ${from === 20 ? "3 times" : "3 to 4 times"} as much vapor as at ${from} °C. People have measured this in closed containers just like these.`,
      };
    },
    (r) => {
      const drink = r.pick(["cola", "sparkling water", "lemonade"]);
      return {
        question: `You drink half a bottle of ${drink} and close it tightly again. The next day it's less fizzy, even though no gas has gotten out. Where is the missing carbon dioxide?`,
        right: ["In the space above the drink, which is larger now", "It kept leaving the drink until that space was so crowded that as much came back as left."],
        wrong: [["It got used up while the drink was fizzing", "Atoms don't get used up. The bottle was closed, so the gas must still be in there.", "matter-vanishes"], ["Still in the drink, but it has stopped moving", "The molecules never stop. And there really is less gas in the drink now, which you can taste.", "still-means-idle"]],
        solution: ["In the full bottle there was little space above the drink. It took only a little gas to crowd it, and then the flows were equal.", "Now that space is much larger, and at first there's only air in it.", "So carbon dioxide leaves the drink faster than it comes back, until the space above is crowded again. All of that gas is missing from the drink."],
        sense: "You can squeeze a soft bottle until the drink reaches the top and then close it, so there's little space left. But the bottle slowly gets round again, so it helps less than you'd hope.",
        because: "Open the bottle the next day, and it hisses. So there's gas under pressure above the drink, and it can only have come from the drink.",
      };
    },
  ],
  3: [
    (r) => {
      const stuff = r.pick(["salt", "sugar"]), box = r.pick(["a sealed glass box", "a closed glass cabinet", "a glass bell that lets nothing in or out"]);
      return {
        question: `Two open glasses stand side by side in ${box}. One holds pure water, the other water with a lot of ${stuff} in it. Both are equally warm. You come back a few months later. What do you see?`,
        right: [`The glass with ${stuff} is fuller, and the other has less`, `Fewer water molecules break loose from the ${stuff} solution, but it catches as many from the air as the other glass does. So it gains.`],
        wrong: [["Both are as full as before, because the box is closed", "Closed only means that nothing is lost overall. Each glass still has its own two flows, and they share the same air.", "still-means-idle"], [`The pure water is fuller, because ${stuff} pushes water out`, `It's the other way around. The ${stuff} holds water molecules back, so fewer of them get away.`, "only-one-force"], ["Both have less in them, because open water dries up", "In a closed box the air soon holds as much vapor as it can keep. After that, water can only leave one glass for good by ending up in the other.", "one-of-two"]],
        solution: ["Both glasses share the same air, so equally many molecules come back to each surface.", `In the ${stuff} solution, other particles take up part of the surface, and they also hold on to the water. So fewer water molecules leave it.`, "The dampness of the air settles in between: a little too dry for the pure water and a little too damp for the solution.", "So water moves over, molecule by molecule, until the glass of pure water is empty."],
        sense: "Salt in a shaker gets wet in damp air for the same reason. It catches more water than it lets go.",
        because: "Suppose both levels stopped moving. Then the same air would have to be in balance with a surface that loses many molecules and with one that loses few, and that can't be.",
      };
    },
    (r) => {
      const [stuff, drink] = r.pick([["salt", "salt water"], ["sugar", "syrup"], ["ice", "ice water at exactly 0 °C"]] as const);
      return {
        question: `Many tiny crystals of ${stuff} and one large one lie in a sealed jar of ${stuff === "ice" ? drink : `saturated ${drink}`}. After a very long time the tiny ones are gone and the large one has grown, but the total weight hasn't changed. Why did the large one win?`,
        right: ["Particles come loose more easily from tiny crystals", "At corners and edges a particle has fewer neighbors holding it, and tiny crystals are nearly all edge. So they lose a bit more than they get back, and what they lose settles on the large one."],
        wrong: [["The large one pulls the small ones in", "Particles only pull on their nearest neighbors. The crystals can't feel each other across the jar.", "only-one-force"], ["Nothing is exchanged. The tiny ones only stick to the large one", "Then you'd still find them stuck on as lumps. But the large one is still a single crystal, only bigger.", "still-means-idle"]],
        solution: ["In the whole jar as many particles leave as settle, but that doesn't have to be true for each single crystal.", "On a flat face a particle is held by many neighbors. At an edge or corner it has only a few, so it breaks loose more easily.", "Tiny crystals have a lot of edge for their size, so they lose a little more than they get. The large one gets a little more than it loses."],
        sense: "The same thing happens to ice cream that's kept too long. It gets coarse and icy, because small ice crystals have turned into large ones.",
        because: "Chip the large crystal, and the sharp places wear down while the hollows fill in. The particles always end up where they have the most neighbors.",
      };
    },
    (r) => {
      const t = r.pick([20, 25, 30, 40]);
      return {
        question: `A cylinder at ${t} °C holds some water with only water vapor above it, in balance. You slowly push the piston in until the vapor has half the space, always at ${t} °C, and wait. What's the pressure of the vapor now?`,
        right: ["The same as before, because vapor turned into water", "In half the space the vapor was more crowded, so more molecules fell back into the water than left. That went on until it was as thin as before."],
        wrong: [["Twice as high, because it has half the space", "That's true when no molecule can leave the gas. Here they can go into the water, and half of them do.", "one-of-two"], ["Half as high, because half the vapor has turned into water", "Half of it did. But the rest also has only half the space, so it's just as crowded as before.", "one-of-two"]],
        solution: ["In balance, as many molecules leave the water as come back. How many leave depends only on the temperature, and that hasn't changed.", "Pushing the piston in crowds the vapor. Now more come back than leave, so the vapor thins out.", "This stops when the two flows are equal again, and for that the vapor must be just as crowded as at the start.", "Equally crowded and equally warm means the same pressure."],
        sense: "So at a given temperature, water vapor over water settles at one pressure and no other. At 20 °C it's 2.3 kPa, and at 100 °C it's 101 kPa.",
        because: "Pull the piston back, and a little water turns into vapor until the pressure is the same again. The water always supplies or takes up whatever is needed.",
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
    question: `${["Four", "Five", "Six"][count - 4]} molecules at the surface of water have the energies ${list}, in some unit. A molecule needs at least ${need} to break free, and the one that can leave does. What's the average energy of the ones that stay?`,
    right: { value: after, why: `Only the one with ${fast} can leave. The others have ${sum(slow)} altogether, and ${sum(slow)} / ${count - 1} = ${num(after)}.` },
    wrong: [
      { value: before, why: `That was the average before it left. Without the ${fast}, it's lower.`, mistake: "stopped-early", work: [`(${add} + ${fast}) / ${count} = ${num(before)}`] },
      { value: sum(slow) / count, why: `You divided by ${count}, but only ${count - 1} are left to share it.`, mistake: "one-of-two", work: [`${sum(slow)} / ${count} = ${num(sum(slow) / count)}`] },
      { value: sum(slow), why: `That's what the ${count - 1} have altogether. For the average, divide it among them.`, mistake: "stopped-early", work: [`${add} = ${sum(slow)}`] },
    ],
    typed: { unit: "units", hint: `Which one has at least ${need}? Take it off the list. Then share what's left among the ones that stay.` },
    solution: [`Only one has at least ${need}, the one with ${fast}. It flies off.`, `The others stay, and they have ${add} = ${sum(slow)} altogether.`, `There are ${count - 1} of them, so the average is ${sum(slow)} / ${count - 1} = ${num(after)}.`],
    sense: `The average used to be ${num(before)}. None of the ones that stayed has lost anything, and still the average went down. A lower average means colder water.`,
    // Another way: from the average before. The one that leaves takes more than its share, and the others miss the difference.
    proof: () => before - (fast - before) / (count - 1),
  };
}

function sweat(r: Random): Made {
  const [who, extra] = r.pick([["A cyclist", [400, 500, 600, 700]], ["A runner", [600, 700, 800]], ["A worker in a hot factory", [250, 300, 350]], ["A dancer", [300, 400, 500]], ["A hiker on a steep path", [400, 500, 600]]] as const), heat = r.pick(extra), minutes = r.pick([30, 45, 60, 90, 120]), joules = heat * minutes * 60, g = joules / 2400;
  return {
    question: `${who} has to get rid of ${heat} joules of heat every second. (A joule is a small unit of energy.) The air is as warm as the skin, so only sweat can do it, and each gram that evaporates takes 2,400 joules along. How many grams of sweat have to evaporate in ${minutes} minutes?`,
    right: { value: g, why: `${minutes} minutes is ${num(minutes * 60)} seconds. ${heat} × ${num(minutes * 60)} = ${words(joules)} joules, and at 2,400 for each gram that takes ${num(g)} g.` },
    wrong: [
      { value: g / 60, why: `You used ${minutes} seconds. But those are minutes, and each one has 60 seconds.`, mistake: "square-units", work: [`${heat} × ${minutes} / 2,400 = ${num(g / 60)} g`] },
      { value: 2400 / heat, why: "That's how many seconds one gram lasts. Now find how many grams you need for the whole time.", mistake: "stopped-early", work: [`2,400 / ${heat} = ${num(2400 / heat)}`] },
      { value: (heat * 60) / 2400, why: "That's the sweat for one minute.", mistake: "stopped-early", work: [`${heat} × 60 / 2,400 = ${num((heat * 60) / 2400)} g`] },
    ],
    typed: { unit: "g", hint: "How many joules of heat is it in the whole time? And how many grams does it take to carry that away?" },
    solution: ["The fastest molecules leave the sweat and take their energy along. For a whole gram that's 2,400 joules.", `In ${minutes} minutes, or ${num(minutes * 60)} seconds, there are ${heat} × ${num(minutes * 60)} = ${words(joules)} joules to get rid of.`, `${words(joules)} / 2,400 = ${num(g)} g.`],
    sense: `That's ${num(g / 1000, 2)} ${g / 1000 === 1 ? "liter" : "liters"} of water, and you have to drink it all back. Sweat that drips off hardly takes any heat along, so it has to evaporate.`,
    // Another way: go second by second and let the grams evaporate.
    proof: () => { let gone = 0; for (let s = 0; s < minutes * 60; s++) gone += heat / 2400; return gone; },
  };
}
const words = (n: number): string => (n >= 1e6 ? `${num(round(n / 1e6, 4), 4)} million` : num(n));

const leavingCases = fromCases({
  1: [
    (r) => {
      const [liquid, before] = r.pick([["rubbing alcohol", "The bottle has been in the bathroom for days, so it's no colder than the room"], ["nail polish remover", "The bottle has been on the shelf for weeks, so it's no colder than the room"], ["aftershave", "The bottle has been in the cabinet for months, so it's no colder than the room"], ["water", "You held it in your hand first, until it was as warm as you"]] as const);
      return {
        question: `You put a drop of ${liquid} on your arm. ${before}. Still, the drop feels cold until it's gone, and even colder when you wave your arm. Why?`,
        right: ["The fastest of its molecules fly off", "That brings down the average of the ones that stay, which means a lower temperature. So your skin gives warmth to them."],
        wrong: [["It brings its own cold with it", "It was as warm as everything around it. There's no cold in it that could come out.", "from-outside"], ["Its molecules are cold ones by nature", "A single molecule isn't cold or warm. What counts is how fast they move on average.", "atoms-like-stuff"]],
        solution: ["In every liquid some molecules are much faster than the others.", "The fastest ones at the surface break loose and take their energy along.", "What's left is slower on average, so it's colder, and your skin feels that. When you wave your arm, the ones that left can't come back."],
        sense: "Alcohol cools more than water, because its molecules hold on to each other less tightly and leave faster.",
        because: "Cover the drop with a bit of plastic wrap so that nothing can fly off. Now it soon stops feeling cold.",
      };
    },
    (r) => {
      const [thing, t] = r.pick([["A puddle on the road", 12], ["A wet towel in the shade", 18], ["Spilled water on a table", 20], ["Morning dew on the grass", 10]] as const);
      return {
        question: `${thing} dries up in a few hours, at ${t} °C. But water boils at 100 °C. So how can it get away?`,
        right: [`A few molecules are fast enough to break loose at ${t} °C`, "The temperature is only an average. There are always some molecules that just got several hard knocks in a row."],
        wrong: [["Somewhere the water must have reached 100 °C for a moment", "It never comes near that. It would only have to get that hot to boil, with bubbles of vapor forming inside.", "all-alike"], ["It doesn't turn into vapor. The water breaks up and is gone", "Water doesn't disappear. Its molecules are in the air now, and they may come down as rain.", "matter-vanishes"]],
        solution: [`At ${t} °C the average molecule is far too slow to leave.`, "But they aren't all alike. By chance a few get hard knocks, and those are much faster.", "If one of them is at the surface, it flies off, and bit by bit all of the water goes this way."],
        sense: "The warmer it is, the more fast ones there are. That's why the same water dries much sooner in summer.",
        because: "You can smell coffee even when it isn't hot. What you smell is molecules that have left it, and it's nowhere near boiling.",
      };
    },
    (r) => {
      const drink = r.pick(["cup of tea", "bowl of soup", "mug of cocoa"]);
      return {
        question: `If you put a saucer on a hot ${drink}, it stays hot much longer. What's the most important thing the saucer does?`,
        right: ["It lets many of the escaped molecules fall back in", "Most of the heat from an open cup leaves with the fast molecules. Under a cover many of them come back and bring their energy with them."],
        wrong: [["It keeps the cold of the room from getting in", "Cold isn't a thing that can get in. What cools the drink is energy going out.", "from-outside"], ["It keeps the molecules from leaving the liquid", "They leave as before, because the saucer is far above them. What it changes is how many come back.", "still-means-idle"]],
        solution: ["The fastest molecules leave the hot liquid and take a lot of energy along. That's how an open cup loses most of its heat.", "Under a saucer the vapor can't drift away, so the air fills up with it.", "Now many molecules fall back in, and each one gives its energy back."],
        sense: "After a while, look at the underside of the saucer. It's wet and hot.",
        because: "A thin sheet of plastic wrap hardly keeps any heat in by itself, and yet it works nearly as well as a thick saucer. So it's the vapor that counts.",
      };
    },
  ],
  2: [
    (r) => {
      const t = r.pick([24, 26, 28, 30]), wind = r.pick(["a fan", "a steady wind", "a hair dryer set to cold"]);
      return {
        question: `Two equal thermometers hang in a room at ${t} °C, in front of ${wind}. One is dry, and the other has a wet cloth around its bulb. What do they show?`,
        right: [`The dry one ${t} °C, the wet one clearly less`, "Moving air isn't colder. But it carries off the molecules that leave the cloth, and what stays behind is colder."],
        wrong: [[`Both less than ${t} °C, because moving air is colder`, "It's the same air, only moving. It cools you because you're warmer than the air, or wet. A dry thermometer is neither.", "from-outside"], [`Both ${t} °C, because they're in the same room`, "The cloth keeps losing its fastest molecules, and the ones that stay are slower. So it's colder than the room.", "one-of-two"]],
        solution: ["The dry bulb is as warm as the air, whether the air is moving or not.", "The fastest water molecules fly off the wet cloth, and the moving air carries them away before they can come back.", "So the water that stays gets colder, until as much heat flows in from the warm air as the leaving molecules take along."],
        sense: "The drier the air, the larger the difference. That makes this a common way to measure how damp the air is.",
        because: `Put the wet one under a glass bell. Soon the air in there is full of vapor, and the thermometer climbs back to ${t} °C.`,
      };
    },
    (r) => {
      const [a, b] = r.pick([["In a desert town", "in a harbor in the tropics"], ["In a dry sauna", "in a steam room"], ["On a dry summer day in the mountains", "on a damp day just before a thunderstorm"]] as const);
      return {
        question: `${a} you can stand more heat than ${b}, where you soon feel miserable. You sweat in both places. What makes the difference?`,
        right: ["In damp air many molecules come back to the skin", "Each one that sticks brings its energy with it. Sweat only cools you when more molecules leave than return."],
        wrong: [["In damp air no molecule can leave the skin", "They leave just as before. What has changed is how many come back.", "still-means-idle"], ["Damp air is hotter than dry air", "The thermometer can show the same or even less. What's different is how well your sweat works.", "from-outside"], ["In dry air the sweat is colder when it comes out", "It comes out as warm as your body in both places. It only gets cold when its fast molecules leave.", "from-outside"]],
        solution: ["Sweat cools you because its fastest molecules fly off with their energy.", "Damp air is full of water molecules. Many of them land on your skin, and each one that sticks gives its energy back.", "If nearly as many land as leave, you gain almost nothing, and the sweat only runs down."],
        sense: "If the air is completely full of vapor and as warm as your skin, sweat can't cool you at all. That's dangerous.",
        because: "A fan in the damp room only helps a little, because all it brings is more air that's just as full.",
      };
    },
    (r) => {
      const place = r.pick(["your hand", "your arm", "your finger"]);
      return {
        question: `Steam from a kettle and boiling water are both at 100 °C. But a gram of steam burns ${place} far worse than a gram of the water. Why?`,
        right: ["Steam that turns to water on the skin gives off heat", "Its molecules are pulled into the drop, faster and faster. All the energy it took to set them free goes into your skin."],
        wrong: [["Steam is really much hotter than 100 °C", "Right at the kettle it's at 100 °C, like the water. The difference comes when it touches you.", "one-of-two"], ["Single molecules are sharper than water and get deeper in", "Molecules don't have sharp edges. And they're the same molecules in both.", "atoms-like-stuff"]],
        solution: ["To get out of the water, each molecule had to break away from its neighbors, and that took energy.", "On your cool skin the molecules join up again. The same energy comes back out and goes into your skin.", "And after that there's still a gram of hot water on you, which cools down just as the other one does."],
        sense: "Turning into water gives off about 2,260 joules for each gram. Cooling that gram from 100 °C to 37 °C gives off only about 260.",
        because: "A kettle needs more than six times as long to boil dry as it took to go from cold to boiling. All that energy is in the steam.",
      };
    },
  ],
  3: [
    (r) => {
      const pump = r.pick(["A pump keeps taking out the air and the vapor", "A strong pump runs without a break and takes away everything that's flying around"]);
      return {
        question: `A bowl of water at 20 °C stands under a glass bell. ${pump}. The water begins to bubble, and a few minutes later, still bubbling, it turns to ice. How can it boil and freeze at once?`,
        right: ["The fastest molecules keep leaving, and the rest get slower", "With no air pressing on it, bubbles can form even in cold water. They carry the fast molecules off, and none come back."],
        wrong: [["The pump makes it cold inside, because empty space is cold", "Empty space has no temperature to pass on, and it hardly takes any heat away. A dry stone under the same bell stays warm.", "from-outside"], ["The low pressure pulls the molecules apart, and that freezes them", "Low pressure can't pull. And in ice the molecules aren't apart. They hold on to each other.", "suction"], ["The bubbles are air, and cold air freezes the water", "A little air comes out at first. After that the bubbles are water vapor, and it gets cold because that vapor leaves.", "must-be-air"]],
        solution: ["At any temperature the fastest molecules can leave. Here the pump takes them away, so none of them come back.", "No air is pressing on the water, so vapor can form bubbles inside it even at 20 °C. That's boiling.", "The energy goes out with the vapor, and there's no flame to bring any in, so the water gets colder and colder.", "At 0 °C the slow molecules that are left lock into ice."],
        sense: "About one seventh of the water has to leave as vapor to freeze the rest. Freeze-dried coffee is made in much the same way.",
        because: "Shut the valve to the pump. Vapor collects under the bell, and soon as many molecules return as leave. The bubbles stop, and it gets no colder. So it's taking the molecules away that makes it cold.",
      };
    },
    (r) => {
      const [a, b, wa, wb] = r.pick([["ether", "water", 0.28, 0.45], ["water", "engine oil", 0.45, 0.9], ["gasoline", "glycerin", 0.35, 0.95]] as const);
      return {
        question: `A molecule needs about ${wa} electronvolts to break free from ${a}, and ${num(wb)} from ${b}. You warm both liquids from 20 °C to 40 °C. For which one does the number of molecules that can escape grow by the larger factor?`,
        right: [`For ${b}, because its molecules get away less easily`, "The more energy it takes, the farther out at the fast end the escaping ones are, and that's where a little warmth changes the most."],
        wrong: [[`For ${a}, because its molecules get away more easily`, `It's true that more molecules leave ${a} at both temperatures. But the question is by what factor the number grows.`, "one-of-two"], ["For both by the same factor, because the warming is the same", "That would be right if all molecules were alike and only the average counted. But the ones that escape are the fast few.", "all-alike"]],
        solution: ["Only molecules above a certain energy can leave, and those are the fast end of the crowd.", `For ${a} the bar is low, so many are above it even at 20 °C. For ${b} it's high, and very few are.`, "Warming moves the whole crowd up a little. Near the middle that hardly changes the numbers, but far out at the end it multiplies them.", `So the number for ${b} grows by the larger factor.`],
        sense: "You can see it in the graph in the lesson: raise the bar, and the curve gets steeper.",
        because: `If you work it out with the formula behind the graph, the number grows about ${num(Math.exp(wa * 2.528), 2)} times for ${a} and about ${num(Math.exp(wb * 2.528), 2)} times for ${b}.`,
      };
    },
    (r) => {
      const [thing, t] = r.pick([["wet laundry", -8], ["a wet bed sheet", -5], ["a wet towel", -10]] as const);
      return {
        question: `On a clear, windy winter day you hang up ${thing} at ${num(t)} °C, and soon it's frozen stiff. Two days later it's soft and dry, though it never got warmer than ${num(t)} °C. How did the ice get out?`,
        right: ["Now and then a molecule broke loose from the ice itself and flew off", "The molecules in ice aren't all alike either. A few are fast enough, and the wind keeps them from coming back."],
        wrong: [["The sun must have melted it for a while", "It was never above freezing. Ice can go straight into the air without turning into water first.", "from-outside"], ["Ice can't lose molecules, so the water must have dripped out before it froze", "Some of it did drip out. But the cloth was stiff with ice, and later it wasn't.", "all-alike"]],
        solution: ["In ice the molecules shake in their places, some harder than others.", "Now and then one at the surface gets such a hard knock that it breaks loose and flies off, just as it would from water.", "In dry, windy air hardly any come back. So the ice slowly disappears, without ever melting."],
        sense: "Snow shrinks in this way too, during weeks of frost without any thaw.",
        because: "Ice cubes at the back of a freezer get small and round over the months, and nothing in there was ever above freezing.",
      };
    },
  ],
});

const ideas: Idea[] = [
  {
    id: "cling-push", name: "Neighbors pull and push", concept: true,
    spot: "The question asks why solids keep their shape, why you can't squash something, why things stick or break, or how far apart atoms sit.",
    teach: [
      "Imagine a ball lying at the bottom of a valley. On one side the ground rises like a cliff. On the other side it rises gently and then levels off into flat land. If you put the ball down anywhere near the bottom, it rolls back to the same spot. Two atoms have a spot like that too: a distance from each other where they rest.",
      "When you press them closer, you're pushing the ball up the cliff. That gets hard right away, so you can't squash a stone. When you pull them apart, you're going up the gentle side. It gets steeper for a little while, so the atoms hold on harder. Then it levels off, they hold on less and less, and on the flat land nothing holds them anymore. That's how a wire snaps.",
      "Now let the ball roll back and forth, because that's what warmth does. With only a little of it, the atom stays in its valley, and you have a solid. With a lot of it, the ball rolls right out onto the flat land, and you have a gas. The atoms are the same in both. Only the motion is different.",
      "In a metal, neighboring atoms rest about a quarter of a nanometer apart. A nanometer is a millionth of a millimeter, so four million metal atoms fit side by side in one millimeter. (With the smallest atoms of all, it takes ten million.)",
    ],
    see: {
      demo: { plot: "atomforce" },
      guess: "Read off the force at 0.36, 0.42, 0.5 and 0.9 nanometers. But first, take a guess: is the pull strongest just outside the resting distance, or does it keep growing the farther apart the atoms are?",
      saw: "At 0.36 they push with about 33 piconewtons. The pull is strongest at about 0.42, only 0.04 beyond the resting distance, with nearly 12. At 0.5 it's down to about 6, and at 0.9 there's almost nothing left. That's why a stretched wire holds up to a certain point and then gives way all at once.",
    },
    plan: [
      "Find out how far apart the atoms are now, compared with their resting distance.",
      "Closer means they push. A little farther means they pull. Very far apart means almost nothing.",
      "Ask how strong the jiggling is. Is it enough to carry an atom out of its place?",
      "Never let the atoms themselves stretch, soften or swell.",
    ],
    say: {
      ask: "Why can you squeeze the air in a pump, but not water?",
      points: ["Air molecules are far apart, with empty space between them", "Water molecules are already side by side", "At that distance they push back hard if you press them closer", "The molecules themselves aren't softer or harder"],
      model: "In air the molecules are about ten times their own size apart, so there's a lot of empty space between them. When you squeeze air, you're only taking away some of that space. In water the molecules are already side by side, at the distance where pull and push balance. Try to press them closer, and the push shoots up like a wall. It has nothing to do with the molecules being soft or hard.",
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
    spot: "You're given a pressure and an area, or asked for one: a window, a lid, a tire, a suction cup, a heel, a column of water.",
    teach: [
      "Walk over deep snow in shoes, and you sink in. Put on skis, and you stay on top. You weigh the same both times, but now much more snow is sharing the load. That's what pressure measures: how much push there is on each square meter.",
      "Now think about the air. On every square centimeter, about the size of a fingernail, it pushes with 10 newtons, the weight of a 1 kg bag of sugar. The palm of your hand has about 100 of those square centimeters, so 1,000 newtons press on it. A square meter has 10,000 of them, and that makes 100,000 newtons.",
      "Why doesn't a window break under that? Because the air on the other side pushes back just as hard. You only notice a difference. So whenever air seems to hold, bend or crush something, look at both sides and subtract.",
    ],
    see: {
      demo: { plot: "barometer" },
      guess: "An airplane flies at 10 km, and its cabin is kept at about 0.8 of the pressure at sea level. Read off the pressure outside. Then guess: how hard is a window of 0.1 square meters pushed outward?",
      saw: "The curve shows about 0.3 at 10 km. The difference is 0.8 − 0.3 = 0.5 of the pressure at sea level, or about 50,000 newtons on each square meter. On 0.1 square meters that's 5,000 newtons, the weight of 500 kg. That's why airplane windows are small and thick.",
    },
    plan: [
      "Write the pressure in newtons on each square meter. 1 kPa is 1,000 of them.",
      "Write the area in square meters. 1 m² is 10,000 cm².",
      "Is something pushing back on the other side? Then subtract its pressure first.",
      "Force = pressure × area. To get the pressure, divide the force by the area.",
    ],
    say: {
      ask: "If the air pushes on my chest with thousands of newtons, why don't I get crushed?",
      points: ["The air really does push that hard", "The air and flesh inside push back just as hard", "Only a difference between the two sides does anything", "Take away one side, and you see the force"],
      model: "The air really does push on my chest with several thousand newtons. But the air in my lungs and the flesh around them push back just as hard, so nothing moves. Pressure only does something when the two sides are different. If you pump the air out of a can, you can watch the air outside crumple it.",
    },
    step: "Pressure is drumming",
    make: (r, level): Made | null => {
      if (level === 1) {
        const [place, p] = r.pick([["At sea level", 100], ["In a town at 2,000 m", 80], ["In a village at 3,000 m", 70], ["In a mountain camp at 5,500 m", 50], ["On a stormy day at the coast", 97]] as const);
        const [thing, area] = r.pick([["a tabletop", 1.2], ["a door", 2], ["a closed book", 0.05], ["a phone", 0.01], ["a shop window", 4], ["a sheet of paper", 0.06], ["a drum skin", 0.2], ["the roof of a car", 2.5], ["a pizza box", 0.12], ["a flat TV screen", 0.8]] as const);
        const each = p * 1000, F = each * area;
        if (r.chance(0.35)) return {
          question: `${place}, the air pushes on one side of ${thing} with ${num(F)} N. The area is ${area} m². What is the pressure of the air, in kPa? (1 kPa is 1,000 N on each square meter.)`,
          right: { value: p, why: `${num(F)} / ${area} = ${num(each)} N on each square meter, and that's ${p} kPa.` },
          wrong: [
            { value: (F * area) / 1000, why: "You multiplied by the area. But pressure is what one square meter gets, so you have to divide the force by the area.", mistake: "wrong-way", work: [`${num(F)} × ${area} = ${num(F * area)}`, `${num(F * area)} / 1,000 = ${num((F * area) / 1000)}`] },
            { value: each, why: `${num(each)} is the push on each square meter in newtons. In kilopascals the number is a thousand times smaller.`, mistake: "stopped-early", work: [`${num(F)} / ${area} = ${num(each)}`] },
            { value: F / 1000, why: `That's the whole force, only counted in thousands. You haven't used the area of ${area} m² yet.`, mistake: "one-of-two", work: [`${num(F)} / 1,000 = ${num(F / 1000)}`] },
          ],
          typed: { unit: "kPa", hint: "Pressure = force ÷ area. That gives you newtons on each square meter. Then count them in thousands." },
          solution: ["The pressure is the force on one square meter, so divide by the area.", `${num(F)} / ${area} = ${num(each)} N on each square meter.`, `One kPa is 1,000 of these, so it's ${p} kPa.`],
          sense: "At sea level it's about 100 kPa, and the higher you go, the lower it gets.",
          proof: () => solve((q) => q * 1000 * area - F, 1, 1000),
        };
        return {
          question: `${place}, the air pushes with ${num(each)} N on each square meter. How hard does it push on one side of ${thing} with an area of ${area} m²?`,
          right: { value: F, why: `Force = pressure × area: ${num(each)} × ${area} = ${num(F)} N.` },
          wrong: [
            { value: each / area, why: `You divided by the area. But ${area < 1 ? "this area catches less air than a full square meter" : "this area catches more air than one square meter"}, so the push has to be ${area < 1 ? "smaller" : "larger"} than ${num(each)} N.`, mistake: "wrong-way", work: [`${num(each)} / ${area} = ${num(each / area)} N`] },
            { value: each, why: `That's the push on one whole square meter. Here the area is ${area} m².`, mistake: "one-of-two", work: [`All ${num(each)} N`] },
            { value: 2 * F, why: "You counted both sides, but the question asks for one. And the two pushes point in opposite directions, so they wouldn't add up anyway.", mistake: "wrong-way", work: [`2 × ${num(F)} = ${num(2 * F)} N`] },
          ],
          typed: { unit: "N", hint: "Every square meter gets the same push. How many square meters are there?" },
          solution: [`Each square meter gets ${num(each)} N.`, `Here there are ${area} m²: ${num(each)} × ${area} = ${num(F)} N.`],
          sense: `That's the weight of about ${num(F / 9.8, 2)} kg. Nothing moves, because the air on the other side pushes back just as hard.`,
          // Another way: lay tiles of one square centimeter and add up what falls on each.
          proof: () => { let all = 0; for (let i = 0; i < Math.round(area * 1e4); i++) all += each / 1e4; return all; },
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const [what, inside, outside, areas] = r.pick([
            ["an airplane window", [75, 80], [20, 25, 30], [0.06, 0.08, 0.1, 0.12]],
            ["the window of a pressurized balloon cabin", [70, 90], [10, 15, 20], [0.05, 0.1, 0.15]],
            ["the lid of a vacuum can of coffee", [10, 20, 30], [98, 100, 102], [0.01, 0.02, 0.03]],
          ] as const);
          const a = r.pick(inside), b = r.pick(outside), A = r.pick(areas), high = Math.max(a, b), low = Math.min(a, b), F = (high - low) * 1000 * A;
          return {
            question: `The pressure on the inside of ${what} is ${a} kPa, and the air outside is at ${b} kPa. The area is ${A} m². How strong is the total push on it?`,
            right: { value: F, why: `The two sides push against each other, so the difference is what counts: ${high} − ${low} = ${num(high - low)} kPa. And ${num((high - low) * 1000)} × ${A} = ${num(F)} N.` },
            wrong: [
              { value: high * 1000 * A, why: `That's only the side with ${high} kPa. The air on the other side pushes back with ${low} kPa.`, mistake: "one-of-two", work: [`${num(high * 1000)} × ${A} = ${num(high * 1000 * A)} N`] },
              { value: (high + low) * 1000 * A, why: "You added the two. But they push from opposite sides, so one takes away from the other.", mistake: "wrong-way", work: [`${high} + ${low} = ${num(high + low)} kPa`, `${num((high + low) * 1000)} × ${A} = ${num((high + low) * 1000 * A)} N`] },
              { value: (high - low) * A, why: "The difference is in kilopascals. Each of those is 1,000 N on a square meter, and that step is missing.", mistake: "stopped-early", work: [`${num(high - low)} × ${A} = ${num((high - low) * A)}`] },
            ],
            typed: { unit: "N", hint: "The two sides push against each other. What's left over? Then force = pressure × area." },
            solution: [`There's a push of ${high} kPa from one side and ${low} kPa from the other, and they work against each other.`, `What's left is ${high} − ${low} = ${num(high - low)} kPa, or ${num((high - low) * 1000)} N on each square meter.`, `Force = pressure × area = ${num((high - low) * 1000)} × ${A} = ${num(F)} N, toward the ${a > b ? "outside" : "inside"}.`],
            sense: `That's the weight of about ${num(F / 9.8, 2)} kg. ${a > b ? "Now you know why these windows are built so strong." : "Now you know why the lid is so hard to lift until you let some air in."}`,
            proof: () => solve((f) => low * 1000 + f / A - high * 1000, 0, 1e6),
          };
        }
        const [who, W, what, areas] = r.pick([["A dancer", 550, "one narrow heel", [1, 1.5, 2]], ["A hiker", 750, "one boot", [200, 250]], ["A skier", 800, "two skis", [2500, 3200, 4000]], ["A cat", 40, "four paws", [16, 20]], ["An elephant", 50000, "four feet", [4000, 5000]], ["A skater", 600, "one skate", [6, 8, 10]], ["A camel", 5000, "four feet", [1600, 2000]], ["A person with snowshoes", 700, "two snowshoes", [2000, 2800]]] as const);
        const cm2 = r.pick(areas), p = W / (cm2 / 1e4) / 1000;
        return {
          question: `${who} weighs ${num(W)} N and stands on ${what}, ${num(cm2)} cm² altogether. What is the pressure on the ground, in kPa? (1 kPa is 1,000 N on each square meter.)`,
          right: { value: p, why: `${num(cm2)} cm² is ${num(cm2 / 1e4)} m². ${num(W)} / ${num(cm2 / 1e4)} = ${num(p * 1000)} N on each square meter, which is ${num(p)} kPa.` },
          wrong: [
            { value: p / 100, why: "You counted 100 cm² in 1 m². But it's 100 rows of 100, so there are 10,000.", mistake: "square-units", work: [`${num(cm2)} / 100 = ${num(cm2 / 100)} m²`, `${num(W)} / ${num(cm2 / 100)} = ${num(p * 10)}, so ${num(p / 100)} kPa`] },
            { value: W / cm2, why: `That's the push in newtons on each square centimeter. For kilopascals you need a whole square meter, counted in thousands.`, mistake: "stopped-early", work: [`${num(W)} / ${num(cm2)} = ${num(W / cm2)}`] },
            { value: (W * cm2) / 1e7, why: "You multiplied by the area. But a larger area has to make the pressure smaller. That's what skis are for.", mistake: "wrong-way", work: [`${num(W)} × ${num(cm2 / 1e4)} = ${num((W * cm2) / 1e4)}, so ${num((W * cm2) / 1e7)} kPa`] },
          ],
          typed: { unit: "kPa", hint: "Convert the area to square meters. Then pressure = force ÷ area, counted in thousands." },
          solution: [`The area is ${num(cm2)} / 10,000 = ${num(cm2 / 1e4)} m².`, `Pressure = force ÷ area = ${num(W)} / ${num(cm2 / 1e4)} = ${num(p * 1000)} N on each square meter.`, `In thousands, that's ${num(p)} kPa.`],
          sense: p > 1000 ? "That's far more than under an elephant, which has about 100 kPa under its feet. Narrow heels really do leave dents in wooden floors." : p < 5 ? "That little pressure hardly dents fresh snow. In ordinary shoes it would be about ten times as much." : `The air pushes with about 100 kPa, so this is ${p < 60 ? "less than" : p < 150 ? "about as much as" : "more than"} the push of the air.`,
          proof: () => solve((q) => q * 1000 * (cm2 / 1e4) - W, 0, 1e5),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [what, n, inside, patches] = r.pick([["car", 4, [300, 320, 340], [120, 130, 140, 150, 160]], ["motorcycle", 2, [300, 320, 350], [40, 50, 60]], ["bicycle with its rider", 2, [500, 600, 700], [8, 9, 10]], ["small truck", 6, [500, 550, 600], [150, 180, 200]]] as const);
        const p = r.pick(inside), cm2 = r.pick(patches), A = (n * cm2) / 1e4, W = (p - 100) * 1000 * A;
        return {
          question: `You want to weigh a ${what} without a scale. The air in its ${n} tires is at ${p} kPa, and the air outside is at 100 kPa. Each tire is pressed flat on ${cm2} cm² of road. What's the weight, in newtons?`,
          right: { value: W, why: `It rests on the difference of ${p - 100} kPa, spread over ${n} × ${cm2} = ${n * cm2} cm², or ${num(A)} m². ${num((p - 100) * 1000)} × ${num(A)} = ${num(W)} N.` },
          wrong: [
            { value: p * 1000 * A, why: "You used all the pressure inside. But even a flat tire has 100 kPa in it, just like the air outside, and it carries nothing.", mistake: "one-of-two", work: [`${num(p * 1000)} × ${num(A)} = ${num(p * 1000 * A)} N`] },
            { value: W / n, why: `That's what one tire carries. There are ${n} of them.`, mistake: "stopped-early", work: [`${num((p - 100) * 1000)} × ${num(cm2 / 1e4)} = ${num(W / n)} N`] },
            { value: (p + 100) * 1000 * A, why: "You added the outside pressure, but it works against the one inside.", mistake: "wrong-way", work: [`${p} + 100 = ${p + 100} kPa`, `${num((p + 100) * 1000)} × ${num(A)} = ${num((p + 100) * 1000 * A)} N`] },
            { value: W * 100, why: "You counted 100 cm² in 1 m². There are 10,000.", mistake: "square-units", work: [`${n * cm2} / 100 = ${num(A * 100)} m²`, `${num((p - 100) * 1000)} × ${num(A * 100)} = ${num(W * 100)} N`] },
          ],
          typed: { unit: "N", hint: "A flat tire still has air at 100 kPa in it, and it carries nothing. So which part of the pressure carries the load, and on how much area altogether?" },
          solution: ["A flat tire still has air at 100 kPa in it, the same as outside, and it carries nothing. So the first 100 kPa don't count.", `Only what's above that carries the load: ${p} − 100 = ${p - 100} kPa, or ${num((p - 100) * 1000)} N on each square meter.`, `Together the tires touch the road on ${n} × ${cm2} = ${n * cm2} cm², which is ${num(A)} m².`, `Weight = ${num((p - 100) * 1000)} × ${num(A)} = ${num(W)} N.`],
          sense: `That's about ${num(W / 9.8, 2)} kg, which makes sense for a ${what}. If you let some air out, the tires flatten more, because it takes a larger area to carry the same weight.`,
          proof: () => solve((w) => 100 + w / A / 1000 - p, 0, 1e7),
        };
      }
      if (kind === 1) {
        const [story, hot, cold, areas] = r.pick([
          ["You open a freezer, and warm air at 20 °C flows in. You close the door. The air inside cools to −18 °C, and no air leaks in", 20, -18, [0.3, 0.4, 0.5, 0.6]],
          ["Someone closes a big jar while the dry air in it is at 97 °C. It cools to 20 °C", 97, 20, [0.004, 0.005, 0.006, 0.008]],
          ["Someone closes a steel drum on a hot day, when the air in it is at 47 °C. At night it cools to 7 °C", 47, 7, [0.2, 0.25, 0.3]],
          ["An oven is sealed with air at 227 °C inside, and then it cools to 27 °C", 227, 27, [0.1, 0.15, 0.2]],
        ] as const);
        const A = r.pick(areas), out = r.pick([95, 98, 100, 102]), p = (out * K(cold)) / K(hot), F = (out - p) * 1000 * A, lid = story.includes("door") ? "door" : story.includes("oven") ? "oven door" : "lid";
        const c = (t: number) => (t < 0 ? `(${num(t)})` : num(t));
        const wrongP = (out * cold) / hot;
        return {
          question: `${story}. The air outside is at ${out} kPa, and so was the air inside when it was closed. How hard does the air hold the ${lid} shut, if its area is ${A} m²?`,
          right: { value: F, why: `Inside, the pressure falls to ${out} × ${K(cold)} / ${K(hot)} = ${num(p)} kPa. That's ${num(out - p)} kPa less than outside, and on ${A} m² it makes ${num(F)} N.` },
          wrong: [
            { value: p * 1000 * A, why: "That's only the push of the air inside. The air outside pushes harder, and it's the difference that holds it shut.", mistake: "one-of-two", work: [`${out} × ${K(cold)} / ${K(hot)} = ${num(p)} kPa`, `${num(p * 1000)} × ${A} = ${num(p * 1000 * A)} N`] },
            { value: (out - wrongP) * 1000 * A, why: "You compared the Celsius numbers, but they don't start where the jiggling is smallest.", mistake: "celsius-ratio", work: [`${out} × ${c(cold)} / ${hot} = ${num(wrongP)} kPa`, `${out} − ${c(round(wrongP))} = ${num(out - wrongP)} kPa`, `${num((out - wrongP) * 1000)} × ${A} = ${num((out - wrongP) * 1000 * A)} N`] },
            { value: out * 1000 * A, why: "That would be right if there were nothing inside. But the cooler air is still there and pushes back.", mistake: "one-of-two", work: [`${num(out * 1000)} × ${A} = ${num(out * 1000 * A)} N`] },
            { value: out - p, why: `${num(out - p)} kPa is the difference between the pressures. There's one step left: multiply by the area.`, mistake: "stopped-early", work: [`${out} − ${num(p)} = ${num(out - p)} kPa`] },
          ],
          typed: { unit: "N", hint: "Start with the gas rule, in kelvins: what does the pressure inside fall to? Then look at both sides." },
          solution: [`In kelvins the air inside goes from ${hot} + 273 = ${K(hot)} to ${num(cold)} + 273 = ${K(cold)}.`, `Nothing gets in or out, so the pressure goes with the temperature: ${out} × ${K(cold)} / ${K(hot)} = ${num(p)} kPa.`, `Outside it's still ${out} kPa. The difference is ${num(out - p)} kPa, or ${num((out - p) * 1000)} N on each square meter.`, `On ${A} m² that makes ${num((out - p) * 1000)} × ${A} = ${num(F)} N.`],
          sense: `That's the weight of about ${num(F / 9.8, 2)} kg. ${lid === "door" ? "Nobody could pull that open. A real freezer lets a little air in past the seal, so the door is only hard to open for the first minute or two." : "Let a little air in, and it opens easily."}`,
          // Another way: count the molecules that were locked in, and let them drum at the new temperature.
          proof: () => { const n = crowd(out, K(hot)); return (push(crowd(out, K(cold)), K(cold)) - push(n, K(cold))) * 1000 * A; },
        };
      }
      const [liquid, w] = r.pick([["water", 9800], ["sea water", 10050], ["olive oil", 9000], ["glycerin", 12360], ["honey", 13900], ["mercury", 133000]] as const), [place, p] = r.pick([["at sea level", 100], ["in a town at 1,000 m", 90], ["in a town at 2,000 m", 80], ["in a village at 3,000 m", 70], ["in a mountain camp at 5,500 m", 50]] as const), h = (p * 1000) / w;
      return {
        question: `A long tube stands in an open tank of ${liquid}, and a pump takes all the air out of the top of the tube. One cubic meter of ${liquid} weighs ${num(w)} N. How high can the ${liquid} rise in the tube ${place}, where the air is at ${p} kPa?`,
        right: { value: h, why: `The air outside pushes the ${liquid} up with ${num(p * 1000)} N on each square meter, so it can carry a column of ${num(p * 1000)} / ${num(w)} = ${num(h)} m.` },
        wrong: [
          ...(w === 9800 ? [] : [{ value: (p * 1000) / 9800, why: `That would be right for water, which weighs 9,800 N per cubic meter. But ${liquid} weighs ${num(w)} N.`, mistake: "one-of-two", work: [`${num(p * 1000)} / 9,800 = ${num((p * 1000) / 9800)} m`] }]),
          { value: w / (p * 1000), why: "The fraction is upside down. A heavier liquid has to rise less high, not higher.", mistake: "wrong-way", work: [`${num(w)} / ${num(p * 1000)} = ${num(w / (p * 1000))}`] },
          { value: (p * 1000) / w * 2, why: "You counted the push of the air twice. It pushes on the tank, and the empty space at the top of the tube can't add anything.", mistake: "suction", work: [`The air pushes and the pump pulls: 2 × ${num(h)} = ${num(2 * h)} m`] },
          { value: p, why: `${p} is the pressure in kPa. How high that lifts the ${liquid} depends on how much the ${liquid} weighs.`, mistake: "one-of-two", work: [`${p} kPa, so ${p} m`] },
        ],
        typed: { unit: "m", hint: `The pump doesn't pull. The air on the tank pushes. How many meters of ${liquid} on one square meter weigh ${num(p * 1000)} N?` },
        solution: ["The pump can't pull, because empty space has no hooks. It only takes away the air that was pushing down inside the tube.", `Now the air on the open tank pushes the ${liquid} up, with ${num(p * 1000)} N on each square meter.`, `A column standing on one square meter weighs ${num(w)} N for each meter of its height.`, `It rises until the two are equal: ${num(p * 1000)} / ${num(w)} = ${num(h)} m.`],
        sense: w > 1e5 ? "That's how the first barometers worked: the height of the mercury told you the pressure of the air." : "No pump at the top can lift it higher, no matter how strong it is. That's why deep wells have their pump at the bottom, where it can push.",
        // Another way: pile up thin slices until they are too heavy for the air.
        proof: () => { let height = 0, weight = 0; const slice = h / 5000; while (weight + w * slice * 0.5 < p * 1000) { weight += w * slice; height += slice; } return height; },
      };
    },
  },
  {
    id: "gas-rule", name: "How many molecules, and how warm",
    spot: "Some gas is shut in, and it gets warmed, cooled, pumped up or partly let out. You're asked for a pressure, a temperature or a share of the gas.",
    teach: [
      "Imagine two dials that set the pressure in a tank. One is how many molecules there are in each bit of space, and the other is how warm they are. Double either one, and the pressure doubles. Double both, and it goes up four times.",
      "The first dial is easy to read, but the second one has a trap. Imagine a measuring tape with the first 273 centimeters cut off, and numbers that start over at the cut. You measure two small trees with it and read 27 and 57. Is the second tree twice as tall? No, because the missing piece belongs to both of them. They're 300 and 330 centimeters tall, so the second one is only a tenth taller.",
      "Celsius is a tape like that. It starts where water freezes, and the 273 degrees below that are cut off. Put them back, and you have kelvins: 27 °C is 300 K, and 57 °C is 330 K. That's only a tenth more, so the pressure grows by a tenth.",
      "Every question of this kind has a before and an after. Ask by what factor each dial has changed, and multiply the old pressure by both factors.",
    ],
    see: {
      demo: { widget: "atoms" },
      guess: "Set the box to 20 °C and let the number of hits settle. Now go to 900 °C. In kelvins, that's four times as hot. Will there be four times as many hits?",
      saw: "There are only about twice as many. If the counter showed 14 hits a second at first, it now settles near 28. (The first number depends a little on the size of your screen.) The atoms fly twice as fast, so they hit twice as often. But each hit is also twice as hard. Twice as many hits, each twice as hard, makes four times the pressure, just as the kelvins say.",
    },
    plan: [
      "Write down the pressure, the temperature and how many molecules there are, before and after.",
      "Add 273 to every Celsius temperature.",
      "Find the factor for each dial that changed. Warmer or more crowded means a factor above 1.",
      "Multiply the old pressure by the factors, or solve for whatever the question asks.",
      "Check the direction. Convert kelvins back into Celsius only if the question wants it.",
    ],
    say: {
      ask: "The weather gets twice as warm, from 10 °C to 20 °C. Does the pressure in my tires double?",
      points: ["At zero Celsius there's still plenty of jiggling", "In kelvins it goes from 283 to 293", "That's only about 4 percent more", "So the pressure grows by about 4 percent"],
      model: "No. The 10 and the 20 are counted from the point where water freezes, and the air in the tire doesn't care about that. If you count from where the jiggling is smallest, it goes from 283 to 293 kelvins. That's only about 4 percent more, so the pressure in the tire goes up by about 4 percent too.",
    },
    step: "The gas rule on one line",
    make: (r, level): Made | null => {
      if (level === 1) {
        const p = r.pick([80, 100, 120, 150, 200, 240, 300, 400, 500]), thing = r.pick(["steel bottle", "storage tank", "strong glass flask", "thick rubber hose with closed ends", "closed boiler with nothing but air in it"].slice(0, p < 100 ? 3 : 5));
        if (r.chance(0.5)) {
          const out = r.chance(0.4), k = out ? r.pick([2, 3, 4, 5]) : r.pick([1.5, 2, 2.5, 3, 4]), q = out ? p / k : p * k, part = out ? ["half", "a third", "a quarter", "a fifth"][k - 2] : times(k);
          return {
            question: out ? `The gas in a ${thing} is at ${p} kPa. Some of it is let out, until only ${part} of the molecules are left. The temperature stays the same. What is the pressure now?` : `The gas in a ${thing} is at ${p} kPa. Then more gas is pumped in, until there are ${part} as many molecules. The temperature stays the same. What is the pressure now?`,
            right: { value: q, why: `${capital(part)} ${out ? "of" : "as many"} the molecules make ${part} ${out ? "of" : "as many"} the hits: ${p} ${out ? "/" : "×"} ${k} = ${num(q)} kPa.`.replace(/as many the/g, "as many") },
            wrong: [
              { value: out ? p * k : p / k, why: `That goes the wrong way. ${out ? "Fewer" : "More"} molecules have to mean ${out ? "less" : "more"} pressure.`, mistake: "wrong-way", work: [`${p} ${out ? "×" : "/"} ${k} = ${num(out ? p * k : p / k)} kPa`] },
              { value: p, why: "It's true that the temperature is the same. But the number of molecules counts too, and it has changed.", mistake: "one-of-two", work: [`Same temperature, so it's still ${p} kPa`] },
              ...(out ? [] : [{ value: p * (k + 1), why: `There are ${part} as many molecules altogether. You counted the old ones once more on top of that.`, mistake: "wrong-way", work: [`${p} + ${p} × ${k} = ${num(p * (k + 1))} kPa`] }]),
            ],
            typed: { unit: "kPa", hint: "At the same temperature, the pressure goes with the number of molecules." },
            solution: ["The space and the temperature stay the same, so each molecule hits the walls just as often and as hard as before.", out ? `Now only ${part} of the molecules are there, so there are only ${part} of the hits.` : `Now there are ${part} as many molecules, and so ${part} as many hits.`, `${p} ${out ? "/" : "×"} ${k} = ${num(q)} kPa.`],
            sense: `${out ? "Less" : "More"} gas makes ${out ? "less" : "more"} pressure. Ordinary air is at about 100 kPa.`,
            proof: () => push(crowd(p, 300) * (out ? 1 / k : k), 300),
          };
        }
        const T1 = r.pick([200, 240, 250, 300, 320]), T2 = r.pick([200, 250, 300, 360, 400, 450, 500, 600]), q = (p * T2) / T1;
        if (Math.abs(T2 / T1 - 1) < 0.15) return null;
        return {
          question: `The gas in a ${thing} is at ${p} kPa and ${T1} K. It's ${T2 > T1 ? "heated" : "cooled"} to ${T2} K, and nothing gets in or out. What is the pressure now?`,
          right: { value: q, why: `The temperature is ${num(T2 / T1)} times what it was, so the pressure is too: ${p} × ${T2} / ${T1} = ${num(q)} kPa.` },
          wrong: [
            { value: (p * T1) / T2, why: `The fraction is upside down. The gas got ${T2 > T1 ? "warmer, so the pressure has to go up" : "colder, so the pressure has to go down"}.`, mistake: "wrong-way", work: [`${p} × ${T1} / ${T2} = ${num((p * T1) / T2)} kPa`] },
            { value: p + T2 - T1, why: `You ${T2 > T1 ? "added" : "took away"} the ${Math.abs(T2 - T1)} kelvins ${T2 > T1 ? "to" : "from"} the pressure. But kelvins and kilopascals are different things. What counts is the factor by which the temperature changed.`, mistake: "wrong-way", work: [`${p} ${T2 > T1 ? "+" : "−"} ${Math.abs(T2 - T1)} = ${num(p + T2 - T1)} kPa`] },
            { value: p, why: "It's true that the number of molecules is the same. But now they're flying at a different speed.", mistake: "one-of-two", work: [`Same gas, so it's still ${p} kPa`] },
          ].filter((w) => w.value > 0),
          typed: { unit: "kPa", hint: "The temperatures are already in kelvins. By what factor did the temperature change?" },
          solution: ["Nothing gets in or out, so only the temperature counts, and it's already in kelvins.", `It changes by a factor of ${T2} / ${T1} = ${num(T2 / T1)}, and the pressure changes by the same factor.`, `${p} × ${T2} / ${T1} = ${num(q)} kPa.`],
          sense: `It's ${T2 > T1 ? "warmer" : "colder"} gas in the same space, so the pressure should be ${T2 > T1 ? "more" : "less"} than ${p} kPa.`,
          proof: () => push(crowd(p, T1), T2),
        };
      }
      if (level === 2) {
        const [thing, story, p, t1, t2] = r.pick([
          ["spray can", "Someone forgets an empty, closed spray can in the sun", 100, r.pick([17, 20, 22, 27]), r.pick([50, 60, 70])], ["car tire", "A car tire gets hot on the highway", r.pick([300, 310, 320]), r.pick([10, 15, 20]), r.pick([45, 50, 60])],
          ["steel bottle", "A steel bottle of nitrogen stands near a fire", r.pick([8000, 10000, 15000]), r.pick([15, 20, 25]), r.pick([90, 120, 200])], ["glass jar", "You put a closed glass jar with nothing but air in it into the freezer", 100, r.pick([20, 25, 30]), r.pick([-18, -20, -25])],
          ["bicycle tire", "A bicycle stands outside on a winter night", r.pick([500, 600, 700]), r.pick([18, 20, 22]), r.pick([-5, -8, -12])], ["glass tube", "A sealed glass tube of argon is heated in an oven", r.pick([100, 110]), r.pick([20, 27]), r.pick([400, 500, 627])], ["diver's tank", "A diver's tank was lying in the sun and is now in cold water", r.pick([20000, 22000]), r.pick([45, 50]), r.pick([4, 8, 12])],
        ] as const);
        const q = (p * K(t2)) / K(t1), warm = t2 > t1, c = (t: number) => (t < 0 ? `(${num(t)})` : num(t));
        if (r.chance(0.45)) {
          const shown = round(q, 3), t = (shown / p) * K(t1) - 273, C = num(Math.round(t * 10) / 10), kelvins = num(Math.round((t + 273) * 10) / 10);
          // Near zero Celsius an answer rounded to a whole kelvin would already count as wrong.
          if (Math.abs(t) < 18) return null;
          return {
            question: `The gas in a ${thing} is at ${num(p)} kPa and ${t1} °C. Nothing gets in or out, and the space stays the same. Later the pressure is ${num(shown)} kPa. What is the temperature now, in °C?`,
            right: { value: t, why: `${t1} °C is ${K(t1)} K. The pressure changed by a factor of ${num(shown / p, 4)}, so the temperature is ${K(t1)} × ${num(shown / p, 4)} = ${kelvins} K, or ${C} °C.` },
            wrong: [
              { value: t + 273, why: "That's right, but in kelvins. The question asks for degrees Celsius.", mistake: "stopped-early", work: [`${K(t1)} × ${num(shown)} / ${num(p)} = ${kelvins} K`] },
              { value: (t1 * shown) / p, why: `You used ${t1} °C just as it is. But Celsius doesn't count from the point where the jiggling is smallest.`, mistake: "celsius-ratio", work: [`${t1} × ${num(shown)} / ${num(p)} = ${num((t1 * shown) / p)} °C`] },
              { value: (K(t1) * p) / shown - 273, why: `The fraction is upside down. The pressure went ${warm ? "up, so the gas must be warmer" : "down, so the gas must be colder"}.`, mistake: "wrong-way", work: [`${K(t1)} × ${num(p)} / ${num(shown)} = ${tenths((K(t1) * p) / shown)} K`, `${tenths((K(t1) * p) / shown)} − 273 = ${tenths((K(t1) * p) / shown - 273)} °C`] },
            ],
            typed: { unit: "°C", hint: "Convert the first temperature to kelvins. The temperature changes by the same factor as the pressure. At the end, go back to Celsius." },
            solution: [`Before: ${num(p)} kPa at ${t1} + 273 = ${K(t1)} K.`, `Nothing gets in or out, so temperature and pressure change by the same factor: ${num(shown)} / ${num(p)} = ${num(shown / p, 4)}.`, `The temperature is now ${K(t1)} × ${num(shown / p, 4)} = ${kelvins} K.`, `In Celsius that's ${kelvins} − 273 = ${C} °C.`],
            sense: `The pressure went ${warm ? "up, so it should be warmer" : "down, so it should be colder"} than ${t1} °C.`,
            proof: () => solve((x) => push(crowd(p, K(t1)), x) - shown, 1, 3000) - 273,
          };
        }
        return {
          question: `${story}. The gas in the ${thing} goes from ${t1} °C to ${num(t2)} °C. Nothing gets in or out, and the space stays the same. At first it's at ${num(p)} kPa. What is the pressure at the end?`,
          right: { value: q, why: `${t1} °C is ${K(t1)} K and ${num(t2)} °C is ${K(t2)} K. The pressure goes with the kelvins: ${num(p)} × ${K(t2)} / ${K(t1)} = ${num(q)} kPa.` },
          wrong: [
            { value: (p * t2) / t1, why: `You compared ${num(t2)} with ${t1}. ${t2 < 0 ? "That even gives a pressure below zero, which can't be." : "But Celsius numbers don't start where the jiggling does."}`, mistake: "celsius-ratio", work: [`${num(p)} × ${c(t2)} / ${t1} = ${num((p * t2) / t1)} kPa`] },
            { value: (p * K(t1)) / K(t2), why: `The fraction is upside down. The gas gets ${warm ? "warmer, so the pressure has to go up" : "colder, so the pressure has to go down"}.`, mistake: "wrong-way", work: [`${num(p)} × ${K(t1)} / ${K(t2)} = ${num((p * K(t1)) / K(t2))} kPa`] },
            { value: K(t2), why: `${K(t2)} is the new temperature in kelvins. The question asks for the pressure.`, mistake: "stopped-early", work: [`${num(t2)} + 273 = ${K(t2)}`] },
            { value: p + t2 - t1, why: "You changed the pressure by as many kilopascals as there are degrees. But what counts is the factor, not the difference.", mistake: "wrong-way", work: [`${num(p)} ${warm ? "+" : "−"} ${Math.abs(t2 - t1)} = ${num(p + t2 - t1)} kPa`] },
          ],
          typed: { unit: "kPa", hint: "Add 273 to each temperature. By what factor did it change?" },
          solution: [`Convert both to kelvins: ${t1} + 273 = ${K(t1)} K, and ${num(t2)} + 273 = ${K(t2)} K.`, `So the temperature changes by a factor of ${K(t2)} / ${K(t1)} = ${num(K(t2) / K(t1), 4)}.`, `The same molecules are in the same space, so the pressure changes by the same factor: ${num(p)} × ${K(t2)} / ${K(t1)} = ${num(q)} kPa.`],
          sense: t2 < 0 ? "If you trusted the Celsius numbers, the pressure would be below zero, and there's no such thing." : `If you trusted the Celsius numbers, it would be ${num(t2 / t1)} times the old pressure, which is far off.`,
          proof: () => push(crowd(p, K(t1)), K(t2)),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [thing, p1, t1, p2, t2] = r.pick([
          ["The argon in a welder's bottle", r.pick([15000, 18000, 20000]), r.pick([27, 30, 35]), r.pick([5000, 8000, 10000]), r.pick([5, 8, 12])], ["The air in a diver's tank", r.pick([20000, 22000]), r.pick([35, 40, 45]), r.pick([5000, 6000, 9000]), r.pick([4, 7, 10])],
          ["The air in a car tire with a slow leak", r.pick([320, 330, 340]), r.pick([12, 15, 18]), r.pick([240, 260, 280]), r.pick([40, 45, 50])], ["The gas in a tank out in a field", r.pick([400, 600, 900]), r.pick([-10, -5, 2]), r.pick([200, 300]), r.pick([30, 33, 38])],
        ] as const);
        const share = (100 * p2 * K(t1)) / (p1 * K(t2)), who = r.pick(PEOPLE);
        return {
          question: `${thing} is at ${num(p1)} kPa and ${num(t1)} °C. A few days later ${who} measures again, and now it's at ${num(p2)} kPa and ${num(t2)} °C. What share of the gas is still there, in percent?`,
          right: { value: share, why: `The pressure is ${num(p2 / p1)} of what it was. Part of that comes from the temperature, a factor of ${num(K(t2) / K(t1))}. So the number of molecules is ${num(p2 / p1)} / ${num(K(t2) / K(t1))} = ${num(share / 100)} of what it was.` },
          wrong: [
            { value: (100 * p2) / p1, why: "That would be right if the temperature were the same. But the gas is " + (t2 > t1 ? "warmer now, so it takes fewer molecules to make this pressure." : "colder now, so it takes more molecules to make this pressure."), mistake: "one-of-two", work: [`${num(p2)} / ${num(p1)} = ${num(p2 / p1)}, so ${num((100 * p2) / p1)}%`] },
            { value: (100 * p2 * K(t2)) / (p1 * K(t1)), why: `The factor for the temperature is upside down. ${t2 > t1 ? "Warm molecules push harder, so there are fewer of them than the pressure suggests, not more." : "Cold molecules push less, so there are more of them than the pressure suggests, not fewer."}`, mistake: "wrong-way", work: [`${num(p2 / p1)} × ${K(t2)} / ${K(t1)} = ${num((p2 * K(t2)) / (p1 * K(t1)))}, so ${num((100 * p2 * K(t2)) / (p1 * K(t1)))}%`] },
            { value: 100 - share, why: "That's the share that's gone. The question asks for what's still there.", mistake: "stopped-early", work: [`100 − ${num(share)} = ${num(100 - share)}%`] },
            ...(t1 > 0 ? [{ value: (100 * p2 * t1) / (p1 * t2), why: "You used the Celsius numbers. Both have to be converted to kelvins first.", mistake: "celsius-ratio", work: [`${num(p2)} × ${t1} / (${num(p1)} × ${t2}) = ${num((p2 * t1) / (p1 * t2))}, so ${num((100 * p2 * t1) / (p1 * t2))}%`] }] : []),
          ],
          typed: { unit: "%", hint: "Two things changed: how many molecules there are, and how warm they are. p goes with n × T, so n goes with p ÷ T." },
          solution: [`In kelvins, ${num(t1)} °C is ${K(t1)} K and ${num(t2)} °C is ${K(t2)} K.`, "The pressure goes with n × T, so the number of molecules goes with p ÷ T.", `Before: ${num(p1)} / ${K(t1)} = ${num(p1 / K(t1), 4)}. After: ${num(p2)} / ${K(t2)} = ${num(p2 / K(t2), 4)}.`, `The share that's left is ${num(p2 / K(t2), 4)} / ${num(p1 / K(t1), 4)} = ${num(share / 100)}, which is ${num(share)}%.`],
          sense: `Going by the pressure alone, you'd say ${num((100 * p2) / p1)}%. ${t2 > t1 ? "But the gas is warmer now and pushes harder, so there's less of it than that." : "But the gas is colder now and pushes less, so there's more of it than that."}${p1 > 10000 ? " (Gas that's packed this tightly only follows the rule to within a few percent.)" : ""}`,
          proof: () => (100 * solve((n) => push(n, K(t2)) - p2, 0, 1e29)) / crowd(p1, K(t1)),
        };
      }
      if (kind === 1) {
        const [p1, t1] = [r.pick([98, 100, 102]), r.pick([7, 12, 17, 22, 27])], [height, p2, t2] = r.pick([[5.5, 50, -20], [8, 36, -37], [10, 26, -50], [12, 19, -56], [16, 10, -56], [20, 5.5, -56]] as const), V = r.pick([2, 3, 4, 5, 6, 10]), grown = (p1 * K(t2)) / (p2 * K(t1)), end = V * grown;
        return {
          question: `On the ground, a weather balloon holds ${V} m³ of helium at ${p1} kPa and ${t1} °C. The balloon is soft, so the gas inside always has the same pressure as the air around it. At ${height} km that's ${p2} kPa, at ${num(t2)} °C. How large is the balloon up there, in m³?`,
          right: { value: end, why: `The pressure is ${num(p1 / p2)} times lower, and that makes the balloon ${num(p1 / p2)} times larger. The cold makes it smaller, by a factor of ${K(t2)} / ${K(t1)} = ${num(K(t2) / K(t1))}. Together that gives ${num(end)} m³.` },
          wrong: [
            { value: (V * p1) / p2, why: "That would be right if the temperature were the same. But the gas is colder up there, and slower molecules need less room.", mistake: "one-of-two", work: [`${V} × ${p1} / ${p2} = ${num((V * p1) / p2)} m³`] },
            { value: (V * p1 * K(t1)) / (p2 * K(t2)), why: "The factor for the temperature is upside down. Cold gas takes up less room, not more.", mistake: "wrong-way", work: [`${V} × ${p1} / ${p2} × ${K(t1)} / ${K(t2)} = ${num((V * p1 * K(t1)) / (p2 * K(t2)))} m³`] },
            { value: (V * p2 * K(t1)) / (p1 * K(t2)), why: "The whole thing is upside down. With less pressure around it, the balloon has to grow.", mistake: "wrong-way", work: [`${V} × ${p2} / ${p1} × ${K(t1)} / ${K(t2)} = ${num((V * p2 * K(t1)) / (p1 * K(t2)))} m³`] },
            { value: grown, why: `${num(grown)} is how many times larger it gets. But it started out with ${V} m³.`, mistake: "stopped-early", work: [`${num(p1 / p2)} × ${num(K(t2) / K(t1))} = ${num(grown)}`] },
          ],
          typed: { unit: "m³", hint: "No helium gets out. In p = a fixed number × n × T, n is the number of molecules in each cubic meter, and it goes down when the balloon grows. What must n be up there?" },
          solution: [`In kelvins it goes from ${K(t1)} K to ${num(t2)} + 273 = ${K(t2)} K.`, "p goes with n × T, where n is the number of molecules in each cubic meter. So n goes with p ÷ T.", `Up there n is (${p2} / ${K(t2)}) ÷ (${p1} / ${K(t1)}) = ${num(1 / grown, 4)} of what it was.`, `No molecules have left, so they fill 1 / ${num(1 / grown, 4)} = ${num(grown, 4)} times the space: ${V} × ${num(grown, 4)} = ${num(end)} m³.`],
          sense: "That's why weather balloons are still small when they're let go. They keep growing on the way up, and in the end they burst.",
          proof: () => { const all = crowd(p1, K(t1)) * V; return solve((v) => p2 - push(all / v, K(t2)), V, V * 60); },
        };
      }
      const [story, cold, warm] = r.pick([["A living room got cold while everyone was on vacation. Now it's heated", r.pick([3, 5, 8, 10]), r.pick([20, 22, 24])], ["An oven with a narrow gap in its door is heated", r.pick([17, 20, 27]), r.pick([127, 227, 327, 427])], ["A sauna is heated with its door open a crack", r.pick([15, 18, 20]), r.pick([80, 90, 100])], ["The air in a hot-air balloon, which is open at the bottom, is heated", r.pick([5, 10, 15, 20]), r.pick([90, 100, 110])], ["A greenhouse with open cracks warms up on a sunny morning", r.pick([5, 8, 10]), r.pick([30, 35, 40])]] as const);
      const gone = 100 * (1 - K(cold) / K(warm));
      return {
        question: `${story}, from ${cold} °C to ${warm} °C. Air can get out, so the pressure inside stays the same as outside. What share of the molecules leaves, in percent?`,
        right: { value: gone, why: `At ${num(K(warm) / K(cold))} times the temperature, it only takes ${K(cold)} / ${K(warm)} = ${num(K(cold) / K(warm))} of the molecules to make the same pressure. The other ${num(gone)}% leave.` },
        wrong: [
          { value: 100 - gone, why: "That's the share that stays. The question asks for the share that leaves.", mistake: "stopped-early", work: [`${K(cold)} / ${K(warm)} = ${num(K(cold) / K(warm))}, so ${num(100 - gone)}%`] },
          { value: 100 * (1 - cold / warm), why: "You compared the Celsius numbers. Convert both to kelvins first.", mistake: "celsius-ratio", work: [`${cold} / ${warm} = ${num(cold / warm)}`, `1 − ${num(cold / warm)} = ${num(1 - cold / warm)}, so ${num(100 * (1 - cold / warm))}%`] },
          { value: 100 * (K(warm) / K(cold) - 1), why: `That's how much the temperature grows. But the question asks for a share of the molecules that were there at first, and ${K(cold)} / ${K(warm)} of those stay.`, mistake: "wrong-way", work: [`${K(warm)} / ${K(cold)} − 1 = ${num(K(warm) / K(cold) - 1)}, so ${num(100 * (K(warm) / K(cold) - 1))}%`] },
        ],
        typed: { unit: "%", hint: "The pressure stays the same, and it goes with n × T. If T goes up by some factor, what has to happen to n? Keep three digits until the end." },
        solution: [`In kelvins it goes from ${K(cold)} K to ${K(warm)} K, which is ${num(K(warm) / K(cold), 4)} times as warm.`, "The pressure is a fixed number × n × T, and it stays the same. So n has to go down by the same factor.", `That leaves ${K(cold)} / ${K(warm)} = ${num(K(cold) / K(warm), 4)} of the molecules.`, `So 1 − ${num(K(cold) / K(warm), 4)} = ${num(gone / 100, 3)} of them leave, which is ${num(gone)}%.`],
        sense: story.includes("balloon") ? "That's why it flies: the bag holds less air than the same space outside, so it's lighter." : "You might expect warm air to fill the space more. In fact there's less air in there afterward, and nobody notices.",
        proof: () => { const before = crowd(100, K(cold)); return 100 * (1 - solve((n) => push(n, K(warm)) - 100, 0, before) / before); },
      };
    },
  },
  {
    id: "squeeze", name: "Squeezing heats, pushing outward cools", concept: true,
    spot: "A gas is squeezed quickly, or it pushes something away: pumps, engines, spray cans, wind over mountains, clouds.",
    teach: [
      "Think of table tennis. If you move your paddle toward the ball, it comes back faster than it arrived. If you draw the paddle back just as they touch, the ball drops off slowly. Atoms are like that too. A wall that's moving in gives speed to every atom that hits it, and a wall that's moving away takes speed from it.",
      "You can also follow the energy. The gas pushes back, so you have to do work to push a piston in. That energy has to go somewhere, and it goes into the jiggling. When the gas pushes a piston out, or pushes away the air around it, then the gas does the work and pays for it with its own jiggling. So it gets colder, even though no cold came in.",
      "Why does it matter how fast you do it? Because a warm gas passes its extra energy on to the walls. If you squeeze slowly, the energy leaks away as fast as you put it in, and the gas stays at room temperature. If you squeeze quickly, there's no time for that.",
    ],
    see: {
      demo: { plot: "squeeze" },
      guess: "Set the space left to 0.5 and read off the pressure for the slow and the quick squeeze. Now halve the space once more, to 0.25. Guess first: will the pressure of the quick squeeze just double?",
      saw: "It does more than that. At half the space the quick squeeze gives 2.6 times the pressure, at 114 °C. At a quarter it gives 7.0 times, at 237 °C. So halving the space once more makes the pressure 2.6 times as high again, not just twice. The slow squeeze only gives 2 and then 4. The quick one gains more at every step, because the gas is more crowded and also hotter.",
    },
    plan: [
      "Ask what's moving: is something pressing into the gas, or is the gas pushing something away?",
      "If something presses in, the atoms bounce back faster and the gas gets warmer.",
      "If the gas pushes something away, they bounce back slower and the gas gets colder.",
      "Ask whether there's time for heat to leak in or out. If there is, the temperature evens out again.",
      "If nothing presses in and nothing is pushed away, there's no such heating or cooling.",
    ],
    say: {
      ask: "Clouds form in rising air. But why should air get cold just because it rises?",
      points: ["Higher up, the pressure around it is lower", "So the rising air swells and pushes the air around it away", "Pushing takes energy, and it comes from the jiggling of its own molecules", "Slower molecules mean colder air, and then water vapor gathers into drops"],
      model: "Higher up there's less pressure, so the rising air swells. To do that it has to push the other air out of the way, and that takes energy. The energy comes from the motion of its own molecules, so they get slower and the air gets colder. Once it's cold enough, water molecules stick together when they meet, and a cloud appears.",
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
    spot: "Something melts, freezes, boils, dissolves, burns or rusts. You're asked what has become of the molecules, or how much room or weight there is afterward.",
    teach: [
      "Imagine a dance hall full of couples. At first they stand in rows, every couple in its place. Then the music starts, and they turn and slip past each other. Then the doors open, and they run out into the park. That's ice, water and vapor. It looks different each time, but every couple holds hands all the way through.",
      "Now somebody calls out: change partners! That's a chemical reaction. They're the same people as before, but the couples are new. When wax burns, its carbon and hydrogen let go of each other and join with oxygen instead. What comes out is carbon dioxide and water, and that's not wax in any form.",
      "Nobody gets lost in either case. If you count the atoms before and after, the numbers match, and so do the weights, as long as you catch the gases too.",
      "Ice is a special arrangement. Its molecules hold hands at arm's length, in rings with a hole in the middle. When the rings break, the holes fill up, so water takes up less room than ice. When it freezes again, it needs about 9% more.",
    ],
    see: {
      demo: { plot: "boilstrip" },
      guess: "One kilogram of water is one liter, or 0.001 cubic meters. Along the bottom of this graph is how much room it takes up while it turns into steam. Leave the temperature at 100 °C and look at the curve called Cooler. It runs flat as long as there's still water left, and it bends down where the last drop has become steam. Guess first: will the steam need 10 times as much room as the water, 100 times, or over 1,000 times?",
      saw: "The flat part ends at about 1.7 cubic meters, which is 1,700 times the room the water took up. No molecule has grown, and none were added. They're only about 12 times as far apart as before, and 12 × 12 × 12 is about 1,700. (The rest of what this graph can tell you comes much later in the course.)",
    },
    plan: [
      "Name the molecules before the change.",
      "Name the molecules afterward. Are they still whole, and still the same?",
      "If they're the same, only the arrangement is new. Look at how far apart they are and how freely they move.",
      "If they're different, atoms have changed partners, and you have a new substance.",
      "Count every atom that goes in and comes out, including the ones that come from the air or go into it.",
    ],
    say: {
      ask: "Steam, ice and water look so different. How can you say they're the same thing?",
      points: ["All three are made of the same molecules, two hydrogens and one oxygen", "Only the arrangement and the motion are different", "You can go from one to the other and back by warming and cooling", "In a reaction such as burning you can't go back that way, because the atoms have new partners"],
      model: "All three are made of the same molecules, one oxygen with two hydrogens. In ice they're held in a fixed pattern, in water they slip past each other, and in steam they fly around alone. I can go from one to the other and back just by warming and cooling. If I burn something that doesn't work, because then the atoms have changed partners.",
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
    spot: "Nothing changes anymore in a closed place: a level, a weight, the amount dissolved. Or something disturbs a balance like that.",
    teach: [
      "Turn on the water in a bathtub and pull the plug too. At first the water rises. But the deeper it gets, the harder it presses at the drain, so the faster it runs out. After a while just as much runs out as comes in, and the level stops moving. The level is still, but the water isn't.",
      "A closed jar works the same way. Molecules leave the water at a steady rate, which depends on how warm it is. How many come back depends on how crowded the air above has become. At first only a few do. But the air fills up, more and more come back, and in the end the two flows are equal.",
      "So ask two things about every balance: what sets the rate of leaving, and what sets the rate of return? If you change one of them, the balance tips, and things keep moving until the flows are equal again, at a new level.",
      "Salt in water is the same story. Ions leave the crystal, and the more of them there are in the water, the more come back.",
    ],
    see: {
      demo: { plot: "vaporcurve" },
      guess: "Think of a closed jar with water in it and only water vapor above. The rising curve shows how hard the vapor pushes at each temperature, once as many molecules come back as leave. (1 bar is 100 kPa.) Use the flat line as a ruler: set it to 0.5 bar and read off where it crosses the curve. How much warmer must the jar be for twice that pressure: twice as warm, or only a little warmer?",
      saw: "The lines cross at 81 °C for 0.5 bar and at 100 °C for 1 bar. It takes only 19 degrees more for the vapor to push twice as hard, mostly because it's nearly twice as crowded. Warm water lets many more molecules go, so the air above fills up until just as many return. It's a new balance, busier than the old one, and again nothing seems to move. (Where the lines cross, water boils. That's why the graph says so.)",
    },
    plan: [
      "Name the two flows: what leaves, and what comes back?",
      "Ask what each flow depends on. Leaving goes with the warmth and the surface, and coming back goes with how crowded it is outside.",
      "If the flows are equal, nothing changes overall, though single molecules keep trading places.",
      "If something was changed, ask which flow it changed first. Follow that until the two are equal again.",
    ],
    say: {
      ask: "If water keeps leaving a glass in a closed jar, why doesn't the glass go dry?",
      points: ["It's true that molecules leave all the time", "But they stay in the jar, and some hit the water and stick", "The more vapor there is, the more come back", "In the end as many return as leave"],
      model: "Molecules do leave the water all the time. But in a closed jar they can't go far. They fly around above the water, and now and then one hits it and stays. The more of them there are in the air, the more often that happens. After a while just as many come back as leave, and from then on the level doesn't change.",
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
    spot: "Something wet cools, dries or evaporates below its boiling point: sweat, wind on wet skin, soup, steam that burns.",
    teach: [
      "Five children compare their pocket money: 2, 3, 4, 5 and 16 dollars. That's 6 on average. Now the one with 16 goes home. The other four haven't lost anything, and yet the average drops to 3.50. That's how evaporation cools things. The molecules with the most energy leave, so the average of the ones that stay goes down.",
      "Why the ones with the most energy? Because leaving costs something. A molecule at the surface is held by its neighbors, and only one that's moving very fast can break free. There are always a few of those, even in cold water, so a puddle dries up without ever boiling.",
      "It also works in reverse. A molecule of vapor that falls into the water gets pulled in by the others, faster and faster, and brings all that energy back. So wind, dry air or a pump makes things colder, because the molecules can't return. A lid or damp air keeps things warm, because it brings them back.",
    ],
    see: {
      demo: { plot: "gasspeeds" },
      guess: "These are the speeds of the molecules in nitrogen, the main part of air. At 300 K, read the curve at 1,000 m/s. Then heat it to 600 K, twice as hot. Will there be twice as many molecules near 1,000 m/s?",
      saw: "Near 1,000 m/s it goes from about 1% to about 6%, six times as many. A bit of warmth hardly changes the middle of the crowd, but it changes the fast end a lot. In water it's the fast end that gets away, and that's why warm water dries so much faster.",
    },
    plan: [
      "Ask who can leave: only the few with enough energy.",
      "Ask what's left behind: a crowd that's slower on average, so it's colder.",
      "Ask what happens to the ones that left. Do they come back and bring their energy, or are they carried off?",
      "Put it together: if more leave than return, it cools, and if more return than leave, it warms up.",
    ],
    say: {
      ask: "Why does sweating help on a dry day, and hardly at all in a steam room?",
      points: ["The fastest water molecules leave the skin and take energy along", "The ones that stay are slower, so the skin is cooled", "In damp air just as many molecules come back", "They bring the energy back with them"],
      model: "The sweat on my skin loses its fastest molecules, so what stays behind is cooler, and that cools me. In dry air hardly any of them come back. But in a steam room the air is already full of water molecules. As many land on my skin as leave it, and each one brings its energy back. So the sweat only drips, and I stay hot.",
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
    spot: "You're given or asked for the grams of two substances that join, or you have to find out from the weights how many atoms go together.",
    teach: [
      "Think of a workshop that sells bolts with nuts on them, in closed bags. You can't look inside, but you can read the labels: 400 grams of bolts with 200 grams of nuts, or 400 grams of bolts with 400 grams of nuts. You never find a bag with 300 grams of nuts. What does that tell you? Nuts come as whole things, and each bolt has either one or two of them.",
      "Chemists found out about atoms in just this way, long before anyone could see one. 12 grams of carbon take either 16 grams of oxygen or 32, and nothing in between. So oxygen comes in pieces, one or two for each carbon atom.",
      "To count by weighing, you need the weight of one piece. If we call a hydrogen atom 1, then carbon weighs 12, nitrogen 14 and oxygen 16. So 12 grams of carbon and 16 grams of oxygen have equally many atoms in them. Divide any weight by the weight of one atom, and you get a number you can compare.",
      "Nothing gets lost along the way. Every gram that goes in comes out again, only with new partners.",
    ],
    plan: [
      "Divide each weight in grams by the weight of one atom. That gives you numbers of atoms, counted in equal heaps.",
      "Compare these numbers: how many of one kind are there for each of the other?",
      "Or start from the formula, and find how many heaps of the second kind you need.",
      "Multiply by the weight of one atom to get back to grams.",
      "Check the total: every gram that went in has to come out.",
    ],
    say: {
      ask: "Nobody in 1800 could see an atom. How could they know that matter comes in pieces?",
      points: ["They weighed what joins with what", "The amounts came in fixed proportions", "When two elements make two substances, the amounts are in plain ratios such as 1 to 2", "That's what you get if whole pieces join, one or two at a time"],
      model: "They weighed what goes into a substance. For the same amount of carbon there was either one amount of oxygen or exactly twice that, never anything in between. If matter were smooth like cream, any amount would do. But if it comes in pieces, a carbon atom can take one oxygen or two, and never one and a half. That's just what they measured.",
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
          right: { value: need, why: `By weight, ${first[1] * first[2]} parts of ${first[0]} go with ${second[1] * second[2]} parts of ${second[0]}. So ${num(given)} g take ${num(given)} × ${second[1] * second[2]} / ${first[1] * first[2]} = ${num(need)} g.` },
          wrong: [
            ...(a[1] * b[1] > 1 ? [{ value: (given * second[2]) / first[2], why: `You compared one atom with one atom. But in ${formula} it isn't one of each.`, mistake: "one-of-two", work: [`${num(given)} × ${second[2]} / ${first[2]} = ${num((given * second[2]) / first[2])} g`] }] : []),
            { value: given, why: `You used equal weights. But ${an(first[0])} atom and ${an(second[0])} atom don't weigh the same.`, mistake: "weight-is-number", work: [`${num(given)} g with ${num(given)} g`] },
            { value: (given * first[1] * first[2]) / (second[1] * second[2]), why: `The fraction is upside down. In ${formula}, ${second[0]} makes up the ${second[1] * second[2] > first[1] * first[2] ? "larger" : "smaller"} part of the weight.`, mistake: "wrong-way", work: [`${num(given)} × ${first[1] * first[2]} / ${second[1] * second[2]} = ${num((given * first[1] * first[2]) / (second[1] * second[2]))} g`] },
            { value: given + need, why: `That's the weight of all the ${name.split(",")[0]} you get. The question only asks for the ${second[0]}.`, mistake: "stopped-early", work: [`${num(given)} + ${num(need)} = ${num(given + need)} g`] },
          ],
          typed: { unit: "g", hint: `Weigh a single ${formula}: how much of it is ${first[0]}, and how much is ${second[0]}?` },
          solution: [`Look at a single ${formula}. By weight it has ${first[1]} × ${first[2]} = ${first[1] * first[2]} parts of ${first[0]} and ${second[1]} × ${second[2]} = ${second[1] * second[2]} parts of ${second[0]}.`, `Any other amount has the same proportions. Here ${num(given)} g of ${first[0]} is ${num(k)} × ${first[1] * first[2]} g.`, `So it takes ${num(k)} × ${second[1] * second[2]} = ${num(need)} g of ${second[0]}.`],
          sense: `Together they make ${num(given)} + ${num(need)} = ${num(given + need)} g of ${name.split(",")[0]}, so nothing is lost.`,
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
          [q, p, `You have the right numbers, but they're swapped. ${num(gx)} / ${wx} belongs to ${x}, and ${num(gy)} / ${wy} to ${y}.`, "wrong-way", [`${num(gx)} / ${wx} = ${num(gx / wx)} and ${num(gy)} / ${wy} = ${num(gy / wy)}`, `Written down the wrong way around: ${q} to ${p}`]],
          ...(grams ? [[grams[0], grams[1], `That's the ratio of the grams. But ${an(x)} atom weighs ${wx} and ${an(y)} atom ${wy}, so equal weights don't mean equal numbers.`, "weight-is-number", [`${num(gx)} g and ${num(gy)} g, so ${grams[0]} to ${grams[1]}`]]] : []),
          [1, 1, `One to one would be the simplest. But then ${num(gx)} g of ${x} would take ${num((gx * wy) / wx)} g of ${y}, and here it's ${num(gy)} g.`, "one-of-two", [`${num(gx)} / ${wx} = ${num(gx / wx)}, and the same for ${y}`]],
          [p, q + 1, `Then there would be ${num(((q + 1) * gx * wy) / (p * wx))} g of ${y}, and there are only ${num(gy)} g.`, "any-amount", ["A little more or less doesn't matter"]],
          [p + 1, q, `Then ${num(gy)} g of ${y} would go with ${num(((p + 1) * gy * wx) / (q * wy))} g of ${x}, and there are only ${num(gx)} g.`, "any-amount", ["A little more or less doesn't matter"]],
        ] as [number, number, string, string, string[]][]).filter(([m, n]) => m <= 40 && n <= 40 && id(m, n) !== id(p, q));
        return {
          question: `${num(gx)} g of ${x} ${r.pick(["join", "combine"])} with exactly ${num(gy)} g of ${y}. (Weight of one atom: ${x} ${wx}, ${y} ${wy}.) How many atoms of each kind go together, in the smallest whole numbers?`,
          right: { text: text(p, q), value: id(p, q), why: `Counted in equal heaps of atoms, there's ${num(gx)} / ${wx} = ${num(gx / wx)} of ${x} and ${num(gy)} / ${wy} = ${num(gy / wy)} of ${y}. That's ${p} to ${q}.` },
          wrong: wrong.map(([m, n, why, mistake, work]) => ({ text: text(m, n), value: id(m, n), why, mistake, work })),
          solution: ["Equal weights don't mean equal numbers, so first turn the grams into numbers. Divide by the weight of one atom.", `${capital(x)}: ${num(gx)} / ${wx} = ${num(gx / wx)}. ${capital(y)}: ${num(gy)} / ${wy} = ${num(gy / wy)}. These count the atoms in equal heaps.`, gx / wx === p ? `So there are ${p} ${x} for every ${q} ${y}.` : `Now compare them: ${num(gx / wx)} to ${num(gy / wy)} is the same as ${p} to ${q}.`],
          sense: `Check it backward: ${p} × ${wx} = ${p * wx} for the ${x} and ${q} × ${wy} = ${q * wy} for the ${y}. And ${num(gx)} g to ${num(gy)} g is the same proportion as ${p * wx} to ${q * wy}.`,
          // Another way: try every small group and see whose weights have the right proportion.
          proof: () => { for (let size = 2; size < 20; size++) for (let m = 1; m < size; m++) if (Math.abs((m * wx) / ((size - m) * wy) - gx / gy) < 1e-9) return id(m, size - m); return "none"; },
        };
      }
      if (r.chance(0.5)) {
        const c = r.pick([2, 3, 4, 5, 6, 8, 10]), o = r.int(c + 1, 2 * c - 1), two = o - c, one = c - two, ask = r.pick([[one, 28, "carbon monoxide, CO", "CO", two, 44], [two, 44, "carbon dioxide, CO₂", "CO₂", one, 28]] as const), [n, w, name, sign, m, v] = ask, grams = n * w;
        return {
          question: `${num(12 * c)} g of charcoal, which is carbon, burns in a closed box with ${num(16 * o)} g of oxygen, and both get used up completely. There's too little oxygen to make only carbon dioxide, so some carbon monoxide forms too. How many grams of ${name}, are there? (Carbon atoms weigh 12, oxygen atoms 16.)`,
          right: { value: grams, why: `There are ${c} heaps of carbon and ${o} of oxygen. Each carbon takes one oxygen, and the ${two} left over ${two === 1 ? "turns" : "turn"} ${two} of them into CO₂. So there ${one === 1 ? "is 1 heap" : `are ${one} heaps`} of CO and ${two} of CO₂, and ${n} × ${w} = ${num(grams)} g.` },
          wrong: [
            { value: m * v, why: `That's the ${sign === "CO" ? "carbon dioxide" : "carbon monoxide"}. You found both gases and picked the other one.`, mistake: "stopped-early", work: [`${m} × ${v} = ${num(m * v)} g`] },
            { value: c * w, why: `That would be all the carbon as ${sign}. ${sign === "CO" ? `But then ${two} ${two === 1 ? "heap" : "heaps"} of oxygen would be left over.` : `But for that you'd need ${2 * c} heaps of oxygen, and there are only ${o}.`}`, mistake: "one-of-two", work: [`${num(12 * c)} / 12 = ${c}`, `${c} × ${w} = ${num(c * w)} g`] },
            { value: 12 * c + 16 * o, why: "That's the weight of both gases together. The question asks for only one of them.", mistake: "stopped-early", work: [`${num(12 * c)} + ${num(16 * o)} = ${num(12 * c + 16 * o)} g`] },
            { value: 6 * c + 8 * o, why: "You split everything in half. But nothing says the two gases have to weigh the same. The numbers of atoms decide that.", mistake: "weight-is-number", work: [`(${num(12 * c)} + ${num(16 * o)}) / 2 = ${num(6 * c + 8 * o)} g`] },
          ],
          typed: { unit: "g", hint: "Turn both weights into heaps of atoms, and start by giving each carbon one oxygen. How much oxygen is left, and what does it do?" },
          solution: [`Count in heaps: ${num(12 * c)} / 12 = ${c} heaps of carbon atoms and ${num(16 * o)} / 16 = ${o} heaps of oxygen atoms.`, `Give each carbon one oxygen. That uses ${c} heaps, so ${two} ${two === 1 ? "is" : "are"} left. At this point all the carbon would be CO.`, `Each heap that's left turns one heap of CO into CO₂. So ${two} ${two === 1 ? "heap is" : "heaps are"} CO₂ and ${c} − ${two} = ${one} ${one === 1 ? "is" : "are"} CO.`, `One heap of CO weighs 12 + 16 = 28 g, and one of CO₂ weighs 12 + 32 = 44 g. So there are ${n} × ${w} = ${num(grams)} g of ${sign}.`],
          sense: `Check the total: ${one} × 28 + ${two} × 44 = ${num(28 * one + 44 * two)} g, and ${num(12 * c)} + ${num(16 * o)} = ${num(12 * c + 16 * o)} g went in. This is why a stove needs fresh air. With too little oxygen it makes poisonous carbon monoxide.`,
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
        question: `You pour ${cup} of water, ${liters} ${liters === 1 ? "liter" : "liters"}, into the sea. That's ${big(inCup * 1e24)} molecules. Suppose they spread evenly through ${sea}, which would fill ${big(cups * 1e6)} of these ${cup.includes("glass") ? "glasses" : cup.includes("cup") ? "cups" : cup.includes("jug") ? "jugs" : "bottles"}. Now you take just as much water back out of the sea. How many of the first molecules are in it?`,
        right: { text: say(some), value: back, why: `The molecules are spread over ${big(cups * 1e6)} portions, so divide ${big(inCup * 1e24)} by that. Each portion gets about ${big(some)}.` },
        wrong: [
          { text: "Most likely none", value: "none", why: "The sea is huge, but the number of molecules is much larger still. One small portion has far more molecules in it than there are portions in the whole sea.", mistake: "matter-vanishes", work: ["So little in so much is almost nothing"] },
          { text: say(cups * 1e6), value: cups * 1e6, why: "That's the number of portions in the sea. You still have to share the molecules among them.", mistake: "stopped-early" },
          { text: "One or two", value: 1.5, why: "That would be right if there were about as many molecules in one portion as there are portions in the sea. But there are far more molecules.", mistake: "matter-vanishes" },
        ],
        solution: [`${capital(cup)} holds ${big(inCup * 1e24)} molecules, and each of them is a whole piece.`, `After mixing, they're shared evenly among ${big(cups * 1e6)} portions.`, `So each portion gets the first number divided by the second, about ${big(some)}.`],
        sense: "So a glass of water holds molecules from nearly every glass that was poured out long ago. That's how small they are, and how many. (Strictly speaking, water molecules keep trading hydrogen atoms with each other. It's the oxygen atoms you'd meet again.)",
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
      solution: ["Hard to squash means that something pushes back when the atoms get closer.", "Hard to stretch means that something pulls back when they get farther apart.", "One kind of force can't do both. So there must be a distance where the pull and the push are equal, and that's where the atoms sit.", "If you move them in or out, one of the two forces wins and brings them back. And all the while they keep jiggling around that spot."],
      sense: "Bend the spoon gently, and it springs back. That's billions of atoms going back to their places.",
    },
    // The palm of a hand is about 0.01 square meters.
    "1xy06v7": {
      idea: "pressure", level: 1,
      typed: [
        { value: 10000000, why: "You divided by the area. But your hand catches less air than a full square meter, so the push has to be smaller than 100,000 N.", mistake: "wrong-way", work: ["100,000 / 0.01 = 10,000,000 N"] },
        { value: 100000, why: "That's the push on a whole square meter. A palm is only a hundredth of that.", mistake: "one-of-two", work: ["All 100,000 N on one palm"] },
        { value: 0, why: "It's true that you don't feel anything. But the push is there. It's canceled by an equal push on the back of your hand.", mistake: "still-means-idle", work: ["I feel nothing, so 0 N"] },
        { value: 2000, why: "You counted both sides of the hand, but the question is about the palm. And the two pushes point in opposite directions, so they wouldn't add up anyway.", mistake: "wrong-way", work: ["2 × 100,000 × 0.01 = 2,000 N"] },
      ],
      solution: ["Pressure tells you how much push there is on each square meter, and here that's 100,000 N.", "The palm is 0.01 of a square meter, so it gets 0.01 of that push.", "Force = pressure × area = 100,000 × 0.01 = 1,000 N."],
      sense: "That's the weight of a 100 kg person on your palm. The same push on the back of your hand balances it, so you don't notice.",
    },
    // You leave a sealed bottle of air in the sun.
    "6rasr6": {
      idea: "gas-rule", level: 1, options: [{ mistake: "matter-vanishes" }, null, { mistake: "atoms-like-stuff" }],
      solution: ["The bottle is sealed, so it has just as many molecules as before, in the same space.", "What the sun changes is their speed. Warmer means they move faster.", "Fast molecules reach the walls more often, and each hit is harder. More hits and harder hits are what we call a higher pressure."],
      sense: "In the evening they slow down again, and the pressure goes back to what it was. So nothing was added.",
    },
    // It was sealed at 27 °C with a pressure of 100 kPa. The sun warms it to 57 °C.
    w957zo: {
      idea: "gas-rule", level: 2,
      typed: [
        { value: 211, why: "You compared 57 with 27. But Celsius numbers don't start where the jiggling is smallest, so their ratio doesn't mean anything.", mistake: "celsius-ratio", work: ["100 × 57 / 27 = 211 kPa"] },
        { value: 90.9, why: "The fraction is upside down. The air got warmer, so the pressure has to go up.", mistake: "wrong-way", work: ["100 × 300 / 330 = 90.9 kPa"] },
        { value: 130, why: "You added the 30 degrees to the pressure. But degrees and kilopascals are different things. What counts is the factor by which the temperature grew.", mistake: "wrong-way", work: ["57 − 27 = 30", "100 + 30 = 130 kPa"] },
        { value: 330, why: "330 is the new temperature in kelvins. The question asks for the pressure.", mistake: "stopped-early", work: ["57 + 273 = 330"] },
      ],
      solution: ["Convert both temperatures to kelvins: 27 + 273 = 300 K, and 57 + 273 = 330 K.", "So the temperature grew by a factor of 330 / 300 = 1.1.", "The bottle is sealed and keeps its size, so the pressure grows by the same factor.", "1.1 × 100 = 110 kPa."],
      sense: "A tenth more isn't much. That's why bottles don't burst in the sun every summer.",
    },
    // A full glass bottle of water is left in the freezer and cracks.
    "170y6je": {
      idea: "same-molecules", level: 1, options: [null, { mistake: "atoms-like-stuff" }, { mistake: "must-be-air" }],
      solution: ["Nothing gets into the closed bottle, so it has the same molecules in it before and after.", "In liquid water they're close together, in no fixed order.", "In ice each one holds on to four neighbors, and together they build rings with a hole in the middle. This open pattern takes up about 9% more room.", "The bottle was full, so there was no room left, and the ice broke the glass."],
      sense: "If you only fill the bottle nine tenths full, it has a good chance of surviving.",
    },
    // A jar half full of water is tightly closed.
    pg1arz: {
      idea: "balance", level: 1, options: [{ mistake: "still-means-idle" }, null, { mistake: "still-means-idle" }],
      solution: ["Molecules at the surface get hard knocks from their neighbors, and now and then one breaks loose. The lid far above doesn't change that.", "In the closed jar they can't get away, so some of them hit the water again and stick.", "The more vapor there is, the more come back. After a while as many return as leave.", "From then on the level doesn't move, though the traffic is as busy as ever."],
      sense: "If you cool the outside of the jar, drops appear on the inside of the glass. So there were water molecules in the air all along.",
    },
    // You climb out of a pool on a warm but windy day and shiver.
    t0frkf: {
      idea: "fast-leave", level: 2, options: [{ mistake: "from-outside" }, { mistake: "from-outside" }, null],
      solution: ["The water on your skin loses its fastest molecules. What stays is slower on average, and that means colder.", "In still air a cloud of vapor hangs around you. Many of its molecules fall back on your skin and bring their energy back.", "The wind blows this cloud away. Molecules keep leaving, but hardly any come back.", "So the water gets much colder, and it takes warmth from your skin."],
      sense: "Dry yourself off, and the shivering stops, even though the wind is blowing as before.",
    },
    // Damp air over warm ground rises.
    "1w3wx1m": {
      idea: "squeeze", level: 2, options: [{ mistake: "from-outside" }, null, { mistake: "suction" }],
      solution: ["The rising air swells, because the pressure around it gets lower. To swell, it has to push the other air aside.", "Pushing takes energy. There's hardly any time for heat to get in from outside, so the energy comes from the motion of its own molecules, and the air gets colder.", "The water vapor's molecules get slower too. When slow ones meet they stick together, usually on a speck of dust.", "Once more of them stick than break loose, drops grow, and a lot of drops make a cloud."],
      sense: "Dry air cools by about 1 °C for every 100 m it rises. After 1 km that's 10 °C, which is often enough to make a cloud.",
    },
    // You chip a corner off a salt crystal.
    "1yd7dtq": {
      idea: "balance", level: 3, options: [null, { mistake: "still-means-idle" }, { mistake: "one-of-two" }],
      solution: ["The water is saturated. At every moment as many ions leave the crystal as settle on it, so the weight stays the same.", "But they don't have to leave and settle at the same places.", "At an edge or a rough spot an ion has few neighbors holding it, so it leaves easily. In a dent it's held from many sides, so an ion that lands there stays.", "Little by little, ions move from the sharp places into the gap, and the corner fills in."],
      sense: "If nothing moved at all, the crystal would keep its broken corner forever.",
    },
    // Which of these is a chemical reaction?
    "1b7vsy1": {
      idea: "same-molecules", level: 1, options: [null, { mistake: "judged-by-looks" }, { mistake: "judged-by-looks" }],
      solution: ["For each one, ask whether you still have the same molecules afterward.", "Ice melting: they're water molecules before and after. They only move more freely.", "Sugar in tea: each sugar molecule stays whole. They only spread out.", "A nail rusting: iron atoms join with oxygen. That makes rust, a new substance, so this is the reaction."],
      sense: "Freeze the water or dry the tea, and you have the ice and the sugar back. You can't turn rust back into a nail that way.",
    },
    // A pot of water has been boiling for ten minutes.
    "1fxoekv": {
      idea: "same-molecules", level: 2, options: [{ mistake: "must-be-air" }, { mistake: "judged-by-looks" }, null],
      solution: ["Cold water has a little air dissolved in it. That comes out while the water warms up, and after ten minutes it's nearly all gone.", "To make hydrogen and oxygen, the molecules themselves would have to break. That takes about seven times as much energy as freeing them from each other, and a stove isn't hot enough for that.", "What a stove can do is shake whole molecules loose from their neighbors. At the hot bottom so many come loose that they fill a bubble.", "So the big bubbles are water vapor and nothing else."],
      sense: "Hold a cold lid in the steam. What drips off it is water.",
    },
    // In one gas, 12 grams of carbon are joined with 16 grams of oxygen.
    "1s559zv": {
      idea: "whole-pieces", level: 2, options: [{ mistake: "any-amount" }, null, { mistake: "any-amount" }],
      solution: ["Both have the same 12 grams of carbon, so compare the oxygen: 32 / 16 = 2, exactly.", "If oxygen were smooth like cream, any amount in between should turn up too, and none does.", "If it comes in pieces, each carbon atom can take one or two and nothing in between. That fits.", "So the first gas has one oxygen for each carbon, CO, and the second has two, CO₂."],
      sense: "One oxygen atom and one carbon atom weigh 16 to 12, which is exactly the first gas.",
    },
  },
};
