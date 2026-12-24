/** The coach for "Curved space": measuring from inside, what mass does to space, falling, clocks at different heights, and the path of most own time. */
import { area, type Case, fromCases, moving, slope, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { an, capital, many, num, PEOPLE, plus, round } from "../write";
import type { Random } from "../random";

const mistakes: Mistake[] = [
  {
    id: "needs-outside", habit: "viewpoint", name: "Wanted to look from outside",
    thinking: "Every curved thing you know lies in a room, and you see its shape by looking at it from there. So it seems that one has to step outside to tell, and that a curved space needs something around it.",
    why: [
      "Surveyors have never looked at your country from outside. Still they find that the angles between three far mountaintops add up to a little more than 180 degrees. They measured it from inside, standing on the ground.",
      "The bug on the ball never uses the room around the ball. All it has are distances and angles in its own surface. If these do not fit on a flat sheet, its world is curved, and nothing else is needed for that.",
    ],
    fix: "Ask what someone inside would find with rulers and angles. Curved means that these numbers do not follow the rules of a flat table.",
    always: "Ask what the bug can measure, not what you can see.",
  },
  {
    id: "bent-is-curved", habit: "picture", name: "Took bent or closed for curved",
    thinking: "A rolled-up sheet looks round to us, and walking around it brings you back to the start, as on a ball. Both remind you of a curved world, so you counted them as one.",
    why: [
      "Draw a triangle on a sheet of paper and roll the sheet up. No line got longer and no angle changed. For a bug on it everything is as it was on the table. Now press a piece of orange peel flat. It tears, because its distances do not fit on a table.",
      "Coming back only tells how the edges are joined. Tape the left edge of a sheet to the right one, and a straight walk brings you home, though nothing was stretched.",
    ],
    fix: "Ask whether the thing can be laid flat without stretching or tearing. If it can, it is flat for those who live on it.",
    always: "Press it flat in your mind. Only what tears is curved.",
  },
  {
    id: "flat-rule", habit: "limits", name: "Used a rule beyond its limits",
    thinking: "The rule is right where you learned it: 2 π r and 180 degrees on flat paper, one time and one density for everybody at everyday speeds, no difference inside a small box. The rule does not say where it stops, so it seems to hold everywhere.",
    why: [
      "Peel a round cap off an orange and press it flat. The rim splits open. It was too short for a flat disk with that radius. Or take a globe: from the pole to the equator, a quarter along it and back up is a triangle with three right angles, 270 degrees in all.",
      "With speed it is the same. At 0.6 of the speed of light a clock counts 4 seconds while ours counts 5, though at walking speed nobody would ever find a difference.",
    ],
    fix: "Ask for what the rule was made: flat, slow, small. If one of these fails, find out by how much the old rule is off.",
    always: "Flat, slow, small? If not, check the old rule first.",
  },
  {
    id: "average-is-all", habit: "part", name: "Took the average for everything",
    thinking: "The total is zero, or the average is, and zero usually means that nothing is there. That is a natural way to read it, as long as nobody mentions that several directions were added up.",
    why: [
      "Lend 4 dollars to one friend and borrow 2 from each of two others. Your balance is zero, and still three debts are open.",
      "Let go of a round cloud of marbles high above the Earth. As it falls, it gets longer up and down and thinner on both sides, and its volume stays the same. The three directions add up to zero, but a lot is happening to the cloud.",
    ],
    fix: "Ask what each direction does by itself before you add. A zero in total can hide a stretch one way and a squeeze another way.",
    always: "A zero average can hide large parts. Look at each direction.",
  },
  {
    id: "pull-kept", habit: "viewpoint", name: "Kept the pull in Einstein's picture",
    thinking: "The Earth pulls on things. That is how we all learned it, and it gives the right numbers. So the pull slips back in, even when the question is about the picture that does without it.",
    why: [
      "Let a phone with a motion sensor fall onto a pillow. During the fall the sensor shows zero: nothing acts on the phone. On the table it shows 9.8 m/s² upward, because the table pushes.",
      "In Einstein's picture the sensor is right. What falls is left alone. What gets pushed, all day long, is you on your chair.",
    ],
    fix: "Ask what touches the thing. If nothing does, it is left alone and takes its path of most own time. What rests on the ground is the one that is pushed.",
    always: "Falling is being left alone. Standing is being pushed.",
  },
  {
    id: "floats-no-gravity", habit: "cause", name: "Read floating as no gravity",
    thinking: "Near the Earth things drop to the floor, and far from everything they float. So floating seems to show that there is no gravity, and a stone that you let go should give the Earth away.",
    why: [
      "The space station circles only about 400 km up. The pull there is still nearly nine tenths of what it is here. On a tower of that height you could walk about almost as at home.",
      "Things float when the floor falls along with them. Cut the cable of an elevator and let go of your keys: they stay beside your hand, close to the ground as you are.",
    ],
    fix: "Ask how the floor moves. If the box falls as freely as the things in it, everything in it floats, however near the Earth is.",
    always: "Things drop only when the floor does not fall with them.",
  },
  {
    id: "made-an-exception", habit: "limits", name: "Made an exception",
    thinking: "The rule was found with falling stones and ticking clocks. Light has no weight to pull on, and a heart is no clock, so it is sensible to think that they are not concerned.",
    why: [
      "Suppose your heart did not follow. Then in a closed room you could compare it with your watch and know how high up the room is. But nothing done inside a small closed box can tell you that.",
      "Light has been tested. Stars near the edge of the Sun appear in slightly the wrong place during an eclipse, because their light is bent on its way past.",
    ],
    fix: "Take the word \"any\" seriously: no experiment of any kind. What holds for stones and clocks holds for light, atoms and bodies too.",
    always: "No exceptions: stones, light, clocks and hearts all follow.",
  },
  {
    id: "wrong-way", habit: "direction", name: "Turned the direction around",
    thinking: "You knew that there is a difference. Which way it goes is easy to turn around, because these effects are too small to be seen in daily life, and so no memory helps you.",
    why: [
      "Keep one sure case for each. Light that climbs has to pay for it, so it arrives upstairs with fewer waves in a second than the clock below claims to send. No wave gets lost, so the clock below is slow, and higher is faster.",
      "And someone who rushes away and comes back is younger than the one who waited. So moving is slower. Height and speed work against each other.",
    ],
    fix: "Get the size first. Then settle the direction by itself, with a case that you are sure of.",
    always: "Settle the direction by itself, with one case you are sure of.",
  },
  {
    id: "lost-power", habit: "units", name: "Lost a unit or a power of ten",
    thinking: "The numbers here lie far outside daily life, and there are many small steps: kilometers to meters, seconds to microseconds, degrees to radians, powers to add and to subtract. One slip, and the method is right but the size is not.",
    why: [
      "A clock on a mountain gains about 10⁻⁵ s in a year. Is that 10 milliseconds or 10 microseconds? Write 10⁻⁵ as 10 × 10⁻⁶. A microsecond is 10⁻⁶ s, so it is 10 microseconds.",
      "A test of the size helps too. If mountain clocks gained whole milliseconds a day, every phone network would have noticed it long before Einstein's theory was checked.",
    ],
    fix: "Turn everything into meters, kilograms and seconds first. Work with the powers of ten by themselves. Change to small units, or to degrees, only at the end.",
    always: "Meters and seconds first, small units last.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the fraction over",
    thinking: "You had the right numbers and put them together the wrong way around. That happens easily when a formula is new and the letters do not yet mean much.",
    why: [
      "Make one number huge and see where the answer goes. A larger ball is flatter, so the same triangle must have a smaller extra angle on it. If your way gives a larger one, it is turned over.",
      "The same with mass. More mass must bend space more. If twice the mass gives you half the effect, multiply and divide have changed places.",
    ],
    fix: "Say it in words before you calculate: more of this gives more, or less, of that.",
    always: "Make one number huge and watch which way the answer goes.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Gave a neighboring number",
    thinking: "What you worked out is a real quantity, and it belongs to this problem. But it is a number on the way, or the answer to the question next door, and it feels finished because it took some work.",
    why: [
      "A triangle with angles of 205 degrees in all is not 205 degrees too large. Its extra angle is 25. Both numbers are true, and only one of them was asked for.",
      "Units often show it. The area of a ball divided by 4 π is in square meters. A radius is in meters, so there is still a root to take.",
    ],
    fix: "Before you answer, say what your number is, with its unit. Then read the last sentence of the question again.",
    always: "Name your number, then read the last sentence once more.",
  },
  {
    id: "wrong-power", habit: "scaling", name: "Let it grow with the wrong power",
    thinking: "You let one thing grow with the other, which is right, but not in the right proportion. Growing evenly is what we expect from prices. With areas, volumes, falling and gravity a square or a cube comes in, and it is easily missed or put in the wrong place.",
    why: [
      "Roll a snowball twice as wide. It takes eight times as much snow, not twice. So it has eight times the mass, though it is only twice as wide.",
      "Or fall for twice as long. You get four times as far, because you also fall faster. Check a rule with a doubling before you trust it.",
    ],
    fix: "Find the power in the rule first: areas go with the square, volumes with the cube, a fall with the square of the time, what is left over in a falling box with one over the cube.",
    always: "Double one thing and ask: twice, four times or eight times?",
  },
  {
    id: "one-part-only", habit: "part", name: "Left out one part",
    thinking: "Several things go into the answer, and you used most of them. The missing one is easy to overlook, because the rest already gives a sensible-looking number.",
    why: [
      "The clocks of navigation satellites gain 46 microseconds a day by their height and lose 7 by their speed. Whoever sets them for the height alone is wrong by 7 microseconds every day. Light goes 2 km in that time.",
      "It is the same with a number in a formula. A 3 or a ½ that is left out changes the result as much as a wrong measurement would.",
    ],
    fix: "List what works for it and what works against it, with every number that belongs to each. Then calculate.",
    always: "Ask what else has a say before you write down the answer.",
  },
  {
    id: "pairs-wrong", habit: "adding", name: "Counted pairs twice or lost the squares",
    thinking: "A table with four rows and four columns has 16 places, so 16 looks right. Or \"products of two parts\" made you think of two different parts only, and the squares were left out.",
    why: [
      "Multiply it out with small numbers. (a + b) × (a + b) = a² + 2 a b + b². There are four little products, but a b and b a are the same one. So three different kinds are left, not four.",
      "And the squares are products too: a times a. Without them you would be left with a b alone, and (a + b)² is surely more than that.",
    ],
    fix: "Write the parts in a row. Count the squares first, one for each part. Then count each pair of different parts once.",
    always: "Squares first, then every pair once.",
  },
  {
    id: "rubber-sheet", habit: "picture", name: "Trusted the rubber sheet",
    thinking: "Books and films show a heavy ball on a rubber sheet, and a marble that rolls into the dent. The picture is easy to remember. It shows only space, though, and something in it still pulls the marble down.",
    why: [
      "Take the sheet along to a space station. There the marble does not roll into the dent any more. In the picture it was the real Earth under the table that pulled it. So the picture explains gravity by using gravity.",
      "It also leaves out time. An apple at rest goes nowhere in space, so bent space alone could not get it going. But it does move on through time, and time runs differently at different heights.",
    ],
    fix: "Think of space and time together. For slow things ask how fast clocks run at each height, and then look for the path of most own time.",
    always: "For slow things it is time that counts. Forget the dent.",
  },
  {
    id: "does-not-count", habit: "reading", name: "Used something that does not count",
    thinking: "The question mentions it, and things that are mentioned usually matter. In many other problems the size, the material or the weight does change the answer.",
    why: [
      "Drop a coin and a heavy book. They land together, though one weighs a hundred times as much. The weight was there to be seen, and it had no say.",
      "The same with the extra radius. Spread the same mass over a ball twice as wide, and it stays the same. Only the mass stands in the rule.",
    ],
    fix: "Look for the thing in the law. If it is not there, or if it cancels, leave it out of the calculation.",
    always: "Is it in the law? If not, leave it out.",
  },
];

/** One wrong number, and what was done to get it. */
const miss = (value: number, why: string, mistake: string, ...work: string[]) => ({ value, why, mistake, ...(work.length > 0 && { work }) });
/** A number in brackets when it is written as a power of ten, so that one can divide by it. */
const below = (n: number, digits = 3) => (num(n, digits).includes("×") ? `(${num(n, digits)})` : num(n, digits));
type Cases = Record<Level, (Case | ((r: Random) => Case))[]>;

/** Never leaves the surface: which of these things can be laid flat? */
const BENT = [["the label around a jar", "Take it off, and it lies flat on the table without a wrinkle"], ["a rolled-up carpet", "Rolled out it lies flat, and nothing in it was stretched"], ["a leaflet folded in three", "Folding stretches nothing. Open it, and it lies flat"], ["the cardboard tube of a paper towel roll", "Cut it open along its length, and it lies flat"], ["a flag that waves in the wind", "The cloth bends but does not stretch. Lay it on a table, and it is flat"], ["the paper sleeve around a coffee cup", "Take it off, and it lies flat on the table"]] as const;
const ROUND = [["the skin of an orange", "peel"], ["the shell of an egg", "shell"], ["the leather of a football", "leather"], ["the rind of a melon", "rind"], ["the glass of a light bulb", "glass"], ["the bowl of a spoon", "metal"], ["the top of a bicycle helmet", "plastic"]] as const;
const INSIDE: Cases = {
  1: [
    (r) => {
      const [one, two] = r.some(BENT, 2), [ball, stuff] = r.pick(ROUND), order = r.shuffle([one[0], two[0], ball]);
      return {
        question: `A bug visits three places: ${order[0]}, ${order[1]} and ${order[2]}. On which one can it find out with rulers and angles that its world is curved?`,
        right: [`On ${ball}`, `Press a piece of the ${stuff} flat, and it has to tear or stretch. Its distances do not fit on a table, and the bug can measure that.`],
        wrong: [one, two].map(([thing, why]) => [`On ${thing}`, `${why}. So every triangle and circle on it is as it would be on a table.`, "bent-is-curved"]),
        solution: ["The bug cannot see a shape. It has only distances and angles along the surface.", "Whatever can be laid flat without stretching has the distances and angles of a table. For the bug it is flat.", `Only ${ball} cannot be laid flat. There the angles of a triangle add up to more than 180 degrees.`],
        sense: "Wrapping paper goes smoothly around a tube and always makes creases on a ball.",
        because: "A flat sheet can be wrapped around the two others without one crease, and creases are what a bug would notice as wrong distances.",
      };
    },
    (r) => {
      const sum = r.pick([187, 194, 203, 212, 171, 165, 158]), more = sum > 180, who = r.pick(["Explorers on a foggy world", "Robots on a planet that is always covered with clouds", "Divers on the floor of a dark ocean world"]);
      return {
        question: `${who} lay out a huge triangle with exactly straight sides. Its angles add up to ${sum} degrees. What do they know about the ground there?`,
        right: [more ? "It is curved like a ball" : "It is curved like a saddle", more ? "More than 180 degrees in a triangle is the mark of a ball." : "Less than 180 degrees in a triangle is the mark of a saddle."],
        wrong: [["Nothing, for nobody has seen the ground from above", "They need no view from above. The angles were measured on the ground, and that is enough.", "needs-outside"], ["They have measured wrongly, for it is always 180", "It is 180 on a flat table. On curved ground a careful measurement gives something else.", "flat-rule"], [more ? "It is curved like a saddle" : "It is curved like a ball", more ? "On a saddle the lines run apart, and the corners get thinner. There it is less than 180." : "On a ball the sides bulge apart, and the corners get wider. There it is more than 180.", "wrong-way"]],
        solution: ["On a flat table the angles of a triangle add up to 180 degrees.", `Here it is ${sum}, which is ${Math.abs(sum - 180)} ${more ? "more" : "less"}. So the ground is not flat.`, more ? "Too much belongs to a ball: think of the triangle from the pole to the equator, with three right angles." : "Too little belongs to a saddle, where straight lines that start side by side run apart."],
        sense: "It takes a triangle that is large next to the curving, or the difference is too small to measure.",
        because: more ? "Cut a ball into eight equal triangles, and each has 270 degrees. Every smaller triangle on it lies between that and 180." : "A pointed star with thin corners is what you get when the sides bend inward, and on a saddle that is how straight sides look to us.",
      };
    },
    (r) => {
      const [who, near] = r.pick([["Two snails", "10 cm"], ["Two robots", "100 m"], ["Two ships", "50 km"], ["Two ants", "2 cm"]] as const), kind = r.int(0, 2);
      const seen = ["come closer and closer together", "drift farther and farther apart", "stay exactly as far apart as they were"][kind], right = ["Curved like a ball", "Curved like a saddle", "Flat, as far as they can tell"][kind];
      const wrong: Case["wrong"] = [["Curved like a ball", kind === 1 ? "On a ball they would come together, as two lines from the equator do on their way to the pole." : "On a ball they would come closer together. These two do not.", "wrong-way"], ["Curved like a saddle", "On a saddle they would run apart. That is not what happens here.", "wrong-way"], ["Flat, because both go straight", "Both go straight, that is true. But on a flat table two straight lines that start side by side stay side by side.", "flat-rule"]];
      return {
        question: `${who} set out side by side, ${near} apart, in exactly the same direction. Each goes perfectly straight. After a long way they find that they ${seen}. What is their world like?`,
        right: [right, ["Straight lines that start side by side come together only on something like a ball.", "Straight lines that start side by side run apart on something like a saddle.", "That is how straight lines behave on a table, on a tube and on a folded sheet."][kind]],
        wrong: wrong.filter(([text]) => text.split(",")[0] !== right.split(",")[0]),
        solution: ["On a flat table two straight lines that start side by side stay equally far apart.", `These two ${seen}.`, ["Think of a globe. Two lines that leave the equator straight to the north meet at the pole. So the world is like a ball.", "That is the opposite of a ball, where they meet. So the world is like a saddle.", "So nothing here speaks of a curvature."][kind]],
        sense: "Neither of them ever turned. It is the ground that brings them together or apart, or leaves them as they are.",
        because: ["All meridians on a globe are straight, all cross the equator at a right angle, and all of them meet at the pole.", "If they came together they would be on a ball, and if they kept their distance on a table, so only the third kind is left.", "Draw the two tracks on a sheet of paper. Nothing about them would have to be changed to make them fit."][kind],
      };
    },
    (r) => {
      const [place, side] = r.pick([["a soccer field", "60 m"], ["a school yard", "30 m"], ["a frozen lake", "400 m"], ["a parking lot", "80 m"]] as const), who = r.pick(PEOPLE);
      return {
        question: `${who} lays out a triangle with sides of ${side} on ${place}, measures the angles as well as anybody can, and finds 180 degrees. Does that show that the Earth is flat?`,
        right: ["No, the triangle is much too small to show it", "A small piece of any smooth surface looks flat. The extra angle is there, but far too small to measure."],
        wrong: [["Yes, 180 degrees means flat", "It means flat as far as this measurement can tell. The extra angle goes with the area, and this area is tiny next to the Earth.", "flat-rule"], ["No, because angles on the ground can never show it", "They can, if the triangle is large enough. Between far mountaintops the extra angle has been measured.", "needs-outside"]],
        solution: ["The extra angle of a triangle goes with its area.", "Even a triangle with sides of 1,000 km has only about 0.6 degrees too many on the Earth.", `With sides of ${side} it is many million times smaller, so 180 degrees is just what one expects to read.`],
        sense: "That is why nobody notices on a walk that the ground is round.",
        because: "A tiny piece of a globe and a tiny piece of a table fit on each other so well that no instrument can tell them apart.",
      };
    },
  ],
  2: [
    (r) => {
      const [who, thing, far] = r.pick([["An ant", "the label of a can", "24 cm"], ["A mite", "a rolled sheet of paper", "18 cm"], ["A ladybug", "a water pipe", "30 cm"], ["A beetle", "a smooth round post", "70 cm"]] as const);
      return {
        question: `${who} walks straight ahead on ${thing}. After ${far} it is back where it began, without having turned. What does that tell it about its world?`,
        right: ["That it closes on itself, but nothing yet about curvature", "Coming back says how the world is joined together. Triangles and circles there are still like those on a table."],
        wrong: [["That it is curved, for on a flat world nobody comes back", "Roll up a flat sheet and tape the edges together. Nothing was stretched, and yet a straight walk brings you back.", "bent-is-curved"], ["That it is a ball", "On a ball one comes back in every direction. Here the walk along the length never does, and the angles of a triangle still make 180 degrees.", "bent-is-curved"]],
        solution: ["Such a tube can be made from a flat sheet by joining two edges.", "Rolling stretches nothing, so all distances and angles on it stay as they were.", "The walk only shows that two edges have been joined. To learn about curvature the bug must measure a triangle or a circle, and here it finds nothing special."],
        sense: "In some old computer games you leave the screen on the right and come back on the left. The screen is flat all the same.",
        because: "Draw a circle with a compass on the sheet before you roll it. Its way around is still 2 π times its radius afterward.",
      };
    },
    (r) => {
      const [thing, tip, side] = r.pick([["an egg", "the pointed end", "the side"], ["a lemon", "one of its tips", "the side"], ["a pear", "the narrow top of its neck", "the wide bottom"], ["a rugby ball", "one of its points", "the middle"]] as const);
      return {
        question: `A bug draws two triangles of the same area on ${thing}, one at ${tip} and one at ${side}. Which one has the larger extra angle?`,
        right: [`The one at ${tip}`, "There the surface bends more sharply, like a small ball. The same area holds more extra angle on a small ball."],
        wrong: [[`The one at ${side}`, "There the surface is like a piece of a larger ball, and that is flatter.", "wrong-way"], ["Both have the same, because the areas are equal", "Equal areas have equal extra angles only where the curvature is equal too, as everywhere on one ball.", "one-part-only"], ["Neither has one, for triangles have 180 degrees", "That is so on a flat table. Every place that cannot be pressed flat has a curvature of its own.", "flat-rule"]],
        solution: ["The extra angle is the area times the curvature, 1/a² on a ball of radius a.", `At ${tip} the surface fits a small ball, at ${side} a larger one.`, "A small ball has a large 1/a². So with equal areas the sharper place has the larger extra angle."],
        sense: "One number for each place: that is what curvature is.",
        because: `Press the skin from ${tip} flat, and it tears more than a piece of the same size from ${side}.`,
      };
    },
    (r) => {
      const [small, large] = r.pick([["a village", "a whole continent"], ["a city park", "the whole Pacific"], ["an island 5 km long", "all of Asia"], ["a harbor", "the North Atlantic"]] as const);
      return {
        question: `A good map of ${small} on flat paper has all distances right. A flat map of ${large} never has. Why?`,
        right: ["The Earth's surface is curved, and only a small piece of it is nearly flat", "The distances themselves do not fit on a flat sheet. For a small piece the misfit is too small to matter."],
        wrong: [["Large areas have not been measured well enough", "They are known to the meter. Better measurements would only show more clearly that they do not fit.", "flat-rule"], ["Paper is flat, and to see the true shape one must look from space", "Looking from space is not needed. The list of distances between the towns is enough to show that no flat map can be right.", "needs-outside"]],
        solution: ["Take the distances between all towns, measured along the ground. No picture from space is needed for that.", `For ${large} these numbers contradict each other on a flat sheet, just as orange peel tears when you press it flat.`, `For ${small} the misfit is far below the width of a line on the map.`],
        sense: "That is why Greenland looks as large as Africa on many maps. In truth it is about 14 times smaller.",
        because: "Every way of making such a map stretches something. One can choose what to spoil, distances, angles or areas, but not avoid it.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), far = r.pick([50, 80, 100, 150]), hill = r.chance(0.5);
      return {
        question: `${who} drives a pole into ${hill ? "the top of a hill that is round like the cap of a ball" : "the middle of a mountain pass that is shaped like a saddle"}. All around it a fence is set up, everywhere ${far} m from the pole, measured along the ground. How much fence is needed, compared with a level meadow?`,
        right: [hill ? "Less" : "More", hill ? "Along the ground the way from the top runs over the bulge. The circle is smaller than one with that radius on a meadow." : "The fence has to go up and down twice on its way around, and that makes it longer."],
        wrong: [[hill ? "More" : "Less", hill ? "There is more ground than one sees from above, that is true. But the radius is measured along that ground too." : "That would be so on a round hilltop. On a saddle the circle goes up and down.", "wrong-way"], [`The same, 2 π × ${far} m`, "That rule belongs to flat ground. Here the ground cannot be laid flat without tearing.", "flat-rule"]],
        solution: [`On a level meadow the fence would be 2 π × ${far} = ${num(2 * Math.PI * far)} m long.`, hill ? "On the hill the radius runs down along the bulge. From above the circle looks smaller than its radius along the ground would allow." : "On the pass the ground rises to two sides and falls to the two others. The fence follows it up and down.", hill ? "So the hill needs less fence, as on the bug's ball." : "So the pass needs more fence, as on the bug's saddle."],
        sense: hill ? "If the hill were a whole ball and the fence went far enough around, it would shrink to nothing on the other side." : "A lettuce leaf shows it: its edge is too long to lie flat, so it goes in waves.",
        because: hill ? "Put a round paper disk of that radius on the hilltop. Its edge is too long and makes folds." : "Put a round paper disk of that radius on the pass. Its edge is too short and tears.",
      };
    },
  ],
  3: [
    (r) => {
      const side = r.pick([20, 40, 60, 100, 200]), flat = (side * Math.sqrt(3)) / 2, kind = r.int(0, 2), share = r.pick([0.6, 0.7, 0.8, 0.9]);
      const high = kind === 2 ? flat : kind === 0 ? (side / share) * Math.acos(Math.cos(share) / Math.cos(share / 2)) : (side / share) * Math.acosh(Math.cosh(share) / Math.cosh(share / 2));
      const right = ["Their land is curved like a ball", "Their land is curved like a saddle", "Their land is flat, as far as this shows"][kind];
      const all: Case["wrong"] = [["Their land is curved like a ball", kind === 2 ? "On a ball the way to the middle would be longer than on a flat map. Here it is just the flat value." : "On a ball the side bulges away from the third village, and the way to its middle gets longer. Here it is shorter.", "wrong-way"], ["Their land is curved like a saddle", kind === 2 ? "On a saddle the way to the middle would be shorter than on a flat map. Here it is just the flat value." : "On a saddle the sides bend inward, and the way to the middle gets shorter. Here it is longer.", "wrong-way"], ["Four distances cannot tell, somebody has to look from above", "They can. Try to draw the four villages on a sheet with these distances, and it either works or it does not.", "needs-outside"]];
      return {
        question: `On an unknown little world three villages A, B and C lie ${side} km from each other, measured along the ground. A well stands halfway between A and B. From C to the well it is ${num(high)} km. On a flat map it would be ${num(flat)} km. What follows?`,
        right: [right, ["The way to the middle is too long for a flat map. That happens where the sides bulge outward, as on a ball.", "The way to the middle is too short for a flat map. That happens where the sides bend inward, as on a saddle.", "All the distances fit on a flat sheet, so nothing here speaks of a curvature."][kind]],
        wrong: all.filter(([text]) => text !== right),
        solution: [`On a flat sheet the three villages make a triangle with equal sides. The way from C to the middle of AB is √(${side}² − ${side / 2}²) = ${num(flat)} km.`, `The villagers measure ${num(high)} km.`, ["Test it on a globe: pole, and two points on the equator a quarter apart. All sides are 10,000 km, and so is the way from the pole to the middle. Flat would be 8,660. So a ball gives too much, as here.", "On a globe it comes out too long: 10,000 km instead of 8,660. Here it is too short, so it is the opposite of a ball, a saddle.", "It is the same number, so the four places fit on a flat map."][kind]],
        sense: "Four places are enough. With three any distances fit on a flat sheet, because a triangle can always be drawn.",
        because: "Lay four strings of these lengths on a table. Either the fourth one fits between C and the middle, or it is too long or too short, and that shows which way the land curves.",
      };
    },
    (r) => {
      const [ring, hole] = r.pick([["a swimming ring", "facing the hole"], ["a doughnut", "facing the hole"], ["the inner tube of a tire", "facing the hub"], ["a bagel", "facing the hole"]] as const), less = r.chance(0.6);
      return {
        question: `A bug lives on ${ring}. Where does it find triangles whose angles add up to ${less ? "less" : "more"} than 180 degrees?`,
        right: [less ? `On the inner side, ${hole}` : "On the outer side", less ? "There the surface bends one way around the ring and the other way around the tube. That is a saddle." : "There the surface bends the same way in both directions, as a ball does."],
        wrong: [[less ? "On the outer side" : `On the inner side, ${hole}`, less ? "There the surface bends the same way in both directions, like a ball. Triangles have too much there." : "There it bends two opposite ways, like a saddle. Triangles have too little there.", "wrong-way"], ["Nowhere, for a triangle always has 180 degrees", "That is the rule for a flat table. A piece of a ring cannot be pressed flat, so its triangles follow other rules.", "flat-rule"]],
        solution: ["Look at how the surface bends in two directions at a right angle.", "On the outer side it bends away from you in both directions, like a ball: more than 180 degrees.", "On the side at the hole it bends away around the tube, but toward you along the ring. That is a saddle: less than 180 degrees."],
        sense: "In between, on the top of the ring, there is a line where the curvature is zero.",
        because: "Paint the ring and peel the dry paint off. A piece from the outer half tears when you press it flat, and a piece from the inner half folds up in waves. These are the marks of a ball and of a saddle.",
      };
    },
    (r) => {
      const [hat, tip] = r.pick([["a paper hat shaped like a cone", "tip"], ["a paper cone for roasted nuts", "tip"], ["a cone rolled from a round sheet with a wedge cut out", "point"]] as const);
      return {
        question: `On ${hat} a bug finds that every triangle has 180 degrees, unless the ${tip} lies inside it. Then it has more. Where is this world curved?`,
        right: [`Only at the ${tip}`, "Everywhere else the paper is a piece of a flat sheet. All of the extra angle sits in the one point where the wedge was taken out."],
        wrong: [["Everywhere, for it looks round from outside", "It looks round to us. But away from the point it is rolled paper, and rolling stretches nothing.", "bent-is-curved"], ["Nowhere, since it is made of flat paper", `Small triangles away from the ${tip} agree with that. But circles around the ${tip} are too short, because a wedge is missing.`, "flat-rule"]],
        solution: ["A cone can be cut along one side and laid flat. So away from the point everything is as on a table.", `Around the ${tip} a wedge is missing. A circle there has less than 2 π r around.`, `So the curvature is zero everywhere except at the ${tip}, and there it is all in one place.`],
        sense: "Our space is a little like that around a mass: outside there is no extra radius in any small ball, and still the mass inside can be noticed by going around it.",
        because: `Two bugs that pass the ${tip} on different sides, both going straight, meet behind it. Two that pass on the same side stay side by side.`,
      };
    },
    (r) => {
      const [cold, where] = r.pick([["a block of ice", "under its middle"], ["a cold pipe", "against its middle from below"], ["a cooling pad", "under its center"]] as const);
      return {
        question: `Now the bugs' metal tray has ${cold} ${where}, and its rim stays warm. Rulers, bugs and all else shrink in the cold by the same share. A bug draws a circle around the middle. How does the way around compare with 2 π times the measured radius?`,
        right: ["It is less, as on a ball", "Near the middle the rulers are short, so many fit along the radius. Along the warm rim they are long, and few fit."],
        wrong: [["It is more, as on a saddle", "That is the tray with the candle. Here cold and warm have changed places, and so everything is turned around.", "wrong-way"], ["It is just 2 π, for the tray is flat", "For us it is flat. The bug counts rulers, and they do not have the same length everywhere.", "needs-outside"]],
        solution: ["Along the radius the bug passes the cold middle. The rulers are short there, so it counts many of them: a long radius.", "Along the rim the rulers are warm and long. It counts few of them: a short way around.", "A long radius and a short way around: less than 2 π r. For the bug this world is like a ball."],
        sense: "The bug cannot tell the cold from a curvature, and it need not. What it measures is what counts.",
        because: "Draw the straight way between two points on the rim. It bends outward along the warm rim, where fewer rulers are needed, just as great circles bulge outward on a ball.",
      };
    },
    (r) => {
      const R = r.pick([1, 2, 5, 10]), big = r.chance(0.7), share = r.pick([0.01, 0.02, 0.03]), found = round(R * (big ? 1 + share : 1 - share), 4);
      return {
        question: `Far out in space somebody measures a ball. Its surface is as large as that of a flat ball with a radius of ${R} m. But through a hole to the center the radius is ${num(found, 4)} m. What does this say, and what is it curved into?`,
        right: [`Space in there is curved, like a ${big ? "ball" : "saddle"} on average, and it need not be curved into anything`, `The radius is too ${big ? "long" : "short"} for the surface. That is all that curved means, and it was measured from inside.`],
        wrong: [["Nothing, since we cannot see space from outside", "No view from outside is needed. The bug on its ball had none either.", "needs-outside"], ["Space is flat, and the hole was drilled crooked", "One can check that. If a straight hole still gives this radius, it is the flat rule that fails.", "flat-rule"], [`Space in there is curved like a ${big ? "saddle" : "ball"} on average, into a fourth direction`, `It is the other way around: the radius is too ${big ? "long, which fits a ball" : "short, which fits a saddle"}. And no further direction is needed.`, "wrong-way"]],
        solution: [`From the surface one expects a radius of ${R} m, for in flat space A = 4 π r².`, `The ruler shows ${num(found, 4)} m, so the extra radius is ${num(found - R)} m.`, `Too ${big ? "much" : "little"} radius for the surface is what the bug finds on a ${big ? "ball" : "saddle"}.`, "All of it was measured inside. The word curved needs nothing around it."],
        sense: "Around the Earth the difference is only 1.5 mm. Here it would be enormous.",
        because: "The bug's circle on the ball had a long radius for a short way around, and the bug never needed to know that there is a room around its ball.",
      };
    },
  ],
};

const fromInside: Idea = {
  id: "from-inside", name: "Curved, measured from inside", concept: true,
  spot: "A bug, a surveyor or an astronaut lives in some world, and you are asked whether it is curved, or how one could find out without leaving it.",
  teach: [
    "Write down four distances on a globe. From the North Pole to a town P on the equator: 10,000 km. To a town Q, a quarter of the way along the equator: 10,000 km. From P to Q: again 10,000 km. And from the pole to the point in the middle between P and Q: also 10,000 km, since that point lies on the equator too.",
    "Now try to draw this on paper. Three points, each 10,000 from the others, make a triangle with equal sides. In it the way from one corner to the middle of the opposite side is 8,660, not 10,000. There is no way to draw it. No picture from space was needed. The list of distances alone shows that these places do not lie on a flat sheet.",
    "That is all that curved means: the distances do not fit on a flat table. A label on a jar looks round to us, but its distances do fit. Take it off, and it lies flat. The skin of an orange tears.",
    "The smaller the piece, the better it fits. So a bug that wants to know must measure something large, a big triangle or a big circle.",
  ],
  see: {
    demo: { plot: "bugcircle" },
    guess: "A bug draws a circle with a radius of 1. Its rulers are good to one part in a hundred. Set the bug's circle to 1 and the ball to 4, and compare around ÷ radius with 6.28. Then make the ball 20. On which ball can the bug tell that its world is round? And how large must its circle be on the larger ball?",
    saw: "On the ball of 4 it finds 6.22 instead of 6.28, just enough to notice. On the ball of 20 it finds 6.28 and sees nothing. There it needs a circle with a radius of 5 to get 6.22. Five times the ball, five times the circle: only the size of the circle next to the ball counts.",
  },
  plan: [
    "Forget what you see from outside. What can be measured along the surface: angles, distances, circles?",
    "Can it be laid flat without stretching or tearing? Then it is flat for the bug, however it looks.",
    "Too much in the corners, or too little around: like a ball. The other way: like a saddle.",
    "Is the triangle or circle large enough to show anything?",
  ],
  say: {
    ask: "How can space be curved, if there is nothing outside that it could be curved into?",
    points: ["Curved is a statement about measurements inside", "Distances and angles do not follow the rules of a flat table", "A bug on a ball finds this out without knowing of any room around the ball", "So no outside is needed"],
    model: "Curved does not mean bent into something. It means that distances and angles do not follow the rules of a flat table. A bug on a ball can find this out with rulers alone: its big triangles have too many degrees and its circles are too short. It never uses the room around the ball and need not know that there is one. We measure our space in the same way, from inside.",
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
  spot: "A circle or a triangle on a ball is given with numbers: its radius, its way around, its area, its angles. Something of these, or the size of the ball, is asked.",
  teach: [
    "Cut a round cap off an orange and press it flat on the table. The middle lies down well, but the rim splits, and gaps open like a star. The way from the middle to the rim is what it was. The rim is too short for a flat disk with this radius, and the gaps together are just what is missing.",
    "A small cap hardly splits at all. The share that is missing goes with the square of the radius: r²/(6 a²), if a is the radius of the ball. A cap half as wide lacks only a quarter of that share. (This is good up to about half of a. For very large circles count directly: the equator is 4 times its distance from the pole.)",
    "With triangles it is the corners that tell. Lay two triangles side by side to make a larger one, and their extra angles add up, just as their areas do. So the extra angle must go with the area. On a ball it is area / a², counted in radians. One radian has 57.3 degrees.",
    "On a saddle it is the same with the sign turned around: too much rim, and too little in the corners.",
  ],
  see: {
    demo: { plot: "bugcircle" },
    guess: "Leave the ball at 6.5. For a circle with the radius 5 the bug finds 5.68 where a table gives 6.28, so 0.6 is missing. Halve the bug's circle to 2.5. How much will be missing then: 0.3, or less? Then try a radius of 10.",
    saw: "At 2.5 it reads 6.13, and only 0.15 is missing: a quarter, not half. So the misfit goes with the square of the circle's size. At 10 the bug is nearly at the equator of its ball, and the number has fallen to 4.08.",
  },
  plan: [
    "Write down what a flat table would give: 2 π r, or 180 degrees for a triangle.",
    "Take the difference between that and what was measured.",
    "For triangles: extra angle = area / a², in radians. Times 57.3 gives degrees.",
    "For circles that are not too large: the missing share of the way around is r²/(6 a²).",
    "Check with a huge ball: everything extra or missing must get small.",
  ],
  say: {
    ask: "Why does a big triangle on the Earth have more than 180 degrees, and a small one hardly any more?",
    points: ["The extra angle goes with the area", "Cut a triangle in two, and the extra angles of the parts add up to the whole", "A small area next to the size of the Earth has a tiny extra angle", "The triangle from the pole to the equator has 90 degrees extra"],
    model: "If I cut a triangle into two, the extra angles of the parts add up to that of the whole, just as the areas do. So every piece of ground brings its own small share. A triangle with a large area collects a lot of it. From the pole to the equator and back it is 90 degrees. A triangle in a field has nearly no area next to the Earth, so nearly nothing is collected.",
  },
  step: "How curved is it here?",
  make: (r, level): Made | null => {
    if (level === 1) {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [who, thing, a] = r.pick([["An ant", "a beach ball", 20], ["A ladybug", "a soccer ball", 11], ["A spider", "a globe", 15], ["A snail", "a large melon", 12], ["A beetle", "a balloon", 14]] as const), far = r.int(8, Math.round(1.9 * a)), flat = 2 * Math.PI * far, found = round(walkAround(far, a), 4), gone = flat - found;
        if (gone < 0.07 * flat) return null;
        return {
          question: `${who} on ${thing} marks all points that are ${far} cm from its starting point, measured along the surface. The circle turns out to be ${num(found, 4)} cm around. How much is missing, compared with a circle of this radius on a table?`,
          right: { value: gone, why: `On a table it would be 2 π × ${far} = ${num(flat, 4)} cm. So ${num(flat, 4)} − ${num(found, 4)} = ${num(gone)} cm are missing.` },
          wrong: [
            miss(flat, "That is what a table would give. The question is by how much the measured circle falls short of it.", "stopped-early", `2 π × ${far} = ${num(flat, 4)} cm`),
            miss(far - found / (2 * Math.PI), "That is how much radius is left over. The question asks for the missing piece of the way around.", "stopped-early", `${num(found, 4)} / (2 π) = ${num(found / (2 * Math.PI), 4)} cm`, `${far} − ${num(found / (2 * Math.PI), 4)} = ${num(far - found / (2 * Math.PI))} cm`),
            miss(0, "2 π r holds on a table. On a ball the circle comes out shorter, and here it has been measured.", "flat-rule", "A circle always has 2 π r"),
          ],
          typed: { unit: "cm", hint: "What would the way around be on a table? Take away what was measured." },
          solution: [`On a table the way around would be 2 π r = 6.283 × ${far} = ${num(flat, 4)} cm.`, `The measured ${num(found, 4)} cm are less, as it must be on a ball.`, `Missing: ${num(flat, 4)} − ${num(found, 4)} = ${num(gone)} cm.`],
          sense: `That is ${num((100 * gone) / flat, 2)}% of the flat value. If you cut out this cap and pressed it flat, the gaps at the rim would add up to ${num(gone)} cm.`,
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
          miss(sum, `${sum} is the sum of all three angles. A flat triangle has 180 of them too, so only the rest is extra.`, "stopped-early", `${one} + ${two} + ${three} = ${sum}`),
          miss(Math.abs(sum - 360), "360 degrees belong to a flat figure with four corners. A triangle has 180.", "flat-rule", `360 and ${sum} differ by ${Math.abs(sum - 360)}`),
          miss(over / 3, "The extra angle belongs to the triangle as a whole. It is not shared among the corners.", "stopped-early", `${over} / 3 = ${num(over / 3)}`),
        ],
        typed: { unit: "degrees", hint: "Add up the three angles. How many would a flat triangle have?" },
        solution: [`Add up: ${one} + ${two} + ${three} = ${sum} degrees.`, "A flat triangle has 180 degrees.", `The extra angle is ${sum} − 180 = ${over} degrees.`],
        sense: over > 60 ? "That is a very large triangle. The one from the pole down to the equator and back has 90 degrees extra." : `The triangle from the pole to the equator has 90 extra and covers an eighth of the ball. This one covers ${num((100 * over) / 720, 2)}% of its ball.`,
        // Another way: cut it in two at the first corner. The feet of the cut stand on a straight line and add 180, and each part gives back 180.
        proof: () => { const cut = one * 0.4, foot = 70, first = cut + two + foot - 180, second = one - cut + three + (180 - foot) - 180; return first + second; },
      };
      const k = r.pick([2, 3, 4, 5, 6, 8]), e = r.pick([0.4, 0.5, 0.6, 0.8, 1.2, 1.5, 2, 2.5, 3]), first = r.pick([200, 300, 500, 600, 800]) * 1000, bigger = r.chance(0.6), [from, to] = bigger ? [first, k * first] : [k * first, first], have = bigger ? e : round(k * e, 4), want = bigger ? k * e : e;
      return {
        question: `On some planet a triangle with an area of ${num(from)} square km has angles that add up to ${num(180 + have, 6)} degrees. How large is the extra angle of a triangle with ${num(to)} square km on the same planet, in degrees?`,
        right: { value: want, why: `The first has ${num(have)} degrees extra. The second has ${bigger ? `${k} times` : `1/${k} of`} the area, so ${bigger ? `${k} times` : `1/${k} of`} the extra angle: ${num(want)} degrees.` },
        wrong: [
          miss(have, "The planet is the same, but the triangle is not. The extra angle goes with its area.", "one-part-only", `The extra angle stays ${num(have)}`),
          miss(bigger ? k * k * e : e / k, "You used the square. But the extra angle goes with the area itself, and in the area the square of the sides is already included.", "wrong-power", bigger ? `${num(have)} × ${k}² = ${num(k * k * e)}` : `${num(have)} / ${k}² = ${num(e / k)}`),
          miss(bigger ? e / k : k * k * e, `The second triangle is ${bigger ? "larger" : "smaller"}, so its extra angle must be ${bigger ? "larger" : "smaller"} too.`, "upside-down", bigger ? `${num(have)} / ${k} = ${num(e / k)}` : `${num(have)} × ${k} = ${num(k * k * e)}`),
        ],
        typed: { unit: "degrees", hint: "First find the extra angle of the first triangle. Then compare the areas." },
        solution: [`The first triangle has ${num(180 + have, 6)} − 180 = ${num(have)} degrees extra.`, `The extra angle goes with the area, and the second area is ${bigger ? `${k} times` : `1/${k}`} as large.`, `${num(have)} ${bigger ? "×" : "/"} ${k} = ${num(want)} degrees.`],
        sense: "Think of the large triangle as cut into pieces like the small one. Each piece brings its own extra angle.",
        proof: () => { const a = solve((q) => have - sliceAngle(from, q), 300, 3e5); return sliceAngle(to, a); },
      };
    }
    if (level === 2) {
      const [world, a] = r.pick(BALLS), size = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30]) * 1e5, e = (size / (a * a)) * TURN;
      if (r.chance(0.5)) return {
        question: `Surveyors on ${world} (radius ${num(a)} km) measure a triangle with an area of ${num(size)} square km. By how many degrees do its angles go over 180?`,
        right: { value: e, why: `${num(size)} / ${num(a)}² = ${num(size / (a * a), 4)} radians, and one radian has 57.3 degrees: ${num(e)} degrees.` },
        wrong: [
          miss(size / (a * a), "That is the extra angle in radians. Multiply by 57.3 to get degrees.", "lost-power", `${num(size)} / ${num(a)}² = ${num(size / (a * a), 4)}`),
          miss((size / a) * TURN, "You divided by the radius only once. Area divided by a length is still a length, not an angle.", "wrong-power", `${num(size)} / ${num(a)} = ${num(size / a, 5)}`, `${num(size / a, 5)} × 57.3 = ${num((size / a) * TURN)}`),
          miss(180 + e, "That is the whole sum. The question asks only for what goes over 180.", "stopped-early", `180 + ${num(e, 5)} = ${num(180 + e, 5)}`),
          miss(((a * a) / size) * TURN, "The fraction is turned over. A larger triangle must have more extra angle, not less.", "upside-down", `${num(a)}² / ${below(size)} = ${num((a * a) / size, 5)}`),
        ],
        typed: { unit: "degrees", hint: "Divide the area by the square of the radius. That gives radians, and one radian has 57.3 degrees." },
        solution: [`The extra angle is the area divided by a²: ${num(a)}² = ${num(a * a, 5)} square km.`, `${num(size)} / ${below(a * a, 5)} = ${num(size / (a * a), 4)} radians.`, `In degrees: ${num(size / (a * a), 4)} × 57.3 = ${num(e)}.`],
        sense: `An eighth of ${world} would have 90 degrees extra. This triangle covers only ${num((100 * size) / (4 * Math.PI * a * a), 2)}% of the whole surface.`,
        proof: () => sliceAngle(size, a),
      };
      const [moon, true_] = r.pick([["Titan", 2575], ["Io", 1822], ["Europa", 1561], ["Ganymede", 2634], ["Callisto", 2410], ["Triton", 1353], ["Pluto", 1188], ["the dwarf planet Ceres", 470], ["an unknown moon", 900], ["an unknown planet", 4200], ["a planet of another star", 8500]] as const), land = round(true_ ** 2 * r.pick([0.05, 0.08, 0.1, 0.15, 0.2, 0.25, 0.3]), 2), extra = round((land / true_ ** 2) * TURN, 3), out = Math.sqrt((land * TURN) / extra);
      return {
        question: `On ${moon.replace("an unknown", "a newly found")} three straight tracks enclose a triangle of ${num(land)} square km. Its angles add up to ${num(180 + extra, 6)} degrees. How large is its radius, in km?`,
        right: { value: out, why: `The extra angle is ${num(extra, 5)} / 57.3 = ${num(extra / TURN, 5)} radians. So a² = ${num(land)} / ${num(extra / TURN, 5)}, and the root is ${num(out)} km.` },
        wrong: [
          miss(Math.sqrt(land / extra), "The extra angle went in as degrees. The rule needs radians.", "lost-power", `√(${num(land)} / ${num(extra, 5)}) = ${num(Math.sqrt(land / extra))}`),
          miss((land * TURN) / extra, "That is a², in square km. The root is still missing.", "stopped-early", `${num(land)} / ${num(extra / TURN, 5)} = ${num((land * TURN) / extra)}`),
          miss(Math.sqrt(land), "That is about the width of the triangle. It says nothing about the ball until you use the angles.", "one-part-only", `√${below(land)} = ${num(Math.sqrt(land))}`),
          miss(Math.sqrt((land * TURN) / (180 + extra)), "You used the whole sum of the angles. Only what goes over 180 has to do with the curving.", "flat-rule", `${num(180 + extra, 6)} / 57.3 = ${num((180 + extra) / TURN, 5)}`, `√(${num(land)} / ${num((180 + extra) / TURN, 5)}) = ${num(Math.sqrt((land * TURN) / (180 + extra)))}`),
        ],
        typed: { unit: "km", hint: "Extra angle in radians = area / a². Solve it for a²." },
        solution: [`Extra angle: ${num(180 + extra, 6)} − 180 = ${num(extra, 5)} degrees, and ${num(extra, 5)} / 57.3 = ${num(extra / TURN, 5)} radians.`, `This is area / a², so a² = ${num(land)} / ${num(extra / TURN, 5)} = ${num((land * TURN) / extra)} square km.`, `The root gives a = ${num(out)} km.`],
        sense: "Nobody had to fly around it. One triangle on the ground gives the size of the whole ball.",
        proof: () => solve((q) => extra - sliceAngle(land, q), 100, 50000),
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [thing, a] = r.pick([["a balloon", 14], ["a beach ball", 20], ["a yoga ball", 32], ["a round water tank", 90], ["a round street lamp", 25], ["a stone ball in a park", 60]] as const), far = Math.round(a * r.pick([0.32, 0.36, 0.4, 0.45, 0.5])), flat = 2 * Math.PI * far, found = round(walkAround(far, a), 5), share = 1 - found / flat, out = far / Math.sqrt(6 * share);
      return {
        question: `A tiny robot sits on ${thing}. It draws a circle with a radius of ${far} cm along the surface, and measures ${num(found, 5)} cm around. How large is the radius of the ball, in cm? (The missing share of the way around is r²/(6 a²).)`,
        right: { value: out, why: `A table would give ${num(flat, 5)} cm. The missing share is ${num(share, 5)}, so a² = ${far}² / (6 × ${num(share, 5)}), and a is about ${num(out)} cm.` },
        wrong: [
          miss(found / (2 * Math.PI), "That is the radius a flat circle would have with this way around. The ball itself is larger.", "flat-rule", `${num(found, 5)} / (2 π) = ${num(found / (2 * Math.PI))} cm`),
          miss(far / Math.sqrt(share), "The 6 was left out.", "one-part-only", `${far} / √${num(share, 5)} = ${num(far / Math.sqrt(share))} cm`),
          miss(far / (6 * share), "The missing share goes with the square of r / a, so there is a root to take.", "wrong-power", `${far} / (6 × ${num(share, 5)}) = ${num(far / (6 * share))} cm`),
        ],
        typed: { unit: "cm", hint: "What would a table give? Which share of that is missing? Set it equal to r²/(6 a²)." },
        solution: [`On a table: 2 π × ${far} = ${num(flat, 5)} cm.`, `Missing: ${num(flat, 5)} − ${num(found, 5)} = ${num(round(flat, 5) - found, 4)} cm. As a share of ${num(flat, 5)} that is ${num(share, 5)}.`, `So ${far}² / (6 a²) = ${num(share, 5)}, and a² = ${far * far} / (6 × ${num(share, 5)}) = ${num((far * far) / (6 * share))}.`, `The root gives a = ${num(out)} cm.`],
        sense: "The robot never left the surface and never saw the ball as a whole. Two lengths were enough.",
        proof: () => solve((q) => found - walkAround(far, q, 1200), far, 40 * far),
      };
    }
    if (kind === 1) {
      const [world, a] = r.pick(BALLS), far = r.pick([400, 500, 600, 800, 1000, 1200, 1500, 2000].filter((q) => q < 0.35 * a)), extra = far ** 3 / (6 * a * a), across = r.chance(0.5), value = across ? 2 * Math.PI * extra : extra;
      return {
        question: `On ${world} (radius ${num(a)} km) you draw a circle with a radius of ${num(far)} km, measured along the ground. ${across ? "How many kilometers shorter than on a flat map is the way around it?" : "How many kilometers longer is this radius than the one you would guess from the way around, divided by 2 π?"}`,
        right: { value, why: across ? `The missing share is r²/(6 a²) = ${num((far / a) ** 2 / 6, 4)}, and of ${num(2 * Math.PI * far, 5)} km that is ${num(value)} km.` : `The guess is too short by r³/(6 a²) = ${num(value)} km.` },
        wrong: [
          across ? miss(extra, "That is the extra radius. The way around is short by 2 π times as much.", "stopped-early", `${num(far)}³ / (6 × ${num(a)}²) = ${num(extra, 5)} km`) : miss(2 * Math.PI * extra, "That is what is missing on the way around. For the radius, divide it by 2 π.", "stopped-early", `2 π × ${num(extra, 5)} = ${num(2 * Math.PI * extra)} km`),
          miss(value * 6, "The 6 was left out. It comes from sin s ≈ s − s³/6.", "one-part-only", `${across ? "2 π × " : ""}${num(far)}³ / ${num(a)}² = ${num(value * 6)} km`),
          miss((value * a) / far, "One power of r / a is missing. The share that is missing goes with the square of it.", "wrong-power", `r / (6 a) = ${num(far / (6 * a), 5)}`, `${num(far / (6 * a), 5)} × ${across ? num(2 * Math.PI * far, 5) : num(far)} = ${num((value * a) / far)} km`),
          miss(0, "On a map it would be so. But ground on a ball does not fit on a map, and the misfit is asked for.", "flat-rule", "The way around is 2 π r"),
        ],
        typed: { unit: "km", hint: `The missing share is r²/(6 a²). It is the same share for the way around and for the radius.` },
        solution: [`Compare the circle with the ball: r / a = ${num(far)} / ${num(a)} = ${num(far / a, 5)}.`, `The share that is missing is a sixth of its square: ${num(far / a, 5)}² / 6 = ${num((far / a) ** 2 / 6, 4)}.`, across ? `On a flat map the way around would be 2 π × ${num(far)} = ${num(2 * Math.PI * far, 5)} km.` : `Of the ${num(far)} km of radius this share is extra.`, across ? `${num((far / a) ** 2 / 6, 4)} × ${num(2 * Math.PI * far, 5)} = ${num(value)} km are missing.` : `${num((far / a) ** 2 / 6, 4)} × ${num(far)} = ${num(value)} km.`],
        sense: `That is only ${num((100 * far * far) / (6 * a * a), 2)}% of it. No wonder that a map of a country works so well.`,
        proof: () => (across ? 1 : 1 / (2 * Math.PI)) * (2 * Math.PI * far - walkAround(far, a, 20000)),
      };
    }
    const [world, a] = r.pick(BALLS), n = r.pick([4, 5, 6]), flat = (n - 2) * 180, each = flat / n, bit = r.pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5]), over = n * bit, size = (over / TURN) * a * a, shape = ["", "", "", "", "four-cornered field", "five-cornered field", "six-cornered field"][n];
    return {
      question: `On ${world} (radius ${num(a)} km) someone marks out a huge ${shape} with straight sides. Each of its ${n} corners has ${num(each + bit, 5)} degrees. How large is its area, in square km? (A flat field with ${n} corners has ${flat} degrees in all.)`,
      right: { value: size, why: `The ${n} corners have ${num(over)} degrees too many, which is ${num(over / TURN, 5)} radians. Times ${num(a)}² that is ${num(size)} square km.` },
      wrong: [
        miss(((n * (each + bit) - 180) / TURN) * a * a, `180 degrees belong to a triangle. A flat figure with ${n} corners has ${flat}.`, "flat-rule", `${num(n * (each + bit), 5)} − 180 = ${num(n * (each + bit) - 180, 5)} degrees`),
        miss((bit / TURN) * a * a, `That is the extra angle of one corner. All ${n} of them count.`, "one-part-only", `${num(bit)} / 57.3 × ${num(a)}² = ${num((bit / TURN) * a * a)}`),
        miss(over * a * a, "The extra angle must be in radians, so divide the degrees by 57.3.", "lost-power", `${num(over)} × ${num(a)}² = ${num(over * a * a)}`),
        miss((over / TURN) * a, "An area needs the square of the radius. This result is a length.", "wrong-power", `${num(over / TURN, 5)} × ${num(a)} = ${num((over / TURN) * a)}`),
      ],
      typed: { unit: "km²", hint: `By how much do all ${n} corners together go over ${flat} degrees? A figure with ${n} corners can be cut into ${n - 2} triangles.` },
      solution: [`Cut the field into ${n - 2} triangles. Their extra angles add up, and so do their areas, so the rule holds for the whole field.`, `All corners: ${n} × ${num(each + bit, 5)} = ${num(n * (each + bit), 5)} degrees. Flat would be ${flat}. So ${num(over)} degrees are extra.`, `In radians: ${num(over)} / 57.3 = ${num(over / TURN, 5)}.`, `Area = extra angle × a² = ${num(over / TURN, 5)} × ${num(a)}² = ${num(size)} square km.`],
      sense: `That is a square of about ${num(Math.sqrt(size), 2)} km on each side, ${num((100 * size) / (4 * Math.PI * a * a), 2)}% of the surface of ${world}.`,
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
  spot: "A ball with some mass in it, and its extra radius: how much longer the way to the center is than the surface says.",
  teach: [
    "Walk around a round tent and count 62.8 m. So you expect 10 m from the wall to the pole in the middle. You go inside, lay your rulers, and find 10.01 m. The tent has a little more inside than its outside promises. That centimeter is the extra radius.",
    "Einstein's law says what makes it: mass, and nothing else. Every kilogram adds the same amount, G/(3 c²) = 2.5 × 10⁻²⁸ m. That is absurdly little. But the Earth has 6 × 10²⁴ kilograms, and together they bring 1.5 mm.",
    "So count kilograms, and forget the rest. Iron or water, wide or narrow, it does not matter. (The mass must be spread evenly through the ball. That is what the rule is made for.) But mind what comes with size: a ball twice as wide, made of the same stuff, has eight times the mass, so eight times the extra radius.",
    "To measure it, go the other way. From the surface A comes the radius that flat space would give, √(A/4π). Take it away from the radius that your rulers find.",
  ],
  plan: [
    "What is known: a mass, or a surface with a measured radius?",
    "With a mass: extra radius = G M/(3 c²). Or compare with the Earth: 1.5 mm for each Earth mass.",
    "With a surface: divide it by 4 π, take the root, and subtract from the measured radius.",
    "If only the size is given, find the mass first. For the same stuff it goes with the cube of the radius.",
    "Keep meters to the end, then change to mm or km.",
  ],
  say: {
    ask: "What would you have to measure to find out that a planet makes space curved?",
    points: ["The area of its surface", "From it the radius that flat space would give", "The true radius, with rulers in a hole to the center", "The measured one is longer, by G M/(3 c²)"],
    model: "I would measure its whole surface and divide by 4 π. The root of that is the radius it ought to have in flat space. Then I would lay rulers down a hole to the center. They would show a little more than expected. For the Earth it would be only about a millimeter and a half, if its mass were spread evenly. (The heavy core makes it about two.) Twice the mass would give twice as much.",
  },
  step: "Matter does it",
  before: { lesson: "gravity", what: "how the pull of a body goes with its mass, and what the constant G is" },
  make: (r, level): Made | null => {
    if (level === 1) {
      if (r.chance(0.5)) {
        const real = r.chance(0.5), [name, k, w] = real ? r.pick(PLANETS) : (["A planet of another star", ...r.pick([[2, 1.2], [2, 1.5], [3, 1.4], [3, 1.6], [4, 1.5], [4, 2], [5, 1.6], [5, 2], [6, 1.7], [6, 2.2], [8, 1.8], [8, 2.5], [10, 2], [12, 2.2], [12, 3]] as const)] as const), value = 1.5 * k, meters = value > 100, f = meters ? 1000 : 1;
        return {
          question: `Spread evenly, the Earth's mass gives an extra radius of 1.5 mm. ${capital(name)} has ${num(k)} times the Earth's mass and is ${num(w)} times as wide. Spread evenly too, what extra radius does it have, in ${meters ? "m" : "mm"}?`,
          right: { value: value / f, why: `Only the mass counts: 1.5 × ${num(k)} = ${num(value)} mm${meters ? `, or ${num(value / f)} m` : ""}.` },
          wrong: [
            miss((value / w) / f, "The width has no part in the rule. Only the mass inside counts.", "does-not-count", `1.5 × ${num(k)} / ${num(w)} = ${num(value / w)} mm`),
            miss((1.5 * w) / f, "You went by the width. The rule asks for the mass.", "does-not-count", `1.5 × ${num(w)} = ${num(1.5 * w)} mm`),
            miss(1.5 / k / f, `${k > 1 ? "More" : "Less"} mass must give ${k > 1 ? "more" : "less"} extra radius. You divided instead.`, "upside-down", `1.5 / ${num(k)} = ${num(1.5 / k)} mm`),
            ...(meters ? [miss(value, "Those are millimeters. The question asks for meters.", "lost-power", `1.5 × ${num(k)} = ${num(value)}`)] : [miss(value / 1000, "Those are meters. The question asks for millimeters.", "lost-power", `0.0015 × ${num(k)} = ${num(value / 1000)}`)]),
          ],
          typed: { unit: meters ? "m" : "mm", hint: "Extra radius = G M/(3 c²). Which of the numbers in the question stand in this rule?" },
          solution: ["The extra radius is G M/(3 c²). It goes with the mass, and the width does not come in.", `So it is ${num(k)} times that of the Earth: 1.5 × ${num(k)} = ${num(value)} mm.`, ...(meters ? [`In meters that is ${num(value)} / 1,000 = ${num(value / f)} m.`] : [])],
          sense: real ? `The radius itself is about ${num(round(6371 * w, 2))} km, so nobody could notice this.` : "A planet that large is thousands of kilometers from surface to center. A few millimeters are nothing next to that.",
          proof: () => { const R = 6.371e6, m = 6e24; return ((1.5 * byDensity(spreadOut(k * m, w * R), w * R)) / byDensity(spreadOut(m, R), R)) / f; },
        };
      }
      {
        const [name, power] = r.pick([["A moon", 22], ["A small planet", 23], ["A planet", 24], ["A large planet", 25], ["A giant planet", 26]] as const), front = r.pick([1.5, 2, 2.5, 3, 4, 5, 6, 7, 8]), each = 0.247 * 10 ** (power - 24), value = front * each;
        return {
          question: `Every 10²⁴ kg give a ball an extra radius of 0.247 mm. ${name} has ${num(front * 10 ** power)} kg, spread evenly. What is its extra radius, in mm?`,
          right: { value, why: `It has ${num(front * 10 ** (power - 24))} times 10²⁴ kg, and ${num(front * 10 ** (power - 24))} × 0.247 = ${num(value)} mm.` },
          wrong: [
            miss(value * (power === 24 ? 1000 : 10), "A power of ten went astray. Count how many times 10²⁴ kg there are.", "lost-power", `${num(front * 10 ** (power - 24) * (power === 24 ? 1000 : 10))} × 0.247 = ${num(value * (power === 24 ? 1000 : 10))}`),
            miss(0.247 / (front * 10 ** (power - 24)), "You divided. More mass must give more extra radius.", "upside-down", `0.247 / ${num(front * 10 ** (power - 24))} = ${num(0.247 / (front * 10 ** (power - 24)))}`),
            ...(power < 24 ? [] : [miss(0.247 * (front * 10 ** (power - 24)) ** 3, "The cube belongs to the width of a ball. With the mass the extra radius grows evenly.", "wrong-power", `${num(front * 10 ** (power - 24))}³ × 0.247 = ${num(0.247 * (front * 10 ** (power - 24)) ** 3)}`)]),
          ],
          typed: { unit: "mm", hint: "How many times 10²⁴ kg are there? Each of them brings the same." },
          solution: ["When the mass is spread evenly, every kilogram adds the same amount.", `${num(front * 10 ** power)} kg are ${num(front * 10 ** (power - 24))} times 10²⁴ kg.`, `${num(front * 10 ** (power - 24))} × 0.247 = ${num(value)} mm.`],
          sense: "The Earth has 6 times 10²⁴ kg, and 6 × 0.247 gives the 1.5 mm of the lesson.",
          proof: () => 1000 * byDensity(spreadOut(front * 10 ** power, 3e6), 3e6),
        };
      }
    }
    if (level === 2) {
      if (r.chance(0.5)) {
        const [name, m] = r.pick(BODIES), mass = round(m * r.pick([1, 1, 0.9, 1.1, 1.2, 0.8]), 3), same = mass === m, e = EACH_KG * mass, [value, unit] = handy(e), f = value / e;
        return {
          question: `${same ? capital(name) : `A body a little ${mass > m ? "heavier" : "lighter"} than ${name}`} has a mass of ${num(mass)} kg. If it were spread evenly, what would its extra radius be, in ${unit}? (G = 6.67 × 10⁻¹¹, c² = 9 × 10¹⁶)`,
          right: { value, why: `G M/(3 c²) = 6.67 × 10⁻¹¹ × ${num(mass)} / (2.7 × 10¹⁷) = ${num(e)} m, which is ${num(value)} ${unit}.` },
          wrong: [
            miss(value * 3, "The 3 below the line was left out.", "one-part-only", `G M / c² = ${num(3 * e)} m`),
            miss(value * 1000, "The digits are right. A step from meters to small units went astray.", "lost-power", `${num(e)} m written as ${num(value * 1000)} ${unit}`),
            miss(value * 3e8, "You divided by c. The rule has c² below the line.", "wrong-power", `G M / (3 c) = ${num(e * 3e8)}`),
          ],
          typed: { unit, hint: "Multiply G and M, and divide by 3 c² = 2.7 × 10¹⁷. Then change the meters." },
          solution: [`G M = 6.67 × 10⁻¹¹ × ${num(mass)} = ${num(BIG_G * mass, 5)}.`, "3 c² = 3 × 9 × 10¹⁶ = 2.7 × 10¹⁷.", `${num(BIG_G * mass, 5)} / (2.7 × 10¹⁷) = ${num(e)} m.`, `${unit === "m" ? "That is already in meters" : ONE[unit]}, so it is ${num(value)} ${unit}.`],
          sense: `The Earth, with 6 × 10²⁴ kg, has 1.5 mm. This body has ${num(mass / 6e24, 2)} times that mass.`,
          proof: () => f * byDensity(spreadOut(mass, 1e6), 1e6),
        };
      }
      {
        const R = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), share = r.pick([0.01, 0.015, 0.02, 0.025, 0.03, 0.04, 0.05]), found = round(R * (1 + share), 5), A = round(4 * Math.PI * R * R, 5), out = found - Math.sqrt(A / (4 * Math.PI));
        return {
          question: `In a far part of space some explorers measure the surface of a ball: ${num(A, 5)} square meters. A rope let down through a hole to the center is ${num(found, 5)} m long. How large is the extra radius, in meters?`,
          right: { value: out, why: `${num(A, 5)} / (4 π) = ${num(A / (4 * Math.PI), 4)}, and its root is ${num(R)} m. So ${num(found, 5)} − ${num(R)} = ${num(out)} m are extra.` },
          wrong: [
            miss(R, "That is the radius flat space would give. The question is how much more they found.", "stopped-early", `√(${num(A, 5)} / (4 π)) = ${num(R)} m`),
            miss(Math.abs(found - Math.sqrt(A / Math.PI)), "The 4 was left out. π r² is the area of a flat disk, and the surface of a ball is 4 π r².", "one-part-only", `√(${num(A, 5)} / π) = ${num(Math.sqrt(A / Math.PI))} m`, `The difference to ${num(found, 5)} is ${num(Math.abs(found - Math.sqrt(A / Math.PI)))} m`),
            miss(Math.abs(found - A / (4 * Math.PI)), "The root is missing. A surface divided by 4 π is r², not r.", "wrong-power", `${num(A, 5)} / (4 π) = ${num(A / (4 * Math.PI), 4)}`, `The difference to ${num(found, 5)} is ${num(Math.abs(found - A / (4 * Math.PI)))}`),
          ],
          typed: { unit: "m", hint: "In flat space A = 4 π r². Which radius belongs to this surface?" },
          solution: ["In flat space the surface of a ball is A = 4 π r², so r = √(A / 4 π).", `${num(A, 5)} / 12.566 = ${num(A / (4 * Math.PI), 4)}, and the root is ${num(R)} m. That is how long the radius ought to be.`, `They measured ${num(found, 5)} m.`, `Extra radius: ${num(found, 5)} − ${num(R)} = ${num(out)} m.`],
          sense: `That is ${num(share * 100)}% of the radius. No place near us is curved nearly that much. For the Earth it is less than a billionth.`,
          proof: () => solve((q) => 4 * Math.PI * (found - q) ** 2 - A, 0, found),
        };
      }
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [name, k] = r.pick([["the Earth", 1], ...PLANETS] as (readonly [string, number, number?])[]), full = round(1.5 * k, 3), [top, bottom] = r.pick([[1, 2], [1, 3], [2, 3], [3, 4], [1, 4], [3, 5], [4, 5], [2, 5]] as const), x = top / bottom, value = full * x ** 3, [show, unit] = full > 100 ? [value / 1000, "m"] : [value, "mm"], f = show / value;
      return {
        question: `Suppose that the mass of ${name} were spread evenly. The whole ball then has an extra radius of ${num(full * f)} ${unit}. Now take only its inner part, a ball with ${top}/${bottom} of the radius. What extra radius does this inner ball have, in ${unit}?`,
        right: { value: show, why: `The inner ball has (${top}/${bottom})³ = ${num(x ** 3, 5)} of the mass, so that share of the extra radius: ${num(show)} ${unit}.` },
        wrong: [
          miss(full * x * f, `You let the mass go evenly with the radius. A ball with ${top}/${bottom} of the radius has much less than ${top}/${bottom} of the stuff.`, "wrong-power", `${num(full * f)} × ${top}/${bottom} = ${num(full * x * f)} ${unit}`),
          miss(full * x * x * f, "The square belongs to surfaces. The mass fills the inside, so it goes with the cube.", "wrong-power", `${num(full * f)} × (${top}/${bottom})² = ${num(full * x * x * f)} ${unit}`),
          miss(full * f, "Only the mass inside the ball that you measure counts. The rest of the planet lies outside this one.", "does-not-count", `The mass of ${name} stays the same`),
          miss(full * (1 - x ** 3) * f, "That is what the outer shell would bring. The inner ball is asked.", "stopped-early", `${num(full * f)} × (1 − ${num(x ** 3, 5)}) = ${num(full * (1 - x ** 3) * f)} ${unit}`),
        ],
        typed: { unit, hint: "Only the mass inside this ball counts. Which share of the planet's mass is in it?" },
        solution: ["The rule asks for the mass inside the ball that is measured. What lies farther out does not count.", `With the same stuff everywhere, the mass goes with the volume, so with the cube of the radius: (${top}/${bottom})³ = ${top ** 3}/${bottom ** 3} = ${num(x ** 3, 5)}.`, `The extra radius goes with the mass: ${num(full * f)} × ${num(x ** 3, 5)} = ${num(show)} ${unit}.`],
        sense: "The smaller the piece, the flatter it looks. The bug found the same on its ball.",
        proof: () => (full * f * area((q) => q * q, 0, x, 4000)) / area((q) => q * q, 0, 1, 4000),
      };
    }
    if (kind === 1) {
      const [stuff, rho] = r.pick([["water", 1000], ["ice", 920], ["rock", 3000], ["iron", 7900], ["lead", 11300], ["gold", 19300]] as const), km = r.pick([1, 5, 10, 20, 50, 100, 200, 300, 400]), R = km * 1000, mass = (4 / 3) * Math.PI * R ** 3 * rho, e = 2.47e-28 * mass;
      if (e < 1e-12) return null;
      const [value, unit] = e < 1e-9 ? [e * 1e12, "picometers"] : handy(e), f = value / e;
      return {
        question: `Imagine a ball of ${stuff}, equally dense all through, with a radius of ${km} km, floating in space. Each cubic meter of ${stuff} has ${num(rho)} kg. What is the extra radius of the ball, in ${unit}? (G/(3 c²) = 2.47 × 10⁻²⁸ m for each kilogram)`,
        right: { value, why: `Its mass is 4/3 π r³ ρ = ${num(mass, 5)} kg, and times 2.47 × 10⁻²⁸ that is ${num(e)} m, or ${num(value)} ${unit}.` },
        wrong: [
          miss(value / 1e9, "The radius went in as kilometers. For a mass in kilograms it must be in meters.", "lost-power", `4/3 π × ${km}³ × ${num(rho)} = ${num(mass / 1e9)} kg`),
          miss((value * 3) / R, "You used the surface, 4 π r², times the density. The mass fills the whole inside, 4/3 π r³.", "wrong-power", `4 π r² ρ = ${num((mass * 3) / R)}`),
          miss((value * 3) / (4 * Math.PI), "The 4/3 π was left out. That would be a cube with the edge r, and not a ball.", "one-part-only", `r³ ρ = ${num((mass * 3) / (4 * Math.PI))} kg`),
          miss(value / 1000, "The digits are right. A step between meters and small units went astray.", "lost-power", `${num(e)} m written as ${num(value / 1000)} ${unit}`),
        ],
        typed: { unit, hint: "First the volume 4/3 π r³ with r in meters, then the mass, then the extra radius." },
        solution: [`r = ${num(R)} m, so the volume is 4/3 π r³ = ${num(mass / rho, 5)} cubic meters.`, `The mass is ${num(mass / rho, 5)} × ${num(rho)} = ${num(mass, 5)} kg.`, `Each kilogram adds 2.47 × 10⁻²⁸ m: ${num(mass, 5)} × 2.47 × 10⁻²⁸ = ${num(e)} m.`, `That is ${num(value)} ${unit}.`],
        sense: e < 1e-9 ? "An atom is about 100 picometers wide." : "An atom is about 0.1 nanometers wide, and a hair about 70 micrometers.",
        proof: () => f * byDensity(rho, R),
      };
    }
    {
      const [name, k] = r.pick(PLANETS), e = round(1.5 * k * r.pick([1, 1.1, 1.2, 0.9]), 3), hole = r.chance(0.4), value = hole ? 2 * e : 2 * Math.PI * e, big = e > 100, f = big ? 1000 : 1, unit = big ? "m" : "mm";
      return {
        question: `A planet ${k > 1 ? "about as heavy as" : "about as light as"} ${name} has an extra radius of ${num(e / f)} ${unit}. ${hole ? "A straight tunnel is drilled right through it, from one side over the center to the other. How much longer is the tunnel than its surface would let you expect" : "Someone measures the radius r with rulers, down to the center, and then the way around the equator. By how much is the way around shorter than 2 π r"}, in ${unit}?`,
        right: { value: value / f, why: hole ? `Each half of the tunnel is a radius, and each is ${num(e / f)} ${unit} too long.` : `The way around fits the radius without the extra piece. So it lacks 2 π × ${num(e / f)} = ${num(value / f)} ${unit}.` },
        wrong: [
          miss(e / f, hole ? "That is the extra piece from the surface to the center. The tunnel goes on to the other side." : "That is what is extra in the radius. The way around has 2 π of such pieces.", "one-part-only", `${num(e / f)} ${unit}`),
          miss((hole ? 2 * Math.PI * e : 2 * e) / f, hole ? "2 π belongs to the way around. The tunnel is straight and has two radii." : "Two radii make a straight way through. The way around has 2 π of them.", "stopped-early", `${hole ? "2 π" : "2"} × ${num(e / f)} = ${num((hole ? 2 * Math.PI * e : 2 * e) / f)} ${unit}`),
          miss((4 * Math.PI * e) / f, "4 π belongs to the surface, 4 π r².", "wrong-power", `4 π × ${num(e / f)} = ${num((4 * Math.PI * e) / f)} ${unit}`),
        ],
        typed: { unit, hint: hole ? "How many radii are in such a tunnel?" : "The surface and the way around belong to a radius without the extra piece." },
        solution: ["The surface and the equator fit a radius R = √(A / 4 π). The measured radius is r = R + extra.", hole ? "The tunnel is made of two measured radii: 2 r = 2 R + 2 × extra." : "The equator is 2 π R long. And 2 π r is 2 π R + 2 π × extra.", `So the ${hole ? "tunnel is too long" : "way around falls short"} by ${hole ? "2" : "2 π"} × ${num(e / f)} = ${num(value / f)} ${unit}.`],
        sense: `Next to ${hole ? "a tunnel" : "an equator"} of thousands of kilometers that is nothing that anybody has ever been able to measure.`,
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
        question: `The cable of an elevator is cut, and it falls freely. During the fall ${who} opens a hand that holds ${thing}. What happens inside the cabin?`,
        right: [`${it.split(" ")[0]} ${it.startsWith("They") ? "float" : "floats"} beside the hand`, `${who}, the cabin and everything in it fall alike. So nothing gets ahead and nothing stays behind.`],
        wrong: [[`${it.replace("stay", "drop")} to the floor`, "The floor falls just as fast and never comes closer. Seen from the cabin nothing drops.", "floats-no-gravity"], [`${it.split(" ")[0]} ${it.startsWith("They") ? "rise" : "rises"} to the ceiling`, "For that the cabin would have to fall faster than what is in it. Everything falls alike.", "wrong-way"]],
        solution: ["Everything falls alike, heavy or light, and the cabin is no exception.", `So hand, ${thing.replace(/^(?:a set of|a pair of|an|a) /, "")} and floor all gain the same speed each second.`, `Seen from inside nothing moves: ${it.toLowerCase()} where the hand let go.`],
        sense: "People who train for space do this in airplanes that fly along the path of a thrown ball. For about 20 seconds everything in the cabin floats.",
        because: "If something did drop to the floor, it would fall faster than the cabin. Then a loose thing outside the falling cabin would also overtake it, and that never happens without air.",
      };
    },
    (r) => {
      const [test, both] = r.pick([["dropping a stone", "It hits the floor after the same time in both"], ["standing on a scale", "It shows the same in both"], ["timing a pendulum", "It swings equally fast in both"], ["pouring water into a glass", "The water pours the same way in both"], ["throwing a ball", "It flies along the same curve in both"]] as const);
      return {
        question: `You wake up in a small closed room and feel your usual weight. Are you in a house on the Earth, or in a rocket far from all stars that gains 9.8 m/s every second? Can you find out by ${test}?`,
        right: ["No, nor with any other experiment in the room", `${both}. In a small box gravity and speeding up are the same thing.`],
        wrong: [["Yes, because in the rocket there is no gravity", "There is none, and still the floor comes up faster and faster. Everything you do in the room looks as it does at home.", "floats-no-gravity"], ["Not that way, but with a beam of light one could", "Light is no exception. In the rocket it lands a little too low on the far wall, and on the Earth it does the same.", "made-an-exception"]],
        solution: ["In the rocket the floor gains 9.8 m/s every second and meets whatever you let go of.", "In the house things gain 9.8 m/s every second on their way to the floor.", `From inside the two look the same. ${both}, and that goes for every experiment in a small room.`],
        sense: "Your own feet cannot tell either. In both cases the floor presses against them equally hard.",
        because: "If one single experiment could tell the two apart, then things on the Earth would not all fall alike with whatever that experiment used. And nobody has found a case where they do not.",
      };
    },
    (r) => {
      const [falls, rests] = r.pick([["a leaf that falls in a vacuum chamber", "a cat asleep on the carpet"], ["a skydiver in the first moment after the jump", "a passenger in the airplane's seat"], ["an apple on its way down from the branch", "an apple that lies in the grass"], ["a stone dropped into a deep dry well, without air", "the bucket on the edge of the well"], ["a diver between the board and the water", "the lifeguard on a chair"]] as const);
      return {
        question: `Think of ${falls} and of ${rests}. In Einstein's picture, which of the two is being pushed off its natural path?`,
        right: [`${capital(rests)}`, "What lies underneath pushes upward all the time. The other one is left alone and takes its path of most own time."],
        wrong: [[`${capital(falls)}`, "Nothing touches it. It falls because nothing keeps it from its natural path.", "pull-kept"], ["Both, because the Earth pulls on both", "That is Newton's way of telling it. In Einstein's picture there is no pull, only what pushes from below.", "pull-kept"]],
        solution: ["Ask what touches each of them.", `Nothing touches ${falls}. It is left alone.`, `${capital(rests)} has something underneath that presses against it. That push is the only force in the picture, and it keeps it off its natural path.`],
        sense: "You can feel it. Your back and your feet tell you about the push of a chair or a floor. In free fall you feel nothing.",
        because: "Give each of them a small sensor for acceleration. Only the one at rest on something would show a push, and it would point upward.",
      };
    },
    (r) => {
      const [what, how] = r.pick([["Astronauts float in a space station 400 km up", "in the station"], ["A drop of water hangs in the air of a space station as a perfect ball", "in the station"], ["An astronaut in a space station sleeps tied to the wall, so as not to drift off", "there"], ["In a space station a candle burns with a round flame, because warm air does not rise", "there"]] as const);
      return {
        question: `${what}. What is the reason?`,
        right: ["The station and all in it are falling freely", `They fall around the Earth, all in the same way. So nothing presses on anything ${how}.`],
        wrong: [["There is no gravity so high up", "At 400 km the Earth's pull is still nearly nine tenths of what it is here. Without it the station would fly off along a straight line.", "floats-no-gravity"], ["There is no air outside to press things down", "The Moon has no air either, and there things drop to the ground.", "floats-no-gravity"]],
        solution: ["The Earth's center is 6,370 km below us, and 6,770 km below the station. That is hardly farther, so gravity is hardly weaker.", "The station moves sideways so fast that it keeps falling around the Earth without coming closer.", "All that is in it falls in the same way. Nobody is held up by a floor, so everybody floats."],
        sense: "An elevator with a cut cable would do the same for a few seconds. The station does it for years.",
        because: "If the station were stopped and set on a tower of the same height, people in it would walk about on the floor nearly as at home.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), part = r.pick([["on the way up", "still rising"], ["on the way down", "sinking"], ["at the very top", "for a moment at rest"]] as const), where = r.pick(["a trampoline", "a diving board", "a bouncy castle"]);
      return {
        question: `${who} jumps from ${where}. Leave the air out. When ${who} is ${part[0]}, ${part[1]}, is anything pushing in Einstein's picture?`,
        right: ["No, from leaving until landing nothing pushes", `In the air nothing touches ${who}. Up, top and down are one path, the natural one.`],
        wrong: [["Yes, gravity pushes downward all the time", "In this picture gravity is not a push. It is the shape of space and time, and a natural path in it leads up and down again.", "pull-kept"], [part[0] === "at the very top" ? "Only at the top nothing pushes, for there everything is at rest" : "Yes, except for a moment at the very top", "The top is nothing special. Before it and after it nothing touches the jumper either.", "one-part-only"]],
        solution: [`Ask what touches ${who} in the air. Nothing does.`, "So the whole flight, up and down, is what happens to something that is left alone.", "The pushes come before and after: from below at the jump, and again at the landing."],
        sense: `That is why ${who} feels light during the whole jump, and not only at the top.`,
        because: "A motion sensor in a pocket shows zero from takeoff to landing, and large numbers just before and just after.",
      };
    },
  ],
  2: [
    (r) => {
      const [box, hits, why] = r.pick([["a room in a rocket that gains speed upward", "A little lower than it started", "While the flash crosses, the room gets faster and moves up a bit more. So the far wall meets the light too low."], ["a room that stands on the ground", "A little lower than it started", "It must do what it does in a rocket that speeds up, for no experiment in a small room can tell the two apart."], ["a cabin that falls freely toward the ground", "Exactly as high as it started", "In free fall everything is as it would be far from all stars. There light crosses in a straight line."], ["a room in a rocket far away, with its engine off", "Exactly as high as it started", "Nothing speeds up here, and there is no gravity. The light goes straight across."]] as const), low = hits.startsWith("A little");
      return {
        question: `Somebody sends a flash of light exactly level across ${box}. Where does it hit the far wall, if one could measure perfectly?`,
        right: [hits, why],
        wrong: [[low ? "Exactly as high as it started" : "A little lower than it started", low ? "Light has no weight, but the principle makes no exception for it. It bends down like the path of a very fast ball." : "That happens when the room speeds up or stands on the ground. Here the room is as free as the light.", low ? "made-an-exception" : "wrong-way"], ["A little higher than it started", low ? "The room moves up during the crossing, so the wall meets the light lower down, not higher." : "Nothing lifts the light against the room. Both are left alone.", "wrong-way"]],
        solution: ["First take the plain case: far from everything, engine off. Light goes straight.", "If the room gains speed upward, the wall has moved up a bit more when the light arrives. The flash hits too low.", low && box.includes("ground") ? "A room on the ground is like that rocket. So here too the flash hits too low." : low ? "That is just the case here." : box.includes("falls") ? "A cabin that falls freely is like the room far from everything, so the flash hits at the same height." : "That is the case here, so it hits at the same height."],
        sense: "In a room 3 m wide the flash needs a hundredth of a millionth of a second. In that time it falls by less than the width of a proton.",
        because: low ? "Seen from someone who falls past, the light goes straight and the wall rushes upward, so they meet at a lower point of the wall." : "If it hit too low here, one could tell a falling cabin from one far away, and that would break the principle.",
      };
    },
    (r) => {
      const [a, b] = r.pick([["a gold coin", "a wooden button"], ["a lead ball", "a paper ball"], ["a hammer", "a feather"], ["an iron nail", "a drop of water"], ["a brick", "a grain of sand"]] as const);
      return {
        question: `In a closed box on the ground, with the air pumped out, ${a} and ${b} land together. For Newton that is a remarkable coincidence: pull and resistance always go in step. How does Einstein explain it?`,
        right: ["If falling is only the floor coming up, it cannot depend on the thing", "Neither of them is doing anything. The floor meets both at the same moment, whatever they are made of."],
        wrong: [["The Earth pulls equally hard on both", "In Newton's picture it pulls much harder on the heavy one. And in Einstein's there is no pull at all.", "pull-kept"], ["It pulls harder on the heavy one, and that one is harder to move", "That is true, and it is Newton's way. But why the two should always be in step, it does not say.", "pull-kept"]],
        solution: ["Put the box into a rocket that gains speed. Let go of both things, and they keep the speed they had.", "The floor comes up and meets both at the same moment. What they are made of cannot matter.", "In a small box standing on the ground is the same as being in that rocket. So there too they must land together."],
        sense: "This has been tested in a satellite with two metals, to about one part in 10¹⁵.",
        because: "Things that differ in every other way, in weight, material and shape, agree here. That points to a reason that lies in the box and not in the things.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), ball = r.pick(["a bowling ball", "a heavy steel ball", "a big stone"]);
      return {
        question: `${who} explains gravity like this: "${capital(ball)} makes a dent in a rubber sheet, and a marble rolls down into it. That is how the Sun holds the planets." What is the main trouble with this picture?`,
        right: ["The picture needs gravity to explain gravity", "The marble rolls down only because the Earth under the sheet pulls it. Time is left out as well, and for slow things the curving of time is what counts."],
        wrong: [["The dent would have to be much deeper", "A deeper dent would not help. Without the Earth under it the marble would not roll into any dent.", "rubber-sheet"], ["Nothing, that is just how space sucks things in", "Space does not suck. A thing that is left alone takes its path of most own time, and that needs space and time together.", "rubber-sheet"]],
        solution: ["Carry the sheet to a space station. Now the marble does not roll into the dent, for nothing pulls it down.", "So in the picture the work is done by ordinary gravity, the very thing that was to be explained.", "The sheet also shows only space. For apples and planets it is mostly the different running of clocks that matters."],
        sense: "The sheet does show one thing well: distances near a mass are not those of a flat table.",
        because: "A marble at rest on a sheet without outside gravity stays at rest, dent or no dent. But an apple that is let go at rest does begin to fall.",
      };
    },
    (r) => {
      const [moving, body] = r.pick([["the Moon", "the Earth"], ["the Earth", "the Sun"], ["a satellite with its engine off", "the Earth"], ["Jupiter's moon Io", "Jupiter"]] as const);
      return {
        question: `In Einstein's picture there is no force of gravity. Then why does ${moving} go around ${body} instead of flying straight off?`,
        right: [`The natural path itself leads around ${body}`, `Around ${body} space and time are curved. Left alone in them, a thing takes its natural path, and that one goes around. Nothing has to hold it.`],
        wrong: [[`Some pull of ${body} must hold it after all`, "In Newton's picture, yes. In this one nothing holds it, and its own sensors would show no force at all.", "pull-kept"], ["The push forward keeps it from falling down", "No push acts on it. Its motion goes on by itself, and at the same time it falls all the way around.", "pull-kept"]],
        solution: [`Ask what touches ${moving}. Nothing does, so it is left alone.`, "What is left alone takes its path of most own time.", `In flat space and time that would be a straight line. Around ${body} they are curved, and there such a path leads around.`],
        sense: "In space and time together the path is a long, gentle screw. In one month the Moon goes 2.4 million km around, but by the measure of light it goes 700 billion km through time.",
        because: `An astronaut in orbit floats and feels nothing. If something were holding ${moving} or a ship on its circle, one would feel it, as in a car on a bend.`,
      };
    },
  ],
  3: [
    (r) => {
      const [vehicle, lean] = r.pick([["A bus sets off quickly", "forward"], ["A train brakes hard", "backward"], ["A car speeds up on a straight road, windows closed", "forward"], ["A streetcar brakes at a stop", "backward"]] as const);
      const other = lean === "forward" ? "backward" : "forward";
      return {
        question: `${vehicle}. A child in it holds a helium balloon on a string. The passengers are pressed ${other}. Which way does the balloon lean?`,
        right: [`${capital(lean)}, unlike the passengers`, `Gaining or losing speed acts just like an extra gravity. Here it points ${other}, and a helium balloon always goes against gravity.`],
        wrong: [[`${capital(other)}, like the passengers`, "Passengers and air are pressed that way. The balloon is lighter than the air and gets pushed the other way.", "wrong-way"], ["It stays upright, for it has no weight", "It has a weight, only less than the air it takes the place of. And the principle holds for balloons too.", "made-an-exception"]],
        solution: [`For everything inside, gaining or losing speed is like a gravity that points ${other}.`, `Together with the ordinary gravity, "down" is now slanted: down and ${other}.`, `A helium balloon goes up, that is, away from this slanted "down". So it leans ${lean}.`],
        sense: "Try it on the next ride. It looks wrong the first time, and it works every time.",
        because: `The air in the vehicle is heavier than helium and is pressed ${other}. It piles up there and pushes the balloon toward the opposite end.`,
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), wide = r.pick([500, 800, 1000]);
      return {
        question: `${who} floats in a closed room. It could be far from all stars, or falling toward a planet. The room is ${num(wide)} m wide, and there is plenty of time. Can ${who} find out which it is?`,
        right: ["Yes: near a planet two stones far apart drift", "Let go of both and watch. Near a planet two stones side by side slowly come together, and two one above the other move apart. Far from everything they do neither."],
        wrong: [["No, floating looks the same everywhere", "In a small room and for a short time it does. This room is large, and there is time enough for the small differences to show.", "flat-rule"], ["Yes: one stone, let go, sinks toward the planet", "One stone falls along with the room and stays where it is. It takes two, far apart, to see a difference.", "floats-no-gravity"]],
        solution: ["A single stone falls just as the room does and tells nothing.", `But stones ${num(wide)} m apart fall toward the planet's center along slightly different lines, and the nearer one is pulled a bit harder.`, "So side by side they come together, and one above the other they drift apart. Nothing like that happens far from everything."],
        sense: "The same drift, of the water on the two sides of the Earth, makes the tides.",
        because: "No choice of falling can remove this drift at two places at once. It is what a bug would call the curvature of its world.",
      };
    },
    (r) => {
      const [start, ends] = r.pick([["Two balls are thrown from the same window", "land on the same spot"], ["Two stones leave the same hand", "hit the same mark on the ground"], ["Two arrows leave the same bow", "hit the same target"]] as const);
      return {
        question: `${start} and ${ends}, one along a high slow curve and one along a low fast one. Both are left alone in the same curved space and time. How can their paths be so different?`,
        right: ["They meet the target at different times", "The path of most own time joins a place and time to another place and time. In space the two ends are the same, but in space and time they are not."],
        wrong: [["The slow one is lighter and is bent more", "The mass has no part in it. A heavy and a light ball thrown alike fly alike.", "does-not-count"], ["Space is curved more for the slow one", "Both fly through the same space and time. What differs is how long they take.", "rubber-sheet"]],
        solution: ["In space alone both start at one point and end at one point.", "But the high one takes, say, 2 seconds, and the low one half a second. In space and time these are two different ends.", "To each end belongs its own path of most own time: with much time a high throw, with little time a flat one."],
        sense: "Drawn with time as a direction, where one second counts as 300,000 km, both paths are curved equally gently.",
        because: "The best height for a time t is g t²/8. For 2 seconds that is 5 m, and for half a second it is only 30 cm.",
      };
    },
    (r) => {
      const [slow, speed] = r.pick([["an apple", "5 m/s"], ["a tennis ball", "30 m/s"], ["a cannonball", "300 m/s"], ["a satellite", "8 km/s"]] as const);
      return {
        question: `To work out the path of ${slow} (about ${speed}) one needs only the different running of clocks at different heights. For light that grazes the Sun this gives only half of the bending. What is missing for the light?`,
        right: ["The curving of space, which slow things hardly notice", "It counts only for what covers a lot of space. Light goes 300,000 km in each second, as much in space as in time. So it meets both kinds of curving equally."],
        wrong: [["Light is pulled twice as hard, because it is so fast", "In this picture nothing is pulled. The two halves come from the curving of time and the curving of space.", "pull-kept"], ["Nothing, light has no weight and should not bend at all", "It does bend, and the full amount has been measured many times. Light makes no exception.", "made-an-exception"]],
        solution: ["Compare how far each gets in space and in time during one second. A second counts as 300,000 km.", `${capital(slow)} gets ${speed.replace("/s", "")} in space and 300,000 km in time. So nearly all that it meets is the curving of time.`, "Light gets 300,000 km in both. So the curving of space, the extra radius at work, bends it once more, by just as much."],
        sense: "Near the Sun 1.75 seconds of arc have been measured. With time alone it would be 0.87.",
        because: "In the mixture t² − x²/c² the space part of a slow thing is tiny next to its time part, while for light both parts are equal.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), n = r.pick([2, 3, 4]);
      return {
        question: `${who} says: "The curving of space and time near the Earth is tiny. Clocks differ by a few parts in 10¹⁶ from floor to table. That can never bring a ball back in ${n} seconds." What is the best answer?`,
        right: ["A tiny curving is enough on such a long way through time", `By the measure of light one second is as long as 300,000 km. So in ${n} seconds the ball goes ${num(n * 300000)} km through time. On all that way the path strays from straight by only about ${num((10 * n * n) / 8, 2)} m.`],
        wrong: [["The clocks must differ by much more than that", "They do not. The tiny difference has been measured, and it is just what is needed.", "lost-power"], ["That is true, so a real pull must do most of the work", "The two pictures give the same path. One needs no pull if one takes space and time together.", "pull-kept"]],
        solution: ["The ball does not only go up and down. All the while it also goes on through time.", `In the mixture t² − x²/c² a second weighs as much as 300,000 km. So its path is ${n} × 300,000 = ${num(n * 300000)} km long.`, `Over such a length the path leaves the straight line by only about ${num((10 * n * n) / 8, 2)} m. That is a very gentle curve, as gentle as the tiny difference of the clocks.`],
        sense: `Those meters are the height of the throw: g t²/8 for ${n} seconds.`,
        because: "A road that bends so gently that no driver would notice still turns around completely, if it is long enough.",
      };
    },
  ],
};

const fallingFree: Idea = {
  id: "falling-free", name: "Falling means being left alone", concept: true,
  spot: "Something floats, falls or stands in a box, an elevator, a rocket or an orbit, and you are asked what one notices inside, or why it moves as it does.",
  teach: [
    "Every phone has a tiny weight inside, held by springs, that feels when the phone is pushed. Lay the phone on a table. The sensor shows 9.8 m/s² upward, though nothing moves. Let it fall onto a pillow. On the way down it shows zero.",
    "Newton said: the falling phone is pulled, and the one on the table is at peace. The sensor says the opposite. Einstein took the sensor at its word. What falls is left alone. What lies on the table is pushed, all the time, by the table.",
    "Then a rocket far out in space that gains 9.8 m/s every second must feel just like your room. In both the floor presses against your feet. In both a stone that you let go meets the floor. And in a small closed box no experiment can tell the two apart, not even one with light.",
    "So why does an apple fall, if nothing pulls? Because space and time near the Earth are curved, and the path of something that is left alone leads down there. The branch had been holding it off that path. The ground will do so again.",
  ],
  see: {
    demo: { module: "projectile", params: { angle: 5, speed: 20, gravity: 9.81, airDensity: 0 }, sliders: ["speed", "gravity"] },
    guess: "Someone throws a ball nearly level across a room. Will a faster ball fly along a straighter path? At 20 m/s and 5° it comes back to the same height after about 7 m. Try 40 m/s: twice as far, or more? Then ask yourself what light would do.",
    saw: "At 40 m/s it takes about 28 m, four times as far. The faster it flies, the less it bends, but it never becomes quite straight. Light is just the extreme case. In a room it falls by less than the width of a proton, but it does fall. A rocket that gains 9.8 m/s every second would show the same curves.",
  },
  plan: [
    "Name the thing, and ask what touches it. If nothing does, it is left alone.",
    "Ask how the floor moves: does it fall along, or does something hold it up or push it?",
    "If the floor falls along, everything floats. If the floor is pushed, everything seems to fall.",
    "Is the box small and the time short? Then no experiment can tell more, not even with light.",
    "If the box is large, look for two things that drift together or apart.",
  ],
  say: {
    ask: "If there is no force of gravity, why do I feel my weight when I stand?",
    points: ["What you feel is the ground pushing up on your feet", "In free fall you feel nothing, because nothing pushes", "Left alone you would follow your natural path, which leads down", "The ground keeps you off that path"],
    model: "What I feel is not the Earth pulling. It is the ground pushing against my feet. If somebody took the ground away, I would fall and feel nothing at all, like an astronaut. Falling is what happens to me when I am left alone in the curved space and time around the Earth. Standing means that the ground pushes me off that path in every moment, and this push is what I call my weight.",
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
  id: "leftover", name: "What no falling can hide",
  spot: "Two stones, or a cloud of marbles, fall freely together, and you are asked how they drift. Or something is said to be zero on average.",
  teach: [
    "Drop a round cloud of loose marbles from very high up, without air. Fall along with it and watch. The lowest marbles are nearer to the Earth and are pulled a little harder, so they get ahead. The highest ones fall behind. The cloud gets longer. And all marbles head for the center of the Earth, so left and right come closer together. The round cloud becomes an egg.",
    "Now the numbers. For two marbles a distance s apart, at the distance r from the center, one above the other, the pulls differ by 2 g s/r, and they drift apart. Side by side it is g s/r, and they come together. The 2 is there because the pull goes with 1/r²: one percent farther out, two percent weaker.",
    "Add up all three directions: +2 up and down, −1 to one side, −1 to the other. That is zero, and it means that the egg has the same volume as the round cloud. This is always so in empty space. If there were matter inside the cloud, it would shrink.",
    "In the language of curvature: the average is zero in empty space, and still each direction has its own. Going twice as far out leaves an eighth, since g gets four times weaker and r twice as large.",
  ],
  see: {
    demo: { plot: "tidalpull" },
    guess: "Here the falling thing is the whole Earth, and the Moon pulls on it. The graph shows what is left over for the water on each side. On the far side, does the leftover push the water toward the Moon or away from it? And if the Moon stood twice as far away, 520 instead of 260 thousand km, how much would be left: a half, a quarter or an eighth?",
    saw: "On the near side the leftover is above zero, toward the Moon, and on the far side below zero, away from it. So the sea is stretched both ways, and that makes two high tides a day. At 260 it is 3.69 on the near side, and at 520 only 0.45. Twice as far leaves about an eighth.",
  },
  plan: [
    "Which direction: one above the other, or side by side?",
    "Up and down the pulls differ by 2 g s/r and drive apart. Sideways it is g s/r and draws together.",
    "For a drift during a time t treat this difference like any acceleration: ½ × difference × t².",
    "Empty space: the three directions add up to zero. Use that to find a missing one.",
    "Other distances: the leftover goes with M/r³.",
  ],
  say: {
    ask: "You say that a falling box hides gravity. Then how can an astronaut ever know that a planet is near?",
    points: ["A single thing floats and tells nothing", "Two things far apart fall in slightly different ways", "One above the other they drift apart, side by side they come together", "No falling can remove that, and it is the true sign of curvature"],
    model: "One floating stone tells nothing, since the box falls just as it does. But take two stones far apart and wait. If one is above the other, the lower one is pulled harder and they drift apart. If they are side by side, both head for the planet's center and come closer together. No way of falling can hide both drifts. They are small, but they are what is left of gravity, and they mean that space and time are curved there.",
  },
  step: "What no box can hide",
  before: { lesson: "gravity", what: "how the pull gets weaker with the square of the distance" },
  make: (r, level): Made | null => {
    if (level === 1) {
      if (r.chance(0.5)) {
        const km = r.pick(HEIGHTS), R = km * 1000, g = round(GM_EARTH / R ** 2, 3), s = r.pick([2, 3, 4, 5, 8, 10, 12, 20, 25, 40]), upright = r.chance(0.5), side = (g * s) / R, value = (upright ? 2 : 1) * side * 1e6, who = r.pick(["Two stones", "Two wrenches", "Two drops of water", "Two marbles", "Two astronauts"]);
        return {
          question: `${who} float in a large box that falls freely, ${num(km)} km from the center of the Earth. The pull there is ${num(g)} m/s². They are ${s} m apart, ${upright ? "one above the other" : "side by side"}. By how much do their pulls differ${upright ? "" : " along the line between them"}, in millionths of a m/s²?`,
          right: { value, why: `${upright ? "Up and down it is 2 g s/r" : "Side by side it is g s/r"} = ${upright ? "2 × " : ""}${num(g)} × ${s} / ${below(R)} = ${num(value / 1e6)} m/s².` },
          wrong: [
            miss(upright ? value / 2 : value * 2, upright ? "The pull goes with 1/r², so 1% farther out it is 2% weaker. The 2 was left out." : "The 2 belongs to stones one above the other. Side by side the pulls are equally strong and only slanted a little.", upright ? "one-part-only" : "stopped-early", `${upright ? "" : "2 × "}${num(g)} × ${s} / ${below(R)} = ${num((upright ? 1 : 2) * side)}`),
            miss(g * 1e6, `Both feel this pull, and the box falls along with it. What is left is only the difference between the two.`, "floats-no-gravity", `The pull is ${num(g)} m/s²`),
            miss(value * 1000, "The distance r went in as kilometers and s as meters.", "lost-power", `${upright ? "2 × " : ""}${num(g)} × ${s} / ${num(km)} = ${num(value / 1000)}`),
          ],
          typed: { unit: "millionths of a m/s²", hint: upright ? "The pull goes with 1/r². The share by which r changes is s/r, and the pull changes by twice that share." : "Both are pulled toward the center, at a slight angle s/r to each other." },
          solution: [upright ? `The step from one to the other is the share s/r = ${s} / ${below(R)} = ${num(s / R, 5)} of the distance r.` : `Seen from the center the two are at an angle s/r = ${s} / ${below(R)} = ${num(s / R, 5)}, in radians.`, upright ? `The pull goes with 1/r², so it changes by twice this share: 2 × ${num(s / R, 5)} × ${num(g)} = ${num(value / 1e6)} m/s².` : `This share of the pull points toward the other one: ${num(s / R, 5)} × ${num(g)} = ${num(value / 1e6)} m/s².`, `In millionths that is ${num(value)}. It ${upright ? "drives them apart" : "draws them together"}.`],
          sense: `That is only ${num(value / g, 2)} millionths of the pull itself. So nobody notices it in a small box.`,
          proof: () => Math.abs(apart(GM_EARTH, R, s, upright)) * 1e6,
        };
      }
      const a = r.not(-6, 6, [0]), b = r.not(-6, 6, [0]), c = -(a + b), [cloud, where] = r.pick([["A cloud of loose marbles", "between two stars"], ["A cloud of dust grains", "near a planet"], ["A swarm of floating drops", "in a falling box"], ["A handful of loose sand", "near a dark star"], ["A swarm of small steel balls", "between a planet and its moon"], ["A cloud of ice crystals", "high above Jupiter"]] as const);
      if (c === 0 || Math.abs(c) > 9) return null;
      const say = (n: number) => (n > 0 ? `stretched with ${n}` : `squeezed with ${-n}`), units = (n: number) => (Math.abs(n) === 1 ? "unit" : "units"), tell = (n: number) => `${capital(say(n))} ${units(n)}`;
      return {
        question: `${cloud} falls freely through empty space ${where}. Along x it is ${say(a)} ${units(a)}, and along y it is ${say(b)}. What happens along z?`,
        right: { text: tell(c), value: c, why: `In empty space the three directions add up to zero: ${num(a)} ${plus(b)} ${plus(c)} = 0.` },
        wrong: [
          { ...miss(-c, "The size is right. But with this sign the three would not add up to zero.", "wrong-way", `${num(a)} ${plus(b)} = ${num(a + b)}`), text: tell(-c) },
          { ...miss(0, "The zero belongs to all three directions together. Here two of them do not cancel, so the third has to.", "average-is-all", "The average is zero, so z is zero"), text: "Nothing, the average is zero" },
          { ...miss(a, "The directions need not be alike. Only their sum is fixed.", "one-part-only", "The same as along x"), text: tell(a) },
          { ...miss(b, "The directions need not be alike. Only their sum is fixed.", "one-part-only", "The same as along y"), text: tell(b) },
          { ...miss(a - b, "You took the difference of the two. It is the sum of all three that must be zero.", "wrong-way", `${num(a)} ${plus(-b)} = ${num(a - b)}`), text: tell(a - b) },
        ].filter((w) => w.value !== 0 || w.text.startsWith("Nothing")),
        solution: ["In empty space stretching and squeezing balance: the three directions add up to zero. Count stretching as plus and squeezing as minus.", `x and y give ${num(a)} ${plus(b)} = ${num(a + b)}.`, `So z must give ${num(c)}: ${say(c)} ${units(c)}.`],
        sense: "Then the cloud changes its shape and keeps its volume.",
        // A small box: each side changes a little, and the volume must stay what it was.
        proof: () => Math.round(solve((q) => (1 + a * 1e-4) * (1 + b * 1e-4) * (1 + q * 1e-4) - 1, -30, 30) * 10) / 10,
      };
    }
    if (level === 2) {
      if (r.chance(0.6)) {
        const km = r.pick(HEIGHTS.slice(0, 7)), R = km * 1000, g = round(GM_EARTH / R ** 2, 3), s = r.pick([1, 2, 3, 4, 5, 8, 10, 20]), t = r.pick([30, 40, 50, 60, 80, 100]), upright = r.chance(0.6), diff = ((upright ? 2 : 1) * g * s) / R, d = 0.5 * diff * t * t * 1000, what = r.pick(["stones", "marbles", "steel balls", "tools"]);
        if (d < 0.5) return null;
        return {
          question: `A big box falls freely, ${num(km)} km from the center of the Earth, where g is ${num(g)} m/s². In it two ${what} float at rest, ${s} m apart, ${upright ? "one above the other" : "side by side"}. By how many millimeters have they drifted ${upright ? "apart" : "together"} after ${t} seconds?`,
          right: { value: d, why: `The pulls differ by ${upright ? "2 " : ""}g s/r = ${num(diff, 5)} m/s². In ${t} s that makes ½ × ${num(diff, 5)} × ${t}² = ${num(d / 1000)} m.` },
          wrong: [
            miss(upright ? d / 2 : d * 2, upright ? "The pull goes with 1/r², and that brings a factor of 2 for stones one above the other. It was left out." : "The factor of 2 belongs to stones one above the other. Side by side it is only g s/r.", upright ? "one-part-only" : "stopped-early", `½ × ${num(upright ? diff / 2 : diff * 2, 5)} × ${t}² = ${num((upright ? d / 2 : d * 2) / 1000)} m`),
            miss(d / t, "The drift goes with the square of the time, because the speed grows as well.", "wrong-power", `½ × ${num(diff, 5)} × ${t} = ${num(d / t / 1000)} m`),
            miss(0.5 * g * t * t * 1000, "So far each of them falls. But the box falls along with them. Only the difference of the two pulls counts.", "one-part-only", `½ × ${num(g)} × ${t}² = ${num(0.5 * g * t * t)} m`),
            miss(d / 1000, "That is in meters. The question asks for millimeters.", "lost-power", `½ × ${num(diff, 5)} × ${t}² = ${num(d / 1000)}`),
          ],
          typed: { unit: "mm", hint: `First the difference of the pulls, ${upright ? "2 g s/r" : "g s/r"}. Then ½ × this × t², as for any fall from rest.` },
          solution: [`The difference of the pulls is ${upright ? "2 " : ""}g s/r = ${upright ? "2 × " : ""}${num(g)} × ${s} / ${below(R)} = ${num(diff, 5)} m/s².`, "Seen from the box, that is how quickly their speed against each other grows.", `From rest, in ${t} s: ½ × ${num(diff, 5)} × ${num(t * t)} = ${num(d / 1000)} m.`, `That is ${num(d)} mm.`],
          sense: `In the same time the box itself falls ${num((0.5 * g * t * t) / 1000, 2)} km. So only a very careful look shows the drift.`,
          proof: () => { const one = upright ? { x: 0, y: R + s / 2 } : { x: s / 2, y: R }, two = upright ? { x: 0, y: R - s / 2 } : { x: -s / 2, y: R }, end = (from: { x: number; y: number }) => moving(from, (b) => pullAt(GM_EARTH, b.x, b.y), (b) => b.t > t - 0.005, 0.01), p = end(one), q = end(two); return Math.abs(Math.hypot(p.x - q.x, p.y - q.y) - s) * 1000; },
        };
      }
      {
        const x = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 14, 18]), wide = r.pick([10, 20, 30, 50, 100]), long = r.chance(0.5), value = long ? x / 2 : 2 * x, stuff = r.pick(["loose marbles", "steel balls", "small stones", "frozen drops"]), planet = r.pick(["the Earth", "Mars", "the Moon", "Jupiter", "a dark planet"]);
        return {
          question: `A round cloud of ${stuff}, ${wide} m across, falls freely toward ${planet}. After some time it is ${x} cm ${long ? "longer up and down than before. By how many centimeters is it narrower from left to right?" : "narrower from left to right, and just as much from front to back. By how many centimeters is it longer up and down?"}`,
          right: { value, why: long ? `The squeezing is shared by two directions, left to right and front to back. Each takes half: ${num(value)} cm.` : `Both sideways directions together must balance the stretching: ${x} + ${x} = ${num(value)} cm.` },
          wrong: [
            miss(x, long ? "There are two directions sideways, and each one takes only half." : "There are two directions sideways, and the stretching has to make up for both.", "one-part-only", `${x} cm there, ${x} cm here`),
            miss(long ? 2 * x : x / 2, "The factor of 2 went in the wrong way. Up and down it is always the larger one.", "wrong-way", long ? `2 × ${x} = ${2 * x} cm` : `${x} / 2 = ${num(x / 2)} cm`),
            miss(0, "The three directions together give zero. Each one by itself does not.", "average-is-all", "In empty space the average is zero"),
          ],
          typed: { unit: "cm", hint: "Up and down, left and right, front and back: in empty space the three changes add up to zero." },
          solution: ["In empty space the changes along the three directions add up to zero.", "Up and down is one direction. Sideways there are two, and they are alike.", long ? `So ${x} cm more up and down means ${x} / 2 = ${num(value)} cm less in each of the two others.` : `So 2 × ${x} = ${num(value)} cm must have been gained up and down.`],
          sense: "The round cloud becomes an egg that stands upright, with the same volume as before.",
          proof: () => { const D = wide * 100, big = 1e-3, k = big / x, volume = (up: number, side: number) => (1 + (up * k) / D) * (1 + (side * k) / D) ** 2 - 1; return long ? solve((q) => -volume(x, -q), 0, 10 * x) : solve((q) => volume(q, -x), 0, 10 * x); },
        };
      }
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [one, two, m, n] = r.pick([["Moon A", "Moon B", 0, 0], ["Moon A", "Moon B", 0, 0], ["Moon A", "Moon B", 0, 0], ["the Moon", "the Sun", 2.7e7, 389], ["the Moon", "Jupiter", 25800, 1530], ["the Moon", "Venus", 66.3, 100]] as const), real = m > 0, k = real ? m : r.pick([2, 3, 4, 5, 8, 10, 16, 20, 27, 40]), far = real ? n : r.pick([2, 3, 4, 5]), value = k / far ** 3;
      const story = real ? `${capital(two)} has ${num(k)} times the mass of ${one} and is ${two === "the Sun" ? "" : "even at its nearest "}${num(far)} times as far from us.` : `A planet has two moons. ${two} has ${k} times the mass of ${one} and is ${far} times as far away.`;
      if (value === 1) return null;
      return {
        question: `${story} How large are the tides that ${two} makes${real && two !== "the Sun" ? " then" : ""}, compared with those of ${one}? (Tides are what is left over when a whole planet falls.)`,
        right: { value, why: `What is left over goes with M/r³: ${num(k)} / ${num(far)}³ = ${num(value)}.` },
        wrong: [
          miss(k / far ** 2, "That compares the pulls themselves. Tides come from the difference of the pull across the planet, and that has one more r below the line.", "wrong-power", `${num(k)} / ${num(far)}² = ${num(k / far ** 2)}`),
          miss(k / far, "The leftover falls off much faster than evenly. Twice as far leaves an eighth.", "wrong-power", `${num(k)} / ${num(far)} = ${num(k / far)}`),
          miss(k, "The distance matters too, and very much.", "one-part-only", `${num(k)} times the mass, ${num(k)} times the tides`),
          miss(far ** 3 / k, "The fraction is turned over. More mass must make larger tides, and more distance smaller ones.", "upside-down", `${num(far)}³ / ${num(k)} = ${num(far ** 3 / k)}`),
        ],
        typed: { unit: "times", hint: "The leftover is 2 g s/r, and g itself is G M/r². Which power of r is that in all?" },
        solution: ["What is left over between two points a distance s apart is 2 g s/r.", "With g = G M/r² that is 2 G M s/r³. The size of the planet, s, is the same for both.", `The mass brings a factor of ${num(k)}, the distance a factor of 1/${num(far)}³ = ${num(1 / far ** 3)}.`, `Together: ${num(k)} / ${below(far ** 3, 5)} = ${num(value)}.`],
        sense: real ? (two === "the Sun" ? "That is why the Moon rules the tides, though the Sun pulls on us far harder." : "So nobody needs to fear a high tide when that planet comes near.") : value > 1 ? `Here the mass wins over the distance.` : "Here the distance wins over the mass.",
        proof: () => apart(k, far * 1000, 1, true) / apart(1, 1000, 1, true),
      };
    }
    if (kind === 1) {
      const [body, suns] = r.pick([["a black hole", r.pick([3, 5, 8, 10, 20, 30])], ["a neutron star", 1.4], ["a neutron star", 2], ["a white dwarf", r.pick([0.6, 1])]] as const), km = body === "a white dwarf" ? r.pick([10000, 11000, 12000]) : r.pick([1000, 2000, 3000, 4000, 5000, 6000, 8000]), R = km * 1000, s = r.pick([1.6, 1.7, 1.8, 2]), who = r.pick(PEOPLE), g = (GM_SUN * suns) / R ** 2, value = (2 * g * s) / R, G = round(g, 3), out = (2 * G * s) / R, waist = out / 8 / 9.8;
      if (value < 0.2) return null;
      return {
        question: `${who}, ${num(s)} m tall, falls feet first toward ${body}. At ${num(km)} km from its center every kilogram is pulled with ${num(G)} m/s². How much harder than the head are the feet pulled, in m/s²?`,
        right: { value: out, why: `2 g s/r = 2 × ${below(G)} × ${num(s)} / ${below(R)} = ${num(out)} m/s².` },
        wrong: [
          miss(out / 2, "The pull goes with 1/r², so it changes by twice the share s/r. The 2 was left out.", "one-part-only", `${num(G)} × ${num(s)} / ${below(R)} = ${num(out / 2)} m/s²`),
          miss(G, "That is the whole pull. The body falls along with it and does not feel it. Only the difference between head and feet is felt.", "floats-no-gravity", `The pull is ${num(G)} m/s²`),
          miss(out * 1000, "The distance went in as kilometers.", "lost-power", `2 × ${num(G)} × ${num(s)} / ${num(km)} = ${num(out * 1000)}`),
          miss(0, "The fall hides the pull, but not its difference between two places. No falling can hide that.", "average-is-all", "In free fall nothing is felt"),
        ],
        typed: { unit: "m/s²", hint: "Which share of the distance r is the body's length? The pull changes by twice this share." },
        solution: [`From head to feet r changes by the share s/r = ${num(s)} / ${below(R)} = ${num(s / R, 5)}.`, "The pull goes with 1/r², so it changes by twice this share.", `2 × ${num(s / R, 5)} × ${num(G)} = ${num(out)} m/s².`],
        // A body stretched evenly from its middle: the pull at the waist is an eighth of its mass times the difference between the two ends.
        sense: waist > 5 ? `The body is stretched, and the waist must hold about ${num(waist, 2)} times its weight on the Earth. ${waist > 15 ? "Nobody could live through that." : "Nobody could bear that for long."}` : waist > 0.95 ? `The body is stretched, and the waist must hold about ${num(waist, 2) === "1" ? "as much as" : `${num(waist, 2)} times`} its weight on the Earth. It would hurt, and closer in it grows with 1/r³.` : `The body is stretched, but the waist has to hold only about ${num(waist, 2)} of its weight on the Earth. ${waist < 0.5 ? "That is less than when you hang from a bar by your hands." : "One would feel it clearly."} Closer in it grows with 1/r³.`,
        proof: () => apart(GM_SUN * suns, R, s, true),
      };
    }
    const [x, y] = [r.not(-6, 6, [0]), r.not(-6, 6, [0])], empty = r.chance(0.5), z = empty ? -(x + y) : -(x + y) - r.pick([2, 3, 4, 5, 6]), sum = x + y + z;
    if (z === 0 || Math.abs(z) > 14) return null;
    const probe = r.pick(["A probe lets a cloud of tiny steel balls fall freely", "Explorers watch a cloud of loose dust that falls freely", "A robot releases a handful of marbles and watches them fall freely", "Astronauts scatter fine sand and watch it fall freely"]), list = (n: number) => (n > 0 ? `+${n}` : num(n));
    return {
      question: `${probe} somewhere in deep space. Along three directions at right angles they find ${list(x)}, ${list(y)} and ${list(z)} units, with stretching as plus and squeezing as minus. What do these numbers say about the place?`,
      right: empty ? { text: "It is empty, but curved all the same", value: "empty-curved", why: `${num(x)} ${plus(y)} ${plus(z)} = 0. So the average is zero, as in empty space, and still each direction shows something.` } : { text: "There is matter inside the cloud", value: "matter", why: `${num(x)} ${plus(y)} ${plus(z)} = ${num(sum)}. In empty space it would be zero. A cloud that shrinks has matter in it.` },
      wrong: [
        { text: "It is empty, and nothing is curved there", value: "flat", why: empty ? "The sum is zero, but the three numbers are not. In flat space and time every single one would be zero." : `The numbers do not even add up to zero, and in flat space and time every single one would be zero.`, mistake: "average-is-all", work: [empty ? "The sum is zero, so nothing is there" : "The numbers are small"] },
        empty ? { text: "There is matter inside the cloud", value: "matter", why: "Then the cloud would shrink, and the sum would be below zero. Here it is exactly zero.", mistake: "wrong-way", work: ["Something moves, so there must be matter"] } : { text: "It is empty, but curved all the same", value: "empty-curved", why: `For an empty place the three would have to add up to zero. They give ${num(sum)}.`, mistake: "one-part-only", work: ["Stretching and squeezing both occur"] },
        { text: "The measurements must be wrong", value: "wrong", why: "Nothing about them is impossible. Stretching and squeezing in different directions is what curved space and time do.", mistake: "flat-rule", work: ["All directions should be alike"] },
      ],
      solution: [`Add up the three directions: ${num(x)} ${plus(y)} ${plus(z)} = ${num(sum)}.`, empty ? "Zero on average: that is the mark of an empty place." : "Below zero: the cloud as a whole shrinks. In an empty place the sum is zero, so there is matter in the cloud.", empty ? "But the single numbers are not zero. So there is curvature, made by some mass farther away." : "How strongly the volume shrinks tells how much matter there is."],
      sense: "The same rule as for the extra radius: the average belongs to the matter at the place itself, and the rest can come from far away.",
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
  spot: "Two clocks, two people or two atoms are at different heights, or light climbs from one place to another. How far do they get out of step?",
  teach: [
    "Somebody on a high tower claps once a second, for hours. You stand at the foot and count the claps with your own watch. No clap can get lost on the way, and none is added. If you count 1,001 claps in 1,000 of your seconds, there is only one way out: your seconds are longer than those up there. That is what is meant when we say that time runs differently.",
    "Why should it be so? Light that climbs must pay for it, like a stone thrown upward. A stone gets slower. Light cannot, so it loses energy in the only way it has: its waves come less often. Climbing by H costs each kilogram g H, and a kilogram as a whole is worth c². So the share that is lost is g H/c².",
    "For one meter that is 10 / (9 × 10¹⁶), about one part in 10¹⁶. A kilometer makes 10⁻¹³. A day has 86,400 seconds, so a clock 1 km up gains about 10 billionths of a second a day.",
    "Speed works the other way: a moving clock loses the share v²/(2 c²). A satellite has both, so take one from the other. And far from the ground, where g gets weaker, use G M/R − G M/r instead of g H.",
  ],
  see: {
    demo: { plot: "gravclock" },
    guess: "A clock 20 thousand km up gains 46 microseconds a day. How much would one gain at 10 thousand km: half as much, less than half, or more than half?",
    saw: "At 10 thousand km it is 37, far more than half. The first 6 thousand km already bring 30, for gravity is still strong there. And even infinitely far away it would be only 60, so half of all that can be gained lies below that height.",
  },
  plan: [
    "How far apart are they in height? Only the difference H counts.",
    "The share is g H/c². Higher runs faster.",
    "Is one of them moving? Then it loses the share v²/(2 c²). Take that away.",
    "Multiply the share by the time, in seconds.",
    "Only then change to microseconds (10⁻⁶ s) or nanoseconds (10⁻⁹ s).",
  ],
  say: {
    ask: "Isn't it only the clock that ticks wrong up there? Why should time itself run faster?",
    points: ["Light waves, atoms, hearts and clocks all show the same share", "Waves that climb arrive less often, and none are lost on the way", "If only some clocks followed, one could tell in a closed box how high one is", "So there is nothing left that keeps the old time"],
    model: "Every kind of clock shows the same: atoms, quartz, radioactive stones, and also a heart. If only one kind changed, I could compare it with another in a closed room and find out how high up I am. But no experiment in a small box can do that. And one can see it from the outside too: light waves from below arrive upstairs less often, although none get lost. If everything that ticks goes slower, there is nothing left that one could call the true time.",
  },
  step: "The clock upstairs",
  before: { lesson: "special-relativity", what: "why a moving clock runs slow, and by how much" },
  make: (r, level): Made | null => {
    if (level === 1) {
      if (r.chance(0.6)) {
        const low = r.pick([200, 300, 400, 500, 600, 800]), [place, high] = r.pick(PLACES), H = high - low, [span, T, long] = r.pick([["a day", DAY, "86,400 s"], ["a week", 7 * DAY, "604,800 s"], ["a month", 2.59e6, "2.59 × 10⁶ s"]] as const), share = (10 * H) / C2, value = share * T * 1e9;
        return {
          question: `One atomic clock stands in a valley at ${low} m, another like it in ${place} at ${num(high)} m. How many nanoseconds does the higher one gain on the lower one in ${span} (${long})? ${PER}`,
          right: { value, why: `They are ${num(H)} m apart in height. The share is 10 × ${num(H)} / (9 × 10¹⁶) = ${num(share, 5)}, and times ${long} that is ${num(share * T)} s, or ${num(value)} nanoseconds.` },
          wrong: [
            miss((10 * high * T * 1e9) / C2, `${num(high)} m is the height above the sea. The lower clock stands high up too, and only the difference counts.`, "one-part-only", `10 × ${num(high)} / (9 × 10¹⁶) = ${num((10 * high) / C2, 5)}`),
            miss(value / 1000, "Those are microseconds. A nanosecond is a billionth of a second, 10⁻⁹ s.", "lost-power", `${num(share * T)} s = ${num(value / 1000)} microseconds`),
            miss((10 * (high + low) * T * 1e9) / C2, "You added the two heights. Both clocks are above the sea, so it is the difference that separates them.", "wrong-way", `${num(high)} + ${low} = ${num(high + low)} m`),
          ],
          typed: { unit: "ns", hint: "The share is g H/c², with H the difference in height. A nanosecond is 10⁻⁹ s." },
          solution: [`The difference in height is H = ${num(high)} − ${low} = ${num(H)} m.`, `The share is g H/c² = 10 × ${num(H)} / (9 × 10¹⁶) = ${num(share, 5)}.`, `In ${span}: ${num(share, 5)} × ${long.replace(" s", "")} = ${num(share * T)} s.`, `That is ${num(value)} billionths of a second.`],
          sense: "Today's best clocks show such a difference within minutes. In daily life nobody would ever notice.",
          proof: () => byRocket(10, H) * T * 1e9,
        };
      }
      {
        const high = r.int(16, 60) * 500, at = (high + 6371) * 1000, gain = round(byHeight(at), 3), loss = round(bySpeed(at), 3), value = gain - loss, what = r.pick(["A navigation satellite", "A satellite that measures radiation in space", "A satellite for telephone calls", "A research satellite"]), days = r.pick([1, 1, 2, 5, 10]);
        return {
          question: `${what} circles ${num(high)} km above the ground. Because of its height its clock gains ${num(gain)} microseconds a day. Because of its speed it loses ${num(loss)}. How far ahead is it after ${days === 1 ? "one day" : `${days} days`}, in microseconds?`,
          right: { value: value * days, why: `Height and speed work against each other: ${num(gain)} − ${num(loss)} = ${num(value)} a day${days === 1 ? "." : `, and ${days} × ${num(value)} = ${num(value * days)}.`}` },
          wrong: [
            miss((gain + loss) * days, "You added them. But height makes the clock fast and speed makes it slow.", "wrong-way", `${num(gain)} + ${num(loss)} = ${num(gain + loss)}`),
            miss(gain * days, "That is the height alone. The satellite is also moving, and that costs it something.", "one-part-only", `Only the ${num(gain)} count`),
            ...(days > 1 ? [miss(value, `That is one day. The question asks for ${days}.`, "stopped-early", `${num(gain)} − ${num(loss)} = ${num(value)}`)] : [miss(loss, "That is only what the speed costs.", "one-part-only", `Only the ${num(loss)} count`)]),
          ],
          typed: { unit: "µs", hint: "Which of the two makes the clock fast, and which makes it slow?" },
          solution: [`Height: the clock is up where time runs faster, +${num(gain)} microseconds a day.`, `Speed: a moving clock runs slow, −${num(loss)} microseconds a day.`, `Together: ${num(gain)} − ${num(loss)} = ${num(value)} a day.`, ...(days > 1 ? [`In ${days} days: ${days} × ${num(value)} = ${num(value * days)}.`] : [])],
          sense: `Light goes ${num(value * days * 0.3, 2)} km in that time. So the clocks have to be set right before the launch.`,
          proof: () => { const [r1, end] = [6.371e6, at], v = solve((q) => (q * q) / end - GM_EARTH / end ** 2, 0, 1e4), c = 3e6, rate = Math.sqrt(1 - (v / c) ** 2) - 1; return days * DAY * 1e6 * (byClimb(GM_EARTH, r1, end) + (rate * c * c) / C2); },
        };
      }
    }
    if (level === 2) {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [place, high] = r.pick(PLACES), years = r.pick(place.startsWith("a") ? [1, 2, 5, 10, 20] : [1, 5, 10, 20, 30, 50, 70, 80]), [a, b] = r.some(PEOPLE, 2), share = (10 * high) / C2, value = share * years * YEAR * 1e6;
        return {
          question: `${a} and ${b} are twins. ${a} spends ${many(years, "year")} at ${num(high)} m, in ${place}, and ${b} spends the same time at the sea. By how many microseconds is ${a} older afterward? ${PER} A year has 3.16 × 10⁷ s.`,
          right: { value, why: `The share is ${num(share, 5)}. Times ${num(years * YEAR)} s that is ${num(share * years * YEAR, 5)} s, or ${num(value)} microseconds.` },
          wrong: [
            ...(years > 1 ? [miss(value / years, `That is the gain of one year. It adds up over ${years} years.`, "one-part-only", `${num(share, 5)} × 3.16 × 10⁷ = ${num(value / years / 1e6)} s`)] : []),
            miss(value * 1000, "A step from seconds to microseconds went astray. One microsecond is 10⁻⁶ s.", "lost-power", `${num(value / 1e6)} s written as ${num(value * 1000)}`),
            miss(value / 2, "There is no ½ in g H/c². It belongs to the speed, v²/(2 c²).", "stopped-early", `½ × ${num(value, 4)} = ${num(value / 2)}`),
            miss(value / 10, "The g was left out.", "one-part-only", `${num(high)} / (9 × 10¹⁶) = ${num(high / C2)}`),
          ],
          typed: { unit: "µs", hint: `The share is g H/c². Multiply by the seconds in ${many(years, "year")}, then by a million.` },
          solution: [`The share is g H/c² = 10 × ${num(high)} / (9 × 10¹⁶) = ${num(share, 5)}.`, `${years === 1 ? "One year has" : `${years} years have`} ${num(years * YEAR)} seconds.`, `${num(share, 5)} × ${num(years * YEAR)} = ${num(share * years * YEAR, 5)} s.`, `A microsecond is 10⁻⁶ s, so that is ${num(value)} microseconds.`],
          sense: "A blink takes about 200,000 microseconds. Nobody has to move to the coast to stay young.",
          proof: () => byRocket(10, high) * years * YEAR * 1e6,
        };
      }
      if (kind === 1) {
        const H = r.pick([150, 300, 450, 600, 900, 1200, 1500, 1800, 2100, 2700, 3000, 3600, 4500]), gain = round(((10 * H) / C2) * DAY * 1e9, 3), value = (gain * 1e-9 * C2) / (10 * DAY), what = r.pick(["A clock on a mountain", "A clock in a balloon that stands still in the air", ...(H <= 2100 ? ["A clock in a mountain village", "A clock at the top of a cable car"] : [])]);
        return {
          question: `${what} gains ${num(gain)} nanoseconds a day on an equal clock in the valley. How many meters higher is it? ${PER} A day has 86,400 s.`,
          right: { value, why: `The share is ${num(gain)} × 10⁻⁹ / 86,400 = ${num((gain * 1e-9) / DAY, 5)}. So H = share × c²/g = ${num(value)} m.` },
          wrong: [
            miss(value * 10, "The g was left out. From share = g H/c² follows H = share × c²/g.", "one-part-only", `${num((gain * 1e-9) / DAY, 5)} × 9 × 10¹⁶ = ${num(value * 10)} m`),
            miss(value * 2, "There is no ½ in g H/c². That belongs to the speed.", "stopped-early", `2 × ${num(value)} = ${num(value * 2)} m`),
            miss(value * 24, "The gain belongs to a whole day of 86,400 s, not to an hour.", "lost-power", `${num(gain)} × 10⁻⁹ / 3,600 = ${num((gain * 1e-9) / 3600, 5)}`, `H = ${num(value * 24)} m`),
          ],
          typed: { unit: "m", hint: "First the share: the gain in seconds divided by the seconds of a day. It is g H/c²." },
          solution: [`The gain is ${num(gain)} × 10⁻⁹ s in 86,400 s. As a share that is ${num((gain * 1e-9) / DAY, 5)}.`, "This share is g H/c², so H = share × c²/g.", `H = ${num((gain * 1e-9) / DAY, 5)} × 9 × 10¹⁶ / 10 = ${num(value)} m.`],
          sense: "Surveyors have begun to use this: two good clocks, joined by a glass fiber, tell the difference in height.",
          proof: () => solve((h) => byRocket(10, h) * DAY * 1e9 - gain, 10, 20000),
        };
      }
      {
        const [light, f] = r.pick([["Gamma rays from iron", 3.48e18], ["Blue light", 6.5e14], ["Red light", 4.5e14], ["Light from a laser clock", 4.29e14], ["X-rays", 2e18], ["Violet light", 7.5e14]] as const), H = r.pick([10, 20, 22.5, 30, 40, 60, 100, 150, 300]), up = r.chance(0.6), share = (10 * H) / C2, value = share * f, several = !light.includes("ight");
        if (value < 0.01) return null;
        return {
          question: `${light} with ${num(f)} waves a second ${several ? "are" : "is"} sent ${up ? "from the foot of a tower to its top" : "from the top of a tower to its foot"}, ${num(H)} m ${up ? "higher" : "lower"}. ${several ? "They arrive" : "It arrives"} with ${up ? "fewer" : "more"} waves a second than ${several ? "they were" : "it was"} sent with. How many ${up ? "fewer" : "more"}? ${PER}`,
          right: { value, why: `The share is g H/c² = ${num(share, 5)}, and ${num(share, 5)} × ${num(f)} = ${num(value)} waves a second.` },
          wrong: [
            miss(value / 10, "The g was left out of the share.", "one-part-only", `${num(H)} / (9 × 10¹⁶) × ${num(f)} = ${num(value / 10)}`),
            miss(value * 3e8, "You divided by c. The share has c² below the line.", "wrong-power", `10 × ${num(H)} / (3 × 10⁸) × ${num(f)} = ${num(value * 3e8)}`),
            miss(value / 2, "There is no ½ here. That belongs to v²/(2 c²).", "stopped-early", `½ × ${num(value, 4)} = ${num(value / 2)}`),
          ],
          typed: { unit: "waves a second", hint: "By what share does the frequency change? Then take this share of the frequency." },
          solution: [`Light that ${up ? "climbs loses" : "goes down gains"} the share g H/c² of its energy, and its frequency goes with the energy.`, `The share: 10 × ${num(H)} / (9 × 10¹⁶) = ${num(share, 5)}.`, `${num(share, 5)} × ${num(f)} = ${num(value)} waves a second ${up ? "fewer" : "more"}.`],
          sense: H === 22.5 ? "This is the tower of Pound and Rebka in 1960. Only certain iron nuclei are choosy enough to notice so small a change." : "Out of so many waves that is next to nothing. It takes atoms or nuclei that are extremely choosy to notice it.",
          proof: () => byRocket(10, H) * f,
        };
      }
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [star, suns, km] = r.pick([["The white dwarf Sirius B", 1.02, 5850], ["A white dwarf", 0.6, 8900], ["A white dwarf", 0.8, 7100], ["A white dwarf", 1.1, 5100], ["A white dwarf", 0.5, 9800], ["The Sun", 1, 696000], ["A red dwarf star", 0.2, 150000], ["A red dwarf star", 0.4, 260000], ["A blue star", 8, 2900000]] as const), wave = r.pick([400, 486, 500, 589, 600, 656]), share = (GM_SUN * suns) / (km * 1000) / C2, value = share * wave, gm = GM_SUN * suns;
      return {
        question: `${star} has ${suns === 1 ? "1 time" : `${num(suns)} times`} the mass of the Sun and a radius of ${num(km)} km. Light leaves its surface with a wavelength of ${wave} nm and climbs all the way out to us. How many nm longer is its wave when it arrives? (For the Sun G M = 1.327 × 10²⁰ m³/s², and c² = 9 × 10¹⁶.)`.replace("has 1 time the mass of the Sun and", "has"),
        right: { value, why: `The share is G M/(R c²) = ${num(share, 4)}, and that share of ${wave} nm is ${num(value)} nm.` },
        wrong: [
          miss(value * 1000, "The radius went in as kilometers. It must be in meters, like everything in G M.", "lost-power", `G M / (${num(km)} × 9 × 10¹⁶) = ${num(share * 1000, 4)}`, `${num(share * 1000, 4)} × ${wave} = ${num(value * 1000)}`),
          miss(value / 2, "There is no ½ here. The climb costs G M/R for each kilogram, all of it.", "stopped-early", `½ × ${num(share, 4)} × ${wave} = ${num(value / 2)}`),
          miss(wave * (1 + share), "That is the whole wavelength on arrival. The question asks how much longer it is.", "stopped-early", `${wave} + ${num(value)} = ${num(wave * (1 + share), 6)}`),
        ],
        typed: { unit: "nm", hint: "Climbing all the way out costs G M/R for each kilogram. That takes the place of g H." },
        solution: [`On so long a climb g does not stay the same. All the way out costs G M/R for each kilogram: ${num(gm, 5)} / ${below(km * 1000)} = ${num(gm / (km * 1000), 5)}.`, `Divided by c² that is the share: ${num(gm / (km * 1000), 5)} / (9 × 10¹⁶) = ${num(share, 4)}.`, "The light arrives with a lower frequency, so with a longer wave, by this share.", `${num(share, 4)} × ${wave} = ${num(value)} nm.`],
        sense: share > 1e-5 ? "It is a small shift toward red, but large enough to be measured in the light of the star." : "That is a few parts in a million. The motion of the gases in the star shifts its light about as much, so it is hard to see.",
        proof: () => { const R = km * 1000; let sum = 0; for (let from = R; from < 1e6 * R; from *= 2) sum += byClimb(gm, from, 2 * from); return sum * wave; },
      };
    }
    if (kind === 1) {
      const km = r.pick([12000, 14000, 16000, 18000, 20000, 24000, 26600, 29600, 32000, 42200]), R = 6.4e6, up = (4e14 * (1 / R - 1 / (km * 1000))) / C2, speed = 4e14 / (km * 1000) / 2 / C2, value = (up - speed) * DAY * 1e6;
      return {
        question: `A satellite circles the Earth at ${num(km)} km from its center. How many microseconds does its clock gain in a day on a clock at the ground, with height and speed together? (G M = 4 × 10¹⁴ m³/s², R = 6,400 km, c² = 9 × 10¹⁶, a day has 86,400 s. Leave out the turning of the Earth.)`,
        right: { value, why: `Height brings (G M/R − G M/r)/c² = ${num(up, 5)}. Speed costs v²/(2 c²) = G M/(2 r c²) = ${num(speed, 5)}. The difference times 86,400 s is ${num(value)} microseconds.` },
        wrong: [
          miss(up * DAY * 1e6, "That is the height alone. The satellite moves too, and that slows its clock.", "one-part-only", `${num(up, 5)} × 86,400 s = ${num(up * DAY * 1e6)} microseconds`),
          miss((up + speed) * DAY * 1e6, "You added the two. Speed makes the clock slow, so it has to be taken away.", "wrong-way", `${num(up, 5)} + ${num(speed, 5)} = ${num(up + speed)}`),
          miss((up - 2 * speed) * DAY * 1e6, "The ½ in v²/(2 c²) was left out.", "one-part-only", `v²/c² = ${num(2 * speed, 5)}`, `${num(up, 5)} ${plus(-2 * speed, 5)} = ${num(up - 2 * speed)}`),
          miss(((9.8 * (km * 1000 - R)) / C2 - speed) * DAY * 1e6, "You used g H all the way up, as if gravity did not get weaker.", "wrong-power", `9.8 × ${num(km * 1000 - R)} / (9 × 10¹⁶) = ${num((9.8 * (km * 1000 - R)) / C2, 4)}`),
        ].filter((w) => w.value > 0),
        typed: { unit: "µs", hint: "Two parts: the climb costs G M/R − G M/r for each kilogram, and on a circle v² = G M/r." },
        solution: [`Height: G M/R = ${num(4e14 / R)} and G M/r = ${num(4e14 / (km * 1000), 5)}. The difference divided by c² is ${num(up, 5)}.`, `Speed: on a circle v² = G M/r = ${num(4e14 / (km * 1000), 5)}, so v²/(2 c²) = ${num(speed, 5)}.`, `Gain less loss: ${num(up, 5)} − ${num(speed, 5)} = ${num(up - speed)}.`, `Times 86,400 s that is ${num(value / 1e6)} s, or ${num(value)} microseconds.`],
        sense: km > 25000 && km < 27000 ? "This is where navigation satellites fly. Their clocks are built to tick slow by just this much." : "The navigation satellites, at 26,600 km, gain 38 or 39 microseconds a day.",
        proof: () => { const rr = km * 1000, v = solve((q) => (q * q) / rr - 4e14 / rr ** 2, 0, 1e4), c = 3e6; return DAY * 1e6 * (byClimb(4e14, R, rr) + ((Math.sqrt(1 - (v / c) ** 2) - 1) * c * c) / C2); },
      };
    }
    const [planet, g, km] = r.pick([["the Earth", 9.8, 6371], ["Mars", 3.7, 3390], ["Venus", 8.9, 6052], ["Mercury", 3.7, 2440], ["the Moon", 1.6, 1737], ["Titan", 1.35, 2575], ["Ganymede", 1.43, 2634], ["Io", 1.8, 1822], ["a large rocky planet", 14, 9000], ["a large rocky planet", 12, 8000]] as const), age = r.pick([4.5, 4.5, 4, 3, 2, 1]), share = (g * km * 1000) / 2 / C2, years = share * age * 1e9, days = years < 1.5, value = days ? years * 365 : years, unit = days ? "days" : "years";
    return {
      question: `Suppose ${planet} were filled evenly with matter. Its radius is ${num(km)} km, and at the surface g is ${num(g)} m/s². By how many ${unit} has the center fallen behind the surface in ${num(age)} billion years? (Inside such a ball the pull grows evenly from zero at the center. Take c² = 9 × 10¹⁶${days ? ", and 365 days for a year" : ""}.)`,
      right: { value, why: `On the way down the pull is g/2 on average. The share is ½ g R/c² = ${num(share, 5)}, and that share of ${num(age)} billion years is ${num(years)} years${days ? `, or ${num(value)} days` : ""}.` },
      wrong: [
        miss(2 * value, "You used the g of the surface all the way down. The pull gets weaker inside, and on average it is half.", "one-part-only", `g R/c² = ${num(2 * share, 5)}`),
        miss(value / 1000, "The radius went in as kilometers. It must be in meters, as in 9.8 m/s².", "lost-power", `${num(g / 2)} × ${num(km)} / (9 × 10¹⁶) = ${num(share / 1000, 5)}`, `That makes ${num(value / 1000)} ${unit}`),
        ...(days ? [miss(years, "Those are years. The question asks for days.", "lost-power", `${num(share, 5)} × ${num(age * 1e9)} = ${num(years)} years`)] : []),
        miss(value / 2, "The average of a pull that grows evenly from zero is one half of the last value, not a quarter.", "wrong-power", `¼ g R/c² = ${num(share / 2, 5)}`),
      ],
      typed: { unit, hint: "Add up g dH on the way down. If the pull falls evenly from g to zero, what is its average?" },
      solution: ["The share is what the climb from the center to the surface costs each kilogram, divided by c².", `Inside, the pull goes evenly from ${num(g)} down to 0, so on average it is ${num(g / 2)} m/s² over ${num(km * 1000)} m.`, `The share is ${num(g / 2)} × ${num(km * 1000)} / (9 × 10¹⁶) = ${num(share, 5)}.`, `${num(share, 5)} × ${num(age * 1e9)} years = ${num(years)} years${days ? ` = ${num(value)} days` : ""}.`],
      sense: planet === "the Earth" ? "The real Earth has a heavy core, so the pull stays strong much farther down. That makes it about two and a half years." : "The deeper clock is slow, as always. A heavy core would make the difference larger.",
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
  id: "own-time", name: "The path of most own time",
  spot: "Something is thrown or flies along, and its own clock is compared with one that stays below. Or the best height for a throw is asked.",
  teach: [
    "Imagine a job on a hillside. The higher up you stand, the more you are paid for each minute. But hurrying costs you, and it costs with the square of your speed: twice as fast, four times the price. You have exactly 2 seconds, and at the end you must be back where you began. How high do you go?",
    "Not at all brings nothing. Very high pays well up there, but the rush eats up more than you earn. So the best is in between. And the best plan is to leave quickly, slow down, linger near the top where the pay is good, and come back the same way. That is just how a thrown ball moves.",
    "In numbers: at the height h the ball's clock gains g h, and at the speed v it loses ½ v², both divided by c², in every second. For a throw of 2 seconds and with g = 10 it collects 6.0 on average if it goes 1 m high, 16.7 if it goes 5 m high, and nothing any more if it goes 10 m high.",
    "The best height is g t²/8. A real ball goes there without knowing any of this. It is left alone, and that is enough.",
  ],
  see: {
    demo: { plot: "ownclock" },
    guess: "For a throw of 2 seconds the best height is 4.9 m. Set the time to 1 second. Will the best height be half as large, or less? Then set it to 3 seconds, and move your throw until your number is as large as the most possible one.",
    saw: "For 1 second it is 1.2 m, a quarter, and for 3 seconds 11.0 m. The best height goes with the square of the time, just like a fall. And near the top the curve is flat: with 3 seconds a throw one meter too high or too low loses less than one percent. That flatness is what the principle of least action uses.",
  },
  plan: [
    "What does it gain by its height? The share g h/c² in every second.",
    "What does it lose by its speed? The share v²/(2 c²).",
    "Take the loss from the gain. If both change on the way, use their averages over the trip.",
    "For the best throw: h = g t²/8, with the whole time t until the catch.",
    "Check with Newton: from the top the thing falls for t/2.",
  ],
  say: {
    ask: "Why doesn't a ball that wants to collect time fly much higher, where clocks run even faster?",
    points: ["It has to be back at a fixed moment", "Going higher means moving faster", "Speed slows its clock, with the square of the speed", "In between there is a best height, and there a real ball goes"],
    model: "It has to be back at a fixed moment. If it went much higher, it would have to rush up and rush back, and a clock that moves fast runs slow. The gain grows evenly with the height, but the loss grows with its square. So there is a height where gain minus loss is largest. For two seconds that is about five meters, and that is exactly how high a real ball goes.",
  },
  step: "Work one through: the best height",
  before: { lesson: "least-action", what: "why the path with the smallest sum of motion energy minus height energy is the real one" },
  make: (r, level): Made | null => {
    if (level === 1) {
      if (r.chance(0.5)) {
        const [world, g] = r.pick(WORLDS), t = r.pick([1, 1.5, 2, 2.5, 3, 4, 5, 6, 8]), h = (g * t * t) / 8, [thing, m] = r.pick(THROWN), who = r.pick(PEOPLE);
        // Nobody throws faster than about 35 m/s, and a heavy ball goes far more slowly.
        if (h < 0.4 || (g * t) / 2 > (m >= 2 ? 10 : 25)) return null;
        return {
          question: `On ${world}, where g is ${num(g)} m/s², ${who} throws ${an(thing)} of ${num(m)} kg straight up. It must be back in the hand after ${many(t, "second")}. How high should it go, if its own clock is to gain the most? Leave out any air.`,
          right: { value: h, why: `h = g t²/8 = ${num(g)} × ${num(t * t)} / 8 = ${num(h)} m.` },
          wrong: [
            miss(4 * h, `That is how far something falls in ${many(t, "second")}. The ${thing} falls only for half of the time, from the top.`, "stopped-early", `½ × ${num(g)} × ${num(t)}² = ${num(4 * h)} m`),
            miss(2 * h, "At that height gain and loss just cancel. The best height is halfway to it.", "stopped-early", `g t²/4 = ${num(2 * h)} m`),
            miss((g * t) / 8, "The time comes in with its square.", "wrong-power", `${num(g)} × ${num(t)} / 8 = ${num((g * t) / 8)}`),
            miss(h * m, `The mass has no part in it. It stands in the gain and in the loss and drops out.`, "does-not-count", `${num(m)} × ${num(h, 5)} = ${num(h * m)}`),
          ],
          typed: { unit: "m", hint: "h = g t²/8. Is everything in the question needed for that?" },
          solution: [`The height that brings the most own time is h = g t²/8.`, `t² = ${num(t * t)}, so h = ${num(g)} × ${num(t * t)} / 8 = ${num(h)} m.`, `Newton says the same: from the top it falls for ${num(t / 2)} s, and ½ × ${num(g)} × ${num(t / 2)}² = ${num(h)} m.`],
          sense: `The ${num(m)} kg do not matter. A heavy ${thing} thrown the same way goes just as high.`,
          proof: () => bestHeight(t, g),
        };
      }
      const g = 10, h = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 15]), v = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 14, 15]), up = g * h, down = (v * v) / 2, net = up - down, [thing] = r.pick(THROWN), say = (n: number) => `${num(n)} m²/s², so its clock runs ${n > 0 ? "fast" : "slow"}`;
      if (net === 0) return null;
      return {
        question: `At a certain moment a flying ${thing} is ${num(h)} m above your hand and moves at ${num(v, 5)} m/s. How large is g h − ½ v², which divided by c² tells how its clock runs next to yours? Take g = 10.`,
        right: { text: say(net), value: net, why: `g h = ${num(up, 4)} and ½ v² = ${num(down, 4)}. The difference is ${num(net)}, ${net > 0 ? "above zero: the height wins" : "below zero: the speed wins"}.` },
        wrong: [
          { ...miss(up + down, "You added them. Speed never helps a clock, it always costs.", "wrong-way", `${num(up, 4)} + ${num(down, 4)} = ${num(up + down)}`), text: say(up + down) },
          { ...miss(-net, "The two parts have changed places. Height is the gain and speed is the loss.", "wrong-way", `${num(down, 4)} − ${num(up, 4)} = ${num(-net)}`), text: say(-net) },
          { ...miss(up - v * v, "The ½ in front of v² was left out.", "one-part-only", `${num(up, 4)} − ${num(v * v, 5)} = ${num(up - v * v)}`), text: say(up - v * v) },
          { ...miss(up, `That is the height alone. The ${thing} is moving too.`, "one-part-only", `10 × ${num(h)} = ${num(up, 4)}`), text: say(up) },
        ].filter((w) => w.value !== 0),
        solution: [`Gain by height: g h = 10 × ${num(h)} = ${num(up, 4)} m²/s².`, `Loss by speed: ½ v² = ½ × ${num(v * v, 5)} = ${num(down, 4)} m²/s².`, `${num(up, 4)} − ${num(down, 4)} = ${num(net)}. ${net > 0 ? "Above zero, so it runs fast at this moment." : "Below zero, so it runs slow at this moment."}`],
        sense: "Divided by c² that is only a part or two in 10¹⁵, or less. No watch could show it, and yet it decides about the path.",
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
          question: `${v < 100 ? "A small propeller airplane" : "An airliner"} flies for ${hours} hours at a height of ${num(H)} m and at ${v} m/s, with an atomic clock on board. By how many nanoseconds is this clock ahead of one on the ground afterward? Take g = 10 m/s² and c² = 9 × 10¹⁶, and leave out the turning of the Earth.`,
          right: { value, why: `(g h − ½ v²)/c² = (${num(up, 4)} − ${num(down, 4)}) / (9 × 10¹⁶) = ${num(share, 5)}. In ${num(hours * 3600)} s that makes ${num(value)} nanoseconds.` },
          wrong: [
            miss((up / C2) * hours * 3.6e12, "That is the gain by height alone. The airplane is also moving, and that slows its clock.", "one-part-only", `${num(up, 4)} / (9 × 10¹⁶) × ${num(hours * 3600)} s`),
            miss(((up + down) / C2) * hours * 3.6e12, "You added the two. Height makes the clock fast, speed makes it slow.", "wrong-way", `${num(up, 4)} + ${num(down, 4)} = ${num(up + down)}`),
            miss(((up - 2 * down) / C2) * hours * 3.6e12, "The ½ in front of v² was left out.", "one-part-only", `${num(up, 4)} − ${num(2 * down)} = ${num(up - 2 * down)}`),
            miss(value / 3600, "You multiplied by the hours. The time must be in seconds.", "lost-power", `${num(share, 5)} × ${hours} = ${num(share * hours)}`),
          ].filter((w) => w.value > 0),
          typed: { unit: "ns", hint: "In each second the clock gains the share (g h − ½ v²)/c². How many seconds does the flight last?" },
          solution: [`Gain by height: g h = 10 × ${num(H)} = ${num(up, 4)}. Loss by speed: ½ v² = ½ × ${num(v * v, 5)} = ${num(down, 4)}.`, `Together: ${num(up, 4)} − ${num(down, 4)} = ${num(up - down)} m²/s². Divided by c² the share is ${num(share, 5)}.`, `The flight lasts ${hours} × 3,600 = ${num(hours * 3600)} s.`, `${num(share, 5)} × ${num(hours * 3600)} = ${num(value / 1e9)} s, or ${num(value)} nanoseconds.`],
          sense: "In 1971 clocks were flown around the world in airliners. They came back different by some tens to hundreds of nanoseconds, as calculated.",
          proof: () => exactShare(up, v) * hours * 3600 * 1e9,
        };
      }
      if (kind === 1) {
        const t = r.pick([1, 2, 3, 4]), best = (10 * t * t) / 8, x = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8]), h = round(x * best, 4), value = 100 * (2 * x - x * x), [thing] = r.pick(THROWN), who = r.pick(["A drone", "A robot hand", "A small lift"]);
        return {
          question: `For a trip of ${many(t, "second")}, up and back, the best height is ${num(best, 4)} m (with g = 10). ${who} carries ${an(thing)} along the same kind of path, but to ${num(h)} m. What percentage of the largest possible extra time does its clock collect?`,
          right: { value, why: `The height is ${num(x)} of the best one. The gain is ${num(2 * x)} and the loss ${num(x * x)} in units of the best result, and ${num(2 * x)} − ${num(x * x)} = ${num(value / 100)}.` },
          wrong: [
            miss(100 * x, "The gain grows evenly with the height, but the loss grows with its square. So the result does not go evenly.", "wrong-power", `${num(h)} / ${num(best, 4)} = ${num(100 * x)}%`),
            miss(100 * x * x, "The square belongs to the loss alone. The gain goes evenly with the height.", "one-part-only", `${num(x)}² = ${num(100 * x * x)}%`),
            miss(200 * x, "That is the gain by height alone. The speed takes some of it away.", "one-part-only", `2 × ${num(x)} = ${num(200 * x)}%`),
            ...(x > 1 ? [miss(100 * (2 - x), "The result does fall again above the best height, but as a parabola and not evenly.", "wrong-power", `100 − ${num(100 * (x - 1))} = ${num(100 * (2 - x))}%`)] : []),
          ],
          typed: { unit: "%", hint: "Gain: 2 g h/3. Loss: 8 h²/(3 t²). Put in both heights and compare." },
          solution: [`Gain less loss is 2 g h/3 − 8 h²/(3 t²). At the best height, h = ${num(best, 4)}: ${num((20 * best) / 3, 5)} − ${num((8 * best * best) / (3 * t * t), 5)} = ${num((20 * best) / 3 - (8 * best * best) / (3 * t * t))}.`, `At h = ${num(h)}: ${num((20 * h) / 3, 5)} − ${num((8 * h * h) / (3 * t * t), 5)} = ${num((20 * h) / 3 - (8 * h * h) / (3 * t * t))}.`, `As a share of the best: ${num(value)}%.`, `Shorter: with x = ${num(x)} times the best height it is 2 x − x² = ${num(2 * x)} − ${num(x * x)} = ${num(value / 100)}.`],
          sense: x > 0.55 && x < 1.45 ? "It is far from the best height, and still most of the gain is there. Around the best height the curve is flat." : "The parabola is flat at its top and steep far away from it.",
          proof: () => (100 * collected(h, t, 10)) / collected(best, t, 10),
        };
      }
      const [T, x, own] = r.pick([[5, 3, 4], [5, 4, 3], [10, 6, 8], [10, 8, 6], [13, 5, 12], [13, 12, 5], [17, 8, 15], [17, 15, 8], [25, 7, 24], [25, 24, 7], [15, 9, 12], [20, 12, 16], [20, 16, 12], [26, 10, 24], [2.5, 1.5, 2], [6.5, 2.5, 6]] as const), unit = r.pick([["seconds", "light-seconds", "second"], ["minutes", "light-minutes", "minute"], ["years", "light-years", "year"]] as const), what = r.pick(unit[2] === "year" ? ["Two stars flare up", "Two beacons blink once"] : ["Two lamps flash", "Two signals are sent", "Two beacons blink once"]);
      return {
        question: `${what}, ${num(T)} ${unit[0]} and ${num(x)} ${unit[1]} apart for us. You fly steadily from the one to the other and are there both times. How many ${unit[0]} does your own clock count in between?`,
        right: { value: own, why: `t² − x²/c² is the same for everybody: ${num(T * T)} − ${num(x * x)} = ${num(own * own)}. For you x is zero, so your time is √${num(own * own)} = ${num(own)}.` },
        wrong: [
          miss(T - x, "The two do not subtract like that. It is the squares that count.", "wrong-power", `${num(T)} − ${num(x)} = ${num(T - x)}`),
          miss(Math.hypot(T, x), "You added the squares, as for distances on paper. For space and time together there is a minus.", "flat-rule", `√(${num(T * T)} + ${num(x * x)}) = ${num(Math.hypot(T, x))}`),
          miss(T, "That is the time by our clocks. Yours is moving, so it counts less.", "stopped-early", `${num(T)} ${unit[0]} for everybody`),
          miss(own * own, "The root is still missing.", "stopped-early", `${num(T * T)} − ${num(x * x)} = ${num(own * own)}`),
        ],
        typed: { unit: unit[0], hint: "Everybody finds the same value for t² − x²/c². What is x for you, who are there both times?" },
        solution: [`For us: t² − x²/c² = ${num(T)}² − ${num(x)}² = ${num(T * T)} − ${num(x * x)} = ${num(own * own)}.`, "For you both happen right beside you, so x = 0, and the number must be the same.", `So your t² = ${num(own * own)}, and your clock counts ${num(own)} ${unit[0]}.`],
        sense: `You fly with ${num(x / T)} of the speed of light. ${num(T)} × √(1 − ${num(x / T)}²) = ${num(own)}, the slow moving clock.`,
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
        right: { value, why: `Per second it collects 2 g h/3 − 8 h²/(3 t²) = ${num(each, 5)} m²/s². Times ${num(t)} s and divided by 9 × 10¹⁶ that is ${num(value)} × 10⁻¹⁶ s.` },
        wrong: [
          miss((20 * h * t) / 27, "That is the gain by height alone. The speed takes a part of it away.", "one-part-only", `2 g h/3 = ${num((20 * h) / 3, 5)}`, `${num((20 * h) / 3, 5)} × ${num(t)} / 9 = ${num((20 * h * t) / 27)}`),
          miss((10 * h * t) / 9, "That would be a clock held at the top the whole time. The average height is only two thirds of it, and there is a loss as well.", "one-part-only", `g h × t / c² = ${num((10 * h * t) / 9)} × 10⁻¹⁶`),
          ...(t === 1 ? [] : [miss(each / 9, `That is the average for one second. The trip lasts ${num(t)}.`, "stopped-early", `${num(each, 5)} / 9 = ${num(each / 9)}`)]),
          miss((((20 * h) / 3 - (16 * h * h) / (3 * t * t)) * t) / 9, "The ½ in front of v² was left out.", "one-part-only", `${num((20 * h) / 3, 5)} ${plus((-16 * h * h) / (3 * t * t), 5)} = ${num((20 * h) / 3 - (16 * h * h) / (3 * t * t))}`),
        ].filter((w) => w.value > 0.01),
        typed: { unit: "× 10⁻¹⁶ s", hint: "Average gain g × 2 h/3, average loss ½ × 16 h²/(3 t²). Take the difference, multiply by the time and divide by c²." },
        solution: [`Average gain: 10 × 2 × ${num(h)} / 3 = ${num((20 * h) / 3, 5)} m²/s².`, `Average loss: ½ × 16 × ${num(h)}² / (3 × ${num(t * t)}) = ${num((8 * h * h) / (3 * t * t), 5)} m²/s².`, `The difference is ${num(each, 5)}. Over ${many(t, "second")}: ${num(each * t, 5)}.`, `Divided by 9 × 10¹⁶ that is ${num(value)} × 10⁻¹⁶ s.`],
        sense: h === best ? "This is the best height for this time, so no other path would give more." : `The best height would be ${num(best)} m. It would give ${num((100 * t * t * t) / 24 / 9)} of these units.`,
        proof: () => collected(h, t, 10) / 9,
      };
    }
    if (kind === 1) {
      const t = r.pick([2, 3, 4, 5, 6]), h = round(t * t * r.pick([0.4, 0.5, 0.6, 0.75, 0.8, 1, 1.2, 1.25, 1.5]), 2), v = (4 * h) / t, up = 7.5 * h, down = (v * v) / 4, each = up - down, who = v > 10 ? "A racing drone" : r.pick(["A fast elevator", "A drone", "A quick crane"]);
      if (each < 2 || down < 0.12 * up) return null;
      return {
        question: `${who} lifts a clock steadily to ${num(h)} m in ${num(t / 4)} s, holds it there for ${num(t / 2)} s, and brings it down steadily in ${num(t / 4)} s. Per second of the whole trip, how much does it collect on average, as g h − ½ v² in m²/s²? Take g = 10.`,
        right: { value: each, why: `On average it is ¾ × ${num(h)} m high, which gives ${num(up, 4)}. It moves at ${num(v, 5)} m/s for half of the time, which costs ½ × ½ × ${num(v, 5)}² = ${num(down, 4)}. So ${num(each, 5)} is left.` },
        wrong: [
          miss(10 * h - down, `It is at the top for only half of the time. While it goes up and down, it is on average only halfway up.`, "one-part-only", `10 × ${num(h)} − ${num(down, 4)} = ${num(10 * h - down)}`),
          miss(up - 2 * down, "It moves only for half of the time, so the loss counts only half as much.", "one-part-only", `${num(up, 4)} ${plus(-2 * down, 4)} = ${num(up - 2 * down)}`),
          miss(up, "That is the gain alone. Moving up and down costs something.", "one-part-only", `10 × ¾ × ${num(h)} = ${num(up, 4)}`),
          miss(up + down, "Speed never helps a clock. Its part has to be taken away.", "wrong-way", `${num(up, 4)} + ${num(down, 4)} = ${num(up + down)}`),
        ].filter((w) => w.value > 0),
        typed: { unit: "m²/s²", hint: "Cut the trip into three parts. For each one: the average height, the speed, and its share of the time." },
        solution: [`Heights: a quarter of the time going up, on average at ${num(h / 2)} m, half of the time at ${num(h)} m, and a quarter going down, again at ${num(h / 2)} m on average.`, `Average height: ¼ × ${num(h / 2)} + ½ × ${num(h)} + ¼ × ${num(h / 2)} = ${num(0.75 * h, 5)} m. The gain is 10 × ${num(0.75 * h, 5)} = ${num(up, 4)}.`, `Speed: ${num(h)} m in ${num(t / 4)} s is ${num(v, 5)} m/s, for half of the time. The loss is ½ × (½ × ${num(v, 5)}²) = ${num(down, 4)}.`, `Gain less loss: ${num(up, 4)} − ${num(down, 4)} = ${num(each, 5)} m²/s².`],
        sense: `The best throw for ${t} s would collect ${num((100 * t * t) / 24)}. A thing that is left alone always does better than one that is carried in some other way.`,
        proof: () => area((s) => { const now = s < t / 4 ? v * s : s > (3 * t) / 4 ? v * (t - s) : h, move = s < t / 4 || s > (3 * t) / 4 ? v : 0; return 10 * now - (move * move) / 2; }, 0, t, 4000) / t,
      };
    }
    const [thing, speeds] = r.pick([["An airliner", [200, 220, 240, 250, 260]], ["A fighter jet", [300, 350, 400, 450]], ["A small airplane", [50, 60, 70, 80, 90]], ["A racing drone", [30, 35, 40, 45]], ["A helicopter", [55, 65, 75]], ["A hang glider", [12, 15, 18, 20]]] as const), v = r.pick(speeds), ask = r.chance(0.5), H = (v * v) / 20;
    return {
      question: ask ? `${thing} flies level at ${v} m/s. At what height do the effects of height and speed on a clock on board just cancel? Take g = 10 m/s², and leave out the turning of the Earth.` : `${thing} flies level at a height of ${num(H)} m. At what speed, in m/s, would a clock on board keep in step with one on the ground? Take g = 10 m/s², and leave out the turning of the Earth.`,
      right: ask ? { value: H, why: `g h = ½ v² gives h = v²/(2 g) = ${num(v * v, 5)} / 20 = ${num(H)} m.` } : { value: v, why: `½ v² = g h gives v = √(2 g h) = √${num(v * v, 5)} = ${v} m/s.` },
      wrong: ask ? [
        miss(2 * H, "The ½ in front of v² was left out.", "one-part-only", `v²/g = ${num(2 * H)} m`),
        miss(v / 20, "The speed comes in with its square.", "wrong-power", `${v} / 20 = ${num(v / 20)}`),
        miss(10 * H, "That is ½ v². Divide it by g to get a height.", "stopped-early", `½ × ${v}² = ${num((v * v) / 2)}`),
      ] : [
        miss(v / Math.SQRT2, "The ½ in front of v² was left out.", "one-part-only", `√(10 × ${num(H)}) = ${num(v / Math.SQRT2)} m/s`),
        miss(v * v, "That is the square of the speed. The root is missing.", "stopped-early", `2 × 10 × ${num(H)} = ${num(v * v, 5)}`),
        miss(v / Math.sqrt(10), "The g was left out.", "one-part-only", `√(2 × ${num(H)}) = ${num(v / Math.sqrt(10))} m/s`),
      ],
      typed: { unit: ask ? "m" : "m/s", hint: "Gain and loss are equal: g h = ½ v²." },
      solution: ["Height brings the share g h/c², speed costs v²/(2 c²).", "They cancel when g h = ½ v². The c² drops out.", ask ? `h = v²/(2 g) = ${num(v * v, 5)} / 20 = ${num(H)} m.` : `v² = 2 g h = 2 × 10 × ${num(H)} = ${num(v * v, 5)}, so v = ${v} m/s.`],
      sense: thing === "An airliner" ? "Airliners fly at 10,000 to 12,000 m, much higher than this. So the height wins, and their clocks run fast." : "It is the height from which something must fall to get this speed. That is no accident: both compare g h with ½ v².",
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
  spot: "Someone flies past and finds other numbers for the matter or the curvature. Or you are asked how many equations or numbers there are.",
  teach: [
    "Run against heavy rain. More drops hit your face each second, and each one hits harder, so your speed counts twice. With dust near the speed of light it goes further. Fly at 0.6 of it. Lengths along your way are shorter, so you find 1.25 times as many grains in each cubic meter, and each grain has 1.25 times the energy. Together 1.25 × 1.25. That is why products of two parts of your motion come in.",
    "Your motion has four parts: how fast you go through time, and along x, y and z. How many products of two can one make of four things? Think of four friends. Each two shake hands once, which makes 6. And each one can also clap alone, which makes 4 more. Ten in all. So ten numbers tell every passerby how much energy the matter holds.",
    "The curvature that you find in your space is made in the same way, of ten numbers of its own. The rule for the extra radius must be true for everybody who flies past, in any direction and at any speed. That works only if the two lists agree number by number. So one small rule becomes ten equations.",
    "How can one pick a single number out of such a sum? Fly once to the left and once to the right. The squares are the same for both, and only the mixed product turns its sign. The difference of the two results shows it alone.",
  ],
  plan: [
    "Counting: write the parts in a row. Squares first, one for each part, then every pair once.",
    "Flying past: find γ = 1/√(1 − v²/c²). Then u_t = γ and u_x = γ v/c.",
    "Dust at rest: a passerby finds γ² times the density.",
    "In general: T_tt u_t² + 2 T_tx u_t u_x + T_xx u_x². Watch the sign of u_x.",
    "To single out a mixed number, compare the flight to the left with the one to the right.",
  ],
  say: {
    ask: "Newton needed one equation for gravity. Why does Einstein need ten?",
    points: ["His rule must hold for everybody who flies past", "Each of them mixes energy, flow and stress in a different way", "For all of them together one needs ten numbers, four squares and six pairs", "Curvature has ten matching numbers, and each must fit its partner"],
    model: "Einstein's rule is really one sentence: the extra radius of a small ball goes with the energy in it. But it must be true for everyone who flies past. Someone who moves finds a mixture of energy, streaming and pressure, made of products of two parts of the motion. There are four squares and six pairs, so ten. The curvature that they measure is made of ten numbers in the same way. For the rule to hold in every case, the ten must agree one by one.",
  },
  step: "Going deeper: count the products",
  before: { lesson: "tensors", what: "a table of numbers for one point, such as the stress, and how its numbers mix when you turn" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const kind = r.int(0, 2), n = r.int(3, 8), k = n - 1;
      if (kind === 0) {
        const time = r.chance(0.6), parts = time ? n : k, all = (parts * (parts + 1)) / 2;
        if ((time && n === 3) || parts < 3) return null;
        const [story, unit] = time ? r.pick([[`Imagine a world with time and ${WORDS[k]} of space. How many numbers would one need there to say all about the matter at one point?`, "numbers"], [`Imagine a world with time and ${WORDS[k]} of space. How many different products of two parts can be made there from the arrow of someone's motion?`, "products"], [`Science fiction: a world has time and ${WORDS[k]} of space. How many equations would Einstein's law have there?`, "equations"]] as const) : r.pick([[`The stress at a point is a table with a row and a column for each direction of space. Opposite places in it are equal. How many different numbers would it have in a world with ${WORDS[k]} of space?`, "numbers"], [`How a crystal answers an electric field is told by a table with a row and a column for each direction of space. Opposite places in it are equal. How many different numbers would be in it, if there were ${WORDS[k]} of space?`, "numbers"]] as const);
        return {
          question: story,
          right: { value: all, why: `There are ${parts} parts. That makes ${parts} squares and ${all - parts} pairs, ${all} together.` },
          wrong: [
            miss(parts * parts, "In the full table each pair stands twice, such as xy and yx. They are the same number and count once.", "pairs-wrong", `${parts} × ${parts} = ${parts * parts}`),
            miss(all - parts, `Those are the pairs of different parts. The ${parts} squares belong to it too.`, "pairs-wrong", `Only the pairs: ${all - parts}`),
            miss(parts, "Those are the squares alone. The pairs of different parts are missing.", "pairs-wrong", `Only the squares: ${parts}`),
          ],
          typed: { unit, hint: "Write the parts in a row. Count the squares, then every pair once." },
          solution: [`The parts are ${time ? `time and ${k} for space, together ${parts}` : `${parts}, one for each direction`}.`, `Squares: ${parts}, one for each part.`, `Pairs: the first part goes with ${parts - 1} others, the second with ${parts - 2} that are new, and so on. That gives ${all - parts}.`, `Together ${parts} + ${all - parts} = ${all}.`],
          sense: "For our own world, with four parts, the same count gives 4 + 6 = 10.",
          proof: () => products(parts),
        };
      }
      const [v, gamma, ux] = r.pick(FAST);
      if (kind === 1) {
        const rho = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 20]), value = gamma * gamma * rho, what = r.pick(["A cloud of dust at rest", "A cold cloud of atoms at rest", "A swarm of small grains at rest", "A bank of fine ice grains at rest"]), unit = r.pick(["grams in each cubic km", "mg in each cubic km"]);
        return {
          question: `${what} has ${rho} ${unit}. A probe flies through it at ${v} of the speed of light. What density does the probe find, with the energy of motion counted as mass, in the same unit?`,
          right: { value, why: `γ = ${num(gamma, 5)}. The grains stand closer by γ, and each has γ times the energy: ${num(gamma, 5)}² × ${rho} = ${num(value)}.` },
          wrong: [
            miss(gamma * rho, "One factor γ is missing. The grains are packed closer, and each of them also has more energy.", "one-part-only", `${num(gamma, 5)} × ${rho} = ${num(gamma * rho)}`),
            miss(rho, "That is what someone at rest in the cloud finds. The probe finds shorter lengths and more energy.", "flat-rule", `The density stays ${rho}`),
            miss(rho / (gamma * gamma), "Turned over. Lengths get shorter for the probe, so the grains are closer together and not farther apart.", "upside-down", `${rho} / ${num(gamma, 5)}² = ${num(rho / (gamma * gamma))}`),
          ],
          typed: { unit: unit.split(" ")[0] + " per km³", hint: "Two things change for the probe: how closely the grains stand, and how much energy each one has." },
          solution: [`γ = 1/√(1 − ${v}²) = ${num(gamma, 5)}.`, `Lengths along the way are shorter by γ, so the grains stand ${num(gamma, 5)} times as close.`, `Each grain has γ times the energy, and so γ times the mass.`, `Together: ${num(gamma, 5)} × ${num(gamma, 5)} × ${rho} = ${num(value)}.`],
          sense: "At slow speeds γ is 1, and everybody agrees about the density. That is our daily life.",
          proof: () => passing(rho, 0, 0, v),
        };
      }
      const which = r.chance(0.5), value = which ? gamma : ux;
      return {
        question: `${r.pick(["A ship", "A probe", "A grain of dust", "A proton"])} flies along x at ${v} of the speed of light. The arrow of its motion has the parts u_t, u_x, u_y and u_z: how far it goes in time and in space while its own clock moves on by one. How large is ${which ? "u_t" : "u_x"}?`,
        right: { value, why: which ? `u_t is γ = 1/√(1 − ${v}²) = ${num(gamma, 5)}.` : `u_x is γ v/c = ${num(gamma, 5)} × ${v} = ${num(ux, 5)}.` },
        wrong: [
          which ? miss(1 / gamma, "While its own clock counts one second, more than one second goes by for us. So the number must be larger than 1.", "upside-down", `√(1 − ${v}²) = ${num(1 / gamma)}`) : miss(v, "That is the way for each of our seconds. Here it is counted for each second of its own clock, which is slow.", "one-part-only", `v/c = ${v}`),
          which ? miss(ux, "That is u_x, the way through space.", "stopped-early", `γ v/c = ${num(ux, 5)}`) : miss(gamma, "That is u_t, the way through time.", "stopped-early", `γ = ${num(gamma, 5)}`),
          which ? miss(1, "u_t is 1 only for something at rest.", "flat-rule", "One second is one second") : miss(v / gamma, "Its own clock is slow, so for each of its seconds it gets farther, not less far.", "upside-down", `${v} / ${num(gamma, 5)} = ${num(v / gamma)}`),
        ],
        typed: { unit: "", hint: which ? "How many of our seconds go by while its own clock counts one?" : "First γ. Then how far it gets in γ of our seconds." },
        solution: [`γ = 1/√(1 − v²/c²) = 1/√(1 − ${num(v * v)}) = ${num(gamma, 5)}. That many of our seconds go by in one of its own, so u_t = ${num(gamma, 5)}.`, `In that time it gets γ v farther: u_x = ${num(gamma, 5)} × ${v} = ${num(ux, 5)}.`, "u_y and u_z are zero, since it moves only along x."],
        sense: `Test: u_t² − u_x² = ${num(gamma * gamma, 5)} − ${num(ux * ux, 5)} = 1, as for everybody.`,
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
          question: `For someone at rest the matter in a certain place has T_tt = ${tt}, T_tx = ${num(flow)} and T_xx = ${xx}, all in the same unit. A probe flies past along x with u_t = ${num(gamma, 4)} and u_x = ${num(ux * s, 4)}. How much energy does it find in each cubic meter, in this unit?`,
          right: { value, why: `T_tt u_t² + 2 T_tx u_t u_x + T_xx u_x² = ${num(tt * gamma ** 2, 4)} ${plus(mixed, 4)} ${plus(xx * ux ** 2, 4)} = ${num(value)}.` },
          wrong: [
            miss(value - mixed / 2, "The mixed product comes twice, as tx and as xt. The 2 was left out.", "pairs-wrong", `T_tx u_t u_x = ${num(mixed / 2)}, counted once`),
            miss(value - 2 * mixed, `The mixed piece has the sign of T_tx times u_x, and that is ${mixed > 0 ? "plus" : "minus"} here.`, "wrong-way", `${num(tt * gamma ** 2, 4)} ${plus(-mixed, 4)} ${plus(xx * ux ** 2, 4)} = ${num(value - 2 * mixed)}`),
            miss(tt * gamma ** 2, "That would do for dust at rest. Here energy also streams, or pushes, and the probe notices it.", "one-part-only", `${tt} × ${num(gamma, 5)}² = ${num(tt * gamma ** 2, 4)}`),
            miss(tt, "That is what someone at rest finds. The probe moves.", "flat-rule", `T_tt = ${tt}`),
          ],
          typed: { unit: "of these units", hint: "T_tt u_t² + 2 T_tx u_t u_x + T_xx u_x². Take care of the signs." },
          solution: [`First square: T_tt u_t² = ${tt} × ${num(gamma, 5)}² = ${num(tt * gamma ** 2, 4)}.`, `Mixed: 2 T_tx u_t u_x = 2 × ${flow < 0 ? `(${num(flow)})` : flow} × ${num(gamma, 5)} × ${s < 0 ? `(${num(-ux, 5)})` : num(ux, 5)} = ${num(mixed, 4)}.`, `Second square: T_xx u_x² = ${xx} × ${num(ux * ux, 5)} = ${num(xx * ux ** 2, 4)}.`, `Together: ${num(tt * gamma ** 2, 4)} ${plus(mixed, 4)} ${plus(xx * ux ** 2, 4)} = ${num(value)}.`],
          sense: mixed > 0 ? "The mixed piece is above zero: the probe flies against the stream and meets more of it." : "The mixed piece is below zero: the probe flies along with the stream and meets less of it.",
          proof: () => passing(tt, flow, xx, v * s),
        };
      }
      if (kind === 1) {
        const [size, number_] = r.pick([[4, 20], [5, 50], [6, 105], [7, 196], [8, 336]] as const), eqs = (size * (size + 1)) / 2, free = number_ - eqs, story = r.pick(["The rest can reach out through empty space. How many numbers is that?", "How many are left free where there is no matter?", "How many can a distant mass still use to make itself felt across empty space?"]);
        const start = r.pick(["Imagine a world with", "Suppose that a world had", "Science fiction again: a world has"]);
        return {
          question: `${start} time and ${WORDS[size - 1]} of space. There the curvature at a point takes ${number_} numbers. Einstein's law fixes some of them by the matter at that point. ${story}`,
          right: { value: free, why: `The law has ${size} + ${eqs - size} = ${eqs} equations. So ${number_} − ${eqs} = ${free} stay free.` },
          wrong: [
            miss(number_ - size * size, "In the full table each pair stands twice. The equations are fewer than that.", "pairs-wrong", `${number_} − ${size} × ${size} = ${number_ - size * size}`),
            miss(eqs, "Those are the ones that the matter at the place itself fixes.", "stopped-early", `${size} squares and ${eqs - size} pairs`),
            miss(number_ - (eqs - size), "The squares were forgotten. They are equations too.", "pairs-wrong", `${number_} − ${eqs - size} = ${number_ - eqs + size}`),
            miss(number_, "Without matter the equations still hold. They say that this many combinations are zero.", "one-part-only", `All ${number_} are free`),
          ].filter((w) => w.value > 0),
          typed: { unit: "numbers", hint: "How many equations are there in such a world? Count squares and pairs." },
          solution: [`With time there are ${size} directions.`, `Products of two: ${size} squares and ${eqs - size} pairs, so ${eqs} equations.`, `Each equation fixes one combination. ${number_} − ${eqs} = ${free} stay free.`],
          sense: size === 4 ? "That is our own world. Through these ten numbers the Earth holds the Moon." : "In our own world 20 − 10 = 10 stay free, and through them the Earth holds the Moon.",
          // Another way: a table of all sheets against all sheets, without its double places, and one condition for every four different directions.
          proof: () => { const sheets = products(size, (i, j) => i !== j); let four = 0; for (let a = 0; a < size; a++) for (let b = 0; b < a; b++) for (let c = 0; c < b; c++) for (let d = 0; d < c; d++) four++; return products(sheets) - four - products(size); },
        };
      }
      const e = r.pick([1.5, 2, 3, 4, 5, 6, 8, 12]), value = e * gamma * gamma, unit = r.pick(["mm", "nanometers", "micrometers"]), who = r.pick(["A ship flies", "A probe flies", "Someone flies"]);
      return {
        question: `Inside a huge cloud of dust at rest, you measure a small ball and find an extra radius of ${num(e)} ${unit}. ${who} through at ${v} of the speed of light and measures a ball of the same radius, by its own rulers and its own clocks. What extra radius does it find, in ${unit}?`,
        right: { value, why: `In its ball there is γ² = ${num(gamma * gamma, 5)} times the density, so γ² times the mass and γ² times the extra radius: ${num(value)} ${unit}.` },
        wrong: [
          miss(e, "The rule is the same for everybody, but the mass that they find in their ball is not.", "flat-rule", "The same rule, so the same number"),
          miss(e * gamma, "Two things change: the grains stand closer, and each has more energy. That makes two factors γ.", "one-part-only", `${num(gamma, 5)} × ${num(e)} = ${num(gamma * e)}`),
          miss(e / (gamma * gamma), "For the ship there is more energy in its ball, not less.", "upside-down", `${num(e)} / ${num(gamma * gamma, 5)} = ${num(e / (gamma * gamma))}`),
        ],
        typed: { unit, hint: "The extra radius goes with the mass in the ball. How much denser is the dust for someone who flies past?" },
        solution: ["The rule holds for the ship too: extra radius = G M/(3 c²), with the mass that the ship finds in its own ball.", `γ = 1/√(1 − ${v}²) = ${num(gamma, 5)}. The grains stand closer by γ, and each has γ times the energy.`, `So the ship finds γ² = ${num(gamma * gamma, 5)} times the mass in a ball of the same radius.`, `${num(gamma * gamma, 5)} × ${num(e)} = ${num(value)} ${unit}.`],
        sense: "The ship's space is not your space. What it calls now is a mixture of your places and your times, so it may well measure another curvature.",
        proof: () => (e * passing(5, 0, 0, v)) / 5,
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const right = round(sum(1), 4), left = round(sum(-1), 4), value = round((right - left) / (4 * gamma * ux), 3);
      return {
        question: `Two probes fly past a stream of hot gas along x, equally fast, one to the right and one to the left. Both have u_t = ${num(gamma, 4)}. The first has u_x = ${num(ux, 4)}, the second u_x = ${num(-ux, 4)}. In each cubic meter the first finds an energy of ${num(right, 4)} units, the second ${num(left, 4)}. How large is T_tx, with its sign?`,
        right: { text: `${num(value)} units`, value, why: `In the difference only the mixed piece is left: ${num(right, 4)} − ${num(left, 4)} = 4 T_tx u_t u_x. So T_tx = ${num(right - left)} / ${num(4 * gamma * ux, 5)} = ${num(value)}.` },
        wrong: [
          { ...miss(-value, `The first probe has the positive u_x and finds ${right > left ? "more" : "less"}. So T_tx must be ${right > left ? "above" : "below"} zero.`, "wrong-way", `(${num(left, 4)} − ${num(right, 4)}) / ${num(4 * gamma * ux, 5)}`), text: `${num(-value)} units` },
          { ...miss(2 * value, "Each probe has the piece 2 T_tx u_t u_x, once with plus and once with minus. The difference is four times T_tx u_t u_x.", "pairs-wrong", `${num(right - left)} / ${num(2 * gamma * ux, 5)} = ${num(2 * value)}`), text: `${num(2 * value)} units` },
          { ...miss(right - left, "That is the difference itself. It still has to be divided by 4 u_t u_x.", "stopped-early", `${num(right, 4)} − ${num(left, 4)} = ${num(right - left)}`), text: `${num(right - left)} units` },
        ],
        solution: ["The first finds T_tt u_t² + 2 T_tx u_t u_x + T_xx u_x². For the second u_x has the other sign.", "The squares are the same for both and drop out of the difference. Left is 4 T_tx u_t u_x.", `The difference is ${num(right, 4)} − ${num(left, 4)} = ${num(right - left)}, and 4 u_t u_x = 4 × ${num(gamma, 5)} × ${num(ux, 5)} = ${num(4 * gamma * ux, 5)}.`, `T_tx = ${num(right - left)} / ${num(4 * gamma * ux, 5)} = ${num(value)}.`],
        sense: `The probe that flies to the ${right > left ? "right" : "left"} finds more, so it flies against the stream. The energy streams to the ${right > left ? "left" : "right"}.`,
        proof: () => solve((q) => passing(tt, q, xx, v) - passing(tt, q, xx, -v) - (right - left), -50, 50),
      };
    }
    if (kind === 1) {
      const [a, b, c] = [r.not(-4, 9, [0]), r.not(-4, 9, [0]), r.not(-4, 9, [0])], K = a + b + c, rad = r.pick([1000, 2000, 3000, 6000]), power = r.pick([-17, -18, -19]), value = ((rad ** 3 / 18) * K * 10 ** power) * 1e6, tiny = value < 0.1, f = tiny ? 1000 : 1, unit = tiny ? "nanometers" : "micrometers";
      if (K <= 0 || value > 900 || value < 1e-4) return null;
      const list = (n: number) => `${num(n)} × 10${power === -17 ? "⁻¹⁷" : power === -18 ? "⁻¹⁸" : "⁻¹⁹"}`;
      return {
        question: `At some place three bugs measure the curvature of three sheets through the same point: K_xy = ${list(a)}, K_xz = ${list(b)} and K_yz = ${list(c)}, in 1/m². What is the extra radius of a ball with a radius of ${num(rad / 1000)} km there, in ${unit}?`,
        right: { value: value * f, why: `(r³/18) × (K_xy + K_xz + K_yz) = ${num(rad ** 3 / 18, 5)} × ${list(K)} = ${num(value / 1e6)} m.` },
        wrong: [
          miss(3 * value * f, "For the ball the average of the three sheets counts, a third of the sum. 6 times 3 is 18.", "one-part-only", `r³/6 × ${list(K)} = ${num((3 * value) / 1e6)} m`),
          ...(a > 0 && a !== K ? [miss((value * f * 3 * a) / K, "That is the extra radius of one bug on one sheet. The ball has to do with all three.", "average-is-all", `r³/6 × ${list(a)} = ${num((value * 3 * a) / K / 1e6)} m`)] : []),
          miss((value * f * (Math.abs(a) + Math.abs(b) + Math.abs(c))) / K, "A sheet like a saddle counts with a minus. It takes something away.", "wrong-way", `${Math.abs(a)} + ${Math.abs(b)} + ${Math.abs(c)} = ${Math.abs(a) + Math.abs(b) + Math.abs(c)}`),
          miss((value * f) / 1000, "The digits are right. A step between meters and small units went astray.", "lost-power", `${num(value / 1e6)} m written as ${num((value * f) / 1000)} ${unit}`),
          miss((value * f * 18) / rad, "The radius comes in with its cube, r³/18.", "wrong-power", `r² × ${list(K)}`),
        ],
        typed: { unit, hint: "Each sheet alone would give K r³/6. The ball takes the average of the three." },
        solution: ["A bug on one sheet finds the extra radius K r³/6. The ball favors no direction and takes the average of the three.", `The sum of the K's is ${num(a)} ${plus(b)} ${plus(c)} = ${num(K)}, times 10${power === -17 ? "⁻¹⁷" : power === -18 ? "⁻¹⁸" : "⁻¹⁹"}.`, `r³/18 = ${num(rad)}³ / 18 = ${num(rad ** 3 / 18, 5)} m³.`, `Together ${num(value / 1e6)} m, which is ${num(value * f)} ${unit}.`],
        sense: `The sum is G_tt, the part that goes with the matter. ${a < 0 || b < 0 || c < 0 ? "Saddles and balls may well stand side by side at one point." : "Here all three sheets are like balls."}`,
        proof: () => { const one = (q: number) => (q * 10 ** power * rad ** 3) / 6; return ((one(a) + one(b) + one(c)) / 3) * 1e6 * f; },
      };
    }
    if (v < 0.5) return null;
    const hot = r.pick([["a hot gas of light", 1 / 3, "a third"], ["a gas of very fast particles", 1 / 3, "a third"], ["a gas of rather fast particles", 1 / 4, "a quarter"], ["a gas of rather fast particles", 1 / 5, "a fifth"]] as const), energy = r.pick([3, 6, 9, 12, 15, 24, 30]), press = energy * hot[1], value = energy * gamma ** 2 + press * ux ** 2;
    return {
      question: `In ${hot[0]} the energy in each cubic meter is T_tt = ${energy} units. It pushes equally in all directions with a pressure of ${hot[2]} of that, so T_xx = ${num(press)}, and nothing streams, so T_tx = 0. How much energy in each cubic meter does a ship find that flies past at ${v} of the speed of light?`,
      right: { value, why: `T_tt u_t² + T_xx u_x² = ${energy} × ${num(gamma ** 2, 5)} + ${num(press)} × ${num(ux ** 2, 5)} = ${num(value)}.` },
      wrong: [
        miss(energy * gamma ** 2, "That is right for dust, which does not push. The pressure counts for someone who moves.", "one-part-only", `${energy} × ${num(gamma ** 2, 5)} = ${num(energy * gamma ** 2, 4)}`),
        miss(energy, "That is what someone at rest in the gas finds.", "flat-rule", `T_tt = ${energy}`),
        miss(energy + press, "The two numbers do not add up plainly. Each goes with the square of its own part of the motion.", "one-part-only", `${energy} + ${num(press)} = ${num(energy + press)}`),
        miss(energy * gamma + press * ux, "Each number goes with a product of two parts, here with u_t² and u_x². The squares were left out.", "wrong-power", `${energy} × ${num(gamma, 5)} + ${num(press)} × ${num(ux, 5)} = ${num(energy * gamma + press * ux)}`),
      ],
      typed: { unit: "units", hint: "u_t = γ and u_x = γ v/c. Which of the pieces are left when T_tx is zero?" },
      solution: [`γ = 1/√(1 − ${v}²) = ${num(gamma, 5)}, so u_t² = ${num(gamma ** 2, 5)} and u_x² = (${num(gamma, 5)} × ${v})² = ${num(ux ** 2, 5)}.`, "Nothing streams, so the mixed piece is zero.", `${energy} × ${num(gamma ** 2, 5)} = ${num(energy * gamma ** 2, 4)}, and ${num(press)} × ${num(ux ** 2, 5)} = ${num(press * ux ** 2, 4)}.`, `Together ${num(value)} units.`],
      sense: "So pressure bends space and time as well. In our Sun it hardly matters, in a collapsing star it matters very much.",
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
      idea: "from-inside", level: 1, options: [{ mistake: "needs-outside", work: ["To see a shape one must look at it from outside.", "The bug cannot get outside, so it cannot know."] }, null, { mistake: "bent-is-curved", work: ["On a ball a straight walk brings you back.", "So whoever comes back lives on a ball."] }],
      solution: ["The bug has rulers and can measure angles. It has no view from outside, so ask what it can find with these.", "On a flat table the angles of every triangle add up to 180 degrees. On a ball they make more, and the larger the triangle, the more.", "So it lays out a big triangle and adds up the angles. More than 180 means a ball.", "Coming back to the start proves nothing, for that happens on a rolled-up sheet of paper too, and there every triangle has 180 degrees."],
      sense: "Surveyors on the Earth do just this. Between far mountaintops they find a little more than 180 degrees.",
    },
    // On a ball 40,000 km around, a bug draws a circle around the pole with a radius of 10,000 km.
    "1fvf0ak": {
      idea: "bug-numbers", level: 1,
      typed: [
        { value: 6.283, why: "2 π is what a table gives. On the ball the circle has been measured: it is the equator, 40,000 km long.", mistake: "flat-rule", work: ["2 π = 6.28 for every circle"] },
        { value: 2, why: "You took half of the equator, or the way across. The whole way around is 40,000 km.", mistake: "one-part-only", work: ["20,000 / 10,000 = 2"] },
        { value: 0.25, why: "The fraction is turned over. The question is how many radii fit into the way around.", mistake: "upside-down", work: ["10,000 / 40,000 = 0.25"] },
        { value: 40000, why: "That is the way around in km. The question asks how many times the radius it is.", mistake: "stopped-early", work: ["The equator is 40,000 km long."] },
      ],
      solution: ["The circle is the equator, so the way around is 40,000 km.", "Its radius, measured along the ground from the pole, is 10,000 km.", "40,000 / 10,000 = 4."],
      sense: "It is less than 6.28, as it must be on a ball: over the bulge the radius is long for so small a circle.",
    },
    // Which of these surfaces is curved for a bug that lives on it?
    "1u8iwjq": {
      idea: "from-inside", level: 1, options: [{ mistake: "bent-is-curved", work: ["The tube looks round, so it is curved."] }, { mistake: "bent-is-curved", work: ["The sheet has a bend in it, so it is curved there."] }, null],
      solution: ["For the bug only distances and angles along the surface exist.", "Rolling or folding a sheet of paper stretches nothing. All distances and angles stay as they were, so for the bug it is as flat as a table.", "The skin of an orange cannot be pressed flat without tearing. So its distances do not fit on a table, and the bug can find that out."],
      sense: "Try it with gift paper. It goes smoothly around a tube, and always makes creases on a ball.",
    },
    // The Sun has 333,000 times the Earth's mass. What extra radius?
    oais8d: {
      idea: "extra-radius", level: 1,
      typed: [
        { value: 499500, why: "Those are millimeters: 1.5 × 333,000. The question asks for meters.", mistake: "lost-power", work: ["1.5 × 333,000 = 499,500"] },
        { value: 4.58, why: "The Sun is 109 times as wide as the Earth, and you took that into account. But the width does not stand in the rule.", mistake: "does-not-count", work: ["499.5 / 109 = 4.58"] },
        { value: 0.1, why: "You took the third root of 333,000, about 69. That is how the width would grow with the same stuff. The extra radius goes with the mass itself.", mistake: "wrong-power", work: ["∛333,000 = 69.3", "0.0015 × 69.3 = 0.104"] },
        { value: 1.5, why: "Not every ball has 1.5 mm. That belongs to the mass of the Earth.", mistake: "one-part-only", work: ["The extra radius is 1.5"] },
      ],
      solution: ["The rule is: extra radius = G M/(3 c²). It goes in step with the mass, and nothing else in it changes.", "333,000 times the mass gives 333,000 times the extra radius.", "1.5 mm is 0.0015 m, and 0.0015 × 333,000 = 500 m."],
      sense: "Half a kilometer sounds like a lot. But the Sun's radius is 696,000 km, so it is less than one part in a million.",
    },
    // You are in a small closed box and you float.
    "15oss8r": {
      idea: "falling-free", level: 2, options: [null, { mistake: "floats-no-gravity", work: ["Near the Earth a stone falls down.", "So let go of one and see."] }, { mistake: "made-an-exception", work: ["Light has no weight, so gravity does nothing to it.", "It could show how the box is moving."] }],
      solution: ["Far from all stars nothing pulls on anything, so everything in the box floats.", "In free fall near the Earth you, the stone and the box all fall alike. So everything in the box floats there too.", "Light makes no exception. In both boxes it crosses in a straight line.", "Only with a large box or much time could you see two stones drift together or apart. In a small box and a short time nothing can tell."],
      sense: "Astronauts float although the Earth is only 400 km away. Nothing they feel tells them that it is there.",
    },
    // A small ball of empty space lies high above the Earth. Does zero extra radius mean no curvature?
    "1kvqgw6": {
      idea: "leftover", level: 2, options: [{ mistake: "average-is-all", work: ["The extra radius is zero.", "Zero means that there is nothing."] }, null, { mistake: "average-is-all", work: ["There must be curvature near the Earth.", "The rule says zero, so the rule is wrong."] }],
      solution: ["The extra radius of a ball is an average over all directions. In empty space this average is zero, near the Earth too.", "Let two stones fall, one above the other: they drift apart. Let two fall side by side: they drift together.", "So up and down there is something, and sideways there is something with the opposite sign: +2, −1 and −1. They add up to zero, but none of them is zero.", "So there is curvature up there, and the rule holds as well."],
      sense: "If nothing were left there, the Moon could not make tides on the Earth across empty space.",
    },
    // A clock stands on a mountain at 3,000 m.
    yjt6hg: {
      idea: "clock-upstairs", level: 2,
      typed: [
        { value: 5.27, why: "You put in a ½. It belongs to the speed, v²/(2 c²). With height it is g H/c² without a half.", mistake: "stopped-early", work: ["½ × 10.53 = 5.27"] },
        { value: 1.05, why: "The g was left out of the share, or a power of ten slipped. The share is 10 × 3,000 / (9 × 10¹⁶).", mistake: "one-part-only", work: ["3,000 / (9 × 10¹⁶) = 3.33 × 10⁻¹⁴", "3.33 × 10⁻¹⁴ × 3.16 × 10⁷ = 1.05 × 10⁻⁶ s"] },
        { value: 0.0105, why: "Those are milliseconds. One microsecond is 10⁻⁶ s, so multiply the seconds by a million.", mistake: "lost-power", work: ["1.05 × 10⁻⁵ s = 0.0105 milliseconds"] },
        { value: 0.0289, why: "That is the gain of one day. The question asks for a year.", mistake: "one-part-only", work: ["3.33 × 10⁻¹³ × 86,400 s = 2.9 × 10⁻⁸ s"] },
      ],
      solution: ["The higher clock runs faster by the share g H/c².", "10 × 3,000 / (9 × 10¹⁶) = 30,000 / (9 × 10¹⁶) = 3.33 × 10⁻¹³.", "In a year of 3.16 × 10⁷ s that adds up to 3.33 × 10⁻¹³ × 3.16 × 10⁷ = 1.05 × 10⁻⁵ s.", "A microsecond is 10⁻⁶ s, so it is 10.5 microseconds."],
      sense: "Tiny, but for an atomic clock of today it is easy to see, already after some minutes.",
    },
    // Who ages faster, someone who lives on a mountain or someone who lives by the sea?
    "1be0qaq": {
      idea: "clock-upstairs", level: 1, options: [{ mistake: "wrong-way", work: ["Height changes the clocks.", "Down below, gravity is stronger, so there things go faster."] }, null, { mistake: "made-an-exception", work: ["The rule is about clocks.", "A body is no clock."] }],
      solution: ["A clock that is higher by H runs faster by the share g H/c².", "This is not about gears. Atoms, hearts and cells all follow, for otherwise one could tell in a closed box how high up one is.", "So the body on the mountain runs through more time than the one by the sea.", "At 3,000 m it is about 10 microseconds a year."],
      sense: "In 80 years that is less than a thousandth of a second. No one has to move to the sea for it.",
    },
    // Satellite clocks gain 46 microseconds a day from height and lose 7 from speed.
    "1g6n8aj": {
      idea: "clock-upstairs", level: 1,
      typed: [
        { value: 53, why: "You added the two. But speed makes a clock slow, so it works against the height.", mistake: "wrong-way", work: ["46 + 7 = 53"] },
        { value: 46, why: "That is the height alone. The satellite moves as well, and that costs 7.", mistake: "one-part-only", work: ["Only the height counts: 46"] },
        { value: 7, why: "That is what the speed takes away. What is left of the gain is asked.", mistake: "stopped-early", work: ["The loss is 7"] },
      ],
      solution: ["Height: the clock is where time runs faster, +46 microseconds a day.", "Speed: a moving clock runs slow, −7 microseconds a day.", "Together 46 − 7 = 39 microseconds a day."],
      sense: "The height wins, because these satellites fly very high. For a space station only 400 km up the speed wins, and its clocks run slow.",
    },
    // A ball must be back in your hand after 4 seconds.
    "1fsqppj": {
      idea: "own-time", level: 1,
      typed: [
        { value: 80, why: "That is how far a thing falls in 4 seconds. The ball falls only for half of the time, from the top.", mistake: "stopped-early", work: ["½ × 10 × 4² = 80 m"] },
        { value: 40, why: "At this height gain and loss just cancel. The best height is halfway to it.", mistake: "stopped-early", work: ["g t²/4 = 10 × 16 / 4 = 40 m"] },
        { value: 5, why: "The time must be squared. t² is 16, and not 4.", mistake: "wrong-power", work: ["10 × 4 / 8 = 5"] },
      ],
      solution: ["High up its clock gains, but going high means rushing, and that costs. In between there is a best height, h = g t²/8.", "t² = 4 × 4 = 16.", "h = 10 × 16 / 8 = 20 m.", "Newton gives the same: from the top it falls for 2 seconds, and ½ × 10 × 2² = 20 m."],
      sense: "A ball thrown up so that it stays away for 4 seconds really goes 20 m high, about as high as a house with six floors.",
    },
    // In Einstein's picture, why does a dropped apple fall?
    j9q24e: {
      idea: "falling-free", level: 2, options: [{ mistake: "pull-kept", work: ["The Earth is heavy, so it pulls.", "The apple gives way to the pull."] }, { mistake: "rubber-sheet", work: ["Mass makes a dent in space.", "Things slide down into the dent."] }, null],
      solution: ["Ask what touches the apple once it has left the hand. Nothing does. So in Einstein's picture it is left alone.", "What is left alone takes the path on which its own clock counts the most.", "Near the Earth time runs faster higher up. The path of most own time leads down in ever faster motion, exactly as Newton says.", "The ground comes in the way. From then on something does push the apple: the ground, upward."],
      sense: "A falling person feels nothing, and a standing one feels the floor. In this picture that is just as it should be.",
    },
    // Imagine a world with time and only two directions of space. How many equations?
    "100mtof": {
      idea: "ten-numbers", level: 1,
      typed: [
        { value: 9, why: "In a table of 3 by 3 each pair stands twice. tx and xt are one and the same product.", mistake: "pairs-wrong", work: ["3 × 3 = 9"] },
        { value: 3, why: "Those are only the squares, or only the pairs. Both kinds count.", mistake: "pairs-wrong", work: ["tt, xx and yy make 3"] },
        { value: 10, why: "That is our own world, with three directions of space. This one has only two.", mistake: "one-part-only", work: ["Einstein's law has ten equations"] },
      ],
      solution: ["The parts are t, x and y.", "Squares: tt, xx, yy. That is 3.", "Pairs of different parts: tx, ty, xy. That is 3 more.", "Each product gives one equation, so 3 + 3 = 6."],
      sense: "For our world the same count gives 4 squares and 6 pairs, the ten equations.",
    },
  },
};
