/** Starting and stopping: how a swing builds up, dies away, and what happens when the drag is too strong to swing. */
import { area, type Body, fromCases, moving, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import type { Random } from "../random";
import { capital, G_EARTH, many, num, PEOPLE, round } from "../write";

const { PI, cos, exp, sin, sqrt } = Math;

const mistakes: Mistake[] = [
  {
    id: "same-amount", habit: "change", name: "Took away the same amount each time",
    thinking: "Lots of things run down evenly. A candle burns down by the same length every hour, and if you spend money at a steady rate, you know the day it'll be gone. So it seems natural for a swing to lose the same amount in every stretch of time too.",
    why: [
      "But count it out. Say a swing of 40 cm is down to 20 cm after a minute. If it lost 20 cm every minute, it would stop dead after two, and after three it would have to be smaller than nothing. A real swing is at 10 cm after two minutes and at 5 cm after three.",
      "The reason is the drag. A smaller swing is also a slower one, and drag doesn't hold back a slow thing as hard. So the loss shrinks along with the swing.",
    ],
    fix: "For equal stretches of time, multiply by the same factor. Half of a half is a quarter, not nothing.",
    always: "Fading multiplies: same time, same factor.",
  },
  {
    id: "size-for-energy", habit: "scaling", name: "Treated the energy like the size",
    thinking: "The size of a swing and its energy grow together and fade together, so it's easy to treat them as one thing: half the swing, half the energy. Or maybe you remembered that there's a square somewhere, and it got lost or ended up in the wrong place.",
    why: [
      "Pull a soft spring out by 10 cm, and then by 10 cm more. The second part is much harder work, because the spring is already pulling back. All in all, 20 cm costs about four times as much work as 10 cm.",
      "The speed tells the same story. A swing that goes twice as far in the same time has to pass the middle twice as fast, and with twice the speed, ½ m v² is four times as much.",
    ],
    fix: "To get from the size to the energy, square the factor. To go back, take the square root.",
    always: "The energy goes as the square of the size.",
  },
  {
    id: "more-drag-is-quicker", habit: "limits", name: "Thought more drag always stops it sooner",
    thinking: "A swing with more drag does die away sooner, and that's what we see most of the time. So it seems that if you want something to come to rest quickly, you just need enough drag.",
    why: [
      "Think of a ball on a stretched spring under water, then in honey, then in cold tar. In water it swings, and in honey it comes home and stops. In tar you can go to bed, and the next morning it's still on its way. To stop, it has to get home first, and drag slows that trip down too.",
      "Once the drag is strong, the spring can only pull the block home slowly, at the rate ω₀²/γ. With twice the drag, that rate is half as big.",
    ],
    fix: "Find the line first, which is γ/2 = ω₀. Below it, more drag helps. Above it, more drag makes you wait longer.",
    always: "Compare γ/2 with ω₀ before you say what more drag does.",
  },
  {
    id: "catches-the-eye", habit: "cause", name: "Blamed what stands out most",
    thinking: "How big, heavy, loud or fast something is, you notice right away. So it's natural to think that must be in charge of everything else it does.",
    why: [
      "Strike a bell softly, and then hard. The second time it's louder, but if you measure how long the vibration takes to shrink to half its size, you get the same time. The blow decides how much there is at the start, not how quickly it goes.",
      "Now hold a cloth against the bell. It has the same weight, the same pitch and the same blow, and yet the sound is gone almost at once. The only thing you changed was the drag.",
    ],
    fix: "Ask what takes the energy out, and what share of it goes in each swing.",
    always: "Ask where the energy goes, not how strong or heavy the thing is.",
  },
  {
    id: "cycles-for-radians", habit: "names", name: "Mixed up cycles and radians",
    thinking: "Cycles and radians both count how far along a swing is, and often there's no unit written next to either one. So a factor of 2π can slip away without leaving a trace.",
    why: [
      "Walk once around a round table with a radius of 1 m. You've made 1 trip around, and you've walked 6.28 m. Cycles count the trips, and radians count the distance in lengths of the radius. It's the same walk with two different numbers.",
      "The formula Q = ω₀/γ uses ω₀, which is in radians per second, so Q counts radians too. A tuning fork that makes 440 vibrations a second goes through 2,765 radians in that second.",
    ],
    fix: "Write down which of the two you have. Cycles times 2π gives radians, and Q goes with radians.",
    always: "One full swing is 6.28 radians, and Q counts radians.",
  },
  {
    id: "drag-left-out", habit: "part", name: "Left the drag out",
    thinking: "Drag is easy to overlook. In a single swing you hardly notice it, and the first springs you met didn't have any. So you worked as if there were only the spring and the push.",
    why: [
      "Give a child on a swing the same small push every time, and the swing never goes over the top. At some size, each push only makes up for what the air and the ropes have taken, and that's where it stays.",
      "Or hang a ball on a spring in a jar of syrup. It doesn't swing at its old frequency, and it may not swing at all. The ball and the spring haven't changed, so the difference has to be the drag.",
    ],
    fix: "Always put the drag in as a force of its own. Decide only afterward whether it was small enough to ignore.",
    always: "Spring, push, drag: find all three before you answer.",
  },
  {
    id: "plain-minus", habit: "adding", name: "Combined two rates like plain numbers",
    thinking: "The formula combines the natural frequency with the drag, and the drag slows things down. So you just subtracted one from the other, or added them, as you would with prices. The squares and the root are easy to miss.",
    why: [
      "Take ω₀ = 5 and γ/2 = 3. Plain subtraction gives 2. But these two are sides of a right triangle, with 5 as the long side and 3 as a short one, and that makes the other short side 4. You can check it with a ruler.",
      "Or take a very weak drag, with γ/2 a tenth of ω₀. If you just subtracted, the frequency would drop by 10 percent, and you'd hear that right away. The triangle says it drops by half a percent.",
    ],
    fix: "Square both numbers, subtract, and then take the root.",
    always: "Square, subtract, and only then take the root.",
  },
  {
    id: "whole-gamma", habit: "names", name: "Mixed up γ and γ/2",
    thinking: "There's only one letter for the drag, so it's natural to use it the same way everywhere. But γ is how fast the energy fades, and the motion itself fades only half as fast.",
    why: [
      "Let a swing lose 1 percent of its size, so that 99 percent is left. Then 0.99 × 0.99 is 0.98, which means the energy has lost 2 percent in the same time. The energy always fades twice as fast as the size.",
      "That's why the formulas for the motion have γ/2 in them: in e^(−γ t/2), under the root, and in the test for swinging or creeping. For the energy it's just γ.",
    ],
    fix: "Ask whether it's about the energy or the motion. The energy takes γ, and the motion takes γ/2.",
    always: "Energy fades with γ, the swing with γ/2.",
  },
  {
    id: "quick-one-decides", habit: "part", name: "Went by the quick part",
    thinking: "The larger of the two rates looks stronger, as if the quick part should be the one that brings the block home. So that's the one you used.",
    why: [
      "Two friends walk to a café, one quickly and one slowly. When can they order together? Only when the slow one gets there, and the quick one can't change that.",
      "Now try it with numbers. Say the rates are 1 and 9 per second. After one second the quick part is down to about a hundredth of a percent, while the slow part is still at 37 percent. So almost everything you see is the slow part.",
    ],
    fix: "Take the rate that's closer to zero. A small rate means a long wait, and that's the part you'll be watching.",
    always: "The slow part decides how long you wait.",
  },
  {
    id: "best-of-both", habit: "limits", name: "Wanted it sharp and quick at once",
    thinking: "How finely something is tuned and how quickly it responds look like two separate things. Good equipment is usually good at everything, so there's no sign that one depends on the other.",
    why: [
      "How do you tell 1,000 vibrations a second from 1,001? After a tenth of a second one has made 100 and the other 100.1, and nobody could tell them apart. It takes a whole second until they're one vibration apart. To hear a fine difference, you have to listen for a long time.",
      "The formulas say the same thing. The width of the peak is γ, and the time to settle is about 1/γ, so when one gets smaller the other gets bigger.",
    ],
    fix: "Whenever something gets sharper in frequency, ask how much slower it has become.",
    always: "Sharp means slow, and quick means blunt.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned a rate or a fraction upside down",
    thinking: "You had the right two numbers, but you divided them the wrong way around, or multiplied where you should have divided. That happens easily with rates and times, because each is one divided by the other.",
    why: [
      "Test it by doubling. In a circuit that rings, twice the resistance turns energy into heat twice as fast, so the ringing should be over sooner. With L/R, a larger R gives a shorter time, as it should. With R/L you'd have to wait longer.",
      "The units tell you too. A rate of 200 per second goes with a time of 1/200 of a second, which is 5 milliseconds and not 200.",
    ],
    fix: "Imagine one of the numbers twice as large, and ask whether the answer moves the right way.",
    always: "Per second is a rate, and seconds are a time. Each is one divided by the other.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you need it to get to the answer. It took some work too, so it feels like you're done.",
    why: [
      "Say out loud what your number is, and you'll hear it. Suppose a swing halves every 5 seconds and you're asked about 15 seconds. \"50 percent\" is what's left after one halving, and there are two more to go.",
      "It's the same with formulas. The 16 under a root isn't a frequency yet, because its unit is one over a second squared. Only its root, 4 radians per second, is something you could measure with a watch.",
    ],
    fix: "Give your number a name and a unit. Then read the last sentence of the question again.",
    always: "Say what your number is, with its unit, then read the question once more.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted one part of two",
    thinking: "There are two parts here, and you worked with one of them. The other is easy to miss, because it's hidden at first, or because it looks small next to the one that stands out.",
    why: [
      "Watch a swing and think about its energy. In the middle all of it is motion, and at the ends none of it is. If you counted only the motion, energy would vanish and come back twice in every swing.",
      "It's the same with a block in honey that you let go from rest. A single fading part would already be moving at the first moment. It takes two of them together to make a block that starts from rest.",
    ],
    fix: "Before you calculate, ask what else is there. Then add both parts, each with its sign.",
    always: "Ask whether there's a second part, and what it does at the start.",
  },
  {
    id: "two-motions", habit: "names", name: "Mixed up the two motions",
    thinking: "Two motions are going on at once. One follows the frequency of the push and stays. The other has the natural frequency and fades. We'd call both of them \"the swing\", so it's easy to give one the job of the other, or to take one for the whole thing.",
    why: [
      "Let a friend push you on a swing at a frequency that doesn't suit it. At first it's a jumble. After a while your own swinging has died out and you just go along with the pushes, though not very far. When your friend walks away, the swing goes back to its natural frequency.",
      "At the first moment you're at rest, but the steady motion isn't. Something has to make up the difference, and that's the fading part. It's there from the very beginning.",
    ],
    fix: "Write two lines. Steady: the frequency of the push, for good. Fading: the natural frequency, gone after a few times 2/γ.",
    always: "Steady part plus fading part. Ask which one is meant.",
  },
  {
    id: "no-timing", habit: "direction", name: "Used the peaks and forgot the timing",
    thinking: "The question gives you the strongest push, the highest speed or the largest energy, so that's what you worked with. It's easy to overlook that these peaks last only a moment and don't have to come together.",
    why: [
      "Push a child on a swing as hard as you can while it's coming toward you. You work hard, and the swing gets smaller. A push only helps while the swing is moving along with it.",
      "Power is force times speed at the same instant. If both peak together, the product is never negative, and its average is half the peak. If they're a quarter cycle apart, it's negative as often as positive, and the average is zero.",
    ],
    fix: "Average over a whole cycle. That gives a half for the peaks, times the cosine of the angle between push and speed.",
    always: "Peaks last only a moment, so average over a whole cycle.",
  },
  {
    id: "drag-steadies", habit: "everyday", name: "Thought drag keeps a swing steady",
    thinking: "Drag sounds like a gentle brake that keeps things under control. So it seems to belong in anything that has to work precisely, like a clock or an instrument.",
    why: [
      "Lay a finger on a ringing glass. The sound doesn't get steadier, it just gets quiet. All drag can do is take energy out, and it takes a share in every swing.",
      "A clock counts swings that all have to be alike. Whatever the drag takes, the gears have to put back with a little kick, and every kick disturbs the timing. That's why the best clocks are the ones with the least drag.",
    ],
    fix: "Ask first what the thing is for. To keep swinging, it needs little drag. To come to rest quickly, it needs about the critical amount.",
    always: "Should it ring or should it rest? Then choose the drag.",
  },
];

/** The answer typed, or picked from the wrong answers with their units. */
const asked = (r: Random, unit: string, hint: string, made: Made): Made => {
  // A bare power of ten, such as 10⁻⁴, reads badly as a choice.
  if (r.chance(0.65) || [made.right, ...made.wrong].some((c) => /^10[⁰-⁹⁻¹²³]/.test(num(c.value as number)))) return { ...made, typed: { unit, hint } };
  const word = (value: number) => (value === 1 ? unit.replace(/(minute|hour|day|swing)s$/, "$1") : unit);
  const text = (v: number | string) => (v === 1 && unit === "times as long" ? "Just as long as before" : `${num(v as number)}${unit === "%" ? "%" : unit && ` ${word(v as number)}`}`);
  // Not always the same ones, so that the size of a number does not give it away.
  const some = r.some(made.wrong, r.pick([2, 3]));
  return { ...made, right: { ...made.right, text: text(made.right.value) }, wrong: made.wrong.filter((w) => some.includes(w)).map((w) => ({ ...w, text: text(w.value) })) };
};

/** A number to divide by: a power of ten needs brackets there. */
const below = (x: number) => (num(x).includes("×") ? `(${num(x)})` : num(x));

/** The root of a difference, with the larger number first. */
const minusRoot = (a: number, b: number) => `√(${num(Math.max(a, b))} − ${num(Math.min(a, b))}) = ${num(sqrt(Math.abs(a - b)))}`;
/** "3 " in front of a letter, and nothing for 1. */
const lot = (x: number) => (x === 1 ? "" : `${num(x)} `);
/** "twice", "3 times". */
const fold = (n: number) => (n === 2 ? "twice" : `${num(n)} times`);

/** A thing with its own rhythm `own` (ω₀) and the drag `drag` (γ), followed in small steps for a time. `push` is the force on each kilogram. */
const follow = (start: Partial<Body>, own: number, drag: number, time: number, push: (t: number) => number = () => 0, steps = 200): Body => {
  const dt = time / Math.ceil((time * Math.max(own, drag) * steps) / (2 * PI));
  return moving(start, (b) => [push(b.t) - own * own * b.x - drag * b.vx, 0], (b) => b.t > time - dt / 2, dt);
};
/** How far it would swing out from here if nothing more were lost. */
const reach = (b: Body, own: number) => Math.hypot(b.x, b.vx / own);
/** The rhythm in radians per second, measured with a clock between two passages through the middle. */
const clocked = (own: number, drag: number) => PI / moving({ vx: 1 }, (b) => [-own * own * b.x - drag * b.vx, 0], (b) => b.t > 0.5 / own && b.x <= 0, 0.0005 / own).t;
/** How fast it fades in the end, per second, measured late. */
const lateRate = (own: number, drag: number) => { const b = follow({ x: 1 }, own, drag, (14 * drag) / (own * own), undefined, 400); return -b.vx / b.x; };

/** Things that ring, with energies in joules, and how many vibrations it takes to lose what they hold. */
const RINGERS = [
  ["A child's swing", [40, 60, 80, 90, 120], [10, 12, 15, 20], "swing"],
  ["A church bell", [6, 10, 20, 30], [400, 500, 800, 1000], "vibration"],
  ["A heavy pendulum", [0.5, 1, 2, 5], [100, 200, 500], "swing"],
  ["A footbridge", [200, 300, 500, 800], [16, 20, 25, 40], "swing"],
  ["A vibrating steel beam", [2, 4, 8, 12], [50, 80, 100, 200], "vibration"],
  ["A gong", [3, 5, 8, 15], [150, 200, 250, 300], "vibration"],
] as const;

/** γ/2, the root and ω₀ as sides of a right triangle. */
const TRIPLES = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17], [15, 8, 17], [9, 12, 15], [12, 9, 15], [7, 24, 25], [1.5, 2, 2.5], [2, 1.5, 2.5], [2.5, 6, 6.5], [20, 21, 29], [10, 24, 26]] as const;

/** Pushes off the natural rhythm for which the lower arrow has a whole length: ω₀, ω, γ, across, up, length. */
const OFF = [[5, 4, 3, 9, 12, 15], [5, 7, 1, -24, 7, 25], [7, 8, 1, -15, 8, 17], [7, 5, 2, 24, 10, 26], [8, 10, 1.5, -36, 15, 39], [11, 10, 2, 21, 20, 29], [11, 9, 1, 40, 9, 41], [10, 8, 6, 36, 48, 60], [14, 16, 2, -60, 32, 68], [4, 6, 2.5, -20, 15, 25], [10, 14, 2, -96, 28, 100], [13, 12, 5, 25, 60, 65]] as const;

