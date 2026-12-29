/** Adding effects together: superposition, taps, one curve for all resonances, and circuits as arrows. */
import type { Random } from "../random";
import { area, type Case, fromCases, moving, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { many, num, PEOPLE, round } from "../write";

const { PI, abs, cos, exp, hypot, sin, sqrt } = Math;

const mistakes: Mistake[] = [
  {
    id: "out-of-step", habit: "direction", name: "Didn't check whether they help each other",
    thinking: "You're given two sizes, so it's tempting to combine them right away. The numbers alone don't tell you whether the two effects help each other, work against each other or peak at different moments.",
    why: [
      "Picture two people rocking a stuck car. If they push at the same moment, it moves twice as far. If one pushes forward while the other pushes back, it stays put, even though both are working just as hard.",
      "Waves do the same. A 1 cm crest on a 1 cm crest makes 2 cm, but a crest on a trough leaves flat water. And if a crest lands where the other wave is just passing through zero, the water stands 1 cm high at that moment.",
    ],
    fix: "Give every effect its sign at the same moment, and then add. If they're a quarter cycle out of step, treat them as arrows at a right angle.",
    always: "Before you add, ask: in step, opposite, or in between?",
  },
  {
    id: "took-the-middle", habit: "adding", name: "Averaged instead of adding",
    thinking: "When two different things come together, they often meet in the middle. Hot and cold water make warm water, for example, so a middle value feels fair here too.",
    why: [
      "Say one friend's push moves a cart 3 cm, and another's moves it 5 cm the same way. If both together moved it only 4 cm, the second friend would do better alone, and getting help would make things worse.",
      "Mixing water spreads the heat over a larger amount. Here nothing gets shared out, so each cause has its full effect, as if the other weren't there.",
    ],
    fix: "Work out each effect alone, then add them all with their signs.",
    always: "Causes add up. They don't average.",
  },
  {
    id: "adding-for-granted", habit: "limits", name: "Took adding for granted",
    thinking: "Adding has worked in every example so far, and plenty of everyday things do add up. So it's natural to trust it without checking whether this particular rule allows it.",
    why: [
      "Try small numbers. If the rule is a square, 1 gives 1 and 2 gives 4, and 1 + 4 is 5. But the two inputs together are 3, and 3 gives 9.",
      "Or think of pizza. Two 20 cm pizzas aren't as much as one 40 cm pizza. The big one is worth four small ones, because the area goes as the square of the diameter.",
    ],
    fix: "Run two tests before you add. Does twice the cause give twice the effect? Do two causes together give the sum of their effects?",
    always: "Test the rule with 1, 2 and 3 before you add.",
  },
  {
    id: "another-test", habit: "reading", name: "Went by something other than the two tests",
    thinking: "You had a reason, and it sounds sensible: maybe that it keeps growing, that there are plus signs in it, or that the numbers change. But none of those decides whether effects can be added.",
    why: [
      "A spring gets longer with every weight you add, and a car needs more distance to stop with every bit of speed. Both keep growing, but you can add for the spring and not for the car. So growing can't be what decides.",
      "Plus signs don't tell you either. The rule x + x² has one, and it gives 2 for an input of 1 but 6 for an input of 2. That's twice the input and three times the output.",
    ],
    fix: "Ignore everything else and put in numbers. Does twice the cause give twice the effect? Do two causes together give the sum of their effects?",
    always: "Only two tests count, doubling and adding. Try both with numbers.",
  },
  {
    id: "they-collide", habit: "everyday", name: "Thought things that meet must disturb each other",
    thinking: "Cars that meet crash, and crowds that cross get in each other's way. So it seems that waves or beams of light should leave a mark on each other too.",
    why: [
      "Look across a room at a friend while two other people look at each other across your line of sight. The light between them passes right through the light coming to you, and nobody notices a thing.",
      "Or drop two pebbles into a still pond and watch one ring come out the far side of the other. It's as round as if it had been alone. The heights add for a moment while the rings cross, and that's all.",
    ],
    fix: "For small waves and for light, work out each one as if it were alone, then add.",
    always: "Waves cross, add for a moment, and go on unchanged.",
  },
  {
    id: "same-amount", habit: "change", name: "Subtracted the same amount each time",
    thinking: "It loses a certain amount in the first stretch of time, so you took away the same amount again in the next. That's how a candle burns down, so it's a natural guess.",
    why: [
      "Then something that halves in 10 seconds would be gone after 20 and less than nothing after 30. A free swing doesn't do that. It goes to a half, then a quarter, then an eighth.",
      "The reason is friction. A smaller swing is a slower one, and slow things are held back less. So as the swing shrinks, the loss shrinks with it.",
    ],
    fix: "For equal stretches of time, multiply by the same factor.",
    always: "Fading multiplies: same time, same factor.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "One thing stands out in the question, so you worked with that. The other is easy to miss, because it started long ago, is smaller, is out of step, or is mentioned only in passing.",
    why: [
      "Hum a note while a friend hums another. A microphone doesn't pick the louder one. It takes in both, and the current in its wire is the sum.",
      "An old tap works the same way. The block is still ringing a little from it when the next tap comes, so if you leave the old one out, your answer is off by exactly what's left of it.",
    ],
    fix: "List every cause before you calculate. Give each one its own line, then add the lines.",
    always: "One line for every cause, then add.",
  },
  {
    id: "wrong-age", habit: "viewpoint", name: "Mixed up the ages of the taps",
    thinking: "The list of positions is in order, and so are the taps, so it's natural to pair the first with the first. But every tap has its own clock.",
    why: [
      "Think of two candles, one lit at noon and one at one o'clock. At two o'clock the first has been burning for two hours and the second for one. So the first candle goes with the longer time, even though it comes first in your list.",
      "Or try an extreme. A tap from a moment ago has hardly moved the block yet, no matter how hard it was, while a tap from long ago has been ringing for a long time.",
    ],
    fix: "For each tap, write: age = now minus the time of the tap. Then look up the ringing at that age.",
    always: "Age of a tap = now minus then, for every tap.",
  },
  {
    id: "cycles-for-radians", habit: "names", name: "Mixed up cycles and radians",
    thinking: "Cycles and radians both measure how far something has turned, and often nobody writes down which one is meant. So it's easy to lose a factor of 2π, or to put one in where it doesn't belong.",
    why: [
      "Walk once around a round table with a radius of 1 m. That's 1 lap and 6.28 m of walking. Cycles count the laps, and radians count the distance, measured in radii.",
      "So 100 radians of ringing is only about 16 cycles. And 50 cycles a second is ω = 314 radians per second, which is the number you need in iωL and 1/(iωC).",
    ],
    fix: "Write \"cycles\" or \"radians\" next to the number. One cycle is 6.28 radians.",
    always: "One cycle is 6.28 radians. ω and Q count radians.",
  },
  {
    id: "wrong-power", habit: "scaling", name: "Used the wrong power",
    thinking: "Twice as much of one thing so often gives twice as much of another that it feels like a law. That makes it easy to overlook a square or a root in the rule, to put one in where there isn't any, or to read a square as a doubling.",
    why: [
      "Double the current in a wire. Twice as much current flows, and it also needs twice the voltage, so the power is four times as large. On a heater you'd feel that right away.",
      "Or make a pendulum four times as long. Each swing takes only twice as long, not four times, because there's a root in the rule, just like the one in 1/√(L C).",
    ],
    fix: "Write down the rule and find the power of the thing that changes. Then double that thing in your head and see what comes out.",
    always: "Find the square or the root before you scale anything.",
  },
  {
    id: "wrong-partner", habit: "names", name: "Matched up the wrong parts",
    thinking: "The coil, the resistor and the capacitor are new, and nothing about their looks tells you which one is the mass and which is the spring. So you went with the one that seemed to fit.",
    why: [
      "Ask what each part does. A coil resists any change in its current, so the current wants to keep going as it was. A mass does the same with its velocity.",
      "A capacitor pushes back harder the more charge you've put on it, like a spring you stretch. A resistor resists as long as current is flowing and turns the energy into heat, like friction.",
    ],
    fix: "Go by the equation: L goes with the change of the current, R with the current, and 1/C with the charge.",
    always: "The coil is the mass, the resistor is the friction, and 1/C is the spring.",
  },
  {
    id: "row-for-side", habit: "limits", name: "Mixed up in a row and side by side",
    thinking: "There are two ways to connect parts, and each has its own rule. The parts look the same either way, so it's easy to use the rule for one on the other.",
    why: [
      "Think of water. Two narrow pipes one after the other let less through than a single pipe, while two side by side let more through. So the two cases can't have the same rule.",
      "Look at what the parts share. In a row, the same current goes through both, so the voltages add. Side by side, both feel the same voltage, so the currents add.",
    ],
    fix: "First ask what the parts share, the current or the voltage. Then add up the other one.",
    always: "In a row, add the voltages. Side by side, add the currents.",
  },
  {
    id: "reactance-heats", habit: "names", name: "Let the whole impedance use power",
    thinking: "The impedance tells you how many volts each ampere needs, and a large one is hard to drive. So it seems that all of it should cost power.",
    why: [
      "Push a child on a swing with a spring between your hand and the seat. You squeeze the spring, and a moment later it pushes your hand back. Over a whole swing, the spring hasn't kept any energy for itself.",
      "A coil and a capacitor do the same. They take in energy for a quarter of a cycle and hand it back in the next. A resistor never gives any back. It just gets warm.",
    ],
    fix: "For the power, use only R. You need X only to find how big the current is.",
    always: "X helps set the current, but only R uses power.",
  },
  {
    id: "peak-for-average", habit: "names", name: "Used the peak as the average",
    thinking: "The peak is the number you see in the question, so you worked with it as if it lasted the whole time. For a battery, where nothing swings, that would be right.",
    why: [
      "The current passes through zero twice in every cycle, and at those moments the resistor gets no power at all. So the average has to be less than the peak.",
      "How much less? sin² and cos² always add up to 1, and over a whole cycle they have the same average. So each averages ½, and the average power is half the peak power.",
    ],
    fix: "Put in the ½ whenever you're given peaks and asked for an average.",
    always: "Given peaks, asked for an average: put in the half.",
  },
  {
    id: "upside-down", habit: "sums", name: "Flipped a fraction",
    thinking: "You had the right numbers but divided them the other way around, or multiplied where you should have divided. That happens easily when a rule has a one over something in it.",
    why: [
      "Try an extreme. Let the voltage swing very fast. A coil resists quick changes, so it lets hardly any current through, and its impedance ωL is large. A capacitor hardly fills up before it's emptied again, so its impedance 1/(ωC) is small.",
      "The same goes for a peak. A very narrow one has a huge Q, so the width has to be on the bottom, not on top.",
    ],
    fix: "Make one of the numbers huge in your head and ask whether the answer moves the right way.",
    always: "Make one number huge and see which way the answer goes.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you need it, but it's only a step on the way. It took some work to get there, so it feels like the answer.",
    why: [
      "Say what your number is. \"25 volts for each ampere\" is an impedance, but the question may want amperes or watts. One more line gets you there.",
      "It's the same with squares. 15² + 20² = 625 isn't a number of ohms yet, but its root, 25, is.",
    ],
    fix: "Give your number a name and a unit, then compare it with the last sentence of the question.",
    always: "Name your number and its unit, then reread the question.",
  },
];

/** One millionth, two millionths. */
const single = (value: number, unit: string) => (value === 1 ? unit.replace(/^(millionth|hundredth)s/, "$1") : unit);
/** The answer typed, or picked from the wrong answers with their units. */
const asked = (r: Random, unit: string, hint: string, made: Made): Made => {
  // A bare power of ten, such as 10⁻⁴, reads badly as a choice.
  if (r.chance(0.65) || [made.right, ...made.wrong].some((c) => /^10[⁰-⁹⁻¹²³]/.test(num(c.value as number)))) return { ...made, typed: { unit, hint } };
  const text = (value: number | string) => `${num(value as number)}${unit === "%" ? "%" : unit && ` ${single(value as number, unit)}`}`;
  // Not always the same ones, so that the size of a number does not give it away.
  const some = r.some(made.wrong, r.pick([2, 3]));
  return { ...made, right: { ...made.right, text: text(made.right.value) }, wrong: made.wrong.filter((w) => some.includes(w)).map((w) => ({ ...w, text: text(w.value) })) };
};
/** A number behind a sign or a root needs brackets when it is negative or holds a power of ten. */
const safe = (x: number) => (x < 0 || num(x).includes("×") ? `(${num(x)})` : num(x));
/** "3 + 5 − 2" */
const sum = (list: readonly number[]) => list.map((x, i) => (i ? `${x < 0 ? "−" : "+"} ${num(abs(x))}` : num(x))).join(" ");
/** "twice", "3 times" */
const fold = (n: number) => (n === 2 ? "twice" : `${num(n)} times`);
const times = (n: number) => (n === 1 ? "once" : fold(n));
/** The largest value of something that swings, found by looking at 3,600 moments of a cycle. */
const peak = (f: (angle: number) => number) => { let most = 0; for (let i = 0; i < 3600; i++) most = Math.max(most, f((i * PI) / 1800)); return most; };
const rad = (degrees: number) => (degrees * PI) / 180;

/** Short side, short side, long side. */
const TRIPLES = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17], [15, 8, 17], [9, 12, 15], [12, 9, 15], [15, 20, 25], [20, 15, 25], [7, 24, 25], [24, 7, 25], [12, 16, 20], [16, 12, 20], [20, 21, 29], [21, 20, 29], [30, 40, 50], [40, 30, 50]] as const;

