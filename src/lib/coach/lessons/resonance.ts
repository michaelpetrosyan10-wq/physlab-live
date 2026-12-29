/** Resonance: what the coach knows about the lesson. See README.md in the folder above. */
import type { Random } from "../random";
import { area, fromCases, moving, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { many, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "strength-not-timing", habit: "cause", name: "Looked at strength instead of timing",
    thinking: "When something shakes hard, it's natural to look for a hard push behind it, so you looked for whatever is strong, heavy or loud. For a single blow, that's right.",
    why: [
      "Try it with a full bathtub. Hit the water once as hard as you can and you get one splash. Now rock it gently with one hand, pushing each time the wave comes back, and after ten of those small pushes the water goes over the edge.",
      "The small pushes add up because each one meets the wave at the right moment. The strong one had nothing to add to.",
    ],
    fix: "First ask how often the push comes, and how often the thing would swing if you left it alone. Only then ask how strong the push is.",
    always: "Compare the two frequencies first. Strength comes second.",
  },
  {
    id: "follows-the-push", habit: "everyday", name: "Thought it just follows the push",
    thinking: "Push a door and it moves with your hand. Press on a spring and it gives as far as you press. In slow, everyday pushing the position follows the force, so it seems as if it always should.",
    why: [
      "Tie some keys to a string and hold it up. Move your hand slowly back and forth, and the keys go along. Move it faster and they lag behind. Go faster still, and they swing left while your hand goes right.",
      "A mass takes time to get going, so the faster the push changes, the less the mass can keep up. At the natural frequency it's exactly a quarter of a cycle late.",
    ],
    fix: "Ask whether the push is below the natural frequency, right at it, or above it. That means almost no lag, a quarter of a cycle, or nearly half a cycle.",
    always: "Slow: along with the push. At resonance: a quarter cycle late. Fast: against it.",
  },
  {
    id: "one-side-only", habit: "part", name: "Used only one side of the bottom arrow",
    thinking: "The bottom of the formula has two parts, and one of them caught your eye, either the difference of the frequencies or the drag. And there are places where one part is enough: far from the peak, or right at it.",
    why: [
      "At 9 instead of 10 radians per second, the bottom arrow for the lesson's block goes 19 across and 9 up. With only the 19 you'd get a swing of 10.5 cm, and with only the 9 you'd get 22 cm. The real one is 9.5 cm.",
      "The two parts are at a right angle, so the smaller one may not add much to the length, but it never makes it shorter. That's why leaving one out always makes the swing too big.",
    ],
    fix: "Write down both numbers, ω₀² − ω² across and γ ω up. Then decide whether one of them is small enough to ignore.",
    always: "The bottom has two parts, so write down both: across and up.",
  },
  {
    id: "sides-added", habit: "adding", name: "Added across and up",
    thinking: "There are two parts at the bottom, so you added them to get the whole. With ordinary numbers that would be right.",
    why: [
      "These two don't lie along the same line. One goes across, and the one with the i goes up. If you walk 3 tiles across and 4 up, you end up 5 tiles from where you started, not 7.",
      "That's what the squares and the root in the formula are doing: square both parts, add them, and take the root.",
    ],
    fix: "Sketch the bottom arrow with its two sides. Its length is the long side of a right triangle.",
    always: "Across and up: square, add, take the root.",
  },
  {
    id: "square-lost", habit: "scaling", name: "Lost a square or a root",
    thinking: "These formulas are full of ω and ω² side by side, and one of them slipped in where the other belonged. With numbers near 1 you'd hardly notice.",
    why: [
      "Make the spring four times as stiff. If ω₀ were k/m, the block would swing four times as fast, but it only swings twice as fast. You can try it with rubber bands, four side by side instead of one.",
      "The units say so too. k/m comes out in 1/s², and you have to take the root to get something per second, which is what a frequency is.",
    ],
    fix: "Write ω₀² = k/m, or 1/(L C), and keep the square until the end. In the formula for the swing, both frequencies are squared in the part across.",
    always: "k/m and 1/(L C) give ω₀². Take the root to get ω₀.",
  },
  {
    id: "not-asked", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you may well have needed it on the way. It took some work, so it feels like the answer, but it isn't quite what the question asked for.",
    why: [
      "In the lesson's example the bottom arrow has a length of 21, and the swing is 2 ÷ 21 = 0.095 m. If you'd stopped at 21, you'd have a block on a spring swinging 21 meters.",
      "The units keep the numbers apart. The bottom is in 1/s² and F/m is in m/s², and only when you divide them do you get meters.",
    ],
    fix: "Say what your number is, with its unit, and then read the last sentence of the question again.",
    always: "Name the number, name its unit, then check the question.",
  },
  {
    id: "half-the-width", habit: "part", name: "Used half the width, or double",
    thinking: "How far you can go from the peak before the energy drops to half, and how wide the whole peak is: those two look alike, but one is twice the other, and it's easy to pick up the wrong one.",
    why: [
      "Think of how wide a mountain is at half its height. You'd measure all the way through, from one side to the other. From the middle to one side is only half of that.",
      "The formula agrees. The energy is down to half at γ/2 on either side of the peak, so from side to side it's a full γ.",
    ],
    fix: "Draw the peak and mark the two points at half height. The width is the distance between them.",
    always: "The width goes from side to side, twice as far as from the peak to one side.",
  },
  {
    id: "size-or-energy", habit: "scaling", name: "Mixed up the swing and its energy",
    thinking: "The swing and its energy are both large at the peak and small beside it, so half of one should be half of the other, too.",
    why: [
      "To pull a spring twice as far, you need up to twice the force, over twice the distance, and that's four times the energy. So half the swing has only a quarter of the energy.",
      "And at the place where the energy is half, the swing is still 1 ÷ √2, or about 71 percent of its peak.",
    ],
    fix: "Check whether the question is about the size of the swing or its energy. The energy goes as the square of the size, and the width γ belongs to the energy.",
    always: "Energy goes as the square: half the swing is a quarter of the energy.",
  },
  {
    id: "wrong-way", habit: "direction", name: "Got it backward",
    thinking: "You had the right pieces and knew they belonged together. Then something got turned around: you multiplied instead of dividing, flipped a fraction, or went against the motion instead of along with it.",
    why: [
      "One simple question catches this: if there's more of this, should the answer go up or down? More drag has to make the peak lower, so if your formula makes it higher, something is upside down.",
      "It works for coils too. A larger coil is like a heavier block, so the frequency has to go down. If yours goes up, flip the fraction over.",
    ],
    fix: "Before you answer, say in words which way it should go: up or down when one number grows, along with the motion or against it.",
    always: "If there's more of this, should the answer go up or down?",
  },
  {
    id: "turns-or-radians", habit: "units", name: "Mixed up hertz and radians per second",
    thinking: "Both of them say how fast something goes back and forth, and both are counted per second, so the number looks ready to use as it is.",
    why: [
      "If a swing goes back and forth once a second, that's 1 hertz. The arrow behind it makes one full turn in that second, and a full turn is 6.283 radians. So ω is 6.283, not 1.",
      "ω₀² = k/m and ω₀ = 1/√(L C) give you radians per second, but radio dials and tuning forks are marked in hertz. To get from one to the other, there's always a 2π.",
    ],
    fix: "Write the unit next to every frequency. Multiply hertz by 2π to get radians per second, and divide by 2π to go back.",
    always: "The formulas want ω in radians per second, and that's 2π times the hertz.",
  },
  {
    id: "lost-prefix", habit: "units", name: "Lost a power of ten in a unit",
    thinking: "Centimeters, kilohertz, microhenries, picofarads: each of those little prefixes hides a power of ten, and when there are several in one problem, it's easy to lose one.",
    why: [
      "A pico is a millionth of a millionth, 10⁻¹², and a micro is a millionth, 10⁻⁶. Multiply them and you get 10⁻¹⁸, and the root of that is 10⁻⁹. If you slip here, the digits can look fine while the answer is off by a factor of a thousand.",
      "A rough check catches it. Radio stations are between about 100 thousand and 100 million hertz, so if your circuit comes out at 3 hertz, there's a power of ten missing.",
    ],
    fix: "First turn everything into plain units, like meters, farads and hertz, with the powers of ten written out. Only change back at the end.",
    always: "Write out the powers of ten before you multiply: micro is 10⁻⁶, pico is 10⁻¹².",
  },
  {
    id: "any-force-spoils", habit: "limits", name: "Thought a new force ruins the trick",
    thinking: "With just a spring, the trick looks natural. An extra term, a second push or a different start makes the problem look harder, so this seems like the place where the trick should break down.",
    why: [
      "It doesn't matter how many terms there are. What matters is what each one does to X. The spring multiplies X by k, and the drag multiplies it by i ω m γ. Both are fixed numbers, and arrows can handle that.",
      "You can test it by making X twice as big. The spring term doubles and so does the drag term, so the whole left side just doubles. A term with X² would get four times as big, and that's where the trick ends.",
    ],
    fix: "Go through the terms and ask of each one: if x doubles, does this double? If they all do, the trick works.",
    always: "Double x. If every term doubles, you can use arrows.",
  },
  {
    id: "squared-the-arrow", habit: "limits", name: "Squared the whole arrow",
    thinking: "The arrow has worked so well for positions and velocities that it seems it should work for everything. Then a square looks like just one more line of algebra.",
    why: [
      "Take the arrow i. Its real part is 0, so the block is at zero at that moment, and zero squared is 0. But i² is −1. The imaginary part, which was only there to help, has turned up in the real answer.",
      "That's why the lesson had to send air drag with the square of the speed to a computer, and why you take the real part before you work out an energy.",
    ],
    fix: "Look out for squares, for two motions multiplied together, and for anything that doesn't double when x doubles. There, use the real position itself.",
    always: "Before you square anything, take the real part.",
  },
  {
    id: "width-is-only-shape", habit: "picture", name: "Didn't read the width as a time",
    thinking: "A peak is just a curve on paper. A wide one looks big and strong, as if it had more energy or should last longer, or the width may seem to say nothing about time at all.",
    why: [
      "Tap a wine glass and then a cardboard box. The glass rings for seconds, and the box just goes \"tock\". Now sing to them. The glass responds only to its own note, and very sharply, while the box responds a little to almost any note.",
      "That's no accident. The drag that makes a sound die out quickly is the same γ that makes the peak wide, so the width works like a clock.",
    ],
    fix: "Read the width as γ. If γ is small, the vibration dies out slowly.",
    always: "A narrow peak lasts long. A wide one dies out quickly.",
  },
  {
    id: "calculator-angle", habit: "direction", name: "Trusted the calculator's angle",
    thinking: "You divided up by across and asked the calculator for the angle, which works as long as both are positive. But all the calculator sees is the ratio, so it can't know that the arrow points to the left.",
    why: [
      "An arrow that goes 1 across and 1 up is at 45°. One that goes −1 across and 1 up has a ratio of −1, so the calculator says −45°, but a sketch shows you that it's 135°.",
      "You can check it with your hand. Hold a string with some keys on it and shake it quickly back and forth. The keys go left while your hand goes right, so the lag is close to 180°, not a small negative angle.",
    ],
    fix: "Sketch the bottom arrow. If ω₀² − ω² is negative, the arrow points up and to the left, so add 180° to what the calculator says.",
    always: "If you push faster than the natural frequency, the lag is more than 90°.",
  },
  {
    id: "wrong-stand-in", habit: "names", name: "Mixed up who plays which part",
    thinking: "There are a lot of stand-ins here: a coil for a mass, 1/C for a spring, one frequency for the push and another for the thing itself. They look alike on paper, and it's easy to swap two of them.",
    why: [
      "Pour a liter of water into a wide tank and the level hardly rises, so the tank hardly pushes back. That's a large capacitor: a lot of charge for little voltage. Pour it into a narrow tube and the level shoots up, and that's a stiff spring.",
      "The coil resists any change in the current, the way a mass resists any change in its speed. The resistor uses up energy whenever something moves, like drag. And of the two frequencies, ω₀ belongs to the thing left alone, and ω to the push.",
    ],
    fix: "Ask what each part does: resist a change (mass, coil), push back (spring, capacitor), or use up energy (drag, resistor). And in a steady motion, everything runs at the frequency of the push.",
    always: "L is the mass, R is the drag, 1/C is the stiffness, and ω is the push.",
  },
];

/** The answer in words, for problems where one is chosen, from numbers that could also be typed. */
const chosen = (made: Made, unit = ""): Made => {
  // Three digits that count, more only for a number that ends by itself. So nobody can tell the right one by its digits.
  const say = (v: number) => `${num(Number.isInteger(v) || Math.abs(round(v, 4) - v) < 1e-9 * Math.abs(v) ? v : round(v))}${unit === "°" || unit === "%" || unit === "" ? unit : ` ${unit}`}`;
  return { ...made, typed: undefined, right: { ...made.right, text: say(made.right.value as number) }, wrong: made.wrong.map((w) => ({ ...w, text: say(w.value as number) })) };
};
/** Sometimes typed, sometimes chosen. */
const either = (r: Random, made: Made): Made => (r.chance(0.35) ? chosen(made, made.typed?.unit) : made);
const TURN = 2 * Math.PI, rad = Math.PI / 180;
/** A number below a line or behind a sign: in brackets if it is written with a power of ten. */
const br = (x: number, digits = 3): string => { const t = num(x, digits); return /×|10[⁻⁰¹-⁹]/.test(t) || x < 0 ? `(${t})` : t; };
const next = (n: number): string => `${n < 0 ? "−" : "+"} ${num(Math.abs(n))}`;
const cx = (a: number, b: number): string => (b === 0 ? num(a) : `${num(a)} ${b < 0 ? "−" : "+"} ${Math.abs(b) === 1 ? "" : `${num(Math.abs(b))} `}i`);

/** Shakes something from rest in small steps until the start is forgotten, and measures how far it swings and how late it is. */
const shaken = (own: number, drag: number, push: number, w: number): { size: number; late: number } => {
  const b = moving({}, (q) => [push * Math.cos(w * q.t) - own * q.x - drag * q.vx, 0], (q) => q.t > 16 / drag, 0.02 / Math.max(w, Math.sqrt(own), drag));
  const turn = w * b.t - Math.atan2(-b.vx / w, b.x);
  return { size: Math.hypot(b.x, b.vx / w), late: turn - TURN * Math.floor(turn / TURN + 1e-3) };
};
/** Leans on the spring with a steady push, lets it come to rest, and measures how far it gives way. */
const leaning = (own: number, push: number): number => moving({}, (q) => [push - own * q.x - 2 * Math.sqrt(own) * q.vx, 0], (q) => q.t > 16 / Math.sqrt(own), 0.01 / Math.sqrt(own)).x;
/** Without drag: the start from which it is on the opposite side after half a cycle of the push, found from two trial starts. */
const repeating = (own: number, push: number, w: number): number => {
  const T = Math.PI / w, miss = (c: number) => moving({ x: c }, (q) => [push * Math.cos(w * q.t) - own * q.x, 0], (q) => q.t > T * 0.9999, T / 4000).x + c, a = miss(0);
  return a / (a - miss(1));
};
/** ω₀², γ and ω for which the bottom arrow has sides and length in whole numbers. */
const BOTTOMS = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 6, 10], [6, 8, 10], [15, 8, 17], [8, 15, 17], [9, 12, 15], [12, 9, 15], [24, 7, 25], [7, 24, 25], [20, 21, 29], [21, 20, 29], [16, 12, 20], [15, 20, 25], [24, 10, 26], [24, 18, 30], [32, 24, 40], [40, 30, 50], [30, 16, 34], [60, 25, 65], [48, 14, 50]].flatMap(([a, up, long]) =>
  [2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 15].flatMap((w) => [a, -a].map((across) => ({ own: w * w + across, drag: up / w, w, across, up, long }))).filter((b) => Number.isInteger(b.drag * 4) && b.drag <= 5 && b.own >= 4 && Math.sqrt(b.own) > 1.5 * b.drag));
const SHAKEN = ["A block on a spring", "A shop sign on its bracket", "A lamp on a long arm", "A machine on rubber feet", "A diving board", "A flagpole", "A buoy in the water", "A thin shelf"] as const;
/** The slowest and the fastest ω₀ that such a thing has. */
const RHYTHM: Record<(typeof SHAKEN)[number], [number, number]> = { "A block on a spring": [2, 20], "A shop sign on its bracket": [5, 20], "A lamp on a long arm": [4, 20], "A machine on rubber feet": [9, 30], "A diving board": [7, 20], "A flagpole": [3, 15], "A buoy in the water": [1, 5], "A thin shelf": [10, 30] };
const shakenAt = (r: Random, w0: number): string => r.pick(SHAKEN.filter((t) => RHYTHM[t][0] <= w0 && w0 <= RHYTHM[t][1]));

