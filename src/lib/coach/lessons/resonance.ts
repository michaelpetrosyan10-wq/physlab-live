/** Resonance: what the coach knows about the lesson. See README.md in the folder above. */
import type { Random } from "../random";
import { area, fromCases, moving, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { many, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "strength-not-timing", habit: "cause", name: "Looked at strength, not at timing",
    thinking: "When something shakes hard, a hard push seems to be behind it. So you looked for what is strong, heavy or loud. For a single blow that is right.",
    why: [
      "Try it with a full bathtub. Push the water once with all your strength, and there is one splash. Then rock it gently with one hand, just as the wave comes back each time. After ten of these small pushes it goes over the edge.",
      "The small pushes add up because each one meets the wave at the right moment. The strong one was alone.",
    ],
    fix: "Ask first how often the push comes, and how often the thing would swing by itself. Only then ask how strong the push is.",
    always: "Compare the two rhythms first. The strength comes second.",
  },
  {
    id: "follows-the-push", habit: "everyday", name: "Thought that it goes along with the push",
    thinking: "Push a door and it moves with your hand. Press on a spring and it gives way just as far as you press. In slow, everyday pushing the position follows the force, so it seems that it always does.",
    why: [
      "Hold a string with some keys on it. Move your hand slowly, and the keys go along. Move it quickly to and fro, and the keys lag behind. Quicker still, and they go left while your hand goes right.",
      "A mass needs time to get going. The faster the push changes, the less the mass can keep up with it. At its own rhythm it is just a quarter of a cycle late.",
    ],
    fix: "Ask whether the push is slower than the thing's own rhythm, the same, or faster. That gives no delay, a quarter of a cycle, or half a cycle.",
    always: "Slow: along with the push. At resonance: a quarter late. Fast: against it.",
  },
  {
    id: "one-side-only", habit: "part", name: "Used only one side of the bottom arrow",
    thinking: "The bottom of the formula has two parts, and one of them caught your eye: the difference of the rhythms, or the drag. Far away from the peak, or right at it, one part alone is even enough.",
    why: [
      "At 9 instead of 10 radians per second, the block in the lesson has 19 across and 9 up. With the 19 alone you would find a swing of 10.5 cm, with the 9 alone 22 cm. The true one is 9.5 cm.",
      "The two parts stand at a right angle to each other. So the smaller one changes the length only a little, but it never makes it shorter. Leave a part out, and the swing comes out too large.",
    ],
    fix: "Write down both numbers, ω₀² − ω² across and γ ω up. Then decide whether one of them is so small that it hardly counts.",
    always: "Two parts at the bottom: write both, across and up.",
  },
  {
    id: "sides-added", habit: "adding", name: "Added across and up",
    thinking: "Two parts stand at the bottom, so you added them to get the whole. With plain numbers that would be right.",
    why: [
      "The two parts are not on one line. One goes across and the other, with the i, goes up. Walk 3 tiles across and 4 up, and you are 5 tiles from the start, not 7.",
      "In the formula the squares and the root say just that: square both, add, and take the root.",
    ],
    fix: "Sketch the bottom arrow with its two sides. Its length is the long side of the triangle.",
    always: "Across and up: square, add, root.",
  },
  {
    id: "square-lost", habit: "scaling", name: "Lost a square or a root",
    thinking: "ω and ω² stand side by side in these formulas, and one of them slipped into the place of the other. With numbers near 1 it would hardly be noticed.",
    why: [
      "Make the spring four times as stiff. If ω₀ were k/m, the block would swing four times as fast. It swings only twice as fast. You can try it with rubber bands: four side by side instead of one.",
      "The units say it too. k/m has the unit 1/s². Only its root is something per second, and a rhythm is something per second.",
    ],
    fix: "Write ω₀² = k/m, or 1/(L C), and keep the square until the end. In the formula for the swing, both rhythms stand with their squares.",
    always: "k/m and 1/(L C) give ω₀². Take the root to get ω₀.",
  },
  {
    id: "not-asked", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true and you needed it on the way. It took some work, so it feels like the answer. But one step is still missing, or it answers a question next door.",
    why: [
      "In the lesson's example the length of the bottom arrow is 21, and the swing is 2 ÷ 21 = 0.095 m. A swing of 21 m would be a strange thing for a block on a spring.",
      "The units tell the numbers apart: the bottom has 1/s², F/m has m/s², and only their ratio is in meters.",
    ],
    fix: "Say what your number is, with its unit. Then read the last sentence of the question again.",
    always: "Name the number, name its unit, then compare with the question.",
  },
  {
    id: "half-the-width", habit: "part", name: "Took half of the width",
    thinking: "The question tells how far you may go from the peak until the energy has dropped to half, and this number looks like the width. But it reaches only to one side.",
    why: [
      "Measure how wide a mountain is at half its height. You walk through it from one side to the other. From the middle to one side is only half of the way.",
      "The formula agrees. At γ/2 on either side of the peak the energy is half, so from side to side it is a full γ.",
    ],
    fix: "Draw the peak and mark both points at half height. The width is the distance between the two.",
    always: "Width goes from side to side: twice the way from the peak.",
  },
  {
    id: "size-or-energy", habit: "scaling", name: "Took the size for the energy",
    thinking: "Both are large at the peak and small beside it, so half of one seems to be half of the other.",
    why: [
      "Pull a spring twice as far, and you need twice the force over twice the way. That is four times the energy. So half the swing is only a quarter of the energy.",
      "And where the energy is half, the swing is still 1 ÷ √2, about 71 percent of its peak.",
    ],
    fix: "Look for the word: size of the swing, or energy? The energy goes with the square of the size. The width γ belongs to the energy.",
    always: "Energy goes with the square. Half the swing is a quarter of the energy.",
  },
  {
    id: "wrong-way", habit: "direction", name: "Went the opposite way",
    thinking: "You had the right pieces and knew that they belong together. Then one of them went to the wrong side: multiplied instead of divided, above the line instead of below, or against the motion instead of along with it.",
    why: [
      "A plain question finds it: if there is more of this, must the answer grow or shrink? More drag must make the peak lower. If your formula makes it higher, something is upside down.",
      "It works for coils as well. A larger coil is like a heavier block, so the rhythm must get slower. If yours gets faster, turn the fraction around.",
    ],
    fix: "Before you answer, say in words which way things have to go: larger or smaller when one number grows, along with the motion or against it.",
    always: "More of this: must the answer grow or shrink? Check it before you trust it.",
  },
  {
    id: "turns-or-radians", habit: "units", name: "Mixed hertz and radians per second",
    thinking: "Both say how fast something goes back and forth, and both are counted per second. So the number seems ready to use as it is.",
    why: [
      "A swing that goes back and forth once in a second has 1 hertz. The arrow behind it makes one full turn in that second, and a full turn is 6.283 radians. So ω is 6.283, not 1.",
      "ω₀² = k/m and ω₀ = 1/√(L C) give radians per second. A radio dial and a tuning fork are marked in hertz. Between them stands 2π every time.",
    ],
    fix: "Write the word behind each rhythm. To get radians per second multiply hertz by 2π, and to get hertz divide by 2π.",
    always: "Formulas want ω in radians per second. Hertz times 2π gives ω.",
  },
  {
    id: "lost-prefix", habit: "units", name: "Lost a kilo, a milli or a pico",
    thinking: "Coils come in microhenries, capacitors in picofarads and stations in kilohertz. Each of these little words hides a power of ten, and with three of them in one line one is quickly forgotten.",
    why: [
      "A pico is a millionth of a millionth, 10⁻¹², and a micro is a millionth, 10⁻⁶. The product of the two is 10⁻¹⁸, and its root is 10⁻⁹. A slip here does not change the digits, but it moves you by factors of a thousand.",
      "A rough check catches it. Radio stations lie between about 100 thousand and 100 million hertz. If your circuit rings at 3 hertz, a power of ten is missing.",
    ],
    fix: "Turn everything into henries, farads and hertz first, with powers of ten written out. Turn back only in the last line.",
    always: "Write micro as 10⁻⁶ and pico as 10⁻¹² before you multiply.",
  },
  {
    id: "any-force-spoils", habit: "limits", name: "Thought that a new force spoils the trick",
    thinking: "With the plain spring alone the trick looks natural. A further term, a second push or another start makes the law look harder, so it seems that this must be the place where the trick breaks or needs a patch.",
    why: [
      "What matters is not how many terms there are, but what happens to X in each of them. In the spring, X is multiplied by k. In the drag, it is multiplied by i ω m γ. Both are multiplying by a fixed number, and arrows can take that.",
      "Test it: make X twice as large. The spring term doubles and the drag term doubles, so the whole law is only doubled. A term with X² would become four times as large, and there the trick ends.",
    ],
    fix: "For each term ask: if x doubles, does the term double? If that is true for all of them, the trick works.",
    always: "Double x. If every term doubles, arrows are allowed.",
  },
  {
    id: "squared-the-arrow", habit: "limits", name: "Used the arrow where something is squared",
    thinking: "The arrow has worked so well for positions and speeds that it seems to work for everything. Then a square is only one more line of algebra.",
    why: [
      "Take the arrow i. Its part across is 0, so the thing stands at zero just now, and its square is 0. But i² is −1. The part that was only a helper has turned up among the real numbers.",
      "In the lesson this is why air drag with the square of the speed needs small steps, and why you take the part across before you work out an energy.",
    ],
    fix: "Look for squares, products of two motions, and anything that does not double when x doubles. There, use the real position itself.",
    always: "Before any square: take the part across.",
  },
  {
    id: "width-is-only-shape", habit: "picture", name: "Took the width for a mere shape",
    thinking: "A peak is a picture on paper. A wide one looks big and strong, so it seems to stand for more energy or a longer life. Or the width seems to say nothing at all about time.",
    why: [
      "Strike a wine glass and then a cardboard box. The glass sings for seconds, and the box says \"tock\". Now sing to them. The glass answers only to its own note, very sharply. The box answers a little to almost any note.",
      "It is no accident. The drag that makes a sound die quickly is the same γ that makes the peak wide. So the width is a clock.",
    ],
    fix: "Read the width as γ. A small γ means that the vibration fades slowly.",
    always: "Narrow means long lived. Wide means it dies quickly.",
  },
  {
    id: "calculator-angle", habit: "direction", name: "Trusted the calculator's angle",
    thinking: "You divided up by across and asked the calculator for the angle. That works as long as both are above zero. But the calculator sees only one number, the ratio, and cannot know that the arrow points to the left.",
    why: [
      "1 across and 1 up is an arrow at 45°. An arrow with −1 across and 1 up has the ratio −1, and the calculator says −45°. A look at a sketch says 135°.",
      "Your hand can check it. Hold a string with some keys on it and shake it quickly to and fro. The keys go left while your hand goes right. That is a delay near 180°, half a cycle, and nowhere near a small minus.",
    ],
    fix: "Sketch the bottom arrow. If ω₀² − ω² is below zero, the arrow points up and to the left. Then add 180° to what the calculator says.",
    always: "Pushing faster than its own rhythm: the delay is more than 90°.",
  },
  {
    id: "wrong-stand-in", habit: "names", name: "Mixed up who plays which part",
    thinking: "These formulas are full of stand-ins: a coil for a mass, 1/C for a spring, one rhythm for the push and another for the thing itself. On paper they look alike, and two of them easily change places.",
    why: [
      "Think of the water in a big tank and in a thin pipe. Pour a liter into a wide tank and the level hardly rises. So it hardly pushes back. A large capacitor is the wide tank: much charge, little voltage. A stiff spring is the thin pipe.",
      "The coil resists every change of the current, as a mass resists every change of its speed. The resistor eats energy as long as something moves, as drag does. And of the two rhythms, ω₀ belongs to the thing left alone, and ω to the push.",
    ],
    fix: "Ask what each part does: resist a change (mass, coil), push back (spring, capacitor), or eat energy (drag, resistor). In a steady swing everything goes in the rhythm of the push.",
    always: "L is the mass, R the drag, 1/C the stiffness. And ω is the push.",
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
      const [what, when, against] = r.pick([["push a child on a swing", "every time, just as the swing starts to move away from you", "every time, while the swing is still coming toward you"], ["ring a heavy church bell with a rope", "each time the rope starts to go down by itself", "each time the rope is still on its way up"], ["rock a car out of a muddy hole", "each time the car starts to roll forward", "each time the car rolls back toward you"], ["shake the last apples from a thin tree", "each time the trunk starts to move away from you", "each time the trunk is still coming back toward you"]] as const);
      return {
        question: `You want to ${what}. You have only a little strength. How do you use it best?`,
        right: [`With a small push ${when}`, "Each push goes along with the motion, so each one adds a little. After many of them that is a lot."],
        wrong: [["With one push, as strong as you can", "It gives you one small swing, and that dies away. The strength of many small pushes adds up to far more.", "strength-not-timing"], [`With a small push ${against}`, "Then you push against the motion, and each push takes something away.", "wrong-way"], ["With quick pushes, as many as possible", "Some of them help and others hold back. On the whole they nearly cancel.", "strength-not-timing"]],
        solution: ["A push adds energy when it goes along with the motion, and takes energy away when it goes against it.", "So the push has to come at the right moment, and at the same moment in every cycle.", "Then all the small amounts add up."],
        sense: "This is how a child can get a grown person swinging, and how one ringer moves a bell of two tons.",
        because: "Work is force times the way along it. A push along the motion gives positive work every single time, however weak it is.",
      };
    },
    (r) => {
      const [story, own, full, weak, but, thin, no] = r.pick([
        ["You hum up the scale in a small tiled bathroom. At one low note the whole room booms. At the others it stays quiet, even when you hum them louder", "this note fits the room's own rhythm", "this note has the rhythm in which the air in the room swings by itself", "you hummed this note the loudest", "You hummed others louder, and the room stayed quiet.", "a small room makes every note loud", "The room is just as small for all the other notes, and there it is quiet."],
        ["A washing machine speeds up for spinning. For a moment it shakes wildly, and then, although it turns faster, it gets calm again", "the drum just met the machine's own rhythm", "the drum just turned in the rhythm in which the machine itself swings on its feet", "the drum was turning fastest at that moment", "It went on speeding up and got calmer. So speed alone is not the reason.", "the machine is too light for its heavy drum", "It is just as light at full speed, and there it is calm."],
        ["In an old bus the mirror buzzes loudly at one speed of the engine. At higher speed it is quiet", "the engine hits the mirror's own rhythm", "the engine shakes the bus in the rhythm in which the mirror swings by itself", "the engine shakes hardest at that speed", "At higher speed the engine shakes the bus at least as hard, and the mirror is quiet.", "the mirror sits too loosely on its arm", "It sits just as loosely at higher speed, and there it is quiet."],
        ["A singer holds one note, and a glass on the shelf starts to hum. A louder note of another pitch does nothing", "this note fits the glass's own rhythm", "the note has the rhythm in which the glass swings by itself", "the first note was the louder one", "A note that was louder still did nothing, because it had the wrong pitch.", "the glass is so thin that any sound can move it", "It is just as thin when the louder note comes, and then it stays silent."],
      ] as const);
      return {
        question: `${story}. Why?`,
        right: [`Because ${own}`, "Then every push comes at the right moment, and the small pushes add up."],
        wrong: [[`Because ${weak}`, but, "strength-not-timing"], [`Because ${thin}`, no, "strength-not-timing"]],
        solution: ["It happens at one rhythm only, and not at a faster or a slower one. That is the sign of a resonance.", `So ask for the thing's own rhythm: ${full}.`, "Off this rhythm the pushes come now with the motion and now against it, and they cancel."],
        sense: "The test is always the same: change the rhythm a little, and the shaking goes away.",
        because: "The strength of the pushes hardly differs between one pace and a slightly faster one, but the shaking differs enormously. So it has to be the rhythm.",
      };
    },
    (r) => {
      const [who, on] = r.pick([["Soldiers march in step", "a light footbridge"], ["A gym class jumps to the beat of the music", "the floor of an upper story"], ["Fans jump together to a song", "the stand of a stadium"]] as const);
      return {
        question: `${who} on ${on}, and it begins to swing more and more. What is the quickest way to stop it, without anybody leaving?`,
        right: ["Everybody moves out of step", "Then some push while others lift, and the pushes no longer arrive together in the right rhythm."],
        wrong: [["Everybody spreads out evenly", "The weight is spread, but the pushes still come all at the same moment.", "strength-not-timing"], ["Everybody treads more softly, in the same step", "That helps a little, but small pushes in the right rhythm still build up.", "strength-not-timing"]],
        solution: ["The swinging grows because each step comes at the same moment of the motion.", "Weight and noise are the same in step or out of step. What changes is the rhythm.", "Out of step the many pushes come at all moments, and most of them cancel."],
        sense: "In 2000 a new footbridge in London began to sway sideways, and the people on it fell into step with the swaying. It had to be closed after two days.",
        because: "With steps at random moments, as many pushes go against the motion as with it, so their work adds up to nearly nothing.",
      };
    },
    (r) => {
      const n = r.pick([256, 440, 523]);
      return {
        question: `Two tuning forks of ${n} Hz stand on a table. You strike one, and after a while the other one hums too, though nobody touched it. A third fork, of ${n + r.pick([30, 40, 60])} Hz, stays silent. Why?`,
        right: ["Only the second fork gets its pushes in its own rhythm", "The sound pushes both forks equally hard. For the third one the pushes soon come at the wrong moments."],
        wrong: [["The sound is too weak to reach the third fork", "It reaches both in the same way. Put them in each other's place, and nothing changes.", "strength-not-timing"], ["A faster fork is stiffer, so it needs a longer time to start", "It never starts, however long you wait. The pushes keep falling out of step with it.", "strength-not-timing"]],
        solution: [`The sound from the first fork gives ${n} tiny pushes in every second.`, "For an equal fork each push comes one whole swing after the last, so they add up.", "For the other fork they are soon out of step. What a few pushes have built up, the next ones take away."],
        sense: "Stick a bit of wax on the second fork. It gets a little slower, and it falls silent as well.",
        because: "Exchange the two silent forks, or make the sound a little louder, and still only the equal one answers. So neither place nor strength decides.",
      };
    },
  ],
  2: [
    (r) => {
      const k = r.pick([[2, "second"], [3, "third"]] as const);
      return {
        question: `You push a swing only every ${k[1]} time it comes back, always at the right moment. Does the swing still get large?`,
        right: ["Yes, because each push still goes along with the motion", "In between, the swing keeps its own rhythm. So each push finds it at the right place. It only grows more slowly."],
        wrong: [["No, because so few pushes are not strong enough", "Few pushes do it as well, if each comes at the right moment. It only takes longer.", "strength-not-timing"], ["Yes, but then it swings in the slower rhythm of your pushes", `Between two pushes it is alone, and then it keeps its own rhythm. Your rhythm fits all the same: exactly ${k[0]} swings go into each of your pauses.`, "follows-the-push"]],
        solution: ["What counts is the moment of each push, not how many there are.", `After ${k[0]} full swings it is moving away from you again, just as it was at the last push. So the push helps.`, `Between two pushes a little is lost to drag ${k[0]} times instead of once. So the final swing is smaller than with a push every time.`],
        sense: "Parents do it all the time when they talk to somebody while pushing.",
        because: "Each push does positive work, since it goes along with the motion. So on balance energy goes in until the drag eats just as much.",
      };
    },
    {
      question: "You push a swing exactly twice in each of its cycles, evenly spaced and always in the same direction. What happens?",
      right: ["Hardly any swing builds up", "One push helps and the next one holds back. Half a cycle after moving away from you, the swing is moving toward you."],
      wrong: [["It gets twice as high as with one push", "The second push meets the swing on its way back and takes away what the first one gave.", "strength-not-timing"], ["It swings twice as fast", "The swing keeps its own rhythm. That depends on its length and not on you.", "follows-the-push"]],
      solution: ["Take the first push at the moment when the swing passes the middle, moving away from you.", "The second push comes half a cycle later. By then the swing passes the middle again, moving toward you.", "The first push adds energy and the second one takes about the same amount away."],
      sense: "If you could pull at every second push, instead of pushing, both would help.",
      because: "The speed half a cycle later has the same size and the opposite sign. The same force then does the same work with a minus.",
    },
    (r) => {
      const what = r.pick(["a pushed swing", "a bridge with people walking in step", "a wine glass that somebody sings to", "a building in an earthquake"]);
      return {
        question: `Think of ${what}, driven exactly at its own rhythm. Why does the motion not grow forever?`,
        right: ["The loss to drag grows until it equals what the push brings", "The drag grows with the speed, so a larger swing loses more in each cycle. At some size loss and gain are equal, and there the swing stays."],
        wrong: [["The push gets weaker and weaker after a while", "It stays just as strong in every cycle. What grows is the loss.", "strength-not-timing"], ["The push has a limited strength, and the swing can only be as large as the push", "A gentle push builds up a swing far larger than it could hold by itself. Strength alone does not set the limit.", "strength-not-timing"]],
        solution: ["In every cycle the push puts in some energy.", "The drag takes some out, and the more the faster the motion is.", "The swing grows as long as more comes in than goes out. When the two are equal, it stays as large as it is."],
        sense: "In the formula the swing at resonance is F/(m γ ω₀). With a drag of zero nothing would stop it.",
        because: "Twice the swing gives twice the work from the same push, but four times the loss from the drag. So the loss always catches up.",
      };
    },
    (r) => {
      const [fix, does, own] = r.pick([["stiffer beams", "Stiffer means faster", "above"], ["a much heavier deck", "Heavier means slower", "below"]] as const);
      return {
        question: `People walk with about 2 steps in a second. A light footbridge swings up and down by itself about 2 times in a second, and it shakes badly. The builders give it ${fix}. Why does that help?`,
        right: [`It moves the bridge's own rhythm well ${own} the rhythm of the steps`, `${does}. The steps are the same, but they no longer come at the right moments.`],
        wrong: [["It makes the steps of the people weaker", "Nobody walks differently. The same pushes now meet a bridge with another rhythm.", "strength-not-timing"], ["It makes the bridge so strong that small pushes cannot move it", "Small pushes can move far stronger bridges, if they come in the right rhythm. That is why the rhythm has to be changed.", "strength-not-timing"]],
        solution: ["The trouble was that two rhythms were equal, 2 in a second each.", `The rhythm of the bridge comes from ω₀² = k/m. ${does}.`, `With its own rhythm well ${own} 2 in a second, the pushes no longer add up.`],
        sense: "The other cure is drag. It lowers the peak, and the new footbridge in London got large oil dampers for that reason.",
        because: "Near the peak a small change of the rhythm changes the swing by many times, while the pushes themselves stay just as they were.",
      };
    },
    {
      question: "You push a swing at its own rhythm, but always as it comes toward you. It was swinging high before you began. What happens?",
      right: ["It swings lower and lower, until it nearly stops", "Each push goes against the motion and takes energy out."],
      wrong: [["It gets higher, because the rhythm is right", "The rhythm is right and the moment is wrong. The same small amounts are now taken away.", "wrong-way"], ["It swings on as before, because small pushes are too weak to stop it", "They are just as strong as the ones that can build up a swing. Small amounts add up in both directions.", "strength-not-timing"]],
      solution: ["The rhythm fits, so every push meets the swing at the same place.", "But there the swing moves toward you, and you push away from you. Force and motion are opposite.", "So every push takes a bit of energy out, and these bits add up as well."],
      sense: "That is how you stop a swing gently. Engineers do the same: a heavy weight high up in a tower swings against the motion of the building.",
      because: "The work of a force against the motion is below zero, and here this happens in every cycle.",
    },
  ],
  3: [
    {
      question: "In the great earthquake of 1985 the soft ground under Mexico City swung slowly, about once in 2 seconds, for more than a minute. Houses of 2 stories mostly stood, and so did a tower of 44 stories. Many buildings of 6 to 15 stories fell. Why these?",
      right: ["Their rhythm was close to the ground's", "A low house swings much faster and a tower much more slowly. Neither could build up a large swing."],
      wrong: [["They were heavier than the low houses", "The tower was heavier by far, and it stood.", "strength-not-timing"], ["The ground shook harder under them", "Low and high houses stood side by side in the same streets, on the same ground.", "strength-not-timing"]],
      solution: ["If strength or weight decided, the damage would grow with the height. But it was worst in the middle.", "So look for something that has its peak in the middle: a resonance.", "A building takes about a tenth of a second for each story in one swing to and fro. For 6 to 15 stories that is about 0.6 to 1.5 seconds. The first cracks make it softer and slower, and then it drifts right into the 2 seconds of the ground."],
      sense: "Each house picks its own rhythm out of the shaking, as a radio picks its station.",
      because: "The very same shaking left both shorter and taller neighbors standing. Only the rhythm tells the three kinds apart.",
    },
    (r) => {
      const what = r.pick([["The wind blows in gusts with no rhythm at all, and yet a flagpole swings to and fro at a steady rhythm", "pole"], ["Waves slap against a moored boat at random moments, and yet the boat rolls in a steady rhythm", "boat"], ["Cars drive over a bridge at all kinds of moments, and yet instruments find that it hums at one steady rhythm", "bridge"]] as const);
      return {
        question: `${what[0]}. How can that be?`,
        right: [`Random pushes hold every rhythm, and the ${what[1]} picks out its own`, "There is a little of every rhythm in them. All the others cancel out. What is left is its own rhythm, a bit stronger and a bit weaker from time to time."],
        wrong: [[`The pushes must have had the rhythm of the ${what[1]} in secret`, "They need no rhythm of their own. Take a clap of the hands in a room with a piano: the strings pick out their notes from it.", "follows-the-push"], [`A strong push came at the start, and the ${what[1]} has been swinging ever since`, "Drag would have ended that long ago. The energy has to come in all the time.", "strength-not-timing"]],
        solution: ["A push at a random moment may help or hold back.", `But the pushes that come in the natural rhythm of the ${what[1]} add up over many cycles, and the others cancel.`, `So the ${what[1]} works like a sieve: many rhythms go in, and one comes out.`],
        sense: "The slow ringing of the whole atmosphere was found in just this way, in ordinary weather data.",
        because: `Strike it once with a single blow, which is certainly no rhythm, and it also swings at its own pace afterwards.`,
      };
    },
    (r) => {
      const [T, long] = r.pick([[12, "the whole basin"], [10, "the whole basin"], [8, "the whole harbor"]] as const), n = r.pick([4, 5, 6]);
      return {
        question: `The water in a long harbor sloshes from end to end and back in ${T} minutes, if you leave it alone. Long low waves come in from the sea, one every ${T} minutes, only ${n} cm high. In the harbor the water goes up and down by a meter. Where does all this energy come from?`,
        right: ["From many small waves, whose pushes have added up over a long time", `Each wave comes just when ${long} is ready for the next push. Every one leaves some of its energy there.`],
        wrong: [["Resonance makes energy, and that is what is dangerous about it", "No energy is made. It is only collected, wave after wave, and little is lost.", "strength-not-timing"], [`From a single large wave that must have come in unseen`, "One large wave would slosh a few times and die away. The harbor keeps swinging because it is fed all the time.", "strength-not-timing"]],
        solution: [`The waves come in the harbor's own rhythm, ${T} minutes.`, "So each one pushes along with the motion and adds its energy to what is there.", "The water rises until the friction at the bottom and what runs out through the mouth take away as much as one wave brings."],
        sense: "Harbor masters know this well. Boats there tear their ropes on days when the sea outside looks calm.",
        because: "Count the energy: one low wave carries little, but dozens of them go in before the losses have eaten the first one.",
      };
    },
    (r) => {
      const heavy = r.pick(["a tall tower", "a slender chimney", "a skyscraper"]);
      return {
        question: `Near the top of ${heavy} hangs a weight of many tons on springs, tuned to the same rhythm as the building. When the wind makes the building swing, the weight starts to swing a quarter of a cycle behind it. What does it do for the building?`,
        right: ["It pushes against the motion of the building and takes its energy", "Being a quarter of a cycle late is just what a drag needs. Dampers beside the weight turn the energy into heat."],
        wrong: [["It makes the swinging worse, because the two rhythms are the same", "The building drives the weight, not the other way around. The energy flows into the weight and is eaten up there.", "wrong-way"], ["It only makes the building heavier, so the wind cannot move it", "Then it would not need springs, and it would not have to be tuned.", "strength-not-timing"]],
        solution: ["Now the building is the hand that pushes, and the weight is the swing.", "At resonance the swing runs a quarter of a cycle behind the push. The spring that drags the weight along pulls back on the building.", "With this delay the pull back is always against the building's velocity. So it takes energy out in every cycle, as drag does."],
        sense: "In a skyscraper in Taipei you can look at such a weight, a golden ball of 660 tons. In a storm it swings by about a meter.",
        because: "The building's position, its velocity and its acceleration are a quarter of a cycle apart each time. A force that is a quarter late on the position is exactly opposite to the velocity.",
      };
    },
    {
      question: "You can push a swing in two ways: ten times in its own rhythm, or ten times in a rhythm that is 5 percent too fast, starting at the right moment both times. How do the two compare after ten pushes?",
      right: ["The second one is smaller, for its pushes get out of step", "Ten times 5 percent is half a cycle. So the last pushes come almost half a cycle too early, and they work against the motion."],
      wrong: [["They are nearly the same, for 5 percent is hardly anything", "Each single push is only a little off. But the shifts add up from push to push.", "strength-not-timing"], ["The second one is larger, because the pushes come faster", "Both times there are ten pushes, and each is as strong as the others. Only their moments differ.", "strength-not-timing"]],
      solution: ["The first push is right. The second comes 5 percent of a cycle too early, the third 10 percent, and so on.", "After about five pushes you are a quarter of a cycle off. From then on the pushes begin to take energy away.", "At the tenth push you are nearly half a cycle off, straight against the motion."],
      sense: "So the longer a motion lasts, the more exactly you have to meet its rhythm. That is why a small drag and a narrow peak belong together.",
      because: "Draw ten arrows, each turned by 5 percent of a full turn against the last. Tip to tail they bend into a half circle, and it is clearly shorter from end to end than ten arrows in a line.",
    },
  ],
});

