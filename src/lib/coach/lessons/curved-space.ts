/** The coach for "Curved space": measuring from inside, what mass does to space, falling, clocks at different heights, and the path of most own time. */
import { area, type Case, fromCases, moving, slope, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { an, capital, many, num, PEOPLE, plus, round } from "../write";
import type { Random } from "../random";

const mistakes: Mistake[] = [
  {
    id: "needs-outside", habit: "viewpoint", name: "Wanted to look from outside",
    thinking: "With every curved thing you know, you see its shape by looking at it from somewhere else in the room. So it seems you'd have to step outside to tell, and that a curved space needs something around it.",
    why: [
      "Surveyors have never seen your country from outside. But if they measure the angles between three far mountaintops, standing on the ground, they get a little more than 180 degrees in all.",
      "The bug on the ball never uses the room around the ball either. All it has are distances and angles in its own surface. If those don't fit on a flat sheet, its world is curved, and that's all the word means.",
    ],
    fix: "Ask what someone inside would find with rulers and angles. A space is curved when those numbers don't follow the rules of a flat table.",
    always: "Ask what the bug can measure, not what you can see.",
  },
  {
    id: "bent-is-curved", habit: "picture", name: "Took bent or closed for curved",
    thinking: "A rolled-up sheet looks round to us, and if you walk around it you come back to the start, just as you do on a ball. Both remind you of a curved world, so it's natural to count them as the same thing.",
    why: [
      "Draw a triangle on a sheet of paper and roll the sheet up. No line got longer and no angle changed, so for a bug everything is still the way it was on the table. Now press a piece of orange peel flat. It tears, because its distances don't fit on a table.",
      "Coming back only tells you how the edges are joined. Tape the left edge of a sheet to the right one, and a straight walk brings you home, even though nothing was stretched.",
    ],
    fix: "Ask whether you could lay the thing flat without stretching or tearing it. If you can, it's flat for anyone who lives on it.",
    always: "Press it flat in your mind. If it has to tear or stretch, it's curved.",
  },
  {
    id: "flat-rule", habit: "limits", name: "Used a rule beyond its limits",
    thinking: "The rule works where you learned it: 2 π r and 180 degrees on flat paper, one time and one density for everybody at everyday speeds, no difference inside a small box. Nothing in the rule tells you where it stops, so you'd expect it to hold everywhere.",
    why: [
      "Peel a round cap off an orange and press it flat. The rim splits open, because it was too short for a flat disk with that radius. Or take a globe and go from the pole to the equator, a quarter of the way along it, and back up. That triangle has three right angles, 270 degrees in all.",
      "The same thing happens with speed. At 0.6 of the speed of light a clock counts 4 seconds while ours counts 5, though at walking speed nobody would ever notice a difference.",
    ],
    fix: "Ask what the rule was made for: flat, slow, small. If one of those doesn't fit your problem, find out how far off the old rule is.",
    always: "Flat, slow, small? If not, check the old rule first.",
  },
  {
    id: "average-is-all", habit: "part", name: "Took the average for everything",
    thinking: "The total is zero, or the average is, and zero usually means there's nothing there. That's a natural way to read it, until you remember that several directions were added up.",
    why: [
      "Suppose you lend 4 dollars to one friend and borrow 2 from each of two others. Your balance is zero, but there are still three debts to settle.",
      "Let a round cloud of marbles fall from high above the Earth. It gets longer up and down and thinner from both sides, while its volume stays the same. The three directions add up to zero, and yet a lot is happening to the cloud.",
    ],
    fix: "Before you add, ask what each direction does by itself. A total of zero can hide a stretch one way and a squeeze another way.",
    always: "A zero average can hide a lot. Look at each direction.",
  },
  {
    id: "pull-kept", habit: "viewpoint", name: "Kept the pull in Einstein's picture",
    thinking: "The Earth pulls on things. That's how we all learned it, and it gives the right numbers. So the pull easily slips back in, even when the question is about the picture that does without it.",
    why: [
      "Let a phone with a motion sensor fall onto a pillow. During the fall the sensor shows zero, so nothing is pushing the phone. When it lies on the table, the sensor shows 9.8 m/s² upward, because the table pushes it.",
      "In Einstein's picture the sensor is right. Whatever falls is left alone, and you on your chair are the one who gets pushed, all day long.",
    ],
    fix: "Ask what touches the thing. If nothing does, it's left alone and follows its path of most proper time. If it rests on the ground, the ground is pushing it off that path.",
    always: "Falling is being left alone. Standing is being pushed.",
  },
  {
    id: "floats-no-gravity", habit: "cause", name: "Read floating as no gravity",
    thinking: "Near the Earth things drop to the floor, and far from everything they float. So floating seems to prove that there's no gravity, and a stone you let go of ought to give the Earth away.",
    why: [
      "The space station is only about 400 km up, where the pull is still nearly nine tenths of what it is down here. If you stood on a tower that high, you could walk around almost as you do at home.",
      "Things float when the floor falls along with them. If the cable of your elevator is cut and you let go of your keys, they stay beside your hand, even though you're close to the ground.",
    ],
    fix: "Ask how the floor moves. If the box falls as freely as the things in it, everything in it floats, no matter how near the Earth is.",
    always: "Things only drop if the floor isn't falling with them.",
  },
  {
    id: "made-an-exception", habit: "limits", name: "Made an exception",
    thinking: "The rule was found with falling stones and ticking clocks. Light has no weight to pull on, and a heart isn't a clock, so it's sensible to think the rule doesn't apply to them.",
    why: [
      "Suppose your heart didn't follow along. Then you could sit in a closed room, compare your heart with your watch, and know how high up the room is. But nothing you do inside a small closed box can tell you that.",
      "Light has been tested. During an eclipse, stars near the edge of the Sun appear in slightly the wrong place, because their light gets bent on its way past.",
    ],
    fix: "Take the word \"any\" seriously: no experiment of any kind. Whatever holds for stones and clocks holds for light, atoms and bodies too.",
    always: "No exceptions: stones, light, clocks and hearts all follow.",
  },
  {
    id: "wrong-way", habit: "direction", name: "Turned the direction around",
    thinking: "You knew that there's a difference. It's just easy to get it the wrong way around, because these effects are too small to see in daily life, so you have no memory to help you.",
    why: [
      "Keep one sure case for each. Light loses energy as it climbs, so fewer crests arrive upstairs each second than the clock below says it sent. Crests can't get lost, so the clock below must be slow. Higher is faster.",
      "And someone who rushes away and comes back is younger than the one who waited, so moving is slower. Height and speed work against each other.",
    ],
    fix: "Get the size first. Then decide the direction separately, using a case you're sure of.",
    always: "Decide the direction separately, with a case you're sure of.",
  },
  {
    id: "lost-power", habit: "units", name: "Lost a unit or a power of ten",
    thinking: "The numbers here are nothing like the ones in daily life, and there are many small steps: kilometers to meters, seconds to microseconds, degrees to radians, powers to add and subtract. After one slip the method is still right, but the size isn't.",
    why: [
      "A clock on a mountain gains about 10⁻⁵ s in a year. Is that 10 milliseconds or 10 microseconds? Write 10⁻⁵ as 10 × 10⁻⁶. A microsecond is 10⁻⁶ s, so it's 10 microseconds.",
      "It also helps to check the size. If mountain clocks gained whole milliseconds a day, phone networks would have noticed it without knowing anything about Einstein.",
    ],
    fix: "Turn everything into meters, kilograms and seconds first, and work with the powers of ten separately. Change to small units or degrees only at the end.",
    always: "Meters and seconds first, small units last.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the fraction over",
    thinking: "You had the right numbers and put them together upside down. That happens easily when a formula is new and the letters don't mean much to you yet.",
    why: [
      "Make one number huge and see where the answer goes. A larger ball is flatter, so the same triangle must have a smaller extra angle on it. If your version gives a larger one, it's upside down.",
      "It works for mass too. More mass has to curve space more, so if twice the mass gives you half the effect, you've divided where you should have multiplied.",
    ],
    fix: "Before you calculate, say it in words: more of this gives more, or less, of that.",
    always: "Make one number huge and watch which way the answer goes.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Gave a neighboring number",
    thinking: "What you worked out is a real quantity, and it belongs to this problem. But it's a number along the way, or the answer to the question next door. It feels finished because it took some work.",
    why: [
      "Take a triangle whose angles add up to 205 degrees. Its extra angle isn't 205, it's 25. Both numbers are true, but only one of them was asked for.",
      "Units often give it away. The area of a ball divided by 4 π is in square meters, and a radius is in meters, so you still have to take a square root.",
    ],
    fix: "Before you answer, say what your number is, with its unit. Then read the last sentence of the question again.",
    always: "Name your number, then read the last sentence once more.",
  },
  {
    id: "wrong-power", habit: "scaling", name: "Let it grow with the wrong power",
    thinking: "You saw that one thing grows with the other, and that's right. It just doesn't grow in that proportion. We're used to prices, where twice as much costs twice as much. With areas, volumes, falling and gravity there's a square or a cube, and it's easy to miss it or put it in the wrong place.",
    why: [
      "Roll a snowball twice as wide. It doesn't take twice as much snow, it takes eight times as much. So it has eight times the mass, though it's only twice as wide.",
      "Or fall for twice as long. You get four times as far, because you're also falling faster. Always try a doubling before you trust a rule.",
    ],
    fix: "Find the power in the rule first. Areas go with the square, volumes with the cube, and a fall with the square of the time. What's left over in a falling box goes with one over the cube of the distance.",
    always: "Double one thing and ask: twice, four times or eight times?",
  },
  {
    id: "one-part-only", habit: "part", name: "Left out one part",
    thinking: "Several things go into the answer, and you used most of them. It's easy to overlook the missing one, because the rest already gives a sensible-looking number.",
    why: [
      "The clocks of navigation satellites gain 46 microseconds a day from their height and lose 7 from their speed. If you correct them for height alone, they're off by 7 microseconds every day, and light goes 2 km in that time.",
      "The same goes for the numbers in a formula. If you leave out a 3 or a ½, the answer comes out just as wrong as if you'd measured badly.",
    ],
    fix: "List what adds to the answer and what takes away from it, with every number that belongs to each. Then calculate.",
    always: "Before you write the answer, ask what else has a say in it.",
  },
  {
    id: "pairs-wrong", habit: "adding", name: "Counted pairs twice or lost the squares",
    thinking: "A table with four rows and four columns has 16 places, so 16 looks right. Or \"products of two parts\" made you think of two different parts, and the squares got left out.",
    why: [
      "Multiply it out: (a + b) × (a + b) = a² + 2 a b + b². You get four little products, but a b and b a are the same one, so there are only three different kinds.",
      "And the squares are products too, a times a. Without them all you'd have is a b, and (a + b)² is surely more than that.",
    ],
    fix: "Write the parts in a row. Count the squares first, one for each part. Then count each pair of different parts once.",
    always: "Squares first, then every pair once.",
  },
  {
    id: "rubber-sheet", habit: "picture", name: "Trusted the rubber sheet",
    thinking: "Books and films show a heavy ball on a rubber sheet, with a marble rolling into the dent. It's an easy picture to remember. But it only shows space, and something in it is still pulling the marble down.",
    why: [
      "Take the sheet along to a space station, and the marble won't roll into the dent anymore. In the picture it was the real Earth under the table that pulled it. So the picture uses gravity to explain gravity.",
      "It also leaves out time. An apple at rest isn't going anywhere in space, so curved space alone couldn't get it moving. But it's always moving through time, and time runs differently at different heights.",
    ],
    fix: "Think of space and time together. For slow things, ask how fast clocks run at each height, and then look for the path of most proper time.",
    always: "For slow things it's time that matters. Forget the dent.",
  },
  {
    id: "does-not-count", habit: "reading", name: "Used something that doesn't count",
    thinking: "The question mentions it, and things a question mentions usually matter. In plenty of other problems the size, the material or the weight does change the answer.",
    why: [
      "Drop a coin and a heavy book. They land together, though one weighs a hundred times as much as the other. You could see the weight, but it made no difference.",
      "It's the same with the extra radius. Spread the same mass over a ball twice as wide, and the extra radius doesn't change, because only the mass is in the rule.",
    ],
    fix: "Look for the thing in the law. If it isn't there, or if it cancels, leave it out of the calculation.",
    always: "Is it in the law? If not, leave it out.",
  },
];

/** One wrong number, and what was done to get it. */
const miss = (value: number, why: string, mistake: string, ...work: string[]) => ({ value, why, mistake, ...(work.length > 0 && { work }) });
/** A number in brackets when it is written as a power of ten, so that one can divide by it. */
const below = (n: number, digits = 3) => (num(n, digits).includes("×") ? `(${num(n, digits)})` : num(n, digits));
type Cases = Record<Level, (Case | ((r: Random) => Case))[]>;

/** Never leaves the surface: which of these things can be laid flat? */
const BENT = [["the label around a jar", "Take it off, and it lies flat on the table without a wrinkle"], ["a rolled-up carpet", "Unrolled, it lies flat, and nothing in it was stretched"], ["a leaflet folded in three", "Folding doesn't stretch anything. Open it, and it lies flat"], ["the cardboard tube of a paper towel roll", "Cut it open lengthwise, and it lies flat"], ["a flag waving in the wind", "The cloth bends but doesn't stretch. Lay it on a table, and it's flat"], ["the paper sleeve around a coffee cup", "Take it off, and it lies flat on the table"]] as const;
const ROUND = [["the skin of an orange", "peel"], ["the shell of an egg", "shell"], ["the leather of a football", "leather"], ["the rind of a melon", "rind"], ["the glass of a light bulb", "glass"], ["the bowl of a spoon", "metal"], ["the top of a bicycle helmet", "plastic"]] as const;
const INSIDE: Cases = {
  1: [
    (r) => {
      const [one, two] = r.some(BENT, 2), [ball, stuff] = r.pick(ROUND), order = r.shuffle([one[0], two[0], ball]);
      return {
        question: `A bug visits three places: ${order[0]}, ${order[1]} and ${order[2]}. On which one can it find out with rulers and angles that its world is curved?`,
        right: [`On ${ball}`, `If you press a piece of the ${stuff} flat, it has to tear or stretch. Its distances don't fit on a table, and the bug can measure that.`],
        wrong: [one, two].map(([thing, why]) => [`On ${thing}`, `${why}. So every triangle and circle on it comes out just as it would on a table.`, "bent-is-curved"]),
        solution: ["The bug can't see a shape. All it has are distances and angles along the surface.", "If something can be laid flat without stretching, its distances and angles are those of a table, so for the bug it's flat.", `Only ${ball} can't be laid flat. The angles of a triangle there add up to more than 180 degrees.`],
        sense: "Wrapping paper goes smoothly around a tube, but on a ball it always wrinkles.",
        because: "You can wrap a flat sheet around the other two without a single wrinkle. On this one it wrinkles, and those wrinkles are what a bug would notice as wrong distances.",
      };
    },
    (r) => {
      const sum = r.pick([187, 194, 203, 212, 171, 165, 158]), more = sum > 180, who = r.pick(["Explorers on a foggy world", "Robots on a planet that's always covered with clouds", "Divers on the floor of a dark ocean world"]);
      return {
        question: `${who} lay out a huge triangle with perfectly straight sides. Its angles add up to ${sum} degrees. What does that tell them about the ground there?`,
        right: [more ? "It is curved like a ball" : "It is curved like a saddle", more ? "More than 180 degrees in a triangle is the sign of a ball." : "Less than 180 degrees in a triangle is the sign of a saddle."],
        wrong: [["Nothing, because nobody has seen the ground from above", "They don't need a view from above. They measured the angles on the ground, and that's enough.", "needs-outside"], ["They made a mistake, because it's always 180", "It's 180 on a flat table. On curved ground, a perfect measurement gives something else.", "flat-rule"], [more ? "It is curved like a saddle" : "It is curved like a ball", more ? "On a saddle, straight lines spread apart, which makes the corners thinner. You'd get less than 180." : "On a ball the sides bulge outward, which makes the corners wider. You'd get more than 180.", "wrong-way"]],
        solution: ["On a flat table the angles of a triangle add up to 180 degrees.", `Here they make ${sum}, which is ${Math.abs(sum - 180)} ${more ? "more" : "less"}, so the ground isn't flat.`, more ? "Too much means a ball. Think of the triangle from the pole to the equator, with its three right angles." : "Too little means a saddle, where straight lines that start side by side spread apart."],
        sense: "The triangle has to be big compared with the curving, or the difference is too small to measure.",
        because: more ? "Cut a ball into eight equal triangles, and each of them has 270 degrees. Every smaller triangle on it lies between that and 180." : "If the sides of a triangle bend inward, you get a pointed star with thin corners, and that's how straight sides on a saddle look to us.",
      };
    },
    (r) => {
      const [who, near] = r.pick([["Two snails", "10 cm"], ["Two robots", "100 m"], ["Two ships", "50 km"], ["Two ants", "2 cm"]] as const), kind = r.int(0, 2);
      const seen = ["come closer and closer together", "drift farther and farther apart", "stay exactly as far apart as they were"][kind], right = ["Curved like a ball", "Curved like a saddle", "Flat, as far as they can tell"][kind];
      const wrong: Case["wrong"] = [["Curved like a ball", kind === 1 ? "On a ball they'd come together, the way two lines running north from the equator meet at the pole." : "On a ball they'd come closer together, and these two don't.", "wrong-way"], ["Curved like a saddle", "On a saddle they'd spread apart, and that's not what happens here.", "wrong-way"], ["Flat, because both go straight", "Both do go straight. But on a flat table, two straight lines that start side by side stay side by side.", "flat-rule"]];
      return {
        question: `${who} set out side by side, ${near} apart, in exactly the same direction. Each goes perfectly straight. After a long trip they find that they ${seen}. What is their world like?`,
        right: [right, ["Straight lines that start side by side only come together on something like a ball.", "Straight lines that start side by side spread apart on something like a saddle.", "That's how straight lines behave on a table, on a tube and on a folded sheet."][kind]],
        wrong: wrong.filter(([text]) => text.split(",")[0] !== right.split(",")[0]),
        solution: ["On a flat table, two straight lines that start side by side always stay the same distance apart.", `These two ${seen}.`, ["Think of a globe. Two lines that leave the equator straight north meet at the pole. So this world is like a ball.", "That's the opposite of a ball, where the lines meet. So this world is like a saddle.", "So there's no sign of curvature here."][kind]],
        sense: "Neither of them ever turned. Whatever happens to the distance between them, it's the ground that does it.",
        because: ["The meridians on a globe are all straight, and they all cross the equator at a right angle, yet they all meet at the pole.", "On a ball they'd come together, and on a table they'd keep their distance, so only the third kind is left.", "Draw the two tracks on a sheet of paper. They fit just as they are, without changing anything."][kind],
      };
    },
    (r) => {
      const [place, side] = r.pick([["a soccer field", "60 m"], ["a school yard", "30 m"], ["a frozen lake", "400 m"], ["a parking lot", "80 m"]] as const), who = r.pick(PEOPLE);
      return {
        question: `${who} lays out a triangle with sides of ${side} on ${place}, measures the angles as well as anybody can, and gets 180 degrees. Does that show that the Earth is flat?`,
        right: ["No, the triangle is much too small to show it", "A small piece of any smooth surface looks flat. The extra angle is there, but it's far too small to measure."],
        wrong: [["Yes, 180 degrees means it's flat", "It only means flat as far as this measurement can tell. The extra angle goes with the area, and this area is tiny next to the Earth.", "flat-rule"], ["No, because angles on the ground can never show it", "They can, if the triangle is big enough. Between far mountaintops the extra angle has been measured.", "needs-outside"]],
        solution: ["The extra angle of a triangle goes with its area.", "On the Earth, even a triangle with sides of 1,000 km has only about 0.6 degrees too many.", `With sides of ${side} the extra angle is millions of times smaller, so 180 degrees is just what you'd expect to read.`],
        sense: "That's why you never notice on a walk that the ground is round.",
        because: "A tiny piece of a globe fits so well on a tiny piece of a table that no instrument can tell them apart.",
      };
    },
  ],
  2: [
    (r) => {
      const [who, thing, far] = r.pick([["An ant", "the label of a can", "24 cm"], ["A mite", "a rolled sheet of paper", "18 cm"], ["A ladybug", "a water pipe", "30 cm"], ["A beetle", "a smooth round post", "70 cm"]] as const);
      return {
        question: `${who} walks straight ahead on ${thing}. After ${far} it's back where it began, though it never turned. What does that tell it about its world?`,
        right: ["It closes on itself, but it may still be flat", "Coming back only tells you how the world is joined together. Triangles and circles there still come out as they do on a table."],
        wrong: [["It's curved, because on a flat world nobody comes back", "Roll up a flat sheet and tape the edges together. Nothing was stretched, and yet a straight walk brings you back.", "bent-is-curved"], ["It must be a ball", "On a ball you come back whichever way you walk. Here a walk along the length never brings you back, and the angles of a triangle still make 180 degrees.", "bent-is-curved"]],
        solution: ["You can make a tube like this from a flat sheet by joining two edges.", "Rolling doesn't stretch anything, so all the distances and angles stay the way they were.", "So the walk only shows that two edges are joined. To learn about curvature the bug has to measure a triangle or a circle, and here it finds nothing unusual."],
        sense: "In some old computer games you leave the screen on the right and come back on the left, and the screen is still flat.",
        because: "Draw a circle with a compass on the sheet before you roll it. Afterward the distance around it is still 2 π times its radius.",
      };
    },
    (r) => {
      const [thing, tip, side] = r.pick([["an egg", "the pointed end", "the side"], ["a lemon", "one of its tips", "the side"], ["a pear", "the narrow top of its neck", "the wide bottom"], ["a rugby ball", "one of its points", "the middle"]] as const);
      return {
        question: `A bug draws two triangles of the same area on ${thing}, one at ${tip} and one at ${side}. Which one has the larger extra angle?`,
        right: [`The one at ${tip}`, "The surface bends more sharply there, like a small ball, and on a small ball the same area gives more extra angle."],
        wrong: [[`The one at ${side}`, "There the surface is like a piece of a larger ball, which is flatter.", "wrong-way"], ["They're the same, because the areas are equal", "Equal areas only have equal extra angles where the curvature is equal too, as it is everywhere on one ball.", "one-part-only"], ["Neither has one, because triangles have 180 degrees", "That's true on a flat table. But you can't press this surface flat, so it has a curvature of its own.", "flat-rule"]],
        solution: ["The extra angle is the area times the curvature, which is 1/a² on a ball of radius a.", `At ${tip} the surface is like a small ball, and at ${side} it's like a larger one.`, "A small ball has a large 1/a². So with equal areas, the sharper place has the larger extra angle."],
        sense: "That's what curvature is: a number for each place that says how sharply the surface bends there.",
        because: `Press the skin from ${tip} flat, and it tears more than a piece of the same size from ${side}.`,
      };
    },
    (r) => {
      const [small, large] = r.pick([["a village", "a whole continent"], ["a city park", "the whole Pacific"], ["an island 5 km long", "all of Asia"], ["a harbor", "the North Atlantic"]] as const);
      return {
        question: `A good map of ${small} on flat paper gets all the distances right. A flat map of ${large} never does. Why?`,
        right: ["The Earth is curved, and only small pieces of it are nearly flat", "The distances themselves don't fit on a flat sheet. For a small piece, the misfit is too small to matter."],
        wrong: [["Large areas haven't been measured well enough", "We know them to the meter. Better measurements would only show more clearly that they don't fit.", "flat-rule"], ["Paper is flat, and you'd have to look from space to see the true shape", "You don't need to look from space. A list of the distances between the towns is enough to show that no flat map can be right.", "needs-outside"]],
        solution: ["Take the distances between all the towns, measured along the ground. You don't need a picture from space for that.", `For ${large}, those numbers contradict each other on a flat sheet, just as orange peel tears when you press it flat.`, `For ${small}, the misfit is far smaller than the width of a line on the map.`],
        sense: "That's why Greenland looks as large as Africa on many maps, though it's really about 14 times smaller.",
        because: "Every way of making such a map stretches something. You can choose whether to spoil the distances, the angles or the areas, but you can't avoid it.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), far = r.pick([50, 80, 100, 150]), hill = r.chance(0.5);
      return {
        question: `${who} drives a pole into ${hill ? "the top of a hill that's round like the cap of a ball" : "the middle of a mountain pass that's shaped like a saddle"}. Then a fence goes up all around it, everywhere ${far} m from the pole, measured along the ground. How much fence does it take, compared with a level meadow?`,
        right: [hill ? "Less" : "More", hill ? "The radius runs over the bulge of the hill, so the circle comes out smaller than one with the same radius on a meadow." : "The fence has to go up and down twice on its trip around, and that makes it longer."],
        wrong: [[hill ? "More" : "Less", hill ? "It's true that there's more ground than you'd see from above. But you measure the radius along that ground too." : "That would be so on a round hilltop. On a saddle the circle goes up and down.", "wrong-way"], [`The same, 2 π × ${far} m`, "That rule is for flat ground, and this ground can't be laid flat without tearing.", "flat-rule"]],
        solution: [`On a level meadow the fence would be 2 π × ${far} = ${num(2 * Math.PI * far)} m long.`, hill ? "On the hill you measure the radius down along the bulge, so the circle you reach is smaller than you'd expect from that radius." : "On the pass the ground rises on two sides and falls on the other two, and the fence has to follow it up and down.", hill ? "So the hill needs less fence, like the circle on the bug's ball." : "So the pass needs more fence, like the circle on the bug's saddle."],
        sense: hill ? "If the hill were a whole ball and you kept making the radius longer, the fence would shrink to nothing on the other side." : "You can see this on a lettuce leaf. Its edge is too long to lie flat, so it goes in waves.",
        because: hill ? "Put a round paper disk of that radius on the hilltop. Its edge is too long, so it folds." : "Put a round paper disk of that radius on the pass. Its edge is too short, so it tears.",
      };
    },
  ],
  3: [
    (r) => {
      const side = r.pick([20, 40, 60, 100, 200]), flat = (side * Math.sqrt(3)) / 2, kind = r.int(0, 2), share = r.pick([0.6, 0.7, 0.8, 0.9]);
      const high = kind === 2 ? flat : kind === 0 ? (side / share) * Math.acos(Math.cos(share) / Math.cos(share / 2)) : (side / share) * Math.acosh(Math.cosh(share) / Math.cosh(share / 2));
      const right = ["Their land is curved like a ball", "Their land is curved like a saddle", "Their land is flat, as far as this shows"][kind];
      const all: Case["wrong"] = [["Their land is curved like a ball", kind === 2 ? "On a ball the distance to the middle would be longer than on a flat map. Here it's exactly the flat value." : "On a ball the side bulges away from the third village, so it's farther to the middle. Here it's shorter.", "wrong-way"], ["Their land is curved like a saddle", kind === 2 ? "On a saddle the distance to the middle would be shorter than on a flat map. Here it's exactly the flat value." : "On a saddle the sides bend inward, so it's not as far to the middle. Here it's longer.", "wrong-way"], ["Nothing, somebody has to look from above", "Nobody has to. Try to draw the four places on a sheet with these distances, and either it works or it doesn't.", "needs-outside"]];
      return {
        question: `On an unknown little world three villages A, B and C lie ${side} km from each other, measured along the ground. A well stands halfway between A and B. From C to the well it's ${num(high)} km. On a flat map it would be ${num(flat)} km. What does that tell the villagers?`,
        right: [right, ["The distance to the middle is too long for a flat map. That happens when the sides bulge outward, as they do on a ball.", "The distance to the middle is too short for a flat map. That happens when the sides bend inward, as they do on a saddle.", "All the distances fit on a flat sheet, so there's no sign of curvature here."][kind]],
        wrong: all.filter(([text]) => text !== right),
        solution: [`On a flat sheet the three villages make a triangle with equal sides. The distance from C to the middle of AB is √(${side}² − ${side / 2}²) = ${num(flat)} km.`, `The villagers measure ${num(high)} km.`, ["Test it on a globe, with the pole and two points on the equator a quarter of the way apart. All the sides are 10,000 km, and so is the distance from the pole to the middle. Flat would be 8,660. So a ball gives too much, as it does here.", "On a globe it comes out too long: 10,000 km instead of 8,660. Here it's too short, so this is the opposite of a ball, a saddle.", "It's the same number, so the four places fit on a flat map."][kind]],
        sense: "It takes four places. Three would always fit on a flat sheet, because you can always draw a triangle.",
        because: "Lay out four strings of these lengths on a table. The fourth one either fits between C and the middle or is too long or too short, and that tells you which way the land curves.",
      };
    },
    (r) => {
      const [ring, hole] = r.pick([["a swimming ring", "facing the hole"], ["a doughnut", "facing the hole"], ["the inner tube of a tire", "facing the hub"], ["a bagel", "facing the hole"]] as const), less = r.chance(0.6);
      return {
        question: `A bug lives on ${ring}. Where does it find triangles whose angles add up to ${less ? "less" : "more"} than 180 degrees?`,
        right: [less ? `On the inner side, ${hole}` : "On the outer side", less ? "There the surface bends one way around the ring and the other way around the tube, which makes it a saddle." : "There the surface bends the same way in both directions, as a ball does."],
        wrong: [[less ? "On the outer side" : `On the inner side, ${hole}`, less ? "There the surface bends the same way in both directions, like a ball, so triangles have too much." : "There it bends in two opposite ways, like a saddle, so triangles have too little.", "wrong-way"], ["Nowhere, because a triangle always has 180 degrees", "That's the rule for a flat table. You can't press a piece of this ring flat, so its triangles follow other rules.", "flat-rule"]],
        solution: ["Look at how the surface bends in two directions at right angles to each other.", "On the outer side it bends away from you in both directions, like a ball, so you get more than 180 degrees.", "On the inner side it bends away from you around the tube but toward you along the ring. That's a saddle, so you get less than 180 degrees."],
        sense: "In between, on the top of the ring, there's a line where the curvature is zero.",
        because: "Paint the ring and peel off the dry paint. If you press it flat, a piece from the outer half tears, as from a ball, and a piece from the inner half goes into waves, as from a saddle.",
      };
    },
    (r) => {
      const [hat, tip] = r.pick([["a paper hat shaped like a cone", "tip"], ["a paper cone for roasted nuts", "tip"], ["a cone rolled from a round sheet with a wedge cut out", "point"]] as const);
      return {
        question: `On ${hat}, a bug finds that every triangle has 180 degrees, unless the ${tip} lies inside it. Then it has more. Where is this world curved?`,
        right: [`Only at the ${tip}`, "Everywhere else the paper is a piece of a flat sheet. All of the extra angle sits at the one point where the wedge was taken out."],
        wrong: [["Everywhere, because it looks round from outside", "It looks round to us. But away from the point it's rolled paper, and rolling doesn't stretch anything.", "bent-is-curved"], ["Nowhere, because it's made of flat paper", `Small triangles away from the ${tip} agree with that. But circles around the ${tip} are too short, because a wedge is missing.`, "flat-rule"]],
        solution: ["You can cut a cone along one side and lay it flat. So away from the point, everything is the way it is on a table.", `Around the ${tip} a wedge is missing, so a circle there measures less than 2 π r.`, `So the curvature is zero everywhere except at the ${tip}, and there it's all in one place.`],
        sense: "Space around a mass is a little like that. Outside it, no small ball has an extra radius, and yet you can notice the mass by going around it.",
        because: `If two bugs go straight past the ${tip} on different sides, they meet behind it. If they pass on the same side, they stay side by side.`,
      };
    },
    (r) => {
      const [cold, where] = r.pick([["a block of ice", "under its middle"], ["a cold pipe", "against its middle from below"], ["a cooling pad", "under its center"]] as const);
      return {
        question: `Now the bugs' metal tray has ${cold} ${where}, and its rim stays warm. Rulers, bugs and everything else shrink in the cold by the same percentage. A bug draws a circle around the middle. How does the distance around compare with 2 π times the measured radius?`,
        right: ["It's less, as on a ball", "Near the middle the rulers are short, so many fit along the radius. Along the warm rim they're long, and only a few fit."],
        wrong: [["It's more, as on a saddle", "That's the tray with the candle. Here cold and warm have traded places, so everything comes out the other way.", "wrong-way"], ["It's equal, because the tray is flat", "For us it's flat. But the bug counts rulers, and they aren't the same length everywhere.", "needs-outside"]],
        solution: ["Along the radius the bug passes the cold middle. The rulers are short there, so it counts a lot of them and gets a long radius.", "Along the rim the rulers are warm and long, so it counts only a few and gets a short distance around.", "A long radius and a short distance around means less than 2 π r. For the bug this world is like a ball."],
        sense: "The bug can't tell the cold from curvature, and it doesn't have to. What counts is what it measures.",
        because: "Draw the straight line between two points on the rim. It bends outward along the warm rim, where you need fewer rulers, just as great circles bulge outward on a ball.",
      };
    },
    (r) => {
      const R = r.pick([1, 2, 5, 10]), big = r.chance(0.7), share = r.pick([0.01, 0.02, 0.03]), found = round(R * (big ? 1 + share : 1 - share), 4);
      return {
        question: `Far out in space somebody measures a ball. Its surface has the same area as a flat-space ball with a radius of ${R} m. But through a hole to the center, the radius is ${num(found, 4)} m. What does this tell us, and what is space curved into?`,
        right: [`Space in there is curved, like a ${big ? "ball" : "saddle"} on average, and it doesn't have to be curved into anything`, `The radius is too ${big ? "long" : "short"} for the surface. That's all that curved means, and it was measured from inside.`],
        wrong: [["Nothing, because we can't see space from outside", "You don't need a view from outside. The bug on its ball didn't have one either.", "needs-outside"], ["Space is flat, and the hole was drilled crooked", "You could check that. If a straight hole still gives this radius, then it's the flat rule that fails.", "flat-rule"], [`Space in there is curved, like a ${big ? "saddle" : "ball"} on average, and it's curved into a fourth direction`, `It's the other way around. The radius is too ${big ? "long, which fits a ball" : "short, which fits a saddle"}, and it doesn't take another direction.`, "wrong-way"]],
        solution: [`From the surface you'd expect a radius of ${R} m, because in flat space A = 4 π r².`, `The ruler shows ${num(found, 4)} m, so the extra radius is ${num(found - R)} m.`, `Too ${big ? "much" : "little"} radius for the surface is just what the bug finds on a ${big ? "ball" : "saddle"}.`, "All of this was measured from inside, so space can be curved without anything around it."],
        sense: "For the Earth the difference is only 1.5 mm. This one is enormous.",
        because: "The bug on the ball found a radius that didn't fit its circle, and it never needed to know that there's a room around its ball.",
      };
    },
  ],
};

const fromInside: Idea = {
  id: "from-inside", name: "Curved, measured from inside", concept: true,
  spot: "A bug, a surveyor or an astronaut lives in some world, and the question is whether it's curved, or how you could find out without leaving it.",
  teach: [
    "Write down four distances on a globe. From the North Pole to a town P on the equator it's 10,000 km. To a town Q, a quarter of the way along the equator, it's 10,000 km too, and so is the distance from P to Q. And from the pole to the point halfway between P and Q? Also 10,000 km, because that point is on the equator as well.",
    "Now try to draw this on paper. Three points, each 10,000 from the others, make a triangle with equal sides. But from one corner to the middle of the opposite side it's 8,660, not 10,000, so there's no way to draw it. You didn't need a picture from space. The list of distances alone shows that these places don't lie on a flat sheet.",
    "And that's all curved means: the distances don't fit on a flat table. The label on a jar looks round to us, but its distances do fit, because you can take it off and lay it flat. The skin of an orange tears.",
    "The smaller the piece, the better it fits. So a bug that wants to know has to measure something big, like a big triangle or a big circle.",
  ],
  see: {
    demo: { plot: "bugcircle" },
    guess: "A bug draws a circle with a radius of 1, and its rulers are good to one part in a hundred. Set the bug's circle to 1 and the ball to 4, and compare around ÷ radius with 6.28. Then make the ball 20. On which ball can the bug tell that its world is round? And how big does its circle have to be on the larger ball?",
    saw: "On the ball of 4 it finds 6.22 instead of 6.28, just enough to notice. On the ball of 20 it finds 6.28 and can't tell. There it needs a circle with a radius of 5 to get 6.22. With a ball five times as big, the circle has to be five times as big too, so what counts is the size of the circle compared with the ball.",
  },
  plan: [
    "Forget what you see from outside. What can you measure along the surface: angles, distances, circles?",
    "Can it be laid flat without stretching or tearing? Then it's flat for the bug, whatever it looks like.",
    "Too much in the corners or too little around means it's like a ball. The other way means a saddle.",
    "Is the triangle or circle big enough to show anything?",
  ],
  say: {
    ask: "How can space be curved if there's nothing outside for it to curve into?",
    points: ["Curved is about what you measure inside", "Distances and angles don't follow the rules of a flat table", "A bug on a ball finds this out without knowing about the room around the ball", "So you don't need an outside"],
    model: "Curved doesn't mean bent into something. It means that distances and angles don't follow the rules of a flat table. A bug on a ball can find that out with rulers alone, because its big triangles have too many degrees and its circles are too short. It never uses the room around the ball and doesn't even have to know there is one. We measure our space the same way, from inside.",
  },
  step: "Curved only from outside",
  make: fromCases(INSIDE),
};

/** Degrees in one radian, rounded as in the lesson, so that the written sums come out. */
const TURN = 57.3;
/** Walks along the circle on a real ball in many short steps and adds them up. `far` is the radius along the ground. */
const walkAround = (far: number, a: number, steps = 4000) => {
  const spot = (i: number) => { const turn = (2 * Math.PI * i) / steps, down = far / a; return [a * Math.sin(down) * Math.cos(turn), a * Math.sin(down) * Math.sin(turn), a * Math.cos(down)]; };
  let sum = 0;
  for (let i = 0; i < steps; i++) { const p = spot(i), q = spot(i + 1); sum += Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]); }
  return sum;
};
/**
 * The extra angle, in degrees, of a triangle with this area on a ball of radius a: open a slice from the pole down to the equator until it has
 * that area. Its corners at the equator are right angles, so everything over 180 degrees is the corner at the pole.
 */