const energyInAndOut: Idea = {
  id: "energy-in-and-out", name: "Energy in, energy out",
  spot: "The question is about the energy of a vibration, the power that keeps it going, how to time a push, or how large the swing gets in the end.",
  teach: [
    "Follow a child on a swing. At the two ends the energy is all height, and at the bottom it's all speed. In between it's some of each, but the sum stays the same. So the easiest place to catch it is at the bottom, where all you need is ½ m v². The top speed is ω₀ A, which makes the energy ½ m ω₀² A². If you swing twice as far in the same time, you pass the bottom twice as fast, with four times the energy.",
    "Now think of it like money. Your push brings energy in, and it brings in more when the thing moves faster, so the income grows as the size of the swing. The drag takes energy out. A faster thing covers more distance and is also held back harder, so the costs grow as the square.",
    "Try it with small numbers. Say 4 × A comes in every second and 2 × A² goes out. At size 1 that's 4 in and 2 out, so the swing grows. At size 3 it's 12 in and 18 out, so it shrinks. At size 2 it's 8 and 8, and there it stays. That's how every swing finds its size.",
    "The income depends on timing too, because a push only helps while the thing is moving along with it. If push and speed are out of step by an angle θ, the average power is ½ F v cos θ.",
  ],
  see: {
    demo: { plot: "pushpower" },
    guess: "In step, you get all of the power. A quarter cycle out of step, at 90°, you get none. What do you expect at 60°, two thirds of the way there? Would it be a third of the power? Make a guess, and one for 30° too. Then set the slider.",
    saw: "At 30° you still have 87 percent, at 60° half, and at 90° nothing. The loss is slow at first and then quick, because a cosine is flat at its top. Look at the power curve at 60°. Part of it dips below zero, and that's where the swing is pushing back at you.",
  },
  plan: [
    "Ask what you're looking for: the energy that's stored, in joules, or energy per second, in watts.",
    "For the stored energy, use ½ m ω₀² A², with A in meters.",
    "The loss each second is γ times that energy. In a steady swing, the push has to bring in just as much.",
    "For the final size, set what comes in equal to what goes out. If the push is in step with the speed, that gives A = F/(m γ ω₀).",
    "If push and speed are out of step, multiply ½ F v by cos θ.",
  ],
  say: {
    ask: "You push a swing with the same small force every time. Why doesn't it go higher and higher?",
    points: ["Each push brings in some energy", "The drag takes energy out, and takes more when the swing is larger", "What the drag takes grows faster than what the push brings in", "At some size the two are equal, and there it stays"],
    model: "Every push puts energy in, and at first the drag takes out less than that, so the swing grows. But a larger swing is faster, and the drag takes much more from a fast swing than from a slow one. What it takes grows as the square of the size, while what I bring in only grows as the size itself. So at some size the two are equal, and from then on my pushes just replace what's lost.",
  },
  step: "Where your work goes",
  before: { lesson: "harmonic-oscillator", what: "how energy moves back and forth between the motion and the spring" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [thing, masses, rhythms, sizes] = r.pick([
          ["A block on a spring", [0.5, 1, 2, 4], [5, 8, 10, 20], [0.05, 0.1, 0.2]], ["A child on a swing", [20, 25, 30, 40], [2], [0.5, 1, 1.5]],
          ["A washing machine on soft feet", [40, 50, 60, 80], [10, 15, 20], [0.01, 0.02]], ["A lamp that hangs on a long cable", [2, 3, 5, 8], [1, 2, 3], [0.1, 0.2, 0.5]],
        ] as const);
        const m = r.pick(masses), w = r.pick(rhythms), A = r.pick(sizes), E = 0.5 * m * w * w * A * A, cm = A * 100;
        return asked(r, "J", "In the middle all the energy is motion, ½ m v², and the speed there is ω₀ A. Put A in meters.", {
          question: `${thing} has a mass of ${m} kg and swings at its natural frequency, ω₀ = ${many(w, "radian")} per second. It goes ${num(cm)} cm to each side. How much energy is in this swing?`,
          right: { value: E, why: `The top speed is ω₀ A = ${w} × ${A} = ${num(w * A)} m/s, and ½ × ${m} × ${num(w * A)}² = ${num(E)} J.` },
          wrong: [
            { value: 2 * E, why: "You added the largest energy of motion and the largest stored energy. But they never come together: when one is at its peak, the other is zero.", mistake: "no-timing", work: [`${m} × ${w}² × ${A}² = ${num(2 * E)} J`] },
            { value: E / A, why: `You used the ${A} m as it is, but the energy goes as its square.`, mistake: "size-for-energy", work: [`½ × ${m} × ${w}² × ${A} = ${num(E / A)} J`] },
            { value: E / 2, why: "That's only the average energy of motion. On average there's just as much stored energy on top of that.", mistake: "one-part-only", work: [`¼ × ${m} × ${w}² × ${A}² = ${num(E / 2)} J`] },
          ],
          solution: [`Look at the moment when it passes the middle. Nothing is stored there, so all the energy is ½ m v².`, `The top speed of a swing is ω₀ A = ${w} × ${A} = ${num(w * A)} m/s.`, `So the energy is ½ × ${m} × ${num(w * A)}² = ${num(E)} J.`],
          sense: `It would get the same energy by falling ${num((E / (m * G_EARTH)) * 100, 2)} cm.`,
          proof: () => { const b = moving({ x: A }, (q) => [-w * w * q.x, 0], (q) => q.x <= 0, 0.0002 / w); return 0.5 * m * b.vx ** 2; },
        });
      }
      if (kind === 1) {
        const [thing, energies, drags] = r.pick([["A steel beam", [5, 8, 10, 20], [0.4, 0.5, 2, 5]], ["A child's swing", [50, 60, 80, 100, 120], [0.05, 0.1, 0.2]], ["A footbridge", [200, 300, 500, 800], [0.1, 0.2, 0.3]], ["A block on a spring", [0.2, 0.5, 0.8, 2, 4], [0.1, 0.5, 4, 5]]] as const);
        const E = r.pick(energies), drag = r.pick(drags), P = drag * E;
        return asked(r, "W", "The drag takes energy out at the rate of γ times what's there.", {
          question: `${thing} ${thing === "A steel beam" || thing === "A footbridge" ? "vibrates" : "swings"} with ${many(E, "joule")} of energy, and its drag is γ = ${drag} per second. How much power, on average, keeps it going at this size?`,
          right: { value: P, why: `The drag takes ${drag} × ${E} = ${num(P)} J every second, and the push has to bring in just as much.` },
          wrong: [
            { value: E / drag, why: "You divided by γ. But more drag has to cost more power, not less.", mistake: "upside-down", work: [`${E} / ${drag} = ${num(E / drag)}`] },
            { value: P / 2, why: "You used γ/2. That's how fast the size fades. The energy goes at the full rate γ.", mistake: "whole-gamma", work: [`${num(drag / 2)} × ${E} = ${num(P / 2)} W`] },
            { value: E, why: `The ${E} J is what's stored. The question asks how much you have to put in each second.`, mistake: "stopped-early" },
          ],
          solution: ["The drag takes energy out at the rate of γ times what's there.", `Here that's ${drag} × ${E} = ${num(P)} J every second.${drag > 1 ? " That's more than it ever holds, so the push has to fill it up again and again." : ""}`, `To stay the same size, it has to get exactly that much back: ${num(P)} W.`],
          sense: P < 10 ? "That's less than a small lamp uses." : P < 60 ? "That's about what a lamp uses." : "For comparison, someone riding a bicycle puts out 100 to 200 W.",
          // Follow a real vibration for one swing and see what is missing.
          proof: () => { const own = 2000 * drag, b = follow({ x: 1 }, own, drag, (2 * PI) / own, undefined, 2000); return (E * (1 - reach(b, own) ** 2)) / ((2 * PI) / own); },
        });
      }
      const [thing, starts, powers] = r.pick([["a model bridge", [1, 2, 3], [0.1, 0.2, 0.5]], ["a hanging lamp", [5, 10, 20], [0.01, 0.02, 0.05]], ["a heavy pendulum", [5, 10, 20], [0.002, 0.005, 0.01]], ["a block on a spring", [2, 3, 4, 5], [0.02, 0.05, 0.1]], ["a long steel beam", [1, 2, 3], [1, 2, 3, 5]], ["a child's swing", [20, 25, 30], [0.2, 0.3, 0.5]]] as const), small = r.pick(starts), k = r.pick([2, 3, 4, 5]), P = r.pick(powers);
      return asked(r, "W", "The energy the drag takes goes as the square of the size.", {
        question: `It takes ${num(P)} W on average to keep ${thing} swinging ${small} cm to each side. How much does it take for ${small * k} cm, at the same frequency?`,
        right: { value: P * k * k, why: `The swing is ${k} times as large, so the loss is ${k} × ${k} = ${k * k} times as large: ${num(P * k * k)} W.` },
        wrong: [
          { value: P * k, why: `You multiplied by ${k}. But the swing is ${k} times as fast, and it's also held back ${k} times as hard.`, mistake: "size-for-energy", work: [`${num(P)} × ${k} = ${num(P * k)} W`] },
          { value: P, why: "The same frequency doesn't mean the same power. A larger swing loses more in every cycle.", mistake: "drag-left-out" },
          { value: 2 * P * k, why: `${k} squared is ${k} × ${k}, not 2 × ${k}.`, mistake: "size-for-energy", work: [`${num(P)} × 2 × ${k} = ${num(2 * P * k)} W`] },
        ],
        solution: [`The swing is ${small * k} / ${small} = ${k} times as large.`, `The loss goes as the square of the size, so it's ${k}² = ${k * k} times as large.`, `${num(P)} × ${k * k} = ${num(P * k * k)} W.`],
        sense: "That's why it's easy to make a bridge tremble, and hard to make it swing wildly.",
        proof: () => (P * area((t) => (small * k * cos(t)) ** 2, 0, 2 * PI)) / area((t) => (small * cos(t)) ** 2, 0, 2 * PI),
      });
    }
    if (level === 2) {
      if (r.chance(0.6)) {
        const swing = r.chance(0.3), m = swing ? r.pick([20, 25, 30, 40]) : r.pick([0.5, 1, 2, 4]), w = swing ? 2 : r.pick([5, 8, 10, 20]), drag = swing ? r.pick([0.05, 0.1, 0.2]) : r.pick([0.2, 0.4, 0.5, 1]);
        const A = swing ? r.pick([0.5, 0.8, 1, 1.2, 1.5]) : r.pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3]), F = m * drag * w * A;
        if (Math.abs(F * 100 - Math.round(F * 100)) > 1e-9 || F < 0.1) return null;
        const who = r.pick(PEOPLE), cm = A * 100;
        return asked(r, "cm", "In the end the drag, m γ v, takes just what the push F brings in. When the push is in step with the speed, F = m γ v at every moment.", {
          question: swing
            ? `A child on a swing has a mass of ${m} kg. The swing's natural frequency is ω₀ = 2 radians per second, and its drag is γ = ${drag} per second. ${who} pushes back and forth at this frequency, in step with the speed, with ${num(F)} N at the peak. How far to each side does the swing go in the end?`
            : `A ${m} kg block on a spring has a natural frequency of ω₀ = ${w} radians per second and a drag of γ = ${drag} per second. ${who} pushes it at exactly this frequency, with ${num(F)} N at the peak. How far to each side does it go in the end?`,
          right: { value: cm, why: `A = F/(m γ ω₀) = ${num(F)} / (${m} × ${drag} × ${w}) = ${num(A)} m, or ${num(cm)} cm.` },
          wrong: [
            { value: (100 * F) / (m * w * w), why: "That's the size for a very slow push, which only leans on the spring. At resonance, the swing builds up until the drag stops it from growing.", mistake: "drag-left-out", work: [`${num(F)} / (${m} × ${w}²) = ${num(F / (m * w * w))} m`] },
            { value: 2 * cm, why: "You used γ/2. But when we balance the forces, the drag is m γ v, with the whole γ.", mistake: "whole-gamma", work: [`${num(F)} / (${m} × ${num(drag / 2)} × ${w}) = ${num(2 * A)} m`] },
            { value: 100 * A * w, why: `${num(A * w)} m/s is the top speed. Divide it by ω₀ to get the size of the swing.`, mistake: "stopped-early", work: [`${num(F)} / (${m} × ${drag}) = ${num(A * w)}`] },
            { value: cm / 2, why: "You halved the push to get its average. But averaging also halves what the drag takes, so the half cancels.", mistake: "one-part-only", work: [`½ × ${num(F)} / (${m} × ${drag} × ${w}) = ${num(A / 2)} m`] },
          ],
          solution: [
            "The swing grows until the drag takes as much as the push brings in.",
            "On average ½ F v comes in, where v is the top speed, and ½ m γ v² goes out. The two are equal when F = m γ v.",
            `So v = ${num(F)} / (${m} × ${drag}) = ${num(A * w)} m/s.`,
            `The top speed is ω₀ A, so A = ${num(A * w)} / ${w} = ${num(A)} m = ${num(cm)} cm.`,
          ],
          sense: `Held steady, the same force would move it only ${num((100 * F) / (m * w * w), 2)} cm. Pushing at resonance makes it ${num(w / drag)} times as much, and that's Q.`,
          // Push it from rest and wait long enough.
          proof: () => { const b = follow({}, w, drag, 14 / drag, (t) => (F / m) * cos(w * t), 80); return 100 * reach(b, w); },
        });
      }
      const F = r.pick([2, 4, 5, 8, 10, 20, 50]), v = r.pick([0.2, 0.4, 0.5, 0.8, 1, 1.5, 2]), a = r.pick([30, 45, 60, 70, 80]), full = (F * v) / 2, P = full * cos((a * PI) / 180);
      const thing = r.pick(["A motor shakes a table", "A hand pushes a swing back and forth", "A loudspeaker's magnet drives its cone", "A machine rocks the floor under it"]);
      return asked(r, "W", "If two peaks come together, the average product is half the peak. How much of that is left when they're out of step?", {
        question: `${thing}. The push peaks at ${F} N and the speed at ${v} m/s, but the speed runs ${a}° behind the push. A full cycle is 360°. How much power goes in on average?`,
        right: { value: P, why: `In step it would be ½ × ${F} × ${v} = ${num(full)} W. At ${a}° out of step, you keep only cos ${a}° = ${num(cos((a * PI) / 180))} of that, which is ${num(P)} W.` },
        wrong: [
          { value: full, why: "That would be right if push and speed peaked together. Here, part of the time the push works against the motion.", mistake: "no-timing", work: [`½ × ${F} × ${v} = ${num(full)} W`] },
          { value: 2 * P, why: "You used the peaks as if they lasted. Over a whole cycle the average is half as much.", mistake: "no-timing", work: [`${F} × ${v} × ${num(cos((a * PI) / 180))} = ${num(2 * P)} W`] },
          { value: full * sin((a * PI) / 180), why: "The sine gives you the part of the speed that's a quarter cycle out of step, and that's exactly the part that brings nothing in.", mistake: "one-part-only", work: [`${num(full)} × sin ${a}° = ${num(full * sin((a * PI) / 180))} W`] },
        ],
        solution: [`Power is force times speed at each moment. In step, the average is half the product of the peaks: ½ × ${F} × ${v} = ${num(full)} W.`, `Only the part of the speed that's in step with the push counts. At ${a}° that share is cos ${a}° = ${num(cos((a * PI) / 180))}.`, `${num(full)} × ${num(cos((a * PI) / 180))} = ${num(P)} W.`],
        sense: a >= 70 ? "It's nearly a quarter cycle out of step, so the swing gives back nearly everything you put in." : "It's less than in step, but it isn't zero, because the push still helps more than it hinders.",
        proof: () => area((t) => F * cos(t) * v * cos(t - (a * PI) / 180), 0, 2 * PI) / (2 * PI),
      });
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const m = r.pick([20, 25, 30, 40]), drag = r.pick([0.05, 0.1, 0.2]), end = r.pick([1, 1.2, 1.5, 1.6, 2]), share = r.pick([0.25, 0.3, 0.5, 0.6, 0.75]), A = round(end * share, 3), w = 2, F = m * drag * w * end, inn = 0.5 * F * w * A, out = 0.5 * m * drag * w * w * A * A, net = inn - out, who = r.pick(PEOPLE);
      return asked(r, "W", "Two things happen at once. How much does the push bring in each second, and how much does the drag take out at this size?", {
        question: `${who} pushes a child on a swing back and forth, always in step with the speed, with ${num(F)} N at the peak. The child's mass is ${m} kg, the natural frequency is ω₀ = 2 radians per second and the drag is γ = ${drag} per second. Right now the swing goes ${num(A)} m to each side. How fast is its energy growing, on average?`,
        right: { value: net, why: `The push brings in ½ × ${num(F)} × ${num(w * A)} = ${num(inn)} W, and the drag takes out ${num(out)} W. That leaves ${num(net)} W.` },
        wrong: [
          { value: inn, why: "That's what the push brings in. But the drag is already taking part of it.", mistake: "drag-left-out", work: [`½ × ${num(F)} × 2 × ${num(A)} = ${num(inn)} W`] },
          { value: out, why: "That's what the drag takes. The push brings in more than this, and the difference is what makes the swing grow.", mistake: "one-part-only", work: [`½ × ${m} × ${drag} × 2² × ${num(A)}² = ${num(out)} W`] },
          { value: 0.5 * F * w * end, why: `You used the final size, ${num(end)} m, but the swing hasn't gotten there yet.`, mistake: "two-motions", work: [`${num(F)} / (${m} × ${drag} × 2) = ${num(end)} m`, `½ × ${num(F)} × 2 × ${num(end)} = ${num(0.5 * F * w * end)} W`] },
        ],
        solution: [`The top speed right now is ω₀ A = 2 × ${num(A)} = ${num(w * A)} m/s.`, `The push is in step, so it brings in ½ F v = ½ × ${num(F)} × ${num(w * A)} = ${num(inn)} W.`, `The drag takes ½ m γ v² = ½ × ${m} × ${drag} × ${num(w * A)}² = ${num(out)} W.`, `The rest goes into the swing: ${num(inn)} − ${num(out)} = ${num(net)} W.`],
        sense: `So it's still growing. At ${num(end)} m to each side the two will be equal, and that's where it stays.`,
        proof: () => area((t) => F * cos(w * t) * w * A * cos(w * t) - m * drag * (w * A * cos(w * t)) ** 2, 0, PI) / PI,
      });
    }
    if (kind === 1) {
      const [w0, w, drag, across, up, long] = r.pick(OFF), m = r.pick([0.5, 1, 2, 4]), A = r.pick([0.05, 0.1, 0.2]), F = m * A * long, P = 0.5 * m * drag * w * w * A * A;
      if (F > 60 || P < 0.02) return null;
      return asked(r, "W", "First find the size of the swing with the formula from the last lesson. Then the drag takes ½ m γ ω² A².", {
        question: `A ${m} kg block has a natural frequency of ω₀ = ${w0} and a drag of γ = ${drag}, both per second. A machine pushes it at ω = ${w} radians per second, with ${num(F)} N at the peak. Once the motion is steady, how much power does the machine supply on average?`,
        right: { value: P, why: `The swing is A = ${num(A * long)} / ${long} = ${A} m, and the drag takes ½ × ${m} × ${drag} × ${w}² × ${A}² = ${num(P)} W. That's what the machine has to supply.` },
        wrong: [
          { value: 0.5 * F * w * A, why: "You multiplied push and speed as if they were in step. Away from resonance they aren't, and the block gives much of the energy back.", mistake: "no-timing", work: [`½ × ${num(F)} × ${w} × ${A} = ${num(0.5 * F * w * A)} W`] },
          { value: 0.5 * m * drag * w0 * w0 * A * A, why: `You used the natural frequency, ${w0}. But in the steady motion the block follows the push, at ${w}.`, mistake: "two-motions", work: [`½ × ${m} × ${drag} × ${w0}² × ${A}² = ${num(0.5 * m * drag * w0 * w0 * A * A)} W`] },
          { value: (F * F) / (2 * m * drag), why: "That's the power for a push at the natural frequency. This push has a different frequency, so the swing is smaller and out of step.", mistake: "two-motions", work: [`Pushed at resonance: ${num(F)}² / (2 × ${m} × ${drag}) = ${num((F * F) / (2 * m * drag))} W`] },
        ],
        solution: [
          `The size of the swing is F/m divided by the length of an arrow that goes ω₀² − ω² across and γ ω up.`,
          `Across we get ${w0}² − ${w}² = ${num(across)}, and up ${drag} × ${w} = ${up}. The length is √(${Math.abs(across)}² + ${up}²) = ${long}.`,
          `A = (${num(F)} / ${m}) / ${long} = ${num(A)} m, and the top speed is ω A = ${num(w * A)} m/s.`,
          `In a steady motion all the power goes to the drag: ½ m γ v² = ½ × ${m} × ${drag} × ${num(w * A)}² = ${num(P)} W.`,
        ],
        sense: `If push and speed were in step, it would be ${num(0.5 * F * w * A)} W. Because of the bad timing, only ${num((100 * P) / (0.5 * F * w * A), 2)} percent of that is left.`,
        // Start it from rest, wait, and add up push times speed over many cycles.
        proof: () => {
          const cycle = (2 * PI) / w, wait = Math.ceil(16 / drag / cycle) * cycle;
          let sum = 0;
          const b = follow({}, w0, drag, wait, (t) => (F / m) * cos(w * t), 300), dt = cycle / 600;
          let { x, vx: v } = b;
          for (let i = 0; i < 600; i++) { const t = (i + 0.5) * dt; v += ((F / m) * cos(w * (t - dt / 2)) - w0 * w0 * x - drag * v) * (dt / 2); x += v * dt; sum += F * cos(w * t) * v * dt; v += ((F / m) * cos(w * (t + dt / 2)) - w0 * w0 * x - drag * v) * (dt / 2); }
          return sum / cycle;
        },
      });
    }
    const m = r.pick([0.5, 1, 2, 5]), w = r.pick([5, 10, 20]), drag = r.pick([0.1, 0.2, 0.5, 1]), A = r.pick([0.04, 0.05, 0.1, 0.12, 0.15, 0.2]), P = 0.5 * m * drag * w * w * A * A, thing = r.pick(["A small motor", "An electromagnet", "A vibrating arm", "A little piston"]);
    if (P < 0.05 || P > 40 || Math.abs(P * 1000 - Math.round(P * 1000)) > 1e-9) return null;
    return asked(r, "cm", "In a steady swing, the power coming in equals ½ m γ ω₀² A². Solve that for A.", {
      question: `${thing} keeps a ${m} kg block swinging at its natural frequency of ω₀ = ${w} radians per second and supplies ${num(P)} W on average. The drag is γ = ${drag} per second. How far does the block go to each side?`,
      right: { value: 100 * A, why: `The stored energy is P/γ = ${num(P / drag)} J, and ½ × ${m} × ${w}² × A² = ${num(P / drag)} gives A = ${num(A)} m.` },
      wrong: [
        { value: 100 * A * A, why: "That's A², the square of the size. You still have to take the root.", mistake: "stopped-early", work: [`A² = ${num(A * A)}`] },
        { value: 100 * A * sqrt(2), why: "You used γ/2 for the energy. That's the rate for the size. The energy goes with the whole γ.", mistake: "whole-gamma", work: [`${num(P)} / ${num(drag / 2)} = ${num((2 * P) / drag)} J`, `A = ${num(A * sqrt(2))} m`] },
        { value: (100 * A) / sqrt(2), why: "You left out the ½. That counts the largest energy of motion and the largest stored energy together, but they never come at the same moment.", mistake: "no-timing", work: [`${m} × ${w}² × A² = ${num(P / drag)}`, `A = ${num(A / sqrt(2))} m`] },
      ],
      solution: [`The motion is steady, so the drag takes just what comes in: γ times the energy is ${num(P)} W.`, `So the energy in the swing is ${num(P)} / ${drag} = ${num(P / drag)} J.`, `That's ½ m ω₀² A², so A² = 2 × ${num(P / drag)} / (${m} × ${w}²) = ${num(A * A)}.`, `Take the root, and A = ${num(A)} m, or ${num(100 * A)} cm.`],
      sense: `The top speed is ${w} × ${num(A)} = ${num(w * A)} m/s. ${w * A < 1.5 ? "That's walking speed or less." : "That's between a fast walk and an easy run."}`,
      proof: () => 100 * solve((q) => (m * drag * area((t) => (w * q * sin(w * t)) ** 2, 0, (2 * PI) / w)) / ((2 * PI) / w) - P, 0.001, 2),
    });
  },
};

