/** Vectors: arrows, their parts, and laws that hold for people facing any way. */
import type { Random } from "../random";
import { type Case, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake, Value } from "../types";
import { capital, G_EARTH as g, num as short, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "left-something-behind", habit: "part", name: "Left a part of the machine behind",
    thinking: "You looked at the thing in front of you, and it behaved in a new way. So it seems that the place, the direction, the moving itself or mere chance made the difference. What is easy to miss is something large and quiet that acts on it all the time.",
    why: [
      "Take a pendulum clock to the Moon, and it runs at less than half its pace. The Moon has not got other laws. The Earth is a part of this clock, because its pull drives the pendulum, and the Earth stayed behind.",
      "Do it again and bring along everything that pulls, pushes, warms or lights the thing. Every time people have done that, it worked exactly as before.",
    ],
    fix: "Ask what else acts on the thing: the Earth, the air, magnets, the Sun. Move those in your mind as well, and then compare.",
    always: "If it works differently there, look for the part that did not come along.",
  },
  {
    id: "up-is-special", habit: "everyday", name: "Took up and down for something in space",
    thinking: "All your life things have fallen down and never sideways. So one direction seems to be built into the world itself.",
    why: [
      "People in Australia stand with their feet toward yours, and for them things fall down as well. So down is not one direction. It is just the way to the middle of the Earth.",
      "In a space station, water floats as a ball and a candle burns with a round flame. There nothing tells up from down.",
    ],
    fix: "Say \"toward the Earth\" instead of \"down\". Then you see that a thing is meant, and not a direction in empty space.",
    always: "Down means toward the Earth. Empty space has no down.",
  },
  {
    id: "map-is-the-thing", habit: "viewpoint", name: "Took the numbers for the thing",
    thinking: "The numbers are what you work with, so they feel like the thing itself. Then a part should keep its value, or two people with different numbers cannot both be right.",
    why: [
      "Lay a pencil on squared paper and count: 4 squares across and 3 up. Now turn the paper under the pencil. The count changes, and nobody touched the pencil.",
      "What stays is what belongs to the pencil alone: it is still 5 squares long. The parts belong to the pencil and the paper together.",
    ],
    fix: "Ask whether a number needs a map. Parts do. Lengths, angles between two arrows and dot products do not.",
    always: "Turn the paper in your mind. What changes belongs to the map.",
  },
  {
    id: "place-and-direction", habit: "viewpoint", name: "Mixed up another place and another direction",
    thinking: "Every map has a starting point and a way to face, and the two always come along together. So it is easy to take one for the other, or to think of the turn and forget that somebody also stands elsewhere.",
    why: [
      "A lamppost in an empty square makes one place special. Walk around it, and it looks the same from every side. A steady wind over a plain makes one direction special. Walk about as you like, and it is the same everywhere.",
      "On a map it is just as clear. Turn on the spot, and the arrow from you to a tree keeps its length. Take a few steps to the side, and that arrow becomes another one, even if you face as before.",
    ],
    fix: "Ask two questions, one after the other. Is it about where something is, or about which way it points? A step changes the first, a turn the second.",
    always: "Two questions: from where, and facing which way?",
  },
  {
    id: "arrows-as-numbers", habit: "adding", name: "Treated arrows like plain numbers",
    thinking: "You took the sizes and put them together as you would with prices. When two arrows point exactly the same way that is right, so it often works.",
    why: [
      "Walk 3 m forward and 3 m back. You have walked 6 m, and you are where you began. So 3 and 3 made 0 this time.",
      "Two people pull a cart with 30 N each. Side by side they make 60 N. At a right angle it is 42 N, and against each other nothing at all. The sizes alone do not tell you which.",
    ],
    fix: "Before you put two arrows together, look at the angle between them. Work with their parts, each direction by itself.",
    always: "With arrows, ask for the angle before you add or multiply.",
  },
  {
    id: "speed-is-velocity", habit: "names", name: "Took the speed for the velocity",
    thinking: "In daily talk the two words mean the same. The needle on the speedometer stands still, so it seems that nothing about the motion is changing.",
    why: [
      "Sit in a car that takes a sharp bend at a steady 50 km/h, and close your eyes. You feel at once that something is changing, though the needle does not move.",
      "Or think of a head-on bounce. A ball comes at 5 m/s and leaves at 5 m/s. If nothing had changed, it would still be flying toward the wall.",
    ],
    fix: "Speed is only the length of the velocity arrow. Ask two questions: has the length changed, and has the direction changed?",
    always: "Velocity has a direction. A turned arrow is a changed arrow.",
  },
  {
    id: "only-one-part", habit: "part", name: "Counted only one part",
    thinking: "One of the numbers stands out, and it carries most of the answer. The other one points elsewhere, so it seems to have nothing to do with it, or it has slipped your mind.",
    why: [
      "To cross a rectangular field from corner to corner, you need its length and its width. With the length alone you would end up at the fence.",
      "Every arrow on a flat map has two parts. Drop one, and you describe another arrow, a shorter one that points elsewhere.",
    ],
    fix: "Make a small table with one column for each direction. An empty place in it asks to be filled.",
    always: "One column for each direction, and none of them left empty.",
  },
  {
    id: "lost-direction", habit: "direction", name: "Lost which way it points",
    thinking: "The sizes are right, and one of them went in with the wrong sign. In a text \"5 m south\" looks like \"5 m\", and the little word at the end is easily overlooked.",
    why: [
      "Take an elevator up 5 floors and then down 2. If you count both as plus, you are on the 7th floor. Look out of the window.",
      "South is minus north, and west is minus east. The minus is the whole message of these words. Leave it out, and the arrow points the opposite way.",
    ],
    fix: "Choose east and north as plus. Then write a sign in front of every number before you calculate anything.",
    always: "West and south get a minus, before anything else is done.",
  },
  {
    id: "wrong-share", habit: "reading", name: "Put a number with the wrong direction",
    thinking: "You had the right numbers, and two of them changed places. Cosine and sine look alike, and so do an east part and a north part when they stand side by side.",
    why: [
      "For cosine and sine there is a test. With no turn at all the angle is 0, the cosine is 1 and the sine is 0. Then x′ must be x, and that works only if x goes with the cosine.",
      "For parts, think of a train on its rails. Push it from the side with all your strength, and it does not roll a bit faster. A push to the north gives nothing to a motion to the east.",
    ],
    fix: "Ask of every number which direction it belongs to. The side next to the angle takes the cosine, the side across from it the sine. East goes with east, and north with north.",
    always: "Ask of every number: which direction does it belong to?",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "The number you found is right, and it is needed on the way. It took some work, and so it feels like the end.",
    why: [
      "With 6 m and 8 m you get 36 + 64 = 100. But a walk of 6 m and 8 m cannot take you 100 m away. The size tells that a root is still missing.",
      "The unit tells it too. Square meters are no distance, and meters per second are no acceleration.",
    ],
    fix: "Say what your number is, with its unit. Then compare it with what the question wants.",
    always: "Name your number and its unit before you answer.",
  },
  {
    id: "any-list", habit: "names", name: "Went by how many numbers there are",
    thinking: "On paper you see only numbers: two or three for an arrow, one for a scalar. So it seems natural to go by the numbers themselves, and to take any quantity or list for an arrow, or any single number for a scalar.",
    why: [
      "Your age, your height and your shoe size are three numbers. In which direction would that arrow point? And what would happen to your age if you turned the map?",
      "The parts of a real arrow mix when the map turns, and the length stays the same. That is a strict test, and a mere list does not pass it.",
    ],
    fix: "Turn the map in your mind. If the numbers mix the way the parts of a step do, it is a vector. If a single number stays exactly the same, it is a scalar.",
    always: "Not three numbers make a vector, but how they change with the map.",
  },
  {
    id: "one-part-law", habit: "viewpoint", name: "Built a law on one part alone",
    thinking: "A force is written with numbers, its east part is a number, and so is a temperature or an energy. There are numbers on both sides, so nothing seems to speak against setting them equal.",
    why: [
      "Turn the map by a quarter turn. The east part of a push may go from 5 to 0. The temperature of the soup does not care. If the two were equal before, they are not equal now.",
      "Nature does not know which way your map lies. A law that is true only for people facing one way is no law of nature. It is an accident of the map.",
    ],
    fix: "Look at both sides. Two arrows are fine, for they turn together. Two plain numbers that everybody agrees on are fine. A single part is neither.",
    always: "Arrow equals arrow, or number equals number. Never one part alone.",
  },
  {
    id: "turned-or-turning", habit: "change", name: "Turned or turning, moving or speeding up",
    thinking: "In daily talk these are nearly the same: turned and turning, moving and speeding up. So they look like one case, and it seems that either all of it makes a difference or none of it does.",
    why: [
      "Close your eyes on an office chair. If somebody has turned it before you sat down, you cannot tell. If it is spinning, you feel it at once, and your arms want to fly outward.",
      "In a train the tea lies flat in the cup, at rest and at a steady 200 km/h alike. When the train pulls out or takes a bend, the tea climbs up one side. What shows is acceleration, and to go around in a circle is one.",
    ],
    fix: "Ask whether the velocity is changing right now. Facing another way, or moving steadily in a straight line: no difference. Still turning or speeding up: a difference.",
    always: "Turned is not turning, and moving is not speeding up. Only acceleration shows.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Let it grow evenly with the speed",
    thinking: "Twice as fast, so twice as much. Most things in daily life grow evenly like that. So the square of the speed is easily overlooked, or undone as if it were a plain factor of two.",
    why: [
      "Take the same bend twice as fast. The velocity arrow is twice as long, and you also get through the bend in half the time. So twice the change has to happen in half the time. That is four times as much.",
      "Drivers know it from experience: a bend that is pleasant at 50 km/h throws you off the road at 100.",
    ],
    fix: "In v² / R the speed counts twice: once for the length of the arrow and once for how fast it swings around.",
    always: "In a bend, double the speed means four times the acceleration.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the formula over",
    thinking: "You had the right numbers and put one of them on the wrong side of the line. Upside down, a formula looks just as respectable.",
    why: [
      "Make one number huge. An enormous radius means a bend that is nearly straight, and there you feel nothing. So R has to stand below the line.",
      "In the same way, the same change of velocity in a longer time must mean a smaller acceleration. So the time stands below the line too.",
    ],
    fix: "Before you trust a formula, ask in words: more of this gives more, or less, of that?",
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
        ["A pendulum clock", "laid flat on its back", "it stops", "pulls the pendulum"],
        ["A plant in a pot", "laid on its side", "after some days its stem has bent toward the ceiling", "tells the plant where down is"],
        ["A burning candle", "held sideways", "its flame still points to the ceiling", "makes warm air rise"],
        ["A glass of water", "turned upside down", "it empties itself", "pulls the water"],
        ["A set of kitchen scales with a bag of flour on it", "tipped on its side", "it shows nothing any more", "presses the flour onto the plate"],
      ] as const);
      return {
        question: `${thing} is ${turned}, and ${happens}. Does this show that empty space has a special direction?`,
        right: ["No, because the Earth was not turned along with it", `The Earth ${part}, so it belongs to the experiment. Turn both together, and nothing changes.`],
        wrong: [["Yes, up and down are special everywhere", "Only near a planet. Far out in space nothing tells one direction from another.", "up-is-special"], ["No, it was only disturbed a little by the turning", "Give it all the time in the world, and it stays like that. There is a real cause, large and easy to forget: the Earth.", "left-something-behind"]],
        solution: ["Ask what else acts on the thing. Here it is the pull of the Earth.", "Only one part of the experiment was turned. The Earth stayed as it was. So it is no wonder that something changed."],
        sense: "For a fair test you would have to turn the whole Earth as well. Or go where there is no Earth.",
        because: "Somebody on the other side of the Earth does the same with everything upside down compared with us, and finds the same result.",
      };
    },
    (r) => {
      const [one, two] = r.some(PEOPLE, 2), far = r.pick([20, 50, 80, 120, 200]);
      return {
        question: `${one} and ${two} measure along the same street, each from their own front door. The doors are ${far} m apart. Two cars are parked in the street. On what do the two agree?`,
        right: ["On how far apart the two cars are", `Each place gets another number, but the ${far} m between the doors are in both places and drop out of the difference.`],
        wrong: [["On where each of the cars is", `One of them counts from a door that is ${far} m farther along, so all the places get other numbers.`, "map-is-the-thing"], ["On nothing, because all their numbers are different", "The numbers for the places are different. But a distance from one car to the other does not need any door.", "map-is-the-thing"]],
        solution: [`If one car is at x for ${one}, it is at x − ${far} for ${two}, or at x + ${far}. The same holds for the other car.`, `Take the difference of the two places, and the ${far} cancels. So the distance between the cars is the same for both.`],
        sense: "It is like two calendars that begin in different years. They disagree about the date, but not about how old you are.",
        because: "Lay a tape measure from one car to the other. It gives one number, and it does not ask anybody where they live.",
      };
    },
    (r) => {
      const [thing, cause] = r.pick([["A compass needle always swings to the north, however you turn the case", "the Earth is a large magnet"], ["The dishes for satellite television on all the roofs of a street point the same way", "the satellite stands in that direction"], ["Sunflowers in a field nearly all face east", "the Sun rises there"], ["The weather vanes on all the roofs point the same way today", "the wind blows from that side"]] as const);
      return {
        question: `${thing}. Is this a special direction of space itself?`,
        right: [`No, it comes from a thing: ${cause}`, "Take that thing away, or move it, and the special direction goes with it."],
        wrong: [["No, it is only by chance that they all agree", "They do it every time, so there is a cause. But the cause is a thing, and not space itself.", "left-something-behind"], ["Yes, just as down is a special direction", "Down is of the same kind: it is the direction to a thing, the Earth. Space itself has neither.", "up-is-special"]],
        solution: ["Look for something that acts here.", `There it is: ${cause}. The direction belongs to this thing and not to empty space.`],
        sense: "A direction that can be taken away by moving a thing is not built into space.",
        because: "In a place far away from all these things nothing of the kind is seen, and every direction is as good as every other.",
      };
    },
  ],
  2: [
    (r) => {
      const [event, forgot, place] = r.pick([
        ["A pendulum clock keeps perfect time by the sea. Up on a high mountain it loses a few minutes every week", "the Earth pulls a little more weakly up there", "mountain"],
        ["Water for tea boils at 100 °C by the sea. In the high mountains it boils at 85 °C", "less air presses on the water up there", "mountain"],
        ["A ball dropped from 2 m lands after 0.64 seconds here. On the Moon it takes 1.57 seconds", "the Moon pulls more weakly than the Earth", "Moon"],
        ["A spring scale shows 6 kg for a bowling ball here, and 1 kg for the same ball on the Moon", "the spring feels the pull of the Moon instead of that of the Earth", "Moon"],
      ] as const);
      return {
        question: `${event}. Do other laws hold there?`,
        right: [`No, one part of the experiment is different: ${forgot}`, "Put the same surroundings around it as at home, and it works as at home."],
        wrong: [["Yes, the laws depend a little on the place", "Everything that people have tested so far says no. Each time there was something else that had changed.", "left-something-behind"], ["No, the instrument was damaged on the way", "Bring it back, and it works as before. The difference is real and has another cause.", "left-something-behind"]],
        solution: ["Compare the two experiments and ask what is not the same.", `Here it is this: ${forgot}.`, "The law is the same at both places. Other values went into it, so another value came out."],
        sense: `With the right number for the ${place === "Moon" ? "pull" : "surroundings"} the same formula gives both results.`,
        because: "If the laws themselves changed from place to place, no single formula could describe both. But one formula does.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), room = r.pick(["a closed cabin", "a closed box as large as a room", "a space station without windows"]);
      return {
        question: `${who} sits in ${room}. Overnight it was turned by 90°, and since then it has stood still. In another test it keeps turning evenly, without a stop. In which case can ${who} find out without looking outside?`,
        right: ["Only while it is turning", "Every part of the room then moves in a circle, and that is an acceleration. It can be felt and measured."],
        wrong: [["In both cases", "After a turn that is over, everything inside works as before. Nothing is left that could be measured.", "turned-or-turning"], ["In neither case, because no direction is special", "No direction is special, that is right. But to keep turning is not a direction. It is a motion with acceleration.", "turned-or-turning"]],
        solution: ["Once it stands still again, all the things in the room have been turned together. The laws do not care, so no experiment shows it.", "While it turns, a ball on the floor rolls outward, and a pendulum changes its line of swing.", "So only the turning itself can be found out from inside."],
        sense: "In just this way a long pendulum in Paris showed in 1851 that the Earth is turning.",
        because: `Think of a cup of tea on the table. After the turn its surface is flat as ever. While the room keeps turning, the tea climbs up the outer side.`,
      };
    },
    (r) => {
      const [one, two] = r.some(PEOPLE, 2), b = r.pick([20, 40, 50, 80, 100]), v = r.pick([2, 3, 4, 5]), t = r.pick([2, 4, 5, 10]), x1 = b + r.pick([10, 15, 20, 30]), x2 = x1 + v * t;
      return {
        question: `${one} and ${two} measure how a cart rolls along their street, each from their own front door. ${two}'s door is ${b} m farther on. For ${one} the cart goes from ${x1} m to ${x2} m in ${t} seconds. What velocity does ${two} find?`,
        right: [`The same, ${v} m/s`, `Both of ${two}'s places are smaller by ${b} m. So the change is the same ${v * t} m, in the same ${t} seconds.`],
        wrong: [[`Less than ${v} m/s, because all of ${two}'s numbers are smaller`, "The places are smaller numbers. But a velocity is made from a change of place, and in a change the doors drop out.", "map-is-the-thing"], ["That depends on whose door is the real starting point", "Space comes without a zero mark. One door is as good as the other, and no experiment prefers one of them.", "map-is-the-thing"]],
        solution: [`For ${two} the cart goes from ${x1} − ${b} = ${x1 - b} m to ${x2} − ${b} = ${x2 - b} m.`, `That is a change of ${x2 - b} − ${x1 - b} = ${v * t} m. For ${one} it is ${x2} − ${x1} = ${v * t} m as well.`, `In ${t} seconds that makes ${v * t} / ${t} = ${v} m/s for both.`],
        sense: "If they agree on every velocity, they agree on every change of velocity too, and so on F = m a.",
        because: "Somebody who rides on the cart feels one and the same air streaming by, whoever is measuring from whatever door.",
      };
    },
    (r) => {
      const [first, second] = r.pick([["two planets", "the first planet"], ["two electric charges", "the first charge"], ["two stars", "the first star"], ["two ends of a stretched rubber band", "the first end"]] as const);
      return {
        question: `You look for a law for the force between ${first}. Which one could hold for everybody, whichever door they measure from?`,
        right: ["The force depends on the distance from the one to the other", "That distance is the same for everybody, because the choice of the starting point drops out of a difference."],
        wrong: [[`The force depends on how far ${second} is from your door`, "Then the neighbor would have to find another force, though both watch the same thing.", "map-is-the-thing"], ["The force depends on the sum of their two places", "In a sum the starting point does not drop out. It counts twice. So everybody would get another force.", "map-is-the-thing"]],
        solution: ["Move the starting point by a distance b. Every place then changes by the same b.", "In a difference of two places b cancels. In a single place it stays, and in a sum it is there twice.", "So only the difference, the distance between the two, may stand in the law."],
        sense: "All the known forces are like that. None of them asks how far away you live.",
        because: "The two things themselves cannot know where your door is, so the force between them cannot depend on it.",
      };
    },
  ],
  3: [
    (r) => {
      const [claim, kind, other] = r.pick([
        ["Far away from everything, freely floating bodies slowly begin to move toward one certain direction, always the same", "direction", "place"],
        ["In a perfect vacuum light goes a little faster to one side than to the other, all year long", "direction", "place"],
        ["All atomic clocks run a little faster near one certain empty spot in space, though nothing at all is there", "place", "direction"],
        ["Two charges attract each other a little less in one certain empty corner of space, and nothing else is there", "place", "direction"],
      ] as const);
      return {
        question: `Someone claims: "${claim}." Suppose that it were confirmed and that no hidden thing were found behind it. What would it mean?`,
        right: [`That space has a special ${kind}`, `The laws would then have to mention this ${kind}, and people could find it without any landmark.`],
        wrong: [[`That space has a special ${other}`, kind === "direction" ? "It would be the same everywhere, so no place is special. What is special is the way it points." : "Around this spot it would be the same on all sides, so no direction is special. What is special is the spot.", "place-and-direction"], ["Nothing, because which way the axes point and where they begin is always our own choice", `Our choice of a map cannot move bodies or clocks. This would be a real effect that everybody finds, whatever map they use.`, "map-is-the-thing"]],
        solution: ["First look for something that acts. The claim says that there is nothing.", `Then the effect must belong to space itself. It singles out one ${kind}.`, `So the laws would not be the same for every ${kind}. That would be a great discovery.`],
        sense: "People do search for such things, with extreme precision. So far they have found nothing.",
        because: `Without such an effect two sealed laboratories ${kind === "direction" ? "facing different ways" : "at different places"} could never tell each other apart. With it they could.`,
      };
    },
    (r) => {
      const steady = r.chance(0.5), [one, two] = r.some(PEOPLE, 2), v = r.pick([10, 15, 20, 25]);
      return {
        question: `${one} stands beside a road and measures how a ball flies. ${two} measures the same ball from a car, always counting from the car. The car ${steady ? `drives straight on at a steady ${v} m/s` : `speeds up all the time, by 2 m/s every second`}. On what do the two agree?`,
        right: steady ? ["On the ball's acceleration, but not on its velocity", `The ${v} m/s of the car are in every velocity and drop out of every change.`] : ["Neither on the ball's velocity nor on its acceleration", "The velocity of the car changes, so its own acceleration is in all the numbers measured from it."],
        wrong: steady
          ? [["On both, because it is the same ball", `The ball is the same, but ${two} takes the ${v} m/s of the car away from every velocity.`, "map-is-the-thing"], ["On neither, because the car is moving", "The velocities differ, but always by the same amount. So a change of velocity comes out the same for both.", "turned-or-turning"]]
          : [["On the ball's acceleration, but not on its velocity", "That is right for a car at a steady speed. This one is speeding up, and that adds to every change that is measured.", "turned-or-turning"], ["On both, because it is the same ball", "The ball is the same, but it is measured from a car that moves faster and faster.", "map-is-the-thing"]],
        solution: [
          `${two} counts from the car, so the place of the car is taken away from every place.`,
          `For the velocity that means: the velocity of the car is taken away. So the two do not agree on it.`,
          steady ? "But this is always the same amount. In a change of velocity it cancels, so both find the same acceleration." : "This amount grows by 2 m/s every second. So it does not cancel, and the accelerations differ by 2 m/s².",
          steady ? "So for both F = m a holds, with the same forces." : `For ${two} things speed up with no force on them. F = m a does not hold in such a car as it stands.`,
        ],
        sense: steady ? "In a train that rolls smoothly you can play table tennis as at home." : "When a car speeds up, a bag slides off the back seat without anybody pushing it.",
        because: steady ? "An unchanging extra velocity is invisible to anything that measures only how velocities change." : "Even a tree at the roadside seems to speed up backward, as seen from such a car, though no force acts on it.",
      };
    },
    (r) => {
      const [who, other] = r.some(PEOPLE, 2), deg = r.pick([30, 45, 90, 120]);
      return {
        question: `${who} has shown that a certain formula fits all measurements. ${other} stands at the same spot but faces another way, turned by ${deg}°. ${other} measures everything again and puts these numbers into the same formula. When will it fit?`,
        right: ["When the formula has arrows on both sides, or numbers that do not depend on the map", "Then both sides change together, or not at all. If they are equal on one map, they are equal on every map."],
        wrong: [["Never, because all the numbers are different", "Both sides of the formula change. If they change in the same way, they stay equal.", "map-is-the-thing"], [`Only when ${other} first turns back by ${deg}°`, "That is not needed. A good law works with everybody's own numbers.", "map-is-the-thing"]],
        solution: [`${other} has other numbers for every part, because the map is turned.`, "In F = m a the parts of the force mix in some way. The parts of the acceleration mix in exactly the same way.", "So what was equal before the turn is equal after it.", "A formula that uses one part alone would fail."],
        sense: "That is why laws are written with arrows. Nobody then has to say which way to look.",
        because: `Otherwise ${other} could tell from the formula which way is the right one to face, and no experiment has ever shown such a way.`,
      };
    },
  ],
};

