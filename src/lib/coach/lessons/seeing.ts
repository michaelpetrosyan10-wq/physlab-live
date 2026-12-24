/** The coach for "How eyes see". See README.md in the folder above. */
import { type Case, fromCases, solve } from "../tools";
import type { Random } from "../random";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { capital, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "eye-is-camera", habit: "picture", name: "Took the eye for a camera",
    thinking: "What you see looks sharp, colored and complete everywhere. So it seems that the eye hands over a finished picture, and that all that is left to do is to look at it.",
    why: [
      "Look at one word in the middle of this line and keep your eyes there. Now try to read the words at the two ends. You cannot. Only a patch about as wide as your thumb at arm's length is really sharp. The rest is filled in as your eyes jump about.",
      "The numbers say the same. About a hundred million light cells sit in each eye, and only about a million fibers leave it. A full picture could not get through. What goes to the brain are short reports: an edge here, something moving there, redder on this side.",
    ],
    fix: "Ask what the cells at that place report, and then what the brain can make of these reports.",
    always: "The eye sends reports, not a picture. Ask what was reported.",
  },
  {
    id: "one-eye-one-side", habit: "names", name: "Gave each side of the brain one eye",
    thinking: "There are two eyes and two halves of the brain, and you have heard that wires cross over in the head. So it is natural to pair them up: one eye, one half.",
    why: [
      "Cover one eye and look at a point straight ahead. You still see what is to the left of the point and what is to the right of it. So one eye alone reaches both halves of the brain. If each half had its own eye, half of your brain would now be in the dark.",
      "What gets sorted is the view, not the eyes. Where the two cables meet, half of the fibers of each eye go over to the other side. After that, everything about the right half of the world runs on the left, from both eyes.",
    ],
    fix: "Ask which half of the view it is about. Which eye it came through matters only before the cables meet.",
    always: "The brain divides the view, not the eyes.",
  },
  {
    id: "forgot-flip", habit: "direction", name: "Forgot that the image is turned around",
    thinking: "What lies on one side should be caught on that same side. Looking out of a window works like that: you see a thing through the piece of glass that is on its side.",
    why: [
      "Prick a hole in a card and hold it between a candle and a white wall in a dark room. The flame appears upside down. Move the candle to the right, and its spot on the wall moves to the left. Light runs straight, so at a small hole all the lines cross.",
      "Your pupil is such a hole. What lies on your right lands on the left half of the retina, in both eyes, and what is above lands below.",
    ],
    fix: "Draw the pupil as a point. Run a straight line from the thing through this point to the back of the eye.",
    always: "Through the pupil everything changes sides: right to left, up to down.",
  },
  {
    id: "everyday-reason", habit: "everyday", name: "Took a reason from daily life",
    thinking: "The reason you chose is a good one in daily life. Eyes do get tired, stars do twinkle, thin things do break, and walls do send light back. It sounds familiar, and so there seems to be no need to look further.",
    why: [
      "A reason has to fit the whole story. If the eye were tired, the star would not come back at once when you look a little to the side. If the star were flickering, it would come and go wherever you look. So neither can be the cause.",
      "Change one thing and ask what your reason then predicts. Nearly all surprises of seeing come from how the cells are wired, or from the light being a wave, and such reasons pass the test.",
    ],
    fix: "Before you accept a reason, ask what else would have to happen if it were true, and whether that is seen.",
    always: "What else would my reason predict? Does that happen?",
  },
  {
    id: "straight-is-best", habit: "everyday", name: "Trusted the center of the eye with everything",
    thinking: "All day long you look straight at whatever you want to see, and it works. In good light it is right, because the center has the sharpest sight. So the center seems to be the best place for every task.",
    why: [
      "On a dark night pick a star that you can only just see. Look straight at it, and it goes out. Look at a point beside it, and it is back. You can do this as often as you like.",
      "The center is packed with cones, each with nearly its own line. That is good for detail, but cones need a lot of light. The rods, which can answer to a single photon, begin only some way outside the center.",
    ],
    fix: "Ask what the task needs. Fine detail and color: the center. Very little light: a place beside it.",
    always: "Detail: look straight at it. Faint light: look beside it.",
  },
  {
    id: "narrower-is-sharper", habit: "limits", name: "Thought finer is always sharper",
    thinking: "More and finer dots make a better picture. On a screen that is true, and it is true for an eye of tubes as well, as long as the tubes are wide.",
    why: [
      "Hold two fingers close together in front of one eye and look at a lamp through the gap. Now close the gap slowly. Just before it shuts, the light does not get sharper. It smears out sideways. A wave that is squeezed through a narrow opening spreads.",
      "Take it to the extreme. A tube as narrow as one wavelength would collect light from a cone about 57° wide. Its neighbors would see nearly the same piece of the world, and the picture would be one gray blur.",
    ],
    fix: "Always look at both blurs: the width of a tube, which shrinks, and the spreading of the light, which grows.",
    always: "Narrow helps until the waves spread. Count both blurs.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Let it grow evenly",
    thinking: "Twice as much of one thing, twice as much of the other, and equal steps for equal steps. For most things that you buy or carry this is true, so it is the first thing anybody would try.",
    why: [
      "A square garden with four times the area has sides only twice as long. The tubes of an insect's eye are like that: their width squared goes with the size of the eye, so the width goes with the root.",
      "Focusing is different again. It goes with one over the distance. From 1 m to 50 cm your eye must add 1 per meter. From 50 cm to 25 cm it must add 2, though the thing has moved only half as far.",
    ],
    fix: "Write down the rule first and see how the thing you change stands in it: under a root, below the line, or as a power of ten.",
    always: "Find its place in the rule before you double anything.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped at another number",
    thinking: "Your number is a true one, and it belongs to this problem. But it is not the one that was asked for. It comes from the middle of the way or stands beside it, and it feels like the answer because it took some work to get there.",
    why: [
      "Say what the number is, and you notice it. For an eye of radius 1,000 millionths of a meter, λ r = 400 is the square of a width. A tube 400 millionths wide would be nearly half as wide as the eye is deep. Only a few dozen would fit on it, and a real eye has thousands.",
      "It is the same with chances. If there are 45 pairs, 45 is a number of pairs. It says nothing yet about how often one of them shares a rod.",
    ],
    fix: "Give your last number a name and a unit, and compare that with the last sentence of the question.",
    always: "Name your last number. Is it what was asked?",
  },
  {
    id: "one-part-only", habit: "part", name: "Left out one part",
    thinking: "What you used is right as far as it goes. One more thing belongs to it, and it is easy to pass over, because the question mentions it quietly or leaves it to you to remember.",
    why: [
      "Test a rule on a case where you know the answer. White paper gives 10, 10 and 10. The second color cell takes the blue signal twice: 10 + 10 − 20 = 0, no color. Take the blue only once, and plain white paper would report 10 and look yellow.",
      "Or take a cell that listens to a whole row and needs most of it. If one dot were enough, it would answer to every spot and every line at any tilt. Then its answer would tell the brain nothing.",
    ],
    fix: "Go through the rule piece by piece and point at each piece in the question.",
    always: "Tick off every piece of the rule before you answer.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Lost a minus sign",
    thinking: "The sizes are right, and one of them went in with the wrong sign. In the text, a share that is taken away looks just like a share that is added.",
    why: [
      "Neighbors hold a cell back. If they helped it instead, the cell deep inside the bright side would report most, and an edge would fade instead of standing out. Look at the border of any shadow: it stands out.",
      "The color cells need their minus as well. It is what lets white paper come out as zero. With only plus signs, every light would look yellowish, white paper too.",
    ],
    fix: "Before you put in numbers, write the rule with its signs, and say in words what each sign does.",
    always: "Holding back means minus. Write the sign before the number.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers and turned the rule over: below the line instead of above it. When a rule has one over something in it, that happens quickly.",
    why: [
      "Try an extreme. Something very close to your eye must be hard work. At a tenth of a meter, 1 ÷ 0.1 is 10, which is a lot. The other way around you would get 0.1, hardly anything. So the distance belongs below the line.",
      "The same with rods. The more rods there are, the more rarely two photons meet in one of them. So the number of rods belongs below the line too.",
    ],
    fix: "Ask in words: if this gets larger, should the answer get larger or smaller? Then place it above or below the line.",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "lost-unit", habit: "units", name: "Lost a unit on the way",
    thinking: "Everything about eyes comes in a different unit: books in centimeters, eyes in millimeters, tubes in millionths of a meter, angles in degrees. The bare numbers look alike, so one slips through as it stands.",
    why: [
      "1 ÷ 25 per centimeter and 1 ÷ 0.25 per meter are the same thing. But 0.04 per meter is the power for something 25 meters away. Nobody holds a book there.",
      "One millimeter is 1,000 millionths of a meter. Forget that, and an insect gets tubes hardly wider than a single wave of light. A quick look at the size of the answer gives it away.",
    ],
    fix: "Before you calculate, write every length in one and the same unit. At the end, turn the answer into the unit that is asked for.",
    always: "First bring all lengths into one unit. Then calculate.",
  },
  {
    id: "photons-not-pairs", habit: "names", name: "Counted single hits instead of pairs",
    thinking: "Photons, people and letters are easy to see and to count. Pairs are not, and the question may not even mention them. So you went on with the number of things, as if each of them could take part in only one meeting.",
    why: [
      "Think of birthdays. With 23 people in a room, the chance that two of them share one is about a half. Yet 23 out of 365 days is only 6%. What counts is how many pairs there are, and 23 people make 253 of them.",
      "You can count pairs as handshakes. Of 4 people the first shakes 3 hands, the next 2 new ones, the next 1. That makes 6, more than there are people.",
    ],
    fix: "A meeting needs two. Count the pairs first: each one with all the others, and then half of that.",
    always: "Two must meet, so count handshakes, not people.",
  },
  {
    id: "color-in-light", habit: "names", name: "Looked for the color in the light",
    thinking: "Red light looks red, and it comes from the red thing into your eye. So color seems to be something that travels in the light and stays what it is.",
    why: [
      "Carry a white shirt from the sunshine to a lamp in the evening. The light that comes from it is now much more orange, and you still call the shirt white. A camera with a fixed setting shows how orange it has become.",
      "Or stare at something red, and then at a white wall. The light from the wall is the same as before. Only your cones have changed, and yet you see a color.",
    ],
    fix: "Write down what each kind of cone reports, and then compare the reports. The comparison is the color.",
    always: "Color is a comparison between signals, not a thing in the light.",
  },
  {
    id: "stronger-is-bigger", habit: "names", name: "Thought strong light gets through anywhere",
    thinking: "Turn up the volume, and even a weak voice is heard. So a strong light ought to send a strong signal, and if it is strong enough, it should set any cell going.",
    why: [
      "A nerve knocks, and all its knocks are equally loud. A stronger light gives more knocks in each second, never louder ones. Connect a fiber to a loudspeaker and you hear it: the clicks come faster, and that is all.",
      "And cells wait for a pattern. A cell that needs a whole row is like a door with ten locks. One key opens one lock, however large the key is.",
    ],
    fix: "Ask two things. How many pulses come each second? And is this the pattern the cell is waiting for?",
    always: "Stronger means more pulses, not bigger ones, and never a different pattern.",
  },
  {
    id: "whole-for-change", habit: "change", name: "Took the whole for the change",
    thinking: "You worked out what the near thing needs. When you start from a far mountain, that is also how much must be added, so the two are easily taken for one.",
    why: [
      "You look from a screen at 50 cm to a keyboard at 40 cm. For the screen your eye already adds 2 per meter. The keyboard needs 2.5. Only 0.5 is new. If all 2.5 had to be added, a small glance down would be as much work as coming from the horizon.",
      "It is like climbing stairs. To go from the 4th floor to the 5th, you climb one floor and not five.",
    ],
    fix: "Write down two numbers, one for before and one for after. The change is the difference.",
    always: "Change means after minus before. Write down both.",
  },
];

const other = (side: string) => (side === "left" ? "right" : "left");
/** "3" or "−3" in brackets, for the middle of a sum. */
const inside = (n: number) => (n < 0 ? `(${num(n)})` : num(n));
/** Below a line a number with a power of ten needs brackets: 6 / (2 × 10⁻⁷). */
const below = (n: number) => (num(n).includes("×") ? `(${num(n)})` : num(n));

/** Height at which a ray lands on the retina, 2 cm behind the lens. It leaves a dot on the axis and meets the eye 1 mm above it. Zero means sharp. */
const lands = (meters: number, power: number) => { const y = 0.001; return y + (y / meters - y * power) * 0.02; };
/** The power that brings something so far away to a sharp point, found by trying. */
const powerFor = (meters: number) => solve((p) => -lands(meters, p), 1, 400);
const FAR = 1e12;

const FARS = ["a mountain", "a ship on the horizon", "the Moon", "a distant church tower", "a cloud", "the stars"] as const;
const NEARS = [["a splinter in a finger", [10, 12.5, 16]], ["the eye of a needle", [12.5, 16, 20]], ["a book", [25, 32, 40]], ["a phone", [20, 25, 32]], ["a sheet of music", [50, 62.5]], ["a computer screen", [50, 62.5, 80]], ["the television", [200, 250, 400]]] as const;

/** Focusing: what the eye must add. */
function focusProblem(r: Random, level: Level): Made | null {
  const who = r.pick(PEOPLE), per = "per meter";
  if (level === 1) {
    if (r.chance(0.6)) {
      const far = r.pick(FARS), [near, places] = r.pick(NEARS), D = r.pick(places), P = 100 / D;
      return {
        question: `${who} looks from ${far} to ${near}, ${num(D)} cm away. By how much must the power of the eye grow?`,
        right: { value: P, why: `${num(D)} cm are ${num(D / 100)} m, and 1/${num(D / 100)} = ${num(P)} per meter. For ${far} it was as good as zero.` },
        wrong: [
          { value: 1 / D, why: "The distance went in as centimeters. The answer is wanted per meter, so the distance must be in meters.", mistake: "lost-unit", work: [`1/${num(D)} = ${num(1 / D)}`] },
          { value: D / 100, why: "That is the distance in meters. The power is one over it: the closer the thing, the more the eye must add.", mistake: "upside-down", work: [`${num(D)} cm = ${num(D / 100)}`] },
          { value: D, why: "That is the distance itself. The power goes with one over the distance.", mistake: "stopped-early", work: [`The thing is ${num(D)} cm away.`] },
        ],
        typed: { unit: per, hint: "Only 1/object changes. Put the distance in meters first." },
        solution: [`The image must stay on the retina, so 1/image stays the same. All of the change comes from 1/object.`, `For ${far} the distance is so huge that 1/object is as good as zero.`, `For ${near} it is 1/${num(D / 100)} = ${num(P)}, with the distance in meters.`, `So the power grows by ${num(P)} per meter.`],
        sense: P > 8 ? "That is about as much as a grown person can manage. Children can add more than 10." : P < 1 ? "That is so little that even old eyes can do it. Nobody needs reading glasses for this." : "A child adds that much without noticing. At 60, when only about 1 can be added, it often takes glasses.",
        proof: () => powerFor(D / 100) - powerFor(FAR),
      };
    }
    const [person, adds] = r.pick([["A child", [10, 12.5, 14, 16]], ["A student", [8, 10, 12.5]], ["A teacher", [4, 5, 6.25]], ["A grandmother", [0.8, 1, 1.25]], ["A bus driver", [2, 2.5, 4]], ["A watchmaker", [5, 6.25, 8]]] as const), A = r.pick(adds), near = 100 / A;
    return {
      question: `${person} sees a far mountain sharply with the eyes at rest, and can add ${num(A)} per meter by squeezing the lens. How close, in centimeters, can a page come and still be sharp?`,
      right: { value: near, why: `The nearest distance is where 1/object = ${num(A)}, so 1/${num(A)} = ${num(1 / A)} m, which is ${num(near)} cm.` },
      wrong: [
        { value: 1 / A, why: `That is right in meters. The question asks for centimeters.`, mistake: "lost-unit", work: [`1/${num(A)} = ${num(1 / A)}`] },
        { value: A, why: "That is the power the eye can add, not a distance. The nearest distance is one over it.", mistake: "stopped-early", work: [`The eye adds ${num(A)}.`] },
        { value: A * 100, why: "You multiplied. But an eye that can add more must be able to look at closer things, not farther ones.", mistake: "upside-down", work: [`${num(A)} × 100 = ${num(A * 100)} cm`] },
      ],
      typed: { unit: "cm", hint: "At the nearest point 1/object is all that the eye can add. Turn that around, and mind the unit." },
      solution: [`At rest the eye is set for things far away, where 1/object is zero.`, `Squeezing adds ${num(A)}, and that must be equal to 1/object for the closest page.`, `So object = 1/${num(A)} = ${num(1 / A)} m = ${num(near)} cm.`],
      sense: near < 15 ? "Bring a finger toward your nose until it blurs. Young eyes get about this close." : near > 60 ? "That is as far as an arm reaches, or farther. This is why older people hold the menu away from them." : "Try it with a finger: bring it closer until its lines blur. The place moves outward as the years go by.",
      proof: () => 100 * solve((d) => lands(d, powerFor(FAR) + A), 0.01, 10),
    };
  }
  if (level === 2) {
    if (r.chance(0.65)) {
      const [[a, A], [b, B]] = r.some([["a computer screen", 80], ["a computer screen", 50], ["the keyboard", 40], ["a book", 25], ["a phone", 20], ["a friend", 100], ["a friend across the table", 125], ["the television", 250], ["a sheet of music", 62.5], ["a ring on a finger", 32], ["the eye of a needle", 16], ["a ladybug", 12.5]] as const, 2);
      if (a === b || Math.abs(1 / A - 1 / B) < 0.004) return null;
      const from = 100 / A, to = 100 / B, change = Math.abs(to - from), closer = B < A, big = Math.max(from, to), small = Math.min(from, to);
      return {
        question: `${who} looks from ${a}, ${num(A)} cm away, to ${b}, ${num(B)} cm away. By how much must the power of the eye ${closer ? "grow" : "drop"}?`,
        right: { value: change, why: `For ${a} the eye adds 1/${num(A / 100)} = ${num(from)}, for ${b} 1/${num(B / 100)} = ${num(to)}. The difference is ${num(change)} per meter.` },
        wrong: [
          { value: to, why: `That is what ${b} needs in all, counted from a far mountain. But the eye was already set for ${a}.`, mistake: "whole-for-change", work: [`1/${num(B / 100)} = ${num(to)}`] },
          { value: 100 / Math.abs(A - B), why: "You took the difference of the distances first. The eye does not care how far the thing moves. It needs 1/object before and 1/object after.", mistake: "grows-evenly", work: [`${num(Math.max(A, B))} − ${num(Math.min(A, B))} = ${num(Math.abs(A - B))} cm`, `1/${num(Math.abs(A - B) / 100)} = ${num(100 / Math.abs(A - B))}`] },
          { value: from + to, why: "You added the two powers. The eye goes from one setting to the other, so the change is the difference.", mistake: "lost-sign", work: [`${num(from)} + ${num(to)} = ${num(from + to)}`] },
          { value: change / 100, why: "The distances went in as centimeters. The power is wanted per meter.", mistake: "lost-unit", work: [`1/${num(Math.min(A, B))} − 1/${num(Math.max(A, B))} = ${num(change / 100)}`] },
        ],
        typed: { unit: per, hint: "Work out 1/object for both, in meters. How far are the two numbers apart?" },
        solution: [`1/image never changes, because the retina does not move. So the power follows 1/object.`, `Before: 1/${num(A / 100)} = ${num(from)} per meter.`, `After: 1/${num(B / 100)} = ${num(to)} per meter.`, `The change is ${num(big)} − ${num(small)} = ${num(change)} per meter. The eye must become ${closer ? "stronger" : "weaker"}, because ${b} is ${closer ? "closer" : "farther away"}.`],
        sense: closer ? "Going closer always costs more, and the last few centimeters cost the most." : "Looking farther away is a rest for the eye: the muscle lets go. That is why it feels good to look out of the window after reading.",
        proof: () => Math.abs(powerFor(B / 100) - powerFor(A / 100)),
      };
    }
    const D = r.pick([50, 62.5, 80, 100, 125, 200]), B = r.pick([12.5, 16, 20, 25, 32, 40]), from = 100 / D, add = 100 / B - from;
    if (add < 0.4) return null;
    return {
      question: `${who} looks at a screen ${num(D)} cm away and then at a small label. For that the eye becomes stronger by ${num(add)} per meter. How far away is the label, in centimeters?`,
      right: { value: B, why: `For the screen the eye adds ${num(from)}, for the label ${num(from)} + ${num(add)} = ${num(100 / B)}. And 1/${num(100 / B)} = ${num(B / 100)} m, which is ${num(B)} cm.` },
      wrong: [
        { value: 100 / add, why: `You turned the ${num(add)} into a distance. But that is only the change. The eye was already adding ${num(from)} for the screen.`, mistake: "whole-for-change", work: [`1/${num(add)} = ${num(1 / add)} m`] },
        { value: 100 / B, why: "That is the power that the label needs, not its distance. One step is left.", mistake: "stopped-early", work: [`${num(from)} + ${num(add)} = ${num(100 / B)}`] },
        { value: D - add, why: "Power and distance cannot be taken from each other. Turn the distance into 1/object first.", mistake: "grows-evenly", work: [`${num(D)} − ${num(add)} = ${num(D - add)}`] },
        { value: B / 100, why: "That is right in meters. The question asks for centimeters.", mistake: "lost-unit", work: [`1/${num(100 / B)} = ${num(B / 100)}`] },
      ],
      typed: { unit: "cm", hint: "What does the eye add for the screen? Put the change on top of that, and then turn the power back into a distance." },
      solution: [`For the screen the eye adds 1/${num(D / 100)} = ${num(from)} per meter.`, `For the label it adds ${num(add)} more: ${num(from)} + ${num(add)} = ${num(100 / B)} per meter.`, `That is 1/object, so the label is 1/${num(100 / B)} = ${num(B / 100)} m away, or ${num(B)} cm.`],
      sense: "The eye got stronger, so the label has to be closer than the screen. It is.",
      proof: () => 100 * solve((d) => lands(d, powerFor(D / 100) + add), 0.01, 10),
    };
  }
  const kind = r.int(1, 3), A = r.pick([0.5, 0.75, 1, 1.25, 1.5, 2]);
  if (kind === 1) {
    const [what, D] = r.pick([["a newspaper", 40], ["a book", 32], ["a book", 25], ["a recipe", 50], ["a menu", 40], ["knitting", 32], ["a map", 50], ["a stamp", 20], ["a phone", 25]] as const), need = 100 / D, G = need - A;
    if (G < 0.4) return null;
    return {
      question: `${who} is getting older. The eyes still see far things sharply, but they can add only ${num(A)} per meter. How strong must reading glasses be for ${what} at ${D} cm? Glasses and eye work close together, so their powers add.`,
      right: { value: G, why: `${capital(what)} at ${D} cm needs 1/${num(D / 100)} = ${num(need)} per meter. The eye adds ${num(A)} of it, and the glasses must add the rest.` },
      wrong: [
        { value: need, why: `That is everything ${what} needs. The eye still adds ${num(A)} by itself.`, mistake: "one-part-only", work: [`1/${num(D / 100)} = ${num(need)}`] },
        { value: need + A, why: "You added what the eye can do. But the eye helps, so the glasses have less to do.", mistake: "lost-sign", work: [`${num(need)} + ${num(A)} = ${num(need + A)}`] },
        { value: 1 / (D / 100 - Math.min(A / 100, 0.1)), why: "Distances and powers cannot be taken from each other. Turn the distance into 1/object first.", mistake: "grows-evenly", work: [`${D} − ${num(A)} = ${num(D - A)} cm`, `1/${num((D - A) / 100)} = ${num(100 / (D - A))}`] },
        { value: 100 / A, why: "That is how close the eyes get without glasses, in centimeters.", mistake: "stopped-early", work: [`1/${num(A)} = ${num(1 / A)} m`] },
      ],
      typed: { unit: per, hint: `How much power does something at ${D} cm need in all? Who brings which part of it?` },
      solution: [`Something at ${D} cm needs 1/${num(D / 100)} = ${num(need)} per meter more than a far mountain.`, `The eye can bring ${num(A)} of that.`, `The glasses must bring the rest: ${num(need)} − ${num(A)} = ${num(G)} per meter.`],
      sense: `Without glasses the nearest sharp point is at 1/${num(A)} = ${num(1 / A)} m, farther away than ${D} cm. Shops sell reading glasses from about 1 to 3.5 per meter.`,
      proof: () => solve((g) => -lands(D / 100, powerFor(FAR) + A + g), 0, 50),
    };
  }
  if (kind === 2) {
    const G = r.pick([1, 1.25, 1.5, 2, 2.5, 3]), near = 100 / (G + A), far = 100 / G, deep = r.chance(0.4), value = deep ? far - near : near;
    return {
      question: `${who} puts on reading glasses of ${num(G)} per meter. The eyes see far things sharply without them, and can still add ${num(A)}. ${deep ? "With the glasses on, how deep is the zone in which things are sharp, from the nearest point to the farthest, in centimeters?" : "What is the nearest sharp point with the glasses on, in centimeters?"}`,
      right: { value, why: deep ? `At rest it is sharp at 1/${num(G)} = ${num(far / 100)} m, with full effort at 1/${num(G + A)} = ${num(near / 100)} m. Between them lie ${num(value)} cm.` : `Together the powers are ${num(G)} + ${num(A)} = ${num(G + A)}, and 1/${num(G + A)} is ${num(near / 100)} m.` },
      wrong: [
        ...(deep ? [{ value: near, why: "That is the nearest point. The question asks how deep the zone is, from there to the farthest point.", mistake: "stopped-early", work: [`1/${num(G + A)} = ${num(near / 100)} m`] }] : []),
        { value: far, why: deep ? "That is the farthest sharp point. The zone begins at the nearest one, not at the eye." : "That is where it is sharp with the eyes at rest. They can still add something of their own.", mistake: "one-part-only", work: [`1/${num(G)} = ${num(far / 100)} m`] },
        { value: 100 / A, why: "You turned what the eye can add into a distance and left out the glasses.", mistake: "one-part-only", work: [`1/${num(A)} = ${num(1 / A)} m`] },
        { value: value / 100, why: "That is right in meters. The question asks for centimeters.", mistake: "lost-unit", work: [`${num(value / 100)} m`] },
      ],
      typed: { unit: "cm", hint: deep ? "Find the two ends of the zone: one with the eyes at rest, one with all that they can add." : "Glasses and eye bend the light one after the other. Their powers add." },
      solution: [
        `With the eyes at rest only the glasses count. Sharp is what lies at 1/${num(G)} = ${num(far / 100)} m, or ${num(far)} cm.`,
        `With full effort the powers add: ${num(G)} + ${num(A)} = ${num(G + A)} per meter.`,
        `Then sharp is what lies at 1/${num(G + A)} = ${num(near / 100)} m, or ${num(near)} cm.`,
        ...(deep ? [`The zone reaches from ${num(near)} to ${num(far)} cm. That is ${num(value)} cm deep.`] : []),
      ],
      sense: `Everything beyond ${num(far)} cm is blurred with these glasses. That is why people look over the top of them when somebody comes in.`,
      proof: () => { const end = (extra: number) => 100 * solve((d) => lands(d, powerFor(FAR) + G + extra), 0.01, 10); return deep ? end(0) - end(A) : end(A); },
    };
  }
  const R = r.pick([40, 50, 62.5, 80, 100, 200]), add = r.pick([2, 2.5, 4, 5, 6, 7.5]), rest = 100 / R, near = 100 / (rest + add);
  return {
    question: `${who} is nearsighted. With the eyes at rest, things at ${num(R)} cm are sharp and everything farther away is blurred. The eyes can add ${num(add)} per meter. How close can a page come, without glasses, and still be sharp? Answer in centimeters.`,
    right: { value: near, why: `At rest the eye is already ${num(rest)} stronger than an eye set for far things. With ${num(add)} more it has ${num(rest + add)}, and 1/${num(rest + add)} is ${num(near / 100)} m.` },
    wrong: [
      { value: 100 / add, why: `That would be right for an eye that sees far things sharply at rest. This one begins at ${num(R)} cm.`, mistake: "one-part-only", work: [`1/${num(add)} = ${num(1 / add)} m`] },
      { value: 100 / Math.abs(add - rest), why: "The two powers work in the same direction. Both bring the sharp point closer, so they add.", mistake: "lost-sign", work: [`${num(add)} − ${num(rest)} = ${num(add - rest)}`, `1/${num(Math.abs(add - rest))} = ${num(1 / Math.abs(add - rest))} m`] },
      { value: rest + add, why: "That is the power in all. The distance is one over it.", mistake: "stopped-early", work: [`${num(rest)} + ${num(add)} = ${num(rest + add)}`] },
      { value: near / 100, why: "That is right in meters. The question asks for centimeters.", mistake: "lost-unit", work: [`1/${num(rest + add)} = ${num(near / 100)}`] },
    ].filter((w) => Number.isFinite(w.value)),
    typed: { unit: "cm", hint: `Turn the ${num(R)} cm into a power. That is where this eye begins.` },
    solution: [`At rest this eye is set for ${num(R)} cm. Compared with an eye set for far things it is stronger by 1/${num(R / 100)} = ${num(rest)} per meter.`, `Squeezing adds ${num(add)}: together ${num(rest + add)} per meter.`, `So the nearest sharp point is at 1/${num(rest + add)} = ${num(near / 100)} m, or ${num(near)} cm.`],
    sense: `An eye with the same muscle that sees far things sharply gets only to ${num(100 / add)} cm. Nearsighted people take off their glasses to look at something tiny.`,
    proof: () => 100 * solve((d) => lands(d, powerFor(R / 100) + add), 0.001, 10),
  };
}