const quality: Idea = {
  id: "quality", name: "Q compares what's stored with what's lost",
  spot: "You're asked for Q, or given it, together with energies, losses in each swing, or how long something rings.",
  teach: [
    "One child has 100 candies and eats 5 a day. Another has 1,000 and eats 100 a day. Whose candy lasts longer? Neither the pile nor the appetite tells you by itself. But divide, and you see it: 20 days against 10. The Q of something that rings is the same kind of number. It compares what's stored with what's lost in each swing.",
    "Then there's the 2π. We measure how far along a swing is in radians, and one full swing is 2π of them, about 6.28. If you divide the stored energy by the energy lost in one swing, you're counting swings. Q divides by what's lost in one radian instead. That's 6.28 times less, so Q comes out 6.28 times larger.",
    "One thing is different from the candy. The loss shrinks along with what's left, so it never runs out. After Q radians, which is Q/6.28 full swings, the energy isn't zero but down to 37 percent.",
    "How hard you strike makes no difference. A blow with twice the energy also doubles the loss, so the ratio stays the same. A child's swing has a Q of about 50 to 100, a good bell a few thousand, and the quartz in a watch tens of thousands.",
  ],
  see: {
    demo: { module: "oscillator", params: { springConstant: 25, mass: 1, damping: 0.5, displacement: 0.6 }, sliders: ["damping"] },
    guess: "This block has ω₀ = 5 and γ = 0.5 per second, so its Q is 10. How many full swings does it make before the energy is down to about a third, and the size to about 60 percent? Ten, or fewer? Watch the turning points.",
    saw: "Fewer than two. Q counts radians, and 10 radians are 10/6.28 = 1.6 full swings. They take 1/γ = 2 seconds. By then the block's farthest point from the middle has dropped from 0.6 m to about 0.36 m.",
  },
  plan: [
    "Find what share of the energy is lost in one full swing: lost divided by stored.",
    "Turn that upside down. Now you have how many swings the energy would last at this rate.",
    "Multiply by 2π to count radians, and that's Q.",
    "For a time: the energy falls to 37 percent in Q radians, which is Q/(2π) swings.",
  ],
  say: {
    ask: "A friend hits a bell harder and says it has a higher Q now, because it rings louder. What do you answer?",
    points: ["Q compares the energy stored with the energy lost in each vibration", "A harder blow stores more energy", "The loss in each vibration grows by the same factor", "So Q stays the same, and it's only louder"],
    model: "Q tells you what share of its energy the bell loses in each vibration, not how much energy it has. If you hit it harder, there's more energy in it, but it also loses more in each vibration, by the same factor. The share is the same, so Q is the same. It starts louder and fades at the same rate. To change Q you'd have to change the bell itself, or touch it.",
  },
  step: "Q, told as energy",
  before: { lesson: "resonance", what: "what Q says about the height and width of a resonance" },
  make: (r, level): Made | null => {
    /** How many full swings the energy needs to fall to `left`, if the share `lost` goes in each, taken in 2,000 little sips. */
    const swings = (lost: number, left = 1 / Math.E) => { let energy = 1, n = 0; while (energy > left) { energy -= energy / 2000; n += 1 / 2000 / lost; } return n; };
    if (level === 1) {
      const [thing, energies, counts, turn] = r.pick(RINGERS), E = r.pick(energies), N = r.pick(counts), loss = E / N, Q = 2 * PI * N, kind = r.int(0, 3);
      if (Math.abs(loss * 1e5 - Math.round(loss * 1e5)) > 1e-7) return null;
      if (kind <= 1) return asked(r, "", "Q is 2π times the energy stored, divided by the energy lost in one cycle.", {
        question: `${thing} has ${many(E, "joule")} of energy and loses ${num(loss)} J in each full ${turn}. What is its Q?`,
        right: { value: Q, why: `${num(E)} / ${num(loss)} = ${num(N)} counts ${turn}s, and each one is 2π radians: 6.283 × ${num(N)} = ${num(Q)}.` },
        wrong: [
          { value: N, why: `${num(N)} is how many ${turn}s the energy would last. Q counts radians, and there are 6.28 of them in each ${turn}.`, mistake: "cycles-for-radians", work: [`${num(E)} / ${num(loss)} = ${num(N)}`] },
          { value: N / (2 * PI), why: "You divided by 2π. But there are more radians than cycles, so Q has to be the larger number.", mistake: "cycles-for-radians", work: [`${num(E)} / ${num(loss)} / 6.283 = ${num(N / (2 * PI))}`] },
          { value: (2 * PI) / N, why: "You divided the loss by what's stored. Then something that hardly loses anything would have a tiny Q.", mistake: "upside-down", work: [`6.283 × ${num(loss)} / ${num(E)} = ${num((2 * PI) / N)}`] },
        ],
        solution: [`Compare what's stored with what's lost in one ${turn}: ${num(E)} / ${num(loss)} = ${num(N)}.`, `So at this rate the energy would last ${num(N)} ${turn}s, and one ${turn} is 2π radians.`, `Q = 6.283 × ${num(N)} = ${num(Q)}.`],
        sense: Q < 200 ? "You can often watch something with a Q like this fade within a minute or two." : Q < 2000 ? "It rings well, but a tuning fork or a clock can do better." : "That's a very high Q, so it rings on and on.",
        proof: () => swings(loss / E) * 2 * PI,
      });
      if (kind === 2) return asked(r, "J", "Solve Q = 2π × stored / lost for the energy lost.", {
        question: `${thing} has a Q of ${num(Q)} and holds ${many(E, "joule")} of energy. How much energy does it lose in one full ${turn}?`,
        right: { value: loss, why: `Lost in one ${turn} = 2π × ${num(E)} / ${num(Q)} = ${num(loss)} J.` },
        wrong: [
          { value: E / Q, why: `That's what it loses in one radian. A full ${turn} has 6.28 of them.`, mistake: "cycles-for-radians", work: [`${num(E)} / ${num(Q)} = ${num(E / Q)} J`] },
          { value: E / Q / (2 * PI), why: "You divided by 2π. But a whole cycle loses more than one radian does, not less.", mistake: "cycles-for-radians", work: [`${num(E)} / ${num(Q)} / 6.283 = ${num(E / Q / (2 * PI))} J`] },
          { value: Q / (2 * PI * E), why: "Your fraction is upside down. With a high Q, little is lost, not much.", mistake: "upside-down", work: [`${num(Q)} / (6.283 × ${num(E)}) = ${num(Q / (2 * PI * E))} J`] },
        ],
        solution: [`Q = 2π × stored / lost, so lost = 2π × stored / Q.`, `6.283 × ${num(E)} / ${num(Q)} = ${num(loss)} J.`],
        sense: `That's ${num(100 / N)} percent of the ${num(E)} J. ${N < 50 ? "You'd see the swings get smaller from one minute to the next." : "So it keeps going for hundreds of vibrations."}`,
        proof: () => E * solve((lost) => swings(lost) * 2 * PI - Q, 1e-6, 1),
      });
      const [a, b] = r.some([["The big bell", 20], ["The small bell", 2], ["The gong", 10], ["The steel bar", 5], ["The glass", 1]] as const, 2), Na = r.pick([100, 200, 250]), Nb = Na * r.pick([2, 4, 5]), [first, second] = r.chance(0.5) ? [Na, Nb] : [Nb, Na];
      const la = a[1] / first, lb = b[1] / second, long = first > second ? a : b, short = first > second ? b : a, less = la < lb ? a : b, more = a[1] > b[1] ? a : b;
      return {
        question: `${a[0]} holds ${many(a[1], "joule")} of energy and loses ${num(la)} J in each vibration. ${b[0]} holds ${many(b[1], "joule")} and loses ${num(lb)} J. Which one makes more vibrations before its energy is down to a third?`,
        right: { text: long[0], value: long[0], why: `It loses the smaller share, 1 part in ${num(Math.max(first, second))} against 1 part in ${num(Math.min(first, second))}, so its Q is higher.` },
        wrong: [
          { text: short[0], value: short[0], why: less === short ? "It loses fewer joules, but it also holds a lot less energy. Compare the shares." : more === short ? "It holds more energy, but it also loses a larger share of it each time." : `It loses the larger share, 1 part in ${num(Math.min(first, second))}, in every vibration.`, mistake: less === short || more !== short ? "one-part-only" : "catches-the-eye" },
          { text: "Both last equally long", value: "Both last equally long", why: "They would if both lost the same share. Divide, and you'll see that they don't.", mistake: "one-part-only" },
        ],
        solution: [`${a[0]}: ${a[1]} / ${below(la)} = ${num(first)}, so it loses 1 part in ${num(first)} each time.`, `${b[0]}: ${b[1]} / ${below(lb)} = ${num(second)}, so it loses 1 part in ${num(second)}.`, "The one that loses the smaller share makes more vibrations, and that's what a high Q means."],
        sense: "Neither the energy nor the loss decides this alone. You need both.",
        proof: () => { const count = (E: number, l: number) => { const share = l / E; let left = E, n = 0; while (left > E / 3) { left -= left * share; n++; } return n; }; return count(a[1], la) > count(b[1], lb) ? a[0] : b[0]; },
      };
    }
    if (level === 2) {
      const kind = r.int(0, 3);
      if (kind === 0) {
        const [thing, losses] = r.pick([["A pendulum", [0.4, 0.5, 0.8, 1, 1.5, 2, 2.5]], ["A tuning fork", [0.1, 0.2, 0.25]], ["A steel bar", [0.2, 0.4, 0.5, 0.8]], ["A bell", [0.1, 0.2, 0.4]], ["A wine glass", [0.4, 0.5, 0.8, 1]], ["A suspension bridge", [3, 4, 5]], ["A piano string", [0.4, 0.5, 0.8, 1]]] as const), p = r.pick(losses), Q = (200 * PI) / p;
        return asked(r, "", "Put it as a fraction. What part of the stored energy is lost in one cycle?", {
          question: `${thing} loses ${p} percent of its energy in each full vibration. What is its Q?`,
          right: { value: Q, why: `Stored divided by lost is 100 / ${p} = ${num(100 / p)}, and 6.283 × ${num(100 / p)} = ${num(Q)}.` },
          wrong: [
            { value: 100 / p, why: "That counts vibrations. Q counts radians, and there are 6.28 in each vibration.", mistake: "cycles-for-radians", work: [`100 / ${p} = ${num(100 / p)}`] },
            { value: (100 * PI) / p, why: "You took this as the loss in size and doubled it for the energy. But the question already gives the loss of energy.", mistake: "size-for-energy", work: [`Energy lost: 2 × ${p} = ${num(2 * p)} percent`, `6.283 × 100 / ${num(2 * p)} = ${num((100 * PI) / p)}`] },
            { value: 2 * PI * p, why: "You multiplied by the loss. Then something that rings badly would have a high Q.", mistake: "upside-down", work: [`6.283 × ${p} = ${num(2 * PI * p)}`] },
          ],
          solution: [`Say there's 100 J. Then ${many(p, "joule")} ${p === 1 ? "is" : "are"} lost in one vibration.`, `Stored divided by lost is 100 / ${p} = ${num(100 / p)}.`, `Q is 2π times that: 6.283 × ${num(100 / p)} = ${num(Q)}.`],
          sense: "It doesn't matter how much energy there really is, because Q is a ratio.",
          proof: () => swings(p / 100) * 2 * PI,
        });
      }
      const [thing, freqs, times, qs] = r.pick([["A tuning fork", [256, 440, 512], [2, 3, 4, 5], [2000, 5000, 10000]], ["A bell", [200, 300, 400, 500], [1, 2, 3, 4], [1000, 2000, 5000]], ["A wine glass", [500, 600, 800, 1000], [0.2, 0.3, 0.5, 0.8], [500, 1000, 2000]], ["A guitar string", [82, 110, 147, 196, 330], [0.5, 1, 1.5, 2], [500, 800, 1000]], ["A hanging bridge", [0.5, 0.8, 1, 2], [15, 20, 30, 40], [50, 80, 100, 200]], ["A metal bar", [250, 350, 700], [1, 2, 3], [1000, 2000, 5000]]] as const);
      const f = r.pick(freqs), t = r.pick(times), n = f * t, Q = 2 * PI * n;
      if (kind === 1 || kind === 2) return asked(r, "", "How many vibrations does it make in that time, and how many radians is that?", {
        question: `${thing} makes ${many(f, "vibration")} a second. After one blow, its energy is down to 37 percent in ${many(t, "second")}. What is its Q?`,
        right: { value: Q, why: `In that time it makes ${num(f)} × ${num(t)} = ${num(n)} vibrations. That's 6.283 × ${num(n)} = ${num(Q)} radians, and that's Q.` },
        wrong: [
          { value: n, why: "That's the number of vibrations. Q is the number of radians until the energy is down to 37 percent.", mistake: "cycles-for-radians", work: [`${num(f)} × ${num(t)} = ${num(n)}`] },
          { value: PI * n, why: "You used γ/2, the rate at which the size fades. The question is about the energy, and that fades at the full rate γ.", mistake: "whole-gamma", work: [`γ/2 = 1/${num(t)} per second, so γ = ${num(2 / t)}`, `Q = 6.283 × ${num(f)} / ${num(2 / t)} = ${num(PI * n)}`] },
          { value: (2 * PI * f) / t, why: "You divided by the time. But something that rings longer has to have a higher Q.", mistake: "upside-down", work: [`6.283 × ${num(f)} / ${num(t)} = ${num((2 * PI * f) / t)}`] },
        ],
        solution: [`The energy falls to 37 percent, which is 1/e, in the time 1/γ. In that time the vibration goes through Q radians.`, `It makes ${num(f)} × ${num(t)} = ${num(n)} vibrations in ${many(t, "second")}.`, `Each one is 2π radians, so Q = 6.283 × ${num(n)} = ${num(Q)}.`],
        sense: `Check it the other way: γ = 1/${num(t)} per second and ω₀ = ${num(2 * PI * f)} per second, and ω₀/γ is ${num(Q)} again.`,
        proof: () => (2 * PI) / solve((lost) => swings(lost) / f - t, 1e-6, 1),
      });
      const Qs = r.pick(qs), time = Qs / (2 * PI * f);
      if (time < 0.05 || time > 60) return null;
      return asked(r, "s", "It goes through Q radians before the energy is down to 37 percent. How many vibrations is that?", {
        question: `${thing} has a Q of ${num(Qs)} and makes ${many(f, "vibration")} a second. After a blow, how long does it take until 37 percent of the energy is left?`,
        right: { value: time, why: `${num(Qs)} radians is ${num(Qs)} / 6.283 = ${num(Qs / (2 * PI))} vibrations, and that takes ${num(Qs / (2 * PI))} / ${num(f)} = ${num(time)} s.` },
        wrong: [
          { value: Qs / f, why: `You took Q as a number of vibrations. But it counts radians, and there are 6.28 in each vibration.`, mistake: "cycles-for-radians", work: [`${num(Qs)} / ${num(f)} = ${num(Qs / f)} s`] },
          { value: 2 * time, why: "That's how long the size takes to fall to 37 percent. The energy gets there in half the time.", mistake: "size-for-energy", work: [`2 × ${num(time)} = ${num(2 * time)} s`] },
          { value: Qs / (2 * PI), why: "That's how many vibrations it takes. The question asks for the time.", mistake: "stopped-early", work: [`${num(Qs)} / 6.283 = ${num(Qs / (2 * PI))}`] },
        ],
        solution: [`Q is the number of radians until the energy is down to 37 percent.`, `${num(Qs)} radians is ${num(Qs)} / 6.283 = ${num(Qs / (2 * PI))} full vibrations.`, `At ${num(f)} a second, that takes ${num(Qs / (2 * PI))} / ${num(f)} = ${num(time)} s.`],
        sense: "With the same Q, a higher pitch rings for a shorter time, because each vibration is over sooner.",
        proof: () => swings((2 * PI) / Qs) / f,
      });
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const s = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8, 1]), Q = (100 * PI) / s, thing = r.pick(["A pendulum", "A swinging chandelier", "A steel ball on a long wire", "A ship's lamp", "A crane's empty hook", "A block on a spring"]);
      return asked(r, "", "Q is about energy. If the size loses a small share, how large a share does the energy lose?", {
        question: `You film ${thing.charAt(0).toLowerCase()}${thing.slice(1)}. Every full swing is ${s} percent smaller than the one before. What is its Q?`,
        right: { value: Q, why: `The energy goes as the square, so it loses about 2 × ${s} = ${num(2 * s)} percent each time. Q = 6.283 × 100 / ${num(2 * s)} = ${num(Q)}.` },
        wrong: [
          { value: 2 * Q, why: `You used the ${s} percent for the energy. But that's the loss in size, and the energy loses twice that share.`, mistake: "size-for-energy", work: [`6.283 × 100 / ${s} = ${num(2 * Q)}`] },
          { value: 50 / s, why: "You found how many swings the energy would last. Q counts radians.", mistake: "cycles-for-radians", work: [`100 / ${num(2 * s)} = ${num(50 / s)}`] },
          { value: 100 / s, why: "Two things went wrong here. The energy loses twice the share that the size loses, and Q counts radians, not swings.", mistake: "cycles-for-radians", work: [`100 / ${s} = ${num(100 / s)}`] },
        ],
        solution: [`After one swing the size is ${num(1 - s / 100, 4)} of what it was.`, `The energy goes as the square: ${num(1 - s / 100, 4)}² is about ${num(1 - (2 * s) / 100, 4)}. So ${num(2 * s)} percent of the energy is lost.`, `Stored divided by lost is 100 / ${num(2 * s)} = ${num(50 / s)}.`, `Q = 6.283 × ${num(50 / s)} = ${num(Q)}.`],
        sense: "There's a shortcut: for small losses, Q is 3.14 divided by the share the size loses in one swing.",
        proof: () => { let size = 1, n = 0; while (size * size > 1 / Math.E) { size *= 1 - s / 100 / 100; n++; } return (n / 100) * 2 * PI; },
      });
    }
    if (kind === 1) {
      const E = r.pick([0.01, 0.02, 0.03, 0.05]), Q = r.pick([500, 1000, 1500, 2000, 3000]), M = r.pick([1, 2, 3, 4, 5]), h = r.pick([0.5, 0.8, 1, 1.2, 1.5]), T = 2, loss = (2 * PI * E) / Q, W = M * G_EARTH * h, days = ((W / loss) * T) / 86400;
      if (days < 1 || days > 60) return null;
      return asked(r, "days", "How much energy does one swing cost? And how many swings can the falling weight pay for?", {
        question: `The pendulum of a clock holds ${num(E)} J, has a Q of ${num(Q)}, and takes 2 seconds for one full swing. A ${M} kg weight replaces the loss by slowly sinking ${num(h)} m. If no energy went anywhere else, for how many days would the clock run?`,
        right: { value: days, why: `Each swing costs 6.283 × ${num(E)} / ${num(Q)} = ${num(loss)} J, and the weight supplies ${num(W)} J. That pays for ${num(W / loss)} swings of 2 s.` },
        wrong: [
          { value: days * 2 * PI, why: "You divided the energy by Q and took that as the loss in one swing. It's the loss in one radian.", mistake: "cycles-for-radians", work: [`${num(E)} / ${num(Q)} = ${num(E / Q)} J`, `${num(W)} / ${below(E / Q)} = ${num((W * Q) / E)} swings`, `That's ${num(days * 2 * PI)} days`] },
          { value: days / 2, why: "You counted one swing per second. But here a full swing takes 2 seconds.", mistake: "stopped-early", work: [`${num(W / loss)} / 86,400 = ${num(days / 2)}`] },
        ],
        solution: [`One swing costs 2π × ${num(E)} / ${num(Q)} = ${num(loss)} J.`, `The weight supplies ${M} × 9.8 × ${num(h)} = ${num(W)} J.`, `That pays for ${num(W)} / ${below(loss)} = ${num(W / loss)} swings.`, `Each takes 2 s, which makes ${num((W / loss) * 2)} s. A day has 86,400 s, so that's ${num(days)} days.`],
        sense: "Real clocks with weights run for a day, a week or a month. They lose some energy in the gears too.",
        proof: () => { const drag = PI / Q; return W / (drag * E) / 86400; },
      });
    }
    const Q = r.pick([400, 500, 600, 800, 1000, 1200, 1500, 2000, 3000, 4000, 5000]), n = (Q * Math.log(4)) / (2 * PI), thing = r.pick(["A pendulum", "A bell", "A tuning fork", "A steel bar", "A swinging lamp"]);
    return asked(r, "full swings", "When the size is half, what part of the energy is left? The energy fades as e^(−γ t), and after Q radians it's at 1/e.", {
      question: `${thing} has a Q of ${num(Q)}. After about how many full swings is the size of its swing down to half?`,
      right: { value: n, why: `Half the size is a quarter of the energy. That takes 1.386 × Q = ${num(1.38629 * Q)} radians, which is ${num(n)} full swings.` },
      wrong: [
        { value: n / 2, why: "By then the energy has halved, but the size is still at 71 percent.", mistake: "size-for-energy", work: [`0.693 × ${num(Q)} / 6.283 = ${num(n / 2)}`] },
        { value: n * 2 * PI, why: "That's the number of radians. There are 6.28 of them in each full swing.", mistake: "cycles-for-radians", work: [`1.386 × ${num(Q)} = ${num(n * 2 * PI)}`] },
        { value: Q / (2 * PI), why: "By then the energy is down to 37 percent and the size to 61 percent. That isn't half yet.", mistake: "stopped-early", work: [`${num(Q)} / 6.283 = ${num(Q / (2 * PI))}`] },
      ],
      solution: ["Half the size means a quarter of the energy, because the energy goes as the square.", `The energy falls as e^(−γ t). It's at a quarter when γ t is the natural logarithm of 4, which is 1.386.`, `By then the vibration has gone through ω₀ t = 1.386 × ω₀/γ = 1.386 × ${num(Q)} = ${num(1.38629 * Q)} radians.`, `Divide by 6.283, and you get ${num(n)} full swings.`],
      sense: "Here's a handy rule: the size halves in about Q/4.5 swings.",
      proof: () => swings((2 * PI) / Q, 0.25),
    });
  },
};

