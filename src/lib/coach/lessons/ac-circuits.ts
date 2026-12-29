/** The coach for "Circuits that swing". Read README.md in the folder above first. */
import { usable } from "../build";
import type { Random } from "../random";
import { area, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake, Value } from "../types";
import { an, capital, many, num, PEOPLE, round } from "../write";

const { PI, abs, atan2, cos, hypot, max, min, sin, sqrt } = Math;

const mistakes: Mistake[] = [
  {
    id: "size-not-change", habit: "change", name: "Asked how much, not how fast",
    thinking: "You treated it like a resistor, the part we know best. There only the size matters: so much current takes so much voltage, whether it's steady or not.",
    why: [
      "In the magnet of a hospital scanner, some 400 amperes keep circulating for years with no voltage across the coil at all. But getting that current up from zero takes a voltage for the better part of an hour.",
      "A capacitor does the same with voltage. The one in a camera flash can sit there charged to 300 volts with no current flowing. The current flowed earlier, while the voltage was climbing.",
    ],
    fix: "Write down the value before, the value after and the time in between. What goes into the rule is the change divided by the time.",
    always: "Coil or capacitor: first find out how fast it changes.",
  },
  {
    id: "coil-cap-swapped", habit: "names", name: "Mixed up the coil and the capacitor",
    thinking: "Coils and capacitors have a lot in common. Their ohms depend on the frequency, they store energy, and they put voltage and current out of step. So it's easy to give one of them the other one's rule.",
    why: [
      "Look at how they're built. A coil is one long wire, so a steady current goes right through. A capacitor is two plates with a gap between them, and a steady current gets stuck there.",
      "Now go fast. The coil's current has to be turned around again and again, which takes more and more voltage. The capacitor's plates never have time to fill up, so they hardly push back. That's why a coil's ohms go up with the frequency and a capacitor's go down.",
    ],
    fix: "Before you pick a formula, picture the wire and the gap, and ask what each part does with a steady current.",
    always: "A coil is a wire, so slow gets through. A capacitor is a gap, so fast gets through.",
  },
  {
    id: "added-ohms", habit: "adding", name: "Added ohms that are out of step",
    thinking: "The two parts are in a row, so you added their ohms like ordinary numbers. For two resistors that's exactly right, and it's natural to expect it to work here too.",
    why: [
      "Follow one cycle with a peak of 1 ampere, 30 ohms of resistor and 40 ohms of coil. When the coil is at its peak of 40 volts, the resistor has none. A quarter cycle later the resistor has its 30, and the coil has none.",
      "Halfway between, both are at 71% of their peak, which is 28 and 21 volts, or a little over 49 together. Pick any moment you like, and the sum never gets above 50. It never comes anywhere near 70.",
    ],
    fix: "Draw the resistor across, the coil up and the capacitor down. First subtract down from up. Then the slanted line is your answer, by Pythagoras.",
    always: "Resistor across, coil up, capacitor down. Then measure the slanted line.",
  },
  {
    id: "fixed-ohms", habit: "limits", name: "Kept the old ohms at a new frequency",
    thinking: "A resistor's ohms are printed on it, and they stay the same whatever you do with it. So it seemed that the ohms of a coil or a capacitor belong to the part in the same way.",
    why: [
      "Hold a heavy bag and move it back and forth once every two seconds. That's easy. Now try it three times a second. It's the same bag, but it takes far more effort.",
      "The henries printed on a coil are like the mass of the bag, so they stay the same. The ohms are like the effort, and they depend on how fast you go. At twice the frequency a coil needs twice the volts for the same current, and a capacitor needs half.",
    ],
    fix: "Check which frequency the ohms were given for. If the question is about another one, convert them first.",
    always: "New frequency, new ohms. Only a resistor keeps its own.",
  },
  {
    id: "used-up-current", habit: "everyday", name: "The current gets used up along the way",
    thinking: "A lamp does use something up, and the battery does run down. So it seems that less current should come out of the lamp than went in. Almost everybody thinks so at first.",
    why: [
      "Count the electrons. If ten went into the lamp and only eight came out, two would stay inside, then two more the next moment, and so on. In no time the lamp would build up a huge charge and start throwing sparks.",
      "A water mill shows what really happens. All the water that reaches the wheel also leaves it, just lower down. The mill uses up height, not water. In a circuit, the height is the voltage.",
    ],
    fix: "In a row, the current is the same everywhere. What drops from part to part is the voltage.",
    always: "Along one wire the current stays the same. It's the voltage that gets used.",
  },
  {
    id: "wrong-paths", habit: "part", name: "Missed where the current can go",
    thinking: "You had the right numbers, but you sent the current along a different path than it really takes. Maybe you saw one path where there are two, put all of it in one branch, or gave a share to a branch where nothing can flow.",
    why: [
      "When a supermarket opens a second checkout, the line moves faster right away, even if the second cashier is slow. An extra path always helps. That's why two resistors side by side have fewer ohms than either one alone.",
      "At a fork, the current splits. If 3 amperes arrive and 1 goes left, only 2 are left for the right. And in a wire with a loose end nothing flows at all, because the charge would have nowhere to go.",
    ],
    fix: "Put your finger on the generator and follow the wire. Stop at every joint and count the paths that lead from there back to the other side of the generator.",
    always: "At every joint, count the paths that lead on.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Missed that two things oppose each other",
    thinking: "You had the right sizes but combined them with the wrong sign. That's easy to miss, because 5 volts look the same on paper whether they push with the others or against them.",
    why: [
      "Put two batteries in a flashlight, one of them backward. It stays dark, even though the sizes add up to 3 volts. One battery pushes 1.5 volts forward, and the other pushes 1.5 back.",
      "It's the same with two currents running opposite ways through one bar, and with a coil and a capacitor in a row. Their voltages are half a cycle apart, so when one is at its highest, the other is at its lowest.",
    ],
    fix: "Choose a direction around the loop and draw an arrow for each current. Put a plus or a minus in front of every number, and only then add.",
    always: "Arrows first, then signs, then the sum.",
  },
  {
    id: "wrong-volts", habit: "reading", name: "Used the voltage of another part",
    thinking: "There was a voltage ready to use, so you put it into V = R I. The rule is right, but that voltage belongs to something else in the circuit, such as the whole row, the generator inside, or the part next door.",
    why: [
      "Put two equal lamps in a row on a 9 volt battery, and each gets 4.5 volts. If you use 9 volts to work out the current through one lamp, you get twice what the meter shows.",
      "Or take a battery that sags from 12 to 9 volts. The 9 volts are what's left outside. The missing 3 were lost inside, so only those 3 can tell you about the inside.",
    ],
    fix: "V = R I is about one box at a time. Point to the box, then use the voltage between its two ends and the current that goes through it.",
    always: "One box: its own volts, its own amperes, its own ohms.",
  },
  {
    id: "ohms-eat-power", habit: "everyday", name: "Everything with ohms uses up energy",
    thinking: "There's a voltage across a coil or a capacitor and a current through it, and volts times amperes is power. So you counted all of it as used up.",
    why: [
      "Imagine pushing a friend on a swing, but half the time you push against the motion. You work hard and the swing moves a lot, yet in the end you've given it nothing, because whatever one push puts in, the next one takes out again.",
      "You could check with a thermometer. A capacitor next to a motor, with 2 amperes running in and out of it, hardly gets warm. A heating wire carrying the same 2 amperes glows.",
    ],
    fix: "Ask how much of the voltage is in step with the current. Only that part, R I, delivers energy. The rest just goes back and forth.",
    always: "Power needs them in step, so put in cos θ or use only R.",
  },
  {
    id: "peak-for-effective", habit: "names", name: "Mixed up the peak and the effective value",
    thinking: "Both are in volts, and both are just called “the voltage”. The question gives you one and the rule wants the other, and nothing about the number tells you which it is.",
    why: [
      "An alternating voltage is at its peak only for a moment, and twice in each cycle it's zero. So a lamp on a voltage that peaks at 325 volts can't be as bright as on a steady 325. It's as bright as on a steady 230, and that's what “effective” means.",
      "Where does the √2 come from? Power goes with the square of the voltage, and the square of a swing averages out to half its highest value. The root of a half is 0.707, which is 1/√2.",
    ],
    fix: "With peak values, the average power is ½ V₀ I₀ cos θ. With effective values, it's V I cos θ. Never mix the two.",
    always: "Ask first: peak or effective? The ½ goes with the peaks.",
  },
  {
    id: "cut-short", habit: "limits", name: "Treated endless as very long",
    thinking: "Nobody can add up infinitely many parts one by one. So you worked with a ladder that ends, or with just its first section, and for that ladder your answer would be true.",
    why: [
      "Count 1, 2, 3 and so on forever. Put one more number in front, and the list is just as endless as before. That wouldn't work with a list of ten. It's a special property of endless things, and it's the key to the ladder.",
      "You can also watch it settle. With 2 Ω along the top and 4 Ω in the rungs, one section has 6 Ω, two have 4.4, three have 4.1 and four have 4.02. It gets closer and closer to 4 and never goes below.",
    ],
    fix: "Call the whole ladder Z. Put one more section in front, work out what you get, and set that equal to Z.",
    always: "Endless plus one is still endless, so set the two equal.",
  },
  {
    id: "omega-f", habit: "units", name: "Mixed up ω and f",
    thinking: "Both tell you how quickly something swings, and both get called the frequency. So one of them ended up where the other belongs.",
    why: [
      "Say a wheel turns once every second, so f is 1. In that same second it turns through 6.28 radians, so ω is 6.28. It's one motion with two numbers, because one counts whole turns and the other counts radians.",
      "So they differ by more than a factor of six. A European wall socket has 50 cycles a second, and its ω is 314.",
    ],
    fix: "Look at the rule. ω L, 1/(ω C) and 2/√(L C) all work in radians per second. To get hertz, divide ω by 6.283.",
    always: "Rules with L and C use ω. For hertz, divide ω by 2π.",
  },
  {
    id: "adds-not-multiplies", habit: "scaling", name: "Added where you should multiply",
    thinking: "We add and subtract all day long, so it seemed that each step should bring the same amount again: the same loss in every section, or the same difference in ohms on both sides.",
    why: [
      "Fold a sheet of paper again and again, and you get 2, 4, 8, 16 layers, not 2, 4, 6, 8. In a ladder where each section lets a fifth through, the second one gets only that fifth and passes on a fifth of it, which is a 25th.",
      "A bridge compares the same way. Take 10 Ω above 20 Ω, and 110 Ω above 120 Ω. The difference is the same, but on the left the upper resistor takes a third of the voltage, and on the right almost half.",
    ],
    fix: "Ask how many times larger one thing is than the other, and use that factor again.",
    always: "Ask “how many times”, not “how much more”.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is right, and you do need it. But it's a number from the middle of the calculation, and after all that work it feels like the answer.",
    why: [
      "The unit often gives it away. If the question asks for volts and your number is in amperes, there's one more step to go.",
      "Sometimes the units agree, and then only the name helps. “40 Ω” could be the coil alone, or the coil together with its resistor. Both can be true, but only one of them was asked for.",
    ],
    fix: "Say what your number is, which part it belongs to and what unit it's in. Then compare that with the last sentence of the question.",
    always: "Name your number, then read the question once more.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the fraction upside down",
    thinking: "You had the right numbers and the right idea, but they went into the fraction the wrong way around. That happens a lot with ratios, where both ways look equally good.",
    why: [
      "Make one number huge and see what happens. Say a battery sags by 3 volts while it gives 150 amperes. If it could give ten times as many amperes with the same sag, it would be a better battery, with less resistance inside. If your fraction says more, it's upside down.",
      "The units can tell you too. Volts divided by amperes are ohms. Amperes divided by volts are something else.",
    ],
    fix: "Before you trust the fraction, ask in words: if I have more of this, do I get more or less of that?",
    always: "Make one number huge and see which way the answer moves.",
  },
  {
    id: "forgot-supply", habit: "cause", name: "Forgot where the energy comes from",
    thinking: "You looked only at the signal wires. More comes out there than goes in, so it really does look as if the part in between made it, or saved it up.",
    why: [
      "Take the batteries out of a radio and it goes silent, even though the signal still comes in at the antenna. So the loud sound was never made out of the signal.",
      "Think of your hand on a faucet. A light touch lets out a strong stream, and nobody believes your hand made the water. It came from the pipe in the wall.",
    ],
    fix: "Draw every wire that leads to the part, including the ones from the battery. Then everything has to balance: what comes in goes out again, as signal or as heat.",
    always: "Look for the battery. It pays for what comes out.",
  },
];

type Plain = Omit<Made, "typed">;
/** Answers within 3 percent count as right. */
const same = (a: Value, b: Value): boolean => typeof a === "number" && typeof b === "number" && abs(a - b) <= 0.03 * abs(b);
/**
 * A problem whose answers are all numbers in one unit. Sometimes it is typed, and sometimes the same numbers stand there as choices.
 * Null when one of the wrong ways happens to give the right number: such a problem would praise the mistake.
 */
const asked = (r: Random, unit: string, hint: string, made: Plain, typed = 0.65): Made | null => {
  if (made.wrong.some((w) => same(w.value, made.right.value))) return null;
  if (r.chance(typed)) return { ...made, typed: { unit, hint } };
  const text = (v: Value) => `${num(v as number)}${unit === "%" ? "" : " "}${unit}`;
  // The choices stand in order of size. With more than three wrong ones, take some from below and some from above, so that the place gives nothing away.
  const kept = usable({ ...made, right: { ...made.right }, wrong: made.wrong }), low = kept.filter((w) => w.value < made.right.value), high = kept.filter((w) => w.value > made.right.value);
  const below = r.int(max(0, 3 - high.length), min(3, low.length)), chosen = [...low.slice(0, below), ...high.slice(0, 3 - below)];
  return { ...made, right: { ...made.right, text: text(made.right.value) }, wrong: kept.filter((w) => chosen.includes(w)).map((w) => ({ ...w, text: text(w.value) })) };
};
const henry = (l: number) => (l < 0.001 ? `${num(l * 1000)} thousandths of a henry` : `${num(l)} ${l > 1 ? "henries" : "henry"}`);
/** "1 V are left" becomes "1 V is left". The numbers are only known when a problem is made, so this comes last. */
const tidy = <T,>(made: T): T => {
  if (typeof made === "string") return made.replace(/(?<![\d.,−])1 (V|A|W|Ω)( that| more)? (are|go|have|carry|come|flow|run|drive|take|make|give|lift|stand|cost)\b/g, (_, unit: string, word = "", verb: string) => `1 ${unit}${word} ${({ are: "is", go: "goes", have: "has", carry: "carries" } as Record<string, string>)[verb] ?? `${verb}s`}`) as T;
  if (Array.isArray(made)) return made.map(tidy) as T;
  return made && typeof made === "object" ? (Object.fromEntries(Object.entries(made).map(([key, value]) => [key, tidy(value)])) as T) : made;
};
/** `c` in millionths of a farad. */
const farad = (c: number) => (c === 1 ? "a millionth of a farad" : `${num(c)} millionths of a farad`);
const TURN = 6.283;
const timesAs = (k: number) => (k === 2 ? "twice" : `${num(k)} times`);
/** A number to divide by: 2 × 10⁻⁵ goes into brackets there. */
const under = (x: number, digits?: number) => { const text = num(x, digits); return text.includes("×") ? `(${text})` : text; };
const round2 = (x: number) => Number(x.toPrecision(2));
const wordFor = (n: number) => (["no", "one", "two", "three", "four", "five", "six", "seven", "eight"] as const)[n];

/** Sides of right triangles: across, up, and the slanted line. */
const TRIPLES = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15], [8, 15, 17], [15, 8, 17], [12, 16, 20], [16, 12, 20], [15, 20, 25], [20, 15, 25], [7, 24, 25], [24, 7, 25], [18, 24, 30], [24, 18, 30], [20, 21, 29], [30, 40, 50], [40, 30, 50], [36, 48, 60], [48, 36, 60], [40, 42, 58], [48, 64, 80], [64, 48, 80], [60, 80, 100], [80, 60, 100]] as const;

// Other ways to find the same answers. They go back to what the parts do from moment to moment, and use none of the rules for impedances.
/** The largest value of a swing that repeats after one cycle, found by looking at many moments. `f` gets the angle ωt. */
const peak = (f: (angle: number) => number): number => { let most = 0; for (let i = 0; i < 1440; i++) most = max(most, abs(f((i * PI) / 720))); return most; };
/** How quickly a swing of size 1 changes at most, with `hertz` cycles in a second. */
const quickest = (hertz: number): number => { const h = 1e-4 / hertz; return peak((a) => { const t = a / (2 * PI * hertz); return (sin(2 * PI * hertz * (t + h)) - sin(2 * PI * hertz * (t - h))) / (2 * h); }); };
/** What a source must give at most when 1 ampere swings through a resistor, a coil and a capacitor in a row. */
const rowOfThree = (R: number, coil: number, cap: number): number => peak((a) => R * cos(a) - coil * sin(a) + cap * sin(a));
/** Energy ½ L I² that came in with the charge which flowed meanwhile. Energy for each coulomb is the voltage. For a capacitor V and I change places. */
const fromEnergy = (part: number, size: number, time: number): number => (0.5 * part * size * size) / area((t) => (size * t) / time, 0, time);
/** Resistance at the front of a ladder, built up from its far end one section after another. */
const front = (along: number, rung: number, sections = 4000): number => { let z = along + rung; for (let i = 0; i < sections; i++) z = along + (rung * z) / (rung + z); return z; };
/** Across and up part of Z at the front of a ladder with √(L/C) = `line` and ω L/2 = `half`, built up from an open end. `trace` is the resistance of a coil. */
const lcFront = (line: number, half: number, trace: number, sections: number): [number, number] => {
  const rung = -(line * line) / (2 * half);
  let [x, y] = [trace, rung + 2 * half];
  for (let i = 1; i < sections; i++) { const [p, q, v] = [-rung * y, rung * x, y + rung], d = x * x + v * v; [x, y] = [(p * x + q * v) / d + trace, (q * x - p * v) / d + 2 * half]; }
  return [x, y];
};
/** Walks along a ladder of coils and capacitors, section by section, and says whether the voltage stays bounded. */
const runs = (X1: number, X2: number): boolean => { let v = 1, j = 0; for (let i = 0; i < 600; i++) { v -= X1 * j; j -= v / X2; if (abs(v) > 1e6) return false; } return true; };
/** The frequency in hertz at which a ladder changes from letting through to choking, or back. */
const edge = (X1: (w: number) => number, X2: (w: number) => number, low: number, high: number): number => solve((f) => (runs(X1(2 * PI * f), X2(2 * PI * f)) === runs(X1(2 * PI * low), X2(2 * PI * low)) ? -1 : 1), low, high);

// ---------------------------------------------------------------- 1. How fast, not how much

const RAMPS = [
  ["The magnet of a hospital scanner", 40, [100, 200, 300, 400], [1000, 2000, 4000]],
  ["The lifting magnet of a scrapyard crane", 3, [20, 30, 40, 60], [2, 3, 4, 5]],
  ["The coil of a fuel valve in a car", 0.002, [1, 2, 3, 4], [0.0005, 0.001, 0.002]],
  ["The coil of an electric door lock", 0.2, [0.5, 1, 1.5, 2], [0.02, 0.04, 0.05]],
] as const;
/** Farads, volts, seconds. */
const FILLS = [
  ["The capacitor of a camera flash", 0.0008, [200, 250, 300], [2, 4, 5]],
  ["The capacitor of a heart defibrillator", 0.0001, [1500, 2000, 2500], [4, 5, 8]],
  ["A big capacitor that drives a toy car", 10, [2, 2.5, 3], [10, 20, 25]],
  ["The capacitor in the power supply of a computer", 0.0005, [300, 350, 400], [0.2, 0.4, 0.5]],
] as const;

const howFast: Idea = {
  id: "how-fast", name: "How fast, not how much",
  spot: "There's one coil or one capacitor, and something about it changes: a current is switched on, a voltage climbs, or the frequency goes up.",
  teach: [
    "Think of a big merry-go-round on good bearings. Once it's turning, it doesn't need a push. To get it going faster you have to lean into it, and the quicker you want it, the harder you lean. A coil is like that. The current is the turning, the voltage is your push, and the inductance L tells you how heavy the merry-go-round is.",
    "For a capacitor, think of a rubber sheet stretched across a water pipe. No water gets past it. But if you push the water back and forth, the sheet bulges one way and then the other, and the water on both sides moves along. C tells you how far the sheet gives for each volt.",
    "Let's try small numbers. In a coil of 0.2 henry, the current grows by 5 A in one second, and that takes 0.2 × 5 = 1 volt. If it has to happen in a tenth of a second, it takes 10 volts. Holding the 5 A afterward takes none, if the wire has no resistance.",
    "Now let it swing. At twice the frequency everything changes twice as fast, so the coil needs twice the volts for each ampere. In the capacitor, the same volts drive twice the current, so each ampere needs only half the volts. That's all there is behind ω L and 1/(ω C).",
  ],
  see: {
    demo: { plot: "impedance" },
    guess: "Leave the sliders where they are and read off the coil and the capacitor at 200 Hz. What will each of them need at 400 Hz? Guess both numbers, then read them off.",
    saw: "The coil goes from 10 Ω to 20 Ω, and the capacitor from 40 Ω to 20 Ω. Everything changes twice as fast, so the coil needs twice as many volts for each ampere and the capacitor half as many. That's why the two curves meet there.",
  },
  plan: [
    "Is it a coil or a capacitor? In a coil it's the current that has to change, in a capacitor the voltage.",
    "Find how fast it changes: the change divided by the time. For a swing, use ω = 6.283 × f.",
    "Coil: V = L × (how fast I changes). Capacitor: I = C × (how fast V changes).",
    "At a new frequency, a coil's ohms go up along with it, and a capacitor's go down.",
  ],
  say: {
    ask: "You pull a plug while a big motor is running, and you see a spark. Why does that happen with a motor and not with a lamp?",
    points: ["The motor is full of coils", "Pulling the plug stops the current very quickly", "A coil answers a fast change with a high voltage", "The lamp has almost no inductance"],
    model: "A motor is full of coils, and what matters to a coil is how fast its current changes. When I pull the plug, the current has to drop to nothing almost instantly. That's a very fast change, so the coil makes a very high voltage, enough to push the current through the air for a moment. A lamp is almost a plain resistor. Its voltage just follows the current, so nothing special happens.",
  },
  step: "The coil",
  before: { lesson: "inductance", what: "why a coil answers a change in its own current with a voltage" },
  make: (r, level): Made | null => tidy(level === 1 ? howFast1(r) : level === 2 ? howFast2(r) : howFast3(r)),
};

function howFast1(r: Random): Made | null {
  const kind = r.int(0, 4);
  if (kind <= 1) {
    const [thing, L, sizes, times] = r.pick(RAMPS), I = r.pick(sizes), t = r.pick(times), V = (L * I) / t, rate = I / t;
    return asked(r, "V", "It doesn't matter how large the current is, only how much it changes each second.", {
      question: `${thing} has an inductance of ${henry(L)}. The current in it rises steadily from 0 to ${num(I)} A in ${num(t)} s. What voltage does the coil need for that? Ignore the resistance of its wire.`,
      right: { value: V, why: `The current changes by ${num(I)} ÷ ${under(t)} = ${num(rate)} A each second, and ${num(L)} × ${num(rate)} = ${num(V)} V.` },
      wrong: [
        { value: L * I, why: "You multiplied by the current itself. But a coil needs no voltage for a current that's just flowing. It needs one while the current changes.", mistake: "size-not-change", work: [`${num(L)} × ${num(I)} = ${num(L * I)}`] },
        { value: rate, why: `${num(rate)} is how many amperes are added each second. Now ask how many volts the coil needs for that.`, mistake: "stopped-early", work: [`${num(I)} ÷ ${under(t)} = ${num(rate)}`] },
        { value: (L * t) / I, why: "The time and the current traded places. A quicker change should take more voltage, not less.", mistake: "upside-down", work: [`${num(L)} × ${num(t)} ÷ ${under(I)} = ${num((L * t) / I)}`] },
      ].filter((w) => w.value > 0.001),
      solution: ["A coil cares about how fast its current changes: V = L × (how fast I changes).", `Here the current rises by ${num(I)} A in ${num(t)} s, so that's ${num(I)} ÷ ${under(t)} = ${num(rate)} A each second.`, `V = ${num(L)} × ${num(rate)} = ${num(V)} V.`],
      sense: `Once the current has reached ${num(I)} A and stays there, this voltage drops to zero.`,
      proof: () => fromEnergy(L, I, t),
    });
  }
  if (kind === 2) {
    const [thing, C, sizes, times] = r.pick(FILLS), V = r.pick(sizes), t = r.pick(times), rate = V / t, I = C * rate;
    return asked(r, "A", "The current is how fast the charge on the plates grows, and the charge is C times the voltage.", {
      question: `${thing} has a capacitance of ${C >= 1 ? `${num(C)} farads` : farad(C * 1e6)}. As it charges, its voltage climbs steadily from 0 to ${num(V)} V in ${num(t)} s. What current flows in during that time?`,
      right: { value: I, why: `The voltage climbs by ${num(V)} ÷ ${under(t)} = ${num(rate)} V each second, and ${num(C)} × ${num(rate)} = ${num(I)} A.` },
      wrong: [
        { value: C * V, why: `That's C times V, the charge on the plates at the end, in coulombs. The current is how much of it arrives each second.`, mistake: "size-not-change", work: [`${num(C)} × ${num(V)} = ${num(C * V)}`] },
        { value: rate, why: `${num(rate)} V each second is how fast the voltage climbs. Now ask how many amperes that takes with this capacitor.`, mistake: "stopped-early", work: [`${num(V)} ÷ ${under(t)} = ${num(rate)}`] },
        { value: C * V * t, why: "You multiplied by the time. But if the same charge has more time to arrive, the current is smaller.", mistake: "upside-down", work: [`${num(C)} × ${num(V)} × ${num(t)} = ${num(C * V * t)}`] },
      ],
      solution: ["The charge on the plates is Q = C V, and the current is how fast that charge grows, so I = C × (how fast V changes).", `The voltage climbs by ${num(V)} ÷ ${under(t)} = ${num(rate)} V each second.`, `I = ${num(C)} × ${num(rate)} = ${num(I)} A.`],
      sense: `To check, ${num(I)} A for ${num(t)} s brings in ${num(I * t)} coulombs, and that's exactly C V.`,
      proof: () => fromEnergy(C, V, t),
    });
  }
  if (kind === 3) {
    const who = r.pick(PEOPLE);
    if (r.chance(0.5)) {
      const L = r.pick([0.1, 0.2, 0.5, 2, 3]), I = r.pick([2, 4, 5, 8, 10]), hours = r.pick(["an hour", "two hours", "the whole night"]);
      return {
        question: `A coil of ${henry(L)} has carried a steady ${I} A for ${hours}. Its wire has practically no resistance. ${who} connects a voltmeter to its two ends. What does it show?`,
        right: { text: "0 V", value: 0, why: "The current isn't changing, and a coil needs a voltage only for a change." },
        wrong: [
          { text: `${num(L * I)} V`, value: L * I, why: "That's L times the current. But L has to be multiplied by how fast the current changes, and this one isn't changing.", mistake: "size-not-change", work: [`${num(L)} × ${I} = ${num(L * I)}`] },
          { text: `${num(I / L)} V`, value: I / L, why: "You divided the current by the inductance. But a steady current isn't a change, so whatever you do with those two numbers, there's nothing for the coil to respond to.", mistake: "size-not-change", work: [`${I} ÷ ${under(L)} = ${num(I / L)}`] },
        ],
        solution: ["The rule for a coil is V = L × (how fast I changes).", `The current stays at ${I} A, so it changes by 0 A each second.`, `V = ${num(L)} × 0 = 0 V.`],
        sense: "Only the resistance of the wire would need a voltage now, and here it's too small to matter.",
        proof: () => L * (I - I),
      };
    }
    const C = r.pick([100, 470, 1000, 2200, 4700]), V = r.pick([5, 9, 12, 24, 48]);
    return {
      question: `A capacitor of ${farad(C)} has been connected to a steady ${V} V supply since yesterday. What current flows into it now?`,
      right: { text: "0 A", value: 0, why: "Its plates are full. The voltage isn't changing anymore, so no charge comes in." },
      wrong: [
        { text: `${num(C * 1e-6 * V)} A`, value: C * 1e-6 * V, why: "C times V is the charge on the plates, in coulombs. A current is charge that arrives each second, and none does.", mistake: "size-not-change", work: [`${num(C * 1e-6)} × ${V} = ${num(C * 1e-6 * V)}`] },
        { text: "The same as at the first moment, since the supply is still pushing", value: "same", why: "The supply is still pushing, but the full plates push back just as hard, so nothing moves anymore.", mistake: "size-not-change" },
        { text: "A large one, because the wire runs through from end to end", value: "large", why: "That's a coil. A capacitor has a gap between its plates, and no charge crosses it.", mistake: "coil-cap-swapped" },
      ],
      solution: ["The rule for a capacitor is I = C × (how fast V changes).", `The voltage has stayed at ${V} V since yesterday, so it changes by 0 V each second.`, "So the current is zero, however large the capacitor is."],
      sense: "That's why a capacitor can sit in a device for years without draining the supply.",
      proof: () => C * 1e-6 * (V - V),
    };
  }
  const jobs = [
    { want: "capacitor", of: ["A microphone cable carries a steady 48 V to power the microphone, with the small swings of the voice on top. Only the voice should reach the amplifier", "A sensor gives a steady 2 V with quick little pulses on top. Only the pulses should reach the counter", "In a guitar amplifier, the wire to the next stage carries a steady 200 V with the music on top. Only the music should go on"] },
    { want: "coil", of: ["A long cable feeds an antenna amplifier with a steady current, and fast radio signals run on the same wire. The steady current should go on to the supply pins, and the radio signals should be held back", "A supply gives a steady current with a fast ripple on it. The steady part should flow freely, and the ripple should be held back", "The motor in an electric drill makes sparks and quick jumps in the current. The steady current from the battery should get through, and the quick jumps should be held back"] },
    { want: "resistor", of: ["A current has a steady part with a fast swing on top. Both should be made smaller by the same factor", "A volume control has to weaken low notes and high notes equally", "The current through a small lamp should be limited, whether the supply is steady or alternating"] },
  ] as const;
  const job = r.pick(jobs), wrongOnes = (["coil", "capacitor", "resistor"] as const).filter((p) => p !== job.want);
  const says = { coil: "A coil is one long wire. A steady current goes right through it, and quick changes are held back.", capacitor: "A capacitor has a gap. A steady current stops there, while quick swings get by.", resistor: "A resistor doesn't care how fast things change. It holds everything back equally." };
  return {
    question: `${r.pick(job.of)}. Which part do you put in the wire?`,
    right: { text: `${capital(an(job.want))}`, value: job.want, why: says[job.want] },
    wrong: wrongOnes.map((p) => ({ text: capital(an(p)), value: p, why: says[p], mistake: p === "resistor" || job.want === "resistor" ? "size-not-change" : "coil-cap-swapped" })),
    solution: ["Ask what each part does with a steady current and what it does with a very fast one.", "A coil lets the steady one through and holds back the fast one. A capacitor does the opposite. A resistor treats both the same.", `So this job needs ${an(job.want)}.`],
    sense: "Two extremes are enough to sort them out: no change at all, and very fast change.",
    proof: () => {
      // Volts for each ampere at a very low and a very high frequency, from how quickly a swing changes.
      const at = (f: number) => ({ coil: 0.01 * quickest(f), capacitor: 1 / (1e-5 * quickest(f)), resistor: 30 }), low = at(0.01), high = at(1e5);
      return (["coil", "capacitor", "resistor"] as const).find((p) => (job.want === "coil" ? low[p] < 1 && high[p] > 1000 : job.want === "capacitor" ? low[p] > 1000 && high[p] < 1 : low[p] === high[p]))!;
    },
  };
}