const LINEAR = [["a force that goes with how fast the acceleration changes", "One more rate of change is one more factor i ω. So X is again only multiplied by a number."], ["a second spring that also pulls back with a force proportional to x", "It only makes k larger. X is still multiplied by an ordinary number."], ["drag in thick oil, proportional to the speed", "The speed is i ω X. That turns the arrow and stretches it, but there is no square."], ["a force proportional to the acceleration, from water that has to move along", "The acceleration is −ω² X. So X is only multiplied by a number, as if the mass were larger."]] as const;
const BENT = [["air drag that grows with the square of the speed", "speed"], ["a rubber buffer that pushes back with the cube of x", "distance"], ["dry friction that is equally large at every speed", "speed"], ["a magnet whose pull falls off with the square of the distance", "distance"]] as const;
const law = fromCases({ 1: [], 2: [
  (r) => {
    const [bad, of] = r.pick(BENT), fine = r.some(LINEAR, 2);
    return {
      question: "A block hangs on a spring and is pushed with F cos ωt. One more force acts on it. For which of these can you not use the turning arrow the way the lesson did?",
      right: [`For ${bad}`, `If the ${of} doubles, this force does not double. So the two parts of the arrow would get mixed.`],
      wrong: fine.map(([what, why]) => [`For ${what}`, why, "any-force-spoils"] as [string, string, string]),
      solution: ["The trick needs one thing: twice the motion must give twice the force, in every term.", `Go through the list. ${fine.map(([what]) => what[0].toUpperCase() + what.slice(1)).join(". ")}. Both pass.`, `The one that is left does not. There you have to go in small steps instead.`],
      sense: "A law may have many terms and still be easy. One term of the wrong kind is enough to make it hard.",
      because: `Try two motions at once, an ordinary one and one multiplied by i. In a term that is not proportional the first one changes what the second one feels, so they no longer go their own ways.`,
    };
  },
  (r) => {
    const [one, two] = r.some(PEOPLE, 2), A = r.pick([2, 3, 4, 6]);
    return {
      question: `${one} wants the energy ½ k x² of a block whose position is the part across of the arrow X = ${A} e^(iωt). ${one} squares the arrow first and takes the part across at the end. ${two} takes the part across first and then squares. At the moment when X = ${A} i, what do they find?`,
      right: [`${one} finds less than zero, ${two} finds zero`, `The block is at x = 0 then, so ${two} is right. But (${A} i)² = −${A * A}, and that gives ${one} an energy below zero.`],
      wrong: [["Both find zero, for the part across is zero", `${one} squares first, and (${A} i)² = −${A * A} is an ordinary number. It has a part across.`, "squared-the-arrow"], [`Both find ½ k × ${A * A}, for the arrow is ${A} long`, `That is the energy at the farthest point. Just now the block is in the middle.`, "not-asked"]],
      solution: [`X = ${A} i points straight up, so its part across is 0. The block is in the middle, and the spring holds no energy.`, `${two}: x = 0, so ½ k x² = 0.`, `${one}: (${A} i)² = ${A * A} × i² = −${A * A}. That gives an energy below zero, and a stretched spring cannot have that.`],
      sense: "An energy below zero in a spring is the warning sign that a square was taken too early.",
      because: "Measure the block with a ruler at that moment and you read zero. Whatever way of calculating is used, the energy of the spring has to agree with the ruler.",
    };
  },
], 3: [
  (r) => {
    const [a, b] = r.pick([[2, 5], [3, 7], [4, 9], [1.5, 6]]);
    return {
      question: `Two hands push the same block at once, one in the rhythm ω = ${a}, the other in the rhythm ω = ${b}. The spring and the drag are of the simple kind. How do you find the motion?`,
      right: ["Solve it for each push alone, each with its own ω, and add the two positions", "Every term in the law only adds or multiplies by a number, so the two motions do not disturb each other."],
      wrong: [[`Use the average rhythm, ω = ${num((a + b) / 2)}`, "Nothing pushes at that rhythm. The block follows both rhythms at once.", "any-force-spoils"], ["Add the two bottom arrows, and divide both pushes by the sum", "Each bottom arrow belongs to its own ω. They stand in two different problems.", "wrong-stand-in"], ["It cannot be done with arrows, because two pushes at once are too much for the trick", "Doubling the number of terms does no harm, as long as none of them is squared.", "any-force-spoils"]],
      solution: ["The law is linear: if x₁ belongs to the push F₁, and x₂ to the push F₂, then x₁ + x₂ belongs to F₁ + F₂.", `So work out one arrow with ω = ${a} and another with ω = ${b}.`, "Take the part across of each and add them, moment by moment. The two arrows turn at different rates, so their lengths cannot be added."],
      sense: "A radio lives from this. Hundreds of stations push at once, and each is answered as if it were alone.",
      because: "Put the sum of the two motions into the law. Accelerations add, speeds add, positions add, and on the other side stand the two pushes added.",
    };
  },
  (r) => {
    const back = r.chance(0.5), i = back ? "−i" : "i";
    return {
      question: `You know the arrow X of a pushed swing. Now somebody pushes just as hard and in the same rhythm, but a quarter of a cycle ${back ? "later" : "earlier"}. What is the new arrow?`,
      right: [`${i} X`, `The arrow of the push is multiplied by ${i}, and X = F/m divided by the same bottom as before. So X is turned by the same angle.`],
      wrong: [[`${back ? "i" : "−i"} X`, `That is a quarter of a cycle ${back ? "earlier" : "later"}. The arrows turn to the left as time goes on.`, "wrong-way"], ["X, because the same push gives the same swing", "It is equally large. But everything happens at another moment, and the direction of the arrow says when.", "not-asked"], ["It has to be worked out anew, for the start has changed", "The steady swing knows nothing of the start. Only the arrow on top of the fraction has turned.", "any-force-spoils"]],
      solution: [`A quarter of a cycle ${back ? "later means that the arrow of the push is a quarter turn behind" : "earlier means that the arrow of the push is a quarter turn ahead"}: F becomes ${i} F.`, "X = (F/m) ÷ (ω₀² − ω² + i γ ω), and the bottom has not changed.", `So X becomes ${i} X: as long as before, and turned by the same quarter.`],
      sense: "Everything has only been shifted in time, as if you had started your watch at another moment.",
      because: `Shift the clock by a quarter of a cycle. Then the new push looks exactly like the old one, and so must the swing.`,
    };
  },
] });