const sliceAngle = (size: number, a: number) => solve((turn) => area((down) => a * a * Math.sin(down) * (turn / TURN), 0, Math.PI / 2, 400) - size, 0, 360);
const BALLS = [["the Earth", 6371], ["the Moon", 1737], ["Mars", 3390], ["Venus", 6052], ["Mercury", 2440]] as const;

const bugNumbers: Idea = {
  id: "bug-numbers", name: "What a bug can calculate",
  spot: "You get numbers for a circle or a triangle on a ball, like its radius, the distance around it, its area or its angles. You're asked for another one of these, or for the size of the ball.",
  teach: [
    "Cut a round cap off an orange and press it flat on the table. The middle lies down well, but the rim splits, and gaps open up like a star. The distance from the middle to the rim hasn't changed. The rim is just too short for a flat disk with that radius, and the gaps together are exactly what's missing.",
    "A small cap hardly splits at all. The missing fraction goes with the square of the radius: it's r²/(6 a²), where a is the radius of the ball. So a cap half as wide is missing only a quarter of that fraction. (This works up to about half of a. For very large circles, count directly: the equator is 4 times its distance from the pole.)",
    "For triangles, look at the corners. If you lay two triangles side by side to make a larger one, their extra angles add up, just as their areas do. So the extra angle has to go with the area. On a ball it's area / a², in radians, and one radian is 57.3 degrees.",
    "On a saddle it all works the same way with the opposite sign: too much rim, and too little in the corners.",
  ],
  see: {
    demo: { plot: "bugcircle" },
    guess: "Leave the ball at 6.5. For a circle with a radius of 5 the bug finds 5.68, where a table gives 6.28, so 0.6 is missing. Now halve the bug's circle to 2.5. How much will be missing then: 0.3, or less? Then try a radius of 10.",
    saw: "At 2.5 it reads 6.13, so only 0.15 is missing, which is a quarter and not half. The misfit goes with the square of the circle's size. At 10 the bug is nearly at the equator of its ball, and the number has fallen to 4.08.",
  },
  plan: [
    "Write down what a flat table would give: 2 π r, or 180 degrees for a triangle.",
    "Find the difference between that and what was measured.",
    "For triangles: extra angle = area / a², in radians. Multiply by 57.3 to get degrees.",
    "For circles that aren't too large: the missing fraction of the distance around is r²/(6 a²).",
    "Check with a huge ball. Whatever is extra or missing has to get small.",
  ],
  say: {
    ask: "Why does a big triangle on the Earth have more than 180 degrees, when a small one hardly has any more?",
    points: ["The extra angle goes with the area", "Cut a triangle in two, and the extra angles of the parts add up to the whole", "An area that's small next to the Earth has a tiny extra angle", "The triangle from the pole to the equator has 90 degrees extra"],
    model: "If I cut a triangle in two, the extra angles of the parts add up to that of the whole, just as the areas do. So every piece of ground brings its own little bit, and a triangle with a large area collects a lot of it. From the pole to the equator and back, that makes 90 degrees. A triangle in a field has almost no area next to the Earth, so it collects almost nothing.",
  },
  step: "How curved is it here?",
  make: (r, level): Made | null => {
    if (level === 1) {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [who, thing, a] = r.pick([["An ant", "a beach ball", 20], ["A ladybug", "a soccer ball", 11], ["A spider", "a globe", 15], ["A snail", "a large melon", 12], ["A beetle", "a balloon", 14]] as const), far = r.int(8, Math.round(1.9 * a)), flat = 2 * Math.PI * far, found = round(walkAround(far, a), 4), gone = flat - found;
        if (gone < 0.07 * flat) return null;
        return {
          question: `${who} on ${thing} marks all the points that are ${far} cm from its starting point, measured along the surface. The circle turns out to be ${num(found, 4)} cm around. How much is missing, compared with a circle of this radius on a table?`,
          right: { value: gone, why: `On a table it would be 2 π × ${far} = ${num(flat, 4)} cm, so ${num(flat, 4)} − ${num(found, 4)} = ${num(gone)} cm are missing.` },
          wrong: [
            miss(flat, "That's what a table would give. The question is how far the measured circle falls short of it.", "stopped-early", `2 π × ${far} = ${num(flat, 4)} cm`),
            miss(far - found / (2 * Math.PI), "That's the extra radius. The question asks how much of the distance around is missing.", "stopped-early", `${num(found, 4)} / (2 π) = ${num(found / (2 * Math.PI), 4)} cm`, `${far} − ${num(found / (2 * Math.PI), 4)} = ${num(far - found / (2 * Math.PI))} cm`),
            miss(0, "2 π r is right on a table. On a ball the circle comes out shorter, and here it's been measured.", "flat-rule", "A circle always has 2 π r"),
          ],
          typed: { unit: "cm", hint: "What would the distance around be on a table? Subtract what was measured." },
          solution: [`On a table the distance around would be 2 π r = 6.283 × ${far} = ${num(flat, 4)} cm.`, `The measured circle is ${num(found, 4)} cm, which is less, as it has to be on a ball.`, `Missing: ${num(flat, 4)} − ${num(found, 4)} = ${num(gone)} cm.`],
          sense: `That's ${num((100 * gone) / flat, 2)}% of the flat value. If you cut out this cap and pressed it flat, the gaps at the rim would add up to ${num(gone)} cm.`,
          proof: () => 2 * Math.PI * far - walkAround(far, a),
        };
      }
      const [one, two, three] = [r.int(50, 120), r.int(45, 110), r.int(45, 110)], sum = one + two + three, over = sum - 180;
      const who = r.pick(["A ship sails three perfectly straight legs", "An airplane flies three perfectly straight legs", "A bug on a big ball walks three straight sides", "Three islands are joined by perfectly straight cables", "A robot on a small moon drives three straight sides"]);
      if (over < 8 || over > 120) return null;
      if (kind === 1) return {
        question: `${who} and finds the angles ${one}°, ${two}° and ${three}° between them. How large is the extra angle of this triangle, in degrees?`.replace("are joined by perfectly straight cables and finds the angles", "are joined by perfectly straight cables, with the angles"),
        right: { value: over, why: `The three make ${sum} degrees, and ${sum} − 180 = ${over}.` },
        wrong: [
          miss(sum, `${sum} is the sum of all three angles. A flat triangle already has 180 of those, so only the rest is extra.`, "stopped-early", `${one} + ${two} + ${three} = ${sum}`),
          miss(Math.abs(sum - 360), "360 degrees is for a flat figure with four corners. A triangle has 180.", "flat-rule", `360 and ${sum} differ by ${Math.abs(sum - 360)}`),
          miss(over / 3, "The extra angle belongs to the triangle as a whole. You don't divide it among the corners.", "stopped-early", `${over} / 3 = ${num(over / 3)}`),
        ],
        typed: { unit: "degrees", hint: "Add up the three angles. How many degrees would a flat triangle have?" },
        solution: [`Add up: ${one} + ${two} + ${three} = ${sum} degrees.`, "A flat triangle has 180 degrees.", `The extra angle is ${sum} − 180 = ${over} degrees.`],
        sense: over > 60 ? "That's a very large triangle. The one from the pole down to the equator and back has 90 degrees extra." : `The triangle from the pole to the equator has 90 degrees extra and covers an eighth of the ball. This one covers ${num((100 * over) / 720, 2)}% of its ball.`,
        // Another way: cut it in two at the first corner. The feet of the cut stand on a straight line and add 180, and each part gives back 180.
        proof: () => { const cut = one * 0.4, foot = 70, first = cut + two + foot - 180, second = one - cut + three + (180 - foot) - 180; return first + second; },
      };
      const k = r.pick([2, 3, 4, 5, 6, 8]), e = r.pick([0.4, 0.5, 0.6, 0.8, 1.2, 1.5, 2, 2.5, 3]), first = r.pick([200, 300, 500, 600, 800]) * 1000, bigger = r.chance(0.6), [from, to] = bigger ? [first, k * first] : [k * first, first], have = bigger ? e : round(k * e, 4), want = bigger ? k * e : e;
      return {
        question: `On some planet, a triangle with an area of ${num(from)} square km has angles that add up to ${num(180 + have, 6)} degrees. How large is the extra angle of a triangle with ${num(to)} square km on the same planet, in degrees?`,
        right: { value: want, why: `The first one has ${num(have)}° extra. The second has ${bigger ? `${k} times` : `1/${k} of`} the area, so it has ${bigger ? `${k} times` : `1/${k} of`} the extra angle: ${num(want)}°.` },
        wrong: [
          miss(have, "The planet is the same, but the triangle isn't. The extra angle goes with its area.", "one-part-only", `The extra angle stays ${num(have)}`),
          miss(bigger ? k * k * e : e / k, "You used the square. But the extra angle goes with the area itself, and the area already contains the square of the sides.", "wrong-power", bigger ? `${num(have)} × ${k}² = ${num(k * k * e)}` : `${num(have)} / ${k}² = ${num(e / k)}`),
          miss(bigger ? e / k : k * k * e, `The second triangle is ${bigger ? "larger" : "smaller"}, so its extra angle has to be ${bigger ? "larger" : "smaller"} too.`, "upside-down", bigger ? `${num(have)} / ${k} = ${num(e / k)}` : `${num(have)} × ${k} = ${num(k * k * e)}`),
        ],
        typed: { unit: "degrees", hint: "First find the extra angle of the first triangle. Then compare the areas." },
        solution: [`The first triangle has ${num(180 + have, 6)} − 180 = ${num(have)}° extra.`, `The extra angle goes with the area, and the second area is ${bigger ? `${k} times` : `1/${k}`} as large.`, `${num(have)} ${bigger ? "×" : "/"} ${k} = ${num(want)}°.`],
        sense: "Think of the large triangle as cut into pieces like the small one. Each piece brings its own extra angle.",
        proof: () => { const a = solve((q) => have - sliceAngle(from, q), 300, 3e5); return sliceAngle(to, a); },
      };
    }
    if (level === 2) {
      const [world, a] = r.pick(BALLS), size = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30]) * 1e5, e = (size / (a * a)) * TURN;
      if (r.chance(0.5)) return {
        question: `Surveyors on ${world} (radius ${num(a)} km) measure a triangle with an area of ${num(size)} square km. By how many degrees do its angles go over 180?`,
        right: { value: e, why: `${num(size)} / ${num(a)}² = ${num(size / (a * a), 4)} radians. One radian is 57.3 degrees, so that's ${num(e)} degrees.` },
        wrong: [
          miss(size / (a * a), "That's the extra angle in radians. Multiply by 57.3 to get degrees.", "lost-power", `${num(size)} / ${num(a)}² = ${num(size / (a * a), 4)}`),
          miss((size / a) * TURN, "You divided by the radius only once. An area divided by a length is still a length, not an angle.", "wrong-power", `${num(size)} / ${num(a)} = ${num(size / a, 5)}`, `${num(size / a, 5)} × 57.3 = ${num((size / a) * TURN)}`),
          miss(180 + e, "That's the whole sum. The question only asks how far it goes over 180.", "stopped-early", `180 + ${num(e, 5)} = ${num(180 + e, 5)}`),
          miss(((a * a) / size) * TURN, "The fraction is upside down. A larger triangle has to have more extra angle, not less.", "upside-down", `${num(a)}² / ${below(size)} = ${num((a * a) / size, 5)}`),
        ],
        typed: { unit: "degrees", hint: "Divide the area by the square of the radius. That gives radians, and one radian is 57.3 degrees." },
        solution: [`The extra angle is the area divided by a², and ${num(a)}² = ${num(a * a, 5)} square km.`, `${num(size)} / ${below(a * a, 5)} = ${num(size / (a * a), 4)} radians.`, `In degrees: ${num(size / (a * a), 4)} × 57.3 = ${num(e)}.`],
        sense: `An eighth of ${world} would have 90 degrees extra. This triangle covers only ${num((100 * size) / (4 * Math.PI * a * a), 2)}% of the whole surface.`,
        proof: () => sliceAngle(size, a),
      };
      const [moon, true_] = r.pick([["Titan", 2575], ["Io", 1822], ["Europa", 1561], ["Ganymede", 2634], ["Callisto", 2410], ["Triton", 1353], ["Pluto", 1188], ["the dwarf planet Ceres", 470], ["an unknown moon", 900], ["an unknown planet", 4200], ["a planet of another star", 8500]] as const), land = round(true_ ** 2 * r.pick([0.05, 0.08, 0.1, 0.15, 0.2, 0.25, 0.3]), 2), extra = round((land / true_ ** 2) * TURN, 3), out = Math.sqrt((land * TURN) / extra);
      return {
        question: `On ${moon.replace("an unknown", "a newly found")}, three straight tracks enclose a triangle of ${num(land)} square km. Its angles add up to ${num(180 + extra, 6)} degrees. What is the radius of this world, in km?`,
        right: { value: out, why: `The extra angle is ${num(extra, 5)} / 57.3 = ${num(extra / TURN, 5)} radians. So a² = ${num(land)} / ${num(extra / TURN, 5)}, and the square root is ${num(out)} km.` },
        wrong: [
          miss(Math.sqrt(land / extra), "You put in the extra angle in degrees, but the rule needs radians.", "lost-power", `√(${num(land)} / ${num(extra, 5)}) = ${num(Math.sqrt(land / extra))}`),
          miss((land * TURN) / extra, "That's a², in square km. You still have to take the square root.", "stopped-early", `${num(land)} / ${num(extra / TURN, 5)} = ${num((land * TURN) / extra)}`),
          miss(Math.sqrt(land), "That's about the width of the triangle. It tells you nothing about the ball until you use the angles.", "one-part-only", `√${below(land)} = ${num(Math.sqrt(land))}`),
          miss(Math.sqrt((land * TURN) / (180 + extra)), "You used the whole sum of the angles. Only the part over 180 comes from the curvature.", "flat-rule", `${num(180 + extra, 6)} / 57.3 = ${num((180 + extra) / TURN, 5)}`, `√(${num(land)} / ${num((180 + extra) / TURN, 5)}) = ${num(Math.sqrt((land * TURN) / (180 + extra)))}`),
        ],
        typed: { unit: "km", hint: "Extra angle in radians = area / a². Solve that for a²." },
        solution: [`The extra angle is ${num(180 + extra, 6)} − 180 = ${num(extra, 5)} degrees, and ${num(extra, 5)} / 57.3 = ${num(extra / TURN, 5)} radians.`, `That's area / a², so a² = ${num(land)} / ${num(extra / TURN, 5)} = ${num((land * TURN) / extra)} square km.`, `The square root gives a = ${num(out)} km.`],
        sense: "Nobody had to fly around it. One triangle on the ground gives you the size of the whole ball.",
        proof: () => solve((q) => extra - sliceAngle(land, q), 100, 50000),
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [thing, a] = r.pick([["a balloon", 14], ["a beach ball", 20], ["a yoga ball", 32], ["a round water tank", 90], ["a round street lamp", 25], ["a stone ball in a park", 60]] as const), far = Math.round(a * r.pick([0.32, 0.36, 0.4, 0.45, 0.5])), flat = 2 * Math.PI * far, found = round(walkAround(far, a), 5), share = 1 - found / flat, out = far / Math.sqrt(6 * share);
      return {
        question: `A tiny robot sits on ${thing}. It draws a circle with a radius of ${far} cm along the surface, and measures ${num(found, 5)} cm around. What is the radius of the ball, in cm? (The missing fraction of the distance around is r²/(6 a²).)`,
        right: { value: out, why: `A table would give ${num(flat, 5)} cm. The missing fraction is ${num(share, 5)}, so a² = ${far}² / (6 × ${num(share, 5)}), and a is about ${num(out)} cm.` },
        wrong: [
          miss(found / (2 * Math.PI), "That's the radius of a flat circle with this distance around. The ball itself is larger.", "flat-rule", `${num(found, 5)} / (2 π) = ${num(found / (2 * Math.PI))} cm`),
          miss(far / Math.sqrt(share), "You left out the 6.", "one-part-only", `${far} / √${num(share, 5)} = ${num(far / Math.sqrt(share))} cm`),
          miss(far / (6 * share), "The missing fraction goes with the square of r / a, so you still have to take a square root.", "wrong-power", `${far} / (6 × ${num(share, 5)}) = ${num(far / (6 * share))} cm`),
        ],
        typed: { unit: "cm", hint: "What would a table give? What fraction of that is missing? Set it equal to r²/(6 a²)." },
        solution: [`On a table: 2 π × ${far} = ${num(flat, 5)} cm.`, `Missing: ${num(flat, 5)} − ${num(found, 5)} = ${num(round(flat, 5) - found, 4)} cm. As a fraction of ${num(flat, 5)}, that's ${num(share, 5)}.`, `So ${far}² / (6 a²) = ${num(share, 5)}, and a² = ${far * far} / (6 × ${num(share, 5)}) = ${num((far * far) / (6 * share))}.`, `The square root gives a = ${num(out)} cm.`],
        sense: "The robot never left the surface and never saw the ball as a whole. Measuring two lengths was enough.",
        proof: () => solve((q) => found - walkAround(far, q, 1200), far, 40 * far),
      };
    }
    if (kind === 1) {
      const [world, a] = r.pick(BALLS), far = r.pick([400, 500, 600, 800, 1000, 1200, 1500, 2000].filter((q) => q < 0.35 * a)), extra = far ** 3 / (6 * a * a), across = r.chance(0.5), value = across ? 2 * Math.PI * extra : extra;
      return {
        question: `On ${world} (radius ${num(a)} km) you draw a circle with a radius of ${num(far)} km, measured along the ground. ${across ? "How many kilometers shorter is the distance around it than on a flat map?" : "How many kilometers longer is this radius than the one you'd guess by dividing the distance around by 2 π?"}`,
        right: { value, why: across ? `The missing fraction is r²/(6 a²) = ${num((far / a) ** 2 / 6, 4)}, and of ${num(2 * Math.PI * far, 5)} km that's ${num(value)} km.` : `The guess is too short by r³/(6 a²) = ${num(value)} km.` },
        wrong: [
          across ? miss(extra, "That's the extra radius. The distance around is short by 2 π times as much.", "stopped-early", `${num(far)}³ / (6 × ${num(a)}²) = ${num(extra, 5)} km`) : miss(2 * Math.PI * extra, "That's what is missing from the distance around. For the radius, divide it by 2 π.", "stopped-early", `2 π × ${num(extra, 5)} = ${num(2 * Math.PI * extra)} km`),
          miss(value * 6, "You left out the 6. It comes from sin s ≈ s − s³/6.", "one-part-only", `${across ? "2 π × " : ""}${num(far)}³ / ${num(a)}² = ${num(value * 6)} km`),
          miss((value * a) / far, "One power of r / a is missing. The missing fraction goes with its square.", "wrong-power", `r / (6 a) = ${num(far / (6 * a), 5)}`, `${num(far / (6 * a), 5)} × ${across ? num(2 * Math.PI * far, 5) : num(far)} = ${num((value * a) / far)} km`),
          miss(0, "On a flat map that would be true. But the ground on a ball doesn't fit on a flat map, and the question is by how much.", "flat-rule", "The distance around is 2 π r"),
        ],
        typed: { unit: "km", hint: `The missing fraction is r²/(6 a²). It's the same fraction for the distance around and for the radius.` },
        solution: [`Compare the circle with the ball: r / a = ${num(far)} / ${num(a)} = ${num(far / a, 5)}.`, `The missing fraction is a sixth of its square: ${num(far / a, 5)}² / 6 = ${num((far / a) ** 2 / 6, 4)}.`, across ? `On a flat map the distance around would be 2 π × ${num(far)} = ${num(2 * Math.PI * far, 5)} km.` : `The same fraction of the ${num(far)} km radius is extra.`, across ? `${num((far / a) ** 2 / 6, 4)} × ${num(2 * Math.PI * far, 5)} = ${num(value)} km are missing.` : `${num((far / a) ** 2 / 6, 4)} × ${num(far)} = ${num(value)} km.`],
        sense: `That's only ${num((100 * far * far) / (6 * a * a), 2)}% of it. No wonder a map of a country works so well.`,
        proof: () => (across ? 1 : 1 / (2 * Math.PI)) * (2 * Math.PI * far - walkAround(far, a, 20000)),
      };
    }
    const [world, a] = r.pick(BALLS), n = r.pick([4, 5, 6]), flat = (n - 2) * 180, each = flat / n, bit = r.pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5]), over = n * bit, size = (over / TURN) * a * a, shape = ["", "", "", "", "four-cornered field", "five-cornered field", "six-cornered field"][n];
    return {
      question: `On ${world} (radius ${num(a)} km) someone marks out a huge ${shape} with straight sides. Each of its ${n} corners has ${num(each + bit, 5)} degrees. How large is its area, in square km? (A flat field with ${n} corners has ${flat} degrees in all.)`,
      right: { value: size, why: `The ${n} corners have ${num(over)}° too many, which is ${num(over / TURN, 5)} radians. Multiply by ${num(a)}² and you get ${num(size)} square km.` },
      wrong: [
        miss(((n * (each + bit) - 180) / TURN) * a * a, `180 degrees is for a triangle. A flat figure with ${n} corners has ${flat}.`, "flat-rule", `${num(n * (each + bit), 5)} − 180 = ${num(n * (each + bit) - 180, 5)} degrees`),
        miss((bit / TURN) * a * a, `That's the extra angle of one corner. All ${n} of them count.`, "one-part-only", `${num(bit)} / 57.3 × ${num(a)}² = ${num((bit / TURN) * a * a)}`),
        miss(over * a * a, "The extra angle has to be in radians, so divide the degrees by 57.3.", "lost-power", `${num(over)} × ${num(a)}² = ${num(over * a * a)}`),
        miss((over / TURN) * a, "For an area you need the square of the radius. This result is a length.", "wrong-power", `${num(over / TURN, 5)} × ${num(a)} = ${num((over / TURN) * a)}`),
      ],
      typed: { unit: "km²", hint: `How far do all ${n} corners together go over ${flat} degrees? You can cut a figure with ${n} corners into ${n - 2} triangles.` },
      solution: [`Cut the field into ${n - 2} triangles. Their extra angles add up, and so do their areas, so the rule works for the whole field.`, `All the corners make ${n} × ${num(each + bit, 5)} = ${num(n * (each + bit), 5)} degrees. A flat field would have ${flat}, so ${num(over)}° is extra.`, `In radians: ${num(over)} / 57.3 = ${num(over / TURN, 5)}.`, `Area = extra angle × a² = ${num(over / TURN, 5)} × ${num(a)}² = ${num(size)} square km.`],
      sense: `That's as much as a square about ${num(Math.sqrt(size), 2)} km on a side, or ${num((100 * size) / (4 * Math.PI * a * a), 2)}% of the surface of ${world}.`,
      proof: () => solve((q) => sliceAngle(q, a) - over, 0, 2 * a * a),
    };
  },
};