const justAdd: Idea = {
  id: "just-add", name: "Effects add, each with its sign",
  spot: "Two or more causes act at once, or two waves meet, and you know what each one does alone.",
  teach: [
    "Lay a ruler over the edge of a table and hang a coin on the end. The end goes down 3 mm. Hang a second coin just like it, and it goes down another 3 mm. The ruler doesn't care that it's already bent, so each coin has its full effect, as if the other weren't there.",
    "So you can look at every cause alone, write down what it does, and add up the list. That works for an upward pull too, which just goes on the list with a minus sign. A list of 3, 3 and −2 makes 4 mm.",
    "Swinging effects have one more thing to watch, their timing. What adds is what each one does at the same moment. In step, two swings of 3 make 6. Half a cycle apart, one is at +3 whenever the other is at −3, so nothing is left. For anything in between, draw them as arrows at an angle and join them tip to tail.",
  ],
  see: {
    demo: { plot: "superpose" },
    guess: "Leave both waves at size 1. In step the sum has size 2, and shifted by 180° it has size 0. What size will it have at 120°, two thirds of the way? Guess first, then try it.",
    saw: "It's exactly 1, the same as each wave alone. Put two arrows of the same length tip to tail with a 120° turn between them, and the arrow from start to end completes a triangle with three equal sides. At 90° the sum has size 1.41.",
  },
  plan: [
    "Write one line for every cause: what would it do alone, at this strength?",
    "Give each line a sign or, if it swings, an angle.",
    "Same direction or in step: add. Opposite: subtract.",
    "A quarter cycle apart: square both, add, and take the root. For other angles, add the arrows tip to tail.",
  ],
  say: {
    ask: "How can headphones make noise quieter by adding more sound?",
    points: ["Sound is pressure that goes up and down", "Two sounds in the same place add at every moment", "The headphones play a flipped copy of the noise", "Up plus down leaves almost nothing"],
    model: "Sound is air pressure going slightly up and down. When two sounds arrive together, their pressures add at every moment. The headphones listen to the noise and play the same thing flipped, so whenever the noise pushes, the headphones pull. Together that leaves almost nothing. If the copy comes a little late, some of the noise is left.",
  },
  step: "The great simplification",
  make: (r, level): Made | null => {
    if (level === 1) {
      if (r.chance(0.6)) {
        const [thing, unit, a0, b0, plusWay, minusWay] = r.pick([
          ["the tip of a diving board", "cm", "Ana's weight alone", "a rope alone", "down", "up"], ["a spring", "cm", "Your left hand alone", "your right hand alone", "to the right", "to the left"], ["the water at a pole", "cm", "One ripple alone", "another ripple alone", "up", "down"],
          ["a shelf", "mm", "A row of books alone", "a prop under it alone", "down", "up"], ["the needle of a meter", "mm", "One battery alone", "a second battery alone", "to the right", "to the left"], ["the end of a long beam", "mm", "The snow on it alone", "the wind below it alone", "down", "up"],
        ] as const);
        const a = r.pick([2, 3, 4, 5, 6, 7, 8, 9]), b = r.pick([1, 1.5, 2, 2.5, 3, 4, 5]), help = r.chance(0.35);
        if (a <= b) return null;
        const total = help ? a + b : a - b;
        return asked(r, unit, "Give each effect a sign, then add them.", {
          question: `${a0} moves ${thing} ${num(a)} ${unit} ${plusWay}. ${b0.charAt(0).toUpperCase()}${b0.slice(1)} moves it ${num(b)} ${unit} ${help ? `${plusWay} too` : minusWay}. Both movements are small. How far ${plusWay} does it go when both act together?`,
          right: { value: total, why: help ? `Both go the same way, so ${num(a)} + ${num(b)} = ${num(total)} ${unit}.` : `They go opposite ways, so ${num(a)} − ${num(b)} = ${num(total)} ${unit}.` },
          wrong: [
            { value: help ? a - b : a + b, why: help ? "You subtracted, but both move it the same way, so they help each other." : `You added the sizes, but the second one moves it ${minusWay}, against the first.`, mistake: "out-of-step", work: [`${num(a)} ${help ? "−" : "+"} ${num(b)} = ${num(help ? a - b : a + b)}`] },
            { value: (a + b) / 2, why: "You took the average. But each cause has its full effect.", mistake: "took-the-middle", work: [`(${num(a)} + ${num(b)}) / 2 = ${num((a + b) / 2)}`] },
            { value: a, why: "That's the larger effect alone. The smaller one counts too.", mistake: "one-part-only" },
          ],
          solution: ["For small effects, each cause does what it would do alone.", `Call ${plusWay} plus. Then the two effects are +${num(a)} and ${help ? "+" : "−"}${num(b)}.`, `Together: ${num(a)} ${help ? "+" : "−"} ${num(b)} = ${num(total)} ${unit}.`],
          sense: help ? "More than either one alone, because they help each other." : "Less than the larger one alone, because the other works against it.",
          // Let both grow together in a thousand little parts.
          proof: () => { let at = 0; for (let i = 0; i < 1000; i++) at += a / 1000 + (help ? b : -b) / 1000; return at; },
        });
      }
      const [cause, unit, thing, effect, small, moves] = r.pick([
        ["A weight of", "N", "on a shelf", "bends it by", [2, 4, 5, 10], [1, 1.5, 2, 3]], ["A pull of", "N", "on a long wire", "stretches it by", [5, 10, 20], [0.2, 0.4, 0.5]], ["A voltage of", "V", "on a loudspeaker", "moves its cone by", [0.5, 1, 2], [0.1, 0.2, 0.3]], ["A steady wind force of", "N", "on a mast", "moves its top by", [50, 100, 200], [2, 3, 4]],
      ] as const);
      const f = r.pick(small), x = r.pick(moves), k = r.pick([2, 3, 4, 5, 6]);
      return asked(r, "mm", "How many times as large is the cause? Small effects grow by the same factor.", {
        question: `${cause} ${num(f)} ${unit} ${thing} ${effect} ${num(x)} mm. All the movements stay small. How many millimeters will it be with ${num(f * k)} ${unit}?`,
        right: { value: x * k, why: `The cause is ${fold(k)} as large, so the effect is too: ${k} × ${num(x)} = ${num(x * k)} mm.` },
        wrong: [
          { value: x * k * k, why: "You made it grow with the square. Small effects grow in proportion.", mistake: "wrong-power", work: [`${num(x)} × ${k}² = ${num(x * k * k)} mm`] },
          { value: x / k, why: "More cause can't give less effect. The fraction is upside down.", mistake: "upside-down", work: [`${num(x)} / ${k} = ${num(x / k)} mm`] },
          { value: x * (k - 1), why: "That's only what gets added on top. The first part counts too.", mistake: "one-part-only", work: [`${num(f * k)} − ${num(f)} = ${num(f * k - f)} ${unit}, which makes ${num(x * (k - 1))} mm`] },
        ],
        solution: [`${num(f * k)} / ${num(f)} = ${k}, so the cause is ${fold(k)} as large.`, `Think of it as ${k} equal causes at once, each giving ${num(x)} mm.`, `Together that's ${k} × ${num(x)} = ${num(x * k)} mm.`],
        sense: "This holds as long as nothing is bent or stretched too far.",
        proof: () => { let at = 0; for (let i = 0; i < k * 100; i++) at += x / 100; return at; },
      });
    }
    if (level === 2) {
      if (r.chance(0.5)) {
        const [a, b, c] = r.pick(TRIPLES), kind = r.pick(["quarter", "quarter", "half", "step"] as const), k = r.pick([1, 1, 0.1, 0.5]), A = round(a * k, 4), B = round(b * k, 4), out = kind === "quarter" ? round(c * k, 4) : kind === "half" ? abs(A - B) : A + B;
        const [thing, unit] = r.pick([["Two waves on a lake reach a buoy", "cm"], ["Two machines shake the same floor", "hundredths of a mm"], ["Two sounds of the same pitch reach a microphone, and each shakes its thin membrane", "millionths of a mm"], ["Two swinging currents of the same frequency flow into one wire", "A"]] as const);
        const tell = kind === "quarter" ? "a quarter cycle apart" : kind === "half" ? "half a cycle apart" : "exactly in step";
        return asked(r, unit, "They share one rhythm, so the sum has it too. What does the timing do to the size?", {
          question: `${thing}. Alone, one would have a size of ${num(A)} ${unit} and the other ${num(B)} ${unit}. They have the same rhythm and are ${tell}. How big is the swing of both together?`,
          right: { value: out, why: kind === "quarter" ? `A quarter cycle apart, the arrows are at a right angle: √(${num(A)}² + ${num(B)}²) = ${num(out)}.` : kind === "half" ? `One is up whenever the other is down: ${num(Math.max(A, B))} − ${num(Math.min(A, B))} = ${num(out)}.` : `Both peak at the same moment: ${num(A)} + ${num(B)} = ${num(out)}.` },
          wrong: [
            { value: kind === "step" ? hypot(A, B) : A + B, why: kind === "step" ? "That's right for a quarter cycle apart. In step, the sizes just add." : "That's right only in step. These two never peak together.", mistake: "out-of-step", work: [kind === "step" ? `√(${num(A)}² + ${num(B)}²) = ${num(hypot(A, B))}` : `${num(A)} + ${num(B)} = ${num(A + B)}`] },
            { value: kind === "half" ? hypot(A, B) : abs(A - B), why: kind === "half" ? "That's right for a quarter cycle apart. Half a cycle apart, they pull directly against each other." : "That's right for half a cycle apart, when one is up while the other is down.", mistake: "out-of-step", work: [kind === "half" ? `√(${num(A)}² + ${num(B)}²) = ${num(hypot(A, B))}` : `${num(Math.max(A, B))} − ${num(Math.min(A, B))} = ${num(abs(A - B))}`] },
            { value: (A + B) / 2, why: "You took the average, but nothing is shared out here. What the two do at each moment adds.", mistake: "took-the-middle", work: [`(${num(A)} + ${num(B)}) / 2 = ${num((A + B) / 2)}`] },
            { value: Math.max(A, B), why: "The larger one doesn't drown out the smaller one. Both are there at every moment.", mistake: "one-part-only" },
          ],
          solution: ["They have the same rhythm, so draw each one as an arrow. The angle between the arrows is their shift in time.", kind === "quarter" ? "A quarter cycle is 90°, a right angle." : kind === "half" ? "Half a cycle is 180°, so the arrows point in opposite directions." : "In step means the arrows point the same way.", kind === "quarter" ? `The sum is the long side of the triangle: √(${num(A)}² + ${num(B)}²) = √${num(A * A + B * B, 5)} = ${num(out)} ${unit}.` : kind === "half" ? `What's left is the difference: ${num(out)} ${single(out, unit)}.` : `The lengths add: ${num(A)} + ${num(B)} = ${num(out)} ${unit}.`],
          sense: `Whatever the timing, the sum is somewhere between ${num(abs(A - B))} and ${num(A + B)}.`,
          proof: () => peak((t) => A * cos(t) + B * cos(t - (kind === "quarter" ? PI / 2 : kind === "half" ? PI : 0))),
        });
      }
      const [e, m] = r.pick([[1.5, 0.4], [1.5, 0.5], [2, 0.5], [2, 0.6], [2.5, 0.8], [3, 0.8], [3, 1], [4, 1], [4, 1.2]] as const), p = r.pick([2, 3, 4, 5]), q = r.pick([2, 3, 4, 5, 6]), up = r.chance(0.65), out = p * e + (up ? -1 : 1) * q * m;
      if (out < 1) return null;
      const [thing, one, two] = r.pick([["a shelf that sticks out of a wall", "at the end", "in the middle"], ["a diving board", "at its tip", "halfway along"], ["a long branch", "at its tip", "halfway along"], ["the wing of a model airplane", "at its tip", "in the middle"]] as const);
      return asked(r, "mm", "Work out what each force does alone at its actual strength, then add with signs.", {
        question: `You're watching the end of ${thing}. One newton pulling down ${one} lowers it by ${num(e)} mm, and one newton pulling down ${two} lowers it by ${num(m)} mm. Now ${p} N pull down ${one} and ${q} N ${up ? "push up" : "pull down"} ${two}. How far down does the end go?`,
        right: { value: out, why: `${p} × ${num(e)} = ${num(p * e)} mm down and ${q} × ${num(m)} = ${num(q * m)} mm ${up ? "up" : "down"}. Together that's ${num(out)} mm down.` },
        wrong: [
          { value: p * e + (up ? 1 : -1) * q * m, why: up ? "You added both, but the second force pushes up." : "You subtracted, but both forces pull down.", mistake: "out-of-step", work: [`${num(p * e)} ${up ? "+" : "−"} ${num(q * m)} = ${num(p * e + (up ? 1 : -1) * q * m)} mm`] },
          { value: p * e, why: `You left out the force ${two}. It does less, but it still counts.`, mistake: "one-part-only", work: [`${p} × ${num(e)} = ${num(p * e)} mm`] },
          { value: e + (up ? -1 : 1) * m, why: "That's what one newton in each place would do. The actual forces are stronger.", mistake: "stopped-early", work: [`${num(e)} ${up ? "−" : "+"} ${num(m)} = ${num(e + (up ? -1 : 1) * m)} mm`] },
        ].filter((w) => w.value > 0),
        solution: [`Take the force ${one} first. ${p} newtons do ${p} times as much as one, so ${p} × ${num(e)} = ${num(p * e)} mm down.`, `Then the one ${two}: ${q} × ${num(m)} = ${num(q * m)} mm ${up ? "up" : "down"}.`, `Together: ${num(p * e)} ${up ? "−" : "+"} ${num(q * m)} = ${num(out)} mm down.`],
        sense: "Engineers do exactly this. Once they know what one newton does in each place, they can handle any load.",
        proof: () => { let at = 0; for (let i = 0; i < 100; i++) at += e * (p / 100); for (let i = 0; i < 100; i++) at += (up ? -m : m) * (q / 100); return at; },
      });
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const late = r.pick([5, 8, 10, 12, 15, 20, 25, 30, 40]), left = 200 * sin(rad(late / 2)), noise = r.pick(["the hum of an airplane", "the drone of a train", "the noise of a fan", "the rumble of an engine"]);
      return asked(r, "%", "A flipped copy is an arrow turned by 180°, and the delay turns it a bit more. How long is the sum of the two arrows?", {
        question: `Noise-canceling headphones add a flipped copy to ${noise}. The copy is just as strong, but it comes ${late}° too late, where a full cycle is 360°. How big is the noise that's left, in percent of its original size?`,
        right: { value: left, why: `The two arrows are ${late}° short of being opposite, so the gap left between their tips is 2 × sin ${num(late / 2)}° = ${num(left / 100)}.` },
        wrong: [
          { value: (100 * late) / 180, why: "You let the leftover grow evenly, from 0 with no delay to all of the noise at 180°. But arrows don't add that way, and at 180° you'd get twice the noise.", mistake: "wrong-power", work: [`${late} / 180 = ${num(late / 180)}`] },
          { value: 100 * (1 - cos(rad(late))), why: "You only counted the leftover along the direction of the noise. There's another part at a right angle to it, and here that one is larger.", mistake: "one-part-only", work: [`1 − cos ${late}° = ${num(1 - cos(rad(late)))}`] },
          { value: left / 2, why: "That's half of the gap. The triangle has two such halves.", mistake: "stopped-early", work: [`sin ${num(late / 2)}° = ${num(left / 200)}`] },
        ],
        solution: ["Draw the noise and the copy as two arrows, each with a length of 1.", `With no delay, the copy would point exactly against the noise. Now it's turned by ${late}°.`, `So the sum is the third side of a triangle with two sides of 1 and ${late}° between them.`, `Cut that triangle down the middle. Each half of the third side is sin ${num(late / 2)}° = ${num(left / 200)}. So ${num(left / 100)} of the noise is left, or ${num(left)} percent.`],
        sense: "High notes have short cycles, so for them even a small delay is a large angle. That's why these headphones work best on deep hums.",
        proof: () => 100 * peak((t) => cos(t) - cos(t - rad(late))),
      });
    }
    if (kind === 1) {
      const a = r.pick([2, 3, 4, 5, 6, 8]), b = r.pick([2, 3, 4, 5, 6, 8]), angle = r.pick([30, 45, 60, 100, 120, 135, 150]), square = a * a + b * b + 2 * a * b * cos(rad(angle)), out = sqrt(square);
      const thing = r.pick(["Two waves on a lake reach a buoy", "Two motors shake a table", "Two loudspeakers play the same note", "Two swinging voltages are connected in a row"]);
      // Nothing left along the first arrow would be written as a tiny number.
      if (abs(abs(a / b) - abs(cos(rad(angle)))) < 0.02) return null;
      return asked(r, "", "Put the arrows tip to tail, with the second turned by this angle. Then split it into a part along the first and a part across.", {
        question: `${thing}. They have the same rhythm and sizes of ${a} and ${b}, in the same unit, but the second one runs ${angle}° behind the first. How big is the sum?`,
        right: { value: out, why: `Along the first arrow: ${a} + ${b} cos ${angle}° = ${num(a + b * cos(rad(angle)))}. Across: ${b} sin ${angle}° = ${num(b * sin(rad(angle)))}. So the length is ${num(out)}.` },
        wrong: [
          { value: a + b, why: "That's right only in step. These two peak at different moments.", mistake: "out-of-step", work: [`${a} + ${b} = ${a + b}`] },
          { value: hypot(a, b), why: `That's right for 90°. Here the angle is ${angle}°, so part of the second arrow ${angle < 90 ? "helps" : "works against"} the first.`, mistake: "out-of-step", work: [`√(${a}² + ${b}²) = ${num(hypot(a, b))}`] },
          { value: sqrt(a * a + b * b - 2 * a * b * cos(rad(angle))), why: "The part along the first arrow got the wrong sign, so this is the difference of the two waves, not their sum.", mistake: "out-of-step", work: [`${a} − ${b} cos ${angle}° = ${num(a - b * cos(rad(angle)))}`] },
          { value: square, why: "That's the square of the size. You still need to take the root.", mistake: "stopped-early", work: [`${num((a + b * cos(rad(angle))) ** 2)} + ${num((b * sin(rad(angle))) ** 2)} = ${num(square)}`] },
        ],
        solution: ["Draw the first as an arrow to the right, and start the second at its tip, turned by the angle.", `The second one has a part along the first, ${b} × cos ${angle}° = ${num(b * cos(rad(angle)), 4)}, and a part across, ${b} × sin ${angle}° = ${num(b * sin(rad(angle)))}.`, `Along: ${a} ${cos(rad(angle)) < 0 ? "−" : "+"} ${num(abs(b * cos(rad(angle))), 4)} = ${num(a + b * cos(rad(angle)))}. Across: ${num(b * sin(rad(angle)))}.`, `Pythagoras gives √(${num((a + b * cos(rad(angle))) ** 2)} + ${num((b * sin(rad(angle))) ** 2)}) = ${num(out)}.`],
        sense: `It's between ${abs(a - b)}, for opposite waves, and ${a + b}, for waves in step.`,
        proof: () => peak((t) => a * cos(t) + b * cos(t - rad(angle))),
      });
    }
    const x = r.pick([2, 3, 4, 5, 6, 7]), y = r.pick([1, 2, 3, 4, 5]), p = r.pick([2, 3]), q = r.pick([2, 3, 4]), both = x + y, second = x + p * y;
    const [A, B, thing, unit] = r.pick([["upper coil", "lower coil", "a needle turns by", "degrees"], ["left motor", "right motor", "a table moves by", "mm"], ["wind", "tide", "a barge drifts by", "m each minute"], ["first magnet", "second magnet", "a beam of electrons moves by", "mm"]] as const);
    if (x === y || q * x - y < 2) return null;
    const last = q * x - y;
    return asked(r, unit, `First find what each one does alone. The two measurements differ only by ${p === 2 ? "one extra share" : "two extra shares"} of the second one.`, {
      question: `With the ${A} and the ${B} working together, ${thing} ${both} ${unit}. With the same ${A} but ${fold(p)} as much from the ${B}, it's ${second} ${unit}. The effects add. Now the ${A} gives ${fold(q)} as much as at first, and the ${B} is reversed, so it takes away what it gave at first. What's the result now?`,
      right: { value: last, why: `The ${B} alone gives ${p === 2 ? `${second} − ${both}` : `(${second} − ${both}) / 2`} = ${y}, so the ${A} alone gives ${x}. Then ${q} × ${x} − ${y} = ${last}.` },
      wrong: [
        { value: q * x + y, why: `You added the ${B}, but now it's reversed.`, mistake: "out-of-step", work: [`${q} × ${x} + ${y} = ${q * x + y}`] },
        { value: q * both - y, why: `${both} is what both do together. The ${A} alone gives only ${x}.`, mistake: "one-part-only", work: [`${q} × ${both} − ${y} = ${q * both - y}`] },
        { value: x, why: `That's what the ${A} gives alone, which is only a step on the way.`, mistake: "stopped-early", work: [`${both} − ${y} = ${x}`] },
      ],
      solution: [`The two measurements differ only in the ${B}: ${second} − ${both} = ${second - both}. That's ${p === 2 ? "one extra share" : "two extra shares"} of it, so alone it gives ${y}.`, `So the ${A} alone gives ${both} − ${y} = ${x}.`, `Now ${fold(q)} as much from the ${A} gives ${q * x}, and the ${B} takes ${y} away.`, `${q * x} − ${y} = ${last} ${unit}.`],
      sense: "Two measurements were enough to predict every mixture. That's the power of a linear system.",
      // Try all pairs of effects on a fine grid until both measurements fit.
      proof: () => { for (let i = 1; i <= 100; i++) for (let j = 1; j <= 100; j++) if (abs(i / 10 + j / 10 - both) < 1e-9 && abs(i / 10 + (p * j) / 10 - second) < 1e-9) return (q * i) / 10 - j / 10; return 0; },
    });
  },
};

/** A thing that does pass the test, for the case that the drawn one does. */
const linearSpring = (r: Random): Case => {
  const a = r.pick([2, 3, 4]);
  return {
    question: `A steel spring stretches ${a} cm under 1 N, ${2 * a} cm under 2 N, and ${3 * a} cm under 3 N. Can you add effects here?`,
    right: ["Yes, up to 3 N", "The stretch grows in proportion to the pull, and 1 N and 2 N together do what 3 N does."],
    wrong: [["No, because the stretch keeps growing", "It should keep growing. What matters is that it grows in proportion.", "another-test"], ["Yes, for any weight at all", "The numbers tell us nothing beyond 3 N. With enough weight, any spring gets pulled out of shape.", "adding-for-granted"]],
    solution: ["Doubling: 2 N stretches it twice as far as 1 N, so that fits.", `Adding: ${a} + ${2 * a} = ${3 * a}, and that's what 3 N does.`, "So it's linear as far as anyone has tested it."],
    sense: "You can only trust a rule in the range where it was tested.",
    because: "The three points lie on one straight line through zero.",
  };
};