const timing = fromCases({
  1: [
    (r) => {
      const [what, when, against] = r.pick([["push a child on a swing", "every time the swing starts to move away from you", "every time the swing is still coming toward you"], ["ring a heavy church bell with a rope", "every time the rope starts to go down by itself", "every time the rope is still on its way up"], ["rock a car out of a muddy hole", "every time the car starts to roll forward", "every time the car is rolling back toward you"], ["shake the last apples out of a thin tree", "every time the trunk starts to move away from you", "every time the trunk is still coming back toward you"]] as const);
      return {
        question: `You want to ${what}, but you aren't very strong. What's the best way to do it?`,
        right: [`With a small push ${when}`, "Each push goes along with the motion, so each one adds a little, and after many of them that's a lot."],
        wrong: [["With one single push, as strong as you can make it", "That gives you one small swing, and then it dies away. Many small pushes can add up to far more.", "strength-not-timing"], [`With a small push ${against}`, "Then you're pushing against the motion, and each push takes some energy away.", "wrong-way"], ["With quick pushes, as many as you can fit in", "Some of them help and others hold it back, so they nearly cancel.", "strength-not-timing"]],
        solution: ["A push adds energy when it goes along with the motion and takes energy away when it goes against it.", "So the push has to come at the right moment, and at the same moment in every cycle.", "Then all those small amounts of energy add up."],
        sense: "That's how a child can get a grown-up swinging, and how one person can ring a bell that weighs two tons.",
        because: "Work is force times the distance moved along it. A push that goes along with the motion does positive work every single time, however weak it is.",
      };
    },
    (r) => {
      const [story, own, full, weak, but, thin, no] = r.pick([
        ["You hum up the scale in a small tiled bathroom. At one low note the whole room booms, but at the others it stays quiet, even when you hum them louder", "that note is the room's natural frequency", "that note is the frequency at which the air in the room vibrates by itself", "you hummed that note louder than the rest", "You hummed other notes louder, and the room stayed quiet.", "small rooms make every note sound louder", "The room is just as small for all the other notes, and it stays quiet for them."],
        ["A washing machine speeds up for its spin cycle. For a moment it shakes wildly, and then it calms down again, even though it's spinning faster", "the drum just hit the machine's natural frequency", "for a moment, the drum turned at the frequency at which the machine rocks on its feet by itself", "the drum was turning fastest at that moment", "It kept speeding up and got calmer, so speed alone isn't the reason.", "the whole machine is too light for its heavy drum", "It's just as light at full speed, and there it's calm."],
        ["In an old bus, the mirror buzzes loudly at one engine speed. When the engine runs faster, it's quiet", "the engine hits the mirror's natural frequency", "the engine shakes the bus at the frequency at which the mirror vibrates by itself", "the engine shakes hardest at that speed", "At higher speed the engine shakes the bus at least as hard, and the mirror is quiet.", "the mirror is too loose on its arm to hold still", "It's just as loose when the engine runs faster, and then it's quiet."],
        ["A singer holds one note, and a glass on the shelf starts to hum. A louder note at another pitch does nothing", "that note is the glass's natural frequency", "that note is the frequency at which the glass vibrates by itself", "the first note was the louder one", "The other note was louder and did nothing, because it had the wrong pitch.", "the glass is so thin that any sound can move it", "It's just as thin when the louder note comes, and it stays silent."],
      ] as const);
      return {
        question: `${story}. Why?`,
        right: [`Because ${own}`, "So every push comes at the right moment, and the small pushes add up."],
        wrong: [[`Because ${weak}`, but, "strength-not-timing"], [`Because ${thin}`, no, "strength-not-timing"]],
        solution: ["It happens at one frequency only, and not at a faster or slower one. That's the sign of a resonance.", `So there must be a natural frequency involved: ${full}.`, "At any other frequency, the pushes sometimes go with the motion and sometimes against it, so they cancel."],
        sense: "You can always test for it the same way: change the frequency a little, and the effect goes away.",
        because: "If you change the pace slightly, the pushes are hardly any stronger or weaker, but the shaking changes enormously. So it has to be the frequency.",
      };
    },
    (r) => {
      const [who, on] = r.pick([["Soldiers march in step", "a light footbridge"], ["A gym class jumps to the beat of the music", "the floor of an upper story"], ["Fans jump together to a song", "the stand of a stadium"]] as const);
      return {
        question: `${who} on ${on}, and it begins to swing more and more. What's the quickest way to stop it without anybody leaving?`,
        right: ["Everybody gets out of step", "Then some push while others lift, so the pushes no longer arrive together at the right moment."],
        wrong: [["Everybody spreads out evenly", "That spreads the weight, but the pushes still all come at the same moment.", "strength-not-timing"], ["Everybody lands more softly, but still together", "That helps a little, but small pushes with the right timing still build up.", "strength-not-timing"]],
        solution: ["The swinging grows because every push comes at the same point in the motion.", "The people weigh the same in step or out of step. What changes is the timing.", "Out of step, the pushes come at all different moments, and most of them cancel."],
        sense: "In 2000 a new footbridge in London began to sway sideways, and the people on it fell into step with the swaying. It had to be closed after two days.",
        because: "When the pushes come at random moments, about as many go against the motion as with it, so the total work is close to nothing.",
      };
    },
    (r) => {
      const n = r.pick([256, 440, 523]);
      return {
        question: `Two ${n} Hz tuning forks are standing on a table. You strike one, and after a while the other one hums too, though nobody touched it. A third fork, at ${n + r.pick([30, 40, 60])} Hz, stays silent. Why?`,
        right: ["Only the second fork is pushed at its own natural frequency", "The sound pushes both forks equally hard, but for the third one the pushes soon come at the wrong moments."],
        wrong: [["The sound from the first fork is too weak to reach the third one", "It reaches both of them just as well. You could swap the two forks and nothing would change.", "strength-not-timing"], ["A higher fork is stiffer, so it takes longer to get started", "It never starts, no matter how long you wait, because the pushes keep getting out of step with it.", "strength-not-timing"]],
        solution: [`The sound from the first fork gives ${n} tiny pushes every second.`, "For an identical fork, each push comes exactly one vibration after the last, so they add up.", "For the other fork they're soon out of step, and what a few pushes have built up, the next ones take away."],
        sense: "If you stick a bit of wax on the second fork, it gets a little slower, and then it stays silent as well.",
        because: "Swap the two forks, or make the sound a little louder, and still only the matching one responds. So it can't be the place or the strength.",
      };
    },
  ],
  2: [
    (r) => {
      const k = r.pick([[2, "second"], [3, "third"]] as const);
      return {
        question: `You push a swing only every ${k[1]} time it comes back, but always at the right moment. Does it still get going?`,
        right: ["Yes, because each push still goes along with the motion", "In between, the swing keeps its own timing, so each push finds it in the right place. It just grows more slowly."],
        wrong: [["No, because so few pushes aren't strong enough to build it up", "Fewer pushes work too, as long as each one comes at the right moment. It just takes longer.", "strength-not-timing"], ["Yes, but it ends up swinging at the slower pace of your pushes", `Between two pushes the swing is on its own, so it keeps its natural frequency. Your timing works anyway, because exactly ${k[0]} full swings fit between two pushes.`, "follows-the-push"]],
        solution: ["What counts is when each push comes, not how many there are.", `After ${k[0]} full swings it's moving away from you again, just as it was at the last push, so the push helps.`, `Between pushes, drag takes a little energy ${k[0]} times instead of once. So the swing doesn't end up as big as it would with a push every time.`],
        sense: "Parents do it all the time when they're talking to somebody while they push.",
        because: "Each push does positive work, since it goes along with the motion. So energy keeps building up until the drag takes it away just as fast.",
      };
    },
    {
      question: "You push a swing exactly twice in each cycle, evenly spaced and always in the same direction. What happens?",
      right: ["Hardly any swing builds up", "One push helps and the next one holds it back, because half a cycle after moving away from you, the swing is moving toward you."],
      wrong: [["It gets twice as high as with one push", "The second push meets the swing on its way back and takes away what the first one gave.", "strength-not-timing"], ["It swings twice as fast", "The swing keeps its natural frequency. That depends on its length, not on you.", "follows-the-push"]],
      solution: ["Say the first push comes as the swing passes the middle, moving away from you.", "The second push comes half a cycle later, when the swing is passing the middle again, but now moving toward you.", "So the first push adds energy, and the second one takes about the same amount away."],
      sense: "If you could pull every second time instead of pushing, both would help.",
      because: "Half a cycle later the velocity is just as large but opposite, so the same force does the same amount of work with a minus sign.",
    },
    (r) => {
      const what = r.pick(["a pushed swing", "a bridge with people walking on it in step", "a wine glass that somebody is singing to", "a building in an earthquake"]);
      return {
        question: `Think of ${what}, driven exactly at its natural frequency. Why doesn't the motion keep growing forever?`,
        right: ["The loss to drag grows until it equals what the push puts in", "Drag grows with the speed, so a larger swing loses more energy in each cycle. At some size the loss equals the gain, and the swing stays there."],
        wrong: [["The push gets weaker and weaker after a while", "The push is just as strong in every cycle. What grows is the loss.", "strength-not-timing"], ["The push has a limited strength, and the swing can only be as large as the push", "A gentle push can build up a swing far larger than it could hold in place by itself, so strength alone doesn't set the limit.", "strength-not-timing"]],
        solution: ["The push puts in some energy in every cycle.", "Drag takes some out, and it takes more when the motion is faster.", "As long as more goes in than comes out, the swing grows. Once the two are equal, it stays the size it is."],
        sense: "In the formula, the swing at resonance is F/(m γ ω₀). If there were no drag, nothing would stop it.",
        because: "When the swing is twice as big, the same push does twice the work, but the drag takes four times as much. So the loss always catches up.",
      };
    },
    (r) => {
      const [fix, does, own] = r.pick([["stiffer beams", "Stiffer means faster", "above"], ["a much heavier deck", "Heavier means slower", "below"]] as const);
      return {
        question: `People take about 2 steps a second. A light footbridge bounces up and down about 2 times a second by itself, so it shakes badly. The builders give it ${fix}. Why does that help?`,
        right: [`It moves the bridge's natural frequency well ${own} that of the steps`, `${does}. The steps are the same as before, but they no longer come at the right moments.`],
        wrong: [["It makes the steps of the people weaker than they were before", "Nobody walks any differently. The same pushes now meet a bridge with a different natural frequency.", "strength-not-timing"], ["It makes the bridge so strong that small pushes can't move it", "Small pushes can move much stronger bridges if the timing is right. That's why it's the frequency that has to change.", "strength-not-timing"]],
        solution: ["The trouble was that two frequencies matched, both at about 2 a second.", `The natural frequency of the bridge comes from ω₀² = k/m. ${does}.`, `Once it's well ${own} 2 a second, the pushes no longer add up.`],
        sense: "The other cure is drag, which lowers the peak. That's what they did with the new footbridge in London, which got large dampers.",
        because: "Near the peak, a small change in frequency makes the swing many times smaller, while the pushes themselves stay exactly the same.",
      };
    },
    {
      question: "A swing is already going high. You start pushing it at its natural frequency, but always as it's coming toward you. What happens?",
      right: ["It swings lower and lower, until it nearly stops", "Each push goes against the motion and takes energy out."],
      wrong: [["It gets higher, because the frequency is right", "The frequency is right, but the moment is wrong. Now the same small amounts are being taken away.", "wrong-way"], ["It keeps swinging as before, because small pushes are too weak to stop it", "They're just as strong as the ones that can build up a swing. Small amounts add up in both directions.", "strength-not-timing"]],
      solution: ["The frequency matches, so every push meets the swing at the same point.", "But at that point the swing is moving toward you while you push it away, so the force is opposite to the motion.", "Every push takes a bit of energy out, and those bits add up too."],
      sense: "That's how you'd stop a swing gently. Engineers do the same thing with a heavy weight high up in a tower, which swings against the motion of the building.",
      because: "When a force acts against the motion, its work is negative, and here that happens in every cycle.",
    },
  ],
  3: [
    {
      question: "In the great earthquake of 1985, the soft ground under Mexico City swung slowly, about once every 2 seconds, for more than a minute. Most 2-story houses stayed up, and so did a 44-story tower, but many buildings with 6 to 15 stories fell. Why those?",
      right: ["Their natural frequency was close to the ground's", "A low house swings much faster than that and a tower much more slowly, so neither one could build up a large swing."],
      wrong: [["They were a lot heavier than the low houses nearby", "The tower was far heavier, and it stayed up.", "strength-not-timing"], ["The ground under them was shaking harder", "Low and tall buildings stood side by side on the same streets, on the same ground.", "strength-not-timing"]],
      solution: ["If strength or weight decided it, the damage would keep growing with the height. But it was worst in the middle.", "So look for something that peaks in the middle, and that's a resonance.", "A building takes about a tenth of a second per story to swing back and forth, so 6 to 15 stories means about 0.6 to 1.5 seconds. As it starts to crack it gets softer and slower, and it drifts right toward the 2 seconds of the ground."],
      sense: "Each building picks its own frequency out of the shaking, the way a radio picks out its station.",
      because: "The very same shaking left shorter and taller neighbors standing. The natural frequency is what sets the three kinds apart.",
    },
    (r) => {
      const what = r.pick([["The wind blows in gusts with no rhythm at all, and yet a flagpole swings back and forth at a steady frequency", "pole"], ["Waves slap against a moored boat at random moments, and yet the boat rolls at a steady frequency", "boat"], ["Cars drive over a bridge at all kinds of moments, and yet instruments show it humming at one steady frequency", "bridge"]] as const);
      return {
        question: `${what[0]}. How can that be?`,
        right: [`Random pushes contain every frequency, and the ${what[1]} picks out its own`, "There's a little of every frequency in them, and all the others cancel out. What's left is its own, a bit stronger at some times and weaker at others."],
        wrong: [[`The pushes must secretly have been coming at the natural frequency of the ${what[1]}`, "They don't need to. Clap your hands near an open piano, and the strings will pick their own notes out of the clap.", "follows-the-push"], [`There was one strong push at the start, and the ${what[1]} has been swinging ever since`, "Drag would have stopped it long ago, so energy has to keep coming in.", "strength-not-timing"]],
        solution: ["A push at a random moment may help or hold back.", `But whatever part of the pushing comes at the natural frequency of the ${what[1]} adds up over many cycles, and the rest cancels.`, `So the ${what[1]} works like a filter: many frequencies go in, and one comes out.`],
        sense: "That's how the slow ringing of the whole atmosphere was found, in ordinary weather data.",
        because: `If you hit it just once, which has no rhythm at all, it swings at its natural frequency afterward.`,
      };
    },
    (r) => {
      const [T, long] = r.pick([[12, "the whole basin"], [10, "the whole basin"], [8, "the whole harbor"]] as const), n = r.pick([4, 5, 6]);
      return {
        question: `Left alone, the water in a long harbor sloshes from end to end and back in ${T} minutes. Long, low waves come in from the sea, one every ${T} minutes and only ${n} cm high, and yet the water in the harbor goes up and down by a meter. Where does all that energy come from?`,
        right: ["From many small waves, whose pushes have added up over a long time", `Each wave comes just when ${long} is ready for the next push, and each one leaves some of its energy there.`],
        wrong: [["From the resonance itself, which makes energy, and that's why it's dangerous", "Resonance doesn't make any energy. It just collects it, wave after wave, while very little is lost.", "strength-not-timing"], [`From a single large wave that must have come in without being noticed`, "One large wave would slosh a few times and die away. The harbor keeps swinging because it's being fed all the time.", "strength-not-timing"]],
        solution: [`The waves come at the harbor's natural frequency, once every ${T} minutes.`, "So each one pushes along with the motion and adds its energy to what's already there.", "The water keeps rising until friction, and the water escaping through the mouth, take away as much as one wave brings in."],
        sense: "Harbor masters know this well. Boats can snap their ropes on days when the sea outside looks calm.",
        because: "Count the energy. One low wave carries only a little, but dozens of them come in before the energy of the first one is used up.",
      };
    },
    (r) => {
      const heavy = r.pick(["a tall tower", "a slender chimney", "a skyscraper"]);
      return {
        question: `Near the top of ${heavy}, a weight of many tons hangs on springs, tuned to the natural frequency of the building. When the wind makes the building sway, the weight starts to swing a quarter of a cycle behind it. What does that do for the building?`,
        right: ["It pushes against the motion of the building and takes its energy", "A quarter of a cycle late is exactly what makes it act like drag. Dampers next to the weight turn the energy into heat."],
        wrong: [["It makes the swaying worse, because the two frequencies are the same", "The building is driving the weight, not the other way around. The energy flows into the weight and gets used up there.", "wrong-way"], ["It only makes the building heavier, so that the wind can't move it", "Then it wouldn't need springs, and it wouldn't have to be tuned.", "strength-not-timing"]],
        solution: ["Here the building is the hand that pushes, and the weight is the swing.", "At resonance the swing runs a quarter of a cycle behind the push. The spring that drags the weight along also pulls back on the building.", "With that lag, the pull on the building is always opposite to its velocity, so it takes energy out in every cycle, just as drag does."],
        sense: "You can visit a weight like this in a skyscraper in Taipei. It's a golden ball of 660 tons, and in a big storm it swings by about a meter.",
        because: "A building's velocity is always a quarter of a cycle ahead of its position. A force that runs a quarter of a cycle behind the position is therefore exactly opposite to the velocity.",
      };
    },
    {
      question: "You push a swing ten times at its natural frequency. Then you try again with ten pushes that come 5 percent too fast, starting at the right moment both times. How do the two swings compare after ten pushes?",
      right: ["The second is smaller, since its pushes get out of step", "Ten times 5 percent is half a cycle, so the last pushes come almost half a cycle too early, and they work against the motion."],
      wrong: [["They're nearly the same, since 5 percent is hardly anything", "Each push comes only a little earlier than it should after the last one, but those errors add up.", "strength-not-timing"], ["The second is larger, because the pushes come faster", "There are ten pushes both times, all equally strong. The only difference is when they come.", "strength-not-timing"]],
      solution: ["The first push is right. The second comes 5 percent of a cycle too early, the third 10 percent, and so on.", "After about five pushes you're a quarter of a cycle off, and from then on the pushes start to take energy away.", "By the tenth push you're nearly half a cycle off, pushing straight against the motion."],
      sense: "The longer a motion lasts, the more exactly you have to match its frequency. That's why small drag and a narrow peak go together.",
      because: "Draw ten arrows, each turned by 5 percent of a full turn from the last. Tip to tail they bend into a half circle, which is clearly shorter from end to end than ten arrows in a straight line.",
    },
  ],
});

const LINEAR = [["a force proportional to how fast the acceleration changes", "One more rate of change is one more factor of i ω, so X is still only multiplied by a number."], ["a second spring that also pulls back in proportion to x", "It only makes k larger, so X is still multiplied by an ordinary number."], ["drag in thick oil that's proportional to the speed", "The velocity is i ω X. That turns the arrow and stretches it, but nothing gets squared."], ["a force from the surrounding water that's proportional to the acceleration", "The acceleration is −ω² X, so X is only multiplied by a number, as if the mass were larger."]] as const;
const BENT = [["air drag that grows as the square of the speed", "speed"], ["a rubber buffer that pushes back as the cube of x", "distance"], ["dry friction that's the same at every speed", "speed"], ["a magnet whose pull falls off as the square of the distance", "distance"]] as const;
const law = fromCases({ 1: [], 2: [
  (r) => {
    const [bad, of] = r.pick(BENT), fine = r.some(LINEAR, 2);
    return {
      question: "A block hangs on a spring and is pushed with F cos ωt, and one more force acts on it. For which of these can't you use the turning arrow the way the lesson did?",
      right: [`For ${bad}`, `When the ${of} doubles, this force doesn't double, so the real and imaginary parts of the arrow would get mixed up.`],
      wrong: fine.map(([what, why]) => [`For ${what}`, why, "any-force-spoils"] as [string, string, string]),
      solution: ["The trick needs one thing: twice the motion has to give twice the force, in every term.", `${fine.map(([what]) => what[0].toUpperCase() + what.slice(1)).join(" passes. ")} passes too.`, `The one that's left doesn't, so you'd have to follow the motion in small steps instead.`],
      sense: "A law can have many terms and still be easy. It takes only one term of the wrong kind to make it hard.",
      because: `Try two motions at once, a real one and an imaginary one. In a term that isn't proportional, each of them changes the force that the other one feels, so they no longer go their separate ways.`,
    };
  },
  (r) => {
    const [one, two] = r.some(PEOPLE, 2), A = r.pick([2, 3, 4, 6]);
    return {
      question: `${one} and ${two} want the energy ½ k x² of a block whose position is the real part of the arrow X = ${A} e^(iωt). ${one} squares the arrow first and takes the real part at the end. ${two} takes the real part first and then squares it. What do they get at the moment when X = ${A} i?`,
      right: [`${one} gets a negative energy, ${two} gets zero`, `The block is at x = 0 then, so ${two} is right. But (${A} i)² = −${A * A}, and that gives ${one} a negative energy.`],
      wrong: [["They both get zero, since the real part is zero", `${one} squares first, and (${A} i)² = −${A * A} is an ordinary number, so its real part isn't zero.`, "squared-the-arrow"], [`They both get ½ k × ${A * A}, since the arrow is ${A} long`, `That's the energy at the far end of the swing. At this moment the block is in the middle.`, "not-asked"]],
      solution: [`X = ${A} i points straight up, so its real part is 0. The block is in the middle, and the spring holds no energy.`, `${two} has x = 0, so ½ k x² = 0.`, `${one} has (${A} i)² = ${A * A} × i² = −${A * A}. That gives a negative energy, which a spring can't have.`],
      sense: "If you ever get a negative energy for a spring, it's a sign that something was squared too early.",
      because: "If you measured the block with a ruler at that moment, you'd read zero. However you calculate it, the energy of the spring has to agree with the ruler.",
    };
  },
], 3: [
  (r) => {
    const [a, b] = r.pick([[2, 5], [3, 7], [4, 9], [1.5, 6]]);
    return {
      question: `Two hands push the same block at once, one at ω = ${a} and the other at ω = ${b}. It has an ordinary spring, and drag proportional to the speed. How do you find the motion?`,
      right: ["Solve it for each push alone, each with its own ω, and add the two positions", "The law only adds things and multiplies them by numbers, so the two motions don't disturb each other."],
      wrong: [[`Use the average frequency, ω = ${num((a + b) / 2)}, and solve it as if there were one push`, "Nothing is pushing at that frequency. The block follows both frequencies at once.", "any-force-spoils"], ["Add the two bottom arrows, and divide both pushes by the sum", "Each bottom arrow belongs to its own ω, so they're parts of two separate problems.", "wrong-stand-in"], ["It can't be done with arrows, because two pushes at once are too much for the trick", "More terms do no harm, as long as nothing gets squared.", "any-force-spoils"]],
      solution: ["Nothing in the law is squared. So if x₁ goes with the push F₁ and x₂ with F₂, then x₁ + x₂ goes with F₁ + F₂.", `So work out one arrow with ω = ${a} and another with ω = ${b}.`, "Take the real part of each and add them, moment by moment. The two arrows turn at different rates, so you can't just add their lengths."],
      sense: "Radio depends on this. Hundreds of stations push on the circuit at once, and it responds to each one as if it were alone.",
      because: "Put the sum of the two motions into the law. The accelerations add, the velocities add, the positions add, and on the other side you have the two pushes added.",
    };
  },
  (r) => {
    const back = r.chance(0.5), i = back ? "−i" : "i";
    return {
      question: `You know the arrow X of a pushed swing. Now somebody pushes just as hard and at the same frequency, but a quarter of a cycle ${back ? "later" : "earlier"}. What's the new arrow?`,
      right: [`${i} X`, `The arrow of the push gets multiplied by ${i}, and X is F/m divided by the same bottom as before. So X turns by the same angle.`],
      wrong: [[`${back ? "i" : "−i"} X`, `That's a quarter of a cycle ${back ? "earlier" : "later"}. The arrows turn counterclockwise as time goes on.`, "wrong-way"], ["X, because the same push gives the same swing", "It's just as big, but everything happens at a different time, and the direction of the arrow is what tells you when.", "not-asked"], ["You'd have to solve it all over again, since the start has changed", "The steady swing doesn't depend on how it started. Only the arrow on top of the fraction has turned.", "any-force-spoils"]],
      solution: [`A quarter of a cycle ${back ? "later means that the arrow of the push is a quarter turn behind" : "earlier means that the arrow of the push is a quarter turn ahead"}, so F becomes ${i} F.`, "X = (F/m) ÷ (ω₀² − ω² + i γ ω), and the bottom hasn't changed.", `So X becomes ${i} X. It's as long as before, just turned by the same quarter.`],
      sense: "Everything has just been shifted in time, as if you'd started your watch at a different moment.",
      because: `Shift your clock by a quarter of a cycle, and the new push looks exactly like the old one. So the swing has to look the same too.`,
    };
  },
] });