const BIG_G = 6.67e-11, C2 = 9e16, EACH_KG = BIG_G / (3 * C2);
/** The extra radius found the long way: Einstein's equations for matter at rest give G_tt = 8 π G ρ/c², and a ball then has r³/18 of it. */
const byDensity = (rho: number, r: number) => ((r ** 3 / 18) * 8 * Math.PI * BIG_G * rho) / C2;
const spreadOut = (mass: number, r: number) => mass / area((q) => 4 * Math.PI * q * q, 0, r);
/** Meters in a unit that gives a handy number. */
const handy = (m: number): [number, string] => (m < 1e-6 ? [m * 1e9, "nanometers"] : m < 1e-3 ? [m * 1e6, "micrometers"] : m < 1 ? [m * 1e3, "mm"] : m < 1e3 ? [m, "m"] : [m / 1e3, "km"]);
const ONE: Record<string, string> = { nanometers: "A nanometer is 10⁻⁹ m", micrometers: "A micrometer is 10⁻⁶ m", mm: "A millimeter is 10⁻³ m", km: "A kilometer is 1,000 m" };
/** Name, mass in Earth masses, width in Earth widths. */
const PLANETS = [["Mars", 0.107, 0.53], ["Venus", 0.815, 0.95], ["Mercury", 0.055, 0.38], ["the Moon", 0.0123, 0.27], ["Uranus", 14.5, 4], ["Neptune", 17, 3.9], ["Saturn", 95, 9.4], ["Jupiter", 318, 11]] as const;
const BODIES = [["Titan", 1.35e23], ["the Moon", 7.35e22], ["Mars", 6.42e23], ["Venus", 4.87e24], ["Uranus", 8.68e25], ["Neptune", 1.02e26], ["Saturn", 5.68e26], ["Jupiter", 1.9e27], ["a small red star", 2.4e29], ["a failed star", 6e28], ["Pluto", 1.3e22]] as const;

const extraRadius: Idea = {
  id: "extra-radius", name: "How much a mass adds to the radius",
  spot: "There's a ball with some mass in it, and you're asked for its extra radius: how much longer the distance to the center is than you'd expect from the surface.",
  teach: [
    "Walk around a round tent and measure 62.8 m. So you expect 10 m from the wall to the pole in the middle. You go inside, lay out your rulers, and find 10.01 m. There's a little more inside the tent than you'd expect from outside, and that extra centimeter is the extra radius.",
    "Einstein's law says what causes it: mass, and nothing else. Every kilogram adds the same amount, G/(3 c²) = 2.5 × 10⁻²⁸ m. That's absurdly little, but the Earth has 6 × 10²⁴ kilograms, and together they add 1.5 mm.",
    "So count kilograms and forget the rest. Iron or water, wide or narrow, it makes no difference, as long as the mass is spread evenly through the ball. But watch out for what comes with size. A ball twice as wide, made of the same stuff, has eight times the mass, so it has eight times the extra radius.",
    "To measure it, start from the surface area A. That gives you the radius you'd have in flat space, √(A/4π). Subtract it from the radius your rulers find.",
  ],
  plan: [
    "What do you know: a mass, or a surface and a measured radius?",
    "With a mass: extra radius = G M/(3 c²). Or compare with the Earth: 1.5 mm for each Earth mass.",
    "With a surface: divide it by 4 π, take the square root, and subtract that from the measured radius.",
    "If you only have the size, find the mass first. For the same stuff it goes with the cube of the radius.",
    "Stay in meters to the end, then change to mm or km.",
  ],
  say: {
    ask: "What would you have to measure to find out that a planet makes space curved?",
    points: ["The area of its surface", "From that, the radius it would have in flat space", "The true radius, with rulers in a hole to the center", "The measured one is longer, by G M/(3 c²)"],
    model: "I'd measure its whole surface and divide by 4 π. The square root of that is the radius it ought to have in flat space. Then I'd lay rulers down a hole to the center, and they'd show a little more than that. For the Earth, with its mass spread evenly, it would only be about a millimeter and a half. (The heavy core makes it about two.) Twice the mass would give twice as much.",
  },
  step: "Matter does it",
  before: { lesson: "gravity", what: "how the pull of a body goes with its mass, and what the constant G is" },
  make: (r, level): Made | null => {
    if (level === 1) {
      if (r.chance(0.5)) {
        const real = r.chance(0.5), [name, k, w] = real ? r.pick(PLANETS) : (["A planet of another star", ...r.pick([[2, 1.2], [2, 1.5], [3, 1.4], [3, 1.6], [4, 1.5], [4, 2], [5, 1.6], [5, 2], [6, 1.7], [6, 2.2], [8, 1.8], [8, 2.5], [10, 2], [12, 2.2], [12, 3]] as const)] as const), value = 1.5 * k, meters = value > 100, f = meters ? 1000 : 1;
        return {
          question: `Spread evenly, the Earth's mass gives an extra radius of 1.5 mm. ${capital(name)} has ${num(k)} times the Earth's mass and is ${num(w)} times as wide. If its mass is spread evenly too, what is its extra radius, in ${meters ? "m" : "mm"}?`,
          right: { value: value / f, why: `Only the mass counts: 1.5 × ${num(k)} = ${num(value)} mm${meters ? `, or ${num(value / f)} m` : ""}.` },
          wrong: [
            miss((value / w) / f, "The width isn't in the rule. Only the mass inside counts.", "does-not-count", `1.5 × ${num(k)} / ${num(w)} = ${num(value / w)} mm`),
            miss((1.5 * w) / f, "You used the width, but the rule asks for the mass.", "does-not-count", `1.5 × ${num(w)} = ${num(1.5 * w)} mm`),
            miss(1.5 / k / f, `${k > 1 ? "More" : "Less"} mass has to give ${k > 1 ? "more" : "less"} extra radius. You divided instead.`, "upside-down", `1.5 / ${num(k)} = ${num(1.5 / k)} mm`),
            ...(meters ? [miss(value, "That's in millimeters. The question asks for meters.", "lost-power", `1.5 × ${num(k)} = ${num(value)}`)] : [miss(value / 1000, "That's in meters. The question asks for millimeters.", "lost-power", `0.0015 × ${num(k)} = ${num(value / 1000)}`)]),
          ],
          typed: { unit: meters ? "m" : "mm", hint: "Extra radius = G M/(3 c²). Which of the numbers in the question are in this rule?" },
          solution: ["The extra radius is G M/(3 c²). It goes with the mass, and the width isn't in there at all.", `So it's ${num(k)} times the Earth's: 1.5 × ${num(k)} = ${num(value)} mm.`, ...(meters ? [`In meters that's ${num(value)} / 1,000 = ${num(value / f)} m.`] : [])],
          sense: real ? `The radius itself is about ${num(round(6371 * w, 2))} km, so nobody would ever notice this.` : "A planet that large is thousands of kilometers from surface to center, and next to that a few millimeters are nothing.",
          proof: () => { const R = 6.371e6, m = 6e24; return ((1.5 * byDensity(spreadOut(k * m, w * R), w * R)) / byDensity(spreadOut(m, R), R)) / f; },
        };
      }
      {
        const [name, power] = r.pick([["A moon", 22], ["A small planet", 23], ["A planet", 24], ["A large planet", 25], ["A giant planet", 26]] as const), front = r.pick([1.5, 2, 2.5, 3, 4, 5, 6, 7, 8]), each = 0.247 * 10 ** (power - 24), value = front * each;
        return {
          question: `Every 10²⁴ kg give a ball an extra radius of 0.247 mm. ${name} has a mass of ${num(front * 10 ** power)} kg, spread evenly. What is its extra radius, in mm?`,
          right: { value, why: `It has ${num(front * 10 ** (power - 24))} times 10²⁴ kg, and ${num(front * 10 ** (power - 24))} × 0.247 = ${num(value)} mm.` },
          wrong: [
            miss(value * (power === 24 ? 1000 : 10), "You lost a power of ten. Count how many times 10²⁴ kg there are.", "lost-power", `${num(front * 10 ** (power - 24) * (power === 24 ? 1000 : 10))} × 0.247 = ${num(value * (power === 24 ? 1000 : 10))}`),
            miss(0.247 / (front * 10 ** (power - 24)), "You divided, but more mass has to give more extra radius.", "upside-down", `0.247 / ${num(front * 10 ** (power - 24))} = ${num(0.247 / (front * 10 ** (power - 24)))}`),
            ...(power < 24 ? [] : [miss(0.247 * (front * 10 ** (power - 24)) ** 3, "The cube is for the width of a ball. The extra radius grows in proportion to the mass.", "wrong-power", `${num(front * 10 ** (power - 24))}³ × 0.247 = ${num(0.247 * (front * 10 ** (power - 24)) ** 3)}`)]),
          ],
          typed: { unit: "mm", hint: "How many times 10²⁴ kg are there? Each of them adds the same amount." },
          solution: ["When the mass is spread evenly, every kilogram adds the same amount.", `${num(front * 10 ** power)} kg is ${num(front * 10 ** (power - 24))} times 10²⁴ kg.`, `${num(front * 10 ** (power - 24))} × 0.247 = ${num(value)} mm.`],
          sense: "The Earth has 6 times 10²⁴ kg, and 6 × 0.247 gives the 1.5 mm you know from the lesson.",
          proof: () => 1000 * byDensity(spreadOut(front * 10 ** power, 3e6), 3e6),
        };
      }
    }
    if (level === 2) {
      if (r.chance(0.5)) {
        const [name, m] = r.pick(BODIES), mass = round(m * r.pick([1, 1, 0.9, 1.1, 1.2, 0.8]), 3), same = mass === m, e = EACH_KG * mass, [value, unit] = handy(e), f = value / e;
        return {
          question: `${same ? capital(name) : `A body a little ${mass > m ? "heavier" : "lighter"} than ${name}`} has a mass of ${num(mass)} kg. If it were spread evenly, what would the extra radius be, in ${unit}? (G = 6.67 × 10⁻¹¹, c² = 9 × 10¹⁶)`,
          right: { value, why: `G M/(3 c²) = 6.67 × 10⁻¹¹ × ${num(mass)} / (2.7 × 10¹⁷) = ${num(e)} m, which is ${num(value)} ${unit}.` },
          wrong: [
            miss(value * 3, "You left out the 3 in the bottom of the fraction.", "one-part-only", `G M / c² = ${num(3 * e)} m`),
            miss(value * 1000, "The digits are right, but you slipped when you changed the meters to small units.", "lost-power", `${num(e)} m written as ${num(value * 1000)} ${unit}`),
            miss(value * 3e8, "You divided by c. The rule has c² in the bottom.", "wrong-power", `G M / (3 c) = ${num(e * 3e8)}`),
          ],
          typed: { unit, hint: "Multiply G and M, and divide by 3 c² = 2.7 × 10¹⁷. Then convert the meters." },
          solution: [`G M = 6.67 × 10⁻¹¹ × ${num(mass)} = ${num(BIG_G * mass, 5)}.`, "3 c² = 3 × 9 × 10¹⁶ = 2.7 × 10¹⁷.", `${num(BIG_G * mass, 5)} / (2.7 × 10¹⁷) = ${num(e)} m.`, `${unit === "m" ? "That's already in meters" : ONE[unit]}, so it's ${num(value)} ${unit}.`],
          sense: `The Earth, with 6 × 10²⁴ kg, has 1.5 mm. This body has ${num(mass / 6e24, 2)} times that mass.`,
          proof: () => f * byDensity(spreadOut(mass, 1e6), 1e6),
        };
      }
      {
        const R = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), share = r.pick([0.01, 0.015, 0.02, 0.025, 0.03, 0.04, 0.05]), found = round(R * (1 + share), 5), A = round(4 * Math.PI * R * R, 5), out = found - Math.sqrt(A / (4 * Math.PI));
        return {
          question: `In a distant part of space, some explorers measure the surface of a ball and get ${num(A, 5)} square meters. A rope let down through a hole to the center is ${num(found, 5)} m long. How large is the extra radius, in meters?`,
          right: { value: out, why: `${num(A, 5)} / (4 π) = ${num(A / (4 * Math.PI), 4)}, and its square root is ${num(R)} m. So ${num(found, 5)} − ${num(R)} = ${num(out)} m are extra.` },
          wrong: [
            miss(R, "That's the radius flat space would give. The question is how much more they found.", "stopped-early", `√(${num(A, 5)} / (4 π)) = ${num(R)} m`),
            miss(Math.abs(found - Math.sqrt(A / Math.PI)), "You left out the 4. π r² is the area of a flat disk, and the surface of a ball is 4 π r².", "one-part-only", `√(${num(A, 5)} / π) = ${num(Math.sqrt(A / Math.PI))} m`, `The difference from ${num(found, 5)} is ${num(Math.abs(found - Math.sqrt(A / Math.PI)))} m`),
            miss(Math.abs(found - A / (4 * Math.PI)), "You still have to take the square root. A surface divided by 4 π is r², not r.", "wrong-power", `${num(A, 5)} / (4 π) = ${num(A / (4 * Math.PI), 4)}`, `The difference from ${num(found, 5)} is ${num(Math.abs(found - A / (4 * Math.PI)))}`),
          ],
          typed: { unit: "m", hint: "In flat space A = 4 π r². What radius goes with this surface?" },
          solution: ["In flat space the surface of a ball is A = 4 π r², so r = √(A / 4 π).", `${num(A, 5)} / 12.566 = ${num(A / (4 * Math.PI), 4)}, and the square root is ${num(R)} m. That's how long the radius ought to be.`, `They measured ${num(found, 5)} m.`, `Extra radius: ${num(found, 5)} − ${num(R)} = ${num(out)} m.`],
          sense: `That's ${num(share * 100)}% of the radius. No place near us is curved nearly that much. For the Earth it's less than a billionth.`,
          proof: () => solve((q) => 4 * Math.PI * (found - q) ** 2 - A, 0, found),
        };
      }
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [name, k] = r.pick([["the Earth", 1], ...PLANETS] as (readonly [string, number, number?])[]), full = round(1.5 * k, 3), [top, bottom] = r.pick([[1, 2], [1, 3], [2, 3], [3, 4], [1, 4], [3, 5], [4, 5], [2, 5]] as const), x = top / bottom, value = full * x ** 3, [show, unit] = full > 100 ? [value / 1000, "m"] : [value, "mm"], f = show / value;
      return {
        question: `Suppose the mass of ${name} were spread evenly. Then the whole ball has an extra radius of ${num(full * f)} ${unit}. Now take only its inner part, a ball with ${top}/${bottom} of the radius. What is the extra radius of this inner ball, in ${unit}?`,
        right: { value: show, why: `The inner ball has (${top}/${bottom})³ = ${num(x ** 3, 5)} of the mass, so it has that fraction of the extra radius: ${num(show)} ${unit}.` },
        wrong: [
          miss(full * x * f, `You assumed the mass goes with the radius. But a ball with ${top}/${bottom} of the radius has much less than ${top}/${bottom} of the stuff.`, "wrong-power", `${num(full * f)} × ${top}/${bottom} = ${num(full * x * f)} ${unit}`),
          miss(full * x * x * f, "The square is for surfaces. The mass fills the inside, so it goes with the cube.", "wrong-power", `${num(full * f)} × (${top}/${bottom})² = ${num(full * x * x * f)} ${unit}`),
          miss(full * f, "Only the mass inside the ball you measure counts. The rest of the planet is outside this one.", "does-not-count", `The mass of ${name} stays the same`),
          miss(full * (1 - x ** 3) * f, "That's what the outer shell would add. The question is about the inner ball.", "stopped-early", `${num(full * f)} × (1 − ${num(x ** 3, 5)}) = ${num(full * (1 - x ** 3) * f)} ${unit}`),
        ],
        typed: { unit, hint: "Only the mass inside this ball counts. What fraction of the planet's mass is that?" },
        solution: ["The rule uses the mass inside the ball you measure. Whatever lies farther out doesn't count.", `If it's the same stuff everywhere, the mass goes with the volume, so with the cube of the radius: (${top}/${bottom})³ = ${top ** 3}/${bottom ** 3} = ${num(x ** 3, 5)}.`, `The extra radius goes with the mass: ${num(full * f)} × ${num(x ** 3, 5)} = ${num(show)} ${unit}.`],
        sense: "The smaller the piece, the flatter it looks, just as the bug found on its ball.",
        proof: () => (full * f * area((q) => q * q, 0, x, 4000)) / area((q) => q * q, 0, 1, 4000),
      };
    }
    if (kind === 1) {
      const [stuff, rho] = r.pick([["water", 1000], ["ice", 920], ["rock", 3000], ["iron", 7900], ["lead", 11300], ["gold", 19300]] as const), km = r.pick([1, 5, 10, 20, 50, 100, 200, 300, 400]), R = km * 1000, mass = (4 / 3) * Math.PI * R ** 3 * rho, e = 2.47e-28 * mass;
      if (e < 1e-12) return null;
      const [value, unit] = e < 1e-9 ? [e * 1e12, "picometers"] : handy(e), f = value / e;
      return {
        question: `Imagine a ball of ${stuff} floating in space, equally dense all the way through, with a radius of ${km} km. Each cubic meter of ${stuff} has a mass of ${num(rho)} kg. What is the extra radius of the ball, in ${unit}? (G/(3 c²) = 2.47 × 10⁻²⁸ m for each kilogram)`,
        right: { value, why: `Its mass is 4/3 π r³ ρ = ${num(mass, 5)} kg. Multiply by 2.47 × 10⁻²⁸ and you get ${num(e)} m, or ${num(value)} ${unit}.` },
        wrong: [
          miss(value / 1e9, "You put in the radius in kilometers. To get a mass in kilograms, it has to be in meters.", "lost-power", `4/3 π × ${km}³ × ${num(rho)} = ${num(mass / 1e9)} kg`),
          miss((value * 3) / R, "You used the surface, 4 π r², times the density. The mass fills the whole inside, 4/3 π r³.", "wrong-power", `4 π r² ρ = ${num((mass * 3) / R)}`),
          miss((value * 3) / (4 * Math.PI), "You left out the 4/3 π. That would be a cube with sides of length r, not a ball.", "one-part-only", `r³ ρ = ${num((mass * 3) / (4 * Math.PI))} kg`),
          miss(value / 1000, "The digits are right, but you slipped when you changed the meters to small units.", "lost-power", `${num(e)} m written as ${num(value / 1000)} ${unit}`),
        ],
        typed: { unit, hint: "First the volume 4/3 π r³ with r in meters, then the mass, then the extra radius." },
        solution: [`r = ${num(R)} m, so the volume is 4/3 π r³ = ${num(mass / rho, 5)} cubic meters.`, `The mass is ${num(mass / rho, 5)} × ${num(rho)} = ${num(mass, 5)} kg.`, `Each kilogram adds 2.47 × 10⁻²⁸ m: ${num(mass, 5)} × 2.47 × 10⁻²⁸ = ${num(e)} m.`, `That's ${num(value)} ${unit}.`],
        sense: e < 1e-9 ? "For comparison, an atom is about 100 picometers wide." : "For comparison, an atom is about 0.1 nanometers wide, and a hair about 70 micrometers.",
        proof: () => f * byDensity(rho, R),
      };
    }
    {
      const [name, k] = r.pick(PLANETS), e = round(1.5 * k * r.pick([1, 1.1, 1.2, 0.9]), 3), hole = r.chance(0.4), value = hole ? 2 * e : 2 * Math.PI * e, big = e > 100, f = big ? 1000 : 1, unit = big ? "m" : "mm";
      return {
        question: `A planet ${k > 1 ? "about as heavy as" : "about as light as"} ${name} has an extra radius of ${num(e / f)} ${unit}. ${hole ? "A straight tunnel is drilled right through the center to the other side. How much longer is the tunnel than you'd expect from the planet's surface" : "Someone measures the radius r with rulers, down to the center, and then the distance around the equator. By how much is the distance around shorter than 2 π r"}, in ${unit}?`,
        right: { value: value / f, why: hole ? `Each half of the tunnel is a radius, and each is ${num(e / f)} ${unit} too long.` : `The distance around fits the radius without the extra piece. So it's short by 2 π × ${num(e / f)} = ${num(value / f)} ${unit}.` },
        wrong: [
          miss(e / f, hole ? "That's the extra piece from the surface to the center. The tunnel goes on to the other side." : "That's what is extra in the radius. The distance around has 2 π of those pieces.", "one-part-only", `${num(e / f)} ${unit}`),
          miss((hole ? 2 * Math.PI * e : 2 * e) / f, hole ? "2 π is for the distance around. The tunnel is straight and made of two radii." : "Two radii take you straight through. The distance around has 2 π of them.", "stopped-early", `${hole ? "2 π" : "2"} × ${num(e / f)} = ${num((hole ? 2 * Math.PI * e : 2 * e) / f)} ${unit}`),
          miss((4 * Math.PI * e) / f, "4 π is for the surface, 4 π r².", "wrong-power", `4 π × ${num(e / f)} = ${num((4 * Math.PI * e) / f)} ${unit}`),
        ],
        typed: { unit, hint: hole ? "How many radii are there in a tunnel like this?" : "The surface and the distance around fit a radius without the extra piece." },
        solution: ["The surface and the equator fit a radius R = √(A / 4 π). The measured radius is r = R + extra.", hole ? "The tunnel is made of two measured radii: 2 r = 2 R + 2 × extra." : "The equator is 2 π R long, but 2 π r is 2 π R + 2 π × extra.", `So the ${hole ? "tunnel is too long" : "distance around is too short"} by ${hole ? "2" : "2 π"} × ${num(e / f)} = ${num(value / f)} ${unit}.`],
        sense: `Next to ${hole ? "a tunnel" : "an equator"} thousands of kilometers long, that's nothing. Nobody has ever been able to measure it.`,
        proof: () => { const R = 1e6, r = R + e / f; return hole ? solve((q) => 2 * R + q - 2 * r, 0, 1e4) : area((q) => 2 * Math.PI * (q > 0 ? 1 : 0), 0, r - R); },
      };
    }
  },
};