const linearCases = fromCases({
  1: [
    (r) => {
      const [rule, tell, f] = r.pick([["4 times the input", "a plain multiple", (x: number) => 4 * x], ["the input divided by 5", "a plain multiple", (x: number) => x / 5]] as const);
      const [bad1, bad2] = r.some(["the input plus 2", "the square of the input", "the square root of the input", "the input or 10, whichever is smaller"], 2);
      const why: Record<string, [string, string]> = {
        "the input plus 2": ["Its graph is a straight line, but it doesn't go through zero. Inputs of 1 and 3 give 3 and 5, which makes 8, but an input of 4 gives only 6.", "adding-for-granted"],
        "the square of the input": ["Inputs of 1 and 3 give 1 and 9, which makes 10. But an input of 4 gives 16.", "adding-for-granted"],
        "the square root of the input": ["Inputs of 9 and 16 give 3 and 4, which makes 7. But an input of 25 gives only 5.", "adding-for-granted"],
        "the input or 10, whichever is smaller": ["It works for small inputs. But 8 and 8 give 16 when they come separately, and only 10 together.", "adding-for-granted"],
      };
      return {
        question: "Three boxes each turn an input into an output. For which one is the output of two inputs together always the sum of the two separate outputs?",
        right: [`The one that gives ${rule}`, `It's ${tell}. Inputs of 1 and 3 give ${num(f(1))} and ${num(f(3))}, and 4 gives ${num(f(4))}, which is the sum.`],
        wrong: [[`The one that gives ${bad1}`, ...why[bad1]], [`The one that gives ${bad2}`, ...why[bad2]]],
        solution: ["Test each box with small numbers, first two inputs alone and then both together.", `The box that gives ${rule}: ${num(f(1))} + ${num(f(3))} = ${num(f(4))}, and an input of 4 gives ${num(f(4))}. It passes.`, "The other two fail as soon as you pick the right numbers.", "Only a rule that multiplies by a fixed number passes for every input."],
        sense: "A linear rule also has to give zero for zero. If something gives an output with no input, it can't be linear.",
        because: "Twice the input has to give twice the output, for every input. So the output divided by the input is always the same number, and that makes it a plain multiple.",
      };
    },
    (r) => {
      const [question, right, whyRight, w1, why1, w2, why2] = r.pick([
        ["Which of these is just its parts added up?", "The voltage of two batteries in a row", "Each battery lifts the charge by its own volts, whatever the other one is doing.", "A car's braking distance at the sum of two speeds", "It goes as the square of the speed. At twice the speed, the car needs four times the distance.", "The air drag at the sum of two speeds", "The drag on a fast car goes as the square of the speed, and 3² + 4² isn't 7²."],
        ["For which of these can you add the separate effects?", "The light of two lamps on a page", "Each lamp gives its light as if the other were off.", "The energies of a ball at 3 m/s and at 4 m/s, to get its energy at 7 m/s", "The energy goes as the square of the speed: 9 + 16 is 25, but 7² is 49.", "The areas of two round pizzas, to get one with both diameters added", "The area goes as the square of the diameter, so the big one is much larger."],
        ["Which of these is the sum of its parts?", "The pull of two planets on a comet, added as arrows", "Gravity adds. Each planet pulls as if the other weren't there.", "A heater's power at 3 A, from its power at 1 A and at 2 A", "The power goes as the square of the current: 1 + 4 is 5, but 3² is 9.", "The time to fall 5 m, from the times to fall 1 m and 4 m", "The time goes as the root of the height, so the times don't add."],
      ] as const);
      return {
        question,
        right: [right, whyRight],
        wrong: [[w1, why1, "adding-for-granted"], [w2, why2, "adding-for-granted"]],
        solution: ["Ask about each one: does twice the cause give twice the effect?", `${right}: yes. ${whyRight}`, "The other two have a square or a root in them, and one of those is enough to ruin the adding."],
        sense: "Rules with a square in them often have to do with energy, area or fast motion through air.",
        because: "The two parts don't change or hinder each other here, so the sum can't miss anything.",
      };
    },
    (r) => {
      const [scene, right, w1, w2] = r.pick([
        ["The beams of two flashlights cross in the air.", "Each goes on as if the other weren't there", "They push each other a little to the side", "They get dimmer after the crossing"],
        ["Two rings of ripples on a pond run through each other.", "Each goes on as round as before", "They bounce off each other", "They merge into one ring"],
        ["Two people talk across a table while two others talk across it the other way.", "Each voice arrives as if the others were silent", "The voices bend each other off course", "The louder voice wipes out the other one"],
        ["Two short bumps run toward each other along a stretched rope and meet in the middle.", "They pass through each other unchanged", "They bounce off each other", "They stop each other, and the rope goes still"],
      ] as const);
      return {
        question: `${scene} What happens to them after they meet?`,
        right: [right, "Wherever they overlap, the two just add. Nothing in the law for light or small waves lets one change the other."],
        wrong: [[w1, "When solid things bump, one pushes the other. Small waves don't do that, they only add.", "they-collide"], [w2, "Where they meet, you get the sum of the two, which can be more or less for a moment. After that, each one is just as it was.", "they-collide"]],
        solution: ["Small waves and light follow a linear law.", "So the actual motion is one wave's motion plus the other's, at every place and every moment.", "Each part of that sum goes on just as it would alone."],
        sense: "That's how you can hear one friend in a crowded room, even though all the voices share the same air.",
        because: "Work out each wave alone on paper and add the two pictures. The result obeys the law at every moment, so it's what really happens.",
      };
    },
  ],
  2: [
    (r) => {
      const [bad, term, reason] = r.pick([
        ["m a + c v² + k x = F", "c v²", "the friction at 1 and 2 m/s is c and 4c, but at 3 m/s it's 9c, not 5c"], ["m a + c v + k x³ = F", "k x³", "the pull at stretches of 1 and 2 is k and 8k, but at 3 it's 27k, not 9k"], ["m a + c v + k x + b x v = F", "b x v", "two changing things are multiplied, so if both double, this term gets four times as large"], ["m a + c v + k sin x = F", "k sin x", "the sine flattens out, so twice the angle doesn't give twice the pull"],
      ] as const);
      const ok = r.pick(["m a + c v + k x = F", "m a + k x = F", "m a + c v = F"]);
      return {
        question: `Here m, c, k and b are fixed numbers, F is the push, and x, v and a are position, velocity and acceleration. One block obeys ${ok}, another obeys ${bad}. For which of them can you add the motions from two pushes?`,
        right: ["Only for the first", `In the second, the term ${term} ruins it: ${reason}.`],
        wrong: [["For both, because the terms are only added", `The terms are added, that's true. But each term has to be just x, v or a times a fixed number, and ${term} isn't.`, "another-test"], ["Only for the second, because it has more in it", "Having more in it doesn't help. What matters is that each term is just x, v or a times a fixed number.", "another-test"]],
        solution: ["Go through it term by term. A term passes if it's just x, v or a times a fixed number.", `${ok}: every term passes, so the sum of two motions needs the sum of the two pushes.`, `${bad}: the term ${term} fails, because ${reason}.`],
        sense: "If the motion is so small that the bad term is tiny or almost a plain multiple, even the second one is nearly linear.",
        because: "Put in two motions at once, x + y. In the first equation, every term splits cleanly into a part with x and a part with y. In the second, something is left over that mixes the two.",
      };
    },
    (r) => {
      const [thing, unit, unit2, a1, a2, a3] = r.pick([["A rubber band", "N", "cm", 3, 6, 8], ["A plank over a ditch", "bags of sand", "cm", 2, 4, 9], ["A loudspeaker", "V", "tenths of a mm", 4, 8, 10], ["A foam cushion", "books", "cm", 2, 4, 5]] as const);
      return {
        question: `${thing} moves ${a1} ${unit2} with 1 ${unit.replace(/s of/, " of").replace(/books/, "book")}, ${a2} ${unit2} with 2, and ${a3} ${unit2} with 3. Can you add effects here?`,
        right: ["Up to 2 it looks that way, but not up to 3", `1 and 2 together should make ${a1 + a2}, but they make ${a3}. The rule bends beyond 2.`],
        wrong: [["Yes, because more always gives more", "That isn't enough. Three times the cause has to give three times the effect.", "another-test"], ["No, not even for small loads", `From 1 to 2 the effect doubles, as it should. Things that bend later are often linear at first.`, "one-part-only"]],
        solution: [`Test doubling: 1 gives ${a1} and 2 gives ${a2}, so that fits.`, `Test adding: 1 and 2 should give ${a1} + ${a2} = ${a1 + a2}, but 3 actually gives ${a3}.`, "So adding works for small loads and fails for larger ones."],
        sense: "Almost anything you can bend or stretch does this. The graph is straight at first, then it curves.",
        because: `Draw the three points. The line from zero through the first two would reach ${a1 * 3} at 3, and the third point isn't on it.`,
      };
    },
    (r) => linearSpring(r),
    (r) => {
      const who = r.pick(PEOPLE), [thing, right] = r.pick([["a loudspeaker", "The cone no longer moves in proportion to the voltage"], ["a small radio", "Its little cone can only move so far, so the peaks get cut off"], ["an old guitar amplifier", "Its output can't keep up with the largest peaks any more"]] as const);
      return {
        question: `${who} turns up the volume, and suddenly ${thing} is playing notes that were never in the music. Why?`,
        right: [right, "Beyond a certain size, the effect is no longer proportional. Then a sum of notes doesn't come out as the plain sum."],
        wrong: [["The notes in the music bump into each other in the air", "In the air, sounds this loud just add and go on unchanged. The trouble is in the machine.", "they-collide"], ["It's louder, so you hear notes that were there all along", "Turning it up makes every note larger by the same factor. These notes are new.", "adding-for-granted"]],
        solution: ["If the machine is linear, a pure tone comes out at the same frequency, only bigger or later.", "So new frequencies are a sign that it isn't linear.", `${right}. That bends the shape of the wave, and a bent wave contains new tones.`],
        sense: "Rock guitarists do this on purpose and call it distortion.",
        because: "Try squaring a wave: cos² ωt is ½ plus ½ cos 2ωt. A single tone went in, and a steady part and a tone at twice the frequency came out.",
      };
    },
  ],
  3: [
    (r) => {
      const [f1, f2] = r.pick([[400, 500], [300, 700], [600, 1000], [440, 550], [200, 900]] as const);
      return {
        question: `Tones of ${f1} and ${f2} cycles a second go into a device whose output has a small extra part, the square of the input. Which of these can come out even though it didn't go in?`,
        right: [`A tone of ${f2 - f1}`, `The square contains the product of the two tones, and that makes new tones at the difference and the sum, ${num(f2 - f1)} and ${num(f1 + f2)}.`],
        wrong: [["Nothing new, only the two tones at other sizes", "That's true for a linear device. This one squares, and a square mixes the two.", "adding-for-granted"], [`A tone of ${num((f1 + f2) / 2)}, in the middle`, "You never get the middle. The product of two waves has the sum and the difference of their frequencies.", "took-the-middle"]],
        solution: ["Call the two tones p and q. The square of p + q is p² + q² + 2 p q.", "The product of two cosines is half the cosine of the difference plus half the cosine of the sum.", `So you get a tone of ${num(f2 - f1)} and one of ${num(f1 + f2)}. The squares on their own also give ${num(2 * f1)} and ${num(2 * f2)}.`],
        sense: "Radios use this on purpose to bring a station down to a lower frequency.",
        because: `Watch the two waves together and you'll see them swell and sink ${num(f2 - f1)} times a second. If the peaks are bent more than the rest, that swelling is left over as a slow tone.`,
      };
    },
    (r) => {
      const [thing, change] = r.pick([["A leaking bucket hangs on a spring", "its mass gets smaller every second"], ["A ball swings gently on a rope that is slowly pulled up", "its rhythm gets faster every minute"], ["A block swings on a spring that is being warmed", "its spring gets softer every minute"]] as const);
      return {
        question: `${thing}, and ${change}. This change goes by the clock and doesn't depend on how the thing moves. Which of the lesson's tricks still works?`,
        right: ["Adding motions, but not using one curve for every tap", "Each term is still just x, v or a times a number that doesn't depend on the motion, so adding is fine. But the system isn't the same at every moment."],
        wrong: [["None of them, because the numbers change", "Changing numbers don't ruin the adding. Only a square or a product of x, v or a would.", "another-test"], ["All of them, because the equation is linear", "One curve is enough for every tap only if the system also stays the same. Here, a late tap meets something that has changed.", "adding-for-granted"]],
        solution: ["Look at m a + c v + k x = F when m, c or k changes with time.", "Feed in the sum of two motions, and every term still splits in two. So superposition holds.", "The trick with the taps needed one more thing: a tap given later has to make the same curve, only later.", "That fails here, so you'd need a different curve for every moment you could tap."],
        sense: "There are two properties here, being linear and staying the same over time. Most of the lesson uses both.",
        because: "Give the same tap twice, once now and once much later. The later one meets a system with different numbers, so it can't ring the same way. But two taps together still give the sum.",
      };
    },
    (r) => {
      const [thing, small] = r.pick([["a tall building", "a light wind"], ["the string of a violin", "a soft stroke"], ["an atom in a crystal", "a weak wave"], ["a pendulum", "a gentle nudge"]] as const);
      return {
        question: `Why does ${thing} act like a plain spring under ${small}, even though its true law is complicated?`,
        right: ["Near its resting place, any smooth force curve looks like a straight line", "A small enough piece of a smooth curve is almost straight, and a straight line through zero is the law of a spring."],
        wrong: [["Because nature uses only linear laws", "Many laws aren't linear at all. Small motions just make them look that way.", "adding-for-granted"], ["Because for small motions the pull goes as the square, which is next to nothing", "Then there'd be hardly any pull back at all. A smooth force curve through zero normally starts out as a plain multiple, not a square.", "wrong-power"]],
        solution: ["At rest, all the forces cancel, so the force curve goes through zero there.", "Now look at a tiny piece of that curve. It's practically straight.", "A straight line through zero means twice the distance gives twice the pull back, and that's a spring."],
        sense: "The larger the motion, the more of the curve you see, and then the bend shows up.",
        because: "Zoom in on the graph of any smooth function, and after a few steps you can't tell it from a line. The force curve is no different.",
      };
    },
  ],
});
const linearOrNot: Idea = {
  id: "linear-or-not", name: "When adding is allowed", concept: true,
  spot: "You're asked whether effects can be added, which of several things isn't linear, or why a sum went wrong.",
  teach: [
    "You can test any rule that turns a cause into an effect with the smallest numbers. Put in 1, then 2, then 3. If the effects are 5, 10 and 15, the rule passes: twice the cause gave twice the effect, and 1 and 2 together did what 3 did. If they're 1, 4 and 9 it fails, because 1 + 4 isn't 9.",
    "A rule that passes both tests is a plain multiple, so its graph is a straight line through zero. A straight line that misses zero fails too. Think of a taxi that charges 5 dollars at the start and 2 for each kilometer. Two short rides cost more than one long one.",
    "In an equation, look at each term. It has to be just the position, the velocity or the acceleration, times a fixed number. A square, a root or a product of two changing things ruins the adding, no matter how harmless the rest of the equation looks.",
    "And yet nearly everything becomes linear if you make it small enough, because a tiny piece of a smooth curve is practically straight. That's why superposition is so useful, and why it stops working when you push things too far.",
  ],
  see: {
    demo: { plot: "bent" },
    guess: "The input swings evenly between +1 and −1. The output is the input plus 0.3 times its square. Will the output reach equally far up and down? Guess, then look. After that, set the bend e to 0.",
    saw: "No. It reaches 1.3 at the top but only −0.7 at the bottom, because a square is never negative. The wave has lost its shape, and it now contains a steady part and a tone at twice the frequency. With e at 0, the output is just the input.",
  },
  plan: [
    "Try 1, 2 and 3. Does 2 give twice as much as 1? Does 3 give as much as 1 and 2 together?",
    "In an equation, look for squares, roots and products of things that change.",
    "Ask how large the effects are. Small ones are often linear, and large ones often aren't.",
    "If it passes, add. If it doesn't, work with the whole cause at once.",
  ],
  say: {
    ask: "Two people push a car, and its braking distance goes as the square of its speed. Which can you add, the pushes or the distances, and why?",
    points: ["Forces add, so the car feels the sum of the two pushes", "The braking distance goes as the square of the speed", "Twice the speed takes four times the distance, not twice", "So the distances at two speeds don't add up to the distance at their sum"],
    model: "You can add the pushes. Each person contributes fully, and the car feels the sum. The braking distances don't add. At twice the speed the car needs four times the distance, because it goes as the square. So I can't add the distance at 30 to the distance at 20 and get the distance at 50. Adding only works where twice the cause gives twice the effect.",
  },
  step: "Why adding works",
  make: (r, level): Made | null => {
    if (!r.chance(0.3)) return linearCases(r, level);
    if (level === 3) {
      const a = r.pick([15, 20, 25, 30, 35, 40, 45, 50, 60]), true_ = sin(rad(a)), off = 100 * (rad(a) / true_ - 1);
      return asked(r, "%", "Turn the angle into radians first, then compare it with its sine.", {
        question: `A pendulum is pulled back in proportion to the sine of its angle. With a plain spring, the pull would go as the angle itself. At ${a}°, by what percentage is the angle, in radians, larger than its sine?`,
        right: { value: off, why: `${a}° is ${num(rad(a), 4)} radians, and sin ${a}° = ${num(true_, 4)}. The first is ${num(off)} percent larger.` },
        wrong: [
          { value: 100 * (1 - true_), why: `You compared the sine with 1, but it has to be compared with the angle in radians.`, mistake: "stopped-early", work: [`1 − ${num(true_, 4)} = ${num(1 - true_)}`] },
          { value: 100 * rad(a), why: "That's the angle itself, not how far off it is.", mistake: "stopped-early", work: [`${a}° = ${num(rad(a), 4)} radians`] },
        ],
        solution: [`To turn degrees into radians, multiply by π/180: ${a}° is ${num(rad(a), 4)}.`, `sin ${a}° = ${num(true_, 4)}.`, `Divide: ${num(rad(a), 4)} / ${num(true_, 4)} = ${num(rad(a) / true_, 5)}. So the angle is ${num(off)} percent larger.`],
        sense: a <= 25 ? "That's so little that a pendulum with swings like these is practically a spring." : "Now it starts to show. A wide swing takes a little longer than a small one.",
        proof: () => 100 * (rad(a) / area(cos, 0, rad(a)) - 1),
      });
    }
    const k = level === 1 ? 1 : r.pick([2, 3, 5]), x = r.pick([1, 2, 3, 4]), y = r.pick([1, 2, 3, 4, 5]), need = k * (x + y) ** 2, thing = r.pick(["A soft bumper", "A strange spring", "A rubber block", "A cushion"]);
    if (x === y) return null;
    return asked(r, "N", "Put the whole distance into the rule at once, then square it.", {
      question: `${thing} pushes back with ${k === 1 ? "x²" : `${k} x²`} newtons when you press it in by x centimeters. So ${x} cm takes ${k * x * x} N, and ${y} cm takes ${k * y * y} N. How much does ${x + y} cm take?`,
      right: { value: need, why: `${k === 1 ? "" : `${k} × `}${x + y}² = ${need} N. You have to square the whole distance.` },
      wrong: [
        { value: k * (x * x + y * y), why: "You added the two pushes. That works only if there's no square in the rule.", mistake: "adding-for-granted", work: [`${k * x * x} + ${k * y * y} = ${k * (x * x + y * y)} N`] },
        { value: k * (x + y), why: "You left out the square.", mistake: "wrong-power", work: [`${k === 1 ? "" : `${k} × `}${x + y}${k === 1 ? " N" : ` = ${k * (x + y)} N`}`] },
        { value: (k * (x * x + y * y)) / 2, why: "You took the average of the two. But pressing it in farther has to take more than either one.", mistake: "took-the-middle", work: [`(${k * x * x} + ${k * y * y}) / 2 = ${num((k * (x * x + y * y)) / 2)} N`] },
      ],
      solution: ["The rule has a square in it, so the pushes for the parts don't add.", `Put in the whole distance: ${x} + ${y} = ${x + y} cm.`, `${k === 1 ? "" : `${k} × `}${x + y}² = ${need} N.`],
      sense: `That's ${num(need - k * (x * x + y * y))} N more than the two parts together, because the last centimeters are the hardest.`,
      // Press it in bit by bit and add up how much the force grows each time.
      proof: () => { let force = 0; const dx = (x + y) / 10000; for (let i = 0; i < 10000; i++) force += 2 * k * (i + 0.5) * dx * dx; return force; },
    });
  },
};

const freePart: Idea = {
  id: "free-part", name: "The part that comes from the start",
  spot: "A block is pushed but didn't start out on the steady curve. Or two runs have the same push and different starts.",
  teach: [
    "Picture a child walking down the street with a dog that runs around. The dog goes wherever the child goes, plus its own running back and forth. If you know the child's path and the dog's running, you just add them.",
    "A pushed block moves in the same two layers. One is the steady motion that goes with the push. The other is a free motion, the kind you get when you pull a block aside and let go. A free motion needs no push, so you can add it without changing the push.",
    "How big is the free part? It's whatever is missing at the start. If the steady curve is at 6 cm at the first moment and the block is really at 2 cm, the free part starts at −4 cm. From then on it swings and fades as if nobody were pushing.",
    "This gives you something handy. Take two runs with the same push and different starts. The difference between them is a free motion, because the push has dropped out.",
  ],
  see: {
    demo: { plot: "switchon" },
    guess: "Set the rhythm of the push to 2 and leave the damping at 0.1. The gap between the two curves is the free part, and after about 60 units of time it's almost gone. Now raise the damping to 0.5. When will the curves merge?",
    saw: "After about 12 units, five times sooner. The free part fades as e^(−γ t/2), so with five times the damping it needs a fifth of the time. The steady curve has the same rhythm in both cases.",
  },
  plan: [
    "Write down where the block really is at the start and where the steady curve is. The difference is the free part.",
    "Let the free part fade as if there were no push.",
    "If you're asked for the position, add the steady motion at that moment.",
    "For two runs with the same push, the only difference is a free motion.",
  ],
  say: {
    ask: "Two identical machines shake two identical blocks, but one block was started differently. Why do they move the same way after a while?",
    points: ["Each motion is a steady part plus a free part", "The push sets the steady part, so it's the same for both", "The start only sets the free part", "Nothing feeds the free part, so friction uses it up"],
    model: "Each block does two things at once. It follows the push, and on top of that it rings from the way it started. The first part is the same for both blocks, because the push is the same. The second part is different, but nothing feeds it, so friction takes a share of it in every swing and eventually it's gone. After that both blocks just follow the push, and nobody can tell how they started.",
  },
  step: "The motion you can always add",
  before: { lesson: "transients", what: "how a free swing fades, always by the same share" },
  make: (r, level): Made | null => {
    /** What is left of 1 when a half goes in every `half`, in small steps. */
    const left = (time: number, half: number) => { let x = 1; const n = Math.round((1000 * time) / half); for (let i = 0; i < n; i++) x *= 1 - 0.000692907; return x; };
    const thing = r.pick(["A block on a spring", "A sign over a shop", "A machine on rubber feet", "A buoy", "A hanging lamp"]);
    if (level === 1) {
      const n = r.pick([2, 3, 3, 4]), size = r.pick([2, 3, 4, 6, 8, 10, 12, 16]), half = r.pick([2, 3, 4, 5, 6, 8, 10, 15, 20]), t = n * half, out = size / 2 ** n;
      return asked(r, "cm", `How many times does it halve in ${t} s?`, {
        question: `${thing} is shaken in a steady rhythm. At the start it's ${size} cm away from the steady curve, so a free swing of ${size} cm is mixed in. The free swing halves every ${half} s. How big is it after ${t} s?`,
        right: { value: out, why: `${t} / ${half} = ${n} halvings: ${Array.from({ length: n + 1 }, (_, i) => num(size / 2 ** i)).join(", ")} cm.` },
        wrong: [
          { value: size / (2 * n), why: `You divided by 2 × ${n}, as if every stretch took away an equal part. But each one halves what's still there, so you divide by ${Array(n).fill(2).join(" × ")} = ${2 ** n}.`, mistake: "same-amount", work: [`${size} / ${2 * n} = ${num(size / (2 * n))} cm`] },
          { value: 0, why: `If it lost ${num(size / 2)} cm every ${half} s, it would be gone after ${2 * half} s. But the loss shrinks along with the swing.`, mistake: "same-amount", work: [`${size} − 2 × ${num(size / 2)} = 0 cm`] },
          { value: size / 2, why: `That's after ${half} s. There ${n === 2 ? "is one more halving" : `are ${n - 1} more halvings`} to go.`, mistake: "stopped-early", work: [`${size} / 2 = ${num(size / 2)} cm`] },
          { value: size - out, why: "That's how much is gone. The question asks how much is left.", mistake: "stopped-early", work: [`${size} − ${num(out)} = ${num(size - out)} cm`] },
        ],
        solution: ["Nothing pushes the free part, so it fades as if the thing were left alone.", `${t} / ${half} = ${n}, so it halves ${times(n)}.`, `${Array.from({ length: n + 1 }, (_, i) => num(size / 2 ** i)).join(", ")}: after ${t} s it's ${num(out)} cm.`],
        sense: "Wait a few more halvings and only the steady curve is left, however it started.",
        proof: () => size * left(t, half),
      });
    }
    if (level === 2) {
      const steady = r.pick([3, 4, 5, 6, 8, 10]), real = r.pick([-6, -4, -3, -2, 0, 1, 2]), free = abs(real - steady), n = r.pick([1, 2, 3]), half = r.pick([2, 3, 5, 6, 10]), t = n * half, out = free / 2 ** n;
      return asked(r, "cm", "How far is it from the steady curve at the start? That's the size of the free part.", {
        question: `${thing} is being shaken. When the clock starts, the steady motion would be at +${steady} cm, standing still for a moment. But really it's held ${real === 0 ? "at 0 cm" : `at ${real < 0 ? num(real) : `+${real}`} cm`} and let go at that moment. Free swings halve every ${half} s. How big is the free part after ${t} s?`,
        right: { value: out, why: `At the start the free part is ${num(real)} − ${steady} = ${num(real - steady)} cm, so its size is ${free}. After ${n === 1 ? "one halving" : `${n} halvings`} it's ${num(out)} cm.` },
        wrong: [
          { value: abs(real) / 2 ** n, why: `You let the ${abs(real)} cm of the real start fade. But the free part is the distance from the steady curve, not from zero.`, mistake: "one-part-only", work: [`${abs(real)} halved ${times(n)} is ${num(abs(real) / 2 ** n)} cm`] },
          { value: steady / 2 ** n, why: `You let the steady part fade, but the push keeps that one going. What fades is the difference, ${free} cm.`, mistake: "one-part-only", work: [`${steady} halved ${times(n)} is ${num(steady / 2 ** n)} cm`] },
          ...(real < 0 ? [{ value: abs(steady + real) / 2 ** n, why: `From ${num(real)} to +${steady} is ${free} cm, not ${abs(steady + real)}, because the two are on opposite sides of zero.`, mistake: "out-of-step", work: [`${steady} and ${abs(real)} are ${abs(steady + real)} apart`] }] : []),
          { value: free, why: "That's the size at the start. It has been fading ever since.", mistake: "stopped-early", work: [`${steady} − ${safe(real)} = ${free}`] },
        ].filter((w) => w.value > 0),
        solution: [`The real motion is the steady part plus the free part, so at the start ${num(real)} = ${steady} + free part.`, `So the free part starts at ${num(real)} − ${steady} = ${num(real - steady)} cm. Both motions stand still at that moment, so this is its full size, ${free} cm.`, `In ${t} s it halves ${times(n)}: ${num(out)} cm.`],
        sense: "If it had started right on the steady curve, there would be no free part at all.",
        proof: () => abs(real - steady) * left(t, half),
      });
    }
    // A real block: ω₀ = 3, some drag. From the drag come the place after a free start and the place after a pushed start from rest.
    const own = 3, drag = r.pick([0.2, 0.4, 0.6, 0.8, 1]), t = r.pick([0.8, 1, 1.2, 1.5, 2, 2.2, 2.5]), ten = 10, w = sqrt(own * own - (drag * drag) / 4);
    const share = exp((-drag * t) / 2) * (cos(w * t) + (drag / 2 / w) * sin(w * t)), freeAt = round(ten * share, 2), pushedAt = r.pick([2, 3, 4, 5, 6, -2, -3, 7]), start = r.pick([5, 20, 15, 4, -5, -10, 2, 6]);
    const add = (freeAt * start) / ten, out = pushedAt + add;
    if (abs(freeAt) < 0.8 || abs(out) < 0.4 || abs(add) < 0.3) return null;
    return asked(r, "cm", "The difference between the two pushed runs is a free motion. How big is it at that moment?", {
      question: `Let go from rest at +10 cm and left alone, a block is at ${freeAt < 0 ? num(freeAt) : `+${num(freeAt)}`} cm after ${num(t)} s. Shaken by a machine, starting from rest at 0, it's at ${pushedAt < 0 ? num(pushedAt) : `+${pushedAt}`} cm after ${num(t)} s. Now it's shaken in exactly the same way, but let go from rest at ${start < 0 ? num(start) : `+${start}`} cm. Where is it after ${num(t)} s?`,
      right: { value: out, why: `A free motion from ${num(start)} cm is ${safe(start / ten)} times the one from 10 cm, so it's at ${num(add)} cm. Add the pushed run and you get ${num(pushedAt)} ${add < 0 ? "−" : "+"} ${num(abs(add))} = ${num(out)} cm.` },
      wrong: [
        { value: pushedAt + start, why: `You added the starting ${num(start)} cm as it was. But that part has been moving and fading for ${num(t)} s.`, mistake: "stopped-early", work: [`${num(pushedAt)} ${start < 0 ? "−" : "+"} ${abs(start)} = ${num(pushedAt + start)} cm`] },
        { value: pushedAt + freeAt, why: `You used the free motion from 10 cm. This one starts at ${num(start)} cm, so you have to scale it first.`, mistake: "one-part-only", work: [`${num(pushedAt)} ${freeAt < 0 ? "−" : "+"} ${num(abs(freeAt))} = ${num(pushedAt + freeAt)} cm`] },
        { value: pushedAt - add, why: "The free part went in with the wrong sign.", mistake: "out-of-step", work: [`${num(pushedAt)} ${add < 0 ? "+" : "−"} ${num(abs(add))} = ${num(pushedAt - add)} cm`] },
        { value: add, why: "That's only the free part. The machine moves the block too.", mistake: "one-part-only", work: [`${num(freeAt)} × ${safe(start / ten)} = ${num(add)} cm`] },
      ].filter((w) => w.value !== 0),
      solution: [
        "By superposition, the motion is the pushed motion from 0 plus a free motion that starts at the new position.",
        `Free motions scale. From 10 cm it gets to ${num(freeAt)} cm, so from ${num(start)} cm it gets to ${num(freeAt)} × ${safe(start / ten)} = ${num(add)} cm.`,
        `Add the pushed run: ${num(pushedAt)} ${add < 0 ? "−" : "+"} ${num(abs(add))} = ${num(out)} cm.`,
      ],
      sense: "You didn't need to know the mass, the spring, the friction or the push. Two test runs were enough.",
      // Build a block that does what the two test runs say, then really let it go from the new place.
      proof: () => {
        const run = (x: number, d: number, force: number) => moving({ x }, (b) => [force - own * own * b.x - d * b.vx, 0], (b) => b.t > t - 0.0005, 0.001).x;
        const d = solve((q) => (run(ten, q, 0) - freeAt) * (run(ten, 1.4, 0) > run(ten, 0, 0) ? 1 : -1), 0, 1.4), force = (100 * pushedAt) / run(0, d, 100);
        return run(start, d, force);
      },
    });
  },
};

