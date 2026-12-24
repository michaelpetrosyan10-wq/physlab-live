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
    thinking: "You thought the way one thinks of a resistor, the part we know best. There only the size counts: so much current needs so much voltage, whether it is steady or not.",
    why: [
      "In the magnet of a hospital scanner some 400 amperes run around for years with no voltage across the coil at all. Yet to bring the current up from zero takes a voltage for the better part of an hour.",
      "A capacitor shows the same from its other side. The one in a camera flash sits there charged to 300 volts, and no current flows. The current flowed while the voltage was climbing.",
    ],
    fix: "Write down the value before, the value after and the time between. The change divided by the time is what goes into the rule.",
    always: "Coil or capacitor: first find how fast it changes.",
  },
  {
    id: "coil-cap-swapped", habit: "names", name: "Mixed up the coil and the capacitor",
    thinking: "Both parts have ohms that depend on the frequency, both store energy, and both put voltage and current out of step. With so much in common, it is easy to give one of them the rule of the other.",
    why: [
      "Look at how they are built. A coil is one long wire from end to end, so a steady current walks right through. A capacitor is two plates with a gap between them, and a steady current comes to a stop there.",
      "Now go fast. The current in the coil has to be turned around again and again, and that takes more and more voltage. The plates of the capacitor never get the time to fill, so they hardly push back. The ohms of the coil go up with the frequency, and those of the capacitor go down.",
    ],
    fix: "Picture the wire and the gap before you take a formula. Then ask what each part does at frequency zero.",
    always: "Coil: a wire, lets slow through. Capacitor: a gap, lets fast through.",
  },
  {
    id: "added-ohms", habit: "adding", name: "Added ohms that are out of step",
    thinking: "Two parts share the way, so you put their numbers together as plain numbers. For two resistors that is right, and ohms are ohms, so why should it not be right here?",
    why: [
      "Follow one cycle with 1 ampere at the peak, 30 ohms of resistor and 40 ohms of coil. First the coil is at its top with 40 volts, and the resistor has none. A quarter cycle later the resistor has its 30, and the coil has none.",
      "Halfway between, both have 71% of their peak: 28 and 21 volts, together a little over 49. Look at any moment you like. The sum never gets above 50, and it never comes near 70.",
    ],
    fix: "Draw the resistor across, the coil up and the capacitor down. Take up against down first. Then the slanted line is the answer, by Pythagoras.",
    always: "Resistor across, coil up, capacitor down. Then measure the slanted line.",
  },
  {
    id: "fixed-ohms", habit: "limits", name: "Kept the old ohms at a new frequency",
    thinking: "The ohms of a resistor are printed on it, and they stay the same whatever you do with it. So the ohms of a coil or a capacitor seemed to belong to the part in the same way.",
    why: [
      "Hold a heavy bag and move it back and forth, once in two seconds. That is easy. Now try to do it three times a second. The bag is the same, but the effort is not.",
      "The henries printed on a coil are like the mass of the bag, and they stay. The ohms are like the effort: each frequency makes its own. Twice as fast, and the coil needs twice the volts, while a capacitor needs half.",
    ],
    fix: "Look at which frequency the ohms were given for. If the question asks about another one, change them first.",
    always: "New frequency, new ohms. Only a resistor keeps its own.",
  },
  {
    id: "used-up-current", habit: "everyday", name: "The current gets used up on the way",
    thinking: "A lamp uses something up, and the battery does run down. So it seems that less current must come out of the lamp than went in. Almost everybody thinks so at first.",
    why: [
      "Count the electrons. If ten went into the lamp and only eight came out, two would stay inside, and two more in the next moment, and so on. In no time the lamp would hold a huge charge and throw sparks.",
      "A water mill shows what really happens. All the water that reaches the wheel also leaves it, only lower down. The mill uses up height and not water. In a circuit the height is the voltage.",
    ],
    fix: "In one row the current is the same everywhere. What gets less from part to part is the voltage.",
    always: "Along one wire the current stays. The voltage gets used.",
  },
  {
    id: "wrong-paths", habit: "part", name: "Missed which ways the current takes",
    thinking: "You had the right numbers and gave the current another path than it really takes: one way where there are two, all of it in one branch, or a share for a branch where nothing can flow.",
    why: [
      "Open a second checkout in a supermarket, and the line moves faster at once, even if the second cashier is slow. A second way always helps. That is why two resistors side by side have fewer ohms than either one alone.",
      "What comes to a fork divides. If 3 amperes arrive and 1 goes left, only 2 are left for the right. And in a wire with a loose end nothing flows at all, for the charge would have nowhere to go.",
    ],
    fix: "Put a finger on the generator and follow the wire. Stop at every joint and count the ways that lead on, and on around to the other side.",
    always: "At every joint, count the ways that lead on.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Missed that two things work against each other",
    thinking: "You had the right sizes and put them together with the wrong sign. In a text, 5 volts look the same whether they push with the others or against them.",
    why: [
      "Put two batteries into a flashlight, one of them the wrong way around. It stays dark, though by size alone there are 3 volts in it. One pushes 1.5 volts forward and the other 1.5 back.",
      "It is the same with two currents that run opposite ways through one bar, and with a coil and a capacitor in a row. Their voltages are half a cycle apart: when the one is at its top, the other is at its bottom.",
    ],
    fix: "Choose a way around the loop and draw an arrow for each current. Write plus or minus before every number, and only then add.",
    always: "First the arrows, then the signs, then the sum.",
  },
  {
    id: "wrong-volts", habit: "reading", name: "Used the voltage of another part",
    thinking: "A voltage stood there ready to use, so you put it into V = R I. The rule is right. But this voltage belongs to something else in the circuit: to the whole row, to the generator inside, or to the part next door.",
    why: [
      "Two equal lamps stand in a row on a 9 volt battery. Each gets 4.5 volts. Work out the current of one lamp with 9 volts, and you get twice what the meter shows.",
      "Or take a battery that sags from 12 to 9 volts. The 9 are what is left outside. The 3 that are missing were lost inside, and only these 3 can tell you about the inside.",
    ],
    fix: "V = R I speaks about one box. Point at the box. Then take the voltage from its one end to its other end, and the current that goes through it.",
    always: "One box: its own volts, its own amperes, its own ohms.",
  },
  {
    id: "ohms-eat-power", habit: "everyday", name: "Everything with ohms uses up energy",
    thinking: "There is a voltage across a coil or a capacitor and a current through it, and volts times amperes is power. So you counted all of it as used up.",
    why: [
      "Push a friend on a swing, but as often against the motion as with it. You work hard and the swing moves a lot. Still, in the end you have given it nothing: what you put in with one push comes back with the next.",
      "A thermometer would tell you, too. A capacitor beside a motor, with 2 amperes running in and out of it, hardly gets warm. A heating wire with the same 2 amperes glows.",
    ],
    fix: "Ask how much of the voltage is in step with the current. Only that part, R I, takes energy. The rest goes back and forth.",
    always: "Power needs them in step: put in cos θ, or use only R.",
  },
  {
    id: "peak-for-effective", habit: "names", name: "Mixed up the peak and the effective value",
    thinking: "Both are in volts, and both are called the voltage. The question gives one of them and the rule wants the other, and nothing in the number itself tells you which it is.",
    why: [
      "A swinging voltage is at its peak only for a moment, and twice in each cycle it is zero. A lamp on a swing with a peak of 325 volts cannot be as bright as on a steady 325. It is as bright as on a steady 230, and that is what “effective” means.",
      "Where does the √2 come from? The power goes with the square of the voltage. The square of a swing is, on average, half of its highest value. And the root of a half is 0.707.",
    ],
    fix: "With peak values the average power is ½ V₀ I₀ cos θ. With effective values it is V I cos θ. Never mix the two.",
    always: "Ask first: peak or effective? The ½ belongs to the peaks.",
  },
  {
    id: "cut-short", habit: "limits", name: "Treated endless as very long",
    thinking: "Nobody can add up endless parts one by one. So you worked with a ladder that has an end, or with only its first section. For such a ladder your answer would be true.",
    why: [
      "Count 1, 2, 3 and so on without end. Put one more number in front, and the row is as endless as before. With a row of ten that would not work. Endless things have this rule of their own, and it is the key to the ladder.",
      "You can also watch it settle. With 2 Ω along the top and 4 Ω in the rungs, one section has 6 Ω, two have 4.4, three have 4.1 and four 4.02. It comes closer and closer to 4, and never goes below.",
    ],
    fix: "Call the whole ladder Z. Put one more section in front, work out what you get, and set that equal to Z.",
    always: "Endless plus one is still endless. Set the two equal.",
  },
  {
    id: "omega-f", habit: "units", name: "Mixed up ω and f",
    thinking: "Both say how quickly something swings, and both are called the frequency. So one of them went into the place where the other belongs.",
    why: [
      "A wheel turns once in each second. So f is 1. In that same second it turns through 6.28 radians, so ω is 6.28. It is one motion with two numbers, for one counts whole turns and the other counts radians.",
      "So they differ by more than a factor of six. The wall socket has 50 cycles a second, and its ω is 314.",
    ],
    fix: "Look at the rule. ω L, 1/(ω C) and 2/√(L C) all speak in radians per second. Hertz are ω divided by 6.283.",
    always: "Rules with L and C want ω. Hertz are ω divided by 2π.",
  },
  {
    id: "adds-not-multiplies", habit: "scaling", name: "Took equal steps for equal amounts",
    thinking: "Adding and taking away is what we do all day. So the same step again seemed to mean the same amount again: the same loss in every section, or the same difference in ohms on both sides.",
    why: [
      "Fold a sheet of paper again and again. The layers are 2, 4, 8, 16, and not 2, 4, 6, 8. In a ladder that lets a fifth through, the second section gets only this fifth, and lets a fifth of it through: a 25th.",
      "A bridge compares in the same way. Take 10 Ω above 20 Ω, and 110 Ω above 120 Ω. The difference is the same. But on the left a third of the voltage is used up above, and on the right nearly half.",
    ],
    fix: "Ask by what factor one thing is larger than the other, and use that factor again.",
    always: "Ask “how many times”, not “how much more”.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is right, and you need it. But it is a number from the middle of the way, and after all that work it feels like the answer.",
    why: [
      "The unit often shows it. If the question wants volts and your number is in amperes, one more step is waiting.",
      "Sometimes the units agree, and then only the name helps. “40 Ω” may be the coil alone, or the coil together with its resistor. Both are true, and only one of them was asked for.",
    ],
    fix: "Say what your number is, of which part, and in which unit. Then compare it with the last sentence of the question.",
    always: "Name your number, then read the question once more.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the division over",
    thinking: "You had the right numbers and the right idea, and they went into the fraction the wrong way around. That happens above all with ratios, where both ways look equally good.",
    why: [
      "Make one number huge and see. A battery sags by 3 volts while it gives 150 amperes. If it could give ten times as many amperes with the same sag, it would be a better battery, with less resistance inside. If your way makes the resistance larger, the fraction is upside down.",
      "The units tell as well. Volts divided by amperes are ohms. Amperes divided by volts are something else.",
    ],
    fix: "Before you trust the fraction, ask in words: more of this gives more or less of that?",
    always: "Make one number huge and see which way the answer moves.",
  },
  {
    id: "forgot-supply", habit: "cause", name: "Forgot where the energy comes from",
    thinking: "You looked only at the wires of the signal. There more comes out than goes in, and it does look as if the part in between had made it, or saved it up.",
    why: [
      "Pull the batteries out of a radio. It is silent, though the signal still comes in at the aerial. So the loud sound was never made out of the signal.",
      "Think of a finger on a water tap. A light touch lets a strong stream run. Nobody believes that the finger made the water. It came from the pipe in the wall.",
    ],
    fix: "Draw every wire that leads to the part, those of the battery too. Then the account must balance: what comes in goes out again, as signal or as heat.",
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
  spot: "One coil or one capacitor is in play, and something about it changes: a current is switched on, a voltage climbs, or the frequency is turned up.",
  teach: [
    "Think of a big merry-go-round on good bearings. Once it turns, it needs no push. To get it turning faster you lean into it, and the quicker you want it, the harder you lean. A coil is like that. The current is the turning, the voltage is your push, and the inductance L says how heavy the merry-go-round is.",
    "Now think of a rubber skin stretched across a water pipe. No water gets past it. But push the water back and forth, and the skin bulges to and fro, and the water on both sides swings along. That is a capacitor. C says how far the skin gives way for each volt.",
    "Small numbers: in a coil of 0.2 henry the current grows by 5 A in one second. That takes 0.2 × 5 = 1 volt. If it must happen in a tenth of a second, it takes 10 volts. To hold the 5 A afterwards takes none, if the wire has no resistance.",
    "Now let it swing. At twice the frequency everything changes twice as fast. So the coil asks for twice the volts for each ampere. In the capacitor the same volts drive twice the current, so each ampere needs only half the volts. There is nothing more than that behind ω L and 1/(ω C).",
  ],
  see: {
    demo: { plot: "impedance" },
    guess: "Leave the sliders as they are and read off the coil and the capacitor at 200 Hz. What will each of them need at 400 Hz? Guess both numbers, then read them off.",
    saw: "The coil goes from 10 Ω to 20 Ω, and the capacitor from 40 Ω to 20 Ω. Everything changes twice as fast, so the one needs twice as many volts for each ampere, and the other half as many. That is why the two curves meet there.",
  },
  plan: [
    "Coil or capacitor? For a coil the current has to change, for a capacitor the voltage.",
    "Find how fast: the change divided by the time. Or, for a swing, take ω = 6.283 × f.",
    "Coil: V = L × (how fast I changes). Capacitor: I = C × (how fast V changes).",
    "With a new frequency: the ohms of a coil go up with it, those of a capacitor go down.",
  ],
  say: {
    ask: "You pull a plug while a big motor is running, and you see a spark. Why does this happen with a motor and not with a lamp?",
    points: ["The motor is full of coils", "Pulling the plug stops the current in a very short time", "A coil answers a fast change with a high voltage", "The lamp has hardly any inductance"],
    model: "A motor is full of coils, and a coil asks how fast the current changes. When I pull the plug, the current should drop to nothing in a tiny moment. That is a very fast change, so the coil makes a very high voltage, enough to drive the current through the air for a moment. A lamp is nearly a plain resistor. Its voltage goes with the current itself, so nothing special happens.",
  },
  step: "The coil",
  before: { lesson: "inductance", what: "why a coil answers a change of its own current with a voltage" },
  make: (r, level): Made | null => tidy(level === 1 ? howFast1(r) : level === 2 ? howFast2(r) : howFast3(r)),
};

function howFast1(r: Random): Made | null {
  const kind = r.int(0, 4);
  if (kind <= 1) {
    const [thing, L, sizes, times] = r.pick(RAMPS), I = r.pick(sizes), t = r.pick(times), V = (L * I) / t, rate = I / t;
    return asked(r, "V", "The coil does not ask how large the current is. It asks how much the current changes in each second.", {
      question: `${thing} has an inductance of ${henry(L)}. The current in it grows evenly from 0 to ${num(I)} A in ${num(t)} s. What voltage does the coil itself need for that? Leave out the resistance of its wire.`,
      right: { value: V, why: `The current changes by ${num(I)} ÷ ${under(t)} = ${num(rate)} A each second, and ${num(L)} × ${num(rate)} = ${num(V)} V.` },
      wrong: [
        { value: L * I, why: "You multiplied by the current itself. A coil has no voltage for a current that is only there. It needs one while the current changes.", mistake: "size-not-change", work: [`${num(L)} × ${num(I)} = ${num(L * I)}`] },
        { value: rate, why: `${num(rate)} is how many amperes come in each second. Now ask how many volts the coil needs for that.`, mistake: "stopped-early", work: [`${num(I)} ÷ ${under(t)} = ${num(rate)}`] },
        { value: (L * t) / I, why: "The time and the current have changed places. A quicker change must need more voltage, not less.", mistake: "upside-down", work: [`${num(L)} × ${num(t)} ÷ ${under(I)} = ${num((L * t) / I)}`] },
      ].filter((w) => w.value > 0.001),
      solution: ["A coil asks how fast its current changes: V = L × (how fast I changes).", `Here ${num(I)} A come in ${num(t)} s. That is ${num(I)} ÷ ${under(t)} = ${num(rate)} A in each second.`, `V = ${num(L)} × ${num(rate)} = ${num(V)} V.`],
      sense: `When the current has reached its ${num(I)} A and stays there, this voltage drops to zero.`,
      proof: () => fromEnergy(L, I, t),
    });
  }
  if (kind === 2) {
    const [thing, C, sizes, times] = r.pick(FILLS), V = r.pick(sizes), t = r.pick(times), rate = V / t, I = C * rate;
    return asked(r, "A", "The current is how fast the charge on the plates grows, and the charge is C times the voltage.", {
      question: `${thing} has a capacitance of ${C >= 1 ? `${num(C)} farads` : farad(C * 1e6)}. It is charged so that its voltage climbs evenly from 0 to ${num(V)} V in ${num(t)} s. What current flows in meanwhile?`,
      right: { value: I, why: `The voltage climbs by ${num(V)} ÷ ${under(t)} = ${num(rate)} V each second, and ${num(C)} × ${num(rate)} = ${num(I)} A.` },
      wrong: [
        { value: C * V, why: `That is C times V, the charge that sits on the plates in the end, in coulombs. The current is how much of it comes in each second.`, mistake: "size-not-change", work: [`${num(C)} × ${num(V)} = ${num(C * V)}`] },
        { value: rate, why: `${num(rate)} V each second is how fast the voltage climbs. Now ask how many amperes that takes with this capacitor.`, mistake: "stopped-early", work: [`${num(V)} ÷ ${under(t)} = ${num(rate)}`] },
        { value: C * V * t, why: "You multiplied by the time. But if the same charge may take longer, the current is smaller.", mistake: "upside-down", work: [`${num(C)} × ${num(V)} × ${num(t)} = ${num(C * V * t)}`] },
      ],
      solution: ["The charge on the plates is Q = C V, and the current is how fast this charge grows: I = C × (how fast V changes).", `The voltage climbs by ${num(V)} ÷ ${under(t)} = ${num(rate)} V in each second.`, `I = ${num(C)} × ${num(rate)} = ${num(I)} A.`],
      sense: `Add it up: ${num(I)} A for ${num(t)} s bring ${num(I * t)} coulombs, and that is just C V.`,
      proof: () => fromEnergy(C, V, t),
    });
  }
  if (kind === 3) {
    const who = r.pick(PEOPLE);
    if (r.chance(0.5)) {
      const L = r.pick([0.1, 0.2, 0.5, 2, 3]), I = r.pick([2, 4, 5, 8, 10]), hours = r.pick(["an hour", "two hours", "the whole night"]);
      return {
        question: `A coil of ${henry(L)} has carried a steady ${I} A for ${hours}. Its wire has no resistance worth counting. ${who} holds a voltmeter to its two ends. What does it show?`,
        right: { text: "0 V", value: 0, why: "The current does not change, and a coil needs a voltage only for a change." },
        wrong: [
          { text: `${num(L * I)} V`, value: L * I, why: "That is L times the current. But L has to be multiplied by how fast the current changes, and it does not change.", mistake: "size-not-change", work: [`${num(L)} × ${I} = ${num(L * I)}`] },
          { text: `${num(I / L)} V`, value: I / L, why: "You divided the current by the inductance. But whatever you do with the two, a steady current is no change, so there is nothing for the coil to answer.", mistake: "size-not-change", work: [`${I} ÷ ${under(L)} = ${num(I / L)}`] },
        ],
        solution: ["The rule for a coil is V = L × (how fast I changes).", `The current stays at ${I} A, so it changes by 0 A each second.`, `V = ${num(L)} × 0 = 0 V.`],
        sense: "Only the resistance of the wire would ask for a voltage now, and here it is too small to count.",
        proof: () => L * (I - I),
      };
    }
    const C = r.pick([100, 470, 1000, 2200, 4700]), V = r.pick([5, 9, 12, 24, 48]);
    return {
      question: `A capacitor of ${farad(C)} has been connected to a steady ${V} V supply since yesterday. What current flows into it now?`,
      right: { text: "0 A", value: 0, why: "Its plates are full. The voltage does not change any more, so no charge comes in." },
      wrong: [
        { text: `${num(C * 1e-6 * V)} A`, value: C * 1e-6 * V, why: "C times V is the charge on the plates, in coulombs. A current is a charge that comes in each second, and none does.", mistake: "size-not-change", work: [`${num(C * 1e-6)} × ${V} = ${num(C * 1e-6 * V)}`] },
        { text: "The same as in the first moment, since the supply still pushes", value: "same", why: "The supply still pushes. But the full plates push back just as hard, so nothing moves any more.", mistake: "size-not-change" },
        { text: "A large one, because its wires run through from end to end", value: "large", why: "That is a coil. In a capacitor there is a gap between the plates, and no charge crosses it.", mistake: "coil-cap-swapped" },
      ],
      solution: ["The rule for a capacitor is I = C × (how fast V changes).", `The voltage has stayed at ${V} V since yesterday, so it changes by 0 V each second.`, "So the current is zero, however large the capacitor is."],
      sense: "That is why a capacitor can sit in a device for years and not drain the supply.",
      proof: () => C * 1e-6 * (V - V),
    };
  }
  const jobs = [
    { want: "capacitor", of: ["A microphone cable carries a steady 48 V for the microphone, and the small swings of the voice on top. Only the voice should reach the amplifier", "A sensor gives a steady 2 V with quick little pulses on it. Only the pulses should reach the counter", "In a guitar amplifier a steady 200 V lies on the wire to the next stage, with the music on top. Only the music should go on"] },
    { want: "coil", of: ["A long cable feeds an aerial amplifier with a steady current, and quick radio signals run on the same wire. The steady current should go on to the supply pins, and the radio signals should be held up", "A supply gives a steady current with a fast ripple on it. The steady part should flow on freely, and the ripple should be held up", "The motor in an electric drill makes quick sparks and jumps of current. The steady current from the battery should get through, and the quick jumps should be held up"] },
    { want: "resistor", of: ["A current has a steady part and a quick swing on it. Both should be made smaller by the same factor", "A volume control must weaken low notes and high notes alike", "The current through a small lamp should be limited, whether the supply is steady or swings"] },
  ] as const;
  const job = r.pick(jobs), wrongOnes = (["coil", "capacitor", "resistor"] as const).filter((p) => p !== job.want);
  const says = { coil: "A coil is one long wire. Steady current walks through it, and every quick change is held up.", capacitor: "A capacitor has a gap. Steady current stops there, while quick swings get by.", resistor: "A resistor does not care how fast things change. It holds everything back alike." };
  return {
    question: `${r.pick(job.of)}. Which part do you put into the wire?`,
    right: { text: `${capital(an(job.want))}`, value: job.want, why: says[job.want] },
    wrong: wrongOnes.map((p) => ({ text: capital(an(p)), value: p, why: says[p], mistake: p === "resistor" || job.want === "resistor" ? "size-not-change" : "coil-cap-swapped" })),
    solution: ["Ask what each part does with a steady current, and what it does with a very quick one.", "Steady: a coil lets it through, a capacitor stops it. Quick: a coil holds it up, a capacitor lets it through. A resistor treats both alike.", `The job asks for ${an(job.want)}.`],
    sense: "The two extremes, no change at all and very fast change, are enough to sort them out.",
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
      ? r.pick([["The coil in the holder of an old neon tube", 1.2, 50], ["The coil before the deep speaker of a loudspeaker box", 0.0005, r.pick([200, 1000, 2000, 5000])], ["The coil of a relay", r.pick([0.2, 0.5, 0.8]), r.pick([50, 60])], ["The coil in a dimmer", 0.0001, r.pick([10000, 20000, 50000])], ["The coil of a doorbell transformer", r.pick([1.5, 2, 3]), r.pick([50, 60])]] as const)
      : r.pick([["The capacitor of a fan motor", r.pick([2, 3, 4, 5]), r.pick([50, 60])], ["The capacitor before the small speaker of a loudspeaker box", r.pick([4, 5, 8, 10]), r.pick([100, 1000, 2000, 5000])], ["A capacitor in a supply", r.pick([100, 220, 470, 1000]), r.pick([100, 120])], ["A capacitor between two stages of an amplifier", r.pick([0.1, 0.5, 1]), r.pick([50, 100, 500, 1000])]] as const);
    const S = coil ? size : size * 1e-6, w = 2 * PI * f, Z = coil ? w * S : 1 / (w * S), shown = coil ? henry(size) : farad(size);
    return asked(r, "Ω", `First ω = 6.283 × f. Then ${coil ? "ω L" : "1/(ω C)"}.`, {
      question: `${thing} has ${shown}. How many ohms does it have at ${num(f)} Hz?`,
      right: { value: Z, why: coil ? `ω is 6.283 × ${num(f)} = ${num(w)}, and ω L = ${num(w)} × ${num(S)} = ${num(Z)} Ω.` : `ω is 6.283 × ${num(f)} = ${num(w)}, and 1/(ω C) = 1 ÷ (${num(w)} × ${num(S)}) = ${num(Z)} Ω.` },
      wrong: [
        { value: coil ? f * S : 1 / (f * S), why: `You put in ${num(f)}, the cycles in a second. The rule wants ω, the radians in a second, and that is 6.283 times as much.`, mistake: "omega-f", work: [coil ? `${num(f)} × ${num(S)} = ${num(f * S)}` : `1 ÷ (${num(f)} × ${num(S)}) = ${num(1 / (f * S))}`] },
        { value: coil ? 1 / (w * S) : w * S, why: coil ? "You used the rule of the capacitor. With it a coil would let quick swings through and stop slow ones." : "You used the rule of the coil. With it a capacitor would need more volts the faster it goes, and it is the other way around.", mistake: "coil-cap-swapped", work: [coil ? `1 ÷ (${num(w)} × ${num(S)}) = ${num(1 / (w * S))}` : `${num(w)} × ${num(S)} = ${num(w * S)}`] },
        { value: w, why: `That is ω, the radians in a second. Now bring in the ${coil ? "inductance" : "capacitance"}.`, mistake: "stopped-early", work: [`6.283 × ${num(f)} = ${num(w)}`] },
      ],
      solution: [`${num(f)} cycles in a second are ω = 6.283 × ${num(f)} = ${num(w)} radians in a second.`, coil ? "“How fast it changes” means “times i ω”, so the voltage of a coil is i ω L times the current. The length of that is ω L." : `The current of a capacitor is i ω C times the voltage. So each ampere needs 1/(ω C) volts. ${capital(farad(size))} ${size === 1 ? "is" : "are"} ${num(S)} F.`, coil ? `${num(w)} × ${num(S)} = ${num(Z)} Ω.` : `1 ÷ (${num(w)} × ${num(S)}) = 1 ÷ ${under(w * S)} = ${num(Z)} Ω.`],
      sense: coil ? "At ten times the frequency it would be ten times as much." : "At ten times the frequency it would be a tenth of this.",
      proof: () => (coil ? S * quickest(f) : 1 / (S * quickest(f))),
    });
  }
  const [thing, L, tops, times] = r.pick([["a relay", 0.4, [0.1, 0.2, 0.3], [0.001, 0.002]], ["the ignition of a car", 0.005, [6, 7, 8], [0.0001, 0.0002]], ["a lifting magnet", 3, [40, 50, 60], [0.5, 0.8, 2]], ["a motor", 0.02, [8, 10, 12], [0.004, 0.005, 0.01]]] as const);
  const from = r.pick(tops), to = from * r.pick([0.2, 0.25, 0.4]), t = r.pick(times), V = (L * (from - to)) / t;
  return asked(r, "V", "What counts is by how much the current changes, and in what time.", {
    question: `The current in the coil of ${thing} falls evenly from ${num(from)} A to ${num(to)} A in ${num(t)} s. The inductance is ${henry(L)}. How large is the voltage across the coil in that time?`,
    right: { value: V, why: `The current changes by ${num(from - to)} A, which is ${num((from - to) / t)} A each second. Times ${num(L)} that is ${num(V)} V.` },
    wrong: [
      { value: (L * from) / t, why: `You used the whole ${num(from)} A. Only ${num(from - to)} A of them go in this time.`, mistake: "size-not-change", work: [`${num(L)} × ${num(from)} ÷ ${under(t)} = ${num((L * from) / t)}`] },
      { value: (L * to) / t, why: `You used the ${num(to)} A that are left. They have not changed at all, so the coil does not ask for them.`, mistake: "size-not-change", work: [`${num(L)} × ${num(to)} ÷ ${under(t)} = ${num((L * to) / t)}`] },
      { value: L * (from - to), why: "You found the change and left out the time. The same change in half the time takes twice the voltage.", mistake: "stopped-early", work: [`${num(L)} × ${num(from - to)} = ${num(L * (from - to))}`] },
    ],
    solution: [`The coil asks how fast its current changes. From ${num(from)} to ${num(to)} A it changes by ${num(from - to)} A.`, `It does so in ${num(t)} s, so by ${num(from - to)} ÷ ${under(t)} = ${num((from - to) / t)} A each second.`, `V = ${num(L)} × ${num((from - to) / t)} = ${num(V)} V.`, "The current falls instead of growing, so this voltage points the other way than when it was switched on. It tries to keep the current going."],
    sense: V > 60 ? "This is how a small supply can make a high voltage: by stopping the current of a coil quickly." : "Switched off faster, the same coil would make far more.",
    // The energy that leaves the field, shared among the charge that flows in this time.
    proof: () => (0.5 * L * (from * from - to * to)) / area((s) => from + ((to - from) * s) / t, 0, t),
  });
}

