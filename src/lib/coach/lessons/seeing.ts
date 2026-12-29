/** The coach for "How eyes see". See README.md in the folder above. */
import { type Case, fromCases, solve } from "../tools";
import type { Random } from "../random";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { capital, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "eye-is-camera", habit: "picture", name: "Treated the eye like a camera",
    thinking: "Everything you see looks sharp, colorful and complete. So it feels as if the eye takes a finished picture, and all that's left for the brain is to look at it.",
    why: [
      "Look at one word in the middle of this line and keep your eyes on it. Now try to read the words at the two ends. You can't. Only a patch about as wide as your thumb at arm's length is really sharp, and you don't notice because your eyes keep jumping around.",
      "The numbers say so too. Each eye has about a hundred million light cells, but only about a million fibers leave it, so a full picture wouldn't fit through. What the brain gets is short reports: there's an edge here, something's moving there, it's redder on this side.",
    ],
    fix: "Ask what the cells at that spot report, and then what the brain can make of it.",
    always: "The eye sends reports, not a picture, so ask what was reported.",
  },
  {
    id: "one-eye-one-side", habit: "names", name: "Gave each side of the brain its own eye",
    thinking: "You have two eyes and two halves of the brain, and you've heard that the wires cross somewhere in the head. So it's natural to pair them up, one eye for each half.",
    why: [
      "Cover one eye and look at a point straight ahead. You still see what's to the left of it and what's to the right. So a single eye reaches both halves of the brain. If each half had its own eye, half of your brain would be in the dark right now.",
      "It's the view that gets sorted, not the eyes. Where the two cables meet, half the fibers from each eye cross to the other side. From there on, everything about the right half of the world is handled on the left, for both eyes.",
    ],
    fix: "Ask which half of the view it is. Which eye it came through only matters before the cables meet.",
    always: "The brain splits up the view, not the eyes.",
  },
  {
    id: "forgot-flip", habit: "direction", name: "Forgot that the lens flips the picture",
    thinking: "If something is on your right, you'd expect the right side of the eye to catch it. That's how a window works: you see something on the right through the right part of the glass.",
    why: [
      "Poke a small hole in a card and hold it between a candle and a white wall in a dark room. The flame appears upside down, and when you move the candle to the right, its picture moves to the left. Light travels straight, so all the rays have to cross in the hole.",
      "Your pupil works the same way. Something on your right lands on the left half of the retina, in both eyes, and something above you lands at the bottom.",
    ],
    fix: "Draw the pupil as a point, and run a straight line from the thing through that point to the back of the eye.",
    always: "Through the pupil everything switches sides: right to left, up to down.",
  },
  {
    id: "everyday-reason", habit: "everyday", name: "Picked a reason from daily life",
    thinking: "Your reason is one that often works in daily life. Eyes do get tired, stars do twinkle, thin things do break, and walls do reflect light. When something sounds that familiar, there doesn't seem to be any need to look further.",
    why: [
      "A reason has to fit the whole story, though. If your eye were tired, a faint star wouldn't come back the moment you looked a little to the side. And if the star were flickering, it would come and go no matter where you looked. So it can't be either one.",
      "To test a reason, change one thing and ask what it predicts. Most of the surprises in seeing come from how the cells are wired, or from light being a wave, and those reasons pass the test.",
    ],
    fix: "Before you accept a reason, ask what else would have to happen if it were true, and whether it does.",
    always: "What else would my reason predict, and does that happen?",
  },
  {
    id: "straight-is-best", habit: "everyday", name: "Trusted the center of the eye with everything",
    thinking: "All day long you look straight at whatever you want to see, and it works, because in good light the center of your eye is the sharpest part. So it seems like the best part for everything.",
    why: [
      "On a dark night, find a star that you can only just see. Look straight at it and it's gone. Look a little to the side and it's back. You can do that as often as you like.",
      "The center is packed with cones, and each has almost its own line to the brain. That's great for detail, but cones need a lot of light. The rods, which can respond to a single photon, only start some distance from the center.",
    ],
    fix: "Ask what the job needs. For fine detail and color, use the center. For very faint light, look a little to the side.",
    always: "For detail, look straight at it. For faint light, look beside it.",
  },
  {
    id: "narrower-is-sharper", habit: "limits", name: "Thought narrower is always sharper",
    thinking: "More and finer dots make a better picture. That's true of a screen, and it's even true of an eye made of tubes, as long as the tubes are still wide.",
    why: [
      "Hold two fingers close together in front of one eye and look at a lamp through the gap. Now slowly close the gap. Just before it shuts, the light doesn't get sharper. It smears out sideways, because a wave spreads when you squeeze it through a narrow opening.",
      "Now take it to the extreme. A tube only one wavelength wide would collect light from a fan of directions about 57° wide. Its neighbors would see nearly the same thing, and the whole picture would be a gray blur.",
    ],
    fix: "Always look at both blurs. As the tubes get narrower, the angle between them shrinks, but the spreading of the light grows.",
    always: "Narrower helps until the waves spread, so count both blurs.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Doubled one, so doubled the other",
    thinking: "If you buy twice as much, you pay twice as much. Most things in daily life work like that, so it's the first thing anybody would try.",
    why: [
      "But a square garden with four times the area has sides that are only twice as long. The tubes in an insect's eye are like that. Their width squared grows with the radius of the eye, so the width only grows as the square root.",
      "Focusing is different again, because it depends on one over the distance. Going from 1 m to 50 cm, your eye has to add 1 per meter. Going from 50 cm to 25 cm it has to add 2, even though you moved only half as far.",
    ],
    fix: "Write down the rule first, and see where the thing you're changing sits in it: under a root, on the bottom of a fraction, or as a power of ten.",
    always: "Find its place in the rule before you double anything.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one number too early or too late",
    thinking: "Your number is a real one, and it belongs to this problem. It just isn't the one the question asks for. It comes from somewhere along the way, and after the work of getting there it feels like the answer.",
    why: [
      "Say what your number is, and you'll notice. For an eye with a radius of 1,000 millionths of a meter, λ r = 400 is the square of a width. If the tubes really were 400 wide, only a few dozen would fit on the eye, and a real one has thousands.",
      "It's the same with chances. If you've found that there are 45 pairs, you know how many pairs there are, but not yet how often one of them shares a rod.",
    ],
    fix: "Give your last number a name and a unit, and compare it with what the question asks.",
    always: "Name your last number. Is it what was asked?",
  },
  {
    id: "one-part-only", habit: "part", name: "Left out one part",
    thinking: "What you used is right as far as it goes. There's one more thing that belongs in it, and it's easy to miss, because the question mentions it only in passing or leaves it to you to remember.",
    why: [
      "Test a rule on a case where you know the answer. White paper gives 10, 10 and 10, and the second color cell takes away the blue twice: 10 + 10 − 20 = 0, so no color. If you took away the blue only once, plain white paper would give 10 and look yellow.",
      "Or take a cell that listens to a whole row and needs most of it. If a single dot were enough, the cell would respond to any spot and to lines at any tilt, and the brain would learn nothing from it.",
    ],
    fix: "Go through the rule piece by piece, and point to each piece in the question.",
    always: "Check off every piece of the rule before you answer.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Lost a minus sign",
    thinking: "You had the right sizes, but one of them went in with the wrong sign. In the text, something that gets taken away looks just like something that gets added.",
    why: [
      "Neighbors hold a cell back. If they helped it instead, the cells deep inside the bright side would report the most, and edges would fade. But look at the edge of any shadow, and you'll see that it stands out.",
      "The color cells need their minus too, because that's what makes white paper come out as zero. With only plus signs, every light would look yellowish, even white.",
    ],
    fix: "Before you put in any numbers, write the rule with its signs and say what each sign does.",
    always: "Holding back means minus. Write the sign before the number.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the rule upside down",
    thinking: "You had the right numbers, but one of them ended up on the bottom of the fraction instead of the top, or the other way around. When a rule has \"one over\" something in it, that happens fast.",
    why: [
      "Try an extreme case. Focusing on something very close must be hard work. At a tenth of a meter, 1 ÷ 0.1 is 10, which is a lot. The other way around you'd get 0.1, which is hardly anything. So the distance belongs on the bottom.",
      "It's the same with the rods. The more rods there are, the less often two photons land in the same one, so the number of rods goes on the bottom too.",
    ],
    fix: "Ask yourself: if this gets larger, should the answer get larger or smaller? Then you know whether it goes on the top or the bottom.",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "lost-unit", habit: "units", name: "Mixed up the units",
    thinking: "Everything about eyes comes in a different unit: books in centimeters, eyes in millimeters, tubes in millionths of a meter, angles in degrees or radians. The bare numbers all look alike, so it's easy for one to slip through.",
    why: [
      "A book at 25 cm needs 1 ÷ 0.25 = 4 per meter. If you put in 25 instead, you get 0.04 per meter, which is right for something 25 meters away, and nobody holds a book there.",
      "A millimeter is 1,000 millionths of a meter. If you forget that, your insect gets tubes about as narrow as a single wave of light. A quick look at the size of the answer gives it away.",
    ],
    fix: "Before you calculate, write every length in the same unit. At the end, change the answer into the unit the question wants.",
    always: "Put all the lengths in one unit first, then calculate.",
  },
  {
    id: "photons-not-pairs", habit: "names", name: "Counted photons instead of pairs",
    thinking: "You can see photons, people and letters, and you can count them. Pairs are harder to notice, and the question may not even mention them. So you worked with the number of things, as if each could take part in only one meeting.",
    why: [
      "Think of birthdays. In a room with 23 people, the chance that two of them share a birthday is about a half, even though 23 out of 365 is only 6%. What matters is the number of pairs, and 23 people make 253 of them.",
      "You can count pairs as handshakes. With 4 people, the first shakes 3 hands, the next shakes 2 new ones, and the next 1. That's 6 handshakes, more than there are people.",
    ],
    fix: "It takes two to meet, so count the pairs first. Pair each one with all the others, and then take half.",
    always: "It takes two to meet, so count handshakes, not people.",
  },
  {
    id: "color-in-light", habit: "names", name: "Looked for the color in the light",
    thinking: "Red light looks red, and it comes from a red thing into your eye. So color seems to be something that travels with the light and never changes.",
    why: [
      "Take a white shirt from the sunshine into a room with a lamp in the evening. The light coming from it is much more orange now, and you still call it white. A camera with a fixed setting would show you how orange it really got.",
      "Or stare at something red and then look at a white wall. The wall sends the same light as before. Only your cones have changed, and yet you see a color.",
    ],
    fix: "Write down what each kind of cone reports, and then compare the reports. That comparison is the color.",
    always: "Color is a comparison between signals, not something in the light.",
  },
  {
    id: "stronger-is-bigger", habit: "names", name: "Thought strong light can make up for anything",
    thinking: "If you turn up the volume, you can hear even a weak voice. So it makes sense that a strong light would send stronger signals, and that a strong enough light would get any cell going.",
    why: [
      "All the pulses in a nerve are the same size. Stronger light gives more of them each second, but never bigger ones. If you connect a fiber to a loudspeaker you can hear it: the clicks come faster, but they don't get louder.",
      "And cells wait for a pattern. A cell that needs a whole row is like a door with ten locks. One key opens one lock, no matter how big the key is.",
    ],
    fix: "Ask two things. How many pulses come each second? And is this the pattern the cell is waiting for?",
    always: "Stronger light means more pulses, not bigger ones, and it can't replace the right pattern.",
  },
  {
    id: "whole-for-change", habit: "change", name: "Took the whole thing for the change",
    thinking: "You worked out what the near thing needs. If you had started from a far mountain, that would also be the change, so it's easy to take one for the other.",
    why: [
      "Say you look from a screen at 50 cm to a keyboard at 40 cm. For the screen your eye is already adding 2 per meter, and the keyboard needs 2.5, so only 0.5 is new. If your eye had to add all 2.5, a quick glance down would be as much work as coming from the horizon.",
      "It's like stairs. To get from the 4th floor to the 5th, you climb one floor, not five.",
    ],
    fix: "Write down two numbers, before and after. The change is the difference.",
    always: "Change means after minus before, so write down both.",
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
        right: { value: P, why: `${num(D)} cm is ${num(D / 100)} m, and 1/${num(D / 100)} = ${num(P)} per meter. For ${far} it was practically zero.` },
        wrong: [
          { value: 1 / D, why: "You put in the distance in centimeters. The answer should be per meter, so the distance has to be in meters.", mistake: "lost-unit", work: [`1/${num(D)} = ${num(1 / D)}`] },
          { value: D / 100, why: "That's the distance in meters. The power is one over it, so the closer something is, the more the eye has to add.", mistake: "upside-down", work: [`${num(D)} cm = ${num(D / 100)}`] },
          { value: D, why: "That's the distance itself. The power depends on one over the distance.", mistake: "stopped-early", work: [`It's ${num(D)} cm away.`] },
        ],
        typed: { unit: per, hint: "Only 1/object changes. Put the distance in meters first." },
        solution: [`The picture has to stay on the retina, so 1/image doesn't change. The whole change comes from 1/object.`, `For ${far}, the distance is so huge that 1/object is practically zero.`, `For ${near}, it's 1/${num(D / 100)} = ${num(P)}, with the distance in meters.`, `So the power grows by ${num(P)} per meter.`],
        sense: P > 8 ? "That's about as much as an adult can manage. Children can add more than 10." : P < 1 ? "That's so little that even old eyes can do it. Nobody needs reading glasses for this." : "A child does that without noticing. By the age of 60, when only about 1 is left, it often takes glasses.",
        proof: () => powerFor(D / 100) - powerFor(FAR),
      };
    }
    const [person, adds] = r.pick([["A child", [10, 12.5, 14, 16]], ["A student", [8, 10, 12.5]], ["A teacher", [4, 5, 6.25]], ["A grandmother", [0.8, 1, 1.25]], ["A bus driver", [2, 2.5, 4]], ["A watchmaker", [5, 6.25, 8]]] as const), A = r.pick(adds), near = 100 / A;
    return {
      question: `${person} can see a far mountain sharply with relaxed eyes, and can add ${num(A)} per meter by squeezing the focusing muscle. How close can a page come and still be sharp, in centimeters?`,
      right: { value: near, why: `At the nearest distance 1/object = ${num(A)}, so the distance is 1/${num(A)} = ${num(1 / A)} m, which is ${num(near)} cm.` },
      wrong: [
        { value: 1 / A, why: `That's right in meters, but the question asks for centimeters.`, mistake: "lost-unit", work: [`1/${num(A)} = ${num(1 / A)}`] },
        { value: A, why: "That's the power the eye can add, not a distance. The nearest distance is one over it.", mistake: "stopped-early", work: [`The eye adds ${num(A)}.`] },
        { value: A * 100, why: "You multiplied. But an eye that can add more should be able to focus on closer things, not farther ones.", mistake: "upside-down", work: [`${num(A)} × 100 = ${num(A * 100)} cm`] },
      ],
      typed: { unit: "cm", hint: "At the nearest point, 1/object is everything the eye can add. Turn that around, and watch the unit." },
      solution: [`A relaxed eye is set for things far away, where 1/object is zero.`, `The muscle adds ${num(A)}, and for the closest page that has to equal 1/object.`, `So object = 1/${num(A)} = ${num(1 / A)} m = ${num(near)} cm.`],
      sense: near < 15 ? "Bring a finger toward your nose until it gets blurry. Young eyes get about this close." : near > 60 ? "That's an arm's length or more, which is why older people hold the menu so far away." : "Try it with a finger, and bring it closer until its lines get blurry. That point moves outward as you get older.",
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
        right: { value: change, why: `For ${a} the eye adds 1/${num(A / 100)} = ${num(from)}, and for ${b} it adds 1/${num(B / 100)} = ${num(to)}. The difference is ${num(change)} per meter.` },
        wrong: [
          { value: to, why: `That's all that ${b} needs, counted from a far mountain. But the eye was already set for ${a}.`, mistake: "whole-for-change", work: [`1/${num(B / 100)} = ${num(to)}`] },
          { value: 100 / Math.abs(A - B), why: "You subtracted the distances first. But the eye doesn't care how far you moved. What counts is 1/object before and 1/object after.", mistake: "grows-evenly", work: [`${num(Math.max(A, B))} − ${num(Math.min(A, B))} = ${num(Math.abs(A - B))} cm`, `1/${num(Math.abs(A - B) / 100)} = ${num(100 / Math.abs(A - B))}`] },
          { value: from + to, why: "You added the two powers. The eye goes from one setting to the other, so the change is the difference.", mistake: "lost-sign", work: [`${num(from)} + ${num(to)} = ${num(from + to)}`] },
          { value: change / 100, why: "You put in the distances in centimeters, but the power should be per meter.", mistake: "lost-unit", work: [`1/${num(Math.min(A, B))} − 1/${num(Math.max(A, B))} = ${num(change / 100)}`] },
        ],
        typed: { unit: per, hint: "Work out 1/object for both, in meters. How far apart are the two numbers?" },
        solution: [`The retina doesn't move, so 1/image never changes. The power just follows 1/object.`, `Before: 1/${num(A / 100)} = ${num(from)} per meter.`, `After: 1/${num(B / 100)} = ${num(to)} per meter.`, `The change is ${num(big)} − ${num(small)} = ${num(change)} per meter. The eye has to get ${closer ? "stronger" : "weaker"}, because ${b} is ${closer ? "closer" : "farther away"}.`],
        sense: closer ? "Coming closer always takes more, and the last few centimeters take the most." : "Looking farther away is a rest for the eye, because the muscle lets go. That's why it feels good to look out the window after reading.",
        proof: () => Math.abs(powerFor(B / 100) - powerFor(A / 100)),
      };
    }
    const D = r.pick([50, 62.5, 80, 100, 125, 200]), B = r.pick([12.5, 16, 20, 25, 32, 40]), from = 100 / D, add = 100 / B - from;
    if (add < 0.4) return null;
    return {
      question: `${who} looks at a screen ${num(D)} cm away and then at a small label. To do that, the eye gets stronger by ${num(add)} per meter. How far away is the label, in centimeters?`,
      right: { value: B, why: `For the screen the eye adds ${num(from)}, and for the label ${num(from)} + ${num(add)} = ${num(100 / B)}. Then 1/${num(100 / B)} = ${num(B / 100)} m, which is ${num(B)} cm.` },
      wrong: [
        { value: 100 / add, why: `You turned the ${num(add)} into a distance. But that's only the change, and the eye was already adding ${num(from)} for the screen.`, mistake: "whole-for-change", work: [`1/${num(add)} = ${num(1 / add)} m`] },
        { value: 100 / B, why: "That's the power the label needs, not its distance. You're one step away.", mistake: "stopped-early", work: [`${num(from)} + ${num(add)} = ${num(100 / B)}`] },
        { value: D - add, why: "You can't subtract a power from a distance. Turn the distance into 1/object first.", mistake: "grows-evenly", work: [`${num(D)} − ${num(add)} = ${num(D - add)}`] },
        { value: B / 100, why: "That's right in meters, but the question asks for centimeters.", mistake: "lost-unit", work: [`1/${num(100 / B)} = ${num(B / 100)}`] },
      ],
      typed: { unit: "cm", hint: "What does the eye add for the screen? Put the change on top of that, and then turn the power back into a distance." },
      solution: [`For the screen the eye adds 1/${num(D / 100)} = ${num(from)} per meter.`, `For the label it adds ${num(add)} more, so ${num(from)} + ${num(add)} = ${num(100 / B)} per meter.`, `That's 1/object, so the label is 1/${num(100 / B)} = ${num(B / 100)} m away, or ${num(B)} cm.`],
      sense: "The eye got stronger, so the label should be closer than the screen, and it is.",
      proof: () => 100 * solve((d) => lands(d, powerFor(D / 100) + add), 0.01, 10),
    };
  }
  const kind = r.int(1, 3), A = r.pick([0.5, 0.75, 1, 1.25, 1.5, 2]);
  if (kind === 1) {
    const [what, D] = r.pick([["a newspaper", 40], ["a book", 32], ["a book", 25], ["a recipe", 50], ["a menu", 40], ["knitting", 32], ["a map", 50], ["a stamp", 20], ["a phone", 25]] as const), need = 100 / D, G = need - A;
    if (G < 0.4) return null;
    return {
      question: `${who} is getting older, and can still see far things sharply but can add only ${num(A)} per meter. How strong do reading glasses have to be for ${what} at ${D} cm? Glasses and eye work close together, so their powers add.`,
      right: { value: G, why: `${capital(what)} at ${D} cm needs 1/${num(D / 100)} = ${num(need)} per meter. The eye adds ${num(A)} of that, and the glasses have to add the rest.` },
      wrong: [
        { value: need, why: `That's everything ${what} needs. But the eye still adds ${num(A)} by itself.`, mistake: "one-part-only", work: [`1/${num(D / 100)} = ${num(need)}`] },
        { value: need + A, why: "You added what the eye can do. But the eye helps, so that leaves less for the glasses.", mistake: "lost-sign", work: [`${num(need)} + ${num(A)} = ${num(need + A)}`] },
        { value: 1 / (D / 100 - Math.min(A / 100, 0.1)), why: "You can't subtract a power from a distance. Turn the distance into 1/object first.", mistake: "grows-evenly", work: [`${D} − ${num(A)} = ${num(D - A)} cm`, `1/${num((D - A) / 100)} = ${num(100 / (D - A))}`] },
        { value: 100 / A, why: "That's how close these eyes can focus without glasses, in centimeters.", mistake: "stopped-early", work: [`1/${num(A)} = ${num(1 / A)} m`] },
      ],
      typed: { unit: per, hint: `How much power does something at ${D} cm need in all? How much of that can the eye supply?` },
      solution: [`Something at ${D} cm needs 1/${num(D / 100)} = ${num(need)} per meter more than a far mountain.`, `The eye can add ${num(A)} of that.`, `The glasses have to add the rest: ${num(need)} − ${num(A)} = ${num(G)} per meter.`],
      sense: `Without glasses, the nearest sharp point is at 1/${num(A)} = ${num(1 / A)} m, farther away than ${D} cm. Stores sell reading glasses from about 1 to 3.5 per meter.`,
      proof: () => solve((g) => -lands(D / 100, powerFor(FAR) + A + g), 0, 50),
    };
  }
  if (kind === 2) {
    const G = r.pick([1, 1.25, 1.5, 2, 2.5, 3]), near = 100 / (G + A), far = 100 / G, deep = r.chance(0.4), value = deep ? far - near : near;
    return {
      question: `${who} puts on reading glasses of ${num(G)} per meter. Without them, far things are sharp, and the eyes can still add ${num(A)}. ${deep ? "With the glasses on, how deep is the zone where things are sharp, from the nearest point to the farthest, in centimeters?" : "What's the nearest sharp point with the glasses on, in centimeters?"}`,
      right: { value, why: deep ? `With relaxed eyes, things are sharp at 1/${num(G)} = ${num(far / 100)} m, and with full effort at 1/${num(G + A)} = ${num(near / 100)} m. That's ${num(value)} cm apart.` : `Together the powers are ${num(G)} + ${num(A)} = ${num(G + A)}, and 1/${num(G + A)} is ${num(near / 100)} m.` },
      wrong: [
        ...(deep ? [{ value: near, why: "That's the nearest point. The question asks how deep the zone is, from there to the farthest point.", mistake: "stopped-early", work: [`1/${num(G + A)} = ${num(near / 100)} m`] }] : []),
        { value: far, why: deep ? "That's the farthest sharp point. But the zone starts at the nearest one, not at the eye." : "That's where things are sharp with relaxed eyes. But the eyes can still add something of their own.", mistake: "one-part-only", work: [`1/${num(G)} = ${num(far / 100)} m`] },
        { value: 100 / A, why: "You turned what the eye can add into a distance, but you left out the glasses.", mistake: "one-part-only", work: [`1/${num(A)} = ${num(1 / A)} m`] },
        { value: value / 100, why: "That's right in meters, but the question asks for centimeters.", mistake: "lost-unit", work: [`${num(value / 100)} m`] },
      ],
      typed: { unit: "cm", hint: deep ? "Find the two ends of the zone, one with relaxed eyes and one with everything they can add." : "Glasses and eye bend the light one after the other, so their powers add." },
      solution: [
        `With relaxed eyes, only the glasses count. Then things are sharp at 1/${num(G)} = ${num(far / 100)} m, or ${num(far)} cm.`,
        `With full effort the powers add: ${num(G)} + ${num(A)} = ${num(G + A)} per meter.`,
        `Then things are sharp at 1/${num(G + A)} = ${num(near / 100)} m, or ${num(near)} cm.`,
        ...(deep ? [`The zone goes from ${num(near)} to ${num(far)} cm, so it's ${num(value)} cm deep.`] : []),
      ],
      sense: `Everything beyond ${num(far)} cm is blurry through these glasses. That's why people look over the top of them when somebody walks in.`,
      proof: () => { const end = (extra: number) => 100 * solve((d) => lands(d, powerFor(FAR) + G + extra), 0.01, 10); return deep ? end(0) - end(A) : end(A); },
    };
  }
  const R = r.pick([40, 50, 62.5, 80, 100, 200]), add = r.pick([2, 2.5, 4, 5, 6, 7.5]), rest = 100 / R, near = 100 / (rest + add);
  return {
    question: `${who} is nearsighted. With relaxed eyes, things at ${num(R)} cm are sharp and everything farther away is blurry. The eyes can add ${num(add)} per meter. How close can a page come, without glasses, and still be sharp? Answer in centimeters.`,
    right: { value: near, why: `Even relaxed, this eye is ${num(rest)} stronger than one set for far things. With ${num(add)} more that makes ${num(rest + add)}, and 1/${num(rest + add)} is ${num(near / 100)} m.` },
    wrong: [
      { value: 100 / add, why: `That would be right for an eye that sees far things sharply when it's relaxed. This one starts at ${num(R)} cm.`, mistake: "one-part-only", work: [`1/${num(add)} = ${num(1 / add)} m`] },
      { value: 100 / Math.abs(add - rest), why: "Both powers bring the sharp point closer, so they add.", mistake: "lost-sign", work: [`${num(add)} − ${num(rest)} = ${num(add - rest)}`, `1/${num(Math.abs(add - rest))} = ${num(1 / Math.abs(add - rest))} m`] },
      { value: rest + add, why: "That's the total power. The distance is one over it.", mistake: "stopped-early", work: [`${num(rest)} + ${num(add)} = ${num(rest + add)}`] },
      { value: near / 100, why: "That's right in meters, but the question asks for centimeters.", mistake: "lost-unit", work: [`1/${num(rest + add)} = ${num(near / 100)}`] },
    ].filter((w) => Number.isFinite(w.value)),
    typed: { unit: "cm", hint: `Turn the ${num(R)} cm into a power, because that's where this eye starts.` },
    solution: [`Relaxed, this eye is set for ${num(R)} cm. That makes it 1/${num(R / 100)} = ${num(rest)} per meter stronger than an eye set for far things.`, `The focusing muscle adds ${num(add)}, which makes ${num(rest + add)} per meter.`, `So the nearest sharp point is at 1/${num(rest + add)} = ${num(near / 100)} m, or ${num(near)} cm.`],
    sense: `An eye with the same muscle that sees far things sharply only gets to ${num(100 / add)} cm. That's why nearsighted people take off their glasses to look at something tiny.`,
    proof: () => 100 * solve((d) => lands(d, powerFor(R / 100) + add), 0.001, 10),
  };
}

