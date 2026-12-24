/** Modes: what the coach knows about the lesson. See README.md in the folder above. */
import { moving, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, CHARGE, ELECTRON, G_EARTH, many, num, PLANCK, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "loop-is-wave", habit: "names", name: "Took a loop for a whole wave",
    thinking: "One loop looks like a complete thing: it begins at a still point, swells and ends at a still point. So it is natural to count it as one wave.",
    why: [
      "Draw a wave on paper: up, down, and back to the line. A whole wave has a hill and a valley. One loop is only the hill. A moment later it is the valley, but never both at once.",
      "Check it with time. In one full swing a wave runs one wavelength. On a string in its lowest mode a hump runs to one end and back again in one full swing, which is twice the length of the string. So the wave is twice as long as the string.",
    ],
    fix: "Count half waves. From still point to still point is λ/2, and the length of the string is a whole number of those.",
    always: "One loop is half a wave.",
  },
  {
    id: "wrong-ends", habit: "limits", name: "Used the rule for other ends",
    thinking: "You used a rule that is right, but it was made for a thing with other ends. The formulas for a string held at both ends and for a pipe with one open end look almost alike.",
    why: [
      "At a held end the wave must be still. At a free end it swings the most. So with two held ends the string holds whole loops: 1, 2, 3 of them. With one end free the last loop is cut in half: ½, 1½, 2½.",
      "You can hear it. Blow across an open drinking straw, then close the far end with a finger. The note drops by about half, though the straw is as long as before.",
    ],
    fix: "Look at both ends before you choose a formula. Two alike: half waves, f = n c/(2L). One held and one free: quarter waves, f = n c/(4L) with odd n only.",
    always: "First ask what each end does. Then choose the rule.",
  },
  {
    id: "echo-unturned", habit: "direction", name: "Turned the echo the wrong way",
    thinking: "A ball that bounces off a wall is the same ball afterward, so a hump should come back as the same hump. Or you know that something is turned over, and gave this to the wrong kind of end.",
    why: [
      "Ask only one thing: what may the end do? If it is tied, the hump that comes in and the echo that goes out must cancel there at every moment. For that the echo has to be the opposite: upside down.",
      "If it is free, nothing pulls against it. There hump and echo help each other, and the end jumps twice as high as the hump. So here the echo stays the right way up. You can try both with a rope, once tied to a door handle and once hanging down loose.",
    ],
    fix: "Held end: the two must cancel, so the echo is upside down. Free end: the two add, so it is right side up.",
    always: "Held end turns it over. Free end does not.",
  },
  {
    id: "front-on-page", habit: "viewpoint", name: "Read the front off the page",
    thinking: "On paper the echo is the hump with left and right exchanged. From there it is a short step to say that the back has become the front.",
    why: [
      "Think of a train that enters a turning loop. On the map it comes in pointing right and goes out pointing left. Still the engine is in front all the time.",
      "The steep front of a hump gets to the wall first, so it is also the first to turn back. Whatever comes first leaves first. On the page the steep side has moved from the right to the left, and to the left is just where the echo is going.",
    ],
    fix: "Do not look at left and right. Ask which part got to the wall first. It leads on the way back too.",
    always: "What arrives first leaves first.",
  },
  {
    id: "any-pattern", habit: "limits", name: "Thought any pattern would do",
    thinking: "You can shake a rope in any rhythm that you like, and it does move. So it seems that every rhythm and every number of loops should be possible.",
    why: [
      "Shake a rope that a friend holds at the other end. At most rhythms you get a restless jumble, and your hand does hard work. At a few rhythms it suddenly swings wide and calm with hardly any effort. Those are the modes, and in between there is nothing that stays by itself.",
      "Two and a half loops would need the far end to swing the most just there. But the end is held.",
    ],
    fix: "Ask what the ends demand, and count whether this wave can meet both demands at once.",
    always: "A mode has to fit at both ends.",
  },
  {
    id: "like-a-string", habit: "picture", name: "Made it behave like the simplest case",
    thinking: "The simplest case is the one that you know best: the string with its 1, 2, 3, the square drum, or two pendulums that are just alike. So it seems natural that a drum, a chain, an electron or an unequal pair does the same.",
    why: [
      "On a drum the wave has to fit in two directions at once. If you double only one of the two numbers, the wave gets shorter in one direction only. So the frequency rises, but it does not double.",
      "For an electron in a box a wave of half the length also runs twice as fast. So its frequency is four times as high, and the energies go as 1, 4, 9. What all these things share is only that certain patterns fit.",
    ],
    fix: "Keep the idea, a trapped wave must fit. But work out the frequencies anew, from the shape and from how fast each wave runs.",
    always: "Only the fitting is common to all. The numbers 1, 2, 3 belong to strings.",
  },
  {
    id: "added-directions", habit: "adding", name: "Added the directions plainly",
    thinking: "There is a part along one side and a part along the other, so you added them, as you would add two lengths of road. Or you worked with one of them alone.",
    why: [
      "The wave crosses the drum at a slant. Its parts along the two sides stand at a right angle, like the sides of a table. The way straight across a table of 3 by 4 feet is 5 feet, not 7.",
      "Try the smallest case. A square drum in its lowest mode has equal parts, 1 and 1. Together they make √2 = 1.41, not 2.",
    ],
    fix: "Divide each number by its side, square both, add, and take the root.",
    always: "Square, add, root. Never add the two directions plainly.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Scaled it by the wrong factor",
    thinking: "You knew that the one thing changes with the other, and that is right. But by how much? Twice as much of this for twice as much of that is what everybody tries first. The rule may have a square, a root or a curve in it, or none where one was put in.",
    why: [
      "Pull a guitar string twice as tight, and the note does not double. The pull makes it speed up twice as quickly, and speeding up twice as quickly saves only a factor √2 in time. For twice the frequency you need four times the pull.",
      "For an electron in a box it is the other way. Half the wavelength means twice the momentum, and the energy goes with the square of the momentum. So mode 2 has four times the energy.",
    ],
    fix: "Before you scale anything, look at the power: c² goes with the pull, and E goes with n².",
    always: "Find the square or the root before you double anything.",
  },
  {
    id: "half-way", habit: "part", name: "Counted a piece too few or too many",
    thinking: "You were on the right way, but a piece of it is missing or was counted twice. A trip to the wall is not yet the trip back, handing over is not yet having it back, and the lowest mode is number 1 and not number 0.",
    why: [
      "Follow it like a film. A hump starts, reaches the wall, and is back where it began only after the same way once more. Two pendulums: first one swings, then the other, and only then the first again.",
      "Counting is no different. Hold up one hand. It has 5 fingers, but only 4 gaps between them. If you want the gaps and count the fingers, you are off by one, though you counted well.",
    ],
    fix: "Name the beginning and the end of what is asked, and count each piece of the way between them.",
    always: "Say from where to where. Then count every piece once.",
  },
  {
    id: "rhythm-for-trade", habit: "names", name: "Missed that the difference counts",
    thinking: "Two rhythms or two energies belong to the question. It is natural to use them as they are, to add them or to take their middle. But here only the difference between the two does something.",
    why: [
      "Watch two linked pendulums. A single swing takes perhaps one second. But the handing over takes a dozen swings or more, and you have to be patient to see it. What decides is only how much one mode gains on the other. If both had the same rhythm, nothing would ever be handed over.",
      "An atom is no different. It drops from one energy to another, and the light gets what is left over. When you jump down a step, it does not matter how high the house stands above the sea.",
    ],
    fix: "Take the difference. For linked pendulums, 1 / difference is the time until all is as it was. For an atom the difference is the energy of the light.",
    always: "Two rhythms or two energies: look at their difference.",
  },
  {
    id: "one-mode-only", habit: "part", name: "Saw only one of several",
    thinking: "Several things are there at the same time, and one of them catches the eye: the wave but not its echo, the lowest mode but not the others, or the string that swings but not its still points. So you worked with that one as if it were alone.",
    why: [
      "Stretch a string with three equal beads on it. They can all swing the same way. The middle one can also rest while the outer two swing against each other. And the outer two can go one way while the middle one goes the other way. Those are three motions with three rhythms, and a pluck usually starts all of them.",
      "At a wall it is the same with a wave and its echo. If only the wave were there, the end of the rope would have to move. But it is tied.",
    ],
    fix: "List everything that goes on at once: the wave and its echo, and each of the modes with its still points. Then ask which of them the question is about.",
    always: "Several motions at once: name them all before you calculate.",
  },
  {
    id: "endless-modes", habit: "names", name: "Took mixtures for modes",
    thinking: "There is no end of ways in which such a thing can be started and move, and that is true. So it seems that there should be more modes than things that can move, or even no end of them.",
    why: [
      "It is like colors on a screen. A screen shows millions of colors, but it has only three kinds of light, and every color is a mixture of these.",
      "A mode is a motion in which everything swings at one and the same rhythm. Two pendulums have just two of those. Pull one to 3 and the other to 1: that is 2 parts of the one mode and 1 part of the other. Any other start is another mixture of the same two.",
    ],
    fix: "Ask: do all parts keep one rhythm? If not, it is a mixture. Count the modes by counting what can move.",
    always: "Endless mixtures, but only a few modes.",
  },
  {
    id: "link-once", habit: "part", name: "Counted the link wrongly",
    thinking: "The link pulls with s times its stretch. It is easy to miss how large the stretch is just then, for it can be zero or twice as much as you thought. And it is easy to miss which way the link pulls.",
    why: [
      "Stand opposite a friend and hold a rubber band between you. If you alone step back by one step, it gets one step longer. If both of you step back, it gets two steps longer. In the mode with opposite swings each pendulum feels the double stretch, and that gives 2s.",
      "If both of you step to the same side, the band does not get longer at all. So in the mode together the link adds nothing. And when it is stretched, it pulls each of you toward the other, never away.",
    ],
    fix: "Picture where the two are and ask how much longer the link is than at rest. Both moved by 1 the same way: 0. Opposite ways: 2. It always works to bring the two closer together.",
    always: "Together the link does nothing. Opposite it counts twice.",
  },
  {
    id: "size-for-energy", habit: "scaling", name: "Mixed up size and energy",
    thinking: "How wide a wave swings and how much energy it carries go up and down together. So the one is easily taken for the other.",
    why: [
      "Swing a rope twice as wide in the same rhythm. Your hand goes twice as far, and it has to pull twice as hard. That is four times the work.",
      "So an echo of half the size brings back only a quarter of the energy. Three quarters have stayed in the wall, not one half.",
    ],
    fix: "Ask whether the question is about the size of the wave or about its energy. Energy is the square of the size.",
    always: "Half the size is a quarter of the energy.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "The number that you found is right and you need it. But it stands in the middle of the way. After several steps it feels as if the end had to be there.",
    why: [
      "In these problems a chain of quantities hangs together: tension, speed of the wave, wavelength, frequency. The speed of a wave on a guitar string is some 260 m/s, and its note is some 220 vibrations a second. The numbers can look alike, but only the last one is the note.",
      "The unit tells you where you are. Meters per second is a speed, meters is a wavelength, and only vibrations per second is a frequency.",
    ],
    fix: "Write the unit beside each result, and compare it with the unit in the question.",
    always: "Say the unit of your number, then read the question again.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put a number in the wrong place",
    thinking: "The right numbers were there, but one of them stands in the wrong place: above the line where it belongs below, or beside the wrong partner. With letters such as L, n and c this happens fast.",
    why: [
      "Ask your ears. A long string gives a low note, so the length must stand below the line in the formula for the frequency. A tighter string gives a higher note, so the pull stands above.",
      "Units say the same. Meters per second divided by meters is 1 per second, a frequency. Multiplied, it is nothing that you could hear.",
    ],
    fix: "Before you calculate, say in words what belongs to what, and which way it goes: longer gives lower, tighter gives higher, heavier gives lower.",
    always: "Longer is lower, tighter is higher. Check your fraction against that.",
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
    spot: "A hump or a wave runs to an end that is held or free. You are asked what comes back, when, where, or how far the end moves.",
    teach: [
      "Imagine two people walking toward each other on a narrow bridge. One carries a hill, 3 cm high. The other carries a hole, 3 cm deep. They pass exactly in the middle, and at that point the ground never moves, for the hill always fills the hole. If someone nails down that middle point, nothing changes. It did not want to move anyway.",
      "So a rope that is nailed to a wall behaves as if a hole came out of the wall to meet your hill. The hill goes into the wall and is lost to us. The hole comes out and runs away down the rope. That is the echo: upside down.",
      "At a free end nothing may pull. A pull would mean a slope there. So the rope must be level, and it is level if two equal hills meet. Then the echo is a hill again. While both are there they add, and the end jumps twice as high as the hill you sent.",
      "In both cases, whatever gets to the end first leaves first. The steep front stays in front.",
    ],
    see: {
      demo: { plot: "bounce" },
      guess: "The top of the hump starts at −5, and the wall is at 0. The wave moves by 1 in each unit of time, so without the wall the top would be at 0 at time 5. Guess how high the real string is then, and what it looks like at time 8.",
      saw: "At time 5 the highest place is only about 0.65, for the steep front has already turned back and takes away from the rest. At 5.25 just a third of the height is left. The string is not at rest then, it is moving fast. At time 8 the echo is on its way back, with its top at −3, upside down and with the steep side in front.",
    },
    plan: [
      "Is the end held or free?",
      "Held: the echo is upside down, so that the end can stay still. Free: it is right side up, and the end moves twice as far.",
      "Count the way: to the end, and then back.",
      "What gets there first leaves first.",
      "If hump and echo overlap, add the two heights with their signs.",
    ],
    say: {
      ask: "A hump that is as steep in front as behind runs to a held end. At one moment it and its echo cancel, and the rope is quite flat. A friend says: \"Now the wave is gone.\" What do you answer?",
      points: ["Flat does not mean at rest", "Just then the rope moves fastest", "The energy is all in the motion", "A moment later the echo appears upside down"],
      model: "It only looks as if it were gone. At that moment the rope is flat, but it is not at rest. It is rushing through the flat position, and all the energy is in that motion. A moment later the echo comes out on the other side, upside down. It is like a pendulum at its lowest point: not pulled aside at all, but moving fastest.",
    },
    step: "What a wall does",
    before: { lesson: "sound", what: "why any shape can run along, and why waves pass through each other and add" },
    make: (r, level): Made | null => {
      const [line, tied, loose] = r.pick([["a rope", "tied to a post", "tied to a light ring that slides on a pole"], ["a long spring", "clamped in a vise", "held only by a thin thread, so that it can swing sideways"], ["a clothesline", "tied to a hook in the wall", "tied to a light ring that slides on a pole"], ["a rubber hose", "fixed to a tap", "hanging loose at the end of a thin thread"]] as const);
      if (level === 1) {
        const kind = r.int(0, 2), c = r.pick([2, 3, 4, 5, 6, 8, 10]), d = r.pick([1, 1.5, 2, 3, 4, 5, 6, 8, 9, 10, 12]);
        if (kind === 0) {
          const T = (2 * d) / c;
          return {
            question: `A hump runs along ${line} at ${c} m/s. It passes a mark that is ${num(d)} m from the end. How many seconds later does its echo pass the same mark?`,
            right: { value: T, why: `It runs ${num(d)} m to the end and ${num(d)} m back: ${num(2 * d)} / ${c} = ${num(T)} s.` },
            wrong: [off(d / c, "half-way", "Then the hump has just reached the end. It still has to come back.", `${num(d)} / ${c} = ${num(d / c)} s`), off(c / (2 * d), "upside-down", "You divided the speed by the way. A longer way must take longer.", `${c} / ${num(2 * d)} = ${num(c / (2 * d))}`), off(2 * d * c, "upside-down", "You multiplied. A faster hump must be back sooner.", `${num(2 * d)} × ${c} = ${num(2 * d * c)}`), off(2 * d, "stopped-early", "That is the length of the way in meters. Divide it by the speed.")],
            typed: { unit: "s", hint: "How long is the whole way, there and back?" },
            solution: [`From the mark to the end and back it is 2 × ${num(d)} = ${num(2 * d)} m.`, `At ${c} m/s that takes ${num(2 * d)} / ${c} = ${num(T)} s. Whether the end is held or free makes no difference to the time.`],
            sense: "The hump does not wait at the end. It turns back at once.",
            proof: () => { const n = 20, far = 8, at = n - far; for (let t = 1; t < 60; t++) if (Math.abs(beads(spike(n + 1, at), [true, true], t)[at]) > 0.9) return (t * (d / far)) / c; return 0; },
          };
        }
        const down = r.chance(0.5), held = r.chance(0.55), h = r.pick([2, 3, 4, 5, 6, 8]);
        if (kind === 1) {
          const back = held !== down ? "hangs down" : "stands up";
          return {
            question: `You send ${down ? "a dip, a hump that hangs down," : "a hump that stands up"} along ${line}. The far end is ${held ? tied : loose}. What comes back?`,
            right: yes(`${capital(down === held ? "a hump" : "a dip")} that ${back}`, held ? "The end cannot move, so the echo must cancel what comes in. It is turned over." : "The end can move and nothing pulls at it. The echo is the same way up as what came in."),
            wrong: [
              not(`${capital(down === held ? "a dip" : "a hump")} that ${back === "hangs down" ? "stands up" : "hangs down"}`, "echo-unturned", held ? "Then wave and echo would add at the end, and the end would have to swing twice as far. But it is held." : "Then wave and echo would cancel at the end, and it would stay still. But nothing holds it."),
              not("Nothing, since the end stops the wave", "half-way", held ? "The end stays still, but its energy cannot vanish there. Whatever holds the end pulls on it, and that pull sends off the echo." : "There is nothing at a free end that could swallow the energy. It runs back."),
            ],
            solution: held ? ["The end is held, so its height must be zero at every moment.", "The wave alone would move it. So there must be a second wave that cancels it there.", `That is the echo, and it is the opposite of what came in: ${down ? "a hump that stands up" : "a dip that hangs down"}.`] : ["The end is free, so nothing pulls on it. For that the line must be level there.", "It is level when two equal shapes meet, each the mirror image of the other.", `So the echo is the same way up as what came in: ${down ? "a dip" : "a hump"} again.`],
            sense: "Only one question decides it: may the end move?",
            proof: () => { const out = beads(spike(30, 20, down ? -1 : 1), [true, held], 18), biggest = out.reduce((a, b) => (Math.abs(b) > Math.abs(a) ? b : a)); return biggest > 0 ? "A hump that stands up" : "A dip that hangs down"; },
          };
        }
        return {
          question: `${down ? "A dip" : "A hump"} ${h} cm ${down ? "deep" : "high"} runs along ${line} whose far end is ${loose}. How far from its rest position, in centimeters, does the very end move at most?`,
          right: { value: 2 * h, why: `At a free end the wave and its echo are equal and add: ${h} + ${h} = ${2 * h} cm.` },
          wrong: [off(h, "one-mode-only", "That would be the wave alone. At the end its echo is there at the same time and helps.", `${h} cm`), off(h * h, "size-for-energy", "Nothing is squared here. Heights add, and only energies go with the square.", `${h}² = ${h * h}`), off(h / 2, "upside-down", "You halved. Nothing holds the end, so it swings farther than the rest and not less.", `${h} / 2 = ${num(h / 2)}`)],
          typed: { unit: "cm", hint: "Which two waves are at the end at the same moment? Do they help each other or cancel?" },
          solution: ["At a free end the echo is the same way up as the wave.", `When the ${down ? "deepest point" : "top"} arrives at the end, the same point of the echo is just leaving. Both are there at once.`, `They add: ${h} + ${h} = ${2 * h} cm.`],
          sense: "This is why the tip of a whip or of a loose rope jumps so far.",
          proof: () => { let most = 0; for (let t = 0; t < 30; t++) most = Math.max(most, Math.abs(beads(spike(30, 20, h), [true, false], t)[29])); return most; },
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2), held = r.chance(0.6), h = r.pick([2, 3, 4, 5, 6]), down = r.chance(0.4);
        if (kind === 0) {
          const c = r.pick([2, 3, 4, 5]), d = r.int(2, 12), t = r.pick([1, 2, 3, 4, 5]), way = c * t, past = way - d;
          if (past <= 0 || past > 14 || past === d || past * 2 === way) return null;
          const upNow = down === held, where = (x: number, up: boolean) => `${x} m from the end, and it ${up ? "stands up" : "hangs down"}`;
          return {
            question: `${capital(an(down ? "dip" : "hump"))} ${h} cm ${down ? "deep" : "high"} is ${d} m from the end of ${line} and runs toward it at ${c} m/s. The end is ${held ? tied : loose}. Where is the echo ${many(t, "second")} later, and which way up?`,
            right: yes(where(past, upNow), `In ${t} s it goes ${way} m: ${d} m to the end and ${past} m back. The end is ${held ? "held, so it is turned over" : "free, so it keeps its way up"}.`),
            wrong: [
              not(where(past, !upNow), "echo-unturned", held ? "The place is right. But at a held end wave and echo must cancel, so the echo is turned over." : "The place is right. But nothing holds this end, so the echo is not turned over."),
              not(where(way, upNow), "half-way", `The whole way is ${way} m. But the first ${d} m of it led to the end.`, `${c} × ${t} = ${way}`),
              not(where(way, !upNow), "half-way", `The first ${d} m of the way led to the end. And look at the end once more: is it held or free?`, `${c} × ${t} = ${way}`),
            ],
            solution: [`In ${many(t, "second")} the ${down ? "dip" : "hump"} runs ${c} × ${t} = ${way} m.`, `The first ${d} m bring it to the end. The other ${way} − ${d} = ${past} m lead back.`, held ? "The end is held, so wave and echo must cancel there. The echo is turned over." : "The end is free, so wave and echo help each other there. The echo keeps its way up.", `So it is ${where(past, upNow)}.`],
            sense: "Its height is still the same, as long as nothing swallows the energy.",
            proof: () => { const n = 24, out = beads(spike(n + 1, n - d, down ? -1 : 1), [true, held], way), at = out.findIndex((y) => Math.abs(y) > 0.9); return where(n - at, out[at] > 0); },
          };
        }
        if (kind === 1) {
          const front = r.chance(0.5), shape = front ? "a steep front and a long, gentle tail" : "a long, gentle front and a steep back", first = front ? "steep side" : "gentle side", second = front ? "gentle side" : "steep side";
          return {
            question: `${capital(an("hump"))} with ${shape} runs along ${line}. The end is ${held ? tied : loose}. What does the echo look like as it runs back?`,
            right: yes(`${held ? "Turned over" : "The same way up"}, with the ${first} leading`, `${held ? "A held end turns it over" : "A free end does not turn it over"}. And the ${first} got there first, so it leaves first.`),
            wrong: [
              not(`${held ? "Turned over" : "The same way up"}, with the ${second} leading`, "front-on-page", `The ${first} reaches the end first and so it also turns back first. On the page it is now on the other side, and that is where the echo is going.`),
              not(`${held ? "The same way up" : "Turned over"}, with the ${first} leading`, "echo-unturned", held ? "Then the held end would have to move twice as far as the hump is high." : "Then wave and echo would cancel at the end. But a free end is not held still."),
              not(`${held ? "The same way up" : "Turned over"}, with the ${second} leading`, "echo-unturned", "Take the two questions one by one. May the end move? And which side got there first?"),
            ],
            solution: [held ? "The end is held. Wave and echo must cancel there, so the echo is turned over." : "The end is free. Wave and echo must add there, so the echo keeps its way up.", `The ${first} is in front, so it reaches the end first.`, "What turns back first also runs ahead on the way back.", `So the ${first} still leads.`],
            sense: "Think of a train that turns in a loop: the engine stays in front.",
            proof: () => {
              const n = 40, start = Array.from({ length: n }, (_, i) => (front ? { 24: 1, 25: 2, 26: 3, 27: 4 } : { 24: 4, 25: 3, 26: 2, 27: 1 } as Record<number, number>)[i as 24] ?? 0), out = beads(start, [true, held], 30), on = out.flatMap((y, i) => (Math.abs(y) > 0.5 ? [i] : [])), steep = Math.abs(out[on[0]]) > Math.abs(out[on[on.length - 1]]);
              return `${out[on[0]] < 0 ? "Turned over" : "The same way up"}, with the ${steep ? "steep side" : "gentle side"} leading`;
            },
          };
        }
        const p = r.int(2, 9), v = r.pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]), free = r.chance(0.35), g = free ? v : -v;
        return {
          question: `A wave F(x − c t) runs along ${line} toward an end at x = 0, ${free ? "which is free to move" : "which is held still"}. At the place −${p} on its drawing the shape F has the height ${num(v)}. The echo is G(x + c t). Which height has G, and at which place on its drawing?`,
          right: yes(`${num(g)}, at the place ${p}`, free ? "At a free end the rule is G(s) = F(−s): the place turns around, the height stays." : "At a held end the rule is G(s) = −F(−s): both the place and the height turn around."),
          wrong: [
            not(`${num(-g)}, at the place ${p}`, "echo-unturned", free ? "The minus sign in front belongs to a held end. Here nothing holds the end." : "The height has to turn its sign as well, or the end would move."),
            not(`${num(g)}, at the place −${p}`, "front-on-page", "The height is right. But the echo has left and right exchanged, so −s stands where s was."),
            not(`${num(-g)}, at the place −${p}`, "echo-unturned", free ? "Both are turned the wrong way. Ask what the end must do, and then read the rule with numbers." : "That is F itself. Alone it would lift the end, and the end is held."),
          ],
          solution: free ? ["At a free end the line must be level, and it is level when a shape meets its own mirror image.", "The mirror image has −s in place of s: G(s) = F(−s).", `So G has at ${p} the height that F has at −${p}: ${num(v)}.`] : ["At the end x = 0 the two must cancel at every moment: F(−c t) + G(c t) = 0.", "So G(s) = −F(−s), whatever s is.", `Put in s = ${p}: G(${p}) = −F(−${p}) = ${v < 0 ? `−(${num(v)}) = ` : ""}${num(g)}.`],
          sense: `Check at the end: when c t = ${p}, F brings ${num(v)} and G brings ${num(g)}. ${free ? "They help each other." : "Together zero."}`,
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
          question: `${capital(line)} ends at x = 0, where it is ${held ? "held still" : "free to move"}. Toward this end runs a hump with the shape of a tent, ${tall} cm high. Its top starts at x = −${top}, and on both sides it falls evenly to zero within ${half} m. It moves 1 m in each second. How high is the line at x = −${x} after ${many(t, "second")}, in centimeters? (Below its rest position counts as minus.)`,
          right: { value: ans, why: `The hump alone gives ${num(one)} cm there, and its echo ${held ? "−" : "+"}${num(two)} cm. Together ${num(ans)}.` },
          wrong: [
            off(held ? one + two : one - two, "echo-unturned", held ? "You added the echo right side up. At a held end it is turned over." : "You turned the echo over. At a free end it keeps its way up.", `${num(one)} ${held ? "+" : "−"} ${num(two)} = ${num(held ? one + two : one - two)}`),
            off(one, "one-mode-only", "That is the hump that is still coming in. A part of it has already turned back and is there too."),
            off(held ? -two : two, "one-mode-only", "That is the echo alone. The end of the hump that comes in is still there."),
          ],
          typed: { unit: "cm", hint: "Two waves are at this place: the hump that comes in, and its mirror image that comes out of the end. How high is each of them there?" },
          solution: [
            `After ${many(t, "second")} the top of the hump is at −${top} + ${t} = ${num(t - top)}${t > top ? ", so beyond the end" : t === top ? ", just at the end" : ""}. The place −${x} is ${Math.abs(-x - (t - top))} m from it.`,
            `The tent falls by ${num(step)} cm for each meter. So the hump gives ${tall} − ${num(step)} × ${Math.abs(-x - (t - top))} = ${num(one)} cm there.`,
            `The echo is the mirror image. Its top is at ${num(top - t)}, which is ${Math.abs(-x - (top - t))} m from the place −${x}. So its size there is ${tall} − ${num(step)} × ${Math.abs(-x - (top - t))} = ${num(two)} cm.`,
            held ? `The end is held, so the echo is turned over: ${num(one)} − ${num(two)} = ${num(ans)} cm.` : `The end is free, so the two add: ${num(one)} + ${num(two)} = ${num(ans)} cm.`,
          ],
          sense: held ? `At the end itself the two would be equal and cancel. Close to it they nearly cancel.` : "At a free end hump and echo help each other, so near the end the line rises higher than the hump alone.",
          proof: () => { const n = 40; return beads(Array.from({ length: n + 1 }, (_, i) => F(i - n)), [true, held], t)[n - x]; },
        };
      }
      if (kind === 1) {
        const L = r.pick([4, 5, 6, 8, 10]), c = r.pick([2, 4, 5, 8, 10]), rounds = r.pick([1, 1, 2, 3]), T = (2 * L * rounds) / c, d = r.int(1, L - 1), left = r.chance(0.5);
        const extra = r.pick([0, 1]), time = T + (extra * L) / c, up = extra === 0;
        const where = (x: number, u: boolean) => `${x} m from the left end, and it ${u ? "stands up" : "hangs down"}`;
        const place = extra ? L - d : d;
        if (place === L / 2 || time > 12) return null;
        return {
          question: `${capital(line)} is ${L} m long and held at both ends. Just now a hump that stands up is ${d} m from the left end and runs to the ${left ? "left" : "right"} at ${c} m/s. Where is it after ${many(round(time, 4), "second")}, and which way up?`,
          right: yes(where(place, up), extra ? `It has gone ${num(c * time)} m, that is ${rounds > 1 ? `${rounds} round trips` : "one round trip"} and once more the length ${L}. It has turned over ${2 * rounds + 1} times, and it is as far from the other end as it was from the first.` : `It has gone ${num(c * time)} m, ${rounds > 1 ? `${rounds} times` : "once"} the round trip of ${2 * L} m. It turned over ${2 * rounds} times, and each two of these undo each other.`),
          wrong: [
            not(where(place, !up), "echo-unturned", `The place is right. Count how often it was at an end: ${2 * rounds + extra} times. Each time it was turned over.`),
            not(where(L - place, up), "half-way", extra ? "That is the place after whole round trips. The hump has gone one more length of the line." : "That is the mirror place. After whole round trips it is back at its own."),
            not(where(L - place, !up), "half-way", "Follow it step by step: to the first end, to the other end, and back. Count the turns on the way."),
          ],
          solution: [`In ${many(round(time, 4), "second")} it runs ${c} × ${num(round(time, 4))} = ${num(c * time)} m.`, `One round trip is 2 × ${L} = ${2 * L} m. After it the hump is back at its place, and it runs the way it did at first.`, extra ? `${num(c * time)} m are ${rounds > 1 ? `${rounds} round trips` : "one round trip"} and ${L} m more. After half a round trip a hump is at the mirror place, ${place} m from the left end.` : `${num(c * time)} m are just ${rounds > 1 ? `${rounds} round trips` : "one round trip"}.`, `It has met an end ${2 * rounds + extra} times and was turned over each time. So now it ${up ? "stands up again" : "hangs down"}.`],
          sense: "This is why every motion of a string repeats itself after the time 2 L/c.",
          proof: () => { const out = beads(spike(4 * L + 1, 4 * d), [true, true], Math.round(4 * c * time), !left), at = out.findIndex((y) => Math.abs(y) > 0.9); return where(at / 4, out[at] > 0); },
        };
      }
      const L = r.pick([2, 3, 4, 5, 6, 8, 10]), c = r.pick([4, 5, 8, 10, 12, 16, 20]), free = r.pick([0, 1, 2] as const), same = free === 1 ? 4 : 2, T = (same * L) / c;
      const ends = ["held at both ends", "held at one end, and at the other it is tied to a light ring that slides on a pole", "tied at both ends to light rings that slide on poles"][free];
      return {
        question: `A rope ${L} m long is ${ends}. A small hump that stands up runs along it to and fro at ${c} m/s. After how many seconds is the hump for the first time back at its place, running the same way and standing up again?`,
        right: { value: T, why: free === 1 ? `After one round trip it was turned over once, at the held end, so it hangs down. Only a second round trip sets it right: 4 × ${L} / ${c} = ${num(T)} s.` : `In one round trip it is ${free ? "never turned over" : "turned over twice, which undoes itself"}. So 2 × ${L} / ${c} = ${num(T)} s.` },
        wrong: [
          off(free === 1 ? T / 2 : 2 * T, free === 1 ? "echo-unturned" : "wrong-ends", free === 1 ? "It is back after one round trip, but upside down. It met the held end once and the free end once, and only the held end turns it over." : `Two round trips would be needed if it came back upside down after the first. That happens when only one end is free.`, `${free === 1 ? 2 : 4} × ${L} / ${c} = ${num(free === 1 ? T / 2 : 2 * T)} s`),
          off(L / c, "half-way", "That is the time for one length, from end to end.", `${L} / ${c} = ${num(L / c)} s`),
          off(c / (same * L), "upside-down", "That is how often it is back in a second. The question asks how long it takes.", `${c} / ${num(same * L)} = ${num(c / (same * L))}`),
        ],
        typed: { unit: "s", hint: "How often is it turned over in one round trip?" },
        solution: [`One round trip is 2 × ${L} = ${2 * L} m and takes ${2 * L} / ${c} = ${num((2 * L) / c, 4)} s.`, free === 0 ? "On this trip it meets two held ends and is turned over twice. So it stands up again." : free === 1 ? "On this trip it meets the held end once and is turned over there. The free end does not turn it over. So now it hangs down." : "Free ends do not turn it over at all, so it still stands up.", free === 1 ? `A second round trip turns it over once more. So it takes 2 × ${num((2 * L) / c, 4)} = ${num(T)} s.` : `So one round trip is enough: ${num(T)} s.`],
        sense: free === 1 ? "This is why the lowest note of a string with one free end, c/(4 L), is only half as high as with two held ends." : "One full swing of the lowest mode takes just this long: its frequency is c/(2 L).",
        proof: () => { const n = 9; return (comesBack(n, [free !== 2, free === 0]) * (L / n)) / c; },
      };
    },
  },
  {
    id: "standing", name: "Still points and wide places",
    spot: "A steady wave meets its own echo. You are asked where it stands still, where it swings the most, how far apart these places are, or how strong the echo is.",
    teach: [
      "Hold a rope against a door handle and shake the other end steadily. Soon the rope swings in a fixed pattern, with points that hardly move and wide places between them. Two waves are running there, one to the door and one back, but you see neither of them run.",
      "Where they always work against each other, there is a still point, a node. Where they always help each other, the rope swings twice as wide as your wave. Go along the rope by a quarter of a wavelength. One wave is now a quarter turn later, the other a quarter turn earlier. Together that is half a turn, and helping has become cancelling. So nodes and wide places take turns every quarter wave, and from node to node it is half a wave.",
      "If the end swallows a part, the echo is weaker, only r times the wave. Then the best places swing 1 + r wide and the quietest 1 − r. Nothing is quite still any more. Measure the two, and you know r without ever seeing the echo by itself.",
      "And the energy? It goes with the square. An echo with r = 0.5 brings back a quarter of the energy.",
    ],
    see: {
      demo: { plot: "lineend" },
      guess: "This graph is made for an electric wave on a cable, but every steady wave that meets its echo looks like this. It shows how wide the wave swings at each distance from the end. With 0 Ω nothing can swing at the end, as at a held end. Read off where it is zero and where it is highest. Then guess the lowest and the highest value for 25 Ω. Such an end sends back an echo of half the size.",
      saw: "With 0 Ω it is zero at 0, 0.5, 1 and 1.5 wavelengths from the end, and midway between it reaches 2. With 25 Ω it goes from 0.5 to 1.5, just 1 − ½ and 1 + ½, and nothing stands quite still any more. Of the energy 25% comes back, the square of a half.",
    },
    plan: [
      "For distances: node to node is λ/2, node to the widest place is λ/4. At a held end there is a node.",
      "If the wavelength is missing, it is λ = c/f.",
      "For an end that swallows a part: widest = 1 + r, smallest = 1 − r, both times the wave sent.",
      "To get r back, take the difference of the two over their sum.",
      "For energy, square r.",
    ],
    say: {
      ask: "In a standing wave nothing runs along the string. But it is made of two waves that run. How can that be?",
      points: ["The two waves are equal and run opposite ways", "At a node they always cancel", "In between they always help each other, at every moment by the same share", "So all points go up and down together, some far and some not at all"],
      model: "The two waves are equally strong and run opposite ways, so what the one carries to the right the other carries to the left. At the nodes they cancel at every moment. Halfway between they always help each other. So every point goes up and down in the same rhythm, only some farther than others. Nothing moves along, though two waves are running through all the time.",
    },
    step: "The places that never move",
    before: { lesson: "interference", what: "how two waves of the same frequency help or cancel each other, depending on the way" },
    make: (r, level): Made | null => {
      /** How wide the line swings at a distance x from the end, for a wave of size 1 and an echo of size −share: many moments, and the largest value. */
      const swing = (x: number, wave: number, share: number, looks = 90) => { let most = 0; for (let i = 0; i < looks; i++) { const t = (i * TAU) / looks, k = TAU / wave; most = Math.max(most, Math.abs(sin(k * -x - t) - share * sin(k * x - t))); } return most; };
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [what, waves, unit] = r.pick([["A steady wave runs along a rope that is tied to a tree", [0.6, 0.8, 1, 1.2, 1.6, 2, 2.4, 3], "m"], ["Microwaves run straight at a sheet of metal, which throws them back. At the metal the field is zero, as at a held end", [1.2, 2.4, 2.8, 3, 3.2, 12, 12.2], "cm"], ["A steady wave runs along a string to the peg that holds it", [20, 30, 40, 50, 60, 80], "cm"], ["Radio waves from a station run straight at a long metal fence, which throws them back. At the fence the field is zero, as at a held end", [2.8, 3, 3.2, 200, 300], "m"]] as const), w = r.pick(waves), back = r.chance(0.4);
          return back ? {
            question: `${what}. The points that stay still are ${num(w / 2)} ${unit} apart. What is the wavelength, in ${unit}?`,
            right: { value: w, why: `From one still point to the next is half a wave, so the whole wave is 2 × ${num(w / 2)} = ${num(w)} ${unit}.` },
            wrong: [off(w / 2, "loop-is-wave", "That is the length of one loop. A whole wave has two of them, a hill and a valley."), off(w / 4, "upside-down", "You halved. The wave is longer than the distance between still points, not shorter.", `${num(w / 2)} / 2 = ${num(w / 4)}`), off(2 * w, "half-way", "You counted too many pieces. From still point to still point is half a wave, not a quarter.", `4 × ${num(w / 2)} = ${num(2 * w)}`)],
            typed: { unit, hint: "Between two still points there is one loop. Which part of a wave is that?" },
            solution: ["Between two still points lies one loop, a hill or a valley.", `A whole wave has both. So it is 2 × ${num(w / 2)} = ${num(w)} ${unit} long.`],
            sense: "Draw one wave on paper: it crosses the line in the middle.",
            proof: () => { let x = w * 0.1; const h = w / 2000; while (swing(x + h, w, 1) > swing(x, w, 1)) x += h; while (swing(x + h, w, 1) < swing(x, w, 1)) x += h; return 2 * x; },
          } : {
            question: `${what}. The wavelength is ${num(w)} ${unit}. How far apart are the points that stay still, in ${unit}?`,
            right: { value: w / 2, why: `They lie half a wavelength apart: ${num(w)} / 2 = ${num(w / 2)} ${unit}.` },
            wrong: [off(w, "loop-is-wave", "In a whole wave there are two loops, and between them there is one more still point."), off(w / 4, "half-way", "That is the way from a still point to the widest swing. The next still point is as far again.", `${num(w)} / 4 = ${num(w / 4)}`), off(2 * w, "upside-down", "You doubled. The still points are closer together than the wavelength.", `2 × ${num(w)} = ${num(2 * w)}`)],
            typed: { unit, hint: "How many times does one whole wave cross the line?" },
            solution: ["A sine is zero at the start, after half a turn and after a whole turn.", `So between two still points lies half a wavelength: ${num(w)} / 2 = ${num(w / 2)} ${unit}.`],
            sense: `The first one is at the end itself, the next ${num(w / 2)} ${unit} from it.`,
            proof: () => { let x = w * 0.1; const h = w / 2000; while (swing(x + h, w, 1) > swing(x, w, 1)) x += h; while (swing(x + h, w, 1) < swing(x, w, 1)) x += h; return x; },
          };
        }
        if (kind === 1) {
          const A = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4]), what = r.pick(["a rope tied to a tree", "a long spring clamped in a vise", "a string tied to a peg", "a rubber hose fixed to a tap"]), node = r.chance(0.2);
          return {
            question: `You send a steady wave down ${what}. By itself the wave swings ${num(A)} cm to each side. All of it comes back from the end. How far to each side does the line swing at its ${node ? "liveliest" : "widest"} places, in centimeters?`,
            right: { value: 2 * A, why: `There the wave and its echo always help each other: ${num(A)} + ${num(A)} = ${num(2 * A)} cm.` },
            wrong: [off(A, "one-mode-only", "That is the wave alone. Its echo is there as well."), off(4 * A, "size-for-energy", "The energy at those places is four times as large. The swing itself is twice as large.", `4 × ${num(A)} = ${num(4 * A)}`), off(A / 2, "upside-down", "There the two waves help each other, so the swing gets larger, not smaller.")],
            typed: { unit: "cm", hint: "Two equal waves are on the line. What do they do at the best places?" },
            solution: ["The echo is as large as the wave, because nothing is swallowed.", "At the widest places the two are always in step.", `So they add: ${num(A)} + ${num(A)} = ${num(2 * A)} cm.`],
            sense: "At the still points between them the two cancel, and the swing is zero.",
            proof: () => A * swing(0.25, 1, 1),
          };
        }
        const w = r.pick([0.4, 0.8, 1.2, 1.6, 2, 2.4, 3.2, 4, 6]), n = r.pick([1, 1, 2, 3]), at = (2 * n - 1) * (w / 4), which = ["first", "second", "third"][n - 1];
        return {
          question: `A steady wave with a wavelength of ${num(w)} m runs along a line to an end that is held. How far from the end, in meters, is the ${n === 1 ? "nearest" : which} place where the line swings the most?`,
          right: { value: at, why: `At the end there is a still point. The first wide place is a quarter wave from it, ${num(w / 4)} m${n > 1 ? `, and each next one half a wave farther: ${2 * n - 1} × ${num(w / 4)} = ${num(at)} m` : ""}.` },
          wrong: [off(n * (w / 2), "half-way", "That is a still point. The widest place lies midway between two of those.", n > 1 ? `${n} × ${num(w / 2)} = ${num(n * (w / 2))} m` : `${num(w)} / 2 = ${num(w / 2)} m`), off(n * w, "loop-is-wave", "After whole waves you are at a still point again.", n > 1 ? `${n} × ${num(w)} = ${num(n * w)} m` : `one whole wave: ${num(w)} m`), ...(n > 1 ? [off(n * (w / 4), "half-way", "You counted quarter waves one by one. But wide places are half a wave apart, with a still point between them.", `${n} × ${num(w / 4)} = ${num(n * (w / 4))} m`)] : [])],
          typed: { unit: "m", hint: "What is there at the held end itself? And how far is it from a still point to the middle of a loop?" },
          solution: ["The end is held, so it is a still point.", `From a still point to the widest place is a quarter wave: ${num(w)} / 4 = ${num(w / 4)} m.`, ...(n > 1 ? [`The next ones follow every half wave, ${num(w / 2)} m. So the ${which} is at ${num(w / 4)} + ${n - 1} × ${num(w / 2)} = ${num(at)} m.`] : [])],
          sense: `The still points are at 0, ${num(w / 2)} and ${num(w)} m, and the wide places lie midway between them.`,
          proof: () => { let x = at - w / 5; const h = w / 4000; while (swing(x + h, w, 1) > swing(x, w, 1)) x += h; return x; },
        };
      }
      const soft = r.pick(["a string whose end sits in soft wax", "a rope that ends in a cushion", "a cable whose far end swallows a part of the wave", "a long spring that ends in a sponge", "a water channel with a beach of gravel at its end"]);
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const e = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.75, 0.8]), ratio = (1 + e) / (1 - e);
          return {
            question: `A steady wave runs along ${soft}. The echo has only ${num(e)} of the size of the wave. How many times as wide does it swing at the best places as at the quietest ones?`,
            right: { value: ratio, why: `At the best places 1 + ${num(e)}, at the quietest 1 − ${num(e)}: ${num(1 + e)} / ${num(1 - e)} = ${num(ratio)}.` },
            wrong: [off(1 / e, "one-mode-only", "That compares the wave with its echo. But at each place both are there and add or cancel.", `1 / ${num(e)} = ${num(1 / e)}`), off(1 + e, "stopped-early", "That is the swing at the best places, counted in the size of the wave. Now compare it with the quietest.", `1 + ${num(e)} = ${num(1 + e)}`), off(ratio * ratio, "size-for-energy", "You compared the energies. The question is about how wide it swings.", `${num(ratio, 4)}² = ${num(ratio * ratio)}`)],
            typed: { unit: "times", hint: "Count the wave as 1. How large is the sum where the echo helps, and where it works against it?" },
            solution: [`Count the wave as 1, and the echo as ${num(e)}.`, `Where they help each other: 1 + ${num(e)} = ${num(1 + e)}.`, `Where they work against each other: 1 − ${num(e)} = ${num(1 - e)}.`, `${num(1 + e)} / ${num(1 - e)} = ${num(ratio)}.`],
            sense: "With no echo it would be 1, the same swing everywhere. With a full echo the quiet places would stand still.",
            proof: () => { let most = 0, least = 9; for (let i = 0; i < 400; i++) { const s = swing(i / 400, 1, e); most = Math.max(most, s); least = Math.min(least, s); } return most / least; },
          };
        }
        if (kind === 1) {
          const [ratio, e] = r.pick([[1.25, 1 / 9], [1.5, 0.2], [2, 1 / 3], [3, 0.5], [4, 0.6], [5, 2 / 3], [7, 0.75], [9, 0.8], [1.2, 1 / 11], [2.5, 3 / 7], [6, 5 / 7]] as const), low = r.pick([1, 2, 4, 5, 8]), high = round(low * ratio, 5), told = r.chance(0.5);
          return {
            question: `A steady wave runs along ${soft}. ${told ? `At the best places it swings ${num(high)} mm wide, at the quietest ${num(low)} mm` : `At the best places it swings ${num(ratio)} times as wide as at the quietest`}. How large is the echo, compared with the wave that was sent?`,
            right: { value: e, why: `${told ? `The wave plus the echo is ${num(high)}, the wave minus the echo is ${low}. So the wave is ${num((high + low) / 2)} and the echo ${num((high - low) / 2)}` : `1 + r = ${num(ratio)} × (1 − r), so ${num(ratio + 1)} r = ${num(ratio - 1)}`}, and r = ${num(e)}.` },
            wrong: [off(1 / ratio, "upside-down", "That compares the quietest places with the best ones. At both of them wave and echo are mixed.", told ? `${num(low)} / ${num(high)} = ${num(1 / ratio)}` : `1 / ${num(ratio)} = ${num(1 / ratio)}`), off(e * e, "size-for-energy", "That is the share of the energy that comes back. The question is about the size.", `${num(e)}² = ${num(e * e)}`), off(1 - 1 / ratio, "upside-down", "You compared the difference with the best places alone. Compare it with the sum of the two.", `1 − 1/${num(ratio)} = ${num(1 - 1 / ratio)}`)],
            typed: { unit: "of the wave", hint: "Best places: wave plus echo. Quietest: wave minus echo." },
            solution: told ? [`Best places: wave + echo = ${num(high)}. Quietest: wave − echo = ${low}.`, `Add the two lines: twice the wave is ${num(high + low)}, so the wave is ${num((high + low) / 2)} mm.`, `Then the echo is ${num(high)} − ${num((high + low) / 2)} = ${num((high - low) / 2)} mm.`, `Compared with the wave that is ${num((high - low) / 2)} / ${num((high + low) / 2)} = ${num(e)}.`] : ["Count the wave as 1 and the echo as r. The best places swing 1 + r, the quietest 1 − r.", `So 1 + r = ${num(ratio)} × (1 − r) = ${num(ratio)} − ${num(ratio)} r.`, `Collect: ${num(ratio + 1)} r = ${num(ratio - 1)}.`, `r = ${num(ratio - 1)} / ${num(ratio + 1)} = ${num(e)}.`],
            sense: `Of the energy only ${num(e)}² = ${num(e * e)} comes back. The end has swallowed the rest.`,
            proof: () => solve((s) => swing(0.25, 1, s) - ratio * swing(0.5, 1, s), 0, 0.99),
          };
        }
        const [what, c, freqs, unit, scale] = r.pick([["A loudspeaker sends a steady tone straight at a hard wall. Sound goes at 340 m/s", 340, [340, 425, 500, 680, 850, 1000, 1700], "cm", 100], ["Microwaves run straight at a metal plate. They go at 300 million m/s", 3e8, [5e9, 1e10, 1.2e10, 1.5e10, 2.5e9], "cm", 100], ["A steady wave runs at 24 m/s along a rope to the hook that holds it", 24, [6, 8, 10, 12, 15], "m", 1]] as const), f = r.pick(freqs), gap = c / f / 2 * scale;
        return {
          question: `${what}, and the wave vibrates ${num(f)} times a second. All of it comes back. How far apart are the still points in front of the ${c === 24 ? "hook" : c === 340 ? "wall" : "plate"}, in ${unit === "cm" ? "centimeters" : "meters"}?`,
          right: { value: gap, why: `λ = c/f = ${num(2 * gap)} ${unit}, and the still points are half of that apart: ${num(gap)} ${unit}.` },
          wrong: [off(2 * gap, "loop-is-wave", "That is the whole wavelength. In it there are two loops, so the still points are half as far apart.", `λ = ${num(c)} / ${below(f)} = ${num(c / f)} m`), off(gap / 2, "half-way", "That is the way from a still point to the widest swing.", `λ/4 = ${num(gap / 2)} ${unit}`), off(((f / c) * scale) / 2, "upside-down", "You divided the frequency by the speed. A faster vibration must bring the points closer together.", `${num(f)} / ${below(c)} = ${num(f / c)}`, `half of it${scale > 1 ? ", in centimeters" : ""}: ${num(((f / c) * scale) / 2)}`)],
          typed: { unit, hint: "First the wavelength from speed and frequency. Then: which part of it lies between two still points?" },
          solution: [`In one second ${num(f)} waves share ${num(c)} m, so λ = ${num(c)} / ${below(f)} = ${num(c / f)} m.`, "Wave and echo cancel at every half wavelength, starting at the end.", `${num(c / f)} / 2 = ${num(c / f / 2)} m${scale > 1 ? `, or ${num(gap)} cm` : ""}.`],
          sense: c === 340 ? "You can hear this. Move your head slowly toward the wall while a tone sounds, and it gets loud and soft in turn." : c === 24 ? "A higher rhythm brings the still points closer together." : "In a microwave oven without a turntable such places leave cold spots in the food.",
          proof: () => { const w = c / f; let x = w * 0.1; const h = w / 2000; while (swing(x + h, w, 1) > swing(x, w, 1)) x += h; while (swing(x + h, w, 1) < swing(x, w, 1)) x += h; return x * scale; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [ratio, e] = r.pick([[1.5, 0.2], [2, 1 / 3], [3, 0.5], [4, 0.6], [5, 2 / 3], [7, 0.75], [9, 0.8], [19, 0.9], [1.25, 1 / 9]] as const), low = r.pick([1, 2, 3, 4, 5, 10, 20]), high = low * ratio, lost = r.chance(0.6), share = lost ? 1 - e * e : e * e;
        if (100 * share < 1) return null;
        return {
          question: `An engineer sends a steady wave down a cable and measures along it. At the best places she finds ${num(high)} volts, at the quietest ${many(low, "volt")}. How many percent of the energy does the far end ${lost ? "swallow" : "send back"}?`,
          right: { value: 100 * share, why: `The echo has the size r = ${num(high - low)} / ${num(high + low)} = ${num(e)}. Its energy is r² = ${num(e * e)}${lost ? `, so ${num(1 - e * e)} is swallowed` : ""}.` },
          wrong: [
            off(100 * (lost ? 1 - e : e), "size-for-energy", `The echo has ${num(e)} of the size. Its energy goes with the square of that.`, `r = ${num(e)}`),
            off(100 * (lost ? e * e : 1 - e * e), "stopped-early", lost ? "That is the share that comes back. The question asks for the rest." : "That is the share that is swallowed. The question asks for the rest."),
            off(100 * (lost ? 1 - 1 / ratio ** 2 : 1 / ratio ** 2), "upside-down", "You compared the quietest places with the best ones. Neither of them is the echo by itself.", `(${num(low)} / ${num(high)})² = ${num(1 / ratio ** 2)}`),
          ],
          typed: { unit: "percent", hint: "First the size r of the echo from the two readings. Then the energy." },
          solution: [`Best places: wave + echo = ${num(high)}. Quietest: wave − echo = ${num(low)}.`, `So the wave is ${num((high + low) / 2)} volts and the echo ${num((high - low) / 2)}. That makes r = ${num(e)}.`, `Energy goes with the square of the size: r² = ${num(e * e)} of it comes back.`, lost ? `The end swallows the rest, 1 − ${num(e * e)} = ${num(1 - e * e)}, or ${num(100 * share)} percent.` : `That is ${num(100 * share)} percent.`],
          sense: "If the two readings were equal, there would be no echo, and the end would swallow everything.",
          proof: () => { const s = solve((q) => swing(0.25, 1, q) - ratio * swing(0.5, 1, q), 0, 0.999), back = swing(0.25, 1, 0) ** 2 * s * s; return 100 * (lost ? 1 - back : back); },
        };
      }
      if (kind === 1) {
        const A = r.pick([1, 2, 3, 4, 5]), [part, x, s] = r.pick([["a twelfth", 1 / 12, 0.5], ["an eighth", 1 / 8, Math.SQRT1_2], ["a sixth", 1 / 6, sqrt(0.75)], ["a third", 1 / 3, sqrt(0.75)], ["five twelfths", 5 / 12, 0.5], ["three eighths", 3 / 8, Math.SQRT1_2]] as const), ans = 2 * A * s, w = r.pick([1.2, 2.4, 3.6, 4.8]), given = r.chance(0.5);
        return {
          question: `A steady wave that swings ${many(A, "centimeter")} to each side runs along a line to an end that is held. All of it comes back. How far to each side, in centimeters, does the line swing ${given ? `at a place ${num(w * x)} m from the end, if the wavelength is ${num(w)} m` : `at a place ${part} of a wavelength from the end`}?`,
          right: { value: ans, why: `The swing is 2 × ${A} × sin k x. There k x is ${num(360 * x)}°, and its sine is ${num(s, 4)}. So ${num(ans)} cm.` },
          wrong: [
            off(2 * A, "stopped-early", "That is the swing at the widest places. This place is not one of them."),
            off(A * s, "one-mode-only", "You forgot that the echo is there too. The two together swing 2 sin k x times as wide as the wave alone.", `${A} × ${num(s, 4)} = ${num(A * s)}`),
            off(2 * A * (x < 0.25 ? 4 * x : 2 - 4 * x), "grows-evenly", "You let the swing grow evenly from the still point to the widest place. But the pattern is a sine, and it is steep near the still point.", `2 × ${A} × ${num(x < 0.25 ? 4 * x : 2 - 4 * x, 4)} = ${num(2 * A * (x < 0.25 ? 4 * x : 2 - 4 * x))}`),
          ],
          typed: { unit: "cm", hint: "The pattern is 2 sin k x times the wave. How many degrees is k x at this place? A whole wavelength is 360°." },
          solution: [...(given ? [`${num(w * x)} / ${num(w)} = ${num(x)} of a wavelength.`] : []), `A whole wavelength is a full turn. So here the angle k x is ${num(x)} × 360° = ${num(360 * x)}°.`, `The sine of ${num(360 * x)}° is ${num(s, 4)}.`, `Wave and echo together swing 2 × ${A} × ${num(s, 4)} = ${num(ans)} cm.`],
          sense: `It lies between 0 at a still point and ${2 * A} cm at the widest place.`,
          proof: () => A * swing(x, 1, 1),
        };
      }
      const [what, c, unit, waves, counts] = r.pick([["A microwave oven without its turntable stands on a plate of chocolate. The microwaves run to and fro between metal walls, and the chocolate melts only in spots. Microwaves go at 300 million m/s", 3e8, "thousand million", [12.2, 12, 11.8], [3, 4]], ["A student sends microwaves straight at a metal plate and moves a small detector along the way. They go at 300 million m/s", 3e8, "thousand million", [2.8, 3, 3.2, 2.5], [3, 4, 5, 6, 8, 10]]] as const), gaps = r.pick(counts), w = r.pick(waves), way = (gaps * w) / 2, f = c / (w / 100) / 1e9, spots = what.startsWith("A micro");
      return {
        question: `${what}. From one ${spots ? "melted spot" : "still point"} to the ${["third", "fourth", "fifth", "sixth", "", "eighth", "", "tenth"][gaps - 3]} one after it ${spots ? "there are" : "she finds"} ${num(way)} cm. How many ${unit} times a second do the microwaves vibrate?`,
        right: { value: f, why: `${gaps} loops fill ${num(way)} cm, so one is ${num(w / 2)} cm and the wave ${num(w)} cm. Then f = c/λ = ${num(f)} thousand million a second.` },
        wrong: [
          off(2 * f, "loop-is-wave", `You took one loop for a whole wave. The wavelength is twice the distance of neighbors.`, `λ = ${num(way)} / ${gaps} = ${num(w / 2)} cm`, `300,000,000 / ${num(w / 200)} = ${num(2 * f * 1e9)} a second`),
          off(f / gaps, "stopped-early", `Between the two marks there are ${gaps} loops, not one.`, `λ = 2 × ${num(way)} = ${num(2 * way)} cm`, `300,000,000 / ${num(way / 50)} = ${num((f * 1e9) / gaps)} a second`),
          off((c * (w / 100)) / 1e9, "upside-down", "You multiplied speed and wavelength. A shorter wave must vibrate faster.", `300,000,000 × ${num(w / 100)} = ${num(c * (w / 100))}`),
        ],
        typed: { unit: "thousand million a second", hint: "How long is one loop? How long is the wave? Then f = c/λ, with λ in meters." },
        solution: [`From the first mark to the ${["third", "fourth", "fifth", "sixth", "", "eighth", "", "tenth"][gaps - 3]} one after it there are ${gaps} loops. One loop is ${num(way)} / ${gaps} = ${num(w / 2)} cm.`, `A loop is half a wave, so λ = ${num(w)} cm = ${num(w / 100)} m.`, `f = c/λ = 300,000,000 / ${num(w / 100)} = ${num(f * 1e9)} a second.`],
        sense: spots ? "Microwave ovens really work at 2.45 thousand million a second. You can measure it with a bar of chocolate and a ruler." : "The electronics is far too fast to count directly, but a ruler can do it.",
        // Try several frequencies, walk the way and count the still points on it.
        proof: () => [0.25, 0.5, 1, 1.5, 2, 4].map((m) => m * f).find((q) => { const wave = 30 / q; let still = 0; for (let j = 1; (j * wave) / 100 <= way * 1.0001; j++) if (swing((j * wave) / 100, wave, 1, 12) < 0.01) still++; return still === gaps && swing(way, wave, 1, 12) < 0.01; }) ?? 0,
      };
    },
  },
  {
    id: "fitting", name: "Waves that fit between two held ends",
    spot: "A string, a rope or a wire is held at both ends. You are asked which patterns it can have, for the frequency of one of them, or how length, tightness and weight change the note.",
    teach: [
      "Take a jumping rope between two people. Turned gently it makes one big belly. Turned faster it can make two, with a quiet point in the middle, and with some skill three. Nobody has ever made two and a half. The last half belly would have to be wide open just where a hand holds the rope.",
      "Count along the rope. One belly is half a wave. With one belly the wave is twice as long as the rope, with two it is as long as the rope, with three it is 2/3 of it. How often does it swing? Follow a hump: it runs to the far hand and back, a way of 2 L, and then everything is as before. With 8 m/s and a rope of 2 m that is 4 m in half a second, 2 swings a second. With two bellies 4, with three 6.",
      "And what makes the hump fast or slow? A bent piece of rope is pulled straight by its tension, so a tighter rope answers more quickly. A heavier rope is more lazy. The square of the speed is tension divided by mass per meter. Four times the pull doubles the speed, and doubles every note.",
    ],
    see: {
      demo: { module: "waves", params: { harmonic: 1, tension: 40, length: 0.65 }, sliders: ["harmonic", "length", "tension"] },
      guess: "The string is pulled with 40 N and has one loop, at 89 Hz. Guess the frequency for four times the pull, 160 N. Then go back to 40 N and guess it for half the length, about 0.33 m.",
      saw: "With 160 N it is 178 Hz, twice as much and not four times, because the speed goes with the root of the pull. With about half the length it is 175 Hz, nearly double. Two loops on the first string give 178 Hz as well.",
    },
    plan: [
      "Check that both ends are held. Then n loops, each half a wave, fill the length: λ = 2L/n.",
      "If the speed is missing: c = √(tension ÷ mass per meter).",
      "The lowest frequency is c/(2L).",
      "All others are 2, 3, 4 times that, and nothing lies in between.",
      "Check: shorter, tighter or lighter must sound higher.",
    ],
    say: {
      ask: "Why does a guitar string give a clear note, when you can pluck it in any way you like?",
      points: ["Whatever you start, it runs to one end and back again", "After the way 2 L everything is as it was", "So every motion repeats c/(2 L) times a second", "The modes in it are all whole multiples of this"],
      model: "Because the string gives everything the same time. Whatever shape I start, it runs to one end, turns over, runs to the other end and turns over again. Then it is as it was. So every motion of the string repeats itself after the same time, however I pluck it. The modes in it all fit into this time a whole number of times, and so the ear hears one note.",
    },
    step: "Two walls",
    before: { lesson: "sound", what: "how speed, wavelength and frequency belong together, and what the wave equation says" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.int(0, 3);
        if (kind === 0) {
          const [what, L, speeds] = r.pick([["A guitar string", 0.65, [143, 191, 214.5, 286, 325]], ["A violin string", 0.33, [132, 194.04, 290.4, 435.6]], ["A bass string", 0.86, [70.52, 94.6, 126.42]], ["A clothesline", 8, [16, 20, 24, 32]], ["A cello string", 0.7, [91, 137.2, 205.8, 308]], ["A piano wire", 1.2, [216, 264, 312, 360]], ["A rope between two posts", 3, [12, 15, 18, 24]]] as const), c = r.pick(speeds), f = c / (2 * L);
          return {
            question: `${what} is ${L} m long and held at both ends. Waves run along it at ${num(c, 5)} m/s. How many times a second does it swing in its lowest mode?`,
            right: { value: f, why: `One loop is half a wave, so the wave is ${num(2 * L)} m long, and ${num(c, 5)} / ${num(2 * L)} = ${num(f)} a second.` },
            wrong: [off(c / L, "loop-is-wave", "You took the length for the whole wavelength. One loop is only half a wave.", `${num(c, 5)} / ${L} = ${num(c / L)}`), off(c / (4 * L), "wrong-ends", "That is the rule for a thing with one free end. Here both ends are held.", `${num(c, 5)} / (4 × ${L}) = ${num(c / (4 * L))}`), off((2 * L) / c, "upside-down", "That is the time of one swing, in seconds. The question asks how many there are in a second.", `${num(2 * L)} / ${num(c, 5)} = ${num((2 * L) / c)}`)],
            typed: { unit: "times a second", hint: "How long is the longest wave that fits? One loop is only a part of it." },
            solution: ["In the lowest mode there is one loop from end to end.", `A loop is half a wave, so the wave is 2 × ${L} = ${num(2 * L)} m long.`, `In a second ${num(c, 5)} m of wave go by: ${num(c, 5)} / ${num(2 * L)} = ${num(f)} swings.`],
            sense: `The other way: a hump needs ${num((2 * L) / c)} s for the way to one end and back, and that is one swing.`,
            proof: () => { const n = 12; return c / (comesBack(n, [true, true]) * (L / n)); },
          };
        }
        if (kind === 1) {
          const [what, f1] = r.pick([["A guitar string", r.pick([82.4, 110, 147, 196, 247, 330])], ["A violin string", r.pick([196, 294, 440, 660])], ["A long rope", r.pick([1.5, 2, 2.5, 3])], ["A cello string", r.pick([65.4, 98, 147, 220])], ["A piano wire", r.pick([55, 110, 131, 262])]] as const), n = r.int(2, 7), back = r.chance(0.3);
          return back ? {
            question: `${what} has its lowest mode at ${num(f1)} vibrations a second. In which mode does it vibrate ${num(f1 * n)} times a second? Give its number, the number of loops.`,
            right: { value: n, why: `The modes are whole multiples: ${num(f1 * n)} / ${num(f1)} = ${n}.` },
            wrong: [off(n * 2, "loop-is-wave", "There is one loop for each number, not two. The lowest mode has one loop."), off(n - 1, "half-way", "You counted the steps above the lowest mode. The lowest one is number 1 itself.", `${n} − 1 = ${n - 1}`), off(n * n, "grows-evenly", "Nothing is squared on a string. All its waves run at the same speed.", `${n}² = ${n * n}`)],
            typed: { unit: "", hint: "How many times the lowest frequency is that?" },
            solution: ["On a string held at both ends mode n has n loops and n times the lowest frequency.", `${num(f1 * n)} / ${num(f1)} = ${n}, so it is mode ${n}, with ${n} loops.`],
            sense: `Between its loops it has ${many(n - 1, "still point")}, not counting the ends.`,
            proof: () => { for (let k = 1; k < 20; k++) if (Math.abs(f1 * (k * PI) - f1 * n * PI) < 1e-6 * f1) return k; return 0; },
          } : {
            question: `${what} has its lowest mode at ${num(f1)} vibrations a second. How many times a second does it vibrate in its mode number ${n}?`,
            right: { value: n * f1, why: `With ${n} loops the wave is ${n} times shorter, so it vibrates ${n} times as often: ${n} × ${num(f1)} = ${num(n * f1)}.` },
            wrong: [off((2 * n - 1) * f1, "wrong-ends", "That is the rule for one free end, where only odd multiples exist. Here both ends are held.", `${2 * n - 1} × ${num(f1)} = ${num((2 * n - 1) * f1)}`), off(n * n * f1, "grows-evenly", "Nothing is squared on a string. All its waves run at the same speed.", `${n * n} × ${num(f1)} = ${num(n * n * f1)}`), off((n + 1) * f1, "half-way", "You counted the lowest mode as number 0. It is number 1.", `${n + 1} × ${num(f1)} = ${num((n + 1) * f1)}`)],
            typed: { unit: "times a second", hint: "How much shorter is the wave with this many loops? The speed stays the same." },
            solution: [`Mode ${n} has ${n} loops on the same length, so its wave is ${n} times shorter than the lowest one.`, "All waves on the string run at the same speed. A wave that is shorter goes by more often.", `${n} × ${num(f1)} = ${num(n * f1)} vibrations a second.`],
            sense: "On a string held at both ends every whole multiple is there, and nothing in between.",
            proof: () => { const shape = (x: number) => sin(n * PI * x), low = (x: number) => sin(PI * x), at = 0.37 / n; return f1 * sqrt((bend(shape, at, 1e-4) / shape(at)) / (bend(low, 0.37, 1e-4) / low(0.37))); },
          };
        }
        if (kind === 2) {
          const L = r.pick([0.6, 0.9, 1.2, 1.5, 1.8, 2.4, 3, 3.6]), n = r.int(1, 6), w = (2 * L) / n;
          return {
            question: `A line ${num(L)} m long is held at both ends and swings with ${many(n, "loop")}. How long is the wave, in meters?`,
            right: { value: w, why: `${n === 1 ? "The loop is" : `The ${n} loops are`} ${num(L / n)} m${n === 1 ? "" : " each"}, and a wave has two loops: ${num(w)} m.` },
            wrong: [off(L / n, "loop-is-wave", "That is the length of one loop. A whole wave is a hill and a valley, two loops.", ...(n > 1 ? [`${num(L)} / ${n} = ${num(L / n)}`] : [])), off((4 * L) / n, "wrong-ends", "That is the rule for one free end, where a quarter wave is the smallest piece.", `4 × ${num(L)}${n > 1 ? ` / ${n}` : ""} = ${num((4 * L) / n)}`), off(2 * L * n, "upside-down", "You multiplied by the number of loops. More loops mean shorter waves.", `2 × ${num(L)} × ${n} = ${num(2 * L * n)}`)],
            typed: { unit: "m", hint: "How long is one loop? And how many loops make a whole wave?" },
            solution: [`${n === 1 ? "One loop fills" : `${n} loops share`} ${num(L)} m, so one loop is ${num(L / n)} m long.`, `A wave has two of them, a hill and a valley: 2 × ${num(L / n)} = ${num(w)} m.`],
            sense: n === 1 ? "The longest wave that fits is longer than the line itself. Only half of it is there." : n === 2 ? "So exactly one wave lies on the line." : `So ${num(n / 2)} waves lie on the line.`,
            proof: () => { const shape = (x: number) => sin((n * PI * x) / L), at = (0.3 * L) / n; return TAU / sqrt(-bend(shape, at, L * 1e-4) / shape(at)); },
          };
        }
        const [what, f1] = r.pick([["A wire", r.pick([40, 50, 60, 80, 100, 120, 150, 200])], ["A guitar string", r.pick([82, 110, 147, 196, 246, 330])], ["A violin string", r.pick([196, 294, 440, 660])], ["A stretched rubber cord", r.pick([8, 10, 12, 20, 30])]] as const), good = r.int(2, 6), [a, b, c3] = r.some([1.5, 2.5, 3.5, 4.5, 0.5, 5.5], 3);
        return {
          question: `${what} is held at both ends. Its lowest mode has ${f1} vibrations a second. Which of these rhythms can it also keep up by itself?`,
          right: yes(`${num(f1 * good)} a second`, `That is ${good} times the lowest, a pattern of ${good} loops.`),
          wrong: [a, b, c3].map((m) => not(`${num(f1 * m)} a second`, m < 1 ? "wrong-ends" : "any-pattern", m < 1 ? "That is half of the lowest one. A longer wave than with one loop does not fit between two held ends." : `That is ${num(m)} times the lowest. The pattern would need ${num(m)} loops, and then the far end could not stay still.`)),
          solution: ["Between two held ends only whole loops fit, 1, 2, 3 and so on.", `So the frequencies are whole multiples of ${f1}.`, `${num(f1 * good)} / ${f1} = ${good} is a whole number. The others are not.`],
          sense: "You can force it into other rhythms by pushing, but it does not keep them up when you let go.",
          proof: () => `${num([good, a, b, c3].filter((m) => Math.abs(sin(m * PI)) < 1e-6).map((m) => m * f1)[0])} a second`,
        };
      }
      /** The rhythm of n loops on real beads: the pull of the line on a bead that is bent out, shared by its mass. */
      const real = (L: number, pull: number, perMeter: number, n = 1) => { const h = L / 4000, y = (x: number) => 1e-3 * sin((n * PI * x) / L), x = L * (0.41 / n), force = pull * ((y(x + h) - y(x)) / h - (y(x) - y(x - h)) / h); return sqrt(-force / (perMeter * h) / y(x)) / TAU; };
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [what, L, m, cs, per] = r.pick([["A steel guitar string", 0.65, 0.001, [200, 220, 250, 280], "gram"], ["A thick guitar string", 0.65, 0.004, [130, 140, 150], "gram"], ["A clothesline", 5, 0.05, [20, 30, 40], "gram"], ["A climbing rope between two trees", 20, 0.07, [40, 50, 60, 80], "gram"], ["A violin string", 0.33, 0.002, [150, 200, 250], "gram"], ["A steel cable", 30, 1.5, [100, 120, 150], "kilogram"]] as const), c = r.pick(cs), T = round(m * c * c, 4), f = c / (2 * L), mass = per === "gram" ? many(m * 1000, "gram") : many(m, "kilogram"), n = r.pick([1, 1, 2, 3]);
          return {
            question: `${what} is ${L} m long and held at both ends. One meter of it has ${mass} of mass, and it is pulled tight with ${num(T, 4)} N. How many times a second does it vibrate ${n === 1 ? "in its lowest mode" : `with ${n} loops`}?`,
            right: { value: n * f, why: `c = √(${num(T, 4)} / ${num(m)}) = ${num(c)} m/s, and ${n === 1 ? "" : `${n} × `}${num(c)} / ${num(2 * L)} = ${num(n * f)}.` },
            wrong: [
              off((2 * n * c) / (2 * L), "loop-is-wave", "You took a loop for a whole wave. It is only half of one.", `${n === 1 ? "" : `${n} × `}${num(c)} / ${L} = ${num((n * c) / L)}`),
              off((n * c * c) / (2 * L), "grows-evenly", "The root is missing. Tension divided by mass per meter is the square of the speed.", `${num(T, 4)} / ${num(m)} = ${num(c * c)}`, `${n === 1 ? "" : `${n} × `}${num(c * c)} / ${num(2 * L)} = ${num((n * c * c) / (2 * L))}`),
              off(c, "stopped-early", "That is the speed of the wave in meters per second. Now find how many waves pass in a second."),
              ...(n > 1 ? [off(f, "one-mode-only", `That is the lowest mode. With ${n} loops it vibrates ${n} times as often.`, `${num(c)} / ${num(2 * L)} = ${num(f)}`)] : []),
            ],
            typed: { unit: "times a second", hint: "First the speed: its square is tension divided by mass per meter, with the mass in kilograms." },
            solution: [`c² = tension / mass per meter = ${num(T, 4)} / ${num(m)} = ${num(c * c)}, so c = ${num(c)} m/s.`, `${n === 1 ? "One loop is" : `${n} loops are`} ${n === 1 ? "half a wave" : `${num(n / 2)} waves`}, so λ = 2 × ${L}${n > 1 ? ` / ${n}` : ""} = ${num((2 * L) / n, 4)} m.`, `f = c/λ = ${num(c)} / ${num((2 * L) / n, 4)} = ${num(n * f)} vibrations a second.`],
            sense: f > 60 ? "That is a note in the range of the instrument." : "That is slow enough to see.",
            proof: () => real(L, T, m, n),
          };
        }
        if (kind === 1) {
          const f = r.pick([110, 147, 165, 196, 220, 247, 294, 330]), [change, factor, naive, why] = r.pick([
            ["pull it four times as tight", 2, 4, "The speed goes with the root of the tension, √4 = 2."], ["pull it 1.44 times as tight", 1.2, 1.44, "The speed goes with the root of the tension, √1.44 = 1.2."], ["press it down in the middle, so that only half of it swings", 2, 0.5, "Half the length means half the way for a hump, so twice the frequency."],
            ["press it down so that only two thirds of it swing", 1.5, 2 / 3, "Two thirds of the length mean 1 / (2/3) = 1.5 times the frequency."], ["press it down so that only three quarters of it swing", 4 / 3, 0.75, "Three quarters of the length mean 1 / (3/4) = 4/3 times the frequency."], ["take a string of the same length and tension with four times the mass per meter", 0.5, 0.25, "The speed goes with 1 over the root of the mass per meter: 1/√4 = ½."], ["loosen it to a quarter of the tension", 0.5, 0.25, "The speed goes with the root of the tension, √(1/4) = ½."],
          ] as const);
          const length = change.startsWith("press"), other = 1 / factor, by = factor === 4 / 3 ? "4/3" : num(factor);
          return {
            question: `A guitar string gives ${f} vibrations a second. Now you ${change}. How many vibrations a second does it give?`,
            right: { value: f * factor, why: `${why} So ${f} × ${by} = ${num(f * factor)}.` },
            wrong: [
              off(f * naive, length ? "upside-down" : "grows-evenly", length ? "A shorter string gives a higher note. The length stands below the line." : "You used the number as it is. The square of the speed goes with it, so take the root.", `${f} × ${naive === 2 / 3 ? "2/3" : num(naive)} = ${num(f * naive)}`),
              off(length ? f * factor * factor : f * other, length ? "grows-evenly" : "upside-down", length ? "The length is not squared. The frequency goes with 1 over the length." : "You turned the factor around. Tighter is higher, and heavier is lower.", length ? `${f} × ${by} × ${by} = ${num(f * factor * factor)}` : `${f} × ${num(other)} = ${num(f * other)}`),
            ],
            typed: { unit: "a second", hint: "f = c/(2L), and c² is tension divided by mass per meter. What has changed, and which power does it have?" },
            solution: ["The lowest frequency is c/(2L), and c² = tension / mass per meter.", why, `So the frequency becomes ${f} × ${by} = ${num(f * factor)}.`],
            sense: factor > 1 ? "Shorter or tighter is higher, as every guitar player knows." : "Looser or heavier is lower. That is why bass strings are thick.",
            proof: () => { const L = 0.65, m = 0.002, T = m * (2 * L * f) ** 2; return length ? real(L / factor, T, m) : change.startsWith("take") ? real(L, T, m * 4) : real(L, T * factor * factor, m); },
          };
        }
        const L = r.pick([1.5, 2, 2.5, 3, 4, 5, 6]), n = r.pick([2, 3, 4, 5]), f = r.pick([3, 4, 5, 6, 8]), c = (2 * L * f) / n;
        if (c < 4 || c > 30) return null;
        return {
          question: `You shake a rope ${num(L)} m long that is held at the far end. At ${f} swings a second it settles into ${n} steady loops. (Your hand hardly moves, so it counts as held.) How fast do waves run along the rope, in m/s?`,
          right: { value: c, why: `A loop is ${num(L / n)} m, so the wave is ${num((2 * L) / n, 4)} m, and c = λ f = ${num((2 * L) / n, 4)} × ${f} = ${num(c)} m/s.` },
          wrong: [off((L * f) / n, "loop-is-wave", "You used the length of one loop as the wavelength. It is half of one.", `${num(L / n, 4)} × ${f} = ${num((L * f) / n)}`), off(2 * L * f, "one-mode-only", `That would be right for a single loop. Here there are ${n}.`, `2 × ${num(L)} × ${f} = ${num(2 * L * f)}`), off(((2 * L) / n) / f, "upside-down", "You divided by the frequency. In a second many waves go by, so multiply.", `${num((2 * L) / n, 4)} / ${f} = ${num((2 * L) / n / f)}`)],
          typed: { unit: "m/s", hint: "How long is one loop, and how long is the wave? How many waves leave your hand in a second?" },
          solution: [`${n} loops share ${num(L)} m, so one is ${num(L / n)} m.`, `A wave is two loops: λ = ${num((2 * L) / n, 4)} m.`, `${f} waves leave in each second, one behind the other: c = ${f} × ${num((2 * L) / n, 4)} = ${num(c)} m/s.`],
          sense: `A hump would need ${num((2 * L) / c)} s to the far end and back. In this time your hand makes just ${n} swings.`,
          proof: () => solve((v) => sin((TAU * f * L) / v), c * 0.88, c * 1.12),
        };
      }
      const kind = r.int(0, 3);
      if (kind === 0) {
        const f1 = r.pick([1.5, 2, 2.5, 3, 40, 50, 60, 75, 80, 110]), n = r.int(3, 8), lo = n * f1, hi = (n + 1) * f1, L = f1 < 10 ? r.pick([2, 3, 4, 5]) : r.pick([0.5, 0.6, 0.8, 1]), speed = r.chance(0.5), what = f1 < 10 ? "A long rope" : "A wire", ans = speed ? 2 * L * f1 : f1;
        return {
          question: `${what} is held at both ends. When you slowly raise the rhythm of the shaking, it swings strongly at ${num(lo)} times a second and next at ${num(hi)}. Between them it stays calm. ${speed ? `It is ${num(L)} m long. How fast do waves run along it, in m/s?` : "How many times a second does it swing in its lowest mode?"}`,
          right: { value: ans, why: `Neighboring modes are one lowest frequency apart: ${num(hi)} − ${num(lo)} = ${num(f1)}.${speed ? ` And c = 2 L f = 2 × ${num(L)} × ${num(f1)} = ${num(ans)} m/s.` : ""}` },
          wrong: speed ? [
            off(L * f1, "loop-is-wave", "In the lowest mode the wave is twice as long as the line.", `${num(L)} × ${num(f1)} = ${num(L * f1)}`), off(2 * L * lo, "one-mode-only", `You took ${num(lo)} for the lowest mode. But lower ones may exist. Only the distance between neighbors tells.`, `2 × ${num(L)} × ${num(lo)} = ${num(2 * L * lo)}`), off(f1, "stopped-early", "That is the lowest frequency. The speed is the wavelength times that.", `${num(hi)} − ${num(lo)} = ${num(f1)}`),
          ] : [
            off(lo, "one-mode-only", `${num(lo)} is only the first one that you came across. There may be lower ones.`), off(f1 / 2, "wrong-ends", "With one free end neighbors are two lowest frequencies apart. Here both ends are held, and it is one.", `${num(f1)} / 2 = ${num(f1 / 2)}`), off((lo + hi) / 2, "rhythm-for-trade", "The middle of the two is just where it does not swing.", `(${num(lo)} + ${num(hi)}) / 2 = ${num((lo + hi) / 2)}`),
          ],
          typed: { unit: speed ? "m/s" : "times a second", hint: "The modes are whole multiples of the lowest one. So how far apart are two neighbors?" },
          solution: ["With both ends held the modes are 1, 2, 3 times the lowest one, and so on.", `Two neighbors differ by exactly one lowest frequency: ${num(hi)} − ${num(lo)} = ${num(f1)}.`, `Check: ${num(lo)} is ${n} times that and ${num(hi)} is ${n + 1} times.`, ...(speed ? [`In the lowest mode the wave is 2 × ${num(L)} = ${num(2 * L)} m long, so c = ${num(2 * L)} × ${num(f1)} = ${num(ans)} m/s.`] : [])],
          sense: "You never had to see the lowest mode itself. Two neighbors give it away.",
          proof: () => { for (let k = 1; k < 30; k++) { const base = lo / k; if (Math.abs(hi / base - (k + 1)) < 1e-9) return speed ? 2 * L * base : base; } return 0; },
        };
      }
      if (kind === 1) {
        const [what, m, L] = r.pick([["A violin string", 0.6, 0.33], ["A guitar string", 0.4, 0.65], ["A cello string", 2, 0.7], ["A piano wire", 5, 1.1], ["A guitar string", 1.1, 0.65]] as const), f = r.pick(what === "A violin string" ? [392, 440, 494] : what === "A guitar string" ? (m < 1 ? [247, 330] : [147, 196]) : what === "A cello string" ? [147, 220] : [98, 131, 165]), c = 2 * L * f, T = (m / 1000) * c * c;
        return {
          question: `${what} swings on a length of ${L} m and has ${m} grams of mass in each meter. Its lowest mode should have ${f} vibrations a second. With how many newtons must it be pulled tight?`,
          right: { value: T, why: `c = 2 × ${L} × ${f} = ${num(c)} m/s, and the tension is ${num(m / 1000)} × ${num(c)}² = ${num(T)} N.` },
          wrong: [
            off((m / 1000) * c, "grows-evenly", "The square is missing. Tension is mass per meter times the square of the speed.", `${num(m / 1000)} × ${num(c)} = ${num((m / 1000) * c)}`),
            off(T / 4, "loop-is-wave", "You took the length for the whole wave. Then the speed comes out half as large, and the tension a quarter.", `c = ${L} × ${f} = ${num(c / 2)} m/s`),
            off(T * 4, "wrong-ends", "That is with the rule for one free end, c = 4 L f. Here both ends are held.", `c = 4 × ${L} × ${f} = ${num(2 * c)} m/s`),
          ],
          typed: { unit: "N", hint: "Which speed does this note need on this length? Then turn c² = tension / mass per meter around." },
          solution: [`In the lowest mode the wave is 2 × ${L} = ${num(2 * L)} m long. So c = ${num(2 * L)} × ${f} = ${num(c)} m/s.`, "From c² = tension / mass per meter: tension = mass per meter × c².", `${m} grams are ${num(m / 1000)} kg. So the tension is ${num(m / 1000)} × ${num(c)}² = ${num(T)} N.`],
          sense: `That is like the weight of ${num(T / G_EARTH, 2)} kg. ${T > 300 ? "A piano has over 200 such wires, so its iron frame has to bear many tons." : "Strings are pulled surprisingly hard."}`,
          proof: () => solve((pull) => real(L, pull, m / 1000) - f, 1, 20000),
        };
      }
      if (kind === 2) {
        const ratio = r.pick([[9 / 8, "9/8"], [6 / 5, "6/5"], [5 / 4, "5/4"], [4 / 3, "4/3"], [3 / 2, "3/2"], [1.0595, "1.0595"]] as const), L = r.pick([60, 63, 64.8, 65, 66]), q = ratio[0], cut = L * (1 - 1 / q), by = q === 4 / 3 ? "(4/3)" : num(q), f = r.pick([110, 147, 196, 220, 247, 330]);
        return {
          question: `A guitar string ${L} cm long gives ${f} vibrations a second. You want ${num(f * q)}, which is ${ratio[1]} times as many. How many centimeters from the end must you press it down, so that the longer part gives this note?`,
          right: { value: cut, why: `The part that swings must be ${L} / ${by} = ${num(L / q, 4)} cm long. So press ${L} − ${num(L / q, 4)} = ${num(cut)} cm from the end.` },
          wrong: [
            off(L / q, "stopped-early", "That is how much has to swing. The question asks how far from the end your finger goes.", `${L} / ${by} = ${num(L / q, 4)}`),
            off(L * (q - 1), "upside-down", `You took ${q === 4 / 3 ? "a third" : num(round(q - 1, 4))} of the length away. But the new length is the old one divided by ${by}.`, `${L} × ${q === 4 / 3 ? "1/3" : num(round(q - 1, 4))} = ${num(L * (q - 1))}`),
            off(L * (1 - 1 / (q * q)), "grows-evenly", "You squared the factor. The frequency goes with 1 over the length, without a square.", `${L} / ${by}² = ${num(L / (q * q), 4)}`, `${L} − ${num(L / (q * q), 4)} = ${num(L * (1 - 1 / (q * q)))} cm`),
          ],
          typed: { unit: "cm", hint: "How long must the part be that swings? The speed of the waves does not change." },
          solution: ["The string stays as tight as it was, so waves run at the same speed.", `f = c/(2L), so for ${ratio[1]} times the frequency the length must be divided by ${by}: ${L} / ${by} = ${num(L / q, 4)} cm.`, `The finger goes ${L} − ${num(L / q, 4)} = ${num(cut)} cm from the end.`],
          sense: q < 1.07 ? "That is the first fret. It is the widest one, and the next ones get narrower, for each takes the same share of what is left." : "On a guitar there is a fret at about this place.",
          proof: () => solve((x) => real((L - x) / 100, 100, 0.002) / real(L / 100, 100, 0.002) - q, 0.1, L * 0.7),
        };
      }
      const H = r.pick([1, 2, 3, 4, 5, 6, 8, 10]), h = H * r.pick([0.25, 0.5, 1]), c = sqrt(G_EARTH * h), [what, per] = r.pick([["A heavy chain", 2], ["A thin chain", 0.4], ["A climbing rope", 0.07], ["A long rope", 0.2], ["A ship's rope", 1.2]] as const), top = r.chance(0.3);
      if (h < 0.5) return null;
      return top ? {
        question: `${what} hangs freely from a hook, with its lower end loose. How many times as fast does a small wave run at ${num(4 * h)} m above the lower end as at ${num(h)} m above it?`,
        right: { value: 2, why: "The tension is the weight of what hangs below. Four times the length below gives four times the tension, and the speed goes with the root: twice." },
        wrong: [off(4, "grows-evenly", "The tension is four times as large. But it is the square of the speed that goes with the tension."), off(1, "like-a-string", "On a stretched string the speed is the same everywhere. Here the tension grows with the height."), off(0.5, "upside-down", "Higher up there is more to carry, and the pull is tighter. So waves run faster, not slower.")],
        typed: { unit: "times", hint: "What pulls it tight at each of these places? Then c² = tension / mass per meter." },
        solution: ["Each place carries the piece that hangs below it. So the tension is mass per meter × height × g.", "Divide by the mass per meter: c² = g h.", "With four times the height c² is four times as large, and so c is twice as large."],
        sense: "The mass per meter drops out, so a thin one and a thick one are alike.",
        proof: () => { const speed = (y: number) => { let weight = 0; for (let i = 0; i < 1000; i++) weight += (per * y * G_EARTH) / 1000; return sqrt(weight / per); }; return speed(4 * h) / speed(h); },
      } : {
        question: `${what} hangs freely from a hook, with its lower end loose. Each meter of it has ${num(per)} kg of mass. How fast does a small wave run at a place ${num(h)} m above the lower end, in m/s?`,
        right: { value: c, why: `The tension there is the weight of the ${num(h)} m below. Divided by the mass per meter that is c² = 9.8 × ${num(h)}, so c = ${num(c)} m/s.` },
        wrong: [
          off(c * c, "grows-evenly", "That is the square of the speed. Take the root.", `9.8 × ${num(h)} = ${num(c * c)}`),
          off(sqrt(per * G_EARTH * h), "stopped-early", `That is the root of the tension. It has to be divided by the ${num(per)} kg per meter first, and then the mass drops out.`, `√(${num(per)} × 9.8 × ${num(h)}) = ${num(sqrt(per * G_EARTH * h))}`),
          off(sqrt(2 * G_EARTH * h), "half-way", "That is how fast something is after falling this far. A wave has c² = g h here, without the 2.", `√(2 × 9.8 × ${num(h)}) = ${num(sqrt(2 * G_EARTH * h))}`),
        ],
        typed: { unit: "m/s", hint: "How much weight hangs below this place? That is the tension there." },
        solution: [`This place carries the ${num(h)} m below it. The tension is ${num(per)} × ${num(h)} × 9.8 = ${num(per * h * G_EARTH)} N.`, `c² = tension / mass per meter = ${num(per * h * G_EARTH)} / ${num(per)} = ${num(c * c)}.`, `So c = ${num(c)} m/s. The mass per meter has dropped out.`],
        sense: "Higher up the wave runs faster, for there it carries more. So the loops of a mode are longer at the top.",
        proof: () => { let weight = 0; for (let i = 0; i < 1000; i++) weight += (per * h * G_EARTH) / 1000; const s = 1e-3, k = 7, y = (x: number) => 1e-3 * sin(k * x), x = 0.1, pull = weight * ((y(x + s) - y(x)) / s - (y(x) - y(x - s)) / s); return sqrt(-pull / (per * s) / y(x)) / k; },
      };
    },
  },
  {
    id: "quarter-waves", name: "One end held, one end free",
    spot: "A pipe closed at one end, an ear canal, a rod clamped at one side: one end is held still and the other may swing. You are asked for the notes, the length, or whether an end is open.",
    teach: [
      "Clamp a ruler at the edge of a table and flick its end. The clamped end cannot move, the loose end swings the widest. That is not a whole belly. It is half of one: from the still point to the widest place, a quarter of a wave. (Only this first picture is taken from the ruler. It is stiff, so its higher notes follow a rule of their own.)",
      "Now take a rope that is held at one end and free at the other, and ask what else fits. The next widest place comes half a wave later. So the length may hold 1 quarter, or 3, or 5. With 2 or 4 quarters the loose end would be a still point, and nothing keeps it still there. So the frequencies go as 1, 3, 5. Every second one is missing.",
      "Air in a pipe does the same. The closed end holds it, and the open end lets it swing. A pipe of 0.25 m, closed at one end, has a lowest wave of 1 m. With 340 m/s that is 340 a second, and the next is 1,020. Open at both ends, the same pipe starts at 680 and has 1,360 and 2,040. One lid makes the note half as high, and it takes away every second one of the multiples.",
    ],
    see: {
      demo: { plot: "lineend" },
      guess: "This graph shows how wide a steady wave swings at each distance from its end. It is made for an electric cable, but with 0 Ω at the end the pattern is that of any wave that is held still there. Let 0 be the closed end of a pipe. The open end must lie where the wave swings the most. Guess at which distances that is, counted in wavelengths. Then read them off.",
      saw: "It swings the most at 0.25, 0.75 and 1.25 wavelengths. That is 1, 3 and 5 quarters. At 0.5 and at 1, which is 2 and 4 quarters, it stands still, and there no open end can be.",
    },
    plan: [
      "Look at the two ends. One held and one free means quarter waves.",
      "The lowest wave is 4 times the length, so f = c/(4L).",
      "The others are 3, 5, 7 times that. There are no even ones.",
      "If two neighboring notes are given: they lie two lowest frequencies apart.",
      "Check against the same thing with two equal ends: that would start twice as high.",
    ],
    say: {
      ask: "Two pipes are equally long. One is open at both ends, the other has a lid at one end. Why is the one with the lid so much lower?",
      points: ["At an open end the air swings the most, at the lid it rests", "With two open ends the smallest piece that fits is half a wave", "With a lid it is a quarter wave", "So the wave is twice as long and the note half as high"],
      model: "At an open end the air swings the most, and at the lid it cannot move. From one place of widest swing to the next is half a wave, so with two open ends the pipe holds half a wave. From a still place to the widest swing is only a quarter wave, and that is what the pipe with the lid holds. So its wave is twice as long, and its note is half as high.",
    },
    step: "Held at one end, free at the other",
    before: { lesson: "sound", what: "that air swings to and fro along the way in a sound, and that sound goes 340 m/s" },
    make: (r, level): Made | null => {
      const C = 340;
      /** The rhythms of a thing held at 0 and free at L, found by trying: the curve must be level at the free end. */
      const rhythms = (L: number, c: number, count: number, bothAlike = false) => { const found: number[] = [], edge = (f: number) => (bothAlike ? sin((TAU * f * L) / c) : Math.cos((TAU * f * L) / c)), step = c / (40 * L); for (let f = step * 0.37; found.length < count; f += step) if (edge(f) > 0 !== edge(f + step) > 0) found.push(solve(edge, f, f + step)); return found; };
      const PIPES = [["An organ pipe with a lid on top", [0.5, 0.625, 1, 1.25, 2]], ["A drinking straw that you close at the bottom with a finger", [0.17, 0.2, 0.21]], ["A plastic tube that is closed at one end", [0.34, 0.4, 0.5, 0.68]], ["A test tube", [0.1, 0.125, 0.16]], ["The shaft of a well, closed at the bottom by the water,", [5, 6.8, 8.5, 10]], ["The canal of your ear, closed inside by the eardrum,", [0.025]], ["A pan pipe, closed at the bottom,", [0.1, 0.125, 0.17, 0.2]]] as const;
      const [what, lengths] = r.pick(PIPES), L = r.pick(lengths), f1 = C / (4 * L);
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) return {
          question: `${what} is ${num(L)} m long. Sound goes at 340 m/s. What is the lowest frequency at which the air in it swings by itself?`,
          right: { value: f1, why: `The closed end is still and the open end swings the most, so the length is a quarter wave: 340 / (4 × ${num(L)}) = ${num(f1)} a second.` },
          wrong: [off(2 * f1, "wrong-ends", "That is the rule for two ends that are alike. Here one is closed and the other open.", `340 / (2 × ${num(L)}) = ${num(2 * f1)}`), off(4 * f1, "loop-is-wave", "You took the length for a whole wave. Only a quarter of the wave is in there.", `340 / ${num(L)} = ${num(4 * f1)}`), off(1 / f1, "upside-down", "That is the time of one swing. The question asks for the number of swings in a second.", `4 × ${num(L)} / 340 = ${num(1 / f1)}`)],
          typed: { unit: "Hz", hint: "How does the air behave at each end? Which piece of a wave goes from a still place to the widest swing?" },
          solution: ["At the closed end the air cannot move. At the open end it swings the most.", `From a still place to the widest swing is a quarter wave. So the wave is 4 × ${num(L)} = ${num(4 * L)} m long.`, `f = c/λ = 340 / ${num(4 * L)} = ${num(f1)} Hz.`],
          sense: L < 0.03 ? "This is why your ears are most sensitive near 3,000 to 4,000 Hz." : L > 4 ? "That is deeper than anything you can hear, or just at the edge of it. You would feel it as a throb." : `With both ends open it would be ${num(2 * f1)} Hz.`,
          proof: () => rhythms(L, C, 1)[0],
        };
        if (kind === 1) {
          const n = r.pick([2, 2, 3, 4]), odd = 2 * n - 1, base = f1, word = ["", "", "next higher mode", "third mode, counting the lowest as the first", "fourth mode, counting the lowest as the first"][n];
          return {
            question: `${what} is ${num(L)} m long and has its lowest mode at ${num(base)} Hz. What is the frequency of the ${word}, in Hz?`,
            right: { value: odd * base, why: `With one end closed only odd multiples exist: 1, 3, 5, 7. So it is ${odd} × ${num(base)} = ${num(odd * base)} Hz.` },
            wrong: [off(n * base, "wrong-ends", `You counted 1, 2, 3 as on a string held at both ends. ${n % 2 ? `Three times the lowest does exist here, but it is not the one that was asked for` : `At ${num(n * base)} Hz the open end would have to be still`}.`, `${n} × ${num(base)} = ${num(n * base)}`), off(2 * n * base, "wrong-ends", "You took even multiples. With those there would be a still place at the open end.", `${2 * n} × ${num(base)} = ${num(2 * n * base)}`), off((odd + 2) * base, "half-way", "You went one step too far. The lowest one is the first of the row 1, 3, 5, 7.", `${odd + 2} × ${num(base)} = ${num((odd + 2) * base)}`)],
            typed: { unit: "Hz", hint: "How many quarter waves can the pipe hold?" },
            solution: ["The closed end is a still place, the open end a place of widest swing.", "So the pipe holds 1, 3, 5 or 7 quarter waves. The frequencies go as these numbers.", `Here it is ${odd}: ${odd} × ${num(base)} = ${num(odd * base)} Hz.`],
            sense: "The even ones are missing. This gives such a pipe its hollow sound.",
            proof: () => rhythms(C / (4 * base), C, n)[n - 1],
          };
        }
        const w = r.pick([1, 3, 5] as const), len = r.pick([0.3, 0.45, 0.6, 0.75, 0.9, 1.5]), wave = (4 * len) / w;
        return {
          question: `The air in a pipe ${num(len)} m long, closed at one end, swings so that it holds ${w === 1 ? "just one quarter" : `${w} quarters`} of a wave. How long is the wave, in meters?`,
          right: { value: wave, why: `One quarter is ${num(len)}${w > 1 ? ` / ${w} = ${num(len / w)}` : ""} m, and the wave has four: ${num(wave)} m.` },
          wrong: [off((2 * len) / w, "wrong-ends", "You counted half waves. With one closed end the piece that counts is a quarter.", `2 × ${num(len)}${w > 1 ? ` / ${w}` : ""} = ${num((2 * len) / w)}`), off(4 * len * w, "upside-down", "You multiplied by the number of quarters. More pieces on the same length make a shorter wave."), off(len / w, "stopped-early", "That is one quarter of the wave.")],
          typed: { unit: "m", hint: "How long is one quarter?" },
          solution: [w === 1 ? `The whole length, ${num(len)} m, is one quarter of the wave.` : `${w} quarters share ${num(len)} m, so one quarter is ${num(len / w)} m long.`, `A whole wave has four of them: 4 × ${num(len / w)} = ${num(wave)} m.`],
          sense: "The number of quarters must be odd, or the open end would be a still place.",
          proof: () => C / rhythms(len, C, (w + 1) / 2)[(w - 1) / 2],
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const f = r.pick([55, 65.4, 82.4, 98, 110, 131, 165, 196, 220, 262, 330, 440, 524]), lid = r.chance(0.65), len = C / ((lid ? 4 : 2) * f), who = r.pick(["An organ builder", "A student", "A pipe maker", "A museum"]);
          return {
            question: `${who} wants a pipe whose lowest note is ${num(f)} Hz. It is ${lid ? "closed at one end and open at the other" : "open at both ends"}. How long must it be, in meters? Sound goes at 340 m/s.`,
            right: { value: len, why: `The wave is 340 / ${num(f)} = ${num(C / f, 4)} m long, and the pipe holds ${lid ? "a quarter" : "half"} of it: ${num(len)} m.` },
            wrong: [off(lid ? 2 * len : len / 2, "wrong-ends", lid ? "Half a wave fits when both ends are alike. Here one is closed, and a quarter is enough." : "A quarter wave fits when one end is closed. Here both are open, and it takes half a wave.", `${num(C / f, 4)} / ${lid ? 2 : 4} = ${num(lid ? 2 * len : len / 2)} m`), off(C / f, "stopped-early", "That is the whole wave. Only a part of it is in the pipe.", `340 / ${num(f)} = ${num(C / f, 4)} m`), off(f / C, "upside-down", "You divided the frequency by the speed. A higher note needs a shorter pipe.", `${num(f)} / 340 = ${num(f / C)}`)],
            typed: { unit: "m", hint: "How long is the wave of this note? Which part of it fits between these two ends?" },
            solution: [`λ = c/f = 340 / ${num(f)} = ${num(C / f, 4)} m.`, lid ? "At the closed end the air is still, at the open end it swings the most. That is a quarter of a wave." : "At both open ends the air swings the most. From one widest place to the next is half a wave.", `${num(C / f, 4)} / ${lid ? 4 : 2} = ${num(len)} m.`],
            sense: `${lid ? "Open at both ends" : "With a lid at one end"} it would have to be ${lid ? "twice" : "half"} as long. ${lid ? "So organ builders save height and metal with a lid." : "Real pipes are cut a little shorter, because the air just outside swings along."}`,
            proof: () => solve((q) => rhythms(q, C, 1, !lid)[0] - f, len * 0.4, len * 1.9),
          };
        }
        if (kind === 1) {
          const base = r.pick([60, 80, 100, 120, 150, 200, 250, 300]), closed = r.chance(0.65), good = closed ? r.pick([3, 5, 7]) : r.pick([2, 4, 6]), bad = closed ? r.some([2, 4, 6, 8], 2) : r.some([1.5, 2.5, 3.5, 4.5], 2);
          return {
            question: `A tube is ${closed ? "closed at one end and open at the other" : "open at both ends"}. Its lowest mode is at ${base} Hz. At which of these frequencies does the air in it swing by itself as well?`,
            right: yes(`${num(base * good)} Hz`, closed ? `That is ${good} times the lowest, an odd multiple.` : `That is ${good} times the lowest, and with two open ends every whole multiple fits.`),
            wrong: [...bad.map((m) => not(`${num(base * m)} Hz`, closed ? "wrong-ends" : "any-pattern", closed ? `That is ${m} times the lowest. With an even number of quarter waves the open end would be a still place.` : `That is ${num(m)} times the lowest. Only whole numbers of half waves fit.`)), closed ? not(`${num(base / 2)} Hz`, "any-pattern", "Nothing swings more slowly than the lowest mode.") : not(`${num(base * 0.5)} Hz`, "wrong-ends", "That would be the lowest one with a lid at one end. Both ends are open here.")],
            solution: closed ? ["At the closed end the air is still, at the open end it swings the most.", "So the tube holds an odd number of quarter waves, and only 1, 3, 5, 7 times the lowest frequency fit.", `${num(base * good)} / ${base} = ${good}, and that is odd.`] : ["At both open ends the air swings the most. From one widest place to the next is half a wave.", "So the tube holds a whole number of half waves, and 1, 2, 3, 4 times the lowest frequency fit.", `${num(base * good)} / ${base} = ${good}, a whole number.`],
            sense: closed ? "The missing even ones make a closed pipe sound hollow, like a clarinet in its low notes." : "An open pipe has the same row of notes as a string.",
            proof: () => { const all = rhythms(C / ((closed ? 4 : 2) * base), C, 9, !closed); return `${num([base * good, ...bad.map((m) => m * base), base / 2].find((f) => all.some((g) => Math.abs(g / f - 1) < 1e-4))!)} Hz`; },
          };
        }
        const len = r.pick([0.25, 0.34, 0.4, 0.5, 0.68, 0.85, 1, 1.7, 2]), add = r.chance(0.5), before = C / ((add ? 2 : 4) * len), after = C / ((add ? 4 : 2) * len);
        return {
          question: `A tube ${num(len)} m long is ${add ? "open at both ends" : "closed at one end"}. Its lowest note is ${num(before)} Hz. Now you ${add ? "close one end with your hand" : "take the lid off, so that both ends are open"}. What is its lowest note now, in Hz?`,
          right: { value: after, why: add ? `Now a quarter wave fits, in place of half a wave. The wave is twice as long: ${num(after)} Hz.` : `Now half a wave has to fit, in place of a quarter. The wave is half as long: ${num(after)} Hz.` },
          wrong: [off(before, "wrong-ends", "The tube is as long as before, but the ends decide which wave fits. One of them has changed."), off(add ? 2 * before : before / 2, "wrong-ends", `You turned it around. A closed end makes the longest wave longer and the note lower.`, `${num(before)} ${add ? "×" : "/"} 2 = ${num(add ? 2 * before : before / 2)}`), off(add ? before / 4 : 4 * before, "grows-evenly", "The factor went in twice. The wave gets only twice as long or half as long.")],
          typed: { unit: "Hz", hint: "Which piece of a wave fits before, and which fits now?" },
          solution: [`${add ? "Open at both ends" : "Closed at one end"} the tube holds ${add ? "half" : "a quarter of"} a wave: λ = ${num(C / before)} m.`, `${add ? "With one end closed" : "With both ends open"} it holds ${add ? "a quarter of" : "half"} a wave: λ = ${num(C / after)} m.`, `340 / ${num(C / after)} = ${num(after)} Hz.`],
          sense: "Try it with a drinking straw or a paper tube: tap it on your palm and then leave the palm on. You hear the jump.",
          proof: () => rhythms(len, C, 1, !add)[0],
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const base = r.pick([50, 60, 70, 75, 85, 90, 100, 110, 125]), n = r.int(1, 3), closed = r.chance(0.7), lo = closed ? (2 * n + 1) * base : (n + 1) * 2 * base, hi = lo + 2 * base;
        return {
          question: `You sing slowly upward into a long tube. The air in it answers strongly at ${num(lo)} Hz and next at ${num(hi)} Hz, and at nothing between them. What is its lowest frequency, and what are its ends like?`,
          right: closed ? yes(`${base} Hz, and one end is closed`, `The two differ by ${2 * base} Hz. ${num(lo)} is not a multiple of that, but ${2 * n + 1} times half of it. So these are odd multiples of ${base}.`) : yes(`${2 * base} Hz, and both ends are alike`, `The two differ by ${2 * base} Hz, and both are whole multiples of it: ${n + 1} and ${n + 2} times.`),
          wrong: closed ? [
            not(`${2 * base} Hz, and both ends are alike`, "wrong-ends", `Then ${num(lo)} would have to be a whole multiple of ${2 * base}. It is ${num(lo / (2 * base))} times that.`), not(`${2 * base} Hz, and one end is closed`, "wrong-ends", `With one end closed, neighbors are two lowest frequencies apart. So the lowest is half of ${2 * base}.`), not(`${num(lo)} Hz, and one end is closed`, "one-mode-only", `Then the next one would be three times as high, at ${num(3 * lo)} Hz.`),
          ] : [
            not(`${base} Hz, and one end is closed`, "wrong-ends", `Then only odd multiples of ${base} would answer. But ${num(lo)} is ${2 * (n + 1)} times that, an even one.`), not(`${2 * base} Hz, and one end is closed`, "wrong-ends", `With one end closed the frequencies ${2 * base}, ${num(6 * base)} and ${num(10 * base)} would answer. Those lie farther apart.`), not(`${num(lo)} Hz, and both ends are alike`, "one-mode-only", `Then the next one would be twice as high, at ${num(2 * lo)} Hz.`),
          ],
          solution: [`The two neighbors are ${num(hi)} − ${num(lo)} = ${2 * base} Hz apart.`, `If both ends were alike, this would be the lowest frequency, and ${num(lo)} a whole multiple of it. ${num(lo)} / ${2 * base} = ${num(lo / (2 * base))}.`, closed ? `It is not whole. So the row is 1, 3, 5, 7, and neighbors are two lowest frequencies apart: ${2 * base} / 2 = ${base} Hz.` : `It is whole, so both ends are alike, and the lowest frequency is ${2 * base} Hz.`, closed ? `Check: ${num(lo)} = ${2 * n + 1} × ${base} and ${num(hi)} = ${2 * n + 3} × ${base}. One end is closed.` : `Check: ${num(lo)} = ${n + 1} × ${2 * base} and ${num(hi)} = ${n + 2} × ${2 * base}.`],
          sense: "Plumbers and cave explorers use this trick: a tube tells by its notes whether its far end is open.",
          proof: () => { for (const one of [true, false]) for (let q = 5; q <= 1000; q += 5) { const all = rhythms(C / ((one ? 4 : 2) * q), C, 9, !one), i = all.findIndex((f) => Math.abs(f - lo) < 0.01 * q); if (i > 0 && Math.abs(all[i + 1] - hi) < 0.01 * q) return `${q} Hz, and ${one ? "one end is closed" : "both ends are alike"}`; } return "?"; },
        };
      }
      if (kind === 1) {
        const f = r.pick([256, 320, 384, 400, 440, 480, 500, 512]), c = r.pick([331, 335, 340, 343, 346, 350]), quarter = c / (4 * f), slip = r.pick([0.006, 0.008, 0.01, 0.012]), l1 = round(100 * (quarter - slip), 4), l2 = round(100 * (3 * quarter - slip), 4), ans = (2 * f * (l2 - l1)) / 100;
        return {
          question: `You hold a tuning fork of ${f} Hz over a tall tube of water and let the water sink. The air above it sounds loud when it is ${num(l1, 4)} cm deep, and for the second time at ${num(l2, 4)} cm. (The air just outside the tube swings along a little, so the first length alone is not quite a quarter wave.) How fast does sound go in this air, in m/s?`,
          right: { value: ans, why: `From the first to the second loud place it is exactly half a wave: ${num(l2 - l1)} cm. So λ = ${num(2 * (l2 - l1))} cm, and c = λ f = ${num(ans)} m/s.` },
          wrong: [
            off(ans / 2, "loop-is-wave", "You took the distance between the two places for a whole wave. It is half of one.", `${num((l2 - l1) / 100)} × ${f} = ${num(ans / 2)}`),
            off((4 * f * l2) / 100, "wrong-ends", "At the second place there are three quarters of a wave in the tube, not one.", `4 × ${num(l2 / 100)} × ${f} = ${num((4 * f * l2) / 100)}`),
            off(2 * ans, "wrong-ends", "Between the two places lies half a wave, not a quarter. The tube went from one quarter to three.", `4 × ${num((l2 - l1) / 100)} × ${f} = ${num(2 * ans)}`),
          ],
          typed: { unit: "m/s", hint: "How many quarter waves are in the tube at the first loud place, and how many at the second?" },
          solution: ["The water is a closed end and the top is open. So the air sounds loud when it holds 1, 3, 5 quarter waves.", `From the first to the second loud place two quarters are added, half a wave: ${num(l2, 4)} − ${num(l1, 4)} = ${num(l2 - l1)} cm.`, `The little bit of air outside is there both times, so it drops out. λ = 2 × ${num(l2 - l1)} = ${num(2 * (l2 - l1))} cm.`, `c = λ f = ${num((2 * (l2 - l1)) / 100)} × ${f} = ${num(ans)} m/s.`],
          sense: ans < 333 ? "That is right for air at the freezing point." : ans < 345 ? "That is right for a cool or normal room." : "That is right for warm air.",
          // Which lengths are loud at this frequency? Length and frequency stand in the wave in the same way, so the same search finds them.
          proof: () => solve((v) => { const loud = rhythms(f, v, 2); return loud[1] - loud[0] - (l2 - l1) / 100; }, 200, 600),
        };
      }
      const [thing, c, len, tells] = r.pick([["A string is tied at one end. The other end is tied to a light ring that slides on a pole", r.pick([6, 8, 12, 16]), r.pick([1, 2, 3, 4]), "ring"], ["A long soft spring lies on a smooth table. One end is clamped, the other is loose, and it swings along its length", r.pick([3, 4, 6]), r.pick([1.5, 2, 3]), "loose end"], ["A steel rod is clamped at one end. You stroke it, so that it swings along its length", 5000, r.pick([0.5, 1, 1.25, 2]), "loose end"]] as const), q = r.pick([3, 5, 7]), f = (q * c) / (4 * len), stills = (q + 1) / 2, askStill = r.chance(0.4), spot = (2 * len) / q;
      if (c === 4 * len || f === 1) return null;
      return {
        question: `${thing}. ${c === 5000 ? "Sound runs" : "Waves run"} along it at ${num(c)} m/s. It is ${num(len)} m long. In one of its modes ${stills} places stand still, counting the fixed end. ${askStill ? "How far apart are two neighboring still places, in meters?" : "How many times a second does it swing in this mode?"}`,
        right: { value: askStill ? spot : f, why: `${stills} still places mean ${q} quarter waves: ${stills - 1} whole ${stills === 2 ? "loop" : "loops"} and half a loop at the ${tells}. ${askStill ? `Two still places are two quarters apart, 2 × ${num(len)} / ${q} = ${num(spot)} m.` : `So λ = 4 × ${num(len)} / ${q} = ${num((4 * len) / q)} m and f = ${num(f)}.`}` },
        wrong: askStill ? [
          off(len / (stills - 1), "wrong-ends", `You shared the whole length among ${stills - 1} ${stills === 2 ? "loop" : "loops"}. But there is another half loop at the ${tells}.`, `${num(len)} / ${stills - 1} = ${num(len / (stills - 1))}`), off(len / stills, "wrong-ends", "The last piece at the free end is only half a loop, so the pieces are not all alike.", `${num(len)} / ${stills} = ${num(len / stills)}`), off(len / q, "half-way", "That is a quarter wave, the way from a still place to the widest swing.", `${num(len)} / ${q} = ${num(len / q)}`),
        ] : [
          off((stills * c) / (2 * len), "wrong-ends", "That is the rule for two held ends, with a whole loop for each number.", `${stills} × ${num(c)} / (2 × ${num(len)}) = ${num((stills * c) / (2 * len))}`), off(((stills - 1) * c) / (2 * len), "wrong-ends", `You counted ${many(stills - 1, "loop")} and left out the half loop at the ${tells}.`, `${stills - 1} × ${num(c)} / (2 × ${num(len)}) = ${num(((stills - 1) * c) / (2 * len))}`), off(c / (4 * len), "one-mode-only", "That is the lowest mode, in which only the fixed end stands still.", `${num(c)} / (4 × ${num(len)}) = ${num(c / (4 * len))}`),
        ],
        typed: { unit: askStill ? "m" : "times a second", hint: "Draw it: begin at the fixed end, go through all the still places, and end where it swings the most. How many quarter waves is that?" },
        solution: ["Begin at the fixed end, which stands still. From one still place to the next is half a wave, two quarters.", `${stills} still places make ${many(stills - 1, "such piece")}, ${2 * (stills - 1)} quarters. After the last one comes one more quarter up to the ${tells}, where it swings the most.`, `So ${q} quarters share ${num(len)} m, and one quarter is ${num(len / q, 4)} m.`, askStill ? `Two still places are two quarters apart: 2 × ${num(len / q, 4)} = ${num(spot)} m.` : `λ = 4 × ${num(len / q, 4)} = ${num((4 * len) / q, 4)} m, and f = ${num(c)} / ${num((4 * len) / q, 4)} = ${num(f)} times a second.`],
        sense: `The lowest mode has only the fixed end at rest and swings ${num(c / (4 * len))} times a second. This one is ${q} times that.`,
        proof: () => { const g = rhythms(len, c, stills)[stills - 1]; return askStill ? c / g / 2 : g; },
      };
    },
  },
  {
    id: "drum", name: "Two or three directions at once",
    spot: "A drum skin, a plate, the air in a room: the wave is shut in along two or three directions, and each mode has two or three numbers.",
    teach: [
      "Fill a baking tray with water and shake it. Along the tray the water can slosh with one hump or with two, and across the tray too. Each direction asks its own question: how many half waves fit here? So each pattern needs two numbers.",
      "Each number gives how much of a wave lies in one meter along its side. With 2 half waves on 0.5 m there are 4 half waves in a meter. With 1 half wave on 0.4 m there are 2.5. The true wave crosses at a slant, and these are its two parts at a right angle. So the whole is √(16 + 6.25) = 4.7 half waves in a meter, not 6.5.",
      "Times half the speed of the wave, that is the frequency: f = (c/2) × √((m/a)² + (n/b)²).",
      "You can see why the notes of a drum are not in tune. If you double one number, only one part of the arrow gets longer. The whole arrow grows, but it does not double.",
    ],
    see: {
      demo: { plot: "drummodes" },
      guess: "Set the shape to 1, a square. Guess how many times the lowest frequency the mode 2 by 1 has, with twice as many half waves along one side. Then guess for 2 by 2.",
      saw: "For the square, 2 by 1 is at 1.58 times the lowest, and 2 by 2 at exactly 2. Doubling one number does not double the frequency, doubling both does. For a drum twice as long as wide, 2 by 1 is only at 1.26.",
    },
    plan: [
      "Write down the numbers of half waves, and beside each the side that belongs to it.",
      "Divide each number by its side.",
      "Square them, add, take the root.",
      "Multiply by c/2. For a comparison of two modes c/2 drops out.",
      "Check: more than with one of the numbers alone, less than with both added.",
    ],
    say: {
      ask: "Why does a guitar string give a clear note, and a drum more of a thud?",
      points: ["The modes of a string are 1, 2, 3 times the lowest", "So after each swing of the lowest all are in step again", "The modes of a drum come from a root of two squares", "They are not whole multiples, so the pattern never repeats"],
      model: "On a string all modes are whole multiples of the lowest one. So after each swing of the lowest they are all in step again, and the ear hears the same pattern over and over. On a drum each frequency is the root of two squares. The second one is perhaps 1.6 times the first. They never come back into step, so the pattern does not repeat, and the ear finds no clear note.",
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
            question: `${what} swings in the mode ${m} by ${n}. ${ask ? "Into how many patches is the skin divided, each going up while its neighbors go down?" : "How many lines on the skin stand still, not counting the rim?"}`,
            right: { value: ask ? patches : lines, why: ask ? `The skin is cut into ${m} by ${n} fields: ${m} × ${n} = ${patches} patches.` : `${m} by ${n} means ${many(m - 1, "still line")} one way and ${n - 1} the other: together ${lines}.` },
            wrong: ask ? [off(m + n, "added-directions", "You added. But every row along one side is cut by every row along the other.", `${m} + ${n} = ${m + n}`), off(2 * patches, "loop-is-wave", "The numbers count half waves already. Each patch is one of them each way."), off(lines, "stopped-early", "That is the number of still lines.")] : [off(m + n, "half-way", "Between 2 half waves there is only one still line. At the rim it stands still anyway.", `${m} + ${n} = ${m + n}`), off(patches, "stopped-early", "That is the number of patches between the lines.", `${m} × ${n} = ${patches}`), off(m * n - 1, "half-way", "You counted the borders as if all patches stood in one row.")],
            typed: { unit: ask ? "patches" : "lines", hint: `Draw a rectangle. Cut it into ${m} by ${n} equal fields.` },
            solution: ask ? [`Along one side there ${m === 1 ? "is" : "are"} ${many(m, "half wave")}, along the other ${n}.`, `So the skin is like a chessboard with ${m} by ${n} fields: ${patches} patches.`] : [`${many(m, "half wave")} side by side ${m === 1 ? "has" : "have"} ${m - 1} still ${m === 2 ? "line" : "lines"} between them.`, `${many(n, "half wave")} the other way ${n === 1 ? "has" : "have"} ${n - 1}.`, `Together ${m - 1} + ${n - 1} = ${lines}.`],
            sense: "Sand on the skin would gather on the still lines.",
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
            question: `On a drum skin waves run at ${c} m/s. In one mode there are ${pa} half waves in each meter along one side and ${pb} in each meter along the other. What is its frequency, in Hz?`,
            right: { value: f, why: `Together √(${pa}² + ${pb}²) = ${long} half waves in a meter, and ${c} / 2 × ${long} = ${num(f)} Hz.` },
            wrong: [off((c / 2) * (pa + pb), "added-directions", "The two parts stand at a right angle. So their squares add, and then you take the root.", `${c} / 2 × (${pa} + ${pb}) = ${num((c / 2) * (pa + pb))}`), off(c * long, "loop-is-wave", "These are half waves. Two of them make one wave, so half as many waves go by.", `${c} × ${long} = ${num(c * long)}`), off((c / 2) * long * long, "stopped-early", "The root is still missing.", `${pa}² + ${pb}² = ${long * long}`)],
            typed: { unit: "Hz", hint: "The two numbers are parts of an arrow at right angles. How long is the arrow?" },
            solution: [`The wave crosses at a slant. Its parts along the sides are ${pa} and ${pb} half waves in a meter.`, `By Pythagoras: ${pa * pa} + ${pb * pb} = ${long * long}, and the root is ${long}.`, `In a second ${c} m of wave go by, with ${long} half waves in each, so ${num(c * long)} half waves, or ${num(f)} whole ones.`],
            sense: `One side alone would give ${num((c / 2) * Math.max(pa, pb))} Hz. The second side adds something, but less than its full share.`,
            proof: () => equation(c, [1, 1], [pa, pb]),
          };
        }
        const low = r.pick([100, 120, 150, 160, 200, 240, 250, 300]), k = r.pick([2, 3, 4]), what = r.pick(["A square drum", "A square sheet of rubber on a frame", "A drum with a square frame"]);
        return {
          question: `${what} has its lowest mode, 1 by 1, at ${low} Hz. What is the frequency of its mode ${k} by ${k}, in Hz?`,
          right: { value: k * low, why: `Both numbers are ${k} times as large, so the whole wave is ${k} times as short: ${k} × ${low} = ${num(k * low)} Hz.` },
          wrong: [off(k * k * low, "grows-evenly", "You took the square of the number. But the root of the two squares brings it back.", `${k * k} × ${low} = ${num(k * k * low)}`), off(2 * k * low, "added-directions", "You added the two directions. They stand at a right angle.", `(${k} + ${k}) × ${low} = ${num(2 * k * low)}`), off(k * low * Math.SQRT2, "stopped-early", `The √2 belongs to the lowest mode too, for that has 1 by 1. In the comparison it drops out.`, `√(${k * k} + ${k * k}) × ${low} = ${num(k * low * Math.SQRT2)}`)],
          typed: { unit: "Hz", hint: "What happens to an arrow when both of its parts are made this many times as long?" },
          solution: [`For a square the frequency goes as √(m² + n²).`, `For ${k} by ${k} that is √(${k * k} + ${k * k}) = ${k} × √2, and for 1 by 1 it is √2.`, `The ratio is ${k}: ${k} × ${low} = ${num(k * low)} Hz.`],
          sense: "This is one of the few modes of a drum that is in tune with the lowest one.",
          proof: () => (low * equation(1, [1, 1], [k, k])) / equation(1, [1, 1], [1, 1]),
        };
      }
      if (level === 2) {
        const [m, n] = r.pick([[2, 1], [1, 2], [3, 1], [1, 3], [3, 2], [2, 3], [4, 1], [1, 1], [2, 2]] as const), kind = r.chance(0.5);
        if (kind) {
          const low = r.pick([80, 100, 120, 150, 180, 200, 220, 250, 300]), f = low * sqrt((m * m + n * n) / 2);
          if (m === n) return null;
          return {
            question: `${r.pick(["A square drum", "A square sheet of rubber on a frame", "A square soap film on a wire frame"])} has its lowest mode at ${low} Hz. What is the frequency of its mode ${m} by ${n}, in Hz?`,
            right: { value: f, why: `The frequency goes as √(m² + n²): ${low} × √${m * m + n * n} / √2 = ${num(f)} Hz.` },
            wrong: [
              off(low * m * n, "like-a-string", `You multiplied by ${m * n}. On a drum the two directions go together as a root of squares.`, `${m * n} × ${low} = ${num(low * m * n)}`),
              off((low * (m + n)) / 2, "added-directions", "You added the numbers plainly. They belong to two directions at a right angle.", `${low} × (${m} + ${n}) / 2 = ${num((low * (m + n)) / 2)}`),
              off(low * sqrt(m * m + n * n), "stopped-early", "The lowest mode has a √2 of its own, since it is 1 by 1. Divide by it.", `${low} × √${m * m + n * n} = ${num(low * sqrt(m * m + n * n))}`),
            ],
            typed: { unit: "Hz", hint: "Compare √(m² + n²) for this mode with the same for the mode 1 by 1." },
            solution: ["Both sides are equal, so the frequency goes as √(m² + n²).", `For ${m} by ${n} that is √(${m * m} + ${n * n}) = √${m * m + n * n} = ${num(sqrt(m * m + n * n), 4)}. For 1 by 1 it is √2 = 1.414.`, `${low} × ${num(sqrt(m * m + n * n), 4)} / 1.414 = ${num(f)} Hz.`],
            sense: `That is ${num(f / low)} times the lowest, no whole number. So the two never fall back into step.`,
            proof: () => (low * equation(1, [1, 1], [m, n])) / equation(1, [1, 1], [1, 1]),
          };
        }
        const [a, b] = r.pick([[0.5, 0.4], [0.4, 0.3], [0.6, 0.4], [0.5, 0.25], [0.8, 0.5], [0.4, 0.2], [0.3, 0.25], [0.6, 0.5]] as const), c = r.pick([80, 100, 120, 140, 160]), pa = m / a, pb = n / b, f = (c / 2) * hypot(pa, pb);
        return {
          question: `The skin of a drum is ${a} m long and ${b} m wide, and waves run on it at ${c} m/s. What is the frequency of the mode with ${many(m, "half wave")} along the length and ${n} across, in Hz?`,
          right: { value: f, why: `(${m}/${a})² + (${n}/${b})² = ${num(pa * pa, 4)} + ${num(pb * pb, 4)}, the root is ${num(hypot(pa, pb), 4)}, and ${c / 2} × ${num(hypot(pa, pb), 4)} = ${num(f)} Hz.` },
          wrong: [
            off((c / 2) * (pa + pb), "added-directions", "You added the two parts plainly. Square them first, add, and take the root.", `${c / 2} × (${num(pa)} + ${num(pb)}) = ${num((c / 2) * (pa + pb))}`),
            off(c * hypot(pa, pb), "loop-is-wave", "The numbers count half waves. So it is c/2 in front of the root.", `${c} × ${num(hypot(pa, pb), 4)} = ${num(c * hypot(pa, pb), 4)}`),
            off((c / 2) * hypot(m / b, n / a), "upside-down", "The sides changed places. Each number belongs to its own side.", `√((${m}/${b})² + (${n}/${a})²) = ${num(hypot(m / b, n / a), 4)}`, `${c / 2} × ${num(hypot(m / b, n / a), 4)} = ${num((c / 2) * hypot(m / b, n / a))} Hz`),
            off((c / 2) * Math.max(pa, pb), "added-directions", "You used one direction alone. The wave is shut in along both."),
          ],
          typed: { unit: "Hz", hint: "How many half waves are there in a meter along each side? Then Pythagoras, and then c/2." },
          solution: [`Along the length there are ${m} / ${a} = ${num(pa)} half waves in a meter, across ${n} / ${b} = ${num(pb)}.`, `Squares: ${num(pa * pa, 4)} + ${num(pb * pb, 4)} = ${num(pa * pa + pb * pb, 4)}. The root is ${num(hypot(pa, pb), 4)}.`, `f = c/2 × ${num(hypot(pa, pb), 4)} = ${c / 2} × ${num(hypot(pa, pb), 4)} = ${num(f)} Hz.`],
          sense: `Along the length alone it would be ${num((c / 2) * pa)}, across alone ${num((c / 2) * pb)}. The answer is more than each and less than both added.`,
          proof: () => equation(c, [a, b], [m, n]),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [room, sides] = r.pick([["A bathroom", [2.5, 2, 2.4]], ["A classroom", [8, 6, 3]], ["A practice room for musicians", [4, 3, 2.5]], ["A small chapel", [12, 8, 6]], ["A shower cabin", [1, 0.8, 2]], ["A living room", [5, 4, 2.5]]] as const), counts = r.pick([[1, 1, 0], [1, 0, 1], [0, 1, 1], [1, 1, 1], [2, 1, 0], [2, 0, 1], [1, 2, 0], [2, 1, 1]] as const);
        const parts = sides.map((s, i) => counts[i] / s), f = 170 * hypot(...parts), used = parts.filter((p) => p > 0);
        return {
          question: `${room} is ${sides[0]} m long, ${sides[1]} m wide and ${sides[2]} m high. Sound goes at 340 m/s. What is the frequency of the mode with ${counts[0]} half ${counts[0] === 1 ? "wave" : "waves"} along the length, ${counts[1]} along the width and ${counts[2]} along the height, in Hz?`,
          right: { value: f, why: `f = 340/2 × √(${used.map((p) => `${num(p, 4)}²`).join(" + ")}) = 170 × ${num(hypot(...parts), 4)} = ${num(f)} Hz.` },
          wrong: [
            off(170 * parts.reduce((s, p) => s + p), "added-directions", "You added the directions plainly. The three parts stand at right angles, so their squares add.", `170 × (${used.map((p) => num(p, 4)).join(" + ")}) = ${num(170 * parts.reduce((s, p) => s + p))}`),
            off(2 * f, "loop-is-wave", "The numbers count half waves. So it is half the speed that stands in front.", `340 × ${num(hypot(...parts), 4)} = ${num(2 * f)}`),
            off(170 * Math.max(...parts), "added-directions", "You used one direction alone. This wave is shut in along the others as well."),
          ],
          typed: { unit: "Hz", hint: "It is the rule for a drum with a third square under the root. A zero adds nothing." },
          solution: [`Half waves in a meter: ${sides.map((s, i) => `${counts[i]} / ${s} = ${num(parts[i], 4)}`).join(", ")}.`, `Square, add and take the root: ${used.map((p) => `${num(p, 4)}²`).join(" + ")} = ${num(hypot(...parts) ** 2, 4)}, and the root is ${num(hypot(...parts), 4)}.`, `f = 340 / 2 × ${num(hypot(...parts), 4)} = ${num(f)} Hz.`],
          sense: f < 100 ? "Such deep modes make the bass boom in some corners and vanish in other places." : "Sing near this note in there, and the room sings with you.",
          proof: () => equation(340, sides, counts),
        };
      }
      if (kind === 1) {
        const long = r.pick([0.4, 0.5, 0.6, 0.8, 1, 1.2]), [p1, p2, d, words] = r.pick([[[3, 1], [1, 2], 8 / 3, "3 by 1 and 1 by 2"], [[4, 1], [2, 2], 4, "4 by 1 and 2 by 2"], [[4, 1], [1, 2], 5, "4 by 1 and 1 by 2"], [[5, 1], [1, 2], 8, "5 by 1 and 1 by 2"], [[4, 1], [3, 2], 7 / 3, "4 by 1 and 3 by 2"]] as const), wide = long / sqrt(d);
        return {
          question: `On a rectangular drum ${long} m long, the modes ${words} happen to have the same frequency. (The first number counts along the length.) How wide is the drum, in meters?`,
          right: { value: wide, why: `(${p1[0]}² − ${p2[0]}²) / a² = (${p2[1]}² − ${p1[1]}²) / b², so (a/b)² = ${num(d, 4)} and b = ${long} / ${num(sqrt(d), 4)} = ${num(wide)} m.` },
          wrong: [
            off(long / d, "grows-evenly", "The root is missing. It is the squares of the sides that compare like this.", `${long} / ${num(d, 4)} = ${num(long / d)}`),
            off(long * sqrt(d) > 1.5 ? long : long * sqrt(d), long * sqrt(d) > 1.5 ? "like-a-string" : "upside-down", long * sqrt(d) > 1.5 ? "On a square drum these two would differ. Put the numbers into the rule and see." : "Then the drum would be wider than long. The mode with many half waves along the length needs the long side for them."),
            off(long * ((p2[1] - p1[1]) / (p1[0] - p2[0])), "added-directions", "You compared the numbers plainly. In the rule each number is squared first.", `${long} × ${p2[1] - p1[1]} / ${p1[0] - p2[0]} = ${num(long * ((p2[1] - p1[1]) / (p1[0] - p2[0])))}`),
          ],
          typed: { unit: "m", hint: "Write (m/a)² + (n/b)² for both modes and set the two equal. Collect what belongs to a on one side." },
          solution: [`Equal frequency means equal sums: ${p1[0] ** 2}/a² + ${p1[1] ** 2}/b² = ${p2[0] ** 2}/a² + ${p2[1] ** 2}/b².`, `Collect: ${p1[0] ** 2 - p2[0] ** 2}/a² = ${p2[1] ** 2 - p1[1] ** 2}/b².`, `So a²/b² = ${p1[0] ** 2 - p2[0] ** 2} / ${p2[1] ** 2 - p1[1] ** 2} = ${num(d, 4)}, and a/b = ${num(sqrt(d), 4)}.`, `b = ${long} / ${num(sqrt(d), 4)} = ${num(wide)} m.`],
          sense: "Two different patterns with one frequency are called degenerate. On this drum they can be mixed in any amounts and still keep one rhythm.",
          proof: () => solve((b) => equation(1, [long, b], p1) - equation(1, [long, b], p2), long * 0.25, long * 0.95),
        };
      }
      const low = r.pick([100, 120, 150, 180, 200, 240]), [m, n] = r.pick([[1, 1], [2, 1], [1, 2], [2, 2]] as const), ratio = r.pick([1.5, 2, 3] as const), c = r.pick([80, 100, 120]);
      // A drum `ratio` times as long as wide: give the lowest mode and ask for another one.
      const [M, N] = m === 1 && n === 1 ? [3, 1] as const : [m, n], f = low * sqrt(((M / ratio) ** 2 + N * N) / (1 / ratio ** 2 + 1));
      return {
        question: `A drum is ${ratio} times as long as it is wide. Waves run on it at ${c} m/s, and its lowest mode is at ${low} Hz. What is the frequency of the mode with ${many(M, "half wave")} along the length and ${N} across, in Hz?`,
        right: { value: f, why: `Count in widths: the sum of the squares is ${num((M / ratio) ** 2, 4)} + ${N * N} here and ${num(1 / ratio ** 2, 4)} + 1 for the lowest. The root of the ratio is ${num(f / low, 4)}, so ${low} × ${num(f / low, 4)} = ${num(f)} Hz.` },
        wrong: [
          off(low * sqrt((M * M + N * N) / 2), "like-a-string", "That is the rule for a square drum. Here one side is longer, and its half waves have more room.", `${low} × √${M * M + N * N} / √2 = ${num(low * sqrt((M * M + N * N) / 2))}`),
          off(low * M * N, "like-a-string", "On a drum the frequency is not just multiplied by the numbers.", `${M * N} × ${low} = ${num(low * M * N)}`),
          off((low * (M / ratio + N)) / (1 / ratio + 1), "added-directions", "You added the two parts plainly. Square them, add, and take the root.", `${low} × ${num(M / ratio + N, 4)} / ${num(1 / ratio + 1, 4)} = ${num((low * (M / ratio + N)) / (1 / ratio + 1))}`),
          off(low * sqrt(((N / ratio) ** 2 + M * M) / (1 / ratio ** 2 + 1)), "upside-down", "The sides changed places. The first number belongs to the long side."),
        ],
        typed: { unit: "Hz", hint: "Call the width 1. Then write √((m/a)² + (n/b)²) for this mode and for 1 by 1, and compare. You do not need the speed." },
        solution: [`Call the width 1, so the length is ${ratio}. The frequency goes as √((m/${ratio})² + n²).`, `Lowest mode: √(${num(1 / ratio ** 2, 4)} + 1) = ${num(sqrt(1 / ratio ** 2 + 1), 4)}.`, `This mode: √(${num((M / ratio) ** 2, 4)} + ${N * N}) = ${num(sqrt((M / ratio) ** 2 + N * N), 4)}.`, `${low} × ${num(sqrt((M / ratio) ** 2 + N * N), 4)} / ${num(sqrt(1 / ratio ** 2 + 1), 4)} = ${num(f)} Hz.`],
        sense: "The speed of the waves is given, but it drops out of a comparison.",
        proof: () => { const wide = solve((b) => equation(c, [ratio * b, b], [1, 1]) - low, 0.05, 5); return equation(c, [ratio * wide, wide], [M, N]); },
      };
    },
  },
  {
    id: "linked", name: "Two linked swingers",
    spot: "Two equal pendulums, carts or swings are joined by a weak link. You are asked for their two rhythms, for how long the trade takes, or how strong the link is.",
    teach: [
      "Two children sit on two equal swings, with a rubber band tied between the seats. If they swing side by side, the band never gets longer, and it is as if it were not there. If they swing against each other, the band is stretched twice as much as each of them moves. It pulls them back harder, and they swing a little faster. These two motions go on forever unchanged. They are the modes.",
      "Now only one child starts. That is half of the first motion plus half of the second: on her side the halves add, on the other side they cancel. Then the faster motion gets ahead. When it is half a swing ahead, all is turned around: now her halves cancel, and the friend has the whole swing. After a whole swing gained, she has it back.",
      "How do you find the modes without guessing? Add the two laws, and the link drops out: the sum swings with ω₀². Subtract them, and the link counts twice: the difference swings with ω₀² + 2s. With ω₀² = 10 and s = 0.5 that is 10 and 11.",
    ],
    see: {
      demo: { plot: "coupled" },
      guess: "The second pendulum starts at 0, and the link has the strength 0.06. Read off after how many swings the first one has it all back. Then guess: with the link at 0.12, twice as strong, does it take longer or shorter?",
      saw: "With 0.06 it takes 17 swings, with 0.12 only 9. A stronger link makes the two rhythms differ more, so they get out of step sooner. If the second pendulum starts at 1 or at −1, nothing is traded at all.",
    },
    plan: [
      "Name the two modes: together and opposite.",
      "Together: ω² = ω₀², the link does nothing. Opposite: ω² = ω₀² + 2s.",
      "Take the root to get each rhythm.",
      "For the trade take the difference of the two rhythms: one whole swing gained and all is back, half a swing and the other one has it.",
      "Keep radians and swings apart: one swing is 2π radians.",
    ],
    say: {
      ask: "You start only one of two linked pendulums. Slowly it comes to rest while the other one swings. Where are the two modes in this?",
      points: ["Starting one is half of the mode together and half of the mode opposite", "On the second pendulum the halves cancel at first", "The opposite mode is a little faster and gets ahead", "When it is half a swing ahead, the halves cancel on the first pendulum instead"],
      model: "Both are there from the start, in equal shares. On the pendulum that I pulled they add, on the other one they cancel. Neither of them ever changes. But the opposite mode is a bit faster. When it has gained half a swing, they cancel on the first pendulum and add on the second. So it looks as if the swinging wandered over, but only the timing of two steady motions has changed.",
    },
    step: "Add them, then subtract them",
    before: { lesson: "beats", what: "how two rhythms that differ a little get in step and out of step" },
    make: (r, level): Made | null => {
      const [both, one] = r.pick([["Two equal pendulums are joined by a weak spring", "pendulum"], ["Two equal swings are joined by a rubber band between the seats", "swing"], ["Two equal carts between two walls are held by springs and joined by a weak one", "cart"], ["Two equal lamps hang on long cords, joined by a rubber band", "lamp"]] as const);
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
            question: `${both}. The two modes have ${num(f1)} and ${num(f2)} swings a second. Only the first ${one} is started. After how many seconds ${whole ? "does it have all of the motion back" : "has the other one got all of the motion, for the first time"}?`,
            right: { value: T, why: `One mode gains ${num(d)} swings a second on the other. ${whole ? "All is as at the start when it is a whole swing ahead" : "All is turned around when it is half a swing ahead"}: ${whole ? 1 : 0.5} / ${num(d)} = ${num(T)} s.` },
            wrong: [
              off(whole ? T / 2 : 2 * T, "half-way", whole ? "At that time the other one has it all. It takes as long again until it comes back." : "At that time the first one has it all back. The other one had it in the middle of this time.", `${whole ? 0.5 : 1} / ${num(d)} = ${num(whole ? T / 2 : 2 * T)} s`),
              off(1 / f1, "rhythm-for-trade", "That is the time of one single swing. The trade takes many of them.", `1 / ${num(f1)} = ${num(1 / f1)} s`),
              off(d, "stopped-early", `That is how many swings one mode gains in a second. How long does it need for ${whole ? "a whole one" : "half a one"}?`, `${num(f2)} − ${num(f1)} = ${num(d)}`),
            ],
            typed: { unit: "s", hint: `How far ahead must the faster mode be${whole ? " for everything to be as it was" : " for the two to change places"}?` },
            solution: ["Starting one alone starts both modes in equal shares.", `The faster one gains ${num(f2)} − ${num(f1)} = ${num(d)} swings in each second.`, whole ? `When it is a whole swing ahead, both are as at the start: 1 / ${num(d)} = ${num(T)} s.` : `When it is half a swing ahead, the shares cancel on the first ${one} and add on the other: 0.5 / ${num(d)} = ${num(T)} s.`],
            sense: `In this time the slower mode makes ${num(f1 * T)} swings and the faster one ${num(f2 * T)}, ${whole ? "one more" : "half a swing more"}.`,
            proof: () => { const w2 = (TAU * f1) ** 2, s = ((TAU * f2) ** 2 - w2) / 2; return trade(w2, s) * (whole ? 1 : 0.5); },
          };
        }
        const w0 = r.pick([4, 9, 10, 16, 20, 25, 36]), s = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5]);
        // The link is called weak, so it must be weak.
        if (s > 0.25 * w0) return null;
        if (kind === 1) {
          const ans = sqrt(w0 + 2 * s);
          return {
            question: `${both}. For one ${one} alone ω₀² = ${w0}, and the link has the strength s = ${s} (all in radians and seconds). At what ω do the two swing in the mode in which they go opposite ways?`,
            right: { value: ans, why: `ω² = ω₀² + 2s = ${w0} + ${num(2 * s)} = ${num(w0 + 2 * s)}, so ω = ${num(ans)} radians a second.` },
            wrong: [
              off(sqrt(w0), "link-once", "That is the mode together, in which the link does nothing. Going opposite ways they stretch it.", `√${w0} = ${num(sqrt(w0))}`),
              off(w0 + 2 * s, "stopped-early", "That is ω². Take the root.", `${w0} + ${num(2 * s)} = ${num(w0 + 2 * s)}`),
              off(sqrt(w0 + s), "link-once", "The link counts twice here. When one is 1 to the left and the other 1 to the right, it is stretched by 2.", `√(${w0} + ${s}) = ${num(sqrt(w0 + s))}`),
              off(sqrt(w0) + 2 * s, "grows-evenly", "The 2s belongs to the squares. Add first, then take the root.", `${num(sqrt(w0))} + ${num(2 * s)} = ${num(sqrt(w0) + 2 * s)}`),
            ],
            typed: { unit: "rad/s", hint: "If one is moved by 1 and the other by −1, how much is the link stretched?" },
            solution: ["In this mode y = −x, so the link is stretched by x − y = 2x.", `The law for the first one becomes: acceleration = −ω₀² x − s × 2x = −(${w0} + ${num(2 * s)}) x.`, `So ω² = ${num(w0 + 2 * s)}, and ω = ${num(ans)} radians a second.`],
            sense: `It is a little faster than the mode together, which has ω = ${num(sqrt(w0))}.`,
            proof: () => PI / 2 / quarter(1, -1, (b) => [-w0 * b.x - s * (b.x - b.y), -w0 * b.y - s * (b.y - b.x)]),
          };
        }
        const x = r.int(-5, 5), y = r.int(-5, 5), first = r.chance(0.6), [me, other] = first ? [x, y] : [y, x], link = -s * (me - other), ans = -w0 * me + link, br = (q: number) => (q < 0 ? `(${num(q)})` : num(q));
        if (x === y || me === 0 || ans === 0) return null;
        return {
          question: `${both}. The laws are: acceleration of x = −${w0} x − ${s === 1 ? "" : `${s} `}(x − y), and the same for y with x and y exchanged. At one moment x = ${num(x)} and y = ${num(y)}. What is the acceleration of ${first ? "x, the first one" : "y, the second one"}?`,
          right: { text: num(ans), value: ans, why: `Its own pull back gives ${num(-w0 * me)}, the link ${num(link)}: together ${num(ans)}.` },
          wrong: [
            { text: num(-w0 * me - link), value: -w0 * me - link, why: `The link pulls the other way. The difference has to be counted from this ${one}: ${num(me)} − ${br(other)} = ${num(me - other)}.`, mistake: "link-once", work: [`${num(-w0 * me)} ${-link < 0 ? "−" : "+"} ${num(Math.abs(link))} = ${num(-w0 * me - link)}`] },
            { text: num(-w0 * me), value: -w0 * me, why: "That is without the link. But the two are not equally far out, so the link pulls or pushes.", mistake: "link-once", work: [`−${w0} × ${br(me)} = ${num(-w0 * me)}`] },
            { text: num(-w0 * me - s * me), value: -w0 * me - s * me, why: `You let the link go by this ${one} alone. But if the other one has moved as well, the link is stretched by the difference of the two.`, mistake: "link-once", work: [`−(${w0} + ${s}) × ${br(me)} = ${num(-w0 * me - s * me)}`] },
          ],
          solution: [`Its own pull back: −${w0} × ${br(me)} = ${num(-w0 * me)}.`, `The link goes by the difference, counted from this ${one}: ${num(me)} − ${br(other)} = ${num(me - other)}. It gives −${s} × ${br(me - other)} = ${num(link)}.`, `Together: ${num(-w0 * me)} ${link < 0 ? "−" : "+"} ${num(Math.abs(link))} = ${num(ans)}.`],
          sense: `The link always works to bring the two closer together. Here it pushes this one ${link > 0 ? "up toward larger" : "down toward smaller"} values, and the other one is ${other > me ? "larger" : "smaller"}.`,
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
            question: `${both}. With radians and seconds, ω₀² = ${w0} and the link has s = ${s}. Only the first ${one} is started. After how many seconds ${whole ? "does it have all of the motion back" : "has the other one got all of the motion, for the first time"}?`,
            right: { value: T, why: `The modes have ω = ${num(w1, 5)} and √${num(w0 + 2 * s)} = ${num(w2, 5)}. ${whole ? "A whole swing gained is 2π" : "Half a swing gained is π"} radians: ${whole ? "6.28" : "3.14"} / ${gain} = ${num(T)} s.` },
            wrong: [
              off(1 / ((whole ? 1 : 2) * (w2 - w1)), "stopped-early", whole ? "That is the time in which the faster one gains one radian. A whole swing is 2π radians." : "That is the time in which the faster one gains half a radian. Half a swing is π radians.", `${whole ? 1 : 0.5} / ${gain} = ${num(1 / ((whole ? 1 : 2) * (w2 - w1)))}`),
              off(whole ? T / 2 : T * 2, "half-way", whole ? "At that time the other one has it all." : "At that time the first one has it all back.", `${whole ? "3.14" : "6.28"} / ${gain} = ${num(whole ? T / 2 : T * 2)} s`),
              off((whole ? TAU : PI) / (sqrt(w0 + s) - w1), "link-once", "In the mode with opposite swings the link is stretched twice, so it is 2s and not s.", `√(${w0} + ${s}) = ${num(sqrt(w0 + s), 5)}`, `${whole ? "6.28" : "3.14"} / ${num(round(sqrt(w0 + s), 5) - round(w1, 5), 4)} = ${num((whole ? TAU : PI) / (sqrt(w0 + s) - w1))} s`),
              off((whole ? TAU : PI) / (2 * s), "grows-evenly", "2s is the difference of the squares. The rhythms are the roots, so take these first.", `${whole ? "6.28" : "3.14"} / ${num(2 * s)} = ${num((whole ? TAU : PI) / (2 * s))}`),
            ],
            typed: { unit: "s", hint: "First the two rhythms, each as a root. Then: how many radians must the faster one gain?" },
            solution: [`Together: ω² = ${w0}, so ω = ${num(w1, 5)}. Opposite: ω² = ${w0} + 2 × ${s} = ${num(w0 + 2 * s)}, so ω = ${num(w2, 5)}.`, `The faster mode gains ${num(w2, 5)} − ${num(w1, 5)} = ${gain} radians in each second.`, whole ? "All is as at the start when it has gained a whole swing, 2π = 6.28 radians." : "The two have changed places when it has gained half a swing, π = 3.14 radians.", `${whole ? "6.28" : "3.14"} / ${gain} = ${num(T)} s.`],
            sense: `One single swing takes 6.28 / ${num(w1)} = ${num(TAU / w1)} s. The trade is much slower, because the link is weak.`,
            proof: () => trade(w0, s) * (whole ? 1 : 0.5),
          };
        }
        if (kind === 1) {
          const w1 = r.pick([2, 3, 4, 5]), w2 = round(w1 + r.pick([0.1, 0.2, 0.3, 0.4, 0.5]), 4), s = (w2 * w2 - w1 * w1) / 2;
          return {
            question: `${both}. Side by side they swing with ω = ${w1} radians a second, against each other with ω = ${num(w2)}. How strong is the link? Give s, the number in acceleration of x = −ω₀² x − s (x − y).`,
            right: { value: s, why: `ω₀² = ${w1 * w1} and ω₀² + 2s = ${num(w2 * w2)}. So 2s = ${num(w2 * w2 - w1 * w1)} and s = ${num(s)}.` },
            wrong: [
              off(2 * s, "link-once", "That is 2s. In the mode with opposite swings the link counts twice.", `${num(w2 * w2)} − ${w1 * w1} = ${num(2 * s)}`),
              off((w2 - w1) / 2, "grows-evenly", "You used the rhythms themselves. In the law it is their squares.", `(${num(w2)} − ${w1}) / 2 = ${num((w2 - w1) / 2)}`),
              off((w2 - w1) ** 2 / 2, "grows-evenly", "You squared the difference. First square each one, then take the difference.", `(${num(w2)} − ${w1})² / 2 = ${num((w2 - w1) ** 2 / 2)}`),
            ],
            typed: { unit: "", hint: "Square both rhythms. What does the link add in the second mode?" },
            solution: [`Side by side the link does nothing: ω₀² = ${w1}² = ${w1 * w1}.`, `Against each other it counts twice: ω₀² + 2s = ${num(w2)}² = ${num(w2 * w2)}.`, `The difference is 2s = ${num(w2 * w2 - w1 * w1)}, so s = ${num(s)}.`],
            sense: `Next to the ${w1 * w1} from the ${one} itself the link is weak, so the trade is slow.`,
            proof: () => solve((q) => PI / 2 / quarter(1, -1, (b) => [-w1 * w1 * b.x - q * (b.x - b.y), -w1 * w1 * b.y - q * (b.y - b.x)]) - w2, 0.01, 6),
          };
        }
        const [start, right, why, bad] = r.pick([
          ["both are pulled out equally far to the same side and let go together", "Nothing is traded. Both swing on as if there were no link", "Only the mode together is started. The link is never stretched.", "together"],
          ["the two are pulled out equally far to opposite sides and let go together", "Nothing is traded. Both swing on, a little faster than alone", "Only the mode with opposite swings is started. The link is stretched each time and helps to pull them back.", "opposite"],
          ["only the first one is pulled out, and the second is at rest", "The swinging goes over to the second one completely, and then comes back", "Both modes are started in equal shares, and they get out of step and in step again.", "one"],
          ["the first one is pulled out by 10 cm and the second by 5 cm to the same side", "A part of the swinging goes to and fro, but neither of them ever loses all of it", "Both modes are started, but in unequal shares, 7.5 and 2.5. So they never cancel completely.", "uneven"],
        ] as const);
        const all = ["Nothing is traded. Both swing on as if there were no link", "Nothing is traded. Both swing on, a little faster than alone", "The swinging goes over to the second one completely, and then comes back", "A part of the swinging goes to and fro, but neither of them ever loses all of it"];
        const wrongWhy: Record<string, [string, string]> = {
          [all[0]]: ["link-once", bad === "opposite" ? "Nothing is traded, that is true. But the link is stretched here, and it makes them faster." : "That needs both to start equally. Then the link would never be stretched."],
          [all[1]]: ["link-once", bad === "together" ? "Nothing is traded, that is true. But the link is not stretched at all here, so it cannot help." : "That needs them to start as mirror images, equally far to opposite sides."],
          [all[2]]: ["one-mode-only", bad === "uneven" ? "For a complete trade both modes must have equal shares. Here one is larger." : "For a trade two modes must get out of step. Here only one of them is there."],
          [all[3]]: ["endless-modes", bad === "one" ? "The two shares are equal here, so at one moment they do cancel completely." : "This is a pure mode, not a mixture. In a mode every part keeps its own width forever."],
        };
        return {
          question: `${both}. ${capital(start)}. What happens in the next minutes, if friction is very small?`,
          right: yes(right, why),
          wrong: all.filter((a) => a !== right).map((a) => not(a, wrongWhy[a][0], wrongWhy[a][1])),
          solution: ["Any start is a mixture of two modes, together and opposite. The share together is half of x + y, the share opposite half of x − y.", why, `So: ${right.charAt(0).toLowerCase()}${right.slice(1)}.`],
          sense: "Only a start with both modes in it can trade anything, since a trade is two rhythms getting out of step.",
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
          question: `Two unequal pendulums are linked. Their laws are: acceleration of x = −${a} x − ${num(s)} (x − y), and acceleration of y = −${num(b)} y − ${num(s)} (y − x). Now adding and subtracting does not help. Put in x = A cos ω t and y = B cos ω t. What is ω² for the ${slow ? "slower" : "faster"} of the two modes?`,
          right: { value: W, why: `(${num(a + s)} − ω²)(${num(b + s)} − ω²) = ${num(s)}² = ${num(s * s)}. This holds for ω² = ${num(mid - root)} and ${num(mid + root)}.` },
          wrong: [
            off(slow ? a : b, "one-mode-only", "That is one pendulum by itself. With the link both move, and the rhythm is shared."),
            off(slow ? a + s : b + s, "link-once", "That holds if the other pendulum were held still. But it swings along.", `${slow ? a : num(b)} + ${num(s)} = ${num(slow ? a + s : b + s)}`),
            off(slow ? mid + root : mid - root, "stopped-early", `That is the ${slow ? "faster" : "slower"} mode. The question asks for the other one.`),
            off(slow ? a + half : a + half + 2 * s, "like-a-string", "You used the rule for two equal pendulums, with the average of the two. For unequal ones the modes are shifted further apart.", slow ? `(${a} + ${num(b)}) / 2 = ${num(a + half)}` : `${num(a + half)} + 2 × ${num(s)} = ${num(a + half + 2 * s)}`),
          ],
          typed: { unit: "", hint: "Each law gives one line with A and B. Multiply the two lines together, and A and B drop out." },
          solution: [
            `Put the swing in and collect: (${num(a + s)} − ω²) A = ${num(s)} B, and (${num(b + s)} − ω²) B = ${num(s)} A.`,
            `Multiply the two lines and divide by A B: (${num(a + s)} − ω²)(${num(b + s)} − ω²) = ${num(s * s)}.`,
            `Let ω² = ${num(mid)} + z, counted from the middle of the two. Then (−${num(half)} − z)(${num(half)} − z) = z² − ${num(half * half)} = ${num(s * s)}.`,
            `So z² = ${num(root * root)}, z = ±${num(root)}, and ω² is ${num(mid - root)} or ${num(mid + root)}. The ${slow ? "slower" : "faster"} mode has ${num(W)}.`,
          ],
          sense: `In this mode B / A = (${num(a + s)} − ${num(W)}) / ${num(s)} = ${num(B)}: the two swing ${B > 0 ? "the same way" : "opposite ways"}, but not equally far.`,
          proof: () => { const t = quarter(1, B, (q) => [-a * q.x - s * (q.x - q.y), -b * q.y - s * (q.y - q.x)]); return (PI / 2 / t) ** 2; },
        };
      }
      if (kind === 1) {
        const m = r.pick([0.2, 0.25, 0.4, 0.5, 1, 2]), K = r.pick([4, 5, 8, 10, 16, 20, 25, 40]), J = r.pick([1, 2, 3, 4, 5, 8]), apart = r.chance(0.65), w = sqrt((K + (apart ? 2 * J : 0)) / m), f = w / TAU;
        if (J > K * 0.6) return null;
        return {
          question: `Two carts of ${num(m)} kg each stand on a track. Each is tied to the wall on its side by a spring of ${K} N/m, and a spring of ${J} N/m joins them. How many times a second do they swing in the mode in which they move ${apart ? "opposite ways" : "side by side"}?`,
          right: { value: f, why: `${apart ? `The middle spring is stretched twice, so each cart feels ${K} + 2 × ${J} = ${K + 2 * J} N/m` : `The middle spring keeps its length, so each cart feels only ${K} N/m`}. ω = √(${apart ? K + 2 * J : K} / ${num(m)}) = ${num(w)}, and divided by 2π that is ${num(f)}.` },
          wrong: [
            off(w, "stopped-early", "That is in radians a second. One swing is 2π radians.", `√(${apart ? K + 2 * J : K} / ${num(m)}) = ${num(w)}`),
            off(sqrt((apart ? K + J : K + 2 * J) / m) / TAU, "link-once", apart ? "The middle spring counts twice: when each cart moves by 1, it gets 2 longer or shorter." : "Side by side the middle spring keeps its length, so it does nothing.", `√(${apart ? K + J : K + 2 * J} / ${num(m)}) / 6.28 = ${num(sqrt((apart ? K + J : K + 2 * J) / m) / TAU)}`),
            off((K + (apart ? 2 * J : 0)) / m / TAU, "grows-evenly", "The root is missing. Stiffness divided by mass is ω².", `${apart ? K + 2 * J : K} / ${num(m)} / 6.28 = ${num((K + (apart ? 2 * J : 0)) / m / TAU)}`),
          ],
          typed: { unit: "times a second", hint: "How much longer does the middle spring get when each cart moves by 1 in this mode? How hard is one cart pulled back then?" },
          solution: [apart ? "Let each cart move by 1, in opposite directions. Its own spring changes by 1, the middle one by 2." : "Let each cart move by 1, in the same direction. Its own spring changes by 1, the middle one not at all.", `So one cart is pulled back with ${apart ? `${K} + 2 × ${J} = ${K + 2 * J}` : K} N for each meter.`, `ω² = ${apart ? K + 2 * J : K} / ${num(m)} = ${num(w * w)}, and ω = ${num(w)} radians a second.`, `Divided by 2π: ${num(f)} swings a second.`],
          sense: apart ? `Side by side it would be ${num(sqrt(K / m) / TAU)}, a little slower.` : `Against each other it would be ${num(sqrt((K + 2 * J) / m) / TAU)}, a little faster.`,
          proof: () => 1 / (4 * quarter(1, apart ? -1 : 1, (q) => [(-K * q.x - J * (q.x - q.y)) / m, (-K * q.y - J * (q.y - q.x)) / m])),
        };
      }
      const f1 = r.pick([0.4, 0.5, 0.6, 0.8]), d = r.pick([0.01, 0.02, 0.025, 0.04, 0.05]), A = r.pick([6, 8, 10, 12, 20]), [share, words] = r.pick([[1 / 6, "a sixth"], [1 / 4, "a quarter"], [1 / 3, "a third"]] as const), T = share / d, second = r.chance(0.4), ans = A * (second ? sin(PI * share) : Math.cos(PI * share));
      return {
        question: `${both}. The two modes have ${num(f1)} and ${num(round(f1 + d, 4))} swings a second. The first ${one} is pulled out by ${A} cm and let go, the second is at rest. How wide does the ${second ? "second" : "first"} one swing ${num(T)} seconds later, in centimeters to each side?`,
        right: { value: ans, why: `The faster mode is now ${num(d)} × ${num(T, 4)} = ${num(share, 4)} of a swing ahead, ${num(360 * share)}°. Two arrows of ${A / 2} cm at this angle make ${num(ans)} cm.` },
        wrong: [
          off(second ? A * 2 * share : A * (1 - 2 * share), "grows-evenly", "You let the width change evenly until the trade is done. But two arrows that turn against each other change their sum slowly at first and then faster.", `${A} × ${num(second ? 2 * share : 1 - 2 * share, 4)} = ${num(second ? A * 2 * share : A * (1 - 2 * share))}`),
          off(second ? A * Math.cos(PI * share) : A * sin(PI * share), "stopped-early", `That is how wide the ${second ? "first" : "second"} one swings at that moment.`),
          off(A / 2, "one-mode-only", "That is the share of one mode alone. Both are in the motion, and what counts is how they add."),
        ],
        typed: { unit: "cm", hint: `Each mode is an arrow of ${A / 2} cm. How far has the faster one turned ahead by now? How long is the ${second ? "difference" : "sum"} of the two arrows?` },
        solution: [`The start is ${A / 2} cm of the mode together and ${A / 2} cm of the mode opposite. On the first ${one} they add, on the second they are taken from each other.`, `In ${num(T)} s the faster mode gains ${num(d)} × ${num(T, 4)} = ${num(share, 4)}, ${words} of a swing. That is ${num(360 * share)}°.`, second ? `Two arrows of ${A / 2} cm with ${num(360 * share)}° between them have a difference of 2 × ${A / 2} × sin ${num(180 * share)}° = ${num(ans)} cm.` : `Two arrows of ${A / 2} cm with ${num(360 * share)}° between them add to 2 × ${A / 2} × cos ${num(180 * share)}° = ${num(ans)} cm.`],
        sense: `The other one swings ${num(second ? A * Math.cos(PI * share) : A * sin(PI * share))} cm wide at this time. The squares of the two add to ${A}², so no energy is lost.`,
        proof: () => { const p = TAU * f1 * T, q = TAU * (f1 + d) * T, sign = second ? -1 : 1; return hypot((A / 2) * (Math.cos(p) + sign * Math.cos(q)), (A / 2) * (sin(p) + sign * sin(q))); },
      };
    },
  },
  {
    id: "mixture", name: "Every motion is a mixture of modes",
    spot: "You are asked how many modes something has, which of them a touch or a pluck leaves, how much of each is in a start, or what a mixture looks like later.",
    teach: [
      "A paint shop has only a few pots of basic color, and mixes every shade out of them. A chain with three beads has three pots: three patterns, each with one steady rhythm. You can start the chain in endless ways, but every one of them is so much of the first, so much of the second and so much of the third.",
      "Why three? Count what you are free to choose. Each bead can be moved by itself, so you choose three places. Three amounts are just enough to match them. Two beads would need two patterns, and fifty beads fifty. A bead that can go up and down and also to and fro counts twice.",
      "Finding the amounts is easy for two equal pendulums. Pull them to 7 and 3. Half the sum, 5, is the part together. Half the difference, 2, is the part opposite. Check: 5 + 2 = 7 and 5 − 2 = 3.",
      "And after the start each part goes its own way as if the others were not there. So you can take one out. Touch a string at a place, and every mode that moves there dies. A mode that has a still point there does not notice you.",
    ],
    see: {
      demo: { plot: "mixmodes" },
      guess: "The first mode is mixed with some of the second and third. Guess what the string looks like after half a cycle of the lowest mode. Is it the start turned upside down, or something else? Then move the time to 0.5.",
      saw: "It is upside down and also exchanged left for right. The first and third mode have turned over by then, but the second has made a whole cycle and is as at the start. After one full cycle all three are back, and so is the shape.",
    },
    plan: [
      "To count modes, count every separate way in which something can move.",
      "To find amounts for two equal partners: half the sum is together, half the difference is opposite.",
      "For a touch or a pluck ask of each mode: does it move at this place or stand still?",
      "For later times let each mode run by itself, and add at the end.",
      "Check the sum against the start.",
    ],
    say: {
      ask: "You touch a guitar string lightly in the middle just after the pluck, and it goes on sounding, but higher. How can that be?",
      points: ["The pluck started many modes at once", "Those that move in the middle are stopped by the finger", "Modes 2, 4, 6 have a still point there and go on", "The lowest of them has twice the frequency"],
      model: "The pluck has started many modes at once. My finger stops all those that move at the middle, that is the first, the third, the fifth and so on. But the second, the fourth and the other even ones stand still just there. They do not notice the finger and go on. The lowest one left is the second, with twice the frequency, so I hear the note an octave higher.",
    },
    step: "Every motion is a mixture",
    before: { lesson: "linear-systems", what: "why motions may be added when the pull back goes with the distance" },
    make: (r, level): Made | null => {
      /** Counts the steady rhythms of a row of equal beads between walls: how often the condition for a mode changes its sign when the rhythm is raised. */
      const rhythms = (n: number) => { const test = (w: number) => { let a = 1, b = 2 - w; for (let i = 1; i < n; i++) [a, b] = [b, (2 - w) * b - a]; return b; }; let count = 0; for (let w = 0.0007; w < 4; w += 0.002) if (test(w) > 0 !== test(w + 0.002) > 0) count++; return count; };
      const place = (a: number, b: number) => `${a}/${b}`;
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [what, n, ways, how] = r.pick([
            ["equal carts stand in a row on a track, joined by springs and tied to a wall at each end. They can move only along the track", r.int(2, 9), 1, "along the track"], ["small beads sit on a stretched string. They can move only up and down", r.int(2, 9), 1, "up and down"], ["small beads sit on a stretched string. Each can move up and down and also to and fro", r.int(2, 7), 2, "up and down, and to and fro"],
            ["equal weights hang one below the other on one light string. They swing only from left to right", r.int(2, 6), 1, "from left to right"], ["pendulums hang in a row, linked by weak springs. Each can swing along the row and across it", r.int(2, 7), 2, "along the row, and across it"], ["heavy balls on smooth ice are joined by springs, and the outer ones are tied to the walls of the rink. Each can slide in any direction on the ice", r.int(3, 6), 2, "to the north or south, and to the east or west"],
          ] as const), total = n * ways, words = ["", "", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"][n];
          return {
            question: `${words} ${what}. How many modes do they have?`,
            right: { value: total, why: `One mode for each separate way to move: ${ways === 1 ? `${n} things with one way each` : `${n} things with two ways each, ${n} × 2`} = ${total}.` },
            wrong: [
              off(1, "one-mode-only", "That would mean that they can swing in one way only. But they can also move against each other."),
              ways === 2 ? off(n, "one-mode-only", "You counted one way for each. Here each one has two separate ways to move.") : off(2 * n, "endless-modes", "To start them you choose places and speeds, two numbers for each. But each mode also takes two, its size and its timing."),
            ],
            typed: { unit: "modes", hint: "In how many separate ways can each of them move? Add these up for all." },
            solution: [`Each of them can move ${how}. That is ${ways === 1 ? "one way" : "two separate ways"}.`, `Together there are ${ways === 1 ? `${n}` : `${n} × 2 = ${total}`} places to choose at the start.`, `The same number of patterns is needed to match every start, so there are ${total} modes.`],
            sense: "The number of ways to move them is endless, but each is a mixture of these few.",
            proof: () => ways * rhythms(n),
          };
        }
        if (kind === 1) {
          const p = r.int(-6, 9), q = r.int(-6, 6), x = p + q, y = p - q, together = r.chance(0.5), ans = Math.abs(together ? p : q), what = r.pick(["pendulums", "carts", "swings", "lamps on cords"]);
          if (!p || !q || Math.abs(p) === Math.abs(q)) return null;
          const br = (n: number) => (n < 0 ? `(${num(n)})` : num(n)), side = (n: number) => (n === 0 ? "left at rest" : `pulled ${many(Math.abs(n), "centimeter")} to the ${n > 0 ? "right" : "left"}`);
          return {
            question: `Of two equal linked ${what} the first is ${side(x)} and the second ${y === 0 ? "is " : ""}${side(y)}. Then both are let go. How wide does each swing in the mode ${together ? "in which they go together" : "in which they go opposite ways"}, in centimeters?`.replace("the second pulled", "the second is pulled"),
            right: { value: ans, why: `${together ? "Together: half the sum" : "Opposite: half the difference"}, (${num(x)} ${together ? "+" : "−"} ${br(y)}) / 2 = ${num(together ? p : q)}${(together ? p : q) < 0 ? `, so ${ans} cm` : ""}.` },
            wrong: [
              off(Math.abs(together ? q : p), "one-mode-only", `That is the other mode, the one ${together ? "with opposite swings" : "together"}.`, `(${num(x)} ${together ? "−" : "+"} ${br(y)}) / 2 = ${num(together ? q : p)}`),
              off(2 * ans, "half-way", `That is the whole ${together ? "sum" : "difference"}. In the mode each of the two carries half of it.`, `${num(x)} ${together ? "+" : "−"} ${br(y)} = ${num(2 * (together ? p : q))}`),
              off(Math.abs(x), "one-mode-only", "That is how far the first one was pulled. It is a mixture of both modes."),
            ].filter(above),
            typed: { unit: "cm", hint: "Call the shares P and Q: P + Q must be the first one, P − Q the second. Right counts as plus." },
            solution: [`With right as plus, the first is at ${num(x)} and the second at ${num(y)}.`, "Let P be the share together and Q the share opposite. Then P + Q is the first and P − Q the second.", `Add and halve: P = ${num(p)}. Take away and halve: Q = ${num(q)}. So this mode swings ${ans} cm wide.`],
            sense: `Check: ${num(p)} ${q < 0 ? "−" : "+"} ${Math.abs(q)} = ${num(x)} and ${num(p)} ${q < 0 ? "+" : "−"} ${Math.abs(q)} = ${num(y)}.`,
            proof: () => { for (let P = -20; P <= 20; P++) for (let Q = -20; Q <= 20; Q++) if (P + Q === x && P - Q === y) return Math.abs(together ? P : Q); return 0; },
          };
        }
        const n = r.int(2, 6), at = r.pick(["middle", "third", "quarter"] as const), k = { middle: 2, third: 3, quarter: 4 }[at], lives = n % k === 0, what = r.pick(["guitar", "violin", "cello", "harp"]);
        return {
          question: `The string of a ${what} swings only in its mode number ${n}. You touch it very lightly ${at === "middle" ? "at its exact middle" : `at a ${at} of its length from one end`} and take the finger away again. What happens?`,
          right: lives ? yes("It goes on swinging as before", `Mode ${n} has a still point there. It does not move where you touch it.`) : yes("It stops", `Mode ${n} moves at this place, so your finger takes its energy away.`),
          wrong: [
            lives ? not("It stops", "one-mode-only", "Your finger can only stop what moves under it. At this place the string stands still anyway.") : not("It goes on swinging as before", "one-mode-only", `Then the place would have to be a still point. ${n === 2 ? "The only one of mode 2 is in the middle" : `Those of mode ${n} are at 1/${n}, 2/${n}${n > 3 ? " and so on" : ""} of the length`}.`),
            not("It changes over to a higher mode", "one-mode-only", "Modes do not turn into each other. Each one keeps its rhythm or dies. What sounds after a touch was there before."),
          ],
          solution: [`Mode ${n} has ${n} loops. Its still points divide the length into ${n} equal parts.`, `The place at 1/${k} is a still point only if ${n} can be divided by ${k}.`, lives ? `${n} / ${k} = ${n / k}, a whole number. So it stands still there and does not feel the finger.` : `${n} / ${k} is no whole number. So the string moves there, and the finger stops it.`],
          sense: "Players use this to pick out single high notes of a string.",
          proof: () => (Math.abs(sin((n * PI) / k)) < 1e-9 ? "It goes on swinging as before" : "It stops"),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [a, b] = r.pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5]] as const), f = r.pick([82.4, 98, 110, 147, 196, 220, 247, 330]), ans = b * f, what = f > 190 && r.chance(0.4) ? "violin" : "guitar";
          return {
            question: `You pluck a ${what} string whose lowest mode has ${num(f)} Hz. Then you touch it very lightly at ${place(a, b)} of its length from one end and take the finger away. What is the lowest frequency that is still in it, in Hz?`,
            right: { value: ans, why: `Only modes with a still point at ${place(a, b)} live on: ${b}, ${2 * b}, ${3 * b} and so on. The lowest is ${b} × ${num(f)} = ${num(ans)} Hz.` },
            wrong: [
              off(f, "one-mode-only", "The lowest mode moves at every place of the string. So your finger has stopped it."),
              off((f * b) / a, a === 1 ? "stopped-early" : "wrong-ends", "You went by the length on one side of the finger. But the whole string goes on swinging, on both sides, and both must fit.", `${num(f)} / (${a}/${b}) = ${num((f * b) / a)}`),
              off((f * b) / (b - a), "wrong-ends", "You took the longer piece as if the finger pressed the string down. It only touched it, and the whole string goes on swinging.", `${num(f)} / (${b - a}/${b}) = ${num((f * b) / (b - a))}`),
              off(b * b * f, "grows-evenly", "Nothing is squared on a string. Mode number n has n times the lowest frequency.", `${b * b} × ${num(f)} = ${num(b * b * f)}`),
            ],
            typed: { unit: "Hz", hint: "Which modes have a still point at this very place?" },
            solution: [`Mode n has its still points at 1/n, 2/n, 3/n of the length and so on.`, `One of them is at ${place(a, b)} if n is ${b}, ${2 * b}, ${3 * b} and so on. All others move there and are stopped.`, `The lowest one left is mode ${b}: ${b} × ${num(f)} = ${num(ans)} Hz.`],
            sense: a > 1 ? `It is the same note as after a touch at 1/${b}.` : "Guitar players call these notes harmonics or flageolets.",
            proof: () => { for (let n = 1; n < 40; n++) if (Math.abs(sin((n * PI * a) / b)) < 1e-9) return n * f; return 0; },
          };
        }
        if (kind === 1) {
          const x = r.int(-9, 12), y = r.int(-9, 12), second = r.chance(0.5), ans = Math.abs(second ? x : y), p = (x + y) / 2, q = (x - y) / 2;
          if (x === y || Math.abs(x) === Math.abs(y) || !x || !y || p === 0) return null;
          return {
            question: `Two equal linked pendulums are pulled aside and let go, the first to ${num(x)} cm, the second to ${num(y)} cm (right is plus). After a while the faster mode is just half a swing ahead of the slower one. How wide does the ${second ? "second" : "first"} one swing then, in centimeters?`,
            right: { value: ans, why: `The mode opposite, ${num(q)}, has turned its sign against the other. So the first now has ${num(p)} ${-q < 0 ? "−" : "+"} ${num(Math.abs(q))} = ${num(y)} and the second ${num(x)}. They have changed places.` },
            wrong: [
              off(Math.abs(second ? y : x), "one-mode-only", "That was its width at the start. Since then the two modes have got out of step."),
              off(Math.abs(p), "one-mode-only", "That is the mode together alone. The mode opposite is still there as well.", `(${num(x)} ${y < 0 ? "−" : "+"} ${Math.abs(y)}) / 2 = ${num(p)}`),
              off(Math.abs(x + y), "half-way", "That is twice the mode together. Halve it to get the share, and then the mode opposite still has to be counted.", `${num(x)} ${y < 0 ? "−" : "+"} ${Math.abs(y)} = ${num(x + y)}`),
            ].filter(above),
            typed: { unit: "cm", hint: "Split the start into the two modes. What does half a swing do to the sign of the faster one?" },
            solution: [`Split the start: together ${num(p)}, opposite ${num(q)}. Check: ${num(p)} ${q < 0 ? "−" : "+"} ${num(Math.abs(q))} = ${num(x)}.`, "Half a swing ahead means that the mode opposite now has the other sign, compared with the mode together.", `First: ${num(p)} ${-q < 0 ? "−" : "+"} ${num(Math.abs(q))} = ${num(y)}. Second: ${num(p)} ${q < 0 ? "−" : "+"} ${num(Math.abs(q))} = ${num(x)}.`, `So the ${second ? "second" : "first"} swings ${ans} cm wide.`],
            sense: "The two have exchanged their widths. That is the trade, for any start and not only when one is at rest.",
            proof: () => { const f1 = 0.5, d = 0.02, t = 0.5 / d, w = (a: number, b: number) => hypot(a * Math.cos(TAU * f1 * t) + b * Math.cos(TAU * (f1 + d) * t), a * sin(TAU * f1 * t) + b * sin(TAU * (f1 + d) * t)); return second ? w(p, -q) : w(p, q); },
          };
        }
        const n = r.pick([3, 5, 6, 10, 20, 50, 100]), what = r.pick(["beads on a string that can move only up and down", "pendulums in a row, joined by weak springs, swinging only along the row", "carts on a track, joined by springs"]), pull = r.pick(["You pull a few of them aside in some odd way", "You give one of them in the middle a knock", "You pull each of them to some place that you like"]);
        return {
          question: `Take ${n} equal ${what}. ${pull} and let go. What can be said about the motion that follows, without friction?`,
          right: yes(`It is a mixture of ${n} steady patterns, each with its own rhythm`, `Each of them can be moved by itself, so there are ${n} modes, and some mixture of them fits any start.`),
          wrong: [
            not("It is one steady pattern in which all swing in the same rhythm", "one-mode-only", "That happens only when the start is just the shape of one mode. An odd start never is."),
            not("It is a new mode, because no one has started them like this before", "endless-modes", "In a mode all parts swing in one and the same rhythm. Here they do not. It is a mixture of the old ones."),
            not("After a while only the lowest of the patterns is left", "one-mode-only", "With friction the high ones often die first. Without friction every mode keeps its size forever."),
          ],
          solution: [`There are ${n} things, and each can move in one way. So there are ${n} modes.`, `To start them you choose ${n} places and ${n} speeds. The ${n} modes have ${n} sizes and ${n} timings to set. So some mixture fits.`, "After that Newton's law leaves no choice: the motion must go on as this mixture does."],
          sense: "The motion may look wild, but nothing in it is new. It is only a few simple motions on top of each other.",
          proof: () => `It is a mixture of ${rhythms(Math.min(n, 20)) === Math.min(n, 20) ? n : 0} steady patterns, each with its own rhythm`,
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const a1 = r.int(2, 9), a2 = r.not(-6, 6, [0]), a3 = r.int(-4, 4), [t, words, c] = r.pick([[0.5, "half a cycle", [-1, 1, -1]], [0.25, "a quarter of a cycle", [0, -1, 0]], [1, "one full cycle", [1, 1, 1]], [1.5, "one and a half cycles", [-1, 1, -1]]] as const), [spot, s] = r.pick([["the middle", [1, 0, -1]], ["a sixth of the length from the left end", [0.5, sqrt(0.75), 1]], ["five sixths of the length from the left end", [0.5, -sqrt(0.75), 1]]] as const);
        const sizes = [a1, a2, a3], parts = sizes.map((a, i) => a * c[i] * s[i]), ans = parts.reduce((x, y) => x + y), start = sizes.reduce((x, a, i) => x + a * s[i], 0), noTurn = sizes.reduce((x, a, i) => x + a * c[0] * s[i], 0);
        if (Math.abs(ans) < 0.05 || a3 === 0) return null;
        const X = spot === "the middle" ? 0.5 : spot.startsWith("a sixth") ? 1 / 6 : 5 / 6, tell = (q: number) => `${num(q)} mm`;
        return {
          question: `A string starts from rest as a mixture: ${a1} mm of mode 1, ${num(a2)} mm of mode 2 and ${num(a3)} mm of mode 3. (Each is the height of its first loop, with up as plus.) How high is the string at ${spot} after ${words} of the lowest mode?`,
          right: yes(tell(ans), `Compared with the start, modes 1, 2 and 3 are then at ${c.map((q) => num(q)).join(", ")}. At this place their shapes have ${s.map((q) => num(q)).join(", ")}. The sum is ${num(ans)} mm.`),
          wrong: [
            ...(Math.abs(start - ans) > 0.05 ? [not(tell(start), "stopped-early", "That was the height at the start. Each mode has moved on since then.")] : []),
            ...(Math.abs(noTurn - ans) > 0.05 && Math.abs(noTurn - start) > 0.05 ? [not(tell(noTurn), "one-mode-only", "You let all modes run in the rhythm of the first. Mode 2 is twice as fast and mode 3 three times.")] : []),
            ...[a1 * c[0] * s[0], -ans, sizes.reduce((x, a, i) => x + a * c[i], 0), a1 + a2 + a3].filter((q, i, l) => Math.abs(q - ans) > 0.05 && Math.abs(q - start) > 0.05 && Math.abs(q - noTurn) > 0.05 && l.findIndex((z) => Math.abs(z - q) < 0.05) === i).slice(0, 2).map((q) => Math.abs(q - a1 * c[0] * s[0]) < 1e-9 ? not(tell(q === 0 ? 0 : q), "one-mode-only", "That is mode 1 alone. The others are there as well.") : Math.abs(q + ans) < 1e-9 ? not(tell(q), "half-way", "The sign is wrong. Look at each mode: has it turned over by now, or is it back?") : not(tell(q === 0 ? 0 : q), "stopped-early", "The amounts are the largest heights of each mode. At this place each shape has only a part of that, with its own sign.")),
          ],
          solution: [`Time: after ${words} of mode 1, mode 2 has made twice as many and mode 3 three times as many. So, compared with their start, they stand at ${c.map((q) => num(q)).join(", ")}.`, `Place: at ${spot} the three sine shapes have the heights ${s.map((q) => num(q)).join(", ")}.`, `Multiply for each mode: amount × time × place gives ${parts.map((q) => num(q === 0 ? 0 : round(q, 6), 4)).join(", ")}.`, `Add them: ${num(ans)} mm.`],
          sense: "Each mode runs as if the others were not there. Only at the end are they added.",
          proof: () => { const y = (x: number, T: number) => sizes.reduce((q, a, i) => q + a * sin((i + 1) * PI * x) * Math.cos(TAU * (i + 1) * T), 0); return tell(round(y(X, t), 9)); },
        };
      }
      if (kind === 1) {
        const p = r.int(1, 6), q = r.not(-5, 5, [0]), s = r.not(-4, 4, [0]), x = [p + q + s, 2 * p - 2 * s, p - q + s] as const;
        const which = r.int(1, 2), ans = which === 1 ? q : p + s;
        if (x.some((n) => n === 0) || ans === 0 || Math.abs(q) === Math.abs(p + s)) return null;
        return {
          question: which === 1 ? `Three equal beads sit on a stretched string at equal distances. In one of the modes the middle bead rests while the outer two swing opposite ways, equally far. The beads are pulled to ${num(x[0])}, ${num(x[1])} and ${num(x[2])} mm. How large is the part of this mode in the place of the first bead, with its sign, in millimeters?` : `Three equal beads sit on a stretched string at equal distances. In one mode the middle bead rests while the outer two swing opposite ways. In the two others the outer beads swing together, equally far. The beads are pulled to ${num(x[0])}, ${num(x[1])} and ${num(x[2])} mm. How large is the part of the first bead's place that belongs to the two modes with equal outer beads, in millimeters?`,
          right: { text: `${num(ans)} mm`, value: ans, why: which === 1 ? `In the other two modes the outer beads are equal. So only this mode makes them different: half of ${num(x[0])} − ${x[2] < 0 ? `(${num(x[2])})` : num(x[2])} is ${num(ans)}.` : `The mode with opposite outer beads drops out of their sum. So it is half of ${num(x[0])} + ${x[2] < 0 ? `(${num(x[2])})` : num(x[2])}, which is ${num(ans)}.` },
          wrong: [
            { text: `${num(which === 1 ? p + s : q)} mm`, value: which === 1 ? p + s : q, why: which === 1 ? "That is half the sum, the part in which the outer beads go together." : "That is half the difference, the part in which the outer beads go opposite ways.", mistake: "one-mode-only" },
            { text: `${num(2 * ans)} mm`, value: 2 * ans, why: "That is the whole of it for both outer beads together. Each carries half.", mistake: "half-way" },
            { text: `${num(x[0])} mm`, value: x[0], why: "That is where the first bead starts. All three modes have a part in it.", mistake: "one-mode-only" },
            { text: `${num(x[1])} mm`, value: x[1], why: "That is the middle bead. It says nothing about how the outer two differ.", mistake: "stopped-early" },
          ],
          solution: ["Look only at the two outer beads.", "In one mode they are mirror opposites. In the other two they are equal.", which === 1 ? "So the difference of the outer beads comes from this one mode alone, and each of them carries half of it." : "So in the sum of the outer beads the mode with opposite swings drops out, and each of them carries half of the rest.", which === 1 ? `(${num(x[0])} − ${x[2] < 0 ? `(${num(x[2])})` : num(x[2])}) / 2 = ${num(ans)} mm.` : `(${num(x[0])} + ${x[2] < 0 ? `(${num(x[2])})` : num(x[2])}) / 2 = ${num(ans)} mm.`],
          sense: "The trick with sum and difference works here as well, because the row looks the same from both ends.",
          // Another way: the true patterns are (1, √2, 1), (1, 0, −1) and (1, −√2, 1). Multiply the start by a pattern and add up.
          proof: () => { const R = Math.SQRT2, share = (v: number[]) => x.reduce((t, n, i) => t + n * v[i], 0) / v.reduce((t, n) => t + n * n, 0); return which === 1 ? share([1, 0, -1]) : share([1, R, 1]) + share([1, -R, 1]); },
        };
      }
      const f1 = r.pick([98, 110, 131, 147, 165, 196, 220]), [a, b] = r.pick([[1, 2], [1, 3], [1, 4], [2, 5], [1, 5]] as const), upTo = r.pick([8, 9, 10, 12, 15]), counts = Math.floor(upTo / b), gone = r.chance(0.5);
      return {
        question: gone ? `A string with a lowest mode of ${f1} Hz is plucked just at ${place(a, b)} of its length. A mode that has a still point at the place of the pluck is not started. How many of its first ${upTo} modes are missing?` : `A string with a lowest mode of ${f1} Hz has all its first ${upTo} modes in it. You touch it lightly at ${place(a, b)} of its length. How many of these ${upTo} modes live on?`,
        right: { value: counts, why: counts === 1 ? `Of the first ${upTo} modes only number ${b} has a still point at ${place(a, b)}. So it is 1.` : `The modes ${Array.from({ length: counts }, (_, i) => (i + 1) * b).join(", ")} have a still point at ${place(a, b)}. That makes ${counts}.` },
        wrong: [
          off(upTo - counts, "stopped-early", gone ? "Those are the ones that are started. The question asks for the missing ones." : "Those are the ones that your finger stops. The question asks for the others.", `${upTo} − ${counts} = ${upTo - counts}`),
          off(b, "stopped-early", `${b} is the number of the first such mode. Now count how many of them there are up to ${upTo}.`),
          off(upTo, "one-mode-only", gone ? "Then none of them would be started, and the string would stay silent." : "Then your finger would have no effect at all. But most modes move at this place."),
          off(1, "one-mode-only", `Mode ${b} is one of them. But ${2 * b} and others up to ${upTo} have a still point there too.`),
        ],
        typed: { unit: counts === 1 ? "mode" : "modes", hint: `Which modes have a still point at ${place(a, b)}? Write down their numbers.` },
        solution: [`Mode n has still points at 1/n, 2/n, 3/n of the length and so on.`, `One of them falls on ${place(a, b)} when n can be divided by ${b}.`, counts === 1 ? `Up to ${upTo} that is only ${b} itself. So 1 mode ${gone ? "is missing" : "lives on"}.` : `Up to ${upTo} these are ${Array.from({ length: counts }, (_, i) => (i + 1) * b).join(", ")}. So ${counts} modes ${gone ? "are missing" : "live on"}.`],
        sense: gone ? "This is why the same string sounds different when you pluck it nearer to the end: other modes are missing." : `The string now sounds at ${num(b * f1)} Hz, the lowest one left.`,
        proof: () => Array.from({ length: upTo }, (_, i) => sin(((i + 1) * PI * a) / b)).filter((y) => Math.abs(y) < 1e-9).length,
      };
    },
  },
  {
    id: "box", name: "Trapped waves of matter",
    spot: "An electron is shut in, in a box or an atom. You are asked why only certain energies are possible, how large they are, or which light it gives off.",
    teach: [
      "Think of a staircase in the dark. You can stand on a step, but never between two steps. When you go down from one step to another, you always drop by the same height. An electron in an atom is on such a staircase, and what it loses at a drop it gives off as light. That is why each kind of atom has its own colors.",
      "Where do the steps come from? From fitting. The electron is a wave, and between two walls only whole numbers of half waves fit, as on a string. So λ = 2L/n.",
      "Now the energy. The momentum is h/λ, so with twice as many half waves it is twice as large. And the energy goes with the square of the momentum. So the steps are 1, 4, 9, 16 times the lowest, and not 1, 2, 3.",
      "In numbers: in a box 1 nm long, about four atoms wide, the lowest energy is 0.376 eV. The next are 1.5 and 3.4 eV. A drop from the second to the first gives 1.13 eV to the light. In a box half as long everything is four times as much, since the length is squared as well.",
    ],
    see: {
      demo: { plot: "well" },
      guess: "State 1 is one half wave between the two walls. Set the state to 2 and read off the energy, compared with the lowest. Now guess it for state 3 and for state 4, before you go there.",
      saw: "State 2 has 4 times the lowest energy, state 3 has 9 times and state 4 has 16 times. Each state holds one more half wave, just as on a string. But the energy goes with the square of that number, so the steps get higher and higher.",
    },
    plan: [
      "How many half waves are in the box? That is n.",
      "The energy is n² times the lowest one, and the lowest is h²/(8 m L²).",
      "For the light take the difference of two energies. Do not take the difference of the n first.",
      "Its frequency is this difference divided by h.",
      "Check: a smaller box must give higher steps.",
    ],
    say: {
      ask: "Why does an atom of hydrogen on the Sun give off exactly the same colors as one in a laboratory?",
      points: ["The electron is a wave that is held in by the pull of the nucleus", "A wave that is shut in must fit, so only certain patterns are possible", "Each pattern has its own frequency, and frequency is energy", "The pull is the same in both atoms, so the energies and their differences are the same too"],
      model: "The electron in the atom is a wave that is held in by the pull of the nucleus. Only certain patterns fit there, and each has its own frequency, which means its own energy. The pull is the same in every hydrogen atom, so the same patterns fit everywhere. Light is given off at a drop from one energy to another, so the differences, and with them the colors, are the same on the Sun and here.",
    },
    step: "The energies in a box",
    before: { lesson: "waves-and-particles", what: "that momentum is h divided by the wavelength, and that light of frequency f has the energy h f" },
    make: (r, level): Made | null => {
      const EV = 0.376; // h²/(8 m) for an electron, in eV for a box of 1 nm
      /** The energy of n half waves in a box of L nanometers, in eV: how strongly the wave bends at one place says how much energy of motion it has. */
      const bent = (n: number, L: number) => { const y = (x: number) => sin((n * PI * x) / (L * 1e-9)), x = (0.4 * L * 1e-9) / n; return ((-bend(y, x, 1e-4 * x) / y(x)) * (PLANCK / TAU) ** 2) / (2 * ELECTRON) / CHARGE; };
      if (level === 1) {
        const kind = r.int(0, 3);
        if (kind === 0) {
          const E = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 2]), n = r.pick([2, 3, 4, 5]), back = r.chance(0.3), ans = back ? E : n * n * E;
          return {
            question: back ? `An electron is shut in between two walls. With ${n} half waves in the box it has the energy ${num(n * n * E)} eV. How many eV does it have in the lowest mode?` : `An electron is shut in between two walls. In its lowest mode it has the energy ${num(E)} eV. How many eV does it have with ${n} half waves in the box?`,
            right: { value: ans, why: `The energies go as n²: ${back ? `${num(n * n * E)} / ${n * n}` : `${n}² × ${num(E)}`} = ${num(ans)} eV.` },
            wrong: [
              off(back ? n * E : n * E, "like-a-string", "On a string the frequencies go as 1, 2, 3. An electron with a shorter wave is also faster, so its energy goes as n².", back ? `${num(n * n * E)} / ${n} = ${num(n * E)}` : `${n} × ${num(E)} = ${num(n * E)}`),
              off(back ? n * n * n * n * E : E / (n * n), "upside-down", "More half waves mean a shorter wave, more momentum and more energy, not less."),
              off(back ? (n * n * E) / (n - 1) ** 2 : (n + 1) ** 2 * E, "half-way", "You counted the lowest mode as number 0. It has one half wave, so it is number 1.", back ? `${num(n * n * E)} / ${n - 1}² = ${num((n * n * E) / (n - 1) ** 2)}` : `${n + 1}² × ${num(E)} = ${num((n + 1) ** 2 * E)}`),
            ],
            typed: { unit: "eV", hint: "How does the momentum change with n? And the energy with the momentum?" },
            solution: [`With ${n} half waves in the same box the wave is ${n} times shorter than in the lowest mode, so the momentum h/λ is ${n} times as large.`, `The energy goes with its square: ${n * n} times as large.`, back ? `So the lowest is ${num(n * n * E)} / ${n * n} = ${num(E)} eV.` : `${n * n} × ${num(E)} = ${num(ans)} eV.`],
            sense: "The steps get higher and higher as you go up: 1, 4, 9, 16.",
            proof: () => { const L = sqrt(EV / E), all = bent(n, L); return back ? (n * n * E * bent(1, L)) / all : all; },
          };
        }
        if (kind === 1) {
          const L = r.pick([0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 2]), n = r.int(1, 5), w = (2 * L) / n;
          return {
            question: `An electron is shut in a box ${num(L)} nm long, with ${many(n, "half wave")} between the walls. How long is its wave, in nanometers?`,
            right: { value: w, why: `${n === 1 ? "The half wave fills" : `${n} half waves share`} ${num(L)} nm, so a whole wave is 2 × ${num(L)}${n > 1 ? ` / ${n}` : ""} = ${num(w)} nm.` },
            wrong: [off(L / n, "loop-is-wave", "That is one half wave. A whole one is twice as long.", `${num(L)} / ${n} = ${num(L / n)}`), off((4 * L) / n, "wrong-ends", "That is the rule for one free end. This wave must be zero at both walls.", `4 × ${num(L)} / ${n} = ${num((4 * L) / n)}`), off(2 * L * n, "upside-down", "More half waves on the same length are shorter, not longer.")],
            typed: { unit: "nm", hint: "It is just as on a string that is held at both ends." },
            solution: [`The wave is zero at both walls, so whole half waves fit: ${n} of them share ${num(L)} nm.`, `One half wave is ${num(L / n)} nm, and a whole wave ${num(w)} nm.`],
            sense: "An atom is about a quarter of a nanometer across, so these are waves of the size of atoms.",
            proof: () => { const E = bent(n, L) * CHARGE; return PLANCK / sqrt(2 * ELECTRON * E) / 1e-9; },
          };
        }
        if (kind === 2) {
          const [hi, lo] = r.pick([[-1.5, -3.4], [-3.4, -13.6], [-0.85, -3.4], [-0.54, -3.4], [-1.5, -13.6], [-2, -5.1], [-1.9, -4.3], [-3.7, -10.4], [-4.8, -5.8], [-2.7, -4.9]] as const), gap = hi - lo, atom = lo === -13.6 || lo === -3.4 ? "A hydrogen atom" : r.pick(["An atom", "An atom in a lamp", "An atom in a hot gas"]);
          return {
            question: `${atom} drops from a state with the energy ${num(hi)} eV to one with ${num(lo)} eV. How much energy, in eV, goes off with the light?`,
            right: { value: gap, why: `The light takes the difference: ${num(hi)} − (${num(lo)}) = ${num(gap)} eV.` },
            wrong: [off(-(hi + lo), "rhythm-for-trade", "You added the two. The light carries what is left over, the difference.", `${num(-hi)} + ${num(-lo)} = ${num(-(hi + lo))}`), off(-lo, "rhythm-for-trade", "That is the energy of the lower state alone. Both states count."), off(-hi, "rhythm-for-trade", "That is the energy of the upper state alone. Both states count."), off(-(hi + lo) / 2, "rhythm-for-trade", "The middle of the two says nothing about the light. It is their difference that goes off.")],
            typed: { unit: "eV", hint: "What does it have before, and what after? The rest has to go somewhere." },
            solution: [`Before it has ${num(hi)} eV, afterward ${num(lo)} eV. The minus only says that it is bound.`, `It has lost ${num(hi)} − (${num(lo)}) = ${num(gap)} eV.`, "This energy goes off as one photon."],
            sense: gap > 1.65 && gap < 3.2 ? "That is light which you can see." : gap >= 3.2 ? "That is ultraviolet light, which you cannot see." : "That is infrared light, which you cannot see.",
            proof: () => solve((e) => hi - e - lo, 0, 20),
          };
        }
        const [thing, right, why] = r.pick([["a guitar string and an electron in an atom", "Both are waves that are shut in, so only certain patterns fit", "The ends of the string and the pull of the nucleus both hold a wave in."], ["the air in a flute and an electron in a box", "Both are waves that are shut in, so only certain patterns fit", "The ends of the flute and the walls of the box both make demands that only some waves can meet."], ["the skin of a drum and an electron in an atom", "Both are waves that are shut in, so only certain patterns fit", "The rim of the drum and the pull of the nucleus both hold a wave in."]] as const);
        return {
          question: `What do ${thing} have in common?`,
          right: yes(right, why),
          wrong: [
            not("Both have frequencies in the ratio 1 to 2 to 3", "like-a-string", "Only a string and an open pipe have that. What the two share is that only certain patterns fit, not which numbers come out."),
            not("Both must make a sound when they vibrate", "like-a-string", "Sound needs air that is pushed to and fro. What waves in an atom is nothing that you could touch."),
            not("Both can vibrate at any frequency, if you push them in the right way", "any-pattern", "You can force a string into other rhythms, but by itself it keeps only its own ones. And an atom gives off only its own colors."),
          ],
          solution: ["Ask of each: what is waving, and what holds it in?", why, "A wave that is shut in must meet demands at its edges, and only certain patterns can do that."],
          sense: "This is the thought behind all the sharp colors of atoms.",
          proof: () => { const fits = (ask: number) => [1, 1.5, 2, 2.5, 3].filter((n) => Math.abs(sin(n * PI)) < 1e-9).length < ask; return fits(5) ? "Both are waves that are shut in, so only certain patterns fit" : "?"; },
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const L = r.pick([0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 2]), n = r.pick([1, 1, 2, 3]), E = (n * n * EV) / (L * L);
          return {
            question: `An electron is shut in a box ${num(L)} nm long. In a box of 1 nm its lowest energy would be 0.376 eV. How large is its energy here ${n === 1 ? "in the lowest mode" : `with ${n} half waves`}, in eV?`,
            right: { value: E, why: `The energy goes as n²/L²: ${n > 1 ? `${n * n} × ` : ""}0.376 / ${num(L)}² = ${num(E)} eV.` },
            wrong: [
              off((n * n * EV) / L, "grows-evenly", "The length has to be squared. Half the length means half the wave, twice the momentum and four times the energy.", `${n > 1 ? `${n * n} × ` : ""}0.376 / ${num(L)} = ${num((n * n * EV) / L)}`),
              off(n * n * EV * L * L, "upside-down", "You multiplied by the length squared. A smaller box must give more energy, not less.", `${n > 1 ? `${n * n} × ` : ""}0.376 × ${num(L)}² = ${num(n * n * EV * L * L)}`),
              ...(n > 1 ? [off((n * EV) / (L * L), "like-a-string", "You counted the energies as 1, 2, 3. They go as 1, 4, 9.", `${n} × 0.376 / ${num(L)}² = ${num((n * EV) / (L * L))}`)] : [off(EV, "stopped-early", "That is for a box of 1 nm. Here the box has another length.")]),
            ],
            typed: { unit: "eV", hint: "The lowest energy is h²/(8 m L²). What does another length do to it?" },
            solution: [`In the lowest mode E = h²/(8 m L²). It goes with 1 over the square of the length.`, `For ${num(L)} nm: 0.376 / ${num(L * L)} = ${num(EV / (L * L))} eV.`, n === 1 ? "That is the lowest mode, with one half wave." : `With ${n} half waves it is ${n}² = ${n * n} times that: ${num(E)} eV.`],
            sense: L < 0.6 ? "The electrons in atoms have energies of this size, some electron volts." : "The larger the box, the lower the steps. In a box that you can see they are far too small to notice.",
            proof: () => bent(n, L),
          };
        }
        if (kind === 1) {
          const E = r.pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8]), [hi, lo] = r.pick([[2, 1], [3, 1], [3, 2], [4, 1], [4, 2], [4, 3], [5, 3]] as const), gap = (hi * hi - lo * lo) * E;
          return {
            question: `An electron in a box has the lowest energy ${num(E)} eV. It drops from the state with ${hi} half waves to the one with ${lo}. How much energy, in eV, goes off with the light?`,
            right: { value: gap, why: `The energies are ${hi * hi} × ${num(E)} and ${lo * lo} × ${num(E)}. The difference is ${hi * hi - lo * lo} × ${num(E)} = ${num(gap)} eV.` },
            wrong: [
              off((hi - lo) * E, "like-a-string", "That would be right if the steps were 1, 2, 3. For an electron in a box they are 1, 4, 9.", `(${hi} − ${lo}) × ${num(E)} = ${num((hi - lo) * E)}`),
              off((hi - lo) ** 2 * E, "grows-evenly", "You took the difference first and squared it. Square each number first, then take the difference.", `(${hi} − ${lo})² × ${num(E)} = ${num((hi - lo) ** 2 * E)}`),
              off(hi * hi * E, "rhythm-for-trade", "That is all the energy of the upper state. But the electron still has some left in the lower one.", `${hi * hi} × ${num(E)} = ${num(hi * hi * E)}`),
            ],
            typed: { unit: "eV", hint: "First both energies, each with its own n². Then the difference." },
            solution: [`Upper state: ${hi}² × ${num(E)} = ${num(hi * hi * E)} eV.`, `Lower state: ${lo}² × ${num(E)} = ${num(lo * lo * E)} eV.`, `The light takes the difference: ${num(gap)} eV.`],
            sense: gap > 1.65 && gap < 3.2 ? "That is light which you can see." : gap >= 3.2 ? "That is ultraviolet light." : "That is infrared light.",
            proof: () => { const L = sqrt(EV / E); return bent(hi, L) - bent(lo, L); },
          };
        }
        const gap = r.pick([1.7, 1.9, 2.1, 2.3, 2.55, 2.8, 3, 3.3, 10.2]), hf = (gap * 1.6e-19) / 6.63e-34 / 1e12, who = r.pick(["An electron in an atom", "An electron in a dye", "An electron in a tiny crystal"]);
        return {
          question: `${who} is in a mixture of two states whose energies differ by ${gap} eV. The pattern of where you are likely to find it goes to and fro. How often does it do that, in million million times a second? (1 eV is 1.6 × 10⁻¹⁹ J, h = 6.63 × 10⁻³⁴ J·s)`,
          right: { value: hf, why: `The two rhythms are E/h each, and the pattern beats with their difference: ${gap} × 1.6 × 10⁻¹⁹ / (6.63 × 10⁻³⁴) = ${num(hf * 1e12)} a second.` },
          wrong: [
            off(hf * TAU, "stopped-early", "That is with ħ in place of h, and it counts radians. A whole swing is 2π radians, so divide by 2π.", `${num(gap * 1.6e-19, 4)} / (1.055 × 10⁻³⁴) = ${num(hf * TAU * 1e12)} radians a second`),
            off(hf / 2, "half-way", "You counted half of the trade. To and fro is one whole swing gained."),
            off(hf * 2, "half-way", "You counted each beat twice. Once to and once fro is one whole beat."),
          ],
          typed: { unit: "million million a second", hint: "Each state vibrates with E/h. What do two rhythms do that differ a little?" },
          solution: ["Each state vibrates with its own frequency E/h.", "The pattern swings to and fro as two notes beat: with the difference of the two frequencies.", `The difference of the energies is ${gap} × 1.6 × 10⁻¹⁹ = ${num(gap * 1.6e-19, 4)} J.`, `Divided by h that is ${num(hf * 1e12)} a second, or ${num(hf)} million million.`],
          sense: "It is exactly the frequency of the light that is given off at a drop between these two states.",
          proof: () => { const e1 = 7, e2 = 7 + gap, turns = (e: number, t: number) => ((e * CHARGE) / PLANCK) * t; return solve((q) => turns(e2, 1 / (q * 1e12)) - turns(e1, 1 / (q * 1e12)) - 1, hf / 5, hf * 5); },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const L = r.pick([0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2]), [hi, lo] = r.pick([[2, 1], [3, 1], [3, 2], [4, 3], [4, 2]] as const), gap = ((hi * hi - lo * lo) * EV) / (L * L), wave = 1239.8 / gap;
        if (gap < 0.9 || gap > 12) return null;
        return {
          question: `An electron is shut in a box ${num(L)} nm long and drops from ${hi} half waves to ${lo}. (In a box of 1 nm the lowest energy is 0.376 eV. Light with a photon energy of 1 eV has a wavelength of 1,240 nm, and with more energy it gets shorter.) What is the wavelength of the light, in nanometers?`,
          right: { value: wave, why: `The drop is (${hi * hi} − ${lo * lo}) × 0.376 / ${num(L)}² = ${num(gap, 4)} eV, and 1,240 / ${num(gap, 4)} = ${num(wave)} nm.` },
          wrong: [
            off(1239.8 / (((hi - lo) * EV) / (L * L)), "like-a-string", "You counted the steps as 1, 2, 3. The energies go as 1, 4, 9.", `(${hi} − ${lo}) × 0.376 / ${num(L)}² = ${num(((hi - lo) * EV) / (L * L))} eV`),
            off(1239.8 / (((hi * hi - lo * lo) * EV) / L), "grows-evenly", "The length of the box has to be squared.", `${hi * hi - lo * lo} × 0.376 / ${num(L)} = ${num(((hi * hi - lo * lo) * EV) / L)} eV`),
            off(1239.8 * gap, "upside-down", "You multiplied. Light with more energy vibrates faster, and its wave is shorter.", `1,240 × ${num(gap, 4)} = ${num(1239.8 * gap)}`),
          ],
          typed: { unit: "nm", hint: "First the two energies in this box, then their difference, then the wavelength of the light." },
          solution: [`In this box the lowest energy is 0.376 / ${num(L)}² = ${num(EV / (L * L), 4)} eV.`, `The states have ${hi * hi} × this and ${lo * lo} × this. The difference is ${hi * hi - lo * lo} × ${num(EV / (L * L), 4)} = ${num(gap, 4)} eV.`, `The wavelength goes with 1 over the energy: 1,240 / ${num(gap, 4)} = ${num(wave)} nm.`],
          sense: wave > 380 && wave < 750 ? `You could see this light. It is ${wave > 620 ? "red" : wave > 580 ? "orange or yellow" : wave > 490 ? "green" : wave > 440 ? "blue" : "violet"}.` : wave >= 750 ? "It is longer than the wave of red light, so it is infrared, and you cannot see it." : "It is shorter than the wave of violet light, so it is ultraviolet, and you cannot see it.",
          proof: () => { const f = ((bent(hi, L) - bent(lo, L)) * CHARGE) / PLANCK; return 2.998e8 / f / 1e-9; },
        };
      }
      if (kind === 1) {
        const k = r.pick([2, 3, 4, 1.5, 0.5]), smaller = k > 1, E = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2, 2.4]), ans = E * k * k, trap = r.pick(["A tiny crystal that acts as a box for its electrons", "A box for one electron, built from a few layers of atoms,", "A long dye molecule along which an electron can run to and fro"]), long = k === 0.5 ? "twice as long" : `only ${k === 2 ? "half" : k === 3 ? "a third" : k === 4 ? "a quarter" : "two thirds"} as long`;
        if (ans > 5 || ans < 0.2) return null;
        return {
          question: `${trap} gives off light with a photon energy of ${num(E)} eV. How large is the photon energy, in eV, for the same drop in one that is ${long}? Treat both as plain boxes with firm walls.`,
          right: { value: ans, why: `All energies in a box go as 1 over the square of its length. So this one is ${num(k * k)} times ${num(E)}: ${num(ans)} eV.` },
          wrong: [
            off(E * k, "grows-evenly", "The square is missing. A shorter box makes the momentum larger, and the energy goes with the square of the momentum.", `${num(k)} × ${num(E)} = ${num(E * k)}`),
            off(E / (k * k), "upside-down", smaller ? "It goes the other way. In a smaller box the waves are shorter and the energies higher." : "It goes the other way. In a larger box the waves are longer and the energies lower.", `${num(E)} / ${num(k * k)} = ${num(E / (k * k))}`),
          ],
          typed: { unit: "eV", hint: "How does the wavelength of the electron change? The momentum? The energy?" },
          solution: [`The same number of half waves now has to fit into ${smaller ? "a shorter" : "a longer"} box. So each wave is ${smaller ? `shorter by the factor ${num(k)}` : "twice as long"}.`, `The momentum h/λ is ${num(k)} times as large, and the energy, which goes with its square, ${num(k * k)} times.`, `That holds for both states, and so for their difference: ${num(k * k)} × ${num(E)} = ${num(ans)} eV.`],
          sense: "This is how one makes tiny crystals of one and the same stuff glow in different colors: the smaller, the bluer.",
          proof: () => { const L = sqrt((3 * EV) / E); return bent(2, L / k) - bent(1, L / k); },
        };
      }
      const L = r.pick([0.5, 0.6, 0.8, 1, 1.2, 1.5]), [hi, lo] = r.pick([[2, 1], [3, 2], [3, 1], [4, 3]] as const), gap = round(((hi * hi - lo * lo) * EV) / (L * L), 3);
      if (gap < 0.3 || gap > 15) return null;
      return {
        question: `Electrons are shut in a flat trap that acts as a box. When they drop from ${hi} half waves to ${lo}, they give off light with a photon energy of ${num(gap)} eV. How long is the box, in nanometers? (In a box of 1 nm the lowest energy is 0.376 eV.)`,
        right: { value: sqrt(((hi * hi - lo * lo) * EV) / gap), why: `The drop is ${hi * hi - lo * lo} times the lowest energy, so that is ${num(gap / (hi * hi - lo * lo))} eV. Then L² = 0.376 / ${num(gap / (hi * hi - lo * lo))}, and L = ${num(L)} nm.` },
        wrong: [
          off(((hi * hi - lo * lo) * EV) / gap, "grows-evenly", "That is the square of the length. Take the root.", `0.376 / ${num(gap / (hi * hi - lo * lo))} = ${num(((hi * hi - lo * lo) * EV) / gap)}`),
          off(sqrt(((hi - lo) * EV) / gap), "like-a-string", "You counted the steps as 1, 2, 3. The energies go as 1, 4, 9.", `${num(gap)} / (${hi} − ${lo}) = ${num(gap / (hi - lo))} eV`),
          off(sqrt(EV / gap), "rhythm-for-trade", "You took the energy of the light for the lowest energy. It is the difference of two states."),
          off(sqrt(gap / ((hi * hi - lo * lo) * EV)), "upside-down", "The fraction is upside down. More energy means a shorter box."),
        ],
        typed: { unit: "nm", hint: "How many times the lowest energy is this drop? Then compare the lowest energy with that of a box of 1 nm." },
        solution: [`The drop is (${hi * hi} − ${lo * lo}) = ${hi * hi - lo * lo} times the lowest energy. So the lowest is ${num(gap)} / ${hi * hi - lo * lo} = ${num(gap / (hi * hi - lo * lo))} eV.`, "The lowest energy goes as 1/L², and at 1 nm it is 0.376 eV.", `So L² = 0.376 / ${num(gap / (hi * hi - lo * lo))} = ${num(((hi * hi - lo * lo) * EV) / gap)}, and L = ${num(L)} nm.`],
        sense: "You have measured something of the size of a few atoms, only by the color of its light.",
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
      solution: ["The wall holds the end still. So hump and echo must cancel there at every moment, and the echo is upside down.", "The steep front gets to the wall first.", "What gets there first is sent back first, so the steep front also leads on the way back.", "On paper the steep side has moved to the left, and to the left is where the echo runs."],
      sense: "Think of a train in a turning loop. On the map it points the other way afterward, but the engine is still in front.",
      options: [{ mistake: "echo-unturned", work: ["a ball comes back as the same ball"] }, null, { mistake: "front-on-page", work: ["left and right are exchanged, so the tail comes first"] }],
    },
    // A soft wall: best places swing 1.5 times as wide as the quietest. How large is r?
    b2ss0j: {
      idea: "standing", level: 2,
      solution: ["Count the wave as 1 and the echo as r.", "At the best places the two help each other: 1 + r. At the quietest they work against each other: 1 − r.", "So 1 + r = 1.5 × (1 − r) = 1.5 − 1.5 r.", "Collect the r on one side: 2.5 r = 0.5, so r = 0.2."],
      sense: "Check: 1.2 / 0.8 = 1.5. And with r = 0 there would be no difference between the places at all.",
      typed: [
        { value: 0.5, why: "You took 1 away from 1.5. That would be right if the quietest places had the size of the wave alone. But there the echo takes something away.", mistake: "one-mode-only", work: ["1.5 − 1 = 0.5"] },
        { value: 0.667, why: "That compares the quietest places with the best ones. At both of them wave and echo are mixed.", mistake: "upside-down", work: ["1 / 1.5 = 0.667"] },
        { value: 0.04, why: "That is the share of the energy that comes back. The question asks for the size.", mistake: "size-for-energy", work: ["0.2² = 0.04"] },
        { value: 0.333, why: "You compared the difference with the best places alone. It has to be compared with the sum of the two.", mistake: "upside-down", work: ["0.5 / 1.5 = 0.333"] },
      ],
    },
    // Why can't a string vibrate steadily with two and a half loops?
    v9sudw: {
      idea: "fitting", level: 1,
      solution: ["Begin at one held end, which is a still point.", "After one loop there is a still point, after two loops as well.", "Half a loop farther the wave swings the most. But there the string is held at its other end.", "The end cannot swing and be held at the same time, so this pattern does not fit."],
      sense: "With a free end it would fit: 2½ loops are 5 quarter waves.",
      options: [null, { mistake: "any-pattern", work: ["shaken hard enough it would swing that way, until it breaks"] }, { mistake: "any-pattern", work: ["any number of loops should be possible"] }],
    },
    // Waves at 264 m/s on a string of 0.6 m: the lowest mode.
    xjwxl2: {
      idea: "fitting", level: 1,
      solution: ["In the lowest mode there is one loop from end to end.", "A loop is half a wave, so the wave is 2 × 0.6 = 1.2 m long.", "In each second 264 m of wave go by, and each wave takes up 1.2 m.", "264 / 1.2 = 220 vibrations a second."],
      sense: "A hump needs 1.2 / 264 = 0.0045 s to run to one end and back. That is one vibration.",
      typed: [
        { value: 440, why: "You took the length of the string for the whole wave. One loop is only half a wave.", mistake: "loop-is-wave", work: ["264 / 0.6 = 440"] },
        { value: 110, why: "That is the rule for a thing with one free end. Here both ends are held.", mistake: "wrong-ends", work: ["264 / (4 × 0.6) = 110"] },
        { value: 158.4, why: "You multiplied. A longer string must give a lower note, so the length belongs below.", mistake: "upside-down", work: ["264 × 0.6 = 158"] },
        { value: 316.8, why: "You multiplied by the wavelength. Divide by it: how many waves of 1.2 m are there in 264 m?", mistake: "upside-down", work: ["264 × 1.2 = 317"] },
      ],
    },
    // The lowest mode is 110 Hz: what is the fourth?
    rxjxkp: {
      idea: "fitting", level: 1,
      solution: ["The fourth mode has four loops on the same string.", "So its wave is four times shorter than in the lowest mode.", "All waves on the string run at the same speed, so the shorter wave goes by four times as often.", "4 × 110 = 440 Hz."],
      sense: "Doubling twice, 110, 220, 440, is two octaves up.",
      typed: [
        { value: 770, why: "That is the fourth in the row 1, 3, 5, 7. Only a thing with one free end has that row.", mistake: "wrong-ends", work: ["7 × 110 = 770"] },
        { value: 1760, why: "You squared the 4. That belongs to an electron in a box. On a string all waves run at the same speed.", mistake: "grows-evenly", work: ["4² × 110 = 1,760"] },
        { value: 550, why: "You counted the lowest mode as number 0. It is number 1.", mistake: "half-way", work: ["5 × 110 = 550"] },
        { value: 880, why: "You doubled at each step: 110, 220, 440, 880. But the modes go up by the same amount each time.", mistake: "grows-evenly", work: ["110 × 2 × 2 × 2 = 880"] },
      ],
    },
    // A pipe closed at one end, lowest mode 170 Hz: what is the next one?
    "1la2u5d": {
      idea: "quarter-waves", level: 1,
      solution: ["The closed end is a still place. At the open end the air swings the most.", "So the pipe holds an odd number of quarter waves: 1, 3, 5.", "The lowest mode holds 1, and the next one 3.", "The wave is three times shorter, so it is at 3 × 170 = 510 Hz."],
      sense: "At 340 Hz two quarter waves would fit, and then the open end would be a still place.",
      typed: [
        { value: 340, why: "You doubled, as for a string held at both ends. With one open end the even multiples are missing.", mistake: "wrong-ends", work: ["2 × 170 = 340"] },
        { value: 680, why: "That is four times the lowest. Even multiples do not fit a pipe with one closed end.", mistake: "wrong-ends", work: ["4 × 170 = 680"] },
        { value: 850, why: "That is the one after the next, with five quarter waves.", mistake: "half-way", work: ["5 × 170 = 850"] },
      ],
    },
    // Pluck a string, touch it lightly at its exact middle: which modes are left?
    "1kcwx25": {
      idea: "mixture", level: 2,
      solution: ["The pluck starts many modes at once.", "Your finger takes energy only from those that move at the middle: the first, the third, the fifth and all the other odd ones.", "The even ones have a still point just there. They do not feel the finger.", "So the second, the fourth and the other even ones go on."],
      sense: "The lowest one left has twice the frequency. You hear the note jump up by an octave.",
      options: [{ mistake: "one-mode-only", work: ["a touch stops the string, so nothing is left"] }, { mistake: "one-mode-only", work: ["the first mode is the strongest, so it survives"] }, null],
    },
    // A square drum with 200 Hz: where is the mode 2 by 1?
    "1y6738o": {
      idea: "drum", level: 2,
      solution: ["For a square the frequency goes as √(m² + n²).", "The lowest mode is 1 by 1: √(1 + 1) = √2 = 1.414.", "The mode 2 by 1: √(4 + 1) = √5 = 2.236.", "200 × 2.236 / 1.414 = 316 Hz."],
      sense: "It is more than 200, but less than 400. Only one of the two directions has been doubled.",
      typed: [
        { value: 400, why: "You doubled, because one number was doubled. But the other direction stayed as it was.", mistake: "like-a-string", work: ["2 × 200 = 400"] },
        { value: 600, why: "You added the numbers plainly and took 2 + 1 = 3 times the lowest. The two directions go together as squares under a root.", mistake: "added-directions", work: ["200 × (2 + 1) = 600"] },
        { value: 447, why: "The lowest mode has a √2 of its own, since it is 1 by 1. Divide by it.", mistake: "stopped-early", work: ["200 × √5 = 447"] },
        { value: 500, why: "The root is missing: 5 against 2 compares the squares.", mistake: "grows-evenly", work: ["200 × 5 / 2 = 500"] },
      ],
    },
    // Two linked pendulums with 0.50 and 0.54 swings a second: when is all of the motion back?
    "13oahzc": {
      idea: "linked", level: 1,
      solution: ["Starting one alone starts both modes in equal shares.", "In each second the faster mode gains 0.54 − 0.50 = 0.04 swings.", "Everything is as at the start when it has gained one whole swing.", "That takes 1 / 0.04 = 25 seconds."],
      sense: "In 25 s one mode makes 12.5 swings and the other 13.5, exactly one more.",
      typed: [
        { value: 12.5, why: "At that time the other pendulum has all of the motion. It takes as long again until it is back.", mistake: "half-way", work: ["0.5 / 0.04 = 12.5 s"] },
        { value: 2, why: "That is the time of one single swing. The trade goes with the difference of the two rhythms.", mistake: "rhythm-for-trade", work: ["1 / 0.50 = 2 s"] },
        { value: 0.04, why: "That is how many swings one mode gains in a second. Now ask how long it needs for a whole one.", mistake: "stopped-early", work: ["0.54 − 0.50 = 0.04"] },
        { value: 50, why: "You counted two whole swings gained. After one the first pendulum already has it all back.", mistake: "half-way", work: ["2 / 0.04 = 50 s"] },
      ],
    },
    // Three equal carts in a row, joined by springs: how many modes?
    "9wkl9v": {
      idea: "mixture", level: 1,
      solution: ["Each cart can be moved by itself along the track. That is three separate ways to move.", "To start them you choose three places, and three patterns are just enough to match any choice.", "So there are three modes.", "All other motions are mixtures of these three."],
      sense: "Two pendulums have two modes, 50 beads have 50. The number of modes goes with the number of things that can move.",
      options: [{ mistake: "one-mode-only", work: ["alike carts move alike"] }, null, { mistake: "endless-modes", work: ["endless ways to start, so endless modes"] }],
    },
    // What do a guitar string and an electron in an atom have in common?
    "1rjtejs": {
      idea: "box", level: 1,
      solution: ["The string is held at its ends, the electron by the pull of the nucleus. So both waves are shut in.", "A wave that is shut in must fit, and only certain patterns do.", "Each pattern has its own frequency. For the electron frequency is energy, E = h f.", "So an atom has only certain energies, as a string has only certain notes."],
      sense: "The numbers differ: 1, 2, 3 for a string, 1, 4, 9 for an electron in a box. The idea is the same.",
      options: [{ mistake: "like-a-string", work: ["what is true for the string is true for the atom"] }, null, { mistake: "like-a-string", work: ["all trapped waves go as 1, 2, 3"] }],
    },
  },
};
