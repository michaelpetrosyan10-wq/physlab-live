import { moving, solve } from "../tools";
import type { About, Idea, LessonCoach, Made, Miss, Mistake, Value } from "../types";
import { G_EARTH as g, many, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "far-takes-longer", habit: "everyday", name: "Farther out takes longer",
    thinking: "A longer trip takes more time. That is true for every walk, and for every drive at a steady speed. So a block that is pulled farther out should need longer to go there and back.",
    why: [
      "Hang a bunch of keys on a rubber band. Pull it down 2 cm, let go and time ten bounces. Then do the same with 4 cm. The ten bounces take the same time, though the way is twice as long.",
      "The way is twice as long, but the band also pulls twice as hard from the first moment. So the keys are twice as fast at every point. Twice the way at twice the speed takes the same time.",
    ],
    fix: "Look for A in T = 2π √(m/k). It is not there. Only the mass and the stiffness set the pace.",
    always: "Farther out, but faster too. The time stays.",
  },
  {
    id: "fast-means-pulled", habit: "change", name: "Fastest means pulled hardest",
    thinking: "When something races along, it seems that something must be pulling it hard just then. And when it stands still, nothing seems to act on it. An engine does roar loudest at top speed.",
    why: [
      "Throw a ball straight up. At the top it stands still for an instant. If nothing pulled it there, it would stay up. But gravity pulls as hard as ever, and that is what turns it around.",
      "The block at the far end is in the same place in its story. It stands still for an instant, and just there the spring is stretched the most. In the middle the spring is relaxed and pulls with nothing. The block races through on the speed that it has gathered on the way in.",
    ],
    fix: "The pull asks where the block is. The speed asks what the pull has done up to now.",
    always: "Far end: strongest pull, no speed. Middle: no pull, top speed.",
  },
  {
    id: "steady-pull", habit: "limits", name: "Took a changing force for a steady one",
    thinking: "Falling stones, braking cars and things that hang at rest have taught you rules for a force that stays the same: one acceleration for the whole trip, work as force times distance, a spring that gives way just until it holds the force. They come to hand first. But here the force changes all the time.",
    why: [
      "Stretch a rubber band slowly. The first centimeter is easy, and the fifth takes real effort. The pull is not one number. It grows from zero.",
      "So the work is not the force at the end times the distance. On the way the force was smaller, on average half as large. That is where the ½ in ½ k A² comes from. And after letting go, the acceleration fades from its largest value to nothing in the middle.",
    ],
    fix: "Before you use a rule, ask whether the force stays the same. For a spring take k x for one place, ½ k x² for the whole stretch, and the cosine for the time. For a push that goes to and fro, compare its pace with the pace of the thing.",
    always: "Does the force change on the way? Then no rules for a steady one.",
  },
  {
    id: "root-forgotten", habit: "scaling", name: "Left out the square root",
    thinking: "Stiffer is quicker and heavier is slower, and there you were right. It is natural to let this go evenly: four times the mass, four times the time. But a square root stands in between.",
    why: [
      "Four times the mass gets a quarter of the acceleration. That does not mean four times the time. A distance grows with the square of the time, so twice the time makes up for it: a quarter times 2 times 2 is 1.",
      "The units say it too. Stiffness divided by mass comes out in \"per second, squared\". A pace has to be in \"per second\", and only the root turns one into the other.",
    ],
    fix: "Write ω² = k/m first, and take the root as a step of its own.",
    always: "k/m is ω squared. Take the root.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the fraction over",
    thinking: "You had the right numbers and put them together the other way around, so that more of something made less, or less made more. It happens easily here. In the formula for ω the stiffness stands on top, and in the one for the time of a swing it stands below.",
    why: [
      "Ask your hands. A loaded truck on soft springs sways slowly. A small bell of stiff metal trembles a thousand times a second. So stiffness must make it quick, and mass must make it slow.",
      "Or put in something huge. A thousand tons on a small spring would hardly get going at all. If your formula lets it race, the fraction is upside down.",
    ],
    fix: "Say in words what should happen when one number gets larger. Then see whether your fraction does that.",
    always: "Stiff is quick, heavy is slow. Test it with one huge number.",
  },
  {
    id: "turns-not-radians", habit: "units", name: "Mixed up swings, radians and degrees",
    thinking: "Swings in a second, radians in a second and the degrees on a calculator all belong to the same turning, so one slips in for the other. And since no circle is in sight, it is hard to notice.",
    why: [
      "One full swing is one turn of the imaginary ball, and one turn is 6.28 radians. A block with ω = 6.28 makes one swing in a second, not six.",
      "Try cos 1 on your calculator. In radians it is 0.54, and in degrees it is 0.9998. With the wrong setting the block would seem to have stayed where it was.",
    ],
    fix: "ω is always in radians a second. Swings in a second times 6.28 give ω, and 6.28 divided by ω gives the time for one swing.",
    always: "One swing is 6.28 radians. Set the calculator to radians.",
  },
  {
    id: "drops-out", habit: "everyday", name: "Put in what cancels",
    thinking: "Heavy things feel slow, and strong gravity feels quick. The number even stands in the question, so it seems that it must play a part.",
    why: [
      "Put a heavy and a light child on two equal swings and let go of both at once. They stay in step. Gravity pulls the heavier one harder, but there is also more to get moving. The two cancel, just as in falling.",
      "For a weight on a spring it is gravity that cancels. On the Moon it would hang less far down, but it would bob at the same pace. A steady pull shifts the place of rest and does nothing else.",
    ],
    fix: "Write the law with letters before you put in numbers, and see what stands on both sides.",
    always: "First the law, in letters. What cancels cannot matter.",
  },
  {
    id: "arrows-as-numbers", habit: "adding", name: "Added two parts that are out of step",
    thinking: "The start gives one part of the swing and the shove gives the other, and you added them like two distances along a road. That would be right if both were largest at the same moment.",
    why: [
      "They never are. The part from the start is a cosine and is largest at once. The part from the shove is a sine and is largest a quarter of a swing later. When one is full, the other is zero.",
      "On the circle they are two arrows at a right angle, so 3 and 4 make 5 and not 7. The energies say the same. They do add, and since they go with the squares, it is the squares of the distances that add.",
    ],
    fix: "Draw the two parts as the short sides of a right triangle. The amplitude is the long side.",
    always: "A quarter swing out of step: square, add, take the root.",
  },
  {
    id: "speed-is-no-distance", habit: "names", name: "Took a speed for a distance",
    thinking: "The question gives a distance in centimeters and a speed in centimeters a second. The two numbers look so alike that the speed went into the sum as it was.",
    why: [
      "Give the same shove once to a block on a soft spring and once on a stiff one. The soft spring lets it run far, and the stiff one turns it around almost at once. So a speed alone cannot say how far something gets.",
      "The units show the way out. Centimeters a second, divided by ω in \"per second\", gives centimeters. So v₀/ω is the distance that this shove is good for on this spring.",
    ],
    fix: "Turn the speed into its distance first: v₀/ω. Only then put it beside x₀.",
    always: "Divide the speed by ω before it meets a distance.",
  },
  {
    id: "other-question", habit: "reading", name: "Answered another question",
    thinking: "What you worked out belongs to this motion, and you may well need it on the way. But it is another quantity than the one asked for.",
    why: [
      "One swinging block has many true numbers. With ω = 5 radians a second and A = 0.1 m, the time for one swing is 1.26 s, the top speed 0.5 m/s and the greatest acceleration 2.5 m/s². None of them can stand in for another.",
      "The units keep them apart. Seconds, meters a second, meters a second squared: say the unit of your number out loud, and you hear whether it fits the question.",
    ],
    fix: "Before you answer, say what your number is, with its unit. Then compare it with the last sentence of the question.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "square-forgotten", habit: "scaling", name: "Forgot that it goes with the square",
    thinking: "Twice as much of one thing, twice as much of the other. It sounds fair, and for many things it is true. But here something comes in as a square: the distance and the speed in an energy, or the pace in a push.",
    why: [
      "Pull a spring out by 1 cm, and then by one more. The second centimeter costs three times as much work as the first, because now you pull against a spring that is stretched already. So 2 cm hold four times the energy of 1 cm.",
      "The pace comes in twice for a similar reason: once because the speed goes with it, and once because the change of speed does. That is why ω² stands in the law, and not ω.",
    ],
    fix: "Write the square down before you put numbers in, and take the root when you go back the other way.",
    always: "Is there a small ² in the rule? Then double means four times.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one of two parts",
    thinking: "One part stands out in the question, and you worked with that one. The other is there at the same time and is easy to miss: the place besides the shove, a second mass, a second spring, or the way back.",
    why: [
      "Pull a child on a swing back and let go: it comes up to the same height. Pull it back just as far and give it a push as well: it goes higher. Both things count, where it starts and how fast.",
      "Follow the energy, and nothing gets lost. At the start there may be some in the spring and some in the motion. At the far end all of it has to be in the spring. Leave out one of the two, and energy has vanished.",
    ],
    fix: "Make the list before you calculate: all that moves, all that pulls, and both energies at the start.",
    always: "Where is it, and how fast is it? Both count.",
  },
  {
    id: "more-pushes", habit: "everyday", name: "Push faster, swing more",
    thinking: "If pushing makes it swing, then pushing more often should make it swing more. Most work is like that: more strokes, more effect.",
    why: [
      "Push a child on a swing three times as often as it swings. Now many of your pushes meet it while it is coming toward you, and they slow it down. One gentle push in each swing does far more.",
      "Every swinging thing has a pace of its own. Shake it much faster, and it is pushed back before it has got going. A phone that buzzes 150 times a second hardly moves your hand.",
    ],
    fix: "Compare the two paces first: the ratio ω/ω₀. Below 1 it follows, near 1 it swings high, far above 1 it hardly moves.",
    always: "Not how often you push, but how near to its own pace.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Lost the direction",
    thinking: "You had the right pieces, and a minus sign got lost or came in where there is none. It looks like a small thing at the side. But it turns a direction around, or a difference into a sum.",
    why: [
      "Take the minus out of −k x. Then the spring would push a block that is on the right even farther to the right. It would fly away and never come back. The whole swing hangs on that one sign.",
      "A minus in front of a swing means that it moves the opposite way. Hold a heavy bag by a long strap and move your hand quickly to and fro. The bag is always on its way against your hand.",
    ],
    fix: "Choose which way is plus and say in words where the block is and where it is pulled. Then compare with the sign you got.",
    always: "The pull always points back to the place of rest.",
  },
  {
    id: "rule-out-of-place", habit: "limits", name: "Used a rule outside its place",
    thinking: "The rule you used is a true one and has served you well. But every rule has a place where it holds, and here you were outside it. Nothing warns you. The formula goes on giving an answer, or it ends with a zero below the line.",
    why: [
      "Take the formula for the steady swing. At the block's own pace it says infinity. But after one second the hand has given only one second's worth of pushes, and no gentle push makes an endless swing in so short a time. The formula was found for a swing that never changes. At this pace there is none, so it has nothing to say.",
      "From rest, each push adds the same amount. This rule has its place too: exactly at the block's own pace. A little off, and after a while the pushes get out of step and take back what they gave.",
    ],
    fix: "Say the condition along with the rule: for a steady swing, at exactly its own pace, as long as nothing sticks or breaks.",
    always: "When a formula says infinity, ask what it took for granted.",
  },
  {
    id: "moves-evenly", habit: "change", name: "Let it move evenly",
    thinking: "Even motion is the easiest to picture: the same speed all the way, or a speed that changes in equal steps. For a train between two stations that is nearly right. So you let something be even here that is not.",
    why: [
      "The block takes a quarter of the swing from the far end to the middle. At first it is slow, for it has just turned around. Near the middle it races. In the first half of that time it covers only 29 percent of the way, and in the second half the other 71.",
      "On the circle it is the ball that moves evenly. Its shadow does not. Where the ball runs along the light, straight at the wall or away from it, the shadow hardly moves. Where it runs across, the shadow is fastest.",
    ],
    fix: "Let the angle grow evenly, ω t. Take the cosine to get from the angle to the place.",
    always: "The angle grows evenly. The place does not.",
  },
];

const PI = Math.PI, RAD = PI / 180;
/** For the middle of a calculation: one digit more than in an answer, so that the next line comes out as it is written. */
const n4 = (x: number) => num(x, 4);
/** A wrong number, and the lines that lead to it. */
const miss = (value: Value, why: string, mistake: string, ...work: string[]) => ({ value, why, mistake, ...(work.length > 0 && { work }) });
/** A wrong choice. Its own text is its value. */
const pick = (text: string, why: string, mistake: string, ...work: string[]) => ({ text, value: text, why, mistake, ...(work.length > 0 && { work }) });

/** The time for one swing, found by following "acceleration = −(pull for each meter and kilogram) × x" in small steps from the far end to the middle. */
const oneSwing = (pull: number, far = 1) => 4 * moving({ x: far }, (b) => [-pull * b.x, 0], (b) => b.x <= 0, 1 / Math.sqrt(pull) / 3000).t;
/** Where the block is and how fast, a time t after the start. Small steps again. */
const later = (pull: number, x: number, v: number, t: number) => { const dt = t / 4000; return moving({ x, vx: v }, (b) => [-pull * b.x, 0], (b) => b.t > t - dt / 2, dt); };
/** How far out it gets: follow it to where it turns around. */
const farthest = (pull: number, x: number, v: number) => Math.abs(moving({ x, vx: Math.abs(v) }, (b) => [-pull * b.x, 0], (b) => b.vx <= 0, 1 / Math.sqrt(pull) / 3000).x);
/** Pushed with F cos(w t), started so that after one push it is back where it was: the steady swing. */
function steady(pull: number, push: number, w: number): number {
  const T = (2 * PI) / w, end = (x: number) => moving({ x }, (b) => [-pull * b.x + push * Math.cos(w * b.t), 0], (b) => b.t > T - T / 2400, T / 1200).x, [a, b] = [end(0), end(1)];
  return a / (1 - (b - a));
}
const TRIPLES = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17], [15, 8, 17], [9, 12, 15], [12, 9, 15], [1.5, 2, 2.5], [2, 1.5, 2.5], [2.5, 6, 6.5]] as const;
/** Below zero in brackets, for the middle of a product. */
const br = (n: number, digits = 3) => (n < 0 ? `(${num(n, digits)})` : num(n, digits));
/** A small number such as 2 × 10⁻⁴ in brackets, for below a line. */
const below = (n: number) => (num(n).includes("×") ? `(${num(n)})` : num(n));
const often = (n: number) => (n === 1 ? "once a second" : `${num(n)} times a second`);