const ARROWS = ["The push of a hand against a door", "The step from your bed to the window", "The velocity of a bird", "The pull of the Earth on the Moon", "The wind at a weather station", "The acceleration of a car in a bend", "The change in velocity of a bouncing ball"] as const;
const SCALARS = [["The temperature of a soup", "It has a size, but it does not point anywhere."], ["The mass of a stone", "A stone has as much mass whichever way you look at it. There is no direction in it."], ["The number on a speedometer", "It says how fast, but not which way. It is only the length of the velocity arrow."], ["The energy of a rolling ball", "½ m v² does not ask which way the ball rolls."], ["The time that a flight takes", "Hours have no direction on a map."], ["The air pressure in a tire", "It pushes on every side alike, so the number itself does not point anywhere."]] as const;

const lawCases: Record<Level, (Case | ((r: Random) => Case))[]> = {
  1: [
    (r) => {
      const right = r.pick(ARROWS), others = r.some(SCALARS, 2);
      return {
        question: "Which of these is a vector?",
        right: [right, "It has a size and a direction, and its east and north parts mix like those of a step when the map is turned."],
        wrong: others.map(([text, why]): [string, string, string] => [text, why, text.includes("speedometer") ? "speed-is-velocity" : "any-list"]),
        solution: ["Ask of each one: which way does it point?", `${right} has an answer to that. The other two have none: one number says all there is to say about them.`],
        sense: "The test is to turn the map. The parts of a vector change. A plain number stays as it is.",
        because: "You could draw it as an arrow on the ground, and everybody would draw the same arrow, whatever map they have.",
      };
    },
    (r) => {
      const [scalar, why] = r.pick(SCALARS), others = r.some(ARROWS, 2);
      return {
        question: "Which of these is a plain number, a scalar, and no vector?",
        right: [scalar, why],
        wrong: others.map((text): [string, string, string] => [text, "This one points somewhere. \"How large?\" is only half of the answer here. \"Which way?\" is the other half.", "only-one-part"]),
        solution: ["Ask of each one: do I also have to say which way?", `For the other two I do. ${scalar} is complete with one number.`],
        sense: "Everybody agrees on a scalar, however they lay their map.",
        because: "Turn around once on the spot: its value does not change, and neither do you need new numbers to write it down.",
      };
    },
    (r) => {
      const list = r.pick([["The temperature, the pressure and the humidity of a room", "any of the three"], ["Your age, your height and your shoe size", "any of the three"], ["The amounts of red, green and blue light in a color", "any of the three"], ["The prices of bread, milk and eggs in a shop", "any of the three"]] as const);
      return {
        question: `${list[0]}: these are three numbers. Do they make a vector, as the three parts of a step do?`,
        right: ["No, because they do not change when the map is turned", "The parts of a step mix with each other when you turn. These three stay as they are."],
        wrong: [["Yes, every list of three numbers is a vector", "A list is not enough. The numbers must change in the right way when the map is turned.", "any-list"], ["No, because a vector has only two numbers", "On a flat map two are enough. In space there are three: east, north and up. The number of numbers is not the point.", "any-list"]],
        solution: ["Turn the map and see what happens to the three numbers.", `Nothing happens to ${list[1]}. The parts of an arrow would have changed. So this is only a list.`],
        sense: "The length of a step comes out of its three parts by Pythagoras. Here such a length would mean nothing.",
        because: "There is no direction in which it could point, and so there is nothing to draw.",
      };
    },
    (r) => {
      const n = r.pick([3, 5, 8, 20]), [a1, b1] = r.pick([["In your kitchen", "In a garden in Brazil"], ["In the cellar", "In the attic"], ["On a ship at sea", "On the Moon"]] as const);
      return {
        question: `${a1} somebody pushes a box to the east with ${n} N. ${b1} somebody pushes another box to the east with ${n} N. Take east as the same direction in both places. Are the two pushes the same vector?`,
        right: ["Yes, size and direction are equal", "A vector does not say where it is. You may slide it about, as long as you do not turn or stretch it."],
        wrong: [["No, because they act at different places", "The place is a separate fact. It can matter for what happens, but it is not part of the arrow.", "map-is-the-thing"], ["No, because they push different boxes", "What they push matters for the motion that follows. The arrow itself has only a size and a direction.", "map-is-the-thing"]],
        solution: ["A vector has two things in it: how large, and which way.", `Both are ${n} N, and both point east. So as vectors they are equal.`],
        sense: "What the push does may still differ. A light box moves off faster than a heavy one.",
        because: "On any map the two have the same parts, however the map is turned. There is no way to tell the arrows apart.",
      };
    },
  ],
  2: [
    (r) => {
      const good = r.pick([
        ["The force on a thing equals its mass times its acceleration", "An arrow stands on each side, and both turn together. The mass is a plain number that everybody agrees on."],
        ["The change of momentum equals the force times the time", "Both sides are arrows. The time only stretches one of them."],
        ["The drag of a slow drop in oil equals a fixed number times its velocity, pointing backward", "There is an arrow on each side. Whether it is true, experiments must say. But no map can rule it out."],
        ["The work equals the dot product of the force and the step", "The dot product is a plain number that everybody agrees on, and so is an energy."],
        ["The energy of movement is half the mass times the square of the length of the velocity arrow", "Lengths do not change with the map, so both sides are plain numbers for everybody."],
      ] as const);
      const bad = r.some([
        ["The north part of the wind equals the temperature", "Turn the map, and the north part changes. The temperature does not. It could be true for one way of facing at most.", "one-part-law"],
        ["The work equals the east part of the force times the east part of the step", "That is only one piece of the dot product. Someone facing another way would get another energy.", "one-part-law"],
        ["The energy of a ball grows with the east part of its velocity only", "Then a ball rolling north would have none. And which way is north would decide how much it hurts.", "one-part-law"],
        ["The force on a thing equals its temperature", "An arrow cannot equal a plain number. Which way should the temperature point?", "one-part-law"],
        ["The speed is the east part of the velocity plus the north part", "Turn the map along the velocity, and this sum changes. A speed does not.", "arrows-as-numbers"],
      ] as const, 2);
      return {
        question: "Here are three laws, some of them made up. Which one could hold for everybody, whichever way they face?",
        right: [good[0], good[1]],
        wrong: bad.map(([text, why, mistake]): [string, string, string] => [text, why, mistake]),
        solution: ["Turn the map in your mind and look at both sides of each law.", "Arrow equals arrow is fine, because both turn in the same way. Number equals number is fine, if everybody agrees on both numbers.", "A single part changes with the map, so it may not stand alone.", `Only this one passes: ${good[0].charAt(0).toLowerCase()}${good[0].slice(1)}.`],
        sense: "Passing this test does not make a law true. But a law that fails it can be thrown away without any experiment.",
        because: "Try a quarter turn, where east becomes north. Only a law of this kind reads the same afterward.",
      };
    },
    (r) => {
      const [one, two] = r.some(PEOPLE, 2), [thing, sign] = r.pick([["All the forces on a bridge", "the bridge stays at rest"], ["All the forces on a hanging lamp", "the lamp stays at rest"], ["All the momenta of the pieces after a burst", "the pieces as a whole go nowhere"], ["All the steps of a round walk", "the walk ends where it began"]] as const);
      return {
        question: `${one} adds up ${thing.replace(/^All/, "all")} and finds zero for each of the three parts. ${two} uses a map that is turned and tilted. What does ${two} find?`,
        right: ["Also zero for each part", "An arrow of length zero has only zeros on every map. Mixing zeros gives zeros."],
        wrong: [["Other numbers, since all the parts change with the map", "Parts do change, but these are mixtures of 0, 0 and 0. Nothing else can come out.", "map-is-the-thing"], ["Zero for the sum of the three parts only", "Not only the sum. Each part by itself is a mixture of zeros, so each one is zero.", "arrows-as-numbers"]],
        solution: [`Each part that ${two} finds is a mixture of the three parts of ${one}.`, "All three are zero, so every mixture of them is zero.", `Or think of the length: it is zero for ${one}, and both agree on lengths. Only the zero arrow has this length.`],
        sense: `It has to be so, because ${sign}, and that is a fact that needs no map.`,
        because: "An arrow without length is just a point, and a point looks the same from every side.",
      };
    },
    (r) => {
      const x = r.pick([3, 4, 6, 8]), y = x === 3 ? 4 : x === 4 ? 3 : x === 6 ? 8 : 6, L = Math.hypot(x, y), thing = r.pick(["force", "velocity", "step"]);
      return {
        question: `On one map a ${thing} has the parts ${x} and ${y}. On a turned map the same ${thing} has the parts ${L} and 0. What does that tell you?`,
        right: ["The second map lies along the arrow, and the arrow is the same", `Its length is ${L} both times: ${x}² + ${y}² = ${L * L}. Only the description has changed.`],
        wrong: [[`The ${thing} has become larger, because ${L} is more than ${Math.max(x, y)}`, "Compare lengths, not single parts. The length is the same on both maps.", "only-one-part"], ["One of the two maps must be wrong, because a part cannot vanish", "A part is zero whenever the arrow stands square to that direction. Nothing is lost by it.", "map-is-the-thing"]],
        solution: [`Work out the length on the first map: √(${x}² + ${y}²) = ${L}.`, `On the second map it is √(${L}² + 0²) = ${L}. The same.`, "The second number is zero, so the first direction of that map points exactly along the arrow."],
        sense: "This is a good trick: for every arrow there is a map on which it has only one part.",
        because: "Turn the paper under a pencil until the lines run along the pencil. The pencil has not moved.",
      };
    },
  ],
  3: [
    (r) => {
      const [one, two] = r.some(PEOPLE, 2), all = r.chance(0.5), [p, q] = r.pick([["The push of a motor", "the drag of the air, reversed"], ["The pull of the left rope", "the pull of the right rope"], ["The change of momentum of one ball", "the change of the other ball, reversed"]] as const);
      return {
        question: `${p} and ${q}: on ${one}'s map ${all ? "these two arrows have equal east parts, equal north parts and equal up parts" : "these two arrows have equal east parts, and nothing is known about the other parts"}. ${two}'s map is turned. Are the ${all ? "parts" : "first parts"} equal on it too?`,
        right: all ? ["Yes, all of them, though they are other numbers than before", "Equal in all parts means that it is one and the same arrow twice. Turning the map changes both in the same way."] : ["Not in general", `${two}'s first part mixes in the north parts, and these may differ.`],
        wrong: all
          ? [["No, because the parts are different on a turned map", "They are different from the old ones. But they are still equal to each other.", "map-is-the-thing"], ["Yes, and they have the same values as before", "They stay equal to each other, but the numbers themselves change.", "map-is-the-thing"]]
          : [["Yes, equal stays equal", "That holds for whole arrows. A single part of the new map contains some of the other parts as well.", "one-part-law"], ["Yes, if their lengths are not too different", "The lengths do not help. What counts are the other parts, and nothing is known about them.", "only-one-part"]],
        solution: all
          ? ["Two arrows with all parts equal have the same size and the same direction. So they are the same vector.", `${two} mixes the parts of each arrow in the same shares.`, "The same numbers, mixed in the same way, give the same results. So they are equal again, with new values."]
          : ["On the turned map the first part is a mixture: some of the east part and some of the north part.", "The east parts are equal, but the north parts may differ. So the mixtures may differ too.", "Try it with (3, 0) and (3, 4). The first parts are equal. After a quarter turn to the left they are 0 and 4."],
        sense: all ? "That is why an equation between arrows is worth so much. Prove it on one map, and it is proven on all." : "That is why a law must speak about the whole arrow and never about one part alone.",
        because: all ? "If two pencils lie exactly on top of each other, no turning of the paper can make them differ." : "Two sticks of different length can throw equally long shadows when the light comes from one side, and unequal ones when it comes from another.",
      };
    },
    (r) => {
      const [x, y, L] = r.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [9, 12, 15]] as const), [rule, before, after, name] = r.pick([
        ["the larger one of the two parts", Math.max(x, y), L, "larger part"],
        ["the sum of the two parts", x + y, L, "sum"],
        ["the product of the two parts", x * y, 0, "product"],
      ] as const);
      return {
        question: `Somebody wants to give every push on a flat table a "strength", and proposes: the strength is ${rule}, east and north. Is this a number on which everybody would agree?`,
        right: ["No, another map can give another value for the same push", `Here the parts ${x} and ${y} give ${before}. On a map that lies along the push the parts are ${L} and 0, and they give ${after}. One push would have two strengths.`],
        wrong: [["Yes, because it is made of the parts of a vector", "Not everything that is made of the parts is the same on all maps. Only special combinations are.", "one-part-law"], ["Yes, because it is a plain number without a direction", "It has no direction, but its value depends on the map. A real scalar must be the same for all.", "any-list"]],
        solution: ["Try it with one push and two maps. That is enough to see whether it fails.", `On the first map the parts are ${x} and ${y}. The ${name} is ${before}.`, `Turn the map along the push. Its length is √(${x}² + ${y}²) = ${L}, so the parts are ${L} and 0. Now the ${name} is ${after}.`, "Two maps, two values. So this number says something about the map, and not only about the push."],
        sense: "The square of one part plus the square of the other is such a special combination. Its root is the length.",
        because: "Two people on different sides of the table would write down different strengths for one and the same push.",
      };
    },
    (r) => {
      const [one, two] = r.some(PEOPLE, 2);
      return {
        question: `${one} and ${two} live in different houses and use different maps. A cart rolls from a lamppost to a tree. ${one} draws three arrows: one from home to the cart at the start, one from home to the cart at the end, and one from the lamppost to the tree. ${two} does the same. Which arrows are the same for both, as arrows on the ground?`,
        right: ["Only the one from the lamppost to the tree", "It does not begin at anybody's home. The other two depend on where the person lives."],
        wrong: [["All three, because arrows do not depend on the map", "Not on how the map is turned. But an arrow that begins at your home depends on where you live.", "place-and-direction"], ["None, because their numbers are all different", "The numbers differ, that is true. But lay the lamppost arrow on the ground, and both draw the same line.", "map-is-the-thing"]],
        solution: ["An arrow from home to the cart begins at home. Two homes make two different arrows.", "The arrow from the lamppost to the tree is the difference of two such arrows. The home drops out of it.", `So steps are true vectors. ${one} and ${two} only write this one down with different numbers.`],
        sense: "Velocities are made from steps, and forces go with the changes of velocities. So all of these are safe.",
        because: "The cart left a track in the grass, and it leads from the lamppost to the tree, whoever comes to look at it.",
      };
    },
  ],
};