const trick: Idea["make"] = (r, level): Made | null => {
  if (level === 1) {
    const [what, rhythms, sizes] = r.pick([["a child's swing", [2, 2.2, 2.5, 3], [300, 400, 500, 800]], ["a block on a spring", [3, 4, 5, 6, 8, 10], [10, 20, 30, 50]], ["a flagpole", [4, 5, 6, 8], [5, 10, 20]], ["a loudspeaker cone", [200, 300, 400, 600], [0.5, 1, 2]], ["a floating buoy", [2, 3, 4], [100, 200, 300]]] as const);
    const w = r.pick<number>(rhythms), A = r.pick<number>(sizes), speed = r.chance(0.5), value = speed ? w * A : w * w * A;
    const unit = speed ? "mm/s" : "mm/s²";
    return either(r, {
      question: `The arrow X for the position of ${what} is ${num(A)} mm long and turns at ω = ${num(w)} radians per second. How long is the arrow of its ${speed ? "velocity" : "acceleration"}?`,
      right: { value, why: speed ? `The velocity is i ω X. The i only turns it, so its length is ${num(w)} × ${num(A)} = ${num(value)}.` : `The acceleration is i ω times i ω times X, so its length is ${num(w)} × ${num(w)} × ${num(A)} = ${num(value)}.` },
      wrong: [
        { value: speed ? w * w * A : w * A, why: speed ? "That's the acceleration. For the velocity you multiply by ω only once." : "That's the velocity. For the acceleration you take the rate of change once more.", mistake: "not-asked", work: [speed ? `${num(w)}² × ${num(A)} = ${num(w * w * A)}` : `${num(w)} × ${num(A)} = ${num(w * A)}`] },
        { value: speed ? A / w : A / (w * w), why: "You divided. Swinging faster means more speed and more acceleration, so multiply.", mistake: "wrong-way", work: [speed ? `${num(A)} ÷ ${num(w)} = ${num(A / w)}` : `${num(A)} ÷ ${num(w * w)} = ${num(A / (w * w))}`] },
        { value: A, why: `That's the arrow of the position. Its rate of change is a new arrow with a length of its own, which gets longer as ω goes up.`, mistake: "not-asked" },
      ],
      typed: { unit, hint: `Taking a rate of change means multiplying by i ω. ${speed ? "What does the i do to the length?" : "For the acceleration, you do that twice."}` },
      solution: ["In a tiny time s the arrow gets multiplied by 1 + i ω s, so its rate of change is i ω times the arrow.", speed ? `The velocity is i ω X. The i is a quarter turn, and the ω makes it ${num(w)} times as long: ${num(w)} × ${num(A)} = ${num(value)} ${unit}.` : `For the acceleration, do it twice: i ω × i ω × X = −ω² X. That's ${num(w * w)} times as long: ${num(w * w)} × ${num(A)} = ${num(value)} ${unit}, pointing opposite to X.`],
      sense: speed ? `That's the top speed, which it reaches in the middle, a quarter of a cycle before the farthest point.` : "That's the largest acceleration. It comes at the far ends, and it points back toward the middle.",
      proof: () => { const x = (t: number) => A * Math.cos(w * t), h = 1e-4 / w; let most = 0; for (let j = 0; j < 400; j++) { const t = (j / 400) * (TURN / w); most = Math.max(most, speed ? Math.abs(x(t + h) - x(t - h)) / (2 * h) : Math.abs(x(t + h) - 2 * x(t) + x(t - h)) / (h * h)); } return most; },
    });
  }
  if (r.chance(level === 2 ? 0.35 : 0.4)) return law(r, level);
  const w0 = r.pick([3, 4, 5, 6, 8, 10, 12]), own = w0 * w0, w = r.not(2, 14, [w0]), g = r.pick([0.5, 1, 1.5, 2, 3]), across = own - w * w, up = g * w;
  const find = (x: (t: number) => number, more = 0) => { const h = 1e-3 / w, at = (t: number) => (x(t + h) - 2 * x(t) + x(t - h)) / (h * h) + (g * (x(t + h) - x(t - h))) / (2 * h) + own * x(t) + (more * (x(t + 2 * h) - 2 * x(t + h) + 2 * x(t - h) - x(t - 2 * h))) / (2 * h ** 3); return cx(round(at(0), 4), round(-at(TURN / 4 / w), 4)); };
  if (level === 2) {
    if (across === 0 || g === 1) return null;
    const right = cx(across, up);
    return {
      question: `The law for a pushed block is a + ${num(g)} v + ${own} x = (F/m) cos ωt. You push at ω = ${w} radians per second. On the left side, what number is the arrow X multiplied by?`,
      right: { text: right, value: right, why: `The acceleration gives −${w}² = −${w * w}, the drag gives i × ${num(g)} × ${w} = ${num(up)} i, and the spring gives ${own}. The part without i is ${own} − ${w * w} = ${num(across)}.` },
      wrong: [
        { text: cx(own + w * w, up), value: cx(own + w * w, up), why: "The acceleration is i ω times i ω, and i² is −1, so its term gets subtracted from the spring's.", mistake: "wrong-way", work: [`${own} + ${w * w} = ${own + w * w}`] },
        { text: cx(across, g), value: cx(across, g), why: `Drag depends on the velocity, which is i ω X, so you still need the ω = ${w}.`, mistake: "not-asked", work: [`${num(g)} v gives ${num(g)} i`] },
        { text: cx(w0 - w, up), value: cx(w0 - w, up), why: "Both frequencies are squared here. The spring gives ω₀², and the acceleration gives −ω².", mistake: "square-lost", work: [`${w0} − ${w} = ${num(w0 - w)}`] },
      ],
      solution: ["Taking a rate of change means multiplying by i ω.", `So a is (i × ${w})² X = −${w * w} X, and ${num(g)} v is ${num(g)} × i × ${w} X = ${num(up)} i X. The spring term is ${own} X.`, `Together: (${own} − ${w * w} + ${num(up)} i) X = (${right}) X.`],
      sense: across > 0 ? "You're pushing below the natural frequency, so the part without i is positive." : "You're pushing above the natural frequency, so the part without i is negative.",
      proof: () => find((t) => Math.cos(w * t)),
    };
  }
  const j = r.pick([0.1, 0.2, 0.5]), all = up - j * w ** 3, right = cx(across, round(all, 6));
  if (across === 0 || all === 0 || w > 10) return null;
  return {
    question: `A certain machine obeys the law a + ${g === 1 ? "" : `${num(g)} `}v + ${own} x + ${num(j)} u = push. The new kind of term, u, is how fast the acceleration changes. You push at ω = ${w} radians per second. On the left side, what number is the arrow X multiplied by?`,
    right: { text: right, value: right, why: `One more rate of change means one more factor of i ω: (i ω)³ = −i ω³. So the new term is −${num(j)} × ${w}³ i = −${num(j * w ** 3)} i. The rest is ${num(across)} ${next(up)} i.` },
    wrong: [
      { text: cx(across, round(up + j * w ** 3, 6)), value: cx(across, round(up + j * w ** 3, 6)), why: "i × i × i is −i, not i, so this term works against the drag.", mistake: "wrong-way", work: [`${num(up)} + ${num(j * w ** 3)} = ${num(up + j * w ** 3)}`] },
      { text: cx(round(across - j * w ** 3, 6), up), value: cx(round(across - j * w ** 3, 6), up), why: "Three factors of i don't make an ordinary number. It takes an even number of them.", mistake: "sides-added", work: [`${num(across)} − ${num(j * w ** 3)} = ${num(across - j * w ** 3)}`] },
      { text: cx(across, round(up - j * w, 6)), value: cx(across, round(up - j * w, 6)), why: "This is the third rate of change, so ω comes in three times.", mistake: "square-lost", work: [`${num(j)} × ${w} = ${num(j * w)}`] },
      { text: "No number, since the trick doesn't work here", value: "none", why: "The term is new, but it doubles when x doubles, so it just multiplies X by one more number.", mistake: "any-force-spoils" },
    ],
    solution: ["Every time you take a rate of change, you multiply by i ω, no matter how often you do it.", `Velocity: i × ${w}. Acceleration: −${w * w}. Its rate of change: −${w * w} × i × ${w} = −${num(w ** 3)} i.`, `Without i: ${own} − ${w * w} = ${num(across)}.`, `With i: ${num(g)} × ${w} − ${num(j)} × ${num(w ** 3)} = ${num(up)} − ${num(j * w ** 3)} = ${num(all)}.`, `Together: ${right}.`],
    sense: "Terms like this really exist. One turns up when a shaking charge gives off light, and the method handles it just as well.",
    proof: () => find((t) => Math.cos(w * t), j),
  };
};