const ideas: Idea[] = [
  {
    id: "pull-back", name: "Where it is pulled and where it races",
    spot: "The question asks where the speed, the pull or the acceleration is greatest, or how large an acceleration is at some place in the swing.",
    teach: [
      "Hold a plastic ruler upright in your fist and pull its tip to one side with a finger. The farther you bend it, the harder it presses against the finger. Hold it there: the tip is at rest, and the push is at its strongest. Now let go. The tip whips through the middle, and just there the ruler is straight and does not push at all. That is the whole story of a spring.",
      "So two things go opposite ways. The pull goes with the distance from the place of rest: at 4 cm it is twice as strong as at 2 cm, and at rest it is zero. The speed is what the pull has built up on the way in, or has not yet taken away on the way out.",
      "In numbers it is a = −(k/m) x, or a = −ω² x. Take ω = 3 per second. At x = 2 cm the block accelerates with 9 × 2 = 18 cm/s², at 4 cm with 36. The minus says: back toward the middle. The greatest acceleration is at the far end, A ω².",
    ],
    see: {
      demo: { module: "oscillator", params: { springConstant: 20, mass: 1, damping: 0, displacement: 0.6 }, sliders: ["displacement", "springConstant"] },
      guess: "Run it and look at the readings for speed and for the force of the spring. When the speed is greatest, what does the force show? Press pause at the far end and in the middle and compare.",
      saw: "At the far end the force is 12 N and the speed is zero. In the middle the speed is about 2.7 m/s and the force is zero. The two are never large together.",
    },
    plan: [
      "Find the place of rest and say how far from it the thing is.",
      "Pull and acceleration: proportional to that distance, and pointing back.",
      "Speed: greatest in the middle, zero at the far ends.",
      "For a number take a = ω² x, with ω in radians a second. At the far end x is A.",
    ],
    say: {
      ask: "At the far end the block stands still. How can its acceleration be greatest just there?",
      points: ["Acceleration is how fast the velocity changes, not how large it is", "At the far end the spring is stretched the most", "So the pull is strongest there", "It turns the velocity from outward to inward"],
      model: "Standing still for an instant is not the same as staying still. Just before, the block moved outward, and just after it moves inward. So its velocity is changing, and the change is quickest there, because the spring is stretched the most and pulls the hardest. In the middle it is the other way around: lots of speed, but nothing changes it.",
    },
    step: "Three curves from one motion",
    before: { lesson: "describing-motion", what: "what an acceleration is, and that it is not the speed" },
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.6)) {
          const [thing, end, rest] = r.pick([["A block swings on a spring", "at the far ends", "in the middle"], ["The tip of a plucked ruler swings up and down", "at its highest and lowest point", "where the ruler is straight"], ["The middle of a guitar string swings to and fro", "at its farthest points", "where the string is straight"], ["A small ball swings on a long thread", "at the far ends", "at the lowest point"], ["The top of a tall tower sways in the wind", "at its farthest points", "where the tower is straight"], ["A buoy bobs up and down in calm water", "at its highest and lowest point", "at the height where it floats at rest"], ["A weight bobs on a rubber band", "at its highest and lowest point", "at the height where it hangs at rest"], ["A car sways on its springs after a bump", "at its highest and lowest point", "at its usual height"]] as const);
          const [what, atEnd] = r.pick([["its speed", false], ["its acceleration", true], ["the pull back toward rest", true], ["the energy of its motion", false], ["the energy stored by the pull", true]] as const), most = r.chance(0.65), far = atEnd === most, cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
          return {
            question: `${thing}, with a small swing. Where is ${what} ${most ? "greatest" : "zero"}?`,
            right: { text: cap(far ? end : rest), value: far ? "end" : "rest", why: atEnd ? `The pull goes with the distance from rest. ${most ? "There the distance is greatest." : "There the distance is zero."}` : most ? "All the way in it was pulled inward and got faster. From here on it is slowed down." : "There it turns around, so for an instant it stands still." },
            wrong: [
              { ...pick(cap(far ? rest : end), atEnd ? `There it is ${most ? "fastest, but it is just passing the place of rest, so nothing pulls it back" : "standing still for an instant, but it is pulled the hardest"}.` : most ? "There it stands still for an instant and is pulled the hardest. Pull and speed are not the same thing." : "There it is fastest. The pull is zero, but the speed is not.", "fast-means-pulled"), value: far ? "rest" : "end" },
              { ...pick(most ? "It is the same everywhere" : "Nowhere", most ? "It changes all the time, because the distance from rest changes." : "There are such places. It passes one of them again and again.", atEnd ? "steady-pull" : "moves-evenly"), value: "same" },
            ],
            solution: ["The pull back is proportional to the distance from the place of rest. So it is zero at rest and greatest at the farthest points.", "The speed is what this pull builds up on the way in and takes away on the way out. So it is greatest at the place of rest and zero where it turns around.", `The question asks where ${what} is ${most ? "greatest" : "zero"}, and that is ${far ? end : rest}.`],
            sense: "Pull and speed take turns. When one is at its greatest, the other is zero.",
            proof: () => {
              const at = [0, 0.5, 1].map((x) => { let best = { gap: 9, v: 0 }; moving({ x: 1 }, (b) => [-b.x, 0], (b) => { const gap = Math.abs(b.x - x); if (gap < best.gap) best = { gap, v: Math.abs(b.vx) }; return b.x <= 0; }, 0.001); return atEnd ? x : best.v; });
              return ["rest", "half", "end"][at.indexOf(most ? Math.max(...at) : Math.min(...at))];
            },
          };
        }
        const x1 = r.pick([2, 3, 4, 5, 6]), k = r.pick([0.5, 1.5, 2, 2.5, 3]), x2 = x1 * k, a1 = r.pick([0.4, 0.6, 0.8, 1.2, 1.5, 2, 3]), a2 = a1 * k, thing = r.pick(["A block on a spring", "A weight on a rubber band", "The tip of a springy ruler", "The float of a fishing line"]);
        return {
          question: `${thing} is ${num(x1)} cm from its place of rest, and there its acceleration is ${num(a1)} m/s². How large is the acceleration when it is ${num(x2)} cm from rest?`,
          right: { value: a2, why: `The acceleration goes with the distance from rest. ${num(k)} times the distance makes ${num(k)} times the acceleration, ${num(a2)} m/s².` },
          wrong: [
            miss(a1, "That would be a steady pull, like gravity. The pull of a spring changes with the distance.", "steady-pull", `Still ${num(a1)} m/s²`),
            miss(a1 / k, "It goes the other way: farther out, the pull is stronger.", "upside-down", `${num(a1)} × ${num(x1)} / ${num(x2)} = ${num(a1 / k)}`),
            miss(a1 * k * k, "That is how the energy grows, with the square of the distance. The pull and the acceleration go with the distance itself.", "other-question", `${num(a1)} × ${num(k)}² = ${num(a1 * k * k)}`),
          ],
          typed: { unit: "m/s²", hint: "a = −ω² x, and ω stays the same. How many times as far from rest is it now?" },
          solution: [`The acceleration is ω² x, so it is proportional to the distance from rest.`, `${num(x2)} cm is ${num(x2)} / ${num(x1)} = ${num(k)} times as far.`, `So the acceleration is ${num(k)} × ${num(a1)} = ${num(a2)} m/s², back toward rest.`],
          sense: k > 1 ? "Farther out, pulled harder. It fits." : "Closer to rest, pulled less. It fits.",
          proof: () => { const pull = a1 / x1; return Math.abs(later(pull, x2, 0, 1e-4 / Math.sqrt(pull)).vx) / (1e-4 / Math.sqrt(pull)); },
        };
      }
      const [thing, As, fs, unit] = r.pick([["The cone of a loudspeaker", [0.5, 1, 2, 3], [40, 50, 60, 80, 100], "mm"], ["The piston of an engine", [35, 40, 45], [15, 20, 30, 50], "mm"], ["The tip of a diving board, right after the jump,", [80, 100, 150], [3, 4, 5], "mm"], ["The needle of a sewing machine", [12, 15, 18], [10, 12, 15], "mm"], ["The head of an electric toothbrush", [1, 1.5, 2], [100, 150, 200, 250], "mm"]] as const);
      if (level === 2) {
        const A = r.pick(As), f = r.pick(fs), w = 2 * PI * f, a = (A / 1000) * w * w, m = num(A / 1000);
        return {
          question: `${thing} moves to and fro like a block on a spring, ${f} times a second. It gets ${num(A)} ${unit} away from its place of rest on each side. How large is its greatest acceleration?`,
          right: { value: a, why: `ω = 2π × ${f} = ${n4(w)} rad/s, and at the far end the acceleration is A ω² = ${m} × ${n4(w)}² = ${num(a)} m/s².` },
          wrong: [
            miss((A / 1000) * f * f, `You used ${f} swings a second as ω. One swing is 6.28 radians.`, "turns-not-radians", `${m} × ${f}² = ${num((A / 1000) * f * f)} m/s²`),
            miss((A / 1000) * w, "That is A ω, the top speed in the middle. For the acceleration ω comes in once more.", "other-question", `${m} × ${n4(w)} = ${num((A / 1000) * w)}`),
            miss(32 * (A / 1000) * f * f, "You used ½ a t² for the way from the end to the middle. That rule needs a steady pull, and this one fades on the way.", "steady-pull", `A quarter swing takes 1 / (4 × ${f}) = ${n4(1 / (4 * f))} s`, `2 × ${m} / ${n4(1 / (4 * f))}² = ${num(round(32 * (A / 1000) * f * f))} m/s²`),
          ],
          typed: { unit: "m/s²", hint: "First ω in radians a second. Then a = ω² x at the place where x is greatest. Mind the millimeters." },
          solution: [`One swing is 6.28 radians, so ω = 2π × ${f} = ${num(w, 4)} rad/s.`, "The acceleration is ω² x. It is greatest where x is greatest, at the far end.", `There x = ${num(A)} mm = ${m} m, so a = ${m} × ${num(w, 4)}² = ${num(a)} m/s².`],
          sense: `That is ${num(a / g, 2)} times the acceleration of falling, though the way is so short. Nothing loose could ride along on it.`,
          proof: () => { const x = (t: number) => (A / 1000) * Math.cos(2 * PI * f * t), h = 1e-3 / f; return Math.abs(x(h) - 2 * x(0) + x(-h)) / (h * h); },
        };
      }
      const side = r.chance(0.45), mu = side ? r.pick([0.2, 0.3, 0.4, 0.5, 0.6]) : 1, most = mu * g, M = num(most);
      const [thing2, where, base, amps, rates] = r.pick(side
        ? [["cup", "stands loose on a tray that a hand shakes", "tray", [5, 10, 20], [2, 3, 4, 5]], ["box", "lies loose on the floor of a truck that sways", "floor", [20, 30, 50, 80], [0.8, 1, 1.2, 1.5]], ["book", "lies loose on a shelf that an earthquake shakes", "shelf", [10, 20, 40], [1, 1.5, 2, 3]]] as [string, string, string, number[], number[]][]
        : [["coin", "lies loose on a plate that moves", "plate", [1, 2, 5, 10], [2, 3, 4, 5, 6, 8, 10]], ["grain of sand", "lies loose in the cone of a loudspeaker, and the cone moves", "cone", [0.1, 0.2, 0.3, 0.5], [20, 25, 30, 40, 50]], ["toy brick", "lies loose on a shaking table that moves", "table", [5, 10, 20, 30], [2, 3, 4, 5, 6]], ["nut", "lies loose on the lid of a running motor, and the lid moves", "lid", [0.2, 0.4, 0.5, 1], [12, 15, 20, 25, 30]]]);
      const ask = r.chance(0.5), A0 = r.pick(amps), f0 = r.pick(rates), w = ask ? 2 * PI * f0 : Math.sqrt(most / (A0 / 1000)), A = ask ? (most / (w * w)) * 1000 : A0, f = w / (2 * PI), end = `before the ${thing2} begins to ${side ? "slip" : "lift off"}`, inMm = (x: number) => `${num(x)} m, or ${num(x * 1000)} mm`;
      const limit = side ? `Only friction takes it along, and that can give at most ${num(mu)} × 9.8 = ${M} m/s².` : "Only gravity can pull it down, and that gives at most 9.8 m/s².";
      return {
        question: `A ${thing2} ${where} ${side ? "sideways" : "up and down"} like a block on a spring, ${ask ? `${often(f0)}` : `${num(A0)} mm away from its place of rest on each side`}.${side ? ` Friction can hold it with at most ${num(mu)} times its weight.` : ""} ${ask ? `How far may the ${base} move away from its place of rest, in millimeters,` : `How many times a second may the ${base} swing`} ${end}?`,
        right: { value: ask ? A : f, why: `The greatest acceleration is A ω². ${limit} ${ask ? `So A = ${M} / ${n4(w)}² = ${num(A / 1000)} m.` : `So ω = √(${M} / ${below(A0 / 1000)}) = ${n4(w)} rad/s, and that is ${num(f)} swings a second.`}` },
        wrong: ask ? [
          miss((most / (f0 * f0)) * 1000, `You used ${many(f0, "swing")} a second as ω. One swing is 6.28 radians.`, "turns-not-radians", `${M} / ${num(f0)}² = ${inMm(most / (f0 * f0))}`),
          miss((most / w) * 1000, "ω comes in as a square: once for the speed and once more for the acceleration.", "square-forgotten", `${M} / ${n4(w)} = ${inMm(most / w)}`),
          miss(2 * A, "That is the whole way from one end to the other. The question asks how far it may move away from rest.", "other-question", `2 × ${n4(A)} = ${num(2 * A)}`),
          ...(side ? [miss((g / (w * w)) * 1000, `You let the full 9.8 m/s² count, as for a thing that is lifted off. Sideways it is friction that takes the ${thing2} along, and that is only a part of the weight.`, "rule-out-of-place", `9.8 / ${n4(w)}² = ${inMm(g / (w * w))}`)] : []),
        ] : [
          miss(w, "That is ω, in radians a second. One swing is 6.28 radians.", "turns-not-radians", `√(${M} / ${below(A0 / 1000)}) = ${num(w)}`),
          miss((w * w) / (2 * PI), `A ω² = ${M} gives ω squared. The root is missing.`, "root-forgotten", `${M} / ${below(A0 / 1000)} = ${n4(w * w)}, and ${n4(w * w)} / (2π) = ${num((w * w) / (2 * PI))}`),
          miss(1 / f, "That is the time for one swing, in seconds. The question asks how many swings there are in a second.", "other-question", `2π / ${n4(w)} = ${num(1 / f)}`),
        ],
        typed: { unit: ask ? "mm" : "swings a second", hint: `Where in the swing is the acceleration greatest? And what is the largest acceleration that ${side ? "friction" : "gravity"} can give the ${thing2}?` },
        solution: [`The ${thing2} is not glued. ${limit}`, side ? `The ${base} turns around at the ends of its swing, and there it accelerates hardest: A ω². If this is more, the ${base} is pulled away under the ${thing2}.` : `On the way over the top the ${base} accelerates downward, hardest at the very top: A ω². If this is more, the ${base} drops away faster than the ${thing2} can fall.`, ask ? `So the limit is A ω² = ${M}, with ω = 2π × ${num(f0)} = ${num(w, 4)} rad/s.` : `So the limit is A ω² = ${M}, with A = ${num(A0 / 1000)} m. That gives ω² = ${num(w * w, 4)} and ω = ${num(w, 4)} rad/s.`, ask ? `A = ${M} / ${num(w * w, 4)} = ${num(A / 1000)} m, which is ${num(A)} mm.` : `One swing is 6.28 radians: ${num(w, 4)} / (2π) = ${num(f)} swings a second.`],
        sense: `How heavy the ${thing2} is makes no difference. The mass stands on both sides and cancels.`,
        // Two things side by side from the end of a swing: one gets the largest acceleration it can, the other goes with the support. After a moment they must have moved alike.
        proof: () => { const t = 1e-3 / w, moved = (a: number, p: number) => 2 * a * Math.sin((p * t) / 2) ** 2, can = (most * t * t) / 2; return ask ? solve((a) => moved(a, w) - can, 1e-7, 10) * 1000 : solve((p) => moved(A0 / 1000, p) - can, w / 10, w * 10) / (2 * PI); },
      };
    },
  },
  {
    id: "pace", name: "What sets the pace",
    spot: "Stiffness, mass or a length is given, and the question asks for ω, for the time of one swing, or how it changes. Pendulums, floating things and circuits belong here too.",
    teach: [
      "Hold a ruler at the edge of a table so that a part of it sticks out, and pluck it. With a short part it buzzes, with a long part it wobbles slowly. The short end is stiffer. Now stick a lump of clay to the tip: it gets slower, for there is more to move. Pluck it harder: it swings wider, and the note stays the same. So two things decide, how stiff and how heavy. How far does not.",
      "The two come together as a fraction, k/m: how many newtons pull on each kilogram for every meter it has strayed. With k = 50 N/m and m = 2 kg that is 25. The law a = −25 x is solved by a cosine whose pace, squared, is 25. So ω = 5 radians a second. One swing is 6.28 radians and takes 6.28 / 5 = 1.26 s.",
      "Then look for this law elsewhere. A pull of k x can have many names. For a small swing of a pendulum it is (m g/L) x, and the mass cancels: ω² = g/L. For the charge in a circuit, the coil plays the mass and the capacitor the spring. Find how large the pull is for each meter, divide by what has to be moved, take the root, and you know the pace.",
    ],
    see: {
      demo: { module: "oscillator", params: { springConstant: 20, mass: 1, damping: 0, displacement: 0.3 }, sliders: ["displacement", "mass", "springConstant"] },
      guess: "Release the block at 0.3 m and time a few swings. Then release it at 0.9 m, three times as far. Will a swing take three times as long, a bit longer, or just as long? After that go back to 0.3 m and take 4 kg instead of 1 kg.",
      saw: "From 0.3 m and from 0.9 m a swing takes the same 1.40 s. With four times the mass it takes 2.81 s, twice as long and not four times.",
    },
    plan: [
      "Find the pull for each meter from the place of rest. For a spring it is k.",
      "Divide it by the mass that moves, all of it. That is ω².",
      "Take the root to get ω, in radians a second.",
      "One swing takes 6.28 / ω. The number of swings in a second is ω / 6.28.",
      "Check: stiffer must be quicker, heavier must be slower.",
    ],
    say: {
      ask: "You pull the block twice as far. Why does a swing not take longer?",
      points: ["The way is twice as long", "But the pull is twice as strong at the start, and at every matching place", "So the speeds are twice as large all along", "Twice the way at twice the speed takes the same time"],
      model: "The block has twice as far to go, that is true. But a spring that is stretched twice as far pulls twice as hard. So the block picks up speed twice as fast, and at every matching point of the swing it is twice as quick. Twice the way at twice the speed takes exactly the same time.",
    },
    step: "The time for one swing",
    before: { lesson: "newtons-laws", what: "force is mass times acceleration, and the block on a spring in small steps" },
    make: (r, level): Made | null => {
      const time = (w2: number) => (2 * PI) / Math.sqrt(w2);
      if (level === 1) {
        if (r.chance(0.4)) {
          const kind = r.int(0, 2), T = r.pick(kind === 1 ? [1.8, 2, 2.2, 2.4, 2.5, 3] : [0.6, 0.8, 1.2, 1.5, 1.8, 2]), k = r.pick([2, 3, 4]), times = ["", "", "twice", "three times", "four times"][k];
          const [tell, ask] = [
            [`${r.pick(["A block on a spring", "A weight on a rubber band", "A toy bird on a spring"])} is pulled ${r.pick([2, 3, 4, 5])} cm from rest and let go. One full swing takes ${num(T)} s.`, `It is stopped, pulled ${times} as far and let go again. How long does a swing take now?`],
            [`A ${r.pick(["lamp", "bag", "wooden ball"])} hangs on a long cord and sways a little. One full swing takes ${num(T)} s.`, `Something ${times} as heavy is hung on the same cord, with its center at the same place. How long does a small swing take now?`],
            [`On the Earth a weight bobs on a spring, and one full swing takes ${num(T)} s.`, `An astronaut takes the spring and the weight to the Moon, where gravity is six times weaker. How long does a swing take there?`],
          ][kind], w2 = ((2 * PI) / T) ** 2;
          return {
            question: `${tell} ${ask}`,
            right: { value: T, why: ["How far it is pulled is not in the formula. It has farther to go, and it is faster by the same factor.", "The mass cancels. A heavier thing is pulled back harder and is harder to move, by the same factor.", "The pace comes from the stiffness and the mass, and both are the same on the Moon. Gravity only decides how far down it hangs."][kind] },
            wrong: [
              [miss(T * k, "It does have farther to go. But it is also pulled harder from the start, and it is faster all the way.", "far-takes-longer", `${num(T)} × ${k} = ${num(T * k)} s`), miss(T / k, "It does move faster, but it also has farther to go. The two just balance.", "one-part-only", `${num(T)} / ${k} = ${num(T / k)} s`), miss(T * Math.sqrt(k), "The root belongs to the mass and the stiffness. The distance does not come in at all.", "far-takes-longer", `${num(T)} × √${k} = ${num(T * Math.sqrt(k))} s`)],
              [miss(T * Math.sqrt(k), "That would be right for a spring. On a cord it is the weight itself that pulls back, so more mass brings more pull.", "drops-out", `${num(T)} × √${k} = ${num(T * Math.sqrt(k))} s`), miss(T * k, "Heavier is not slower here, because gravity pulls it back harder in the same measure.", "drops-out", `${num(T)} × ${k} = ${num(T * k)} s`), miss(T / Math.sqrt(k), "It is pulled harder, that is true. But there is also more to get moving.", "one-part-only", `${num(T)} / √${k} = ${num(T / Math.sqrt(k))} s`)],
              [miss(T * Math.sqrt(6), "That is right for a pendulum, where gravity does the pulling back. Here the spring does it.", "drops-out", `${num(T)} × √6 = ${num(T * Math.sqrt(6))} s`), miss(T * 6, "Weaker gravity does not slow it down. It is the spring that turns it around.", "drops-out", `${num(T)} × 6 = ${num(T * 6)} s`)],
            ][kind],
            typed: { unit: "s", hint: "Write down the formula for this swing, in letters. Is the thing that was changed in it?" },
            solution: [[`The law is m a = −k x, and it gives T = 2π √(m/k).`, "Neither the mass nor the stiffness was changed. The starting distance does not stand in the formula."], ["The pull back along the path is m g x/L, and the law is m a = −(m g/L) x. The mass stands on both sides and cancels.", "What is left is T = 2π √(L/g). Neither the length nor gravity was changed."], ["The weight swings about the place where the spring just holds it. Gravity is a steady pull, and it cancels against the stretch at that place.", "What is left is T = 2π √(m/k). The mass and the stiffness are the same on the Moon."]][kind].concat(`So one swing still takes ${num(T)} s.`),
            sense: ["This is what makes springs and pendulums good clocks.", "Children of all sizes swing at the same pace on equal swings.", "A pendulum clock would run slow on the Moon. A watch with a balance wheel and a spring would not."][kind],
            // Farther out. Or k times the pull on k times the mass. Or the same pull and mass, about a lower place of rest.
            proof: () => [oneSwing(w2, k), oneSwing((k * w2) / k), oneSwing(w2)][kind],
          };
        }
        const [thing, ms, ks] = r.pick([["A block on a smooth table is tied to a spring", [0.5, 0.8, 1, 1.5, 2, 3], [20, 32, 50, 80, 100, 200]], ["A bag of apples hangs on a kitchen spring scale", [0.5, 1, 1.5, 2, 3], [300, 400, 500, 800]], ["A baby bouncer hangs from a door frame by a spring, with the baby in it", [9, 10, 11, 12], [150, 200, 250, 300]], ["A small mirror sits on a thin metal strip that bends like a spring", [0.02, 0.05, 0.1], [40, 80, 200, 500]]] as const), m = r.pick(ms), k = r.pick(ks), w = Math.sqrt(k / m), T = (2 * PI) / w, pace = r.chance(0.5);
        return {
          question: `${thing}. The mass that swings is ${num(m)} kg, and the spring has a stiffness of ${num(k)} N/m. ${pace ? "What is ω, in radians a second?" : "How long does one full swing take?"}`,
          right: { value: pace ? w : T, why: `ω = √(${num(k)}/${num(m)}) = √${n4(k / m)} = ${num(w, pace ? 3 : 4)} rad/s.${pace ? "" : ` One swing takes 2π / ${n4(w)} = ${num(T)} s.`}` },
          wrong: pace ? [
            miss(k / m, "That is ω squared. The root is still missing.", "root-forgotten", `${num(k)} / ${num(m)} = ${num(k / m)}`),
            miss(1 / w, "The fraction is turned over. A stiffer spring has to make it quicker, so k belongs on top.", "upside-down", `√(${num(m)}/${num(k)}) = ${num(1 / w)}`),
            miss(w / (2 * PI), "That is the number of swings in a second. In radians it is 6.28 times as much.", "turns-not-radians", `${n4(w)} / (2π) = ${num(w / (2 * PI))}`),
          ] : [
            miss((2 * PI * m) / k, "The root is missing. m/k gives the square of a time.", "root-forgotten", `2π × ${num(m)} / ${num(k)} = ${num((2 * PI * m) / k)} s`),
            miss(2 * PI * w, "The fraction is turned over. A heavier block has to take longer, so m belongs on top here.", "upside-down", `2π × √(${num(k)}/${num(m)}) = ${num(2 * PI * w)} s`),
            miss(1 / w, "That is the time for one radian. A full swing is 6.28 of them.", "turns-not-radians", `1 / ${n4(w)} = ${num(1 / w)} s`),
            miss(w, "That is ω, the pace in radians a second. The question asks for the time of a full swing.", "other-question", `√(${num(k)}/${num(m)}) = ${num(w)}`),
          ],
          typed: { unit: pace ? "rad/s" : "s", hint: pace ? "ω² = k/m." : "First ω from ω² = k/m. Then see how long 6.28 radians take." },
          solution: [`For each meter from rest the spring pulls with ${num(k)} N, and it has ${num(m)} kg to move. So ω² = ${num(k)} / ${num(m)} = ${num(k / m, 4)}.`, `The root is ω = ${num(w, pace ? 3 : 4)} rad/s.`, ...(pace ? [] : [`One swing is 2π = 6.28 radians: T = 2π / ${num(w, 4)} = ${num(T)} s.`])],
          sense: pace ? `One swing takes 2π / ${n4(w)} = ${num(T, 2)} s.` : `That makes ${many(round(1 / T, 2), "swing")} in a second.`,
          proof: () => { const t = oneSwing(k / m); return pace ? (2 * PI) / t : t; },
        };
      }
      if (level === 2) {
        const [tell, ask, unit, starts, up, ks] = r.pick([
          ["An empty truck sways on its springs, one sway in # s. With its load it has @ the mass.", "How long does one sway take now?", "s", [0.4, 0.5, 0.6, 0.7], 1, [2, 2.25, 3, 4]],
          ["A block on a spring needs # s for one swing. The spring is taken away, and one that is @ as stiff is put in its place.", "How long does a swing take now?", "s", [0.9, 1.2, 1.5, 1.8, 2.4], -1, [2, 2.25, 4, 5, 9]],
          ["A lamp on a cord sways slowly, one full swing in # s. The cord is made @ as long.", "How long does a small swing take now?", "s", [1, 1.2, 1.5, 1.6], 1, [2, 2.25, 3, 4]],
          ["In an old radio the charge in a circuit swings # million times a second. A knob turns the plates of the capacitor, and its capacitance becomes @ as large.", "How many million times a second does the charge swing now?", "million", [1.2, 1.5, 1.8, 2.4, 3], -1, [2, 2.25, 3, 4, 6.25]],
          ["In a circuit the charge swings # thousand times a second. The coil is replaced by one that resists changes of the current @ as much.", "How many thousand times a second does the charge swing now?", "thousand", [12, 15, 18, 30], -1, [2, 4, 5, 6.25, 9]],
          ["A bird sits on a thin twig, and they bob # times a second. Another bird lands beside it, and now @ as much mass is bobbing on the twig.", "How many times a second does it bob now?", "times a second", [1.5, 2, 2.4, 3], -1, [2, 2.25, 3]],
        ] as const), k = r.pick(ks), K = num(k), v = r.pick(starts), out = v * k ** (up / 2), way = up > 0 ? "×" : "/", mass = /mass|coil/.test(tell), stiff = /stiff/.test(tell), says = stiff ? "The stiffness stands on top in ω² = k/m." : /coil/.test(tell) ? "The coil plays the part of the mass, so it stands below in ω²." : mass ? "The mass stands below in ω² = k/m." : /cord/.test(tell) ? "For a pendulum ω² = g/L, so the length stands below." : "A larger capacitance pushes back less, like a softer spring, so it stands below in ω².";
          return {
            question: `${tell.replace("#", num(v)).replace("@", k === 2 ? "twice" : `${K} times`)} ${ask}`,
            right: { value: out, why: `${says} With a factor of ${K} there, the pace changes by √${K} = ${n4(Math.sqrt(k))}: ${num(v)} ${way} ${n4(Math.sqrt(k))} = ${num(out)}.` },
            wrong: [
              miss(v * k ** up, `The square root is missing. A factor of ${K} in ω² changes the pace only by √${K}.`, "root-forgotten", `${num(v)} ${way} ${K} = ${num(v * k ** up)}`),
              miss(v * k ** (-up / 2), "The change goes the other way. Ask first in words whether it must get quicker or slower.", "upside-down", `${num(v)} ${up > 0 ? "/" : "×"} ${n4(Math.sqrt(k))} = ${num(v * k ** (-up / 2))}`),
              miss(Math.sqrt(k), "That is only the factor by which it changes. The old number still has to be multiplied or divided by it.", "other-question", `√${K} = ${num(Math.sqrt(k))}`),
            ],
            typed: { unit, hint: "Where does the changed thing stand in ω²: on top or below? And what does the square root do to the factor?" },
            solution: [`${says}`, stiff ? `ω² becomes ${K} times as large, so ω becomes √${K} = ${num(Math.sqrt(k), 4)} times as large. It swings faster.` : `So ω² is divided by ${K}, and ω is divided by √${K} = ${num(Math.sqrt(k), 4)}. It swings more slowly.`, `${unit === "s" ? "The time for one swing" : "The number of swings"} goes from ${num(v)} to ${num(v)} ${way} ${num(Math.sqrt(k), 4)} = ${num(out)}.`],
            sense: `${stiff ? "Stiffer is quicker" : mass ? "More to move is slower" : /cord/.test(tell) ? "A long pendulum is slow" : "A softer spring is slower"}. And because of the root, the change is smaller than the factor ${K} itself.`,
            // Two swings side by side, one with the old pull and one with the new, both timed in small steps.
            proof: () => { const [a, b] = [oneSwing(4), oneSwing(stiff ? 4 * k : 4 / k)]; return unit === "s" ? (v * b) / a : (v * a) / b; },
          };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const M = r.pick([900, 1000, 1200, 1400, 1600]), m = r.pick([150, 200, 250, 300, 350]), d = r.pick([0.02, 0.025, 0.03, 0.04, 0.05]), k = (m * g) / d, T = time(k / (M + m));
        if (T < 0.5 || T > 1.5) return null;
        return {
          question: `When ${m < 200 ? "two" : m < 300 ? "three" : "four"} people with ${m} kg in all get into a car of ${num(M)} kg, it sinks by ${num(d * 100)} cm. How long does one bounce of the car take with the people in it? Leave out the shock absorbers.`,
          right: { value: T, why: `The springs take ${num(m * g)} N for ${num(d)} m, so k = ${n4(k)} N/m. All of the ${num(M + m)} kg bounce: 2π × √(${num(M + m)}/${n4(k)}) = ${num(T)} s.` },
          wrong: [
            miss(time(k / M), "The people bounce along with the car. Their mass belongs to it as well.", "one-part-only", `2π × √(${num(M)}/${n4(k)}) = ${num(time(k / M))} s`),
            miss(time(k / m), "That is the bounce of the people alone on these springs. The car itself is most of what has to move.", "one-part-only", `2π × √(${m}/${n4(k)}) = ${num(time(k / m))} s`),
            miss((2 * PI * (M + m)) / k, "The root is missing.", "root-forgotten", `2π × ${num(M + m)} / ${n4(k)} = ${num((2 * PI * (M + m)) / k)}`),
            miss(time(((M + m) * g) / d / (M + m)), "You took the whole weight for the sinking. But the car had sunk under its own weight before. The extra centimeters come from the people alone.", "rule-out-of-place", `k = ${num(M + m)} × 9.8 / ${num(d)} = ${n4(((M + m) * g) / d)} N/m`, `2π × √(${num(M + m)}/${n4(((M + m) * g) / d)}) = ${num(time(((M + m) * g) / d / (M + m)))} s`),
          ],
          typed: { unit: "s", hint: "What force made it sink, and how far? That gives the stiffness. Then ask what has to bounce." },
          solution: [`The people add a weight of ${m} × 9.8 = ${num(m * g)} N, and the springs give by ${num(d)} m. So k = ${num(m * g)} / ${num(d)} = ${n4(k)} N/m.`, `Everything bounces together: ${num(M)} + ${m} = ${num(M + m)} kg.`, `ω² = ${n4(k)} / ${num(M + m)} = ${num(k / (M + m), 4)}, so ω = ${num(Math.sqrt(k / (M + m)), 4)} rad/s.`, `T = 2π / ${num(Math.sqrt(k / (M + m)), 4)} = ${num(T)} s.`],
          sense: "About one bounce a second is what engineers choose for cars. It is close to the up and down of walking, which people are used to.",
          proof: () => oneSwing(k / (M + m), 0.05),
        };
      }
      if (kind === 1) {
        const [tell, ds, what] = r.pick([["A weight is hung on a light spring, and the spring gets # cm longer until the weight is at rest.", [2, 4, 5, 8, 10, 12, 15, 20, 25], "the spring gives"], ["An upright wooden pole floats in still water, with # cm of it below the surface.", [40, 50, 60, 80, 100, 120, 150], "it sits deep"], ["A thick book is laid on a soft foam mat and sinks in by # cm.", [1, 1.5, 2, 3], "the mat gives"]] as const), d = r.pick(ds) / 100, T = 2 * PI * Math.sqrt(d / g), pole = tell.includes("pole");
        return {
          question: `${tell.replace("#", num(d * 100))} It is pushed down a little and let go. How long does one full swing up and down take? ${pole ? "Leave out the water that is dragged along." : "Leave out all rubbing."}`,
          right: { value: T, why: `At rest k d = m g, so m/k = d/g. Then T = 2π × √(${num(d)}/9.8) = ${num(T)} s, without knowing k or m.` },
          wrong: [
            miss(T / (2 * PI), "That is the time for one radian. A full swing is 6.28 of them.", "turns-not-radians", `√(${num(d)}/9.8) = ${num(T / (2 * PI))} s`),
            miss((2 * PI * d) / g, "The root is missing.", "root-forgotten", `2π × ${num(d)} / 9.8 = ${num((2 * PI * d) / g)}`),
            miss(2 * PI * Math.sqrt(g / d), "The fraction is turned over. If it gives a lot, it is soft, and soft must be slow.", "upside-down", `2π × √(9.8/${num(d)}) = ${num(2 * PI * Math.sqrt(g / d))}`),
            miss(4 * Math.sqrt((2 * d) / g), "That is four times the fall through this distance. Falling has a steady pull. Here the pull changes on the way.", "steady-pull", `4 × √(2 × ${num(d)} / 9.8) = ${num(4 * Math.sqrt((2 * d) / g))} s`),
          ],
          typed: { unit: "s", hint: `At rest the upward push just holds the weight. Write that with k, ${pole ? "the depth" : "the distance"} and m g, and look for k/m.` },
          solution: [pole ? "The water pushes up in proportion to the depth of the pole, like a spring with some stiffness k." : `The upward push grows with how far ${what}, so there is some stiffness k.`, `At rest it just carries the weight: k × ${num(d)} = m × 9.8. So k/m = 9.8 / ${num(d)} = ${num(g / d, 4)}. That is all we need.`, `ω = √${num(g / d, 4)} = ${num(Math.sqrt(g / d), 4)} rad/s, and T = 2π / ${num(Math.sqrt(g / d), 4)} = ${num(T)} s.`],
          sense: `It is the time of a small swing of a pendulum ${num(d)} m long. The two laws are the same, with d in place of L.`,
          // Give it 3 kg, let gravity and the push work together, and time it about its place of rest.
          proof: () => { const k = (3 * g) / d; return 4 * moving({ x: 1.02 * d }, (b) => [g - (k * b.x) / 3, 0], (b) => b.x <= d, Math.sqrt(d / g) / 3000).t; },
        };
      }
      const k1 = r.pick([20, 30, 40, 60, 80, 100]), k2 = r.pick([20, 30, 50, 60, 90, 120]), m = r.pick([0.5, 0.8, 1, 1.5, 2]), row = r.chance(0.5), k = row ? (k1 * k2) / (k1 + k2) : k1 + k2, no = row ? k1 + k2 : (k1 * k2) / (k1 + k2);
      return {
        question: `Two springs have stiffnesses of ${k1} and ${k2} N/m. ${row ? `They are hooked together end to end, one after the other, and a block of ${num(m)} kg is tied to the last end.` : `They pull side by side on the same block of ${num(m)} kg, so that both are stretched by the same amount.`} How long does one full swing take?`,
        right: { value: time(k / m), why: `${row ? `In a row both feel the same pull, and their stretches add: 1/${k1} + 1/${k2} m for each newton, so k = ${n4(k)} N/m.` : `Side by side the pulls add: k = ${k1} + ${k2} = ${k} N/m.`} Then T = 2π × √(${num(m)}/${n4(k)}) = ${num(time(k / m))} s.` },
        wrong: [
          miss(time(no / m), row ? "The stiffnesses add only side by side. In a row each spring stretches as if it were alone, so the whole is softer than either one." : "That is right for springs in a row. Side by side each has to be stretched, so the pair is stiffer than either one.", "upside-down", `k = ${n4(no)} N/m`, `2π × √(${num(m)}/${n4(no)}) = ${num(time(no / m))} s`),
          miss(time(k1 / m), "You used the first spring alone. The other one takes part as well.", "one-part-only", `2π × √(${num(m)}/${k1}) = ${num(time(k1 / m))} s`),
          miss(time(k2 / m), "You used the second spring alone. The other one takes part as well.", "one-part-only", `2π × √(${num(m)}/${k2}) = ${num(time(k2 / m))} s`),
          miss((2 * PI * m) / k, "The root is missing.", "root-forgotten", `2π × ${num(m)} / ${n4(k)} = ${num((2 * PI * m) / k)}`),
        ],
        typed: { unit: "s", hint: "Pull the block out by one meter in your mind. How much force does that take with both springs?" },
        solution: [row ? "In a row the same force runs through both springs, and each one stretches by itself." : "Pull the block out by some distance x. Both springs are stretched by x, and both pull back.", row ? `One newton stretches them by 1/${k1} + 1/${k2} = ${num(1 / k, 4)} m together. So the pair has a stiffness of ${num(k, 4)} N/m.` : `Together they pull with ${k1} x + ${k2} x, so the pair has a stiffness of ${k} N/m.`, `ω = √(${num(k, 4)}/${num(m)}) = ${num(Math.sqrt(k / m), 4)} rad/s, and T = 2π / ${num(Math.sqrt(k / m), 4)} = ${num(time(k / m))} s.`],
        sense: row ? "The pair is softer than the softer spring, so it swings more slowly than either one alone would. It does." : "The pair is stiffer than the stiffer spring, so it swings more quickly than either one alone would. It does.",
        // In a row the joint between the springs settles where both pull alike. Find it by halving, then follow the block.
        proof: () => { const at = row ? solve((j) => k1 * j - k2 * (1 - j), 0, 1) : 1; return oneSwing((row ? k1 * at : k1 + k2) / m); },
      };
    },
  },
  {
    id: "circle-shadow", name: "The shadow of a circle",
    spot: "Something goes around and you see it from the side, or you are asked where a swinging thing is at some time, or how long it spends in some part of its way.",
    teach: [
      "Fix a bottle cap to the rim of a turntable and look at it from the side, with your eye level with the table. The cap runs to and fro. In the middle it races past, and at the ends it seems to hang. Yet the turntable turns quite evenly. This is the motion of a block on a spring, and it is easier to work out on the circle.",
      "On the circle one thing grows evenly: the angle. In the time t it grows to ω t radians, and in a full swing to 6.28. The place is the cosine of it: x = A cos ω t. After a sixth of the swing the angle is 60 degrees, and the cosine is a half. So the first half of the way in takes a sixth of the swing, and the second half takes only a twelfth.",
      "The top speed comes for free. In the middle the ball runs straight across your view, so its shadow is as fast as the ball itself. The ball goes around 2π A in the time T, so the top speed is 2π A/T, which is A ω.",
    ],
    see: {
      demo: { plot: "shmrates" },
      guess: "Set ω to 0.5 and watch the position. It begins at 1 and reaches zero after 3.1 s. Where will it be after half of that time, near 1.6 s: at 0.5, above it, or below it? And when does it pass 0.5?",
      saw: "Near 1.6 s it is still at about 0.7. It passes 0.5 only a little after 2 s, when two thirds of the time are over. It starts slowly and then hurries, so the curve is flat at the top and steep where it crosses zero.",
    },
    plan: [
      "Draw the circle: its radius is the amplitude A, and it is run through once in the time T.",
      "The angle after a time t is 6.28 × t/T, in radians.",
      "Place: A times the cosine, if the clock starts at the far end.",
      "Backward from a place to a time: which angle has this cosine? What share of the full circle is it?",
      "Top speed: once around the circle in the time T.",
    ],
    say: {
      ask: "Nothing goes around inside a spring. What is the circle good for?",
      points: ["A ball going evenly around a circle has a shadow that obeys the law of the spring", "The circle is easy: its angle grows evenly", "So place, speed and times can be read off from it", "It is a tool for counting, not something in the spring"],
      model: "Inside the spring nothing turns, that is right. But if I watch a ball that goes evenly around a circle from the side, its shadow moves just like the block. The circle is easier to work with, because the angle grows evenly in time. So I borrow it, work with the angle, and read off the shadow. That is also why ω is counted in radians.",
    },
    step: "Where a circle comes in",
    before: { lesson: "vectors", what: "the parts of a slanted arrow, and motion around a circle" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [name, far, hours] = r.pick([["Io", 422, 42.5], ["Europa", 671, 85.2], ["Ganymede", 1070, 172], ["Callisto", 1883, 400]] as const);
        const [tell, As, Ts, len, unit] = r.pick([
          ["A pedal goes around in a circle with a radius of # cm, once in @ s. Seen from behind the bicycle it only moves up and down.", [16, 17, 18], [0.6, 0.75, 0.8, 1, 1.2], "cm", "cm/s"],
          [`Jupiter's moon ${name} goes around in a circle with a radius of # thousand km, once in @ hours. From the Earth we see the circle from the side, so ${name} swings to and fro beside Jupiter.`, [far], [hours], "thousand km", "thousand km an hour"],
          ["A gondola of a Ferris wheel goes around in a circle with a radius of # m, once in @ s. The low evening sun throws its shadow on a wall, where it moves up and down.", [8, 10, 12, 15, 20, 25], [40, 50, 60, 80, 100, 120], "m", "m/s"],
          ["A pin on a turning wheel is # cm from the center and goes around once in @ s. It slides in a slot and moves a rod to and fro, just like its shadow.", [2, 3, 4, 5, 6, 8], [0.2, 0.25, 0.4, 0.5, 0.8, 1.6], "cm", "cm/s"],
          ["A toy duck stands on the rim of a turntable, # cm from the middle. The turntable goes around once in @ s. Someone looks at it from the side and sees it go to and fro.", [10, 12, 14, 15], [1.8, 2, 3, 4, 5], "cm", "cm/s"],
        ] as const), A = r.pick(As), T = r.pick(Ts), v = (2 * PI * A) / T, moon = tell.includes("Jupiter");
        return {
          question: `${tell.replace("#", num(A)).replace("@", num(T))} What is the greatest speed of this motion?`,
          right: { value: v, why: `In the middle it is as fast as on the circle: 2π × ${num(A)} / ${num(T)} = ${num(v)} ${unit}.` },
          wrong: [
            miss((4 * A) / T, `You spread the way evenly: four times ${num(A)} ${len} in one swing. That gives the average speed. It is slower than this at the ends and faster in the middle.`, "moves-evenly", `4 × ${num(A)} / ${num(T)} = ${num((4 * A) / T)}`),
            miss(A / T, "Once around is not one radius. It is 6.28 of them.", "turns-not-radians", `${num(A)} / ${num(T)} = ${num(A / T)}`),
            miss((4 * PI * PI * A) / (T * T), "That is A ω², the greatest acceleration. For the speed ω comes in only once.", "other-question", `ω = 2π / ${num(T)} = ${n4((2 * PI) / T)}`, `${num(A)} × ${n4((2 * PI) / T)}² = ${num((4 * PI * PI * A) / (T * T))}`),
          ],
          typed: { unit, hint: "Where on the circle does it move straight across your view? How fast does it go around?" },
          solution: [`Once around is 2π × ${num(A)} = ${num(2 * PI * A, 4)} ${len}, and that takes ${num(T)} ${moon ? "hours" : "s"}. So on the circle it always moves at ${num(2 * PI * A, 4)} / ${num(T)} = ${num(v)} ${unit}.`, "Seen from the side, we see all of this speed only where it moves straight across our view. That is in the middle of the swing.", "Anywhere else a part of the motion is toward us or away from us, and we do not see that part."],
          sense: `The average speed is ${num((4 * A) / T)} ${unit}. The greatest one has to be more than that.`,
          proof: () => { let most = 0; const x = (t: number) => A * Math.cos((2 * PI * t) / T); for (let i = 0; i < 2000; i++) most = Math.max(most, Math.abs(x(((i + 1) / 2000) * T) - x((i / 2000) * T)) / (T / 2000)); return most; },
        };
      }
      if (level === 2) {
        const [thing, As, Ts, len] = r.pick([["A block on a spring", [4, 5, 6, 8, 10, 12], [1.2, 1.5, 2, 2.5, 3], "cm"], ["The top of a tall tower in the wind", [10, 15, 20, 30], [5, 6, 8, 10], "cm"], ["A child on a swing", [40, 60, 80, 90], [2.5, 2.8, 3, 3.2], "cm"], ["The bob of a grandfather clock", [4, 5, 6, 8], [2], "cm"]] as const), A = r.pick(As), T = r.pick(Ts), share = r.int(6, 47) / 100, t = Number((share * T).toPrecision(2)), q = (2 * PI * t) / T, x = A * Math.cos(q), angle = num(q, 5);
        if (Math.abs(x) < 0.12 * A || Math.abs(Math.cos(q) - (1 - (4 * t) / T)) < 0.05) return null;
        const place = (n: number) => `${num(n)} ${len}`, own = (n: number, why: string, mistake: string, ...work: string[]) => ({ ...miss(n, why, mistake, ...work), text: place(n) });
        return {
          question: `${thing} swings ${num(A)} ${len} to each side, once to and fro in ${num(T)} s. Now it is at the far end, at +${num(A)} ${len}. Where is it ${num(t)} s later?`,
          right: { text: place(x), value: x, why: `The angle is 2π × ${num(t)} / ${num(T)} = ${angle} radians, and ${num(A)} × cos ${angle} = ${num(x)} ${len}.` },
          wrong: [
            own(A * (1 - (4 * t) / T), "You let it move evenly. But it starts slowly, is fastest in the middle and slow again at the other end.", "moves-evenly", `In a quarter swing, ${num(T / 4)} s, it covers ${num(A)} ${len}`, `${num(A)} × (1 − ${num(t)} / ${num(T / 4)}) = ${num(A * (1 - (4 * t) / T))}`),
            own(A * Math.cos(q * RAD), "The calculator took the angle for degrees. It is in radians.", "turns-not-radians", `cos of ${angle}° = ${num(Math.cos(q * RAD), 4)}`, `${num(A)} × ${num(Math.cos(q * RAD), 4)} = ${num(A * Math.cos(q * RAD))}`),
            own(-x, "The size is right, and the side is wrong. It starts on the plus side and reaches the middle after a quarter of the swing.", "lost-sign", `−${num(A)} × cos ${angle} = ${num(-x)}`),
            own(A * Math.cos(t / T), "The time divided by the time of a swing counts swings. The cosine needs radians, and a swing has 6.28 of them.", "turns-not-radians", `${num(A)} × cos ${n4(t / T)} = ${num(A * Math.cos(t / T))}`),
          ],
          solution: [`One swing is a full circle of 6.28 radians. In ${num(t)} s the angle grows to 2π × ${num(t)} / ${num(T)} = ${angle} radians, or ${num(q / RAD)} degrees.`, `It started at the far end, so the place is the cosine: x = ${num(A)} × cos ${angle}.`, `cos ${angle} = ${num(Math.cos(q), 4)}, with the calculator set to radians. So x = ${num(x)} ${len}.`],
          sense: `${num(t)} s is ${t < T / 4 ? "less" : "more"} than a quarter of the swing, ${num(T / 4)} s. So it is ${t < T / 4 ? "still on the side where it began" : "already on the other side"}.`,
          proof: () => later(((2 * PI) / T) ** 2, A, 0, t).x,
        };
      }
      const [tell, asks, As, Ts, unit, len] = r.pick([
        ["In a harbor the water rises and falls with the tide like a slow swing, # m above and below its middle height. From one high tide to the next it takes @ hours.", "A ship can pass the bar at the entrance only while the water is at least ! m above its middle height. For how many hours around each high tide is that?", [2, 2.5, 3, 4, 5], [12.4], "hours", "m"],
        ["On a clear day the temperature goes up and down nearly like a slow swing, # degrees above and below the average, once in @ hours.", "For how many hours is it more than ! degrees warmer than the average?", [4, 5, 6, 8, 10], [24], "hours", "degrees"],
        ["A gate of a mini golf course swings to and fro like a pendulum, # cm to each side of the middle, once in @ s.", "The ball can pass on the left while the gate is more than ! cm to the right. For how many seconds in each swing is that?", [20, 30, 40, 50], [2, 2.5, 3, 4], "s", "cm"],
        ["A crane swings a load to and fro, # m to each side, once in @ s.", "The driver sees it past a wall only while it is more than ! m to the left. For how many seconds in each swing is that?", [1.5, 2, 2.5, 3], [6, 7, 8, 9], "s", "m"],
      ] as const), A = r.pick(As), T = r.pick(Ts), c = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]), at = Number((c * A).toPrecision(3)), half = Math.acos(at / A), t = (T * half) / PI;
      if (len === "degrees" && at === 1) return null;
      return {
        question: `${tell.replace("#", num(A)).replace("@", num(T))} ${asks.replace("!", num(at))}`,
        right: { value: t, why: `On the circle the limit lies at the angle whose cosine is ${num(at)} / ${num(A)} = ${num(at / A)}, that is ${num(half / RAD)} degrees, before and after the farthest point. So it is ${num((2 * half) / RAD)} of 360 degrees, or ${num(t)} ${unit}.` },
        wrong: [
          miss((T / 2) * (1 - at / A), "You let it move evenly. But near the farthest point it is slow, so it stays there longer than that.", "moves-evenly", `Half a swing, ${num(T / 2)} ${unit}, times the share ${num(1 - at / A)} of the way: ${num((T / 2) * (1 - at / A))}`),
          miss(t / 2, "That is the time from the limit to the farthest point. It also has to come back to the limit.", "one-part-only", `${n4(half / RAD)} / 360 × ${num(T)} = ${num(t / 2)}`),
          miss(T - t, "That is the rest of the time, while it is on the other side of the limit.", "other-question", `${num(T)} − ${n4(t)} = ${num(T - t)}`),
        ],
        typed: { unit, hint: "Draw the circle and mark the limit. Which angle has this cosine? The part of the circle beyond it is run through evenly." },
        solution: [`Take the swing as the shadow of a ball on a circle with a radius of ${num(A)} ${len}. The ball goes around evenly in ${num(T)} ${unit}.`, `The shadow is at the limit when ${num(A)} × cos θ = ${num(at)}. So cos θ = ${num(at / A, 4)}, and θ = ${num(half / RAD, 4)} degrees, before and after the farthest point.`, `So between these two places lies twice this angle, ${num((2 * half) / RAD, 4)} degrees of the circle.`, `That is ${num((2 * half) / RAD, 4)} / 360 of ${num(T)} ${unit}: ${num(t)} ${unit}.`],
        sense: `The limit cuts off only ${num((1 - at / A) * 50, 2)} percent of the whole way, but ${num((t / T) * 100, 2)} percent of the time. A swing lingers at its ends.`,
        // Run through one swing in many small moments and count those beyond the limit.
        proof: () => { let count = 0; const N = 20000; for (let i = 0; i < N; i++) if (A * Math.cos((2 * PI * (i + 0.5)) / N) > at) count++; return (count / N) * T; },
      };
    },
  },
  {
    id: "start", name: "The start decides the rest",
    spot: "Something begins to swing from a certain place and with a certain speed, or gets a shove or a knock, and you are asked how far it will go or where it will be.",
    teach: [
      "Once a block swings on its spring, there is nothing left to decide. The law fixes the pace. All that you can choose is the very beginning: where you put it, and how fast you send it off. These two numbers settle the whole future.",
      "Each of the two makes a swing of its own. Put it at 3 cm and let go: that is a cosine that gets out to 3 cm. Leave it at its place of rest and give it a shove: that is a sine, and how far it gets depends on the shove and on the spring. A quick spring turns it around soon. The distance is v₀/ω.",
      "Do both at once, and both swings are there together. But they are out of step by a quarter of a swing, so on the circle they are two arrows at a right angle. With 3 cm from the place and 4 cm from the shove, the block gets out to 5 cm.",
      "The energies tell the same story without a circle. ½ k x₀² sits in the spring at the start, and ½ m v₀² in the motion. At the far end all of it is in the spring, as ½ k A². Divide by ½ k: A² = x₀² + (v₀/ω)².",
    ],
    see: {
      demo: { plot: "shmstart" },
      guess: "Set the start to 1.5 cm and the velocity to 4 cm/s. This block has ω = 2 radians a second. How far out will it get: 5.5 cm, 3.5 cm or 2.5 cm? And will it go farther if you shove it with −4 cm/s, back toward rest?",
      saw: "It gets out to 2.5 cm: the shove is good for 4 / 2 = 2 cm, and 1.5 and 2 at a right angle make 2.5. With −4 it is 2.5 cm as well. It only passes through the middle first and comes to the other side.",
    },
    plan: [
      "Write down x₀ and v₀, the place and the speed at the start.",
      "Find ω, and turn the speed into its distance v₀/ω.",
      "Square both, add, and take the root. That is A.",
      "For a place at a later time: x = x₀ cos ω t + (v₀/ω) sin ω t.",
      "After a knock, first find the new speed and the new ω. Then begin as above.",
    ],
    say: {
      ask: "You shove a block toward its place of rest instead of away from it, just as hard. Why does it get just as far out?",
      points: ["The energy at the start is the same", "It is in the place and in the size of the speed, not in its direction", "All of it must be in the spring at the far end", "It only takes the way through the middle first"],
      model: "At the start it has some energy in the spring and some in its motion. The energy of motion is ½ m v², and that does not ask which way it moves. So the total is the same for both shoves. At the far end all of it is in the spring, and that settles how far out it gets. Shoved toward rest, it runs through the middle first and gets just as far on the other side.",
    },
    step: "The start decides the rest",
    before: { lesson: "work", what: "the energy ½ m v² and the energy stored in a spring" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const thing = r.pick(["A block on a spring", "A weight on a rubber band", "A child on a swing", "A ball on a long cord", "A toy boat on a spring"]), big = /child/.test(thing), w = r.pick(big ? [2, 2.2, 2.5] : /cord/.test(thing) ? [1.5, 2, 2.5] : /rubber/.test(thing) ? [6, 8, 10, 12] : [2, 2.5, 4, 5, 6, 8, 10]), v = r.pick(big ? [100, 120, 150, 180, 200] : [10, 15, 20, 24, 30, 40, 50, 60]), A = v / w;
        if (A > (big ? 100 : 25) || A < 1.5) return null;
        return {
          question: `${thing} is at its place of rest, with ω = ${num(w)} rad/s. A short shove gives it a speed of ${v} cm/s. How far out does it swing?`,
          right: { value: A, why: `It starts at x₀ = 0, so only the shove counts: A = v₀/ω = ${v} / ${num(w)} = ${num(A)} cm.` },
          wrong: [
            miss(v, "That is the speed. How far it gets with it depends on how soon it is turned around.", "speed-is-no-distance", `${v} cm/s, so ${v} cm`),
            miss(v * w, "A quicker pace turns it around sooner, so a larger ω must make the way shorter.", "upside-down", `${v} × ${num(w)} = ${num(v * w)}`),
            miss((v / w) * 2 * PI, "In the time of a whole swing it would get so far, if nothing slowed it down.", "moves-evenly", `One swing takes 2π / ${num(w)} = ${n4((2 * PI) / w)} s, and ${v} × ${n4((2 * PI) / w)} = ${num((v / w) * 2 * PI)}`),
          ],
          typed: { unit: "cm", hint: "The start is x₀ = 0 with the speed v₀. Which of the two parts of the swing is there, the cosine or the sine?" },
          solution: ["It starts in the middle, so the part x₀ cos ω t is zero. The motion is a pure sine.", `The shove is right in the middle, so ${v} cm/s is its top speed. The top speed is A ω.`, `A = ${v} / ${num(w)} = ${num(A)} cm.`],
          sense: `Check the units: cm/s divided by "per second" leaves cm.`,
          proof: () => farthest(w * w, 0, v),
        };
      }
      const [x0, y0, a0] = r.pick(TRIPLES), who = r.pick(PEOPLE);
      if (level === 2) {
        const w = r.pick([2, 3, 4, 5, 6, 8, 10]), k = r.pick([1, 2]), [x, y, A] = [x0 * k, y0 * k, a0 * k], v = y * w, back = r.chance(0.5), want = r.chance(0.35);
        if (A > 30) return null;
        const given = r.chance(0.5), pace = given ? `A block on a spring has ω = ${w} rad/s.` : `A block of 0.5 kg is tied to a spring with a stiffness of ${num(w * w * 0.5)} N/m.`, first = given ? `ω = ${w} rad/s is given.` : `ω² = ${num(w * w * 0.5)} / 0.5 = ${w * w}, so ω = ${w} rad/s.`;
        if (want) return {
          question: `${pace} ${who} pulls it ${num(x)} cm out and wants it to swing out to ${num(A)} cm. How fast must it be sent off?`,
          right: { value: v, why: `A² = x₀² + (v₀/ω)², so v₀/ω = √(${num(A)}² − ${num(x)}²) = ${num(y)} cm, and v₀ = ${num(y)} × ${w} = ${num(v)} cm/s.` },
          wrong: [
            miss((A - x) * w, "You took the missing distance as a plain difference. The two parts are out of step, so their squares add, not they themselves.", "arrows-as-numbers", `(${num(A)} − ${num(x)}) × ${w} = ${num((A - x) * w)}`),
            miss(y, "That is the distance the shove must be good for. Multiply it by ω to get the speed.", "other-question", `√(${num(A)}² − ${num(x)}²) = ${num(y)}`),
            miss(A * w, "That would be the speed for a start in the middle. Here a part of the energy is in the spring already.", "one-part-only", `${num(A)} × ${w} = ${num(A * w)}`),
          ],
          typed: { unit: "cm/s", hint: "Draw the right triangle: one short side is x₀, the long side is A. The other short side is v₀/ω." },
          solution: [first, `The amplitude is the long side of a right triangle with the short sides x₀ and v₀/ω.`, `(v₀/ω)² = ${num(A)}² − ${num(x)}² = ${num(A * A)} − ${num(x * x)} = ${num(y * y)}, so v₀/ω = ${num(y)} cm.`, `v₀ = ${num(y)} × ${w} = ${num(v)} cm/s, in either direction.`],
          sense: "The direction makes no difference to how far it gets, for the energy of motion does not ask for it.",
          proof: () => solve((q) => farthest(w * w, x, q) - A, 0, 3 * A * w),
        };
        return {
          question: `${pace} ${who} holds it ${num(x)} cm from rest and sends it off at ${num(v)} cm/s, ${back ? "back toward rest" : "away from rest"}. How far from rest will it get at the most?`,
          right: { value: A, why: `v₀/ω = ${num(v)} / ${w} = ${num(y)} cm, and √(${num(x)}² + ${num(y)}²) = ${num(A)} cm.` },
          wrong: [
            miss(x + y, "You added the two parts plainly. They are out of step by a quarter of a swing, like two arrows at a right angle.", "arrows-as-numbers", `${num(x)} + ${num(y)} = ${num(x + y)} cm`),
            miss(Math.hypot(x, v), "The speed went in as if it were a distance. Divide it by ω first.", "speed-is-no-distance", `√(${num(x)}² + ${num(v)}²) = ${num(Math.hypot(x, v))}`),
            miss(x, "So far it would get without a shove. The speed brings in more energy.", "one-part-only", `It starts at ${num(x)} cm, so it swings ${num(x)} cm.`),
            miss(y, "So far it would get with this shove from the middle. But it starts outside, with energy in the spring already.", "one-part-only", `${num(v)} / ${w} = ${num(y)} cm`),
          ],
          typed: { unit: "cm", hint: "Work out v₀/ω first. Then A = √(x₀² + (v₀/ω)²)." },
          solution: [first, `The shove is good for v₀/ω = ${num(v)} / ${w} = ${num(y)} cm.`, `The part from the place and the part from the shove are a quarter swing out of step, so their squares add: ${num(x)}² + ${num(y)}² = ${num(A * A)}.`, `The root is ${num(A)} cm.`],
          sense: `More than either part alone, and less than their sum of ${num(x + y)} cm.${back ? " That it starts toward rest makes no difference. It gets there on the other side." : ""}`,
          proof: () => farthest(w * w, x, v),
        };
      }
      if (r.chance(0.5)) {
        const M = r.pick([0.8, 0.9, 1.5, 1.8, 2, 2.4]), m = r.pick([0.1, 0.2, 0.3, 0.5, 0.6]), u = r.pick([3, 4, 5, 6, 8]), w0 = r.pick([4, 5, 6, 8, 10]), k = Math.round(w0 * w0 * (M + m)), w = Math.sqrt(k / (M + m)), v = (m * u) / (M + m), A = v / w;
        if (A > 0.7) return null;
        return {
          question: `A block of ${num(M)} kg rests on a smooth table, tied to a spring with ${num(k)} N/m. A lump of clay of ${num(m)} kg flies in level at ${u} m/s, along the line of the spring, and sticks to the block. How far does the block swing out, in meters?`,
          right: { value: A, why: `Together they start at ${num(m)} × ${u} / ${num(M + m)} = ${n4(v)} m/s. With ω = √(${num(k)}/${num(M + m)}) = ${n4(w)} rad/s they get ${n4(v)} / ${n4(w)} = ${num(A)} m far.` },
          wrong: [
            miss(u * Math.sqrt(m / k), "You put all the energy of the flying clay into the spring. When it sticks, most of that turns into heat. Only the momentum is kept.", "rule-out-of-place", `½ × ${num(m)} × ${u}² = ${num((m * u * u) / 2)} J, all into ½ k A²`, `A = √(2 × ${num((m * u * u) / 2)} / ${num(k)}) = ${num(u * Math.sqrt(m / k))} m`),
            miss(v / Math.sqrt(k / M), "The clay swings along with the block, so its mass belongs into ω too.", "one-part-only", `ω = √(${num(k)}/${num(M)}) = ${n4(Math.sqrt(k / M))}`, `${n4(v)} / ${n4(Math.sqrt(k / M))} = ${num(v / Math.sqrt(k / M))} m`),
            miss(v, "That is the speed right after the hit. How far it gets depends on the spring too.", "speed-is-no-distance", `${num(m)} × ${u} / ${num(M + m)} = ${num(v)}`),
            miss(u / w, "Right after the hit the block does not move as fast as the clay flew. The momentum is shared by both.", "one-part-only", `${u} / ${n4(w)} = ${num(u / w)} m`),
          ],
          typed: { unit: "m", hint: "Two steps. During the hit the momentum is kept, and that gives the speed at the start. Then the swing begins from the place of rest." },
          solution: [`The hit is over so quickly that the spring has no time to do anything. The momentum of the clay, ${num(m)} × ${u} = ${num(m * u)} kg·m/s, is shared by ${num(M + m)} kg: v₀ = ${num(v, 4)} m/s.`, `Now ${num(M + m)} kg swing on the spring: ω = √(${num(k)}/${num(M + m)}) = ${num(w, 4)} rad/s.`, `The swing starts in the middle with v₀, so A = v₀/ω = ${num(v, 4)} / ${num(w, 4)} = ${num(A)} m.`],
          sense: `Only ${num((m / (M + m)) * 100, 2)} percent of the energy of the clay ends up in the swing. The rest became heat when the clay was squashed.`,
          proof: () => { const E = ((m * u) ** 2 / (M + m)) / 2; return solve((x) => (k * x * x) / 2 - E, 0, 10); },
        };
      }
      const w = r.pick([2, 3, 4, 5]), x = r.int(2, 8), y = r.int(2, 8) * r.sign(), v = y * w, t = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8]), q = w * t, c = x * Math.cos(q), s = y * Math.sin(q), at = c + s;
      if (Math.abs(at) < 1) return null;
      const own = (n: number, why: string, mistake: string, ...work: string[]) => ({ ...miss(n, why, mistake, ...work), text: `${num(n)} cm` }), sign = (n: number) => (n < 0 ? "−" : "+");
      return {
        question: `A block on a spring has ω = ${w} rad/s. At the start it is at +${x} cm and moves at ${num(v)} cm/s${v < 0 ? ", so back toward rest" : ", so farther out"}. Where is it ${num(t)} s later?`,
        right: { text: `${num(at)} cm`, value: at, why: `x = x₀ cos ω t + (v₀/ω) sin ω t = ${x} × ${br(Math.cos(q), 4)} ${sign(y)} ${Math.abs(y)} × ${br(Math.sin(q), 4)} = ${num(at)} cm.` },
        wrong: [
          own(c, "That is where it would be without the starting speed. The sine part from the shove is missing.", "one-part-only", `${x} × cos ${num(q)} = ${num(c)}`),
          own(x + v * t, "You let it go on evenly with its starting speed. The spring changes this speed all the way.", "moves-evenly", `${x} ${sign(v)} ${Math.abs(v)} × ${num(t)} = ${num(x + v * t)}`),
          own(c - s, "The part from the shove has the wrong sign. It points the way the block is moving at the start.", "lost-sign", `${n4(c)} ${sign(-s)} ${n4(Math.abs(s))} = ${num(c - s)}`),
          own(c + v * Math.sin(q), "The speed went in as if it were a distance. It has to be divided by ω first.", "speed-is-no-distance", `${n4(c)} ${sign(v)} ${Math.abs(v)} × ${br(Math.sin(q), 4)} = ${num(c + v * Math.sin(q))}`),
        ],
        solution: [`The start fixes both parts: B = x₀ = ${x} cm, and C = v₀/ω = ${num(v)} / ${w} = ${num(y)} cm.`, `The angle after ${num(t)} s is ω t = ${w} × ${num(t)} = ${many(q, "radian")}. Its cosine is ${num(Math.cos(q), 4)} and its sine ${num(Math.sin(q), 4)}.`, `The cosine part is ${x} × ${br(Math.cos(q), 4)} = ${num(c, 4)} cm, the sine part ${num(y)} × ${br(Math.sin(q), 4)} = ${num(s, 4)} cm.`, `Together: ${num(c, 4)} ${sign(s)} ${num(Math.abs(s), 4)} = ${num(at)} cm.`],
        sense: `It can never get farther out than √(${x}² + ${Math.abs(y)}²) = ${num(Math.hypot(x, y))} cm. It is within that.`,
        proof: () => later(w * w, x, v, t).x,
      };
    },
  },
  {
    id: "energy", name: "Follow the energy",
    spot: "A stiffness and a stretch are given and a speed, a height or an energy is asked. Or the question is how the energy is shared at some place.",
    teach: [
      "Draw a bow. While you pull, your arm does work, and it gets harder with every centimeter. When you let go, the arrow has that work as motion. A spring keeps books just as strictly. What you put in by stretching comes out again as speed, and then goes back into the spring on the other side.",
      "How much goes in? The pull starts at nothing and ends at k A, so on average it is half of that. Average pull times distance: ½ k A × A = ½ k A². For k = 200 N/m and a stretch of 0.1 m that is 1 J.",
      "In the middle all of it is motion: ½ m v² = ½ k A². At any other place it is shared. The spring has its ½ k x², and the motion has the rest. At half the stretch the spring holds only a quarter, so three quarters are motion, and the speed is √0.75, or 87 percent of the top speed.",
      "The energy way does not say when the block is where. But it saves you every cosine when only place and speed are asked.",
    ],
    see: {
      demo: { plot: "shmenergy" },
      guess: "Set the pull to 5 cm. The block holds 0.25 J then. If you pull it 10 cm instead, will it hold 0.5 J or 1 J? And will the top speed double as well, or grow four times?",
      saw: "Twice the pull holds four times the energy, 1 J. But the top speed only doubles, from 0.5 to 1 m/s, because the speed stands as a square too. And at every moment the two curves add up to the same flat line.",
    },
    plan: [
      "Write down the energy at the start: ½ k x² in the spring, ½ m v² in the motion, or both.",
      "Write down what there is at the place that is asked: spring, motion, perhaps height.",
      "Set the two totals equal. Without rubbing nothing is lost.",
      "Solve for the square, and take the root last.",
    ],
    say: {
      ask: "At half the stretch, is the block at half its top speed?",
      points: ["The energy in the spring goes with the square of the stretch", "At half the stretch it is only a quarter of the total", "Three quarters are in the motion", "The speed goes with the root of that, 87 percent"],
      model: "No, it is much faster. At half the stretch the spring holds only a quarter of its full energy, because the energy goes with the square of the stretch. The other three quarters are already motion. And the speed goes with the root of the energy, so it is about 87 percent of the top speed. Most of the speed is gained in the first part of the way in, where the pull is strong.",
    },
    step: "Where the energy goes",
    before: { lesson: "work", what: "work as force times distance, and what a changing force does" },
    make: (r, level): Made | null => {
      const [thing, ks, ms, As] = r.pick([["A block on a smooth table", [50, 80, 100, 200], [0.5, 0.8, 1, 2], [0.05, 0.1, 0.15, 0.2]], ["A glider on an air track", [5, 8, 10, 20], [0.1, 0.2, 0.25], [0.1, 0.15, 0.2, 0.3]], ["A toy car at the buffer of its track", [200, 300, 400], [0.05, 0.1, 0.2], [0.02, 0.03, 0.05]], ["A railway car at a buffer", [400000, 500000, 800000], [10000, 20000, 25000], [0.05, 0.1, 0.2]]] as const), k = r.pick(ks), m = r.pick(ms), A = r.pick(As), E = (k * A * A) / 2, w = Math.sqrt(k / m), top = A * w;
      if (level === 1) {
        if (r.chance(0.45)) {
          const f = r.pick([0.5, 1.5, 2, 3]), e = r.pick([0.2, 0.4, 0.6, 0.8, 1.2, 1.5, 2]), a = r.pick([2, 4, 5, 6, 8, 10]), out = e * f * f, stiff = (2 * e) / (a / 100) ** 2;
          // A spring for a door or a scale: between 150 and 2,500 N/m.
          if (stiff < 150 || stiff > 2500) return null;
          return {
            question: `${r.pick(["A spring", "A steel spring", "The spring of a screen door", "The spring of an old scale"])} that is stretched by ${a} cm holds ${num(e)} J. It obeys the law of a spring. How much energy does it hold when it is stretched by ${num(a * f)} cm?`,
            right: { value: out, why: `The energy goes with the square of the stretch: ${num(f)} times as far is ${num(f)}² = ${num(f * f)} times the energy, ${num(out)} J.` },
            wrong: [
              miss(e * f, "The pull goes evenly with the stretch. The energy is pull times way, so the stretch comes in twice.", "square-forgotten", `${num(e)} × ${num(f)} = ${num(e * f)} J`),
              miss(e / (f * f), "It goes the other way: a longer stretch holds more.", "upside-down", `${num(e)} / ${num(f * f)} = ${num(e / (f * f))} J`),
              miss(e, "The stiffness is the same, that is true. But the stretch has changed, and the energy with it.", "one-part-only", `The same spring, so still ${num(e)} J`),
            ],
            typed: { unit: "J", hint: "½ k x²: how many times larger is x, and what does the square do to that?" },
            solution: [`${num(a * f)} cm is ${num(f)} times ${a} cm.`, `In ½ k x² the stretch stands as a square, so the energy is ${num(f)}² = ${num(f * f)} times as large.`, `${num(f * f)} × ${num(e)} = ${num(out)} J.`],
            sense: f > 1 ? "The last centimeters cost the most, because there the pull is strongest." : "At half the stretch only a quarter is left. The outer half held three quarters.",
            // Add up the work of the pull in thin strips, for both stretches.
            proof: () => { const work = (x: number) => { let all = 0; for (let i = 0; i < 1000; i++) all += ((i + 0.5) / 1000) * x * (x / 1000); return all; }; return (e * work(a * f)) / work(a); },
          };
        }
        const speed = r.chance(0.5);
        return {
          question: `${thing} is held with its spring ${thing.includes("buffer") ? "pressed in" : "stretched"} by ${num(A)} m. The spring has a stiffness of ${num(k)} N/m, and the mass is ${num(m)} kg. ${speed ? "What is its top speed after it is let go?" : "How much energy is stored in the spring?"}`,
          right: { value: speed ? top : E, why: speed ? `½ k A² becomes ½ m v², so v = A √(k/m) = ${num(A)} × ${n4(w)} = ${num(top)} m/s.` : `½ k A² = ½ × ${num(k)} × ${num(A)}² = ${num(E)} J.` },
          wrong: speed ? [
            miss((A * k) / m, "The root is missing. k/m is ω squared, and k A/m is the greatest acceleration.", "root-forgotten", `${num(A)} × ${num(k)} / ${num(m)} = ${num((A * k) / m)}`),
            miss(top * Math.SQRT2, "You took the full force at the end times the whole way. The force fades on the way, so only half of that work is done.", "steady-pull", `${num(k)} × ${num(A)}² = ${num(2 * E)} J`, `v = √(2 × ${num(2 * E)} / ${num(m)}) = ${num(top * Math.SQRT2)} m/s`),
            miss(E, "That is the energy in joules. Now ask how fast this energy makes the mass.", "other-question", `½ × ${num(k)} × ${num(A)}² = ${num(E)}`),
          ] : [
            miss(2 * E, "You took the full force at the end times the whole way. The force grows from zero, so on average it is half as large.", "steady-pull", `${num(k)} × ${num(A)} × ${num(A)} = ${num(2 * E)} J`),
            miss((k * A) / 2, "The stretch comes in twice: once for the pull and once for the way.", "square-forgotten", `½ × ${num(k)} × ${num(A)} = ${num((k * A) / 2)}`),
            miss(k * A, "That is the force of the stretched spring in newtons, and not an energy.", "other-question", `${num(k)} × ${num(A)} = ${num(k * A)} N`),
          ],
          typed: { unit: speed ? "m/s" : "J", hint: speed ? "All of ½ k A² turns into ½ m v². Solve for v." : "The pull grows evenly from zero to k A. Average pull times distance." },
          solution: speed ? [`At the start the spring holds ½ × ${num(k)} × ${num(A)}² = ${num(E)} J.`, "At its place of rest the spring is relaxed, so all of this is motion: ½ m v².", `v² = 2 × ${num(E)} / ${num(m)} = ${num(top * top, 4)}, and v = ${num(top)} m/s.`] : [`The pull grows evenly from zero to ${num(k)} × ${num(A)} = ${num(k * A)} N, so on average it is ${num((k * A) / 2)} N.`, `Along ${num(A)} m that is the work ${num((k * A) / 2)} × ${num(A)} = ${num(E)} J, which is ½ k A².`],
          sense: speed ? `The other way: A ω = ${num(A)} × √(${num(k)}/${num(m)}) gives the same.` : `It would lift the ${num(m)} kg by ${num(E / (m * g), 2)} m.`,
          proof: () => { if (speed) return Math.abs(moving({ x: A }, (b) => [(-k * b.x) / m, 0], (b) => b.x <= 0, 1 / w / 3000).vx); let all = 0; for (let i = 0; i < 1000; i++) all += k * ((i + 0.5) / 1000) * A * (A / 1000); return all; },
        };
      }
      if (level === 2) {
        const c = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]), x = Number((c * A).toPrecision(2)), v = w * Math.sqrt(A * A - x * x), Es = (k * x * x) / 2, X = num(x);
        if (x === A) return null;
        return {
          question: `${thing} is let go with its spring ${thing.includes("buffer") ? "pressed in" : "stretched"} by ${num(A)} m. The stiffness is ${num(k)} N/m and the mass ${num(m)} kg. How fast is it at the place where the spring is still ${thing.includes("buffer") ? "pressed in" : "stretched"} by ${X} m?`,
          right: { value: v, why: `The spring held ${num(E)} J and still holds ${num(Es)} J there. The other ${num(E - Es)} J are motion, and that makes ${num(v)} m/s.` },
          wrong: [
            miss(top, "That is the speed in the middle, where the spring is relaxed. Here a part of the energy is still in the spring.", "one-part-only", `${num(A)} × √(${num(k)}/${num(m)}) = ${num(top)} m/s`),
            miss(top * (1 - x / A), "You let the speed grow evenly on the way in. It grows quickly at first, where the pull is strong.", "moves-evenly", `${n4(top)} × (1 − ${X} / ${num(A)}) = ${num(top * (1 - x / A))} m/s`),
            miss(w * (A - x), "The energies are ½ k A² and ½ k x². Square each stretch by itself and subtract then. The square of the difference is something else.", "square-forgotten", `√(${num(k)} × (${num(A)} − ${X})² / ${num(m)}) = ${num(w * (A - x))} m/s`),
            miss(w * x, "That is the speed for the energy that is still in the spring. The motion has the other part.", "other-question", `√(${num(k)}/${num(m)}) × ${X} = ${num(w * x)} m/s`),
          ],
          typed: { unit: "m/s", hint: "How much energy did the spring hold at first, and how much does it still hold here? Where is the rest?" },
          solution: [`At the start: ½ × ${num(k)} × ${num(A)}² = ${num(E, 4)} J, all of it in the spring.`, `Here the spring still holds ½ × ${num(k)} × ${X}² = ${num(Es, 4)} J.`, `The motion has the rest: ${num(E, 4)} − ${num(Es, 4)} = ${num(E - Es, 4)} J = ½ m v².`, `v² = 2 × ${num(E - Es, 4)} / ${num(m)} = ${num(v * v, 4)}, and v = ${num(v)} m/s.`],
          sense: `The top speed is ${num(top)} m/s. At ${num((x / A) * 100, 2)} percent of the stretch it already has ${num((v / top) * 100, 2)} percent of it.`,
          proof: () => Math.abs(moving({ x: A }, (b) => [(-k * b.x) / m, 0], (b) => b.x <= x, 1 / w / 4000).vx),
        };
      }
      if (r.chance(0.5)) {
        const [toy, flies, Ks, Ms, Cs] = r.pick([["A toy gun shoots a foam ball", "The foam ball", [100, 150, 200, 300], [0.01, 0.015, 0.02], [3, 4, 5, 6]], ["A jumping toy frog has a spring under it", "The frog with its spring", [300, 400, 500, 800], [0.03, 0.04, 0.05], [1, 1.5, 2]], ["A pinball is shot up by a spring", "The pinball", [80, 100, 120], [0.08], [4, 5, 6, 8]]] as const), K = r.pick(Ks), M = r.pick(Ms), c = r.pick(Cs) / 100, e = (K * c * c) / 2, h = e / (M * g), planet = r.chance(0.3);
        const gg = planet ? 1.62 : g, H = e / (M * gg);
        if (H > 20 || H < 0.1) return null;
        return {
          question: `${toy}${planet ? ", on the Moon, where g is 1.62 m/s²" : ""}. The spring has ${K} N/m and is pressed in by ${num(c * 100)} cm. ${flies} has ${num(M)} kg and goes straight up. How high does it get, counted from where the spring was let go? Leave the air out.`,
          right: { value: H, why: `The spring holds ½ × ${K} × ${num(c)}² = ${num(e)} J. At the top all of it is m g h, so h = ${num(e)} / (${num(M)} × ${num(gg)}) = ${num(H)} m.` },
          wrong: [
            miss(2 * H, "You took the full force of the pressed spring times the way. It fades to zero on the way, so only half of that work is done.", "steady-pull", `${K} × ${num(c)}² = ${num(2 * e)} J`, `${num(2 * e)} / (${num(M)} × ${num(gg)}) = ${num(2 * H)} m`),
            miss((K * c) / 2 / (M * gg), "The stretch comes in as a square, once for the force and once for the way.", "square-forgotten", `½ × ${K} × ${num(c)} = ${num((K * c) / 2)}`, `${num((K * c) / 2)} / (${num(M)} × ${num(gg)}) = ${num((K * c) / 2 / (M * gg))} m`),
            miss(c * Math.sqrt(K / M), "That is the speed with which it leaves the spring, about. The question asks for the height.", "other-question", `${num(c)} × √(${K}/${num(M)}) = ${num(c * Math.sqrt(K / M))}`),
            miss(planet ? h : e, planet ? "You used the 9.8 m/s² of the Earth. This is the Moon." : "That is the energy in joules. How high it lifts the thing depends on the weight.", "other-question", planet ? `${num(e)} / (${num(M)} × 9.8) = ${num(h)} m` : `½ × ${K} × ${num(c)}² = ${num(e)}`),
          ],
          typed: { unit: "m", hint: "You do not need the speed at all. Compare the energy in the spring at the start with the energy at the top." },
          solution: [`At the start all the energy is in the spring: ½ × ${K} × ${num(c)}² = ${num(e, 4)} J.`, "At the top it stands still for an instant, and the spring is relaxed. All the energy is height energy, m g h.", `h = ${num(e, 4)} / (${num(M)} × ${num(gg)}) = ${num(H)} m.`],
          sense: `Press the spring in half as far, and it gets only a quarter as high: ${num(H / 4)} m.`,
          // Spring and gravity together in small steps, up to the highest point.
          proof: () => moving({ y: -c }, (b) => [0, (b.y < 0 ? (-K * b.y) / M : 0) - gg], (b) => b.t > 0.005 && b.vy <= 0, 2e-5).y + c,
        };
      }
      const p = r.pick([0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.75, 0.8, 0.9]), half = r.chance(0.35), q = half ? r.pick([1 / 4, 1 / 3, 1 / 2, 2 / 3, 3 / 4]) : 0, name = { 0.25: "a quarter", 0.5: "half", 0.75: "three quarters" }[q] ?? (q < 0.5 ? "a third" : "two thirds"), story = r.pick(["A block on a spring", "A lamp on a long cord", "The tip of a tuning fork", "A weight on a rubber band"]), a = r.pick(story.includes("fork") ? [2, 3, 4, 5, 6, 8] : [4, 5, 6, 8, 10, 12, 15, 20]), x = a * (half ? Math.sqrt(1 - q) : Math.sqrt(1 - p * p)), rest = half ? 1 - q : 1 - p * p, len = story.includes("fork") ? "hundredths of a millimeter" : "cm";
      return {
        question: `${story} swings ${a} ${len} to each side. How far from its place of rest is it when ${half ? `${name} of its energy ${q === 2 / 3 || q === 3 / 4 ? "are" : "is"} in the motion` : `it moves at ${num(p * 100)} percent of its top speed`}?`,
        right: { value: x, why: `${half ? "" : `At ${num(p * 100)} percent of the top speed, ${num(p * p)} of the energy is motion. `}The other ${n4(rest)} of the energy is stored by the pull, and that part goes with the square of the distance: ${a} × √${n4(rest)} = ${num(x)} ${len}.` },
        wrong: [
          miss(a * (half ? 1 - q : 1 - p), half ? "The energy goes with the square of the distance, so the root of the share is needed." : "The speed does not fall evenly with the distance. Go by the energies, with their squares.", half ? "square-forgotten" : "moves-evenly", `${a} × (1 − ${n4(half ? q : p)}) = ${num(a * (half ? 1 - q : 1 - p))}`),
          miss(a * (half ? Math.sqrt(q) : p), half ? "You took the share of the motion. The distance goes with the share that is not motion." : "It is fastest at its place of rest, so a high speed belongs to a small distance.", half ? "other-question" : "fast-means-pulled", `${a} × ${n4(half ? Math.sqrt(q) : p)} = ${num(a * (half ? Math.sqrt(q) : p))}`),
          miss(a * rest * (half ? rest : 1), half ? "You squared the share. To go back from an energy to a distance you need the root." : "That is the share of the energy that is not motion, times the amplitude. The distance goes with its root.", "square-forgotten", `${a} × ${n4(rest * (half ? rest : 1))} = ${num(a * rest * (half ? rest : 1))}`),
        ],
        typed: { unit: len, hint: "What share of the energy is not in the motion? That share goes with the square of the distance." },
        solution: [half ? `${n4(q)} of the energy is motion, so ${n4(rest)} of it is stored by the pull.` : `The energy of motion goes with the square of the speed: ${num(p)}² = ${num(p * p)} of the total.`, ...(half ? [] : [`The rest, 1 − ${num(p * p)} = ${num(rest)}, is stored by the pull.`]), `The stored energy goes with x². So x²/A² = ${num(rest, 4)}, and x/A = √${num(rest, 4)} = ${num(Math.sqrt(rest), 4)}.`, `x = ${a} × ${num(Math.sqrt(rest), 4)} = ${num(x)} ${len}.`],
        sense: "Neither the mass nor the stiffness is needed. The shares are the same for every swing of this kind.",
        // Follow a swing inward until it has this share of its top speed.
        proof: () => { const want = half ? Math.sqrt(q) : p; return moving({ x: a }, (b) => [-b.x, 0], (b) => -b.vx >= want * a, 2e-4).x; },
      };
    },
  },
  {
    id: "driven", name: "Pushed at another pace",
    spot: "Something is shaken steadily at a pace of its own choice, slower or faster than the thing would swing by itself, and you are asked how far it swings and on which side.",
    teach: [
      "Two paces are in play, and it pays to keep them apart. One belongs to the thing: ω₀, set by stiffness and mass. The other belongs to the hand: ω. After a while the thing gives up its own pace and moves at the pace of the hand. What is left open is how far it moves, and on which side.",
      "Think of what has to turn the block around. At the pace ω it needs the pull m ω² x toward the middle. Its spring offers k x, which is m ω₀² x. If the hand is slow, the spring offers too much, so the hand has to push outward. The block is on the side to which you push. If the hand is fast, the spring offers too little, and the hand has to help pulling inward. The block is on the side away from your push.",
      "How far? The hand supplies the difference: F = m (ω₀² − ω²) C. The closer the two paces are, the smaller the difference, and the farther the block must go before F is enough. Compared with a very slow push the swing is 1/(1 − r²) times as large, with r = ω/ω₀. For r = 0.5 that is 1.33. For r = 3 it is −1/8: small, and against the push.",
    ],
    see: {
      demo: { plot: "shmdrive" },
      guess: "At half its own pace the swing is 1.33 times that of a slow push. How much will it be at 0.9 times its own pace: about 1.8, about 5, or about 10? And at 1.5 times its own pace: more or less than a slow push gives, and on which side?",
      saw: "At 0.9 it is 5.26 times as large, still with the push. At 1.5 it is 0.8 times as large and against it. Far above its own pace it falls off quickly: at 2.5 only 0.19 is left.",
    },
    plan: [
      "Find the two paces, and their ratio r = ω/ω₀. Swings in a second do as well, since only the ratio counts.",
      "Square the ratio and take 1 − r².",
      "Divide the slow-push distance F/k by it.",
      "Above zero: with the push. Below zero: against the push.",
      "Check: near r = 1 large, far above 1 tiny.",
    ],
    say: {
      ask: "Why does a phone that buzzes hardly move your hand, though its little motor pushes with a real force?",
      points: ["Your hand and arm have a slow pace of their own", "The motor pushes back and forth more than a hundred times a second", "Each push is over before your hand has got going", "Far above its own pace a thing hardly moves"],
      model: "My hand and arm would swing by themselves perhaps a few times a second. The motor in the phone pushes about 150 times a second. Before my hand has gained any speed, the push already points the other way. Far above its own pace a thing moves only a tiny bit, and that against the push. At the pace of my arm the same force would shake me well.",
    },
    step: "Now keep pushing it",
    before: { lesson: "newtons-laws", what: "force is mass times acceleration, with a force that changes in time" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const c = r.pick([0.5, 1, 1.5, 2, 3, 4, 6]), q = r.pick([0.25, 0.5, 0.6, 0.7, 0.8, 0.9, 1.2, 1.25, 1.5, 2, 2.5, 3]), out = c / Math.abs(1 - q * q), times = q === 0.25 ? "a quarter of" : q === 0.5 ? "half" : q === 2 ? "twice" : `${num(q)} times`, [tell, it] = r.pick([["A small bag hangs by a rubber band", "bag"], ["A weight hangs by a spring", "weight"], ["A backpack hangs by a long strap", "backpack"], ["A small ball sits on a springy wire", "ball"], ["A lamp hangs by a cord", "lamp"]] as const);
        if (out > 25 || out < 0.12) return null;
        return {
          question: `${tell}, and a hand holds the other end. When the hand moves to and fro very slowly, the ${it} goes along with it, ${num(c)} cm to each side. Now the hand moves just as far as before, but at ${times} the pace at which the ${it} would swing by itself. How far does the ${it} move to each side? Leave out rubbing.`,
          right: { value: out, why: `r² = ${num(q)}² = ${num(q * q)}, and 1/(1 − ${num(q * q)}) = ${num(1 / (1 - q * q))}. So it moves ${num(c)} / ${num(Math.abs(1 - q * q))} = ${num(out)} cm${q > 1 ? ", against the hand" : ", along with the hand"}.` },
          wrong: [
            miss(c / Math.abs(1 - q), "The ratio of the two paces has to be squared. The acceleration goes with the square of the pace.", "square-forgotten", `1/(1 − ${num(q)}) = ${num(1 / (1 - q))}`, `${num(c)} × ${n4(1 / Math.abs(1 - q))} = ${num(c / Math.abs(1 - q))} cm`),
            q > 1 ? miss(c * q, "Pushing faster does not help. Above its own pace the thing is turned back before it has got going.", "more-pushes", `${num(c)} × ${num(q)} = ${num(c * q)} cm`) : miss(c * q, "Slower than its own pace does not mean less than for a very slow hand. The nearer the hand comes to its own pace, the farther it swings.", "more-pushes", `${num(c)} × ${num(q)} = ${num(c * q)} cm`),
            miss(c * Math.abs(1 - q * q), "The bracket belongs below the line. Near its own pace the swing must become large, not small.", "upside-down", `${num(c)} × ${num(Math.abs(1 - q * q))} = ${num(c * Math.abs(1 - q * q))} cm`),
          ],
          typed: { unit: "cm", hint: "The size is multiplied by 1/(1 − r²), where r is the pace of the hand compared with its own. Ignore the sign." },
          solution: [`The hand moves just as far as before, so its pull is just as strong. Then only the ratio of the two paces matters: r = ${num(q)}, and r² = ${num(q * q)}.`, `Compared with a very slow hand the swing is 1/(1 − ${num(q * q)}) = 1/${br(1 - q * q)} = ${num(1 / (1 - q * q))} times as large.`, `${num(c)} cm times this is ${num(out)} cm to each side.${q > 1 ? " The minus sign says that it moves against the hand." : ""}`],
          sense: out > 1.9 * c ? "The two paces are close to each other, so a small movement of the hand makes a large swing." : q > 1 ? "Above its own pace it cannot follow any more, and the swing gets smaller the faster the hand moves." : "Well below its own pace it nearly follows the hand.",
          proof: () => Math.abs(steady(1, c, q)),
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const [thing, f0s, qs, c0] = r.pick([["A footbridge", [1.6, 2, 2.4], [0.5, 0.75, 0.8, 1.25, 1.5], [1, 2, 4]], ["The shelf with a washing machine on it", [8, 10, 12], [0.5, 0.8, 1.25, 1.5, 2], [0.5, 1, 2]], ["The side mirror of a truck", [15, 20, 30], [0.4, 0.5, 0.8, 1.2, 1.5, 2], [0.2, 0.3, 0.5]], ["A power line in the wind", [0.5, 0.8, 1], [0.5, 0.75, 1.25, 1.5, 2], [10, 20, 30]]] as const), f0 = r.pick(f0s), f = f0 * r.pick(qs), c = r.pick(c0), q = f / f0, C = c / (1 - q * q), say = (n: number) => `${n > 0 ? "With" : "Against"} the push, ${num(Math.abs(n))} mm`, own = (n: number, why: string, mistake: string, ...work: string[]) => ({ ...miss(n, why, mistake, ...work), text: say(n) });
          return {
            question: `${thing} would swing ${often(f0)} by itself. A steady push of the same strength would hold it ${num(c)} mm aside. Now the push goes to and fro ${often(f)}. How far does it swing, and on which side is it? Leave out rubbing.`,
            right: { text: say(C), value: C, why: `r = ${num(f)} / ${num(f0)} = ${num(q)}, and 1/(1 − ${num(q * q)}) = ${num(1 / (1 - q * q))}. ${q > 1 ? "The minus sign means against the push." : "It is above zero, so it goes with the push."}` },
            wrong: [
              own(-C, q > 1 ? "The size is right. But 1 − r² is below zero here. Faster than its own pace, it is always on its way against the push." : "The size is right. But 1 − r² is above zero here. Slower than its own pace, it follows the push.", "lost-sign", `1 − ${num(q * q)} = ${num(1 - q * q)}`),
              own(c / (1 - q), "The ratio has to be squared before you take it from 1.", "square-forgotten", `1/(1 − ${num(q)}) = ${num(1 / (1 - q))}`),
              own(c * q, "The swing does not grow in step with how often you push. It is the nearness to its own pace that counts.", "more-pushes", `${num(c)} × ${num(q)} = ${num(c * q)}`),
              own(c, "That would be right for a steady or a very slow push. The pace of the push changes it.", "steady-pull", "The same strength, the same distance"),
            ],
            solution: [`The ratio of the two paces is r = ${num(f)} / ${num(f0)} = ${num(q)}. Swings in a second do as well as ω here, because the 6.28 cancels.`, `1 − r² = 1 − ${num(q * q)} = ${num(1 - q * q)}.`, `The swing is ${num(c)} / ${br(1 - q * q)} = ${num(C)} mm.`, q > 1 ? "Below zero: while the push goes right, the thing is on the left." : "Above zero: the thing is on the side to which it is pushed."],
            sense: q > 1.4 ? "Well above its own pace, so it moves less than under a steady push." : q > 1 ? "Not far above its own pace, so it still swings farther than under a steady push." : Math.abs(C) > c * 2 ? "Near its own pace, so it swings much farther than under a steady push." : "Well below its own pace, so it nearly follows.",
            proof: () => steady(1, c, q),
          };
        }
        const m = r.pick([0.2, 0.25, 0.5, 1, 2]), w0 = r.pick([4, 5, 6, 8, 10, 12]), w = r.pick([2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15]), F = r.pick([0.5, 1, 1.5, 2, 3, 4]), k = m * w0 * w0, C = F / (m * (w0 * w0 - w * w)), cm = Math.abs(C) * 100, cms = (x: number) => `${num(x)} m, or ${num(x * 100)} cm`;
        if (w === w0 || cm > 40 || cm < 0.5) return null;
        return {
          question: `A block of ${num(m)} kg on a spring with ${num(k)} N/m is pushed to and fro by a force of at most ${num(F)} N. The push follows F cos ω t with ω = ${w} rad/s. How far does the block swing to each side, in centimeters? Leave out rubbing.`,
          right: { value: cm, why: `ω₀² = ${num(k)} / ${num(m)} = ${num(w0 * w0)}. So C = ${num(F)} / (${num(m)} × (${num(w0 * w0)} − ${w * w})) = ${num(C)} m, which is ${num(cm)} cm to each side.` },
          wrong: [
            miss((F / k) * 100, "That is how far the largest force would hold it aside if it were steady. The block has to be sped up and turned around as well.", "steady-pull", `${num(F)} / ${num(k)} = ${cms(F / k)}`),
            miss((F / (m * w * w)) * 100, "You left out the spring. It pulls on the block all the time as well.", "one-part-only", `${num(F)} / (${num(m)} × ${w * w}) = ${cms(F / (m * w * w))}`),
            miss((F / (m * (w0 - w) ** 2)) * 100, "You squared the difference of the two paces. The law has the difference of the two squares.", "square-forgotten", `(${w0} − ${w})² = ${(w0 - w) ** 2}`, `${num(F)} / (${num(m)} × ${(w0 - w) ** 2}) = ${cms(F / (m * (w0 - w) ** 2))}`),
            miss(((F * m) / Math.abs(w0 * w0 - w * w)) * 100, "The mass belongs below the line. The same push moves a heavier block less.", "upside-down", `${num(F)} × ${num(m)} / ${Math.abs(w0 * w0 - w * w)} = ${cms((F * m) / Math.abs(w0 * w0 - w * w))}`),
          ],
          typed: { unit: "cm", hint: "First ω₀² = k/m. Then C = F/(m (ω₀² − ω²)). Ignore the sign." },
          solution: [`The block's own pace: ω₀² = k/m = ${num(k)} / ${num(m)} = ${num(w0 * w0)}.`, `It moves at the pace of the push: x = C cos ω t. The law then says F = m (ω₀² − ω²) C.`, `ω₀² − ω² = ${num(w0 * w0)} − ${w * w} = ${num(w0 * w0 - w * w)}, so C = ${num(F)} / (${num(m)} × ${br(w0 * w0 - w * w)}) = ${num(C, 4)} m.`, `To each side that is ${num(cm)} cm.${C < 0 ? " The minus sign says: against the push." : ""}`],
          sense: `A steady push of ${num(F)} N would hold it ${num((F / k) * 100)} cm aside. ${w < w0 ? "Below its own pace it swings farther than that." : cm > (F / k) * 100 ? "Just above its own pace it still swings farther than that." : "Well above its own pace it swings less."}`,
          proof: () => Math.abs(steady(k / m, F / m, w)) * 100,
        };
      }
      if (r.chance(0.5)) {
        const n = r.pick([3, 5, 8, 10, 15, 20, 24, 30]), f = r.pick([20, 25, 30, 40, 50, 60, 100]), q = Math.sqrt(n + 1), f0 = f / q, [thing, on, it] = r.pick([["A microscope", "a table that hangs on soft springs", "microscope"], ["The engine of a bus", "soft rubber feet", "engine"], ["A record player", "a plate on soft springs", "record player"], ["A pump in a cellar", "steel springs", "pump"], ["The camera of a drone", "small rubber cushions", "camera"]] as const);
        return {
          question: `${thing} rests on ${on}, so that shaking does not get through. The shaking pushes it to and fro ${f} times a second. The ${it} should swing only 1/${n} as far as under a very slow push of the same strength. How many times a second would the ${it} have to swing by itself on its supports?`,
          right: { value: f0, why: `Above its own pace the swing is 1/(r² − 1) times the slow one. So r² − 1 = ${n}, r = √${n + 1} = ${n4(q)}, and ${f} / ${n4(q)} = ${num(f0)} times a second.` },
          wrong: [
            miss(f / (n + 1), "That is r² and not r. The root is missing.", "root-forgotten", `${f} / ${n + 1} = ${num(f / (n + 1))}`),
            miss(f / Math.sqrt(n - 1), "The sign got lost. Above its own pace 1 − r² is below zero, so r² is 1 more than the number, and not 1 less.", "lost-sign", `r = √(${n} − 1) = ${n4(Math.sqrt(n - 1))}`, `${f} / ${n4(Math.sqrt(n - 1))} = ${num(f / Math.sqrt(n - 1))}`),
            miss(f * q, "Then it would swing by itself faster than it is shaken, and it would follow every shake. To be left in peace it has to be slow.", "upside-down", `${f} × ${n4(q)} = ${num(f * q)}`),
            miss(f / n, "The swing does not shrink evenly with the pace. It goes with the square of the ratio.", "square-forgotten", `${f} / ${n} = ${num(f / n)}`),
          ],
          typed: { unit: "times a second", hint: "Which side of its own pace must it be on? Write the size of 1/(1 − r²) for that side and solve for r." },
          solution: ["To move less than for a slow push, it must be shaken above its own pace. There 1 − r² is below zero, and the size of the swing is 1/(r² − 1).", `This must be 1/${n}, so r² − 1 = ${n} and r² = ${n + 1}.`, `r = √${n + 1} = ${num(q, 4)}: the shaking has to be ${num(q, 4)} times as fast as the ${it}'s own pace.`, `So its own pace is ${f} / ${num(q, 4)} = ${num(f0)} times a second.`],
          sense: "That is why such supports are soft: a soft spring under a heavy thing makes its own pace slow.",
          proof: () => solve((p) => Math.abs(steady(1, 1, f / p)) - 1 / n, f / Math.sqrt(n + 1) / 1.3, (f / Math.sqrt(n + 1)) * 1.3),
        };
      }
      const n = r.pick([1.25, 1.5, 2, 3, 4, 5, 10]), above = r.chance(0.5), q = above ? Math.sqrt(1 + 1 / n) : Math.sqrt(1 - 1 / n), [thing, fs] = r.pick([["A tall chimney", [0.3, 0.4, 0.5]], ["A model bridge", [2, 3, 4, 5]], ["A heavy pendulum", [0.3, 0.4, 0.5]], ["A block on hidden springs", [1.2, 1.5, 2, 3]], ["A loose floorboard", [12, 15, 20]], ["A branch of a tree", [0.8, 1.2, 1.5, 2]]] as const), f = r.pick(fs), f0 = f / q;
      return {
        question: `${thing} is pushed to and fro, steadily and always equally hard. When this is done very slowly, it swings a little. When it is pushed ${num(f)} times a second, it swings ${n === 2 ? "twice" : `${num(n)} times`} as far, and it is always on the side ${above ? "away from the push" : "to which it is pushed"}. How many times a second would it swing by itself? Leave out rubbing.`,
        right: { value: f0, why: `${above ? "Against the push means above its own pace, so r² − 1" : "With the push means below its own pace, so 1 − r²"} = 1/${num(n)}. That gives r = ${n4(q)}, and ${num(f)} / ${n4(q)} = ${num(f0)} times a second.` },
        wrong: [
          miss(f / (above ? Math.sqrt(1 - 1 / n) : Math.sqrt(1 + 1 / n)), `That belongs to the other side. ${above ? "It moves against the push, so it is pushed faster than its own pace." : "It moves with the push, so it is pushed more slowly than its own pace."}`, "lost-sign", `r² = 1 ${above ? "−" : "+"} 1/${num(n)} = ${n4(above ? 1 - 1 / n : 1 + 1 / n)}`, `${num(f)} / √${n4(above ? 1 - 1 / n : 1 + 1 / n)} = ${num(f / Math.sqrt(above ? 1 - 1 / n : 1 + 1 / n))}`),
          miss(f / (q * q), "That is r² and not r. The root is missing.", "root-forgotten", `${num(f)} / ${n4(q * q)} = ${num(f / (q * q))}`),
          miss(f * q, "The ratio is turned over. Compare which of the two paces has to be the faster one.", "upside-down", `${num(f)} × ${n4(q)} = ${num(f * q)}`),
          miss(f, "That would be right only if it went on growing without end. It swings steadily, so the two paces differ.", "rule-out-of-place", `It swings far, so ${num(f)} must be its own pace.`),
        ],
        typed: { unit: "times a second", hint: "The side tells you whether the push is faster or slower than its own pace. Then set 1/(1 − r²) equal to the size, with the right sign." },
        solution: [above ? "It is always on the side away from the push. So it is pushed faster than its own pace, and 1/(1 − r²) is below zero." : "It is always on the side to which it is pushed. So it is pushed more slowly than its own pace, and 1/(1 − r²) is above zero.", `1/(1 − r²) = ${above ? "−" : ""}${num(n)}, so r² = 1 ${above ? "+" : "−"} 1/${num(n)} = ${num(q * q, 4)}.`, `r = ${num(q, 4)}: the push is ${num(q, 4)} times as fast as its own pace.`, `Its own pace is ${num(f)} / ${num(q, 4)} = ${num(f0)} times a second.`],
        sense: `Engineers find the pace of a building in this way without ever shaking it at that pace.`,
        proof: () => { const [a, b] = above ? [f / 3, f * 0.999] : [f * 1.001, f * 4]; return solve((p) => Math.abs(steady(1, 1, f / p)) - n, a, b); },
      };
    },
  },
  {
    id: "own-pace", name: "Pushed at its own pace",
    spot: "The push has exactly the pace of the thing itself, or very nearly, and the question is what happens from the beginning on: how the swing grows, how fast, and whether it ends.",
    teach: [
      "Stand behind a child on a swing and give a small push each time it is just starting to move away from you. Every push goes along with the motion, so every one adds. The second swing is a bit higher than the first, the third a bit higher again. There is no single great leap, and there is no end to it either, as long as nothing holds back.",
      "How much does each push add? Work it out from rest, and the swing after the time t is F t/(2 m ω₀). It grows evenly with the time. Counted in swings: every full swing is larger than the one before by 3.14 times F/k, the distance to which a steady push would hold the thing.",
      "In real things something always ends it. Rubbing takes away more, the larger the swing gets, until it eats up all that the pushes bring in. Or the spring does not obey its law any more. Or it breaks.",
      "And if the pace is a little off? At first the pushes fit. Slowly they get out of step, until they push against the motion and take back what they gave. So the swing swells, sinks to nothing and swells again. The two paces drift by one full swing in the time 1 / (difference of the swings in a second).",
    ],
    see: {
      demo: { plot: "shmrest" },
      guess: "Leave the push at 0.8 times the natural pace. The swing grows at first, much as it would at 1. How many free swings does it take until the block is at rest again? And how large does the swell get, compared with a slow push? Then try 0.9 and 1.",
      saw: "It is back at rest after 5 free swings, since the two paces lose one swing in five. In between the swell reaches 5.6 slow-push distances, twice the steady 2.78. At 0.9 it takes 10 swings, so the graph ends before that, and the swell gets nearly twice as large. At exactly 1 it never sinks, and every swing adds 3.14.",
    },
    plan: [
      "Compare the two paces. Are they equal, close together, or far apart?",
      "Equal: every swing adds the same amount, 3.14 × F/k. After the time t it is F t/(2 m ω₀).",
      "Close: it swells and sinks once in 1 / (difference of the swings in a second), and gets twice the steady size.",
      "Ask what ends the growth in reality: rubbing, or the limit of the spring.",
    ],
    say: {
      ask: "The formula says that a push at a glass's own pace makes an endless swing. So why does a glass not break at the first soft note?",
      points: ["The formula is for a steady swing, and at this pace there is none", "Each push adds only a small amount", "So the swing has to grow step by step", "Rubbing usually stops the growth long before anything breaks"],
      model: "The formula tells how large a steady swing is, and at the glass's own pace there is no steady swing at all. So infinity only means that it goes on growing. From rest, each push of the sound adds a tiny bit, always the same amount. The glass also loses a little in every swing by rubbing inside. For a soft note the two balance while the swing is still small. Only a loud and very exact note can break it.",
    },
    step: "What we left out",
    before: { lesson: "conservation-of-energy", what: "why a swing cannot get energy from nowhere, only push by push" },
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.5)) {
          const [thing, own] = r.pick([["A child's swing", [0.4, 0.5]], ["A block on a spring", [1, 2, 4, 5]], ["A heavy bell", [0.4, 0.5, 0.8]], ["A lamp on a cord", [0.5, 0.8, 1]], ["A model bridge", [2, 4, 5]], ["A diving board", [2, 3, 4]]] as const), f0 = r.pick(own), q = r.pick([1, 1, 0.9, 0.95, 1.05, 1.1]), f = f0 * q;
          const texts = ["It grows with every push, on and on", "It swells, sinks back to nothing and swells again", "It is endless from the first push on", "It stays at rest, because the formula cannot be worked out there"], key = q === 1 ? 0 : 1;
          return {
            question: `${thing} would swing ${often(f0)} by itself. It is at rest. Then small equal pushes to and fro begin, ${often(f)}. Leave out all rubbing. What happens?`,
            right: { text: texts[key], value: texts[key], why: q === 1 ? "The pushes always go along with the motion, so each of them adds the same small amount." : `The two paces differ by ${many(Math.abs(f - f0), "swing")} in each second. So the pushes slip out of step with the motion, take back what they gave, and then begin again.` },
            wrong: [
              pick(texts[1 - key], q === 1 ? "That happens when the two paces differ a little. Here they are equal, so the pushes never get out of step." : "That would be right if the two paces were equal. Here the pushes slowly get out of step with the motion.", "rule-out-of-place"),
              pick(texts[2], "Each push adds only a little. Even at its own pace the swing has to grow step by step.", "rule-out-of-place"),
              pick(texts[3], q === 1 ? "A zero below the line means only that there is no steady swing. It does move, and more and more." : "The formula works well here, and the pushes do move it.", "rule-out-of-place"),
            ],
            solution: [`Compare the two paces: ${many(f, "push", "pushes")} and ${many(f0, "free swing")} in a second.`, q === 1 ? "They are equal. So the pushes go along with the motion, now and always." : `They are close, but not equal. At first the pushes go along with the motion. After ${num(1 / (2 * Math.abs(f - f0)))} s they have slipped by half a swing and work against it.`, q === 1 ? "Each push adds the same small amount. Without rubbing nothing ends this." : "Then the swing gets smaller until it is back at rest, and all begins anew."],
            sense: q === 1 ? "On a playground it works in just this way, and there rubbing sets the limit." : "You can hear this in music: two notes that are nearly equal throb slowly.",
            // Follow it from rest for a long time and look at the largest swing in each tenth of that time.
            proof: () => { const N = 200, tops = Array.from({ length: 10 }, () => 0); let [x, v] = [0, 0]; const dt = (2 * PI) / N, all = N * 40; for (let i = 0; i < all; i++) { v += (-x + Math.cos(q * i * dt)) * dt; x += v * dt; const j = Math.floor((10 * i) / all); tops[j] = Math.max(tops[j], Math.abs(x)); } return texts[tops.every((t, j) => j === 0 || t > tops[j - 1]) ? 0 : 1]; },
          };
        }
        const add = r.pick([0.2, 0.3, 0.5, 0.8, 1, 1.5, 2]), n1 = r.pick([2, 3, 4, 5]), n2 = n1 * r.pick([2, 2.5, 3, 4]), thing = r.pick(["A child's swing", "A block on a spring", "A heavy bell", "A lamp on a cord", "A diving board"]);
        if (!Number.isInteger(n2) || add * n2 > 30) return null;
        return {
          question: `${thing} is at rest. Then it is pushed equally hard in each swing, exactly at its own pace. After ${n1} swings it gets ${num(add * n1)} cm far out. How far will it get after ${n2} swings? Leave out rubbing.`,
          right: { value: add * n2, why: `At its own pace the swing grows by the same amount each time, here ${num(add)} cm. After ${n2} swings that is ${num(add * n2)} cm.` },
          wrong: [
            miss(add * n1, "It would stay at this size if rubbing took away as much as the pushes bring. Here nothing does, so it goes on growing.", "rule-out-of-place", `Still ${num(add * n1)} cm`),
            miss(add * n1 * (n2 / n1) ** 2, "That is how the energy grows, with the square of the number of swings. The distance grows evenly.", "other-question", `${num(add * n1)} × ${num(n2 / n1)}² = ${num((add * n2 * n2) / n1)} cm`),
          ],
          typed: { unit: "cm", hint: "How much did each of the first swings add? At its own pace every later one adds the same." },
          solution: [`Each push goes along with the motion, so every swing adds the same amount: ${num(add * n1)} / ${n1} = ${num(add)} cm.`, `After ${n2} swings: ${n2} × ${num(add)} = ${num(add * n2)} cm.`],
          sense: "Small pushes, large effect. All it takes is the right pace and patience.",
          proof: () => { const top = (n: number) => { let [x, v] = [0, 0]; const dt = (2 * PI) / 2000; for (let i = 0; i < 2000 * n; i++) { v += (-x + Math.cos((i + 0.5) * dt)) * dt; x += v * dt; } return Math.hypot(x, v); }; return (add * n1 * top(n2)) / top(n1); },
        };
      }
      const [thing, ms, f0s, Fs] = r.pick([["A child on a swing", [20, 25, 30, 40], [0.35, 0.4, 0.45], [10, 15, 20, 30]], ["A heavy church bell", [200, 400, 800], [0.4, 0.5], [50, 80, 100, 150]], ["A block on a spring", [0.5, 1, 2], [1, 1.5, 2, 3], [0.1, 0.2, 0.3, 0.5]], ["A footbridge", [20000, 40000, 50000], [1.5, 1.8, 2], [200, 400, 600, 800]]] as const), m = r.pick(ms), f0 = r.pick(f0s), F = r.pick(Fs), w0 = 2 * PI * f0, slow = F / (m * w0 * w0), each = PI * slow, unit = each > 0.02 ? 1 : each > 0.0004 ? 100 : 1000, len = { 1: "m", 100: "cm", 1000: "mm" }[unit]!, inLen = (m: number) => `${num(m)} m${unit === 1 ? "" : `, or ${num(m * unit)} ${len}`}`;
      if (level === 2) {
        const n = r.pick([5, 8, 10, 12, 15, 20, 30]), t = n / f0, x = each * n * unit;
        if (x / unit > (thing.includes("child") ? 0.7 : 0.5) || (thing.includes("bridge") && x / unit > 0.1)) return null;
        const back = r.chance(0.35);
        return {
          question: back
            ? `${thing} (${num(m)} kg) would swing ${often(f0)} by itself. A force that never gets larger than ${F} N pushes it to and fro at exactly this pace, starting from rest. After how many swings does it get ${n4(x)} ${len} far out? Leave out rubbing.`
            : `${thing} (${num(m)} kg) would swing ${often(f0)} by itself. A force that never gets larger than ${F} N pushes it to and fro at exactly this pace, starting from rest. How far out does it get after ${n} swings? Leave out rubbing.`,
          right: { value: back ? n : x, why: back ? `The size grows as F t/(2 m ω₀). For ${n4(x)} ${len} that takes ${n4(t)} s, and ${n4(t)} × ${num(f0)} = ${n} swings.` : `${n} swings take ${n4(t)} s, and F t/(2 m ω₀) = ${F} × ${n4(t)} / (2 × ${num(m)} × ${n4(w0)}) = ${num(x / unit)} m.` },
          wrong: back ? [
            miss(t, "That is the time in seconds. The question asks for the number of swings.", "other-question", `2 × ${num(m)} × ${n4(w0)} × ${n4(x / unit)} / ${F} = ${num(t)}`),
            miss(n / (2 * PI), "ω₀ has to be in radians a second. You used the swings in a second.", "turns-not-radians", `2 × ${num(m)} × ${num(f0)} × ${n4(x / unit)} / ${F} = ${n4(t / (2 * PI))} s`, `${n4(t / (2 * PI))} × ${num(f0)} = ${num(n / (2 * PI))} swings`),
            miss(n / 2, "The 2 below the line is missing. The push is not at full strength all the time, so on average it adds only half as much.", "steady-pull", `${num(m)} × ${n4(w0)} × ${n4(x / unit)} / ${F} = ${n4(t / 2)} s`, `${n4(t / 2)} × ${num(f0)} = ${num(n / 2)} swings`),
            miss(1, "At its own pace the swing is not endless at once. Each push adds only its own small amount.", "rule-out-of-place", "Infinite at this pace, so 1 swing is enough"),
          ] : [
            miss(x * 2 * PI, "ω₀ has to be in radians a second. You used the swings in a second.", "turns-not-radians", `${F} × ${n4(t)} / (2 × ${num(m)} × ${num(f0)}) = ${inLen((x / unit) * 2 * PI)}`),
            miss(2 * x, "The 2 below the line is missing. The push is not at full strength all the time, so on average it adds only half as much.", "steady-pull", `${F} × ${n4(t)} / (${num(m)} × ${n4(w0)}) = ${inLen((2 * x) / unit)}`),
            miss(slow * unit, "That is how far a steady push of this size would hold it aside. At its own pace each swing adds 3.14 times this.", "steady-pull", `F/k = ${F} / (${num(m)} × ${n4(w0)}²) = ${inLen(slow)}`),
            miss((F * t * t) / (2 * m) * unit, "You used ½ a t², which needs a push that always points the same way. This one goes to and fro, and so does the thing.", "steady-pull", `½ × ${num(F / m)} × ${n4(t)}² = ${inLen((F * t * t) / (2 * m))}`),
          ],
          typed: { unit: back ? "swings" : len, hint: "At its own pace, x = F t/(2 m ω₀) × sin ω₀ t. The size is what stands before the sine. Mind that ω₀ is in radians a second." },
          solution: [`Its own pace is ω₀ = 2π × ${num(f0)} = ${num(w0, 4)} rad/s.`, "From rest, at its own pace, the size of the swing grows evenly: F t/(2 m ω₀).", ...(back ? [`${unit === 1 ? "" : `${n4(x)} ${len} is ${num(x / unit, 4)} m. `}So t = 2 × ${num(m)} × ${num(w0, 4)} × ${num(x / unit, 4)} / ${F} = ${num(t, 4)} s.`, `At ${many(f0, "swing")} a second that is ${num(t, 4)} × ${num(f0)} = ${n} swings.`] : [`${n} swings take ${n} / ${num(f0)} = ${num(t, 4)} s.`, `${F} × ${num(t, 4)} / (2 × ${num(m)} × ${num(w0, 4)}) = ${num(x / unit)} m${unit === 1 ? "" : `, which is ${num(x)} ${len}`}.`])],
          sense: `A steady push of ${F} N would hold it only ${num(slow * unit, 2)} ${len} aside. Each swing adds 3.14 times that.`,
          proof: () => {
            // Push it in small steps, and read the size of the swing from its energy.
            const N = 2000, dt = 1 / f0 / N; let [p, v] = [0, 0], i = 0;
            const size = () => Math.hypot(p, v / w0) * unit;
            for (; back ? size() < x * 0.99999 || i < N / 2 : i < n * N; i++) { v += (-w0 * w0 * p + (F / m) * Math.cos(w0 * (i + 0.5) * dt)) * dt; p += v * dt; }
            return back ? i / N : size();
          },
        };
      }
      const [what, own, asides] = r.pick([["A block on a spring", [1, 1.5, 2, 4, 5], [0.2, 0.3, 0.5, 0.8, 1]], ["A bag on a long strap", [0.4, 0.5], [0.5, 0.8, 1, 1.5, 2]], ["A lamp on a long cord", [0.4, 0.5, 0.8], [0.5, 0.8, 1, 1.5, 2]], ["A small platform on springs", [2, 4, 5], [0.2, 0.3, 0.5]], ["A heavy bell", [0.4, 0.5, 0.8], [0.5, 0.8, 1]]] as const), c = r.pick(asides), g0 = r.pick(own), q = r.pick([0.8, 0.9, 0.95, 0.96, 1.05, 1.1, 1.2, 1.25]), f = g0 * q, gap = Math.abs(f - g0), wait = 1 / gap, top = (2 * c) / Math.abs(1 - q * q), size = r.chance(0.5);
      return {
        question: `${what} would swing ${often(g0)} by itself. A steady push would hold it ${num(c)} cm aside. From rest, a push of this strength now begins to go to and fro ${often(f)}, and there is no rubbing. The swing swells and sinks again and again. ${size ? "How far out does it get when it is largest?" : "How many seconds does one such swell last, from complete rest until it is at rest again?"}`,
        right: { value: size ? top : wait, why: size ? `The forced swing has the size ${num(c)} / ${num(Math.abs(1 - q * q))} = ${num(top / 2)} cm. A free swing of the same size is there as well, and when the two are in step they make ${num(top)} cm.` : `The two paces drift apart by ${many(gap, "swing")} in each second. After ${num(wait)} s they have slipped by one full swing, and the forced and the free swing cancel again.` },
        wrong: size ? [
          miss(top / 2, "That is the steady forced swing alone. From rest a free swing of the same size is there too, and for a moment the two go together.", "one-part-only", `${num(c)} / |1 − ${num(q)}²| = ${num(top / 2)} cm`),
          miss((2 * c) / Math.abs(1 - q), "The ratio of the paces has to be squared.", "square-forgotten", `2 × ${num(c)} / |1 − ${num(q)}| = ${num((2 * c) / Math.abs(1 - q))} cm`),
          miss(2 * c, "That would be right for a very slow push. So near its own pace the swing gets much larger.", "steady-pull", `2 × ${num(c)} = ${num(2 * c)} cm`),
        ] : [
          miss(wait / 2, "After this time the two swings are in step and the swell is largest. Until it is at rest again it takes just as long once more.", "one-part-only", `1 / (2 × ${num(gap)}) = ${num(wait / 2)} s`),
          miss(1 / f, "That is the time of a single push. The swelling is much slower.", "other-question", `1 / ${num(f)} = ${num(1 / f)} s`),
          miss(wait / (2 * PI), "Swings in a second give full swings. No 6.28 is needed here.", "turns-not-radians", `1 / (2π × ${num(gap)}) = ${num(wait / (2 * PI))} s`),
        ],
        typed: { unit: size ? "cm" : "s", hint: size ? "From rest the motion is C (cos ω t − cos ω₀ t). How large can the bracket get?" : "The motion is C (cos ω t − cos ω₀ t). How long does it take until one of the two has made exactly one swing more than the other?" },
        solution: ["From rest the motion is C (cos ω t − cos ω₀ t): a forced swing and a free one, equally large. At the start they cancel.", ...(size ? [`The size of each is C = ${num(c)} / |1 − ${num(q)}²| = ${num(c)} / ${num(Math.abs(1 - q * q))} = ${num(top / 2, 4)} cm.`, "The two paces are not equal, so the two swings slowly slip out of step. When they have slipped by half a swing, the minus has turned into a plus, and they add.", `Then it gets 2 × ${num(top / 2, 4)} = ${num(top)} cm far out.`] : [`One makes ${many(f, "swing")} a second, the other ${num(g0)}. The difference is ${many(gap, "swing")} in each second.`, "They cancel again when one has made exactly one full swing more than the other.", `That takes 1 / ${num(gap)} = ${num(wait)} s.`])],
        sense: size ? `At exactly its own pace it would never stop growing. Here the slip puts an end to it.` : `In between lie ${many(wait * g0, "free swing")}. The closer the two paces, the longer and higher the swell.`,
        // For the size: follow it from rest in small steps through one swell. For the time: two clock hands, until one is a full turn ahead.
        proof: () => {
          if (!size) { let [a, b, t] = [0, 0, 0]; const dt = wait / 5000; while (Math.abs(a - b) < 1 - 1e-9) { a += f * dt; b += g0 * dt; t += dt; } return t; }
          const w = 2 * PI * g0, N = 1000, dt = 1 / g0 / N; let [x, v, most] = [0, 0, 0];
          for (let i = 0; i < wait * g0 * N; i++) { v += (-w * w * x + w * w * c * Math.cos(2 * PI * f * (i + 0.5) * dt)) * dt; x += v * dt; most = Math.max(most, Math.abs(x)); }
          return most;
        },
      };
    },
  },
];