/**
 * Blocks that ring, looked at once a second: x(next) = a x(now) + b x(before). A tap puts in the first number.
 * Every damped swing keeps such a rule, so the list of its places can be followed second by second.
 */
const RINGS = [
  { a: 1, b: -0.5, one: 8, list: [8, 8, 4, 0, -2, -2, -1] }, { a: 1, b: -0.5, one: 12, list: [12, 12, 6, 0, -3, -3, -1.5] }, { a: 0.5, b: -0.5, one: 16, list: [16, 8, -4, -6, -1, 2.5, 1.75] },
  { a: 1.5, b: -0.75, one: 8, list: [8, 12, 12, 9, 4.5, 0, -3.375] }, { a: 1, b: -0.25, one: 16, list: [16, 16, 12, 8, 5, 3, 1.75] }, { a: 0.5, b: -0.25, one: 16, list: [16, 8, 0, -2, -1, 0, 0.25] },
  { a: 0.5, b: -0.75, one: 8, list: [8, 4, -4, -5, 0.5, 4, 1.625] }, { a: 0, b: -0.5, one: 12, list: [12, 0, -6, 0, 3, 0, -1.5] },
] as const;
/** The place at a moment, second by second, with the taps going in as they come. */
const ringing = ({ a, b, one }: (typeof RINGS)[number], taps: readonly (readonly [at: number, strength: number])[], now: number) => {
  let before = 0, x = 0;
  for (let t = 1; t <= now; t++) { const next = a * x + b * before + one * (taps.find(([at]) => at === t - 1)?.[1] ?? 0); before = x; x = next; }
  return x;
};
const mark = (x: number) => (x > 0 ? `+${num(x)}` : num(x));

const rowOfTaps: Idea = {
  id: "row-of-taps", name: "A push is a series of taps",
  spot: "You know how something rings after one tap, and now it's tapped several times or pushed for a while.",
  teach: [
    "When you eat something, it stays with you for some hours, most of it at first and less later on. How full you are at eight in the evening comes from all of the day's meals. Breakfast counts with what's left after twelve hours, lunch with what's left after seven, and a big meal counts more than a small one. So you add them all up.",
    "A tapped block remembers in the same way. One tap gives a certain curve of ringing. Any other tap gives the same curve, only later, and taller if the tap is harder. Where the block is now is the sum of what's left from all of them.",
    "So make a list with three things for each tap: its strength, its age now, and what the curve shows at that age. Multiply the first by the third and add up the lines. The oldest tap has the greatest age, even though it comes first in the list.",
    "A steady push is just many small taps, one right after another. The curve after a tap of strength 1 is called the Green's function: G(s) = e^(−γ s/2) sin(ω₁ s) ÷ (m ω₁), at a time s after the tap.",
  ],
  see: {
    demo: { plot: "taps" },
    guess: "Replace a steady push of 3 seconds with a single tap in the middle, and the block swings too far, to about 2.6 instead of 1.7. How many taps do you need before the two agree to about a twentieth: 3, 10, or 20?",
    saw: "Three are enough. With 2 taps it reaches 1.9, with 3 it reaches 1.8, and with 5 you can hardly see a difference. The taps just have to be close together compared with one swing, which takes about 6 seconds here.",
  },
  plan: [
    "Make a line for each tap: its strength, and its age = now minus the time of the tap.",
    "Look up where the block is at that age after a tap of strength 1.",
    "Multiply by the strength of the tap.",
    "Add all the lines with their signs. A tap that hasn't happened yet doesn't count.",
  ],
  say: {
    ask: "Why is popping one balloon in a concert hall enough to find out how any music would sound there?",
    points: ["The pop is one sharp tap on the air", "The recording shows what the hall does with one tap", "Music is a long series of taps, some strong and some weak", "Each one gives the same echoes, later and scaled, and they all add"],
    model: "The pop is practically a single tap. The recording tells me everything the hall does with one tap, the direct sound and all the echoes. Music is a long series of tiny taps, and each one brings the same echoes, only later, and louder or softer. Air is linear for sounds like these, so I just add them all up, and a computer can do that.",
  },
  step: "Chop the push into taps",
  before: { lesson: "transients", what: "how a block rings and fades after it is let go" },
  make: (r, level): Made | null => {
    const thing = r.pick(["a block on a spring", "a buoy", "a hanging sign", "a springy plank", "a loose floorboard"]);
    if (level <= 2 || r.chance(0.5)) {
      const ring = r.pick(RINGS), list = ring.list.slice(0, level === 1 ? 6 : 5), at = (age: number) => (age < 1 ? 0 : (ring.list[age - 1] ?? 0));
      const told = `One plain tap puts ${thing} at ${list.map(mark).join(", ")} mm after ${list.slice(1).map((_, i) => i + 1).join(", ")} and ${list.length} seconds.`;
      if (level === 1) {
        const when = r.pick([0, 0, 1, 2, 3, 4]), age = r.int(1, 4), k = when ? r.pick([1, 1, 2, 3]) : r.pick([2, 3, 4, 5]), now = when + age, out = k * at(age);
        if (out === 0 || now > list.length) return null;
        const tapped = k === 1 ? "just as hard" : `${fold(k)} as hard`;
        return asked(r, "mm", "How old is the tap at that moment, and how strong is it?", {
          question: `${told} Once it's at rest again, you tap it ${tapped} when your clock shows ${many(when, "second")}. Where is it when the clock shows ${many(now, "second")}?`,
          right: { value: out, why: `The tap is ${many(age, "second")} old then. A plain tap would give ${mark(at(age))} mm${k === 1 ? "." : `, and this one gives ${k} × ${safe(at(age))} = ${num(out)} mm.`}` },
          wrong: [
            { value: k * at(now), why: `You looked up ${many(now, "second")}, the time on the clock. But the tap came at ${when} s, so it's only ${many(age, "second")} old.`, mistake: "wrong-age", work: [`The list at ${now} s: ${mark(at(now))} mm`] },
            { value: at(age), why: "That's what the first, plain tap would give at this age. This one is harder, and everything grows with it.", mistake: "stopped-early" },
            { value: k * at(age + 1), why: "You counted one second too many. The first number in the list goes with an age of 1 second.", mistake: "wrong-age", work: [`At an age of ${age + 1} s: ${mark(at(age + 1))} mm`] },
            { value: k * at(age - 1), why: "You counted one second too few.", mistake: "wrong-age", work: [`At an age of ${age - 1} s: ${mark(at(age - 1))} mm`] },
          ].filter((w) => w.value !== 0),
          solution: [`Age of the tap: ${now} − ${when} = ${many(age, "second")}.`, `At that age, a plain tap gives ${mark(at(age))} mm.`, k === 1 ? `This tap is just as hard, so the block is at ${num(out)} mm.` : `This tap is ${fold(k)} as hard, so ${k} × ${safe(at(age))} = ${num(out)} mm.`],
          sense: "The spring, the mass and the friction never change, so the same tap always gives the same curve.",
          proof: () => ringing(ring, [[when, k]], now),
        });
      }
      const count = level === 2 ? 2 : 3, gap = r.pick([1, 1, 2]), first = 0, taps = Array.from({ length: count }, (_, i): [number, number] => [first + i * (count === 3 ? 1 : gap), r.pick(level === 2 ? [1, 1, 2, 3] : [1, 2, 3, -1, -2])]);
      const now = taps[count - 1][0] + r.int(1, 2), lines = taps.map(([when, k]) => ({ when, k, age: now - when, x: k * at(now - when) })), out = lines.reduce((t, l) => t + l.x, 0);
      if (out === 0 || lines.some((l) => l.age > list.length) || taps.every(([, k]) => k === taps[0][1]) !== (level === 3 && r.chance(0.3))) return null;
      const say = (k: number) => (abs(k) === 1 ? (k > 0 ? "a plain tap" : "a plain tap from the other side") : `a tap ${fold(abs(k))} as hard${k < 0 ? " from the other side" : ""}`);
      const swapped = lines.reduce((t, l, i) => t + taps[count - 1 - i][1] * l.x / l.k, 0);
      return asked(r, "mm", "Every tap has its own age, so make one line for each.", {
        question: `${told} Once it's at rest again, you give it ${taps.map(([when, k], i) => `${say(k)} at ${when} s${i === count - 1 ? "" : i === count - 2 ? " and " : ", "}`).join("")}. Where is it at ${now} s?`,
        right: { value: out, why: `${lines.map((l) => `${l.k === 1 ? "" : `${num(l.k)} × `}${safe(at(l.age))} at an age of ${l.age} s`).join(", ")}. Together that's ${num(out)} mm.` },
        wrong: [
          { value: swapped, why: "You gave the taps each other's ages. The first tap is the oldest one.", mistake: "wrong-age", work: [`${sum(lines.map((l, i) => (taps[count - 1 - i][1] * l.x) / l.k))} = ${num(swapped)} mm`] },
          { value: lines[count - 1].x, why: "That's the last tap alone. The block is still ringing from before.", mistake: "one-part-only", work: [`${num(lines[count - 1].k)} × ${safe(at(lines[count - 1].age))} = ${num(lines[count - 1].x)} mm`] },
          { value: lines.reduce((t, l) => t + at(l.age) * Math.sign(l.k), 0), why: "You treated all the taps as equally hard. But a harder tap makes a taller curve.", mistake: "one-part-only", work: [`${sum(lines.map((l) => at(l.age) * Math.sign(l.k)))} = ${num(lines.reduce((t, l) => t + at(l.age) * Math.sign(l.k), 0))} mm`] },
          { value: lines[0].x, why: "That's the first tap alone. What came later counts too.", mistake: "one-part-only", work: [`${num(lines[0].k)} × ${safe(at(lines[0].age))} = ${num(lines[0].x)} mm`] },
        ].filter((w) => w.value !== 0),
        solution: [...lines.map((l) => `The tap at ${l.when} s is ${many(l.age, "second")} old: ${num(l.k)} × ${safe(at(l.age))} = ${num(l.x)} mm.`), `Add them: ${sum(lines.map((l) => l.x))} = ${num(out)} mm.`],
        sense: level === 2 ? "It doesn't matter that the block is already moving when the second tap comes. The two motions add." : "This is how a computer works out the answer to any push at all, tap by tap.",
        proof: () => ringing(ring, taps, now),
      });
    }
    const m = r.pick([0.5, 1, 2, 4]), F = r.pick([200, 400, 500, 1000, 2000]), dt = r.pick([0.001, 0.002]), [half, w1, w0] = r.pick(TRIPLES.slice(0, 10).filter((t) => t[0] < t[1])), age = r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4]);
    const v = (F * dt) / m, out = (100 * v * exp(-half * age) * sin(w1 * age)) / w1;
    if (w1 * age > 2.9 || abs(out) < 0.1 || out > 40 || v > 4) return null;
    return asked(r, "cm", "The tap gives it a velocity of F Δt/m. After that it swings freely: x = (velocity/ω₁) e^(−γ s/2) sin ω₁ s, with the angle in radians.", {
      question: `A ${m} kg block on a spring is at rest. Without friction its natural rhythm would be ω₀ = ${w0}, and its damping is γ = ${2 * half}, both per second. A hammer taps it with ${num(F)} N for ${dt} s. How far from its resting place is the block ${num(age)} s after the tap?`,
      right: { value: out, why: `The tap gives ${num(F)} × ${dt} / ${m} = ${num(v)} m/s, and ω₁ = ${w1}. So x = ${num(v)} / ${w1} × e^(−${num(half * age)}) × sin ${num(w1 * age)} = ${num(out / 100)} m.` },
      wrong: [
        { value: 100 * v * age, why: "You let it keep going at the velocity from the tap. But the spring and the friction hold it back from the first moment.", mistake: "one-part-only", work: [`${num(v)} × ${num(age)} = ${num(v * age)} m`] },
        { value: (100 * v * sin(w1 * age)) / w1, why: "The fading factor is missing. Friction has been at work ever since the tap.", mistake: "one-part-only", work: [`${num(v)} / ${w1} × sin ${num(w1 * age)} = ${num((v * sin(w1 * age)) / w1)} m`] },
        { value: m === 1 ? out * w1 : out * m, why: m === 1 ? "You didn't divide by ω₁. With the same top speed, a quicker swing is a smaller one." : "You left out the mass. The same tap gives a heavier block less velocity.", mistake: m === 1 ? "stopped-early" : "one-part-only", work: m === 1 ? [`${num(v)} × e^(−${num(half * age)}) × sin ${num(w1 * age)} = ${num((out * w1) / 100)}`] : [`${num(F)} × ${dt} = ${num(F * dt)}`] },
      ],
      solution: [
        `The tap gives the block a momentum of F Δt = ${num(F)} × ${dt} = ${num(F * dt)} kg·m/s, so it starts at ${num(F * dt)} / ${m} = ${num(v)} m/s.`,
        `Its rhythm is ω₁ = √(${w0}² − ${half}²) = ${w1} radians per second.`,
        `Starting from the middle, it swings as x = (${num(v)} / ${w1}) e^(−${half} s) sin(${w1} s), with s the time since the tap.`,
        `At s = ${num(age)}: ${num(v / w1)} × ${num(exp(-half * age))} × ${num(sin(w1 * age))} = ${num(out / 100)} m, which is ${num(out)} cm.`,
      ],
      sense: "The block hardly moves during such a short tap. That's why only the force times the time matters, not the shape of the tap.",
      // Push it for a very short time in tiny steps, and then let it swing.
      proof: () => {
        const brief = 2e-4, spring = (b: { x: number; vx: number }) => -w0 * w0 * b.x - 2 * half * b.vx, dt2 = (age - brief / 2) / 4000;
        const hit = moving({}, (b) => [(F * dt) / brief / m + spring(b), 0], (b) => b.t > brief - 5e-7, 1e-6);
        return 100 * moving({ x: hit.x, vx: hit.vx }, (b) => [spring(b), 0], (b) => b.t > age - brief / 2 - dt2 / 2, dt2).x;
      },
    });
  },
};