const sameShare: Idea = {
  id: "same-share", name: "The same share every time",
  spot: "Something is left alone and fades, and you're asked how much is left after a time, or how long it takes to get down to a certain part.",
  teach: [
    "Put 64 pieces of chocolate on a table and eat half of what's there every day. That leaves 32 after the first day, then 16, then 8. You eat less each time, but the rule never changes. After three days there are 8 pieces left, one eighth of what you started with, and not zero.",
    "A swing with drag does the same thing without anybody telling it to. When the swing is large, it's fast, so the drag is strong and it loses a lot. When it's small, it's slow, so the drag is weak and it loses only a little. So in the same time it always loses the same share.",
    "If the time isn't a whole number of halvings, there's a formula. The energy fades as e^(−γ t), so 37 percent is left after the time 1/γ, 14 percent after 2/γ and 5 percent after 3/γ. In a circuit with a coil, γ is R/L.",
    "Watch which one is meant, the energy or the size. The energy goes as the square of the size, so when the size is at half, the energy is already at a quarter. That's why the size fades more slowly, as e^(−γ t/2).",
  ],
  see: {
    demo: { plot: "transient" },
    guess: "Leave the damping at 0.1 and look at the curve that's left alone. After a time of about 9.4 its swings are down to 0.39, so it has lost 0.61. After the same time again, at about 18.9, will it have stopped?",
    saw: "No. At 18.9 the peaks are at 0.15, which is 0.39 of 0.39. The first stretch took away 0.61 and the second only 0.24, but both left the same share. Try 0.2, and everything happens in half the time.",
  },
  plan: [
    "Is it about the size or the energy? If you have one and need the other, square it or take the root.",
    "Find the factor for one stretch of time, such as a half.",
    "Count how many of those stretches there are, and multiply by the factor that many times.",
    "If you're given γ instead of a factor, the energy fades as e^(−γ t) and the size as e^(−γ t/2).",
  ],
  say: {
    ask: "If a swing loses half its size in one minute, why hasn't it stopped after two?",
    points: ["What it loses depends on what's still there", "A smaller swing is slower, so the drag on it is weaker", "So in the second minute it loses half of the half", "It's the factor that's the same each time, not the amount"],
    model: "In the first minute it loses half its size because it's large and fast, so the drag is strong. In the second minute the swing is only half as large and half as fast, so the drag is weaker, and it loses half as much as before. That leaves a quarter. Every minute takes half of what's left, so it gets smaller and smaller, but no minute takes the last of it.",
  },
  step: "Letting go: the same share each time",
  before: { lesson: "algebra", what: "powers, logarithms and the number e" },
  make: (r, level): Made | null => {
    /** What is left after `time` when it loses a half in every `half`, in a thousand little steps for each half. */
    const left = (time: number, half: number) => { const n = Math.round((1000 * time) / half); let x = 1; const factor = 1 - 0.000692907; for (let i = 0; i < n; i++) x *= factor; return x; };
    /** How long it takes to come down to `part` in this way. */
    const until = (part: number, half: number) => { let x = 1, n = 0; while (x > part) { x *= 1 - 0.000692907; n++; } return (n * half) / 1000; };
    if (level === 1) {
      const [thing, half, unit, sizes] = r.pick([
        ["A chandelier", r.pick([2, 3, 4, 5]), "minute", [16, 24, 32, 40]], ["A child's swing", r.pick([20, 30, 40]), "second", [40, 80, 120, 160]], ["A block on a spring", r.pick([2, 3, 4, 6]), "second", [4, 8, 12, 16]],
        ["A heavy pendulum in a stairwell", r.pick([1, 2, 3]), "hour", [80, 120, 160, 200]], ["A crane's hook", r.pick([2, 3, 4]), "minute", [64, 80, 160, 200]], ["The end of a ruler clamped to a table", r.pick([0.2, 0.3, 0.5]), "second", [2, 4, 8]],
      ] as const);
      const n = r.pick([2, 3, 3, 4]), x0 = r.pick(sizes), t = half * n, part = 0.5 ** n, kind = r.int(0, 2);
      if (kind === 0) return asked(r, "cm", `How many times does it halve in ${many(t, unit)}?`, {
        question: `${thing} is swinging ${x0} cm to each side when you leave it alone. That distance halves every ${half === 1 ? unit : many(half, unit)}. How far to each side does it go after ${many(t, unit)}?`,
        right: { value: x0 * part, why: `That's ${n} halvings: ${Array.from({ length: n + 1 }, (_, i) => num(x0 * 0.5 ** i)).join(", ")} cm.` },
        wrong: [
          { value: x0 / (2 * n), why: `You divided by 2 × ${n}, as if every stretch took away an equal part. But each one halves what's still there: ${Array(n).fill(2).join(" × ")} = ${2 ** n}.`, mistake: "same-amount", work: [`2 × ${n} = ${2 * n}`, `${x0} / ${2 * n} = ${num(x0 / 2 / n)} cm`] },
          { value: 0, why: `If it lost ${num(x0 / 2)} cm each time, there'd be nothing left after the second time. But the loss shrinks along with the swing.`, mistake: "same-amount", work: [`${x0} − 2 × ${num(x0 / 2)} = 0 cm`] },
          { value: x0 / 2, why: `That's after ${half === 1 ? `one ${unit}` : many(half, unit)}. ${n === 2 ? "There's one more halving to go." : `There are ${num(n - 1)} more halvings to go.`}`, mistake: "stopped-early", work: [`${x0} / 2 = ${num(x0 / 2)} cm`] },
          { value: x0 * part * part, why: "That's the factor for the energy. The question asks for the size.", mistake: "size-for-energy", work: [`${x0} × ${num(part * part)} = ${num(x0 * part * part)} cm`] },
        ],
        solution: [`${num(t)} / ${num(half)} = ${n}, so it halves ${fold(n)}.`, `${Array.from({ length: n + 1 }, (_, i) => num(x0 * 0.5 ** i)).join(", ")}. After ${many(t, unit)} it goes ${num(x0 * part)} cm to each side.`],
        sense: "Each halving takes away less than the one before, so the swing gets tiny but never quite reaches zero.",
        proof: () => x0 * left(t, half),
      });
      if (kind === 1) return asked(r, "%", `How many halvings fit into ${many(t, unit)}?`, {
        question: `${thing} is left alone, and the size of its swing halves every ${half === 1 ? unit : many(half, unit)}. What percent of the size is left after ${many(t, unit)}?`,
        right: { value: 100 * part, why: `That's ${n} halvings: ${Array.from({ length: n }, (_, i) => num(100 * 0.5 ** (i + 1), 4)).join(", ")} percent.` },
        wrong: [
          { value: 100 / (2 * n), why: "You divided it up evenly. But each stretch takes half of what's still there.", mistake: "same-amount", work: [`100 / ${2 * n} = ${num(100 / (2 * n))} percent`] },
          { value: 50, why: `That's what one halving leaves. In ${many(t, unit)} there are ${n}.`, mistake: "stopped-early" },
          { value: 100 - 100 * part, why: "That's how much is gone. The question asks how much is left.", mistake: "stopped-early", work: [`100 − ${num(100 * part, 4)} = ${num(100 - 100 * part, 4)} percent`] },
          { value: 100 * part * part, why: "That's what's left of the energy. The size fades more slowly.", mistake: "size-for-energy", work: [`${num(part, 4)}² = ${num(part * part, 5)}`] },
        ],
        solution: [`${num(t)} / ${num(half)} = ${n} halvings.`, `Start with 100 percent and halve ${fold(n)}: ${Array.from({ length: n }, (_, i) => num(100 * 0.5 ** (i + 1), 4)).join(", ")}.`],
        sense: `The energy goes as the square, so by then it's down to ${num(100 * part * part, 2)} percent.`,
        proof: () => 100 * left(t, half),
      });
      return asked(r, unit === "second" ? "s" : `${unit}s`, "How many times do you have to halve to get there?", {
        question: `${thing} is swinging ${x0} cm to each side when you leave it alone. That distance halves every ${half === 1 ? unit : many(half, unit)}. After how many ${unit}s is it down to ${num(x0 * part)} cm?`,
        right: { value: t, why: `${Array.from({ length: n + 1 }, (_, i) => num(x0 * 0.5 ** i)).join(", ")}: that's ${n} halvings, and ${n} × ${num(half)} = ${num(t)}.` },
        wrong: [
          { value: (2 ** n / 2) * half, why: `The swing is ${2 ** n} times smaller, so you took ${2 ** (n - 1)} times the halving time. But every halving starts from what's left.`, mistake: "same-amount", work: [`${2 ** n} / 2 = ${2 ** (n - 1)}`, `${2 ** (n - 1)} × ${num(half)} = ${num((2 ** n / 2) * half)}`] },
          { value: 2 * half, why: "If each stretch took away as much as the first, it would all be gone after two. But the later ones take less.", mistake: "same-amount", work: [`2 × ${num(half)} = ${num(2 * half)}`] },
          { value: 2 ** n * half, why: `Getting ${2 ** n} times smaller doesn't take ${2 ** n} times as long. Two halvings already make a quarter.`, mistake: "same-amount", work: [`${2 ** n} × ${num(half)} = ${num(2 ** n * half)}`] },
          { value: n, why: `${n} is the number of halvings. Each of them takes ${num(half)} ${unit}${half === 1 ? "" : "s"}.`, mistake: "stopped-early" },
        ],
        solution: [`Keep halving until you're there: ${Array.from({ length: n + 1 }, (_, i) => num(x0 * 0.5 ** i)).join(", ")} cm.`, `That's ${n} halvings, each ${many(half, unit)} long: ${n} × ${num(half)} = ${many(t, unit)}.`],
        sense: "The first halving takes away the most, but it lasts just as long as the last one.",
        proof: () => until(part, half),
      });
    }
    if (level === 2) {
      const kind = r.int(0, 3);
      if (kind === 0) {
        const p = r.pick([90, 80, 70, 60, 50, 40, 30, 20]), n = r.pick(p > 50 ? [5, 10, 20] : [20, 40, 50]), thing = r.pick(["a pendulum", "a chandelier", "a child's swing", "a block on a spring", "a hanging lamp"]);
        if (r.chance(0.5)) return asked(r, "%", "The energy goes as the square of the size.", {
          question: `After ${n} swings ${thing} goes only ${p} percent as far to each side as at the start. What percent of its energy is left?`,
          right: { value: (p * p) / 100, why: `The energy goes as the square: ${num(p / 100)}² = ${num((p * p) / 1e4)}, so ${num((p * p) / 100)} percent.` },
          wrong: [
            { value: p, why: "You treated the energy like the size. But a smaller swing is slower too, and the energy goes as the square of the speed.", mistake: "size-for-energy" },
            { value: 10 * sqrt(p), why: "You took the root. That gets you from the energy to the size, but here you're going from the size to the energy.", mistake: "size-for-energy", work: [`√${num(p / 100)} = ${num(sqrt(p / 100))}`] },
            { value: 100 - (p * p) / 100, why: "That's how much of the energy is gone.", mistake: "stopped-early", work: [`100 − ${num((p * p) / 100)} = ${num(100 - (p * p) / 100)} percent`] },
          ],
          solution: ["The energy is ½ m ω₀² A². Only the size A has changed, and it's squared.", `${num(p / 100)} × ${num(p / 100)} = ${num((p * p) / 1e4)}.`, `So ${num((p * p) / 100)} percent of the energy is left.`],
          sense: "The energy has always dropped further than the size.",
          proof: () => { const b = moving({ x: p / 100 }, (q) => [-q.x, 0], (q) => q.x <= 0, 0.0005); return 100 * b.vx ** 2; },
        });
        return asked(r, "%", "If the energy goes as the square of the size, which factor belongs to the size?", {
          question: `After ${n} swings the energy of ${thing} is down to ${p} percent of what it was. What percent of the size of the swing is left?`,
          right: { value: 10 * sqrt(p), why: `The size goes as the root of the energy: √${num(p / 100)} = ${num(sqrt(p / 100))}.` },
          wrong: [
            { value: p, why: "You treated the size like the energy. The energy falls faster, because it goes as the square of the size.", mistake: "size-for-energy" },
            { value: (p * p) / 100, why: "You squared it. That gets you from the size to the energy, but here you have to go back.", mistake: "size-for-energy", work: [`${num(p / 100)}² = ${num((p * p) / 1e4)}`] },
            { value: 100 - 10 * sqrt(p), why: "That's how much of the size is gone. The question asks how much is left.", mistake: "stopped-early", work: [`100 − ${num(10 * sqrt(p))} = ${num(100 - 10 * sqrt(p))} percent`] },
          ],
          solution: ["The energy goes as the square of the size, so the size goes as the root of the energy.", `√${num(p / 100)} = ${num(sqrt(p / 100))}.`, `So the swing still has ${num(10 * sqrt(p))} percent of its size.`],
          sense: "The size has always dropped less than the energy.",
          proof: () => 100 * solve((A) => moving({ x: A }, (q) => [-q.x, 0], (q) => q.x <= 0, 0.002).vx ** 2 - p / 100, 0.1, 1.1),
        });
      }
      if (kind === 1) {
        const L = r.pick([0.01, 0.02, 0.05, 0.1, 0.2, 0.4, 0.5]), R = r.pick([2, 4, 5, 8, 10, 20, 25, 40]), t = L / R, size = r.chance(0.35), answer = 1000 * t * (size ? 2 : 1);
        return asked(r, "ms", size ? "The energy fades with γ = R/L. What about the size of the current?" : "The energy fades with γ, and in this circuit γ = R/L.", {
          question: `A coil of ${L} henry, a resistance of ${R} ohms and a small capacitor form a loop that rings after a jolt. After how many milliseconds is the ${size ? "size of the swinging current" : "energy"} down to 37 percent?`,
          right: { value: answer, why: size ? `γ = ${R} / ${L} = ${num(R / L)} per second for the energy. The current fades half as fast, so it takes 2 L/R = ${num(answer)} ms.` : `γ = ${R} / ${L} = ${num(R / L)} per second, and 1/γ = ${num(t)} s, which is ${num(answer)} ms.` },
          wrong: [
            size ? { value: answer / 2, why: "That's for the energy. The current is like the size of a swing. The energy goes as its square, so the current takes twice as long.", mistake: "whole-gamma", work: [`${L} / ${R} = ${num(t)} s`] }
              : { value: 2 * answer, why: "That's for the size of the current. The energy goes as the square of the current, so it gets there in half the time.", mistake: "whole-gamma", work: [`2 × ${L} / ${R} = ${num(2 * t)} s`] },
            { value: R / L, why: `${num(R / L)} per second is the rate. The time is one divided by that.`, mistake: "upside-down", work: [`${R} / ${L} = ${num(R / L)}`] },
            { value: 1000 * L * R, why: "You multiplied. But more resistance has to make it fade sooner.", mistake: "upside-down", work: [`${L} × ${R} = ${num(L * R)} s`] },
          ],
          solution: [`In a circuit the coil acts as the mass and the resistance as the drag, so γ = R/L = ${R} / ${L} = ${num(R / L)} per second.`, `The energy is down to 37 percent after 1/γ = ${num(t)} s = ${num(1000 * t)} ms.`, size ? `The current is like the size of a swing. It fades with γ/2, so it takes twice as long: ${num(answer)} ms.` : `(The current itself takes twice as long, ${num(2 * answer)} ms.)`],
          sense: "The capacitor doesn't matter here. It affects the frequency, but it doesn't turn energy into heat.",
          proof: () => { const drag = R / L; let x = 1, n = 0; const dt = t / 1000; while (x > 1 / Math.E) { x -= x * drag * (size ? 0.5 : 1) * dt; n++; } return 1000 * n * dt; },
        });
      }
      if (kind === 2) {
        const drag = r.pick([0.05, 0.1, 0.2, 0.25, 0.4, 0.5]), a = r.pick([0.5, 1, 1.5, 2, 3]), t = a / drag, size = r.chance(0.5), part = 100 * exp(size ? -a / 2 : -a), other = 100 * exp(size ? -a : -a / 2);
        return asked(r, "%", size ? "The size fades as e^(−γ t/2)." : "The energy fades as e^(−γ t).", {
          question: `A vibration is left alone with a drag of γ = ${drag} per second. What percent of its ${size ? "size" : "energy"} is left after ${many(t, "second")}?`,
          right: { value: part, why: size ? `The size fades as e^(−γ t/2). Here γ t/2 = ${num(a / 2)}, and e^(−${num(a / 2)}) = ${num(part / 100)}.` : `The energy fades as e^(−γ t). Here γ t = ${num(a)}, and e^(−${num(a)}) = ${num(part / 100)}.` },
          wrong: [
            { value: other, why: size ? "That's what's left of the energy. The size fades only half as fast." : "That's what's left of the size. The energy fades twice as fast.", mistake: "whole-gamma", work: [`e^(−${num(size ? a : a / 2)}) = ${num(other / 100)}`] },
            { value: 100 - part, why: "That's how much is gone. The question asks for what's left.", mistake: "stopped-early", work: [`100 − ${num(part)} = ${num(100 - part)} percent`] },
            { value: Math.max(0, 100 - 100 * (size ? a / 2 : a)), why: "You let it lose the same amount every second. But it loses the same share of what's left, and that keeps getting smaller.", mistake: "same-amount", work: [`${num(size ? drag / 2 : drag)} × ${num(t)} = ${num(size ? a / 2 : a)}, so ${a >= (size ? 2 : 1) ? "nothing is left" : `${num(100 - 100 * (size ? a / 2 : a))} percent is left`}`] },
          ],
          solution: [`${size ? "The size of the swing" : "The energy"} fades as ${size ? "e^(−γ t/2)" : "e^(−γ t)"}.`, `γ t${size ? "/2" : ""} = ${drag} × ${num(t)}${size ? " / 2" : ""} = ${num(size ? a / 2 : a)}.`, `e^(−${num(size ? a / 2 : a)}) = ${num(part / 100)}, so ${num(part)} percent is left.`],
          sense: `For comparison, 37 percent is left when the exponent is −1.`,
          proof: () => { let x = 1; for (let i = 0; i < 5000; i++) x -= (x * drag * (size ? 0.5 : 1) * t) / 5000; return 100 * x; },
        });
      }
      const q = r.pick([0.9, 0.8, 0.7, 0.6]), every = r.pick([5, 10, 20]), n = r.pick([2, 3, 4]), x0 = r.pick([10, 20, 30, 40, 50]), thing = r.pick(["A pendulum", "A long swing in a park", "A ball on a wire", "A lamp over a table"]);
      return asked(r, "cm", `Every ${every} swings leave the same share. How many of those stretches are there?`, {
        question: `${thing} starts with swings of ${x0} cm. After ${every} swings they're down to ${num(x0 * q)} cm. How large are they after ${every * n} swings?`,
        right: { value: x0 * q ** n, why: `Every ${every} swings leave ${num(100 * q)} percent, so it's ${x0} × ${q}${n === 2 ? "²" : n === 3 ? "³" : "⁴"} = ${num(x0 * q ** n)} cm.` },
        wrong: [
          { value: x0 * (1 - n * (1 - q)), why: `You took away ${num(x0 * (1 - q))} cm each time. But smaller swings lose less.`, mistake: "same-amount", work: [`${x0} − ${n} × ${num(x0 * (1 - q))} = ${num(x0 * (1 - n * (1 - q)))} cm`] },
          { value: x0 * q ** (2 * n), why: "You used the factor for the energy. The size keeps a larger share.", mistake: "size-for-energy", work: [`${q}² = ${num(q * q)} each time`] },
          { value: (x0 * q) / n, why: `You divided what's left evenly. But every stretch multiplies by ${q} again.`, mistake: "same-amount", work: [`${num(x0 * q)} / ${n} = ${num((x0 * q) / n)} cm`] },
        ].filter((w) => w.value > 0.01),
        solution: [`The first ${every} swings leave ${num(x0 * q)} / ${x0} = ${q} of the size.`, `Each further stretch of ${every} swings leaves the same share, and in all there are ${n} of them.`, `${Array.from({ length: n + 1 }, (_, i) => num(x0 * q ** i, 4)).join(", ")}: after ${every * n} swings it's ${num(x0 * q ** n)} cm.`],
        sense: `If it lost the same amount each time, ${num(Math.max(0, x0 * (1 - n * (1 - q))))} cm would be left. But each stretch takes away less than the one before.`,
        proof: () => { let x = x0; const f = 1 - solve((s) => (1 - s) ** every - q, 0, 0.5); for (let i = 0; i < every * n; i++) x *= f; return x; },
      });
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const half = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), n = r.pick([2, 3, 4, 5]), share = 4 ** n, thing = r.pick(["A vibration", "A pendulum", "A ringing glass", "A swinging sign"]);
      return asked(r, "s", `If the energy is down to 1/${num(share)}, how far down is the size?`, {
        question: `${thing} is left alone, and the size of its swing halves every ${many(half, "second")}. After how many seconds is its energy down to 1/${num(share)} of what it was?`,
        right: { value: n * half, why: `The size is then at 1/${2 ** n}, because ${2 ** n}² = ${num(share)}. That's ${n} halvings: ${n} × ${half} = ${n * half} s.` },
        wrong: [
          { value: 2 * n * half, why: `You halved the energy every ${half} s. But when the size is at half, the energy is already at a quarter.`, mistake: "size-for-energy", work: [`${num(share)} is ${2 * n} twos multiplied together`, `${2 * n} × ${half} = ${2 * n * half} s`] },
          { value: (share / 2) * half, why: `You let the time grow with the factor. But every halving starts from what's left.`, mistake: "same-amount", work: [`${num(share)} / 2 × ${half} = ${num((share / 2) * half)} s`] },
          { value: (n * half) / 2, why: "You halved the time once too often. When the size halves once, the energy falls to a quarter, not to a sixteenth.", mistake: "whole-gamma", work: [`${n} × ${half} / 2 = ${num((n * half) / 2)} s`] },
        ],
        solution: [`The energy goes as the square of the size. For 1/${num(share)} of the energy, the size has to be √(1/${num(share)}) = 1/${2 ** n}.`, `Keep halving until you're there: 1/${2 ** n} is ${n} halvings.`, `Each takes ${half} s, so ${n} × ${half} = ${n * half} s.`],
        sense: `Every ${half} seconds leave half the size and a quarter of the energy.`,
        proof: () => { let x = 1, i = 0; while (x * x > 1 / share) { x *= 1 - 0.000692907; i++; } return (i * half) / 1000; },
      });
    }
    if (kind === 1) {
      const half = r.pick([2, 3, 4, 5, 6, 8, 10]), [p, tell] = r.pick([[0.1, "a tenth"], [0.01, "a hundredth"], [0.2, "a fifth"], [0.05, "a twentieth"], [0.02, "a fiftieth"]] as const), energy = r.chance(0.5), steps = Math.log2(1 / p) / (energy ? 2 : 1), thing = r.pick(["A bell", "A gong", "A guitar string", "A loaded spring"]);
      return asked(r, "s", `How many halvings make ${tell}? That's the logarithm of ${num(1 / p)} to the base 2.${energy ? " And remember, it's about the energy." : ""}`, {
        question: `${thing} is left alone, and the size of its vibration halves every ${many(half, "second")}. After how many seconds is ${energy ? "its energy" : "the size"} down to ${tell}?`,
        right: { value: steps * half, why: energy ? `The size has to fall to √${num(p)} = ${num(sqrt(p))}. That takes ${num(steps)} halvings, or ${num(steps * half)} s.` : `${num(1 / p)} is 2 to the power ${num(steps)}, so it takes ${num(steps)} halvings, or ${num(steps * half)} s.` },
        wrong: [
          energy ? { value: 2 * steps * half, why: "That's how long the size takes. The energy gets there in half the time.", mistake: "size-for-energy", work: [`${num(2 * steps)} halvings × ${half} s = ${num(2 * steps * half)} s`] }
            : { value: (steps * half) / 2, why: "That's how long the energy takes. The size takes twice as long.", mistake: "size-for-energy", work: [`${num(steps / 2)} × ${half} = ${num((steps * half) / 2)} s`] },
          { value: (half * 0.5) / p, why: `You let the time grow evenly with the factor ${num(1 / p)}. But every halving starts from what's left.`, mistake: "same-amount", work: [`${num(1 / p)} / 2 × ${half} = ${num((half * 0.5) / p)} s`] },
          { value: 2 * half * (1 - p), why: "You let it lose the same amount every second, as if it would be gone after two halvings.", mistake: "same-amount", work: [`${num(1 - p)} × ${2 * half} = ${num(2 * half * (1 - p))} s`] },
        ],
        solution: [
          energy ? `The energy goes as the square of the size, so the size has to fall to √${num(p)} = ${num(sqrt(p))}.` : `The size has to fall to ${num(p)}.`,
          `How many halvings is that? 2 to the power n has to be ${num(energy ? 1 / sqrt(p) : 1 / p)}, and the logarithm to the base 2 gives n = ${num(steps)}.`,
          `(On a calculator: log ${num(energy ? 1 / sqrt(p) : 1 / p)} / log 2.)`,
          `Each halving takes ${half} s, so ${num(steps)} × ${half} = ${num(steps * half)} s.`,
        ],
        sense: `${Math.floor(steps) === 1 ? "One halving leaves" : `${Math.floor(steps)} halvings leave`} 1/${2 ** Math.floor(steps)} of the size, and ${Math.floor(steps) + 1} leave 1/${2 ** (Math.floor(steps) + 1)}. The answer is somewhere in between.`,
        proof: () => { let x = 1, i = 0; while ((energy ? x * x : x) > p) { x *= 1 - 0.000692907; i++; } return (i * half) / 1000; },
      });
    }
    const L = r.pick([0.05, 0.1, 0.2, 0.5]), wire = r.pick([2, 4, 5, 10]), added = wire * r.pick([1, 1.5, 2, 3, 4]), t0 = (1000 * L) / wire, t1 = (1000 * L) / (wire + added);
    return asked(r, "ms", "First use the time without a resistor to find the resistance that's already there. Then add the new one.", {
      question: `A loop of a ${L} henry coil and a capacitor has no resistor in it. Its ringing still fades, because the wire has some resistance, and the energy is down to 37 percent after ${num(t0)} ms. Now you put a resistor of ${num(added)} ohms into the loop. After how many milliseconds is the energy at 37 percent now?`,
      right: { value: t1, why: `The wire has L/t = ${wire} ohms. With the resistor that's ${num(wire + added)} ohms, and ${L} / ${num(wire + added)} = ${num(t1 / 1000)} s.` },
      wrong: [
        { value: (1000 * L) / added, why: `You counted only the new resistor. But the ${wire} ohms of the wire are still there.`, mistake: "one-part-only", work: [`${L} / ${num(added)} = ${num(L / added)} s`] },
        { value: (t0 * (wire + added)) / wire, why: "You made the time longer. But more resistance turns the energy into heat sooner.", mistake: "upside-down", work: [`${num(t0)} × ${num(wire + added)} / ${wire} = ${num((t0 * (wire + added)) / wire)} ms`] },
        { value: 2 * t1, why: "That's for the size of the current. The energy gets there in half the time.", mistake: "whole-gamma", work: [`2 × ${L} / ${num(wire + added)} = ${num((2 * t1) / 1000)} s`] },
      ],
      solution: [`The energy falls to 37 percent in the time 1/γ = L/R. Without the resistor that's ${num(t0)} ms = ${num(t0 / 1000)} s.`, `So the wire has R = ${L} / ${num(t0 / 1000)} = ${wire} ohms.`, `Resistances in a row add up: ${wire} + ${num(added)} = ${num(wire + added)} ohms.`, `Now it takes ${L} / ${num(wire + added)} = ${num(t1 / 1000)} s, or ${num(t1)} ms.`],
      sense: `${capital(fold((wire + added) / wire))} the resistance, so it fades ${fold((wire + added) / wire)} as fast.`,
      proof: () => { const each = 1 / (t0 / 1000) / wire; let x = 1, n = 0; const dt = t1 / 1e6; while (x > 1 / Math.E) { x -= x * each * (wire + added) * dt; n++; } return 1000 * n * dt; },
    });
  },
};