const q = (idea: string, level: 1 | 2 | 3, options: (Miss | null)[], solution: string[], sense: string): About => ({ idea, level, options, solution, sense });
const n = (idea: string, level: 1 | 2 | 3, typed: ({ value: number; why: string } & Miss)[], solution: string[], sense: string): About => ({ idea, level, typed, solution, sense });
const by = (mistake: string, ...work: string[]): Miss => ({ mistake, ...(work.length > 0 && { work }) });

export const coach: LessonCoach = {
  lesson: "harmonic-oscillator", mistakes, ideas,
  questions: {
    // At which moment is the block's acceleration greatest?
    nzb2wq: q("pull-back", 1, [null, by("fast-means-pulled", "It moves fastest there, so it must be pulled hardest there."), by("steady-pull", "One spring, one pull, one acceleration")],
      ["The acceleration comes from the pull: a = −(k/m) x. So it is greatest where the block is farthest from rest.", "That is at the two far ends. There the spring is stretched or pressed the most.", "The block stands still there for an instant, but its velocity is changing fastest: from outward to inward.", "In the middle x is zero, so nothing pulls. There it is fastest, and nothing changes its speed."],
      "A ball thrown straight up does the same. At the top it stands still, and gravity pulls as hard as ever."),
    // A spring has k = 36 N/m and the mass is 4 kg.
    wmw82i: n("pace", 1, [
      miss(9, "9 is k/m, and that is ω squared. The root is still missing.", "root-forgotten", "36 / 4 = 9"),
      miss(1 / 3, "The fraction is turned over. A stiffer spring makes it quicker, so k belongs on top.", "upside-down", "√(4/36) = 0.333"),
      miss(2.09, "That is the time for one full swing, in seconds. The question asks for ω.", "other-question", "2π / 3 = 2.09 s"),
      miss(0.477, "That is the number of swings in a second. ω counts radians, 6.28 for each swing.", "turns-not-radians", "3 / (2π) = 0.477"),
      miss(144, "You multiplied. But a heavier block must be slower, so the mass belongs below the line.", "upside-down", "36 × 4 = 144"),
    ] as Parameters<typeof n>[2], ["For each meter from rest the spring pulls with 36 N, and it has 4 kg to move. That makes 36 / 4 = 9 m/s² for each meter.", "The cosine that solves a = −9 x has a pace whose square is 9.", "So ω = √9 = 3 radians a second."],
    "One full swing takes 6.28 / 3 = 2.1 seconds. That is a calm swing, as you would expect for 4 kg on a soft spring."),
    // You pull the block twice as far before letting go. What happens to the time for one swing?
    iu53po: q("pace", 2, [by("far-takes-longer", "Twice the way, twice the time"), null, by("one-part-only", "Twice as fast, so half the time")],
      ["Compare the two swings place by place: the second one is twice as wide everywhere.", "At each matching place the spring is stretched twice as far and pulls twice as hard. So the block gains speed twice as fast.", "It is therefore twice as quick at every matching place, and it has twice as far to go.", "Twice the way at twice the speed takes the same time. In T = 2π √(m/k) there is no A."],
      "The story goes that Galileo noticed it with a lamp in a church. Every clock with a pendulum or a spring rests on it."),
    // A ball goes around a circle of radius 3 cm, once every 2 seconds.
    "1dbgfzg": n("circle-shadow", 2, [
      miss(6, "That is the average speed: four times 3 cm in 2 seconds. The block is slower at the ends and faster in the middle.", "moves-evenly", "4 × 3 = 12 cm", "12 / 2 = 6 cm/s"),
      miss(1.5, "Once around is not one radius. It is 2π of them, 6.28.", "turns-not-radians", "3 / 2 = 1.5"),
      miss(18.85, "That is how far the ball goes in one turn, in centimeters. A turn takes 2 seconds.", "other-question", "2π × 3 = 18.85 cm"),
      miss(29.6, "That is A ω², the greatest acceleration. In the speed ω comes in only once.", "other-question", "3 × 3.14² = 29.6"),
    ] as Parameters<typeof n>[2], ["The block keeps step with the shadow, so ask when the shadow is fastest.", "Seen from the side, all of the ball's speed shows only when the ball runs straight along the wall. That is in the middle.", "There the shadow is as fast as the ball. The ball goes 2π × 3 = 18.85 cm in each turn, and a turn takes 2 seconds.", "18.85 / 2 = 9.42 cm/s."],
    "The average speed is 6 cm/s, so a top speed of 9.42 is sensible. It is always 1.57 times the average."),
    // A block with ω = 2 rad/s passes the point 3 cm from rest, moving at 8 cm/s.
    "1acp2t4": n("start", 2, [
      miss(7, "You added the two parts. They are a quarter of a swing out of step, so they add like two arrows at a right angle.", "arrows-as-numbers", "8 / 2 = 4 cm", "3 + 4 = 7 cm"),
      miss(8.54, "The speed went in as if it were a distance. Divide it by ω first.", "speed-is-no-distance", "√(3² + 8²) = 8.54"),
      miss(4, "So far it would get with this speed from the middle. But it is already 3 cm out, with energy in the spring.", "one-part-only", "8 / 2 = 4 cm"),
      miss(3, "At 3 cm it is still moving, so it goes on farther out. It turns around only where its speed is zero.", "one-part-only"),
      miss(25, "25 is the square of the amplitude. The root is still missing.", "other-question", "3² + 4² = 25"),
    ] as Parameters<typeof n>[2], ["The speed of 8 cm/s is good for a distance of v₀/ω = 8 / 2 = 4 cm.", "The part from the place, 3 cm, and the part from the speed, 4 cm, are a quarter of a swing out of step. So their squares add.", "3² + 4² = 25, and √25 = 5 cm."],
    "It is more than 3 cm, as it must be, because the block is still moving there. And it is less than 3 + 4."),
    // A 0.5 kg block is pulled 0.2 m on a spring with k = 50 N/m.
    "36j662": n("energy", 1, [
      miss(20, "The root is missing. k A/m is the greatest acceleration, and not a speed.", "root-forgotten", "0.2 × 50 / 0.5 = 20"),
      miss(2.83, "You took the full force at the end for the whole way. It fades to zero on the way in, so only half of that work is done.", "steady-pull", "50 × 0.2² = 2 J = ½ × 0.5 × v²", "v = √8 = 2.83 m/s"),
      miss(1, "That is the energy in joules. Now ask how fast 1 J makes a block of 0.5 kg.", "other-question", "½ × 50 × 0.2² = 1"),
      miss(10, "That is ω, in radians a second. The top speed is A ω, so the 0.2 m belong to it.", "other-question", "√(50/0.5) = 10"),
      miss(4.47, "The stretch comes into the energy as a square. You used it only once.", "square-forgotten", "½ × 50 × 0.2 = 5", "v = √(2 × 5 / 0.5) = 4.47"),
    ] as Parameters<typeof n>[2], ["The stretched spring holds ½ k A² = ½ × 50 × 0.2² = 1 J.", "In the middle the spring is relaxed, so the whole joule is motion: ½ m v² = 1 J.", "v² = 2 × 1 / 0.5 = 4, so v = 2 m/s.", "The other way: ω = √(50/0.5) = 10, and A ω = 0.2 × 10 = 2 m/s."],
    "Two roads, one answer. And 2 m/s is a brisk walk, which looks right for a small block on such a spring."),
    // You push just as hard at twice its natural frequency.
    tobuqv: n("driven", 2, [
      miss(3 / 5, "There is a minus between 1 and r². With a plus the swing could never grow near its own pace.", "lost-sign", "1 + 2² = 5", "3 / 5 = 0.6 cm"),
      miss(6, "Pushing twice as often does not swing it twice as far. Above its own pace it is turned back before it has got going.", "more-pushes", "3 × 2 = 6 cm"),
      miss(9, "The 3 from the bracket belongs below the line. Above its own pace the swing gets smaller.", "upside-down", "3 × 3 = 9 cm"),
      miss(3, "The ratio has to be squared: 1 − 2² is −3, and not −1.", "square-forgotten", "1/(1 − 2) = −1", "3 × 1 = 3 cm"),
      miss(0.75, "You left out the 1. It stands for the pull of the spring, which works all the time.", "one-part-only", "3 / 2² = 0.75 cm"),
    ] as Parameters<typeof n>[2], ["Only the ratio of the two paces matters: r = 2, and r² = 4.", "Compared with a very slow push the swing is 1/(1 − 4) = −1/3 times as large.", "3 cm × 1/3 = 1 cm. The minus sign says that it moves against the push."],
    "Just above its own pace it would still swing far. But at twice its own pace it can no longer follow, so less than 3 cm is right."),
    // Pushing exactly at ω₀ gives an endless swing. What do you expect with a real block?
    lvocsk: q("own-pace", 2, [by("rule-out-of-place", "At ω = ω₀ the formula gives infinity."), by("rule-out-of-place", "Dividing by zero is not allowed, so nothing happens."), null],
      ["The formula was found for a steady swing at the pace of the push. At exactly ω₀ there is no such swing, and that is all the zero below the line says.", "So begin from rest. Each push goes along with the motion and adds the same small amount: the size is F t/(2 m ω₀).", "It grows with every push, and in our formula nothing ends it.", "In a real block rubbing takes away more, the larger the swing, until it balances the pushes. Or the spring is stretched so far that it breaks."],
      "On a playground a small push in every swing takes a child up high, but never in one go."),
  },
};