const size: Idea["make"] = (r, level): Made | null => {
  if (level === 1) {
    const f = r.pick([0.5, 1, 2, 3, 4, 5, 6]), w0 = r.pick([2, 4, 5, 8, 10, 12, 15, 20]), g = r.pick([0.2, 0.25, 0.4, 0.5, 0.8, 1, 1.5, 2]), slow = r.chance(0.4), value = (slow ? f / (w0 * w0) : f / (g * w0)) * 100, thing = shakenAt(r, w0);
    if (value < 0.4 || value > 60 || g > w0 / 3) return null;
    return either(r, {
      question: `${thing} has a natural frequency of ω₀ = ${w0} radians per second and a drag of γ = ${num(g)} per second. The push is F/m = ${many(f, "newton")} per kilogram, and you push ${slow ? "back and forth very slowly" : "exactly at the natural frequency"}. How far does it swing to each side, in centimeters?`,
      right: { value, why: slow ? `For a very slow push, only ω₀² is left at the bottom, so it's ${num(f)} ÷ ${w0 * w0} = ${num(value / 100)} m.` : `At ω = ω₀, only the drag part is left at the bottom, γ ω₀ = ${num(g * w0)}, and ${num(f)} ÷ ${num(g * w0)} = ${num(value / 100)} m.` },
      wrong: [
        slow ? { value: (f / (g * w0)) * 100, why: "That's the swing at resonance, but a very slow push is far from the natural frequency.", mistake: "not-asked", work: [`${num(f)} ÷ (${num(g)} × ${w0}) = ${num(f / (g * w0))} m`] } : { value: (f / (w0 * w0)) * 100, why: "That's how far a slow push would move it. At the natural frequency, the spring and the mass cancel, and only the drag holds it back.", mistake: "follows-the-push", work: [`${num(f)} ÷ ${w0 * w0} = ${num(f / (w0 * w0))} m`] },
        { value: (slow ? f / w0 : f / (g * w0 * w0)) * 100, why: slow ? "The natural frequency has to be squared here." : "There's no square on ω₀ here. Drag is proportional to the speed, so ω comes in only once.", mistake: "square-lost", work: [slow ? `${num(f)} ÷ ${w0} = ${num(f / w0)} m` : `${num(f)} ÷ (${num(g)} × ${w0 * w0}) = ${num(f / (g * w0 * w0))} m`] },
        { value: (f / g) * 100, why: slow ? "Drag doesn't matter in a very slow motion, because the speed is nearly zero." : `That's its top speed, ${many(f / g, "meter")} per second. The top speed is ω₀ times the swing, so divide by ${w0} as well.`, mistake: slow ? "one-side-only" : "not-asked", work: [`${num(f)} ÷ ${num(g)} = ${num(f / g)}, read as meters`] },
      ],
      typed: { unit: "cm", hint: `The bottom arrow goes ω₀² − ω² across and γ ω up. Which of the two is left ${slow ? "when ω is nearly zero" : "when ω = ω₀"}?` },
      solution: slow ? ["When ω is nearly zero, so is γ ω, and the part across is just ω₀².", `So the swing is (F/m) ÷ ω₀² = ${num(f)} ÷ ${w0 * w0} = ${num(value / 100)} m, or ${num(value)} cm.`] : ["At ω = ω₀ the part across is zero, and the part up is γ ω₀.", `So the swing is (F/m) ÷ (γ ω₀) = ${num(f)} ÷ (${num(g)} × ${w0}) = ${num(value / 100)} m, or ${num(value)} cm.`],
      sense: slow ? `At the natural frequency, the same push would move it ${num(w0 / g)} times as far.` : `That's ${num(w0 / g)} times as far as with a very slow push.`,
      proof: () => (slow ? leaning(w0 * w0, f) : shaken(w0 * w0, g, f, w0).size) * 100,
    });
  }
  if (level === 2) {
    const b = r.pick(BOTTOMS), A = r.pick([1, 2, 3, 4, 5, 10, 20]), f = round((b.long * A) / 100, 6), w0 = Math.sqrt(b.own), thing = shakenAt(r, w0);
    if (f > 6 || f < 0.2) return null;
    return {
      question: `${thing} has ω₀² = ${b.own} and a drag of γ = ${num(b.drag)} per second. The push is F/m = ${many(f, "newton")} per kilogram, at ω = ${b.w} radians per second. How far does it swing to each side, in centimeters?`,
      right: { value: A, why: `The bottom arrow goes ${num(b.across)} across and ${b.up} up, so its length is ${b.long}, and ${num(f)} ÷ ${b.long} = ${num(A / 100)} m.` },
      wrong: [
        { value: (f / (Math.abs(b.across) + b.up)) * 100, why: "You added the two parts of the bottom, but they're at a right angle.", mistake: "sides-added", work: [`${Math.abs(b.across)} + ${b.up} = ${Math.abs(b.across) + b.up}`, `${num(f)} ÷ ${Math.abs(b.across) + b.up} = ${num(f / (Math.abs(b.across) + b.up))} m`] },
        { value: (f / Math.abs(b.across)) * 100, why: `You left out the drag, which adds ${b.up} at a right angle.`, mistake: "one-side-only", work: [`${num(f)} ÷ ${Math.abs(b.across)} = ${num(f / Math.abs(b.across))} m`] },
        { value: (f / Math.hypot(w0 - b.w, b.up)) * 100, why: "Both frequencies have to be squared in the part across.", mistake: "square-lost", work: [`${num(w0, 4)} − ${b.w} = ${num(round(w0, 4) - b.w)}`, `the bottom would be ${num(Math.hypot(w0 - b.w, b.up))}`] },
        { value: b.long, why: "That's the length of the bottom arrow. You still have to divide F/m by it.", mistake: "not-asked", work: [`√(${Math.abs(b.across)}² + ${b.up}²) = ${b.long}`] },
      ],
      typed: { unit: "cm", hint: "The bottom arrow goes ω₀² − ω² across and γ ω up. Find its length, then divide F/m by it." },
      solution: [`Across: ω₀² − ω² = ${b.own} − ${b.w * b.w} = ${num(b.across)}.`, `Up: γ ω = ${num(b.drag)} × ${b.w} = ${b.up}.`, `The length of the bottom arrow: √(${Math.abs(b.across)}² + ${b.up}²) = ${b.long}.`, `${num(f)} ÷ ${b.long} = ${num(A / 100)} m, or ${num(A)} cm.`],
      sense: `At the natural frequency, ω₀ = ${num(w0)}, the same push would give ${num((f / (b.drag * w0)) * 100)} cm.`,
      proof: () => shaken(b.own, b.drag, f, b.w).size * 100,
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [what, m, own, turns, hold] = r.pick([["A washing machine", 70, 9, [480, 660, 720, 800, 900], "rubber feet"], ["An old refrigerator", 60, 18, [900, 960, 1200, 1500], "rubber feet"], ["A large fan on its frame", 90, 8, [360, 420, 600, 720], "springs"], ["A ship's engine", 2000, 7, [300, 360, 480, 600], "rubber blocks"]] as const);
    const n = r.pick(turns), F = r.pick([100, 150, 200, 300]) * (m > 1000 ? 40 : 1), g = r.pick([4, 5, 6, 8]), w0 = round(TURN * own, 3), w = (TURN * n) / 60, a = w0 * w0 - w * w, up = g * w, long = Math.hypot(a, up), value = (F / m / long) * 1000;
    if (value < 0.05) return null;
    return {
      question: `${what} of ${num(m)} kg stands on ${hold}. Its natural frequency on them is ω₀ = ${num(w0)} radians per second, and the drag is γ = ${g} per second. Its motor makes ${num(n)} turns a minute, and each turn pushes it back and forth once with F = ${num(F)} N. How many millimeters does it shake to each side?`,
      right: { value, why: `${num(n)} turns a minute are ω = ${num(w, 4)} radians per second. The bottom arrow goes ${num(a, 4)} across and ${num(up, 4)} up, so its length is ${num(long, 4)}, and ${num(F)} ÷ ${num(m)} ÷ ${num(long, 4)} is ${num(value / 1000)} m.` },
      wrong: [
        { value: (F / m / Math.hypot(w0 * w0 - (n / 60) ** 2, (g * n) / 60)) * 1000, why: `${num(n / 60)} is the number of turns per second. The formula wants radians per second, so multiply by 2π.`, mistake: "turns-or-radians", work: [`ω = ${num(n)} ÷ 60 = ${num(n / 60)}`] },
        { value: (F / long) * 1000, why: `The formula has F/m on top, so you have to divide the push by the ${num(m)} kg.`, mistake: "not-asked", work: [`${num(F)} ÷ ${num(long, 4)} = ${num(F / long)} m`] },
        { value: (F / m / (w0 * w0)) * 1000, why: "That's how far a steady push would move it, but the motor pushes back and forth.", mistake: "follows-the-push", work: [`${num(F / m, 4)} ÷ ${num(w0 * w0, 4)} = ${num(F / m / (w0 * w0))} m`] },
        { value: (F / m / (Math.abs(a) + up)) * 1000, why: "Across and up are at a right angle, so square them, add, and take the root.", mistake: "sides-added", work: [`${num(Math.abs(a), 4)} + ${num(up, 4)} is about ${num(Math.abs(a) + up, 4)}`] },
      ],
      typed: { unit: "mm", hint: "First change turns per minute into radians per second. Then find the length of the bottom arrow and divide F/m by it." },
      solution: [`The push: ${num(n)} ÷ 60 = ${num(n / 60)} turns a second, and times 2π that's ω = ${num(w, 4)} radians per second.`, `Across: ${num(w0)}² − ${num(w, 4)}² is about ${num(a, 4)}. Up: ${g} × ${num(w, 4)} is about ${num(up, 4)}.`, `The bottom arrow is √(${num(Math.abs(a), 4)}² + ${num(up, 4)}²), about ${num(long, 4)} long.`, `F/m = ${num(F)} ÷ ${num(m)} = ${num(F / m, 4)}. Divided by ${num(long, 4)}, that's ${num(value / 1000)} m, or ${num(value)} mm.`],
      sense: `Its natural frequency matches ${num(own * 60)} turns a minute. ${w > w0 ? "The motor is already past that, so the machine is calmer now than it was on the way up." : "The motor stays below that, so the machine swings farther than a steady push would move it."}`,
      proof: () => shaken(w0 * w0, g, F / m, w).size * 1000,
    };
  }
  if (kind === 1) {
    const [what, unit, T0, T] = r.pick([["The Moon pushes the air every 12.4 hours. The whole atmosphere has a natural period of", "hour", r.pick([10.5, 10.6, 10.7, 10.8, 11]), 12.4], ["The Moon pushes the sea every 12.4 hours. The water in a long bay has a natural period of", "hour", r.pick([6, 7, 8, 9, 10, 13.3, 14]), 12.4], ["Waves rock a moored ship once every 9 seconds. The ship has a natural period of", "second", r.pick([5, 6, 7, 11, 12, 14, 15]), 9], ["In an earthquake, the soft ground swings once every 2 seconds. A building on it has a natural period of", "second", r.pick([0.5, 0.8, 1, 1.2, 1.5, 2.5, 3, 4]), 2], ["People step on a footbridge once every 0.5 seconds. The bridge has a natural period of", "second", r.pick([0.2, 0.3, 0.35, 0.4, 0.6, 0.7]), 0.5]] as const);
    const x = T0 / T, value = 1 / Math.abs(1 - x * x);
    if (value > 12) return null;
    return {
      question: `${what} ${many(T0, unit)}. If you leave out the drag, how many times as far does it swing as it would with a very slow push of the same strength?`,
      right: { value, why: `ω/ω₀ is T₀/T = ${num(x, 4)}. Then 1 ÷ (1 − ${num(x, 4)}²) has a size of ${num(value)}.` },
      wrong: [
        { value: 1 / Math.abs(1 - x), why: "The ratio of the frequencies has to be squared.", mistake: "square-lost", work: [`1 ÷ (1 − ${num(x, 4)}), without the sign: ${num(1 / Math.abs(1 - x))}`] },
        { value: 1 / Math.abs(1 - 1 / (x * x)), why: `Your ratio is upside down. A longer period means a lower frequency, so ω/ω₀ is ${num(T0)} ÷ ${num(T)}.`, mistake: "wrong-way", work: [`${num(T)} ÷ ${num(T0)} = ${num(1 / x, 4)}`, `1 ÷ (1 − ${num(1 / x, 4)}²), without the sign: ${num(1 / Math.abs(1 - 1 / (x * x)))}`] },
        { value: Math.max(x, 1 / x), why: "You compared the two periods, but the swing isn't proportional to that ratio. It depends on the difference at the bottom of the fraction.", mistake: "not-asked", work: [`${num(Math.max(T, T0))} ÷ ${num(Math.min(T, T0))} = ${num(Math.max(x, 1 / x))}`] },
      ],
      typed: { unit: "times", hint: "Without drag the swing is (F/m) ÷ (ω₀² − ω²), and for a slow push it's (F/m) ÷ ω₀². Divide one by the other." },
      solution: ["Without drag the swing is (F/m) ÷ (ω₀² − ω²). For a very slow push it's (F/m) ÷ ω₀².", "Divide the first by the second. F/m cancels, and what's left is 1 ÷ (1 − (ω/ω₀)²).", `A longer period means a lower frequency, so ω/ω₀ = ${num(T0)} ÷ ${num(T)} = ${num(x, 4)}, and its square is ${num(x * x, 4)}.`, `1 − ${num(x * x, 4)} = ${num(1 - round(x * x, 4))}, and 1 divided by that is ${num(1 / (1 - x * x))}.${x > 1 ? " The minus means that it swings opposite to the push." : ""}`],
      sense: x < 1 ? "The push is below the natural frequency, so the swing goes along with it, and farther than it would for a very slow push." : x * x > 2 ? "The push is well above the natural frequency, so the swing is smaller than for a very slow push." : "The push is a little above the natural frequency, and close to the peak the swing is large on either side.",
      proof: () => Math.abs(repeating((TURN / T0) ** 2, (TURN / T0) ** 2, TURN / T)),
    };
  }
  const [what, m, w0, F, least] = r.pick([["A footbridge", 100000, 6.28, [1000, 2000, 3000, 4000], [1, 2, 3, 5]], ["The floor of a dance hall", 20000, 15, [2000, 3000, 4000, 6000], [0.5, 1, 2]], ["A radio mast", 8000, 4, [200, 400, 600, 800], [2, 4, 5, 10]], ["The wing of a small airplane", 200, 30, [100, 200, 300], [0.5, 1, 2]]] as const);
  const push = r.pick(F), A = r.pick(least), value = push / (m * w0 * (A / 100));
  if (value > w0 / 2.5 || value < 0.005) return null;
  return {
    question: `${what} moves like a mass of ${num(m)} kg on a spring, with a natural frequency of ω₀ = ${num(w0)} radians per second. In the worst case it's pushed at exactly that frequency with ${num(push)} N, and it still mustn't swing more than ${num(A)} cm to each side. What's the smallest drag γ that will do?`,
    right: { value, why: `At resonance the swing is F ÷ (m γ ω₀). Set it to ${num(A / 100)} m and solve for γ: ${num(push)} ÷ (${num(m)} × ${num(w0)} × ${num(A / 100)}) = ${num(value)}.` },
    wrong: [
      { value: value / 100, why: `You put in ${num(A)} as if it were meters, but ${num(A)} cm is ${num(A / 100)} m.`, mistake: "lost-prefix", work: [`${num(push)} ÷ (${num(m)} × ${num(w0)} × ${num(A)}) = ${num(value / 100)}`] },
      { value: value / w0, why: "There's no square on ω₀ here. Drag is proportional to the speed, so ω₀ comes in only once.", mistake: "square-lost", work: [`${num(push)} ÷ (${num(m)} × ${num(w0)}² × ${num(A / 100)}) = ${num(value / w0)}`] },
      { value: value * m, why: `That's m γ, since the drag force is m γ v. You still have to divide by the mass of ${num(m)} kg.`, mistake: "not-asked", work: [`${num(push)} ÷ (${num(w0)} × ${num(A / 100)}) = ${num(value * m, 4)}`] },
      { value: value * w0, why: "That's γ ω₀, the length of the bottom arrow. Divide it by ω₀ to get γ.", mistake: "not-asked", work: [`${num(push)} ÷ (${num(m)} × ${num(A / 100)}) = ${num(value * w0)}`] },
    ],
    typed: { unit: "per second", hint: "What's left of the bottom at resonance? Write the swing with that, and solve for γ." },
    solution: ["At the natural frequency the part across is zero, so only the drag holds the motion back: A = F ÷ (m γ ω₀).", "Solve for the drag: γ = F ÷ (m ω₀ A).", `${num(m)} × ${num(w0)} × ${num(A / 100)} = ${num(m * w0 * (A / 100))}.`, `${num(push)} ÷ ${num(m * w0 * (A / 100))} = ${num(value)} per second.`],
    sense: `That makes Q = ω₀/γ equal to ${num(w0 / value)}, so the swing at resonance is that many times what a steady push would give. Twice the drag would cut it in half.`,
    // Another way: in each cycle the drag must eat as much energy as the push puts in.
    proof: () => { const v = (t: number) => (A / 100) * w0 * Math.cos(w0 * t); return area((t) => push * Math.cos(w0 * t) * v(t), 0, TURN / w0) / area((t) => m * v(t) ** 2, 0, TURN / w0); },
  };
};

const delay: Idea["make"] = (r, level): Made | null => {
  if (level === 1) {
    const [what, T] = r.pick([["a child on a swing", r.pick([2.4, 2.6, 2.8, 3, 3.2, 3.6])], ["a tall building", r.pick([4, 5, 6, 7, 8])], ["a footbridge", r.pick([0.8, 0.9, 1, 1.2])], ["a floating buoy", r.pick([2, 3, 4, 5])], ["the water in a harbor", r.pick([200, 300, 480, 600])], ["the water in a bathtub", r.pick([1.6, 1.8, 2, 2.2])]] as const), where = r.pick(["at", "above", "place"] as const);
    if (where === "place") {
      const fast = r.chance(0.3), right = fast ? "At its farthest point on the other side, against the push" : "In the middle, at top speed, moving with the push";
      return {
        question: fast ? `Something is pushed back and forth many times faster than ${what} would move by itself, and the motion has become steady. Where is it at the moment when the push to the right is strongest?`.replace(`than ${what} would move by itself`, "than its natural frequency") : `You drive ${what} exactly at the natural frequency, and the motion has become steady. Where is it at the moment when the push is strongest?`,
        right: { text: right, value: right, why: fast ? "Far above the natural frequency, the motion is half a cycle late, so it's always on the other side." : "At resonance the position is a quarter of a cycle late, and the velocity is a quarter of a cycle ahead of the position, so the velocity is in step with the push." },
        wrong: [
          { text: "At its farthest point on the side you're pushing toward", value: "with", why: "That's true for a very slow push, which the position follows with almost no lag.", mistake: "follows-the-push" },
          fast ? { text: "In the middle, at top speed, moving with the push", value: "middle", why: "That's what happens at resonance. Here the push is much faster.", mistake: "not-asked" } : { text: "In the middle, at top speed, moving against the push", value: "against", why: "Then the push would slow it down in every cycle, and it couldn't keep up a large swing.", mistake: "wrong-way" },
          ...(fast ? [] : [{ text: "At its farthest point on the other side", value: "other", why: "That's half a cycle late, and it happens when you push much faster than the natural frequency.", mistake: "not-asked" }]),
        ],
        solution: fast ? ["The bottom arrow goes ω₀² − ω² across, and for a large ω that's a big negative number.", "So it points to the left, and the lag is nearly 180°, half a cycle.", "It won't be farthest to the right until half a cycle after the strongest push to the right. So right now it's farthest to the left."] : ["At ω = ω₀ the bottom arrow points straight up, so the position runs 90° behind the push, a quarter of a cycle.", "It will reach the far end a quarter of a cycle from now, so right now it's in the middle, on its way there.", "The middle is where it's fastest, and it's moving the way you're pushing."],
        sense: fast ? "The mass can't keep up. By the time it finally gets over to the right, the push has turned around." : "The push goes along with the motion the whole time, so it's always putting energy in. That's what makes a resonance so strong.",
        proof: () => { const late = fast ? shaken(1, 0.2, 1, 12).late : shaken(1, 0.2, 1, 1).late, x = Math.cos(-late), v = -Math.sin(-late); return Math.abs(x) > 0.9 ? (x < 0 ? "At its farthest point on the other side, against the push" : "with") : v > 0 ? "In the middle, at top speed, moving with the push" : "against"; },
      };
    }
    const unit = "s", pushT = where === "at" ? T : round(T / 10, 3), value = where === "at" ? T / 4 : pushT / 2;
    return either(r, {
      question: where === "at" ? `Left alone, ${what} goes back and forth once every ${num(T)} s. You push it at exactly that frequency. How many seconds after each strongest push does it reach its farthest point in that direction?` : `Left alone, ${what} goes back and forth once every ${num(T)} s. Now it's shaken ten times as fast, once every ${num(pushT)} s. About how many seconds after each strongest push does it reach its farthest point in that direction?`,
      right: { value, why: where === "at" ? `At resonance the swing runs a quarter of a cycle behind the push: ${num(T)} ÷ 4 = ${num(value)} s.` : `Far above the natural frequency, the motion is late by half a cycle of the push: ${num(pushT)} ÷ 2 = ${num(value)} s.` },
      wrong: [
        { value: where === "at" ? T / 2 : pushT / 4, why: where === "at" ? "That's half a cycle late, which happens far above resonance." : "That's a quarter of a cycle late, which is what happens at resonance.", mistake: "not-asked", work: [where === "at" ? `${num(T)} ÷ 2 = ${num(T / 2)}` : `${num(pushT)} ÷ 4 = ${num(pushT / 4)}`] },
        { value: 0, why: "It keeps up with the push only if the push is very slow. Here the mass needs time to respond.", mistake: "follows-the-push" },
        { value: where === "at" ? T : T / 2, why: where === "at" ? "After a full cycle everything is back where it was. The lag is only part of a cycle." : "It moves at the frequency of the push, not at its natural frequency, so you need half of the shorter time.", mistake: where === "at" ? "not-asked" : "wrong-stand-in", work: [where === "at" ? `one cycle, ${num(T)} s` : `${num(T)} ÷ 2 = ${num(T / 2)}`] },
      ],
      typed: { unit, hint: where === "at" ? "At resonance the lag is 90°, and a full cycle is 360°." : "Far above resonance the lag is nearly 180°, half a cycle. But which cycle counts, the push's or its natural one?" },
      solution: where === "at" ? ["At the natural frequency the bottom arrow points straight up, so the lag is 90°, and a full cycle is 360°.", `A quarter of ${num(T)} s is ${num(value)} s.`] : ["Far above the natural frequency the bottom arrow points to the left, so the lag is nearly 180°, half a cycle.", `Once the motion is steady, everything runs at the frequency of the push, once every ${num(pushT)} s. Half of that is ${num(value)} s.`],
      sense: where === "at" ? "So when the push is strongest, it's just passing the middle." : "So when the push is strongest, it's farthest out on the other side.",
      proof: () => { const w0 = TURN / T, w = TURN / pushT; return shaken(w0 * w0, 0.05 * w0, 1, w).late / w; },
    });
  }
  const b = r.pick(BOTTOMS), late = Math.atan2(b.up, b.across) / rad, plain = Math.atan(b.up / b.across) / rad;
  if (level === 2) return either(r, {
    question: `${shakenAt(r, Math.sqrt(b.own))} has ω₀² = ${b.own} and a drag of γ = ${num(b.drag)} per second. You push at ω = ${b.w} radians per second. How many degrees does the swing lag behind the push?`,
    right: { value: late, why: `The bottom arrow goes ${num(b.across)} across and ${b.up} up. ${b.across > 0 ? `The tangent of its angle is ${b.up}/${b.across}` : "It points up and to the left"}, so the angle is ${num(late)}°.` },
    wrong: [
      ...(b.across < 0 ? [{ value: plain, why: "All the calculator sees is the ratio, which is negative. The arrow points up and to the left, so add 180°.", mistake: "calculator-angle", work: [`${b.up} ÷ (${num(b.across)}) = ${num(b.up / b.across)}, which the calculator turns into ${num(plain)}°`] }, { value: -plain, why: "You dropped the minus sign. Since ω is above ω₀, the lag has to be more than 90°.", mistake: "calculator-angle", work: [`${b.up} ÷ ${-b.across} is the tangent of ${num(-plain)}°`] }] : []),
      { value: Math.atan2(b.across, b.up) / rad, why: "Your fraction is upside down. The tangent is up divided by across, so the drag part goes on top.", mistake: "wrong-way", work: [`${num(b.across)} ÷ ${b.up} is the tangent of ${num(Math.atan2(b.across, b.up) / rad)}°`] },
      { value: 90, why: "It's 90° only at resonance, where the part across is zero.", mistake: "one-side-only", work: ["only the drag part was used"] },
      ...(b.across > 0 ? [{ value: 180 - late, why: "That would be the lag on the other side of the resonance. Here you're pushing below the natural frequency.", mistake: "wrong-way", work: [`180 − ${num(late)} = ${num(180 - late)}`] }] : []),
    ],
    typed: { unit: "°", hint: "Sketch the bottom arrow: ω₀² − ω² across and γ ω up. The lag is its angle, measured from pointing right." },
    solution: [`Across: ${b.own} − ${b.w * b.w} = ${num(b.across)}. Up: ${num(b.drag)} × ${b.w} = ${b.up}.`, b.across > 0 ? "The arrow points up and to the right, so the lag is less than 90°." : "The arrow points up and to the left, so the lag is more than 90°.", `${b.up} ÷ ${Math.abs(b.across)} = ${num(b.up / Math.abs(b.across))} is the tangent of ${num(Math.atan2(b.up, Math.abs(b.across)) / rad)}°.${b.across > 0 ? "" : ` But the arrow points left, so the angle is 180 − ${num(Math.atan2(b.up, -b.across) / rad)} = ${num(late)}°.`}`, `X is divided by this arrow, so it's turned back by ${num(late)}°.`],
    sense: b.across > 0 ? "You're pushing below the natural frequency, so the lag has to be between 0° and 90°." : "You're pushing above the natural frequency, so the lag has to be between 90° and 180°.",
    proof: () => shaken(b.own, b.drag, 1, b.w).late / rad,
  });
  const A = r.pick([10, 20, 50, 100]), time = r.chance(0.45), f = (b.long * A) / 1000, value = time ? (late * rad) / b.w : (A * b.across) / b.long;
  if (!time && Math.abs(b.across) < 0.33 * b.long) return null;
  return either(r, {
    question: time ? `A machine part has ω₀² = ${b.own} and a drag of γ = ${num(b.drag)} per second, and it's shaken at ω = ${b.w} radians per second. How many seconds after each strongest push does it reach its farthest point in that direction?` : `A machine part has ω₀² = ${b.own} and a drag of γ = ${num(b.drag)} per second. When it's shaken at ω = ${b.w} radians per second with F/m = ${many(f, "newton")} per kilogram, it swings ${A} mm to each side. Where is it at the moment when the push to the right is strongest? Answer in millimeters, with a minus sign for the left.`,
    right: { value, why: time ? `The lag is ${num(late, 4)}°, or ${num(late * rad, 4)} radians. At ${b.w} radians per second that takes ${num(value)} s.` : `The swing runs ${num(late)}° behind the push, so at that moment it's at ${A} × cos ${num(late)}° = ${num(value)} mm.` },
    wrong: time ? [
      { value: late / b.w, why: `ω is in radians per second, so the lag has to be in radians too: ${num(late * rad)}.`, mistake: "turns-or-radians", work: [`${num(late, 4)} ÷ ${b.w} = ${num(late / b.w)}`] },
      { value: TURN / b.w / 4, why: "A quarter of a cycle is only right at resonance.", mistake: "one-side-only", work: [`6.283 ÷ ${b.w} ÷ 4 = ${num(TURN / b.w / 4)}`] },
      { value: late * rad, why: "That's the angle in radians. Divide it by ω to get the time.", mistake: "not-asked", work: [`${num(late)}° = ${num(late * rad)} radians`] },
      { value: (late * rad) / Math.sqrt(b.own), why: "It moves at the frequency of the push, not at its natural frequency, so divide by ω.", mistake: "wrong-stand-in", work: [`${num(late * rad, 4)} ÷ ${num(Math.sqrt(b.own), 4)} = ${num((late * rad) / Math.sqrt(b.own))}`] },
    ] : [
      { value: A, why: "That's where it would be if it kept up with the push, but it lags behind.", mistake: "follows-the-push", work: ["strongest push, farthest point"] },
      { value: -value, why: b.across > 0 ? "The lag is less than 90°, so it's on the side you're pushing toward." : "The lag is more than 90°, so it's on the other side.", mistake: "calculator-angle", work: [`${A} × ${Math.abs(b.across)}/${b.long}, with the other sign`] },
      { value: (A * b.up) / b.long, why: "You used the part up, but the position is the part across.", mistake: "wrong-way", work: [`${A} × ${b.up}/${b.long} = ${num((A * b.up) / b.long)}`] },
    ],
    typed: { unit: time ? "s" : "mm", hint: time ? "Find the angle of the bottom arrow in radians. At ω radians per second, how long does it take to turn that far?" : "At that moment the arrow of the push points straight right. Where does the arrow of the swing point, and how far does it reach across?" },
    solution: [`The bottom arrow: ${b.own} − ${b.w * b.w} = ${num(b.across)} across, and ${num(b.drag)} × ${b.w} = ${b.up} up. Its length is ${b.long}.`, `Its angle, which is the lag, is ${num(late)}°.`, ...(time ? [`In radians that's ${num(late, 4)} × π ÷ 180 = ${num(late * rad, 4)}.`, `The arrows turn ${b.w} radians every second, so it takes ${num(late * rad, 4)} ÷ ${b.w} = ${num(value)} s.`] : ["When the push to the right is strongest, its arrow points straight right. The arrow of the swing is turned back from there by the lag.", `Its part across is ${A} × ${b.across < 0 ? `(${num(b.across)}/${b.long})` : `${b.across}/${b.long}`} = ${num(value)} mm.`])],
    sense: time ? `A full cycle takes ${num(TURN / b.w)} s, and the lag is ${num(late / 360, 2)} of it.` : b.across > 0 ? "You're pushing below the natural frequency, so it's on the side you're pushing toward." : "You're pushing above the natural frequency, so it's on the other side.",
    proof: () => { const s = shaken(b.own, b.drag, f, b.w); return time ? s.late / b.w : s.size * 1000 * Math.cos(-s.late); },
  });
};

/** The width in ω at which the exact energy is half of that at resonance. */
const halfWidth = (w0: number, g: number): number => {
  const e = (w: number) => 1 / ((w0 * w0 - w * w) ** 2 + g * g * w * w), top = e(w0);
  return solve((w) => e(w) - top / 2, w0, w0 + 3 * g) - solve((w) => e(w) - top / 2, Math.max(w0 - 3 * g, w0 * 0.1), w0);
};
/** Things that ring: their pitch in hertz, how far from the peak half of the energy is left, and a Q that such a thing can have. */
const RINGS = [["A wine glass", [500, 600, 750, 800, 900], [0.5, 1, 1.5, 2], [200, 250, 400, 500]], ["A tuning fork", [256, 440, 512], [0.05, 0.1, 0.2, 0.25], [1000, 1250, 2000]], ["A church bell", [200, 300, 400], [0.05, 0.1, 0.2], [1000, 2000, 2500]], ["The quartz in a watch", [32768], [0.2, 0.4, 0.5], [40000, 50000]], ["A guitar body", [100, 110, 120, 200], [2, 2.5, 4, 5], [20, 25, 40]], ["The air in a bottle", [120, 150, 180, 240], [1, 1.5, 2, 3], [40, 50, 80]]] as const;
const sharpness: Idea["make"] = (r, level): Made | null => {
  if (level === 1) {
    const share = r.pick([0.01, 0.02, 0.025, 0.04, 0.05, 0.08, 0.1, 0.125, 0.2, 0.25]), s = r.pick([0.2, 0.5, 1, 2, 3, 5]), thing = r.pick(SHAKEN), ratio = r.chance(0.4), value = ratio ? 1 / share : s / share;
    if (value > 250 || (ratio && share === 0.1)) return null;
    return {
      question: ratio ? `${thing} has a drag γ that's ${num(share)} of its natural frequency ω₀. How many times as far does it swing at resonance as it would with a very slow push of the same strength?` : `A very slow push moves ${thing.replace(/^A/, "a")} ${num(s)} mm to each side. Its drag γ is ${num(share)} of its natural frequency ω₀. How far does the same push move it at resonance?`,
      right: { value, why: ratio ? `The ratio is Q = ω₀/γ = 1 ÷ ${num(share)} = ${num(value)}.` : `Q = ω₀/γ = 1 ÷ ${num(share)} = ${num(1 / share)}, and ${num(1 / share)} × ${num(s)} = ${num(value)} mm.` },
      wrong: [
        { value: ratio ? share : s * share, why: "You used γ/ω₀, which is upside down. Small drag has to give a large swing.", mistake: "wrong-way", work: [ratio ? `γ/ω₀ = ${num(share)}` : `${num(s)} × ${num(share)} = ${num(s * share)}`] },
        ratio ? { value: 1 / (share * share), why: "The energy is Q² times as large, but the swing itself is only Q times as large.", mistake: "size-or-energy", work: [`1 ÷ ${num(share)}² = ${num(1 / (share * share))}`] } : { value: s, why: "The same push does far more when it comes at the natural frequency.", mistake: "follows-the-push" },
        ratio ? { value: 1 / Math.sqrt(share), why: "There's no root here. When you divide ω₀² by γ ω₀, one ω₀ cancels and ω₀/γ is left.", mistake: "square-lost", work: [`1 ÷ √${num(share)} = ${num(1 / Math.sqrt(share))}`] } : { value: 1 / share, why: `That's Q, or how many times as far it swings. Multiply it by the ${num(s)} mm.`, mistake: "not-asked", work: [`1 ÷ ${num(share)} = ${num(1 / share)}`] },
        { value: (ratio ? 1 : s) / (share / 2), why: "You'd use γ/2 to go from the peak to one side at half height. The height of the peak depends on the full γ.", mistake: "half-the-width", work: [`${num(ratio ? 1 : s)} ÷ ${num(share / 2)} = ${num((ratio ? 1 : s) / (share / 2))}`] },
      ],
      typed: { unit: ratio ? "times" : "mm", hint: "At resonance the bottom is γ ω₀, and for a slow push it's ω₀². Compare the two." },
      solution: ["For a slow push the swing is (F/m) ÷ ω₀². At resonance it's (F/m) ÷ (γ ω₀).", `So the second is ω₀² ÷ (γ ω₀) = ω₀/γ times as large. That number is Q, and here it's 1 ÷ ${num(share)} = ${num(1 / share)}.`, ...(ratio ? [] : [`${num(1 / share)} × ${num(s)} mm = ${num(value)} mm.`])],
      sense: "With less drag, small pushes can add up for a longer time, so Q has to be large when γ is small.",
      proof: () => { const top = shaken(1, share, 1, 1).size, slow = leaning(1, 1); return (ratio ? 1 : s) * (top / slow); },
    };
  }
  const kind = r.chance(0.55), [thing, tones, offs, sharp] = r.pick(level === 3 ? RINGS.slice(0, 4) : RINGS), f = r.pick<number>(tones), d = r.pick<number>(offs), q = r.pick<number>(sharp);
  if (level === 2) {
    const back = r.chance(0.4), Q = f / (2 * d);
    if (back) {
      const half = f / q / 2;
      return either(r, {
        question: `${thing} rings at ${num(f)} Hz and has Q = ${num(q)}. How many hertz too high or too low can you go before its energy of vibration falls to half of the peak?`,
        right: { value: half, why: `The full width is ${num(f)} ÷ ${num(q)} = ${num(f / q)} Hz, so to each side it's ${num(half)} Hz.` },
        wrong: [
          { value: f / q, why: "That's the whole width, from side to side. You can go only half of that in either direction.", mistake: "half-the-width", work: [`${num(f)} ÷ ${num(q)} = ${num(f / q)}`] },
          { value: (2 * f) / q, why: "You doubled the width. From the peak to one side is only half of it.", mistake: "wrong-way", work: [`2 × ${num(f)} ÷ ${num(q)} = ${num((2 * f) / q)}`] },
          { value: (half * Math.sqrt(3)), why: "That's where the swing is down to half, and the energy to a quarter.", mistake: "size-or-energy", work: [`√3 × ${num(half)} = ${num(half * Math.sqrt(3))}`] },
        ],
        typed: { unit: "Hz", hint: "Q is the natural frequency divided by the full width at half the energy." },
        solution: ["Q = natural frequency ÷ width, where the width goes from side to side at half the energy.", `So the width is ${num(f)} ÷ ${num(q)} = ${num(f / q)} Hz.`, `The peak is in the middle, so there's half of that on each side: ${num(half)} Hz.`],
        sense: `That's ${num(50 / q, 2)} percent of its frequency. ${q > 150 ? "You have to hit the note very exactly." : "Two neighboring keys on a piano are 6 percent apart, so this is a lot closer than that."}`,
        proof: () => halfWidth(TURN * f, (TURN * f) / q) / TURN / 2,
      });
    }
    if (Q < 15) return null;
    return either(r, {
      question: `${thing} rings at ${num(f)} Hz. You drive it from outside, and when you're ${num(d)} Hz too low or ${num(d)} Hz too high, it picks up half as much energy as at the peak. What is its Q?`,
      right: { value: Q, why: `The full width at half height is ${num(2 * d)} Hz, and ${num(f)} ÷ ${num(2 * d)} = ${num(Q, 4)}.` },
      wrong: [
        { value: f / d, why: `${num(d)} Hz is only the distance from the peak to one side. The width goes from side to side.`, mistake: "half-the-width", work: [`${num(f)} ÷ ${num(d)} = ${num(f / d, 4)}`] },
        { value: (2 * d) / f, why: "Your fraction is upside down. A sharp peak has to have a large Q.", mistake: "wrong-way", work: [`${num(2 * d)} ÷ ${num(f)} = ${num((2 * d) / f)}`] },
        { value: (TURN * f) / (2 * d), why: "You changed one of the two into radians per second but not the other. In a ratio, both need the same unit.", mistake: "turns-or-radians", work: [`6.283 × ${num(f)} ÷ ${num(2 * d)} = ${num((TURN * f) / (2 * d), 4)}`] },
      ],
      typed: { unit: "", hint: "How wide is the peak, from one half-energy point to the other?" },
      solution: [`The energy is down to half at ${num(d)} Hz below the peak and at ${num(d)} Hz above it.`, `So the width at half height is 2 × ${num(d)} = ${num(2 * d)} Hz.`, `Q is the natural frequency divided by this width: ${num(f)} ÷ ${num(2 * d)} = ${num(Q, 4)}.`],
      sense: `The width is ${num(100 / Q, 2)} percent of the frequency. ${Q > 300 ? "That's a very sharp peak, so it rings for a long time." : "Strike it, and you get only a short sound."}`,
      proof: () => { const g = solve((x) => halfWidth(TURN * f, x) - TURN * 2 * d, TURN * d * 0.8, TURN * d * 4); return (TURN * f) / g; },
    });
  }
  const half = f / (2 * q);
  if (kind) {
    const k = r.pick([0.5, 0.75, 1.5, 2, 3, 4]), off = round(half * k, 2), W = round(2 * half, 3), value = 100 / (1 + ((2 * off) / W) ** 2);
    return either(r, {
      question: `${thing} rings at ${num(f)} Hz. Its energy peak is ${num(W)} Hz wide at half height, and you drive it ${num(off)} Hz too high. What percent of the energy at the peak does it still pick up?`,
      right: { value, why: `The energy goes as 1 ÷ (off² + (half the width)²). That gives ${num((W / 2) ** 2, 4)} ÷ (${num(off * off, 4)} + ${num((W / 2) ** 2, 4)}) = ${num(value / 100)}.` },
      wrong: [
        { value: 100 / Math.sqrt(1 + ((2 * off) / W) ** 2), why: "That's how far it swings, compared with the peak. The energy goes as the square of that.", mistake: "size-or-energy", work: [`the root of ${num(value / 100)} is ${num(Math.sqrt(value / 100))}`] },
        { value: 100 / (1 + (off / W) ** 2), why: "The formula uses half the width, γ/2, not all of it.", mistake: "half-the-width", work: [`${num(W * W, 4)} ÷ (${num(off * off, 4)} + ${num(W * W, 4)}) = ${num(1 / (1 + (off / W) ** 2))}`] },
        { value: 100 / (1 + (2 * off) / W), why: "You have to square the two parts before you add them.", mistake: "square-lost", work: [`${num(W / 2)} ÷ (${num(off)} + ${num(W / 2)}) = ${num(1 / (1 + (2 * off) / W))}`] },
        { value: 100 - value, why: "That's how much is lost compared with the peak. The question asks how much it still picks up.", mistake: "not-asked", work: [`100 − ${num(value)} = ${num(100 - value)}`] },
      ],
      typed: { unit: "%", hint: "Near the peak, the energy is proportional to 1 ÷ ((ω₀ − ω)² + γ²/4). At the peak the first part is zero." },
      solution: ["Near the peak the energy goes as 1 ÷ ((ω₀ − ω)² + (γ/2)²), and γ/2 is half the width. In a ratio, hertz will do.", `Half the width is ${num(W / 2)} Hz, squared ${num((W / 2) ** 2, 4)}. You're off by ${num(off)} Hz, squared ${num(off * off, 4)}.`, `At the peak the bottom is ${num((W / 2) ** 2, 4)}, and here it's ${num((W / 2) ** 2, 4)} + ${num(off * off, 4)} = ${num((W / 2) ** 2 + off * off, 4)}.`, `So the fraction is ${num((W / 2) ** 2, 4)} ÷ ${num((W / 2) ** 2 + off * off, 4)} = ${num(value / 100)}, or ${num(value)} percent.`],
      sense: `If you were ${num(W / 2)} Hz off, it would be 50 percent. ${off > W / 2 ? "You're farther off, so it has to be less." : "You're closer, so it has to be more."}`,
      // Another way: the full formula for the swing, squared, without the short cut for places near the peak. A little above and a little below it the two differ in opposite directions.
      proof: () => { const [w0, g] = [TURN * f, TURN * W], e = (x: number) => 1 / ((w0 * w0 - x * x) ** 2 + g * g * x * x); return (50 * (e(w0 + TURN * off) + e(w0 - TURN * off))) / e(w0); },
    });
  }
  // The size of the swing was measured, not the energy: at half the size the energy is a quarter.
  const at = round(half * Math.sqrt(3), 3), value = (Math.sqrt(3) * f) / (2 * at);
  return either(r, {
    question: `${thing} rings at ${num(f)} Hz. You use a microscope to measure how far it swings. At ${num(at)} Hz above the peak and ${num(at)} Hz below it, the swing is half as large as at the peak. What is its Q? Remember that Q is defined by the energy.`,
    right: { value, why: `At half the swing, the energy is down to a quarter. That's √3 times as far from the peak as half the energy, so the width is 2 × ${num(at)} ÷ √3 = ${num((2 * at) / Math.sqrt(3))} Hz, and Q = ${num(value)}.` },
    wrong: [
      { value: f / (2 * at), why: "You used the width at half the swing. For Q you need the width at half the energy, and that's smaller.", mistake: "size-or-energy", work: [`${num(f)} ÷ (2 × ${num(at)}) = ${num(f / (2 * at))}`] },
      { value: (Math.sqrt(3) * f) / at, why: "The √3 is right, but the width goes from side to side, so there's also a 2 at the bottom of the fraction.", mistake: "half-the-width", work: [`√3 × ${num(f)} ÷ ${num(at)} = ${num((Math.sqrt(3) * f) / at)}`] },
      { value: f / (2 * at * Math.sqrt(3)), why: "You used the √3 the wrong way around. The energy drops to half closer to the peak than the swing does.", mistake: "wrong-way", work: [`${num(f)} ÷ (√3 × ${num(2 * at)}) = ${num(f / (2 * at * Math.sqrt(3)))}`] },
    ],
    typed: { unit: "", hint: "Half the swing means a quarter of the energy. When you're off by d, it goes as 1 ÷ (d² + (γ/2)²). How large is d then, compared with γ/2?" },
    solution: ["The energy goes as the square of the swing, so half the swing means a quarter of the energy.", "If you're off by d, the energy goes as 1 ÷ (d² + (γ/2)²). For a quarter, the bottom has to be four times (γ/2)², so d² = 3 (γ/2)².", `So ${num(at)} Hz = √3 × γ/2, and the width γ is 2 × ${num(at)} ÷ √3 = ${num((2 * at) / Math.sqrt(3))} Hz.`, `Q = ${num(f)} ÷ ${num((2 * at) / Math.sqrt(3))} = ${num(value)}.`],
    sense: "The curve for the swing is wider than the one for the energy, so if you mix them up, the peak looks less sharp than it really is.",
    proof: () => { const w0 = TURN * f, sizeAt = (w: number, g: number) => 1 / Math.sqrt((w0 * w0 - w * w) ** 2 + g * g * w * w); return w0 / solve((g) => sizeAt(w0 + TURN * at, g) / sizeAt(w0, g) - 0.5, TURN * at * 0.3, TURN * at * 4); },
  });
};

const circuit: Idea["make"] = (r, level): Made | null => {
  if (level === 1) {
    if (r.chance(0.5)) {
      const L = r.pick([0.1, 0.2, 0.4, 0.5, 0.8, 1, 2, 5]), micro = r.pick([2, 5, 8, 10, 20, 25, 50, 80, 125, 200]), LC = L * micro * 1e-6, value = 1 / Math.sqrt(LC);
      return {
        question: `A coil of ${many(L, "henry", "henries")} and a capacitor of ${micro} microfarads are connected in a loop with very little resistance. What is the natural frequency ω₀ of the charge, in radians per second?`,
        right: { value, why: `L C = ${num(L)} × ${micro} × 10⁻⁶ = ${num(LC)}. Its root is ${num(Math.sqrt(LC), 4)}, and 1 divided by that is ${num(value)}.` },
        wrong: [
          { value: 1 / LC, why: "That's ω₀². You still have to take the root.", mistake: "square-lost", work: [`1 ÷ ${br(LC)} = ${num(1 / LC)}`] },
          { value: value / 1000, why: `You put in the capacitor as ${micro}, without the 10⁻⁶ for micro.`, mistake: "lost-prefix", work: [`1 ÷ √(${num(L)} × ${micro}) = ${num(value / 1000)}`] },
          { value: value / TURN, why: "That's the frequency in hertz. The question asks for radians per second, which is 2π times as much.", mistake: "turns-or-radians", work: [`${num(value, 4)} ÷ 6.283 = ${num(value / TURN)}`] },
        ],
        typed: { unit: "radians per second", hint: "ω₀ = 1 ÷ √(L C). A microfarad is 10⁻⁶ farad." },
        solution: ["The coil acts like the mass and 1/C like the stiffness, so ω₀² = k/m becomes 1 ÷ (L C).", `L C = ${num(L)} × ${micro} × 10⁻⁶ = ${num(LC)}.`, `ω₀ = 1 ÷ √(${num(LC)}) = 1 ÷ ${br(Math.sqrt(LC), 4)} = ${num(value)} radians per second.`],
        sense: `That's ${num(value / TURN, 2)} cycles a second.${value / TURN > 25 && value / TURN < 5000 ? " You could hear it through a loudspeaker." : ""}`,
        proof: () => { const b = moving({ x: 1 }, (q) => [-q.x / LC, 0], (q) => q.x <= 0, 1e-3 / value); return Math.PI / 2 / b.t; },
      };
    }
    const f = r.pick([600, 720, 810, 900, 990, 1080, 1260, 1440]), n = r.pick([4, 9, 2.25, 1.44, 16]), up = r.chance(0.6), coil = r.chance(0.4), part = coil ? "coil" : "capacitor", root = Math.sqrt(n), value = up ? f / root : f * root;
    return {
      question: `A radio circuit is tuned to ${num(f)} kHz. You swap its ${part} for one that's ${num(n)} times ${up ? "as large" : "smaller"}. What frequency is it tuned to now?`,
      right: { value, why: `The frequency goes as 1 ÷ √(L C). The root of ${num(n)} is ${num(root)}, and a ${up ? "larger" : "smaller"} ${part} makes the frequency ${up ? "lower" : "higher"}.` },
      wrong: [
        { value: up ? f / n : f * n, why: "You left out the root. 1/(L C) gives you the square of the frequency.", mistake: "square-lost", work: [`${num(f)} ${up ? "÷" : "×"} ${num(n)} = ${num(up ? f / n : f * n)}`] },
        { value: up ? f * root : f / root, why: coil ? "A coil is like a mass, so a larger one makes the frequency lower." : "A large capacitor is like a soft spring, so it makes the frequency lower.", mistake: "wrong-stand-in", work: [`${num(f)} ${up ? "×" : "÷"} ${num(root)} = ${num(up ? f * root : f / root)}`] },
      ],
      typed: { unit: "kHz", hint: `For the block on a spring, what would the ${part} be? And don't forget the root in ω₀ = 1 ÷ √(L C).` },
      solution: [`The natural frequency is 1 ÷ (2π √(L C)). Only the ${part} changes.`, `L C becomes ${num(n)} times ${up ? "as large" : "smaller"}, so its root becomes ${num(root)} times ${up ? "as large" : "smaller"}.`, `The root is at the bottom of the fraction, so the frequency is ${up ? "divided" : "multiplied"} by ${num(root)}: ${num(f)} ${up ? "÷" : "×"} ${num(root)} = ${num(value)} kHz.`],
      sense: coil ? "It's like putting a heavier or lighter block on the same spring." : "It's like using a softer or stiffer spring with the same block.",
      proof: () => { const own = (TURN * f) ** 2, bend = up ? own / n : own; const T = moving({ x: 1 }, (q) => [-(up ? bend : own * n) * q.x, 0], (q) => q.x <= 0, 1e-4 / f / Math.max(1, root)).t; return 1 / (4 * T); },
    };
  }
  const micro = r.pick([50, 80, 100, 150, 200, 250, 300]);
  if (level === 2) {
    const pico = r.pick([50, 60, 80, 100, 120, 150, 200, 250, 300, 400]), LC = micro * pico * 1e-18, value = 1 / (TURN * Math.sqrt(LC)) / 1000;
    if (value < 535 || value > 2500) return null;
    return {
      question: `A radio has a coil of ${micro} microhenries, and its capacitor is set to ${pico} picofarads. What frequency is it tuned to, in kHz?`,
      right: { value, why: `L C = ${micro} × ${pico} × 10⁻¹⁸, its root is ${num(Math.sqrt(LC), 4)}, and 1 ÷ (2π × ${num(Math.sqrt(LC), 4)}) = ${num(value * 1000, 4)} Hz.` },
      wrong: [
        { value: value * TURN, why: "That's ω₀ in thousands of radians per second. Divide by 2π to get kilohertz.", mistake: "turns-or-radians", work: [`1 ÷ ${br(Math.sqrt(LC), 4)} = ${num(value * 1000 * TURN, 4)}`] },
        { value: value * 1000, why: "That's the frequency in hertz, but the question asks for kilohertz.", mistake: "lost-prefix", work: [`${num(value * 1000, 4)} Hz`] },
        { value: value / Math.sqrt(1000), why: "A pico is 10⁻¹², not 10⁻⁹. Under the root, that puts you off by a factor of 31.6.", mistake: "lost-prefix", work: [`${micro} × 10⁻⁶ × ${pico} × 10⁻⁹`] },
      ],
      typed: { unit: "kHz", hint: "Write micro as 10⁻⁶ and pico as 10⁻¹². Then work out 1 ÷ (2π √(L C)), and divide by 1,000 to get kHz." },
      solution: [`L C = ${micro} × 10⁻⁶ × ${pico} × 10⁻¹² = ${num(LC)}.`, `Its root is ${num(Math.sqrt(LC), 4)}.`, `1 ÷ ${br(Math.sqrt(LC), 4)} = ${num(value * 1000 * TURN, 4)} radians per second.`, `Divided by 2π, that's ${num(value * 1000, 4)} vibrations a second, or ${num(value, 4)} kHz.`],
      sense: value < 1700 ? "The AM band runs from about 530 to 1,700 kHz, so there could be a station there." : "That's above the AM band, on the way to shortwave radio.",
      proof: () => solve((k) => TURN * k * 1000 * micro * 1e-6 - 1 / (TURN * k * 1000 * pico * 1e-12), 100, 10000),
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const f = r.pick([540, 600, 720, 800, 909, 1000, 1125, 1200, 1350, 1500]), w = TURN * f * 1000, value = 1e12 / (w * w * micro * 1e-6);
    if (value < 25 || value > 600) return null;
    return {
      question: `You want to hear a station at ${num(f)} kHz, and your radio has a coil of ${micro} microhenries. How many picofarads do you have to set the capacitor to?`,
      right: { value, why: `ω₀² = 1 ÷ (L C), so C = 1 ÷ (ω₀² L). With ω₀ = 2π × ${num(f * 1000)} = ${num(w, 4)}, that's ${num(value * 1e-12)} farad.` },
      wrong: [
        { value: value * TURN * TURN, why: "You used hertz in a formula that wants radians per second. Since ω₀ is squared, that puts you off by (2π)².", mistake: "turns-or-radians", work: [`1 ÷ (${br(f * 1000)}² × ${num(micro * 1e-6)}) = ${num(value * TURN * TURN * 1e-12)} farad`] },
        { value: value / 1000, why: "Micro is 10⁻⁶. You used 10⁻³, and that's milli.", mistake: "lost-prefix", work: [`1 ÷ (${num(w * w, 4)} × ${num(micro * 1e-3)}) = ${num(value * 1e-15)} farad`] },
        { value: 1e12 / (w * micro), why: "You forgot to square ω₀.", mistake: "square-lost", work: [`1 ÷ (${num(w, 4)} × ${num(micro * 1e-6)}) = ${num(1 / (w * micro * 1e-6))} farad`] },
      ],
      typed: { unit: "pF", hint: "Solve ω₀² = 1 ÷ (L C) for C. But first, change kilohertz into radians per second." },
      solution: [`The circuit has to match the station: ω₀ = 2π × ${num(f * 1000)} = ${num(w, 4)} radians per second.`, "Solve ω₀² = 1 ÷ (L C) for C, and you get C = 1 ÷ (ω₀² L).", `ω₀² = ${num(w * w, 4)}, and times ${num(micro * 1e-6)} henry that's ${num(w * w * micro * 1e-6, 4)}.`, `C = 1 ÷ ${br(w * w * micro * 1e-6, 4)} = ${num(value * 1e-12)} farad, or ${num(value)} pF.`],
      sense: "The tuning capacitors in old radios go from about 40 to 500 pF, so that's in the right range.",
      proof: () => solve((c) => 1 / (TURN * Math.sqrt(micro * 1e-6 * c * 1e-12)) / 1000 - f, 1, 5000),
    };
  }
  if (kind === 1) {
    const [p, q, h] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17], [12, 5, 13], [12, 9, 15]] as const), k = r.pick([2, 5, 10, 20]), R = p * k, X = q * k, up = r.chance(0.5), low = r.pick([10, 20, 30, 50, 80, 100]), [coil, cap] = up ? [low + X, low] : [low, low + X], amp = r.pick([0.1, 0.2, 0.5, 1, 2]), V = round(h * k * amp, 4);
    if (V > 240) return null;
    return {
      question: `A resistor of ${R} Ω, a coil and a capacitor are in series in one loop. At the frequency of the source, the coil has ω L = ${coil} Ω and the capacitor has 1/(ω C) = ${cap} Ω. The voltage arrow has a length of ${num(V)} V. How long is the current arrow?`,
      right: { value: amp, why: `The coil and the capacitor point opposite ways, which leaves ${X} Ω pointing ${up ? "up" : "down"}. With ${R} Ω at a right angle to that, Z is ${h * k} Ω long, and ${num(V)} ÷ ${h * k} = ${num(amp)} A.` },
      wrong: [
        { value: V / (R + coil + cap), why: "These three don't lie along one line. The resistor points across, the coil up and the capacitor down.", mistake: "sides-added", work: [`${R} + ${coil} + ${cap} = ${R + coil + cap}`, `${num(V)} ÷ ${R + coil + cap} = ${num(V / (R + coil + cap))}`] },
        { value: V / Math.hypot(R, coil + cap), why: "1/i is −i, so the capacitor's part points down, opposite to the coil's.", mistake: "wrong-way", work: [`up: ${coil} + ${cap} = ${coil + cap}`, `Z would be ${num(Math.hypot(R, coil + cap))} Ω long`] },
        { value: V / R, why: "That's the current at resonance, where the coil and the capacitor cancel. Here they don't.", mistake: "one-side-only", work: [`${num(V)} ÷ ${R} = ${num(V / R)}`] },
      ],
      typed: { unit: "A", hint: "Z = R + i ω L + 1/(i ω C). Which way does each of the three point?" },
      solution: ["In series, the impedances add as arrows. R points right, i ω L points up, and 1/(i ω C) = −i/(ω C) points down.", `Up and down: ${coil} − ${cap} = ${num(coil - cap)} Ω. Across: ${R} Ω.`, `The length of Z is √(${R}² + ${X}²) = ${h * k} Ω.`, `I = V ÷ Z, so the lengths divide: ${num(V)} ÷ ${h * k} = ${num(amp)} A.`],
      sense: `At resonance the same voltage would drive ${num(V / R)} A. ${up ? "Here the coil's part is the larger one, so the frequency is above resonance." : "Here the capacitor's part is the larger one, so the frequency is below resonance."}`,
      proof: () => { let most = 0; for (let j = 0; j < 7200; j++) { const t = (j / 7200) * TURN; most = Math.max(most, R * Math.cos(t) - coil * Math.sin(t) + cap * Math.sin(t)); } return V / most; },
    };
  }
  const R = r.pick([5, 8, 10, 15, 20, 25, 40]), f = r.pick([600, 800, 1000, 1200, 1500]), L = micro * 1e-6, width = R / (TURN * L) / 1000, askQ = r.chance(0.5), value = askQ ? f / width : width;
  if (f / width < 12) return null;
  return {
    question: askQ ? `A radio circuit with a coil of ${micro} microhenries and a resistance of ${R} Ω is tuned to ${num(f)} kHz. What is its Q?` : `A radio circuit with a coil of ${micro} microhenries and a resistance of ${R} Ω is tuned to ${num(f)} kHz. How wide is its peak in kHz, measured at half the power?`,
    right: { value, why: `γ = R/L = ${num(R / L, 4)} per second. ${askQ ? `ω₀ = 2π × ${num(f * 1000)} = ${num(TURN * f * 1000, 4)}, and the ratio is ${num(value)}.` : `Divided by 2π, that's a width of ${num(width * 1000, 4)} Hz.`}` },
    wrong: [
      { value: askQ ? value / TURN : value * TURN, why: `γ = R/L is in radians per second${askQ ? ", so the frequency has to be too" : ". Divide by 2π to get hertz"}.`, mistake: "turns-or-radians", work: [askQ ? `${num(f * 1000)} ÷ ${num(R / L, 4)} = ${num(value / TURN)}` : `${num(R)} ÷ ${br(L)} = ${num(R / L, 4)}`] },
      { value: askQ ? value * 2 : value / 2, why: "γ is the full width, from side to side.", mistake: "half-the-width", work: [askQ ? "half the width was used" : `${num(value)} ÷ 2 = ${num(value / 2)}`] },
      ...(askQ ? [{ value: 1 / value, why: "That's upside down. A small resistance has to give a sharp peak and a large Q.", mistake: "wrong-way", work: [`γ/ω₀ = ${num(1 / value)}`] }] : [{ value: f / R, why: "The width doesn't depend on the resistance alone. R plays the part of m γ and the coil plays the mass, so γ = R/L.", mistake: "wrong-stand-in", work: [`${num(f)} ÷ ${R} = ${num(f / R)}`] }]),
    ],
    typed: { unit: askQ ? "" : "kHz", hint: "Compare it with the block: R plays the part of m γ, and L of m. So what is γ?" },
    solution: ["The coil plays the part of the mass and the resistance the part of m γ, so γ = R/L.", `γ = ${R} ÷ ${br(L)} = ${num(R / L, 4)} per second, and that's the width in radians per second.`, askQ ? `In the same unit, the natural frequency is ω₀ = 2π × ${num(f * 1000)} = ${num(TURN * f * 1000, 4)}.` : `Divide by 2π to get hertz: ${num(R / L, 4)} ÷ 6.283 = ${num(width * 1000, 4)}, or ${num(width)} kHz.`, askQ ? `Q = ω₀/γ = ${num(TURN * f * 1000, 4)} ÷ ${num(R / L, 4)} = ${num(value)}.` : "You don't need the station's frequency. The width depends only on the coil and the resistance."],
    sense: `Neighboring stations are 9 or 10 kHz apart. ${width < 10 ? "The peak is narrow enough to keep the neighbors out." : "With a peak this wide, you'd hear the neighbors as well."}`,
    proof: () => {
      const C = 1 / ((TURN * f * 1000) ** 2 * L), power = (k: number) => 1 / (R * R + (TURN * k * 1000 * L - 1 / (TURN * k * 1000 * C)) ** 2), half = power(f) / 2;
      const wide = solve((k) => power(k) - half, f, f * 1.5) - solve((k) => power(k) - half, f * 0.5, f);
      return askQ ? f / wide : wide;
    },
  };
};