const trueRhythm: Idea = {
  id: "true-rhythm", name: "The frequency with drag",
  spot: "The drag is weak, and you're asked at what frequency it really swings, how long one swing takes, or where it is after half a swing or a whole one.",
  teach: [
    "Lean a ladder against a wall. Its length is the natural frequency ω₀, its foot stands out from the wall by γ/2, and the height it reaches is the frequency you actually see, ω₁. With no drag the ladder stands straight up, and ω₁ is the same as ω₀.",
    "If you pull the foot out a little, the top hardly sinks. That's why weak drag doesn't change the frequency in any way you'd notice. Pull it out far, and the top comes down quickly. When the foot is as far out as the ladder is long, the ladder lies flat. There's no height left, and that means no swinging.",
    "The ladder, the ground and the wall make a right triangle, so ω₁² = ω₀² − γ²/4. With a ladder of length 5 and its foot 3 from the wall, the top is at 4, because 25 − 9 = 16.",
    "Meanwhile the size of the swing fades as e^(−γ t/2). So to follow the whole motion you need two things. The turning tells you where in the swing it is, and the fading tells you how much of the swing is left. Let a block go from rest, and after half a turn it's at rest again on the other side, but closer in.",
  ],
  see: {
    demo: { module: "oscillator", params: { springConstant: 25, mass: 1, damping: 0.5, displacement: 0.6 }, sliders: ["damping"] },
    guess: "Here ω₀ = 5. With a damping of 0.5, one full swing takes 1.26 seconds. Raise the damping to 3, six times as much. Will one swing take twice as long, a third longer, or hardly any longer?",
    saw: "Hardly any longer: 1.32 seconds instead of 1.26. But look at the size. With 0.5 the block comes back to 44 cm after one swing, and with 3 only to about 8 cm. Drag shrinks a swing long before it slows it down.",
  },
  plan: [
    "Find ω₀² and γ. For a block they're k/m and c/m, and for a circuit 1/(L C) and R/L.",
    "Take half of γ and square it.",
    "Then ω₁ = √(ω₀² − γ²/4). It has to come out a little less than ω₀.",
    "One full swing takes 2π/ω₁, and half a swing takes π/ω₁.",
    "For the size after a time t, multiply by e^(−γ t/2).",
  ],
  say: {
    ask: "Drag makes the swings of a pendulum smaller and smaller. Why does it hardly change how long each one takes?",
    points: ["Drag does change the frequency, but only through its square", "The formula is ω₁² = ω₀² − γ²/4", "For weak drag γ/2 is much smaller than ω₀, and its square is smaller still", "The size shrinks at the rate γ/2, which you notice much sooner"],
    model: "The drag does two things. It shrinks the swing at the rate γ/2, and I can see that soon. It also lowers the frequency, but only through its square: ω₁² is ω₀² minus γ²/4. If γ/2 is a hundredth of ω₀, its square is a ten-thousandth, and the frequency changes by only half of that, which nobody would notice. So the swings get smaller, but each one takes practically the same time.",
  },
  step: "The exact answer",
  before: { lesson: "algebra", what: "arrows that turn and shrink, and powers with i in them" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const [half, w1, w0] = r.pick(TRIPLES), k = r.pick([1, 1, 2, 10]), own = w0 * k, drag = 2 * half * k, w = w1 * k;
      if (r.chance(0.25)) return asked(r, "rad/s", "The three numbers ω₁, γ/2 and ω₀ are the sides of a right triangle. Which one is the longest?", {
        question: `In oil, a block on a spring swings at ${num(w)} radians per second, and its drag there is γ = ${num(drag)} per second. At what frequency would it swing without any drag?`,
        right: { value: own, why: `ω₀² = ω₁² + γ²/4 = ${num(w * w)} + ${num((half * k) ** 2)} = ${num(own * own)}, and the root is ${num(own)}.` },
        wrong: [
          { value: w + half * k, why: "You just added the two rates. But they're the short sides of a right triangle, so it's their squares that add.", mistake: "plain-minus", work: [`${num(w)} + ${num(half * k)} = ${num(w + half * k)}`] },
          { value: Math.hypot(w, drag), why: "You used the whole γ. For the motion, only half of it counts.", mistake: "whole-gamma", work: [`√(${num(w)}² + ${num(drag)}²) = ${num(Math.hypot(w, drag))}`] },
          { value: w, why: "That's the frequency in the oil. The drag has slowed it down, so without drag it has to be faster.", mistake: "drag-left-out" },
        ],
        solution: [`With drag the block swings at ω₁, and ω₁² = ω₀² − γ²/4. So ω₀² = ω₁² + γ²/4.`, `γ/2 = ${num(half * k)}, and its square is ${num((half * k) ** 2)}. Add ${num(w)}² = ${num(w * w)}, and you get ${num(own * own)}.`, `ω₀ = √${num(own * own)} = ${num(own)} radians per second.`],
        sense: "Without drag it swings faster, as it should.",
        proof: () => solve((q) => clocked(q, drag) - w, w * 1.0001, 3 * (w + drag)),
      });
      const thing = r.pick(own < 10 ? ["A block on a spring", "A ball on a spring in thin oil", "A swinging gate with a damper"] : own < 60 ? ["A block on a stiff spring", "The needle of a meter", "A wheel on its strut"] : ["A loudspeaker cone", "The pen of a chart recorder", "The coil in an earthquake sensor"]);
      return asked(r, "rad/s", "ω₁ = √(ω₀² − γ²/4). First take half of γ.", {
        question: `${thing} has a natural frequency of ω₀ = ${num(own)} radians per second and a drag of γ = ${num(drag)} per second. At what frequency does it really swing?`,
        right: { value: w, why: `√(${num(own)}² − ${num(half * k)}²) = √${num(w * w)} = ${num(w)} radians per second.` },
        wrong: [
          { value: own - half * k, why: "You subtracted one rate from the other. But they're sides of a right triangle, so you have to subtract the squares.", mistake: "plain-minus", work: [`${num(own)} − ${num(half * k)} = ${num(own - half * k)}`] },
          { value: own, why: "That's the frequency without any drag. Here the drag is strong enough to slow it down.", mistake: "drag-left-out" },
          { value: sqrt(Math.abs(own * own - drag * drag)), why: drag > own ? "You used the whole γ. That would put a negative number under the root, and you dropped the minus sign." : "You used the whole γ. For the motion, only γ/2 counts.", mistake: "whole-gamma", work: [`√(${num(Math.max(own, drag))}² − ${num(Math.min(own, drag))}²) = ${num(sqrt(Math.abs(own * own - drag * drag)))}`] },
          { value: w * w, why: "That's the square of the frequency. You still have to take the root.", mistake: "stopped-early", work: [`${num(own * own)} − ${num((half * k) ** 2)} = ${num(w * w)}`] },
        ],
        solution: [`The motion goes with half of γ, which is ${num(half * k)} per second.`, `ω₁² = ω₀² − (γ/2)² = ${num(own * own)} − ${num((half * k) ** 2)} = ${num(w * w)}.`, `Take the root, and ω₁ = ${num(w)} radians per second.`],
        sense: `It's slower than ${num(own)}, as it has to be. In one full swing the size falls to ${exp((-2 * PI * half) / w1) < 1e-3 ? "next to nothing" : `e^(−${num((2 * PI * half) / w1)}) = ${num(100 * exp((-2 * PI * half) / w1), 2)} percent`}.`,
        proof: () => clocked(own, drag),
      });
    }
    if (level === 2) {
      const [half, w1, w0] = r.pick(TRIPLES);
      if (r.chance(0.35)) {
        const own = 100 * w0, L = r.pick([0.1, 0.2, 0.5, 1]), R = 2 * half * 100 * L, C = 1 / (L * own * own), w = 100 * w1;
        if (R > 900) return null;
        return asked(r, "rad/s", "Start with ω₀² = 1/(L C) and γ = R/L. Then take the drag into account.", {
          question: `A coil of ${L} henry, a resistor of ${num(R)} ohms and a capacitor of ${num(C * 1e6, 4)} millionths of a farad form a loop. After a jolt the current swings back and forth and fades. At what frequency, in radians per second, does it swing?`,
          right: { value: w, why: `ω₀² = 1/(L C) = ${num(own * own)} and γ/2 = R/(2L) = ${num(100 * half)}. So ω₁ = √(${num(own * own)} − ${num((100 * half) ** 2)}) = ${num(w)}.` },
          wrong: [
            { value: own, why: "That's 1/√(L C), the frequency without a resistor. Here the resistance is large enough to slow it down.", mistake: "drag-left-out", work: [`1/√(${L} × ${num(C, 4)}) = ${num(own)}`] },
            { value: own - 100 * half, why: "You subtracted one rate from the other. It's the squares you have to subtract.", mistake: "plain-minus", work: [`${num(own)} − ${num(100 * half)} = ${num(own - 100 * half)}`] },
            { value: sqrt(Math.abs(own * own - (200 * half) ** 2)), why: "You used the whole R/L. For the motion, only half of it counts.", mistake: "whole-gamma", work: [`R/L = ${num(200 * half)}`, minusRoot(own * own, (200 * half) ** 2)] },
          ],
          solution: [`The circuit obeys the same law as the block, with ω₀² = 1/(L C) = 1/(${L} × ${num(C, 4)}) = ${num(own * own)}, so ω₀ = ${num(own)}.`, `Its drag is γ = R/L = ${num(R)} / ${L} = ${num(200 * half)} per second, and γ/2 = ${num(100 * half)}.`, `ω₁ = √(${num(own)}² − ${num(100 * half)}²) = √${below(w * w)} = ${num(w)} radians per second.`],
          sense: `That's ${num(w / (2 * PI))} swings a second. A screen can show that, but your eye couldn't follow it.`,
          // Charge and current, stepped in time from the voltages themselves.
          proof: () => PI / moving({ vx: 1 }, (b) => [-(b.x / C + R * b.vx) / L, 0], (b) => b.t > 0.5 / own && b.x <= 0, 0.0005 / own).t,
        });
      }
      const m = r.pick([0.5, 2, 4, 5, 10]), k = m * w0 * w0, c = 2 * m * half, T = (2 * PI) / w1, time = r.chance(0.5);
      if (k > 2000 || Math.abs(k * 100 - Math.round(k * 100)) > 1e-7) return null;
      return asked(r, time ? "s" : "rad/s", "First divide the law by the mass. Then ω₀² = k/m and γ = c/m.", {
        question: `A ${m} kg block hangs on a spring of ${num(k)} N/m. A damper holds it back with ${num(c)} N for every 1 m/s of speed. ${time ? "How long does one full swing take?" : "At what frequency, in radians per second, does it swing?"}`,
        right: { value: time ? T : w1, why: `ω₀² = ${num(k / m)} and γ/2 = ${num(c / m)}/2 = ${num(half)}. So ω₁ = √(${num(w0 * w0)} − ${num(half * half)}) = ${num(w1)} radians per second${time ? `, and one swing takes 6.283 / ${num(w1)} = ${num(T)} s` : ""}.` },
        wrong: [
          { value: time ? (2 * PI) / w0 : w0, why: `That's the ${time ? "time" : "frequency"} without the damper. Here the damper is strong enough to slow it down.`, mistake: "drag-left-out", work: [`√(${num(k)} / ${m}) = ${num(w0)}`, ...(time ? [`6.283 / ${num(w0)} = ${num((2 * PI) / w0)} s`] : [])] },
          { value: time ? (2 * PI) / (w0 - half) : w0 - half, why: "You subtracted the drag straight from the frequency. It's the squares you have to subtract.", mistake: "plain-minus", work: [`${num(w0)} − ${num(half)} = ${num(w0 - half)}`, ...(time ? [`6.283 / ${num(w0 - half)} = ${num((2 * PI) / (w0 - half))} s`] : [])] },
          ...(time ? [{ value: 1 / w1, why: "You left out the 2π. The frequency is in radians per second, and a full swing is 6.28 radians.", mistake: "cycles-for-radians", work: [`1 / ${num(w1)} = ${num(1 / w1)} s`] }]
            : [{ value: sqrt(Math.abs(w0 * w0 - 4 * half * half)), why: "You used the whole γ = c/m. For the motion, only half of it counts.", mistake: "whole-gamma", work: [minusRoot(w0 * w0, 4 * half * half)] }]),
        ],
        solution: [`Divide by the mass: ω₀² = k/m = ${num(k)} / ${m} = ${num(w0 * w0)}, and γ = c/m = ${num(c)} / ${m} = ${num(2 * half)} per second.`, `γ/2 = ${num(half)}, and its square is ${num(half * half)}.`, `ω₁ = √(${num(w0 * w0)} − ${num(half * half)}) = √${num(w1 * w1)} = ${num(w1)} radians per second.`, ...(time ? [`One full swing is 2π radians: 6.283 / ${num(w1)} = ${num(T)} s.`] : [])],
        sense: `Without the damper it would be ${time ? `${num((2 * PI) / w0)} s` : `${num(w0)} radians per second`}. Drag makes it slower, never faster.`,
        proof: () => { const t = moving({ vx: 1 }, (b) => [(-k * b.x - c * b.vx) / m, 0], (b) => b.t > 0.5 / w0 && b.x <= 0, 0.0005 / w0).t; return time ? 2 * t : PI / t; },
      });
    }
    const kind = r.int(0, 2), [half, w1, w0] = r.pick(TRIPLES);
    if (kind === 0) {
      // Weak enough that something is seen on the other side.
      const own = r.pick([2, 4, 5, 8, 10]), ratio = r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5]), drag = round(2 * ratio * own, 3), x0 = r.pick([5, 8, 10, 12, 20, 30]), w = sqrt(own * own - (drag * drag) / 4), full = ratio <= 0.25 && r.chance(0.4), turn = full ? 2 * PI : PI, t = turn / w, left = exp((-drag * t) / 2), x = x0 * left;
      return asked(r, "cm", `${full ? "After a full turn" : "After half a turn"} only the fading matters. How long does ${full ? "a full turn" : "half a turn"} take, at the frequency ω₁?`, {
        question: `A block has ω₀ = ${own} and γ = ${num(drag)}, both per second. You pull it ${x0} cm to the right and let go from rest. ${full ? "How far to the right is it when it has come back once?" : "How far to the left of the middle does it get?"}`,
        right: { value: x, why: `It gets there after ${full ? "a full" : "half a"} turn, at t = ${num(turn)} / ${num(w)} = ${num(t, 4)} s. By then the size has shrunk by the factor e^(−${num(drag / 2)} × ${num(t, 4)}) = ${num(left)}.` },
        wrong: [
          { value: x0 * left * left, why: "You let the size fade with γ. That's the rate for the energy. The size fades with γ/2.", mistake: "whole-gamma", work: [`e^(−${num(drag)} × ${num(t, 4)}) = ${num(left * left)}`, `${x0} × ${num(left * left)} = ${num(x0 * left * left)} cm`] },
          { value: x0, why: `Without drag it would get just as far as it started. But the drag takes a share in every ${full ? "swing" : "half swing"}.`, mistake: "drag-left-out" },
          full ? { value: x0 * sqrt(left), why: "That's how far it gets on the left, after half a turn. It still has to come back.", mistake: "stopped-early", work: [`Half a turn takes ${num(t / 2)} s`, `${x0} × ${num(sqrt(left))} = ${num(x0 * sqrt(left))} cm`] }
            : { value: x0 * left * left * left, why: "That's the next time it's on the left, a full swing later.", mistake: "stopped-early", work: [`${x0} × ${num(left)}³ = ${num(x0 * left ** 3)} cm`] },
        ],
        solution: [
          `The block swings at ω₁ = √(${own}² − ${num(drag / 2)}²) = ${num(w)} radians per second.`,
          `If it starts from rest, it's at rest again after half a turn, and again after a full one. ${full ? "It's back on the right after a full turn" : "It's farthest left after half a turn"}, at t = ${num(turn)} / ${num(w)} = ${num(t)} s.`,
          `There the cosine is ${full ? "1" : "−1"} and the sine is zero, so only the fading matters: e^(−γ t/2) = e^(−${num((drag / 2) * t)}) = ${num(left)}.`,
          `${x0} × ${num(left)} = ${num(x)} cm.`,
        ],
        sense: `Every half swing keeps the same share, so ${full ? `on the left it got to ${num(x0 * sqrt(left))} cm` : `it turns around on the right at ${num(x0 * left * left)} cm`}.`,
        proof: () => { let turned = 0, last = -1; const b = moving({ x: x0, vx: 0 }, (q) => [-own * own * q.x - drag * q.vx, 0], (q) => { if (q.t > 0.05 / own && Math.sign(q.vx) !== Math.sign(last) && q.vx !== 0) { turned++; last = q.vx; } return turned >= (full ? 2 : 1); }, 0.0005 / own); return Math.abs(b.x); },
      });
    }
    const own = w0, drag = 2 * half, x0 = r.pick([2, 3, 4, 5, 6, 8, 10]);
    if (kind === 1) {
      const v0 = r.pick([0, 0, 10, 20, 30, 40, 50]), B = (v0 + half * x0) / w1;
      return asked(r, "cm", "At the start the velocity has two parts: −γ/2 × A from the shrinking and ω₁ B from the turning. Together they have to give the real velocity.", {
        question: `A block has ω₀ = ${num(own)} and γ = ${num(drag)}, both per second. It starts ${x0} cm from the middle, ${v0 ? `moving outward at ${v0} cm/s` : "at rest"}. Its motion is x = e^(−γ t/2) (A cos ω₁ t + B sin ω₁ t). How large is B?`,
        right: { value: B, why: `ω₁ = ${num(w1)} and A = ${x0}. So B = (${v0} + ${num(half)} × ${x0}) / ${num(w1)} = ${num(B)} cm.` },
        wrong: [
          v0 ? { value: v0 / w1, why: "You left out the part of the velocity that comes from the shrinking. Without it, the block would start too slowly.", mistake: "one-part-only", work: [`${v0} / ${num(w1)} = ${num(v0 / w1)} cm`] }
            : { value: x0, why: "That's A, the place where it starts. B is there to get the speed right.", mistake: "one-part-only" },
          { value: (v0 + drag * x0) / w1, why: "You used the whole γ. The size shrinks at the rate γ/2.", mistake: "whole-gamma", work: [`(${v0} + ${num(drag)} × ${x0}) / ${num(w1)} = ${num((v0 + drag * x0) / w1)} cm`] },
          { value: (v0 + half * x0) / own, why: "You divided by ω₀. But with drag, the block turns at the rate ω₁.", mistake: "drag-left-out", work: [`(${v0} + ${num(half)} × ${x0}) / ${num(own)} = ${num((v0 + half * x0) / own)} cm`] },
          { value: v0 + half * x0, why: "That's ω₁ B, a speed. You still have to divide by ω₁.", mistake: "stopped-early", work: [`${v0} + ${num(half)} × ${x0} = ${num(v0 + half * x0)}`] },
        ],
        solution: [
          `The block swings at ω₁ = √(${num(own)}² − ${num(half)}²) = ${num(w1)} radians per second.`,
          `At t = 0 the sine is zero and the cosine is 1, so A is the starting position: ${x0} cm.`,
          `The velocity at the start is −γ A/2 + ω₁ B = −${num(half * x0)} + ${num(w1)} B, and it has to be ${v0 ? `${v0} cm/s` : "zero"}.`,
          `So B = ${num(v0 + half * x0)} / ${num(w1)} = ${num(B)} cm.`,
        ],
        sense: v0 ? "The shove outward makes B larger, because it carries the block farther before it turns around." : "Even from rest you need some of the sine. Without it, the shrinking would already have the block moving at the first moment.",
        // A quarter turn after the start only B is left. Go there and undo the fading.
        proof: () => { const t = PI / 2 / w1; return follow({ x: x0, vx: v0 }, own, drag, t, undefined, 1500).x / exp(-half * t); },
      });
    }
    const v0 = r.pick([20, 30, 40, 50, 60, 80, 100]), t = PI / 2 / w1, x = (v0 / w1) * exp(-half * t);
    if (x < 0.2) return null;
    return asked(r, "cm", "It starts in the middle, so there's no cosine part. After a quarter turn the sine is 1.", {
      question: `A block is at rest in the middle. It has ω₀ = ${num(own)} and γ = ${num(drag)}, both per second. A tap gives it ${v0} cm/s. How far from the middle is it a quarter of a turn later, at the moment when ω₁ t = 90°?`,
      right: { value: x, why: `ω₁ = ${num(w1)}, so B = ${v0} / ${num(w1)} = ${num(v0 / w1)} cm. The quarter turn takes ${num(t)} s, and the fading leaves e^(−${num(half * t)}) = ${num(exp(-half * t))} of that.` },
      wrong: [
        { value: v0 / w1, why: "That's B, how far it would go if nothing faded. But the drag has been at work for a quarter turn.", mistake: "drag-left-out", work: [`${v0} / ${num(w1)} = ${num(v0 / w1)} cm`] },
        { value: (v0 / w1) * exp(-2 * half * t), why: "You let the size fade with γ. That's the rate for the energy.", mistake: "whole-gamma", work: [`e^(−${num(drag)} × ${num(t, 4)}) = ${num(exp(-2 * half * t))}`] },
        { value: v0 / own, why: "That's how far it would go with no drag at all.", mistake: "drag-left-out", work: [`${v0} / ${num(own)} = ${num(v0 / own)} cm`] },
      ],
      solution: [
        `ω₁ = √(${num(own)}² − ${num(half)}²) = ${num(w1)} radians per second.`,
        `It starts in the middle, so A = 0. All the speed comes from the sine, which means ω₁ B = ${v0} and B = ${num(v0 / w1)} cm.`,
        `A quarter turn is 1.571 radians and takes 1.571 / ${num(w1)} = ${num(t, 4)} s. At that moment the sine is 1.`,
        `The fading leaves e^(−${num(half)} × ${num(t, 4)}) = ${num(exp(-half * t))}, so x = ${num(v0 / w1)} × ${num(exp(-half * t))} = ${num(x)} cm.`,
      ],
      sense: "By now it's already on its way back, because the fading makes the swing peak a little early.",
      proof: () => follow({ vx: v0 }, own, drag, t, undefined, 1500).x,
    });
  },
};