function howFast2(r: Random): Made | null {
  const kind = r.int(0, 2);
  if (kind <= 1) {
    const coil = kind === 0;
    const [thing, size, f] = coil
      ? r.pick([["The coil in an old fluorescent light", 1.2, 50], ["The coil in the wire to the big speaker of a loudspeaker box", 0.0005, r.pick([200, 1000, 2000, 5000])], ["The coil of a relay", r.pick([0.2, 0.5, 0.8]), r.pick([50, 60])], ["The coil in a dimmer", 0.0001, r.pick([10000, 20000, 50000])], ["The coil of a doorbell transformer", r.pick([1.5, 2, 3]), r.pick([50, 60])]] as const)
      : r.pick([["The capacitor of a fan motor", r.pick([2, 3, 4, 5]), r.pick([50, 60])], ["The capacitor in the wire to the small speaker of a loudspeaker box", r.pick([4, 5, 8, 10]), r.pick([100, 1000, 2000, 5000])], ["A capacitor in a power supply", r.pick([100, 220, 470, 1000]), r.pick([100, 120])], ["A capacitor between two stages of an amplifier", r.pick([0.1, 0.5, 1]), r.pick([50, 100, 500, 1000])]] as const);
    const S = coil ? size : size * 1e-6, w = 2 * PI * f, Z = coil ? w * S : 1 / (w * S), shown = coil ? henry(size) : farad(size);
    return asked(r, "Ω", `First ω = 6.283 × f. Then ${coil ? "ω L" : "1/(ω C)"}.`, {
      question: `${thing} has ${coil ? "an inductance" : "a capacitance"} of ${shown}. How many ohms does it have at ${num(f)} Hz?`,
      right: { value: Z, why: coil ? `ω is 6.283 × ${num(f)} = ${num(w)}, and ω L = ${num(w)} × ${num(S)} = ${num(Z)} Ω.` : `ω is 6.283 × ${num(f)} = ${num(w)}, and 1/(ω C) = 1 ÷ (${num(w)} × ${num(S)}) = ${num(Z)} Ω.` },
      wrong: [
        { value: coil ? f * S : 1 / (f * S), why: `You used ${num(f)}, the cycles per second. The rule needs ω, the radians per second, which is 6.283 times as much.`, mistake: "omega-f", work: [coil ? `${num(f)} × ${num(S)} = ${num(f * S)}` : `1 ÷ (${num(f)} × ${num(S)}) = ${num(1 / (f * S))}`] },
        { value: coil ? 1 / (w * S) : w * S, why: coil ? "You used the capacitor's rule. By that rule a coil would let fast swings through and stop slow ones." : "You used the coil's rule. By that rule a capacitor would need more volts the faster it goes, but it needs fewer.", mistake: "coil-cap-swapped", work: [coil ? `1 ÷ (${num(w)} × ${num(S)}) = ${num(1 / (w * S))}` : `${num(w)} × ${num(S)} = ${num(w * S)}`] },
        { value: w, why: `That's ω, the radians per second. Now bring in the ${coil ? "inductance" : "capacitance"}.`, mistake: "stopped-early", work: [`6.283 × ${num(f)} = ${num(w)}`] },
      ],
      solution: [`${num(f)} cycles per second is ω = 6.283 × ${num(f)} = ${num(w)} radians per second.`, coil ? "“How fast it changes” becomes “multiply by i ω”, so a coil's voltage is i ω L times its current. The length of that is ω L." : `A capacitor's current is i ω C times its voltage, so each ampere needs 1/(ω C) volts. ${capital(farad(size))} ${size === 1 ? "is" : "are"} ${num(S)} F.`, coil ? `${num(w)} × ${num(S)} = ${num(Z)} Ω.` : `1 ÷ (${num(w)} × ${num(S)}) = 1 ÷ ${under(w * S)} = ${num(Z)} Ω.`],
      sense: coil ? "At ten times the frequency it would be ten times as much." : "At ten times the frequency it would be a tenth of this.",
      proof: () => (coil ? S * quickest(f) : 1 / (S * quickest(f))),
    });
  }
  const [thing, L, tops, times] = r.pick([["a relay", 0.4, [0.1, 0.2, 0.3], [0.001, 0.002]], ["a car's ignition", 0.005, [6, 7, 8], [0.0001, 0.0002]], ["a lifting magnet", 3, [40, 50, 60], [0.5, 0.8, 2]], ["a motor", 0.02, [8, 10, 12], [0.004, 0.005, 0.01]]] as const);
  const from = r.pick(tops), to = from * r.pick([0.2, 0.25, 0.4]), t = r.pick(times), V = (L * (from - to)) / t;
  return asked(r, "V", "What matters is how much the current changes, and in how much time.", {
    question: `The current in the coil of ${thing} falls steadily from ${num(from)} A to ${num(to)} A in ${num(t)} s. The inductance is ${henry(L)}. How large is the voltage across the coil during that time?`,
    right: { value: V, why: `The current changes by ${num(from - to)} A, which is ${num((from - to) / t)} A each second. Times ${num(L)}, that's ${num(V)} V.` },
    wrong: [
      { value: (L * from) / t, why: `You used the whole ${num(from)} A, but the current drops by only ${num(from - to)} A in this time.`, mistake: "size-not-change", work: [`${num(L)} × ${num(from)} ÷ ${under(t)} = ${num((L * from) / t)}`] },
      { value: (L * to) / t, why: `You used the ${num(to)} A that remain. That part doesn't change, so it needs no voltage.`, mistake: "size-not-change", work: [`${num(L)} × ${num(to)} ÷ ${under(t)} = ${num((L * to) / t)}`] },
      { value: L * (from - to), why: "You found the change but left out the time. The same change in half the time takes twice the voltage.", mistake: "stopped-early", work: [`${num(L)} × ${num(from - to)} = ${num(L * (from - to))}`] },
    ],
    solution: [`What matters is how fast the current changes. From ${num(from)} to ${num(to)} A, it changes by ${num(from - to)} A.`, `That takes ${num(t)} s, so it's ${num(from - to)} ÷ ${under(t)} = ${num((from - to) / t)} A each second.`, `V = ${num(L)} × ${num((from - to) / t)} = ${num(V)} V.`, "Since the current is falling, this voltage points the other way than when the coil was switched on. It tries to keep the current going."],
    sense: V > 60 ? "This is how a small supply can make a high voltage: you stop a coil's current quickly." : "If you switched it off faster, the same coil would make far more.",
    // The energy that leaves the field, shared among the charge that flows in this time.
    proof: () => (0.5 * L * (from * from - to * to)) / area((s) => from + ((to - from) * s) / t, 0, t),
  });
}

function howFast3(r: Random): Made | null {
  const kind = r.int(0, 3);
  if (kind <= 1) {
    const coil = kind === 0, [V1, f1, V2, f2, there] = r.pick([[230, 50, 120, 60, "America"], [120, 60, 240, 50, "Britain"], [100, 50, 120, 60, "California"], [110, 60, 220, 50, "Argentina"], [100, 60, 230, 50, "Germany"], [240, 50, 120, 60, "Canada"], [220, 50, 110, 60, "Taiwan"]] as const), I1 = r.pick([0.2, 0.4, 0.5, 0.8, 1, 1.5, 2, 2.4]);
    const up = V2 / V1, freq = coil ? f1 / f2 : f2 / f1, I2 = I1 * up * freq, thing = coil ? r.pick(["The coil of a solenoid valve", "The coil of an old electric clock", "The coil of a pump", "The coil of a buzzer"]) : r.pick(["A capacitor in a fan", "A capacitor in a washing machine", "A capacitor in a lamp"]);
    return asked(r, "A", "Two things change: how strong the voltage is and how fast it swings. Look at them one at a time.", {
      question: `${thing} draws ${num(I1)} A at ${V1} V and ${f1} Hz. Someone takes it to ${there} and plugs it into ${V2} V and ${f2} Hz. What current does it draw there? Treat it as an ideal ${coil ? "coil" : "capacitor"}.`,
      right: { value: I2, why: `The voltage alone makes the current ${num(up)} times as large, and the new frequency makes that ${num(freq)} times as large. So it's ${num(I1)} × ${num(up)} × ${num(freq)} = ${num(I2)} A.` },
      wrong: [
        { value: I1 * up, why: `You changed the voltage but kept the old ohms. At ${f2} Hz the ${coil ? "coil" : "capacitor"} doesn't have the same ohms as at ${f1} Hz.`, mistake: "fixed-ohms", work: [`${num(I1)} × ${V2} ÷ ${V1} = ${num(I1 * up)}`] },
        { value: (I1 * up) / freq, why: coil ? "You let the coil pass more current when it goes faster. That's what a capacitor does." : "You let the capacitor pass less current when it goes faster. That's what a coil does.", mistake: "coil-cap-swapped", work: [`${num(I1)} × ${num(up)} × ${num(1 / freq)} = ${num((I1 * up) / freq)}`] },
        { value: (I1 / up) * freq, why: "You swapped the two voltages. A stronger push has to drive a larger current.", mistake: "upside-down", work: [`${num(I1)} × ${V1} ÷ ${V2} × ${num(freq)} = ${num((I1 / up) * freq)}`] },
        { value: I1, why: "You kept the old current. But the current depends on the voltage and the ohms, and both are different there.", mistake: "fixed-ohms" },
      ],
      solution: ["Change one thing at a time. The current is the voltage divided by the ohms.", `The voltage becomes ${V2} ÷ ${V1} = ${num(up)} times as large, and so does the current.`, `The frequency becomes ${f2} ÷ ${f1} = ${num(f2 / f1)} times as large. ${coil ? "A coil's ohms go up and down with it, so the current gets divided by this" : "A capacitor's ohms go the other way, so the current gets multiplied by this"}.`, `${num(I1)} × ${num(up)} ${coil ? "÷" : "×"} ${num(f2 / f1)} = ${num(I2)} A.`],
      sense: I2 > 1.6 * I1 ? "That's far more than it was made for, so it would soon overheat." : I2 < 0.7 * I1 ? "That's less than it was made for, so it would work weakly or not at all." : "That's not far from what it was made for.",
      proof: () => (coil ? (V2 / quickest(f2)) * ((I1 * quickest(f1)) / V1) : (I1 / (V1 * quickest(f1))) * V2 * quickest(f2)),
    });
  }
  if (kind === 2) {
    const [thing, C, I, V] = r.pick([["A radio", 4700, 0.5, 12], ["A small amplifier", 10000, 2, 24], ["A string of lamps", 2200, 0.4, 12], ["A model train", 4700, 1, 16], ["A computer monitor", 220, 0.5, 300], ["A doorbell camera", 1000, 0.3, 12]] as const), humps = r.pick([100, 120]), t = r.pick([0.006, 0.007, 0.008]), drop = (I * t) / (C * 1e-6);
    return asked(r, "V", "The charge that leaves is current times time. How far does the voltage drop when that much charge is gone?", {
      question: `${thing} runs on a supply that delivers ${humps} humps a second. Between humps, a capacitor of ${farad(C)} has to feed it alone for ${num(t)} s, with a steady ${num(I)} A. The capacitor starts at ${V} V. How many volts does it drop before the next hump comes?`,
      right: { value: drop, why: `The current is C times how fast the voltage changes. So the voltage drops by ${num(I)} ÷ ${under(C * 1e-6)} = ${num(I / (C * 1e-6))} V each second, and in ${num(t)} s that makes ${num(drop)} V.` },
      wrong: [
        { value: I / (C * 1e-6), why: `That's how many volts it would lose in a whole second. The gap lasts only ${num(t)} s.`, mistake: "stopped-early", work: [`${num(I)} ÷ ${under(C * 1e-6)} = ${num(I / (C * 1e-6))}`] },
        { value: V - drop, why: "That's the voltage that's left. The question asks how far it drops.", mistake: "wrong-volts", work: [`${V} − ${num(drop)} = ${num(V - drop, 4)}`] },
        { value: I / humps / (C * 1e-6), why: `You used a whole ${humps}th of a second. But for part of that time the hump itself feeds the device. The capacitor is alone for only ${num(t)} s.`, mistake: "stopped-early", work: [`1 ÷ ${humps} = ${num(1 / humps)}`, `${num(I)} × ${num(1 / humps)} ÷ ${under(C * 1e-6)} = ${num(I / humps / (C * 1e-6))}`] },
        { value: C * 1e-6 * V, why: "C times V is all the charge on the plates. What matters is how much of it leaves in this short time.", mistake: "size-not-change", work: [`${num(C * 1e-6)} × ${V} = ${num(C * 1e-6 * V)}`] },
      ],
      solution: ["For a capacitor, I = C × (how fast V changes), so the voltage changes at the rate I/C.", `I/C = ${num(I)} ÷ ${under(C * 1e-6)} = ${num(I / (C * 1e-6))} V each second.`, `The gap lasts ${num(t)} s, so the voltage drops by ${num(I / (C * 1e-6))} × ${num(t)} = ${num(drop)} V.`],
      sense: `That's ${num((100 * drop) / V, 2)}% of the ${V} V. This is the ripple you hear as a hum when it gets into the sound.`,
      proof: () => V - solve((v) => (v * C * 1e-6 + I * t) / (C * 1e-6) - V, -100, V),
    });
  }
  const up = r.pick([0.2, 0.3, 0.4, 0.5, 0.6]), down = r.pick([0.01, 0.005, 0.002, 0.004, 0.02]), V = r.pick([6, 9, 12, 24]), big = (V * up) / down, thing = r.pick(["an electric fence", "a lawn mower's ignition", "a relay", "a small motor", "a solenoid valve"]);
  if (big > 6000) return null;
  return asked(r, "V", "The same current has to go away. How much less time does it have?", {
    question: `The current in the coil of ${thing} builds up steadily for ${num(up)} s, with ${V} V across the coil. Then a switch opens, and the current falls steadily to zero in ${num(down)} s. How large is the voltage across the coil while it falls? Ignore the resistance.`,
    right: { value: big, why: `The same change happens ${num(up)} ÷ ${under(down)} = ${num(up / down)} times as fast, so it takes ${num(up / down)} times the voltage: ${num(big)} V.` },
    wrong: [
      { value: V, why: `You kept the ${V} V from the buildup. The same current has to disappear, but it does so much faster, and that's what a coil responds to.`, mistake: "size-not-change" },
      { value: (V * down) / up, why: "The times are the wrong way around. The quicker change has to take more voltage, not less.", mistake: "upside-down", work: [`${V} × ${num(down)} ÷ ${under(up)} = ${num((V * down) / up)}`] },
      { value: V / down, why: `You divided by ${num(down)} s and left out the ${num(up)} s of the buildup. What matters is how the two times compare.`, mistake: "stopped-early", work: [`${V} ÷ ${under(down)} = ${num(V / down)}`] },
    ],
    solution: ["We don't know the current or the inductance, so let's compare the two stages instead.", "A coil's voltage depends on how fast the current changes. Up and down, it changes by the same number of amperes.", `Going down takes ${num(down)} s instead of ${num(up)} s, so it's ${num(up / down)} times as fast.`, `So the voltage is ${num(up / down)} × ${V} = ${num(big)} V, pointing the other way.`],
    sense: big > 300 ? "This is where the spark in a switch comes from, and it's how a car fires its spark plugs with a 12 volt battery." : "With a coil, a small battery can make a voltage it could never make on its own.",
    proof: () => { const I = area(() => V / 0.5, 0, up, 100); return fromEnergy(0.5, I, down); },
  });
}

// ---------------------------------------------------------------- 2. Ohms with a direction

const outOfStep: Idea = {
  id: "out-of-step", name: "Ohms that point in different directions",
  spot: "A resistor is combined with a coil or a capacitor, or a coil with a capacitor, and you want the ohms, the voltage or the current of the whole thing.",
  teach: [
    "Picture a clock on the wall whose two hands are welded together at a right angle, so they turn as one. Light shines down on them from above, and the shadow of each hand on the floor stands for a voltage. When one shadow is at its longest, the other is zero. That's how the voltages of a resistor and a coil behave when the same current runs through both.",
    "Now move the second hand to the tip of the first, still at a right angle. Hands of 30 and 40 then reach 50 from the center. That longer hand turns at the same rate, and its shadow is always the sum of the other two shadows. So the total swings up to 50 and never to 70.",
    "That's why each box gets an arrow. The resistor points across. The coil points straight up because its voltage comes a quarter cycle early, and the capacitor points straight down because its voltage comes a quarter cycle late. Up and down work against each other, so 40 up and 25 down leave 15 up.",
    "When you raise the frequency, the arrows change length. The coil's grows, the capacitor's shrinks and the resistor's stays the same. So always find the new arrows first, and then the triangle.",
  ],
  see: {
    demo: { plot: "impedance" },
    guess: "At 800 Hz this coil needs 40 volts for each ampere and the capacitor needs 10. How many do the two need together in a row: 50, 41 or 30? And below what frequency does the capacitor win?",
    saw: "They need 30, since one points up and the other down. Near 398 Hz they cancel, and the curve for the pair touches zero. Below that the capacitor wins, and above it the coil does.",
  },
  plan: [
    "Convert all the ohms to the frequency in the question. A coil's go up with it, a capacitor's go down, and a resistor's stay the same.",
    "Subtract the capacitor from the coil, since they point opposite ways.",
    "What's left is at a right angle to the resistor: √(R² + X²).",
    "The current is the voltage divided by this length.",
    "Check that it's more than the longer arrow and less than the plain sum.",
  ],
  say: {
    ask: "A store says a loudspeaker box has 8 Ω. You measure it with a different tone and get 20. Who's wrong?",
    points: ["There are resistance, coils and capacitors inside", "The ohms of coils and capacitors depend on the frequency", "They add to the resistance at a right angle", "So the box has a different number for each tone, and nobody is wrong"],
    model: "Nobody is wrong. The box has wire with some resistance in it, but also coils and capacitors. A coil's ohms grow with the frequency and a capacitor's shrink, and they're at a right angle to the resistance. So the length of the whole arrow is different for every tone. The 8 on the label is just a typical value.",
  },
  step: "A coil and a resistor in a row",
  before: { lesson: "algebra", what: "numbers with a direction, and how to add and multiply them" },
  make: (r, level): Made | null => tidy(level === 1 ? outOfStep1(r) : level === 2 ? outOfStep2(r) : outOfStep3(r)),
};

/** The three slips with two arrows at a right angle. */
const slantWrong = (R: number, X: number, unit: string): Made["wrong"] => [
  { value: R + X, why: `You added ${num(R)} and ${num(X)} like ordinary numbers. The two never peak at the same moment, so the total is less than the sum.`, mistake: "added-ohms", work: [`${num(R)} + ${num(X)} = ${num(R + X)} ${unit}`] },
  { value: abs(R - X), why: "You subtracted one from the other. That works for a coil and a capacitor, which are half a cycle apart. The resistor is only a quarter cycle away from either one.", mistake: "added-ohms", work: [`${num(max(R, X))} − ${num(min(R, X))} = ${num(abs(R - X))} ${unit}`] },
];

function outOfStep1(r: Random): Made | null {
  const kind = r.int(0, 4);
  if (kind <= 1) {
    const [a, b, c] = r.pick(TRIPLES), k = c < 20 ? r.pick([1, 2, 3, 5]) : 1, [R, X, Z] = [a * k, b * k, c * k], coil = r.chance(0.6), part = coil ? "coil" : "capacitor";
    if (kind === 0) return asked(r, "Ω", "Draw the resistor across and the other part up or down. How long is the slanted line?", {
      question: `${r.pick(["A circuit has", "The wire to a small speaker contains", "Inside a box you find", "Two wires are connected by"])} a resistor of ${R} Ω in a row with a ${part} that has ${X} Ω at the frequency used. How many ohms does the pair have?`,
      right: { value: Z, why: `The two are a quarter cycle apart, so they're at a right angle: √(${R}² + ${X}²) = ${Z} Ω.` },
      wrong: [...slantWrong(R, X, "Ω"), { value: (R * X) / (R + X), why: "That's the rule for two resistors side by side. These two are in a row, and out of step.", mistake: "wrong-paths", work: [`${R} × ${X} ÷ ${R + X} = ${num((R * X) / (R + X))} Ω`] }],
      solution: [`The same current goes through both. The resistor's voltage is in step with it, and the ${part}'s is a quarter cycle ${coil ? "ahead" : "behind"}.`, `So draw ${R} across and ${X} ${coil ? "up" : "down"}.`, `The slanted line is √(${R}² + ${X}²) = √${num(Z * Z)} = ${Z} Ω.`],
      sense: `It's more than ${max(R, X)}, the larger one, and less than ${R + X}, the sum.`,
      proof: () => (coil ? rowOfThree(R, X, 0) : rowOfThree(R, 0, X)),
    });
    return asked(r, "V", "The two voltages don't peak at the same time.", {
      question: `A resistor and a ${part} are in a row on an alternating supply. A meter shows ${R} V across the resistor alone and ${X} V across the ${part} alone. What does it show across both together?`,
      right: { value: Z, why: `The two voltages are a quarter cycle apart: √(${R}² + ${X}²) = ${Z} V.` },
      wrong: [...slantWrong(R, X, "V"), { value: max(R, X), why: "You used only the larger one. The other one is there too, and it does raise the total a little.", mistake: "wrong-volts" }],
      solution: [`Both carry the same current. When it peaks, the resistor has its full ${R} V and the ${part} has none, because at that moment the ${coil ? "current isn't changing" : "plates have no charge"}.`, "A quarter cycle later it's the other way around. So the two voltages are at a right angle.", `√(${R}² + ${X}²) = √${num(Z * Z)} = ${Z} V.`],
      sense: "At every single moment, the two do add up to the voltage of the supply. It's only their peaks that don't.",
      proof: () => (coil ? rowOfThree(R, X, 0) : rowOfThree(R, 0, X)),
    });
  }
  if (kind <= 3) {
    const L = 5 * r.int(2, 24), C = 5 * r.int(2, 24), left = abs(L - C), I = r.pick([0.5, 2, 3, 4]);
    if (left < 10) return null;
    const V = left * I;
    return asked(r, "A", "The two work against each other. How many ohms are left?", {
      question: `A coil with ${L} Ω and a capacitor with ${C} Ω are in a row on a voltage that swings with a peak of ${num(V)} V. There's nothing else in the circuit. How large is the peak current?`,
      right: { value: I, why: `The two work against each other, so ${left} Ω are left, and ${num(V)} ÷ ${left} = ${num(I)} A.` },
      wrong: [
        { value: V / (L + C), why: "You added the ohms. But the two voltages are half a cycle apart, so you have to subtract.", mistake: "lost-sign", work: [`${L} + ${C} = ${L + C} Ω`, `${num(V)} ÷ ${L + C} = ${num(V / (L + C))} A`] },
        { value: V / hypot(L, C), why: "You put them at a right angle. These two point in opposite directions.", mistake: "lost-sign", work: [`√(${L}² + ${C}²) = ${num(hypot(L, C))} Ω`, `${num(V)} ÷ ${under(hypot(L, C))} = ${num(V / hypot(L, C))} A`] },
        { value: V / L, why: `You put the whole ${num(V)} V across the coil. But the capacitor has a voltage too, so the coil doesn't get the same voltage as the supply.`, mistake: "wrong-volts", work: [`${num(V)} ÷ ${L} = ${num(V / L)} A`] },
      ],
      solution: ["In a row, the coil points up and the capacitor down, so they subtract.", `${max(L, C)} − ${min(L, C)} = ${left} Ω.`, `${num(V)} ÷ ${left} = ${num(I)} A.`],
      sense: `The coil alone then has ${num(I * L)} V and the capacitor ${num(I * C)} V. ${I * min(L, C) > V ? "Both are more than the supply gives, and that's not a mistake, because they cancel." : "Their difference is what the supply gives."}`,
      proof: () => V / rowOfThree(0, L, C),
    });
  }
  const f = r.pick([50, 100, 200, 400, 500, 1000]), T = 1000 / f, part = r.pick(["coil", "capacitor", "both"] as const), late = part === "both" ? T / 8 : T / 4;
  const names = { coil: "An ideal coil", capacitor: "An ideal capacitor", resistor: "A resistor", both: "A coil and a resistor in a row, with equal ohms" } as const;
  const tells = {
    coil: "In an ideal coil, the voltage peaks a full quarter cycle before the current.", capacitor: "In a capacitor the current comes first, and the voltage follows a quarter cycle later.",
    resistor: "In a resistor, both peak at the same moment.", both: "Equal arrows across and up make a slant of 45°, so the voltage is an eighth of a cycle ahead.",
  } as const;
  const all = ["coil", "capacitor", "resistor", "both"] as const;
  return {
    question: `A closed box is connected to a supply with ${f} cycles per second. The voltage across the box peaks ${num(late)} thousandths of a second ${part === "capacitor" ? "after" : "before"} the current. What could be in the box?`,
    right: { text: names[part], value: part, why: tells[part] },
    wrong: all.filter((p) => p !== part).map((p) => ({
      text: names[p], value: p, why: `${tells[p]} Here it's ${part === "both" ? "an eighth" : "a quarter"} of a cycle ${part === "capacitor" ? "behind" : "ahead"}.`,
      mistake: p === "resistor" ? "size-not-change" : p === "capacitor" || part === "capacitor" ? "coil-cap-swapped" : "stopped-early",
      ...(p !== "resistor" && p !== "capacitor" && part !== "capacitor" && { work: ["The voltage is ahead, so there must be a coil.", "But how far ahead is it? That still has to be checked."] }),
    })),
    solution: [`In thousandths of a second, one cycle takes 1000 ÷ ${f} = ${num(T)}.`, `${num(late)} of ${num(T)} is ${part === "both" ? "an eighth" : "a quarter"} of a cycle, and the voltage is ${part === "capacitor" ? "behind" : "ahead"}.`, `${tells[part]} That fits.`],
    sense: "A coil needs a push before its current grows. A capacitor needs a current before it has a voltage. That tells you which one comes first.",
    proof: () => {
      const ohms = { coil: [0, 1], capacitor: [0, -1], resistor: [1, 0], both: [1, 1] } as const, wanted = part === "capacitor" ? -late / T : late / T;
      return all.find((p) => {
        let best = 0, at = 0;
        for (let i = -360; i < 360; i++) { const a = (i * PI) / 360, v = ohms[p][0] * cos(a) - ohms[p][1] * sin(a); if (v > best) { best = v; at = a; } }
        return abs(-at / (2 * PI) - wanted) < 0.01;
      })!;
    },
  };
}

function outOfStep2(r: Random): Made | null {
  const [a, b, c] = r.pick(TRIPLES), m = c <= 20 ? r.pick([1, 2, 3, 4, 5]) : 1, [R, X, Z] = [a * m, b * m, c * m];
  const coil = r.chance(0.6), k = r.pick([2, 3, 4, 5]), up = r.chance(0.7), f1 = r.pick([50, 60, 100, 120, 200, 300, 400, 1000]), f2 = up ? f1 * k : f1 / k, part = coil ? "coil" : "capacitor";
  // The ohms at the first frequency, so that the triangle comes out even at the second.
  const old = coil === up ? X / k : X * k, swapped = coil === up ? old / k : old * k;
  if (!Number.isInteger(old * 2) || !Number.isInteger(f2) || old > 500) return null;
  const kind = r.int(0, 2), story = r.pick([`${capital(an(part))} has ${num(old)} Ω at ${num(f1)} Hz. It's in a row with a resistor of ${R} Ω`, `A resistor of ${R} Ω and ${an(part)} are in a row. At ${num(f1)} Hz the ${part} alone has ${num(old)} Ω`, `In a row with ${an(R)} Ω resistor, there's ${an(part)} that has ${num(old)} Ω at ${num(f1)} Hz`]);
  const change = coil ? `A coil's ohms go up and down with the frequency. At ${num(f2)} Hz it has ${num(old)} ${up ? "×" : "÷"} ${k} = ${X} Ω.` : `A capacitor's ohms go the opposite way from the frequency. At ${num(f2)} Hz it has ${num(old)} ${up ? "÷" : "×"} ${k} = ${X} Ω.`;
  const proof = () => { const now = coil ? (old / quickest(f1)) * quickest(f2) : (old * quickest(f1)) / quickest(f2); return coil ? rowOfThree(R, now, 0) : rowOfThree(R, 0, now); };
  if (kind <= 1) return asked(r, "Ω", `First find the ohms of the ${part} at ${num(f2)} Hz. Then remember that the two are a quarter cycle apart.`, {
    question: `${story}. How many ohms does the pair have at ${num(f2)} Hz?`,
    right: { value: Z, why: `At ${num(f2)} Hz the ${part} has ${X} Ω. At a right angle to ${R}, that makes √(${R}² + ${X}²) = ${Z} Ω.` },
    wrong: [
      { value: hypot(R, old), why: `You kept the ${num(old)} Ω, but those are for ${num(f1)} Hz.`, mistake: "fixed-ohms", work: [`√(${R}² + ${num(old)}²) = ${num(hypot(R, old))} Ω`] },
      { value: R + X, why: `The ${X} Ω at the new frequency are right. But then you added like ordinary numbers, and the two are out of step.`, mistake: "added-ohms", work: [`${R} + ${X} = ${R + X} Ω`] },
      { value: hypot(R, swapped), why: coil ? "You made the coil's ohms go the opposite way from the frequency. That's what a capacitor does." : "You made the capacitor's ohms go along with the frequency. That's what a coil does.", mistake: "coil-cap-swapped", work: [`${num(old)} ${coil === up ? "÷" : "×"} ${k} = ${num(swapped)}`, `√(${R}² + ${num(swapped)}²) = ${num(hypot(R, swapped))} Ω`] },
      { value: X, why: `That's the ${part} alone at the new frequency. The resistor is in the row too.`, mistake: "stopped-early", work: [`${num(old)} ${coil === up ? "×" : "÷"} ${k} = ${X} Ω`] },
    ],
    solution: [up ? `${num(f2)} Hz is ${timesAs(k)} as fast as ${num(f1)} Hz.` : `${num(f2)} Hz is ${num(f1)} ÷ ${k}, so everything changes ${k} times more slowly.`, change, `The resistor doesn't care about the frequency, so it keeps its ${R} Ω.`, `Draw ${R} across and ${X} ${coil ? "up" : "down"}. The slanted line is √(${num(R * R)} + ${num(X * X)}) = ${Z} Ω.`],
    sense: `It's between ${max(R, X)} and ${R + X}, as it has to be for two arrows at a right angle.`,
    proof,
  });
  const I = r.pick([0.5, 2, 3, 0.2]), V = I * Z;
  return asked(r, "A", `The current is the volts divided by the ohms of the pair. So first find those ohms at ${num(f2)} Hz.`, {
    question: `${story}. Now you drive the pair with a voltage that swings at ${num(f2)} Hz with a peak of ${num(V)} V. How large is the peak current?`,
    right: { value: I, why: `At ${num(f2)} Hz the pair has √(${R}² + ${X}²) = ${Z} Ω, and ${num(V)} ÷ ${Z} = ${num(I)} A.` },
    wrong: [
      { value: V / hypot(R, old), why: `You used the ${num(old)} Ω from ${num(f1)} Hz. But this voltage swings at ${num(f2)} Hz.`, mistake: "fixed-ohms", work: [`√(${R}² + ${num(old)}²) = ${num(hypot(R, old))} Ω`, `${num(V)} ÷ ${under(hypot(R, old))} = ${num(V / hypot(R, old))} A`] },
      { value: V / (R + X), why: "You added the two like ordinary numbers, but they're a quarter cycle apart.", mistake: "added-ohms", work: [`${R} + ${X} = ${R + X} Ω`, `${num(V)} ÷ ${R + X} = ${num(V / (R + X))} A`] },
      { value: V / R, why: `You gave the resistor all ${num(V)} V. But some of that is across the ${part}.`, mistake: "wrong-volts", work: [`${num(V)} ÷ ${R} = ${num(V / R)} A`] },
      { value: Z, why: "That's how many ohms the pair has. Now find the current.", mistake: "stopped-early", work: [`√(${R}² + ${X}²) = ${Z} Ω`] },
    ],
    solution: [change, `At a right angle to the resistor's ${R} Ω, that makes √(${num(R * R)} + ${num(X * X)}) = ${Z} Ω.`, `So each ampere needs ${Z} V, and ${num(V)} V can drive ${num(V)} ÷ ${Z} = ${num(I)} A.`],
    sense: `The resistor then has ${num(I * R)} V and the ${part} ${num(I * X)} V, and √(${num(I * R)}² + ${num(I * X)}²) gives ${num(V)} again.`,
    proof: () => V / proof(),
  });
}