const trick: Idea["make"] = (r, level): Made | null => {
  if (level === 1) {
    const [what, rhythms, sizes] = r.pick([["a child's swing", [2, 2.2, 2.5, 3], [300, 400, 500, 800]], ["a block on a spring", [3, 4, 5, 6, 8, 10], [10, 20, 30, 50]], ["a flagpole", [4, 5, 6, 8], [5, 10, 20]], ["a loudspeaker cone", [200, 300, 400, 600], [0.5, 1, 2]], ["a floating buoy", [2, 3, 4], [100, 200, 300]]] as const);
    const w = r.pick<number>(rhythms), A = r.pick<number>(sizes), speed = r.chance(0.5), value = speed ? w * A : w * w * A;
    const unit = speed ? "mm/s" : "mm/s²";
    return either(r, {
      question: `The arrow X behind ${what} is ${num(A)} mm long and turns at ω = ${num(w)} radians per second. How long is the arrow of its ${speed ? "velocity" : "acceleration"}?`,
      right: { value, why: speed ? `The velocity is i ω X. The i only turns it, so it is ${num(w)} × ${num(A)} = ${num(value)} long.` : `The acceleration is i ω times i ω times X. Its length is ${num(w)} × ${num(w)} × ${num(A)} = ${num(value)}.` },
      wrong: [
        { value: speed ? w * w * A : w * A, why: speed ? "That is the acceleration. For the velocity ω comes in only once." : "That is the velocity. For the acceleration take the rate of change once more.", mistake: "not-asked", work: [speed ? `${num(w)}² × ${num(A)} = ${num(w * w * A)}` : `${num(w)} × ${num(A)} = ${num(w * A)}`] },
        { value: speed ? A / w : A / (w * w), why: "You divided. A motion that goes to and fro faster has a higher speed, so multiply.", mistake: "wrong-way", work: [speed ? `${num(A)} ÷ ${num(w)} = ${num(A / w)}` : `${num(A)} ÷ ${num(w * w)} = ${num(A / (w * w))}`] },
        { value: A, why: `That is the arrow of the position. Its rate of change is a new arrow with its own length, and it grows with the rhythm.`, mistake: "not-asked" },
      ],
      typed: { unit, hint: `Taking a rate of change means multiplying by i ω. ${speed ? "What does the i do to the length?" : "For the acceleration you do it twice."}` },
      solution: ["In a tiny time s the arrow is multiplied by 1 + i ω s. So its rate of change is i ω times the arrow.", speed ? `The velocity is i ω X. The i is a quarter turn and the ω makes it ${num(w)} times as long: ${num(w)} × ${num(A)} = ${num(value)} ${unit}.` : `Do it twice for the acceleration: i ω × i ω × X = −ω² X. That is ${num(w * w)} times as long: ${num(w * w)} × ${num(A)} = ${num(value)} ${unit}, pointing against X.`],
      sense: speed ? `This is the highest speed, reached in the middle. A quarter turn separates it from the farthest point.` : "This is the largest acceleration, at the far ends, and it points back to the middle.",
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
      question: `The law of a pushed block reads a + ${num(g)} v + ${own} x = (F/m) cos ωt. You push at ω = ${w} radians per second. By which number is the arrow X multiplied on the left side?`,
      right: { text: right, value: right, why: `The acceleration gives −${w}² = −${w * w}, the drag i × ${num(g)} × ${w} = ${num(up)} i, and the spring ${own}. Without i that is ${own} − ${w * w} = ${num(across)}.` },
      wrong: [
        { text: cx(own + w * w, up), value: cx(own + w * w, up), why: "The acceleration is i ω times i ω, and i² is −1. So its term is taken away from that of the spring.", mistake: "wrong-way", work: [`${own} + ${w * w} = ${own + w * w}`] },
        { text: cx(across, g), value: cx(across, g), why: `The drag goes with the velocity, and that is i ω X. The ω = ${w} is missing.`, mistake: "not-asked", work: [`${num(g)} v gives ${num(g)} i`] },
        { text: cx(w0 - w, up), value: cx(w0 - w, up), why: "The rhythms come in with their squares: the spring gives ω₀², and the acceleration −ω².", mistake: "square-lost", work: [`${w0} − ${w} = ${num(w0 - w)}`] },
      ],
      solution: ["Each rate of change is a multiplication by i ω.", `So a is (i × ${w})² X = −${w * w} X, and ${num(g)} v is ${num(g)} × i × ${w} X = ${num(up)} i X. The spring term is ${own} X.`, `Together: (${own} − ${w * w} + ${num(up)} i) X = (${right}) X.`],
      sense: across > 0 ? "You push slower than its own rhythm, so the number without i is above zero." : "You push faster than its own rhythm, so the number without i is below zero.",
      proof: () => find((t) => Math.cos(w * t)),
    };
  }
  const j = r.pick([0.1, 0.2, 0.5]), all = up - j * w ** 3, right = cx(across, round(all, 6));
  if (across === 0 || all === 0 || w > 10) return null;
  return {
    question: `Some machine obeys the law a + ${g === 1 ? "" : `${num(g)} `}v + ${own} x + ${num(j)} u = push. The u is a new kind of term: how fast the acceleration changes. You push at ω = ${w} radians per second. By which number is the arrow X multiplied on the left side?`,
    right: { text: right, value: right, why: `One more rate of change is one more i ω: (i ω)³ = −i ω³. So the new term is −${num(j)} × ${w}³ i = −${num(j * w ** 3)} i. The rest is ${num(across)} ${next(up)} i.` },
    wrong: [
      { text: cx(across, round(up + j * w ** 3, 6)), value: cx(across, round(up + j * w ** 3, 6)), why: "i × i × i is −i, not i. So this term works against the drag.", mistake: "wrong-way", work: [`${num(up)} + ${num(j * w ** 3)} = ${num(up + j * w ** 3)}`] },
      { text: cx(round(across - j * w ** 3, 6), up), value: cx(round(across - j * w ** 3, 6), up), why: "Three factors i do not give an ordinary number. Only an even number of them does.", mistake: "sides-added", work: [`${num(across)} − ${num(j * w ** 3)} = ${num(across - j * w ** 3)}`] },
      { text: cx(across, round(up - j * w, 6)), value: cx(across, round(up - j * w, 6)), why: "It is the third rate of change, so ω comes in three times.", mistake: "square-lost", work: [`${num(j)} × ${w} = ${num(j * w)}`] },
      { text: "No number. The trick does not work here", value: "none", why: "The term is new, but it doubles when x doubles. So X is only multiplied by one more number.", mistake: "any-force-spoils" },
    ],
    solution: ["A rate of change is a multiplication by i ω, and that holds for each further one too.", `Velocity: i × ${w}. Acceleration: −${w * w}. Its rate of change: −${w * w} × i × ${w} = −${num(w ** 3)} i.`, `Without i: ${own} − ${w * w} = ${num(across)}.`, `With i: ${num(g)} × ${w} − ${num(j)} × ${num(w ** 3)} = ${num(up)} − ${num(j * w ** 3)} = ${num(all)}.`, `Together: ${right}.`],
    sense: "Such a term does exist. It turns up when a shaking charge gives off light. The method does not mind.",
    proof: () => find((t) => Math.cos(w * t), j),
  };
};

const size: Idea["make"] = (r, level): Made | null => {
  if (level === 1) {
    const f = r.pick([0.5, 1, 2, 3, 4, 5, 6]), w0 = r.pick([2, 4, 5, 8, 10, 12, 15, 20]), g = r.pick([0.2, 0.25, 0.4, 0.5, 0.8, 1, 1.5, 2]), slow = r.chance(0.4), value = (slow ? f / (w0 * w0) : f / (g * w0)) * 100, thing = shakenAt(r, w0);
    if (value < 0.4 || value > 60 || g > w0 / 3) return null;
    return either(r, {
      question: `${thing} has its own rhythm at ω₀ = ${w0} radians per second and a drag of γ = ${num(g)} per second. The push is F/m = ${many(f, "newton")} per kilogram. You push ${slow ? "very slowly to and fro" : "exactly in its own rhythm"}. How far does it swing to each side, in centimeters?`,
      right: { value, why: slow ? `For a very slow push only ω₀² is left at the bottom: ${num(f)} ÷ ${w0 * w0} = ${num(value / 100)} m.` : `At ω = ω₀ only the drag is left at the bottom, γ ω₀ = ${num(g * w0)}. And ${num(f)} ÷ ${num(g * w0)} = ${num(value / 100)} m.` },
      wrong: [
        slow ? { value: (f / (g * w0)) * 100, why: "That is the swing at resonance. A very slow push does not have the right rhythm.", mistake: "not-asked", work: [`${num(f)} ÷ (${num(g)} × ${w0}) = ${num(f / (g * w0))} m`] } : { value: (f / (w0 * w0)) * 100, why: "That is how far a slow push would move it. At its own rhythm the spring and the mass cancel, and only the drag holds it back.", mistake: "follows-the-push", work: [`${num(f)} ÷ ${w0 * w0} = ${num(f / (w0 * w0))} m`] },
        { value: (slow ? f / w0 : f / (g * w0 * w0)) * 100, why: slow ? "The rhythm comes in with its square." : "Here ω stands without a square. The drag goes with the speed, so ω comes in once.", mistake: "square-lost", work: [slow ? `${num(f)} ÷ ${w0} = ${num(f / w0)} m` : `${num(f)} ÷ (${num(g)} × ${w0 * w0}) = ${num(f / (g * w0 * w0))} m`] },
        { value: (f / g) * 100, why: slow ? "The drag does not count in a very slow motion, because the speed is nearly zero." : `That is its greatest speed, ${many(f / g, "meter")} per second. A speed is ω₀ times as large as the swing, so divide by ${w0} as well.`, mistake: slow ? "one-side-only" : "not-asked", work: [`${num(f)} ÷ ${num(g)} = ${num(f / g)}, taken for meters`] },
      ],
      typed: { unit: "cm", hint: `The bottom arrow goes ω₀² − ω² across and γ ω up. Which of the two is left ${slow ? "when ω is nearly zero" : "when ω = ω₀"}?` },
      solution: slow ? ["With ω nearly zero, γ ω is nearly zero too, and across there is ω₀² − 0.", `So the swing is (F/m) ÷ ω₀² = ${num(f)} ÷ ${w0 * w0} = ${num(value / 100)} m, or ${num(value)} cm.`] : ["At ω = ω₀ the part across is zero. Up there is γ ω₀.", `So the swing is (F/m) ÷ (γ ω₀) = ${num(f)} ÷ (${num(g)} × ${w0}) = ${num(value / 100)} m, or ${num(value)} cm.`],
      sense: slow ? `At its own rhythm the same push would move it ${num(w0 / g)} times as far.` : `That is ${num(w0 / g)} times as far as with a very slow push.`,
      proof: () => (slow ? leaning(w0 * w0, f) : shaken(w0 * w0, g, f, w0).size) * 100,
    });
  }
  if (level === 2) {
    const b = r.pick(BOTTOMS), A = r.pick([1, 2, 3, 4, 5, 10, 20]), f = round((b.long * A) / 100, 6), w0 = Math.sqrt(b.own), thing = shakenAt(r, w0);
    if (f > 6 || f < 0.2) return null;
    return {
      question: `${thing} has ω₀² = ${b.own} and a drag of γ = ${num(b.drag)} per second. The push is F/m = ${many(f, "newton")} per kilogram, at ω = ${b.w} radians per second. How far does it swing to each side, in centimeters?`,
      right: { value: A, why: `The bottom goes ${num(b.across)} across and ${b.up} up, so it is ${b.long} long. And ${num(f)} ÷ ${b.long} = ${num(A / 100)} m.` },
      wrong: [
        { value: (f / (Math.abs(b.across) + b.up)) * 100, why: "You added the two parts of the bottom. They stand at a right angle.", mistake: "sides-added", work: [`${Math.abs(b.across)} + ${b.up} = ${Math.abs(b.across) + b.up}`, `${num(f)} ÷ ${Math.abs(b.across) + b.up} = ${num(f / (Math.abs(b.across) + b.up))} m`] },
        { value: (f / Math.abs(b.across)) * 100, why: `You left the drag out. It adds ${b.up} at a right angle.`, mistake: "one-side-only", work: [`${num(f)} ÷ ${Math.abs(b.across)} = ${num(f / Math.abs(b.across))} m`] },
        { value: (f / Math.hypot(w0 - b.w, b.up)) * 100, why: "In the part across both rhythms come with their squares.", mistake: "square-lost", work: [`${num(w0, 4)} − ${b.w} = ${num(round(w0, 4) - b.w)}`, `the bottom would be ${num(Math.hypot(w0 - b.w, b.up))}`] },
        { value: b.long, why: "That is the length of the bottom arrow. Divide F/m by it.", mistake: "not-asked", work: [`√(${Math.abs(b.across)}² + ${b.up}²) = ${b.long}`] },
      ],
      typed: { unit: "cm", hint: "The bottom arrow goes ω₀² − ω² across and γ ω up. Find its length, then divide F/m by it." },
      solution: [`Across: ω₀² − ω² = ${b.own} − ${b.w * b.w} = ${num(b.across)}.`, `Up: γ ω = ${num(b.drag)} × ${b.w} = ${b.up}.`, `The length of the bottom: √(${Math.abs(b.across)}² + ${b.up}²) = ${b.long}.`, `${num(f)} ÷ ${b.long} = ${num(A / 100)} m, or ${num(A)} cm.`],
      sense: `At its own rhythm, ω₀ = ${num(w0)}, the same push would give ${num((f / (b.drag * w0)) * 100)} cm.`,
      proof: () => shaken(b.own, b.drag, f, b.w).size * 100,
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [what, m, own, turns, hold] = r.pick([["A washing machine", 70, 9, [480, 660, 720, 800, 900], "rubber feet"], ["An old refrigerator", 60, 18, [900, 960, 1200, 1500], "rubber feet"], ["A large fan on its frame", 90, 8, [360, 420, 600, 720], "springs"], ["A ship's engine", 2000, 7, [300, 360, 480, 600], "rubber blocks"]] as const);
    const n = r.pick(turns), F = r.pick([100, 150, 200, 300]) * (m > 1000 ? 40 : 1), g = r.pick([4, 5, 6, 8]), w0 = round(TURN * own, 3), w = (TURN * n) / 60, a = w0 * w0 - w * w, up = g * w, long = Math.hypot(a, up), value = (F / m / long) * 1000;
    if (value < 0.05) return null;
    return {
      question: `${what} of ${num(m)} kg stands on ${hold}. On them it would swing by itself with ω₀ = ${num(w0)} radians per second, and the drag is γ = ${g} per second. Its motor makes ${num(n)} turns a minute, and each turn pushes it to and fro with F = ${num(F)} N. By how many millimeters does it shake to each side?`,
      right: { value, why: `${num(n)} turns a minute are ω = ${num(w, 4)} radians per second. The bottom goes ${num(a, 4)} across and ${num(up, 4)} up, so it is ${num(long, 4)} long. And ${num(F)} ÷ ${num(m)} ÷ ${num(long, 4)} is ${num(value / 1000)} m.` },
      wrong: [
        { value: (F / m / Math.hypot(w0 * w0 - (n / 60) ** 2, (g * n) / 60)) * 1000, why: `${num(n / 60)} is the number of turns in a second. The formula wants radians per second, so multiply by 2π.`, mistake: "turns-or-radians", work: [`ω = ${num(n)} ÷ 60 = ${num(n / 60)}`] },
        { value: (F / long) * 1000, why: `The push has to be shared among the ${num(m)} kg. The formula has F/m on top.`, mistake: "not-asked", work: [`${num(F)} ÷ ${num(long, 4)} = ${num(F / long)} m`] },
        { value: (F / m / (w0 * w0)) * 1000, why: "That is how far a steady push would move it. The motor pushes in a rhythm.", mistake: "follows-the-push", work: [`${num(F / m, 4)} ÷ ${num(w0 * w0, 4)} = ${num(F / m / (w0 * w0))} m`] },
        { value: (F / m / (Math.abs(a) + up)) * 1000, why: "Across and up stand at a right angle. Square, add, and take the root.", mistake: "sides-added", work: [`${num(Math.abs(a), 4)} + ${num(up, 4)} is about ${num(Math.abs(a) + up, 4)}`] },
      ],
      typed: { unit: "mm", hint: "First turn the turns per minute into radians per second. Then the bottom arrow, and F/m divided by it." },
      solution: [`The rhythm: ${num(n)} ÷ 60 = ${num(n / 60)} turns a second, and times 2π that is ω = ${num(w, 4)} radians per second.`, `Across: ${num(w0)}² − ${num(w, 4)}² is about ${num(a, 4)}. Up: ${g} × ${num(w, 4)} is about ${num(up, 4)}.`, `The bottom is √(${num(Math.abs(a), 4)}² + ${num(up, 4)}²), about ${num(long, 4)} long.`, `F/m = ${num(F)} ÷ ${num(m)} = ${num(F / m, 4)}. Divided by ${num(long, 4)} that is ${num(value / 1000)} m, or ${num(value)} mm.`],
      sense: `Its own rhythm is ${num(own * 60)} turns a minute. ${w > w0 ? "The motor has passed it already, so the machine runs quieter now than on the way up." : "The motor stays below it, so the machine swings farther than a steady push would move it."}`,
      proof: () => shaken(w0 * w0, g, F / m, w).size * 1000,
    };
  }
  if (kind === 1) {
    const [what, unit, T0, T] = r.pick([["The Moon pushes the air every 12.4 hours. The whole atmosphere, left alone, swings once in", "hour", r.pick([10.5, 10.6, 10.7, 10.8, 11]), 12.4], ["The Moon pushes the sea every 12.4 hours. The water in a long bay, left alone, sloshes once in", "hour", r.pick([6, 7, 8, 9, 10, 13.3, 14]), 12.4], ["Waves rock a moored ship once every 9 seconds. By itself it rolls once in", "second", r.pick([5, 6, 7, 11, 12, 14, 15]), 9], ["The soft ground in an earthquake swings once every 2 seconds. A building, left alone, swings once in", "second", r.pick([0.5, 0.8, 1, 1.2, 1.5, 2.5, 3, 4]), 2], ["People step on a footbridge once every 0.5 seconds. By itself it swings once in", "second", r.pick([0.2, 0.3, 0.35, 0.4, 0.6, 0.7]), 0.5]] as const);
    const x = T0 / T, value = 1 / Math.abs(1 - x * x);
    if (value > 12) return null;
    return {
      question: `${what} ${many(T0, unit)}. Leave the drag out. How many times as far does it swing as it would under an equally strong push that is very slow?`,
      right: { value, why: `ω/ω₀ is T₀/T = ${num(x, 4)}. The factor is 1 ÷ (1 − ${num(x, 4)}²), and its size is ${num(value)}.` },
      wrong: [
        { value: 1 / Math.abs(1 - x), why: "The ratio of the rhythms comes in with its square.", mistake: "square-lost", work: [`1 ÷ (1 − ${num(x, 4)}), without the sign: ${num(1 / Math.abs(1 - x))}`] },
        { value: 1 / Math.abs(1 - 1 / (x * x)), why: `The ratio is upside down. The longer the time for one swing, the slower the rhythm. So ω/ω₀ is ${num(T0)} ÷ ${num(T)}.`, mistake: "wrong-way", work: [`${num(T)} ÷ ${num(T0)} = ${num(1 / x, 4)}`, `1 ÷ (1 − ${num(1 / x, 4)}²), without the sign: ${num(1 / Math.abs(1 - 1 / (x * x)))}`] },
        { value: Math.max(x, 1 / x), why: "You compared the two times. The swing does not grow evenly with that. It is the difference at the bottom that decides.", mistake: "not-asked", work: [`${num(Math.max(T, T0))} ÷ ${num(Math.min(T, T0))} = ${num(Math.max(x, 1 / x))}`] },
      ],
      typed: { unit: "times", hint: "Without drag the swing is (F/m) ÷ (ω₀² − ω²), and for a slow push it is (F/m) ÷ ω₀². Divide the two." },
      solution: ["Without drag the swing is (F/m) ÷ (ω₀² − ω²). For a very slow push it is (F/m) ÷ ω₀².", "Divide one by the other: F/m drops out, and what is left is 1 ÷ (1 − (ω/ω₀)²).", `A rhythm is 1 divided by a time, so ω/ω₀ = ${num(T0)} ÷ ${num(T)} = ${num(x, 4)}, and its square is ${num(x * x, 4)}.`, `1 − ${num(x * x, 4)} = ${num(1 - round(x * x, 4))}, and 1 divided by that is ${num(1 / (1 - x * x))}.${x > 1 ? " The minus says that it swings against the push." : ""}`],
      sense: x < 1 ? "The push is slower than its own rhythm, so it goes along with the push, and farther than with a slow one." : x * x > 2 ? "The push is much faster than its own rhythm, so the swing is smaller than with a slow one." : "The push is a little faster than its own rhythm. Near the peak the swing is large on both sides.",
      proof: () => Math.abs(repeating((TURN / T0) ** 2, (TURN / T0) ** 2, TURN / T)),
    };
  }
  const [what, m, w0, F, least] = r.pick([["A footbridge", 100000, 6.28, [1000, 2000, 3000, 4000], [1, 2, 3, 5]], ["The floor of a dance hall", 20000, 15, [2000, 3000, 4000, 6000], [0.5, 1, 2]], ["A radio mast", 8000, 4, [200, 400, 600, 800], [2, 4, 5, 10]], ["The wing of a small airplane", 200, 30, [100, 200, 300], [0.5, 1, 2]]] as const);
  const push = r.pick(F), A = r.pick(least), value = push / (m * w0 * (A / 100));
  if (value > w0 / 2.5 || value < 0.005) return null;
  return {
    question: `${what} moves like a mass of ${num(m)} kg on a spring, with its own rhythm at ω₀ = ${num(w0)} radians per second. At worst it is pushed in just this rhythm, with ${num(push)} N. It must not swing more than ${num(A)} cm to each side. How large must the drag γ be, at least?`,
    right: { value, why: `At resonance the swing is F ÷ (m γ ω₀). Set it to ${num(A / 100)} m and solve for γ: ${num(push)} ÷ (${num(m)} × ${num(w0)} × ${num(A / 100)}) = ${num(value)}.` },
    wrong: [
      { value: value / 100, why: `You put in ${num(A)} as if it were meters. ${num(A)} cm are ${num(A / 100)} m.`, mistake: "lost-prefix", work: [`${num(push)} ÷ (${num(m)} × ${num(w0)} × ${num(A)}) = ${num(value / 100)}`] },
      { value: value / w0, why: "ω₀ has no square here. The drag goes with the speed, so ω₀ comes in once.", mistake: "square-lost", work: [`${num(push)} ÷ (${num(m)} × ${num(w0)}² × ${num(A / 100)}) = ${num(value / w0)}`] },
      { value: value * m, why: `That is m γ, for the drag force is m γ v. Divide it by the mass of ${num(m)} kg.`, mistake: "not-asked", work: [`${num(push)} ÷ (${num(w0)} × ${num(A / 100)}) = ${num(value * m, 4)}`] },
      { value: value * w0, why: "That is γ ω₀, the length of the bottom arrow. Divide it by ω₀, and you have γ.", mistake: "not-asked", work: [`${num(push)} ÷ (${num(m)} × ${num(A / 100)}) = ${num(value * w0)}`] },
    ],
    typed: { unit: "per second", hint: "Which part of the bottom is left at resonance? Then solve for γ." },
    solution: ["At its own rhythm the part across is zero, and only the drag holds the motion back: A = F ÷ (m γ ω₀).", "Solve for the drag: γ = F ÷ (m ω₀ A).", `${num(m)} × ${num(w0)} × ${num(A / 100)} = ${num(m * w0 * (A / 100))}.`, `${num(push)} ÷ ${num(m * w0 * (A / 100))} = ${num(value)} per second.`],
    sense: `Then Q = ω₀/γ is ${num(w0 / value)}, so the swing at resonance is that many times as large as under a steady push. Twice the drag would halve it.`,
    // Another way: in each cycle the drag must eat as much energy as the push puts in.
    proof: () => { const v = (t: number) => (A / 100) * w0 * Math.cos(w0 * t); return area((t) => push * Math.cos(w0 * t) * v(t), 0, TURN / w0) / area((t) => m * v(t) ** 2, 0, TURN / w0); },
  };
};

const delay: Idea["make"] = (r, level): Made | null => {
  if (level === 1) {
    const [what, T] = r.pick([["a child on a swing", r.pick([2.4, 2.6, 2.8, 3, 3.2, 3.6])], ["a tall building", r.pick([4, 5, 6, 7, 8])], ["a footbridge", r.pick([0.8, 0.9, 1, 1.2])], ["a floating buoy", r.pick([2, 3, 4, 5])], ["the water in a harbor", r.pick([200, 300, 480, 600])], ["the water in a bathtub", r.pick([1.6, 1.8, 2, 2.2])]] as const), where = r.pick(["at", "above", "place"] as const);
    if (where === "place") {
      const fast = r.chance(0.3), right = fast ? "At its farthest point on the other side, against the push" : "In the middle, at top speed, going the way of the push";
      return {
        question: fast ? `Something is pushed to and fro many times faster than ${what} would move by itself. A steady state has set in. Where is it at the moment when the push to the right is strongest?`.replace(`than ${what} would move by itself`, "than it would swing by itself") : `You drive ${what} exactly in its own rhythm, and a steady state has set in. Where is it at the moment when the push is strongest?`,
        right: { text: right, value: right, why: fast ? "Far above its own rhythm the motion is half a cycle late. So it is always on the other side." : "At resonance the position is a quarter of a cycle late, and the velocity is a quarter ahead of the position. So the velocity keeps step with the push." },
        wrong: [
          { text: "At its farthest point on the side to which the push points", value: "with", why: "That would be so for a very slow push, which the position follows without a delay.", mistake: "follows-the-push" },
          fast ? { text: "In the middle, at top speed, going the way of the push", value: "middle", why: "That is the case at resonance. Here the push is much faster.", mistake: "not-asked" } : { text: "In the middle, going against the push", value: "against", why: "Then the push would slow it down in every cycle, and no large swing could last.", mistake: "wrong-way" },
          ...(fast ? [] : [{ text: "At its farthest point on the other side", value: "other", why: "That is half a cycle late. It happens when you push much faster than its own rhythm.", mistake: "not-asked" }]),
        ],
        solution: fast ? ["The bottom arrow is ω₀² − ω² across, and with a large ω that is far below zero.", "So it points to the left, and the delay is nearly half a cycle, 180°.", "Half a cycle after the push to the right was strongest, the thing is farthest to the right. So right now it is farthest to the left."] : ["At ω = ω₀ the bottom arrow points straight up. So the position runs 90° behind the push, a quarter of a cycle.", "It will be at the far end a quarter of a cycle from now. So now it is in the middle, on its way there.", "In the middle it is fastest, and it moves the way you push."],
        sense: fast ? "The mass is too slow to follow. When it has at last come over to the right, the push has turned around." : "The push goes along with the motion all the time. So it puts in energy all the time, and that is what makes a resonance strong.",
        proof: () => { const late = fast ? shaken(1, 0.2, 1, 12).late : shaken(1, 0.2, 1, 1).late, x = Math.cos(-late), v = -Math.sin(-late); return Math.abs(x) > 0.9 ? (x < 0 ? "At its farthest point on the other side, against the push" : "with") : v > 0 ? "In the middle, at top speed, going the way of the push" : "against"; },
      };
    }
    const unit = "s", pushT = where === "at" ? T : round(T / 10, 3), value = where === "at" ? T / 4 : pushT / 2;
    return either(r, {
      question: where === "at" ? `By itself ${what} swings to and fro once in ${num(T)} s. It is pushed in just this rhythm. How many seconds after the push is strongest is it farthest out in that direction?` : `By itself ${what} swings to and fro once in ${num(T)} s. Now it is shaken ten times as fast, once in ${num(pushT)} s. About how many seconds after the push is strongest is it farthest out in that direction?`,
      right: { value, why: where === "at" ? `At resonance the swing runs a quarter of a cycle behind: ${num(T)} ÷ 4 = ${num(value)} s.` : `Far above its own rhythm the motion is half a cycle late, and the cycle is that of the push: ${num(pushT)} ÷ 2 = ${num(value)} s.` },
      wrong: [
        { value: where === "at" ? T / 2 : pushT / 4, why: where === "at" ? "Half a cycle late: that happens far above resonance." : "A quarter of a cycle late: that is the case at resonance.", mistake: "not-asked", work: [where === "at" ? `${num(T)} ÷ 2 = ${num(T / 2)}` : `${num(pushT)} ÷ 4 = ${num(pushT / 4)}`] },
        { value: 0, why: "Only a very slow push is followed at once. Here the mass needs time.", mistake: "follows-the-push" },
        { value: where === "at" ? T : T / 2, why: where === "at" ? "After a full cycle everything is as it was. The delay is only a part of the cycle." : "It moves in the rhythm of the push and not in its own. So half of the short time counts.", mistake: where === "at" ? "not-asked" : "wrong-stand-in", work: [where === "at" ? `one cycle, ${num(T)} s` : `${num(T)} ÷ 2 = ${num(T / 2)}`] },
      ],
      typed: { unit, hint: where === "at" ? "At resonance the delay is 90°. A full cycle is 360°." : "Far above resonance the delay is nearly 180°. Whose cycle is it, that of the push or its own?" },
      solution: where === "at" ? ["At its own rhythm the bottom arrow points straight up. The delay is 90°, and a full cycle is 360°.", `A quarter of ${num(T)} s is ${num(value)} s.`] : ["Far above its own rhythm the bottom arrow points to the left. The delay is nearly 180°, half a cycle.", `In the end everything goes in the rhythm of the push, once in ${num(pushT)} s. Half of that is ${num(value)} s.`],
      sense: where === "at" ? "At the moment of the strongest push it is just passing the middle." : "At the moment of the strongest push it is farthest out on the other side.",
      proof: () => { const w0 = TURN / T, w = TURN / pushT; return shaken(w0 * w0, 0.05 * w0, 1, w).late / w; },
    });
  }
  const b = r.pick(BOTTOMS), late = Math.atan2(b.up, b.across) / rad, plain = Math.atan(b.up / b.across) / rad;
  if (level === 2) return either(r, {
    question: `${shakenAt(r, Math.sqrt(b.own))} has ω₀² = ${b.own} and a drag of γ = ${num(b.drag)} per second. You push at ω = ${b.w} radians per second. By how many degrees does the swing run behind the push?`,
    right: { value: late, why: `The bottom arrow goes ${num(b.across)} across and ${b.up} up. ${b.across > 0 ? `The tangent of its angle is ${b.up}/${b.across}` : "It points up and to the left"}, so the angle is ${num(late)}°.` },
    wrong: [
      ...(b.across < 0 ? [{ value: plain, why: "The calculator sees only the ratio, which is below zero. The arrow points up and to the left, so add 180°.", mistake: "calculator-angle", work: [`${b.up} ÷ (${num(b.across)}) = ${num(b.up / b.across)}, which the calculator turns into ${num(plain)}°`] }, { value: -plain, why: "You dropped the minus. But ω is above ω₀, so the delay is more than 90°.", mistake: "calculator-angle", work: [`${b.up} ÷ ${-b.across} belongs to ${num(-plain)}°`] }] : []),
      { value: Math.atan2(b.across, b.up) / rad, why: "The fraction is upside down. The drag part goes up, so it stands on top in the tangent.", mistake: "wrong-way", work: [`${num(b.across)} ÷ ${b.up} belongs to ${num(Math.atan2(b.across, b.up) / rad)}°`] },
      { value: 90, why: "90° belongs to resonance alone, where the part across is zero.", mistake: "one-side-only", work: ["only the drag counted"] },
      ...(b.across > 0 ? [{ value: 180 - late, why: "That would be the delay on the other side of the resonance. Here you push slower than its own rhythm.", mistake: "wrong-way", work: [`180 − ${num(late)} = ${num(180 - late)}`] }] : []),
    ],
    typed: { unit: "°", hint: "Sketch the bottom arrow: ω₀² − ω² across and γ ω up. The delay is its angle, measured from the right." },
    solution: [`Across: ${b.own} − ${b.w * b.w} = ${num(b.across)}. Up: ${num(b.drag)} × ${b.w} = ${b.up}.`, b.across > 0 ? "The arrow points up and to the right, so the delay is less than 90°." : "The arrow points up and to the left, so the delay is more than 90°.", `${b.up} ÷ ${Math.abs(b.across)} = ${num(b.up / Math.abs(b.across))} is the tangent of ${num(Math.atan2(b.up, Math.abs(b.across)) / rad)}°.${b.across > 0 ? "" : ` Measured from the right that is 180 − ${num(Math.atan2(b.up, -b.across) / rad)} = ${num(late)}°.`}`, `X has this arrow at the bottom, so it is turned back by ${num(late)}°.`],
    sense: b.across > 0 ? "You push slower than its own rhythm, so the delay has to lie between 0° and 90°." : "You push faster than its own rhythm, so the delay has to lie between 90° and 180°.",
    proof: () => shaken(b.own, b.drag, 1, b.w).late / rad,
  });
  const A = r.pick([10, 20, 50, 100]), time = r.chance(0.45), f = (b.long * A) / 1000, value = time ? (late * rad) / b.w : (A * b.across) / b.long;
  if (!time && Math.abs(b.across) < 0.33 * b.long) return null;
  return either(r, {
    question: time ? `A machine part has ω₀² = ${b.own} and a drag of γ = ${num(b.drag)} per second. It is shaken at ω = ${b.w} radians per second. How many seconds after each strongest push does it reach its farthest point in that direction?` : `A machine part has ω₀² = ${b.own} and a drag of γ = ${num(b.drag)} per second. It is shaken at ω = ${b.w} radians per second, with F/m = ${many(f, "newton")} per kilogram, and swings ${A} mm to each side. Where is it at the moment when the push to the right is strongest? Give millimeters, with a minus for the left.`,
    right: { value, why: time ? `The delay is ${num(late, 4)}°, or ${num(late * rad, 4)} radians. At ${b.w} radians per second that takes ${num(value)} s.` : `The swing runs ${num(late)}° behind the push. So at that moment it is at ${A} × cos ${num(late)}° = ${num(value)} mm.` },
    wrong: time ? [
      { value: late / b.w, why: `ω counts radians per second. So the delay has to be in radians as well: ${num(late * rad)}.`, mistake: "turns-or-radians", work: [`${num(late, 4)} ÷ ${b.w} = ${num(late / b.w)}`] },
      { value: TURN / b.w / 4, why: "A quarter of a cycle is right only at resonance.", mistake: "one-side-only", work: [`6.283 ÷ ${b.w} ÷ 4 = ${num(TURN / b.w / 4)}`] },
      { value: late * rad, why: "That is the angle in radians. Divide it by ω to get the time.", mistake: "not-asked", work: [`${num(late)}° = ${num(late * rad)} radians`] },
      { value: (late * rad) / Math.sqrt(b.own), why: "The motion goes in the rhythm of the push, not in its own. So divide by ω.", mistake: "wrong-stand-in", work: [`${num(late * rad, 4)} ÷ ${num(Math.sqrt(b.own), 4)} = ${num((late * rad) / Math.sqrt(b.own))}`] },
    ] : [
      { value: A, why: "It would be there if it followed the push at once. But it is late.", mistake: "follows-the-push", work: ["strongest push, farthest point"] },
      { value: -value, why: b.across > 0 ? "The delay is less than 90°, so it is still on the side to which you push." : "The delay is more than 90°, so it is on the other side.", mistake: "calculator-angle", work: [`${A} × ${Math.abs(b.across)}/${b.long}, with the other sign`] },
      { value: (A * b.up) / b.long, why: "You took the part up. The position is the part across.", mistake: "wrong-way", work: [`${A} × ${b.up}/${b.long} = ${num((A * b.up) / b.long)}`] },
    ],
    typed: { unit: time ? "s" : "mm", hint: time ? "Find the angle of the bottom arrow, in radians. At ω radians per second, how long does it take to turn that far?" : "At that moment the arrow of the push points to the right. Where does the arrow of the swing point, and how far does it reach across?" },
    solution: [`The bottom arrow: ${b.own} − ${b.w * b.w} = ${num(b.across)} across, and ${num(b.drag)} × ${b.w} = ${b.up} up. It is ${b.long} long.`, `Its angle, the delay, is ${num(late)}°.`, ...(time ? [`In radians that is ${num(late, 4)} × π ÷ 180 = ${num(late * rad, 4)}.`, `The arrows turn ${b.w} radians in each second. So it takes ${num(late * rad, 4)} ÷ ${b.w} = ${num(value)} s.`] : ["When the push is strongest to the right, its arrow points to the right. The arrow of the swing is turned back by the delay.", `Its part across is ${A} × ${b.across < 0 ? `(${num(b.across)}/${b.long})` : `${b.across}/${b.long}`} = ${num(value)} mm.`])],
    sense: time ? `A full cycle takes ${num(TURN / b.w)} s, and the delay is ${num(late / 360, 2)} of it.` : b.across > 0 ? "Slower than its own rhythm: it is on the side of the push, though not at the end." : "Faster than its own rhythm: it is on the other side.",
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
      question: ratio ? `${thing} has a drag γ that is ${num(share)} of its own rhythm ω₀. How many times as far does it swing at resonance as under a very slow push of the same strength?` : `A very slow push moves ${thing.replace(/^A/, "a")} ${num(s)} mm to each side. Its drag γ is ${num(share)} of its own rhythm ω₀. How far does the same push move it at resonance?`,
      right: { value, why: ratio ? `The ratio is Q = ω₀/γ = 1 ÷ ${num(share)} = ${num(value)}.` : `Q = ω₀/γ = 1 ÷ ${num(share)} = ${num(1 / share)}, and ${num(1 / share)} × ${num(s)} = ${num(value)} mm.` },
      wrong: [
        { value: ratio ? share : s * share, why: "That is γ/ω₀, upside down. A small drag must give a large swing.", mistake: "wrong-way", work: [ratio ? `γ/ω₀ = ${num(share)}` : `${num(s)} × ${num(share)} = ${num(s * share)}`] },
        ratio ? { value: 1 / (share * share), why: "The square belongs to the energy. The swing itself is Q times as large.", mistake: "size-or-energy", work: [`1 ÷ ${num(share)}² = ${num(1 / (share * share))}`] } : { value: s, why: "The same push does far more when it comes in the right rhythm.", mistake: "follows-the-push" },
        ratio ? { value: 1 / Math.sqrt(share), why: "There is no root in it. Both ω₀² and γ ω₀ contain ω₀, and one ω₀ cancels.", mistake: "square-lost", work: [`1 ÷ √${num(share)} = ${num(1 / Math.sqrt(share))}`] } : { value: 1 / share, why: `That is Q, how many times as far. Multiply it by the ${num(s)} mm.`, mistake: "not-asked", work: [`1 ÷ ${num(share)} = ${num(1 / share)}`] },
        { value: (ratio ? 1 : s) / (share / 2), why: "The half belongs to the way from the peak to one side. The height goes with the full γ.", mistake: "half-the-width", work: [`${num(ratio ? 1 : s)} ÷ ${num(share / 2)} = ${num((ratio ? 1 : s) / (share / 2))}`] },
      ],
      typed: { unit: ratio ? "times" : "mm", hint: "At resonance the bottom is γ ω₀, for a slow push it is ω₀². Divide one by the other." },
      solution: ["Slow push: the swing is (F/m) ÷ ω₀². At resonance: (F/m) ÷ (γ ω₀).", `The second one is ω₀² ÷ (γ ω₀) = ω₀/γ times as large. This number is Q, here 1 ÷ ${num(share)} = ${num(1 / share)}.`, ...(ratio ? [] : [`${num(1 / share)} × ${num(s)} mm = ${num(value)} mm.`])],
      sense: "The less drag there is, the longer the small pushes can add up. So Q must be large when γ is small.",
      proof: () => { const top = shaken(1, share, 1, 1).size, slow = leaning(1, 1); return (ratio ? 1 : s) * (top / slow); },
    };
  }
  const kind = r.chance(0.55), [thing, tones, offs, sharp] = r.pick(level === 3 ? RINGS.slice(0, 4) : RINGS), f = r.pick<number>(tones), d = r.pick<number>(offs), q = r.pick<number>(sharp);
  if (level === 2) {
    const back = r.chance(0.4), Q = f / (2 * d);
    if (back) {
      const half = f / q / 2;
      return either(r, {
        question: `${thing} rings at ${num(f)} Hz and has Q = ${num(q)}. By how many hertz may you be off, above or below, before its energy of vibration falls to half of the peak?`,
        right: { value: half, why: `The full width is ${num(f)} ÷ ${num(q)} = ${num(f / q)} Hz. To each side that is ${num(half)} Hz.` },
        wrong: [
          { value: f / q, why: "That is the whole width, from side to side. You may be off by half of it in either direction.", mistake: "half-the-width", work: [`${num(f)} ÷ ${num(q)} = ${num(f / q)}`] },
          { value: (2 * f) / q, why: "You doubled. From the peak to one side is only half of the width.", mistake: "wrong-way", work: [`2 × ${num(f)} ÷ ${num(q)} = ${num((2 * f) / q)}`] },
          { value: (half * Math.sqrt(3)), why: "There the swing is down to half, and the energy to a quarter.", mistake: "size-or-energy", work: [`√3 × ${num(half)} = ${num(half * Math.sqrt(3))}`] },
        ],
        typed: { unit: "Hz", hint: "Q is the natural frequency divided by the full width at half of the energy." },
        solution: ["Q = natural frequency ÷ width, where the width goes from side to side at half of the energy.", `So the width is ${num(f)} ÷ ${num(q)} = ${num(f / q)} Hz.`, `The peak is in the middle, so on each side there is half of that: ${num(half)} Hz.`],
        sense: `That is ${num(50 / q, 2)} percent of its frequency. ${q > 150 ? "You have to hit the rhythm very exactly." : "Two neighboring keys of a piano are 6 percent apart, so this is much closer than that."}`,
        proof: () => halfWidth(TURN * f, (TURN * f) / q) / TURN / 2,
      });
    }
    if (Q < 15) return null;
    return either(r, {
      question: `${thing} rings at ${num(f)} Hz. You shake it from outside. When you are ${num(d)} Hz too low or ${num(d)} Hz too high, it takes up half as much energy as at the peak. What is its Q?`,
      right: { value: Q, why: `The full width at half height is ${num(2 * d)} Hz, and ${num(f)} ÷ ${num(2 * d)} = ${num(Q, 4)}.` },
      wrong: [
        { value: f / d, why: `${num(d)} Hz is only the way from the peak to one side. The width goes from side to side.`, mistake: "half-the-width", work: [`${num(f)} ÷ ${num(d)} = ${num(f / d, 4)}`] },
        { value: (2 * d) / f, why: "The fraction is upside down. A sharp peak must have a large Q.", mistake: "wrong-way", work: [`${num(2 * d)} ÷ ${num(f)} = ${num((2 * d) / f)}`] },
        { value: (TURN * f) / (2 * d), why: "You turned one of the two into radians per second and not the other. In a ratio both must have the same unit.", mistake: "turns-or-radians", work: [`6.283 × ${num(f)} ÷ ${num(2 * d)} = ${num((TURN * f) / (2 * d), 4)}`] },
      ],
      typed: { unit: "", hint: "How wide is the peak from one half point to the other?" },
      solution: [`Half of the energy is reached at ${num(d)} Hz below and at ${num(d)} Hz above the peak.`, `So the width at half height is 2 × ${num(d)} = ${num(2 * d)} Hz.`, `Q is the natural frequency divided by this width: ${num(f)} ÷ ${num(2 * d)} = ${num(Q, 4)}.`],
      sense: `The width is ${num(100 / Q, 2)} percent of the frequency. ${Q > 300 ? "That is a very sharp peak, as things that ring long have." : "Such a thing sounds only briefly when you strike it."}`,
      proof: () => { const g = solve((x) => halfWidth(TURN * f, x) - TURN * 2 * d, TURN * d * 0.8, TURN * d * 4); return (TURN * f) / g; },
    });
  }
  const half = f / (2 * q);
  if (kind) {
    const k = r.pick([0.5, 0.75, 1.5, 2, 3, 4]), off = round(half * k, 2), W = round(2 * half, 3), value = 100 / (1 + ((2 * off) / W) ** 2);
    return either(r, {
      question: `${thing} rings at ${num(f)} Hz. The peak of its energy is ${num(W)} Hz wide at half height. You drive it ${num(off)} Hz too high. How many percent of the energy at the peak does it still take up?`,
      right: { value, why: `The energy goes as 1 ÷ (off² + (half the width)²). That gives ${num((W / 2) ** 2, 4)} ÷ (${num(off * off, 4)} + ${num((W / 2) ** 2, 4)}) = ${num(value / 100)}.` },
      wrong: [
        { value: 100 / Math.sqrt(1 + ((2 * off) / W) ** 2), why: "That is how far it swings, compared with the peak. The energy goes with the square of that.", mistake: "size-or-energy", work: [`the root of ${num(value / 100)} is ${num(Math.sqrt(value / 100))}`] },
        { value: 100 / (1 + (off / W) ** 2), why: "In the formula stands half of the width, γ/2, and not all of it.", mistake: "half-the-width", work: [`${num(W * W, 4)} ÷ (${num(off * off, 4)} + ${num(W * W, 4)}) = ${num(1 / (1 + (off / W) ** 2))}`] },
        { value: 100 / (1 + (2 * off) / W), why: "The two parts have to be squared before they are added.", mistake: "square-lost", work: [`${num(W / 2)} ÷ (${num(off)} + ${num(W / 2)}) = ${num(1 / (1 + (2 * off) / W))}`] },
        { value: 100 - value, why: "That is what is missing from the peak. The question is what it still takes up.", mistake: "not-asked", work: [`100 − ${num(value)} = ${num(100 - value)}`] },
      ],
      typed: { unit: "%", hint: "Near the peak the energy is proportional to 1 ÷ ((ω₀ − ω)² + γ²/4). At the peak the first part is zero." },
      solution: ["Near the peak the energy goes as 1 ÷ ((ω₀ − ω)² + (γ/2)²), and γ/2 is half of the width. All in hertz, for a ratio does not care.", `Half of the width: ${num(W / 2)} Hz, squared ${num((W / 2) ** 2, 4)}. How far off: ${num(off)} Hz, squared ${num(off * off, 4)}.`, `At the peak the bottom is ${num((W / 2) ** 2, 4)}, here it is ${num((W / 2) ** 2, 4)} + ${num(off * off, 4)} = ${num((W / 2) ** 2 + off * off, 4)}.`, `The share is ${num((W / 2) ** 2, 4)} ÷ ${num((W / 2) ** 2 + off * off, 4)} = ${num(value / 100)}, or ${num(value)} percent.`],
      sense: `At ${num(W / 2)} Hz off it would be 50 percent. ${off > W / 2 ? "You are farther away, so it has to be less." : "You are closer, so it has to be more."}`,
      // Another way: the full formula for the swing, squared, without the short cut for places near the peak. A little above and a little below it the two differ in opposite directions.
      proof: () => { const [w0, g] = [TURN * f, TURN * W], e = (x: number) => 1 / ((w0 * w0 - x * x) ** 2 + g * g * x * x); return (50 * (e(w0 + TURN * off) + e(w0 - TURN * off))) / e(w0); },
    });
  }
  // The size of the swing was measured, not the energy: at half the size the energy is a quarter.
  const at = round(half * Math.sqrt(3), 3), value = (Math.sqrt(3) * f) / (2 * at);
  return either(r, {
    question: `${thing} rings at ${num(f)} Hz. With a microscope you measure how far it swings. ${num(at)} Hz above the peak and ${num(at)} Hz below it, the swing is half as large as at the peak. What is its Q? Mind that Q is defined by the energy.`,
    right: { value, why: `At half the swing the energy is a quarter. That lies √3 times as far out as half the energy, so the true width is 2 × ${num(at)} ÷ √3 = ${num((2 * at) / Math.sqrt(3))} Hz, and Q = ${num(value)}.` },
    wrong: [
      { value: f / (2 * at), why: "You used the width at half the swing. For Q you need the width at half the energy, which is smaller.", mistake: "size-or-energy", work: [`${num(f)} ÷ (2 × ${num(at)}) = ${num(f / (2 * at))}`] },
      { value: (Math.sqrt(3) * f) / at, why: "The √3 is right. But the width goes from side to side, so there is a factor of 2 below the line.", mistake: "half-the-width", work: [`√3 × ${num(f)} ÷ ${num(at)} = ${num((Math.sqrt(3) * f) / at)}`] },
      { value: f / (2 * at * Math.sqrt(3)), why: "You went the wrong way with the √3. Half the energy is reached closer to the peak than half the swing.", mistake: "wrong-way", work: [`${num(f)} ÷ (√3 × ${num(2 * at)}) = ${num(f / (2 * at * Math.sqrt(3)))}`] },
    ],
    typed: { unit: "", hint: "Half the swing means a quarter of the energy. For 1 ÷ (off² + (γ/2)²) to fall to a quarter, how large must off be, compared with γ/2?" },
    solution: ["The energy goes with the square of the swing. Half the swing is a quarter of the energy.", "The energy goes as 1 ÷ (off² + (γ/2)²). For a quarter the bottom must be four times (γ/2)², so off² = 3 (γ/2)².", `So ${num(at)} Hz = √3 × γ/2, and the width γ is 2 × ${num(at)} ÷ √3 = ${num((2 * at) / Math.sqrt(3))} Hz.`, `Q = ${num(f)} ÷ ${num((2 * at) / Math.sqrt(3))} = ${num(value)}.`],
    sense: "The curve of the swing is wider than the curve of the energy. Whoever mixes them up makes the peak look duller than it is.",
    proof: () => { const w0 = TURN * f, sizeAt = (w: number, g: number) => 1 / Math.sqrt((w0 * w0 - w * w) ** 2 + g * g * w * w); return w0 / solve((g) => sizeAt(w0 + TURN * at, g) / sizeAt(w0, g) - 0.5, TURN * at * 0.3, TURN * at * 4); },
  });
};

const circuit: Idea["make"] = (r, level): Made | null => {
  if (level === 1) {
    if (r.chance(0.5)) {
      const L = r.pick([0.1, 0.2, 0.4, 0.5, 0.8, 1, 2, 5]), micro = r.pick([2, 5, 8, 10, 20, 25, 50, 80, 125, 200]), LC = L * micro * 1e-6, value = 1 / Math.sqrt(LC);
      return {
        question: `A coil of ${num(L)} henry and a capacitor of ${micro} microfarads are joined in a loop with little resistance. At what ω₀, in radians per second, does the charge swing by itself?`,
        right: { value, why: `L C = ${num(L)} × ${micro} × 10⁻⁶ = ${num(LC)}. Its root is ${num(Math.sqrt(LC), 4)}, and 1 divided by that is ${num(value)}.` },
        wrong: [
          { value: 1 / LC, why: "That is ω₀². The root is still missing.", mistake: "square-lost", work: [`1 ÷ ${br(LC)} = ${num(1 / LC)}`] },
          { value: value / 1000, why: `The capacitor went in as ${micro}, without the 10⁻⁶ of the microfarad.`, mistake: "lost-prefix", work: [`1 ÷ √(${num(L)} × ${micro}) = ${num(value / 1000)}`] },
          { value: value / TURN, why: "That is the frequency in hertz. Radians per second were asked for, and that is 2π times as much.", mistake: "turns-or-radians", work: [`${num(value, 4)} ÷ 6.283 = ${num(value / TURN)}`] },
        ],
        typed: { unit: "radians per second", hint: "ω₀ = 1 ÷ √(L C). A microfarad is 10⁻⁶ farad." },
        solution: ["The coil is the mass and 1/C is the stiffness. So ω₀² = k/m becomes 1 ÷ (L C).", `L C = ${num(L)} × ${micro} × 10⁻⁶ = ${num(LC)}.`, `ω₀ = 1 ÷ √(${num(LC)}) = 1 ÷ ${br(Math.sqrt(LC), 4)} = ${num(value)} radians per second.`],
        sense: `That is ${num(value / TURN, 2)} times to and fro in a second.${value / TURN > 25 && value / TURN < 5000 ? " Through a loudspeaker you could hear it." : ""}`,
        proof: () => { const b = moving({ x: 1 }, (q) => [-q.x / LC, 0], (q) => q.x <= 0, 1e-3 / value); return Math.PI / 2 / b.t; },
      };
    }
    const f = r.pick([600, 720, 810, 900, 990, 1080, 1260, 1440]), n = r.pick([4, 9, 2.25, 1.44, 16]), up = r.chance(0.6), coil = r.chance(0.4), part = coil ? "coil" : "capacitor", root = Math.sqrt(n), value = up ? f / root : f * root;
    return {
      question: `A radio circuit is tuned to ${num(f)} kHz. Its ${part} is exchanged for one that is ${num(n)} times ${up ? "as large" : "smaller"}. To which frequency is it tuned now?`,
      right: { value, why: `The frequency goes as 1 ÷ √(L C). A factor of ${num(n)} under the root counts as ${num(root)}, and a ${up ? "larger" : "smaller"} ${part} makes the rhythm ${up ? "slower" : "faster"}.` },
      wrong: [
        { value: up ? f / n : f * n, why: "The root was left out. L C gives the square of the rhythm.", mistake: "square-lost", work: [`${num(f)} ${up ? "÷" : "×"} ${num(n)} = ${num(up ? f / n : f * n)}`] },
        { value: up ? f * root : f / root, why: coil ? "A coil is like a mass. A larger one makes the rhythm slower." : "A large capacitor is like a soft spring. It makes the rhythm slower.", mistake: "wrong-stand-in", work: [`${num(f)} ${up ? "×" : "÷"} ${num(root)} = ${num(up ? f * root : f / root)}`] },
      ],
      typed: { unit: "kHz", hint: `Which part of a swinging block does the ${part} play? And which power stands in ω₀ = 1 ÷ √(L C)?` },
      solution: [`The natural frequency is 1 ÷ (2π √(L C)). Only the ${part} changes.`, `L C becomes ${num(n)} times ${up ? "as large" : "smaller"}, and its root ${num(root)} times ${up ? "as large" : "smaller"}.`, `L C stands below the line, so the frequency is ${up ? "divided" : "multiplied"} by ${num(root)}: ${num(f)} ${up ? "÷" : "×"} ${num(root)} = ${num(value)} kHz.`],
      sense: coil ? "It is like a heavier or a lighter block on the same spring." : "It is like a softer or a stiffer spring with the same block.",
      proof: () => { const own = (TURN * f) ** 2, bend = up ? own / n : own; const T = moving({ x: 1 }, (q) => [-(up ? bend : own * n) * q.x, 0], (q) => q.x <= 0, 1e-4 / f / Math.max(1, root)).t; return 1 / (4 * T); },
    };
  }
  const micro = r.pick([50, 80, 100, 150, 200, 250, 300]);
  if (level === 2) {
    const pico = r.pick([50, 60, 80, 100, 120, 150, 200, 250, 300, 400]), LC = micro * pico * 1e-18, value = 1 / (TURN * Math.sqrt(LC)) / 1000;
    if (value < 535 || value > 2500) return null;
    return {
      question: `A radio has a coil of ${micro} microhenries, and its capacitor is turned to ${pico} picofarads. To which frequency is it tuned, in kHz?`,
      right: { value, why: `L C = ${micro} × ${pico} × 10⁻¹⁸, its root is ${num(Math.sqrt(LC), 4)}, and 1 ÷ (2π × ${num(Math.sqrt(LC), 4)}) = ${num(value * 1000, 4)} Hz.` },
      wrong: [
        { value: value * TURN, why: "That is ω₀ in thousands of radians per second. Divide by 2π to get the frequency.", mistake: "turns-or-radians", work: [`1 ÷ ${br(Math.sqrt(LC), 4)} = ${num(value * 1000 * TURN, 4)}`] },
        { value: value * 1000, why: "That is the frequency in hertz. The question asks for kilohertz.", mistake: "lost-prefix", work: [`${num(value * 1000, 4)} Hz`] },
        { value: value / Math.sqrt(1000), why: "A pico is 10⁻¹², not 10⁻⁹. Under the root this makes a factor of 31.6.", mistake: "lost-prefix", work: [`${micro} × 10⁻⁶ × ${pico} × 10⁻⁹`] },
      ],
      typed: { unit: "kHz", hint: "Write micro as 10⁻⁶ and pico as 10⁻¹². Then 1 ÷ (2π √(L C)), and divide by 1,000." },
      solution: [`L C = ${micro} × 10⁻⁶ × ${pico} × 10⁻¹² = ${num(LC)}.`, `The root of it is ${num(Math.sqrt(LC), 4)}.`, `1 ÷ ${br(Math.sqrt(LC), 4)} = ${num(value * 1000 * TURN, 4)} radians per second.`, `Divided by 2π that is ${num(value * 1000, 4)} vibrations a second, or ${num(value, 4)} kHz.`],
      sense: value < 1700 ? "The old band for AM radio goes from about 530 to 1,700 kHz, so there may be a station." : "That is above the AM band, on the way to the short waves.",
      proof: () => solve((k) => TURN * k * 1000 * micro * 1e-6 - 1 / (TURN * k * 1000 * pico * 1e-12), 100, 10000),
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const f = r.pick([540, 600, 720, 800, 909, 1000, 1125, 1200, 1350, 1500]), w = TURN * f * 1000, value = 1e12 / (w * w * micro * 1e-6);
    if (value < 25 || value > 600) return null;
    return {
      question: `You want to hear a station at ${num(f)} kHz. The coil of your radio has ${micro} microhenries. To how many picofarads must you turn the capacitor?`,
      right: { value, why: `ω₀² = 1 ÷ (L C), so C = 1 ÷ (ω₀² L). With ω₀ = 2π × ${num(f * 1000)} = ${num(w, 4)} that is ${num(value * 1e-12)} farad.` },
      wrong: [
        { value: value * TURN * TURN, why: "You put the frequency in hertz into a formula that wants radians per second. The factor 2π comes in with its square.", mistake: "turns-or-radians", work: [`1 ÷ (${br(f * 1000)}² × ${num(micro * 1e-6)}) = ${num(value * TURN * TURN * 1e-12)} farad`] },
        { value: value / 1000, why: "A micro is 10⁻⁶. You used 10⁻³, which is a milli.", mistake: "lost-prefix", work: [`1 ÷ (${num(w * w, 4)} × ${num(micro * 1e-3)}) = ${num(value * 1e-15)} farad`] },
        { value: 1e12 / (w * micro), why: "The square of ω₀ is missing.", mistake: "square-lost", work: [`1 ÷ (${num(w, 4)} × ${num(micro * 1e-6)}) = ${num(1 / (w * micro * 1e-6))} farad`] },
      ],
      typed: { unit: "pF", hint: "Solve ω₀² = 1 ÷ (L C) for C. Turn kilohertz into radians per second first." },
      solution: [`The station gives the rhythm: ω₀ = 2π × ${num(f * 1000)} = ${num(w, 4)} radians per second.`, "From ω₀² = 1 ÷ (L C) comes C = 1 ÷ (ω₀² L).", `ω₀² = ${num(w * w, 4)}, and times ${num(micro * 1e-6)} henry that is ${num(w * w * micro * 1e-6, 4)}.`, `C = 1 ÷ ${br(w * w * micro * 1e-6, 4)} = ${num(value * 1e-12)} farad, or ${num(value)} pF.`],
      sense: "The turning capacitors in old radios go from about 40 to 500 pF, so it fits.",
      proof: () => solve((c) => 1 / (TURN * Math.sqrt(micro * 1e-6 * c * 1e-12)) / 1000 - f, 1, 5000),
    };
  }
  if (kind === 1) {
    const [p, q, h] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17], [12, 5, 13], [12, 9, 15]] as const), k = r.pick([2, 5, 10, 20]), R = p * k, X = q * k, up = r.chance(0.5), low = r.pick([10, 20, 30, 50, 80, 100]), [coil, cap] = up ? [low + X, low] : [low, low + X], amp = r.pick([0.1, 0.2, 0.5, 1, 2]), V = round(h * k * amp, 4);
    if (V > 240) return null;
    return {
      question: `A resistor of ${R} Ω, a coil and a capacitor lie in one loop. At the frequency of the source the coil has ω L = ${coil} Ω and the capacitor 1/(ω C) = ${cap} Ω. The voltage arrow is ${num(V)} V long. How long is the arrow of the current?`,
      right: { value: amp, why: `Coil and capacitor point opposite ways, so ${X} Ω is left of them, pointing ${up ? "up" : "down"}. With ${R} Ω at a right angle Z is ${h * k} Ω long, and ${num(V)} ÷ ${h * k} = ${num(amp)} A.` },
      wrong: [
        { value: V / (R + coil + cap), why: "The three do not lie along one line. The resistor points across, the coil up and the capacitor down.", mistake: "sides-added", work: [`${R} + ${coil} + ${cap} = ${R + coil + cap}`, `${num(V)} ÷ ${R + coil + cap} = ${num(V / (R + coil + cap))}`] },
        { value: V / Math.hypot(R, coil + cap), why: "1/i is −i. So the part of the capacitor points down, against that of the coil.", mistake: "wrong-way", work: [`up: ${coil} + ${cap} = ${coil + cap}`, `Z would be ${num(Math.hypot(R, coil + cap))} Ω long`] },
        { value: V / R, why: "That is the current at resonance, where coil and capacitor cancel. Here they do not.", mistake: "one-side-only", work: [`${num(V)} ÷ ${R} = ${num(V / R)}`] },
      ],
      typed: { unit: "A", hint: "Z = R + i ω L + 1/(i ω C). Which way does each of the three point?" },
      solution: ["In a row the impedances add as arrows. R points to the right, i ω L up, and 1/(i ω C) = −i/(ω C) down.", `Up and down: ${coil} − ${cap} = ${num(coil - cap)} Ω. Across: ${R} Ω.`, `The length of Z is √(${R}² + ${X}²) = ${h * k} Ω.`, `I = V ÷ Z, so the lengths divide: ${num(V)} ÷ ${h * k} = ${num(amp)} A.`],
      sense: `At resonance the same voltage would drive ${num(V / R)} A. ${up ? "Here the frequency is above resonance, because the coil wins." : "Here the frequency is below resonance, because the capacitor wins."}`,
      proof: () => { let most = 0; for (let j = 0; j < 7200; j++) { const t = (j / 7200) * TURN; most = Math.max(most, R * Math.cos(t) - coil * Math.sin(t) + cap * Math.sin(t)); } return V / most; },
    };
  }
  const R = r.pick([5, 8, 10, 15, 20, 25, 40]), f = r.pick([600, 800, 1000, 1200, 1500]), L = micro * 1e-6, width = R / (TURN * L) / 1000, askQ = r.chance(0.5), value = askQ ? f / width : width;
  if (f / width < 12) return null;
  return {
    question: askQ ? `A radio circuit with a coil of ${micro} microhenries and a resistance of ${R} Ω is tuned to ${num(f)} kHz. What is its Q?` : `A radio circuit with a coil of ${micro} microhenries and a resistance of ${R} Ω is tuned to ${num(f)} kHz. How wide is its peak in kHz, measured where the power is half?`,
    right: { value, why: `γ = R/L = ${num(R / L, 4)} per second. ${askQ ? `ω₀ = 2π × ${num(f * 1000)} = ${num(TURN * f * 1000, 4)}, and the ratio is ${num(value)}.` : `In hertz the width is that divided by 2π: ${num(width * 1000, 4)} Hz.`}` },
    wrong: [
      { value: askQ ? value / TURN : value * TURN, why: `γ = R/L is in radians per second${askQ ? ", so the frequency has to be as well" : ". For hertz divide by 2π"}.`, mistake: "turns-or-radians", work: [askQ ? `${num(f * 1000)} ÷ ${num(R / L, 4)} = ${num(value / TURN)}` : `${num(R)} ÷ ${br(L)} = ${num(R / L, 4)}`] },
      { value: askQ ? value * 2 : value / 2, why: "γ is the full width, from side to side.", mistake: "half-the-width", work: [askQ ? "half of the width was used" : `${num(value)} ÷ 2 = ${num(value / 2)}`] },
      ...(askQ ? [{ value: 1 / value, why: "Upside down. A small resistance must give a sharp peak and a large Q.", mistake: "wrong-way", work: [`γ/ω₀ = ${num(1 / value)}`] }] : [{ value: f / R, why: "The resistance alone does not set the width. It is the drag, and the coil is the mass: γ = R/L.", mistake: "wrong-stand-in", work: [`${num(f)} ÷ ${R} = ${num(f / R)}`] }]),
    ],
    typed: { unit: askQ ? "" : "kHz", hint: "Lay the circuit beside the block: m γ is R, and m is L. What is γ?" },
    solution: ["The coil stands for the mass and the resistance for m γ. So γ = R/L.", `γ = ${R} ÷ ${br(L)} = ${num(R / L, 4)} per second. That is the width in radians per second.`, askQ ? `The tuning in the same unit: ω₀ = 2π × ${num(f * 1000)} = ${num(TURN * f * 1000, 4)}.` : `In hertz: ${num(R / L, 4)} ÷ 6.283 = ${num(width * 1000, 4)}, or ${num(width)} kHz.`, askQ ? `Q = ω₀/γ = ${num(TURN * f * 1000, 4)} ÷ ${num(R / L, 4)} = ${num(value)}.` : "The tuning does not come into it. Coil and resistance alone set the width."],
    sense: `Stations lie 9 or 10 kHz apart. ${width < 10 ? "The peak is narrow enough to keep the neighbors out." : "With such a wide peak you hear the neighbors as well."}`,
    proof: () => {
      const C = 1 / ((TURN * f * 1000) ** 2 * L), power = (k: number) => 1 / (R * R + (TURN * k * 1000 * L - 1 / (TURN * k * 1000 * C)) ** 2), half = power(f) / 2;
      const wide = solve((k) => power(k) - half, f, f * 1.5) - solve((k) => power(k) - half, f * 0.5, f);
      return askQ ? f / wide : wide;
    },
  };
};