const twoFades: Idea = {
  id: "two-fades", name: "Too much drag: two fading parts",
  spot: "γ/2 is larger than ω₀. The question mentions two rates, something creeping back, or a door that closes slowly.",
  teach: [
    "Let a spring press a plunger through a jar of honey. The honey uses up the whole pull of the spring, so the plunger never gets up any speed. It moves only as fast as the pull allows, and the closer it is to home, the weaker the pull gets. So the last bit takes the longest. That's the slow part, and with thicker honey it's slower still.",
    "Now give the plunger a quick slap. In honey, a slap is swallowed almost at once. That's the other part, the quick one. It has little to do with the spring. It tells you how soon a sudden speed is gone.",
    "The formula gives you both rates: γ/2 minus a root, and γ/2 plus the same root. For ω₀ = 3 and γ = 10 the root is √(25 − 9) = 4, so the rates are 1 and 9 per second. There's a quick check, too. The two have to add up to γ, here 10, and multiply to ω₀², here 9.",
    "Any motion is a mixture of the two. If you let go from rest, it's mostly the slow part, with a pinch of the quick one with the opposite sign, so that their speeds cancel at the first moment. The pinch is soon gone, and what you wait for is the slow part.",
  ],
  see: {
    demo: { plot: "stopping" },
    guess: "The slider compares the damping with the critical one. At 1, the block is down to 9 percent of its starting distance after 4 units of time. Set it to 2, for twice the drag. Will it be home sooner or later? And at 3?",
    saw: "Later. After 4 units it still has 37 percent to go at 2, and 52 percent at 3. The slow part decides, and more drag makes it slower.",
  },
  plan: [
    "Check that γ/2 is larger than ω₀. If it's smaller, the thing swings.",
    "Find the root √(γ²/4 − ω₀²).",
    "The rates are γ/2 minus the root and γ/2 plus the root. As a check, their sum is γ and their product is ω₀².",
    "How long you wait depends on the slow one. It takes the time 1/rate to fall to 37 percent.",
    "To fit a particular start, write x as A times one part plus B times the other, and choose A and B so that the position and the velocity come out right at t = 0.",
  ],
  say: {
    ask: "A door closer has so much drag that the door creeps. Why does it take even longer when you add drag?",
    points: ["With strong drag, all the spring can do is fight the drag", "So the speed is the pull divided by the drag", "More drag means less speed for the same pull", "The slower of the two rates decides how long it takes"],
    model: "When the drag is that strong, the door never gets up any speed. At every moment the drag uses up the whole pull of the spring, so the door moves only as fast as the pull divided by the drag. If you add more drag, the same pull moves it more slowly. There's also a quick part in the motion, but it's over in a moment. What I'm waiting for is the slow part, and that's the one that gets slower.",
  },
  step: "When it cannot swing at all",
  make: (r, level): Made | null => {
    /** ω₀ and the two sides of the root, from a right triangle: γ/2 is the long side. */
    const [own, root, half] = r.pick(TRIPLES), slow = half - root, fast = half + root, drag = 2 * half;
    if (slow < 0.35 && level < 3) return null;
    const thing = r.pick(own <= 5 ? ["A door closer", "A block in thick oil", "A plunger in honey", "A gate with a strong damper", "The lid of a piano", "A meter needle in heavy oil"] : ["A block in thick oil", "A meter needle in heavy oil", "A wheel with a very strong damper", "A machine part in thick grease"]);
    if (level === 1) {
      const kind = r.int(0, 2);
      if (kind === 2) return asked(r, "s", "Find the two rates. Which part is still there when the other is long gone?", {
        question: `${thing} has ω₀ = ${num(own)} and γ = ${num(drag)}, both per second. After a short time only one fading part is left. How long does that part take to fall to 37 percent?`,
        right: { value: 1 / slow, why: `The rates are ${num(half)} ± ${num(root)}, so ${num(slow)} and ${num(fast)} per second. The slow part is the one that's left, and it takes 1/${num(slow)} = ${num(1 / slow)} s.` },
        wrong: [
          { value: 1 / fast, why: "That's the time for the quick part, which is the one that's gone.", mistake: "quick-one-decides", work: [`1 / ${num(fast)} = ${num(1 / fast)} s`] },
          { value: slow, why: `${num(slow)} per second is the rate. The time is one divided by that.`, mistake: "upside-down", work: [`${num(half)} − ${num(root)} = ${num(slow)}`] },
          { value: 1 / half, why: "That uses γ/2 alone. For the slow part you have to subtract the root.", mistake: "stopped-early", work: [`1 / ${num(half)} = ${num(1 / half)} s`] },
        ],
        solution: [`γ/2 = ${num(half)}, and the root is √(${num(half)}² − ${num(own)}²) = √${num(root * root)} = ${num(root)}.`, `The two rates are ${num(half)} − ${num(root)} = ${num(slow)} and ${num(half)} + ${num(root)} = ${num(fast)} per second.`, `The quick part dies out first. The slow one falls to 37 percent in 1/${num(slow)} = ${num(1 / slow)} s.`],
        sense: `Check the rates: ${num(slow)} + ${num(fast)} = ${num(drag)}, which is γ, and ${num(slow)} × ${num(fast)} = ${num(own * own)}, which is ω₀².`,
        proof: () => 1 / lateRate(own, drag),
      });
      const quick = kind === 1, right = quick ? fast : slow;
      return asked(r, "per second", "The two rates are γ/2 plus and minus √(γ²/4 − ω₀²).", {
        question: `${thing} has ω₀ = ${num(own)} and γ = ${num(drag)}, both per second. It comes to rest as a mixture of two fading parts. How fast does the ${quick ? "quicker" : "slower"} one fade, per second?`,
        right: { value: right, why: `The root is √(${num(half)}² − ${num(own)}²) = ${num(root)}. So the rates are ${num(slow)} and ${num(fast)} per second.` },
        wrong: [
          { value: quick ? slow : fast, why: quick ? "That's the slower one, with the minus sign. The larger rate is the one that fades sooner." : "That's the quicker one. The larger the rate, the sooner it's gone.", mistake: "quick-one-decides", work: [`${num(half)} ${quick ? "−" : "+"} ${num(root)} = ${num(quick ? slow : fast)}`] },
          { value: root, why: "That's only the root. You still have to combine it with γ/2.", mistake: "stopped-early", work: [`√(${num(half * half)} − ${num(own * own)}) = ${num(root)}`] },
          { value: half, why: "That's γ/2 alone, which would be the rate at critical damping. Here you also need the root.", mistake: "one-part-only", work: [`${num(drag)} / 2 = ${num(half)}`] },
          { value: quick ? drag + sqrt(drag * drag - own * own) : drag - sqrt(drag * drag - own * own), why: "You used the whole γ. For the motion it's γ/2 in both places.", mistake: "whole-gamma", work: [`${num(drag)} ${quick ? "+" : "−"} √(${num(drag * drag)} − ${num(own * own)}) = ${num(quick ? drag + sqrt(drag * drag - own * own) : drag - sqrt(drag * drag - own * own))}`] },
        ],
        solution: [`Half of γ is ${num(half)}. That's more than ω₀ = ${num(own)}, so it doesn't swing.`, `The root is √(${num(half * half)} − ${num(own * own)}) = √${num(root * root)} = ${num(root)}.`, `The rates are ${num(half)} − ${num(root)} = ${num(slow)} and ${num(half)} + ${num(root)} = ${num(fast)} per second. The ${quick ? "quicker" : "slower"} one is ${num(right)}.`],
        sense: `As a check, they add up to ${num(slow + fast)}, which is γ, and multiply to ${num(own * own)}, which is ω₀².`,
        // Put the claimed rates to the test in the motion itself: late for the slow one, and what is left of γ for the quick one.
        proof: () => (quick ? drag - lateRate(own, drag) : lateRate(own, drag)),
      });
    }
    if (level === 2) {
      const kind = r.int(0, 2), x0 = r.pick([4, 5, 6, 8, 10, 12, 20]);
      if (kind === 0) {
        const m = r.pick([0.5, 2, 4, 5, 10, 20]), k = m * own * own, c = m * drag;
        if (k > 3000 || Math.abs(k * 100 - Math.round(k * 100)) > 1e-7) return null;
        return asked(r, "per second", "First divide by the mass: ω₀² = k/m and γ = c/m.", {
          question: `${thing} acts like a ${m} kg block on a spring of ${num(k)} N/m, with a damper that holds it back with ${num(c)} N for every 1 m/s. At what rate, per second, does it creep home once the quick part is over?`,
          right: { value: slow, why: `ω₀² = ${num(own * own)} and γ/2 = ${num(half)}. The root is ${num(root)}, and the slow rate is ${num(half)} − ${num(root)} = ${num(slow)} per second.` },
          wrong: [
            { value: fast, why: "That's the quick part. It's over soon, and it's the other one you wait for.", mistake: "quick-one-decides", work: [`${num(half)} + ${num(root)} = ${num(fast)}`] },
            { value: half, why: "That's γ/2 alone. The spring changes the rate at which it gets home, and the root tells you by how much.", mistake: "one-part-only", work: [`${num(c)} / ${m} / 2 = ${num(half)}`] },
            { value: own, why: "That's ω₀, the frequency at which it would swing without the damper.", mistake: "drag-left-out", work: [`√(${num(k)} / ${m}) = ${num(own)}`] },
          ],
          solution: [`Divide by the mass: ω₀² = ${num(k)} / ${m} = ${num(own * own)}, and γ = ${num(c)} / ${m} = ${num(drag)} per second.`, `γ/2 = ${num(half)}. Its square is ${num(half * half)}, which is more than ω₀², so it creeps.`, `The root is √(${num(half * half)} − ${num(own * own)}) = ${num(root)}.`, `The slow part fades at ${num(half)} − ${num(root)} = ${num(slow)} per second.`],
          sense: `For very strong drag it would be ω₀²/γ = ${num((own * own) / drag)}. ${slow > 1.15 * ((own * own) / drag) ? "Here the drag isn't that strong yet, so the true rate is larger." : "Here that's already close to the true rate."}`,
          proof: () => { const t = (14 * drag) / (own * own), b = moving({ x: 1 }, (q) => [(-k * q.x - c * q.vx) / m, 0], (q) => q.t > t, 0.004 / drag); return -b.vx / b.x; },
        });
      }
      const A = (x0 * fast) / (fast - slow), B = (-x0 * slow) / (fast - slow);
      if (kind === 1) return asked(r, "cm", "There are two conditions at the start: the position, which is A + B, and the velocity, which has to be zero.", {
        question: `A strongly damped block is let go from rest, ${x0} cm from home. Its two rates are ${num(slow)} and ${num(fast)} per second, so x = A e^(−${lot(slow)}t) + B e^(−${num(fast)} t). How large is A, the amount of the slow part?`,
        right: { value: A, why: `A + B = ${x0}, and to start from rest you need ${lot(slow)}A + ${num(fast)} B = 0. That gives A = ${x0} × ${num(fast)} / (${num(fast)} − ${num(slow)}) = ${num(A)} cm.` },
        wrong: [
          { value: x0, why: "That would be the slow part alone, and the block would already be moving at the first moment. It takes a little of the quick part to start from rest.", mistake: "one-part-only" },
          { value: x0 / 2, why: "Equal amounts give the right position but not the right velocity. The quick part has to be smaller.", mistake: "one-part-only", work: [`${x0} / 2 = ${num(x0 / 2)} cm`] },
          { value: -B, why: "That's the amount of the quick part, without its sign. There's always more of the slow one.", mistake: "quick-one-decides", work: [`${x0} × ${num(slow)} / (${num(fast)} − ${num(slow)}) = ${num(-B)} cm`] },
        ],
        solution: [`The position at the start gives A + B = ${x0}.`, `The velocity at the start is −${lot(slow)}A − ${num(fast)} B = 0, so B = −${lot(slow)}A / ${num(fast)}.`, `Put that into the first equation: A × (1 − ${num(slow)} / ${num(fast)}) = ${x0}.`, `A = ${x0} × ${num(fast)} / ${num(fast - slow)} = ${num(A)} cm, and B = ${num(B)} cm.`],
        sense: `Together they make ${x0} cm. A is more than that, and at the start the quick part takes off the extra.`,
        proof: () => { const t = 6 / slow, q = follow({ x: x0 }, own, drag, t, undefined, 1500); return q.x * exp(slow * t); },
      });
      const times = r.pick([1.5, 2, 2.5, 3, 4]), d2 = drag * times, s2 = d2 / 2 - sqrt((d2 * d2) / 4 - own * own);
      return asked(r, "times as long", "Find the slow rate before and after. The slow one is all that matters.", {
        question: `${thing} has ω₀ = ${num(own)} and γ = ${num(drag)}, both per second, and creeps home. Someone makes the drag ${fold(times)} as strong. How many times as long does the slow part take now?`,
        right: { value: slow / s2, why: `Before, the slow rate was ${num(slow)} per second. Now it's ${num(d2 / 2, 5)} − √(${num((d2 * d2) / 4, 6)} − ${num(own * own, 5)}) = ${num(s2)}, so it takes ${num(slow / s2)} times as long.` },
        wrong: [
          { value: s2 / slow, why: "You divided the wrong way around. More drag makes the creeping slower, so it takes longer.", mistake: "more-drag-is-quicker", work: [`${num(s2)} / ${num(slow)} = ${num(s2 / slow)}`] },
          { value: (d2 / 2 + sqrt((d2 * d2) / 4 - own * own)) / fast, why: "You compared the quick parts. They do get quicker, but nobody's waiting for them.", mistake: "quick-one-decides", work: [`${num(d2 / 2 + sqrt((d2 * d2) / 4 - own * own))} / ${num(fast)} = ${num((d2 / 2 + sqrt((d2 * d2) / 4 - own * own)) / fast)}`] },
          { value: 1, why: "The spring is the same, but with more drag its pull is used up at a lower speed.", mistake: "drag-left-out" },
        ],
        solution: [`Before, the root is √(${num(half * half)} − ${num(own * own)}) = ${num(root)}, so the slow rate is ${num(half)} − ${num(root)} = ${num(slow)} per second.`, `Now γ = ${num(d2, 5)} and γ/2 = ${num(d2 / 2, 5)}. The root is √(${num((d2 * d2) / 4, 6)} − ${num(own * own, 5)}) = ${num(sqrt((d2 * d2) / 4 - own * own), 5)}.`, `So the slow rate is ${num(d2 / 2, 5)} − ${num(sqrt((d2 * d2) / 4 - own * own), 5)} = ${num(s2, 3)} per second.`, `It takes ${num(slow)} / ${num(s2)} = ${num(slow / s2)} times as long.`],
        sense: `For very strong drag the slow rate is ω₀²/γ, so ${fold(times)} the drag would mean ${fold(times)} as long. ${slow / s2 > times * 1.02 ? "Near critical damping the change is even bigger." : "Here it's just about that."}`,
        proof: () => lateRate(own, drag) / lateRate(own, d2),
      });
    }
    const kind = r.int(0, 2), x0 = r.pick([4, 5, 6, 8, 10, 12, 20]);
    if (kind === 0) {
      if (slow < 0.35) return null;
      const t = round(r.pick([0.5, 1, 1.5, 2]) / slow, 2), A = (x0 * fast) / (fast - slow), B = (-x0 * slow) / (fast - slow), x = A * exp(-slow * t) + B * exp(-fast * t);
      return asked(r, "cm", "Find the two rates, and then the mixture that starts at rest in the right place. Which part is still there at that time?", {
        question: `${thing} has ω₀ = ${num(own)} and γ = ${num(drag)}, both per second. It's let go from rest ${x0} cm from home. How far from home is it after ${many(t, "second")}?`,
        right: { value: x, why: `The rates are ${num(slow)} and ${num(fast)}, and x = ${num(A)} e^(−${num(slow * t)}) − ${lot(-B)}e^(−${num(fast * t)}) = ${num(x)} cm.` },
        wrong: [
          { value: x0 * exp(-slow * t), why: "You put the whole start into the slow part. Then it would already be moving when you let go. From rest it takes a moment to get going, so it lags behind.", mistake: "one-part-only", work: [`${x0} × e^(−${num(slow * t)}) = ${num(x0 * exp(-slow * t))} cm`] },
          { value: x0 * exp(-half * t), why: "You let it fade with γ/2. But the root splits that into two rates, and the slower one is the one that lasts.", mistake: "stopped-early", work: [`${x0} × e^(−${num(half * t)}) = ${num(x0 * exp(-half * t))} cm`] },
          { value: x0 * exp(-fast * t), why: "You went by the quick part. But that one fades sooner, and the slow part is the one that lasts.", mistake: "quick-one-decides", work: [`${x0} × e^(−${num(fast * t)}) = ${num(x0 * exp(-fast * t))} cm`] },
        ].filter((w) => w.value > 1e-4),
        solution: [`The root is √(${num(half * half)} − ${num(own * own)}) = ${num(root)}, so the rates are ${num(slow)} and ${num(fast)} per second.`, `From rest: A + B = ${x0} and ${lot(slow)}A + ${num(fast)} B = 0. So A = ${num(A)} and B = ${num(B)}.`, `After ${num(t)} s the slow part is ${num(A)} × e^(−${num(slow * t)}) = ${num(A * exp(-slow * t))} cm.`, `The quick part is ${num(-B)} × e^(−${num(fast * t)}) = ${num(-B * exp(-fast * t))} cm, and you subtract that.`, `That leaves ${num(x)} cm.`],
        sense: "The quick part matters most at the first moment, and less and less after that.",
        proof: () => follow({ x: x0 }, own, drag, t, undefined, 1500).x,
      });
    }
    if (kind === 1 && fast * x0 > 400) return null;
    if (kind === 1) return asked(r, "cm/s", "Write the start with the quick part only: x = B e^(−fast rate × t). What speed goes with that at t = 0?", {
      question: `${thing} has ω₀ = ${num(own)} and γ = ${num(drag)}, both per second, and is held ${x0} cm from home. You want to get rid of the slow part completely by shoving it toward home as you let go. How fast does the shove have to be?`,
      right: { value: fast * x0, why: `Only the quick part can be there, so x = ${x0} e^(−${num(fast)} t). Its speed at the start is ${num(fast)} × ${x0} = ${num(fast * x0)} cm/s toward home.` },
      wrong: [
        { value: slow * x0, why: "This speed gives you the slow part alone, which is exactly the one you want to avoid.", mistake: "quick-one-decides", work: [`${num(slow)} × ${x0} = ${num(slow * x0)} cm/s`] },
        { value: own * x0, why: `That's the top speed of a swing of ${x0} cm without drag. But nothing swings here.`, mistake: "drag-left-out", work: [`${num(own)} × ${x0} = ${num(own * x0)} cm/s`] },
        { value: half * x0, why: "That goes with γ/2 alone. For the quick rate you have to add the root.", mistake: "one-part-only", work: [`${num(half)} × ${x0} = ${num(half * x0)} cm/s`] },
      ],
      solution: [`The root is √(${num(half * half)} − ${num(own * own)}) = ${num(root)}, so the rates are ${num(slow)} and ${num(fast)} per second.`, `Without the slow part the motion is x = ${x0} e^(−${num(fast)} t), and that starts in the right place.`, `At the start its speed is ${num(fast)} per second times ${x0} cm, toward home, which is ${num(fast * x0)} cm/s.`],
      sense: "With a little less, some of the slow part stays. With a little more, it shoots past home and creeps back from the other side.",
      // Shove harder and harder until it neither stays behind nor goes past.
      proof: () => solve((v) => { const b = follow({ x: x0, vx: -v }, own, drag, 8 / fast, undefined, 800); return b.x + b.vx / fast; }, 0, 3 * fast * x0),
    });
    const w0 = r.pick([1, 2, 3, 4, 5]), t = round(r.pick([1, 1.5, 2, 2.5, 3]) / w0, 2), v0 = r.chance(0.6) ? 0 : r.pick([5, 10, 20]), B = v0 + w0 * x0, x = (x0 + B * t) * exp(-w0 * t);
    return asked(r, "cm", "At critical damping x = (A + B t) e^(−γ t/2). A is the starting position, and B gets the velocity right.", {
      question: `${r.pick(["A door closer", "The lid of a piano", "A gate with a damper", "The pan of a scale"])} is set exactly to critical damping: ω₀ = ${w0} and γ = ${2 * w0}, both per second. It starts ${x0} cm from home, ${v0 ? `moving outward at ${v0} cm/s` : "at rest"}. How far from home is it after ${many(t, "second")}?`,
      right: { value: x, why: `x = (${x0} + ${num(B)} t) e^(−${lot(w0)}t), and at t = ${num(t)} that's ${num(x0 + B * t)} × ${num(exp(-w0 * t))} = ${num(x)} cm.` },
      wrong: [
        { value: x0 * exp(-w0 * t), why: "You left out the part with B t. Without that part it would already be moving toward home when you let go.", mistake: "one-part-only", work: [`${x0} × e^(−${num(w0 * t)}) = ${num(x0 * exp(-w0 * t))} cm`] },
        { value: (x0 + (v0 + 2 * w0 * x0) * t) * exp(-2 * w0 * t), why: "You used the whole γ. At critical damping the motion goes with γ/2, which is ω₀.", mistake: "whole-gamma", work: [`e^(−${num(2 * w0 * t)}) = ${num(exp(-2 * w0 * t))}`] },
        v0 ? { value: (x0 + v0 * t) * exp(-w0 * t), why: "You used the starting velocity as B. But the fading gives a velocity too, and B has to make up for it.", mistake: "one-part-only", work: [`(${x0} + ${v0} × ${num(t)}) × ${num(exp(-w0 * t))} = ${num((x0 + v0 * t) * exp(-w0 * t))} cm`] }
          : { value: x0 + B * t, why: "You left out the fading factor. Without it, the distance would just keep growing.", mistake: "drag-left-out", work: [`${x0} + ${num(B)} × ${num(t)} = ${num(x0 + B * t)} cm`] },
      ],
      solution: [`At critical damping both rates are γ/2 = ${w0} per second, and the motion is x = (A + B t) e^(−γ t/2).`, `At t = 0 that's just A, so A = ${x0} cm.`, `The velocity at the start is B − ${w0} × A, and it has to be ${v0 || "zero"}. So B = ${v0 ? `${v0} + ` : ""}${w0} × ${x0} = ${num(B)}.`, `At t = ${num(t)}: (${x0} + ${num(B)} × ${num(t)}) × e^(−${num(w0 * t)}) = ${num(x0 + B * t)} × ${num(exp(-w0 * t))} = ${num(x)} cm.`],
      sense: v0 ? "It goes a little farther out first. Then it comes home and never crosses, because the bracket never gets to zero." : "It never crosses home, and with any other drag it would either cross or take longer.",
      proof: () => follow({ x: x0, vx: v0 }, w0, 2 * w0, t, undefined, 1500).x,
    });
  },
};

/** What a block does when it is let go, in the words of a choice. */
const DOES = {
  swings: "It swings through the middle and back, smaller each time",
  critical: "It comes home as fast as it can without crossing the middle",
  creeps: "It creeps home without crossing, slower than it has to",
} as const;

const dragSituations = fromCases({
  1: [
    (r) => {
      const [own, drag, does] = r.pick([[4, 6, "swings"], [5, 8, "swings"], [3, 5, "swings"], [10, 14, "swings"], [6, 9, "swings"], [4, 8, "critical"], [3, 6, "critical"], [5, 10, "critical"], [4, 12, "creeps"], [2, 6, "creeps"], [5, 16, "creeps"], [1, 4, "creeps"]] as const);
      const half = drag / 2;
      const others = (Object.keys(DOES) as (keyof typeof DOES)[]).filter((k) => k !== does);
      const reason: Record<keyof typeof DOES, [string, string]> = {
        swings: [`γ/2 = ${num(half)} is less than ω₀ = ${own}, so the root is imaginary. That makes the arrow turn, and turning means swinging.`, `It would swing if γ/2 were less than ω₀ = ${own}. But γ/2 is ${num(half)}, so there's too much drag for that.`],
        critical: [`γ/2 = ${num(half)} is exactly ω₀. That makes the number under the root zero, which is critical damping.`, `That happens when γ/2 is exactly ω₀. Here γ/2 is ${num(half)} and ω₀ is ${own}.${does === "creeps" ? " Drag beyond the critical amount only makes it slower." : ""}`],
        creeps: [`γ/2 = ${num(half)} is more than ω₀ = ${own}. Both rates are real, so nothing turns, and the slow one makes it creep.`, `You compared γ = ${drag} with ω₀ = ${own}. But the test needs half of γ, and that's ${num(half)}.`],
      };
      return {
        question: `A block has ω₀ = ${own} and γ = ${drag}, both per second. You pull it aside and let go from rest. What does it do?`,
        right: [DOES[does], reason[does][0]],
        wrong: others.map((k): [string, string, string] => [DOES[k], reason[k][1], k === "swings" ? "drag-left-out" : does === "creeps" ? "more-drag-is-quicker" : "whole-gamma"]),
        solution: [`To see whether it can swing, compare γ/2 with ω₀.`, `Here γ/2 = ${num(half)} and ω₀ = ${own}.`, does === "swings" ? `${num(half)} is less than ${own}, so it swings, though it may die away quickly.` : does === "critical" ? "They're equal, so this is critical damping. It doesn't cross, and it doesn't take longer than it has to." : `${num(half)} is more than ${own}, so it can't swing. It creeps home.`],
        sense: does === "swings" ? `Between γ = ${own} and γ = ${2 * own} there's a lot of drag, and it still overshoots a little.` : `The damping is critical at γ = 2 ω₀ = ${2 * own}.`,
        because: does === "swings" ? `The frequency √(${own}² − ${num(half)}²) = ${num(sqrt(own * own - half * half))} is a real number, so the block really does swing.` : does === "critical" ? "The two rates in the formula become one and the same number, and that happens only at critical damping." : `The two rates ${num(half - sqrt(half * half - own * own))} and ${num(half + sqrt(half * half - own * own))} are both real, so there's nothing that turns.`,
      };
    },
    (r) => {
      const [thing, job] = r.pick([["a bathroom scale", "show your weight as soon as you step on it"], ["the needle of a voltmeter", "settle on the number quickly"], ["the lid of a toilet that closes by itself", "shut without a bang"], ["the arm that places a chip on a circuit board", "stop right over the spot at once"], ["the flap of a cat door", "hang still again soon after the cat has gone through"], ["the front fork of a bicycle", "take a bump without bouncing afterward"]] as const);
      return {
        question: `You're building ${thing}. It has a spring in it, and it should ${job}. How much drag do you give it?`,
        right: ["About the critical amount", "That brings it to rest as quickly as possible, with hardly any overshoot."],
        wrong: [["As much as possible, so that nothing can swing", "Then it would creep. Once you're past critical, any extra drag makes it slower.", "more-drag-is-quicker"], ["As little as possible, so that it moves freely", "Then it would swing around the right place for a long time. Only the drag can bring it to rest.", "drag-left-out"]],
        solution: ["Its job is to come to rest, and soon.", "With little drag it swings back and forth, and with a lot of drag it creeps.", "In between, near γ/2 = ω₀, it's quickest."],
        sense: "Many scales are set a little below critical, at about 0.7 of it, because allowing a tiny overshoot makes them faster.",
        because: "Imagine both extremes. With no drag it never stops, and with endless drag it never arrives. So the best amount has to be somewhere in between.",
      };
    },
    (r) => {
      const [thing, why] = r.pick([["a tuning fork", "It's there to give a pure tone for a long time"], ["the pendulum of a clock", "It has to keep swinging for years on tiny kicks"], ["a church bell", "You want to hear it for a long time after each stroke"], ["the bar of a xylophone", "Its tone comes from ringing on after the blow"], ["the quartz crystal of a watch", "It counts the seconds by its vibrations"], ["the string of a harp", "Once you've plucked it, nothing feeds it any more"]] as const);
      return {
        question: `How much drag do you want in ${thing}?`,
        right: ["As little as possible", `${why}, so it should lose only a tiny share in each vibration.`],
        wrong: [["About the critical amount, to keep it under control", "Then it wouldn't vibrate at all. It would just go back to rest, without a tone.", "drag-steadies"], ["A good deal, so that it vibrates evenly", "Drag doesn't make a vibration even. It only makes it shorter.", "drag-steadies"]],
        solution: [`Ask what it's for. ${why}.`, "Drag takes a share of the energy in every vibration, and that doesn't help here at all.", "So the less drag, the better, which means a high Q."],
        sense: "Wrap it in cloth, and you'll notice right away what drag does to it.",
        because: "It has to go through a great many vibrations, and with a high Q each one is almost the same as the one before.",
      };
    },
  ],
  2: [
    (r) => {
      const [thing, secs] = r.pick([["A glass door", 20], ["A garden gate", 25], ["The door of a meeting room", 15], ["A heavy fire door", 30], ["The lid of a large chest", 12]] as const);
      return {
        question: `${thing} has a closer with a spring and a damper. It takes ${secs} seconds to creep shut, and it never swings past the frame. You want it to close sooner, without a bang. What do you do?`,
        right: ["Turn the drag down, but not below critical", "It creeps, so it has too much drag. With less, the spring can bring it home sooner."],
        wrong: [["Turn the drag up, so that it stops sooner", "Stopping isn't the problem. It has to get there first, and the drag is holding it back on the way.", "more-drag-is-quicker"], ["Make it heavier, so that it falls shut with more force", "On the same spring, a heavier one gets going more slowly. It's the drag that makes it creep.", "catches-the-eye"]],
        solution: ["It creeps home and never overshoots, so the drag is above critical.", "Then the slow part decides, and it fades at a rate of about ω₀²/γ.", "Less drag makes this rate larger. Just stop before it begins to swing through."],
        sense: "The little screw on a door closer does exactly this. It opens the way for the oil.",
        because: "Take the oil out completely, and the door slams right away. So somewhere between a lot of drag and none, it has to get quicker.",
      };
    },
    (r) => {
      const [thing, shows] = r.pick([["A car", "After every bump it bounces up and down four or five times"], ["A mountain bike", "After every root the front keeps bouncing"], ["The seat of a tractor", "After every hole the driver keeps bobbing up and down"], ["A baby carriage", "After every curb it rocks for a while"]] as const);
      return {
        question: `${thing} rides on springs and dampers. ${shows}. What's wrong?`,
        right: ["The dampers have become too weak", "It keeps bouncing because too little energy is taken out in each swing."],
        wrong: [["It's too heavy", "More weight makes the bouncing slower and a little longer. But good dampers end it after about one swing, even with a full load.", "catches-the-eye"], ["Nothing, every spring has to bounce that often", "A spring alone would, and for much longer. But the dampers are there to end it after one swing.", "drag-left-out"]],
        solution: ["It bounces, so the damping is below critical, and far below.", "How many times it bounces depends on what share of the energy each bounce loses.", "Taking that share is the dampers' job, so they must be worn out or empty."],
        sense: "For a quick test, press it down hard and let go. It should come up once and stay there.",
        because: "If you put new dampers on it and keep the same springs, the bouncing ends. The dampers are all you've changed.",
      };
    },
    (r) => {
      const [change, does, how, wrongWhy, mistake] = r.pick([
        ["You put a second block on top, so that there's more mass", "swings", "The critical amount 2 √(k m) has grown, but the damper gives the same as before. So now it's too little.", "Heavier does mean slower, but not calmer. A heavy block has more motion for the damper to take away.", "catches-the-eye"],
        ["You put in a stiffer spring", "swings", "The critical amount 2 √(k m) has grown with k, but the damper gives the same as before. So now it's too little.", "A stiffer spring brings it home faster, too fast for this damper to stop it there.", "catches-the-eye"],
        ["You put in a softer spring", "creeps", "The critical amount 2 √(k m) has shrunk, but the damper gives the same as before. So now it's too much.", "A softer spring doesn't pull as hard, so against the same damper it can't make the block shoot through.", "drag-left-out"],
        ["You take half of the mass away", "creeps", "The critical amount 2 √(k m) has shrunk, but the damper gives the same as before. So now it's too much.", "On a free spring, lighter does mean livelier. But a light block has less motion to carry it through against the damper.", "drag-left-out"],
        ["The oil in the damper gets cold and thick", "creeps", "The drag has grown, but the critical amount hasn't. So now it's too much.", "Thicker oil can only hold it back more. It can't make it move.", "drag-left-out"],
        ["Some of the oil leaks out of the damper", "swings", "The drag has dropped, but the critical amount hasn't. So now it's too little.", "Less drag can't make it slower. It lets more of the motion through.", "more-drag-is-quicker"],
      ] as const);
      const other = does === "swings" ? "creeps" : "swings";
      return {
        question: `A block on a spring is set exactly to critical damping. ${change}, and everything else stays the same. What happens now when you let the block go?`,
        right: [DOES[does], how],
        wrong: [[DOES.critical, "Critical damping doesn't depend on the damper alone. It's a balance between the drag, the spring and the mass, and one of them has changed.", "one-part-only"], [DOES[other], wrongWhy, mistake]],
        solution: ["Critical means γ/2 = ω₀. With γ = c/m and ω₀ = √(k/m), that's c = 2 √(k m).", how, does === "swings" ? "Below critical, it overshoots." : "Above critical, it creeps."],
        sense: "That's why a scale that settles quickly when it's empty can swing under a heavy pot.",
        because: does === "swings" ? "Imagine going further the same way. With a huge mass, a very stiff spring or no oil at all, it would swing for a long time. So the first step already leads that way." : "Imagine going further the same way. With hardly any spring, hardly any mass or oil like tar, it would barely move. So the first step already leads that way.",
      };
    },
  ],
  3: [
    (r) => {
      const [thing, over] = r.pick([["a kitchen scale", "a little past the right number"], ["a pressure meter", "a little past the right value"], ["the arm of a disk drive", "a little past its track"], ["a camera turned by a motor", "a little past its goal"]] as const);
      return {
        question: `Many instruments are set to about 0.7 of critical damping, not to 1. Take ${thing}. What do you gain by that?`,
        right: ["It gets there sooner, and overshoots by only about 5 percent", "Below critical there's less drag to hold it back on the way, and at 0.7 the overshoot is still small."],
        wrong: [["Nothing, critical damping is always the quickest", "Critical is the quickest you can get without any overshoot. If you allow a small one, less drag gets there earlier.", "more-drag-is-quicker"], ["It's steadier, because the drag is matched to its weight", "Its weight isn't the reason for choosing 0.7. What matters is the balance between arriving quickly and overshooting only a little.", "catches-the-eye"]],
        solution: ["At 1 it doesn't overshoot, but it's held back the whole way, and the last bit takes a long time.", "At 0.7 it arrives sooner, with some speed left.", `That carries it ${over}, by about 5 percent of the distance it came, and then it's practically over.`],
        sense: "On the graph in the lesson, the curve for 0.7 crosses the middle while the critical one still has a sixth of the way to go.",
        because: "The overshoot is e^(−π × 0.7/√(1 − 0.49)), which is 0.046. After a full turn only 0.2 percent is left, so nobody sees a second swing.",
      };
    },
    (r) => {
      const thing = r.pick(["A plunger in thick oil", "A strongly damped gate", "A block in syrup", "A needle in heavy oil"]);
      return {
        question: `${thing} is far above critical damping. You pull it aside and shove it hard toward the middle. How many times can it cross the middle?`,
        right: ["Once at most", "The motion is a sum of two fading parts. That sum can be zero at one single moment, and never again."],
        wrong: [["Never, whatever you do", "That's true if you let it go from rest. But a hard shove can carry it through before the drag has swallowed the speed.", "one-part-only"], ["As often as you like, if you shove it hard enough", "A harder shove changes how far it goes, not what kind of motion it is. After crossing, it creeps back from the other side.", "catches-the-eye"]],
        solution: ["Above critical damping the motion is x = A e^(−slow rate × t) + B e^(−fast rate × t).", "It's zero when the two parts are equal and opposite. Since the quick part keeps shrinking compared with the slow one, that can happen only once.", "After that, the slow part wins, and it never changes its sign."],
        sense: "To swing, you need something that turns, which takes an imaginary root. There isn't one here.",
        because: "Once it's through, it comes to a stop somewhere on the far side. From there it starts from rest, and from rest it doesn't cross.",
      };
    },
    (r) => {
      const k = r.pick([2, 3, 4]), thing = r.pick(["A critically damped gate", "A critically damped scale", "A critically damped block"]);
      return {
        question: `${thing} is let go from rest and takes 3 seconds to get down to a tenth of its starting distance. Next time you pull it ${fold(k)} as far. What happens?`,
        right: ["It takes the same 3 seconds to a tenth, and doesn't overshoot", `The law is linear. At every moment the distance is ${fold(k)} as large, and the times stay the same.`],
        wrong: [["It shoots through the middle, because it comes back faster", `It does come back ${fold(k)} as fast. But then the drag is ${fold(k)} as strong too, and stops it at the same place.`, "catches-the-eye"], [`It takes ${num(3 * k)} seconds, because it has ${fold(k)} as far to go`, "It has farther to go, but its speed is larger by the same factor.", "catches-the-eye"]],
        solution: ["In a + γ v + ω₀² x = 0, nothing is squared.", `So if x solves it, ${k} times x solves it as well. It's the same curve, only taller.`, "The times stay the same, and if a curve never crosses the middle, stretching it won't make it cross."],
        sense: "In the same way, a loud bell takes as long to fade as a soft one.",
        because: "Whether it crosses depends on γ/2 and ω₀, and the starting distance isn't in either of them.",
      };
    },
    (r) => {
      const [place, thing] = r.pick([["In a cold winter", "an outdoor door closer"], ["In the cold hold of a ship", "the damper of a hatch"], ["On a mountain at night", "the damper of a telescope's cover"]] as const);
      return {
        question: `${place}, the oil in ${thing} gets four times as thick. When it was warm, it was set close to critical. How does that change the time it takes to close?`,
        right: ["It takes several times as long", "It's now far above critical. The slow part fades at about ω₀²/γ, so with about four times the drag it creeps for a very long time."],
        wrong: [["It closes sooner, because more drag ends the motion sooner", "More drag ends a swing sooner. But this doesn't swing any more. It has to be pulled home through thick oil.", "more-drag-is-quicker"], ["It takes just as long, because the spring is the same", "The spring pulls as before, but in thick oil the same pull gives a much lower speed.", "drag-left-out"]],
        solution: ["At first γ = 2 ω₀, and both rates are ω₀.", "With four times the drag, γ/2 is 4 ω₀. The slow rate is 4 ω₀ − √(16 − 1) ω₀ = 0.127 ω₀.", "That's about 8 times slower than before. But the critical motion also needs a moment to get going, so in the end it takes about 5 times as long."],
        sense: "That's why good door closers have a valve that opens wider in the cold.",
        because: "In thick oil the speed is the pull divided by the drag. The same pull against four times the drag gives a quarter of the speed at every point.",
      };
    },
  ],
});