/** Each place in the retina has its own job. */
const PLACES: Record<Level, (Case | ((r: Random) => Case))[]> = {
  1: [
    (r) => {
      const [thing, came] = r.pick([["a very faint star", "the star"], ["a faint comet", "the comet"], ["the dim glow of a glow-worm in the grass", "the glow"], ["a weak light far out at sea", "the light"], ["a faint patch of the Milky Way", "the patch"]] as const), who = r.pick(PEOPLE);
      return {
        question: `On a dark night ${who} notices ${thing}. Looking straight at it makes it disappear. What should ${who} do to see it again?`,
        right: ["Look at a point a little to one side of it", "Then the light falls on a place with rods, and rods answer to very little light. The center has none."],
        wrong: [["Keep looking straight at it until the eye has got used to it", `The center has only cones, and they never become good enough for so little light, however long ${who} waits.`, "straight-is-best"], ["Close the eyes for a moment to rest them", `${capital(came)} comes back at once when ${who} looks to the side, without any rest. So it is not tiredness.`, "everyday-reason"]],
        solution: ["Where does the light land when you look straight at something? In the very center of the retina.", "There are only cones there, and cones need a good deal of light.", "Rods can do with far less, and they begin a little outside the center.", `So turn the eye a little, until ${came} falls on the rods.`],
        sense: "People who watch the sky do this every night. It takes a little practice, because the eye wants to jump to what it notices.",
        because: `${capital(came)} was noticed first when it was not in the center, so the places beside the center can do it.`,
      };
    },
    (r) => {
      const [thing, sees] = r.pick([["a page of a newspaper", "letters"], ["a wall full of posters", "words"], ["a shelf full of books", "titles"], ["a crowded notice board", "notes"]] as const);
      return {
        question: `You keep your eyes on one word in the middle of ${thing}. Far out to the side you notice that there are ${sees}, but you cannot read them. What is the main reason?`,
        right: ["Out there a hundred or more light cells share one line to the brain", "The line says that there is something, and not which of its cells saw it. So fine detail is lost."],
        wrong: [["The brain gets a sharp picture of everything and leaves out what is not important", "The detail never gets on its way. It is lost in the eye, where many cells share one line.", "eye-is-camera"], ["Your eyes get tired when you keep them still", "It happens at once, long before anything could get tired.", "everyday-reason"]],
        solution: ["Reading needs fine detail. Neighboring dots must be told apart.", "In the center each cone has nearly a line of its own, so its dot stays a dot.", "Far out, a hundred or more rods report together. The brain hears only the sum.", "So you see that something is there, and not what it says."],
        sense: "Hold up some fingers at the edge of your view. You notice the hand, but counting the fingers is hard.",
        because: "Move your eyes there, and the same words are clear at once. The light has not changed, only the place in the eye where it lands.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} draws a cross and a dot on a page and moves it closer and closer, to find the blind spot. But ${who} keeps both eyes open, and the dot never vanishes. Why?`,
        right: ["Where one eye has its hole, the other eye sees", "The holes of the two eyes lie at different places in the view, so together they leave no gap."],
        wrong: [[`${who} has no blind spot`, "Everyone has one in each eye. The nerve fibers have to leave the eye somewhere.", "eye-is-camera"], ["The blind spot is far too small to be found this way", "It is about ten times as wide as the full Moon. With one eye covered, a dot disappears in it easily.", "eye-is-camera"]],
        solution: ["In each eye there is a place where the cable of nerve fibers leaves, and no light cells are there.", "This place lies toward the nose in both eyes. So in the view, the hole of the right eye is out to the right, and that of the left eye out to the left.", "A dot that falls into the hole of one eye is seen by the other.", "Only with one eye covered can it vanish."],
        sense: "That is one reason why nobody noticed the blind spot until the 1660s, though everybody has two of them.",
        because: "Cover one eye, change nothing else, and the dot does vanish at the right distance.",
      };
    },
    (r) => {
      const place = r.pick(["A garden", "A summer meadow", "A market square with colored stalls", "A bed of tulips"]);
      return {
        question: `${place} is full of color by day. Late at night, by faint starlight, you can still make out the shapes, but all is gray. Why?`,
        right: ["Only the rods still answer, and all rods are of one kind", "To see color, the brain has to compare different kinds of cell. With one kind there is nothing to compare."],
        wrong: [["There are no colors in starlight", "Starlight holds all the colors. A camera that collects it long enough takes a colored picture.", "color-in-light"], ["Things lose their color in the cool of the night", "Shine a flashlight at them, and all the colors are there.", "everyday-reason"]],
        solution: ["Cones need a good deal of light. In starlight they are silent.", "The rods still work, so you see light and dark, and with them the shapes.", "Color comes from comparing kinds of cell with each other. There are three kinds of cone and only one kind of rod.", "One kind alone can report only more or less light: shades of gray."],
        sense: "There is an old saying that at night all cats are gray.",
        because: "Turn up the light a little, and the colors come back one by one, though the things have not changed.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} asks what there is in the eye at the place of the blind spot. What do you answer?`,
        right: ["The cable of nerve fibers leaves the eye there, so there is no room for light cells", "All the wiring lies in front of the light cells and has to get out somewhere."],
        wrong: [["Light cells that have grown tired or died", "There never were any. Everybody has this hole from birth on, always at the same place.", "everyday-reason"], ["The shadow of the nose, which falls on that place", "Shine a light from any side you like, and the spot stays blind. It is a hole in the retina, not a shadow.", "everyday-reason"]],
        solution: ["In our eyes the wiring lies on the inside, in front of the cells that catch the light.", "About a million fibers must get from there to the brain, so they go out through one hole.", "Where they go through, no light cell can sit. What lands there is not seen."],
        sense: "An octopus has its wiring behind the light cells. It needs no hole and has no blind spot.",
        because: "A doctor who looks into the eye sees the place: a pale disc from which the fibers and the blood vessels spread out.",
      };
    },
  ],
  2: [
    (r) => {
      const [d, D] = r.pick([[8, 30], [7, 26], [6, 22]] as const), k = r.pick([2, 3]);
      return {
        question: `One eye is covered. You look at a cross, and a dot ${d} cm to its side vanishes when the page is ${D} cm away. Now the dot is ${d * k} cm from the cross. At what distance does it vanish?`,
        right: [`About ${D * k} cm`, "The hole lies in a fixed direction from where you look. Farther out in the same direction, everything is larger by the same factor."],
        wrong: [[`About ${num(D / k)} cm`, "Closer up, the dot would lie much farther out to the side than the hole.", "upside-down", [`${D} / ${k} = ${num(D / k)} cm`]], [`At ${D} cm, as before`, "The place of the hole is fixed as an angle, not as a distance on the page.", "one-part-only"]],
        solution: ["The blind spot is a place in the retina. So in the view it lies in a fixed direction, about 15° to the side of where you look.", `At ${D} cm this direction hits the page ${d} cm from the cross.`, `To hit it ${k} times as far from the cross, the page must be ${k} times as far away.`, `That is ${k} × ${D} = ${D * k} cm.`],
        sense: "Across a room the hole is so large that a whole head fits into it. A king of England is said to have made the heads of his guests vanish that way.",
        because: "Draw the two lines from the eye to the cross and to the dot. The triangle only grows, and its angles stay the same.",
      };
    },
    (r) => {
      const eye = r.pick(["left", "right"] as const);
      return {
        question: `With your ${other(eye)} eye covered, the dot has to be to the ${eye} of the cross you look at. Then it can fall into the blind spot of your ${eye} eye. Now you cover the ${eye} eye instead. Where must the dot be?`,
        right: [`To the ${other(eye)} of the cross`, "The two eyes are mirror images of each other. In both, the cable leaves on the side of the nose."],
        wrong: [[`To the ${eye} of the cross, as before`, "Then the holes of both eyes would lie at the same place in the view, and with two eyes you would always have a gap there.", "one-part-only"], ["Right on the cross", "What you look at falls on the center, the sharpest place of all. It is far from the hole.", "straight-is-best"]],
        solution: ["In each eye the cable leaves a little toward the nose.", "The image in the eye is turned around. So in the view the hole is on the other side, toward the ear.", `For the ${eye} eye that is to the ${eye}, and for the ${other(eye)} eye it is to the ${other(eye)}.`],
        sense: "Try it: it works only with the dot on the side of the open eye.",
        because: "With both eyes open nobody ever finds a gap. That is possible only if the two holes lie at different places.",
      };
    },
    (r) => {
      const [paper, line] = r.pick([["bright yellow", "blue"], ["white", "black"], ["light green", "red"], ["gray", "white"]] as const), lined = r.chance(0.5);
      return lined ? {
        question: `A thick ${line} line runs across a ${paper} page. Its middle falls into your blind spot, while one eye is covered. What do you see?`,
        right: ["A line without a break", "The brain gets no report from the hole, and carries the line on across it."],
        wrong: [["A line with a gap in the middle", "A gap would have to be reported by some cell. At this place there is no cell that could report anything.", "eye-is-camera"], ["A dark round hole in the line", "Dark means that cells report little light. Here nobody reports at all, and that is not the same.", "eye-is-camera"]],
        solution: ["Light falls into the hole, and no cell is there to catch it. So the brain gets no message at all from this place.", "No message is not the same as the message \"dark\".", "All around, the cells report a line that runs into the hole on one side and out on the other.", "The brain takes the best guess and shows you a whole line."],
        sense: "Even if there really is a gap in the line, you do not see it as long as it lies in the blind spot.",
        because: "All day long, whenever one eye is covered, there is such a place in the view, and nobody has ever complained of a hole in the world.",
      } : {
        question: `On a ${paper} page there is a ${line} dot. It falls into your blind spot, while one eye is covered. What do you see at that place?`,
        right: [`${capital(paper)} paper`, "The brain fills the hole with what the cells around it report."],
        wrong: [["A black spot", "Black is what you see when cells report no light. Here there are no cells, so there is no report, not even of black.", "eye-is-camera"], [`A paler, blurred ${line} dot`, `Nothing of the ${line} dot reaches the brain. No cell at this place could have caught it.`, "eye-is-camera"]],
        solution: ["The light of the dot falls on the place where the cable leaves. No light cell is there.", `All around the hole the cells report ${paper}.`, `The brain has nothing else to go by, so it carries the ${paper} on across the hole.`],
        sense: "You are not shown what is missing. That is why it takes a trick to find it.",
        because: "The dot is gone, as every try shows, and still the page looks whole. So something must have been put in its place.",
      };
    },
    (r) => {
      const n = r.pick([8, 10, 12]), rods = r.pick([100, 120, 150]);
      return {
        question: `A flash puts ${n} photons on a patch of ${rods} rods. Suppose the brain notices a line only when it reports at least 5 hits at once. In one eye all ${rods} rods share a line. In another each rod has a line of its own. Which eye notices the flash?`,
        right: ["Only the eye with the shared line", `Its line brings all ${n} hits together. In the other eye the hits are spread over many lines with one hit each.`],
        wrong: [["Only the eye with a line for each rod, because more lines report", "More lines report, but each one so weakly that nobody listens.", "one-part-only"], ["Both, because the same light is caught", "The same light is caught, that is true. What matters is what arrives on one line.", "eye-is-camera"]],
        solution: [`Both eyes catch ${n} photons.`, `Shared line: all ${n} hits arrive on one line. That is more than 5, so it is noticed.`, `Own lines: the ${n} photons hit ${n} rods or nearly as many. Each line reports 1, seldom 2.`, "That stays below 5 everywhere, and the flash goes unseen."],
        sense: "The price is that the shared line cannot say which rod was hit. Such an eye sees faint light, but only as a large blur.",
        because: "One small coin in each of ten boxes buys nothing. All ten coins in one box buy a loaf of bread.",
      };
    },
    (r) => {
      const [who, mate] = r.some(PEOPLE, 2), what = r.pick(["a ship's lamp", "a campfire on the far shore", "the light of a mountain hut", "a torch on the opposite hill"]);
      return {
        question: `${who} is on night watch and catches ${what} from the corner of an eye, very faint. ${who} turns to look at it, and it is gone. ${mate} says it was imagined. Who is probably right?`,
        right: [`${who}: beside the center the eye notices light that the center cannot`, "Turning to look put the faint light on the cones, and they stay silent."],
        wrong: [[`${mate}: if it were real, it would be clearer when looked at directly`, "That is true by day. For very faint light the center is the worst place in the eye.", "straight-is-best"], ["Nobody can say, because lights far away flicker", "Flicker has nothing to do with where you look. This light vanished just when the eye turned.", "everyday-reason"]],
        solution: ["From the corner of the eye means that the light fell far from the center, on the rods.", "They are very sensitive, and many of them share a line.", "Then the eye turned, and the light fell on the center. There are no rods there, and it is too faint for cones.", `So it vanished. The test: look beside the place, and ${what} should come back.`],
        sense: "Sailors learn to search the horizon with their eyes a little above it, not on it.",
        because: "If it were imagined, it would not depend on the place in the eye. Many people see the same thing with faint stars.",
      };
    },
  ],
  3: [
    (r) => {
      const who = r.pick(PEOPLE), all = r.chance(0.5);
      return all ? {
        question: `A disease has destroyed the very center of the retina in both of ${who}'s eyes. The rest is healthy. What will ${who} find hardest?`,
        right: ["Reading, and recognizing faces", "Both need fine detail, and only the center has a nearly private line for each cell."],
        wrong: [["Walking through a dark room", "That is the work of the rods, which lie around the center. They are healthy.", "straight-is-best"], ["Noticing a car that comes from the side", "The side of the view is as good as before. It even answers best to things that move.", "one-part-only"]],
        solution: ["What is in the center? Cones, tightly packed, each with nearly its own line. That gives fine detail and good color.", "What is outside? Rods and shared lines. They give faint light and the view to the sides.", `${who} has lost the first and kept the second.`, "So everything that needs fine detail suffers: letters, faces, the eye of a needle."],
        sense: "This illness is common in old age. People who have it can cross a room without help, and still not read the time on a clock.",
        because: "You can feel it yourself. Look at one word and try to read another one a hand's width away.",
      } : {
        question: `In ${who}'s eyes the rods are slowly dying, while the cones in the center are still fine. What does ${who} notice first?`,
        right: ["Trouble with seeing at night", "Rods do the work in dim light. They lie around the center, so the sides of the view suffer as well."],
        wrong: [["Trouble with reading in good light", "That is done by the cones in the center, and they are still fine.", "one-part-only"], ["Trouble with telling colors by day", "Colors come from comparing the cones. They still work.", "one-part-only"]],
        solution: ["Rods work in very dim light, and there are none of them in the very center.", "So without rods, faint light goes unseen, and so does much of what lies to the sides.", "In good light the center still reads and sees colors as before."],
        sense: "Doctors know this as night blindness. Later the view can narrow until it is like looking through a pipe.",
        because: "By day a healthy eye hardly uses its rods, so their loss shows itself mainly when the light is weak.",
      };
    },
    (r) => {
      const place = r.pick(["along a country road", "through a small town", "on a wide straight road"]);
      return {
        question: `A driver wears a patch over the left eye and looks straight ahead ${place}. For a moment a cyclist on the right falls exactly into the blind spot. What would help the driver most?`,
        right: ["Moving the eye a little again and again", "Then the hole falls somewhere else each time. Nothing warns you of it, so you have to uncover the place yourself."],
        wrong: [["Watching out for a dark spot on the right", "There is no dark spot. The brain fills the hole with road and hedges, and everything looks fine.", "eye-is-camera"], ["Looking straight ahead as hard as possible", "Then the hole stays where it is, and the cyclist with it.", "straight-is-best"]],
        solution: ["The hole of the right eye lies about 15° to the right of where it looks. The left eye, which would cover it, is shut.", "The brain fills it in. So the driver sees an empty road and feels no doubt.", "If the eye turns by a few degrees, the hole moves along with it, and the cyclist appears.", "So the only safe way is to keep the eye moving."],
        sense: "At 30 m the hole is about 3 m wide. That is enough to hide a cyclist.",
        because: "You find your own blind spot by moving the page a little, and it is gone again when you move on. The same movement uncovers it on the road.",
      };
    },
    (r) => {
      const [night, day, lost, needs] = r.pick([["an owl that hunts by starlight", "a hawk that hunts at noon from high up", "The hawk would lose the detail and miss the mouse.", "Detail, seen from far away."], ["a cat that hunts in the dark", "a small bird that picks seeds in the sun", "The bird would lose the detail and pick up as many grains of sand as seeds.", "Detail, to tell a seed from a grain of sand."]] as const);
      return {
        question: `You design two eyes of the same size: one for ${night}, and one for ${day}. You have the same number of nerve fibers for both. Light cells can share a line or have a private one. How do you wire them?`,
        right: ["Shared lines for the first and private ones for the second", "Many rods on one line make faint light count, and nearly private lines for the cones keep the detail. Each animal gets what it needs."],
        wrong: [["Private lines for both, because both need to see sharply", "By starlight a private line would carry a photon only now and then. The hunter would see nothing at all.", "straight-is-best"], ["Shared lines for both, because more cells catch more light", `In the sun there is light enough. ${lost}`, "one-part-only"]],
        solution: ["What is scarce for the first animal? Light. So the hits of many cells have to be brought together on one line.", `What does the second one need? ${needs} Light there is plenty.`, "Detail needs neighboring dots on different lines.", "So share in the first eye, and do not share in the second. No wiring is best for both."],
        sense: "Real animals are built like this, and your eye does both: private lines in the middle, shared ones around it.",
        because: "Photographers know the same trade. In the dark they join neighboring dots of the camera into one, and get a brighter picture with less detail.",
      };
    },
    (r) => {
      const thing = r.pick(["a glowing cloud of gas", "the tail of a faint comet", "a distant galaxy"]);
      return {
        question: `Through a large telescope ${thing} looks gray to you. A camera on the same telescope shows it in color after an hour. What is the reason?`,
        right: ["The light is too weak for your cones", "Only your rods see it, and they have no color. The camera can add up the light for an hour, and then there is enough of it to compare."],
        wrong: [["The camera makes up the colors", "It compares red, green and blue light, just as your cones would if they got enough of it.", "color-in-light"], ["You should have looked straight at it to see the colors", "Then you would see even less. The center needs more light, not less.", "straight-is-best"]],
        solution: ["So faint a thing is seen by the rods alone. There is one kind of rod, so there is nothing to compare, and you see gray.", "Your eye does not collect light for longer than about a tenth of a second.", "The camera adds up all the light of an hour. That is enough for its red, green and blue dots.", "So it can compare, and the picture has color."],
        sense: "Many photographs of space show colors that nobody has ever seen with their own eyes.",
        because: "On bright stars the colors can be seen even without a telescope: some look reddish and others bluish. So the color is there as soon as the light is strong enough.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} says: "An octopus has the better eye. Its wiring lies behind the light cells. So its sight must be far sharper than ours." What follows from the wiring behind, and what does not?`,
        right: ["It has no blind spot, but its sight need not be sharper", "The hole is where our cable goes through the retina. Sharpness is another thing: it depends on how closely the cells sit and how they are wired."],
        wrong: [["It has no blind spot, and so it must see sharper everywhere", "The blind spot is only one place. Everywhere else the packing and sharing of cells decides.", "one-part-only"], ["Nothing follows. It must have a blind spot too, like every eye", "Its cable leaves from behind and needs no hole among the light cells.", "eye-is-camera"]],
        solution: ["Why do we have a hole? The wiring lies in front, and must go out through the layer of light cells.", "In the octopus the wiring starts behind them. No hole is needed.", "Sharpness is about something else: how close the cells are, and how many of them share a line.", "So the first claim is right, and the second does not follow from it."],
        sense: "In the center of our eye the wiring is even pushed aside, so that the light gets to the cones without a detour.",
        because: "Compare two places in your own eye. A little beside the center you can still read large letters. Far out you cannot even count fingers. The wiring lies in front at both places, so it is not what makes the difference.",
      };
    },
  ],
};