const PARTICLES = [["The Delta, made of a pion and a proton,", 117, 1232], ["A Sigma that was found when kaons hit protons", 36, 1385], ["A Lambda that shows up when kaons hit protons", 15.6, 1520], ["The rho", 149, 775], ["The omega", 8.7, 783], ["The phi", 4.25, 1019], ["The Z", 2495, 91190], ["A short-lived K particle", 50, 892]] as const;
const peaks: Idea["make"] = (r, level): Made | null => {
  if (level === 1) {
    if (r.chance(0.5)) {
      const k = r.pick([2, 3, 4, 5, 8, 10]), first = r.chance(0.5), [one, two] = first ? ["first", "second"] : ["second", "first"];
      const [what, unit, narrow] = r.pick([["Two glasses ring at the same pitch. The peak of the energy is", "Hz", [0.5, 1, 1.5, 2]], ["Two new particles are found as peaks. The peak is", "MeV", [1, 2, 4, 9, 15, 30]], ["Two radio circuits are tuned to the same station. The peak is", "kHz", [1, 2, 3, 5]], ["Two atoms swallow light at nearly the same color. The peak is", "MHz", [2, 5, 6, 10]], ["Two bells hang side by side. The peak of the energy is", "Hz", [0.05, 0.1, 0.2]]] as const), a = r.pick<number>(narrow), b = round(a * k, 4), [w1, w2] = first ? [a, b] : [b, a];
      const lives = (w: string, n: number) => `The ${w} one, ${num(n)} times as long`;
      return {
        question: `${what} ${num(w1)} ${unit} wide for the first one and ${num(w2)} ${unit} wide for the second one. ${unit === "MeV" ? "Which of the two lives longer?" : "Once excited, which one keeps its energy longer?"}`,
        right: { text: lives(one, k), value: lives(one, k), why: `The width is γ, and the energy fades as e^(−γ t). ${num(k)} times the width means ${num(k)} times as fast.` },
        wrong: [
          { text: lives(two, k), value: lives(two, k), why: "A wide peak does not hold more. Wide means much drag, and much drag eats the energy quickly.", mistake: "width-is-only-shape" },
          { text: "Both equally long", value: "same", why: "The width tells how strong the drag is, and that is what ends a vibration.", mistake: "width-is-only-shape" },
          { text: lives(one, k * k), value: lives(one, k * k), why: `The right one, but not so much longer. Width and fading are the same γ, with no square.`, mistake: "square-lost", work: [`${num(k)}² = ${num(k * k)}`] },
        ],
        solution: ["Near the peak the energy falls to half at γ/2 on either side, so the width is γ.", "Left alone, the vibration loses its energy at the rate γ.", `The ${one} one has only 1/${num(k)} of the γ, so it lives ${num(k)} times as long.`],
        sense: "To know a pitch exactly you have to listen for a long time. A short click has no clear pitch at all.",
        proof: () => { const fades = (w: number) => { let [left, t] = [1, 0]; while (left > 0.5) { left -= left * w * (0.0005 / b); t += 0.0005 / b; } return t; }, [t1, t2] = [fades(w1), fades(w2)]; return lives(t1 > t2 ? "first" : "second", Math.round(Math.max(t1, t2) / Math.min(t1, t2))); },
      };
    }
    const B = r.pick([0.2, 0.3, 0.5, 1, 1.2, 1.5, 3, 7, 9.4, 11.7]), back = r.chance(0.4), f = round(42.6 * B, 3), value = back ? B : f;
    return either(r, {
      question: back ? `In a magnetic field the nucleus of hydrogen has its own rhythm, 42.6 million cycles a second for each tesla. In a magnet you find the resonance at ${num(f)} million cycles a second. How strong is the field?` : `In a magnetic field the nucleus of hydrogen has its own rhythm, 42.6 million cycles a second for each tesla. A scanner in a hospital has a field of ${num(B)} tesla. At how many million cycles a second does the hydrogen in the body answer?`,
      right: { value, why: back ? `${num(f)} ÷ 42.6 = ${num(B)} tesla.` : `42.6 × ${num(B)} = ${num(f)} million cycles a second.` },
      wrong: [
        { value: back ? f * 42.6 : 42.6 / B, why: back ? "You multiplied. Each tesla brings 42.6, so ask how many times 42.6 fits." : "You divided. A stronger field makes the rhythm faster, like a stiffer spring.", mistake: "wrong-way", work: [back ? `${num(f)} × 42.6 = ${num(f * 42.6, 4)}` : `42.6 ÷ ${num(B)} = ${num(42.6 / B)}`] },
        { value: back ? Math.sqrt(f / 42.6) : 42.6 * Math.sqrt(B), why: "There is no root here. The rhythm of a nucleus goes evenly with the field.", mistake: "square-lost", work: [back ? `√(${num(f)} ÷ 42.6) = ${num(Math.sqrt(f / 42.6))}` : `42.6 × √${num(B)} = ${num(42.6 * Math.sqrt(B))}`] },
        { value: back ? f / 42.6 / TURN : 42.6 * B * TURN, why: "Both numbers count full cycles, so 2π does not come in.", mistake: "turns-or-radians", work: [back ? `${num(f)} ÷ 42.6 ÷ 6.283 = ${num(f / 42.6 / TURN)}` : `6.283 × 42.6 × ${num(B)} = ${num(42.6 * B * TURN, 4)}`] },
      ],
      typed: { unit: back ? "tesla" : "million a second", hint: "The rhythm is proportional to the field: 42.6 million a second for one tesla." },
      solution: ["The field plays the part of the spring: the stronger it is, the faster the natural rhythm.", back ? `The rhythm is 42.6 × B. So B = ${num(f)} ÷ 42.6 = ${num(B)} tesla.` : `For one tesla it is 42.6 million a second, so for ${num(B)} tesla 42.6 × ${num(B)} = ${num(f)} million a second.`],
      sense: "These are radio waves. They swing far too slowly to break anything in a cell, as X-rays can.",
      proof: () => (back ? solve((b) => area(() => 42.6, 0, b) - f, 0.01, 40) : area(() => 42.6, 0, B)),
    });
  }
  if (level === 2) {
    const [what, f, width] = r.pick([["A tuning fork", 440, r.pick([0.2, 0.25, 0.4, 0.5])], ["A wine glass", 800, r.pick([1, 2, 3, 4])], ["A church bell", 200, r.pick([0.05, 0.1, 0.2])], ["A guitar string", 196, r.pick([0.4, 0.5, 0.8, 1])], ["The quartz in a watch", 32768, r.pick([0.4, 0.5, 0.8])], ["A drum", 90, r.pick([3, 4, 5, 6])], ["A radio circuit", 1e6, r.pick([4000, 5000, 6000, 8000])]] as const), g = TURN * width, life = 1 / g, back = r.chance(0.4);
    const value = back ? width : life, shown = num(life, 4);
    return either(r, {
      question: back ? `${what} is set ringing at ${num(f)} Hz and left alone. After ${shown} s its energy has fallen to 37 percent, which is 1/e. The energy fades as e^(−γ t). How wide is the peak of its energy at half height, in hertz?` : `${what} rings at ${num(f)} Hz. The peak of its energy is ${num(width)} Hz wide at half height. Left alone, its energy fades as e^(−γ t). After how many seconds has it fallen to 37 percent, which is 1/e?`,
      right: { value, why: back ? `γ t = 1, so γ = 1 ÷ ${br(life, 4)} = ${num(g, 4)} radians per second. In hertz that is ${num(width)}.` : `γ is the width in radians per second: 2π × ${num(width)} = ${num(g, 4)}. The energy is down to 1/e when γ t = 1, after 1 ÷ ${num(g, 4)} = ${shown} s.` },
      wrong: [
        { value: back ? g : 1 / width, why: back ? "That is γ in radians per second. In hertz it is 2π times less." : "You used the width in hertz as γ. In e^(−γ t) it has to be in radians per second.", mistake: "turns-or-radians", work: [back ? `1 ÷ ${br(life, 4)} = ${num(g, 4)}` : `1 ÷ ${num(width)} = ${num(1 / width)}`] },
        { value: back ? life : g, why: back ? "That is the time. The width is 1 divided by it, in radians per second." : "That is γ. The time is 1 divided by it: more drag, shorter life.", mistake: "wrong-way", work: [back ? `${shown}` : `2π × ${num(width)} = ${num(g, 4)}`] },
        { value: back ? width / 2 : 2 * life, why: "The full width is γ, not half of it.", mistake: "half-the-width", work: [back ? `${num(g, 4)} ÷ 2 ÷ 6.283 = ${num(width / 2)}` : `1 ÷ (π × ${num(width)}) = ${num(2 * life)}`] },
      ],
      typed: { unit: back ? "Hz" : "s", hint: "The width at half height is γ. But the γ in the power counts radians per second." },
      solution: back ? ["The energy is down to 1/e at the moment when γ t = 1.", `So γ = 1 ÷ ${br(life, 4)} = ${num(g, 4)} radians per second. This is the width of the peak.`, `In hertz: ${num(g, 4)} ÷ 6.283 = ${num(width)} Hz.`] : ["The width of the energy peak at half height is γ.", `In radians per second: γ = 2π × ${num(width)} = ${num(g, 4)}.`, `e^(−γ t) is 1/e when γ t = 1. So t = 1 ÷ ${num(g, 4)} = ${shown} s.`],
      sense: `In this time it makes ${num(f * life)} vibrations. ${f / width > 100 ? "It rings long, and its peak is narrow for its pitch." : "It is over quickly, and its peak is wide for its pitch."}`,
      proof: () => { let [left, e] = [1, 0]; while (left > 1 / Math.E) { left -= left * g * (life / 5000); e += life / 5000; } return back ? halfWidth(TURN * f, 1 / e) / TURN : e; },
    });
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [what, W, mass] = r.pick(PARTICLES), H = 6.58e-22, unit = r.pick([1, 10]), value = (H / W) * 1e24, back = r.chance(0.35), far = ((H / W) * 3e8) / 1.7e-15;
    if (unit === 10 && !back) return null;
    return {
      question: back ? `${what} lives for only about ${num(value * 1e-24, 4)} s. Its peak lies at ${num(mass)} MeV. How wide is the peak, in MeV? In quantum mechanics a width of γ in the rhythm is a width of ħ γ in the energy, with ħ = 6.58 × 10⁻²² MeV·s.` : `${what} is seen only as a peak at ${num(mass)} MeV, ${num(W)} MeV wide at half height. In quantum mechanics a width of γ in the rhythm is a width of ħ γ in the energy, with ħ = 6.58 × 10⁻²² MeV·s. About how long does it live, 1/γ, in units of 10⁻²⁴ s?`,
      right: { value: back ? W : value, why: back ? `γ is 1 ÷ ${br(value * 1e-24, 4)}, and times ħ that is ${num(W)} MeV.` : `γ = ${num(W)} ÷ (6.58 × 10⁻²²) = ${num(W / H, 4)} per second, and 1/γ = ${num(H / W)} s.` },
      wrong: back ? [
        { value: H / (value * 1e-24) * TURN, why: "The number in the question already goes with radians per second, so there is no 2π to add.", mistake: "turns-or-radians", work: [`6.283 × ${num(W)} = ${num(TURN * W)}`] },
        { value: W / 2, why: "ħ γ is the full width, from side to side.", mistake: "half-the-width", work: [`${num(W)} ÷ 2 = ${num(W / 2)}`] },
        { value: mass, why: "That is where the peak lies, the energy of the particle. The width is a different thing.", mistake: "width-is-only-shape" },
      ] : [
        { value: (H / mass) * 1e24, why: "You used the place of the peak. How long it lives is told by the width.", mistake: "width-is-only-shape", work: [`6.58 × 10⁻²² ÷ ${num(mass)} = ${num(H / mass)}`] },
        { value: value * TURN, why: "ħ goes with radians per second already. The 2π is in it.", mistake: "turns-or-radians", work: [`6.283 × ${num(value)} = ${num(TURN * value)}`] },
        { value: value * 2, why: "The full width is ħ γ, not half of it.", mistake: "half-the-width", work: [`6.58 × 10⁻²² ÷ ${num(W / 2)} = ${num((2 * H) / W)}`] },
      ],
      typed: { unit: back ? "MeV" : "× 10⁻²⁴ s", hint: back ? "γ is 1 divided by the life. Multiply it by ħ." : "Find γ from the width: divide the width by ħ. The life is 1/γ." },
      solution: back ? [`The peak is as wide as the state fades fast: γ = 1 ÷ ${br(value * 1e-24, 4)} = ${num(W / H, 4)} per second.`, `In energy that is ħ γ = 6.58 × 10⁻²² × ${num(W / H, 4)}.`, `This is ${num(W)} MeV.`] : [`The width in energy is ħ γ, so γ = ${num(W)} ÷ (6.58 × 10⁻²²) = ${num(W / H, 4)} per second.`, "The state fades as e^(−γ t), so it lives for about 1/γ.", value >= 1 && value < 10 ? `1/γ = ${num(H / W)} s.` : `1/γ = ${num(H / W)} s, which is ${num(value)} × 10⁻²⁴ s.`],
      sense: `In that time even light gets only ${far < 0.7 ? "a small part of the way across a proton" : far < 1.5 ? "about as far as a proton is wide" : `about ${num(far, 2)} times as far as a proton is wide`}. No clock could measure it.`,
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
      question: `A scanner makes its field a little stronger from head to foot, by ${grad} thousandths of a tesla for each meter. Hydrogen answers at 42.6 million cycles a second for each tesla. Two places in the body lie ${cm} cm apart along this direction. By how many thousand cycles a second do their resonances differ?`,
      right: { value, why: `Over ${cm} cm the field changes by ${grad} × ${num(cm / 100)} = ${num(grad * cm * 0.01)} thousandths of a tesla. Each of them brings 42.6 thousand cycles a second.` },
      wrong: [
        { value: value * 100, why: `You used ${cm} as if it were meters.`, mistake: "lost-prefix", work: [`42.6 × ${grad} × ${cm} = ${num(value * 100)}`] },
        { value: 42.6 * grad, why: "That is the difference over a whole meter.", mistake: "not-asked", work: [`42.6 × ${grad} = ${num(42.6 * grad)}`] },
        { value: value * TURN, why: "The 42.6 counts full cycles, and full cycles are asked for. No 2π is needed.", mistake: "turns-or-radians", work: [`6.283 × ${num(value)} = ${num(value * TURN, 4)}`] },
      ],
      typed: { unit: "thousand a second", hint: "How much does the field differ between the two places? A thousandth of a tesla brings 42.6 thousand cycles a second." },
      solution: ["The field is the spring of the nucleus. If the field differs from place to place, so does the natural rhythm.", `Between the two places the field differs by ${grad} × ${num(cm / 100)} = ${num(grad * cm * 0.01)} thousandths of a tesla.`, `42.6 million for a tesla are 42.6 thousand for a thousandth: 42.6 × ${num(grad * cm * 0.01)} = ${num(value)} thousand a second.`],
      sense: "So each pitch in the answer belongs to one slice of the body. That is how a scanner knows where a signal comes from.",
      proof: () => (area(() => 42.6e6 * grad * 1e-3, 0, cm / 100)) / 1000,
    });
  }
  const [what, Q] = r.pick([["Iron nuclei in a crystal swallow a gamma ray", 3e12], ["Zinc nuclei in a crystal swallow a gamma ray", 2e15], ["Tin nuclei in a crystal swallow a gamma ray", 9e11], ["The atoms in a clock swallow light", 1e14], ["Sodium atoms in a thin gas swallow yellow light", 5e7]] as const), share = r.pick([1, 2, 3, 5]), value = (share * 3e8) / Q;
  const [scale, unit] = value > 0.5 ? [1, "m/s"] : value > 5e-4 ? [1000, "mm/s"] : value > 5e-7 ? [1e6, "thousandths of a mm/s"] : [1e9, "millionths of a mm/s"];
  return either(r, {
    question: `${what} with a resonance of Q = ${num(Q)}. If the source moves toward them at the speed v, every frequency is raised by the share v/c, where c = 3 × 10⁸ m/s. At what speed is the shift ${share === 1 ? "just as large as the width of the peak" : `${share} times the width of the peak`}? Give it in ${unit}.`,
    right: { value: value * scale, why: `The width is 1/Q of the frequency. So v/c = ${share === 1 ? "1/Q" : `${share}/Q`}, and v = ${share === 1 ? "" : `${share} × `}3 × 10⁸ ÷ ${br(Q)} = ${num(value)} m/s.` },
    wrong: [
      { value: (value * scale) / 2, why: "The width goes from side to side. You took only the half on one side.", mistake: "half-the-width", work: [`${num(value)} ÷ 2 = ${num(value / 2)} m/s`] },
      { value: value * scale * TURN, why: "Shift and width are both shares of the same frequency. In a ratio 2π drops out.", mistake: "turns-or-radians", work: [`6.283 × ${num(value)} = ${num(value * TURN)} m/s`] },
      ...(share === 1 ? [] : [{ value: (value * scale) / share, why: "At this speed the shift is one width.", mistake: "not-asked", work: [`3 × 10⁸ ÷ ${br(Q)} = ${num(3e8 / Q)} m/s`] }]),
    ],
    typed: { unit, hint: "Which share of the frequency is the width? And which share is the shift?" },
    solution: ["Q is the frequency divided by the width. So the width is the share 1/Q of the frequency.", `The motion shifts the frequency by the share v/c. It has to be ${share === 1 ? "1/Q" : `${share}/Q`}.`, `v = ${share === 1 ? "" : `${share} × `}c/Q = ${share === 1 ? "" : `${share} × `}3 × 10⁸ ÷ ${br(Q)} = ${num(value)} m/s${scale === 1 ? "" : `, or ${num(value * scale)} ${unit}`}.`],
    sense: value < 0.1 ? "At a snail's pace or less, most of the resonance is gone. So such a peak notices the smallest changes of frequency." : "Atoms in a warm gas move faster than that. So each one meets the light with a slightly different shift.",
    // Another way: count the extra crests that a moving source sends in each second, one for every wavelength it covers.
    proof: () => { const f = 3.5e18, wave = 3e8 / f; return share * (f / Q) * wave * scale; },
  });
};