/** Each place in the retina has its own job. */
const PLACES: Record<Level, (Case | ((r: Random) => Case))[]> = {
  1: [
    (r) => {
      const [thing, came] = r.pick([["a very faint star", "the star"], ["a faint comet", "the comet"], ["the dim glow of a glow-worm in the grass", "the glow"], ["a weak light far out at sea", "the light"], ["a faint patch of the Milky Way", "the patch"]] as const), who = r.pick(PEOPLE);
      return {
        question: `On a dark night ${who} notices ${thing}. But looking straight at it makes it disappear. What should ${who} do to see it again?`,
        right: ["Look a little to one side of it", "Then the light falls on rods, which respond to very faint light. The center has none."],
        wrong: [["Keep looking straight at it until the eyes get used to it", `The center has only cones, and they never get good enough for light this faint, no matter how long ${who} waits.`, "straight-is-best"], ["Close both eyes for a moment to rest them", `${capital(came)} comes back as soon as ${who} looks to the side, without any rest. So tired eyes aren't the reason.`, "everyday-reason"]],
        solution: ["When you look straight at something, its light lands in the very center of the retina.", "There are only cones there, and cones need a good amount of light.", "Rods get by with far less, and they start a little outside the center.", `So turn your eyes a little, until ${came} falls on the rods.`],
        sense: "People who watch the sky do this every night. It takes some practice, because your eyes want to jump to whatever they notice.",
        because: `${capital(came)} was noticed before it was in the center, so the parts beside the center can clearly see it.`,
      };
    },
    (r) => {
      const [thing, sees] = r.pick([["a page of a newspaper", "letters"], ["a wall full of posters", "words"], ["a shelf full of books", "titles"], ["a crowded notice board", "notes"]] as const);
      return {
        question: `You keep your eyes on one word in the middle of ${thing}. Far off to the side you can tell there are ${sees}, but you can't read them. What's the main reason?`,
        right: ["Out there a hundred or more light cells share one line to the brain", "The line says that something's there, but not which cell saw it. So fine detail gets lost."],
        wrong: [["The brain gets a sharp picture of everything and leaves out whatever isn't important", "The detail never even leaves the eye. It gets lost there, where many cells share one line.", "eye-is-camera"], ["Your eyes get tired when you hold them still for that long", "It happens right away, long before anything could get tired.", "everyday-reason"]],
        solution: ["To read, you need fine detail, so you have to tell neighboring dots apart.", "In the center, each cone has almost its own line, so every dot stays separate.", "Farther out, a hundred or more rods report together, and the brain only hears the total.", "So you can tell that something's there, but not what it says."],
        sense: "Hold up a few fingers at the edge of your view. You'll notice the hand, but it's hard to count the fingers.",
        because: "If you move your eyes there, the same words are clear right away. The light hasn't changed, only the place in your eye where it lands.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} draws a cross and a dot on a page and brings it closer and closer to find the blind spot. But ${who} keeps both eyes open, and the dot never disappears. Why?`,
        right: ["Each eye sees what falls into the other one's hole", "The two holes are in different parts of the view, so together the eyes leave no gap."],
        wrong: [[`${who} has no blind spot`, "Everyone has one in each eye, because the nerve fibers have to leave the eye somewhere.", "eye-is-camera"], ["The blind spot is much too small to find this way", "It's about ten times as wide as the full Moon. With one eye covered, a dot easily disappears in it.", "eye-is-camera"]],
        solution: ["In each eye there's a place where the cable of nerve fibers leaves, and there are no light cells there.", "That place is on the side toward the nose. Since the lens flips the picture, the right eye has its hole off to the right of the view, and the left eye has it off to the left.", "So when a dot falls into the hole of one eye, the other eye still sees it.", "It can only disappear if you cover one eye."],
        sense: "That's one reason nobody noticed the blind spot until the 1660s, even though everybody has two of them.",
        because: "Cover one eye and change nothing else, and the dot does disappear at the right distance.",
      };
    },
    (r) => {
      const place = r.pick(["A garden", "A summer meadow", "A market square with colored stalls", "A bed of tulips"]);
      return {
        question: `${place} is full of color during the day. Late at night, by faint starlight, you can still make out the shapes, but everything's gray. Why?`,
        right: ["Only the rods still work, and they're all alike", "To see color, the brain has to compare different kinds of cells. With only one kind, there's nothing to compare."],
        wrong: [["There aren't any colors in starlight", "Starlight has all the colors in it. If a camera collects it for long enough, you get a color picture.", "color-in-light"], ["Things lose their color in the cool of the night", "Shine a flashlight on them, and all the colors are there.", "everyday-reason"]],
        solution: ["Cones need a good amount of light, so in starlight they're silent.", "The rods still work, so you see light and dark, and that gives you the shapes.", "Color comes from comparing different kinds of cells. There are three kinds of cones, but only one kind of rod.", "One kind by itself can only report more light or less light, and that's shades of gray."],
        sense: "That's where the old saying comes from that all cats are gray at night.",
        because: "Turn up the light a little, and the colors come back one by one, though nothing else has changed.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} asks what's in your eye at the blind spot. What do you say?`,
        right: ["The nerve cable, which leaves no room for light cells", "All the wiring lies in front of the light cells, so it has to get out somewhere."],
        wrong: [["Light cells that have worn out or died over the years", "There never were any. Everybody is born with this hole, and it stays in the same place.", "everyday-reason"], ["The shadow of your nose, which always falls on that spot", "You can shine a light from any side you like, and the spot stays blind. It's a hole in the retina, not a shadow.", "everyday-reason"]],
        solution: ["In our eyes, the wiring lies in front of the cells that catch the light.", "About a million fibers have to get from there to the brain, so they go out through one hole.", "There's no room for light cells where they go through, so whatever lands there isn't seen."],
        sense: "An octopus has its wiring behind the light cells, so it doesn't need a hole and has no blind spot.",
        because: "A doctor looking into your eye can see the place. It's a pale disc, with the blood vessels spreading out from it.",
      };
    },
  ],
  2: [
    (r) => {
      const [d, D] = r.pick([[8, 30], [7, 26], [6, 22]] as const), k = r.pick([2, 3]);
      return {
        question: `You cover one eye and look at a cross. A dot ${d} cm to its side disappears when the page is ${D} cm away. Now the dot is ${d * k} cm from the cross. At what distance does it disappear?`,
        right: [`About ${D * k} cm`, "The hole always blocks the same direction. Farther out in that direction, everything gets larger by the same factor."],
        wrong: [[`About ${num(D / k)} cm`, "If you came closer, the dot would be much farther off to the side than the hole.", "upside-down", [`${D} / ${k} = ${num(D / k)} cm`]], [`At ${D} cm, as before`, "The hole has a fixed angle, not a fixed distance on the page.", "one-part-only"]],
        solution: ["The blind spot has a fixed place on the retina, so it always blocks the same direction, about 15° to the side of where you look.", `At ${D} cm, that direction hits the page ${d} cm from the cross.`, `To hit it ${k} times as far from the cross, the page has to be ${k} times as far away.`, `That's ${k} × ${D} = ${D * k} cm.`],
        sense: "Across a room, the hole is big enough to swallow somebody's head. They say a king of England used to make his guests' heads disappear that way.",
        because: "Draw a line from your eye to the cross and one to the dot. The triangle gets larger, but its angles stay the same.",
      };
    },
    (r) => {
      const eye = r.pick(["left", "right"] as const);
      return {
        question: `With your ${other(eye)} eye covered, the dot has to be to the ${eye} of the cross you're looking at to fall into the blind spot of your ${eye} eye. Now you cover the ${eye} eye instead. Where does the dot have to be?`,
        right: [`To the ${other(eye)} of the cross`, "Your two eyes are mirror images of each other. In both, the cable leaves on the side toward the nose."],
        wrong: [[`To the ${eye} of the cross, as before`, "Then both holes would be in the same part of the view, and even with two eyes you'd always have a gap there.", "one-part-only"], ["Right on the cross", "What you look at lands in the center, the sharpest place of all, and that's far from the hole.", "straight-is-best"]],
        solution: ["In each eye, the cable leaves a little toward the nose.", "The lens flips the picture, so in your view the hole is on the other side, toward the ear.", `That's to the ${eye} for the ${eye} eye, and to the ${other(eye)} for the ${other(eye)} eye.`],
        sense: "Try it. It only works when the dot is on the side of the open eye.",
        because: "With both eyes open, nobody ever finds a gap. That can only be true if the two holes are in different places.",
      };
    },
    (r) => {
      const [paper, line] = r.pick([["bright yellow", "blue"], ["white", "black"], ["light green", "red"], ["gray", "white"]] as const), lined = r.chance(0.5);
      return lined ? {
        question: `A thick ${line} line runs across a ${paper} page. With one eye covered, you let the middle of the line fall into your blind spot. What do you see?`,
        right: ["A line without a break", "The brain gets no report from the hole, so it just continues the line across it."],
        wrong: [["A line with a gap in the middle", "Some cell would have to report the gap, and there are no cells there to report anything.", "eye-is-camera"], ["A dark round hole in the line", "Dark means that cells are reporting very little light. Here nobody's reporting at all, and that isn't the same thing.", "eye-is-camera"]],
        solution: ["Light falls into the hole, but there are no cells to catch it, so the brain gets no message at all from there.", "No message isn't the same as a message that says \"dark\".", "All around, the cells report a line that goes into the hole on one side and comes out on the other.", "The brain makes its best guess and shows you a whole line."],
        sense: "Even if the line really does have a gap, you won't see it as long as it's in your blind spot.",
        because: "Whenever you cover one eye, there's a place like this in your view, and yet you've never seen a hole in the world.",
      } : {
        question: `There's a ${line} dot on a ${paper} page. You cover one eye and let the dot fall into your blind spot. What do you see there?`,
        right: [`${capital(paper)} paper`, "The brain fills the hole with whatever the cells around it report."],
        wrong: [["A black spot", "You see black when cells report no light. Here there are no cells, so nobody's reporting anything, not even black.", "eye-is-camera"], [`A paler, blurry ${line} dot`, `Nothing from the ${line} dot reaches the brain, because there's no cell there to catch it.`, "eye-is-camera"]],
        solution: ["The light from the dot falls where the cable leaves, and there are no light cells there.", `All around the hole the cells report ${paper}.`, `That's all the brain has to go on, so it continues the ${paper} across the hole.`],
        sense: "Nothing tells you that something is missing. That's why you need a trick to find it.",
        because: "The dot is gone, and still the page looks whole. So something must have been put in its place.",
      };
    },
    (r) => {
      const n = r.pick([8, 10, 12]), rods = r.pick([100, 120, 150]);
      return {
        question: `A flash puts ${n} photons on a patch of ${rods} rods. Suppose the brain notices a line only when it reports at least 5 hits at once. In one eye, all ${rods} rods share a line. In another, each rod has its own. Which eye notices the flash?`,
        right: ["Only the eye with the shared line", `Its line brings all ${n} hits together. In the other eye the hits are spread over many lines, with about one hit each.`],
        wrong: [["Only the eye with a line for each rod, because more lines report", "More lines do report, but each one is so weak that the brain ignores it.", "one-part-only"], ["Both, because they catch the same light", "They do catch the same light. But what matters is how much arrives on one line.", "eye-is-camera"]],
        solution: [`Both eyes catch ${n} photons.`, `On the shared line, all ${n} hits arrive together. That's more than 5, so the brain notices.`, `With separate lines, the ${n} photons hit ${n} rods or nearly as many. Each line reports 1 hit, or once in a while 2.`, "That's always below 5, so the flash goes unseen."],
        sense: "The price is that the shared line can't say which rod was hit. This eye sees faint light, but only as a big blur.",
        because: "Think of ten boxes with one small coin in each. No single box can buy anything, but put all ten coins in one box and it can buy a loaf of bread.",
      };
    },
    (r) => {
      const [who, mate] = r.some(PEOPLE, 2), what = r.pick(["a ship's lamp", "a campfire on the far shore", "the light of a mountain hut", "a flashlight on the opposite hill"]);
      return {
        question: `${who} is on night watch and catches a glimpse of ${what} from the corner of one eye, very faint. ${who} turns to look at it, and it's gone. ${mate} says there was nothing there. Who's probably right?`,
        right: [`${who}, because beside its center the eye notices fainter light`, "Turning to look at it put the faint light on the cones, and they can't see it."],
        wrong: [[`${mate}, because something real gets clearer when you look right at it`, "That's true during the day. For very faint light, the center is the worst part of the eye.", "straight-is-best"], ["Nobody can say, because lights that far away flicker", "Flickering has nothing to do with where you look. This light disappeared just when the eye turned.", "everyday-reason"]],
        solution: ["If you see something from the corner of your eye, its light fell far from the center, on the rods.", "Rods are very sensitive, and many of them share a line.", "Then the eye turned, and the light fell on the center, where there are no rods. For the cones it was too faint.", `So it disappeared. To test this, look a little to the side of that place, and the light should come back.`],
        sense: "Sailors learn to look a little above the horizon when they search it, not right at it.",
        because: "If it were imagined, it wouldn't matter which part of the eye you used. And anyone can see the same thing happen with a faint star.",
      };
    },
  ],
  3: [
    (r) => {
      const who = r.pick(PEOPLE), all = r.chance(0.5);
      return all ? {
        question: `A disease has destroyed the very center of the retina in both of ${who}'s eyes. The rest is healthy. What will be hardest for ${who}?`,
        right: ["Reading, and recognizing faces", "Both take fine detail, and only in the center does each cell have almost its own line."],
        wrong: [["Walking through a dark room", "That's a job for the rods, which are outside the center, and they're healthy.", "straight-is-best"], ["Noticing a car coming from the side", "The sides of the view are as good as before, and they're especially good at noticing movement.", "one-part-only"]],
        solution: ["The center is full of tightly packed cones, each with almost its own line. That's what gives you fine detail and good color.", "Outside the center there are rods and shared lines. They let you see faint light and what's off to the sides.", `${who} has lost the first and kept the second.`, "So everything that takes fine detail gets hard, like letters, faces, or threading a needle."],
        sense: "This is common in old age. People who have it can cross a room without help and still not be able to read a clock.",
        because: "You can feel it for yourself. Look at one word and try to read another one a hand's width away.",
      } : {
        question: `In ${who}'s eyes the rods are slowly dying, while the cones in the center are still fine. What does ${who} notice first?`,
        right: ["Trouble seeing at night", "Rods do the work in dim light. They're outside the center, so the sides of the view get worse too."],
        wrong: [["Trouble reading in good light", "That's done by the cones in the center, and they're still fine.", "one-part-only"], ["Trouble telling colors apart during the day", "Color comes from comparing the cones, and they still work.", "one-part-only"]],
        solution: ["Rods work in very dim light, and the very center doesn't have any.", "So without rods you miss faint light, and also much of what's off to the sides.", "In good light, the center still reads and sees colors as before."],
        sense: "Doctors call this night blindness. Later the view can get so narrow that it's like looking through a pipe.",
        because: "In daylight a healthy eye hardly uses its rods, so you mostly notice that they're gone when the light is weak.",
      };
    },
    (r) => {
      const place = r.pick(["along a country road", "through a small town", "on a wide straight road"]);
      return {
        question: `A driver with a patch over the left eye is looking straight ahead ${place}. For a moment, a cyclist on the right falls exactly into the blind spot. What would help the driver most?`,
        right: ["Moving the eye a little, again and again", "Then the hole keeps landing somewhere else. Nothing warns you about it, so you have to uncover that spot yourself."],
        wrong: [["Watching out for a dark spot on the right", "There's no dark spot. The brain fills the hole with road and hedges, and everything looks fine.", "eye-is-camera"], ["Looking straight ahead as hard as possible", "Then the hole stays where it is, and the cyclist stays in it.", "straight-is-best"]],
        solution: ["The right eye has its hole about 15° to the right of where it's looking. The left eye would cover it, but it has a patch on.", "The brain fills the hole in, so the driver sees an empty road and has no reason to doubt it.", "When the eye turns by a few degrees, the hole moves with it, and the cyclist appears.", "So the only safe thing to do is to keep the eye moving."],
        sense: "At 30 m the hole is about 3 m wide, which is enough to hide a cyclist.",
        because: "When you look for your own blind spot, the dot comes back as soon as you move your eye. On the road, the same movement brings back the cyclist.",
      };
    },
    (r) => {
      const [night, day, lost, needs] = r.pick([["an owl that hunts by starlight", "a hawk that hunts at noon from high up", "The hawk would lose the detail and miss the mouse.", "It needs detail, from far away."], ["a cat that hunts in the dark", "a small bird that picks seeds in the sun", "The bird would lose the detail and pick up as much sand as seed.", "It needs detail, to tell a seed from a grain of sand."]] as const);
      return {
        question: `You're designing two eyes of the same size, one for ${night} and one for ${day}. Both get the same number of nerve fibers. Light cells can share a line or have a private one. How do you wire them?`,
        right: ["Shared lines for the first and private ones for the second", "Many rods on one line make faint light count, and nearly private lines for the cones keep the detail. Each animal gets what it needs."],
        wrong: [["Private lines for both, because both need to see sharply", "By starlight, a private line would carry a photon only once in a while. The hunter would see nothing at all.", "straight-is-best"], ["Shared lines for both, because more cells catch more light", `In the sun there's plenty of light. ${lost}`, "one-part-only"]],
        solution: ["The first animal is short of light, so you want to bring the hits of many cells together on one line.", `The second one has plenty of light. ${needs}`, "For detail, neighboring dots need different lines.", "So share lines in the first eye and not in the second. No wiring is best for both."],
        sense: "Real animals are built like this, and your own eye does both, with private lines in the middle and shared ones around it.",
        because: "Photographers make the same trade. In the dark, they combine neighboring dots of the camera into one and get a brighter picture with less detail.",
      };
    },
    (r) => {
      const thing = r.pick(["a glowing cloud of gas", "the tail of a faint comet", "a distant galaxy"]);
      return {
        question: `Through a large telescope, ${thing} looks gray to you. After an hour, a camera on the same telescope shows it in color. Why?`,
        right: ["The light is too weak for your cones", "Only your rods can see it, and rods don't see color. The camera collects light for an hour, and then there's enough to compare."],
        wrong: [["The camera makes up the colors", "It compares red, green and blue light, just as your cones would if they got enough of it.", "color-in-light"], ["You should have looked straight at it to see the colors", "Then you'd see even less, because the center needs more light, not less.", "straight-is-best"]],
        solution: ["Something this faint is seen by the rods alone. There's only one kind of rod, so there's nothing to compare, and you see gray.", "Your eye can't save up light for longer than about a tenth of a second.", "The camera adds up the light of a whole hour, and that's enough for its red, green and blue dots.", "So the camera can compare, and its picture has color."],
        sense: "Many photos of space show colors that nobody has ever seen with their own eyes.",
        because: "In bright stars you can see color even without a telescope. Some look reddish and others bluish. So the color shows up as soon as there's enough light.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} says: "An octopus has the better eye. Its wiring is behind the light cells, so it must see much more sharply than we do." What's right about that, and what isn't?`,
        right: ["It has no blind spot, but it doesn't have to see more sharply", "The hole is there because our cable goes through the retina. Sharpness depends on how closely the cells are packed and how they're wired."],
        wrong: [["It has no blind spot, so it must see more sharply everywhere", "The blind spot is only one place. Everywhere else, it depends on how the cells are packed and how many share a line.", "one-part-only"], ["None of it is right, because every eye must have a blind spot", "Its cable leaves from behind, so it doesn't need a hole among the light cells.", "eye-is-camera"]],
        solution: ["We have a hole because our wiring is in front and has to go out through the layer of light cells.", "In the octopus the wiring is already behind them, so it doesn't need a hole.", "Sharpness is something else. It depends on how close together the cells are, and how many of them share a line.", "So the first part is right, but the second doesn't follow from it."],
        sense: "At the center of our own eyes the wiring is even pushed aside, so the light gets straight to the cones.",
        because: "Compare two places in your own eye. A little off center you can still read large letters, but far out you can't even count fingers. The wiring is in front in both places, so that can't be what makes the difference.",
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
        question: `You're looking at a point straight ahead. ${thing} to the ${side} of it. Which side of your brain gets the news first?`,
        right: [`The ${other(side)} side, from both eyes`, `Each side of the brain gets the opposite half of the view.`],
        wrong: [[`The ${side} side, from both eyes`, "The lens flips the picture, and that's why the opposite side gets it.", "forgot-flip"], [`The side that belongs to the ${side} eye`, "Neither side of the brain belongs to one eye. Both eyes see it, and both send it to the same side.", "one-eye-one-side"]],
        solution: [`Light from the ${side} goes through the pupil and lands on the ${other(side)} half of the retina, in both eyes.`, `The fibers from the ${other(side)} half of both retinas go to the ${other(side)} side of the brain.`, `So whatever is on your ${side} is handled first on the ${other(side)}.`],
        sense: "The rest of the body is crossed too. The left side of your brain moves your right hand.",
        because: `People with an injury at the back of the ${other(side)} side of the brain stop seeing things on the ${side}.`,
      };
    },
    (r) => {
      const [thing, where, back] = r.pick([["A candle stands", "on your left", "right half"], ["A cat sits", "on your left", "right half"], ["A candle stands", "on your right", "left half"], ["A friend sits", "on your right", "left half"], ["A lamp shines", "high above you", "lower half"], ["A cat sits", "down on the floor", "upper half"]] as const);
      const wrong = { "right half": "left half", "left half": "right half", "lower half": "upper half", "upper half": "lower half" }[back];
      return {
        question: `${thing} ${where} while you look straight ahead. Where does its picture land in your eyes?`,
        right: [`On the ${back} of the retina, in both eyes`, "All the rays cross in the pupil, so everything switches sides."],
        wrong: [[`On the ${wrong} of the retina, in both eyes`, "Light goes straight through the pupil, so it ends up on the opposite side from where it came.", "forgot-flip"], ["Only in the eye that's closer to it", "Both eyes are looking at the same view, and the light reaches both of them.", "one-eye-one-side"]],
        solution: ["Think of the pupil as a small hole, and draw a straight line from the thing through the hole.", `The line comes from ${where === "on your left" ? "the left" : where === "on your right" ? "the right" : where === "high above you" ? "above" : "below"}, so behind the hole it ends up on the other side.`, `So it lands on the ${back} of the retina, and that's true in both eyes.`],
        sense: "The picture inside a camera is upside down too. It doesn't matter, because it's always flipped the same way.",
        because: "Poke a hole in a card and let a candle shine through it onto a wall. If you move the candle one way, its picture moves the other way.",
      };
    },
    (r) => {
      const side = r.pick(SIDES), who = r.pick(PEOPLE), how = r.pick(["A stroke", "A fall", "A wound"]);
      return {
        question: `${how} has destroyed the part for seeing at the back of ${who}'s brain, on the ${side} side. What can ${who} no longer see?`,
        right: [`The ${other(side)} half of the view, with either eye`, `The ${side} side of the brain handles everything to the ${other(side)} of the point ${who} is looking at.`],
        wrong: [[`The ${side} half of the view, with either eye`, "The lens flips the picture, so it's the opposite half.", "forgot-flip"], [`Anything with the ${side} eye`, `The ${side} eye still sends half its fibers to the healthy side.`, "one-eye-one-side"], [`Anything with the ${other(side)} eye`, `Only half its fibers cross. The others still reach the healthy side.`, "one-eye-one-side"]],
        solution: [`The ${side} side of the brain gets the fibers from the ${side} half of both retinas.`, `The picture is flipped, so these halves see what's on the ${other(side)}.`, `That half of the view is gone, no matter which eye ${who} uses.`],
        sense: "People with this injury often bump into door frames on one side, or leave the food on one half of the plate.",
        because: "Neither eye is hurt, so neither eye can be blind. What's missing has to be the same for both.",
      };
    },
    (r) => {
      const side = r.pick(SIDES);
      return {
        question: `You cover your ${side} eye and look straight ahead with the other one. What does the ${side} side of your brain get now?`,
        right: [`The ${other(side)} half of the view, from the ${other(side)} eye alone`, "Each eye sends fibers to both sides, so neither side goes dark."],
        wrong: [["Nothing, because its eye is covered", "It doesn't have an eye of its own. Half the fibers from the open eye go to it.", "one-eye-one-side"], [`The ${side} half of the view, from the ${other(side)} eye`, "The picture is flipped in the open eye too, so it gets the opposite half.", "forgot-flip"]],
        solution: [`The ${other(side)} eye is open, and it sees both halves of the view.`, `In the middle of the head its fibers split up. Some go to the ${side} side of the brain and some to the ${other(side)}.`, `The ones that reach the ${side} side carry the ${other(side)} half of the view, as always.`],
        sense: "Try it. With one eye covered, you still see things to the left and to the right of the point you're looking at.",
        because: `If the ${side} side got nothing, half your view would go black as soon as you covered one eye, and it doesn't.`,
      };
    },
  ],
  2: [
    (r) => {
      const side = r.pick(SIDES), who = r.pick(PEOPLE);
      return {
        question: `In an accident, the cable of ${who}'s ${side} eye is cut right behind the eye, before the two cables meet. What does ${who} lose?`,
        right: [`All sight in the ${side} eye, and nothing in the other`, "Here all the fibers from one eye are still together. The sorting comes later."],
        wrong: [[`The ${other(side)} half of the view in both eyes`, "That would take an injury behind the place where the cables meet. In front of it, the halves haven't been sorted yet.", "one-part-only"], [`All sight in the ${other(side)} eye, because the wires cross`, `Its own cable isn't damaged anywhere on the way to the brain.`, "one-eye-one-side"]],
        solution: ["Follow the fibers from the eye. At first, all the fibers from one eye run together in one cable.", "They're only sorted by halves of the view where the two cables meet.", `The cut comes before that, so it takes away everything from the ${side} eye.`, `The ${other(side)} eye still reaches both sides of the brain.`],
        sense: `With the ${other(side)} eye alone, ${who} still sees both halves of the view. What's lost is most of the sense of depth.`,
        because: `Covering the ${side} eye does the same thing, because nothing at all comes through its cable.`,
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), same = r.chance(0.5), side = r.pick(SIDES), place = r.pick(["high up", "low down", "at eye level"]);
      return same ? {
        question: `${who} has a dark patch ${place} on the ${side}. It's there with the left eye alone and with the right eye alone, always in the same place in the view. Where's the damage?`,
        right: ["Behind the place where the two cables meet", "Only there do the fibers from both eyes run together for the same place in the view."],
        wrong: [["In both eyes, in the same place", "That's possible, but it would take two injuries that match exactly. One injury behind the crossing explains it all.", "one-part-only"], [`In the ${side} eye`, `Then the patch would disappear as soon as ${who} covers that eye.`, "one-eye-one-side"]],
        solution: ["Ask what's the same in both cases. It's the place in the view, not the eye.", "The reports from both eyes about one place in the view only come together behind the crossing.", `A single injury there cuts out this place for both eyes. It's on the ${other(side)} side of the head, opposite the patch.`],
        sense: "Doctors really do find the place of an injury this way, before anyone takes a scan.",
        because: "An injury in front of the crossing only touches fibers from one eye, so covering that eye would hide it.",
      } : {
        question: `${who} has a dark patch ${place} in the view. It's there when only the ${side} eye is open, and gone when only the ${other(side)} eye is open. Where's the damage?`,
        right: [`In the ${side} eye or in its cable, before the two cables meet`, "Only there are the fibers from this eye by themselves."],
        wrong: [[`At the back of the brain on the ${side} side`, "Behind the crossing, the fibers from both eyes run together. Then the patch would be there with either eye.", "one-eye-one-side"], [`At the back of the brain on the ${other(side)} side, because the wires cross`, "Only half the fibers cross, and an injury back there would show up with both eyes.", "one-eye-one-side"]],
        solution: ["Ask what the patch belongs to: one eye, or one place in the view?", `It goes away when the ${side} eye is covered, so it belongs to that eye.`, "The fibers from one eye are only by themselves up to the place where the cables meet.", "So the damage has to be in front of that place."],
        sense: "If you ever notice a dark patch, the first thing to do is cover one eye and then the other.",
        because: `The brain behind the crossing works fine, because the ${other(side)} eye sees that very place in the view.`,
      };
    },
    (r) => {
      const task = r.pick(["to thread a needle", "to pour tea into a small cup", "to catch a ball", "to touch the tips of two pencils together"]);
      return {
        question: `With one eye closed, it's much harder ${task}. How does the sorting of the fibers help when both eyes are open?`,
        right: ["Both views of a thing arrive at the same place in the brain, which compares them", "Your eyes are about 6 cm apart, so their views differ slightly. From that difference the brain works out how far away the thing is."],
        wrong: [["Each side of the brain looks through its own eye, and two judges are better than one", "Each side of the brain looks through both eyes, and that's exactly what lets it compare.", "one-eye-one-side"], ["Two eyes catch twice as much light, so everything is sharper", "They do catch more light. But even in bright light it's just as hard with one eye.", "everyday-reason"]],
        solution: ["Your eyes are about 6 cm apart, so they see something nearby from slightly different sides.", "To use the difference, the brain has to compare the two views place by place.", "The sorting brings the fibers for one place in the view, from both eyes, to one place in the brain.", "Cells there can compare them, and the larger the difference, the closer the thing is."],
        sense: "Hold up a finger and close one eye, then the other. The finger jumps against the wall, and it jumps farther when you bring it closer.",
        because: "If the fibers from the two eyes ended in different halves of the brain, it would be hard for any cell to compare the two views of the same thing.",
      };
    },
    (r) => {
      const [fly, jump] = r.pick([["above it", "down"], ["below it", "up"], ["in front of it", "backward"]] as const), animal = r.pick(["newt", "frog"]);
      return {
        question: `The eye of a ${animal} was cut loose, turned upside down and left to heal, and all its fibers have grown back. A fly sits ${fly}. What does the ${animal} do, even months later?`,
        right: [`It snaps ${jump}, away from the fly`, "Each fiber went back to its old place in the brain, and there it still means what it always did."],
        wrong: [[`It snaps ${jump} at first, but learns to do better after a few weeks`, "You might expect that, but it never learned. The fibers follow chemical marks, not experience.", "everyday-reason"], ["It snaps at the fly, because its brain turns the picture upright again", "Nobody in there is looking at a picture. A certain fiber reports, and the snap that belongs to it follows.", "eye-is-camera"]],
        solution: ["The eye is turned, so the fly now lands on the light cells that used to look in the opposite direction.", "Their fibers have grown back to their old places in the brain.", `So the brain is told about the opposite direction, and the ${animal} snaps ${jump}.`, "Chemical marks guide the fibers to their places. In these animals, using the eye doesn't correct that."],
        sense: "In animals like us, marks like these only lay out a rough map, and using the eyes then sharpens it.",
        because: "If the fibers had learned where to go, they would have connected in a new and useful way. The wrong snaps show that they didn't.",
      };
    },
  ],
  3: [
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `A growth presses on the place where the two eye cables cross, right in the middle. It cuts only the fibers that go over to the other side. What can't ${who} see anymore?`,
        right: ["The left half with the left eye, and the right half with the right eye", "The crossing fibers come from the half of each retina next to the nose, and that half looks outward."],
        wrong: [["The right half with the left eye, and the left half with the right eye", "Those halves of the view land on the outer halves of the retinas, and their fibers don't cross.", "forgot-flip"], ["Everything, with both eyes", "Only half the fibers from each eye cross. The others go past the growth.", "one-eye-one-side"], ["Nothing's missing, because each eye still has fibers to the brain", "Each eye still has half its fibers. But the other half was carrying something too, and that's gone.", "one-part-only"]],
        solution: ["The left half of both retinas goes to the left side of the brain. In the left eye that's the outer half, and it stays on its side. In the right eye it's the half next to the nose, and it has to cross.", "So the fibers that cross are always the ones from the half next to the nose.", "The picture is flipped, so the half next to the nose sees what's on the outside, toward the ear.", "The left eye loses its left half and the right eye its right half. What's left is the middle, as if you were looking down the street between two walls."],
        sense: "This is a well-known sign of a growth on the gland just below the crossing. People notice it because they bump into things on both sides.",
        because: "Check what still works. The fibers that don't cross bring the right half of the view from the left eye and the left half from the right eye. So the other two halves must be missing.",
      };
    },
    (r) => {
      const animal = r.pick(["pigeon", "rabbit", "fish"]);
      return {
        question: `A ${animal} has its eyes on the sides of its head. The left eye sees almost only what's on the left, and the right eye what's on the right. Its brain follows the same rule as ours: each side gets the opposite half of the world. What do the fibers from the two eyes do?`,
        right: ["Nearly all of them cross over", "The left eye sees the left half of the world, and that belongs to the right side of the brain."],
        wrong: [["Half of them cross over, as in us", "Each of our eyes sees both halves of the view, so its fibers have to be sorted. Here each eye sees only one half.", "one-part-only"], ["Hardly any of them cross over", "Then the left side of the brain would get the left half of the world, and the rule says the opposite.", "forgot-flip"]],
        solution: ["Start with the rule: the right side of the brain gets the left half of the world.", "In this animal, almost only the left eye sees that half.", "So the fibers from the left eye have to go to the right side of the brain, and those from the right eye to the left.", "That means nearly all of them cross. In us only half do, because both our eyes look forward at the same view."],
        sense: "In real animals, the more the views of the two eyes overlap, the smaller the part of the fibers that crosses.",
        because: "Imagine moving the eyes to the front. Their views start to overlap, and for the part that both can see, some fibers have to stop crossing.",
      };
    },
    (r) => {
      const side = r.pick(SIDES), up = r.chance(0.5), gone = `${up ? "Upper" : "Lower"} ${other(side)}`;
      return {
        question: `The ${side} side of the brain gets the fibers from the ${side} half of both retinas. An injury hits only the ones from the ${up ? "lower" : "upper"} half of these. In which quarter of the view does the person see nothing?`,
        right: [`${gone}, with either eye`, "The eye flips both directions, up with down and left with right."],
        wrong: [[`${up ? "Lower" : "Upper"} ${other(side)}, with either eye`, "You switched left and right, but the picture is upside down too.", "forgot-flip"], [`${up ? "Upper" : "Lower"} ${side}, with either eye`, "You switched up and down, but left and right are switched too.", "forgot-flip"], [`${up ? "Upper" : "Lower"} half, with the ${side} eye only`, "Behind the crossing, the fibers from both eyes run together, so both eyes are affected in the same way.", "one-eye-one-side"]],
        solution: [`The light cells that are cut off are in the ${up ? "lower" : "upper"} ${side} quarter of each retina.`, "All the rays cross in the pupil, so each quarter sees the opposite quarter of the view.", `The opposite of ${up ? "lower" : "upper"} ${side} is ${up ? "upper" : "lower"} ${other(side)}.`, "The fibers from both eyes are cut, so it doesn't matter which eye is open."],
        sense: "People really do lose a quarter of the view like this, and it tells the doctor quite precisely where to look.",
        because: `Put a lamp in the ${up ? "upper" : "lower"} ${other(side)} corner of the view and draw a line from it through the pupil. It ends in the ${up ? "lower" : "upper"} ${side} quarter.`,
      };
    },
    (r) => {
      const side = r.pick(["left", "right"] as const), word = r.pick(["KEY", "RING", "CUP", "BOOK", "TREE"]);
      return side === "left" ? {
        question: `In most people the left side of the brain does the talking. In a few patients, the bridge between the two sides was cut to stop seizures. One of them looks at a point, and for a moment the word ${word} appears to the left of it. You ask: "What did you see?" What do you hear?`,
        right: ["\"Nothing\", though the left hand may pick out the right thing", "The word went to the right side of the brain. That side knows the answer, but it can't speak."],
        wrong: [[`"${word.toLowerCase()}", because both eyes saw it`, "Both eyes did see it. But it was on the left, so both sent it to the right side only.", "one-eye-one-side"], [`"${word.toLowerCase()}", because what is on the left goes to the left side`, "It's the other way around. The left half of the view goes to the right side.", "forgot-flip"]],
        solution: ["The word is to the left of the point, so it goes to the right side of the brain, from both eyes.", "In a healthy person it's passed over the bridge to the left side, and that side says it.", "Here the bridge is cut. The left side has seen nothing, and that's what it tells you.", "The right side moves the left hand, and that hand can point to the right thing."],
        sense: "Roger Sperry, the man with the newts and frogs, did these tests too, and they won him a Nobel Prize.",
        because: `Show the same word to the right of the point, and the patient reads it out right away. Only the half of the view has changed.`,
      } : {
        question: `In most people the left side of the brain does the talking. In a few patients, the bridge between the two sides was cut to stop seizures. One of them looks at a point with the left eye covered, and for a moment the word ${word} appears to the right of it. Can the patient read it out?`,
        right: ["Yes, the left side of the brain gets the right half of the view", "And each eye by itself reaches both sides, so the open eye is enough."],
        wrong: [["No, because the right eye belongs to the right side of the brain", "Neither side has an eye of its own. The right eye sends fibers to both.", "one-eye-one-side"], ["No, because whatever is on the right goes to the right side", "The lens flips the picture, so the right half of the view goes to the left side.", "forgot-flip"]],
        solution: ["The word is in the right half of the view, so it belongs to the left side of the brain.", "Only the right eye is open, and half its fibers cross over to the left side.", "Those are the ones that carry the right half of the view.", "So the side that speaks gets the word, and it doesn't even need the bridge."],
        sense: "For this question it doesn't matter whether you cover an eye. Only the side of the view counts.",
        because: "To the left of the point, the word would go to the silent right side with either eye, and the patient would say \"nothing\".",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), side = r.pick(SIDES);
      return {
        question: `After a stroke at the back of the ${side} side of the brain, ${who} finds that reading English has become ${side === "left" ? "very slow, because the eyes no longer know where to go next" : "hard, because it takes a long time to find the start of each new line"}. Why?`,
        right: [side === "left" ? "The words still to come are on the right, and that half of the view is gone" : "The start of the line is on the left, and that half of the view is gone", `An injury on the ${side} takes away the ${other(side)} half, for both eyes.`],
        wrong: [[side === "left" ? "The words already read are on the left, and that half of the view is gone" : "The end of the line is on the right, and that half of the view is gone", `An injury on the ${side} takes away the ${other(side)} half of the view, not the ${side} half.`, "forgot-flip"], [`The ${side} eye sees nothing, so ${who} reads with one eye`, "Neither eye is blind. And reading with one eye is no trouble. Try it.", "one-eye-one-side"]],
        solution: [`The ${side} side of the brain has the ${other(side)} half of the view. So everything to the ${other(side)} of the point ${who} is looking at is missing.`, "English runs from left to right.", side === "left" ? "While you read one word, you already see the next one coming on the right, and it guides your eyes." : "At the end of a line, your eyes have to jump far to the left, to a place they can already see.", `${who} no longer has this guide.`],
        sense: side === "left" ? "For someone reading Arabic or Hebrew, from right to left, the same injury would do less harm." : "A strip of red paper along the left edge of the page helps. You keep looking until you see the red.",
        because: `Use a card to cover the page to the ${other(side)} of the word you're reading, and move it along as you read. You'll notice the same trouble.`,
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
        [`A flash puts ${n} photons on a patch of rods. How many different pairs of photons can you make?`, "photon", "Photon 1 with photon 2 is the same pair as photon 2 with photon 1.", "No photon makes a pair with itself.", "pairs"],
        [`${n} people meet, and everyone shakes hands with everyone else once. How many handshakes are there?`, "person", `When ${who} shakes somebody's hand, that person also shakes ${who}'s.`, "Nobody shakes their own hand.", "handshakes"],
        [`${n} raindrops fall on a tiled floor. In how many ways can you pick two of them?`, "drop", "Picking drop 1 and drop 2 is the same as picking drop 2 and drop 1.", "No drop makes a pair with itself.", "ways"],
        [`${n} teams play a tournament, and each team plays every other team once. How many games are there?`, "team", "A against B is the same game as B against A.", "No team plays against itself.", "games"],
      ] as const);
      return {
        question: story,
        right: { value: P, why: `Each ${one} goes with ${n - 1} others, and ${n} × ${n - 1} = ${num(n * (n - 1))}. That counts every pair twice, so it's ${P}.` },
        wrong: [
          { value: n * (n - 1), why: `This counts every pair twice. ${again}`, mistake: "stopped-early", work: [`${n} × ${n - 1} = ${num(n * (n - 1))}`] },
          { value: n / 2, why: `That's how many couples you get if you can use each ${one} only once. Here each one is paired with all the others.`, mistake: "photons-not-pairs", work: [`${n} / 2 = ${num(n / 2)}`] },
          { value: (n * n) / 2, why: `${self} So each one has ${n - 1} partners, not ${n}.`, mistake: "one-part-only", work: [`${n} × ${n} / 2 = ${num((n * n) / 2)}`] },
        ],
        typed: { unit, hint: `How many partners does the first ${one} have? And did you count each pair only once?` },
        solution: [`Take one ${one}. It can be paired with ${n - 1} others.`, `For all ${n}, that makes ${n} × ${n - 1} = ${num(n * (n - 1))}. ${again}`, `So we've counted every pair twice, and there are ${num(n * (n - 1))} / 2 = ${P}.`],
        sense: `You can check it by counting another way. The first has ${n - 1} partners, the next has ${n - 2} new ones, and so on down to 1.`,
        proof: () => { let count = 0; for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) count++; return count; },
      };
    }
    if (kind === 2) {
      const n = r.int(6, 12), P = pairs(n), R = r.pick([200, 300, 400, 500, 600, 800, 1000]), F = r.pick([100, 1000]), value = (F * P) / R;
      return {
        question: `${n} photons land at random on ${num(R)} rods. They make ${P} pairs, and each pair has 1 chance in ${num(R)} to share a rod. On average, how many of these meetings are there in ${num(F)} flashes?`,
        right: { value, why: `On average, one flash has ${P} × 1/${num(R)} = ${num(P / R)} meetings, and ${num(F)} flashes have ${num(F)} times as many.` },
        wrong: [
          { value: (F * n) / R, why: `You used the ${n} photons. But it takes two to meet, and there are ${P} pairs.`, mistake: "photons-not-pairs", work: [`${n} / ${num(R)} × ${num(F)} = ${num((F * n) / R)}`] },
          { value: P / R, why: `That's the average for a single flash. The question is about ${num(F)} of them.`, mistake: "stopped-early", work: [`${P} / ${num(R)} = ${num(P / R)}`] },
          { value: (F * R) / P, why: "You divided the wrong way around. More rods should make meetings rarer.", mistake: "upside-down", work: [`${num(R)} / ${P} = ${num(R / P)}`, `${num(R / P)} × ${num(F)} = ${num((F * R) / P)}`] },
        ],
        typed: { unit: "meetings", hint: "Every pair has its own small chance. Add up the chances of all the pairs, and then of all the flashes." },
        solution: [`Take one pair. Wherever the first photon lands, the second has 1 chance in ${num(R)} to hit the same rod.`, `A flash has ${P} pairs, so that's ${P} / ${num(R)} = ${num(P / R)} meetings on average.`, `In ${num(F)} flashes that makes ${num(F)} × ${num(P / R)} = ${num(value)}.`],
        sense: "But people see flashes like these more than half the time. If each rod needed two photons, they'd see them only this rarely.",
        proof: () => F * meetings(n, R, 2),
      };
    }
    const E = r.pick([50, 60, 80, 90, 100, 120, 150]), per = r.pick([5, 10, 12.5, 15, 20]), value = (E * per) / 100, rest = E - value;
    if (!Number.isInteger(value)) return null;
    const lost = r.pick(["The rest are reflected, absorbed along the way, or slip between the rods", "The others are lost in the lens, in the jelly of the eye, or between the rods"]), missed = r.chance(0.3);
    return {
      question: `A weak flash sends ${E} photons to the eye, but rods catch only ${num(per)}% of them. ${lost}. How many are ${missed ? "not caught" : "caught"}?`,
      right: { value: missed ? rest : value, why: missed ? `${num(per)}% of ${E} is ${value}, so ${E} − ${value} = ${rest} are lost.` : `${num(per)}% of ${E} is ${E} × ${num(per / 100)} = ${value}.` },
      wrong: [
        { value: missed ? value : rest, why: missed ? "That's how many are caught, but the question asks about the others." : "That's how many are lost, but the question asks about the ones that are caught.", mistake: "stopped-early", work: [missed ? `${E} × ${num(per / 100)} = ${value}` : `${E} − ${value} = ${rest}`] },
        { value: E / per, why: `${num(per)}% means ${num(per)} out of a hundred, so you multiply by ${num(per / 100)}. You divided by ${num(per)}.`, mistake: "upside-down", work: [`${E} / ${num(per)} = ${num(E / per)}`] },
        { value: E * per, why: "You lost the percent sign. One percent is one part in a hundred.", mistake: "lost-unit", work: [`${E} × ${num(per)} = ${num(E * per)}`] },
      ],
      typed: { unit: "photons", hint: `Out of every hundred, ${num(per)} are caught.` },
      solution: [`${num(per)}% means ${num(per)} out of a hundred, so the fraction is ${num(per / 100)}.`, `${E} × ${num(per / 100)} = ${value} photons are caught.`, ...(missed ? [`The others are lost, and that's ${E} − ${value} = ${rest}.`] : [])],
      sense: "In the real experiment, about 100 photons reached the eye and only about 10 were caught.",
      proof: () => { let caught = 0, left = 0; for (let i = 0; i < E * 1000; i++) if ((i % 1000) < per * 10) caught++; else left++; return (missed ? left : caught) / 1000; },
    };
  }
  if (level === 2) {
    const kind = r.int(1, 3);
    if (kind === 1) {
      const [n, R, story, what, place] = r.pick([
        [r.int(5, 14), r.pick([300, 400, 500, 600, 800]), "photons are caught in a patch of", "photons", "rods"], [r.int(8, 20), r.pick([1000, 1200, 1500, 2000]), "raindrops fall on a floor of", "drops", "tiles"],
        [r.int(6, 14), r.pick([400, 500, 900]), "seeds blow at random into a field of", "seeds", "holes"], [r.int(5, 12), r.pick([250, 500, 750]), "letters are sorted at random into a wall of", "letters", "boxes"],
      ] as const), P = pairs(n), F = r.pick([100, 1000]), value = (F * P) / R, times = place === "rods" ? "flashes" : "times";
      if (value < 0.5) return null;
      return {
        question: `${n} ${story} ${num(R)} ${place}. On average, how often do two of them share one of the ${place} ${times === "flashes" ? `in ${num(F)} flashes` : `if this happens ${num(F)} times`}? Count every pair that shares.`,
        right: { value, why: `${n} ${what} make ${n} × ${n - 1} / 2 = ${P} pairs. Each has 1 chance in ${num(R)}, and there are ${num(F)} tries.` },
        wrong: [
          { value: (F * n) / R, why: `You counted the ${what}, not the pairs. It takes two to share.`, mistake: "photons-not-pairs", work: [`${n} / ${num(R)} × ${num(F)} = ${num((F * n) / R)}`] },
          { value: 2 * value, why: `You counted every pair twice, once from each of its two ${what}.`, mistake: "stopped-early", work: [`${n} × ${n - 1} = ${num(n * (n - 1))}`, `${num(n * (n - 1))} / ${num(R)} × ${num(F)} = ${num(2 * value)}`] },
          { value: (F * P) / R ** 2, why: `You asked for one particular place. But any of the ${num(R)} ${place} will do, so the first can land wherever it likes.`, mistake: "one-part-only", work: [`1/${num(R)} × 1/${num(R)} for each pair`, `${P} × ${num(F)} / ${below(R * R)} = ${num((F * P) / R ** 2)}`] },
          { value: P / R, why: `That's the average for one try. The question is about ${num(F)} of them.`, mistake: "stopped-early", work: [`${P} / ${num(R)} = ${num(P / R)}`] },
        ],
        typed: { unit: "times", hint: `How many pairs do ${n} ${what} make? What's the chance for one pair?` },
        solution: [`Count the pairs first. Each of the ${n} goes with ${n - 1} others, and that counts every pair twice, so there are ${n} × ${n - 1} / 2 = ${P}.`, `Now take one pair. The first can land anywhere, and the second has 1 chance in ${num(R)} to land in the same place.`, `So on average, one try has ${P} / ${num(R)} = ${num(P / R)} pairs that share.`, `In ${num(F)} tries that makes ${num(value)}.`],
        sense: `${n} is tiny compared with ${num(R)}, but sharing is ${num((n - 1) / 2)} times as common as ${n}/${num(R)} would make you think.`,
        proof: () => F * meetings(n, R, 2),
      };
    }
    if (kind === 2) {
      const R = r.pick([200, 300, 400, 500, 800, 1000]), T = r.pick([120, 150, 160, 200]), t = r.pick([0.1, 0.2, 0.25, 0.5]), value = (R * t) / T;
      return {
        question: `Even in complete darkness, a rod fires by itself now and then, just from heat. Say each rod does this once every ${T} seconds on average. How many false signals come from a patch of ${num(R)} rods in ${num(t)} seconds?`,
        right: { value, why: `The patch gives ${num(R)}/${T} = ${num(R / T)} false signals a second, and ${num(t)} times that in ${num(t)} seconds.` },
        wrong: [
          { value: R / T, why: `That's how many come in one second. The question asks about ${num(t)} seconds.`, mistake: "stopped-early", work: [`${num(R)} / ${T} = ${num(R / T)}`] },
          { value: t / T, why: `That's for a single rod, and there are ${num(R)} of them.`, mistake: "one-part-only", work: [`${num(t)} / ${T} = ${num(t / T)}`] },
          { value: (T * t) / R, why: "You divided the wrong way around. More rods should give more false signals.", mistake: "upside-down", work: [`${T} / ${num(R)} × ${num(t)} = ${num((T * t) / R)}`] },
          { value: R * t, why: `You let each rod fire once a second. It only does that once every ${T} seconds.`, mistake: "one-part-only", work: [`${num(R)} × ${num(t)} = ${num(R * t)}`] },
        ],
        typed: { unit: "signals", hint: "How many signals does the whole patch give in one second?" },
        solution: [`One rod fires once every ${T} seconds. So in one second it fires 1/${T} times on average.`, `${num(R)} rods together give ${num(R)}/${T} = ${num(R / T)} signals a second.`, `In ${num(t)} seconds that makes ${num(R / T)} × ${num(t)} = ${num(value)}.`],
        sense: "So one signal from a patch like this proves nothing. That's why the brain usually waits until several rods agree.",
        proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) sum += (R * t) / 1000 / T; return sum; },
      };
    }
    const n = r.int(6, 14), P = pairs(n), in100 = r.pick([1, 2, 2.5, 3, 4, 5]), R = (P * 100) / in100;
    if (!Number.isInteger(R)) return null;
    return {
      question: `A flash puts ${n} photons on a patch of rods. On average, two of them share a rod in only ${in100} of 100 flashes. About how many rods are in the patch?`,
      right: { value: R, why: `There are ${n} × ${n - 1} / 2 = ${P} pairs. ${P}/R has to be ${num(in100 / 100)}, so R = ${P}/${num(in100 / 100)} = ${num(R)}.` },
      wrong: [
        { value: (n * 100) / in100, why: `You used the ${n} photons. But it takes two to share, and there are ${P} pairs.`, mistake: "photons-not-pairs", work: [`${n} / ${num(in100 / 100)} = ${num((n * 100) / in100)}`] },
        { value: 2 * R, why: "You counted every pair twice.", mistake: "stopped-early", work: [`${n} × ${n - 1} = ${num(n * (n - 1))}`, `${num(n * (n - 1))} / ${num(in100 / 100)} = ${num(2 * R)}`] },
        { value: (P * in100) / 100, why: "You multiplied. But the rarer the sharing is, the more rods there must be.", mistake: "upside-down", work: [`${P} × ${num(in100 / 100)} = ${num((P * in100) / 100)}`] },
        { value: P / in100, why: `${in100} of 100 flashes is a fraction of ${num(in100 / 100)}, not ${in100}.`, mistake: "lost-unit", work: [`${P} / ${in100} = ${num(P / in100)}`] },
      ],
      typed: { unit: "rods", hint: "For one flash, you divide the pairs by the rods. Write that down and turn it around." },
      solution: [`${n} photons make ${n} × ${n - 1} / 2 = ${P} pairs.`, `Each pair has 1 chance in R to share a rod, so one flash has ${P}/R meetings on average.`, `That has to be ${in100} in 100, or ${num(in100 / 100)}.`, `So R = ${P} / ${num(in100 / 100)} = ${num(R)} rods.`],
      sense: "This is a way to count things you can't see: look at how often two hits land together.",
      proof: () => solve((rods) => -(meetings(n, rods, 2) - in100 / 100), 5, 1e6),
    };
  }
  const kind = r.int(1, 3), R = r.pick([300, 400, 500, 600, 800]);
  if (kind === 1) {
    const k = r.pick([8, 10, 12, 15]), n = r.int(5, 12), E = n * k, P = pairs(n), F = r.pick([100, 1000]), value = (F * P) / R;
    return {
      question: `Flashes of ${E} photons each reach an eye. One photon in ${k} is caught, always in the same patch of ${R} rods. Suppose a rod responded only when it caught two at once. On average, how many times would that happen in ${num(F)} flashes?`,
      right: { value, why: `${E}/${k} = ${n} photons are caught. They make ${P} pairs, and ${P}/${R} × ${num(F)} = ${num(value)}.` },
      wrong: [
        { value: (F * n) / R, why: `You compared the ${n} caught photons with the ${R} rods. But it takes two to meet, so count the ${P} pairs.`, mistake: "photons-not-pairs", work: [`${E} / ${k} = ${n}`, `${n} / ${R} × ${num(F)} = ${num((F * n) / R)}`] },
        { value: (F * pairs(E)) / R, why: `You used all ${E} photons, but only one in ${k} is caught by a rod at all.`, mistake: "one-part-only", work: [`${E} × ${E - 1} / 2 = ${num(pairs(E))}`, `${num(pairs(E))} / ${R} × ${num(F)} = ${num((F * pairs(E)) / R)}`] },
        { value: (F * pairs(E)) / k / R, why: `It isn't one pair in ${k} that counts, but one in ${k * k}, because both photons have to be caught.`, mistake: "one-part-only", work: [`${num(pairs(E))} pairs / ${k} = ${num(pairs(E) / k)}`, `${num(pairs(E) / k)} / ${R} × ${num(F)} = ${num((F * pairs(E)) / k / R)}`] },
        { value: 2 * value, why: "You counted every pair twice.", mistake: "stopped-early", work: [`${n} × ${n - 1} = ${num(n * (n - 1))}`, `${num(n * (n - 1))} / ${R} × ${num(F)} = ${num(2 * value)}`] },
      ],
      typed: { unit: "times", hint: "First find how many photons are caught, and then count the pairs among those." },
      solution: [`In each flash, ${E} / ${k} = ${n} photons are caught.`, `They make ${n} × ${n - 1} / 2 = ${P} pairs.`, `Each pair has 1 chance in ${R} to hit the same rod, so a flash has ${P} / ${R} = ${num(P / R)} meetings.`, `In ${num(F)} flashes that makes ${num(value)}.`],
      sense: "But people see flashes like these more than half the time, so one photon must be enough for a rod.",
      proof: () => F * meetings(n, R, 2),
    };
  }
  if (kind === 2) {
    const n = r.int(6, 14), [each, hue] = r.pick([[4, "blue-green"], [3.5, "yellow-green"]] as const), k = r.pick([5, 8, 10, 12]), E = n * k, joules = E * each, P = pairs(n), value = (1000 * P) / R;
    const [front, power] = joules >= 1000 ? [joules / 1000, "10⁻¹⁶"] : joules >= 100 ? [joules / 100, "10⁻¹⁷"] : [joules / 10, "10⁻¹⁸"];
    return {
      question: `One photon of ${hue} light carries ${num(each)} × 10⁻¹⁹ joules. A flash brings ${num(front)} × ${power} joules to the eye, and one photon in ${k} is caught in a patch of ${R} rods. On average, how often do two photons share a rod in 1,000 of these flashes?`,
      right: { value, why: `The flash has ${num(front)} × ${power} / (${num(each)} × 10⁻¹⁹) = ${E} photons, and ${n} of them are caught. They make ${P} pairs, and 1,000 × ${P}/${R} = ${num(value)}.` },
      wrong: [
        { value: (1000 * n) / R, why: `You counted the ${n} caught photons. But it takes two to share, so it's the ${P} pairs that count.`, mistake: "photons-not-pairs", work: [`${E} / ${k} = ${n}`, `1,000 × ${n} / ${R} = ${num((1000 * n) / R)}`] },
        { value: (1000 * pairs(E)) / R, why: `Those are the pairs among all ${E} photons, but only one photon in ${k} is caught.`, mistake: "one-part-only", work: [`${E} × ${E - 1} / 2 = ${num(pairs(E))}`, `1,000 × ${num(pairs(E))} / ${R} = ${num((1000 * pairs(E)) / R)}`] },
        { value: 2 * value, why: "You counted every pair twice.", mistake: "stopped-early", work: [`${n} × ${n - 1} = ${num(n * (n - 1))}`, `1,000 × ${num(n * (n - 1))} / ${R} = ${num(2 * value)}`] },
        { value: P / R, why: "That's the average for one flash, but the question asks about 1,000.", mistake: "stopped-early", work: [`${P} / ${R} = ${num(P / R)}`] },
      ],
      typed: { unit: "times", hint: "Go step by step: from energy to photons, from photons to the caught ones, and from those to pairs." },
      solution: [`Divide the energy of the flash by the energy of one photon: ${num(front)} × ${power} / (${num(each)} × 10⁻¹⁹) = ${E} photons.`, `Of those, ${E} / ${k} = ${n} are caught.`, `They make ${n} × ${n - 1} / 2 = ${P} pairs.`, `Each pair has 1 chance in ${R}, so 1,000 flashes give 1,000 × ${P} / ${R} = ${num(value)}.`],
      sense: "A flying mosquito has billions of times as much energy as this whole flash, and still you can see the flash.",
      proof: () => 1000 * meetings(Math.round((joules * 1e-19) / (each * 1e-19) / k), R, 2),
    };
  }
  const n = r.int(8, 16), small = r.pick([100, 120, 150, 200, 250, 300]), triples = (n * (n - 1) * (n - 2)) / 6, value = (1e4 * triples) / small ** 2;
  if (value < 2) return null;
  return {
    question: `Suppose a rod responded only after catching three photons at once. ${n} photons land at random on ${small} rods. On average, how often would three of them meet in one rod in 10,000 flashes?`,
    right: { value, why: `There are ${n} × ${n - 1} × ${n - 2} / 6 = ${num(triples)} ways to pick three. The second and the third each have to hit the first one's rod, so the chance is 1/${small} × 1/${small}.` },
    wrong: [
      { value: (1e4 * triples) / small, why: `Two photons have to follow the first one, and each has only 1 chance in ${small}. You counted just one of these chances.`, mistake: "one-part-only", work: [`${num(triples)} / ${small} × 10,000 = ${num((1e4 * triples) / small)}`] },
      { value: (1e4 * pairs(n)) / small, why: "That's how often two of them meet, but here it takes three.", mistake: "one-part-only", work: [`${n} × ${n - 1} / 2 = ${pairs(n)}`, `${pairs(n)} / ${small} × 10,000 = ${num((1e4 * pairs(n)) / small)}`] },
      { value: 6 * value, why: "You counted every group of three six times, once for each order.", mistake: "stopped-early", work: [`${n} × ${n - 1} × ${n - 2} = ${num(n * (n - 1) * (n - 2))}`, `${num(n * (n - 1) * (n - 2))} × 10,000 / ${below(small ** 2)} = ${num(6 * value)}`] },
      { value: (1e4 * n) / small, why: "You compared the photons with the rods, but here it's groups of three that count.", mistake: "photons-not-pairs", work: [`${n} / ${small} × 10,000 = ${num((1e4 * n) / small)}`] },
    ],
    typed: { unit: "times", hint: "Do the same as with pairs. How many groups of three are there, and what's the chance that the second and the third follow the first?" },
    solution: [`There are ${n} ways to pick the first, ${n - 1} for the second and ${n - 2} for the third. Each group comes up in 6 orders, so there are ${num(n * (n - 1) * (n - 2))} / 6 = ${num(triples)} groups.`, `The first photon can land anywhere. The second has 1 chance in ${small} to hit the same rod, and so does the third.`, `So one flash has ${num(triples)} / (${small} × ${small}) = ${num(triples / small ** 2)} such meetings on average.`, `10,000 flashes have ${num(value)}.`],
    sense: `Two meet in one rod ${num((pairs(n) / small) / (triples / small ** 2), 2)} times as often. The more photons a rod asked for, the more rarely it would respond.`,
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
        question: `${name} has ball-shaped eyes with a radius of ${num(R)} mm. What's the best width of the tubes for ${color} light with a wavelength of ${num(wave)} millionths of a meter? Answer in millionths of a meter.`,
        right: { value: d, why: `d² = λ r = ${num(wave)} × ${num(micro)} = ${num(wave * micro)}, and the square root of that is ${num(d)}.` },
        wrong: [
          { value: wave * micro, why: "That's the square of the width. You still have to take the root.", mistake: "stopped-early", work: [`${num(wave)} × ${num(micro)} = ${num(wave * micro)}`] },
          { value: Math.sqrt(wave * R), why: `You put in the radius as ${num(R)}. In millionths of a meter it's ${num(micro)}.`, mistake: "lost-unit", work: [`√(${num(wave)} × ${num(R)}) = ${num(Math.sqrt(wave * R))}`] },
          { value: Math.sqrt(micro / wave), why: "You divided. But longer waves spread more, so they need wider tubes, not narrower ones.", mistake: "upside-down", work: [`√(${num(micro)} / ${num(wave)}) = ${num(Math.sqrt(micro / wave))}`] },
        ],
        typed: { unit: "millionths", hint: "d² = λ r, with both lengths in millionths of a meter. 1 mm is 1,000 of them." },
        solution: [`Put both lengths in millionths of a meter: r = ${num(R)} mm = ${num(micro)}.`, `At the best width the two blurs are equal, so d/r = λ/d, and that gives d² = λ r.`, `d² = ${num(wave)} × ${num(micro)} = ${num(wave * micro)}.`, `d = √${num(wave * micro)} = ${num(d)} millionths of a meter.`],
        sense: `That's ${num(d / wave, 2)} waves side by side. In real insects the tubes are about 10 to 50 millionths wide, thinner than most hairs.`,
        proof: () => bestWidth((w) => w / micro + wave / w, 0.1, micro),
      };
    }
    const d = r.pick([10, 12, 15, 20, 25, 30, 35]), spread = kind === 3, value = (spread ? wave / d : d / micro) * DEGREE;
    return {
      question: spread
        ? `${capital(color)} light with a wavelength of ${num(wave)} millionths of a meter enters a tube ${d} millionths of a meter wide. By about what angle does it spread, in degrees? One radian is 57.3°.`
        : `${name} has an eye with a radius of ${num(R)} mm and tubes ${d} millionths of a meter wide. By what angle do the directions of two neighboring tubes differ, in degrees? One radian is 57.3°.`,
      right: { value, why: spread ? `λ/d = ${num(wave)}/${d} = ${num(wave / d)} radians, and times 57.3 that's ${num(value)}°.` : `d/r = ${d}/${num(micro)} = ${num(d / micro)} radians, and times 57.3 that's ${num(value)}°.` },
      wrong: [
        { value: value / DEGREE, why: "That's the angle in radians, but the question asks for degrees.", mistake: "lost-unit", work: [spread ? `${num(wave)} / ${d} = ${num(wave / d)}` : `${d} / ${num(micro)} = ${num(d / micro)}`] },
        { value: spread ? d / wave : micro / d, why: spread ? "You divided the wrong way around. A narrower tube should spread the light more." : "You divided the wrong way around. In a larger eye, neighboring tubes point in nearly the same direction.", mistake: "upside-down", work: [spread ? `${d} / ${num(wave)} = ${num(d / wave)}` : `${num(micro)} / ${d} = ${num(micro / d)}`] },
        ...(spread ? [] : [{ value: (d / R) * DEGREE, why: `You put in the radius as ${num(R)}. In millionths of a meter it's ${num(micro)}.`, mistake: "lost-unit", work: [`${d} / ${num(R)} × 57.3 = ${num((d / R) * DEGREE)}`] }]),
      ],
      typed: { unit: "°", hint: spread ? "The angle is about λ/d, in radians." : "Think of the tubes standing side by side on a circle of radius r. The angle is d/r, in radians." },
      solution: spread
        ? [`A wave going through an opening of width d spreads by about λ/d.`, `Both lengths are in millionths of a meter, so that's ${num(wave)} / ${d} = ${num(wave / d)} radians.`, `In degrees: ${num(wave / d)} × 57.3 = ${num(value)}°.`]
        : [`The tubes stand side by side on a ball. From one to the next you move ${d} millionths of a meter along the surface.`, `The angle is that step divided by the radius: ${d} / ${num(micro)} = ${num(d / micro)} radians.`, `In degrees: ${num(d / micro)} × 57.3 = ${num(value)}°.`],
      sense: `The full Moon is 0.5° wide, and this angle is ${num(value / 0.5, 2) === "1" ? "just" : `${num(value / 0.5, 2)} times`} as large.`,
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
          ? `In a certain eye, tubes ${first} millionths of a meter wide are best for light of 400 nanometers. What width would be best in the same eye for light of ${num(400 * k)} nanometers?`
          : `In a small insect, the best width for the tubes is ${first} millionths of a meter. A larger relative lives in the same light and has eyes with ${num(k)} times the radius. What width is best for it, in millionths of a meter?`,
        right: { value, why: `d = √(λ r), so ${light ? "a wavelength" : "a radius"} ${num(k)} times as large makes the best width √${num(k)} = ${num(root)} times as large.` },
        wrong: [
          { value: first * k, why: "You let the width grow just as fast. But d² = λ r, so it only grows as the square root.", mistake: "grows-evenly", work: [`${first} × ${num(k)} = ${num(first * k)}`] },
          { value: first, why: light ? "The wavelength matters. Longer waves spread more, so a wider tube is better." : "The size of the eye matters. In a larger eye, neighboring tubes point in nearly the same direction, so they can afford to be wider.", mistake: "one-part-only", work: [`It stays at ${first}.`] },
          { value: first / root, why: "The root is right, but you divided by it. A larger λ r makes the best width larger.", mistake: "upside-down", work: [`${first} / ${num(root)} = ${num(first / root)}`] },
        ],
        typed: { unit: "millionths", hint: "How does the best width depend on λ and r? If you make a number a few times larger, what happens to its square root?" },
        solution: [`The best width is d = √(λ r).`, `${light ? "The wavelength" : "The radius"} is ${num(k)} times as large and nothing else changes, so d² is ${num(k)} times as large too.`, `That makes d itself √${num(k)} = ${num(root)} times as large.`, `${first} × ${num(root)} = ${num(value)} millionths of a meter.`],
        sense: light ? "An animal living in red light needs wider tubes than one that uses ultraviolet." : "Large insects do have wider tubes than small ones, but their tubes don't differ as much as their eyes do.",
        proof: () => { const r0 = (first * first) / 0.4; return light ? bestWidth((w) => w / r0 + (0.4 * k) / w, 0.1, r0) : bestWidth((w) => w / (r0 * k) + 0.4 / w, 0.1, r0); },
      };
    }
    if (kind === 2) {
      const width = r.pick([10, 12, 15, 16, 18, 20, 24, 25, 28, 30]), value = (width * width) / wave / 1000;
      if (value > 8) return null;
      return {
        question: `Under a microscope, the tubes in an insect's eye turn out to be ${width} millionths of a meter wide. If that's the best width for ${color} light of ${num(wave)} millionths of a meter, what's the radius of the eye, in millimeters?`,
        right: { value, why: `Since d² = λ r, the radius is r = ${width}² / ${num(wave)} = ${num(value * 1000)} millionths of a meter, which is ${num(value)} mm.` },
        wrong: [
          { value: value * 1000, why: "That's the radius in millionths of a meter, but the question asks for millimeters.", mistake: "lost-unit", work: [`${width}² / ${num(wave)} = ${num(value * 1000)}`] },
          { value: width / wave, why: "You have to square the width first, because d² = λ r.", mistake: "grows-evenly", work: [`${width} / ${num(wave)} = ${num(width / wave)}`] },
          { value: (width * width * wave) / 1000, why: "You multiplied by the wavelength. To get r by itself, divide by it.", mistake: "upside-down", work: [`${width}² × ${num(wave)} = ${num(width * width * wave)}`, `${num((width * width * wave) / 1000)} mm`] },
        ],
        typed: { unit: "mm", hint: "Start from d² = λ r and solve for r. Do it all in millionths of a meter, and change to millimeters at the end." },
        solution: [`At the best width d² = λ r. We know d and λ, so r = d² / λ.`, `d² = ${width} × ${width} = ${width * width}.`, `r = ${width * width} / ${num(wave)} = ${num(value * 1000)} millionths of a meter.`, `A millimeter is 1,000 millionths of a meter, so r = ${num(value)} mm.`],
        sense: value < 5 ? "Real insects do have eyes about this size." : "That would be a large insect, like a big dragonfly.",
        proof: () => solve((mm) => bestWidth((w) => w / (mm * 1000) + wave / w, 0.1, mm * 1000) - width, 0.05, 20),
      };
    }
    const value = 2 * Math.sqrt(wave / micro) * DEGREE;
    return {
      question: `${name} has eyes with a radius of ${num(R)} mm, and its tubes have the best width for light of ${num(wave)} millionths of a meter. Add both blurs, d/r and λ/d. What's the smallest angle between two things it can tell apart, in degrees? One radian is 57.3°.`,
      right: { value, why: `The best width is √(${num(wave)} × ${num(micro)}) = ${num(d)}. Each blur is ${num(d / micro)} radians, so together they make ${num((2 * d) / micro)}, which is ${num(value)}°.` },
      wrong: [
        { value: value / 2, why: "That's one of the two blurs. At the best width, the other one is just as large.", mistake: "one-part-only", work: [`${num(d)} / ${num(micro)} × 57.3 = ${num(value / 2)}°`] },
        { value: value / DEGREE, why: "That's the angle in radians, but the question asks for degrees.", mistake: "lost-unit", work: [`2 × ${num(d)} / ${num(micro)} = ${num((2 * d) / micro)}`] },
        { value: d, why: "That's the best width, in millionths of a meter. You still have to find the angle.", mistake: "stopped-early", work: [`√(${num(wave)} × ${num(micro)}) = ${num(d)}`] },
      ],
      typed: { unit: "°", hint: "Find the best width first, then one of the blurs. How large does the other one have to be?" },
      solution: [`The best width is d = √(λ r) = √(${num(wave)} × ${num(micro)}) = ${num(d)} millionths of a meter.`, `The angle between neighboring tubes is d/r = ${num(d)} / ${num(micro)} = ${num(d / micro)} radians.`, `The spreading is λ/d = ${num(wave)} / ${num(d)} = ${num(wave / d)} radians. It's just as large, and that's what makes this width the best one.`, `Together that's ${num((2 * d) / micro)} radians, and ${num((2 * d) / micro)} × 57.3 = ${num(value)}°.`],
      sense: `Your own eye can see details of about a sixtieth of a degree. To ${low}, your face at 1 m is only about ${num(Math.max(2, Math.round(8 / value)))} dots across.`,
      proof: () => { const blur = (w: number) => (w / micro + wave / w) * DEGREE; let least = Infinity; for (let w = 1; w < 200; w += 0.02) least = Math.min(least, blur(w)); return least; },
    };
  }
  const kind = r.int(1, 4);
  if (kind === 1) {
    const k = r.pick([2, 3, 4, 5, 6, 8, 10]), narrow = r.chance(0.6), value = (k + 1 / k) / 2, who = r.pick(PEOPLE), what = r.pick(["the angle this eye needs to tell things apart", "the total blur of this eye"]), given = r.pick([1, 1.2, 1.5, 1.6, 2, 2.4]), ask = r.chance(0.5);
    return {
      question: `${who} designs an insect's eye. With tubes of the best width, it can tell things apart if they're ${num(given)}° from each other. Now ${who} makes the tubes ${k} times ${narrow ? "narrower" : "wider"} but leaves the eye the same size. ${ask ? "How far from each other do things have to be now, in degrees?" : `How many times as large is ${what} now?`} Add both blurs, d/r and λ/d.`,
      right: { value: ask ? value * given : value, why: `At the best width both blurs are equal. Now one is ${k} times as large and the other ${k} times smaller, so the total is (${k} + ${num(1 / k)}) / 2 = ${num(value)} times as large.` },
      wrong: [
        { value: ask ? given / k : 1 / k, why: narrow ? "That would be true if only the width of the tubes counted. But light spreads more in a narrow tube." : "The spreading did get smaller. But the tubes themselves are wider now.", mistake: narrow ? "narrower-is-sharper" : "one-part-only", work: [ask ? `${num(given)} / ${k} = ${num(given / k)}°` : `1 / ${k} = ${num(1 / k)}`] },
        { value: ask ? given * k : k, why: `Only one of the two blurs got ${k} times as large. The other one shrank.`, mistake: "grows-evenly", work: [ask ? `${num(given)} × ${k} = ${num(given * k)}°` : `${k} times`] },
        { value: ask ? given * (k + 1 / k) : k + 1 / k, why: "The total was made of two equal parts before, so compare with 2, not with 1.", mistake: "one-part-only", work: [`${k} + ${num(1 / k)} = ${num(k + 1 / k)}`, ...(ask ? [`${num(k + 1 / k)} × ${num(given)} = ${num(given * (k + 1 / k))}°`] : [])] },
      ],
      typed: { unit: ask ? "°" : "times", hint: "At the best width the two blurs are equal. Call each of them 1, and see what the change does to each." },
      solution: [`At the best width both blurs are equal. ${ask ? `Each is half of ${num(given)}°, so ${num(given / 2)}°.` : "Call each of them 1, so the total is 2."}`, `With tubes ${k} times ${narrow ? "narrower" : "wider"}, the angle between tubes is ${k} times ${narrow ? "smaller" : "larger"} and the spreading is ${k} times ${narrow ? "larger" : "smaller"}.`, ask ? `The new total is ${num(given / 2)} × ${k} + ${num(given / 2)} / ${k} = ${num((given / 2) * k)} + ${num(given / 2 / k)} = ${num(value * given)}°.` : `The new total is ${k} + ${num(1 / k)} = ${num(k + 1 / k)}. Compared with 2, that's ${num(value)} times as large.`],
      sense: `${narrow ? "Wider" : "Narrower"} by the same factor would have been just as bad. The best width is in the middle.`,
      proof: () => { const best = Math.sqrt(0.4 * 2000), blur = (w: number) => w / 2000 + 0.4 / w; return (blur(narrow ? best / k : best * k) / blur(best)) * (ask ? given : 1); },
    };
  }
  if (kind === 2) {
    const want = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6]), who = r.pick(["a dragonfly", "a bee", "a wasp", "a hoverfly"]), angle = want / DEGREE, value = ((4 * wave) / angle ** 2) / 1000;
    return {
      question: `How large would the eye of ${who} have to be to tell things apart that are ${num(want)}° from each other, in light of ${num(wave)} millionths of a meter? Its tubes have the best width, and both blurs add up. Give the radius in millimeters. (${num(want)}° is ${num(angle)} radians.)`,
      right: { value, why: `Each blur can be half the angle, ${num(angle / 2)}. So d = λ/${below(angle / 2)} = ${num(wave / (angle / 2))}, and r = d/${below(angle / 2)} = ${num(value * 1000)} millionths of a meter.` },
      wrong: [
        { value: value / 4, why: "You gave the whole angle to each blur, so together they'd be twice as large. Each can only have half.", mistake: "one-part-only", work: [`d = ${num(wave)} / ${below(angle)} = ${num(wave / angle)}`, `r = ${num(wave / angle)} / ${below(angle)} = ${num(value * 250)} millionths = ${num(value / 4)} mm`] },
        { value: value * 1000, why: "That's the radius in millionths of a meter, but the question asks for millimeters.", mistake: "lost-unit", work: [`r = ${num(value * 1000)}`] },
        { value: wave / (angle / 2) , why: "That's the best width of the tubes, in millionths of a meter. The radius is one more step.", mistake: "stopped-early", work: [`${num(wave)} / ${below(angle / 2)} = ${num(wave / (angle / 2))}`] },
      ],
      typed: { unit: "mm", hint: "At the best width both blurs are equal, so each is half the angle. Find d from the spreading first, then r." },
      solution: [`At the best width both blurs are equal, so each can be half the angle: ${num(angle)} / 2 = ${num(angle / 2)} radians.`, `The spreading is λ/d, so d = ${num(wave)} / ${below(angle / 2)} = ${num(wave / (angle / 2))} millionths of a meter.`, `The angle between tubes is d/r, so r = ${num(wave / (angle / 2))} / ${below(angle / 2)} = ${num(value * 1000)} millionths of a meter.`, `That's ${num(value)} mm.`],
      sense: `${value > 12 ? "No insect could carry such an eye." : "That's about as large as the eyes of insects get."} For half the angle, you need four times the radius. To see as sharply as we do, about a sixtieth of a degree, it would have to be many meters.`,
      proof: () => solve((mm) => { const w = bestWidth((x) => x / (mm * 1000) + wave / x, 0.1, mm * 1000); return -(w / (mm * 1000) + wave / w - angle); }, 0.01, 1e5),
    };
  }
  if (kind === 3) {
    const L = r.pick([50, 80, 100, 120, 150, 200, 250, 300]), value = Math.sqrt(0.55 * L * 1000) / 1000, box = r.pick(["shoe box", "tin can", "cardboard box", "wooden box"]);
    return {
      question: `You build a camera without a lens, from a ${box} with a small hole and film ${L} mm behind it. The hole blurs each dot by its own width d. The light also spreads by an angle λ/d, which makes a blur of λ L/d on the film. How wide should the hole be for the sharpest picture in green light of 0.00055 mm? Answer in millimeters.`,
      right: { value, why: `The product of the two blurs is always λ L, so their sum is smallest when they're equal. Then d² = 0.00055 × ${L} = ${num(0.00055 * L)}, and d = ${num(value)} mm.` },
      wrong: [
        { value: 0.00055 * L, why: "That's the square of the width. You still have to take the root.", mistake: "stopped-early", work: [`0.00055 × ${L} = ${num(0.00055 * L)}`] },
        { value: 0.01, why: "A tiny hole sounds good. But it would spread the light over a large piece of the film.", mistake: "narrower-is-sharper", work: ["I'd make it as small as I can, say 0.01 mm.", `Then the spreading is 0.00055 × ${L} / 0.01 = ${num(0.055 * L)} mm`] },
        { value: Math.sqrt(0.00055 / L), why: "You divided. But the farther away the film is, the more the spreading shows, and the wider the hole should be.", mistake: "upside-down", work: [`√(0.00055 / ${L}) = ${num(Math.sqrt(0.00055 / L))}`] },
      ],
      typed: { unit: "mm", hint: "It's the same problem as the bee's eye. One blur grows with d, the other shrinks, and their product doesn't change." },
      solution: [`There are two blurs: d from the hole itself, and λ L/d from the spreading.`, `If you multiply them, d cancels and you get λ L. So the sum is smallest when the two are equal.`, `d = λ L/d gives d² = λ L = 0.00055 × ${L} = ${num(0.00055 * L)}.`, `d = √${num(0.00055 * L)} = ${num(value)} mm.`],
      sense: `People really build these cameras, with holes a few tenths of a millimeter wide, made with a fine needle.`,
      proof: () => bestWidth((w) => w + (0.00055 * L) / w, 0.001, 10),
    };
  }
  const [place, km] = r.pick([["a mirror on the Moon, 384,000 km away", 384000], ["a satellite 400 km up", 400], ["a satellite 1,000 km up", 1000], ["a satellite 36,000 km up", 36000], ["a mountain hut 25 km away", 25], ["a receiver on a tower 100 km away", 100]] as const), [nm, tint] = r.pick([[532, "green"], [650, "red"], [450, "blue"]] as const), far = km * 1000, wide = Math.sqrt(nm * 1e-9 * far);
  return {
    question: `A ${tint} laser beam of ${nm} nanometers is sent to ${place}. If it starts with width d, it spreads by an angle of about λ/d along the way, so at the far end it's about d + λ L/d wide. What starting width makes it narrowest there, in meters?`,
    right: { value: wide, why: `The product of the two parts is always λ L, so their sum is smallest when they're equal, and d = √(λ L) = ${num(wide)} m.` },
    wrong: [
      { value: 0.001, why: "A thin beam spreads more. After such a long distance it would be much wider than a beam that starts out wide.", mistake: "narrower-is-sharper", work: ["I'd start as narrow as possible, say 1 mm.", `Then λ L/d = ${num((nm * 1e-9 * far) / 0.001)} m`] },
      { value: 2 * wide, why: "That's how wide the beam is at the far end. The question asks how wide it should start.", mistake: "stopped-early", work: [`${num(wide)} + ${num(wide)} = ${num(2 * wide)} m`] },
      { value: wide * wide, why: "That's d². You still have to take the root.", mistake: "stopped-early", work: [`λ L = ${num(wide * wide)}`] },
    ],
    typed: { unit: "m", hint: "One part grows with d and the other shrinks, like the two blurs in the bee's eye. Change the nanometers and kilometers to meters." },
    solution: [`The width at the far end has two parts, d and λ L/d. One grows with d and the other shrinks.`, `Their product is λ L, no matter what d is. So the sum is smallest when the two are equal.`, `d² = λ L = ${num(nm * 1e-9)} × ${num(far)} = ${num(wide * wide)}, in square meters.`, `d = √${num(wide * wide)} = ${num(wide)} m.`],
    sense: `At the far end the beam is twice as wide, ${num(2 * wide)} m. That's why light that has to go far is sent out through a telescope, not as a thin beam.`,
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
        question: `${thing} gives your red cones a signal of ${R}, the green ones ${G} and the blue ones ${B}. What do the two color cells say about it?`,
        right: { text: said, value: said, why: `Red minus green is ${R} − ${G} = ${num(a)}. Red plus green minus twice blue is ${R} + ${G} − ${2 * B} = ${num(b)}.` },
        wrong: [
          { text: tint(-a, b), value: tint(-a, b), why: `The first cell takes red minus green, and ${R} − ${G} = ${num(a)}. ${a > 0 ? "Above zero means reddish." : "Below zero means greenish."}`, mistake: "lost-sign", work: [`${G} − ${R} = ${num(-a)}`] },
          { text: tint(a, -b), value: tint(a, -b), why: `The second cell gives ${R} + ${G} − 2 × ${B} = ${num(b)}. ${b > 0 ? "Above zero means yellowish." : "Below zero means bluish."}`, mistake: "lost-sign", work: [`2 × ${B} − ${R} − ${G} = ${num(-b)}`] },
          { text: tint(-a, -b), value: tint(-a, -b), why: "Both signs are flipped. Above zero means reddish in the first cell and yellowish in the second.", mistake: "lost-sign", work: [`${G} − ${R} = ${num(-a)}`, `2 × ${B} − ${R} − ${G} = ${num(-b)}`] },
        ],
        solution: [`The first cell takes red minus green, ${R} − ${G} = ${num(a)}. That's ${a > 0 ? "above zero, so reddish" : "below zero, so greenish"}.`, `The second cell takes red plus green minus twice blue, ${R} + ${G} − 2 × ${B} = ${num(b)}. That's ${b > 0 ? "above zero, so yellowish" : "below zero, so bluish"}.`, `Both are true at once, so it's ${said.toLowerCase()}.`],
        sense: Math.abs(b) > 4 * Math.abs(a) ? `The second number is by far the larger one, so it's mostly ${b > 0 ? "yellow" : "blue"}, with a touch of ${a > 0 ? "red" : "green"}.` : Math.abs(a) > 3 * Math.abs(b) ? `The first number is by far the larger one, so it's mostly ${a > 0 ? "red" : "green"}, with a touch of ${b > 0 ? "yellow" : "blue"}.` : a > 0 && b > 0 ? "We call a mixture like that orange or brown." : a > 0 ? "We call a mixture like that purple or pink." : b > 0 ? "We call a mixture like that lime green." : "We call a mixture like that turquoise.",
        proof: () => tint(R > G ? 1 : -1, (R + G) / 2 > B ? 1 : -1),
      };
    }
    const first = r.chance(0.35), value = first ? a : b, total = R + G + B;
    return {
      question: `${thing} gives your red cones a signal of ${R}, the green ones ${G} and the blue ones ${B}. What does ${first ? CELL[0] : CELL[1]} report?`,
      right: { value, why: first ? `${R} − ${G} = ${num(a)}. That's ${a > 0 ? "above zero, so reddish" : "below zero, so greenish"}.` : `${R} + ${G} − 2 × ${B} = ${num(b)}. That's ${b > 0 ? "above zero, so yellowish" : "below zero, so bluish"}.` },
      wrong: first ? [
        { value: -a, why: "You took green minus red. The rule is red minus green, so that above zero means reddish.", mistake: "lost-sign", work: [`${G} − ${R} = ${num(-a)}`] },
        { value: R + G, why: "You added. That tells you how bright it is, but not whether it's reddish or greenish.", mistake: "lost-sign", work: [`${R} + ${G} = ${R + G}`] },
        { value: R, why: "That's only the signal from the red cones. A color cell compares different kinds of cones.", mistake: "one-part-only", work: [`Red: ${R}`] },
      ] : [
        { value: R + G - B, why: "The blue signal counts twice, because it has to balance two others.", mistake: "one-part-only", work: [`${R} + ${G} − ${B} = ${num(R + G - B)}`] },
        { value: R + G + 2 * B, why: "You added the blue. It has to balance the other two, so it gets subtracted.", mistake: "lost-sign", work: [`${R} + ${G} + ${2 * B} = ${R + G + 2 * B}`] },
        { value: total, why: "That's the report of the third cell, which adds everything up and tells light from dark.", mistake: "stopped-early", work: [`${R} + ${G} + ${B} = ${total}`] },
        { value: -b, why: "The sign is flipped. Above zero should mean yellowish, and that's lots of red and green with little blue.", mistake: "lost-sign", work: [`2 × ${B} − ${R} − ${G} = ${num(-b)}`] },
      ],
      typed: { unit: "", hint: first ? "Take red minus green, and watch the sign." : `Take ${R} + ${G}, and then subtract the blue twice. Watch the sign.` },
      solution: first ? [`This cell compares red with green: ${R} − ${G} = ${num(a)}.`, a > 0 ? "That's above zero, so the thing looks reddish." : "That's below zero, so the thing looks greenish."] : [`Red and green together make ${R} + ${G} = ${R + G}.`, `Subtract the blue twice: ${R + G} − 2 × ${B} = ${num(b)}.`, b > 0 ? "That's above zero, so the thing looks yellowish." : "That's below zero, so the thing looks bluish."],
      sense: first ? "If red and green gave equal signals, you'd get zero, neither reddish nor greenish." : "If all three signals were equal, you'd get zero, as you do for white paper.",
      // Another way: count how far each signal lies above the weakest one. A gray part added to all three must not change the report.
      proof: () => { const low = Math.min(R, G, B), [p, q, s] = [R - low, G - low, B - low]; return first ? p - q : p - s + (q - s); },
    };
  }
  if (level === 2) {
    const W = r.pick([8, 10, 12, 15, 20]), t = r.int(Math.ceil(W * 0.4), W - 2), left = W - t;
    const [patch, tired, cones] = r.pick([["red", [1, 0, 0], "red cones"], ["green", [0, 1, 0], "green cones"], ["blue", [0, 0, 1], "blue cones"], ["yellow", [1, 1, 0], "red and green cones"], ["turquoise", [0, 1, 1], "green and blue cones"], ["purple", [1, 0, 1], "red and blue cones"]] as const);
    const now = tired.map((x) => (x ? t : W)), [R, G, B] = now, a = redGreen(now), b = yellowBlue(now);
    const paper = r.pick(["white paper", "a white wall", "a white ceiling", "fresh snow"]), start = `White paper gives a signal of ${W} in each kind of cone. You stare at a ${patch} patch until your ${cones} give only ${t} for the same white.`;
    if (r.chance(0.45)) {
      const said = tint(a, b), at = (x: number, y: number) => ({ text: tint(x, y), value: tint(x, y) }), same = tint(redGreen(tired), yellowBlue(tired));
      return {
        question: `${start} Then you look at ${paper}. What tint does it seem to have?`,
        right: { ...at(a, b), why: `Your cones now say ${R}, ${G} and ${B}. Red minus green is ${num(a)}, and red plus green minus twice blue is ${num(b)}.` },
        wrong: [
          { text: same, value: same, why: `That's the tint of the patch itself. Your ${cones} are tired now, so ${paper} looks as if it had less of that color.`, mistake: "color-in-light", work: [`I saw ${patch}, so I keep seeing ${patch}.`] },
          { ...at(0, 0), why: `The light from ${paper} is still white. But color is a comparison of the cones, and they don't agree anymore.`, mistake: "color-in-light", work: ["White light stays white."] },
          ...(a && b ? [{ ...at(a, -b), why: `You have to work out the second cell too: ${R} + ${G} − 2 × ${B} = ${num(b)}.`, mistake: "lost-sign" as const, work: [`2 × ${B} − ${R} − ${G} = ${num(-b)}`] }] : []),
          ...(a && b ? [{ ...at(a, 0), why: `The second cell has something to say too: ${R} + ${G} − 2 × ${B} = ${num(b)}.`, mistake: "one-part-only" as const, work: [`Only red minus green: ${num(a)}`] }] : []),
        ],
        solution: [`The light is the same as before. What's changed is the answer of the cones, which is now ${R} from the red, ${G} from the green and ${B} from the blue ones.`, `First cell: ${R} − ${G} = ${num(a)}${a ? `, ${a > 0 ? "reddish" : "greenish"}` : ", so it says neither reddish nor greenish"}.`, `Second cell: ${R} + ${G} − 2 × ${B} = ${num(b)}, ${b > 0 ? "yellowish" : "bluish"}.`, `So ${paper} seems ${said.replace(/^Only /, "").toLowerCase()} there.`],
        sense: `You stared at ${patch}, and an afterimage always leans toward the opposite color.`,
        proof: () => tint(-Math.sign(redGreen(tired)), -Math.sign(yellowBlue(tired))),
      };
    }
    const first = a !== 0 && r.chance(0.4), value = first ? a : b;
    return {
      question: `${start} Then you look at ${paper}. What does ${first ? CELL[0] : CELL[1]} report?`,
      right: { value, why: first ? `${R} − ${G} = ${num(a)}. ${capital(paper)} looks ${a > 0 ? "reddish" : "greenish"} there.` : `${R} + ${G} − 2 × ${B} = ${num(b)}. ${capital(paper)} looks ${b > 0 ? "yellowish" : "bluish"} there.` },
      wrong: [
        { value: -value, why: "The size is right, but the sign is flipped. The color you stared at is the one that's missing now.", mistake: "lost-sign", work: [first ? `${G} − ${R} = ${num(-a)}` : `2 × ${B} − ${R} − ${G} = ${num(-b)}`] },
        ...(first ? [{ value: R + G, why: "You added. This cell takes red minus green.", mistake: "lost-sign", work: [`${R} + ${G} = ${R + G}`] }] : [{ value: R + G - B, why: "The blue counts twice. If it counted only once, fresh eyes would see plain white paper as yellow.", mistake: "one-part-only", work: [`${R} + ${G} − ${B} = ${num(R + G - B)}`] }]),
        { value: t, why: `That's what the tired cones report. The cell compares them with the others.`, mistake: "stopped-early", work: [`Tired cones: ${t}`] },
        { value: 0, why: "Fresh eyes give zero for white. The light hasn't changed, but your cones have.", mistake: "color-in-light", work: ["White has no color, so it's 0."] },
      ],
      typed: { unit: "", hint: "First write down what each of the three kinds of cones says now." },
      solution: [`Write down the three signals now: red ${R}, green ${G}, blue ${B}.`, first ? `This cell takes red minus green: ${R} − ${G} = ${num(a)}.` : `This cell takes red plus green minus twice blue: ${R} + ${G} − 2 × ${B} = ${num(b)}.`, `Fresh eyes would give zero. Now it's ${value > 0 ? "above" : "below"} zero, so ${paper} looks ${first ? (a > 0 ? "reddish" : "greenish") : b > 0 ? "yellowish" : "bluish"}.`],
      sense: `You stared at ${patch}, and an afterimage always leans toward the opposite color.`,
      proof: () => (first ? redGreen(tired) : yellowBlue(tired)) * -left,
    };
  }
  const kind = r.int(1, 3);
  if (kind === 1) {
    const [lamp, scale] = r.pick([["In the light of an old light bulb", [2, 1, 0.5]], ["In the light of a candle", [2, 1, 0.4]], ["In the light of the setting sun", [1.5, 1, 0.5]], ["In the shade, where only the blue sky gives light", [0.8, 1, 1.5]], ["Inside a green tent", [0.5, 1, 0.5]]] as const);
    // A thing for which the bare light and the comparison with white paper disagree.
    const first = r.chance(0.3), cell = first ? redGreen : yellowBlue, under = (x: number[]) => x.map((s, i) => Math.round(s * scale[i] * 100) / 100);
    let seen = [10, 10, 10];
    for (let i = 0; i < 40 && cell(seen) * cell(under(seen)) >= 0; i++) seen = [r.int(2, 12), r.int(2, 12), r.int(2, 12)];
    const paper = scale.map((s) => 10 * s), got = under(seen), value = cell(seen), plain = cell(got), thing = r.pick(["shirt", "wall", "cup", "sheet", "car", "blanket", "jacket"]);
    if (value * plain >= 0) return null;
    const words = (x: number) => (first ? (x > 0 ? "reddish" : "greenish") : x > 0 ? "yellowish" : "bluish");
    return {
      question: `${lamp}, white paper gives your cones ${paper.map((p) => num(p)).join(", ")} (red, green, blue), and a ${thing} beside it gives ${got.map((p) => num(p)).join(", ")}. Your brain allows for the lighting: it divides each signal by the paper's and multiplies by ten. What does ${first ? CELL[0] : CELL[1]} report about the ${thing}?`,
      right: { value, why: `Compared with the paper, the ${thing} has ${seen.join(", ")}. ${first ? `${seen[0]} − ${seen[1]}` : `${seen[0]} + ${seen[1]} − 2 × ${seen[2]}`} = ${num(value)}, so it looks ${words(value)}.` },
      wrong: [
        { value: plain, why: `You used the light just as it arrives. Then even white paper would look colored there.`, mistake: "color-in-light", work: [first ? `${num(got[0])} − ${num(got[1])} = ${num(plain)}` : `${num(got[0])} + ${num(got[1])} − 2 × ${num(got[2])} = ${num(plain)}`] },
        { value: -value, why: `The size is right, but the sign is flipped. The rule is ${first ? "red minus green" : "red plus green, minus twice blue"}.`, mistake: "lost-sign", work: [first ? `${seen[1]} − ${seen[0]} = ${num(-value)}` : `2 × ${seen[2]} − ${seen[0]} − ${seen[1]} = ${num(-value)}`] },
        ...(first ? [] : [{ value: seen[0] + seen[1] - seen[2], why: "The blue counts twice.", mistake: "one-part-only", work: [`${seen[0]} + ${seen[1]} − ${seen[2]} = ${num(seen[0] + seen[1] - seen[2])}`] }]),
      ],
      typed: { unit: "", hint: "Divide each of the three signals by the paper's and multiply by 10. Only then compare them." },
      solution: [
        `The paper stands for white, so we measure each signal against it. Red: ${num(got[0])}/${num(paper[0])} × 10 = ${seen[0]}. Green: ${num(got[1])}/${num(paper[1])} × 10 = ${seen[1]}. Blue: ${num(got[2])}/${num(paper[2])} × 10 = ${seen[2]}.`,
        `Now the cell takes ${first ? `${seen[0]} − ${seen[1]}` : `${seen[0]} + ${seen[1]} − 2 × ${seen[2]}`} = ${num(value)}.`,
        `So the ${thing} looks ${words(value)}.`,
        `The light by itself would say ${words(plain)}. But your brain doesn't go by that. It gives the ${thing} the color it would have in daylight.`,
      ],
      sense: "White paper itself always comes out as 10, 10, 10, with no color, under any lamp. That's the point of allowing for the light.",
      // Carry the thing into daylight, where paper gives 10, 10, 10, by asking which share of the light it sends back.
      proof: () => { const share = got.map((x, i) => x / paper[i]), day = share.map((s) => s * 10); return Math.round((first ? redGreen(day) : yellowBlue(day)) * 1e6) / 1e6; },
    };
  }
  if (kind === 2) {
    const [R, G, B] = [r.int(1, 14), r.int(1, 14), r.int(1, 14)], a = R - G, b = R + G - 2 * B, c = R + G + B, ask = r.int(0, 2), value = [R, G, B][ask], name = ["red", "green", "blue"][ask];
    if (!a || !b) return null;
    return {
      question: `Three cells report on the same spot. Red minus green is ${num(a)}. Red plus green minus twice blue is ${num(b)}. All three added up make ${c}. What was the signal from the ${name} cones?`,
      right: { value, why: `The third report minus the second is three times the blue. ${c} − ${inside(b)} = ${c - b}, so blue is ${B}. Red plus green is ${R + G} and their difference is ${num(a)}, so they're ${R} and ${G}.` },
      wrong: [
        ...(ask < 2 ? [{ value: ask ? R : G, why: `That's the ${ask ? "red" : "green"} signal. Red minus green is ${num(a)}, so the ${a > 0 ? "red" : "green"} one is larger.`, mistake: "lost-sign", work: [`(${R + G} ${ask ? "+" : "−"} ${inside(a)}) / 2 = ${ask ? R : G}`] }] : []),
        { value: B === value ? (R + G) / 2 : B, why: B === value ? "That's the average of red and green." : "That's the blue signal. You need two more steps to get to the others.", mistake: "stopped-early", work: B === value ? [`${R + G} / 2 = ${num((R + G) / 2)}`] : [`${c - b} / 3 = ${B}`] },
        { value: ask < 2 ? R + G : (c - b) / 2, why: ask < 2 ? "That's red and green together. Their difference tells you how to split it." : "The third report adds one blue, and the second subtracts two. So they differ by three times the blue, not twice.", mistake: ask < 2 ? "stopped-early" : "one-part-only", work: ask < 2 ? [`${c} − ${B} = ${R + G}`] : [`${c - b} / 2 = ${num((c - b) / 2)}`] },
        { value: c / 3, why: "That's the average of all three. The other two reports tell you how they differ.", mistake: "one-part-only", work: [`${c} / 3 = ${num(c / 3)}`] },
      ],
      typed: { unit: "", hint: "Subtract the second report from the third. How much red, green and blue is left?" },
      solution: [`Take the third report minus the second. Red and green cancel, and one blue plus two blues are left. So ${c} − ${inside(b)} = ${c - b} is three times the blue, and blue is ${B}.`, `Then red and green together are ${c} − ${B} = ${R + G}.`, `Red minus green is ${num(a)}, so twice the red is ${R + G} + ${inside(a)} = ${2 * R}, and red is ${R}.`, `Green is ${R + G} − ${R} = ${G}. So the signal from the ${name} cones was ${value}.`],
      sense: "Nothing is lost when the cells send differences. The three reports tell you just as much as the three cones did.",
      proof: () => { for (let x = 0; x <= 30; x++) for (let y = 0; y <= 30; y++) for (let z = 0; z <= 30; z++) if (x - y === a && x + y - 2 * z === b && x + y + z === c) return [x, y, z][ask]; return -1; },
    };
  }
  const f = r.pick([0.5, 0.6, 0.7, 0.75, 0.8]), [light, base] = r.pick([["an orange", [10, 5, 1]], ["a yellow", [10, 10, 2]], ["a purple", [10, 4, 9]], ["a pink", [12, 8, 9]], ["a brown", [8, 5, 2]], ["a turquoise", [4, 9, 9]], ["a lime green", [8, 11, 3]]] as const), which = r.int(0, 2), patch = ["red", "green", "blue"][which], double = r.pick([1, 2]);
  const fresh = base.map((x) => x * double), now = fresh.map((x, i) => (i === which ? x * f : x)), before = [redGreen(fresh), yellowBlue(fresh)], after = [redGreen(now), yellowBlue(now)], cell = r.int(0, 1), value = Math.round(after[cell] * 1e6) / 1e6;
  if (which === 2 && cell === 0) return null;
  if (!value || Math.abs(value) < 0.3) return null;
  const say = (cell ? [now[0], now[1], now[2]] : [now[0], now[1]]).map((x) => num(x)), sum = cell ? `${say[0]} + ${say[1]} − 2 × ${say[2]}` : `${say[0]} − ${say[1]}`;
  return {
    question: `To fresh eyes, ${light} thing gives the signals ${fresh.join(", ")} (red, green, blue). You've been staring at a ${patch} patch, and your ${patch} cones now give only ${num(f * 100)}% of their usual signal. What does ${CELL[cell]} report about the same thing?`,
    right: { value, why: `The ${patch} signal drops to ${num(f)} × ${fresh[which]} = ${num(now[which])}. Then ${sum} = ${num(value)}.` },
    wrong: [
      { value: before[cell], why: `That's what fresh eyes report. But your ${patch} cones are tired now.`, mistake: "color-in-light", work: [`${fresh[0]} ${cell ? "+" : "−"} ${fresh[1]}${cell ? ` − 2 × ${fresh[2]}` : ""} = ${num(before[cell])}`] },
      { value: -value, why: `The size is right, but the sign is flipped. The rule is ${cell ? "red plus green, minus twice blue" : "red minus green"}.`, mistake: "lost-sign", work: [cell ? `2 × ${say[2]} − ${say[0]} − ${say[1]} = ${num(-value)}` : `${say[1]} − ${say[0]} = ${num(-value)}`] },
      { value: Math.round(before[cell] * f * 1e6) / 1e6, why: `You made the whole report weaker. But only the ${patch} cones are tired, and the others respond as before.`, mistake: "one-part-only", work: [`${num(before[cell])} × ${num(f)} = ${num(before[cell] * f)}`] },
      ...(cell ? [{ value: Math.round((now[0] + now[1] - now[2]) * 1e6) / 1e6, why: "The blue counts twice.", mistake: "one-part-only", work: [`${say[0]} + ${say[1]} − ${say[2]} = ${num(now[0] + now[1] - now[2])}`] }] : []),
    ],
    typed: { unit: "", hint: `Change only the ${patch} signal, and then let the cell compare.` },
    solution: [`Only the ${patch} cones are tired, and they now give ${num(f)} × ${fresh[which]} = ${num(now[which])}.`, `So the three signals are ${now.map((x) => num(x)).join(", ")}.`, `The cell compares them: ${sum} = ${num(value)}.`, `Fresh eyes gave ${num(before[cell])}. So the color has moved toward ${cell ? (value > before[cell] ? "yellow" : "blue") : value > before[cell] ? "red" : "green"}, away from the ${patch} you stared at.`],
    sense: "How a color looks depends on what you looked at before. That's why painters rest their eyes on gray.",
    proof: () => { const lost = fresh[which] * (1 - f), weight = cell ? [1, 1, -2] : [1, -1, 0]; return Math.round((before[cell] - weight[which] * lost) * 1e6) / 1e6; },
  };
}