const PARTICLES = [["The Delta, made of a pion and a proton,", 117, 1232], ["A Sigma found by shooting kaons at protons", 36, 1385], ["A Lambda found by shooting kaons at protons", 15.6, 1520], ["The rho", 149, 775], ["The omega", 8.7, 783], ["The phi", 4.25, 1019], ["The Z", 2495, 91190], ["A short-lived K particle", 50, 892]] as const;
const peaks: Idea["make"] = (r, level): Made | null => {
  if (level === 1) {
    if (r.chance(0.5)) {
      const k = r.pick([2, 3, 4, 5, 8, 10]), first = r.chance(0.5), [one, two] = first ? ["first", "second"] : ["second", "first"];
      const [what, unit, narrow] = r.pick([["Two glasses ring at the same pitch. The first one's energy peak is", "Hz", [0.5, 1, 1.5, 2]], ["Two new particles are found as peaks. The first one's peak is", "MeV", [1, 2, 4, 9, 15, 30]], ["Two radio circuits are tuned to the same station. The first one's peak is", "kHz", [1, 2, 3, 5]], ["Two kinds of atoms absorb light of nearly the same color. The first one's peak is", "MHz", [2, 5, 6, 10]], ["Two bells hang side by side. The first one's energy peak is", "Hz", [0.05, 0.1, 0.2]]] as const), a = r.pick<number>(narrow), b = round(a * k, 4), [w1, w2] = first ? [a, b] : [b, a];
      const lives = (w: string, n: number) => `The ${w} one, ${num(n)} times as long`;
      return {
        question: `${what} ${num(w1)} ${unit} wide, and the second one's is ${num(w2)} ${unit} wide. ${unit === "MeV" ? "Which of the two lives longer?" : "Once excited, which one keeps its energy longer?"}`,
        right: { text: lives(one, k), value: lives(one, k), why: `The width is γ, and the energy dies away as e^(−γ t). With ${num(k)} times the width, it dies away ${num(k)} times as fast.` },
        wrong: [
          { text: lives(two, k), value: lives(two, k), why: "A wide peak doesn't hold more energy. It means there's a lot of drag, which uses up the energy quickly.", mistake: "width-is-only-shape" },
          { text: "Both of them, equally long", value: "same", why: "The width tells you how strong the drag is, and drag is what ends a vibration.", mistake: "width-is-only-shape" },
          { text: lives(one, k * k), value: lives(one, k * k), why: `That's the right one, but not that much longer. The width and the fading are the same γ, with no square.`, mistake: "square-lost", work: [`${num(k)}² = ${num(k * k)}`] },
        ],
        solution: ["Near the peak the energy falls to half at γ/2 on either side, so the width is γ.", "When it's left alone, the vibration loses its energy at that same rate γ.", `The ${one} one has only 1/${num(k)} of the γ, so it lives ${num(k)} times as long.`],
        sense: "You know this from music. You have to hear a note for a while to know its pitch, and a short click has no clear pitch at all.",
        proof: () => { const fades = (w: number) => { let [left, t] = [1, 0]; while (left > 0.5) { left -= left * w * (0.0005 / b); t += 0.0005 / b; } return t; }, [t1, t2] = [fades(w1), fades(w2)]; return lives(t1 > t2 ? "first" : "second", Math.round(Math.max(t1, t2) / Math.min(t1, t2))); },
      };
    }
    const B = r.pick([0.2, 0.3, 0.5, 1, 1.2, 1.5, 3, 7, 9.4, 11.7]), back = r.chance(0.4), f = round(42.6 * B, 3), value = back ? B : f;
    return either(r, {
      question: back ? `In a magnetic field, hydrogen nuclei have a natural frequency of 42.6 million cycles a second for each tesla. In one magnet you find the resonance at ${num(f)} million cycles a second. How strong is the field?` : `In a magnetic field, hydrogen nuclei have a natural frequency of 42.6 million cycles a second for each tesla. A hospital scanner has a field of ${num(B)} tesla. At how many million cycles a second does the hydrogen in your body respond?`,
      right: { value, why: back ? `${num(f)} ÷ 42.6 = ${num(B)} tesla.` : `42.6 × ${num(B)} = ${num(f)} million cycles a second.` },
      wrong: [
        { value: back ? f * 42.6 : 42.6 / B, why: back ? "You multiplied. Each tesla gives 42.6 million, so you need to divide by that." : "You divided. A stronger field makes the frequency higher, like a stiffer spring.", mistake: "wrong-way", work: [back ? `${num(f)} × 42.6 = ${num(f * 42.6, 4)}` : `42.6 ÷ ${num(B)} = ${num(42.6 / B)}`] },
        { value: back ? Math.sqrt(f / 42.6) : 42.6 * Math.sqrt(B), why: "There's no root here. The frequency of a nucleus is directly proportional to the field.", mistake: "square-lost", work: [back ? `√(${num(f)} ÷ 42.6) = ${num(Math.sqrt(f / 42.6))}` : `42.6 × √${num(B)} = ${num(42.6 * Math.sqrt(B))}`] },
        { value: back ? f / 42.6 / TURN : 42.6 * B * TURN, why: "Both numbers count full cycles, so you don't need a 2π.", mistake: "turns-or-radians", work: [back ? `${num(f)} ÷ 42.6 ÷ 6.283 = ${num(f / 42.6 / TURN)}` : `6.283 × 42.6 × ${num(B)} = ${num(42.6 * B * TURN, 4)}`] },
      ],
      typed: { unit: back ? "tesla" : "million a second", hint: "The natural frequency is proportional to the field, 42.6 million a second for each tesla." },
      solution: ["The field acts like the spring here: the stronger it is, the higher the natural frequency.", back ? `The frequency is 42.6 × B, so B = ${num(f)} ÷ 42.6 = ${num(B)} tesla.` : `It's 42.6 million a second for one tesla, so for ${num(B)} tesla it's 42.6 × ${num(B)} = ${num(f)} million a second.`],
      sense: "Those are radio waves. Their frequency is far too low to break anything in your cells, the way X-rays can.",
      proof: () => (back ? solve((b) => area(() => 42.6, 0, b) - f, 0.01, 40) : area(() => 42.6, 0, B)),
    });
  }
  if (level === 2) {
    const [what, f, width] = r.pick([["A tuning fork", 440, r.pick([0.2, 0.25, 0.4, 0.5])], ["A wine glass", 800, r.pick([1, 2, 3, 4])], ["A church bell", 200, r.pick([0.05, 0.1, 0.2])], ["A guitar string", 196, r.pick([0.4, 0.5, 0.8, 1])], ["The quartz in a watch", 32768, r.pick([0.4, 0.5, 0.8])], ["A drum", 90, r.pick([3, 4, 5, 6])], ["A radio circuit", 1e6, r.pick([4000, 5000, 6000, 8000])]] as const), g = TURN * width, life = 1 / g, back = r.chance(0.4);
    const value = back ? width : life, shown = num(life, 4);
    return either(r, {
      question: back ? `${what} is set ringing at ${num(f)} Hz and left alone. After ${shown} s its energy has fallen to 37 percent, which is 1/e. The energy dies away as e^(−γ t). How wide is its energy peak at half height, in hertz?` : `${what} rings at ${num(f)} Hz. Its energy peak is ${num(width)} Hz wide at half height. When it's left alone, the energy dies away as e^(−γ t). After how many seconds is it down to 37 percent, which is 1/e?`,
      right: { value, why: back ? `γ t = 1, so γ = 1 ÷ ${br(life, 4)} = ${num(g, 4)} radians per second. In hertz that's ${num(width)}.` : `γ is the width in radians per second: 2π × ${num(width)} = ${num(g, 4)}. The energy is down to 1/e when γ t = 1, which is after 1 ÷ ${num(g, 4)} = ${shown} s.` },
      wrong: [
        { value: back ? g : 1 / width, why: back ? "That's γ in radians per second. Divide by 2π to get hertz." : "You used the width in hertz as γ, but in e^(−γ t) it has to be in radians per second.", mistake: "turns-or-radians", work: [back ? `1 ÷ ${br(life, 4)} = ${num(g, 4)}` : `1 ÷ ${num(width)} = ${num(1 / width)}`] },
        { value: back ? life : g, why: back ? "That's the time. The width is 1 divided by it, in radians per second." : "That's γ. The time is 1 divided by it, since more drag means a shorter life.", mistake: "wrong-way", work: [back ? `${shown}` : `2π × ${num(width)} = ${num(g, 4)}`] },
        { value: back ? width / 2 : 2 * life, why: "The full width is γ, not half of it.", mistake: "half-the-width", work: [back ? `${num(g, 4)} ÷ 2 ÷ 6.283 = ${num(width / 2)}` : `1 ÷ (π × ${num(width)}) = ${num(2 * life)}`] },
      ],
      typed: { unit: back ? "Hz" : "s", hint: "The width at half height is γ, but the γ in e^(−γ t) is in radians per second." },
      solution: back ? ["The energy is down to 1/e when γ t = 1.", `So γ = 1 ÷ ${br(life, 4)} = ${num(g, 4)} radians per second, and that's the width of the peak.`, `In hertz: ${num(g, 4)} ÷ 6.283 = ${num(width)} Hz.`] : ["The width of the energy peak at half height is γ.", `In radians per second: γ = 2π × ${num(width)} = ${num(g, 4)}.`, `e^(−γ t) is 1/e when γ t = 1. So t = 1 ÷ ${num(g, 4)} = ${shown} s.`],
      sense: `In that time it makes ${num(f * life)} vibrations. ${f / width > 100 ? "It rings for many cycles, so its peak is narrow for its frequency." : "It's over after a few cycles, so its peak is wide for its frequency."}`,
      proof: () => { let [left, e] = [1, 0]; while (left > 1 / Math.E) { left -= left * g * (life / 5000); e += life / 5000; } return back ? halfWidth(TURN * f, 1 / e) / TURN : e; },
    });
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [what, W, mass] = r.pick(PARTICLES), H = 6.58e-22, unit = r.pick([1, 10]), value = (H / W) * 1e24, back = r.chance(0.35), far = ((H / W) * 3e8) / 1.7e-15;
    if (unit === 10 && !back) return null;
    return {
      question: back ? `${what} lives for only about ${num(value * 1e-24, 4)} s. Its peak is at ${num(mass)} MeV. How wide is the peak, in MeV? In quantum mechanics, a width of γ in frequency means a width of ħ γ in energy, with ħ = 6.58 × 10⁻²² MeV·s.` : `${what} is seen only as a peak at ${num(mass)} MeV, ${num(W)} MeV wide at half height. In quantum mechanics, a width of γ in frequency means a width of ħ γ in energy, with ħ = 6.58 × 10⁻²² MeV·s. What is its lifetime, 1/γ, in units of 10⁻²⁴ s?`,
      right: { value: back ? W : value, why: back ? `γ is 1 ÷ ${br(value * 1e-24, 4)}, and times ħ that's ${num(W)} MeV.` : `γ = ${num(W)} ÷ (6.58 × 10⁻²²) = ${num(W / H, 4)} per second, and 1/γ = ${num(H / W)} s.` },
      wrong: back ? [
        { value: H / (value * 1e-24) * TURN, why: "The ħ in the question already goes with radians per second, so you don't need a 2π.", mistake: "turns-or-radians", work: [`6.283 × ${num(W)} = ${num(TURN * W)}`] },
        { value: W / 2, why: "ħ γ is the full width, from side to side.", mistake: "half-the-width", work: [`${num(W)} ÷ 2 = ${num(W / 2)}`] },
        { value: mass, why: "That's where the peak is, which tells you the energy of the particle. The width is something else.", mistake: "width-is-only-shape" },
      ] : [
        { value: (H / mass) * 1e24, why: "You used the position of the peak, but the lifetime comes from its width.", mistake: "width-is-only-shape", work: [`6.58 × 10⁻²² ÷ ${num(mass)} = ${num(H / mass)}`] },
        { value: value * TURN, why: "ħ already goes with radians per second, so the 2π is built in.", mistake: "turns-or-radians", work: [`6.283 × ${num(value)} = ${num(TURN * value)}`] },
        { value: value * 2, why: "The full width is ħ γ, not half of it.", mistake: "half-the-width", work: [`6.58 × 10⁻²² ÷ ${num(W / 2)} = ${num((2 * H) / W)}`] },
      ],
      typed: { unit: back ? "MeV" : "× 10⁻²⁴ s", hint: back ? "γ is 1 divided by the lifetime. Multiply it by ħ." : "Divide the width by ħ to get γ. The lifetime is 1/γ." },
      solution: back ? [`The width of the peak is the rate at which the particle dies away: γ = 1 ÷ ${br(value * 1e-24, 4)} = ${num(W / H, 4)} per second.`, `In energy that's ħ γ = 6.58 × 10⁻²² × ${num(W / H, 4)}.`, `That comes to ${num(W)} MeV.`] : [`The width in energy is ħ γ, so γ = ${num(W)} ÷ (6.58 × 10⁻²²) = ${num(W / H, 4)} per second.`, "The particle dies away as e^(−γ t), so its lifetime is 1/γ.", value >= 1 && value < 10 ? `1/γ = ${num(H / W)} s.` : `1/γ = ${num(H / W)} s, which is ${num(value)} × 10⁻²⁴ s.`],
      sense: `In that time even light travels only ${far < 0.7 ? "part of the way across a proton" : far < 1.5 ? "about the width of a proton" : `about ${num(far, 2)} times the width of a proton`}. No clock could time that.`,
      // Another way: take the dying vibration apart into its rhythms, and see how far from the peak half of the strength is left.
      proof: () => {
        const share = (life: number, off: number) => { const part = (f: (x: number) => number) => area((t) => Math.exp(-t / 2) * f(off * life * t), 0, 24, 300); return (part(Math.cos) ** 2 + part(Math.sin) ** 2) / part(() => 1) ** 2 - 0.5; };
        return back ? 2 * H * solve((off) => share(H / W, off), (0.1 * W) / H, (2 * W) / H) : solve((life) => share(life, W / 2 / H), (0.2 * H) / W, (3 * H) / W) * 1e24;
      },
    };
  }
  if (kind === 1) {
    const grad = r.pick([10, 15, 20, 25, 30, 40]), cm = r.pick([1, 2, 3, 5, 8, 10, 12, 15]), value = 42.6 * grad * cm * 0.01;
    return either(r, {
      question: `A scanner makes its field a little stronger from head to foot, by ${grad} thousandths of a tesla for each meter. Hydrogen responds at 42.6 million cycles a second for each tesla. Two places in the body are ${cm} cm apart in that direction. How many thousand cycles a second apart are their resonances?`,
      right: { value, why: `Over ${cm} cm the field changes by ${grad} × ${num(cm / 100)} = ${many(grad * cm * 0.01, "thousandth")} of a tesla. Each thousandth gives 42.6 thousand cycles a second.` },
      wrong: [
        { value: value * 100, why: `You used ${cm} as if it were meters, but it's centimeters.`, mistake: "lost-prefix", work: [`42.6 × ${grad} × ${cm} = ${num(value * 100)}`] },
        { value: 42.6 * grad, why: "That's the difference over a whole meter.", mistake: "not-asked", work: [`42.6 × ${grad} = ${num(42.6 * grad)}`] },
        { value: value * TURN, why: "The 42.6 counts full cycles, and so does the question, so you don't need a 2π.", mistake: "turns-or-radians", work: [`6.283 × ${num(value)} = ${num(value * TURN, 4)}`] },
      ],
      typed: { unit: "thousand a second", hint: "How much does the field change between the two places? Each thousandth of a tesla gives 42.6 thousand cycles a second." },
      solution: ["The field acts like the spring for the nucleus, so if the field changes from place to place, so does the natural frequency.", `Between the two places the field differs by ${grad} × ${num(cm / 100)} = ${many(grad * cm * 0.01, "thousandth")} of a tesla.`, `42.6 million for a tesla means 42.6 thousand for each thousandth of a tesla: 42.6 × ${num(grad * cm * 0.01)} = ${num(value)} thousand a second.`],
      sense: "So every frequency in the signal belongs to one slice of the body, and that's how a scanner knows where it comes from.",
      proof: () => (area(() => 42.6e6 * grad * 1e-3, 0, cm / 100)) / 1000,
    });
  }
  const [what, Q] = r.pick([["Iron nuclei in a crystal absorb a gamma ray", 3e12], ["Zinc nuclei in a crystal absorb a gamma ray", 2e15], ["Tin nuclei in a crystal absorb a gamma ray", 9e11], ["The atoms in a clock absorb light", 1e14], ["Sodium atoms in a thin gas absorb yellow light", 5e7]] as const), share = r.pick([1, 2, 3, 5]), value = (share * 3e8) / Q;
  const [scale, unit] = value > 0.5 ? [1, "m/s"] : value > 5e-4 ? [1000, "mm/s"] : value > 5e-7 ? [1e6, "thousandths of a mm/s"] : [1e9, "millionths of a mm/s"];
  return either(r, {
    question: `${what} at a resonance with Q = ${num(Q)}. If the source moves toward them at a speed v, the frequency goes up by the fraction v/c, where c = 3 × 10⁸ m/s. At what speed is the shift ${share === 1 ? "exactly as large as the width of the peak" : `${share} times the width of the peak`}? Answer in ${unit}.`,
    right: { value: value * scale, why: `The width is 1/Q of the frequency, so v/c = ${share === 1 ? "1/Q" : `${share}/Q`}, and v = ${share === 1 ? "" : `${share} × `}3 × 10⁸ ÷ ${br(Q)} = ${num(value)} m/s.` },
    wrong: [
      { value: (value * scale) / 2, why: "The width goes from side to side, and you used only the half on one side.", mistake: "half-the-width", work: [`${num(value)} ÷ 2 = ${num(value / 2)} m/s`] },
      { value: value * scale * TURN, why: "The shift and the width are both fractions of the same frequency, so the 2π cancels.", mistake: "turns-or-radians", work: [`6.283 × ${num(value)} = ${num(value * TURN)} m/s`] },
      ...(share === 1 ? [] : [{ value: (value * scale) / share, why: "At that speed the shift is only one width.", mistake: "not-asked", work: [`3 × 10⁸ ÷ ${br(Q)} = ${num(3e8 / Q)} m/s`] }]),
    ],
    typed: { unit, hint: "What fraction of the frequency is the width? And what fraction is the shift?" },
    solution: ["Q is the frequency divided by the width, so the width is the fraction 1/Q of the frequency.", `The motion shifts the frequency by the fraction v/c, and that has to equal ${share === 1 ? "1/Q" : `${share}/Q`}.`, `v = ${share === 1 ? "" : `${share} × `}c/Q = ${share === 1 ? "" : `${share} × `}3 × 10⁸ ÷ ${br(Q)} = ${num(value)} m/s${scale === 1 ? "" : `, or ${num(value * scale)} ${unit}`}.`],
    sense: value < 0.1 ? "That's a crawl, and yet most of the absorption is already gone. A peak this sharp notices the tiniest change in frequency." : "Atoms in a warm gas move faster than that, so each one sees the light at a slightly different frequency.",
    // Another way: count the extra crests that a moving source sends in each second, one for every wavelength it covers.
    proof: () => { const f = 3.5e18, wave = 3e8 / f; return share * (f / Q) * wave * scale; },
  });
};