const oneCurve: Idea = {
  id: "one-curve", name: "Width, height and ringing are one number",
  spot: "You know how wide a resonance peak is, how long something rings, or how much farther it swings at resonance, and you need one from another. Or a push contains several tones, and you're asked what each one does.",
  teach: [
    "Compare a wine glass with a wooden cup. The glass rings for seconds, and only a voice at exactly its pitch makes it tremble. The cup just goes tock, and any sound shakes it a little. Ringing for a long time and being picky aren't two properties that happen to go together. They're the same one.",
    "Why? A push that's slightly off slowly drifts out of step. If the glass remembers only the last few pushes, that doesn't matter. But if it remembers the last thousand, they have to agree over a thousand swings or they cancel.",
    "One number, Q, says it all. The peak is Q times as high as the swing for a slow push. Its width, measured where the energy is at half, is the natural frequency divided by Q. And once the push stops, the thing keeps swinging for Q radians, or Q/6.28 cycles, until 37 percent of the energy is left. So if you know one of the three, you know the others.",
    "The peak also tells you what happens with a push that isn't a pure tone. Split it into its tones and read off the curve for each. A weak tone near the natural rhythm can do more than a strong one far from it.",
  ],
  see: {
    demo: { plot: "tuner" },
    guess: "Tune the radio to 1,000 kHz with Q at 50. The station at 900 kHz comes in at 9 percent. Now double Q to 100. How much is left of the station at 900?",
    saw: "About 5 percent, half as much. Far from the peak, the current falls as 1/Q. With Q at 20 it's 23 percent, and with 5 it's 69. Power goes as the square, so 9 percent of the current is less than 1 percent of the power.",
  },
  plan: [
    "Find Q from what you're given: frequency over width, or 2π times the number of cycles it rings.",
    "Use the full width of the peak, from one side to the other, where the energy is at half.",
    "For the ringing, Q radians is Q/6.28 cycles. Divide by the frequency to get the time.",
    "Check: a narrow peak, long ringing and a high peak all go together.",
  ],
  say: {
    ask: "How can you tell from a circuit's resonance curve how long it rings, without a clock?",
    points: ["The width of the peak and its frequency give you Q", "Q is also the number of radians it rings", "6.28 radians make one cycle", "The frequency tells you how long a cycle takes"],
    model: "I take the frequency of the peak and divide it by the width at half the energy. That's Q. The same number tells me how many radians the circuit keeps ringing until about a third of the energy is left. Dividing by 6.28 gives me cycles, and the frequency tells me how long each one takes. A narrow peak means long ringing.",
  },
  step: "Everything that swings, on one page",
  before: { lesson: "transients", what: "what Q says about the energy lost in each swing" },
  make: (r, level): Made | null => {
    const [thing, f, unit, widths, sec] = r.pick([
      ["A radio circuit", r.pick([600, 800, 900, 1000, 1200, 1500]), "kHz", [5, 6, 8, 10, 12, 15, 20], "ms"], ["A wine glass", r.pick([500, 600, 800, 1000]), "Hz", [1, 2, 3, 4, 5], "s"], ["A quartz crystal", 32768, "Hz", [0.5, 1, 2], "s"], ["A footbridge", r.pick([1, 1.5, 2, 2.5]), "Hz", [0.02, 0.03, 0.04, 0.05], "s"], ["A tuning fork", r.pick([256, 330, 440, 512]), "Hz", [0.2, 0.4, 0.5], "s"], ["A microwave cavity", r.pick([2000, 3000, 5000, 9000]), "MHz", [0.5, 1, 2], "µs"],
    ] as const);
    // Kilohertz go with milliseconds and megahertz with microseconds, so the numbers need no powers of ten.
    const wide = r.pick(widths), Q = f / wide, time = 1 / (2 * PI * wide);
    if (level === 1) {
      if (r.chance(0.3)) {
        const slow = r.pick([0.1, 0.2, 0.5, 1, 2, 3]), q = r.pick([5, 8, 10, 20, 25, 40, 50]), body = r.pick(["A block on a spring", "A platform", "A steel strip", "A model tower", "A long shelf"]);
        if (slow * q > 60) return null;
        return asked(r, "mm", "How many times as far does it swing at resonance?", {
          question: `${body} has a Q of ${q}. Held steady, a small push moves it ${num(slow)} mm. How far to each side does it swing if the same push goes back and forth exactly at its natural rhythm?`,
          right: { value: slow * q, why: `At resonance the swing is Q times as big as for a slow push: ${q} × ${num(slow)} = ${num(slow * q)} mm.` },
          wrong: [
            { value: slow, why: "That's the answer for a slow push. At the right rhythm, each push adds to what's left of the earlier ones.", mistake: "one-part-only" },
            { value: slow * q * q, why: "Q goes in only once. It's the energy that is Q² times as large.", mistake: "wrong-power", work: [`${num(slow)} × ${q}² = ${num(slow * q * q)} mm`] },
            { value: (slow * q) / (2 * PI), why: "You divided by 2π. That turns radians of ringing into cycles, but the height of the peak is Q itself.", mistake: "cycles-for-radians", work: [`${num(slow)} × ${q} / 6.283 = ${num((slow * q) / (2 * PI))} mm`] },
          ],
          solution: ["Q tells you the height of the peak, meaning how many times as far the thing swings at resonance as for a slow push.", `${q} × ${num(slow)} = ${num(slow * q)} mm.`],
          sense: "The pushes are as weak as ever. The motion gets big because each swing builds on the ones before.",
          proof: () => { const drag = 1 / q, b = moving({}, (s) => [cos(s.t) - s.x - drag * s.vx, 0], (s) => s.t > 14 * q, 0.03); return slow * hypot(b.x, b.vx); },
        });
      }
      const whole = r.chance(0.5);
      return asked(r, "", "Q is the frequency of the peak divided by its full width at half the energy.", {
        question: `${thing} has its resonance peak at ${num(f)} ${unit}. ${whole ? `At half the energy, the peak is ${num(wide)} ${unit} wide.` : `Its energy drops to half when the push is ${num(wide / 2)} ${unit} too low or ${num(wide / 2)} ${unit} too high.`} What is its Q?`,
        right: { value: Q, why: `${whole ? "" : `The full width is 2 × ${num(wide / 2)} = ${num(wide)} ${unit}, and `}${num(f)} / ${num(wide)} = ${num(Q)}.` },
        wrong: [
          whole ? { value: Q / (2 * PI), why: "You divided by 2π, which gives the number of cycles it rings. Q is the plain ratio.", mistake: "cycles-for-radians", work: [`${num(Q)} / 6.283 = ${num(Q / (2 * PI))}`] } : { value: 2 * Q, why: "You used half the width. The peak reaches just as far to the other side.", mistake: "one-part-only", work: [`${num(f)} / ${num(wide / 2)} = ${num(2 * Q)}`] },
          { value: wide / f, why: "The fraction is upside down. A narrow peak has to have a large Q.", mistake: "upside-down", work: [`${num(wide)} / ${num(f)} = ${num(wide / f)}`] },
          { value: 2 * PI * Q, why: "The 2π doesn't belong here. The frequency and the width both count cycles, so their ratio is already right.", mistake: "cycles-for-radians", work: [`6.283 × ${num(Q)} = ${num(2 * PI * Q)}`] },
        ],
        solution: [whole ? "The width goes from half the energy on one side of the peak to half on the other, and here it's given." : `From half the energy on one side to half on the other is ${num(wide / 2)} + ${num(wide / 2)} = ${num(wide)} ${unit}.`, `Q = frequency / width = ${num(f)} / ${num(wide)} = ${num(Q)}.`],
        sense: `So the width is only ${num(100 / Q, 2)} percent of the frequency.`,
        // Walk along the energy curve from the peak until it is down to half.
        proof: () => { const energy = (q: number) => (x: number) => 1 / ((1 - x * x) ** 2 + (x / q) ** 2) / (q * q), side = (q: number) => solve((x) => 0.5 - energy(q)(x), 1, 1 + 1.5 / q) - solve((x) => energy(q)(x) - 0.5, 1 - 1.5 / Math.max(q, 2), 1); return 1 / solve((d) => side(1 / d) - wide / f, wide / f / 3, (3 * wide) / f); },
      });
    }
    if (level === 2) {
      const cycles = Q / (2 * PI);
      if (time < 0.005) return null;
      if (r.chance(0.6)) return asked(r, sec, "First get Q from the width. It rings for Q radians, and one cycle is 6.28 radians.", {
        question: `${thing} has its resonance peak at ${num(f)} ${unit}, and at half the energy the peak is ${num(wide)} ${unit} wide. Now the push stops. After how many ${sec === "s" ? "seconds" : sec === "ms" ? "milliseconds" : "microseconds"} is the energy down to 37 percent?${unit === "Hz" ? "" : ` (1 ${unit} is ${unit === "kHz" ? "one cycle per millisecond" : "one cycle per microsecond"}.)`}`,
        right: { value: time, why: `Q = ${num(f)} / ${num(wide)} = ${num(Q)} radians is ${num(cycles)} cycles, and those take ${num(cycles)} / ${num(f)} = ${num(time)} ${sec}.` },
        wrong: [
          { value: 1 / wide, why: "You treated Q as a number of cycles. It counts radians, and each cycle has 6.28 of them.", mistake: "cycles-for-radians", work: [`${num(Q)} / ${num(f)} = ${num(1 / wide)} ${sec}`] },
          { value: 2 * time, why: "That's for the size of the swing. The energy goes as the square, so it fades twice as fast.", mistake: "wrong-power", work: [`2 × ${num(time)} = ${num(2 * time)} ${sec}`] },
          { value: (2 * PI) / wide, why: "You multiplied by 6.28. But there are fewer cycles than radians.", mistake: "cycles-for-radians", work: [`6.283 × ${num(Q)} / ${num(f)} = ${num((2 * PI) / wide)} ${sec}`] },
          { value: cycles, why: "That's the number of cycles. The question asks for the time.", mistake: "stopped-early", work: [`${num(Q)} / 6.283 = ${num(cycles)}`] },
        ],
        solution: [`Q = frequency / width = ${num(f)} / ${num(wide)} = ${num(Q)}.`, `It rings for Q radians until the energy is at 37 percent. That's ${num(Q)} / 6.283 = ${num(cycles)} cycles.`, `One cycle takes 1/${num(f)} of a ${sec === "s" ? "second" : sec === "ms" ? "millisecond" : "microsecond"}, so altogether it's ${num(time)} ${sec}.`],
        sense: "The frequency drops out in the end. The time is 1 divided by 2π times the width, so only the width matters.",
        // Let the energy go in little sips, a share 2π/Q in every cycle.
        proof: () => { let left = 1, n = 0; const sip = (2 * PI) / Q / 1000; while (left > 1 / Math.E) { left -= left * sip; n++; } return n / 1000 / f; },
      });
      const [body, ts] = r.pick([["A glass", [0.1, 0.2, 0.5]], ["A steel bar", [0.5, 1, 2]], ["A tuning fork", [2, 4, 5]], ["A bell", [1, 2, 4]]] as const), t = r.pick(ts), fr = r.pick([200, 300, 440, 500, 800, 1000]), w = 1 / (2 * PI * t);
      return asked(r, "Hz", "How many cycles are there in that time, and how many radians? The number of radians is Q.", {
        question: `${body} vibrates ${num(fr)} times a second. After you hit it, its energy is down to 37 percent in ${many(t, "second")}. How wide is its resonance peak at half the energy, in Hz?`,
        right: { value: w, why: `It makes ${num(fr * t)} cycles, or ${num(2 * PI * fr * t)} radians, and that's Q. The width is ${num(fr)} / ${num(2 * PI * fr * t)} = ${num(w)} Hz.` },
        wrong: [
          { value: 1 / t, why: "You used the number of cycles for Q. But Q counts radians, 6.28 times as many.", mistake: "cycles-for-radians", work: [`${num(fr)} / ${num(fr * t)} = ${num(1 / t)} Hz`] },
          { value: w / 2, why: "That's the distance from the peak to one side. The width goes all the way across.", mistake: "one-part-only", work: [`${num(w)} / 2 = ${num(w / 2)} Hz`] },
          { value: 2 * PI * fr * t, why: "That's Q. The width is the frequency divided by it.", mistake: "stopped-early", work: [`6.283 × ${num(fr * t)} = ${num(2 * PI * fr * t)}`] },
        ],
        solution: [`In ${many(t, "second")} it makes ${num(fr)} × ${num(t)} = ${num(fr * t)} cycles.`, `Each one is 6.283 radians, so it rings for ${num(2 * PI * fr * t)} radians. That's Q.`, `Width = frequency / Q = ${num(fr)} / ${num(2 * PI * fr * t)} = ${num(w)} Hz.`],
        sense: "The longer it rings, the narrower the peak. The pitch itself doesn't matter.",
        proof: () => { const drag = solve((g) => { let left = 1; for (let i = 0; i < 2000; i++) left -= (left * g * t) / 2000; return 1 / Math.E - left; }, 0.01, 100); return drag / (2 * PI); },
      });
    }
    if (r.chance(0.35)) {
      // A push that jumps between +F and −F holds the tones 1, 3, 5, 7 times as fast, each 4/π F over that number.
      const m = r.pick([0.5, 1, 2, 4]), n = r.pick([3, 5, 7]), hit = r.chance(0.6), base = r.pick([1, 2, 3, 4]), drag = r.pick([0.5, 1, 2]), F = r.pick([2, 3, 4, 5, 8, 10]);
      const tone = n * base, own = hit ? tone : tone + r.pick([-3, -2, 2, 3, 5]);
      if (own < 4 || own <= base || own > 25) return null;
      const across = own * own - tone * tone, up = drag * tone, long = hypot(across, up), each = (4 * F) / PI / n / m, size = (100 * each) / long, first = (400 * F) / PI / m / hypot(own * own - base * base, drag * base);
      if (size < 0.2 || size > 40) return null;
      return asked(r, "cm", `This tone has ${n} times the rhythm of the push and 1/${n} of the strength of the first tone. The swing is F/m divided by the length of the arrow that goes ω₀² − ω² across and γ ω up.`, {
        question: `A machine pushes a ${m} kg block with ${F} N to the right, then suddenly ${F} N to the left, and so on, at a rhythm of ${base} ${base === 1 ? "radian" : "radians"} per second. The block has ω₀ = ${own} and γ = ${drag}, both per second. The push is a sum of pure tones. The first has 1.273 times ${F} N, and the one that's ${n} times as fast has 1/${n} of that. How far to each side does this faster tone alone make the block swing?`,
        right: { value: size, why: `This tone pushes with 1.273 × ${F} / ${n} = ${num(each * m)} N at ${tone} radians per second. The arrow goes ${num(across)} across and ${num(up)} up, so it's ${num(long)} long, and ${num(each)} / ${num(long)} = ${num(size / 100)} m.` },
        wrong: [
          { value: (100 * F) / m / long, why: `You put the whole ${F} N into this one tone. It has only part of that, 1.273 / ${n}.`, mistake: "one-part-only", work: [`${F} / ${m} = ${num(F / m)}`, `${num(F / m)} / ${num(long)} = ${num(F / m / long)} m`] },
          { value: first, why: `That's the swing from the first tone, at the push's own rhythm of ${base}. The question asks for the one that's ${n} times as fast.`, mistake: "one-part-only", work: [`1.273 × ${F} / ${m} = ${num(each * n)}`, `√(${num(own * own - base * base)}² + ${num(drag * base)}²) = ${num(hypot(own * own - base * base, drag * base))}`, `${num(each * n)} / ${num(hypot(own * own - base * base, drag * base))} = ${num(first / 100)} m`] },
          { value: (100 * each) / own ** 2, why: "That's how far a slow push this strong would move it. This one is fast, so its rhythm decides how big the swing gets.", mistake: "one-part-only", work: [`${num(each)} / ${own}² = ${num(each / own ** 2)} m`] },
          { value: size * m, why: "You left out the mass. The formula needs the push for each kilogram.", mistake: "one-part-only", work: [`${num(each * m)} / ${num(long)} = ${num((size * m) / 100)} m`] },
        ],
        solution: [
          "The block is linear, so each tone in the push makes its own swing, as if the others weren't there.",
          `The first tone has 1.273 × ${F} = ${num(each * m * n)} N. This one has 1/${n} of it, ${num(each * m)} N, and a rhythm of ${n} × ${base} = ${tone} radians per second.`,
          `F/m is ${num(each * m)} / ${m} = ${num(each)}.`,
          `The arrow: ${own}² − ${tone}² = ${num(across)} across and γ ω = ${drag} × ${tone} = ${num(up)} up. Its length is ${num(long)}.`,
          `The swing is ${num(each)} / ${num(long)} = ${num(size / 100)} m, or ${num(size)} cm.`,
        ],
        sense: size > 1.1 * first ? `The first tone is ${n} times as strong but makes only ${num(first)} cm. A weak tone near the natural rhythm beats a strong one far from it.` : `The first tone makes ${num(first)} cm. The whole motion is the sum of all these swings.`,
        // Push it with the real jumping push until it is steady, and see how much of this one tone is in the motion.
        proof: () => {
          const cycle = (2 * PI) / base, dt = cycle / (2 * Math.ceil((40 * own) / base)) / 4, wait = Math.ceil(14 / drag / cycle) * cycle, push = (t: number) => (((t / cycle) % 1) + 1) % 1 < 0.5 ? F : -F;
          let { x, vx: v } = moving({}, (b) => [push(b.t + 1e-9) / m - own * own * b.x - drag * b.vx, 0], (b) => b.t > wait - dt / 2, dt), c = 0, s = 0;
          for (let i = 0; i < Math.round(cycle / dt); i++) {
            const f = push((i + 0.5) * dt) / m;
            v += (f - own * own * x - drag * v) * (dt / 2); x += v * (dt / 2);
            c += x * cos(tone * (i + 0.5) * dt); s += x * sin(tone * (i + 0.5) * dt);
            x += v * (dt / 2); v += (f - own * own * x - drag * v) * (dt / 2);
          }
          return (100 * 2 * hypot(c, s) * dt) / cycle;
        },
      });
    }
    const near = r.pick([900, 920, 950, 980, 1010, 1020, 1050, 1080, 1100, 1200]), q = r.pick([5, 10, 20, 25, 40, 50, 80, 100]), x = near / 1000, power = r.chance(0.35), rest = abs(q * x - q / x), share = 1 / hypot(1, rest), out = 100 * (power ? share * share : share);
    if (out < 0.3 || out > 93) return null;
    return asked(r, "%", "At resonance, the coil's part and the capacitor's part are each Q times as long as R, and they cancel. How long are they for the other station, and what's left?", {
      question: `A radio circuit is tuned to 1,000 kHz and has a Q of ${q}. A second station, just as strong, broadcasts at ${num(near)} kHz. ${power ? "How much power does it bring into the circuit" : "How big is the current that it makes"}, in percent of what the station at 1,000 kHz does?`,
      right: { value: out, why: `At ${num(near)} kHz the coil has ${num(q * x, 4)} R and the capacitor ${num(q / x, 4)} R. That leaves ${num(rest)} R, so Z is ${num(1 / share)} R long and the current is 1 / ${num(1 / share)} = ${num(share)} of the full one.${power ? ` The power goes as its square, ${num(share * share)}.` : ""}` },
      wrong: [
        { value: 100 * (power ? share : share * share), why: power ? "That's the current. The power goes as its square." : "That's the power. The question asks for the current, which goes as its root.", mistake: "wrong-power", work: [power ? `The current is ${num(share)} of the full one.` : `${num(share)}² = ${num(share * share)}`] },
        { value: 100 * (power ? 1 / rest ** 2 : 1 / rest), why: "You left out the resistor. That's a good shortcut far from the peak, but not here.", mistake: "one-part-only", work: [`1 / ${num(rest)} = ${num(1 / rest)}`, ...(power ? [`${num(1 / rest)}² = ${num(1 / rest ** 2)}`] : [])] },
        { value: 100 * (1 / hypot(1, q * x + q / x)) ** (power ? 2 : 1), why: "You added the coil and the capacitor. One points up and the other down, so they work against each other.", mistake: "out-of-step", work: [`${num(q * x, 4)} R + ${num(q / x, 4)} R = ${num(q * x + q / x)} R`, `${power ? "The square of " : ""}1 / ${num(q * x + q / x)} is ${num((1 / hypot(1, q * x + q / x)) ** (power ? 2 : 1))}`] },
        { value: 100 * Math.min(x, 1 / x), why: "You let it fall in step with the frequency. But next to a peak the curve drops much faster than that, and faster still with a higher Q.", mistake: "wrong-power", work: [`${x < 1 ? `${num(near)} / 1,000` : `1,000 / ${num(near)}`} = ${num(Math.min(x, 1 / x))}`] },
      ].filter((w) => w.value < 100),
      solution: [
        `At 1,000 kHz the coil's part and the capacitor's part are both Q R = ${q} R long. They cancel, so only R is left.`,
        `The other station has ${num(x)} times the frequency. So the coil's part is ${num(x)} × ${q} R = ${num(q * x, 4)} R, and the capacitor's part is ${q} R / ${num(x)} = ${num(q / x, 4)} R.`,
        `They point in opposite directions, which leaves ${num(rest)} R.`,
        `With R across, the length of Z is √(1² + ${num(rest)}²) R = ${num(1 / share)} R. So the current is 1 / ${num(1 / share)} = ${num(share)} of the full one.`,
        ...(power ? [`The power goes as the square of the current: ${num(share * share)}, or ${num(out)} percent.`] : [`That's ${num(out)} percent.`]),
      ],
      sense: share < 0.2 ? "So the radio is practically deaf to the other station." : "So you'd hear both. You'd need a higher Q to tell them apart.",
      // Shake a real circuit with ω₀ = 1 until it is steady, once in each rhythm, and compare the largest currents.
      proof: () => { const current = (w: number) => { const b = moving({}, (s) => [cos(w * s.t) - s.x - s.vx / q, 0], (s) => s.t > 14 * q, 0.012); return hypot(b.x * w, b.vx); }; const ratio = current(x) / current(1); return 100 * (power ? ratio * ratio : ratio); },
    });
  },
};