const LEFT_ALONE: Cases = {
  1: [
    (r) => {
      const who = r.pick(PEOPLE), [thing, it] = r.pick([["a set of keys", "They stay"], ["a phone", "It stays"], ["an apple", "It stays"], ["a pen", "It stays"], ["a pair of glasses", "They stay"], ["a heavy hammer", "It stays"]] as const);
      return {
        question: `The cable of an elevator is cut, and the elevator falls freely. On the way down, ${who} lets go of ${thing}. What happens inside the elevator?`,
        right: [`${it.split(" ")[0]} ${it.startsWith("They") ? "float" : "floats"} beside the hand`, `${who}, the elevator and everything in it fall alike, so nothing gets ahead and nothing stays behind.`],
        wrong: [[`${it.replace("stay", "drop")} to the floor`, "The floor falls just as fast, so it never gets any closer. Seen from inside, nothing drops.", "floats-no-gravity"], [`${it.split(" ")[0]} ${it.startsWith("They") ? "rise" : "rises"} to the ceiling`, "For that, the elevator would have to fall faster than the things in it. But everything falls alike.", "wrong-way"]],
        solution: ["Everything falls alike, heavy or light, and the elevator is no exception.", `So the hand, the ${thing.replace(/^(?:a set of|a pair of|an|a) /, "")} and the floor all gain the same speed each second.`, `Seen from inside, nothing moves: ${it.toLowerCase()} where the hand let go.`],
        sense: "People train for space this way, in airplanes that fly along the path of a thrown ball. For about 20 seconds everything in the cabin floats.",
        because: "If something did drop to the floor, it would be falling faster than the elevator. Then a loose thing outside would overtake the falling elevator too, and without air that never happens.",
      };
    },
    (r) => {
      const [test, both] = r.pick([["dropping a stone", "It hits the floor after the same time in both"], ["standing on a scale", "It shows the same in both"], ["timing a pendulum", "It swings at the same rate in both"], ["pouring water into a glass", "The water pours the same way in both"], ["throwing a ball", "It flies along the same curve in both"]] as const);
      return {
        question: `You wake up in a small closed room and feel your usual weight. Are you in a house on the Earth, or in a rocket far from all stars that gains 9.8 m/s every second? Can you find out by ${test}?`,
        right: ["No, and no other experiment in the room will tell you", `${both}. In a small box you can't tell gravity from acceleration.`],
        wrong: [["Yes, because there's no gravity in the rocket", "There isn't, but the floor still comes up faster and faster. Everything you do in the room looks the way it does at home.", "floats-no-gravity"], ["Not that way, but you could with a beam of light", "Light is no exception. In the rocket it lands a little too low on the far wall, and on the Earth it does the same.", "made-an-exception"]],
        solution: ["In the rocket, the floor gains 9.8 m/s every second and comes up to meet whatever you let go of.", "In the house, things gain 9.8 m/s every second on their way to the floor.", `From inside, the two look the same. ${both}, and that's true of every experiment in a small room.`],
        sense: "Your own feet can't tell either, because the floor presses against them equally hard in both cases.",
        because: "If a single experiment could tell the two apart, then on the Earth the things used in it wouldn't all fall alike. Nobody has ever found a case like that.",
      };
    },
    (r) => {
      const [falls, rests] = r.pick([["a leaf falling in a vacuum chamber", "a cat asleep on the carpet"], ["a skydiver in the first moment after the jump", "a passenger in the airplane's seat"], ["an apple on its way down from the branch", "an apple lying in the grass"], ["a stone dropped into a deep, dry well without air", "the bucket on the edge of the well"], ["a diver between the board and the water", "the lifeguard on a chair"]] as const);
      return {
        question: `Think of ${falls} and of ${rests}. In Einstein's picture, which of the two is being pushed off its natural path?`,
        right: [`${capital(rests)}`, "Whatever is underneath pushes up on it all the time. The other one is left alone and follows its path of most proper time."],
        wrong: [[`${capital(falls)}`, "Nothing is touching it. It falls because nothing keeps it off its natural path.", "pull-kept"], ["Both, because the Earth pulls on both", "That's how Newton would tell it. In Einstein's picture there's no pull, only something pushing from below.", "pull-kept"]],
        solution: ["Ask what touches each of them.", `Nothing touches ${falls}, so it's left alone.`, `${capital(rests)} has something underneath that presses against it. That push is the only force in the picture, and it keeps it off its natural path.`],
        sense: "You can feel it yourself. In a chair, your back and your feet tell you about the push. In free fall you feel nothing.",
        because: "Give each of them a small acceleration sensor. Only the one at rest on something would show a push, and it would point upward.",
      };
    },
    (r) => {
      const [what, how] = r.pick([["Astronauts float in a space station 400 km up", "in the station"], ["A drop of water hangs in the air of a space station as a perfect ball", "in the station"], ["An astronaut in a space station sleeps tied to the wall to keep from drifting off", "there"], ["In a space station a candle burns with a round flame, because warm air doesn't rise", "there"]] as const);
      return {
        question: `${what}. What's the reason?`,
        right: ["The station and everything in it are falling freely", `They all fall around the Earth in the same way, so nothing presses on anything ${how}.`],
        wrong: [["There's no gravity that high up", "At 400 km the Earth's pull is still nearly nine tenths of what it is down here. Without it, the station would fly off in a straight line.", "floats-no-gravity"], ["There's no air outside to press things down", "The Moon has no air either, and things drop to the ground there.", "floats-no-gravity"]],
        solution: ["The Earth's center is 6,370 km below us and 6,770 km below the station. That's hardly any farther, so gravity is hardly any weaker.", "The station moves sideways so fast that it keeps falling around the Earth without getting any closer.", "Everything in it falls the same way. No floor is holding anybody up, so everybody floats."],
        sense: "An elevator with a cut cable would do the same for a few seconds. The station does it for years.",
        because: "If you stopped the station and set it on a tower of the same height, the people in it would walk around on the floor almost as they do at home.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), part = r.pick([["on the way up", "still rising"], ["on the way down", "sinking"], ["at the very top", "for a moment at rest"]] as const), where = r.pick(["a trampoline", "a diving board", "a bouncy castle"]);
      return {
        question: `${who} jumps from ${where}. Ignore the air. When ${who} is ${part[0]}, ${part[1]}, is anything pushing in Einstein's picture?`,
        right: ["No, from takeoff to landing nothing pushes", `In the air nothing touches ${who}. The way up, the top and the way down are all one natural path.`],
        wrong: [["Yes, gravity pushes downward all the time", "In this picture gravity isn't a push. Space-time is curved, and a natural path in it goes up and comes down again.", "pull-kept"], [part[0] === "at the very top" ? "Only at the top does nothing push, because everything is at rest there" : "Yes, except for a moment at the very top", "There's nothing special about the top. Before it and after it, nothing touches the jumper either.", "one-part-only"]],
        solution: [`Ask what touches ${who} in the air. Nothing does.`, "So the whole flight, up and down, is what happens to something that's left alone.", "The pushes come before and after: from below at the jump, and again at the landing."],
        sense: `That's why ${who} feels light during the whole jump, and not only at the top.`,
        because: "A motion sensor in a pocket shows zero from takeoff to landing, and large numbers just before and just after.",
      };
    },
  ],
  2: [
    (r) => {
      const [box, hits, why] = r.pick([["a room in a rocket that gains speed upward", "A little lower than it started", "While the flash crosses, the room picks up a bit more speed and moves up. So the light hits the far wall too low."], ["a room standing on the ground", "A little lower than it started", "It has to do what it does in a rocket that speeds up, because no experiment in a small room can tell the two apart."], ["a cabin that falls freely toward the ground", "Exactly as high as it started", "In free fall everything is the way it would be far from all stars, and there light crosses in a straight line."], ["a room in a rocket far away, with its engine off", "Exactly as high as it started", "Nothing speeds up here, and there's no gravity, so the light goes straight across."]] as const), low = hits.startsWith("A little");
      return {
        question: `Somebody sends a flash of light exactly level across ${box}. If you could measure perfectly, where would it hit the far wall?`,
        right: [hits, why],
        wrong: [[low ? "Exactly as high as it started" : "A little lower than it started", low ? "Light has no weight, but the principle makes no exception for it. It bends down like the path of a very fast ball." : "That happens when the room speeds up or stands on the ground. Here the room is as free as the light.", low ? "made-an-exception" : "wrong-way"], ["A little higher than it started", low ? "The room moves up while the light crosses, so it hits the wall lower down, not higher." : "Nothing lifts the light relative to the room. Both are left alone.", "wrong-way"]],
        solution: ["Take the easy case first: far from everything, engine off. Light goes straight.", "If the room gains speed upward, the wall has moved up a bit more by the time the light arrives, so the flash hits too low.", low && box.includes("ground") ? "A room on the ground is like that rocket, so here too the flash hits too low." : low ? "That's the case here." : box.includes("falls") ? "A cabin that falls freely is like the room far from everything, so the flash hits at the same height." : "That's the case here, so it hits at the same height."],
        sense: "In a room 3 m wide the flash needs a hundredth of a millionth of a second. In that time it falls by less than the width of a proton.",
        because: low ? "To someone falling past, the light goes straight and the wall rushes upward, so they meet at a lower point of the wall." : "If it hit too low here, you could tell a falling cabin from one far away, and that would break the principle.",
      };
    },
    (r) => {
      const [a, b] = r.pick([["a gold coin", "a wooden button"], ["a lead ball", "a paper ball"], ["a hammer", "a feather"], ["an iron nail", "a drop of water"], ["a brick", "a grain of sand"]] as const);
      return {
        question: `In a closed box on the ground, with the air pumped out, ${a} and ${b} land together. For Newton that's a remarkable coincidence, because pull and resistance always have to match. How does Einstein explain it?`,
        right: ["If falling is only the floor coming up, it can't depend on the thing", "Neither of them is doing anything. The floor meets both at the same moment, whatever they're made of."],
        wrong: [["The Earth pulls equally hard on both", "In Newton's picture it pulls much harder on the heavy one. And in Einstein's there's no pull at all.", "pull-kept"], ["It pulls harder on the heavy one, but that one is harder to move", "That's true, and it's how Newton explains it. But it doesn't tell you why the two should always match.", "pull-kept"]],
        solution: ["Put the box into a rocket that gains speed. When you let go of both things, they keep the speed they had.", "The floor comes up and meets both at the same moment, so it can't matter what they're made of.", "For a small box, standing on the ground is the same as being in that rocket. So they have to land together there too."],
        sense: "A satellite has tested this with two metals, to about one part in 10¹⁵.",
        because: "These two differ in every other way, in weight, material and shape, and yet they agree here. That points to a reason that lies in the box and not in the things.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), ball = r.pick(["a bowling ball", "a heavy steel ball", "a big stone"]);
      return {
        question: `${who} explains gravity like this: "${capital(ball)} makes a dent in a rubber sheet, and a marble rolls down into it. That's how the Sun holds the planets." What's the main trouble with this picture?`,
        right: ["It uses gravity to explain gravity", "The marble only rolls down because the Earth under the sheet pulls it. The picture also leaves out time, and for slow things it's the curving of time that counts."],
        wrong: [["The dent would have to be much deeper", "A deeper dent wouldn't help. Without the Earth under it, the marble wouldn't roll into any dent.", "rubber-sheet"], ["Nothing, that's how space sucks things in", "Space doesn't suck. Something that's left alone follows its path of most proper time, and for that you need space and time together.", "rubber-sheet"]],
        solution: ["Carry the sheet to a space station. Now the marble doesn't roll into the dent, because nothing pulls it down.", "So ordinary gravity does all the work in the picture, and that's the very thing we wanted to explain.", "The sheet also shows only space. For apples and planets, what mostly matters is that clocks run differently at different heights."],
        sense: "The sheet does show one thing well: the distances near a mass aren't those of a flat table.",
        because: "Without gravity from outside, a marble at rest on the sheet stays at rest, dent or no dent. But an apple that you let go of at rest does start to fall.",
      };
    },
    (r) => {
      const [moving, body] = r.pick([["the Moon", "the Earth"], ["the Earth", "the Sun"], ["a satellite with its engine off", "the Earth"], ["Jupiter's moon Io", "Jupiter"]] as const);
      return {
        question: `In Einstein's picture there's no force of gravity. Then why does ${moving} go around ${body} instead of flying straight off?`,
        right: [`The natural path itself leads around ${body}`, `Around ${body} space-time is curved. A thing that's left alone there follows its natural path, and that path goes around, so nothing has to hold it.`],
        wrong: [[`Some pull of ${body} must hold it after all`, "In Newton's picture, yes. In this one nothing holds it, and a sensor on it would show no force at all.", "pull-kept"], ["The push forward keeps it from falling down", "There's no push on it. Its motion goes on by itself, and it's falling all the way around.", "pull-kept"]],
        solution: [`Ask what touches ${moving}. Nothing does, so it's left alone.`, "Anything that's left alone follows its path of most proper time.", `In flat space-time that would be a straight line. Around ${body} space-time is curved, and there a path like that leads around.`],
        sense: "In space-time the path is a long, gentle spiral. In one month the Moon goes 2.4 million km around the Earth, but if you count a second as 300,000 km, it goes 700 billion km through time.",
        because: `An astronaut in orbit floats and feels nothing. If something were holding ${moving} in its orbit, you could feel it there, the way you do when a car takes a turn.`,
      };
    },
  ],
  3: [
    (r) => {
      const [vehicle, lean] = r.pick([["A bus sets off quickly", "forward"], ["A train brakes hard", "backward"], ["A car speeds up on a straight road with its windows closed", "forward"], ["A streetcar brakes at a stop", "backward"]] as const);
      const other = lean === "forward" ? "backward" : "forward";
      return {
        question: `${vehicle}. A child in it is holding a helium balloon on a string. The passengers are pressed ${other}. Which way does the balloon lean?`,
        right: [`${capital(lean)}, unlike the passengers`, `Speeding up or slowing down acts just like extra gravity. Here it points ${other}, and a helium balloon always goes against gravity.`],
        wrong: [[`${capital(other)}, like the passengers`, "Passengers and air are pressed that way. The balloon is lighter than the air, so it gets pushed the other way.", "wrong-way"], ["It stays upright, because it has no weight", "It does have weight, just less than the air whose place it takes. And the principle holds for balloons too.", "made-an-exception"]],
        solution: [`For everything inside, this change of speed is like gravity that points ${other}.`, `Together with ordinary gravity, "down" is now slanted: down and ${other}.`, `A helium balloon goes up, which means away from this slanted "down", so it leans ${lean}.`],
        sense: "Try it on your next ride. It looks wrong the first time, and it works every time.",
        because: `The air in the vehicle is heavier than helium and gets pressed ${other}. It piles up there and pushes the balloon toward the opposite end.`,
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), wide = r.pick([500, 800, 1000]);
      return {
        question: `${who} floats in a closed room. It could be far from all stars, or falling toward a planet. The room is ${num(wide)} m wide, and there's plenty of time. Can ${who} find out which it is?`,
        right: ["Yes: near a planet two stones far apart drift", "Let go of both and watch. Near a planet, two stones side by side slowly come together, and two that are one above the other move apart. Far from everything they do neither."],
        wrong: [["No, floating looks the same everywhere", "In a small room and for a short time it does. But this room is large, and there's enough time for the small differences to show.", "flat-rule"], ["Yes: one stone, let go, sinks toward the planet", "One stone falls along with the room and stays where it is. You need two, far apart, to see a difference.", "floats-no-gravity"]],
        solution: ["A single stone falls just as the room does, so it tells you nothing.", `But stones ${num(wide)} m apart fall toward the planet's center along slightly different lines, and the nearer one is pulled a bit harder.`, "So side by side they come together, and one above the other they drift apart. Far from everything, nothing like that happens."],
        sense: "The same drift, in the water on the two sides of the Earth, makes the tides.",
        because: "However you fall, you can't get rid of this drift in two places at once. It's what a bug would call the curvature of its world.",
      };
    },
    (r) => {
      const [start, ends] = r.pick([["Two balls are thrown from the same window", "land on the same spot"], ["Two stones leave the same hand", "hit the same mark on the ground"], ["Two arrows leave the same bow", "hit the same target"]] as const);
      return {
        question: `${start} and ${ends}, one along a high slow curve and one along a low fast one. Both are left alone in the same curved space-time. How can their paths be so different?`,
        right: ["They arrive at different times", "The path of most proper time joins one place and time to another place and time. The two paths end at the same place, but not at the same time."],
        wrong: [["The slow one is lighter and gets bent more", "The mass doesn't matter. If you throw a heavy and a light ball the same way, they fly the same way.", "does-not-count"], ["Space is curved more for the slow one", "Both fly through the same space-time. The difference is how long they take.", "rubber-sheet"]],
        solution: ["In space alone, both start at one point and end at one point.", "But the high one takes, say, 2 seconds, and the low one half a second. In space-time those are two different ends.", "Each end has its own path of most proper time. If there's a lot of time it's a high throw, and if there's little time it's a flat one."],
        sense: "If you draw time as a direction, with one second as long as 300,000 km, both paths are curved equally gently.",
        because: "The best height for a time t is g t²/8. For 2 seconds that's 5 m, and for half a second it's only 30 cm.",
      };
    },
    (r) => {
      const [slow, speed] = r.pick([["an apple", "5 m/s"], ["a tennis ball", "30 m/s"], ["a cannonball", "300 m/s"], ["a satellite", "8 km/s"]] as const);
      return {
        question: `To work out the path of ${slow} (about ${speed}), you only need to know how clocks run at different heights. For light that grazes the Sun, this gives only half of the bending. What's missing for the light?`,
        right: ["The curving of space, which slow things hardly notice", "That only counts for something that covers a lot of space. Light goes 300,000 km in each second, as far in space as in time, so it feels both kinds of curving equally."],
        wrong: [["Light is pulled twice as hard, because it's so fast", "Nothing gets pulled in this picture. One half comes from the curving of time and the other from the curving of space.", "pull-kept"], ["Nothing, light has no weight and shouldn't bend at all", "It does bend, and the full amount has been measured many times. Light is no exception.", "made-an-exception"]],
        solution: ["Compare how far each one gets in space and in time during one second, if a second counts as 300,000 km.", `${capital(slow)} gets ${speed.replace("/s", "")} in space and 300,000 km in time. So nearly all it feels is the curving of time.`, "Light gets 300,000 km in both. So the curving of space, our extra radius at work, bends it again by the same amount."],
        sense: "Near the Sun, 1.75 seconds of arc have been measured. With time alone it would be 0.87.",
        because: "In the combination t² − x²/c², the space part of a slow thing is tiny next to its time part. For light, the two parts are equal.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), n = r.pick([2, 3, 4]);
      return {
        question: `${who} says: "Space-time near the Earth is hardly curved at all. Clocks differ by a few parts in 10¹⁶ from floor to table. That can never bring a ball back in ${n} seconds." What's the best answer?`,
        right: ["A tiny curving is enough on such a long trip through time", `One second counts as much as 300,000 km, so in ${n} seconds the ball goes ${num(n * 300000)} km through time. In all that length its path strays from a straight line by only about ${num((10 * n * n) / 8, 2)} m.`],
        wrong: [["The clocks must differ by much more than that", "They don't. The tiny difference has been measured, and it's exactly what you need.", "lost-power"], ["That's true, so a real pull must do most of the work", "The two pictures give the same path. If you take space and time together, you don't need a pull.", "pull-kept"]],
        solution: ["The ball doesn't only go up and down. All the while it's also moving through time.", `In the combination t² − x²/c², a second counts as much as 300,000 km. So its path is ${n} × 300,000 = ${num(n * 300000)} km long.`, `Over that length the path strays from a straight line by only about ${num((10 * n * n) / 8, 2)} m. That's a very gentle curve, as gentle as the tiny difference between the clocks.`],
        sense: `Those meters are the height of the throw: g t²/8 for ${n} seconds.`,
        because: "A road can bend so gently that no driver would notice, and still turn all the way around if it's long enough.",
      };
    },
  ],
};

const fallingFree: Idea = {
  id: "falling-free", name: "Falling means being left alone", concept: true,
  spot: "Something floats, falls or stands in a box, an elevator, a rocket or an orbit, and the question is what you'd notice inside, or why it moves the way it does.",
  teach: [
    "Every phone has a tiny weight inside, held by springs, that feels when the phone is pushed. Lay the phone on a table, and the sensor shows 9.8 m/s² upward, though nothing is moving. Let it fall onto a pillow, and on the way down it shows zero.",
    "Newton would say that the falling phone is being pulled and the one on the table is at peace. The sensor says the opposite, and Einstein took the sensor at its word. The falling phone is left alone, and the one on the table is being pushed, all the time, by the table.",
    "Then a rocket far out in space that gains 9.8 m/s every second has to feel just like your room. In both, the floor presses against your feet, and a stone you let go of meets the floor. In a small closed box no experiment can tell the two apart, not even one with light.",
    "So why does an apple fall, if nothing pulls it? Because space-time near the Earth is curved, and in it the path of something that's left alone leads down. The branch was holding the apple off that path, and soon the ground will do the same.",
  ],
  see: {
    demo: { module: "projectile", params: { angle: 5, speed: 20, gravity: 9.81, airDensity: 0 }, sliders: ["speed", "gravity"] },
    guess: "Someone throws a ball nearly level across a room. Will a faster ball fly along a straighter path? At 20 m/s and 5° it comes back to the same height after about 7 m. Try 40 m/s: does it go twice as far, or more? Then ask yourself what light would do.",
    saw: "At 40 m/s it goes about 28 m, four times as far. The faster it flies, the less it bends, but it never gets quite straight. Light is just the extreme case. Crossing a room, it falls by less than the width of a proton, but it does fall. In a rocket that gains 9.8 m/s every second you'd see the same curves.",
  },
  plan: [
    "Pick out the thing and ask what touches it. If nothing does, it's left alone.",
    "Ask how the floor moves. Is it falling along, or is something holding it up or pushing it?",
    "If the floor falls along, everything floats. If the floor is pushed, everything seems to fall.",
    "Is the box small and the time short? Then no experiment can tell you more, not even one with light.",
    "If the box is large, look for two things that drift together or apart.",
  ],
  say: {
    ask: "If there's no force of gravity, why do I feel my weight when I stand?",
    points: ["What you feel is the ground pushing up on your feet", "In free fall you feel nothing, because nothing pushes", "If you were left alone, you'd follow your natural path, which leads down", "The ground keeps you off that path"],
    model: "What I feel isn't the Earth pulling. It's the ground pushing against my feet. If somebody took the ground away, I'd fall and feel nothing at all, like an astronaut. Falling is what happens to me when I'm left alone in the curved space-time around the Earth. When I stand, the ground keeps pushing me off that path, and that push is what I call my weight.",
  },
  step: "What falling is",
  before: { lesson: "newtons-laws", what: "why heavy and light things fall alike, and what the floor of an elevator does" },
  make: fromCases(LEFT_ALONE),
};

const GM_EARTH = 3.986e14, GM_SUN = 1.327e20;
/** The pull on each kilogram at a place, toward a body at the center. */
const pullAt = (gm: number, x: number, y: number): [number, number] => { const d = Math.hypot(x, y); return [(-gm * x) / d ** 3, (-gm * y) / d ** 3]; };
/** How differently two stones are pulled, along the line that joins them. Above zero they are driven apart. */
const apart = (gm: number, r: number, s: number, upright: boolean) => {
  if (upright) return pullAt(gm, 0, r + s / 2)[1] - pullAt(gm, 0, r - s / 2)[1];
  return pullAt(gm, s / 2, r)[0] - pullAt(gm, -s / 2, r)[0];
};
const HEIGHTS = [6600, 6800, 7000, 7500, 8000, 9000, 10000, 12000, 15000, 20000] as const;

const leftover: Idea = {
  id: "leftover", name: "What falling can't hide",
  spot: "Two stones, or a cloud of marbles, fall freely together, and you're asked how they drift. Or the question says that something is zero on average.",
  teach: [
    "Drop a round cloud of loose marbles from very high up, without air, and fall along with it. The lowest marbles are nearer to the Earth and get pulled a little harder, so they get ahead, and the highest ones fall behind. That makes the cloud longer. And since every marble heads for the center of the Earth, the ones on the left and right come closer together. The round cloud turns into an egg.",
    "Now the numbers. Take two marbles a distance s apart, at a distance r from the center. If one is above the other, their pulls differ by 2 g s/r, and they drift apart. If they're side by side, it's g s/r, and they come together. The 2 is there because the pull goes as 1/r²: one percent farther out, it's two percent weaker.",
    "Add up all three directions: +2 up and down, −1 to one side, −1 to the other. That makes zero, which means the egg has the same volume as the round cloud. In empty space it always works out that way. If there were matter inside the cloud, the cloud would shrink.",
    "In the language of curvature, the average is zero in empty space, but the separate directions aren't. And if you go twice as far out, only an eighth is left, because g gets four times weaker and r is twice as large.",
  ],
  see: {
    demo: { plot: "tidalpull" },
    guess: "Here the falling thing is the whole Earth, and the Moon pulls on it. The graph shows what's left over for the water on each side. On the far side, does the leftover push the water toward the Moon or away from it? And if the Moon were twice as far away, 520 instead of 260 thousand km, how much would be left: a half, a quarter or an eighth?",
    saw: "On the near side the leftover is above zero, toward the Moon, and on the far side it's below zero, away from the Moon. So the sea gets stretched both ways, and that makes two high tides a day. At 260 it's 3.69 on the near side, and at 520 only 0.45. So twice as far leaves about an eighth.",
  },
  plan: [
    "Which direction is it: one above the other, or side by side?",
    "One above the other, the pulls differ by 2 g s/r and drive things apart. Side by side it's g s/r, and it draws them together.",
    "For the drift during a time t, treat this difference like any acceleration: ½ × difference × t².",
    "In empty space the three directions add up to zero. Use that to find a missing one.",
    "At other distances, the leftover goes with M/r³.",
  ],
  say: {
    ask: "You say that a falling box hides gravity. Then how can an astronaut ever know that a planet is near?",
    points: ["A single thing floats and tells you nothing", "Two things far apart fall in slightly different ways", "One above the other they drift apart, side by side they come together", "No way of falling can remove that, and it's the real sign of curvature"],
    model: "One floating stone tells you nothing, because the box falls just as it does. But take two stones far apart and wait. If one is above the other, the lower one is pulled harder, and they drift apart. If they're side by side, both head for the planet's center and come closer together. No way of falling can hide both drifts. They're small, but they're what is left of gravity, and they mean that space-time is curved there.",
  },
  step: "What no box can hide",
  before: { lesson: "gravity", what: "how the pull gets weaker with the square of the distance" },
  make: (r, level): Made | null => {
    if (level === 1) {
      if (r.chance(0.5)) {
        const km = r.pick(HEIGHTS), R = km * 1000, g = round(GM_EARTH / R ** 2, 3), s = r.pick([2, 3, 4, 5, 8, 10, 12, 20, 25, 40]), upright = r.chance(0.5), side = (g * s) / R, value = (upright ? 2 : 1) * side * 1e6, who = r.pick(["Two stones", "Two wrenches", "Two drops of water", "Two marbles", "Two astronauts"]);
        return {
          question: `${who} float in a large box that falls freely, ${num(km)} km from the center of the Earth. The pull there is ${num(g)} m/s². They are ${s} m apart, ${upright ? "one above the other" : "side by side"}. By how much do their pulls differ${upright ? "" : " along the line between them"}, in millionths of a m/s²?`,
          right: { value, why: `${upright ? "One above the other it's 2 g s/r" : "Side by side it's g s/r"} = ${upright ? "2 × " : ""}${num(g)} × ${s} / ${below(R)} = ${num(value / 1e6)} m/s².` },
          wrong: [
            miss(upright ? value / 2 : value * 2, upright ? "You left out the 2. The pull goes as 1/r², so 1% farther out it's 2% weaker." : "The 2 is for stones one above the other. Side by side, the pulls are equally strong and only point in slightly different directions.", upright ? "one-part-only" : "stopped-early", `${upright ? "" : "2 × "}${num(g)} × ${s} / ${below(R)} = ${num((upright ? 1 : 2) * side)}`),
            miss(g * 1e6, `Both feel this pull, and the box falls along with it. All that's left is the difference between the two.`, "floats-no-gravity", `The pull is ${num(g)} m/s²`),
            miss(value * 1000, "You put in the distance r in kilometers and s in meters.", "lost-power", `${upright ? "2 × " : ""}${num(g)} × ${s} / ${num(km)} = ${num(value / 1000)}`),
          ],
          typed: { unit: "millionths of a m/s²", hint: upright ? "The pull goes as 1/r². If r changes by the fraction s/r, the pull changes by twice that fraction." : "Both are pulled toward the center, at a slight angle s/r to each other." },
          solution: [upright ? `From one to the other, the distance r changes by the fraction s/r = ${s} / ${below(R)} = ${num(s / R, 5)}.` : `Seen from the center, the two are an angle s/r = ${s} / ${below(R)} = ${num(s / R, 5)} apart, in radians.`, upright ? `The pull goes as 1/r², so it changes by twice that fraction: 2 × ${num(s / R, 5)} × ${num(g)} = ${num(value / 1e6)} m/s².` : `That fraction of the pull points toward the other one: ${num(s / R, 5)} × ${num(g)} = ${num(value / 1e6)} m/s².`, `In millionths that's ${num(value)}. It ${upright ? "drives them apart" : "draws them together"}.`],
          sense: `That's only ${num(value / g, 2)} millionths of the pull itself, so nobody notices it in a small box.`,
          proof: () => Math.abs(apart(GM_EARTH, R, s, upright)) * 1e6,
        };
      }
      const a = r.not(-6, 6, [0]), b = r.not(-6, 6, [0]), c = -(a + b), [cloud, where] = r.pick([["A cloud of loose marbles", "between two stars"], ["A cloud of dust grains", "near a planet"], ["A swarm of floating drops", "in a falling box"], ["A handful of loose sand", "near a dark star"], ["A swarm of small steel balls", "between a planet and its moon"], ["A cloud of ice crystals", "high above Jupiter"]] as const);
      if (c === 0 || Math.abs(c) > 9) return null;
      const say = (n: number) => (n > 0 ? `stretched by ${n}` : `squeezed by ${-n}`), units = (n: number) => (Math.abs(n) === 1 ? "unit" : "units"), tell = (n: number) => `${capital(say(n))} ${units(n)}`;
      return {
        question: `${cloud} falls freely through empty space ${where}. Along x it's ${say(a)} ${units(a)}, and along y it's ${say(b)}. What happens along z?`,
        right: { text: tell(c), value: c, why: `In empty space the three directions add up to zero: ${num(a)} ${plus(b)} ${plus(c)} = 0.` },
        wrong: [
          { ...miss(-c, "You have the right size. But with this sign, the three wouldn't add up to zero.", "wrong-way", `${num(a)} ${plus(b)} = ${num(a + b)}`), text: tell(-c) },
          { ...miss(0, "The zero is for all three directions together. These two don't cancel, so the third one has to make up for it.", "average-is-all", "The average is zero, so z is zero"), text: "Nothing, the average is zero" },
          { ...miss(a, "The directions don't have to be alike. Only their sum is fixed.", "one-part-only", "The same as along x"), text: tell(a) },
          { ...miss(b, "The directions don't have to be alike. Only their sum is fixed.", "one-part-only", "The same as along y"), text: tell(b) },
          { ...miss(a - b, "You took the difference of the two. But it's the sum of all three that has to be zero.", "wrong-way", `${num(a)} ${plus(-b)} = ${num(a - b)}`), text: tell(a - b) },
        ].filter((w) => w.value !== 0 || w.text.startsWith("Nothing")),
        solution: ["In empty space, stretching and squeezing balance, so the three directions add up to zero. Count stretching as plus and squeezing as minus.", `x and y give ${num(a)} ${plus(b)} = ${num(a + b)}.`, `So z has to give ${num(c)}: ${say(c)} ${units(c)}.`],
        sense: "So the cloud changes its shape but keeps its volume.",
        // A small box: each side changes a little, and the volume must stay what it was.
        proof: () => Math.round(solve((q) => (1 + a * 1e-4) * (1 + b * 1e-4) * (1 + q * 1e-4) - 1, -30, 30) * 10) / 10,
      };
    }
    if (level === 2) {
      if (r.chance(0.6)) {
        const km = r.pick(HEIGHTS.slice(0, 7)), R = km * 1000, g = round(GM_EARTH / R ** 2, 3), s = r.pick([1, 2, 3, 4, 5, 8, 10, 20]), t = r.pick([30, 40, 50, 60, 80, 100]), upright = r.chance(0.6), diff = ((upright ? 2 : 1) * g * s) / R, d = 0.5 * diff * t * t * 1000, what = r.pick(["stones", "marbles", "steel balls", "tools"]);
        if (d < 0.5) return null;
        return {
          question: `A big box falls freely, ${num(km)} km from the center of the Earth, where g is ${num(g)} m/s². Two ${what} float in it at rest, ${s} m apart, ${upright ? "one above the other" : "side by side"}. By how many millimeters have they drifted ${upright ? "apart" : "together"} after ${t} seconds?`,
          right: { value: d, why: `The pulls differ by ${upright ? "2 " : ""}g s/r = ${num(diff, 5)} m/s². In ${t} s that makes ½ × ${num(diff, 5)} × ${t}² = ${num(d / 1000)} m.` },
          wrong: [
            miss(upright ? d / 2 : d * 2, upright ? "You left out a factor of 2. The pull goes as 1/r², and that doubles the difference for things one above the other." : "The factor of 2 is for things one above the other. Side by side it's only g s/r.", upright ? "one-part-only" : "stopped-early", `½ × ${num(upright ? diff / 2 : diff * 2, 5)} × ${t}² = ${num((upright ? d / 2 : d * 2) / 1000)} m`),
            miss(d / t, "The drift goes with the square of the time, because the speed is growing too.", "wrong-power", `½ × ${num(diff, 5)} × ${t} = ${num(d / t / 1000)} m`),
            miss(0.5 * g * t * t * 1000, "That's how far each of them falls. But the box falls along with them, so only the difference between the two pulls counts.", "one-part-only", `½ × ${num(g)} × ${t}² = ${num(0.5 * g * t * t)} m`),
            miss(d / 1000, "That's in meters. The question asks for millimeters.", "lost-power", `½ × ${num(diff, 5)} × ${t}² = ${num(d / 1000)}`),
          ],
          typed: { unit: "mm", hint: `First find the difference between the pulls, ${upright ? "2 g s/r" : "g s/r"}. Then take ½ × this × t², as for any fall from rest.` },
          solution: [`The pulls differ by ${upright ? "2 " : ""}g s/r = ${upright ? "2 × " : ""}${num(g)} × ${s} / ${below(R)} = ${num(diff, 5)} m/s².`, "Seen from the box, that's how much speed they gain relative to each other every second.", `From rest, in ${t} s: ½ × ${num(diff, 5)} × ${num(t * t)} = ${num(d / 1000)} m.`, `That's ${num(d)} mm.`],
          sense: `In the same time the box itself falls ${num((0.5 * g * t * t) / 1000, 2)} km, so you'd have to look very carefully to see the drift.`,
          proof: () => { const one = upright ? { x: 0, y: R + s / 2 } : { x: s / 2, y: R }, two = upright ? { x: 0, y: R - s / 2 } : { x: -s / 2, y: R }, end = (from: { x: number; y: number }) => moving(from, (b) => pullAt(GM_EARTH, b.x, b.y), (b) => b.t > t - 0.005, 0.01), p = end(one), q = end(two); return Math.abs(Math.hypot(p.x - q.x, p.y - q.y) - s) * 1000; },
        };
      }
      {
        const x = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 14, 18]), wide = r.pick([10, 20, 30, 50, 100]), long = r.chance(0.5), value = long ? x / 2 : 2 * x, stuff = r.pick(["loose marbles", "steel balls", "small stones", "frozen drops"]), planet = r.pick(["the Earth", "Mars", "the Moon", "Jupiter", "a dark planet"]);
        return {
          question: `A round cloud of ${stuff}, ${wide} m across, falls freely toward ${planet}. After some time it's ${x} cm ${long ? "longer up and down than before. By how many centimeters is it narrower from left to right?" : "narrower from left to right, and just as much from front to back. By how many centimeters is it longer up and down?"}`,
          right: { value, why: long ? `Two directions share the squeezing, left to right and front to back. Each takes half: ${num(value)} cm.` : `The two sideways directions together have to balance the stretching: ${x} + ${x} = ${num(value)} cm.` },
          wrong: [
            miss(x, long ? "There are two sideways directions, and each one takes only half." : "There are two sideways directions, and the stretching has to make up for both.", "one-part-only", `${x} cm there, ${x} cm here`),
            miss(long ? 2 * x : x / 2, "You used the factor of 2 the wrong way around. The change up and down is always the larger one.", "wrong-way", long ? `2 × ${x} = ${2 * x} cm` : `${x} / 2 = ${num(x / 2)} cm`),
            miss(0, "The three directions together give zero, but each one by itself doesn't.", "average-is-all", "In empty space the average is zero"),
          ],
          typed: { unit: "cm", hint: "Up and down, left and right, front and back: in empty space the three changes add up to zero." },
          solution: ["In empty space the changes along the three directions add up to zero.", "Up and down is one direction. Sideways there are two, and they're alike.", long ? `So ${x} cm more up and down means ${x} / 2 = ${num(value)} cm less in each of the other two.` : `So it must have gained 2 × ${x} = ${num(value)} cm up and down.`],
          sense: "The round cloud turns into an egg standing upright, with the same volume as before.",
          proof: () => { const D = wide * 100, big = 1e-3, k = big / x, volume = (up: number, side: number) => (1 + (up * k) / D) * (1 + (side * k) / D) ** 2 - 1; return long ? solve((q) => -volume(x, -q), 0, 10 * x) : solve((q) => volume(q, -x), 0, 10 * x); },
        };
      }
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [one, two, m, n] = r.pick([["Moon A", "Moon B", 0, 0], ["Moon A", "Moon B", 0, 0], ["Moon A", "Moon B", 0, 0], ["the Moon", "the Sun", 2.7e7, 389], ["the Moon", "Jupiter", 25800, 1530], ["the Moon", "Venus", 66.3, 100]] as const), real = m > 0, k = real ? m : r.pick([2, 3, 4, 5, 8, 10, 16, 20, 27, 40]), far = real ? n : r.pick([2, 3, 4, 5]), value = k / far ** 3;
      const story = real ? `${capital(two)} has ${num(k)} times the mass of ${one} and ${two === "the Sun" ? "is " : "even at its nearest it's "}${num(far)} times as far from us.` : `A planet has two moons. ${two} has ${k} times the mass of ${one} and is ${far} times as far away.`;
      if (value === 1) return null;
      return {
        question: `${story} How large are the tides that ${two} makes${real && two !== "the Sun" ? " then" : ""}, compared with those of ${one}? (Tides are what's left over when a whole planet falls.)`,
        right: { value, why: `The leftover goes with M/r³: ${num(k)} / ${num(far)}³ = ${num(value)}.` },
        wrong: [
          miss(k / far ** 2, "That compares the pulls themselves. Tides come from how the pull differs across the planet, and that brings one more r into the bottom of the fraction.", "wrong-power", `${num(k)} / ${num(far)}² = ${num(k / far ** 2)}`),
          miss(k / far, "The leftover drops much faster than that. Twice as far away, only an eighth is left.", "wrong-power", `${num(k)} / ${num(far)} = ${num(k / far)}`),
          miss(k, "The distance matters too, and it matters a lot.", "one-part-only", `${num(k)} times the mass, ${num(k)} times the tides`),
          miss(far ** 3 / k, "The fraction is upside down. More mass has to make larger tides, and more distance smaller ones.", "upside-down", `${num(far)}³ / ${num(k)} = ${num(far ** 3 / k)}`),
        ],
        typed: { unit: "times", hint: "The leftover is 2 g s/r, and g itself is G M/r². Which power of r does that make in all?" },
        solution: ["Between two points a distance s apart, the leftover is 2 g s/r.", "With g = G M/r² that's 2 G M s/r³. The size of the planet, s, is the same for both.", `The mass gives a factor of ${num(k)}, and the distance a factor of 1/${num(far)}³ = ${num(1 / far ** 3)}.`, `Together: ${num(k)} / ${below(far ** 3, 5)} = ${num(value)}.`],
        sense: real ? (two === "the Sun" ? "That's why the Moon matters more for the tides, though the Sun pulls on us far harder." : "So nobody has to worry about high tides when that planet comes near.") : value > 1 ? `Here the mass wins over the distance.` : "Here the distance wins over the mass.",
        proof: () => apart(k, far * 1000, 1, true) / apart(1, 1000, 1, true),
      };
    }
    if (kind === 1) {
      const [body, suns] = r.pick([["a black hole", r.pick([3, 5, 8, 10, 20, 30])], ["a neutron star", 1.4], ["a neutron star", 2], ["a white dwarf", r.pick([0.6, 1])]] as const), km = body === "a white dwarf" ? r.pick([10000, 11000, 12000]) : r.pick([1000, 2000, 3000, 4000, 5000, 6000, 8000]), R = km * 1000, s = r.pick([1.6, 1.7, 1.8, 2]), who = r.pick(PEOPLE), g = (GM_SUN * suns) / R ** 2, value = (2 * g * s) / R, G = round(g, 3), out = (2 * G * s) / R, waist = out / 8 / 9.8;
      if (value < 0.2) return null;
      return {
        question: `${who}, ${num(s)} m tall, falls feet first toward ${body}. At ${num(km)} km from its center, the pull on each kilogram is ${num(G)} m/s². How much harder are the feet pulled than the head, in m/s²?`,
        right: { value: out, why: `2 g s/r = 2 × ${below(G)} × ${num(s)} / ${below(R)} = ${num(out)} m/s².` },
        wrong: [
          miss(out / 2, "You left out the 2. The pull goes as 1/r², so it changes by twice the fraction s/r.", "one-part-only", `${num(G)} × ${num(s)} / ${below(R)} = ${num(out / 2)} m/s²`),
          miss(G, "That's the whole pull. The body falls along with it and doesn't feel it. You only feel the difference between head and feet.", "floats-no-gravity", `The pull is ${num(G)} m/s²`),
          miss(out * 1000, "You put in the distance in kilometers.", "lost-power", `2 × ${num(G)} × ${num(s)} / ${num(km)} = ${num(out * 1000)}`),
          miss(0, "Falling hides the pull, but it can't hide how the pull differs between two places.", "average-is-all", "In free fall you feel nothing"),
        ],
        typed: { unit: "m/s²", hint: "What fraction of the distance r is the body's length? The pull changes by twice this fraction." },
        solution: [`From head to feet, r changes by the fraction s/r = ${num(s)} / ${below(R)} = ${num(s / R, 5)}.`, "The pull goes as 1/r², so it changes by twice this fraction.", `2 × ${num(s / R, 5)} × ${num(G)} = ${num(out)} m/s².`],
        // A body stretched evenly from its middle: the pull at the waist is an eighth of its mass times the difference between the two ends.
        sense: waist > 5 ? `The body gets stretched, and the waist has to hold about ${num(waist, 2)} times its weight on the Earth. ${waist > 15 ? "Nobody could live through that." : "Nobody could stand that for long."}` : waist > 0.95 ? `The body gets stretched, and the waist has to hold about ${num(waist, 2) === "1" ? "as much as" : `${num(waist, 2)} times`} its weight on the Earth. That would hurt, and closer in it grows as 1/r³.` : `The body gets stretched, but the waist only has to hold about ${num(waist, 2)} of its weight on the Earth. ${waist < 0.5 ? "That's less than when you hang from a bar by your hands." : "You'd feel it clearly."} Closer in it grows as 1/r³.`,
        proof: () => apart(GM_SUN * suns, R, s, true),
      };
    }
    const [x, y] = [r.not(-6, 6, [0]), r.not(-6, 6, [0])], empty = r.chance(0.5), z = empty ? -(x + y) : -(x + y) - r.pick([2, 3, 4, 5, 6]), sum = x + y + z;
    if (z === 0 || Math.abs(z) > 14) return null;
    const probe = r.pick(["A probe lets a cloud of tiny steel balls fall freely", "Explorers watch a cloud of loose dust that falls freely", "A robot releases a handful of marbles and watches them fall freely", "Astronauts scatter fine sand and watch it fall freely"]), list = (n: number) => (n > 0 ? `+${n}` : num(n));
    return {
      question: `${probe} somewhere in deep space. Along three directions at right angles they find ${list(x)}, ${list(y)} and ${list(z)} units, with stretching as plus and squeezing as minus. What do these numbers say about the place?`,
      right: empty ? { text: "It's empty, but curved all the same", value: "empty-curved", why: `${num(x)} ${plus(y)} ${plus(z)} = 0. So the average is zero, as in empty space, but the separate directions aren't.` } : { text: "There's matter inside the cloud", value: "matter", why: `${num(x)} ${plus(y)} ${plus(z)} = ${num(sum)}. In empty space it would be zero. If a cloud shrinks, there's matter in it.` },
      wrong: [
        { text: "It's empty, and nothing is curved there", value: "flat", why: empty ? "The sum is zero, but the three numbers aren't. In flat space-time every single one would be zero." : `The numbers don't even add up to zero, and in flat space-time every single one would be zero.`, mistake: "average-is-all", work: [empty ? "The sum is zero, so there's nothing there" : "The numbers are small"] },
        empty ? { text: "There's matter inside the cloud", value: "matter", why: "Then the cloud would shrink, and the sum would be below zero. Here it's exactly zero.", mistake: "wrong-way", work: ["Something moves, so there must be matter"] } : { text: "It's empty, but curved all the same", value: "empty-curved", why: `For an empty place, the three would have to add up to zero. They give ${num(sum)}.`, mistake: "one-part-only", work: ["There's both stretching and squeezing"] },
        { text: "The measurements must be wrong", value: "wrong", why: "Nothing about them is impossible. In curved space-time you do get stretching in one direction and squeezing in another.", mistake: "flat-rule", work: ["All directions should be alike"] },
      ],
      solution: [`Add up the three directions: ${num(x)} ${plus(y)} ${plus(z)} = ${num(sum)}.`, empty ? "It's zero on average, and that's the sign of an empty place." : "That's below zero, so the cloud as a whole shrinks. In an empty place the sum is zero, so there has to be matter in the cloud.", empty ? "But the separate numbers aren't zero. So there is curvature, made by some mass farther away." : "How much the volume shrinks tells you how much matter there is."],
      sense: "It's the same as with the extra radius. The average depends on the matter right there, and the rest can come from far away.",
      proof: () => { const v = (1 + x * 1e-5) * (1 + y * 1e-5) * (1 + z * 1e-5) - 1; return Math.abs(v) < 1e-7 ? "empty-curved" : "matter"; },
    };
  },
};

const DAY = 86400, YEAR = 3.16e7;
/**
 * The two clocks in a rocket, by following the flashes themselves. The front sends two of them, `tick` apart, and the back comes to meet them.
 * This is done with a slower light, so that the effect is large enough for the computer to see, and then carried over to the real one: it goes with 1/c².
 */
const byRocket = (gain: number, H: number) => {
  const slow = Math.sqrt(gain * H * 2e3), tick = H / slow;
  const meets = (sent: number) => solve((t) => (gain * t * t) / 2 - (H + (gain * sent * sent) / 2 - slow * (t - sent)), sent, sent + (2 * H) / slow);
  const between = meets(tick) - meets(0);
  return ((tick - between) / between) * (slow * slow) / C2;
};
/** The share when gravity gets weaker on the way: what the climb costs each kilogram, in many small steps, divided by c². */
const byClimb = (gm: number, from: number, to: number) => area((q) => gm / (q * q), from, to, 20000) / C2;
/** What height and speed do to a clock on a circle around the Earth, in microseconds a day. */
const byHeight = (at: number) => ((GM_EARTH * (1 / 6.371e6 - 1 / at)) / C2) * DAY * 1e6;
const bySpeed = (at: number) => (GM_EARTH / at / 2 / C2) * DAY * 1e6;
const PLACES = [["La Paz in Bolivia", 3600], ["Lhasa in Tibet", 3650], ["Denver", 1600], ["Mexico City", 2240], ["Addis Ababa", 2350], ["a mountain hut", 2500], ["a mountain hut", 2900], ["an observatory on a mountain", 4200], ["an observatory on a mountain", 5000], ["Nairobi", 1800], ["Kathmandu", 1400]] as const;
const PER = "Take g = 10 m/s² and c² = 9 × 10¹⁶.";

const clockUpstairs: Idea = {
  id: "clock-upstairs", name: "Clocks at different heights",
  spot: "Two clocks, two people or two atoms are at different heights, or light climbs from one place to another, and you're asked how far they get out of step.",
  teach: [
    "Somebody on a high tower claps once a second, for hours. You stand at the bottom and count the claps with your own watch. No clap can get lost on the way, and none can be added. So if you count 1,001 claps in 1,000 of your seconds, there's only one explanation: your seconds are longer than the ones up there. That's what we mean when we say that time runs differently.",
    "Why should that happen? A stone thrown upward pays for the climb by slowing down. Light can't slow down, so it pays with its frequency: fewer crests arrive each second. Climbing by H costs each kilogram g H, and a kilogram as a whole is worth c². So the fraction the light loses is g H/c².",
    "For one meter that's 10 / (9 × 10¹⁶), about one part in 10¹⁶. For a kilometer it's 10⁻¹³. A day has 86,400 seconds, so a clock 1 km up gains about 10 billionths of a second a day.",
    "Speed works the other way, because a moving clock loses the fraction v²/(2 c²). A satellite has both effects, so subtract one from the other. And far from the ground, where g gets weaker, use G M/R − G M/r instead of g H.",
  ],
  see: {
    demo: { plot: "gravclock" },
    guess: "A clock 20 thousand km up gains 46 microseconds a day. How much would one at 10 thousand km gain: half as much, less than half, or more than half?",
    saw: "At 10 thousand km it's 37, far more than half. The first 6 thousand km already give 30, because gravity is still strong there. Even infinitely far away it would only be 60, so you get half of everything there is to gain below that height.",
  },
  plan: [
    "How far apart are they in height? Only the difference H counts.",
    "The fraction is g H/c². Higher runs faster.",
    "Is one of them moving? Then it loses the fraction v²/(2 c²), so subtract that.",
    "Multiply the fraction by the time, in seconds.",
    "Only then change to microseconds (10⁻⁶ s) or nanoseconds (10⁻⁹ s).",
  ],
  say: {
    ask: "Isn't it only the clock that ticks wrong up there? Why should time itself run faster?",
    points: ["Light, atoms, hearts and clocks all change by the same fraction", "When light climbs, fewer crests arrive each second, and none get lost on the way", "If only some clocks followed, you could tell in a closed box how high up you are", "So there's nothing left that keeps the old time"],
    model: "Every kind of clock shows the same thing: atoms, quartz, radioactive stones, and even a heart. If only one kind changed, I could compare it with another in a closed room and find out how high up I am. But no experiment in a small box can tell me that. You can see it from outside too, because fewer crests of light arrive upstairs each second, although none get lost. If everything that ticks changes by the same amount, there's nothing left that you could call the true time.",
  },
  step: "The clock upstairs",
  before: { lesson: "special-relativity", what: "why a moving clock runs slow, and by how much" },
  make: (r, level): Made | null => {
    if (level === 1) {
      if (r.chance(0.6)) {
        const low = r.pick([200, 300, 400, 500, 600, 800]), [place, high] = r.pick(PLACES), H = high - low, [span, T, long] = r.pick([["a day", DAY, "86,400 s"], ["a week", 7 * DAY, "604,800 s"], ["a month", 2.59e6, "2.59 × 10⁶ s"]] as const), share = (10 * H) / C2, value = share * T * 1e9;
        return {
          question: `One atomic clock stands in a valley at ${low} m, and another just like it stands in ${place} at ${num(high)} m. How many nanoseconds does the higher one gain on the lower one in ${span} (${long})? ${PER}`,
          right: { value, why: `They're ${num(H)} m apart in height. The fraction is 10 × ${num(H)} / (9 × 10¹⁶) = ${num(share, 5)}. Multiplied by ${long}, that's ${num(share * T)} s, or ${num(value)} nanoseconds.` },
          wrong: [
            miss((10 * high * T * 1e9) / C2, `${num(high)} m is the height above sea level. The lower clock is above sea level too, and only the difference counts.`, "one-part-only", `10 × ${num(high)} / (9 × 10¹⁶) = ${num((10 * high) / C2, 5)}`),
            miss(value / 1000, "That's in microseconds. A nanosecond is a billionth of a second, 10⁻⁹ s.", "lost-power", `${num(share * T)} s = ${num(value / 1000)} microseconds`),
            miss((10 * (high + low) * T * 1e9) / C2, "You added the two heights. Both are measured from sea level, so what separates the clocks is the difference.", "wrong-way", `${num(high)} + ${low} = ${num(high + low)} m`),
          ],
          typed: { unit: "ns", hint: "The fraction is g H/c², where H is the difference in height. A nanosecond is 10⁻⁹ s." },
          solution: [`The difference in height is H = ${num(high)} − ${low} = ${num(H)} m.`, `The fraction is g H/c² = 10 × ${num(H)} / (9 × 10¹⁶) = ${num(share, 5)}.`, `In ${span}: ${num(share, 5)} × ${long.replace(" s", "")} = ${num(share * T)} s.`, `That's ${num(value)} billionths of a second.`],
          sense: "Today's best clocks show a difference like this within minutes, but in daily life nobody would ever notice.",
          proof: () => byRocket(10, H) * T * 1e9,
        };
      }
      {
        const high = r.int(16, 60) * 500, at = (high + 6371) * 1000, gain = round(byHeight(at), 3), loss = round(bySpeed(at), 3), value = gain - loss, what = r.pick(["A navigation satellite", "A satellite that measures radiation in space", "A satellite for telephone calls", "A research satellite"]), days = r.pick([1, 1, 2, 5, 10]);
        return {
          question: `${what} circles ${num(high)} km above the ground. Because of its height, its clock gains ${num(gain)} microseconds a day. Because of its speed, it loses ${num(loss)}. How far ahead is it after ${days === 1 ? "one day" : `${days} days`}, in microseconds?`,
          right: { value: value * days, why: `Height and speed work against each other: ${num(gain)} − ${num(loss)} = ${num(value)} a day${days === 1 ? "." : `, and ${days} × ${num(value)} = ${num(value * days)}.`}` },
          wrong: [
            miss((gain + loss) * days, "You added them. But height makes the clock run fast, and speed makes it run slow.", "wrong-way", `${num(gain)} + ${num(loss)} = ${num(gain + loss)}`),
            miss(gain * days, "That's from the height alone. The satellite is also moving, and that costs it something.", "one-part-only", `Only the ${num(gain)} count`),
            ...(days > 1 ? [miss(value, `That's for one day. The question asks for ${days}.`, "stopped-early", `${num(gain)} − ${num(loss)} = ${num(value)}`)] : [miss(loss, "That's only what the speed costs.", "one-part-only", `Only the ${num(loss)} count`)]),
          ],
          typed: { unit: "µs", hint: "Which of the two makes the clock run fast, and which makes it run slow?" },
          solution: [`Height: up there time runs faster, so the clock gains, +${num(gain)} microseconds a day.`, `Speed: a moving clock runs slow, −${num(loss)} microseconds a day.`, `Together: ${num(gain)} − ${num(loss)} = ${num(value)} a day.`, ...(days > 1 ? [`In ${days} days: ${days} × ${num(value)} = ${num(value * days)}.`] : [])],
          sense: `Light goes ${num(value * days * 0.3, 2)} km in that time, so the clocks have to be adjusted before launch.`,
          proof: () => { const [r1, end] = [6.371e6, at], v = solve((q) => (q * q) / end - GM_EARTH / end ** 2, 0, 1e4), c = 3e6, rate = Math.sqrt(1 - (v / c) ** 2) - 1; return days * DAY * 1e6 * (byClimb(GM_EARTH, r1, end) + (rate * c * c) / C2); },
        };
      }
    }
    if (level === 2) {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [place, high] = r.pick(PLACES), years = r.pick(place.startsWith("a") ? [1, 2, 5, 10, 20] : [1, 5, 10, 20, 30, 50, 70, 80]), [a, b] = r.some(PEOPLE, 2), share = (10 * high) / C2, value = share * years * YEAR * 1e6;
        return {
          question: `${a} and ${b} are twins. ${a} spends ${many(years, "year")} at ${num(high)} m, in ${place}, and ${b} spends the same time at sea level. By how many microseconds is ${a} older afterward? ${PER} A year has 3.16 × 10⁷ s.`,
          right: { value, why: `The fraction is ${num(share, 5)}. Multiplied by ${num(years * YEAR)} s, that's ${num(share * years * YEAR, 5)} s, or ${num(value)} microseconds.` },
          wrong: [
            ...(years > 1 ? [miss(value / years, `That's the gain for one year. It adds up over ${years} years.`, "one-part-only", `${num(share, 5)} × 3.16 × 10⁷ = ${num(value / years / 1e6)} s`)] : []),
            miss(value * 1000, "You slipped when you changed seconds to microseconds. One microsecond is 10⁻⁶ s.", "lost-power", `${num(value / 1e6)} s written as ${num(value * 1000)}`),
            miss(value / 2, "There's no ½ in g H/c². It goes with the speed, v²/(2 c²).", "stopped-early", `½ × ${num(value, 4)} = ${num(value / 2)}`),
            miss(value / 10, "You left out the g.", "one-part-only", `${num(high)} / (9 × 10¹⁶) = ${num(high / C2)}`),
          ],
          typed: { unit: "µs", hint: `The fraction is g H/c². Multiply it by the seconds in ${many(years, "year")}, and then by a million.` },
          solution: [`The fraction is g H/c² = 10 × ${num(high)} / (9 × 10¹⁶) = ${num(share, 5)}.`, `${years === 1 ? "One year has" : `${years} years have`} ${num(years * YEAR)} seconds.`, `${num(share, 5)} × ${num(years * YEAR)} = ${num(share * years * YEAR, 5)} s.`, `A microsecond is 10⁻⁶ s, so that's ${num(value)} microseconds.`],
          sense: "A blink takes about 200,000 microseconds, so nobody has to move to the coast to stay young.",
          proof: () => byRocket(10, high) * years * YEAR * 1e6,
        };
      }
      if (kind === 1) {
        const H = r.pick([150, 300, 450, 600, 900, 1200, 1500, 1800, 2100, 2700, 3000, 3600, 4500]), gain = round(((10 * H) / C2) * DAY * 1e9, 3), value = (gain * 1e-9 * C2) / (10 * DAY), what = r.pick(["A clock on a mountain", "A clock in a balloon that hovers in one place", ...(H <= 2100 ? ["A clock in a mountain village", "A clock at the top of a cable car"] : [])]);
        return {
          question: `${what} gains ${num(gain)} nanoseconds a day on an identical clock in the valley. How many meters higher is it? ${PER} A day has 86,400 s.`,
          right: { value, why: `The fraction is ${num(gain)} × 10⁻⁹ / 86,400 = ${num((gain * 1e-9) / DAY, 5)}. So H = fraction × c²/g = ${num(value)} m.` },
          wrong: [
            miss(value * 10, "You left out the g. The fraction is g H/c², so H = fraction × c²/g.", "one-part-only", `${num((gain * 1e-9) / DAY, 5)} × 9 × 10¹⁶ = ${num(value * 10)} m`),
            miss(value * 2, "There's no ½ in g H/c². It goes with the speed.", "stopped-early", `2 × ${num(value)} = ${num(value * 2)} m`),
            miss(value * 24, "The clock gains this much in a whole day of 86,400 s, not in an hour.", "lost-power", `${num(gain)} × 10⁻⁹ / 3,600 = ${num((gain * 1e-9) / 3600, 5)}`, `H = ${num(value * 24)} m`),
          ],
          typed: { unit: "m", hint: "First find the fraction: the gain in seconds divided by the seconds in a day. That's g H/c²." },
          solution: [`The gain is ${num(gain)} × 10⁻⁹ s in 86,400 s. As a fraction that's ${num((gain * 1e-9) / DAY, 5)}.`, "This fraction is g H/c², so H = fraction × c²/g.", `H = ${num((gain * 1e-9) / DAY, 5)} × 9 × 10¹⁶ / 10 = ${num(value)} m.`],
          sense: "Surveyors have started to use this. Two good clocks joined by a glass fiber tell you the difference in height.",
          proof: () => solve((h) => byRocket(10, h) * DAY * 1e9 - gain, 10, 20000),
        };
      }
      {
        const [light, f] = r.pick([["Gamma rays from iron", 3.48e18], ["Blue light", 6.5e14], ["Red light", 4.5e14], ["Light from a laser clock", 4.29e14], ["X-rays", 2e18], ["Violet light", 7.5e14]] as const), H = r.pick([10, 20, 22.5, 30, 40, 60, 100, 150, 300]), up = r.chance(0.6), share = (10 * H) / C2, value = share * f, several = !light.includes("ight");
        if (value < 0.01) return null;
        return {
          question: `${light} with a frequency of ${num(f)} waves a second ${several ? "are" : "is"} sent ${up ? "from the bottom of a tower to the top" : "from the top of a tower to the bottom"}, ${num(H)} m ${up ? "higher" : "lower"}. When ${several ? "they arrive" : "it arrives"}, the frequency is ${up ? "lower" : "higher"} than at the start. By how many waves a second? ${PER}`,
          right: { value, why: `The fraction is g H/c² = ${num(share, 5)}, and ${num(share, 5)} × ${num(f)} = ${num(value)} waves a second.` },
          wrong: [
            miss(value / 10, "You left out the g in the fraction.", "one-part-only", `${num(H)} / (9 × 10¹⁶) × ${num(f)} = ${num(value / 10)}`),
            miss(value * 3e8, "You divided by c. The fraction has c² in the bottom.", "wrong-power", `10 × ${num(H)} / (3 × 10⁸) × ${num(f)} = ${num(value * 3e8)}`),
            miss(value / 2, "There's no ½ here. It goes with the speed, v²/(2 c²).", "stopped-early", `½ × ${num(value, 4)} = ${num(value / 2)}`),
          ],
          typed: { unit: "waves a second", hint: "By what fraction does the frequency change? Then take that fraction of the frequency." },
          solution: [`Light that ${up ? "climbs loses" : "goes down gains"} the fraction g H/c² of its energy, and its frequency goes with its energy.`, `The fraction is 10 × ${num(H)} / (9 × 10¹⁶) = ${num(share, 5)}.`, `${num(share, 5)} × ${num(f)} = ${num(value)} waves a second ${up ? "fewer" : "more"}.`],
          sense: H === 22.5 ? "This is the tower that Pound and Rebka used in 1960. Only certain iron nuclei are fussy enough about frequency to notice such a small change." : "Out of so many waves, that's next to nothing. To notice it you need atoms or nuclei that absorb light only at one very exact frequency.",
          proof: () => byRocket(10, H) * f,
        };
      }
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [star, suns, km] = r.pick([["The white dwarf Sirius B", 1.02, 5850], ["A white dwarf", 0.6, 8900], ["A white dwarf", 0.8, 7100], ["A white dwarf", 1.1, 5100], ["A white dwarf", 0.5, 9800], ["The Sun", 1, 696000], ["A red dwarf star", 0.2, 150000], ["A red dwarf star", 0.4, 260000], ["A blue star", 8, 2900000]] as const), wave = r.pick([400, 486, 500, 589, 600, 656]), share = (GM_SUN * suns) / (km * 1000) / C2, value = share * wave, gm = GM_SUN * suns;
      return {
        question: `${star} has ${suns === 1 ? "1 time" : `${num(suns)} times`} the mass of the Sun and a radius of ${num(km)} km. Light leaves its surface with a wavelength of ${wave} nm and climbs all the way out to us. How many nm longer is its wavelength when it arrives? (For the Sun G M = 1.327 × 10²⁰ m³/s², and c² = 9 × 10¹⁶.)`.replace("has 1 time the mass of the Sun and", "has"),
        right: { value, why: `The fraction is G M/(R c²) = ${num(share, 4)}, and that fraction of ${wave} nm is ${num(value)} nm.` },
        wrong: [
          miss(value * 1000, "You put in the radius in kilometers. It has to be in meters, like everything in G M.", "lost-power", `G M / (${num(km)} × 9 × 10¹⁶) = ${num(share * 1000, 4)}`, `${num(share * 1000, 4)} × ${wave} = ${num(value * 1000)}`),
          miss(value / 2, "There's no ½ here. The climb costs each kilogram the whole G M/R.", "stopped-early", `½ × ${num(share, 4)} × ${wave} = ${num(value / 2)}`),
          miss(wave * (1 + share), "That's the whole wavelength on arrival. The question asks how much longer it got.", "stopped-early", `${wave} + ${num(value)} = ${num(wave * (1 + share), 6)}`),
        ],
        typed: { unit: "nm", hint: "Climbing all the way out costs G M/R for each kilogram. That takes the place of g H." },
        solution: [`On such a long climb g doesn't stay the same. Getting all the way out costs G M/R for each kilogram: ${num(gm, 5)} / ${below(km * 1000)} = ${num(gm / (km * 1000), 5)}.`, `Divide by c² to get the fraction: ${num(gm / (km * 1000), 5)} / (9 × 10¹⁶) = ${num(share, 4)}.`, "The light arrives with a lower frequency, so its wavelength is longer by this fraction.", `${num(share, 4)} × ${wave} = ${num(value)} nm.`],
        sense: share > 1e-5 ? "It's a small shift toward red, but big enough to measure in the light of the star." : "That's a few parts in a million. The moving gases in the star shift its light by about as much, so it's hard to see.",
        proof: () => { const R = km * 1000; let sum = 0; for (let from = R; from < 1e6 * R; from *= 2) sum += byClimb(gm, from, 2 * from); return sum * wave; },
      };
    }
    if (kind === 1) {
      const km = r.pick([12000, 14000, 16000, 18000, 20000, 24000, 26600, 29600, 32000, 42200]), R = 6.4e6, up = (4e14 * (1 / R - 1 / (km * 1000))) / C2, speed = 4e14 / (km * 1000) / 2 / C2, value = (up - speed) * DAY * 1e6;
      return {
        question: `A satellite circles the Earth at ${num(km)} km from its center. How many microseconds does its clock gain in a day on a clock on the ground, with height and speed together? (G M = 4 × 10¹⁴ m³/s², R = 6,400 km, c² = 9 × 10¹⁶, a day has 86,400 s. Ignore the turning of the Earth.)`,
        right: { value, why: `Height adds (G M/R − G M/r)/c² = ${num(up, 5)}. Speed costs v²/(2 c²) = G M/(2 r c²) = ${num(speed, 5)}. The difference times 86,400 s is ${num(value)} microseconds.` },
        wrong: [
          miss(up * DAY * 1e6, "That's from the height alone. The satellite moves too, and that slows its clock.", "one-part-only", `${num(up, 5)} × 86,400 s = ${num(up * DAY * 1e6)} microseconds`),
          miss((up + speed) * DAY * 1e6, "You added the two. Speed makes the clock run slow, so you have to subtract it.", "wrong-way", `${num(up, 5)} + ${num(speed, 5)} = ${num(up + speed)}`),
          miss((up - 2 * speed) * DAY * 1e6, "You left out the ½ in v²/(2 c²).", "one-part-only", `v²/c² = ${num(2 * speed, 5)}`, `${num(up, 5)} ${plus(-2 * speed, 5)} = ${num(up - 2 * speed)}`),
          miss(((9.8 * (km * 1000 - R)) / C2 - speed) * DAY * 1e6, "You used g H all the way up, as if gravity didn't get weaker.", "wrong-power", `9.8 × ${num(km * 1000 - R)} / (9 × 10¹⁶) = ${num((9.8 * (km * 1000 - R)) / C2, 4)}`),
        ].filter((w) => w.value > 0),
        typed: { unit: "µs", hint: "There are two parts. The climb costs G M/R − G M/r for each kilogram, and in a circular orbit v² = G M/r." },
        solution: [`Height: G M/R = ${num(4e14 / R)} and G M/r = ${num(4e14 / (km * 1000), 5)}. The difference divided by c² is ${num(up, 5)}.`, `Speed: in a circular orbit v² = G M/r = ${num(4e14 / (km * 1000), 5)}, so v²/(2 c²) = ${num(speed, 5)}.`, `Gain minus loss: ${num(up, 5)} − ${num(speed, 5)} = ${num(up - speed)}.`, `Multiplied by 86,400 s, that's ${num(value / 1e6)} s, or ${num(value)} microseconds.`],
        sense: km > 25000 && km < 27000 ? "This is where navigation satellites fly. Their clocks are built to tick slow by just this much." : "The navigation satellites, at 26,600 km, gain 38 or 39 microseconds a day.",
        proof: () => { const rr = km * 1000, v = solve((q) => (q * q) / rr - 4e14 / rr ** 2, 0, 1e4), c = 3e6; return DAY * 1e6 * (byClimb(4e14, R, rr) + ((Math.sqrt(1 - (v / c) ** 2) - 1) * c * c) / C2); },
      };
    }
    const [planet, g, km] = r.pick([["the Earth", 9.8, 6371], ["Mars", 3.7, 3390], ["Venus", 8.9, 6052], ["Mercury", 3.7, 2440], ["the Moon", 1.6, 1737], ["Titan", 1.35, 2575], ["Ganymede", 1.43, 2634], ["Io", 1.8, 1822], ["a large rocky planet", 14, 9000], ["a large rocky planet", 12, 8000]] as const), age = r.pick([4.5, 4.5, 4, 3, 2, 1]), share = (g * km * 1000) / 2 / C2, years = share * age * 1e9, days = years < 1.5, value = days ? years * 365 : years, unit = days ? "days" : "years";
    return {
      question: `Suppose ${planet} were filled evenly with matter. Its radius is ${num(km)} km, and at the surface g is ${num(g)} m/s². By how many ${unit} has the center fallen behind the surface in ${num(age)} billion years? (Inside a ball like this, the pull grows evenly from zero at the center. Take c² = 9 × 10¹⁶${days ? ", and 365 days for a year" : ""}.)`,
      right: { value, why: `On the way down, the pull is g/2 on average. The fraction is ½ g R/c² = ${num(share, 5)}, and that fraction of ${num(age)} billion years is ${num(years)} years${days ? `, or ${num(value)} days` : ""}.` },
      wrong: [
        miss(2 * value, "You used the surface value of g all the way down. The pull gets weaker inside, and on average it's half of that.", "one-part-only", `g R/c² = ${num(2 * share, 5)}`),
        miss(value / 1000, "You put in the radius in kilometers. It has to be in meters, because g is in m/s².", "lost-power", `${num(g / 2)} × ${num(km)} / (9 × 10¹⁶) = ${num(share / 1000, 5)}`, `That makes ${num(value / 1000)} ${unit}`),
        ...(days ? [miss(years, "That's in years. The question asks for days.", "lost-power", `${num(share, 5)} × ${num(age * 1e9)} = ${num(years)} years`)] : []),
        miss(value / 2, "If a pull grows evenly from zero, its average is one half of the last value, not a quarter.", "wrong-power", `¼ g R/c² = ${num(share / 2, 5)}`),
      ],
      typed: { unit, hint: "You need the sum of g dH on the way down. If the pull falls evenly from g to zero, what's its average?" },
      solution: ["The fraction is what the climb from the center to the surface costs each kilogram, divided by c².", `Inside, the pull drops evenly from ${num(g)} to 0, so on average it's ${num(g / 2)} m/s² over ${num(km * 1000)} m.`, `The fraction is ${num(g / 2)} × ${num(km * 1000)} / (9 × 10¹⁶) = ${num(share, 5)}.`, `${num(share, 5)} × ${num(age * 1e9)} years = ${num(years)} years${days ? ` = ${num(value)} days` : ""}.`],
      sense: planet === "the Earth" ? "The real Earth has a heavy core, so the pull stays strong much farther down. That makes it about two and a half years." : "The deeper clock runs slow, as always. With a heavy core, the difference would be larger.",
      proof: () => { const R = km * 1000; return (area((q) => (g * q) / R, 0, R, 500) / C2) * age * 1e9 * (days ? 365 : 1); },
    };
  },
};

