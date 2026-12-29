/** Modes: what the coach knows about the lesson. See README.md in the folder above. */
import { moving, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, CHARGE, ELECTRON, G_EARTH, many, num, PLANCK, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "loop-is-wave", habit: "names", name: "Took a loop for a whole wave",
    thinking: "A loop looks complete. It starts at a point that stays still, swells, and ends at another one. So it's natural to count it as one wave.",
    why: [
      "Draw one wave on paper and it goes up, down and back to the line, so it has a hill and a valley. A loop is only the hill. A moment later it's the valley, but it's never both at once.",
      "You can also check it with time. In one full swing, a wave moves forward by one wavelength. In the lowest mode of a string, a hump runs to one end and back during that swing, and that's twice the length of the string. So the wave must be twice as long as the string.",
    ],
    fix: "Count half waves. The nodes, the points that stay still, are λ/2 apart, and the string has to hold a whole number of those pieces.",
    always: "One loop is half a wave.",
  },
  {
    id: "wrong-ends", habit: "limits", name: "Used the rule for different ends",
    thinking: "The formulas for a string held at both ends and for a pipe with one open end look almost the same. You used one that's right, but it belongs to something with different ends.",
    why: [
      "At a held end the wave can't move, and at a free end it swings the most. So with two held ends the string holds 1, 2 or 3 whole loops. If one end is free, the last loop is cut in half, and you get ½, 1½ or 2½.",
      "You can hear the difference. Blow across the top of an open drinking straw, then close the far end with your finger. The note drops to about half the frequency, though the straw is as long as before.",
    ],
    fix: "Look at both ends before you pick a formula. If they're alike, count half waves: f = n c/(2L). If one is held and one is free, count quarter waves: f = n c/(4L), with n odd.",
    always: "Ask what each end does, and then choose the rule.",
  },
  {
    id: "echo-unturned", habit: "direction", name: "Flipped the echo the wrong way",
    thinking: "A ball that bounces off a wall is still the same ball, so you'd expect a hump to come back as the same hump. Or you remembered that something gets flipped, and matched it with the wrong kind of end.",
    why: [
      "All you need to ask is what the end is allowed to do. If it's tied down, the hump coming in and the echo going out have to cancel there at every moment, and that only works if the echo is upside down.",
      "If the end is free, nothing holds it back. The hump and its echo add up there, and the end jumps twice as high as the hump, so this echo is right side up. You can try both with a rope, once tied to a door handle and once hanging loose.",
    ],
    fix: "At a held end the two must cancel, so the echo is upside down. At a free end they add, so it's right side up.",
    always: "A held end flips the echo, and a free end doesn't.",
  },
  {
    id: "front-on-page", habit: "viewpoint", name: "Judged the front by the page",
    thinking: "On paper the echo is the hump with left and right swapped. From there it's a short step to saying that the back has become the front.",
    why: [
      "Think of a train going around a turning loop. On the map it comes in pointing right and goes out pointing left, but the engine is in front the whole time.",
      "The steep front of a hump gets to the wall first, so it's also the first to turn back. On the page the steep side has moved from the right to the left, and left is exactly where the echo is going.",
    ],
    fix: "Forget left and right, and ask which part got to the wall first. That part also leads on the way back.",
    always: "What gets there first leaves first.",
  },
  {
    id: "any-pattern", habit: "limits", name: "Thought any pattern would do",
    thinking: "You can shake a rope at any rhythm you like, and it moves. So it seems that every rhythm and every number of loops should be possible.",
    why: [
      "Shake a rope while a friend holds the other end. At most rhythms you get a restless jumble and your hand works hard. At a few rhythms the rope suddenly swings wide and calm with hardly any effort. Those are the modes, and nothing in between keeps going on its own.",
      "Two and a half loops would need the far end to swing the most, and that's the very end your friend is holding.",
    ],
    fix: "Ask what each end demands, and check whether this wave can satisfy both of them at once.",
    always: "A mode has to fit at both ends.",
  },
  {
    id: "like-a-string", habit: "picture", name: "Treated it like the simplest case",
    thinking: "The simplest case is the one you know best: the string with its 1, 2, 3, the square drum, or two pendulums that are exactly alike. So it seems natural that a drum, a chain, an electron or an unequal pair does the same thing.",
    why: [
      "On a drum the wave has to fit in two directions at once. If you double only one of the two numbers, the wave gets shorter in only one direction. So the frequency goes up, but it doesn't double.",
      "An electron in a box is different again. A wave half as long also moves twice as fast, so its frequency is four times as high and the energies go as 1, 4, 9. All these things have in common is that only certain patterns fit.",
    ],
    fix: "Keep the idea that a trapped wave has to fit, but work out the frequencies again from the shape and from how fast each wave moves.",
    always: "Every trapped wave has to fit, but 1, 2, 3 belongs to strings.",
  },
  {
    id: "added-directions", habit: "adding", name: "Added the two directions like plain numbers",
    thinking: "There's a part along one side and a part along the other, so you added them the way you'd add two stretches of road. Or you worked with just one of them.",
    why: [
      "The wave crosses the drum at a slant, and its two parts are at right angles, like the sides of a table. If a table is 3 feet by 4 feet, the distance from corner to corner is 5 feet, not 7.",
      "The smallest case shows it too. In the lowest mode of a square drum the parts are equal, 1 and 1. Together they make √2 = 1.41, not 2.",
    ],
    fix: "Divide each number by its side, square both, add them, and take the root.",
    always: "Square, add, then take the root.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Scaled it by the wrong factor",
    thinking: "You saw that one thing changes with the other, and you're right. The question is by how much. Everybody tries twice as much for twice as much first, but the rule may have a square, a root or a curve in it, or none where you put one in.",
    why: [
      "Pull a guitar string twice as tight and the note doesn't double. The piece of string speeds up twice as quickly, but that only cuts the time by a factor of √2. To double the frequency you need four times the pull.",
      "For an electron in a box it goes the other way. Half the wavelength means twice the momentum, and the energy goes as the square of the momentum. So mode 2 has four times the energy.",
    ],
    fix: "Before you scale anything, look for the power in the rule. c² goes with the tension, and E goes with n².",
    always: "Look for a square or a root before you double anything.",
  },
  {
    id: "half-way", habit: "part", name: "Counted one piece too few or too many",
    thinking: "You were on the right track, but one piece is missing or got counted twice. Getting to the wall isn't the whole round trip, handing the motion over isn't getting it back, and the lowest mode is number 1, not number 0.",
    why: [
      "Play it like a movie. A hump starts out and reaches the wall, but it's only home again after going the same distance back. With two pendulums, first one swings, then the other, and only then the first one again.",
      "Counting works the same way. Hold up one hand. It has 5 fingers but only 4 gaps between them, so if you want the gaps and count the fingers, you're off by one even though you counted well.",
    ],
    fix: "Say where the thing you're asked about begins and ends, and count every piece between.",
    always: "Say from where to where, then count every piece once.",
  },
  {
    id: "rhythm-for-trade", habit: "names", name: "Missed that only the difference counts",
    thinking: "There are two rhythms or two energies in the question, so it's natural to use one of them, add them, or take their average. But here the only thing that matters is the difference between them.",
    why: [
      "Watch two linked pendulums. One swing might take a second, but handing the motion over takes a dozen swings or more. What decides it is how much one mode gains on the other. If both had the same rhythm, nothing would ever be handed over.",
      "An atom works the same way. It drops from one energy to another, and the light gets what's left over. When you jump down a step, it doesn't matter how high the house is above sea level.",
    ],
    fix: "Take the difference. For linked pendulums, 1 divided by the difference is the time until everything is back as it was. For an atom, the difference is the energy of the light.",
    always: "With two rhythms or two energies, look at the difference.",
  },
  {
    id: "one-mode-only", habit: "part", name: "Used only one of several",
    thinking: "Several things are going on at once, and one of them catches your eye: the wave but not its echo, the lowest mode but not the others, or the swinging string but not its nodes. So you worked with that one as if it were alone.",
    why: [
      "Put three equal beads on a stretched string. They can all swing the same way, or the middle one can rest while the outer two swing opposite ways, or the outer two can go one way while the middle one goes the other. That's three motions with three rhythms, and a pluck usually starts all of them.",
      "A wave and its echo at a wall are like that too. If only the wave were there, the end of the rope would have to move, and it's tied.",
    ],
    fix: "List everything that's going on at once: the wave and its echo, and each mode with its nodes. Then ask which of them the question is about.",
    always: "When several motions happen at once, name them all before you calculate.",
  },
  {
    id: "endless-modes", habit: "names", name: "Mistook mixtures for modes",
    thinking: "There's no end to the ways you can start something like this, and that's true. So it seems there should be more modes than there are things that can move, or even endlessly many.",
    why: [
      "Think of the colors on a screen. It can show millions of them, but it has only three kinds of light, and every color is a mixture of those three.",
      "A mode is a motion in which everything swings at the same frequency, and two pendulums have just two of those. Pull one to 3 and the other to 1, and you get 2 parts of one mode and 1 part of the other. Any other start is another mixture of the same two.",
    ],
    fix: "Ask whether all the parts swing at one frequency. If they don't, it's a mixture. To count the modes, count what can move.",
    always: "There are endless mixtures but only a few modes.",
  },
  {
    id: "link-once", habit: "part", name: "Counted the link wrong",
    thinking: "The link pulls with s times its stretch. It's easy to misjudge that stretch, because it can be zero, or twice what you'd expect. And it's easy to mix up which way the link pulls.",
    why: [
      "Stand facing a friend with a rubber band between you. If you take one step back, it gets one step longer. If you both step back, it gets two steps longer. In the opposite mode each pendulum feels that double stretch, and that's where 2s comes from.",
      "If you both step to the same side, the band doesn't get longer at all, so when the pendulums swing together the link adds nothing. And when it is stretched, it pulls each of you toward the other, never away.",
    ],
    fix: "Picture where the two are, and ask how much longer the link is than at rest. If both moved by 1 the same way, it's 0. If they moved opposite ways, it's 2. The link always tries to undo its stretch or its squeeze.",
    always: "Together, the link does nothing. Opposite, it counts twice.",
  },
  {
    id: "size-for-energy", habit: "scaling", name: "Mixed up size and energy",
    thinking: "A wave that swings wider also carries more energy. Because the two go up and down together, it's easy to use one in place of the other.",
    why: [
      "Swing a rope twice as wide at the same rhythm. Your hand moves twice as far, and it also has to pull twice as hard, so that's four times the work.",
      "So an echo half the size brings back only a quarter of the energy. Three quarters stayed in the wall, not one half.",
    ],
    fix: "Check whether the question asks for the size of the wave or for its energy. The energy goes as the square of the size.",
    always: "Half the size means a quarter of the energy.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "The number you found is right, and you need it, but it's only a step along the way. After a few steps of work it's easy to feel that you must be done.",
    why: [
      "These problems run through a chain: tension, wave speed, wavelength, frequency. On a guitar string the wave speed might be 260 m/s and the note 220 vibrations a second. The numbers look alike, but only the last one is the note.",
      "The unit tells you where you are in the chain. Meters per second is a speed, meters is a wavelength, and only vibrations per second is a frequency.",
    ],
    fix: "Write the unit next to each result, and compare it with the unit the question asks for.",
    always: "Say the unit of your number, then read the question again.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put a number in the wrong place",
    thinking: "You had the right numbers, but one of them ended up in the wrong place, on the bottom of the fraction instead of the top, or next to the wrong partner. With letters like L, n and c that happens fast.",
    why: [
      "Ask your ears. A long string gives a low note, so the length has to be on the bottom in the formula for the frequency. A tighter string gives a higher note, so the tension is on top.",
      "The units agree. Meters per second divided by meters is 1 per second, which is a frequency. If you multiply them, you get something nobody could hear.",
    ],
    fix: "Before you calculate, say in words which way it goes. Longer means lower, tighter means higher, heavier means lower.",
    always: "Longer is lower and tighter is higher, so check your fraction against that.",
  },
];

const { PI, sqrt, sin, hypot } = Math, TAU = 2 * PI;
type Wrong = Made["wrong"][number];

/** A wrong number and how it comes about. */
const off = (value: number, mistake: string, why: string, ...work: string[]): Wrong => ({ value, why, mistake, ...(work.length && { work }) });
/** A wrong choice in words. */
const not = (text: string, mistake: string, why: string, ...work: string[]): Wrong => ({ text, value: text, why, mistake, ...(work.length && { work }) });
const yes = (text: string, why: string): Made["right"] => ({ text, value: text, why });
/** A number to stand below a line: 4 × 10⁻⁷ and −3 need brackets there. */
const below = (x: number) => (/[×⁰-⁹⁻−]|¹|²|³/.test(num(x)) ? `(${num(x)})` : num(x));
/** Leaves out wrong numbers that nobody would give, zero and below. */
const above = (w: Wrong) => Number(w.value) > 0;

/**
 * A string of beads on which a shape runs one bead a tick. Each bead moves by the wave equation alone: before + after = left + right.
 * A held end stays at zero, a free end has no slope. Nothing about echoes is put in.
 */
const beads = (start: readonly number[], held: readonly [left: boolean, right: boolean], ticks: number, toRight = true): number[] => {
  const last = start.length - 1;
  let now = [...start], before = start.map((_, i) => start[toRight ? i + 1 : i - 1] ?? 0);
  for (let t = 0; t < ticks; t++) {
    const next = now.map((_, i) => ((i === 0 && held[0]) || (i === last && held[1]) ? 0 : (now[i - 1] ?? now[1]) + (now[i + 1] ?? now[last - 1]) - before[i]));
    before = now; now = next;
  }
  return now;
};
/** One hump at one bead of a string that is long to the left. */
const spike = (length: number, at: number, height = 1) => Array.from({ length }, (_, i) => (i === at ? height : 0));
/** Lets two linked things go in a pattern and measures how long the first one takes to its rest position: a quarter of a swing. */
const quarter = (x: number, y: number, pull: (b: { x: number; y: number }) => [number, number]) => { const b = moving({ x, y }, pull, (q) => q.x <= 0, 1e-3); return b.t - b.x / b.vx; };
/** How strongly a curve bends at a place, from three points. */
const bend = (f: (x: number) => number, x: number, h: number) => (f(x + h) - 2 * f(x) + f(x - h)) / (h * h);
/** After how many ticks a string of beads is just as it was, for a hump that starts somewhere on it. */
const comesBack = (length: number, held: readonly [boolean, boolean]) => {
  const start = Array.from({ length: length + 1 }, (_, i) => (i === 3 ? 1 : i === 4 ? 2 : 0));
  for (let t = 1; t < 9 * length; t++) if (beads(start, held, t).every((y, i) => Math.abs(y - start[i]) < 1e-9)) return t;
  return 0;
};