const partnerCases = fromCases({
  1: [
    (r) => {
      const [part, does, mate, why, w1, y1, w2, y2] = r.pick([
        ["The coil L", "It resists every change in the current", "the mass of a block", "A mass resists every change in its velocity.", "the stiffness of the spring", "The stiffness goes with 1/C, because the capacitor is the part that pushes back.", "the friction", "Friction turns motion into heat. A coil without resistance keeps the energy."],
        ["The resistor R", "It needs a voltage as long as a current flows, and it gets warm", "the friction", "Friction needs a force as long as something moves, and it makes heat.", "the mass", "A mass needs no force to keep moving steadily. A resistor always needs its voltage.", "the spring", "A spring gives its energy back. A resistor doesn't."],
        ["The factor 1/C", "The voltage of a capacitor grows with the charge on it", "the stiffness of the spring", "The pull of a spring grows with the stretch in the same way.", "the mass", "That's the coil. The capacitor responds to how much charge there is, not to how the current changes.", "the friction", "That's the resistor. A capacitor gives back everything it takes in."],
        ["The charge q", "Its rate of change is the current", "the position of the block", "The rate of change of position is velocity, which goes with the current.", "the velocity of the block", "That goes with the current, which is how fast the charge changes.", "the force on the block", "That goes with the voltage, which does the pushing."],
        ["The current I", "It's how fast the charge changes", "the velocity of the block", "Velocity is how fast the position changes.", "the position of the block", "That goes with the charge.", "the acceleration of the block", "That goes with how fast the current changes."],
        ["The voltage V from outside", "It drives the circuit", "the push on the block", "The push drives the block.", "the velocity of the block", "That goes with the current. The voltage is what makes the current change.", "the energy of the block", "Energy isn't in the equation itself. It goes with the squares."],
      ] as const);
      return {
        question: `Put L × (rate of change of I) + R I + q/C = V next to m a + c v + k x = F. ${part.replace(/,$/, "")} is in the first one. What matches it in the second?`,
        right: [mate.charAt(0).toUpperCase() + mate.slice(1), `${does}. ${why}`],
        wrong: [[w1.charAt(0).toUpperCase() + w1.slice(1), y1, "wrong-partner"], [w2.charAt(0).toUpperCase() + w2.slice(1), y2, "wrong-partner"]],
        solution: ["Go through the two equations term by term.", `${part.replace(/,$/, "")}: ${does.charAt(0).toLowerCase()}${does.slice(1)}.`, `${why} So these two match.`],
        sense: "The two equations are the same, just with different letters, so matching parts do the same job in both.",
        because: `The energies match too. The coil stores ½ L I², like ½ m v², and the capacitor stores ½ q²/C, like ½ k x².`,
      };
    },
  ],
  2: [
    (r) => {
      const [change, match, effect, w1, y1, w2, y2] = r.pick([
        ["You put in a larger coil", "a heavier block", "Both make the swing slower", "a stiffer spring", "A stiffer spring makes the swing faster. That would be a smaller capacitor.", "more friction", "That would be more resistance. A larger coil doesn't turn more energy into heat."],
        ["You put in a smaller capacitor", "a stiffer spring", "Both make the swing faster", "a softer spring", "Stiffness goes as one over C. With less capacitance, the same charge pushes back harder.", "a lighter block", "That would be a smaller coil. It makes the swing faster too, but it's in a different place in the equation."],
        ["You put in a larger capacitor", "a softer spring", "Both make the swing slower", "a stiffer spring", "Stiffness goes as one over C. On a large capacitor, the same charge makes only a small voltage.", "a heavier block", "That would be a larger coil. It makes the swing slower too, but it's in a different place in the equation."],
        ["You add a resistor to the loop", "thicker oil around the block", "Both make it fade sooner", "a heavier block", "That would be a larger coil. It changes the rhythm but takes no energy.", "a softer spring", "That would be a larger capacitor. It takes no energy either."],
        ["You cool the wire, and its resistance drops", "less friction", "Both let it ring longer", "a lighter block", "That would be a smaller coil. Resistance has nothing to do with inertia.", "a stiffer spring", "That would be a smaller capacitor. Resistance doesn't push back."],
        ["You put twice the charge on the capacitor before you close the loop", "pulling the block out twice as far", "Both give a swing twice as big at the same rhythm", "giving the block twice the velocity", "That would be twice the current at the start. Here, nothing is flowing yet.", "a block with twice the mass", "That would be a coil twice as large. Here, all the parts stay the same."],
      ] as const);
      return {
        question: `${change}. What's the matching change for a block on a spring?`,
        right: [match.charAt(0).toUpperCase() + match.slice(1), `${effect}, and they're in the same place in the equation.`],
        wrong: [[w1.charAt(0).toUpperCase() + w1.slice(1), y1, "wrong-partner"], [w2.charAt(0).toUpperCase() + w2.slice(1), y2, "wrong-partner"]],
        solution: ["The partners are L and m, R and c, 1/C and k, and the charge q and the position x.", `Find the thing that changed and take its partner: ${match}.`, `Then check what happens. ${effect}.`],
        sense: "If your pick would make the swing change the wrong way, it's the wrong partner.",
        because: "Compare ω₀ = 1/√(L C) with ω₀ = √(k/m), and γ = R/L with γ = c/m. The two changes do exactly the same to the rhythm and to the fading.",
      };
    },
  ],
  3: [
    (r) => {
      const [machine, wish, read, why, w1, y1, w2, y2] = r.pick([
        ["a loudspeaker cone on its springy rim", "how hard the rim is pulling back at each moment", "The voltage on the capacitor", "The spring's pull is k x, and its partner is q/C.", "The voltage on the coil", "That goes with m a, the force that accelerates the cone.", "The current", "That goes with the velocity of the cone."],
        ["a tower in the wind", "how fast its top is moving", "The current", "The velocity goes with the current, which is how fast the charge changes.", "The charge on the capacitor", "That goes with the position of the top.", "The voltage from outside", "That goes with the force of the wind, and you set it yourself."],
        ["a washing machine on rubber feet", "how much power its dampers have to absorb", "The heat in the resistor", "The resistor plays the friction, so its heat matches what the dampers absorb.", "The energy in the coil", "That goes with the machine's energy of motion.", "The energy in the capacitor", "That goes with the energy in the springs."],
        ["a ship rolling in the waves", "how far it leans over", "The charge on the capacitor", "The position, which here is the angle, goes with the charge.", "The current", "That goes with how fast it rolls.", "The voltage on the resistor", "That goes with the friction of the water."],
      ] as const);
      return {
        question: `You build a circuit that follows the same equation as ${machine}, with a coil, a resistor and a capacitor in a row. You want to know ${wish}. What do you measure?`,
        right: [read, why],
        wrong: [[w1, y1, "wrong-partner"], [w2, y2, "wrong-partner"]],
        solution: ["Write one equation above the other: m a + c v + k x = F and L × (rate of change of I) + R I + q/C = V.", "Find what you want to know in the first one.", `Take whatever is in the same place in the second. ${why}`],
        sense: "This is how engineers tested towers and cars before there were fast computers.",
        because: "At every moment, each term of one equation is the same fixed multiple of the matching term in the other. So a meter at that spot shows what you want, just on a different scale.",
      };
    },
  ],
});

const sameEquation: Idea = {
  id: "same-equation", name: "A circuit is a block on a spring", concept: true,
  spot: "You're asked to match a coil, a resistor or a capacitor with mass, friction or a spring, or to use one in place of the other.",
  teach: [
    "Think of water in a U-shaped tube. Tip it, and the water swings up and down on the two sides. It has mass, so it doesn't stop in the middle. It rubs against the wall, so it calms down. And the higher it stands on one side, the harder it pushes back. Nobody would call it a block on a spring, but it does the same thing.",
    "A loop with a coil and a capacitor is another one of these. Charge piles up on the capacitor and pushes back, like the higher side of the water. The current keeps flowing even after that push is gone, because the coil won't let it stop all at once, just as the water's mass keeps it moving. And the resistance does the rubbing.",
    "So go by the job, not the looks. What resists a change in the flow? The mass m, and the coil L. What rubs? The friction c, and the resistance R. What pushes back harder the more there is? The stiffness k, and 1/C. Notice the one over: a small capacitor is a stiff spring.",
    "Then you can carry every formula over. √(k/m) becomes 1/√(L C), and c/m becomes R/L. Because of the root, a coil four times as large makes the swing only twice as slow.",
  ],
  see: {
    demo: { module: "oscillator", params: { springConstant: 25, mass: 1, damping: 0.5, displacement: 0.6 }, sliders: ["mass", "springConstant", "damping"] },
    guess: "Let this block play the part of a circuit. One full swing takes about 1.26 seconds. Say you replace the coil with one four times as large. Which slider is that, and how long will one swing take then?",
    saw: "It's the mass, from 1 to 4 kg. One swing now takes 2.5 seconds, twice as long and not four times. It also keeps going longer, because γ = c/m is now four times smaller, just as R/L would be.",
  },
  plan: [
    "Name the job of the part: does it resist a change, does it rub, or does it push back?",
    "Take its partner: L for m, R for c, 1/C for k, q for x, I for v, V for F.",
    "Carry over the formula: ω₀ = 1/√(L C), γ = R/L.",
    "Watch out for the root and the one over C when you scale.",
  ],
  say: {
    ask: "How is a coil like a heavy cart?",
    points: ["A cart is hard to get moving and hard to stop", "It takes a force to change its velocity", "A coil needs a voltage to change its current", "Once the current flows, a coil without resistance needs nothing to keep it going"],
    model: "A heavy cart doesn't mind moving, but it resists being sped up or slowed down. A coil is the same way with current. To make the current grow or shrink you need a voltage, but a steady current flows through it for free, apart from the resistance of the wire. So the coil plays the part of the mass, and the current plays the part of the velocity.",
  },
  step: "The same equation in a wire",
  make: (r, level) => {
    if (!r.chance(0.4)) return partnerCases(r, level);
    if (level === 1) {
      const L = r.pick([0.1, 0.2, 0.4, 0.5, 1, 2]), w = r.pick([100, 200, 500, 1000, 2000]), C = 1 / (L * w * w);
      return asked(r, "rad/s", "ω₀ = √(k/m). Put in L for m and 1/C for k.", {
        question: `A coil of ${L} henry and a capacitor of ${num(C * 1e6)} ${single(round(C * 1e6, 6), "millionths of a farad")} form a loop with hardly any resistance. At what rhythm, in radians per second, does the charge swing?`,
        right: { value: w, why: `ω₀ = 1/√(L C) = 1/√(${L} × ${num(C)}) = 1/${safe(1 / w)} = ${num(w)} radians per second.` },
        wrong: [
          { value: w / (2 * PI), why: "That's the number of cycles per second. The question asks for radians.", mistake: "cycles-for-radians", work: [`${num(w)} / 6.283 = ${num(w / (2 * PI))}`] },
          { value: w * w, why: "You still need to take the root. This is ω₀².", mistake: "stopped-early", work: [`1 / (${L} × ${num(C)}) = ${num(w * w)}`] },
          { value: sqrt(L / C), why: "You put L on top. But L is the mass, and a larger mass has to swing more slowly.", mistake: "wrong-partner", work: [`√(${L} / ${safe(C)}) = ${num(sqrt(L / C))}`] },
        ],
        solution: ["The charge follows the same law as a block, with L for the mass and 1/C for the stiffness.", `So √(k/m) becomes 1/√(L C). Here L C = ${L} × ${num(C)} = ${num(1 / (w * w))}.`, `The root is ${num(1 / w)}, and one over that is ${num(w)} radians per second.`],
        sense: `That's ${num(w / (2 * PI))} cycles a second.`,
        proof: () => PI / moving({ vx: 1 }, (b) => [-b.x / (L * C), 0], (b) => b.t > 0.5 / w && b.x <= 0, 0.0005 / w).t,
      });
    }
    if (level === 2) {
      const k = r.pick([4, 9, 16, 25]), root = sqrt(k), coil = r.chance(0.5), up = r.chance(0.6), T = r.pick([2, 3, 4, 5, 6, 8, 10, 12]), out = up ? T * root : T / root;
      return asked(r, "ms", "One swing takes 2π √(L C). What does the root do to the factor?", {
        question: `One swing of a circuit takes ${T} ms. You replace the ${coil ? "coil" : "capacitor"} with one that's ${up ? `${k} times as large` : `only 1/${k} as large`}. How long does one swing take now?`,
        right: { value: out, why: `The time goes as √(L C), so it changes by the root of ${k}: ${T} ${up ? "×" : "/"} ${root} = ${num(out)} ms.` },
        wrong: [
          { value: up ? T * k : T / k, why: "You let the time change in proportion, but there's a root in the rule.", mistake: "wrong-power", work: [`${T} ${up ? "×" : "/"} ${k} = ${num(up ? T * k : T / k)} ms`] },
          { value: up ? T / root : T * root, why: coil ? "The coil plays the mass. A larger mass swings more slowly, not faster." : "The capacitor goes as one over the stiffness. A larger one is a softer spring, and that swings more slowly.", mistake: "wrong-partner", work: [`${T} ${up ? "/" : "×"} ${root} = ${num(up ? T / root : T * root)} ms`] },
          { value: T, why: "The rhythm isn't fixed. The coil and the capacitor set it.", mistake: "one-part-only" },
        ],
        solution: [`ω₀ = 1/√(L C), so one swing takes 2π √(L C).`, `Only the ${coil ? "coil" : "capacitor"} has changed, by a factor of ${k}. Under the root, that becomes a factor of ${root}.`, `${T} ${up ? "×" : "/"} ${root} = ${num(out)} ms.`],
        sense: `It's like ${coil ? (up ? "a heavier" : "a lighter") + " block on the same spring" : `the same block on a ${up ? "softer" : "stiffer"} spring`}.`,
        proof: () => { const swing = (LC: number) => 2 * moving({ vx: 1 }, (b) => [-b.x / LC, 0], (b) => b.t > 0.5 && b.x <= 0, 0.001).t; return (T * swing(up ? k : 1)) / swing(up ? 1 : k); },
      });
    }
    const T = r.pick([2, 3, 4, 5, 6, 8]), faster = r.pick([1000, 2000, 5000]), L = r.pick([0.1, 0.2, 0.5, 1, 2]), t = T / faster, C = (t / (2 * PI)) ** 2 / L, what = r.pick(["A tall tower", "A long footbridge", "A crane with its load", "A chimney"]);
    return asked(r, "millionths of a farad", "First, how long does one swing take in the circuit, and what ω₀ is that? Then use 1/√(L C) = ω₀.", {
      question: `${what} takes ${T} seconds for one swing. You want a circuit that does the same thing ${num(faster)} times as fast, and you have a coil of ${L} henry. How big does the capacitor have to be?`,
      right: { value: C * 1e6, why: `One swing takes ${num(t)} s, so ω₀ = 6.283 / ${safe(t)} = ${num((2 * PI) / t)}. Then C = 1/(L ω₀²) = ${num(C)} farad.` },
      wrong: [
        { value: C * 1e6 * 4 * PI * PI, why: "You used one over the time for ω₀. But ω₀ counts radians, and there are 6.28 in each swing.", mistake: "cycles-for-radians", work: [`1 / ${safe(t)} = ${num(1 / t)}`, `1 / (${L} × ${num(1 / t)}²) = ${num(1 / (L / (t * t)))} farad`] },
        { value: 1e6 / (L * ((2 * PI) / t)), why: "The square is missing. ω₀ is one over the root of L C, so L C is one over ω₀².", mistake: "wrong-power", work: [`1 / (${L} × ${num((2 * PI) / t)}) = ${num(1 / (L * ((2 * PI) / t)))} farad`] },
        { value: C * 1e6 * L * L, why: "You multiplied by L. But a larger coil already makes the swing slower, so it needs a smaller capacitor.", mistake: "upside-down", work: [`${L} / ${num((2 * PI) / t, 4)}² = ${num(C * L * L)} farad`] },
      ],
      solution: [`One swing of the circuit has to take ${T} / ${num(faster)} = ${num(t)} s.`, `So ω₀ = 2π / ${safe(t)} = ${num((2 * PI) / t)} radians per second.`, `ω₀² = 1/(L C), so C = 1/(L ω₀²) = 1/(${L} × ${num(((2 * PI) / t) ** 2)}).`, `C = ${num(C)} farad, or ${num(C * 1e6)} millionths of a farad.`],
      sense: "A capacitor like that fits in your hand. The real thing doesn't, and that's the whole point of the trick.",
      proof: () => 1e6 * solve((c) => 2 * moving({ vx: 1 }, (b) => [-b.x / (L * c), 0], (b) => b.t > t / 20 && b.x <= 0, t / 4000).t - t, C / 5, C * 5),
    });
  },
};