const SIDES = ["left", "right"] as const;
/** Each side of the brain has one half of the view. */
const HALVES: Record<Level, (Case | ((r: Random) => Case))[]> = {
  1: [
    (r) => {
      const thing = r.pick(["A dog runs past", "A bird flies up", "A friend waves", "A bicycle appears", "A lamp goes on"]), side = r.pick(SIDES);
      return {
        question: `You look at a point straight ahead. ${thing} to the ${side} of it. Which side of your brain gets the news first?`,
        right: [`The ${other(side)} side, from both eyes`, `Each side of the brain gets the opposite half of the view.`],
        wrong: [[`The ${side} side, from both eyes`, "The image in the eye is turned around, and that is why the opposite side gets it.", "forgot-flip"], [`The side that belongs to the ${side} eye`, "Neither side belongs to one eye. Both eyes see it, and both send it to the same side of the brain.", "one-eye-one-side"]],
        solution: [`Light from the ${side} goes through the pupil and lands on the ${other(side)} half of the retina, in both eyes.`, `The fibers from the ${other(side)} half of both retinas go to the ${other(side)} side of the brain.`, `So what is on the ${side} is first dealt with on the ${other(side)}.`],
        sense: "The same crossing is known from the body: the left side of the brain moves the right hand.",
        because: `People with an injury at the back of the ${other(side)} side of the brain stop noticing things on the ${side}.`,
      };
    },
    (r) => {
      const [thing, where, back] = r.pick([["A candle stands", "on your left", "right half"], ["A cat sits", "on your left", "right half"], ["A candle stands", "on your right", "left half"], ["A friend sits", "on your right", "left half"], ["A lamp shines", "high above you", "lower half"], ["A cat sits", "down on the floor", "upper half"]] as const);
      const wrong = { "right half": "left half", "left half": "right half", "lower half": "upper half", "upper half": "lower half" }[back];
      return {
        question: `${thing} ${where} while you look straight ahead. Where does the image fall in your eyes?`,
        right: [`On the ${back} of the retina, in both eyes`, "All lines of light cross in the pupil, so sides are exchanged."],
        wrong: [[`On the ${wrong} of the retina, in both eyes`, "Light runs straight through the pupil. It ends up on the opposite side of where it came from.", "forgot-flip"], ["Only in the eye that is closer to it", "Both eyes are turned toward the same view, and the light reaches both of them.", "one-eye-one-side"]],
        solution: ["Think of the pupil as a small hole, and of a straight line from the thing through this hole.", `Coming from ${where === "on your left" ? "the left" : where === "on your right" ? "the right" : where === "high above you" ? "above" : "below"}, the line goes on to the other side behind the hole.`, `So it lands on the ${back} of the retina. That is true in both eyes.`],
        sense: "A camera has the same upside-down image inside. Nobody minds, because it is always turned the same way.",
        because: "Prick a hole in a card and let a candle shine through it onto a wall. Move the candle one way, and its image moves the other way.",
      };
    },
    (r) => {
      const side = r.pick(SIDES), who = r.pick(PEOPLE), how = r.pick(["A stroke", "A fall", "A wound"]);
      return {
        question: `${how} has destroyed the seeing part at the back of ${who}'s brain on the ${side} side. What can ${who} no longer see?`,
        right: [`The ${other(side)} half of the view, with either eye`, `The ${side} side of the brain deals with everything to the ${other(side)} of the point that ${who} looks at.`],
        wrong: [[`The ${side} half of the view, with either eye`, "The image in the eye is turned around, so it is the opposite half.", "forgot-flip"], [`Anything with the ${side} eye`, `The ${side} eye still sends half of its fibers to the healthy side.`, "one-eye-one-side"], [`Anything with the ${other(side)} eye`, `Only half of its fibers cross over. The others still reach the healthy side.`, "one-eye-one-side"]],
        solution: [`The ${side} side of the brain gets the fibers from the ${side} half of both retinas.`, `The image is turned around, so these halves see what lies to the ${other(side)}.`, `That half of the view is lost, whichever eye ${who} uses.`],
        sense: "Such people often bump into door frames on one side, and leave the food on one half of the plate.",
        because: "Neither eye is hurt, so neither eye can be blind. What is missing must be the same for both.",
      };
    },
    (r) => {
      const side = r.pick(SIDES);
      return {
        question: `You cover your ${side} eye and look straight ahead with the other one. What does the ${side} side of your brain get now?`,
        right: [`The ${other(side)} half of the view, from the ${other(side)} eye alone`, "Each eye sends fibers to both sides, so neither side goes dark."],
        wrong: [["Nothing, because its eye is covered", "It has no eye of its own. Half of the fibers of the open eye go to it.", "one-eye-one-side"], [`The ${side} half of the view, from the ${other(side)} eye`, "The image is turned around in the open eye too. So it gets the opposite half.", "forgot-flip"]],
        solution: [`The open eye, the ${other(side)} one, sees both halves of the view.`, `Its fibers part in the middle of the head: some go to the ${side} side of the brain, some to the ${other(side)}.`, `Those that reach the ${side} side carry the ${other(side)} half of the view, as always.`],
        sense: "Try it. With one eye covered you still see to the left and to the right of the point you look at.",
        because: `If the ${side} side got nothing, half of the view would go black as soon as you cover one eye. It does not.`,
      };
    },
  ],
  2: [
    (r) => {
      const side = r.pick(SIDES), who = r.pick(PEOPLE);
      return {
        question: `In an accident ${who}'s ${side} eye cable is cut right behind the eye, before the two cables meet. What does ${who} lose?`,
        right: [`All sight in the ${side} eye, and nothing in the other`, "Here all the fibers of one eye are still together. The sorting comes later."],
        wrong: [[`The ${other(side)} half of the view in both eyes`, "That would be an injury behind the place where the cables meet. In front of it the halves are not sorted yet.", "one-part-only"], [`All sight in the ${other(side)} eye, because the wires cross`, `Its own cable is whole, all the way to the brain.`, "one-eye-one-side"]],
        solution: ["Follow the fibers from the eye. At first, all fibers of one eye run together in one cable.", "Only where the two cables meet are they sorted by halves of the view.", `The cut is before that place, so it takes away everything from the ${side} eye.`, `The ${other(side)} eye still reaches both sides of the brain.`],
        sense: `With the ${other(side)} eye alone ${who} still sees both halves of the view. What is lost is most of the feeling for depth.`,
        because: `Covering the ${side} eye has the same effect: nothing at all comes through its cable.`,
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), same = r.chance(0.5), side = r.pick(SIDES), place = r.pick(["high up", "low down", "at the height of the eyes"]);
      return same ? {
        question: `${who} has a dark patch ${place} on the ${side}. It is there with the left eye alone and with the right eye alone, always at the same place in the view. Where is the damage?`,
        right: ["Behind the place where the two cables meet", "Only there do the fibers of both eyes for one place in the view run together."],
        wrong: [["In both eyes, at the same place", "That is possible, but it would take two injuries that match exactly. One injury behind the crossing explains it all.", "one-part-only"], [`In the ${side} eye`, `Then the patch would vanish as soon as ${who} covers that eye.`, "one-eye-one-side"]],
        solution: ["Ask what is the same in both cases: the place in the view, not the eye.", "Where do the reports of both eyes about one place in the view lie together? Only behind the crossing.", `A single injury there cuts out this place for both eyes. It is on the ${other(side)} side of the head, opposite to the patch.`],
        sense: "Doctors really find the place of an injury in this way, before any picture is taken.",
        because: "An injury in front of the crossing touches the fibers of one eye only, so it could be hidden by covering that eye.",
      } : {
        question: `${who} has a dark patch ${place} in the view. It is there when only the ${side} eye is open, and gone when only the ${other(side)} eye is open. Where is the damage?`,
        right: [`In the ${side} eye or in its cable, before the two cables meet`, "Only there are the fibers of this eye by themselves."],
        wrong: [[`At the back of the brain on the ${side} side`, "Behind the crossing the fibers of both eyes run together. Then the patch would be there with either eye.", "one-eye-one-side"], [`At the back of the brain on the ${other(side)} side, because the wires cross`, "Only half of the fibers cross. An injury back there would show with both eyes.", "one-eye-one-side"]],
        solution: ["Ask what the patch belongs to: to one eye, or to one place in the view.", `It goes away with the ${side} eye covered. So it belongs to this eye.`, "The fibers of one eye are alone only up to the place where the cables meet.", "The damage must be in front of that place."],
        sense: "The first thing to do about any dark patch is to cover one eye and then the other.",
        because: `The brain behind the crossing works well, as the ${other(side)} eye shows at that very place in the view.`,
      };
    },
    (r) => {
      const task = r.pick(["to thread a needle", "to pour tea into a small cup", "to catch a ball", "to touch the tips of two pencils together"]);
      return {
        question: `With one eye closed it is much harder ${task}. How does the sorting of the fibers help when both eyes are open?`,
        right: ["The two slightly different views of one thing arrive at the same place in the brain and can be compared", "Your eyes are about 6 cm apart. From the small difference the brain works out how far away the thing is."],
        wrong: [["Each side of the brain looks through its own eye, and two lookers judge better than one", "Each side of the brain looks through both eyes. That is just what makes the comparison possible.", "one-eye-one-side"], ["Two eyes catch twice as much light, so everything is sharper", "The light is a bit more, that is true. But in bright light it is just as hard with one eye.", "everyday-reason"]],
        solution: ["The two eyes stand about 6 cm apart, so they see a near thing from slightly different sides.", "To use the difference, the two views have to be compared, place by place.", "The sorting brings the fibers for one place in the view, from both eyes, to one place in the brain.", "There cells can compare them. The larger the difference, the closer the thing."],
        sense: "Hold up a finger and close one eye, then the other. The finger jumps against the wall. The closer it is, the more it jumps.",
        because: "If the fibers of the two eyes ended in different halves of the brain, no cell could easily compare the two views of the same thing.",
      };
    },
    (r) => {
      const [fly, jump] = r.pick([["above it", "down"], ["below it", "up"], ["in front of it", "backward"]] as const), animal = r.pick(["newt", "frog"]);
      return {
        question: `The eye of a ${animal} has been cut loose, turned by half a turn and has healed, with all its fibers grown back. A fly sits ${fly}. What does the ${animal} do, even months later?`,
        right: [`It snaps ${jump}, away from the fly`, "Each fiber has gone back to its old place in the brain, and there it still means what it meant before."],
        wrong: [[`It snaps ${jump} at first and learns better after some weeks`, "One would think so, but it never learned. The places are fixed by chemical marks and not by experience.", "everyday-reason"], ["It snaps at the fly, because the brain turns the picture upright again", "No picture is looked at in there. A certain fiber reports, and the jump that belongs to it follows.", "eye-is-camera"]],
        solution: ["The eye has been turned, so the fly now falls on the light cells that used to look to the opposite side.", "Their fibers have grown back to their old places in the brain.", `So the brain gets the message for the opposite direction, and the ${animal} snaps ${jump}.`, "The way of the fibers is guided by chemical marks. In these animals, use does not correct it."],
        sense: "In us and other mammals the rough map is also laid out by such marks, and then use sharpens it.",
        because: "If the fibers had learned where to go, they would have connected in the new and useful way. The wrong jumps show that they did not.",
      };
    },
  ],
  3: [
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `A growth presses on the place where the two eye cables cross, right in the middle. It cuts just the fibers that go over to the other side. What does ${who} no longer see?`,
        right: ["The left half with the left eye, and the right half with the right eye", "The crossing fibers come from the halves of the retinas next to the nose, and these look outward."],
        wrong: [["The right half with the left eye, and the left half with the right eye", "Those halves of the view fall on the outer halves of the retinas. Their fibers do not cross.", "forgot-flip"], ["Everything, with both eyes", "Only half of the fibers of each eye cross. The others go past the growth.", "one-eye-one-side"], ["Nothing is missing, because each eye still has fibers to the brain", "Each eye still has half of its fibers. The other half carried something, and that is gone.", "one-part-only"]],
        solution: ["The left half of both retinas goes to the left side of the brain. For the left eye that is the outer half, and it stays on its side. For the right eye it is the half next to the nose, and it has to cross.", "So the fibers that cross are always those from the half next to the nose.", "The image is turned around. The half next to the nose sees what is on the outside, toward the ear.", "The left eye loses the left half and the right eye the right half. What remains is the middle, as if one looked down a street with blinkers."],
        sense: "This is a well known sign of a growth on the gland that sits just below the crossing. People notice it because they bump into things on both sides.",
        because: "Take the healthy rest as a test. The fibers that do not cross bring the right half of the view from the left eye and the left half from the right eye. What is missing must be the two other halves.",
      };
    },
    (r) => {
      const animal = r.pick(["pigeon", "rabbit", "fish"]);
      return {
        question: `A ${animal} has its eyes at the sides of its head. The left eye sees almost only what is on the left, and the right eye what is on the right. Its brain keeps to the same rule as ours: each side gets the opposite half of the world. What do the fibers of the two eyes do?`,
        right: ["Nearly all of them cross over", "The left eye sees the left half of the world, and that belongs to the right side of the brain."],
        wrong: [["Half of them cross over, as in us", "In us each eye sees both halves of the view, so its fibers have to be sorted. Here each eye sees only one half.", "one-part-only"], ["Hardly any cross over", "Then the left side of the brain would get the left half of the world. The rule asks for the opposite.", "forgot-flip"]],
        solution: ["Begin with the rule: the right side of the brain gets the left half of the world.", "Who sees the left half here? Nearly the left eye alone.", "So the fibers of the left eye must go to the right side of the brain, and those of the right eye to the left.", "That means nearly all of them cross. In us half are enough, because both our eyes look forward at the same view."],
        sense: "In animals the share that crosses really goes with how much the views of the two eyes overlap.",
        because: "Move the eyes forward in your mind. The views begin to overlap, and just for the part that both can see, some fibers must stop crossing.",
      };
    },
    (r) => {
      const side = r.pick(SIDES), up = r.chance(0.5), gone = `${up ? "Upper" : "Lower"} ${other(side)}`;
      return {
        question: `The ${side} side of the brain gets the fibers from the ${side} half of both retinas. An injury hits only the part of them that comes from the ${up ? "lower" : "upper"} half. In which quarter of the view does the person see nothing?`,
        right: [`${gone}, with either eye`, "Both directions are turned around in the eye: up with down, and left with right."],
        wrong: [[`${up ? "Lower" : "Upper"} ${other(side)}, with either eye`, "You turned left and right, but the image is upside down as well.", "forgot-flip"], [`${up ? "Upper" : "Lower"} ${side}, with either eye`, "You turned up and down, but left and right are exchanged as well.", "forgot-flip"], [`${up ? "Upper" : "Lower"} half, with the ${side} eye only`, "Behind the crossing the fibers of both eyes run together, so both eyes are affected alike.", "one-eye-one-side"]],
        solution: [`The light cells that are cut off lie in the ${up ? "lower" : "upper"} ${side} quarter of each retina.`, "All lines of light cross in the pupil, so each quarter looks at the opposite quarter of the view.", `Opposite to ${up ? "lower" : "upper"} ${side} is ${up ? "upper" : "lower"} ${other(side)}.`, "The fibers of both eyes are cut, so it makes no difference which eye is open."],
        sense: "Such missing quarters really happen, and they tell a doctor quite exactly where to look.",
        because: `Put a lamp in the ${up ? "upper" : "lower"} ${other(side)} corner of the view and draw the line through the pupil. It ends on the ${up ? "lower" : "upper"} ${side} quarter.`,
      };
    },
    (r) => {
      const side = r.pick(["left", "right"] as const), word = r.pick(["KEY", "RING", "CUP", "BOOK", "TREE"]);
      return side === "left" ? {
        question: `In most people the left side of the brain does the talking. In a few patients the bridge between the two sides was cut, to stop fits. Such a patient looks at a point, and for a moment the word ${word} appears to the left of it. You ask: "What did you see?" What do you hear?`,
        right: ["\"Nothing\", though the left hand may pick out the right thing", "The word went to the right side of the brain. It knows the answer, but it cannot speak."],
        wrong: [[`"${word.toLowerCase()}", because both eyes saw it`, "Both eyes saw it, that is true. But both sent it to the right side only, since it was on the left.", "one-eye-one-side"], [`"${word.toLowerCase()}", because what is on the left goes to the left side`, "It is the other way around. The left half of the view goes to the right side.", "forgot-flip"]],
        solution: ["The word is to the left of the point. So it goes to the right side of the brain, from both eyes.", "In a healthy person it is passed on to the left side over the bridge, and that side says it.", "Here the bridge is cut. The left side has seen nothing, and that is what it says.", "The right side moves the left hand. This hand can point at the right thing."],
        sense: "Roger Sperry, the man with the newts, did these tests too, and they brought him a Nobel Prize.",
        because: `Show the same word on the right of the point, and the patient reads it out at once. Only the half of the view has changed.`,
      } : {
        question: `In most people the left side of the brain does the talking. In a few patients the bridge between the two sides was cut, to stop fits. Such a patient looks at a point. For a moment the word ${word} appears to the right of it, and the left eye is covered. Can the patient read it out?`,
        right: ["Yes. The right half of the view goes to the left side of the brain, from the open eye too", "Each eye alone reaches both sides."],
        wrong: [["No, because the right eye belongs to the right side of the brain", "No side has an eye of its own. The right eye sends fibers to both.", "one-eye-one-side"], ["No, because what is on the right goes to the right side", "The image is turned around, so the right half of the view goes to the left side.", "forgot-flip"]],
        solution: ["Which half of the view? The right one. So the word is meant for the left side of the brain.", "Which eye? Only the right one is open. Half of its fibers cross over to the left side.", "They are the ones that carry the right half of the view.", "So the speaking side gets the word, and the bridge is not even needed."],
        sense: "Cover an eye or not, for this question only the side of the view counts.",
        because: "Shown on the left of the point, the word would go to the silent right side with either eye, and the patient would say \"nothing\".",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), side = r.pick(SIDES);
      return {
        question: `After a stroke at the back of the ${side} side of the brain, ${who} finds that reading English has become ${side === "left" ? "very slow. The eyes no longer know where to go next" : "possible, but finding the start of each new line is hard"}. Why?`,
        right: [side === "left" ? "The words still to come lie on the right, and that half of the view is gone" : "The start of the line lies on the left, and that half of the view is gone", `An injury on the ${side} takes away the ${other(side)} half, for both eyes.`],
        wrong: [[side === "left" ? "The words already read lie on the left, and that half of the view is gone" : "The end of the line lies on the right, and that half of the view is gone", `An injury on the ${side} takes away the ${other(side)} half of the view, not the ${side} half.`, "forgot-flip"], [`The ${side} eye sees nothing, so ${who} reads with one eye`, "Neither eye is blind. And reading with one eye is no trouble: try it.", "one-eye-one-side"]],
        solution: [`The ${side} side of the brain has the ${other(side)} half of the view. So everything to the ${other(side)} of the point that ${who} looks at is missing.`, "English runs from left to right.", side === "left" ? "While you read one word, you already see the next one coming on the right, and it guides your eyes." : "At the end of a line your eyes must jump far to the left, to a place they can already see.", `For ${who} this guide is gone.`],
        sense: side === "left" ? "For someone who reads Arabic or Hebrew, from right to left, the same injury would do less harm to reading." : "A strip of red paper along the left edge of the page helps: search until you see the red.",
        because: `Cover the page to the ${other(side)} of the word you are reading with a card and move it along. You will notice the same trouble.`,
      };
    },
  ],
};

const pairs = (n: number) => (n * (n - 1)) / 2;
/** How many groups of `size` photons share a rod on average, found from the chance that a rod gets 2, 3, 4 and so on. */
function meetings(n: number, rods: number, size: number) {
  const choose = (a: number, b: number) => { let out = 1; for (let i = 0; i < b; i++) out = (out * (a - i)) / (i + 1); return out; };
  let sum = 0;
  for (let k = size; k <= n; k++) sum += choose(k, size) * choose(n, k) * (1 / rods) ** k * (1 - 1 / rods) ** (n - k);
  return rods * sum;
}