/** A row of cells, each held back by its two neighbors. */
const LIT = ["A white sheet lies against a gray one", "The shadow of a wall falls on a bright path", "A light roof stands against a darker sky", "A white tile lies next to a gray one", "The sunny side of a house meets the shady side", "A bright screen meets its darker frame"] as const;
function edgeProblem(r: Random, level: Level): Made | null {
  const s = r.pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3]);
  /** The report found another way: an even wall lit like this cell, corrected by how much each neighbor differs from it. */
  const evenly = (own: number, around: number[]) => around.reduce((sum, n) => sum + s * (own - n), (1 - around.length * s) * own);
  if (level === 1) {
    const even = r.chance(0.3), own = r.int(4, 40), left = even ? own : r.int(2, 40), right = even ? own : r.int(2, 40), taken = s * (left + right), value = own - taken;
    if (value < 0.5 || (!even && left === own && right === own)) return null;
    return {
      question: even
        ? `An even gray wall puts light ${own} on every cell of an eye. Each cell reports its own light minus ${num(s)} times the light on each of its two neighbors. What does every cell report?`
        : `A cell gets light ${own}. Its left neighbor gets ${left} and its right neighbor ${right}. It reports its own light minus ${num(s)} times the light on each of the two. What does it report?`,
      right: { value, why: `The neighbors take away ${num(s)} × (${left} + ${right}) = ${num(taken)}, and ${own} − ${num(taken)} = ${num(value)}.` },
      wrong: [
        { value: own - s * left, why: "You counted only one neighbor. There are two, and each of them holds the cell back.", mistake: "one-part-only", work: [`${own} − ${num(s)} × ${left} = ${num(own - s * left)}`] },
        { value: own + taken, why: "You added the share. Neighbors hold the cell back, so you have to subtract it.", mistake: "lost-sign", work: [`${own} + ${num(taken)} = ${num(own + taken)}`] },
        { value: own, why: "That's the light on the cell itself. But its neighbors hold it back, so it reports less.", mistake: "one-part-only", work: [`Its own light: ${own}`] },
        { value: taken, why: "That's what the neighbors take away. You still have to subtract it from the cell's own light.", mistake: "stopped-early", work: [`${num(s)} × (${left} + ${right}) = ${num(taken)}`] },
      ],
      typed: { unit: "", hint: "Add the light on the two neighbors first, then take the share." },
      solution: [`The neighbors together get ${left} + ${right} = ${left + right}.`, `The share they take away is ${num(s)} of that: ${num(s)} × ${left + right} = ${num(taken)}.`, `The cell reports ${own} − ${num(taken)} = ${num(value)}.`],
      sense: even ? "All the cells are held back equally, so the wall still looks even. Nothing stands out, because there's no edge." : left + right > 2 * own ? "On average the neighbors are brighter, so this cell is held back a lot and looks darker than it is." : "On average the neighbors aren't brighter than the cell, so it's held back only a little.",
      proof: () => evenly(own, [left, right]),
    };
  }
  if (level === 2) {
    const bright = r.pick([10, 12, 15, 16, 20, 24, 25, 30, 40]), dim = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), scene = r.pick(LIT);
    if (dim > bright * 0.8 || dim - s * (bright + dim) < 0.3 || s * (bright - dim) < 0.08 * bright) return null;
    const farBright = bright * (1 - 2 * s), farDim = dim * (1 - 2 * s), edgeBright = bright - s * (bright + dim), edgeDim = dim - s * (bright + dim), kind = r.int(1, 3);
    const rule = `Each cell reports its own light minus ${num(s)} times the light on each of its two neighbors.`, start = `${scene}. The bright side puts light ${bright} on each cell, and the dark side puts ${dim}. ${rule}`;
    if (kind < 3) {
      const isBright = kind === 1, own = isBright ? bright : dim, value = isBright ? edgeBright : edgeDim, far = isBright ? farBright : farDim, there = isBright ? "last cell on the bright side" : "first cell on the dark side";
      return {
        question: `${start} What does the ${there} report?`,
        right: { value, why: `One neighbor gets ${bright} and the other ${dim}, so it reports ${own} − ${num(s)} × (${bright} + ${dim}) = ${num(value)}.` },
        wrong: [
          { value: far, why: `That's a cell deep inside this side, with two ${isBright ? "bright" : "dark"} neighbors. At the edge, one neighbor is ${isBright ? "dark" : "bright"}.`, mistake: "one-part-only", work: [`${own} − ${num(s)} × (${own} + ${own}) = ${num(far)}`] },
          { value: own - s * (isBright ? dim : bright), why: "You only subtracted the share for the neighbor across the edge. The one on its own side holds it back too.", mistake: "one-part-only", work: [`${own} − ${num(s)} × ${isBright ? dim : bright} = ${num(own - s * (isBright ? dim : bright))}`] },
          { value: isBright ? edgeDim : edgeBright, why: `That's the cell on the other side of the edge, whose own light is ${isBright ? dim : bright}.`, mistake: "stopped-early", work: [`${isBright ? dim : bright} − ${num(s * (bright + dim))} = ${num(isBright ? edgeDim : edgeBright)}`] },
          { value: own + s * (bright + dim), why: "You added the shares. Neighbors hold a cell back, so subtract them.", mistake: "lost-sign", work: [`${own} + ${num(s * (bright + dim))} = ${num(own + s * (bright + dim))}`] },
        ],
        typed: { unit: "", hint: "Draw the row of cells. How much light does the left neighbor get, and how much does the right one get?" },
        solution: [`This cell sits right at the edge and gets ${own} itself. The neighbor on its own side gets ${own}, and the one across the edge gets ${isBright ? dim : bright}.`, `They take away ${num(s)} × (${bright} + ${dim}) = ${num(s * (bright + dim))}.`, `So it reports ${own} − ${num(s * (bright + dim))} = ${num(value)}.`, `Farther inside, a cell reports ${num(far)}, so the cell at the edge is ${isBright ? "extra bright" : "extra dark"}.`],
        sense: isBright ? "The bright side looks a little brighter right before the edge. You see a thin bright line that no light meter can find." : "The dark side looks a little darker right after the edge. You see a thin dark line that no light meter can find.",
        proof: () => evenly(own, [bright, dim]),
      };
    }
    const value = s * (bright - dim);
    return {
      question: `${start} How much more does the last bright cell report than a bright cell far from the edge?`,
      right: { value, why: `At the edge, one neighbor gets ${dim} instead of ${bright}. So ${num(s)} × (${bright} − ${dim}) = ${num(value)} less is taken away.` },
      wrong: [
        { value: edgeBright, why: "That's the report of the edge cell itself. Compare it with a cell farther inside.", mistake: "stopped-early", work: [`${bright} − ${num(s)} × (${bright} + ${dim}) = ${num(edgeBright)}`] },
        { value: bright - dim, why: "That's the step in the light. The question is about the reports on the bright side.", mistake: "stopped-early", work: [`${bright} − ${dim} = ${bright - dim}`] },
        { value: s * dim, why: "That's what the dark neighbor takes away. Compare it with what a bright neighbor would have taken away instead.", mistake: "one-part-only", work: [`${num(s)} × ${dim} = ${num(s * dim)}`] },
        { value: edgeBright - edgeDim, why: "That's the step between the last bright cell and the first dark one.", mistake: "stopped-early", work: [`${num(edgeBright)} − ${num(edgeDim)} = ${num(edgeBright - edgeDim)}`] },
      ],
      typed: { unit: "", hint: "What's different for the two cells? It's only one of their neighbors." },
      solution: [`Far inside, both neighbors get ${bright}, so the report is ${bright} − ${num(s)} × ${2 * bright} = ${num(farBright)}.`, `At the edge, the neighbors get ${bright} and ${dim}, so the report is ${bright} − ${num(s)} × ${bright + dim} = ${num(edgeBright)}.`, `The difference is ${num(edgeBright)} − ${num(farBright)} = ${num(value)}.`, `There's a shortcut. One neighbor is dimmer by ${bright - dim}, and ${num(s)} of that is ${num(value)}.`],
      sense: "The bigger the step in the light, the more the edge stands out. With no step, nothing would stand out.",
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
        ? `${who} listens to the last cell before an edge. The light is ${own} on its side and ${dim} on the other, and the cell reports ${num(report)}. What share of its light does each neighbor take away?`
        : `${who} shines an even light of ${own} on every cell of an eye, and each cell reports ${num(report)}. By itself, a cell would report ${own}. What share of its light does each of the two neighbors take away?`,
      right: { value: s, why: `The neighbors took away ${num(own - report)}, and together they get ${edge ? own + dim : 2 * own}. ${num(own - report)} / ${edge ? own + dim : 2 * own} = ${num(s)}.` },
      wrong: [
        { value: (own - report) / own, why: `You put it all on one neighbor with light ${own}, but there are two of them.`, mistake: "one-part-only", work: [`${num(own - report)} / ${own} = ${num((own - report) / own)}`] },
        { value: own - report, why: "That's how much is taken away in all. The share tells you how much for each unit of light on the neighbors.", mistake: "stopped-early", work: [`${own} − ${num(report)} = ${num(own - report)}`] },
        { value: report / (edge ? own + dim : 2 * own), why: "You used what's left. The share is about what was taken away.", mistake: "stopped-early", work: [`${num(report)} / ${edge ? own + dim : 2 * own} = ${num(report / (edge ? own + dim : 2 * own))}`] },
      ],
      typed: { unit: "", hint: "How much is missing from the report? And how much light do both neighbors get together?" },
      solution: [`Without neighbors, the cell would report ${own}. It reports ${num(report)}, so the neighbors took away ${num(own - report)}.`, `The neighbors get ${own} and ${edge ? dim : own}, which makes ${edge ? own + dim : 2 * own}.`, `The share is what they took away divided by their light: ${num(own - report)} / ${edge ? own + dim : 2 * own} = ${num(s)}.`],
      sense: "If the share were a half, an even wall would be reported as nothing at all. So it has to be less than that.",
      proof: () => solve((q) => own - q * own - q * (edge ? dim : own) - report, 0, 1),
    };
  }
  if (kind === 2) {
    const own = r.pick([10, 12, 15, 16, 20]), onLight = r.pick([18, 20, 24, 25, 30]), onDark = r.pick([0, 2, 4, 5, 6]), low = own - 2 * s * onLight, high = own - 2 * s * onDark, value = high - low, thing = r.pick(["square", "button", "coin", "ribbon"]);
    if (onLight <= own * 1.15 || onDark >= own * 0.7 || low < 0.5) return null;
    return {
      question: `Two gray ${thing}s send the same light, ${own}. One is on a light background that puts ${onLight} on the neighbors, and the other is on a dark one that puts ${onDark} on them. A cell on each ${thing} has a background neighbor on both sides, and each neighbor takes away ${num(s)} of its light. By how much do the two reports differ?`,
      right: { value, why: `On the light background: ${own} − ${num(s)} × ${2 * onLight} = ${num(low)}. On the dark one: ${own} − ${num(s)} × ${2 * onDark} = ${num(high)}. They differ by ${num(value)}.` },
      wrong: [
        { value: value / 2, why: "You counted one neighbor for each cell, but there's one on both sides.", mistake: "one-part-only", work: [`${num(s)} × (${onLight} − ${onDark}) = ${num(value / 2)}`] },
        { value: 0, why: "The light is the same, but the cells compare it with their neighbors, and the neighbors are different.", mistake: "color-in-light", work: ["The same gray, so the same report"] },
        { value: high + low, why: "You added the two reports. The question is how far apart they are.", mistake: "lost-sign", work: [`${num(high)} + ${num(low)} = ${num(high + low)}`] },
        { value: low, why: "That's the report on the light background. Compare it with the other one.", mistake: "stopped-early", work: [`${own} − ${num(s * 2 * onLight)} = ${num(low)}`] },
      ],
      typed: { unit: "", hint: "Work out both reports, each with its own two neighbors." },
      solution: [`On the light background, the neighbors take away ${num(s)} × (${onLight} + ${onLight}) = ${num(2 * s * onLight)}, so the report is ${num(low)}.`, `On the dark one, they take away ${num(s)} × (${onDark} + ${onDark}) = ${num(2 * s * onDark)}, so it's ${num(high)}.`, `The difference is ${num(high)} − ${num(low)} = ${num(value)}, even though the light is the same.`],
      sense: "So the same gray looks darker on white than on black. Try it with two pieces cut from one gray card.",
      proof: () => evenly(own, [onDark, onDark]) - evenly(own, [onLight, onLight]),
    };
  }
  if (kind === 3) {
    const share = r.pick([0.05, 0.1, 0.15, 0.2]), bright = r.pick([10, 12, 15, 20, 25, 30, 40]), dim = r.pick([2, 4, 5, 8, 10]), [where, near] = r.pick([["at a corner of the bright square", 2], ["in the middle of a side of the bright square", 3], ["deep inside the bright square", 4]] as const);
    if (dim > bright * 0.6) return null;
    const value = bright - share * (near * bright + (4 - near) * dim), inner = bright * (1 - 4 * share);
    return {
      question: `The light cells of an eye sit like the squares of a chessboard, and each is held back by four neighbors: left, right, above and below. Each neighbor takes away ${num(share)} of its light. A bright square with light ${bright} lies on a background of ${dim}. What does a bright cell ${where} report?`,
      right: { value, why: near === 4 ? `All four neighbors are bright: ${bright} − ${num(share)} × 4 × ${bright} = ${num(value)}.` : `It has ${near} bright neighbors and ${4 - near} dark: ${bright} − ${num(share)} × (${near} × ${bright} + ${4 - near} × ${dim}) = ${num(value)}.` },
      wrong: [
        { value: bright - share * (bright + (near === 4 ? bright : dim)), why: "You used two neighbors, as in a single row. On a surface there are four.", mistake: "one-part-only", work: [`${bright} − ${num(share)} × (${bright} + ${near === 4 ? bright : dim}) = ${num(bright - share * (bright + (near === 4 ? bright : dim)))}`] },
        { value: near === 4 ? bright - share * (2 * bright + 2 * dim) : inner, why: near === 4 ? "That's a cell at a corner. Deep inside, all four neighbors are bright." : "That's a cell deep inside, with four bright neighbors.", mistake: "one-part-only", work: [near === 4 ? `${bright} − ${num(share)} × (2 × ${bright} + 2 × ${dim}) = ${num(bright - share * (2 * bright + 2 * dim))}` : `${bright} − ${num(share)} × 4 × ${bright} = ${num(inner)}`] },
        { value: bright + share * (near * bright + (4 - near) * dim), why: "You added the shares. Neighbors hold a cell back, so subtract them.", mistake: "lost-sign", work: [`${bright} + ${num(share * (near * bright + (4 - near) * dim))} = ${num(bright + share * (near * bright + (4 - near) * dim))}`] },
      ],
      typed: { unit: "", hint: "Draw the cell and its four neighbors. How many of them are inside the square?" },
      solution: [`The cell itself gets ${bright}.`, `${near === 4 ? "All four neighbors are bright" : `Of its four neighbors ${near} are bright and ${4 - near} ${near === 3 ? "is" : "are"} dark`}, and together they get ${near * bright + (4 - near) * dim}.`, `They take away ${num(share)} × ${near * bright + (4 - near) * dim} = ${num(share * (near * bright + (4 - near) * dim))}.`, `So the cell reports ${bright} − ${num(share * (near * bright + (4 - near) * dim))} = ${num(value)}.`],
      sense: near === 4 ? `At a corner it would be ${num(bright - share * (2 * bright + 2 * dim))}. So the inside of the square is the quietest part, and the edges stand out.` : `Deep inside it's ${num(inner)}. Edges stand out, and corners stand out most of all.`,
      proof: () => { const board = (x: number, y: number) => (x >= 0 && x < 9 && y >= 0 && y < 9 ? bright : dim), [x, y] = near === 2 ? [0, 0] : near === 3 ? [4, 0] : [4, 4]; let sum = board(x, y); for (const [p, q] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) sum -= share * board(x + p, y + q); return sum; },
    };
  }
  const bright = r.pick([10, 12, 16, 20, 25, 30]), ratio = r.pick([0.5, 0.6, 0.75, 0.8]), dim = bright * ratio, edgeBright = bright - s * (bright + dim), edgeDim = dim - s * (bright + dim), value = edgeBright / edgeDim, light = 1 / ratio;
  // Reports with more than five digits would be rounded, and then the sums would not come out as written.
  if (edgeDim < 0.6 || value > 12 || [edgeBright, edgeDim].some((x) => Math.abs(x - round(x, 5)) > 1e-9)) return null;
  return {
    question: `Across an edge the light drops from ${bright} to ${num(dim)}, so the bright side is ${num(light)} times as bright as the dark one. Each cell reports its own light minus ${num(s)} times the light on each of its two neighbors. How many times as large is the last bright cell's report as the first dark cell's?`,
    right: { value, why: `The reports are ${bright} − ${num(s * (bright + dim))} = ${num(edgeBright)} and ${num(dim)} − ${num(s * (bright + dim))} = ${num(edgeDim)}. Their ratio is ${num(value)}.` },
    wrong: [
      { value: light, why: "That's the ratio of the light. But both sides lose the same amount, and that hurts the smaller number more.", mistake: "one-part-only", work: [`${bright} / ${num(dim)} = ${num(light)}`] },
      { value: edgeBright - edgeDim, why: "That's the difference between the two reports. The question asks how many times as large.", mistake: "stopped-early", work: [`${num(edgeBright)} − ${num(edgeDim)} = ${num(edgeBright - edgeDim)}`] },
      { value: edgeDim / edgeBright, why: "You divided the wrong way around. The bright side should come out larger.", mistake: "upside-down", work: [`${num(edgeDim)} / ${num(edgeBright)} = ${num(edgeDim / edgeBright)}`] },
    ],
    typed: { unit: "times", hint: "Each of the two cells at the edge has one bright neighbor and one dark one. So both lose the same amount." },
    solution: [`Both cells at the edge have one bright neighbor and one dark one, so both lose ${num(s)} × (${bright} + ${num(dim)}) = ${num(s * (bright + dim))}.`, `Last bright cell: ${bright} − ${num(s * (bright + dim))} = ${num(edgeBright)}.`, `First dark cell: ${num(dim)} − ${num(s * (bright + dim))} = ${num(edgeDim)}.`, `${num(edgeBright)} / ${num(edgeDim)} = ${num(value)} times as large.`],
    sense: `The light itself differs only by a factor of ${num(light)}. Holding back exaggerates the edge, as if someone had traced it with a pen.`,
    proof: () => evenly(bright, [bright, dim]) / evenly(dim, [bright, dim]),
  };
}