function outOfStep3(r: Random): Made | null {
  const kind = r.int(0, 4);
  if (kind <= 1) {
    const [a, b, c] = r.pick(TRIPLES), m = c <= 20 ? r.pick([1, 2, 3, 5]) : 1, [R, X, Z] = [a * m, b * m, c * m], k = r.pick([2, 3]), f1 = r.pick([50, 60, 100, 200, 400, 500]);
    // At k times the frequency the coil has X more than the capacitor.
    const now = r.pick([5, 6, 8, 10, 12, 15, 20, 30]), C = now * k, L = (X + now) / k;
    if (!Number.isInteger(L) || C > 200) return null;
    return asked(r, "Ω", "Each of the three parts reacts to a new frequency in its own way. Work them out one at a time, and only then combine them.", {
      question: `A resistor of ${R} Ω, a coil and a capacitor are in a row. At ${f1} Hz the coil has ${L} Ω and the capacitor ${C} Ω. How many ohms do the three have together at ${num(f1 * k)} Hz?`,
      right: { value: Z, why: `At ${num(f1 * k)} Hz the coil has ${L * k} Ω and the capacitor ${now} Ω. That leaves ${X} Ω pointing up, and √(${R}² + ${X}²) = ${Z} Ω.` },
      wrong: [
        { value: hypot(R, abs(L * k - C)), why: `You converted the coil but left the capacitor at ${C} Ω. At the higher frequency it has fewer ohms.`, mistake: "fixed-ohms", work: [`${L * k} against ${C}: ${abs(L * k - C)} Ω are left`, `√(${R}² + ${abs(L * k - C)}²) = ${num(hypot(R, L * k - C))} Ω`] },
        { value: hypot(R, L * k + now), why: "You added the coil and the capacitor. They point in opposite directions, so you have to subtract.", mistake: "lost-sign", work: [`${L * k} + ${now} = ${L * k + now} Ω`, `√(${R}² + ${L * k + now}²) = ${num(hypot(R, L * k + now))} Ω`] },
        { value: R + X, why: "The coil and the capacitor are right. But the resistor is at a right angle to them, and you added it like an ordinary number.", mistake: "added-ohms", work: [`${R} + ${X} = ${R + X} Ω`] },
        { value: hypot(R, L - C), why: `Those are the ohms at ${f1} Hz. At ${num(f1 * k)} Hz, both the coil and the capacitor have changed.`, mistake: "fixed-ohms", work: [`√(${R}² + ${abs(L - C)}²) = ${num(hypot(R, L - C))} Ω`] },
      ],
      solution: [`The frequency becomes ${timesAs(k)} as high.`, `The coil's ohms go up with it: ${L} × ${k} = ${L * k} Ω. The capacitor's go down: ${C} ÷ ${k} = ${now} Ω. The resistor keeps its ${R} Ω.`, `With the coil up and the capacitor down, ${L * k} − ${now} = ${X} Ω are left, pointing up.`, `At a right angle to the resistor, that's √(${num(R * R)} + ${num(X * X)}) = ${Z} Ω.`],
      sense: `${L > C ? "The coil was already winning before, and now it wins by more." : L === C ? `At ${f1} Hz the two canceled, and only the ${R} Ω were left.` : `At ${f1} Hz the capacitor was winning. Somewhere in between, there's a frequency where the two cancel.`}`,
      proof: () => rowOfThree(R, (L / quickest(f1)) * quickest(f1 * k), (C * quickest(f1)) / quickest(f1 * k)),
    });
  }
  if (kind === 2) {
    const [a, b, c] = r.pick(TRIPLES), m = c <= 17 ? r.pick([1, 2, 4]) : 1, [R, X, Z] = [a * m, b * m, c * m], I1 = r.pick([0.5, 1, 2, 0.4]), I2 = r.pick([0.5, 1, 2, 0.8]), f = r.pick([50, 60]), thing = r.pick(["pump", "solenoid valve", "large relay", "door opener", "transformer with nothing connected to it"]);
    const V1 = R * I1, V2 = Z * I2, w = 2 * PI * f, H = X / w;
    if (V1 > 24 || V1 < 2 || V2 > 240 || V2 < 12) return null;
    const given = `The coil of a ${thing} is tested twice. On a steady ${num(V1)} V it draws ${num(I1)} A. On an alternating voltage of ${num(V2)} V at ${f} Hz it draws ${num(I2)} A.`;
    const base = [`With a steady current the inductance doesn't matter, only the wire. R = ${num(V1)} ÷ ${under(I1)} = ${R} Ω.`, `With alternating current the whole arrow counts. Its length is ${num(V2)} ÷ ${under(I2)} = ${Z} Ω.`, `The wire is the part across and the inductance is the part up. So the part up is √(${Z}² − ${R}²) = ${X} Ω.`];
    const proofX = () => solve((x) => rowOfThree(V1 / I1, x, 0) * I2 - V2, 0, 1000);
    return asked(r, "henry", "First find the ohms of the inductance alone. Then ω L gives you L.", {
      question: `${given} How large is its inductance?`,
      right: { value: H, why: `The inductance alone has √(${Z}² − ${R}²) = ${X} Ω. That's ω L with ω = ${num(w)}, so L = ${X} ÷ ${under(w)} = ${num(H)} henry.` },
      wrong: [
        { value: Z / w, why: `You gave all ${Z} Ω to the inductance. Part of that belongs to the wire, as the first test shows.`, mistake: "stopped-early", work: [`${Z} ÷ ${under(w)} = ${num(Z / w)}`] },
        { value: X / f, why: `The ${X} Ω are right. But they're ω L, not f L, and ω is 6.283 × ${f}.`, mistake: "omega-f", work: [`${X} ÷ ${f} = ${num(X / f)}`] },
        { value: (Z - R) / w, why: "You subtracted the wire like an ordinary number. But it's at a right angle to the inductance.", mistake: "added-ohms", work: [`${Z} − ${R} = ${Z - R} Ω`, `${Z - R} ÷ ${under(w)} = ${num((Z - R) / w)}`] },
        { value: R / w, why: `The ${R} Ω belong to the wire. That's the part across, and the inductance is the part up.`, mistake: "stopped-early", work: [`${R} ÷ ${under(w)} = ${num(R / w)}`] },
      ],
      solution: [...base, `That's ω L, and ω = 6.283 × ${f} = ${num(w)}. So L = ${X} ÷ ${under(w)} = ${num(H)} henry.`],
      sense: "With two easy measurements on ordinary meters, you know what's inside the coil without unwinding it.",
      proof: () => proofX() / quickest(f),
    });
  }
  if (kind === 3) {
    const q = r.pick([4, 9, 2.25, 16, 0.25, 6.25]), L = r.pick([4, 8, 10, 12, 16, 20, 40]), C = L * q, f = r.pick([50, 100, 200, 300, 400, 1000]), found = f * sqrt(q), place = r.pick(["loudspeaker box", "filter", "tone control", "small test circuit"]);
    return asked(r, "Hz", "At the frequency you want, the two have equal ohms. Call it x times the old frequency and write down both.", {
      question: `A coil and a capacitor are in a row in a ${place}. At ${num(f)} Hz the coil has ${L} Ω and the capacitor ${num(C)} Ω. At how many Hz do the two cancel?`,
      right: { value: found, why: `At x times the frequency, the coil has ${L} x and the capacitor ${num(C)}/x. They're equal when x² = ${num(q)}, so x = ${num(sqrt(q))}.` },
      wrong: [
        { value: f * q, why: "You changed the coil until it matched the capacitor, but left the capacitor alone. Both of them change, so they meet somewhere in between.", mistake: "fixed-ohms", work: [`${num(C)} ÷ ${L} = ${num(q)}`, `${num(f)} × ${num(q)} = ${num(f * q)} Hz`] },
        { value: f / sqrt(q), why: q > 1 ? "You went down in frequency. That lets the capacitor win by even more." : "You went up in frequency. That lets the coil win by even more.", mistake: "coil-cap-swapped", work: [`${num(f)} ÷ ${under(sqrt(q))} = ${num(f / sqrt(q))} Hz`] },
        { value: round(found * TURN), why: "Both frequencies contain the same factor of 2π. If you're only comparing them, it drops out.", mistake: "omega-f", work: [`${num(found)} × 6.283 = ${num(found * TURN)}`] },
      ],
      solution: ["Say the frequency becomes x times as high. Then the coil's ohms get multiplied by x, and the capacitor's get divided by x.", `They cancel when they're equal: ${L} x = ${num(C)}/x.`, `Multiply by x and divide by ${L}: x² = ${num(q)}, so x = ${num(sqrt(q))}.`, `${num(sqrt(q))} × ${num(f)} = ${num(found)} Hz.`],
      sense: `At that frequency, the coil and the capacitor both have ${num(L * sqrt(q))} Ω.`,
      proof: () => solve((g) => (L / quickest(f)) * quickest(g) - (C * quickest(f)) / quickest(g), f / 20, f * 20),
    });
  }
  const [a, b, c] = r.pick(TRIPLES.filter((t) => t[2] <= 20)), m = r.pick([0.5, 1, 0.2, 0.25]), I1 = a * m, I2 = b * m, I = c * m, V = r.pick([12, 24, 60, 120, 230]), coil = r.chance(0.6), part = coil ? "coil" : "capacitor";
  const R = V / I1, X = V / I2;
  if (!Number.isInteger(R * 2) || !Number.isInteger(X * 2)) return null;
  return asked(r, "A", "Side by side, both have the same voltage. So this time it's the two currents that are at a right angle.", {
    question: `A heater of ${num(R)} Ω and an ideal ${part} with ${num(X)} Ω are connected side by side to an alternating supply of ${V} V. All values are effective. What current does the supply deliver?`,
    right: { value: I, why: `The heater takes ${num(I1)} A in step with the voltage, and the ${part} takes ${num(I2)} A a quarter cycle out of step. Together that's √(${num(I1)}² + ${num(I2)}²) = ${num(I)} A.` },
    wrong: [
      { value: I1 + I2, why: "You added the two currents like ordinary numbers. But they don't peak at the same time.", mistake: "added-ohms", work: [`${num(I1)} + ${num(I2)} = ${num(I1 + I2)} A`] },
      { value: V / hypot(R, X), why: "You combined the ohms as if the two were in a row. Side by side, each has the full voltage, and it's the currents that combine.", mistake: "wrong-paths", work: [`√(${num(R)}² + ${num(X)}²) = ${num(hypot(R, X))} Ω`, `${V} ÷ ${under(hypot(R, X))} = ${num(V / hypot(R, X))} A`] },
      { value: I1, why: `That's the heater alone. The supply also has to deliver what runs in and out of the ${part}.`, mistake: "wrong-paths", work: [`${V} ÷ ${under(R)} = ${num(I1)} A`] },
    ],
    solution: [`Side by side, both have the same ${V} V. So find each current separately.`, `Heater: ${V} ÷ ${under(R)} = ${num(I1)} A, in step with the voltage.`, `${capital(part)}: ${V} ÷ ${under(X)} = ${num(I2)} A, a quarter cycle ${coil ? "late" : "early"}.`, `At a right angle: √(${num(I1 * I1)} + ${num(I2 * I2)}) = ${num(I)} A.`],
    sense: `Only the heater uses power. The ${part}'s ${num(I2)} A just runs back and forth, but the wires still have to carry it.`,
    proof: () => peak((t) => (V / R) * cos(t) + (coil ? 1 : -1) * (V / X) * sin(t)),
  });
}

// ---------------------------------------------------------------- 3. Around the loop and at the joint

/** Two resistors side by side, and what they make. */
const PAIRS = [[3, 6, 2], [4, 12, 3], [6, 12, 4], [5, 20, 4], [10, 15, 6], [12, 24, 8], [10, 40, 8], [20, 30, 12], [8, 8, 4], [6, 6, 3], [12, 12, 6], [18, 9, 6], [20, 5, 4], [15, 30, 10], [30, 6, 5]] as const;
const side = (a: number, b: number) => (a * b) / (a + b);

const twoRules: Idea = {
  id: "two-rules", name: "Around the loop and at the joint",
  spot: "Several parts are connected to one or more batteries, and you want the current in one wire or the voltage across one part. Bridges belong here too.",
  teach: [
    "Think of a ski area. A lift takes the skiers up 9 floors, and the slopes bring them back down. Whichever slope you take, by the time you're back at the lift you've come down exactly 9 floors. That's the rule for a loop. The battery is the lift, the resistors are the slopes, and the voltage is the height.",
    "Halfway down, the slope splits. Say three skiers arrive every moment. If two of them go left, one goes right. Nobody vanishes and nobody waits at the fork. That's the rule for a joint, and the skiers are the current.",
    "Let's try it. 9 volts drive a current through 1 Ω, and then on through 6 Ω and 3 Ω side by side. Say 3 A leave the battery. They lose 3 V in the 1 Ω, so 6 V are left. Those 6 V drive 1 A through the 6 Ω and 2 A through the 3 Ω, which makes 3 A together. Everything fits.",
    "What about a bridge? Picture two slopes side by side, with a hut partway down each one and a path between the huts. If the huts are at the same height, nobody slides along the path. For that to happen, both slopes have to lose the same share of their height above the hut.",
  ],
  see: {
    demo: { module: "circuit", params: { voltage: 12, resistance1: 6, resistance2: 12, parallel: 0 }, sliders: ["parallel", "resistance1", "resistance2"] },
    guess: "Two lamps of 6 and 12 Ω are in a row on 12 V. Read off the total current. Next you'll connect them side by side. Will the current be a little more, twice as much, or more than four times as much? Work it out with the two rules, then switch.",
    saw: "It goes from 0.67 A to 3 A. In a row, the same current has to get through 6 + 12 = 18 Ω. Side by side, each lamp gets all 12 V, so 2 A run through the 6 Ω and 1 A through the 12 Ω. At the joint that adds up to 3 A. Together the lamps act like 4 Ω, less than either one alone.",
  },
  plan: [
    "Draw the circuit. Give every loop its own current, with an arrow.",
    "In a part that two loops share, the current is the difference of the two.",
    "Write one line for each loop. What the battery lifts, the resistors bring down again, each by its ohms times its amperes.",
    "Solve the equations. Then put the currents back in and check that every loop and every joint works out.",
  ],
  say: {
    ask: "Two lamps are in a row on a battery. Which one gets the current first, and is there less left for the second?",
    points: ["The same current runs through both, everywhere in the row", "It starts everywhere at practically the same moment", "Electrons are not used up", "What the lamps share is the voltage"],
    model: "Neither one is first in any way that matters. The wire is already full of electrons, and they all start moving at practically the same moment. As many leave the first lamp as go into it, because otherwise they'd pile up inside. So the current is the same in both. What the lamps share is the voltage. Each takes part of it, and together they take everything the battery gives.",
  },
  step: "Two rules for any tangle",
  before: { lesson: "resonance", what: "what a resistor, a coil and a capacitor each respond to" },
  make: (r, level): Made | null => tidy(level === 1 ? twoRules1(r) : level === 2 ? twoRules2(r) : twoRules3(r)),
};

function twoRules1(r: Random): Made | null {
  const kind = r.int(0, 3);
  if (kind === 0) {
    const out1 = r.int(3, 25) / 10, out2 = r.int(3, 25) / 10, more = r.chance(0.5) ? r.int(2, 9) / 10 : 0, total = out1 + out2 + more, sum = Number(total.toFixed(1));
    return asked(r, "A", "As much comes in as goes out.", {
      question: more ? `In the fuse box of a camper, one wire brings ${num(sum)} A from the battery to a joint. From there, ${num(out1)} A go to the fridge and ${num(more)} A to the radio. The rest goes to the lamps. How much is that?` : `One wire brings ${num(sum)} A to a joint, and two wires lead away from it. A meter in one of them shows ${num(out1)} A. How much does the other one carry?`,
      right: { value: out2, why: `What comes in has to go out: ${num(sum)} − ${num(out1)}${more ? ` − ${num(more)}` : ""} = ${num(out2)} A.` },
      wrong: [
        { value: sum + out1 + more, why: "You added what flows away to what comes in. But at the joint those arrows point opposite ways.", mistake: "lost-sign", work: [`${num(sum)} + ${num(out1)}${more ? ` + ${num(more)}` : ""} = ${num(sum + out1 + more)} A`] },
        { value: sum, why: "You let the whole current go on. But part of it has already turned off at the joint.", mistake: "wrong-paths" },
        { value: sum / (more ? 3 : 2), why: "You split the current evenly. It only splits evenly if all the paths are equally easy, and the numbers here show that they aren't.", mistake: "wrong-paths", work: [`${num(sum)} ÷ ${more ? 3 : 2} = ${num(sum / (more ? 3 : 2))} A`] },
      ],
      solution: ["Charge can't pile up in a joint, so as much goes out as comes in.", `${num(sum)} A come in.${more ? ` The fridge and the radio take ${num(out1)} and ${num(more)} A of that.` : ` The first wire takes ${num(out1)} A of that.`}`, `${num(sum)} − ${num(out1)}${more ? ` − ${num(more)}` : ""} = ${num(out2)} A.`],
      sense: "If you add up everything that leaves, you should get back what came in.",
      proof: () => solve((x) => out1 + more + x - sum, 0, 20),
    });
  }
  if (kind === 1) {
    const [a, b] = r.pick([["a lamp", "a heating wire"], ["a motor", "a lamp"], ["a buzzer", "a resistor"], ["a string of tiny lights", "a resistor"], ["a small heater", "a fan"]] as const), I = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1.2, 1.5, 2]), share = r.pick([0.5, 0.25, 0.4]);
    return {
      question: `${capital(a)} and ${b} are in a row on a battery. A meter in the wire before ${a.replace(/^an? /, "the ")} shows ${num(I)} A. What does a second meter show in the wire between the two?`,
      right: { text: `${num(I)} A as well`, value: I, why: "In a row there's only one path. What goes in has to come out, or charge would pile up." },
      wrong: [
        { text: `Less, maybe ${num(I * share)} A, since ${a.replace(/^an? /, "the ")} has used some up`, value: "less", why: `${capital(a.replace(/^an? /, "the "))} uses up voltage, not current. If electrons stayed inside, more and more charge would build up there.`, mistake: "used-up-current" },
        { text: `Nothing, since ${a.replace(/^an? /, "the ")} needs all of it`, value: "nothing", why: `Then ${b.replace(/^an? /, "the ")} would never run, and electrons would pile up endlessly in ${a.replace(/^an? /, "the ")}.`, mistake: "used-up-current" },
      ],
      solution: ["Look at the wire between the two. There's no joint, so there's only one path.", `At every moment, as many electrons leave ${a.replace(/^an? /, "the ")} as enter it. Otherwise charge would build up inside, and its push would stop the current almost at once.`, `So the second meter shows ${num(I)} A too.`],
      sense: "You could put the meter anywhere in the row, even after both parts, and it would show the same.",
      proof: () => { let inside = 0, out = 0; for (let i = 0; i < 4000; i++) { out = inside * 5; inside += (I - out) * 0.01; } return Number(out.toFixed(6)); },
    };
  }
  const [A, B, both] = r.pick(PAIRS), V = both * r.pick([1, 2, 3, 4]);
  const total = V / both;
  if (V > 60) return null;
  return asked(r, "A", "Both are connected between the same two points. So each gets the full voltage, and the currents add.", {
    question: `A lamp of ${A} Ω and a heating wire of ${B} Ω are connected side by side to ${an(V)} V battery. How much current does the battery deliver?`,
    right: { value: total, why: `The lamp takes ${V} ÷ ${A} = ${num(V / A)} A and the wire ${V} ÷ ${B} = ${num(V / B)} A, together ${num(total)} A.`},
    wrong: [
      { value: V / (A + B), why: "You put the two in a row. But side by side, each one is a path of its own.", mistake: "wrong-paths", work: [`${V} ÷ ${A + B} = ${num(V / (A + B))} A`] },
      { value: V / min(A, B), why: "That's the current through the easier path alone. The other one takes some too.", mistake: "wrong-paths", work: [`${V} ÷ ${min(A, B)} = ${num(V / min(A, B))} A`] },
      { value: V / (2 * A) + V / (2 * B), why: `You gave each of them half of the ${V} V. Side by side, both get all of it, because both are connected between the same two points.`, mistake: "wrong-volts", work: [`${num(V / 2)} ÷ ${A} + ${num(V / 2)} ÷ ${B} = ${num(total / 2)} A`] },
    ],
    solution: [`Side by side, both have the full ${V} V.`, `Lamp: ${V} ÷ ${A} = ${num(V / A)} A. Wire: ${V} ÷ ${B} = ${num(V / B)} A.`, `At the joint the two come together, which makes ${num(total)} A.`],
    sense: `Together they act like a single resistor of ${both} Ω, which is less than either.`,
    proof: () => { const I = [A, B].reduce((sum, R) => sum + solve((i) => i * R - (V), 0, 1000), 0); return I; },
  });
}

function twoRules2(r: Random): Made | null {
  const kind = r.int(0, 5);
  if (kind <= 2) {
    const [x, y, both] = r.pick(PAIRS), [M, R] = r.chance(0.5) ? [x, y] : [y, x], A = r.pick([1, 2, 3, 4, 5, 6, 8]), I = r.pick([0.5, 1, 1.5, 2, 3, 4, 5, 6]), V = I * (A + both), J = (I * M) / (M + R), mid = I - J;
    if (M === R || V > 60 || !Number.isInteger(V * 2) || !Number.isInteger(mid * 20)) return null;
    const want = r.pick(["mid", "mid", "J", "I"] as const), right = { mid, J, I }[want], car = r.chance(0.5);
    const question = car
      ? `${capital(an(V))} V battery feeds two things side by side through a long cable of ${A} Ω: a lamp of ${M} Ω and a heater of ${R} Ω. ${{ mid: "What current goes through the lamp?", J: "What current goes through the heater?", I: "What current runs in the cable?" }[want]}`
      : `A network has two windows. The left one has ${an(V)} V battery and ${A} Ω. The bar in the middle has ${M} Ω, and the right window has ${R} Ω of its own. ${{ mid: "How many amperes flow through the middle bar?", J: "How many amperes circulate around the right window?", I: "How many amperes does the battery give?" }[want]}`;
    const wrong: Made["wrong"] = [
      ...(want === "I" ? [] : [{ value: I, why: `${num(I)} A is what the battery gives. After the ${A} Ω, this current has two paths to take.`, mistake: "wrong-paths", work: [`${num(V)} ÷ (${A} + ${both}) = ${num(I)} A`] }]),
      ...(want === "mid" ? [{ value: J, why: `That's the current through the ${R} Ω. The question is about the ${M} Ω.`, mistake: "stopped-early", work: [`${num(I)} × ${M} ÷ ${M + R} = ${num(J)} A`] }] : [{ value: mid, why: `That's the current through the ${M} Ω${want === "J" ? `. The question is about the ${R} Ω` : ". The other path takes some too"}.`, mistake: want === "J" ? "stopped-early" : "wrong-paths", work: [`${num(I)} × ${R} ÷ ${M + R} = ${num(mid)} A`] }]),
      { value: V / (want === "J" ? A + R : A + M), why: `You left out the ${want === "J" ? M : R} Ω. It draws current too, and that changes the voltage everywhere after the ${A} Ω.`, mistake: "wrong-paths", work: [`${num(V)} ÷ ${want === "J" ? A + R : A + M} = ${num(V / (want === "J" ? A + R : A + M))} A`] },
      { value: V / { mid: M, J: R, I: A }[want], why: `You put all ${num(V)} V on the ${{ mid: M, J: R, I: A }[want]} Ω alone. ${want === "I" ? "But there are more ohms after it, and they need volts too." : `But some of that is lost in the ${A} Ω in front.`}`, mistake: "wrong-volts", work: [`${num(V)} ÷ ${{ mid: M, J: R, I: A }[want]} = ${num(V / { mid: M, J: R, I: A }[want])} A`] },
      { value: V / (A + M + R), why: "You put all three in one row. But two of them are side by side.", mistake: "wrong-paths", work: [`${num(V)} ÷ ${A + M + R} = ${num(V / (A + M + R))} A`] },
    ];
    return asked(r, "A", car ? "First find what the two make side by side. Then get the battery's current, and see how it splits." : `Left: ${num(V)} = ${A} I + ${M} (I − J). Right: 0 = ${R} J − ${M} (I − J).`, {
      question, right: { value: right, why: `The battery gives ${num(I)} A. Of that, ${num(mid)} A go through the ${M} Ω and ${num(J)} A through the ${R} Ω.` }, wrong,
      solution: [
        `Let I circulate through ${car ? "the battery, the cable and the lamp, and J through the lamp and the heater" : "the left window and J through the right one"}. Then the ${M} Ω carry I − J.`,
        `Second loop: 0 = ${R} J − ${M} (I − J). So ${M + R} J = ${M} I, and J = ${num(M / (M + R))} I.`,
        `First loop: ${num(V)} = ${A} I + ${M} (I − J). Put in J and you get ${num(V)} = ${A + both} I, so I = ${num(I)} A.`,
        `Then J = ${num(J)} A, and the ${M} Ω carry ${num(I)} − ${num(J)} = ${num(mid)} A.`,
      ],
      sense: `Check: ${num(mid)} A × ${M} Ω and ${num(J)} A × ${R} Ω both give ${num(mid * M)} V, as they should side by side. And ${num(mid * M)} V + ${num(I)} A × ${A} Ω = ${num(V)} V.`,
      // No currents around windows here: find the voltage behind the first resistor at which nothing piles up.
      proof: () => { const u = solve((v) => v / M + v / R - (V - v) / A, 0, V); return { mid: u / M, J: u / R, I: (V - u) / A }[want]; },
    });
  }
  if (kind === 3) {
    const a = r.pick([40, 50, 60, 80, 100, 120, 200]), q = r.pick([0.5, 0.6, 1.5, 2, 2.5, 3, 0.25, 4]), b = a * q, c = r.pick([30, 50, 60, 90, 150, 240, 300]), x = c * q;
    if (a === c || !Number.isInteger(b) || b + c - a <= 0) return null;
    const story = r.pick(["A bridge", "A kitchen scale contains a bridge. It", "An oven thermometer uses a bridge. It"]);
    return asked(r, "Ω", `${a}/${b} = ${c}/x.`, {
      question: `${story} has ${a} Ω above ${b} Ω on the left. On the right there is ${c} Ω above an unknown resistor. The meter between the two corners shows nothing. How large is the unknown one?`,
      right: { value: x, why: `Both sides split the voltage in the same ratio. On the left the lower one is ${num(q)} times the upper one, so on the right it's ${num(q)} × ${c} = ${num(x)} Ω.` },
      wrong: [
        { value: b + c - a, why: "You kept the difference the same on both sides. But the voltage splits by the ratio of the two, not by their difference.", mistake: "adds-not-multiplies", work: [`${b} − ${a} = ${num(b - a)}`, `${c} ${b < a ? "−" : "+"} ${num(abs(b - a))} = ${num(b + c - a)} Ω`] },
        { value: c / q, why: "The ratio went in upside down. On both sides, it has to be the upper one over the lower one.", mistake: "upside-down", work: [`${c} × ${a} ÷ ${b} = ${num(c / q)} Ω`] },
        { value: b, why: `You used the same ${b} Ω as on the left. But the one above it isn't the same.`, mistake: "adds-not-multiplies" },
      ],
      solution: ["If no current goes through the meter, both corners are at the same voltage.", `So on both sides, the same share of the voltage is dropped above the corner. That means the ratio of lower to upper has to be the same.`, `On the left it's ${b} ÷ ${a} = ${num(q)}.`, `So on the right the lower one is ${num(q)} × ${c} = ${num(x)} Ω.`],
      sense: `With 10 V across the bridge, both corners are at ${num((10 * q) / (1 + q))} V, measured from the bottom.`,
      proof: () => solve((v) => v / (c + v) - b / (a + b), 0.01, 1e5),
    });
  }
  const V1 = r.pick([13.8, 14.4, 14.2, 5, 9, 28.8]), V2 = V1 > 20 ? r.pick([24.8, 25.2]) : V1 > 13 ? r.pick([11.8, 12, 12.4]) : V1 === 5 ? r.pick([3.6, 3.8]) : r.pick([7.2, 8.4]), R = V1 > 13 ? r.pick([0.1, 0.2, 0.25, 0.4]) : r.pick([0.5, 1.5, 2]), I = (V1 - V2) / R;
  return asked(r, "A", "The charger and the battery push against each other. What's left to drive the current?", {
    question: `A charger of ${num(V1)} V is connected to a battery of ${num(V2)} V, plus to plus and minus to minus. The loop has ${num(R)} Ω of resistance in all. What current flows into the battery?`,
    right: { value: I, why: `The two work against each other. That leaves ${num(V1)} − ${num(V2)} = ${num(V1 - V2)} V, and ${num(V1 - V2)} ÷ ${under(R)} = ${num(I)} A.` },
    wrong: [
      { value: (V1 + V2) / R, why: "You added the two voltages. But connected plus to plus, they push in opposite directions around the loop.", mistake: "lost-sign", work: [`${num(V1)} + ${num(V2)} = ${num(V1 + V2)} V`, `${num(V1 + V2)} ÷ ${under(R)} = ${num((V1 + V2) / R)} A`] },
      { value: V1 / R, why: "You counted only the charger. The battery pushes back with its own voltage.", mistake: "wrong-volts", work: [`${num(V1)} ÷ ${under(R)} = ${num(V1 / R)} A`] },
      { value: V1 - V2, why: "Those are the volts that are left over. Now divide them by the ohms.", mistake: "stopped-early", work: [`${num(V1)} − ${num(V2)} = ${num(V1 - V2)}`] },
    ],
    solution: ["Go around the loop once, in the direction of the current.", `The charger takes you up ${num(V1)} V. The battery brings you down ${num(V2)} V, because you enter it at the plus. The resistance brings you down ${num(R)} times the current.`, `So ${num(V1)} − ${num(V2)} − ${num(R)} I = 0.`, `I = ${num(V1 - V2)} ÷ ${under(R)} = ${num(I)} A.`],
    sense: "As the battery fills up, its voltage climbs. That leaves less to drive the current, so it gets smaller by itself.",
    proof: () => { let i = 0; for (let n = 0; n < 4000; n++) i += (V1 - V2 - R * i) * (0.01 / R); return i; },
  });
}