const ideas: Idea[] = [
  {
    id: "echo", name: "The echo from an end",
    spot: "A hump or a wave runs to an end that's held or free. You're asked what comes back, when, where, or how far the end moves.",
    teach: [
      "Imagine two people walking toward each other on a narrow bridge. One carries a hill 3 cm high, and the other carries a hole 3 cm deep. When they pass exactly in the middle, the ground at that spot never moves, because the hole always cancels the hill. If somebody nailed that spot down, nothing would change, since it wasn't going to move anyway.",
      "So a rope nailed to a wall behaves as if a hole came out of the wall to meet your hill. The hill disappears into the wall, and the hole comes out and runs down the rope. That's the echo, and it's upside down.",
      "At a free end nothing can pull the rope up or down, so it has to be level there, because a slope would mean a pull. It stays level if two equal hills meet, so this time the echo is another hill. While both are there they add up, and the end jumps twice as high as the hill you sent.",
      "Either way, whatever gets to the end first leaves first, so the steep front stays in front.",
    ],
    see: {
      demo: { plot: "bounce" },
      guess: "The top of the hump starts at −5, and the wall is at 0. The wave moves by 1 in each unit of time, so without the wall the top would reach 0 at time 5. Guess how high the real string is then, and what it looks like at time 8.",
      saw: "At time 5 the highest point is only about 0.65, because the steep front has already turned back and cancels part of the rest. At 5.25 only a third of the height is left, but the string isn't at rest, it's moving fast. At time 8 the echo is on its way back with its top at −3, upside down and with the steep side in front.",
    },
    plan: [
      "Is the end held or free?",
      "If it's held, the echo is upside down, so that the end can stay still. If it's free, the echo is right side up, and the end moves twice as far.",
      "Count the distance to the end and then back.",
      "Whatever gets there first leaves first.",
      "If the hump and its echo overlap, add the two heights with their signs.",
    ],
    say: {
      ask: "A hump that's equally steep in front and in back runs to a held end. At one moment it cancels its echo, and the rope is completely flat. A friend says, \"Now the wave is gone.\" What do you answer?",
      points: ["Flat doesn't mean at rest", "The rope is moving fastest at that moment", "All the energy is in the motion", "A moment later the echo appears, upside down"],
      model: "It only looks like it's gone. The rope is flat at that moment, but it isn't at rest. It's rushing through the flat position, and all the energy is in that motion. A moment later the echo comes out, upside down. It's like a pendulum at its lowest point, which isn't pulled aside at all but is moving at its fastest.",
    },
    step: "What a wall does",
    before: { lesson: "sound", what: "why a shape can travel along, and why waves pass through each other and add up" },
    make: (r, level): Made | null => {
      const [line, tied, loose] = r.pick([["a rope", "tied to a post", "tied to a light ring that slides on a pole"], ["a long spring", "clamped in a vise", "held only by a thin thread, so it can swing sideways"], ["a clothesline", "tied to a hook in the wall", "tied to a light ring that slides on a pole"], ["a rubber hose", "fixed to a tap", "hanging loose at the end of a thin thread"]] as const);
      if (level === 1) {
        const kind = r.int(0, 2), c = r.pick([2, 3, 4, 5, 6, 8, 10]), d = r.pick([1, 1.5, 2, 3, 4, 5, 6, 8, 9, 10, 12]);
        if (kind === 0) {
          const T = (2 * d) / c;
          return {
            question: `A hump runs along ${line} at ${c} m/s. It passes a mark ${num(d)} m from the end. How many seconds later does its echo pass the same mark?`,
            right: { value: T, why: `It goes ${num(d)} m to the end and ${num(d)} m back, so ${num(2 * d)} / ${c} = ${num(T)} s.` },
            wrong: [off(d / c, "half-way", "By then the hump has only reached the end. It still has to come back.", `${num(d)} / ${c} = ${num(d / c)} s`), off(c / (2 * d), "upside-down", "You divided the speed by the distance. A longer distance has to take longer.", `${c} / ${num(2 * d)} = ${num(c / (2 * d))}`), off(2 * d * c, "upside-down", "You multiplied, but a faster hump has to be back sooner.", `${num(2 * d)} × ${c} = ${num(2 * d * c)}`), off(2 * d, "stopped-early", "That's the distance in meters. Now divide it by the speed.")],
            typed: { unit: "s", hint: "How far does it go altogether, there and back?" },
            solution: [`From the mark to the end and back is 2 × ${num(d)} = ${num(2 * d)} m.`, `At ${c} m/s that takes ${num(2 * d)} / ${c} = ${num(T)} s. It doesn't matter whether the end is held or free.`],
            sense: "The hump doesn't wait at the end. It turns back right away.",
            proof: () => { const n = 20, far = 8, at = n - far; for (let t = 1; t < 60; t++) if (Math.abs(beads(spike(n + 1, at), [true, true], t)[at]) > 0.9) return (t * (d / far)) / c; return 0; },
          };
        }
        const down = r.chance(0.5), held = r.chance(0.55), h = r.pick([2, 3, 4, 5, 6, 8]);
        if (kind === 1) {
          const back = held !== down ? "hangs down" : "stands up";
          return {
            question: `You send ${down ? "a dip (a hump that hangs down)" : "a hump that stands up"} along ${line}. The far end is ${held ? tied : loose}. What comes back?`,
            right: yes(`${capital(down === held ? "a hump" : "a dip")} that ${back}`, held ? "The end can't move, so the echo has to cancel what comes in. That makes it upside down." : "The end can move and nothing pulls on it, so the echo is the same way up as what came in."),
            wrong: [
              not(`${capital(down === held ? "a dip" : "a hump")} that ${back === "hangs down" ? "stands up" : "hangs down"}`, "echo-unturned", held ? "Then the wave and its echo would add at the end, and it would swing twice as far. But it's held." : "Then the wave and its echo would cancel at the end, and it would stay still. But nothing holds it."),
              not("Nothing, because the end stops the wave", "half-way", held ? "The end stays still, but the energy can't vanish there. Whatever holds the end has to pull on it, and that pull sends off the echo." : "There's nothing at a free end to absorb the energy, so it runs back."),
            ],
            solution: held ? ["The end is held, so its height has to be zero at every moment.", "The wave alone would move it, so there must be a second wave that cancels it there.", `That's the echo, and it's the opposite of what came in: ${down ? "a hump that stands up" : "a dip that hangs down"}.`] : ["The end is free, so nothing pulls on it, and for that the line has to be level there.", "It's level when two equal shapes meet, each the mirror image of the other.", `So the echo is the same way up as what came in: ${down ? "a dip" : "a hump"} again.`],
            sense: "It all comes down to one question: can the end move?",
            proof: () => { const out = beads(spike(30, 20, down ? -1 : 1), [true, held], 18), biggest = out.reduce((a, b) => (Math.abs(b) > Math.abs(a) ? b : a)); return biggest > 0 ? "A hump that stands up" : "A dip that hangs down"; },
          };
        }
        return {
          question: `${down ? "A dip" : "A hump"} ${h} cm ${down ? "deep" : "high"} runs along ${line} whose far end is ${loose}. What's the farthest the very end gets from its rest position, in centimeters?`,
          right: { value: 2 * h, why: `At a free end the wave and its echo are equal and add up: ${h} + ${h} = ${2 * h} cm.` },
          wrong: [off(h, "one-mode-only", "That would be the wave alone, but at the end its echo is there at the same time and helps.", `${h} cm`), off(h * h, "size-for-energy", "Nothing gets squared here. Heights add, and only the energy goes as the square.", `${h}² = ${h * h}`), off(h / 2, "upside-down", "You halved it, but nothing holds the end, so it swings farther than the rest of the line, not less.", `${h} / 2 = ${num(h / 2)}`)],
          typed: { unit: "cm", hint: "Which two waves are at the end at the same moment? Do they help each other or cancel?" },
          solution: ["At a free end the echo is the same way up as the wave.", `When the ${down ? "deepest point" : "top"} arrives at the end, the same point of the echo is just leaving, so both are there at once.`, `They add up to ${h} + ${h} = ${2 * h} cm.`],
          sense: "This is why the loose end of a rope jumps so far.",
          proof: () => { let most = 0; for (let t = 0; t < 30; t++) most = Math.max(most, Math.abs(beads(spike(30, 20, h), [true, false], t)[29])); return most; },
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2), held = r.chance(0.6), h = r.pick([2, 3, 4, 5, 6]), down = r.chance(0.4);
        if (kind === 0) {
          const c = r.pick([2, 3, 4, 5]), d = r.int(2, 12), t = r.pick([1, 2, 3, 4, 5]), way = c * t, past = way - d;
          if (past <= 0 || past > 14 || past === d || past * 2 === way) return null;
          const upNow = down === held, where = (x: number, up: boolean) => `${x} m from the end, ${up ? "standing up" : "hanging down"}`;
          return {
            question: `${capital(an(down ? "dip" : "hump"))} ${h} cm ${down ? "deep" : "high"} is ${d} m from the end of ${line} and moves toward it at ${c} m/s. The end is ${held ? tied : loose}. Where is the echo ${many(t, "second")} later, and which way up?`,
            right: yes(where(past, upNow), `In ${t} s it goes ${way} m, which is ${d} m to the end and ${past} m back. The end is ${held ? "held, so the echo is flipped over" : "free, so the echo isn't flipped"}.`),
            wrong: [
              not(where(past, !upNow), "echo-unturned", held ? "The place is right, but at a held end the wave and its echo have to cancel, so the echo is flipped over." : "The place is right, but nothing holds this end, so the echo isn't flipped."),
              not(where(way, upNow), "half-way", `It goes ${way} m altogether, but the first ${d} m only got it to the end.`, `${c} × ${t} = ${way}`),
              not(where(way, !upNow), "half-way", `The first ${d} m only got it to the end. And check the end again: is it held or free?`, `${c} × ${t} = ${way}`),
            ],
            solution: [`In ${many(t, "second")} the ${down ? "dip" : "hump"} goes ${c} × ${t} = ${way} m.`, `The first ${d} m take it to the end, and the other ${way} − ${d} = ${past} m take it back.`, held ? "The end is held, so the wave and its echo must cancel there. That means the echo is flipped over." : "The end is free, so the wave and its echo add there, and the echo isn't flipped.", `So the echo is ${where(past, upNow)}.`],
            sense: "It's still just as high as before, as long as nothing absorbs the energy.",
            proof: () => { const n = 24, out = beads(spike(n + 1, n - d, down ? -1 : 1), [true, held], way), at = out.findIndex((y) => Math.abs(y) > 0.9); return where(n - at, out[at] > 0); },
          };
        }
        if (kind === 1) {
          const front = r.chance(0.5), shape = front ? "a steep front and a long, gentle tail" : "a long, gentle front and a steep back", first = front ? "steep side" : "gentle side", second = front ? "gentle side" : "steep side";
          return {
            question: `${capital(an("hump"))} with ${shape} runs along ${line}. The end is ${held ? tied : loose}. What does the echo look like as it runs back?`,
            right: yes(`${held ? "Upside down" : "Right side up"}, with the ${first} leading`, `${held ? "A held end flips the hump over" : "A free end doesn't flip the hump"}. The ${first} got there first, so it also leaves first.`),
            wrong: [
              not(`${held ? "Upside down" : "Right side up"}, with the ${second} leading`, "front-on-page", `The ${first} reaches the end first, so it also turns back first. It's on the other side of the page now, but that's where the echo is going.`),
              not(`${held ? "Right side up" : "Upside down"}, with the ${first} leading`, "echo-unturned", held ? "Then the held end would have to move twice as far as the hump is high." : "Then the wave and its echo would cancel at the end, but a free end isn't held still."),
              not(`${held ? "Right side up" : "Upside down"}, with the ${second} leading`, "echo-unturned", "Take the two questions one at a time. Can the end move? And which side got there first?"),
            ],
            solution: [held ? "The end is held, so the wave and its echo must cancel there. The echo is upside down." : "The end is free, so the wave and its echo add there. The echo is right side up.", `The ${first} is in front, so it reaches the end first.`, "Whatever turns back first is also ahead on the way back.", `So the ${first} still leads.`],
            sense: "Think of a train going around a turning loop. The engine stays in front.",
            proof: () => {
              const n = 40, start = Array.from({ length: n }, (_, i) => (front ? { 24: 1, 25: 2, 26: 3, 27: 4 } : { 24: 4, 25: 3, 26: 2, 27: 1 } as Record<number, number>)[i as 24] ?? 0), out = beads(start, [true, held], 30), on = out.flatMap((y, i) => (Math.abs(y) > 0.5 ? [i] : [])), steep = Math.abs(out[on[0]]) > Math.abs(out[on[on.length - 1]]);
              return `${out[on[0]] < 0 ? "Upside down" : "Right side up"}, with the ${steep ? "steep side" : "gentle side"} leading`;
            },
          };
        }
        const p = r.int(2, 9), v = r.pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]), free = r.chance(0.35), g = free ? v : -v;
        return {
          question: `A wave F(x − c t) runs along ${line} toward an end at x = 0, ${free ? "which is free to move" : "which is held in place"}. On its drawing, the shape F has the height ${num(v)} at the place −${p}. The echo is G(x + c t). What height does G have, and at which place on its drawing?`,
          right: yes(`${num(g)}, at the place ${p}`, free ? "At a free end the rule is G(s) = F(−s), so the place changes sign and the height stays." : "At a held end the rule is G(s) = −F(−s), so the place and the height both change sign."),
          wrong: [
            not(`${num(-g)}, at the place ${p}`, "echo-unturned", free ? "The minus sign in front belongs to a held end, and nothing holds this one." : "The height has to change its sign too, or the end would move."),
            not(`${num(g)}, at the place −${p}`, "front-on-page", "The height is right, but the echo is back to front, so −s goes where s was."),
            not(`${num(-g)}, at the place −${p}`, "echo-unturned", free ? "You changed the height and kept the place, but at a free end it's the other way around. Ask what the end has to do, and then try the rule with numbers." : "That's F itself. On its own it would move the end, and the end is held."),
          ],
          solution: free ? ["At a free end the line has to be level, and it's level when a shape meets its own mirror image.", "The mirror image has −s in place of s, so G(s) = F(−s).", `So at ${p}, G has the height that F has at −${p}, which is ${num(v)}.`] : ["At the end, x = 0, the two must cancel at every moment: F(−c t) + G(c t) = 0.", "So G(s) = −F(−s), whatever s is.", `Put in s = ${p}: G(${p}) = −F(−${p}) = ${v < 0 ? `−(${num(v)}) = ` : ""}${num(g)}.`],
          sense: `Check it at the end. When c t = ${p}, F brings ${num(v)} and G brings ${num(g)}. ${free ? "They help each other." : "Together that's zero."}`,
          proof: () => { const n = 40, out = beads(spike(n + 1, n - p, v), [true, !free], 2 * p); const at = out.findIndex((y) => Math.abs(y) > 0.9); return `${num(out[at])}, at the place ${2 * p - (n - at)}`; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        // A triangle on the drawing of F: its top at −top, height tall, half as wide as `half`.
        const tall = r.pick([4, 6, 8, 12]), half = r.pick([2, 4]), step = tall / half, held = r.chance(0.6), top = r.int(half + 2, 9), x = r.int(1, half - (half === 2 ? 0 : 1)), t = top + r.int(-1, 1);
        const F = (s: number) => Math.max(0, tall - step * Math.abs(s + top)), one = F(-x - t), two = F(x - t), ans = held ? one - two : one + two;
        if (one === 0 || two === 0 || ans === 0) return null;
        return {
          question: `${capital(line)} ends at x = 0, where it is ${held ? "held still" : "free to move"}. A hump shaped like a tent, ${tall} cm high, runs toward this end. Its top starts at x = −${top}, and it slopes down evenly to zero ${half} m to either side. It moves 1 m each second. How high is the line at x = −${x} after ${many(t, "second")}, in centimeters? (Below the rest position counts as minus.)`,
          right: { value: ans, why: `At that place the hump alone gives ${num(one)} cm and its echo ${held ? "−" : "+"}${num(two)} cm. Together that's ${num(ans)}.` },
          wrong: [
            off(held ? one + two : one - two, "echo-unturned", held ? "You added the echo right side up, but at a held end it's upside down." : "You flipped the echo over, but at a free end it stays right side up.", `${num(one)} ${held ? "+" : "−"} ${num(two)} = ${num(held ? one + two : one - two)}`),
            off(one, "one-mode-only", "That's only the hump that's still coming in. Part of it has already turned back, and that part is there too."),
            off(held ? -two : two, "one-mode-only", "That's the echo alone. The back of the hump is still coming in, and it's there too."),
          ],
          typed: { unit: "cm", hint: "Two waves are at this place: the hump coming in, and its mirror image coming out of the end. How high is each of them there?" },
          solution: [
            `After ${many(t, "second")} the top of the hump is at −${top} + ${t} = ${num(t - top)}${t > top ? ", which is past the end" : t === top ? ", right at the end" : ""}. The place −${x} is ${Math.abs(-x - (t - top))} m from it.`,
            `The tent drops ${num(step)} cm for each meter, so the hump gives ${tall} − ${num(step)} × ${Math.abs(-x - (t - top))} = ${num(one)} cm there.`,
            `The echo is the mirror image. Its top is at ${num(top - t)}, which is ${Math.abs(-x - (top - t))} m from the place −${x}, so its size there is ${tall} − ${num(step)} × ${Math.abs(-x - (top - t))} = ${num(two)} cm.`,
            held ? `The end is held, so the echo is upside down: ${num(one)} − ${num(two)} = ${num(ans)} cm.` : `The end is free, so the two add: ${num(one)} + ${num(two)} = ${num(ans)} cm.`,
          ],
          sense: held ? `Right at the end the two would be equal and cancel. Close to it they nearly cancel.` : "At a free end the hump and its echo help each other, so near the end the line rises higher than the hump alone.",
          proof: () => { const n = 40; return beads(Array.from({ length: n + 1 }, (_, i) => F(i - n)), [true, held], t)[n - x]; },
        };
      }
      if (kind === 1) {
        const L = r.pick([4, 5, 6, 8, 10]), c = r.pick([2, 4, 5, 8, 10]), rounds = r.pick([1, 1, 2, 3]), T = (2 * L * rounds) / c, d = r.int(1, L - 1), left = r.chance(0.5);
        const extra = r.pick([0, 1]), time = T + (extra * L) / c, up = extra === 0;
        const where = (x: number, u: boolean) => `${x} m from the left end, ${u ? "standing up" : "hanging down"}`;
        const place = extra ? L - d : d;
        if (place === L / 2 || time > 12) return null;
        return {
          question: `${capital(line)} is ${L} m long and held at both ends. Right now a hump that stands up is ${d} m from the left end and moving to the ${left ? "left" : "right"} at ${c} m/s. Where is it after ${many(round(time, 4), "second")}, and which way up?`,
          right: yes(where(place, up), extra ? `It has gone ${num(c * time)} m, which is ${rounds > 1 ? `${rounds} round trips` : "one round trip"} plus one more length of ${L} m. It was flipped ${2 * rounds + 1} times, and now it's as far from the right end as it was from the left.` : `It has gone ${num(c * time)} m, which is ${rounds > 1 ? `${rounds} times` : "exactly"} the round trip of ${2 * L} m. It was flipped ${2 * rounds} times, and every two flips undo each other.`),
          wrong: [
            not(where(place, !up), "echo-unturned", `The place is right. Now count how often it reached an end. That's ${2 * rounds + extra} times, and each time it was flipped.`),
            not(where(L - place, up), "half-way", extra ? "That's where it is after whole round trips, but the hump has gone one more length of the line." : "That's the mirror-image place. After whole round trips it's back where it started."),
            not(where(L - place, !up), "half-way", "Follow it step by step, to the first end, to the other end, and back. Count the flips along the way."),
          ],
          solution: [`In ${many(round(time, 4), "second")} it goes ${c} × ${num(round(time, 4))} = ${num(c * time)} m.`, `One round trip is 2 × ${L} = ${2 * L} m. After that the hump is back at its place, moving the way it did at first.`, extra ? `${num(c * time)} m is ${rounds > 1 ? `${rounds} round trips` : "one round trip"} plus ${L} m more. After half a round trip a hump is at the mirror-image place, ${place} m from the left end.` : `${num(c * time)} m is exactly ${rounds > 1 ? `${rounds} round trips` : "one round trip"}.`, `It has met an end ${2 * rounds + extra} times and was flipped each time, so now it ${up ? "stands up again" : "hangs down"}.`],
          sense: "This is why every motion of a string repeats after a time of 2 L/c.",
          proof: () => { const out = beads(spike(4 * L + 1, 4 * d), [true, true], Math.round(4 * c * time), !left), at = out.findIndex((y) => Math.abs(y) > 0.9); return where(at / 4, out[at] > 0); },
        };
      }
      const L = r.pick([2, 3, 4, 5, 6, 8, 10]), c = r.pick([4, 5, 8, 10, 12, 16, 20]), free = r.pick([0, 1, 2] as const), same = free === 1 ? 4 : 2, T = (same * L) / c;
      const ends = ["held at both ends", "held at one end and tied at the other to a light ring that slides on a pole", "tied at both ends to light rings that slide on poles"][free];
      return {
        question: `A rope ${L} m long is ${ends}. A small hump that stands up runs back and forth along it at ${c} m/s. How many seconds does it take until the hump is first back at its place, moving the same way and standing up again?`,
        right: { value: T, why: free === 1 ? `After one round trip it has been flipped once, at the held end, so it hangs down. It takes a second round trip to set it right: 4 × ${L} / ${c} = ${num(T)} s.` : `In one round trip it's ${free ? "never flipped" : "flipped twice, which undoes itself"}, so 2 × ${L} / ${c} = ${num(T)} s.` },
        wrong: [
          off(free === 1 ? T / 2 : 2 * T, free === 1 ? "echo-unturned" : "wrong-ends", free === 1 ? "It's back after one round trip, but upside down. It met the held end once and the free end once, and only the held end flips it." : `You'd need two round trips if it came back upside down after the first, but that only happens when just one end is free.`, `${free === 1 ? 2 : 4} × ${L} / ${c} = ${num(free === 1 ? T / 2 : 2 * T)} s`),
          off(L / c, "half-way", "That's the time for one length, from end to end.", `${L} / ${c} = ${num(L / c)} s`),
          off(c / (same * L), "upside-down", "That's how often it's back in a second. The question asks how long it takes.", `${c} / ${num(same * L)} = ${num(c / (same * L))}`),
        ],
        typed: { unit: "s", hint: "How many times is it flipped in one round trip?" },
        solution: [`One round trip is 2 × ${L} = ${2 * L} m and takes ${2 * L} / ${c} = ${num((2 * L) / c, 4)} s.`, free === 0 ? "On this trip it meets two held ends and is flipped twice, so it stands up again." : free === 1 ? "On this trip it meets the held end once and is flipped there. The free end doesn't flip it, so now it hangs down." : "Free ends don't flip it at all, so it still stands up.", free === 1 ? `A second round trip flips it once more, so it takes 2 × ${num((2 * L) / c, 4)} = ${num(T)} s.` : `So one round trip is enough, and that takes ${num(T)} s.`],
        sense: free === 1 ? "This is why the lowest note of a string with one free end, c/(4 L), is only half as high as with two held ends." : "One full swing of the lowest mode takes exactly this long. Its frequency is c/(2 L).",
        proof: () => { const n = 9; return (comesBack(n, [free !== 2, free === 0]) * (L / n)) / c; },
      };
    },
  },
  {
    id: "standing", name: "Nodes and places of widest swing",
    spot: "A steady wave meets its own echo. You're asked where the line stands still, where it swings the most, how far apart these places are, or how strong the echo is.",
    teach: [
      "Tie a rope to a door handle and shake the other end steadily. Soon the rope swings in a fixed pattern, with points that hardly move and wide places between them. There are really two waves on it, one going to the door and one coming back, but you don't see either of them travel.",
      "Where the two always work against each other there's a node, a point that stays still. Where they always help each other, the rope swings twice as wide as your wave. Now walk along the rope by a quarter of a wavelength. One wave is a quarter turn later there and the other a quarter turn earlier, which makes half a turn between them, so helping has turned into canceling. That's why nodes and wide places alternate every quarter wave, and from node to node it's half a wave.",
      "If the end swallows part of the wave, the echo is weaker, only r times as big. Then the best places swing 1 + r wide and the quietest 1 − r, and nothing stays completely still anymore. Measure those two and you know r, without ever seeing the echo by itself.",
      "What about the energy? It goes as the square, so an echo with r = 0.5 brings back a quarter of the energy.",
    ],
    see: {
      demo: { plot: "lineend" },
      guess: "This graph was made for an electric wave on a cable, but every steady wave that meets its echo looks like this. It shows how wide the wave swings at each distance from the end. With 0 Ω nothing can swing at the end, just like a held end. Read off where the curve is zero and where it's highest. Then guess the lowest and highest values for 25 Ω, which sends back an echo half the size.",
      saw: "With 0 Ω the curve is zero at 0, 0.5, 1 and 1.5 wavelengths from the end, and midway between those it reaches 2. With 25 Ω it runs from 0.5 to 1.5, which is exactly 1 − ½ and 1 + ½, and nothing stays completely still anymore. The echo brings back 25% of the energy, the square of a half.",
    },
    plan: [
      "From node to node is λ/2, and from a node to the widest swing is λ/4. There's always a node at a held end.",
      "If you don't have the wavelength, it's λ = c/f.",
      "If the end swallows part of the wave, the widest swing is 1 + r and the smallest is 1 − r, both times the wave you sent.",
      "To get r back, divide the difference of the two by their sum.",
      "For the energy, square r.",
    ],
    say: {
      ask: "In a standing wave nothing travels along the string. But it's made of two waves that do travel. How can that be?",
      points: ["The two waves are equal and travel opposite ways", "At a node they always cancel", "Midway between two nodes they always help each other", "So all the points go up and down together, some of them far and some not at all"],
      model: "The two waves are equally strong and travel opposite ways, so whatever one carries to the right, the other carries to the left. At the nodes they cancel at every moment, and midway between them they always help each other. So every point goes up and down at the same rhythm, only some go farther than others. Nothing moves along the string, though two waves are passing through it all the time.",
    },
    step: "The places that never move",
    before: { lesson: "interference", what: "how two waves of the same frequency help or cancel each other, depending on how far each has traveled" },
    make: (r, level): Made | null => {
      /** How wide the line swings at a distance x from the end, for a wave of size 1 and an echo of size −share: many moments, and the largest value. */
      const swing = (x: number, wave: number, share: number, looks = 90) => { let most = 0; for (let i = 0; i < looks; i++) { const t = (i * TAU) / looks, k = TAU / wave; most = Math.max(most, Math.abs(sin(k * -x - t) - share * sin(k * x - t))); } return most; };
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [what, waves, unit] = r.pick([["A steady wave runs along a rope tied to a tree", [0.6, 0.8, 1, 1.2, 1.6, 2, 2.4, 3], "m"], ["Microwaves hit a sheet of metal straight on and bounce back. At the metal the field is zero, just like a held end", [1.2, 2.4, 2.8, 3, 3.2, 12, 12.2], "cm"], ["A steady wave runs along a string to the peg that holds it", [20, 30, 40, 50, 60, 80], "cm"], ["Radio waves from a station hit a long metal fence straight on and bounce back. At the fence the field is zero, just like a held end", [2.8, 3, 3.2, 200, 300], "m"]] as const), w = r.pick(waves), back = r.chance(0.4);
          return back ? {
            question: `${what}. The nodes, the points that stay still, are ${num(w / 2)} ${unit} apart. What is the wavelength, in ${unit}?`,
            right: { value: w, why: `From one node to the next is half a wave, so the whole wave is 2 × ${num(w / 2)} = ${num(w)} ${unit}.` },
            wrong: [off(w / 2, "loop-is-wave", "That's the length of one loop. A whole wave has two of them, a hill and a valley."), off(w / 4, "upside-down", "You halved it, but the wave is longer than the distance between two nodes, not shorter.", `${num(w / 2)} / 2 = ${num(w / 4)}`), off(2 * w, "half-way", "You counted too many pieces. From node to node is half a wave, not a quarter.", `4 × ${num(w / 2)} = ${num(2 * w)}`)],
            typed: { unit, hint: "There's one loop between two nodes. What fraction of a wave is that?" },
            solution: ["Between two nodes there's one loop, a hill or a valley.", `A whole wave has both, so it's 2 × ${num(w / 2)} = ${num(w)} ${unit} long.`],
            sense: "Draw one wave on paper and you'll see it cross the line in the middle.",
            proof: () => { let x = w * 0.1; const h = w / 2000; while (swing(x + h, w, 1) > swing(x, w, 1)) x += h; while (swing(x + h, w, 1) < swing(x, w, 1)) x += h; return 2 * x; },
          } : {
            question: `${what}. The wavelength is ${num(w)} ${unit}. How far apart are the nodes, the points that stay still, in ${unit}?`,
            right: { value: w / 2, why: `They're half a wavelength apart: ${num(w)} / 2 = ${num(w / 2)} ${unit}.` },
            wrong: [off(w, "loop-is-wave", "A whole wave has two loops, and there's one more node between them."), off(w / 4, "half-way", "That's the distance from a node to the widest swing. The next node is just as far again.", `${num(w)} / 4 = ${num(w / 4)}`), off(2 * w, "upside-down", "You doubled it, but the nodes are closer together than one wavelength.", `2 × ${num(w)} = ${num(2 * w)}`)],
            typed: { unit, hint: "How many times does one whole wave cross the line?" },
            solution: ["A sine is zero at the start, after half a turn and again after a whole turn.", `So two nodes are half a wavelength apart: ${num(w)} / 2 = ${num(w / 2)} ${unit}.`],
            sense: `The first node is at the end itself, and the next one is ${num(w / 2)} ${unit} from it.`,
            proof: () => { let x = w * 0.1; const h = w / 2000; while (swing(x + h, w, 1) > swing(x, w, 1)) x += h; while (swing(x + h, w, 1) < swing(x, w, 1)) x += h; return x; },
          };
        }
        if (kind === 1) {
          const A = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4]), what = r.pick(["a rope tied to a tree", "a long spring clamped in a vise", "a string tied to a peg", "a rubber hose fixed to a tap"]), node = r.chance(0.2);
          return {
            question: `You send a steady wave down ${what}. The wave alone swings ${num(A)} cm to each side, and all of it comes back from the end. How far to each side does the line swing at its ${node ? "liveliest" : "widest"} places, in centimeters?`,
            right: { value: 2 * A, why: `At those places the wave and its echo always help each other: ${num(A)} + ${num(A)} = ${num(2 * A)} cm.` },
            wrong: [off(A, "one-mode-only", "That's the wave alone, but its echo is there too."), off(4 * A, "size-for-energy", "The energy at those places is four times as big, but the swing itself is only twice as big.", `4 × ${num(A)} = ${num(4 * A)}`), off(A / 2, "upside-down", "The two waves help each other there, so the swing gets bigger, not smaller.")],
            typed: { unit: "cm", hint: "There are two equal waves on the line. What do they do at the best places?" },
            solution: ["The echo is as big as the wave, because nothing gets swallowed.", "At the widest places the two are always in step.", `So they add up to ${num(A)} + ${num(A)} = ${num(2 * A)} cm.`],
            sense: "At the nodes in between the two cancel, and the swing is zero.",
            proof: () => A * swing(0.25, 1, 1),
          };
        }
        const w = r.pick([0.4, 0.8, 1.2, 1.6, 2, 2.4, 3.2, 4, 6]), n = r.pick([1, 1, 2, 3]), at = (2 * n - 1) * (w / 4), which = ["first", "second", "third"][n - 1];
        return {
          question: `A steady wave with a wavelength of ${num(w)} m runs along a line to an end that's held. How far from the end, in meters, is the ${n === 1 ? "nearest" : which} place where the line swings the most?`,
          right: { value: at, why: `There's a node at the end. The first wide place is a quarter wave from it, at ${num(w / 4)} m${n > 1 ? `, and after that they come every half wave: ${2 * n - 1} × ${num(w / 4)} = ${num(at)} m` : ""}.` },
          wrong: [off(n * (w / 2), "half-way", "That's a node. The widest swing is midway between two of those.", n > 1 ? `${n} × ${num(w / 2)} = ${num(n * (w / 2))} m` : `${num(w)} / 2 = ${num(w / 2)} m`), off(n * w, "loop-is-wave", "After whole waves you're at a node again.", n > 1 ? `${n} × ${num(w)} = ${num(n * w)} m` : `one whole wave: ${num(w)} m`), ...(n > 1 ? [off(n * (w / 4), "half-way", "You counted quarter waves one by one, but the wide places are half a wave apart, with a node between them.", `${n} × ${num(w / 4)} = ${num(n * (w / 4))} m`)] : [])],
          typed: { unit: "m", hint: "What is there at the held end itself? And how far is it from a node to the middle of a loop?" },
          solution: ["The end is held, so there's a node.", `From a node to the widest swing is a quarter wave: ${num(w)} / 4 = ${num(w / 4)} m.`, ...(n > 1 ? [`After that they come every half wave, ${num(w / 2)} m, so the ${which} one is at ${num(w / 4)} + ${n - 1} × ${num(w / 2)} = ${num(at)} m.`] : [])],
          sense: `The nodes are at 0, ${num(w / 2)} and ${num(w)} m, and the wide places are midway between them.`,
          proof: () => { let x = at - w / 5; const h = w / 4000; while (swing(x + h, w, 1) > swing(x, w, 1)) x += h; return x; },
        };
      }
      const soft = r.pick(["a string whose end sits in soft wax", "a rope that ends in a cushion", "a cable whose far end swallows part of the wave", "a long spring that ends in a sponge", "a water channel with a gravel beach at its end"]);
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const e = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.75, 0.8]), ratio = (1 + e) / (1 - e);
          return {
            question: `A steady wave runs along ${soft}. The echo is only ${num(e)} times as big as the wave. How many times as wide is the swing at the best places as at the quietest ones?`,
            right: { value: ratio, why: `It's 1 + ${num(e)} at the best places and 1 − ${num(e)} at the quietest: ${num(1 + e)} / ${num(1 - e)} = ${num(ratio)}.` },
            wrong: [off(1 / e, "one-mode-only", "That compares the wave with its echo. But at every place both are there, and they add or cancel.", `1 / ${num(e)} = ${num(1 / e)}`), off(1 + e, "stopped-early", "That's the swing at the best places, counting the wave as 1. Now compare it with the quietest ones.", `1 + ${num(e)} = ${num(1 + e)}`), off(ratio * ratio, "size-for-energy", "You compared the energies, but the question is how wide it swings.", `${num(ratio, 4)}² = ${num(ratio * ratio)}`)],
            typed: { unit: "times", hint: "Count the wave as 1. How big is the total where the echo helps, and where it works against the wave?" },
            solution: [`Count the wave as 1, so the echo is ${num(e)}.`, `Where they help each other you get 1 + ${num(e)} = ${num(1 + e)}.`, `Where they work against each other you get 1 − ${num(e)} = ${num(1 - e)}.`, `${num(1 + e)} / ${num(1 - e)} = ${num(ratio)}.`],
            sense: "With no echo this would be 1, because the swing would be the same everywhere. With a full echo the quiet places wouldn't move at all.",
            proof: () => { let most = 0, least = 9; for (let i = 0; i < 400; i++) { const s = swing(i / 400, 1, e); most = Math.max(most, s); least = Math.min(least, s); } return most / least; },
          };
        }
        if (kind === 1) {
          const [ratio, e] = r.pick([[1.25, 1 / 9], [1.5, 0.2], [2, 1 / 3], [3, 0.5], [4, 0.6], [5, 2 / 3], [7, 0.75], [9, 0.8], [1.2, 1 / 11], [2.5, 3 / 7], [6, 5 / 7]] as const), low = r.pick([1, 2, 4, 5, 8]), high = round(low * ratio, 5), told = r.chance(0.5);
          return {
            question: `A steady wave runs along ${soft}. ${told ? `It swings ${num(high)} mm wide at the best places and ${num(low)} mm at the quietest` : `It swings ${num(ratio)} times as wide at the best places as at the quietest`}. How big is the echo, compared with the wave that was sent?`,
            right: { value: e, why: `${told ? `The wave plus the echo is ${num(high)}, and the wave minus the echo is ${low}. So the wave is ${num((high + low) / 2)} and the echo is ${num((high - low) / 2)}` : `1 + r = ${num(ratio)} × (1 − r), so ${num(ratio + 1)} r = ${num(ratio - 1)}`}, and r = ${num(e)}.` },
            wrong: [off(1 / ratio, "upside-down", "That compares the quietest places with the best ones, but both of those are a mix of wave and echo.", told ? `${num(low)} / ${num(high)} = ${num(1 / ratio)}` : `1 / ${num(ratio)} = ${num(1 / ratio)}`), off(e * e, "size-for-energy", "That's the fraction of the energy that comes back. The question asks about the size.", `${num(e)}² = ${num(e * e)}`), off(1 - 1 / ratio, "upside-down", "You divided the difference by the best places alone. Divide it by the sum of the two.", `1 − 1/${num(ratio)} = ${num(1 - 1 / ratio)}`)],
            typed: { unit: "of the wave", hint: "At the best places it's wave plus echo, and at the quietest it's wave minus echo." },
            solution: told ? [`At the best places wave + echo = ${num(high)}, and at the quietest wave − echo = ${low}.`, `Add the two lines and you get twice the wave, ${num(high + low)}, so the wave is ${num((high + low) / 2)} mm.`, `Then the echo is ${num(high)} − ${num((high + low) / 2)} = ${num((high - low) / 2)} mm.`, `Compared with the wave, that's ${num((high - low) / 2)} / ${num((high + low) / 2)} = ${num(e)}.`] : ["Count the wave as 1 and the echo as r. The best places swing 1 + r and the quietest 1 − r.", `So 1 + r = ${num(ratio)} × (1 − r) = ${num(ratio)} − ${num(ratio)} r.`, `Collect the r on one side: ${num(ratio + 1)} r = ${num(ratio - 1)}.`, `r = ${num(ratio - 1)} / ${num(ratio + 1)} = ${num(e)}.`],
            sense: `Only ${num(e)}² = ${num(e * e)} of the energy comes back. The end swallowed the rest.`,
            proof: () => solve((s) => swing(0.25, 1, s) - ratio * swing(0.5, 1, s), 0, 0.99),
          };
        }
        const [what, c, freqs, unit, scale] = r.pick([["A loudspeaker sends a steady tone straight at a hard wall. Sound travels at 340 m/s", 340, [340, 425, 500, 680, 850, 1000, 1700], "cm", 100], ["Microwaves hit a metal plate straight on. They travel at 300 million m/s", 3e8, [5e9, 1e10, 1.2e10, 1.5e10, 2.5e9], "cm", 100], ["A steady wave runs at 24 m/s along a rope to the hook that holds it", 24, [6, 8, 10, 12, 15], "m", 1]] as const), f = r.pick(freqs), gap = c / f / 2 * scale;
        return {
          question: `${what}, and the wave vibrates ${num(f)} times a second. All of it comes back. How far apart are the nodes in front of the ${c === 24 ? "hook" : c === 340 ? "wall" : "plate"}, in ${unit === "cm" ? "centimeters" : "meters"}?`,
          right: { value: gap, why: `λ = c/f = ${num(2 * gap)} ${unit}, and the nodes are half of that apart: ${num(gap)} ${unit}.` },
          wrong: [off(2 * gap, "loop-is-wave", "That's the whole wavelength. It holds two loops, so the nodes are half as far apart.", `λ = ${num(c)} / ${below(f)} = ${num(c / f)} m`), off(gap / 2, "half-way", "That's the distance from a node to the widest swing.", `λ/4 = ${num(gap / 2)} ${unit}`), off(((f / c) * scale) / 2, "upside-down", "You divided the frequency by the speed. A faster vibration has to bring the nodes closer together.", `${num(f)} / ${below(c)} = ${num(f / c)}`, `half of it${scale > 1 ? ", in centimeters" : ""}: ${num(((f / c) * scale) / 2)}`)],
          typed: { unit, hint: "First get the wavelength from the speed and the frequency. What fraction of it lies between two nodes?" },
          solution: [`In one second ${num(f)} waves fill ${num(c)} m, so λ = ${num(c)} / ${below(f)} = ${num(c / f)} m.`, "The wave and its echo cancel every half wavelength, starting at the end.", `${num(c / f)} / 2 = ${num(c / f / 2)} m${scale > 1 ? `, or ${num(gap)} cm` : ""}.`],
          sense: c === 340 ? "You can hear this. Move your head slowly toward the wall while the tone plays, and it gets louder and softer in turn." : c === 24 ? "Shake it faster and the nodes move closer together." : "In a microwave oven without a turntable, places like these leave cold spots in the food.",
          proof: () => { const w = c / f; let x = w * 0.1; const h = w / 2000; while (swing(x + h, w, 1) > swing(x, w, 1)) x += h; while (swing(x + h, w, 1) < swing(x, w, 1)) x += h; return x * scale; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [ratio, e] = r.pick([[1.5, 0.2], [2, 1 / 3], [3, 0.5], [4, 0.6], [5, 2 / 3], [7, 0.75], [9, 0.8], [19, 0.9], [1.25, 1 / 9]] as const), low = r.pick([1, 2, 3, 4, 5, 10, 20]), high = low * ratio, lost = r.chance(0.6), share = lost ? 1 - e * e : e * e;
        if (100 * share < 1) return null;
        return {
          question: `An engineer sends a steady wave down a cable and measures along it. She finds ${num(high)} volts at the best places and ${many(low, "volt")} at the quietest. What percent of the energy does the far end ${lost ? "swallow" : "send back"}?`,
          right: { value: 100 * share, why: `The size of the echo is r = ${num(high - low)} / ${num(high + low)} = ${num(e)}. Its energy is r² = ${num(e * e)}${lost ? `, so ${num(1 - e * e)} gets swallowed` : ""}.` },
          wrong: [
            off(100 * (lost ? 1 - e : e), "size-for-energy", `The echo is ${num(e)} times as big as the wave, but its energy goes as the square of that.`, `r = ${num(e)}`),
            off(100 * (lost ? e * e : 1 - e * e), "stopped-early", lost ? "That's the part that comes back. The question asks for the rest." : "That's the part that gets swallowed. The question asks for the rest."),
            off(100 * (lost ? 1 - 1 / ratio ** 2 : 1 / ratio ** 2), "upside-down", "You compared the quietest places with the best ones, but neither of those is the echo by itself.", `(${num(low)} / ${num(high)})² = ${num(1 / ratio ** 2)}`),
          ],
          typed: { unit: "percent", hint: "First get the size r of the echo from the two readings, and then the energy." },
          solution: [`At the best places wave + echo = ${num(high)}, and at the quietest wave − echo = ${num(low)}.`, `So the wave is ${num((high + low) / 2)} volts and the echo is ${num((high - low) / 2)}, which makes r = ${num(e)}.`, `Energy goes as the square of the size, so r² = ${num(e * e)} of it comes back.`, lost ? `The end swallows the rest, 1 − ${num(e * e)} = ${num(1 - e * e)}, or ${num(100 * share)} percent.` : `That's ${num(100 * share)} percent.`],
          sense: "If the two readings were equal there'd be no echo, and the end would swallow everything.",
          proof: () => { const s = solve((q) => swing(0.25, 1, q) - ratio * swing(0.5, 1, q), 0, 0.999), back = swing(0.25, 1, 0) ** 2 * s * s; return 100 * (lost ? 1 - back : back); },
        };
      }
      if (kind === 1) {
        const A = r.pick([1, 2, 3, 4, 5]), [part, x, s] = r.pick([["a twelfth", 1 / 12, 0.5], ["an eighth", 1 / 8, Math.SQRT1_2], ["a sixth", 1 / 6, sqrt(0.75)], ["a third", 1 / 3, sqrt(0.75)], ["five twelfths", 5 / 12, 0.5], ["three eighths", 3 / 8, Math.SQRT1_2]] as const), ans = 2 * A * s, w = r.pick([1.2, 2.4, 3.6, 4.8]), given = r.chance(0.5);
        return {
          question: `A steady wave that swings ${many(A, "centimeter")} to each side runs along a line to an end that's held, and all of it comes back. How far to each side, in centimeters, does the line swing ${given ? `${num(w * x)} m from the end, if the wavelength is ${num(w)} m` : `${part} of a wavelength from the end`}?`,
          right: { value: ans, why: `The swing is 2 × ${A} × sin k x. Here k x is ${num(360 * x)}°, and its sine is ${num(s, 4)}, which gives ${num(ans)} cm.` },
          wrong: [
            off(2 * A, "stopped-early", "That's the swing at the widest places, and this place isn't one of them."),
            off(A * s, "one-mode-only", "This leaves out the echo. Together the two swing 2 sin k x times as wide as the wave alone.", `${A} × ${num(s, 4)} = ${num(A * s)}`),
            off(2 * A * (x < 0.25 ? 4 * x : 2 - 4 * x), "grows-evenly", "You let the swing grow evenly from the node to the widest place. But the pattern is a sine, and it's steepest near the node.", `2 × ${A} × ${num(x < 0.25 ? 4 * x : 2 - 4 * x, 4)} = ${num(2 * A * (x < 0.25 ? 4 * x : 2 - 4 * x))}`),
          ],
          typed: { unit: "cm", hint: "The pattern is 2 sin k x times the wave. How many degrees is k x here? A whole wavelength is 360°." },
          solution: [...(given ? [`${num(w * x)} / ${num(w)} = ${num(x)} of a wavelength.`] : []), `A whole wavelength is a full turn, so the angle k x here is ${num(x)} × 360° = ${num(360 * x)}°.`, `The sine of ${num(360 * x)}° is ${num(s, 4)}.`, `Together the wave and its echo swing 2 × ${A} × ${num(s, 4)} = ${num(ans)} cm.`],
          sense: `It should lie between 0 at a node and ${2 * A} cm at the widest swing.`,
          proof: () => A * swing(x, 1, 1),
        };
      }
      const [what, c, unit, waves, counts] = r.pick([["A microwave oven without its turntable is heating a plate of chocolate. The microwaves bounce back and forth between metal walls, and the chocolate melts only in spots. Microwaves travel at 300 million m/s", 3e8, "thousand million", [12.2, 12, 11.8], [3, 4]], ["A student sends microwaves straight at a metal plate and moves a small detector back and forth in front of it. The microwaves travel at 300 million m/s", 3e8, "thousand million", [2.8, 3, 3.2, 2.5], [3, 4, 5, 6, 8, 10]]] as const), gaps = r.pick(counts), w = r.pick(waves), way = (gaps * w) / 2, f = c / (w / 100) / 1e9, spots = what.startsWith("A micro");
      return {
        question: `${what}. The distance from one ${spots ? "melted spot" : "node"} to the ${["third", "fourth", "fifth", "sixth", "", "eighth", "", "tenth"][gaps - 3]} one after it is ${num(way)} cm. How many ${unit} times a second do the microwaves vibrate?`,
        right: { value: f, why: `${gaps} loops fill ${num(way)} cm, so one loop is ${num(w / 2)} cm and the wave is ${num(w)} cm. Then f = c/λ = ${num(f)} thousand million a second.` },
        wrong: [
          off(2 * f, "loop-is-wave", `You took one loop for a whole wave. The wavelength is twice the distance between neighbors.`, `λ = ${num(way)} / ${gaps} = ${num(w / 2)} cm`, `300,000,000 / ${num(w / 200)} = ${num(2 * f * 1e9)} a second`),
          off(f / gaps, "stopped-early", `There are ${gaps} loops between the two marks, not one.`, `λ = 2 × ${num(way)} = ${num(2 * way)} cm`, `300,000,000 / ${num(way / 50)} = ${num((f * 1e9) / gaps)} a second`),
          off((c * (w / 100)) / 1e9, "upside-down", "You multiplied the speed by the wavelength, but a shorter wave has to vibrate faster.", `300,000,000 × ${num(w / 100)} = ${num(c * (w / 100))}`),
        ],
        typed: { unit: "thousand million a second", hint: "How long is one loop, and how long is the wave? Then f = c/λ, with λ in meters." },
        solution: [`From the first mark to the ${["third", "fourth", "fifth", "sixth", "", "eighth", "", "tenth"][gaps - 3]} one after it there are ${gaps} loops, so one loop is ${num(way)} / ${gaps} = ${num(w / 2)} cm.`, `A loop is half a wave, so λ = ${num(w)} cm = ${num(w / 100)} m.`, `f = c/λ = 300,000,000 / ${num(w / 100)} = ${num(f * 1e9)} a second.`],
        sense: spots ? "Real microwave ovens work at 2.45 thousand million a second. You can measure it with a bar of chocolate and a ruler." : "No one could count vibrations this fast, but you can find the number with a ruler.",
        // Try several frequencies, walk the way and count the still points on it.
        proof: () => [0.25, 0.5, 1, 1.5, 2, 4].map((m) => m * f).find((q) => { const wave = 30 / q; let still = 0; for (let j = 1; (j * wave) / 100 <= way * 1.0001; j++) if (swing((j * wave) / 100, wave, 1, 12) < 0.01) still++; return still === gaps && swing(way, wave, 1, 12) < 0.01; }) ?? 0,
      };
    },
  },
  {
    id: "fitting", name: "Waves that fit between two held ends",
    spot: "A string, a rope or a wire is held at both ends. You're asked which patterns it can have, for the frequency of one of them, or how its length, tension and weight change the note.",
    teach: [
      "Two people swing a jump rope. If they turn it gently it makes one big belly. Turned faster it can make two, with a quiet point in the middle, and with some skill even three. Nobody has ever made two and a half, because the last half belly would have to be wide open right where a hand is holding the rope.",
      "Each belly is half a wave. So with one belly the wave is twice as long as the rope, with two it's as long as the rope, and with three it's 2/3 of it. How often does the rope swing? Follow a hump. It runs to the far hand and back, a distance of 2 L, and then everything is as before. At 8 m/s on a 2 m rope that's 4 m in half a second, so 2 swings a second. With two bellies it's 4, and with three it's 6.",
      "What makes the hump fast or slow? The tension pulls a bent piece of rope straight, so a tighter rope reacts more quickly, and a heavier one more slowly. The square of the speed is the tension divided by the mass per meter. So four times the tension doubles the speed, and that doubles every frequency.",
    ],
    see: {
      demo: { module: "waves", params: { harmonic: 1, tension: 40, length: 0.65 }, sliders: ["harmonic", "length", "tension"] },
      guess: "The string is pulled with 40 N and has one loop, at 89 Hz. Guess the frequency for four times the tension, 160 N. Then go back to 40 N and guess it for half the length, about 0.33 m.",
      saw: "With 160 N it's 178 Hz, which is twice as much and not four times, because the speed goes as the square root of the tension. With about half the length it's 175 Hz, nearly double. Two loops on the first string give 178 Hz as well.",
    },
    plan: [
      "Check that both ends are held. Then n loops, each half a wave, fill the length, so λ = 2L/n.",
      "If you don't have the speed, it's c = √(tension ÷ mass per meter).",
      "The lowest frequency is c/(2L).",
      "The others are 2, 3, 4 times that, with nothing in between.",
      "Check that shorter, tighter or lighter gives a higher note.",
    ],
    say: {
      ask: "Why does a guitar string give a clear note, when you can pluck it any way you like?",
      points: ["Whatever you start runs to one end and back again", "After a distance of 2 L everything is as it was", "So every motion repeats itself c/(2 L) times a second", "All the modes in it are whole multiples of this"],
      model: "Because everything on the string takes the same time. Whatever shape I start, it runs to one end and gets flipped, runs to the other end and gets flipped back, and then it's as it was. So every motion of the string repeats after the same time, however I pluck it. Each mode in it fits a whole number of swings into that time, so the ear hears one note.",
    },
    step: "Two walls",
    before: { lesson: "sound", what: "how speed, wavelength and frequency go together, and what the wave equation says" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.int(0, 3);
        if (kind === 0) {
          const [what, L, speeds] = r.pick([["A guitar string", 0.65, [143, 191, 214.5, 286, 325]], ["A violin string", 0.33, [132, 194.04, 290.4, 435.6]], ["A bass string", 0.86, [70.52, 94.6, 126.42]], ["A clothesline", 8, [16, 20, 24, 32]], ["A cello string", 0.7, [91, 137.2, 205.8, 308]], ["A piano wire", 1.2, [216, 264, 312, 360]], ["A rope between two posts", 3, [12, 15, 18, 24]]] as const), c = r.pick(speeds), f = c / (2 * L);
          return {
            question: `${what} is ${L} m long and held at both ends. Waves travel along it at ${num(c, 5)} m/s. How many times a second does it swing in its lowest mode?`,
            right: { value: f, why: `One loop is half a wave, so the wave is ${num(2 * L)} m long, and ${num(c, 5)} / ${num(2 * L)} = ${num(f)} a second.` },
            wrong: [off(c / L, "loop-is-wave", "You took the length for the whole wavelength, but one loop is only half a wave.", `${num(c, 5)} / ${L} = ${num(c / L)}`), off(c / (4 * L), "wrong-ends", "That's the rule for something with one free end. Here both ends are held.", `${num(c, 5)} / (4 × ${L}) = ${num(c / (4 * L))}`), off((2 * L) / c, "upside-down", "That's the time of one swing, in seconds. The question asks how many there are in a second.", `${num(2 * L)} / ${num(c, 5)} = ${num((2 * L) / c)}`)],
            typed: { unit: "times a second", hint: "How long is the longest wave that fits? One loop is only part of it." },
            solution: ["In the lowest mode there's one loop from end to end.", `A loop is half a wave, so the wave is 2 × ${L} = ${num(2 * L)} m long.`, `In a second ${num(c, 5)} m of wave go by: ${num(c, 5)} / ${num(2 * L)} = ${num(f)} swings.`],
            sense: `Here's another way to see it. A hump needs ${num((2 * L) / c)} s to go to one end and back, and that's one swing.`,
            proof: () => { const n = 12; return c / (comesBack(n, [true, true]) * (L / n)); },
          };
        }
        if (kind === 1) {
          const [what, f1] = r.pick([["A guitar string", r.pick([82.4, 110, 147, 196, 247, 330])], ["A violin string", r.pick([196, 294, 440, 660])], ["A long rope", r.pick([1.5, 2, 2.5, 3])], ["A cello string", r.pick([65.4, 98, 147, 220])], ["A piano wire", r.pick([55, 110, 131, 262])]] as const), n = r.int(2, 7), back = r.chance(0.3);
          return back ? {
            question: `${what} has its lowest mode at ${num(f1)} vibrations a second. Which mode vibrates ${num(f1 * n)} times a second? Give its number, which is also the number of loops.`,
            right: { value: n, why: `The modes are whole multiples of the lowest one, and ${num(f1 * n)} / ${num(f1)} = ${n}.` },
            wrong: [off(n * 2, "loop-is-wave", "Mode n has n loops, not 2n. The lowest mode has one loop."), off(n - 1, "half-way", "You counted the steps above the lowest mode, but the lowest one is number 1 itself.", `${n} − 1 = ${n - 1}`), off(n * n, "grows-evenly", "Nothing gets squared on a string, because all its waves move at the same speed.", `${n}² = ${n * n}`)],
            typed: { unit: "", hint: "How many times the lowest frequency is that?" },
            solution: ["On a string held at both ends, mode n has n loops and n times the lowest frequency.", `${num(f1 * n)} / ${num(f1)} = ${n}, so it's mode ${n}, with ${n} loops.`],
            sense: `Between its loops it has ${many(n - 1, "node")}, not counting the ends.`,
            proof: () => { for (let k = 1; k < 20; k++) if (Math.abs(f1 * (k * PI) - f1 * n * PI) < 1e-6 * f1) return k; return 0; },
          } : {
            question: `${what} has its lowest mode at ${num(f1)} vibrations a second. How many times a second does it vibrate in mode ${n}?`,
            right: { value: n * f1, why: `With ${n} loops the wave is ${n} times shorter, so it vibrates ${n} times as often: ${n} × ${num(f1)} = ${num(n * f1)}.` },
            wrong: [off((2 * n - 1) * f1, "wrong-ends", "That's the rule for one free end, where only the odd multiples exist. Here both ends are held.", `${2 * n - 1} × ${num(f1)} = ${num((2 * n - 1) * f1)}`), off(n * n * f1, "grows-evenly", "Nothing gets squared on a string, because all its waves move at the same speed.", `${n * n} × ${num(f1)} = ${num(n * n * f1)}`), off((n + 1) * f1, "half-way", "You counted the lowest mode as number 0, but it's number 1.", `${n + 1} × ${num(f1)} = ${num((n + 1) * f1)}`)],
            typed: { unit: "times a second", hint: "How much shorter is the wave with this many loops? Its speed stays the same." },
            solution: [`Mode ${n} puts ${n} loops on the same length, so its wave is ${n} times shorter than the lowest one.`, "All waves on the string move at the same speed, so a shorter wave goes by more often.", `${n} × ${num(f1)} = ${num(n * f1)} vibrations a second.`],
            sense: "A string held at both ends has every whole multiple, and nothing in between.",
            proof: () => { const shape = (x: number) => sin(n * PI * x), low = (x: number) => sin(PI * x), at = 0.37 / n; return f1 * sqrt((bend(shape, at, 1e-4) / shape(at)) / (bend(low, 0.37, 1e-4) / low(0.37))); },
          };
        }
        if (kind === 2) {
          const L = r.pick([0.6, 0.9, 1.2, 1.5, 1.8, 2.4, 3, 3.6]), n = r.int(1, 6), w = (2 * L) / n;
          return {
            question: `A line ${num(L)} m long is held at both ends and swings with ${many(n, "loop")}. How long is the wave, in meters?`,
            right: { value: w, why: `${n === 1 ? "The loop is" : `The ${n} loops are`} ${num(L / n)} m${n === 1 ? "" : " each"}, and a wave has two loops: ${num(w)} m.` },
            wrong: [off(L / n, "loop-is-wave", "That's the length of one loop. A whole wave is two loops, a hill and a valley.", ...(n > 1 ? [`${num(L)} / ${n} = ${num(L / n)}`] : [])), off((4 * L) / n, "wrong-ends", "That's the rule for one free end, where the smallest piece is a quarter wave.", `4 × ${num(L)}${n > 1 ? ` / ${n}` : ""} = ${num((4 * L) / n)}`), off(2 * L * n, "upside-down", "You multiplied by the number of loops, but more loops mean shorter waves.", `2 × ${num(L)} × ${n} = ${num(2 * L * n)}`)],
            typed: { unit: "m", hint: "How long is one loop? And how many loops make a whole wave?" },
            solution: [n === 1 ? `The one loop fills the whole ${num(L)} m.` : `${n} loops share ${num(L)} m, so one loop is ${num(L / n)} m long.`, `A whole wave is two of them, a hill and a valley: 2 × ${num(L / n)} = ${num(w)} m.`],
            sense: n === 1 ? "The longest wave that fits is longer than the line itself, because only half of it is there." : n === 2 ? "So exactly one wave fits on the line." : `So ${num(n / 2)} waves fit on the line.`,
            proof: () => { const shape = (x: number) => sin((n * PI * x) / L), at = (0.3 * L) / n; return TAU / sqrt(-bend(shape, at, L * 1e-4) / shape(at)); },
          };
        }
        const [what, f1] = r.pick([["A wire", r.pick([40, 50, 60, 80, 100, 120, 150, 200])], ["A guitar string", r.pick([82, 110, 147, 196, 246, 330])], ["A violin string", r.pick([196, 294, 440, 660])], ["A stretched rubber cord", r.pick([8, 10, 12, 20, 30])]] as const), good = r.int(2, 6), [a, b, c3] = r.some([1.5, 2.5, 3.5, 4.5, 0.5, 5.5], 3);
        return {
          question: `${what} is held at both ends. Its lowest mode has ${f1} vibrations a second. At which of these frequencies can it also vibrate by itself?`,
          right: yes(`${num(f1 * good)} a second`, `That's ${good} times the lowest, a pattern of ${good} loops.`),
          wrong: [a, b, c3].map((m) => not(`${num(f1 * m)} a second`, m < 1 ? "wrong-ends" : "any-pattern", m < 1 ? "That's half the lowest one. One loop is already the longest wave that fits between two held ends." : `That's ${num(m)} times the lowest. The pattern would need ${num(m)} loops, and then the far end couldn't stay still.`)),
          solution: ["Only whole loops fit between two held ends: 1, 2, 3 and so on.", `So the frequencies are whole multiples of ${f1}.`, `${num(f1 * good)} / ${f1} = ${good} is a whole number, and the others aren't.`],
          sense: "You can force it into other rhythms by shaking it, but it won't keep them up when you let go.",
          proof: () => `${num([good, a, b, c3].filter((m) => Math.abs(sin(m * PI)) < 1e-6).map((m) => m * f1)[0])} a second`,
        };
      }
      /** The rhythm of n loops on real beads: the pull of the line on a bead that is bent out, shared by its mass. */
      const real = (L: number, pull: number, perMeter: number, n = 1) => { const h = L / 4000, y = (x: number) => 1e-3 * sin((n * PI * x) / L), x = L * (0.41 / n), force = pull * ((y(x + h) - y(x)) / h - (y(x) - y(x - h)) / h); return sqrt(-force / (perMeter * h) / y(x)) / TAU; };
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [what, L, m, cs, per] = r.pick([["A steel guitar string", 0.65, 0.001, [200, 220, 250, 280], "gram"], ["A thick guitar string", 0.65, 0.004, [130, 140, 150], "gram"], ["A clothesline", 5, 0.05, [20, 30, 40], "gram"], ["A climbing rope stretched between two trees", 20, 0.07, [40, 50, 60, 80], "gram"], ["A violin string", 0.33, 0.002, [150, 200, 250], "gram"], ["A steel cable", 30, 1.5, [100, 120, 150], "kilogram"]] as const), c = r.pick(cs), T = round(m * c * c, 4), f = c / (2 * L), mass = per === "gram" ? many(m * 1000, "gram") : many(m, "kilogram"), n = r.pick([1, 1, 2, 3]);
          return {
            question: `${what} is ${L} m long and held at both ends. One meter of it has a mass of ${mass}, and it's pulled tight with ${num(T, 4)} N. How many times a second does it vibrate ${n === 1 ? "in its lowest mode" : `with ${n} loops`}?`,
            right: { value: n * f, why: `c = √(${num(T, 4)} / ${num(m)}) = ${num(c)} m/s, and ${n === 1 ? "" : `${n} × `}${num(c)} / ${num(2 * L)} = ${num(n * f)}.` },
            wrong: [
              off((2 * n * c) / (2 * L), "loop-is-wave", "You took a loop for a whole wave, but it's only half of one.", `${n === 1 ? "" : `${n} × `}${num(c)} / ${L} = ${num((n * c) / L)}`),
              off((n * c * c) / (2 * L), "grows-evenly", "The root is missing. Tension divided by mass per meter is the square of the speed.", `${num(T, 4)} / ${num(m)} = ${num(c * c)}`, `${n === 1 ? "" : `${n} × `}${num(c * c)} / ${num(2 * L)} = ${num((n * c * c) / (2 * L))}`),
              off(c, "stopped-early", "That's the speed of the wave in meters per second. Now find how many waves go by in a second."),
              ...(n > 1 ? [off(f, "one-mode-only", `That's the lowest mode. With ${n} loops it vibrates ${n} times as often.`, `${num(c)} / ${num(2 * L)} = ${num(f)}`)] : []),
            ],
            typed: { unit: "times a second", hint: "Start with the speed. Its square is the tension divided by the mass per meter, with the mass in kilograms." },
            solution: [`c² = tension / mass per meter = ${num(T, 4)} / ${num(m)} = ${num(c * c)}, so c = ${num(c)} m/s.`, `${n === 1 ? "One loop is" : `${n} loops are`} ${n === 1 ? "half a wave" : n === 2 ? "one whole wave" : `${num(n / 2)} waves`}, so λ = 2 × ${L}${n > 1 ? ` / ${n}` : ""} = ${num((2 * L) / n, 4)} m.`, `f = c/λ = ${num(c)} / ${num((2 * L) / n, 4)} = ${num(n * f)} vibrations a second.`],
            sense: f > 60 ? "That's a note in the range of the instrument." : "That's slow enough to see.",
            proof: () => real(L, T, m, n),
          };
        }
        if (kind === 1) {
          const f = r.pick([110, 147, 165, 196, 220, 247, 294, 330]), [change, factor, naive, why] = r.pick([
            ["pull it four times as tight", 2, 4, "The speed goes as the square root of the tension, and √4 = 2."], ["pull it 1.44 times as tight", 1.2, 1.44, "The speed goes as the square root of the tension, and √1.44 = 1.2."], ["press it down in the middle, so only half of it swings", 2, 0.5, "With half the length a hump has half as far to go, so the frequency doubles."],
            ["press it down so only two thirds of it swings", 1.5, 2 / 3, "Two thirds of the length gives 1 / (2/3) = 1.5 times the frequency."], ["press it down so only three quarters of it swings", 4 / 3, 0.75, "Three quarters of the length gives 1 / (3/4) = 4/3 times the frequency."], ["take a string with the same length and tension but four times the mass per meter", 0.5, 0.25, "The speed goes as 1 over the square root of the mass per meter, and 1/√4 = ½."], ["loosen it to a quarter of the tension", 0.5, 0.25, "The speed goes as the square root of the tension, and √(1/4) = ½."],
          ] as const);
          const length = change.startsWith("press"), other = 1 / factor, by = factor === 4 / 3 ? "4/3" : num(factor);
          return {
            question: `A guitar string gives ${f} vibrations a second. Now you ${change}. How many vibrations a second do you get?`,
            right: { value: f * factor, why: `${why} So it's ${f} × ${by} = ${num(f * factor)}.` },
            wrong: [
              off(f * naive, length ? "upside-down" : "grows-evenly", length ? "A shorter string gives a higher note, so the length belongs on the bottom." : "You used the number as it is. It's the square of the speed that changes by this factor, so take the root.", `${f} × ${naive === 2 / 3 ? "2/3" : num(naive)} = ${num(f * naive)}`),
              off(length ? f * factor * factor : f * other, length ? "grows-evenly" : "upside-down", length ? "The length isn't squared. The frequency goes as 1 over the length." : "You used the factor upside down. Tighter is higher and heavier is lower.", length ? `${f} × ${by} × ${by} = ${num(f * factor * factor)}` : `${f} × ${num(other)} = ${num(f * other)}`),
            ],
            typed: { unit: "a second", hint: "f = c/(2L), and c² is tension divided by mass per meter. What has changed, and does it come in squared, as a root or plain?" },
            solution: ["The lowest frequency is c/(2L), and c² = tension / mass per meter.", why, `So the frequency becomes ${f} × ${by} = ${num(f * factor)}.`],
            sense: factor > 1 ? "Shorter or tighter means higher, as every guitar player knows." : "Looser or heavier means lower. That's why bass strings are thick.",
            proof: () => { const L = 0.65, m = 0.002, T = m * (2 * L * f) ** 2; return length ? real(L / factor, T, m) : change.startsWith("take") ? real(L, T, m * 4) : real(L, T * factor * factor, m); },
          };
        }
        const L = r.pick([1.5, 2, 2.5, 3, 4, 5, 6]), n = r.pick([2, 3, 4, 5]), f = r.pick([3, 4, 5, 6, 8]), c = (2 * L * f) / n;
        if (c < 4 || c > 30) return null;
        return {
          question: `You shake a rope ${num(L)} m long that's held at the far end. At ${f} swings a second it settles into ${n} steady loops. (Your hand hardly moves, so it counts as held.) How fast do waves travel along the rope, in m/s?`,
          right: { value: c, why: `One loop is ${num(L / n)} m, so the wave is ${num((2 * L) / n, 4)} m, and c = λ f = ${num((2 * L) / n, 4)} × ${f} = ${num(c)} m/s.` },
          wrong: [off((L * f) / n, "loop-is-wave", "You used the length of one loop as the wavelength, but a loop is only half a wave.", `${num(L / n, 4)} × ${f} = ${num((L * f) / n)}`), off(2 * L * f, "one-mode-only", `That would be right for a single loop, but here there are ${n}.`, `2 × ${num(L)} × ${f} = ${num(2 * L * f)}`), off(((2 * L) / n) / f, "upside-down", "You divided by the frequency. Many waves go by in a second, so multiply.", `${num((2 * L) / n, 4)} / ${f} = ${num((2 * L) / n / f)}`)],
          typed: { unit: "m/s", hint: "How long is one loop, and how long is the wave? How many waves leave your hand in a second?" },
          solution: [`${n} loops share ${num(L)} m, so each one is ${num(L / n)} m long.`, `A wave is two loops: λ = ${num((2 * L) / n, 4)} m.`, `${f} waves leave your hand each second, one behind the other: c = ${f} × ${num((2 * L) / n, 4)} = ${num(c)} m/s.`],
          sense: `A hump would take ${num((2 * L) / c)} s to reach the far end and come back. In that time your hand makes exactly ${n} swings.`,
          proof: () => solve((v) => sin((TAU * f * L) / v), c * 0.88, c * 1.12),
        };
      }
      const kind = r.int(0, 3);
      if (kind === 0) {
        const f1 = r.pick([1.5, 2, 2.5, 3, 40, 50, 60, 75, 80, 110]), n = r.int(3, 8), lo = n * f1, hi = (n + 1) * f1, L = f1 < 10 ? r.pick([2, 3, 4, 5]) : r.pick([0.5, 0.6, 0.8, 1]), speed = r.chance(0.5), what = f1 < 10 ? "A long rope" : "A wire", ans = speed ? 2 * L * f1 : f1;
        return {
          question: `${what} is held at both ends. As you slowly shake it faster, it swings strongly at ${num(lo)} times a second, and the next time that happens is at ${num(hi)}. In between it stays calm. ${speed ? `It's ${num(L)} m long. How fast do waves travel along it, in m/s?` : "How many times a second does it swing in its lowest mode?"}`,
          right: { value: ans, why: `Neighboring modes are one lowest frequency apart: ${num(hi)} − ${num(lo)} = ${num(f1)}.${speed ? ` And c = 2 L f = 2 × ${num(L)} × ${num(f1)} = ${num(ans)} m/s.` : ""}` },
          wrong: speed ? [
            off(L * f1, "loop-is-wave", "In the lowest mode the wave is twice as long as the line.", `${num(L)} × ${num(f1)} = ${num(L * f1)}`), off(2 * L * lo, "one-mode-only", `You took ${num(lo)} for the lowest mode, but there may be lower ones. What counts is the gap between neighbors.`, `2 × ${num(L)} × ${num(lo)} = ${num(2 * L * lo)}`), off(f1, "stopped-early", "That's the lowest frequency. Multiply it by the wavelength to get the speed.", `${num(hi)} − ${num(lo)} = ${num(f1)}`),
          ] : [
            off(lo, "one-mode-only", `${num(lo)} is only the first one you came across. There may be lower ones.`), off(f1 / 2, "wrong-ends", "With one free end, neighbors are two lowest frequencies apart. Here both ends are held, and it's one.", `${num(f1)} / 2 = ${num(f1 / 2)}`), off((lo + hi) / 2, "rhythm-for-trade", "Halfway between the two is exactly where it doesn't swing.", `(${num(lo)} + ${num(hi)}) / 2 = ${num((lo + hi) / 2)}`),
          ],
          typed: { unit: speed ? "m/s" : "times a second", hint: "The modes are whole multiples of the lowest one. So how far apart are two neighbors?" },
          solution: ["With both ends held, the modes are 1, 2, 3 times the lowest one, and so on.", `So two neighbors differ by exactly one lowest frequency: ${num(hi)} − ${num(lo)} = ${num(f1)}.`, `Check: ${num(lo)} is ${n} times that and ${num(hi)} is ${n + 1} times.`, ...(speed ? [`In the lowest mode the wave is 2 × ${num(L)} = ${num(2 * L)} m long, so c = ${num(2 * L)} × ${num(f1)} = ${num(ans)} m/s.`] : [])],
          sense: "You never had to see the lowest mode itself. Two neighbors give it away.",
          proof: () => { for (let k = 1; k < 30; k++) { const base = lo / k; if (Math.abs(hi / base - (k + 1)) < 1e-9) return speed ? 2 * L * base : base; } return 0; },
        };
      }
      if (kind === 1) {
        const [what, m, L] = r.pick([["A violin string", 0.6, 0.33], ["A guitar string", 0.4, 0.65], ["A cello string", 2, 0.7], ["A piano wire", 5, 1.1], ["A guitar string", 1.1, 0.65]] as const), f = r.pick(what === "A violin string" ? [392, 440, 494] : what === "A guitar string" ? (m < 1 ? [247, 330] : [147, 196]) : what === "A cello string" ? [147, 220] : [98, 131, 165]), c = 2 * L * f, T = (m / 1000) * c * c;
        return {
          question: `${what} swings on a length of ${L} m and has ${m} grams of mass in each meter. Its lowest mode should have ${f} vibrations a second. How many newtons must it be pulled with?`,
          right: { value: T, why: `c = 2 × ${L} × ${f} = ${num(c)} m/s, and the tension is ${num(m / 1000)} × ${num(c)}² = ${num(T)} N.` },
          wrong: [
            off((m / 1000) * c, "grows-evenly", "The square is missing. The tension is the mass per meter times the square of the speed.", `${num(m / 1000)} × ${num(c)} = ${num((m / 1000) * c)}`),
            off(T / 4, "loop-is-wave", "You took the length for the whole wave. That makes the speed half as big and the tension a quarter.", `c = ${L} × ${f} = ${num(c / 2)} m/s`),
            off(T * 4, "wrong-ends", "That uses the rule for one free end, c = 4 L f. Here both ends are held.", `c = 4 × ${L} × ${f} = ${num(2 * c)} m/s`),
          ],
          typed: { unit: "N", hint: "What speed does this note need on this length? Then solve c² = tension / mass per meter for the tension." },
          solution: [`In the lowest mode the wave is 2 × ${L} = ${num(2 * L)} m long, so c = ${num(2 * L)} × ${f} = ${num(c)} m/s.`, "c² = tension / mass per meter, so tension = mass per meter × c².", `${m} grams is ${num(m / 1000)} kg, so the tension is ${num(m / 1000)} × ${num(c)}² = ${num(T)} N.`],
          sense: `That's like the weight of ${num(T / G_EARTH, 2)} kg. ${T > 300 ? "A piano has over 200 of these wires, so its iron frame has to hold up against many tons." : "Strings are pulled surprisingly hard."}`,
          proof: () => solve((pull) => real(L, pull, m / 1000) - f, 1, 20000),
        };
      }
      if (kind === 2) {
        const ratio = r.pick([[9 / 8, "9/8"], [6 / 5, "6/5"], [5 / 4, "5/4"], [4 / 3, "4/3"], [3 / 2, "3/2"], [1.0595, "1.0595"]] as const), L = r.pick([60, 63, 64.8, 65, 66]), q = ratio[0], cut = L * (1 - 1 / q), by = q === 4 / 3 ? "(4/3)" : num(q), f = r.pick([110, 147, 196, 220, 247, 330]);
        return {
          question: `A guitar string ${L} cm long gives ${f} vibrations a second. You want ${num(f * q)}, which is ${ratio[1]} times as many. How many centimeters from the end do you have to press it down, so that the longer part gives this note?`,
          right: { value: cut, why: `The part that swings has to be ${L} / ${by} = ${num(L / q, 4)} cm long. So press it ${L} − ${num(L / q, 4)} = ${num(cut)} cm from the end.` },
          wrong: [
            off(L / q, "stopped-early", "That's how much has to swing. The question asks how far from the end your finger goes.", `${L} / ${by} = ${num(L / q, 4)}`),
            off(L * (q - 1), "upside-down", `You took away ${q === 4 / 3 ? "a third" : num(round(q - 1, 4))} of the length. But the new length is the old one divided by ${by}.`, `${L} × ${q === 4 / 3 ? "1/3" : num(round(q - 1, 4))} = ${num(L * (q - 1))}`),
            off(L * (1 - 1 / (q * q)), "grows-evenly", "You squared the factor, but the frequency goes as 1 over the length, with no square.", `${L} / ${by}² = ${num(L / (q * q), 4)}`, `${L} − ${num(L / (q * q), 4)} = ${num(L * (1 - 1 / (q * q)))} cm`),
          ],
          typed: { unit: "cm", hint: "How long does the swinging part have to be? The waves still travel at the same speed." },
          solution: ["The string is as tight as before, so waves travel along it at the same speed.", `f = c/(2L), so to get ${ratio[1]} times the frequency we divide the length by ${by}: ${L} / ${by} = ${num(L / q, 4)} cm.`, `The finger goes ${L} − ${num(L / q, 4)} = ${num(cut)} cm from the end.`],
          sense: q < 1.07 ? "That's the first fret. It's the widest one, and they get narrower from there, because each one takes the same fraction of what's left." : "A guitar has a fret at about this place.",
          proof: () => solve((x) => real((L - x) / 100, 100, 0.002) / real(L / 100, 100, 0.002) - q, 0.1, L * 0.7),
        };
      }
      const H = r.pick([1, 2, 3, 4, 5, 6, 8, 10]), h = H * r.pick([0.25, 0.5, 1]), c = sqrt(G_EARTH * h), [what, per] = r.pick([["A heavy chain", 2], ["A thin chain", 0.4], ["A climbing rope", 0.07], ["A long rope", 0.2], ["A ship's rope", 1.2]] as const), top = r.chance(0.3);
      if (h < 0.5) return null;
      return top ? {
        question: `${what} hangs freely from a hook, with its lower end loose. Compare a point ${num(4 * h)} m above the lower end with one ${num(h)} m above it. How many times as fast does a small wave travel at the higher one?`,
        right: { value: 2, why: "The tension is the weight of what hangs below. With four times the length below, the tension is four times as big, and the speed goes as its square root, so it doubles." },
        wrong: [off(4, "grows-evenly", "The tension is four times as big, but it's the square of the speed that goes with the tension."), off(1, "like-a-string", "On a stretched string the speed is the same everywhere, but here the tension grows with the height."), off(0.5, "upside-down", "Higher up there's more weight to carry, so the tension is bigger and waves travel faster, not slower.")],
        typed: { unit: "times", hint: "What pulls it tight at each of these places? Then use c² = tension / mass per meter." },
        solution: ["Each place carries the piece that hangs below it, so the tension is mass per meter × height × g.", "Divide by the mass per meter, and c² = g h.", "At four times the height c² is four times as big, so c is twice as big."],
        sense: "The mass per meter cancels, so it doesn't matter whether the thing is thin or thick.",
        proof: () => { const speed = (y: number) => { let weight = 0; for (let i = 0; i < 1000; i++) weight += (per * y * G_EARTH) / 1000; return sqrt(weight / per); }; return speed(4 * h) / speed(h); },
      } : {
        question: `${what} hangs freely from a hook, with its lower end loose. Each meter of it has a mass of ${num(per)} kg. How fast does a small wave travel at a place ${num(h)} m above the lower end, in m/s?`,
        right: { value: c, why: `The tension there is the weight of the ${num(h)} m below. Divide it by the mass per meter and you get c² = 9.8 × ${num(h)}, so c = ${num(c)} m/s.` },
        wrong: [
          off(c * c, "grows-evenly", "That's the square of the speed. Take the root.", `9.8 × ${num(h)} = ${num(c * c)}`),
          off(sqrt(per * G_EARTH * h), "stopped-early", `That's the root of the tension. You have to divide by the ${num(per)} kg per meter first, and then the mass cancels.`, `√(${num(per)} × 9.8 × ${num(h)}) = ${num(sqrt(per * G_EARTH * h))}`),
          off(sqrt(2 * G_EARTH * h), "half-way", "That's how fast something moves after falling this far. For the wave c² = g h, without the 2.", `√(2 × 9.8 × ${num(h)}) = ${num(sqrt(2 * G_EARTH * h))}`),
        ],
        typed: { unit: "m/s", hint: "How much weight hangs below this place? That's the tension there." },
        solution: [`This place carries the ${num(h)} m below it, so the tension is ${num(per)} × ${num(h)} × 9.8 = ${num(per * h * G_EARTH)} N.`, `c² = tension / mass per meter = ${num(per * h * G_EARTH)} / ${num(per)} = ${num(c * c)}.`, `So c = ${num(c)} m/s. The mass per meter has canceled.`],
        sense: "Higher up the wave moves faster, because the chain or rope carries more weight there. So the loops of a mode are longer at the top.",
        proof: () => { let weight = 0; for (let i = 0; i < 1000; i++) weight += (per * h * G_EARTH) / 1000; const s = 1e-3, k = 7, y = (x: number) => 1e-3 * sin(k * x), x = 0.1, pull = weight * ((y(x + s) - y(x)) / s - (y(x) - y(x - s)) / s); return sqrt(-pull / (per * s) / y(x)) / k; },
      };
    },
  },
  {
    id: "quarter-waves", name: "One end held, one end free",
    spot: "One end is held still and the other can swing, like a pipe closed at one end, an ear canal, or a rod clamped on one side. You're asked for the notes, the length, or whether an end is open.",
    teach: [
      "Clamp a ruler to the edge of a table and flick its end. The clamped end can't move and the loose end swings the widest. That isn't a whole loop, only half of one, and from the node to the widest swing is a quarter of a wave. (Only this first picture comes from the ruler. It's stiff, so its higher notes follow a rule of their own.)",
      "Now take a rope that's held at one end and free at the other, and ask what else fits. The next place of widest swing comes half a wave later, so the rope can hold 1 quarter wave, or 3, or 5. With 2 or 4 quarters there would be a node at the loose end, and nothing keeps that end still. So the frequencies go as 1, 3, 5, and every second one is missing.",
      "Air in a pipe does the same thing. It can't move at the closed end, and at the open end it's free to swing. A pipe of 0.25 m, closed at one end, has a longest wave of 1 m. At 340 m/s that's 340 a second, and the next one is 1,020. Open at both ends, the same pipe starts at 680 and also has 1,360 and 2,040. So one lid cuts the lowest frequency in half and takes away every second multiple.",
    ],
    see: {
      demo: { plot: "lineend" },
      guess: "This graph shows how wide a steady wave swings at each distance from its end. It was made for an electric cable, but with 0 Ω at the end you get the pattern of any wave that's held still there. Let 0 be the closed end of a pipe. The open end has to be where the wave swings the most. Guess at which distances that is, counted in wavelengths, and then read them off.",
      saw: "It swings the most at 0.25, 0.75 and 1.25 wavelengths, which is 1, 3 and 5 quarters. At 0.5 and 1, which is 2 and 4 quarters, it stands still, so the open end can't be there.",
    },
    plan: [
      "Look at both ends. If one is held and one is free, count quarter waves.",
      "The longest wave is 4 times the length, so the lowest frequency is f = c/(4L).",
      "The others are 3, 5, 7 times that. The even multiples are missing.",
      "If you're given two neighboring notes, they're two lowest frequencies apart.",
      "As a check, the same thing with two equal ends would start twice as high.",
    ],
    say: {
      ask: "Two pipes are equally long. One is open at both ends, and the other has a lid on one end. Why does the one with the lid sound so much lower?",
      points: ["At an open end the air swings the most, and at the lid it can't move", "With two open ends, the smallest piece that fits is half a wave", "With a lid, it's a quarter of a wave", "So the wave is twice as long, and the note is half as high"],
      model: "At an open end the air swings the most, and at the lid it can't move. From one place of widest swing to the next is half a wave, so that's what a pipe with two open ends holds. From a node to the widest swing is only a quarter of a wave, and that's what the pipe with the lid holds. So its wave is twice as long, and its note is half as high.",
    },
    step: "Held at one end, free at the other",
    before: { lesson: "sound", what: "that air moves back and forth along the way in a sound wave, and that sound travels at 340 m/s" },
    make: (r, level): Made | null => {
      const C = 340;
      /** The rhythms of a thing held at 0 and free at L, found by trying: the curve must be level at the free end. */
      const rhythms = (L: number, c: number, count: number, bothAlike = false) => { const found: number[] = [], edge = (f: number) => (bothAlike ? sin((TAU * f * L) / c) : Math.cos((TAU * f * L) / c)), step = c / (40 * L); for (let f = step * 0.37; found.length < count; f += step) if (edge(f) > 0 !== edge(f + step) > 0) found.push(solve(edge, f, f + step)); return found; };
      const PIPES = [["An organ pipe with a lid on top", [0.5, 0.625, 1, 1.25, 2]], ["A drinking straw that you close at the bottom with your finger", [0.17, 0.2, 0.21]], ["A plastic tube that is closed at one end", [0.34, 0.4, 0.5, 0.68]], ["A test tube", [0.1, 0.125, 0.16]], ["The shaft of a well, closed at the bottom by the water,", [5, 6.8, 8.5, 10]], ["The canal of your ear, closed inside by the eardrum,", [0.025]], ["A pan pipe, closed at the bottom,", [0.1, 0.125, 0.17, 0.2]]] as const;
      const [what, lengths] = r.pick(PIPES), L = r.pick(lengths), f1 = C / (4 * L);
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) return {
          question: `${what} is ${num(L)} m long. Sound travels at 340 m/s. What is the lowest frequency at which the air in it swings by itself?`,
          right: { value: f1, why: `There's a node at the closed end and the widest swing at the open end, so the length is a quarter wave: 340 / (4 × ${num(L)}) = ${num(f1)} a second.` },
          wrong: [off(2 * f1, "wrong-ends", "That's the rule for two ends that are alike. Here one is closed and the other is open.", `340 / (2 × ${num(L)}) = ${num(2 * f1)}`), off(4 * f1, "loop-is-wave", "You took the length for a whole wave, but only a quarter of the wave fits in there.", `340 / ${num(L)} = ${num(4 * f1)}`), off(1 / f1, "upside-down", "That's the time of one swing. The question asks for the number of swings in a second.", `4 × ${num(L)} / 340 = ${num(1 / f1)}`)],
          typed: { unit: "Hz", hint: "What does the air do at each end? What fraction of a wave goes from a node to the widest swing?" },
          solution: ["At the closed end the air can't move, and at the open end it swings the most.", `From a node to the widest swing is a quarter wave, so the wave is 4 × ${num(L)} = ${num(4 * L)} m long.`, `f = c/λ = 340 / ${num(4 * L)} = ${num(f1)} Hz.`],
          sense: L < 0.03 ? "This is why your ears are most sensitive around 3,000 to 4,000 Hz." : L > 4 ? "That's below what you can hear, or right at the edge of it. You'd feel it as a throb." : `With both ends open it would be ${num(2 * f1)} Hz.`,
          proof: () => rhythms(L, C, 1)[0],
        };
        if (kind === 1) {
          const n = r.pick([2, 2, 3, 4]), odd = 2 * n - 1, base = f1, word = ["", "", "next higher mode", "third mode, counting the lowest as the first", "fourth mode, counting the lowest as the first"][n];
          return {
            question: `${what} is ${num(L)} m long, and its lowest mode is at ${num(base)} Hz. What is the frequency of the ${word}, in Hz?`,
            right: { value: odd * base, why: `With one end closed there are only odd multiples: 1, 3, 5, 7. So it's ${odd} × ${num(base)} = ${num(odd * base)} Hz.` },
            wrong: [off(n * base, "wrong-ends", `You counted 1, 2, 3, as on a string held at both ends. ${n % 2 ? `Three times the lowest does exist here, but it isn't the one you were asked for` : `At ${num(n * base)} Hz there would have to be a node at the open end`}.`, `${n} × ${num(base)} = ${num(n * base)}`), off(2 * n * base, "wrong-ends", "You took an even multiple, but that would put a node at the open end.", `${2 * n} × ${num(base)} = ${num(2 * n * base)}`), off((odd + 2) * base, "half-way", "You went one step too far. The lowest mode is the first in the row 1, 3, 5, 7.", `${odd + 2} × ${num(base)} = ${num((odd + 2) * base)}`)],
            typed: { unit: "Hz", hint: "How many quarter waves can this pipe hold?" },
            solution: ["There's a node at the closed end and the widest swing at the open end.", "So the pipe holds 1, 3, 5 or 7 quarter waves, and the frequencies go as those numbers.", `Here it's ${odd}, and ${odd} × ${num(base)} = ${num(odd * base)} Hz.`],
            sense: "The even ones are missing, and that gives a pipe like this its hollow sound.",
            proof: () => rhythms(C / (4 * base), C, n)[n - 1],
          };
        }
        const w = r.pick([1, 3, 5] as const), len = r.pick([0.3, 0.45, 0.6, 0.75, 0.9, 1.5]), wave = (4 * len) / w;
        return {
          question: `The air in a pipe ${num(len)} m long, closed at one end, swings so that the pipe holds ${w === 1 ? "just one quarter" : `${w} quarters`} of a wave. How long is the wave, in meters?`,
          right: { value: wave, why: `One quarter is ${num(len)}${w > 1 ? ` / ${w} = ${num(len / w)}` : ""} m, and the wave has four of them, which makes ${num(wave)} m.` },
          wrong: [off((2 * len) / w, "wrong-ends", "You counted half waves, but with one closed end it's quarter waves that count.", `2 × ${num(len)}${w > 1 ? ` / ${w}` : ""} = ${num((2 * len) / w)}`), off(4 * len * w, "upside-down", "You multiplied by the number of quarters, but more pieces on the same length mean a shorter wave."), off(len / w, "stopped-early", "That's one quarter of the wave.")],
          typed: { unit: "m", hint: "How long is one quarter wave?" },
          solution: [w === 1 ? `The whole length, ${num(len)} m, is one quarter of the wave.` : `${w} quarters fill ${num(len)} m, so one quarter is ${num(len / w)} m long.`, `A whole wave has four of them: 4 × ${num(len / w)} = ${num(wave)} m.`],
          sense: "The number of quarters has to be odd, or there would be a node at the open end.",
          proof: () => C / rhythms(len, C, (w + 1) / 2)[(w - 1) / 2],
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const f = r.pick([55, 65.4, 82.4, 98, 110, 131, 165, 196, 220, 262, 330, 440, 524]), lid = r.chance(0.65), len = C / ((lid ? 4 : 2) * f), who = r.pick(["An organ builder", "A student", "A pipe maker", "A museum"]);
          return {
            question: `${who} wants a pipe whose lowest note is ${num(f)} Hz. It is ${lid ? "closed at one end and open at the other" : "open at both ends"}. How long does it have to be, in meters? Sound travels at 340 m/s.`,
            right: { value: len, why: `The wave is 340 / ${num(f)} = ${num(C / f, 4)} m long, and the pipe holds ${lid ? "a quarter" : "half"} of it, which is ${num(len)} m.` },
            wrong: [off(lid ? 2 * len : len / 2, "wrong-ends", lid ? "Half a wave fits when both ends are alike. Here one is closed, so it's only a quarter." : "A quarter wave fits when one end is closed. Here both are open, so it takes half a wave.", `${num(C / f, 4)} / ${lid ? 2 : 4} = ${num(lid ? 2 * len : len / 2)} m`), off(C / f, "stopped-early", "That's the whole wave, but only part of it is in the pipe.", `340 / ${num(f)} = ${num(C / f, 4)} m`), off(f / C, "upside-down", "You divided the frequency by the speed, but a higher note needs a shorter pipe.", `${num(f)} / 340 = ${num(f / C)}`)],
            typed: { unit: "m", hint: "How long is the wave of this note? What fraction of it fits between these two ends?" },
            solution: [`λ = c/f = 340 / ${num(f)} = ${num(C / f, 4)} m.`, lid ? "There's a node at the closed end and the widest swing at the open end. That's a quarter of a wave." : "The air swings the most at both open ends. From one widest swing to the next is half a wave.", `${num(C / f, 4)} / ${lid ? 4 : 2} = ${num(len)} m.`],
            sense: `${lid ? "Open at both ends" : "With a lid at one end"} it would have to be ${lid ? "twice" : "half"} as long. ${lid ? "So a lid saves organ builders height and metal." : "Real pipes are cut a little shorter, because the air just outside swings along with them."}`,
            proof: () => solve((q) => rhythms(q, C, 1, !lid)[0] - f, len * 0.4, len * 1.9),
          };
        }
        if (kind === 1) {
          const base = r.pick([60, 80, 100, 120, 150, 200, 250, 300]), closed = r.chance(0.65), good = closed ? r.pick([3, 5, 7]) : r.pick([2, 4, 6]), bad = closed ? r.some([2, 4, 6, 8], 2) : r.some([1.5, 2.5, 3.5, 4.5], 2);
          return {
            question: `A tube is ${closed ? "closed at one end and open at the other" : "open at both ends"}. Its lowest mode is at ${base} Hz. At which of these frequencies can the air in it also swing by itself?`,
            right: yes(`${num(base * good)} Hz`, closed ? `That's ${good} times the lowest, an odd multiple.` : `That's ${good} times the lowest, and with two open ends every whole multiple fits.`),
            wrong: [...bad.map((m) => not(`${num(base * m)} Hz`, closed ? "wrong-ends" : "any-pattern", closed ? `That's ${m} times the lowest. With an even number of quarter waves there would be a node at the open end.` : `That's ${num(m)} times the lowest, but only whole numbers of half waves fit.`)), closed ? not(`${num(base / 2)} Hz`, "any-pattern", "Nothing swings slower than the lowest mode.") : not(`${num(base * 0.5)} Hz`, "wrong-ends", "That would be the lowest one with a lid on one end, but here both ends are open.")],
            solution: closed ? ["There's a node at the closed end and the widest swing at the open end.", "So the tube holds an odd number of quarter waves, and only 1, 3, 5, 7 times the lowest frequency fit.", `${num(base * good)} / ${base} = ${good}, which is odd.`] : ["The air swings the most at both open ends. From one widest swing to the next is half a wave.", "So the tube holds a whole number of half waves, and 1, 2, 3, 4 times the lowest frequency fit.", `${num(base * good)} / ${base} = ${good}, a whole number.`],
            sense: closed ? "The missing even ones make a closed pipe sound hollow, like the low notes of a clarinet." : "An open pipe has the same series of notes as a string.",
            proof: () => { const all = rhythms(C / ((closed ? 4 : 2) * base), C, 9, !closed); return `${num([base * good, ...bad.map((m) => m * base), base / 2].find((f) => all.some((g) => Math.abs(g / f - 1) < 1e-4))!)} Hz`; },
          };
        }
        const len = r.pick([0.25, 0.34, 0.4, 0.5, 0.68, 0.85, 1, 1.7, 2]), add = r.chance(0.5), before = C / ((add ? 2 : 4) * len), after = C / ((add ? 4 : 2) * len);
        return {
          question: `A tube ${num(len)} m long is ${add ? "open at both ends" : "closed at one end"}. Its lowest note is ${num(before)} Hz. Now you ${add ? "close one end with your hand" : "take the lid off, so both ends are open"}. What is its lowest note now, in Hz?`,
          right: { value: after, why: add ? `Now it holds a quarter wave instead of half a wave. The wave is twice as long, and you get ${num(after)} Hz.` : `Now it holds half a wave instead of a quarter. The wave is half as long, and you get ${num(after)} Hz.` },
          wrong: [off(before, "wrong-ends", "The tube is as long as before, but the ends decide which wave fits, and one of them has changed."), off(add ? 2 * before : before / 2, "wrong-ends", `You went the wrong way. A closed end makes the longest wave longer and the note lower.`, `${num(before)} ${add ? "×" : "/"} 2 = ${num(add ? 2 * before : before / 2)}`), off(add ? before / 4 : 4 * before, "grows-evenly", "You used the factor twice. The wave only gets twice as long or half as long.")],
          typed: { unit: "Hz", hint: "What fraction of a wave fits before, and what fraction fits now?" },
          solution: [`${add ? "Open at both ends" : "Closed at one end"}, the tube holds ${add ? "half" : "a quarter of"} a wave: λ = ${num(C / before)} m.`, `${add ? "With one end closed" : "With both ends open"}, it holds ${add ? "a quarter of" : "half"} a wave: λ = ${num(C / after)} m.`, `340 / ${num(C / after)} = ${num(after)} Hz.`],
          sense: "Try it with a drinking straw or a paper tube. Tap it on your palm and pull it away, then tap it and leave your palm on, and you'll hear the jump.",
          proof: () => rhythms(len, C, 1, !add)[0],
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const base = r.pick([50, 60, 70, 75, 85, 90, 100, 110, 125]), n = r.int(1, 3), closed = r.chance(0.7), lo = closed ? (2 * n + 1) * base : (n + 1) * 2 * base, hi = lo + 2 * base;
        return {
          question: `You sing slowly upward into a long tube. The air in it answers strongly at ${num(lo)} Hz and next at ${num(hi)} Hz, with nothing in between. What is its lowest frequency, and what are its ends like?`,
          right: closed ? yes(`${base} Hz, and one end is closed`, `The two are ${2 * base} Hz apart. ${num(lo)} isn't a multiple of that, but it's ${2 * n + 1} times half of it. So these are odd multiples of ${base}.`) : yes(`${2 * base} Hz, and both ends are alike`, `The two are ${2 * base} Hz apart, and both are whole multiples of that, ${n + 1} and ${n + 2} times.`),
          wrong: closed ? [
            not(`${2 * base} Hz, and both ends are alike`, "wrong-ends", `Then ${num(lo)} would have to be a whole multiple of ${2 * base}, but it's ${num(lo / (2 * base))} times that.`), not(`${2 * base} Hz, and one end is closed`, "wrong-ends", `With one end closed, neighbors are two lowest frequencies apart. So the lowest is half of ${2 * base}.`), not(`${num(lo)} Hz, and one end is closed`, "one-mode-only", `Then the next one would be three times as high, at ${num(3 * lo)} Hz.`),
          ] : [
            not(`${base} Hz, and one end is closed`, "wrong-ends", `Then only odd multiples of ${base} would answer. But ${num(lo)} is ${2 * (n + 1)} times that, which is even.`), not(`${2 * base} Hz, and one end is closed`, "wrong-ends", `With one end closed, ${2 * base}, ${num(6 * base)} and ${num(10 * base)} Hz would answer, and those are farther apart.`), not(`${num(lo)} Hz, and both ends are alike`, "one-mode-only", `Then the next one would be twice as high, at ${num(2 * lo)} Hz.`),
          ],
          solution: [`The two neighbors are ${num(hi)} − ${num(lo)} = ${2 * base} Hz apart.`, `If both ends were alike, this would be the lowest frequency, and ${num(lo)} would be a whole multiple of it. ${num(lo)} / ${2 * base} = ${num(lo / (2 * base))}.`, closed ? `That isn't a whole number. So the row is 1, 3, 5, 7, and neighbors are two lowest frequencies apart: ${2 * base} / 2 = ${base} Hz.` : `That's a whole number, so both ends are alike, and the lowest frequency is ${2 * base} Hz.`, closed ? `Check: ${num(lo)} = ${2 * n + 1} × ${base} and ${num(hi)} = ${2 * n + 3} × ${base}. One end is closed.` : `Check: ${num(lo)} = ${n + 1} × ${2 * base} and ${num(hi)} = ${n + 2} × ${2 * base}.`],
          sense: "Plumbers and cave explorers use this trick. The notes of a tube tell you whether its far end is open.",
          proof: () => { for (const one of [true, false]) for (let q = 5; q <= 1000; q += 5) { const all = rhythms(C / ((one ? 4 : 2) * q), C, 9, !one), i = all.findIndex((f) => Math.abs(f - lo) < 0.01 * q); if (i > 0 && Math.abs(all[i + 1] - hi) < 0.01 * q) return `${q} Hz, and ${one ? "one end is closed" : "both ends are alike"}`; } return "?"; },
        };
      }
      if (kind === 1) {
        const f = r.pick([256, 320, 384, 400, 440, 480, 500, 512]), c = r.pick([331, 335, 340, 343, 346, 350]), quarter = c / (4 * f), slip = r.pick([0.006, 0.008, 0.01, 0.012]), l1 = round(100 * (quarter - slip), 4), l2 = round(100 * (3 * quarter - slip), 4), ans = (2 * f * (l2 - l1)) / 100;
        return {
          question: `You hold a ${f} Hz tuning fork over a tall tube of water and let the water sink. The sound gets loud when the air above the water is ${num(l1, 4)} cm deep, and for the second time at ${num(l2, 4)} cm. (The air just outside the tube swings along a little, so the first length alone isn't quite a quarter wave.) How fast does sound travel in this air, in m/s?`,
          right: { value: ans, why: `From the first loud place to the second is exactly half a wave, ${num(l2 - l1)} cm. So λ = ${num(2 * (l2 - l1))} cm, and c = λ f = ${num(ans)} m/s.` },
          wrong: [
            off(ans / 2, "loop-is-wave", "You took the distance between the two places for a whole wave, but it's only half of one.", `${num((l2 - l1) / 100)} × ${f} = ${num(ans / 2)}`),
            off((4 * f * l2) / 100, "wrong-ends", "At the second place the tube holds three quarters of a wave, not one.", `4 × ${num(l2 / 100)} × ${f} = ${num((4 * f * l2) / 100)}`),
            off(2 * ans, "wrong-ends", "The two places are half a wave apart, not a quarter. The tube went from one quarter to three.", `4 × ${num((l2 - l1) / 100)} × ${f} = ${num(2 * ans)}`),
          ],
          typed: { unit: "m/s", hint: "How many quarter waves are in the tube at the first loud place, and how many at the second?" },
          solution: ["The water is a closed end and the top is open, so it gets loud when the air holds 1, 3 or 5 quarter waves.", `From the first loud place to the second we add two quarters, which is half a wave: ${num(l2, 4)} − ${num(l1, 4)} = ${num(l2 - l1)} cm.`, `The little bit of air outside is there both times, so it cancels. λ = 2 × ${num(l2 - l1)} = ${num(2 * (l2 - l1))} cm.`, `c = λ f = ${num((2 * (l2 - l1)) / 100)} × ${f} = ${num(ans)} m/s.`],
          sense: ans < 333 ? "That's right for air at the freezing point." : ans < 345 ? "That's right for a cool room or a normal one." : "That's right for warm air.",
          // Which lengths are loud at this frequency? Length and frequency stand in the wave in the same way, so the same search finds them.
          proof: () => solve((v) => { const loud = rhythms(f, v, 2); return loud[1] - loud[0] - (l2 - l1) / 100; }, 200, 600),
        };
      }
      const [thing, c, len, tells] = r.pick([["A string is tied at one end. The other end is tied to a light ring that slides on a pole", r.pick([6, 8, 12, 16]), r.pick([1, 2, 3, 4]), "ring"], ["A long, soft spring lies on a smooth table. One end is clamped, the other is loose, and it swings along its length", r.pick([3, 4, 6]), r.pick([1.5, 2, 3]), "loose end"], ["A steel rod is clamped at one end. You stroke it, so that it swings along its length", 5000, r.pick([0.5, 1, 1.25, 2]), "loose end"]] as const), q = r.pick([3, 5, 7]), f = (q * c) / (4 * len), stills = (q + 1) / 2, askStill = r.chance(0.4), spot = (2 * len) / q;
      if (c === 4 * len || f === 1) return null;
      return {
        question: `${thing}. ${c === 5000 ? "Sound travels" : "Waves travel"} along it at ${num(c)} m/s, and it is ${num(len)} m long. In one of its modes there are ${stills} nodes, counting the fixed end. ${askStill ? "How far apart are two neighboring nodes, in meters?" : "How many times a second does it swing in this mode?"}`,
        right: { value: askStill ? spot : f, why: `${stills} nodes mean ${q} quarter waves, made of ${stills - 1} whole ${stills === 2 ? "loop" : "loops"} and half a loop at the ${tells}. ${askStill ? `Two neighboring nodes are two quarters apart, 2 × ${num(len)} / ${q} = ${num(spot)} m.` : `So λ = 4 × ${num(len)} / ${q} = ${num((4 * len) / q)} m and f = ${num(f)}.`}` },
        wrong: askStill ? [
          off(len / (stills - 1), "wrong-ends", `You divided the whole length into ${stills - 1} ${stills === 2 ? "loop" : "loops"}, but there's another half loop at the ${tells}.`, `${num(len)} / ${stills - 1} = ${num(len / (stills - 1))}`), off(len / stills, "wrong-ends", "The last piece at the free end is only half a loop, so the pieces aren't all alike.", `${num(len)} / ${stills} = ${num(len / stills)}`), off(len / q, "half-way", "That's a quarter wave, the distance from a node to the widest swing.", `${num(len)} / ${q} = ${num(len / q)}`),
        ] : [
          off((stills * c) / (2 * len), "wrong-ends", "That's the rule for two held ends, with a whole loop for each number.", `${stills} × ${num(c)} / (2 × ${num(len)}) = ${num((stills * c) / (2 * len))}`), off(((stills - 1) * c) / (2 * len), "wrong-ends", `You counted ${many(stills - 1, "loop")} and left out the half loop at the ${tells}.`, `${stills - 1} × ${num(c)} / (2 × ${num(len)}) = ${num(((stills - 1) * c) / (2 * len))}`), off(c / (4 * len), "one-mode-only", "That's the lowest mode, where the fixed end is the only node.", `${num(c)} / (4 × ${num(len)}) = ${num(c / (4 * len))}`),
        ],
        typed: { unit: askStill ? "m" : "times a second", hint: "Draw it. Begin at the fixed end, go through all the nodes, and end where it swings the most. How many quarter waves is that?" },
        solution: ["Begin at the fixed end, which is a node. From one node to the next is half a wave, or two quarters.", `${stills} nodes make ${many(stills - 1, "such piece")}, so ${2 * (stills - 1)} quarters. After the last node there's one more quarter up to the ${tells}, where it swings the most.`, `So ${q} quarters fill ${num(len)} m, and one quarter is ${num(len / q, 4)} m.`, askStill ? `Two neighboring nodes are two quarters apart: 2 × ${num(len / q, 4)} = ${num(spot)} m.` : `λ = 4 × ${num(len / q, 4)} = ${num((4 * len) / q, 4)} m, and f = ${num(c)} / ${num((4 * len) / q, 4)} = ${num(f)} times a second.`],
        sense: `In the lowest mode the fixed end is the only node, and it swings ${num(c / (4 * len))} times a second. This one is ${q} times that.`,
        proof: () => { const g = rhythms(len, c, stills)[stills - 1]; return askStill ? c / g / 2 : g; },
      };
    },
  },
  {
    id: "drum", name: "Two or three directions at once",
    spot: "The wave is trapped in two or three directions, as on a drum skin, on a plate or in the air of a room, and each mode has two or three numbers.",
    teach: [
      "Fill a baking pan with water and shake it. The water can slosh along the pan with one hump or with two, and across the pan too. Each direction asks its own question, how many half waves fit here, so every pattern needs two numbers.",
      "Now let's see how much of a wave there is in one meter along each side. 2 half waves on 0.5 m make 4 half waves in a meter, and 1 half wave on 0.4 m makes 2.5. The real wave crosses at a slant, and these are its two parts at right angles. So altogether it's √(16 + 6.25) = 4.7 half waves in a meter, not 6.5.",
      "Multiply that by half the speed of the wave and you have the frequency: f = (c/2) × √((m/a)² + (n/b)²).",
      "Now you can see why the notes of a drum aren't in tune. If you double one number, only one part of the arrow gets longer. The whole arrow grows, but it doesn't double.",
    ],
    see: {
      demo: { plot: "drummodes" },
      guess: "Set the shape to 1, which is a square. The 2 by 1 mode has twice as many half waves along one side. Guess how its frequency compares with the lowest one, and then do the same for 2 by 2.",
      saw: "On the square, 2 by 1 is at 1.58 times the lowest and 2 by 2 is at exactly 2. Doubling one number doesn't double the frequency, but doubling both does. On a drum twice as long as it is wide, 2 by 1 is only at 1.26.",
    },
    plan: [
      "Write down the numbers of half waves, each next to the side it belongs to.",
      "Divide each number by its side.",
      "Square them, add, take the root.",
      "Multiply by c/2. If you're only comparing two modes, c/2 cancels.",
      "Check that it's more than either number alone would give, and less than both added.",
    ],
    say: {
      ask: "Why does a guitar string give a clear note, while a drum gives more of a thud?",
      points: ["The modes of a string are 1, 2, 3 times the lowest", "So after each swing of the lowest, all of them are back in step", "The modes of a drum come from the root of two squares", "They aren't whole multiples, so the pattern never repeats"],
      model: "On a string, all the modes are whole multiples of the lowest one. So after each swing of the lowest they're all back in step, and the ear hears the same pattern over and over. On a drum each frequency is the root of two squares, and the second one might be 1.6 times the first. The modes never quite get back in step, so the pattern doesn't repeat, and the ear can't find a clear note.",
    },
    step: "How fast does a drum mode swing?",
    before: { lesson: "beats", what: "k as an arrow with a part along each direction, and the rule ω = c k" },
    make: (r, level): Made | null => {
      /** The rhythm that the wave equation itself asks for: bend the pattern along each side at one place and compare with its height. */
      const equation = (c: number, sides: readonly number[], counts: readonly number[]) => { const all = sides.reduce((s, a, i) => { if (!counts[i]) return s; const y = (x: number) => sin((counts[i] * PI * x) / a), x = (a * 0.4) / counts[i]; return s - bend(y, x, a * 1e-4) / y(x); }, 0); return (c * sqrt(all)) / TAU; };
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const m = r.int(1, 5), n = r.int(1, 5), patches = m * n, lines = m - 1 + n - 1, ask = r.chance(0.5), what = r.pick(["A square drum", "A rectangular drum", "A stretched rubber sheet on a frame"]);
          if (m + n < 4 || (ask ? patches : lines) === 0) return null;
          return {
            question: `${what} swings in the ${m} by ${n} mode. ${ask ? "How many patches does the skin have, each going up while its neighbors go down?" : "How many lines on the skin stay still, not counting the rim?"}`,
            right: { value: ask ? patches : lines, why: ask ? `The skin is divided ${m} by ${n}, and ${m} × ${n} = ${patches} patches.` : `${m} by ${n} means ${many(m - 1, "still line")} one way and ${n - 1} the other, so ${lines} altogether.` },
            wrong: ask ? [off(m + n, "added-directions", "You added, but every row along one side is cut by every row along the other.", `${m} + ${n} = ${m + n}`), off(2 * patches, "loop-is-wave", "The numbers already count half waves, and each patch is just one of them each way."), off(lines, "stopped-early", "That's the number of still lines.")] : [off(m + n, "half-way", "There's only one still line between 2 half waves. The rim doesn't count.", `${m} + ${n} = ${m + n}`), off(patches, "stopped-early", "That's the number of patches between the lines.", `${m} × ${n} = ${patches}`), off(m * n - 1, "half-way", "You counted the borders as if all the patches were in one row.")],
            typed: { unit: ask ? "patches" : "lines", hint: `Draw a rectangle and divide it into ${m} by ${n} equal patches.` },
            solution: ask ? [`Along one side there ${m === 1 ? "is" : "are"} ${many(m, "half wave")}, and along the other ${n}.`, `So the skin is like a chessboard, ${m} by ${n}, with ${patches} patches.`] : [`The still lines lie between neighboring half waves, so ${many(m, "half wave")} one way ${m === 1 ? "gives" : "give"} ${many(m - 1, "still line")}.`, `${many(n, "half wave")} the other way ${n === 1 ? "gives" : "give"} ${n - 1}.`, `That makes ${m - 1} + ${n - 1} = ${lines}.`],
            sense: "Sand sprinkled on the skin would collect along the still lines.",
            proof: () => {
              const z = (x: number, y: number) => sin(m * PI * x) * sin(n * PI * y), across: number[] = [], up: number[] = [];
              for (let i = 0; i < 199; i++) { const p = (i + 0.5) / 200, q = (i + 1.5) / 200; if (z(p, 0.071) * z(q, 0.071) < 0) across.push(p); if (z(0.071, p) * z(0.071, q) < 0) up.push(p); }
              return ask ? (across.length + 1) * (up.length + 1) : across.length + up.length;
            },
          };
        }
        if (kind === 1) {
          const c = r.pick([60, 80, 100, 120, 150, 200]), [pa, pb, long] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17]] as const), f = (c / 2) * long;
          return {
            question: `Waves travel on a drum skin at ${c} m/s. In one mode there are ${pa} half waves in each meter along one side and ${pb} in each meter along the other. What is its frequency, in Hz?`,
            right: { value: f, why: `Together they make √(${pa}² + ${pb}²) = ${long} half waves in a meter, and ${c} / 2 × ${long} = ${num(f)} Hz.` },
            wrong: [off((c / 2) * (pa + pb), "added-directions", "The two parts are at right angles, so you add their squares and then take the root.", `${c} / 2 × (${pa} + ${pb}) = ${num((c / 2) * (pa + pb))}`), off(c * long, "loop-is-wave", "These are half waves. It takes two of them to make one wave, so only half as many waves go by.", `${c} × ${long} = ${num(c * long)}`), off((c / 2) * long * long, "stopped-early", "The root is still missing.", `${pa}² + ${pb}² = ${long * long}`)],
            typed: { unit: "Hz", hint: "The two numbers are the parts of an arrow, at right angles to each other. How long is the arrow?" },
            solution: [`The wave crosses at a slant, and its parts along the sides are ${pa} and ${pb} half waves in a meter.`, `By Pythagoras: ${pa * pa} + ${pb * pb} = ${long * long}, and the root is ${long}.`, `In a second ${c} m of wave go by with ${long} half waves in each meter. That's ${num(c * long)} half waves, or ${num(f)} whole ones.`],
            sense: `One side alone would give ${num((c / 2) * Math.max(pa, pb))} Hz. The second side adds something, but less than its full share.`,
            proof: () => equation(c, [1, 1], [pa, pb]),
          };
        }
        const low = r.pick([100, 120, 150, 160, 200, 240, 250, 300]), k = r.pick([2, 3, 4]), what = r.pick(["A square drum", "A square sheet of rubber on a frame", "A drum with a square frame"]);
        return {
          question: `${what} has its lowest mode, 1 by 1, at ${low} Hz. What is the frequency of its ${k} by ${k} mode, in Hz?`,
          right: { value: k * low, why: `Both numbers are ${k} times as big, so the wave is ${k} times shorter: ${k} × ${low} = ${num(k * low)} Hz.` },
          wrong: [off(k * k * low, "grows-evenly", "You squared the number, but the root over the two squares undoes that.", `${k * k} × ${low} = ${num(k * k * low)}`), off(2 * k * low, "added-directions", "You added the two directions, but they're at right angles.", `(${k} + ${k}) × ${low} = ${num(2 * k * low)}`), off(k * low * Math.SQRT2, "stopped-early", `The lowest mode is 1 by 1, so it has the √2 in it too. When you compare the two, it cancels.`, `√(${k * k} + ${k * k}) × ${low} = ${num(k * low * Math.SQRT2)}`)],
          typed: { unit: "Hz", hint: "What happens to an arrow when both of its parts get this many times longer?" },
          solution: [`For a square, the frequency goes as √(m² + n²).`, `For ${k} by ${k} that's √(${k * k} + ${k * k}) = ${k} × √2, and for 1 by 1 it's √2.`, `So it's ${k} times as high, and ${k} × ${low} = ${num(k * low)} Hz.`],
          sense: "This is one of the few modes of a drum that are in tune with the lowest one.",
          proof: () => (low * equation(1, [1, 1], [k, k])) / equation(1, [1, 1], [1, 1]),
        };
      }
      if (level === 2) {
        const [m, n] = r.pick([[2, 1], [1, 2], [3, 1], [1, 3], [3, 2], [2, 3], [4, 1], [1, 1], [2, 2]] as const), kind = r.chance(0.5);
        if (kind) {
          const low = r.pick([80, 100, 120, 150, 180, 200, 220, 250, 300]), f = low * sqrt((m * m + n * n) / 2);
          if (m === n) return null;
          return {
            question: `${r.pick(["A square drum", "A square sheet of rubber on a frame", "A square soap film on a wire frame"])} has its lowest mode at ${low} Hz. What is the frequency of its ${m} by ${n} mode, in Hz?`,
            right: { value: f, why: `The frequency goes as √(m² + n²), so it's ${low} × √${m * m + n * n} / √2 = ${num(f)} Hz.` },
            wrong: [
              off(low * m * n, "like-a-string", `You multiplied by ${m * n}, but on a drum the two directions combine as a root of squares.`, `${m * n} × ${low} = ${num(low * m * n)}`),
              off((low * (m + n)) / 2, "added-directions", "You added the numbers, but they belong to two directions at right angles.", `${low} × (${m} + ${n}) / 2 = ${num((low * (m + n)) / 2)}`),
              off(low * sqrt(m * m + n * n), "stopped-early", "The lowest mode is 1 by 1, so it has a √2 of its own. Divide by that.", `${low} × √${m * m + n * n} = ${num(low * sqrt(m * m + n * n))}`),
            ],
            typed: { unit: "Hz", hint: "Compare √(m² + n²) for this mode with the same thing for the 1 by 1 mode." },
            solution: ["Both sides are equal, so the frequency goes as √(m² + n²).", `For ${m} by ${n} that's √(${m * m} + ${n * n}) = √${m * m + n * n} = ${num(sqrt(m * m + n * n), 4)}. For 1 by 1 it's √2 = 1.414.`, `${low} × ${num(sqrt(m * m + n * n), 4)} / 1.414 = ${num(f)} Hz.`],
            sense: `That's ${num(f / low)} times the lowest, which isn't a whole number. So the two never quite get back in step.`,
            proof: () => (low * equation(1, [1, 1], [m, n])) / equation(1, [1, 1], [1, 1]),
          };
        }
        const [a, b] = r.pick([[0.5, 0.4], [0.4, 0.3], [0.6, 0.4], [0.5, 0.25], [0.8, 0.5], [0.4, 0.2], [0.3, 0.25], [0.6, 0.5]] as const), c = r.pick([80, 100, 120, 140, 160]), pa = m / a, pb = n / b, f = (c / 2) * hypot(pa, pb);
        return {
          question: `The skin of a drum is ${a} m long and ${b} m wide, and waves travel on it at ${c} m/s. What is the frequency of the mode with ${many(m, "half wave")} along the length and ${n} across, in Hz?`,
          right: { value: f, why: `(${m}/${a})² + (${n}/${b})² = ${num(pa * pa, 4)} + ${num(pb * pb, 4)}, the root is ${num(hypot(pa, pb), 4)}, and ${c / 2} × ${num(hypot(pa, pb), 4)} = ${num(f)} Hz.` },
          wrong: [
            off((c / 2) * (pa + pb), "added-directions", "You added the two parts. Square them first, then add, and then take the root.", `${c / 2} × (${num(pa)} + ${num(pb)}) = ${num((c / 2) * (pa + pb))}`),
            off(c * hypot(pa, pb), "loop-is-wave", "The numbers count half waves, so it's c/2 in front of the root.", `${c} × ${num(hypot(pa, pb), 4)} = ${num(c * hypot(pa, pb), 4)}`),
            off((c / 2) * hypot(m / b, n / a), "upside-down", "You swapped the sides. Each number belongs with its own side.", `√((${m}/${b})² + (${n}/${a})²) = ${num(hypot(m / b, n / a), 4)}`, `${c / 2} × ${num(hypot(m / b, n / a), 4)} = ${num((c / 2) * hypot(m / b, n / a))} Hz`),
            off((c / 2) * Math.max(pa, pb), "added-directions", "You used only one direction, but the wave is trapped in both."),
          ],
          typed: { unit: "Hz", hint: "How many half waves are there in a meter along each side? Then use Pythagoras, and then c/2." },
          solution: [`Along the length there are ${m} / ${a} = ${num(pa)} half waves in a meter, and across there are ${n} / ${b} = ${num(pb)}.`, `Squares: ${num(pa * pa, 4)} + ${num(pb * pb, 4)} = ${num(pa * pa + pb * pb, 4)}. The root is ${num(hypot(pa, pb), 4)}.`, `f = c/2 × ${num(hypot(pa, pb), 4)} = ${c / 2} × ${num(hypot(pa, pb), 4)} = ${num(f)} Hz.`],
          sense: `Along the length alone it would be ${num((c / 2) * pa)}, and across alone ${num((c / 2) * pb)}. The answer is more than either one and less than both added.`,
          proof: () => equation(c, [a, b], [m, n]),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [room, sides] = r.pick([["A bathroom", [2.5, 2, 2.4]], ["A classroom", [8, 6, 3]], ["A practice room for musicians", [4, 3, 2.5]], ["A small chapel", [12, 8, 6]], ["A shower cabin", [1, 0.8, 2]], ["A living room", [5, 4, 2.5]]] as const), counts = r.pick([[1, 1, 0], [1, 0, 1], [0, 1, 1], [1, 1, 1], [2, 1, 0], [2, 0, 1], [1, 2, 0], [2, 1, 1]] as const);
        const parts = sides.map((s, i) => counts[i] / s), f = 170 * hypot(...parts), used = parts.filter((p) => p > 0);
        return {
          question: `${room} is ${sides[0]} m long, ${sides[1]} m wide and ${sides[2]} m high. Sound travels at 340 m/s. What is the frequency of the mode with ${counts[0]} half ${counts[0] === 1 ? "wave" : "waves"} along the length, ${counts[1]} along the width and ${counts[2]} along the height, in Hz?`,
          right: { value: f, why: `f = 340/2 × √(${used.map((p) => `${num(p, 4)}²`).join(" + ")}) = 170 × ${num(hypot(...parts), 4)} = ${num(f)} Hz.` },
          wrong: [
            off(170 * parts.reduce((s, p) => s + p), "added-directions", "You added the directions, but the three parts are at right angles, so it's their squares that add.", `170 × (${used.map((p) => num(p, 4)).join(" + ")}) = ${num(170 * parts.reduce((s, p) => s + p))}`),
            off(2 * f, "loop-is-wave", "The numbers count half waves, so it's half the speed in front of the root.", `340 × ${num(hypot(...parts), 4)} = ${num(2 * f)}`),
            off(170 * Math.max(...parts), "added-directions", "You used only one direction, but this wave has a part along another one too."),
          ],
          typed: { unit: "Hz", hint: "It's the rule for a drum with a third square under the root. A zero adds nothing." },
          solution: [`Half waves in a meter: ${sides.map((s, i) => `${counts[i]} / ${s} = ${num(parts[i], 4)}`).join(", ")}.`, `Square, add and take the root: ${used.map((p) => `${num(p, 4)}²`).join(" + ")} = ${num(hypot(...parts) ** 2, 4)}, and the root is ${num(hypot(...parts), 4)}.`, `f = 340 / 2 × ${num(hypot(...parts), 4)} = ${num(f)} Hz.`],
          sense: f < 100 ? "Deep modes like this make the bass boom in some corners and disappear in other places." : "Sing near this note in there, and the room sings along with you.",
          proof: () => equation(340, sides, counts),
        };
      }
      if (kind === 1) {
        const long = r.pick([0.4, 0.5, 0.6, 0.8, 1, 1.2]), [p1, p2, d, words] = r.pick([[[3, 1], [1, 2], 8 / 3, "3 by 1 and 1 by 2"], [[4, 1], [2, 2], 4, "4 by 1 and 2 by 2"], [[4, 1], [1, 2], 5, "4 by 1 and 1 by 2"], [[5, 1], [1, 2], 8, "5 by 1 and 1 by 2"], [[4, 1], [3, 2], 7 / 3, "4 by 1 and 3 by 2"]] as const), wide = long / sqrt(d);
        return {
          question: `On a rectangular drum ${long} m long, the modes ${words} happen to have the same frequency. (The first number counts along the length.) How wide is the drum, in meters?`,
          right: { value: wide, why: `(${p1[0]}² − ${p2[0]}²) / a² = (${p2[1]}² − ${p1[1]}²) / b², so (a/b)² = ${num(d, 4)} and b = ${long} / ${num(sqrt(d), 4)} = ${num(wide)} m.` },
          wrong: [
            off(long / d, "grows-evenly", "The root is missing. It's the squares of the sides that have this ratio.", `${long} / ${num(d, 4)} = ${num(long / d)}`),
            off(long * sqrt(d) > 1.5 ? long : long * sqrt(d), long * sqrt(d) > 1.5 ? "like-a-string" : "upside-down", long * sqrt(d) > 1.5 ? "On a square drum these two would be different. Put the numbers into the rule and see." : "Then the drum would be wider than it is long. The mode with many half waves along the length needs the long side for them."),
            off(long * ((p2[1] - p1[1]) / (p1[0] - p2[0])), "added-directions", "You compared the numbers themselves, but in the rule each one is squared first.", `${long} × ${p2[1] - p1[1]} / ${p1[0] - p2[0]} = ${num(long * ((p2[1] - p1[1]) / (p1[0] - p2[0])))}`),
          ],
          typed: { unit: "m", hint: "Write (m/a)² + (n/b)² for both modes and set them equal. Collect the terms with a on one side." },
          solution: [`The frequencies are equal, so the sums are too: ${p1[0] ** 2}/a² + ${p1[1] ** 2}/b² = ${p2[0] ** 2}/a² + ${p2[1] ** 2}/b².`, `Collect: ${p1[0] ** 2 - p2[0] ** 2}/a² = ${p2[1] ** 2 - p1[1] ** 2}/b².`, `So a²/b² = ${p1[0] ** 2 - p2[0] ** 2} / ${p2[1] ** 2 - p1[1] ** 2} = ${num(d, 4)}, and a/b = ${num(sqrt(d), 4)}.`, `b = ${long} / ${num(sqrt(d), 4)} = ${num(wide)} m.`],
          sense: "Two different patterns with the same frequency are called degenerate. On this drum you can mix them in any amounts and they'll stay in step.",
          proof: () => solve((b) => equation(1, [long, b], p1) - equation(1, [long, b], p2), long * 0.25, long * 0.95),
        };
      }
      const low = r.pick([100, 120, 150, 180, 200, 240]), [m, n] = r.pick([[1, 1], [2, 1], [1, 2], [2, 2]] as const), ratio = r.pick([1.5, 2, 3] as const), c = r.pick([80, 100, 120]);
      // A drum `ratio` times as long as wide: give the lowest mode and ask for another one.
      const [M, N] = m === 1 && n === 1 ? [3, 1] as const : [m, n], f = low * sqrt(((M / ratio) ** 2 + N * N) / (1 / ratio ** 2 + 1));
      return {
        question: `A drum is ${ratio} times as long as it is wide. Waves travel on it at ${c} m/s, and its lowest mode is at ${low} Hz. What is the frequency of the mode with ${many(M, "half wave")} along the length and ${N} across, in Hz?`,
        right: { value: f, why: `Call the width 1. The squares add up to ${num((M / ratio) ** 2, 4)} + ${N * N} here and to ${num(1 / ratio ** 2, 4)} + 1 for the lowest mode. The root of their ratio is ${num(f / low, 4)}, so ${low} × ${num(f / low, 4)} = ${num(f)} Hz.` },
        wrong: [
          off(low * sqrt((M * M + N * N) / 2), "like-a-string", "That's the rule for a square drum. Here one side is longer, so its half waves have more room.", `${low} × √${M * M + N * N} / √2 = ${num(low * sqrt((M * M + N * N) / 2))}`),
          off(low * M * N, "like-a-string", "You multiplied the two numbers, but on a drum they combine as a root of squares.", `${M * N} × ${low} = ${num(low * M * N)}`),
          off((low * (M / ratio + N)) / (1 / ratio + 1), "added-directions", "You added the two parts. Square them, add, and then take the root.", `${low} × ${num(M / ratio + N, 4)} / ${num(1 / ratio + 1, 4)} = ${num((low * (M / ratio + N)) / (1 / ratio + 1))}`),
          off(low * sqrt(((N / ratio) ** 2 + M * M) / (1 / ratio ** 2 + 1)), "upside-down", "You swapped the sides. The first number belongs to the long side."),
        ],
        typed: { unit: "Hz", hint: "Call the width 1. Then write √((m/a)² + (n/b)²) for this mode and for 1 by 1, and compare. You don't need the speed." },
        solution: [`Call the width 1, so the length is ${ratio}. The frequency goes as √((m/${ratio})² + n²).`, `Lowest mode: √(${num(1 / ratio ** 2, 4)} + 1) = ${num(sqrt(1 / ratio ** 2 + 1), 4)}.`, `This mode: √(${num((M / ratio) ** 2, 4)} + ${N * N}) = ${num(sqrt((M / ratio) ** 2 + N * N), 4)}.`, `${low} × ${num(sqrt((M / ratio) ** 2 + N * N), 4)} / ${num(sqrt(1 / ratio ** 2 + 1), 4)} = ${num(f)} Hz.`],
        sense: "You were given the speed of the waves, but it cancels when you compare two modes.",
        proof: () => { const wide = solve((b) => equation(c, [ratio * b, b], [1, 1]) - low, 0.05, 5); return equation(c, [ratio * wide, wide], [M, N]); },
      };
    },
  },
  {
    id: "linked", name: "Two linked pendulums",
    spot: "Two equal pendulums, carts or swings are joined by a weak link. You're asked for the frequencies of their two modes, for how long the motion takes to pass over and back, or how strong the link is.",
    teach: [
      "Two children sit on two equal swings with a rubber band tied between the seats. If they swing side by side, the band never gets longer, so it might as well not be there. If they swing opposite ways, the band stretches twice as much as each of them moves. It pulls them back harder, so they swing a little faster. Both of these motions go on unchanged, and they're the two modes.",
      "Now only one child starts. That's half of the first motion plus half of the second, because on her side the halves add and on the other side they cancel. But the faster motion slowly gets ahead. When it's half a swing ahead, the halves cancel on her side and add on the other, so her friend has all the motion. When it's a whole swing ahead, she has it back.",
      "How do you find the modes without guessing? Add the two equations and the link drops out, so the sum swings with ω₀². Subtract them and the link counts twice, so the difference swings with ω₀² + 2s. With ω₀² = 10 and s = 0.5 that's 10 and 11.",
    ],
    see: {
      demo: { plot: "coupled" },
      guess: "The second pendulum starts at 0, and the link has a strength of 0.06. Read off how many swings it takes until the first one has all the motion back. Then guess: if the link is twice as strong, 0.12, does it take longer or shorter?",
      saw: "With 0.06 it takes 17 swings, and with 0.12 only 9. A stronger link puts the two frequencies farther apart, so the modes get out of step sooner. If the second pendulum starts at 1 or at −1, nothing passes over at all.",
    },
    plan: [
      "Name the two modes, together and opposite.",
      "Together, the link does nothing, so ω² = ω₀². Opposite, it counts twice, so ω² = ω₀² + 2s.",
      "Take the root to get each ω.",
      "To find how long the exchange takes, use the difference of the two frequencies. After half a swing gained the other pendulum has all the motion, and after a whole swing it's all back.",
      "Don't mix up radians and swings. One swing is 2π radians.",
    ],
    say: {
      ask: "You start only one of two linked pendulums. Slowly it comes to rest while the other one starts to swing. Where are the two modes in this?",
      points: ["Starting one pendulum starts both modes in equal amounts", "On the second pendulum they cancel at first", "The opposite mode is a little faster and gets ahead", "When it's half a swing ahead, the two cancel on the first pendulum instead"],
      model: "Both are there from the start, in equal amounts. On the pendulum I pulled they add, and on the other one they cancel. Neither mode ever changes, but the opposite one is a bit faster. When it has gained half a swing, they cancel on the first pendulum and add on the second. So it looks as if the motion wandered over, but only the timing between two steady motions has changed.",
    },
    step: "Add them, then subtract them",
    before: { lesson: "beats", what: "how two frequencies that differ a little get in and out of step" },
    make: (r, level): Made | null => {
      const [both, one] = r.pick([["Two equal pendulums are joined by a weak spring", "pendulum"], ["Two equal swings are joined by a rubber band between the seats", "swing"], ["Two equal carts are held by springs between two walls and joined by a weak spring", "cart"], ["Two equal lamps hang on long cords, joined by a rubber band", "lamp"]] as const);
      /** Lets go of the first one alone, moves both in small steps, and waits until the second has been swinging and is at rest again. */
      const trade = (w2: number, s: number) => {
        const x = [1, 0], v = [0, 0], dt = 0.01, wide = () => x[1] * x[1] + (v[1] * v[1]) / w2;
        let t = 0, up = false, best = 9, when = 0;
        while (t < 2000) {
          for (const i of [0, 1]) v[i] += (-w2 * x[i] - s * (x[i] - x[1 - i])) * dt * (t === 0 ? 0.5 : 1);
          x[0] += v[0] * dt; x[1] += v[1] * dt; t += dt;
          const now = wide();
          if (now > 0.85) up = true;
          if (up && now < 0.15) { if (now < best) { best = now; when = t; } } else if (best < 9) return when;
        }
        return 0;
      };
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const f1 = r.pick([0.3, 0.4, 0.5, 0.6, 0.8, 0.9]), d = r.pick([0.01, 0.02, 0.025, 0.04, 0.05, 0.1]), f2 = round(f1 + d, 4), whole = r.chance(0.6), T = whole ? 1 / d : 1 / (2 * d);
          if (d > f1 / 8) return null;
          return {
            question: `${both}. Their two modes have ${num(f1)} and ${num(f2)} swings a second. You start only the first ${one}. After how many seconds ${whole ? "does it have all of the motion back" : "does the other one have all of the motion for the first time"}?`,
            right: { value: T, why: `One mode gains ${num(d)} swings a second on the other. ${whole ? "Everything is back when it's a whole swing ahead" : "The motion has all passed over when it's half a swing ahead"}, and that takes ${whole ? 1 : 0.5} / ${num(d)} = ${num(T)} s.` },
            wrong: [
              off(whole ? T / 2 : 2 * T, "half-way", whole ? "By then the other one has it all. It takes just as long again to come back." : "By then the first one has it all back. The other one had it halfway through that time.", `${whole ? 0.5 : 1} / ${num(d)} = ${num(whole ? T / 2 : 2 * T)} s`),
              off(1 / f1, "rhythm-for-trade", "That's the time of a single swing. The exchange takes many of them.", `1 / ${num(f1)} = ${num(1 / f1)} s`),
              off(d, "stopped-early", `That's how many swings one mode gains in a second. How long does it take to gain ${whole ? "a whole swing" : "half a swing"}?`, `${num(f2)} − ${num(f1)} = ${num(d)}`),
            ],
            typed: { unit: "s", hint: `How far ahead does the faster mode have to be${whole ? " for everything to be as it was" : " for the other one to have it all"}?` },
            solution: ["Starting only one of them starts both modes in equal amounts.", `The faster one gains ${num(f2)} − ${num(f1)} = ${num(d)} swings each second.`, whole ? `When it's a whole swing ahead, everything is as it was at the start: 1 / ${num(d)} = ${num(T)} s.` : `When it's half a swing ahead, the modes cancel on the first ${one} and add on the other: 0.5 / ${num(d)} = ${num(T)} s.`],
            sense: `In that time the slower mode makes ${num(f1 * T)} swings and the faster one ${num(f2 * T)}, which is ${whole ? "one more" : "half a swing more"}.`,
            proof: () => { const w2 = (TAU * f1) ** 2, s = ((TAU * f2) ** 2 - w2) / 2; return trade(w2, s) * (whole ? 1 : 0.5); },
          };
        }
        const w0 = r.pick([4, 9, 10, 16, 20, 25, 36]), s = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5]);
        // The link is called weak, so it must be weak.
        if (s > 0.25 * w0) return null;
        if (kind === 1) {
          const ans = sqrt(w0 + 2 * s);
          return {
            question: `${both}. For one ${one} alone ω₀² = ${w0}, and the link has the strength s = ${s} (all in radians and seconds). What is ω for the mode in which they swing opposite ways?`,
            right: { value: ans, why: `ω² = ω₀² + 2s = ${w0} + ${num(2 * s)} = ${num(w0 + 2 * s)}, so ω = ${num(ans)} radians a second.` },
            wrong: [
              off(sqrt(w0), "link-once", "That's the mode where they swing together and the link does nothing. Swinging opposite ways, they stretch it.", `√${w0} = ${num(sqrt(w0))}`),
              off(w0 + 2 * s, "stopped-early", "That's ω². Take the root.", `${w0} + ${num(2 * s)} = ${num(w0 + 2 * s)}`),
              off(sqrt(w0 + s), "link-once", "Here the link counts twice. When one is 1 to the left and the other 1 to the right, it's stretched by 2.", `√(${w0} + ${s}) = ${num(sqrt(w0 + s))}`),
              off(sqrt(w0) + 2 * s, "grows-evenly", "The 2s belongs with the squares, so add first and then take the root.", `${num(sqrt(w0))} + ${num(2 * s)} = ${num(sqrt(w0) + 2 * s)}`),
            ],
            typed: { unit: "rad/s", hint: "If one moves by 1 and the other by −1, how much does the link stretch?" },
            solution: ["In this mode y = −x, so the link is stretched by x − y = 2x.", `So for the first one, acceleration = −ω₀² x − s × 2x = −(${w0} + ${num(2 * s)}) x.`, `That means ω² = ${num(w0 + 2 * s)}, and ω = ${num(ans)} radians a second.`],
            sense: `That's a little faster than when they swing together, which has ω = ${num(sqrt(w0))}.`,
            proof: () => PI / 2 / quarter(1, -1, (b) => [-w0 * b.x - s * (b.x - b.y), -w0 * b.y - s * (b.y - b.x)]),
          };
        }
        const x = r.int(-5, 5), y = r.int(-5, 5), first = r.chance(0.6), [me, other] = first ? [x, y] : [y, x], link = -s * (me - other), ans = -w0 * me + link, br = (q: number) => (q < 0 ? `(${num(q)})` : num(q));
        if (x === y || me === 0 || ans === 0) return null;
        return {
          question: `${both}. The equations are: acceleration of x = −${w0} x − ${s === 1 ? "" : `${s} `}(x − y), and the same for y with x and y exchanged. At one moment x = ${num(x)} and y = ${num(y)}. What is the acceleration of ${first ? "x, the first one" : "y, the second one"}?`,
          right: { text: num(ans), value: ans, why: `On its own it gets ${num(-w0 * me)}, and the link adds ${num(link)}, which makes ${num(ans)}.` },
          wrong: [
            { text: num(-w0 * me - link), value: -w0 * me - link, why: `The link pulls the other way. Count the difference from this ${one}: ${num(me)} − ${br(other)} = ${num(me - other)}.`, mistake: "link-once", work: [`${num(-w0 * me)} ${-link < 0 ? "−" : "+"} ${num(Math.abs(link))} = ${num(-w0 * me - link)}`] },
            { text: num(-w0 * me), value: -w0 * me, why: "That leaves out the link. The two aren't equally far out, so the link pulls or pushes.", mistake: "link-once", work: [`−${w0} × ${br(me)} = ${num(-w0 * me)}`] },
            { text: num(-w0 * me - s * me), value: -w0 * me - s * me, why: `You used only this ${one}'s own position for the link. But the other one may have moved too, and the link is stretched by the difference of the two.`, mistake: "link-once", work: [`−(${w0} + ${s}) × ${br(me)} = ${num(-w0 * me - s * me)}`] },
          ],
          solution: [`What it gets on its own is −${w0} × ${br(me)} = ${num(-w0 * me)}.`, `The link depends on the difference, counted from this ${one}: ${num(me)} − ${br(other)} = ${num(me - other)}. It gives −${s} × ${br(me - other)} = ${num(link)}.`, `Together that's ${num(-w0 * me)} ${link < 0 ? "−" : "+"} ${num(Math.abs(link))} = ${num(ans)}.`],
          sense: `The link always tries to undo the difference between the two. Here it pushes this one ${link > 0 ? "up toward larger" : "down toward smaller"} values, and the other one is ${other > me ? "larger" : "smaller"}.`,
          // Another way: half the slope of the stored energy, taken with small shifts.
          proof: () => { const E = (p: number, q: number) => (w0 * (p * p + q * q)) / 2 + (s * (p - q) ** 2) / 2, h = 1e-4; return -(E(me + h, other) - E(me - h, other)) / (2 * h); },
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const w0 = r.pick([4, 9, 10, 16, 20, 25]), s = r.pick([0.2, 0.4, 0.5, 0.8, 1, 1.2]), w1 = sqrt(w0), w2 = sqrt(w0 + 2 * s), gain = num(round(w2, 5) - round(w1, 5), 4), whole = r.chance(0.6), T = (whole ? TAU : PI) / (w2 - w1);
          if (s > 0.07 * w0) return null;
          return {
            question: `${both}. In radians and seconds, ω₀² = ${w0} and the link has s = ${s}. You start only the first ${one}. After how many seconds ${whole ? "does it have all of the motion back" : "does the other one have all of the motion for the first time"}?`,
            right: { value: T, why: `The modes have ω = ${num(w1, 5)} and √${num(w0 + 2 * s)} = ${num(w2, 5)}. ${whole ? "Gaining a whole swing means 2π" : "Gaining half a swing means π"} radians, so it takes ${whole ? "6.28" : "3.14"} / ${gain} = ${num(T)} s.` },
            wrong: [
              off(1 / ((whole ? 1 : 2) * (w2 - w1)), "stopped-early", whole ? "That's the time the faster one takes to gain one radian. A whole swing is 2π radians." : "That's the time the faster one takes to gain half a radian. Half a swing is π radians.", `${whole ? 1 : 0.5} / ${gain} = ${num(1 / ((whole ? 1 : 2) * (w2 - w1)))}`),
              off(whole ? T / 2 : T * 2, "half-way", whole ? "By then the other one has it all." : "By then the first one has it all back.", `${whole ? "3.14" : "6.28"} / ${gain} = ${num(whole ? T / 2 : T * 2)} s`),
              off((whole ? TAU : PI) / (sqrt(w0 + s) - w1), "link-once", "When they swing opposite ways the link is stretched twice, so it's 2s and not s.", `√(${w0} + ${s}) = ${num(sqrt(w0 + s), 5)}`, `${whole ? "6.28" : "3.14"} / ${num(round(sqrt(w0 + s), 5) - round(w1, 5), 4)} = ${num((whole ? TAU : PI) / (sqrt(w0 + s) - w1))} s`),
              off((whole ? TAU : PI) / (2 * s), "grows-evenly", "2s is the difference of the squares. The values of ω are the roots, so take those first.", `${whole ? "6.28" : "3.14"} / ${num(2 * s)} = ${num((whole ? TAU : PI) / (2 * s))}`),
            ],
            typed: { unit: "s", hint: "First find the two values of ω, each as a root. Then, how many radians does the faster one have to gain?" },
            solution: [`Swinging together, ω² = ${w0}, so ω = ${num(w1, 5)}. Swinging opposite ways, ω² = ${w0} + 2 × ${s} = ${num(w0 + 2 * s)}, so ω = ${num(w2, 5)}.`, `The faster mode gains ${num(w2, 5)} − ${num(w1, 5)} = ${gain} radians each second.`, whole ? "Everything is back when it has gained a whole swing, 2π = 6.28 radians." : "The motion has all passed over when it has gained half a swing, π = 3.14 radians.", `${whole ? "6.28" : "3.14"} / ${gain} = ${num(T)} s.`],
            sense: `A single swing takes 6.28 / ${num(w1)} = ${num(TAU / w1)} s. The exchange is much slower, because the link is weak.`,
            proof: () => trade(w0, s) * (whole ? 1 : 0.5),
          };
        }
        if (kind === 1) {
          const w1 = r.pick([2, 3, 4, 5]), w2 = round(w1 + r.pick([0.1, 0.2, 0.3, 0.4, 0.5]), 4), s = (w2 * w2 - w1 * w1) / 2;
          return {
            question: `${both}. Side by side they swing with ω = ${w1} radians a second, and opposite ways with ω = ${num(w2)}. How strong is the link? Give s, the number in acceleration of x = −ω₀² x − s (x − y).`,
            right: { value: s, why: `ω₀² = ${w1 * w1} and ω₀² + 2s = ${num(w2 * w2)}. So 2s = ${num(w2 * w2 - w1 * w1)} and s = ${num(s)}.` },
            wrong: [
              off(2 * s, "link-once", "That's 2s. When they swing opposite ways the link counts twice.", `${num(w2 * w2)} − ${w1 * w1} = ${num(2 * s)}`),
              off((w2 - w1) / 2, "grows-evenly", "You used the values of ω themselves, but the equation has their squares.", `(${num(w2)} − ${w1}) / 2 = ${num((w2 - w1) / 2)}`),
              off((w2 - w1) ** 2 / 2, "grows-evenly", "You squared the difference. Square each one first, and then take the difference.", `(${num(w2)} − ${w1})² / 2 = ${num((w2 - w1) ** 2 / 2)}`),
            ],
            typed: { unit: "", hint: "Square both values of ω. What does the link add in the second mode?" },
            solution: [`Side by side the link does nothing, so ω₀² = ${w1}² = ${w1 * w1}.`, `Swinging opposite ways it counts twice, so ω₀² + 2s = ${num(w2)}² = ${num(w2 * w2)}.`, `The difference is 2s = ${num(w2 * w2 - w1 * w1)}, so s = ${num(s)}.`],
            sense: `Next to the ${w1 * w1} from the ${one} itself the link is weak, so the exchange is slow.`,
            proof: () => solve((q) => PI / 2 / quarter(1, -1, (b) => [-w1 * w1 * b.x - q * (b.x - b.y), -w1 * w1 * b.y - q * (b.y - b.x)]) - w2, 0.01, 6),
          };
        }
        const [start, right, why, bad] = r.pick([
          ["you pull both out equally far to the same side and let them go together", "Nothing passes over, and both swing as if there were no link", "This starts only the mode in which they swing together, and the link is never stretched.", "together"],
          ["you pull the two out equally far to opposite sides and let them go together", "Nothing passes over, and both swing a little faster than alone", "This starts only the mode in which they swing opposite ways. The link gets stretched each time and helps to pull them back.", "opposite"],
          ["you pull out only the first one, and the second is at rest", "The motion passes completely to the second one and then comes back", "This starts both modes in equal amounts, and they get out of step and back in step.", "one"],
          ["you pull the first one out by 10 cm and the second by 5 cm to the same side, and let go", "Part of the motion passes back and forth, but neither one ever loses all of it", "This starts both modes, but in unequal amounts, 7.5 cm and 2.5 cm, so they never cancel completely.", "uneven"],
        ] as const);
        const all = ["Nothing passes over, and both swing as if there were no link", "Nothing passes over, and both swing a little faster than alone", "The motion passes completely to the second one and then comes back", "Part of the motion passes back and forth, but neither one ever loses all of it"];
        const wrongWhy: Record<string, [string, string]> = {
          [all[0]]: ["link-once", bad === "opposite" ? "It's true that nothing passes over. But the link is stretched here, and that makes them faster." : "For that, both would have to start equally far to the same side, so that the link is never stretched."],
          [all[1]]: ["link-once", bad === "together" ? "It's true that nothing passes over. But the link isn't stretched at all here, so it can't make them faster." : "For that, they'd have to start as mirror images, equally far to opposite sides."],
          [all[2]]: ["one-mode-only", bad === "uneven" ? "For a complete exchange both modes need equal amounts, but here one is bigger." : "For an exchange two modes have to get out of step, but here there's only one."],
          [all[3]]: ["endless-modes", bad === "one" ? "The two amounts are equal here, so at one moment they do cancel completely." : "This is a pure mode, not a mixture. In a mode every part keeps swinging just as wide."],
        };
        return {
          question: `${both}. ${capital(start)}. What happens in the next few minutes, if there's very little friction?`,
          right: yes(right, why),
          wrong: all.filter((a) => a !== right).map((a) => not(a, wrongWhy[a][0], wrongWhy[a][1])),
          solution: ["Any start is a mixture of the two modes, together and opposite. The amount of the first is half of x + y, and of the second half of x − y.", why, `So ${right.charAt(0).toLowerCase()}${right.slice(1)}.`],
          sense: "Motion can only pass over if both modes are in the start, because that takes two rhythms getting out of step.",
          proof: () => { const [x, y] = { together: [1, 1], opposite: [1, -1], one: [1, 0], uneven: [2, 1] }[bad], a = (x + y) / 2, b = (x - y) / 2, least = Math.abs(Math.abs(a) - Math.abs(b)); return b === 0 ? all[0] : a === 0 ? all[1] : least < 1e-9 ? all[2] : all[3]; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        // (a + s − W)(b + s − W) = s² has whole answers when half the difference and s make a right triangle.
        const [half, s, root] = r.pick([[1.5, 2, 2.5], [2, 1.5, 2.5], [3, 4, 5], [4, 3, 5], [2.5, 6, 6.5], [6, 2.5, 6.5]] as const), a = r.int(4, 30), b = a + 2 * half, mid = a + half + s, slow = r.chance(0.5), W = slow ? mid - root : mid + root;
        if (mid - root <= 1) return null;
        const B = (a + s - W) / s;
        return {
          question: `Two unequal pendulums are linked. Their equations are: acceleration of x = −${a} x − ${num(s)} (x − y), and acceleration of y = −${num(b)} y − ${num(s)} (y − x). This time adding and subtracting doesn't help. Put in x = A cos ω t and y = B cos ω t. What is ω² for the ${slow ? "slower" : "faster"} of the two modes?`,
          right: { value: W, why: `(${num(a + s)} − ω²)(${num(b + s)} − ω²) = ${num(s)}² = ${num(s * s)}, and that works for ω² = ${num(mid - root)} and ${num(mid + root)}.` },
          wrong: [
            off(slow ? a : b, "one-mode-only", "That's one pendulum by itself. With the link they both move, and they share one frequency."),
            off(slow ? a + s : b + s, "link-once", "That would be right if the other pendulum were held still, but it swings along.", `${slow ? a : num(b)} + ${num(s)} = ${num(slow ? a + s : b + s)}`),
            off(slow ? mid + root : mid - root, "stopped-early", `That's the ${slow ? "faster" : "slower"} mode. The question asks for the other one.`),
            off(slow ? a + half : a + half + 2 * s, "like-a-string", "You used the rule for two equal pendulums, with the average of the two. When they're unequal, the modes are farther apart than that.", slow ? `(${a} + ${num(b)}) / 2 = ${num(a + half)}` : `${num(a + half)} + 2 × ${num(s)} = ${num(a + half + 2 * s)}`),
          ],
          typed: { unit: "", hint: "Each equation gives you one line with A and B. Multiply the two lines together, and A and B cancel." },
          solution: [
            `Put the motion in and collect terms: (${num(a + s)} − ω²) A = ${num(s)} B, and (${num(b + s)} − ω²) B = ${num(s)} A.`,
            `Multiply the two lines and divide by A B: (${num(a + s)} − ω²)(${num(b + s)} − ω²) = ${num(s * s)}.`,
            `Count from the middle of the two and write ω² = ${num(mid)} + z. Then (−${num(half)} − z)(${num(half)} − z) = z² − ${num(half * half)} = ${num(s * s)}.`,
            `So z² = ${num(root * root)}, z = ±${num(root)}, and ω² is ${num(mid - root)} or ${num(mid + root)}. The ${slow ? "slower" : "faster"} mode has ${num(W)}.`,
          ],
          sense: `In this mode B / A = (${num(a + s)} − ${num(W)}) / ${num(s)} = ${num(B)}, so the two swing ${B > 0 ? "the same way" : "opposite ways"}, but not equally far.`,
          proof: () => { const t = quarter(1, B, (q) => [-a * q.x - s * (q.x - q.y), -b * q.y - s * (q.y - q.x)]); return (PI / 2 / t) ** 2; },
        };
      }
      if (kind === 1) {
        const m = r.pick([0.2, 0.25, 0.4, 0.5, 1, 2]), K = r.pick([4, 5, 8, 10, 16, 20, 25, 40]), J = r.pick([1, 2, 3, 4, 5, 8]), apart = r.chance(0.65), w = sqrt((K + (apart ? 2 * J : 0)) / m), f = w / TAU;
        if (J > K * 0.6) return null;
        return {
          question: `Two carts of ${num(m)} kg each stand on a track. Each is tied to the wall on its side by a spring of ${K} N/m, and a spring of ${J} N/m joins them. How many times a second do they swing in the mode in which they move ${apart ? "opposite ways" : "side by side"}?`,
          right: { value: f, why: `${apart ? `The middle spring is stretched twice as far as each cart moves, so each one feels ${K} + 2 × ${J} = ${K + 2 * J} N/m` : `The middle spring keeps its length, so each cart feels only ${K} N/m`}. ω = √(${apart ? K + 2 * J : K} / ${num(m)}) = ${num(w)}, and dividing by 2π gives ${num(f)}.` },
          wrong: [
            off(w, "stopped-early", "That's in radians a second. One swing is 2π radians.", `√(${apart ? K + 2 * J : K} / ${num(m)}) = ${num(w)}`),
            off(sqrt((apart ? K + J : K + 2 * J) / m) / TAU, "link-once", apart ? "The middle spring counts twice, because when each cart moves by 1, it gets 2 longer or shorter." : "Side by side the middle spring keeps its length, so it does nothing.", `√(${apart ? K + J : K + 2 * J} / ${num(m)}) / 6.28 = ${num(sqrt((apart ? K + J : K + 2 * J) / m) / TAU)}`),
            off((K + (apart ? 2 * J : 0)) / m / TAU, "grows-evenly", "The root is missing. Stiffness divided by mass is ω².", `${apart ? K + 2 * J : K} / ${num(m)} / 6.28 = ${num((K + (apart ? 2 * J : 0)) / m / TAU)}`),
          ],
          typed: { unit: "times a second", hint: "In this mode, how much longer does the middle spring get when each cart moves by 1? How hard is one cart pulled back then?" },
          solution: [apart ? "Let each cart move by 1, in opposite directions. Its own spring changes by 1 and the middle one by 2." : "Let each cart move by 1, in the same direction. Its own spring changes by 1 and the middle one not at all.", `So one cart is pulled back with ${apart ? `${K} + 2 × ${J} = ${K + 2 * J}` : K} N for each meter it moves.`, `ω² = ${apart ? K + 2 * J : K} / ${num(m)} = ${num(w * w)}, and ω = ${num(w)} radians a second.`, `Divide by 2π and you get ${num(f)} swings a second.`],
          sense: apart ? `Side by side it would be ${num(sqrt(K / m) / TAU)}, a little slower.` : `Moving opposite ways it would be ${num(sqrt((K + 2 * J) / m) / TAU)}, a little faster.`,
          proof: () => 1 / (4 * quarter(1, apart ? -1 : 1, (q) => [(-K * q.x - J * (q.x - q.y)) / m, (-K * q.y - J * (q.y - q.x)) / m])),
        };
      }
      const f1 = r.pick([0.4, 0.5, 0.6, 0.8]), d = r.pick([0.01, 0.02, 0.025, 0.04, 0.05]), A = r.pick([6, 8, 10, 12, 20]), [share, words] = r.pick([[1 / 6, "a sixth"], [1 / 4, "a quarter"], [1 / 3, "a third"]] as const), T = share / d, second = r.chance(0.4), ans = A * (second ? sin(PI * share) : Math.cos(PI * share));
      return {
        question: `${both}. The two modes have ${num(f1)} and ${num(round(f1 + d, 4))} swings a second. You pull the first ${one} out by ${A} cm and let go, while the second is at rest. How wide does the ${second ? "second" : "first"} one swing ${num(T)} seconds later, in centimeters to each side?`,
        right: { value: ans, why: `By now the faster mode is ${num(d)} × ${num(T, 4)} = ${num(share, 4)} of a swing ahead, or ${num(360 * share)}°. Two arrows of ${A / 2} cm at this angle make ${num(ans)} cm.` },
        wrong: [
          off(second ? A * 2 * share : A * (1 - 2 * share), "grows-evenly", "You let the width change evenly until the motion has passed over. But when two arrows turn apart, neither their sum nor their difference changes at a steady rate.", `${A} × ${num(second ? 2 * share : 1 - 2 * share, 4)} = ${num(second ? A * 2 * share : A * (1 - 2 * share))}`),
          off(second ? A * Math.cos(PI * share) : A * sin(PI * share), "stopped-early", `That's how wide the ${second ? "first" : "second"} one swings at that moment.`),
          off(A / 2, "one-mode-only", "That's one mode alone. Both are in the motion, and what counts is how they add."),
        ],
        typed: { unit: "cm", hint: `Each mode is an arrow of ${A / 2} cm. How far ahead has the faster one turned by now? How long is the ${second ? "difference" : "sum"} of the two arrows?` },
        solution: [`At the start there are ${A / 2} cm of each mode. On the first ${one} they add, and on the second they're subtracted.`, `In ${num(T)} s the faster mode gains ${num(d)} × ${num(T, 4)} = ${num(share, 4)}, or ${words} of a swing. That's ${num(360 * share)}°.`, second ? `Two arrows of ${A / 2} cm with ${num(360 * share)}° between them have a difference of 2 × ${A / 2} × sin ${num(180 * share)}° = ${num(ans)} cm.` : `Two arrows of ${A / 2} cm with ${num(360 * share)}° between them add to 2 × ${A / 2} × cos ${num(180 * share)}° = ${num(ans)} cm.`],
        sense: `The other one is swinging ${num(second ? A * Math.cos(PI * share) : A * sin(PI * share))} cm wide at this time. The squares of the two add up to ${A}², so no energy is lost.`,
        proof: () => { const p = TAU * f1 * T, q = TAU * (f1 + d) * T, sign = second ? -1 : 1; return hypot((A / 2) * (Math.cos(p) + sign * Math.cos(q)), (A / 2) * (sin(p) + sign * sin(q))); },
      };
    },
  },
  {
    id: "mixture", name: "Every motion is a mixture of modes",
    spot: "You're asked how many modes something has, which of them are left after a touch or a pluck, how much of each one a start contains, or what a mixture looks like later.",
    teach: [
      "A paint shop has only a few cans of basic color and mixes every shade from them. A chain with three beads has three cans, so to speak: three patterns, each with one steady rhythm. You can start the chain in endless ways, but each of them is just some amount of the first pattern, some of the second and some of the third.",
      "Why three? Count what you're free to choose. Each bead can be moved separately, so you choose three positions, and it takes three amounts to match them. Two beads need two patterns, and fifty beads need fifty. A bead that can move up and down and also back and forth counts twice.",
      "For two equal pendulums the amounts are easy to find. Say you pull them to 7 and 3. Half the sum, 5, is the amount of the together mode. Half the difference, 2, is the amount of the opposite mode. Check: 5 + 2 = 7 and 5 − 2 = 3.",
      "After the start each mode goes on as if the others weren't there. That means you can take one out. Touch a string at some point, and every mode that moves there dies, while a mode that has a node there doesn't notice you.",
    ],
    see: {
      demo: { plot: "mixmodes" },
      guess: "The first mode is mixed with some of the second and third. Guess what the string looks like after half a cycle of the lowest mode. Is it the starting shape upside down, or something else? Then move the time to 0.5.",
      saw: "It's upside down, and left and right are swapped too. By then the first and third modes have flipped over, but the second has made a whole cycle and is back where it started. After one full cycle all three are back, and so is the shape.",
    },
    plan: [
      "To count the modes, count every separate way something can move.",
      "To find the amounts for two equal partners, half the sum is the together mode and half the difference is the opposite mode.",
      "For a touch or a pluck, ask of each mode whether it moves at this place or has a node there.",
      "For a later time, let each mode run by itself and add them at the end.",
      "Check the sum against the start.",
    ],
    say: {
      ask: "You touch a guitar string lightly in the middle just after plucking it, and it keeps sounding, but higher. How can that be?",
      points: ["The pluck started many modes at once", "The finger stops those that move in the middle", "Modes 2, 4, 6 have a node there and go on", "The lowest of them has twice the frequency"],
      model: "The pluck started many modes at once. My finger stops all the ones that move at the middle, which are the first, the third, the fifth and so on. But the second, the fourth and the other even ones have a node right there, so they don't notice the finger and go on. The lowest one left is the second, with twice the frequency, so I hear the note an octave higher.",
    },
    step: "Every motion is a mixture",
    before: { lesson: "linear-systems", what: "why you can add motions when the force pulling back is in proportion to the distance" },
    make: (r, level): Made | null => {
      /** Counts the steady rhythms of a row of equal beads between walls: how often the condition for a mode changes its sign when the rhythm is raised. */
      const rhythms = (n: number) => { const test = (w: number) => { let a = 1, b = 2 - w; for (let i = 1; i < n; i++) [a, b] = [b, (2 - w) * b - a]; return b; }; let count = 0; for (let w = 0.0007; w < 4; w += 0.002) if (test(w) > 0 !== test(w + 0.002) > 0) count++; return count; };
      const place = (a: number, b: number) => `${a}/${b}`;
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [what, n, ways, how] = r.pick([
            ["equal carts stand in a row on a track, joined by springs and tied to a wall at each end. They can only move along the track", r.int(2, 9), 1, "along the track"], ["small beads sit on a stretched string. They can only move up and down", r.int(2, 9), 1, "up and down"], ["small beads sit on a stretched string. Each can move up and down and also back and forth", r.int(2, 7), 2, "up and down, and back and forth"],
            ["equal weights hang one below the other on one light string. They swing only left and right", r.int(2, 6), 1, "left and right"], ["pendulums hang in a row, linked by weak springs. Each can swing along the row and across it", r.int(2, 7), 2, "along the row and across it"], ["heavy balls on smooth ice are joined by springs, and the outer ones are tied to the walls of the rink. Each can slide in any direction on the ice", r.int(3, 6), 2, "north or south, and east or west"],
          ] as const), total = n * ways, words = ["", "", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"][n];
          return {
            question: `${words} ${what}. How many modes do they have?`,
            right: { value: total, why: `There's one mode for each separate way to move. That's ${ways === 1 ? `${n} things with one way each` : `${n} things with two ways each, ${n} × 2`}, which makes ${total}.` },
            wrong: [
              off(1, "one-mode-only", "That would mean they can swing in only one way, but they can also move against each other."),
              ways === 2 ? off(n, "one-mode-only", "You counted one way for each, but here each one has two separate ways to move.") : off(2 * n, "endless-modes", "To start them you choose positions and speeds, which is two numbers for each. But each mode also takes two, its size and its timing."),
            ],
            typed: { unit: "modes", hint: "In how many separate ways can each of them move? Add those up for all of them." },
            solution: [`Each of them can move ${how}, which is ${ways === 1 ? "one way" : "two separate ways"}.`, `Altogether there are ${ways === 1 ? `${n}` : `${n} × 2 = ${total}`} positions to choose at the start.`, `It takes the same number of patterns to match every start, so there are ${total} modes.`],
            sense: "You can move them in endless ways, but each one is a mixture of these few.",
            proof: () => ways * rhythms(n),
          };
        }
        if (kind === 1) {
          const p = r.int(-6, 9), q = r.int(-6, 6), x = p + q, y = p - q, together = r.chance(0.5), ans = Math.abs(together ? p : q), what = r.pick(["pendulums", "carts", "swings", "lamps on cords"]);
          if (!p || !q || Math.abs(p) === Math.abs(q)) return null;
          const br = (n: number) => (n < 0 ? `(${num(n)})` : num(n)), side = (n: number) => (n === 0 ? "left at rest" : `pulled ${many(Math.abs(n), "centimeter")} to the ${n > 0 ? "right" : "left"}`);
          return {
            question: `Take two equal linked ${what}. The first is ${side(x)} and the second ${y === 0 ? "is " : ""}${side(y)}. Then both are let go. How wide does each swing in the mode ${together ? "in which they swing together" : "in which they swing opposite ways"}, in centimeters?`.replace("the second pulled", "the second is pulled"),
            right: { value: ans, why: `${together ? "Together is half the sum" : "Opposite is half the difference"}, (${num(x)} ${together ? "+" : "−"} ${br(y)}) / 2 = ${num(together ? p : q)}${(together ? p : q) < 0 ? `, so ${ans} cm` : ""}.` },
            wrong: [
              off(Math.abs(together ? q : p), "one-mode-only", `That's the other mode, the one in which they swing ${together ? "opposite ways" : "together"}.`, `(${num(x)} ${together ? "−" : "+"} ${br(y)}) / 2 = ${num(together ? q : p)}`),
              off(2 * ans, "half-way", `That's the whole ${together ? "sum" : "difference"}, but in this mode each of the two gets half of it.`, `${num(x)} ${together ? "+" : "−"} ${br(y)} = ${num(2 * (together ? p : q))}`),
              off(Math.abs(x), "one-mode-only", "That's how far the first one was pulled, and that's a mixture of both modes."),
            ].filter(above),
            typed: { unit: "cm", hint: "Call the amounts P and Q. P + Q has to be the first one and P − Q the second. Right counts as plus." },
            solution: [`With right as plus, the first is at ${num(x)} and the second at ${num(y)}.`, "Let P be the amount of the together mode and Q the amount of the opposite mode. Then P + Q is the first and P − Q is the second.", `Add them and halve, and P = ${num(p)}. Subtract them and halve, and Q = ${num(q)}. So this mode swings ${ans} cm wide.`],
            sense: `Check: ${num(p)} ${q < 0 ? "−" : "+"} ${Math.abs(q)} = ${num(x)} and ${num(p)} ${q < 0 ? "+" : "−"} ${Math.abs(q)} = ${num(y)}.`,
            proof: () => { for (let P = -20; P <= 20; P++) for (let Q = -20; Q <= 20; Q++) if (P + Q === x && P - Q === y) return Math.abs(together ? P : Q); return 0; },
          };
        }
        const n = r.int(2, 6), at = r.pick(["middle", "third", "quarter"] as const), k = { middle: 2, third: 3, quarter: 4 }[at], lives = n % k === 0, what = r.pick(["guitar", "violin", "cello", "harp"]);
        return {
          question: `The string of a ${what} is swinging only in mode ${n}. You touch it very lightly ${at === "middle" ? "at its exact middle" : `at a ${at} of its length from one end`} and take your finger away. What happens?`,
          right: lives ? yes("It keeps swinging as before", `Mode ${n} has a node there, so the string doesn't move where you touch it.`) : yes("It stops", `Mode ${n} moves at this place, so your finger takes its energy away.`),
          wrong: [
            lives ? not("It stops", "one-mode-only", "Your finger can only stop what moves under it, and at this place the string stands still anyway.") : not("It keeps swinging as before", "one-mode-only", `For that, there would have to be a node at this place. ${n === 2 ? "The only one of mode 2 is in the middle" : `The nodes of mode ${n} are at 1/${n}, 2/${n}${n > 3 ? " and so on" : ""} of the length`}.`),
            not("It switches to a higher mode", "one-mode-only", "Modes don't turn into each other. Each one keeps its rhythm or dies out, and whatever you hear after a touch was there before."),
          ],
          solution: [`Mode ${n} has ${n} loops, and its nodes divide the length into ${n} equal parts.`, `There's a node at 1/${k} only if ${n} can be divided by ${k}.`, lives ? `${n} / ${k} = ${n / k}, a whole number. So the string stands still there and doesn't feel your finger.` : `${n} / ${k} isn't a whole number. So the string moves there, and your finger stops it.`],
          sense: "Players use this to pick out single high notes on a string.",
          proof: () => (Math.abs(sin((n * PI) / k)) < 1e-9 ? "It keeps swinging as before" : "It stops"),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [a, b] = r.pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5]] as const), f = r.pick([82.4, 98, 110, 147, 196, 220, 247, 330]), ans = b * f, what = f > 190 && r.chance(0.4) ? "violin" : "guitar";
          return {
            question: `You pluck a ${what} string whose lowest mode is at ${num(f)} Hz. Then you touch it very lightly at ${place(a, b)} of its length from one end and take your finger away. What is the lowest frequency that's still there, in Hz?`,
            right: { value: ans, why: `Only modes with a node at ${place(a, b)} survive: ${b}, ${2 * b}, ${3 * b} and so on. The lowest is ${b} × ${num(f)} = ${num(ans)} Hz.` },
            wrong: [
              off(f, "one-mode-only", "The lowest mode moves everywhere on the string, so your finger has stopped it."),
              off((f * b) / a, a === 1 ? "stopped-early" : "wrong-ends", "You used the length on one side of the finger. But the whole string keeps swinging, on both sides, and both have to fit.", `${num(f)} / (${a}/${b}) = ${num((f * b) / a)}`),
              off((f * b) / (b - a), "wrong-ends", "You used the longer piece, as if the finger pressed the string down. It only touched it, and the whole string keeps swinging.", `${num(f)} / (${b - a}/${b}) = ${num((f * b) / (b - a))}`),
              off(b * b * f, "grows-evenly", "Nothing gets squared on a string. Mode n has n times the lowest frequency.", `${b * b} × ${num(f)} = ${num(b * b * f)}`),
            ],
            typed: { unit: "Hz", hint: "Which modes have a node at exactly this place?" },
            solution: [`Mode n has its nodes at 1/n, 2/n, 3/n of the length and so on.`, `One of them is at ${place(a, b)} if n is ${b}, ${2 * b}, ${3 * b} and so on. All the others move there, so they're stopped.`, `The lowest one left is mode ${b}: ${b} × ${num(f)} = ${num(ans)} Hz.`],
            sense: a > 1 ? `It's the same note you get by touching at 1/${b}.` : "Guitar players call these notes harmonics.",
            proof: () => { for (let n = 1; n < 40; n++) if (Math.abs(sin((n * PI * a) / b)) < 1e-9) return n * f; return 0; },
          };
        }
        if (kind === 1) {
          const x = r.int(-9, 12), y = r.int(-9, 12), second = r.chance(0.5), ans = Math.abs(second ? x : y), p = (x + y) / 2, q = (x - y) / 2;
          if (x === y || Math.abs(x) === Math.abs(y) || !x || !y || p === 0) return null;
          return {
            question: `Two equal linked pendulums are pulled aside and let go, the first to ${num(x)} cm and the second to ${num(y)} cm (right is plus). After a while the faster mode is exactly half a swing ahead of the slower one. How wide does the ${second ? "second" : "first"} one swing then, in centimeters?`,
            right: { value: ans, why: `The amount of the opposite mode, ${num(q)}, has changed its sign compared with the other. So the first now has ${num(p)} ${-q < 0 ? "−" : "+"} ${num(Math.abs(q))} = ${num(y)}, and the second has ${num(x)}. They've changed places.` },
            wrong: [
              off(Math.abs(second ? y : x), "one-mode-only", "That was its width at the start, but since then the two modes have gotten out of step."),
              off(Math.abs(p), "one-mode-only", "That's the together mode alone. The opposite mode is still there too.", `(${num(x)} ${y < 0 ? "−" : "+"} ${Math.abs(y)}) / 2 = ${num(p)}`),
              off(Math.abs(x + y), "half-way", "That's twice the together mode. Halve it to get the amount, and then the opposite mode still has to be counted.", `${num(x)} ${y < 0 ? "−" : "+"} ${Math.abs(y)} = ${num(x + y)}`),
            ].filter(above),
            typed: { unit: "cm", hint: "Split the start into its two modes. What does half a swing do to the sign of the faster one?" },
            solution: [`Split the start into modes: together ${num(p)}, opposite ${num(q)}. Check: ${num(p)} ${q < 0 ? "−" : "+"} ${num(Math.abs(q))} = ${num(x)}.`, "Being half a swing ahead means that the opposite mode now has the other sign, compared with the together mode.", `The first now has ${num(p)} ${-q < 0 ? "−" : "+"} ${num(Math.abs(q))} = ${num(y)}, and the second has ${num(p)} ${q < 0 ? "−" : "+"} ${num(Math.abs(q))} = ${num(x)}.`, `So the ${second ? "second" : "first"} one swings ${ans} cm wide.`],
            sense: "The two have swapped their widths. That happens for any start, not only when one of them is at rest.",
            proof: () => { const f1 = 0.5, d = 0.02, t = 0.5 / d, w = (a: number, b: number) => hypot(a * Math.cos(TAU * f1 * t) + b * Math.cos(TAU * (f1 + d) * t), a * sin(TAU * f1 * t) + b * sin(TAU * (f1 + d) * t)); return second ? w(p, -q) : w(p, q); },
          };
        }
        const n = r.pick([3, 5, 6, 10, 20, 50, 100]), what = r.pick(["beads on a string that can only move up and down", "pendulums in a row, joined by weak springs, swinging only along the row", "carts on a track, joined by springs"]), pull = r.pick(["You pull a few of them aside in some odd way", "You pull only the middle one or two aside", "You pull each of them wherever you like"]);
        return {
          question: `Take ${n} equal ${what}. ${pull} and let go. What can you say about the motion that follows, if there's no friction?`,
          right: yes(`It's a mixture of ${n} steady patterns, each with its own rhythm`, `Each of them can be moved separately, so there are ${n} modes, and some mixture of them fits any start.`),
          wrong: [
            not("It's one steady pattern in which they all swing at the same rhythm", "one-mode-only", "That happens only if you start them in exactly the shape of one mode, and hardly any start is like that."),
            not("It's a new mode, because nobody has ever started them like this before", "endless-modes", "In a mode all the parts swing at the same rhythm, and here they don't. It's a mixture of the modes they always had."),
            not("After a while only the lowest of the patterns is left", "one-mode-only", "With friction the high ones often die out first, but without friction every mode keeps its size forever."),
          ],
          solution: [`There are ${n} things and each can move in one way, so there are ${n} modes.`, `To start them you choose ${n} positions and ${n} speeds. The ${n} modes have ${n} sizes and ${n} timings to adjust, so some mixture fits.`, "After that Newton's laws leave no choice, and the motion has to go on just as this mixture does."],
          sense: "The motion may look wild, but there's nothing new in it. It's just a few simple motions on top of each other.",
          proof: () => `It's a mixture of ${rhythms(Math.min(n, 20)) === Math.min(n, 20) ? n : 0} steady patterns, each with its own rhythm`,
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const a1 = r.int(2, 9), a2 = r.not(-6, 6, [0]), a3 = r.int(-4, 4), [t, words, c] = r.pick([[0.5, "half a cycle", [-1, 1, -1]], [0.25, "a quarter of a cycle", [0, -1, 0]], [1, "one full cycle", [1, 1, 1]], [1.5, "one and a half cycles", [-1, 1, -1]]] as const), [spot, s] = r.pick([["the middle", [1, 0, -1]], ["a sixth of the length from the left end", [0.5, sqrt(0.75), 1]], ["five sixths of the length from the left end", [0.5, -sqrt(0.75), 1]]] as const);
        const sizes = [a1, a2, a3], parts = sizes.map((a, i) => a * c[i] * s[i]), ans = parts.reduce((x, y) => x + y), start = sizes.reduce((x, a, i) => x + a * s[i], 0), noTurn = sizes.reduce((x, a, i) => x + a * c[0] * s[i], 0);
        if (Math.abs(ans) < 0.05 || a3 === 0) return null;
        const X = spot === "the middle" ? 0.5 : spot.startsWith("a sixth") ? 1 / 6 : 5 / 6, tell = (q: number) => `${num(q)} mm`;
        return {
          question: `A string starts from rest as a mixture: ${a1} mm of mode 1, ${num(a2)} mm of mode 2 and ${num(a3)} mm of mode 3. (Each number is the height of the mode's first loop, with up as plus.) How high is the string at ${spot} after ${words} of the lowest mode?`,
          right: yes(tell(ans), `Compared with the start, modes 1, 2 and 3 have changed by the factors ${c.map((q) => num(q)).join(", ")}. At this place their shapes have the heights ${s.map((q) => num(q)).join(", ")}. The sum is ${num(ans)} mm.`),
          wrong: [
            ...(Math.abs(start - ans) > 0.05 ? [not(tell(start), "stopped-early", "That was the height at the start, but each mode has moved on since then.")] : []),
            ...(Math.abs(noTurn - ans) > 0.05 && Math.abs(noTurn - start) > 0.05 ? [not(tell(noTurn), "one-mode-only", "You let all the modes run at the rhythm of the first, but mode 2 is twice as fast and mode 3 three times as fast.")] : []),
            ...[a1 * c[0] * s[0], -ans, sizes.reduce((x, a, i) => x + a * c[i], 0), a1 + a2 + a3].filter((q, i, l) => Math.abs(q - ans) > 0.05 && Math.abs(q - start) > 0.05 && Math.abs(q - noTurn) > 0.05 && l.findIndex((z) => Math.abs(z - q) < 0.05) === i).slice(0, 2).map((q) => Math.abs(q - a1 * c[0] * s[0]) < 1e-9 ? not(tell(q === 0 ? 0 : q), "one-mode-only", "That's mode 1 alone, but the others are there too.") : Math.abs(q + ans) < 1e-9 ? not(tell(q), "half-way", "The sign is wrong. Check for each mode whether it has flipped over by now or is back where it started.") : not(tell(q === 0 ? 0 : q), "stopped-early", "The amounts are the largest heights of each mode. At this place each shape has only a fraction of that, with its own sign.")),
          ],
          solution: [`First the time. After ${words} of mode 1, mode 2 has gone through twice as much and mode 3 through three times as much. So compared with the start they've changed by the factors ${c.map((q) => num(q)).join(", ")}.`, `Now the place. At ${spot} the three sine shapes have the heights ${s.map((q) => num(q)).join(", ")}.`, `For each mode multiply amount × time × place, and you get ${parts.map((q) => num(q === 0 ? 0 : round(q, 6), 4)).join(", ")}.`, `Add them up: ${num(ans)} mm.`],
          sense: "Each mode runs as if the others weren't there, and you only add them at the end.",
          proof: () => { const y = (x: number, T: number) => sizes.reduce((q, a, i) => q + a * sin((i + 1) * PI * x) * Math.cos(TAU * (i + 1) * T), 0); return tell(round(y(X, t), 9)); },
        };
      }
      if (kind === 1) {
        const p = r.int(1, 6), q = r.not(-5, 5, [0]), s = r.not(-4, 4, [0]), x = [p + q + s, 2 * p - 2 * s, p - q + s] as const;
        const which = r.int(1, 2), ans = which === 1 ? q : p + s;
        if (x.some((n) => n === 0) || ans === 0 || Math.abs(q) === Math.abs(p + s)) return null;
        return {
          question: which === 1 ? `Three equal beads are evenly spaced on a stretched string. In one of the modes the middle bead rests while the outer two swing opposite ways, equally far. You pull the beads to ${num(x[0])}, ${num(x[1])} and ${num(x[2])} mm. How much of the first bead's position comes from this mode, with its sign, in millimeters?` : `Three equal beads are evenly spaced on a stretched string. In one mode the middle bead rests while the outer two swing opposite ways. In the other two modes the outer beads swing together, equally far. You pull the beads to ${num(x[0])}, ${num(x[1])} and ${num(x[2])} mm. How much of the first bead's position comes from the two modes in which the outer beads move together, in millimeters?`,
          right: { text: `${num(ans)} mm`, value: ans, why: which === 1 ? `In the other two modes the outer beads move equally. So only this mode makes them different, and half of ${num(x[0])} − ${x[2] < 0 ? `(${num(x[2])})` : num(x[2])} is ${num(ans)}.` : `The mode in which the outer beads move opposite ways drops out of their sum. So it's half of ${num(x[0])} + ${x[2] < 0 ? `(${num(x[2])})` : num(x[2])}, which is ${num(ans)}.` },
          wrong: [
            { text: `${num(which === 1 ? p + s : q)} mm`, value: which === 1 ? p + s : q, why: which === 1 ? "That's half the sum, the part in which the outer beads move together." : "That's half the difference, the part in which the outer beads move opposite ways.", mistake: "one-mode-only" },
            { text: `${num(2 * ans)} mm`, value: 2 * ans, why: "That's the amount for both outer beads together, and each gets half of it.", mistake: "half-way" },
            { text: `${num(x[0])} mm`, value: x[0], why: "That's where the first bead starts, and all three modes can have a part in that.", mistake: "one-mode-only" },
            { text: `${num(x[1])} mm`, value: x[1], why: "That's the middle bead, and it says nothing about how the outer two differ.", mistake: "stopped-early" },
          ],
          solution: ["Look only at the two outer beads.", "In one mode they're mirror opposites, and in the other two they're equal.", which === 1 ? "So the difference between the outer beads comes from this one mode alone, and each of them gets half of it." : "So the mode with opposite swings drops out of the sum of the outer beads, and each of them gets half of that sum.", which === 1 ? `(${num(x[0])} − ${x[2] < 0 ? `(${num(x[2])})` : num(x[2])}) / 2 = ${num(ans)} mm.` : `(${num(x[0])} + ${x[2] < 0 ? `(${num(x[2])})` : num(x[2])}) / 2 = ${num(ans)} mm.`],
          sense: "Taking the sum and the difference works here too, because the row looks the same from both ends.",
          // Another way: the true patterns are (1, √2, 1), (1, 0, −1) and (1, −√2, 1). Multiply the start by a pattern and add up.
          proof: () => { const R = Math.SQRT2, share = (v: number[]) => x.reduce((t, n, i) => t + n * v[i], 0) / v.reduce((t, n) => t + n * n, 0); return which === 1 ? share([1, 0, -1]) : share([1, R, 1]) + share([1, -R, 1]); },
        };
      }
      const f1 = r.pick([98, 110, 131, 147, 165, 196, 220]), [a, b] = r.pick([[1, 2], [1, 3], [1, 4], [2, 5], [1, 5]] as const), upTo = r.pick([8, 9, 10, 12, 15]), counts = Math.floor(upTo / b), gone = r.chance(0.5);
      return {
        question: gone ? `A string with its lowest mode at ${f1} Hz is plucked exactly at ${place(a, b)} of its length. A mode that has a node at that place doesn't get started. How many of the first ${upTo} modes are missing?` : `A string with its lowest mode at ${f1} Hz is swinging in all of its first ${upTo} modes. You touch it lightly at ${place(a, b)} of its length. How many of these ${upTo} modes survive?`,
        right: { value: counts, why: counts === 1 ? `Of the first ${upTo} modes, only number ${b} has a node at ${place(a, b)}. So it's 1.` : `Modes ${Array.from({ length: counts }, (_, i) => (i + 1) * b).join(", ")} have a node at ${place(a, b)}, and that makes ${counts}.` },
        wrong: [
          off(upTo - counts, "stopped-early", gone ? "Those are the ones that do get started. The question asks for the missing ones." : "Those are the ones your finger stops. The question asks for the others.", `${upTo} − ${counts} = ${upTo - counts}`),
          off(b, "stopped-early", `${b} is the number of the first of these modes. Now count how many there are up to ${upTo}.`),
          off(upTo, "one-mode-only", gone ? "Then none of them would get started, and the string would stay silent." : "Then your finger would have no effect at all, but most modes move at this place."),
          off(1, "one-mode-only", `Mode ${b} is one of them, but it isn't the only one up to ${upTo}. Mode ${2 * b} has a node there too.`),
        ],
        typed: { unit: counts === 1 ? "mode" : "modes", hint: `Which modes have a node at ${place(a, b)}? Write down their numbers.` },
        solution: [`Mode n has nodes at 1/n, 2/n, 3/n of the length and so on.`, `There's one at ${place(a, b)} when n can be divided by ${b}.`, counts === 1 ? `Up to ${upTo} that's only ${b} itself, so 1 mode ${gone ? "is missing" : "survives"}.` : `Up to ${upTo} those are ${Array.from({ length: counts }, (_, i) => (i + 1) * b).join(", ")}, so ${counts} modes ${gone ? "are missing" : "survive"}.`],
        sense: gone ? "This is why a string sounds different when you pluck it closer to the end. Other modes are missing." : `The string now sounds at ${num(b * f1)} Hz, the lowest mode that's left.`,
        proof: () => Array.from({ length: upTo }, (_, i) => sin(((i + 1) * PI * a) / b)).filter((y) => Math.abs(y) < 1e-9).length,
      };
    },
  },
  {
    id: "box", name: "Trapped waves of matter",
    spot: "An electron is trapped in a box or an atom. You're asked why only certain energies are possible, how big they are, or what light it gives off.",
    teach: [
      "Think of a staircase in the dark. You can stand on any step but never between two, and going from one particular step down to another is always the same drop. An electron in an atom is on a staircase like that, and the energy it loses in a drop leaves as light. That's why each kind of atom has its own colors.",
      "Where do the steps come from? They come from fitting. The electron is described by a wave, and between two walls only a whole number of half waves fits, as on a string. So λ = 2L/n.",
      "Now for the energy. The momentum is h/λ, so with twice as many half waves it's twice as big. And the energy goes as the square of the momentum. So the steps are at 1, 4, 9, 16 times the lowest energy, not 1, 2, 3.",
      "Here it is in numbers. In a box 1 nm long, about four atoms wide, the lowest energy is 0.376 eV, and the next are 1.5 and 3.4 eV. A drop from the second to the first gives the light 1.13 eV. In a box half as long everything is four times as big, because the length is squared too.",
    ],
    see: {
      demo: { plot: "well" },
      guess: "State 1 is one half wave between the two walls. Set the state to 2 and read off the energy compared with the lowest one. Now guess it for states 3 and 4 before you go there.",
      saw: "State 2 has 4 times the lowest energy, state 3 has 9 times and state 4 has 16 times. Each state fits in one more half wave, just as on a string. But the energy goes as the square of that number, so the steps get higher and higher.",
    },
    plan: [
      "How many half waves are in the box? That's n.",
      "The energy is n² times the lowest one, and the lowest is h²/(8 m L²).",
      "For the light, take the difference of the two energies. Don't subtract the n's first.",
      "The frequency of the light is this difference divided by h.",
      "Check that a smaller box gives higher steps.",
    ],
    say: {
      ask: "Why does a hydrogen atom on the Sun give off exactly the same colors as one in a laboratory?",
      points: ["The electron is a wave, trapped by the pull of the nucleus", "A trapped wave has to fit, so only certain patterns are possible", "Each pattern has its own frequency, and frequency is energy", "The pull is the same in both atoms, so the energies and their differences are the same too"],
      model: "The electron in the atom is a wave, trapped by the pull of the nucleus. Only certain patterns fit, and each one has its own frequency, which means its own energy. The pull is the same in every hydrogen atom, so the same patterns fit everywhere. Light comes from a drop from one energy to another, so the differences, and the colors with them, are the same on the Sun as they are here.",
    },
    step: "The energies in a box",
    before: { lesson: "waves-and-particles", what: "that momentum is h divided by the wavelength, and that a photon of frequency f has energy h f" },
    make: (r, level): Made | null => {
      const EV = 0.376; // h²/(8 m) for an electron, in eV for a box of 1 nm
      /** The energy of n half waves in a box of L nanometers, in eV: how strongly the wave bends at one place says how much energy of motion it has. */
      const bent = (n: number, L: number) => { const y = (x: number) => sin((n * PI * x) / (L * 1e-9)), x = (0.4 * L * 1e-9) / n; return ((-bend(y, x, 1e-4 * x) / y(x)) * (PLANCK / TAU) ** 2) / (2 * ELECTRON) / CHARGE; };
      if (level === 1) {
        const kind = r.int(0, 3);
        if (kind === 0) {
          const E = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 2]), n = r.pick([2, 3, 4, 5]), back = r.chance(0.3), ans = back ? E : n * n * E;
          return {
            question: back ? `An electron is trapped between two walls. With ${n} half waves in the box its energy is ${num(n * n * E)} eV. How many eV does it have in the lowest mode?` : `An electron is trapped between two walls. In its lowest mode its energy is ${num(E)} eV. How many eV does it have with ${n} half waves in the box?`,
            right: { value: ans, why: `The energies go as n², so it's ${back ? `${num(n * n * E)} / ${n * n}` : `${n}² × ${num(E)}`} = ${num(ans)} eV.` },
            wrong: [
              off(back ? n * E : n * E, "like-a-string", "On a string the frequencies go as 1, 2, 3. But an electron with a shorter wave also moves faster, so its energy goes as n².", back ? `${num(n * n * E)} / ${n} = ${num(n * E)}` : `${n} × ${num(E)} = ${num(n * E)}`),
              off(back ? n * n * n * n * E : E / (n * n), "upside-down", "More half waves mean a shorter wave, more momentum and more energy, not less."),
              off(back ? (n * n * E) / (n - 1) ** 2 : (n + 1) ** 2 * E, "half-way", "You counted the lowest mode as number 0, but it has one half wave, so it's number 1.", back ? `${num(n * n * E)} / ${n - 1}² = ${num((n * n * E) / (n - 1) ** 2)}` : `${n + 1}² × ${num(E)} = ${num((n + 1) ** 2 * E)}`),
            ],
            typed: { unit: "eV", hint: "How does the momentum change with n? And how does the energy change with the momentum?" },
            solution: [`With ${n} half waves in the same box the wave is ${n} times shorter than in the lowest mode, so the momentum h/λ is ${n} times as big.`, `The energy goes as the square of that, so it's ${n * n} times as big.`, back ? `So the lowest energy is ${num(n * n * E)} / ${n * n} = ${num(E)} eV.` : `${n * n} × ${num(E)} = ${num(ans)} eV.`],
            sense: "The steps get higher and higher as you go up: 1, 4, 9, 16.",
            proof: () => { const L = sqrt(EV / E), all = bent(n, L); return back ? (n * n * E * bent(1, L)) / all : all; },
          };
        }
        if (kind === 1) {
          const L = r.pick([0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 2]), n = r.int(1, 5), w = (2 * L) / n;
          return {
            question: `An electron is trapped in a box ${num(L)} nm long, with ${many(n, "half wave")} between the walls. How long is its wave, in nanometers?`,
            right: { value: w, why: `${n === 1 ? "One half wave fills" : `${n} half waves fill`} ${num(L)} nm, so a whole wave is 2 × ${num(L)}${n > 1 ? ` / ${n}` : ""} = ${num(w)} nm.` },
            wrong: [off(L / n, "loop-is-wave", "That's one half wave. A whole one is twice as long.", `${num(L)} / ${n} = ${num(L / n)}`), off((4 * L) / n, "wrong-ends", "That's the rule for one free end, but this wave has to be zero at both walls.", `4 × ${num(L)} / ${n} = ${num((4 * L) / n)}`), off(2 * L * n, "upside-down", "You multiplied, but more half waves on the same length are shorter, not longer.")],
            typed: { unit: "nm", hint: "It works just like a string that's held at both ends." },
            solution: [`The wave is zero at both walls, so a whole number of half waves has to fit. Here it's ${n} in ${num(L)} nm.`, `One half wave is ${num(L / n)} nm, so a whole wave is ${num(w)} nm.`],
            sense: "An atom is about a quarter of a nanometer across, so these waves are about the size of atoms.",
            proof: () => { const E = bent(n, L) * CHARGE; return PLANCK / sqrt(2 * ELECTRON * E) / 1e-9; },
          };
        }
        if (kind === 2) {
          const [hi, lo] = r.pick([[-1.5, -3.4], [-3.4, -13.6], [-0.85, -3.4], [-0.54, -3.4], [-1.5, -13.6], [-2, -5.1], [-1.9, -4.3], [-3.7, -10.4], [-4.8, -5.8], [-2.7, -4.9]] as const), gap = hi - lo, atom = lo === -13.6 || lo === -3.4 ? "A hydrogen atom" : r.pick(["An atom", "An atom in a lamp", "An atom in a hot gas"]);
          return {
            question: `${atom} drops from a state with an energy of ${num(hi)} eV to one with ${num(lo)} eV. How much energy does the light carry away, in eV?`,
            right: { value: gap, why: `The light carries away the difference: ${num(hi)} − (${num(lo)}) = ${num(gap)} eV.` },
            wrong: [off(-(hi + lo), "rhythm-for-trade", "You added the two, but the light carries away what's left over, which is the difference.", `${num(-hi)} + ${num(-lo)} = ${num(-(hi + lo))}`), off(-lo, "rhythm-for-trade", "That's only the energy of the lower state, but both states count."), off(-hi, "rhythm-for-trade", "That's only the energy of the upper state, but both states count."), off(-(hi + lo) / 2, "rhythm-for-trade", "Halfway between the two tells you nothing about the light. It carries away their difference.")],
            typed: { unit: "eV", hint: "How much energy does the atom have before and after? The rest has to go somewhere." },
            solution: [`It has ${num(hi)} eV before and ${num(lo)} eV after. The minus sign only tells you that the electron is bound.`, `It has lost ${num(hi)} − (${num(lo)}) = ${num(gap)} eV.`, "That energy leaves as one photon."],
            sense: gap > 1.65 && gap < 3.2 ? "That's light you can see." : gap >= 3.2 ? "That's ultraviolet light, which you can't see." : "That's infrared light, which you can't see.",
            proof: () => solve((e) => hi - e - lo, 0, 20),
          };
        }
        const [thing, right, why] = r.pick([["a guitar string and an electron in an atom", "Both are trapped waves, so only certain patterns fit", "The ends of the string and the pull of the nucleus each trap a wave."], ["the air in a flute and an electron in a box", "Both are trapped waves, so only certain patterns fit", "The ends of the flute and the walls of the box both make demands that only certain waves can meet."], ["the skin of a drum and an electron in an atom", "Both are trapped waves, so only certain patterns fit", "The rim of the drum and the pull of the nucleus each trap a wave."]] as const);
        return {
          question: `What do ${thing} have in common?`,
          right: yes(right, why),
          wrong: [
            not("Both have frequencies in the ratio 1 to 2 to 3", "like-a-string", "Only a string or an open pipe does that. What the two share is that only certain patterns fit, not which numbers come out."),
            not("Both have to make a sound when they vibrate", "like-a-string", "Sound needs air that gets pushed back and forth, and what waves in an atom isn't anything you could touch."),
            not("Both can vibrate at any frequency, if you push them the right way", "any-pattern", "You can force a string into other rhythms, but on its own it keeps only its own. And an atom gives off only its own colors."),
          ],
          solution: ["Ask the same thing about each one: what is waving, and what traps it?", why, "A trapped wave has to meet demands at its edges, and only certain patterns can do that."],
          sense: "This is the idea behind the sharp colors of atoms.",
          proof: () => { const fits = (ask: number) => [1, 1.5, 2, 2.5, 3].filter((n) => Math.abs(sin(n * PI)) < 1e-9).length < ask; return fits(5) ? "Both are trapped waves, so only certain patterns fit" : "?"; },
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const L = r.pick([0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 2]), n = r.pick([1, 1, 2, 3]), E = (n * n * EV) / (L * L);
          return {
            question: `An electron is trapped in a box ${num(L)} nm long. In a box of 1 nm its lowest energy would be 0.376 eV. What is its energy here ${n === 1 ? "in the lowest mode" : `with ${n} half waves`}, in eV?`,
            right: { value: E, why: `The energy goes as n²/L², so it's ${n > 1 ? `${n * n} × ` : ""}0.376 / ${num(L)}² = ${num(E)} eV.` },
            wrong: [
              off((n * n * EV) / L, "grows-evenly", "The length has to be squared. Half the length means half the wavelength, twice the momentum and four times the energy.", `${n > 1 ? `${n * n} × ` : ""}0.376 / ${num(L)} = ${num((n * n * EV) / L)}`),
              off(n * n * EV * L * L, "upside-down", "You multiplied by the length squared, but a smaller box has to give more energy, not less.", `${n > 1 ? `${n * n} × ` : ""}0.376 × ${num(L)}² = ${num(n * n * EV * L * L)}`),
              ...(n > 1 ? [off((n * EV) / (L * L), "like-a-string", "You counted the energies as 1, 2, 3, but they go as 1, 4, 9.", `${n} × 0.376 / ${num(L)}² = ${num((n * EV) / (L * L))}`)] : [off(EV, "stopped-early", "That's for a box of 1 nm, but this one has a different length.")]),
            ],
            typed: { unit: "eV", hint: "The lowest energy is h²/(8 m L²). What does a different length do to it?" },
            solution: [`In the lowest mode E = h²/(8 m L²), so it goes as 1 over the square of the length.`, `For ${num(L)} nm: 0.376 / ${num(L * L)} = ${num(EV / (L * L))} eV.`, n === 1 ? "That's the lowest mode, with one half wave." : `With ${n} half waves it's ${n}² = ${n * n} times that, or ${num(E)} eV.`],
            sense: L < 0.6 ? "The outer electrons of atoms have energies in this range, from about one to a few tens of electron volts." : "The bigger the box, the lower the steps. In a box you could see, they're far too small to notice.",
            proof: () => bent(n, L),
          };
        }
        if (kind === 1) {
          const E = r.pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8]), [hi, lo] = r.pick([[2, 1], [3, 1], [3, 2], [4, 1], [4, 2], [4, 3], [5, 3]] as const), gap = (hi * hi - lo * lo) * E;
          return {
            question: `The lowest energy of an electron in a box is ${num(E)} eV. The electron drops from the state with ${hi} half waves to the one with ${lo}. How much energy does the light carry away, in eV?`,
            right: { value: gap, why: `The energies are ${hi * hi} × ${num(E)} and ${lo * lo} × ${num(E)}, and the difference is ${hi * hi - lo * lo} × ${num(E)} = ${num(gap)} eV.` },
            wrong: [
              off((hi - lo) * E, "like-a-string", "That would be right if the steps were 1, 2, 3, but for an electron in a box they're 1, 4, 9.", `(${hi} − ${lo}) × ${num(E)} = ${num((hi - lo) * E)}`),
              off((hi - lo) ** 2 * E, "grows-evenly", "You took the difference first and then squared it. Square each number first, and then take the difference.", `(${hi} − ${lo})² × ${num(E)} = ${num((hi - lo) ** 2 * E)}`),
              off(hi * hi * E, "rhythm-for-trade", "That's all the energy of the upper state, but the electron still has some left in the lower one.", `${hi * hi} × ${num(E)} = ${num(hi * hi * E)}`),
            ],
            typed: { unit: "eV", hint: "First find both energies, each with its own n², and then the difference." },
            solution: [`Upper state: ${hi}² × ${num(E)} = ${num(hi * hi * E)} eV.`, `Lower state: ${lo}² × ${num(E)} = ${num(lo * lo * E)} eV.`, `The light carries away the difference, ${num(gap)} eV.`],
            sense: gap > 1.65 && gap < 3.2 ? "That's light you can see." : gap >= 3.2 ? "That's ultraviolet light." : "That's infrared light.",
            proof: () => { const L = sqrt(EV / E); return bent(hi, L) - bent(lo, L); },
          };
        }
        const gap = r.pick([1.7, 1.9, 2.1, 2.3, 2.55, 2.8, 3, 3.3, 10.2]), hf = (gap * 1.6e-19) / 6.63e-34 / 1e12, who = r.pick(["An electron in an atom", "An electron in a dye", "An electron in a tiny crystal"]);
        return {
          question: `${who} is in a mixture of two states whose energies differ by ${gap} eV, and the place where you're likely to find it shifts back and forth. How many times does it do that, in million million times a second? (1 eV is 1.6 × 10⁻¹⁹ J, h = 6.63 × 10⁻³⁴ J·s)`,
          right: { value: hf, why: `Each state has the frequency E/h, and the mixture beats at their difference: ${gap} × 1.6 × 10⁻¹⁹ / (6.63 × 10⁻³⁴) = ${num(hf * 1e12)} a second.` },
          wrong: [
            off(hf * TAU, "stopped-early", "That's with ħ in place of h, which counts radians. A whole swing is 2π radians, so divide by 2π.", `${num(gap * 1.6e-19, 4)} / (1.055 × 10⁻³⁴) = ${num(hf * TAU * 1e12)} radians a second`),
            off(hf / 2, "half-way", "You took half the difference. The mixture shifts there and back once each time one state gains a whole swing on the other."),
            off(hf * 2, "half-way", "You counted each beat twice. Going there and back once is one whole beat."),
          ],
          typed: { unit: "million million a second", hint: "Each state vibrates at E/h. What do two different frequencies do together?" },
          solution: ["Each state vibrates at its own frequency E/h.", "The mixture shifts back and forth the way two notes beat, at the difference of the two frequencies.", `The energies differ by ${gap} × 1.6 × 10⁻¹⁹ = ${num(gap * 1.6e-19, 4)} J.`, `Divide by h and you get ${num(hf * 1e12)} a second, or ${num(hf)} million million.`],
          sense: "That's exactly the frequency of the light given off in a drop between these two states.",
          proof: () => { const e1 = 7, e2 = 7 + gap, turns = (e: number, t: number) => ((e * CHARGE) / PLANCK) * t; return solve((q) => turns(e2, 1 / (q * 1e12)) - turns(e1, 1 / (q * 1e12)) - 1, hf / 5, hf * 5); },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const L = r.pick([0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2]), [hi, lo] = r.pick([[2, 1], [3, 1], [3, 2], [4, 3], [4, 2]] as const), gap = ((hi * hi - lo * lo) * EV) / (L * L), wave = 1239.8 / gap;
        if (gap < 0.9 || gap > 12) return null;
        return {
          question: `An electron is trapped in a box ${num(L)} nm long and drops from ${hi} half waves to ${lo}. (In a box of 1 nm the lowest energy is 0.376 eV. A photon of 1 eV has a wavelength of 1,240 nm, and with more energy the wavelength gets shorter.) What is the wavelength of the light, in nanometers?`,
          right: { value: wave, why: `The drop is (${hi * hi} − ${lo * lo}) × 0.376 / ${num(L)}² = ${num(gap, 4)} eV, and 1,240 / ${num(gap, 4)} = ${num(wave)} nm.` },
          wrong: [
            off(1239.8 / (((hi - lo) * EV) / (L * L)), "like-a-string", "You counted the steps as 1, 2, 3, but the energies go as 1, 4, 9.", `(${hi} − ${lo}) × 0.376 / ${num(L)}² = ${num(((hi - lo) * EV) / (L * L))} eV`),
            off(1239.8 / (((hi * hi - lo * lo) * EV) / L), "grows-evenly", "The length of the box has to be squared.", `${hi * hi - lo * lo} × 0.376 / ${num(L)} = ${num(((hi * hi - lo * lo) * EV) / L)} eV`),
            off(1239.8 * gap, "upside-down", "You multiplied, but light with more energy vibrates faster, so its wave is shorter.", `1,240 × ${num(gap, 4)} = ${num(1239.8 * gap)}`),
          ],
          typed: { unit: "nm", hint: "First find the two energies in this box, then their difference, and then the wavelength of the light." },
          solution: [`In this box the lowest energy is 0.376 / ${num(L)}² = ${num(EV / (L * L), 4)} eV.`, `One state has ${hi * hi} × this and the other ${lo * lo} × this, so the difference is ${hi * hi - lo * lo} × ${num(EV / (L * L), 4)} = ${num(gap, 4)} eV.`, `The wavelength goes as 1 over the energy: 1,240 / ${num(gap, 4)} = ${num(wave)} nm.`],
          sense: wave > 380 && wave < 750 ? `You could see this light. It's ${wave > 620 ? "red" : wave > 580 ? "orange or yellow" : wave > 490 ? "green" : wave > 440 ? "blue" : "violet"}.` : wave >= 750 ? "It's longer than the wavelength of red light, so it's infrared and you can't see it." : "It's shorter than the wavelength of violet light, so it's ultraviolet and you can't see it.",
          proof: () => { const f = ((bent(hi, L) - bent(lo, L)) * CHARGE) / PLANCK; return 2.998e8 / f / 1e-9; },
        };
      }
      if (kind === 1) {
        const k = r.pick([2, 3, 4, 1.5, 0.5]), smaller = k > 1, E = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2, 2.4]), ans = E * k * k, trap = r.pick(["A tiny crystal that acts as a box for its electrons", "A box for one electron, built from a few layers of atoms,", "A long dye molecule along which an electron can run back and forth"]), long = k === 0.5 ? "twice as long" : `only ${k === 2 ? "half" : k === 3 ? "a third" : k === 4 ? "a quarter" : "two thirds"} as long`;
        if (ans > 5 || ans < 0.2) return null;
        return {
          question: `${trap} gives off light with a photon energy of ${num(E)} eV. What is the photon energy, in eV, for the same drop in one that's ${long}? Treat both as plain boxes with firm walls.`,
          right: { value: ans, why: `All the energies in a box go as 1 over the square of its length. So this one is ${num(k * k)} times ${num(E)}, which is ${num(ans)} eV.` },
          wrong: [
            off(E * k, "grows-evenly", "The square is missing. When the length changes, the momentum changes by this factor, but the energy goes as the square of the momentum.", `${num(k)} × ${num(E)} = ${num(E * k)}`),
            off(E / (k * k), "upside-down", smaller ? "It goes the other way. In a smaller box the waves are shorter and the energies are higher." : "It goes the other way. In a bigger box the waves are longer and the energies are lower.", `${num(E)} / ${num(k * k)} = ${num(E / (k * k))}`),
          ],
          typed: { unit: "eV", hint: "How does the electron's wavelength change? Then what happens to its momentum, and to its energy?" },
          solution: [`The same number of half waves now has to fit into ${smaller ? "a shorter" : "a longer"} box, so each wave is ${smaller ? `shorter by a factor of ${num(k)}` : "twice as long"}.`, `The momentum h/λ is ${num(k)} times as big, and the energy goes as its square, so it's ${num(k * k)} times as big.`, `That's true for both states, so it's true for their difference too: ${num(k * k)} × ${num(E)} = ${num(ans)} eV.`],
          sense: "This is how people make tiny crystals of the same material glow in different colors. The smaller the crystal, the bluer the light.",
          proof: () => { const L = sqrt((3 * EV) / E); return bent(2, L / k) - bent(1, L / k); },
        };
      }
      const L = r.pick([0.5, 0.6, 0.8, 1, 1.2, 1.5]), [hi, lo] = r.pick([[2, 1], [3, 2], [3, 1], [4, 3]] as const), gap = round(((hi * hi - lo * lo) * EV) / (L * L), 3);
      if (gap < 0.3 || gap > 15) return null;
      return {
        question: `Electrons are trapped in a flat layer that acts as a box. When they drop from ${hi} half waves to ${lo}, they give off light with a photon energy of ${num(gap)} eV. How long is the box, in nanometers? (In a box of 1 nm the lowest energy is 0.376 eV.)`,
        right: { value: sqrt(((hi * hi - lo * lo) * EV) / gap), why: `The drop is ${hi * hi - lo * lo} times the lowest energy, so the lowest energy is ${num(gap / (hi * hi - lo * lo))} eV. Then L² = 0.376 / ${num(gap / (hi * hi - lo * lo))}, and L = ${num(L)} nm.` },
        wrong: [
          off(((hi * hi - lo * lo) * EV) / gap, "grows-evenly", "That's the square of the length. Take the root.", `0.376 / ${num(gap / (hi * hi - lo * lo))} = ${num(((hi * hi - lo * lo) * EV) / gap)}`),
          off(sqrt(((hi - lo) * EV) / gap), "like-a-string", "You counted the steps as 1, 2, 3, but the energies go as 1, 4, 9.", `${num(gap)} / (${hi} − ${lo}) = ${num(gap / (hi - lo))} eV`),
          off(sqrt(EV / gap), "rhythm-for-trade", "You used the energy of the light as the lowest energy, but it's the difference of two states."),
          off(sqrt(gap / ((hi * hi - lo * lo) * EV)), "upside-down", "Your fraction is upside down. More energy means a shorter box."),
        ],
        typed: { unit: "nm", hint: "How many times the lowest energy is this drop? Then compare the lowest energy with that of a 1 nm box." },
        solution: [`The drop is (${hi * hi} − ${lo * lo}) = ${hi * hi - lo * lo} times the lowest energy, so the lowest energy is ${num(gap)} / ${hi * hi - lo * lo} = ${num(gap / (hi * hi - lo * lo))} eV.`, "The lowest energy goes as 1/L², and for 1 nm it's 0.376 eV.", `So L² = 0.376 / ${num(gap / (hi * hi - lo * lo))} = ${num(((hi * hi - lo * lo) * EV) / gap)}, and L = ${num(L)} nm.`],
        sense: "You've just measured something a few atoms wide, using only the color of its light.",
        proof: () => solve((q) => bent(hi, q) - bent(lo, q) - gap, 0.05, 10),
      };
    },
  },
];