/** Few photons, many rods. */
function photonProblem(r: Random, level: Level): Made | null {
  if (level === 1) {
    const kind = r.int(1, 3);
    if (kind === 1) {
      const n = r.int(4, 16), P = pairs(n), who = r.pick(PEOPLE);
      const [story, one, again, self, unit] = r.pick([
        [`A flash puts ${n} photons on a patch of rods. How many different pairs of photons can you form?`, "photon", "The pair of photon 1 and photon 2 is the same as the pair of photon 2 and photon 1.", "No photon makes a pair with itself.", "pairs"],
        [`${n} people meet, and each one shakes hands with every other one, once. How many handshakes are there?`, "person", `When ${who} shakes a hand, the other one shakes ${who}'s.`, "Nobody shakes their own hand.", "handshakes"],
        [`${n} drops of rain fall on a tiled floor. In how many ways can you pick two of these drops?`, "drop", "Drop 1 with drop 2 is the same choice as drop 2 with drop 1.", "No drop makes a pair with itself.", "ways"],
        [`${n} teams play a tournament, each team once against every other. How many games are played?`, "team", "The game of A against B is the same game as B against A.", "No team plays against itself.", "games"],
      ] as const);
      return {
        question: story,
        right: { value: P, why: `Each ${one} goes with ${n - 1} others: ${n} × ${n - 1} = ${num(n * (n - 1))}. That counts every pair twice, so it is ${P}.` },
        wrong: [
          { value: n * (n - 1), why: `This counts every pair twice. ${again}`, mistake: "stopped-early", work: [`${n} × ${n - 1} = ${num(n * (n - 1))}`] },
          { value: n / 2, why: `That is how many couples you get if each ${one} may be used only once. Here each one is paired with all the others.`, mistake: "photons-not-pairs", work: [`${n} / 2 = ${num(n / 2)}`] },
          { value: (n * n) / 2, why: `${self} So each one has ${n - 1} partners and not ${n}.`, mistake: "one-part-only", work: [`${n} × ${n} / 2 = ${num((n * n) / 2)}`] },
        ],
        typed: { unit, hint: `How many partners does the first ${one} have? And have you counted each pair only once?` },
        solution: [`Take one ${one}. There are ${n - 1} others to go with it.`, `For all ${n} that makes ${n} × ${n - 1} = ${num(n * (n - 1))}. ${again}`, `So every pair was counted twice, and there are ${num(n * (n - 1))} / 2 = ${P}.`],
        sense: `Count another way for a check: the first has ${n - 1} partners, the next ${n - 2} new ones, and so on down to 1.`,
        proof: () => { let count = 0; for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) count++; return count; },
      };
    }
    if (kind === 2) {
      const n = r.int(6, 12), P = pairs(n), R = r.pick([200, 300, 400, 500, 600, 800, 1000]), F = r.pick([100, 1000]), value = (F * P) / R;
      return {
        question: `${n} photons land at random on ${num(R)} rods. They form ${P} pairs, and each pair has 1 chance in ${num(R)} to share a rod. How many such meetings are there, on average, in ${num(F)} flashes?`,
        right: { value, why: `One flash has ${P} × 1/${num(R)} = ${num(P / R)} meetings on average, and ${num(F)} flashes have ${num(F)} times as many.` },
        wrong: [
          { value: (F * n) / R, why: `You used the ${n} photons. But it takes two to meet, and there are ${P} pairs.`, mistake: "photons-not-pairs", work: [`${n} / ${num(R)} × ${num(F)} = ${num((F * n) / R)}`] },
          { value: P / R, why: `That is the average for a single flash. The question is about ${num(F)} of them.`, mistake: "stopped-early", work: [`${P} / ${num(R)} = ${num(P / R)}`] },
          { value: (F * R) / P, why: "The division is upside down. More rods must make meetings rarer.", mistake: "upside-down", work: [`${num(R)} / ${P} = ${num(R / P)}`, `${num(R / P)} × ${num(F)} = ${num((F * R) / P)}`] },
        ],
        typed: { unit: "meetings", hint: "Every pair gets its own small chance. Add up the chances of all pairs, and then of all flashes." },
        solution: [`Take one pair. Wherever the first photon lands, the second has 1 chance in ${num(R)} to hit the same rod.`, `There are ${P} pairs in a flash: ${P} / ${num(R)} = ${num(P / R)} meetings on average.`, `In ${num(F)} flashes that is ${num(F)} × ${num(P / R)} = ${num(value)}.`],
        sense: "People see such flashes more than half the time. If the rods needed two photons each, it would be only this rare.",
        proof: () => F * meetings(n, R, 2),
      };
    }
    const E = r.pick([50, 60, 80, 90, 100, 120, 150]), per = r.pick([5, 10, 12.5, 15, 20]), value = (E * per) / 100, rest = E - value;
    if (!Number.isInteger(value)) return null;
    const lost = r.pick(["The rest is reflected, absorbed in the eye or slips between the rods", "The others are lost in the lens, in the jelly of the eye or between the rods"]), missed = r.chance(0.3);
    return {
      question: `A weak flash sends ${E} photons to the eye. Only ${num(per)}% of them are caught by rods. ${lost}. How many are ${missed ? "not caught" : "caught"}?`,
      right: { value: missed ? rest : value, why: missed ? `${num(per)}% of ${E} is ${value}, so ${E} − ${value} = ${rest} are lost.` : `${num(per)}% of ${E} is ${E} × ${num(per / 100)} = ${value}.` },
      wrong: [
        { value: missed ? value : rest, why: missed ? "That is how many are caught. The question asks about the others." : "That is how many are lost. The question asks about those that are caught.", mistake: "stopped-early", work: [missed ? `${E} × ${num(per / 100)} = ${value}` : `${E} − ${value} = ${rest}`] },
        { value: E / per, why: `${num(per)}% means ${num(per)} out of a hundred, so multiply by ${num(per / 100)}. You divided by ${num(per)}.`, mistake: "upside-down", work: [`${E} / ${num(per)} = ${num(E / per)}`] },
        { value: E * per, why: "The percent sign was lost. A percent is one part in a hundred.", mistake: "lost-unit", work: [`${E} × ${num(per)} = ${num(E * per)}`] },
      ],
      typed: { unit: "photons", hint: `${num(per)} out of every hundred are caught.` },
      solution: [`${num(per)}% means ${num(per)} out of a hundred, so the share is ${num(per / 100)}.`, `${E} × ${num(per / 100)} = ${value} photons are caught.`, ...(missed ? [`The others are lost: ${E} − ${value} = ${rest}.`] : [])],
      sense: "In the real experiment about 100 photons reached the eye, and about 10 were caught.",
      proof: () => { let caught = 0, left = 0; for (let i = 0; i < E * 1000; i++) if ((i % 1000) < per * 10) caught++; else left++; return (missed ? left : caught) / 1000; },
    };
  }
  if (level === 2) {
    const kind = r.int(1, 3);
    if (kind === 1) {
      const [n, R, story, what, place] = r.pick([
        [r.int(5, 14), r.pick([300, 400, 500, 600, 800]), "photons are caught in a patch of", "photons", "rods"], [r.int(8, 20), r.pick([1000, 1200, 1500, 2000]), "raindrops fall on a floor of", "drops", "tiles"],
        [r.int(6, 14), r.pick([400, 500, 900]), "seeds are blown at random into a field of", "seeds", "holes"], [r.int(5, 12), r.pick([250, 500, 750]), "letters are put, by someone who does not look, into a wall of", "letters", "boxes"],
      ] as const), P = pairs(n), F = r.pick([100, 1000]), value = (F * P) / R, times = place === "rods" ? "flashes" : "times";
      if (value < 0.5) return null;
      return {
        question: `${n} ${story} ${num(R)} ${place}. How often do two of them share one of the ${place}, on average, ${times === "flashes" ? `in ${num(F)} flashes` : `if this happens ${num(F)} times`}? Count every pair that shares.`,
        right: { value, why: `${n} ${what} make ${n} × ${n - 1} / 2 = ${P} pairs. Each has 1 chance in ${num(R)}, and there are ${num(F)} tries.` },
        wrong: [
          { value: (F * n) / R, why: `You counted the ${what} and not the pairs. It takes two to share.`, mistake: "photons-not-pairs", work: [`${n} / ${num(R)} × ${num(F)} = ${num((F * n) / R)}`] },
          { value: 2 * value, why: `Every pair was counted twice: once from each of its two ${what}.`, mistake: "stopped-early", work: [`${n} × ${n - 1} = ${num(n * (n - 1))}`, `${num(n * (n - 1))} / ${num(R)} × ${num(F)} = ${num(2 * value)}`] },
          { value: (F * P) / R ** 2, why: `You asked for a certain one of the ${num(R)} ${place}. But any of them will do, so the first may land where it likes.`, mistake: "one-part-only", work: [`1/${num(R)} × 1/${num(R)} for each pair`, `${P} × ${num(F)} / ${below(R * R)} = ${num((F * P) / R ** 2)}`] },
          { value: P / R, why: `That is the average for one try. The question is about ${num(F)} of them.`, mistake: "stopped-early", work: [`${P} / ${num(R)} = ${num(P / R)}`] },
        ],
        typed: { unit: "times", hint: `How many pairs do ${n} ${what} make? What is the chance for one pair?` },
        solution: [`First the pairs. Each of the ${n} goes with ${n - 1} others, and that counts each pair twice: ${n} × ${n - 1} / 2 = ${P}.`, `Now one pair. The first one lands anywhere. The second has 1 chance in ${num(R)} to land in the same place.`, `So one try has ${P} / ${num(R)} = ${num(P / R)} shared places on average.`, `In ${num(F)} tries that makes ${num(value)}.`],
        sense: `Though ${n} is very little next to ${num(R)}, sharing is ${num((n - 1) / 2)} times as common as ${n}/${num(R)} would make you think.`,
        proof: () => F * meetings(n, R, 2),
      };
    }
    if (kind === 2) {
      const R = r.pick([200, 300, 400, 500, 800, 1000]), T = r.pick([120, 150, 160, 200]), t = r.pick([0.1, 0.2, 0.25, 0.5]), value = (R * t) / T;
      return {
        question: `Even in complete darkness a rod now and then fires by itself, because heat has shaken a molecule. Say each rod does this once in ${T} seconds on average. How many false signals come from a patch of ${num(R)} rods within ${num(t)} seconds?`,
        right: { value, why: `The patch gives ${num(R)}/${T} = ${num(R / T)} false signals in a second, and ${num(t)} times that in ${num(t)} seconds.` },
        wrong: [
          { value: R / T, why: `That is how many come in one second. The question asks about ${num(t)} seconds.`, mistake: "stopped-early", work: [`${num(R)} / ${T} = ${num(R / T)}`] },
          { value: t / T, why: `That is for a single rod. There are ${num(R)} of them.`, mistake: "one-part-only", work: [`${num(t)} / ${T} = ${num(t / T)}`] },
          { value: (T * t) / R, why: "The division is upside down. More rods must give more false signals.", mistake: "upside-down", work: [`${T} / ${num(R)} × ${num(t)} = ${num((T * t) / R)}`] },
          { value: R * t, why: `You let each rod fire once a second. It does so only once in ${T} seconds.`, mistake: "one-part-only", work: [`${num(R)} × ${num(t)} = ${num(R * t)}`] },
        ],
        typed: { unit: "signals", hint: "How many does the whole patch give in one second?" },
        solution: [`One rod fires once in ${T} seconds. So in one second it fires 1/${T} times on average.`, `${num(R)} rods together give ${num(R)}/${T} = ${num(R / T)} signals in a second.`, `In ${num(t)} seconds that is ${num(R / T)} × ${num(t)} = ${num(value)}.`],
        sense: "So one signal from such a patch proves nothing. That is why the brain waits for several rods to agree before you notice a flash.",
        proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) sum += (R * t) / 1000 / T; return sum; },
      };
    }
    const n = r.int(6, 14), P = pairs(n), in100 = r.pick([1, 2, 2.5, 3, 4, 5]), R = (P * 100) / in100;
    if (!Number.isInteger(R)) return null;
    return {
      question: `A flash puts ${n} photons on a patch of rods. In only ${in100} of 100 flashes, on average, do two of them share a rod. About how many rods are in the patch?`,
      right: { value: R, why: `There are ${n} × ${n - 1} / 2 = ${P} pairs. ${P}/R must be ${num(in100 / 100)}, so R = ${P}/${num(in100 / 100)} = ${num(R)}.` },
      wrong: [
        { value: (n * 100) / in100, why: `You used the ${n} photons. It takes two to share, and there are ${P} pairs.`, mistake: "photons-not-pairs", work: [`${n} / ${num(in100 / 100)} = ${num((n * 100) / in100)}`] },
        { value: 2 * R, why: "Every pair was counted twice.", mistake: "stopped-early", work: [`${n} × ${n - 1} = ${num(n * (n - 1))}`, `${num(n * (n - 1))} / ${num(in100 / 100)} = ${num(2 * R)}`] },
        { value: (P * in100) / 100, why: "You multiplied. But the rarer the sharing, the more rods there must be.", mistake: "upside-down", work: [`${P} × ${num(in100 / 100)} = ${num((P * in100) / 100)}`] },
        { value: P / in100, why: `${in100} of 100 flashes is a share of ${num(in100 / 100)}, not ${in100}.`, mistake: "lost-unit", work: [`${P} / ${in100} = ${num(P / in100)}`] },
      ],
      typed: { unit: "rods", hint: "Write the rule for one flash, pairs divided by rods, and turn it around." },
      solution: [`${n} photons make ${n} × ${n - 1} / 2 = ${P} pairs.`, `Each pair has 1 chance in R to share a rod, so in one flash there are ${P}/R meetings on average.`, `This must be ${in100} in 100, or ${num(in100 / 100)}.`, `So R = ${P} / ${num(in100 / 100)} = ${num(R)} rods.`],
      sense: "This is how one can count things that one cannot see: from how often two hits fall together.",
      proof: () => solve((rods) => -(meetings(n, rods, 2) - in100 / 100), 5, 1e6),
    };
  }
  const kind = r.int(1, 3), R = r.pick([300, 400, 500, 600, 800]);
  if (kind === 1) {
    const k = r.pick([8, 10, 12, 15]), n = r.int(5, 12), E = n * k, P = pairs(n), F = r.pick([100, 1000]), value = (F * P) / R;
    return {
      question: `Flashes of ${E} photons each reach an eye. One photon in ${k} is caught, always in the same patch of ${R} rods. Suppose a rod answered only when it caught two at once. In ${num(F)} flashes, how many times would that happen, on average?`,
      right: { value, why: `${E}/${k} = ${n} photons are caught. They make ${P} pairs, and ${P}/${R} × ${num(F)} = ${num(value)}.` },
      wrong: [
        { value: (F * n) / R, why: `You compared the ${n} caught photons with the ${R} rods. But two must meet, so count the ${P} pairs.`, mistake: "photons-not-pairs", work: [`${E} / ${k} = ${n}`, `${n} / ${R} × ${num(F)} = ${num((F * n) / R)}`] },
        { value: (F * pairs(E)) / R, why: `You used all ${E} photons. Only one in ${k} is caught by a rod at all.`, mistake: "one-part-only", work: [`${E} × ${E - 1} / 2 = ${num(pairs(E))}`, `${num(pairs(E))} / ${R} × ${num(F)} = ${num((F * pairs(E)) / R)}`] },
        { value: (F * pairs(E)) / k / R, why: `Not one pair in ${k} survives, but one in ${k * k}: both photons must be caught.`, mistake: "one-part-only", work: [`${num(pairs(E))} pairs / ${k} = ${num(pairs(E) / k)}`, `${num(pairs(E) / k)} / ${R} × ${num(F)} = ${num((F * pairs(E)) / k / R)}`] },
        { value: 2 * value, why: "Every pair was counted twice.", mistake: "stopped-early", work: [`${n} × ${n - 1} = ${num(n * (n - 1))}`, `${num(n * (n - 1))} / ${R} × ${num(F)} = ${num(2 * value)}`] },
      ],
      typed: { unit: "times", hint: "First find how many photons are caught. Then count the pairs among those." },
      solution: [`Caught are ${E} / ${k} = ${n} photons in each flash.`, `They form ${n} × ${n - 1} / 2 = ${P} pairs.`, `Each pair has 1 chance in ${R} to hit one rod: ${P} / ${R} = ${num(P / R)} for a flash.`, `In ${num(F)} flashes that makes ${num(value)}.`],
      sense: "Yet people report such flashes more than half the time. So one photon must be enough for a rod.",
      proof: () => F * meetings(n, R, 2),
    };
  }
  if (kind === 2) {
    const n = r.int(6, 14), [each, hue] = r.pick([[4, "blue-green"], [3.5, "yellow-green"]] as const), k = r.pick([5, 8, 10, 12]), E = n * k, joules = E * each, P = pairs(n), value = (1000 * P) / R;
    const [front, power] = joules >= 1000 ? [joules / 1000, "10⁻¹⁶"] : joules >= 100 ? [joules / 100, "10⁻¹⁷"] : [joules / 10, "10⁻¹⁸"];
    return {
      question: `One photon of ${hue} light carries ${num(each)} × 10⁻¹⁹ joules. A flash brings ${num(front)} × ${power} joules to the eye, and one photon in ${k} is caught in a patch of ${R} rods. In 1,000 such flashes, how often do two photons share a rod, on average?`,
      right: { value, why: `The flash has ${num(front)} × ${power} / (${num(each)} × 10⁻¹⁹) = ${E} photons. ${n} of them are caught. They make ${P} pairs, and 1,000 × ${P}/${R} = ${num(value)}.` },
      wrong: [
        { value: (1000 * n) / R, why: `You counted the ${n} caught photons. Two must share, so it is the ${P} pairs that count.`, mistake: "photons-not-pairs", work: [`${E} / ${k} = ${n}`, `1,000 × ${n} / ${R} = ${num((1000 * n) / R)}`] },
        { value: (1000 * pairs(E)) / R, why: `Those are the pairs among all ${E} photons. Only one photon in ${k} is caught.`, mistake: "one-part-only", work: [`${E} × ${E - 1} / 2 = ${num(pairs(E))}`, `1,000 × ${num(pairs(E))} / ${R} = ${num((1000 * pairs(E)) / R)}`] },
        { value: 2 * value, why: "Every pair was counted twice.", mistake: "stopped-early", work: [`${n} × ${n - 1} = ${num(n * (n - 1))}`, `1,000 × ${num(n * (n - 1))} / ${R} = ${num(2 * value)}`] },
        { value: P / R, why: "That is the average for one flash. The question asks about 1,000.", mistake: "stopped-early", work: [`${P} / ${R} = ${num(P / R)}`] },
      ],
      typed: { unit: "times", hint: "Go step by step: energy to photons, photons to caught ones, caught ones to pairs." },
      solution: [`How many photons are in the flash? As often as one photon's energy fits in: ${num(front)} × ${power} / (${num(each)} × 10⁻¹⁹) = ${E}.`, `Caught are ${E} / ${k} = ${n}.`, `Pairs: ${n} × ${n - 1} / 2 = ${P}.`, `Each has 1 chance in ${R}, so 1,000 flashes give 1,000 × ${P} / ${R} = ${num(value)}.`],
      sense: "A mosquito in flight has billions of times as much energy as this whole flash. And yet it can be seen.",
      proof: () => 1000 * meetings(Math.round((joules * 1e-19) / (each * 1e-19) / k), R, 2),
    };
  }
  const n = r.int(8, 16), small = r.pick([100, 120, 150, 200, 250, 300]), triples = (n * (n - 1) * (n - 2)) / 6, value = (1e4 * triples) / small ** 2;
  if (value < 2) return null;
  return {
    question: `Suppose a rod answered only after catching three photons at once. ${n} photons land at random on ${small} rods. In 10,000 flashes, how often would three of them meet in one rod, on average?`,
    right: { value, why: `There are ${n} × ${n - 1} × ${n - 2} / 6 = ${num(triples)} ways to pick three. The second and the third must each hit the rod of the first, 1/${small} × 1/${small}.` },
    wrong: [
      { value: (1e4 * triples) / small, why: `Two photons have to follow the first one, and each has only 1 chance in ${small}. You counted one of these chances.`, mistake: "one-part-only", work: [`${num(triples)} / ${small} × 10,000 = ${num((1e4 * triples) / small)}`] },
      { value: (1e4 * pairs(n)) / small, why: "That is how often two meet. Here three are needed.", mistake: "one-part-only", work: [`${n} × ${n - 1} / 2 = ${pairs(n)}`, `${pairs(n)} / ${small} × 10,000 = ${num((1e4 * pairs(n)) / small)}`] },
      { value: 6 * value, why: "You counted every group of three six times, once for each order.", mistake: "stopped-early", work: [`${n} × ${n - 1} × ${n - 2} = ${num(n * (n - 1) * (n - 2))}`, `${num(n * (n - 1) * (n - 2))} × 10,000 / ${below(small ** 2)} = ${num(6 * value)}`] },
      { value: (1e4 * n) / small, why: "You compared photons with rods. It is groups of three that count.", mistake: "photons-not-pairs", work: [`${n} / ${small} × 10,000 = ${num((1e4 * n) / small)}`] },
    ],
    typed: { unit: "times", hint: "Do as with pairs: how many groups of three are there, and what is the chance that the second and the third follow the first?" },
    solution: [`Groups of three: ${n} ways for the first, ${n - 1} for the second, ${n - 2} for the third. Each group turns up in 6 orders, so ${num(n * (n - 1) * (n - 2))} / 6 = ${num(triples)}.`, `The first photon lands anywhere. The second must hit the same rod, 1 chance in ${small}. So must the third.`, `One flash: ${num(triples)} / (${small} × ${small}) = ${num(triples / small ** 2)}.`, `10,000 flashes: ${num(value)}.`],
    sense: `Two meet in one rod ${num((pairs(n) / small) / (triples / small ** 2), 2)} times as often. Each further photon that a rod asks for makes an answer much rarer.`,
    proof: () => 1e4 * meetings(n, small, 3),
  };
}

const DEGREE = 180 / Math.PI;
/** The width with the smallest sum, found by trying narrower and wider ones. */
function bestWidth(blur: (width: number) => number, low: number, high: number) {
  let [a, b] = [Math.log(low), Math.log(high)];
  for (let i = 0; i < 100; i++) { const p = a + (b - a) / 3, q = b - (b - a) / 3; if (blur(Math.exp(p)) < blur(Math.exp(q))) b = q; else a = p; }
  return Math.exp((a + b) / 2);
}
const INSECTS = [["A housefly", [0.8, 0.9, 1]], ["A hoverfly", [1.2, 1.5, 1.8]], ["A wasp", [1.2, 1.5, 2]], ["A robber fly", [1.5, 1.8, 2]], ["A bumblebee", [1.5, 2, 2.4]], ["A praying mantis", [2, 2.5, 3]], ["A hawk moth", [1.8, 2, 2.4]], ["A dragonfly", [3, 3.5, 4, 5]], ["A shrimp", [1.5, 2, 2.5]], ["A crab", [2, 2.5, 3]], ["A mosquito", [0.3, 0.4]], ["An ant", [0.25, 0.3, 0.4]]] as const;
const COLORS = [[0.36, "ultraviolet"], [0.4, "violet"], [0.45, "blue"], [0.5, "blue-green"], [0.55, "green"], [0.6, "orange"]] as const;

/** The best width of an opening: the bee's eye and its relatives. */
function tubeProblem(r: Random, level: Level): Made | null {
  const [name, sizes] = r.pick(INSECTS), R = r.pick(sizes), [wave, color] = r.pick(COLORS), micro = R * 1000, low = name.charAt(0).toLowerCase() + name.slice(1);
  if (level === 1) {
    const kind = r.int(1, 4);
    if (kind <= 2) {
      const d = Math.sqrt(wave * micro);
      return {
        question: `${name} has ball-shaped eyes of radius ${num(R)} mm. What is the best width of the tubes for ${color} light with a wavelength of ${num(wave)} millionths of a meter? Answer in millionths of a meter.`,
        right: { value: d, why: `d² = λ r = ${num(wave)} × ${num(micro)} = ${num(wave * micro)}, and the root is ${num(d)}.` },
        wrong: [
          { value: wave * micro, why: "That is the square of the width. The root is still missing.", mistake: "stopped-early", work: [`${num(wave)} × ${num(micro)} = ${num(wave * micro)}`] },
          { value: Math.sqrt(wave * R), why: `The radius went in as ${num(R)}. In millionths of a meter it is ${num(micro)}.`, mistake: "lost-unit", work: [`√(${num(wave)} × ${num(R)}) = ${num(Math.sqrt(wave * R))}`] },
          { value: Math.sqrt(micro / wave), why: "You divided. But longer waves spread more, so they need wider tubes, not narrower ones.", mistake: "upside-down", work: [`√(${num(micro)} / ${num(wave)}) = ${num(Math.sqrt(micro / wave))}`] },
        ],
        typed: { unit: "millionths", hint: "d² = λ r, with both lengths in millionths of a meter. 1 mm is 1,000 of them." },
        solution: [`Bring both lengths into millionths of a meter: r = ${num(R)} mm = ${num(micro)}.`, `At the best width the two blurs are equal: d/r = λ/d, so d² = λ r.`, `d² = ${num(wave)} × ${num(micro)} = ${num(wave * micro)}.`, `d = √${num(wave * micro)} = ${num(d)} millionths of a meter.`],
        sense: `That is ${num(d / wave, 2)} waves side by side. The tubes in real insects are about 10 to 50 millionths wide, thinner than most hairs.`,
        proof: () => bestWidth((w) => w / micro + wave / w, 0.1, micro),
      };
    }
    const d = r.pick([10, 12, 15, 20, 25, 30, 35]), spread = kind === 3, value = (spread ? wave / d : d / micro) * DEGREE;
    return {
      question: spread
        ? `${capital(color)} light with a wavelength of ${num(wave)} millionths of a meter enters a tube that is ${d} millionths of a meter wide. By about what angle does it spread, in degrees? One radian is 57.3°.`
        : `${name} has an eye of radius ${num(R)} mm with tubes ${d} millionths of a meter wide. By what angle do the directions of two neighboring tubes differ, in degrees? One radian is 57.3°.`,
      right: { value, why: spread ? `λ/d = ${num(wave)}/${d} = ${num(wave / d)} radians, and that times 57.3 is ${num(value)}°.` : `d/r = ${d}/${num(micro)} = ${num(d / micro)} radians, and that times 57.3 is ${num(value)}°.` },
      wrong: [
        { value: value / DEGREE, why: "That is the angle in radians. The question asks for degrees.", mistake: "lost-unit", work: [spread ? `${num(wave)} / ${d} = ${num(wave / d)}` : `${d} / ${num(micro)} = ${num(d / micro)}`] },
        { value: spread ? d / wave : micro / d, why: spread ? "You divided the wrong way around. A narrower tube must spread the light more." : "You divided the wrong way around. In a larger eye the neighbors point more nearly the same way.", mistake: "upside-down", work: [spread ? `${d} / ${num(wave)} = ${num(d / wave)}` : `${num(micro)} / ${d} = ${num(micro / d)}`] },
        ...(spread ? [] : [{ value: (d / R) * DEGREE, why: `The radius went in as ${num(R)}. In millionths of a meter it is ${num(micro)}.`, mistake: "lost-unit", work: [`${d} / ${num(R)} × 57.3 = ${num((d / R) * DEGREE)}`] }]),
      ],
      typed: { unit: "°", hint: spread ? "The angle is about λ/d, in radians." : "Think of the tubes as standing on a circle of radius r. The angle is d/r, in radians." },
      solution: spread
        ? [`A wave that goes through an opening of width d spreads by about λ/d.`, `Both lengths are in millionths of a meter, so ${num(wave)} / ${d} = ${num(wave / d)} radians.`, `In degrees: ${num(wave / d)} × 57.3 = ${num(value)}°.`]
        : [`The tubes stand side by side on a ball. From one to the next you move ${d} millionths of a meter along it.`, `The angle is this step divided by the radius: ${d} / ${num(micro)} = ${num(d / micro)} radians.`, `In degrees: ${num(d / micro)} × 57.3 = ${num(value)}°.`],
      sense: `The full Moon is 0.5° wide. This angle is ${num(value / 0.5, 2) === "1" ? "just" : `${num(value / 0.5, 2)} times`} as large.`,
      proof: () => spread
        // The first direction in which the two halves of the opening cancel: the paths from an edge and from the middle differ by half a wave.
        ? solve((a) => (d / 2) * Math.sin(a / DEGREE) - wave / 2, 0.01, 60)
        // How many tubes fit around the whole circle?
        : 360 / ((2 * Math.PI * micro) / d),
    };
  }
  if (level === 2) {
    const kind = r.int(1, 3), d = Math.sqrt(wave * micro);
    if (kind === 1) {
      const light = r.chance(0.2), [k, root] = light ? r.pick([[1.44, 1.2], [1.5625, 1.25]] as const) : r.pick([[4, 2], [9, 3], [2.25, 1.5], [6.25, 2.5], [16, 4], [1.44, 1.2]] as const), first = r.pick([10, 11, 12, 13, 14, 15, 16, 18, 20, 22]), value = first * root;
      // No insect has eyes of more than about 6 mm.
      if ((first * first * k) / 400 > 6) return null;
      return {
        question: light
          ? `For a certain eye, tubes ${first} millionths of a meter wide are best in light of 400 nanometers. What width would be best in light of ${num(400 * k)} nanometers, in the same eye?`
          : `In a small insect the best width of the tubes is ${first} millionths of a meter. A larger relative has eyes of ${num(k)} times the radius and lives in the same light. What width is best for it, in millionths of a meter?`,
        right: { value, why: `d = √(λ r), so ${light ? "a wavelength" : "a radius"} ${num(k)} times as large makes the best width √${num(k)} = ${num(root)} times as large.` },
        wrong: [
          { value: first * k, why: "You let the width grow evenly. It goes with the root, because d² = λ r.", mistake: "grows-evenly", work: [`${first} × ${num(k)} = ${num(first * k)}`] },
          { value: first, why: light ? "The wavelength matters. Longer waves spread more, so a wider tube is better." : "The size of the eye matters. In a larger eye neighboring tubes point more nearly the same way, so they can afford to be wider.", mistake: "one-part-only", work: [`It stays at ${first}.`] },
          { value: first / root, why: "The root is right, and you divided by it. A larger λ r makes the best width larger.", mistake: "upside-down", work: [`${first} / ${num(root)} = ${num(first / root)}`] },
        ],
        typed: { unit: "millionths", hint: "How does the best width depend on λ and r? What does a root do with a factor?" },
        solution: [`The best width is d = √(λ r).`, `${light ? "The wavelength" : "The radius"} is ${num(k)} times as large, and the other one stays the same. So d² becomes ${num(k)} times as large.`, `d itself becomes √${num(k)} = ${num(root)} times as large.`, `${first} × ${num(root)} = ${num(value)} millionths of a meter.`],
        sense: light ? "An animal that lives in red light needs wider tubes than one that uses ultraviolet." : "Large insects do have wider tubes than small ones, but the difference is smaller than that between their eyes.",
        proof: () => { const r0 = (first * first) / 0.4; return light ? bestWidth((w) => w / r0 + (0.4 * k) / w, 0.1, r0) : bestWidth((w) => w / (r0 * k) + 0.4 / w, 0.1, r0); },
      };
    }
    if (kind === 2) {
      const width = r.pick([10, 12, 15, 16, 18, 20, 24, 25, 28, 30]), value = (width * width) / wave / 1000;
      if (value > 8) return null;
      return {
        question: `Under the microscope the tubes of an insect's eye are ${width} millionths of a meter wide. If that is the best width for ${color} light of ${num(wave)} millionths of a meter, what is the radius of the eye, in millimeters?`,
        right: { value, why: `From d² = λ r comes r = ${width}² / ${num(wave)} = ${num(value * 1000)} millionths of a meter, which is ${num(value)} mm.` },
        wrong: [
          { value: value * 1000, why: "That is the radius in millionths of a meter. The question asks for millimeters.", mistake: "lost-unit", work: [`${width}² / ${num(wave)} = ${num(value * 1000)}`] },
          { value: width / wave, why: "The width has to be squared first: d² = λ r.", mistake: "grows-evenly", work: [`${width} / ${num(wave)} = ${num(width / wave)}`] },
          { value: (width * width * wave) / 1000, why: "You multiplied by the wavelength. To get r alone, divide by it.", mistake: "upside-down", work: [`${width}² × ${num(wave)} = ${num(width * width * wave)}`, `${num((width * width * wave) / 1000)} mm`] },
        ],
        typed: { unit: "mm", hint: "Start from d² = λ r and solve for r. All in millionths of a meter, and only then in millimeters." },
        solution: [`At the best width d² = λ r. We know d and λ, so r = d² / λ.`, `d² = ${width} × ${width} = ${width * width}.`, `r = ${width * width} / ${num(wave)} = ${num(value * 1000)} millionths of a meter.`, `1,000 millionths of a meter are 1 mm, so r = ${num(value)} mm.`],
        sense: value < 5 ? "Insects do have eyes about this size." : "That would be a large insect, such as a big dragonfly.",
        proof: () => solve((mm) => bestWidth((w) => w / (mm * 1000) + wave / w, 0.1, mm * 1000) - width, 0.05, 20),
      };
    }
    const value = 2 * Math.sqrt(wave / micro) * DEGREE;
    return {
      question: `${name} has eyes of radius ${num(R)} mm, with tubes of just the best width for light of ${num(wave)} millionths of a meter. Add both blurs, d/r and λ/d. How large is the smallest angle this eye can tell apart, in degrees? One radian is 57.3°.`,
      right: { value, why: `The best width is √(${num(wave)} × ${num(micro)}) = ${num(d)}. Each blur is ${num(d / micro)} radians, so both make ${num((2 * d) / micro)}, which is ${num(value)}°.` },
      wrong: [
        { value: value / 2, why: "That is one of the two blurs. The other one is just as large at the best width.", mistake: "one-part-only", work: [`${num(d)} / ${num(micro)} × 57.3 = ${num(value / 2)}°`] },
        { value: value / DEGREE, why: "That is the angle in radians. The question asks for degrees.", mistake: "lost-unit", work: [`2 × ${num(d)} / ${num(micro)} = ${num((2 * d) / micro)}`] },
        { value: d, why: "That is the best width, in millionths of a meter. The angle is still to come.", mistake: "stopped-early", work: [`√(${num(wave)} × ${num(micro)}) = ${num(d)}`] },
      ],
      typed: { unit: "°", hint: "First the best width. Then one of the blurs, and think about how large the other one is." },
      solution: [`The best width is d = √(λ r) = √(${num(wave)} × ${num(micro)}) = ${num(d)} millionths of a meter.`, `Neighboring tubes differ by d/r = ${num(d)} / ${num(micro)} = ${num(d / micro)} radians.`, `The spreading is λ/d = ${num(wave)} / ${num(d)} = ${num(wave / d)} radians, just as much. That is what makes this width the best one.`, `Together ${num((2 * d) / micro)} radians, and ${num((2 * d) / micro)} × 57.3 = ${num(value)}°.`],
      sense: `Your eye can tell apart about a sixtieth of a degree. To ${low}, your face at 1 m is only about ${num(Math.max(2, Math.round(8 / value)))} dots across.`,
      proof: () => { const blur = (w: number) => (w / micro + wave / w) * DEGREE; let least = Infinity; for (let w = 1; w < 200; w += 0.02) least = Math.min(least, blur(w)); return least; },
    };
  }
  const kind = r.int(1, 4);
  if (kind === 1) {
    const k = r.pick([2, 3, 4, 5, 6, 8, 10]), narrow = r.chance(0.6), value = (k + 1 / k) / 2, who = r.pick(PEOPLE), what = r.pick(["the angle this eye can tell apart", "the total blur of this eye"]), given = r.pick([1, 1.2, 1.5, 1.6, 2, 2.4]), ask = r.chance(0.5);
    return {
      question: `${who} designs an insect's eye. With tubes of the best width it can tell apart things ${num(given)}° from each other. ${who} now makes the tubes ${k} times ${narrow ? "narrower" : "wider"} and leaves the eye as large as it was. ${ask ? "What angle can it tell apart now, in degrees?" : `How many times as large is ${what} now?`} Add both blurs, d/r and λ/d.`,
      right: { value: ask ? value * given : value, why: `At the best width both blurs are equal. Now one is ${k} times as large and the other ${k} times smaller: (${k} + ${num(1 / k)}) / 2 = ${num(value)} times as much.` },
      wrong: [
        { value: ask ? given / k : 1 / k, why: narrow ? "That would be so if only the width of the tubes counted. But the light spreads more in a narrow tube." : "The spreading did get smaller. But the tubes themselves are now wider.", mistake: narrow ? "narrower-is-sharper" : "one-part-only", work: [ask ? `${num(given)} / ${k} = ${num(given / k)}°` : `1 / ${k} = ${num(1 / k)}`] },
        { value: ask ? given * k : k, why: `Only one of the two blurs became ${k} times as large. The other one shrank.`, mistake: "grows-evenly", work: [ask ? `${num(given)} × ${k} = ${num(given * k)}°` : `${k} times`] },
        { value: ask ? given * (k + 1 / k) : k + 1 / k, why: "The total was made of two equal parts before, so compare with 2 and not with 1.", mistake: "one-part-only", work: [`${k} + ${num(1 / k)} = ${num(k + 1 / k)}`, ...(ask ? [`${num(k + 1 / k)} × ${num(given)} = ${num(given * (k + 1 / k))}°`] : [])] },
      ],
      typed: { unit: ask ? "°" : "times", hint: "At the best width the two blurs are equal. Call each of them 1. What does the change do to each?" },
      solution: [`At the best width both blurs are equal. ${ask ? `Each is half of ${num(given)}°, so ${num(given / 2)}°.` : "Call each of them 1, so the total is 2."}`, `Tubes ${k} times ${narrow ? "narrower" : "wider"} make the angle between tubes ${k} times ${narrow ? "smaller" : "larger"} and the spreading ${k} times ${narrow ? "larger" : "smaller"}.`, ask ? `The new total is ${num(given / 2)} × ${k} + ${num(given / 2)} / ${k} = ${num((given / 2) * k)} + ${num(given / 2 / k)} = ${num(value * given)}°.` : `The new total is ${k} + ${num(1 / k)} = ${num(k + 1 / k)}. Compared with 2 that is ${num(value)} times as much.`],
      sense: `${narrow ? "Wider" : "Narrower"} by the same factor would have been exactly as bad. The best width is in the middle.`,
      proof: () => { const best = Math.sqrt(0.4 * 2000), blur = (w: number) => w / 2000 + 0.4 / w; return (blur(narrow ? best / k : best * k) / blur(best)) * (ask ? given : 1); },
    };
  }
  if (kind === 2) {
    const want = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6]), who = r.pick(["a dragonfly", "a bee", "a wasp", "a hoverfly"]), angle = want / DEGREE, value = ((4 * wave) / angle ** 2) / 1000;
    return {
      question: `How large would the eye of ${who} have to be to tell apart things ${num(want)}° from each other, in light of ${num(wave)} millionths of a meter? Its tubes have the best width, and both blurs add up. Give the radius in millimeters. (${num(want)}° is ${num(angle)} radians.)`,
      right: { value, why: `Each blur may be half of the angle, ${num(angle / 2)}. So d = λ/${below(angle / 2)} = ${num(wave / (angle / 2))}, and r = d/${below(angle / 2)} = ${num(value * 1000)} millionths of a meter.` },
      wrong: [
        { value: value / 4, why: "You gave the whole angle to each blur. Together they would then be twice as much. Each may have only half.", mistake: "one-part-only", work: [`d = ${num(wave)} / ${below(angle)} = ${num(wave / angle)}`, `r = ${num(wave / angle)} / ${below(angle)} = ${num(value * 250)} millionths = ${num(value / 4)} mm`] },
        { value: value * 1000, why: "That is the radius in millionths of a meter. The question asks for millimeters.", mistake: "lost-unit", work: [`r = ${num(value * 1000)}`] },
        { value: wave / (angle / 2) , why: "That is the best width of the tubes, in millionths of a meter. The radius is one step further.", mistake: "stopped-early", work: [`${num(wave)} / ${below(angle / 2)} = ${num(wave / (angle / 2))}`] },
      ],
      typed: { unit: "mm", hint: "At the best width both blurs are equal, so each one is half of the angle. First find d from the spreading, then r." },
      solution: [`At the best width both blurs are equal. So each may be half of the angle: ${num(angle)} / 2 = ${num(angle / 2)} radians.`, `The spreading is λ/d, so d = ${num(wave)} / ${below(angle / 2)} = ${num(wave / (angle / 2))} millionths of a meter.`, `The angle between tubes is d/r, so r = ${num(wave / (angle / 2))} / ${below(angle / 2)} = ${num(value * 1000)} millionths of a meter.`, `That is ${num(value)} mm.`],
      sense: `${value > 12 ? "No insect could carry such an eye." : "That is about as large as the eyes of insects get."} Half the angle needs four times the radius. For our own sharpness, a sixtieth of a degree, it would be many meters.`,
      proof: () => solve((mm) => { const w = bestWidth((x) => x / (mm * 1000) + wave / x, 0.1, mm * 1000); return -(w / (mm * 1000) + wave / w - angle); }, 0.01, 1e5),
    };
  }
  if (kind === 3) {
    const L = r.pick([50, 80, 100, 120, 150, 200, 250, 300]), value = Math.sqrt(0.55 * L * 1000) / 1000, box = r.pick(["shoe box", "tin can", "cardboard box", "wooden box"]);
    return {
      question: `A camera without a lens: a ${box} with a small hole, and film ${L} mm behind it. The hole itself blurs each dot by its own width d. The light spreads by an angle λ/d, which on the film makes a blur of λ L/d. Which width of the hole gives the sharpest picture in green light of 0.00055 mm? Answer in millimeters.`,
      right: { value, why: `The product of the two blurs is always λ L, so their sum is smallest when they are equal: d² = 0.00055 × ${L} = ${num(0.00055 * L)}, and d = ${num(value)} mm.` },
      wrong: [
        { value: 0.00055 * L, why: "That is the square of the width. The root is still missing.", mistake: "stopped-early", work: [`0.00055 × ${L} = ${num(0.00055 * L)}`] },
        { value: 0.01, why: "A tiny hole looks good on paper. But the light would spread over a large piece of the film.", mistake: "narrower-is-sharper", work: ["As small as I can make it, say 0.01 mm.", `Then the spreading makes 0.00055 × ${L} / 0.01 = ${num(0.055 * L)} mm`] },
        { value: Math.sqrt(0.00055 / L), why: "You divided. The farther away the film, the more the spreading shows, and the wider the hole should be.", mistake: "upside-down", work: [`√(0.00055 / ${L}) = ${num(Math.sqrt(0.00055 / L))}`] },
      ],
      typed: { unit: "mm", hint: "It is the same question as with the bee. One blur grows with d, the other shrinks, and their product does not change." },
      solution: [`Two blurs: d from the hole itself, and λ L/d from the spreading.`, `Multiply them, and d drops out: the product is λ L. So the sum is smallest when the two are equal.`, `d = λ L/d gives d² = λ L = 0.00055 × ${L} = ${num(0.00055 * L)}.`, `d = √${num(0.00055 * L)} = ${num(value)} mm.`],
      sense: `Such cameras are really built, with holes of a few tenths of a millimeter, made with a fine needle.`,
      proof: () => bestWidth((w) => w + (0.00055 * L) / w, 0.001, 10),
    };
  }
  const [place, km] = r.pick([["a mirror on the Moon, 384,000 km away", 384000], ["a satellite 400 km up", 400], ["a satellite 1,000 km up", 1000], ["a satellite 36,000 km up", 36000], ["a mountain hut 25 km away", 25], ["a receiver on a tower 100 km away", 100]] as const), [nm, tint] = r.pick([[532, "green"], [650, "red"], [450, "blue"]] as const), far = km * 1000, wide = Math.sqrt(nm * 1e-9 * far);
  return {
    question: `A ${tint} laser beam of ${nm} nanometers is sent to ${place}. If it starts with the width d, it spreads by an angle of about λ/d on the way. So at the far end it is about d + λ L/d wide. With which starting width is it narrowest there, in meters?`,
    right: { value: wide, why: `The two parts have the fixed product λ L, so their sum is smallest when they are equal: d = √(λ L) = ${num(wide)} m.` },
    wrong: [
      { value: 0.001, why: "A thin beam spreads more. After a long way it would be far wider than a beam that starts wide.", mistake: "narrower-is-sharper", work: ["Start as narrow as possible, say 1 mm.", `Then λ L/d = ${num((nm * 1e-9 * far) / 0.001)} m`] },
      { value: 2 * wide, why: "That is how wide the beam is at the far end. The question asks how wide it should start.", mistake: "stopped-early", work: [`${num(wide)} + ${num(wide)} = ${num(2 * wide)} m`] },
      { value: wide * wide, why: "That is d². The root is still missing.", mistake: "stopped-early", work: [`λ L = ${num(wide * wide)}`] },
    ],
    typed: { unit: "m", hint: "One part grows with d and the other shrinks, like the two blurs in the bee's eye. Turn nanometers and kilometers into meters." },
    solution: [`The width at the far end has two parts, d and λ L/d. One grows with d, the other shrinks.`, `Their product is λ L, whatever d is. So the sum is smallest when the two are equal.`, `d² = λ L = ${num(nm * 1e-9)} × ${num(far)} = ${num(wide * wide)}, in square meters.`, `d = √${num(wide * wide)} = ${num(wide)} m.`],
    sense: `At the far end the beam is then twice as wide, ${num(2 * wide)} m. That is why light for far away is sent out through a telescope and not as a thin ray.`,
    proof: () => bestWidth((w) => w + (nm * 1e-9 * far) / w, 1e-4, 1000),
  };
}