function twoRules3(r: Random): Made | null {
  const kind = r.int(0, 2);
  if (kind <= 1) {
    const car = r.chance(0.45);
    const I1 = car ? r.pick([100, 120, 140, 150, 160, 180, 200]) : r.pick([0.5, 1, 1.5, 2, 3, 4]), I2 = car ? r.pick([20, 30, 40, 50, 60]) : r.pick([0.5, 1, 1.5, 2, 3]), R = car ? r.pick([0.04, 0.05, 0.06]) : r.pick([2, 3, 4, 5, 6]);
    const r1 = car ? r.pick([0.01, 0.015, 0.02]) : r.pick([1, 2, 3, 4]), r2 = car ? r.pick([0.02, 0.03, 0.04, 0.05]) : r.pick([1, 2, 3, 4]), U = (I1 + I2) * R, E1 = U + I1 * r1, E2 = U + I2 * r2;
    if (abs(E1 - E2) < 0.05 * E1 || (car ? E1 < 12.2 || E1 > 13.2 || E2 < 10.2 || E2 > 12.1 || abs(E1 * 10 - Math.round(E1 * 10)) > 1e-9 || abs(E2 * 10 - Math.round(E2 * 10)) > 1e-9 : E1 > 40 || E2 > 40)) return null;
    const all = r.chance(0.55), right = all ? I1 + I2 : I1;
    return asked(r, "A", "Give each battery its own current, I and J. The part in the middle carries both.", {
      question: car
        ? `A car won't start. Its tired battery has ${num(E2)} V and ${num(r2)} Ω inside. You connect a second battery with ${num(E1)} V and ${num(r1)} Ω to it with thick cables, plus to plus and minus to minus. The starter has ${num(R)} Ω. ${all ? "What current goes through the starter?" : "What current does the second battery give?"}`
        : `Two batteries, connected side by side and plus to plus, feed one resistor of ${R} Ω. The first has ${num(E1)} V in a row with ${r1} Ω, and the second ${num(E2)} V in a row with ${r2} Ω. ${all ? `What current goes through the ${R} Ω?` : `What current does the ${num(E1)} V battery give?`}`,
      right: { value: right, why: `The two loops give ${num(I1)} A from one battery and ${num(I2)} A from the other. ${all ? `Together that's ${num(I1 + I2)} A.` : `Both go through the ${car ? "starter" : "resistor"}, which then has ${num(U)} V.`}` },
      wrong: [
        { value: E1 / (r1 + R), why: "You left out the other battery. It sends current through the same resistor, and that changes the voltage there.", mistake: "wrong-paths", work: [`${num(E1)} ÷ (${num(r1)} + ${num(R)}) = ${num(E1 / (r1 + R))} A`] },
        { value: all ? I1 : I1 + I2, why: all ? `That's the current from the ${num(E1)} V battery alone. The other one gives some too.` : `That's what goes through the ${car ? "starter" : "resistor"}, and it comes from both batteries.`, mistake: all ? "wrong-paths" : "stopped-early" },
        { value: (E1 + E2) / (r1 + r2 + R), why: "You put the two batteries in a row and added their voltages. They're side by side, plus to plus.", mistake: "wrong-paths", work: [`${num(E1 + E2)} ÷ ${under(r1 + r2 + R)} = ${num((E1 + E2) / (r1 + r2 + R))} A`] },
        { value: E1 / R, why: `You put all ${num(E1)} V on the ${num(R)} Ω. But some of it is lost inside the battery.`, mistake: "wrong-volts", work: [`${num(E1)} ÷ ${under(R)} = ${num(E1 / R)} A`] },
      ],
      solution: [
        `Let I come from the ${num(E1)} V battery and J from the other one. The ${num(R)} Ω carry both, I + J.`,
        `First loop: ${num(E1)} = ${num(r1)} I + ${num(R)} (I + J), so ${num(E1)} = ${num(r1 + R)} I + ${num(R)} J.`,
        `Second loop: ${num(E2)} = ${num(R)} I + ${num(r2 + R)} J.`,
        `To get rid of J, multiply the first equation by ${num(r2 + R)} and the second by ${num(R)}, and subtract: ${num(E1 * (r2 + R) - E2 * R)} = ${num((r1 + R) * (r2 + R) - R * R)} I. So I = ${num(I1)} A.`,
        `Put that into the second equation: ${num(r2 + R)} J = ${num(E2)} − ${num(R)} × ${num(I1)} = ${num(E2 - R * I1)}, so J = ${num(I2)} A.`,
        ...(all ? [`The ${num(R)} Ω carry ${num(I1)} + ${num(I2)} = ${num(I1 + I2)} A.`] : []),
      ],
      sense: `The ${car ? "starter" : "resistor"} gets ${num(U)} V. That's less than either battery has with nothing connected, so both of them really do push current out.`,
      proof: () => { const u = solve((v) => v / R - (E1 - v) / r1 - (E2 - v) / r2, 0, max(E1, E2)); return all ? u / R : (E1 - u) / r1; },
    });
  }
  const cap = r.chance(0.6), R1 = r.pick([100, 200, 300, 400, 500]), R2 = r.pick([150, 250, 600, 800, 1000]), known = r.pick([10, 20, 30, 40, 50, 60, 80]), x = cap ? (known * R1) / R2 : (known * R2) / R1, other = cap ? (known * R2) / R1 : (known * R1) / R2;
  if (R1 === R2 || !Number.isInteger(x * 10)) return null;
  const unit = cap ? "millionths of a farad" : "thousandths of a henry", part = cap ? "capacitor" : "coil";
  return asked(r, unit, `The bridge compares impedances. Write down Z for the ${part}. Does a larger ${part} have a larger Z or a smaller one?`, {
    question: `A bridge runs on an alternating voltage. On the left there is ${R1} Ω above a ${part} of ${known} ${unit}. On the right there is ${num(R2)} Ω above an unknown ${part}. The meter shows nothing. How large is the unknown ${part}?`,
    right: { value: x, why: cap ? `The upper resistors are ${R1} and ${num(R2)} Ω, so the capacitor on the right needs ${num(R2 / R1)} times the ohms of the one on the left. A smaller capacitor has more ohms, so it's ${known} ÷ ${under(R2 / R1)} = ${num(x)}.` : `The coil on the right needs ${num(R2 / R1)} times the ohms of the one on the left, and ω L grows with L. So it's ${known} × ${num(R2 / R1)} = ${num(x)}.` },
    wrong: [
      { value: other, why: cap ? "You scaled the capacitor like a resistor. But its ohms are 1/(ω C), so it has to be smaller to have more ohms." : "You scaled the coil the wrong way. Its ohms are ω L, so it has to be larger to have more ohms.", mistake: "coil-cap-swapped", work: [cap ? `${known} × ${num(R2)} ÷ ${R1} = ${num(other)}` : `${known} × ${R1} ÷ ${under(R2)} = ${num(other)}`] },
      { value: known, why: `You used the size of the ${part} on the left. But the resistor above this one is different.`, mistake: "adds-not-multiplies" },
      { value: known + (R2 - R1), why: "You kept the difference the same. But a bridge compares ratios.", mistake: "adds-not-multiplies", work: [`${known} + ${num(R2)} − ${R1} = ${num(known + R2 - R1)}`] },
    ].filter((w) => w.value > 0),
    solution: ["The rule Z₁/Z₂ = Z₃/Z₄ works for all boxes, not only for resistors.", cap ? `A capacitor has Z = 1/(i ω C), so the rule says ${R1} × C₁ = ${num(R2)} × C₂. The i and the ω are on both sides and drop out.` : `A coil has Z = i ω L, so the rule says ${R1}/L₁ = ${num(R2)}/L₂. The i and the ω are on both sides and drop out.`, cap ? `C₂ = ${known} × ${R1} ÷ ${under(R2)} = ${num(x)} ${unit}.` : `L₂ = ${known} × ${num(R2)} ÷ ${R1} = ${num(x)} ${unit}.`],
    sense: "The frequency has dropped out, so you don't need to know it or keep it steady.",
    proof: () => {
      // The two corners must swing alike. Compare the voltage across each lower part, for the same swing on top.
      const w = 2000, ohms = (s: number) => (cap ? 1 / (w * s * 1e-6) : w * s * 1e-3), share = (R: number, s: number) => ohms(s) / hypot(R, ohms(s));
      return solve((s) => share(R2, s) - share(R1, known), 0.01, 5000);
    },
  });
}

// ---------------------------------------------------------------- 4. Everything inside as one generator and one resistor

const oneGenerator: Idea = {
  id: "one-generator", name: "The whole box as one generator",
  spot: "A battery or some other source sags when you draw current from it. Or you want to replace a tangle with two wires sticking out by something simple.",
  teach: [
    "Someone is in the shower, someone else turns on the kitchen faucet, and the shower gets weaker. The water company still pushes as hard as before, but the pipes in the house use up some of the pressure, and the more water flows, the more they use up. You don't need to know anything about the pipes in the wall. Two measurements tell you everything: the pressure with all the faucets closed, and how far it drops when a certain amount is running.",
    "A battery works the same way. With nothing connected it shows 6 V. Draw 3 A, and only 4.5 V are left outside, so 3 A cost 1.5 V, or half a volt for each ampere. Now you can predict every other case. 1 A leaves 5.5 V, and 12 A leave nothing, so 12 A is the most it can ever give.",
    "Why does this work for every tangle of batteries and resistors? Because everything inside only gets added, and multiplied by fixed numbers. So the voltage outside has to go down in a straight line, and two points are enough to fix a straight line.",
    "You can draw the box as a generator in a row with one resistor. Or you can draw a generator that always pushes out those 12 A, with half an ohm beside it as a way back for whatever you don't take. From outside, no meter can tell the two apart.",
  ],
  see: {
    demo: { module: "circuit", params: { voltage: 12, resistance1: 2, resistance2: 10, parallel: 0 }, sliders: ["resistance2", "resistance1"] },
    guess: "Let bulb 1 be the inside of an old 12 V battery, with 2 Ω, and bulb 2 the lamp you connect to it. Right now 1 A flows, so the lamp gets 1 × 10 = 10 V. How many volts will a 4 Ω lamp get: 10, 8 or 4? Guess, set bulb 2 to 4 Ω, and multiply the current by the 4 Ω.",
    saw: "Now 2 A flow, and the lamp gets 2 × 4 = 8 V. Set bulb 2 to 1 Ω, and 4 A flow but only 4 V are left. So it's 10 V at 1 A, 8 V at 2 A and 4 V at 4 A. Each ampere costs 2 V, and that's exactly the 2 Ω inside.",
  },
  plan: [
    "Find E: the voltage with nothing connected.",
    "Find Z: the volts that are lost, divided by the amperes that cause the loss. If you have two cases, use the differences.",
    "Then one line covers every case: V = E − I Z.",
    "If a resistor R is connected, everything is in one row: I = E ÷ (Z + R).",
  ],
  say: {
    ask: "A tester says this old battery still has 1.5 volts. So why won't the toy run on it?",
    points: ["The tester draws almost no current", "Without current nothing is lost inside, so you see the full voltage", "An old battery has a large inner resistance", "The motor draws a real current, and then most of the voltage is lost inside"],
    model: "The tester draws almost no current, so nothing is lost inside the battery and I see its full 1.5 volts. But the resistance inside has gone up with age. The toy's motor needs a real current, and that current has to get through the inside of the battery too, which uses up most of the volts. Only a little is left for the motor. I should test the battery while it's working.",
  },
  step: "With generators inside",
  before: { lesson: "linear-systems", what: "why effects add up when everything is proportional" },
  make: (r, level): Made | null => tidy(level === 1 ? oneGenerator1(r) : level === 2 ? oneGenerator2(r) : oneGenerator3(r)),
};

/** Sources: what they are, open voltage, inner ohms, and currents that they are used with. */
const SOURCES = [
  ["a flashlight battery", 1.5, [0.2, 0.3, 0.4, 0.5], [0.5, 1, 1.5]], ["a car battery", 12.6, [0.01, 0.02, 0.03], [100, 120, 150]], ["a small 9 volt battery", 9, [1.5, 2, 3, 4], [0.1, 0.2, 0.5]],
  ["a phone battery", 3.8, [0.1, 0.15, 0.2], [1, 2, 3]], ["a solar lamp's battery", 3.2, [0.2, 0.4, 0.5], [0.5, 1, 2]], ["the battery of an electric bicycle", 40, [0.1, 0.15, 0.2], [10, 15, 20]], ["the generator of a small wind turbine", 26, [0.2, 0.4, 0.5], [5, 10, 15]],
] as const;

function oneGenerator1(r: Random): Made | null {
  const [thing, E, inner, currents] = r.pick(SOURCES), z = r.pick(inner), I = r.pick(currents), lost = I * z, V = E - lost;
  if (lost < 0.05 * E || V < 0.45 * E) return null;
  if (r.chance(0.55)) return asked(r, "Ω", "How many volts are lost inside, and at what current?", {
    question: `With nothing connected, ${thing} shows ${num(E)} V. When it gives ${num(I)} A, only ${num(V, 4)} V are left at its two ends. What is its inner resistance?`,
    right: { value: z, why: `${num(E)} − ${num(V, 4)} = ${num(lost)} V are lost inside at ${num(I)} A, and ${num(lost)} ÷ ${under(I)} = ${num(z)} Ω.` },
    wrong: [
      { value: V / I, why: `You used the ${num(V, 4)} V that's left outside. That tells you about what's connected outside. The inside shows up in the ${num(lost)} V that's missing.`, mistake: "wrong-volts", work: [`${num(V, 4)} ÷ ${under(I)} = ${num(V / I)} Ω`] },
      { value: E / I, why: "That's the resistance of everything together, the inside and what's connected outside.", mistake: "wrong-volts", work: [`${num(E)} ÷ ${under(I)} = ${num(E / I)} Ω`] },
      { value: I / lost, why: "The fraction is upside down. Ohms are volts per ampere.", mistake: "upside-down", work: [`${num(I)} ÷ ${under(lost)} = ${num(I / lost)}`] },
      { value: lost, why: "Those are the volts that are lost. Now divide them by the amperes that cause the loss.", mistake: "stopped-early", work: [`${num(E)} − ${num(V, 4)} = ${num(lost)}`] },
    ],
    solution: ["Picture an ideal generator inside, in a row with a small resistor.", `With no current nothing is lost, so the ideal generator has ${num(E)} V.`, `At ${num(I)} A the inner resistor uses up ${num(E)} − ${num(V, 4)} = ${num(lost)} V.`, `Its resistance is ${num(lost)} ÷ ${under(I)} = ${num(z)} Ω.`],
    sense: z <= 0.05 ? "That's very little, and it has to be, or the battery could never give so much current." : thing.includes("battery") ? "A new one has little resistance inside. As it gets old, this number goes up." : "That's the wire in its coils. With thicker wire it would be less.",
    proof: () => solve((x) => E / (x + V / I) - I, 1e-4, 1000),
  });
  return asked(r, "V", "The inner resistance uses up some volts. How many at this current?", {
    question: `${capital(thing)} has ${num(E)} V with nothing connected and ${num(z)} Ω inside. Now it gives ${num(I)} A. What voltage is left at its two ends?`,
    right: { value: V, why: `The inside uses up ${num(I)} × ${num(z)} = ${num(lost)} V. So ${num(E)} − ${num(lost)} = ${num(V, 4)} V are left.` },
    wrong: [
      { value: E, why: `You only get ${num(E)} V while no current flows. Now part of it is lost inside.`, mistake: "wrong-volts" },
      { value: lost, why: "That's what is lost inside. The question asks for what's left.", mistake: "stopped-early", work: [`${num(I)} × ${num(z)} = ${num(lost)} V`] },
      { value: E + lost, why: "You added the loss. But the current has to get through the inner resistance, and that takes volts away.", mistake: "lost-sign", work: [`${num(E)} + ${num(lost)} = ${num(E + lost, 4)} V`] },
    ],
    solution: [`The current goes through the inner resistance too, and there it uses up ${num(I)} × ${num(z)} = ${num(lost)} V.`, `V = E − I Z = ${num(E)} − ${num(lost)} = ${num(V, 4)} V.`],
    sense: `At twice the current, you'd lose twice as much, ${num(2 * lost)} V.`,
    proof: () => { const R = solve((x) => E / (x + z) - I, 1e-4, 1e5); return (E * R) / (R + z); },
  });
}

function oneGenerator2(r: Random): Made | null {
  const kind = r.int(0, 4);
  if (kind <= 1) {
    const [thing, E, inner, currents] = r.pick(SOURCES), z = r.pick(inner), I1 = r.pick(currents), I2 = r.pick([...currents, currents[2] * 1.2, currents[0] / 2]), V1 = E - I1 * z, V2 = E - I2 * z;
    if (I2 <= I1 || V1 - V2 < 0.05 * E || V2 < 0.4 * E) return null;
    const wantE = kind === 0;
    return asked(r, wantE ? "V" : "Ω", "Current is flowing in both cases, so you haven't seen the full voltage yet. Compare the two.", {
      question: `A meter is connected across ${thing}. While it gives ${num(I1)} A, the meter shows ${num(V1, 4)} V. While it gives ${num(I2)} A, the meter shows ${num(V2, 4)} V. ${wantE ? "What would it show with nothing connected?" : "What is the inner resistance?"}`,
      right: { value: wantE ? E : z, why: `An extra ${num(I2 - I1)} A costs an extra ${num(V1 - V2)} V, so there are ${num(z)} Ω inside.${wantE ? ` At ${num(I1)} A that takes ${num(I1 * z)} V, and ${num(V1, 4)} + ${num(I1 * z)} = ${num(E)} V.` : ""}` },
      wrong: wantE ? [
        { value: V1 + (V1 - V2), why: `You went up by the same ${num(V1 - V2)} V again. But going from ${num(I1)} A down to nothing isn't the same step as going from ${num(I2)} A to ${num(I1)} A.`, mistake: "adds-not-multiplies", work: [`${num(V1, 4)} + ${num(V1 - V2)} = ${num(2 * V1 - V2, 4)} V`] },
        { value: V1, why: `At ${num(I1)} A some volts are already lost. With nothing connected, it has to show more.`, mistake: "wrong-volts" },
        { value: V1 - I1 * z, why: "You gave the lost volts the wrong sign. Without current nothing is lost, so the voltage has to be higher.", mistake: "lost-sign", work: [`${num(V1, 4)} − ${num(I1 * z)} = ${num(V1 - I1 * z, 4)} V`] },
        { value: (V1 * I2) / I1, why: "You let the voltage grow along with the current. But it drops when the current grows.", mistake: "upside-down", work: [`${num(V1, 4)} × ${num(I2)} ÷ ${under(I1)} = ${num((V1 * I2) / I1)} V`] },
      ] : [
        { value: V1 / I1, why: "The volts at the ends tell you about what's connected outside. The inside shows up in how far they drop.", mistake: "wrong-volts", work: [`${num(V1, 4)} ÷ ${under(I1)} = ${num(V1 / I1)} Ω`] },
        { value: (V1 - V2) / I2, why: `That ${num(V1 - V2)} V isn't lost because of the whole ${num(I2)} A. It's lost because of the extra ${num(I2 - I1)} A.`, mistake: "wrong-volts", work: [`${num(V1 - V2)} ÷ ${under(I2)} = ${num((V1 - V2) / I2)} Ω`] },
        { value: (I2 - I1) / (V1 - V2), why: "The fraction is upside down. Ohms are volts per ampere.", mistake: "upside-down", work: [`${num(I2 - I1)} ÷ ${under(V1 - V2)} = ${num((I2 - I1) / (V1 - V2))}`] },
      ],
      solution: [`Every ampere costs the same number of volts inside, so look at the difference between the two cases.`, `An extra ${num(I2)} − ${num(I1)} = ${num(I2 - I1)} A makes it drop by ${num(V1, 4)} − ${num(V2, 4)} = ${num(V1 - V2)} V.`, `So the inner resistance is ${num(V1 - V2)} ÷ ${under(I2 - I1)} = ${num(z)} Ω.`, ...(wantE ? [`At ${num(I1)} A it uses up ${num(I1)} × ${num(z)} = ${num(I1 * z)} V. Add that back, and you have ${num(V1, 4)} + ${num(I1 * z)} = ${num(E)} V.`] : [])],
      sense: `Check it with the other case: ${num(E)} − ${num(I2)} × ${num(z)} = ${num(V2, 4)} V. It fits.`,
      proof: () => { const x = solve((q) => V1 + I1 * q - V2 - I2 * q, 0, 1000); return wantE ? V2 + I2 * x : x; },
    });
  }
  if (kind <= 3) {
    const [thing, load, E, z, R] = r.pick([["A flashlight battery", "a small lamp", 1.5, r.pick([0.5, 1]), r.pick([2, 2.5, 4, 5])], ["An old flashlight battery", "a toy motor", 1.5, r.pick([1, 2, 3]), r.pick([2, 3, 4])], ["A 9 volt battery", "a buzzer", 9, r.pick([2, 3, 5]), r.pick([13, 15, 25, 40])], ["A hand-cranked generator", "a small fan", 6, r.pick([4, 5, 10]), r.pick([10, 15, 20, 26])], ["The headphone jack of a radio", "a pair of headphones", 3, r.pick([10, 20, 30]), r.pick([40, 50, 70, 80])], ["A microphone", "an amplifier input", 0.02, r.pick([200, 600]), r.pick([1000, 1400, 2000])]] as const), I = E / (z + R), V = I * R;
    return asked(r, "V", "The inner resistance and whatever is connected are in one row. Find the current first.", {
      question: `${thing} has ${num(E)} V with nothing connected and ${num(z)} Ω inside. You connect ${load} of ${num(R)} Ω. What voltage does ${load.replace(/^an? /, "the ")} get?`,
      right: { value: V, why: `The current is ${num(E)} ÷ (${num(z)} + ${num(R)}) = ${num(I)} A, and ${num(I)} × ${num(R)} = ${num(V)} V.` },
      wrong: [
        { value: E, why: "That's the voltage with nothing connected. Now a current flows, and part of the voltage is lost inside.", mistake: "wrong-volts" },
        { value: E - V, why: "That's the part that is lost inside. The question asks for the rest.", mistake: "stopped-early", work: [`${num(I)} × ${num(z)} = ${num(E - V)} V`] },
        { value: E - (E / R) * z, why: `You left out the ${num(z)} Ω inside when you worked out the current. But the current has to get through the inside too.`, mistake: "wrong-paths", work: [`${num(E)} ÷ ${under(R)} = ${num(E / R)} A`, `${num(E)} − ${num(E / R)} × ${num(z)} = ${num(E - (E / R) * z)} V`] },
      ].filter((w) => w.value > 0),
      solution: [`The ideal ${num(E)} V, the ${num(z)} Ω inside and the ${num(R)} Ω outside are all in one row.`, `So the current is ${num(E)} ÷ ${under(z + R)} = ${num(I)} A.`, `Outside, that makes ${num(I)} × ${num(R)} = ${num(V)} V.`],
      sense: `Of the ${num(z + R)} Ω in the row, ${num(R)} are outside, so ${num(R)}/${num(z + R)} of the voltage ends up there.`,
      proof: () => solve((v) => v / R - (E - v) / z, 0, E),
    });
  }
  const [thing, E, inner] = r.pick([["A car battery", 12.6, [0.02, 0.025, 0.03, 0.04]], ["A flashlight battery", 1.5, [0.2, 0.25, 0.3, 0.5]], ["A phone battery", 3.8, [0.1, 0.2]], ["A 9 volt battery", 9, [1.5, 2, 3]], ["The battery of a cordless drill", 18, [0.08, 0.1, 0.12]]] as const), z = r.pick(inner), most = E / z, I = round2(most * r.pick([0.1, 0.2, 0.25]));
  return asked(r, "A", "In this picture, the generator has nothing in a row with it. It pushes out whatever current you'd get through the inside alone.", {
    question: `${thing} has ${num(E)} V with nothing connected and ${num(z)} Ω inside. Draw it as a generator that always pushes out the same current, with the ${num(z)} Ω beside it. You draw ${num(I)} A from it. How much current goes back through the ${num(z)} Ω?`,
    right: { value: most - I, why: `It always pushes out ${num(E)} ÷ ${under(z)} = ${num(most)} A. You take ${num(I)} A, so ${num(most - I)} A go back inside.` },
    wrong: [
      { value: most, why: "That's everything the generator pushes out. Now part of it goes to you.", mistake: "stopped-early", work: [`${num(E)} ÷ ${under(z)} = ${num(most)} A`] },
      { value: most + I, why: "You added the two. But the current splits at the joint, and what you take doesn't go back inside.", mistake: "lost-sign", work: [`${num(most)} + ${num(I)} = ${num(most + I)} A`] },
      { value: I, why: "That's what you draw. The rest of what the generator pushes out goes back inside.", mistake: "wrong-paths" },
    ],
    solution: ["The two pictures have to agree when nothing is connected. So the generator in the second one pushes out E/Z.", `That's ${num(E)} ÷ ${under(z)} = ${num(most)} A, whatever you connect.`, `At the joint, ${num(I)} A go to you. So ${num(most)} − ${num(I)} = ${num(most - I)} A go back through the ${num(z)} Ω.`],
    sense: `That makes ${num(most - I)} × ${num(z)} = ${num((most - I) * z)} V. The first picture says the same: ${num(E)} − ${num(I)} × ${num(z)} = ${num(E - I * z)} V.`,
    proof: () => (E - I * z) / z,
  });
}
function oneGenerator3(r: Random): Made | null {
  const kind = r.int(0, 3);
  if (kind <= 1) {
    const [a, b, z] = r.pick(PAIRS), k = r.pick([1, 10, 100]), R1 = a * k, R2 = b * k, Z = z * k, load = Z * r.pick([1, 2, 3, 4, 0.5]), V = r.pick([5, 9, 12, 24, 30]), E = (V * R2) / (R1 + R2), U = (E * load) / (Z + load), I = E / (Z + load);
    const story = r.pick(["From a", "Someone wants to get a lower voltage out of a"]);
    return asked(r, "V", "Replace everything before the load by one generator and one resistor. What voltage do you get with nothing connected? And how many ohms do you see if the battery is just a wire?", {
      question: `${story} ${V} V battery${story === "From a" ? ", current flows" : ". Current flows"} through ${num(R1)} Ω, then through ${num(R2)} Ω, and back. Two wires lead away from the two ends of the second resistor, and you connect a load of ${num(load)} Ω to them. What voltage does the load get?`,
      right: { value: U, why: `Seen from the two wires, all of it acts like a generator of ${num(E)} V in a row with ${num(Z)} Ω. The load is ${num(load)} of the ${num(Z + load)} Ω, so it gets ${num(U)} V.` },
      wrong: [
        { value: E, why: "That's what the two wires show with nothing connected. But the load draws a current, and then the voltage drops.", mistake: "wrong-volts", work: [`${V} × ${num(R2)} ÷ ${under(R1 + R2)} = ${num(E)} V`] },
        { value: (V * load) / (R1 + load), why: `You left out the second resistor. It's still there beside the load, and it keeps drawing current.`, mistake: "wrong-paths", work: [`${V} × ${num(load)} ÷ ${under(R1 + load)} = ${num((V * load) / (R1 + load))} V`] },
        { value: (E * load) / (R1 + R2 + load), why: `You put the ${num(R1)} and ${num(R2)} Ω in a row for the inside. But seen from the two wires there are two paths, one through each, so they're side by side.`, mistake: "wrong-paths", work: [`${num(E, 4)} × ${num(load)} ÷ ${under(R1 + R2 + load)} = ${num((E * load) / (R1 + R2 + load))} V`] },
        { value: V, why: `The ${V} V are across the whole row, not across the load.`, mistake: "wrong-volts" },
      ],
      solution: [
        `With nothing connected, the ${num(R1)} and ${num(R2)} Ω share the ${V} V. The two wires show E = ${V} × ${num(R2)} ÷ ${under(R1 + R2)} = ${num(E, 4)} V.`,
        `Now think of the battery as a plain wire. From the two wires you then see ${num(R1)} and ${num(R2)} Ω side by side, so Z = ${num(Z)} Ω.`,
        `So everything before the load acts like ${num(E, 4)} V in a row with ${num(Z)} Ω.`,
        `With the load, ${num(E, 4)} ÷ (${num(Z)} + ${num(load)}) = ${num(I, 4)} A flow, and the load gets ${num(I, 4)} × ${num(load)} = ${num(U)} V.`,
      ],
      sense: `It's less than the ${num(E)} V without a load. ${load >= 3 * Z ? "A load with many ohms doesn't disturb things much." : "This load draws a good deal of current, so the voltage drops a lot."}`,
      proof: () => solve((v) => v / load + v / R2 - (V - v) / R1, 0, V),
    });
  }
  if (kind === 2) {
    const n = r.pick([2, 3, 4, 6, 8]), E = r.pick([1.5, 1.2]), z = r.pick([0.1, 0.2, 0.25, 0.3, 0.5]), R = r.pick([2, 3, 4, 5, 6, 8]), I = (n * E) / (n * z + R), thing = r.pick(["a toy motor", "a small lamp", "a heating wire"]);
    return asked(r, "A", "In a row everything adds, the volts and also the ohms inside.", {
      question: `${capital(wordFor(n))} cells of ${E} V, each with ${num(z)} Ω inside, are put in a row, all facing the same way. They drive ${thing} of ${R} Ω. What current flows?`,
      right: { value: I, why: `${n} × ${E} = ${num(n * E)} V drive the current through ${num(n * z)} + ${R} = ${num(n * z + R)} Ω.`},
      wrong: [
        { value: (n * E) / R, why: "You left out the inside of the cells. The current has to get through all of them.", mistake: "wrong-volts", work: [`${num(n * E)} ÷ ${R} = ${num((n * E) / R)} A`] },
        { value: (n * E) / (z + R), why: `You counted the inside of just one cell. The current goes through ${n} of them.`, mistake: "wrong-paths", work: [`${num(n * E)} ÷ ${under(z + R)} = ${num((n * E) / (z + R))} A`] },
        { value: E / (n * z + R), why: `You counted the voltage of just one cell. In a row, ${n === 2 ? "both" : `all ${n}`} push together.`, mistake: "wrong-volts", work: [`${E} ÷ ${under(n * z + R)} = ${num(E / (n * z + R))} A`] },
      ],
      solution: [`Going along the row, you're lifted ${n} times by ${E} V, so E = ${num(n * E)} V.`, `You also go through the inside of a cell ${n} times, with ${num(z)} Ω each time, so Z = ${num(n * z)} Ω.`, `So the row acts like one battery with ${num(n * E)} V and ${num(n * z)} Ω inside.`, `I = ${num(n * E)} ÷ (${num(n * z)} + ${R}) = ${num(I)} A.`],
      sense: "Each extra cell brings volts, but also ohms. If the load has very few ohms, more cells hardly help.",
      proof: () => (solve((i) => n * (E - i * z) - i * R, 0, 1000)),
    });
  }
  const [thing, inner, meter, name] = r.pick([["A probe that measures how acidic a liquid is", [50, 100, 200], [10, 100], "million ohms"], ["The pickup of an electric guitar", [10, 15, 20], [30, 50, 100], "thousand ohms"], ["A light sensor", [2, 5, 10], [10, 20], "million ohms"], ["A crystal microphone", [1, 2], [1, 3, 10], "million ohms"]] as const), Z = r.pick(inner), R = r.pick(meter), E = r.pick([20, 40, 50, 80, 120, 200, 300]), V = (E * R) / (Z + R);
  return asked(r, "thousandths of a volt", "The meter is a resistor too. It's in a row with whatever is inside the source.", {
    question: `${thing} acts like a generator in a row with ${Z} ${name}. You connect a meter that has ${R} ${name} itself, and it shows ${num(V, 4)} thousandths of a volt. What does the source really make when nothing is connected?`,
    right: { value: E, why: `The meter gets ${R} of ${Z + R} parts of the voltage. So the total is ${num(V, 4)} × ${Z + R} ÷ ${R} = ${num(E)} thousandths of a volt.` },
    wrong: [
      { value: V, why: "You trusted the reading. But the meter draws a current, and that uses up part of the voltage inside the source.", mistake: "wrong-volts" },
      { value: (V * (Z + R)) / Z, why: "You used the inside's share of the ohms. But the meter shows the share that belongs to its own ohms.", mistake: "upside-down", work: [`${num(V, 4)} × ${Z + R} ÷ ${Z} = ${num((V * (Z + R)) / Z)}`] },
      { value: V - (V * Z) / R, why: "You subtracted the lost part from the reading. But it's already missing there, so you have to add it.", mistake: "lost-sign", work: [`${num(V, 4)} − ${num((V * Z) / R, 4)} = ${num(V - (V * Z) / R)}`] },
    ].filter((w) => w.value > 0),
    solution: [`The source, its ${Z} and the meter's ${R} ${name} are all in one row, so the same current runs through all of it.`, `So they share the voltage as ${Z} to ${R}. The meter shows its own share, ${R} of ${Z + R} parts.`, `One part is ${num(V, 4)} ÷ ${R} = ${num(V / R, 4)}, and all ${Z + R} parts are ${num(E)} thousandths of a volt.`],
    sense: R <= Z ? "Here the meter loses at least half of what it's trying to measure. For a source like this you need a meter with far more ohms." : "The more ohms the meter has, the less it disturbs things. That's why good voltmeters have many millions.",
    proof: () => V + (V / R) * Z,
  });
}

// ---------------------------------------------------------------- 5. Three wires, three numbers

const threeWires: Idea = {
  id: "three-wires", name: "A box with three wires",
  spot: "Three wires stick out of a box, a motor or a transformer. You want to replace a triangle by a T, or use readings between the wires to tell what's inside.",
  teach: [
    "Imagine three villages in thick fog. You can walk between them and check your watch, but you never get to see the roads. Maybe three roads form a triangle, or maybe three roads meet at a crossing in the middle. If the walking times between the villages are the same, you can't tell which one it is.",
    "Now do that with ohms. In a T, a reading from wire 1 to wire 2 goes through two arms. The third wire isn't connected to anything, so nothing flows there. So arms of 2, 3 and 4 Ω give you 5 Ω between 1 and 2, 6 between 1 and 3, and 7 between 2 and 3.",
    "You can also go backward. Add the two readings that contain arm 1, and 5 + 6 = 11. That's arm 1 twice and each of the others once. Subtract the third reading, 7, and you're left with 4, which is twice arm 1. So arm 1 has 2 Ω.",
    "One thing isn't obvious, and the lesson proves it window by window. Send a current in at wire 1 and look at wire 2, or send it in at wire 2 and look at wire 1, and you see the same voltage. In a T it's easy to see why. It's the voltage across the post, which both currents have to go through.",
  ],
  plan: [
    "Ask where the current can go. A wire that isn't connected to anything carries none.",
    "In a triangle there are two paths between any two wires: the direct side, and the long way through the third corner.",
    "In a T there's only one path, through two arms in a row.",
    "Set the readings of the triangle and the T equal, and solve for the arms.",
  ],
  say: {
    ask: "A triangle has 30 Ω in each side. Why don't you measure 30 Ω between two corners?",
    points: ["There are two paths from corner to corner", "The direct one has 30 Ω, the long way through the third corner 60 Ω", "The current takes both", "Side by side they make 20 Ω"],
    model: "Because the meter doesn't test just one side. It tests everything between the two corners. The current can take the direct side with 30 Ω, but it can also go through the third corner, and that path has 60 Ω. It takes both at the same time. A third of it goes the long way, and side by side the two paths make 20 Ω.",
  },
  step: "A box with three wires",
  before: { lesson: "linear-systems", what: "why two currents at once give the sum of what each gives alone" },
  make: (r, level): Made | null => tidy(level === 1 ? threeWires1(r) : level === 2 ? threeWires2(r) : threeWires3(r)),
};

function threeWires1(r: Random): Made | null {
  const kind = r.int(0, 3);
  if (kind === 0) {
    const [z1, z2, z3] = [r.int(1, 12), r.int(1, 12), r.int(1, 12)], ends = r.pick([[1, 2], [1, 3], [2, 3]] as const), arm = [0, z1, z2, z3], right = arm[ends[0]] + arm[ends[1]], free = 6 - ends[0] - ends[1];
    if (z1 === z2 || z2 === z3 || z1 === z3) return null;
    return asked(r, "Ω", `Wire ${free} isn't connected to anything. How much current goes there?`, {
      question: `Three resistors meet at a point in the middle, like a star. There's ${z1} Ω from wire 1 to the middle, ${z2} Ω from wire 2 and ${z3} Ω from wire 3. You connect a meter to wires ${ends[0]} and ${ends[1]} and leave wire ${free} free. How many ohms does it show?`,
      right: { value: right, why: `The current goes in through one arm and out through the other: ${arm[ends[0]]} + ${arm[ends[1]]} = ${right} Ω. The free arm carries nothing.` },
      wrong: [
        { value: z1 + z2 + z3, why: `You counted all three arms. But wire ${free} leads nowhere, so its arm carries no current and uses up no voltage.`, mistake: "wrong-paths", work: [`${z1} + ${z2} + ${z3} = ${z1 + z2 + z3} Ω`] },
        { value: side(arm[ends[0]], arm[ends[1]]), why: "You put the two arms side by side. But the current has to go through one and then through the other.", mistake: "wrong-paths", work: [`${arm[ends[0]]} × ${arm[ends[1]]} ÷ ${right} = ${num(side(arm[ends[0]], arm[ends[1]]))} Ω`] },
        { value: arm[ends[0]], why: `That's the arm of wire ${ends[0]} alone. The current also has to get back out through the arm of wire ${ends[1]}.`, mistake: "stopped-early" },
      ],
      solution: [`The meter sends its current in at wire ${ends[0]}. In the middle, it could turn toward wire ${free} or wire ${ends[1]}.`, `Wire ${free} isn't connected to anything, so no current can go there. All of it goes on to wire ${ends[1]}.`, `That's one path with two arms in a row: ${arm[ends[0]]} + ${arm[ends[1]]} = ${right} Ω.`],
      sense: `The middle is then at the same voltage as the free wire ${free}, because no current flows through the ${arm[free]} Ω between them.`,
      proof: () => solve((v) => v / arm[ends[1]] - (1 - v) / arm[ends[0]], 0, 1) ** -1 * arm[ends[1]],
    });
  }
  if (kind === 1) {
    const R = 3 * r.int(1, 30), right = (2 * R) / 3, thing = r.pick(["Three equal resistors", "Three equal heating wires", "The three equal windings of a motor"]);
    return asked(r, "Ω", "There are two paths from one corner to the next. How many ohms does each one have?", {
      question: `${thing} of ${R} Ω each are connected in a triangle. You measure between two of its corners. What does the meter show?`,
      right: { value: right, why: `The direct side has ${R} Ω, and the path through the third corner has ${2 * R} Ω. Side by side, that's ${num(2 * R * R)} ÷ ${3 * R} = ${right} Ω.` },
      wrong: [
        { value: R, why: "You counted only the direct side. Part of the current goes around through the third corner.", mistake: "wrong-paths" },
        { value: 3 * R, why: "You put all three in a row. But the current doesn't go around the whole triangle. It has two paths, and they meet again at the other corner.", mistake: "wrong-paths", work: [`3 × ${R} = ${3 * R} Ω`] },
        { value: R / 3, why: "That's for three side by side. Here the long path is two of them in a row.", mistake: "wrong-paths", work: [`${R} ÷ 3 = ${R / 3} Ω`] },
        { value: R / 2, why: `You put ${R} Ω side by side with ${R}. But the long path goes through two sides, which is ${2 * R} Ω.`, mistake: "wrong-paths", work: [`${R} ÷ 2 = ${num(R / 2)} Ω`] },
      ],
      solution: [`There are two paths from corner to corner. The direct one has ${R} Ω.`, `The other one goes through the third corner, with two sides in a row: ${2 * R} Ω.`, `Side by side: ${R} × ${2 * R} ÷ (${R} + ${2 * R}) = ${right} Ω.`],
      sense: `It has to be less than ${R} Ω, because there's a second path, and more than half of that, because the second path is longer.`,
      proof: () => 1 / (1 / R + solve((i) => i * R + i * R - 1, 0, 10)),
    });
  }
  const I1 = r.pick([0.5, 1, 2, 3, 4]), V2 = r.pick([1.5, 2, 3, 4, 5, 6, 8]), I2 = r.pick([0.5, 1, 2, 3, 5, 6].filter((i) => i !== I1)), right = (V2 / I1) * I2;
  return asked(r, "V", "What would 1 ampere give? And does it matter which of the two wires you send it into?", {
    question: `A closed box of resistors has three wires. You send ${num(I1)} A in at wire 1 and out at wire 3, and a meter shows ${num(V2)} V between wires 2 and 3. Then you send ${num(I2)} A in at wire 2 and out at wire 3 instead. What does the meter show between wires 1 and 3?`,
    right: { value: right, why: `1 A into wire 1 gives ${num(V2 / I1)} V at wire 2, and it's the same the other way around. So ${num(I2)} A give ${num(right)} V.` },
    wrong: [
      { value: V2, why: `You'd get the same voltage with the same current. But now you're sending ${num(I2)} A instead of ${num(I1)}.`, mistake: "stopped-early" },
      { value: (V2 * I1) / I2, why: "The currents are the wrong way around. More current has to give more voltage.", mistake: "upside-down", work: [`${num(V2)} × ${num(I1)} ÷ ${under(I2)} = ${num((V2 * I1) / I2)} V`] },
      { value: V2 * I2, why: `You used ${num(V2)} V for each ampere. But it took ${num(I1)} A to make them.`, mistake: "stopped-early", work: [`${num(V2)} × ${num(I2)} = ${num(V2 * I2)} V`] },
    ],
    solution: [`Everything in the box is proportional. So 1 A into wire 1 lifts wire 2 by ${num(V2)} ÷ ${under(I1)} = ${num(V2 / I1)} V.`, "You can swap the two wires. 1 A into wire 2 lifts wire 1 by the same amount, no matter how lopsided the box is.", `So ${num(I2)} A lift it by ${num(I2)} × ${num(V2 / I1)} = ${num(right)} V.`],
    sense: "In the matching T, this is the voltage across the post. Both currents have to go down through it.",
    // A lopsided triangle in which 1 A at wire 1 gives just this much at wire 2. Push it from the other side.
    proof: () => { const k = V2 / settle(3, 6, 9, I1, 0)[1]; return settle(3 * k, 6 * k, 9 * k, 0, I2)[0]; },
  });
}

/** Voltages at wires 1 and 2 of a triangle, counted from wire 3, when currents go in there. Found by letting the two settle. */
const settle = (r12: number, r13: number, r23: number, i1: number, i2: number): [number, number] => {
  let v1 = 0, v2 = 0;
  for (let i = 0; i < 4000; i++) { v1 = (i1 + v2 / r12) / (1 / r13 + 1 / r12); v2 = (i2 + v1 / r12) / (1 / r23 + 1 / r12); }
  return [v1, v2];
};
/** Triangles whose T comes out in round numbers: r12, r13, r23. */
const TRIANGLES = [[3, 6, 9], [2, 3, 5], [10, 20, 30], [6, 3, 9], [5, 20, 25], [4, 12, 8], [10, 30, 60], [20, 30, 50], [3, 9, 6], [12, 24, 36], [6, 12, 18], [5, 15, 10], [2, 6, 4], [30, 60, 90], [15, 30, 45], [12, 6, 18], [8, 16, 24], [4, 6, 10]] as const;

function threeWires2(r: Random): Made | null {
  const kind = r.int(0, 3);
  if (kind === 0) {
    const R = 3 * r.int(1, 40), thing = r.pick(["A box with three wires has a triangle inside, with", "A three-wire heater is a triangle with", "The windings of a motor form a triangle with"]);
    return asked(r, "Ω", `From wire 1 to wire 2, the triangle has ${R} Ω side by side with ${2 * R} Ω. In the T, that's two arms in a row.`, {
      question: `${thing} ${R} Ω in each side. You want to replace it with three equal resistors in the shape of a T. How many ohms does each arm need?`,
      right: { value: R / 3, why: `Between two wires the triangle has ${num((2 * R) / 3)} Ω. In the T that's two arms, so each one has ${num(R / 3)} Ω.` },
      wrong: [
        { value: (2 * R) / 3, why: "That's what a meter shows between two wires. In the T, it's made up of two arms.", mistake: "stopped-early", work: [`${R} × ${2 * R} ÷ ${3 * R} = ${num((2 * R) / 3)} Ω`] },
        { value: R / 2, why: `You split the ${R} Ω between two arms. But a meter on the triangle doesn't show ${R}, because the current also takes the long way.`, mistake: "wrong-paths", work: [`${R} ÷ 2 = ${num(R / 2)} Ω`] },
        { value: R, why: "Then the T would show twice as much between two wires as one side has. The triangle shows less than one side.", mistake: "wrong-paths" },
      ],
      solution: ["The two have to show the same between any two wires.", `In the triangle, the direct side of ${R} Ω is side by side with the long way of ${2 * R} Ω. That's ${num(2 * R * R)} ÷ ${3 * R} = ${num((2 * R) / 3)} Ω.`, "In the T, the current goes in through one arm and out through another. The third one carries nothing.", `So two arms make ${num((2 * R) / 3)} Ω, and each one has ${num(R / 3)} Ω.`],
      sense: `The arms are smaller than the sides because the T has only one path, while the triangle has two.`,
      proof: () => settle(R, R, R, 1, 0)[1],
    });
  }
  if (kind <= 2) {
    const [r12, r13, r23] = r.pick(TRIANGLES), sum = r12 + r13 + r23, post = (r13 * r23) / sum, a = (r13 * (r12 + r23)) / sum, share = r13 / sum;
    if (kind === 1) return asked(r, "Ω", "Send 1 ampere in at wire 1 and out at wire 3. What voltage does wire 2 get?", {
      question: `Three wires are connected in a triangle: ${r12} Ω between 1 and 2, ${r13} Ω between 1 and 3, and ${r23} Ω between 2 and 3. In the matching T, how many ohms does the post have? That's the piece from the middle down to wire 3.`,
      right: { value: post, why: `Of 1 A sent into wire 1, ${r13}/${sum} goes the long way and through the ${r23} Ω. That puts wire 2 at ${num(post)} V, and in the T this is the voltage across the post.` },
      wrong: [
        { value: a, why: `${num(a)} V is what you get at wire 1. In the T that's its own arm and the post together. Wire 2 shows the post alone.`, mistake: "stopped-early", work: [`${r13} × ${r12 + r23} ÷ ${sum} = ${num(a)}`] },
        { value: side(r13, r23), why: `You put the ${r13} and the ${r23} Ω side by side. They do both end at wire 3, but the ${r12} Ω between their other ends matter too.`, mistake: "wrong-paths", work: [`${r13} × ${r23} ÷ ${r13 + r23} = ${num(side(r13, r23))} Ω`] },
        { value: (r12 * r13) / sum, why: "That's the arm of wire 1. It comes from the two sides that end at wire 1.", mistake: "wrong-paths", work: [`${r12} × ${r13} ÷ ${sum} = ${num((r12 * r13) / sum)} Ω`] },
      ],
      solution: [
        "Send 1 A in at wire 1 and out at wire 3. Nothing goes out at wire 2.",
        `In the triangle it has two paths: ${r13} Ω directly, or ${r12} + ${r23} = ${r12 + r23} Ω the long way. The long way gets ${r13} of ${sum} parts, which is ${num(share)} A.`,
        `That goes through the ${r23} Ω, so wire 2 is at ${num(share)} × ${r23} = ${num(post)} V.`,
        `In the T, the arm of wire 2 carries nothing. So wire 2 shows the voltage across the post, and at 1 A that's the same number as its ohms: ${num(post)} Ω.`,
      ],
      sense: `It's the product of the two sides that end at wire 3, divided by the sum of all three: ${r13} × ${r23} ÷ ${sum}.`,
      proof: () => settle(r12, r13, r23, 0, 1)[0],
    });
    const direct = side(r12, r13 + r23);
    return asked(r, "Ω", "Between two corners there are always two paths. Which sides are on each one?", {
      question: `A triangle of resistors has ${r12} Ω between wires 1 and 2, ${r13} Ω between 1 and 3, and ${r23} Ω between 2 and 3. What does a meter show between wires 1 and 2 if wire 3 isn't connected to anything?`,
      right: { value: direct, why: `The direct path has ${r12} Ω, and the one through corner 3 has ${r13 + r23} Ω. Side by side, that's ${num(r12 * (r13 + r23))} ÷ ${sum} = ${num(direct)} Ω.` },
      wrong: [
        { value: r12, why: "That's the direct side alone. Part of the current goes around through corner 3, even though the wire there isn't connected.", mistake: "wrong-paths" },
        { value: sum, why: "You put all three in one row. But the current has two paths, and they come together again at wire 2.", mistake: "wrong-paths", work: [`${r12} + ${r13} + ${r23} = ${sum} Ω`] },
        { value: 1 / (1 / r12 + 1 / r13 + 1 / r23), why: `You put all three side by side. But the ${r13} and the ${r23} Ω are on the same path, one after the other.`, mistake: "wrong-paths", work: [`1/${r12} + 1/${r13} + 1/${r23} = ${num(1 / r12 + 1 / r13 + 1 / r23)}`, `1 ÷ ${under(1 / r12 + 1 / r13 + 1 / r23)} = ${num(1 / (1 / r12 + 1 / r13 + 1 / r23))} Ω`] },
      ],
      solution: [`The direct path has ${r12} Ω.`, `The long one goes from 1 to 3 and on to 2. Nothing leaves at wire 3, so the same current goes through both: ${r13} + ${r23} = ${r13 + r23} Ω.`, `Side by side: ${r12} × ${r13 + r23} ÷ ${sum} = ${num(direct)} Ω.`],
      sense: `It's less than the ${r12} Ω of the direct side, because the long path helps.`,
      proof: () => { const [v1, v2] = settle(r12, r13, r23, 1, -1); return v1 - v2; },
    });
  }
  const [L1, L2, M] = [r.int(3, 15), r.int(3, 15), r.int(1, 7)];
  if (M >= sqrt(L1 * L2) || L1 === M || L1 === L2 || L1 - M === M || L1 - M < 0) return null;
  return asked(r, "henry", "The first coil has to come out right when only its own current flows. Which two pieces of the T does that current go through?", {
    question: `A transformer has a first coil of ${henry(L1)}, a second coil of ${henry(L2)}, and a mutual inductance of ${henry(M)}. One end of each coil is connected to the same wire, so you can draw it as a T of three separate coils. How many henries does the arm on the first coil's side have?`,
    right: { value: L1 - M, why: `The first coil's current goes through its arm and through the post. Together they have to make ${L1}, and the post is M = ${M}. So the arm has ${L1} − ${M} = ${L1 - M}.` },
    wrong: [
      { value: L1, why: `Then the first current would get ${L1} from the arm and ${M} more from the post, and that's too much.`, mistake: "wrong-paths", work: [`${L1} + ${M} = ${L1 + M}`] },
      { value: L1 + M, why: "You added the mutual inductance. But the post already supplies it, so you have to take it out of the arm.", mistake: "lost-sign", work: [`${L1} + ${M} = ${L1 + M}`] },
      { value: M, why: "That's the post, which carries both currents.", mistake: "stopped-early" },
      { value: abs(L2 - M), why: "That's the arm on the second coil's side.", mistake: "stopped-early", work: [`${L2} − ${M} = ${num(L2 - M)}`] },
    ],
    solution: ["In a transformer V₁ = i ω L₁ I₁ + i ω M I₂.", `The part with I₂ comes from the piece that both currents share, so the post is M = ${M}.`, "The part with I₁ comes from everything I₁ goes through, which is its own arm and the post. Together they have to make L₁.", `So the arm is L₁ − M = ${L1} − ${M} = ${henry(L1 - M)}.`],
    sense: L2 < M ? `The other arm comes out as ${num(L2 - M)}. You couldn't build that, but it does no harm on paper.` : "To check it, send in only the first current. Then the arm and the post in a row give you the first coil back.",
    proof: () => solve((arm) => arm * 1 + M * (1 + 2) - (L1 * 1 + M * 2), -50, 50),
  });
}

function threeWires3(r: Random): Made | null {
  const kind = r.int(0, 3);
  if (kind <= 1) {
    const arms = [r.int(1, 12), r.int(1, 12), r.int(1, 12)], [z1, z2, z3] = arms, [r12, r13, r23] = [z1 + z2, z1 + z3, z2 + z3], w = r.pick([0, 1, 2] as const), right = arms[w];
    if (z1 === z2 || z2 === z3 || z1 === z3) return null;
    const [near1, near2, far] = w === 0 ? [r12, r13, r23] : w === 1 ? [r12, r23, r13] : [r13, r23, r12];
    const place = r.pick(["A small black box has three wires", "Three wires come out of a sealed part in an old radio", "Behind a wall, three wires meet at a joint that nobody can reach"]);
    return asked(r, "Ω", `Two of the readings contain the arm of wire ${w + 1}. The third one doesn't.`, {
      question: `${place}. With a meter you read ${r12} Ω between wires 1 and 2, ${r13} Ω between 1 and 3, and ${r23} Ω between 2 and 3. Draw what's inside as a T. How many ohms does the arm from wire ${w + 1} to the middle have?`,
      right: { value: right, why: `The two readings with wire ${w + 1} add up to ${near1 + near2}, which contains its arm twice and each of the others once. Subtract ${far} and take half: ${right} Ω.` },
      wrong: [
        { value: near1 + near2 - far, why: "That's the arm twice, since it's in both readings. Take half of it.", mistake: "stopped-early", work: [`${near1} + ${near2} − ${far} = ${near1 + near2 - far} Ω`] },
        { value: near1 / 2, why: `You took half of the ${near1} Ω reading. That works only if the two arms in it are equal, and the other readings show that they aren't.`, mistake: "wrong-paths", work: [`${near1} ÷ 2 = ${num(near1 / 2)} Ω`] },
        { value: (r12 + r13 + r23) / 2, why: "That's all three arms together, because each one is in two readings. You're one step from the answer.", mistake: "stopped-early", work: [`(${r12} + ${r13} + ${r23}) ÷ 2 = ${(r12 + r13 + r23) / 2} Ω`] },
      ],
      solution: ["In a T, each reading is the sum of two arms, because the third one carries nothing.", `Wire ${w + 1} is in the readings ${near1} and ${near2}. Together they make ${near1 + near2}, which contains its arm twice and the other two once.`, `The other two alone are the third reading, ${far}.`, `So twice the arm is ${near1 + near2} − ${far} = ${2 * right}, and the arm has ${right} Ω.`],
      sense: `The others are then ${near1 - right} and ${near2 - right} Ω, and together they give the ${far} of the third reading.`,
      proof: () => solve((z) => near1 - z + (near2 - z) - far, -100, 100),
    });
  }
  if (kind === 2) {
    const R = r.pick([1.5, 3, 6, 9, 12, 15, 18, 24, 30, 36]), read = (2 * R) / 3;
    return asked(r, "Ω", "The burned-out side is a gap. What path is left from corner 1 to corner 2?", {
      question: `The three windings of a motor form a triangle. Between any two of its wires you always measured ${num(read)} Ω. Now the winding between wires 1 and 2 has burned out, so it's just a gap. What do you measure between 1 and 2?`,
      right: { value: 2 * R, why: `Each winding has 1.5 × ${num(read)} = ${num(R)} Ω. The only path left goes through wire 3 and two of them: ${num(2 * R)} Ω.` },
      wrong: [
        { value: read, why: "That's what you got when all three were intact. Now one of the two paths is gone.", mistake: "wrong-paths" },
        { value: 2 * read, why: `You took ${num(read)} Ω for a single winding. But that was the reading of the whole triangle, where each winding had help from the other two.`, mistake: "stopped-early", work: [`2 × ${num(read)} = ${num(2 * read)} Ω`] },
        { value: R, why: `That's one winding. The path that's left goes through two of them.`, mistake: "stopped-early", work: [`1.5 × ${num(read)} = ${num(R)} Ω`] },
      ],
      solution: [`When everything is intact, a reading is one winding R side by side with two in a row, 2R. That makes ⅔ R.`, `⅔ R = ${num(read)} Ω, so R = 1.5 × ${num(read)} = ${num(R)} Ω.`, "Between 1 and 2, the direct winding is now a gap, so no current goes there.", `What's left is the path through wire 3, with two windings in a row: ${num(2 * R)} Ω.`],
      sense: `That's three times as much as before. Between the other wires you'd read ${num(R)} Ω, so the largest reading tells you which winding is broken.`,
      proof: () => { const whole = solve((x) => 1 / (1 / x + 1 / (2 * x)) - read, 0.01, 1000), [v1, v2] = settle(1e9, whole, whole, 1, -1); return v1 - v2; },
    });
  }
  const L1 = r.int(2, 20), L2 = r.int(2, 20), M = r.int(1, 9), far = L1 + L2 - 2 * M;
  if (M > 0.95 * sqrt(L1 * L2) || L1 === L2) return null;
  return asked(r, "thousandths of a henry", "Draw the T. The current goes in through one arm and out through the other, and the post carries nothing.", {
    question: `Two coils of ${L1} and ${L2} thousandths of a henry are close together, and their mutual inductance is ${M} thousandths. One end of each is connected, so the pair can be drawn as a T with M in the post. You leave the shared end free and measure between the other two. What inductance do you find?`,
    right: { value: far, why: `The arms are ${L1} − ${M} = ${num(L1 - M)} and ${L2} − ${M} = ${num(L2 - M)}. In a row they make ${far}, and the post carries nothing.` },
    wrong: [
      { value: L1 + L2, why: "That would be right for two coils far apart. Here each one also feels the other's field, and they work against each other.", mistake: "wrong-paths", work: [`${L1} + ${L2} = ${L1 + L2}`] },
      { value: L1 + L2 - M, why: "You subtracted M once. But it's missing from both arms, because each coil feels the other.", mistake: "stopped-early", work: [`${L1} + ${L2} − ${M} = ${L1 + L2 - M}`] },
      { value: L1 + L2 + 2 * M, why: "That's for two coils that help each other. Here the current enters one of them at its free end and the other at the shared end, so their fields oppose each other.", mistake: "lost-sign", work: [`${L1} + ${L2} + 2 × ${M} = ${L1 + L2 + 2 * M}`] },
    ],
    solution: ["In the matching T the arms are L₁ − M and L₂ − M, and the post is M.", `Here that's ${L1} − ${M} = ${num(L1 - M)} and ${L2} − ${M} = ${num(L2 - M)}.`, "The shared end is left free, so no current goes down the post. All of it goes in through one arm and out through the other.", `In a row: ${num(L1 - M)} ${L2 - M < 0 ? "−" : "+"} ${abs(L2 - M)} = ${far} thousandths of a henry.`],
    sense: `If you flip one coil around, they help each other, and the same two make ${L1 + L2 + 2 * M}. That's one way to measure M: it's a quarter of the difference.`,
    // From the two lines of the transformer: the same current goes in at 1 and out at 2.
    proof: () => { const I = 1, v1 = L1 * I + M * -I, v2 = L2 * -I + M * I; return v1 - v2; },
  });
}

// ---------------------------------------------------------------- 6. Follow the energy

const followEnergy: Idea = {
  id: "follow-the-energy", name: "Follow the energy",
  spot: "The question is about power, heat, watts or effective values, or about where the energy of a coil, a capacitor or an amplifier comes from and where it goes.",
  teach: [
    "Squeeze a spring and let it go again, and it gives your hands back all the work you did. Now rub your hands together. That work never comes back, because it has turned into heat. A coil and a capacitor are like the spring, and a resistor is like the rubbing.",
    "If you squeeze and release a spring 50 times a second, your hands go back and forth all day, and by evening you've given it nothing. It's the same with an ideal coil. There are volts and there are amperes, but the energy meter doesn't move.",
    "Now mix the two. Let a current with a peak of 2 A run through 3 Ω of wire in a row with 4 Ω of coil. The wire needs 6 V in step with the current, the coil needs 8 V out of step, and together that's 10 V. If all 10 were in step, the average power would be ½ × 10 × 2 = 10 W. But only 6 of them are, so it's 6 W. That share, 6 out of 10, is cos θ.",
    "The same bookkeeping works for an amplifier. Add up what comes in from the battery and what comes in as the signal. What goes out as signal and what leaves as heat have to add up to the same total.",
  ],
  see: {
    demo: { plot: "acpower" },
    guess: "In step, the average power is 0.5 times the peak volts times the peak amperes. Now shift the current to 60° behind the voltage, which is two thirds of the way to a quarter cycle. Is a third of the power left, half, or more? And what's left at 90°?",
    saw: "At 60° half of it is left, 0.25, because cos 60° is a half. At 90° nothing is left. The power curve then goes as far below zero as above, so everything that went in comes back.",
  },
  plan: [
    "Are the values peak or effective? The ½ goes with the peaks.",
    "Find the current, which is the voltage divided by the length of Z.",
    "Only the part of the voltage in step with the current counts. Use cos θ = R ÷ length of Z, or count only the resistance.",
    "If there's a battery, keep accounts: everything that comes in equals everything that goes out.",
  ],
  say: {
    ask: "The power company isn't happy with a factory full of motors, even though the factory pays for every kilowatt-hour. Why not?",
    points: ["Motors are full of coils, so the current lags behind the voltage", "The same power then takes a larger current", "The larger current heats the lines", "The extra energy just goes back and forth, and the meter doesn't count it"],
    model: "Motors are full of coils, so their current lags behind the voltage. Part of the energy just goes in and comes back, and the meter doesn't charge for it. But the current for it is real. It runs through all of the company's lines and heats them. So for the same useful power, the company has to carry more current and loses more on the way. Capacitors next to the motors can supply the part that goes back and forth.",
  },
  step: "Only the resistance counts",
  before: { lesson: "linear-systems", what: "why only the resistance uses power" },
  make: (r, level): Made | null => tidy(level === 1 ? follow1(r) : level === 2 ? follow2(r) : follow3(r)),
};

/** The average over one cycle, by adding up many moments. */
const mean = (f: (angle: number) => number): number => { let sum = 0; for (let i = 0; i < 720; i++) sum += f((i * PI) / 360); return sum / 720; };
/** Things that hang on a swinging voltage, as effective values. */
const PLACES = [["Europe", 230], ["America", 120], ["Japan", 100], ["Australia", 230], ["Mexico", 127]] as const;

function follow1(r: Random): Made | null {
  const kind = r.int(0, 3);
  if (kind <= 1) {
    const V0 = r.pick([5, 8, 10, 12, 20, 24, 30, 40, 100, 170, 325]), I0 = r.pick([0.2, 0.5, 1, 2, 3, 4, 5]), [deg, c] = r.pick([[60, 0.5], [0, 1], [30, 0.866], [45, 0.707], [37, 0.8], [53, 0.6]] as const), P = 0.5 * V0 * I0 * c, thing = r.pick(["a motor", "a box", "a magnet coil", ...(V0 <= 40 ? ["a loudspeaker"] : [])]);
    return asked(r, "W", "Multiply the two swings and take the average: ½ V₀ I₀ cos θ.", {
      question: `The voltage across ${thing} swings with a peak of ${V0} V, and the current with a peak of ${num(I0)} A. ${deg === 0 ? "The two are exactly in step." : `The current lags ${deg}° behind the voltage. The cosine of ${deg}° is ${c}.`} What is the average power?`,
      right: { value: P, why: `½ × ${V0} × ${num(I0)}${deg ? ` × ${c}` : ""} = ${num(P)} W.` },
      wrong: [
        { value: V0 * I0 * c, why: "You left out the ½. These values are peaks, and the voltage and the current reach their peaks only for a moment.", mistake: "peak-for-effective", work: [`${V0} × ${num(I0)}${deg ? ` × ${c}` : ""} = ${num(V0 * I0 * c)} W`] },
        ...(deg ? [{ value: 0.5 * V0 * I0, why: `You counted all of it as used. But the two are ${deg}° out of step, so part of the energy comes back in every cycle.`, mistake: "ohms-eat-power", work: [`½ × ${V0} × ${num(I0)} = ${num(0.5 * V0 * I0)} W`] }] : [{ value: (V0 * I0) / 4, why: "You took half twice. The ½ in the rule covers both peaks together: 1/√2 for the volts and 1/√2 for the amperes.", mistake: "peak-for-effective", work: [`½ × ${V0} × ½ × ${num(I0)} = ${num((V0 * I0) / 4)} W`] }]),
        { value: V0 / I0, why: "Volts divided by amperes are ohms. Power is volts times amperes.", mistake: "upside-down", work: [`${V0} ÷ ${under(I0)} = ${num(V0 / I0)}`] },
      ],
      solution: ["The power at each moment is the voltage times the current. Both of them swing, so we take the average.", `For peak values the average is ½ V₀ I₀ cos θ. ${deg ? `Here θ is ${deg}°, and its cosine is ${c}.` : "In step, θ is 0 and its cosine is 1."}`, `½ × ${V0} × ${num(I0)}${deg ? ` × ${c}` : ""} = ${num(P)} W.`],
      sense: deg ? `In step it would be ${num(0.5 * V0 * I0)} W. Out of step it has to be less.` : "If you shifted the two apart, it could only get smaller.",
      proof: () => mean((a) => V0 * cos(a) * I0 * cos(a - (deg === 37 ? Math.acos(0.8) : deg === 53 ? Math.acos(0.6) : (deg * PI) / 180))),
    });
  }
  if (kind === 2) {
    const [place, V] = r.pick(PLACES), name = r.pick(["A lamp", "A toaster", "A radio", "A heater"]);
    const peakV = V * sqrt(2);
    return asked(r, "V", "Effective is the peak divided by √2. Which way do you need to go?", {
      question: `The wall sockets in ${place} are rated at ${V} V, which is the effective value. ${name} is plugged into one. How high does the voltage get at its peak?`,
      right: { value: peakV, why: `The peak is √2 times the effective value: ${V} × 1.414 = ${num(peakV)} V.` },
      wrong: [
        { value: V, why: `Then the voltage would reach ${V} V only for a moment and deliver less power overall. The ${V} V are the steady voltage that would deliver the same power.`, mistake: "peak-for-effective" },
        { value: V / sqrt(2), why: "You divided by √2. The peak has to be higher than the effective value, not lower.", mistake: "peak-for-effective", work: [`${V} ÷ 1.414 = ${num(V / sqrt(2))} V`] },
        { value: 2 * V, why: "The ½ belongs to the power. It's split between volts and amperes, so each one accounts for a factor of only √2.", mistake: "peak-for-effective", work: [`2 × ${V} = ${2 * V} V`] },
      ],
      solution: ["Effective means that it delivers the same power as a steady voltage of that size. For a swing, that's the peak divided by √2.", `So the peak is √2 times as high: ${V} × 1.414 = ${num(peakV)} V.`],
      sense: "Anything built for this socket has to withstand that peak at least a hundred times a second.",
      // A resistor of 1 Ω must take the same power from the swing and from a steady voltage.
      proof: () => solve((p) => mean((a) => (p * cos(a)) ** 2) - V * V, 0, 2000),
    });
  }
  const coil = r.chance(0.5), V = r.pick([12, 24, 120, 230]), X = r.pick([20, 24, 30, 40, 48, 60, 100]), I = V / X;
  return {
    question: `${coil ? "An ideal coil" : "A perfect capacitor"} has ${X} Ω on an alternating voltage of ${V} V, so a current of ${num(I)} A runs in it. Both are effective values. How much power does it use on average?`,
    right: { text: "0 W", value: 0, why: `Voltage and current are a quarter cycle apart. What goes in during one quarter comes back in the next.` },
    wrong: [
      { text: `${num(V * I)} W`, value: V * I, why: "Volts times amperes gives the power only when the two are in step. Here they're a quarter cycle apart.", mistake: "ohms-eat-power", work: [`${V} × ${num(I)} = ${num(V * I)} W`] },
      { text: `${num((V * I) / 2)} W`, value: (V * I) / 2, why: "It does take in energy half of the time. But in the other half it gives all of it back.", mistake: "ohms-eat-power", work: [`½ × ${V} × ${num(I)} = ${num((V * I) / 2)} W`] },
    ],
    solution: [`In ${coil ? "a coil, the voltage is a quarter cycle ahead of" : "a capacitor, the voltage is a quarter cycle behind"} the current. So θ is 90°, and cos θ is zero.`, `For a quarter cycle it stores energy${coil ? ", ½ L I²" : ", ½ C V²"}, and in the next quarter it gives the same energy back.`, "On average nothing is used."],
    sense: `It stays cold, even with ${num(I)} A running in it. A real one gets a little warm, because ${coil ? "its wire has some resistance" : "the material between its plates isn't perfect"}.`,
    proof: () => Number(mean((a) => cos(a) * sin(a)).toFixed(9)) + 0,
  };
}

function follow2(r: Random): Made | null {
  const kind = r.int(0, 3);
  if (kind <= 1) {
    const [a, b, c] = r.pick(TRIPLES), m = c <= 10 ? r.pick([1, 2, 4, 5]) : 1, [R, X, Z] = [a * m, b * m, c * m], I = r.pick([0.5, 1, 2, 3, 4, 5, 6]), V = I * Z, eff = kind === 0, P = (eff ? 1 : 0.5) * I * I * R, thing = r.pick(["A pump motor", "The coil of a magnet", "A humming transformer with nothing connected", "A jammed fan motor"]);
    if (V > (eff ? 250 : 350) || V < 20 || I * R === V) return null;
    const half = eff ? "" : "½ × ";
    return asked(r, "W", "First find the length of Z, then the current. After that only the resistance counts.", {
      question: `${thing} acts like ${R} Ω of resistance in a row with ${X} Ω of coil. It runs on an alternating voltage with ${eff ? `an effective value of ${num(V)} V` : `a peak of ${num(V)} V`}. How much power does it turn into heat on average?`,
      right: { value: P, why: `Z is ${Z} Ω long, so the current is ${num(I)} A. Only the ${R} Ω make heat: ${half}${num(I)}² × ${R} = ${num(P)} W.` },
      wrong: [
        { value: (eff ? 1 : 0.5) * V * I, why: `You multiplied all the volts by the amperes. Only the part of the voltage in step with the current delivers energy, and that's ${R}/${Z} of it.`, mistake: "ohms-eat-power", work: [`${half}${num(V)} × ${num(I)} = ${num((eff ? 1 : 0.5) * V * I)} W`] },
        { value: ((eff ? 1 : 0.5) * V * V) / R, why: `You put all ${num(V)} V on the resistance. But the coil takes part of the voltage, so the current is smaller than that.`, mistake: "wrong-volts", work: [`${half}${num(V)}² ÷ ${R} = ${num(((eff ? 1 : 0.5) * V * V) / R)} W`] },
        { value: eff ? P / 2 : 2 * P, why: eff ? "The ½ goes with peak values. This voltage is an effective one." : "You left out the ½, but these values are peaks.", mistake: "peak-for-effective", work: [eff ? `½ × ${num(I)}² × ${R} = ${num(P / 2)} W` : `${num(I)}² × ${R} = ${num(2 * P)} W`] },
        { value: (eff ? 1 : 0.5) * (V / (R + X)) ** 2 * R, why: `You added ${R} and ${X} like ordinary numbers. They're out of step, so the length is ${Z} Ω.`, mistake: "added-ohms", work: [`${num(V)} ÷ ${R + X} = ${num(V / (R + X), 4)} A`, `${half}${num(V / (R + X), 4)}² × ${R} = ${num((eff ? 1 : 0.5) * (V / (R + X)) ** 2 * R)} W`] },
      ],
      solution: [`The length of Z is √(${R}² + ${X}²) = ${Z} Ω.`, `So the current has ${eff ? "an effective value" : "a peak"} of ${num(V)} ÷ ${Z} = ${num(I)} A.`, `The coil only borrows energy. The resistance uses ${eff ? "I² R" : "½ I₀² R"} = ${half}${num(I)}² × ${R} = ${num(P)} W.`, `You can also do it with cos θ, which is ${R} ÷ ${Z} = ${num(R / Z)}. Then ${half}${num(V)} × ${num(I)} × ${num(R / Z)} = ${num(P)} W.`],
      sense: `Without the coil it would be ${num(((eff ? 1 : 0.5) * V * V) / R)} W. The coil holds the current back without wasting anything.`,
      proof: () => { const top = eff ? V * sqrt(2) : V, i = solve((q) => q * rowOfThree(R, X, 0) - top, 0, 1000); return mean((t) => i * cos(t) * (R * i * cos(t) - X * i * sin(t))); },
    });
  }
  const [thing, amps] = r.pick([["A washing machine", [1.5, 2, 3, 4]], ["A pump", [2, 3, 4, 5, 8]], ["A circular saw", [5, 6, 8, 10]], ["A refrigerator", [0.8, 1, 1.5, 2]], ["A fan", [0.2, 0.4, 0.5, 0.8]], ["An air conditioner", [4, 5, 8, 10]]] as const);
  const V = r.pick([120, 230]), I = r.pick(amps), c = r.pick([0.6, 0.7, 0.75, 0.8, 0.85]), P = V * I * c;
  if (kind === 2) {
    const hours = r.pick([1, 2, 3, 5, 8, 10]), energy = (P * hours) / 1000, long = r.chance(0.5);
    return asked(r, long ? "kilowatt-hours" : "W", `These are effective values, so there's no ½. But the two are out of step.`, {
      question: `${thing} draws ${num(I)} A from ${an(V)} V supply. Both are effective values. The current lags behind the voltage, and cos θ is ${c}. ${long ? `How much energy does it use in ${hours === 1 ? "one hour" : `${hours} hours`}, in kilowatt-hours?` : "How much power does it use on average?"}`,
      right: { value: long ? energy : P, why: `${V} × ${num(I)} × ${c} = ${num(P)} W.${long ? ` In ${hours === 1 ? "an hour" : `${hours} hours`}, that's ${num(energy)} kilowatt-hours.` : ""}` },
      wrong: [
        { value: long ? energy / c : V * I, why: "You multiplied volts by amperes as if they were in step. Part of that energy goes back to the supply in every cycle.", mistake: "ohms-eat-power", work: [`${V} × ${num(I)} = ${num(V * I)} W`, ...(long ? [`${num(V * I)} × ${hours} ÷ 1000 = ${num(energy / c)}`] : [])] },
        { value: (long ? energy : P) / 2, why: "The ½ goes with peak values. Effective values already include it.", mistake: "peak-for-effective", work: [`½ × ${V} × ${num(I)} × ${c} = ${num(P / 2)} W`, ...(long ? [`${num(P / 2)} × ${hours} ÷ 1000 = ${num(energy / 2)}`] : [])] },
        { value: long ? energy / c / c : (V * I) / c, why: "You divided by the cosine. Out of step, the power has to get smaller, not larger.", mistake: "upside-down", work: [`${V} × ${num(I)} ÷ ${c} = ${num((V * I) / c)} W`, ...(long ? [`${num((V * I) / c)} × ${hours} ÷ 1000 = ${num(energy / c / c)}`] : [])] },
        { value: (long ? energy : P) * c, why: "You used the cosine twice. It belongs there once, for the part of the voltage that's in step with the current.", mistake: "ohms-eat-power", work: [`${V} × ${num(I)} × ${c} × ${c} = ${num(P * c)} W`, ...(long ? [`${num(P * c)} × ${hours} ÷ 1000 = ${num(energy * c)}`] : [])] },
      ],
      solution: ["For effective values, the average power is V I cos θ. The ½ is already in the two √2.", `${V} × ${num(I)} = ${num(V * I)}, and only ${c} of that is really used: ${num(P)} W.`, long ? `Over ${many(hours, "hour")} that's ${num(P * hours)} watt-hours, or ${num(energy)} kilowatt-hours.` : `The supply and the lines have to carry enough current for ${num(V * I)} W, even though only ${num(P)} W are used.`],
      sense: "This is what the power company's meter counts. It ignores the energy that comes back.",
      proof: () => { const p = mean((a) => V * sqrt(2) * cos(a) * I * sqrt(2) * cos(a - Math.acos(c))); return long ? area(() => p / 1000, 0, hours, 60) : p; },
    });
  }
  const R = P / I ** 2;
  return asked(r, "Ω", "Only the resistance uses power: P = I² R.", {
    question: `${thing} runs on ${V} V and draws ${num(I)} A, both effective. A power meter shows that it uses ${num(P)} W. Think of it as a resistance in a row with a coil. How large is the resistance?`,
    right: { value: R, why: `All the power goes into the resistance: ${num(P)} ÷ ${under(I)}² = ${num(R)} Ω.` },
    wrong: [
      { value: V / I, why: "That's the length of Z, all the ohms together. Some of them belong to the coil and use no power.", mistake: "ohms-eat-power", work: [`${V} ÷ ${under(I)} = ${num(V / I)} Ω`] },
      { value: (V * V) / P, why: `You put all ${V} V on the resistance. But the coil takes part of the voltage.`, mistake: "wrong-volts", work: [`${V}² ÷ ${under(P)} = ${num((V * V) / P)} Ω`] },
      { value: P / I, why: "Watts divided by amperes are volts, in this case the part of the voltage in step. Divide by the current once more.", mistake: "stopped-early", work: [`${num(P)} ÷ ${under(I)} = ${num(P / I)}`] },
      { value: sqrt((V / I) ** 2 - R * R), why: "That's the other side of the triangle, the ohms of the coil. They use no power.", mistake: "stopped-early", work: [`√(${num(V / I, 4)}² − ${num(R, 4)}²) = ${num(sqrt((V / I) ** 2 - R * R))} Ω`] },
    ],
    solution: ["The coil gives back all the energy it takes, so the power meter shows only the resistance.", `P = I² R for effective values, so R = ${num(P)} ÷ ${under(I * I)} = ${num(R)} Ω.`, `All the ohms together are ${V} ÷ ${under(I)} = ${num(V / I)}. The coil accounts for the rest, at a right angle.`],
    sense: `It has to be less than ${num(V / I)} Ω, because it's only one side of the triangle.`,
    proof: () => solve((x) => mean((a) => x * (I * sqrt(2) * cos(a)) ** 2) - P, 0, 1e4),
  });
}

function follow3(r: Random): Made | null {
  const kind = r.int(0, 3);
  if (kind <= 1) {
    const V = r.pick([12, 18, 24, 30, 40]), I = r.pick([0.5, 0.8, 1, 1.5, 2, 2.5, 3]), R = r.pick([4, 8]), top = r.pick([4, 6, 8, 10, 12, 16, 20]), out = (top * top) / (2 * R), all = V * I, heat = all - out, tiny = r.pick([0.001, 0.002, 0.005]);
    if (top > 0.6 * V || heat < 0.25 * all || heat > 0.85 * all || abs(heat - out) < 0.08 * all) return null;
    const share = r.chance(0.35);
    return asked(r, share ? "%" : "W", "Keep accounts. What comes in, and through which wires? What goes out, and how?", {
      question: `An amplifier takes a steady ${num(I)} A from ${an(V)} V supply. The input signal brings in ${num(tiny)} W. At a loudspeaker of ${R} Ω, the voltage swings with a peak of ${top} V. ${share ? "What share of the power from the supply reaches the loudspeaker, in percent?" : "How much heat does the amplifier itself make, in watts?"}`,
      right: { value: share ? (100 * out) / all : heat, why: `The supply brings in ${V} × ${num(I)} = ${num(all)} W, and the loudspeaker gets ½ × ${top}² ÷ ${R} = ${num(out)} W. ${share ? `That's ${num((100 * out) / all)}%.` : `The rest, ${num(heat)} W, is heat.`}` },
      wrong: share ? [
        { value: (200 * out) / all, why: `You left out the ½. The ${top} V are a peak.`, mistake: "peak-for-effective", work: [`${top}² ÷ ${R} = ${num(2 * out)} W`, `${num(2 * out)} ÷ ${under(all)} = ${num((2 * out) / all)}, or ${num((200 * out) / all)}%`] },
        { value: (100 * heat) / all, why: "That's the share that turns into heat inside.", mistake: "stopped-early", work: [`${num(all)} − ${num(out)} = ${num(heat)} W`, `${num(heat)} ÷ ${under(all)} = ${num(heat / all)}, or ${num((100 * heat) / all)}%`] },
        { value: (100 * out) / tiny, why: "You compared the loudspeaker with the input signal. The signal only does the steering. The power comes from the supply.", mistake: "forgot-supply", work: [`${num(out)} ÷ ${under(tiny)} = ${num(out / tiny)}, or ${num((100 * out) / tiny)}%`] },
      ] : [
        { value: all - 2 * out, why: `You left out the ½ at the loudspeaker. The ${top} V are a peak.`, mistake: "peak-for-effective", work: [`${top}² ÷ ${R} = ${num(2 * out)} W`, `${num(all)} − ${num(2 * out)} = ${num(all - 2 * out)} W`] },
        { value: out, why: "That's what the loudspeaker gets. The question is about what stays behind as heat.", mistake: "stopped-early", work: [`½ × ${top}² ÷ ${R} = ${num(out)} W`] },
        { value: out - tiny, why: "You compared only the two signals. But the supply pays for the larger one, and for the heat too.", mistake: "forgot-supply", work: [`${num(out)} − ${num(tiny)} = ${num(out - tiny)} W`] },
        { value: all, why: "That's everything that comes in from the supply. Part of it goes on to the loudspeaker.", mistake: "stopped-early", work: [`${V} × ${num(I)} = ${num(all)} W`] },
      ].filter((w) => w.value > 0),
      solution: [`The supply brings in ${V} × ${num(I)} = ${num(all)} W. The signal brings in ${num(tiny)} W, which is too little to matter.`, `At the loudspeaker, a peak of ${top} V drives a peak of ${top} ÷ ${R} = ${num(top / R)} A. On average that's ½ × ${top} × ${num(top / R)} = ${num(out)} W.`, share ? `The share is ${num(out)} ÷ ${under(all)} = ${num(out / all)}, or ${num((100 * out) / all)}%.` : `Whatever doesn't go out to the loudspeaker stays behind as heat: ${num(all)} − ${num(out)} = ${num(heat)} W.`],
      sense: share ? "The rest warms up the amplifier. That's why it has metal fins." : `The loudspeaker gets ${num(out / tiny)} times the power of the signal. The amplifier didn't make any of it. The supply paid for everything.`,
      proof: () => { const load = mean((a) => (top * cos(a)) ** 2 / R); return share ? (100 * load) / (V * I) : solve((h) => V * I - load - h, 0, 1000); },
    });
  }
  if (kind === 2) {
    const V = r.pick([230, 400, 1000, 10000]), c = r.pick([0.5, 0.6, 0.7, 0.8]), I = r.pick([20, 30, 40, 50, 60, 80]), P = V * I * c, R = r.pick([0.1, 0.2, 0.25, 0.5]), loss = I * I * R;
    if (loss > 0.12 * P) return null;
    return asked(r, "W", "The line has to carry the whole current, including the part that's out of step. How large is it?", {
      question: `A workshop full of motors uses ${num(P)} W at ${num(V)} V, with cos θ = ${c}. The line that brings the current has ${num(R)} Ω. All values are effective. How much power is lost in the line?`,
      right: { value: loss, why: `The current is ${num(P)} ÷ (${num(V)} × ${c}) = ${I} A, and ${I}² × ${num(R)} = ${num(loss)} W.` },
      wrong: [
        { value: loss * c * c, why: "You divided watts by volts to get the current. That works only when the two are in step. Here the same power takes a larger current.", mistake: "ohms-eat-power", work: [`${num(P)} ÷ ${under(V)} = ${num(I * c)} A`, `${num(I * c)}² × ${num(R)} = ${num(loss * c * c)} W`] },
        { value: loss * c, why: "You used the cosine for the loss too. But the line is a plain resistor, so its current and its own voltage are in step.", mistake: "ohms-eat-power", work: [`${I}² × ${num(R)} × ${c} = ${num(loss * c)} W`] },
        { value: loss / 2, why: "The ½ goes with peak values, and these are effective.", mistake: "peak-for-effective", work: [`½ × ${I}² × ${num(R)} = ${num(loss / 2)} W`] },
        { value: I * R, why: "That's how many volts the line uses up. To get the power, multiply by the current once more.", mistake: "stopped-early", work: [`${I} × ${num(R)} = ${num(I * R)} V`] },
      ],
      solution: ["For the workshop, P = V I cos θ.", `So the current is ${num(P)} ÷ (${num(V)} × ${c}) = ${I} A.`, "The line is a resistor that carries all of this current, so its loss is I² R.", `${I}² × ${num(R)} = ${num(loss)} W.`],
      sense: `With cos θ = 1, the same power would need only ${num(I * c)} A, and the line would lose ${num(loss * c * c)} W. That's what capacitors next to the motors are for.`,
      proof: () => { const top = solve((i) => mean((a) => V * sqrt(2) * cos(a) * i * cos(a - Math.acos(c))) - P, 0, 1000); return mean((a) => R * (top * cos(a)) ** 2); },
    });
  }
  const [a, b, c] = r.pick(TRIPLES.filter((t) => t[2] <= 25)), m = r.pick([1, 2, 4]), [R, X, Z] = [a * m, b * m, c * m], I = r.pick([1, 2, 3, 4, 5]), V = I * Z;
  if (V < 40 || V > 260) return null;
  return asked(r, "A", "The part of the current that's out of step doesn't have to come through the line. The capacitor can supply it.", {
    question: `A motor acts like ${R} Ω in a row with ${X} Ω of coil. At an effective voltage of ${num(V)} V it draws ${I} A. Next to it you connect a capacitor that takes just as much out-of-step current as the motor, but early where the motor's is late. What current does the line have to bring now?`,
    right: { value: (I * R) / Z, why: `Only the part in step is left: ${I} × ${R} ÷ ${Z} = ${num((I * R) / Z)} A.` },
    wrong: [
      { value: I, why: `The motor still draws its ${I} A. But part of it now runs back and forth between the motor and the capacitor instead of through the line.`, mistake: "wrong-paths" },
      { value: I + (I * X) / Z, why: "You added the capacitor's current. But it runs opposite to the motor's out-of-step part, so the two cancel.", mistake: "lost-sign", work: [`${I} + ${num((I * X) / Z)} = ${num(I + (I * X) / Z)} A`] },
      { value: (I * X) / Z, why: "That's the part out of step, which the capacitor takes over.", mistake: "stopped-early", work: [`${I} × ${X} ÷ ${Z} = ${num((I * X) / Z)} A`] },
    ],
    solution: [`The motor's arrow goes ${R} across and ${X} up, and it's ${Z} long. So cos θ = ${R} ÷ ${Z} = ${num(R / Z)}.`, `Of its ${I} A, ${num((I * R) / Z)} A are in step with the voltage, and ${num((I * X) / Z)} A are a quarter cycle late.`, `The capacitor takes ${num((I * X) / Z)} A a quarter cycle early. The two are always opposite, so they cancel at the joint.`, `The line brings only what's in step: ${num((I * R) / Z)} A.`],
    sense: `The power is the same as before, ${num((V * I * R) / Z)} W. But now the line delivers it with the smallest current that can do it.`,
    proof: () => { const th = atan2(X, R); return peak((t) => I * cos(t - th) + ((I * X) / Z) * cos(t + PI / 2)); },
  });
}

// ---------------------------------------------------------------- 7. The ladder with no end

/** Ladders of resistors with a round answer: along the top, in the rungs, at the front. None has rungs of twice the top, for there the front has just the ohms of a rung. */
const LADDERS = [[2, 12, 6], [1, 6, 3], [1, 12, 4], [4, 3, 6], [3, 18, 9], [6, 4.5, 9], [2, 24, 8], [4, 15, 10], [5, 30, 15], [9, 4, 12], [8, 6, 12], [2, 40, 10], [1, 20, 5], [1, 30, 6], [4, 24, 12], [2, 60, 12], [6, 36, 18], [3, 60, 15], [5, 60, 20], [1, 56, 8], [2, 7.5, 5], [3, 36, 12], [8, 30, 20], [9, 10, 15], [12, 9, 18], [10, 7.5, 15], [4, 80, 20], [5, 100, 25], [6, 22.5, 15], [12, 45, 30]] as const;

const endless: Idea = {
  id: "endless-ladder", name: "The ladder with no end",
  spot: "The same section repeats forever, and you want one number for the whole thing: its ohms, its current, or where its energy goes.",
  teach: [
    "Stand between two mirrors that face each other, and you see a row of rooms that never ends. Take away the nearest room and look again. The row still never ends, and it looks exactly the same. That's the whole trick with the ladder. It doesn't change when you take off its first section or put one more in front.",
    "You can watch the number settle. Say the pieces along the top have 2 Ω and the rungs 4 Ω. Guess any number for the rest of the ladder, like 1 Ω. One section in front of it makes 2 + (4 beside 1) = 2.8 Ω. One more makes 3.65, then 3.91, then 3.98. Start with 100 instead, and you come down to the same place. It's 4, the only number that a new section doesn't change.",
    "So you don't have to add up anything. You just ask which number stays the same: Z = Z₁ + (Z₂ beside Z). For 4 that's 2 + (4 beside 4) = 2 + 2.",
    "With coils and capacitors, something new happens. Below the limit the ladder takes in energy all the time, even though none of its parts uses any up. The energy moves on from section to section, and there's no end where it could turn around.",
  ],
  plan: [
    "Name the pieces: Z₁ along the top, Z₂ in the rungs.",
    "Write down that one more section changes nothing: Z = Z₁ + Z₂ Z/(Z₂ + Z).",
    "Solve it: Z = Z₁/2 + √(Z₁²/4 + Z₁ Z₂).",
    "Check it: put a rung beside your Z and add Z₁, and you should get Z again.",
  ],
  say: {
    ask: "How can infinitely many resistors have only 4 ohms together? Shouldn't they add up to something infinite?",
    points: ["They aren't all in one row", "Each rung is another way back", "Less and less current gets to the deeper sections", "One more section in front doesn't change the number"],
    model: "They would add up forever if they were all in one row. But after every piece there's a rung, and part of the current takes that shortcut back. So less and less current gets to the deeper sections, and they matter less and less. That's why the whole thing settles on a number. I can even find it, because it's the one that doesn't change when I put one more section in front.",
  },
  step: "A ladder with no end",
  before: { lesson: "algebra", what: "how to solve an equation where the unknown is squared" },
  make: (r, level): Made | null => tidy(level === 1 ? endless1(r) : level === 2 ? endless2(r) : endless3(r)),
};

function endless1(r: Random): Made | null {
  const kind = r.int(0, 2), [a0, b0, z0] = r.pick(LADDERS), k = r.pick([1, 1, 2, 5, 10]), [A, B, Z] = [a0 * k, b0 * k, z0 * k];
  if (kind === 0) {
    const added = r.chance(0.6);
    return {
      question: `An endless ladder of resistors has ${num(A)} Ω in each piece along the top and ${num(B)} Ω in each rung. At the front you measure ${num(Z)} Ω. Now you ${added ? "put one more section of the same kind in front" : "cut off the first section, which is one piece of the top and one rung"}. What do you measure then?`,
      right: { text: `${num(Z)} Ω, as before`, value: Z, why: "It's still an endless ladder made of the same sections, so it has the same number." },
      wrong: [
        added ? { text: `${num(Z + A + B)} Ω`, value: Z + A + B, why: `You added ${num(A)} and ${num(B)}. But a new rung is a second path for the current, so it lowers the ohms instead of raising them.`, mistake: "cut-short", work: [`${num(Z)} + ${num(A)} + ${num(B)} = ${num(Z + A + B)} Ω`] } : { text: `${num(Z - A)} Ω`, value: Z - A, why: `You took away the ${num(A)} Ω. But the rung is gone too, and it had been lowering the ohms by just as much.`, mistake: "cut-short", work: [`${num(Z)} − ${num(A)} = ${num(Z - A)} Ω`] },
        { text: added ? "A little less, because the current has one more path" : "A little more, because the current has one path less", value: "bit", why: "With a ladder of two or three sections, it would change a little. But this one has infinitely many, before and after.", mistake: "cut-short" },
        { text: "You can't know that without adding up all the sections", value: "unknown", why: "You can. Compare the new ladder with the old one, section by section, and there's no difference at all.", mistake: "cut-short" },
      ],
      solution: ["There were infinitely many sections before, and there still are, all of them alike.", `So it's the same ladder, and it has ${num(Z)} Ω.`, `To check it, a rung beside the ladder is ${num(B)} × ${num(Z)} ÷ ${under(B + Z)} = ${num(side(B, Z))} Ω. With ${num(A)} Ω in front of that, it's ${num(Z)} again.`],
      sense: "The whole formula for the ladder grows out of this one thought.",
      proof: () => (added ? A + side(B, front(A, B)) : front(A, B)),
    };
  }
  if (kind === 1) return asked(r, "Ω", "First combine the rung with the rest. Then add the piece along the top in front of them.", {
    question: `A long ladder of resistors goes on behind a wall. From there on it acts like ${num(Z)} Ω. In front of it you build one more section, with a rung of ${num(B)} Ω across the two wires and then ${num(A)} Ω along the top. What do you measure at the new front?`,
    right: { value: Z, why: `The rung and the rest side by side make ${num(side(B, Z))} Ω, and with ${num(A)} Ω in a row that's ${num(Z)} Ω.` },
    wrong: [
      { value: A + B + Z, why: "You put all three in one row. But after the first piece the current has two paths: down the rung, or on into the ladder.", mistake: "wrong-paths", work: [`${num(A)} + ${num(B)} + ${num(Z)} = ${num(A + B + Z)} Ω`] },
      { value: side(B, Z), why: `That's the rung beside the rest. You still have to add the ${num(A)} Ω along the top.`, mistake: "stopped-early", work: [`${num(B)} × ${num(Z)} ÷ ${under(B + Z)} = ${num(side(B, Z))} Ω`] },
      { value: A + B, why: `You stopped at the rung. But part of the current goes on into the ${num(Z)} Ω behind it.`, mistake: "cut-short", work: [`${num(A)} + ${num(B)} = ${num(A + B)} Ω`] },
    ],
    solution: [`After the piece along the top, the current has two paths: ${num(B)} Ω down the rung, or ${num(Z)} Ω on into the ladder.`, `Side by side they make ${num(B)} × ${num(Z)} ÷ ${under(B + Z)} = ${num(side(B, Z))} Ω.`, `The ${num(A)} Ω are in a row with that, which makes ${num(Z)} Ω.`],
    sense: "The number hasn't changed. You could go on building like this forever, and it would stay the same.",
    proof: () => { const i = solve((x) => x * A + solve((u) => u / B + u / Z - x, 0, 1e5) - 1, 0, 10); return 1 / i; },
  });
  const I = r.pick([0.5, 1, 2, 3]), V = Z * I, U = V - A * I;
  return asked(r, "V", "How much current goes in at the front? All of it goes through the first piece along the top.", {
    question: `An endless ladder of resistors acts like ${num(Z)} Ω at its front. You put ${num(V)} V on it. Each piece along the top has ${num(A)} Ω. What voltage is left at the first rung?`,
    right: { value: U, why: `The current is ${num(V)} ÷ ${under(Z)} = ${num(I)} A, and the first piece uses up ${num(A)} × ${num(I)} = ${num(A * I)} V. So ${num(U)} V are left.` },
    wrong: [
      { value: A * I, why: "That's what the first piece uses up. The rung gets the rest.", mistake: "stopped-early", work: [`${num(A)} × ${num(I)} = ${num(A * I)} V`] },
      { value: V, why: "The current has to get through the first piece along the top before it reaches the rung, and that uses up some volts.", mistake: "wrong-volts" },
      { value: (V * B) / (A + B), why: `You left out everything after the first rung. It draws current too, so you lose more than you thought in the first ${num(A)} Ω.`, mistake: "cut-short", work: [`${num(V)} × ${num(B)} ÷ ${under(A + B)} = ${num((V * B) / (A + B))} V`] },
    ],
    solution: [`From outside, the whole ladder is one resistor of ${num(Z)} Ω. So ${num(V)} ÷ ${under(Z)} = ${num(I)} A go in.`, `All of that current goes through the first piece, which uses up ${num(A)} × ${num(I)} = ${num(A * I)} V.`, `That leaves ${num(V)} − ${num(A * I)} = ${num(U)} V at the rung.`],
    sense: `That's ${num(U / V)} of what came in. The next section does the same with what's left.`,
    proof: () => { const rest = side(B, front(A, B)); return (V * rest) / (A + rest); },
  });
}

function endless2(r: Random): Made | null {
  const [a0, b0, z0] = r.pick(LADDERS), k = r.pick([1, 1, 1, 2, 0.5, 10]), [A, B, Z] = [a0 * k, b0 * k, z0 * k], root = Z - A / 2, kind = r.int(0, 2), I = r.pick([0.2, 0.5, 2, 3, 4]), V = Z * I;
  const plain = `An endless ladder is made of resistors: ${num(A)} Ω in each piece along the top, ${num(B)} Ω in each rung`;
  // A wire does not have a hundred ohms from post to post.
  const story = k > 2 || A > 12 ? plain : r.pick([
    plain,
    `In an endless cable, the thin inner wire has ${num(A)} Ω in each stretch, and the thick outer one has almost none. After each stretch, some current leaks across through ${num(B)} Ω of poor insulation`,
    `A rusty fence wire goes on forever, with ${num(A)} Ω from post to post. At each post, current leaks through ${num(B)} Ω into the ground, which conducts very well`,
    `An endless row of small lamps is connected between two wires. Each lamp has ${num(B)} Ω. The upper wire has ${num(A)} Ω from lamp to lamp, and also in front of the first one. The lower wire is so thick that you can ignore it`,
  ]);
  const wrong = (flow: boolean): Made["wrong"] => {
    const all: [number, string, string, string[]][] = [
      [A + B, "You stopped after the first section. But at the first rung, part of the current goes on into the rest of the ladder.", "cut-short", [`${num(A)} + ${num(B)} = ${num(A + B)} Ω`]],
      [root, `You left out the ${num(A / 2)} Ω in front of the root.`, "stopped-early", [`√(${num((A * A) / 4)} + ${num(A * B)}) = ${num(root)} Ω`]],
      [A + side(B, B), "You put a second rung after the first and ended the ladder there. But it goes on forever.", "cut-short", [`${num(A)} + ${num(B / 2)} = ${num(A + B / 2)} Ω`]],
      [sqrt(A * B), "You multiplied the two and took the root. That's close when the pieces along the top are small, but half of one still counts, in front and under the root.", "stopped-early", [`√(${num(A)} × ${num(B)}) = ${num(sqrt(A * B))} Ω`]],
    ];
    return all.map(([value, why, mistake, work]) => (flow ? { value: V / value, why, mistake, work: [...work, `${num(V)} ÷ ${under(value)} = ${num(V / value)} A`] } : { value, why, mistake, work }));
  };
  const solution = ["One more section in front can't change the number, so Z = Z₁ + Z₂ Z/(Z₂ + Z).", "Multiply out and you get Z² − Z₁ Z − Z₁ Z₂ = 0. Its positive solution is Z = Z₁/2 + √(Z₁²/4 + Z₁ Z₂).", `Z₁/2 is ${num(A / 2)}. Under the root you have ${num((A * A) / 4)} + ${num(A)} × ${num(B)} = ${num(root * root)}, and its root is ${num(root)}.`, `Z = ${num(A / 2)} + ${num(root)} = ${num(Z)} Ω.`];
  const check = `Check: the rung of ${num(B)} Ω beside ${num(Z)} Ω makes ${num(side(B, Z))} Ω. Put ${num(A)} Ω in front of that, and you're back to ${num(Z)}.`;
  if (kind <= 1) return asked(r, "Ω", `Z₁/2 = ${num(A / 2)}. Under the root: ${num((A * A) / 4)} + ${num(A)} × ${num(B)}.`, {
    question: `${story}. How many ohms do you measure at the front, between the ${story.includes("fence") ? "wire and the ground" : "two wires"}?`,
    right: { value: Z, why: `${num(A / 2)} + √(${num((A * A) / 4)} + ${num(A * B)}) = ${num(A / 2)} + ${num(root)} = ${num(Z)} Ω.` }, wrong: wrong(false), solution, sense: check, proof: () => front(A, B),
  });
  return asked(r, "A", "First find one number for the whole ladder. Then you can treat it as a single resistor.", {
    question: `${story}. You connect ${num(V)} V at the front. What current flows in?`,
    right: { value: I, why: `The whole ladder acts like ${num(A / 2)} + √(${num((A * A) / 4)} + ${num(A * B)}) = ${num(Z)} Ω, and ${num(V)} ÷ ${under(Z)} = ${num(I)} A.` }, wrong: wrong(true),
    solution: [...solution, `${num(V)} ÷ ${under(Z)} = ${num(I)} A.`], sense: check, proof: () => V / front(A, B),
  });
}

function endless3(r: Random): Made | null {
  const kind = r.int(0, 5);
  if (kind <= 1) {
    const [a0, b0, z0] = r.pick(LADDERS), k = r.pick([1, 2, 5]), [A, B, Z] = [a0 * k, b0 * k, z0 * k], q = (Z - A) / Z, n = r.pick([2, 3, 4]), V = r.pick([12, 24, 27, 32, 36, 48, 54, 64, 81, 100, 120]), U = V * q ** n;
    if (U < 0.02 * V || q > 0.93 || !Number.isInteger(Math.round(V * q * 1e6) / 1e4)) return null;
    return asked(r, "V", "Find the number for the whole ladder. Then ask what share of the voltage gets past one section.", {
      question: `In an endless ladder, each piece along the top has ${num(A)} Ω and each rung ${num(B)} Ω. You put ${V} V on the front. What voltage do you find at the ${["", "", "second", "third", "fourth"][n]} rung?`,
      right: { value: U, why: `The ladder has ${num(Z)} Ω, so each section lets ${num(Z - A)} of ${num(Z)} parts through. After ${n} sections that's ${V} × ${num(q)}${n === 2 ? "²" : n === 3 ? "³" : "⁴"} = ${num(U)} V.` },
      wrong: [
        { value: V * q, why: "That's the voltage at the first rung. Every section after that takes its share too.", mistake: "stopped-early", work: [`${V} × ${num(q)} = ${num(V * q)} V`] },
        { value: V - n * (V - V * q), why: `You took away the same ${num(V - V * q)} V for each section. But each section takes the same share of whatever still arrives, and that keeps shrinking.`, mistake: "adds-not-multiplies", work: [`${V} − ${n} × ${num(V - V * q)} = ${num(V - n * (V - V * q))} V`] },
        { value: V * (B / (A + B)) ** n, why: "You ended the ladder after every rung. But the rest of it draws current too, so more is lost along the way.", mistake: "cut-short", work: [`${num(B)} ÷ ${under(A + B)} = ${num(B / (A + B))}`, `${V} × ${num(B / (A + B))}${n === 2 ? "²" : n === 3 ? "³" : "⁴"} = ${num(V * (B / (A + B)) ** n)} V`] },
      ].filter((w) => w.value > 0),
      solution: [
        `The whole ladder has ${num(A / 2)} + √(${num((A * A) / 4)} + ${num(A * B)}) = ${num(Z)} Ω.`,
        `Out of every ${num(Z)} volts at the front, the first piece along the top uses up ${num(A)}. So ${num(Z - A)} of ${num(Z)} parts of the voltage are left at the first rung.`,
        "Behind each rung there's the same endless ladder again, so every section lets the same share through.",
        `${V} × ${num(q)}${n === 2 ? "²" : n === 3 ? "³" : "⁴"} = ${num(U)} V.`,
      ],
      sense: "It shrinks by a fixed factor each time. So it never reaches zero, but before long there's very little left.",
      proof: () => { let v = V, i = V / front(A, B); for (let s = 0; s < n; s++) { v -= A * i; i -= v / B; } return v; },
    });
  }
  if (kind === 2) {
    const [a0, b0, z0] = r.pick(LADDERS), k = r.pick([1, 2, 10, 0.5]), [A, B, Z] = [a0 * k, b0 * k, z0 * k], n = r.pick([5, 8, 10, 12, 20]);
    return asked(r, "Ω", "In the endless ladder, what does the first section have behind it?", {
      question: `You want to imitate an endless ladder with ${num(A)} Ω along the top and ${num(B)} Ω in the rungs, but you only have parts for ${n} sections. So you close the far end, after the last rung, with one resistor. How many ohms does it need so that nobody at the front can tell the difference?`,
      right: { value: Z, why: `An endless ladder would go on after the last rung, and that part acts like ${num(Z)} Ω. So a resistor of ${num(Z)} Ω can stand in for all the missing sections.` },
      wrong: [
        { value: B, why: "That's just one more rung, so the ladder still ends too soon. The resistor has to stand in for all the missing sections.", mistake: "cut-short" },
        { value: n * Z, why: "The number of sections doesn't matter. Seen from the front, each section just passes on the same number.", mistake: "adds-not-multiplies", work: [`${n} × ${num(Z)} = ${num(n * Z)} Ω`] },
        { value: Z - A / 2, why: `You left out the ${num(A / 2)} Ω in front of the root.`, mistake: "stopped-early", work: [`√(${num((A * A) / 4)} + ${num(A * B)}) = ${num(Z - A / 2)} Ω`] },
      ],
      solution: ["In the endless ladder, what comes after any rung is another endless ladder.", `That ladder has ${num(A / 2)} + √(${num((A * A) / 4)} + ${num(A * B)}) = ${num(Z)} Ω.`, `Put a resistor of ${num(Z)} Ω there. The last section turns it into ${num(Z)} Ω again, and so does every section before it, all the way to the front.`],
      sense: "Signal cables are closed off with a resistor at the end in the same way, so that nothing comes back.",
      proof: () => { const seen = (x: number) => { let z = x; for (let i = 0; i < 3; i++) z = A + side(B, z); return z; }; return solve((x) => seen(x) - x, 0.001, 1000 * Z); },
    });
  }
  const [a, b, c] = r.pick(TRIPLES), m = c <= 20 ? r.pick([1, 2, 5, 10]) : r.pick([1, 2]), [S, half, line] = [a * m, b * m, c * m], V = r.pick([10, 12, 20, 24, 30, 40, 50, 60, 100]);
  if (kind <= 4) {
    const P = (V * V) / S;
    if (P > 2000 || P < 0.5) return null;
    return asked(r, "W", "Below the limit, the ladder is a resistance. Find it, and then the power is V² divided by those ohms.", {
      question: `An endless ladder of perfect coils and capacitors begins with half a coil. Its √(L/C) is ${line} Ω. You drive it with an effective voltage of ${V} V at a frequency where ω L/2 is ${half} Ω. How much power does it take in?`,
      right: { value: P, why: `The ladder acts like a resistance of √(${line}² − ${half}²) = ${S} Ω. So it takes in ${V}² ÷ ${S} = ${num(P)} W and passes it on forever.` },
      wrong: [
        { value: (V * V) / line, why: `You used √(L/C) alone. That works for very slow swings. At this frequency, ω L/2 matters too.`, mistake: "fixed-ohms", work: [`${V}² ÷ ${line} = ${num((V * V) / line)} W`] },
        { value: (V * V) / hypot(line, half), why: "You added the squares. Under the root, the second one is subtracted, because i² is −1.", mistake: "lost-sign", work: [`√(${line}² + ${half}²) = ${num(hypot(line, half))} Ω`, `${V}² ÷ ${num(hypot(line, half))} = ${num((V * V) / hypot(line, half))} W`] },
        { value: V / S, why: "That's the current in amperes. The power is the voltage times this current.", mistake: "stopped-early", work: [`${V} ÷ ${S} = ${num(V / S)} A`] },
      ],
      solution: [
        `With half a coil in front, Z = √(L/C − ω² L²/4) = √(${line}² − ${half}²) = ${S} Ω.`,
        "This is a real number. So voltage and current are in step, and the ladder takes in energy all the time.",
        `P = V²/Z = ${V}² ÷ ${S} = ${num(P)} W.`,
        "No part makes heat. The energy moves on from section to section, and there's no end where it could turn around.",
      ],
      sense: "If the ladder ended with nothing connected there, the average power would be zero, because everything would come back.",
      // Give every coil a trace of resistance, as real ones have, and build a long ladder up from its far end.
      proof: () => { const [x, y] = lcFront(line, half, 0.004 * S, 6000); return (V * V * x) / (x * x + (y - half) ** 2); },
    });
  }
  const n = r.pick([3, 10, 50, 200, 1000]), endlessOne = r.chance(0.5), who = r.pick(PEOPLE);
  return {
    question: endlessOne
      ? `${who} drives an endless ladder of perfect coils and capacitors with ${V} V, far below its limit, where it acts like ${line} Ω. The meter shows a steady ${num((V * V) / line)} W going in, day after day, but no part gets warm. What happens to the energy?`
      : `${who} builds a ladder of ${num(n)} sections from perfect coils and capacitors and leaves the far end open. An alternating voltage of ${V} V, far below the limit, has been driving it for hours. How much power does it take in now, on average?`,
    right: endlessOne ? { text: "It travels outward and keeps filling new sections", value: "out", why: "Each section passes on everything it gets. The front of the wave goes farther and farther, and the energy is stored in the sections behind it." } : { text: "None", value: "none", why: `Only resistance uses up energy, and there isn't any. Whatever goes in comes back from the open end, no matter how many sections there are.` },
    wrong: endlessOne ? [
      { text: "It turns into heat in the coils and capacitors", value: "heat", why: "They're perfect. Each one stores its energy for a moment and then hands all of it on.", mistake: "ohms-eat-power" },
      { text: "It comes back to the source a little later", value: "back", why: "That's true when the ladder has an end. Here there's no end where anything could turn around.", mistake: "cut-short" },
      { text: "The meter must be wrong, since nothing in it uses up energy", value: "wrong", why: "It's true that nothing in it uses up energy. But an endless ladder can store more and more, because it never fills up.", mistake: "cut-short" },
    ] : [
      { text: `${num((V * V) / line)} W, because for slow swings it acts like √(L/C)`, value: "line", why: "That's for the endless ladder. Here the energy gets to an end, turns around and comes back.", mistake: "cut-short", work: [`√(L/C) = ${line} Ω`, `${V}² ÷ ${line} = ${num((V * V) / line)} W`] },
      { text: `${num(n)} times as much as one section takes`, value: "many", why: "One perfect section takes in nothing on average, so many of them don't either.", mistake: "ohms-eat-power" },
      { text: "A little, because so many parts each use up a bit", value: "bit", why: "Perfect parts use up nothing at all. A real coil does, because its wire has resistance.", mistake: "ohms-eat-power" },
    ],
    solution: endlessOne ? ["First ask whether anything can use it up. Only resistance does, and there isn't any here.", "Then ask whether it can come back. For that it would have to reach an end, and there isn't one.", "So it keeps going outward. Every second it fills some more sections, and there are always more to come."] : ["Can anything use the energy up? Only resistance does, and there isn't any here.", "Could it leave? No, because no current can get out at the open end. The wave turns around there.", "After a while, just as much comes back as goes in. So on average the ladder takes in nothing, however many sections it has."],
    sense: endlessOne ? "A long enough cable does exactly this. Until the echo comes back, it acts like a plain resistor." : `Close the end with a resistor of ${line} Ω, and it takes in ${num((V * V) / line)} W all the time, because then there's something to absorb the energy.`,
    // Only a part across takes power. With an end there is none. A very long ladder with a trace of resistance has one.
    proof: () => (endlessOne ? (lcFront(line, 0.05 * line, 0.004 * line, 6000)[0] > 0.9 * line ? "out" : "back") : lcFront(line, 0.05 * line, 0, n)[0] === 0 ? "none" : "line"),
  };
}

// ---------------------------------------------------------------- 8. Ladders that sort frequencies

const sieve: Idea = {
  id: "sieve", name: "Ladders that sort frequencies",
  spot: "A ladder of coils and capacitors has to pass some frequencies and stop others. You're asked for a limit, for the loss in each section, or for the right filter.",
  teach: [
    "Picture a long row of people holding hands. If the first one sways slowly, the whole row sways along, one after another. If the first one shakes quickly, the second trembles a little, the third hardly at all, and the tenth feels nothing. Heavy people with loose arms can't follow a quick shake. The coils are the heavy people, and the capacitors are the loose arms.",
    "So there's a limit, ω₀ = 2/√(L C). Larger parts are slower, which brings the limit down. With 0.1 henry and 40 millionths of a farad, L C is 4 millionths, its root is 0.002, and ω₀ = 2 ÷ 0.002 = 1000. That's 159 Hz.",
    "Above the limit, each section passes on the same share of what it gets. If one section lets a fifth through, two let through a 25th and three a 125th. Below the limit nothing is lost, and each section just makes the swing a little late.",
    "Swap the parts, with capacitors along the top and coils in the rungs, and everything flips. Now slow swings are stopped and fast ones get through. For the same parts, the limit is then four times lower.",
  ],
  see: {
    demo: { plot: "lcladder" },
    guess: "At twice the limit, one section with coils along the top lets 1 part in 14 through. How much do two sections let through: 1 part in 28, or much less? Guess, then set the slider to 2 and to 3.",
    saw: "Two sections let 1 part in 194 through, and three let 1 in 2,702 through. Each section divides by the same number again, about 13.9. That's why a few sections are enough.",
  },
  plan: [
    "What's along the wire? Coils pass slow swings, capacitors pass fast ones.",
    "Find the limit. It's ω₀ = 2/√(L C) with coils along the wire, and 1/(2 √(L C)) with capacitors along the wire.",
    "For hertz, divide ω₀ by 6.283.",
    "Beyond the limit, find how many times weaker one section makes it. For n sections, multiply by that n times.",
  ],
  say: {
    ask: "Why doesn't one section of a filter stop everything above the limit, and what do more sections do?",
    points: ["One section still passes on a share, such as a tenth", "The next section gets only that tenth and passes on a tenth of it", "So the shares multiply", "Near the limit each section takes away little, so you need many"],
    model: "One section doesn't cut anything off completely. It passes on a certain share, say a tenth. The next section gets only that tenth and passes on a tenth of it, so a hundredth is left, and after three it's a thousandth. The shares multiply, so a few sections are enough. Only close to the limit, where each section takes away very little, do you need many. That's why the edge gets steeper with every section but never perfectly sharp.",
  },
  step: "A sieve for frequencies",
  before: { lesson: "resonance", what: "a coil and a capacitor as a mass and a spring" },
  make: (r, level): Made | null => tidy(level === 1 ? sieve1(r) : level === 2 ? sieve2(r) : sieve3(r)),
};

function sieve1(r: Random): Made | null {
  const kind = r.int(0, 2);
  if (kind <= 1) {
    const k = r.pick([3, 4, 5, 6, 8, 10, 12, 20]), n = r.pick([2, 3, 4]), all = k ** n;
    if (all > 50000) return null;
    const what = r.pick([`A hum is far above the limit of a filter. Each section makes it ${k} times weaker`, `One section of a filter lets 1 part in ${k} of an annoying whistle through`, `In a ladder of coils and capacitors, the voltage of a fast swing gets ${k} times smaller from one section to the next`]);
    return asked(r, "times weaker", "The second section gets only what the first one lets through.", {
      question: `${what}. How many times weaker is it after ${wordFor(n)} sections?`,
      right: { value: all, why: `Each section divides by ${k} again: ${Array(n).fill(k).join(" × ")} = ${num(all)}.` },
      wrong: [
        { value: k * n, why: `You added ${k} for each section. But the next section gets only what's left, and it divides that by ${k} again.`, mistake: "adds-not-multiplies", work: [`${n} × ${k} = ${k * n}`] },
        { value: k, why: "That's after just one section.", mistake: "stopped-early" },
        { value: k ** (n - 1), why: "You left out one section. The first one weakens it too.", mistake: "stopped-early", work: [`${Array(n - 1).fill(k).join(" × ")} = ${num(k ** (n - 1))}`] },
      ],
      solution: [`After one section, 1 part in ${k} is left.`, `The next section gets only that, and it lets 1 part in ${k} of it through. That's 1 in ${k * k}.`, ...(n > 2 ? [`Do that ${n} times in all, and 1 part in ${num(all)} is left.`] : [])],
      sense: "A few sections do a lot. That's what makes these ladders useful.",
      proof: () => { let v = 1; for (let i = 0; i < n; i++) v -= (v * (k - 1)) / k; return 1 / v; },
    });
  }
  const low = r.chance(0.5), limit = r.pick([100, 200, 300, 500, 1000, 2000]), slow = limit / r.pick([4, 5, 10]), fast = limit * r.pick([4, 5, 10]);
  const both = [`${num(slow)} Hz`, `${num(fast)} Hz`] as const;
  return {
    question: `A ladder has ${low ? "coils along the wire and capacitors across" : "capacitors along the wire and coils across"}. Its limit is ${num(limit)} Hz. You send in a swing of ${both[0]} and one of ${both[1]} together, equally strong. What comes out after many sections?`,
    right: { text: `Only the ${low ? both[0] : both[1]}`, value: low ? "slow" : "fast", why: low ? "A coil hardly resists a slow swing but chokes a fast one. So with coils along the wire, the slow one gets through." : "A capacitor stops a slow swing but passes a fast one. So with capacitors along the wire, the fast one gets through." },
    wrong: [
      { text: `Only the ${low ? both[1] : both[0]}`, value: low ? "fast" : "slow", why: `That would be the ladder with the parts swapped. ${low ? "Coils" : "Capacitors"} along the wire choke whatever is ${low ? "fast" : "slow"}.`, mistake: "coil-cap-swapped" },
      { text: "Both, each a bit weaker", value: "both", why: "Resistors would do that. Here one of the two gets through without any loss, and the other loses the same share again in every section.", mistake: "size-not-change" },
      { text: "Neither", value: "none", why: "One of them is on the good side of the limit, and perfect coils and capacitors take nothing away from it.", mistake: "ohms-eat-power" },
    ],
    solution: [`Look at what's along the wire: ${low ? "coils. They let slow swings by, and their ohms grow with the frequency" : "capacitors. They let fast swings by, and their ohms grow as the frequency drops"}.`, `The limit is ${num(limit)} Hz. In this ladder, everything ${low ? "below" : "above"} it gets through as a wave.`, `So the ${low ? both[0] : both[1]} swing comes out. The other one dies away from section to section.`],
    sense: low ? "A filter like this belongs in front of the big speaker of a loudspeaker box." : "A filter like this belongs in front of the small speaker of a loudspeaker box.",
    proof: () => {
      // Walk along the ladder, section by section, at both frequencies.
      const pass = (f: number) => (low ? runs(2 * (f / limit), -2 / (f / limit)) : runs(-2 / (f / limit), 2 * (f / limit)));
      return pass(slow) && pass(fast) ? "both" : pass(slow) ? "slow" : pass(fast) ? "fast" : "none";
    },
  };
}

function sieve2(r: Random): Made | null {
  const kind = r.int(0, 4);
  if (kind <= 1) {
    const L = r.pick([0.0002, 0.001, 0.002, 0.005, 0.01, 0.02, 0.05, 0.1, 0.2, 0.5]), C = r.pick([0.1, 0.5, 1, 2, 5, 10, 20, 50, 100, 200]), F = C * 1e-6, root = sqrt(L * F), w = 2 / root, f = w / (2 * PI);
    if (f < 15 || f > 30000) return null;
    // √(L/C) has to suit the thing: a few ohms for a loudspeaker, some hundred for a telephone line.
    const line = sqrt(L / F), what = r.pick(["A ladder", ...(line > 3 && line < 25 && f > 100 ? ["A filter in a loudspeaker box"] : line > 250 && line < 1500 && f > 1000 ? ["A filter for a telephone line"] : f < 200 ? ["A filter after a power supply"] : [])]);
    return asked(r, "Hz", "ω₀ = 2/√(L C), and f is ω₀ divided by 2π.", {
      question: `${what} has coils of ${henry(L)} along the wire and capacitors of ${farad(C)} across it. Up to what frequency f does it pass everything, in Hz?`,
      right: { value: f, why: `√(L C) = ${num(root, 4)}, so ω₀ = 2 ÷ ${under(root, 4)} = ${num(w)}, and f = ${num(w)} ÷ 6.283 = ${num(f)} Hz.` },
      wrong: [
        { value: w, why: "That's ω₀, in radians per second. For hertz, divide by 6.283.", mistake: "omega-f", work: [`2 ÷ ${under(root, 4)} = ${num(w)}`] },
        { value: f / 2, why: "You used 1/√(L C). That's where one coil and one capacitor cancel each other. In a ladder, the limit is twice as high.", mistake: "stopped-early", work: [`1 ÷ ${under(root, 4)} = ${num(1 / root)}`, `${num(1 / root)} ÷ 6.283 = ${num(f / 2)} Hz`] },
        { value: f / 4, why: "That's the limit of the ladder with the parts swapped, with capacitors along the wire.", mistake: "coil-cap-swapped", work: [`1 ÷ (2 × ${num(root, 4)}) = ${num(w / 4)}`, `${num(w / 4)} ÷ 6.283 = ${num(f / 4)} Hz`] },
        { value: 2 / (L * F) / (2 * PI), why: "The root of L C is missing. The rule is 2/√(L C).", mistake: "stopped-early", work: [`2 ÷ ${under(L * F)} = ${num(2 / (L * F))}`, `${num(2 / (L * F))} ÷ 6.283 = ${num(2 / (L * F) / (2 * PI))} Hz`] },
      ],
      solution: [`${capital(farad(C))} ${C === 1 ? "is" : "are"} ${num(F)} F. So L C = ${num(L)} × ${num(F)} = ${num(L * F)}.`, `The root of that is ${num(root, 4)}.`, `ω₀ = 2 ÷ ${under(root, 4)} = ${num(w)} radians per second.`, `One cycle is 6.283 radians, so f = ${num(w)} ÷ 6.283 = ${num(f)} Hz.`],
      sense: f > 3000 ? "The parts are small, so the limit is high. Larger parts would bring it down." : f < 150 ? "For a limit this low you need big parts, a heavy coil and a large capacitor." : `A tone of ${num(f)} Hz just gets through, and so do all lower ones. Higher ones die away.`,
      proof: () => edge((q) => q * L, (q) => -1 / (q * F), f / 20, f * 5),
    });
  }
  if (kind <= 3) {
    const [s0, a0, b0] = r.pick(TRIPLES.filter(([s, a, b]) => (b + s) / (b - s) > 2.1 && (b + s) / (b - s) < 90 && a > 0)), m = b0 < 20 ? r.pick([1, 2, 5, 10]) : 1, [s, a, b] = [s0 * m, a0 * m, b0 * m], down = (b + s) / (b - s), n = r.pick([1, 1, 2]), right = down ** n;
    return asked(r, "times", `Under the root you have ${num(a)}² − ${num(b)}², which is negative. Find s, then (s − ${b})/(s + ${b}).`, {
      question: `A ladder with coils along the wire has √(L/C) = ${a} Ω. At a certain frequency ω L/2 is ${b} Ω. ${n === 1 ? "How many times weaker does the voltage get in each section?" : "How many times weaker is the voltage after two sections?"}`,
      right: { value: right, why: `s = √(${b}² − ${a}²) = ${s}. Then α = (${s} − ${b})/(${s} + ${b}) = −${num(b - s)}/${num(b + s)}, so each section makes the voltage ${num(down)} times weaker.${n === 2 ? ` Two make it ${num(down)}² = ${num(right)} times weaker.` : ""}` },
      wrong: [
        ...(n === 2 ? [{ value: 2 * down, why: `You counted ${num(down)} for each section and added. But the second section weakens what's left, so the two multiply.`, mistake: "adds-not-multiplies", work: [`2 × ${num(down)} = ${num(2 * down)}`] }, { value: down, why: "That's for one section. The question asks about two.", mistake: "stopped-early", work: [`${num(b + s)} ÷ ${under(b - s)} = ${num(down)}`] }] : []),
        { value: (b / a) ** n, why: "You compared the two ohm values directly. That tells you how far above the limit you are, but not how much one section lets through.", mistake: "stopped-early", work: [`${b} ÷ ${a} = ${num(b / a)}`, ...(n === 2 ? [`${num(b / a)} × ${num(b / a)} = ${num((b / a) ** 2)}`] : [])] },
        { value: ((b + hypot(a, b)) / (hypot(a, b) - b)) ** n, why: "You added the two squares under the root. The second one is subtracted, because i² is −1.", mistake: "lost-sign", work: [`√(${a}² + ${b}²) = ${num(hypot(a, b), 5)}`, `(${num(hypot(a, b), 5)} + ${b}) ÷ (${num(hypot(a, b), 5)} − ${b}) = ${num((b + hypot(a, b)) / (hypot(a, b) - b), 4)}`, ...(n === 2 ? [`${num((b + hypot(a, b)) / (hypot(a, b) - b), 4)}² = ${num(((b + hypot(a, b)) / (hypot(a, b) - b)) ** 2)}`] : [])] },
        { value: b - s, why: `That's the top of the fraction. You still have to compare it with the bottom, ${num(b + s)}.`, mistake: "stopped-early", work: [`${b} − ${s} = ${num(b - s)}`] },
      ].filter((w) => w.value > 1.05),
      solution: [`Under the root you have L/C − ω² L²/4 = ${num(a * a)} − ${num(b * b)} = −${num(s * s)}. It's negative, so we're above the limit, and s = ${s}.`, `α = (s − ω L/2)/(s + ω L/2) = (${s} − ${b})/(${s} + ${b}) = −${num(b - s)}/${num(b + s)}.`, `The size of that is 1/${num(down)}. So each section makes the voltage ${num(down)} times weaker and flips it over.`, ...(n === 2 ? [`Two sections: ${num(down)} × ${num(down)} = ${num(right)} times.`] : [])],
      sense: `The limit is where ω L/2 = ${a} Ω, and here you're at ${num(b / a)} times that frequency. The farther above it you go, the more each section takes away.`,
      proof: () => { const X1 = 2 * b, X2 = -(a * a) / X1; let z = X1 + X2; for (let i = 0; i < 400; i++) z = X1 + (X2 * z) / (X2 + z); return abs(1 / (1 - X1 / z)) ** n; },
    });
  }
  const [want, slow, fast, wantSlow] = r.pick([
    ["A power supply gives a steady current with a 100 Hz hum on it. The hum has to go", 0, 100, true], ["A recording has a deep rumble at 30 Hz. The voices, from 200 Hz up, should stay, and the rumble has to go", 30, 200, false],
    ["A big speaker for low notes should get only what's below 300 Hz, and none of the high notes from 3000 Hz up", 300, 3000, true], ["A small speaker for high notes has to be protected from everything below 500 Hz. It should get what's above 4000 Hz", 500, 4000, false],
    ["A telephone line carries voices up to 3400 Hz and, far above them, data from 25,000 Hz up. The telephone should get only the voices", 3400, 25000, true], ["A cable carries signals from 5 million Hz up, together with a 50 Hz hum. Only the signals should go on", 50, 5e6, false],
    ["A sensor gives a value that changes slowly, up to 2 Hz, and it picks up radio noise from 1000 Hz up. The noise has to go", 2, 1000, true], ["A train's motor puts noise below 400 Hz into the signals in the rails. The signals are at 2000 Hz and have to get through", 400, 2000, false],
  ] as const);
  const middle = num(round2(sqrt(max(slow, slow ? 0 : fast / 25) * fast))), deep = num(round2(slow ? slow / 5 : fast * 10)), over = num(fast * 10);
  const kindOf = (low: boolean) => (low ? "Coils along the wire and capacitors across" : "Capacitors along the wire and coils across");
  return {
    question: `${want}. Which ladder do you build?`,
    right: { text: `${kindOf(wantSlow)}, with the limit at ${middle} Hz`, value: "right", why: `${wantSlow ? "Coils let the slow part by and choke the fast one." : "Capacitors let the fast part by and stop the slow one."} And the limit is between the two.` },
    wrong: [
      { text: `${kindOf(!wantSlow)}, with the limit at ${middle} Hz`, value: "turned", why: `The limit is in a good place. But this ladder passes exactly what you want to get rid of.`, mistake: "coil-cap-swapped" },
      { text: `${kindOf(wantSlow)}, with the limit at ${wantSlow ? over : slow ? deep : num(fast * 10)} Hz`, value: "beside", why: `It's the right kind of ladder. But the limit is on the wrong side of the part you want to get rid of, so that part gets through too.`, mistake: "stopped-early", work: [`${wantSlow ? "Coils" : "Capacitors"} along the wire is right.`, "But the limit wasn't compared with both parts."] },
      { text: `Resistors along the wire and resistors across`, value: "plain", why: "A ladder of resistors weakens everything equally, including the part you want.", mistake: "size-not-change" },
    ],
    solution: [`It's the ${wantSlow ? "slow" : "fast"} part that has to get through. So ${wantSlow ? "coils" : "capacitors"} belong along the wire.`, `The other kind goes across the wire, where it gives the ${wantSlow ? "fast" : "slow"} part a short way back.`, `The limit has to be between the two parts, with one below it and the other above. ${middle} Hz does that.`, "Then each section cuts the unwanted part down by the same factor again."],
    sense: "Test both parts in your head: does the one you want get through, and does the other one stop?",
    proof: () => {
      const lim = Number(sqrt(max(slow, slow ? 0 : fast / 25) * fast)), far = wantSlow ? fast * 10 : slow ? slow / 5 : fast * 10, good = wantSlow ? max(slow, 0.01) : fast, bad = wantSlow ? fast : max(slow, 0.01);
      const pass = (low: boolean, limit: number, f: number) => (low ? runs(2 * (f / limit), -2 / (f / limit)) : runs(-2 / (f / limit), 2 * (f / limit)));
      const fits = [["right", wantSlow, lim], ["turned", !wantSlow, lim], ["beside", wantSlow, far]] as const, ok = fits.filter(([, low, limit]) => pass(low, limit, good) && !pass(low, limit, bad));
      return ok.length === 1 ? ok[0][0] : "none";
    },
  };
}

function sieve3(r: Random): Made | null {
  const kind = r.int(0, 3);
  if (kind === 0) {
    const L = r.pick([0.0002, 0.0005, 0.001, 0.002, 0.005, 0.01, 0.02, 0.05]), C = r.pick([0.5, 1, 2, 5, 10, 20, 50]), F = C * 1e-6, root = sqrt(L * F), w = 1 / (2 * root), f = w / (2 * PI);
    if (f < 30 || f > 20000) return null;
    return asked(r, "Hz", "The rule says that X₁/X₂ has to be between −4 and 0. With the parts swapped, X₁/X₂ is −1/(ω² L C).", {
      question: `A ladder has capacitors of ${farad(C)} along the wire and coils of ${henry(L)} across it. Above what frequency f does it pass everything, in Hz?`,
      right: { value: f, why: `X₁/X₂ = −1/(ω² L C) reaches −4 at ω = 1/(2 √(L C)) = ${num(w)}. Divide by 6.283, and that's ${num(f)} Hz.` },
      wrong: [
        { value: 4 * f, why: "You used 2/√(L C). That's for coils along the wire. With the parts swapped, the limit is four times lower.", mistake: "coil-cap-swapped", work: [`2 ÷ ${under(root, 4)} = ${num(2 / root)}`, `${num(2 / root)} ÷ 6.283 = ${num(4 * f)} Hz`] },
        { value: w, why: "That's ω, in radians per second. For hertz, divide by 6.283.", mistake: "omega-f", work: [`1 ÷ (2 × ${num(root, 4)}) = ${num(w)}`] },
        { value: 2 * f, why: "You used 1/√(L C), where one coil and one capacitor cancel. But the −4 in the rule puts another factor of 2 in the bottom.", mistake: "stopped-early", work: [`1 ÷ ${under(root, 4)} = ${num(1 / root)}`, `${num(1 / root)} ÷ 6.283 = ${num(2 * f)} Hz`] },
      ],
      solution: ["Along the wire X₁ = −1/(ω C), and across it X₂ = ω L. So X₁/X₂ = −1/(ω² L C).", "Waves run while this is between −4 and 0. For fast swings it's close to 0, and it reaches −4 when ω² L C = ¼.", `So ω = 1/(2 √(L C)) = 1 ÷ (2 × ${num(root, 4)}) = ${num(w)} radians per second.`, `f = ${num(w)} ÷ 6.283 = ${num(f)} Hz. Everything above gets through.`],
      sense: "Capacitors along the wire always stop a steady current. So what gets through has to be the fast part.",
      proof: () => edge((q) => -1 / (q * F), (q) => q * L, f / 8, f * 20),
    });
  }
  if (kind === 1) {
    const [w1, w2] = r.pick([[1000, 2000], [1000, 3000], [2000, 3000], [2000, 5000], [500, 1000], [3000, 5000], [5000, 6000], [10000, 12000], [4000, 5000], [6000, 10000]] as const), L = r.pick([0.001, 0.002, 0.005, 0.01, 0.02]), C1 = 1e6 / (L * w1 * w1), C = 4e6 / (L * (w2 * w2 - w1 * w1)), right = w2 / (2 * PI);
    if (C1 > 2000 || C1 < 0.5) return null;
    return asked(r, "Hz", "The upper limit is where X₁/X₂ reaches −4: ω² = 1/(L C₁) + 4/(L C).", {
      question: `A band filter has coils of ${henry(L)} along the wire, each in a row with a capacitor C₁, and capacitors C across it. In millionths of a farad, C₁ is ${num(C1, 4)} and C is ${num(C, 4)}. ${"What is the upper edge of the band, in Hz?"}`,
      right: { value: right, why: `ω² = 1/(L C₁) + 4/(L C) = ${num(w1 * w1 / 1e6)} + ${num((w2 * w2 - w1 * w1) / 1e6)} = ${num(w2 * w2 / 1e6)} million. The root is ${num(w2)}, and dividing by 6.283 gives ${num(right)} Hz.`},
      wrong: [
        { value: (w1) / (2 * PI), why: "That's where the band begins. At the top the ratio is −4, and that brings in the second term.", mistake: "stopped-early", work: [`ω = ${num(w1)}`, `${num(w1)} ÷ 6.283 = ${num((w1) / (2 * PI))} Hz`] },
        { value: w2, why: "That's ω, in radians per second. For hertz, divide by 6.283.", mistake: "omega-f" },
        { value: sqrt(w2 * w2 - w1 * w1) / (2 * PI), why: "You left out the capacitor in a row with the coil. That's the limit of the plain ladder. The extra capacitor works against the coil and pushes the limit up.", mistake: "stopped-early", work: [`√(4/(L C)) = ${num(sqrt(w2 * w2 - w1 * w1))}`, `${num(sqrt(w2 * w2 - w1 * w1))} ÷ 6.283 = ${num(sqrt(w2 * w2 - w1 * w1) / (2 * PI))} Hz`] },
      ],
      solution: ["Along the wire, the coil and the capacitor work against each other: X₁ = ω L − 1/(ω C₁).", "Waves run while X₁/X₂ = C/C₁ − ω² L C is between −4 and 0.", `It's 0 at ω² = 1/(L C₁), which is ${num(w1 * w1 / 1e6)} million. That's ω = ${num(w1)}, where the band begins.`, `It's −4 at ω² = 1/(L C₁) + 4/(L C), which is ${num(w1 * w1 / 1e6)} + ${num((w2 * w2 - w1 * w1) / 1e6)} = ${num(w2 * w2 / 1e6)} million. That's ω = ${num(w2)}, where it ends.`, `In hertz the band goes from ${num(w1 / (2 * PI))} to ${num(w2 / (2 * PI))}.`],
      sense: "Below the band, the top acts like a capacitor, and above it like a coil that's too strong. Only in between do the top and the rungs work together.",
      proof: () => { const X1 = (q: number) => q * L - 1 / (q * C1 * 1e-6), X2 = (q: number) => -1 / (q * C * 1e-6), mid = sqrt(w1 * w2) / (2 * PI); return edge(X1, X2, mid, (3 * w2) / (2 * PI)); },
    });
  }
  if (kind === 2) {
    const down = r.pick([3, 4, 5, 6, 8, 9, 10, 14, 25]), goal = r.pick([100, 500, 1000, 2000, 5000, 10000]), n = Math.ceil(Math.log(goal) / Math.log(down) - 1e-9);
    if (n < 2 || n > 7) return null;
    const what = r.pick([`A power supply hums. Each section of a filter makes the hum ${down} times weaker`, `A radio station interferes with a cable. One section of a filter makes it ${down} times weaker`, `A ladder makes a certain swing ${down} times weaker in every section`]);
    return asked(r, "sections", "Keep multiplying until you're past the goal.", {
      question: `${what}. You need it to be at least ${num(goal)} times weaker. How many sections does that take?`,
      right: { value: n, why: `${n > 2 ? `With ${n - 1} sections it's ${Array(n - 1).fill(down).join(" × ")} = ${num(down ** (n - 1))}` : `With one section it's only ${down}`}, which isn't enough. With ${n} sections it's ${num(down ** n)}, and that does it.` },
      wrong: [
        { value: Math.ceil(goal / down), why: `You divided ${num(goal)} by ${down}, as if every section took away the same amount. But each one makes whatever is left ${down} times weaker again.`, mistake: "adds-not-multiplies", work: [`${num(goal)} ÷ ${down} = ${num(goal / down)}${Number.isInteger(goal / down) ? "" : `, so ${num(Math.ceil(goal / down))}`}`] },
        { value: n - 1, why: `With ${n - 1} you get only ${num(down ** (n - 1))} times, which is still short of ${num(goal)}.`, mistake: "stopped-early" },
        { value: Math.ceil(sqrt(goal)), why: "You took the square root. That would tell you how much weaker each of two sections has to make it.", mistake: "adds-not-multiplies", work: [`√${num(goal)} = ${num(sqrt(goal))}${Number.isInteger(sqrt(goal)) ? "" : `, so ${num(Math.ceil(sqrt(goal)))}`}`] },
      ].filter((w) => w.value > 0),
      solution: [`After one section it's ${down} times weaker, and after two it's ${down * down} times.`, `Keep multiplying by ${down}: ${Array.from({ length: n }, (_, i) => num(down ** (i + 1))).join(", ")}.`, `You pass the goal of ${num(goal)} at section number ${n}.`],
      sense: "If the goal were ten times as strict, you'd need only a few more sections. That's the nice thing about multiplying.",
      proof: () => { let v = 1, count = 0; while (v * goal > 1 + 1e-9) { v /= down; count++; } return count; },
    });
  }
  const [S0, h0] = r.pick([[4, 3], [3, 4], [12, 5], [15, 8], [5, 12], [24, 7], [1, 1]] as const), m = r.pick([1, 2, 5, 10]), f = r.pick([50, 100, 200, 500, 1000, 2000]), turn = (2 * atan2(h0, S0) * 180) / PI, T = 1000 / f, n = r.pick([1, 5, 10]), late = (turn / 360) * T * n, line2 = (S0 * S0 + h0 * h0) * m * m, half = h0 * m, S = S0 * m;
  const slant = num(turn / 2, 4);
  return asked(r, "thousandths of a second", "Each section turns the arrow back by the angle between S − i ω L/2 and S + i ω L/2.", {
    question: `Below its limit, a ladder has S = √(L/C − ω² L²/4) = ${S} Ω and ω L/2 = ${half} Ω, at ${num(f)} Hz. An arrow that goes ${S} across and ${half} up has a slope of ${slant}°. How much later does the swing arrive ${n === 1 ? "after one section" : `after ${n} sections`}?`,
    right: { value: late, why: `Each section turns the arrow back by 2 × ${slant}° = ${num(turn, 4)}°. In thousandths of a second, one cycle takes ${num(T)}, so ${n === 1 ? "that's" : `${n} sections make`} ${num(turn, 4)} ÷ 360 × ${num(T)}${n === 1 ? "" : ` × ${n}`} = ${num(late)}.` },
    wrong: [
      { value: late / 2, why: "You counted the slope once. But in α the arrow on top points down by that angle and the one below points up by it, so the angle counts twice.", mistake: "stopped-early", work: [`${slant} ÷ 360 × ${num(T)}${n === 1 ? "" : ` × ${n}`} = ${num(late / 2)}`] },
      { value: T * n, why: "That's a whole cycle for each section. The arrow turns back by less than that.", mistake: "stopped-early", work: [`1000 ÷ ${under(f)} = ${num(T)}`, ...(n > 1 ? [`${n} × ${num(T)} = ${num(T * n)}`] : [])] },
      ...(n > 1 ? [{ value: late / n, why: "That's one section. Every section adds the same delay.", mistake: "stopped-early", work: [`${num(turn, 4)} ÷ 360 × ${num(T)} = ${num(late / n)}`] }] : []),
    ],
    solution: [`α = (${S} − ${half}i)/(${S} + ${half}i). Both arrows are ${num(sqrt(line2))} long, so α has length 1, and nothing gets weaker.`, `The top arrow points ${slant}° down and the bottom one ${slant}° up. To divide, subtract the angles, which gives −${num(turn, 4)}°.`, `So in each section the swing falls behind by ${num(turn, 4)}/360 of a cycle. In thousandths of a second, one cycle takes ${num(T)}.`, `${num(turn, 4)} ÷ 360 × ${num(T)}${n === 1 ? "" : ` × ${n}`} = ${num(late)} thousandths of a second.`],
    sense: "It's a wave traveling along the ladder. That's why ladders like this were used to delay a signal for a moment.",
    // Send a swing in and compare the angles of the voltage before and behind one section.
    proof: () => {
      const X1 = 2 * half, X2 = -line2 / X1, z = [S, half] as const, d = z[0] ** 2 + z[1] ** 2, i = [z[0] / d, -z[1] / d] as const, v = [1 + X1 * i[1], -X1 * i[0]] as const;
      let a = 0, now: readonly [number, number] = v, cur = i;
      for (let k = 0; k < n; k++) { a -= k ? 0 : atan2(now[1], now[0]); const drop = [now[1] / X2, -now[0] / X2] as const, next = [cur[0] - drop[0], cur[1] - drop[1]] as const, after = [now[0] + X1 * next[1], now[1] - X1 * next[0]] as const; if (k + 1 < n) { let step = atan2(now[1], now[0]) - atan2(after[1], after[0]); if (step < 0) step += 2 * PI; a += step; } now = after; cur = next; }
      return (a / (2 * PI)) * T;
    },
  });
}

export const coach: LessonCoach = {
  lesson: "ac-circuits",
  mistakes,
  ideas: [howFast, outOfStep, twoRules, oneGenerator, threeWires, followEnergy, endless, sieve],
  questions: {
    // Which part blocks a steady current but lets a fast, alternating one through?
    w7jju: {
      idea: "how-fast", level: 1, options: [{ mistake: "coil-cap-swapped" }, null, { mistake: "size-not-change" }],
      solution: ["Ask what each part does in two extreme cases: a current that never changes, and one that changes very fast.", "The coil is one long wire, so a steady current goes right through. Turning the current around quickly takes a lot of voltage, so the coil blocks the fast one.", "The capacitor has a gap. A steady current fills the plates and then stops. A fast one just moves charge back and forth, and the plates never fill up.", "The resistor doesn't care how fast anything changes, so it treats both the same.", "So it's the capacitor."],
      sense: "You can see it in the formula too. 1/(ω C) is infinite at ω = 0 and shrinks toward zero as ω grows.",
    },
    // At 100 Hz a coil has an impedance of 20 Ω, in a row with a 30 Ω resistor. How many ohms at 200 Hz?
    "110jr88": {
      idea: "out-of-step", level: 2,
      typed: [
        { value: 70, why: "You're right that the coil has 40 Ω at 200 Hz. But then you added 40 and 30 like ordinary numbers, and the two voltages never peak together.", mistake: "added-ohms", work: ["20 × 2 = 40 Ω", "30 + 40 = 70 Ω"] },
        { value: hypot(20, 30), why: "You kept the 20 Ω, but those are for 100 Hz. At 200 Hz the current changes twice as fast, so the coil needs twice as many volts.", mistake: "fixed-ohms", work: ["√(30² + 20²) = 36.1 Ω"] },
        { value: 40, why: "That's the coil alone at 200 Hz. The resistor is in the row too.", mistake: "stopped-early", work: ["20 × 2 = 40 Ω"] },
        { value: hypot(10, 30), why: "You made the coil's ohms go down as the frequency went up. That's what a capacitor does.", mistake: "coil-cap-swapped", work: ["20 ÷ 2 = 10 Ω", "√(30² + 10²) = 31.6 Ω"] },
      ],
      solution: ["A coil's ohms are ω L. At twice the frequency there are twice as many: 2 × 20 = 40 Ω.", "The resistor doesn't care about the frequency, so it keeps its 30 Ω.", "The same current goes through both. The resistor's voltage is in step with it, and the coil's is a quarter cycle ahead. So they're at a right angle.", "With 30 across and 40 up, you get √(900 + 1600) = √2500 = 50 Ω."],
      sense: "It's more than 40 and less than 70, as it has to be. Careful, 30 + 20 is 50 too, but that's a coincidence. At 100 Hz the pair has 36 Ω.",
    },
    // Two windows again: 18 V and 4 Ω, 3 Ω in the middle, 6 Ω on the right.
    ad233l: {
      idea: "two-rules", level: 2,
      typed: [
        { value: 3, why: "3 A is what the battery gives. After the 4 Ω this current has two paths, and one ampere takes the outside route.", mistake: "wrong-paths", work: ["18 ÷ (4 + 2) = 3 A"] },
        { value: 1, why: "That's J, the current through the 6 Ω in the right window. The bar in the middle carries I − J.", mistake: "stopped-early", work: ["J = I/3 = 1 A"] },
        { value: 18 / 7, why: "You left out the right window. It draws current too, and that changes the voltage across the middle bar.", mistake: "wrong-paths", work: ["18 ÷ (4 + 3) = 2.57 A"] },
        { value: 6, why: "You put all 18 volts on the middle bar. But the 4 Ω in front take their share first.", mistake: "wrong-volts", work: ["18 ÷ 3 = 6 A"] },
        { value: 4, why: "You added the two currents in the bar. But they run opposite ways there, so you need the difference.", mistake: "lost-sign", work: ["3 + 1 = 4 A"] },
      ],
      solution: ["Let I circulate around the left window and J around the right one. The bar in the middle carries I − J.", "Right window: 0 = 6 J − 3 (I − J). So 9 J = 3 I, and J = I/3.", "Left window: 18 = 4 I + 3 (I − J). With J = I/3, the bracket is 2I/3, and 3 times that is 2 I.", "So 18 = 6 I, and I = 3 A. Then J = 1 A.", "The middle bar carries 3 − 1 = 2 A."],
      sense: "Check the voltages. The middle and the right both have 6 V, from 2 A × 3 Ω and 1 A × 6 Ω, as they should. The 4 Ω have 3 A × 4 Ω = 12 V, and 12 + 6 = 18.",
    },
    // A bridge has 100 Ω above 250 Ω on the left. On the right there is 60 Ω above an unknown resistor.
    "1w1zssh": {
      idea: "two-rules", level: 1,
      typed: [
        { value: 210, why: "You kept the difference of 150 the same on both sides. But the voltage splits by the ratio, not by the difference.", mistake: "adds-not-multiplies", work: ["250 − 100 = 150", "60 + 150 = 210 Ω"] },
        { value: 24, why: "The ratio went in upside down. On the left the lower one is larger, so it has to be larger on the right too.", mistake: "upside-down", work: ["60 × 100 ÷ 250 = 24 Ω"] },
        { value: 250, why: "You used the same lower resistor as on the left. But the one above it is 60, not 100.", mistake: "adds-not-multiplies" },
        { value: 2.5, why: "That's the ratio of lower to upper on the left. Now use it on the right.", mistake: "stopped-early", work: ["250 ÷ 100 = 2.5"] },
      ],
      solution: ["The meter shows nothing, so no current goes across and both corners are at the same voltage.", "Then each side drops the same share of the voltage above the corner. So the ratio of lower to upper has to be the same.", "Left: 250 ÷ 100 = 2.5.", "Right: x = 2.5 × 60 = 150 Ω."],
      sense: "Check it with 7 volts. On the left, 2 V are dropped above and 5 V below. On the right, 60 and 150 Ω also split 7 V into 2 and 5.",
    },
    // An aging car battery shows 12.6 V. When the starter motor draws 150 A, the voltage sags to 9.6 V.
    "1eymwgj": {
      idea: "one-generator", level: 1,
      typed: [
        { value: 0.064, why: "You used the 9.6 V that are left outside. Those tell you about the starter. The inside shows up in the 3 V that are missing.", mistake: "wrong-volts", work: ["9.6 ÷ 150 = 0.064 Ω"] },
        { value: 0.084, why: "That's everything together, the inside of the battery and the starter.", mistake: "wrong-volts", work: ["12.6 ÷ 150 = 0.084 Ω"] },
        { value: 50, why: "The fraction is upside down. Ohms are volts per ampere. With 50 Ω inside, this battery could give a quarter of an ampere at most, and no starter would turn.", mistake: "upside-down", work: ["150 ÷ 3 = 50"] },
        { value: 3, why: "3 V are lost inside. Now divide them by the current that causes the loss.", mistake: "stopped-early", work: ["12.6 − 9.6 = 3"] },
      ],
      solution: ["Picture an ideal generator of 12.6 V in a row with a small resistor, both inside the battery.", "With almost no current nothing is lost, so you see all 12.6 V.", "At 150 A the inner resistance uses up 12.6 − 9.6 = 3 V.", "So it has 3 ÷ 150 = 0.02 Ω."],
      sense: "That looks like almost nothing. But the starter itself has only 9.6 ÷ 150 = 0.064 Ω, so the inside takes about a quarter of the voltage.",
    },
    // For those who went deeper: a box has three wires, with 30 Ω between each two of them.
    "5m6dby": {
      idea: "three-wires", level: 2,
      typed: [
        { value: 20, why: "20 Ω is what you measure between two wires. In the T that's two arms in a row, so take half of it.", mistake: "stopped-early", work: ["30 × 60 ÷ 90 = 20 Ω"] },
        { value: 15, why: "You split the 30 Ω between two arms. But you don't measure 30 between two wires, because the current also takes the long way through the third corner.", mistake: "wrong-paths", work: ["30 ÷ 2 = 15 Ω"] },
        { value: 30, why: "Then the T would show 60 Ω between two wires, but the triangle shows less than 30.", mistake: "wrong-paths" },
        { value: 45, why: "You put the whole triangle in one row and split it between two arms. But the current doesn't go around the triangle. It takes two paths at once.", mistake: "wrong-paths", work: ["(30 + 60) ÷ 2 = 45 Ω"] },
      ],
      solution: ["The T has to show the same as the triangle between any two wires.", "In the triangle, you can go from wire 1 to wire 2 directly, through 30 Ω, or through the third corner, with 30 + 30 = 60 Ω.", "Side by side, those make 30 × 60 ÷ 90 = 20 Ω.", "In the T, you go in through one arm and out through the other. The third wire isn't connected to anything, so its arm carries nothing.", "Two equal arms make 20 Ω, so each has 10 Ω."],
      sense: "When the three sides are equal, each arm is always a third of a side.",
    },
    // Does an ideal coil or capacitor use up energy?
    "11h3tv7": {
      idea: "follow-the-energy", level: 1, options: [null, { mistake: "ohms-eat-power" }, { mistake: "ohms-eat-power" }],
      solution: ["In an ideal coil or capacitor, voltage and current are a quarter cycle out of step.", "While a coil's current grows, energy goes in, ½ L I². When the current dies down, the same energy comes back out. A capacitor does the same with ½ C V².", "So over a full cycle, the average is ½ V₀ I₀ cos 90° = 0."],
      sense: "Only resistance turns electric energy into heat. Every real coil has a little of it in its wire, and that's why it gets warm.",
    },
    // An endless ladder is made of resistors: 2 Ω in each piece along the top, 4 Ω in each rung.
    "152p2st": {
      idea: "endless-ladder", level: 2,
      typed: [
        { value: 6, why: "You stopped after the first section. But at the first rung, part of the current goes on into the rest of the ladder.", mistake: "cut-short", work: ["2 + 4 = 6 Ω"] },
        { value: 3, why: "That's the root alone. You still need the Z₁/2 = 1 Ω in front of it.", mistake: "stopped-early", work: ["√(1 + 8) = 3 Ω"] },
        { value: 5, why: "The number in front of the root is half of Z₁, not all of it.", mistake: "stopped-early", work: ["2 + √9 = 5 Ω"] },
        { value: 9, why: "That's the number under the root. Take the root, then add the Z₁/2 in front.", mistake: "stopped-early", work: ["1 + 2 × 4 = 9"] },
      ],
      solution: ["Put one more section in front of the endless ladder. It's still the same endless ladder, so its number Z can't change.", "The new section is 2 Ω, and then a 4 Ω rung beside the old ladder Z. So Z = 2 + 4 Z/(4 + Z).", "Multiply by 4 + Z, and you get 4 Z + Z² = 8 + 2 Z + 4 Z. That leaves Z² − 2 Z − 8 = 0.", "Z = 1 + √(1 + 8) = 1 + 3 = 4 Ω. The other solution, 1 − 3, is negative, which makes no sense here."],
      sense: "Check: 4 Ω beside a rung of 4 Ω makes 2 Ω, and 2 more in a row bring it back to 4.",
    },
    // The endless ladder of perfect coils and capacitors takes in energy all the time. Where does this energy go?
    "1v0zjjr": {
      idea: "endless-ladder", level: 3, options: [{ mistake: "ohms-eat-power" }, null, { mistake: "cut-short" }],
      solution: ["Could it turn into heat? Only resistance makes heat, and these parts don't have any.", "Could it come back? For that it would have to reach an end where it can turn around, and an endless ladder doesn't have one.", "So each section hands its energy on to the next. The front of the wave runs farther and farther, and the energy is stored in the sections it has already passed.", "To the source this looks just like a resistance, because energy goes in and doesn't return."],
      sense: "A ladder with an end does give it all back, just a little later. The longer the ladder, the later the echo.",
    },
    // Another ladder has √(L/C) = 3 Ω. At some frequency ω L/2 is 5 Ω.
    "1c2sx3f": {
      idea: "sieve", level: 2,
      typed: [
        { value: 5 / 3, why: "You compared 5 and 3 directly. That tells you how far above the limit you are, but not how much one section lets through.", mistake: "stopped-early", work: ["5 ÷ 3 = 1.67"] },
        { value: 4, why: "That's s, the size of the root. Now put it into α = (s − 5)/(s + 5).", mistake: "stopped-early", work: ["√(25 − 9) = 4"] },
        { value: 81, why: "That's after two sections. The question asks about one.", mistake: "stopped-early", work: ["9 × 9 = 81"] },
        { value: 1 / 9, why: "That's the share that gets through. “How many times weaker” is the other way around.", mistake: "upside-down", work: ["(5 − 4) ÷ (5 + 4) = 1/9"] },
        { value: (5 + hypot(3, 5)) / (hypot(3, 5) - 5), why: "You added the squares. Under the root, the second one is subtracted, because i² is −1.", mistake: "lost-sign", work: ["√(9 + 25) = 5.83", "(5.83 + 5) ÷ (5.83 − 5) = 13"] },
      ],
      solution: ["Under the root you have L/C − ω² L²/4 = 9 − 25 = −16. It's negative, so we're above the limit, and s = 4.", "α = (s − ω L/2)/(s + ω L/2) = (4 − 5)/(4 + 5) = −1/9.", "The minus sign says that neighboring sections swing opposite ways. The size says that a ninth gets through.", "So each section makes the voltage 9 times weaker."],
      sense: "Right at the limit, where ω L/2 is 3 Ω, the factor would be 1. The farther above it you go, the more each section takes away.",
    },
    // A ladder has coils of 0.05 henry and capacitors of 20 millionths of a farad.
    pctcsu: {
      idea: "sieve", level: 2,
      typed: [
        { value: 2000, why: "That's ω₀, in radians per second. For hertz, divide by 6.283.", mistake: "omega-f", work: ["2 ÷ 0.001 = 2000"] },
        { value: 1000 / (2 * PI), why: "You used 1/√(L C), where one coil and one capacitor cancel. The ladder's limit is twice as high.", mistake: "stopped-early", work: ["1 ÷ 0.001 = 1000", "1000 ÷ 6.283 = 159 Hz"] },
        { value: 500 / (2 * PI), why: "That's the limit with the parts swapped, with capacitors along the wire.", mistake: "coil-cap-swapped", work: ["1 ÷ (2 × 0.001) = 500", "500 ÷ 6.283 = 79.6 Hz"] },
        { value: 4000 * PI, why: "You multiplied by 6.283. But there are fewer whole cycles than radians, so the number has to get smaller.", mistake: "omega-f", work: ["2000 × 6.283 = 12,566"] },
      ],
      solution: ["20 millionths of a farad is 0.00002 F. So L C = 0.05 × 0.00002 = 0.000001.", "Its root is 0.001.", "ω₀ = 2/√(L C) = 2 ÷ 0.001 = 2000 radians per second.", "One cycle is 6.283 radians, so f = 2000 ÷ 6.283 = 318 Hz."],
      sense: "That's a tone near the middle of a piano. Everything below it gets through, and everything above it gets weaker with each section.",
    },
    // You want to keep a 100 Hz hum out of a steady supply. Which ladder do you build?
    iqg1b7: {
      idea: "sieve", level: 2, options: [{ mistake: "coil-cap-swapped" }, { mistake: "stopped-early", work: ["It's right to put coils along the wire.", "But the limit wasn't compared with the hum."] }, null],
      solution: ["The steady current has to get through, and that's as slow as it gets. So coils belong along the wire and capacitors across it.", "A ladder like that passes everything below its limit. The hum is at 100 Hz, so the limit has to be below that, and preferably far below.", "Then the steady current passes, and each section cuts the hum down by the same factor again."],
      sense: "With the limit at 1000 Hz, the hum would count as slow and go straight through along with the steady current.",
    },
    // An amplifier with a transistor gives out more signal power than you put in. Where does it come from?
    "12b2qm1": {
      idea: "follow-the-energy", level: 2, options: [{ mistake: "forgot-supply" }, null, { mistake: "forgot-supply" }],
      solution: ["Keep accounts for all the wires. The weak signal and the battery's current come in. The strong signal and some heat go out.", "Nothing makes energy. So the strong signal and the heat together are exactly what the battery and the weak signal bring in.", "The weak signal brings in almost nothing. It only controls how much of the battery's current flows at each moment."],
      sense: "Take the battery away and the amplifier goes silent, no matter how long the signal keeps coming in.",
    },
  },
};