const TILTS = [["upright", "level"], ["level", "upright"], ["slanted, like a slash /", "upright"]] as const;
/** Cells that answer questions. */
const REPORTS: Record<Level, (Case | ((r: Random) => Case))[]> = {
  1: [
    (r) => {
      const [food, move] = r.pick([["mealworm", "wiggles it with tweezers"], ["freshly killed cricket", "dangles it on a thread"], ["small piece of meat", "swings it on a thin stick"], ["small worm that's lying still", "pulls it along slowly"]] as const), who = r.pick(PEOPLE);
      return {
        question: `${who}'s pet frog ignores a ${food} right in front of it. Then ${who} ${move}. What will the frog most likely do now?`,
        right: ["Snap at it", "Now something small and dark is moving, and the frog's eye has a special kind of fiber for that."],
        wrong: [["Keep ignoring it, because it has already seen what it is", "It hasn't seen what it is. Its eye had nothing to report until the thing moved.", "eye-is-camera"], ["Keep ignoring it until the light gets stronger", "The light isn't the problem. The question this fiber answers is about movement.", "stronger-is-bigger"]],
        solution: ["The frog's eye reports edges, changes in contrast, light getting dimmer, and small dark things that move.", "Something lying still doesn't count as food.", `As soon as ${who} moves it, the fibers for small moving things fire.`, "That's the message that makes the frog snap."],
        sense: "People who keep frogs know this well. If the food doesn't move, they have to move it.",
        because: "The food and the light are the same before and after. Only the movement is new, and that's when the frog snaps.",
      };
    },
    (r) => {
      const [event, kind, why] = r.pick([
        ["The shadow of a heron falls over the pond", "The one that reports light getting dimmer", "When a big shadow falls, the light drops all at once."],
        ["A gnat crawls across a pale leaf", "The one that reports small dark things that move", "It's small, dark, rounded and moving, and that's just what this kind asks about."],
        ["The rim of a stone stands out against the bright water, perfectly still", "The one that reports edges", "An edge is a border between light and dark, and it doesn't have to move."],
      ] as const);
      const others = ([
        ["The one that reports light getting dimmer", "Its question is about the light as a whole, and here the pond stays as bright as it was."], ["The one that reports small dark things that move", "It asks for something small, dark and moving, and not all of that is true here."],
        ["The one that reports edges", "It might have a little to say. But it asks where light and dark meet, and that's not the news here."],
      ] as const).filter(([k]) => k !== kind);
      return {
        question: `Four kinds of fiber run from a frog's eye to its brain, and each has its own question. ${event}. Which kind has the most to say about this?`,
        right: [kind, why],
        wrong: [[others[0][0], others[0][1], "one-part-only"], [others[1][0], others[1][1], "one-part-only"], ["All of them equally, since each one sends the brain its picture of the pond", "None of them sends a picture. Each answers one question and is quiet otherwise.", "eye-is-camera"]],
        solution: ["Say in a few words what's happening. Is it an edge, something small moving, a change in contrast, or the light getting dimmer?", why, `So it's this kind: ${kind.charAt(0).toLowerCase()}${kind.slice(1)}.`],
        sense: "In the frog's brain each kind ends in its own thin sheet, so the brain knows which question was answered.",
        because: "If you listened to this fiber alone, you could tell that this had happened, even without a picture.",
      };
    },
    (r) => {
      const up = r.chance(0.5), how = r.pick(up ? ["A lamp in front of a crab's eye is turned up", "The sun comes out from behind a cloud", "Someone opens the curtains of a dark room a little"] : ["A lamp in front of a crab's eye is turned down", "A thick cloud moves in front of the sun", "Someone switches off most of the lamps in a hall"]);
      return {
        question: `${how}, and the light becomes ten times ${up ? "stronger" : "weaker"}. After a moment, what has changed in the pulses that one nerve fiber sends?`,
        right: [`${up ? "More" : "Fewer"} pulses come each second, each as large as before`, "The size of a pulse never changes. How often they come tells you how strong the light is."],
        wrong: [[`Just as many come each second, but each one is ${up ? "larger" : "smaller"}`, "All the pulses in a fiber are the same size. It can't make them bigger, so it sends them more often.", "stronger-is-bigger"], [`${up ? "Ten times as many" : "Only a tenth as many"} come each second`, "Ten times the light only adds the same few pulses every time. That's how one fiber can cover such a huge range.", "grows-evenly"]],
        solution: ["A pulse is either there or it isn't, and its size is always the same.", "So the only thing left to carry the message is how often the pulses come.", `${up ? "More" : "Less"} light means ${up ? "more" : "fewer"} pulses each second. For each factor of ten in the light, about the same number is ${up ? "added" : "taken away"}.`],
        sense: "It's like a doorbell. It's always equally loud, but an impatient visitor rings more often.",
        because: "The pulse is renewed at every point along the fiber. So it would lose any special size it had at the start, but the number of pulses gets through.",
      };
    },
    (r) => {
      const [tilt, wrongTilt] = r.pick(TILTS), thing = r.pick(["bright bar", "chalk line", "lit pencil"]);
      return {
        question: `A cell in the brain listens to a row of dot reporters. The row is ${tilt}. The cell responds only when most of the row speaks up at once. Which ${thing} makes it respond?`,
        right: [`One that's ${tilt}, lying along the row`, "Then all the dots in the row are lit at once."],
        wrong: [[`One that's ${wrongTilt}, crossing the row in the middle`, "It covers only one or two dots in the row, and the others stay quiet.", "one-part-only"], [`A very bright one at any tilt, as long as it touches the row`, "Being bright doesn't help. A bar across the row still only reaches one or two dots.", "stronger-is-bigger"]],
        solution: ["The cell needs most of its dots at the same time.", `The dots lie in a row that's ${tilt}.`, "Only a line with the same tilt, in the same place, covers them all.", "So the cell picks out one tilt in one place, even though none of the dot reporters knows anything about tilts."],
        sense: "Hubel and Wiesel found cells like this by accident, when the edge of a slide moved across the cat's view.",
        because: "Slowly turn the line away from the row. It covers fewer and fewer dots, until there are only one or two, and the cell goes quiet.",
      };
    },
    (r) => {
      const [test, hold] = r.pick([["a tiny projector sits on a contact lens", "moves along with every movement of the eye"], ["a mirror on a contact lens steers a picture", "always falls on the same cells"]] as const);
      return {
        question: `In an experiment, ${test}, so that the picture ${hold}. What does the person see after a few seconds?`,
        right: ["The picture fades away", "The cells mostly report change. When nothing changes for them, they have little to say."],
        wrong: [["The picture gets clearer, because nothing shakes it anymore", "That's how a camera works. The cells in your eye need a little shaking.", "eye-is-camera"], ["The picture looks the same, as long as the light stays on", "The light does stay on, but the cells settle down when nothing changes for them.", "eye-is-camera"]],
        solution: ["A nerve fiber sends a burst of pulses when the light comes on, and then settles down.", "Normally your eye trembles a little all the time, so every cell keeps getting something new.", "Here the picture trembles along with the eye, so each cell always gets the same light.", "The reports die down, and the picture fades."],
        sense: "The blood vessels in your own retina move with your eye too, so they're always in front of the same cells. That's why you never see them.",
        because: "Shift the picture by a hair and it's back. The light was there the whole time, and only the change was missing.",
      };
    },
  ],
  2: [
    (r) => {
      const a = r.pick([5, 6, 8, 10]), step = r.pick([4, 5, 6, 7]), k = r.pick([3, 4]), light = 10 ** k, want = a + k * step;
      return {
        question: `In a weak, steady light, a nerve fiber sends ${a} pulses each second. In light ten times as strong it sends ${a + step}, and in light a hundred times as strong ${a + 2 * step}. About how many will it send in light ${num(light)} times as strong?`,
        right: [`${want}`, `Each factor of ten adds the same ${step} pulses, and ${num(light)} is ${k} of those steps.`],
        wrong: [[`${num((a + step) * (light / 10))}`, "Ten times the light doesn't give ten times the pulses. No nerve could keep up with that.", "grows-evenly", [`${a + step} × ${num(light / 10)} = ${num((a + step) * (light / 10))}`]], [`${a + (k - 1) * step}`, `Going from a hundred to ${num(light)} takes ${k === 3 ? "one more step" : "two more steps"} of ten, and you left one out.`, "one-part-only", [`${a} + ${k - 1} × ${step} = ${a + (k - 1) * step}`]]],
        solution: [`From 1 to 10 the fiber adds ${step} pulses, and from 10 to 100 it adds ${step} again.`, `So each factor of ten in the light adds ${step} pulses each second.`, `${num(light)} is ${Array(k).fill("10").join(" × ")}, so ${k} steps.`, `${a} + ${k} × ${step} = ${want} pulses each second.`],
        sense: "That's how a few dozen pulses can cover everything from dusk to bright daylight.",
        because: "Count the zeros in the strength of the light: 0, 1 and 2. If you plot the three pulse numbers against them, they lie on a straight line, and you can continue it.",
      };
    },
    (r) => {
      const when = r.pick(["You step from a dark cellar into the light", "Someone turns on the lamp above your bed", "The curtain goes up and you look at a bright stage"]);
      return {
        question: `${when}. After a second, the light is still exactly as strong as in the first moment. What about the pulses in a fiber that reports this light?`,
        right: ["There were many at first, and now there are fewer", "The fiber reports the change with a burst and the steady light with far fewer pulses."],
        wrong: [["There are as many as in the first moment, because the light is the same", "That's what a light meter would do. A nerve settles down when nothing new happens.", "eye-is-camera"], ["There aren't any more pulses, because nothing changes", "The fiber gets quieter, but not silent. A steady light still gets a steady report.", "one-part-only"]],
        solution: ["When the light comes on, the fiber sends a burst of pulses.", "Within a few tenths of a second, that drops to a lower, steady number.", "The light hasn't changed. The fiber just sends more pulses for something new than for something that lasts."],
        sense: "It's like the smell of a bakery. It's strong when you walk in, and after a while you hardly notice it.",
        because: "Turn the light up a little, and the fiber responds with a new burst. So it isn't worn out, it's just waiting for something new.",
      };
    },
    (r) => {
      const [thing, danger] = r.pick([["A beetle", "a frog"], ["A small spider", "a toad"], ["A grasshopper", "a tree frog"]] as const), prey = thing.replace(/^A (?:small )?/, "");
      return {
        question: `${thing} walks past ${danger}, notices it and stops dead. Why is that a good idea?`,
        right: [`The eye of ${danger} hardly reports small things that hold still`, `Something that doesn't move sends no signal for food. The ${prey} practically disappears.`],
        wrong: [[`${danger.charAt(0).toUpperCase()}${danger.slice(1)} takes it for dead and doesn't like the taste`, `It doesn't get that far. It doesn't notice a ${prey} that holds still, living or dead.`, "eye-is-camera"], [`It doesn't help, because the picture of the ${prey} is still in the eye`, "The picture is on the retina, but what counts is what the fibers report about it, and that's hardly anything.", "eye-is-camera"]],
        solution: [`${danger.charAt(0).toUpperCase()}${danger.slice(1)} finds food with fibers that ask: is something small and dark moving there?`, `A ${prey} standing still is small and dark, but it doesn't move.`, "So the answer is no, and nothing gets sent.", "As soon as it runs, the answer is yes."],
        sense: "Many small animals freeze when a hunter comes near, and it works on any eye that watches for movement. You too will spot a bird in a tree more easily when it moves.",
        because: "The same hunter will snap at a scrap of cloth if you pull it along. So it's the movement that counts, not what the thing is.",
      };
    },
    (r) => {
      const [big, small] = r.pick([["a large dark card", "a small dark disc"], ["the shadow of a hand", "a black button on a thread"], ["a dark cloth", "a dark bean"]] as const);
      return {
        question: `You move ${small} past a frog, and it snaps. Then you move ${big} past it in the same way, and the frog ducks instead. What does that tell you?`,
        right: ["Different fibers respond, one to small moving things and another to the light getting dimmer", "The size decides which question gets a yes, and each answer leads to its own action."],
        wrong: [["The frog has looked at both of them and thought about which one would be good to eat", "It doesn't have to think about it. The fibers sort it out in the eye, before anything reaches the brain.", "eye-is-camera"], [`The larger thing gives the same fiber a stronger signal, and that scares the frog`, "The fiber for small things doesn't send more for a big one. It goes quiet, because it only asks about small things.", "stronger-is-bigger"]],
        solution: ["The movement and the darkness are the same. Only the size is different, and yet the frog does something else.", "So the frog's eye must report the two through different fibers.", "The fiber for small, dark, moving things responds to the first and not to the second.", "The large one takes away a lot of light at once, and there's another fiber for that, the one that warns of big shadows."],
        sense: "To a frog, something small and dark is lunch, and something large and dark is a hungry bird.",
        because: "If one fiber did both, a stronger message could only mean more of the same. But ducking isn't a stronger kind of snapping.",
      };
    },
    (r) => {
      const [tilt] = r.pick(TILTS), row = r.pick([8, 10, 12]);
      return {
        question: `A line cell listens to a row of ${row} dot reporters. The row is ${tilt}. The cell responds when at least ${row - 2} of them speak up. Now a bright line with exactly the right tilt lights up the row next to this one. What does the cell do?`,
        right: ["It stays quiet, but the cell that listens to the next row responds", "Each cell takes care of one tilt in one place, and together they cover the whole view."],
        wrong: [["It responds, because the line has exactly the right tilt for it", "The tilt is only half of what it needs. The line also has to lie on its own row.", "one-part-only"], ["It responds if the line is bright enough", "A brighter line still doesn't light any of its dots.", "stronger-is-bigger"]],
        solution: [`The cell needs at least ${row - 2} of its own ${row} dots at once.`, "The line lies next to the row, so none of those dots are lit, and the cell stays quiet.", "The next row belongs to another cell. All of that cell's dots are lit, so it responds.", "So the brain can tell both the tilt and the place from which cell responds."],
        sense: "In the brain these cells are arranged in order, so neighbors in the view are neighbors in the brain too.",
        because: "If the tilt were enough, the brain would know there's a line like that, but not where. And you do see where it is.",
      };
    },
    (r) => {
      const place = r.pick(["on the stairs", "in a hallway", "in a restroom", "in a cellar"]);
      return {
        question: `The lamp ${place} is switched on by a motion sensor. You sit there very still, and after a minute it goes dark. How is that like a frog's eye?`,
        right: ["Both ask only whether something moves, not what it is", "You're sitting there in plain light, but nobody asked about that."],
        wrong: [["Both take a picture and recognize only some of the things in it", "Neither of them works with a picture. The answer comes straight from the change.", "eye-is-camera"], ["Both get tired of seeing the same thing for too long", "Wave your hand and the lamp comes right back on, no matter how long you've been sitting there.", "everyday-reason"]],
        solution: ["The sensor has one question: is anything changing in front of me?", "While you sit still, the answer is no. So for the lamp, the room is empty.", "A frog's eye has a fiber that asks the same kind of question.", "Both save a lot of work, and both can be fooled by something that holds still."],
        sense: "It's cheap to report only what changes. The eye has a hundred million light cells, but only a million fibers.",
        because: "If you swing a coat on a stick in front of the sensor, the lamp comes on, even with nobody in the room. It doesn't know what's there.",
      };
    },
  ],
  3: [
    (r) => {
      const [first, second, back] = r.pick([["left", "right", "from right to left"], ["right", "left", "from left to right"], ["upper", "lower", "upward"], ["lower", "upper", "downward"]] as const), ms = r.pick([20, 30, 50]);
      const way = { left: "From left to right", right: "From right to left", upper: "Downward", lower: "Upward" }[first], one = (which: string) => `${which === "upper" ? "an" : "a"} ${which} one`;
      return {
        question: `You build a cell from two dot reporters, ${one(first)} and ${one(second)}. The message from the ${first} dot is held back for ${ms} thousandths of a second. The cell responds only when both messages arrive together. A spot of light takes exactly ${ms} thousandths of a second to get from one dot to the other. Which movement makes the cell respond?`,
        right: [way, `The spot lights the ${first} dot first. That message waits, and it arrives just when the spot reaches the ${second} dot.`],
        wrong: [[capital(back), `Then the ${second} dot reports first. The ${first} one reports later and is held back on top of that, so the messages miss each other by ${2 * ms} thousandths of a second.`, "one-part-only"], ["Movement in either direction, because both dots are lit each time", "Both do get lit, but the cell also cares when. With the delay on one side, the two directions aren't the same.", "one-part-only"], ["A strong flash on both dots at the same moment", `Then one message comes ${ms} thousandths of a second before the other, and a stronger flash doesn't change that.`, "stronger-is-bigger"]],
        solution: [`Follow the spot. If it comes to the ${first} dot first, that message sets off and is held back for ${ms} thousandths of a second.`, `In that time the spot reaches the ${second} dot, whose message isn't held back.`, "Both arrive together, and the cell responds.", `In the other direction, the ${second} message comes first. The ${first} one starts later and is held back too, so they miss each other.`],
        sense: "There really are cells that respond only to movement in one direction. Flies use them to steer.",
        because: "Think of two friends who want to arrive at a party together. The one with the longer trip has to leave first, so only one order works.",
      };
    },
    (r) => {
      const n = r.pick([10, 12, 20]), who = r.pick(PEOPLE);
      return {
        question: `${who} listens to a single line cell. It's sending half as many pulses as it can. Can ${who} tell from this what's in its part of the view?`,
        right: ["No, a dim line at the right tilt and a bright tilted one can look alike", "One number can't tell you two things. The brain has to compare several cells, as it does with the cones."],
        wrong: [["Yes, there must be a line there that's half as bright as the brightest one", "It could just as well be a bright line that doesn't quite fit.", "one-part-only"], ["Yes, as long as you listen to the cell for a long enough time", "If you listen longer, you get the same half again. What's missing is what the other cells say.", "everyday-reason"]],
        solution: ["The cell sends fewer pulses if the line is dimmer, or if it doesn't quite lie along the row.", "Both can lead to exactly the same number of pulses.", "But there are also cells for the neighboring tilts. If the line is tilted, one of them responds more strongly.", `So with ${n} cells for ${n} tilts, the brain can tell the tilt from the brightness. One cell alone can't.`],
        sense: "It's the same with color. One kind of cone can't tell a dim light it catches well from a bright one it catches badly.",
        because: "Take any number of pulses and ask which lines could have caused it. There's always more than one, so the number alone doesn't tell you.",
      };
    },
    (r) => {
      const [shape, one, two] = r.pick([["A corner, like the letter L", "its lower end", "its left end"], ["A corner, like the upper left corner of a door", "its upper end", "its left end"], ["The letter T", "its upper end", "its middle"]] as const);
      return {
        question: `A cell listens to two line cells. One responds to a vertical line, the other to a horizontal line. The two rows meet at one point, the upright one with ${one} and the level one with ${two}. The new cell responds only when both speak up. Which shape does it pick out?`,
        right: [shape, "It lights both rows along their whole length at once. Either of its lines by itself would light only one."],
        wrong: [["A vertical line, as long as it's strong enough", "It gets one of the two line cells going. The other stays quiet, no matter how strong the line is.", "stronger-is-bigger"], ["Any line that runs through the point where the rows meet", "It would cover at most one of the two rows, and the cell needs both.", "one-part-only"]],
        solution: ["The new cell needs two answers at once.", `The first only comes from a vertical line that lies along its row, with ${one} at the meeting point.`, `The second only comes from a horizontal line with ${two} there.`, `If you draw the two lines, you get this shape: ${shape.charAt(0).toLowerCase()}${shape.slice(1)}.`],
        sense: "From dots to lines and from lines to corners, it's the same trick each time. Nobody knows for sure how far it goes.",
        because: "Take away either of the two lines, and one of the two messages is missing. So the cell waits until the whole shape is there.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} asks: "The four kinds of fiber from a frog's eye end in four thin sheets in its brain, and each sheet is a map of the view. So where do the four get put together into the picture the frog looks at?" What's the best answer?`,
        right: ["Maybe nowhere, because four answers for each place are enough to act on", "If somebody in there were looking at a picture, they would need eyes and a brain of their own."],
        wrong: [["In a fifth sheet deeper in the brain, which nobody has found so far", "Even a finished picture would only bring up the next question: who looks at it, and with what?", "eye-is-camera"], ["In the eye itself, because the four sheets are only copies of its picture", "The eye has already turned the view into answers to four questions. No whole picture ever leaves it.", "eye-is-camera"]],
        solution: ["We know there are four sheets, each with the answers from one kind of fiber, and they're lined up place by place.", "So for each place in the view, the brain has four answers right on top of each other: Is there an edge? Is something small moving? Is the contrast changing? Is it getting dimmer?", "That's all the frog needs to snap at that place, or to duck.", "It doesn't need a picture for somebody to look at, and nobody has found one."],
        sense: "How we ourselves come to see one whole scene is still an open question. The honest answer is that nobody knows.",
        because: "Suppose there were a picture in there, and a viewer. Then you'd have to explain how the viewer sees it, and you'd be back where you started.",
      };
    },
    (r) => {
      const change = r.pick(["Let it flicker", "Shift it a little every second or so", "Turn it off and on, again and again"]);
      return {
        question: "A picture is held so that it always falls on the same cells of the eye, and it has faded away. What brings it back and keeps it there?",
        right: [change, "The cells respond to change, and this keeps giving them something new."],
        wrong: [["Make it a little stronger once and leave it like that", "That's a change, so it comes back for a moment. Then the cells settle down, and it fades again.", "stronger-is-bigger"], ["Wait until the eye has had some rest", "The eye isn't tired. The cells have nothing new to report, and waiting doesn't change that.", "everyday-reason"]],
        solution: ["It faded because the light on each cell stopped changing, so the reports died down.", "So the cells need change, again and again.", `${change}, and every cell at an edge of the picture gets a new amount of light each time.`, "Normally the eye does this by itself, by trembling a little all the time."],
        sense: "The fiber in the lesson did the same thing. It sent a burst when the light came on, and then less and less.",
        because: "The picture was on the retina the whole time. So nothing steady that you add can help, only something that keeps changing.",
      };
    },
    (r) => {
      const spots = r.pick([5, 6, 7]), who = r.pick(PEOPLE);
      return {
        question: `${who} wants a cell that responds to a vertical line anywhere in a small region, not just in one place. There are ${spots} line cells for vertical lines there, side by side. How should ${who} wire the new cell?`,
        right: [`Let it listen to all ${spots} and respond when any one of them speaks up`, "Then the tilt still matters, but the exact place doesn't."],
        wrong: [[`Let it listen to all ${spots} and respond only when all of them speak up at once`, "Then it would need a whole set of lines side by side, and a single line wouldn't be enough.", "one-part-only"], ["Let it listen to one of them, but make that one more sensitive", "A line in another place still wouldn't touch that cell's row.", "stronger-is-bigger"]],
        solution: ["We want to keep the tilt, and each of the line cells already takes care of that.", "What we want to ignore is the exact place.", "A line only gets one of the cells going at a time, the one whose row it lies on.", `So one voice out of ${spots} has to be enough for the new cell. As the line moves, a different cell speaks up, but there's always one.`],
        sense: "Hubel and Wiesel found both kinds of cells, some for a line in one place and some for a line anywhere nearby.",
        because: "Slide the line slowly across the region. At any moment exactly one line cell speaks up, so the new cell only keeps responding if one voice is enough.",
      };
    },
  ],
};