/** What the two color cells report for the signals of the red, green and blue cones. */
const redGreen = ([R, G]: readonly number[]) => R - G;
const yellowBlue = ([R, G, B]: readonly number[]) => R + G - 2 * B;
const tint = (first: number, second: number) => {
  const a = first > 0 ? "reddish" : first < 0 ? "greenish" : "", b = second > 0 ? "yellowish" : second < 0 ? "bluish" : "";
  return a && b ? `${capital(a)} and ${b}` : a || b ? `Only ${a || b}` : "White or gray, no color";
};
const THINGS = ["A flower", "A glass bead", "A painted toy", "A butterfly's wing", "A balloon", "A ribbon", "A mosaic tile", "A fish's scale", "A poster", "A traffic light far away", "A scarf", "A feather"] as const;
const CELL = ["the first cell, red minus green,", "the second cell, red plus green minus twice blue,"] as const;

/** Color as a comparison. */
function colorProblem(r: Random, level: Level): Made | null {
  if (level === 1) {
    const [R, G, B] = [r.int(1, 14), r.int(1, 14), r.int(0, 12)], a = R - G, b = R + G - 2 * B, thing = r.pick(THINGS);
    if (!a || !b) return null;
    if (r.chance(0.4)) {
      const said = tint(a, b);
      return {
        question: `${thing} gives the signals ${R} to your red cones, ${G} to the green ones and ${B} to the blue ones. What do the two color cells say about it?`,
        right: { text: said, value: said, why: `Red minus green is ${R} − ${G} = ${num(a)}. Red plus green minus twice blue is ${R} + ${G} − ${2 * B} = ${num(b)}.` },
        wrong: [
          { text: tint(-a, b), value: tint(-a, b), why: `The first cell takes red minus green, ${R} − ${G} = ${num(a)}. ${a > 0 ? "Above zero means reddish." : "Below zero means greenish."}`, mistake: "lost-sign", work: [`${G} − ${R} = ${num(-a)}`] },
          { text: tint(a, -b), value: tint(a, -b), why: `The second cell gives ${R} + ${G} − 2 × ${B} = ${num(b)}. ${b > 0 ? "Above zero means yellowish." : "Below zero means bluish."}`, mistake: "lost-sign", work: [`2 × ${B} − ${R} − ${G} = ${num(-b)}`] },
          { text: tint(-a, -b), value: tint(-a, -b), why: "Both signs are turned around. Above zero means reddish in the first cell and yellowish in the second.", mistake: "lost-sign", work: [`${G} − ${R} = ${num(-a)}`, `2 × ${B} − ${R} − ${G} = ${num(-b)}`] },
        ],
        solution: [`First cell: red minus green, ${R} − ${G} = ${num(a)}. That is ${a > 0 ? "above zero, so reddish" : "below zero, so greenish"}.`, `Second cell: red plus green minus twice blue, ${R} + ${G} − 2 × ${B} = ${num(b)}. That is ${b > 0 ? "above zero, so yellowish" : "below zero, so bluish"}.`, `Both speak at once: ${said.toLowerCase()}.`],
        sense: Math.abs(b) > 4 * Math.abs(a) ? `The second number is by far the larger. So it is mostly ${b > 0 ? "yellow" : "blue"}, with a touch of ${a > 0 ? "red" : "green"}.` : Math.abs(a) > 3 * Math.abs(b) ? `The first number is by far the larger. So it is mostly ${a > 0 ? "red" : "green"}, with a touch of ${b > 0 ? "yellow" : "blue"}.` : a > 0 && b > 0 ? "Such a mixture is what we call orange or brown." : a > 0 ? "Such a mixture is what we call purple or pink." : b > 0 ? "Such a mixture is what we call lime green." : "Such a mixture is what we call turquoise.",
        proof: () => tint(R > G ? 1 : -1, (R + G) / 2 > B ? 1 : -1),
      };
    }
    const first = r.chance(0.35), value = first ? a : b, total = R + G + B;
    return {
      question: `${thing} gives the signals ${R} to your red cones, ${G} to the green ones and ${B} to the blue ones. What does ${first ? CELL[0] : CELL[1]} report?`,
      right: { value, why: first ? `${R} − ${G} = ${num(a)}. That is ${a > 0 ? "above zero: reddish" : "below zero: greenish"}.` : `${R} + ${G} − 2 × ${B} = ${num(b)}. That is ${b > 0 ? "above zero: yellowish" : "below zero: bluish"}.` },
      wrong: first ? [
        { value: -a, why: "You took red from green. The rule is red minus green, so that above zero means reddish.", mistake: "lost-sign", work: [`${G} − ${R} = ${num(-a)}`] },
        { value: R + G, why: "You added. That would tell how bright it is, and not on which side it lies.", mistake: "lost-sign", work: [`${R} + ${G} = ${R + G}`] },
        { value: R, why: "That is only the signal of the red cones. A cell that tells color compares two kinds.", mistake: "one-part-only", work: [`Red: ${R}`] },
      ] : [
        { value: R + G - B, why: "The blue signal counts twice, because it stands against two others.", mistake: "one-part-only", work: [`${R} + ${G} − ${B} = ${num(R + G - B)}`] },
        { value: R + G + 2 * B, why: "You added the blue. It works against the other two, so it is taken away.", mistake: "lost-sign", work: [`${R} + ${G} + ${2 * B} = ${R + G + 2 * B}`] },
        { value: total, why: "That is the report of the third cell, which adds up everything: light or dark.", mistake: "stopped-early", work: [`${R} + ${G} + ${B} = ${total}`] },
        { value: -b, why: "The sign is turned around. Above zero has to mean yellowish, which is red and green without blue.", mistake: "lost-sign", work: [`2 × ${B} − ${R} − ${G} = ${num(-b)}`] },
      ],
      typed: { unit: "", hint: first ? "Red minus green. Mind the sign." : `${R} + ${G}, and then take away the blue twice. Mind the sign.` },
      solution: first ? [`This cell compares red with green: ${R} − ${G} = ${num(a)}.`, a > 0 ? "It is above zero, so the thing looks reddish." : "It is below zero, so the thing looks greenish."] : [`Red and green together: ${R} + ${G} = ${R + G}.`, `Take away the blue twice: ${R + G} − 2 × ${B} = ${num(b)}.`, b > 0 ? "It is above zero, so the thing looks yellowish." : "It is below zero, so the thing looks bluish."],
      sense: first ? "Equal signals in red and green would give zero: neither reddish nor greenish." : "Equal signals in all three would give zero, as white paper does.",
      // Another way: count how far each signal lies above the weakest one. A gray part added to all three must not change the report.
      proof: () => { const low = Math.min(R, G, B), [p, q, s] = [R - low, G - low, B - low]; return first ? p - q : p - s + (q - s); },
    };
  }
  if (level === 2) {
    const W = r.pick([8, 10, 12, 15, 20]), t = r.int(Math.ceil(W * 0.4), W - 2), left = W - t;
    const [patch, tired, cones] = r.pick([["red", [1, 0, 0], "red cones"], ["green", [0, 1, 0], "green cones"], ["blue", [0, 0, 1], "blue cones"], ["yellow", [1, 1, 0], "red and the green cones"], ["turquoise", [0, 1, 1], "green and the blue cones"], ["purple", [1, 0, 1], "red and the blue cones"]] as const);
    const now = tired.map((x) => (x ? t : W)), [R, G, B] = now, a = redGreen(now), b = yellowBlue(now);
    const paper = r.pick(["white paper", "a white wall", "a white ceiling", "fresh snow"]), start = `White paper gives each kind of cone the signal ${W}. You stare at a ${patch} patch until the ${cones} answer the same white with only ${t}.`;
    if (r.chance(0.45)) {
      const said = tint(a, b), at = (x: number, y: number) => ({ text: tint(x, y), value: tint(x, y) }), same = tint(redGreen(tired), yellowBlue(tired));
      return {
        question: `${start} Then you look at ${paper}. What tint does it seem to have?`,
        right: { ...at(a, b), why: `The cones now say ${R}, ${G} and ${B}. Red minus green is ${num(a)}, and red plus green minus twice blue is ${num(b)}.` },
        wrong: [
          { text: same, value: same, why: `That is the tint of the patch itself. The ${cones} have grown weak, so ${paper} now looks as if it had less of that color.`, mistake: "color-in-light", work: [`I saw ${patch}, so ${patch} stays.`] },
          { ...at(0, 0), why: `The light from ${paper} is still white. But color is a comparison of the cones, and they no longer agree.`, mistake: "color-in-light", work: ["White light stays white."] },
          ...(a && b ? [{ ...at(a, -b), why: `The second cell has to be worked out too: ${R} + ${G} − 2 × ${B} = ${num(b)}.`, mistake: "lost-sign" as const, work: [`2 × ${B} − ${R} − ${G} = ${num(-b)}`] }] : []),
          ...(a && b ? [{ ...at(a, 0), why: `The second cell speaks as well: ${R} + ${G} − 2 × ${B} = ${num(b)}.`, mistake: "one-part-only" as const, work: [`Only red minus green: ${num(a)}`] }] : []),
        ],
        solution: [`The light is the same as before. What has changed is the answer of the cones: ${R} from the red, ${G} from the green and ${B} from the blue ones.`, `First cell: ${R} − ${G} = ${num(a)}${a ? `, ${a > 0 ? "reddish" : "greenish"}` : ", so it says neither reddish nor greenish"}.`, `Second cell: ${R} + ${G} − 2 × ${B} = ${num(b)}, ${b > 0 ? "yellowish" : "bluish"}.`, `So ${paper} seems ${said.replace(/^Only /, "").toLowerCase()} there.`],
        sense: `The patch left behind has the opposite tint of the one you stared at, which was ${patch}.`,
        proof: () => tint(-Math.sign(redGreen(tired)), -Math.sign(yellowBlue(tired))),
      };
    }
    const first = a !== 0 && r.chance(0.4), value = first ? a : b;
    return {
      question: `${start} What does ${first ? CELL[0] : CELL[1]} report when you then look at ${paper}?`,
      right: { value, why: first ? `${R} − ${G} = ${num(a)}. ${capital(paper)} looks ${a > 0 ? "reddish" : "greenish"} there.` : `${R} + ${G} − 2 × ${B} = ${num(b)}. ${capital(paper)} looks ${b > 0 ? "yellowish" : "bluish"} there.` },
      wrong: [
        { value: -value, why: "The size is right, and the sign is turned around. The tired color is the one that is missing now.", mistake: "lost-sign", work: [first ? `${G} − ${R} = ${num(-a)}` : `2 × ${B} − ${R} − ${G} = ${num(-b)}`] },
        ...(first ? [{ value: R + G, why: "You added. This cell takes the green away from the red.", mistake: "lost-sign", work: [`${R} + ${G} = ${R + G}`] }] : [{ value: R + G - B, why: "The blue counts twice. With only one blue, fresh eyes would see plain white paper as yellow.", mistake: "one-part-only", work: [`${R} + ${G} − ${B} = ${num(R + G - B)}`] }]),
        { value: t, why: `That is what the tired cones report. The cell compares them with the others.`, mistake: "stopped-early", work: [`Tired cones: ${t}`] },
        { value: 0, why: "Zero is what fresh eyes give for white. The light has not changed, but the cones have.", mistake: "color-in-light", work: ["White has no color, so 0."] },
      ],
      typed: { unit: "", hint: "Write down first what each of the three kinds of cone answers now." },
      solution: [`Write down the three signals now: red ${R}, green ${G}, blue ${B}.`, first ? `This cell takes red minus green: ${R} − ${G} = ${num(a)}.` : `This cell takes red plus green minus twice blue: ${R} + ${G} − 2 × ${B} = ${num(b)}.`, `Fresh eyes would give zero. Now it is ${value > 0 ? "above" : "below"} zero, so ${paper} looks ${first ? (a > 0 ? "reddish" : "greenish") : b > 0 ? "yellowish" : "bluish"}.`],
      sense: `You stared at ${patch}, and the tint left behind goes toward its opposite.`,
      proof: () => (first ? redGreen(tired) : yellowBlue(tired)) * -left,
    };
  }
  const kind = r.int(1, 3);
  if (kind === 1) {
    const [lamp, scale] = r.pick([["In the light of an old light bulb", [2, 1, 0.5]], ["In the light of a candle", [2, 1, 0.4]], ["In the light of the evening sun", [1.5, 1, 0.5]], ["In the shade, where only the blue sky gives light", [0.8, 1, 1.5]], ["Inside a green tent", [0.5, 1, 0.5]]] as const);
    // A thing for which the bare light and the comparison with white paper disagree.
    const first = r.chance(0.3), cell = first ? redGreen : yellowBlue, under = (x: number[]) => x.map((s, i) => Math.round(s * scale[i] * 100) / 100);
    let seen = [10, 10, 10];
    for (let i = 0; i < 40 && cell(seen) * cell(under(seen)) >= 0; i++) seen = [r.int(2, 12), r.int(2, 12), r.int(2, 12)];
    const paper = scale.map((s) => 10 * s), got = under(seen), value = cell(seen), plain = cell(got), thing = r.pick(["shirt", "wall", "cup", "sheet", "car", "blanket", "jacket"]);
    if (value * plain >= 0) return null;
    const words = (x: number) => (first ? (x > 0 ? "reddish" : "greenish") : x > 0 ? "yellowish" : "bluish");
    return {
      question: `${lamp}, white paper gives your cones ${paper.map((p) => num(p)).join(", ")} (red, green, blue). A ${thing} beside it gives ${got.map((p) => num(p)).join(", ")}. The brain allows for the lighting: it divides each signal by that of the paper and takes ten times the result. What does ${first ? CELL[0] : CELL[1]} report about the ${thing}?`,
      right: { value, why: `Compared with the paper, the ${thing} has ${seen.join(", ")}. ${first ? `${seen[0]} − ${seen[1]}` : `${seen[0]} + ${seen[1]} − 2 × ${seen[2]}`} = ${num(value)}, so it looks ${words(value)}.` },
      wrong: [
        { value: plain, why: `You used the light as it arrives. That would make even white paper look colored there.`, mistake: "color-in-light", work: [first ? `${num(got[0])} − ${num(got[1])} = ${num(plain)}` : `${num(got[0])} + ${num(got[1])} − 2 × ${num(got[2])} = ${num(plain)}`] },
        { value: -value, why: `The size is right, and the sign is turned around. The rule is ${first ? "red minus green" : "red plus green, minus twice blue"}.`, mistake: "lost-sign", work: [first ? `${seen[1]} − ${seen[0]} = ${num(-value)}` : `2 × ${seen[2]} − ${seen[0]} − ${seen[1]} = ${num(-value)}`] },
        ...(first ? [] : [{ value: seen[0] + seen[1] - seen[2], why: "The blue counts twice.", mistake: "one-part-only", work: [`${seen[0]} + ${seen[1]} − ${seen[2]} = ${num(seen[0] + seen[1] - seen[2])}`] }]),
      ],
      typed: { unit: "", hint: "Divide each of the three signals by the one of the paper, times 10. Only then compare them." },
      solution: [
        `Paper stands for white, so each signal is counted against it. Red: ${num(got[0])}/${num(paper[0])} × 10 = ${seen[0]}. Green: ${num(got[1])}/${num(paper[1])} × 10 = ${seen[1]}. Blue: ${num(got[2])}/${num(paper[2])} × 10 = ${seen[2]}.`,
        `Now the cell: ${first ? `${seen[0]} − ${seen[1]}` : `${seen[0]} + ${seen[1]} − 2 × ${seen[2]}`} = ${num(value)}.`,
        `So the ${thing} looks ${words(value)}.`,
        `The bare light that arrives would say ${words(plain)}. The brain does not go by that. It gives the ${thing} the color it would have in daylight.`,
      ],
      sense: "White paper itself comes out as 10, 10, 10, with no color, under any lamp. That is the whole point of the allowance.",
      // Carry the thing into daylight, where paper gives 10, 10, 10, by asking which share of the light it sends back.
      proof: () => { const share = got.map((x, i) => x / paper[i]), day = share.map((s) => s * 10); return Math.round((first ? redGreen(day) : yellowBlue(day)) * 1e6) / 1e6; },
    };
  }
  if (kind === 2) {
    const [R, G, B] = [r.int(1, 14), r.int(1, 14), r.int(1, 14)], a = R - G, b = R + G - 2 * B, c = R + G + B, ask = r.int(0, 2), value = [R, G, B][ask], name = ["red", "green", "blue"][ask];
    if (!a || !b) return null;
    return {
      question: `Three cells report about one spot. Red minus green: ${num(a)}. Red plus green minus twice blue: ${num(b)}. All three added: ${c}. What was the signal of the ${name} cones?`,
      right: { value, why: `The third report minus the second is three times the blue: ${c} − ${inside(b)} = ${c - b}, so blue is ${B}. Red plus green is ${R + G} and their difference is ${num(a)}, which gives ${R} and ${G}.` },
      wrong: [
        ...(ask < 2 ? [{ value: ask ? R : G, why: `That is the ${ask ? "red" : "green"} signal. Red minus green is ${num(a)}, so the ${a > 0 ? "red" : "green"} one is the larger.`, mistake: "lost-sign", work: [`(${R + G} ${ask ? "+" : "−"} ${inside(a)}) / 2 = ${ask ? R : G}`] }] : []),
        { value: B === value ? (R + G) / 2 : B, why: B === value ? "That is the average of red and green." : "That is the blue signal. Two more steps lead to the others.", mistake: "stopped-early", work: B === value ? [`${R + G} / 2 = ${num((R + G) / 2)}`] : [`${c - b} / 3 = ${B}`] },
        { value: ask < 2 ? R + G : (c - b) / 2, why: ask < 2 ? "That is red and green together. Their difference tells how to share it." : "The third report has one blue more, and the second has two less. The difference is three times the blue, not twice.", mistake: ask < 2 ? "stopped-early" : "one-part-only", work: ask < 2 ? [`${c} − ${B} = ${R + G}`] : [`${c - b} / 2 = ${num((c - b) / 2)}`] },
        { value: c / 3, why: "That is the average of all three. The other two reports tell how they differ.", mistake: "one-part-only", work: [`${c} / 3 = ${num(c / 3)}`] },
      ],
      typed: { unit: "", hint: "Take the second report from the third. What is left of red, green and blue?" },
      solution: [`Third minus second: red and green drop out, and one blue plus two blues are left. ${c} − ${inside(b)} = ${c - b} is three times the blue, so blue is ${B}.`, `Then red and green together are ${c} − ${B} = ${R + G}.`, `Red minus green is ${num(a)}. So twice the red is ${R + G} + ${inside(a)} = ${2 * R}, and red is ${R}.`, `Green is ${R + G} − ${R} = ${G}. So the ${name} cones said ${value}.`],
      sense: "Nothing is lost when the cells send on differences. The three reports hold just as much as the three cones did.",
      proof: () => { for (let x = 0; x <= 30; x++) for (let y = 0; y <= 30; y++) for (let z = 0; z <= 30; z++) if (x - y === a && x + y - 2 * z === b && x + y + z === c) return [x, y, z][ask]; return -1; },
    };
  }
  const f = r.pick([0.5, 0.6, 0.7, 0.75, 0.8]), [light, base] = r.pick([["an orange", [10, 5, 1]], ["a yellow", [10, 10, 2]], ["a purple", [10, 4, 9]], ["a pink", [12, 8, 9]], ["a brown", [8, 5, 2]], ["a turquoise", [4, 9, 9]], ["a lime green", [8, 11, 3]]] as const), which = r.int(0, 2), patch = ["red", "green", "blue"][which], double = r.pick([1, 2]);
  const fresh = base.map((x) => x * double), now = fresh.map((x, i) => (i === which ? x * f : x)), before = [redGreen(fresh), yellowBlue(fresh)], after = [redGreen(now), yellowBlue(now)], cell = r.int(0, 1), value = Math.round(after[cell] * 1e6) / 1e6;
  if (which === 2 && cell === 0) return null;
  if (!value || Math.abs(value) < 0.3) return null;
  const say = (cell ? [now[0], now[1], now[2]] : [now[0], now[1]]).map((x) => num(x)), sum = cell ? `${say[0]} + ${say[1]} − 2 × ${say[2]}` : `${say[0]} − ${say[1]}`;
  return {
    question: `Fresh eyes answer ${light} thing with ${fresh.join(", ")} (red, green, blue). You have stared at a ${patch} patch, and your ${patch} cones now give only ${num(f * 100)}% of their usual signal. What does ${CELL[cell]} report about the same thing?`,
    right: { value, why: `The ${patch} signal drops to ${num(f)} × ${fresh[which]} = ${num(now[which])}. Then ${sum} = ${num(value)}.` },
    wrong: [
      { value: before[cell], why: `That is what fresh eyes report. The ${patch} cones are tired now.`, mistake: "color-in-light", work: [`${fresh[0]} ${cell ? "+" : "−"} ${fresh[1]}${cell ? ` − 2 × ${fresh[2]}` : ""} = ${num(before[cell])}`] },
      { value: -value, why: `The size is right, and the sign is turned around. The rule is ${cell ? "red plus green, minus twice blue" : "red minus green"}.`, mistake: "lost-sign", work: [cell ? `2 × ${say[2]} − ${say[0]} − ${say[1]} = ${num(-value)}` : `${say[1]} − ${say[0]} = ${num(-value)}`] },
      { value: Math.round(before[cell] * f * 1e6) / 1e6, why: `You made the whole report weaker. Only the ${patch} cones are tired. The others answer as before.`, mistake: "one-part-only", work: [`${num(before[cell])} × ${num(f)} = ${num(before[cell] * f)}`] },
      ...(cell ? [{ value: Math.round((now[0] + now[1] - now[2]) * 1e6) / 1e6, why: "The blue counts twice.", mistake: "one-part-only", work: [`${say[0]} + ${say[1]} − ${say[2]} = ${num(now[0] + now[1] - now[2])}`] }] : []),
    ],
    typed: { unit: "", hint: `Change only the ${patch} signal. Then let the cell compare.` },
    solution: [`Only the ${patch} cones are tired. They now say ${num(f)} × ${fresh[which]} = ${num(now[which])}.`, `The three signals are ${now.map((x) => num(x)).join(", ")}.`, `The cell compares them: ${sum} = ${num(value)}.`, `Fresh eyes gave ${num(before[cell])}. So the thing has moved toward ${cell ? (value > before[cell] ? "yellow" : "blue") : value > before[cell] ? "red" : "green"}, away from the ${patch} you stared at.`],
    sense: "The color of a thing you look at depends on what you looked at before. Painters rest their eyes on gray for that reason.",
    proof: () => { const lost = fresh[which] * (1 - f), weight = cell ? [1, 1, -2] : [1, -1, 0]; return Math.round((before[cell] - weight[which] * lost) * 1e6) / 1e6; },
  };
}