/** What a ball thrown to height h and back in the time t collects, added up in many short moments along its real path, in m²/s² × s. */
const collected = (h: number, t: number, g: number, strips = 800) => {
  const high = (s: number) => (4 * h * s * (t - s)) / (t * t);
  return area((s) => { const v = (high(s + 1e-6) - high(s - 1e-6)) / 2e-6; return g * high(s) - (v * v) / 2; }, 0, t, strips);
};
/** The best height, found by trying: where a bit higher and a bit lower bring the same. */
const bestHeight = (t: number, g: number) => solve((h) => -slope((q) => collected(q, t, g, 300), h, 1e-3 * h), 1e-3 * g * t * t, g * t * t);
/** How the rate of a clock differs from one at rest below, from the exact root. Done with a slower light and carried over, as for the rocket. */
const exactShare = (climb: number, v: number) => { const c = 1e3 * Math.sqrt(Math.abs(climb) + v * v); return ((Math.sqrt(1 + (2 * climb) / (c * c) - (v * v) / (c * c)) - 1) * c * c) / C2; };
const WORLDS = [["the Earth", 10], ["the Moon", 1.6], ["Mars", 3.7], ["Venus", 8.9], ["Titan", 1.35], ["Mercury", 3.7], ["Io", 1.8]] as const;
const THROWN = [["ball", 0.5], ["stone", 0.3], ["apple", 0.2], ["tennis ball", 0.06], ["wooden ball", 0.4], ["steel ball", 2]] as const;

