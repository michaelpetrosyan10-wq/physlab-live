/** Vectors: arrows, their parts, and laws that hold for people facing any way. */
import type { Random } from "../random";
import { type Case, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake, Value } from "../types";
import { capital, G_EARTH as g, num as short, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "left-something-behind", habit: "part", name: "Left part of the experiment behind",
    thinking: "You watched the thing in front of you, and it behaved in a new way. So it looks as if the place, the direction, the motion or chance made the difference. What's easy to miss is something big and quiet that was acting on it the whole time.",
    why: [
      "Take a pendulum clock to the Moon, and it runs at less than half its normal pace. The Moon doesn't have different laws, though. The Earth's pull is what drives the pendulum, so the Earth is part of the clock, and you left it behind.",
      "Now do it again, but bring along everything that pulls, pushes, warms or lights the thing. Whenever people have done that, it worked exactly as before.",
    ],
    fix: "Ask what else is acting on the thing, like the Earth, the air, magnets or the Sun. Move those along in your mind too, and then compare.",
    always: "If it works differently there, look for the part that didn't come along.",
  },
  {
    id: "up-is-special", habit: "everyday", name: "Took up and down for something in space",
    thinking: "All your life things have fallen down and never sideways, so it feels as if that one direction is built into the world itself.",
    why: [
      "People in Australia stand with their feet toward yours, and things fall down for them too. So down isn't one direction that everybody shares. It's just the direction toward the center of the Earth.",
      "In a space station water floats around as a ball, and a candle burns with a round flame. Nothing there tells you which way is up.",
    ],
    fix: "Try saying \"toward the Earth\" instead of \"down\". Then you can hear that it's about a thing, not about a direction in empty space.",
    always: "Down means toward the Earth. Empty space has no down.",
  },
  {
    id: "map-is-the-thing", habit: "viewpoint", name: "Took the numbers for the thing itself",
    thinking: "The numbers are what you work with, so they start to feel like the thing itself. Then it seems that a part should keep its value, or that two people with different numbers can't both be right.",
    why: [
      "Lay a pencil on graph paper and count the squares, say 4 across and 3 up. Now turn the paper under the pencil. You get different numbers, even though nobody touched the pencil.",
      "What doesn't change is the pencil's length, which is still 5 squares. The length belongs to the pencil alone, but the parts depend on the pencil and the paper together.",
    ],
    fix: "Ask whether you need a map to get the number. You do for a part. You don't for a length, for the angle between two arrows or for a dot product.",
    always: "Turn the paper in your mind. Whatever changes belongs to the map.",
  },
  {
    id: "place-and-direction", habit: "viewpoint", name: "Mixed up place and direction",
    thinking: "Every map has a starting point and a direction it faces, and the two always come together. So it's easy to mistake one for the other, or to remember the turn and forget that somebody is also standing in a different place.",
    why: [
      "A lamppost in an empty square makes one place special, but it looks the same from every side. A steady wind over a plain makes one direction special, but it's the same wherever you stand. So you can have either one without the other.",
      "It works that way on a map too. If you turn on the spot, a tree stays just as far away. If you take a few steps to the side, the arrow from you to the tree is a new one, even if you're still facing the same way.",
    ],
    fix: "Ask where it is, and then separately which way it points. Taking a step changes the first, and turning changes the second.",
    always: "Ask two questions: from where, and facing which way?",
  },
  {
    id: "arrows-as-numbers", habit: "adding", name: "Treated arrows like plain numbers",
    thinking: "You took the sizes and combined them the way you would with prices. When two arrows point exactly the same way that's right, so it often works.",
    why: [
      "Walk 3 m forward and 3 m back. You've walked 6 m, but you're right where you began, so this time 3 and 3 made 0.",
      "Or let two people pull a cart with 30 N each. Side by side they make 60 N, at a right angle 42 N, and against each other nothing at all. The sizes alone can't tell you which it is.",
    ],
    fix: "Before you combine two arrows, look at the angle between them. Then work with their parts, one direction at a time.",
    always: "With arrows, check the angle before you add or multiply.",
  },
  {
    id: "speed-is-velocity", habit: "names", name: "Took the speed for the velocity",
    thinking: "In everyday talk the two words mean the same thing. And when the speedometer needle isn't moving, it seems that nothing about the motion is changing.",
    why: [
      "Sit in a car that takes a sharp bend at a steady 50 km/h, and close your eyes. You can feel right away that something is changing, even though the needle doesn't move.",
      "Or think of a ball that comes at a wall at 5 m/s and bounces back at 5 m/s. If its velocity hadn't changed, it would still be heading into the wall.",
    ],
    fix: "Speed is only the length of the velocity arrow. So ask whether the length has changed, and then whether the direction has.",
    always: "Velocity has a direction. If the arrow turned, it changed.",
  },
  {
    id: "only-one-part", habit: "part", name: "Counted only one part",
    thinking: "One of the numbers stands out and gives you most of the answer. The other one points somewhere else, so it seems to have nothing to do with it, or it slipped your mind.",
    why: [
      "To cross a rectangular field from corner to corner, you have to cover its length and its width. If you only go the length, you end up at the wrong corner.",
      "Every arrow on a flat map has two parts. If you drop one, you're describing a different arrow, one that's shorter and points somewhere else.",
    ],
    fix: "Make a small table with one column for each direction. If a column is empty, you'll see that something is missing.",
    always: "Make a column for each direction, and don't leave any empty.",
  },
  {
    id: "lost-direction", habit: "direction", name: "Lost track of direction",
    thinking: "Your sizes are right, but one of them went in with the wrong sign. It's easy to do, because \"5 m south\" looks a lot like \"5 m\", and the little word at the end is quickly overlooked.",
    why: [
      "Take an elevator up 5 floors and then down 2. If you count both as plus, you should be 7 floors up, and one look out the window tells you that you aren't.",
      "South is negative north, and west is negative east. That minus sign is all those words are telling you, so if you leave it out, the arrow points the opposite way.",
    ],
    fix: "Make east and north positive. Then put a sign in front of every number before you calculate anything.",
    always: "Give west and south their minus before you do anything else.",
  },
  {
    id: "wrong-share", habit: "reading", name: "Matched a number with the wrong direction",
    thinking: "You had the right numbers, but two of them traded places. Cosine and sine look alike, and so do an east part and a north part when they're written side by side.",
    why: [
      "You can test cosine and sine with no turn at all. Then the angle is 0, the cosine is 1 and the sine is 0. Since x′ has to come out as x, it's x that goes with the cosine.",
      "For the parts, think of a train on its rails. If you push it from the side with all your strength, it doesn't roll any faster. In the same way, a push to the north does nothing for a motion to the east.",
    ],
    fix: "Ask which direction each number belongs to. The side that touches the angle takes the cosine, and the side across from it takes the sine. East goes with east, and north with north.",
    always: "For every number, ask which direction it belongs to.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "The number you found is right, and you do need it along the way. It took some work to get there, so it feels like the end.",
    why: [
      "Say you walk 6 m and 8 m, and you get 36 + 64 = 100. That walk can't have taken you 100 m away, so the size tells you there's still a square root to take.",
      "The unit tells you too. A distance doesn't come in square meters, and an acceleration doesn't come in meters per second.",
    ],
    fix: "Say what your number is, with its unit. Then compare that with what the question asks for.",
    always: "Say what your number is, and its unit, before you answer.",
  },
  {
    id: "any-list", habit: "names", name: "Went by how many numbers there are",
    thinking: "On paper all you see is numbers, two or three for an arrow and one for a scalar. So it seems natural to go by the count, and to take any list or quantity for a vector, or any single number for a scalar.",
    why: [
      "Your age, your height and your shoe size are three numbers. Which way would that arrow point? And would you get any older if you turned the map?",
      "When you turn the map, the parts of a real arrow mix while its length stays the same. That's a strict test, and an ordinary list doesn't pass it.",
    ],
    fix: "Turn the map in your mind. If the numbers mix the way the parts of a step do, it's a vector. If it's a single number and it stays exactly the same, it's a scalar.",
    always: "It isn't the three numbers that make a vector. It's how they change with the map.",
  },
  {
    id: "one-part-law", habit: "viewpoint", name: "Built a law on one part alone",
    thinking: "The east part of a force is a number, and so is a temperature or an energy. With a number on each side, there seems to be no reason why they couldn't be equal.",
    why: [
      "Give the map a quarter turn. The east part of a push may go from 5 to 0, but your soup stays just as hot. So even if the two numbers were equal before, they aren't now.",
      "Nature doesn't know which way your map is lying. If a law is only true for people facing one way, it isn't a law of nature. It's an accident of the map.",
    ],
    fix: "Look at both sides. Two arrows are fine, because they turn together. Two plain numbers that everybody agrees on are fine too. A single part is neither.",
    always: "Arrow equals arrow, or number equals number. Never one part alone.",
  },
  {
    id: "turned-or-turning", habit: "change", name: "Took turned for turning, or moving for accelerating",
    thinking: "In everyday talk these are nearly the same: turned and turning, moving and speeding up. So they look like one case, and it seems that either all of it makes a difference or none of it does.",
    why: [
      "Sit on an office chair with your eyes closed. If somebody turned it before you sat down, you can't tell. If it's spinning, you know at once, because your arms want to fly outward.",
      "On a train the tea lies flat in your cup, whether you're standing still or going a steady 200 km/h. When the train pulls out or takes a bend, the tea climbs up one side. What you notice is acceleration, and going around in a circle is acceleration too.",
    ],
    fix: "Ask whether the velocity is changing right now. If you're only facing another way, or moving steadily in a straight line, you won't notice anything. If you're still turning or speeding up, you will.",
    always: "Turned isn't turning, and moving isn't speeding up. Only acceleration shows.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Forgot that the speed is squared",
    thinking: "It's twice as fast, so it should be twice as much. Most things in daily life do grow like that, so the square is easy to miss, or to undo as if it were just a factor of two.",
    why: [
      "Take the same bend twice as fast. Your velocity arrow is twice as long, and you're also through the bend in half the time. So twice the change has to happen in half the time, and that's four times as much.",
      "Drivers know this from experience. A bend that feels comfortable at 50 km/h can throw you off the road at 100.",
    ],
    fix: "Remember why v² / R has a square. The speed counts once for the length of the arrow, and once more for how fast it swings around.",
    always: "In a bend, twice the speed means four times the acceleration.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the formula upside down",
    thinking: "You had the right numbers, but one of them ended up on the wrong side of the fraction. A formula looks just as respectable upside down.",
    why: [
      "Make one number huge and see what happens. With an enormous radius the bend is nearly straight, and you hardly feel anything. So R has to be on the bottom.",
      "It's the same with time. If the same change in velocity takes longer, the acceleration is smaller, so the time goes on the bottom too.",
    ],
    fix: "Before you trust a formula, ask in words whether more of this should give more or less of that.",
    always: "Make one number huge and see if the answer moves the right way.",
  },
];

/** One wrong answer: the mistake behind it, the number, what to say about it, and the work that leads there. */
const no = (mistake: string, value: number, why: string, ...work: string[]) => ({ value, why, mistake, ...(work.length && { work }) });
/** The same for a choice, with its text. */
const opt = (mistake: string, text: string, value: Value, why: string, ...work: string[]) => ({ text, value, why, mistake, ...(work.length && { work }) });

const neat = (x: number, places = 2): boolean => Math.abs(x * 10 ** places - Math.round(x * 10 ** places)) < 1e-6;
/** What is left of a number when it is printed with so many digits. Large ones keep all their whole digits: 1,474 and not 1,470. */
const printed = (x: number, digits = 3): number => {
  if (Number.isInteger(x) || Math.abs(x) >= 1e6) return x;
  if (Math.abs(x) >= 1000 && digits < 7) return neat(x, 1) ? x : Math.round(x);
  return Math.abs(round(x, 5) - x) <= 1e-10 * Math.abs(x) ? x : round(x, digits);
};
const num = (x: number, digits = 3): string => short(printed(x, digits), Math.abs(x) >= 1e6 ? digits : 8);
/**
 * Prints numbers from the middle of a calculation with three digits, or with as many more as it takes until the sums in which
 * they stand come out as they are written. Each check is such a sum and its true result.
 */
function fit(values: number[], ...checks: [sum: (...v: number[]) => number, result: number][]): string[] {
  let digits = 3;
  const holds = ([sum, result]: (typeof checks)[number]) => { const got = sum(...values.map((x) => printed(x, digits))), want = num(result), counting = want.replace(/ ×.*|[−,.]/g, "").replace(/^0+/, "").length; return num(round(got, Math.max(3, counting))) === want; };
  while (digits < (values.some((x) => Math.abs(x) < 1) ? 5 : 6) && !checks.every(holds)) digits++;
  return values.map((x) => num(x, digits));
}

/** Across, up and the long side of a right triangle, all whole numbers. */
const TRIPLES = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15], [8, 15, 17], [15, 8, 17], [12, 16, 20], [16, 12, 20], [7, 24, 25], [24, 7, 25], [15, 20, 25], [20, 15, 25]] as const;
/** Angles whose cosine and sine are easy: 37°, 53°, 23°, 67°, 30°, 60°, 16°. */
const TURNS = [[0.8, 0.6], [0.6, 0.8], [0.923, 0.385], [0.385, 0.923], [0.866, 0.5], [0.5, 0.866], [0.96, 0.28]] as const;
/** A minus in the middle of a line stands in brackets. */
const br = (n: number): string => (n < 0 ? `(${num(n)})` : num(n));
const plus = (n: number): string => `${n < 0 ? "−" : "+"} ${num(Math.abs(n))}`;
/** "twice" or "3 times". */
const times = (n: number): string => (n === 2 ? "twice" : `${num(n)} times`);
const an = (word: string): string => `${/^[aeiou]/i.test(word) ? "an" : "a"} ${word}`;
const cm = (word: string): string => capital(an(word));

/** Turns the axes to the left in many tiny steps, and so finds the numbers for someone who faces another way. */
function turnMap(x: number, y: number, angle: number, steps = 20000): [number, number] {
  const d = angle / steps;
  for (let i = 0; i < steps; i++) { const mx = x + (y * d) / 2, my = y - (x * d) / 2; x += my * d; y -= mx * d; }
  return [x, y];
}
/** The length of an arrow: turn the map until its second number is gone, and read off the first. */
const lengthOf = (x: number, y: number): number => Math.abs(x) + Math.abs(y) === 0 ? 0 : turnMap(x, y, Math.atan2(y, x))[0];