const impedance: Idea = {
  id: "impedance", name: "Volts and amperes as arrows",
  spot: "Resistors, coils and capacitors are connected in a row or side by side, and a swinging voltage drives them.",
  teach: [
    "Two people pull a boat along a canal, one on each bank. Their pulls are at an angle, so 30 and 40 don't make 70. Swinging voltages are the same, except that the angle is one in time. The resistor's voltage peaks together with the current, the coil's peaks a quarter cycle earlier, and the capacitor's a quarter cycle later.",
    "So draw three arrows for one ampere of current. R points across, ωL straight up, and 1/(ωC) straight down. In a row, the same current goes through all of them, so join the arrows. First the up and the down cancel as far as they can, and then Pythagoras gives the length. That length is how many volts each ampere needs.",
    "Try 6 across, 11 up and 3 down. That leaves 8 up, and 6 and 8 make 10. With 20 volts, the current is 2 amperes, and it lags by the slant of the arrow, 53°.",
    "Side by side, the parts share the voltage, so now the currents are the arrows. A coil's current runs a quarter cycle late and a capacitor's runs a quarter cycle early. So these two are always opposite, and one gives back what the other takes.",
  ],
  see: {
    demo: { plot: "impedance" },
    guess: "At 200 Hz this coil needs 10 volts for each ampere and the capacitor needs 40. In a row, will the two together need 50, 41 or 30? And is there a frequency where they need nothing at all?",
    saw: "They need 30, because they're half a cycle apart and work against each other. At 398 Hz they cancel, and the curve touches zero. In a real circuit, the resistance of the wire would still be left.",
  },
  plan: [
    "In a row or side by side? In a row they share the current, side by side they share the voltage.",
    "In a row: coil up, capacitor down, so take the difference. The resistor goes across.",
    "The length is √(R² + X²). That's the volts you need for each ampere.",
    "Current = voltage / length.",
    "Side by side: find each current from the shared voltage, then add the currents as arrows.",
  ],
  say: {
    ask: "A meter shows 30 V on the resistor and 40 V on the coil, but the supply gives only 50 V. How can that be?",
    points: ["The two parts are in a row and share the current", "The coil's voltage peaks a quarter cycle before the resistor's", "So the two never peak at the same moment", "Added as arrows at a right angle, 30 and 40 make 50"],
    model: "The meter shows how large each voltage gets, but not when. The resistor's voltage peaks together with the current, and the coil's peaks a quarter cycle earlier. So when one is at its peak, the other is passing through zero. That's why I have to add them as arrows at a right angle, and then 30 and 40 make 50. At any single moment, the two do add up to what the supply gives.",
  },
  step: "Joining the parts",
  before: { lesson: "resonance", what: "impedance, and why the coil's part points up and the capacitor's part down" },
  make: (r, level): Made | null => {
    const [R, X, Z] = r.pick(TRIPLES);
    if (level === 1) {
      const coil = r.chance(0.6), kind = r.int(0, 2), I = r.pick([0.5, 1, 1.5, 2, 3, 4]);
      const part = coil ? `a coil with Z = ${X}i Ω` : `a capacitor with Z = −${X}i Ω`;
      if (kind === 0) return asked(r, "Ω", "The two arrows are at a right angle.", {
        question: `A resistor of ${R} Ω and ${part} are connected in a row. How big is the total impedance? In other words, how many volts does each ampere need?`,
        right: { value: Z, why: `√(${R}² + ${X}²) = √${num(Z * Z)} = ${Z} Ω.` },
        wrong: [
          { value: R + X, why: "You added the sizes. But the two voltages never peak at the same moment.", mistake: "out-of-step", work: [`${R} + ${X} = ${R + X}`] },
          { value: abs(R - X), why: "You subtracted. That works for a coil against a capacitor, which are half a cycle apart. A resistor is only a quarter cycle away.", mistake: "out-of-step", work: [`${Math.max(R, X)} − ${Math.min(R, X)} = ${abs(R - X)}`] },
          { value: (R * X) / (R + X), why: "That's the rule for two resistors side by side.", mistake: "row-for-side", work: [`${R} × ${X} / ${R + X} = ${num((R * X) / (R + X))}`] },
          { value: R, why: `The ${coil ? "coil" : "capacitor"} needs volts too.`, mistake: "one-part-only" },
        ],
        solution: [`In a row the impedances add: Z = ${R} ${coil ? "+" : "−"} ${X}i Ω.`, `That's an arrow, ${R} across and ${X} ${coil ? "up" : "down"}.`, `Its length is √(${num(R * R)} + ${num(X * X)}) = √${num(Z * Z)} = ${Z} Ω.`],
        sense: `It's more than the larger one, ${Math.max(R, X)}, and less than the sum, ${R + X}.`,
        proof: () => peak((t) => R * cos(t) - (coil ? X : -X) * sin(t)),
      });
      if (kind === 1) return asked(r, "A", "First find the length of the arrow Z, then divide the voltage by it.", {
        question: `A resistor of ${R} Ω and ${part} are connected in a row. The voltage swings with a peak of ${num(I * Z)} V. How big is the peak of the current?`,
        right: { value: I, why: `The impedance is √(${R}² + ${X}²) = ${Z} Ω, and ${num(I * Z)} / ${Z} = ${num(I)} A.` },
        wrong: [
          { value: (I * Z) / (R + X), why: "You added the two sizes. They're a quarter cycle apart, so add them as arrows.", mistake: "out-of-step", work: [`${num(I * Z)} / ${R + X} = ${num((I * Z) / (R + X))} A`] },
          { value: (I * Z) / R, why: `You only counted the resistor. The ${coil ? "coil" : "capacitor"} holds the current back too.`, mistake: "one-part-only", work: [`${num(I * Z)} / ${R} = ${num((I * Z) / R)} A`] },
          { value: Z, why: "That's the impedance. Now divide the voltage by it.", mistake: "stopped-early", work: [`√(${R}² + ${X}²) = ${Z}`] },
        ],
        solution: [`Z = ${R} ${coil ? "+" : "−"} ${X}i Ω, an arrow of length √(${num(R * R)} + ${num(X * X)}) = ${Z} Ω.`, `So each ampere needs ${Z} V.`, `${num(I * Z)} V drives ${num(I * Z)} / ${Z} = ${num(I)} A.`],
        sense: "Without the second part the current would be larger, which makes sense.",
        proof: () => solve((q) => peak((t) => q * (R * cos(t) - (coil ? X : -X) * sin(t))) - I * Z, 0, 10),
      });
      return asked(r, "V", "The two voltages peak a quarter cycle apart.", {
        question: `A resistor and a ${coil ? "coil" : "capacitor"} are connected in a row. The resistor's voltage has a peak of ${R} V, and the ${coil ? "coil" : "capacitor"}'s has a peak of ${X} V. What's the peak of the voltage from the supply?`,
        right: { value: Z, why: `They're a quarter cycle apart, so √(${R}² + ${X}²) = ${Z} V.` },
        wrong: [
          { value: R + X, why: "You added the peaks. But when one is at its peak, the other is passing through zero.", mistake: "out-of-step", work: [`${R} + ${X} = ${R + X} V`] },
          { value: abs(R - X), why: "You subtracted. That would be right for a coil and a capacitor.", mistake: "out-of-step", work: [`${Math.max(R, X)} − ${Math.min(R, X)} = ${abs(R - X)} V`] },
          { value: (R + X) / 2, why: "You took the average. In a row, the voltages add at each moment.", mistake: "took-the-middle", work: [`(${R} + ${X}) / 2 = ${num((R + X) / 2)} V`] },
        ],
        solution: ["In a row, the same current goes through both, and the voltages add at every moment.", `The ${coil ? "coil" : "capacitor"}'s voltage is a quarter cycle out of step with the resistor's.`, `That makes two arrows at a right angle: √(${num(R * R)} + ${num(X * X)}) = ${Z} V.`],
        sense: "Each reading on a meter would be right. It's only their plain sum that means nothing.",
        proof: () => peak((t) => R * cos(t) + X * cos(t + (coil ? PI / 2 : -PI / 2))),
      });
    }
    if (level === 2) {
      if (r.chance(0.3)) {
        const V = r.pick([12, 24, 60, 100, 120]), a = r.pick([4, 5, 6, 8, 10, 12, 20]), b = r.pick([3, 5, 6, 10, 15, 20, 30]), one = V / a, two = V / b, out = abs(one - two);
        if (a === b || out < 0.2) return null;
        return asked(r, "A", "Side by side they share the voltage. Find the two currents. How far apart are they in time?", {
          question: `A coil of ${a}i Ω and a capacitor of −${b}i Ω are connected side by side to a voltage that swings with a peak of ${V} V. How big is the peak of the current the supply has to deliver?`,
          right: { value: out, why: `The currents are ${V} / ${a} = ${num(one)} A and ${V} / ${b} = ${num(two)} A. They're half a cycle apart, so only the difference, ${num(out)} A, comes from the supply.` },
          wrong: [
            { value: one + two, why: "You added the two currents. But one runs a quarter cycle late and the other a quarter cycle early, so they're always opposite.", mistake: "out-of-step", work: [`${num(one)} + ${num(two)} = ${num(one + two)} A`] },
            { value: V / abs(a - b), why: "You subtracted the impedances, as you would in a row. Side by side, it's the currents you combine.", mistake: "row-for-side", work: [`${V} / ${abs(a - b)} = ${num(V / abs(a - b))} A`] },
            { value: hypot(one, two), why: "That's for two currents a quarter cycle apart. These two are half a cycle apart.", mistake: "out-of-step", work: [`√(${num(one)}² + ${num(two)}²) = ${num(hypot(one, two))} A`] },
          ],
          solution: [`Both feel the same ${V} V. The coil takes ${V} / ${a} = ${num(one)} A, the capacitor ${V} / ${b} = ${num(two)} A.`, "The coil's current runs a quarter cycle late and the capacitor's a quarter cycle early, so one is always the opposite of the other.", `The supply gives only what's left: ${num(Math.max(one, two))} − ${num(Math.min(one, two))} = ${num(out)} A.`],
          sense: `Another ${num(Math.min(one, two))} A runs back and forth between the two parts and never passes through the supply.`,
          proof: () => peak((t) => one * cos(t - PI / 2) + two * cos(t + PI / 2)),
        });
      }
      const down = r.pick([2, 3, 4, 5, 6, 10, 12, 20]), up = X + down, flip = r.chance(0.4), coil = flip ? down : up, cap = flip ? up : down;
      if (r.chance(0.5)) {
        const w = r.pick([50, 100, 200, 500, 1000]), L = coil / w, C = 1 / (w * cap);
        return asked(r, "Ω", "First find ωL and 1/(ωC). Take the difference, then use Pythagoras with R.", {
          question: `A resistor of ${R} Ω, a coil of ${num(L)} henry and a capacitor of ${num(C * 1e6)} millionths of a farad are connected in a row. The voltage swings at ω = ${num(w)} radians per second. How big is the impedance?`,
          right: { value: Z, why: `ωL = ${coil} Ω and 1/(ωC) = ${cap} Ω. The difference is ${X}, and √(${R}² + ${X}²) = ${Z} Ω.` },
          wrong: [
            { value: hypot(R, coil + cap), why: "You added the coil and the capacitor. They're half a cycle apart, so they work against each other.", mistake: "out-of-step", work: [`${coil} + ${cap} = ${coil + cap}`, `√(${R}² + ${coil + cap}²) = ${num(hypot(R, coil + cap))}`] },
            { value: R + X, why: "You added what's left to R like a plain number. The two are at a right angle.", mistake: "out-of-step", work: [`${R} + ${X} = ${R + X}`] },
            { value: hypot(R, 2 * PI * coil - cap / (2 * PI)), why: `You put in another 2π. But ${num(w)} is already in radians per second.`, mistake: "cycles-for-radians", work: [`6.283 × ${num(w)} × ${num(L)} = ${num(2 * PI * coil)}`, `1 / (6.283 × ${num(w)} × ${num(C)}) = ${num(cap / (2 * PI))}`] },
            { value: X, why: "The resistor is missing, and nothing cancels it.", mistake: "one-part-only", work: [`${Math.max(coil, cap)} − ${Math.min(coil, cap)} = ${X}`] },
          ],
          solution: [`The coil: ωL = ${num(w)} × ${num(L)} = ${coil} Ω, straight up.`, `The capacitor: 1/(ωC) = 1 / (${num(w)} × ${num(C)}) = ${cap} Ω, straight down.`, `Together that's ${X} Ω ${flip ? "down" : "up"}, and the resistor adds ${R} Ω across.`, `The length is √(${num(R * R)} + ${num(X * X)}) = ${Z} Ω.`],
          sense: flip ? "The capacitor wins, so this is below the circuit's natural rhythm." : "The coil wins, so this is above the circuit's natural rhythm.",
          // Drive the real circuit and wait until it is steady.
          proof: () => { const cycle = (2 * PI) / w, own = 1 / sqrt(L * C), slow = R / L / 2 - sqrt(Math.max(0, (R / L / 2) ** 2 - own * own)), wait = Math.ceil(12 / slow / cycle) * cycle, b = moving({}, (s) => [(cos(w * s.t) - s.x / C - R * s.vx) / L, 0], (s) => s.t > wait, cycle / Math.max(300, (200 * own) / w, (60 * R) / L / w)); return 1 / hypot(b.x * w, b.vx); },
        });
      }
      return asked(r, "Ω", "First up and down cancel. Then use Pythagoras.", {
        question: `In a row: a resistor of ${R} Ω, a coil with Z = ${coil}i Ω and a capacitor with Z = −${cap}i Ω. How big is the total impedance?`,
        right: { value: Z, why: `${coil}i − ${cap}i = ${num(coil - cap)}i, and √(${R}² + ${X}²) = ${Z} Ω.` },
        wrong: [
          { value: R + coil + cap, why: "You added all three sizes. But the three voltages peak at three different moments.", mistake: "out-of-step", work: [`${R} + ${coil} + ${cap} = ${R + coil + cap}`] },
          { value: R + X, why: `You let the coil and the capacitor cancel, which is right. But what's left, ${X}, is at a right angle to the resistor.`, mistake: "out-of-step", work: [`${R} + ${X} = ${R + X}`] },
          { value: hypot(R, coil + cap), why: "You added the coil and the capacitor. One points up and the other points down.", mistake: "out-of-step", work: [`√(${R}² + ${coil + cap}²) = ${num(hypot(R, coil + cap))}`] },
          { value: X, why: "The resistor is missing.", mistake: "one-part-only", work: [`${Math.max(coil, cap)} − ${Math.min(coil, cap)} = ${X}`] },
        ],
        solution: [`In a row the impedances add: ${R} + ${coil}i − ${cap}i.`, `The coil and the capacitor work against each other, which leaves ${X} ${flip ? "down" : "up"}.`, `The arrow goes ${R} across and ${X} ${flip ? "down" : "up"}: √(${num(R * R)} + ${num(X * X)}) = ${Z} Ω.`],
        sense: `The ${flip ? "capacitor" : "coil"} is the stronger of the two. From the outside, this looks like the resistor with a single ${flip ? "capacitor of −" : "coil of "}${X}i Ω.`,
        proof: () => peak((t) => R * cos(t) + coil * cos(t + PI / 2) + cap * cos(t - PI / 2)),
      });
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const small = r.pick([1, 2, 3, 4, 5]), q = r.pick([4, 5, 6, 8, 10, 12, 20]), V = r.pick([5, 6, 9, 10, 12, 20]), x = small * q;
      return asked(r, "V", "At this frequency the coil and the capacitor cancel. So how big is the current? And what voltage does it need on the capacitor alone?", {
        question: `A resistor of ${small} Ω, a coil of ${x}i Ω and a capacitor of −${x}i Ω are connected in a row to a voltage with a peak of ${V} V. How big is the peak of the voltage on the capacitor?`,
        right: { value: V * q, why: `The coil and the capacitor cancel, so the current is ${V} / ${small} = ${num(V / small)} A. On the capacitor, that takes ${num(V / small)} × ${x} = ${num(V * q)} V.` },
        wrong: [
          { value: V, why: "In a row, the voltages aren't all the same. With their signs they add up to the supply's, and a single one can be much larger.", mistake: "row-for-side" },
          { value: (V * x) / hypot(small, 2 * x), why: "You added the coil and the capacitor to get the current. Here they cancel.", mistake: "out-of-step", work: [`√(${small}² + ${2 * x}²) = ${num(hypot(small, 2 * x))} Ω`, `${V} / ${num(hypot(small, 2 * x))} × ${x} = ${num((V * x) / hypot(small, 2 * x))} V`] },
          { value: V / small, why: "That's the current in amperes. Multiply it by the impedance of the capacitor.", mistake: "stopped-early", work: [`${V} / ${small} = ${num(V / small)}`] },
        ],
        solution: [`${x}i − ${x}i = 0, so only the ${small} Ω resistor holds the current back.`, `The current has a peak of ${V} / ${small} = ${num(V / small)} A.`, `The same current goes through the capacitor: ${num(V / small)} × ${x} = ${num(V * q)} V.`, "The coil has just as much at the same time with the opposite sign, so together they add up to nothing."],
        sense: `That's ${q} times the supply's voltage, and ${q} is the Q of this circuit. In large circuits a voltage like that is dangerous, even when the supply's is harmless.`,
        proof: () => { const I = V / peak((t) => small * cos(t) + x * cos(t + PI / 2) + x * cos(t - PI / 2)); return I * x; },
      });
    }
    if (kind === 1) {
      const V = r.pick([60, 120, 240, 24, 12]), [a, b, c] = r.pick(TRIPLES.slice(0, 12)), k = r.pick([0.1, 0.2, 0.5, 1]), Ir = a * k, Ix = b * k, coil = r.chance(0.6), rr = V / Ir, xx = V / Ix;
      if (abs(rr * 10 - Math.round(rr * 10)) > 1e-9 || abs(xx * 10 - Math.round(xx * 10)) > 1e-9) return null;
      return asked(r, "Ω", "Find the current through each part for the same voltage. Add the currents as arrows, then divide the voltage by the result.", {
        question: `A resistor of ${num(rr)} Ω and a ${coil ? "coil" : "capacitor"} of ${coil ? "" : "−"}${num(xx)}i Ω are connected side by side. How big is their impedance together? If it helps, imagine ${V} V across them.`,
        right: { value: V / (c * k), why: `${V} V drives ${num(Ir)} A and ${num(Ix)} A, a quarter cycle apart. That's ${num(c * k)} A in all, and ${V} / ${num(c * k)} = ${num(V / (c * k))} Ω.` },
        wrong: [
          { value: hypot(rr, xx), why: "That's the rule for a row. Side by side there are two paths, so it has to be easier than either one alone.", mistake: "row-for-side", work: [`√(${num(rr)}² + ${num(xx)}²) = ${num(hypot(rr, xx))}`] },
          { value: (rr * xx) / (rr + xx), why: "You added the currents as plain numbers, but they're a quarter cycle apart.", mistake: "out-of-step", work: [`${num(Ir)} + ${num(Ix)} = ${num(Ir + Ix)} A`, `${V} / ${num(Ir + Ix)} = ${num((rr * xx) / (rr + xx))} Ω`] },
          { value: rr, why: `The ${coil ? "coil" : "capacitor"} opens a second path, so the total has to be less than ${num(rr)} Ω.`, mistake: "one-part-only" },
        ],
        solution: [`Side by side both feel the same voltage. With ${V} V the resistor takes ${V} / ${num(rr)} = ${num(Ir)} A and the ${coil ? "coil" : "capacitor"} ${V} / ${num(xx)} = ${num(Ix)} A.`, `The second current is a quarter cycle ${coil ? "late" : "early"}, so add them at a right angle: √(${num(Ir)}² + ${num(Ix)}²) = ${num(c * k)} A.`, `The impedance is the volts for each ampere: ${V} / ${num(c * k)} = ${num(V / (c * k))} Ω.`],
        sense: `It's less than either one alone. Any other voltage gives the same ${num(V / (c * k))} Ω.`,
        // Watch the two currents through a cycle and find the largest sum.
        proof: () => V / peak((t) => (V / rr) * cos(t) + (V / xx) * cos(t + (coil ? -PI / 2 : PI / 2))),
      });
    }
    const w = r.pick([100, 200, 250, 300, 400, 500, 1000]), L = r.pick([0.01, 0.02, 0.05, 0.1, 0.2, 0.5]), C = 1 / (w * w * L);
    if (C > 5e-3) return null;
    return asked(r, "millionths of a farad", "The capacitor has to need as many volts for each ampere as the coil does: 1/(ωC) = ωL.", {
      question: `A motor acts like a resistor and a coil of ${L} henry in a row. It runs on a voltage that swings at ω = ${num(w)} radians per second. Which capacitor, added in the row, cancels the coil completely?`,
      right: { value: C * 1e6, why: `The coil has ωL = ${num(w * L)} Ω. The capacitor needs 1/(ωC) = ${num(w * L)}, so C = 1/(${num(w)} × ${num(w * L)}) = ${num(C)} farad.` },
      wrong: [
        { value: (L / w) * 1e6, why: "You divided L by ω. But the coil's part is ω times L, so a faster swing makes it larger.", mistake: "upside-down", work: [`${L} / ${num(w)} = ${num(L / w)} farad`] },
        { value: 1e6 / (w * L), why: "You left out one of the two ω. There's one in the coil's part and one in the capacitor's, so together they make a square.", mistake: "wrong-power", work: [`1 / (${num(w)} × ${L}) = ${num(1 / (w * L))} farad`] },
        { value: (C * 1e6) / (4 * PI * PI), why: `You turned ${num(w)} into radians again. It's already in radians per second.`, mistake: "cycles-for-radians", work: [`6.283 × ${num(w)} = ${num(2 * PI * w, 4)}`, `1 / (${L} × ${num(2 * PI * w, 4)}²) = ${num(C / (4 * PI * PI))} farad`] },
      ],
      solution: [`The coil needs ωL = ${num(w)} × ${L} = ${num(w * L)} V for each ampere, a quarter cycle early.`, `The capacitor needs 1/(ωC), a quarter cycle late. To cancel the coil, that has to be ${num(w * L)} too.`, `So C = 1/(ω × ωL) = 1/(${num(w)} × ${num(w * L)}) = ${num(C)} farad, or ${num(C * 1e6)} millionths.`],
      sense: "Then ω is exactly the circuit's natural rhythm, 1/√(L C), and only the resistor still holds the current back.",
      proof: () => 1e6 * solve((c) => peak((t) => w * L * cos(t)) - peak((t) => cos(t) / (w * c)), C / 10, C * 10),
    });
  },
};