const ownTime: Idea = {
  id: "own-time", name: "The path of most proper time",
  spot: "Something is thrown or flies along, and its own clock is compared with one that stays below. Or you're asked for the best height for a throw.",
  teach: [
    "Imagine a job on a hillside where they pay you more per minute the higher up you stand. But hurrying costs you, and the cost goes with the square of your speed: twice as fast, four times the price. You have exactly 2 seconds, and at the end you have to be back where you began. How high do you go?",
    "If you don't go up at all, you earn nothing. If you go very high the pay is good, but the rush eats up more than you earn. So the best height is somewhere in between. And the best plan is to leave quickly, slow down, spend a while near the top where the pay is good, and come back the same way. That's exactly how a thrown ball moves.",
    "In numbers, at a height h the ball's clock gains g h every second, and at a speed v it loses ½ v², both divided by c². For a throw of 2 seconds with g = 10, it collects 6.0 on average if it goes 1 m high, 16.7 if it goes 5 m high, and nothing anymore if it goes 10 m high.",
    "The best height is g t²/8. A real ball goes there without knowing any of this. All it takes is to leave it alone.",
  ],
  see: {
    demo: { plot: "ownclock" },
    guess: "For a throw of 2 seconds the best height is 4.9 m. Set the time to 1 second. Will the best height be half as large, or less? Then set it to 3 seconds, and move your throw until your number matches the largest possible one.",
    saw: "For 1 second it's 1.2 m, a quarter, and for 3 seconds it's 11.0 m. So the best height goes with the square of the time, just like a fall. And near the top the curve is flat. With 3 seconds, a throw one meter too high or too low loses less than one percent. That flatness is what the principle of least action uses.",
  },
  plan: [
    "What does it gain from its height? The fraction g h/c² in every second.",
    "What does it lose from its speed? The fraction v²/(2 c²).",
    "Subtract the loss from the gain. If both change on the way, use their averages over the trip.",
    "For the best throw, h = g t²/8, where t is the whole time until the catch.",
    "Check with Newton: from the top it falls for t/2.",
  ],
  say: {
    ask: "If clocks run even faster higher up, why doesn't a ball that wants to collect time fly much higher?",
    points: ["It has to be back at a fixed moment", "To go higher, it has to move faster", "Speed slows its clock, with the square of the speed", "In between there's a best height, and that's where a real ball goes"],
    model: "It has to be back at a fixed moment. If it went much higher, it would have to rush up and rush back, and a fast-moving clock runs slow. The gain grows in proportion to the height, but the loss grows with its square. So at some height the gain minus the loss is largest. For two seconds that's about five meters, and that's exactly how high a real ball goes.",
  },
  step: "Work one through: the best height",
  before: { lesson: "least-action", what: "why the path with the smallest sum of kinetic energy minus potential energy is the real one" },
  make: (r, level): Made | null => {
    if (level === 1) {
      if (r.chance(0.5)) {
        const [world, g] = r.pick(WORLDS), t = r.pick([1, 1.5, 2, 2.5, 3, 4, 5, 6, 8]), h = (g * t * t) / 8, [thing, m] = r.pick(THROWN), who = r.pick(PEOPLE);
        // Nobody throws faster than about 35 m/s, and a heavy ball goes far more slowly.
        if (h < 0.4 || (g * t) / 2 > (m >= 2 ? 10 : 25)) return null;
        return {
          question: `On ${world}, where g is ${num(g)} m/s², ${who} throws ${an(thing)} with a mass of ${num(m)} kg straight up. It has to be back in the hand after ${many(t, "second")}. How high should it go, if its own clock is to gain the most? Ignore any air.`,
          right: { value: h, why: `h = g t²/8 = ${num(g)} × ${num(t * t)} / 8 = ${num(h)} m.` },
          wrong: [
            miss(4 * h, `That's how far something falls in ${many(t, "second")}. The ${thing} only falls for half of the time, from the top.`, "stopped-early", `½ × ${num(g)} × ${num(t)}² = ${num(4 * h)} m`),
            miss(2 * h, "At that height, gain and loss just cancel. The best height is halfway to it.", "stopped-early", `g t²/4 = ${num(2 * h)} m`),
            miss((g * t) / 8, "You have to square the time.", "wrong-power", `${num(g)} × ${num(t)} / 8 = ${num((g * t) / 8)}`),
            miss(h * m, `The mass doesn't matter. It's in both the gain and the loss, so it cancels.`, "does-not-count", `${num(m)} × ${num(h, 5)} = ${num(h * m)}`),
          ],
          typed: { unit: "m", hint: "h = g t²/8. Do you need everything in the question for that?" },
          solution: [`The height that gives the most proper time is h = g t²/8.`, `t² = ${num(t * t)}, so h = ${num(g)} × ${num(t * t)} / 8 = ${num(h)} m.`, `Newton says the same: from the top it falls for ${num(t / 2)} s, and ½ × ${num(g)} × ${num(t / 2)}² = ${num(h)} m.`],
          sense: `The ${num(m)} kg don't matter. A heavy ${thing} thrown the same way goes just as high.`,
          proof: () => bestHeight(t, g),
        };
      }
      const g = 10, h = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 15]), v = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 14, 15]), up = g * h, down = (v * v) / 2, net = up - down, [thing] = r.pick(THROWN), say = (n: number) => `${num(n)} m²/s², so its clock runs ${n > 0 ? "fast" : "slow"}`;
      if (net === 0) return null;
      return {
        question: `At a certain moment, a flying ${thing} is ${num(h)} m above your hand and moves at ${num(v, 5)} m/s. How large is g h − ½ v²? (Divided by c², it tells you how its clock runs compared with yours.) Take g = 10.`,
        right: { text: say(net), value: net, why: `g h = ${num(up, 4)} and ½ v² = ${num(down, 4)}. The difference is ${num(net)}, ${net > 0 ? "above zero, so the height wins" : "below zero, so the speed wins"}.` },
        wrong: [
          { ...miss(up + down, "You added them. But speed never helps a clock, it always costs time.", "wrong-way", `${num(up, 4)} + ${num(down, 4)} = ${num(up + down)}`), text: say(up + down) },
          { ...miss(-net, "You swapped the two parts. Height is the gain, and speed is the loss.", "wrong-way", `${num(down, 4)} − ${num(up, 4)} = ${num(-net)}`), text: say(-net) },
          { ...miss(up - v * v, "You left out the ½ in front of v².", "one-part-only", `${num(up, 4)} − ${num(v * v, 5)} = ${num(up - v * v)}`), text: say(up - v * v) },
          { ...miss(up, `That's from the height alone. The ${thing} is moving too.`, "one-part-only", `10 × ${num(h)} = ${num(up, 4)}`), text: say(up) },
        ].filter((w) => w.value !== 0),
        solution: [`Gain from height: g h = 10 × ${num(h)} = ${num(up, 4)} m²/s².`, `Loss from speed: ½ v² = ½ × ${num(v * v, 5)} = ${num(down, 4)} m²/s².`, `${num(up, 4)} − ${num(down, 4)} = ${num(net)}. ${net > 0 ? "That's above zero, so its clock runs fast at this moment." : "That's below zero, so its clock runs slow at this moment."}`],
        sense: "Divided by c², that's only a part or two in 10¹⁵, or less. No watch could show it, and yet it decides which path the thing takes.",
        proof: () => exactShare(up, v) * C2,
      };
    }
    if (level === 2) {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const H = r.pick([3000, 5000, 6000, 8000, 9000, 10000, 11000, 12000]), v = r.pick([60, 80, 150, 200, 220, 240, 250, 260]), hours = r.pick([2, 3, 5, 8, 10, 12, 14]), up = 10 * H, down = (v * v) / 2, share = (up - down) / C2, value = share * hours * 3600 * 1e9;
        if (v < 100 ? H > 5000 || hours > 5 : H < 6000 || (H >= 9000 && v < 200)) return null;
        if (value < 0.2) return null;
        return {
          question: `${v < 100 ? "A small propeller airplane" : "An airliner"} flies for ${hours} hours at a height of ${num(H)} m and a speed of ${v} m/s, with an atomic clock on board. By how many nanoseconds is this clock ahead of one on the ground afterward? Take g = 10 m/s² and c² = 9 × 10¹⁶, and ignore the turning of the Earth.`,
          right: { value, why: `(g h − ½ v²)/c² = (${num(up, 4)} − ${num(down, 4)}) / (9 × 10¹⁶) = ${num(share, 5)}. In ${num(hours * 3600)} s that makes ${num(value)} nanoseconds.` },
          wrong: [
            miss((up / C2) * hours * 3.6e12, "That's the gain from height alone. The airplane is also moving, and that slows its clock.", "one-part-only", `${num(up, 4)} / (9 × 10¹⁶) × ${num(hours * 3600)} s`),
            miss(((up + down) / C2) * hours * 3.6e12, "You added the two. Height makes the clock run fast, and speed makes it run slow.", "wrong-way", `${num(up, 4)} + ${num(down, 4)} = ${num(up + down)}`),
            miss(((up - 2 * down) / C2) * hours * 3.6e12, "You left out the ½ in front of v².", "one-part-only", `${num(up, 4)} − ${num(2 * down)} = ${num(up - 2 * down)}`),
            miss(value / 3600, "You multiplied by the hours. The time has to be in seconds.", "lost-power", `${num(share, 5)} × ${hours} = ${num(share * hours)}`),
          ].filter((w) => w.value > 0),
          typed: { unit: "ns", hint: "In each second the clock gains the fraction (g h − ½ v²)/c². How many seconds does the flight last?" },
          solution: [`Gain from height: g h = 10 × ${num(H)} = ${num(up, 4)}. Loss from speed: ½ v² = ½ × ${num(v * v, 5)} = ${num(down, 4)}.`, `Together: ${num(up, 4)} − ${num(down, 4)} = ${num(up - down)} m²/s². Divide by c² and the fraction is ${num(share, 5)}.`, `The flight lasts ${hours} × 3,600 = ${num(hours * 3600)} s.`, `${num(share, 5)} × ${num(hours * 3600)} = ${num(value / 1e9)} s, or ${num(value)} nanoseconds.`],
          sense: "In 1971 clocks were flown around the world on airliners. They came back different by tens to hundreds of nanoseconds, just as calculated.",
          proof: () => exactShare(up, v) * hours * 3600 * 1e9,
        };
      }
      if (kind === 1) {
        const t = r.pick([1, 2, 3, 4]), best = (10 * t * t) / 8, x = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8]), h = round(x * best, 4), value = 100 * (2 * x - x * x), [thing] = r.pick(THROWN), who = r.pick(["A drone", "A robot hand", "A small elevator"]);
        return {
          question: `For a trip of ${many(t, "second")}, up and back, the best height is ${num(best, 4)} m (with g = 10). ${who} carries ${an(thing)} along the same kind of path, but to ${num(h)} m. What percentage of the largest possible extra time does its clock collect?`,
          right: { value, why: `The height is ${num(x)} times the best one. If the best result counts as 1, the gain is ${num(2 * x)} and the loss is ${num(x * x)}, and ${num(2 * x)} − ${num(x * x)} = ${num(value / 100)}.` },
          wrong: [
            miss(100 * x, "The gain grows in proportion to the height, but the loss grows with its square. So the result isn't in proportion to the height.", "wrong-power", `${num(h)} / ${num(best, 4)} = ${num(100 * x)}%`),
            miss(100 * x * x, "The square is only in the loss. The gain grows in proportion to the height.", "one-part-only", `${num(x)}² = ${num(100 * x * x)}%`),
            miss(200 * x, "That's the gain from height alone. The speed takes some of it away.", "one-part-only", `2 × ${num(x)} = ${num(200 * x)}%`),
            ...(x > 1 ? [miss(100 * (2 - x), "The result does fall again above the best height, but it follows a parabola, not a straight line.", "wrong-power", `100 − ${num(100 * (x - 1))} = ${num(100 * (2 - x))}%`)] : []),
          ],
          typed: { unit: "%", hint: "Gain: 2 g h/3. Loss: 8 h²/(3 t²). Put in both heights and compare." },
          solution: [`Gain minus loss is 2 g h/3 − 8 h²/(3 t²). At the best height, h = ${num(best, 4)}: ${num((20 * best) / 3, 5)} − ${num((8 * best * best) / (3 * t * t), 5)} = ${num((20 * best) / 3 - (8 * best * best) / (3 * t * t))}.`, `At h = ${num(h)}: ${num((20 * h) / 3, 5)} − ${num((8 * h * h) / (3 * t * t), 5)} = ${num((20 * h) / 3 - (8 * h * h) / (3 * t * t))}.`, `As a percentage of the best: ${num(value)}%.`, `There's a shortcut: at x = ${num(x)} times the best height it's 2 x − x² = ${num(2 * x)} − ${num(x * x)} = ${num(value / 100)}.`],
          sense: x > 0.55 && x < 1.45 ? "This is far from the best height, and still most of the gain is there. That's because the curve is flat around the best height." : "The parabola is flat at its top, but it gets steep far away from it.",
          proof: () => (100 * collected(h, t, 10)) / collected(best, t, 10),
        };
      }
      const [T, x, own] = r.pick([[5, 3, 4], [5, 4, 3], [10, 6, 8], [10, 8, 6], [13, 5, 12], [13, 12, 5], [17, 8, 15], [17, 15, 8], [25, 7, 24], [25, 24, 7], [15, 9, 12], [20, 12, 16], [20, 16, 12], [26, 10, 24], [2.5, 1.5, 2], [6.5, 2.5, 6]] as const), unit = r.pick([["seconds", "light-seconds", "second"], ["minutes", "light-minutes", "minute"], ["years", "light-years", "year"]] as const), what = r.pick(unit[2] === "year" ? ["Two stars flare up", "Two beacons blink once"] : ["Two lamps flash", "Two signals are sent", "Two beacons blink once"]);
      return {
        question: `${what}, ${num(T)} ${unit[0]} and ${num(x)} ${unit[1]} apart for us. You fly at a steady speed from one to the other and are there both times. How many ${unit[0]} does your own clock count in between?`,
        right: { value: own, why: `t² − x²/c² is the same for everybody: ${num(T * T)} − ${num(x * x)} = ${num(own * own)}. For you x is zero, so your time is √${num(own * own)} = ${num(own)}.` },
        wrong: [
          miss(T - x, "You can't subtract the two like that. You have to square them first.", "wrong-power", `${num(T)} − ${num(x)} = ${num(T - x)}`),
          miss(Math.hypot(T, x), "You added the squares, as you would for distances on paper. In space-time there's a minus.", "flat-rule", `√(${num(T * T)} + ${num(x * x)}) = ${num(Math.hypot(T, x))}`),
          miss(T, "That's the time on our clocks. Yours is moving, so it counts less.", "stopped-early", `${num(T)} ${unit[0]} for everybody`),
          miss(own * own, "You still have to take the square root.", "stopped-early", `${num(T * T)} − ${num(x * x)} = ${num(own * own)}`),
        ],
        typed: { unit: unit[0], hint: "Everybody gets the same value for t² − x²/c². What is x for you, if you're there both times?" },
        solution: [`For us: t² − x²/c² = ${num(T)}² − ${num(x)}² = ${num(T * T)} − ${num(x * x)} = ${num(own * own)}.`, "For you both happen right beside you, so x = 0, and the number has to be the same.", `So your t² = ${num(own * own)}, and your clock counts ${num(own)} ${unit[0]}.`],
        sense: `You're flying at ${num(x / T)} of the speed of light. ${num(T)} × √(1 − ${num(x / T)}²) = ${num(own)}, so it agrees with what we know about moving clocks.`,
        // A light clock on board: while the ship covers x, its light covers T along the slant, so across the ship it goes the third side.
        proof: () => solve((q) => q * q + x * x - T * T, 0, T),
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const t = r.pick([1, 1.5, 2, 2.5, 3, 4]), best = (10 * t * t) / 8, h = r.chance(0.5) ? best : round(best * r.pick([0.4, 0.6, 0.8, 1.2, 1.4]), 3), each = (20 * h) / 3 - (8 * h * h) / (3 * t * t), value = (each * t) / 9, [thing] = r.pick(THROWN);
      if (value < 0.05) return null;
      return {
        question: `${capital(an(thing))} goes ${num(h)} m high and is back in your hand after ${many(t, "second")}, along a path like that of a thrown ball. How far ahead of yours is its clock then, in units of 10⁻¹⁶ s? Take g = 10 and c² = 9 × 10¹⁶. (On average its height is 2 h/3 and its v² is 16 h²/(3 t²).)`,
        right: { value, why: `Per second it collects 2 g h/3 − 8 h²/(3 t²) = ${num(each, 5)} m²/s². Multiplied by ${num(t)} s and divided by 9 × 10¹⁶, that's ${num(value)} × 10⁻¹⁶ s.` },
        wrong: [
          miss((20 * h * t) / 27, "That's the gain from height alone. The speed takes part of it away.", "one-part-only", `2 g h/3 = ${num((20 * h) / 3, 5)}`, `${num((20 * h) / 3, 5)} × ${num(t)} / 9 = ${num((20 * h * t) / 27)}`),
          miss((10 * h * t) / 9, "That would be a clock held at the top the whole time. The average height is only two thirds of that, and there's a loss as well.", "one-part-only", `g h × t / c² = ${num((10 * h * t) / 9)} × 10⁻¹⁶`),
          ...(t === 1 ? [] : [miss(each / 9, `That's the average for one second. The trip lasts ${num(t)}.`, "stopped-early", `${num(each, 5)} / 9 = ${num(each / 9)}`)]),
          miss((((20 * h) / 3 - (16 * h * h) / (3 * t * t)) * t) / 9, "You left out the ½ in front of v².", "one-part-only", `${num((20 * h) / 3, 5)} ${plus((-16 * h * h) / (3 * t * t), 5)} = ${num((20 * h) / 3 - (16 * h * h) / (3 * t * t))}`),
        ].filter((w) => w.value > 0.01),
        typed: { unit: "× 10⁻¹⁶ s", hint: "The average gain is g × 2 h/3, and the average loss is ½ × 16 h²/(3 t²). Subtract, multiply by the time and divide by c²." },
        solution: [`Average gain: 10 × 2 × ${num(h)} / 3 = ${num((20 * h) / 3, 5)} m²/s².`, `Average loss: ½ × 16 × ${num(h)}² / (3 × ${num(t * t)}) = ${num((8 * h * h) / (3 * t * t), 5)} m²/s².`, `The difference is ${num(each, 5)}. Over ${many(t, "second")}: ${num(each * t, 5)}.`, `Divided by 9 × 10¹⁶, that's ${num(value)} × 10⁻¹⁶ s.`],
        sense: h === best ? "This is the best height for this time, so no other path would give more." : `The best height would be ${num(best)} m. It would give ${num((100 * t * t * t) / 24 / 9)} of these units.`,
        proof: () => collected(h, t, 10) / 9,
      };
    }
    if (kind === 1) {
      const t = r.pick([2, 3, 4, 5, 6]), h = round(t * t * r.pick([0.4, 0.5, 0.6, 0.75, 0.8, 1, 1.2, 1.25, 1.5]), 2), v = (4 * h) / t, up = 7.5 * h, down = (v * v) / 4, each = up - down, who = v > 10 ? "A racing drone" : r.pick(["A fast elevator", "A drone", "A quick crane"]);
      if (each < 2 || down < 0.12 * up) return null;
      return {
        question: `${who} lifts a clock steadily to ${num(h)} m in ${num(t / 4)} s, holds it there for ${num(t / 2)} s, and brings it down steadily in ${num(t / 4)} s. For each second of the whole trip, how much does it collect on average, as g h − ½ v² in m²/s²? Take g = 10.`,
        right: { value: each, why: `On average it's ¾ × ${num(h)} m high, which gives ${num(up, 4)}. It moves at ${num(v, 5)} m/s for half of the time, which costs ½ × ½ × ${num(v, 5)}² = ${num(down, 4)}. That leaves ${num(each, 5)}.` },
        wrong: [
          miss(10 * h - down, `It's only at the top for half of the time. While it goes up and down, it's only halfway up on average.`, "one-part-only", `10 × ${num(h)} − ${num(down, 4)} = ${num(10 * h - down)}`),
          miss(up - 2 * down, "It only moves for half of the time, so the loss counts only half as much.", "one-part-only", `${num(up, 4)} ${plus(-2 * down, 4)} = ${num(up - 2 * down)}`),
          miss(up, "That's the gain alone. Moving up and down costs something.", "one-part-only", `10 × ¾ × ${num(h)} = ${num(up, 4)}`),
          miss(up + down, "Speed never helps a clock, so you have to subtract that part.", "wrong-way", `${num(up, 4)} + ${num(down, 4)} = ${num(up + down)}`),
        ].filter((w) => w.value > 0),
        typed: { unit: "m²/s²", hint: "Split the trip into three parts. For each one, find the average height, the speed, and the fraction of the time." },
        solution: [`Heights: for a quarter of the time it goes up, ${num(h / 2)} m high on average. For half of the time it's at ${num(h)} m. For the last quarter it goes down, again ${num(h / 2)} m high on average.`, `Average height: ¼ × ${num(h / 2)} + ½ × ${num(h)} + ¼ × ${num(h / 2)} = ${num(0.75 * h, 5)} m. The gain is 10 × ${num(0.75 * h, 5)} = ${num(up, 4)}.`, `Speed: ${num(h)} m in ${num(t / 4)} s is ${num(v, 5)} m/s, for half of the time. The loss is ½ × (½ × ${num(v, 5)}²) = ${num(down, 4)}.`, `Gain minus loss: ${num(up, 4)} − ${num(down, 4)} = ${num(each, 5)} m²/s².`],
        sense: `The best throw for ${t} s would collect ${num((100 * t * t) / 24)}. Something that's left alone always does better than something carried along another way.`,
        proof: () => area((s) => { const now = s < t / 4 ? v * s : s > (3 * t) / 4 ? v * (t - s) : h, move = s < t / 4 || s > (3 * t) / 4 ? v : 0; return 10 * now - (move * move) / 2; }, 0, t, 4000) / t,
      };
    }
    const [thing, speeds] = r.pick([["An airliner", [200, 220, 240, 250, 260]], ["A fighter jet", [300, 350, 400, 450]], ["A small airplane", [50, 60, 70, 80, 90]], ["A racing drone", [30, 35, 40, 45]], ["A helicopter", [55, 65, 75]], ["A hang glider", [12, 15, 18, 20]]] as const), v = r.pick(speeds), ask = r.chance(0.5), H = (v * v) / 20;
    return {
      question: ask ? `${thing} flies level at ${v} m/s. At what height do the effects of height and speed on a clock on board just cancel? Take g = 10 m/s², and ignore the turning of the Earth.` : `${thing} flies level at a height of ${num(H)} m. At what speed, in m/s, would a clock on board keep in step with one on the ground? Take g = 10 m/s², and ignore the turning of the Earth.`,
      right: ask ? { value: H, why: `g h = ½ v² gives h = v²/(2 g) = ${num(v * v, 5)} / 20 = ${num(H)} m.` } : { value: v, why: `½ v² = g h gives v = √(2 g h) = √${num(v * v, 5)} = ${v} m/s.` },
      wrong: ask ? [
        miss(2 * H, "You left out the ½ in front of v².", "one-part-only", `v²/g = ${num(2 * H)} m`),
        miss(v / 20, "You have to square the speed.", "wrong-power", `${v} / 20 = ${num(v / 20)}`),
        miss(10 * H, "That's ½ v². Divide it by g to get a height.", "stopped-early", `½ × ${v}² = ${num((v * v) / 2)}`),
      ] : [
        miss(v / Math.SQRT2, "You left out the ½ in front of v².", "one-part-only", `√(10 × ${num(H)}) = ${num(v / Math.SQRT2)} m/s`),
        miss(v * v, "That's the square of the speed. You still have to take the square root.", "stopped-early", `2 × 10 × ${num(H)} = ${num(v * v, 5)}`),
        miss(v / Math.sqrt(10), "You left out the g.", "one-part-only", `√(2 × ${num(H)}) = ${num(v / Math.sqrt(10))} m/s`),
      ],
      typed: { unit: ask ? "m" : "m/s", hint: "The gain equals the loss: g h = ½ v²." },
      solution: ["Height adds the fraction g h/c², and speed costs v²/(2 c²).", "They cancel when g h = ½ v². The c² drops out.", ask ? `h = v²/(2 g) = ${num(v * v, 5)} / 20 = ${num(H)} m.` : `v² = 2 g h = 2 × 10 × ${num(H)} = ${num(v * v, 5)}, so v = ${v} m/s.`],
      sense: thing === "An airliner" ? "Airliners fly at 10,000 to 12,000 m, much higher than this. So the height wins, and their clocks run fast." : "This is also the height you'd have to fall from to reach this speed. That's no accident, because both compare g h with ½ v².",
      proof: () => (ask ? solve((q) => exactShare(10 * q, v), H / 50, 50 * H) : solve((q) => -exactShare(10 * H, q), v / 50, 50 * v)),
    };
  },
};