const ideas: Idea[] = [
  {
    id: "same-for-all", name: "The laws have no address", concept: true,
    spot: "Something is moved, turned or watched from another place, and you are asked whether that makes a difference.",
    teach: [
      "You move to another town and turn the kitchen around. The toaster works as before. No instruction book says \"only for use facing north\". It sounds too simple to mention, but it is one of the deepest things we know: the laws of nature have no address and no front side.",
      "Now and then something does work differently in the new place. Then do not blame the laws. Look for the part that did not come along. A pendulum clock needs the Earth, a compass needs the Earth's magnetism, a sundial needs the Sun. Move that as well, and all is as before.",
      "To be turned is not the same as to be turning. On an office chair with your eyes closed you cannot tell which way you face. But you feel at once when it spins.",
      "For the formulas it means that only differences may stand in them, such as the distance from one thing to the other. The distance from my own front door may not. The things do not know where I live.",
    ],
    see: {
      demo: { module: "pendulum", params: { length: 1, mass: 1, angle: 10, gravity: 9.81 }, sliders: ["gravity", "length"] },
      guess: "One swing of this pendulum, there and back, takes 2.01 seconds. Now take the clock to the Moon: turn the gravity down to 1.62. How long will a swing take there? And has a law changed, or only one number in it?",
      saw: "On the Moon a swing takes 4.95 seconds, nearly two and a half times as long. The law is the same one. Only g is another number, because the Moon pulls instead of the Earth. Turn g back to 9.81, and the clock is right again.",
    },
    plan: [
      "List everything that acts on the thing, the Earth included.",
      "Ask what was really moved or turned, and what stayed behind.",
      "Is the motion over, or still going on? A steady straight motion counts as standing still. Turning and speeding up do not.",
      "For a formula: move the starting point, and see whether it drops out.",
    ],
    say: {
      ask: "On a mountain my grandmother's clock runs slow. So the laws of physics do depend on the place, don't they?",
      points: ["The clock needs the pull of the Earth to swing", "Up there the Earth pulls a little more weakly", "So a part of the experiment has changed, not the law", "With the right pull the same formula gives both results"],
      model: "The law is the same, but the clock is not alone. The Earth belongs to it, because its pull drives the pendulum. On the mountain you are farther from the middle of the Earth, so the pull is a bit weaker and the pendulum swings more slowly. Put the weaker pull into the same formula, and it tells you exactly how slow the clock will be.",
    },
    step: "Turn the whole lab around",
    make: fromCases(placeCases),
  },
  {
    id: "turned-map", name: "Other map, other numbers, same arrow",
    spot: "Two people describe the same arrow on maps that are turned against each other.",
    teach: [
      "Hold a ruler above a sheet of squared paper. It covers 4 squares across and 3 up. Now turn the paper under it. The two numbers change, all the time, and at one moment the ruler lies along a line of the paper and covers 5 across and 0 up. The ruler did nothing. It is 5 squares long at every moment.",
      "So for the same arrow the squares of the two parts always add up to the same number. If you know one part on the new map, the other one follows from Pythagoras.",
      "To get both new parts from the angle, take the arrow apart. Walk its east part first. Seen from the turned map, the share cos θ of it goes along the new first direction, and the share sin θ goes against the new second one. Then walk its north part: sin θ of it goes along the new first direction, and cos θ along the new second one.",
      "Collect what goes along the same direction. That is x′ = x cos θ + y sin θ and y′ = y cos θ − x sin θ. For θ = 0 the cosine is 1 and the sine is 0, and the old numbers come out. That is a quick way to check your memory.",
    ],
    see: {
      demo: { plot: "turnaxes" },
      guess: "Set the arrow to 3 m east and −2 m north, so 2 m south. Ben turns left by 90°. Which two numbers will he get? Look at the floor in your mind first. Then set the angle to 90°.",
      saw: "He gets −2 and −3. He now faces north, so the 2 m south lie behind him, and the 3 m east lie on his right. The length stays 3.61 m at every angle. Each number swings up and down, and they are never both zero.",
    },
    plan: [
      "Is only one part missing? Then use the length: the squares add up to the same number on both maps.",
      "With an angle given, use x′ = x cos θ + y sin θ and y′ = y cos θ − x sin θ, for a turn to the left.",
      "Put in the signs: west and south are minus.",
      "If the other person also stands elsewhere, first subtract the place, and then turn.",
      "Check the length at the end. It must not have changed.",
    ],
    say: {
      ask: "If two people get different numbers for the same force, which of them is right?",
      points: ["Both are right, each on their own map", "The parts depend on how the map lies", "The length of the arrow is the same for both", "With the angle between the maps you can change one set of numbers into the other"],
      model: "Both of them. The numbers say how much of the force goes along the lines of your map, and the two maps lie differently. The force itself is the same, and you can see it in the length, which comes out equal for both. If they know the angle between their maps, each of them can work out the numbers of the other.",
    },
    step: "Two people, two directions",
    before: { lesson: "newtons-laws", what: "how a push along a slanted line is split into two parts, and Pythagoras" },
    make: (r, level): Made | null => {
      const [one, two] = r.some(PEOPLE, 2);
      if (level === 1) {
        const pair = r.pick<readonly (readonly number[])[]>([[[7, 24], [15, 20]], [[3, 4], [0, 5]], [[14, 48], [30, 40]], [[16, 63], [25, 60]], [[16, 63], [33, 56]], [[25, 60], [39, 52]], [[33, 56], [39, 52]], [[13, 84], [36, 77]], [[40, 75], [51, 68]], [[36, 77], [40, 75]]]), k = r.pick([1, 1, 2, 0.1, 0.5]);
        const [first, second] = r.shuffle(pair), side = (p: readonly number[]) => (r.chance(0.5) ? [p[0], p[1]] : [p[1], p[0]]).map((n) => round(n * k, 5)), [x, y] = side(first), [p, q] = side(second), L2 = x * x + y * y;
        const [thing, unit, longest] = r.pick([["a walk", "m", 110], ["a force", "N", 110], ["a push on a boat", "N", 110], ["the wind", "m/s", 20], ["the velocity of a boat", "m/s", 13], ["a step from post to post on a building site", "m", 60], ["the momentum of a cart", "kg·m/s", 110]] as const);
        if (p === 0 || q === 0 || L2 > longest * longest) return null;
        return {
          question: `On ${one}'s map ${thing} has the parts ${num(x)} ${unit} east and ${num(y)} ${unit} north. ${two}'s map is turned. On it the first part is ${num(p)} ${unit}, and the second one is positive. How large is the second part?`,
          right: { value: q, why: `The length is the same on both maps: ${num(x)}² + ${num(y)}² = ${num(L2, 7)}. So the second part is √(${num(L2, 7)} − ${num(p * p, 7)}) = ${num(q)} ${unit}.` },
          wrong: [
            no("map-is-the-thing", y, `That is the second part on ${one}'s map. When the first one has changed, the second one has to change as well.`, `The second part stays ${num(y)}`),
            no("arrows-as-numbers", x + y - p, "You kept the sum of the two parts. What stays the same is the sum of their squares.", `${num(x)} + ${num(y)} = ${num(x + y)}`, `${num(x + y)} − ${num(p)} = ${num(x + y - p)}`),
            no("stopped-early", q * q, "That is the square of the second part. The root is still missing.", `${num(L2, 7)} − ${num(p * p, 7)} = ${num(q * q, 7)}`),
            no("stopped-early", Math.sqrt(L2), "That is the length of the whole arrow. The first part is still to be taken away, with squares.", `√${num(L2, 7)} = ${num(Math.sqrt(L2))}`),
          ].filter((w) => w.value > 0),
          typed: { unit, hint: "Turning the map does not change the length. Use Pythagoras on both maps." },
          solution: [`${one}'s numbers give the length: ${num(x)}² + ${num(y)}² = ${num(x * x, 7)} + ${num(y * y, 7)} = ${num(L2, 7)}.`, `${two} must find the same: ${num(p)}² + y′² = ${num(L2, 7)}, so y′² = ${num(L2, 7)} − ${num(p * p, 7)} = ${num(q * q, 7)}.`, `The root is ${num(q)} ${unit}.`],
          sense: `Both agree that the arrow is ${num(Math.sqrt(L2))} ${unit} long. Neither part can be longer than that.`,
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
          question: `${one} and ${two} stand at the same spot. For ${one} a ${thing} is ${at}. ${two} has turned to the left by an angle with the cosine ${C} and the sine ${S}. What is ${two}'s ${wantFirst ? "first number, x′" : "second number, y′"}, with its sign?`,
          right: { value, why: `${wantFirst ? "x′ = x cos θ + y sin θ" : "y′ = y cos θ − x sin θ"} = ${num(a)} × ${C} ${plus(sign * b)} × ${S} = ${num(value)} m.` },
          wrong: [
            no("lost-direction", a * c - sign * b * s, `The sign in the middle is the wrong way around. Turning to the left ${wantFirst ? "brings the first direction closer to north, so y counts as plus" : "moves east to the right-hand side, so x counts as minus"}.`, `${num(a * c)} ${plus(-sign * b * s)} = ${num(a * c - sign * b * s)}`),
            no("wrong-share", a * s + sign * b * c, "Cosine and sine changed places. Try the angle zero: then the old number must come out.", `${num(a)} × ${S} ${plus(sign * b)} × ${C} = ${num(a * s + sign * b * c)}`),
            no("only-one-part", a * c, `You used only ${wantFirst ? "x" : "y"}. The other part has a share along this direction as well.`, `${num(a)} × ${C} = ${num(a * c)}`),
            no("map-is-the-thing", a, `That is ${one}'s number. ${two} faces another way and gets another one.`, `${wantFirst ? "x′ = x" : "y′ = y"} = ${num(a)}`),
          ],
          typed: { unit: "m", hint: wantFirst ? "x′ = x cos θ + y sin θ. West and south are minus." : "y′ = y cos θ − x sin θ. West and south are minus." },
          solution: [
            `${one}'s numbers with their signs: x = ${num(x)} and y = ${num(y)}.`,
            wantFirst ? `The part x gives x cos θ = ${num(x)} × ${C} = ${num(x * c)} along ${two}'s first direction.` : `The part y gives y cos θ = ${num(y)} × ${C} = ${num(y * c)} along ${two}'s second direction.`,
            wantFirst ? `The part y gives y sin θ = ${num(y)} × ${S} = ${num(y * s)}.` : `The part x counts with a minus here, because east lies on the right-hand side of ${two}: −x sin θ = −${br(x)} × ${S} = ${num(-x * s)}.`,
            `Together: ${num(a * c)} ${plus(sign * b * s)} = ${num(value)} m.`,
          ],
          sense: `The whole distance is √(${Math.abs(x)}² + ${Math.abs(y)}²) = ${num(Math.hypot(x, y))} m, and no part can be larger. ${value < 0 ? `The minus means that it lies ${wantFirst ? `behind ${two}` : `on ${two}'s right`}.` : ""}`.trim(),
          proof: () => turnMap(x, y, angle)[wantFirst ? 0 : 1],
        };
      }
      if (r.chance(0.5)) {
        const bx = r.int(2, 9), by = r.int(2, 9), x = r.int(-6, 20), y = r.int(-6, 20), dx = x - bx, dy = y - by, wantFirst = r.chance(0.5), [X, Y] = [dx * c + dy * s, dy * c - dx * s], value = wantFirst ? X : Y;
        if (Math.abs(value) < 1 || dx === 0 || dy === 0 || x === 0 || y === 0) return null;
        const plain = wantFirst ? x * c + y * s : y * c - x * s, after = plain - (wantFirst ? bx : by), swap = wantFirst ? dx * s + dy * c : dy * s - dx * c;
        return {
          question: `${two} stands ${bx} m east and ${by} m north of ${one}, and has turned to the left by an angle with the cosine ${C} and the sine ${S}. For ${one} a ${thing} is at x = ${num(x)}, y = ${num(y)}, in meters. What is ${two}'s ${wantFirst ? "first number for it, x′" : "second number for it, y′"}?`,
          right: { value, why: `From ${two} it is ${num(dx)} east and ${num(dy)} north. Then turn: ${wantFirst ? `${num(dx)} × ${C} ${plus(dy)} × ${S}` : `${num(dy)} × ${C} ${plus(-dx)} × ${S}`} = ${num(value)} m.` },
          wrong: [
            no("place-and-direction", plain, `You turned the map, but you left out that ${two} stands somewhere else.`, wantFirst ? `${num(x)} × ${C} ${plus(y)} × ${S} = ${num(plain)}` : `${num(y)} × ${C} ${plus(-x)} × ${S} = ${num(plain)}`),
            no("place-and-direction", after, `You turned first and then took away ${wantFirst ? bx : by} m. But these meters are measured on ${one}'s map. Take them away before you turn.`, `Turned: ${num(plain)}`, `${num(plain)} − ${wantFirst ? bx : by} = ${num(after)}`),
            no("wrong-share", swap, "Cosine and sine changed places. Try the angle zero: then the number before the turn must come out.", wantFirst ? `${num(dx)} × ${S} ${plus(dy)} × ${C} = ${num(swap)}` : `${num(dy)} × ${S} ${plus(-dx)} × ${C} = ${num(swap)}`),
            no("stopped-early", wantFirst ? dx : dy, `That is right for someone at ${two}'s place who faces as ${one} does. The turn is still missing.`, wantFirst ? `${num(x)} − ${bx} = ${num(dx)}` : `${num(y)} − ${by} = ${num(dy)}`),
          ],
          typed: { unit: "m", hint: "Two changes, one after the other. First count from the new place, then turn." },
          solution: [`First the place. Seen from ${two}, but on ${one}'s map, it is ${num(x)} − ${bx} = ${num(dx)} m east and ${num(y)} − ${by} = ${num(dy)} m north.`, `Then the turn. ${wantFirst ? `x′ = ${br(dx)} × ${C} ${plus(dy)} × ${S}` : `y′ = ${br(dy)} × ${C} ${plus(-dx)} × ${S}`}.`, `That is ${wantFirst ? `${num(dx * c)} ${plus(dy * s)}` : `${num(dy * c)} ${plus(-dx * s)}`} = ${num(value)} m.`],
          sense: `From ${two} it is √(${Math.abs(dx)}² + ${Math.abs(dy)}²) = ${num(Math.hypot(dx, dy))} m away, whichever way ${two} faces. No part can be larger.`,
          proof: () => { const [ox, oy] = turnMap(bx, by, angle), [tx, ty] = turnMap(x, y, angle); return wantFirst ? tx - ox : ty - oy; },
        };
      }
      const X = r.not(-12, 15, [0]), Y = r.not(-12, 15, [0]), wantFirst = r.chance(0.5), x = X * c - Y * s, y = Y * c + X * s, value = wantFirst ? x : y;
      if (Math.abs(value) < 0.8) return null;
      const forward = wantFirst ? X * c + Y * s : Y * c - X * s, [thing2, unit] = r.pick([["force", "N"], ["velocity", "m/s"], ["step", "m"]] as const);
      return {
        question: `${two}'s map is turned to the left against ${one}'s, by an angle with the cosine ${C} and the sine ${S}. On ${two}'s map a ${thing2} has the parts x′ = ${num(X)} ${unit} and y′ = ${num(Y)} ${unit}. What is its ${wantFirst ? "east part, x," : "north part, y,"} on ${one}'s map?`,
        right: { value, why: `Seen from ${two}, ${one} is turned to the right, so the sign of the sine turns around: ${wantFirst ? `${num(X)} × ${C} ${plus(-Y)} × ${S}` : `${num(Y)} × ${C} ${plus(X)} × ${S}`} = ${num(value)} ${unit}.` },
        wrong: [
          no("lost-direction", forward, `That is the rule for going from ${one} to ${two}. Now you go back, so the turn is to the right, and the sign of the sine is the opposite.`, wantFirst ? `${num(X)} × ${C} ${plus(Y)} × ${S} = ${num(forward)}` : `${num(Y)} × ${C} ${plus(-X)} × ${S} = ${num(forward)}`),
          no("wrong-share", wantFirst ? X * s - Y * c : Y * s + X * c, "Cosine and sine changed places. With the angle zero the numbers must stay as they are.", wantFirst ? `${num(X)} × ${S} ${plus(-Y)} × ${C} = ${num(X * s - Y * c)}` : `${num(Y)} × ${S} ${plus(X)} × ${C} = ${num(Y * s + X * c)}`),
          no("only-one-part", (wantFirst ? X : Y) * c, "That is only one of the two contributions. The other part has a share along this direction as well.", `${num(wantFirst ? X : Y)} × ${C} = ${num((wantFirst ? X : Y) * c)}`),
          no("map-is-the-thing", wantFirst ? X : Y, `That is ${two}'s number. On ${one}'s map it is another one.`),
        ],
        typed: { unit, hint: `To go back, ask how ${one}'s map is turned as seen from ${two}.` },
        solution: [`From ${two}'s point of view, ${one}'s map is turned to the right by the same angle. The cosine is the same, and the sine changes its sign.`, `So ${wantFirst ? "x = x′ cos θ − y′ sin θ" : "y = y′ cos θ + x′ sin θ"}.`, wantFirst ? `x = ${br(X)} × ${C} − ${br(Y)} × ${S} = ${num(X * c)} ${plus(-Y * s)} = ${num(value)} ${unit}.` : `y = ${br(Y)} × ${C} + ${br(X)} × ${S} = ${num(Y * c)} ${plus(X * s)} = ${num(value)} ${unit}.`],
        sense: `Turn there and back again, and you must arrive at the old numbers: ${wantFirst ? "x′" : "y′"} = ${wantFirst ? `${num(x)} × ${C} ${plus(y)} × ${S}` : `${num(y)} × ${C} ${plus(-x)} × ${S}`} = ${num(wantFirst ? X : Y)}.`,
        proof: () => turnMap(X, Y, -angle)[wantFirst ? 0 : 1],
      };
    },
  },
  {
    id: "arrow-or-number", name: "Arrow, plain number, or just a list", concept: true,
    spot: "You are asked whether something is a vector, or whether a formula can hold for people facing any way.",
    teach: [
      "Ask somebody for the way to the station. \"400 meters\" is no help. You also need to know which way. Ask for the temperature, and \"18 degrees\" is the complete answer. That is the difference between a vector and a scalar.",
      "On paper a vector turns into two or three numbers. But not every two or three numbers are a vector. The test is to turn the map. The parts of a real arrow mix with each other, in fixed shares, and the length stays. The prices of bread, milk and eggs do nothing of the kind.",
      "Now look at a formula. On the left stands something, on the right something else, and they are equal on your map. Will they be equal on mine? If both sides are arrows, yes, for both turn in the same way. If both are plain numbers on which all agree, yes as well.",
      "But if one side is only an east part, it changes when the map turns, and the other side does not. Such a formula may be right for you by chance, and it is wrong for me. It cannot be a law.",
    ],
    see: {
      demo: { plot: "turnaxes" },
      guess: "Somebody proposes: the strength of an arrow is the sum of its two parts. Here that is 4 + 3 = 7. Read off both numbers at 35° and at 90°, and add them each time. Will it stay 7? And what does the length do?",
      saw: "At 35° the sum is 5.00 + 0.16 = 5.16, and at 90° it is 3 − 4 = −1. So the sum says something about the map, not about the arrow. The length reads 5 at every angle. On that number all people agree.",
    },
    plan: [
      "Ask: do I have to say which way it points?",
      "Turn the map in your mind. Parts change, lengths and plain numbers stay.",
      "For a formula look at both sides: arrow and arrow, or number and number that all agree on.",
      "A single part, standing alone, is a warning sign.",
      "To show that a rule fails, one example with two maps is enough.",
    ],
    say: {
      ask: "Why do physicists insist on writing their laws with arrows? Couldn't they just use numbers?",
      points: ["The parts of an arrow depend on how the map lies", "If both sides are arrows, both change in the same way", "So what is equal on one map is equal on every map", "The law then holds for everybody, without saying which way to face"],
      model: "They do use numbers, but the numbers depend on how you lay your map. If I write a law for my own east parts, it may fail for you. If both sides are arrows, both of them turn together when the map is turned. So if they are equal on one map, they are equal on every map. Then the law holds for everybody, and it need not say which way to look.",
    },
    step: "Arrows",
    make: fromCases(lawCases),
  },
  {
    id: "tip-to-tail", name: "Putting arrows together",
    spot: "Several steps, pulls or velocities work together, or you want the arrow from one point to another.",
    teach: [
      "Think of a treasure map: 5 steps east, 12 north, 9 west, dig. You could walk all of it. But you could also go straight there. The straight line is the sum of the three arrows, and it is usually much shorter than the walk.",
      "To find it without drawing, sort the steps into two purses, one for east and west and one for north and south. East is plus 5 and west is minus 9, that makes −4. North is 12. The order does not matter, as it does not matter in which order you put coins into a purse.",
      "Only at the very end do the two purses meet. They stand at a right angle, so the straight line is √(4² + 12²) = 12.6 steps.",
      "To subtract an arrow, turn it around and add it. From a point A to a point B you go by B minus A, part by part: where you want to be, minus where you are.",
    ],
    see: {
      demo: { widget: "vectors" },
      guess: "Set A to length 5 and direction 0°, and B to length 3. For which direction of B is the sum exactly 4 long? Is it 90°, less, or more?",
      saw: "More: between 125° and 130°. At 90° the sum is 5.83, longer than A. To get 4, B has to pull back a little. Then the three make a right triangle, 3, 4 and 5, and the sum stands square to B. A boat that crosses a river straight uses this triangle.",
    },
    plan: [
      "Draw the arrows, tail to tip.",
      "Choose east and north as plus. Give every part its sign.",
      "Add up the east parts, and separately the north parts.",
      "For the arrow from A to B, take B minus A, part by part.",
      "If the length is asked, use Pythagoras at the end. Check that it is not longer than all the lengths together.",
    ],
    say: {
      ask: "How can a pull of 3 and a pull of 4 together be only 1, or 5, or 7?",
      points: ["Pulls are arrows, so the direction counts", "In the same direction they add up to 7", "In opposite directions 1 is left", "At a right angle they make 5, by Pythagoras"],
      model: "It depends on the angle between them. If both pull the same way, they help each other and make 7. If they pull against each other, only 1 is left over. At a right angle each works in its own direction, and together they make the long side of a triangle, which is 5. Every value between 1 and 7 is possible, but never more and never less.",
    },
    step: "Adding, stretching, subtracting",
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.25)) {
          const p = 5 * r.int(2, 12), q = 5 * r.int(2, 12), low = Math.abs(p - q), high = p + q, inside = 5 * Math.round((low + (high - low) * r.pick([0.3, 0.5, 0.7])) / 5), [what, unit] = r.pick([["Two ropes pull on a post, with", "N"], ["Two dogs pull on one ring, with", "N"], ["Two tugboats pull on one ship, with", "kN"]] as const);
          const places = r.pick([[high + 10, low - 10], [high + 10, high + 30], [low - 10, 5 * Math.round(low / 10)]]);
          if (low < 20 || inside <= low || inside >= high) return null;
          return {
            question: `${what} ${p} ${unit} and ${q} ${unit}. You do not know the directions. Which of these can the total pull be?`,
            right: { text: `${inside} ${unit}`, value: inside, why: `The total can be anything from ${low} ${unit}, when they pull against each other, to ${high} ${unit}, when they pull the same way.` },
            wrong: places.map((n) => opt("arrows-as-numbers", `${n} ${unit}`, n, n > high ? `More than ${p} + ${q} = ${high} is never possible, not even when both pull the same way.` : `Even when they pull straight against each other, ${low} ${unit} are left over.`)),
            solution: [`The largest total comes when both pull the same way: ${p} + ${q} = ${high} ${unit}.`, `The smallest comes when they pull in opposite directions: ${Math.max(p, q)} − ${Math.min(p, q)} = ${low} ${unit}.`, `Turn one of them slowly from the one case to the other, and the total passes every value in between, ${inside} ${unit} too.`],
            sense: "With numbers there is only one sum. With arrows there is a whole range.",
            proof: () => { const t = solve((o) => inside - Math.hypot(p + q * Math.cos(o), q * Math.sin(o)), 0, Math.PI); return lengthOf(p + q * Math.cos(t), q * Math.sin(t)); },
          };
        }
        const [e, n, L] = r.pick(TRIPLES), [who, unit, k] = r.pick([["You walk", "m", 1], ["A robot on a flat field drives", "m", 1], ["An ant crawls over a table", "cm", 1], ["A drone flies level", "m", 10], ["A ship sails", "km", 1], ["A hiker crosses a plain", "km", 0.5]] as const);
        const back = r.chance(0.55), split = r.int(1, 5), [e1, e2] = back ? [e + split, -split] : [split, e - split];
        if (!back && e <= split) return null;
        const legs = r.shuffle([[`${num(e1 * k)} ${unit} east`, 0], [`${num(Math.abs(e2) * k)} ${unit} ${e2 < 0 ? "west" : "east"}`, 1], [`${num(n * k)} ${unit} north`, 2]] as const), path = (e1 + Math.abs(e2) + n) * k, lost = Math.hypot(e1 + Math.abs(e2), n) * k;
        return {
          question: `${who} ${legs[0][0]}, then ${legs[1][0]}, then ${legs[2][0]}. How far is that from the starting point, in a straight line?`,
          right: { value: L * k, why: `East ${num(e1 * k)} ${plus(e2 * k)} = ${num(e * k)}, north ${num(n * k)}. √(${num(e * k)}² + ${num(n * k)}²) = ${num(L * k)} ${unit}.` },
          wrong: [
            no("arrows-as-numbers", path, "That is the length of the whole way. The straight line is shorter, because the way turns corners.", `${num(e1 * k)} + ${num(Math.abs(e2) * k)} + ${num(n * k)} = ${num(path)}`),
            ...(back ? [no("lost-direction", lost, "You counted west as plus. Going west takes you back over ground that you had gained to the east.", `${num(e1 * k)} + ${num(-e2 * k)} = ${num((e1 - e2) * k)}`, `√(${num((e1 - e2) * k)}² + ${num(n * k)}²) = ${num(lost)}`)] : []),
            no("arrows-as-numbers", (e + n) * k, "East and north stand at a right angle. Do not add them plainly, use Pythagoras.", `${num(e * k)} + ${num(n * k)} = ${num((e + n) * k)}`),
            no("stopped-early", (L * k) ** 2, "The root is still missing. This number is in square units.", `${num(e * k)}² + ${num(n * k)}² = ${num((L * k) ** 2)}`),
          ],
          typed: { unit, hint: "Put everything that goes east or west together first, with signs. Then use Pythagoras." },
          solution: [`East and west together: ${num(e1 * k)} ${plus(e2 * k)} = ${num(e * k)} ${unit} to the east.`, `North: ${num(n * k)} ${unit}. The order of the three makes no difference.`, `The two stand at a right angle: √(${num(e * k)}² + ${num(n * k)}²) = √${num((L * k) ** 2)} = ${num(L * k)} ${unit}.`],
          sense: `The way itself was ${num(path)} ${unit} long. A straight line can never be longer than the way.`,
          proof: () => lengthOf(e1 * k + e2 * k, n * k),
        };
      }
      if (level === 2) {
        const [dx, dy, L] = r.pick(TRIPLES), sx = r.sign(), sy = r.sign(), x1 = r.int(-9, 9), y1 = r.int(-9, 9), x2 = x1 + sx * dx, y2 = y1 + sy * dy, word = (x: number, y: number, unit: string) => `${Math.abs(x)} ${unit} ${x < 0 ? "west" : "east"} and ${Math.abs(y)} ${unit} ${y < 0 ? "south" : "north"}`;
        if (!x1 || !y1 || !x2 || !y2 || Math.abs(x2) > 25 || Math.abs(y2) > 25) return null;
        if (r.chance(0.5)) {
          const [center, one, two, unit] = r.pick([["a lighthouse", "a sailboat", "a rock", "km"], ["the village church", "a farm", "a windmill", "km"], ["the middle of the park", "a fountain", "a kiosk", "m"], ["the control tower", "a small plane", "a balloon", "km"]] as const), sum = Math.hypot(x1 + x2, y1 + y2), R1 = Math.hypot(x1, y1), R2 = Math.hypot(x2, y2), [far1, far2] = fit([R1, R2], [(p, q) => Math.abs(p - q), Math.abs(R1 - R2)]), [from, to] = [one, two].map((n) => n.replace(/^an? /, "the "));
          return {
            question: `Seen from ${center}, ${one} is ${word(x1, y1, unit)}, and ${two} is ${word(x2, y2, unit)}. How far is it from ${from} to ${to}, in a straight line?`,
            right: { value: L, why: `East ${num(x2)} − ${br(x1)} = ${num(x2 - x1)}, north ${num(y2)} − ${br(y1)} = ${num(y2 - y1)}. Pythagoras gives ${L} ${unit}.` },
            wrong: [
              no("lost-direction", sum, "You added the two arrows. To get from one to the other, take where you want to be minus where you are.", `${num(x1)} ${plus(x2)} = ${num(x1 + x2)} and ${num(y1)} ${plus(y2)} = ${num(y1 + y2)}`, `√(${Math.abs(x1 + x2)}² + ${Math.abs(y1 + y2)}²) = ${num(sum)}`),
              no("arrows-as-numbers", dx + dy, "The two differences stand at a right angle, so use Pythagoras instead of adding them.", `${dx} + ${dy} = ${dx + dy}`),
              no("arrows-as-numbers", Math.abs(R1 - R2), `You compared how far each one is from ${center}. But they lie in different directions.`, `√(${Math.abs(x1)}² + ${Math.abs(y1)}²) = ${far1} and √(${Math.abs(x2)}² + ${Math.abs(y2)}²) = ${far2}`, `The difference is ${num(Math.abs(R1 - R2))} ${unit}`),
              no("only-one-part", Math.max(dx, dy), "That is only one of the two directions.", `Along one direction it is ${Math.max(dx, dy)}`),
            ],
            typed: { unit, hint: "Where you want to be minus where you are, for each direction by itself. West and south are minus." },
            solution: [`With signs, ${from} is at (${num(x1)}, ${num(y1)}) and ${to} at (${num(x2)}, ${num(y2)}). East and north are plus.`, `The arrow from ${from} to ${to} is the second minus the first: ${num(x2)} − ${br(x1)} = ${num(x2 - x1)} east, and ${num(y2)} − ${br(y1)} = ${num(y2 - y1)} north.`, `Its length is √(${dx}² + ${dy}²) = ${L} ${unit}.`],
            sense: `${capital(center)} drops out of the result, as it should. The two would be equally far apart if it stood somewhere else.`,
            proof: () => { const [a, b] = turnMap(x1, y1, 0.7), [p, q] = turnMap(x2, y2, 0.7); return lengthOf(p - a, q - b); },
          };
        }
        const [what, other, unit, most] = r.pick([["Two ropes pull on a floating log. The first one pulls with", "The second one pulls with", "N", 99], ["Its motor moves a boat through the water with", "The current carries it along with", "km/h", 9], ["Two children pull on one sled. The first one pulls with", "The second one pulls with", "N", 99], ["A drone flies through the air with", "The wind carries it along with", "m/s", 12]] as const);
        const size = unit === "N" ? 5 : 1, [ax, ay, bx, by, ex, ny, all] = [-x1, -y1, x2, y2, dx, dy, L].map((n) => n * size), sizeA = Math.hypot(ax, ay), sizeB = Math.hypot(bx, by);
        // A river does not flow at 25 km/h, and no drone goes up in a storm.
        if (sizeB > most) return null;
        const [A1, B1] = fit([sizeA, sizeB], [(p, q) => p + q, sizeA + sizeB]);
        return {
          question: `${what} ${word(ax, ay, unit)}. ${other} ${word(bx, by, unit)}. How large is the total?`,
          right: { value: all, why: `East ${num(ax)} ${plus(bx)} = ${num(ax + bx)}, north ${num(ay)} ${plus(by)} = ${num(ay + by)}. Together that is ${all} ${unit}.` },
          wrong: [
            no("lost-direction", Math.hypot(Math.abs(ax) + Math.abs(bx), Math.abs(ay) + Math.abs(by)), "You counted west and south as plus. They work against east and north.", `${Math.abs(ax)} + ${Math.abs(bx)} = ${Math.abs(ax) + Math.abs(bx)} and ${Math.abs(ay)} + ${Math.abs(by)} = ${Math.abs(ay) + Math.abs(by)}`, `√(${Math.abs(ax) + Math.abs(bx)}² + ${Math.abs(ay) + Math.abs(by)}²) = ${num(Math.hypot(Math.abs(ax) + Math.abs(bx), Math.abs(ay) + Math.abs(by)))}`),
            no("arrows-as-numbers", Math.hypot(ax, ay) + Math.hypot(bx, by), "You found the size of each arrow and added the sizes. That is right only when both point the same way.", `${A1} + ${B1} = ${num(sizeA + sizeB)}`),
            no("arrows-as-numbers", ex + ny, "The two totals stand at a right angle, so use Pythagoras.", `${ex} + ${ny} = ${ex + ny}`),
            no("stopped-early", all * all, "The root is still missing.", `${ex}² + ${ny}² = ${num(all * all)}`),
          ],
          typed: { unit, hint: "Two columns, east and north. West and south get a minus. Pythagoras comes last." },
          solution: [`East is plus and north is plus. East column: ${num(ax)} ${plus(bx)} = ${num(ax + bx)}.`, `North column: ${num(ay)} ${plus(by)} = ${num(ay + by)}.`, `The two columns stand at a right angle: √(${ex}² + ${ny}²) = ${all} ${unit}.`],
          sense: `It cannot be more than ${A1} + ${B1} = ${num(sizeA + sizeB)} ${unit}, the case where both point the same way.`,
          proof: () => { const [a, b] = turnMap(ax, ay, 1.1), [p, q] = turnMap(bx, by, 1.1); return lengthOf(a + p, b + q); },
        };
      }
      if (r.chance(0.5)) {
        const [w, v, c] = r.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [1.5, 2, 2.5], [0.6, 0.8, 1], [0.9, 1.2, 1.5], [1.2, 1.6, 2]] as const), wide = r.pick([60, 80, 120, 150, 200, 240, 300]), time = r.chance(0.5), [who, unit, move, still] = c <= 1.5 ? (["A swimmer", "m/s", "swims", "water"] as const) : c <= 2.5 ? (["A canoe", "m/s", "does", "water"] as const) : c <= 5 ? (["A motorboat", "m/s", "does", "water"] as const) : (["A drone", "m/s", "flies", "air"] as const), river = still === "water";
        const t = wide / v, wrongV = Math.hypot(c, w), [fast] = fit([wrongV], [(x) => wide / x, wide / wrongV]);
        return {
          question: `${who} ${move} ${c} ${unit} through still ${still}. ${river ? `A river ${wide} m wide flows at ${w} ${unit}. The ${who.slice(2)} aims a little upstream, so as to get straight across.` : `It has to get to a tower ${wide} m due north, and the wind blows from the west at ${w} ${unit}. It aims a little into the wind, so that it flies straight north.`} ${time ? "How long does that take?" : `How fast does the ${who.slice(2)} move over the ground?`}`,
          right: { value: time ? t : v, why: `The ${c} ${unit} are the long side of the triangle. √(${c}² − ${w}²) = ${v} ${unit} are left for the way ${river ? "across" : "north"}${time ? `, and ${wide} / ${v} = ${num(t)} s` : ""}.` },
          wrong: [
            no("arrows-as-numbers", time ? wide / wrongV : wrongV, `You used the ${c} as a short side. But a part of these ${c} ${unit} is spent on holding against the ${river ? "current" : "wind"}, so less is left, not more.`, `√(${c}² + ${w}²) = ${fast} ${unit}`, ...(time ? [`${wide} / ${fast} = ${num(wide / wrongV)} s`] : [])),
            no("only-one-part", time ? wide / c : c, `That leaves the ${river ? "current" : "wind"} out. ${river ? "Aiming upstream" : "Aiming into the wind"} costs some of the speed.`, time ? `${wide} / ${c} = ${num(wide / c)} s` : `All ${c} ${unit} count`),
            no("arrows-as-numbers", time ? wide / (c - w) : c - w, `Taking ${w} from ${c} is right only when they point straight against each other.`, `${c} − ${w} = ${num(c - w)} ${unit}`, ...(time ? [`${wide} / ${num(c - w)} = ${num(wide / (c - w))} s`] : [])),
            ...(time ? [no("stopped-early", v, `That is the speed over the ground. The time is the distance divided by it.`, `√(${c}² − ${w}²) = ${v}`)] : [no("stopped-early", v * v, "That is the square of the speed. The root is missing.", `${c}² − ${w}² = ${num(v * v)}`)]),
          ],
          typed: { unit: time ? "s" : unit, hint: `Draw the triangle. The velocity of the ${who.slice(2)} through the ${still} plus the ${river ? "current" : "wind"} must point straight ${river ? "across" : "north"}. Which side is the longest?` },
          solution: [`Two arrows add up: the motion through the ${still}, ${c} ${unit}, and the ${river ? "current" : "wind"}, ${w} ${unit}. The sum has to point straight ${river ? "across" : "north"}.`, `So the slanted arrow of ${c} ${unit} is the long side, and the ${river ? "current" : "wind"} and the sum are the short sides.`, `The sum is √(${c}² − ${w}²) = √${num(v * v)} = ${v} ${unit}.`, ...(time ? [`For ${wide} m that takes ${wide} / ${v} = ${num(t)} seconds.`] : [])],
          sense: `Over the ground it must be slower than ${c} ${unit}, because a part of the effort goes against the ${river ? "current" : "wind"}. If the ${river ? "current" : "wind"} were as fast as ${c} ${unit}, the ${who.slice(2)} would never get there.`,
          proof: () => { const aim = solve((q) => c * Math.sin(q) - w, 0, Math.PI / 2); let y = 0, s = 0; const dt = 0.01; if (!time) return c * Math.cos(aim); while (y < wide) { y += c * Math.cos(aim) * dt; s += dt; } return s; },
        };
      }
      const [x, y, L] = r.pick(TRIPLES), k = r.pick([5, 10, 20]), west = r.int(1, 9), east = x + west, [thing, pull] = r.pick([["ring", "rope"], ["boat", "rope"], ["tent pole", "cord"], ["circus mast", "cable"]] as const);
      return {
        question: `Three ${pull}s pull level on a ${thing}: ${num(east * k)} N to the east, ${num(west * k)} N to the west and ${num(y * k)} N to the north. How hard must a fourth ${pull} pull so that the ${thing} stays where it is?`,
        right: { value: L * k, why: `The three make ${num(x * k)} N east and ${num(y * k)} N north, together ${num(L * k)} N. The fourth has to pull just as hard the other way.` },
        wrong: [
          no("arrows-as-numbers", (east + west + y) * k, "You added all the sizes. But east and west work against each other, and north stands at a right angle to both.", `${num(east * k)} + ${num(west * k)} + ${num(y * k)} = ${num((east + west + y) * k)} N`),
          no("lost-direction", Math.hypot(east + west, y) * k, "The pull to the west works against the one to the east. Take it away.", `${num(east * k)} + ${num(west * k)} = ${num((east + west) * k)}`, `√(${num((east + west) * k)}² + ${num(y * k)}²) = ${num(Math.hypot(east + west, y) * k)} N`),
          no("arrows-as-numbers", (x + y) * k, "What is left to the east and the pull to the north stand at a right angle. Use Pythagoras.", `${num(x * k)} + ${num(y * k)} = ${num((x + y) * k)} N`),
          no("only-one-part", Math.hypot(east, y) * k, "You left out the pull to the west.", `√(${num(east * k)}² + ${num(y * k)}²) = ${num(Math.hypot(east, y) * k)} N`),
        ],
        typed: { unit: "N", hint: "It stays where it is when all four add up to zero. What do the first three make together?" },
        solution: [`East and west: ${num(east * k)} − ${num(west * k)} = ${num(x * k)} N to the east are left.`, `With ${num(y * k)} N to the north that makes √(${num(x * k)}² + ${num(y * k)}²) = ${num(L * k)} N, pointing between east and north.`, `The sum of all four has to be zero. So the fourth is the same arrow turned around: ${num(L * k)} N, pointing between west and south.`],
        sense: `Without the fourth one, the ${thing} would be pulled away with ${num(L * k)} N. The fourth one has to undo just that.`,
        proof: () => solve((f) => lengthOf((east - west) * k, y * k) - f, 0, 5000),
      };
    },
  },
  {
    id: "change-of-arrow", name: "A change is a new arrow",
    spot: "A velocity before and a velocity after are given, and you are asked for the change, or for the acceleration.",
    teach: [
      "You planned to be at the cinema, and you are at the swimming pool. How do you put it right? You go from where you are to where you want to be. That way is an arrow of its own. It is not the difference of two distances from home. It leads from the tip of one arrow to the tip of the other.",
      "With velocities it is the same. Draw the old one and the new one from one point. The change is the arrow from the tip of the old one to the tip of the new one. It says what had to be added.",
      "Take a car that goes north at 10 m/s and later east at 10 m/s. The needle shows 10 both times. But the northward 10 had to go, and an eastward 10 had to come. Together that is an arrow of 14 m/s, pointing southeast.",
      "Divide the change by the time it took, and you have the acceleration. It points the same way as the change, whatever the direction of the motion.",
    ],
    see: {
      demo: { widget: "vectors" },
      guess: "A car first drives to the right at 4, then straight up on the screen at 4. The change is the new arrow plus the old one turned around. So set A, the old one turned around, to length 4 and 180°, and B, the new one, to 4 and 90°. How long will the sum be?",
      saw: "It is 5.66 long and points up and to the left. So a turn at a steady 4 is a large change. Now set A to 180° and B to 180° as well, both 4 long: that is a car that comes straight back. The change is 8.",
    },
    plan: [
      "Choose the directions that count as plus, and write both velocities as parts with signs.",
      "Change = new minus old, for each direction by itself.",
      "Put the parts together with Pythagoras, if there are two.",
      "For the acceleration, divide by the time.",
      "Check: turned around, the two speeds add up. At a right angle, Pythagoras. Never forget what had to be taken away first.",
    ],
    say: {
      ask: "My car goes around a roundabout and the needle stays at 30. How can physics say that it is accelerating?",
      points: ["The needle shows only the length of the velocity arrow", "In a roundabout the arrow turns all the time", "Acceleration is any change of that arrow, divided by the time", "The road has to push the car sideways, and you can feel it"],
      model: "The needle shows only how long your velocity arrow is. The arrow also has a direction, and that changes all the time in a roundabout. Every change of the arrow counts as acceleration, also a turn without any change of length. You can feel it: the road pushes the car sideways, and the seat pushes you.",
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
            question: `${car} at ${from} m/s, and a little later, in the same direction, at ${to} m/s. How large is the change in velocity?`,
            right: { value: a2 - a1, why: `Both arrows point the same way, so only the difference had to be ${slower ? "taken away" : "added"}: ${num(a2 - a1)} m/s.` },
            wrong: [
              no("lost-direction", a1 + a2, "The two add up only when the thing turns around. Here it keeps its direction.", `${from} + ${to} = ${num(a1 + a2)} m/s`),
              no("only-one-part", to, "That is the new velocity. A part of it was there before.", `The change is ${to} m/s`),
              no("only-one-part", from, "That is the old velocity. The question is what has changed.", `The change is ${from} m/s`),
            ],
            typed: { unit: "m/s", hint: "Draw both arrows from the same point. How far is it from tip to tip?" },
            solution: [`Take the direction of the motion as plus. The velocity goes from +${from} to +${to} m/s.`, `New minus old is ${to} − ${from} = ${num(to - from)} m/s.${slower ? " The minus says that the change points backward. Its size is asked." : ""}`],
            sense: slower ? "Slowing down is a change against the motion." : "This is the simple case: same direction, so plain numbers will do.",
            proof: () => solve((d) => a1 + d - a2, 0, 100),
          };
        }
        // Balls and pucks lose some speed when they bounce. A good spring or a push with the legs can give all of it back.
        const v2 = /swimmer|toy/.test(thing) && r.chance(0.5) ? v1 : round(v1 * r.pick([0.6, 0.7, 0.8]), 2), change = v1 + v2;
        return {
          question: `${thing} ${way} straight toward ${wall} at ${v1} m/s and straight back at ${num(v2)} m/s. How large is the change in velocity?`,
          right: { value: change, why: `First the ${v1} m/s toward ${there} had to be taken away, then ${num(v2)} m/s the other way had to be given: ${num(change)} m/s.` },
          wrong: [
            no("speed-is-velocity", v1 - v2, "You compared the two speeds. But the direction has turned right around, and that is the larger part of the change.", `${v1} − ${num(v2)} = ${num(v1 - v2)} m/s`),
            no("only-one-part", v1, "That is what it takes to stop it. After that it was also sent back.", `From ${v1} to 0: ${v1} m/s`),
            no("only-one-part", v2, "That is what it takes to send it back from rest. Before that it had to be stopped.", `From 0 to ${num(v2)}: ${num(v2)} m/s`),
          ],
          typed: { unit: "m/s", hint: `Count away from ${there} as plus. What is the velocity before, and what is it after?` },
          solution: [`Count away from ${there} as plus. Before, the velocity is −${v1} m/s, and after it is +${num(v2)} m/s.`, `Change = new minus old = ${num(v2)} − (−${v1}) = ${num(change)} m/s.`],
          sense: "It is more than either speed. That is why a bounce pushes harder than a stop that takes just as long.",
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
          question: `${thing} goes ${d1} at ${v1} m/s. ${t} seconds later the ${low} goes ${d2} at ${v2} m/s. ${end}`,
          right: { value, why: `The ${v1} m/s to the ${d1} had to go, and ${v2} m/s to the ${d2} had to come: √(${v1}² + ${v2}²) = ${C} m/s${acc ? `, in ${t} seconds that is ${num(value)} m/s²` : ""}.` },
          wrong: [
            no("speed-is-velocity", acc ? Math.abs(v2 - v1) / t : Math.abs(v2 - v1), "You compared only the speeds. The arrow has also turned by a right angle.", `${Math.max(v1, v2)} − ${Math.min(v1, v2)} = ${num(Math.abs(v2 - v1))} m/s`, ...div(Math.abs(v2 - v1))),
            no("arrows-as-numbers", acc ? (v1 + v2) / t : v1 + v2, "Adding is right only when it turns right around. Here it is a right angle.", `${v1} + ${v2} = ${v1 + v2} m/s`, ...div(v1 + v2)),
            no("only-one-part", acc ? v2 / t : v2, `That is only what came. The ${v1} m/s to the ${d1} are gone, and that is a change too.`, `The change is ${v2} m/s`, ...div(v2)),
            ...(acc ? [no("stopped-early", change, `That is the change in velocity. Divide it by the ${t} seconds it took.`, `√(${v1}² + ${v2}²) = ${C} m/s`)] : []),
          ],
          typed: { unit, hint: "Draw both arrows from one point. The change leads from the tip of the old one to the tip of the new one." },
          solution: [`To the ${d1} the velocity goes from ${v1} to 0, so the change there is −${v1} m/s.`, `To the ${d2} it goes from 0 to ${v2}, so the change there is +${v2} m/s.`, `The two stand at a right angle: √(${v1}² + ${v2}²) = ${C} m/s.`, ...(acc ? [`It took ${t} seconds, so the average acceleration is ${C} / ${t} = ${num(value)} m/s².`] : [])],
          sense: v1 === v2 ? `A speedometer would show ${v1} m/s before and after. Still, the change of ${C} m/s is larger than that.` : `The change, ${C} m/s, is more than the larger speed and less than both together, as for every right angle.`,
          proof: () => { const [a, b] = turnMap(v1, 0, 0.5), [p, q] = turnMap(0, v2, 0.5); return lengthOf(p - a, q - b) / (acc ? t : 1); },
        };
      }
      if (r.chance(0.5)) {
        const [across, down, speed] = r.pick(TRIPLES), k = r.pick([0.5, 1, 1.5]), [ball, wall, along, fastest] = r.pick([["A tennis ball", "the ground", "along the ground", 45], ["A football", "a wall", "along the wall", 25], ["A hockey puck", "the boards", "along the boards", 35], ["A billiard ball", "the cushion", "along the cushion", 6], ["A squash ball", "the side wall", "along the wall", 45]] as const), there = wall.replace(/^a /, "the ");
        const x = across * k, y = down * k, v = speed * k, keep = r.pick([1, 1, 0.8, 0.6]), y2 = round(y * keep), value = y + y2, late = Math.hypot(x, y2);
        if (v > fastest || (fastest > 6 && v < 6)) return null;
        return {
          question: `${ball} hits ${wall} at an angle. Just before, it has ${num(x)} m/s ${along} and ${num(y)} m/s toward ${there}. Just after, it still has ${num(x)} m/s ${along}, and ${num(y2)} m/s away from ${there}. How large is the change in velocity?`,
          right: { value, why: `${capital(along)} nothing changes. Square to it the velocity goes from −${num(y)} to +${num(y2)}, and that is ${num(value)} m/s.` },
          wrong: [
            no("speed-is-velocity", v - late, keep === 1 ? "The speed is the same. But the arrow points another way now." : "You compared the two speeds. The arrow has also turned.", `√(${num(x)}² + ${num(y)}²) = ${num(v)} and √(${num(x)}² + ${num(y2)}²) = ${num(late)}`, `The difference is ${num(v - late)} m/s`),
            no("arrows-as-numbers", v + late, `Adding the two speeds is right only for a bounce straight back. The motion ${along} was never turned around.`, `${num(v)} + ${num(late)} = ${num(v + late)} m/s`),
            no("only-one-part", y, `That is enough to stop the motion toward ${there}. The ball was also sent back.`, `From ${num(y)} to 0: ${num(y)} m/s`),
            no("lost-direction", Math.hypot(2 * x, value), `You added the two parts ${along}. They are equal, so nothing changed there.`, `${num(x)} + ${num(x)} = ${num(2 * x)}`, `√(${num(2 * x)}² + ${num(value)}²) = ${num(Math.hypot(2 * x, value))} m/s`),
          ],
          typed: { unit: "m/s", hint: `Two columns: ${along}, and square to it. New minus old in each one.` },
          solution: [`${capital(along)}: ${num(x)} before and ${num(x)} after. The change is 0.`, `Square to it, with away from ${there} as plus: −${num(y)} before and +${num(y2)} after. The change is ${num(y2)} − (−${num(y)}) = ${num(value)} m/s.`, `Only one part is left, so the change is ${num(value)} m/s, straight away from ${there}.`],
          sense: `So the push also points straight away from ${there}. A smooth surface cannot push along itself.`,
          proof: () => { const a = Math.atan2(-y, x), b = Math.atan2(y2, x); return Math.sqrt(v * v + late * late - 2 * v * late * Math.cos(b - a)); },
        };
      }
      const deg = r.pick([60, 60, 120, 120, 180]), v = r.pick(speeds), change = 2 * v * Math.sin((deg * Math.PI) / 360), value = acc ? change / t : change, [C] = fit([change], [(x) => x / t, change / t]), across = v * Math.SQRT2, [X] = fit([across], [(x) => x / t, across / t]), div = (x: number, shown = num(x)) => (acc ? [`${shown} / ${t} = ${num(x / t)} m/s²`] : []), p = acc ? 1 / t : 1, push = low === "speedboat" ? "water" : low === "bird" ? "air" : low === "tram" ? "rails" : "road";
      // On a circle the acceleration is the speed times the angle, divided by the time.
      if ((v * deg * Math.PI) / 180 / t > most) return null;
      return {
        question: `${thing} moves at a steady ${v} m/s and takes a bend. After ${t} seconds the direction has turned by ${deg}°. ${end}`,
        right: { value, why: deg === 60 ? `Two arrows of ${v} m/s with 60° between them make a triangle with three equal sides. So the change is ${v} m/s too${acc ? `, and ${v} / ${t} = ${num(value)} m/s²` : ""}.` : deg === 120 ? `Half of the triangle is a right triangle with 60° at the tip. The change is 2 × ${v} × 0.866 = ${C} m/s${acc ? `, in ${t} seconds ${num(value)} m/s²` : ""}.` : `It has turned right around. ${v} m/s had to go and ${v} m/s the other way had to come: ${num(change)} m/s${acc ? `, in ${t} seconds ${num(value)} m/s²` : ""}.` },
        wrong: [
          no("speed-is-velocity", 0, "The speed is steady, but the arrow has turned. That is a change of velocity too.", `${v} − ${v} = 0`),
          ...(deg !== 180 ? [no("arrows-as-numbers", 2 * v * p, `Twice the speed is right only when the ${low} turns right around, by 180°.`, `${v} + ${v} = ${2 * v} m/s`, ...div(2 * v))] : [no("only-one-part", v * p, `That is what it takes to stop. After that the ${low} also needs its speed the other way.`, `From ${v} to 0: ${v} m/s`, ...div(v))]),
          no("arrows-as-numbers", v * Math.SQRT2 * p, "Pythagoras fits only when it turns by a right angle, 90°.", `√(${v}² + ${v}²) = ${X} m/s`, ...div(across, X)),
          ...(acc ? [no("stopped-early", change, `That is the change in velocity. Divide it by the ${t} seconds.`, `The change is ${C} m/s`)] : []),
        ],
        typed: { unit, hint: `Draw two arrows of the same length from one point, with ${deg}° between them. How long is the line from tip to tip?` },
        solution: [
          `Draw the old and the new velocity from one point. Both are ${v} m/s long, with ${deg}° between them. The change leads from tip to tip.`,
          deg === 60 ? "Two equal sides with 60° between them: then the other two angles are 60° as well, and all three sides are equal." : deg === 120 ? "Cut the triangle in half. Each half has a right angle, and 60° at the point where the arrows begin. The side across from the 60° is sin 60° = 0.866 of the long side." : "The two arrows point in opposite directions, so the way from tip to tip is as long as both together.",
          `So the change is ${deg === 60 ? `${v} m/s` : deg === 120 ? `2 × 0.866 × ${v} = ${C} m/s` : `${v} + ${v} = ${num(change)} m/s`}.`,
          ...(acc ? [`In ${t} seconds that is ${C} / ${t} = ${num(value)} m/s² on average.`] : []),
        ],
        sense: `The speed never changed. Still, the ${push} had to push the ${low} sideways all the time.`,
        // Another way: turn in thousands of small steps, and look at the two arrows at the end.
        proof: () => { const [x, y] = turnMap(v, 0, (deg * Math.PI) / 180); return Math.hypot(x - v, y) * p; },
      };
    },
  },
  {
    id: "turning", name: "What a bend costs",
    spot: "Something goes around a bend or a circle, with a speed and a radius, perhaps while it brakes.",
    teach: [
      "Run along a wall, and nothing pushes you aside. Now run around a lamppost, holding on to it with one hand. Your arm is pulled. Run faster, and it is pulled much harder. Take a wider circle, and it gets easier. The formula v² / R says just that.",
      "Why is the speed squared? Because it comes in twice. A faster runner has a longer velocity arrow, so each bit of turning changes more. And a faster runner also gets around sooner, so the arrow swings around more quickly. Twice as fast means twice the change in half the time, four times as much.",
      "Try numbers. At 10 m/s in a bend of 50 m radius it is 100 / 50 = 2 m/s². At 20 m/s it is 400 / 50 = 8 m/s², nearly as much as falling. An ordinary car cannot hold much more than that on a dry road.",
      "This acceleration points across the path, to the inside of the bend. If the thing also speeds up or brakes, there is a second part along the path. The two stand at a right angle, so the total is their long side. The tires have to supply all of it.",
    ],
    see: {
      demo: { module: "circular", params: { speed: 3, radius: 1, mass: 1 }, sliders: ["speed", "radius"] },
      guess: "The ball has 1 kg, so the pull in newtons is the same number as its acceleration. It is 9 at first. What will it be at 6 m/s? And what if you then let out the string to 2 m?",
      saw: "At 6 m/s it is 36, four times as much. With the longer string it is 18, half of that. The speed counts twice, and the radius once and below the line.",
    },
    plan: [
      "Turn km/h into m/s and find the radius of the bend.",
      "Across the path: v² / R, toward the inside.",
      "Along the path: how fast the speed grows or drops, if it does.",
      "Both together: Pythagoras.",
      "Compare with 9.8 m/s². A car can hold a little less than that, and a person a few times as much for a short while.",
    ],
    say: {
      ask: "Why is it dangerous to brake hard in the middle of a bend?",
      points: ["The bend itself needs an acceleration to the inside, v² / R", "Braking needs another one, backward", "The two stand at a right angle and add up by Pythagoras", "The tires can only supply a certain total, and beyond it they slide"],
      model: "In the bend the tires already have to push the car to the inside. If I brake as well, they have to push it backward at the same time. The two pushes stand at a right angle, and the total is larger than each of them. Tires can only hold a certain total. If I ask for more, they slide, and then the car goes straight on.",
    },
    step: "How much acceleration does a turn take?",
    before: { lesson: "gravity", what: "the same formula v² / R, found from how far a planet falls" },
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
          no("grows-evenly", v / R, "The speed has to be squared. It counts twice: for the length of the velocity arrow, and for how fast it swings around.", `${v} / ${num(R)} = ${num(v / R)}`),
          no("speed-is-velocity", 0, "The speed is steady, but the direction changes all the time. That is an acceleration.", "Steady speed, so nothing changes"),
          no("stopped-early", v * v, "That is v². It still has to be divided by the radius.", `${v}² = ${num(v * v)}`),
          no("upside-down", R / (v * v), "The fraction is upside down. A wider bend must give less acceleration, not more.", `${num(R)} / ${num(v * v)} = ${num(R / (v * v))}`),
        ],
        typed: { unit: "m/s²", hint: "a = v² / R." },
        solution: [`The velocity arrow keeps its length and turns. For that it takes a = v² / R.`, `${v}² = ${num(v * v)}, and ${num(v * v)} / ${num(R)} = ${num(a)} m/s².`],
        sense: a > 1.1 * g ? `That is ${num(a / g, 2)} times the acceleration of a falling stone.${a > 40 ? " A pilot needs a special suit for this." : ""}` : `A falling stone has 9.8 m/s². This is ${num((100 * a) / g, 2)}% of that.`,
        // Another way: go around in tiny steps and see how much the velocity arrow changes in a short time.
        proof: () => { const dt = R / v / 1000, angle = (v * dt) / R; return Math.hypot(v * Math.cos(angle) - v, v * Math.sin(angle)) / dt; },
      };
      if (level === 2) {
        if (r.chance(0.4)) {
          const limit = r.pick(thing === "train" ? [0.6, 0.8, 1, 1.2] : thing === "jet fighter" ? [40, 50, 60, 80] : thing === "cyclist" ? [3, 4, 5] : [4, 5, 6, 7, 8]), top = Math.sqrt(limit * R), [T] = fit([top], [(x) => x * 3.6, top * 3.6]);
          return {
            question: `${cm(thing)} can hold at most ${limit} m/s² toward the inside of a ${bend}. What is the highest steady speed for a radius of ${num(R)} m?`,
            right: { value: top, why: `v² / R = ${limit}, so v² = ${limit} × ${num(R)} = ${num(limit * R)}, and v = ${T} m/s.` },
            wrong: [
              no("stopped-early", limit * R, "That is v². The root is still missing.", `${limit} × ${num(R)} = ${num(limit * R)}`),
              no("upside-down", Math.sqrt(R / limit), "The fraction is upside down. A stronger grip must allow more speed, not less.", `√(${num(R)} / ${limit}) = ${num(Math.sqrt(R / limit))} m/s`),
              no("grows-evenly", (limit * R) / 2, "You halved it. To undo a square, take the root.", `${num(limit * R)} / 2 = ${num((limit * R) / 2)}`),
            ],
            typed: { unit: "m/s", hint: "Set v² / R equal to what it can hold, and solve for v." },
            solution: [`The ${bend} needs v² / R. At the limit this is ${limit} m/s².`, `So v² = ${limit} × ${num(R)} = ${num(limit * R)}.`, `The root is ${T} m/s, or ${num(top * 3.6)} km/h.`],
            sense: `For twice the speed the radius would have to be four times as large, ${num(4 * R)} m.`,
            proof: () => solve((q) => { const dt = R / q / 1000; return Math.hypot(q * Math.cos(1e-3) - q, q * Math.sin(1e-3)) / dt - limit; }, 0.01, 3000),
          };
        }
        const along = thing === "train" ? r.pick([0.3, 0.4, 0.5, 0.8]) : thing === "jet fighter" ? r.pick([5, 8, 10, 15]) : r.pick([1, 1.5, 2, 2.5, 3, 4]), total = Math.hypot(a, along), brakes = r.chance(0.7), bare = v / R;
        if (total > most * 1.1 || (!brakes && along > (thing === "cyclist" ? 1 : 3))) return null;
        const [A] = fit([a], [(x) => Math.hypot(x, along), total], [(x) => x + along, a + along]), [slip] = fit([bare], [(x) => Math.hypot(x, along), Math.hypot(bare, along)]);
        return {
          question: `${cm(thing)} takes a ${bend} with a radius of ${num(R)} m at ${v} m/s, and at the same time ${brakes ? "brakes" : "speeds up"} at ${along} m/s². How large is the total acceleration at this moment?`,
          right: { value: total, why: `Across the path ${v}² / ${num(R)} = ${A}, along it ${along}. Together √(${A}² + ${along}²) = ${num(total)} m/s².` },
          wrong: [
            no("only-one-part", along, `That is only the part along the path. The ${bend} itself needs an acceleration too.`, `Only the ${brakes ? "braking" : "speeding up"}: ${along} m/s²`),
            no("only-one-part", a, `That is only the part across the path. The ${brakes ? "braking" : "speeding up"} comes on top.`, `${v}² / ${num(R)} = ${A} m/s²`),
            no("arrows-as-numbers", a + along, "The two parts stand at a right angle. Do not add them plainly, use Pythagoras.", `${A} + ${along} = ${num(a + along)} m/s²`),
            no("grows-evenly", Math.hypot(bare, along), "In the part across the path the speed has to be squared.", `${v} / ${num(R)} = ${slip}`, `√(${slip}² + ${along}²) = ${num(Math.hypot(bare, along))} m/s²`),
          ],
          typed: { unit: "m/s²", hint: "Two parts: across the path v² / R, along the path the braking or speeding up. What is the angle between them?" },
          solution: [`Across the path, toward the inside: ${v}² / ${num(R)} = ${A} m/s².`, `Along the path, ${brakes ? "backward" : "forward"}: ${along} m/s².`, `The two stand at a right angle: √(${A}² + ${along}²) = ${num(total)} m/s².`],
          sense: `More than either part and less than both together. The whole of it has to come from ${thing === "jet fighter" ? "the air" : thing === "speedboat" ? "the water" : thing === "skier" ? "the snow" : thing === "train" ? "the rails" : "the tires"}.`,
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
          question: `The tires of a ${ride} can hold a total of ${G} m/s² before they slide. It takes a bend with a radius of ${num(R)} m at ${v} m/s. How hard can it brake there at most without sliding?`,
          right: { value: left, why: `The bend takes ${v}² / ${num(R)} = ${A}. The total of ${G} is the long side, so √(${G}² − ${A}²) = ${num(left)} m/s² are left.` },
          wrong: [
            no("arrows-as-numbers", G - a, "The two parts stand at a right angle, so do not take one from the other plainly. More is left than that.", `${G} − ${A} = ${num(G - a)} m/s²`),
            no("arrows-as-numbers", Math.hypot(G, a), `You took the ${G} as a short side. It is the total, so it is the long side, and what is left must be less.`, `√(${G}² + ${A}²) = ${num(Math.hypot(G, a))} m/s²`),
            no("only-one-part", G, "That would be right on a straight road. In the bend a part of the grip is already in use.", `All ${G} m/s² for the brakes`),
            no("stopped-early", a, "That is what the bend takes. The question asks for what is left for braking.", `${v}² / ${num(R)} = ${A} m/s²`),
          ],
          typed: { unit: "m/s²", hint: `The bend already takes v² / R. Which side of the triangle is the ${G}?` },
          solution: [`The bend takes ${v}² / ${num(R)} = ${A} m/s², toward the inside.`, "Braking points backward, at a right angle to that. The tires feel the long side of the triangle.", `At the limit ${A}² + brake² = ${G}². So brake² = ${num(G * G)} − ${square} = ${num(rest)}.`, `The root is ${num(left)} m/s².`],
          sense: `On a straight road it could be ${G} m/s². ${a / G < 0.6 ? "The bend costs less than you might fear, thanks to the right angle." : "Good drivers brake before the bend, and not in it."}`,
          proof: () => solve((b) => { const dt = 1e-5, angle = (v * dt) / R, w = v - b * dt; return Math.hypot(w * Math.cos(angle) - v, w * Math.sin(angle)) / dt - G; }, 0, G),
        };
      }
      if (kind === 1) {
        const [spin, [Rs, T], note] = r.pick([
          () => ["A child on a merry-go-round sits", [r.pick([2, 2.5, 3, 4]), r.pick([8, 10, 12, 15])], "The child has to hold on a little."] as const,
          () => ["Wet laundry in a spin dryer is", [r.pick([0.2, 0.25, 0.3]), r.pick([0.05, 0.06, 0.08, 0.1])], "No wonder that the water leaves the laundry."] as const,
          () => ["A gondola of a Ferris wheel is", [r.pick([20, 25, 30, 50, 60]), r.pick([150, 200, 300, 400])], "In the gondola nobody feels it."] as const,
          () => ["An astronaut in a training centrifuge sits", [r.pick([6, 7, 8.5, 9]), r.pick([2.4, 2.5, 3, 4])], "It is meant to feel like the launch of a rocket."] as const,
          () => ["The tip of a wind turbine blade is", r.pick([[30, 2.5], [30, 3], [40, 3], [40, 4], [50, 4], [50, 5], [60, 5], [60, 4.5]] as const), "The blade has to be very strong."] as const,
        ])(), vs = (2 * Math.PI * Rs) / T, as = (vs * vs) / Rs, way = 2 * Math.PI * Rs, pace = Rs / T;
        const [V] = fit([vs], [(x) => (x * x) / Rs, as], [(x) => x / Rs, vs / Rs]), [round1] = fit([way], [(x) => x / T, Number(V.replace(",", ""))]), [P] = fit([pace], [(x) => (x * x) / Rs, (pace * pace) / Rs]);
        return {
          question: `${spin} ${Rs} m from the middle. Once around takes ${T} s. How large is the acceleration toward the middle?`,
          right: { value: as, why: `Once around is 2π × ${Rs} = ${round1} m, so v = ${V} m/s. Then v² / R = ${num(as)} m/s².` },
          wrong: [
            no("stopped-early", vs, "That is the speed. Now put it into v² / R.", `2π × ${Rs} / ${T} = ${V} m/s`),
            no("grows-evenly", vs / Rs, "The speed has to be squared.", `${V} / ${Rs} = ${num(vs / Rs)}`),
            no("only-one-part", Rs / (T * T), "You took the radius for the way around. One round is 2π times as long, and that comes in squared.", `v = ${Rs} / ${T} = ${P}`, `${P}² / ${Rs} = ${num(Rs / (T * T))} m/s²`),
            no("speed-is-velocity", 0, "It turns evenly, but its direction changes all the time. That is an acceleration.", "Even motion, no acceleration"),
          ],
          typed: { unit: "m/s²", hint: "First the speed: how long is the way once around, 2π R, and how long does it take?" },
          solution: [`One round is 2π R = 2 × 3.1416 × ${Rs} = ${round1} m long.`, `It takes ${T} seconds, so the speed is ${round1} / ${T} = ${V} m/s.`, `The acceleration is v² / R = ${V}² / ${Rs} = ${num(as)} m/s², toward the middle.`],
          sense: `${as > 1.1 * g ? `That is ${num(as / g, 2)} times the acceleration of a falling stone.` : `A falling stone has 9.8 m/s². This is ${num((100 * as) / g, 2)}% of that.`} ${note}`,
          proof: () => { const dt = T / 100000, w = (2 * Math.PI) / T, at = (q: number) => Rs * Math.cos(w * q); return -(at(dt * 50) - 2 * at(0) + at(-dt * 50)) / (dt * 50) ** 2; },
        };
      }
      const k = r.pick([2, 3, 1.5, 0.5]), j = r.pick([2, 3, 4, 0.5]), f = (k * k) / j, slow = k < 1, wide = j > 1, say = (n: number) => (n === 0.5 ? "half" : times(n));
      // The second ride must be one that can really be made.
      if (!neat(a) || Math.abs(f - 1) < 0.08 || a * f > most * 1.1 || v * k > 1.1 * Math.max(...speeds) || v * k < 0.8 * Math.min(...speeds)) return null;
      const [A] = fit([a], [(x) => x * f, a * f], [(x) => (x * k) / j, (a * k) / j], [(x) => x * k * k * j, a * k * k * j], [(x) => x * k * k, a * k * k], [(x) => x / j, a / j]);
      return {
        question: `${cm(thing)} takes a ${bend} with an acceleration of ${A} m/s². The next ${bend} has ${say(j)} the radius, and the ${thing} takes it at ${say(k)} the speed. How large is the acceleration there?`,
        right: { value: a * f, why: `The speed counts squared: ${k} × ${k} = ${num(k * k)}. The radius stands below the line: divide by ${j}. So it is ${times(f)} as large, ${num(a * f)} m/s².` },
        wrong: [
          no("grows-evenly", (a * k) / j, `The speed is squared in the formula, so its factor ${k} counts twice.`, `${A} × ${k} / ${j} = ${num((a * k) / j)} m/s²`),
          no("upside-down", a * k * k * j, `The radius stands below the line. A ${wide ? "wider" : "tighter"} ${bend} needs ${wide ? "less" : "more"} acceleration, not ${wide ? "more" : "less"}.`, `${A} × ${num(k * k)} × ${j} = ${num(a * k * k * j)} m/s²`),
          no("only-one-part", a * k * k, "You left the new radius out.", `${A} × ${num(k * k)} = ${num(a * k * k)} m/s²`),
          no("only-one-part", a / j, "You left the new speed out.", `${A} / ${j} = ${num(a / j)} m/s²`),
        ],
        typed: { unit: "m/s²", hint: "You do not need v or R. By what factor does v² change, and by what factor R?" },
        solution: ["The formula is v² / R. Neither v nor R is given, but only the factors are needed.", `At ${say(k)} the speed, v² is ${k} × ${k} = ${num(k * k)} times as large.`, `With ${say(j)} the radius, dividing by R makes it ${j === 2 ? "half as large" : wide ? `${j} times smaller` : "twice as large"}.`, `${A} × ${num(k * k)} / ${j} = ${num(a * f)} m/s².`],
        sense: slow ? "Slowing down helps more than anything else in a bend, because the speed counts twice." : wide ? "A wider bend helps, but the higher speed counts twice." : "Faster and tighter at once: both work the same way here, and it adds up quickly.",
        proof: () => { const v2 = v * k, R2 = R * j, dt = R2 / v2 / 1000, q = 1e-3; return Math.hypot(v2 * Math.cos(q) - v2, v2 * Math.sin(q)) / dt; },
      };
    },
  },
  {
    id: "dot-product", name: "A plain number out of two arrows",
    spot: "A force and a step make work, or two arrows are to be multiplied, or you want the angle between them.",
    teach: [
      "Push a heavy cart. Push straight along the way, and every bit of your push counts. Push at a slant, and only the share along the way helps. Push straight down on it, and you may sweat, but you give it no energy. The dot product is the number that knows this: the size of one arrow, times the share of the other one that lies along it.",
      "With parts it is easy to work out. East times east, north times north, up times up, and add. No east times north, because an eastward push gives nothing to a northward step.",
      "A minus is allowed. If the step goes against the push, the push takes energy away instead of giving it.",
      "And it is the same for everybody. Turn the map, and all the parts change, but this sum does not. That is why an energy can be a dot product, and never the product of two single parts.",
    ],
    see: {
      demo: { plot: "turnaxes" },
      guess: "The first number, x′, is the dot product of the arrow with an arrow of length 1 that points Ben's way. The arrow is 4 east and 3 north. For which angle is x′ largest, and for which is it zero?",
      saw: "It is largest at about 37°, where Ben looks along the arrow. There it is the whole length, 5. It is zero at about 127°, a right angle farther on, and beyond that it is negative. That is the cosine in A B cos θ.",
    },
    plan: [
      "Are the parts given? Multiply matching parts, with their signs, and add.",
      "Are the lengths and the angle given? Use A B cos θ.",
      "Are both known? Then you can find the angle: cos θ = A · B / (A B).",
      "Zero means a right angle, and a minus means that they point more against each other than along.",
      "Check: the size can never be more than the two lengths multiplied.",
    ],
    say: {
      ask: "I carry a heavy suitcase along a level platform. I get tired, but physics says I do no work on it. How can that be?",
      points: ["Work is the dot product of force and step", "Your force on the suitcase points up", "The step points along the platform, at a right angle", "The cosine of a right angle is zero, so the suitcase gains no energy"],
      model: "Work here means energy that goes into the suitcase. My force on it points up, and the step points along the platform. The two stand at a right angle, so their dot product is zero. The suitcase is neither faster nor higher in the end. I do get tired, but that energy turns into heat in my muscles and not into the suitcase.",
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
          right: { value: W, why: `Matching parts: ${num(a)} × ${br(c)} + ${br(b)} × ${br(d)} = ${num(a * c)} ${plus(b * d)} = ${num(W)} J.` },
          wrong: [
            no("lost-direction", Math.abs(a * c) + Math.abs(b * d), "The signs got lost. West and south are minus, and minus times plus is minus.", `${Math.abs(a)} × ${Math.abs(c)} + ${Math.abs(b)} × ${Math.abs(d)} = ${num(Math.abs(a * c) + Math.abs(b * d))}`),
            no("arrows-as-numbers", Math.hypot(a, b) * Math.hypot(c, d), "You multiplied the two lengths. That is right only when force and step point the same way.", `√(${Math.abs(a)}² + ${Math.abs(b)}²) = ${num(Math.hypot(a, b))} and √(${Math.abs(c)}² + ${Math.abs(d)}²) = ${num(Math.hypot(c, d))}`, `Multiplied: ${num(Math.hypot(a, b) * Math.hypot(c, d))}`),
            no("only-one-part", a * c, "That is only the part along east and west. North and south give a part as well.", `${num(a)} × ${br(c)} = ${num(a * c)}`),
            no("wrong-share", a * d + b * c, "You multiplied east with north. Only matching parts belong together.", `${num(a)} × ${br(d)} ${plus(b)} × ${br(c)} = ${num(a * d + b * c)}`),
          ],
          typed: { unit: "J", hint: "Multiply matching parts and add. West and south are minus." },
          solution: [`East and north are plus. The force is (${num(a)}, ${num(b)}) and the step is (${num(c)}, ${num(d)}).`, `East with east: ${num(a)} × ${br(c)} = ${num(a * c)}. North with north: ${num(b)} × ${br(d)} = ${num(b * d)}.`, `Together ${num(a * c)} ${plus(b * d)} = ${num(W)} J.`],
          sense: W > 0 ? "It is positive, so on the whole the force helps the motion along." : "The minus says that the force works against the motion and takes energy out of it.",
          // Another way: turn the map along the step. Then the step has one part only.
          proof: () => { const t = Math.atan2(d, c); return turnMap(a, b, t)[0] * turnMap(c, d, t)[0]; },
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const [deg, cos] = r.pick([[20, 0.94], [25, 0.906], [30, 0.866], [35, 0.819], [40, 0.766], [45, 0.707], [60, 0.5]] as const), s = r.pick([5, 8, 10, 12, 15, 20, 25, 30, 40, 50]), sin = Math.sin((deg * Math.PI) / 180);
          const [what, verb, against, forces] = r.pick([["A child pulls a sled over level snow. The rope slants up", "pulls", false, [30, 40, 50, 60, 80]], ["Someone pulls a suitcase on wheels along a platform. The handle slants up", "pulls", false, [20, 25, 30, 40, 50]], ["Someone pushes a lawn mower over a lawn. The handle slants down", "pushes", false, [60, 80, 100, 120, 150]], ["A horse on the path beside a canal pulls a barge. The rope slants off to the side", "pulls", false, [300, 400, 500, 600]], ["A cyclist rides along a straight road against a strong wind. It comes from ahead, but from the side as well,", "pushes", true, [20, 30, 40, 50]]] as const), F = r.pick(forces), [S] = fit([sin], [(x) => F * s * x, F * s * sin], [(x) => F * x, F * sin]), W = (against ? -1 : 1) * F * s * cos;
          return {
            question: `${what} at an angle of ${deg}°${against ? " to the road" : ""}, and ${verb} with ${F} N. How much work does this force do over ${s} m of the way? The cosine of ${deg}° is ${cos}, the sine is ${S}.${against ? " Give the sign as well." : ""}`,
            right: { value: W, why: `Only the share along the way counts: ${F} × ${cos} = ${num(F * cos)} N${against ? ", and it points against the motion" : ""}. Over ${s} m that is ${num(W)} J.` },
            wrong: [
              no("arrows-as-numbers", F * s * Math.sign(W), "You multiplied the sizes and left out the angle. Only a share of the force lies along the way.", `${num(Math.sign(W) * F)} × ${s} = ${num(Math.sign(W) * F * s)} J`),
              no("wrong-share", F * s * sin * Math.sign(W), "The sine gives the share square to the way. Along the way it is the cosine.", `${num(Math.sign(W) * F)} × ${s} × ${S} = ${num(Math.sign(W) * F * s * sin)} J`),
              ...(against ? [no("lost-direction", -W, "The size is right. But the wind blows against the motion, so it takes energy away.", `${F} × ${s} × ${cos} = ${num(-W)} J`)] : [no("stopped-early", F * cos, `That is the share of the force along the way, in newtons. Multiply it by the ${s} m.`, `${F} × ${cos} = ${num(F * cos)}`)]),
              no("upside-down", (F * s * Math.sign(W)) / cos, "A share cannot be more than the whole. Multiply by the cosine instead of dividing by it.", `${num(Math.sign(W) * F)} × ${s} / ${cos} = ${num((Math.sign(W) * F * s) / cos)} J`),
            ],
            typed: { unit: "J", hint: "Work = force × distance × cosine of the angle between them." },
            solution: [`Work is the dot product of force and step: F d cos θ.`, `The share of the force along the way is ${F} × ${cos} = ${num(F * cos)} N${against ? ", backward" : ""}.`, `Over ${s} m that makes ${num(F * cos)} × ${s} = ${num(Math.abs(W))} J${against ? `. The force points against the motion, so it is ${num(W)} J` : ""}.`],
            sense: `The other share, ${num(F * sin)} N, stands square to the way and does no work at all.`,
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
            no("stopped-early", dot, "That is the dot product. Divide it by the two lengths to get the cosine. A cosine is never more than 1.", `${num(p * u)} ${plus(q * w)} = ${num(dot)}`),
            no("lost-direction", (Math.abs(p * u) + Math.abs(q * w)) / (A * B), "The signs got lost.", `(${Math.abs(p * u)} + ${Math.abs(q * w)}) / ${A * B} = ${num((Math.abs(p * u) + Math.abs(q * w)) / (A * B))}`),
            no("arrows-as-numbers", dot / (A + B), "The two lengths have to be multiplied, not added.", `${num(dot)} / (${A} + ${B}) = ${num(dot / (A + B))}`),
            no("only-one-part", (p * u) / (A * B), "That is only the east parts. The north parts belong to it as well.", `${num(p * u)} / ${A * B} = ${num((p * u) / (A * B))}`),
          ],
          typed: { unit: "", hint: "There are two ways to work out the dot product: with the parts, and as A B cos θ. Set them equal." },
          solution: [`With the parts: ${num(p)} × ${br(u)} + ${br(q)} × ${num(w)} = ${num(p * u)} ${plus(q * w)} = ${num(dot)}.`, `The lengths are √(${a}² + ${b}²) = ${A} and √(${c}² + ${d}²) = ${B}.`, `The dot product is also ${A} × ${B} × cos θ. So cos θ = ${num(dot)} / ${A * B} = ${num(cos)}.`],
          sense: cos < 0 ? "Below zero, so the angle is larger than a right angle. The two point more against each other than along." : cos > 0.8 ? "Close to 1, so the two point in nearly the same direction." : "Between 0 and 1, so the angle is smaller than a right angle.",
          proof: () => Math.cos(Math.atan2(q, p) - Math.atan2(w, u)),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const a = r.not(-9, 9, [0]), b = r.not(-9, 9, [0]), c = r.not(-9, 9, [0]), d = (-a * c) / b, [story, unit, ask, asked] = r.pick([
          ["A hiker's map shows a slope that goes straight up along the arrow", "m", "A level path crosses the slope square to this arrow. On it you go", "your step"],
          ["A force on a skater has the parts", "N", "The skater moves so that this force does no work. The step goes", "the step"],
          ["The wind has the parts", "m/s", "A boat wants to sail exactly square to the wind. Its velocity goes", "the velocity of the boat"],
          ["One wall of a house runs along the arrow", "m", "The next wall stands square to it. It goes", "this next wall"],
        ] as const), u2 = unit === "N" ? "m" : unit;
        if (Math.abs(d) < 0.3 || Math.abs(d) > (unit === "m/s" ? 12 : 30) || !neat(d, 1)) return null;
        return {
          question: `${story} (${num(a)}, ${num(b)}) in ${unit}, east and north. ${ask} ${Math.abs(c)} ${u2} to the ${c < 0 ? "west" : "east"}. What is the north part of ${asked}, with its sign?`,
          right: { value: d, why: `Square means that the dot product is zero: ${num(a)} × ${br(c)} + ${br(b)} × y = 0. So y = ${num(-a * c)} / ${br(b)} = ${num(d)} ${u2}.` },
          wrong: [
            no("lost-direction", -d, "The size is right. But the two products have to cancel, so they need opposite signs.", `${num(a * c)} / ${br(b)} = ${num(-d)}`),
            no("wrong-share", (-b * c) / a, "East belongs with east and north with north. You paired them the other way.", `y = −${br(b)} × ${br(c)} / ${br(a)} = ${num((-b * c) / a)}`),
            no("stopped-early", -a * c, `That is what the north parts have to make together. Divide it by the ${num(b)}.`, `${num(-a * c)}`),
          ],
          typed: { unit: u2, hint: "When two arrows stand at a right angle, their dot product is zero." },
          solution: ["At a right angle the cosine is zero, so the dot product is zero.", `Matching parts: ${num(a)} × ${br(c)} + ${br(b)} × y = 0.`, `So ${br(b)} × y = ${num(-a * c)}, and y = ${num(d)} ${u2}.`],
          sense: `Check it: ${num(a * c)} ${plus(b * d)} = 0.`,
          proof: () => { const [x, y] = turnMap(a, b, -Math.PI / 2); return (y * c) / x; },
        };
      }
      if (kind === 1) {
        const p = r.int(4, 15), q = r.int(4, 15), S = r.int(Math.abs(p - q) + 1, p + q - 1), dot = (S * S - p * p - q * q) / 2, [names, unit, squared] = r.pick([["Two ropes pull on a post with", "N", "N²"], ["Two steps are", "m", "m²"], ["Two winds would push a balloon with", "m/s", "m²/s²"]] as const);
        if (Math.abs(dot) < 2) return null;
        return {
          question: `${names} ${p} ${unit} and ${q} ${unit}. Their sum, as an arrow, has the length ${S} ${unit}. What is their dot product?`,
          right: { value: dot, why: `The square of the length of the sum is A² + B² + 2 A · B. So ${S * S} = ${p * p} + ${q * q} + 2 A · B, and A · B = ${num(dot)}.` },
          wrong: [
            no("arrows-as-numbers", p * q, "The product of the two lengths is right only when they point the same way. Then the sum would be as long as both together.", `${p} × ${q} = ${p * q}`),
            no("stopped-early", 2 * dot, "That is twice the dot product. In the square of a sum the mixed part comes twice.", `${S * S} − ${p * p} − ${q * q} = ${num(2 * dot)}`),
            no("lost-direction", -dot, "The size is right. Look at the sign: what is left when both squares are taken away from the square of the sum?", `(${p * p} + ${q * q} − ${S * S}) / 2 = ${num(-dot)}`),
          ],
          typed: { unit: squared, hint: "Dot the sum with itself: (A + B) · (A + B) = A · A + B · B + 2 A · B." },
          solution: ["Dot the sum with itself, and you get the square of its length.", `Multiply it out: (A + B) · (A + B) = A · A + B · B + 2 A · B.`, `With the lengths: ${S * S} = ${p * p} + ${q * q} + 2 A · B.`, `So 2 A · B = ${num(2 * dot)}, and A · B = ${num(dot)}.`],
          sense: `At a right angle the sum would be √(${p}² + ${q}²) = ${num(Math.hypot(p, q))} ${unit} long. It is ${dot > 0 ? "longer, so the two point partly the same way, and the plus sign fits" : "shorter, so the two point partly against each other, and the minus sign fits"}.`,
          proof: () => { const t = solve((o) => S - lengthOf(p + q * Math.cos(o), q * Math.sin(o)), 0, Math.PI); return p * q * Math.cos(t); },
        };
      }
      const m = r.pick([0.5, 1, 2, 3, 4, 60, 80]), big = m > 20, [vx, vy] = big ? [r.int(1, 6), r.int(1, 6)] : [r.int(2, 12), r.int(-9, 9)], u = big ? r.pick([1, 2, 3, 4]) : r.pick([2, 3, 4, 5, 6, 8, 10]), way = r.pick([1, 1, -1]), U = u * way, ground = (m * (vx * vx + vy * vy)) / 2, seen = (m * ((vx - U) ** 2 + vy * vy)) / 2, thing = big ? "skater" : "ball", plain = Math.hypot(vx, vy) - u, own = (m * u * u) / 2;
      if (vy === 0 || seen < 1) return null;
      const [S] = fit([plain], [(x) => (m * x * x) / 2, (m * plain * plain) / 2]);
      if (num((m * Number(S.replace("−", "-")) ** 2) / 2) !== num((m * plain * plain) / 2)) return null;
      return {
        question: `${cm(thing)} of ${m} kg moves with the velocity (${vx}, ${num(vy)}) m/s, east and north. How large is its movement energy for someone in a train that goes ${way > 0 ? "east" : "west"} at ${u} m/s?`,
        right: { value: seen, why: `From the train the velocity is (${num(vx - U)}, ${num(vy)}). Dotted with itself that is ${num((vx - U) ** 2)} + ${num(vy * vy)} = ${num((vx - U) ** 2 + vy * vy)}, and ½ × ${m} × ${num((vx - U) ** 2 + vy * vy)} = ${num(seen)} J.` },
        wrong: [
          no("map-is-the-thing", ground, "That is the energy seen from the ground. Someone in the train sees another velocity.", `½ × ${m} × (${vx}² + ${Math.abs(vy)}²) = ${num(ground)} J`),
          no("arrows-as-numbers", (m * plain ** 2) / 2, "You took one speed from the other, as plain numbers. Velocities are arrows: subtract part by part.", `√(${vx}² + ${Math.abs(vy)}²) − ${u} = ${S}`, `½ × ${m} × ${plain < 0 ? `(${S})` : S}² = ${num((m * plain ** 2) / 2)} J`),
          ...(ground > own ? [no("arrows-as-numbers", ground - own, "Energies do not subtract like that. The mixed term u · (m v) is missing.", `${num(ground)} − ½ × ${m} × ${u}² = ${num(ground - own)} J`)] : []),
          no("lost-direction", (m * ((vx + U) ** 2 + vy * vy)) / 2, `The velocity of the train has to be subtracted, with its sign.`, `${vx} ${plus(U)} = ${num(vx + U)}`, `½ × ${m} × (${num((vx + U) ** 2)} + ${num(vy * vy)}) = ${num((m * ((vx + U) ** 2 + vy * vy)) / 2)} J`),
        ],
        typed: { unit: "J", hint: "First find the velocity as seen from the train, part by part. Then ½ m v · v." },
        solution: [
          `The train has the velocity (${num(U)}, 0). Seen from it, the ${thing} has (${vx} − ${br(U)}, ${num(vy)}) = (${num(vx - U)}, ${num(vy)}).`,
          `v² is this arrow dotted with itself: ${num((vx - U) ** 2)} + ${num(vy * vy)} = ${num((vx - U) ** 2 + vy * vy)}.`,
          `½ × ${m} × ${num((vx - U) ** 2 + vy * vy)} = ${num(seen)} J.`,
          `The long way gives the same: ½ m v² − u · (m v) + ½ m u² = ${num(ground)} ${plus(-U * m * vx)} + ${num((m * u * u) / 2)} = ${num(seen)} J.`,
        ],
        sense: `On the ground it is ${num(ground)} J. Both are right. Movement energy depends on who looks, but everybody finds that the total before and after a crash agrees, once heat is counted.`,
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
      solution: ["Ask what makes the sand run. It is the pull of the Earth, so the Earth belongs to the experiment.", "The glass was turned, and the Earth was not. So only one part of the experiment was turned, and it is no wonder that the result changed.", "For a fair test, glass and Earth would have to be turned together. Then the sand runs exactly as before."],
      sense: "People in Australia hold their hourglasses upside down compared with yours, and their sand runs too.",
    },
    // On Ana's map a walk is 7 m east and 24 m north.
    "1avtca0": {
      idea: "turned-map", level: 1,
      typed: [
        no("arrows-as-numbers", 16, "You kept the sum of the two numbers. What stays the same is the sum of their squares.", "7 + 24 = 31", "31 − 15 = 16 m"),
        no("stopped-early", 25, "25 m is the length of the whole walk. The first part, 15 m, still has to be taken away, with squares.", "√625 = 25 m"),
        no("stopped-early", 400, "That is the square of the number. The root is still missing.", "625 − 225 = 400"),
        no("arrows-as-numbers", 10, "You took 15 from the length. But the two parts and the length are the sides of a right triangle, so it goes with squares.", "25 − 15 = 10 m"),
      ],
      solution: ["Turning the map does not change the walk, so both must find the same length.", "Ana: 7² + 24² = 49 + 576 = 625, so the walk is 25 m long.", "Ben: 15² + y′² = 625, so y′² = 625 − 225 = 400.", "The root of 400 is 20, and the question says that it is positive: 20 m."],
      sense: "15, 20 and 25 make a right triangle, just as 7, 24 and 25 do. And no part is longer than the walk itself.",
    },
    // Which of these is a vector?
    "5sgr4x": {
      idea: "arrow-or-number", level: 1, options: [{ mistake: "speed-is-velocity" }, { mistake: "any-list" }, null],
      solution: ["Ask of each one: do I also have to say which way?", "Speedometer: no. It shows only how fast. The arrow of the velocity would need the direction too.", "Temperature, pressure and humidity: three numbers, but none of them points anywhere, and none changes when you turn the map.", "Wind: yes. \"20 km/h from the west\" has a size and a direction."],
      sense: "On weather maps the wind is drawn as small arrows, and the temperature is written as a number.",
    },
    // You walk 5 m east, then 8 m north, then 1 m east.
    z5pz9n: {
      idea: "tip-to-tail", level: 1,
      typed: [
        no("arrows-as-numbers", 14, "That is the length of the way you walked. In a straight line it is less, because you turned corners.", "5 + 8 + 1 = 14 m"),
        no("only-one-part", 9.434, "You left out the last meter to the east.", "√(5² + 8²) = √89 = 9.43 m"),
        no("stopped-early", 100, "That is the square of the distance. The root is still missing.", "6² + 8² = 100"),
        no("only-one-part", 8, "That is only how far north you got. You are also 6 m to the east.", "Only the way north: 8 m"),
      ],
      solution: ["Put the steps in the same direction together: 5 + 1 = 6 m to the east. The order makes no difference.", "To the north it is 8 m.", "East and north stand at a right angle: √(6² + 8²) = √100 = 10 m."],
      sense: "More than the 8 m to the north alone, and less than the 14 m of the walk.",
    },
    // A ball hits a wall straight on at 5 m/s and bounces straight back at 5 m/s.
    juthwp: {
      idea: "change-of-arrow", level: 1, options: [{ mistake: "speed-is-velocity", work: ["5 − 5 = 0 m/s"] }, { mistake: "only-one-part", work: ["From 0 to 5: 5 m/s"] }, null],
      solution: ["Count away from the wall as plus. Before, the velocity is −5 m/s. After, it is +5 m/s.", "Change = new minus old = 5 − (−5) = 10 m/s, away from the wall.", "In words: the wall first had to take away the 5 m/s toward it, and then give 5 m/s the other way."],
      sense: "So this bounce is twice the change of a stop. A ball that stuck to the wall would have changed by only 5 m/s.",
    },
    // A car goes around a bend at a steady 20 m/s. Is it accelerating?
    bw8y7f: {
      idea: "change-of-arrow", level: 2, options: [null, { mistake: "speed-is-velocity" }, { mistake: "speed-is-velocity" }],
      solution: ["Acceleration is any change of the velocity arrow, divided by the time.", "In the bend the arrow keeps its length, 20 m/s, but it turns. So the arrow after a second is not the arrow from before.", "The change points to the inside of the bend. The road has to push the car that way, through the tires."],
      sense: "On ice the road cannot push sideways. Then the arrow does not turn, and the car goes straight on.",
    },
    // A car goes at 20 m/s around a bend of radius 100 m, and at the same time it brakes at 3 m/s².
    onomai: {
      idea: "turning", level: 2,
      typed: [
        no("only-one-part", 3, "That is only the braking. The bend itself needs an acceleration too.", "Only along the path: 3 m/s²"),
        no("only-one-part", 4, "That is only the part across the path, for the bend. The braking comes on top.", "20² / 100 = 4 m/s²"),
        no("arrows-as-numbers", 7, "The two parts stand at a right angle. Do not add them plainly, use Pythagoras.", "4 + 3 = 7 m/s²"),
        no("stopped-early", 25, "That is the square of the acceleration. The root is still missing.", "4² + 3² = 25"),
      ],
      solution: ["Across the path, toward the inside: v² / R = 20² / 100 = 4 m/s².", "Along the path, backward: 3 m/s².", "The two stand at a right angle: √(4² + 3²) = √25 = 5 m/s²."],
      sense: "On a dry road tires can hold 7 or 8 m/s². On a wet one 5 may already be too much.",
    },
    // A force has parts 3 N east and 4 N north. It acts on a sled that moves 10 m east and 5 m south.
    l79y87: {
      idea: "dot-product", level: 1,
      typed: [
        no("lost-direction", 50, "South is minus north. The northward push works against this part of the motion.", "3 × 10 + 4 × 5 = 50 J"),
        no("arrows-as-numbers", 55.9, "You multiplied the two lengths. That is right only when force and step point the same way.", "√(3² + 4²) = 5 and √(10² + 5²) = 11.18", "5 × 11.18 = 55.9 J"),
        no("only-one-part", 30, "That is only the part along east. The north part of the force takes some of it away again.", "3 × 10 = 30 J"),
        no("wrong-share", 25, "You multiplied east with north. Only matching parts belong together.", "4 × 10 − 3 × 5 = 25 J"),
      ],
      solution: ["Give the parts their signs. The force is (3, 4) and the step is (10, −5), because south is minus north.", "East with east: 3 × 10 = 30. North with north: 4 × (−5) = −20.", "Together 30 − 20 = 10 J."],
      sense: "It is small, because force and step stand nearly at a right angle. At most it could have been 5 × 11.2 = 56 J.",
    },
    // Here are three made-up laws. Which one could hold for everybody, whichever way they face?
    "1mtov1v": {
      idea: "arrow-or-number", level: 2, options: [{ mistake: "one-part-law" }, null, { mistake: "one-part-law" }],
      solution: ["Turn the map in your mind, and look at both sides of each law.", "East part of a force = temperature: the left side changes and the right side does not. It cannot stay true.", "Energy = east part × east part: the energy is the same for all, but this product changes with the map. It cannot stay true either.", "Force = number × velocity: an arrow on each side, and both turn together. If it holds on one map, it holds on all."],
      sense: "It need not be true. But it is the only one of the three that has a chance.",
    },
  },
};