const onlyR: Idea = {
  id: "only-r-takes", name: "Only the resistance uses power",
  spot: "You have a swinging current and an impedance with a part R and a part iX, and you're asked about watts or heat.",
  teach: [
    "Lend a friend 20 dollars every morning and get it back every evening. Money moves all the time, but at the end of the month you've spent nothing. Spend 5 dollars a day on lunch, and at the end of the month it's gone. A coil or a capacitor is the friend, and a resistor is the lunch.",
    "In an impedance R + iX, the R is the lunch. Its voltage stays in step with the current, so their product is never negative. The voltage on X is a quarter cycle out of step, so the product is positive for a quarter cycle and negative for the next, and it averages out to zero.",
    "So for the power, use only R: P = ½ R I₀². The square is there because twice the current also needs twice the voltage. The half is there because the current is at its peak only for a moment. For 6 Ω and a peak of 2 A, that's ½ × 6 × 4 = 12 W.",
    "X still matters, because it holds the current back. With the same supply, a larger X means less current, and so less power in R. You can get the same power from the voltage, with ½ V₀ I₀ cos θ, where the cosine picks out the part that's in step.",
  ],
  see: {
    demo: { plot: "acpower" },
    guess: "With the current 0° behind the voltage, the average power is 0.5 times the peak volts times the peak amperes. Now set it to 60°. Will you get about a third of that, half, or nearly all of it?",
    saw: "Half. The readout goes from 0.50 to 0.25. At 90° it's zero, and the power curve is below the line as much as above it. Everything that goes in comes back out a moment later.",
  },
  plan: [
    "Split the impedance into R and X. Only R turns energy into heat or work.",
    "If you aren't given the current, find it: voltage divided by √(R² + X²).",
    "Average power = ½ R I₀², with the peak of the current, squared.",
    "Check with ½ V₀ I₀ cos θ, where cos θ is R divided by the length of Z.",
  ],
  say: {
    ask: "A coil without resistance is connected to the power line, and a large current flows. Why does it cost nothing?",
    points: ["The current runs a quarter cycle behind the voltage", "For a quarter cycle the coil takes in energy and builds up its field", "In the next quarter cycle it gives it all back", "On average the power is zero"],
    model: "The current runs a quarter cycle behind the voltage. While the two have the same sign, energy flows into the coil and is stored there. Then the voltage changes sign while the current is still flowing, and the coil pushes the energy back into the line. What goes in comes back out, so on average it uses nothing. In a real coil the wire has some resistance, and only that part gets warm and costs something.",
  },
  step: "Where the energy goes",
  make: (r, level): Made | null => {
    /** The average of volts times amperes, added up over one cycle of the clock. */
    const average = (V: number, I: number, lag: number) => area((t) => V * cos(t) * I * cos(t - lag), 0, 2 * PI) / (2 * PI);
    const [R, X, Z] = r.pick(TRIPLES), coil = r.chance(0.7), text = `${R} ${coil ? "+" : "−"} ${X}i Ω`, thing = r.pick(coil ? ["A motor", "A coil of wire", "A transformer", "A pump"] : ["A circuit", "A long cable", "A box of parts"]);
    if (level === 1) {
      const I = r.pick([0.5, 1, 2, 3, 4, 5, 6]), P = 0.5 * R * I * I;
      if (r.chance(0.3)) {
        const k = r.pick([2, 3, 4, 5]), p = r.pick([2, 5, 8, 10, 12, 20, 40]);
        return asked(r, "W", "The power goes as the square of the current.", {
          question: `${thing} uses ${p} W on average from a swinging current. Now the current is made ${fold(k)} as large, and the frequency stays the same. How much power does it use then?`,
          right: { value: p * k * k, why: `P = ½ R I₀², so ${fold(k)} the current means ${k} × ${k} = ${k * k} times the power: ${p * k * k} W.` },
          wrong: [
            { value: p * k, why: `You multiplied by ${k}. But the voltage it needs also grows by a factor of ${k}.`, mistake: "wrong-power", work: [`${p} × ${k} = ${p * k} W`] },
            { value: 2 * k * p, why: `${k} squared is ${k} × ${k}, not 2 × ${k}.`, mistake: "wrong-power", work: [`2 × ${k} × ${p} = ${2 * k * p} W`] },
            { value: (p * k * k) / 2, why: "The first power already includes the half, so it doesn't go in again.", mistake: "peak-for-average", work: [`½ × ${k * k} × ${p} = ${num((p * k * k) / 2)} W`] },
          ],
          solution: ["Average power is ½ R I₀², and R hasn't changed.", `The current is ${fold(k)} as large, so its square is ${k * k} times as large.`, `${k * k} × ${p} = ${p * k * k} W.`],
          sense: "That's why wires get hot so quickly when too much is plugged into one line.",
          proof: () => (p * average(k, k, 0)) / average(1, 1, 0),
        });
      }
      return asked(r, "W", "Only R counts for the power. Square the peak current, and remember the half.", {
        question: `${thing} has an impedance of ${text}. A current with a peak of ${num(I)} A flows through it. How much power does it use on average?`,
        right: { value: P, why: `Only the ${R} Ω uses power: ½ × ${R} × ${num(I)}² = ${num(P)} W.` },
        wrong: [
          { value: 2 * P, why: "You used the peak as if the current were always there. Over a cycle, its square averages only half as much.", mistake: "peak-for-average", work: [`${R} × ${num(I)}² = ${num(2 * P)} W`] },
          { value: 0.5 * Z * I * I, why: `You used the whole ${Z} Ω. But the ${X}i part borrows energy and gives it back.`, mistake: "reactance-heats", work: [`√(${R}² + ${X}²) = ${Z}`, `½ × ${Z} × ${num(I)}² = ${num(0.5 * Z * I * I)} W`] },
          { value: 0.5 * (R + X) * I * I, why: `You added the ${X} to the ${R}. That part uses no power on average.`, mistake: "reactance-heats", work: [`½ × ${R + X} × ${num(I)}² = ${num(0.5 * (R + X) * I * I)} W`] },
          { value: 0.5 * R * I, why: "You have to square the current, because twice the current needs twice the voltage too.", mistake: "wrong-power", work: [`½ × ${R} × ${num(I)} = ${num(0.5 * R * I)}`] },
        ],
        solution: [`The part ${X}i is a quarter cycle out of step. It takes energy and gives it back, so on average it uses none.`, `So only R = ${R} Ω counts.`, `P = ½ R I₀² = ½ × ${R} × ${num(I * I)} = ${num(P)} W.`],
        sense: P < 15 ? "About as much as a small lamp." : P < 100 ? "About as much as a bright lamp or a laptop." : "That gets hot, like a small heater.",
        proof: () => average(I * Z, I, Math.atan2(X, R)),
      });
    }
    if (level === 2) {
      if (r.chance(0.35)) {
        const V = r.pick([10, 12, 20, 24, 40, 100, 170]), I = r.pick([0.5, 1, 2, 3, 4, 5]), a = r.pick([20, 30, 40, 45, 50, 60, 70, 80]), P = 0.5 * V * I * cos(rad(a));
        return asked(r, "W", "In step, it would be half of volts times amperes. How much of the current is in step?", {
          question: `The voltage on ${r.pick(["a motor", "a coil of wire", "a transformer", "a pump"])} peaks at ${V} V and the current at ${num(I)} A, but the current runs ${a}° behind. How much power goes in on average?`,
          right: { value: P, why: `½ × ${V} × ${num(I)} = ${num(0.5 * V * I)} W would go in if they were in step. The share cos ${a}° = ${num(cos(rad(a)))} of that is ${num(P)} W.` },
          wrong: [
            { value: 0.5 * V * I, why: "That's right only in step. Here the voltage changes sign before the current does, and in between, energy comes back out.", mistake: "out-of-step", work: [`½ × ${V} × ${num(I)} = ${num(0.5 * V * I)} W`] },
            { value: 2 * P, why: "The half is missing. Both numbers are peaks, and they last only a moment.", mistake: "peak-for-average", work: [`${V} × ${num(I)} × ${num(cos(rad(a)))} = ${num(2 * P)} W`] },
            { value: 0.5 * V * I * sin(rad(a)), why: "The sine gives you the part that's a quarter cycle out of step, and that's the part that gives everything back.", mistake: "reactance-heats", work: [`${num(0.5 * V * I)} × sin ${a}° = ${num(0.5 * V * I * sin(rad(a)))} W`] },
          ],
          solution: [`Split the current into a part in step with the voltage, ${num(I)} × cos ${a}° = ${num(I * cos(rad(a)))} A, and a part a quarter cycle late.`, "Only the first part uses power.", `The average is half the product of the peaks: ½ × ${V} × ${num(I * cos(rad(a)))} = ${num(P)} W.`],
          sense: a >= 70 ? "It's nearly a quarter cycle late, so nearly everything comes back." : "That's less than in step, but the wires still have to be thick enough for the whole current.",
          proof: () => average(V, I, rad(a)),
        });
      }
      const I = r.pick([0.5, 1, 2, 3, 4]), V = I * Z, P = 0.5 * R * I * I;
      return asked(r, "W", "First find the current: voltage divided by the length of Z. Then only R counts.", {
        question: `${thing} has an impedance of ${text} and is connected to a voltage that swings with a peak of ${num(V)} V. How much power does it use on average?`,
        right: { value: P, why: `The current is ${num(V)} / ${Z} = ${num(I)} A, and ½ × ${R} × ${num(I)}² = ${num(P)} W.` },
        wrong: [
          { value: (0.5 * V * V) / R, why: `You put the whole ${num(V)} V across the resistance. But the ${X}i part needs some of the voltage too, and it holds the current back.`, mistake: "one-part-only", work: [`½ × ${num(V)}² / ${R} = ${num((0.5 * V * V) / R)} W`] },
          { value: 0.5 * V * I, why: "You multiplied volts by amperes as if they were in step. That makes the whole impedance use power.", mistake: "reactance-heats", work: [`½ × ${num(V)} × ${num(I)} = ${num(0.5 * V * I)} W`] },
          { value: 2 * P, why: "The half is missing. The current is at its peak only for a moment.", mistake: "peak-for-average", work: [`${R} × ${num(I)}² = ${num(2 * P)} W`] },
          { value: I, why: "That's the current in amperes. You still have to find the power from it.", mistake: "stopped-early", work: [`${num(V)} / ${Z} = ${num(I)}`] },
        ],
        solution: [`The length of Z is √(${R}² + ${X}²) = ${Z} Ω.`, `So the peak of the current is ${num(V)} / ${Z} = ${num(I)} A.`, `Only the ${R} Ω uses power: ½ × ${R} × ${num(I * I)} = ${num(P)} W.`, `Or the other way: cos θ = ${R}/${Z}, and ½ × ${num(V)} × ${num(I)} × ${R}/${Z} gives the same.`],
        sense: "Just multiplying volts by amperes would give more. The rest only goes back and forth.",
        // Peak voltage of 1 A through R and X in time, scaled to the real one, then volts times amperes added up.
        proof: () => { const one = peak((t) => R * cos(t) - X * sin(t)); return average(V, V / one, Math.atan2(X, R)); },
      });
    }
    if (r.chance(0.5)) {
      const V = r.pick([10, 12, 20, 24, 50, 100]), before = (0.5 * R * V * V) / (Z * Z), after = (0.5 * V * V) / R;
      if (after > 5000) return null;
      return asked(r, "W", "The capacitor cancels the coil. What's left of the impedance, and how big is the current then?", {
        question: `A motor has an impedance of ${R} + ${X}i Ω and is connected to a voltage with a peak of ${V} V. You add a capacitor of −${X}i Ω in the row. How much power does the motor use now, on average?`,
        right: { value: after, why: `Only ${R} Ω is left, so the current is ${V} / ${R} = ${num(V / R)} A, and ½ × ${R} × ${num(V / R)}² = ${num(after)} W.` },
        wrong: [
          { value: before, why: "That's the power without the capacitor. A capacitor uses no power, but it lets more current through.", mistake: "one-part-only", work: [`${V} / ${Z} = ${num(V / Z)} A`, `½ × ${R} × ${num(V / Z)}² = ${num(before)} W`] },
          { value: 2 * after, why: "The half is missing. The voltage is at its peak only for a moment.", mistake: "peak-for-average", work: [`${V}² / ${R} = ${num(2 * after)} W`] },
          { value: (0.5 * R * V * V) / (R * R + 4 * X * X), why: "You added the capacitor to the coil. But it points the other way and cancels it.", mistake: "out-of-step", work: [`√(${R}² + ${2 * X}²) = ${num(hypot(R, 2 * X))} Ω`] },
        ],
        solution: [`In a row the impedances add: ${R} + ${X}i − ${X}i = ${R} Ω.`, `The current rises from ${V} / ${Z} = ${num(V / Z)} A to ${V} / ${R} = ${num(V / R)} A.`, `The power is ½ × ${R} × ${num(V / R)}² = ${num(after)} W.`, `Before, it was only ${num(before)} W.`],
        sense: `The capacitor itself uses nothing. But with the coil canceled, ${num((Z / R) ** 2)} times as much power gets into the resistance.`,
        proof: () => { const I = V / peak((t) => R * cos(t) + X * cos(t + PI / 2) + X * cos(t - PI / 2)); return average(V, I, 0); },
      });
    }
    const I = r.pick([0.5, 1, 2, 4]), V = I * Z, P = 0.5 * R * I * I, wantX = r.chance(0.6), out = wantX ? X : R;
    return asked(r, "Ω", `The power gives you R. ${wantX ? "Volts over amperes gives the length of Z, and Pythagoras gives X." : "Which formula for the power has only R and the current in it?"}`, {
      question: `You measure three things on a sealed box: a peak voltage of ${num(V)} V, a peak current of ${num(I)} A, and an average power of ${num(P)} W. ${wantX ? "How big is the part X of its impedance R + iX, ignoring the sign?" : "How big is the resistance R inside?"}`,
      right: { value: out, why: `P = ½ R I₀² gives R = 2 × ${num(P)} / ${num(I * I)} = ${R} Ω.${wantX ? ` The length of Z is ${num(V)} / ${num(I)} = ${Z} Ω, so X = √(${Z}² − ${R}²) = ${X} Ω.` : ""}` },
      wrong: [
        { value: Z, why: "That's the length of the whole impedance, which includes both parts.", mistake: "stopped-early", work: [`${num(V)} / ${num(I)} = ${Z}`] },
        { value: wantX ? Z - R : R / 2, why: wantX ? "You subtracted the lengths. R and X are at a right angle, so you have to subtract the squares." : "You left out the half. The power is an average, but the current is a peak.", mistake: wantX ? "out-of-step" : "peak-for-average", work: [wantX ? `${Z} − ${R} = ${Z - R}` : `${num(P)} / ${num(I * I)} = ${num(R / 2)}`] },
        wantX ? { value: R, why: "That's the resistance. The question asks for the other part.", mistake: "stopped-early", work: [`2 × ${num(P)} / ${num(I * I)} = ${R}`] }
          : { value: (2 * P) / I, why: "You have to square the current.", mistake: "wrong-power", work: [`2 × ${num(P)} / ${num(I)} = ${num((2 * P) / I)}`] },
      ],
      solution: [
        `Only R uses power: ${num(P)} = ½ × R × ${num(I * I)}, so R = ${R} Ω.`,
        ...(wantX ? [`Each ampere needs ${num(V)} / ${num(I)} = ${Z} V, so the arrow Z is ${Z} Ω long.`, `R is one side of the triangle and X the other: X = √(${num(Z * Z)} − ${num(R * R)}) = ${X} Ω.`] : ["You didn't need the voltage for this.", `But it tells you the rest. The whole impedance is ${Z} Ω, so there's also a part X.`]),
      ],
      sense: `Three meters on the outside, and you know what's inside. ${wantX ? "To see whether it's a coil or a capacitor, you'd check which peaks first, the voltage or the current." : "The box could have many parts in it, and it would still act like one R and one X."}`,
      proof: () => { const lag = solve((q) => average(V, I, q) - P, 0, PI / 2); return (V / I) * (wantX ? sin(lag) : cos(lag)); },
    });
  },
};

export const coach: LessonCoach = {
  lesson: "linear-systems", mistakes,
  ideas: [justAdd, linearOrNot, freePart, rowOfTaps, oneCurve, sameEquation, impedance, onlyR],
  questions: {
    // Two equal sounds arrive exactly half a wave apart.
    y71le: {
      idea: "just-add", level: 1, options: [{ mistake: "out-of-step", work: ["1 + 1 = 2"] }, { mistake: "took-the-middle" }, null],
      solution: ["Sound is pressure that goes up and down. Where two sounds meet, the pressures add at every moment.", "Half a wave apart means that when one is at its highest, the other is at its lowest.", "+1 and −1 make 0, and it's the same at every other moment. Almost nothing is left."],
      sense: "In a real room, some sound bounces back from the walls at other times, so it's never completely silent.",
    },
    // One push alone moves a spring 3 cm. Another alone moves it 5 cm the same way.
    "17o1ojb": {
      idea: "just-add", level: 1,
      typed: [
        { value: 2, why: "You subtracted. That would be right if they pushed against each other, but here both push the same way.", mistake: "out-of-step", work: ["5 − 3 = 2 cm"] },
        { value: 4, why: "You took the average. But then the second push would do more alone than with help.", mistake: "took-the-middle", work: ["(3 + 5) / 2 = 4 cm"] },
        { value: 5, why: "That's the larger push alone. The other one is pushing too.", mistake: "one-part-only" },
        { value: 5.83, why: "That's for two movements at a right angle. Here both go along the same line.", mistake: "out-of-step", work: ["√(3² + 5²) = 5.83 cm"] },
      ],
      solution: ["A spring moves in proportion to the push, so each push does its own part, as if the other weren't there.", "Both go the same way, so the distances add: 3 + 5 = 8 cm."],
      sense: "It has to be more than 5 cm, because the second push helps. If you stretched the spring much too far, it would stop following this rule.",
    },
    // Suppose a spring pulls back in proportion to the square of the stretch.
    "10yauly": {
      idea: "linear-or-not", level: 1, options: [{ mistake: "adding-for-granted", work: ["1 + 4 = 5 for stretches of 1 and 2"] }, null, { mistake: "adding-for-granted", work: ["Two stretches of 1 need 1 + 1 = 2"] }],
      solution: ["Test it with small numbers and k = 1. A stretch of 1 needs a push of 1, and a stretch of 2 needs 4.", "If adding worked, a stretch of 3 would need 1 + 4 = 5.", "But the rule says 3² = 9, so superposition doesn't hold.", "In letters, (x + y)² is x² + y² + 2 x y, and that last part is what ruins it."],
      sense: "Equal stretches fail too: 1 and 1 would need 2, but a stretch of 2 needs 4.",
    },
    // You start to push a block in a steady rhythm. A free swing of 4 cm is mixed in.
    "16rg238": {
      idea: "free-part", level: 1,
      typed: [
        { value: 0, why: "If it lost 2 cm every 10 s, it would be gone after 20. But a smaller swing also loses less.", mistake: "same-amount", work: ["4 − 2 − 2 = 0 cm"] },
        { value: 1.33, why: "You divided the 4 cm by three stretches. But each stretch halves what's still there.", mistake: "same-amount", work: ["4 / 3 = 1.33 cm"] },
        { value: 1, why: "That's after 20 s. There's one more halving to go.", mistake: "stopped-early", work: ["4, 2, 1"] },
        { value: 3.5, why: "That's how much is gone. The question asks how much is left.", mistake: "stopped-early", work: ["4 − 0.5 = 3.5 cm"] },
      ],
      solution: ["Nothing pushes the free part, so it fades as if the block had been let go.", "It halves every 10 s, and in 30 s that happens three times.", "4, 2, 1, 0.5: after 30 s half a centimeter is left."],
      sense: "After a few minutes it would be less than the width of a hair. Then only the steady motion is left, and the start is forgotten.",
    },
    // After one tap, a block is at 3 cm one second later and at 1 cm two seconds later.
    "1tje32d": {
      idea: "row-of-taps", level: 2,
      typed: [
        { value: 5, why: "You gave the taps each other's ages. At 2 s, the first tap is 2 seconds old and the second is only 1 second old.", mistake: "wrong-age", work: ["3 + 2 × 1 = 5 cm"] },
        { value: 4, why: "You have the ages right. But the second tap was twice as hard, so its part is twice as large.", mistake: "one-part-only", work: ["1 + 3 = 4 cm"] },
        { value: 6, why: "That's the second tap alone. The block is still ringing from the first one.", mistake: "one-part-only", work: ["2 × 3 = 6 cm"] },
        { value: 8, why: "You made both taps twice as hard, but only the second one was.", mistake: "one-part-only", work: ["2 × (1 + 3) = 8 cm"] },
      ],
      solution: ["Make one line for each tap. At 2 s the first tap is 2 s old, and at that age a plain tap leaves the block at 1 cm.", "The second tap came at 1 s, so it's 1 s old. A plain tap would give 3 cm, but this one was twice as hard, so it gives 6 cm.", "The two motions add: 1 + 6 = 7 cm."],
      sense: "It doesn't matter that the block was already moving when the second tap came.",
    },
    // Which of these does not simply add up?
    "12x87z3": {
      idea: "linear-or-not", level: 1, options: [null, { mistake: "they-collide" }, { mistake: "they-collide" }],
      solution: ["Ask about each one: does twice the cause give twice the effect, and do two causes give the sum?", "Two lamps give the sum of their light, and small ripples add their heights.", "The braking distance goes as the square of the speed. At 60 km/h it's about four times as long as at 30, not twice."],
      sense: "A square is the usual sign that something doesn't add up.",
    },
    // A radio circuit is tuned to 1,000 kHz. At half the energy its peak is 10 kHz wide.
    "1q85v0l": {
      idea: "one-curve", level: 2,
      typed: [
        { value: 100, why: "You treated Q as a number of cycles. Q counts radians, and 6.28 of them make one cycle.", mistake: "cycles-for-radians", work: ["1,000 / 10 = 100", "100 cycles of 1 µs"] },
        { value: 628, why: "You multiplied by 6.28. But there are fewer cycles than radians.", mistake: "cycles-for-radians", work: ["100 × 6.28 = 628"] },
        { value: 31.8, why: "You used half the width, or you waited for the size to fall to 37 percent. The width is the full 10 kHz, and the energy falls twice as fast as the size.", mistake: "one-part-only", work: ["1,000 / 5 = 200", "200 / 6.28 = 31.8"] },
        { value: 0.01, why: "You divided the width by the frequency. That's 1/Q, which isn't a time.", mistake: "upside-down", work: ["10 / 1,000 = 0.01"] },
      ],
      solution: ["Q is the frequency divided by the width: 1,000 / 10 = 100.", "Q is also the number of radians the circuit rings until 37 percent of the energy is left.", "One cycle is 6.28 radians, so that's 100 / 6.28 = 15.9 cycles.", "Each cycle takes 1 microsecond, so all of them take 15.9 microseconds."],
      sense: "With a peak half as wide, it would ring twice as long. Even in a high note of 5,000 cycles a second, each cycle takes 200 microseconds, so the circuit easily keeps up with the music.",
    },
    // You replace the coil in a circuit by a larger one.
    "59ln8n": {
      idea: "same-equation", level: 1, options: [{ mistake: "wrong-partner" }, null, { mistake: "wrong-partner" }],
      solution: ["Put the two equations side by side. L goes with the change of the current, and m goes with the change of the velocity.", "So the coil plays the part of the mass. It resists every change in the current.", "A larger coil is like a heavier block."],
      sense: "Check it: a larger L makes 1/√(L C) smaller, and a larger m makes √(k/m) smaller. Both swing more slowly.",
    },
    // In a row: a resistor of 15 Ω, a coil with Z = 30i Ω and a capacitor with Z = −10i Ω.
    "157y292": {
      idea: "impedance", level: 2,
      typed: [
        { value: 55, why: "You added all three sizes. But the three voltages peak at three different moments, and the coil and the capacitor work against each other.", mistake: "out-of-step", work: ["15 + 30 + 10 = 55 Ω"] },
        { value: 35, why: "You have the coil and the capacitor right, which leaves 20. But that 20 is a quarter cycle out of step with the 15, so you can't just add them.", mistake: "out-of-step", work: ["30 − 10 = 20", "15 + 20 = 35 Ω"] },
        { value: 42.7, why: "You added the coil and the capacitor. But one arrow points up and the other points down.", mistake: "out-of-step", work: ["30 + 10 = 40", "√(15² + 40²) = 42.7 Ω"] },
        { value: 20, why: "That's what's left of the coil and the capacitor. The resistor is still missing.", mistake: "one-part-only", work: ["30 − 10 = 20 Ω"] },
        { value: 625, why: "That's the square of the length. You still need to take the root.", mistake: "stopped-early", work: ["225 + 400 = 625"] },
      ],
      solution: ["In a row the impedances add: 15 + 30i − 10i = 15 + 20i Ω.", "Draw it as an arrow, 15 across and 20 up.", "Its length is √(15² + 20²) = √(225 + 400) = √625 = 25 Ω."],
      sense: "It's more than 20 and less than 35. Each ampere needs 25 volts.",
    },
    // Now side by side: a coil of 10i Ω and a capacitor of −10i Ω.
    n2eax5: {
      idea: "impedance", level: 2, options: [{ mistake: "row-for-side", work: ["10i − 10i = 0 Ω", "No impedance, so an endless current"] }, { mistake: "out-of-step", work: ["One current and another just like it"] }, null],
      solution: ["Side by side, both feel the same voltage, and the currents add.", "The coil's current runs a quarter cycle behind the voltage, and the capacitor's a quarter cycle ahead. So the two are half a cycle apart.", "They're equally large, because both have 10 Ω. So at every moment one is exactly the opposite of the other.", "Their sum is zero. Charge goes back and forth between the two parts, and the supply has nothing to do."],
      sense: "Think of a swing that's already going. Without friction, nobody would have to push it.",
    },
    // A current with a peak of 2 A flows through that impedance of 15 + 20i Ω.
    sfs4hn: {
      idea: "only-r-takes", level: 1,
      typed: [
        { value: 60, why: "You used the peak of 2 A as if it were always there. Over a whole cycle, its square averages only half as much.", mistake: "peak-for-average", work: ["15 × 2² = 60 W"] },
        { value: 50, why: "You used the whole 25 Ω. But the 20i part borrows energy and gives it back.", mistake: "reactance-heats", work: ["½ × 25 × 2² = 50 W"] },
        { value: 70, why: "You added the 20 to the 15. But that part uses no power on average.", mistake: "reactance-heats", work: ["½ × 35 × 2² = 70 W"] },
        { value: 15, why: "You have to square the current, because twice the current needs twice the voltage too.", mistake: "wrong-power", work: ["½ × 15 × 2 = 15"] },
      ],
      solution: ["The voltage on the 20i part is a quarter cycle out of step with the current. It takes energy and gives it back in turn, so it averages zero.", "Only the 15 Ω uses up energy: P = ½ R I₀².", "½ × 15 × 2² = ½ × 15 × 4 = 30 W."],
      sense: "Check it the other way: the voltage peaks at 2 × 25 = 50 V, and cos θ = 15/25 = 0.6. ½ × 50 × 2 × 0.6 is 30 W too.",
    },
  },
};