const ideas: Idea[] = [
  {
    id: "timing", name: "Small pushes in the right rhythm", concept: true,
    spot: "Something shakes, sways or hums strongly at one rhythm and hardly at others, and the question is why, or what to do about it.",
    teach: [
      "Think of a savings box. Each push you give can put a coin in or take a coin out. It puts one in if it goes along with the motion, and takes one out if it goes against it. How strong you are only decides how large the coins are.",
      "If your pushes come at the thing's own rhythm, always at the right moment, every one of them puts a coin in. After a hundred small pushes a lot has come together. If your rhythm is a little different, the pushes slip slowly against the motion. For a while you put coins in, and then you take them out again.",
      "The box has a hole, and that is drag. The fuller the box, the faster it leaks. So the swing grows until it loses in each cycle just what you put in. With little drag that happens only when the swing is very large.",
    ],
    see: {
      demo: { plot: "shmrest" },
      guess: "Here a block is pushed from rest, without any drag. Your pace is 0.8 of its own. Will it grow, stay small, or do something else? Then try 0.95 and 1.",
      saw: "At 0.8 it swells and sinks back to nothing once in 5 swings: first you put energy in, then you take it out. At 0.95 a swell would take 20 swings. The graph shows only 8 of them, and by then it is more than three times as large. At exactly 1 it grows by the same amount in every swing and never sinks.",
    },
    plan: ["Find the two rhythms: that of the pushes, and that of the thing when it is left alone.", "Are they equal, or does the push at least always come at the same right moment?", "Does each push go along with the motion or against it?", "To cure a bad resonance, change one of the rhythms, or add drag."],
    say: {
      ask: "A small child can get a heavy grown person swinging high. How is that possible?",
      points: ["Each push is weak but goes along with the motion", "The pushes come in the swing's own rhythm", "The energy of many pushes adds up", "It stops growing when drag takes as much as each push brings"],
      model: "The child does not need to be strong, only patient. It keeps to the swing's own rhythm and gives a small push every time the swing moves away. Each push goes along with the motion, so each one adds a bit of energy. Between the pushes the swing keeps nearly all it has. After thirty pushes the thirty small bits are a large swing. It goes on growing until the drag eats as much in each swing as one push brings.",
    },
    step: "Timing beats strength", before: { lesson: "harmonic-oscillator", what: "Why a block on a spring has its own rhythm, and what sets it" }, make: timing,
  },
  {
    id: "turning-arrow", name: "A rate of change becomes a multiplication", concept: true,
    spot: "The law of a pushed swing is turned into algebra, or you are asked for which forces that is allowed.",
    teach: [
      "Think of a phone photo that turns by the same small angle in every tick. If you know the photo now, you know its change in the next tick: it is a small step sideways, a quarter turn from where the photo points, and larger the faster it turns. You do not need any new picture for the speed. It is the old one, turned and stretched.",
      "That is all that i ω means. The i is the quarter turn and the ω is the stretching. For the acceleration do it once more. Two quarter turns make a half turn, so the acceleration points against the position and is ω² times as long.",
      "Now put this into the law. Each term, spring, drag and mass, is the same arrow X, only turned and stretched. So you can take X out and divide, just as you would solve 5 X = 20.",
      "It works as long as every force doubles when the motion doubles. A square spoils it, because then the helper part, the one with i, gets into the real numbers.",
    ],
    see: {
      demo: { plot: "shmrates" },
      guess: "At ω = 1 all three curves are equally high. Set ω to 1.5. Which one grows most, and which way does the acceleration point when the block is farthest out?",
      saw: "The velocity becomes 1.5 times as high and the acceleration 2.25 times, which is 1.5 × 1.5. The velocity is always a quarter of a cycle ahead, and the acceleration is the position upside down. That is i ω and −ω².",
    },
    plan: ["Check each force: does it double when x and its rates double? If not, the trick is out.", "Put i ω X for the velocity and −ω² X for the acceleration.", "Take X out of all terms. What stands in the bracket is one complex number.", "Divide the push by it.", "Take the part across at the end, and before any square."],
    say: {
      ask: "Why may you add an imaginary push to a real one, and just drop the imaginary part of the answer later?",
      points: ["In the law things are only added or multiplied by ordinary numbers", "So the real and the imaginary part never mix", "Each part of the push makes its own part of the motion", "With a square in the law they would mix"],
      model: "It is like two problems that are solved on one sheet of paper. The real push belongs to the real motion, and the imaginary push to the imaginary one. The law only adds terms and multiplies them by ordinary numbers, and that never turns one kind into the other. So at the end I can pick out the real part. If something were squared, i times i would give −1, and the two problems would get mixed up.",
    },
    step: "Trade the push for a turning arrow", before: { lesson: "algebra", what: "Numbers that turn, and why multiplying by i is a quarter turn" }, make: trick,
  },
  {
    id: "size-of-swing", name: "How far it swings",
    spot: "A push F/m, a drag γ and two rhythms are given, and the size of the swing is asked. Or the drag that is needed to keep it small.",
    teach: [
      "Think of the push as a fixed amount of money, and of the bottom of the formula as the price. The swing is what you get for it. The price has two parts. One is for being out of rhythm: ω₀² − ω². The other is for drag: γ ω.",
      "Far from the natural rhythm, the first part is large, the price is high, and you get little. Come closer, and the first part shrinks. At the natural rhythm it is zero, because there the spring gives the mass just the acceleration it needs, and your push has only the drag to pay for.",
      "The two parts do not add like prices in a shop. They stand at a right angle, one across and one up, since the drag comes with an i. So the full price is the long side of a triangle. With 8 across and 6 up it is 10, not 14.",
    ],
    see: {
      demo: { plot: "resonance" },
      guess: "Set the damping to 0.2 and read the swing at resonance. What will it be with a damping of 0.1? And how much will that change the curve far away from the peak, at 2?",
      saw: "The peak goes from 5 to 10 times the slow swing: half the drag, twice the height. At 2 hardly anything changes, it stays near 0.33. Far from resonance the price for being out of rhythm decides alone.",
    },
    plan: ["Turn every rhythm into radians per second.", "Work out the part across, ω₀² − ω², and the part up, γ ω.", "Take the length: √(across² + up²).", "Divide F/m by it. The result is in meters.", "Compare with the slow push, (F/m) ÷ ω₀²."],
    say: {
      ask: "Why does the drag hardly matter far from resonance, but decide everything right at it?",
      points: ["The bottom has two parts, one for being off rhythm and one for drag", "Far away the first part is much larger", "At a right angle the small part adds almost nothing", "At resonance the first part is zero, so only drag is left"],
      model: "Two things hold the swing down: being out of rhythm, and drag. They are like the two sides of a right triangle, and the long side counts. Far from resonance one side is huge, so the little side of the drag changes almost nothing. Right at resonance the big side has shrunk to zero. Then the drag is all that is left, and half the drag means twice the swing.",
    },
    step: "Reading the answer", before: { lesson: "harmonic-oscillator", what: "The pushed block without drag, and why it swings most near its own pace" }, make: size,
  },
  {
    id: "delay", name: "How late the swing is",
    spot: "It is asked how far the swing runs behind the push, or where the thing is when the push is strongest.",
    teach: [
      "Lead a dog on a long rubber leash along a path that winds left and right. Walk slowly, and the dog goes left when you go left. Hurry, and it is still on its way to the left when you turn right. Run, and the dog is always on the wrong side. It feels your pull, but it needs time to get its mass going.",
      "The formula has this in it. Dividing by an arrow turns back by its angle. The bottom arrow goes ω₀² − ω² across. For a slow push that is large and to the right, so its angle is nearly 0°. At ω = ω₀ the arrow points straight up: 90°. For a fast push it points to the left: nearly 180°.",
      "Why does 90° make the largest swing? The velocity is a quarter of a cycle ahead of the position. So if the position is a quarter late, the velocity is just in time. You push forward exactly while it moves forward, during the whole cycle.",
    ],
    see: {
      demo: { plot: "lag" },
      guess: "Before you touch the slider: at half the natural rhythm and at twice, will the delay be equally far from 90°? And what will more damping do at exactly 1?",
      saw: "With a damping of 0.2 it is 8° at half and 172° at twice the natural rhythm, so equally far from 90°. That holds for every damping. At exactly 1 it is always 90°. More damping only makes the step from 0° to 180° less steep.",
    },
    plan: ["Sketch the bottom arrow: ω₀² − ω² across, γ ω up.", "Read off its angle, measured from the right. To the left of upright it is more than 90°.", "This angle is the delay. A full cycle is 360°.", "For a time, turn it into radians and divide by ω.", "For the place at the strongest push, take the size times the cosine of the delay."],
    say: {
      ask: "When you push a swing just right, where is it when you push hardest, and why is that good?",
      points: ["It passes the middle", "It moves the way you push, at its top speed", "A push along the motion gives energy", "At the far end the swing stands still, and a push there would do no work"],
      model: "It is right in the middle, at its fastest, going the way I push. The position is a quarter of a cycle late, so the far end is still to come. That is good because energy is force times the way it goes along. At top speed my push goes the longest way in each moment. At the far end the swing stands still, and pushing there would do nothing.",
    },
    step: "How far behind does it run?", before: { lesson: "algebra", what: "Dividing by an arrow turns back by its angle" }, make: delay,
  },
  {
    id: "sharpness", name: "Q: how tall and how narrow",
    spot: "Q is asked or given, or the width of a peak, or how much larger the swing is at resonance than for a slow push.",
    teach: [
      "Compare a wine glass with a cardboard box. The glass sings when you flick it, and it answers strongly to one note alone. The box goes \"tock\", and it answers weakly to almost anything. One number tells the two apart: Q.",
      "Q counts how well the thing keeps its motion. Q is large when the drag γ is small next to its own rhythm: Q = ω₀/γ. It says two things at once. At resonance the swing is Q times as large as under a slow push. And the peak is only 1/Q of the frequency wide.",
      "Why do the two go together? With little drag, pushes can add up for a long time, and that makes the peak tall. But a long time also means that the pushes must keep step for long. The smallest error in the rhythm adds up too, and that makes the peak narrow.",
      "Careful with \"wide\": it means from side to side, at half of the energy. Half of the energy is not half of the swing. It is 71 percent of it.",
    ],
    see: {
      demo: { plot: "tuner" },
      guess: "Tune this radio to 900 kHz with Q = 50. How strongly will the station at 1,000 kHz come through? Then lower Q to 5.",
      saw: "With Q = 50 the other station has 9 percent of the current it could have, and with Q = 5 it has 69 percent. At low Q both stations talk at once. A sharp peak picks one out.",
    },
    plan: ["Look what is given: γ and ω₀, a height, or a width.", "From a height: Q is the swing at resonance divided by the swing for a slow push.", "From a width: Q is the natural frequency divided by the full width at half of the energy.", "Use the same unit above and below. Then hertz or radians do not matter.", "Check: little drag must give a large Q."],
    say: {
      ask: "Why can a thing that rings for a long time not have a broad peak?",
      points: ["Ringing long means little drag", "With little drag many pushes add up before they are forgotten", "Over many cycles even a small error in rhythm brings the pushes out of step", "So only a very exact rhythm works"],
      model: "Ringing long means that there is little drag. So the thing also remembers old pushes for long. Say it still feels a push from a hundred swings ago. Then my pushes have to stay in step for a hundred swings, or the new ones cancel the old ones. If I am off by one percent, I am a whole cycle off after a hundred swings. So only a very exact rhythm builds up a large swing, and that is a narrow peak.",
    },
    step: "One number for sharpness: Q", make: sharpness,
  },
  {
    id: "circuit", name: "The same law, made of wire",
    spot: "A coil L, a capacitor C and a resistor R are given, and a frequency, a current or the width of the tuning is asked.",
    teach: [
      "Picture water in two wide tanks, joined by a long pipe. Pour some more into the left tank. The level pushes the water back through the pipe. It gets going slowly, for there is a lot of water in the pipe, and once it moves, it does not stop at the middle. It overshoots into the right tank, turns around, and so on.",
      "The tanks are the capacitor: a wide tank takes much water for a small rise, so it pushes back softly. The heavy water in the pipe is the coil: it does not like to change its speed. The rubbing in the pipe is the resistor. So L is the mass, 1/C the stiffness and R the drag.",
      "Then everything you know can be copied. ω₀² = k/m becomes 1/(L C), and γ becomes R/L. More coil or more capacitor makes it slower, but only with the square root: four times as much gives half the rhythm.",
      "Driven by a voltage, coil and capacitor work against each other. One part of Z points up, the other down. At ω₀ they cancel, and only the resistor holds the current back.",
    ],
    see: {
      demo: { plot: "tuning" },
      guess: "Set the capacitor to 100 pF, so that the station at 1,125 kHz comes in fully. Now miss it by a little, with 105 pF. How much of its power is left with 20 Ω, and with 50 Ω?",
      saw: "With 20 Ω only 8 percent is left, with 50 Ω it is 36 percent. The peak is 16 kHz wide in the first case and 40 kHz in the second. The width comes from R/L, and the place of the peak from L and C.",
    },
    plan: ["Say who plays which part: L the mass, R the drag, 1/C the stiffness.", "Write all prefixes as powers of ten: micro 10⁻⁶, pico 10⁻¹².", "Natural rhythm: ω₀ = 1 ÷ √(L C), in radians per second. Divide by 2π for hertz.", "Width: γ = R/L, also in radians per second.", "Off resonance: draw R across, ω L up and 1/(ω C) down, and take the length."],
    say: {
      ask: "Hundreds of stations reach the antenna of a radio at once. Why do you hear only one?",
      points: ["Each station pushes the charge in the circuit at its own rhythm", "The circuit has one rhythm of its own, set by coil and capacitor", "Only the station in that rhythm builds up a large current", "Turning the capacitor changes the natural rhythm"],
      model: "All the stations push the charge in the circuit to and fro at the same time. But the circuit is like a swing with one rhythm of its own, set by its coil and its capacitor. The one station that keeps this rhythm builds up a large current, and the pushes of the others cancel out. When I turn the knob, I change the capacitor. That is like changing the spring: the circuit gets another rhythm, and another station fits.",
    },
    step: "The same law, made of wire", before: { lesson: "harmonic-oscillator", what: "The charge in a circuit moves like a block on a spring" }, make: circuit,
  },
  {
    id: "width-and-life", name: "The width of a peak is a clock",
    spot: "Peaks of atoms, nuclei or particles are compared, a life is asked from a width, or a field sets the natural rhythm.",
    teach: [
      "Listen to someone who plays a single note for one tick of a clock, and then to someone who holds it for ten seconds. Which pitch can you name exactly? The long one. A short sound is not quite this pitch and not quite another. It is a little of many.",
      "So a short life and a blurred rhythm are the same thing. The number behind both is γ. It says how fast a vibration fades, and it is also the width of the peak. Three times the width means a third of the life.",
      "That is why physicists can time things that no clock could ever follow. A particle that lives 10⁻²³ seconds leaves no track. But try one energy after another, and the reaction rises to a peak. In quantum mechanics an energy is a rhythm. So the width of this peak in energy gives γ, and 1/γ is the life.",
      "It works the other way too. The nucleus of iron holds its energy for a very long time, counted in its own cycles. Its peak is so narrow that a source creeping along at a millimeter a second is already out of tune.",
    ],
    see: {
      demo: { plot: "transient" },
      guess: "Look at the curve that is left alone. Set the damping to 0.05 and then to 0.5. Which one would give the narrow peak, if you drove it?",
      saw: "With 0.05 the settling time is 20, and at the end of the graph, at 40, it is still swinging. With 0.5 the settling time is 2, and after 10 you see nothing more. The first one has the small drag, so it has the narrow peak and the long life.",
    },
    plan: ["Read the width as γ, from side to side at half height.", "Is it in hertz? Then multiply by 2π to get γ in radians per second.", "Is it an energy? Then divide by ħ = 6.58 × 10⁻²² MeV·s.", "The life is about 1/γ. To compare two lives, compare the widths upside down."],
    say: {
      ask: "A particle lives far too short a time to leave any track. How can anybody claim to know how long it lives?",
      points: ["It shows up as a peak when the energy is changed step by step", "In quantum mechanics energy and rhythm go together", "The width of the peak is γ, the rate at which it fades", "So 1 divided by the width gives the life"],
      model: "Nobody times it. People change the energy step by step and count how often something happens. In quantum mechanics an energy is also a rhythm. So at one energy the count rises to a peak, as with any resonance. The width of a resonance is the same number that says how fast it dies away. A broad peak means that it fades quickly. So they measure the width with a ruler, so to speak, and work out the life from it.",
    },
    step: "Peaks from nuclei and particles", make: peaks,
  },
];