/** A row of cells, each held back by its two neighbors. */
const LIT = ["A white sheet meets a gray one", "The shadow of a wall falls on a bright path", "A light roof stands against a darker sky", "A white tile lies next to a gray one", "The sunny side of a house meets the shady side", "A bright screen meets its darker frame"] as const;
function edgeProblem(r: Random, level: Level): Made | null {
  const s = r.pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3]);
  /** The report found another way: an even wall lit like this cell, corrected by how much each neighbor differs from it. */
  const evenly = (own: number, around: number[]) => around.reduce((sum, n) => sum + s * (own - n), (1 - around.length * s) * own);
  if (level === 1) {
    const even = r.chance(0.3), own = r.int(4, 40), left = even ? own : r.int(2, 40), right = even ? own : r.int(2, 40), taken = s * (left + right), value = own - taken;
    if (value < 0.5 || (!even && left === own && right === own)) return null;
    return {
      question: even
        ? `An even gray wall puts the light ${own} on every cell of an eye. Each cell reports its own light minus ${num(s)} times the light on each of its two neighbors. What does every cell report?`
        : `A cell gets the light ${own}. Its left neighbor gets ${left} and its right neighbor ${right}. It reports its own light minus ${num(s)} times the light on each of the two. What does it report?`,
      right: { value, why: `The neighbors take off ${num(s)} × (${left} + ${right}) = ${num(taken)}, and ${own} − ${num(taken)} = ${num(value)}.` },
      wrong: [
        { value: own - s * left, why: "You counted one neighbor. There are two, and each of them holds the cell back.", mistake: "one-part-only", work: [`${own} − ${num(s)} × ${left} = ${num(own - s * left)}`] },
        { value: own + taken, why: "You added the share. Neighbors hold the cell back, so it is taken away.", mistake: "lost-sign", work: [`${own} + ${num(taken)} = ${num(own + taken)}`] },
        { value: own, why: "That is the light on the cell. Its neighbors have a say as well, and they lower the report.", mistake: "one-part-only", work: [`Its own light: ${own}`] },
        { value: taken, why: "That is what the neighbors take off. It still has to be taken from the cell's own light.", mistake: "stopped-early", work: [`${num(s)} × (${left} + ${right}) = ${num(taken)}`] },
      ],
      typed: { unit: "", hint: "Add the light on the two neighbors first, then take the share." },
      solution: [`The neighbors together get ${left} + ${right} = ${left + right}.`, `Of that, ${num(s)} is taken off: ${num(s)} × ${left + right} = ${num(taken)}.`, `The cell reports ${own} − ${num(taken)} = ${num(value)}.`],
      sense: even ? "All the cells are held back alike, so the wall still looks even. Nothing stands out, because there is no edge." : left + right > 2 * own ? "The neighbors are brighter on average, so this cell is held back a lot and looks darker than it is." : "The neighbors are not brighter than the cell on average, so it is held back only a little.",
      proof: () => evenly(own, [left, right]),
    };
  }
  if (level === 2) {
    const bright = r.pick([10, 12, 15, 16, 20, 24, 25, 30, 40]), dim = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), scene = r.pick(LIT);
    if (dim > bright * 0.8 || dim - s * (bright + dim) < 0.3 || s * (bright - dim) < 0.08 * bright) return null;
    const farBright = bright * (1 - 2 * s), farDim = dim * (1 - 2 * s), edgeBright = bright - s * (bright + dim), edgeDim = dim - s * (bright + dim), kind = r.int(1, 3);
    const rule = `Each cell reports its own light minus ${num(s)} times the light on each of its two neighbors.`, start = `${scene}. The bright side puts the light ${bright} on each cell, the dark side ${dim}. ${rule}`;
    if (kind < 3) {
      const isBright = kind === 1, own = isBright ? bright : dim, value = isBright ? edgeBright : edgeDim, far = isBright ? farBright : farDim, there = isBright ? "last cell on the bright side" : "first cell on the dark side";
      return {
        question: `${start} What does the ${there} report?`,
        right: { value, why: `One neighbor gets ${bright} and the other ${dim}. So it reports ${own} − ${num(s)} × (${bright} + ${dim}) = ${num(value)}.` },
        wrong: [
          { value: far, why: `That is a cell deep inside this side, with two ${isBright ? "bright" : "dark"} neighbors. At the edge one neighbor is ${isBright ? "dark" : "bright"}.`, mistake: "one-part-only", work: [`${own} − ${num(s)} × (${own} + ${own}) = ${num(far)}`] },
          { value: own - s * (isBright ? dim : bright), why: "You took off only the share for the neighbor across the edge. The one on its own side holds it back too.", mistake: "one-part-only", work: [`${own} − ${num(s)} × ${isBright ? dim : bright} = ${num(own - s * (isBright ? dim : bright))}`] },
          { value: isBright ? edgeDim : edgeBright, why: `That is the cell on the other side of the edge. Its own light is ${isBright ? dim : bright}.`, mistake: "stopped-early", work: [`${isBright ? dim : bright} − ${num(s * (bright + dim))} = ${num(isBright ? edgeDim : edgeBright)}`] },
          { value: own + s * (bright + dim), why: "You added the shares. Neighbors hold a cell back.", mistake: "lost-sign", work: [`${own} + ${num(s * (bright + dim))} = ${num(own + s * (bright + dim))}`] },
        ],
        typed: { unit: "", hint: "Draw the row of cells. Which light falls on the neighbor to the left, and which on the one to the right?" },
        solution: [`This cell sits right at the edge. It gets ${own} itself. One neighbor is on its own side with ${own}, the other across the edge with ${isBright ? dim : bright}.`, `They take off ${num(s)} × (${bright} + ${dim}) = ${num(s * (bright + dim))}.`, `So it reports ${own} − ${num(s * (bright + dim))} = ${num(value)}.`, `Farther inside, a cell reports ${num(far)}. So the edge cell is ${isBright ? "extra bright" : "extra dark"}.`],
        sense: isBright ? "The bright side looks a little brighter just before the edge, a thin bright line that no light meter finds." : "The dark side looks a little darker just after the edge, a thin dark line that no light meter finds.",
        proof: () => evenly(own, [bright, dim]),
      };
    }
    const value = s * (bright - dim);
    return {
      question: `${start} By how much is the report of the last bright cell larger than that of a bright cell far from the edge?`,
      right: { value, why: `At the edge one neighbor gets ${dim} instead of ${bright}. So ${num(s)} × (${bright} − ${dim}) = ${num(value)} less is taken off.` },
      wrong: [
        { value: edgeBright, why: "That is the report of the edge cell itself. Compare it with a cell farther inside.", mistake: "stopped-early", work: [`${bright} − ${num(s)} × (${bright} + ${dim}) = ${num(edgeBright)}`] },
        { value: bright - dim, why: "That is the step in the light. The question is about the reports on the bright side.", mistake: "stopped-early", work: [`${bright} − ${dim} = ${bright - dim}`] },
        { value: s * dim, why: "That is what the dark neighbor takes off. In its place there would have been a bright one, so compare the two.", mistake: "one-part-only", work: [`${num(s)} × ${dim} = ${num(s * dim)}`] },
        { value: edgeBright - edgeDim, why: "That is the step between the last bright cell and the first dark one.", mistake: "stopped-early", work: [`${num(edgeBright)} − ${num(edgeDim)} = ${num(edgeBright - edgeDim)}`] },
      ],
      typed: { unit: "", hint: "What is different for the two cells? Only one of their neighbors." },
      solution: [`Far inside, both neighbors get ${bright}: the report is ${bright} − ${num(s)} × ${2 * bright} = ${num(farBright)}.`, `At the edge the neighbors get ${bright} and ${dim}: ${bright} − ${num(s)} × ${bright + dim} = ${num(edgeBright)}.`, `The difference is ${num(edgeBright)} − ${num(farBright)} = ${num(value)}.`, `Shorter: one neighbor is dimmer by ${bright - dim}, and ${num(s)} of that is ${num(value)}.`],
      sense: "The larger the step in the light, the more the edge stands out. With no step, nothing would.",
      proof: () => evenly(bright, [bright, dim]) - evenly(bright, [bright, bright]),
    };
  }
  const kind = r.int(1, 4);
  if (kind === 1) {
    const own = r.pick([10, 12, 15, 16, 18, 20, 24, 30]), value = own * (1 - 2 * s), who = r.pick(PEOPLE);
    const edge = r.chance(0.5), dim = r.pick([2, 4, 5, 6, 8]), report = edge ? own - s * (own + dim) : value;
    if (edge && dim > own * 0.7) return null;
    return {
      question: edge
        ? `${who} listens to the last cell before an edge. The light is ${own} on its side and ${dim} on the other, and the cell reports ${num(report)}. What share does each neighbor take off?`
        : `${who} shines an even light of ${own} on every cell of an eye, and each cell reports ${num(report)}. Alone, a cell would report ${own}. What share of its light does each of the two neighbors take off?`,
      right: { value: s, why: `${num(own - report)} is missing, and the two neighbors together get ${edge ? own + dim : 2 * own}. ${num(own - report)} / ${edge ? own + dim : 2 * own} = ${num(s)}.` },
      wrong: [
        { value: (own - report) / own, why: `You laid all that is missing on one neighbor with the light ${own}. There are two of them.`, mistake: "one-part-only", work: [`${num(own - report)} / ${own} = ${num((own - report) / own)}`] },
        { value: own - report, why: "That is how much is missing in all. The share says how much for each unit of light on the neighbors.", mistake: "stopped-early", work: [`${own} − ${num(report)} = ${num(own - report)}`] },
        { value: report / (edge ? own + dim : 2 * own), why: "You used what is left. The share belongs to what was taken off.", mistake: "stopped-early", work: [`${num(report)} / ${edge ? own + dim : 2 * own} = ${num(report / (edge ? own + dim : 2 * own))}`] },
      ],
      typed: { unit: "", hint: "How much is missing? And how much light falls on both neighbors together?" },
      solution: [`Without neighbors the cell would report ${own}. It reports ${num(report)}, so ${num(own - report)} were taken off.`, `The neighbors get ${own} and ${edge ? dim : own}, together ${edge ? own + dim : 2 * own}.`, `Each unit of their light takes off the same share: ${num(own - report)} / ${edge ? own + dim : 2 * own} = ${num(s)}.`],
      sense: "With a share of a half, an even wall would be reported as nothing at all. So it must be below a half.",
      proof: () => solve((q) => own - q * own - q * (edge ? dim : own) - report, 0, 1),
    };
  }
  if (kind === 2) {
    const own = r.pick([10, 12, 15, 16, 20]), onLight = r.pick([18, 20, 24, 25, 30]), onDark = r.pick([0, 2, 4, 5, 6]), low = own - 2 * s * onLight, high = own - 2 * s * onDark, value = high - low, thing = r.pick(["square", "button", "coin", "ribbon"]);
    if (onLight <= own * 1.15 || onDark >= own * 0.7 || low < 0.5) return null;
    return {
      question: `Two gray ${thing}s send the same light, ${own}. One lies on a light background that puts ${onLight} on the neighbors, the other on a dark one that puts ${onDark} on them. A cell on each ${thing} has a background neighbor on both sides, and each neighbor takes off ${num(s)} of its light. By how much do the two reports differ?`,
      right: { value, why: `On the light background: ${own} − ${num(s)} × ${2 * onLight} = ${num(low)}. On the dark one: ${own} − ${num(s)} × ${2 * onDark} = ${num(high)}. They differ by ${num(value)}.` },
      wrong: [
        { value: value / 2, why: "You counted one neighbor for each cell. There is one on both sides.", mistake: "one-part-only", work: [`${num(s)} × (${onLight} − ${onDark}) = ${num(value / 2)}`] },
        { value: 0, why: "The light is the same, that is true. But the cells report comparisons with their neighbors, and the neighbors are different.", mistake: "color-in-light", work: ["The same gray, so the same report"] },
        { value: high + low, why: "You added the two reports. The question is how far they are apart.", mistake: "lost-sign", work: [`${num(high)} + ${num(low)} = ${num(high + low)}`] },
        { value: low, why: "That is the report on the light background. Compare it with the other one.", mistake: "stopped-early", work: [`${own} − ${num(s * 2 * onLight)} = ${num(low)}`] },
      ],
      typed: { unit: "", hint: "Work out both reports, each with its own two neighbors." },
      solution: [`On the light background the neighbors take off ${num(s)} × (${onLight} + ${onLight}) = ${num(2 * s * onLight)}, so the report is ${num(low)}.`, `On the dark one they take off ${num(s)} × (${onDark} + ${onDark}) = ${num(2 * s * onDark)}, so it is ${num(high)}.`, `The difference is ${num(high)} − ${num(low)} = ${num(value)}, though the light is the same.`],
      sense: "So the same gray looks darker on white than on black. Cut two pieces from one gray card and try it.",
      proof: () => evenly(own, [onDark, onDark]) - evenly(own, [onLight, onLight]),
    };
  }
  if (kind === 3) {
    const share = r.pick([0.05, 0.1, 0.15, 0.2]), bright = r.pick([10, 12, 15, 20, 25, 30, 40]), dim = r.pick([2, 4, 5, 8, 10]), [where, near] = r.pick([["at a corner of the bright square", 2], ["in the middle of a side of the bright square", 3], ["deep inside the bright square", 4]] as const);
    if (dim > bright * 0.6) return null;
    const value = bright - share * (near * bright + (4 - near) * dim), inner = bright * (1 - 4 * share);
    return {
      question: `The light cells of an eye sit like the squares of a chess board, and each one is held back by four neighbors: left, right, above and below. Each of them takes off ${num(share)} of its light. A bright square with the light ${bright} lies on a ground of ${dim}. What does a bright cell ${where} report?`,
      right: { value, why: near === 4 ? `All four neighbors are bright: ${bright} − ${num(share)} × 4 × ${bright} = ${num(value)}.` : `It has ${near} bright and ${4 - near} dark neighbors: ${bright} − ${num(share)} × (${near} × ${bright} + ${4 - near} × ${dim}) = ${num(value)}.` },
      wrong: [
        { value: bright - share * (bright + (near === 4 ? bright : dim)), why: "You used two neighbors, as in a single row. On a surface there are four.", mistake: "one-part-only", work: [`${bright} − ${num(share)} × (${bright} + ${near === 4 ? bright : dim}) = ${num(bright - share * (bright + (near === 4 ? bright : dim)))}`] },
        { value: near === 4 ? bright - share * (2 * bright + 2 * dim) : inner, why: near === 4 ? "That is a cell at a corner. Deep inside, all four neighbors are bright." : "That is a cell deep inside, with four bright neighbors.", mistake: "one-part-only", work: [near === 4 ? `${bright} − ${num(share)} × (2 × ${bright} + 2 × ${dim}) = ${num(bright - share * (2 * bright + 2 * dim))}` : `${bright} − ${num(share)} × 4 × ${bright} = ${num(inner)}`] },
        { value: bright + share * (near * bright + (4 - near) * dim), why: "You added the shares. Neighbors hold a cell back.", mistake: "lost-sign", work: [`${bright} + ${num(share * (near * bright + (4 - near) * dim))} = ${num(bright + share * (near * bright + (4 - near) * dim))}`] },
      ],
      typed: { unit: "", hint: "Draw the cell and its four neighbors. How many of them are inside the square?" },
      solution: [`The cell itself gets ${bright}.`, `${near === 4 ? "All four neighbors are bright" : `Of its four neighbors ${near} are bright and ${4 - near} ${near === 3 ? "is" : "are"} dark`}. Together they get ${near * bright + (4 - near) * dim}.`, `They take off ${num(share)} × ${near * bright + (4 - near) * dim} = ${num(share * (near * bright + (4 - near) * dim))}.`, `The report is ${bright} − ${num(share * (near * bright + (4 - near) * dim))} = ${num(value)}.`],
      sense: near === 4 ? `At a corner it would be ${num(bright - share * (2 * bright + 2 * dim))}. So the inside is the quietest part of the square, and the edges speak up.` : `Deep inside it is ${num(inner)}. Edges stand out, and corners stand out most of all.`,
      proof: () => { const board = (x: number, y: number) => (x >= 0 && x < 9 && y >= 0 && y < 9 ? bright : dim), [x, y] = near === 2 ? [0, 0] : near === 3 ? [4, 0] : [4, 4]; let sum = board(x, y); for (const [p, q] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) sum -= share * board(x + p, y + q); return sum; },
    };
  }
  const bright = r.pick([10, 12, 16, 20, 25, 30]), ratio = r.pick([0.5, 0.6, 0.75, 0.8]), dim = bright * ratio, edgeBright = bright - s * (bright + dim), edgeDim = dim - s * (bright + dim), value = edgeBright / edgeDim, light = 1 / ratio;
  // Reports with more than five digits would be rounded, and then the sums would not come out as written.
  if (edgeDim < 0.6 || value > 12 || [edgeBright, edgeDim].some((x) => Math.abs(x - round(x, 5)) > 1e-9)) return null;
  return {
    question: `Across an edge the light drops from ${bright} to ${num(dim)}, so the bright side is ${num(light)} times as bright as the dark one. Each cell reports its own light minus ${num(s)} times the light on each of its two neighbors. How many times as large is the report of the last bright cell as that of the first dark cell?`,
    right: { value, why: `The reports are ${bright} − ${num(s * (bright + dim))} = ${num(edgeBright)} and ${num(dim)} − ${num(s * (bright + dim))} = ${num(edgeDim)}. Their ratio is ${num(value)}.` },
    wrong: [
      { value: light, why: "That is the ratio of the light. The same amount is taken off on both sides, and that hurts the smaller number more.", mistake: "one-part-only", work: [`${bright} / ${num(dim)} = ${num(light)}`] },
      { value: edgeBright - edgeDim, why: "That is the difference of the two reports. The question asks how many times as large.", mistake: "stopped-early", work: [`${num(edgeBright)} − ${num(edgeDim)} = ${num(edgeBright - edgeDim)}`] },
      { value: edgeDim / edgeBright, why: "You divided the wrong way around. The bright side must come out larger.", mistake: "upside-down", work: [`${num(edgeDim)} / ${num(edgeBright)} = ${num(edgeDim / edgeBright)}`] },
    ],
    typed: { unit: "times", hint: "Both cells at the edge have the same two kinds of neighbor. So the same amount is taken off both." },
    solution: [`Both cells at the edge have one bright neighbor and one dark one. So ${num(s)} × (${bright} + ${num(dim)}) = ${num(s * (bright + dim))} is taken off both.`, `Last bright cell: ${bright} − ${num(s * (bright + dim))} = ${num(edgeBright)}.`, `First dark cell: ${num(dim)} − ${num(s * (bright + dim))} = ${num(edgeDim)}.`, `${num(edgeBright)} / ${num(edgeDim)} = ${num(value)} times.`],
    sense: `The light itself differs only by a factor of ${num(light)}. Holding back makes the edge stronger, as if it were drawn with a pen.`,
    proof: () => evenly(bright, [bright, dim]) / evenly(dim, [bright, dim]),
  };
}