const ideas: Idea[] = [
  {
    id: "focus-near", name: "How much the eye adds to focus",
    spot: "Someone looks from one distance to another, or puts on glasses, and you're asked how much stronger the eye has to get or how close something can come.",
    teach: [
      "Think of the light from one dot. When it gets to your eye it's still spreading out. If the dot is far away, the rays that reach you are practically parallel. If it's close, they come in like the ribs of a fan.",
      "Your eye has to bring all those rays together on the retina, and undoing the fan is extra work. The closer the dot, the wider the fan. One number tells you how wide it is: 1 divided by the distance in meters. At 2 m that's 0.5, at 1 m it's 1, at half a meter 2, at 25 cm 4, and at 10 cm 10.",
      "The retina doesn't move, so nothing else changes. That's the whole rule: your eye adds 1/object, and for a far mountain it adds nothing.",
      "Notice how uneven that is. Going from 1 m to 50 cm takes 1, and going from 50 cm to 25 cm takes 2. The last few centimeters take more than the whole trip from the horizon up to there.",
    ],
    see: {
      demo: { module: "lens", params: { objectDistance: 60, focalLength: 12, diverging: 0 }, sliders: ["objectDistance", "focalLength"] },
      guess: "This lens stands in for an eye. The object is 60 cm away and its image lands 15 cm behind the lens, so let that be the retina. Now move the object to 30 cm, and the image slides back to 20 cm. Do you have to make the focal length longer or shorter to bring it back to 15 cm? And how much does the power, 1/focal length, change?",
      saw: "It has to be shorter. At 10 cm the image is back at 15 cm. In meters, the power went from 1/0.12 = 8.3 to 1/0.10 = 10, so it grew by about 1.7. And 1/0.3 − 1/0.6 is 3.33 − 1.67, the same 1.7. So only the object distance decides how much you have to add.",
    },
    plan: [
      "Write every distance in meters.",
      "Find 1/object for what the eye was set to before. For something far away it's zero.",
      "Find 1/object for what it's looking at now.",
      "The change is the difference. Glasses and eye work together, so their powers add.",
      "If the question asks for a distance, turn the power around: distance = 1/power.",
    ],
    say: {
      ask: "Why does a grandfather hold the menu at arm's length, even though he can see the clock across the street sharply?",
      points: ["Something close takes a stronger eye than something far away", "For that the lens has to get rounder, and it stiffens with age", "The closer the menu, the more the eye has to add", "At arm's length it doesn't have to add much"],
      model: "The light from the far clock comes in nearly parallel, and his eye can bring it together without any effort. Light from something close is still spreading, and to undo that the lens has to get rounder. But his lens has stiffened, so it can only add a little. At arm's length, 70 centimeters away, about 1.4 per meter is enough. At 25 centimeters it would take 4, and he can't do that anymore.",
    },
    step: "Work one through",
    before: { lesson: "lenses", what: "the rule 1/object + 1/image = 1/focal length, and what the power of a lens is" },
    make: focusProblem,
  },
  {
    id: "place-in-the-eye", name: "Every part of the eye has its own job", concept: true,
    spot: "You see something with one part of the eye and not with another, like a faint star, a letter off to the side, or a dot that disappears.",
    teach: [
      "Think of a village where every house has its own phone, and a big camp where a hundred tents share one. A call from the village tells you exactly which house it came from. A call from the camp only tells you that something's going on there. But if someone in every tent is whispering, the camp's one phone carries a hundred whispers at once, and you can hear them.",
      "The center of your eye is the village. It has only cones, each with almost its own line, so it's sharp and sees color, but it needs good light. Farther out is the camp. A hundred or more rods share one line there, so the view is blurry and has no color, but it picks up the faintest light.",
      "And in one place there's nothing at all. The cable of fibers has to get out of the eye, and it leaves no room for light cells. Nothing tells you about this hole. The other eye covers it, or your brain fills it in with whatever is around it.",
    ],
    see: {
      demo: { plot: "adapt" },
      guess: "The graph shows the weakest light that cones and rods can notice as your eyes get used to the dark. Each step up the side is a factor of ten. The center of your eye has only cones. After 40 minutes, how many times more light does the center need than a place full of rods: twice, ten times, or far more?",
      saw: "The cones stop improving near 3, and the rods keep going almost down to 0. Three steps of ten would be a factor of a thousand, and it isn't far from that. So a faint star that your rods see easily doesn't exist for the center. Look a little to the side.",
    },
    plan: [
      "Ask where in the eye the light lands: in the center, off to the side, or where the cable leaves.",
      "The center has cones with their own lines. It's good for detail and color, and useless in very faint light.",
      "The sides have rods that share lines. They're good for faint light and movement, and useless for detail.",
      "Where the cable leaves, nothing gets reported. The brain or the other eye fills it in.",
    ],
    say: {
      ask: "Why does a faint star disappear when you look straight at it?",
      points: ["If you look straight at it, its light lands in the very center of the eye", "There are only cones there, and they need more light", "The rods around the center are far more sensitive, and many share one line", "So look a little to the side"],
      model: "When I look straight at the star, its light falls on the very center of my eye. There are only cones there, and they need far more light than a faint star gives. The rods are around the center. Each one can respond to a single photon, and many of them share a line, so they pick up even a little light. If I look slightly to the side of the star, its light lands on them, and it's back.",
    },
    step: "Shared lines",
    before: { lesson: "color", what: "rods and cones, and what happens to colors at dusk" },
    make: fromCases(PLACES),
  },
  {
    id: "half-views", name: "Each side of the brain gets half the view", concept: true,
    spot: "It's about left and right, eyes and sides of the brain: an injury, a cut nerve, or where in the brain something you see is handled.",
    teach: [
      "Look straight ahead, and let the point you're looking at divide the world. Everything to the right of it is one half, and everything to the left is the other. Each of your eyes sees both halves, as you can check by covering one.",
      "Now follow the light. All the rays cross in the pupil, so the right half of the world lands on the left half of the retina, in both eyes. Then follow the wires. The left halves of both retinas send their fibers to the left side of the brain, and the right halves send theirs to the right side.",
      "So the light switches sides in the pupil, but the wires keep left on the left and right on the right. To do that, half of them have to cross, the ones that come from next to the nose. In the end, the left side of the brain has the right half of the world.",
      "That's why it matters so much where an injury is. In front of the place where the cables meet, it costs you one eye. Behind it, it costs you half the world in both eyes.",
    ],
    see: {
      demo: { module: "lens", params: { objectDistance: 40, focalLength: 10, diverging: 0 }, sliders: ["objectDistance"] },
      guess: "You can see how light switches sides with any lens. Let this one be your eye, and let the place of the image be the retina. The beetle stands on the middle line, with its head on top. Where will the head be in the image, above the line or below it? And will that change if you bring the beetle from 40 cm to 20 cm?",
      saw: "It's below the line both times. At 40 cm the image is a third of the size, at 20 cm it's full size, and it's always upside down. Now imagine turning the whole picture on its side, so that up becomes right. Then whatever is on the right lands on the left. The wires don't switch it back, because the left half of the retina reports to the left side of the brain.",
    },
    plan: [
      "Say which half of the view it is, not which eye.",
      "Send the light through the pupil. Right lands on the left and up lands at the bottom, in both eyes.",
      "Then follow the fibers. The left halves of the retinas go to the left side of the brain, and the right halves to the right.",
      "For an injury, ask whether it's in front of the place where the cables meet, right at it, or behind it.",
    ],
    say: {
      ask: "Somebody had a stroke at the back of the brain on the left. Would it help to look with the other eye?",
      points: ["Neither eye is damaged", "The left side of the brain gets the right half of the view from both eyes", "So the right half is missing with either eye", "Turning the head helps, but switching eyes doesn't"],
      model: "No, because both eyes are fine. The left side of the brain gets the right half of the view, and it gets it from both eyes. So no matter which eye is open, everything to the right of the point you're looking at is missing. What does help is turning your head or your eyes farther to the right, because that moves things from the missing half into the healthy one.",
    },
    step: "The wires cross",
    before: { lesson: "lenses", what: "how a lens makes an image that's upside down" },
    make: fromCases(HALVES),
  },
  {
    id: "photon-pairs", name: "When do two photons meet?",
    spot: "A few things land at random in many places, and you're asked how often two of them share one. Or you need a small percentage of something.",
    teach: [
      "Drop two grains of rice on a chessboard without looking. It doesn't matter which square the first one lands on. The second one could land on any of the 64, and only one of those is taken. So the chance that they share a square is 1 in 64.",
      "Now drop a third. It could meet the first or the second. Three grains make three pairs, and each pair has its own 1 in 64. Four grains make six pairs, and ten make forty-five. The number of pairs grows much faster than the number of grains, because every new grain can meet all the ones that are already there.",
      "To count them, let everybody shake hands. Each of 10 people shakes 9 hands, which makes 90. But that counts every handshake twice, once for each person, so there are 45.",
      "And that's how you can test the eye. If a rod needed two photons, you could only see the few flashes in which two of them meet. But people see far more than that, so one photon is enough.",
    ],
    plan: [
      "Ask how many hits really count. Often only a small fraction gets caught.",
      "Count the pairs: pair each one with all the others, and take half.",
      "Give each pair its chance, 1 divided by the number of places.",
      "Pairs times chance is the average for one try. Multiply that by the number of tries.",
      "If three have to meet, count groups of three and use the chance twice.",
    ],
    say: {
      ask: "How could people in the 1940s find out that a single photon is enough for a rod, without opening up an eye?",
      points: ["They used flashes so weak that rods caught only about 10 photons", "Those were spread over about 500 rods", "Two of them share a rod in only about 9 of 100 flashes", "People saw the flashes much more often, so a rod can't need two"],
      model: "They made flashes so weak that only about ten photons were caught, spread over some five hundred rods. If each rod needed two photons, two of the ten would have to land in the same rod. There are 45 pairs, and each has one chance in 500, so that happens in only about 9 of 100 flashes. But people saw flashes like these more than half the time. So one photon must be enough to set off a rod.",
    },
    step: "Counting photons with your eyes",
    before: { lesson: "probability", what: "how to count chances, and why there are more pairs than you'd think" },
    make: photonProblem,
  },
  {
    id: "best-tube", name: "Two blurs, one best width",
    spot: "You get to choose the width of an opening or a tube. Too wide is bad, too narrow is bad, and the wavelength plays a part.",
    teach: [
      "Think of a crew carrying bricks up a hill. With only a few people it takes forever, because each of them has to go many times. With too many, they get in each other's way. The best number is somewhere in between. It's like that whenever one problem shrinks while another one grows.",
      "For an insect's tubes, the two problems are blurs. On an eye of radius r, a tube of width d covers an angle d/r, so wide tubes make coarse dots. And light of wavelength λ going through a width d spreads by about λ/d, so narrow tubes make smeared dots.",
      "Take r = 2,500 and λ = 0.4, in millionths of a meter. With d = 10 the blurs are 0.004 and 0.04, which makes 0.044 radians. With d = 100 they're 0.04 and 0.004, so it's 0.044 again. Both are equally bad, for opposite reasons. In between, at about 32, both blurs are 0.0126, and together that's only 0.025.",
      "So the best place is where the two are equal: d/r = λ/d, or d² = λ r. The same idea gives you the best hole for a camera without a lens, and the best width for a laser beam that has to go a long way.",
    ],
    see: {
      demo: { plot: "beeeye" },
      guess: "Set the radius of the eye to 1 mm, and read off the best width and the smallest angle in light of 400 nanometers. Then make the eye 4 times as large, 4 mm. Will its best tubes be 4 times as wide? And will it see 4 times as sharply?",
      saw: "The best width goes from 20 to 40 millionths, so it only doubles. The smallest angle goes from 2.3° to 1.1°, so the eye is only twice as sharp. Both go with the square root of the radius. That's why no insect sees as sharply as you do: its eye would have to be enormous.",
    },
    plan: [
      "Name the two blurs, one that grows with the width and one that shrinks.",
      "Put all the lengths in one unit.",
      "At the best width the two are equal. For the eye, that gives d² = λ r.",
      "Take the square root. If the question asks for an angle, add the two equal blurs.",
      "Check your answer: longer waves or a larger eye should give wider tubes.",
    ],
    say: {
      ask: "If narrow tubes give finer dots, why doesn't a bee have the narrowest tubes nature can make?",
      points: ["Light is a wave, and it spreads when it goes through a narrow opening", "The narrower the tube, the more it spreads", "Then each tube also sees what its neighbors are looking at", "The best width is where both blurs are equal, d² = λ r"],
      model: "Narrower tubes do give you finer dots. But light is a wave, and waves spread when they go through a narrow opening. The narrower the tube, the more they spread, and soon each tube also sees what its neighbors are looking at. So there are two blurs, one that shrinks and one that grows. The best width is where they're equal, and a bee's tubes are close to that.",
    },
    step: "An eye made of tubes",
    before: { lesson: "diffraction", what: "why light spreads behind a narrow opening, by an angle of about λ/d" },
    make: tubeProblem,
  },
  {
    id: "color-compares", name: "Color is a comparison",
    spot: "You're given the signals of the red, green and blue cones, or some cones have gotten tired, and you're asked what color something seems to have.",
    teach: [
      "Think of a seesaw. It doesn't tell you how heavy the kids are, only which side is heavier. The first color cell is a seesaw with the red cones on one side and the green cones on the other. If it tips toward red the light looks reddish, and if it tips toward green it looks greenish. It can't tip both ways at once, so there's no reddish green.",
      "The second cell is a seesaw too. Red and green sit together on one side, and blue is on the other, counted twice so that it can balance the two of them. It tips toward yellowish or toward bluish.",
      "White is the light that leaves both seesaws level, and how strong it is doesn't matter. Take 10, 10, 10 or 3, 3, 3, and you get zero and zero both times.",
      "Now tire one kind of cone by staring at a color. Its side of the seesaw gets lighter. When you look at white, the seesaw tips away from the color you stared at, even though the light is still white. So color isn't in the light. It's in the comparison.",
    ],
    see: {
      demo: { widget: "mixer" },
      guess: "The red and the green lamp are all the way up and the blue one is off, so the middle is yellow. Stare at the middle for half a minute without moving your eyes. Then turn the blue lamp all the way up. Now all three are equal, so the middle should be white. What tint do you expect in the first few seconds?",
      saw: "At first the middle looks bluish, and then it fades to plain white. Your red and green cones were tired. Say they gave 7 instead of 10. Then the second cell reports 7 + 7 − 20 = −6, and that's bluish. The lamps didn't change in those seconds, but your cones did.",
    },
    plan: [
      "Write down what each kind of cone says now: red, green, blue. If some cones are tired, change their signal first.",
      "First cell: red minus green. Above zero is reddish, below zero is greenish.",
      "Second cell: red plus green minus twice blue. Above zero is yellowish, below zero is bluish.",
      "Put the two together. If both are zero, it's white or gray.",
      "Check your answer: after staring, the tint should lean toward the opposite of what you stared at.",
    ],
    say: {
      ask: "You stare at a green parrot for a minute, and then you see a pinkish parrot on the white wall. Where does it come from?",
      points: ["The wall sends plain white light", "The green cones in that place are tired and respond less", "The brain compares the cones, and now some green is missing", "White with less green looks reddish and a little bluish, which is pink"],
      model: "The wall sends the same white light from everywhere. But where the parrot was, my green cones have been working hard, and now they respond less. My brain doesn't measure the light, it compares the cones. In that place red and blue now outweigh green, and that's what pink is: white with some green missing. The parrot moves when I move my eyes, because it's in me and not on the wall.",
    },
    step: "Opposites in numbers",
    before: { lesson: "color", what: "the three kinds of cones, and why a color is three numbers" },
    make: colorProblem,
  },
  {
    id: "edge-cells", name: "Neighbors hold each other back",
    spot: "A row of cells gets light, neighbors each take a share away, and you're asked what one of the cells reports, usually near an edge.",
    teach: [
      "Imagine people standing in a row, each with a number to call out. Before they call, they each subtract a tenth of their left neighbor's number and a tenth of their right neighbor's. If everybody has 10, they all call out 8, and nobody stands out.",
      "Now give the left half 10 and the right half 5. Deep in the left half it's still 8. But the last person with a 10 has a neighbor with only 5, who takes away just half a point, so the call is 10 − 1 − 0.5 = 8.5. The first person with a 5 has a neighbor with 10, and calls 5 − 1 − 0.5 = 3.5. Everyone else on that side calls 4.",
      "So the calls go 8, 8, 8.5, 3.5, 4, 4. The step at the border has grown from 4 to 5. Nobody in the row knows anything about edges, because they only look left and right. But if you're listening, the edge is what stands out.",
    ],
    see: {
      demo: { plot: "edges" },
      guess: "Set the dark side to 8, so the light drops by only a fifth, from 10 to 8. Then set the share to 0.2. Will the two cells at the edge also differ by a fifth, or by more?",
      saw: "They report 6.4 and 4.4. The second is almost a third less than the first, although it gets only a fifth less light. Both sides lose the same amount, so the step stays as large as it was while the numbers get smaller. That makes a faint edge clearer.",
    },
    plan: [
      "Draw the cell and its neighbors, and write down how much light each one gets.",
      "Add up the light on all the neighbors. There are two in a row and four on a surface.",
      "Multiply by the share, and subtract that from the cell's own light.",
      "To see if the cell stands out, do the same for one far from the edge and compare.",
    ],
    say: {
      ask: "Why do you see a thin bright line along the edge of a shadow, even though a light meter can't find one?",
      points: ["Each cell is held back by its neighbors", "Next to the shadow, one neighbor is dark and holds back less", "So the last bright cell reports more than the others on its side", "The line is in the report, not in the light"],
      model: "Each cell in my eye is held back a little by the cells next to it, and bright neighbors hold it back more than dark ones. In the middle of the bright side both neighbors are bright. But right at the shadow one of them is dark, so it holds back less. That's why the last bright cell reports more than all the others, and I see a bright line. The light meter measures the light, but what I see is the report.",
    },
    step: "Quiet, please",
    make: edgeProblem,
  },
  {
    id: "cells-ask", name: "Cells ask questions", concept: true,
    spot: "An animal or a nerve cell responds to one thing and not to another, like movement, a line at one tilt, or a light that has just come on.",
    teach: [
      "Think of a night guard with a few rules on a card: call if a door opens, call if a light goes out, call if something small runs across the floor. The guard doesn't send you a movie of the night. You just get a few calls, and each one means one thing. You never hear about everything that stood still.",
      "The fibers from an eye work like that. Each has its own question, like whether there's an edge, or whether something small and dark is moving. If the answer is yes, it sends pulses. They're all the same size, so only the number of pulses each second can tell how strong the light is. And if nothing changes, it sends fewer and fewer until it settles.",
      "The brain builds harder questions out of simple ones. A cell that listens to a row of dots and needs most of them at once is asking: is there a line here, at this tilt? A cell that listens to two cells like that can ask for a corner. And the answer depends on the pattern, not on how strong the light is.",
    ],
    see: {
      demo: { plot: "fiber" },
      guess: "Set the light to step 1, ten times the weakest, and read off the pulses once they've settled. Then go to step 3, where the light is a hundred times stronger. Will the fiber send a hundred times as many pulses?",
      saw: "It settles at 14 pulses a second for the first light and at 26 for the second. So a hundred times the light doesn't even double the pulses. Each factor of ten just adds 6. And both times, right when the light comes on, there's a burst with two and a half times as many.",
    },
    plan: [
      "Say what question the cell asks, and list everything it needs: place, tilt, size, movement.",
      "Look at what's in front of it, and check every item on that list.",
      "If something on the list is missing, strong light can't make up for it.",
      "If something holds still or stays the same, expect little or nothing.",
    ],
    say: {
      ask: "Can a frog really starve in the middle of a pile of fresh flies?",
      points: ["Its eye doesn't send a picture to its brain", "One kind of fiber reports small dark things that move", "Dead flies are small and dark, but they don't move", "So its brain never hears about any food"],
      model: "Yes, if the flies are dead and lie still. The frog's eye doesn't send a picture. It sends answers to a few questions, and the one that means food is: is something small and dark moving there? Dead flies don't move, so the answer is no, and the brain never hears about them. But if you pull one along on a thread, the frog snaps right away.",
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
      idea: "place-in-the-eye", level: 1, options: [{ mistake: "eye-is-camera", work: ["If there were a big hole, I would have noticed it."] }, null, { mistake: "eye-is-camera", work: ["I don't see a hole, so I don't have one."] }],
      solution: ["The cable of nerve fibers has to leave the eye somewhere, and in that place there are no light cells. It's like that in every eye.", "So no report comes from there. That's not the same as a report that says \"dark\", and that's why you don't see a black spot.", "With both eyes open, the other eye sees whatever falls into the hole, because the two holes are in different parts of the view.", "With one eye closed, the brain fills the place in with whatever is around it."],
      sense: "The hole is about 5.5° wide, and the Moon is only half a degree. You would notice something that big if the brain didn't fill it in.",
    },
    // You look from the far mountain to a book 25 cm away. How much must the power grow?
    kkmfli: {
      idea: "focus-near", level: 1,
      typed: [
        { value: 0.04, why: "You put in the distance in centimeters. For an answer per meter it has to be in meters, 0.25.", mistake: "lost-unit", work: ["1/25 = 0.04"] },
        { value: 0.25, why: "That's the distance in meters. The power is one over it.", mistake: "upside-down", work: ["25 cm = 0.25 m"] },
        { value: 3, why: "That's the step from the friend at 1 meter to the book. But the question starts from the mountain, where the eye adds nothing.", mistake: "one-part-only", work: ["1/0.25 − 1/1 = 4 − 1 = 3"] },
        { value: 25, why: "That's the distance in centimeters. The power depends on one over the distance.", mistake: "stopped-early", work: ["The book is 25 cm away."] },
      ],
      solution: ["The power of the eye is 1/object + 1/image. The retina doesn't move, so 1/image stays the same.", "So the whole change comes from 1/object.", "The mountain is so far away that 1/object is practically zero.", "For the book it's 1/0.25 = 4, with the distance in meters. So the power has to grow by 4 per meter."],
      sense: "For the friend at 1 meter it was 1. The book is 4 times as close, so it takes 4 times as much.",
    },
    // You look straight at a faint star and it vanishes. Why?
    "1wo1rap": {
      idea: "place-in-the-eye", level: 1, options: [null, { mistake: "everyday-reason", work: ["It's tiring to look so hard at something."] }, { mistake: "everyday-reason", work: ["Stars twinkle, so maybe it went out for a moment."] }],
      solution: ["When you look straight at something, its light falls on the very center of the retina.", "There are only cones there, and they need much more light than a faint star gives.", "The rods are far more sensitive, but they're outside the center.", "So you see the star with the part beside the center and lose it in the center itself. Look a little to the side and it comes back."],
      sense: "You can do it again and again. Look straight at it and it's gone, look to the side and it's back. A tired eye or a flickering star wouldn't follow your gaze like that.",
    },
    // 10 photons land at random on 500 rods: percent of flashes with two in one rod.
    "1v4dnib": {
      idea: "photon-pairs", level: 2,
      typed: [
        { value: 2, why: "You compared the 10 photons with the 500 rods. But it takes two to share a rod, and there are 45 pairs.", mistake: "photons-not-pairs", work: ["10 / 500 = 0.02 = 2%"] },
        { value: 0.09, why: "That's the fraction. To get a percent, multiply it by a hundred.", mistake: "lost-unit", work: ["45 / 500 = 0.09"] },
        { value: 11.1, why: "You divided the wrong way around. More rods should make sharing rarer.", mistake: "upside-down", work: ["500 / 45 = 11.1"] },
        { value: 18, why: "10 × 9 = 90 counts every pair twice, once from each photon. There are 45.", mistake: "stopped-early", work: ["10 × 9 = 90", "90 / 500 = 0.18 = 18%"] },
        { value: 0.2, why: "That's the chance for one particular pair. But there are 45 of them, and any one will do.", mistake: "one-part-only", work: ["1 / 500 = 0.002 = 0.2%"] },
      ],
      solution: ["Take one pair of photons. The first lands in some rod, and the second has 1 chance in 500 to land in the same one.", "With 10 photons there are 10 × 9 / 2 = 45 pairs, and each has this chance.", "Together that's about 45 / 500 = 0.09.", "As a percent that's 9%. So only about 9 of 100 flashes would put two photons into one rod."],
      sense: "The exact value is a little less, 8.7%, because sometimes two pairs share a rod in the same flash. But people saw the flash more than half the time, so either way one photon must be enough.",
    },
    // After an injury to the back of the brain on the left side, what does a person lose?
    fepnht: {
      idea: "half-views", level: 1, options: [{ mistake: "one-eye-one-side", work: ["Left side of the brain, so left eye"] }, { mistake: "one-eye-one-side", work: ["The wires cross, so the left side of the brain belongs to the right eye."] }, null],
      solution: ["The left halves of both retinas send their fibers to the left side of the brain.", "The lens flips the picture, so the left half of each retina sees what's on the right.", "That means the left side of the brain handles the right half of the view, from both eyes.", "If it's injured, that half is missing, no matter which eye is open."],
      sense: "Neither eye was hurt, so neither eye can be blind. What's missing has to be something both eyes share.",
    },
    // A small fly has eyes of radius 1 mm. Best width of its tubes for 0.4 millionths of a meter?
    cmujhu: {
      idea: "best-tube", level: 1,
      typed: [
        { value: 400, why: "400 is the square of the width. You still have to take the root.", mistake: "stopped-early", work: ["0.4 × 1,000 = 400"] },
        { value: 11.7, why: "In the graph, the eye with a radius of 3 mm had tubes of 35. You took a third of that, but the width only goes as the square root of the radius.", mistake: "grows-evenly", work: ["35 / 3 = 11.7"] },
        { value: 0.632, why: "You put in the radius as 1. In millionths of a meter it's 1,000.", mistake: "lost-unit", work: ["√(0.4 × 1) = 0.632"] },
        { value: 50, why: "You divided the radius by the wavelength. But longer waves spread more and need wider tubes, so you have to multiply.", mistake: "upside-down", work: ["√(1,000 / 0.4) = 50"] },
      ],
      solution: ["There are two blurs. The angle between neighboring tubes is d/r, and the light spreads by about λ/d.", "One grows with d and the other shrinks, and their sum is smallest when they're equal: d/r = λ/d.", "That gives d² = λ r = 0.4 × 1,000 = 400, with both lengths in millionths of a meter.", "d = √400 = 20 millionths of a meter."],
      sense: "You can check it: 20/1,000 = 0.02 and 0.4/20 = 0.02. The two blurs are equal, as they should be.",
    },
    // Why can't a bee's eye have extremely narrow tubes for sharper sight?
    ouxrrv: {
      idea: "best-tube", level: 1, options: [{ mistake: "everyday-reason", work: ["Thin things break easily."] }, { mistake: "everyday-reason", work: ["More walls between the tubes mean more weight."] }, null],
      solution: ["Narrower tubes really would give finer dots.", "But light is a wave, and when it goes through a narrow opening it spreads by an angle of about λ/d.", "The narrower the tube, the larger that angle, so each tube also sees what its neighbors are looking at.", "So below a certain width, the picture gets worse again. That's diffraction setting the limit."],
      sense: "Try d = λ. Then the light spreads by about one radian, or 57°, and an eye like that could hardly tell the sky from the ground.",
    },
    // Stare at a bright red patch, then look at a white wall. A patch of bluish green. Why?
    rlm90s: {
      idea: "color-compares", level: 2, options: [{ mistake: "color-in-light", work: ["The red is still in my eye and has turned into its opposite."] }, null, { mistake: "everyday-reason", work: ["Walls reflect the light of things around them."] }],
      solution: ["While you stare, the red cones in that place work hard and get tired. Say they now give 6 where they should give 10.", "The wall sends white light, so you get 6 from the red cones, 10 from the green and 10 from the blue.", "The first cell says 6 − 10 = −4, which is greenish. The second says 6 + 10 − 20 = −4, which is bluish.", "So you see a bluish green, even though the light is white. It fades once the cones have recovered."],
      sense: "Move your eyes and the patch moves with them, so it's in you and not on the wall.",
    },
    // The blue cones answer 7, red and green 10. What does the second cell report on white paper?
    "13u5uos": {
      idea: "color-compares", level: 2,
      typed: [
        { value: 13, why: "The blue counts twice. If it counted only once, fresh eyes would get 10 for plain white paper and see it as yellow.", mistake: "one-part-only", work: ["10 + 10 − 7 = 13"] },
        { value: -6, why: "The size is right, but the sign is flipped. It's red plus green, minus twice blue.", mistake: "lost-sign", work: ["2 × 7 − 10 − 10 = −6"] },
        { value: 0, why: "That's what fresh eyes report for white. But the blue cones only give 7 now.", mistake: "color-in-light", work: ["White has no color: 10 + 10 − 2 × 10 = 0"] },
        { value: 34, why: "You added the blue. It has to balance the other two, so it gets subtracted.", mistake: "lost-sign", work: ["10 + 10 + 14 = 34"] },
        { value: 3, why: "That's how much weaker the blue cones have gotten. But the report counts the blue twice.", mistake: "stopped-early", work: ["10 − 7 = 3"] },
      ],
      solution: ["Write down the three signals now: red 10, green 10, blue 7.", "The second cell adds red and green and subtracts the blue twice: 10 + 10 − 2 × 7.", "20 − 14 = 6.", "That's above zero, so the paper looks yellowish where the blue patch was."],
      sense: "Fresh eyes would give 20 − 20 = 0. The blue has lost 3, and it counts twice, so that makes 6.",
    },
    // Light 20 and 10, share 0.2: what does the last bright cell report?
    "1aae4f1": {
      idea: "edge-cells", level: 2,
      typed: [
        { value: 12, why: "That's a cell far inside the bright side, with two bright neighbors. At the edge, one neighbor gets only 10.", mistake: "one-part-only", work: ["20 − 0.2 × (20 + 20) = 12"] },
        { value: 18, why: "You counted only the dark neighbor. The bright one on the other side holds the cell back too.", mistake: "one-part-only", work: ["20 − 0.2 × 10 = 18"] },
        { value: 26, why: "You added the shares. Neighbors hold a cell back, so subtract them.", mistake: "lost-sign", work: ["20 + 0.2 × 30 = 26"] },
        { value: 6, why: "That's what the neighbors take away. You still have to subtract it from the cell's own 20.", mistake: "stopped-early", work: ["0.2 × (20 + 10) = 6"] },
        { value: 4, why: "That's the first cell on the dark side, whose own light is 10.", mistake: "stopped-early", work: ["10 − 0.2 × (20 + 10) = 4"] },
      ],
      solution: ["The last bright cell gets 20 itself. Its neighbor on the bright side gets 20, and the one across the edge gets 10.", "They take away 0.2 × (20 + 10) = 6.", "So it reports 20 − 6 = 14.", "A cell deep inside the bright side reports 20 − 0.2 × 40 = 12, so the one at the edge stands out by 2."],
      sense: "It should be more than 12, because the dark neighbor holds it back less.",
    },
    // A hungry frog sits among fresh flies that are dead and lie perfectly still.
    socx4s: {
      idea: "cells-ask", level: 1, options: [null, { mistake: "eye-is-camera", work: ["The flies are right in front of its eyes, so it sees them."] }, { mistake: "eye-is-camera", work: ["It sees them and can tell that they're dead."] }],
      solution: ["The frog's eye doesn't send a picture. It sends answers to a few questions.", "The one that means food comes from fibers that ask: is something small and dark moving there?", "The flies are small and dark, but they don't move, so these fibers stay quiet.", "The brain never hears about any food, and the frog does nothing."],
      sense: "If you pull one of the flies along on a thread, the frog snaps it up right away. So the frog is hungry and the fly is fine. Only the movement was missing.",
    },
    // A cell listens to a row of dot reporters along a vertical line and needs most of them at once.
    "1ipm900": {
      idea: "cells-ask", level: 1, options: [{ mistake: "one-part-only", work: ["The bar does touch the row."] }, null, { mistake: "stronger-is-bigger", work: ["If it's bright enough, the cell has to notice."] }],
      solution: ["The cell needs most of the dots in its row at the same time.", "A level bar crosses the row and covers only one or two dots, which isn't enough.", "A tiny spot covers one dot, no matter how bright it is.", "An upright bar lying on the row covers all the dots at once, so only this one makes the cell respond."],
      sense: "If brightness could make up for the missing dots, the cell couldn't tell the brain anything about lines anymore.",
    },
  },
};