export const coach: LessonCoach = {
  lesson: "modes",
  mistakes,
  ideas,
  questions: {
    // A hump with a steep front and a long tail runs to a wall: what does the echo look like?
    "12tu321": {
      idea: "echo", level: 2,
      solution: ["The wall holds the end still, so the hump and its echo must cancel there at every moment. That means the echo is upside down.", "The steep front gets to the wall first.", "Whatever gets there first turns back first, so the steep front also leads on the way back.", "On paper the steep side has moved to the left, but left is where the echo is going."],
      sense: "Think of a train going around a turning loop. On the map it ends up pointing the other way, but the engine is still in front.",
      options: [{ mistake: "echo-unturned", work: ["a ball that bounces is still the same ball"] }, null, { mistake: "front-on-page", work: ["left and right are swapped, so the tail comes first"] }],
    },
    // A soft wall: best places swing 1.5 times as wide as the quietest. How large is r?
    b2ss0j: {
      idea: "standing", level: 2,
      solution: ["Count the wave as 1 and the echo as r.", "At the best places the two help each other, which gives 1 + r. At the quietest they work against each other, which gives 1 − r.", "So 1 + r = 1.5 × (1 − r) = 1.5 − 1.5 r.", "Collect the r on one side, and 2.5 r = 0.5, so r = 0.2."],
      sense: "Check: 1.2 / 0.8 = 1.5. If r were 0, there would be no difference between the places at all.",
      typed: [
        { value: 0.5, why: "You took 1 away from 1.5. That would be right if the quietest places swung as wide as the wave alone, but the echo takes something away there.", mistake: "one-mode-only", work: ["1.5 − 1 = 0.5"] },
        { value: 0.667, why: "That compares the quietest places with the best ones, but both of those are a mix of wave and echo.", mistake: "upside-down", work: ["1 / 1.5 = 0.667"] },
        { value: 0.04, why: "That's the fraction of the energy that comes back. The question asks for the size.", mistake: "size-for-energy", work: ["0.2² = 0.04"] },
        { value: 0.333, why: "You divided the difference by the best places alone. You have to divide it by the sum of the two.", mistake: "upside-down", work: ["0.5 / 1.5 = 0.333"] },
      ],
    },
    // Why can't a string vibrate steadily with two and a half loops?
    v9sudw: {
      idea: "fitting", level: 1,
      solution: ["Begin at one held end, which is a node.", "There's a node after one loop, and another after two.", "Half a loop farther on, the wave swings the most. But that's where the string's other end is held.", "The end can't swing and be held at the same time, so this pattern doesn't fit."],
      sense: "It would fit with a free end, because 2½ loops are 5 quarter waves.",
      options: [null, { mistake: "any-pattern", work: ["if you shook it hard enough it would swing that way, until it broke"] }, { mistake: "any-pattern", work: ["any number of loops should be possible"] }],
    },
    // Waves at 264 m/s on a string of 0.6 m: the lowest mode.
    xjwxl2: {
      idea: "fitting", level: 1,
      solution: ["In the lowest mode there's one loop from end to end.", "A loop is half a wave, so the wave is 2 × 0.6 = 1.2 m long.", "In each second 264 m of wave go by, and each wave takes up 1.2 m.", "264 / 1.2 = 220 vibrations a second."],
      sense: "A hump needs 1.2 / 264 = 0.0045 s to run to one end and back, and that's one vibration.",
      typed: [
        { value: 440, why: "You took the length of the string for the whole wave, but one loop is only half a wave.", mistake: "loop-is-wave", work: ["264 / 0.6 = 440"] },
        { value: 110, why: "That's the rule for something with one free end. Here both ends are held.", mistake: "wrong-ends", work: ["264 / (4 × 0.6) = 110"] },
        { value: 158.4, why: "You multiplied, but a longer string has to give a lower note, so the length belongs on the bottom.", mistake: "upside-down", work: ["264 × 0.6 = 158"] },
        { value: 316.8, why: "You multiplied by the wavelength. Divide by it instead: how many waves of 1.2 m are there in 264 m?", mistake: "upside-down", work: ["264 × 1.2 = 317"] },
      ],
    },
    // The lowest mode is 110 Hz: what is the fourth?
    rxjxkp: {
      idea: "fitting", level: 1,
      solution: ["The fourth mode has four loops on the same string.", "So its wave is four times shorter than in the lowest mode.", "All waves on the string move at the same speed, so the shorter wave goes by four times as often.", "4 × 110 = 440 Hz."],
      sense: "Going 110, 220, 440 doubles the frequency twice, so the note is two octaves up.",
      typed: [
        { value: 770, why: "That's the fourth in the row 1, 3, 5, 7. Only something with one free end has that row.", mistake: "wrong-ends", work: ["7 × 110 = 770"] },
        { value: 1760, why: "You squared the 4. That's right for an electron in a box, but on a string all the waves move at the same speed.", mistake: "grows-evenly", work: ["4² × 110 = 1,760"] },
        { value: 550, why: "You counted the lowest mode as number 0, but it's number 1.", mistake: "half-way", work: ["5 × 110 = 550"] },
        { value: 880, why: "You doubled at each step, 110, 220, 440, 880. But the modes go up by the same amount each time.", mistake: "grows-evenly", work: ["110 × 2 × 2 × 2 = 880"] },
      ],
    },
    // A pipe closed at one end, lowest mode 170 Hz: what is the next one?
    wcna4u: {
      idea: "quarter-waves", level: 1,
      solution: ["There's a node at the closed end, and at the open end the air swings the most.", "So the pipe holds an odd number of quarter waves: 1, 3, 5.", "The lowest mode holds 1, and the next one holds 3.", "That makes the wave three times shorter, so the frequency is 3 × 170 = 510 Hz."],
      sense: "At 340 Hz two quarter waves would fit, and that would put a node at the open end.",
      typed: [
        { value: 340, why: "You doubled it, as for a string held at both ends. But when only one end is open, the even multiples are missing.", mistake: "wrong-ends", work: ["2 × 170 = 340"] },
        { value: 680, why: "That's four times the lowest, and even multiples don't fit in a pipe with one closed end.", mistake: "wrong-ends", work: ["4 × 170 = 680"] },
        { value: 850, why: "That's the one after the next, with five quarter waves.", mistake: "half-way", work: ["5 × 170 = 850"] },
      ],
    },
    // Pluck a string, touch it lightly at its exact middle: which modes are left?
    "1kcwx25": {
      idea: "mixture", level: 2,
      solution: ["The pluck starts many modes at once.", "Your finger takes energy only from the ones that move at the middle: the first, the third, the fifth and all the other odd ones.", "The even ones have a node right there, so they don't feel your finger.", "So the second, the fourth and the other even ones keep going."],
      sense: "The lowest one left has twice the frequency, so you hear the note jump up an octave.",
      options: [{ mistake: "one-mode-only", work: ["a touch stops the string, so nothing is left"] }, { mistake: "one-mode-only", work: ["the first mode is the strongest, so it survives"] }, null],
    },
    // A square drum with 200 Hz: where is the mode 2 by 1?
    "1y6738o": {
      idea: "drum", level: 2,
      solution: ["For a square drum the frequency goes as √(m² + n²).", "The lowest mode is 1 by 1: √(1 + 1) = √2 = 1.414.", "The 2 by 1 mode gives √(4 + 1) = √5 = 2.236.", "200 × 2.236 / 1.414 = 316 Hz."],
      sense: "It's more than 200 but less than 400, because only one of the two directions was doubled.",
      typed: [
        { value: 400, why: "You doubled it because one number was doubled, but the other direction stayed the same.", mistake: "like-a-string", work: ["2 × 200 = 400"] },
        { value: 600, why: "You added the numbers and took 2 + 1 = 3 times the lowest. But the two directions combine as squares under a root.", mistake: "added-directions", work: ["200 × (2 + 1) = 600"] },
        { value: 447, why: "The lowest mode is 1 by 1, so it has a √2 of its own. Divide by that.", mistake: "stopped-early", work: ["200 × √5 = 447"] },
        { value: 500, why: "The root is missing. Comparing 5 with 2 compares the squares.", mistake: "grows-evenly", work: ["200 × 5 / 2 = 500"] },
      ],
    },
    // Two linked pendulums with 0.50 and 0.54 swings a second: when is all of the motion back?
    "13oahzc": {
      idea: "linked", level: 1,
      solution: ["Starting only one pendulum starts both modes in equal amounts.", "Each second the faster mode gains 0.54 − 0.50 = 0.04 swings.", "Everything is back as it was when it has gained one whole swing.", "That takes 1 / 0.04 = 25 seconds."],
      sense: "In 25 s one mode makes 12.5 swings and the other makes 13.5, which is exactly one more.",
      typed: [
        { value: 12.5, why: "By then the other pendulum has all of the motion. It takes just as long again to come back.", mistake: "half-way", work: ["0.5 / 0.04 = 12.5 s"] },
        { value: 2, why: "That's the time of a single swing. The exchange depends on the difference between the two frequencies.", mistake: "rhythm-for-trade", work: ["1 / 0.50 = 2 s"] },
        { value: 0.04, why: "That's how many swings one mode gains in a second. Now ask how long it takes to gain a whole one.", mistake: "stopped-early", work: ["0.54 − 0.50 = 0.04"] },
        { value: 50, why: "You counted two whole swings gained, but after one the first pendulum already has it all back.", mistake: "half-way", work: ["2 / 0.04 = 50 s"] },
      ],
    },
    // Three equal carts in a row, joined by springs: how many modes?
    "9wkl9v": {
      idea: "mixture", level: 1,
      solution: ["Each cart can move separately along the track, so there are three separate ways to move.", "To start them you choose three positions, and three patterns are just enough to match any choice.", "That's why there are three modes.", "Every other motion is a mixture of these three."],
      sense: "Two pendulums have two modes, and 50 beads have 50. The number of modes matches the number of things that can move.",
      options: [{ mistake: "one-mode-only", work: ["identical carts move identically"] }, null, { mistake: "endless-modes", work: ["there are endless ways to start, so there are endless modes"] }],
    },
    // What do a guitar string and an electron in an atom have in common?
    "1rjtejs": {
      idea: "box", level: 1,
      solution: ["The string is held at its ends, and the electron is held by the pull of the nucleus. So both waves are trapped.", "A trapped wave has to fit, and only certain patterns do.", "Each pattern has its own frequency, and for the electron frequency is energy, E = h f.", "So an atom has only certain energies, just as a string has only certain notes."],
      sense: "The numbers differ, 1, 2, 3 for a string and 1, 4, 9 for an electron in a box, but the idea is the same.",
      options: [{ mistake: "like-a-string", work: ["what's true for the string is true for the atom"] }, null, { mistake: "like-a-string", work: ["all trapped waves go as 1, 2, 3"] }],
    },
  },
};