const placeCases: Record<Level, (Case | ((r: Random) => Case))[]> = {
  1: [
    (r) => {
      const [thing, turned, happens, part] = r.pick([
        ["A pendulum clock", "laid flat on its back", "it stops", "pulls on the pendulum"],
        ["A potted plant", "laid on its side", "after a few days its stem has bent toward the ceiling", "tells the plant which way is down"],
        ["A burning candle", "held sideways", "its flame still points at the ceiling", "makes the warm air rise"],
        ["A glass of water", "turned upside down", "the water pours out", "pulls on the water"],
        ["A kitchen scale with a bag of flour on it", "tipped on its side", "it doesn't show any weight", "presses the flour onto the plate"],
      ] as const);
      return {
        question: `${thing} is ${turned}, and ${happens}. Does this show that empty space has a special direction?`,
        right: ["No, because the Earth wasn't turned along with it", `The Earth ${part}, so it's part of the experiment. If you turned both together, nothing would change.`],
        wrong: [["Yes, up and down are special everywhere in space", "They're only special near a planet. Far out in space nothing tells one direction from another.", "up-is-special"], ["No, it was only disturbed a little by the turning", "You can give it all the time in the world, and it stays that way. There's a real cause, and it's so big that it's easy to forget: the Earth.", "left-something-behind"]],
        solution: ["Ask what else is acting on the thing. Here it's the pull of the Earth.", "Only one part of the experiment was turned, and the Earth stayed the way it was. So it's no wonder that something changed."],
        sense: "For a fair test you'd have to turn the whole Earth as well, or go somewhere without an Earth.",
        because: "Someone on the other side of the Earth can do the same thing, with everything upside down compared with us, and will get the same result.",
      };
    },
    (r) => {
      const [one, two] = r.some(PEOPLE, 2), far = r.pick([20, 50, 80, 120, 200]);
      return {
        question: `${one} and ${two} measure along the same street, each from their own front door. The doors are ${far} m apart, and two cars are parked on the street. What do ${one} and ${two} agree on?`,
        right: ["How far apart the two cars are", `Their numbers for each car are different, but the ${far} m between the doors is in both of them, so it drops out of the difference.`],
        wrong: [["Where each of the two cars is", `One of them is measuring from a door that's ${far} m farther along, so their numbers for each car are different.`, "map-is-the-thing"], ["Nothing, because all their numbers are different", "Their numbers for the places are different. But you don't need anybody's door to measure from one car to the other.", "map-is-the-thing"]],
        solution: [`If one car is at x for ${one}, it's at x − ${far} for ${two}, or at x + ${far}. The same goes for the other car.`, `When you subtract the two places, the ${far} cancels. So they both find the same distance between the cars.`],
        sense: "It's like two calendars that start in different years. They disagree about the date, but not about how old you are.",
        because: "Lay a tape measure from one car to the other. It gives one number, and it doesn't matter where anybody lives.",
      };
    },
    (r) => {
      const [thing, cause] = r.pick([["A compass needle always swings to the north, however you turn the case", "the Earth is a big magnet"], ["All the satellite dishes on a street point the same way", "the satellite is in that direction"], ["The sunflowers in a field nearly all face east", "the Sun rises on that side"], ["The weather vanes on all the roofs point the same way today", "the wind is blowing from there"]] as const);
      return {
        question: `${thing}. Does that mean space itself has a special direction?`,
        right: [`No, something is causing it: ${cause}`, "If you could take that away, the special direction would be gone too."],
        wrong: [["No, it's only by chance that it keeps coming out this way", "It happens every time, so there has to be a cause. But the cause is a thing, not space itself.", "left-something-behind"], ["Yes, it's built into space, just as down is a special direction", "Down is the same kind of thing, because it's the direction toward the Earth. Neither one is built into space.", "up-is-special"]],
        solution: ["Look for something that's acting here.", `And there is something: ${cause}. So the direction comes from that and not from empty space.`],
        sense: "If you can get rid of a direction by moving a thing, it wasn't built into space.",
        because: "Far away from all these things you see nothing of the kind, and one direction is as good as another.",
      };
    },
  ],
  2: [
    (r) => {
      const [event, forgot, place] = r.pick([
        ["A pendulum clock keeps perfect time by the sea. High up on a mountain it loses a few minutes every week", "the Earth pulls a little more weakly up there", "mountain"],
        ["By the sea, water for tea boils at 100 °C. High in the mountains it boils at 85 °C", "less air presses on the water up there", "mountain"],
        ["A ball dropped from 2 m lands after 0.64 seconds here. On the Moon it takes 1.57 seconds", "the Moon pulls more weakly than the Earth", "Moon"],
        ["A spring scale shows 6 kg for a bowling ball here, and 1 kg for the same ball on the Moon", "the ball is pulled by the Moon, not the Earth", "Moon"],
      ] as const);
      return {
        question: `${event}. Are the laws of physics different there?`,
        right: [`No, but something else is: ${forgot}`, "If you gave it the same surroundings it has at home, it would work the way it does at home."],
        wrong: [["Yes, the laws depend a little on where you are", "Every test so far says they don't. Each time, something else turned out to have changed.", "left-something-behind"], ["No, something must have been damaged on the way there", "If you bring it back, it works as before. The difference is real, and it has another cause.", "left-something-behind"]],
        solution: ["Compare the two experiments and ask what isn't the same.", `Here's the difference: ${forgot}.`, "So the law is the same in both places. Different numbers went in, and a different result came out."],
        sense: `If you put in the right number for the ${place === "Moon" ? "pull" : "surroundings"}, the same formula gives you both results.`,
        because: "If the laws themselves changed from place to place, no single formula could describe both results. But one formula does.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), room = r.pick(["a closed cabin", "a closed box the size of a room", "a space station without windows"]);
      return {
        question: `${who} is in ${room}. One night it's turned by 90° and then stands still again. On another night it keeps turning steadily without stopping. When can ${who} tell, without looking outside?`,
        right: ["Only while it's still turning", "While it's turning, every part of the room moves in a circle, and that's an acceleration, so you can feel it and measure it."],
        wrong: [["On both nights", "Once a turn is over, everything inside works as before, so there's nothing left to measure.", "turned-or-turning"], ["On neither night, because no direction is special", "It's true that no direction is special. But turning isn't a direction. It's a motion with acceleration.", "turned-or-turning"]],
        solution: ["Once the room stands still again, everything in it has been turned together. The laws don't care, so no experiment can show it.", "While it's turning, a ball on the floor rolls outward, and a pendulum's line of swing creeps around.", "So from inside you can only notice the turning itself."],
        sense: "This is how a long pendulum in Paris showed in 1851 that the Earth is turning.",
        because: `Think of a cup of tea on the table. After the turn its surface is as flat as ever. While the room keeps turning, the tea climbs up the outer side.`,
      };
    },
    (r) => {
      const [one, two] = r.some(PEOPLE, 2), b = r.pick([20, 40, 50, 80, 100]), v = r.pick([2, 3, 4, 5]), t = r.pick([2, 4, 5, 10]), x1 = b + r.pick([10, 15, 20, 30]), x2 = x1 + v * t;
      return {
        question: `${one} and ${two} watch a cart roll along their street, and each measures from their own front door. ${two}'s door is ${b} m farther along. For ${one} the cart goes from ${x1} m to ${x2} m in ${t} seconds. What velocity does ${two} find?`,
        right: [`The same, ${v} m/s`, `Both of ${two}'s positions are ${b} m smaller, so the change is the same ${v * t} m, in the same ${t} seconds.`],
        wrong: [[`Less than ${v} m/s, because all of ${two}'s numbers are smaller`, "The positions are smaller numbers. But velocity comes from the change in position, and there the doors drop out.", "map-is-the-thing"], ["That depends on whose door is the real starting point", "Space doesn't come with a zero marked on it. One door is as good as the other, and no experiment can pick one.", "map-is-the-thing"]],
        solution: [`For ${two} the cart goes from ${x1} − ${b} = ${x1 - b} m to ${x2} − ${b} = ${x2 - b} m.`, `That's a change of ${x2 - b} − ${x1 - b} = ${v * t} m. For ${one} it's ${x2} − ${x1} = ${v * t} m, the same.`, `Over ${t} seconds that gives ${v * t} / ${t} = ${v} m/s for both of them.`],
        sense: "If they agree on every velocity, they also agree on every change of velocity, and so on F = m a.",
        because: "Someone riding on the cart feels the same air streaming by, no matter whose door anyone measures from.",
      };
    },
    (r) => {
      const [first, second] = r.pick([["two planets", "the first planet"], ["two electric charges", "the first charge"], ["two stars", "the first star"], ["two ends of a stretched rubber band", "the first end"]] as const);
      return {
        question: `You're looking for a law for the force between ${first}. Which of these could hold for everybody, no matter whose door they measure from?`,
        right: ["The force depends on the distance from one to the other", "Everybody finds the same distance, because the starting point drops out when you subtract."],
        wrong: [[`The force depends on how far ${second} is from your door`, "Then your neighbor would have to find a different force, even though you're both watching the same thing.", "map-is-the-thing"], ["The force depends on the sum of their two positions", "The starting point doesn't drop out of a sum. It counts twice, so everybody would get a different force.", "map-is-the-thing"]],
        solution: ["Move the starting point by a distance b. Then every position changes by the same b.", "When you subtract two positions, b cancels. In a single position it stays, and in a sum it's there twice.", "So the only thing that can be in the law is the difference, the distance between the two."],
        sense: "All the forces we know are like that. None of them depends on how far away you live.",
        because: "The two things have no way of knowing where your door is, so the force between them can't depend on it.",
      };
    },
  ],
  3: [
    (r) => {
      const [claim, kind, other] = r.pick([
        ["Far away from everything, freely floating bodies slowly start to move in one particular direction, always the same one", "direction", "place"],
        ["In a perfect vacuum, light goes a little faster one way than the other, all year long", "direction", "place"],
        ["All atomic clocks run a little faster near one particular empty spot in space, where there's nothing at all", "place", "direction"],
        ["Two charges attract each other a little less in one particular empty corner of space, with nothing else around", "place", "direction"],
      ] as const);
      return {
        question: `Someone claims: "${claim}." Suppose it was confirmed, and nobody found anything hidden behind it. What would that mean?`,
        right: [`That space has a special ${kind}`, `The laws would then have to mention this ${kind}, and people could find it without any landmark.`],
        wrong: [[`That space has a special ${other}`, kind === "direction" ? "It would be the same everywhere, so no place is special. What's special is which way it points." : "Around this spot it would be the same on all sides, so no direction is special. What's special is the spot.", "place-and-direction"], ["Nothing, because we're free to choose where the axes start and which way they point", `Choosing another map can't move bodies or change clocks. This would be a real effect, and everybody would find it, whatever map they use.`, "map-is-the-thing"]],
        solution: ["First look for something that could be causing it. The claim says there's nothing.", `Then the effect has to belong to space itself, and it singles out one ${kind}.`, `So the laws wouldn't be the same for every ${kind}, and that would be a huge discovery.`],
        sense: "People really do search for things like this, with extreme precision. So far nobody has found one.",
        because: `Without such an effect, two sealed laboratories ${kind === "direction" ? "facing different ways" : "in different places"} could never tell each other apart. With it they could.`,
      };
    },
    (r) => {
      const steady = r.chance(0.5), [one, two] = r.some(PEOPLE, 2), v = r.pick([10, 15, 20, 25]);
      return {
        question: `${one} stands beside a road and measures how a ball flies. ${two} measures the same ball from a car, always relative to the car. The car ${steady ? `drives straight ahead at a steady ${v} m/s` : `keeps speeding up, by 2 m/s every second`}. What do the two agree on?`,
        right: steady ? ["The ball's acceleration, but not its velocity", `The car's ${v} m/s is in every velocity ${two} measures, so it drops out of every change.`] : ["Neither the ball's velocity nor its acceleration", "The car's velocity keeps changing, so its own acceleration gets into everything measured from it."],
        wrong: steady
          ? [["Both the velocity and the acceleration, since it's the same ball", `It's the same ball, but ${two} measures every velocity relative to a car that's going ${v} m/s.`, "map-is-the-thing"], ["Neither of them, because the car is moving", "The velocities are different, but always by the same amount. So they both find the same change in velocity.", "turned-or-turning"]]
          : [["The ball's acceleration, but not its velocity", "That would be right for a car at a steady speed. This one is speeding up, and that gets into every change you measure from it.", "turned-or-turning"], ["Both the velocity and the acceleration, since it's the same ball", "It's the same ball, but one of them is measuring from a car that goes faster and faster.", "map-is-the-thing"]],
        solution: [
          `${two} measures relative to the car, so the car's position gets subtracted from every position.`,
          `That means the car's velocity gets subtracted from every velocity, so they don't agree on the velocity.`,
          steady ? "But it's always the same amount, so it cancels in every change of velocity, and both find the same acceleration." : "That amount grows by 2 m/s every second, so it doesn't cancel, and the accelerations differ by 2 m/s².",
          steady ? "So F = m a works for both of them, with the same forces." : `For ${two}, things speed up with no force on them, so F = m a doesn't work as it stands in a car like that.`,
        ],
        sense: steady ? "It's the same reason you can play table tennis on a smoothly moving train just as you would at home." : "It's like the bag that slides off the seat when the car speeds up, even though nobody pushed it.",
        because: steady ? "If you only measure how velocities change, you can't notice an extra velocity that never changes." : "Seen from that car, even a tree by the road seems to speed up backward, though no force is acting on it.",
      };
    },
    (r) => {
      const [who, other] = r.some(PEOPLE, 2), deg = r.pick([30, 45, 90, 120]);
      return {
        question: `${who} has shown that a certain formula fits all the measurements. ${other} stands in the same spot but has turned by ${deg}°, measures everything again and puts the new numbers into the same formula. When will it fit?`,
        right: ["When it has arrows on both sides, or numbers that don't depend on the map", "Then both sides change together, or not at all. So if they're equal on one map, they're equal on every map."],
        wrong: [["Never, because all the numbers that go into the formula are different now", "Both sides of the formula change. If they change in the same way, they stay equal.", "map-is-the-thing"], [`Only when ${other} turns back by ${deg}° first and measures again`, "That isn't necessary. A good law works with everybody's own numbers.", "map-is-the-thing"]],
        solution: [`${other}'s map is turned, so every part has a new number.`, "In F = m a the parts of the force get mixed, and the parts of the acceleration get mixed in exactly the same way.", "So whatever was equal before the turn is still equal after it.", "A formula that uses only one part would fail."],
        sense: "That's why we write laws with arrows. Then nobody has to say which way to face.",
        because: `Otherwise the formula would tell ${other} which way is the right one to face, and no experiment has ever found one.`,
      };
    },
  ],
};

const ARROWS = ["The push of a hand against a door", "The step from your bed to the window", "The velocity of a bird", "The pull of the Earth on the Moon", "The wind at a weather station", "The acceleration of a car in a bend", "The change in velocity of a bouncing ball"] as const;
const SCALARS = [["The temperature of a bowl of soup", "It has a size, but it doesn't point anywhere."], ["The mass of a stone", "A stone has the same mass whichever way you look at it. There's no direction in it."], ["The number on a speedometer", "It says how fast, but not which way. It's only the length of the velocity arrow."], ["The energy of a rolling ball", "½ m v² doesn't care which way the ball is rolling."], ["The time that a flight takes", "Hours don't point anywhere on a map."], ["The air pressure in a tire", "The air pushes the same on every side, so the number itself doesn't point anywhere."]] as const;

const lawCases: Record<Level, (Case | ((r: Random) => Case))[]> = {
  1: [
    (r) => {
      const right = r.pick(ARROWS), others = r.some(SCALARS, 2);
      return {
        question: "Which of these is a vector?",
        right: [right, "It has a size and a direction, and when you turn the map, its east and north parts mix just like those of a step."],
        wrong: others.map(([text, why]): [string, string, string] => [text, why, text.includes("speedometer") ? "speed-is-velocity" : "any-list"]),
        solution: ["Ask which way each of them points.", `${right} has an answer to that. The other two don't, because one number says everything there is to say about them.`],
        sense: "The test is to turn the map. The parts of a vector change, and a plain number stays the same.",
        because: "You could draw it as an arrow on the ground, and everybody would draw the same arrow, whatever map they have.",
      };
    },
    (r) => {
      const [scalar, why] = r.pick(SCALARS), others = r.some(ARROWS, 2);
      return {
        question: "Which of these is a scalar, a plain number, and not a vector?",
        right: [scalar, why],
        wrong: others.map((text): [string, string, string] => [text, "This one points somewhere. \"How large?\" is only half of the answer, and \"Which way?\" is the other half.", "only-one-part"]),
        solution: ["For each one, ask whether you'd also have to say which way.", `For the other two you would. ${scalar} is complete with one number.`],
        sense: "Everybody agrees on a scalar, no matter how their map is turned.",
        because: "Turn around once on the spot. Its value doesn't change, and you don't need new numbers to write it down.",
      };
    },
    (r) => {
      const list = r.pick([["The temperature, the pressure and the humidity of a room", "any of the three"], ["Your age, your height and your shoe size", "any of the three"], ["The amounts of red, green and blue light in a color", "any of the three"], ["The prices of bread, milk and eggs in a store", "any of the three"]] as const);
      return {
        question: `${list[0]} are three numbers. Do they make a vector, the way the three parts of a step do?`,
        right: ["No, because they don't change when you turn the map", "The parts of a step mix with each other when you turn the map. These three stay as they are."],
        wrong: [["Yes, because every list of three numbers is a vector", "A list isn't enough. The numbers have to change in the right way when you turn the map.", "any-list"], ["No, because a vector always has only two numbers", "Two are enough on a flat map. In space there are three: east, north and up. How many there are isn't the point.", "any-list"]],
        solution: ["Turn the map and see what happens to the three numbers.", `Nothing happens to ${list[1]}, but the parts of an arrow would have changed. So this is only a list.`],
        sense: "With a step, Pythagoras gives you a length from the three parts. Here a \"length\" like that wouldn't mean anything.",
        because: "There's no direction for it to point in, so there's nothing you could draw.",
      };
    },
    (r) => {
      const n = r.pick([3, 5, 8, 20]), [a1, b1] = r.pick([["In your kitchen", "In a garden in Brazil"], ["In the basement", "In the attic"], ["On a ship at sea", "On the Moon"]] as const);
      return {
        question: `${a1} somebody pushes a box to the east with ${n} N. ${b1} somebody pushes another box to the east with ${n} N. Say that east is the same direction in both places. Are the two pushes the same vector?`,
        right: ["Yes, because they have the same size and direction", "A vector doesn't say where it is. You can slide it around, as long as you don't turn it or stretch it."],
        wrong: [["No, because the two pushes act in different places", "Where it acts is a separate piece of information. It can matter for what happens, but it isn't part of the arrow.", "map-is-the-thing"], ["No, because they're pushing two different boxes", "What they push matters for the motion that follows. The arrow itself only has a size and a direction.", "map-is-the-thing"]],
        solution: ["A vector tells you two things: how large, and which way.", `Both are ${n} N, and both point east. So as vectors they're equal.`],
        sense: "They can still have different effects, since a light box takes off faster than a heavy one.",
        because: "On any map the two have the same parts, however you turn it. So you can't tell the arrows apart.",
      };
    },
  ],
  2: [
    (r) => {
      const good = r.pick([
        ["The force on a thing equals its mass times its acceleration", "There's an arrow on each side, and they turn together. The mass is a plain number that everybody agrees on."],
        ["The change in momentum equals the force times the time", "Both sides are arrows. The time only changes the length of one of them."],
        ["The drag on a slow drop in oil equals a fixed number times its velocity, pointing backward", "There's an arrow on each side. Only experiments can say whether it's true, but no map can rule it out."],
        ["The work equals the dot product of the force and the step", "The dot product is a plain number that everybody agrees on, and so is an energy."],
        ["The kinetic energy is half the mass times the square of the length of the velocity arrow", "Lengths don't change with the map, so both sides are plain numbers that everybody agrees on."],
      ] as const);
      const bad = r.some([
        ["The north part of the wind equals the temperature", "If you turn the map, the north part changes and the temperature doesn't. So this could be true for people facing one way at most.", "one-part-law"],
        ["The work equals the east part of the force times the east part of the step", "That's only one piece of the dot product. Someone facing another way would get a different energy.", "one-part-law"],
        ["The energy of a ball grows only with the east part of its velocity", "Then a ball rolling north wouldn't have any, and how much it hurts would depend on which way your map is turned.", "one-part-law"],
        ["The force on a thing equals its temperature", "An arrow can't equal a plain number. Which way would the temperature point?", "one-part-law"],
        ["The speed is the east part of the velocity plus the north part", "If you turn the map to lie along the velocity, this sum changes. The speed doesn't.", "arrows-as-numbers"],
      ] as const, 2);
      return {
        question: "Here are three laws, and some of them are made up. Which one could hold for everybody, whichever way they face?",
        right: [good[0], good[1]],
        wrong: bad.map(([text, why, mistake]): [string, string, string] => [text, why, mistake]),
        solution: ["Turn the map in your mind and look at both sides of each law.", "Arrow equals arrow is fine, because both turn in the same way. Number equals number is fine too, as long as everybody agrees on both numbers.", "A single part changes with the map, so it can't stand alone.", `Only one of them passes: ${good[0].charAt(0).toLowerCase()}${good[0].slice(1)}.`],
        sense: "Passing this test doesn't make a law true. But if a law fails it, you can throw it out without doing an experiment.",
        because: "Try a quarter turn, where north takes the place of east. Only a law of this kind still reads the same afterward.",
      };
    },
    (r) => {
      const [one, two] = r.some(PEOPLE, 2), [thing, sign] = r.pick([["All the forces on a bridge", "the bridge stays at rest"], ["All the forces on a hanging lamp", "the lamp stays at rest"], ["All the momenta of the pieces after an explosion", "the pieces as a whole aren't going anywhere"], ["All the steps of a round trip", "the walk ends where it began"]] as const);
      return {
        question: `${one} adds up ${thing.replace(/^All/, "all")} and gets zero for each of the three parts. ${two}'s map is turned and tilted. What does ${two} get?`,
        right: ["Zero for each of the three parts too", "An arrow of length zero has only zeros on every map, because mixing zeros gives you zeros."],
        wrong: [["Other numbers, since all the parts change with the map", "Parts do change, but these are mixtures of 0, 0 and 0. Nothing else can come out.", "map-is-the-thing"], ["Zero for the sum of the three parts only", "It isn't just the sum. Each part by itself is a mixture of zeros, so each one is zero.", "arrows-as-numbers"]],
        solution: [`Each of ${two}'s parts is a mixture of ${one}'s three parts.`, "All three are zero, so every mixture of them is zero.", `You can also see it from the length. It's zero for ${one}, and they both agree on lengths. Only the zero arrow has length zero.`],
        sense: `It has to be this way, because ${sign}, and you don't need a map to see that.`,
        because: "An arrow without any length is just a point, and a point looks the same from every side.",
      };
    },
    (r) => {
      const x = r.pick([3, 4, 6, 8]), y = x === 3 ? 4 : x === 4 ? 3 : x === 6 ? 8 : 6, L = Math.hypot(x, y), thing = r.pick(["force", "velocity", "step"]);
      return {
        question: `On one map a ${thing} has the parts ${x} and ${y}. On a turned map the same ${thing} has the parts ${L} and 0. What does that tell you?`,
        right: ["The second map lies along the arrow, and the arrow is the same", `Its length is ${L} both times, since ${x}² + ${y}² = ${L * L}. Only the description has changed.`],
        wrong: [[`The ${thing} has gotten larger, because ${L} is more than ${Math.max(x, y)}`, "Compare the lengths, not single parts. The length is the same on both maps.", "only-one-part"], ["One of the two maps must be wrong, because a part can't disappear", "A part is zero whenever the arrow is at a right angle to that direction. Nothing gets lost.", "map-is-the-thing"]],
        solution: [`Find the length on the first map: √(${x}² + ${y}²) = ${L}.`, `On the second map it's √(${L}² + 0²) = ${L}, the same.`, "The second number is zero, so the first direction of that map points exactly along the arrow."],
        sense: "This is a handy trick, because for every arrow there's a map where it has only one part.",
        because: "Turn the paper under a pencil until the lines run along the pencil. The pencil hasn't moved.",
      };
    },
  ],
  3: [
    (r) => {
      const [one, two] = r.some(PEOPLE, 2), all = r.chance(0.5), [p, q] = r.pick([["The push of a motor", "the drag of the air, reversed"], ["The pull of the left rope", "the pull of the right rope"], ["The change in momentum of one ball", "the change of the other ball, reversed"]] as const);
      return {
        question: `Take two arrows: ${p.charAt(0).toLowerCase()}${p.slice(1)} and ${q}. On ${one}'s map ${all ? "they have equal east parts, equal north parts and equal up parts" : "they have equal east parts, but we know nothing about the other parts"}. ${two}'s map is turned. Are the ${all ? "parts" : "first parts"} equal on it too?`,
        right: all ? ["Yes, all of them, but they aren't the same numbers as before", "If all the parts are equal, it's one and the same arrow twice. Turning the map changes both in the same way."] : ["Not necessarily, they could be different", `${two}'s first part has some of the north part mixed in, and the north parts may not be equal.`],
        wrong: all
          ? [["No, because the parts are different once the map is turned", "They're different from the old ones. But they're still equal to each other.", "map-is-the-thing"], ["Yes, all of them, and they have the same values as before", "They stay equal to each other, but the numbers themselves change.", "map-is-the-thing"]]
          : [["Yes, because equal always stays equal", "That's true for whole arrows. But a single part on the new map has some of the other parts mixed in.", "one-part-law"], ["Yes, if their lengths aren't too different", "The lengths don't help. It's the other parts that matter, and we know nothing about them.", "only-one-part"]],
        solution: all
          ? ["If all the parts are equal, the two arrows have the same size and the same direction, so they're the same vector.", `${two} mixes the parts of both arrows in the same way.`, "If you mix equal numbers in the same way, you get equal numbers. So they're equal again, with new values."]
          : ["On the turned map the first part is a mixture of some of the east part and some of the north part.", "The east parts are equal, but the north parts may not be, so the mixtures may not be either.", "Try it with (3, 0) and (3, 4). The first parts are equal, but after a quarter turn to the left they're 0 and 4."],
        sense: all ? "That's why an equation between arrows is so useful. If you prove it on one map, you've proved it on all of them." : "That's why a law has to be about the whole arrow and never about one part alone.",
        because: all ? "If two pencils lie exactly on top of each other, you can turn the paper all you like and they'll still match." : "Two sticks of different lengths can cast equally long shadows when the light comes from one side, and unequal ones when it comes from another.",
      };
    },
    (r) => {
      const [x, y, L] = r.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [9, 12, 15]] as const), [rule, before, after, name] = r.pick([
        ["the larger of the two parts", Math.max(x, y), L, "larger part"],
        ["the sum of the two parts", x + y, L, "sum"],
        ["the product of the two parts", x * y, 0, "product"],
      ] as const);
      return {
        question: `Somebody wants to give every push on a flat table a "strength", and suggests using ${rule}, east and north. Would everybody agree on that number?`,
        right: ["No, another map can give a different number for the same push", `Here the parts ${x} and ${y} give ${before}. On a map that lies along the push the parts are ${L} and 0, and they give ${after}. So one push would have two strengths.`],
        wrong: [["Yes, because it's made from the parts of a vector, and vectors are the same for all", "Not everything you make from the parts comes out the same on every map. Only special combinations do.", "one-part-law"], ["Yes, because it's a plain number without a direction", "It has no direction, but its value depends on the map. A real scalar has to be the same for everybody.", "any-list"]],
        solution: ["Try it with one push and two maps. That's enough to see whether it fails.", `On the first map the parts are ${x} and ${y}, and the ${name} is ${before}.`, `Now turn the map to lie along the push. Its length is √(${x}² + ${y}²) = ${L}, so the parts are ${L} and 0, and the ${name} is ${after}.`, "You get two values on two maps, so this number tells you something about the map and not just about the push."],
        sense: "The square of one part plus the square of the other is one of the special combinations that work. The root of that sum is the length.",
        because: "Two people on different sides of the table would write down different strengths for one and the same push.",
      };
    },
    (r) => {
      const [one, two] = r.some(PEOPLE, 2);
      return {
        question: `${one} and ${two} live in different houses and use different maps. A cart rolls from a lamppost to a tree. ${one} draws three arrows: from home to the lamppost, from home to the tree, and from the lamppost to the tree. ${two} does the same. Which arrows are the same for both, as arrows on the ground?`,
        right: ["Only the one from the lamppost to the tree", "It doesn't start at anybody's home. The other two depend on where the person lives."],
        wrong: [["All three of them, because arrows don't depend on the map", "They don't depend on how the map is turned. But an arrow that starts at your home depends on where you live.", "place-and-direction"], ["None, because their numbers are all different", "It's true that the numbers are different. But if they both draw the lamppost arrow on the ground, it's the same line.", "map-is-the-thing"]],
        solution: ["The arrows that start at home are different, because the two homes are in different places.", "The arrow from the lamppost to the tree is the difference of two arrows like that, so the home drops out of it.", `That makes steps true vectors. ${one} and ${two} only write this one down with different numbers.`],
        sense: "We make velocities from steps, and forces go with changes in velocity, so all of those are safe too.",
        because: "The cart left a track in the grass, and it goes from the lamppost to the tree, no matter who comes to look at it.",
      };
    },
  ],
};