const TILTS = [["upright", "level"], ["level", "upright"], ["slanted, like a slash /", "upright"]] as const;
/** Cells that answer questions. */
const REPORTS: Record<Level, (Case | ((r: Random) => Case))[]> = {
  1: [
    (r) => {
      const [food, move] = r.pick([["mealworm", "wiggles it with tweezers"], ["cricket that has just died", "dangles it on a thread"], ["small piece of meat", "swings it on a thin stick"], ["earthworm that lies still", "pulls it along slowly"]] as const), who = r.pick(PEOPLE);
      return {
        question: `${who}'s pet frog takes no notice of a ${food} right in front of it. Then ${who} ${move}. What will the frog most likely do now?`,
        right: ["Snap at it", "Now there is a small dark thing that moves, and for that the frog's eye has a fiber of its own."],
        wrong: [["Go on taking no notice, because it has already seen what it is", "It has not seen what it is. Its eye had nothing to report until the thing moved.", "eye-is-camera"], ["Take no notice until the light is stronger", "It is not a matter of light. The question that this fiber answers is about movement.", "stronger-is-bigger"]],
        solution: ["What does the frog's eye report? Edges, changes of contrast, less light, and small dark things that move.", "A thing that lies still is not on the list of food signals.", `As soon as ${who} moves it, the fiber for small moving things fires.`, "That is the message that sets off the snap."],
        sense: "People who keep frogs know this well. Food that does not move has to be moved for them.",
        because: "The food is the same before and after, and so is the light. Only the movement is new, and with it comes the snap.",
      };
    },
    (r) => {
      const [event, kind, why] = r.pick([
        ["The shadow of a heron falls over the pond", "The one that reports that the light is going down", "A large shadow means less light all at once."],
        ["A gnat crawls across a pale leaf", "The one that reports small dark things that move", "Small, dark, rounded and moving: that is its whole question."],
        ["The rim of a stone stands out against the bright water, quite still", "The one that reports edges", "An edge is a border between light and dark, and it need not move."],
      ] as const);
      const others = ([
        ["The one that reports that the light is going down", "Its question is about the light as a whole. Here the pond stays as bright as it was."], ["The one that reports small dark things that move", "Its question has three parts: small, dark and moving. Here not all of them fit."],
        ["The one that reports edges", "It has a little to say. But its question is where light and dark meet, and that is not what is new here."],
      ] as const).filter(([k]) => k !== kind);
      return {
        question: `Four kinds of fiber run from a frog's eye to its brain, each with a question of its own. ${event}. Which kind has the most to say about this?`,
        right: [kind, why],
        wrong: [[others[0][0], others[0][1], "one-part-only"], [others[1][0], others[1][1], "one-part-only"], ["All of them alike, since each sends the brain its picture of the pond", "None of them sends a picture. Each answers one question and is quiet otherwise.", "eye-is-camera"]],
        solution: ["Say in a few words what happens: is it an edge, something small that moves, a change, or a loss of light?", why, `So it is this kind: ${kind.charAt(0).toLowerCase()}${kind.slice(1)}.`],
        sense: "In the frog's brain each kind ends in a thin sheet of its own, so the brain knows which question was answered.",
        because: "If you listened to this fiber alone, you could tell that this had happened, though you had no picture at all.",
      };
    },
    (r) => {
      const up = r.chance(0.5), how = r.pick(up ? ["A lamp in front of a crab's eye is turned up", "The sun comes out from behind a cloud", "The curtains of a dark room are opened a little"] : ["A lamp in front of a crab's eye is turned down", "A thick cloud moves in front of the sun", "Most of the lamps in a hall are switched off"]);
      return {
        question: `${how}, and the light becomes ten times ${up ? "stronger" : "weaker"}. After a moment, what has changed in the pulses that one nerve fiber sends?`,
        right: [`${up ? "More" : "Fewer"} of them come each second, and each one is as large as before`, "The size of a pulse never changes. How many come is what tells about the strength."],
        wrong: [[`As many come each second, and each one is ${up ? "larger" : "smaller"}`, "All the pulses of a fiber are the same size. It cannot shout, it can only knock more often.", "stronger-is-bigger"], [`${up ? "Ten times as many" : "Only a tenth as many"} come each second`, "Ten times the light only adds a few pulses, the same few each time. That is how one fiber can handle such a huge range.", "grows-evenly"]],
        solution: ["A nerve pulse either happens or it does not. Its size is always the same.", "So the only thing that can carry the message is how often the pulses come.", `${up ? "More" : "Less"} light means ${up ? "more" : "fewer"} pulses each second. For each factor of ten in the light, about the same number is ${up ? "added" : "taken off"}.`],
        sense: "It is like a doorbell. It is always equally loud, but an impatient visitor rings more often.",
        because: "The pulse is renewed at every place along the fiber. So whatever size it had at the start would be lost on the way, but the count is not.",
      };
    },
    (r) => {
      const [tilt, wrongTilt] = r.pick(TILTS), thing = r.pick(["bright bar", "chalk line", "lit pencil"]);
      return {
        question: `A cell in the brain listens to a row of dot reporters. The row is ${tilt}. The cell answers only when most of the row speaks at once. Which ${thing} makes it answer?`,
        right: [`One that is ${tilt}, lying on the row`, "Then all the dots of the row are lit together."],
        wrong: [[`One that is ${wrongTilt}, crossing the row in the middle`, "It covers only one or two dots of the row. The others stay quiet.", "one-part-only"], [`A very bright one at any tilt, if it touches the row`, "Brightness does not help. A bar across the row still wakes only one or two dots.", "stronger-is-bigger"]],
        solution: ["The cell needs most of its dots at the same time.", `The dots lie along a row that is ${tilt}.`, "Only a line with the same tilt, in the same place, covers them all.", "So the cell picks out one tilt at one place, though each dot reporter knows nothing about tilts."],
        sense: "Hubel and Wiesel found such cells by chance, when the edge of a slide moved across the cat's view.",
        because: "Turn the line slowly away from the row. The number of dots it covers falls from all of them to one or two, and the cell goes quiet.",
      };
    },
    (r) => {
      const [test, hold] = r.pick([["a tiny projector sits on a contact lens", "moves along with every movement of the eye"], ["a mirror on a contact lens steers a picture", "always falls on the same cells"]] as const);
      return {
        question: `In an experiment ${test}, so that the picture ${hold}. What does the person see after a few seconds?`,
        right: ["The picture fades away", "The cells mostly report change. When nothing changes on them, they have little to say."],
        wrong: [["The picture gets clearer, because nothing shakes it any more", "That is how a camera works. The cells of an eye need a little shaking.", "eye-is-camera"], ["The picture looks the same as always, as long as the light stays on", "The light stays on, but the cells settle down when nothing changes for them.", "eye-is-camera"]],
        solution: ["A nerve fiber shouts when the light comes on, and then settles.", "Normally the eye trembles a little all the time, so each cell keeps getting something new.", "Here the picture trembles along, and each cell gets the same light all the time.", "The reports die down, and the picture fades."],
        sense: "The blood vessels of your own retina are always at the same place in front of the cells. That is why you never see them.",
        because: "Shift the picture by a hair, and it is back at once. The light was there all the time. Only the change was missing.",
      };
    },
  ],
  2: [
    (r) => {
      const a = r.pick([5, 6, 8, 10]), step = r.pick([4, 5, 6, 7]), k = r.pick([3, 4]), light = 10 ** k, want = a + k * step;
      return {
        question: `One nerve fiber sends ${a} pulses each second in a weak steady light. In a light ten times as strong it sends ${a + step}, and in a light a hundred times as strong ${a + 2 * step}. About how many will it send in a light ${num(light)} times as strong?`,
        right: [`${want}`, `Each factor of ten adds the same ${step} pulses, and ${num(light)} is ${k} such steps.`],
        wrong: [[`${num((a + step) * (light / 10))}`, "Ten times the light does not give ten times the pulses. No nerve could keep up with that.", "grows-evenly", [`${a + step} × ${num(light / 10)} = ${num((a + step) * (light / 10))}`]], [`${a + (k - 1) * step}`, `From a hundred to ${num(light)} it is ${k === 3 ? "one more step" : "two more steps"} of ten. You have left out one.`, "one-part-only", [`${a} + ${k - 1} × ${step} = ${a + (k - 1) * step}`]]],
        solution: [`From 1 to 10 the fiber adds ${step} pulses. From 10 to 100 it adds ${step} again.`, `So each factor of ten in the light adds ${step} pulses each second.`, `${num(light)} is ${Array(k).fill("10").join(" × ")}, so ${k} steps.`, `${a} + ${k} × ${step} = ${want} pulses each second.`],
        sense: "In this way a few dozen pulses are enough for everything from dusk to bright day.",
        because: "The three values given lie on a straight line when you count the zeros of the light: 0, 1 and 2 zeros. Go on along that line.",
      };
    },
    (r) => {
      const when = r.pick(["You step from a dark cellar into the light", "Someone turns on the lamp above your bed", "The curtain goes up and you look at a bright stage"]);
      return {
        question: `${when}. After a second the light is exactly as strong as in the first moment. What about the pulses in a fiber that reports this light?`,
        right: ["There were many at first, and now there are fewer", "The fiber reports the change loudly, and the steady light quietly."],
        wrong: [["There are as many as in the first moment, because the light is the same", "That is what a light meter would do. A nerve settles down when nothing new happens.", "eye-is-camera"], ["There are none any more, because nothing changes", "It gets quieter, but not silent. A steady light still gets a steady report.", "one-part-only"]],
        solution: ["When the light comes on, the fiber sends a burst of pulses.", "Within a few tenths of a second the number falls to a lower, steady value.", "The light has not changed. The fiber gives less for what lasts than for what is new."],
        sense: "It is like the smell of a bakery: strong when you enter, hardly there after a while.",
        because: "Turn the light a little higher, and the fiber answers with a new burst. So it is not worn out. It only waits for news.",
      };
    },
    (r) => {
      const [thing, danger] = r.pick([["A beetle", "a frog"], ["A small spider", "a toad"], ["A grasshopper", "a tree frog"]] as const), prey = thing.replace(/^A (?:small )?/, "");
      return {
        question: `${thing} walks past ${danger}, notices it and stops dead. Why is that a good idea?`,
        right: [`The eye of ${danger} hardly reports small things that keep still`, `What does not move sets off no signal for food. The ${prey} as good as vanishes.`],
        wrong: [[`${danger.charAt(0).toUpperCase()}${danger.slice(1)} takes it for dead and does not like the taste`, `It does not get that far. It notices no ${prey} at all, living or dead.`, "eye-is-camera"], [`It does not help, for the picture of the ${prey} is still in the eye`, "The image is on the retina, but what counts is what the fibers report about it. Here that is hardly anything.", "eye-is-camera"]],
        solution: [`${danger.charAt(0).toUpperCase()}${danger.slice(1)} finds food with fibers that ask: does something small and dark move there?`, `A ${prey} that stands still is small and dark, but it does not move.`, "The answer is no, and nothing is sent.", "The moment it runs, the answer is yes."],
        sense: "Many small animals freeze when a hunter comes near. It works against any eye that watches for movement. Yours, too, finds a bird in a tree when it moves.",
        because: "The same hunter will snap at a bit of cloth that is pulled along. So it is the movement that counts and not what the thing is.",
      };
    },
    (r) => {
      const [big, small] = r.pick([["a large dark card", "a small dark disc"], ["the shadow of a hand", "a black button on a thread"], ["a dark cloth", "a dark bean"]] as const);
      return {
        question: `You move ${small} past a frog, and it snaps. Then you move ${big} past it in the same way. It does not snap, but ducks. What does that tell you?`,
        right: ["Different fibers answer: one for small moving things, another for a large loss of light", "The size decides which question is answered with yes, and each answer has its own action."],
        wrong: [["The frog has looked at both and thought about which one is good to eat", "It needs no thinking. The fibers sort it out in the eye, before anything reaches the brain.", "eye-is-camera"], [`The larger thing gives the same fiber a stronger signal, and that frightens the frog`, "The fiber for small things does not get louder for a big one. It falls silent, because its question is about small things.", "stronger-is-bigger"]],
        solution: ["Same movement, same darkness, other size, and another action.", "So the frog's eye must report the two through different fibers.", "The fiber for small, dark, moving things answers to the first and not to the second.", "The large one takes away much light at once. For that there is another fiber, the one that warns of big shadows."],
        sense: "For a frog a small dark thing is lunch, and a large one is a heron.",
        because: "If one fiber did both, its stronger message could only mean more of the same. Snapping and ducking are not more or less of one thing.",
      };
    },
    (r) => {
      const [tilt] = r.pick(TILTS), row = r.pick([8, 10, 12]);
      return {
        question: `A line cell listens to a row of ${row} dot reporters. The row is ${tilt}. It answers when at least ${row - 2} of them speak. A bright line with just the right tilt lights up the row beside it and not this one. What does the cell do?`,
        right: ["It is quiet, but a neighbor that listens to the next row answers", "Each cell looks after one tilt at one place. Together they cover the whole view."],
        wrong: [["It answers, because the tilt is right", "The tilt is only half of its condition. The line must also lie on its own row.", "one-part-only"], ["It answers if the line is bright enough", "A brighter line still lights none of its dots.", "stronger-is-bigger"]],
        solution: [`What does the cell need? At least ${row - 2} of its own ${row} dots at once.`, "The line lies beside the row, so none of its dots is lit. The cell stays quiet.", "The next row belongs to another cell. All of its dots are lit, and it answers.", "So which cell answers tells the brain both the tilt and the place."],
        sense: "In the brain such cells lie side by side in good order, neighbors in the view next to neighbors in the brain.",
        because: "If the tilt alone were enough, the brain would know that there is such a line, but not where. You do see where it is.",
      };
    },
    (r) => {
      const place = r.pick(["on the stairs", "in a hallway", "in a restroom", "in a cellar"]);
      return {
        question: `The lamp ${place} is switched on by a sensor that notices movement. You sit there quite still, and after a minute it goes dark. In what way is that like a frog's eye?`,
        right: ["Both answer one question, whether something moves, and say nothing about what is there", "You are there and well lit. But nobody asked about that."],
        wrong: [["Both take a picture and recognize only some of the things in it", "Neither of them works with a picture. The answer comes straight from the change.", "eye-is-camera"], ["Both grow tired of the same thing", "Wave a hand, and the lamp comes on at once, however long you sat there.", "everyday-reason"]],
        solution: ["The sensor has one question: does the picture in front of me change?", "While you sit still, the answer is no. So for the lamp the room is empty.", "In the frog's eye there is a fiber with a question of the same kind.", "Both save a great deal of work, and both can be fooled by something that keeps still."],
        sense: "Reporting only what changes is cheap. The eye has a hundred million light cells and only a million fibers.",
        because: "Swing a coat on a stick in front of the sensor, with nobody in the room, and the lamp comes on. It does not know what is there.",
      };
    },
  ],
  3: [
    (r) => {
      const [first, second, back] = r.pick([["left", "right", "from right to left"], ["right", "left", "from left to right"], ["upper", "lower", "upward"], ["lower", "upper", "downward"]] as const), ms = r.pick([20, 30, 50]);
      const way = { left: "From left to right", right: "From right to left", upper: "Downward", lower: "Upward" }[first], one = (which: string) => `${which === "upper" ? "an" : "a"} ${which} one`;
      return {
        question: `You build a cell from two dot reporters, ${one(first)} and ${one(second)}. The message of the ${first} dot is held up for ${ms} thousandths of a second. The cell answers only when both messages arrive together. A spot needs just ${ms} thousandths of a second from one dot to the other. Which movement makes the cell answer?`,
        right: [way, `The spot lights the ${first} dot first. Its message waits, and arrives just when the spot reaches the ${second} dot.`],
        wrong: [[capital(back), `Then the ${second} dot speaks first, and the ${first} one later still, after the delay. The messages miss each other by ${2 * ms} thousandths of a second.`, "one-part-only"], ["Movement in either direction, because both dots are lit each time", "Both are lit, but the cell also asks when. With the delay on one side, the two directions are not alike.", "one-part-only"], ["A strong flash on both dots at the same moment", `Then one message comes ${ms} thousandths of a second before the other. Strength does not make up for that.`, "stronger-is-bigger"]],
        solution: [`Follow the spot. If it comes to the ${first} dot first, that message sets off and is held up for ${ms} thousandths of a second.`, `In this time the spot reaches the ${second} dot, whose message is not held up.`, "Both arrive together, and the cell answers.", `The other way around, the ${second} message comes first, and the ${first} one starts later and is held up on top of that. They miss each other.`],
        sense: "Cells that answer to movement in one direction only are real. Flies steer by them.",
        because: "Think of two friends who want to arrive at a party together. The one with the longer way must set off first. Only one order of setting off does it.",
      };
    },
    (r) => {
      const n = r.pick([10, 12, 20]), who = r.pick(PEOPLE);
      return {
        question: `${who} listens to one single line cell. It sends half as many pulses as it can. Can ${who} tell from this what lies in its part of the view?`,
        right: ["No. It could be a weak line at the right tilt, or a strong line that is a little tilted", "One number cannot tell two things. The brain has to compare several cells, as it does with the cones."],
        wrong: [["Yes, a line that is half as bright as the brightest", "It could just as well be a bright line that fits only partly.", "one-part-only"], ["Yes, if the cell is watched long enough", "Watching longer gives the same half again. What is missing is the word of the other cells.", "everyday-reason"]],
        solution: ["What makes the cell send fewer pulses? A weaker line, or a line that does not quite lie on its row.", "Both can lead to exactly the same number of pulses.", "But cells for the neighboring tilts also listen. If the line is tilted, one of them answers more strongly.", `So with ${n} cells for ${n} tilts the brain can tell the tilt from the strength. One cell alone cannot.`],
        sense: "It is the same with color. One kind of cone cannot tell a dim light that it catches well from a bright one that it catches badly.",
        because: "Take any reading of the cell and ask for which lines it would come out. There is always more than one, so the reading alone does not decide.",
      };
    },
    (r) => {
      const [shape, one, two] = r.pick([["A corner, like the letter L", "its lower end", "its left end"], ["A corner, like the upper left corner of a door", "its upper end", "its left end"], ["The letter T", "its upper end", "its middle"]] as const);
      return {
        question: `A cell listens to two line cells. One answers to an upright line, the other to a level line. The two rows meet at one point: the upright one with ${one}, the level one with ${two}. The new cell answers only when both speak. Which shape does it pick out?`,
        right: [shape, "It lights both rows along their whole length at the same time. Each of its two lines by itself would light only one."],
        wrong: [["An upright line, if it is strong enough", "It wakes one of the two line cells. The other one stays quiet, however strong the line is.", "stronger-is-bigger"], ["Any line that runs through the point where the rows meet", "It would cover at most one of the two rows. The cell needs both.", "one-part-only"]],
        solution: ["The new cell needs two answers at once.", `The first comes only from an upright line that lies on its row and has ${one} at the meeting point.`, `The second comes only from a level line that has ${two} there.`, `Put the two lines on paper: they make this shape: ${shape.charAt(0).toLowerCase()}${shape.slice(1)}.`],
        sense: "From dots to lines, from lines to corners: each step uses the same trick again. How far it goes in this way, nobody knows for sure.",
        because: "Take away either of the two lines, and one of the two messages is missing. So the cell waits until the whole shape is there.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} asks: "The four kinds of fiber from a frog's eye end in four thin sheets in its brain, each a map of the view. Where are the four put together into the picture that the frog looks at?" What is the best answer?`,
        right: ["There need not be such a picture. At each place the four answers lie on top of each other, and an action can follow from them", "Somebody who looks at a picture inside would need eyes and a brain of their own."],
        wrong: [["In a fifth sheet, which nobody has found yet", "Even a finished picture would only move the question on: who looks at it, and with what?", "eye-is-camera"], ["In the eye. The sheets are only copies of the picture", "The eye has already taken the view apart into four questions. No whole picture leaves it.", "eye-is-camera"]],
        solution: ["What is known: four sheets, each with the answers of one kind of fiber, and all four in line, place by place.", "So for each place in the view the brain has four answers right on top of each other: edge? small and moving? changing? getting dark?", "That is all it takes to snap at this place or to duck.", "A picture for somebody to look at is not needed, and nothing like it has been found."],
        sense: "How we ourselves come to see one whole scene is still an open question. The honest answer is that nobody knows.",
        because: "Suppose there were a picture and a viewer inside. Then you would have to explain how the viewer sees, and you would be back at the beginning.",
      };
    },
    (r) => {
      const change = r.pick(["Let it flicker", "Shift it a little every second or so", "Turn it off and on, again and again"]);
      return {
        question: "A picture is held so that it always falls on the same cells of the eye, and it has faded away. What brings it back and keeps it there?",
        right: [change, "The cells answer to change, and this gives them something new."],
        wrong: [["Make it a little stronger once and leave it so", "That is a change, so it comes back for a moment. Then the cells settle, and it fades again.", "stronger-is-bigger"], ["Wait until the eye has rested", "The eye is not tired. The cells have nothing new to report, and waiting makes nothing new.", "everyday-reason"]],
        solution: ["Why did it fade? The light on each cell had stopped changing, and the reports died down.", "So the cells need change, again and again.", `${change}, and every cell at an edge of the picture gets a new amount of light each time.`, "Normally the eye does this itself, by trembling a little all the time."],
        sense: "The fiber in the lesson showed the same thing: a burst when the light comes on, and then less and less.",
        because: "The picture was never gone from the retina. So nothing that is added to it steadily can help, only something that keeps changing.",
      };
    },
    (r) => {
      const spots = r.pick([5, 6, 7]), who = r.pick(PEOPLE);
      return {
        question: `${who} wants a cell that answers to an upright line anywhere in a small region, not just at one place. There are ${spots} line cells for upright lines there, side by side. How should ${who} wire the new cell?`,
        right: [`Let it listen to all ${spots} and answer when any one of them speaks`, "Then the tilt still matters, and the exact place no longer does."],
        wrong: [[`Let it listen to all ${spots} and answer only when all speak at once`, "Then it would need a whole row of lines side by side. A single line would not be enough.", "one-part-only"], ["Let it listen to one of them, but make that one more sensitive", "A line at another place would still not touch the row of that cell.", "stronger-is-bigger"]],
        solution: ["What should be kept? The tilt. Each of the line cells already takes care of that.", "What should be forgotten? The exact place.", "One line wakes only one of the cells at a time, the one whose row it lies on.", `So the new cell must be content with one voice out of ${spots}. As the line moves, the voice changes, but there always is one.`],
        sense: "Hubel and Wiesel found cells of both kinds: some for a line at one place, and some for a line anywhere nearby.",
        because: "Slide the line slowly across the region. At each moment exactly one line cell speaks, so only a cell that is content with one voice goes on answering.",
      };
    },
  ],
};