const ideas: Idea[] = [
  {
    id: "timing", name: "Small pushes at the right moment", concept: true,
    spot: "Something shakes, sways or hums strongly at one frequency and hardly at all at others, and you're asked why, or what to do about it.",
    teach: [
      "Think of a piggy bank. Each push you give can put a coin in or take one out. It puts one in if it goes along with the motion, and it takes one out if it goes against it. How hard you push only decides how big the coins are.",
      "If you push at the natural frequency, always at the right moment, every push puts a coin in, and after a hundred small pushes you've saved up a lot. If your frequency is a little off, your pushes slowly slip out of step with the motion. For a while you put coins in, and then you start taking them out again.",
      "The bank also has a hole in it, and that's drag. The more there is inside, the faster it leaks. So the swing grows until it loses in each cycle what you put in, and with little drag that takes a very large swing.",
    ],
    see: {
      demo: { plot: "shmrest" },
      guess: "Here a block starts from rest and gets pushed, without drag, at 0.8 of its natural frequency. Will it keep growing, stay small, or do something else? Then try 0.95 and 1.",
      saw: "At 0.8 it swells and sinks back to nothing once every 5 swings, because first you put energy in and then you take it out. At 0.95 that takes 20 swings. The graph shows only 8, and by then it's already more than three times as large as it ever got at 0.8. At exactly 1 it grows by the same amount every time and never sinks.",
    },
    plan: ["Find the two frequencies: that of the pushes, and the natural frequency of the thing itself.", "Are they equal, or does each push at least come at the same right moment?", "Does each push go along with the motion or against it?", "To cure a bad resonance, change one of the frequencies, or add drag."],
    say: {
      ask: "A small child can get a heavy grown-up swinging high. How is that possible?",
      points: ["Each push is weak, but it goes along with the motion", "The pushes come at the swing's natural frequency", "The energy of many pushes adds up", "It stops growing when drag takes as much as each push puts in"],
      model: "The child doesn't have to be strong, just patient. It gives a small push every time the swing starts to move away. Each push goes along with the motion, so it adds a bit of energy, and the swing still has nearly all of that when the next push comes. After thirty pushes, those small bits have become a big swing. It keeps growing until the drag takes away as much in each cycle as one push puts in.",
    },
    step: "Timing beats strength", before: { lesson: "harmonic-oscillator", what: "Why a block on a spring has a natural frequency, and what sets it" }, make: timing,
  },
  {
    id: "turning-arrow", name: "A rate of change becomes a multiplication", concept: true,
    spot: "You have to turn the law of a pushed swing into algebra, or say which forces that works for.",
    teach: [
      "Imagine a photo on your phone that turns by the same small angle with every tick of a clock. If you know where it points now, you also know how it's about to change: by a small step at a right angle to where it points, and a bigger step if it's turning faster. So you don't need a new picture for the velocity. It's the old one, turned and stretched.",
      "That's all i ω means. The i is the quarter turn, and the ω is the stretching. For the acceleration you do it once more, and two quarter turns make a half turn. So the acceleration points opposite to the position and is ω² times as long.",
      "Now put that into the law. The spring, the drag and the mass each give you the same arrow X, just turned and stretched. So you can factor out X and divide, the same way you'd solve 5 X = 20.",
      "It works as long as every force doubles when the motion doubles. A square ruins it, because then the imaginary part, which was only there to help, leaks into the real one.",
    ],
    see: {
      demo: { plot: "shmrates" },
      guess: "At ω = 1 all three curves are equally high. Set ω to 1.5. Which one grows the most, and which way does the acceleration point when the block is farthest out?",
      saw: "The velocity gets 1.5 times as high and the acceleration 2.25 times, which is 1.5 × 1.5. The velocity is always a quarter of a cycle ahead of the position, and the acceleration is the position upside down. That's what i ω and −ω² look like.",
    },
    plan: ["Check each force. Does it double when x, v and a all double? If not, you can't use the trick.", "Write i ω X for the velocity and −ω² X for the acceleration.", "Factor X out of all the terms. What's left in the parentheses is one complex number.", "Divide the push by it.", "Take the real part at the end, and always before you square anything."],
    say: {
      ask: "Why can you add an imaginary push to the real one, and then just drop the imaginary part of the answer?",
      points: ["The law only adds things or multiplies them by ordinary numbers", "So the real and imaginary parts never mix", "Each part of the push makes its own part of the motion", "If the law had a square in it, they would mix"],
      model: "It's like solving two problems on the same sheet of paper. The real push goes with the real motion, and the imaginary push goes with the imaginary one. The law only adds terms and multiplies them by ordinary numbers, and that never turns one kind into the other. So at the end I can just pick out the real part. If something were squared, i times i would give −1, and the two problems would get mixed up.",
    },
    step: "Trade the push for a turning arrow", before: { lesson: "algebra", what: "Numbers that turn, and why multiplying by i is a quarter turn" }, make: trick,
  },
  {
    id: "size-of-swing", name: "How far it swings",
    spot: "You're given a push F/m, a drag γ and two frequencies, and you need the size of the swing, or the drag it takes to keep it small.",
    teach: [
      "Think of the push as a fixed amount of money and the bottom of the formula as the price. The swing is how much you get for it. The price has two parts: you pay ω₀² − ω² for pushing at the wrong frequency, and γ ω for drag.",
      "Far from the natural frequency the first part is large, so the price is high and you don't get much. As you come closer, it shrinks. At the natural frequency it's zero, because there the spring gives the mass exactly the acceleration it needs, and all your push has to pay for is the drag.",
      "But the two parts don't add up like prices in a store. The drag part has an i, so it's at a right angle to the other one, and the full price is the long side of a triangle. With 8 across and 6 up it's 10, not 14.",
    ],
    see: {
      demo: { plot: "resonance" },
      guess: "Set the damping to 0.2 and read off the swing at resonance. What will it be with a damping of 0.1? And how much will that change the curve far from the peak, at 2?",
      saw: "The peak goes from 5 to 10 times the slow swing, so half the drag makes it twice as high. At 2 hardly anything changes, and it stays near 0.33, because out there the wrong frequency makes up almost all of the price.",
    },
    plan: ["Put every frequency in radians per second.", "Work out the part across, ω₀² − ω², and the part up, γ ω.", "Find the length: √(across² + up²).", "Divide F/m by it. The result is in meters.", "Compare it with the swing for a very slow push, (F/m) ÷ ω₀²."],
    say: {
      ask: "Why does drag hardly matter far from resonance, but decide everything right at it?",
      points: ["The bottom has two parts, one for being off the natural frequency and one for drag", "Far away, the first part is much larger", "At a right angle, the small part adds almost nothing", "At resonance the first part is zero, so only drag is left"],
      model: "Two things keep the swing small: pushing at the wrong frequency, and drag. They're like the two short sides of a right triangle, and what counts is the long side. Far from resonance one of them is huge, so the little one for drag changes almost nothing. Right at resonance the big one has shrunk to zero, and drag is all that's left. Then half the drag means twice the swing.",
    },
    step: "Reading the answer", before: { lesson: "harmonic-oscillator", what: "The pushed block without drag, and why it swings most near its natural frequency" }, make: size,
  },
  {
    id: "delay", name: "How late the swing is",
    spot: "You're asked how far the swing lags behind the push, or where the thing is when the push is strongest.",
    teach: [
      "Imagine walking a dog on a long rubber leash along a path that winds left and right. If you walk slowly, the dog goes left when you go left. If you hurry, it's still on its way left when you turn right. And if you run, it's always on the wrong side. The dog feels your pull, but it takes time to get its mass moving.",
      "You can see this in the formula, because dividing by an arrow turns you back by its angle. The bottom arrow goes ω₀² − ω² across. For a slow push that's large and to the right, so the angle is nearly 0°. At ω = ω₀ the arrow points straight up, which is 90°. For a fast push it points to the left, so the angle is nearly 180°.",
      "Why does 90° make for a large swing? The velocity is a quarter of a cycle ahead of the position. So if the position is a quarter of a cycle late, the velocity is right on time, and you're pushing the way it's moving during the whole cycle.",
    ],
    see: {
      demo: { plot: "lag" },
      guess: "Before you touch the slider: at half the natural frequency and at twice, will the lag be equally far from 90°? And what will more damping do at exactly 1?",
      saw: "With a damping of 0.2 the lag is 8° at half the natural frequency and 172° at twice, so they're equally far from 90°, and that's true for any damping. At exactly 1 it's always 90°. More damping only makes the climb from 0° to 180° less steep.",
    },
    plan: ["Sketch the bottom arrow: ω₀² − ω² across, γ ω up.", "Find its angle, measured from pointing right. If the arrow leans to the left, the angle is more than 90°.", "That angle is the lag, and a full cycle is 360°.", "If you need a time, change the angle to radians and divide by ω.", "For the position when the push is strongest, multiply the swing by the cosine of the lag."],
    say: {
      ask: "When you're pushing a swing with perfect timing, where is it when you push hardest, and why is that good?",
      points: ["It's passing the middle", "It's moving the way you push, at its top speed", "A push along the motion gives it energy", "At the far end the swing stands still, and a push there would do no work"],
      model: "It's right in the middle, at its fastest, moving the way I push. The position is a quarter of a cycle late, so it hasn't reached the far end yet. That's good because the energy I give it is force times distance, and at top speed it covers the most distance while I'm pushing. At the far end it stands still for a moment, so pushing there would do nothing.",
    },
    step: "How far behind does it run?", before: { lesson: "algebra", what: "Why dividing by an arrow turns you back by its angle" }, make: delay,
  },
  {
    id: "sharpness", name: "Q: how tall and how narrow",
    spot: "You're given Q or asked for it, or for the width of a peak, or for how much larger the swing is at resonance than for a slow push.",
    teach: [
      "Compare a wine glass with a cardboard box. The glass sings when you flick it, and it responds strongly to just one note. The box goes \"tock\", and it responds weakly to almost anything. One number tells the two apart, and that's Q.",
      "Q tells you how well something holds on to its motion. It's large when the drag γ is small compared with the natural frequency, since Q = ω₀/γ. And it says two things at once: at resonance the swing is Q times as large as for a slow push, and the peak is only 1/Q of the natural frequency wide.",
      "Why do those two go together? With little drag, pushes can add up for a long time, and that makes the peak tall. But it also means the pushes have to stay in step for a long time, and then even a tiny error in the frequency adds up. That's what makes the peak narrow.",
      "Be careful with the word \"wide\". It means from side to side at half the energy, and half the energy isn't half the swing. The swing there is still 71 percent of its peak.",
    ],
    see: {
      demo: { plot: "tuner" },
      guess: "Tune this radio to 900 kHz with Q = 50. How strongly will the station at 1,000 kHz come through? Then turn Q down to 5.",
      saw: "With Q = 50 the other station gets 9 percent of the current it could have, and with Q = 5 it gets 69 percent. So at low Q you hear both stations at once, and a sharp peak picks one out.",
    },
    plan: ["See what you're given: γ and ω₀, a height, or a width.", "From a height: Q is the swing at resonance divided by the swing for a slow push.", "From a width: Q is the natural frequency divided by the full width at half the energy.", "Use the same unit for both. Then it doesn't matter whether it's hertz or radians per second.", "Check that little drag gives you a large Q."],
    say: {
      ask: "Why can't something that rings for a long time have a broad peak?",
      points: ["Ringing for a long time means little drag", "With little drag, many pushes add up before they die out", "Over many cycles, even a small error in frequency gets the pushes out of step", "So only a very exact frequency works"],
      model: "If it rings for a long time, there's little drag, so it also holds on to old pushes for a long time. Say it still feels a push from a hundred swings ago. Then my pushes have to stay in step for a hundred swings, or the new ones will cancel the old ones. If I'm off by one percent, I'm a whole cycle off after a hundred swings. So only a very exact frequency builds up a large swing, and that's what a narrow peak means.",
    },
    step: "One number for sharpness: Q", make: sharpness,
  },
  {
    id: "circuit", name: "The same law, made of wire",
    spot: "You're given a coil L, a capacitor C and a resistor R, and you need a frequency, a current or the width of the peak.",
    teach: [
      "Picture water in two wide tanks joined by a long pipe. If you pour some extra into the left tank, its higher level pushes water back through the pipe. That starts slowly, because there's a lot of water in the pipe to get moving, but once it's moving, it doesn't stop when the levels are equal. It overshoots into the right tank, turns around, and comes back.",
      "The tanks are the capacitor. A wide tank takes a lot of water for a small rise, so it pushes back only softly. The heavy water in the pipe is the coil, because it resists any change in its speed, and the friction in the pipe is the resistor. So L is the mass, 1/C is the stiffness and R is the drag.",
      "That means you can copy everything you know about the block. ω₀² = k/m becomes 1/(L C), and γ becomes R/L. A larger coil or capacitor lowers the frequency, but only by the square root, so four times as much cuts it in half.",
      "When a voltage drives the circuit, the coil and the capacitor work against each other. One part of Z points up and the other down. At ω₀ they cancel, and only the resistor holds the current back.",
    ],
    see: {
      demo: { plot: "tuning" },
      guess: "Set the capacitor to 100 pF, so that the station at 1,125 kHz comes in fully. Now miss it by a little, with 105 pF. How much of its power is left with 20 Ω, and how much with 50 Ω?",
      saw: "With 20 Ω only 8 percent is left, and with 50 Ω it's 36 percent. The peak is 16 kHz wide in the first case and 40 kHz in the second. So R/L sets the width of the peak, while L and C set where it is.",
    },
    plan: ["Say who plays which part: L is the mass, R the drag, 1/C the stiffness.", "Write every prefix as a power of ten: micro is 10⁻⁶, pico is 10⁻¹².", "Natural frequency: ω₀ = 1 ÷ √(L C), in radians per second. Divide by 2π for hertz.", "Width: γ = R/L, also in radians per second.", "Off resonance: draw R across, ω L up and 1/(ω C) down, and find the length."],
    say: {
      ask: "Hundreds of stations reach the antenna of a radio at once. Why do you hear only one?",
      points: ["Each station pushes the charge in the circuit at its own frequency", "The circuit has a natural frequency, set by the coil and the capacitor", "Only the station at that frequency builds up a large current", "Turning the capacitor changes the natural frequency"],
      model: "All the stations push the charge in the circuit back and forth at the same time. But the circuit is like a swing, with a natural frequency that's set by its coil and its capacitor. The one station at that frequency builds up a large current, and the pushes from the others cancel out. When I turn the knob, I change the capacitor, which is like changing the spring. That gives the circuit a new natural frequency, and it picks out a different station.",
    },
    step: "The same law, made of wire", before: { lesson: "harmonic-oscillator", what: "The charge in a circuit moves like a block on a spring" }, make: circuit,
  },
  {
    id: "width-and-life", name: "Telling time from the width of a peak",
    spot: "You're comparing peaks of atoms, nuclei or particles, finding a lifetime from a width, or using a field that sets the natural frequency.",
    teach: [
      "Listen to someone play a note for just one tick of a clock, and then to someone who holds it for ten seconds. Which pitch could you name exactly? The long one. A very short sound isn't exactly one pitch or another. It's a little of many.",
      "So a short life and a blurred frequency are the same thing, and the number behind both is γ. It tells you how fast a vibration dies away, and it's also the width of the peak. Three times the width means a third of the lifetime.",
      "That's how physicists can time things that no clock could ever follow. A particle that lives for 10⁻²³ seconds leaves no track. But if you try one energy after another, the reaction rises to a peak. In quantum mechanics, every energy goes with a frequency, so the width of that peak in energy gives you γ, and 1/γ is the lifetime.",
      "It works the other way too. An iron nucleus holds on to its energy for a very long time, counted in its own cycles. So its peak is incredibly narrow, and a source creeping along at a millimeter a second is already out of tune.",
    ],
    see: {
      demo: { plot: "transient" },
      guess: "Look at the curve that's left alone. Set the damping to 0.05 and then to 0.5. Which one would have the narrow peak if you drove it?",
      saw: "With 0.05 the settling time is 20, and it's still swinging at the end of the graph, at 40. With 0.5 the settling time is 2, and after 10 there's nothing left to see. The first one has less drag, so it has the narrow peak and the long life.",
    },
    plan: ["Read the width as γ, from side to side at half height.", "Is it in hertz? Then multiply by 2π to get γ in radians per second.", "Is it an energy? Then divide by ħ = 6.58 × 10⁻²² MeV·s.", "The lifetime is 1/γ. If you're comparing two, the narrower one lives longer."],
    say: {
      ask: "A particle doesn't live long enough to leave any track. How can anybody claim to know how long it lives?",
      points: ["It shows up as a peak when you change the energy step by step", "In quantum mechanics, every energy goes with a frequency", "The width of the peak is γ, the rate at which it dies away", "So 1 divided by the width gives the lifetime"],
      model: "Nobody times it. People change the energy step by step and count how often something happens. In quantum mechanics every energy goes with a frequency, so at one energy the count rises to a peak, like any other resonance. And the width of a resonance is the same number that tells you how fast it dies away, so a broad peak means it's gone quickly. They measure the width of the peak and work out the lifetime from that.",
    },
    step: "Peaks from nuclei and particles", make: peaks,
  },
];