const ideas: Idea[] = [
  {
    id: "same-for-all", name: "The laws have no address", concept: true,
    spot: "Something gets moved or turned, or somebody watches it from another place, and you're asked whether that makes a difference.",
    teach: [
      "Say you move to another town and your new kitchen faces the other way. The toaster still works. No instruction book says \"only for use facing north\". It sounds too simple to mention, but it's one of the deepest things we know: the laws of nature don't depend on where you are or which way you're facing.",
      "Now and then something does work differently in the new place. Don't blame the laws, but look for the part that didn't come along. A pendulum clock needs the Earth, a compass needs the Earth's magnetism, and a sundial needs the Sun. If you could move that too, everything would be as before.",
      "Having been turned isn't the same as turning, though. On an office chair with your eyes closed you can't tell which way you're facing, but you feel it right away when the chair spins.",
      "This also tells you what a formula is allowed to contain. The distance from one thing to the other is fine. The distance from your own front door isn't, because the things don't know where you live.",
    ],
    see: {
      demo: { module: "pendulum", params: { length: 1, mass: 1, angle: 10, gravity: 9.81 }, sliders: ["gravity", "length"] },
      guess: "One swing of this pendulum, there and back, takes 2.01 seconds. Now take it to the Moon by turning the gravity down to 1.62. How long will a swing take there? And has a law changed, or only one number in it?",
      saw: "On the Moon a swing takes 4.95 seconds, nearly two and a half times as long. It's the same law, but g is a different number, because now the Moon is pulling instead of the Earth. If you turn g back to 9.81, you get your old clock back.",
    },
    plan: [
      "List everything that acts on the thing, including the Earth.",
      "Ask what was really moved or turned, and what stayed behind.",
      "Ask whether the motion is over or still going on. Steady motion in a straight line makes no difference, but turning and speeding up do.",
      "If it's about a formula, move the starting point and see whether it drops out.",
    ],
    say: {
      ask: "My grandmother's clock runs slow up in the mountains. So the laws of physics do depend on where you are, don't they?",
      points: ["The clock needs the Earth's pull to swing", "Up there the Earth pulls a little more weakly", "So a part of the experiment has changed, not the law", "With the right pull the same formula gives both results"],
      model: "The law is the same, but the clock isn't working alone. The Earth is part of it, because its pull drives the pendulum. In the mountains you're farther from the center of the Earth, so the pull is a bit weaker and the pendulum swings more slowly. If you put the weaker pull into the same formula, it tells you exactly how slow the clock will be.",
    },
    step: "Turn the whole lab around",
    make: fromCases(placeCases),
  },
  {
    id: "turned-map", name: "Different numbers for the same arrow",
    spot: "Two people describe the same arrow, but one of their maps is turned.",
    teach: [
      "Lay a pencil on a sheet of graph paper so that it covers 4 squares across and 3 up. Now turn the paper under it. Both numbers keep changing, and at one point the pencil lies right along a line of the paper and covers 5 across and 0 up. Nothing happened to the pencil. It was 5 squares long the whole time.",
      "So for the same arrow, the squares of the two parts always add up to the same number. If you know one part on the new map, Pythagoras gives you the other.",
      "To get both new parts from the angle, take the arrow apart. Walk its east part first. That takes you x cos θ along the new first direction and x sin θ backward along the new second one. Then walk its north part, which takes you y sin θ along the new first direction and y cos θ along the new second one.",
      "Now add up what goes along the same direction, and you get x′ = x cos θ + y sin θ and y′ = y cos θ − x sin θ. If you aren't sure you remembered it right, try θ = 0. The cosine is 1 and the sine is 0, so the old numbers should come out.",
    ],
    see: {
      demo: { plot: "turnaxes" },
      guess: "Set the arrow to 3 m east and −2 m north, which means 2 m south. Ben turns left by 90°. Which two numbers will he get? Picture the floor first, and then set the angle to 90°.",
      saw: "He gets −2 and −3. He's facing north now, so the 2 m south are behind him and the 3 m east are off to his right. The length stays 3.61 m at every angle. Each number swings up and down, but they're never both zero.",
    },
    plan: [
      "If only one part is missing, use the length. The squares add up to the same number on both maps.",
      "If you know the angle, use x′ = x cos θ + y sin θ and y′ = y cos θ − x sin θ, for a turn to the left.",
      "Put in the signs. West and south are negative.",
      "If the other person is also standing in a different place, subtract the place first and then turn.",
      "Check the length at the end. It should be the same as before.",
    ],
    say: {
      ask: "If two people get different numbers for the same force, which of them is right?",
      points: ["Both are right, each on their own map", "The parts depend on how the map is turned", "The length of the arrow is the same for both", "If you know the angle between the maps, you can turn one set of numbers into the other"],
      model: "They both are. The numbers say how much of the force goes along the lines of your map, and their two maps are turned differently. The force itself is the same, and you can see that from its length, which comes out equal for both. If they know the angle between their maps, each of them can work out the other's numbers.",
    },
    step: "Two people, two directions",
    before: { lesson: "newtons-laws", what: "how to split a slanted push into two parts, and Pythagoras" },
    make: (r, level): Made | null => {
      const [one, two] = r.some(PEOPLE, 2);
      if (level === 1) {
        const pair = r.pick<readonly (readonly number[])[]>([[[7, 24], [15, 20]], [[3, 4], [0, 5]], [[14, 48], [30, 40]], [[16, 63], [25, 60]], [[16, 63], [33, 56]], [[25, 60], [39, 52]], [[33, 56], [39, 52]], [[13, 84], [36, 77]], [[40, 75], [51, 68]], [[36, 77], [40, 75]]]), k = r.pick([1, 1, 2, 0.1, 0.5]);
        const [first, second] = r.shuffle(pair), side = (p: readonly number[]) => (r.chance(0.5) ? [p[0], p[1]] : [p[1], p[0]]).map((n) => round(n * k, 5)), [x, y] = side(first), [p, q] = side(second), L2 = x * x + y * y;
        const [thing, unit, longest] = r.pick([["a walk", "m", 110], ["a force", "N", 110], ["a push on a boat", "N", 110], ["the wind", "m/s", 20], ["the velocity of a boat", "m/s", 13], ["a step from post to post on a building site", "m", 60], ["the momentum of a cart", "kg·m/s", 110]] as const);
        if (p === 0 || q === 0 || L2 > longest * longest) return null;
        return {
          question: `On ${one}'s map ${thing} has the parts ${num(x)} ${unit} east and ${num(y)} ${unit} north. On ${two}'s turned map the first part is ${num(p)} ${unit}, and the second is positive. How large is the second part?`,
          right: { value: q, why: `The length is the same on both maps, and ${num(x)}² + ${num(y)}² = ${num(L2, 7)}. So the second part is √(${num(L2, 7)} − ${num(p * p, 7)}) = ${num(q)} ${unit}.` },
          wrong: [
            no("map-is-the-thing", y, `That's the second part on ${one}'s map. The first one has changed, so the second one has to change too.`, `The second part stays ${num(y)}`),
            no("arrows-as-numbers", x + y - p, "You kept the sum of the two parts the same. It's the sum of their squares that doesn't change.", `${num(x)} + ${num(y)} = ${num(x + y)}`, `${num(x + y)} − ${num(p)} = ${num(x + y - p)}`),
            no("stopped-early", q * q, "That's the square of the second part. You still have to take the root.", `${num(L2, 7)} − ${num(p * p, 7)} = ${num(q * q, 7)}`),
            no("stopped-early", Math.sqrt(L2), "That's the length of the whole arrow. You still have to take out the first part, using squares.", `√${num(L2, 7)} = ${num(Math.sqrt(L2))}`),
          ].filter((w) => w.value > 0),
          typed: { unit, hint: "Turning the map doesn't change the length, so use Pythagoras on both maps." },
          solution: [`${one}'s numbers give us the length: ${num(x)}² + ${num(y)}² = ${num(x * x, 7)} + ${num(y * y, 7)} = ${num(L2, 7)}.`, `${two} has to get the same: ${num(p)}² + y′² = ${num(L2, 7)}, so y′² = ${num(L2, 7)} − ${num(p * p, 7)} = ${num(q * q, 7)}.`, `The root of that is ${num(q)} ${unit}.`],
          sense: `They both agree that the arrow is ${num(Math.sqrt(L2))} ${unit} long, and neither part can be longer than that.`,
          // Turn the map until the first number comes out, and read off the second one.
          proof: () => { const along = Math.atan2(y, x); return turnMap(x, y, solve((t) => turnMap(x, y, t, 400)[0] - p, along - Math.PI, along))[1]; },
        };
      }
      const [c, s] = r.pick(TURNS), angle = Math.atan2(s, c), C = num(c), S = num(s), thing = r.pick(["stone", "tree", "well", "lamppost", "bench"]);
      if (level === 2) {
        const x = r.not(-12, 20, [0]), y = r.not(-12, 20, [0]), wantFirst = r.chance(0.55), [X, Y] = [x * c + y * s, y * c - x * s], value = wantFirst ? X : Y;
        if (Math.abs(value) < 0.8) return null;
        const at = `${Math.abs(x)} m ${x > 0 ? "east" : "west"} and ${Math.abs(y)} m ${y > 0 ? "north" : "south"}`, [a, b] = wantFirst ? [x, y] : [y, x], sign = wantFirst ? 1 : -1;
        return {
          question: `${one} and ${two} stand in the same spot. For ${one} a ${thing} is ${at}. ${two} has turned to the left by an angle whose cosine is ${C} and whose sine is ${S}. What is ${two}'s ${wantFirst ? "first number, x′" : "second number, y′"}, with its sign?`,
          right: { value, why: `${wantFirst ? "x′ = x cos θ + y sin θ" : "y′ = y cos θ − x sin θ"} = ${num(a)} × ${C} ${plus(sign * b)} × ${S} = ${num(value)} m.` },
          wrong: [
            no("lost-direction", a * c - sign * b * s, `The sign in the middle is the wrong way around. Turning to the left ${wantFirst ? "brings the first direction closer to north, so y comes in with a plus" : "puts east off to the right, so x comes in with a minus"}.`, `${num(a * c)} ${plus(-sign * b * s)} = ${num(a * c - sign * b * s)}`),
            no("wrong-share", a * s + sign * b * c, "Cosine and sine traded places. Try it with an angle of zero, where the old number has to come out.", `${num(a)} × ${S} ${plus(sign * b)} × ${C} = ${num(a * s + sign * b * c)}`),
            no("only-one-part", a * c, `You only used ${wantFirst ? "x" : "y"}. The other part takes you some way along this direction too.`, `${num(a)} × ${C} = ${num(a * c)}`),
            no("map-is-the-thing", a, `That's ${one}'s number. ${two} is facing another way and gets a different one.`, `${wantFirst ? "x′ = x" : "y′ = y"} = ${num(a)}`),
          ],
          typed: { unit: "m", hint: wantFirst ? "x′ = x cos θ + y sin θ, and west and south are negative." : "y′ = y cos θ − x sin θ, and west and south are negative." },
          solution: [
            `With their signs, ${one}'s numbers are x = ${num(x)} and y = ${num(y)}.`,
            wantFirst ? `Along ${two}'s first direction, x gives x cos θ = ${num(x)} × ${C} = ${num(x * c)}.` : `Along ${two}'s second direction, y gives y cos θ = ${num(y)} × ${C} = ${num(y * c)}.`,
            wantFirst ? `And y gives y sin θ = ${num(y)} × ${S} = ${num(y * s)}.` : `East is off to ${two}'s right, so x comes in with a minus: −x sin θ = −${br(x)} × ${S} = ${num(-x * s)}.`,
            `Together that's ${num(a * c)} ${plus(sign * b * s)} = ${num(value)} m.`,
          ],
          sense: `The whole distance is √(${Math.abs(x)}² + ${Math.abs(y)}²) = ${num(Math.hypot(x, y))} m, and no part can be larger than that. ${value < 0 ? `The minus means the ${thing} is ${wantFirst ? `behind ${two}` : `on ${two}'s right`}.` : ""}`.trim(),
          proof: () => turnMap(x, y, angle)[wantFirst ? 0 : 1],
        };
      }
      if (r.chance(0.5)) {
        const bx = r.int(2, 9), by = r.int(2, 9), x = r.int(-6, 20), y = r.int(-6, 20), dx = x - bx, dy = y - by, wantFirst = r.chance(0.5), [X, Y] = [dx * c + dy * s, dy * c - dx * s], value = wantFirst ? X : Y;
        if (Math.abs(value) < 1 || dx === 0 || dy === 0 || x === 0 || y === 0) return null;
        const plain = wantFirst ? x * c + y * s : y * c - x * s, after = plain - (wantFirst ? bx : by), swap = wantFirst ? dx * s + dy * c : dy * s - dx * c;
        return {
          question: `${two} stands ${bx} m east and ${by} m north of ${one}, and has turned to the left by an angle whose cosine is ${C} and whose sine is ${S}. For ${one} a ${thing} is at x = ${num(x)}, y = ${num(y)}, in meters. What is ${two}'s ${wantFirst ? "first number for it, x′" : "second number for it, y′"}?`,
          right: { value, why: `From where ${two} stands it's ${num(dx)} east and ${num(dy)} north. Then the turn gives ${wantFirst ? `${num(dx)} × ${C} ${plus(dy)} × ${S}` : `${num(dy)} × ${C} ${plus(-dx)} × ${S}`} = ${num(value)} m.` },
          wrong: [
            no("place-and-direction", plain, `You turned the map, but you left out that ${two} is standing somewhere else.`, wantFirst ? `${num(x)} × ${C} ${plus(y)} × ${S} = ${num(plain)}` : `${num(y)} × ${C} ${plus(-x)} × ${S} = ${num(plain)}`),
            no("place-and-direction", after, `You turned first and then subtracted ${wantFirst ? bx : by} m. But those meters are measured on ${one}'s map, so they have to go before the turn.`, `Turned: ${num(plain)}`, `${num(plain)} − ${wantFirst ? bx : by} = ${num(after)}`),
            no("wrong-share", swap, "Cosine and sine traded places. Try it with an angle of zero, where the number from before the turn has to come out.", wantFirst ? `${num(dx)} × ${S} ${plus(dy)} × ${C} = ${num(swap)}` : `${num(dy)} × ${S} ${plus(-dx)} × ${C} = ${num(swap)}`),
            no("stopped-early", wantFirst ? dx : dy, `That would be right for someone in ${two}'s place who faces the same way as ${one}. You still have to do the turn.`, wantFirst ? `${num(x)} − ${bx} = ${num(dx)}` : `${num(y)} − ${by} = ${num(dy)}`),
          ],
          typed: { unit: "m", hint: "Make the two changes one after the other. First measure from the new place, then turn." },
          solution: [`Start with the place. Measured from ${two}, but still on ${one}'s map, it's ${num(x)} − ${bx} = ${num(dx)} m east and ${num(y)} − ${by} = ${num(dy)} m north.`, `Then comes the turn: ${wantFirst ? `x′ = ${br(dx)} × ${C} ${plus(dy)} × ${S}` : `y′ = ${br(dy)} × ${C} ${plus(-dx)} × ${S}`}.`, `That's ${wantFirst ? `${num(dx * c)} ${plus(dy * s)}` : `${num(dy * c)} ${plus(-dx * s)}`} = ${num(value)} m.`],
          sense: `It's √(${Math.abs(dx)}² + ${Math.abs(dy)}²) = ${num(Math.hypot(dx, dy))} m away from ${two}, whichever way ${two} is facing, and no part can be larger than that.`,
          proof: () => { const [ox, oy] = turnMap(bx, by, angle), [tx, ty] = turnMap(x, y, angle); return wantFirst ? tx - ox : ty - oy; },
        };
      }
      const X = r.not(-12, 15, [0]), Y = r.not(-12, 15, [0]), wantFirst = r.chance(0.5), x = X * c - Y * s, y = Y * c + X * s, value = wantFirst ? x : y;
      if (Math.abs(value) < 0.8) return null;
      const forward = wantFirst ? X * c + Y * s : Y * c - X * s, [thing2, unit] = r.pick([["force", "N"], ["velocity", "m/s"], ["step", "m"]] as const);
      return {
        question: `${two}'s map is turned to the left compared with ${one}'s, by an angle whose cosine is ${C} and whose sine is ${S}. On ${two}'s map a ${thing2} has the parts x′ = ${num(X)} ${unit} and y′ = ${num(Y)} ${unit}. What is its ${wantFirst ? "east part, x," : "north part, y,"} on ${one}'s map?`,
        right: { value, why: `Compared with ${two}'s map, ${one}'s is turned to the right, so the sine changes its sign: ${wantFirst ? `${num(X)} × ${C} ${plus(-Y)} × ${S}` : `${num(Y)} × ${C} ${plus(X)} × ${S}`} = ${num(value)} ${unit}.` },
        wrong: [
          no("lost-direction", forward, `That's the rule for going from ${one} to ${two}. Now you're going back, so the turn is to the right and the sine changes its sign.`, wantFirst ? `${num(X)} × ${C} ${plus(Y)} × ${S} = ${num(forward)}` : `${num(Y)} × ${C} ${plus(-X)} × ${S} = ${num(forward)}`),
          no("wrong-share", wantFirst ? X * s - Y * c : Y * s + X * c, "Cosine and sine traded places. With an angle of zero the numbers would have to stay the same.", wantFirst ? `${num(X)} × ${S} ${plus(-Y)} × ${C} = ${num(X * s - Y * c)}` : `${num(Y)} × ${S} ${plus(X)} × ${C} = ${num(Y * s + X * c)}`),
          no("only-one-part", (wantFirst ? X : Y) * c, "That's only one of the two pieces. The other part takes you some way along this direction too.", `${num(wantFirst ? X : Y)} × ${C} = ${num((wantFirst ? X : Y) * c)}`),
          no("map-is-the-thing", wantFirst ? X : Y, `That's ${two}'s number. On ${one}'s map it's a different one.`),
        ],
        typed: { unit, hint: `You're going back this time. Compared with ${two}'s map, which way is ${one}'s turned?` },
        solution: [`Compared with ${two}'s map, ${one}'s is turned to the right by the same angle. The cosine stays the same, and the sine changes its sign.`, `So ${wantFirst ? "x = x′ cos θ − y′ sin θ" : "y = y′ cos θ + x′ sin θ"}.`, wantFirst ? `x = ${br(X)} × ${C} − ${br(Y)} × ${S} = ${num(X * c)} ${plus(-Y * s)} = ${num(value)} ${unit}.` : `y = ${br(Y)} × ${C} + ${br(X)} × ${S} = ${num(Y * c)} ${plus(X * s)} = ${num(value)} ${unit}.`],
        sense: `If you turn there and back again, you have to get the old numbers: ${wantFirst ? "x′" : "y′"} = ${wantFirst ? `${num(x)} × ${C} ${plus(y)} × ${S}` : `${num(y)} × ${C} ${plus(-x)} × ${S}`} = ${num(wantFirst ? X : Y)}.`,
        proof: () => turnMap(X, Y, -angle)[wantFirst ? 0 : 1],
      };
    },
  },
  {
    id: "arrow-or-number", name: "Vector, scalar, or just a list", concept: true,
    spot: "You're asked whether something is a vector, or whether a formula can hold for people facing any way.",
    teach: [
      "If you ask somebody how to get to the station, \"400 meters\" is no help, because you also need to know which way. If you ask about the temperature, \"18 degrees\" tells you everything. That's the difference between a vector and a scalar.",
      "On paper a vector turns into two or three numbers, but not every two or three numbers are a vector. The test is to turn the map. The parts of a real arrow mix with each other in a fixed way while the length stays the same. The prices of bread, milk and eggs don't do anything like that.",
      "Now take a formula. There's something on the left and something on the right, and on your map they're equal. Will they be equal on mine? If both sides are arrows, yes, because they turn in the same way. If both are plain numbers that everybody agrees on, yes again.",
      "But if one side is only an east part, it changes when the map turns, and the other side doesn't. A formula like that might happen to be right for you, but then it's wrong for me, so it can't be a law.",
    ],
    see: {
      demo: { plot: "turnaxes" },
      guess: "Somebody suggests that the strength of an arrow is the sum of its two parts. Here that's 4 + 3 = 7. Read off both numbers at 35° and at 90°, and add them each time. Will you still get 7? And what does the length do?",
      saw: "At 35° the sum is 5.00 + 0.16 = 5.16, and at 90° it's 3 − 4 = −1. So the sum tells you something about the map, not about the arrow. The length is 5 at every angle, and that's a number everybody agrees on.",
    },
    plan: [
      "Ask whether you have to say which way it points.",
      "Turn the map in your mind. Parts change, but lengths and plain numbers stay the same.",
      "For a formula, look at both sides. You want two arrows, or two numbers that everybody agrees on.",
      "Be suspicious of a single part standing alone.",
      "To show that a rule fails, you only need one example with two maps.",
    ],
    say: {
      ask: "Why do physicists insist on writing their laws with arrows? Couldn't they just use numbers?",
      points: ["The parts of an arrow depend on how the map is turned", "If both sides are arrows, both change in the same way", "So what's equal on one map is equal on every map", "The law then holds for everybody, without saying which way to face"],
      model: "They do use numbers, but the numbers depend on how your map is turned. If I write a law for my own east parts, it may not work for you. If both sides are arrows, they turn together when you turn the map, so if they're equal on one map, they're equal on every map. Then the law holds for everybody, and I don't have to tell you which way to look.",
    },
    step: "Arrows",
    make: fromCases(lawCases),
  },
  {
    id: "tip-to-tail", name: "Putting arrows together",
    spot: "Several steps, pulls or velocities are combined, or you want the arrow from one point to another.",
    teach: [
      "Think of a treasure map that says to go 5 steps east, 12 north, 9 west, and dig. You could walk all of it, but you could also go straight there. That straight line is the sum of the three arrows, and it's usually much shorter than the walk.",
      "To find it without drawing, keep two counts, one for east and west and one for north and south. East is plus 5 and west is minus 9, which makes −4, and north is 12. The order doesn't matter, just as it doesn't matter in which order you drop coins into a jar.",
      "Only at the very end do you combine the two counts. They're at a right angle, so the straight line is √(4² + 12²) = 12.6 steps.",
      "To subtract an arrow, turn it around and add it. If you want to get from a point A to a point B, take B minus A, part by part. That's where you want to be, minus where you are.",
    ],
    see: {
      demo: { widget: "vectors" },
      guess: "Set A to length 5 and direction 0°, and B to length 3. For which direction of B is the sum exactly 4 long? Is it 90°, less, or more?",
      saw: "It's more, between 125° and 130°. At 90° the sum is 5.83, which is longer than A, so to get 4, B has to pull back a little. Then the three make a right triangle, 3, 4 and 5, with the sum at a right angle to B. It's the same triangle a boat uses when it goes straight across a river.",
    },
    plan: [
      "Draw the arrows tip to tail.",
      "Make east and north positive, and give every part its sign.",
      "Add up the east parts, and then separately the north parts.",
      "For the arrow from A to B, take B minus A, part by part.",
      "If you need the length, use Pythagoras at the end. It can't be longer than all the lengths added together.",
    ],
    say: {
      ask: "How can a pull of 3 and a pull of 4 together be only 1, or 5, or 7?",
      points: ["Pulls are arrows, so the direction matters", "In the same direction they add up to 7", "In opposite directions only 1 is left", "At a right angle they make 5, by Pythagoras"],
      model: "It depends on the angle between them. If they both pull the same way, they help each other and make 7. If they pull against each other, only 1 is left over. At a right angle they make the long side of a triangle, and that's 5. You can get every value between 1 and 7, but never more and never less.",
    },
    step: "Adding, stretching, subtracting",
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.25)) {
          const p = 5 * r.int(2, 12), q = 5 * r.int(2, 12), low = Math.abs(p - q), high = p + q, inside = 5 * Math.round((low + (high - low) * r.pick([0.3, 0.5, 0.7])) / 5), [what, unit] = r.pick([["Two ropes pull on a post with", "N"], ["Two dogs pull on the same ring with", "N"], ["Two tugboats pull on a ship with", "kN"]] as const);
          const places = r.pick([[high + 10, low - 10], [high + 10, high + 30], [low - 10, 5 * Math.round(low / 10)]]);
          if (low < 20 || inside <= low || inside >= high) return null;
          return {
            question: `${what} ${p} ${unit} and ${q} ${unit}. You don't know the directions. Which of these could be the total pull?`,
            right: { text: `${inside} ${unit}`, value: inside, why: `The total can be anything from ${low} ${unit}, when they pull against each other, to ${high} ${unit}, when they pull the same way.` },
            wrong: places.map((n) => opt("arrows-as-numbers", `${n} ${unit}`, n, n > high ? `You can never get more than ${p} + ${q} = ${high}, not even when both pull the same way.` : `Even when they pull straight against each other, ${low} ${unit} is left over.`)),
            solution: [`You get the largest total when both pull the same way: ${p} + ${q} = ${high} ${unit}.`, `You get the smallest when they pull in opposite directions: ${Math.max(p, q)} − ${Math.min(p, q)} = ${low} ${unit}.`, `If you slowly turn one of them from the first case to the second, the total goes through every value in between, including ${inside} ${unit}.`],
            sense: "Two numbers have only one sum, but two arrows have a whole range of them.",
            proof: () => { const t = solve((o) => inside - Math.hypot(p + q * Math.cos(o), q * Math.sin(o)), 0, Math.PI); return lengthOf(p + q * Math.cos(t), q * Math.sin(t)); },
          };
        }
        const [e, n, L] = r.pick(TRIPLES), [who, unit, k] = r.pick([["You walk", "m", 1], ["A robot on a flat field drives", "m", 1], ["An ant on a table crawls", "cm", 1], ["A drone at a steady height flies", "m", 10], ["A ship sails", "km", 1], ["A hiker on a plain walks", "km", 0.5]] as const);
        const back = r.chance(0.55), split = r.int(1, 5), [e1, e2] = back ? [e + split, -split] : [split, e - split];
        if (!back && e <= split) return null;
        const legs = r.shuffle([[`${num(e1 * k)} ${unit} east`, 0], [`${num(Math.abs(e2) * k)} ${unit} ${e2 < 0 ? "west" : "east"}`, 1], [`${num(n * k)} ${unit} north`, 2]] as const), path = (e1 + Math.abs(e2) + n) * k, lost = Math.hypot(e1 + Math.abs(e2), n) * k;
        return {
          question: `${who} ${legs[0][0]}, then ${legs[1][0]}, then ${legs[2][0]}. How far is that from the starting point, in a straight line?`,
          right: { value: L * k, why: `East is ${num(e1 * k)} ${plus(e2 * k)} = ${num(e * k)} and north is ${num(n * k)}, and √(${num(e * k)}² + ${num(n * k)}²) = ${num(L * k)} ${unit}.` },
          wrong: [
            no("arrows-as-numbers", path, "That's the length of the whole path. The straight line is shorter, because the path turns corners.", `${num(e1 * k)} + ${num(Math.abs(e2) * k)} + ${num(n * k)} = ${num(path)}`),
            ...(back ? [no("lost-direction", lost, "You counted west as positive. Going west takes you back over ground you'd already covered going east.", `${num(e1 * k)} + ${num(-e2 * k)} = ${num((e1 - e2) * k)}`, `√(${num((e1 - e2) * k)}² + ${num(n * k)}²) = ${num(lost)}`)] : []),
            no("arrows-as-numbers", (e + n) * k, "East and north are at a right angle, so you can't just add them. Use Pythagoras.", `${num(e * k)} + ${num(n * k)} = ${num((e + n) * k)}`),
            no("stopped-early", (L * k) ** 2, "You still have to take the root. This number is in square units.", `${num(e * k)}² + ${num(n * k)}² = ${num((L * k) ** 2)}`),
          ],
          typed: { unit, hint: "First combine everything that goes east or west, with signs. Then use Pythagoras." },
          solution: [`East and west together make ${num(e1 * k)} ${plus(e2 * k)} = ${num(e * k)} ${unit} to the east.`, `North is ${num(n * k)} ${unit}. The order of the three doesn't matter.`, `The two are at a right angle, so the distance is √(${num(e * k)}² + ${num(n * k)}²) = √${num((L * k) ** 2)} = ${num(L * k)} ${unit}.`],
          sense: `The path itself was ${num(path)} ${unit} long, and a straight line can never be longer than the path.`,
          proof: () => lengthOf(e1 * k + e2 * k, n * k),
        };
      }
      if (level === 2) {
        const [dx, dy, L] = r.pick(TRIPLES), sx = r.sign(), sy = r.sign(), x1 = r.int(-9, 9), y1 = r.int(-9, 9), x2 = x1 + sx * dx, y2 = y1 + sy * dy, word = (x: number, y: number, unit: string) => `${Math.abs(x)} ${unit} ${x < 0 ? "west" : "east"} and ${Math.abs(y)} ${unit} ${y < 0 ? "south" : "north"}`;
        if (!x1 || !y1 || !x2 || !y2 || Math.abs(x2) > 25 || Math.abs(y2) > 25) return null;
        if (r.chance(0.5)) {
          const [center, one, two, unit] = r.pick([["the lighthouse", "a sailboat", "a rock", "km"], ["the village church", "a farm", "a windmill", "km"], ["the middle of the park", "a fountain", "a kiosk", "m"], ["the control tower", "a small plane", "a balloon", "km"]] as const), sum = Math.hypot(x1 + x2, y1 + y2), R1 = Math.hypot(x1, y1), R2 = Math.hypot(x2, y2), [far1, far2] = fit([R1, R2], [(p, q) => Math.abs(p - q), Math.abs(R1 - R2)]), [from, to] = [one, two].map((n) => n.replace(/^an? /, "the "));
          return {
            question: `Seen from ${center}, ${one} is ${word(x1, y1, unit)}, and ${two} is ${word(x2, y2, unit)}. How far is it from ${from} to ${to}, in a straight line?`,
            right: { value: L, why: `The difference is ${num(x2)} − ${br(x1)} = ${num(x2 - x1)} east and ${num(y2)} − ${br(y1)} = ${num(y2 - y1)} north. Pythagoras makes that ${L} ${unit}.` },
            wrong: [
              no("lost-direction", sum, "You added the two arrows. To get from one to the other, take where you want to be minus where you are.", `${num(x1)} ${plus(x2)} = ${num(x1 + x2)} and ${num(y1)} ${plus(y2)} = ${num(y1 + y2)}`, `√(${Math.abs(x1 + x2)}² + ${Math.abs(y1 + y2)}²) = ${num(sum)}`),
              no("arrows-as-numbers", dx + dy, "The two differences are at a right angle, so use Pythagoras instead of adding them.", `${dx} + ${dy} = ${dx + dy}`),
              no("arrows-as-numbers", Math.abs(R1 - R2), `You compared how far each of them is from ${center}. But they're in different directions.`, `√(${Math.abs(x1)}² + ${Math.abs(y1)}²) = ${far1} and √(${Math.abs(x2)}² + ${Math.abs(y2)}²) = ${far2}`, `The difference is ${num(Math.abs(R1 - R2))} ${unit}`),
              no("only-one-part", Math.max(dx, dy), "That's only one of the two directions.", `Along one direction it's ${Math.max(dx, dy)}`),
            ],
            typed: { unit, hint: "Take where you want to be minus where you are, one direction at a time. West and south are negative." },
            solution: [`Make east and north positive. Then ${from} is at (${num(x1)}, ${num(y1)}) and ${to} is at (${num(x2)}, ${num(y2)}).`, `The arrow from ${from} to ${to} is the second minus the first: ${num(x2)} − ${br(x1)} = ${num(x2 - x1)} east, and ${num(y2)} − ${br(y1)} = ${num(y2 - y1)} north.`, `Its length is √(${dx}² + ${dy}²) = ${L} ${unit}.`],
            sense: `${capital(center)} drops out of the result, as it should. The two would be just as far apart if you measured from somewhere else.`,
            proof: () => { const [a, b] = turnMap(x1, y1, 0.7), [p, q] = turnMap(x2, y2, 0.7); return lengthOf(p - a, q - b); },
          };
        }
        const [what, other, unit, most] = r.pick([["Two ropes pull on a floating log. The first one pulls with", "The second one pulls with", "N", 99], ["A boat's motor moves it through the water at", "The current carries it along at", "km/h", 9], ["Two children pull on a sled. The first one pulls with", "The second one pulls with", "N", 99], ["A drone flies through the air at", "The wind carries it along at", "m/s", 12]] as const);
        const size = unit === "N" ? 5 : 1, [ax, ay, bx, by, ex, ny, all] = [-x1, -y1, x2, y2, dx, dy, L].map((n) => n * size), sizeA = Math.hypot(ax, ay), sizeB = Math.hypot(bx, by);
        // A river does not flow at 25 km/h, and no drone goes up in a storm.
        if (sizeB > most) return null;
        const [A1, B1] = fit([sizeA, sizeB], [(p, q) => p + q, sizeA + sizeB]);
        return {
          question: `${what} ${word(ax, ay, unit)}. ${other} ${word(bx, by, unit)}. How large is the total?`,
          right: { value: all, why: `East is ${num(ax)} ${plus(bx)} = ${num(ax + bx)} and north is ${num(ay)} ${plus(by)} = ${num(ay + by)}. Together that makes ${all} ${unit}.` },
          wrong: [
            no("lost-direction", Math.hypot(Math.abs(ax) + Math.abs(bx), Math.abs(ay) + Math.abs(by)), "You counted west and south as positive, but they work against east and north.", `${Math.abs(ax)} + ${Math.abs(bx)} = ${Math.abs(ax) + Math.abs(bx)} and ${Math.abs(ay)} + ${Math.abs(by)} = ${Math.abs(ay) + Math.abs(by)}`, `√(${Math.abs(ax) + Math.abs(bx)}² + ${Math.abs(ay) + Math.abs(by)}²) = ${num(Math.hypot(Math.abs(ax) + Math.abs(bx), Math.abs(ay) + Math.abs(by)))}`),
            no("arrows-as-numbers", Math.hypot(ax, ay) + Math.hypot(bx, by), "You found the size of each arrow and added the sizes. That only works when both point the same way.", `${A1} + ${B1} = ${num(sizeA + sizeB)}`),
            no("arrows-as-numbers", ex + ny, "The two totals are at a right angle, so use Pythagoras.", `${ex} + ${ny} = ${ex + ny}`),
            no("stopped-early", all * all, "You still have to take the root.", `${ex}² + ${ny}² = ${num(all * all)}`),
          ],
          typed: { unit, hint: "Make two columns, east and north, where west and south get a minus. Pythagoras comes last." },
          solution: [`East and north are positive. The east column is ${num(ax)} ${plus(bx)} = ${num(ax + bx)}.`, `The north column is ${num(ay)} ${plus(by)} = ${num(ay + by)}.`, `The two columns are at a right angle, so the total is √(${ex}² + ${ny}²) = ${all} ${unit}.`],
          sense: `It can't be more than ${A1} + ${B1} = ${num(sizeA + sizeB)} ${unit}, which is what you'd get if both pointed the same way.`,
          proof: () => { const [a, b] = turnMap(ax, ay, 1.1), [p, q] = turnMap(bx, by, 1.1); return lengthOf(a + p, b + q); },
        };
      }
      if (r.chance(0.5)) {
        const [w, v, c] = r.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [1.5, 2, 2.5], [0.6, 0.8, 1], [0.9, 1.2, 1.5], [1.2, 1.6, 2]] as const), wide = r.pick([60, 80, 120, 150, 200, 240, 300]), time = r.chance(0.5), [who, unit, move, still] = c <= 1.5 ? (["A swimmer", "m/s", "swims at", "water"] as const) : c <= 2.5 ? (["A canoe", "m/s", "goes", "water"] as const) : c <= 5 ? (["A motorboat", "m/s", "goes", "water"] as const) : (["A drone", "m/s", "flies at", "air"] as const), river = still === "water";
        const t = wide / v, wrongV = Math.hypot(c, w), [fast] = fit([wrongV], [(x) => wide / x, wide / wrongV]);
        return {
          question: `${who} ${move} ${c} ${unit} through still ${still}. ${river ? `A river ${wide} m wide flows at ${w} ${unit}. The ${who.slice(2)} aims a little upstream to get straight across.` : `It has to get to a tower ${wide} m due north, and the wind blows from the west at ${w} ${unit}. It aims a little into the wind, so that it flies straight north.`} ${time ? "How long does that take?" : `How fast does the ${who.slice(2)} move over the ground?`}`,
          right: { value: time ? t : v, why: `The ${c} ${unit} is the long side of the triangle, so √(${c}² − ${w}²) = ${v} ${unit} is left for going ${river ? "across" : "north"}${time ? `, and ${wide} / ${v} = ${num(t)} s` : ""}.` },
          wrong: [
            no("arrows-as-numbers", time ? wide / wrongV : wrongV, `You used the ${c} as a short side. But some of that ${c} ${unit} goes into holding against the ${river ? "current" : "wind"}, so you have less left, not more.`, `√(${c}² + ${w}²) = ${fast} ${unit}`, ...(time ? [`${wide} / ${fast} = ${num(wide / wrongV)} s`] : [])),
            no("only-one-part", time ? wide / c : c, `That leaves out the ${river ? "current" : "wind"}. ${river ? "Aiming upstream" : "Aiming into the wind"} costs some of the speed.`, time ? `${wide} / ${c} = ${num(wide / c)} s` : `All ${c} ${unit} count`),
            no("arrows-as-numbers", time ? wide / (c - w) : c - w, `Subtracting ${w} from ${c} only works when they point straight against each other.`, `${c} − ${w} = ${num(c - w)} ${unit}`, ...(time ? [`${wide} / ${num(c - w)} = ${num(wide / (c - w))} s`] : [])),
            ...(time ? [no("stopped-early", v, `That's the speed over the ground. To get the time, divide the distance by it.`, `√(${c}² − ${w}²) = ${v}`)] : [no("stopped-early", v * v, "That's the square of the speed. You still have to take the root.", `${c}² − ${w}² = ${num(v * v)}`)]),
          ],
          typed: { unit: time ? "s" : unit, hint: `Draw the triangle. The ${who.slice(2)}'s velocity through the ${still} plus the ${river ? "current" : "wind"} has to point straight ${river ? "across" : "north"}. Which side is the longest?` },
          solution: [`Two arrows add up here, the motion through the ${still} at ${c} ${unit} and the ${river ? "current" : "wind"} at ${w} ${unit}. Their sum has to point straight ${river ? "across" : "north"}.`, `So the slanted arrow of ${c} ${unit} is the long side, and the ${river ? "current" : "wind"} and the sum are the short sides.`, `That makes the sum √(${c}² − ${w}²) = √${num(v * v)} = ${v} ${unit}.`, ...(time ? [`At that speed, ${wide} m takes ${wide} / ${v} = ${num(t)} seconds.`] : [])],
          sense: `Over the ground it has to be slower than ${c} ${unit}, because some of the effort goes against the ${river ? "current" : "wind"}. If the ${river ? "current" : "wind"} were as fast as ${c} ${unit}, the ${who.slice(2)} would never get there.`,
          proof: () => { const aim = solve((q) => c * Math.sin(q) - w, 0, Math.PI / 2); let y = 0, s = 0; const dt = 0.01; if (!time) return c * Math.cos(aim); while (y < wide) { y += c * Math.cos(aim) * dt; s += dt; } return s; },
        };
      }
      const [x, y, L] = r.pick(TRIPLES), k = r.pick([5, 10, 20]), west = r.int(1, 9), east = x + west, [thing, pull] = r.pick([["ring", "rope"], ["boat", "rope"], ["tent pole", "cord"], ["circus mast", "cable"]] as const);
      return {
        question: `Three ${pull}s pull on a ${thing}, all level with the ground: ${num(east * k)} N to the east, ${num(west * k)} N to the west and ${num(y * k)} N to the north. How hard must a fourth ${pull} pull to keep the ${thing} where it is?`,
        right: { value: L * k, why: `The three make ${num(x * k)} N east and ${num(y * k)} N north, which is ${num(L * k)} N together. The fourth has to pull just as hard the other way.` },
        wrong: [
          no("arrows-as-numbers", (east + west + y) * k, "You added up all the sizes. But east and west work against each other, and north is at a right angle to both.", `${num(east * k)} + ${num(west * k)} + ${num(y * k)} = ${num((east + west + y) * k)} N`),
          no("lost-direction", Math.hypot(east + west, y) * k, "The pull to the west works against the one to the east, so subtract it.", `${num(east * k)} + ${num(west * k)} = ${num((east + west) * k)}`, `√(${num((east + west) * k)}² + ${num(y * k)}²) = ${num(Math.hypot(east + west, y) * k)} N`),
          no("arrows-as-numbers", (x + y) * k, "What's left to the east is at a right angle to the pull to the north, so use Pythagoras.", `${num(x * k)} + ${num(y * k)} = ${num((x + y) * k)} N`),
          no("only-one-part", Math.hypot(east, y) * k, "You left out the pull to the west.", `√(${num(east * k)}² + ${num(y * k)}²) = ${num(Math.hypot(east, y) * k)} N`),
        ],
        typed: { unit: "N", hint: `For the ${thing} to stay where it is, all four have to add up to zero. What do the first three make together?` },
        solution: [`East and west leave ${num(east * k)} − ${num(west * k)} = ${num(x * k)} N to the east.`, `With ${num(y * k)} N to the north that makes √(${num(x * k)}² + ${num(y * k)}²) = ${num(L * k)} N, pointing between east and north.`, `All four have to add up to zero. So the fourth is the same arrow turned around, ${num(L * k)} N pointing between west and south.`],
        sense: `Without the fourth ${pull}, the ${thing} would get pulled away with ${num(L * k)} N, and that's exactly what the fourth one has to undo.`,
        proof: () => solve((f) => lengthOf((east - west) * k, y * k) - f, 0, 5000),
      };
    },
  },
  {
    id: "change-of-arrow", name: "The change is an arrow too",
    spot: "You know the velocity before and after, and you're asked for the change or for the acceleration.",
    teach: [
      "You were supposed to be at the movies, but you're at the pool. To fix that, you have to go from where you are to where you want to be. That trip is an arrow of its own. You don't find it by comparing how far each place is from home, because it goes from the tip of one arrow to the tip of the other.",
      "Velocities work the same way. Draw the old one and the new one from the same point, and the change is the arrow from the tip of the old one to the tip of the new one. It tells you what had to be added.",
      "Take a car that drives north at 10 m/s and later east at 10 m/s. The speedometer shows 10 both times. But the 10 to the north had to go, and 10 to the east had to come. Together that's an arrow of 14 m/s, pointing southeast.",
      "If you divide the change by the time it took, you have the acceleration. It points the same way as the change, whichever way the car is moving.",
    ],
    see: {
      demo: { widget: "vectors" },
      guess: "A car first drives to the right at 4, then straight up on the screen at 4. The change is the new arrow plus the old one turned around. So set A, the old one turned around, to length 4 and 180°, and B, the new one, to 4 and 90°. How long will the sum be?",
      saw: "It's 5.66 long and points up and to the left. So you can get a large change just by turning, even though the speed stays at 4. Now set both A and B to 180°, each 4 long. That's a car that comes straight back, and the change is 8.",
    },
    plan: [
      "Choose which directions are positive, and write both velocities as parts with signs.",
      "Take new minus old, one direction at a time.",
      "If there are two parts, put them together with Pythagoras.",
      "For the acceleration, divide by the time.",
      "Check it against the angle. If it turned right around, the two speeds add up. If it turned by a right angle, it's Pythagoras.",
    ],
    say: {
      ask: "My car goes around a traffic circle and the speedometer stays at 30. How can physics say that it's accelerating?",
      points: ["The speedometer only shows the length of the velocity arrow", "In a traffic circle the arrow is turning all the time", "Acceleration is any change of that arrow, divided by the time", "The road has to push the car sideways, and you can feel it"],
      model: "The speedometer only shows how long your velocity arrow is. The arrow also has a direction, and in a traffic circle that's changing all the time. Any change of the arrow counts as acceleration, even if it only turns and keeps its length. You can feel it, too, because the road is pushing the car sideways and the seat is pushing you.",
    },
    step: "Velocity and acceleration are arrows",
    before: { lesson: "describing-motion", what: "velocity as distance per time, and acceleration as change of velocity per time" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [thing, wall, speeds, way] = r.pick([["A tennis ball", "a wall", [12, 15, 18, 20, 25, 30], "flies"], ["A hockey puck", "the boards", [6, 8, 10, 12, 15], "slides"], ["A basketball", "the floor", [4, 5, 6, 7, 8], "moves"], ["A toy car", "a springy bumper", [1, 1.5, 2, 2.5, 3], "rolls"], ["A swimmer", "the end of the pool", [1.2, 1.4, 1.5, 1.6, 1.8], "swims"], ["A billiard ball", "the cushion", [1, 1.5, 2, 3, 4], "rolls"]] as const);
        const v1 = r.pick(speeds), straight = r.chance(0.25), there = wall.replace(/^an? /, "the ");
        if (straight) {
          const [car, a1, a2] = r.pick([["A car goes along a straight road", r.int(5, 15), r.int(18, 33)], ["A train rolls along a straight track", r.int(8, 20), r.int(25, 50)], ["A cyclist rides along a straight road", r.int(3, 5), r.int(7, 12)], ["A runner crosses a field in a straight line", 0.5 * r.int(4, 6), 0.5 * r.int(9, 14)]] as const), slower = r.chance(0.4), [from, to] = slower ? [a2, a1] : [a1, a2];
          return {
            question: `${car} at ${from} m/s, and a little later, still in the same direction, at ${to} m/s. How large is the change in velocity?`,
            right: { value: a2 - a1, why: `Both arrows point the same way, so only the difference had to be ${slower ? "taken away" : "added"}, and that's ${num(a2 - a1)} m/s.` },
            wrong: [
              no("lost-direction", a1 + a2, "You only add the two when something turns right around. Here the direction stays the same.", `${from} + ${to} = ${num(a1 + a2)} m/s`),
              no("only-one-part", to, "That's the new velocity, not how much it changed. Compare it with the old one.", `The change is ${to} m/s`),
              no("only-one-part", from, "That's the old velocity. The question is how much it changed.", `The change is ${from} m/s`),
            ],
            typed: { unit: "m/s", hint: "Draw both arrows from the same point. How far is it from tip to tip?" },
            solution: [`Make the direction of motion positive. The velocity goes from +${from} to +${to} m/s.`, `New minus old is ${to} − ${from} = ${num(to - from)} m/s.${slower ? " The minus means that the change points backward, and the question asks for its size." : ""}`],
            sense: slower ? "When something slows down, the change points against the motion." : "This is the easy case. Both point the same way, so you can work with plain numbers.",
            proof: () => solve((d) => a1 + d - a2, 0, 100),
          };
        }
        // Balls and pucks lose some speed when they bounce. A good spring or a push with the legs can give all of it back.
        const v2 = /swimmer|toy/.test(thing) && r.chance(0.5) ? v1 : round(v1 * r.pick([0.6, 0.7, 0.8]), 2), change = v1 + v2;
        return {
          question: `${thing} ${way} straight toward ${wall} at ${v1} m/s and comes straight back at ${num(v2)} m/s. How large is the change in velocity?`,
          right: { value: change, why: `First the ${v1} m/s toward ${there} had to be taken away, and then ${num(v2)} m/s the other way had to be added. That makes ${num(change)} m/s.` },
          wrong: [
            no("speed-is-velocity", v1 - v2, "You compared the two speeds. But the direction has turned right around, and that's most of the change.", `${v1} − ${num(v2)} = ${num(v1 - v2)} m/s`),
            no("only-one-part", v1, "That's what it takes to stop. After that there was still the motion back.", `From ${v1} to 0: ${v1} m/s`),
            no("only-one-part", v2, "That's what it takes to go back, starting from rest. Before that came the stop.", `From 0 to ${num(v2)}: ${num(v2)} m/s`),
          ],
          typed: { unit: "m/s", hint: `Say that away from ${there} is positive. What's the velocity before, and what is it after?` },
          solution: [`Say that away from ${there} is positive. Then the velocity is −${v1} m/s before and +${num(v2)} m/s after.`, `The change is new minus old, ${num(v2)} − (−${v1}) = ${num(change)} m/s.`],
          sense: "It's more than either speed. That's why a bounce takes a harder push than a stop that lasts just as long.",
          proof: () => { let v = -v1, given = 0; while (v < v2) { v += change / 5000; given += change / 5000; } return given; },
        };
      }
      /** Speeds, times, and how much acceleration such a ride can take at most. */
      const rides = [["A car", [8, 10, 12, 15, 16, 20, 24], [3, 4, 5, 6, 8, 10], 7], ["A cyclist", [4, 5, 6, 8, 9, 12], [2, 3, 4, 5, 6], 4], ["A speedboat", [5, 6, 8, 9, 10, 12, 15], [3, 4, 5, 6], 6], ["A bird", [6, 8, 9, 10, 12, 15], [2, 3, 4], 15], ["A tram", [4, 5, 6, 8, 9, 10], [8, 10, 12, 15, 20], 1.3]] as const;
      const [thing, speeds, spans, most] = r.pick(rides), t = r.pick(spans), acc = r.chance(0.5), end = acc ? "How large is the average acceleration?" : "How large is the change in velocity?", unit = acc ? "m/s²" : "m/s", low = thing.slice(2);
      if (level === 2) {
        const v1 = r.pick(speeds), v2 = r.pick(speeds), change = Math.hypot(v1, v2), [C] = fit([change], [(x) => x / t, change / t]), [d1, d2] = r.pick([["north", "east"], ["east", "south"], ["west", "north"], ["south", "west"], ["north", "west"]] as const), value = acc ? change / t : change;
        if (change / t > most) return null;
        const div = (x: number) => (acc ? [`${num(x)} / ${t} = ${num(x / t)} m/s²`] : []);
        return {
          question: `${thing} is going ${d1} at ${v1} m/s. ${t} seconds later the ${low} is going ${d2} at ${v2} m/s. ${end}`,
          right: { value, why: `The ${v1} m/s to the ${d1} had to go, and ${v2} m/s to the ${d2} had to come. That's √(${v1}² + ${v2}²) = ${C} m/s${acc ? `, and over ${t} seconds it makes ${num(value)} m/s²` : ""}.` },
          wrong: [
            no("speed-is-velocity", acc ? Math.abs(v2 - v1) / t : Math.abs(v2 - v1), "You only compared the speeds. The arrow has also turned by a right angle.", `${Math.max(v1, v2)} − ${Math.min(v1, v2)} = ${num(Math.abs(v2 - v1))} m/s`, ...div(Math.abs(v2 - v1))),
            no("arrows-as-numbers", acc ? (v1 + v2) / t : v1 + v2, "You can only add them when the arrow turns right around. Here it turned by a right angle.", `${v1} + ${v2} = ${v1 + v2} m/s`, ...div(v1 + v2)),
            no("only-one-part", acc ? v2 / t : v2, `That's only what was added. The ${v1} m/s to the ${d1} is gone, and that's a change too.`, `The change is ${v2} m/s`, ...div(v2)),
            ...(acc ? [no("stopped-early", change, `That's the change in velocity. Now divide it by the ${t} seconds it took.`, `√(${v1}² + ${v2}²) = ${C} m/s`)] : []),
          ],
          typed: { unit, hint: "Draw both arrows from one point. The change goes from the tip of the old one to the tip of the new one." },
          solution: [`To the ${d1} the velocity goes from ${v1} to 0, so the change there is −${v1} m/s.`, `To the ${d2} it goes from 0 to ${v2}, so the change there is +${v2} m/s.`, `The two are at a right angle, so together they make √(${v1}² + ${v2}²) = ${C} m/s.`, ...(acc ? [`It took ${t} seconds, so the average acceleration is ${C} / ${t} = ${num(value)} m/s².`] : [])],
          sense: v1 === v2 ? `A speedometer would show ${v1} m/s before and after, and yet the change of ${C} m/s is larger than that.` : `The change, ${C} m/s, is more than the larger speed and less than both added together, as it always is with a right angle.`,
          proof: () => { const [a, b] = turnMap(v1, 0, 0.5), [p, q] = turnMap(0, v2, 0.5); return lengthOf(p - a, q - b) / (acc ? t : 1); },
        };
      }
      if (r.chance(0.5)) {
        const [across, down, speed] = r.pick(TRIPLES), k = r.pick([0.5, 1, 1.5]), [ball, wall, along, fastest] = r.pick([["A tennis ball", "the ground", "along the ground", 45], ["A soccer ball", "a wall", "along the wall", 25], ["A hockey puck", "the boards", "along the boards", 35], ["A billiard ball", "the cushion", "along the cushion", 6], ["A squash ball", "the side wall", "along the wall", 45]] as const), there = wall.replace(/^a /, "the ");
        const x = across * k, y = down * k, v = speed * k, keep = r.pick([1, 1, 0.8, 0.6]), y2 = round(y * keep), value = y + y2, late = Math.hypot(x, y2);
        if (v > fastest || (fastest > 6 && v < 6)) return null;
        return {
          question: `${ball} hits ${wall} at an angle. Just before, it's moving at ${num(x)} m/s ${along} and ${num(y)} m/s toward ${there}. Just after, it still has ${num(x)} m/s ${along}, but now ${num(y2)} m/s away from ${there}. How large is the change in velocity?`,
          right: { value, why: `${capital(along)} nothing changes. At a right angle to that, the velocity goes from −${num(y)} to +${num(y2)}, a change of ${num(value)} m/s.` },
          wrong: [
            no("speed-is-velocity", v - late, keep === 1 ? "The speed is the same, but the arrow points another way now." : "You compared the two speeds. But the arrow has also turned.", `√(${num(x)}² + ${num(y)}²) = ${num(v)} and √(${num(x)}² + ${num(y2)}²) = ${num(late)}`, `The difference is ${num(v - late)} m/s`),
            no("arrows-as-numbers", v + late, `Adding the two speeds only works for a bounce straight back. The motion ${along} never got turned around.`, `${num(v)} + ${num(late)} = ${num(v + late)} m/s`),
            no("only-one-part", y, `That's enough to stop the motion toward ${there}. But it was also sent back.`, `From ${num(y)} to 0: ${num(y)} m/s`),
            no("lost-direction", Math.hypot(2 * x, value), `You added the two parts ${along}. They're equal, so nothing changed there.`, `${num(x)} + ${num(x)} = ${num(2 * x)}`, `√(${num(2 * x)}² + ${num(value)}²) = ${num(Math.hypot(2 * x, value))} m/s`),
          ],
          typed: { unit: "m/s", hint: `Make two columns, one ${along} and one at a right angle to it. Take new minus old in each.` },
          solution: [`${capital(along)} it's ${num(x)} m/s before and after, so the change is 0.`, `At a right angle to that, say that away from ${there} is positive. Then it's −${num(y)} before and +${num(y2)} after, and the change is ${num(y2)} − (−${num(y)}) = ${num(value)} m/s.`, `That's the only part left, so the whole change is ${num(value)} m/s, straight away from ${there}.`],
          sense: `So the push points straight away from ${there} too. That makes sense, because a smooth surface can't push you sideways.`,
          proof: () => { const a = Math.atan2(-y, x), b = Math.atan2(y2, x); return Math.sqrt(v * v + late * late - 2 * v * late * Math.cos(b - a)); },
        };
      }
      const deg = r.pick([60, 60, 120, 120, 180]), v = r.pick(speeds), change = 2 * v * Math.sin((deg * Math.PI) / 360), value = acc ? change / t : change, [C] = fit([change], [(x) => x / t, change / t]), across = v * Math.SQRT2, [X] = fit([across], [(x) => x / t, across / t]), div = (x: number, shown = num(x)) => (acc ? [`${shown} / ${t} = ${num(x / t)} m/s²`] : []), p = acc ? 1 / t : 1, push = low === "speedboat" ? "water" : low === "bird" ? "air" : low === "tram" ? "rails" : "road";
      // On a circle the acceleration is the speed times the angle, divided by the time.
      if ((v * deg * Math.PI) / 180 / t > most) return null;
      return {
        question: `${thing} follows a curve at a steady ${v} m/s. After ${t} seconds its direction has turned by ${deg}°. ${end}`,
        right: { value, why: deg === 60 ? `Two arrows of ${v} m/s with 60° between them make a triangle with three equal sides. So the change is ${v} m/s too${acc ? `, and ${v} / ${t} = ${num(value)} m/s²` : ""}.` : deg === 120 ? `Half of the triangle is a right triangle, with 60° where the arrows start. So the change is 2 × ${v} × 0.866 = ${C} m/s${acc ? `, and over ${t} seconds that's ${num(value)} m/s²` : ""}.` : `It turned right around, so ${v} m/s had to go and ${v} m/s the other way had to come. That makes ${num(change)} m/s${acc ? `, and over ${t} seconds it's ${num(value)} m/s²` : ""}.` },
        wrong: [
          no("speed-is-velocity", 0, "The speed is steady, but the arrow has turned, and that's a change in velocity too.", `${v} − ${v} = 0`),
          ...(deg !== 180 ? [no("arrows-as-numbers", 2 * v * p, `Twice the speed is only right when the ${low} turns right around, by 180°.`, `${v} + ${v} = ${2 * v} m/s`, ...div(2 * v))] : [no("only-one-part", v * p, `That's what it takes to stop. After that the ${low} also needs to get its speed the other way.`, `From ${v} to 0: ${v} m/s`, ...div(v))]),
          no("arrows-as-numbers", v * Math.SQRT2 * p, "Pythagoras only works here when the turn is a right angle, 90°.", `√(${v}² + ${v}²) = ${X} m/s`, ...div(across, X)),
          ...(acc ? [no("stopped-early", change, `That's the change in velocity. Now divide it by the ${t} seconds.`, `The change is ${C} m/s`)] : []),
        ],
        typed: { unit, hint: `Draw two arrows of the same length from one point, with ${deg}° between them. How long is the line from tip to tip?` },
        solution: [
          `Draw the old and the new velocity from one point. Both are ${v} m/s long, with ${deg}° between them, and the change goes from tip to tip.`,
          deg === 60 ? "Two equal sides with 60° between them mean that the other two angles are 60° as well, so all three sides are equal." : deg === 120 ? "Cut the triangle in half. Each half has a right angle, and 60° at the point where the arrows start. The side across from the 60° is sin 60° = 0.866 times the long side." : "The two arrows point in opposite directions, so from tip to tip it's as long as both together.",
          `So the change is ${deg === 60 ? `${v} m/s` : deg === 120 ? `2 × 0.866 × ${v} = ${C} m/s` : `${v} + ${v} = ${num(change)} m/s`}.`,
          ...(acc ? [`Over ${t} seconds that's ${C} / ${t} = ${num(value)} m/s² on average.`] : []),
        ],
        sense: `The speed never changed, but the ${push} had to push the ${low} sideways the whole time.`,
        // Another way: turn in thousands of small steps, and look at the two arrows at the end.
        proof: () => { const [x, y] = turnMap(v, 0, (deg * Math.PI) / 180); return Math.hypot(x - v, y) * p; },
      };
    },
  },
  {
    id: "turning", name: "What a bend costs",
    spot: "Something goes around a bend or a circle and you know its speed and the radius. It may be braking too.",
    teach: [
      "If you run along a wall, nothing pushes you sideways. Now run around a lamppost, holding on to it with one hand, and you feel it pull on your arm. If you run faster, it pulls much harder, and if you make a wider circle, it gets easier. That's what the formula v² / R says.",
      "Why is the speed squared? It's because it comes in twice. If you run faster, you have a longer velocity arrow, so every bit of turning is a bigger change. And you get around sooner, so the arrow swings around more quickly. At twice the speed you get twice the change in half the time, which is four times as much.",
      "Here it is with numbers. At 10 m/s in a bend with a radius of 50 m you get 100 / 50 = 2 m/s². At 20 m/s it's 400 / 50 = 8 m/s², nearly as much as falling. An ordinary car can't hold much more than that on a dry road.",
      "This acceleration points across the path, toward the inside of the bend. If the thing is also speeding up or braking, there's a second part along the path. The two are at a right angle, so the total is the long side of the triangle, and the tires have to supply all of it.",
    ],
    see: {
      demo: { module: "circular", params: { speed: 3, radius: 1, mass: 1 }, sliders: ["speed", "radius"] },
      guess: "The ball has a mass of 1 kg, so the pull in newtons is the same number as its acceleration. It starts at 9. What will it be at 6 m/s? And what if you then let out the string to 2 m?",
      saw: "At 6 m/s it's 36, four times as much. With the longer string it's 18, which is half of that. The speed counts twice because it's squared, and the radius counts once, on the bottom.",
    },
    plan: [
      "Turn km/h into m/s and find the radius of the bend.",
      "Across the path it's v² / R, toward the inside.",
      "Along the path it's how fast the speed grows or drops, if it does.",
      "Put the two together with Pythagoras.",
      "Compare it with 9.8 m/s². A car can hold a little less than that, and a person can take a few times as much for a short while.",
    ],
    say: {
      ask: "Why is it dangerous to brake hard in the middle of a bend?",
      points: ["The bend itself needs an acceleration toward the inside, v² / R", "Braking needs another one, backward", "The two are at a right angle and add up by Pythagoras", "The tires can only supply a certain total, and beyond it they slide"],
      model: "In the bend the tires already have to push the car toward the inside. If I brake too, they have to push it backward at the same time. The two pushes are at a right angle, and the total is larger than either of them. Tires can only hold a certain total. If I ask for more, they slide, and then the car goes straight on.",
    },
    step: "How much acceleration does a turn take?",
    before: { lesson: "gravity", what: "how the same formula v² / R comes from how far a planet falls" },
    make: (r, level): Made | null => {
      const rides = [
        ["car", "bend", [8, 10, 12, 15, 16, 18, 20, 24, 25, 30], [20, 25, 40, 50, 60, 80, 100, 120, 150, 200, 300], 8.5], ["cyclist", "bend", [4, 5, 6, 8, 10, 12], [8, 10, 12, 15, 20, 25, 30, 40], 5.5],
        ["train", "curve", [20, 25, 30, 40, 50, 60, 70, 80], [400, 500, 800, 1000, 1500, 2000, 3000, 4000], 1.7], ["motorcycle", "bend", [10, 12, 15, 20, 25, 30, 35], [20, 25, 40, 50, 80, 100, 120, 150], 9],
        ["speedboat", "turn", [8, 10, 12, 15, 20], [20, 25, 30, 40, 50, 80], 8], ["jet fighter", "turn", [150, 200, 240, 250, 300], [600, 800, 1000, 1200, 1500, 2000, 3000], 85], ["skier", "turn", [8, 10, 12, 15, 20], [10, 15, 20, 25, 30, 40], 15],
      ] as const;
      const [thing, bend, speeds, radii, most] = r.pick(rides), v = r.pick(speeds), R = r.pick(radii), a = (v * v) / R, ride = thing === "cyclist" ? "bicycle" : thing;
      if (a > most || a < 0.15) return null;
      if (level === 1) return {
        question: `${cm(thing)} takes a ${bend} with a radius of ${num(R)} m at a steady ${v} m/s. How large is the acceleration?`,
        right: { value: a, why: `v² / R = ${v}² / ${num(R)} = ${num(v * v)} / ${num(R)} = ${num(a)} m/s², toward the inside of the ${bend}.` },
        wrong: [
          no("grows-evenly", v / R, "The speed has to be squared. It counts once for the length of the velocity arrow, and once more for how fast it swings around.", `${v} / ${num(R)} = ${num(v / R)}`),
          no("speed-is-velocity", 0, "The speed is steady, but the direction is changing the whole time, and that's an acceleration.", "Steady speed, so nothing changes"),
          no("stopped-early", v * v, "That's v². You still have to divide it by the radius.", `${v}² = ${num(v * v)}`),
          no("upside-down", R / (v * v), "The fraction is upside down. A larger radius has to give less acceleration, not more.", `${num(R)} / ${num(v * v)} = ${num(R / (v * v))}`),
        ],
        typed: { unit: "m/s²", hint: "Use a = v² / R." },
        solution: [`The velocity arrow keeps its length and turns, and that takes an acceleration of a = v² / R.`, `${v}² = ${num(v * v)}, and ${num(v * v)} / ${num(R)} = ${num(a)} m/s².`],
        sense: a > 1.1 * g ? `That's ${num(a / g, 2)} times the acceleration of a falling stone.${a > 40 ? " A pilot needs a special suit for this." : ""}` : `A falling stone has 9.8 m/s², and this is ${num((100 * a) / g, 2)}% of that.`,
        // Another way: go around in tiny steps and see how much the velocity arrow changes in a short time.
        proof: () => { const dt = R / v / 1000, angle = (v * dt) / R; return Math.hypot(v * Math.cos(angle) - v, v * Math.sin(angle)) / dt; },
      };
      if (level === 2) {
        if (r.chance(0.4)) {
          const limit = r.pick(thing === "train" ? [0.6, 0.8, 1, 1.2] : thing === "jet fighter" ? [40, 50, 60, 80] : thing === "cyclist" ? [3, 4, 5] : [4, 5, 6, 7, 8]), top = Math.sqrt(limit * R), [T] = fit([top], [(x) => x * 3.6, top * 3.6]);
          return {
            question: `${cm(thing)} can hold at most ${limit} m/s² toward the inside of a ${bend}. What's the highest steady speed for a radius of ${num(R)} m?`,
            right: { value: top, why: `v² / R = ${limit}, so v² = ${limit} × ${num(R)} = ${num(limit * R)}, and v = ${T} m/s.` },
            wrong: [
              no("stopped-early", limit * R, "That's v². You still have to take the root.", `${limit} × ${num(R)} = ${num(limit * R)}`),
              no("upside-down", Math.sqrt(R / limit), "The fraction is upside down. A stronger grip has to allow more speed, not less.", `√(${num(R)} / ${limit}) = ${num(Math.sqrt(R / limit))} m/s`),
              no("grows-evenly", (limit * R) / 2, "You cut it in half. To undo a square, take the root.", `${num(limit * R)} / 2 = ${num((limit * R) / 2)}`),
            ],
            typed: { unit: "m/s", hint: `Set v² / R equal to the most the ${thing} can hold, and solve for v.` },
            solution: [`The ${bend} needs v² / R, and at the limit that's ${limit} m/s².`, `So v² = ${limit} × ${num(R)} = ${num(limit * R)}.`, `The root is ${T} m/s, or ${num(top * 3.6)} km/h.`],
            sense: `To go twice as fast, you'd need four times the radius, ${num(4 * R)} m.`,
            proof: () => solve((q) => { const dt = R / q / 1000; return Math.hypot(q * Math.cos(1e-3) - q, q * Math.sin(1e-3)) / dt - limit; }, 0.01, 3000),
          };
        }
        const along = thing === "train" ? r.pick([0.3, 0.4, 0.5, 0.8]) : thing === "jet fighter" ? r.pick([5, 8, 10, 15]) : r.pick([1, 1.5, 2, 2.5, 3, 4]), total = Math.hypot(a, along), brakes = r.chance(0.7), bare = v / R;
        if (total > most * 1.1 || (!brakes && along > (thing === "cyclist" ? 1 : 3))) return null;
        const [A] = fit([a], [(x) => Math.hypot(x, along), total], [(x) => x + along, a + along]), [slip] = fit([bare], [(x) => Math.hypot(x, along), Math.hypot(bare, along)]);
        return {
          question: `${cm(thing)} takes a ${bend} with a radius of ${num(R)} m at ${v} m/s, and at the same time ${brakes ? "brakes" : "speeds up"} at ${along} m/s². How large is the total acceleration at this moment?`,
          right: { value: total, why: `Across the path it's ${v}² / ${num(R)} = ${A}, and along the path it's ${along}. Together that's √(${A}² + ${along}²) = ${num(total)} m/s².` },
          wrong: [
            no("only-one-part", along, `That's only the part along the path. The ${bend} itself takes an acceleration too.`, `Only the ${brakes ? "braking" : "speeding up"}: ${along} m/s²`),
            no("only-one-part", a, `That's only the part across the path. You still have to include the ${brakes ? "braking" : "speeding up"}.`, `${v}² / ${num(R)} = ${A} m/s²`),
            no("arrows-as-numbers", a + along, "The two parts are at a right angle, so you can't just add them. Use Pythagoras.", `${A} + ${along} = ${num(a + along)} m/s²`),
            no("grows-evenly", Math.hypot(bare, along), "In the part across the path, the speed has to be squared.", `${v} / ${num(R)} = ${slip}`, `√(${slip}² + ${along}²) = ${num(Math.hypot(bare, along))} m/s²`),
          ],
          typed: { unit: "m/s²", hint: `Across the path it's v² / R, and along the path it's the ${brakes ? "braking" : "speeding up"}. What's the angle between them?` },
          solution: [`Across the path, toward the inside, it's ${v}² / ${num(R)} = ${A} m/s².`, `Along the path, ${brakes ? "backward" : "forward"}, it's ${along} m/s².`, `The two are at a right angle, so the total is √(${A}² + ${along}²) = ${num(total)} m/s².`],
          sense: `It's more than either part and less than both added together. All of it has to come from ${thing === "jet fighter" ? "the air" : thing === "speedboat" ? "the water" : thing === "skier" ? "the snow" : thing === "train" ? "the rails" : "the tires"}.`,
          proof: () => { const dt = R / v / 1000, angle = (v * dt) / R, w = v + (brakes ? -1 : 1) * along * dt; return Math.hypot(w * Math.cos(angle) - v, w * Math.sin(angle)) / dt; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        if (thing === "train" || thing === "jet fighter" || thing === "speedboat" || thing === "skier") return null;
        const G = r.pick(thing === "cyclist" ? [5, 5.5, 6] : [6, 7, 7.5, 8, 9]), left = Math.sqrt(G * G - a * a), rest = G * G - a * a;
        if (!(left > 1) || a < 0.25 * G) return null;
        const [A] = fit([a], [(x) => G - x, G - a], [(x) => Math.hypot(G, x), Math.hypot(G, a)], [(x) => Math.sqrt(G * G - x * x), left], [(x) => x * x, a * a]), [square] = fit([a * a], [(x) => G * G - x, rest]);
        return {
          question: `The tires of a ${ride} can hold a total of ${G} m/s² before they slide. It takes a bend with a radius of ${num(R)} m at ${v} m/s. How hard can it brake there without sliding?`,
          right: { value: left, why: `The bend takes ${v}² / ${num(R)} = ${A}. The total of ${G} is the long side, so √(${G}² − ${A}²) = ${num(left)} m/s² is left.` },
          wrong: [
            no("arrows-as-numbers", G - a, "The two parts are at a right angle, so you can't just subtract one from the other. There's more left than that.", `${G} − ${A} = ${num(G - a)} m/s²`),
            no("arrows-as-numbers", Math.hypot(G, a), `You used the ${G} as a short side. But it's the total, so it's the long side, and what's left has to be less.`, `√(${G}² + ${A}²) = ${num(Math.hypot(G, a))} m/s²`),
            no("only-one-part", G, "That would be right on a straight road. In the bend, some of the grip is already in use.", `All ${G} m/s² for the brakes`),
            no("stopped-early", a, "That's what the bend takes. The question asks what's left for braking.", `${v}² / ${num(R)} = ${A} m/s²`),
          ],
          typed: { unit: "m/s²", hint: `The bend already takes v² / R. Which side of the triangle is the ${G}?` },
          solution: [`The bend takes ${v}² / ${num(R)} = ${A} m/s², toward the inside.`, "Braking points backward, at a right angle to that, so the tires have to supply the long side of the triangle.", `At the limit ${A}² + brake² = ${G}². So brake² = ${num(G * G)} − ${square} = ${num(rest)}.`, `The root is ${num(left)} m/s².`],
          sense: `On a straight road it could be ${G} m/s². ${a / G < 0.6 ? "The bend costs less than you might fear, thanks to the right angle." : "That's why good drivers brake before the bend and not in it."}`,
          proof: () => solve((b) => { const dt = 1e-5, angle = (v * dt) / R, w = v - b * dt; return Math.hypot(w * Math.cos(angle) - v, w * Math.sin(angle)) / dt - G; }, 0, G),
        };
      }
      if (kind === 1) {
        const [spin, [Rs, T], note] = r.pick([
          () => ["A child on a merry-go-round sits", [r.pick([2, 2.5, 3, 4]), r.pick([8, 10, 12, 15])], "The child has to hold on a little."] as const,
          () => ["Wet laundry in a spin dryer is", [r.pick([0.2, 0.25, 0.3]), r.pick([0.05, 0.06, 0.08, 0.1])], "No wonder the water flies out of the laundry."] as const,
          () => ["A gondola on a Ferris wheel is", [r.pick([20, 25, 30, 50, 60]), r.pick([150, 200, 300, 400])], "Nobody in the gondola notices it."] as const,
          () => ["An astronaut in a training centrifuge sits", [r.pick([6, 7, 8.5, 9]), r.pick([2.4, 2.5, 3, 4])], "It's meant to feel like a rocket launch."] as const,
          () => ["The tip of a wind turbine blade is", r.pick([[30, 2.5], [30, 3], [40, 3], [40, 4], [50, 4], [50, 5], [60, 5], [60, 4.5]] as const), "The blade has to be very strong."] as const,
        ])(), vs = (2 * Math.PI * Rs) / T, as = (vs * vs) / Rs, way = 2 * Math.PI * Rs, pace = Rs / T;
        const [V] = fit([vs], [(x) => (x * x) / Rs, as], [(x) => x / Rs, vs / Rs]), [round1] = fit([way], [(x) => x / T, Number(V.replace(",", ""))]), [P] = fit([pace], [(x) => (x * x) / Rs, (pace * pace) / Rs]);
        return {
          question: `${spin} ${Rs} m from the center. Going around once takes ${T} s. How large is the acceleration toward the center?`,
          right: { value: as, why: `Once around is 2π × ${Rs} = ${round1} m, so v = ${V} m/s. Then v² / R = ${num(as)} m/s².` },
          wrong: [
            no("stopped-early", vs, "That's the speed. Now put it into v² / R.", `2π × ${Rs} / ${T} = ${V} m/s`),
            no("grows-evenly", vs / Rs, "The speed has to be squared.", `${V} / ${Rs} = ${num(vs / Rs)}`),
            no("only-one-part", Rs / (T * T), "You used the radius as the distance around. Once around is 2π times as long, and that gets squared too.", `v = ${Rs} / ${T} = ${P}`, `${P}² / ${Rs} = ${num(Rs / (T * T))} m/s²`),
            no("speed-is-velocity", 0, "It turns steadily, but its direction is changing the whole time, and that's an acceleration.", "Steady motion, no acceleration"),
          ],
          typed: { unit: "m/s²", hint: "Find the speed first. How far is it once around, 2π R, and how long does that take?" },
          solution: [`Once around is 2π R = 2 × 3.1416 × ${Rs} = ${round1} m.`, `That takes ${T} seconds, so the speed is ${round1} / ${T} = ${V} m/s.`, `The acceleration is v² / R = ${V}² / ${Rs} = ${num(as)} m/s², toward the center.`],
          sense: `${as > 1.1 * g ? `That's ${num(as / g, 2)} times the acceleration of a falling stone.` : `A falling stone has 9.8 m/s², and this is ${num((100 * as) / g, 2)}% of that.`} ${note}`,
          proof: () => { const dt = T / 100000, w = (2 * Math.PI) / T, at = (q: number) => Rs * Math.cos(w * q); return -(at(dt * 50) - 2 * at(0) + at(-dt * 50)) / (dt * 50) ** 2; },
        };
      }
      const k = r.pick([2, 3, 1.5, 0.5]), j = r.pick([2, 3, 4, 0.5]), f = (k * k) / j, slow = k < 1, wide = j > 1, say = (n: number) => (n === 0.5 ? "half" : times(n));
      // The second ride must be one that can really be made.
      if (!neat(a) || Math.abs(f - 1) < 0.08 || a * f > most * 1.1 || v * k > 1.1 * Math.max(...speeds) || v * k < 0.8 * Math.min(...speeds)) return null;
      const [A] = fit([a], [(x) => x * f, a * f], [(x) => (x * k) / j, (a * k) / j], [(x) => x * k * k * j, a * k * k * j], [(x) => x * k * k, a * k * k], [(x) => x / j, a / j]);
      return {
        question: `${cm(thing)} takes a ${bend} with an acceleration of ${A} m/s². The next ${bend} has ${say(j)} the radius, and the ${thing} takes it at ${say(k)} the speed. How large is the acceleration there?`,
        right: { value: a * f, why: `The speed is squared, so it gives a factor of ${k} × ${k} = ${num(k * k)}. The radius is on the bottom, so you divide by ${j}. That makes it ${times(f)} as large, ${num(a * f)} m/s².` },
        wrong: [
          no("grows-evenly", (a * k) / j, `The speed is squared in the formula, so its factor of ${k} counts twice.`, `${A} × ${k} / ${j} = ${num((a * k) / j)} m/s²`),
          no("upside-down", a * k * k * j, `The radius is on the bottom of the fraction. A ${wide ? "wider" : "tighter"} ${bend} needs ${wide ? "less" : "more"} acceleration, not ${wide ? "more" : "less"}.`, `${A} × ${num(k * k)} × ${j} = ${num(a * k * k * j)} m/s²`),
          no("only-one-part", a * k * k, "You left out the new radius.", `${A} × ${num(k * k)} = ${num(a * k * k)} m/s²`),
          no("only-one-part", a / j, "You left out the new speed.", `${A} / ${j} = ${num(a / j)} m/s²`),
        ],
        typed: { unit: "m/s²", hint: "You don't need v or R. By what factor does v² change, and by what factor does R?" },
        solution: ["The formula is v² / R. We don't know v or R, but we only need their factors.", `At ${say(k)} the speed, v² is ${k} × ${k} = ${num(k * k)} times as large.`, `With ${say(j)} the radius, dividing by R ${j === 2 ? "cuts the result in half" : wide ? `makes the result ${j} times smaller` : "doubles the result"}.`, `Together that's ${A} × ${num(k * k)} / ${j} = ${num(a * f)} m/s².`],
        sense: slow ? "Slowing down helps more than anything else in a bend, because the speed counts twice." : wide ? "The wider bend helps, but the higher speed works against it, and it counts twice." : "It's faster and tighter at once. Both of them raise the acceleration, so it adds up quickly.",
        proof: () => { const v2 = v * k, R2 = R * j, dt = R2 / v2 / 1000, q = 1e-3; return Math.hypot(v2 * Math.cos(q) - v2, v2 * Math.sin(q)) / dt; },
      };
    },
  },
  {
    id: "dot-product", name: "A plain number from two arrows",
    spot: "A force does work over a step, or you have to multiply two arrows, or you want the angle between them.",
    teach: [
      "Think of pushing a heavy cart. If you push straight along its path, all of your push counts. If you push at a slant, only the part along the path helps. And if you push straight down on it, you may sweat, but you don't give it any energy. The dot product keeps track of this. It's the size of one arrow times the part of the other that lies along it.",
      "It's easy to find from the parts. Multiply east by east, north by north and up by up, and add the results. You never multiply east by north, because a push to the east does nothing for a step to the north.",
      "The result can be negative. If the step goes against the push, the push takes energy away instead of giving it.",
      "And everybody gets the same number. When you turn the map, all the parts change, but this sum doesn't. That's why an energy can be a dot product, but never the product of just two single parts.",
    ],
    see: {
      demo: { plot: "turnaxes" },
      guess: "The first number, x′, is the dot product of the arrow with an arrow of length 1 that points the way Ben is facing. The arrow is 4 east and 3 north. At which angle is x′ largest, and at which is it zero?",
      saw: "It's largest at about 37°, where Ben is looking right along the arrow, and there it's the whole length, 5. It's zero at about 127°, a right angle farther on, and beyond that it's negative. That's the cosine in A B cos θ.",
    },
    plan: [
      "If you have the parts, multiply the matching ones, with their signs, and add.",
      "If you have the lengths and the angle, use A B cos θ.",
      "If you can do both, you can find the angle, because cos θ = A · B / (A B).",
      "Zero means a right angle, and a minus means that the arrows point more against each other than along.",
      "Check the size. It can never be more than the two lengths multiplied.",
    ],
    say: {
      ask: "I carry a heavy suitcase along a level platform. I get tired, but physics says I do no work on it. How can that be?",
      points: ["Work is the dot product of force and step", "Your force on the suitcase points up", "The step points along the platform, at a right angle", "The cosine of a right angle is zero, so the suitcase gains no energy"],
      model: "Work here means energy that goes into the suitcase. My force on it points up, and the step points along the platform. Those are at a right angle, so their dot product is zero. And in the end the suitcase isn't any faster or higher. I do get tired, but that energy turns into heat in my muscles and doesn't go into the suitcase.",
    },
    step: "What the dot product means",
    make: (r, level): Made | null => {
      const word = (x: number, y: number, unit: string) => [x && `${Math.abs(x)} ${unit} ${x < 0 ? "west" : "east"}`, y && `${Math.abs(y)} ${unit} ${y < 0 ? "south" : "north"}`].filter(Boolean).join(" and ");
      if (level === 1) {
        const k = r.pick([1, 1, 5, 10]), [a, b, c, d] = [r.not(-9, 9, [0]) * k, r.not(-9, 9, [0]) * k, r.not(-12, 12, [0]), r.not(-12, 12, [0])], W = a * c + b * d;
        const [thing, moves] = r.pick([["a sled", "It slides"], ["a cart", "It rolls"], ["a boat", "It drifts"], ["a floating log", "It drifts"], ["a kite buggy", "It rolls"], ["a drone", "It flies"]] as const);
        if (W === 0) return null;
        return {
          question: `A force of ${word(a, b, "N")} acts on ${thing}. ${moves} ${word(c, d, "m")}. How much work does the force do?`,
          right: { value: W, why: `Multiply the matching parts and add: ${num(a)} × ${br(c)} + ${br(b)} × ${br(d)} = ${num(a * c)} ${plus(b * d)} = ${num(W)} J.` },
          wrong: [
            no("lost-direction", Math.abs(a * c) + Math.abs(b * d), "The signs got lost. West and south are negative, and a minus times a plus is a minus.", `${Math.abs(a)} × ${Math.abs(c)} + ${Math.abs(b)} × ${Math.abs(d)} = ${num(Math.abs(a * c) + Math.abs(b * d))}`),
            no("arrows-as-numbers", Math.hypot(a, b) * Math.hypot(c, d), "You multiplied the two lengths. That only works when the force and the step point the same way.", `√(${Math.abs(a)}² + ${Math.abs(b)}²) = ${num(Math.hypot(a, b))} and √(${Math.abs(c)}² + ${Math.abs(d)}²) = ${num(Math.hypot(c, d))}`, `Multiplied: ${num(Math.hypot(a, b) * Math.hypot(c, d))}`),
            no("only-one-part", a * c, "That's only the part along east and west. You need the north and south part as well.", `${num(a)} × ${br(c)} = ${num(a * c)}`),
            no("wrong-share", a * d + b * c, "You multiplied east by north. Only matching parts go together.", `${num(a)} × ${br(d)} ${plus(b)} × ${br(c)} = ${num(a * d + b * c)}`),
          ],
          typed: { unit: "J", hint: "Multiply the matching parts and add. West and south are negative." },
          solution: [`Make east and north positive. Then the force is (${num(a)}, ${num(b)}) and the step is (${num(c)}, ${num(d)}).`, `East times east is ${num(a)} × ${br(c)} = ${num(a * c)}, and north times north is ${num(b)} × ${br(d)} = ${num(b * d)}.`, `Together that's ${num(a * c)} ${plus(b * d)} = ${num(W)} J.`],
          sense: W > 0 ? "It's positive, so on the whole the force helps the motion along." : "The minus tells you that the force works against the motion and takes energy out of it.",
          // Another way: turn the map along the step. Then the step has one part only.
          proof: () => { const t = Math.atan2(d, c); return turnMap(a, b, t)[0] * turnMap(c, d, t)[0]; },
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const [deg, cos] = r.pick([[20, 0.94], [25, 0.906], [30, 0.866], [35, 0.819], [40, 0.766], [45, 0.707], [60, 0.5]] as const), s = r.pick([5, 8, 10, 12, 15, 20, 25, 30, 40, 50]), sin = Math.sin((deg * Math.PI) / 180);
          const [what, verb, against, forces] = r.pick([["A child pulls a sled over level snow. The rope slants up", "pulls", false, [30, 40, 50, 60, 80]], ["Someone pulls a rolling suitcase along a platform. The handle slants up", "pulls", false, [20, 25, 30, 40, 50]], ["Someone pushes a lawn mower across a lawn. The handle slants down", "pushes", false, [60, 80, 100, 120, 150]], ["A horse on the path beside a canal pulls a barge. The rope slants off to the side", "pulls", false, [300, 400, 500, 600]], ["A cyclist rides along a straight road into a strong wind. It blows partly from ahead and partly from the side,", "pushes", true, [20, 30, 40, 50]]] as const), F = r.pick(forces), [S] = fit([sin], [(x) => F * s * x, F * s * sin], [(x) => F * x, F * sin]), W = (against ? -1 : 1) * F * s * cos;
          return {
            question: `${what} at an angle of ${deg}°${against ? " to the road" : ""}, and ${verb} with ${F} N. How much work does this force do over a distance of ${s} m? The cosine of ${deg}° is ${cos}, and the sine is ${S}.${against ? " Give the sign too." : ""}`,
            right: { value: W, why: `Only the part of the force along the path counts, and that's ${F} × ${cos} = ${num(F * cos)} N${against ? ", pointing against the motion" : ""}. Over ${s} m that makes ${num(W)} J.` },
            wrong: [
              no("arrows-as-numbers", F * s * Math.sign(W), "You multiplied the sizes and left out the angle. Only part of the force lies along the path.", `${num(Math.sign(W) * F)} × ${s} = ${num(Math.sign(W) * F * s)} J`),
              no("wrong-share", F * s * sin * Math.sign(W), "The sine gives you the part at a right angle to the path. Along the path it's the cosine.", `${num(Math.sign(W) * F)} × ${s} × ${S} = ${num(Math.sign(W) * F * s * sin)} J`),
              ...(against ? [no("lost-direction", -W, "The size is right. But the wind blows against the motion, so it takes energy away.", `${F} × ${s} × ${cos} = ${num(-W)} J`)] : [no("stopped-early", F * cos, `That's the part of the force along the path, in newtons. Now multiply it by the ${s} m.`, `${F} × ${cos} = ${num(F * cos)}`)]),
              no("upside-down", (F * s * Math.sign(W)) / cos, "A part can't be more than the whole. Multiply by the cosine instead of dividing by it.", `${num(Math.sign(W) * F)} × ${s} / ${cos} = ${num((Math.sign(W) * F * s) / cos)} J`),
            ],
            typed: { unit: "J", hint: "Work is the force times the distance times the cosine of the angle between them." },
            solution: [`Work is the dot product of force and step, F d cos θ.`, `The part of the force along the path is ${F} × ${cos} = ${num(F * cos)} N${against ? ", pointing backward" : ""}.`, `Over ${s} m that makes ${num(F * cos)} × ${s} = ${num(Math.abs(W))} J${against ? `. The force points against the motion, so the work is ${num(W)} J` : ""}.`],
            sense: `The other part of the force, ${num(F * sin)} N, is at a right angle to the path and does no work at all.`,
            proof: () => { const fx = turnMap(F, 0, ((against ? 180 - deg : deg) * Math.PI) / 180)[0]; let sum = 0; for (let i = 0; i < 1000; i++) sum += (fx * s) / 1000; return sum; },
          };
        }
        const [a, b, A] = r.pick(TRIPLES.slice(0, 10)), [c, d, B] = r.pick(TRIPLES.slice(0, 10)), s1 = r.sign(), s2 = r.sign(), [p, q, u, w] = [a, b * s1, c * s2, d], dot = p * u + q * w, cos = dot / (A * B);
        if (Math.abs(cos) < 0.05 || Math.abs(cos) > 0.985) return null;
        const names = r.pick([["Two forces", "N"], ["Two steps", "m"], ["Two velocities", "m/s"]] as const);
        return {
          question: `${names[0]} have the parts (${num(p)}, ${num(q)}) and (${num(u)}, ${num(w)}), east and north, in ${names[1]}. What is the cosine of the angle between them?`,
          right: { value: cos, why: `The dot product is ${num(p * u)} ${plus(q * w)} = ${num(dot)}, and the lengths are ${A} and ${B}. So cos θ = ${num(dot)} / ${A * B} = ${num(cos)}.` },
          wrong: [
            no("stopped-early", dot, "That's the dot product. To get the cosine, divide it by the two lengths. A cosine is never more than 1.", `${num(p * u)} ${plus(q * w)} = ${num(dot)}`),
            no("lost-direction", (Math.abs(p * u) + Math.abs(q * w)) / (A * B), "The signs got lost along the way.", `(${Math.abs(p * u)} + ${Math.abs(q * w)}) / ${A * B} = ${num((Math.abs(p * u) + Math.abs(q * w)) / (A * B))}`),
            no("arrows-as-numbers", dot / (A + B), "You have to multiply the two lengths, not add them.", `${num(dot)} / (${A} + ${B}) = ${num(dot / (A + B))}`),
            no("only-one-part", (p * u) / (A * B), "You only used the east parts. The dot product needs the north parts too.", `${num(p * u)} / ${A * B} = ${num((p * u) / (A * B))}`),
          ],
          typed: { unit: "", hint: "You can find the dot product in two ways, from the parts and as A B cos θ. Set them equal." },
          solution: [`From the parts we get ${num(p)} × ${br(u)} + ${br(q)} × ${num(w)} = ${num(p * u)} ${plus(q * w)} = ${num(dot)}.`, `The lengths are √(${a}² + ${b}²) = ${A} and √(${c}² + ${d}²) = ${B}.`, `The dot product is also ${A} × ${B} × cos θ. So cos θ = ${num(dot)} / ${A * B} = ${num(cos)}.`],
          sense: cos < 0 ? "It's below zero, so the angle is wider than a right angle. The two point more against each other than along." : cos > 0.8 ? "It's close to 1, so the two point in nearly the same direction." : "It's between 0 and 1, so the angle is smaller than a right angle.",
          proof: () => Math.cos(Math.atan2(q, p) - Math.atan2(w, u)),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const a = r.not(-9, 9, [0]), b = r.not(-9, 9, [0]), c = r.not(-9, 9, [0]), d = (-a * c) / b, [story, unit, ask, asked] = r.pick([
          ["On a hiker's map, the steepest way up a slope runs along the arrow", "m", "A level path crosses the slope at a right angle to this arrow. You follow it until you're", "your step"],
          ["A force on a skater has the parts", "N", "The skater moves in such a way that this force does no work, and ends up", "the skater's step"],
          ["The wind has the parts", "m/s", "A boat sails exactly at a right angle to the wind. Along east and west its velocity is", "the boat's velocity"],
          ["One wall of a house runs along the arrow", "m", "The next wall starts at its end, at a right angle to it, and takes you", "the next wall"],
        ] as const), u2 = unit === "N" ? "m" : unit;
        if (Math.abs(d) < 0.3 || Math.abs(d) > (unit === "m/s" ? 12 : 30) || !neat(d, 1)) return null;
        return {
          question: `${story} (${num(a)}, ${num(b)}) in ${unit}, east and north. ${ask} ${Math.abs(c)} ${u2} to the ${c < 0 ? "west" : "east"}. What is the north part of ${asked}, with its sign?`,
          right: { value: d, why: `At a right angle the dot product is zero, so ${num(a)} × ${br(c)} + ${br(b)} × y = 0. That gives y = ${num(-a * c)} / ${br(b)} = ${num(d)} ${u2}.` },
          wrong: [
            no("lost-direction", -d, "The size is right. But the two products have to cancel, so they need opposite signs.", `${num(a * c)} / ${br(b)} = ${num(-d)}`),
            no("wrong-share", (-b * c) / a, "East goes with east, and north with north. You matched them the other way.", `y = −${br(b)} × ${br(c)} / ${br(a)} = ${num((-b * c) / a)}`),
            no("stopped-early", -a * c, `That's what the two north parts have to give when you multiply them. Now divide it by ${br(b)}.`, `${num(-a * c)}`),
          ],
          typed: { unit: u2, hint: "When two arrows are at a right angle, their dot product is zero." },
          solution: ["At a right angle the cosine is zero, so the dot product is zero.", `With the matching parts that means ${num(a)} × ${br(c)} + ${br(b)} × y = 0.`, `So ${br(b)} × y = ${num(-a * c)}, and y = ${num(d)} ${u2}.`],
          sense: `You can check it: ${num(a * c)} ${plus(b * d)} = 0.`,
          proof: () => { const [x, y] = turnMap(a, b, -Math.PI / 2); return (y * c) / x; },
        };
      }
      if (kind === 1) {
        const p = r.int(4, 15), q = r.int(4, 15), S = r.int(Math.abs(p - q) + 1, p + q - 1), dot = (S * S - p * p - q * q) / 2, [names, unit, squared] = r.pick([["Two ropes pull on a post with", "N", "N²"], ["Two steps have lengths of", "m", "m²"], ["Two winds would carry a balloon along at", "m/s", "m²/s²"]] as const);
        if (Math.abs(dot) < 2) return null;
        return {
          question: `${names} ${p} ${unit} and ${q} ${unit}. Added as arrows, they make an arrow of length ${S} ${unit}. What is their dot product?`,
          right: { value: dot, why: `The length of the sum squared is A² + B² + 2 A · B. So ${S * S} = ${p * p} + ${q * q} + 2 A · B, and A · B = ${num(dot)}.` },
          wrong: [
            no("arrows-as-numbers", p * q, "You can only multiply the two lengths when the arrows point the same way, and then the sum would be as long as both together.", `${p} × ${q} = ${p * q}`),
            no("stopped-early", 2 * dot, "That's twice the dot product. When you square a sum, the mixed piece comes in twice.", `${S * S} − ${p * p} − ${q * q} = ${num(2 * dot)}`),
            no("lost-direction", -dot, "The size is right, but look at the sign. What's left when you subtract both squares from the square of the sum?", `(${p * p} + ${q * q} − ${S * S}) / 2 = ${num(-dot)}`),
          ],
          typed: { unit: squared, hint: "Dot the sum with itself: (A + B) · (A + B) = A · A + B · B + 2 A · B." },
          solution: ["If you dot the sum with itself, you get its length squared.", `Multiply it out: (A + B) · (A + B) = A · A + B · B + 2 A · B.`, `Put in the lengths: ${S * S} = ${p * p} + ${q * q} + 2 A · B.`, `So 2 A · B = ${num(2 * dot)}, and A · B = ${num(dot)}.`],
          sense: `At a right angle the sum would be √(${p}² + ${q}²) = ${num(Math.hypot(p, q))} ${unit} long. It's ${dot > 0 ? "longer than that, so the two point partly the same way, and the dot product should be positive" : "shorter than that, so the two point partly against each other, and the dot product should be negative"}.`,
          proof: () => { const t = solve((o) => S - lengthOf(p + q * Math.cos(o), q * Math.sin(o)), 0, Math.PI); return p * q * Math.cos(t); },
        };
      }
      const m = r.pick([0.5, 1, 2, 3, 4, 60, 80]), big = m > 20, [vx, vy] = big ? [r.int(1, 6), r.int(1, 6)] : [r.int(2, 12), r.int(-9, 9)], u = big ? r.pick([1, 2, 3, 4]) : r.pick([2, 3, 4, 5, 6, 8, 10]), way = r.pick([1, 1, -1]), U = u * way, ground = (m * (vx * vx + vy * vy)) / 2, seen = (m * ((vx - U) ** 2 + vy * vy)) / 2, thing = big ? "skater" : "ball", plain = Math.hypot(vx, vy) - u, own = (m * u * u) / 2;
      if (vy === 0 || seen < 1) return null;
      const [S] = fit([plain], [(x) => (m * x * x) / 2, (m * plain * plain) / 2]);
      if (num((m * Number(S.replace("−", "-")) ** 2) / 2) !== num((m * plain * plain) / 2)) return null;
      return {
        question: `${cm(thing)} with a mass of ${m} kg has the velocity (${vx}, ${num(vy)}) m/s, east and north. How much kinetic energy does the ${thing} have for someone on a train that goes ${way > 0 ? "east" : "west"} at ${u} m/s?`,
        right: { value: seen, why: `From the train the velocity is (${num(vx - U)}, ${num(vy)}). Dotted with itself that's ${num((vx - U) ** 2)} + ${num(vy * vy)} = ${num((vx - U) ** 2 + vy * vy)}, and ½ × ${m} × ${num((vx - U) ** 2 + vy * vy)} = ${num(seen)} J.` },
        wrong: [
          no("map-is-the-thing", ground, "That's the energy as seen from the ground. Someone on the train sees a different velocity.", `½ × ${m} × (${vx}² + ${Math.abs(vy)}²) = ${num(ground)} J`),
          no("arrows-as-numbers", (m * plain ** 2) / 2, "You subtracted one speed from the other like plain numbers. Velocities are arrows, so subtract them part by part.", `√(${vx}² + ${Math.abs(vy)}²) − ${u} = ${S}`, `½ × ${m} × ${plain < 0 ? `(${S})` : S}² = ${num((m * plain ** 2) / 2)} J`),
          ...(ground > own ? [no("arrows-as-numbers", ground - own, "You can't subtract energies like that. The mixed piece, u · (m v), is missing.", `${num(ground)} − ½ × ${m} × ${u}² = ${num(ground - own)} J`)] : []),
          no("lost-direction", (m * ((vx + U) ** 2 + vy * vy)) / 2, `You have to subtract the train's velocity, with its sign, and not add it.`, `${vx} ${plus(U)} = ${num(vx + U)}`, `½ × ${m} × (${num((vx + U) ** 2)} + ${num(vy * vy)}) = ${num((m * ((vx + U) ** 2 + vy * vy)) / 2)} J`),
        ],
        typed: { unit: "J", hint: "First find the velocity as seen from the train, part by part. Then use ½ m v · v." },
        solution: [
          `The train has the velocity (${num(U)}, 0). Seen from the train, the ${thing} has the velocity (${vx} − ${br(U)}, ${num(vy)}) = (${num(vx - U)}, ${num(vy)}).`,
          `v² is this arrow dotted with itself: ${num((vx - U) ** 2)} + ${num(vy * vy)} = ${num((vx - U) ** 2 + vy * vy)}.`,
          `So the energy is ½ × ${m} × ${num((vx - U) ** 2 + vy * vy)} = ${num(seen)} J.`,
          `The formula from the lesson gives the same: ½ m v² − u · (m v) + ½ m u² = ${num(ground)} ${plus(-U * m * vx)} + ${num((m * u * u) / 2)} = ${num(seen)} J.`,
        ],
        sense: `On the ground it's ${num(ground)} J, and both are right. Kinetic energy depends on who's looking. But everybody finds the same total before and after a crash, once you count the heat.`,
        proof: () => ground - U * m * vx + (m * u * u) / 2,
      };
    },
  },
];

export const coach: LessonCoach = {
  lesson: "vectors", mistakes, ideas,
  questions: {
    // Stand an hourglass up and the sand runs. Lay it on its side and the sand stops.
    d8rduu: {
      idea: "same-for-all", level: 1, options: [{ mistake: "up-is-special" }, null, { mistake: "left-something-behind" }],
      solution: ["Ask what makes the sand run. It's the Earth's pull, so the Earth is part of the experiment.", "You turned the glass but not the Earth. That's only one part of the experiment, so it's no wonder that something changed.", "For a fair test you'd have to turn the glass and the Earth together, and then the sand would run just as before."],
      sense: "People in Australia hold their hourglasses upside down compared with yours, and their sand runs too.",
    },
    // On Ana's map a walk is 7 m east and 24 m north.
    "1avtca0": {
      idea: "turned-map", level: 1,
      typed: [
        no("arrows-as-numbers", 16, "You kept the sum of the two numbers the same. It's the sum of their squares that doesn't change.", "7 + 24 = 31", "31 − 15 = 16 m"),
        no("stopped-early", 25, "25 m is the length of the whole walk. You still have to take out the first part, 15 m, using squares.", "√625 = 25 m"),
        no("stopped-early", 400, "That's the square of the number. You still have to take the root.", "625 − 225 = 400"),
        no("arrows-as-numbers", 10, "You subtracted 15 from the length. But the two parts and the length are the sides of a right triangle, so you have to use their squares.", "25 − 15 = 10 m"),
      ],
      solution: ["Turning the map doesn't change the walk, so both of them have to find the same length.", "Ana gets 7² + 24² = 49 + 576 = 625, so the walk is 25 m long.", "For Ben, 15² + y′² = 625, so y′² = 625 − 225 = 400.", "The root of 400 is 20, and the question says it's positive, so it's 20 m."],
      sense: "15, 20 and 25 make a right triangle, just like 7, 24 and 25. And no part is longer than the walk itself.",
    },
    // Which of these is a vector?
    "5sgr4x": {
      idea: "arrow-or-number", level: 1, options: [{ mistake: "speed-is-velocity" }, { mistake: "any-list" }, null],
      solution: ["For each one, ask whether you'd also have to say which way.", "The speedometer only shows how fast. The velocity arrow would need a direction too.", "Temperature, pressure and humidity are three numbers, but none of them points anywhere, and none of them changes when you turn the map.", "The wind does need a direction. \"20 km/h from the west\" tells you a size and which way."],
      sense: "That's why weather maps show the wind as little arrows and the temperature as a number.",
    },
    // You walk 5 m east, then 8 m north, then 1 m east.
    z5pz9n: {
      idea: "tip-to-tail", level: 1,
      typed: [
        no("arrows-as-numbers", 14, "That's how far you walked. In a straight line it's less, because you turned corners.", "5 + 8 + 1 = 14 m"),
        no("only-one-part", 9.434, "You left out the last meter to the east.", "√(5² + 8²) = √89 = 9.43 m"),
        no("stopped-early", 100, "That's the square of the distance. You still have to take the root.", "6² + 8² = 100"),
        no("only-one-part", 8, "That's only how far north you got. You're also 6 m to the east.", "Only the way north: 8 m"),
      ],
      solution: ["Combine the steps that go in the same direction, 5 + 1 = 6 m to the east. The order doesn't matter.", "To the north it's 8 m.", "East and north are at a right angle, so the distance is √(6² + 8²) = √100 = 10 m."],
      sense: "It's more than the 8 m to the north alone, and less than the 14 m you walked.",
    },
    // A ball hits a wall straight on at 5 m/s and bounces straight back at 5 m/s.
    juthwp: {
      idea: "change-of-arrow", level: 1, options: [{ mistake: "speed-is-velocity", work: ["5 − 5 = 0 m/s"] }, { mistake: "only-one-part", work: ["From 0 to 5: 5 m/s"] }, null],
      solution: ["Say that away from the wall is positive. Then the velocity is −5 m/s before and +5 m/s after.", "The change is new minus old, 5 − (−5) = 10 m/s, away from the wall.", "In other words, the wall first had to take away the 5 m/s toward it, and then give 5 m/s the other way."],
      sense: "So a bounce like this is twice as big a change as a stop. If the ball had stuck to the wall, the change would have been only 5 m/s.",
    },
    // A car goes around a bend at a steady 20 m/s. Is it accelerating?
    bw8y7f: {
      idea: "change-of-arrow", level: 2, options: [null, { mistake: "speed-is-velocity" }, { mistake: "speed-is-velocity" }],
      solution: ["Acceleration is any change of the velocity arrow, divided by the time.", "In the bend the arrow stays 20 m/s long, but it turns. So a second later it's a different arrow.", "The change points toward the inside of the bend. The road has to push the car that way, through the tires."],
      sense: "On ice the road can't push sideways. Then the arrow doesn't turn, and the car goes straight on.",
    },
    // A car goes at 20 m/s around a bend of radius 100 m, and at the same time it brakes at 3 m/s².
    onomai: {
      idea: "turning", level: 2,
      typed: [
        no("only-one-part", 3, "That's only the braking. The bend itself takes an acceleration too.", "Only along the path: 3 m/s²"),
        no("only-one-part", 4, "That's only the part across the path, for the bend. You still have to include the braking.", "20² / 100 = 4 m/s²"),
        no("arrows-as-numbers", 7, "The two parts are at a right angle, so you can't just add them. Use Pythagoras.", "4 + 3 = 7 m/s²"),
        no("stopped-early", 25, "That's the square of the acceleration. You still have to take the root.", "4² + 3² = 25"),
      ],
      solution: ["Across the path, toward the inside, it's v² / R = 20² / 100 = 4 m/s².", "Along the path, backward, it's 3 m/s².", "The two are at a right angle, so the total is √(4² + 3²) = √25 = 5 m/s²."],
      sense: "On a dry road tires can hold 7 or 8 m/s². On a wet one, 5 may already be too much.",
    },
    // A force has parts 3 N east and 4 N north. It acts on a sled that moves 10 m east and 5 m south.
    l79y87: {
      idea: "dot-product", level: 1,
      typed: [
        no("lost-direction", 50, "South is negative north, so the push to the north works against this part of the motion.", "3 × 10 + 4 × 5 = 50 J"),
        no("arrows-as-numbers", 55.9, "You multiplied the two lengths. That only works when the force and the step point the same way.", "√(3² + 4²) = 5 and √(10² + 5²) = 11.18", "5 × 11.18 = 55.9 J"),
        no("only-one-part", 30, "That's only the part along east. The north part of the force takes some of it away again.", "3 × 10 = 30 J"),
        no("wrong-share", 25, "You multiplied east by north. Only matching parts go together.", "4 × 10 − 3 × 5 = 25 J"),
      ],
      solution: ["Start with the signs. The force is (3, 4) and the step is (10, −5), because south is negative north.", "East times east is 3 × 10 = 30, and north times north is 4 × (−5) = −20.", "Together that's 30 − 20 = 10 J."],
      sense: "It's small, because the force and the step are nearly at a right angle. The most it could have been is 5 × 11.2 = 56 J.",
    },
    // Here are three made-up laws. Which one could hold for everybody, whichever way they face?
    "1mtov1v": {
      idea: "arrow-or-number", level: 2, options: [{ mistake: "one-part-law" }, null, { mistake: "one-part-law" }],
      solution: ["Turn the map in your mind, and look at both sides of each law.", "If the east part of a force equals the temperature, the left side changes and the right side doesn't, so it can't stay true.", "If the energy equals east part times east part, it's the same energy for everybody, but the product changes with the map. That can't stay true either.", "If the force equals a number times the velocity, there's an arrow on each side and they turn together. So if it holds on one map, it holds on all of them."],
      sense: "It still may not be true, but it's the only one of the three that has a chance.",
    },
  },
};