const ideas: Idea[] = [
  {
    id: "focus-near", name: "How much the eye adds to focus",
    spot: "Someone looks from one distance to another, or puts on glasses, and you are asked how much stronger the eye must become or how close something can come.",
    teach: [
      "Think of the light from one dot. When it reaches your eye it is still spreading apart. From a dot far away it has nearly stopped spreading: the rays come in side by side. From a dot close by they come in like the ribs of a fan.",
      "The eye must bring all these rays together on the retina. Undoing the fan is extra work, and the closer the dot, the wider the fan. How wide it is can be put into one number: 1 divided by the distance in meters. At 2 m that is 0.5, at 1 m it is 1, at half a meter 2, at 25 cm 4, at 10 cm 10.",
      "The retina does not move, so nothing else changes. That is the whole rule: the eye adds 1/object. For a far mountain it adds nothing.",
      "Notice how uneven it is. From 1 m to 50 cm costs 1. From 50 cm to 25 cm costs 2. The last few centimeters cost more than all the way from the horizon.",
    ],
    see: {
      demo: { module: "lens", params: { objectDistance: 60, focalLength: 12, diverging: 0 }, sliders: ["objectDistance", "focalLength"] },
      guess: "Here a lens stands in for an eye. The object is 60 cm away and its image falls 15 cm behind the lens. Let that be the retina. Now move the object to 30 cm. The image runs off to 20 cm. Must you make the focal length longer or shorter to bring it back to 15 cm? And by how much does the power, 1/focal length, change?",
      saw: "Shorter: at 10 cm the image is back at 15 cm. In meters the power went from 1/0.12 = 8.3 to 1/0.10 = 10, so it grew by about 1.7. And 1/0.3 − 1/0.6 is 3.33 − 1.67, the same 1.7. Only the distance of the object decides how much must be added.",
    },
    plan: [
      "Write every distance in meters.",
      "Take 1/object for what the eye was set to before. For something far away it is zero.",
      "Take 1/object for what it looks at now.",
      "The change is the difference. Glasses and lens work together, so their powers add.",
      "If a distance is asked, turn the power around: distance = 1/power.",
    ],
    say: {
      ask: "Why does a grandfather hold the menu at arm's length, though he sees the clock across the street sharply?",
      points: ["A near thing needs a stronger eye than a far one", "The lens must become rounder for that, and with age it gets stiff", "The closer the menu, the more has to be added", "At arm's length little is needed"],
      model: "The light from a far clock comes in nearly parallel, and his eye brings it together without any effort. Light from something near is still spreading, and the lens has to get rounder to undo that. His lens has become stiff and can add only a little. At arm's length, 70 centimeters away, about 1.4 per meter is enough. At 25 centimeters it would take 4, and he cannot do that any more.",
    },
    step: "Work one through",
    before: { lesson: "lenses", what: "the rule 1/object + 1/image = 1/focal length, and what the power of a lens is" },
    make: focusProblem,
  },
  {
    id: "place-in-the-eye", name: "Every place in the eye has its own job", concept: true,
    spot: "Something is seen at one place of the eye and not at another: a faint star, a letter off to the side, a dot that vanishes.",
    teach: [
      "Think of a village where every house has its own telephone, and of a large camp where a hundred tents share one. A call from the village tells you just which house it came from. A call from the camp tells you only that something is going on there. But if each tent whispers, the camp's one telephone carries a hundred whispers at once, and you hear them.",
      "The center of your eye is the village. It has cones only, each with nearly its own line: sharp and colored, but it needs good light. Farther out is the camp. A hundred or more rods share one line: blurred and without color, but it notices the faintest light.",
      "And at one place there is nothing at all. The cable of fibers has to get out of the eye, and where it goes through there is no room for light cells. You are never told about this hole. The other eye covers it, or the brain paints it over with what lies around it.",
    ],
    see: {
      demo: { plot: "adapt" },
      guess: "The graph shows the weakest light that cones and rods can notice as your eyes get used to the dark. Each step on the side is a factor of ten. The center of your eye has only cones. After 40 minutes, how many times more light does the center need than a place full of rods: twice, ten times, or far more?",
      saw: "The cones stop getting better near 3, and the rods go on down almost to 0. Three steps of ten are a factor of a thousand, and here it is not far from that. So a faint star that the rods see easily does not exist for the center. Look a little to one side.",
    },
    plan: [
      "Ask where in the eye the light lands: center, side, or the place where the cable leaves.",
      "Center: cones, own lines. Good for detail and color, useless in very little light.",
      "Side: rods, shared lines. Good for faint light and movement, useless for detail.",
      "Cable: nothing is reported. The brain or the other eye covers it up.",
    ],
    say: {
      ask: "Why does a faint star disappear when you look straight at it?",
      points: ["Looking straight at it puts its light on the very center of the eye", "There are only cones there, and they need more light", "The rods beside the center are far more sensitive, and many share one line", "So look a little to one side"],
      model: "When I look straight at the star, its light falls on the very center of my eye. There are only cones there, and they need far more light than such a star gives. The rods sit around the center. Each can answer to a single photon, and many of them share one line, so even a little light gets noticed. If I look slightly beside the star, its light lands on them, and it is back.",
    },
    step: "Shared lines",
    before: { lesson: "color", what: "rods and cones, and what happens to colors at dusk" },
    make: fromCases(PLACES),
  },
  {
    id: "half-views", name: "Half the view for each side", concept: true,
    spot: "Left and right, eyes and sides of the brain: an injury, a cut nerve, or the question of where something you see is dealt with.",
    teach: [
      "Look straight ahead and take the line through your nose as the border. All that is to the right of the point you look at is one half of the world, and all that is to the left is the other half. Both eyes see both halves. Cover one and check.",
      "Now follow the light. At the pupil all rays cross, so the right half of the world lands on the left half of the retina, in both eyes. Then follow the wires. The left halves of both retinas send their fibers to the left side of the brain, the right halves to the right side.",
      "So there are two turns. The light changes sides in the pupil. The wires then keep the sides, and to do so just half of them have to go across, those that come from next to the nose. In the end the left side of the brain has the right half of the world.",
      "This is why the place of an injury matters so much. In front of the meeting point it costs one eye. Behind it, it costs one half of the world for both eyes.",
    ],
    see: {
      demo: { module: "lens", params: { objectDistance: 40, focalLength: 10, diverging: 0 }, sliders: ["objectDistance"] },
      guess: "The first of the two turns can be seen with any lens. Let this one stand for your eye, and the place of the image for the retina. The beetle stands on the middle line, with its head above it. Where will the head of its image be, above the line or below it? And will that change when you bring the beetle from 40 cm to 20 cm?",
      saw: "Below the line, both times. At 40 cm the image has a third of the size, at 20 cm the full size, and it is upside down in both cases. Now turn the picture on its side in your mind, so that up becomes right. What stands on the right lands on the left. The wires do not turn it back: the left half of the retina reports to the left side of the brain.",
    },
    plan: [
      "Say which half of the view it is about, not which eye.",
      "Send the light through the pupil: right lands left, up lands down, in both eyes.",
      "Send the fibers on: left halves of the retinas go to the left side of the brain, right halves to the right.",
      "For an injury ask: in front of the meeting point, right at it, or behind it?",
    ],
    say: {
      ask: "Somebody had a stroke at the back of the brain on the left. Will it help to look with the other eye?",
      points: ["Neither eye is damaged", "The left side of the brain gets the right half of the view from both eyes", "So the right half is missing with either eye", "Turning the head helps, changing the eye does not"],
      model: "No, because the eyes are both fine. The left side of the brain gets the right half of the view, and it gets it from both eyes. So with either eye open, everything to the right of the point you look at is missing. What does help is to turn the head or the eyes farther to the right. Then the things that were in the missing half come over to the healthy one.",
    },
    step: "The wires cross",
    before: { lesson: "lenses", what: "how a lens throws an image that is upside down" },
    make: fromCases(HALVES),
  },
  {
    id: "photon-pairs", name: "When do two photons meet?",
    spot: "A few hits land at random on many places, and you are asked how often two of them share one. Or a small share of many things is wanted.",
    teach: [
      "Drop two grains of rice on a chess board without looking. The first one lands on some square. It does not matter which. The second one has 64 squares to choose from, and one of them is taken. So the chance that they share a square is 1 in 64.",
      "Now drop a third. It could meet the first or the second. With three grains there are three pairs, and each pair has its own 1 in 64. With four grains there are six pairs, with ten there are forty-five. The pairs grow much faster than the grains, because each new grain can meet all those that are there already.",
      "To count them, let everybody shake hands. Each of 10 shakes 9 hands, which makes 90. But every handshake was counted by both people, so it is 45.",
      "That is the test for the eye. If a rod needed two photons, then only the few flashes with a meeting could be seen. People see far more. So one photon is enough.",
    ],
    plan: [
      "Ask how many hits really count. Often only a small share is caught.",
      "Count the pairs: each one with all the others, and half of that.",
      "Give each pair its chance: 1 divided by the number of places.",
      "Pairs times chance is the average for one try. Multiply by the number of tries.",
      "If three must meet, count groups of three, and use the chance twice.",
    ],
    say: {
      ask: "How could people find out in the 1940s that a single photon is enough for a rod, without opening an eye?",
      points: ["They used flashes so weak that only about 10 photons were caught", "These were spread over about 500 rods", "Two of them share a rod in only about 9 of 100 flashes", "People saw the flashes much more often, so no rod can have needed two"],
      model: "They made flashes so weak that only about ten photons were caught, spread over some five hundred rods. If each rod needed two photons, two of the ten would have to land in the same rod. There are 45 pairs, and each has one chance in 500, so that happens in only about 9 of 100 flashes. But people saw such flashes more than half the time. So one photon must be enough to set off a rod.",
    },
    step: "Counting photons with your eyes",
    before: { lesson: "probability", what: "how chances are counted, and why pairs are more than one thinks" },
    make: photonProblem,
  },
  {
    id: "best-tube", name: "Two blurs, one best width",
    spot: "An opening or a tube has a width that you may choose. Too wide is bad, too narrow is bad, and the wavelength is in play.",
    teach: [
      "Think of a crew that carries bricks up a hill. With few people it takes forever, because each has to go many times. With very many they get in each other's way. Somewhere between lies the best number. Whenever one trouble shrinks and another grows, there is such a place.",
      "For an insect's tube the two troubles are blurs. A tube of width d on an eye of radius r covers the angle d/r: wide tubes, coarse dots. And light of wavelength λ that squeezes through a width d spreads by about λ/d: narrow tubes, smeared dots.",
      "Take r = 2,500 and λ = 0.4, in millionths of a meter. For d = 10 the blurs are 0.004 and 0.04, in all 0.044 radians. For d = 100 they are 0.04 and 0.004, again 0.044. Both are equally bad, for opposite reasons. In between, at about 32, both are 0.0126, in all 0.025.",
      "So the best place is where the two are equal: d/r = λ/d, or d² = λ r. The same thought gives the best hole for a camera without a lens, and the best width for a laser beam that has to go a long way.",
    ],
    see: {
      demo: { plot: "beeeye" },
      guess: "Set the radius of the eye to 1 mm and read off the best width and the smallest angle, in light of 400 nanometers. Then take an eye 4 times as large, with 4 mm. Will its best tubes be 4 times as wide? And will it see 4 times as sharply?",
      saw: "The best width goes from 20 to 40 millionths, only twice as much. The smallest angle goes from 2.3° to 1.1°, only twice as good. Both follow the root of the radius. That is why no insect sees as sharply as you do: the eye would have to be enormous.",
    },
    plan: [
      "Name the two blurs: one that grows with the width, one that shrinks.",
      "Bring all lengths into one unit.",
      "At the best width the two are equal. For the eye that gives d² = λ r.",
      "Take the root. If an angle is asked, add the two equal blurs.",
      "Check: longer waves or a larger eye must give wider tubes.",
    ],
    say: {
      ask: "If narrow tubes give finer dots, why doesn't a bee have the narrowest tubes that nature can make?",
      points: ["Light is a wave, and it spreads when it goes through a narrow opening", "The narrower the tube, the more it spreads", "Then each tube collects light from the directions of its neighbors", "The best width is where both blurs are equal, d² = λ r"],
      model: "Narrower tubes do point in finer steps. But light is a wave, and a wave that goes through a narrow opening spreads out behind it. The narrower the tube, the more it spreads, and soon each tube also collects the light that belongs to its neighbors. So there are two blurs, one that shrinks and one that grows. The best width is the one where both are equal, and a bee's tubes are close to that.",
    },
    step: "An eye made of tubes",
    before: { lesson: "diffraction", what: "why light spreads behind a narrow opening, by an angle of about λ/d" },
    make: tubeProblem,
  },
  {
    id: "color-compares", name: "Color is a comparison",
    spot: "Signals of red, green and blue cones are given, or cones have grown tired, and you are asked what color something seems to have.",
    teach: [
      "Think of a seesaw. It does not tell you how heavy the children are, only which side is heavier. The first color cell is a seesaw with the red cones on one side and the green cones on the other. Up means reddish, down means greenish. It cannot be up and down at once, so there is no reddish green.",
      "The second is a seesaw too. On one side sit red and green together, on the other side the blue, counted twice so that it can hold its own against two. Up means yellowish, down means bluish.",
      "White is the light that leaves both seesaws level. That has nothing to do with how strong it is. Take 10, 10, 10 or 3, 3, 3: both give zero and zero.",
      "Now tire one kind of cone by staring at a color. Its side of the seesaw gets lighter. Look at white, and the seesaw tips, though the light is still white. It tips away from the color you stared at. So color is not in the light. It is in the comparison.",
    ],
    see: {
      demo: { widget: "mixer" },
      guess: "The red and the green lamp are fully on and the blue one is off, so the middle is yellow. Stare at the middle for half a minute without moving your eyes. Then pull the blue lamp all the way up. All three are now equal, so the middle should be white. What tint do you expect in the first seconds?",
      saw: "At first the middle looks bluish, and then it fades to plain white. The red and the green cones were tired. Say they answered 7 instead of 10. Then the second cell reports 7 + 7 − 20 = −6, and that is bluish. The lamps have not changed at all in that time. Your cones have.",
    },
    plan: [
      "Write down what each kind of cone says now: red, green, blue. Change the signal of tired cones first.",
      "First cell: red minus green. Above zero is reddish, below zero greenish.",
      "Second cell: red plus green minus twice blue. Above zero is yellowish, below zero bluish.",
      "Put the two together. Zero in both is white or gray.",
      "Check: after staring, the tint must go toward the opposite of what you stared at.",
    ],
    say: {
      ask: "You stare at a green parrot for a minute and then see a pinkish parrot on the white wall. Where does it come from?",
      points: ["The wall sends plain white light", "The green cones at that place have grown tired and answer less", "The brain compares the cones, and green is now missing", "White with less green looks reddish and a little bluish: pink"],
      model: "The wall sends white light, the same everywhere. But where the parrot was, my green cones have been working hard and now answer less. The brain does not look at the light. It compares the cones. At this place red and blue now outweigh green, and that is what pink is: white with some green missing. It moves when I move my eyes, because it is in me and not on the wall.",
    },
    step: "Opposites in numbers",
    before: { lesson: "color", what: "the three kinds of cone, and why a color is three numbers" },
    make: colorProblem,
  },
  {
    id: "edge-cells", name: "Neighbors hold each other back",
    spot: "A row of cells gets light, each takes off a share for its neighbors, and you are asked what one of them reports, mostly near an edge.",
    teach: [
      "Imagine people standing in a row, each with a number to call out. Before calling, each takes away a tenth of what the left neighbor has and a tenth of what the right neighbor has. If all have 10, everyone calls out 8. Nobody stands out.",
      "Now let the left half have 10 and the right half 5. Deep in the left half it is still 8. But the last one with a 10 has a poor neighbor on the right. That neighbor takes off only half a point, so the call is 10 − 1 − 0.5 = 8.5. The first one with a 5 has a rich neighbor on the left, and calls 5 − 1 − 0.5 = 3.5. The others on that side call 4.",
      "So the calls go 8, 8, 8.5, 3.5, 4, 4. The step is larger at the border than anywhere else. Nobody in the row knows about edges. Each looks only left and right. But the one who listens hears the edge louder than all the rest.",
    ],
    see: {
      demo: { plot: "edges" },
      guess: "Set the dark side to 8, so the light drops by only a fifth, from 10 to 8. Then set the share to 0.2. Will the two cells at the edge also differ by a fifth, or by more?",
      saw: "They report 6.4 and 4.4. The second is almost a third less than the first, though the light is only a fifth less. The same amount is taken off on both sides, and that leaves the step as large as it was while the numbers get smaller. So a faint edge becomes a clearer one.",
    },
    plan: [
      "Draw the cell and its neighbors, and write the light on each.",
      "Add the light on all neighbors. In a row there are two, on a surface four.",
      "Multiply by the share, and take that away from the cell's own light.",
      "To see whether it stands out, do the same for a cell far from the edge and compare.",
    ],
    say: {
      ask: "Why do you see a thin bright line along the border of a shadow, though a light meter finds none?",
      points: ["Each cell is held back by its neighbors", "Beside the shadow, one neighbor is dark and holds back less", "So the last bright cell reports more than the others on its side", "The line is in the report, not in the light"],
      model: "Each cell in my eye is held back a little by the cells beside it, and more by bright neighbors than by dark ones. In the middle of the bright side both neighbors are bright. Right at the shadow one of them is dark and holds back less. So the last bright cell reports more than all the others, and I see a bright line. The light meter measures the light. I see the report.",
    },
    step: "Quiet, please",
    make: edgeProblem,
  },
  {
    id: "cells-ask", name: "Cells ask questions", concept: true,
    spot: "An animal or a nerve cell answers to one thing and not to another: movement, a line at one tilt, a light that has just come on.",
    teach: [
      "Think of a night guard with a few rules on a card: call if a door opens, call if a light goes out, call if something small runs across the floor. The guard does not send you a film of the night. You get a few calls, and each call means one thing. If none comes, you hear nothing about all the things that stood still.",
      "The fibers from an eye work like that. Each has a question. For one it is whether there is an edge, for another whether something small and dark moves. When the answer is yes, it sends pulses. They are always equally large. How sure or how strong it is shows only in how many come each second. And what lasts is reported less and less.",
      "From simple questions the brain builds harder ones. A cell that listens to dots in a row and wants most of them at once asks: is there a line here, at this tilt? A cell that listens to two such cells can ask for a corner. The answer depends on the pattern, not on how strong the light is.",
    ],
    see: {
      demo: { plot: "fiber" },
      guess: "Set the light to step 1, ten times the weakest, and read off the pulses after it has settled. Then go to step 3. The light is now a hundred times stronger. Will the fiber send a hundred times as many pulses?",
      saw: "It settles at 14 pulses a second for the first light and at 26 for the second. A hundred times the light has not even doubled them. Each factor of ten adds the same 6. And in both cases the fiber starts with a burst, two and a half times as many, just when the light comes on.",
    },
    plan: [
      "Say what question the cell asks. List all its conditions: place, tilt, size, movement.",
      "Go through the thing in front of it and check every condition.",
      "Do not let strength stand in for a missing condition.",
      "If something keeps still or stays the same, expect little or nothing.",
    ],
    say: {
      ask: "Can a frog really starve in the middle of a heap of fresh flies?",
      points: ["Its eye does not send a picture to its brain", "One kind of fiber reports small dark things that move", "Dead flies are small and dark, but they do not move", "So the brain never hears that there is food"],
      model: "Yes, if the flies are dead and lie still. The frog's eye does not send a picture. It sends answers to a few questions, and the one that means food is: does something small and dark move there? Dead flies do not move, so the answer is no, and the brain never hears of them. Pull one along on a thread, and the frog snaps at once.",
    },
    step: "Bug detectors",
    make: fromCases(REPORTS),
  },
];

export const coach: LessonCoach = {
  lesson: "seeing",
  mistakes,
  ideas,
  questions: {
    // Why don't you usually notice your blind spot?
    "14e1qqh": {
      idea: "place-in-the-eye", level: 1, options: [{ mistake: "eye-is-camera", work: ["If the hole were large, I would have noticed it."] }, null, { mistake: "eye-is-camera", work: ["I see no hole, so I have none."] }],
      solution: ["The cable of nerve fibers must leave the eye somewhere. At that place there are no light cells, in every eye.", "So no report comes from there. No report is not the same as the report \"dark\", and that is why you see no black spot.", "With both eyes open, the other eye sees what falls into the hole. The two holes lie at different places in the view.", "With one eye closed, the brain fills the place with what lies around it."],
      sense: "The hole is about 5.5° wide. The Moon is half a degree. Something that large could not hide unless the brain covered it up.",
    },
    // You look from the far mountain to a book 25 cm away. How much must the power grow?
    kkmfli: {
      idea: "focus-near", level: 1,
      typed: [
        { value: 0.04, why: "The distance went in as centimeters. For an answer per meter it must be in meters: 0.25.", mistake: "lost-unit", work: ["1/25 = 0.04"] },
        { value: 0.25, why: "That is the distance in meters. The power is one over it.", mistake: "upside-down", work: ["25 cm = 0.25 m"] },
        { value: 3, why: "That is the step from the friend at 1 meter to the book. The question starts from the mountain, where the eye adds nothing.", mistake: "one-part-only", work: ["1/0.25 − 1/1 = 4 − 1 = 3"] },
        { value: 25, why: "That is the distance in centimeters. The power goes with one over the distance.", mistake: "stopped-early", work: ["The book is 25 cm away."] },
      ],
      solution: ["1/object + 1/image is the power of the eye. The retina does not move, so 1/image stays the same.", "So the whole change is the change of 1/object.", "For the mountain the distance is so large that 1/object is as good as zero.", "For the book it is 1/0.25 = 4, with the distance in meters. The power must grow by 4 per meter."],
      sense: "A friend at 1 meter needed 1. The book is 4 times as close and needs 4 times as much.",
    },
    // You look straight at a faint star and it vanishes. Why?
    "1wo1rap": {
      idea: "place-in-the-eye", level: 1, options: [null, { mistake: "everyday-reason", work: ["Looking hard at something is tiring."] }, { mistake: "everyday-reason", work: ["Stars twinkle, so it may have gone out for a moment."] }],
      solution: ["When you look straight at something, its light falls on the very center of the retina.", "There are only cones there, and cones need much more light than a faint star gives.", "The rods are far more sensitive, and they lie around the center.", "So the star is seen beside the center and lost in it. Look a little to one side and it comes back."],
      sense: "You can do it again and again: straight at it, gone, to the side, back. Neither a tired eye nor a flickering star would obey your gaze.",
    },
    // 10 photons land at random on 500 rods: percent of flashes with two in one rod.
    "1v4dnib": {
      idea: "photon-pairs", level: 2,
      typed: [
        { value: 2, why: "You compared the 10 photons with the 500 rods. But it takes two to share a rod, and there are 45 pairs.", mistake: "photons-not-pairs", work: ["10 / 500 = 0.02 = 2%"] },
        { value: 0.09, why: "That is the share. As a percent it is a hundred times as large a number.", mistake: "lost-unit", work: ["45 / 500 = 0.09"] },
        { value: 11.1, why: "You divided the wrong way around. More rods must make sharing rarer.", mistake: "upside-down", work: ["500 / 45 = 11.1"] },
        { value: 18, why: "10 × 9 = 90 counts each pair twice, once from each photon. There are 45.", mistake: "stopped-early", work: ["10 × 9 = 90", "90 / 500 = 0.18 = 18%"] },
        { value: 0.2, why: "That is the chance for one single pair. There are 45 of them, and any one will do.", mistake: "one-part-only", work: ["1 / 500 = 0.002 = 0.2%"] },
      ],
      solution: ["Take one pair of photons. The first lands in some rod. The second has 1 chance in 500 to land in the same one.", "Among 10 photons there are 10 × 9 / 2 = 45 pairs, and each has this chance.", "Together that makes about 45 / 500 = 0.09.", "As a percent: 9%. So only about 9 of 100 flashes would put two photons into one rod."],
      sense: "It is a little less in truth, 8.7%, because now and then two pairs share a rod in the same flash. People saw the flash more than half the time, so either way one photon must be enough.",
    },
    // After an injury to the back of the brain on the left side, what does a person lose?
    fepnht: {
      idea: "half-views", level: 1, options: [{ mistake: "one-eye-one-side", work: ["Left side of the brain, left eye"] }, { mistake: "one-eye-one-side", work: ["The wires cross, so the left side of the brain belongs to the right eye."] }, null],
      solution: ["Both retinas send the fibers of their left halves to the left side of the brain.", "The image in the eye is turned around. So the left half of each retina sees what is to the right.", "The left side of the brain therefore deals with the right half of the view, from both eyes.", "If it is injured, that half is missing, whichever eye is open."],
      sense: "Neither eye was hurt, so neither eye can be blind. Something must be missing that both have in common.",
    },
    // A small fly has eyes of radius 1 mm. Best width of its tubes for 0.4 millionths of a meter?
    cmujhu: {
      idea: "best-tube", level: 1,
      typed: [
        { value: 400, why: "400 is the square of the width. The root is still missing.", mistake: "stopped-early", work: ["0.4 × 1,000 = 400"] },
        { value: 11.7, why: "The eye of radius 3 mm in the graph had tubes of 35. You took a third of that, but the width goes with the root of the radius.", mistake: "grows-evenly", work: ["35 / 3 = 11.7"] },
        { value: 0.632, why: "The radius went in as 1. In millionths of a meter it is 1,000.", mistake: "lost-unit", work: ["√(0.4 × 1) = 0.632"] },
        { value: 50, why: "You divided the radius by the wavelength. Longer waves spread more and need wider tubes, so they are multiplied.", mistake: "upside-down", work: ["√(1,000 / 0.4) = 50"] },
      ],
      solution: ["There are two blurs. The angle between neighboring tubes is d/r. The spreading of the light is about λ/d.", "One grows with d and the other shrinks, and the sum is smallest when they are equal: d/r = λ/d.", "That gives d² = λ r = 0.4 × 1,000 = 400, with both lengths in millionths of a meter.", "d = √400 = 20 millionths of a meter."],
      sense: "Check it: 20/1,000 = 0.02 and 0.4/20 = 0.02. Both blurs are equal, as they should be.",
    },
    // Why can't a bee's eye have extremely narrow tubes for sharper sight?
    ouxrrv: {
      idea: "best-tube", level: 1, options: [{ mistake: "everyday-reason", work: ["Thin things break easily."] }, { mistake: "everyday-reason", work: ["More walls between the tubes, more weight"] }, null],
      solution: ["Narrower tubes would indeed point in finer steps.", "But light is a wave. Squeezed through a narrow opening, it spreads by an angle of about λ/d.", "The narrower the tube, the larger this angle. Each tube then also collects light that belongs to its neighbors.", "So below a certain width the picture gets worse again. This is diffraction."],
      sense: "Put in d = λ: the spreading is then about one radian, or 57°. Such an eye could hardly tell the sky from the ground.",
    },
    // Stare at a bright red patch, then look at a white wall. A patch of bluish green. Why?
    rlm90s: {
      idea: "color-compares", level: 2, options: [{ mistake: "color-in-light", work: ["The red is still in there and has changed into its opposite."] }, null, { mistake: "everyday-reason", work: ["Walls send back the light of things around them."] }],
      solution: ["While you stare, the red cones at that place work hard and grow tired. Say they now answer 6 where they should answer 10.", "The wall sends white light, which gives 6 to red, 10 to green and 10 to blue.", "First cell: 6 − 10 = −4, greenish. Second cell: 6 + 10 − 20 = −4, bluish.", "So you see a bluish green, though the light is white. When the cones have recovered, it fades."],
      sense: "Move your eyes, and the patch moves with them. So it is in you and not on the wall.",
    },
    // The blue cones answer 7, red and green 10. What does the second cell report on white paper?
    "13u5uos": {
      idea: "color-compares", level: 2,
      typed: [
        { value: 13, why: "The blue counts twice. With only one blue, plain white paper would give 10 to fresh eyes and look yellow.", mistake: "one-part-only", work: ["10 + 10 − 7 = 13"] },
        { value: -6, why: "The size is right and the sign is turned around. It is red plus green, minus twice blue.", mistake: "lost-sign", work: ["2 × 7 − 10 − 10 = −6"] },
        { value: 0, why: "Zero is what fresh eyes report for white. But the blue cones now answer 7.", mistake: "color-in-light", work: ["White has no color: 10 + 10 − 2 × 10 = 0"] },
        { value: 34, why: "You added the blue. It works against the other two, so it is taken away.", mistake: "lost-sign", work: ["10 + 10 + 14 = 34"] },
        { value: 3, why: "That is how much weaker the blue cones have become. The report counts the blue twice.", mistake: "stopped-early", work: ["10 − 7 = 3"] },
      ],
      solution: ["Write down the three signals now: red 10, green 10, blue 7.", "The second cell adds red and green and takes away the blue twice: 10 + 10 − 2 × 7.", "20 − 14 = 6.", "That is above zero, so the paper looks yellowish where the blue patch was."],
      sense: "Fresh eyes would give 20 − 20 = 0. The blue has lost 3, it counts twice, and that makes 6.",
    },
    // Light 20 and 10, share 0.2: what does the last bright cell report?
    "1aae4f1": {
      idea: "edge-cells", level: 2,
      typed: [
        { value: 12, why: "That is a cell far inside the bright side, with two bright neighbors. At the edge one neighbor gets only 10.", mistake: "one-part-only", work: ["20 − 0.2 × (20 + 20) = 12"] },
        { value: 18, why: "You counted only the dark neighbor. The bright one on the other side holds the cell back as well.", mistake: "one-part-only", work: ["20 − 0.2 × 10 = 18"] },
        { value: 26, why: "You added the shares. Neighbors hold a cell back.", mistake: "lost-sign", work: ["20 + 0.2 × 30 = 26"] },
        { value: 6, why: "That is what the neighbors take off. It still has to be taken from the cell's own 20.", mistake: "stopped-early", work: ["0.2 × (20 + 10) = 6"] },
        { value: 4, why: "That is the first cell on the dark side. Its own light is 10.", mistake: "stopped-early", work: ["10 − 0.2 × (20 + 10) = 4"] },
      ],
      solution: ["The last bright cell gets 20 itself. Its neighbor on the bright side gets 20, the one across the edge gets 10.", "They take off 0.2 × (20 + 10) = 6.", "So it reports 20 − 6 = 14.", "A cell deep inside the bright side reports 20 − 0.2 × 40 = 12. The one at the edge stands out by 2."],
      sense: "It has to be more than 12, because its dark neighbor holds it back less.",
    },
    // A hungry frog sits among fresh flies that are dead and lie perfectly still.
    "125ktmt": {
      idea: "cells-ask", level: 1, options: [null, { mistake: "eye-is-camera", work: ["The flies are in front of its eyes, so it sees them."] }, { mistake: "eye-is-camera", work: ["It sees them and can tell that they are dead."] }],
      solution: ["The frog's eye does not send a picture. It sends answers to a few questions.", "The answer that means food comes from fibers that ask: is there something small and dark that moves?", "The flies are small and dark, but they do not move. So these fibers stay silent.", "The brain never hears of any food, and the frog does nothing."],
      sense: "Pull one of the flies along on a thread, and it is snapped up at once. So the frog is hungry, and the fly is good. Only the movement was missing.",
    },
    // A cell listens to a row of dot reporters along an upright line and needs most of them at once.
    "1hokv25": {
      idea: "cells-ask", level: 1, options: [{ mistake: "one-part-only", work: ["The bar does touch the row."] }, null, { mistake: "stronger-is-bigger", work: ["If it is bright enough, the cell must notice."] }],
      solution: ["The cell needs most of the dots in its row at the same time.", "A level bar crosses the row and covers one or two dots. That is not enough.", "A tiny spot covers one dot, however bright it is.", "An upright bar on the row covers all the dots at once. Only this one makes the cell answer."],
      sense: "If brightness could make up for the missing dots, the cell could no longer tell the brain anything about lines.",
    },
  },
};