export const coach: LessonCoach = {
  lesson: "resonance", mistakes, ideas,
  questions: {
    // Soldiers are told to break step when crossing a light bridge. Why?
    vrwv1a: {
      idea: "timing", level: 1, options: [{ mistake: "strength-not-timing", work: ["a lot of boots at once are loud"] }, { mistake: "strength-not-timing", work: ["a lot of people at once are heavy"] }, null],
      solution: ["In step or out of step, the soldiers weigh the same and walk just as fast. So neither the weight nor the noise can be the reason.", "What changes is the timing. In step, all the feet come down at the same moment, again and again, at a steady frequency.", "A light bridge has a natural frequency. If the two match, each step adds a little to the swing, and it builds up.", "Out of step, the feet come down at all different moments. Some push along with the motion and some against it, so most of it cancels."],
      sense: "This has really happened. In 1831 a bridge near Manchester broke while soldiers were marching across it in step.",
    },
    // For which of these forces would the turning-arrow trick go wrong?
    "1uv8ktw": {
      idea: "turning-arrow", level: 2, options: [{ mistake: "any-force-spoils", work: ["a spring is a force, so it might spoil the trick"] }, { mistake: "any-force-spoils", work: ["drag makes the law longer, so it might spoil the trick"] }, null],
      solution: ["Ask the same question about each force: if the motion doubles, does the force double?", "For the spring it does, since twice x gives twice k x, and so does the drag m γ v at twice the speed. Both only multiply X by a number, k or i ω m γ.", "With drag that goes as the square of the speed, twice the speed gives four times the drag. Here you'd have to square the arrow.", "When you square the imaginary part, it comes back as an ordinary number, because i² = −1. So it leaks into the real part, and the answer comes out wrong."],
      sense: "You can check it with the number i. Its real part is 0, but the real part of its square is −1.",
    },
    // ω₀² = 25, γ = 3, F/m = 3, pushed at ω = 4
    "1r18739": {
      idea: "size-of-swing", level: 2,
      typed: [
        { value: 0.143, why: "You added 9 and 12, but they're at a right angle, so the bottom arrow has a length of 15, not 21.", mistake: "sides-added", work: ["9 + 12 = 21", "3 ÷ 21 = 0.143 m"] },
        { value: 0.333, why: "You left out the drag, which adds 12 at a right angle to the 9.", mistake: "one-side-only", work: ["25 − 16 = 9", "3 ÷ 9 = 0.333 m"] },
        { value: 0.12, why: "That's the swing for a very slow push. Here you're pushing at ω = 4, close to the natural frequency of 5.", mistake: "follows-the-push", work: ["3 ÷ 25 = 0.12 m"] },
        { value: 15, why: "That's the length of the bottom arrow. The swing is F/m divided by it.", mistake: "not-asked", work: ["√(81 + 144) = 15"] },
        { value: 0.25, why: "You used only the drag part, but that's only right at resonance, where the part across is zero.", mistake: "one-side-only", work: ["3 × 4 = 12", "3 ÷ 12 = 0.25 m"] },
      ],
      solution: ["The part across is ω₀² − ω² = 25 − 4² = 9.", "The part up is γ ω = 3 × 4 = 12.", "They're at a right angle, so the length of the bottom arrow is √(9² + 12²) = √225 = 15.", "The swing is F/m divided by that: 3 ÷ 15 = 0.2 m."],
      sense: "A slow push would give 3 ÷ 25 = 0.12 m. You're pushing near the natural frequency, so it should be more than that, but with this much drag it isn't a lot more.",
    },
    // Where is the swing at the moment you push hardest?
    smwm7e: {
      idea: "delay", level: 2, options: [null, { mistake: "follows-the-push", work: ["hardest push, farthest out"] }, { mistake: "wrong-way", work: ["in the middle, but moving the wrong way"] }],
      solution: ["At resonance the position runs a quarter of a cycle behind the push.", "So the swing reaches its far end a quarter of a cycle after your hardest push. And a quarter of a cycle before the far end, it's in the middle, on its way there.", "The middle is where it's fastest, and it's moving the way you push.", "You can also say it this way: the velocity is a quarter of a cycle ahead of the position, so the velocity is in step with the push."],
      sense: "That's how it feels on a playground, too. You push hardest while the child is flying past you, not when the swing hangs still at its highest point.",
    },
    // γ is 0.05 of ω₀. How many times bigger at resonance?
    "13dkovw": {
      idea: "sharpness", level: 1,
      typed: [
        { value: 0.05, why: "That's γ/ω₀. Flip it over to get Q, since small drag has to give a large swing.", mistake: "wrong-way", work: ["γ/ω₀ = 0.05"] },
        { value: 400, why: "You squared it. The energy is Q² times as large, but the swing itself is only Q times as large.", mistake: "size-or-energy", work: ["20 × 20 = 400"] },
        { value: 40, why: "You used half of γ. That's for finding the width at half height. The height itself depends on the full γ.", mistake: "half-the-width", work: ["1 ÷ 0.025 = 40"] },
        { value: 4.47, why: "There's no root here. ω₀² divided by γ ω₀ is just ω₀/γ.", mistake: "square-lost", work: ["√20 = 4.47"] },
      ],
      solution: ["For a slow push the swing is (F/m) ÷ ω₀², and at resonance it's (F/m) ÷ (γ ω₀).", "So at resonance it's ω₀² ÷ (γ ω₀) = ω₀/γ times as large, and that's Q.", "γ is 0.05 ω₀, so Q = 1 ÷ 0.05 = 20."],
      sense: "With this little drag, the pushes of about the last six swings add up. So a Q of 20 fits something that keeps going for a while, but doesn't ring like a bell.",
    },
    // A wine glass rings at 800 Hz, half energy 1 Hz to each side
    "4fbm4f": {
      idea: "sharpness", level: 2,
      typed: [
        { value: 800, why: "1 Hz is only the distance from the peak to one side. The width goes from 1 Hz below to 1 Hz above.", mistake: "half-the-width", work: ["800 ÷ 1 = 800"] },
        { value: 0.0025, why: "Your fraction is upside down. A sharp peak has a large Q.", mistake: "wrong-way", work: ["2 ÷ 800 = 0.0025"] },
        { value: 2513, why: "You changed the 800 Hz into radians per second but left the width in hertz. In a ratio, both need the same unit.", mistake: "turns-or-radians", work: ["2π × 800 = 5,027", "5,027 ÷ 2 = 2,513"] },
        { value: 1600, why: "You multiplied by the width. But a wider peak has to give a smaller Q, so you need to divide.", mistake: "wrong-way", work: ["800 × 2 = 1,600"] },
      ],
      solution: ["The energy is down to half at 799 Hz and at 801 Hz.", "The width is the distance from one of those points to the other, which is 2 Hz.", "Q is the natural frequency divided by that width: 800 ÷ 2 = 400."],
      sense: "With a Q of 400, the sound of the glass fades away in about a second, and that's about what you hear when you flick one.",
    },
    // A radio with L = 0.0001 henry and C = 100 picofarads
    fzf7ir: {
      idea: "circuit", level: 2,
      typed: [
        { value: 10000, why: "That's ω₀ in thousands of radians per second. Divide by 2π to get kilohertz.", mistake: "turns-or-radians", work: ["1 ÷ 10⁻⁷ = 10⁷", "10⁷ ÷ 1,000 = 10,000"] },
        { value: 1592000, why: "That's the frequency in hertz. Divide by 1,000 to get kilohertz.", mistake: "lost-prefix", work: ["1 ÷ (6.283 × 10⁻⁷) = 1,592,000"] },
        { value: 1.592e10, why: "You left out the root. L C is 10⁻¹⁴, and its root is 10⁻⁷.", mistake: "square-lost", work: ["1 ÷ (6.283 × 10⁻¹⁴) = 1.592 × 10¹³ Hz"] },
        { value: 62832, why: "You multiplied by 2π. Each vibration is 6.283 radians, so there are fewer vibrations than radians, and you need to divide.", mistake: "wrong-way", work: ["10⁷ × 6.283 = 6.283 × 10⁷", "divided by 1,000: 62,832"] },
      ],
      solution: ["L C = 10⁻⁴ × 10⁻¹⁰ = 10⁻¹⁴.", "Its root is 10⁻⁷, because 10⁻⁷ × 10⁻⁷ = 10⁻¹⁴.", "ω₀ = 1 ÷ 10⁻⁷ = 10⁷ radians per second.", "Divide by 2π to get vibrations per second: 10⁷ ÷ 6.283 = 1,592,000 Hz, or 1,592 kHz."],
      sense: "AM stations are between about 530 and 1,700 kHz, so this radio is tuned near the top of the band.",
    },
    // Two new particles are found as peaks, one narrow and one broad.
    "1cgqv0l": {
      idea: "width-and-life", level: 1, options: [{ mistake: "width-is-only-shape", work: ["a wide peak looks big, and big things seem to last"] }, null, { mistake: "width-is-only-shape", work: ["the width is only how the curve looks"] }],
      solution: ["The width of a resonance peak is γ, which tells you how strong the drag is.", "γ also tells you how fast a vibration dies away when it's left alone.", "A narrow peak means a small γ, so the vibration dies away slowly, and the particle behind it lives longer."],
      sense: "It's the same with sounds. A glass that rings for a long time responds only to its exact note, and a box that goes \"tock\" responds a little to every note.",
    },
  },
};