const FAST = [[0.6, 1.25, 0.75], [0.8, 5 / 3, 4 / 3], [0.28, 1 / 0.96, 0.28 / 0.96], [0.5, 1 / Math.sqrt(0.75), 0.5 / Math.sqrt(0.75)], [0.96, 1 / 0.28, 0.96 / 0.28], [0.9, 1 / Math.sqrt(0.19), 0.9 / Math.sqrt(0.19)]] as const;
/** Counts the products of two parts by writing them all down, and leaves out those that are there already. */
const products = (n: number, keep: (i: number, j: number) => boolean = () => true) => {
  const seen = new Set<string>();
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (keep(i, j)) seen.add([i, j].toSorted((a, b) => a - b).join());
  return seen.size;
};
/**
 * The energy in each cubic meter that a passerby finds, worked out from what flies about there: matter at rest, light going along x and light going
 * against it. A ray that comes toward you is packed closer and is bluer, by (1 + v/c) γ each. One that you run away from gets (1 − v/c) γ.
 */
const passing = (tt: number, tx: number, xx: number, v: number) => {
  const g2 = 1 / (1 - v * v), rest = tt - xx, along = (xx - tx) / 2, against = (xx + tx) / 2;
  return rest * g2 + along * g2 * (1 - v) ** 2 + against * g2 * (1 + v) ** 2;
};
const WORDS = ["no", "one direction", "two directions", "three directions", "four directions", "five directions", "six directions", "seven directions"];