const howMuchDrag: Idea = {
  id: "how-much-drag", name: "Swing, stop, or creep", concept: true,
  spot: "You have to choose the drag for something, say what it will do, or explain why more drag didn't help.",
  teach: [
    "When a block comes home, the spring is speeding it up and the drag is slowing it down. If the drag takes too little, the block arrives with speed to spare and shoots through. If the drag takes too much, the block never gets up any speed, and it crawls. In between there's one amount that gets it home as fast as possible without shooting through.",
    "That amount is easy to find, because it's where γ/2 = ω₀. For a block, γ is c/m and ω₀ is √(k/m), so the critical damper has c = 2 √(k m). For 2 kg on 50 N/m that's 2 × √100 = 20 N for each meter per second. In a circuit it's R = 2 √(L/C).",
    "So critical damping doesn't depend on the damper alone. It's a balance of three things. If you make the block heavier or the spring stiffer, it needs more drag, and what was just right is now too little.",
    "Which side you want to be on depends on the job. A bell, a clock or a string should keep going, so it wants as little drag as it can get. A door, a scale or a car should come to rest, so it wants to be near critical.",
  ],
  see: {
    demo: { module: "oscillator", params: { springConstant: 25, mass: 1, damping: 10, displacement: 0.6 }, sliders: ["mass", "springConstant", "damping"] },
    guess: "This block is exactly critical: 2 × √(25 × 1) = 10. Now make it heavier, 4 kg, and change nothing else. A heavy block is slow. Will it creep home, stop neatly as before, or swing through?",
    saw: "It swings through, to about 10 cm on the other side. For 4 kg the critical damping would be 2 × √100 = 20, and it has only half of that. Try 20, and it stops neatly again.",
  },
  plan: [
    "What's the job, to keep ringing or to come to rest?",
    "Compare γ/2 with ω₀. If it's less, it swings. If it's more, it creeps. If they're equal, it's critical.",
    "For a block, critical is at c = 2 √(k m). For a circuit, it's at R = 2 √(L/C).",
    "If something changes, ask how the critical amount changes, not only how the drag does.",
  ],
  say: {
    ask: "Why aren't the shock absorbers of a car made as strong as possible?",
    points: ["They're there to end the bouncing", "Up to a point, more drag ends it sooner", "Beyond critical, the springs can bring the car back only slowly", "A very strong damper is almost a rigid rod, and every bump would go straight into the car"],
    model: "They have to take the bouncing out, so some drag is good. But with too much of it, the spring can only push the wheel back slowly, and it isn't in place yet when the next bump comes. A very strong damper hardly gives way at all, so you'd feel every stone in the road, as if the car had no springs. So you choose the drag below or near the critical amount, somewhere between bouncing and banging.",
  },
  step: "The quickest way to stop",
  make: (r, level) => {
    if (level === 1 || !r.chance(0.35)) return dragSituations(r, level);
    if (level === 2) {
      const [m, k] = r.pick([[1, 25], [2, 50], [2, 200], [4, 100], [0.5, 200], [0.5, 50], [5, 500], [10, 1000], [20, 500], [4, 400], [8, 200], [3, 300], [2, 800], [5, 2000]] as const), c = 2 * sqrt(k * m), thing = r.pick(m <= 2 ? ["The pan of a scale", "A machine part", "A small cupboard door"] : ["A door", "A gate", "A seat on springs", "A machine part"]);
      return asked(r, "N for each m/s", "Critical means γ/2 = ω₀, with γ = c/m and ω₀ = √(k/m).", {
        question: `${thing} moves like ${m === 8 ? "an" : "a"} ${m} kg block on a spring of ${num(k)} N/m. The damper pulls back with c newtons for each meter per second. How large does c have to be for critical damping?`,
        right: { value: c, why: `γ/2 = ω₀ means c = 2 √(k m) = 2 × √(${num(k)} × ${m}) = 2 × ${num(sqrt(k * m))} = ${num(c)}.` },
        wrong: [
          { value: c / 2, why: "You set γ equal to ω₀. But critical damping is where half of γ equals ω₀.", mistake: "whole-gamma", work: [`c/${m} = ${num(sqrt(k / m))}`, `c = ${num(c / 2)}`] },
          { value: 2 * sqrt(k / m), why: "That's γ, the drag on each kilogram. Multiply it by the mass to get c.", mistake: "stopped-early", work: [`2 × √(${num(k)} / ${m}) = ${num(2 * sqrt(k / m))}`] },
          { value: 2 * k * m, why: "You left out the root.", mistake: "stopped-early", work: [`2 × ${num(k)} × ${m} = ${num(2 * k * m)}`] },
        ],
        solution: [`At critical damping γ/2 = ω₀, so γ = 2 ω₀.`, `ω₀ = √(${num(k)} / ${m}) = ${num(sqrt(k / m))} per second, so γ = ${num(2 * sqrt(k / m))} per second.`, `γ is c/m, so c = ${num(2 * sqrt(k / m))} × ${m} = ${num(c)}.`],
        sense: "A heavier thing or a stiffer spring needs a stronger damper.",
        // Turn the drag up until it no longer crosses the middle.
        proof: () => { const own = sqrt(k / m); return solve((q) => (moving({ x: 1 }, (b) => [(-k * b.x - q * b.vx) / m, 0], (b) => b.x < 0 || b.t > 50 / own, 0.008 / own).x < 0 ? -1 : 1), c * 0.3, c * 3); },
      });
    }
    const [L, C] = r.pick([[0.1, 10], [0.4, 10], [0.01, 1], [0.04, 1], [0.1, 0.1], [0.5, 2], [0.2, 5], [0.05, 20], [0.8, 20], [0.9, 10], [0.25, 1], [0.02, 0.5]] as const), root = sqrt(L / (C * 1e-6)), R = 2 * root;
    if (r.chance(0.5)) return asked(r, "Ω", "Critical means γ/2 = ω₀. In a circuit γ = R/L and ω₀ = 1/√(L C).", {
      question: `A coil of ${L} henry and a capacitor of ${C} millionths of a farad are in a loop with a resistor. After a jolt you want to see a single hump on the screen and no wave, and it should be over as soon as possible. How large does the resistance have to be?`,
      right: { value: R, why: `R/(2L) = 1/√(L C) gives R = 2 √(L/C) = 2 × ${num(root)} = ${num(R)} ohms.` },
      wrong: [
        { value: root, why: "You set γ equal to ω₀. But critical damping is where γ/2 equals ω₀, so it takes twice as much.", mistake: "whole-gamma", work: [`√(${L} / ${below(C * 1e-6)}) = ${num(root)}`] },
        { value: 1 / sqrt(L * C * 1e-6), why: "That's ω₀, the frequency without a resistor, in radians per second. It isn't a resistance.", mistake: "stopped-early", work: [`1 / √(${L} × ${num(C * 1e-6)}) = ${num(1 / sqrt(L * C * 1e-6))}`] },
        { value: 2 * sqrt((C * 1e-6) / L), why: "Your fraction is upside down. A larger coil is harder to stop and needs more resistance.", mistake: "upside-down", work: [`2 × √(${num(C * 1e-6)} / ${L}) = ${num(2 * sqrt((C * 1e-6) / L))}`] },
      ],
      solution: ["One hump, no wave, and as quick as possible: that's critical damping, γ/2 = ω₀.", "In a circuit γ = R/L and ω₀ = 1/√(L C). So R/(2L) = 1/√(L C).", `Solve for R: R = 2 √(L/C) = 2 × √(${L} / ${below(C * 1e-6)}) = 2 × ${num(root)} = ${num(R)} ohms.`],
      sense: "With less resistance you see a fading wave, and with more it takes longer again.",
      proof: () => { const own = 1 / sqrt(L * C * 1e-6); return solve((q) => (moving({ x: 1 }, (b) => [-(b.x / (C * 1e-6) + q * b.vx) / L, 0], (b) => b.x < 0 || b.t > 50 / own, 0.008 / own).x < 0 ? -1 : 1), R * 0.3, R * 3); },
    });
    return dragSituations(r, level);
  },
};