function howFast3(r: Random): Made | null {
  const kind = r.int(0, 3);
  if (kind <= 1) {
    const coil = kind === 0, [V1, f1, V2, f2, there] = r.pick([[230, 50, 120, 60, "America"], [120, 60, 240, 50, "Britain"], [100, 50, 120, 60, "California"], [110, 60, 220, 50, "Argentina"], [100, 60, 230, 50, "Germany"], [240, 50, 120, 60, "Canada"], [220, 50, 110, 60, "Taiwan"]] as const), I1 = r.pick([0.2, 0.4, 0.5, 0.8, 1, 1.5, 2, 2.4]);
    const up = V2 / V1, freq = coil ? f1 / f2 : f2 / f1, I2 = I1 * up * freq, thing = coil ? r.pick(["The coil of a magnet valve", "The coil of an old electric clock", "The coil of a pump", "The coil of a buzzer"]) : r.pick(["A capacitor in a fan", "A capacitor in a washing machine", "A capacitor in a lamp"]);
    return asked(r, "A", "Two things change: how strong the voltage is, and how fast it swings. Ask about each one alone.", {
      question: `${thing} draws ${num(I1)} A at ${V1} V and ${f1} Hz. Somebody takes it to ${there} and plugs it into ${V2} V and ${f2} Hz. What current does it draw there? Take it as an ideal ${coil ? "coil" : "capacitor"}.`,
      right: { value: I2, why: `The voltage alone gives ${num(up)} times the current, and the new frequency makes that ${num(freq)} times as much. So ${num(I1)} × ${num(up)} × ${num(freq)} = ${num(I2)} A.` },
      wrong: [
        { value: I1 * up, why: `You changed the voltage and kept the old ohms. At ${f2} Hz the ${coil ? "coil" : "capacitor"} has other ohms than at ${f1} Hz.`, mistake: "fixed-ohms", work: [`${num(I1)} × ${V2} ÷ ${V1} = ${num(I1 * up)}`] },
        { value: (I1 * up) / freq, why: coil ? "You let the coil pass more current when it goes faster. That is what a capacitor does." : "You let the capacitor pass less current when it goes faster. That is what a coil does.", mistake: "coil-cap-swapped", work: [`${num(I1)} × ${num(up)} × ${num(1 / freq)} = ${num((I1 * up) / freq)}`] },
        { value: (I1 / up) * freq, why: "You turned the voltages around. A stronger push must drive a larger current.", mistake: "upside-down", work: [`${num(I1)} × ${V1} ÷ ${V2} × ${num(freq)} = ${num((I1 / up) * freq)}`] },
        { value: I1, why: "You kept the old current. But the current is what the voltage and the ohms make of it, and both are different there.", mistake: "fixed-ohms" },
      ],
      solution: ["Change one thing at a time. The current is the voltage divided by the ohms.", `The voltage becomes ${V2} ÷ ${V1} = ${num(up)} times as large, and with it the current.`, `The frequency becomes ${f2} ÷ ${f1} = ${num(f2 / f1)} times as large. ${coil ? "The ohms of a coil go up and down with it, so the current is divided by this" : "The ohms of a capacitor go the other way, so the current is multiplied by this"}.`, `${num(I1)} × ${num(up)} ${coil ? "÷" : "×"} ${num(f2 / f1)} = ${num(I2)} A.`],
      sense: I2 > 1.6 * I1 ? "That is far more than it was made for. It would soon get too hot." : I2 < 0.7 * I1 ? "That is less than it was made for. It would work weakly, or not at all." : "That is not far from what it was made for.",
      proof: () => (coil ? (V2 / quickest(f2)) * ((I1 * quickest(f1)) / V1) : (I1 / (V1 * quickest(f1))) * V2 * quickest(f2)),
    });
  }
  if (kind === 2) {
    const [thing, C, I, V] = r.pick([["A radio", 4700, 0.5, 12], ["A small amplifier", 10000, 2, 24], ["A set of lamps", 2200, 0.4, 12], ["A model railway", 4700, 1, 16], ["A computer screen", 220, 0.5, 300], ["A doorbell camera", 1000, 0.3, 12]] as const), humps = r.pick([100, 120]), t = r.pick([0.006, 0.007, 0.008]), drop = (I * t) / (C * 1e-6);
    return asked(r, "V", "The charge that leaves is current times time. How much does the voltage sink when that much charge has gone?", {
      question: `${thing} gets its current from ${humps} humps a second. Between two humps, for ${num(t)} s, a capacitor of ${farad(C)} feeds it alone with a steady ${num(I)} A. At the start the capacitor has ${V} V. By how many volts does it sink until the next hump comes?`,
      right: { value: drop, why: `The current is C times how fast the voltage changes. So it changes by ${num(I)} ÷ ${under(C * 1e-6)} = ${num(I / (C * 1e-6))} V each second, and in ${num(t)} s by ${num(drop)} V.` },
      wrong: [
        { value: I / (C * 1e-6), why: `That is how many volts it would lose in a whole second. The gap lasts only ${num(t)} s.`, mistake: "stopped-early", work: [`${num(I)} ÷ ${under(C * 1e-6)} = ${num(I / (C * 1e-6))}`] },
        { value: V - drop, why: "That is the voltage that is left. The question asks how far it sinks.", mistake: "wrong-volts", work: [`${V} − ${num(drop)} = ${num(V - drop, 4)}`] },
        { value: I / humps / (C * 1e-6), why: `You took a whole ${humps}th of a second. But part of that time the hump itself feeds the device. The capacitor is alone for ${num(t)} s.`, mistake: "stopped-early", work: [`1 ÷ ${humps} = ${num(1 / humps)}`, `${num(I)} × ${num(1 / humps)} ÷ ${under(C * 1e-6)} = ${num(I / humps / (C * 1e-6))}`] },
        { value: C * 1e-6 * V, why: "C times V is the whole charge on the plates. What counts is how much of it leaves in this short time.", mistake: "size-not-change", work: [`${num(C * 1e-6)} × ${V} = ${num(C * 1e-6 * V)}`] },
      ],
      solution: ["For a capacitor I = C × (how fast V changes). So the voltage changes at the rate I/C.", `I/C = ${num(I)} ÷ ${under(C * 1e-6)} = ${num(I / (C * 1e-6))} V each second.`, `The gap lasts ${num(t)} s, so the voltage sinks by ${num(I / (C * 1e-6))} × ${num(t)} = ${num(drop)} V.`],
      sense: `Of ${V} V that is ${num((100 * drop) / V, 2)}%. This is the ripple that you can hear as a hum when it gets into the sound.`,
      proof: () => V - solve((v) => (v * C * 1e-6 + I * t) / (C * 1e-6) - V, -100, V),
    });
  }
  const up = r.pick([0.2, 0.3, 0.4, 0.5, 0.6]), down = r.pick([0.01, 0.005, 0.002, 0.004, 0.02]), V = r.pick([6, 9, 12, 24]), big = (V * up) / down, thing = r.pick(["an electric fence", "the ignition of a lawn mower", "a relay", "a small motor", "a magnet valve"]);
  if (big > 6000) return null;
  return asked(r, "V", "The same amperes have to go. In how much less time?", {
    question: `The current in the coil of ${thing} is built up evenly in ${num(up)} s, with ${V} V across the coil. Then a switch opens, and the current falls evenly to zero within ${num(down)} s. How large is the voltage across the coil while it falls? Leave out the resistance.`,
    right: { value: big, why: `The same change happens in ${num(up)} ÷ ${under(down)} = ${num(up / down)} times less time. So it takes ${num(up / down)} times the voltage: ${num(big)} V.` },
    wrong: [
      { value: V, why: `You gave it the ${V} V of the way up. It is the same current that has to go, but it goes much faster, and that is what a coil answers to.`, mistake: "size-not-change" },
      { value: (V * down) / up, why: "The times are turned over. The quicker change must take more voltage, not less.", mistake: "upside-down", work: [`${V} × ${num(down)} ÷ ${under(up)} = ${num((V * down) / up)}`] },
      { value: V / down, why: `You divided by ${num(down)} s and left out the ${num(up)} s of the way up. What counts is how the two times compare.`, mistake: "stopped-early", work: [`${V} ÷ ${under(down)} = ${num(V / down)}`] },
    ],
    solution: ["Neither the current nor the inductance is given, so compare the two moments instead.", "The voltage of a coil goes with how fast the current changes. Up and down it is the same number of amperes.", `Down takes ${num(down)} s in place of ${num(up)} s. That is ${num(up / down)} times as fast.`, `So the voltage is ${num(up / down)} × ${V} = ${num(big)} V, pointing the other way.`],
    sense: big > 300 ? "This is where the spark in a switch comes from, and it is how a car fires its plugs with a 12 volt battery." : "A small battery and a coil can make a voltage that the battery alone never could.",
    proof: () => { const I = area(() => V / 0.5, 0, up, 100); return fromEnergy(0.5, I, down); },
  });
}

// ---------------------------------------------------------------- 2. Ohms with a direction

const outOfStep: Idea = {
  id: "out-of-step", name: "Ohms that point in different directions",
  spot: "A resistor stands together with a coil or a capacitor, or a coil with a capacitor, and you want the ohms, the voltage or the current of the whole.",
  teach: [
    "Look at a clock on the wall, with two hands that are welded together at a right angle and turn as one. Light falls on it from above. Let the shadow of each hand on the floor be a voltage. When the one shadow is longest, the other is just nothing. That is how the voltages of a resistor and a coil behave when the same current runs through both.",
    "Now put the second hand on the tip of the first, at the same right angle. Hands of 30 and 40 reach 50 from the center. This longer hand turns along with the same rhythm, and its shadow is always the sum of the other two shadows. So the whole swings up to 50 and never to 70.",
    "That is why each box gets an arrow. The resistor points across. The coil points straight up, because its voltage comes a quarter turn early. The capacitor points straight down, because its voltage comes a quarter turn late. Up and down stand against each other: 40 up and 25 down leave 15 up.",
    "Turn up the frequency, and the arrows change their lengths. The coil's grows, the capacitor's shrinks, the resistor's stays. So always make the new arrows first, and then the triangle.",
  ],
  see: {
    demo: { plot: "impedance" },
    guess: "At 800 Hz this coil needs 40 volts for each ampere and the capacitor 10. How many do the two together need in a row: 50, 41 or 30? And below which frequency does the capacitor win?",
    saw: "They need 30, since one points up and the other down. Near 398 Hz they cancel, and the curve of the pair touches zero. Below that the capacitor is the stronger one, and above it the coil.",
  },
  plan: [
    "Bring all ohms to the frequency in the question: the coil goes with it, the capacitor against it, the resistor stays.",
    "Take the capacitor from the coil. They point opposite ways.",
    "Put what is left at a right angle to the resistor: √(R² + X²).",
    "Current = voltage divided by this length.",
    "Check: more than the longer arrow, less than the plain sum.",
  ],
  say: {
    ask: "A loudspeaker shop says that a box has 8 Ω. You measure it at another tone and find 20. Who is wrong?",
    points: ["Inside are resistance, coils and capacitors", "The ohms of coils and capacitors depend on the frequency", "They add to the resistance at a right angle", "So a box has another number at each tone, and nobody is wrong"],
    model: "Nobody is wrong. In the box there is a wire with some resistance, but also coils and capacitors. The ohms of a coil grow with the frequency and those of a capacitor fall. They stand at a right angle to the resistance, so the length of the whole arrow is another one at each tone. The 8 on the label is only a typical value.",
  },
  step: "A coil and a resistor in a row",
  before: { lesson: "algebra", what: "numbers with a direction, and how to add and multiply them" },
  make: (r, level): Made | null => tidy(level === 1 ? outOfStep1(r) : level === 2 ? outOfStep2(r) : outOfStep3(r)),
};

/** The three slips with two arrows at a right angle. */
const slantWrong = (R: number, X: number, unit: string): Made["wrong"] => [
  { value: R + X, why: `You added ${num(R)} and ${num(X)} as plain numbers. The two never reach their tops at the same moment, so the whole is less than the sum.`, mistake: "added-ohms", work: [`${num(R)} + ${num(X)} = ${num(R + X)} ${unit}`] },
  { value: abs(R - X), why: "You took one from the other. That is for a coil against a capacitor, which are half a cycle apart. The resistor is only a quarter cycle away from each.", mistake: "added-ohms", work: [`${num(max(R, X))} − ${num(min(R, X))} = ${num(abs(R - X))} ${unit}`] },
];