const tenNumbers: Idea = {
  id: "ten-numbers", name: "Why Einstein's law is ten equations",
  spot: "Someone flies past and finds other numbers for the matter or the curvature. Or you're asked how many equations or numbers there are.",
  teach: [
    "If you run into heavy rain, more drops hit your face each second, and each one hits harder, so your speed counts twice. Dust does the same when you fly through it near the speed of light. At 0.6 of that speed, lengths along your path are shorter, so you find 1.25 times as many grains in each cubic meter, and each grain has 1.25 times the energy. Together that's 1.25 × 1.25, a product of two parts of your motion.",
    "Your motion has four parts: how fast you go through time, and along x, y and z. How many products of two can you make out of four things? Think of four friends. If each pair shakes hands once, that makes 6. Each one can also clap alone, which makes 4 more. So ten numbers are enough to tell every passerby how much energy the matter holds.",
    "The curvature you find in your space is built the same way, out of ten numbers of its own. And the rule for the extra radius has to be true for everybody who flies past, in any direction, at any speed. That only works if the two lists agree number by number, so one small rule turns into ten equations.",
    "How do you pick one number out of a sum like that? Fly once to the left and once to the right. The squares are the same both times, and only the mixed product flips its sign. So if you subtract the two results, only that product is left.",
  ],
  plan: [
    "For counting, write the parts in a row. Squares first, one for each part, then every pair once.",
    "For flying past, find γ = 1/√(1 − v²/c²). Then u_t = γ and u_x = γ v/c.",
    "For dust at rest, someone flying past finds γ² times the density.",
    "In general it's T_tt u_t² + 2 T_tx u_t u_x + T_xx u_x². Watch the sign of u_x.",
    "To single out a mixed number, compare the flight to the left with the one to the right.",
  ],
  say: {
    ask: "Newton needed one equation for gravity. Why does Einstein need ten?",
    points: ["His rule has to be true for everybody who flies past", "Each of them finds a different mixture of energy, flow and stress", "To cover all of them you need ten numbers, four squares and six pairs", "Curvature has ten numbers to match, and each has to fit its partner"],
    model: "Einstein's rule is really one sentence: the extra radius of a small ball goes with the energy in it. But it has to be true for everyone who flies past. Someone who's moving finds a mixture of energy, flow and pressure, made of products of two parts of the motion. There are four squares and six pairs, so ten in all. The curvature they measure is made of ten numbers in the same way. For the rule to work in every case, the ten have to agree one by one.",
  },
  step: "Going deeper: count the products",
  before: { lesson: "tensors", what: "how a table of numbers describes something at one point, such as the stress, and how the numbers mix when you turn" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const kind = r.int(0, 2), n = r.int(3, 8), k = n - 1;
      if (kind === 0) {
        const time = r.chance(0.6), parts = time ? n : k, all = (parts * (parts + 1)) / 2;
        if ((time && n === 3) || parts < 3) return null;
        const [story, unit] = time ? r.pick([[`Imagine a world with time and ${WORDS[k]} of space. How many numbers would it take there to say everything about the matter at one point?`, "numbers"], [`Imagine a world with time and ${WORDS[k]} of space. How many different products of two parts can you make there from the arrow of someone's motion?`, "products"], [`Science fiction: a world has time and ${WORDS[k]} of space. How many equations would Einstein's law have there?`, "equations"]] as const) : r.pick([[`The stress at a point is a table with a row and a column for each direction of space. Entries that mirror each other across the diagonal are equal. How many different numbers would it have in a world with ${WORDS[k]} of space?`, "numbers"], [`A table with a row and a column for each direction of space tells you how a crystal responds to an electric field. Entries that mirror each other across the diagonal are equal. How many different numbers would it have if there were ${WORDS[k]} of space?`, "numbers"]] as const);
        return {
          question: story,
          right: { value: all, why: `There are ${parts} parts. That makes ${parts} squares and ${all - parts} pairs, or ${all} together.` },
          wrong: [
            miss(parts * parts, "In the full table each pair is there twice, like xy and yx. They're the same number, so you count them once.", "pairs-wrong", `${parts} × ${parts} = ${parts * parts}`),
            miss(all - parts, `Those are the pairs of different parts. The ${parts} squares count too.`, "pairs-wrong", `Only the pairs: ${all - parts}`),
            miss(parts, "Those are only the squares. The pairs of different parts are missing.", "pairs-wrong", `Only the squares: ${parts}`),
          ],
          typed: { unit, hint: "Write the parts in a row. Count the squares, then every pair once." },
          solution: [`${time ? `There's one part for time and ${k} for space, which makes ${parts}` : `There are ${parts} parts, one for each direction`}.`, `Squares: ${parts}, one for each part.`, `Pairs: the first part goes with ${parts - 1} others, the second with ${parts - 2} new ones, and so on. That gives ${all - parts}.`, `Together ${parts} + ${all - parts} = ${all}.`],
          sense: "Our own world has four parts, and the same count gives 4 + 6 = 10.",
          proof: () => products(parts),
        };
      }
      const [v, gamma, ux] = r.pick(FAST);
      if (kind === 1) {
        const rho = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 20]), value = gamma * gamma * rho, what = r.pick(["A cloud of dust at rest", "A cold cloud of atoms at rest", "A swarm of small grains at rest", "A bank of fine ice grains at rest"]), unit = r.pick(["g in each cubic km", "mg in each cubic km"]);
        return {
          question: `${what} has ${rho} ${unit}. A probe flies through it at ${v} of the speed of light. What density does the probe find, in the same unit, if the energy of motion counts as mass?`,
          right: { value, why: `γ = ${num(gamma, 5)}. The grains are closer together by γ, and each has γ times the energy: ${num(gamma, 5)}² × ${rho} = ${num(value)}.` },
          wrong: [
            miss(gamma * rho, "One factor of γ is missing. The grains are packed closer, and each of them also has more energy.", "one-part-only", `${num(gamma, 5)} × ${rho} = ${num(gamma * rho)}`),
            miss(rho, "That's what someone at rest in the cloud finds. The probe finds shorter lengths and more energy.", "flat-rule", `The density stays ${rho}`),
            miss(rho / (gamma * gamma), "That's upside down. Lengths get shorter for the probe, so the grains are closer together, not farther apart.", "upside-down", `${rho} / ${num(gamma, 5)}² = ${num(rho / (gamma * gamma))}`),
          ],
          typed: { unit: unit.split(" ")[0] + " per km³", hint: "Two things change for the probe: how closely the grains are packed, and how much energy each one has." },
          solution: [`γ = 1/√(1 − ${v}²) = ${num(gamma, 5)}.`, `Lengths along the way are shorter by γ, so the grains are packed ${num(gamma, 5)} times as closely.`, `Each grain has γ times the energy, and so γ times the mass.`, `Together: ${num(gamma, 5)} × ${num(gamma, 5)} × ${rho} = ${num(value)}.`],
          sense: "At slow speeds γ is 1, so everybody agrees about the density. That's what we're used to in daily life.",
          proof: () => passing(rho, 0, 0, v),
        };
      }
      const which = r.chance(0.5), value = which ? gamma : ux;
      return {
        question: `${r.pick(["A ship", "A probe", "A grain of dust", "A proton"])} flies along x at ${v} of the speed of light. The arrow of its motion has the parts u_t, u_x, u_y and u_z, which say how far it goes in time and in space while its own clock advances by one. How large is ${which ? "u_t" : "u_x"}?`,
        right: { value, why: which ? `u_t is γ = 1/√(1 − ${v}²) = ${num(gamma, 5)}.` : `u_x is γ v/c = ${num(gamma, 5)} × ${v} = ${num(ux, 5)}.` },
        wrong: [
          which ? miss(1 / gamma, "While its own clock counts one second, more than one second goes by for us. So the number has to be larger than 1.", "upside-down", `√(1 − ${v}²) = ${num(1 / gamma)}`) : miss(v, "That's how far it goes in each of our seconds. Here you need each second of its own clock, which runs slow.", "one-part-only", `v/c = ${v}`),
          which ? miss(ux, "That's u_x, which tells how far it goes through space.", "stopped-early", `γ v/c = ${num(ux, 5)}`) : miss(gamma, "That's u_t, which tells how far it goes through time.", "stopped-early", `γ = ${num(gamma, 5)}`),
          which ? miss(1, "u_t is 1 only for something at rest.", "flat-rule", "One second is one second") : miss(v / gamma, "Its own clock runs slow, so in each of its seconds it gets farther, not less far.", "upside-down", `${v} / ${num(gamma, 5)} = ${num(v / gamma)}`),
        ],
        typed: { unit: "", hint: which ? "How many of our seconds go by while its own clock counts one?" : "Find γ first. Then ask how far it gets in γ of our seconds." },
        solution: [`γ = 1/√(1 − v²/c²) = 1/√(1 − ${num(v * v)}) = ${num(gamma, 5)}. That's how many of our seconds go by in one of its own, so u_t = ${num(gamma, 5)}.`, `In that time it covers γ v, so u_x = ${num(gamma, 5)} × ${v} = ${num(ux, 5)}.`, "u_y and u_z are zero, because it only moves along x."],
        sense: `To check: u_t² − u_x² = ${num(gamma * gamma, 5)} − ${num(ux * ux, 5)} = 1, as it is for everybody.`,
        // Steps of its own clock added up: in each short step our clock moves on by the time that makes t² − x² come out right.
        proof: () => { const tick = solve((q) => q * q - (v * q) ** 2 - 1e-6, 0, 1); return (which ? tick : v * tick) * 1000; },
      };
    }
    const [v, gamma, ux] = r.pick(FAST.slice(0, 4)), tt = r.pick([8, 10, 12, 16, 18, 20, 24]), flow = r.pick([-5, -4, -3, -2, 2, 3, 4, 5]), xx = r.pick([1, 2, 3, 4, 5]), sum = (s: number) => tt * gamma ** 2 + 2 * flow * gamma * ux * s + xx * ux ** 2;
    // Whatever streams also pushes: matter that flows with the speed w has T_xx = w² T_tt at least.
    if (flow * flow > xx * tt) return null;
    if (level === 2) {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const s = r.sign(), value = sum(s), mixed = 2 * flow * gamma * ux * s;
        return {
          question: `For someone at rest, the matter in a certain place has T_tt = ${tt}, T_tx = ${num(flow)} and T_xx = ${xx}, all in the same unit. A probe flies past along x with u_t = ${num(gamma, 4)} and u_x = ${num(ux * s, 4)}. How much energy does it find in each cubic meter, in this unit?`,
          right: { value, why: `T_tt u_t² + 2 T_tx u_t u_x + T_xx u_x² = ${num(tt * gamma ** 2, 4)} ${plus(mixed, 4)} ${plus(xx * ux ** 2, 4)} = ${num(value)}.` },
          wrong: [
            miss(value - mixed / 2, "You left out the 2. The mixed product comes up twice, as tx and as xt.", "pairs-wrong", `T_tx u_t u_x = ${num(mixed / 2)}, counted once`),
            miss(value - 2 * mixed, `The mixed piece has the sign of T_tx times u_x, and here that's ${mixed > 0 ? "plus" : "minus"}.`, "wrong-way", `${num(tt * gamma ** 2, 4)} ${plus(-mixed, 4)} ${plus(xx * ux ** 2, 4)} = ${num(value - 2 * mixed)}`),
            miss(tt * gamma ** 2, "That would be enough for dust at rest. Here energy is also flowing and pushing, and the probe notices it.", "one-part-only", `${tt} × ${num(gamma, 5)}² = ${num(tt * gamma ** 2, 4)}`),
            miss(tt, "That's what someone at rest finds. The probe is moving.", "flat-rule", `T_tt = ${tt}`),
          ],
          typed: { unit: "of these units", hint: "T_tt u_t² + 2 T_tx u_t u_x + T_xx u_x². Be careful with the signs." },
          solution: [`First square: T_tt u_t² = ${tt} × ${num(gamma, 5)}² = ${num(tt * gamma ** 2, 4)}.`, `Mixed: 2 T_tx u_t u_x = 2 × ${flow < 0 ? `(${num(flow)})` : flow} × ${num(gamma, 5)} × ${s < 0 ? `(${num(-ux, 5)})` : num(ux, 5)} = ${num(mixed, 4)}.`, `Second square: T_xx u_x² = ${xx} × ${num(ux * ux, 5)} = ${num(xx * ux ** 2, 4)}.`, `Together: ${num(tt * gamma ** 2, 4)} ${plus(mixed, 4)} ${plus(xx * ux ** 2, 4)} = ${num(value)}.`],
          sense: mixed > 0 ? "The mixed piece is above zero because the probe flies against the stream and meets more of it." : "The mixed piece is below zero because the probe flies along with the stream and meets less of it.",
          proof: () => passing(tt, flow, xx, v * s),
        };
      }
      if (kind === 1) {
        const [size, number_] = r.pick([[4, 20], [5, 50], [6, 105], [7, 196], [8, 336]] as const), eqs = (size * (size + 1)) / 2, free = number_ - eqs, story = r.pick(["The rest can reach out through empty space. How many numbers is that?", "How many are still free where there's no matter?", "How many can a distant mass still use to have an effect across empty space?"]);
        const start = r.pick(["Imagine a world with", "Suppose a world had", "Science fiction again: a world has"]);
        return {
          question: `${start} time and ${WORDS[size - 1]} of space. The curvature at a point takes ${number_} numbers there. The matter at that point fixes some of them through Einstein's law. ${story}`,
          right: { value: free, why: `The law has ${size} + ${eqs - size} = ${eqs} equations, so ${number_} − ${eqs} = ${free} stay free.` },
          wrong: [
            miss(number_ - size * size, "In the full table each pair is there twice, so there are fewer equations than that.", "pairs-wrong", `${number_} − ${size} × ${size} = ${number_ - size * size}`),
            miss(eqs, "Those are the ones fixed by the matter right there.", "stopped-early", `${size} squares and ${eqs - size} pairs`),
            miss(number_ - (eqs - size), "You left out the squares. They're equations too.", "pairs-wrong", `${number_} − ${eqs - size} = ${number_ - eqs + size}`),
            miss(number_, "The equations still hold without matter. Each of them then says that one combination is zero, so that one isn't free.", "one-part-only", `All ${number_} are free`),
          ].filter((w) => w.value > 0),
          typed: { unit: "numbers", hint: "How many equations are there in a world like this? Count squares and pairs." },
          solution: [`With time there are ${size} directions.`, `The products of two are ${size} squares and ${eqs - size} pairs, so there are ${eqs} equations.`, `Each equation fixes one combination, so ${number_} − ${eqs} = ${free} stay free.`],
          sense: size === 4 ? "That's our own world. Through these ten numbers the Earth holds on to the Moon." : "In our own world 20 − 10 = 10 stay free, and through them the Earth holds on to the Moon.",
          // Another way: a table of all sheets against all sheets, without its double places, and one condition for every four different directions.
          proof: () => { const sheets = products(size, (i, j) => i !== j); let four = 0; for (let a = 0; a < size; a++) for (let b = 0; b < a; b++) for (let c = 0; c < b; c++) for (let d = 0; d < c; d++) four++; return products(sheets) - four - products(size); },
        };
      }
      const e = r.pick([1.5, 2, 3, 4, 5, 6, 8, 12]), value = e * gamma * gamma, unit = r.pick(["mm", "nanometers", "micrometers"]), who = r.pick(["A ship flies", "A probe flies", "Someone flies"]);
      return {
        question: `Inside a huge cloud of dust at rest, you measure a small ball and find an extra radius of ${num(e)} ${unit}. ${who} through at ${v} of the speed of light and measures a ball of the same radius, with rulers and clocks that fly along. What extra radius comes out, in ${unit}?`,
        right: { value, why: `For anyone flying through, the density is γ² = ${num(gamma * gamma, 5)} times as large. That makes γ² times the mass in the ball and γ² times the extra radius: ${num(value)} ${unit}.` },
        wrong: [
          miss(e, "The rule is the same for everybody, but the mass they find in their ball isn't.", "flat-rule", "The same rule, so the same number"),
          miss(e * gamma, "Two things change. The grains are packed closer, and each has more energy, so you need two factors of γ.", "one-part-only", `${num(gamma, 5)} × ${num(e)} = ${num(gamma * e)}`),
          miss(e / (gamma * gamma), "For anyone flying through, there's more energy in the ball, not less.", "upside-down", `${num(e)} / ${num(gamma * gamma, 5)} = ${num(e / (gamma * gamma))}`),
        ],
        typed: { unit, hint: "The extra radius goes with the mass in the ball. How much denser is the dust for someone who flies past?" },
        solution: ["The rule works for the moving observer too: extra radius = G M/(3 c²), with the mass found in that observer's own ball.", `γ = 1/√(1 − ${v}²) = ${num(gamma, 5)}. The grains are closer together by γ, and each has γ times the energy.`, `So there's γ² = ${num(gamma * gamma, 5)} times the mass in a ball of the same radius.`, `${num(gamma * gamma, 5)} × ${num(e)} = ${num(value)} ${unit}.`],
        sense: "The moving observer's space isn't your space. What is \"now\" over there is a mixture of your places and your times, so it can easily have a different curvature.",
        proof: () => (e * passing(5, 0, 0, v)) / 5,
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const right = round(sum(1), 4), left = round(sum(-1), 4), value = round((right - left) / (4 * gamma * ux), 3);
      return {
        question: `Two probes fly past a stream of hot gas along x, equally fast, one to the right and one to the left. Both have u_t = ${num(gamma, 4)}. The first has u_x = ${num(ux, 4)}, the second u_x = ${num(-ux, 4)}. In each cubic meter, the first finds an energy of ${num(right, 4)} units and the second finds ${num(left, 4)}. How large is T_tx, with its sign?`,
        right: { text: `${num(value)} units`, value, why: `When you subtract, only the mixed piece is left: ${num(right, 4)} − ${num(left, 4)} = 4 T_tx u_t u_x. So T_tx = ${num(right - left)} / ${num(4 * gamma * ux, 5)} = ${num(value)}.` },
        wrong: [
          { ...miss(-value, `The first probe has the positive u_x and finds ${right > left ? "more" : "less"} energy, so T_tx has to be ${right > left ? "above" : "below"} zero.`, "wrong-way", `(${num(left, 4)} − ${num(right, 4)}) / ${num(4 * gamma * ux, 5)}`), text: `${num(-value)} units` },
          { ...miss(2 * value, "Each probe has the piece 2 T_tx u_t u_x, one with a plus and one with a minus. So the difference is four times T_tx u_t u_x.", "pairs-wrong", `${num(right - left)} / ${num(2 * gamma * ux, 5)} = ${num(2 * value)}`), text: `${num(2 * value)} units` },
          { ...miss(right - left, "That's the difference itself. You still have to divide it by 4 u_t u_x.", "stopped-early", `${num(right, 4)} − ${num(left, 4)} = ${num(right - left)}`), text: `${num(right - left)} units` },
        ],
        solution: ["The first finds T_tt u_t² + 2 T_tx u_t u_x + T_xx u_x². For the second, u_x has the opposite sign.", "The squares are the same for both, so they drop out when you subtract, and 4 T_tx u_t u_x is left.", `The difference is ${num(right, 4)} − ${num(left, 4)} = ${num(right - left)}, and 4 u_t u_x = 4 × ${num(gamma, 5)} × ${num(ux, 5)} = ${num(4 * gamma * ux, 5)}.`, `T_tx = ${num(right - left)} / ${num(4 * gamma * ux, 5)} = ${num(value)}.`],
        sense: `The probe flying to the ${right > left ? "right" : "left"} finds more, so it must be flying against the stream. The energy flows to the ${right > left ? "left" : "right"}.`,
        proof: () => solve((q) => passing(tt, q, xx, v) - passing(tt, q, xx, -v) - (right - left), -50, 50),
      };
    }
    if (kind === 1) {
      const [a, b, c] = [r.not(-4, 9, [0]), r.not(-4, 9, [0]), r.not(-4, 9, [0])], K = a + b + c, rad = r.pick([1000, 2000, 3000, 6000]), power = r.pick([-17, -18, -19]), value = ((rad ** 3 / 18) * K * 10 ** power) * 1e6, tiny = value < 0.1, f = tiny ? 1000 : 1, unit = tiny ? "nanometers" : "micrometers";
      if (K <= 0 || value > 900 || value < 1e-4) return null;
      const list = (n: number) => `${num(n)} × 10${power === -17 ? "⁻¹⁷" : power === -18 ? "⁻¹⁸" : "⁻¹⁹"}`;
      return {
        question: `Somewhere in space, three bugs measure the curvature of three sheets through the same point: K_xy = ${list(a)}, K_xz = ${list(b)} and K_yz = ${list(c)}, in 1/m². What is the extra radius of a ball there with a radius of ${num(rad / 1000)} km, in ${unit}?`,
        right: { value: value * f, why: `(r³/18) × (K_xy + K_xz + K_yz) = ${num(rad ** 3 / 18, 5)} × ${list(K)} = ${num(value / 1e6)} m.` },
        wrong: [
          miss(3 * value * f, "For the ball you need the average of the three sheets, which is a third of the sum. And 6 times 3 is 18.", "one-part-only", `r³/6 × ${list(K)} = ${num((3 * value) / 1e6)} m`),
          ...(a > 0 && a !== K ? [miss((value * f * 3 * a) / K, "That's the extra radius for one bug on one sheet. The ball depends on all three.", "average-is-all", `r³/6 × ${list(a)} = ${num((value * 3 * a) / K / 1e6)} m`)] : []),
          miss((value * f * (Math.abs(a) + Math.abs(b) + Math.abs(c))) / K, "A sheet like a saddle counts with a minus, so it takes something away.", "wrong-way", `${Math.abs(a)} + ${Math.abs(b)} + ${Math.abs(c)} = ${Math.abs(a) + Math.abs(b) + Math.abs(c)}`),
          miss((value * f) / 1000, "The digits are right, but you slipped when you changed the meters to small units.", "lost-power", `${num(value / 1e6)} m written as ${num((value * f) / 1000)} ${unit}`),
          miss((value * f * 18) / rad, "You need the cube of the radius, r³/18.", "wrong-power", `r² × ${list(K)}`),
        ],
        typed: { unit, hint: "Each sheet alone would give K r³/6. The ball takes the average of the three." },
        solution: ["A bug on one sheet finds the extra radius K r³/6. The ball doesn't favor any direction, so it takes the average of the three.", `The K's add up to ${num(a)} ${plus(b)} ${plus(c)} = ${num(K)}, times 10${power === -17 ? "⁻¹⁷" : power === -18 ? "⁻¹⁸" : "⁻¹⁹"}.`, `r³/18 = ${num(rad)}³ / 18 = ${num(rad ** 3 / 18, 5)} m³.`, `Together that's ${num(value / 1e6)} m, which is ${num(value * f)} ${unit}.`],
        sense: `The sum is G_tt, the part that goes with the matter. ${a < 0 || b < 0 || c < 0 ? "At one point, one sheet can be like a saddle while another is like a ball." : "Here all three sheets are like balls."}`,
        proof: () => { const one = (q: number) => (q * 10 ** power * rad ** 3) / 6; return ((one(a) + one(b) + one(c)) / 3) * 1e6 * f; },
      };
    }
    if (v < 0.5) return null;
    const hot = r.pick([["a hot gas of light", 1 / 3, "a third"], ["a gas of very fast particles", 1 / 3, "a third"], ["a gas of fairly fast particles", 1 / 4, "a quarter"], ["a gas of fairly fast particles", 1 / 5, "a fifth"]] as const), energy = r.pick([3, 6, 9, 12, 15, 24, 30]), press = energy * hot[1], value = energy * gamma ** 2 + press * ux ** 2;
    return {
      question: `In ${hot[0]} the energy in each cubic meter is T_tt = ${energy} units. The gas pushes equally in all directions with a pressure of ${hot[2]} of that, so T_xx = ${num(press)}, and nothing flows, so T_tx = 0. A ship flies past at ${v} of the speed of light. How much energy does it find in each cubic meter?`,
      right: { value, why: `T_tt u_t² + T_xx u_x² = ${energy} × ${num(gamma ** 2, 5)} + ${num(press)} × ${num(ux ** 2, 5)} = ${num(value)}.` },
      wrong: [
        miss(energy * gamma ** 2, "That's right for dust, which doesn't push. But when you're moving, the pressure counts too.", "one-part-only", `${energy} × ${num(gamma ** 2, 5)} = ${num(energy * gamma ** 2, 4)}`),
        miss(energy, "That's what someone at rest in the gas finds.", "flat-rule", `T_tt = ${energy}`),
        miss(energy + press, "You can't just add the two numbers. Each one goes with the square of its own part of the motion.", "one-part-only", `${energy} + ${num(press)} = ${num(energy + press)}`),
        miss(energy * gamma + press * ux, "You left out the squares. Each number goes with a product of two parts, here u_t² and u_x².", "wrong-power", `${energy} × ${num(gamma, 5)} + ${num(press)} × ${num(ux, 5)} = ${num(energy * gamma + press * ux)}`),
      ],
      typed: { unit: "units", hint: "u_t = γ and u_x = γ v/c. Which pieces are left when T_tx is zero?" },
      solution: [`γ = 1/√(1 − ${v}²) = ${num(gamma, 5)}, so u_t² = ${num(gamma ** 2, 5)} and u_x² = (${num(gamma, 5)} × ${v})² = ${num(ux ** 2, 5)}.`, "Nothing flows, so the mixed piece is zero.", `${energy} × ${num(gamma ** 2, 5)} = ${num(energy * gamma ** 2, 4)}, and ${num(press)} × ${num(ux ** 2, 5)} = ${num(press * ux ** 2, 4)}.`, `Together that's ${num(value)} units.`],
      sense: "So pressure curves space-time as well. In our Sun it hardly matters, but in a collapsing star it matters a lot.",
      proof: () => (passing(energy, 0, press, v) + passing(energy, 0, press, -v)) / 2,
    };
  },
};

export const coach: LessonCoach = {
  lesson: "curved-space", mistakes,
  ideas: [fromInside, bugNumbers, extraRadius, fallingFree, leftover, clockUpstairs, ownTime, tenNumbers],
  questions: {
    // How can a bug tell that it lives on a ball, without ever leaving it?
    "1qkvrmh": {
      idea: "from-inside", level: 1, options: [{ mistake: "needs-outside", work: ["To see a shape you have to look at it from outside.", "The bug can't get outside, so it can't know."] }, null, { mistake: "bent-is-curved", work: ["On a ball a straight walk brings you back.", "So if you come back, you must live on a ball."] }],
      solution: ["The bug has rulers and can measure angles, but it has no view from outside. So ask what it can find out with those.", "On a flat table the angles of every triangle add up to 180 degrees. On a ball they make more, and the larger the triangle, the more.", "So it lays out a big triangle and adds up the angles. If it gets more than 180, it lives on a ball.", "Coming back to the start proves nothing. That happens on a rolled-up sheet of paper too, and every triangle there has 180 degrees."],
      sense: "Surveyors on the Earth do exactly this. Between far mountaintops they find a little more than 180 degrees.",
    },
    // On a ball 40,000 km around, a bug draws a circle around the pole with a radius of 10,000 km.
    "1fvf0ak": {
      idea: "bug-numbers", level: 1,
      typed: [
        { value: 6.283, why: "2 π is what you'd get on a table. Here the circle is the equator, and you know it's 40,000 km long.", mistake: "flat-rule", work: ["2 π = 6.28 for every circle"] },
        { value: 2, why: "You took half of the equator, or the distance across. All the way around it's 40,000 km.", mistake: "one-part-only", work: ["20,000 / 10,000 = 2"] },
        { value: 0.25, why: "The fraction is upside down. The question is how many radii fit into the distance around.", mistake: "upside-down", work: ["10,000 / 40,000 = 0.25"] },
        { value: 40000, why: "That's the distance around in km. The question asks how many times the radius it is.", mistake: "stopped-early", work: ["The equator is 40,000 km long."] },
      ],
      solution: ["The circle is the equator, so the distance around is 40,000 km.", "Its radius, measured along the ground from the pole, is 10,000 km.", "40,000 / 10,000 = 4."],
      sense: "It's less than 6.28, as it has to be on a ball. The radius runs over the bulge, so it's long for such a small circle.",
    },
    // Which of these surfaces is curved for a bug that lives on it?
    "1u8iwjq": {
      idea: "from-inside", level: 1, options: [{ mistake: "bent-is-curved", work: ["The tube looks round, so it's curved."] }, { mistake: "bent-is-curved", work: ["The sheet has a bend in it, so it's curved there."] }, null],
      solution: ["For the bug, only distances and angles along the surface exist.", "Rolling or folding a sheet of paper doesn't stretch anything. All the distances and angles stay the same, so for the bug it's as flat as a table.", "You can't press the skin of an orange flat without tearing it. So its distances don't fit on a table, and the bug can find that out."],
      sense: "Try it with gift wrap. It goes smoothly around a tube, but on a ball it always wrinkles.",
    },
    // The Sun has 333,000 times the Earth's mass. What extra radius?
    oais8d: {
      idea: "extra-radius", level: 1,
      typed: [
        { value: 499500, why: "That's in millimeters: 1.5 × 333,000. The question asks for meters.", mistake: "lost-power", work: ["1.5 × 333,000 = 499,500"] },
        { value: 4.58, why: "The Sun is 109 times as wide as the Earth, and you took that into account. But the width isn't in the rule.", mistake: "does-not-count", work: ["499.5 / 109 = 4.58"] },
        { value: 0.1, why: "You took the cube root of 333,000, about 69. That's how the width would grow if both were made of the same stuff. The extra radius goes with the mass itself.", mistake: "wrong-power", work: ["∛333,000 = 69.3", "0.0015 × 69.3 = 0.104"] },
        { value: 1.5, why: "Not every ball has 1.5 mm. That's for the mass of the Earth.", mistake: "one-part-only", work: ["The extra radius is 1.5"] },
      ],
      solution: ["The rule is: extra radius = G M/(3 c²). It's proportional to the mass, and nothing else in it changes.", "333,000 times the mass gives 333,000 times the extra radius.", "1.5 mm is 0.0015 m, and 0.0015 × 333,000 = 500 m."],
      sense: "Half a kilometer sounds like a lot. But the Sun's radius is 696,000 km, so it's less than one part in a million.",
    },
    // You are in a small closed box and you float.
    "15oss8r": {
      idea: "falling-free", level: 2, options: [null, { mistake: "floats-no-gravity", work: ["Near the Earth a stone falls down.", "So I'll let go of one and see."] }, { mistake: "made-an-exception", work: ["Light has no weight, so gravity does nothing to it.", "So it could show how the box is moving."] }],
      solution: ["Far from all stars nothing pulls on anything, so everything in the box floats.", "In free fall near the Earth, you, the stone and the box all fall alike. So everything in the box floats there too.", "Light is no exception. In both boxes it crosses in a straight line.", "With a large box or a lot of time, you could see two stones drift together or apart. In a small box and a short time, nothing can tell you."],
      sense: "Astronauts float even though the Earth is only 400 km away, and nothing they feel tells them it's there.",
    },
    // A small ball of empty space lies high above the Earth. Does zero extra radius mean no curvature?
    "1kvqgw6": {
      idea: "leftover", level: 2, options: [{ mistake: "average-is-all", work: ["The extra radius is zero.", "Zero means there's nothing there."] }, null, { mistake: "average-is-all", work: ["There must be curvature near the Earth.", "The rule says zero, so the rule is wrong."] }],
      solution: ["The extra radius of a ball is an average over all directions. In empty space this average is zero, even near the Earth.", "Let two stones fall, one above the other, and they drift apart. Let two fall side by side, and they drift together.", "So something is going on up and down, and sideways there's something with the opposite sign: +2, −1 and −1. They add up to zero, but none of them is zero.", "So there is curvature up there, and the rule still holds."],
      sense: "If nothing were left over in empty space, the Moon couldn't make tides on the Earth.",
    },
    // A clock stands on a mountain at 3,000 m.
    yjt6hg: {
      idea: "clock-upstairs", level: 2,
      typed: [
        { value: 5.27, why: "You put in a ½. That goes with the speed, v²/(2 c²). For height it's g H/c², without a half.", mistake: "stopped-early", work: ["½ × 10.53 = 5.27"] },
        { value: 1.05, why: "You left out the g, or a power of ten slipped. The fraction is 10 × 3,000 / (9 × 10¹⁶).", mistake: "one-part-only", work: ["3,000 / (9 × 10¹⁶) = 3.33 × 10⁻¹⁴", "3.33 × 10⁻¹⁴ × 3.16 × 10⁷ = 1.05 × 10⁻⁶ s"] },
        { value: 0.0105, why: "That's in milliseconds. One microsecond is 10⁻⁶ s, so multiply the seconds by a million.", mistake: "lost-power", work: ["1.05 × 10⁻⁵ s = 0.0105 milliseconds"] },
        { value: 0.0289, why: "That's the gain for one day. The question asks for a year.", mistake: "one-part-only", work: ["3.33 × 10⁻¹³ × 86,400 s = 2.9 × 10⁻⁸ s"] },
      ],
      solution: ["The higher clock runs faster by the fraction g H/c².", "10 × 3,000 / (9 × 10¹⁶) = 30,000 / (9 × 10¹⁶) = 3.33 × 10⁻¹³.", "In a year of 3.16 × 10⁷ s that adds up to 3.33 × 10⁻¹³ × 3.16 × 10⁷ = 1.05 × 10⁻⁵ s.", "A microsecond is 10⁻⁶ s, so that's 10.5 microseconds."],
      sense: "That's tiny, but today's atomic clocks can easily see it after just a few minutes.",
    },
    // Who ages faster, someone who lives on a mountain or someone who lives by the sea?
    "1be0qaq": {
      idea: "clock-upstairs", level: 1, options: [{ mistake: "wrong-way", work: ["Height changes the clocks.", "Gravity is stronger lower down, so things go faster there."] }, null, { mistake: "made-an-exception", work: ["The rule is about clocks.", "A body isn't a clock."] }],
      solution: ["A clock that's higher by H runs faster by the fraction g H/c².", "This isn't about gears. Atoms, hearts and cells all follow, because otherwise you could tell in a closed box how high up you are.", "So more time goes by for the body on the mountain than for the one by the sea.", "At 3,000 m it's about 10 microseconds a year."],
      sense: "In 80 years that's less than a thousandth of a second, so it's no reason to move to the sea.",
    },
    // Satellite clocks gain 46 microseconds a day from height and lose 7 from speed.
    "1g6n8aj": {
      idea: "clock-upstairs", level: 1,
      typed: [
        { value: 53, why: "You added the two. But speed makes a clock run slow, so it works against the height.", mistake: "wrong-way", work: ["46 + 7 = 53"] },
        { value: 46, why: "That's from the height alone. The satellite moves as well, and that costs 7.", mistake: "one-part-only", work: ["Only the height counts: 46"] },
        { value: 7, why: "That's what the speed takes away. The question asks how much of the gain is left.", mistake: "stopped-early", work: ["The loss is 7"] },
      ],
      solution: ["Height: up there time runs faster, so the clock gains, +46 microseconds a day.", "Speed: a moving clock runs slow, −7 microseconds a day.", "Together 46 − 7 = 39 microseconds a day."],
      sense: "The height wins, because these satellites fly very high. On a space station only 400 km up the speed wins, and its clocks run slow.",
    },
    // A ball must be back in your hand after 4 seconds.
    "1fsqppj": {
      idea: "own-time", level: 1,
      typed: [
        { value: 80, why: "That's how far something falls in 4 seconds. The ball only falls for half of the time, from the top.", mistake: "stopped-early", work: ["½ × 10 × 4² = 80 m"] },
        { value: 40, why: "At this height, gain and loss just cancel. The best height is halfway to it.", mistake: "stopped-early", work: ["g t²/4 = 10 × 16 / 4 = 40 m"] },
        { value: 5, why: "You have to square the time. t² is 16, not 4.", mistake: "wrong-power", work: ["10 × 4 / 8 = 5"] },
      ],
      solution: ["High up its clock gains, but going high means rushing, and that costs time. In between there's a best height, h = g t²/8.", "t² = 4 × 4 = 16.", "h = 10 × 16 / 8 = 20 m.", "Newton gives the same: from the top it falls for 2 seconds, and ½ × 10 × 2² = 20 m."],
      sense: "If you throw a ball so that it's back after 4 seconds, it really does go 20 m high, about as high as a six-story building.",
    },
    // In Einstein's picture, why does a dropped apple fall?
    j9q24e: {
      idea: "falling-free", level: 2, options: [{ mistake: "pull-kept", work: ["The Earth is heavy, so it pulls.", "The apple gives in to the pull."] }, { mistake: "rubber-sheet", work: ["Mass makes a dent in space.", "Things slide down into the dent."] }, null],
      solution: ["Ask what touches the apple once it has left your hand. Nothing does, so in Einstein's picture it's left alone.", "Anything that's left alone takes the path on which its own clock counts the most time.", "Near the Earth, time runs faster higher up. So on its way to the ground the apple gains the most by staying high at first and coming down faster and faster, exactly as Newton says.", "Then the ground gets in the way. From then on something does push the apple: the ground, upward."],
      sense: "A falling person feels nothing, and a standing person feels the floor. In this picture that's exactly how it should be.",
    },
    // Imagine a world with time and only two directions of space. How many equations?
    "100mtof": {
      idea: "ten-numbers", level: 1,
      typed: [
        { value: 9, why: "In a 3 by 3 table each pair is there twice. tx and xt are the same product.", mistake: "pairs-wrong", work: ["3 × 3 = 9"] },
        { value: 3, why: "Those are only the squares, or only the pairs. You need both kinds.", mistake: "pairs-wrong", work: ["tt, xx and yy make 3"] },
        { value: 10, why: "That's our own world, with three directions of space. This one has only two.", mistake: "one-part-only", work: ["Einstein's law has ten equations"] },
      ],
      solution: ["The parts are t, x and y.", "The squares are tt, xx and yy. That's 3.", "The pairs of different parts are tx, ty and xy. That's 3 more.", "Each product gives one equation, so 3 + 3 = 6."],
      sense: "For our world the same count gives 4 squares and 6 pairs, and those are the ten equations.",
    },
  },
};