const startSituations = fromCases({
  1: [
    (r) => {
      const [own, push] = r.pick([[5, 3], [10, 8], [4, 6], [12, 9], [20, 25], [6, 7], [8, 5]] as const), thing = r.pick(["a block on a spring", "a heavy sign", "a long shelf", "a loose floor plate"]);
      return {
        question: `Left alone, ${thing} swings at ${own} radians per second. A machine starts to shake it at ${push} radians per second, with the same strength all the time. At what frequency does it move after a long time?`,
        right: [`At ${push} radians per second, like the machine`, "Its natural frequency belongs to the part that fades. What stays has the frequency of the push."],
        wrong: [[`At ${own} radians per second, its natural frequency`, "You do see that frequency at the beginning. But nothing feeds that part of the motion, so the drag uses it up.", "two-motions"], [`At ${num((own + push) / 2)} radians per second, in between`, "The two frequencies never melt into one. One of the motions fades, and the other one stays.", "two-motions"]],
        solution: ["The motion is a steady part plus a fading part.", `The steady part follows the push, at ${push} radians per second. The fading part has the natural frequency, ${own}.`, "After a long time only the steady part is left."],
        sense: "Your eardrum does the same. It follows every tone that arrives, whatever its natural frequency is.",
        because: "The machine does the same thing in every cycle. If the motion had a different frequency, it would meet the push differently each time, so it couldn't be steady.",
      };
    },
    (r) => {
      const [thing, a, b, long, short] = r.pick([["wine glasses of the same pitch", "The thin one", "The thick one", 6, 0.5], ["tuning forks of the same pitch", "The steel one", "The plastic one", 20, 1], ["bells of the same pitch", "The bronze one", "The tin one", 15, 1], ["swings of the same length", "The one with new bearings", "The one with rusty bearings", 60, 10]] as const);
      return {
        question: `You have two ${thing}. ${a} goes on for ${long} seconds after a tap, and ${b.charAt(0).toLowerCase()}${b.slice(1)} for ${short === 0.5 ? "half a second" : many(short, "second")}. Now you drive each of them at its natural frequency, starting from rest. Which one takes longer to reach its full size?`,
        right: [a, "What fades slowly also builds up slowly, because the same drag controls both."],
        wrong: [[b, "Its drag is strong, so its free motion fades quickly. That makes it settle quickly as well.", "best-of-both"], ["Both take equally long, if the push is the same", "The strength of the push decides how large it gets in the end. How long that takes depends on the drag.", "catches-the-eye"]],
        solution: ["At the start, the motion is the steady part plus a fading one.", "It reaches its full size when the fading part is gone.", `That takes longer for the one that rings longer: ${a.charAt(0).toLowerCase()}${a.slice(1)}.`],
        sense: "In return it gets much larger in the end, because it keeps collecting energy for longer.",
        because: "Think of the energy as money. The one that loses a smaller share ends up holding much more, and it takes more cycles to save up that much.",
      };
    },
    (r) => {
      const [thing, act] = r.pick([["A guitar string", "you pluck it"], ["A child on a swing", "you give one push and walk away"], ["A bridge", "one heavy truck drives over it"], ["A circuit with a coil and a capacitor", "it gets one short jolt"], ["A wine glass", "you flick it with a fingernail"]] as const);
      return {
        question: `${thing} is at rest, and then ${act}. After that nothing pushes any more. At what frequency does it move?`,
        right: ["At its natural frequency, while it dies away", "With no push there's no steady part. All that's left is the free motion, and that fades."],
        wrong: [["At whatever frequency the push had", "A single push has no frequency that could go on. And once nothing is pushing, nothing can force one.", "two-motions"], ["At its natural frequency, never getting smaller", "The frequency is right. But the drag takes a share of the energy in each swing.", "drag-left-out"]],
        solution: ["Nothing is pushing any more, so there's no steady part.", "What's left is the free motion, and that has the natural frequency.", "The drag makes it smaller all the time."],
        sense: "That's why a glass always gives the same note, however you strike it.",
        because: "From that moment on, only the spring, the mass and the drag act, and none of them knows how it was started.",
      };
    },
  ],
  2: [
    (r) => {
      const [who, thing, change] = r.pick([["An engineer", "a radio filter", "speech sounds dull, because its quick changes are gone"], ["A builder of instruments", "a sensor for earthquakes", "two shakes in quick succession blur into one"], ["A team", "a receiver for messages in short pulses", "the pulses run into each other"], ["A student", "a filter for the tone of a drum", "the quick beats melt into one long hum"]] as const);
      return {
        question: `${who} makes ${thing} ten times as sharp, so that it picks out one frequency much better. What does that cost?`,
        right: ["It responds about ten times as slowly", `Sharp means a small γ, and the time to settle is about 1/γ. So ${change}.`],
        wrong: [["Nothing, if the parts are good enough", "Better parts don't help. The width is γ and the time is about 1/γ, so one number sets both.", "best-of-both"], ["It needs a signal ten times as strong", "It's the other way around. With a high Q it responds even more strongly to the same signal.", "catches-the-eye"]],
        solution: ["Ten times as sharp means that γ, the width of the peak, is ten times smaller.", "The time to build up and to die away goes as 1/γ, so it's ten times as long.", `Anything that changes faster than that gets smeared out: ${change}.`],
        sense: "This is true of bells, circuits and even atoms.",
        because: "To notice that a tone is slightly off, it first has to drift out of step with it, and that takes many vibrations. So a sharp ear has to be a patient one.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), other = r.pick(PEOPLE.filter((p) => p !== who)), [a, b] = r.pick([["from rest", "10 cm to the right"], ["5 cm to the left", "with a hard shove"], ["from rest", "with a kick to the left"], ["20 cm to the right", "5 cm to the left"]] as const);
      return {
        question: `${who} and ${other} have identical blocks on identical springs, with the same drag, shaken by identical machines in step. ${who} starts ${a}, and ${other} starts ${b}. What do the two motions look like after a long time?`,
        right: ["Exactly alike", "The start only decides how large the fading part is, and by then that's gone."],
        wrong: [["The one with the stronger start swings farther", "It does at the beginning. But that lead belongs to the free motion, and the drag uses it up.", "catches-the-eye"], ["They stay the same distance apart for good", "The difference between the two motions is itself a free motion, with no push behind it. So it fades.", "two-motions"]],
        solution: ["Each motion is the steady part plus a free part that fades.", "The steady part depends only on the push, and that's the same for both.", "The start affects only the free part. Once that's gone, you can't tell the two motions apart."],
        sense: "The block forgets how it was started. With weak drag it just takes longer to forget.",
        because: "Subtract the two laws of motion. The pushes cancel, so the difference obeys the law for a block that nobody pushes, and a block like that comes to rest.",
      };
    },
    (r) => {
      const [own, push] = r.pick([[2, 3], [5, 6], [10, 7], [4, 5], [12, 10], [8, 9]] as const);
      return {
        question: `A block with a natural frequency of ${own} radians per second has been shaken at ${push} radians per second for a long time. Now the machine is switched off. What does the block do?`,
        right: [`It swings on at ${own} radians per second and fades`, "Without a push only the free motion is possible, and that has the block's natural frequency."],
        wrong: [[`It swings on at ${push} radians per second and fades`, "It moved at that frequency only because the machine forced it to, and now nothing does.", "two-motions"], ["It stops at once, because nothing pushes it any more", "At that moment it has speed and a stretched spring. That energy has to go somewhere first.", "drag-left-out"]],
        solution: ["Up to now it followed the machine.", `From now on it obeys the law with no push, and any motion that does swings at the natural frequency, ${own} radians per second, and fades.`, "Its position and velocity at the moment of switching off decide how large this free motion is."],
        sense: "A window that rattles along with a truck gives its own short note once the truck has gone.",
        because: "Think of it as a new start. When the machine goes off, the block is somewhere and has some speed. Let go like that, any block swings at its natural frequency.",
      };
    },
  ],
  3: [
    (r) => {
      const [own, push] = r.pick([[10, 11], [5, 5.5], [20, 22], [10, 9], [8, 8.8]] as const);
      return {
        question: `A block with little drag is shaken from rest at a frequency close to its natural one, ${num(push)} instead of ${own} radians per second. At first it swings farther than it does in the end, then it sinks back and grows again. Why?`,
        right: ["The fading part is still there, and the two parts drift in and out of step", "At the start they cancel. A little later they point the same way and add up, and after that they're opposite again."],
        wrong: [["The machine pushes harder at the beginning, and then eases off again bit by bit", "It pushes with the same strength all the time. The extra comes from the block's own free motion.", "catches-the-eye"], ["The steady part needs time to grow", "The steady part has its full size from the first moment. It's the other part that changes, and it only gets smaller.", "two-motions"]],
        solution: ["What you see is the steady part plus the free part.", "At the start the two are equal and opposite, because the block is at rest.", `Their frequencies differ by ${many(round(Math.abs(push - own)), "radian")} per second, so after ${num(PI)} / ${num(Math.abs(push - own))} = ${num(PI / Math.abs(push - own))} seconds they're in step and add up.`, "Later they're opposite again, but by then the free part is smaller. In the end only the steady part is left."],
        sense: "Two tones that are close in pitch swell and sink in the same way.",
        because: "Imagine there's no drag at all. Then it would go on swelling and sinking forever. With drag, the same thing happens but dies out.",
      };
    },
    (r) => {
      const d = r.pick([1, 2, 4, 5, 10]), f = r.pick([400, 500, 1000, 2000]), at = many(1 / d, "second");
      return {
        question: `Two whistles sound at ${num(f)} and ${num(f + d)} vibrations a second. A circuit has to tell which of the two it hears. About how long does it have to listen, at the least?`,
        right: [`About ${at}`, `By then the two are one whole vibration apart. Before that, they're hardly different.`],
        wrong: [[`About ${num(1000 / f)} thousandths of a second, one vibration`, `After one vibration the two differ by only 1 part in ${num(f / d)}. No circuit could be sure that soon.`, "best-of-both"], ["No time at all, if the circuit is sharp enough", "The sharper it is, the longer it takes to settle. That's the price.", "best-of-both"]],
        solution: [`To tell them apart, the peak has to be narrower than about ${d === 1 ? "1 vibration" : `${d} vibrations`} a second.`, "A narrow peak means a small γ, and the time to settle goes as 1/γ.", `So it takes about one divided by the difference: 1/${d} = ${num(1 / d)} s.`],
        sense: "You can hear this yourself. Two notes that are nearly equal beat slowly, and you have to wait for a beat to notice.",
        because: `Count them. In ${at} one makes ${num(f / d)} vibrations and the other ${num(f / d + 1)}. With a shorter count you couldn't tell which was which.`,
      };
    },
    (r) => {
      const [thing, slow] = r.pick([["An atom that shines", "an atom that shines for longer"], ["A particle that shows up as a peak", "a particle that lives longer"], ["A nucleus that swallows a gamma ray", "a nucleus that takes longer to give it back"]] as const);
      return {
        question: `${thing} has a line of a certain width in frequency. What do you expect for ${slow}?`,
        right: ["A narrower line", "It fades more slowly, so its γ is smaller, and γ is the width of the line."],
        wrong: [["A broader line, because there's time for more frequencies", "More time doesn't blur the frequency. It pins it down better, because you can count more vibrations.", "best-of-both"], ["A stronger line of the same width", "The strength of a line tells you how much energy there is. The width tells you how fast it goes.", "catches-the-eye"]],
        solution: ["The energy of something left alone fades as e^(−γ t), so a long life means a small γ.", "The peak that goes with it is γ wide, measured at half its height.", "So a long life means a narrow line."],
        sense: "This is how we measure lives that are far too short for any clock: by the width of the line.",
        because: "A vibration that breaks off soon is no longer a pure tone. The shorter the piece, the more neighboring frequencies fit it as well.",
      };
    },
    (r) => {
      const [thing, scene] = r.pick([["A loudspeaker", "a note starts suddenly"], ["The needle of a meter", "the voltage is switched on"], ["A crane", "a load is picked up with a jerk"], ["A floor", "a machine is switched on"]] as const);
      return {
        question: `${thing} has weak drag, and ${scene}. How large is the free, fading part at the very first moment?`,
        right: ["Large enough that both parts together give the true start", "It's still at rest in its old place, but the steady motion alone would begin somewhere else, or already moving. The free part has to make up the whole difference."],
        wrong: [["Zero, because it only builds up later, once the push is on", "Then it would jump into the steady motion at once, and nothing with mass can do that.", "two-motions"], ["It depends only on the drag", "The drag decides how fast it goes away. How large it is at first depends on the start.", "one-part-only"]],
        solution: ["The true motion is the steady part plus a free part.", "At the first moment they have to add up to the real position and the real velocity.", "So the free part begins as exactly what's missing. That's as large as it gets, and from then on it only fades."],
        sense: "That's why you often hear a short thump when a sound begins suddenly.",
        because: "The free motion has no push behind it, and without a push nothing can grow. So it has to be there at full size from the beginning.",
      };
    },
  ],
});

const switchingOn: Idea = {
  id: "switching-on", name: "A steady part and a fading part", concept: true,
  spot: "A push has just begun or just ended, or something is supposed to be very sharp in frequency and quick at the same time.",
  teach: [
    "Step into a crowd that's walking in step. At first you still have your own rhythm, and you bump into people. After a while you're walking like everyone else. A block that's being shaken does the same. For a while you can still see its natural frequency, and in the end only that of the push.",
    "More exactly, the motion is two motions on top of each other. The steady part is there at full size from the first moment. But at that moment the block is really at rest, so there has to be a second part that's equal and opposite: +10 cm and −10 cm make 0. This second part has no push behind it, so it fades, and what you see grows from 0 to 10.",
    "It fades as e^(−γ t/2). Say you push at the natural frequency, and the free swing halves every 6 seconds. Then half of the full size is there after 6 seconds, three quarters after 12, and seven eighths after 18. What's still missing is the fading part.",
    "There's a price for this. A circuit with a small γ listens very sharply, because its peak is only γ wide. But it needs a time of about 1/γ to get going and to get rid of the past. You can't have sharp and quick at once.",
  ],
  see: {
    demo: { plot: "switchon" },
    guess: "The final size is 1. Leave the pushing frequency at 1.2 and the damping at 0.1. Does the swing climb to 1 and stay there, or does it do something else? Then set the damping to 0.3.",
    saw: "It climbs to nearly 1.5, sinks to about 0.8, rises again and only then settles, because the fading part goes in and out of step with the steady one. With a damping of 0.3 the fading part is gone sooner. The swing gets to about 1.14 and settles from there.",
  },
  plan: [
    "Split the motion into a steady part at the frequency of the push and a free part at the natural frequency.",
    "At the start, the two together have to give the true position and velocity.",
    "The free part fades as e^(−γ t/2), and after a few times 2/γ it's gone.",
    "For sharp against quick, the width is γ and the time to settle is about 1/γ.",
  ],
  say: {
    ask: "Why does a note on a big organ pipe need a moment before it's fully there?",
    points: ["At the first moment the air in the pipe is still at rest", "The steady tone would already be in full swing", "A free, fading motion makes up the difference at the start", "Only when it has faded do you hear the pure, steady tone"],
    model: "At the first moment the air in the pipe is at rest, but in the steady tone it would already be moving. So at the start there has to be a second motion on top, a free one, that just cancels the steady one. Nothing feeds it, so it fades, and as it goes, the tone comes out. A big pipe has a low frequency and loses little in each vibration, so this takes a while.",
  },
  step: "Switching on",
  make: (r, level) => {
    if (!r.chance(0.35)) return startSituations(r, level);
    if (level === 1) {
      const [thing, halves] = r.pick([["a child's swing", [20, 30, 40]], ["a block on a spring", [2, 3, 4, 5, 6, 8]], ["a hanging lamp", [10, 15, 20, 30]], ["a model bridge", [4, 5, 6, 10]]] as const), half = r.pick(halves), n = r.pick([1, 2, 2, 3]), end = r.pick(thing === "a model bridge" ? [1.6, 2, 2.4, 3.2] : [16, 24, 32, 40]), t = n * half, size = end * (1 - 0.5 ** n);
      return asked(r, "cm", "What's missing from the full size fades like a free swing. How much is still missing?", {
        question: `Left alone, ${thing} goes only half as far after every ${half} seconds. Now it's pushed from rest, exactly at its natural frequency, and in the end it will go ${end} cm to each side. How far to each side does it go after ${t} seconds?`,
        right: { value: size, why: `What's missing is the fading part. After ${n === 1 ? "one halving" : `${n} halvings`} it's ${num(end * 0.5 ** n)} cm, so the swing has reached ${end} − ${num(end * 0.5 ** n)} = ${num(size)} cm.` },
        wrong: [
          { value: end, why: `That's the size in the end. After ${t} seconds the fading part isn't gone yet.`, mistake: "two-motions" },
          ...(n > 1 ? [
            { value: end * 0.5 ** n, why: "That's how much is still missing. The swing is growing, not fading.", mistake: "two-motions", work: [`${end} halved ${n === 1 ? "once" : fold(n)} is ${num(end * 0.5 ** n)} cm`] },
            { value: end / 2, why: `That's after the first ${half} seconds. After that, what's missing halves again.`, mistake: "stopped-early", work: [`${end} / 2 = ${num(end / 2)} cm`] },
          ] : [{ value: 0.75 * end, why: "You took a quarter for what's missing. That's the factor for the energy. The size has only halved.", mistake: "size-for-energy", work: [`${end} − ${num(end / 4)} = ${num(0.75 * end)} cm`] }]),
        ],
        solution: ["The motion is the steady part, at its full size, plus a free part that cancels it at the start.", `The free part halves every ${half} seconds. In ${t} seconds that happens ${n === 1 ? "once" : fold(n)}, so it's down from ${end} to ${num(end * 0.5 ** n)} cm.`, `What you see is the rest: ${end} − ${num(end * 0.5 ** n)} = ${num(size)} cm.`],
        sense: "It grows quickly at first and then more and more slowly, just as a free swing fades.",
        proof: () => { const drag = (2 * Math.LN2) / half, own = 200 * drag, b = follow({}, own, drag, t, (q) => drag * own * cos(own * q), 100); return end * reach(b, own); },
      });
    }
    if (level === 2) {
      const drag = r.pick([0.1, 0.2, 0.4, 0.5, 1, 2]), [p, tell] = r.pick([[0.1, "a tenth"], [0.05, "a twentieth"], [0.02, "a fiftieth"], [0.01, "a hundredth"]] as const), t = (2 * -Math.log(p)) / drag, thing = r.pick(["You start to shake a shelf", "A machine begins to rock a floor", "A motor starts to shake a sieve", "A signal arrives at a circuit"]);
      return asked(r, "s", `The free part fades as e^(−γ t/2). When does that equal ${num(p)}?`, {
        question: `${thing} at a steady frequency. The drag is γ = ${drag} per second. At first a free part spoils the steady motion. After how many seconds is that free part down to ${tell} of its starting size?`,
        right: { value: t, why: `e^(−γ t/2) = ${num(p)} when γ t/2 = ${num(-Math.log(p))}. So t = 2 × ${num(-Math.log(p))} / ${drag} = ${num(t)} s.` },
        wrong: [
          { value: t / 2, why: "That's when its energy is down that far. The size fades with γ/2 and takes twice as long.", mistake: "whole-gamma", work: [`${num(-Math.log(p))} / ${drag} = ${num(t / 2)} s`] },
          { value: 1 / drag, why: "After 1/γ the energy is at 37 percent, but the size is still at 61 percent. That's far from gone.", mistake: "stopped-early", work: [`1 / ${drag} = ${num(1 / drag)} s`] },
          { value: (1 - p) / (drag / 2), why: "You let it lose the same amount every second. But it loses less and less, so it takes longer.", mistake: "same-amount", work: [`${num(1 - p)} / ${num(drag / 2)} = ${num((1 - p) / (drag / 2))} s`] },
        ],
        solution: [`The free part fades as e^(−γ t/2), and γ/2 is ${num(drag / 2)} per second.`, `It's at ${num(p)} when γ t/2 is the natural logarithm of ${num(1 / p)}, which is ${num(-Math.log(p))}.`, `t = ${num(-Math.log(p))} / ${num(drag / 2)} = ${num(t)} s.`],
        sense: "From then on you can use the formula for the steady motion. Before that, it isn't the whole story.",
        proof: () => { let x = 1, n = 0; const dt = 0.001 / drag; while (x > p) { x -= (x * drag * dt) / 2; n++; } return n * dt; },
      });
    }
    const own = r.pick([2, 4, 5, 10]), ratio = r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5]), drag = round(2 * ratio * own, 3), rest = r.pick([2, 4, 5, 8, 10]), w = sqrt(own * own - (drag * drag) / 4), over = exp((-drag * PI) / (2 * w)), x = rest * (1 + over);
    const [story, thing] = r.pick([["A magnet is switched on and pulls steadily at an iron block on a spring", "the block"], ["A steady wind suddenly starts pressing on a hanging sign", "the sign"], ["A jet of water is turned on and presses steadily on a plate held by a spring", "the plate"], ["A steady current is switched on and pulls at the needle of a meter", "the needle"]] as const);
    return asked(r, "cm", "The steady part is the new resting place, and the free part starts at minus the same distance. Where is it half a turn later?", {
      question: `${story}. In the end ${thing} rests ${rest} cm from where it was. Its natural frequency is ω₀ = ${own} and its drag is γ = ${num(drag)}, both per second. What's the farthest it gets from the old place?`,
      right: { value: x, why: `The free part starts at −${rest} cm. Half a turn later it's at +${num(rest * over)} cm, and with the steady ${rest} cm that makes ${num(x)} cm.` },
      wrong: [
        { value: rest, why: "That's where it rests in the end. At first there's a free swing on top of that.", mistake: "two-motions" },
        { value: 2 * rest, why: "Without drag it would go twice as far. But the drag has been at work for half a turn.", mistake: "drag-left-out", work: [`${rest} + ${rest} = ${2 * rest} cm`] },
        { value: rest * over, why: "That's how far it goes beyond the resting place. The question asks how far it gets from the old place.", mistake: "one-part-only", work: [`${rest} × ${num(over)} = ${num(rest * over)} cm`] },
        { value: rest * (1 + over * over), why: "You let the free part fade with γ. But its size fades with γ/2.", mistake: "whole-gamma", work: [`${rest} × (1 + ${num(over * over)}) = ${num(rest * (1 + over * over))} cm`] },
      ],
      solution: [
        `With a steady force, the steady part is just a fixed place, ${rest} cm. At the start it's really at 0, so the free part begins at −${rest} cm, at rest.`,
        `The free part swings at ω₁ = √(${own}² − ${num(drag / 2)}²) = ${num(w)}. Half a turn takes 3.1416 / ${num(w)} = ${num(PI / w)} s.`,
        `By then the free part is on the other side and has faded to e^(−${num(drag / 2)} × ${num(PI / w)}) = ${num(over)} of its size, which is +${num(rest * over)} cm.`,
        `Together that's ${rest} + ${num(rest * over)} = ${num(x)} cm.`,
      ],
      sense: `Then it swings back and settles at ${rest} cm. It never gets as far as twice that.`,
      proof: () => { let most = 0; moving({}, (b) => { most = Math.max(most, b.x); return [own * own * (rest - b.x) - drag * b.vx, 0]; }, (b) => b.t > (2 * PI) / w, 0.0005 / own); return most; },
    });
  },
};

export const coach: LessonCoach = {
  lesson: "transients", mistakes,
  ideas: [energyInAndOut, quality, sameShare, trueRhythm, twoFades, howMuchDrag, switchingOn],
  questions: {
    // What finally limits the size of the swing at resonance?
    zwx9zi: {
      idea: "energy-in-and-out", level: 2, options: [{ mistake: "drag-left-out", work: ["Every push adds a little.", "So it gets larger and larger."] }, null, { mistake: "catches-the-eye" }],
      solution: [
        "Follow the energy. In step with the speed, your push brings in ½ F v on average. The top speed v is ω₀ A, so this grows as the size A.",
        "The drag takes out ½ m γ v², which grows as the square of the size.",
        "At first the push brings in more than the drag takes, so the swing grows. But the square catches up.",
        "When the two are equal, F = m γ v, and it stops growing. That gives A = F/(m γ ω₀).",
      ],
      sense: "Half the drag means twice the size. With no drag at all there'd be no limit, and in the end something would break.",
    },
    // A pendulum has 90 J of energy and loses 3 J in each full swing.
    "1naflq5": {
      idea: "quality", level: 1,
      typed: [
        { value: 30, why: "30 is how many full swings the 90 J would last. Q counts radians, and there are 6.28 of them in each full swing.", mistake: "cycles-for-radians", work: ["90 / 3 = 30"] },
        { value: 4.77, why: "You divided by 2π. But there are more radians than swings, so Q has to be the larger number.", mistake: "cycles-for-radians", work: ["90 / 3 = 30", "30 / 6.283 = 4.77"] },
        { value: 0.209, why: "You divided the loss by what's stored. Then a pendulum that loses hardly anything would have a tiny Q.", mistake: "upside-down", work: ["6.283 × 3 / 90 = 0.209"] },
        { value: 565, why: "You left out the loss of 3 J. Q compares what's stored with what's lost in each swing.", mistake: "stopped-early", work: ["6.283 × 90 = 565"] },
      ],
      solution: ["In one full swing it loses 3 of its 90 J, one part in 30. At this rate the energy would last for 30 swings.", "Q counts radians, and one full swing is 2π of them, about 6.283.", "Q = 6.283 × 90 / 3 = 188."],
      sense: "After 188 radians, which is 30 full swings, the energy is down to 37 percent. It isn't zero, because the loss shrinks along with the swing.",
    },
    // A bell rings for a long time after being struck.
    e0q39t: {
      idea: "quality", level: 1, options: [null, { mistake: "catches-the-eye", work: ["If you strike it harder, it's louder.", "Something louder should last longer."] }, { mistake: "catches-the-eye" }],
      solution: ["The energy of the blow goes out bit by bit, a certain share in every vibration.", "If that takes a long time, each vibration must take only a tiny share.", "That's what a high Q means. How hard it was struck only sets the energy at the start, and the share stays the same."],
      sense: "Put your hand on the bell and strike it just as hard. Now each vibration loses a large share, and all you hear is a thud.",
    },
    // A vibration halves its size every 5 seconds.
    "1tspmxj": {
      idea: "same-share", level: 1,
      typed: [
        { value: 0, why: "If it lost 50 percent of the start every 5 seconds, it would be gone after 10. But in the second stretch it loses only half of the half that's left.", mistake: "same-amount", work: ["100 − 50 − 50 = 0"] },
        { value: 16.7, why: "You divided by 2 × 3 = 6, as if each stretch took away an equal part. But each one halves what's still there, and 2 × 2 × 2 is 8.", mistake: "same-amount", work: ["100 / 6 = 16.7"] },
        { value: 1.56, why: "That's what's left of the energy. It goes as the square of the size, but the question asks for the size.", mistake: "size-for-energy", work: ["0.125² = 0.0156"] },
        { value: 25, why: "That's after two halvings, at 10 seconds. There's one more to go.", mistake: "stopped-early", work: ["100, 50, 25"] },
        { value: 87.5, why: "That's how much of the size is gone. The question asks how much is left.", mistake: "stopped-early", work: ["100 − 12.5 = 87.5"] },
      ],
      solution: ["15 / 5 = 3, so there are three halvings.", "Each one takes half of what's there at that moment: 100, 50, 25, 12.5.", "After 15 seconds, 12.5 percent of the size is left, one eighth."],
      sense: "The first 5 seconds take away 50 percent, and the last 5 only 12.5. It's the factor that's the same each time, not the amount.",
    },
    // A block has a natural rhythm of ω₀ = 5, and its drag is γ = 6.
    "dljpot": {
      idea: "true-rhythm", level: 1,
      typed: [
        { value: 5, why: "That's the natural frequency, without any drag. Here the drag is strong, and it slows the block down.", mistake: "drag-left-out" },
        { value: 2, why: "You subtracted 3 from 5. But the two are sides of a right triangle, so you have to subtract their squares.", mistake: "plain-minus", work: ["6 / 2 = 3", "5 − 3 = 2"] },
        { value: 3.32, why: "You used the whole γ. For the motion, only half of it counts, and 25 − 36 would even be negative.", mistake: "whole-gamma", work: ["√(36 − 25) = √11 = 3.32"] },
        { value: 16, why: "16 is the square of the frequency. You still have to take the root.", mistake: "stopped-early", work: ["25 − 9 = 16"] },
      ],
      solution: ["The motion goes with half of γ, which is 3 per second.", "ω₁² = ω₀² − (γ/2)² = 25 − 9 = 16.", "Take the root, and ω₁ = 4 radians per second."],
      sense: "One swing takes 1.57 seconds instead of 1.26. But by then the size is down to e^(−4.7), which is about 1 percent.",
    },
    // A door closer has ω₀ = 4 and γ = 10.
    "1qfpac7": {
      idea: "two-fades", level: 1,
      typed: [
        { value: 8, why: "That's the quicker part, with the plus sign. The larger the rate, the sooner it's gone.", mistake: "quick-one-decides", work: ["5 + 3 = 8"] },
        { value: 3, why: "3 is only the root. You still have to subtract it from γ/2.", mistake: "stopped-early", work: ["√(25 − 16) = 3"] },
        { value: 5, why: "That's γ/2 alone. The root splits it into two rates, one slower and one quicker.", mistake: "one-part-only", work: ["10 / 2 = 5"] },
        { value: 0.835, why: "You used the whole γ. For the motion it's γ/2 in both places.", mistake: "whole-gamma", work: ["√(100 − 16) = 9.165", "10 − 9.165 = 0.835"] },
        { value: 0.5, why: "That's the time in seconds until the slow part is down to 37 percent. The question asks for the rate per second.", mistake: "upside-down", work: ["1 / 2 = 0.5"] },
      ],
      solution: ["γ/2 = 5 is more than ω₀ = 4, so the door can't swing.", "The root is √(25 − 16) = √9 = 3.", "The two rates are 5 + 3 = 8 and 5 − 3 = 2 per second.", "The smaller rate fades more slowly, so the answer is 2 per second."],
      sense: "As a check, 8 + 2 = 10, which is γ, and 8 × 2 = 16, which is ω₀².",
    },
    // Damping can also be too strong for any swinging. Where would you want that?
    "12rhyfu": {
      idea: "how-much-drag", level: 1, options: [{ mistake: "drag-steadies" }, { mistake: "drag-steadies" }, null],
      solution: ["Ask what each thing is for. A string should keep sounding, and a clock should keep swinging. Both need to lose as little as possible.", "A door closer has the opposite job. It has to bring the door to rest.", "With too little drag the door bangs back and forth. So you want at least the critical amount, but not much more, or you'll wait forever."],
      sense: "Swinging doors in a restaurant have little drag, and they do flap back and forth a few times.",
    },
    // A loop has a coil of L = 0.05 henry and a resistance of R = 10 ohms.
    x7lo7j: {
      idea: "same-share", level: 2,
      typed: [
        { value: 200, why: "200 per second is γ, the rate. The time is one divided by that.", mistake: "upside-down", work: ["10 / 0.05 = 200"] },
        { value: 10, why: "That's how long the size of the current takes. The energy goes as its square, so it gets there in half the time.", mistake: "whole-gamma", work: ["2 × 0.05 / 10 = 0.01 s"] },
        { value: 500, why: "You multiplied. But more resistance has to make the ringing fade sooner.", mistake: "upside-down", work: ["0.05 × 10 = 0.5 s"] },
        { value: 0.005, why: "That's right in seconds. But the question asks for milliseconds.", mistake: "stopped-early", work: ["0.05 / 10 = 0.005 s"] },
      ],
      solution: ["In a circuit the coil acts as the mass and the resistance as the drag: γ = R/L = 10 / 0.05 = 200 per second.", "The energy fades as e^(−γ t). It's at 37 percent when γ t = 1.", "So t = 1/200 = 0.005 seconds, which is 5 milliseconds."],
      sense: "Twice the resistance would make it 2.5 ms. More resistance turns the energy into heat sooner, as it should.",
    },
    // An engineer wants a radio circuit with an enormous Q. What is the catch?
    k0m3lb: {
      idea: "switching-on", level: 2, options: [{ mistake: "catches-the-eye" }, null, { mistake: "best-of-both" }],
      solution: ["Extremely sharp means a very narrow peak, so γ is tiny.", "Any swing in the circuit builds up or fades at the rate γ/2. With a tiny γ, that takes a long time.", "So the circuit is still ringing from the last sound when the next one arrives, and quick changes in the signal get smeared out.", "It doesn't need a stronger signal, though. With a high Q, even a weaker one gives a large swing."],
      sense: "Speech changes tens of times each second. A circuit that takes a tenth of a second to settle can't follow it.",
    },
  },
};