export const coach: LessonCoach = {
  lesson: "resonance", mistakes, ideas,
  questions: {
    // Soldiers are told to break step when crossing a light bridge. Why?
    vrwv1a: {
      idea: "timing", level: 1, options: [{ mistake: "strength-not-timing", work: ["many boots at once are loud"] }, { mistake: "strength-not-timing", work: ["many people at once are heavy"] }, null],
      solution: ["Out of step or in step, the soldiers weigh the same and walk just as fast. So neither weight nor noise can be the reason.", "What changes is the timing. In step, all feet come down at the same moment, again and again, in a steady rhythm.", "A light bridge has a rhythm of its own. If the two agree, each step adds a little to the swing, and it builds up.", "Out of step, the feet come down at all moments. Some push along with the motion and some against it, and most of it cancels."],
      sense: "It has happened. In 1831 a bridge near Manchester broke while soldiers were marching over it in step.",
    },
    // For which of these forces would the turning-arrow trick go wrong?
    "1uv8ktw": {
      idea: "turning-arrow", level: 2, options: [{ mistake: "any-force-spoils", work: ["a spring is a force, so it might spoil the trick"] }, { mistake: "any-force-spoils", work: ["drag makes the law longer, so it might spoil the trick"] }, null],
      solution: ["Ask of each force: if the motion doubles, does the force double?", "The spring: twice x gives twice k x. The drag m γ v: twice the speed gives twice the drag. In both X is only multiplied by a number, k or i ω m γ.", "Drag with the square of the speed: twice the speed gives four times the drag. Here the arrow would be squared.", "In a square the part with i comes back as an ordinary number, for i² = −1. So the helper part leaks into the real one, and the answer is wrong."],
      sense: "It fits the arrow i: its part across is 0, but the part across of its square is −1.",
    },
    // ω₀² = 25, γ = 3, F/m = 3, pushed at ω = 4
    "1r18739": {
      idea: "size-of-swing", level: 2,
      typed: [
        { value: 0.143, why: "You added 9 and 12. They stand at a right angle, so the bottom is 15 long and not 21.", mistake: "sides-added", work: ["9 + 12 = 21", "3 ÷ 21 = 0.143 m"] },
        { value: 0.333, why: "You left the drag out. It adds 12 at a right angle to the 9.", mistake: "one-side-only", work: ["25 − 16 = 9", "3 ÷ 9 = 0.333 m"] },
        { value: 0.12, why: "That is the swing for a very slow push. Here the push comes at ω = 4, close to the natural rhythm of 5.", mistake: "follows-the-push", work: ["3 ÷ 25 = 0.12 m"] },
        { value: 15, why: "15 is the length of the bottom arrow. The swing is F/m divided by it.", mistake: "not-asked", work: ["√(81 + 144) = 15"] },
        { value: 0.25, why: "You used the drag alone. That is right only at resonance, where the part across is zero.", mistake: "one-side-only", work: ["3 × 4 = 12", "3 ÷ 12 = 0.25 m"] },
      ],
      solution: ["The part across is ω₀² − ω² = 25 − 4² = 9.", "The part up is γ ω = 3 × 4 = 12.", "They stand at a right angle, so the bottom arrow is √(9² + 12²) = √225 = 15 long.", "The swing is F/m divided by that: 3 ÷ 15 = 0.2 m."],
      sense: "A slow push would give 3 ÷ 25 = 0.12 m. The push is near the natural rhythm, so more than that is right. With so much drag it is not very much more.",
    },
    // Where is the swing at the moment you push hardest?
    smwm7e: {
      idea: "delay", level: 2, options: [null, { mistake: "follows-the-push", work: ["hardest push, farthest out"] }, { mistake: "wrong-way", work: ["in the middle, but half a cycle off"] }],
      solution: ["At resonance the position runs a quarter of a cycle behind the push.", "So the swing will reach its far end a quarter of a cycle after your hardest push. A quarter of a cycle before the far end it is in the middle, on its way there.", "In the middle it is fastest, and it is going the way you push.", "Another way to say it: the velocity is a quarter of a cycle ahead of the position. So the velocity keeps step with the push."],
      sense: "It feels right on a playground. You give the push while the child is flying past you, and not when the swing hangs still at its highest point.",
    },
    // γ is 0.05 of ω₀. How many times bigger at resonance?
    "13dkovw": {
      idea: "sharpness", level: 1,
      typed: [
        { value: 0.05, why: "That is γ/ω₀. Turned around it is Q: little drag must give a large swing.", mistake: "wrong-way", work: ["γ/ω₀ = 0.05"] },
        { value: 400, why: "You squared it. That belongs to the energy. The swing itself is Q times as large.", mistake: "size-or-energy", work: ["20 × 20 = 400"] },
        { value: 40, why: "You used half of γ. That is the way from the peak to one side, and it has nothing to do with the height.", mistake: "half-the-width", work: ["1 ÷ 0.025 = 40"] },
        { value: 4.47, why: "There is no root here. ω₀² divided by γ ω₀ is ω₀/γ.", mistake: "square-lost", work: ["√20 = 4.47"] },
      ],
      solution: ["For a slow push the swing is (F/m) ÷ ω₀². At resonance it is (F/m) ÷ (γ ω₀).", "Divide the second by the first: ω₀² ÷ (γ ω₀) = ω₀/γ. This is Q.", "γ is 0.05 ω₀, so Q = 1 ÷ 0.05 = 20."],
      sense: "With a drag of one twentieth, the pushes of about the last six swings add up. A factor of 20 fits a thing that rings a while, but not like a bell.",
    },
    // A wine glass rings at 800 Hz, half energy 1 Hz to each side
    "4fbm4f": {
      idea: "sharpness", level: 2,
      typed: [
        { value: 800, why: "1 Hz is only the way from the peak to one side. The width goes from 1 Hz below to 1 Hz above.", mistake: "half-the-width", work: ["800 ÷ 1 = 800"] },
        { value: 0.0025, why: "The fraction is upside down. A sharp peak has a large Q.", mistake: "wrong-way", work: ["2 ÷ 800 = 0.0025"] },
        { value: 2513, why: "You turned the 800 Hz into radians per second and left the width in hertz. In a ratio both need the same unit.", mistake: "turns-or-radians", work: ["2π × 800 = 5,027", "5,027 ÷ 2 = 2,513"] },
        { value: 1600, why: "You multiplied by the width. A wider peak must give a smaller Q, so divide.", mistake: "wrong-way", work: ["800 × 2 = 1,600"] },
      ],
      solution: ["The energy is down to half at 799 Hz and at 801 Hz.", "From one of these points to the other is the width: 2 Hz.", "Q is the natural frequency divided by this width: 800 ÷ 2 = 400."],
      sense: "With this Q the tone of the glass fades away in about a second. That is what you hear when you flick one.",
    },
    // A radio with L = 0.0001 henry and C = 100 picofarads
    fzf7ir: {
      idea: "circuit", level: 2,
      typed: [
        { value: 10000, why: "That is ω₀ in thousands of radians per second. Divide by 2π to get vibrations in a second.", mistake: "turns-or-radians", work: ["1 ÷ 10⁻⁷ = 10⁷", "10⁷ ÷ 1,000 = 10,000"] },
        { value: 1592000, why: "That is the frequency in hertz. In kilohertz it is a thousand times less.", mistake: "lost-prefix", work: ["1 ÷ (6.283 × 10⁻⁷) = 1,592,000"] },
        { value: 1.592e10, why: "The root is missing. L C is 10⁻¹⁴, and its root is 10⁻⁷.", mistake: "square-lost", work: ["1 ÷ (6.283 × 10⁻¹⁴) = 1.592 × 10¹³ Hz"] },
        { value: 62832, why: "You multiplied by 2π. Each vibration takes 6.283 radians, so there are fewer vibrations than radians.", mistake: "wrong-way", work: ["10⁷ × 6.283 = 6.283 × 10⁷", "divided by 1,000: 62,832"] },
      ],
      solution: ["L C = 10⁻⁴ × 10⁻¹⁰ = 10⁻¹⁴.", "The root of that is 10⁻⁷, because 10⁻⁷ × 10⁻⁷ = 10⁻¹⁴.", "ω₀ = 1 ÷ 10⁻⁷ = 10⁷ radians per second.", "Divide by 2π for vibrations in a second: 10⁷ ÷ 6.283 = 1,592,000 Hz, or 1,592 kHz."],
      sense: "AM stations lie between about 530 and 1,700 kHz. So this is a radio with its capacitor turned nearly all the way open.",
    },
    // Two new particles are found as peaks, one narrow and one broad.
    "1cgqv0l": {
      idea: "width-and-life", level: 1, options: [{ mistake: "width-is-only-shape", work: ["wide looks large, and large seems to last"] }, null, { mistake: "width-is-only-shape", work: ["the width is only how the curve looks"] }],
      solution: ["The width of a resonance peak is γ, the strength of the drag.", "γ also says how fast a vibration dies away when it is left alone.", "Narrow means a small γ, so the vibration fades slowly. The particle behind the narrow peak lives longer."],
      sense: "It is the same with sounds. A glass that rings long answers only to its exact note. A box that says \"tock\" answers a little to every note.",
    },
  },
};
