import { moving, solve } from "../tools";
import type { About, Idea, LessonCoach, Made, Miss, Mistake, Value } from "../types";
import { G_EARTH as g, many, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "far-takes-longer", habit: "everyday", name: "Farther out takes longer",
    thinking: "A longer trip takes more time. That's true for every walk, and for every drive at a steady speed. So it seems a block that's pulled farther out should need longer to get there and back.",
    why: [
      "Hang a bunch of keys from a rubber band. Pull it down 2 cm, let go and time ten bounces, then do the same with 4 cm. The ten bounces take the same time, even though the keys have twice as far to go.",
      "That works because the band also pulls twice as hard from the first moment, so the keys move twice as fast at every point. Twice the distance at twice the speed takes the same time.",
    ],
    fix: "Look for A in T = 2π √(m/k). It isn't there. Only the mass and the stiffness set the time.",
    always: "It goes farther, but it also goes faster, so the time stays the same.",
  },
  {
    id: "fast-means-pulled", habit: "change", name: "Fastest means pulled hardest",
    thinking: "When something races along, it seems that something must be pulling it hard right then. And when it stands still, nothing seems to be acting on it. After all, an engine roars loudest at top speed.",
    why: [
      "Throw a ball straight up. At the top it stands still for an instant. If nothing pulled on it there, it would just stay up. But gravity pulls as hard as ever, and that's what turns it around.",
      "The block at the far end is in the same situation. It stands still for an instant, but that's exactly where the spring is stretched the most. In the middle the spring is relaxed and doesn't pull at all. The block races through on the speed it picked up on the way in.",
    ],
    fix: "The pull depends on where the block is. The speed depends on what the pull has done so far.",
    always: "Far end: strongest pull, no speed. Middle: no pull, top speed.",
  },
  {
    id: "steady-pull", habit: "limits", name: "Treated a changing force as steady",
    thinking: "Falling stones, braking cars and things hanging at rest have taught you rules for a force that stays the same: one acceleration for the whole trip, work as force times distance, a spring that stretches until it holds the force. Those are the rules that come to mind first. But here the force keeps changing.",
    why: [
      "Stretch a rubber band slowly. The first centimeter is easy, and the fifth takes real effort. The pull isn't one number, because it grows from zero.",
      "So the work isn't the final force times the distance. Along the way the force was smaller, only half as large on average, and that's where the ½ in ½ k A² comes from. In the same way, after you let go, the acceleration fades from its largest value to nothing in the middle.",
    ],
    fix: "Before you use a rule, ask whether the force stays the same. For a spring, use k x at one place, ½ k x² for the whole stretch, and the cosine for the time. If a push goes back and forth, compare its frequency with the natural frequency.",
    always: "If the force changes along the way, rules for a steady force don't work.",
  },
  {
    id: "root-forgotten", habit: "scaling", name: "Left out the square root",
    thinking: "You had the important part right: stiffer is faster and heavier is slower. It's natural to expect that to go in proportion, four times the mass and four times the time. But there's a square root in between.",
    why: [
      "Four times the mass gets a quarter of the acceleration, but that doesn't mean four times the time. Distance grows with the square of the time, so twice the time is enough to make up for it: a quarter times 2 times 2 is 1.",
      "The units say so too. Stiffness divided by mass comes out in \"per second, squared\", but ω has to be in \"per second\". Only the root turns one into the other.",
    ],
    fix: "Write ω² = k/m first, then take the root as a separate step.",
    always: "k/m is ω squared, so take the root.",
  },
  {
    id: "upside-down", habit: "sums", name: "Flipped the fraction",
    thinking: "You had the right numbers, but they went together the other way around, so more of something gave less, or less gave more. That happens easily here, because the stiffness is on top in the formula for ω and on the bottom in the one for the time of a swing.",
    why: [
      "Think of things you've felt. A loaded truck on soft springs sways slowly, while a small bell made of stiff metal vibrates a thousand times a second. So stiffness has to make it fast, and mass has to make it slow.",
      "Or put in something huge. A thousand tons on a small spring would hardly get going at all. If your formula makes it race, the fraction is upside down.",
    ],
    fix: "Say in words what should happen when one number gets larger. Then see if your fraction does that.",
    always: "Stiff is fast, heavy is slow. Test it with one huge number.",
  },
  {
    id: "turns-not-radians", habit: "units", name: "Mixed up swings, radians and degrees",
    thinking: "Swings per second, radians per second and the degrees on a calculator all describe the same turning, so it's easy for one to slip in for another. And since there's no circle in sight, it's hard to notice.",
    why: [
      "One full swing is one turn of the imaginary ball, and one turn is 6.28 radians. So a block with ω = 6.28 makes one swing per second, not six.",
      "Try cos 1 on your calculator. In radians it's 0.54, but in degrees it's 0.9998. With the wrong setting, it looks as if the block never moved.",
    ],
    fix: "ω is always in radians per second. Multiply the swings per second by 6.28 to get ω, and divide 6.28 by ω to get the time for one swing.",
    always: "One swing is 6.28 radians. Set the calculator to radians.",
  },
  {
    id: "drops-out", habit: "everyday", name: "Used something that cancels",
    thinking: "Heavy things feel slow, and strong gravity feels fast. The number is even there in the question, so it seems it has to matter.",
    why: [
      "Put a heavy child and a light child on two equal swings and let go of both at once. They stay in step. Gravity pulls harder on the heavier one, but there's also more to get moving, and the two cancel, just as they do in falling.",
      "For a weight on a spring, it's gravity that drops out. On the Moon the weight wouldn't hang as far down, but it would bob just as fast. A steady pull shifts the resting place and does nothing else.",
    ],
    fix: "Write the law in letters before you put in numbers, and see what shows up on both sides.",
    always: "Write the law in letters first. What cancels can't matter.",
  },
  {
    id: "arrows-as-numbers", habit: "adding", name: "Added two parts that are out of step",
    thinking: "The start gives one part of the swing and the shove gives the other, and you combined them like two distances along a road. That would be right if both were at their largest at the same moment.",
    why: [
      "They never are. The part from the start is a cosine, which is largest right away. The part from the shove is a sine, which is largest a quarter of a swing later. When one is at its peak, the other is zero.",
      "On the circle they're two arrows at a right angle, so 3 and 4 make 5, not 7. The energies agree. Energies do add, and since they go as the squares of the distances, it's the squares that add.",
    ],
    fix: "Draw the two parts as the short sides of a right triangle. The amplitude is the long side.",
    always: "A quarter swing out of step: square, add, take the root.",
  },
  {
    id: "speed-is-no-distance", habit: "names", name: "Treated a speed as a distance",
    thinking: "The question gives a distance in centimeters and a speed in centimeters per second. The two numbers look so much alike that the speed went straight in as if it were a distance.",
    why: [
      "Give the same shove to a block on a soft spring and to one on a stiff spring. The soft spring lets it run far, while the stiff one turns it around almost at once. So the speed alone can't tell you how far something gets.",
      "The units show the way out. Centimeters per second, divided by ω in \"per second\", gives centimeters. So v₀/ω is how far this shove would carry the block on this spring.",
    ],
    fix: "Turn the speed into a distance first, v₀/ω. Only then combine it with x₀.",
    always: "Divide the speed by ω before you combine it with a distance.",
  },
  {
    id: "other-question", habit: "reading", name: "Answered another question",
    thinking: "What you worked out really does belong to this motion, and you may well need it along the way. It just isn't the quantity the question asks for.",
    why: [
      "One swinging block has many true numbers. With ω = 5 radians per second and A = 0.1 m, the time for one swing is 1.26 s, the top speed is 0.5 m/s and the greatest acceleration is 2.5 m/s². They're all correct, but they answer different questions.",
      "The units keep them apart. Seconds, meters per second, meters per second squared: say the unit of your number out loud, and you'll hear whether it fits the question.",
    ],
    fix: "Before you answer, say what your number is, with its unit. Then compare that with the last sentence of the question.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "square-forgotten", habit: "scaling", name: "Forgot the square",
    thinking: "Twice as much of one thing, so twice as much of the other. That sounds fair, and it's often true. But here something is squared: the distance or the speed in an energy, or the frequency when something is pushed.",
    why: [
      "Stretch a spring by 1 cm, then by one more. The second centimeter takes three times as much work as the first, because now you're pulling on a spring that's already stretched. So at 2 cm it holds four times the energy it had at 1 cm.",
      "The frequency comes in twice for a similar reason. A faster rhythm makes the speeds larger, and it also makes them change more quickly. That's why the law has ω² in it, and not just ω.",
    ],
    fix: "Write the square down before you put in numbers, and take the root when you go back the other way.",
    always: "Is there a small ² in the rule? Then double means four times.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one of two parts",
    thinking: "One part stands out in the question, and that's the one you worked with. The other is there at the same time and easy to miss: the starting position as well as the shove, a second mass, a second spring, or the trip back.",
    why: [
      "Pull a child on a swing back and let go, and they come up to the same height. Pull them back just as far and give them a push as well, and they go higher. So it matters where they start and how fast.",
      "If you follow the energy, nothing gets lost. At the start there may be some in the spring and some in the motion, and at the far end all of it has to be in the spring. Leave one of the two out, and energy has vanished.",
    ],
    fix: "Make a list before you calculate: everything that moves, everything that pulls, and both energies at the start.",
    always: "Where is it, and how fast is it going? Both count.",
  },
  {
    id: "more-pushes", habit: "everyday", name: "Push faster, swing more",
    thinking: "If pushing makes it swing, then pushing more often should make it swing more. Most work is like that: the more you do, the more you get.",
    why: [
      "Push a child on a swing three times as often as the swing comes back. Many of your pushes now meet the child coming toward you, so they slow the swing down. One gentle push per swing does far more.",
      "Everything that swings has its own natural frequency. If you shake it much faster than that, it gets pushed back before it has really started moving. A phone that buzzes 150 times a second hardly moves your hand.",
    ],
    fix: "Compare the two frequencies first, using the ratio ω/ω₀. Well below 1 it follows the push, near 1 it swings far, and far above 1 it hardly moves.",
    always: "What counts isn't how often you push, but how close you are to the natural frequency.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Lost the direction",
    thinking: "You had the right pieces, but a minus sign got lost, or one came in where it doesn't belong. It looks like a small detail, but it turns a direction around, or turns a difference into a sum.",
    why: [
      "Take the minus out of −k x. Then a spring would push a block that's on the right even farther to the right, and it would fly away and never come back. The whole swing depends on that one sign.",
      "A minus sign in front of a swing means it moves the opposite way. Hold a heavy bag by a long strap and move your hand quickly back and forth. Whenever your hand is going one way, the bag is going the other.",
    ],
    fix: "Choose which way is plus, and say in words where the block is and which way it's pulled. Then compare that with the sign you got.",
    always: "The pull always points back to the resting place.",
  },
  {
    id: "rule-out-of-place", habit: "limits", name: "Used a rule where it doesn't hold",
    thinking: "The rule you used is a true one, and it has served you well. But every rule only holds under certain conditions, and here they weren't met. Nothing warns you about that. The formula goes on giving answers, or it leaves you dividing by zero.",
    why: [
      "Take the formula for the steady swing. At the natural frequency it says infinity. But after one second the hand has given only one second's worth of pushes, and gentle pushes can't make an infinite swing that fast. The formula was found for a swing that never changes, and at this frequency there isn't one, so it has nothing to say.",
      "The rule that every push adds the same amount from rest has its limits too. It holds only at exactly the natural frequency. If you're a little off, the pushes slowly get out of step and take back what they gave.",
    ],
    fix: "Say the condition along with the rule: for a steady swing, exactly at the natural frequency, as long as nothing sticks or breaks.",
    always: "When a formula says infinity, ask what it took for granted.",
  },
  {
    id: "moves-evenly", habit: "change", name: "Assumed it moves evenly",
    thinking: "Even motion is the easiest to picture: the same speed all the way, or a speed that changes in equal steps. For a train between two stations that's nearly right. So you treated something here as even when it isn't.",
    why: [
      "The block takes a quarter of the swing to get from the far end to the middle. It's slow at first, because it has just turned around, and near the middle it races. In the first half of that time it covers only 29 percent of the distance, and in the second half the other 71.",
      "On the circle, it's the ball that moves evenly. Its shadow doesn't. When the ball is moving straight toward the wall or away from it, the shadow hardly moves, and when the ball is moving along the wall, the shadow is fastest.",
    ],
    fix: "Let the angle grow evenly, as ω t. Then take the cosine to get from the angle to the position.",
    always: "The angle grows evenly. The position doesn't.",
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
    id: "pull-back", name: "Where it's pulled and where it races",
    spot: "The question asks where the speed, the pull or the acceleration is greatest, or how large the acceleration is somewhere in the swing.",
    teach: [
      "Hold a plastic ruler upright in your fist and pull its tip to one side with a finger. The farther you bend it, the harder it presses against your finger. If you hold it there, the tip is at rest and the push is at its strongest. Now let go. The tip whips through the middle, and right there the ruler is straight and doesn't push at all. A spring does exactly the same thing.",
      "So the pull and the speed are large in opposite places. The pull is proportional to the distance from the resting place, so at 4 cm it's twice as strong as at 2 cm, and at rest it's zero. The speed is what the pull has built up on the way in, or hasn't taken away yet on the way out.",
      "As a formula that's a = −(k/m) x, or a = −ω² x. Say ω = 3 per second. At x = 2 cm the block's acceleration is 9 × 2 = 18 cm/s², and at 4 cm it's 36. The minus sign says it points back toward the middle. The greatest acceleration is at the far end, A ω².",
    ],
    see: {
      demo: { module: "oscillator", params: { springConstant: 20, mass: 1, damping: 0, displacement: 0.6 }, sliders: ["displacement", "springConstant"] },
      guess: "Run it and watch the readings for the speed and the spring force. When the speed is greatest, what does the force say? Pause it at the far end and in the middle to compare.",
      saw: "At the far end the force is 12 N and the speed is zero. In the middle the speed is about 2.7 m/s and the force is zero. When one is at its largest, the other is zero.",
    },
    plan: [
      "Find the resting place, and say how far from it the thing is.",
      "The pull and the acceleration are proportional to that distance, and they point back.",
      "The speed is greatest in the middle and zero at the far ends.",
      "For a number, use a = ω² x, with ω in radians per second. At the far end x is A.",
    ],
    say: {
      ask: "At the far end the block is standing still. So how can its acceleration be greatest there?",
      points: ["Acceleration is how fast the velocity changes, not how large it is", "The spring is stretched the most at the far end", "So the pull is strongest there", "It turns the velocity from outward to inward"],
      model: "Standing still for an instant isn't the same as staying still. Just before, the block was moving outward, and just after, it's moving inward. So its velocity is changing, and it changes fastest there because that's where the spring is stretched the most and pulls the hardest. In the middle it's the other way around: the block has lots of speed, but nothing is changing it.",
    },
    step: "Three curves from one motion",
    before: { lesson: "describing-motion", what: "what acceleration is, and how it differs from speed" },
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.6)) {
          const [thing, end, rest] = r.pick([["A block swings on a spring", "at the far ends", "in the middle"], ["The tip of a plucked ruler swings up and down", "at its highest and lowest point", "where the ruler is straight"], ["The middle of a guitar string swings back and forth", "where it's farthest out", "where the string is straight"], ["A small ball swings on a long string", "at the far ends", "at the lowest point"], ["The top of a tall tower sways in the wind", "where it's farthest out", "where the tower is straight"], ["A buoy bobs up and down in calm water", "at its highest and lowest point", "at the height where it floats at rest"], ["A weight bobs on a rubber band", "at its highest and lowest point", "at the height where it hangs at rest"], ["A car sways on its springs after a bump", "at its highest and lowest point", "at its usual height"]] as const);
          const [what, atEnd] = r.pick([["its speed", false], ["its acceleration", true], ["the pull back toward rest", true], ["its energy of motion", false], ["the energy stored by the pull", true]] as const), most = r.chance(0.65), far = atEnd === most, cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
          return {
            question: `${thing}. The swing is small. Where is ${what} ${most ? "greatest" : "zero"}?`,
            right: { text: cap(far ? end : rest), value: far ? "end" : "rest", why: atEnd ? `The pull is proportional to the distance from rest. ${most ? "That distance is greatest there." : "That distance is zero there."}` : most ? "It was pulled inward all the way in, so it kept getting faster. From here on it gets slowed down." : "It turns around there, so for an instant it stands still." },
            wrong: [
              { ...pick(cap(far ? rest : end), atEnd ? `There it's ${most ? "fastest, but it's just passing its resting place, so nothing pulls it back" : "standing still for an instant, but that's where it's pulled the hardest"}.` : most ? "It stands still there for an instant, even though it's pulled the hardest. A strong pull doesn't mean a high speed." : "It's fastest there. The pull is zero, but the speed isn't.", "fast-means-pulled"), value: far ? "rest" : "end" },
              { ...pick(most ? "It's the same everywhere" : "Nowhere", most ? "It changes all the time, because the distance from rest changes." : "There are places like that, and it passes one of them again and again.", atEnd ? "steady-pull" : "moves-evenly"), value: "same" },
            ],
            solution: ["The pull back is proportional to the distance from the resting place. So it's zero at rest and greatest at the farthest points.", "The pull builds up speed on the way in and takes it away on the way out. So the speed is greatest at the resting place, and zero where the motion turns around.", `The question asks where ${what} is ${most ? "greatest" : "zero"}, and that's ${far ? end : rest}.`],
            sense: "The pull and the speed take turns. When one is at its greatest, the other is zero.",
            proof: () => {
              const at = [0, 0.5, 1].map((x) => { let best = { gap: 9, v: 0 }; moving({ x: 1 }, (b) => [-b.x, 0], (b) => { const gap = Math.abs(b.x - x); if (gap < best.gap) best = { gap, v: Math.abs(b.vx) }; return b.x <= 0; }, 0.001); return atEnd ? x : best.v; });
              return ["rest", "half", "end"][at.indexOf(most ? Math.max(...at) : Math.min(...at))];
            },
          };
        }
        const x1 = r.pick([2, 3, 4, 5, 6]), k = r.pick([0.5, 1.5, 2, 2.5, 3]), x2 = x1 * k, a1 = r.pick([0.4, 0.6, 0.8, 1.2, 1.5, 2, 3]), a2 = a1 * k, thing = r.pick(["A block on a spring", "A weight on a rubber band", "The tip of a springy ruler", "The float of a fishing line"]);
        return {
          question: `${thing} is ${num(x1)} cm from its resting place, and its acceleration there is ${num(a1)} m/s². How large is the acceleration when it's ${num(x2)} cm from rest?`,
          right: { value: a2, why: `The acceleration is proportional to the distance from rest. ${num(k)} times the distance gives ${num(k)} times the acceleration, ${num(a2)} m/s².` },
          wrong: [
            miss(a1, "That would be right for a steady pull, like gravity. A spring's pull changes with the distance.", "steady-pull", `Still ${num(a1)} m/s²`),
            miss(a1 / k, "It goes the other way. The farther out it is, the stronger the pull.", "upside-down", `${num(a1)} × ${num(x1)} / ${num(x2)} = ${num(a1 / k)}`),
            miss(a1 * k * k, "That's how the energy grows, with the square of the distance. The pull and the acceleration are just proportional to the distance.", "other-question", `${num(a1)} × ${num(k)}² = ${num(a1 * k * k)}`),
          ],
          typed: { unit: "m/s²", hint: "a = −ω² x, and ω stays the same. How many times as far from rest is it now?" },
          solution: [`The acceleration is ω² x, so it's proportional to the distance from rest.`, `${num(x2)} cm is ${num(x2)} / ${num(x1)} = ${num(k)} times as far.`, `So the acceleration is ${num(k)} × ${num(a1)} = ${num(a2)} m/s², back toward rest.`],
          sense: k > 1 ? "It's farther out, so it's pulled harder. That fits." : "It's closer to rest, so it's pulled less. That fits.",
          proof: () => { const pull = a1 / x1; return Math.abs(later(pull, x2, 0, 1e-4 / Math.sqrt(pull)).vx) / (1e-4 / Math.sqrt(pull)); },
        };
      }
      const [thing, As, fs, unit] = r.pick([["The cone of a loudspeaker", [0.5, 1, 2, 3], [40, 50, 60, 80, 100], "mm"], ["The piston of an engine", [35, 40, 45], [15, 20, 30, 50], "mm"], ["The tip of a diving board, right after the jump,", [80, 100, 150], [3, 4, 5], "mm"], ["The needle of a sewing machine", [12, 15, 18], [10, 12, 15], "mm"], ["The head of an electric toothbrush", [1, 1.5, 2], [100, 150, 200, 250], "mm"]] as const);
      if (level === 2) {
        const A = r.pick(As), f = r.pick(fs), w = 2 * PI * f, a = (A / 1000) * w * w, m = num(A / 1000);
        return {
          question: `${thing} moves back and forth like a block on a spring, ${f} times a second. It gets ${num(A)} ${unit} away from its resting place each way. How large is its greatest acceleration?`,
          right: { value: a, why: `ω = 2π × ${f} = ${n4(w)} rad/s, and at the far end the acceleration is A ω² = ${m} × ${n4(w)}² = ${num(a)} m/s².` },
          wrong: [
            miss((A / 1000) * f * f, `You used ${f} swings per second as ω, but one swing is 6.28 radians.`, "turns-not-radians", `${m} × ${f}² = ${num((A / 1000) * f * f)} m/s²`),
            miss((A / 1000) * w, "That's A ω, the top speed in the middle. The acceleration has one more ω in it.", "other-question", `${m} × ${n4(w)} = ${num((A / 1000) * w)}`),
            miss(32 * (A / 1000) * f * f, "You used ½ a t² for the trip from the end to the middle. That rule needs a steady pull, and this one fades along the way.", "steady-pull", `A quarter swing takes 1 / (4 × ${f}) = ${n4(1 / (4 * f))} s`, `2 × ${m} / ${n4(1 / (4 * f))}² = ${num(round(32 * (A / 1000) * f * f))} m/s²`),
          ],
          typed: { unit: "m/s²", hint: "First get ω in radians per second. Then use a = ω² x at the place where x is greatest. Watch out for the millimeters." },
          solution: [`One swing is 6.28 radians, so ω = 2π × ${f} = ${num(w, 4)} rad/s.`, "The acceleration is ω² x, so it's greatest where x is greatest, at the far end.", `There x = ${num(A)} mm = ${m} m, so a = ${m} × ${num(w, 4)}² = ${num(a)} m/s².`],
          sense: `That's ${num(a / g, 2)} times the acceleration of a falling stone, over such a short distance. Nothing loose could ride along on it.`,
          proof: () => { const x = (t: number) => (A / 1000) * Math.cos(2 * PI * f * t), h = 1e-3 / f; return Math.abs(x(h) - 2 * x(0) + x(-h)) / (h * h); },
        };
      }
      const side = r.chance(0.45), mu = side ? r.pick([0.2, 0.3, 0.4, 0.5, 0.6]) : 1, most = mu * g, M = num(most);
      const [thing2, where, base, amps, rates] = r.pick(side
        ? [["cup", "stands loose on a tray that someone shakes", "tray", [5, 10, 20], [2, 3, 4, 5]], ["box", "lies loose on the floor of a truck that sways", "floor", [20, 30, 50, 80], [0.8, 1, 1.2, 1.5]], ["book", "lies loose on a shelf that an earthquake shakes", "shelf", [10, 20, 40], [1, 1.5, 2, 3]]] as [string, string, string, number[], number[]][]
        : [["coin", "lies loose on a plate that moves", "plate", [1, 2, 5, 10], [2, 3, 4, 5, 6, 8, 10]], ["grain of sand", "lies loose in the cone of a loudspeaker, and the cone moves", "cone", [0.1, 0.2, 0.3, 0.5], [20, 25, 30, 40, 50]], ["toy brick", "lies loose on a shaking table that moves", "table", [5, 10, 20, 30], [2, 3, 4, 5, 6]], ["nut", "lies loose on the lid of a running motor, and the lid moves", "lid", [0.2, 0.4, 0.5, 1], [12, 15, 20, 25, 30]]]);
      const ask = r.chance(0.5), A0 = r.pick(amps), f0 = r.pick(rates), w = ask ? 2 * PI * f0 : Math.sqrt(most / (A0 / 1000)), A = ask ? (most / (w * w)) * 1000 : A0, f = w / (2 * PI), end = `before the ${thing2} starts to ${side ? "slip" : "lift off"}`, inMm = (x: number) => `${num(x)} m, or ${num(x * 1000)} mm`;
      const limit = side ? `Only friction carries it along, and that can give it at most ${num(mu)} × 9.8 = ${M} m/s².` : "Only gravity can pull it down, and that gives it at most 9.8 m/s².";
      return {
        question: `A ${thing2} ${where} ${side ? "sideways" : "up and down"} like a block on a spring, ${ask ? `${often(f0)}` : `going ${num(A0)} mm each way from rest`}.${side ? ` Friction can hold it with at most ${num(mu)} times its weight.` : ""} ${ask ? `How far from rest can the ${base} go, in millimeters,` : `How many times a second can the ${base} swing`} ${end}?`,
        right: { value: ask ? A : f, why: `The greatest acceleration is A ω². ${limit} ${ask ? `So A = ${M} / ${n4(w)}² = ${num(A / 1000)} m.` : `So ω = √(${M} / ${below(A0 / 1000)}) = ${n4(w)} rad/s, and that's ${num(f)} swings per second.`}` },
        wrong: ask ? [
          miss((most / (f0 * f0)) * 1000, `You used ${many(f0, "swing")} per second as ω, but one swing is 6.28 radians.`, "turns-not-radians", `${M} / ${num(f0)}² = ${inMm(most / (f0 * f0))}`),
          miss((most / w) * 1000, "ω is squared here. It comes in once for the speed and once more for the acceleration.", "square-forgotten", `${M} / ${n4(w)} = ${inMm(most / w)}`),
          miss(2 * A, "That's the whole distance from one end to the other. The question asks how far it can go from rest.", "other-question", `2 × ${n4(A)} = ${num(2 * A)}`),
          ...(side ? [miss((g / (w * w)) * 1000, `You used the full 9.8 m/s², which is right for something that lifts off. Sideways, only friction carries the ${thing2} along, and that's just a fraction of the weight.`, "rule-out-of-place", `9.8 / ${n4(w)}² = ${inMm(g / (w * w))}`)] : []),
        ] : [
          miss(w, "That's ω, in radians per second. One swing is 6.28 radians.", "turns-not-radians", `√(${M} / ${below(A0 / 1000)}) = ${num(w)}`),
          miss((w * w) / (2 * PI), `A ω² = ${M} gives you ω squared, so you still have to take the root.`, "root-forgotten", `${M} / ${below(A0 / 1000)} = ${n4(w * w)}, and ${n4(w * w)} / (2π) = ${num((w * w) / (2 * PI))}`),
          miss(1 / f, "That's the time for one swing, in seconds. The question asks how many swings there are in a second.", "other-question", `2π / ${n4(w)} = ${num(1 / f)}`),
        ],
        typed: { unit: ask ? "mm" : "swings per second", hint: `Where in the swing is the acceleration greatest? And what's the largest acceleration that ${side ? "friction" : "gravity"} can give the ${thing2}?` },
        solution: [`The ${thing2} isn't glued down. ${limit}`, side ? `The ${base} turns around at the ends of its swing, and that's where its acceleration is greatest: A ω². If that's more than friction can give, the ${base} gets pulled out from under the ${thing2}.` : `Near the top the ${base} accelerates downward, and hardest at the very top: A ω². If that's more than gravity can give, the ${base} drops away faster than the ${thing2} can fall.`, ask ? `So the limit is A ω² = ${M}, with ω = 2π × ${num(f0)} = ${num(w, 4)} rad/s.` : `So the limit is A ω² = ${M}, with A = ${num(A0 / 1000)} m. That gives ω² = ${num(w * w, 4)} and ω = ${num(w, 4)} rad/s.`, ask ? `A = ${M} / ${num(w * w, 4)} = ${num(A / 1000)} m, which is ${num(A)} mm.` : `One swing is 6.28 radians, so ${num(w, 4)} / (2π) = ${num(f)} swings per second.`],
        sense: `It doesn't matter how heavy the ${thing2} is. The mass is on both sides and cancels.`,
        // Two things side by side from the end of a swing: one gets the largest acceleration it can, the other goes with the support. After a moment they must have moved alike.
        proof: () => { const t = 1e-3 / w, moved = (a: number, p: number) => 2 * a * Math.sin((p * t) / 2) ** 2, can = (most * t * t) / 2; return ask ? solve((a) => moved(a, w) - can, 1e-7, 10) * 1000 : solve((p) => moved(A0 / 1000, p) - can, w / 10, w * 10) / (2 * PI); },
      };
    },
  },
  {
    id: "pace", name: "What sets the frequency",
    spot: "You're given a stiffness, a mass or a length, and asked for ω, for the time of one swing, or how it changes. Pendulums, floating things and circuits belong here too.",
    teach: [
      "Hold a ruler on the edge of a table so that part of it sticks out, and pluck it. If only a short part sticks out it buzzes, and if a long part does it wobbles slowly, because the short end is stiffer. Now stick a lump of clay on the tip. It gets slower, because there's more to move. Pluck it harder and it swings wider, but the note stays the same. So what matters is how stiff it is and how heavy, but not how far you pull it.",
      "The two come together as a fraction, k/m, which tells you how many newtons pull on each kilogram for every meter it's away from rest. With k = 50 N/m and m = 2 kg that's 25, so the law is a = −25 x. A cosine solves it if its ω, squared, is 25, so ω = 5 radians per second. One swing is 6.28 radians and takes 6.28 / 5 = 1.26 s.",
      "Now look for the same law elsewhere. In a pendulum with a small swing, the pull is (m g/L) x, and the mass cancels: ω² = g/L. In a circuit, the coil plays the part of the mass and the capacitor the part of the spring. Find the pull for each meter, divide by the mass that has to move, take the root, and you have ω.",
    ],
    see: {
      demo: { module: "oscillator", params: { springConstant: 20, mass: 1, damping: 0, displacement: 0.3 }, sliders: ["displacement", "mass", "springConstant"] },
      guess: "Release the block at 0.3 m and time a few swings. Then release it at 0.9 m, three times as far out. Will a swing take three times as long, a bit longer, or just as long? After that, go back to 0.3 m and try 4 kg instead of 1 kg.",
      saw: "A swing takes the same 1.40 s from 0.3 m and from 0.9 m. With four times the mass it takes 2.81 s, which is twice as long, not four times.",
    },
    plan: [
      "Find how hard it's pulled for each meter away from rest. For a spring that's k.",
      "Divide by the mass that moves, all of it. That gives you ω².",
      "Take the root to get ω, in radians per second.",
      "One swing takes 6.28 / ω, and the number of swings per second is ω / 6.28.",
      "Check: stiffer has to be faster, and heavier has to be slower.",
    ],
    say: {
      ask: "You pull the block twice as far out. Why doesn't a swing take longer?",
      points: ["It has twice as far to go", "But the pull is twice as strong at the start, and at every matching point", "So it moves twice as fast all along", "Twice the distance at twice the speed takes the same time"],
      model: "It's true that the block has twice as far to go. But a spring that's stretched twice as far also pulls twice as hard. So the block picks up speed twice as fast, and at every matching point of the swing it's moving twice as fast. Twice the distance at twice the speed takes exactly the same time.",
    },
    step: "The time for one swing",
    before: { lesson: "newtons-laws", what: "force is mass times acceleration, and the block on a spring in small steps" },
    make: (r, level): Made | null => {
      const time = (w2: number) => (2 * PI) / Math.sqrt(w2);
      if (level === 1) {
        if (r.chance(0.4)) {
          const kind = r.int(0, 2), T = r.pick(kind === 1 ? [1.8, 2, 2.2, 2.4, 2.5, 3] : [0.6, 0.8, 1.2, 1.5, 1.8, 2]), k = r.pick([2, 3, 4]), times = ["", "", "twice", "three times", "four times"][k];
          const [tell, ask] = [
            [`${r.pick(["A block on a spring", "A weight on a rubber band", "A toy bird on a spring"])} is pulled ${r.pick([2, 3, 4, 5])} cm from rest and let go. One full swing takes ${num(T)} s.`, `Now it's stopped, pulled ${times} as far and let go again. How long does a swing take?`],
            [`A ${r.pick(["lamp", "bag", "wooden ball"])} hangs on a long cord and sways a little. One full swing takes ${num(T)} s.`, `Then something ${times} as heavy is hung on the same cord, with its center at the same place. How long does a small swing take now?`],
            [`On Earth a weight bobs on a spring, and one full swing takes ${num(T)} s.`, `An astronaut takes the spring and the weight to the Moon, where gravity is six times weaker. How long does a swing take there?`],
          ][kind], w2 = ((2 * PI) / T) ** 2;
          return {
            question: `${tell} ${ask}`,
            right: { value: T, why: ["The formula doesn't contain how far it's pulled. It has farther to go, but it moves faster by the same factor.", "The mass cancels. A heavier thing is pulled back harder, but it's also harder to move, by the same factor.", "The time depends on the stiffness and the mass, and both are the same on the Moon. Gravity only decides how far down the weight hangs."][kind] },
            wrong: [
              [miss(T * k, "It does have farther to go. But it's also pulled harder from the start, so it moves faster all the way.", "far-takes-longer", `${num(T)} × ${k} = ${num(T * k)} s`), miss(T / k, "It does move faster, but it also has farther to go, and the two cancel exactly.", "one-part-only", `${num(T)} / ${k} = ${num(T / k)} s`), miss(T * Math.sqrt(k), "The root belongs to the mass and the stiffness. The distance doesn't come in at all.", "far-takes-longer", `${num(T)} × √${k} = ${num(T * Math.sqrt(k))} s`)],
              [miss(T * Math.sqrt(k), "That would be right for a spring. On a cord it's the weight itself that pulls back, so more mass also means more pull.", "drops-out", `${num(T)} × √${k} = ${num(T * Math.sqrt(k))} s`), miss(T * k, "Heavier isn't slower here, because gravity pulls it back harder by the same factor.", "drops-out", `${num(T)} × ${k} = ${num(T * k)} s`), miss(T / Math.sqrt(k), "It is pulled harder, but there's also more to get moving.", "one-part-only", `${num(T)} / √${k} = ${num(T / Math.sqrt(k))} s`)],
              [miss(T * Math.sqrt(6), "That's right for a pendulum, where gravity does the pulling back. Here the spring does it.", "drops-out", `${num(T)} × √6 = ${num(T * Math.sqrt(6))} s`), miss(T * 6, "Weaker gravity doesn't slow it down, because it's the spring that turns it around.", "drops-out", `${num(T)} × 6 = ${num(T * 6)} s`)],
            ][kind],
            typed: { unit: "s", hint: "Write down the formula for this swing in letters. Is the thing that changed in it?" },
            solution: [[`The law is m a = −k x, and it gives T = 2π √(m/k).`, "Neither the mass nor the stiffness has changed, and the starting distance isn't in the formula at all."], ["The pull back along the path is m g x/L, so the law is m a = −(m g/L) x. The mass is on both sides and cancels.", "That leaves T = 2π √(L/g), and neither the length nor gravity has changed."], ["The weight swings around the place where the spring just holds it up. There the steady pull of gravity is already canceled by the stretch.", "That leaves T = 2π √(m/k), and the mass and the stiffness are the same on the Moon."]][kind].concat(`So one swing still takes ${num(T)} s.`),
            sense: ["This is why springs and pendulums make such good clocks.", "That's why children of all sizes take the same time on equal swings.", "A pendulum clock would run slow on the Moon, but a watch with a balance wheel and a spring wouldn't."][kind],
            // Farther out. Or k times the pull on k times the mass. Or the same pull and mass, about a lower place of rest.
            proof: () => [oneSwing(w2, k), oneSwing((k * w2) / k), oneSwing(w2)][kind],
          };
        }
        const [thing, ms, ks] = r.pick([["A block on a smooth table is attached to a spring", [0.5, 0.8, 1, 1.5, 2, 3], [20, 32, 50, 80, 100, 200]], ["A bag of apples hangs on a kitchen spring scale", [0.5, 1, 1.5, 2, 3], [300, 400, 500, 800]], ["A baby bouncer hangs from a door frame by a spring, with the baby in it", [9, 10, 11, 12], [150, 200, 250, 300]], ["A small mirror sits on a thin metal strip that bends like a spring", [0.02, 0.05, 0.1], [40, 80, 200, 500]]] as const), m = r.pick(ms), k = r.pick(ks), w = Math.sqrt(k / m), T = (2 * PI) / w, pace = r.chance(0.5);
        return {
          question: `${thing}. The mass that swings is ${num(m)} kg, and the spring has a stiffness of ${num(k)} N/m. ${pace ? "What is ω, in radians per second?" : "How long does one full swing take?"}`,
          right: { value: pace ? w : T, why: `ω = √(${num(k)}/${num(m)}) = √${n4(k / m)} = ${num(w, pace ? 3 : 4)} rad/s.${pace ? "" : ` One swing takes 2π / ${n4(w)} = ${num(T)} s.`}` },
          wrong: pace ? [
            miss(k / m, "That's ω squared, so you still have to take the root.", "root-forgotten", `${num(k)} / ${num(m)} = ${num(k / m)}`),
            miss(1 / w, "The fraction is upside down. A stiffer spring has to make it faster, so k belongs on top.", "upside-down", `√(${num(m)}/${num(k)}) = ${num(1 / w)}`),
            miss(w / (2 * PI), "That's the number of swings per second. In radians it's 6.28 times as much.", "turns-not-radians", `${n4(w)} / (2π) = ${num(w / (2 * PI))}`),
          ] : [
            miss((2 * PI * m) / k, "The root is missing. m/k gives you the square of a time.", "root-forgotten", `2π × ${num(m)} / ${num(k)} = ${num((2 * PI * m) / k)} s`),
            miss(2 * PI * w, "The fraction is upside down. A heavier block has to take longer, so here m belongs on top.", "upside-down", `2π × √(${num(k)}/${num(m)}) = ${num(2 * PI * w)} s`),
            miss(1 / w, "That's the time for one radian, and a full swing is 6.28 of them.", "turns-not-radians", `1 / ${n4(w)} = ${num(1 / w)} s`),
            miss(w, "That's ω, in radians per second. The question asks for the time of a full swing.", "other-question", `√(${num(k)}/${num(m)}) = ${num(w)}`),
          ],
          typed: { unit: pace ? "rad/s" : "s", hint: pace ? "ω² = k/m." : "First get ω from ω² = k/m. Then see how long 6.28 radians take." },
          solution: [`For each meter away from rest the spring pulls with ${num(k)} N, and it has ${num(m)} kg to move. So ω² = ${num(k)} / ${num(m)} = ${num(k / m, 4)}.`, `Take the root: ω = ${num(w, pace ? 3 : 4)} rad/s.`, ...(pace ? [] : [`One swing is 2π = 6.28 radians: T = 2π / ${num(w, 4)} = ${num(T)} s.`])],
          sense: pace ? `One swing takes 2π / ${n4(w)} = ${num(T, 2)} s.` : `That makes ${many(round(1 / T, 2), "swing")} per second.`,
          proof: () => { const t = oneSwing(k / m); return pace ? (2 * PI) / t : t; },
        };
      }
      if (level === 2) {
        const [tell, ask, unit, starts, up, ks] = r.pick([
          ["An empty truck sways on its springs, and one sway takes # s. With its load it has @ the mass.", "How long does one sway take now?", "s", [0.4, 0.5, 0.6, 0.7], 1, [2, 2.25, 3, 4]],
          ["A block on a spring takes # s for one swing. Then the spring is replaced by one that's @ as stiff.", "How long does a swing take now?", "s", [0.9, 1.2, 1.5, 1.8, 2.4], -1, [2, 2.25, 4, 5, 9]],
          ["A lamp on a cord sways slowly, with one full swing in # s. Then the cord is made @ as long.", "How long does a small swing take now?", "s", [1, 1.2, 1.5, 1.6], 1, [2, 2.25, 3, 4]],
          ["In an old radio the charge in a circuit swings back and forth # million times a second. You turn a knob that moves the plates of the capacitor, and its capacitance becomes @ as large.", "How many million times a second does the charge swing now?", "million", [1.2, 1.5, 1.8, 2.4, 3], -1, [2, 2.25, 3, 4, 6.25]],
          ["In a circuit the charge swings back and forth # thousand times a second. Then the coil is replaced by one that resists changes in the current @ as much.", "How many thousand times a second does the charge swing now?", "thousand", [12, 15, 18, 30], -1, [2, 4, 5, 6.25, 9]],
          ["A bird sits on a thin twig, and they bob # times a second. Another bird lands beside it, and now there's @ as much mass bobbing on the twig.", "How many times a second do they bob now?", "times a second", [1.5, 2, 2.4, 3], -1, [2, 2.25, 3]],
        ] as const), k = r.pick(ks), K = num(k), v = r.pick(starts), out = v * k ** (up / 2), way = up > 0 ? "×" : "/", mass = /mass|coil/.test(tell), stiff = /stiff/.test(tell), says = stiff ? "The stiffness is on top in ω² = k/m." : /coil/.test(tell) ? "The coil plays the part of the mass, so it's on the bottom in ω²." : mass ? "The mass is on the bottom in ω² = k/m." : /cord/.test(tell) ? "For a pendulum ω² = g/L, so the length is on the bottom." : "A larger capacitance pushes back less, like a softer spring, so it's on the bottom in ω².";
          return {
            question: `${tell.replace("#", num(v)).replace("@", k === 2 ? "twice" : `${K} times`)} ${ask}`,
            right: { value: out, why: `${says} It changes by a factor of ${K}, so ω changes by √${K} = ${n4(Math.sqrt(k))}: ${num(v)} ${way} ${n4(Math.sqrt(k))} = ${num(out)}.` },
            wrong: [
              miss(v * k ** up, `The square root is missing. A factor of ${K} in ω² changes ω only by √${K}.`, "root-forgotten", `${num(v)} ${way} ${K} = ${num(v * k ** up)}`),
              miss(v * k ** (-up / 2), "The change goes the other way. Before you calculate, ask whether it should get faster or slower.", "upside-down", `${num(v)} ${up > 0 ? "/" : "×"} ${n4(Math.sqrt(k))} = ${num(v * k ** (-up / 2))}`),
              miss(Math.sqrt(k), "That's only the factor by which it changes. You still have to multiply or divide the old number by it.", "other-question", `√${K} = ${num(Math.sqrt(k))}`),
            ],
            typed: { unit, hint: "Is the thing that changed on the top or the bottom of ω²? And what does the square root do to the factor?" },
            solution: [`${says}`, stiff ? `ω² becomes ${K} times as large, so ω becomes √${K} = ${num(Math.sqrt(k), 4)} times as large. It swings faster.` : `So ω² is divided by ${K}, and ω is divided by √${K} = ${num(Math.sqrt(k), 4)}. It swings more slowly.`, `${unit === "s" ? "The time for one swing" : "The number of swings"} goes from ${num(v)} to ${num(v)} ${way} ${num(Math.sqrt(k), 4)} = ${num(out)}.`],
            sense: `${stiff ? "Stiffer is faster" : mass ? "More to move is slower" : /cord/.test(tell) ? "A longer pendulum is slower" : "A softer spring is slower"}. And because of the root, the change is smaller than the factor ${K} itself.`,
            // Two swings side by side, one with the old pull and one with the new, both timed in small steps.
            proof: () => { const [a, b] = [oneSwing(4), oneSwing(stiff ? 4 * k : 4 / k)]; return unit === "s" ? (v * b) / a : (v * a) / b; },
          };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const M = r.pick([900, 1000, 1200, 1400, 1600]), m = r.pick([150, 200, 250, 300, 350]), d = r.pick([0.02, 0.025, 0.03, 0.04, 0.05]), k = (m * g) / d, T = time(k / (M + m));
        if (T < 0.5 || T > 1.5) return null;
        return {
          question: `When ${m < 200 ? "two" : m < 300 ? "three" : "four"} people who weigh ${m} kg in total get into a ${num(M)} kg car, it sinks by ${num(d * 100)} cm. How long does one bounce of the car take with the people in it? Ignore the shock absorbers.`,
          right: { value: T, why: `It takes ${num(m * g)} N to push the springs down ${num(d)} m, so k = ${n4(k)} N/m. All ${num(M + m)} kg bounce: 2π × √(${num(M + m)}/${n4(k)}) = ${num(T)} s.` },
          wrong: [
            miss(time(k / M), "The people bounce along with the car, so their mass counts too.", "one-part-only", `2π × √(${num(M)}/${n4(k)}) = ${num(time(k / M))} s`),
            miss(time(k / m), "That's how the people would bounce on these springs without a car. But the car is most of the mass that has to move.", "one-part-only", `2π × √(${m}/${n4(k)}) = ${num(time(k / m))} s`),
            miss((2 * PI * (M + m)) / k, "The root is missing.", "root-forgotten", `2π × ${num(M + m)} / ${n4(k)} = ${num((2 * PI * (M + m)) / k)}`),
            miss(time(((M + m) * g) / d / (M + m)), "You used the whole weight for the sinking. But the car had already sunk under its own weight. The extra centimeters come from the people alone.", "rule-out-of-place", `k = ${num(M + m)} × 9.8 / ${num(d)} = ${n4(((M + m) * g) / d)} N/m`, `2π × √(${num(M + m)}/${n4(((M + m) * g) / d)}) = ${num(time(((M + m) * g) / d / (M + m)))} s`),
          ],
          typed: { unit: "s", hint: "What force made it sink, and how far? That gives you the stiffness. Then ask how much mass has to bounce." },
          solution: [`The people add a weight of ${m} × 9.8 = ${num(m * g)} N, and the springs give by ${num(d)} m. So k = ${num(m * g)} / ${num(d)} = ${n4(k)} N/m.`, `Everything bounces together: ${num(M)} + ${m} = ${num(M + m)} kg.`, `ω² = ${n4(k)} / ${num(M + m)} = ${num(k / (M + m), 4)}, so ω = ${num(Math.sqrt(k / (M + m)), 4)} rad/s.`, `T = 2π / ${num(Math.sqrt(k / (M + m)), 4)} = ${num(T)} s.`],
          sense: "Engineers aim for about one bounce per second. That's close to the up and down of walking, which people are used to.",
          proof: () => oneSwing(k / (M + m), 0.05),
        };
      }
      if (kind === 1) {
        const [tell, ds, what] = r.pick([["You hang a weight on a light spring, and by the time it's at rest the spring is # cm longer.", [2, 4, 5, 8, 10, 12, 15, 20, 25], "the spring stretches"], ["An upright wooden pole floats in still water, with # cm of it below the surface.", [40, 50, 60, 80, 100, 120, 150], "it sits deep"], ["A thick book lies on a soft foam mat and sinks in by # cm.", [1, 1.5, 2, 3], "the mat is squashed"]] as const), d = r.pick(ds) / 100, T = 2 * PI * Math.sqrt(d / g), pole = tell.includes("pole");
        return {
          question: `${tell.replace("#", num(d * 100))} It's pushed down a little and let go. How long does one full swing up and down take? ${pole ? "Ignore the water that gets dragged along." : "Ignore friction."}`,
          right: { value: T, why: `At rest k d = m g, so m/k = d/g. Then T = 2π × √(${num(d)}/9.8) = ${num(T)} s, and we never needed k or m.` },
          wrong: [
            miss(T / (2 * PI), "That's the time for one radian, and a full swing is 6.28 of them.", "turns-not-radians", `√(${num(d)}/9.8) = ${num(T / (2 * PI))} s`),
            miss((2 * PI * d) / g, "The root is missing.", "root-forgotten", `2π × ${num(d)} / 9.8 = ${num((2 * PI * d) / g)}`),
            miss(2 * PI * Math.sqrt(g / d), "The fraction is upside down. If it gives a lot under the weight, it's soft, and soft has to be slow.", "upside-down", `2π × √(9.8/${num(d)}) = ${num(2 * PI * Math.sqrt(g / d))}`),
            miss(4 * Math.sqrt((2 * d) / g), "That's four times the time it takes to fall this distance. Falling has a steady pull, but here the pull changes along the way.", "steady-pull", `4 × √(2 × ${num(d)} / 9.8) = ${num(4 * Math.sqrt((2 * d) / g))} s`),
          ],
          typed: { unit: "s", hint: `At rest, the upward push just holds the weight. Write that with k, ${pole ? "the depth" : "the distance"} and m g, and look for k/m.` },
          solution: [pole ? "The deeper the pole sits, the harder the water pushes up, in proportion. So it acts like a spring with some stiffness k." : `The upward push is proportional to how far ${what}, so there's some stiffness k.`, `At rest it just holds the weight: k × ${num(d)} = m × 9.8. So k/m = 9.8 / ${num(d)} = ${num(g / d, 4)}, and that's all we need.`, `ω = √${num(g / d, 4)} = ${num(Math.sqrt(g / d), 4)} rad/s, and T = 2π / ${num(Math.sqrt(g / d), 4)} = ${num(T)} s.`],
          sense: `A pendulum ${num(d)} m long takes the same time for a small swing. The two laws are the same, with d in place of L.`,
          // Give it 3 kg, let gravity and the push work together, and time it about its place of rest.
          proof: () => { const k = (3 * g) / d; return 4 * moving({ x: 1.02 * d }, (b) => [g - (k * b.x) / 3, 0], (b) => b.x <= d, Math.sqrt(d / g) / 3000).t; },
        };
      }
      const k1 = r.pick([20, 30, 40, 60, 80, 100]), k2 = r.pick([20, 30, 50, 60, 90, 120]), m = r.pick([0.5, 0.8, 1, 1.5, 2]), row = r.chance(0.5), k = row ? (k1 * k2) / (k1 + k2) : k1 + k2, no = row ? k1 + k2 : (k1 * k2) / (k1 + k2);
      return {
        question: `Two springs have stiffnesses of ${k1} and ${k2} N/m. ${row ? `They're hooked together end to end, and a block of ${num(m)} kg is attached to the last end.` : `They pull side by side on the same block of ${num(m)} kg, so both are stretched by the same amount.`} How long does one full swing take?`,
        right: { value: time(k / m), why: `${row ? `End to end, both feel the same pull and their stretches add: 1/${k1} + 1/${k2} m for each newton, so k = ${n4(k)} N/m.` : `Side by side, the pulls add: k = ${k1} + ${k2} = ${k} N/m.`} Then T = 2π × √(${num(m)}/${n4(k)}) = ${num(time(k / m))} s.` },
        wrong: [
          miss(time(no / m), row ? "The stiffnesses add only when the springs are side by side. End to end, each one stretches as if it were alone, so the pair is softer than either one." : "That's right for springs that are hooked end to end. Side by side, you have to stretch both at once, so the pair is stiffer than either one.", "upside-down", `k = ${n4(no)} N/m`, `2π × √(${num(m)}/${n4(no)}) = ${num(time(no / m))} s`),
          miss(time(k1 / m), "You used only the first spring, but the other one matters too.", "one-part-only", `2π × √(${num(m)}/${k1}) = ${num(time(k1 / m))} s`),
          miss(time(k2 / m), "You used only the second spring, but the other one matters too.", "one-part-only", `2π × √(${num(m)}/${k2}) = ${num(time(k2 / m))} s`),
          miss((2 * PI * m) / k, "The root is missing.", "root-forgotten", `2π × ${num(m)} / ${n4(k)} = ${num((2 * PI * m) / k)}`),
        ],
        typed: { unit: "s", hint: "Imagine pulling the block out by one meter. How much force does that take with both springs?" },
        solution: [row ? "End to end, the same force runs through both springs, and each one stretches on its own." : "Pull the block out by some distance x. Both springs are stretched by x, and both pull back.", row ? `One newton stretches them by 1/${k1} + 1/${k2} = ${num(1 / k, 4)} m in total. So the pair has a stiffness of ${num(k, 4)} N/m.` : `Together they pull with ${k1} x + ${k2} x, so the pair has a stiffness of ${k} N/m.`, `ω = √(${num(k, 4)}/${num(m)}) = ${num(Math.sqrt(k / m), 4)} rad/s, and T = 2π / ${num(Math.sqrt(k / m), 4)} = ${num(time(k / m))} s.`],
        sense: row ? "The pair is softer than either spring, so it should swing more slowly than with either one alone, and it does." : "The pair is stiffer than either spring, so it should swing faster than with either one alone, and it does.",
        // In a row the joint between the springs settles where both pull alike. Find it by halving, then follow the block.
        proof: () => { const at = row ? solve((j) => k1 * j - k2 * (1 - j), 0, 1) : 1; return oneSwing((row ? k1 * at : k1 + k2) / m); },
      };
    },
  },
  {
    id: "circle-shadow", name: "The shadow of a circle",
    spot: "Something goes around in a circle and you see it from the side, or you're asked where a swinging thing is at some time, or how long it spends in some part of its swing.",
    teach: [
      "Stick a bottle cap on the rim of a turntable and look at it from the side, with your eye level with the table. You see the cap go back and forth. It races through the middle and seems to hang at the ends, and yet the turntable turns at a perfectly steady rate. That's the motion of a block on a spring, and it's easier to work out on the circle.",
      "That's because on the circle the angle grows evenly. After a time t it's ω t radians, and after a full swing it's 6.28. The position is A times its cosine: x = A cos ω t. For example, after a sixth of the swing the angle is 60 degrees and the cosine is a half. So the first half of the way in takes a sixth of the swing, and the second half takes only a twelfth.",
      "We also get the top speed for free. In the middle the ball is moving straight across your view, so its shadow is as fast as the ball itself. The ball goes 2π A in the time T, so the top speed is 2π A/T, which is A ω.",
    ],
    see: {
      demo: { plot: "shmrates" },
      guess: "Set ω to 0.5 and watch the position. It starts at 1 and reaches zero after 3.1 s. Where will it be after half that time, near 1.6 s: at 0.5, above it, or below it? And when does it pass 0.5?",
      saw: "Near 1.6 s it's still at about 0.7. It doesn't pass 0.5 until a little after 2 s, when two thirds of the time is gone. It starts slowly and then speeds up, so the curve is flat at the top and steep where it crosses zero.",
    },
    plan: [
      "Draw the circle. Its radius is the amplitude A, and the ball goes around once in the time T.",
      "The angle after a time t is 6.28 × t/T, in radians.",
      "The position is A times the cosine, if the clock starts at the far end.",
      "To go from a position back to a time, ask which angle has that cosine, and what fraction of the full circle it is.",
      "The top speed is once around the circle in the time T.",
    ],
    say: {
      ask: "Nothing goes around in a circle inside a spring. So what is the circle good for?",
      points: ["A ball going steadily around a circle has a shadow that obeys the spring's law", "The circle is easy, because its angle grows evenly", "So you can read the position, the speed and the times off it", "It's a tool for thinking, not something in the spring"],
      model: "It's true that nothing turns inside the spring. But if I watch a ball going steadily around a circle, its shadow moves just like the block. The circle is easier to work with, because the angle grows evenly with time. So I borrow it, work with the angle, and read off the shadow. That's also why ω is measured in radians per second.",
    },
    step: "Where a circle comes in",
    before: { lesson: "vectors", what: "the parts of a slanted arrow, and motion around a circle" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [name, far, hours] = r.pick([["Io", 422, 42.5], ["Europa", 671, 85.2], ["Ganymede", 1070, 172], ["Callisto", 1883, 400]] as const);
        const [tell, As, Ts, len, unit] = r.pick([
          ["A pedal goes around in a circle with a radius of # cm, and each turn takes @ s. Seen from behind the bicycle, it only moves up and down.", [16, 17, 18], [0.6, 0.75, 0.8, 1, 1.2], "cm", "cm/s"],
          [`Jupiter's moon ${name} goes around in a circle with a radius of # thousand km, once every @ hours. From Earth we see that orbit from the side, so ${name} swings back and forth past Jupiter.`, [far], [hours], "thousand km", "thousand km an hour"],
          ["A Ferris wheel car goes around in a circle with a radius of # m, once every @ s. The low evening sun casts its shadow on a wall, where it moves up and down.", [8, 10, 12, 15, 20, 25], [40, 50, 60, 80, 100, 120], "m", "m/s"],
          ["A pin on a turning wheel is # cm from the center and goes around once every @ s. It slides in a slot and moves a rod back and forth, just like its shadow.", [2, 3, 4, 5, 6, 8], [0.2, 0.25, 0.4, 0.5, 0.8, 1.6], "cm", "cm/s"],
          ["A toy duck stands on the rim of a turntable, # cm from the center. The turntable goes around once every @ s. Someone looks at it from the side and sees the duck go back and forth.", [10, 12, 14, 15], [1.8, 2, 3, 4, 5], "cm", "cm/s"],
        ] as const), A = r.pick(As), T = r.pick(Ts), v = (2 * PI * A) / T, moon = tell.includes("Jupiter");
        return {
          question: `${tell.replace("#", num(A)).replace("@", num(T))} What is the greatest speed of that motion?`,
          right: { value: v, why: `In the middle it's as fast as on the circle: 2π × ${num(A)} / ${num(T)} = ${num(v)} ${unit}.` },
          wrong: [
            miss((4 * A) / T, `You spread the distance out evenly, four times ${num(A)} ${len} in one swing. That gives the average speed, but it's slower than that at the ends and faster in the middle.`, "moves-evenly", `4 × ${num(A)} / ${num(T)} = ${num((4 * A) / T)}`),
            miss(A / T, "Once around isn't one radius. It's 6.28 of them.", "turns-not-radians", `${num(A)} / ${num(T)} = ${num(A / T)}`),
            miss((4 * PI * PI * A) / (T * T), "That's A ω², the greatest acceleration. The speed has only one ω in it.", "other-question", `ω = 2π / ${num(T)} = ${n4((2 * PI) / T)}`, `${num(A)} × ${n4((2 * PI) / T)}² = ${num((4 * PI * PI * A) / (T * T))}`),
          ],
          typed: { unit, hint: "Where on the circle does it move straight across your view? And how fast does it go around?" },
          solution: [`Once around is 2π × ${num(A)} = ${num(2 * PI * A, 4)} ${len}, and that takes ${num(T)} ${moon ? "hours" : "s"}. So on the circle it always moves at ${num(2 * PI * A, 4)} / ${num(T)} = ${num(v)} ${unit}.`, "From the side, we see that whole speed only when it's moving straight across our view, in the middle of the swing.", "Everywhere else, part of the motion is toward us or away from us, and we don't see that part."],
          sense: `The average speed is ${num((4 * A) / T)} ${unit}, and the greatest speed has to be more than that.`,
          proof: () => { let most = 0; const x = (t: number) => A * Math.cos((2 * PI * t) / T); for (let i = 0; i < 2000; i++) most = Math.max(most, Math.abs(x(((i + 1) / 2000) * T) - x((i / 2000) * T)) / (T / 2000)); return most; },
        };
      }
      if (level === 2) {
        const [thing, As, Ts, len] = r.pick([["A block on a spring", [4, 5, 6, 8, 10, 12], [1.2, 1.5, 2, 2.5, 3], "cm"], ["The top of a tall tower in the wind", [10, 15, 20, 30], [5, 6, 8, 10], "cm"], ["A child on a swing", [40, 60, 80, 90], [2.5, 2.8, 3, 3.2], "cm"], ["The bob of a grandfather clock", [4, 5, 6, 8], [2], "cm"]] as const), A = r.pick(As), T = r.pick(Ts), share = r.int(6, 47) / 100, t = Number((share * T).toPrecision(2)), q = (2 * PI * t) / T, x = A * Math.cos(q), angle = num(q, 5);
        if (Math.abs(x) < 0.12 * A || Math.abs(Math.cos(q) - (1 - (4 * t) / T)) < 0.05) return null;
        const place = (n: number) => `${num(n)} ${len}`, own = (n: number, why: string, mistake: string, ...work: string[]) => ({ ...miss(n, why, mistake, ...work), text: place(n) });
        return {
          question: `${thing} moves ${num(A)} ${len} each way, once back and forth in ${num(T)} s. Right now it's at the far end, at +${num(A)} ${len}. Where is it ${num(t)} s later?`,
          right: { text: place(x), value: x, why: `The angle is 2π × ${num(t)} / ${num(T)} = ${angle} radians, and ${num(A)} × cos ${angle} = ${num(x)} ${len}.` },
          wrong: [
            own(A * (1 - (4 * t) / T), "You let it move evenly. But it starts slowly, moves fastest in the middle and slows down again at the other end.", "moves-evenly", `In a quarter swing, ${num(T / 4)} s, it covers ${num(A)} ${len}`, `${num(A)} × (1 − ${num(t)} / ${num(T / 4)}) = ${num(A * (1 - (4 * t) / T))}`),
            own(A * Math.cos(q * RAD), "The calculator was set to degrees, but this angle is in radians.", "turns-not-radians", `cos of ${angle}° = ${num(Math.cos(q * RAD), 4)}`, `${num(A)} × ${num(Math.cos(q * RAD), 4)} = ${num(A * Math.cos(q * RAD))}`),
            own(-x, "The distance is right, but it's on the wrong side. It starts on the plus side and gets to the middle after a quarter of the swing.", "lost-sign", `−${num(A)} × cos ${angle} = ${num(-x)}`),
            own(A * Math.cos(t / T), "The time divided by the time of a swing counts swings. The cosine needs radians, and there are 6.28 of them in a swing.", "turns-not-radians", `${num(A)} × cos ${n4(t / T)} = ${num(A * Math.cos(t / T))}`),
          ],
          solution: [`One swing is a full circle, 6.28 radians. In ${num(t)} s the angle grows to 2π × ${num(t)} / ${num(T)} = ${angle} radians, or ${num(q / RAD)} degrees.`, `It started at the far end, so the position is a cosine: x = ${num(A)} × cos ${angle}.`, `cos ${angle} = ${num(Math.cos(q), 4)}, with the calculator set to radians. So x = ${num(x)} ${len}.`],
          sense: `${num(t)} s is ${t < T / 4 ? "less" : "more"} than a quarter of the swing, ${num(T / 4)} s. So it's ${t < T / 4 ? "still on the side where it started" : "already on the other side"}.`,
          proof: () => later(((2 * PI) / T) ** 2, A, 0, t).x,
        };
      }
      const [tell, asks, As, Ts, unit, len] = r.pick([
        ["In a harbor the tide makes the water rise and fall like a slow swing, # m above and below its middle height. From one high tide to the next it takes @ hours.", "A ship can get over the sandbar at the entrance only while the water is at least ! m above its middle height. For how many hours around each high tide is that?", [2, 2.5, 3, 4, 5], [12.4], "hours", "m"],
        ["On a clear day the temperature goes up and down almost like a slow swing, # degrees above and below the average, once every @ hours.", "For how many hours is it more than ! degrees warmer than average?", [4, 5, 6, 8, 10], [24], "hours", "degrees"],
        ["A gate on a mini golf course swings back and forth like a pendulum, # cm each way from the middle, once every @ s.", "The ball can get past on the left while the gate is more than ! cm to the right. For how many seconds in each swing is that?", [20, 30, 40, 50], [2, 2.5, 3, 4], "s", "cm"],
        ["A load swings back and forth on a crane, # m each way, once every @ s.", "A wall blocks the driver's view of it except when it's more than ! m to the left. For how many seconds in each swing is that?", [1.5, 2, 2.5, 3], [6, 7, 8, 9], "s", "m"],
      ] as const), A = r.pick(As), T = r.pick(Ts), c = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]), at = Number((c * A).toPrecision(3)), half = Math.acos(at / A), t = (T * half) / PI;
      if (len === "degrees" && at === 1) return null;
      return {
        question: `${tell.replace("#", num(A)).replace("@", num(T))} ${asks.replace("!", num(at))}`,
        right: { value: t, why: `On the circle, the limit is at the angle whose cosine is ${num(at)} / ${num(A)} = ${num(at / A)}. That's ${num(half / RAD)} degrees, before and after the farthest point. So it's ${num((2 * half) / RAD)} of 360 degrees, or ${num(t)} ${unit}.` },
        wrong: [
          miss((T / 2) * (1 - at / A), "You let it move evenly. But it's slow near the farthest point, so it stays there longer than that.", "moves-evenly", `Half a swing, ${num(T / 2)} ${unit}, times the fraction ${num(1 - at / A)} of the distance: ${num((T / 2) * (1 - at / A))}`),
          miss(t / 2, "That's the time from the limit to the farthest point. It also has to come back to the limit.", "one-part-only", `${n4(half / RAD)} / 360 × ${num(T)} = ${num(t / 2)}`),
          miss(T - t, "That's the rest of the time, when it's on the other side of the limit.", "other-question", `${num(T)} − ${n4(t)} = ${num(T - t)}`),
        ],
        typed: { unit, hint: "Draw the circle and mark the limit. Which angle has this cosine? The ball moves at a steady speed through the part of the circle beyond it." },
        solution: [`Think of the swing as the shadow of a ball on a circle with a radius of ${num(A)} ${len}. The ball goes around steadily, once every ${num(T)} ${unit}.`, `The shadow is at the limit when ${num(A)} × cos θ = ${num(at)}. So cos θ = ${num(at / A, 4)}, and θ = ${num(half / RAD, 4)} degrees, before and after the farthest point.`, `Between those two points lies twice that angle, ${num((2 * half) / RAD, 4)} degrees of the circle.`, `That is ${num((2 * half) / RAD, 4)} / 360 of ${num(T)} ${unit}: ${num(t)} ${unit}.`],
        sense: `Only ${num((1 - at / A) * 50, 2)} percent of the whole distance is beyond the limit, but ${num((t / T) * 100, 2)} percent of the time is spent there. A swing lingers at its ends.`,
        // Run through one swing in many small moments and count those beyond the limit.
        proof: () => { let count = 0; const N = 20000; for (let i = 0; i < N; i++) if (A * Math.cos((2 * PI * (i + 0.5)) / N) > at) count++; return (count / N) * T; },
      };
    },
  },
  {
    id: "start", name: "The start decides the rest",
    spot: "Something starts to swing from a certain place with a certain speed, or it gets a shove or a knock, and you're asked how far it will go or where it will be.",
    teach: [
      "Once a block is swinging on its spring, there's nothing left to decide. The law sets the frequency. All you get to choose is the very beginning: where you put the block, and how fast you send it off. Those two numbers settle its whole future.",
      "Each of the two makes its own swing. Put the block at 3 cm and let go, and you get a cosine that goes out to 3 cm. Leave it at its resting place and give it a shove, and you get a sine. How far that one goes is v₀/ω, because a fast spring turns the block around sooner.",
      "If you do both, you get both swings at once. But they're a quarter of a swing out of step, so on the circle they're two arrows at a right angle. With 3 cm from the position and 4 cm from the shove, the block gets out to 5 cm.",
      "The energies tell the same story without a circle. At the start there's ½ k x₀² in the spring and ½ m v₀² in the motion. At the far end all of it is in the spring, as ½ k A². Divide by ½ k and you get A² = x₀² + (v₀/ω)².",
    ],
    see: {
      demo: { plot: "shmstart" },
      guess: "Set the start to 1.5 cm and the velocity to 4 cm/s. This block has ω = 2 radians per second. How far out will it get: 5.5 cm, 3.5 cm or 2.5 cm? And will it go farther if you shove it with −4 cm/s, back toward rest?",
      saw: "It gets out to 2.5 cm. The shove gives 4 / 2 = 2 cm, and 1.5 and 2 at a right angle make 2.5. With −4 it's 2.5 cm again. It just goes through the middle first and gets there on the other side.",
    },
    plan: [
      "Write down x₀ and v₀, the position and the speed at the start.",
      "Find ω, and turn the speed into a distance, v₀/ω.",
      "Square both, add them and take the root. That's A.",
      "For the position at a later time, use x = x₀ cos ω t + (v₀/ω) sin ω t.",
      "After a knock, find the new speed and the new ω first. Then start as above.",
    ],
    say: {
      ask: "You shove a block toward its resting place instead of away from it, just as hard. Why does it get just as far out?",
      points: ["The energy at the start is the same", "It depends on the position and on how fast it moves, not on which way", "At the far end all of it has to be in the spring", "It just goes through the middle first"],
      model: "At the start it has some energy in the spring and some in its motion. The energy of motion is ½ m v², and that's the same whichever way the block moves. So the total is the same for both shoves. At the far end all of it is in the spring, and that decides how far out the block gets. If you shove it toward rest, it goes through the middle first and gets just as far on the other side.",
    },
    step: "The start decides the rest",
    before: { lesson: "work", what: "the energy ½ m v² and the energy stored in a spring" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const thing = r.pick(["A block on a spring", "A weight on a rubber band", "A child on a swing", "A ball on a long cord", "A toy boat on a spring"]), big = /child/.test(thing), w = r.pick(big ? [2, 2.2, 2.5] : /cord/.test(thing) ? [1.5, 2, 2.5] : /rubber/.test(thing) ? [6, 8, 10, 12] : [2, 2.5, 4, 5, 6, 8, 10]), v = r.pick(big ? [100, 120, 150, 180, 200] : [10, 15, 20, 24, 30, 40, 50, 60]), A = v / w;
        if (A > (big ? 100 : 25) || A < 1.5) return null;
        return {
          question: `${thing} is at the resting place, with ω = ${num(w)} rad/s, when a quick shove brings the speed to ${v} cm/s. How far out does the swing go?`,
          right: { value: A, why: `It starts at x₀ = 0, so only the shove counts: A = v₀/ω = ${v} / ${num(w)} = ${num(A)} cm.` },
          wrong: [
            miss(v, "That's the speed. How far it gets also depends on how soon it's turned around.", "speed-is-no-distance", `${v} cm/s, so ${v} cm`),
            miss(v * w, "A larger ω turns it around sooner, so it has to make the distance shorter.", "upside-down", `${v} × ${num(w)} = ${num(v * w)}`),
            miss((v / w) * 2 * PI, "That's how far it would get in the time of a whole swing if nothing slowed it down.", "moves-evenly", `One swing takes 2π / ${num(w)} = ${n4((2 * PI) / w)} s, and ${v} × ${n4((2 * PI) / w)} = ${num((v / w) * 2 * PI)}`),
          ],
          typed: { unit: "cm", hint: "It starts at x₀ = 0 with the speed v₀. Which part of the swing does that leave, the cosine or the sine?" },
          solution: ["It starts in the middle, so the part x₀ cos ω t is zero and the motion is a pure sine.", `It gets the shove in the middle, so ${v} cm/s is its top speed, and the top speed is A ω.`, `A = ${v} / ${num(w)} = ${num(A)} cm.`],
          sense: `Check the units: cm/s divided by "per second" leaves cm.`,
          proof: () => farthest(w * w, 0, v),
        };
      }
      const [x0, y0, a0] = r.pick(TRIPLES), who = r.pick(PEOPLE);
      if (level === 2) {
        const w = r.pick([2, 3, 4, 5, 6, 8, 10]), k = r.pick([1, 2]), [x, y, A] = [x0 * k, y0 * k, a0 * k], v = y * w, back = r.chance(0.5), want = r.chance(0.35);
        if (A > 30) return null;
        const given = r.chance(0.5), pace = given ? `A block on a spring has ω = ${w} rad/s.` : `A block of 0.5 kg is attached to a spring with a stiffness of ${num(w * w * 0.5)} N/m.`, first = given ? `We're given ω = ${w} rad/s.` : `ω² = ${num(w * w * 0.5)} / 0.5 = ${w * w}, so ω = ${w} rad/s.`;
        if (want) return {
          question: `${pace} ${who} pulls it ${num(x)} cm out and wants it to swing out to ${num(A)} cm. How fast does it have to be sent off?`,
          right: { value: v, why: `A² = x₀² + (v₀/ω)², so v₀/ω = √(${num(A)}² − ${num(x)}²) = ${num(y)} cm, and v₀ = ${num(y)} × ${w} = ${num(v)} cm/s.` },
          wrong: [
            miss((A - x) * w, "You took a plain difference of the two distances. But the two parts are out of step, so it's their squares that add.", "arrows-as-numbers", `(${num(A)} − ${num(x)}) × ${w} = ${num((A - x) * w)}`),
            miss(y, "That's the distance the shove has to provide. Multiply it by ω to get the speed.", "other-question", `√(${num(A)}² − ${num(x)}²) = ${num(y)}`),
            miss(A * w, "That would be the speed for a start in the middle. Here some of the energy is already in the spring.", "one-part-only", `${num(A)} × ${w} = ${num(A * w)}`),
          ],
          typed: { unit: "cm/s", hint: "Draw the right triangle. One short side is x₀, the long side is A, and the other short side is v₀/ω." },
          solution: [first, `The amplitude is the long side of a right triangle whose short sides are x₀ and v₀/ω.`, `(v₀/ω)² = ${num(A)}² − ${num(x)}² = ${num(A * A)} − ${num(x * x)} = ${num(y * y)}, so v₀/ω = ${num(y)} cm.`, `v₀ = ${num(y)} × ${w} = ${num(v)} cm/s, in either direction.`],
          sense: "It gets just as far whichever way it's sent off, because the energy of motion is the same either way.",
          proof: () => solve((q) => farthest(w * w, x, q) - A, 0, 3 * A * w),
        };
        return {
          question: `${pace} ${who} holds it ${num(x)} cm from rest and sends it off at ${num(v)} cm/s, ${back ? "back toward rest" : "away from rest"}. What's the farthest it will get from rest?`,
          right: { value: A, why: `v₀/ω = ${num(v)} / ${w} = ${num(y)} cm, and √(${num(x)}² + ${num(y)}²) = ${num(A)} cm.` },
          wrong: [
            miss(x + y, "You just added the two parts. But they're a quarter of a swing out of step, like two arrows at a right angle.", "arrows-as-numbers", `${num(x)} + ${num(y)} = ${num(x + y)} cm`),
            miss(Math.hypot(x, v), "The speed went in as if it were a distance. Divide it by ω first.", "speed-is-no-distance", `√(${num(x)}² + ${num(v)}²) = ${num(Math.hypot(x, v))}`),
            miss(x, "That's how far it would get without a shove. The speed brings in more energy.", "one-part-only", `It starts at ${num(x)} cm, so it swings ${num(x)} cm.`),
            miss(y, "That's how far this shove would send it from the middle. But it starts farther out, with energy already in the spring.", "one-part-only", `${num(v)} / ${w} = ${num(y)} cm`),
          ],
          typed: { unit: "cm", hint: "Work out v₀/ω first. Then A = √(x₀² + (v₀/ω)²)." },
          solution: [first, `The shove provides v₀/ω = ${num(v)} / ${w} = ${num(y)} cm.`, `The part from the position and the part from the shove are a quarter swing out of step, so their squares add: ${num(x)}² + ${num(y)}² = ${num(A * A)}.`, `Take the root: ${num(A)} cm.`],
          sense: `That's more than either part alone, and less than their sum of ${num(x + y)} cm.${back ? " It doesn't matter that it starts toward rest. It gets there on the other side." : ""}`,
          proof: () => farthest(w * w, x, v),
        };
      }
      if (r.chance(0.5)) {
        const M = r.pick([0.8, 0.9, 1.5, 1.8, 2, 2.4]), m = r.pick([0.1, 0.2, 0.3, 0.5, 0.6]), u = r.pick([3, 4, 5, 6, 8]), w0 = r.pick([4, 5, 6, 8, 10]), k = Math.round(w0 * w0 * (M + m)), w = Math.sqrt(k / (M + m)), v = (m * u) / (M + m), A = v / w;
        if (A > 0.7) return null;
        return {
          question: `A block of ${num(M)} kg rests on a smooth table, attached to a spring with ${num(k)} N/m. A lump of clay of ${num(m)} kg flies in horizontally at ${u} m/s, along the line of the spring, and sticks to the block. How far does the block swing out, in meters?`,
          right: { value: A, why: `Together they start at ${num(m)} × ${u} / ${num(M + m)} = ${n4(v)} m/s. With ω = √(${num(k)}/${num(M + m)}) = ${n4(w)} rad/s they get out to ${n4(v)} / ${n4(w)} = ${num(A)} m.` },
          wrong: [
            miss(u * Math.sqrt(m / k), "You put all the energy of the flying clay into the spring. But when it sticks, most of that energy turns into heat. Only the momentum is kept.", "rule-out-of-place", `½ × ${num(m)} × ${u}² = ${num((m * u * u) / 2)} J, all into ½ k A²`, `A = √(2 × ${num((m * u * u) / 2)} / ${num(k)}) = ${num(u * Math.sqrt(m / k))} m`),
            miss(v / Math.sqrt(k / M), "The clay swings along with the block, so its mass has to go into ω too.", "one-part-only", `ω = √(${num(k)}/${num(M)}) = ${n4(Math.sqrt(k / M))}`, `${n4(v)} / ${n4(Math.sqrt(k / M))} = ${num(v / Math.sqrt(k / M))} m`),
            miss(v, "That's the speed right after the hit. How far it gets depends on the spring too.", "speed-is-no-distance", `${num(m)} × ${u} / ${num(M + m)} = ${num(v)}`),
            miss(u / w, "Right after the hit, the block isn't moving as fast as the clay was. The two of them share the momentum.", "one-part-only", `${u} / ${n4(w)} = ${num(u / w)} m`),
          ],
          typed: { unit: "m", hint: "Take it in two steps. The momentum is kept during the hit, and that gives you the starting speed. Then the swing starts from the resting place." },
          solution: [`The hit is over so quickly that the spring has no time to do anything. The clay's momentum, ${num(m)} × ${u} = ${num(m * u)} kg·m/s, is now shared by ${num(M + m)} kg, so v₀ = ${num(v, 4)} m/s.`, `Now ${num(M + m)} kg is swinging on the spring: ω = √(${num(k)}/${num(M + m)}) = ${num(w, 4)} rad/s.`, `The swing starts in the middle with v₀, so A = v₀/ω = ${num(v, 4)} / ${num(w, 4)} = ${num(A)} m.`],
          sense: `Only ${num((m / (M + m)) * 100, 2)} percent of the clay's energy ends up in the swing. The rest became heat when the clay got squashed.`,
          proof: () => { const E = ((m * u) ** 2 / (M + m)) / 2; return solve((x) => (k * x * x) / 2 - E, 0, 10); },
        };
      }
      const w = r.pick([2, 3, 4, 5]), x = r.int(2, 8), y = r.int(2, 8) * r.sign(), v = y * w, t = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8]), q = w * t, c = x * Math.cos(q), s = y * Math.sin(q), at = c + s;
      if (Math.abs(at) < 1) return null;
      const own = (n: number, why: string, mistake: string, ...work: string[]) => ({ ...miss(n, why, mistake, ...work), text: `${num(n)} cm` }), sign = (n: number) => (n < 0 ? "−" : "+");
      return {
        question: `A block on a spring has ω = ${w} rad/s. At the start it's at +${x} cm and moving at ${num(v)} cm/s${v < 0 ? ", back toward rest" : ", away from rest"}. Where is it ${num(t)} s later?`,
        right: { text: `${num(at)} cm`, value: at, why: `x = x₀ cos ω t + (v₀/ω) sin ω t = ${x} × ${br(Math.cos(q), 4)} ${sign(y)} ${Math.abs(y)} × ${br(Math.sin(q), 4)} = ${num(at)} cm.` },
        wrong: [
          own(c, "That's where it would be if it had started without any speed. The sine part from the shove is missing.", "one-part-only", `${x} × cos ${num(q)} = ${num(c)}`),
          own(x + v * t, "You let it keep its starting speed. But the spring changes that speed all the time.", "moves-evenly", `${x} ${sign(v)} ${Math.abs(v)} × ${num(t)} = ${num(x + v * t)}`),
          own(c - s, "The part from the shove has the wrong sign. It has to point the way the block is moving at the start.", "lost-sign", `${n4(c)} ${sign(-s)} ${n4(Math.abs(s))} = ${num(c - s)}`),
          own(c + v * Math.sin(q), "The speed went in as if it were a distance. Divide it by ω first.", "speed-is-no-distance", `${n4(c)} ${sign(v)} ${Math.abs(v)} × ${br(Math.sin(q), 4)} = ${num(c + v * Math.sin(q))}`),
        ],
        solution: [`The start gives us both parts: B = x₀ = ${x} cm, and C = v₀/ω = ${num(v)} / ${w} = ${num(y)} cm.`, `The angle after ${num(t)} s is ω t = ${w} × ${num(t)} = ${many(q, "radian")}. Its cosine is ${num(Math.cos(q), 4)} and its sine ${num(Math.sin(q), 4)}.`, `The cosine part is ${x} × ${br(Math.cos(q), 4)} = ${num(c, 4)} cm, the sine part ${num(y)} × ${br(Math.sin(q), 4)} = ${num(s, 4)} cm.`, `Together: ${num(c, 4)} ${sign(s)} ${num(Math.abs(s), 4)} = ${num(at)} cm.`],
        sense: `It can never get farther out than √(${x}² + ${Math.abs(y)}²) = ${num(Math.hypot(x, y))} cm, and this is within that.`,
        proof: () => later(w * w, x, v, t).x,
      };
    },
  },
  {
    id: "energy", name: "Follow the energy",
    spot: "You're given a stiffness and a stretch, and asked for a speed, a height or an energy. Or the question is how the energy is shared at some place.",
    teach: [
      "Draw a bow. As you pull, your arm does work, and it gets harder with every centimeter. When you let go, all that work turns into the motion of the arrow. A spring is just as strict about its energy. What you put in by stretching it comes out again as speed, and then goes back into the spring on the other side.",
      "How much goes in? The pull starts at zero and ends at k A, so on average it's half of that. Average pull times distance gives ½ k A × A = ½ k A². For k = 200 N/m and a stretch of 0.1 m that's 1 J.",
      "In the middle all of it is motion, so ½ m v² = ½ k A². Everywhere else it's shared: the spring has ½ k x², and the motion has the rest. At half the stretch the spring holds only a quarter, so three quarters are motion, and the speed is √0.75, or 87 percent, of the top speed.",
      "Energy won't tell you when the block gets anywhere. But if you only need position and speed, it saves you all the cosines.",
    ],
    see: {
      demo: { plot: "shmenergy" },
      guess: "Set the pull to 5 cm, and the block has 0.25 J. If you pull it 10 cm instead, will it have 0.5 J or 1 J? And will the top speed double too, or will it be four times as large?",
      saw: "Twice the pull stores four times the energy, 1 J. But the top speed only doubles, from 0.5 to 1 m/s, because the speed is squared in the energy too. And at every moment the two curves add up to the same flat line.",
    },
    plan: [
      "Write down the energy at the start: ½ k x² in the spring, ½ m v² in the motion, or both.",
      "Write down the energy at the place the question asks about: spring, motion, maybe height.",
      "Set the two totals equal. Without friction, nothing is lost.",
      "Solve for the square, and take the root last.",
    ],
    say: {
      ask: "At half the stretch, is the block at half its top speed?",
      points: ["The energy in the spring goes as the square of the stretch", "So at half the stretch it's only a quarter of the total", "The other three quarters are in the motion", "The speed goes as the root of that, which is 87 percent"],
      model: "No, it's much faster than that. The energy in the spring goes as the square of the stretch, so at half the stretch the spring holds only a quarter of the total. The other three quarters are already motion. And the speed goes as the root of the energy, so it's about 87 percent of the top speed. The block gains most of its speed in the first part of the way in, where the pull is strong.",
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
            question: `${r.pick(["A spring", "A steel spring", "The spring of a screen door", "The spring of an old scale"])} that's stretched by ${a} cm holds ${num(e)} J. Its pull is proportional to the stretch. How much energy does it hold when it's stretched by ${num(a * f)} cm?`,
            right: { value: out, why: `The energy goes as the square of the stretch, so ${num(f)} times the stretch gives ${num(f)}² = ${num(f * f)} times the energy, ${num(out)} J.` },
            wrong: [
              miss(e * f, "The pull is proportional to the stretch, but the energy is pull times distance, so the stretch comes in twice.", "square-forgotten", `${num(e)} × ${num(f)} = ${num(e * f)} J`),
              miss(e / (f * f), "It goes the other way. A longer stretch holds more.", "upside-down", `${num(e)} / ${num(f * f)} = ${num(e / (f * f))} J`),
              miss(e, "The stiffness is still the same, but the stretch has changed, and the energy changes with it.", "one-part-only", `It's the same spring, so still ${num(e)} J`),
            ],
            typed: { unit: "J", hint: "In ½ k x², how many times as large is x now, and what does the square do to that?" },
            solution: [`${num(a * f)} cm is ${num(f)} times ${a} cm.`, `In ½ k x² the stretch is squared, so the energy is ${num(f)}² = ${num(f * f)} times as large.`, `${num(f * f)} × ${num(e)} = ${num(out)} J.`],
            sense: f > 1 ? "The last centimeters take the most work, because that's where the pull is strongest." : "At half the stretch only a quarter is left, so the outer half held three quarters.",
            // Add up the work of the pull in thin strips, for both stretches.
            proof: () => { const work = (x: number) => { let all = 0; for (let i = 0; i < 1000; i++) all += ((i + 0.5) / 1000) * x * (x / 1000); return all; }; return (e * work(a * f)) / work(a); },
          };
        }
        const speed = r.chance(0.5);
        return {
          question: `${thing} is held with its spring ${thing.includes("buffer") ? "pressed in" : "stretched"} by ${num(A)} m. The spring has a stiffness of ${num(k)} N/m, and the mass is ${num(m)} kg. ${speed ? "What is its top speed after it's let go?" : "How much energy is stored in the spring?"}`,
          right: { value: speed ? top : E, why: speed ? `½ k A² becomes ½ m v², so v = A √(k/m) = ${num(A)} × ${n4(w)} = ${num(top)} m/s.` : `½ k A² = ½ × ${num(k)} × ${num(A)}² = ${num(E)} J.` },
          wrong: speed ? [
            miss((A * k) / m, "The root is missing. k/m is ω squared, and k A/m is the greatest acceleration.", "root-forgotten", `${num(A)} × ${num(k)} / ${num(m)} = ${num((A * k) / m)}`),
            miss(top * Math.SQRT2, "You used the full starting force for the whole distance. But the force fades along the way, so it does only half that much work.", "steady-pull", `${num(k)} × ${num(A)}² = ${num(2 * E)} J`, `v = √(2 × ${num(2 * E)} / ${num(m)}) = ${num(top * Math.SQRT2)} m/s`),
            miss(E, "That's the energy in joules. Now ask how fast that energy makes this mass go.", "other-question", `½ × ${num(k)} × ${num(A)}² = ${num(E)}`),
          ] : [
            miss(2 * E, "You used the full final force for the whole distance. But the force grows from zero, so on average it's half as large.", "steady-pull", `${num(k)} × ${num(A)} × ${num(A)} = ${num(2 * E)} J`),
            miss((k * A) / 2, "The stretch comes in twice, once for the pull and once for the distance.", "square-forgotten", `½ × ${num(k)} × ${num(A)} = ${num((k * A) / 2)}`),
            miss(k * A, "That's the largest force of the spring in newtons, not an energy.", "other-question", `${num(k)} × ${num(A)} = ${num(k * A)} N`),
          ],
          typed: { unit: speed ? "m/s" : "J", hint: speed ? "All of ½ k A² turns into ½ m v². Solve for v." : "The force grows evenly from zero to k A. Take the average force times the distance." },
          solution: speed ? [`At the start the spring holds ½ × ${num(k)} × ${num(A)}² = ${num(E)} J.`, "At its resting place the spring is relaxed, so all of this is motion: ½ m v².", `v² = 2 × ${num(E)} / ${num(m)} = ${num(top * top, 4)}, and v = ${num(top)} m/s.`] : [`The force grows evenly from zero to ${num(k)} × ${num(A)} = ${num(k * A)} N, so on average it's ${num((k * A) / 2)} N.`, `Over ${num(A)} m that makes the work ${num((k * A) / 2)} × ${num(A)} = ${num(E)} J, which is ½ k A².`],
          sense: speed ? `You can check it another way: A ω = ${num(A)} × √(${num(k)}/${num(m)}) gives the same.` : `That's enough to lift the ${num(m)} kg by ${num(E / (m * g), 2)} m.`,
          proof: () => { if (speed) return Math.abs(moving({ x: A }, (b) => [(-k * b.x) / m, 0], (b) => b.x <= 0, 1 / w / 3000).vx); let all = 0; for (let i = 0; i < 1000; i++) all += k * ((i + 0.5) / 1000) * A * (A / 1000); return all; },
        };
      }
      if (level === 2) {
        const c = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]), x = Number((c * A).toPrecision(2)), v = w * Math.sqrt(A * A - x * x), Es = (k * x * x) / 2, X = num(x);
        if (x === A) return null;
        return {
          question: `${thing} is let go with its spring ${thing.includes("buffer") ? "pressed in" : "stretched"} by ${num(A)} m. The stiffness is ${num(k)} N/m and the mass is ${num(m)} kg. How fast is it moving when the spring is still ${thing.includes("buffer") ? "pressed in" : "stretched"} by ${X} m?`,
          right: { value: v, why: `The spring held ${num(E)} J and still holds ${num(Es)} J there. The other ${num(E - Es)} J are in the motion, and that makes ${num(v)} m/s.` },
          wrong: [
            miss(top, "That's the speed in the middle, where the spring is relaxed. Here some of the energy is still in the spring.", "one-part-only", `${num(A)} × √(${num(k)}/${num(m)}) = ${num(top)} m/s`),
            miss(top * (1 - x / A), "You let the speed grow evenly on the way in. But it grows quickly at first, where the pull is strong.", "moves-evenly", `${n4(top)} × (1 − ${X} / ${num(A)}) = ${num(top * (1 - x / A))} m/s`),
            miss(w * (A - x), "The energies are ½ k A² and ½ k x², so square each stretch by itself and then subtract. The square of the difference is something else.", "square-forgotten", `√(${num(k)} × (${num(A)} − ${X})² / ${num(m)}) = ${num(w * (A - x))} m/s`),
            miss(w * x, "That's the speed you'd get from the energy that's still in the spring. The motion has the rest.", "other-question", `√(${num(k)}/${num(m)}) × ${X} = ${num(w * x)} m/s`),
          ],
          typed: { unit: "m/s", hint: "How much energy did the spring hold at first, and how much does it still hold here? Where did the rest go?" },
          solution: [`At the start it's ½ × ${num(k)} × ${num(A)}² = ${num(E, 4)} J, all of it in the spring.`, `Here the spring still holds ½ × ${num(k)} × ${X}² = ${num(Es, 4)} J.`, `The motion has the rest: ${num(E, 4)} − ${num(Es, 4)} = ${num(E - Es, 4)} J = ½ m v².`, `v² = 2 × ${num(E - Es, 4)} / ${num(m)} = ${num(v * v, 4)}, and v = ${num(v)} m/s.`],
          sense: `The top speed is ${num(top)} m/s. With ${num((x / A) * 100, 2)} percent of the stretch left, it already has ${num((v / top) * 100, 2)} percent of that.`,
          proof: () => Math.abs(moving({ x: A }, (b) => [(-k * b.x) / m, 0], (b) => b.x <= x, 1 / w / 4000).vx),
        };
      }
      if (r.chance(0.5)) {
        const [toy, flies, Ks, Ms, Cs] = r.pick([["A toy gun shoots a foam ball", "The foam ball", [100, 150, 200, 300], [0.01, 0.015, 0.02], [3, 4, 5, 6]], ["A jumping toy frog has a spring under it", "The frog with its spring", [300, 400, 500, 800], [0.03, 0.04, 0.05], [1, 1.5, 2]], ["A pinball is shot up by a spring", "The pinball", [80, 100, 120], [0.08], [4, 5, 6, 8]]] as const), K = r.pick(Ks), M = r.pick(Ms), c = r.pick(Cs) / 100, e = (K * c * c) / 2, h = e / (M * g), planet = r.chance(0.3);
        const gg = planet ? 1.62 : g, H = e / (M * gg);
        if (H > 20 || H < 0.1) return null;
        return {
          question: `${toy}${planet ? ", on the Moon, where g is 1.62 m/s²" : ""}. The spring has ${K} N/m and is pressed in by ${num(c * 100)} cm. ${flies} has a mass of ${num(M)} kg and goes straight up. How high does it get, measured from where the spring was let go? Ignore the air.`,
          right: { value: H, why: `The spring holds ½ × ${K} × ${num(c)}² = ${num(e)} J. At the top all of it has become m g h, so h = ${num(e)} / (${num(M)} × ${num(gg)}) = ${num(H)} m.` },
          wrong: [
            miss(2 * H, "You used the full force of the pressed spring for the whole distance. But it fades to zero along the way, so it does only half that much work.", "steady-pull", `${K} × ${num(c)}² = ${num(2 * e)} J`, `${num(2 * e)} / (${num(M)} × ${num(gg)}) = ${num(2 * H)} m`),
            miss((K * c) / 2 / (M * gg), "The stretch is squared here. It comes in once for the force and once for the distance.", "square-forgotten", `½ × ${K} × ${num(c)} = ${num((K * c) / 2)}`, `${num((K * c) / 2)} / (${num(M)} × ${num(gg)}) = ${num((K * c) / 2 / (M * gg))} m`),
            miss(c * Math.sqrt(K / M), "That's roughly the speed it has when it leaves the spring. The question asks for the height.", "other-question", `${num(c)} × √(${K}/${num(M)}) = ${num(c * Math.sqrt(K / M))}`),
            miss(planet ? h : e, planet ? "You used 9.8 m/s², which is for the Earth. This is the Moon." : "That's the energy in joules. How high it lifts something depends on the weight.", "other-question", planet ? `${num(e)} / (${num(M)} × 9.8) = ${num(h)} m` : `½ × ${K} × ${num(c)}² = ${num(e)}`),
          ],
          typed: { unit: "m", hint: "You don't need the speed at all. Compare the energy in the spring at the start with the energy at the top." },
          solution: [`At the start all the energy is in the spring: ½ × ${K} × ${num(c)}² = ${num(e, 4)} J.`, "At the top it stands still for an instant and the spring is relaxed, so all the energy is energy of height, m g h.", `h = ${num(e, 4)} / (${num(M)} × ${num(gg)}) = ${num(H)} m.`],
          sense: `If you press the spring in only half as far, it gets only a quarter as high: ${num(H / 4)} m.`,
          // Spring and gravity together in small steps, up to the highest point.
          proof: () => moving({ y: -c }, (b) => [0, (b.y < 0 ? (-K * b.y) / M : 0) - gg], (b) => b.t > 0.005 && b.vy <= 0, 2e-5).y + c,
        };
      }
      const p = r.pick([0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.75, 0.8, 0.9]), half = r.chance(0.35), q = half ? r.pick([1 / 4, 1 / 3, 1 / 2, 2 / 3, 3 / 4]) : 0, name = { 0.25: "a quarter", 0.5: "half", 0.75: "three quarters" }[q] ?? (q < 0.5 ? "a third" : "two thirds"), story = r.pick(["A block on a spring", "A lamp on a long cord", "The tip of a tuning fork", "A weight on a rubber band"]), a = r.pick(story.includes("fork") ? [2, 3, 4, 5, 6, 8] : [4, 5, 6, 8, 10, 12, 15, 20]), x = a * (half ? Math.sqrt(1 - q) : Math.sqrt(1 - p * p)), rest = half ? 1 - q : 1 - p * p, len = story.includes("fork") ? "hundredths of a millimeter" : "cm";
      return {
        question: `${story} swings ${a} ${len} each way. How far from its resting place is it when ${half ? `${name} of its energy is in the motion` : `it's moving at ${num(p * 100)} percent of its top speed`}?`,
        right: { value: x, why: `${half ? "" : `At ${num(p * 100)} percent of the top speed, ${num(p * p)} of the energy is in the motion. `}The other ${n4(rest)} of the energy is stored by the pull, and that part goes as the square of the distance: ${a} × √${n4(rest)} = ${num(x)} ${len}.` },
        wrong: [
          miss(a * (half ? 1 - q : 1 - p), half ? "The energy goes as the square of the distance, so you need the root of that fraction." : "The speed doesn't fall evenly with the distance. Use the energies, with their squares.", half ? "square-forgotten" : "moves-evenly", `${a} × (1 − ${n4(half ? q : p)}) = ${num(a * (half ? 1 - q : 1 - p))}`),
          miss(a * (half ? Math.sqrt(q) : p), half ? "You used the fraction that's in the motion. The distance depends on the fraction that isn't." : "It's fastest at its resting place, so a high speed means it's close to there.", half ? "other-question" : "fast-means-pulled", `${a} × ${n4(half ? Math.sqrt(q) : p)} = ${num(a * (half ? Math.sqrt(q) : p))}`),
          miss(a * rest * (half ? rest : 1), half ? "You squared the fraction. To get from an energy back to a distance you need the root." : "You multiplied the amplitude by the fraction of the energy that isn't in the motion. The distance goes as the root of it.", "square-forgotten", `${a} × ${n4(rest * (half ? rest : 1))} = ${num(a * rest * (half ? rest : 1))}`),
        ],
        typed: { unit: len, hint: "What fraction of the energy is not in the motion? That fraction goes as the square of the distance." },
        solution: [half ? `${n4(q)} of the energy is in the motion, so ${n4(rest)} of it is stored by the pull.` : `The energy of motion goes as the square of the speed: ${num(p)}² = ${num(p * p)} of the total.`, ...(half ? [] : [`The rest, 1 − ${num(p * p)} = ${num(rest)}, is stored by the pull.`]), `The stored energy goes as x². So x²/A² = ${num(rest, 4)}, and x/A = √${num(rest, 4)} = ${num(Math.sqrt(rest), 4)}.`, `x = ${a} × ${num(Math.sqrt(rest), 4)} = ${num(x)} ${len}.`],
        sense: "You don't need the mass or the stiffness. The energy is shared the same way in every swing of this kind.",
        // Follow a swing inward until it has this share of its top speed.
        proof: () => { const want = half ? Math.sqrt(q) : p; return moving({ x: a }, (b) => [-b.x, 0], (b) => -b.vx >= want * a, 2e-4).x; },
      };
    },
  },
  {
    id: "driven", name: "Pushed at another frequency",
    spot: "Something is shaken steadily, slower or faster than it would swing by itself, and you're asked how far it swings and on which side.",
    teach: [
      "There are two frequencies here, and it helps to keep them apart. One belongs to the thing itself, its natural frequency ω₀, set by its stiffness and mass. The other belongs to the hand, ω. After a while the thing gives up its own rhythm and moves at the frequency of the hand. The only questions left are how far it moves, and on which side.",
      "Think about what it takes to turn the block around. At the frequency ω it needs a pull of m ω² x toward the middle, and its spring supplies k x, which is m ω₀² x. If the hand is slow, the spring pulls more than it needs to, so the hand has to push outward, and the block is on the side you're pushing toward. If the hand is fast, the spring doesn't pull enough, so the hand has to help pull inward, and the block is on the opposite side from your push.",
      "How far does it go? The hand supplies the difference, F = m (ω₀² − ω²) C. The closer the two frequencies are, the smaller that bracket is, so the farther the block has to swing. Compared with a very slow push, the swing is 1/(1 − r²) times as large, with r = ω/ω₀. For r = 0.5 that's 1.33. For r = 3 it's −1/8, which is small and against the push.",
    ],
    see: {
      demo: { plot: "shmdrive" },
      guess: "At half the natural frequency the swing is 1.33 times that of a slow push. How large will it be at 0.9 times the natural frequency: about 1.8, about 5, or about 10? And at 1.5 times: more or less than a slow push gives, and on which side?",
      saw: "At 0.9 it's 5.26 times as large and still goes with the push. At 1.5 it's 0.8 times as large and goes against it. Far above the natural frequency it falls off quickly, and at 2.5 only 0.19 is left.",
    },
    plan: [
      "Find the two frequencies and their ratio r = ω/ω₀. Swings per second work just as well, since only the ratio counts.",
      "Square the ratio and work out 1 − r².",
      "Divide the slow-push distance F/k by that.",
      "If it's positive, it goes with the push. If it's negative, it goes against the push.",
      "Check: large near r = 1, tiny far above 1.",
    ],
    say: {
      ask: "A buzzing phone hardly moves your hand, even though its little motor pushes with a real force. Why?",
      points: ["Your hand and arm have a low natural frequency", "The motor pushes back and forth more than a hundred times a second", "Each push is over before your hand has really started moving", "Far above its natural frequency, a thing hardly moves"],
      model: "By themselves, my hand and arm would swing maybe a few times a second. The motor in the phone pushes about 150 times a second, so before my hand has picked up any speed, the push already points the other way. Far above its natural frequency a thing moves only a tiny bit, and against the push. If the same force came at the natural frequency of my arm, it would shake me quite a lot.",
    },
    step: "Now keep pushing it",
    before: { lesson: "newtons-laws", what: "force is mass times acceleration, with a force that changes in time" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const c = r.pick([0.5, 1, 1.5, 2, 3, 4, 6]), q = r.pick([0.25, 0.5, 0.6, 0.7, 0.8, 0.9, 1.2, 1.25, 1.5, 2, 2.5, 3]), out = c / Math.abs(1 - q * q), times = q === 0.25 ? "a quarter of" : q === 0.5 ? "half" : q === 2 ? "twice" : `${num(q)} times`, [tell, it] = r.pick([["A small bag hangs by a rubber band", "bag"], ["A weight hangs by a spring", "weight"], ["A backpack hangs by a long strap", "backpack"], ["A small ball sits on a springy wire", "ball"], ["A lamp hangs by a cord", "lamp"]] as const);
        if (out > 25 || out < 0.12) return null;
        return {
          question: `${tell}, and a hand holds the other end. When the hand moves back and forth very slowly, the ${it} goes along with it, ${num(c)} cm each way. Now the hand moves just as far as before, but at ${times} the natural frequency of the ${it}. How far does the ${it} move each way? Ignore friction.`,
          right: { value: out, why: `r² = ${num(q)}² = ${num(q * q)}, and 1/(1 − ${num(q * q)}) = ${num(1 / (1 - q * q))}. So it moves ${num(c)} / ${num(Math.abs(1 - q * q))} = ${num(out)} cm${q > 1 ? ", against the hand" : ", along with the hand"}.` },
          wrong: [
            miss(c / Math.abs(1 - q), "You have to square the ratio of the two frequencies, because the acceleration goes as the square of the frequency.", "square-forgotten", `1/(1 − ${num(q)}) = ${num(1 / (1 - q))}`, `${num(c)} × ${n4(1 / Math.abs(1 - q))} = ${num(c / Math.abs(1 - q))} cm`),
            q > 1 ? miss(c * q, "Pushing faster doesn't help. Above its natural frequency, it gets turned back before it has really started moving.", "more-pushes", `${num(c)} × ${num(q)} = ${num(c * q)} cm`) : miss(c * q, "Below its natural frequency it doesn't move less than it would for a very slow hand. The closer the hand gets to the natural frequency, the farther it swings.", "more-pushes", `${num(c)} × ${num(q)} = ${num(c * q)} cm`),
            miss(c * Math.abs(1 - q * q), "The bracket belongs on the bottom. Near the natural frequency the swing has to get large, not small.", "upside-down", `${num(c)} × ${num(Math.abs(1 - q * q))} = ${num(c * Math.abs(1 - q * q))} cm`),
          ],
          typed: { unit: "cm", hint: "The swing is multiplied by 1/(1 − r²), where r is the frequency of the hand divided by the natural frequency. Ignore the sign." },
          solution: [`The hand moves just as far as before, so it pulls just as hard. That means only the ratio of the two frequencies matters: r = ${num(q)}, and r² = ${num(q * q)}.`, `Compared with a very slow hand, the swing is 1/(1 − ${num(q * q)}) = 1/${br(1 - q * q)} = ${num(1 / (1 - q * q))} times as large.`, `${num(c)} cm times this is ${num(out)} cm each way.${q > 1 ? " The minus sign means it moves against the hand." : ""}`],
          sense: out > 1.9 * c ? "The two frequencies are close, so a small movement of the hand makes a large swing." : q > 1 ? "Above its natural frequency it can't keep up, and the faster the hand moves, the smaller the swing gets." : "This isn't close to its natural frequency yet, so it swings less than twice as far as the hand.",
          proof: () => Math.abs(steady(1, c, q)),
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const [thing, f0s, qs, c0] = r.pick([["A footbridge", [1.6, 2, 2.4], [0.5, 0.75, 0.8, 1.25, 1.5], [1, 2, 4]], ["The shelf with a washing machine on it", [8, 10, 12], [0.5, 0.8, 1.25, 1.5, 2], [0.5, 1, 2]], ["The side mirror of a truck", [15, 20, 30], [0.4, 0.5, 0.8, 1.2, 1.5, 2], [0.2, 0.3, 0.5]], ["A power line in the wind", [0.5, 0.8, 1], [0.5, 0.75, 1.25, 1.5, 2], [10, 20, 30]]] as const), f0 = r.pick(f0s), f = f0 * r.pick(qs), c = r.pick(c0), q = f / f0, C = c / (1 - q * q), say = (n: number) => `${n > 0 ? "With" : "Against"} the push, ${num(Math.abs(n))} mm`, own = (n: number, why: string, mistake: string, ...work: string[]) => ({ ...miss(n, why, mistake, ...work), text: say(n) });
          return {
            question: `${thing} would swing ${often(f0)} if you left it alone. A steady push would hold it ${num(c)} mm to the side. Now a push of the same strength goes back and forth ${often(f)}. How far does it swing, and on which side is it? Ignore friction.`,
            right: { text: say(C), value: C, why: `r = ${num(f)} / ${num(f0)} = ${num(q)}, and 1/(1 − ${num(q * q)}) = ${num(1 / (1 - q * q))}. ${q > 1 ? "The minus sign means against the push." : "It's positive, so it goes with the push."}` },
            wrong: [
              own(-C, q > 1 ? "The size is right, but 1 − r² is negative here. Above its natural frequency it always moves against the push." : "The size is right, but 1 − r² is positive here. Below its natural frequency it follows the push.", "lost-sign", `1 − ${num(q * q)} = ${num(1 - q * q)}`),
              own(c / (1 - q), "You have to square the ratio before you subtract it from 1.", "square-forgotten", `1/(1 − ${num(q)}) = ${num(1 / (1 - q))}`),
              own(c * q, "The swing isn't proportional to how often you push. What counts is how close you are to the natural frequency.", "more-pushes", `${num(c)} × ${num(q)} = ${num(c * q)}`),
              own(c, "That would be right for a steady push or a very slow one. The frequency of the push changes it.", "steady-pull", "It's the same strength, so the same distance"),
            ],
            solution: [`The ratio of the two frequencies is r = ${num(f)} / ${num(f0)} = ${num(q)}. Swings per second work as well as ω here, because the 6.28 cancels.`, `1 − r² = 1 − ${num(q * q)} = ${num(1 - q * q)}.`, `The swing is ${num(c)} / ${br(1 - q * q)} = ${num(C)} mm.`, q > 1 ? "It's negative, so while the push goes right, the thing is on the left." : "It's positive, so the thing is on the side it's being pushed toward."],
            sense: q > 1.4 ? "It's well above its natural frequency, so it moves less than it would under a steady push." : q > 1 ? "It's not far above its natural frequency, so it still swings farther than it would under a steady push." : Math.abs(C) > c * 2 ? "It's near its natural frequency, so it swings much farther than it would under a steady push." : "It's well below its natural frequency, so it swings only a bit farther than it would under a steady push.",
            proof: () => steady(1, c, q),
          };
        }
        const m = r.pick([0.2, 0.25, 0.5, 1, 2]), w0 = r.pick([4, 5, 6, 8, 10, 12]), w = r.pick([2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15]), F = r.pick([0.5, 1, 1.5, 2, 3, 4]), k = m * w0 * w0, C = F / (m * (w0 * w0 - w * w)), cm = Math.abs(C) * 100, cms = (x: number) => `${num(x)} m, or ${num(x * 100)} cm`;
        if (w === w0 || cm > 40 || cm < 0.5) return null;
        return {
          question: `A block of ${num(m)} kg on a spring with ${num(k)} N/m is pushed back and forth by a force that never gets larger than ${num(F)} N. The push follows F cos ω t with ω = ${w} rad/s. How far does the block swing each way, in centimeters? Ignore friction.`,
          right: { value: cm, why: `ω₀² = ${num(k)} / ${num(m)} = ${num(w0 * w0)}. So C = ${num(F)} / (${num(m)} × (${num(w0 * w0)} − ${w * w})) = ${num(C)} m, which is ${num(cm)} cm each way.` },
          wrong: [
            miss((F / k) * 100, "That's how far the block would be held to the side if the largest force were steady. But this one also has to speed the block up and turn it around.", "steady-pull", `${num(F)} / ${num(k)} = ${cms(F / k)}`),
            miss((F / (m * w * w)) * 100, "You left out the spring, and it pulls on the block the whole time.", "one-part-only", `${num(F)} / (${num(m)} × ${w * w}) = ${cms(F / (m * w * w))}`),
            miss((F / (m * (w0 - w) ** 2)) * 100, "You squared the difference of the two frequencies. The law has the difference of the two squares.", "square-forgotten", `(${w0} − ${w})² = ${(w0 - w) ** 2}`, `${num(F)} / (${num(m)} × ${(w0 - w) ** 2}) = ${cms(F / (m * (w0 - w) ** 2))}`),
            miss(((F * m) / Math.abs(w0 * w0 - w * w)) * 100, "The mass belongs on the bottom, because the same push moves a heavier block less.", "upside-down", `${num(F)} × ${num(m)} / ${Math.abs(w0 * w0 - w * w)} = ${cms((F * m) / Math.abs(w0 * w0 - w * w))}`),
          ],
          typed: { unit: "cm", hint: "First ω₀² = k/m. Then C = F/(m (ω₀² − ω²)). Ignore the sign." },
          solution: [`First the natural frequency: ω₀² = k/m = ${num(k)} / ${num(m)} = ${num(w0 * w0)}.`, `The block moves at the frequency of the push, x = C cos ω t, and then the law says F = m (ω₀² − ω²) C.`, `ω₀² − ω² = ${num(w0 * w0)} − ${w * w} = ${num(w0 * w0 - w * w)}, so C = ${num(F)} / (${num(m)} × ${br(w0 * w0 - w * w)}) = ${num(C, 4)} m.`, `That's ${num(cm)} cm each way.${C < 0 ? " The minus sign means it goes against the push." : ""}`],
          sense: `A steady push of ${num(F)} N would hold it ${num((F / k) * 100)} cm to the side. ${w < w0 ? "Below its natural frequency it swings farther than that." : cm > (F / k) * 100 ? "Just above its natural frequency it still swings farther than that." : "Well above its natural frequency it swings less."}`,
          proof: () => Math.abs(steady(k / m, F / m, w)) * 100,
        };
      }
      if (r.chance(0.5)) {
        const n = r.pick([3, 5, 8, 10, 15, 20, 24, 30]), f = r.pick([20, 25, 30, 40, 50, 60, 100]), q = Math.sqrt(n + 1), f0 = f / q, [thing, on, it] = r.pick([["A microscope", "a table that hangs on soft springs", "microscope"], ["The engine of a bus", "soft rubber feet", "engine"], ["A record player", "a plate on soft springs", "record player"], ["A pump in a cellar", "steel springs", "pump"], ["The camera of a drone", "small rubber cushions", "camera"]] as const);
        return {
          question: `${thing} rests on ${on} to keep it from shaking. The shaking pushes it back and forth ${f} times a second. The ${it} should swing only 1/${n} as far as it would under a very slow push of the same strength. For that, how many times a second should the ${it} swing when it's left alone on its supports?`,
          right: { value: f0, why: `Above the natural frequency the swing is 1/(r² − 1) times the slow one. So r² − 1 = ${n}, r = √${n + 1} = ${n4(q)}, and ${f} / ${n4(q)} = ${num(f0)} times a second.` },
          wrong: [
            miss(f / (n + 1), "That uses r² instead of r. The root is missing.", "root-forgotten", `${f} / ${n + 1} = ${num(f / (n + 1))}`),
            miss(f / Math.sqrt(n - 1), "The sign got lost. Above the natural frequency 1 − r² is negative, so r² is 1 more than the number, not 1 less.", "lost-sign", `r = √(${n} − 1) = ${n4(Math.sqrt(n - 1))}`, `${f} / ${n4(Math.sqrt(n - 1))} = ${num(f / Math.sqrt(n - 1))}`),
            miss(f * q, "Then its natural frequency would be higher than the frequency of the shaking, and it would follow every shake. To stay nearly still, it has to be slow.", "upside-down", `${f} × ${n4(q)} = ${num(f * q)}`),
            miss(f / n, "The swing doesn't shrink in proportion to the frequency. It depends on the square of the ratio.", "square-forgotten", `${f} / ${n} = ${num(f / n)}`),
          ],
          typed: { unit: "times a second", hint: "Does it have to be shaken above or below its natural frequency? Write the size of 1/(1 − r²) for that side and solve for r." },
          solution: ["To move less than for a slow push, it has to be shaken above its natural frequency. There 1 − r² is negative, and the size of the swing is 1/(r² − 1).", `This has to be 1/${n}, so r² − 1 = ${n} and r² = ${n + 1}.`, `r = √${n + 1} = ${num(q, 4)}, so the shaking has to be ${num(q, 4)} times as fast as the ${it}'s own swing.`, `So the natural frequency has to be ${f} / ${num(q, 4)} = ${num(f0)} times a second.`],
          sense: "That's why supports like these are soft: a soft spring under a heavy thing gives it a low natural frequency.",
          proof: () => solve((p) => Math.abs(steady(1, 1, f / p)) - 1 / n, f / Math.sqrt(n + 1) / 1.3, (f / Math.sqrt(n + 1)) * 1.3),
        };
      }
      const n = r.pick([1.25, 1.5, 2, 3, 4, 5, 10]), above = r.chance(0.5), q = above ? Math.sqrt(1 + 1 / n) : Math.sqrt(1 - 1 / n), [thing, fs] = r.pick([["A tall chimney", [0.3, 0.4, 0.5]], ["A model bridge", [2, 3, 4, 5]], ["A heavy pendulum", [0.3, 0.4, 0.5]], ["A block on hidden springs", [1.2, 1.5, 2, 3]], ["A loose floorboard", [12, 15, 20]], ["A branch of a tree", [0.8, 1.2, 1.5, 2]]] as const), f = r.pick(fs), f0 = f / q;
      return {
        question: `${thing} is pushed back and forth steadily, always with the same strength. When the push is very slow, it swings a little. When it's pushed ${num(f)} times a second, it swings ${n === 2 ? "twice" : `${num(n)} times`} as far, and it's always on the side ${above ? "opposite to the push" : "it's being pushed toward"}. How many times a second would it swing if you left it alone? Ignore friction.`,
        right: { value: f0, why: `${above ? "Against the push means above the natural frequency, so r² − 1" : "With the push means below the natural frequency, so 1 − r²"} = 1/${num(n)}. That gives r = ${n4(q)}, and ${num(f)} / ${n4(q)} = ${num(f0)} times a second.` },
        wrong: [
          miss(f / (above ? Math.sqrt(1 - 1 / n) : Math.sqrt(1 + 1 / n)), `That's for the other side. ${above ? "It moves against the push, so the push is faster than the natural frequency." : "It moves with the push, so the push is slower than the natural frequency."}`, "lost-sign", `r² = 1 ${above ? "−" : "+"} 1/${num(n)} = ${n4(above ? 1 - 1 / n : 1 + 1 / n)}`, `${num(f)} / √${n4(above ? 1 - 1 / n : 1 + 1 / n)} = ${num(f / Math.sqrt(above ? 1 - 1 / n : 1 + 1 / n))}`),
          miss(f / (q * q), "That uses r² instead of r. The root is missing.", "root-forgotten", `${num(f)} / ${n4(q * q)} = ${num(f / (q * q))}`),
          miss(f * q, "The ratio is upside down. Work out which of the two frequencies has to be the higher one.", "upside-down", `${num(f)} × ${n4(q)} = ${num(f * q)}`),
          miss(f, "That would be right only if the swing kept growing forever. It swings steadily, so the two frequencies are different.", "rule-out-of-place", `It swings far, so ${num(f)} must be its natural frequency.`),
        ],
        typed: { unit: "times a second", hint: "The side tells you whether the push is above or below the natural frequency. Then set 1/(1 − r²) equal to the size, with the right sign." },
        solution: [above ? "It's always on the side opposite to the push. So it's pushed above its natural frequency, and 1/(1 − r²) is negative." : "It's always on the side it's being pushed toward. So it's pushed below its natural frequency, and 1/(1 − r²) is positive.", `1/(1 − r²) = ${above ? "−" : ""}${num(n)}, so r² = 1 ${above ? "+" : "−"} 1/${num(n)} = ${num(q * q, 4)}.`, `r = ${num(q, 4)}, so the push is ${num(q, 4)} times as fast as its own swing.`, `Its natural frequency is ${num(f)} / ${num(q, 4)} = ${num(f0)} times a second.`],
        sense: `This way you can find a natural frequency without ever pushing at that frequency.`,
        proof: () => { const [a, b] = above ? [f / 3, f * 0.999] : [f * 1.001, f * 4]; return solve((p) => Math.abs(steady(1, 1, f / p)) - n, a, b); },
      };
    },
  },
  {
    id: "own-pace", name: "Pushed at its natural frequency",
    spot: "The push has exactly the natural frequency, or very nearly, and the question is what happens from the beginning on: how the swing grows, how fast, and whether it ever stops.",
    teach: [
      "Stand behind a child on a swing and give a small push each time the swing starts to move away from you. Every push goes along with the motion, so every one adds to it. The second swing is a bit higher than the first, and the third is a bit higher again. There's never one big leap, but it never stops growing either, as long as nothing holds it back.",
      "How much does each push add? If you start from rest, the size of the swing after a time t is F t/(2 m ω₀), so it grows evenly with time. Every full swing is larger than the last by 3.14 times F/k, and F/k is how far a steady push would hold it to the side.",
      "With real things, something always ends it. Friction takes away more as the swing gets larger, until it takes out as much as the pushes put in. Or the spring is stretched so far that it stops obeying its law. Or something breaks.",
      "What if the frequency is a little off? At first the pushes fit. Then they slowly get out of step, until they work against the motion and take back what they gave. So the swing swells, dies down to nothing and swells again. The two get out of step by one full swing in a time of 1 / (difference in swings per second).",
    ],
    see: {
      demo: { plot: "shmrest" },
      guess: "Leave the push at 0.8 times the natural frequency. The swing grows at first, much as it would at 1. How many free swings does it take until the block is at rest again? And how large does the swell get, compared with a slow push? Then try 0.9 and 1.",
      saw: "It's back at rest after 5 free swings, because the push falls behind by one swing in five. In between, the swell reaches 5.6 slow-push distances, twice the steady 2.78. At 0.9 it takes 10 swings, so the graph ends before that, and the swell gets nearly twice as large. At exactly 1 it never dies down, and every swing adds 3.14.",
    },
    plan: [
      "Compare the two frequencies. Are they equal, close together, or far apart?",
      "If they're equal, every swing adds the same amount, 3.14 × F/k. After a time t the size is F t/(2 m ω₀).",
      "If they're close, it swells and dies down once in 1 / (difference in swings per second), and gets to twice the steady size.",
      "Ask what stops the growth in reality: friction, or the limit of the spring.",
    ],
    say: {
      ask: "The formula says that pushing a glass at its natural frequency gives an infinite swing. So why doesn't a glass break at the first soft note?",
      points: ["The formula is for a steady swing, and at this frequency there isn't one", "Each push adds only a small amount", "So the swing has to build up step by step", "Friction usually stops the growth long before anything breaks"],
      model: "The formula tells you how large a steady swing is, and at the glass's natural frequency there is no steady swing. So infinity only means that the swing keeps growing. From rest, each push of the sound adds a tiny bit, always the same amount. But the glass also loses a little energy in every swing to friction inside it. For a soft note the two balance while the swing is still small. Only a loud note at just the right frequency can break the glass.",
    },
    step: "What we left out",
    before: { lesson: "conservation-of-energy", what: "why a swing can't get energy from nowhere, only push by push" },
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.5)) {
          const [thing, own] = r.pick([["A child's swing", [0.4, 0.5]], ["A block on a spring", [1, 2, 4, 5]], ["A heavy bell", [0.4, 0.5, 0.8]], ["A lamp on a cord", [0.5, 0.8, 1]], ["A model bridge", [2, 4, 5]], ["A diving board", [2, 3, 4]]] as const), f0 = r.pick(own), q = r.pick([1, 1, 0.9, 0.95, 1.05, 1.1]), f = f0 * q;
          const texts = ["It keeps growing with every push", "It swells, dies down to nothing and swells again", "It's infinitely large from the very first push", "It stays at rest, because you can't divide by zero there"], key = q === 1 ? 0 : 1;
          return {
            question: `${thing} would swing ${often(f0)} if you left it alone. It's at rest when small, equal pushes back and forth begin, ${often(f)}. Ignore friction. What happens?`,
            right: { text: texts[key], value: texts[key], why: q === 1 ? "The pushes always go along with the motion, so each one adds the same small amount." : `The two frequencies differ by ${many(Math.abs(f - f0), "swing")} per second. So the pushes get out of step with the motion, take back what they gave, and then it starts over.` },
            wrong: [
              pick(texts[1 - key], q === 1 ? "That happens when the two frequencies are slightly different. Here they're equal, so the pushes never get out of step." : "That would be right if the two frequencies were equal. Here the pushes slowly get out of step with the motion.", "rule-out-of-place"),
              pick(texts[2], "Each push adds only a little. Even at the natural frequency the swing has to build up step by step.", "rule-out-of-place"),
              pick(texts[3], q === 1 ? "The zero on the bottom only means there's no steady swing. It does move, and it moves more and more." : "Nothing is divided by zero here, and the pushes do move it.", "rule-out-of-place"),
            ],
            solution: [`Compare the two frequencies: ${many(f, "push", "pushes")} and ${many(f0, "free swing")} per second.`, q === 1 ? "They're equal, so the pushes go along with the motion the whole time." : `They're close, but not equal. At first the pushes go along with the motion. After ${num(1 / (2 * Math.abs(f - f0)))} s they're half a swing out of step and work against it.`, q === 1 ? "Each push adds the same small amount, and without friction nothing stops the growth." : "Then the swing gets smaller until it's back at rest, and it all starts over."],
            sense: q === 1 ? "It works just like this on a playground, except that there friction sets the limit." : "You can hear this in music. When two notes are nearly equal, the sound throbs slowly.",
            // Follow it from rest for a long time and look at the largest swing in each tenth of that time.
            proof: () => { const N = 200, tops = Array.from({ length: 10 }, () => 0); let [x, v] = [0, 0]; const dt = (2 * PI) / N, all = N * 40; for (let i = 0; i < all; i++) { v += (-x + Math.cos(q * i * dt)) * dt; x += v * dt; const j = Math.floor((10 * i) / all); tops[j] = Math.max(tops[j], Math.abs(x)); } return texts[tops.every((t, j) => j === 0 || t > tops[j - 1]) ? 0 : 1]; },
          };
        }
        const add = r.pick([0.2, 0.3, 0.5, 0.8, 1, 1.5, 2]), n1 = r.pick([2, 3, 4, 5]), n2 = n1 * r.pick([2, 2.5, 3, 4]), thing = r.pick(["A child's swing", "A block on a spring", "A heavy bell", "A lamp on a cord", "A diving board"]);
        if (!Number.isInteger(n2) || add * n2 > 30) return null;
        return {
          question: `${thing} is at rest. Then it's pushed equally hard in each swing, exactly at its natural frequency. After ${n1} swings it gets ${num(add * n1)} cm out. How far out will it get after ${n2} swings? Ignore friction.`,
          right: { value: add * n2, why: `At its natural frequency the swing grows by the same amount each time, here ${num(add)} cm. After ${n2} swings that's ${num(add * n2)} cm.` },
          wrong: [
            miss(add * n1, "It would stay at this size if friction took out as much as the pushes put in. Here there's no friction, so it keeps growing.", "rule-out-of-place", `Still ${num(add * n1)} cm`),
            miss(add * n1 * (n2 / n1) ** 2, "That's how the energy grows, as the square of the number of swings. The distance grows evenly.", "other-question", `${num(add * n1)} × ${num(n2 / n1)}² = ${num((add * n2 * n2) / n1)} cm`),
          ],
          typed: { unit: "cm", hint: "How much did each of the first swings add? At the natural frequency every later one adds the same." },
          solution: [`Each push goes along with the motion, so every swing adds the same amount: ${num(add * n1)} / ${n1} = ${num(add)} cm.`, `After ${n2} swings that's ${n2} × ${num(add)} = ${num(add * n2)} cm.`],
          sense: "Small pushes can do a lot. They just need the right frequency and some time.",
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
            ? `${thing} (${num(m)} kg) would swing ${often(f0)} if left alone. A force that never gets larger than ${F} N pushes it back and forth at exactly this frequency, starting from rest. After how many swings does it get ${n4(x)} ${len} out? Ignore friction.`
            : `${thing} (${num(m)} kg) would swing ${often(f0)} if left alone. A force that never gets larger than ${F} N pushes it back and forth at exactly this frequency, starting from rest. How far out does it get after ${n} swings? Ignore friction.`,
          right: { value: back ? n : x, why: back ? `The size grows as F t/(2 m ω₀). For ${n4(x)} ${len} that takes ${n4(t)} s, and ${n4(t)} × ${num(f0)} = ${n} swings.` : `${n} swings take ${n4(t)} s, and F t/(2 m ω₀) = ${F} × ${n4(t)} / (2 × ${num(m)} × ${n4(w0)}) = ${num(x / unit)} m.` },
          wrong: back ? [
            miss(t, "That's the time in seconds. The question asks for the number of swings.", "other-question", `2 × ${num(m)} × ${n4(w0)} × ${n4(x / unit)} / ${F} = ${num(t)}`),
            miss(n / (2 * PI), "ω₀ has to be in radians per second, but you used the swings per second.", "turns-not-radians", `2 × ${num(m)} × ${num(f0)} × ${n4(x / unit)} / ${F} = ${n4(t / (2 * PI))} s`, `${n4(t / (2 * PI))} × ${num(f0)} = ${num(n / (2 * PI))} swings`),
            miss(n / 2, "The 2 on the bottom is missing. The push isn't at full strength all the time, so on average it adds only half as much.", "steady-pull", `${num(m)} × ${n4(w0)} × ${n4(x / unit)} / ${F} = ${n4(t / 2)} s`, `${n4(t / 2)} × ${num(f0)} = ${num(n / 2)} swings`),
            miss(1, "The swing isn't infinite right away, even at the natural frequency. Each push adds only its own small amount.", "rule-out-of-place", "It's infinite at this frequency, so 1 swing is enough"),
          ] : [
            miss(x * 2 * PI, "ω₀ has to be in radians per second, but you used the swings per second.", "turns-not-radians", `${F} × ${n4(t)} / (2 × ${num(m)} × ${num(f0)}) = ${inLen((x / unit) * 2 * PI)}`),
            miss(2 * x, "The 2 on the bottom is missing. The push isn't at full strength all the time, so on average it adds only half as much.", "steady-pull", `${F} × ${n4(t)} / (${num(m)} × ${n4(w0)}) = ${inLen((2 * x) / unit)}`),
            miss(slow * unit, "That's how far a steady push of this size would hold it to the side. At the natural frequency each swing adds 3.14 times that.", "steady-pull", `F/k = ${F} / (${num(m)} × ${n4(w0)}²) = ${inLen(slow)}`),
            miss((F * t * t) / (2 * m) * unit, "You used ½ a t², which needs a push that always points the same way. This one goes back and forth, and so does the thing it's pushing.", "steady-pull", `½ × ${num(F / m)} × ${n4(t)}² = ${inLen((F * t * t) / (2 * m))}`),
          ],
          typed: { unit: back ? "swings" : len, hint: "At the natural frequency, x = F t/(2 m ω₀) × sin ω₀ t. The size is what's in front of the sine. Watch out: ω₀ is in radians per second." },
          solution: [`The natural frequency is ω₀ = 2π × ${num(f0)} = ${num(w0, 4)} rad/s.`, "If it's pushed at that frequency from rest, the size of the swing grows evenly: F t/(2 m ω₀).", ...(back ? [`${unit === 1 ? "" : `${n4(x)} ${len} is ${num(x / unit, 4)} m. `}So t = 2 × ${num(m)} × ${num(w0, 4)} × ${num(x / unit, 4)} / ${F} = ${num(t, 4)} s.`, `At ${many(f0, "swing")} per second that's ${num(t, 4)} × ${num(f0)} = ${n} swings.`] : [`${n} swings take ${n} / ${num(f0)} = ${num(t, 4)} s.`, `${F} × ${num(t, 4)} / (2 × ${num(m)} × ${num(w0, 4)}) = ${num(x / unit)} m${unit === 1 ? "" : `, which is ${num(x)} ${len}`}.`])],
          sense: `A steady push of ${F} N would hold it only ${num(slow * unit, 2)} ${len} to the side. Each swing adds 3.14 times that.`,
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
        question: `${what} would swing ${often(g0)} if you left it alone. A steady push would hold it ${num(c)} cm to the side. Now, starting from rest, a push of this strength goes back and forth ${often(f)}, and there's no friction. The swing swells and dies down again and again. ${size ? "How far out does it get at its largest?" : "How many seconds does one of these swells last, from rest until it's at rest again?"}`,
        right: { value: size ? top : wait, why: size ? `The forced swing has a size of ${num(c)} / ${num(Math.abs(1 - q * q))} = ${num(top / 2)} cm. There's also a free swing of the same size, and when the two are in step they make ${num(top)} cm.` : `The two frequencies differ by ${many(gap, "swing")} per second. After ${num(wait)} s the two swings are one full swing apart, so they cancel again.` },
        wrong: size ? [
          miss(top / 2, "That's the steady forced swing alone. Starting from rest there's also a free swing of the same size, and for a moment the two go together.", "one-part-only", `${num(c)} / |1 − ${num(q)}²| = ${num(top / 2)} cm`),
          miss((2 * c) / Math.abs(1 - q), "You have to square the ratio of the frequencies.", "square-forgotten", `2 × ${num(c)} / |1 − ${num(q)}| = ${num((2 * c) / Math.abs(1 - q))} cm`),
          miss(2 * c, "That would be right for a very slow push. This close to the natural frequency the swing gets much larger.", "steady-pull", `2 × ${num(c)} = ${num(2 * c)} cm`),
        ] : [
          miss(wait / 2, "By then the two swings are in step and the swell is at its largest. It takes just as long again to get back to rest.", "one-part-only", `1 / (2 × ${num(gap)}) = ${num(wait / 2)} s`),
          miss(1 / f, "That's the time of a single push. The swelling is much slower.", "other-question", `1 / ${num(f)} = ${num(1 / f)} s`),
          miss(wait / (2 * PI), "Swings per second already count full swings, so you don't need 6.28 here.", "turns-not-radians", `1 / (2π × ${num(gap)}) = ${num(wait / (2 * PI))} s`),
        ],
        typed: { unit: size ? "cm" : "s", hint: size ? "From rest the motion is C (cos ω t − cos ω₀ t). How large can the bracket get?" : "The motion is C (cos ω t − cos ω₀ t). How long does it take until one of the two has made exactly one more swing than the other?" },
        solution: ["From rest the motion is C (cos ω t − cos ω₀ t), a forced swing and a free swing of the same size. At the start they cancel.", ...(size ? [`The size of each is C = ${num(c)} / |1 − ${num(q)}²| = ${num(c)} / ${num(Math.abs(1 - q * q))} = ${num(top / 2, 4)} cm.`, "The two frequencies aren't equal, so the two swings slowly get out of step. When they've slipped by half a swing, the minus has turned into a plus, and they add.", `Then it gets 2 × ${num(top / 2, 4)} = ${num(top)} cm out.`] : [`One makes ${many(f, "swing")} per second, the other ${num(g0)}. The difference is ${many(gap, "swing")} per second.`, "They cancel again when one has made exactly one full swing more than the other.", `That takes 1 / ${num(gap)} = ${num(wait)} s.`])],
        sense: size ? `At exactly the natural frequency it would never stop growing. Here the two get out of step, and that puts an end to it.` : `That's enough time for ${many(wait * g0, "free swing")}. The closer the two frequencies are, the longer the swell lasts and the larger it gets.`,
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
    nzb2wq: q("pull-back", 1, [null, by("fast-means-pulled", "It's moving fastest there, so it must be pulled hardest there."), by("steady-pull", "It's one spring, so there's one pull and one acceleration")],
      ["The acceleration comes from the pull: a = −(k/m) x. So it's greatest where the block is farthest from rest.", "That's at the two far ends, where the spring is stretched or squeezed the most.", "The block stands still there for an instant, but its velocity is changing fastest, from outward to inward.", "In the middle x is zero, so nothing pulls. The block is moving fastest there, but nothing is changing its speed."],
      "A ball thrown straight up does the same thing. At the top it stands still, but gravity pulls as hard as ever."),
    // A spring has k = 36 N/m and the mass is 4 kg.
    wmw82i: n("pace", 1, [
      miss(9, "9 is k/m, and that's ω squared. You still have to take the root.", "root-forgotten", "36 / 4 = 9"),
      miss(1 / 3, "The fraction is upside down. A stiffer spring makes it faster, so k belongs on top.", "upside-down", "√(4/36) = 0.333"),
      miss(2.09, "That's the time for one full swing, in seconds. The question asks for ω.", "other-question", "2π / 3 = 2.09 s"),
      miss(0.477, "That's the number of swings per second. ω counts radians, 6.28 for each swing.", "turns-not-radians", "3 / (2π) = 0.477"),
      miss(144, "You multiplied. But a heavier block has to be slower, so the mass belongs on the bottom.", "upside-down", "36 × 4 = 144"),
    ] as Parameters<typeof n>[2], ["For each meter away from rest the spring pulls with 36 N, and it has 4 kg to move. That makes 36 / 4 = 9 m/s² for each meter.", "A cosine solves a = −9 x if the square of its ω is 9.", "So ω = √9 = 3 radians per second."],
    "One full swing takes 6.28 / 3 = 2.1 seconds. That's a slow swing, as you'd expect for 4 kg on a soft spring."),
    // You pull the block twice as far before letting go. What happens to the time for one swing?
    iu53po: q("pace", 2, [by("far-takes-longer", "It has twice as far to go, so it takes twice the time"), null, by("one-part-only", "It's twice as fast, so it takes half the time")],
      ["Compare the two swings point by point. The second one is twice as wide everywhere.", "At each matching point the spring is stretched twice as far and pulls twice as hard, so the block gains speed twice as fast.", "That means it's moving twice as fast at every matching point, and it has twice as far to go.", "Twice the distance at twice the speed takes the same time. There's no A in T = 2π √(m/k)."],
      "The story goes that Galileo noticed this with a lamp in a church. Every clock with a pendulum or a spring depends on it."),
    // A ball goes around a circle of radius 3 cm, once every 2 seconds.
    "1dbgfzg": n("circle-shadow", 2, [
      miss(6, "That's the average speed, four times 3 cm in 2 seconds. The block is slower than that at the ends and faster in the middle.", "moves-evenly", "4 × 3 = 12 cm", "12 / 2 = 6 cm/s"),
      miss(1.5, "Once around isn't one radius. It's 2π of them, or 6.28.", "turns-not-radians", "3 / 2 = 1.5"),
      miss(18.85, "That's how far the ball goes in one turn, in centimeters. But a turn takes 2 seconds.", "other-question", "2π × 3 = 18.85 cm"),
      miss(29.6, "That's A ω², the greatest acceleration. The speed has only one ω in it.", "other-question", "3 × 3.14² = 29.6"),
    ] as Parameters<typeof n>[2], ["The block keeps step with the shadow, so ask when the shadow is fastest.", "The shadow shows the ball's whole speed only when the ball is moving straight along the wall, and that's in the middle.", "There the shadow is as fast as the ball. The ball goes 2π × 3 = 18.85 cm in each turn, and a turn takes 2 seconds.", "18.85 / 2 = 9.42 cm/s."],
    "The average speed is 6 cm/s, so a top speed of 9.42 makes sense. It's always 1.57 times the average."),
    // A block with ω = 2 rad/s passes the point 3 cm from rest, moving at 8 cm/s.
    "1acp2t4": n("start", 2, [
      miss(7, "You just added the two parts. But they're a quarter of a swing out of step, so they add like two arrows at a right angle.", "arrows-as-numbers", "8 / 2 = 4 cm", "3 + 4 = 7 cm"),
      miss(8.54, "The speed went in as if it were a distance. Divide it by ω first.", "speed-is-no-distance", "√(3² + 8²) = 8.54"),
      miss(4, "That's how far it would get with this speed from the middle. But it's already 3 cm out, with energy in the spring.", "one-part-only", "8 / 2 = 4 cm"),
      miss(3, "At 3 cm it's still moving, so it goes farther out. It turns around only where its speed is zero.", "one-part-only"),
      miss(25, "25 is the square of the amplitude, so you still have to take the root.", "other-question", "3² + 4² = 25"),
    ] as Parameters<typeof n>[2], ["The speed of 8 cm/s corresponds to a distance of v₀/ω = 8 / 2 = 4 cm.", "The part from the position, 3 cm, and the part from the speed, 4 cm, are a quarter of a swing out of step, so their squares add.", "3² + 4² = 25, and √25 = 5 cm."],
    "It has to be more than 3 cm, because the block is still moving there. And it's less than 3 + 4, because the two parts never peak together."),
    // A 0.5 kg block is pulled 0.2 m on a spring with k = 50 N/m.
    "36j662": n("energy", 1, [
      miss(20, "The root is missing. k A/m is the greatest acceleration, not a speed.", "root-forgotten", "0.2 × 50 / 0.5 = 20"),
      miss(2.83, "You used the full starting force for the whole distance. But it fades to zero on the way in, so it does only half that much work.", "steady-pull", "50 × 0.2² = 2 J = ½ × 0.5 × v²", "v = √8 = 2.83 m/s"),
      miss(1, "That's the energy in joules. Now ask how fast 1 J makes a block of 0.5 kg go.", "other-question", "½ × 50 × 0.2² = 1"),
      miss(10, "That's ω, in radians per second. The top speed is A ω, so you still need the 0.2 m.", "other-question", "√(50/0.5) = 10"),
      miss(4.47, "The stretch is squared in the energy, but you used it only once.", "square-forgotten", "½ × 50 × 0.2 = 5", "v = √(2 × 5 / 0.5) = 4.47"),
    ] as Parameters<typeof n>[2], ["The stretched spring holds ½ k A² = ½ × 50 × 0.2² = 1 J.", "In the middle the spring is relaxed, so the whole joule is in the motion: ½ m v² = 1 J.", "v² = 2 × 1 / 0.5 = 4, so v = 2 m/s.", "You can check it another way: ω = √(50/0.5) = 10, and A ω = 0.2 × 10 = 2 m/s."],
    "Two different ways give the same answer. And 2 m/s is a very fast walk, which seems right for a small block on a spring like this."),
    // You push just as hard at twice its natural frequency.
    tobuqv: n("driven", 2, [
      miss(3 / 5, "There's a minus between 1 and r². With a plus, the swing could never get large near the natural frequency.", "lost-sign", "1 + 2² = 5", "3 / 5 = 0.6 cm"),
      miss(6, "Pushing twice as often doesn't make it swing twice as far. Above its natural frequency it gets turned back before it has really started moving.", "more-pushes", "3 × 2 = 6 cm"),
      miss(9, "The 3 from the bracket belongs on the bottom. Above the natural frequency the swing gets smaller.", "upside-down", "3 × 3 = 9 cm"),
      miss(3, "You have to square the ratio: 1 − 2² is −3, not −1.", "square-forgotten", "1/(1 − 2) = −1", "3 × 1 = 3 cm"),
      miss(0.75, "You left out the 1. It stands for the pull of the spring, which acts the whole time.", "one-part-only", "3 / 2² = 0.75 cm"),
    ] as Parameters<typeof n>[2], ["Only the ratio of the two frequencies matters: r = 2, and r² = 4.", "Compared with a very slow push, the swing is 1/(1 − 4) = −1/3 times as large.", "3 cm × 1/3 = 1 cm. The minus sign means it moves against the push."],
    "Just above the natural frequency it would still swing far. But at twice the natural frequency it can't keep up anymore, so less than 3 cm makes sense."),
    // Pushing exactly at ω₀ gives an endless swing. What do you expect with a real block?
    d2ggvq: q("own-pace", 2, [by("rule-out-of-place", "At ω = ω₀ the formula gives infinity"), by("rule-out-of-place", "You can't divide by zero, so nothing happens"), null],
      ["The formula was found for a steady swing at the frequency of the push. At exactly ω₀ there's no such swing, and that's all the zero on the bottom is telling you.", "So start from rest instead. Each push goes along with the motion and adds the same small amount, so the size is F t/(2 m ω₀).", "It grows with every push, and nothing in our formula stops it.", "With a real block, friction takes out more as the swing gets larger, until it balances the pushes. Or the spring is stretched so far that it breaks."],
      "On a playground, one small push per swing can send a child up high, but never all at once."),
  },
};