function outOfStep1(r: Random): Made | null {
  const kind = r.int(0, 4);
  if (kind <= 1) {
    const [a, b, c] = r.pick(TRIPLES), k = c < 20 ? r.pick([1, 2, 3, 5]) : 1, [R, X, Z] = [a * k, b * k, c * k], coil = r.chance(0.6), part = coil ? "coil" : "capacitor";
    if (kind === 0) return asked(r, "Ω", "Draw the resistor across and the other one up or down. How long is the slanted line?", {
      question: `${r.pick(["In a row stand", "In the wire to a small speaker there are", "In one box you find, in a row,", "Between two wires lie, in a row,"])} a resistor of ${R} Ω and a ${part} that has ${X} Ω at the frequency used. How many ohms do the two have together?`,
      right: { value: Z, why: `The two are a quarter cycle apart, so they stand at a right angle: √(${R}² + ${X}²) = ${Z} Ω.` },
      wrong: [...slantWrong(R, X, "Ω"), { value: (R * X) / (R + X), why: "That is the rule for two resistors side by side. These two stand in a row, and out of step.", mistake: "wrong-paths", work: [`${R} × ${X} ÷ ${R + X} = ${num((R * X) / (R + X))} Ω`] }],
      solution: [`The same current goes through both. The voltage of the resistor is in step with it, the one of the ${part} a quarter cycle ${coil ? "ahead" : "behind"}.`, `So draw ${R} across and ${X} ${coil ? "up" : "down"}.`, `The slanted line is √(${R}² + ${X}²) = √${num(Z * Z)} = ${Z} Ω.`],
      sense: `It is more than ${max(R, X)}, the larger one, and less than ${R + X}, the sum.`,
      proof: () => (coil ? rowOfThree(R, X, 0) : rowOfThree(R, 0, X)),
    });
    return asked(r, "V", "The two voltages do not reach their tops together.", {
      question: `A resistor and a ${part} stand in a row on a supply that swings. A meter shows ${R} V across the resistor alone and ${X} V across the ${part} alone. What does it show across both together?`,
      right: { value: Z, why: `The two voltages are a quarter cycle apart: √(${R}² + ${X}²) = ${Z} V.` },
      wrong: [...slantWrong(R, X, "V"), { value: max(R, X), why: "You took the larger one alone. The other one is there as well, and it does lift the whole a little.", mistake: "wrong-volts" }],
      solution: [`Both carry the same current. When it is at its top, the resistor has its full ${R} V, and the ${part} has none, because just then the ${coil ? "current stops changing" : "plates have no charge"}.`, "A quarter cycle later it is the other way around. So the voltages stand at a right angle.", `√(${R}² + ${X}²) = √${num(Z * Z)} = ${Z} V.`],
      sense: "At every single moment the two do add up to the voltage of the supply. Only their tops do not.",
      proof: () => (coil ? rowOfThree(R, X, 0) : rowOfThree(R, 0, X)),
    });
  }
  if (kind <= 3) {
    const L = 5 * r.int(2, 24), C = 5 * r.int(2, 24), left = abs(L - C), I = r.pick([0.5, 2, 3, 4]);
    if (left < 10) return null;
    const V = left * I;
    return asked(r, "A", "How many ohms are left when one works against the other?", {
      question: `A coil with ${L} Ω and a capacitor with ${C} Ω stand in a row on a voltage that swings with a peak of ${num(V)} V. Nothing else is in the circuit. How large is the peak of the current?`,
      right: { value: I, why: `The two work against each other, so ${left} Ω are left, and ${num(V)} ÷ ${left} = ${num(I)} A.` },
      wrong: [
        { value: V / (L + C), why: "You added the ohms. The two voltages are half a cycle apart, so they must be subtracted.", mistake: "lost-sign", work: [`${L} + ${C} = ${L + C} Ω`, `${num(V)} ÷ ${L + C} = ${num(V / (L + C))} A`] },
        { value: V / hypot(L, C), why: "You put them at a right angle. These two point in opposite directions.", mistake: "lost-sign", work: [`√(${L}² + ${C}²) = ${num(hypot(L, C))} Ω`, `${num(V)} ÷ ${under(hypot(L, C))} = ${num(V / hypot(L, C))} A`] },
        { value: V / L, why: `You put the whole ${num(V)} V on the coil. But the capacitor has a voltage too, and the coil gets another one than the supply gives.`, mistake: "wrong-volts", work: [`${num(V)} ÷ ${L} = ${num(V / L)} A`] },
      ],
      solution: ["In a row the coil points up and the capacitor down, so they subtract.", `${max(L, C)} − ${min(L, C)} = ${left} Ω.`, `${num(V)} ÷ ${left} = ${num(I)} A.`],
      sense: `The coil alone then has ${num(I * L)} V and the capacitor ${num(I * C)} V. ${I * min(L, C) > V ? "Both are more than the supply gives, and that is no mistake: they cancel." : "Their difference is what the supply gives."}`,
      proof: () => V / rowOfThree(0, L, C),
    });
  }
  const f = r.pick([50, 100, 200, 400, 500, 1000]), T = 1000 / f, part = r.pick(["coil", "capacitor", "both"] as const), late = part === "both" ? T / 8 : T / 4;
  const names = { coil: "An ideal coil", capacitor: "An ideal capacitor", resistor: "A resistor", both: "A coil and a resistor in a row, with equal ohms" } as const;
  const tells = {
    coil: "In an ideal coil the voltage is at its top a full quarter cycle before the current.", capacitor: "In a capacitor the current comes first, and the voltage a quarter cycle later.",
    resistor: "In a resistor both reach their tops at the same moment.", both: "Equal arrows across and up give a slant of 45°, and so the voltage is an eighth of a cycle ahead.",
  } as const;
  const all = ["coil", "capacitor", "resistor", "both"] as const;
  return {
    question: `A closed box hangs on a supply with ${f} cycles a second. The voltage across the box reaches its top ${num(late)} thousandths of a second ${part === "capacitor" ? "after" : "before"} the current. What may be in the box?`,
    right: { text: names[part], value: part, why: tells[part] },
    wrong: all.filter((p) => p !== part).map((p) => ({
      text: names[p], value: p, why: `${tells[p]} Here it is ${part === "both" ? "an eighth" : "a quarter"} of a cycle ${part === "capacitor" ? "behind" : "ahead"}.`,
      mistake: p === "resistor" ? "size-not-change" : p === "capacitor" || part === "capacitor" ? "coil-cap-swapped" : "stopped-early",
      ...(p !== "resistor" && p !== "capacitor" && part !== "capacitor" && { work: ["The voltage is ahead, so there must be a coil.", "How far ahead it is was not worked out."] }),
    })),
    solution: [`One cycle takes 1000 ÷ ${f} = ${num(T)} thousandths of a second.`, `${num(late)} of ${num(T)} is ${part === "both" ? "an eighth" : "a quarter"} of a cycle, and the voltage is ${part === "capacitor" ? "behind" : "ahead"}.`, `${tells[part]} That fits.`],
    sense: "A coil needs a push before its current grows. A capacitor needs a current before it has a voltage. That settles who comes first.",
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
  const kind = r.int(0, 2), story = r.pick([`${capital(an(part))} has ${num(old)} Ω at ${num(f1)} Hz. It stands in a row with a resistor of ${R} Ω`, `A resistor of ${R} Ω and ${an(part)} stand in a row. At ${num(f1)} Hz the ${part} alone has ${num(old)} Ω`, `In a row with ${an(R)} Ω resistor there is ${an(part)} that has ${num(old)} Ω at ${num(f1)} Hz`]);
  const change = coil ? `The ohms of a coil go with the frequency. At ${num(f2)} Hz it has ${num(old)} ${up ? "×" : "÷"} ${k} = ${X} Ω.` : `The ohms of a capacitor go against the frequency. At ${num(f2)} Hz it has ${num(old)} ${up ? "÷" : "×"} ${k} = ${X} Ω.`;
  const proof = () => { const now = coil ? (old / quickest(f1)) * quickest(f2) : (old * quickest(f1)) / quickest(f2); return coil ? rowOfThree(R, now, 0) : rowOfThree(R, 0, now); };
  if (kind <= 1) return asked(r, "Ω", `First the ohms of the ${part} at ${num(f2)} Hz. Then remember that the two are a quarter cycle apart.`, {
    question: `${story}. How many ohms does the pair have at ${num(f2)} Hz?`,
    right: { value: Z, why: `At ${num(f2)} Hz the ${part} has ${X} Ω. At a right angle to ${R} that gives √(${R}² + ${X}²) = ${Z} Ω.` },
    wrong: [
      { value: hypot(R, old), why: `You kept the ${num(old)} Ω. They belong to ${num(f1)} Hz.`, mistake: "fixed-ohms", work: [`√(${R}² + ${num(old)}²) = ${num(hypot(R, old))} Ω`] },
      { value: R + X, why: `The ${X} Ω at the new frequency are right. But then you added them as plain numbers, and the two are out of step.`, mistake: "added-ohms", work: [`${R} + ${X} = ${R + X} Ω`] },
      { value: hypot(R, swapped), why: coil ? "You let the ohms of the coil go against the frequency. That is what a capacitor does." : "You let the ohms of the capacitor go along with the frequency. That is what a coil does.", mistake: "coil-cap-swapped", work: [`${num(old)} ${coil === up ? "÷" : "×"} ${k} = ${num(swapped)}`, `√(${R}² + ${num(swapped)}²) = ${num(hypot(R, swapped))} Ω`] },
      { value: X, why: `That is the ${part} alone at the new frequency. The resistor is in the row as well.`, mistake: "stopped-early", work: [`${num(old)} ${coil === up ? "×" : "÷"} ${k} = ${X} Ω`] },
    ],
    solution: [up ? `${num(f2)} Hz is ${timesAs(k)} as fast as ${num(f1)} Hz.` : `${num(f2)} Hz is ${num(f1)} ÷ ${k}, so everything changes ${k} times more slowly.`, change, `The resistor does not care about the frequency. It keeps its ${R} Ω.`, `Draw ${R} across and ${X} ${coil ? "up" : "down"}. The slanted line is √(${num(R * R)} + ${num(X * X)}) = ${Z} Ω.`],
    sense: `It is between ${max(R, X)} and ${R + X}, as it must be for two arrows at a right angle.`,
    proof,
  });
  const I = r.pick([0.5, 2, 3, 0.2]), V = I * Z;
  return asked(r, "A", `The volts divided by the ohms of the pair. So first find those at ${num(f2)} Hz.`, {
    question: `${story}. Now a voltage with a peak of ${num(V)} V at ${num(f2)} Hz drives the two. How large is the peak of the current?`,
    right: { value: I, why: `At ${num(f2)} Hz the pair has √(${R}² + ${X}²) = ${Z} Ω, and ${num(V)} ÷ ${Z} = ${num(I)} A.` },
    wrong: [
      { value: V / hypot(R, old), why: `You worked with the ${num(old)} Ω of ${num(f1)} Hz. The voltage swings at ${num(f2)} Hz.`, mistake: "fixed-ohms", work: [`√(${R}² + ${num(old)}²) = ${num(hypot(R, old))} Ω`, `${num(V)} ÷ ${under(hypot(R, old))} = ${num(V / hypot(R, old))} A`] },
      { value: V / (R + X), why: "You added the two as plain numbers. They are a quarter cycle apart.", mistake: "added-ohms", work: [`${R} + ${X} = ${R + X} Ω`, `${num(V)} ÷ ${R + X} = ${num(V / (R + X))} A`] },
      { value: V / R, why: `You gave the resistor the whole ${num(V)} V. A part of them is across the ${part}.`, mistake: "wrong-volts", work: [`${num(V)} ÷ ${R} = ${num(V / R)} A`] },
      { value: Z, why: "That is how many ohms the pair has. Now find the current.", mistake: "stopped-early", work: [`√(${R}² + ${X}²) = ${Z} Ω`] },
    ],
    solution: [change, `At a right angle to the ${R} Ω of the resistor that makes √(${num(R * R)} + ${num(X * X)}) = ${Z} Ω.`, `So each ampere needs ${Z} V, and ${num(V)} V drive ${num(V)} ÷ ${Z} = ${num(I)} A.`],
    sense: `The resistor then has ${num(I * R)} V and the ${part} ${num(I * X)} V, and √(${num(I * R)}² + ${num(I * X)}²) is ${num(V)} again.`,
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
    return asked(r, "Ω", "Three parts, three answers to a new frequency. Work out each one alone, and only then put them together.", {
      question: `A resistor of ${R} Ω, a coil and a capacitor stand in a row. At ${f1} Hz the coil has ${L} Ω and the capacitor ${C} Ω. How many ohms do the three have together at ${num(f1 * k)} Hz?`,
      right: { value: Z, why: `At ${num(f1 * k)} Hz the coil has ${L * k} Ω and the capacitor ${now} Ω. That leaves ${X} Ω upward, and √(${R}² + ${X}²) = ${Z} Ω.` },
      wrong: [
        { value: hypot(R, abs(L * k - C)), why: `You changed the coil and left the capacitor at ${C} Ω. It has fewer ohms at the higher frequency.`, mistake: "fixed-ohms", work: [`${L * k} against ${C}: ${abs(L * k - C)} Ω are left`, `√(${R}² + ${abs(L * k - C)}²) = ${num(hypot(R, L * k - C))} Ω`] },
        { value: hypot(R, L * k + now), why: "You added the coil and the capacitor. They point in opposite directions, so one takes away from the other.", mistake: "lost-sign", work: [`${L * k} + ${now} = ${L * k + now} Ω`, `√(${R}² + ${L * k + now}²) = ${num(hypot(R, L * k + now))} Ω`] },
        { value: R + X, why: "Coil and capacitor are right. But the resistor stands at a right angle to them, and you added it as a plain number.", mistake: "added-ohms", work: [`${R} + ${X} = ${R + X} Ω`] },
        { value: hypot(R, L - C), why: `Those are the ohms at ${f1} Hz. At ${num(f1 * k)} Hz both the coil and the capacitor have others.`, mistake: "fixed-ohms", work: [`√(${R}² + ${abs(L - C)}²) = ${num(hypot(R, L - C))} Ω`] },
      ],
      solution: [`The frequency becomes ${timesAs(k)} as high.`, `The coil goes along: ${L} × ${k} = ${L * k} Ω. The capacitor goes the other way: ${C} ÷ ${k} = ${now} Ω. The resistor keeps its ${R} Ω.`, `Coil up, capacitor down: ${L * k} − ${now} = ${X} Ω are left, pointing up.`, `At a right angle to the resistor: √(${num(R * R)} + ${num(X * X)}) = ${Z} Ω.`],
      sense: `${L > C ? "The coil had won before, and now it wins more clearly." : L === C ? `At ${f1} Hz the two cancelled, and only the ${R} Ω were left.` : `At ${f1} Hz the capacitor was the stronger one. In between there is a frequency where the two cancel.`}`,
      proof: () => rowOfThree(R, (L / quickest(f1)) * quickest(f1 * k), (C * quickest(f1)) / quickest(f1 * k)),
    });
  }
  if (kind === 2) {
    const [a, b, c] = r.pick(TRIPLES), m = c <= 17 ? r.pick([1, 2, 4]) : 1, [R, X, Z] = [a * m, b * m, c * m], I1 = r.pick([0.5, 1, 2, 0.4]), I2 = r.pick([0.5, 1, 2, 0.8]), f = r.pick([50, 60]), thing = r.pick(["pump", "magnet valve", "large relay", "door opener", "transformer that has nothing connected to it"]);
    const V1 = R * I1, V2 = Z * I2, w = 2 * PI * f, H = X / w;
    if (V1 > 24 || V1 < 2 || V2 > 240 || V2 < 12) return null;
    const given = `The coil of a ${thing} is tested twice. On a steady ${num(V1)} V it draws ${num(I1)} A. On a swinging voltage of ${num(V2)} V at ${f} Hz it draws ${num(I2)} A.`;
    const base = [`Steady current: the inductance does not matter, only the wire. R = ${num(V1)} ÷ ${under(I1)} = ${R} Ω.`, `Swinging current: now the whole arrow counts. Its length is ${num(V2)} ÷ ${under(I2)} = ${Z} Ω.`, `The wire is the part across, and the inductance the part up. So the part up is √(${Z}² − ${R}²) = ${X} Ω.`];
    const proofX = () => solve((x) => rowOfThree(V1 / I1, x, 0) * I2 - V2, 0, 1000);
    return asked(r, "henry", "First the ohms of the inductance alone. Then ω L gives you L.", {
      question: `${given} How large is its inductance?`,
      right: { value: H, why: `The inductance alone makes √(${Z}² − ${R}²) = ${X} Ω. That is ω L with ω = ${num(w)}, so L = ${X} ÷ ${under(w)} = ${num(H)} henry.` },
      wrong: [
        { value: Z / w, why: `You put all ${Z} Ω on the inductance. A part of them belongs to the wire, as the first test shows.`, mistake: "stopped-early", work: [`${Z} ÷ ${under(w)} = ${num(Z / w)}`] },
        { value: X / f, why: `The ${X} Ω are right. But they are ω L and not f L, and ω is 6.283 × ${f}.`, mistake: "omega-f", work: [`${X} ÷ ${f} = ${num(X / f)}`] },
        { value: (Z - R) / w, why: "You took the wire away as a plain number. It stands at a right angle to the inductance.", mistake: "added-ohms", work: [`${Z} − ${R} = ${Z - R} Ω`, `${Z - R} ÷ ${under(w)} = ${num((Z - R) / w)}`] },
        { value: R / w, why: `The ${R} Ω belong to the wire. That is the part across, and the inductance is the part up.`, mistake: "stopped-early", work: [`${R} ÷ ${under(w)} = ${num(R / w)}`] },
      ],
      solution: [...base, `That is ω L, and ω = 6.283 × ${f} = ${num(w)}. So L = ${X} ÷ ${under(w)} = ${num(H)} henry.`],
      sense: "Two easy measurements with plain meters, and you know what is inside the coil without unwinding it.",
      proof: () => proofX() / quickest(f),
    });
  }
  if (kind === 3) {
    const q = r.pick([4, 9, 2.25, 16, 0.25, 6.25]), L = r.pick([4, 8, 10, 12, 16, 20, 40]), C = L * q, f = r.pick([50, 100, 200, 300, 400, 1000]), found = f * sqrt(q), place = r.pick(["loudspeaker box", "filter", "tone control", "small test circuit"]);
    return asked(r, "Hz", "At the frequency you look for, the two have equal ohms. Let the frequency become x times as high and write down both.", {
      question: `A coil and a capacitor stand in a row in a ${place}. At ${num(f)} Hz the coil has ${L} Ω and the capacitor ${num(C)} Ω. At how many Hz do the two cancel?`,
      right: { value: found, why: `At x times the frequency the coil has ${L} x and the capacitor ${num(C)}/x. They are equal when x² = ${num(q)}, so x = ${num(sqrt(q))}.` },
      wrong: [
        { value: f * q, why: "You changed the coil until it matched the capacitor, and kept the capacitor as it was. But both change, and they come to meet each other.", mistake: "fixed-ohms", work: [`${num(C)} ÷ ${L} = ${num(q)}`, `${num(f)} × ${num(q)} = ${num(f * q)} Hz`] },
        { value: f / sqrt(q), why: q > 1 ? "You went down in frequency. There the capacitor gets even stronger and the coil weaker." : "You went up in frequency. There the coil gets even stronger and the capacitor weaker.", mistake: "coil-cap-swapped", work: [`${num(f)} ÷ ${under(sqrt(q))} = ${num(f / sqrt(q))} Hz`] },
        { value: round(found * TURN), why: "The factor 2π is in both frequencies alike. When you only compare them, it does not come in.", mistake: "omega-f", work: [`${num(found)} × 6.283 = ${num(found * TURN)}`] },
      ],
      solution: ["Let the frequency become x times as high. Then the coil has x times its ohms, and the capacitor has its ohms divided by x.", `They cancel when both are equal: ${L} x = ${num(C)}/x.`, `Multiply by x and divide by ${L}: x² = ${num(q)}, so x = ${num(sqrt(q))}.`, `${num(sqrt(q))} × ${num(f)} = ${num(found)} Hz.`],
      sense: `There the coil has ${num(L * sqrt(q))} Ω, and the capacitor as well.`,
      proof: () => solve((g) => (L / quickest(f)) * quickest(g) - (C * quickest(f)) / quickest(g), f / 20, f * 20),
    });
  }
  const [a, b, c] = r.pick(TRIPLES.filter((t) => t[2] <= 20)), m = r.pick([0.5, 1, 0.2, 0.25]), I1 = a * m, I2 = b * m, I = c * m, V = r.pick([12, 24, 60, 120, 230]), coil = r.chance(0.6), part = coil ? "coil" : "capacitor";
  const R = V / I1, X = V / I2;
  if (!Number.isInteger(R * 2) || !Number.isInteger(X * 2)) return null;
  return asked(r, "A", "Side by side both have the same voltage. So here it is the two currents that stand at a right angle.", {
    question: `A heater of ${num(R)} Ω and an ideal ${part} with ${num(X)} Ω are connected side by side to a supply that swings with ${V} V. The meter shows effective values. What current does the supply deliver?`,
    right: { value: I, why: `The heater takes ${num(I1)} A in step with the voltage, the ${part} ${num(I2)} A a quarter cycle out of step. Together √(${num(I1)}² + ${num(I2)}²) = ${num(I)} A.` },
    wrong: [
      { value: I1 + I2, why: "You added the two currents as plain numbers. They do not reach their tops together.", mistake: "added-ohms", work: [`${num(I1)} + ${num(I2)} = ${num(I1 + I2)} A`] },
      { value: V / hypot(R, X), why: "You joined the ohms as if the two stood in a row. Side by side each has the whole voltage, and the currents come together.", mistake: "wrong-paths", work: [`√(${num(R)}² + ${num(X)}²) = ${num(hypot(R, X))} Ω`, `${V} ÷ ${under(hypot(R, X))} = ${num(V / hypot(R, X))} A`] },
      { value: I1, why: `That is the heater alone. The supply also has to deliver what runs in and out of the ${part}.`, mistake: "wrong-paths", work: [`${V} ÷ ${under(R)} = ${num(I1)} A`] },
    ],
    solution: [`Side by side both have the same ${V} V. So find each current by itself.`, `Heater: ${V} ÷ ${under(R)} = ${num(I1)} A, in step with the voltage.`, `${capital(part)}: ${V} ÷ ${under(X)} = ${num(I2)} A, a quarter cycle ${coil ? "late" : "early"}.`, `At a right angle: √(${num(I1 * I1)} + ${num(I2 * I2)}) = ${num(I)} A.`],
    sense: `Only the heater uses power. The current of ${num(I2)} A only runs back and forth, and the wires have to carry it all the same.`,
    proof: () => peak((t) => (V / R) * cos(t) + (coil ? 1 : -1) * (V / X) * sin(t)),
  });
}

// ---------------------------------------------------------------- 3. Around the loop and at the joint

/** Two resistors side by side, and what they make. */
const PAIRS = [[3, 6, 2], [4, 12, 3], [6, 12, 4], [5, 20, 4], [10, 15, 6], [12, 24, 8], [10, 40, 8], [20, 30, 12], [8, 8, 4], [6, 6, 3], [12, 12, 6], [18, 9, 6], [20, 5, 4], [15, 30, 10], [30, 6, 5]] as const;
const side = (a: number, b: number) => (a * b) / (a + b);

const twoRules: Idea = {
  id: "two-rules", name: "Around the loop and at the joint",
  spot: "Several parts are joined to one or more batteries, and you look for a current in one wire or a voltage across one part. The bridge belongs here too.",
  teach: [
    "Think of a ski area. A lift takes the skiers up 9 floors, and the slopes bring them down again. Whichever slope you take, when you stand at the lift once more, you have come down exactly 9 floors. That is the rule for a loop. The battery is the lift, the resistors are the slopes, and the voltage is the height.",
    "Halfway down, the slope forks. Three skiers arrive in each moment. If two of them take the left way, one takes the right. Nobody vanishes and nobody waits at the fork. That is the rule for a joint, and the skiers are the current.",
    "Try it. 9 volts drive a current through 1 Ω, and then on through 6 Ω and 3 Ω side by side. Say 3 A leave the battery. They lose 3 V in the 1 Ω, and 6 V are left. These 6 V drive 1 A through the 6 Ω and 2 A through the 3 Ω, together 3 A. Everything fits.",
    "And a bridge? Two slopes stand side by side, with a hut halfway down each. A path joins the two huts. If the huts are at the same height, nobody slides along the path. For that, both slopes must use up the same share of the height above the hut.",
  ],
  see: {
    demo: { module: "circuit", params: { voltage: 12, resistance1: 6, resistance2: 12, parallel: 0 }, sliders: ["parallel", "resistance1", "resistance2"] },
    guess: "Two lamps of 6 and 12 Ω stand in a row on 12 V. Read off the total current. Now you will join them side by side. Will it be a little more, twice as much, or more than four times as much? Work it out with the two rules, then switch.",
    saw: "It goes from 0.67 A to 3 A. In a row one and the same current has to pass 6 + 12 = 18 Ω. Side by side each lamp has all 12 V: 2 A run through the 6 Ω and 1 A through the 12 Ω. At the joint they add up to 3 A. Together they act like 4 Ω, less than either one.",
  },
  plan: [
    "Draw the circuit. Give every loop its own current, with an arrow.",
    "In a part that two loops share, the current is the one less the other.",
    "Write one line for each loop: what the battery lifts, the resistors take away, ohms times amperes each.",
    "Solve the lines. Then put the currents back and see whether every loop and every joint comes out right.",
  ],
  say: {
    ask: "Two lamps stand in a row on a battery. Which one gets the current first, and is there less left for the second?",
    points: ["The same current runs through both, everywhere in the row", "It starts everywhere at practically the same moment", "Electrons are not used up", "What the lamps share out is the voltage"],
    model: "Neither is first in a way that matters. The wire is full of electrons, and they all begin to move at practically the same moment. As many leave the first lamp as go into it, or they would pile up inside. So the current is the same in both. What the lamps share is the voltage. Each takes a part of it, and together they take all that the battery gives.",
  },
  step: "Two rules for any tangle",
  before: { lesson: "resonance", what: "what a resistor, a coil and a capacitor each ask for" },
  make: (r, level): Made | null => tidy(level === 1 ? twoRules1(r) : level === 2 ? twoRules2(r) : twoRules3(r)),
};

function twoRules1(r: Random): Made | null {
  const kind = r.int(0, 3);
  if (kind === 0) {
    const out1 = r.int(3, 25) / 10, out2 = r.int(3, 25) / 10, more = r.chance(0.5) ? r.int(2, 9) / 10 : 0, total = out1 + out2 + more, sum = Number(total.toFixed(1));
    return asked(r, "A", "As much comes in as goes out.", {
      question: more ? `In the fuse box of a camper one wire brings ${num(sum)} A from the battery to a joint. From there ${num(out1)} A go to the fridge and ${num(more)} A to the radio. The rest goes to the lamps. How much is that?` : `One wire brings ${num(sum)} A to a joint, and two wires lead away from it. A meter in one of them shows ${num(out1)} A. What does the other one carry?`,
      right: { value: out2, why: `What comes in goes out: ${num(sum)} − ${num(out1)}${more ? ` − ${num(more)}` : ""} = ${num(out2)} A.` },
      wrong: [
        { value: sum + out1 + more, why: "You added what goes away to what comes in. The arrows point opposite ways at the joint.", mistake: "lost-sign", work: [`${num(sum)} + ${num(out1)}${more ? ` + ${num(more)}` : ""} = ${num(sum + out1 + more)} A`] },
        { value: sum, why: "You let the whole current go on. But a part of it has turned off at the joint.", mistake: "wrong-paths" },
        { value: sum / (more ? 3 : 2), why: "You shared the current out in equal parts. The parts are equal only if the ways are equally easy, and here one is given already.", mistake: "wrong-paths", work: [`${num(sum)} ÷ ${more ? 3 : 2} = ${num(sum / (more ? 3 : 2))} A`] },
      ],
      solution: ["No charge can pile up in a joint. So as much goes out as comes in.", `${num(sum)} A come in.${more ? ` ${num(out1)} and ${num(more)} A of them are accounted for.` : ` ${num(out1)} A of them leave by the first wire.`}`, `${num(sum)} − ${num(out1)}${more ? ` − ${num(more)}` : ""} = ${num(out2)} A.`],
      sense: "Add up everything that leaves, and you must get back what came in.",
      proof: () => solve((x) => out1 + more + x - sum, 0, 20),
    });
  }
  if (kind === 1) {
    const [a, b] = r.pick([["a lamp", "a heating wire"], ["a motor", "a lamp"], ["a buzzer", "a resistor"], ["a string of tiny lights", "a resistor"], ["a small heater", "a fan"]] as const), I = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1.2, 1.5, 2]), share = r.pick([0.5, 0.25, 0.4]);
    return {
      question: `${capital(a)} and ${b} stand in a row on a battery. A meter in the wire before ${a.replace(/^an? /, "the ")} shows ${num(I)} A. What does a second meter show, in the wire after ${a.replace(/^an? /, "the ")} and before ${b.replace(/^an? /, "the ")}?`,
      right: { text: `${num(I)} A as well`, value: I, why: "In a row there is only one way. What goes in must come out, or charge would pile up." },
      wrong: [
        { text: `Less, perhaps ${num(I * share)} A, since ${a.replace(/^an? /, "the ")} has used some up`, value: "less", why: `${capital(a.replace(/^an? /, "the "))} uses up voltage and not current. If electrons stayed inside, it would be charged up more and more.`, mistake: "used-up-current" },
        { text: `Nothing, since ${a.replace(/^an? /, "the ")} needs all of it`, value: "nothing", why: `Then ${b.replace(/^an? /, "the ")} would never run. And in ${a.replace(/^an? /, "the ")} the electrons would pile up without end.`, mistake: "used-up-current" },
      ],
      solution: ["Look at the wire between the two. There is no joint, so there is only one way.", `Each moment as many electrons leave ${a.replace(/^an? /, "the ")} as enter it. Otherwise it would fill up with charge, and the push of this charge would stop the current at once.`, `So the second meter shows ${num(I)} A too.`],
      sense: "You could put the meter anywhere in the row, even behind both, and it would show the same.",
      proof: () => { let inside = 0, out = 0; for (let i = 0; i < 4000; i++) { out = inside * 5; inside += (I - out) * 0.01; } return Number(out.toFixed(6)); },
    };
  }
  const [A, B, both] = r.pick(PAIRS), V = both * r.pick([1, 2, 3, 4]);
  const total = V / both;
  if (V > 60) return null;
  return asked(r, "A", "Both lie between the same two points. So each has the full voltage, and the currents add.", {
    question: `A lamp of ${A} Ω and a heating wire of ${B} Ω are joined side by side to ${an(V)} V battery. How much current does the battery deliver?`,
    right: { value: total, why: `The lamp takes ${V} ÷ ${A} = ${num(V / A)} A and the wire ${V} ÷ ${B} = ${num(V / B)} A, together ${num(total)} A.`},
    wrong: [
      { value: V / (A + B), why: "You put the two in a row. But side by side each has a way of its own.", mistake: "wrong-paths", work: [`${V} ÷ ${A + B} = ${num(V / (A + B))} A`] },
      { value: V / min(A, B), why: "That is the current through the easier way alone. The other one takes some as well.", mistake: "wrong-paths", work: [`${V} ÷ ${min(A, B)} = ${num(V / min(A, B))} A`] },
      { value: V / (2 * A) + V / (2 * B), why: `You gave each of them half of the ${V} V. Side by side both have all of it, for both lie between the same two points.`, mistake: "wrong-volts", work: [`${num(V / 2)} ÷ ${A} + ${num(V / 2)} ÷ ${B} = ${num(total / 2)} A`] },
    ],
    solution: [`Side by side, both have the full ${V} V.`, `Lamp: ${V} ÷ ${A} = ${num(V / A)} A. Wire: ${V} ÷ ${B} = ${num(V / B)} A.`, `At the joint the two come together: ${num(total)} A.`],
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
      : `A network has two windows. In the left one there are ${an(V)} V battery and ${A} Ω. The bar in the middle has ${M} Ω, and the right window has ${R} Ω of its own. ${{ mid: "How many amperes flow through the middle bar?", J: "How many amperes run around the right window?", I: "How many amperes does the battery give?" }[want]}`;
    const wrong: Made["wrong"] = [
      ...(want === "I" ? [] : [{ value: I, why: `${num(I)} A is what the battery gives. Behind the ${A} Ω this current has two ways.`, mistake: "wrong-paths", work: [`${num(V)} ÷ (${A} + ${both}) = ${num(I)} A`] }]),
      ...(want === "mid" ? [{ value: J, why: `That is the current through the ${R} Ω. You were asked about the ${M} Ω.`, mistake: "stopped-early", work: [`${num(I)} × ${M} ÷ ${M + R} = ${num(J)} A`] }] : [{ value: mid, why: `That is the current through the ${M} Ω${want === "J" ? `. You were asked about the ${R} Ω` : ". The other way takes some as well"}.`, mistake: want === "J" ? "stopped-early" : "wrong-paths", work: [`${num(I)} × ${R} ÷ ${M + R} = ${num(mid)} A`] }]),
      { value: V / (want === "J" ? A + R : A + M), why: `You left out the ${want === "J" ? M : R} Ω. It draws current as well, and that changes everything behind the battery.`, mistake: "wrong-paths", work: [`${num(V)} ÷ ${want === "J" ? A + R : A + M} = ${num(V / (want === "J" ? A + R : A + M))} A`] },
      { value: V / { mid: M, J: R, I: A }[want], why: `You put the whole ${num(V)} V on the ${{ mid: M, J: R, I: A }[want]} Ω alone. ${want === "I" ? "But behind it there are more ohms, and they need volts too." : `But the ${A} Ω in front take their share first.`}`, mistake: "wrong-volts", work: [`${num(V)} ÷ ${{ mid: M, J: R, I: A }[want]} = ${num(V / { mid: M, J: R, I: A }[want])} A`] },
      { value: V / (A + M + R), why: "You put all three in one row. But two of them stand side by side.", mistake: "wrong-paths", work: [`${num(V)} ÷ ${A + M + R} = ${num(V / (A + M + R))} A`] },
    ];
    return asked(r, "A", car ? "First find what the two make side by side. Then the current of the battery, and then how it divides." : `Left: ${num(V)} = ${A} I + ${M} (I − J). Right: 0 = ${R} J − ${M} (I − J).`, {
      question, right: { value: right, why: `The battery gives ${num(I)} A. Of these, ${num(mid)} A take the ${M} Ω and ${num(J)} A the ${R} Ω.` }, wrong,
      solution: [
        `Let I run around ${car ? "the battery, the cable and the lamp, and J around the lamp and the heater" : "the left window and J around the right one"}. The ${M} Ω then carry I − J.`,
        `Second loop: 0 = ${R} J − ${M} (I − J). So ${M + R} J = ${M} I, and J = ${num(M / (M + R))} I.`,
        `First loop: ${num(V)} = ${A} I + ${M} (I − J). With J put in, that is ${num(V)} = ${A + both} I, so I = ${num(I)} A.`,
        `J = ${num(J)} A, and through the ${M} Ω go ${num(I)} − ${num(J)} = ${num(mid)} A.`,
      ],
      sense: `Check: ${num(mid)} A × ${M} Ω and ${num(J)} A × ${R} Ω are both ${num(mid * M)} V, as it must be side by side. And ${num(mid * M)} V + ${num(I)} A × ${A} Ω = ${num(V)} V.`,
      // No currents around windows here: find the voltage behind the first resistor at which nothing piles up.
      proof: () => { const u = solve((v) => v / M + v / R - (V - v) / A, 0, V); return { mid: u / M, J: u / R, I: (V - u) / A }[want]; },
    });
  }
  if (kind === 3) {
    const a = r.pick([40, 50, 60, 80, 100, 120, 200]), q = r.pick([0.5, 0.6, 1.5, 2, 2.5, 3, 0.25, 4]), b = a * q, c = r.pick([30, 50, 60, 90, 150, 240, 300]), x = c * q;
    if (a === c || !Number.isInteger(b) || b + c - a <= 0) return null;
    const story = r.pick(["A bridge", "In a kitchen scale there is a bridge. It", "A thermometer for ovens uses a bridge. It"]);
    return asked(r, "Ω", `${a}/${b} = ${c}/x.`, {
      question: `${story} has ${a} Ω above ${b} Ω on the left. On the right there is ${c} Ω above an unknown resistor. The meter between the two corners shows nothing. How large is the unknown one?`,
      right: { value: x, why: `Both sides share the voltage in the same way. On the left the lower one has ${num(q)} times the upper one, so ${num(q)} × ${c} = ${num(x)} Ω.` },
      wrong: [
        { value: b + c - a, why: "You kept the difference the same on both sides. But the voltage is shared by the ratio of the two, not by their difference.", mistake: "adds-not-multiplies", work: [`${b} − ${a} = ${num(b - a)}`, `${c} ${b < a ? "−" : "+"} ${num(abs(b - a))} = ${num(b + c - a)} Ω`] },
        { value: c / q, why: "The ratio went in upside down. On both sides it must be the upper one over the lower one.", mistake: "upside-down", work: [`${c} × ${a} ÷ ${b} = ${num(c / q)} Ω`] },
        { value: b, why: `You gave it the same ${b} Ω as on the left. But the one above it is not the same either.`, mistake: "adds-not-multiplies" },
      ],
      solution: ["No current through the meter means that both corners are at the same voltage.", `So on both sides the same share of the voltage is used up above the corner. The ratio of lower to upper must be the same.`, `On the left it is ${b} ÷ ${a} = ${num(q)}.`, `So on the right the lower one has ${num(q)} × ${c} = ${num(x)} Ω.`],
      sense: `With 10 V on the bridge, both corners stand at ${num((10 * q) / (1 + q))} V above the bottom.`,
      proof: () => solve((v) => v / (c + v) - b / (a + b), 0.01, 1e5),
    });
  }
  const V1 = r.pick([13.8, 14.4, 14.2, 5, 9, 28.8]), V2 = V1 > 20 ? r.pick([24.8, 25.2]) : V1 > 13 ? r.pick([11.8, 12, 12.4]) : V1 === 5 ? r.pick([3.6, 3.8]) : r.pick([7.2, 8.4]), R = V1 > 13 ? r.pick([0.1, 0.2, 0.25, 0.4]) : r.pick([0.5, 1.5, 2]), I = (V1 - V2) / R;
  return asked(r, "A", "The charger and the battery push against each other. What is left to drive the current?", {
    question: `A charger of ${num(V1)} V is connected to a battery that has ${num(V2)} V, plus to plus and minus to minus. All the resistance in the loop together is ${num(R)} Ω. What current flows into the battery?`,
    right: { value: I, why: `The two work against each other: ${num(V1)} − ${num(V2)} = ${num(V1 - V2)} V are left, and ${num(V1 - V2)} ÷ ${under(R)} = ${num(I)} A.` },
    wrong: [
      { value: (V1 + V2) / R, why: "You added the two voltages. With plus on plus they push in opposite directions around the loop.", mistake: "lost-sign", work: [`${num(V1)} + ${num(V2)} = ${num(V1 + V2)} V`, `${num(V1 + V2)} ÷ ${under(R)} = ${num((V1 + V2) / R)} A`] },
      { value: V1 / R, why: "You counted the charger alone. The battery pushes back with its own voltage.", mistake: "wrong-volts", work: [`${num(V1)} ÷ ${under(R)} = ${num(V1 / R)} A`] },
      { value: V1 - V2, why: "Those are the volts that are left over. Divide them by the ohms.", mistake: "stopped-early", work: [`${num(V1)} − ${num(V2)} = ${num(V1 - V2)}`] },
    ],
    solution: ["Go around the loop once, in the direction of the current.", `The charger lifts by ${num(V1)} V. Through the battery you come down by ${num(V2)} V, for you enter it at the plus. The resistance takes ${num(R)} times the current.`, `So ${num(V1)} − ${num(V2)} − ${num(R)} I = 0.`, `I = ${num(V1 - V2)} ÷ ${under(R)} = ${num(I)} A.`],
    sense: "As the battery fills, its voltage climbs, less is left over, and the current gets smaller by itself.",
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
        ? `A car will not start. Its tired battery has ${num(E2)} V and ${num(r2)} Ω inside. With thick cables a second battery with ${num(E1)} V and ${num(r1)} Ω is put beside it, plus to plus and minus to minus. The starter has ${num(R)} Ω. ${all ? "What current goes through the starter?" : "What current does the second battery give?"}`
        : `Two batteries feed one resistor of ${R} Ω, side by side, plus to plus. The first has ${num(E1)} V with ${r1} Ω in a row, the second ${num(E2)} V with ${r2} Ω in a row. ${all ? `What current goes through the ${R} Ω?` : `What current does the ${num(E1)} V battery give?`}`,
      right: { value: right, why: `The two loops give ${num(I1)} A from the one battery and ${num(I2)} A from the other. ${all ? `Together that is ${num(I1 + I2)} A.` : `Both go through the ${car ? "starter" : "resistor"}, which then has ${num(U)} V.`}` },
      wrong: [
        { value: E1 / (r1 + R), why: "You left out the other battery. It adds current to the same resistor, and that changes the voltage there.", mistake: "wrong-paths", work: [`${num(E1)} ÷ (${num(r1)} + ${num(R)}) = ${num(E1 / (r1 + R))} A`] },
        { value: all ? I1 : I1 + I2, why: all ? `That is the current of the ${num(E1)} V battery alone. The other one gives some as well.` : `That is what goes through the ${car ? "starter" : "resistor"}. It comes from two batteries.`, mistake: all ? "wrong-paths" : "stopped-early" },
        { value: (E1 + E2) / (r1 + r2 + R), why: "You put the two batteries in one row and added their voltages. They stand side by side, plus on plus.", mistake: "wrong-paths", work: [`${num(E1 + E2)} ÷ ${under(r1 + r2 + R)} = ${num((E1 + E2) / (r1 + r2 + R))} A`] },
        { value: E1 / R, why: `You put the whole ${num(E1)} V on the ${num(R)} Ω. A part of them is lost inside the battery.`, mistake: "wrong-volts", work: [`${num(E1)} ÷ ${under(R)} = ${num(E1 / R)} A`] },
      ],
      solution: [
        `Let I come from the ${num(E1)} V battery and J from the other. Through the ${num(R)} Ω both run together, I + J.`,
        `First loop: ${num(E1)} = ${num(r1)} I + ${num(R)} (I + J), so ${num(E1)} = ${num(r1 + R)} I + ${num(R)} J.`,
        `Second loop: ${num(E2)} = ${num(R)} I + ${num(r2 + R)} J.`,
        `To get rid of J, multiply the first line by ${num(r2 + R)} and the second by ${num(R)}, and take one from the other: ${num(E1 * (r2 + R) - E2 * R)} = ${num((r1 + R) * (r2 + R) - R * R)} I. So I = ${num(I1)} A.`,
        `Put that into the second line: ${num(r2 + R)} J = ${num(E2)} − ${num(R)} × ${num(I1)} = ${num(E2 - R * I1)}, so J = ${num(I2)} A.`,
        ...(all ? [`Through the ${num(R)} Ω go ${num(I1)} + ${num(I2)} = ${num(I1 + I2)} A.`] : []),
      ],
      sense: `The ${car ? "starter" : "resistor"} gets ${num(U)} V. That is less than either battery has with nothing connected, so both of them really push.`,
      proof: () => { const u = solve((v) => v / R - (E1 - v) / r1 - (E2 - v) / r2, 0, max(E1, E2)); return all ? u / R : (E1 - u) / r1; },
    });
  }
  const cap = r.chance(0.6), R1 = r.pick([100, 200, 300, 400, 500]), R2 = r.pick([150, 250, 600, 800, 1000]), known = r.pick([10, 20, 30, 40, 50, 60, 80]), x = cap ? (known * R1) / R2 : (known * R2) / R1, other = cap ? (known * R2) / R1 : (known * R1) / R2;
  if (R1 === R2 || !Number.isInteger(x * 10)) return null;
  const unit = cap ? "millionths of a farad" : "thousandths of a henry", part = cap ? "capacitor" : "coil";
  return asked(r, unit, `The bridge compares impedances. Write down Z of the ${part}: is it large or small when the ${part} is large?`, {
    question: `A bridge runs on a swinging voltage. On the left there is ${R1} Ω above a ${part} of ${known} ${unit}. On the right there is ${num(R2)} Ω above an unknown ${part}. The meter shows nothing. How large is the unknown ${part}?`,
    right: { value: x, why: cap ? `The ohms go as ${R1} to ${num(R2)}, so the right capacitor must have ${num(R2 / R1)} times the ohms of the left one. A capacitor has more ohms when it is smaller: ${known} ÷ ${under(R2 / R1)} = ${num(x)}.` : `The right coil must have ${num(R2 / R1)} times the ohms of the left one, and ω L grows with L. So ${known} × ${num(R2 / R1)} = ${num(x)}.` },
    wrong: [
      { value: other, why: cap ? "You scaled the capacitor like a resistor. But its ohms are 1/(ω C). For more ohms it has to be smaller." : "You scaled the coil the other way. Its ohms are ω L, so for more ohms it has to be larger.", mistake: "coil-cap-swapped", work: [cap ? `${known} × ${num(R2)} ÷ ${R1} = ${num(other)}` : `${known} × ${R1} ÷ ${under(R2)} = ${num(other)}`] },
      { value: known, why: `You gave it the size of the ${part} on the left. But the resistor above it is another one.`, mistake: "adds-not-multiplies" },
      { value: known + (R2 - R1), why: "You carried the difference over. A bridge compares by the ratio.", mistake: "adds-not-multiplies", work: [`${known} + ${num(R2)} − ${R1} = ${num(known + R2 - R1)}`] },
    ].filter((w) => w.value > 0),
    solution: ["The rule Z₁/Z₂ = Z₃/Z₄ holds for all boxes, not only for resistors.", cap ? `A capacitor has Z = 1/(i ω C). So the rule says ${R1} × C₁ = ${num(R2)} × C₂. The i and the ω stand on both sides and drop out.` : `A coil has Z = i ω L. So the rule says ${R1}/L₁ = ${num(R2)}/L₂. The i and the ω stand on both sides and drop out.`, cap ? `C₂ = ${known} × ${R1} ÷ ${under(R2)} = ${num(x)} ${unit}.` : `L₂ = ${known} × ${num(R2)} ÷ ${R1} = ${num(x)} ${unit}.`],
    sense: "The frequency has dropped out. So you need not know it, and need not keep it steady.",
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
  spot: "A battery or some other source sags when you draw current from it. Or a tangle with two wires sticking out is to be replaced by something plain.",
  teach: [
    "Somebody showers, somebody else opens the kitchen tap, and the shower gets weaker. The waterworks still push as hard as before. But in the pipes of the house some of the pressure is lost, and the more water flows, the more is lost. You need not know a single pipe in the wall. Two tries tell you everything: the pressure with all taps closed, and how much it drops when a certain amount runs.",
    "A battery is the same. With nothing connected it shows 6 V. Draw 3 A, and only 4.5 V are left outside. So 1.5 V are lost at 3 A, half a volt for each ampere. Now you can tell every other case: 1 A leaves 5.5 V, and 12 A leave nothing. So 12 A is the most it can ever give.",
    "Why does this work for every tangle of batteries and resistors? Because inside everything only adds and multiplies by fixed numbers. So the voltage outside must go down in a straight line, and two points fix a straight line.",
    "For the box you can draw the generator with one resistor in the same row. Or you draw a generator that always pushes out those 12 A, with half an ohm beside it as a way back. What you do not take runs back inside. From outside, no meter can tell the two apart.",
  ],
  see: {
    demo: { module: "circuit", params: { voltage: 12, resistance1: 2, resistance2: 10, parallel: 0 }, sliders: ["resistance2", "resistance1"] },
    guess: "Take bulb 1 for the inside of an old 12 V battery, with 2 Ω, and bulb 2 for the lamp that you connect. Now 1 A flows, so the lamp gets 1 × 10 = 10 V. How many volts will a lamp of 4 Ω get: 10, 8 or 4? Guess, set bulb 2 to 4 Ω, and multiply the current by the 4 Ω.",
    saw: "Now 2 A flow, and the lamp gets 2 × 4 = 8 V. Set bulb 2 to 1 Ω: 4 A flow, and only 4 V are left. So it is 10 V at 1 A, 8 V at 2 A and 4 V at 4 A. Each ampere costs 2 V, and that is just the 2 Ω inside.",
  },
  plan: [
    "Find E: the voltage with nothing connected.",
    "Find Z: the volts that are lost, divided by the amperes that cause the loss. From two cases take the differences.",
    "Then every case is one line: V = E − I Z.",
    "With a resistor R connected, all is one row: I = E ÷ (Z + R).",
  ],
  say: {
    ask: "A tester says that this old battery still has 1.5 volts. Why does the toy not run with it?",
    points: ["The tester draws hardly any current", "Without current nothing is lost inside, so you see the full voltage", "An old battery has a large resistance inside", "The motor draws a real current, and then most of the voltage is lost inside"],
    model: "The tester draws almost no current, so nothing is lost inside the battery, and I see its full 1.5 volts. But the resistance inside has grown with age. The motor of the toy needs a real current. That current has to go through the inside of the battery too, and there it uses up most of the volts. Only a little is left for the motor. I should test the battery while it is working.",
  },
  step: "With generators inside",
  before: { lesson: "linear-systems", what: "why effects add up when everything goes in proportion" },
  make: (r, level): Made | null => tidy(level === 1 ? oneGenerator1(r) : level === 2 ? oneGenerator2(r) : oneGenerator3(r)),
};

/** Sources: what they are, open voltage, inner ohms, and currents that they are used with. */
const SOURCES = [
  ["a flashlight battery", 1.5, [0.2, 0.3, 0.4, 0.5], [0.5, 1, 1.5]], ["a car battery", 12.6, [0.01, 0.02, 0.03], [100, 120, 150]], ["a small 9 volt battery", 9, [1.5, 2, 3, 4], [0.1, 0.2, 0.5]],
  ["a phone battery", 3.8, [0.1, 0.15, 0.2], [1, 2, 3]], ["a solar lamp's battery", 3.2, [0.2, 0.4, 0.5], [0.5, 1, 2]], ["the battery of an electric bicycle", 40, [0.1, 0.15, 0.2], [10, 15, 20]], ["the generator of a wind wheel", 26, [0.2, 0.4, 0.5], [5, 10, 15]],
] as const;

function oneGenerator1(r: Random): Made | null {
  const [thing, E, inner, currents] = r.pick(SOURCES), z = r.pick(inner), I = r.pick(currents), lost = I * z, V = E - lost;
  if (lost < 0.05 * E || V < 0.45 * E) return null;
  if (r.chance(0.55)) return asked(r, "Ω", "How many volts are lost inside, and at what current?", {
    question: `With nothing connected, ${thing} shows ${num(E)} V. When it gives ${num(I)} A, only ${num(V, 4)} V are left at its two ends. What is its inner resistance?`,
    right: { value: z, why: `${num(E)} − ${num(V, 4)} = ${num(lost)} V are lost inside at ${num(I)} A, and ${num(lost)} ÷ ${under(I)} = ${num(z)} Ω.` },
    wrong: [
      { value: V / I, why: `You divided the ${num(V, 4)} V that are left outside. They tell about what is connected outside. The inside shows in the ${num(lost)} V that are missing.`, mistake: "wrong-volts", work: [`${num(V, 4)} ÷ ${under(I)} = ${num(V / I)} Ω`] },
      { value: E / I, why: "That is the resistance of everything together, the inside and what is connected outside.", mistake: "wrong-volts", work: [`${num(E)} ÷ ${under(I)} = ${num(E / I)} Ω`] },
      { value: I / lost, why: "The fraction is turned over. Ohms are volts for each ampere.", mistake: "upside-down", work: [`${num(I)} ÷ ${under(lost)} = ${num(I / lost)}`] },
      { value: lost, why: "Those are the volts that are lost. Divide them by the amperes that cause the loss.", mistake: "stopped-early", work: [`${num(E)} − ${num(V, 4)} = ${num(lost)}`] },
    ],
    solution: ["Picture an ideal generator inside, with a small resistor in the same row.", `With no current nothing is lost, so the ideal generator has ${num(E)} V.`, `At ${num(I)} A the inner resistor uses up ${num(E)} − ${num(V, 4)} = ${num(lost)} V.`, `Its resistance is ${num(lost)} ÷ ${under(I)} = ${num(z)} Ω.`],
    sense: z <= 0.05 ? "That is very little, and it has to be, or it could never give so large a current." : thing.includes("battery") ? "A new one has little resistance inside. As it gets old, this number grows." : "That is the wire in its coils. With thicker wire it would be less.",
    proof: () => solve((x) => E / (x + V / I) - I, 1e-4, 1000),
  });
  return asked(r, "V", "The inner resistor uses up some volts. How many at this current?", {
    question: `${capital(thing)} has ${num(E)} V when nothing is connected, and ${num(z)} Ω inside. Now it gives ${num(I)} A. What voltage is left at its two ends?`,
    right: { value: V, why: `Inside, ${num(I)} × ${num(z)} = ${num(lost)} V are lost. So ${num(E)} − ${num(lost)} = ${num(V, 4)} V are left.` },
    wrong: [
      { value: E, why: `The ${num(E)} V are there only as long as no current flows. Now a part is lost inside.`, mistake: "wrong-volts" },
      { value: lost, why: "That is what is lost inside. The question asks for what is left.", mistake: "stopped-early", work: [`${num(I)} × ${num(z)} = ${num(lost)} V`] },
      { value: E + lost, why: "You added the loss. The current has to get through the inner resistor, and that takes volts away.", mistake: "lost-sign", work: [`${num(E)} + ${num(lost)} = ${num(E + lost, 4)} V`] },
    ],
    solution: [`The current runs through the inner resistor too. There it uses up ${num(I)} × ${num(z)} = ${num(lost)} V.`, `V = E − I Z = ${num(E)} − ${num(lost)} = ${num(V, 4)} V.`],
    sense: `At twice the current twice as much would be lost, ${num(2 * lost)} V.`,
    proof: () => { const R = solve((x) => E / (x + z) - I, 1e-4, 1e5); return (E * R) / (R + z); },
  });
}

function oneGenerator2(r: Random): Made | null {
  const kind = r.int(0, 4);
  if (kind <= 1) {
    const [thing, E, inner, currents] = r.pick(SOURCES), z = r.pick(inner), I1 = r.pick(currents), I2 = r.pick([...currents, currents[2] * 1.2, currents[0] / 2]), V1 = E - I1 * z, V2 = E - I2 * z;
    if (I2 <= I1 || V1 - V2 < 0.05 * E || V2 < 0.4 * E) return null;
    const wantE = kind === 0;
    return asked(r, wantE ? "V" : "Ω", "Both times current flows, so you have not seen the full voltage yet. Compare the two cases.", {
      question: `A meter lies across ${thing}. While it gives ${num(I1)} A, the meter shows ${num(V1, 4)} V. While it gives ${num(I2)} A, the meter shows ${num(V2, 4)} V. ${wantE ? "What would it show with nothing connected?" : "What is the inner resistance?"}`,
      right: { value: wantE ? E : z, why: `${num(I2 - I1)} A more cost ${num(V1 - V2)} V more, so there are ${num(z)} Ω inside.${wantE ? ` At ${num(I1)} A that takes ${num(I1 * z)} V, and ${num(V1, 4)} + ${num(I1 * z)} = ${num(E)} V.` : ""}` },
      wrong: wantE ? [
        { value: V1 + (V1 - V2), why: `You went up by the same ${num(V1 - V2)} V once more. But from ${num(I1)} A down to nothing is not the same step as from ${num(I2)} A to ${num(I1)} A.`, mistake: "adds-not-multiplies", work: [`${num(V1, 4)} + ${num(V1 - V2)} = ${num(2 * V1 - V2, 4)} V`] },
        { value: V1, why: `At ${num(I1)} A some volts are lost already. With nothing connected there must be more.`, mistake: "wrong-volts" },
        { value: V1 - I1 * z, why: "The volts inside went in with the wrong sign. Without current nothing is lost, so the voltage must be higher.", mistake: "lost-sign", work: [`${num(V1, 4)} − ${num(I1 * z)} = ${num(V1 - I1 * z, 4)} V`] },
        { value: (V1 * I2) / I1, why: "You let the voltage grow in proportion to the current. It sinks when the current grows.", mistake: "upside-down", work: [`${num(V1, 4)} × ${num(I2)} ÷ ${under(I1)} = ${num((V1 * I2) / I1)} V`] },
      ] : [
        { value: V1 / I1, why: "The volts at the ends belong to what is connected outside. The inside shows in how much they sink.", mistake: "wrong-volts", work: [`${num(V1, 4)} ÷ ${under(I1)} = ${num(V1 / I1)} Ω`] },
        { value: (V1 - V2) / I2, why: `The ${num(V1 - V2)} V are not lost by the whole ${num(I2)} A. They are lost by the ${num(I2 - I1)} A that came on top.`, mistake: "wrong-volts", work: [`${num(V1 - V2)} ÷ ${under(I2)} = ${num((V1 - V2) / I2)} Ω`] },
        { value: (I2 - I1) / (V1 - V2), why: "The fraction is turned over. Ohms are volts for each ampere.", mistake: "upside-down", work: [`${num(I2 - I1)} ÷ ${under(V1 - V2)} = ${num((I2 - I1) / (V1 - V2))}`] },
      ],
      solution: [`Every ampere costs the same number of volts inside. So look at the difference of the two cases.`, `${num(I2)} − ${num(I1)} = ${num(I2 - I1)} A more make it sink by ${num(V1, 4)} − ${num(V2, 4)} = ${num(V1 - V2)} V.`, `So the inner resistance is ${num(V1 - V2)} ÷ ${under(I2 - I1)} = ${num(z)} Ω.`, ...(wantE ? [`At ${num(I1)} A it takes ${num(I1)} × ${num(z)} = ${num(I1 * z)} V. Give these back, and you have ${num(V1, 4)} + ${num(I1 * z)} = ${num(E)} V.`] : [])],
      sense: `Check with the other case: ${num(E)} − ${num(I2)} × ${num(z)} = ${num(V2, 4)} V. It fits.`,
      proof: () => { const x = solve((q) => V1 + I1 * q - V2 - I2 * q, 0, 1000); return wantE ? V2 + I2 * x : x; },
    });
  }
  if (kind <= 3) {
    const [thing, load, E, z, R] = r.pick([["A flashlight battery", "a small lamp", 1.5, r.pick([0.5, 1]), r.pick([2, 2.5, 4, 5])], ["An old flashlight battery", "a toy motor", 1.5, r.pick([1, 2, 3]), r.pick([2, 3, 4])], ["A 9 volt battery", "a buzzer", 9, r.pick([2, 3, 5]), r.pick([13, 15, 25, 40])], ["A generator that you crank by hand", "a small fan", 6, r.pick([4, 5, 10]), r.pick([10, 15, 20, 26])], ["The loudspeaker output of a radio", "a headphone", 3, r.pick([10, 20, 30]), r.pick([40, 50, 70, 80])], ["A microphone", "an amplifier input", 0.02, r.pick([200, 600]), r.pick([1000, 1400, 2000])]] as const), I = E / (z + R), V = I * R;
    return asked(r, "V", "The inner resistance and what is connected stand in one row. Find the current first.", {
      question: `${thing} has ${num(E)} V with nothing connected and ${num(z)} Ω inside. You connect ${load} of ${num(R)} Ω. What voltage does ${load.replace(/^an? /, "the ")} get?`,
      right: { value: V, why: `The current is ${num(E)} ÷ (${num(z)} + ${num(R)}) = ${num(I)} A, and ${num(I)} × ${num(R)} = ${num(V)} V.` },
      wrong: [
        { value: E, why: "That is the voltage with nothing connected. Now a current flows, and a part of the volts is lost inside.", mistake: "wrong-volts" },
        { value: E - V, why: "That is the part that is lost inside.", mistake: "stopped-early", work: [`${num(I)} × ${num(z)} = ${num(E - V)} V`] },
        { value: E - (E / R) * z, why: `You worked out the current as if the ${num(z)} Ω were not there. But the current has to get through them too.`, mistake: "wrong-paths", work: [`${num(E)} ÷ ${under(R)} = ${num(E / R)} A`, `${num(E)} − ${num(E / R)} × ${num(z)} = ${num(E - (E / R) * z)} V`] },
      ].filter((w) => w.value > 0),
      solution: [`In one row stand the ideal ${num(E)} V, the ${num(z)} Ω inside and the ${num(R)} Ω outside.`, `So the current is ${num(E)} ÷ ${under(z + R)} = ${num(I)} A.`, `Outside that makes ${num(I)} × ${num(R)} = ${num(V)} V.`],
      sense: `${num(R)} of the ${num(z + R)} parts of the row lie outside, so ${num(R)}/${num(z + R)} of the voltage gets there.`,
      proof: () => solve((v) => v / R - (E - v) / z, 0, E),
    });
  }
  const [thing, E, inner] = r.pick([["A car battery", 12.6, [0.02, 0.025, 0.03, 0.04]], ["A flashlight battery", 1.5, [0.2, 0.25, 0.3, 0.5]], ["A phone battery", 3.8, [0.1, 0.2]], ["A 9 volt battery", 9, [1.5, 2, 3]], ["The battery of a cordless drill", 18, [0.08, 0.1, 0.12]]] as const), z = r.pick(inner), most = E / z, I = round2(most * r.pick([0.1, 0.2, 0.25]));
  return asked(r, "A", "In this picture nothing is connected in a row with the generator. The current is what you would get through the inside alone.", {
    question: `${thing} has ${num(E)} V with nothing connected and ${num(z)} Ω inside. Draw it as a generator that always pushes out the same current, with the ${num(z)} Ω beside it. You draw ${num(I)} A from it. How much current goes back through the ${num(z)} Ω?`,
    right: { value: most - I, why: `It always pushes out ${num(E)} ÷ ${under(z)} = ${num(most)} A. You take ${num(I)} A, so ${num(most - I)} A go back inside.` },
    wrong: [
      { value: most, why: "That is all that the generator pushes out. A part of it now goes to you.", mistake: "stopped-early", work: [`${num(E)} ÷ ${under(z)} = ${num(most)} A`] },
      { value: most + I, why: "You added the two. At the joint the current divides: what you take does not go back inside.", mistake: "lost-sign", work: [`${num(most)} + ${num(I)} = ${num(most + I)} A`] },
      { value: I, why: "That is what you draw. The rest of what the generator pushes out goes back inside.", mistake: "wrong-paths" },
    ],
    solution: ["The two pictures must agree when nothing is connected. So the generator of the second picture pushes E/Z.", `${num(E)} ÷ ${under(z)} = ${num(most)} A, whatever you connect.`, `At the joint ${num(I)} A go to you. So ${num(most)} − ${num(I)} = ${num(most - I)} A go back through the ${num(z)} Ω.`],
    sense: `They make ${num(most - I)} × ${num(z)} = ${num((most - I) * z)} V there. The first picture says the same: ${num(E)} − ${num(I)} × ${num(z)} = ${num(E - I * z)} V.`,
    proof: () => (E - I * z) / z,
  });
}
function oneGenerator3(r: Random): Made | null {
  const kind = r.int(0, 3);
  if (kind <= 1) {
    const [a, b, z] = r.pick(PAIRS), k = r.pick([1, 10, 100]), R1 = a * k, R2 = b * k, Z = z * k, load = Z * r.pick([1, 2, 3, 4, 0.5]), V = r.pick([5, 9, 12, 24, 30]), E = (V * R2) / (R1 + R2), U = (E * load) / (Z + load), I = E / (Z + load);
    const story = r.pick(["From a", "Somebody wants to make a lower voltage out of a"]);
    return asked(r, "V", "Replace everything before the load by one generator and one resistor. What do you measure with nothing connected? And what is left when the battery is only a wire?", {
      question: `${story} ${V} V battery${story === "From a" ? " a current runs" : ". A current runs"} through ${num(R1)} Ω and then through ${num(R2)} Ω, and back. Two wires lead away from the two ends of the second resistor. You connect a load of ${num(load)} Ω to them. What voltage does the load get?`,
      right: { value: U, why: `From the two wires the whole acts as a generator of ${num(E)} V with ${num(Z)} Ω in a row. The load gets ${num(load)} of ${num(Z + load)} parts: ${num(U)} V.` },
      wrong: [
        { value: E, why: "That is what the two wires show with nothing connected. The load draws a current, and then the voltage sinks.", mistake: "wrong-volts", work: [`${V} × ${num(R2)} ÷ ${under(R1 + R2)} = ${num(E)} V`] },
        { value: (V * load) / (R1 + load), why: `You left out the second resistor. It stays where it is, beside the load, and goes on drawing current.`, mistake: "wrong-paths", work: [`${V} × ${num(load)} ÷ ${under(R1 + load)} = ${num((V * load) / (R1 + load))} V`] },
        { value: (E * load) / (R1 + R2 + load), why: `You put ${num(R1)} and ${num(R2)} Ω in a row for the inside. Seen from the two wires there are two ways, one through each, so they stand side by side.`, mistake: "wrong-paths", work: [`${num(E, 4)} × ${num(load)} ÷ ${under(R1 + R2 + load)} = ${num((E * load) / (R1 + R2 + load))} V`] },
        { value: V, why: `The ${V} V lie across the whole row and not across the load.`, mistake: "wrong-volts" },
      ],
      solution: [
        `Nothing connected: ${num(R1)} and ${num(R2)} Ω share the ${V} V. The two wires show E = ${V} × ${num(R2)} ÷ ${under(R1 + R2)} = ${num(E, 4)} V.`,
        `Now think of the battery as a plain wire. From the two wires you then see ${num(R1)} and ${num(R2)} Ω side by side: Z = ${num(Z)} Ω.`,
        `So everything before the load is ${num(E, 4)} V with ${num(Z)} Ω in a row.`,
        `With the load, ${num(E, 4)} ÷ (${num(Z)} + ${num(load)}) = ${num(I, 4)} A flow, and the load gets ${num(I, 4)} × ${num(load)} = ${num(U)} V.`,
      ],
      sense: `It is less than the ${num(E)} V without a load. ${load >= 3 * Z ? "A load with many ohms disturbs little." : "This load draws a good deal, so the voltage sinks a lot."}`,
      proof: () => solve((v) => v / load + v / R2 - (V - v) / R1, 0, V),
    });
  }
  if (kind === 2) {
    const n = r.pick([2, 3, 4, 6, 8]), E = r.pick([1.5, 1.2]), z = r.pick([0.1, 0.2, 0.25, 0.3, 0.5]), R = r.pick([2, 3, 4, 5, 6, 8]), I = (n * E) / (n * z + R), thing = r.pick(["a toy motor", "a small lamp", "a heating wire"]);
    return asked(r, "A", "In one row everything adds, the volts and also the ohms inside.", {
      question: `${capital(wordFor(n))} cells of ${E} V with ${num(z)} Ω inside each are put in a row, all the same way around. They drive ${thing} of ${R} Ω. What current flows?`,
      right: { value: I, why: `${n} × ${E} = ${num(n * E)} V drive the current through ${num(n * z)} + ${R} = ${num(n * z + R)} Ω.`},
      wrong: [
        { value: (n * E) / R, why: "You left out the inside of the cells. The current has to get through all of them.", mistake: "wrong-volts", work: [`${num(n * E)} ÷ ${R} = ${num((n * E) / R)} A`] },
        { value: (n * E) / (z + R), why: `You counted the inside of one cell. The current goes through ${n} of them.`, mistake: "wrong-paths", work: [`${num(n * E)} ÷ ${under(z + R)} = ${num((n * E) / (z + R))} A`] },
        { value: E / (n * z + R), why: `You counted the voltage of one cell. In a row ${n === 2 ? "both" : `all ${n}`} push together.`, mistake: "wrong-volts", work: [`${E} ÷ ${under(n * z + R)} = ${num(E / (n * z + R))} A`] },
      ],
      solution: [`Going through the row you are lifted ${n} times by ${E} V: E = ${num(n * E)} V.`, `And you pass ${n} times ${num(z)} Ω: Z = ${num(n * z)} Ω.`, `So the row is one battery with ${num(n * E)} V and ${num(n * z)} Ω inside.`, `I = ${num(n * E)} ÷ (${num(n * z)} + ${R}) = ${num(I)} A.`],
      sense: "Each cell added brings volts, but also ohms. With a load of very few ohms, more cells hardly help.",
      proof: () => (solve((i) => n * (E - i * z) - i * R, 0, 1000)),
    });
  }
  const [thing, inner, meter, name] = r.pick([["A probe that measures how sour a liquid is", [50, 100, 200], [10, 100], "million ohms"], ["The pickup of an electric guitar", [10, 15, 20], [30, 50, 100], "thousand ohms"], ["A light sensor", [2, 5, 10], [10, 20], "million ohms"], ["A crystal microphone", [1, 2], [1, 3, 10], "million ohms"]] as const), Z = r.pick(inner), R = r.pick(meter), E = r.pick([20, 40, 50, 80, 120, 200, 300]), V = (E * R) / (Z + R);
  return asked(r, "thousandths of a volt", "The meter is a resistor too. It stands in a row with what is inside the source.", {
    question: `${thing} acts as a generator with ${Z} ${name} in a row. You connect a meter that itself has ${R} ${name}. It shows ${num(V, 4)} thousandths of a volt. What does the source really make when nothing is connected?`,
    right: { value: E, why: `The meter gets ${R} of ${Z + R} parts of the voltage. So the whole is ${num(V, 4)} × ${Z + R} ÷ ${R} = ${num(E)} thousandths of a volt.` },
    wrong: [
      { value: V, why: "You trusted the reading. But the meter draws a current, and that current uses up a part of the voltage inside the source.", mistake: "wrong-volts" },
      { value: (V * (Z + R)) / Z, why: "You took the share of the inside. The meter shows the share of its own ohms.", mistake: "upside-down", work: [`${num(V, 4)} × ${Z + R} ÷ ${Z} = ${num((V * (Z + R)) / Z)}`] },
      { value: V - (V * Z) / R, why: "You took the lost part away from the reading. It is missing in the reading, so it has to be added.", mistake: "lost-sign", work: [`${num(V, 4)} − ${num((V * Z) / R, 4)} = ${num(V - (V * Z) / R)}`] },
    ].filter((w) => w.value > 0),
    solution: [`The source, its ${Z} and the ${R} ${name} of the meter stand in one row. The same current runs through all.`, `So the voltage is shared as ${Z} to ${R}. The meter shows its own share, ${R} of ${Z + R} parts.`, `One part is ${num(V, 4)} ÷ ${R} = ${num(V / R, 4)}, and all ${Z + R} parts are ${num(E)} thousandths of a volt.`],
    sense: R <= Z ? "Here the meter spoils more than half of what it wants to measure. For such a source you need a meter with far more ohms." : "The more ohms the meter has, the less it disturbs. That is why good voltmeters have many millions.",
    proof: () => V + (V / R) * Z,
  });
}

// ---------------------------------------------------------------- 5. Three wires, three numbers

const threeWires: Idea = {
  id: "three-wires", name: "A box with three wires",
  spot: "Three wires stick out of a box, a motor or a transformer, and you want to replace a triangle by a T, or tell from readings between the wires what is inside.",
  teach: [
    "Three villages lie in the fog. You may walk between them, and you may look at your watch, but you never see the roads. Perhaps three roads form a triangle. Perhaps three roads meet at a crossing in the middle. If the times between the villages are the same, you cannot tell which of the two it is.",
    "Now with ohms. In a T, a reading from wire 1 to wire 2 goes along two arms. The third wire hangs free, so nothing flows there. Arms of 2, 3 and 4 Ω therefore give 5 Ω between 1 and 2, 6 between 1 and 3, and 7 between 2 and 3.",
    "Go backward. Add the two readings that contain arm 1: 5 + 6 = 11. That is twice arm 1, and once each of the others. Take away the third reading, 7, and 4 is left: twice arm 1. So arm 1 has 2 Ω.",
    "One thing had to be shown, and the lesson does it window by window. Send a current in at wire 1 and look at wire 2, or send it in at wire 2 and look at wire 1. You see the same voltage. In a T that is plain to see: it is the voltage on the post, which both currents have to go through.",
  ],
  plan: [
    "Ask where the current can go. A wire that hangs free carries none.",
    "In a triangle there are two ways between any two wires: the direct side, and the long way over the third corner.",
    "In a T there is one way: the two arms in a row.",
    "Set the readings of the triangle and the T equal, and solve for the arms.",
  ],
  say: {
    ask: "A triangle has 30 Ω in each side. Why do you not measure 30 Ω between two corners?",
    points: ["There are two ways from corner to corner", "The direct way has 30 Ω, the long way over the third corner 60 Ω", "The current takes both", "Side by side they make 20 Ω"],
    model: "Because the meter does not test one side. It tests everything between the two corners. The current can take the direct side with 30 Ω, but it can also go around over the third corner, and that way has 60 Ω. It takes both at the same time. A third of it goes the long way, and side by side the two make 20 Ω.",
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
    return asked(r, "Ω", `Wire ${free} hangs free. How much current goes there?`, {
      question: `Three resistors are joined like a star: ${z1} Ω from wire 1 to the middle, ${z2} Ω from wire 2 and ${z3} Ω from wire 3. You hold a meter to the wires ${ends[0]} and ${ends[1]}. Wire ${free} hangs free. How many ohms does it show?`,
      right: { value: right, why: `The current goes in through one arm and out through the other: ${arm[ends[0]]} + ${arm[ends[1]]} = ${right} Ω. The free arm carries nothing.` },
      wrong: [
        { value: z1 + z2 + z3, why: `You counted all three arms. But wire ${free} leads nowhere, so no current goes through its arm, and it uses up no voltage.`, mistake: "wrong-paths", work: [`${z1} + ${z2} + ${z3} = ${z1 + z2 + z3} Ω`] },
        { value: side(arm[ends[0]], arm[ends[1]]), why: "You put the two arms side by side. But the current has to go through the one and then through the other.", mistake: "wrong-paths", work: [`${arm[ends[0]]} × ${arm[ends[1]]} ÷ ${right} = ${num(side(arm[ends[0]], arm[ends[1]]))} Ω`] },
        { value: arm[ends[0]], why: `That is the arm of wire ${ends[0]} alone. The current also has to get out again through the arm of wire ${ends[1]}.`, mistake: "stopped-early" },
      ],
      solution: [`The meter sends its current in at wire ${ends[0]}. In the middle it could turn to wire ${free} or to wire ${ends[1]}.`, `Wire ${free} hangs free, so no current can go there. All of it goes on to wire ${ends[1]}.`, `That is one way with two arms in a row: ${arm[ends[0]]} + ${arm[ends[1]]} = ${right} Ω.`],
      sense: `The middle is then at the same voltage as the free wire ${free}, for the ${arm[free]} Ω carry no current.`,
      proof: () => solve((v) => v / arm[ends[1]] - (1 - v) / arm[ends[0]], 0, 1) ** -1 * arm[ends[1]],
    });
  }
  if (kind === 1) {
    const R = 3 * r.int(1, 30), right = (2 * R) / 3, thing = r.pick(["Three equal resistors", "Three equal heating wires", "The three equal windings of a motor"]);
    return asked(r, "Ω", "There are two ways from one corner to the next. How many ohms has each of them?", {
      question: `${thing} of ${R} Ω each are joined to a triangle. You measure between two of its corners. What does the meter show?`,
      right: { value: right, why: `The direct side has ${R} Ω, and the way over the third corner ${2 * R} Ω. Side by side that is ${num(2 * R * R)} ÷ ${3 * R} = ${right} Ω.` },
      wrong: [
        { value: R, why: "You counted the direct side alone. A part of the current goes around over the third corner.", mistake: "wrong-paths" },
        { value: 3 * R, why: "You put all three in a row. But the current does not go around the whole triangle. It has two ways, and they meet again at the other corner.", mistake: "wrong-paths", work: [`3 × ${R} = ${3 * R} Ω`] },
        { value: R / 3, why: "That is for three side by side. Here the long way is two of them in a row.", mistake: "wrong-paths", work: [`${R} ÷ 3 = ${R / 3} Ω`] },
        { value: R / 2, why: `You put ${R} beside ${R}. But the long way has two sides in it, ${2 * R} Ω.`, mistake: "wrong-paths", work: [`${R} ÷ 2 = ${num(R / 2)} Ω`] },
      ],
      solution: [`From corner to corner there are two ways. The direct one has ${R} Ω.`, `The other leads over the third corner, through two sides in a row: ${2 * R} Ω.`, `Side by side: ${R} × ${2 * R} ÷ (${R} + ${2 * R}) = ${right} Ω.`],
      sense: `It must be less than ${R} Ω, because there is a second way, and more than half of it, because that way is longer.`,
      proof: () => 1 / (1 / R + solve((i) => i * R + i * R - 1, 0, 10)),
    });
  }
  const I1 = r.pick([0.5, 1, 2, 3, 4]), V2 = r.pick([1.5, 2, 3, 4, 5, 6, 8]), I2 = r.pick([0.5, 1, 2, 3, 5, 6].filter((i) => i !== I1)), right = (V2 / I1) * I2;
  return asked(r, "V", "First: what would 1 ampere give? Then: does it matter which of the two wires is pushed?", {
    question: `A closed box of resistors has three wires. You send ${num(I1)} A in at wire 1 and out at wire 3. A meter then shows ${num(V2)} V between wires 2 and 3. Next you send ${num(I2)} A in at wire 2 and out at wire 3. What does the meter show between wires 1 and 3?`,
    right: { value: right, why: `1 A at wire 1 gives ${num(V2 / I1)} V at wire 2, and the other way around it is the same. So ${num(I2)} A give ${num(right)} V.` },
    wrong: [
      { value: V2, why: `The same voltage would come with the same current. But now you send ${num(I2)} A in place of ${num(I1)}.`, mistake: "stopped-early" },
      { value: (V2 * I1) / I2, why: "The currents are turned over. More current must give more voltage.", mistake: "upside-down", work: [`${num(V2)} × ${num(I1)} ÷ ${under(I2)} = ${num((V2 * I1) / I2)} V`] },
      { value: V2 * I2, why: `You took ${num(V2)} V for each ampere. But they came from ${num(I1)} A.`, mistake: "stopped-early", work: [`${num(V2)} × ${num(I2)} = ${num(V2 * I2)} V`] },
    ],
    solution: [`Everything in the box goes in proportion. So 1 A into wire 1 lifts wire 2 by ${num(V2)} ÷ ${under(I1)} = ${num(V2 / I1)} V.`, "Pushing and looking may change places: 1 A into wire 2 lifts wire 1 by the same amount, however lopsided the box is.", `So ${num(I2)} A lift it by ${num(I2)} × ${num(V2 / I1)} = ${num(right)} V.`],
    sense: "In the matching T this is the voltage on the post. Both currents have to go down through it.",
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
    const R = 3 * r.int(1, 40), thing = r.pick(["A box has three wires, with", "A heater for three wires is a triangle with", "The windings of a motor form a triangle with"]);
    return asked(r, "Ω", `From wire 1 to wire 2 the triangle has ${R} Ω side by side with ${2 * R} Ω. In the T these are two arms in a row.`, {
      question: `${thing} ${R} Ω between each two of the wires. It is to be replaced by three equal resistors in the shape of a T. How many ohms must each arm have?`,
      right: { value: R / 3, why: `Between two wires the triangle has ${num((2 * R) / 3)} Ω. In the T that is two arms, so each has ${num(R / 3)} Ω.` },
      wrong: [
        { value: (2 * R) / 3, why: "That is what a meter shows between two wires. In the T it is made of two arms.", mistake: "stopped-early", work: [`${R} × ${2 * R} ÷ ${3 * R} = ${num((2 * R) / 3)} Ω`] },
        { value: R / 2, why: `You shared the ${R} Ω between two arms. But a meter on the triangle does not show ${R}, because the current also takes the long way.`, mistake: "wrong-paths", work: [`${R} ÷ 2 = ${num(R / 2)} Ω`] },
        { value: R, why: "Then the T would show twice as much between two wires as one side, and the triangle shows less than one side.", mistake: "wrong-paths" },
      ],
      solution: ["The two must show the same between any two wires.", `Triangle: the direct side, ${R} Ω, side by side with the long way, ${2 * R} Ω. That is ${num(2 * R * R)} ÷ ${3 * R} = ${num((2 * R) / 3)} Ω.`, "T: the current goes in through one arm and out through another. The third hangs free.", `So two arms make ${num((2 * R) / 3)} Ω, and each has ${num(R / 3)} Ω.`],
      sense: `The arms are smaller than the sides, because in the T there is only one way, while the triangle offers two.`,
      proof: () => settle(R, R, R, 1, 0)[1],
    });
  }
  if (kind <= 2) {
    const [r12, r13, r23] = r.pick(TRIANGLES), sum = r12 + r13 + r23, post = (r13 * r23) / sum, a = (r13 * (r12 + r23)) / sum, share = r13 / sum;
    if (kind === 1) return asked(r, "Ω", "Send 1 ampere in at wire 1 and out at wire 3. What voltage does wire 2 then have?", {
      question: `Three wires are joined in a triangle: ${r12} Ω between 1 and 2, ${r13} Ω between 1 and 3, and ${r23} Ω between 2 and 3. In the matching T, how many ohms has the post, the piece that leads from the middle down to wire 3?`,
      right: { value: post, why: `Of 1 A sent into wire 1, ${r13}/${sum} go the long way and through the ${r23} Ω. That lifts wire 2 by ${num(post)} V, and in the T this is the voltage on the post.` },
      wrong: [
        { value: a, why: `${num(a)} V is what wire 1 has. In the T that is its own arm and the post together. Wire 2 shows the post alone.`, mistake: "stopped-early", work: [`${r13} × ${r12 + r23} ÷ ${sum} = ${num(a)}`] },
        { value: side(r13, r23), why: `You put the ${r13} and the ${r23} Ω side by side. They both end at wire 3, but the ${r12} Ω between their other ends count too.`, mistake: "wrong-paths", work: [`${r13} × ${r23} ÷ ${r13 + r23} = ${num(side(r13, r23))} Ω`] },
        { value: (r12 * r13) / sum, why: "That is the arm of wire 1. It takes the two sides that end at wire 1.", mistake: "wrong-paths", work: [`${r12} × ${r13} ÷ ${sum} = ${num((r12 * r13) / sum)} Ω`] },
      ],
      solution: [
        "Send 1 A in at wire 1 and out at wire 3. Nothing goes out at wire 2.",
        `In the triangle it has two ways: ${r13} Ω directly, or ${r12} + ${r23} = ${r12 + r23} Ω the long way. The long way gets ${r13} of ${sum} parts, which is ${num(share)} A.`,
        `This runs through the ${r23} Ω, so wire 2 stands at ${num(share)} × ${r23} = ${num(post)} V.`,
        `In the T the arm of wire 2 carries nothing. So wire 2 shows the voltage on the post, and at 1 A that is just its ohms: ${num(post)} Ω.`,
      ],
      sense: `It is the product of the two sides that end at wire 3, divided by all three together: ${r13} × ${r23} ÷ ${sum}.`,
      proof: () => settle(r12, r13, r23, 0, 1)[0],
    });
    const direct = side(r12, r13 + r23);
    return asked(r, "Ω", "Between two corners there are always two ways. Which sides lie on each of them?", {
      question: `A triangle of resistors has ${r12} Ω between wires 1 and 2, ${r13} Ω between 1 and 3, and ${r23} Ω between 2 and 3. What does a meter show between wires 1 and 2, while wire 3 hangs free?`,
      right: { value: direct, why: `The direct way has ${r12} Ω, the way over corner 3 has ${r13 + r23} Ω. Side by side: ${num(r12 * (r13 + r23))} ÷ ${sum} = ${num(direct)} Ω.` },
      wrong: [
        { value: r12, why: "That is the direct side alone. A part of the current goes around over corner 3, though the wire there hangs free.", mistake: "wrong-paths" },
        { value: sum, why: "You put all three in one row. But the current has two ways, and they come together again at wire 2.", mistake: "wrong-paths", work: [`${r12} + ${r13} + ${r23} = ${sum} Ω`] },
        { value: 1 / (1 / r12 + 1 / r13 + 1 / r23), why: `You put all three side by side. But the ${r13} and the ${r23} Ω lie on the same way, one after the other.`, mistake: "wrong-paths", work: [`1/${r12} + 1/${r13} + 1/${r23} = ${num(1 / r12 + 1 / r13 + 1 / r23)}`, `1 ÷ ${under(1 / r12 + 1 / r13 + 1 / r23)} = ${num(1 / (1 / r12 + 1 / r13 + 1 / r23))} Ω`] },
      ],
      solution: [`Direct way: ${r12} Ω.`, `Long way: from 1 to 3 and on to 2. Nothing leaves at wire 3, so the same current goes through both: ${r13} + ${r23} = ${r13 + r23} Ω.`, `Side by side: ${r12} × ${r13 + r23} ÷ ${sum} = ${num(direct)} Ω.`],
      sense: `A little less than the ${r12} Ω of the direct side, because the long way helps.`,
      proof: () => { const [v1, v2] = settle(r12, r13, r23, 1, -1); return v1 - v2; },
    });
  }
  const [L1, L2, M] = [r.int(3, 15), r.int(3, 15), r.int(1, 7)];
  if (M >= sqrt(L1 * L2) || L1 === M || L1 === L2 || L1 - M === M || L1 - M < 0) return null;
  return asked(r, "henry", "The first coil has to come out right when only its own current flows. Which two pieces of the T does that current go through?", {
    question: `A transformer has a first coil of ${henry(L1)}, a second coil of ${henry(L2)}, and a mutual inductance of ${henry(M)}. One end of each is joined to the same wire. You draw it as a T of three plain coils. How many henries has the arm on the side of the first coil?`,
    right: { value: L1 - M, why: `The current of the first coil goes through its arm and through the post. Together they must be ${L1}, and the post is M = ${M}. So the arm has ${L1} − ${M} = ${L1 - M}.` },
    wrong: [
      { value: L1, why: `Then the first current would meet ${L1} in the arm and ${M} more in the post, and that is too much.`, mistake: "wrong-paths", work: [`${L1} + ${M} = ${L1 + M}`] },
      { value: L1 + M, why: "You added the mutual inductance. The post already gives it, so it has to be taken out of the arm.", mistake: "lost-sign", work: [`${L1} + ${M} = ${L1 + M}`] },
      { value: M, why: "That is the post, which carries both currents.", mistake: "stopped-early" },
      { value: abs(L2 - M), why: "That is the arm on the side of the second coil.", mistake: "stopped-early", work: [`${L2} − ${M} = ${num(L2 - M)}`] },
    ],
    solution: ["In a transformer V₁ = i ω L₁ I₁ + i ω M I₂.", `The part with I₂ comes from the piece that both currents share. So the post is M = ${M}.`, "The part with I₁ comes from everything that I₁ goes through: its own arm and the post. Together they must be L₁.", `Arm = L₁ − M = ${L1} − ${M} = ${henry(L1 - M)}.`],
    sense: L2 < M ? `The other arm comes out as ${num(L2 - M)}. That does no harm on paper.` : "Check it: with only the first current, arm and post in a row give the first coil back.",
    proof: () => solve((arm) => arm * 1 + M * (1 + 2) - (L1 * 1 + M * 2), -50, 50),
  });
}

function threeWires3(r: Random): Made | null {
  const kind = r.int(0, 3);
  if (kind <= 1) {
    const arms = [r.int(1, 12), r.int(1, 12), r.int(1, 12)], [z1, z2, z3] = arms, [r12, r13, r23] = [z1 + z2, z1 + z3, z2 + z3], w = r.pick([0, 1, 2] as const), right = arms[w];
    if (z1 === z2 || z2 === z3 || z1 === z3) return null;
    const [near1, near2, far] = w === 0 ? [r12, r13, r23] : w === 1 ? [r12, r23, r13] : [r13, r23, r12];
    const place = r.pick(["A small black box has three wires", "Three wires come out of a sealed part in an old radio", "Behind a wall three wires meet at a joint that nobody can reach"]);
    return asked(r, "Ω", `Two of the readings contain the arm of wire ${w + 1}. The third one does not.`, {
      question: `${place}. With a meter you read ${r12} Ω between wires 1 and 2, ${r13} Ω between 1 and 3, and ${r23} Ω between 2 and 3. Draw what is inside as a T. How many ohms has the piece from wire ${w + 1} to the middle?`,
      right: { value: right, why: `The two readings with wire ${w + 1} add up to ${near1 + near2}. In that the piece is there twice, and each of the others once. Take away ${far}, and halve: ${right} Ω.` },
      wrong: [
        { value: near1 + near2 - far, why: "That is the piece twice, since it is in both readings. Halve it.", mistake: "stopped-early", work: [`${near1} + ${near2} − ${far} = ${near1 + near2 - far} Ω`] },
        { value: near1 / 2, why: `You halved the reading of ${near1} Ω. That would be right if both pieces in it were equal, and the other readings say that they are not.`, mistake: "wrong-paths", work: [`${near1} ÷ 2 = ${num(near1 / 2)} Ω`] },
        { value: (r12 + r13 + r23) / 2, why: "That is all three pieces together, for each of them is in two readings. You are one step from the answer.", mistake: "stopped-early", work: [`(${r12} + ${r13} + ${r23}) ÷ 2 = ${(r12 + r13 + r23) / 2} Ω`] },
      ],
      solution: ["In a T each reading is the sum of two pieces, for the third wire hangs free.", `Wire ${w + 1} is in the readings ${near1} and ${near2}. Together, ${near1 + near2}, they hold its piece twice and the two others once.`, `The two others alone are the third reading, ${far}.`, `So twice the piece is ${near1 + near2} − ${far} = ${2 * right}, and the piece has ${right} Ω.`],
      sense: `The others are then ${near1 - right} and ${near2 - right} Ω, and together they give the ${far} of the third reading.`,
      proof: () => solve((z) => near1 - z + (near2 - z) - far, -100, 100),
    });
  }
  if (kind === 2) {
    const R = r.pick([1.5, 3, 6, 9, 12, 15, 18, 24, 30, 36]), read = (2 * R) / 3;
    return asked(r, "Ω", "The burnt side is a gap. Which way is left from corner 1 to corner 2?", {
      question: `The three windings of a motor form a triangle. Between any two of its wires you always measured ${num(read)} Ω. Now one winding has burnt through, the one between wires 1 and 2. What do you measure between 1 and 2?`,
      right: { value: 2 * R, why: `Each winding has 1.5 × ${num(read)} = ${num(R)} Ω. Only the way over wire 3 is left, through two of them: ${num(2 * R)} Ω.` },
      wrong: [
        { value: read, why: "That was when all three were whole. Now one of the two ways is gone.", mistake: "wrong-paths" },
        { value: 2 * read, why: `You took ${num(read)} Ω for a single winding. But that was the reading of the whole triangle, and in it each winding had help from the other two.`, mistake: "stopped-early", work: [`2 × ${num(read)} = ${num(2 * read)} Ω`] },
        { value: R, why: `That is one winding. The way that is left goes through two of them.`, mistake: "stopped-early", work: [`1.5 × ${num(read)} = ${num(R)} Ω`] },
      ],
      solution: [`When all is whole, a reading is one winding R side by side with two in a row, 2R. That makes ⅔ R.`, `⅔ R = ${num(read)} Ω, so R = 1.5 × ${num(read)} = ${num(R)} Ω.`, "Between 1 and 2 the direct winding is now a gap. No current goes there.", `The way over wire 3 is left, with two windings in a row: ${num(2 * R)} Ω.`],
      sense: `That is three times as much as before. Between the other wires you would read ${num(R)} Ω. So the largest reading tells you which winding is broken.`,
      proof: () => { const whole = solve((x) => 1 / (1 / x + 1 / (2 * x)) - read, 0.01, 1000), [v1, v2] = settle(1e9, whole, whole, 1, -1); return v1 - v2; },
    });
  }
  const L1 = r.int(2, 20), L2 = r.int(2, 20), M = r.int(1, 9), far = L1 + L2 - 2 * M;
  if (M > 0.95 * sqrt(L1 * L2) || L1 === L2) return null;
  return asked(r, "thousandths of a henry", "Draw the T. The current goes in through one arm and out through the other, and the post carries nothing.", {
    question: `Two coils lie close together. They have ${L1} and ${L2} thousandths of a henry, and their mutual inductance is ${M} thousandths. One end of each is joined, so that the pair can be drawn as a T with M in the post. Leave the joined end free and measure between the two others. What inductance do you find?`,
    right: { value: far, why: `The arms are ${L1} − ${M} = ${num(L1 - M)} and ${L2} − ${M} = ${num(L2 - M)}. In a row they make ${far}, and the post carries nothing.` },
    wrong: [
      { value: L1 + L2, why: "That would be right for two coils far apart. Here each one also feels the field of the other, and they work against each other.", mistake: "wrong-paths", work: [`${L1} + ${L2} = ${L1 + L2}`] },
      { value: L1 + L2 - M, why: "You took M away once. But it is missing in both arms, because each coil feels the other.", mistake: "stopped-early", work: [`${L1} + ${L2} − ${M} = ${L1 + L2 - M}`] },
      { value: L1 + L2 + 2 * M, why: "That is for two coils that help each other. Here the current goes into one of them at the free end and into the other at the joined end, so their fields are opposed.", mistake: "lost-sign", work: [`${L1} + ${L2} + 2 × ${M} = ${L1 + L2 + 2 * M}`] },
    ],
    solution: ["In the matching T the arms are L₁ − M and L₂ − M, and the post is M.", `Here that is ${L1} − ${M} = ${num(L1 - M)} and ${L2} − ${M} = ${num(L2 - M)}.`, "The joined end is left free, so no current goes down through the post. All of it goes in through one arm and out through the other.", `In a row: ${num(L1 - M)} ${L2 - M < 0 ? "−" : "+"} ${abs(L2 - M)} = ${far} thousandths of a henry.`],
    sense: `If you turn one coil around, they help each other, and the same two make ${L1 + L2 + 2 * M}. That is one way to measure M: a quarter of the difference.`,
    // From the two lines of the transformer: the same current goes in at 1 and out at 2.
    proof: () => { const I = 1, v1 = L1 * I + M * -I, v2 = L2 * -I + M * I; return v1 - v2; },
  });
}

// ---------------------------------------------------------------- 6. Follow the energy

const followEnergy: Idea = {
  id: "follow-the-energy", name: "Follow the energy",
  spot: "The question is about power, heat, watts or effective values, or it asks where the energy of a coil, a capacitor or an amplifier comes from and goes to.",
  teach: [
    "Press a spring together and let it go again. It gives your hands back all the work you did. Now rub your hands against each other. That work never comes back. It has turned into heat. A coil and a capacitor are springs. A resistor is rubbing.",
    "A spring that is pressed and let go 50 times a second makes your hands go back and forth all day, and in the evening you have given it nothing. So with an ideal coil: there are volts, there are amperes, and the meter for energy does not move on.",
    "Mix both. Let a current of 2 A at the peak run through 3 Ω of wire in a row with 4 Ω of coil. The wire needs 6 V in step with the current. The coil needs 8 V out of step. Together that is 10 V. If all 10 were in step, the average power would be ½ × 10 × 2 = 10 W. But only 6 of them are, so it is 6 W. That share, 6 of 10, is cos θ.",
    "The same bookkeeping works for an amplifier. Write down what comes in from the battery and what comes in as the signal. What goes out as the signal, and what goes off as heat, must add up to the same.",
  ],
  see: {
    demo: { plot: "acpower" },
    guess: "In step, the average power is 0.5 times the peak volts and the peak amperes. Now move the current 60° behind the voltage. That is two thirds of the way to a quarter cycle. Is a third of the power left, a half, or more? And what is left at 90°?",
    saw: "At 60° half of it is left, 0.25, for cos 60° is a half. At 90° nothing is left. The power curve then goes as far below zero as above, so everything that went in comes back.",
  },
  plan: [
    "Are the values peak or effective? The ½ belongs to the peaks.",
    "Find the current: the voltage divided by the length of Z.",
    "Only the part of the voltage in step with the current counts. Use cos θ = R ÷ length of Z, or count only the resistance.",
    "With a battery in play, write an account: all that comes in equals all that goes out.",
  ],
  say: {
    ask: "The power company is annoyed at a factory full of motors, though it pays for every kilowatt-hour. Why?",
    points: ["Motors are full of coils, so the current runs behind the voltage", "For the same power a larger current is needed", "The larger current heats the lines", "The extra energy only goes back and forth, and the meter does not count it"],
    model: "Motors are full of coils, so their current runs behind the voltage. Part of the energy only goes in and comes back, and the meter does not charge for it. But the current for it is real. It runs through all the lines of the company, and it heats them. So for the same useful power the company must carry more current and loses more on the way. Capacitors beside the motors can supply the part that goes back and forth.",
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
    return asked(r, "W", "The two swings multiplied, on average: ½ V₀ I₀ cos θ.", {
      question: `The voltage across ${thing} swings with a peak of ${V0} V, and the current with a peak of ${num(I0)} A. ${deg === 0 ? "The two are exactly in step." : `The current runs ${deg}° behind the voltage. The cosine of ${deg}° is ${c}.`} What is the average power?`,
      right: { value: P, why: `½ × ${V0} × ${num(I0)}${deg ? ` × ${c}` : ""} = ${num(P)} W.` },
      wrong: [
        { value: V0 * I0 * c, why: "You left out the ½. The values are peaks, and voltage and current are at their peaks only for a moment.", mistake: "peak-for-effective", work: [`${V0} × ${num(I0)}${deg ? ` × ${c}` : ""} = ${num(V0 * I0 * c)} W`] },
        ...(deg ? [{ value: 0.5 * V0 * I0, why: `You counted all of it as used. But the two are ${deg}° out of step, so a part of the energy comes back in every cycle.`, mistake: "ohms-eat-power", work: [`½ × ${V0} × ${num(I0)} = ${num(0.5 * V0 * I0)} W`] }] : [{ value: (V0 * I0) / 4, why: "You took half of it twice. The ½ in the rule stands for both peaks together: 1/√2 for the volts and 1/√2 for the amperes.", mistake: "peak-for-effective", work: [`½ × ${V0} × ½ × ${num(I0)} = ${num((V0 * I0) / 4)} W`] }]),
        { value: V0 / I0, why: "Volts divided by amperes are ohms. Power is volts times amperes.", mistake: "upside-down", work: [`${V0} ÷ ${under(I0)} = ${num(V0 / I0)}`] },
      ],
      solution: ["At each moment the power is the voltage times the current. Both swing, so take the average.", `For peak values the average is ½ V₀ I₀ cos θ. ${deg ? `Here θ is ${deg}°, and its cosine is ${c}.` : "In step θ is 0, and its cosine is 1."}`, `½ × ${V0} × ${num(I0)}${deg ? ` × ${c}` : ""} = ${num(P)} W.`],
      sense: deg ? `In step it would be ${num(0.5 * V0 * I0)} W. Out of step it must be less.` : "It can never be more than this, however the two are shifted.",
      proof: () => mean((a) => V0 * cos(a) * I0 * cos(a - (deg === 37 ? Math.acos(0.8) : deg === 53 ? Math.acos(0.6) : (deg * PI) / 180))),
    });
  }
  if (kind === 2) {
    const [place, V] = r.pick(PLACES), name = r.pick(["A lamp", "A toaster", "A radio", "A heater"]);
    const peakV = V * sqrt(2);
    return asked(r, "V", "Effective is the peak divided by √2. Which way do you have to go?", {
      question: `The wall sockets in ${place} are said to have ${V} V. That is the effective value. ${name} hangs on such a socket. How high does the voltage go at its peak?`,
      right: { value: peakV, why: `The peak is √2 times the effective value: ${V} × 1.414 = ${num(peakV)} V.` },
      wrong: [
        { value: V, why: `Then the ${V} V would be there only for a moment, and the average effect would be less. The ${V} are what a steady voltage would have to be for the same power.`, mistake: "peak-for-effective" },
        { value: V / sqrt(2), why: "You divided by √2. The peak must be higher than the effective value, not lower.", mistake: "peak-for-effective", work: [`${V} ÷ 1.414 = ${num(V / sqrt(2))} V`] },
        { value: 2 * V, why: "The ½ belongs to the power. It is shared between volts and amperes, so each of them gets only √2.", mistake: "peak-for-effective", work: [`2 × ${V} = ${2 * V} V`] },
      ],
      solution: ["Effective means: as good as a steady voltage of this size. For a swing this is the peak divided by √2.", `So the peak is √2 times as high: ${V} × 1.414 = ${num(peakV)} V.`],
      sense: "Whatever is built for the socket must stand this peak a hundred times in a second, or even more often.",
      // A resistor of 1 Ω must take the same power from the swing and from a steady voltage.
      proof: () => solve((p) => mean((a) => (p * cos(a)) ** 2) - V * V, 0, 2000),
    });
  }
  const coil = r.chance(0.5), V = r.pick([12, 24, 120, 230]), X = r.pick([20, 24, 30, 40, 48, 60, 100]), I = V / X;
  return {
    question: `${coil ? "An ideal coil" : "A perfect capacitor"} has ${X} Ω on a swinging voltage of ${V} V, so a current of ${num(I)} A runs in it. Both are effective values. How much power does it use on average?`,
    right: { text: "0 W", value: 0, why: `Voltage and current are a quarter cycle apart. What goes in during one quarter comes back in the next.` },
    wrong: [
      { text: `${num(V * I)} W`, value: V * I, why: "Volts times amperes give the power only when the two are in step. Here they are a quarter cycle apart.", mistake: "ohms-eat-power", work: [`${V} × ${num(I)} = ${num(V * I)} W`] },
      { text: `${num((V * I) / 2)} W`, value: (V * I) / 2, why: "It does take energy half of the time. But in the other half it gives all of it back.", mistake: "ohms-eat-power", work: [`½ × ${V} × ${num(I)} = ${num((V * I) / 2)} W`] },
    ],
    solution: [`In ${coil ? "a coil the voltage is a quarter cycle ahead of" : "a capacitor the voltage is a quarter cycle behind"} the current. So θ is 90°, and cos θ is zero.`, `For a quarter of a cycle it stores energy${coil ? ", ½ L I²" : ", ½ C V²"}. In the next quarter it gives the same energy back.`, "On average nothing is used."],
    sense: `It stays cold, though ${num(I)} A run through it. A real one gets a little warm, because ${coil ? "its wire has some resistance" : "what lies between its plates is not perfect"}.`,
    proof: () => Number(mean((a) => cos(a) * sin(a)).toFixed(9)) + 0,
  };
}

function follow2(r: Random): Made | null {
  const kind = r.int(0, 3);
  if (kind <= 1) {
    const [a, b, c] = r.pick(TRIPLES), m = c <= 10 ? r.pick([1, 2, 4, 5]) : 1, [R, X, Z] = [a * m, b * m, c * m], I = r.pick([0.5, 1, 2, 3, 4, 5, 6]), V = I * Z, eff = kind === 0, P = (eff ? 1 : 0.5) * I * I * R, thing = r.pick(["A pump motor", "The coil of a magnet", "A humming transformer with nothing connected", "A fan motor that is blocked"]);
    if (V > (eff ? 250 : 350) || V < 20 || I * R === V) return null;
    const half = eff ? "" : "½ × ";
    return asked(r, "W", "First the length of Z, then the current. After that only the resistance counts.", {
      question: `${thing} acts as ${R} Ω of resistance in a row with ${X} Ω of coil. It hangs on a voltage that swings with ${eff ? `an effective value of ${num(V)} V` : `a peak of ${num(V)} V`}. What power does it turn into heat on average?`,
      right: { value: P, why: `Z is ${Z} Ω long, so ${num(I)} A flow. Only the ${R} Ω make heat: ${half}${num(I)}² × ${R} = ${num(P)} W.` },
      wrong: [
        { value: (eff ? 1 : 0.5) * V * I, why: `You multiplied all the volts by the amperes. Only the part of the voltage in step with the current brings energy, and that is ${R}/${Z} of it.`, mistake: "ohms-eat-power", work: [`${half}${num(V)} × ${num(I)} = ${num((eff ? 1 : 0.5) * V * I)} W`] },
        { value: ((eff ? 1 : 0.5) * V * V) / R, why: `You put the whole ${num(V)} V on the resistance. The coil takes a part of the voltage, so the current is smaller than that.`, mistake: "wrong-volts", work: [`${half}${num(V)}² ÷ ${R} = ${num(((eff ? 1 : 0.5) * V * V) / R)} W`] },
        { value: eff ? P / 2 : 2 * P, why: eff ? "The ½ belongs to peak values. The voltage here is an effective one." : "You left out the ½, though the values are peaks.", mistake: "peak-for-effective", work: [eff ? `½ × ${num(I)}² × ${R} = ${num(P / 2)} W` : `${num(I)}² × ${R} = ${num(2 * P)} W`] },
        { value: (eff ? 1 : 0.5) * (V / (R + X)) ** 2 * R, why: `You added ${R} and ${X} as plain numbers. They are out of step, so the length is ${Z} Ω.`, mistake: "added-ohms", work: [`${num(V)} ÷ ${R + X} = ${num(V / (R + X), 4)} A`, `${half}${num(V / (R + X), 4)}² × ${R} = ${num((eff ? 1 : 0.5) * (V / (R + X)) ** 2 * R)} W`] },
      ],
      solution: [`The length of Z is √(${R}² + ${X}²) = ${Z} Ω.`, `So the current has ${eff ? "an effective value" : "a peak"} of ${num(V)} ÷ ${Z} = ${num(I)} A.`, `The coil only borrows energy. The resistance uses ${eff ? "I² R" : "½ I₀² R"} = ${half}${num(I)}² × ${R} = ${num(P)} W.`, `The other way gives the same: cos θ is ${R} ÷ ${Z} = ${num(R / Z)}, and ${half}${num(V)} × ${num(I)} × ${num(R / Z)} = ${num(P)} W.`],
      sense: `Without the coil it would be ${num(((eff ? 1 : 0.5) * V * V) / R)} W. The coil holds the current back, and it does so without wasting anything.`,
      proof: () => { const top = eff ? V * sqrt(2) : V, i = solve((q) => q * rowOfThree(R, X, 0) - top, 0, 1000); return mean((t) => i * cos(t) * (R * i * cos(t) - X * i * sin(t))); },
    });
  }
  const [thing, amps] = r.pick([["A washing machine", [1.5, 2, 3, 4]], ["A pump", [2, 3, 4, 5, 8]], ["A circular saw", [5, 6, 8, 10]], ["A refrigerator", [0.8, 1, 1.5, 2]], ["A fan", [0.2, 0.4, 0.5, 0.8]], ["An air conditioner", [4, 5, 8, 10]]] as const);
  const V = r.pick([120, 230]), I = r.pick(amps), c = r.pick([0.6, 0.7, 0.75, 0.8, 0.85]), P = V * I * c;
  if (kind === 2) {
    const hours = r.pick([1, 2, 3, 5, 8, 10]), energy = (P * hours) / 1000, long = r.chance(0.5);
    return asked(r, long ? "kilowatt-hours" : "W", `Effective values, so no ½. But the two are out of step.`, {
      question: `${thing} draws ${num(I)} A from ${an(V)} V supply. Both are effective values. The current runs behind the voltage, and cos θ is ${c}. ${long ? `How much energy does it use in ${hours === 1 ? "one hour" : `${hours} hours`}, in kilowatt-hours?` : "What average power does it use?"}`,
      right: { value: long ? energy : P, why: `${V} × ${num(I)} × ${c} = ${num(P)} W.${long ? ` In ${hours === 1 ? "an hour" : `${hours} hours`} that is ${num(energy)} kilowatt-hours.` : ""}` },
      wrong: [
        { value: long ? energy / c : V * I, why: "You counted volts times amperes as if they were in step. A part of that energy goes back to the supply in every cycle.", mistake: "ohms-eat-power", work: [`${V} × ${num(I)} = ${num(V * I)} W`, ...(long ? [`${num(V * I)} × ${hours} ÷ 1000 = ${num(energy / c)}`] : [])] },
        { value: (long ? energy : P) / 2, why: "The ½ belongs to peak values. Effective ones have it in them already.", mistake: "peak-for-effective", work: [`½ × ${V} × ${num(I)} × ${c} = ${num(P / 2)} W`, ...(long ? [`${num(P / 2)} × ${hours} ÷ 1000 = ${num(energy / 2)}`] : [])] },
        { value: long ? energy / c / c : (V * I) / c, why: "You divided by the cosine. Out of step the power must get smaller, not larger.", mistake: "upside-down", work: [`${V} × ${num(I)} ÷ ${c} = ${num((V * I) / c)} W`, ...(long ? [`${num((V * I) / c)} × ${hours} ÷ 1000 = ${num(energy / c / c)}`] : [])] },
        { value: (long ? energy : P) * c, why: "You put in the cosine twice. One of them belongs there, for the part of the voltage that is in step with the current.", mistake: "ohms-eat-power", work: [`${V} × ${num(I)} × ${c} × ${c} = ${num(P * c)} W`, ...(long ? [`${num(P * c)} × ${hours} ÷ 1000 = ${num(energy * c)}`] : [])] },
      ],
      solution: ["For effective values the average power is V I cos θ. The ½ is already in the two √2.", `${V} × ${num(I)} = ${num(V * I)}, and of this ${c} is really used: ${num(P)} W.`, long ? `Times ${many(hours, "hour")} that is ${num(P * hours)} watt-hours, or ${num(energy)} kilowatt-hours.` : `The supply and the lines have to stand a current that would do for ${num(V * I)} W, though only ${num(P)} W are used.`],
      sense: "The meter of the power company counts just this, and not the energy that comes back.",
      proof: () => { const p = mean((a) => V * sqrt(2) * cos(a) * I * sqrt(2) * cos(a - Math.acos(c))); return long ? area(() => p / 1000, 0, hours, 60) : p; },
    });
  }
  const R = P / I ** 2;
  return asked(r, "Ω", "Only the resistance takes power: P = I² R.", {
    question: `${thing} hangs on ${V} V and draws ${num(I)} A, both effective. A power meter shows that it uses ${num(P)} W. Think of it as a resistance in a row with a coil. How large is the resistance?`,
    right: { value: R, why: `All the power goes into the resistance: ${num(P)} ÷ ${under(I)}² = ${num(R)} Ω.` },
    wrong: [
      { value: V / I, why: "That is the length of Z, all the ohms together. A part of them belongs to the coil and uses no power.", mistake: "ohms-eat-power", work: [`${V} ÷ ${under(I)} = ${num(V / I)} Ω`] },
      { value: (V * V) / P, why: `You put the whole ${V} V on the resistance. The coil takes a part of the voltage.`, mistake: "wrong-volts", work: [`${V}² ÷ ${under(P)} = ${num((V * V) / P)} Ω`] },
      { value: P / I, why: "Watts divided by amperes are volts, the part of the voltage in step. Divide by the current once more.", mistake: "stopped-early", work: [`${num(P)} ÷ ${under(I)} = ${num(P / I)}`] },
      { value: sqrt((V / I) ** 2 - R * R), why: "That is the other side of the triangle, the ohms of the coil. They use no power.", mistake: "stopped-early", work: [`√(${num(V / I, 4)}² − ${num(R, 4)}²) = ${num(sqrt((V / I) ** 2 - R * R))} Ω`] },
    ],
    solution: ["The coil gives back all the energy it takes. So the power meter shows the resistance alone.", `P = I² R for effective values, so R = ${num(P)} ÷ ${under(I * I)} = ${num(R)} Ω.`, `All the ohms together are ${V} ÷ ${under(I)} = ${num(V / I)}. The rest stands at a right angle and belongs to the coil.`],
    sense: `It must be less than ${num(V / I)} Ω, for it is only one side of the triangle.`,
    proof: () => solve((x) => mean((a) => x * (I * sqrt(2) * cos(a)) ** 2) - P, 0, 1e4),
  });
}

function follow3(r: Random): Made | null {
  const kind = r.int(0, 3);
  if (kind <= 1) {
    const V = r.pick([12, 18, 24, 30, 40]), I = r.pick([0.5, 0.8, 1, 1.5, 2, 2.5, 3]), R = r.pick([4, 8]), top = r.pick([4, 6, 8, 10, 12, 16, 20]), out = (top * top) / (2 * R), all = V * I, heat = all - out, tiny = r.pick([0.001, 0.002, 0.005]);
    if (top > 0.6 * V || heat < 0.25 * all || heat > 0.85 * all || abs(heat - out) < 0.08 * all) return null;
    const share = r.chance(0.35);
    return asked(r, share ? "%" : "W", "Write an account. What comes in, and by which wires? What goes out, and how?", {
      question: `An amplifier takes a steady ${num(I)} A from ${an(V)} V supply. The signal that goes in brings ${num(tiny)} W. At a loudspeaker of ${R} Ω the voltage swings with a peak of ${top} V. ${share ? "What share of the power from the supply reaches the loudspeaker, in percent?" : "How much heat does the amplifier itself make, in watts?"}`,
      right: { value: share ? (100 * out) / all : heat, why: `The supply brings ${V} × ${num(I)} = ${num(all)} W, and the loudspeaker gets ½ × ${top}² ÷ ${R} = ${num(out)} W. ${share ? `That is ${num((100 * out) / all)}%.` : `The rest, ${num(heat)} W, is heat.`}` },
      wrong: share ? [
        { value: (200 * out) / all, why: `You left out the ½. The ${top} V are a peak.`, mistake: "peak-for-effective", work: [`${top}² ÷ ${R} = ${num(2 * out)} W`, `${num(2 * out)} ÷ ${under(all)} = ${num((2 * out) / all)}, or ${num((200 * out) / all)}%`] },
        { value: (100 * heat) / all, why: "That is the share that turns into heat inside.", mistake: "stopped-early", work: [`${num(all)} − ${num(out)} = ${num(heat)} W`, `${num(heat)} ÷ ${under(all)} = ${num(heat / all)}, or ${num((100 * heat) / all)}%`] },
        { value: (100 * out) / tiny, why: "You compared the loudspeaker with the input signal. It only steers. The power comes from the supply.", mistake: "forgot-supply", work: [`${num(out)} ÷ ${under(tiny)} = ${num(out / tiny)}, or ${num((100 * out) / tiny)}%`] },
      ] : [
        { value: all - 2 * out, why: `You left out the ½ at the loudspeaker. The ${top} V are a peak.`, mistake: "peak-for-effective", work: [`${top}² ÷ ${R} = ${num(2 * out)} W`, `${num(all)} − ${num(2 * out)} = ${num(all - 2 * out)} W`] },
        { value: out, why: "That is what the loudspeaker gets. The question is about what stays behind as heat.", mistake: "stopped-early", work: [`½ × ${top}² ÷ ${R} = ${num(out)} W`] },
        { value: out - tiny, why: "You compared only the two signals. The larger one is paid by the supply, and so is the heat.", mistake: "forgot-supply", work: [`${num(out)} − ${num(tiny)} = ${num(out - tiny)} W`] },
        { value: all, why: "That is all that comes in from the supply. A part of it goes on to the loudspeaker.", mistake: "stopped-early", work: [`${V} × ${num(I)} = ${num(all)} W`] },
      ].filter((w) => w.value > 0),
      solution: [`In from the supply: ${V} × ${num(I)} = ${num(all)} W. In with the signal: ${num(tiny)} W, too little to count.`, `Out to the loudspeaker: a peak of ${top} V drives ${top} ÷ ${R} = ${num(top / R)} A at the peak. On average ½ × ${top} × ${num(top / R)} = ${num(out)} W.`, share ? `The share is ${num(out)} ÷ ${under(all)} = ${num(out / all)}, or ${num((100 * out) / all)}%.` : `What does not go out to the loudspeaker stays as heat: ${num(all)} − ${num(out)} = ${num(heat)} W.`],
      sense: share ? "The rest warms the amplifier. That is why it has metal fins." : `The loudspeaker gets ${num(out / tiny)} times the power of the signal. Not one watt of it was made: the supply paid for all.`,
      proof: () => { const load = mean((a) => (top * cos(a)) ** 2 / R); return share ? (100 * load) / (V * I) : solve((h) => V * I - load - h, 0, 1000); },
    });
  }
  if (kind === 2) {
    const V = r.pick([230, 400, 1000, 10000]), c = r.pick([0.5, 0.6, 0.7, 0.8]), I = r.pick([20, 30, 40, 50, 60, 80]), P = V * I * c, R = r.pick([0.1, 0.2, 0.25, 0.5]), loss = I * I * R;
    if (loss > 0.12 * P) return null;
    return asked(r, "W", "The line has to carry the whole current, also the part that is out of step. How large is it?", {
      question: `A workshop full of motors uses ${num(P)} W at ${num(V)} V, with cos θ = ${c}. The line that brings the current has ${num(R)} Ω. All values are effective. How much power is lost in the line?`,
      right: { value: loss, why: `The current is ${num(P)} ÷ (${num(V)} × ${c}) = ${I} A, and ${I}² × ${num(R)} = ${num(loss)} W.` },
      wrong: [
        { value: loss * c * c, why: "You found the current as watts divided by volts. That is right only when the two are in step. Here a larger current is needed for the same power.", mistake: "ohms-eat-power", work: [`${num(P)} ÷ ${under(V)} = ${num(I * c)} A`, `${num(I * c)}² × ${num(R)} = ${num(loss * c * c)} W`] },
        { value: loss * c, why: "You put the cosine on the loss as well. But the line is a plain resistor. In it the current and its own voltage are in step.", mistake: "ohms-eat-power", work: [`${I}² × ${num(R)} × ${c} = ${num(loss * c)} W`] },
        { value: loss / 2, why: "The ½ belongs to peak values, and these are effective.", mistake: "peak-for-effective", work: [`½ × ${I}² × ${num(R)} = ${num(loss / 2)} W`] },
        { value: I * R, why: "That is how many volts the line takes. For the power take the current once more.", mistake: "stopped-early", work: [`${I} × ${num(R)} = ${num(I * R)} V`] },
      ],
      solution: ["For the workshop P = V I cos θ.", `So the current is ${num(P)} ÷ (${num(V)} × ${c}) = ${I} A.`, "The line is a resistor in the way of all this current. Its loss is I² R.", `${I}² × ${num(R)} = ${num(loss)} W.`],
      sense: `With cos θ = 1 the same power would need only ${num(I * c)} A, and the line would lose ${num(loss * c * c)} W. That is what capacitors beside the motors are for.`,
      proof: () => { const top = solve((i) => mean((a) => V * sqrt(2) * cos(a) * i * cos(a - Math.acos(c))) - P, 0, 1000); return mean((a) => R * (top * cos(a)) ** 2); },
    });
  }
  const [a, b, c] = r.pick(TRIPLES.filter((t) => t[2] <= 25)), m = r.pick([1, 2, 4]), [R, X, Z] = [a * m, b * m, c * m], I = r.pick([1, 2, 3, 4, 5]), V = I * Z;
  if (V < 40 || V > 260) return null;
  return asked(r, "A", "The part of the current that is out of step need not come through the line. The capacitor can supply it.", {
    question: `A motor acts as ${R} Ω in a row with ${X} Ω of coil. On ${num(V)} V, an effective value, it draws ${I} A. Beside it you connect a capacitor that takes just as much current out of step as the motor, but early where the motor's is late. What current does the line have to bring now?`,
    right: { value: (I * R) / Z, why: `Only the part in step is left: ${I} × ${R} ÷ ${Z} = ${num((I * R) / Z)} A.` },
    wrong: [
      { value: I, why: `The motor still draws its ${I} A. But a part of it now runs back and forth between motor and capacitor, and not through the line.`, mistake: "wrong-paths" },
      { value: I + (I * X) / Z, why: "You added the current of the capacitor. It runs opposite to the part of the motor that is out of step, so the two cancel.", mistake: "lost-sign", work: [`${I} + ${num((I * X) / Z)} = ${num(I + (I * X) / Z)} A`] },
      { value: (I * X) / Z, why: "That is the part out of step, the one that the capacitor takes over.", mistake: "stopped-early", work: [`${I} × ${X} ÷ ${Z} = ${num((I * X) / Z)} A`] },
    ],
    solution: [`The arrow of the motor goes ${R} across and ${X} up, and it is ${Z} long. So cos θ = ${R} ÷ ${Z} = ${num(R / Z)}.`, `Of its ${I} A, ${num((I * R) / Z)} A are in step with the voltage, and ${num((I * X) / Z)} A are a quarter cycle late.`, `The capacitor takes ${num((I * X) / Z)} A a quarter cycle early. These two are always opposite, so they cancel at the joint.`, `Through the line comes only what is in step: ${num((I * R) / Z)} A.`],
    sense: `The power is as before, ${num((V * I * R) / Z)} W. The line now brings it with the smallest current that can do it.`,
    proof: () => { const th = atan2(X, R); return peak((t) => I * cos(t - th) + ((I * X) / Z) * cos(t + PI / 2)); },
  });
}

// ---------------------------------------------------------------- 7. The ladder with no end

/** Ladders of resistors with a round answer: along the top, in the rungs, at the front. None has rungs of twice the top, for there the front has just the ohms of a rung. */
const LADDERS = [[2, 12, 6], [1, 6, 3], [1, 12, 4], [4, 3, 6], [3, 18, 9], [6, 4.5, 9], [2, 24, 8], [4, 15, 10], [5, 30, 15], [9, 4, 12], [8, 6, 12], [2, 40, 10], [1, 20, 5], [1, 30, 6], [4, 24, 12], [2, 60, 12], [6, 36, 18], [3, 60, 15], [5, 60, 20], [1, 56, 8], [2, 7.5, 5], [3, 36, 12], [8, 30, 20], [9, 10, 15], [12, 9, 18], [10, 7.5, 15], [4, 80, 20], [5, 100, 25], [6, 22.5, 15], [12, 45, 30]] as const;

const endless: Idea = {
  id: "endless-ladder", name: "The ladder with no end",
  spot: "The same section comes again and again without end, and you want one number for the whole: its ohms, its current, or where its energy goes.",
  teach: [
    "Stand between two mirrors that face each other. You see a row of rooms that never ends. Take away the nearest room and look again: the row still never ends, and it looks just as before. That is the whole trick with the ladder. It is a thing that stays the same when you take off its first piece, or put one more in front.",
    "Try to watch the number settle. Let the pieces along the top have 2 Ω and the rungs 4 Ω. Guess any number for all the rest, say 1 Ω. One section in front of it makes 2 + (4 beside 1) = 2.8 Ω. One more makes 3.65, then 3.91, then 3.98. Begin with a guess of 100 instead, and you come down to the same place. It is 4, the only number that a new section does not change.",
    "So you need not add up anything. You ask for the number that stays the same: Z = Z₁ + (Z₂ beside Z). For 4 that is 2 + (4 beside 4) = 2 + 2.",
    "With coils and capacitors one thing is new. Below the limit the ladder takes in energy all the time, though none of its parts uses any. It goes on from section to section, and there is no end where it could turn around.",
  ],
  plan: [
    "Name the pieces: Z₁ along the top, Z₂ in the rung.",
    "Write that one more section changes nothing: Z = Z₁ + Z₂ Z/(Z₂ + Z).",
    "Solve it: Z = Z₁/2 + √(Z₁²/4 + Z₁ Z₂).",
    "Check: put a rung beside your Z, add Z₁, and Z must come out again.",
  ],
  say: {
    ask: "How can endlessly many resistors have only 4 ohms together? They should add up to something endless.",
    points: ["They do not all stand in one row", "Each rung is a second way back", "The deeper sections get less and less current", "One more section in front leaves the number as it is"],
    model: "They would add up without end if they all stood in one row. But after every piece there is a rung, and a part of the current takes this short way back. So less and less current gets to the deeper sections, and they matter less and less. That is why the whole settles on a number. I can even find it: it is the one that does not change when I put one more section in front.",
  },
  step: "A ladder with no end",
  before: { lesson: "algebra", what: "how to solve an equation in which the unknown is squared" },
  make: (r, level): Made | null => tidy(level === 1 ? endless1(r) : level === 2 ? endless2(r) : endless3(r)),
};

function endless1(r: Random): Made | null {
  const kind = r.int(0, 2), [a0, b0, z0] = r.pick(LADDERS), k = r.pick([1, 1, 2, 5, 10]), [A, B, Z] = [a0 * k, b0 * k, z0 * k];
  if (kind === 0) {
    const added = r.chance(0.6);
    return {
      question: `An endless ladder of resistors has ${num(A)} Ω in each piece along the top and ${num(B)} Ω in each rung. At its front you measure ${num(Z)} Ω. Now you ${added ? "put one more section of the same kind in front of it" : "cut off the first section, one piece of the top and one rung"}. What do you measure then?`,
      right: { text: `${num(Z)} Ω, as before`, value: Z, why: "It is still an endless ladder of the same sections, so it has the same number." },
      wrong: [
        added ? { text: `${num(Z + A + B)} Ω`, value: Z + A + B, why: `You added ${num(A)} and ${num(B)}. But a new rung is a second way for the current. It makes the whole easier and not harder.`, mistake: "cut-short", work: [`${num(Z)} + ${num(A)} + ${num(B)} = ${num(Z + A + B)} Ω`] } : { text: `${num(Z - A)} Ω`, value: Z - A, why: `You took away the ${num(A)} Ω. But the rung is gone too, and it had made the whole easier by just as much.`, mistake: "cut-short", work: [`${num(Z)} − ${num(A)} = ${num(Z - A)} Ω`] },
        { text: added ? "A little less, because the current has one more way" : "A little more, because the current has one way less", value: "bit", why: "With a ladder of two or three sections it would be a little different. This one has endlessly many before and after.", mistake: "cut-short" },
        { text: "That cannot be known without adding up all the sections", value: "unknown", why: "It can. Compare the new ladder with the old one, section by section: there is no difference at all.", mistake: "cut-short" },
      ],
      solution: ["Count the sections before: endlessly many. Count them after: still endlessly many, and all alike.", `So it is the same ladder, and it has ${num(Z)} Ω.`, `Check it: a rung beside the ladder is ${num(B)} × ${num(Z)} ÷ ${under(B + Z)} = ${num(side(B, Z))} Ω. With ${num(A)} Ω in front of that it is ${num(Z)} again.`],
      sense: "This is the thought from which the whole formula comes.",
      proof: () => (added ? A + side(B, front(A, B)) : front(A, B)),
    };
  }
  if (kind === 1) return asked(r, "Ω", "First the rung beside the rest. Then the piece along the top in front of them.", {
    question: `A long ladder of resistors goes on behind a wall. From there on it acts like ${num(Z)} Ω. In front of it you build one more section: a rung of ${num(B)} Ω across the two wires, and then ${num(A)} Ω along the top. What do you measure at the new front?`,
    right: { value: Z, why: `Rung and rest side by side make ${num(side(B, Z))} Ω, and with ${num(A)} Ω in a row that is ${num(Z)} Ω.` },
    wrong: [
      { value: A + B + Z, why: "You put all three in one row. But behind the first piece the current has two ways: down the rung, or on into the ladder.", mistake: "wrong-paths", work: [`${num(A)} + ${num(B)} + ${num(Z)} = ${num(A + B + Z)} Ω`] },
      { value: side(B, Z), why: `That is the rung beside the rest. The ${num(A)} Ω along the top still come in front.`, mistake: "stopped-early", work: [`${num(B)} × ${num(Z)} ÷ ${under(B + Z)} = ${num(side(B, Z))} Ω`] },
      { value: A + B, why: `You stopped at the rung. But a part of the current goes on into the ${num(Z)} Ω behind it.`, mistake: "cut-short", work: [`${num(A)} + ${num(B)} = ${num(A + B)} Ω`] },
    ],
    solution: [`Behind the piece along the top the current has two ways: ${num(B)} Ω down the rung, and ${num(Z)} Ω on into the ladder.`, `Side by side they make ${num(B)} × ${num(Z)} ÷ ${under(B + Z)} = ${num(side(B, Z))} Ω.`, `The ${num(A)} Ω stand in a row with that: ${num(Z)} Ω.`],
    sense: "The number has not changed. So you could go on building like this forever, and it would stay.",
    proof: () => { const i = solve((x) => x * A + solve((u) => u / B + u / Z - x, 0, 1e5) - 1, 0, 10); return 1 / i; },
  });
  const I = r.pick([0.5, 1, 2, 3]), V = Z * I, U = V - A * I;
  return asked(r, "V", "How much current goes in at the front? All of it passes the first piece along the top.", {
    question: `An endless ladder of resistors acts like ${num(Z)} Ω at its front. You put ${num(V)} V on it. Each piece along the top has ${num(A)} Ω. What voltage is left at the first rung?`,
    right: { value: U, why: `${num(V)} ÷ ${under(Z)} = ${num(I)} A go in, and the first piece takes ${num(A)} × ${num(I)} = ${num(A * I)} V. So ${num(U)} V are left.` },
    wrong: [
      { value: A * I, why: "That is what the first piece takes. The rung gets the rest.", mistake: "stopped-early", work: [`${num(A)} × ${num(I)} = ${num(A * I)} V`] },
      { value: V, why: "The current has to get through the first piece along the top before it comes to the rung, and that takes some volts.", mistake: "wrong-volts" },
      { value: (V * B) / (A + B), why: `You left out everything behind the first rung. It draws current as well, so more than you thought is lost in the first ${num(A)} Ω.`, mistake: "cut-short", work: [`${num(V)} × ${num(B)} ÷ ${under(A + B)} = ${num((V * B) / (A + B))} V`] },
    ],
    solution: [`From outside the whole ladder is one resistor of ${num(Z)} Ω. So ${num(V)} ÷ ${under(Z)} = ${num(I)} A go in.`, `All of this current passes the first piece: ${num(A)} × ${num(I)} = ${num(A * I)} V are used up there.`, `Left at the rung: ${num(V)} − ${num(A * I)} = ${num(U)} V.`],
    sense: `That is ${num(U / V)} of what came in. The next section does the same with what is left.`,
    proof: () => { const rest = side(B, front(A, B)); return (V * rest) / (A + rest); },
  });
}

function endless2(r: Random): Made | null {
  const [a0, b0, z0] = r.pick(LADDERS), k = r.pick([1, 1, 1, 2, 0.5, 10]), [A, B, Z] = [a0 * k, b0 * k, z0 * k], root = Z - A / 2, kind = r.int(0, 2), I = r.pick([0.2, 0.5, 2, 3, 4]), V = Z * I;
  const plain = `An endless ladder is made of resistors: ${num(A)} Ω in each piece along the top, ${num(B)} Ω in each rung`;
  // A wire does not have a hundred ohms from post to post.
  const story = k > 2 || A > 12 ? plain : r.pick([
    plain,
    `In an endless cable the thin inner wire has ${num(A)} Ω in each stretch, and the thick outer one hardly any. After each stretch some current leaks across through ${num(B)} Ω of poor insulation`,
    `A rusty fence wire without end has ${num(A)} Ω from post to post. At each post current leaks to the ground, which conducts very well, through ${num(B)} Ω`,
    `An endless row of small lamps hangs on two wires. Each lamp has ${num(B)} Ω. The upper wire has ${num(A)} Ω from lamp to lamp, and in front of the first one too. The lower one is so thick that it does not count`,
  ]);
  const wrong = (flow: boolean): Made["wrong"] => {
    const all: [number, string, string, string[]][] = [
      [A + B, "You stopped after the first section. But at the first rung a part of the current goes on, into the rest of the ladder.", "cut-short", [`${num(A)} + ${num(B)} = ${num(A + B)} Ω`]],
      [root, `You left out the ${num(A / 2)} Ω in front of the root.`, "stopped-early", [`√(${num((A * A) / 4)} + ${num(A * B)}) = ${num(root)} Ω`]],
      [A + side(B, B), "You put a second rung behind the first and ended the ladder there. It goes on without end.", "cut-short", [`${num(A)} + ${num(B / 2)} = ${num(A + B / 2)} Ω`]],
      [sqrt(A * B), "You multiplied the two and took the root. That is close when the pieces along the top are small, but half of one of them still counts in front and under the root.", "stopped-early", [`√(${num(A)} × ${num(B)}) = ${num(sqrt(A * B))} Ω`]],
    ];
    return all.map(([value, why, mistake, work]) => (flow ? { value: V / value, why, mistake, work: [...work, `${num(V)} ÷ ${under(value)} = ${num(V / value)} A`] } : { value, why, mistake, work }));
  };
  const solution = ["One more section in front must not change the number: Z = Z₁ + Z₂ Z/(Z₂ + Z).", "Multiply out, and you have Z² − Z₁ Z − Z₁ Z₂ = 0. Its positive answer is Z = Z₁/2 + √(Z₁²/4 + Z₁ Z₂).", `Z₁/2 is ${num(A / 2)}. Under the root stands ${num((A * A) / 4)} + ${num(A)} × ${num(B)} = ${num(root * root)}, and its root is ${num(root)}.`, `Z = ${num(A / 2)} + ${num(root)} = ${num(Z)} Ω.`];
  const check = `Check: the rung of ${num(B)} Ω beside ${num(Z)} Ω makes ${num(side(B, Z))} Ω. Put ${num(A)} Ω in front of that, and you have ${num(Z)} again.`;
  if (kind <= 1) return asked(r, "Ω", `Z₁/2 = ${num(A / 2)}. Under the root: ${num((A * A) / 4)} + ${num(A)} × ${num(B)}.`, {
    question: `${story}. How many ohms do you measure at the front, between the ${story.includes("fence") ? "wire and the ground" : "two wires"}?`,
    right: { value: Z, why: `${num(A / 2)} + √(${num((A * A) / 4)} + ${num(A * B)}) = ${num(A / 2)} + ${num(root)} = ${num(Z)} Ω.` }, wrong: wrong(false), solution, sense: check, proof: () => front(A, B),
  });
  return asked(r, "A", "First find one number for the whole ladder. Then it is a single resistor.", {
    question: `${story}. At the front you connect ${num(V)} V. What current flows in?`,
    right: { value: I, why: `The whole acts as ${num(A / 2)} + √(${num((A * A) / 4)} + ${num(A * B)}) = ${num(Z)} Ω, and ${num(V)} ÷ ${under(Z)} = ${num(I)} A.` }, wrong: wrong(true),
    solution: [...solution, `${num(V)} ÷ ${under(Z)} = ${num(I)} A.`], sense: check, proof: () => V / front(A, B),
  });
}

function endless3(r: Random): Made | null {
  const kind = r.int(0, 5);
  if (kind <= 1) {
    const [a0, b0, z0] = r.pick(LADDERS), k = r.pick([1, 2, 5]), [A, B, Z] = [a0 * k, b0 * k, z0 * k], q = (Z - A) / Z, n = r.pick([2, 3, 4]), V = r.pick([12, 24, 27, 32, 36, 48, 54, 64, 81, 100, 120]), U = V * q ** n;
    if (U < 0.02 * V || q > 0.93 || !Number.isInteger(Math.round(V * q * 1e6) / 1e4)) return null;
    return asked(r, "V", "Find the number for the whole ladder. Then ask what share of the voltage gets past one section.", {
      question: `In an endless ladder each piece along the top has ${num(A)} Ω and each rung ${num(B)} Ω. You put ${V} V on the front. What voltage do you find at the ${["", "", "second", "third", "fourth"][n]} rung?`,
      right: { value: U, why: `The ladder has ${num(Z)} Ω, so each section lets ${num(Z - A)} of ${num(Z)} parts through. After ${n} sections that is ${V} × ${num(q)}${n === 2 ? "²" : n === 3 ? "³" : "⁴"} = ${num(U)} V.` },
      wrong: [
        { value: V * q, why: "That is the voltage at the first rung. Each further section takes its share again.", mistake: "stopped-early", work: [`${V} × ${num(q)} = ${num(V * q)} V`] },
        { value: V - n * (V - V * q), why: `You took away the same ${num(V - V * q)} V for each section. But each section takes the same share of what still arrives, and that gets less.`, mistake: "adds-not-multiplies", work: [`${V} − ${n} × ${num(V - V * q)} = ${num(V - n * (V - V * q))} V`] },
        { value: V * (B / (A + B)) ** n, why: "You let the ladder end behind every rung. The rest of it draws current too, so more is lost on the way.", mistake: "cut-short", work: [`${num(B)} ÷ ${under(A + B)} = ${num(B / (A + B))}`, `${V} × ${num(B / (A + B))}${n === 2 ? "²" : n === 3 ? "³" : "⁴"} = ${num(V * (B / (A + B)) ** n)} V`] },
      ].filter((w) => w.value > 0),
      solution: [
        `One number for the whole: ${num(A / 2)} + √(${num((A * A) / 4)} + ${num(A * B)}) = ${num(Z)} Ω.`,
        `Out of every ${num(Z)} volts at the front, the first piece along the top uses up ${num(A)}. So ${num(Z - A)} of ${num(Z)} parts of the voltage are left at the first rung.`,
        "Behind each rung stands the same endless ladder again. So every section lets the same share through.",
        `${V} × ${num(q)}${n === 2 ? "²" : n === 3 ? "³" : "⁴"} = ${num(U)} V.`,
      ],
      sense: "It gets smaller by a fixed factor each time. So it never reaches zero, but it soon is very little.",
      proof: () => { let v = V, i = V / front(A, B); for (let s = 0; s < n; s++) { v -= A * i; i -= v / B; } return v; },
    });
  }
  if (kind === 2) {
    const [a0, b0, z0] = r.pick(LADDERS), k = r.pick([1, 2, 10, 0.5]), [A, B, Z] = [a0 * k, b0 * k, z0 * k], n = r.pick([5, 8, 10, 12, 20]);
    return asked(r, "Ω", "What does the first section feel behind it in the endless ladder?", {
      question: `You want to imitate an endless ladder with ${num(A)} Ω along the top and ${num(B)} Ω in the rungs. But you have parts for only ${n} sections. You close the far end, behind the last rung, with one resistor. How many ohms must it have, so that nobody at the front notices the difference?`,
      right: { value: Z, why: `Behind the last rung an endless ladder would go on, and that acts like ${num(Z)} Ω. So a resistor of ${num(Z)} Ω stands in for all the missing sections.` },
      wrong: [
        { value: B, why: "That is one more rung, and with it the ladder still ends too soon. The resistor has to stand for all the sections that are missing.", mistake: "cut-short" },
        { value: n * Z, why: "The number of sections does not matter. Each section, seen from the front, only passes on the same number.", mistake: "adds-not-multiplies", work: [`${n} × ${num(Z)} = ${num(n * Z)} Ω`] },
        { value: Z - A / 2, why: `You left out the ${num(A / 2)} Ω in front of the root.`, mistake: "stopped-early", work: [`√(${num((A * A) / 4)} + ${num(A * B)}) = ${num(Z - A / 2)} Ω`] },
      ],
      solution: ["In the endless ladder, what follows behind any rung is again an endless ladder.", `Its number is ${num(A / 2)} + √(${num((A * A) / 4)} + ${num(A * B)}) = ${num(Z)} Ω.`, `Put a resistor of ${num(Z)} Ω there. The last section makes ${num(Z)} Ω out of it again, and so does each one before it, up to the front.`],
      sense: "In the same way a cable for signals is closed with a resistor at its end, so that nothing comes back.",
      proof: () => { const seen = (x: number) => { let z = x; for (let i = 0; i < 3; i++) z = A + side(B, z); return z; }; return solve((x) => seen(x) - x, 0.001, 1000 * Z); },
    });
  }
  const [a, b, c] = r.pick(TRIPLES), m = c <= 20 ? r.pick([1, 2, 5, 10]) : r.pick([1, 2]), [S, half, line] = [a * m, b * m, c * m], V = r.pick([10, 12, 20, 24, 30, 40, 50, 60, 100]);
  if (kind <= 4) {
    const P = (V * V) / S;
    if (P > 2000 || P < 0.5) return null;
    return asked(r, "W", "Below the limit the ladder is a resistance. Find it, and then it is V² divided by ohms.", {
      question: `An endless ladder of perfect coils and capacitors begins with half a coil. Its √(L/C) is ${line} Ω. You drive it with ${V} V, an effective value, at a frequency where ω L/2 is ${half} Ω. How much power does it take in?`,
      right: { value: P, why: `The ladder acts as a resistance of √(${line}² − ${half}²) = ${S} Ω. So it takes ${V}² ÷ ${S} = ${num(P)} W, and passes it on without end.` },
      wrong: [
        { value: (V * V) / line, why: `You took √(L/C) alone. That is for very slow swings. At this frequency ω L/2 counts as well.`, mistake: "fixed-ohms", work: [`${V}² ÷ ${line} = ${num((V * V) / line)} W`] },
        { value: (V * V) / hypot(line, half), why: "You added the squares. Under the root the second term is taken away, because i² is −1.", mistake: "lost-sign", work: [`√(${line}² + ${half}²) = ${num(hypot(line, half))} Ω`, `${V}² ÷ ${num(hypot(line, half))} = ${num((V * V) / hypot(line, half))} W`] },
        { value: V / S, why: "That is the current in amperes. The power is the voltage times this current.", mistake: "stopped-early", work: [`${V} ÷ ${S} = ${num(V / S)} A`] },
      ],
      solution: [
        `With half a coil in front, Z = √(L/C − ω² L²/4) = √(${line}² − ${half}²) = ${S} Ω.`,
        "This is a real number. So voltage and current are in step, and the ladder takes in energy all the time.",
        `P = V²/Z = ${V}² ÷ ${S} = ${num(P)} W.`,
        "No part makes heat. The energy moves on from section to section, and there is no end where it could turn around.",
      ],
      sense: "If the ladder had an end with nothing on it, the average power would be zero, for everything would come back.",
      // Give every coil a trace of resistance, as real ones have, and build a long ladder up from its far end.
      proof: () => { const [x, y] = lcFront(line, half, 0.004 * S, 6000); return (V * V * x) / (x * x + (y - half) ** 2); },
    });
  }
  const n = r.pick([3, 10, 50, 200, 1000]), endlessOne = r.chance(0.5), who = r.pick(PEOPLE);
  return {
    question: endlessOne
      ? `${who} drives an endless ladder of perfect coils and capacitors with ${V} V, far below its limit, where it acts as ${line} Ω. The meter shows a steady ${num((V * V) / line)} W going in, day after day. No part gets warm. What happens to the energy?`
      : `${who} builds a ladder of ${num(n)} sections from perfect coils and capacitors. The far end is left open. A swinging voltage of ${V} V, far below the limit, has been driving it for hours. What power does it take in now, on average?`,
    right: endlessOne ? { text: "It travels outward, and there are always new sections to fill", value: "out", why: "Each section passes on all that it gets. The front of the wave goes farther and farther, and the energy lies in the sections behind it." } : { text: "None", value: "none", why: `Only resistance uses up energy, and there is none. What has gone in comes back from the open end, however many sections there are.` },
    wrong: endlessOne ? [
      { text: "It turns into heat in the coils and capacitors", value: "heat", why: "They are perfect. Each one stores its energy for a moment and hands on all of it.", mistake: "ohms-eat-power" },
      { text: "It comes back to the source a little later", value: "back", why: "That is so when the ladder has an end. Here there is no end where anything could turn around.", mistake: "cut-short" },
      { text: "The meter must be wrong, since nothing in it uses energy", value: "wrong", why: "Nothing in it uses energy up, that is true. But an endless ladder can store more and more, because it is never full.", mistake: "cut-short" },
    ] : [
      { text: `${num((V * V) / line)} W, because for slow swings it acts as √(L/C)`, value: "line", why: "That is for the endless ladder. Here the energy comes to an end, turns around and comes back.", mistake: "cut-short", work: [`√(L/C) = ${line} Ω`, `${V}² ÷ ${line} = ${num((V * V) / line)} W`] },
      { text: `${num(n)} times as much as one section takes`, value: "many", why: "One perfect section takes nothing on average, and so do many of them.", mistake: "ohms-eat-power" },
      { text: "A little, because so many parts use up a bit each", value: "bit", why: "Perfect parts use up nothing at all. A real coil does, because its wire has resistance.", mistake: "ohms-eat-power" },
    ],
    solution: endlessOne ? ["Ask first whether anything can use it up. Only resistance does, and here there is none.", "Then ask whether it can come back. For that it would have to meet an end, and there is none.", "So it goes on outward. After each second it has filled some more sections, and there are always more to come."] : ["Ask whether anything can use the energy up. Only resistance does, and here there is none.", "Could it leave? No, for at the open end no current can get out. There the wave turns around.", "After a while just as much comes back as goes in. On average the ladder takes nothing, whatever the number of sections."],
    sense: endlessOne ? "A cable that is long enough does just this. For the time until the echo comes back it acts as a plain resistor." : `Close the end with a resistor of ${line} Ω, and it takes ${num((V * V) / line)} W all the time. Then something is there that swallows them.`,
    // Only a part across takes power. With an end there is none. A very long ladder with a trace of resistance has one.
    proof: () => (endlessOne ? (lcFront(line, 0.05 * line, 0.004 * line, 6000)[0] > 0.9 * line ? "out" : "back") : lcFront(line, 0.05 * line, 0, n)[0] === 0 ? "none" : "line"),
  };
}

// ---------------------------------------------------------------- 8. Ladders that sort frequencies

const sieve: Idea = {
  id: "sieve", name: "Ladders that sort frequencies",
  spot: "A ladder of coils and capacitors has to let some frequencies through and stop others: a limit, a loss in each section, or the choice of the right filter.",
  teach: [
    "Picture a long row of people who hold hands. Sway the first one slowly, and the whole row sways along, one after another. Now shake the first one quickly. The second trembles a little, the third hardly at all, and the tenth feels nothing. Heavy people and soft arms cannot follow a quick shake. The coils are the heavy people, and the capacitors are the soft arms.",
    "So there is a limit, ω₀ = 2/√(L C). Larger parts are slower, and the limit goes down. With 0.1 henry and 40 millionths of a farad, L C is 4 millionths, its root 0.002, and ω₀ = 2 ÷ 0.002 = 1000. That is 159 Hz.",
    "Above the limit each section passes on the same share. If one section lets through a fifth, two let through a 25th and three a 125th. Below the limit nothing is lost. Each section only makes the swing a little late.",
    "Change the parts around, with capacitors along the top and coils in the rungs, and everything turns over. The slow swings are stopped and the quick ones run. For the same parts the limit is then four times lower.",
  ],
  see: {
    demo: { plot: "lcladder" },
    guess: "At twice the limit, one section with coils along the top lets 1 part in 14 through. How much do two sections let through: 1 part in 28, or much less? Guess, then set the slider to 2 and to 3.",
    saw: "Two sections let 1 part in 194 through, and three 1 in 2,702. Each section divides by the same number again, about 13.9. That is why a few sections are enough.",
  },
  plan: [
    "What lies along the wire? Coils pass the slow, capacitors pass the quick.",
    "Find the limit: ω₀ = 2/√(L C) with coils along. With capacitors along it is 1/(2 √(L C)).",
    "Hertz are ω₀ ÷ 6.283.",
    "Beyond the limit: find how many times weaker one section makes it. For n sections multiply this n times.",
  ],
  say: {
    ask: "Why does one section of a filter not stop everything above the limit, and what do more sections do?",
    points: ["One section only passes on a share, such as a tenth", "The next section gets only this tenth, and passes on a tenth of it", "So the shares multiply", "Near the limit each section takes little, so there it needs many"],
    model: "One section does not cut anything off. It passes on a certain share, say a tenth. The next section gets only that tenth and passes on a tenth of it, so a hundredth is left, and after three a thousandth. The shares multiply, and a few sections are enough. Only close to the limit, where each section takes away very little, it needs many. That is why the edge gets steeper with every section, but never quite sharp.",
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
    const what = r.pick([`A hum lies far above the limit of a filter. Each section makes it ${k} times weaker`, `One section of a filter lets 1 part in ${k} of a disturbing whistle through`, `In a ladder of coils and capacitors the voltage of a quick swing gets ${k} times smaller from one section to the next`]);
    return asked(r, "times weaker", "The second section gets only what the first one lets through.", {
      question: `${what}. How many times weaker is it after ${wordFor(n)} sections?`,
      right: { value: all, why: `Each section divides by ${k} once more: ${Array(n).fill(k).join(" × ")} = ${num(all)}.` },
      wrong: [
        { value: k * n, why: `You added ${k} for each section. But the next section gets only what is left, and divides that by ${k} again.`, mistake: "adds-not-multiplies", work: [`${n} × ${k} = ${k * n}`] },
        { value: k, why: "That is after one section.", mistake: "stopped-early" },
        { value: k ** (n - 1), why: "You left out one section. The first one weakens it too.", mistake: "stopped-early", work: [`${Array(n - 1).fill(k).join(" × ")} = ${num(k ** (n - 1))}`] },
      ],
      solution: [`After one section 1 part in ${k} is left.`, `The next section gets only this, and lets 1 part in ${k} of it through. That is 1 in ${k * k}.`, ...(n > 2 ? [`And so on, ${n} times in all: 1 part in ${num(all)}.`] : [])],
      sense: "A few sections do a great deal. That is what makes such ladders useful.",
      proof: () => { let v = 1; for (let i = 0; i < n; i++) v -= (v * (k - 1)) / k; return 1 / v; },
    });
  }
  const low = r.chance(0.5), limit = r.pick([100, 200, 300, 500, 1000, 2000]), slow = limit / r.pick([4, 5, 10]), fast = limit * r.pick([4, 5, 10]);
  const both = [`${num(slow)} Hz`, `${num(fast)} Hz`] as const;
  return {
    question: `A ladder has ${low ? "coils along the wire and capacitors across" : "capacitors along the wire and coils across"}. Its limit is ${num(limit)} Hz. A swing of ${both[0]} and one of ${both[1]} are sent in together, equally strong. What comes out after many sections?`,
    right: { text: `Only the ${low ? both[0] : both[1]}`, value: low ? "slow" : "fast", why: low ? "A coil hardly resists a slow swing and chokes a quick one. So with coils along the wire the slow one gets through." : "A capacitor stops a slow swing and passes a quick one. So with capacitors along the wire the quick one gets through." },
    wrong: [
      { text: `Only the ${low ? both[1] : both[0]}`, value: low ? "fast" : "slow", why: `That would be the ladder with the parts the other way around. ${low ? "Coils" : "Capacitors"} along the wire choke what is ${low ? "quick" : "slow"}.`, mistake: "coil-cap-swapped" },
      { text: "Both, each a bit weaker", value: "both", why: "Resistors would do that. Here one of the two runs through without loss, and the other loses the same share again in every section.", mistake: "size-not-change" },
      { text: "Neither", value: "none", why: "One of them lies on the good side of the limit. Perfect coils and capacitors take nothing from it.", mistake: "ohms-eat-power" },
    ],
    solution: [`Look at what lies along the wire: ${low ? "coils. They let slow swings by, and their ohms grow with the frequency" : "capacitors. They let quick swings by, and their ohms grow when it gets slower"}.`, `The limit is ${num(limit)} Hz. Here everything ${low ? "below" : "above"} it runs through as a wave.`, `So the swing of ${low ? both[0] : both[1]} comes out. The other one dies away from section to section.`],
    sense: low ? "Such a filter sits in front of the big speaker of a loudspeaker box." : "Such a filter sits in front of the small speaker of a loudspeaker box.",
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
    const line = sqrt(L / F), what = r.pick(["A ladder", ...(line > 3 && line < 25 && f > 100 ? ["A filter in a loudspeaker box"] : line > 250 && line < 1500 && f > 1000 ? ["A filter for a telephone line"] : f < 200 ? ["A filter behind a power supply"] : [])]);
    return asked(r, "Hz", "ω₀ = 2/√(L C), and f is ω₀ divided by 2π.", {
      question: `${what} has coils of ${henry(L)} along the wire and capacitors of ${farad(C)} across it. Up to what frequency f does it let everything through, in Hz?`,
      right: { value: f, why: `√(L C) = ${num(root, 4)}, so ω₀ = 2 ÷ ${under(root, 4)} = ${num(w)}, and f = ${num(w)} ÷ 6.283 = ${num(f)} Hz.` },
      wrong: [
        { value: w, why: "That is ω₀, in radians per second. For hertz, divide by 6.283.", mistake: "omega-f", work: [`2 ÷ ${under(root, 4)} = ${num(w)}`] },
        { value: f / 2, why: "You took 1/√(L C). That is where one coil and one capacitor cancel each other. In a ladder the limit is twice as high.", mistake: "stopped-early", work: [`1 ÷ ${under(root, 4)} = ${num(1 / root)}`, `${num(1 / root)} ÷ 6.283 = ${num(f / 2)} Hz`] },
        { value: f / 4, why: "That is the limit of the ladder with the parts changed around, with capacitors along the wire.", mistake: "coil-cap-swapped", work: [`1 ÷ (2 × ${num(root, 4)}) = ${num(w / 4)}`, `${num(w / 4)} ÷ 6.283 = ${num(f / 4)} Hz`] },
        { value: 2 / (L * F) / (2 * PI), why: "You forgot to take the root of L C.", mistake: "stopped-early", work: [`2 ÷ ${under(L * F)} = ${num(2 / (L * F))}`, `${num(2 / (L * F))} ÷ 6.283 = ${num(2 / (L * F) / (2 * PI))} Hz`] },
      ],
      solution: [`${capital(farad(C))} ${C === 1 ? "is" : "are"} ${num(F)} F. So L C = ${num(L)} × ${num(F)} = ${num(L * F)}.`, `The root of that is ${num(root, 4)}.`, `ω₀ = 2 ÷ ${under(root, 4)} = ${num(w)} radians per second.`, `One cycle has 6.283 radians, so f = ${num(w)} ÷ 6.283 = ${num(f)} Hz.`],
      sense: f > 3000 ? "The parts are small, so the limit lies high. Larger parts would bring it down." : f < 150 ? "For so low a limit you need big parts, a heavy coil and a large capacitor." : `A tone of ${num(f)} Hz still gets through, and all lower ones. Higher ones die away.`,
      proof: () => edge((q) => q * L, (q) => -1 / (q * F), f / 20, f * 5),
    });
  }
  if (kind <= 3) {
    const [s0, a0, b0] = r.pick(TRIPLES.filter(([s, a, b]) => (b + s) / (b - s) > 2.1 && (b + s) / (b - s) < 90 && a > 0)), m = b0 < 20 ? r.pick([1, 2, 5, 10]) : 1, [s, a, b] = [s0 * m, a0 * m, b0 * m], down = (b + s) / (b - s), n = r.pick([1, 1, 2]), right = down ** n;
    return asked(r, "times", `Under the root stands ${num(a)}² − ${num(b)}², which is negative. Find s, then (s − ${b})/(s + ${b}).`, {
      question: `A ladder with coils along the wire has √(L/C) = ${a} Ω. At a certain frequency ω L/2 is ${b} Ω. ${n === 1 ? "How many times weaker does the voltage get in each section?" : "How many times weaker is the voltage after two sections?"}`,
      right: { value: right, why: `s = √(${b}² − ${a}²) = ${s}. Then α = (${s} − ${b})/(${s} + ${b}) = −${num(b - s)}/${num(b + s)}, so each section makes it ${num(down)} times weaker.${n === 2 ? ` Two make it ${num(down)}² = ${num(right)} times weaker.` : ""}` },
      wrong: [
        ...(n === 2 ? [{ value: 2 * down, why: `You counted ${num(down)} for each section and added. But the second section weakens what is left, so the two multiply.`, mistake: "adds-not-multiplies", work: [`2 × ${num(down)} = ${num(2 * down)}`] }, { value: down, why: "That is for one section.", mistake: "stopped-early", work: [`${num(b + s)} ÷ ${under(b - s)} = ${num(down)}`] }] : []),
        { value: (b / a) ** n, why: "You compared the two ohms directly. That tells how far you are above the limit, but not yet how much one section lets through.", mistake: "stopped-early", work: [`${b} ÷ ${a} = ${num(b / a)}`, ...(n === 2 ? [`${num(b / a)} × ${num(b / a)} = ${num((b / a) ** 2)}`] : [])] },
        { value: ((b + hypot(a, b)) / (hypot(a, b) - b)) ** n, why: "You added the two squares under the root. The second one is taken away, because i² is −1.", mistake: "lost-sign", work: [`√(${a}² + ${b}²) = ${num(hypot(a, b), 5)}`, `(${num(hypot(a, b), 5)} + ${b}) ÷ (${num(hypot(a, b), 5)} − ${b}) = ${num((b + hypot(a, b)) / (hypot(a, b) - b), 4)}`, ...(n === 2 ? [`${num((b + hypot(a, b)) / (hypot(a, b) - b), 4)}² = ${num(((b + hypot(a, b)) / (hypot(a, b) - b)) ** 2)}`] : [])] },
        { value: b - s, why: `That is the number above the line. It still has to be compared with ${num(b + s)} below the line.`, mistake: "stopped-early", work: [`${b} − ${s} = ${num(b - s)}`] },
      ].filter((w) => w.value > 1.05),
      solution: [`Under the root stands L/C − ω² L²/4 = ${num(a * a)} − ${num(b * b)} = −${num(s * s)}. It is negative, so we are above the limit, and s = ${s}.`, `α = (s − ω L/2)/(s + ω L/2) = (${s} − ${b})/(${s} + ${b}) = −${num(b - s)}/${num(b + s)}.`, `The size of that is 1/${num(down)}. So each section makes the voltage ${num(down)} times weaker, and turns it over.`, ...(n === 2 ? [`Two sections: ${num(down)} × ${num(down)} = ${num(right)} times.`] : [])],
      sense: `The limit is where ω L/2 = ${a} Ω. Here you are ${num(b / a)} times as high. The farther above, the more each section takes away.`,
      proof: () => { const X1 = 2 * b, X2 = -(a * a) / X1; let z = X1 + X2; for (let i = 0; i < 400; i++) z = X1 + (X2 * z) / (X2 + z); return abs(1 / (1 - X1 / z)) ** n; },
    });
  }
  const [want, slow, fast, wantSlow] = r.pick([
    ["A power supply gives a steady current with a hum of 100 Hz on it. The hum must go", 0, 100, true], ["A recording has a deep rumble of 30 Hz. The voices from 200 Hz up must stay, and the rumble must go", 30, 200, false],
    ["A deep loudspeaker should get only what lies below 300 Hz, and nothing of the high notes from 3000 Hz up", 300, 3000, true], ["A small loudspeaker for high notes must be kept safe from everything below 500 Hz. It should get what lies above 4000 Hz", 500, 4000, false],
    ["A telephone line carries voices up to 3400 Hz and, far above them, data from 25,000 Hz up. The telephone should hear only the voices", 3400, 25000, true], ["On a cable run signals from 5 million Hz up, together with a 50 Hz hum. Only the signals should go on", 50, 5e6, false],
    ["A measuring device gives a value that changes slowly, up to 2 Hz, and radio noise from 1000 Hz up gets into it. The noise must go", 2, 1000, true], ["The motor of a train disturbs the signals in the rails below 400 Hz. The signals lie at 2000 Hz and must get through", 400, 2000, false],
  ] as const);
  const middle = num(round2(sqrt(max(slow, slow ? 0 : fast / 25) * fast))), deep = num(round2(slow ? slow / 5 : fast * 10)), over = num(fast * 10);
  const kindOf = (low: boolean) => (low ? "Coils along the wire and capacitors across" : "Capacitors along the wire and coils across");
  return {
    question: `${want}. Which ladder do you build?`,
    right: { text: `${kindOf(wantSlow)}, with the limit at ${middle} Hz`, value: "right", why: `${wantSlow ? "Coils let the slow part by and choke the quick one." : "Capacitors let the quick part by and stop the slow one."} And the limit lies between the two.` },
    wrong: [
      { text: `${kindOf(!wantSlow)}, with the limit at ${middle} Hz`, value: "turned", why: `The limit is well chosen. But this ladder lets through just what you want to get rid of.`, mistake: "coil-cap-swapped" },
      { text: `${kindOf(wantSlow)}, with the limit at ${wantSlow ? over : slow ? deep : num(fast * 10)} Hz`, value: "beside", why: `The right kind. But the limit lies on the wrong side of the part that has to go, so that part gets through as well.`, mistake: "stopped-early", work: [`${wantSlow ? "Coils" : "Capacitors"} along the wire is right.`, "Where the limit lies was not compared with both parts."] },
      { text: `Resistors along the wire and resistors across`, value: "plain", why: "A ladder of resistors weakens everything alike, the wanted part as much as the other.", mistake: "size-not-change" },
    ],
    solution: [`What must get through is the ${wantSlow ? "slow" : "quick"} part. So ${wantSlow ? "coils" : "capacitors"} belong along the wire.`, `Across the wire belongs the other kind. It gives the ${wantSlow ? "quick" : "slow"} part a short way back.`, `The limit has to lie between the two parts, so that one is below and the other above. ${middle} Hz does that.`, "Then each section cuts down the unwanted part by the same factor again."],
    sense: "Try both ends in your mind: does the wanted part get through, and does the other one stop?",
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
    return asked(r, "Hz", "The rule asks that X₁/X₂ lies between −4 and 0. With the parts changed around, X₁/X₂ is −1/(ω² L C).", {
      question: `A ladder has capacitors of ${farad(C)} along the wire and coils of ${henry(L)} across it. Above which frequency f does it let everything through, in Hz?`,
      right: { value: f, why: `X₁/X₂ = −1/(ω² L C) reaches −4 at ω = 1/(2 √(L C)) = ${num(w)}. Divided by 6.283 that is ${num(f)} Hz.` },
      wrong: [
        { value: 4 * f, why: "You used 2/√(L C). That is for coils along the wire. With the parts changed around, the limit is four times lower.", mistake: "coil-cap-swapped", work: [`2 ÷ ${under(root, 4)} = ${num(2 / root)}`, `${num(2 / root)} ÷ 6.283 = ${num(4 * f)} Hz`] },
        { value: w, why: "That is ω, in radians per second. For hertz, divide by 6.283.", mistake: "omega-f", work: [`1 ÷ (2 × ${num(root, 4)}) = ${num(w)}`] },
        { value: 2 * f, why: "You took 1/√(L C), where one coil and one capacitor cancel. The rule with −4 brings in a factor of 2 below the line.", mistake: "stopped-early", work: [`1 ÷ ${under(root, 4)} = ${num(1 / root)}`, `${num(1 / root)} ÷ 6.283 = ${num(2 * f)} Hz`] },
      ],
      solution: ["Along the wire X₁ = −1/(ω C), and across it X₂ = ω L. So X₁/X₂ = −1/(ω² L C).", "Waves run while this lies between −4 and 0. For quick swings it is close to 0, and it reaches −4 when ω² L C = ¼.", `So ω = 1/(2 √(L C)) = 1 ÷ (2 × ${num(root, 4)}) = ${num(w)} radians per second.`, `f = ${num(w)} ÷ 6.283 = ${num(f)} Hz. Everything above gets through.`],
      sense: "Capacitors along the wire stop a steady current for certain. So what gets through must be the quick part.",
      proof: () => edge((q) => -1 / (q * F), (q) => q * L, f / 8, f * 20),
    });
  }
  if (kind === 1) {
    const [w1, w2] = r.pick([[1000, 2000], [1000, 3000], [2000, 3000], [2000, 5000], [500, 1000], [3000, 5000], [5000, 6000], [10000, 12000], [4000, 5000], [6000, 10000]] as const), L = r.pick([0.001, 0.002, 0.005, 0.01, 0.02]), C1 = 1e6 / (L * w1 * w1), C = 4e6 / (L * (w2 * w2 - w1 * w1)), right = w2 / (2 * PI);
    if (C1 > 2000 || C1 < 0.5) return null;
    return asked(r, "Hz", "The upper limit is where X₁/X₂ reaches −4: ω² = 1/(L C₁) + 4/(L C).", {
      question: `A band filter has coils of ${henry(L)} along the wire, each in a row with a capacitor C₁ of ${num(C1, 4)} millionths of a farad. Across the wire lie capacitors C of ${num(C, 4)} millionths. ${"Where does the band end at the top, in Hz?"}`,
      right: { value: right, why: `ω² = 1/(L C₁) + 4/(L C) = ${num(w1 * w1 / 1e6)} + ${num((w2 * w2 - w1 * w1) / 1e6)} = ${num(w2 * w2 / 1e6)} million. The root is ${num(w2)}, and divided by 6.283 that is ${num(right)} Hz.`},
      wrong: [
        { value: (w1) / (2 * PI), why: "That is where the band begins. At the top the ratio is −4, and there the second term comes in.", mistake: "stopped-early", work: [`ω = ${num(w1)}`, `${num(w1)} ÷ 6.283 = ${num((w1) / (2 * PI))} Hz`] },
        { value: w2, why: "That is ω, in radians per second. For hertz, divide by 6.283.", mistake: "omega-f" },
        { value: sqrt(w2 * w2 - w1 * w1) / (2 * PI), why: "You left out the capacitor in the row with the coil. That is the limit of the plain ladder. The capacitor works against the coil and pushes the limit up.", mistake: "stopped-early", work: [`√(4/(L C)) = ${num(sqrt(w2 * w2 - w1 * w1))}`, `${num(sqrt(w2 * w2 - w1 * w1))} ÷ 6.283 = ${num(sqrt(w2 * w2 - w1 * w1) / (2 * PI))} Hz`] },
      ],
      solution: ["Along the wire coil and capacitor work against each other: X₁ = ω L − 1/(ω C₁).", "Waves run while X₁/X₂ = C/C₁ − ω² L C lies between −4 and 0.", `It is 0 at ω² = 1/(L C₁), which is ${num(w1 * w1 / 1e6)} million. There ω = ${num(w1)}, and the band begins.`, `It is −4 at ω² = 1/(L C₁) + 4/(L C), which is ${num(w1 * w1 / 1e6)} + ${num((w2 * w2 - w1 * w1) / 1e6)} = ${num(w2 * w2 / 1e6)} million. There ω = ${num(w2)}, and it ends.`, `In hertz the band goes from ${num(w1 / (2 * PI))} to ${num(w2 / (2 * PI))}.`],
      sense: "Below the band the top acts as a capacitor and above it as a coil that is too strong. Only in between do top and rungs fit together.",
      proof: () => { const X1 = (q: number) => q * L - 1 / (q * C1 * 1e-6), X2 = (q: number) => -1 / (q * C * 1e-6), mid = sqrt(w1 * w2) / (2 * PI); return edge(X1, X2, mid, (3 * w2) / (2 * PI)); },
    });
  }
  if (kind === 2) {
    const down = r.pick([3, 4, 5, 6, 8, 9, 10, 14, 25]), goal = r.pick([100, 500, 1000, 2000, 5000, 10000]), n = Math.ceil(Math.log(goal) / Math.log(down) - 1e-9);
    if (n < 2 || n > 7) return null;
    const what = r.pick([`A supply hums. Each section of a filter makes the hum ${down} times weaker`, `A radio station disturbs a cable. One section of a filter makes it ${down} times weaker`, `A ladder makes a certain swing ${down} times weaker in every section`]);
    return asked(r, "sections", "Multiply again and again until you are past the goal.", {
      question: `${what}. It must become at least ${num(goal)} times weaker. How many sections do you need?`,
      right: { value: n, why: `${n > 2 ? `With ${n - 1} sections it is ${Array(n - 1).fill(down).join(" × ")} = ${num(down ** (n - 1))}` : `With one section it is only ${down}`}, and that is too little. With ${n} sections it is ${num(down ** n)}, and that is enough.` },
      wrong: [
        { value: Math.ceil(goal / down), why: `You divided ${num(goal)} by ${down}, as if every section took the same amount. But each one makes what is left ${down} times weaker again.`, mistake: "adds-not-multiplies", work: [`${num(goal)} ÷ ${down} = ${num(goal / down)}${Number.isInteger(goal / down) ? "" : `, so ${num(Math.ceil(goal / down))}`}`] },
        { value: n - 1, why: `With ${n - 1} you get only ${num(down ** (n - 1))} times. That is not yet ${num(goal)}.`, mistake: "stopped-early" },
        { value: Math.ceil(sqrt(goal)), why: "You took the root. That would be right for two sections that each make it so much weaker.", mistake: "adds-not-multiplies", work: [`√${num(goal)} = ${num(sqrt(goal))}${Number.isInteger(sqrt(goal)) ? "" : `, so ${num(Math.ceil(sqrt(goal)))}`}`] },
      ].filter((w) => w.value > 0),
      solution: [`After one section it is ${down} times weaker, after two ${down * down} times.`, `Go on multiplying by ${down}: ${Array.from({ length: n }, (_, i) => num(down ** (i + 1))).join(", ")}.`, `The goal of ${num(goal)} is passed with section number ${n}.`],
      sense: "Ten times as strict a goal needs only a few sections more. That is the good side of multiplying.",
      proof: () => { let v = 1, count = 0; while (v * goal > 1 + 1e-9) { v /= down; count++; } return count; },
    });
  }
  const [S0, h0] = r.pick([[4, 3], [3, 4], [12, 5], [15, 8], [5, 12], [24, 7], [1, 1]] as const), m = r.pick([1, 2, 5, 10]), f = r.pick([50, 100, 200, 500, 1000, 2000]), turn = (2 * atan2(h0, S0) * 180) / PI, T = 1000 / f, n = r.pick([1, 5, 10]), late = (turn / 360) * T * n, line2 = (S0 * S0 + h0 * h0) * m * m, half = h0 * m, S = S0 * m;
  const slant = num(turn / 2, 4);
  return asked(r, "thousandths of a second", "Each section turns the arrow back by the angle between S − i ω L/2 and S + i ω L/2.", {
    question: `Below its limit a ladder has S = √(L/C − ω² L²/4) = ${S} Ω and ω L/2 = ${half} Ω, at ${num(f)} Hz. An arrow ${S} across and ${half} up has a slant of ${slant}°. How much later does the swing arrive ${n === 1 ? "after one section" : `after ${n} sections`}?`,
    right: { value: late, why: `Each section turns the arrow back by 2 × ${slant}° = ${num(turn, 4)}°. One cycle takes ${num(T)} thousandths of a second, so ${n === 1 ? "that is" : `${n} sections make`} ${num(turn, 4)} ÷ 360 × ${num(T)}${n === 1 ? "" : ` × ${n}`} = ${num(late)}.` },
    wrong: [
      { value: late / 2, why: "You counted the slant once. But the arrow above the line points down by it, and the one below the line up. Dividing takes both.", mistake: "stopped-early", work: [`${slant} ÷ 360 × ${num(T)}${n === 1 ? "" : ` × ${n}`} = ${num(late / 2)}`] },
      { value: T * n, why: "That is a whole cycle for each section. The arrow turns back by less than that.", mistake: "stopped-early", work: [`1000 ÷ ${under(f)} = ${num(T)}`, ...(n > 1 ? [`${n} × ${num(T)} = ${num(T * n)}`] : [])] },
      ...(n > 1 ? [{ value: late / n, why: "That is one section. Each of them adds the same delay.", mistake: "stopped-early", work: [`${num(turn, 4)} ÷ 360 × ${num(T)} = ${num(late / n)}`] }] : []),
    ],
    solution: [`α = (${S} − ${half}i)/(${S} + ${half}i). Both arrows are ${num(sqrt(line2))} long, so α has the length 1, and nothing gets weaker.`, `The upper arrow points ${slant}° down and the lower one ${slant}° up. To divide, subtract the angles: −${num(turn, 4)}°.`, `So the swing falls behind by ${num(turn, 4)} parts in 360 of a cycle in each section. One cycle takes ${num(T)} thousandths of a second.`, `${num(turn, 4)} ÷ 360 × ${num(T)}${n === 1 ? "" : ` × ${n}`} = ${num(late)} thousandths of a second.`],
    sense: "It is a wave that walks along the ladder. So ladders like this were used to hold a signal back for a moment.",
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
      solution: ["Ask each part about the two extremes: a current that never changes, and one that changes very fast.", "The coil is one long wire, so a steady current walks through. To turn the current around quickly takes a lot of voltage. It blocks the fast one.", "The capacitor has a gap. A steady current fills the plates and then stops. A fast one only moves charge back and forth, and the plates never fill.", "The resistor does not ask how fast anything changes. It treats both alike.", "So it is the capacitor."],
      sense: "In numbers: 1/(ω C) is endless at ω = 0 and goes to zero when ω grows.",
    },
    // At 100 Hz a coil has an impedance of 20 Ω, in a row with a 30 Ω resistor. How many ohms at 200 Hz?
    "110jr88": {
      idea: "out-of-step", level: 2,
      typed: [
        { value: 70, why: "At 200 Hz the coil has 40 Ω, that is right. But you added 40 and 30 as plain numbers. The two voltages never reach their tops together.", mistake: "added-ohms", work: ["20 × 2 = 40 Ω", "30 + 40 = 70 Ω"] },
        { value: hypot(20, 30), why: "You kept the 20 Ω. They belong to 100 Hz. At 200 Hz the current changes twice as fast, so the coil needs twice as many volts.", mistake: "fixed-ohms", work: ["√(30² + 20²) = 36.1 Ω"] },
        { value: 40, why: "That is the coil alone at 200 Hz. The resistor stands in the row as well.", mistake: "stopped-early", work: ["20 × 2 = 40 Ω"] },
        { value: hypot(10, 30), why: "You let the ohms of the coil go down with the frequency. That is what a capacitor does.", mistake: "coil-cap-swapped", work: ["20 ÷ 2 = 10 Ω", "√(30² + 10²) = 31.6 Ω"] },
      ],
      solution: ["The ohms of a coil are ω L. At twice the frequency they are twice as many: 2 × 20 = 40 Ω.", "The resistor does not care about the frequency. It keeps its 30 Ω.", "The same current goes through both. The voltage of the resistor is in step with it, the one of the coil a quarter cycle ahead. So they stand at a right angle.", "30 across and 40 up: √(900 + 1600) = √2500 = 50 Ω."],
      sense: "It is more than 40 and less than 70, as it must be. Beware: 30 + 20 is 50 as well, but only by accident. At 100 Hz the pair has 36 Ω.",
    },
    // Two windows again: 18 V and 4 Ω, 3 Ω in the middle, 6 Ω on the right.
    ad233l: {
      idea: "two-rules", level: 2,
      typed: [
        { value: 3, why: "3 A is what the battery gives. Behind the 4 Ω this current has two ways, and one ampere goes around the outside.", mistake: "wrong-paths", work: ["18 ÷ (4 + 2) = 3 A"] },
        { value: 1, why: "That is J, the current through the 6 Ω in the right window. The bar in the middle carries I − J.", mistake: "stopped-early", work: ["J = I/3 = 1 A"] },
        { value: 18 / 7, why: "You left out the right window. It draws current too, and that changes the voltage across the middle bar.", mistake: "wrong-paths", work: ["18 ÷ (4 + 3) = 2.57 A"] },
        { value: 6, why: "You put all 18 volts on the middle bar. The 4 Ω in front take their share first.", mistake: "wrong-volts", work: ["18 ÷ 3 = 6 A"] },
        { value: 4, why: "You added the two currents in the bar. They run opposite ways there, so it is the one less the other.", mistake: "lost-sign", work: ["3 + 1 = 4 A"] },
      ],
      solution: ["Let I run around the left window and J around the right one. The bar in the middle carries I − J.", "Right window: 0 = 6 J − 3 (I − J). So 9 J = 3 I, and J = I/3.", "Left window: 18 = 4 I + 3 (I − J). With J = I/3 the bracket is 2I/3, and 3 times that is 2 I.", "So 18 = 6 I, and I = 3 A. Then J = 1 A.", "Through the middle bar go 3 − 1 = 2 A."],
      sense: "Check the voltages: 2 A × 3 Ω = 6 V and 1 A × 6 Ω = 6 V, the same for both, and 3 A × 4 Ω = 12 V. 12 + 6 = 18.",
    },
    // A bridge has 100 Ω above 250 Ω on the left. On the right there is 60 Ω above an unknown resistor.
    "1w1zssh": {
      idea: "two-rules", level: 1,
      typed: [
        { value: 210, why: "You kept the difference the same: the right one 40 less than the left one, above and below. But the voltage is shared by the ratio.", mistake: "adds-not-multiplies", work: ["250 − 100 = 150", "60 + 150 = 210 Ω"] },
        { value: 24, why: "The ratio went in upside down. On the left the lower one is the larger, so on the right it must be so too.", mistake: "upside-down", work: ["60 × 100 ÷ 250 = 24 Ω"] },
        { value: 250, why: "You gave the right side the same lower resistor as the left. But the one above it is 60 and not 100.", mistake: "adds-not-multiplies" },
        { value: 2.5, why: "That is the ratio of lower to upper on the left. Now use it on the right.", mistake: "stopped-early", work: ["250 ÷ 100 = 2.5"] },
      ],
      solution: ["The meter shows nothing. So both corners are at the same voltage, and no current goes across.", "Then on each side the same share of the voltage is used up above the corner. The ratio of lower to upper must be the same.", "Left: 250 ÷ 100 = 2.5.", "Right: x = 2.5 × 60 = 150 Ω."],
      sense: "Check with 7 volts: on the left 2 V are used up above and 5 V below. On the right 60 and 150 Ω share 7 V as 2 and 5 as well.",
    },
    // An aging car battery shows 12.6 V. When the starter motor draws 150 A, the voltage sags to 9.6 V.
    "1eymwgj": {
      idea: "one-generator", level: 1,
      typed: [
        { value: 0.064, why: "You used the 9.6 V that are left outside. They tell you about the starter. The inside shows in the 3 V that are missing.", mistake: "wrong-volts", work: ["9.6 ÷ 150 = 0.064 Ω"] },
        { value: 0.084, why: "That is everything together, the inside of the battery and the starter.", mistake: "wrong-volts", work: ["12.6 ÷ 150 = 0.084 Ω"] },
        { value: 50, why: "The fraction is turned over. Ohms are volts for each ampere. With 50 Ω inside, this battery could give a quarter of an ampere at most, and no starter would turn.", mistake: "upside-down", work: ["150 ÷ 3 = 50"] },
        { value: 3, why: "3 V are lost inside. Divide them by the current that causes the loss.", mistake: "stopped-early", work: ["12.6 − 9.6 = 3"] },
      ],
      solution: ["Picture an ideal generator of 12.6 V with a small resistor in the same row, both inside the battery.", "With hardly any current nothing is lost, and you see all 12.6 V.", "At 150 A the inner resistor uses up 12.6 − 9.6 = 3 V.", "So it has 3 ÷ 150 = 0.02 Ω."],
      sense: "It seems next to nothing. But the starter itself has only 9.6 ÷ 150 = 0.064 Ω, so the inside takes about a quarter of the voltage.",
    },
    // For those who went deeper: a box has three wires, with 30 Ω between each two of them.
    "1rf10mq": {
      idea: "three-wires", level: 2,
      typed: [
        { value: 20, why: "20 Ω is what you measure between two wires. In the T that is two arms in a row, so halve it.", mistake: "stopped-early", work: ["30 × 60 ÷ 90 = 20 Ω"] },
        { value: 15, why: "You shared the 30 Ω between two arms. But between two wires you do not measure 30, because the current also takes the long way over the third corner.", mistake: "wrong-paths", work: ["30 ÷ 2 = 15 Ω"] },
        { value: 30, why: "Then the T would show 60 Ω between two wires. The triangle shows less than 30.", mistake: "wrong-paths" },
        { value: 45, why: "You put the whole triangle in one row and shared it between two arms. But the current does not go around the triangle. It takes two ways at once.", mistake: "wrong-paths", work: ["(30 + 60) ÷ 2 = 45 Ω"] },
      ],
      solution: ["The T must show the same as the triangle between any two wires.", "Triangle, from wire 1 to wire 2: directly 30 Ω, or over the third corner 30 + 30 = 60 Ω.", "Both ways side by side: 30 × 60 ÷ 90 = 20 Ω.", "T, from wire 1 to wire 2: in through one arm and out through the other. The third wire hangs free, so its arm carries nothing.", "Two equal arms make 20 Ω, so each has 10 Ω."],
      sense: "For three equal sides each arm is always a third of a side.",
    },
    // Does an ideal coil or capacitor use up energy?
    "11h3tv7": {
      idea: "follow-the-energy", level: 1, options: [null, { mistake: "ohms-eat-power" }, { mistake: "ohms-eat-power" }],
      solution: ["In an ideal coil or capacitor voltage and current are a quarter cycle out of step.", "While the current of a coil grows, energy goes in, ½ L I². While it dies, the same energy comes out again. A capacitor does the same with ½ C V².", "So over a full cycle the average is ½ V₀ I₀ cos 90° = 0."],
      sense: "Only resistance turns electric energy into heat. Every real coil has a little of it in its wire, and that is why it gets warm.",
    },
    // An endless ladder is made of resistors: 2 Ω in each piece along the top, 4 Ω in each rung.
    "152p2st": {
      idea: "endless-ladder", level: 2,
      typed: [
        { value: 6, why: "You stopped after the first section. At the first rung a part of the current goes on into the rest of the ladder.", mistake: "cut-short", work: ["2 + 4 = 6 Ω"] },
        { value: 3, why: "That is the root alone. The Z₁/2 = 1 Ω in front of it is missing.", mistake: "stopped-early", work: ["√(1 + 8) = 3 Ω"] },
        { value: 5, why: "In front of the root stands half of Z₁, not all of it.", mistake: "stopped-early", work: ["2 + √9 = 5 Ω"] },
        { value: 9, why: "That is what stands under the root.", mistake: "stopped-early", work: ["1 + 2 × 4 = 9"] },
      ],
      solution: ["Put one more section in front of the endless ladder. It is still the same endless ladder, so its number Z must not change.", "In front stand 2 Ω, and behind them the rung of 4 Ω beside the old ladder Z: Z = 2 + 4 Z/(4 + Z).", "Multiply by 4 + Z: 4 Z + Z² = 8 + 2 Z + 4 Z. That leaves Z² − 2 Z − 8 = 0.", "Z = 1 + √(1 + 8) = 1 + 3 = 4 Ω. The other answer, 1 − 3, is negative and makes no sense here."],
      sense: "Check: 4 Ω beside a rung of 4 Ω makes 2 Ω, and 2 more in a row make 4 again.",
    },
    // The endless ladder of perfect coils and capacitors takes in energy all the time. Where does this energy go?
    "1v0zjjr": {
      idea: "endless-ladder", level: 3, options: [{ mistake: "ohms-eat-power" }, null, { mistake: "cut-short" }],
      solution: ["Could it turn into heat? Only resistance makes heat, and these parts have none.", "Could it come back? For that it would have to meet an end where it turns around. An endless ladder has none.", "So each section hands its energy on to the next. The front of the wave runs farther and farther, and the energy lies in the sections it has already passed.", "To the source this looks just like a resistance: energy goes in and does not return."],
      sense: "A ladder with an end does give it all back, only a little later. The longer the ladder, the later the echo.",
    },
    // Another ladder has √(L/C) = 3 Ω. At some frequency ω L/2 is 5 Ω.
    "1c2sx3f": {
      idea: "sieve", level: 2,
      typed: [
        { value: 5 / 3, why: "You compared 5 and 3 directly. That says how far you are above the limit, but not yet how much one section lets through.", mistake: "stopped-early", work: ["5 ÷ 3 = 1.67"] },
        { value: 4, why: "That is s, the size of the root. Now put it into α = (s − 5)/(s + 5).", mistake: "stopped-early", work: ["√(25 − 9) = 4"] },
        { value: 81, why: "That is after two sections. The question asks for one.", mistake: "stopped-early", work: ["9 × 9 = 81"] },
        { value: 1 / 9, why: "That is the share that gets through. “How many times weaker” is the other way around.", mistake: "upside-down", work: ["(5 − 4) ÷ (5 + 4) = 1/9"] },
        { value: (5 + hypot(3, 5)) / (hypot(3, 5) - 5), why: "You added the squares. Under the root the second one is taken away, because i² is −1.", mistake: "lost-sign", work: ["√(9 + 25) = 5.83", "(5.83 + 5) ÷ (5.83 − 5) = 13"] },
      ],
      solution: ["Under the root stands L/C − ω² L²/4 = 9 − 25 = −16. It is negative, so we are above the limit, and s = 4.", "α = (s − ω L/2)/(s + ω L/2) = (4 − 5)/(4 + 5) = −1/9.", "The minus sign says that neighbors swing opposite ways. The size says that a ninth gets through.", "So each section makes the voltage 9 times weaker."],
      sense: "At the limit itself, where ω L/2 is 3 Ω, the factor would be 1. The farther above it, the more each section takes away.",
    },
    // A ladder has coils of 0.05 henry and capacitors of 20 millionths of a farad.
    pctcsu: {
      idea: "sieve", level: 2,
      typed: [
        { value: 2000, why: "That is ω₀, in radians per second. For hertz divide by 6.283.", mistake: "omega-f", work: ["2 ÷ 0.001 = 2000"] },
        { value: 1000 / (2 * PI), why: "You used 1/√(L C), where one coil and one capacitor cancel. The limit of the ladder is twice as high.", mistake: "stopped-early", work: ["1 ÷ 0.001 = 1000", "1000 ÷ 6.283 = 159 Hz"] },
        { value: 500 / (2 * PI), why: "That is the limit with the parts changed around, with capacitors along the wire.", mistake: "coil-cap-swapped", work: ["1 ÷ (2 × 0.001) = 500", "500 ÷ 6.283 = 79.6 Hz"] },
        { value: 4000 * PI, why: "You multiplied by 6.283. There are fewer whole cycles than radians, so the number must get smaller.", mistake: "omega-f", work: ["2000 × 6.283 = 12,566"] },
      ],
      solution: ["20 millionths of a farad are 0.00002 F. So L C = 0.05 × 0.00002 = 0.000001.", "Its root is 0.001.", "ω₀ = 2/√(L C) = 2 ÷ 0.001 = 2000 radians per second.", "One cycle has 6.283 radians, so f = 2000 ÷ 6.283 = 318 Hz."],
      sense: "That is a tone near the middle of a piano. Below it everything passes, and above it each section cuts.",
    },
    // You want to keep a 100 Hz hum out of a steady supply. Which ladder do you build?
    iqg1b7: {
      idea: "sieve", level: 2, options: [{ mistake: "coil-cap-swapped" }, { mistake: "stopped-early", work: ["Coils along the wire, that is right.", "Where the limit lies was not compared with the hum."] }, null],
      solution: ["What must get through is the steady current, the slowest thing there is. So coils belong along the wire, and capacitors across it.", "Such a ladder passes everything below its limit. The hum has 100 Hz, so the limit must lie below that, and better far below.", "Then the steady current passes, and each section cuts the hum down by the same factor again."],
      sense: "With the limit at 1000 Hz the hum would count as slow and walk through together with the steady current.",
    },
    // An amplifier with a transistor gives out more signal power than you put in. Where does it come from?
    "12b2qm1": {
      idea: "follow-the-energy", level: 2, options: [{ mistake: "forgot-supply" }, null, { mistake: "forgot-supply" }],
      solution: ["Write an account of all the wires. In come the weak signal and the current from the battery. Out go the strong signal and some heat.", "Energy is never made. So the strong signal and the heat together are just what the battery and the weak signal bring.", "The weak signal brings next to nothing. It only decides how much of the battery's current flows at each moment."],
      sense: "Take the battery away, and the amplifier is silent, however long the signal keeps coming.",
    },
  },
};
