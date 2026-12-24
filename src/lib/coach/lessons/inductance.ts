import { area, fromCases, slope, solve } from "../tools";
import type { Random } from "../random";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { capital, G_EARTH as g, LIGHT, many, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "steady-or-changing", habit: "change", name: "Mixed up a current and its change",
    thinking: "Two kinds of effects stand side by side in this lesson. Forces and energies go with the current or the flux itself. Voltages in coils go with how fast these change. You used one where the other belongs.",
    why: [
      "Think of a car. Its energy goes with its speed, and a steady 100 km/h has plenty of it. The push of the seat in your back goes with the change of speed, and at a steady 100 km/h you feel nothing. L × I and L × (rate of change of I) are as different as these two.",
      "A steady current in a coil makes a steady field. This field attracts iron, turns a compass and pulls on other currents, all day long. But it makes no voltage in any coil, because nothing about it changes.",
    ],
    fix: "Ask what the question is about. For a voltage in a coil you need amperes per second. For a force, a field or an energy you need amperes.",
    always: "Voltage in a coil: amperes per second. Force and energy: amperes.",
  },
  {
    id: "coil-is-resistor", habit: "names", name: "Took a coil for a resistor",
    thinking: "People say that a coil resists. So it sounds as if it held the current back all the time, as a thin wire does, and as if you had to keep pushing to keep the current going.",
    why: [
      "A muddy road and a heavy cart both make hard work, but in different ways. Mud holds you back the whole time, at any steady speed. A heavy cart holds you back only while you speed it up. On good wheels it then rolls by itself. Resistance is the mud, and inductance is the mass.",
      "The magnet of a hospital scanner proves it. Its huge coil has a large inductance and no resistance, and hundreds of amperes run around in it for years without any supply.",
    ],
    fix: "Treat the two apart: I R for the resistance of the wire, always, and L × (rate of change of I) for the coil, only while the current changes.",
    always: "A coil resists changes. Only its wire resists the current.",
  },
  {
    id: "flux-rule-everywhere", habit: "limits", name: "Used the flux rule where it fails",
    thinking: "The flux rule is short and it has worked every time so far. So when the flux through a circuit does not change, it is natural to say that there is no voltage, and when it jumps, that there must be a big one.",
    why: [
      "The rule was made for a loop that consists of the same pieces of metal all along. In a spinning disc new copper keeps coming under the contacts. Each bit of it is carried through the field and its charges are pushed, whatever the flux does.",
      "And a switch can jump from a small loop to a big one without moving any wire through the field. The flux of the circuit is suddenly larger, but no charge has been pushed by anything.",
    ],
    fix: "Ask: is the loop made of the same material before and after? If not, leave the rule and look for charges that are carried through the field, or for a field that changes.",
    always: "Same metal all along? If not, ask what really pushes the charges.",
  },
  {
    id: "end-for-average", habit: "part", name: "Took the end value for the average",
    thinking: "You used the largest value, because that is the one you were given. But here something grows evenly from zero up to it, and what counts is the average on the way.",
    why: [
      "Pay for a staircase by the height of each step above the floor. The first steps cost nearly nothing, and only the last one costs the full price. If you paid the full price for every step, you would pay about twice too much.",
      "The disc is like that: the copper near the axle hardly moves, and only the rim has the full speed. Starting a current is like that too. The first ampere is nearly free, and the last one is the most expensive.",
    ],
    fix: "Ask how it is at the beginning or in the middle, not only at the end. If it grows evenly from zero, take half of the end value.",
    always: "From zero to full, evenly? Then the average is half.",
  },
  {
    id: "two-fields", habit: "names", name: "Mixed up the field inside and at the edge",
    thinking: "Two magnetic fields play a part here, the one at the place of the charge and the average of the field inside its circle. They have different jobs, and you gave one of them the job of the other.",
    why: [
      "Look at who does what in the betatron. The field at the ring bends the path. The change of all the field inside the ring makes the electric field that speeds the electrons up. Without the first they would fly off, and without the second they would never get faster.",
      "So even where there is no magnetic field at all, a charge can be driven around, if only the field somewhere inside its circle changes. For the voltage around a circle ask what goes through it, not what is there at the edge.",
    ],
    fix: "Write down both fields with their names. Bending: the field at the orbit. Driving: the change of the average field inside.",
    always: "The field at the ring bends. The changing field inside drives.",
  },
  {
    id: "field-overlooked", habit: "picture", name: "Left the field out of the account",
    thinking: "What is stored or what moves should be something you can point at: charges, a wheel, a battery. A field cannot be seen, so it drops out of the account easily.",
    why: [
      "Take a coil that carries a current, and count the charges in it. There are as many as before, and they creep along more slowly than a snail. Yet when you break the circuit, there is a bright spark. The energy for it was in the field.",
      "Fields hold energy, push and turning as well. Light is nothing but a field, and the Sun warms you with it. So when something seems to appear from nothing or to vanish, look into the fields before you doubt a conservation law.",
    ],
    fix: "Make the account with one more line in it: what does the field hold before, and what after?",
    always: "Count the field too: it holds energy, momentum and turning.",
  },
  {
    id: "who-starts", habit: "viewpoint", name: "Thought it matters which coil starts",
    thinking: "One coil is large and the other one tiny, so it seems that the large one must do much to the small one, and the small one hardly anything to the large one, or the other way around.",
    why: [
      "Two things are different, and they balance. The tiny loop makes a weak field, but the large coil has many turns to catch it. The large coil makes a strong field, but the tiny loop catches only a little of it.",
      "Here is a way to be sure. Bring up both currents, one after the other, once in this order and once in the other. You end with the same currents and the same field, so with the same energy. That works out only if M is the same in both directions.",
    ],
    fix: "Use one M for both directions. Work it out in the direction that is easy.",
    always: "One pair of coils, one M, in both directions.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "You found something that really plays a part, and you answered with it alone. It is easy to stop there, because what you found is true.",
    why: [
      "Look at a coil with resistance on a battery. While the current grows, one part of the voltage goes into the coil and another part into the resistance of the wire. Whoever counts only one of them gets the battery wrong.",
      "The units often tell. If a length, an area or a number of turns is given and does not turn up in your calculation, something is still missing.",
    ],
    fix: "Before you calculate, list everything that has a say. Afterwards point at each item once more.",
    always: "Tick off every number in the question. What did you not use, and why?",
  },
  {
    id: "both-grow", habit: "scaling", name: "Let volts and amperes both grow",
    thinking: "More turns gave more volts, so it seems natural that they give more of everything, and that the current goes up along with the voltage.",
    why: [
      "Then a transformer would be a machine for free energy. With ten times the volts and ten times the amperes, a hundred times the power would come out. You could heat your house from a flashlight battery and a coil.",
      "Think of a long lever. The long end moves far and with little force, and the short end moves a little and with great force. The transformer is a lever for electricity. What it gains in volts it loses in amperes.",
    ],
    fix: "Find the voltage from the turns. Then use that the power is the same on both sides: V₁ I₁ = V₂ I₂.",
    always: "Volts up, amperes down. The product stays.",
  },
  {
    id: "size-of-voltage", habit: "cause", name: "Blamed the size of the voltage",
    thinking: "When a lamp is dim the voltage is often too low, and when something sparks it is too high. So the size of the voltage is the first thing that comes to mind.",
    why: [
      "Try it in your head with other sizes. A thousand volts of battery on a transformer give nothing at the other side, and a single volt that goes back and forth gives something at once. So the size is not what decides.",
      "The same with the spark. A lamp and a big motor hang on the same outlet with the same voltage. Only the motor makes a real spark when you pull the plug. The outlet cannot be the reason, for it is the same for both.",
    ],
    fix: "Ask what is different in the two cases, not what is large. With coils it is nearly always the change of the current.",
    always: "Change the size in your head. Does the effect stay? Then it is not the reason.",
  },
  {
    id: "needs-a-wire", habit: "everyday", name: "Thought that a wire must join them",
    thinking: "Lamps, phones and stoves all hang on wires, and if the wire is broken nothing works. So where no wire joins two things, it seems that nothing electrical can get across.",
    why: [
      "A phone lies on a charging plate, and it gets charged. No bare metal touches, and between them there is glass and plastic. An electric toothbrush stands in its holder, closed all around, and gets charged too.",
      "What goes across is a changing magnetic field. In the coil on the other side it pushes the charges that are there already. None of them has to come over.",
    ],
    fix: "Ask what crosses from one coil to the other. It is the field, and it must change.",
    always: "Between two coils the field crosses, not the charge.",
  },
  {
    id: "forgot-the-supply", habit: "part", name: "Forgot what the supplies pay",
    thinking: "Things move by themselves to where their energy is lowest. A ball rolls downhill. So if the energy of the field grows when two coils come together, it seems that they must be pushed apart.",
    why: [
      "The rule about downhill holds when nobody else pays. Here the two supplies keep the currents steady, and for that they have to work against the voltages that appear while the coils move. They pay twice as much as the field takes in. The other half pushes the coils together.",
      "Two parallel wires show it. Their currents run the same way and they attract each other, although the energy of their field grows as they come closer.",
    ],
    fix: "With steady currents use the finished rule: force = I₁ I₂ × (slope of M). It points to where M grows.",
    always: "Currents held steady? Then the supplies pay too, and M wants to grow.",
  },
  {
    id: "wrong-power", habit: "scaling", name: "Lost a square on the way",
    thinking: "Some things here go evenly, and some come in twice, such as the turns in L, the current in ½ L I² and the field in its energy. You treated one of those as if it came in only once, or the other way around.",
    why: [
      "Take the turns of a coil. Twice as many turns make twice the field. And there are twice as many turns that feel it. Two reasons, so four times the inductance.",
      "Or the energy of a current. Twice the current means that the supply works against twice the voltage, and also that twice the charge goes through. Again two reasons, and four times the energy.",
    ],
    fix: "Before you scale, ask in how many ways the change comes in. Each way gives the factor once more.",
    always: "Count the reasons: one reason, evenly. Two reasons, squared.",
  },
  {
    id: "units-slipped", habit: "units", name: "Lost a unit on the way",
    thinking: "Square centimeters, millihenries, thousandths of a second, turns instead of radians: this lesson is full of them. Your digits are right, and one of these small words got lost.",
    why: [
      "A square centimeter is a hundredth of a meter times a hundredth of a meter. That makes a ten-thousandth of a square meter, not a hundredth. A stamp and a tabletop are that far apart.",
      "A turn is 6.28 radians. A coil that turns 50 times a second sweeps through 314 radians in this second. The formulas with ω want these 314, not the 50.",
    ],
    fix: "Turn everything into meters, seconds, amperes, henries and radians before the first calculation, and into the unit that is asked for at the end.",
    always: "Meters, seconds, henries, radians first. Then calculate.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers, and then multiplied where you should divide, took a ratio the wrong way up, or added where one thing has to be taken from the other. That happens easily with formulas of four letters.",
    why: [
      "Make one number huge and see what should happen. If you stop a current in a tenth of the time, the voltage must be larger, not smaller. If your way makes it smaller, it is turned over.",
      "With a transformer look at which side has more turns. That side has the higher voltage. If your answer says otherwise, the ratio stands on its head.",
    ],
    fix: "Before you trust a formula, say it in words: more of this gives more, or less, of that?",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true and you need it. But it is a number from the middle of the way, and it feels like the answer because it took some work to get there.",
    why: [
      "The bar on the rails takes three steps: volts, amperes, newtons. All three numbers can look alike, and only the unit tells them apart. A force is never in volts.",
      "In the same way a number of watts is not yet a current, and a flux is not yet a voltage. Each of them needs one more step.",
    ],
    fix: "Say what your number is, with its unit. Then compare it with the last sentence of the question.",
    always: "Name your number and its unit, then read the question once more.",
  },
];

/** 1/(ε₀ c²), as the lesson writes it: 1.257 millionths. */
const MU = 1.257e-6, MU_TEXT = "1.257 × 10⁻⁶";
/** Does a real mistake happen to give the right number, as with a resistance of 1 ohm? Then nobody could tell the two apart, and a wrong way would be praised. */
const byChance = (made: Made): boolean => made.wrong.some((w) => Math.abs((w.value as number) - (made.right.value as number)) <= 0.031 * Math.abs(made.right.value as number));
/** The same problem, sometimes with choices instead of a box to type in. The right one may stand anywhere among them. */
const either = (r: Random, made: Made | null, share = 0.35): Made | null => {
  if (made?.typed && byChance(made)) return null;
  if (!made?.typed || !r.chance(share) || [made.right, ...made.wrong].some((c) => /^10[⁻⁰¹²³⁴-⁹]/.test(num(c.value as number)))) return made;
  const { typed, ...rest } = made, text = (v: Made["right"]["value"]) => `${Number.isInteger(v) || Math.abs(v as number) < 1e-3 ? plain(v as number) : num(round(v as number, 4))} ${typed.unit}`.trim();
  const at = made.right.value as number, low = r.shuffle(made.wrong.filter((w) => (w.value as number) < at)), high = r.shuffle(made.wrong.filter((w) => (w.value as number) > at));
  const take = Math.min(3, low.length + high.length), below = r.int(Math.max(0, take - high.length), Math.min(low.length, take));
  return { ...rest, right: { ...made.right, text: text(at) }, wrong: [...low.slice(0, below), ...high.slice(0, take - below)].map((w) => ({ ...w, text: text(w.value) })) };
};
/** Situations and calculations take turns. `share` says how often there is something to calculate. */
const mix = (cases: ReturnType<typeof fromCases>, sums: (r: Random, level: Level) => Made | null, share: Record<Level, number>) => (r: Random, level: Level) => (r.chance(share[level]) ? sums(r, level) : cases(r, level));
/** Small numbers with their zeros, as the lesson writes them: 0.0004 and not 4 × 10⁻⁴. Large ones with all their digits. Three digits that count. */
const plain = (x: number): string => { const v = round(x, 3), size = Math.abs(v); return size < 1e-3 && size >= 1e-6 ? String(v) : size >= 1e6 && size < 1e11 ? v.toLocaleString("en-US") : num(v); };
const ohms = (R: number): string => `${num(R)} ${R === 1 ? "ohm" : "ohms"}`;

const ideas: Idea[] = [
  {
    id: "sliding-bar", name: "The bar on two rails",
    spot: "A metal bar slides on rails through a field. You are asked for the voltage, the current, the pull, the power, or the speed it ends up with.",
    teach: [
      "Begin with the money. You pull the bar at a steady speed, and nothing gets faster and nothing gets higher. Yet you have to pull. So where does your work go? Only one thing changes: the metal gets warm. Your power, force times speed, must be just the heat that the current makes.",
      "Now the chain of causes. The motion makes a voltage, v B w. The voltage drives a current through the resistance R. And the field pushes on this current with I B w, against the motion. Pull twice as fast, and there is twice the voltage, twice the current and twice the push. It is like a spoon in honey.",
      "Numbers: 1 tesla, 0.5 m, 2 m/s give 1 volt. Through 0.5 ohm that is 2 amperes, and the push is 2 × 1 × 0.5 = 1 newton. Your power is 1 × 2 = 2 watts, and the heat is 1 volt × 2 amperes = 2 watts. If the field itself also changes, that makes a second voltage, and the two add up.",
    ],
    see: {
      demo: { plot: "eddydrag" },
      guess: "A magnet flies over a copper sheet, and the drag comes from the same chain: motion, voltage, current, push. Set the thickness to 1 mm. Read the drag at 5 m/s. What will it be at 10 m/s?",
      saw: "It goes from about 0.09 to about 0.17, nearly twice as much, as for the bar on the rails. At much higher speeds the curve bends over. There the currents make a strong field of their own, and the simple chain no longer holds.",
    },
    plan: [
      "Voltage: v B w, with the distance between the rails in meters.",
      "Current: voltage / resistance.",
      "Push on the bar: I B w, against the motion.",
      "Check the books: force × speed must equal voltage × current.",
      "If the speed is asked, look for the one at which all pushes on the bar cancel.",
    ],
    say: {
      ask: "Why do you have to pull a bar along rails without any friction, just because there is a magnetic field?",
      points: ["The motion makes a voltage in the bar", "With the rails there is a way around, so a current flows", "The field pushes on this current, against the motion", "Your work becomes the heat of the current"],
      model: "The moving bar carries its charges through the field, and that makes a voltage. Rails and bar form a loop, so a current flows. But a current in a field is pushed, and this push is against the motion. I have to pull just as hard to keep the speed. My work does not vanish. It comes out as heat in the loop.",
    },
    step: "Two causes, one rule",
    before: { lesson: "induction", what: "voltage = v B L, and Lenz's rule" },
    make: (r, level): Made | null => {
      const cm = r.pick([10, 15, 20, 25, 30, 40, 50]), w = cm / 100, B = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2]), v = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5]), R = r.pick([0.05, 0.1, 0.2, 0.25, 0.3, 0.4, 0.5]);
      const V = v * B * w, I = V / R, F = I * B * w, bar = r.pick(["A copper bar", "A brass bar", "An aluminum bar", "A bronze bar"]);
      const set = `${bar} slides on two rails ${cm} cm apart, in a field of ${num(B)} tesla that points straight through the loop`;
      if (level === 1) {
        if (V < 0.02 || I > 40) return null;
        if (r.chance(0.5)) return either(r, {
          question: `${set}. It moves at ${num(v)} m/s, and the loop has a resistance of ${ohms(R)}. What current flows?`,
          right: { value: I, why: `The voltage is v B w = ${num(v)} × ${num(B)} × ${num(w)} = ${num(V)} V, and ${num(V)} / ${num(R)} = ${num(I)} A.` },
          wrong: [
            { value: V, why: `${num(V)} is the voltage. Divide it by the resistance to get the current.`, mistake: "stopped-early", work: [`${num(v)} × ${num(B)} × ${num(w)} = ${num(V)}`] },
            { value: V * R, why: "You multiplied by the resistance. More resistance must let less current through.", mistake: "upside-down", work: [`${num(V)} × ${num(R)} = ${num(V * R)}`] },
            { value: (v * B) / R, why: "The distance between the rails is missing. The charges are pushed all along the bar.", mistake: "one-part-only", work: [`${num(v)} × ${num(B)} / ${num(R)} = ${num((v * B) / R)}`] },
            { value: I * 100, why: "The centimeters went in as they were. The formula wants meters.", mistake: "units-slipped", work: [`${num(v)} × ${num(B)} × ${cm} / ${num(R)} = ${num(I * 100)}`] },
          ],
          typed: { unit: "A", hint: "First the voltage v B w, with w in meters. Then divide by the resistance." },
          solution: [`Voltage: v B w = ${num(v)} × ${num(B)} × ${num(w)} = ${num(V)} V.`, `Current: ${num(V)} / ${num(R)} = ${num(I)} A.`],
          sense: "The voltage is small, but so is the resistance of thick metal. So the current can be large.",
          proof: () => slope((t) => B * w * (1 + v * t), 2) / R,
        });
        const amps = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 15]), push = amps * B * w;
        return either(r, {
          question: `${set}. A current of ${amps} A flows around the loop${r.chance(0.5) ? " because someone pulls the bar along" : " while the bar moves steadily"}. How hard does the field push on the bar?`,
          right: { value: push, why: `The push on a wire is I B w = ${amps} × ${num(B)} × ${num(w)} = ${num(push)} N.` },
          wrong: [
            { value: amps * B, why: "The length of the wire is missing. Every piece of the bar between the rails is pushed.", mistake: "one-part-only", work: [`${amps} × ${num(B)} = ${num(amps * B)}`] },
            { value: push * 100, why: "The centimeters went in as they were. The formula wants meters.", mistake: "units-slipped", work: [`${amps} × ${num(B)} × ${cm} = ${num(push * 100)}`] },
            { value: (amps * B) / w, why: "You divided by the length. A longer wire is pushed harder, not less hard.", mistake: "upside-down", work: [`${amps} × ${num(B)} / ${num(w)} = ${num((amps * B) / w)}`] },
          ],
          typed: { unit: "N", hint: "The push on a wire at right angles to the field is I B w, with the length in meters." },
          solution: [`The bar is a wire of ${num(w)} m that carries ${amps} A across the field.`, `The push is I B w = ${amps} × ${num(B)} × ${num(w)} = ${num(push)} N.`],
          sense: `One newton is about the weight of a small apple. By Lenz's rule this push is against the motion.`,
          // Energy instead: at any speed the push takes the power that the current carries off.
          proof: () => { const u = 1.7; return (u * B * w * amps) / u; },
        });
      }
      if (level === 2) {
        const P = F * v, kind = r.int(0, 2);
        if (F < 0.01 || F > 40 || I > 60) return null;
        if (kind === 0) return either(r, {
          question: `${set}. The loop has a resistance of ${ohms(R)}, and friction can be left out. How hard must you pull to keep the bar moving at ${num(v)} m/s?`,
          right: { value: F, why: `${num(V)} V drive ${num(I)} A, and the field pushes back with ${num(I)} × ${num(B)} × ${num(w)} = ${num(F)} N. So hard you must pull.` },
          wrong: [
            { value: I, why: `${num(I)} is the current, in amperes. One step is left: the push of the field on it.`, mistake: "stopped-early", work: [`${num(V)} / ${num(R)} = ${num(I)}`] },
            { value: V * B * w, why: "The resistance is missing. You used the voltage in the place of the current.", mistake: "one-part-only", work: [`${num(V)} × ${num(B)} × ${num(w)} = ${num(V * B * w)}`] },
            { value: I * B, why: "The length of the bar is missing in the last step. The push is I B w.", mistake: "one-part-only", work: [`${num(I)} × ${num(B)} = ${num(I * B)}`] },
            { value: P, why: "That is your power, in watts. The question asks for the force.", mistake: "one-part-only", work: [`${num(V)} × ${num(I)} = ${num(P)} W`] },
          ],
          typed: { unit: "N", hint: "Three steps: voltage v B w, current = voltage / resistance, push = I B w." },
          solution: [`Voltage: ${num(v)} × ${num(B)} × ${num(w)} = ${num(V)} V.`, `Current: ${num(V)} / ${num(R)} = ${num(I)} A.`, `The field pushes the bar back with I B w = ${num(I)} × ${num(B)} × ${num(w)} = ${num(F)} N.`, "At a steady speed the forces cancel. So you pull just as hard."],
          sense: `Check the books: ${num(F)} N × ${num(v)} m/s = ${num(P)} W from you, and ${num(V)} V × ${num(I)} A = ${num(V * I)} W of heat.`,
          proof: () => (slope((t) => B * w * v * t, 1) ** 2 / R) / v,
        });
        if (kind === 1) return either(r, {
          question: `${set}. The loop has a resistance of ${ohms(R)}. The bar is pulled along at a steady ${num(v)} m/s. How much heat does the loop give off in each second, in joules?`,
          right: { value: P, why: `${num(V)} V drive ${num(I)} A, and ${num(V)} × ${num(I)} = ${num(P)} J go into heat every second.` },
          wrong: [
            { value: F, why: "That is the force, in newtons. Times the way in each second it gives the energy.", mistake: "stopped-early", work: [`${num(I)} × ${num(B)} × ${num(w)} = ${num(F)}`] },
            { value: I * I, why: "The resistance is missing. The heat is I² R.", mistake: "one-part-only", work: [`${num(I)}² = ${num(I * I)}`] },
            { value: I * R, why: "That is the voltage again. The square of the current was left out.", mistake: "wrong-power", work: [`${num(I)} × ${num(R)} = ${num(I * R)}`] },
          ],
          typed: { unit: "J", hint: "Voltage, then current. Then the heat in each second is voltage × current." },
          solution: [`Voltage: ${num(v)} × ${num(B)} × ${num(w)} = ${num(V)} V.`, `Current: ${num(V)} / ${num(R)} = ${num(I)} A.`, `Heat in each second: ${num(V)} × ${num(I)} = ${num(P)} J.`],
          sense: `Whoever pulls pays for it: the force is ${num(F)} N, and in a second the bar moves ${num(v)} m. That is ${num(F * v)} J.`,
          proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) sum += I * B * w * (v / 1000); return sum; },
        });
        const pull = round(F, 3), fast = (pull * R) / (B * w) ** 2;
        return either(r, {
          question: `${set}. The loop has a resistance of ${ohms(R)}, and there is no friction. Somebody pulls with a steady ${num(pull)} N. Which steady speed does the bar reach?`,
          right: { value: fast, why: `The field must push back with ${num(pull)} N, so the current is ${num(pull)} / (${num(B)} × ${num(w)}) = ${num(pull / (B * w))} A. For that it takes ${num((pull * R) / (B * w))} V, and v = ${num((pull * R) / (B * w))} / (${num(B)} × ${num(w)}) = ${num(fast)} m/s.` },
          wrong: [
            { value: (pull * R) / (B * w), why: "That is the voltage that is needed. One step is left: the speed that makes it.", mistake: "stopped-early", work: [`${num(pull / (B * w))} × ${num(R)} = ${num((pull * R) / (B * w))} V`] },
            { value: pull / R / (B * w) ** 2, why: "You divided by the resistance. But with more resistance less current flows, and the bar can go faster.", mistake: "upside-down", work: [`${num(pull)} / ${num(R)} / (${num(B)} × ${num(w)})² = ${num(pull / R / (B * w) ** 2)}`] },
            { value: pull / (B * w), why: "That is the current, in amperes. From it you get the voltage, and from the voltage the speed.", mistake: "stopped-early", work: [`${num(pull)} / (${num(B)} × ${num(w)}) = ${num(pull / (B * w))}`] },
          ],
          typed: { unit: "m/s", hint: "Go backward: which current makes this push? Which voltage drives it? Which speed makes that voltage?" },
          solution: [`At a steady speed the forces cancel. So the field pushes back with ${num(pull)} N.`, `I B w = ${num(pull)}, so the current is ${num(pull)} / (${num(B)} × ${num(w)}) = ${num(pull / (B * w))} A.`, `To drive it through ${num(R)} Ω takes ${num((pull * R) / (B * w))} V.`, `v B w must give this voltage: v = ${num((pull * R) / (B * w))} / (${num(B)} × ${num(w)}) = ${num(fast)} m/s.`],
          sense: "If it were slower, the pull would win and speed it up. If it were faster, the field would win. So it settles at this speed by itself.",
          proof: () => { let u = 0; const k = (B * w) ** 2 / R; for (let i = 0; i < 40000; i++) u += (pull - k * u) * (0.001 / k); return u; },
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const m = r.pick([10, 20, 25, 30, 40, 50, 80, 100]), weight = (m / 1000) * g, end = (weight * R) / (B * w) ** 2, cur = weight / (B * w);
        if (end < 0.1 || end > 15) return null;
        return either(r, {
          question: `Two rails stand upright, ${cm} cm apart and joined at the top. ${bar} of ${m} g slides down along them without friction. A level field of ${num(B)} tesla points straight through the loop, which has a resistance of ${ohms(R)}. What steady speed does the bar reach?`,
          right: { value: end, why: `At a steady speed the push I B w equals the weight, ${num(weight)} N. So I = ${num(cur)} A, the voltage is ${num(cur * R)} V, and v = ${num(cur * R)} / (${num(B)} × ${num(w)}) = ${num(end)} m/s.` },
          wrong: [
            { value: end / g, why: "The mass went in where the weight belongs. The bar is pulled down with 9.8 newtons for each kilogram.", mistake: "one-part-only", work: [`${num(m / 1000)} × ${num(R)} / (${num(B)} × ${num(w)})² = ${num(end / g)}`] },
            { value: cur * R, why: "That is the voltage at the steady speed. Now find the speed that makes it.", mistake: "stopped-early", work: [`${num(cur)} × ${num(R)} = ${num(cur * R)} V`] },
            { value: (weight * R) / (B * w), why: "The factor B w comes in twice: once when the motion makes the voltage, and once when the field pushes on the current.", mistake: "wrong-power", work: [`${num(weight)} × ${num(R)} / (${num(B)} × ${num(w)}) = ${num((weight * R) / (B * w))}`] },
            { value: weight / R / (B * w) ** 2, why: "You divided by the resistance. With more resistance there is less current, and the bar falls faster.", mistake: "upside-down", work: [`${num(weight)} / ${num(R)} / (${num(B)} × ${num(w)})² = ${num(weight / R / (B * w) ** 2)}`] },
          ],
          typed: { unit: "m/s", hint: "At the steady speed the push of the field carries the weight. Which current does that take, which voltage, and which speed?" },
          solution: [`The weight is ${num(m / 1000)} × 9.8 = ${num(weight)} N.`, "The bar gets faster until the field pushes up just as hard: I B w = weight.", `So I = ${num(weight)} / (${num(B)} × ${num(w)}) = ${num(cur)} A.`, `This takes ${num(cur)} × ${num(R)} = ${num(cur * R)} V.`, `v B w gives that voltage at v = ${num(cur * R)} / (${num(B)} × ${num(w)}) = ${num(end)} m/s.`],
          sense: `Like the magnet in the copper pipe, it falls and never stops. Falling freely it would pass this speed after ${many(round(end / g, 2), "second")}.`,
          proof: () => { let u = 0; const k = (B * w) ** 2 / R / (m / 1000), dt = 0.001 / k; for (let i = 0; i < 20000; i++) u += (g - k * u) * dt; return u; },
        });
      }
      if (kind === 1) {
        const E = r.pick([0.6, 1.2, 1.5, 3, 4.5, 6]), rub = r.pick([0, 0.1, 0.2, 0.3, 0.5]), cur = rub / (B * w), end = (E - cur * R) / (B * w), first = E / (B * w);
        if (end < 0.5 || end > 40 || cur * R > 0.45 * E || (rub > 0 && cur * R < 0.08 * E)) return null;
        return either(r, {
          question: `A ${num(E)} volt battery feeds two rails ${cm} cm apart, and ${bar.toLowerCase()} lies across them. The field through the loop is ${num(B)} tesla, and the loop has a resistance of ${ohms(R)}. The bar starts to move and gets faster. ${rub ? `The rails hold it back with a friction of ${num(rub)} N` : "There is no friction"}. Which speed does it reach in the end?`,
          right: { value: end, why: rub ? `To beat the friction it needs ${num(cur)} A, and that takes ${num(cur * R)} V. The other ${num(E - cur * R)} V are held off by the bar's own voltage v B w. So v = ${num(end)} m/s.` : `Without friction it gets faster until its own voltage v B w equals that of the battery. Then no current flows and no push is left: v = ${num(E)} / (${num(B)} × ${num(w)}) = ${num(end)} m/s.` },
          wrong: [
            ...(rub ? [{ value: first, why: `That would be so without friction. Here a current of ${num(cur)} A has to go on flowing, and it needs a part of the voltage.`, mistake: "one-part-only", work: [`${num(E)} / (${num(B)} × ${num(w)}) = ${num(first)} m/s`] }] : []),
            { value: ((E / R) * B * w), why: "That is the push in the first moment, in newtons. As soon as the bar moves it makes a voltage of its own, and the current gets smaller.", mistake: "stopped-early", work: [`${num(E)} / ${num(R)} = ${num(E / R)} A`, `${num(E / R)} × ${num(B)} × ${num(w)} = ${num((E / R) * B * w)} N`] },
            { value: E * B * w, why: "You multiplied. But in a stronger field the bar makes the same voltage at a lower speed.", mistake: "upside-down", work: [`${num(E)} × ${num(B)} × ${num(w)} = ${num(E * B * w)}`] },
            ...(rub ? [] : [{ value: E / B, why: "The distance between the rails is missing. The bar's own voltage is v B w.", mistake: "one-part-only", work: [`${num(E)} / ${num(B)} = ${num(E / B)}`] }]),
          ],
          typed: { unit: "m/s", hint: "The moving bar is a generator too, with a voltage v B w against the battery. When does it stop getting faster?" },
          solution: [`The battery drives a current through the bar, and the field pushes it along. As it moves, it makes a voltage v B w of its own, against the battery.`, rub ? `It stops getting faster when the push I B w is just as large as the friction: I = ${num(rub)} / (${num(B)} × ${num(w)}) = ${num(cur)} A.` : "The faster it goes, the less current flows. It stops getting faster when no current and no push are left.", rub ? `This current needs ${num(cur)} × ${num(R)} = ${num(cur * R)} V. The rest of the battery, ${num(E - cur * R)} V, is balanced by v B w.` : `Then its own voltage equals that of the battery: v B w = ${num(E)} V.`, `v = ${num(E - cur * R)} / (${num(B)} × ${num(w)}) = ${num(end)} m/s.`],
          sense: "This is an electric motor laid out flat. A stronger field makes it slower in the end, not faster.",
          proof: () => { let u = 0; const k = (B * w) ** 2 / R, dt = 0.001 / k; for (let i = 0; i < 20000; i++) u += (((E - u * B * w) / R) * B * w - rub) * dt; return u; },
        });
      }
      const x = r.pick([0.2, 0.3, 0.4, 0.5, 0.6]), rate = r.pick([0.5, 1, 1.5, 2, 3, 4]), falls = r.chance(0.5), second = rate * w * x, all = falls ? V - second : V + second;
      if (Math.abs(V - second) < 0.1 * V || second < 0.12 * V || second > 3 * V) return null;
      return either(r, {
        question: `${bar} slides outward on two rails ${cm} cm apart at ${num(v)} m/s. At this moment the loop is ${num(x)} m long and the field through it is ${num(B)} tesla. But the field is ${falls ? "getting weaker" : "growing"}, by ${num(rate)} tesla in each second. How large is the voltage around the loop?`,
        right: { value: Math.abs(all), why: `The motion gives v B w = ${num(V)} V, and the changing field gives ${num(rate)} × ${num(w)} × ${num(x)} = ${num(second)} V. ${falls ? "One makes the flux grow, the other makes it shrink, so subtract" : "Both make the flux grow, so they add up"}: ${num(Math.abs(all))} V.` },
        wrong: [
          { value: falls ? V + second : Math.abs(V - second), why: falls ? "The loop gets longer, but the field gets weaker. These two work against each other." : "The loop gets longer and the field gets stronger. Both make the flux grow, so they help each other.", mistake: "upside-down", work: [`${num(V)} ${falls ? "+" : "−"} ${num(second)} = ${num(falls ? V + second : V - second)} V`] },
          { value: V, why: "That is only the part from the motion. The changing field makes a voltage as well.", mistake: "one-part-only", work: [`${num(v)} × ${num(B)} × ${num(w)} = ${num(V)} V`] },
          { value: second, why: "That is only the part from the changing field. The moving bar makes a voltage as well.", mistake: "one-part-only", work: [`${num(rate)} × ${num(w)} × ${num(x)} = ${num(second)} V`] },
        ],
        typed: { unit: "V", hint: "There are two causes here, a moving wire and a changing field. Work out each voltage, and ask whether each one makes the flux grow or shrink." },
        solution: [`The motion: the loop grows by w v = ${num(w * v)} m² in each second. That gives ${num(B)} × ${num(w * v)} = ${num(V)} V.`, `The field: the loop has ${num(w)} × ${num(x)} = ${num(w * x)} m², and the field changes by ${num(rate)} T in each second. That gives ${num(second)} V.`, falls ? "The first makes the flux grow, and the second makes it shrink. So they act against each other." : "Both make the flux grow. So they act in the same sense.", `Together: ${num(V)} ${falls ? "−" : "+"} ${num(second)} = ${num(all)} V${all < 0 ? ". The minus says that the changing field wins" : ""}.`],
        sense: "The flux rule gives the total at once. It does not care which of the two causes is at work.",
        proof: () => Math.abs(slope((t) => (B + (falls ? -rate : rate) * t) * w * (x + v * t), 0)),
      });
    },
  },
  {
    id: "rule-fails", name: "When the flux rule fails", concept: true,
    spot: "The metal in the circuit is not the same all the time: a disc spins, a switch flips, a contact wanders. Or you must decide what really pushes the charges.",
    teach: [
      "A rule of thumb for a river: the water rises when it rains. It is right nearly always, and yet it is the inflow that counts, not the rain. Open a dam upstream, and the river rises on a sunny day. The flux rule is such a rule of thumb. It is right as long as the loop is made of the same pieces of metal all along.",
      "What really happens is told by two laws that never fail. A charge that is carried through a field is pushed with q v B. And a field that changes makes an electric field that circles around it. So ask two questions: is metal being carried through the field? Is the field changing? Twice no means no voltage, whatever the flux of the circuit does.",
      "In a spinning disc the metal is carried through the field. Each bit has its own speed, from zero at the axle to v at the rim. So the push grows evenly from the middle outward, and what counts is the average, half of v. The voltage is ½ v B R.",
    ],
    plan: [
      "Ask whether the loop consists of the same metal before and after. If so, use the flux rule.",
      "If not, forget the flux. Ask what pushes a charge: is it carried through the field, or does the field change?",
      "For a disc take the average speed between the two contacts, times B, times the distance between them.",
      "Steady motion in a steady field gives a steady voltage, always the same way.",
    ],
    say: {
      ask: "The flux rule is in every book. How can there be cases where it gives the wrong answer?",
      points: ["It holds for a loop that is made of the same material all the time", "In a spinning disc the current runs through new copper at each moment", "Behind the rule there are two laws: the push on moving charges and the field made by a changing B", "When the rule and these two do not agree, the two laws are right"],
      model: "The rule is a short form of two real laws, and the short form was made for a loop of one piece of wire. Then both come to the same thing. If the circuit jumps to other metal, as with a spinning disc or a switch, the flux of the circuit no longer tells what happens to the charges. So I ask directly: are charges carried through the field, or is the field changing?",
    },
    step: "Where the rule fails",
    before: { lesson: "magnetostatics", what: "the push q v B on a moving charge" },
    make: mix(fromCases({
      1: [
        (r) => {
          const what = r.pick(["lamp", "small motor", "meter"]), turns = r.pick([10, 20, 30, 50]);
          return {
            question: `A copper disc turns ${turns} times a second in a steady field along its axle. A ${what} is connected by one contact at the axle and one at the rim. What drives a current through it?`,
            right: ["The push v × B on the charges that the disc carries along", "Every bit of copper between the contacts moves across the field, and its charges are pushed toward the rim or toward the axle."],
            wrong: [["Nothing does, for the flux through the circuit stays the same", "The flux does stay the same. But the metal in the circuit is being replaced all the time, and for that case the rule was not made.", "flux-rule-everywhere"], ["A circling electric field, as in a transformer", "That appears where a magnetic field changes. Here the field is steady.", "steady-or-changing"]],
            solution: ["Two things can push charges: motion through a field, or a field that changes.", "The field is steady, so the second one is out.", "The copper moves across the field. So the first one is at work, and it goes on as long as the disc turns."],
            sense: "Faraday built this machine himself, soon after his ring.",
            because: "Hold the disc still, and the current stops, though the field and the wires are as before. So it is the motion of the copper that does it.",
          };
        },
        (r) => {
          const both = r.chance(0.5), one = r.pick(["the disc turns the other way around", "the field is turned around"]);
          return {
            question: `A copper disc spins in a field along its axle and drives a steady current from the axle to the rim. Now ${both ? "the disc turns the other way around, and the field is turned around as well" : one}. What does the current do?`,
            right: both ? ["It flows from the axle to the rim, as before", "Each of the two changes turns the push around. Both together turn it around twice."] : ["It flows from the rim to the axle", "The push goes with the motion and with the field. Turn one of them around, and the push turns around."],
            wrong: both ? [["It flows from the rim to the axle", "That would be so if only one of the two had been turned around.", "one-part-only"], ["It goes back and forth from now on", "Motion and field are steady again after the change. So the current is steady too.", "steady-or-changing"]] : [["It flows from the axle to the rim, as before", "It would if both had been turned around. Here it is only one of them.", "one-part-only"], ["It goes back and forth from now on", "Motion and field are steady again after the change. So the current is steady too, only the other way.", "steady-or-changing"]],
            solution: ["The push on a charge depends on two directions: that of the motion and that of the field.", both ? "Turning the motion around turns the push around. Turning the field around does it once more." : "One of them has been turned around, so the push turns around.", `The current flows from the ${both ? "axle to the rim" : "rim to the axle"}.`],
            sense: "It is like minus times minus, or minus times plus.",
            because: both ? "Look at the first machine from the other side, in your mind. There the disc turns the other way and the field points the other way, and the current is the same one." : "Look at the machine in a film that runs backward, but leave the magnet as it is. The motion turns around, and the charges must be pushed the other way.",
          };
        },
        (r) => {
          const n = r.pick([5, 10, 20, 50]);
          return {
            question: `A meter is connected to a small loop. With a switch it is connected to another loop instead, which encloses ${n} times the area in the same steady field. Nothing else moves. What does the meter show at the moment of switching?`,
            right: ["Nothing worth speaking of", "No metal has moved across the field, and the field has not changed. So nothing pushes the charges."],
            wrong: [[`A strong jolt, because the flux is suddenly ${n} times as large`, "The flux of the circuit jumps, but it is another circuit now. The rule was made for a loop of the same metal all along.", "flux-rule-everywhere"], ["A steady voltage from then on, because more field goes through the loop", "A steady field through a loop at rest gives no voltage, however much of it there is.", "steady-or-changing"]],
            solution: ["Forget the flux for a moment, and ask what could push a charge.", "Is metal carried through the field? No, all the wires stay where they are.", "Does the field change? No. So there is no voltage."],
            sense: "Otherwise you could make electricity by flipping a switch to and fro, without any work.",
            because: "Follow the energy. Flipping a small switch takes hardly any work, and nobody else does any. So there can be no strong current that would warm the wire.",
          };
        },
        (r) => { const [act, what] = r.pick([["A wire frame is pulled out of a field", "frame"], ["A coil of wire is turned over in the field of the Earth", "coil"], ["A closed wire ring is squeezed flat in a field", "ring"], ["A magnet is pushed into a coil of wire", "coil"]] as const); return {
          question: "In which of these cases does the flux rule give the right voltage without any doubt?",
          right: [act, `The ${what} is made of the same wire all the time. That is what the rule was made for.`],
          wrong: [["A copper disc spins between two contacts", "The current runs through new copper at every moment. The flux says nothing here.", "flux-rule-everywhere"], ["A switch changes over from one loop to another", "The circuit jumps to other wires. Its flux jumps too, but no charge is pushed by that.", "flux-rule-everywhere"], ["Two curved plates rock along each other, and the current goes through the point where they touch", "The point of contact wanders over the metal, so the path runs through new metal all the time.", "flux-rule-everywhere"]],
          solution: ["The rule speaks of a loop that is made of the same bits of material all along.", "In a disc, at a switch and between rocking plates the path goes over to other metal.", `The ${what} stays the same piece of wire, whatever is done with it. So here the rule holds.`],
          sense: "When you are not sure, use the two laws behind the rule. They always hold.",
          because: `In a ${what} made of one piece of wire every charge is either carried through the field or pushed by the electric field of a change. Added up around the wire, that comes to just what the flux rule says.`,
        }; },
      ],
      2: [
        (r) => {
          const edge = r.chance(0.5);
          return {
            question: `A copper disc spins in a steady field along its axle. A meter is joined to two contacts that ${edge ? "both touch the rim, on opposite sides" : "touch it halfway out, one to the left of the axle and one to the right"}. What does it show?`,
            right: ["Zero", "From the axle the push goes along the radius to both contacts alike. So the voltage from the axle is the same for both, and between the two there is none."],
            wrong: [["Twice as much as between the axle and one contact", "Going from one contact to the axle the push is against you, and from there to the other one it is with you. That cancels.", "upside-down"], ["As much as between the axle and one contact", "You counted only one half of the way. The other half, on the other side of the axle, gives just as much against it.", "one-part-only"]],
            solution: ["Start at one contact and walk through the copper to the other one, past the axle.", "On the way in you go against the push, and on the way out you go with it.", "Both ways are equally long, and the speeds are the same. So the two parts cancel."],
            sense: "Only the distance from the axle counts. Two contacts at the same distance are always equal.",
            because: "Turn the whole picture half a turn. The two contacts have changed places, and nothing else has. So neither can be higher than the other.",
          };
        },
        (r) => {
          const metal = r.pick(["copper", "brass"]);
          return {
            question: `Two ${metal} plates with slightly curved edges touch at one point, in a steady field. You rock one along the other, so that the point of contact runs quickly from end to end. The path of the current sweeps over a large area. Why does the meter hardly stir?`,
            right: ["The metal itself has barely moved, and the field does not change", "Only the point of contact has raced along. A point is not a piece of metal, and it carries no charges with it."],
            wrong: [["The flux through the circuit does not change", "It does change, and by a lot. That is what makes this case so strange. The rule does not fit here.", "flux-rule-everywhere"], ["The voltage is too small for a meter, but it would show with a stronger field", "With a stronger field the rule would promise even more, and still next to nothing comes. The size is not the point.", "size-of-voltage"]],
            solution: ["The circuit runs through the point where the plates touch.", "This point moves fast, but the plates only tilt a little. No copper is carried across the field at any speed.", "The field is steady. So neither of the two laws gives a push, and there is nearly no voltage."],
            sense: "Think of the crossing point of two scissor blades. It can run faster than anything that is really moving.",
            because: "Ask each single charge in the plates. It sat nearly still all the time in a steady field, and such a charge is not pushed.",
          };
        },
      ],
      3: [
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} glues a round magnet to a copper disc, so that both spin together around the same axle. A resting wire touches the axle and the rim. "The magnet turns along with the copper, so there can be no voltage," says ${who}. Is that right?`,
            right: ["No, there is the same voltage as with a magnet at rest", "Turning a round magnet around its own axis changes nothing about its field. The copper still moves through that field."],
            wrong: [["Yes, because the copper does not move past the magnet", "It is not the magnet that counts but the field, and that is the same at every moment. A field does not turn along like a painted pattern.", "one-part-only"], ["Yes, because the flux through the circuit stays the same", "It stays the same in both cases, and with a magnet at rest there is a voltage all the same. So this cannot be the reason.", "flux-rule-everywhere"]],
            solution: ["What pushes a charge is v × B: its own motion, and the field at its place.", "The field of a round magnet is the same all around. When it spins, the field stays as it was at every place.", "The copper moves through this field as before. So its charges are pushed as before."],
            sense: "Faraday tried this too, and was puzzled for a long time.",
            because: "Suppose you could not see whether the magnet spins. Measure its field at any place, and you find no difference. Then the charges in the copper cannot know it either.",
          };
        },
        (r) => {
          const what = r.pick(["lamp", "heater", "large electrolysis bath"]);
          return {
            question: `A copper disc spins freely in a field along its axle, almost without friction. Then a ${what} is connected between axle and rim, and a large current flows. What happens to the disc?`,
            right: ["It is braked, because the current in it is pushed", "The current runs along the radius, across the field. So it is pushed sideways, against the turning."],
            wrong: [["Nothing, because the flux through it does not change", "The flux is no help here. A current flows across the field, and such a current is pushed, whatever the flux does.", "flux-rule-everywhere"], ["Nothing, because the current is steady", "A steady current in a field is pushed steadily. Only for a voltage in a coil do you need a change.", "steady-or-changing"]],
            solution: ["The current goes from the axle to the rim, or back, through the copper.", "A wire with a current across a field is pushed with I B L. The same is true for the current in the disc.", "By Lenz's rule the push is against the turning. Somebody has to keep turning the disc, and that is where the energy comes from."],
            sense: "Turn it around: send a current through the disc from a battery, and it begins to spin. It is a motor too.",
            because: `The ${what} takes energy every second. Nothing else can supply it but the motion of the disc, so the disc must slow down.`,
          };
        },
        () => ({
          question: "This time a copper disc lies at rest in a wide steady field that points along its axle. A wire joins the axle to the rim on the outside, with a sliding contact at each end, and this wire is carried around the axle. Is there a voltage in the circuit?",
          right: ["Yes, because charges in the wire move through the field", "It does not matter which part of the circuit moves. Charges that are carried through a field are pushed."],
          wrong: [["No, because the disc does not move", "The disc gives nothing now, that is right. But the wire is moving, and it is a part of the circuit as well.", "one-part-only"], ["No, because the flux through the circuit always stays the same", "The path runs through new copper all the time, as before. In such a case the flux says nothing.", "flux-rule-everywhere"]],
          solution: ["Go around the whole circuit and ask at each part whether it is carried through the field.", "The disc is at rest and gives nothing.", "The outer wire goes around through the field. Its charges are pushed along it, so there is a voltage."],
          sense: "If wire and disc turned together at the same speed, the two pushes would cancel around the loop.",
          because: "Sit down on the wire and ride along. From there it looks as if the disc turned the other way, as in the usual machine with a spinning disc, and that one gives a voltage. A meter in the circuit cannot know where you sit.",
        }),
      ],
    }), (r, level) => {
      const cm = r.pick([5, 8, 10, 12, 15, 20, 25, 30]), R = cm / 100, B = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2]), n = r.pick([10, 15, 20, 25, 30, 40, 50, 60]), rim = 2 * Math.PI * R * n, V = (rim * B * R) / 2;
      /** Adds up the push on each short piece of the radius, from a to b. Every piece has its own speed. */
      const pushes = (a: number, b: number) => area((x) => 2 * Math.PI * n * x * B, a, b);
      if (V < 0.05) return null;
      const typed = { unit: "V", hint: "Voltage = v B L, with the average speed between the two contacts. How fast is the copper at each of them?" };
      if (level === 1) {
        const v = r.pick([4, 6, 8, 10, 12, 15, 16, 20, 24, 30]), U = (v * B * R) / 2;
        return either(r, {
          question: `A copper disc with a radius of ${cm} cm spins in a field of ${num(B)} tesla along its axle. Its rim moves at ${v} m/s. What is the voltage between axle and rim?`,
          right: { value: U, why: `The speed grows evenly from 0 to ${v} m/s, so on average it is ${num(v / 2)}. Then ${num(v / 2)} × ${num(B)} × ${num(R)} = ${num(U)} V.` },
          wrong: [
            { value: 2 * U, why: "You gave all of the copper the speed of the rim. Nearer to the axle it is slower, and at the axle it is at rest.", mistake: "end-for-average", work: [`${v} × ${num(B)} × ${num(R)} = ${num(2 * U)} V`] },
            { value: U * 100, why: "The centimeters went in as they were. The formula wants meters.", mistake: "units-slipped", work: [`${num(v / 2)} × ${num(B)} × ${cm} = ${num(U * 100)}`] },
            { value: (v * B) / 2, why: "The radius is missing. The push adds up all the way from the axle to the rim.", mistake: "one-part-only", work: [`${num(v / 2)} × ${num(B)} = ${num((v * B) / 2)}`] },
          ],
          typed,
          solution: [`The copper at the axle is at rest, and at the rim it has ${v} m/s. In between the speed grows evenly.`, `So the average speed is ${v} / 2 = ${num(v / 2)} m/s.`, `Voltage = v B L = ${num(v / 2)} × ${num(B)} × ${num(R)} = ${num(U)} V.`],
          sense: "The voltage of such a disc is small. Its strength is the current, for thick copper has hardly any resistance.",
          proof: () => area((x) => ((v * x) / R) * B, 0, R),
        });
      }
      if (level === 2) return either(r, {
        question: `A copper disc with a radius of ${cm} cm turns ${n} times a second in a field of ${num(B)} tesla along its axle. What is the voltage between axle and rim?`,
        right: { value: V, why: `The rim moves at 2π × ${num(R)} × ${n} = ${num(rim)} m/s, and the average is half of that. So ${num(rim / 2)} × ${num(B)} × ${num(R)} = ${num(V)} V.` },
        wrong: [
          { value: 2 * V, why: "You used the speed of the rim for the whole radius. The copper further in is slower, and at the axle it is at rest.", mistake: "end-for-average", work: [`${num(rim)} × ${num(B)} × ${num(R)} = ${num(2 * V)} V`] },
          { value: V / (2 * Math.PI), why: "The 2π is missing. In one turn a point on the rim goes around the whole circle, 2π R.", mistake: "units-slipped", work: [`${n} × ${num(R)} = ${num(n * R)} m/s`, `half of it × ${num(B)} × ${num(R)} = ${num(V / (2 * Math.PI))} V`] },
          { value: (rim * B) / 2, why: "The radius is missing in the last step. The push adds up over the whole way from axle to rim.", mistake: "one-part-only", work: [`${num(rim / 2)} × ${num(B)} = ${num((rim * B) / 2)}`] },
          { value: rim, why: "That is the speed of the rim, in meters per second. From it you get the average speed, and then the voltage.", mistake: "stopped-early", work: [`2π × ${num(R)} × ${n} = ${num(rim)}`] },
        ],
        typed,
        solution: [`In each turn the rim goes 2π × ${num(R)} m, and it makes ${n} turns a second: ${num(rim)} m/s.`, `The axle is at rest, and in between the speed grows evenly. The average is ${num(rim / 2)} m/s.`, `Voltage = v B L = ${num(rim / 2)} × ${num(B)} × ${num(R)} = ${num(V)} V.`],
        sense: "It never changes its sign, so this machine gives direct current without any switch.",
        proof: () => pushes(0, R),
      });
      const inner = r.pick([1, 2, 3, 4, 5, 6, 8, 10]), a = inner / 100, U = Math.PI * n * B * (R * R - a * a), va = 2 * Math.PI * n * a;
      if (inner > cm * 0.7 || inner < cm * 0.15) return null;
      return either(r, {
        question: `A copper ring sits on an insulating wheel. Its inner edge is ${inner} cm from the axle, and its outer edge ${cm} cm. The wheel turns ${n} times a second in a field of ${num(B)} tesla along the axle. What is the voltage between the two edges?`,
        right: { value: U, why: `The edges move at ${num(va)} and ${num(rim)} m/s, on average ${num((va + rim) / 2)}. The copper between them is ${num(R - a)} m wide, so ${num((va + rim) / 2)} × ${num(B)} × ${num(R - a)} = ${num(U)} V.` },
        wrong: [
          { value: rim * B * (R - a), why: "You gave all of the copper the speed of the outer edge. Further in it is slower.", mistake: "end-for-average", work: [`${num(rim)} × ${num(B)} × ${num(R - a)} = ${num(rim * B * (R - a))} V`] },
          { value: V, why: "That is for a full disc, from the axle to the rim. Here the copper begins only at the inner edge.", mistake: "one-part-only", work: [`½ × ${num(rim)} × ${num(B)} × ${num(R)} = ${num(V)} V`] },
          { value: (rim / 2) * B * (R - a), why: "Half of the outer speed is the average only if it begins at zero. Here the inner edge is moving too.", mistake: "one-part-only", work: [`${num(rim / 2)} × ${num(B)} × ${num(R - a)} = ${num((rim / 2) * B * (R - a))} V`] },
          { value: U / (2 * Math.PI), why: "The 2π is missing. In one turn a point goes around the whole circle.", mistake: "units-slipped", work: [`${n} × ${num(R)} = ${num(n * R)} and ${n} × ${num(a)} = ${num(n * a)} as speeds`, `their average × ${num(B)} × ${num(R - a)} = ${num(U / (2 * Math.PI))} V`] },
        ],
        typed,
        solution: [`The outer edge moves at 2π × ${num(R)} × ${n} = ${num(rim)} m/s, the inner one at 2π × ${num(a)} × ${n} = ${num(va)} m/s.`, `In between the speed grows evenly, so the average is (${num(rim)} + ${num(va)}) / 2 = ${num((va + rim) / 2)} m/s.`, `The copper between the edges is ${num(R)} − ${num(a)} = ${num(R - a)} m wide.`, `Voltage = ${num((va + rim) / 2)} × ${num(B)} × ${num(R - a)} = ${num(U)} V.`],
        sense: `A full disc of the same size would give ${num(V)} V. The ${inner} cm that are missing in the middle would add ${num(V - U)} V of that. The copper there is slow.`,
        proof: () => pushes(a, R),
      });
    }, { 1: 0.4, 2: 0.65, 3: 0.5 }),
  },
  {
    id: "circling-field", name: "The electric field of a changing magnet",
    spot: "A magnetic field grows or dies away, and a free charge, an electron in a ring or a charged wheel is driven around. No wire is needed.",
    teach: [
      "Stir a cup of tea and look from above. The tea runs around in circles, and there is no spring where it starts and no drain where it ends. The electric field around a changing magnet is like that. A charge that goes along with it is pushed forward all the way, and after a full circle it is not back at the same height. It has gained energy.",
      "How strong is it? All the way around, 2π r long, the push adds up to the rate at which the flux inside changes. In an even field that flux is π r² B. Divide, and r is left over once: E = (r/2) × (rate of change of B). It is zero in the middle and grows outward as far as the magnet reaches. Beyond the magnet no more flux is added while the circle still gets longer, so there E falls off like 1/r.",
      "In the betatron two fields share the work. The changing field inside pushes the electrons faster. The field at the ring bends them, and it must keep up with their momentum. That works out when the average field inside is always twice the field at the ring.",
    ],
    see: {
      demo: { plot: "coilpotential" },
      guess: "When the current in a long coil grows evenly, the circling electric field has the same shape as the curve of A in this graph. For a coil with a radius of 2 cm: where is this field strongest, and is anything left of it 10 cm from the axis, where B is zero?",
      saw: "It is strongest at the edge of the coil, 2 cm from the axis, and zero right in the middle. At 10 cm there is no magnetic field at all, and still 20 percent of the largest electric field. A charge out there is driven around by a change that happens only inside.",
    },
    plan: [
      "Draw the circle on which the charge sits, and ask for the flux inside it.",
      "The push around the circle adds up to the rate of change of that flux. Divide by 2π r for the field E.",
      "Inside an even field: E = (r/2) × rate. Outside the magnet: use only the area where the field is.",
      "In a betatron: field at the ring = half of the average field inside. Bending uses the ring, driving uses the inside.",
    ],
    say: {
      ask: "How can a magnet speed up an electron, when a magnetic force is always at right angles to the motion?",
      points: ["A steady magnetic field can only bend the path", "A changing magnetic field makes an electric field", "This field runs around in circles, along the path of the electron", "So it pushes the electron forward on every trip around"],
      model: "A steady magnet cannot do it. Its push is always sideways, so it bends the path and leaves the speed alone. But when the field inside the circle grows, it makes an electric field that runs around in circles. This field lies along the path of the electron and pushes it forward, trip after trip. The magnetic field only keeps it on the ring.",
    },
    step: "An electric field with no charges",
    before: { lesson: "flux-and-circulation", what: "how a sum around a loop belongs to what goes through it" },
    make: (r, level): Made | null => {
      /** The push once around a circle of radius r, from the flux in thin rings. The field reaches out to `edge` and changes at `rate`. */
      const around = (radius: number, edge: number, rate: number) => area((x) => 2 * Math.PI * x * rate, 0, Math.min(radius, edge));
      if (level === 1) {
        if (r.chance(0.5)) {
          const cm = r.pick([5, 8, 10, 12, 15, 20, 25, 30, 40]), R = cm / 100, rate = r.pick([0.5, 1, 2, 4, 5, 10, 20, 40, 60, 100]), E = (R * rate) / 2;
          return either(r, {
            question: `The field between two wide round magnet poles is the same everywhere, and it grows by ${rate} tesla in each second. How strong is the circling electric field ${cm} cm from the middle, in volts per meter?`,
            right: { value: E, why: `E = (r/2) × rate = ${num(R / 2)} × ${rate} = ${num(E)} V/m.` },
            wrong: [
              { value: R * rate, why: "The half is missing. The flux goes with π r² and the way around with 2π r, so r/2 is left.", mistake: "one-part-only", work: [`${num(R)} × ${rate} = ${num(R * rate)}`] },
              { value: Math.PI * R * R * rate, why: "That is the push all the way around, in volts. Divide it by the way around, 2π r, to get the field.", mistake: "stopped-early", work: [`π × ${num(R)}² × ${rate} = ${num(Math.PI * R * R * rate)} V`] },
              { value: E * 100, why: "The centimeters went in as they were. The formula wants meters.", mistake: "units-slipped", work: [`${num(cm / 2)} × ${rate} = ${num(E * 100)}`] },
            ],
            typed: { unit: "V/m", hint: "Flux through the circle: π r² B. Way around: 2π r. The field is the rate of change of the first, divided by the second." },
            solution: [`The circle has a radius of ${num(R)} m. The flux through it is π r² B, and it changes at the rate π × ${num(R)}² × ${rate} = ${num(Math.PI * R * R * rate)} V.`, `The way around is 2π × ${num(R)} = ${num(2 * Math.PI * R)} m.`, `E = ${num(Math.PI * R * R * rate)} / ${num(2 * Math.PI * R)} = ${num(E)} V/m. In short: E = (r/2) × rate.`],
            sense: "It is there with or without a wire. Twice as far out, but still between the poles, it is twice as strong.",
            proof: () => around(R, 9, rate) / (2 * Math.PI * R),
          });
        }
        const ring = r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6]), inside = 2 * ring, down = r.chance(0.5);
        const given = down ? inside : ring, answer = down ? ring : inside;
        return either(r, {
          question: `In a betatron both fields start from zero. ${down ? `At the end the average field inside the orbit is ${num(inside)} tesla. How strong must the field at the orbit be then` : `At the end the field at the orbit is ${num(ring)} tesla. How strong must the average field inside it be then`}, so that the electrons stay on their circle?`,
          right: { value: answer, why: `The average field inside must be twice the field at the ring: ${num(inside)} and ${num(ring)} tesla.` },
          wrong: [
            { value: given, why: "You took both fields for the same. An even field would drive the electrons only half as much as it bends them, and they would spiral inward.", mistake: "two-fields", work: [`One field everywhere: ${num(given)} T`] },
            { value: down ? 2 * inside : ring / 2, why: "The two changed places. It is the field inside that must be the stronger one.", mistake: "two-fields", work: [`${num(given)} ${down ? "×" : "/"} 2 = ${num(down ? 2 * inside : ring / 2)}`] },
          ],
          typed: { unit: "T", hint: "One of the two fields has to change twice as much as the other. Is it the one that bends or the one that drives?" },
          solution: ["The field at the ring bends the path. For that it must grow along with the momentum: p = q r B(ring).", "The changing field inside drives the electrons. It changes p at the rate ½ q r × (rate of B(average)).", `Both fit together only if B(average) is always twice B(ring): ${num(inside)} = 2 × ${num(ring)}.`],
          sense: "For this reason the iron poles are closer together in the middle than at the ring.",
          // Push an electron along in small steps, and see which field at the ring its momentum needs.
          proof: () => { let p = 0; const q = 1, R = 0.3, last = down ? inside : 2 * ring; for (let i = 0; i < 1000; i++) p += (q * around(R, 9, last / 1000)) / (2 * Math.PI * R); const need = p / (q * R); return down ? need : (ring / need) * last; },
        });
      }
      if (level === 2) {
        const cm = r.pick([20, 25, 30, 40, 50, 60, 80]), R = cm / 100, ring = r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4]), E = 300 * R * ring;
        if (r.chance(0.6)) return either(r, {
          question: `In a betatron electrons circle with a radius of ${num(R)} m. The average field inside the orbit rises from zero to ${num(2 * ring)} tesla. Close to the speed of light the energy in millions of electronvolts is 300 × r × B(ring), in meters and tesla. What energy do they reach?`,
          right: { value: E, why: `At the ring the field is half of the average inside, ${num(ring)} T. So 300 × ${num(R)} × ${num(ring)} = ${num(E)} MeV.` },
          wrong: [
            { value: 2 * E, why: "You put in the average field inside. What bends the electrons is the field at the ring, and that is half as strong.", mistake: "two-fields", work: [`300 × ${num(R)} × ${num(2 * ring)} = ${num(2 * E)}`] },
            { value: 4 * E, why: "You doubled the average field instead of halving it. The field at the ring is the weaker one.", mistake: "two-fields", work: [`300 × ${num(R)} × ${num(4 * ring)} = ${num(4 * E)}`] },
            { value: E * 100, why: "The radius went in as centimeters. The formula wants meters.", mistake: "units-slipped", work: [`300 × ${cm} × ${num(ring)} = ${num(E * 100)}`] },
            { value: ring, why: "That is the field at the ring, in tesla. Now put it into the formula for the energy.", mistake: "stopped-early", work: [`${num(2 * ring)} / 2 = ${num(ring)}`] },
          ],
          typed: { unit: "MeV", hint: "First the rule of two: which field do you have at the ring?" },
          solution: ["To stay on the circle, the electrons need a field at the ring that is half of the average field inside.", `B(ring) = ${num(2 * ring)} / 2 = ${num(ring)} T.`, `Energy = 300 × ${num(R)} × ${num(ring)} = ${num(E)} MeV.`],
          sense: "An electron at rest is worth 0.511 MeV. So they really are close to the speed of light, and the short formula may be used.",
          // From the momentum p = q r B, the energy is p c. Joules into MeV at the end.
          proof: () => (1.602e-19 * R * ring * LIGHT) / 1.602e-13,
        });
        const all = r.pick([0.4, 0.5, 0.6, 0.8, 1]), ms = r.pick([2, 4, 5, 8, 10]), per = (Math.PI * R * R * all) / (ms / 1000);
        return either(r, {
          question: `Electrons circle in a betatron with a radius of ${num(R)} m. The average field inside the orbit rises evenly by ${num(all)} tesla in ${ms} thousandths of a second. How many electronvolts does an electron gain on each trip around?`,
          right: { value: per, why: `The push once around is the rate of change of the flux: π × ${num(R)}² × ${num(all)} / ${plain(ms / 1000)} = ${num(per)} V. So each trip gives ${num(per)} electronvolts.` },
          wrong: [
            { value: per / (2 * Math.PI * R), why: "That is the electric field in volts per meter. Times the way around you get the volts for one trip.", mistake: "stopped-early", work: [`${num(R / 2)} × ${num(all / (ms / 1000))} = ${num(per / (2 * Math.PI * R))} V/m`] },
            { value: Math.PI * R * R * all, why: "That is how much the flux changes. The volts are how much it changes in each second.", mistake: "stopped-early", work: [`π × ${num(R)}² × ${num(all)} = ${num(Math.PI * R * R * all)}`] },
            { value: per / 1000, why: "The milliseconds went in as they were. The formula wants seconds.", mistake: "units-slipped", work: [`${num(Math.PI * R * R * all)} / ${ms} = ${num(per / 1000)}`] },
            { value: per / 2, why: "You used the field at the ring, which is half as strong. The push comes from all the field inside.", mistake: "two-fields", work: [`π × ${num(R)}² × ${num(all / 2)} / ${plain(ms / 1000)} = ${num(per / 2)}`] },
          ],
          typed: { unit: "eV", hint: "An electronvolt is what an electron gains from one volt. How many volts are there around the circle?" },
          solution: [`The flux inside the orbit rises by π × ${num(R)}² × ${num(all)} = ${num(Math.PI * R * R * all)} tesla-square meters.`, `It does so in ${plain(ms / 1000)} s. So the voltage around the circle is ${num(Math.PI * R * R * all)} / ${plain(ms / 1000)} = ${num(per)} V.`, `An electron that goes around once gains ${num(per)} electronvolts.`],
          sense: "That is little. It gets to many millions only because it goes around hundreds of thousands of times or more.",
          proof: () => { let sum = 0; const E2 = around(R, 9, all / (ms / 1000)) / (2 * Math.PI * R); for (let i = 0; i < 360; i++) sum += E2 * 2 * R * Math.sin(Math.PI / 360); return sum; },
        });
      }
      if (r.chance(0.55)) {
        const edge = r.pick([2, 3, 4, 5, 6, 8, 10]), far = edge * r.pick([1.5, 2, 2.5, 3, 4, 5]), rate = r.pick([1, 2, 5, 10, 20, 50]), a = edge / 100, x = far / 100, E = (a * a * rate) / (2 * x);
        return either(r, {
          question: `A long coil has a radius of ${edge} cm. Inside, its field grows by ${rate} tesla in each second, and outside there is no magnetic field. How strong is the circling electric field ${num(far)} cm from the axis, in volts per meter?`,
          right: { value: E, why: `Only the area of the coil has flux: π × ${num(a)}² × ${rate} = ${num(Math.PI * a * a * rate)} V around. Over a circle of 2π × ${num(x)} m that is ${num(E)} V/m.` },
          wrong: [
            { value: (x * rate) / 2, why: "You used (r/2) × rate with the whole circle full of field. But the field ends at the edge of the coil.", mistake: "two-fields", work: [`${num(x / 2)} × ${rate} = ${num((x * rate) / 2)}`] },
            { value: 0, why: "There is no magnetic field at this place, that is true. But the flux inside the circle changes, and that is what counts.", mistake: "two-fields", work: ["No B out here, so no E"] },
            { value: (E * a) / x, why: "You let it fall off with the square of the distance. The push is spread over the way around, and that grows evenly with the distance.", mistake: "wrong-power", work: [`${num((a * rate) / 2)} / ${num(x / a)}² = ${num((E * a) / x)}`] },
            { value: (a * rate) / 2, why: "That is the field at the edge of the coil. Farther out the same push is spread over a longer way.", mistake: "one-part-only", work: [`${num(a / 2)} × ${rate} = ${num((a * rate) / 2)}`] },
          ],
          typed: { unit: "V/m", hint: "Draw the circle. Which part of its area has any magnetic field in it?" },
          solution: [`A circle with a radius of ${num(x)} m encloses the whole coil. Only the coil's area, π × ${num(a)}² = ${num(Math.PI * a * a)} m², has field in it.`, `The flux changes at the rate ${num(Math.PI * a * a)} × ${rate} = ${num(Math.PI * a * a * rate)} V. So much is the push all the way around.`, `The way around is 2π × ${num(x)} = ${num(2 * Math.PI * x)} m.`, `E = ${num(Math.PI * a * a * rate)} / ${num(2 * Math.PI * x)} = ${num(E)} V/m.`],
          sense: `At the edge of the coil it is ${num((a * rate) / 2)} V/m. ${num(far / edge)} times as far from the axis it is ${num(far / edge)} times weaker.`,
          proof: () => around(x, a, rate) / (2 * Math.PI * x),
        });
      }
      const q = r.pick([1, 2, 4, 5, 8, 10]), B = r.pick([0.05, 0.1, 0.2, 0.3, 0.5]), edge = r.pick([5, 6, 8, 10]), a = edge / 100, wheel = r.pick([20, 25, 30, 40]), m = r.pick([100, 200, 250, 400]), x = wheel / 100, turning = (q * 1e-6 * B * a * a) / 2, speed = (turning / ((m / 1000) * x)) * 1e9, days = (2 * Math.PI * x) / (speed * 1e-9) / 86400;
      return {
        question: `A light wheel hangs from a thread and is at rest. In its middle sits a long coil with a radius of ${edge} cm and a field of ${num(B)} tesla. The rim, ${wheel} cm from the axis, carries ${many(q, "millionth")} of a coulomb, spread evenly. The rim has a mass of ${m} g, and the rest hardly any. Now the current dies away. How fast does the rim move afterwards, in billionths of a meter per second?`,
        right: { value: speed, why: `The charge gets the momentum q B a² / (2 r) = ${num((turning / x) * 1e9)} × 10⁻⁹, whatever the time it takes. Divided by ${num(m / 1000)} kg that is ${num(speed)} nm/s.` },
        wrong: [
          { value: 0, why: "It was at rest before, but the fields already held angular momentum. When the current dies, the wheel gets it.", mistake: "field-overlooked", work: ["No turning before, so none after"] },
          { value: (speed * x * x) / (a * a), why: "You let the field reach out to the rim. It fills only the coil, so only the area of the coil counts.", mistake: "two-fields", work: [`p = q × ½ × r × B = ${q} × 10⁻⁶ × ½ × ${num(x)} × ${num(B)} = ${num(q * 1e-6 * 0.5 * x * B)} kg·m/s`, `divided by ${num(m / 1000)} kg: ${num((speed * x * x) / (a * a))} nm/s`] },
          { value: speed * 2, why: "The half is missing. It comes from dividing π a² by 2π r.", mistake: "one-part-only", work: [`${num(2 * (turning / x) * 1e9)} / ${num(m / 1000)} = ${num(speed * 2)}`] },
        ],
        typed: { unit: "nm/s", hint: "Find E at the rim from the changing flux. Then force × time is the momentum, and the time cancels. 1 nm is a billionth of a meter." },
        solution: [`The flux of the coil is π a² B, and it goes to zero. While it does, the push around the rim, for each coulomb, adds up to the rate at which it changes.`, `Divided by the way around, 2π r, that is E = (a² / 2r) × (rate of change of B).`, `The force on the charge is q E. Force times time is momentum, and rate times time is just B: p = q B a² / (2 r) = ${num((turning / x) * 1e9)} × 10⁻⁹ kg·m/s.`, `v = p / m = ${num((turning / x) * 1e9)} × 10⁻⁹ / ${num(m / 1000)} = ${num(speed)} × 10⁻⁹ m/s.`],
        sense: `That is one turn in about ${days < 700 ? many(round(days, 2), "day") : many(round(days / 365, 2), "year")}. Nobody has seen it with a wheel like this, but with better set-ups it has been measured, and the turning is there.`,
        // Let the field die away unevenly, and add up the pushes step by step.
        proof: () => { let v = 0; const steps = 4000, f = (i: number) => B * (1 - i / steps) ** 2; for (let i = 0; i < steps; i++) v += (((q * 1e-6 * around(x, a, f(i) - f(i + 1))) / (2 * Math.PI * x)) / (m / 1000)); return v * 1e9; },
      };
    },
  },
  {
    id: "turning-coil", name: "The voltage of a turning coil",
    spot: "A coil turns in an even field. You are asked for its peak voltage, the voltage at some moment, or how hard it is to turn.",
    teach: [
      "Hold a hoop in the rain and tilt it slowly. Held flat, it catches the most rain. On its edge it catches none. The flux is the rain through the hoop. Flat, a small tilt changes nearly nothing. On edge, a small tilt changes a lot. So the flux is largest just where it hardly changes, and it changes fastest where it is zero.",
      "Now numbers. The flux goes up and down between + N S B and − N S B. If the coil turns with ω radians a second, the fastest change is ω times that size. So the peak voltage is N S B ω. A turn is 2π radians, so for n turns a second ω = 2π n.",
      "And the work: if a lamp draws a current from the coil, the coil becomes a magnet, and the field twists it back. Your power is the twist times ω, and that is at every moment just the voltage times the current. Nothing gets lost, and nothing is given away.",
    ],
    see: {
      demo: { plot: "fluxturn" },
      guess: "At 10 turns a second the peak voltage is 1.26 V. Go to 20 turns a second. Which of the two curves gets taller, the flux or the voltage? And by how much?",
      saw: "Only the voltage grows, to 2.51 V, twice as much. The flux still goes up to 0.02 tesla-square meters, because coil and field are the same. It comes and goes twice as fast.",
    },
    plan: [
      "Turns a second into radians a second: ω = 2π n.",
      "Largest flux of all turns together: N S B, with S in square meters.",
      "Peak voltage = N S B ω.",
      "For some moment: count the angle from the place where the flux is largest. The voltage is the peak times the sine of it.",
      "For the work: twist × ω = voltage × current.",
    ],
    say: {
      ask: "In a turning coil the voltage is zero just when the most field goes through it. Why?",
      points: ["The voltage is the rate at which the flux changes", "When the flux is largest it is just turning around, so for a moment it does not change", "A quarter of a turn later the flux is zero and changes fastest", "There the voltage has its peak"],
      model: "The voltage does not ask how much field goes through the coil, but how fast that changes. When the coil lies square to the field, the flux is at its top. It has stopped growing and has not begun to fall, so the voltage is zero. A quarter of a turn later no field goes through, but the flux is just passing from one side to the other, as fast as it ever does. There the voltage is largest.",
    },
    step: "The generator, worked out",
    before: { lesson: "induction", what: "why the voltage goes with the rate of change of the flux" },
    make: (r, level): Made | null => {
      const N = r.pick([20, 50, 80, 100, 150, 200, 250, 300, 400, 500]), cm2 = r.pick([20, 25, 40, 50, 80, 100, 150, 200]), S = cm2 / 1e4, B = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.8]), n = r.pick([5, 10, 15, 20, 25, 30, 40, 50, 60]), w = 2 * Math.PI * n, flux = N * S * B, V = flux * w;
      if (V < 1 || V > 600) return null;
      const wave = (t: number) => flux * Math.cos(w * t), coil = `A coil of ${N} turns, each with an area of ${num(S)} m²,`;
      if (level === 1) {
        if (r.chance(0.4)) return either(r, {
          question: `${coil} turns in an even field of ${num(B)} tesla. How large does the flux through all its turns together get, in tesla-square meters?`,
          right: { value: flux, why: `It is largest when the field goes straight through: N S B = ${N} × ${num(S)} × ${num(B)} = ${num(flux)}.` },
          wrong: [
            { value: S * B, why: "That is a single turn. The field goes through every one of them, and all of them count.", mistake: "one-part-only", work: [`${num(S)} × ${num(B)} = ${num(S * B)}`] },
            { value: N * B, why: "The area is missing. The flux is the field times the area that it goes through.", mistake: "one-part-only", work: [`${N} × ${num(B)} = ${num(N * B)}`] },
            { value: (N * B) / S, why: "You divided by the area. A larger coil catches more of the field, not less.", mistake: "upside-down", work: [`${N} × ${num(B)} / ${num(S)} = ${num((N * B) / S)}`] },
          ],
          typed: { unit: "T·m²", hint: "The flux of one turn is field times area, when the field goes straight through. Then count the turns." },
          solution: [`Straight through, one turn catches S B = ${num(S)} × ${num(B)} = ${num(S * B)}.`, `All ${N} turns together: ${N} × ${num(S * B)} = ${num(flux)} tesla-square meters.`],
          sense: "It does not depend on how fast the coil turns. Only the voltage does.",
          proof: () => { let sum = 0; for (let i = 0; i < N; i++) sum += area(() => B, 0, S, 10); return sum; },
        });
        const omega = r.pick([20, 30, 50, 60, 80, 100, 120, 150, 200]), U = flux * omega;
        return either(r, {
          question: `${coil} turns with ${omega} radians a second in an even field of ${num(B)} tesla. What is its peak voltage?`,
          right: { value: U, why: `N S B ω = ${N} × ${num(S)} × ${num(B)} × ${omega} = ${num(U)} V.` },
          wrong: [
            { value: U / N, why: "That is a single turn. The turns are in a row, so their voltages add up.", mistake: "one-part-only", work: [`${num(S)} × ${num(B)} × ${omega} = ${num(U / N)} V`] },
            { value: flux, why: "That is the largest flux. The voltage says how fast it changes, so ω is still missing.", mistake: "stopped-early", work: [`${N} × ${num(S)} × ${num(B)} = ${num(flux)}`] },
            { value: U * 2 * Math.PI, why: "The speed was given in radians a second already. The 2π is needed only for turns a second.", mistake: "units-slipped", work: [`${num(flux)} × 2π × ${omega} = ${num(U * 2 * Math.PI)} V`] },
          ],
          typed: { unit: "V", hint: "Peak voltage = N S B ω, and ω is given here." },
          solution: [`The flux through all turns goes up to N S B = ${N} × ${num(S)} × ${num(B)} = ${num(flux)}.`, `The fastest change of a wave of this size is ω times as large: ${num(flux)} × ${omega} = ${num(U)} V.`],
          sense: `${omega} radians a second are ${num(omega / 2 / Math.PI)} turns a second.`,
          proof: () => slope((t) => flux * Math.sin(omega * t), 0, 1e-6),
        });
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind) return either(r, {
          question: `${coil} turns ${n} times a second in an even field of ${num(B)} tesla. What is its peak voltage?`,
          right: { value: V, why: `ω = 2π × ${n} = ${num(w)}, and N S B ω = ${num(flux)} × ${num(w)} = ${num(V)} V.` },
          wrong: [
            { value: flux * n, why: `You put in the turns a second. A turn is 2π radians, so ω is ${num(w)}.`, mistake: "units-slipped", work: [`${num(flux)} × ${n} = ${num(flux * n)} V`] },
            { value: V / N, why: "That is a single turn. The turns are in a row, so their voltages add up.", mistake: "one-part-only", work: [`${num(S)} × ${num(B)} × ${num(w)} = ${num(V / N)} V`] },
            { value: flux, why: "That is the largest flux. The voltage says how fast it changes, so ω is still missing.", mistake: "stopped-early", work: [`${N} × ${num(S)} × ${num(B)} = ${num(flux)}`] },
            { value: V * 2, why: "The flux goes from plus to minus, that is true. But the peak voltage is the fastest change at one moment, and that is N S B ω.", mistake: "one-part-only", work: [`2 × ${num(flux)} × ${num(w)} = ${num(V * 2)} V`] },
            { value: flux * n * 360, why: "You counted a turn as 360 degrees. The formula wants radians, and a turn has 2π of them.", mistake: "units-slipped", work: [`360 × ${n} = ${num(360 * n)}`, `${num(flux)} × ${num(360 * n)} = ${num(flux * n * 360)} V`] },
          ],
          typed: { unit: "V", hint: "First ω = 2π × turns a second. Then N S B ω." },
          solution: [`Radians a second: ω = 2π × ${n} = ${num(w)}.`, `The largest flux through all turns: ${N} × ${num(S)} × ${num(B)} = ${num(flux)}.`, `Peak voltage = N S B ω = ${num(flux)} × ${num(w)} = ${num(V)} V.`],
          sense: "This peak comes twice in each turn, once in each direction.",
          proof: () => slope((t) => flux * Math.sin(w * t), 0, 1e-7),
        });
        const want = r.pick([6, 12, 24, 48, 110, 170, 325]), turns = want / (S * B * w);
        if (turns < 60 || turns > 999) return null;
        return either(r, {
          question: `A generator is to give a peak voltage of ${want} V. Its coil has turns of ${num(S)} m² and makes ${n} turns a second in a field of ${num(B)} tesla. How many turns must be wound on it?`,
          right: { value: Math.round(turns), why: `One turn gives S B ω = ${num(S)} × ${num(B)} × ${num(w)} = ${num(S * B * w)} V. So ${want} / ${num(S * B * w)} = ${num(turns)} turns.` },
          wrong: [
            { value: turns * 2 * Math.PI, why: "The 2π is missing. The formula wants radians a second, not turns a second.", mistake: "units-slipped", work: [`${want} / (${num(S)} × ${num(B)} × ${n}) = ${num(turns * 2 * Math.PI)}`] },
            { value: want * S * B * w, why: "You multiplied by what one turn gives. Ask how many times it fits into the voltage.", mistake: "upside-down", work: [`${want} × ${num(S * B * w)} = ${num(want * S * B * w)}`] },
            { value: want / (B * w), why: "The area is missing. A turn with a large area gives more, so fewer of them are needed.", mistake: "one-part-only", work: [`${want} / (${num(B)} × ${num(w)}) = ${num(want / (B * w))}`] },
          ],
          typed: { unit: "turns", hint: "How many volts does a single turn give?" },
          solution: [`ω = 2π × ${n} = ${num(w)} radians a second.`, `A single turn gives a peak of S B ω = ${num(S)} × ${num(B)} × ${num(w)} = ${num(S * B * w)} V.`, `${want} V take ${want} / ${num(S * B * w)} = ${num(turns)} turns.`],
          sense: "In practice one takes a few turns more, for the wire keeps some of the voltage for itself as soon as a current flows.",
          proof: () => solve((k) => k * slope((t) => S * B * Math.sin(w * t), 0, 1e-7) - want, 0.1, 1e5),
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const deg = r.pick([20, 30, 40, 45, 50, 60, 70, 120, 150]), ms = (deg / 360 / n) * 1000, U = V * Math.sin((deg * Math.PI) / 180), C = V * Math.cos((deg * Math.PI) / 180);
        if (Math.abs(Math.abs(C) - U) < 0.05 * U && deg !== 45) return null;
        return either(r, {
          question: `A coil with N S B = ${num(flux)} tesla-square meters turns ${n} times a second. At time zero the field goes straight through it. How large is the voltage when it has turned by ${deg}°?`,
          right: { value: U, why: `The peak is ${num(flux)} × ${num(w)} = ${num(V)} V. Counted from the largest flux, the voltage goes with the sine: ${num(V)} × sin ${deg}° = ${num(U)} V.` },
          wrong: [
            { value: Math.abs(C), why: "You took the cosine. That one belongs to the flux. The voltage starts from zero when the flux is largest.", mistake: "steady-or-changing", work: [`${num(V)} × cos ${deg}° = ${num(C)} V`] },
            { value: V, why: "That is the peak. It comes only when the coil has turned by 90° or 270°. The angle has a say too.", mistake: "one-part-only", work: [`${num(flux)} × ${num(w)} = ${num(V)} V`] },
            { value: U / (2 * Math.PI), why: "The 2π is missing. The formula wants radians a second.", mistake: "units-slipped", work: [`${num(flux)} × ${n} × sin ${deg}° = ${num(U / (2 * Math.PI))} V`] },
          ],
          typed: { unit: "V", hint: "First the peak voltage. Then ask: at angle zero the flux is largest, so how large is the voltage there?" },
          solution: [`Peak voltage: N S B ω = ${num(flux)} × 2π × ${n} = ${num(V)} V.`, "At time zero the flux is at its top, so it does not change, and the voltage is zero. It grows from there like a sine.", `After ${deg}° it is ${num(V)} × ${num(Math.sin((deg * Math.PI) / 180))} = ${num(U)} V.`],
          sense: `This moment comes ${num(ms)} thousandths of a second after time zero.`,
          proof: () => -slope(wave, ms / 1000, 1e-7),
        });
      }
      const R = r.pick([5, 10, 20, 50, 100, 200, 500]), I = V / R, twist = flux * I;
      if (I > 30 || I < 0.05) return null;
      if (kind === 1) return either(r, {
        question: `A generator with N S B = ${num(flux)} tesla-square meters turns ${n} times a second and feeds a heater of ${R} ohms. How hard does the field twist it back at the moment of the peak voltage, in newton-meters?`,
        right: { value: twist, why: `The peak is ${num(V)} V, so ${num(I)} A flow. The twist is N S B × I = ${num(flux)} × ${num(I)} = ${num(twist)} N·m.` },
        wrong: [
          { value: V * I, why: "That is the power, in watts. The twist is the power divided by ω.", mistake: "stopped-early", work: [`${num(V)} × ${num(I)} = ${num(V * I)} W`] },
          { value: flux, why: "The current is missing. Without a current the coil is no magnet, and nothing twists it.", mistake: "one-part-only", work: [`N S B = ${num(flux)}`] },
          { value: (V * I) / n, why: "You divided the power by the turns a second. The power is the twist times ω, in radians a second.", mistake: "units-slipped", work: [`${num(V * I)} / ${n} = ${num((V * I) / n)}`] },
        ],
        typed: { unit: "N·m", hint: "Voltage, then current. The coil is then a magnet with the moment N I S, and at the peak it lies square to the field." },
        solution: [`Peak voltage: ${num(flux)} × 2π × ${n} = ${num(V)} V.`, `Current at this moment: ${num(V)} / ${R} = ${num(I)} A.`, `A coil with a current is a magnet with the moment N I S. At the peak the twist is N I S B = ${num(flux)} × ${num(I)} = ${num(twist)} N·m.`, `Check with the power: ${num(twist)} × ${num(w)} = ${num(twist * w)} W, and ${num(V)} × ${num(I)} = ${num(V * I)} W.`],
        sense: `It is like a weight of ${num(twist / g / 0.3)} kg on a crank 30 cm long. Without the heater there would be nothing to feel.`,
        proof: () => { const e = slope((t) => flux * Math.sin(w * t), 0, 1e-7); return (e * (e / R)) / w; },
      });
      const mean = (V * I) / 2;
      return either(r, {
        question: `A generator with a peak voltage of ${num(V)} V feeds a heater of ${R} ohms. The sine squared is ½ on average. How many watts must you put into the crank on average, if there is no friction?`,
        right: { value: mean, why: `At the peak the power is ${num(V)}² / ${R} = ${num(V * I)} W, and on average half of that: ${num(mean)} W.` },
        wrong: [
          { value: V * I, why: "That is the power at the peak. Twice in every turn it drops to zero, and on average it is half.", mistake: "end-for-average", work: [`${num(V)}² / ${R} = ${num(V * I)} W`] },
          { value: 0, why: "The voltage is zero on average, that is true. But when it turns around, the current turns around too, and the heater gets warm both ways.", mistake: "one-part-only", work: ["Half of the time plus, half of the time minus"] },
          { value: (V * I) / 4, why: "You halved the voltage and the current each. The two rise and fall together, so the average of their product is half, not a quarter.", mistake: "wrong-power", work: [`${num(V / 2)}² / ${R} = ${num((V * I) / 4)} W`] },
        ],
        typed: { unit: "W", hint: "Power = V² / R at each moment. The voltage goes with the sine, so the power goes with its square." },
        solution: [`At the peak ${num(V)} / ${R} = ${num(I)} A flow, and the power is ${num(V)} × ${num(I)} = ${num(V * I)} W.`, "Voltage and current both go with the sine, so the power goes with its square.", `On average the square of the sine is ½, so ${num(V * I)} / 2 = ${num(mean)} W.`, "What the heater gets, your arm has to give. The twist of the field takes just that much."],
        sense: `A person can keep up about 100 W for an hour. ${mean > 100 ? "This is more than one arm can do." : "This is within reach."}`,
        proof: () => area((t) => (V * Math.sin(w * t)) ** 2 / R, 0, 1 / n) * n,
      });
    },
  },
  {
    id: "flux-per-ampere", name: "Inductance: how much flux for each ampere",
    spot: "Turns, length and area of a coil are given, or two coils near each other, and L or M is asked for. Or you are told what one coil does to the other and need the other direction.",
    teach: [
      "Think of a village with loudspeakers and ears. How much gets heard depends on how loud the speakers are together and on how many ears there are. In a pair of coils the turns of the first are the speakers, and the turns of the second are the ears. So M goes with N₁ × N₂. In a single coil the same turns are both speakers and ears, so its L goes with N².",
      "The rest is the shape. A wide coil has room for much flux, so L goes with the area S. In a long coil the same turns are spread out and make a weaker field, so the length l stands below. Together: L = N² S / (ε₀ c² l), and for a second coil around it M = N₁ N₂ S / (ε₀ c² l). The factor 1/(ε₀ c²) is 1.257 millionths.",
      "And one pair of coils has only one M, whoever speaks and whoever listens. That is a gift: work it out in the direction where it is easy, and use it in the other. How well two coils are tied together is told by k, in M = k √(L₁ L₂). It is never above 1.",
    ],
    see: {
      demo: { plot: "solenoid" },
      guess: "The formula for L takes the field of an endless coil. Set the current to 2 A. How well does this fit in the middle of a coil that is 20 cm long and 4 cm wide? And what about one that is only 4 cm long?",
      saw: "At 20 cm the middle has 2.46 mT, and an endless coil would have 2.51 mT, so it fits within 2 percent. At 4 cm it is only 1.78 mT, less than three quarters. So the simple formula is good for coils that are much longer than wide, and gives too much for short ones.",
    },
    plan: [
      "Turn square centimeters into square meters (divide by 10,000) and centimeters into meters.",
      "One coil: N². Two coils: N₁ × N₂. Times the area, divided by the length of the coil that makes the field.",
      "Times 1.257 millionths. That is in henries, and a millihenry is a thousandth.",
      "For the other direction use the same M. Never work out the hard direction.",
      "Voltage = M or L × (amperes in each second).",
    ],
    say: {
      ask: "You wind twice as many turns on the same tube, on the same length. Why does the inductance become four times as large, and not twice?",
      points: ["Twice the turns make twice the field for the same current", "So twice the flux goes through each turn", "And there are twice as many turns that feel it", "Two reasons, so two times two"],
      model: "The turns do two jobs. First they make the field, and with twice as many the same current makes twice the field. Then they also feel the field, since the change of flux makes a voltage in each of them, and there are twice as many to add up. Twice as much, times twice as many, is four times.",
    },
    step: "One coil talks to another",
    before: { lesson: "magnetostatics", what: "the field inside a long coil" },
    make: (r, level): Made | null => {
      const N = r.pick([100, 200, 300, 400, 500, 600, 800, 1000]), cm = r.pick([10, 12, 15, 20, 25, 30, 40]), S = r.pick([2, 3, 4, 5, 6, 8, 10]), l = cm / 100, L = (MU * N * N * S * 1e-4) / l;
      /** The flux through all turns for one ampere, counted turn by turn: every turn adds its bit of field, and every turn feels all of it. */
      const counted = (makes: number, feels: number, area2: number, long: number) => { let field = 0, all = 0; for (let i = 0; i < makes; i++) field += MU / long; for (let i = 0; i < feels; i++) all += field * area2; return all; };
      if (level === 1) {
        if (r.chance(0.5)) {
          const M = r.pick([2, 3, 4, 5, 8, 10, 12, 20, 25, 30]), rate = r.pick([5, 10, 20, 25, 40, 50, 100, 200]), other = rate * r.pick([1, 2, 3]), U = M * other;
          const tiny = r.pick(["A small loop lies inside a large coil", "A thin coil with few turns sits around a thick one with many turns", "A little search coil lies on top of a large flat coil"]);
          const first = `${tiny}. When the current in the large one changes by ${rate} amperes in each second, a voltage of ${num((M * rate) / 1000)} V appears in the small one.`;
          const solution = [`From the first case: M = voltage / rate = ${num((M * rate) / 1000)} / ${rate} = ${num(M / 1000)} H.`, "The same M holds in the other direction, however different the two coils are.", `So ${num(M / 1000)} × ${other} = ${num(U / 1000)} V.`];
          const sense = "Such a fact saves work. The field of a small loop inside a large coil would be hard to add up.";
          // Bring up both currents one after the other, in both orders. The energy of the field at the end must be the same.
          const back = () => { const there = (M / 1000) * 3 * 2; return solve((m) => m * 2 * 3 - there, 0, 1) * other; };
          if (other === rate) return {
            question: `${first} Now the current in the small one changes by ${rate} amperes in each second. What appears in the large one?`, solution, sense,
            right: { text: `${num(U / 1000)} V`, value: "same", why: "One pair of coils has one M, whichever of them starts. The rate is the same, so the voltage is too." },
            wrong: [
              { text: `Much less than ${num(U / 1000)} V, for the small coil makes only a weak field`, value: "less", why: "Its field is weak, that is true. But the large coil has many turns to catch it, and that makes up for it exactly.", mistake: "who-starts", work: ["A weak field, so a small voltage"] },
              { text: `Much more than ${num(U / 1000)} V, for the large coil has more turns`, value: "more", why: "It has, but only a little of the weak field is there for them to catch. It comes out even.", mistake: "who-starts", work: ["Many turns, so a large voltage"] },
            ],
            proof: () => (Math.abs(back() - U / 1000) < 1e-6 * U ? "same" : "other"),
          };
          return either(r, {
            question: `${first} Now the current in the small one changes by ${other} amperes in each second. How many volts appear in the large one?`, solution, sense, proof: back,
            right: { value: U / 1000, why: `M is ${num((M * rate) / 1000)} / ${rate} = ${num(M / 1000)} H, and it is the same both ways. So ${num(M / 1000)} × ${other} = ${num(U / 1000)} V.` },
            wrong: [
              { value: (M * rate) / 1000, why: "M is the same, but the current changes at another rate now.", mistake: "one-part-only", work: [`${num((M * rate) / 1000)} V, as before`] },
              { value: (M * rate * rate) / other / 1000, why: "The ratio stands on its head. A faster change must give more voltage, not less.", mistake: "upside-down", work: [`${num((M * rate) / 1000)} × ${rate} / ${other} = ${num((M * rate * rate) / other / 1000)} V`] },
              { value: M / 1000, why: "That is M, in henries. The voltage is M times the rate at which the current changes.", mistake: "stopped-early", work: [`${num((M * rate) / 1000)} / ${rate} = ${num(M / 1000)}`] },
            ],
            typed: { unit: "V", hint: "One pair of coils has one M, whichever of them starts. Find it from the first sentence." },
          });
        }
        const k = r.pick([2, 3, 4, 5, 10]), start = r.pick([1, 2, 3, 5, 6, 8, 10, 12, 20, 25]), what = r.pick(["turns", "area", "length"] as const), factor = what === "turns" ? k * k : what === "area" ? k : 1 / k;
        const more = k === 2 ? "twice" : `${k} times`, say = { turns: `${more} as many turns, on the same length`, area: `the same turns and length, but ${more} the area`, length: `the same turns, spread over ${more} the length` }[what];
        return either(r, {
          question: `A long coil has an inductance of ${start} mH. What inductance does a coil have with ${say}, in millihenries?`,
          right: { value: start * factor, why: what === "turns" ? `The turns make the field and also feel it, so they count twice: ${k} × ${k} = ${k * k} times.` : what === "area" ? `${capital(more)} the area catches ${more} the flux, and nothing else changes.` : `Spread out, the turns make a field of 1/${k} the strength, so there is 1/${k} of the flux.` },
          wrong: [
            { value: what === "turns" ? start * k : start * (what === "area" ? k * k : 1 / (k * k)), why: what === "turns" ? "The turns come in twice: more turns make more field, and more turns feel it." : `The ${what} comes in only once. It is the turns that count twice.`, mistake: "wrong-power", work: [`${start} ${what === "length" ? "/" : "×"} ${what === "turns" ? k : k * k} = ${num(what === "turns" ? start * k : start * (what === "area" ? k * k : 1 / (k * k)))}`] },
            { value: start / factor, why: what === "length" ? "It is the other way around. On a greater length the same turns make a weaker field." : "It is the other way around. More of this gives more flux.", mistake: "upside-down", work: [`${start} ${what === "length" ? "×" : "/"} ${num(what === "length" ? k : factor)} = ${num(start / factor)}`] },
            { value: start, why: `The ${what} matters. The inductance is the flux through all turns for each ampere.`, mistake: "one-part-only", work: ["The same kind of coil, the same L"] },
          ],
          typed: { unit: "mH", hint: "L = N² S / (ε₀ c² l). Which of these letters has changed?" },
          solution: ["L = N² S / (ε₀ c² l): the turns count twice, the area once, and the length stands below.", `Here the ${what} ${what === "turns" ? "become" : "becomes"} ${more} as ${what === "turns" ? "many" : "large"}, so L becomes ${what === "length" ? `1/${k} of what it was` : `${factor === 2 ? "twice" : `${factor} times`} as large`}.`, `${start} ${what === "length" ? `/ ${k}` : `× ${factor}`} = ${num(start * factor)} mH.`],
          sense: "Many turns close together, around a wide tube: that is how you get a large inductance.",
          proof: () => { const make2 = (n: number, a: number, x: number) => counted(n, n, a, x); return (start * make2(what === "turns" ? 100 * k : 100, what === "area" ? k : 1, what === "length" ? k : 1)) / make2(100, 1, 1); },
        });
      }
      const text = `${num(N)} turns on a length of ${cm} cm`;
      if (level === 2) {
        const two = r.chance(0.4), N2 = r.pick([20, 30, 40, 50, 60, 80]), M = (MU * N * N2 * S * 1e-4) / l, value = (two ? M : L) * 1000, nn = two ? N * N2 : N * N;
        if (value < 0.02) return null;
        return either(r, {
          question: two ? `A long coil has ${text}, and each turn has an area of ${S} cm². Around its middle ${N2} turns of a second coil are wound tightly. What is the mutual inductance M of the two, in millihenries? Take 1/(ε₀ c²) as ${MU_TEXT}.` : `A long coil has ${text}. Each turn has an area of ${S} cm². What is its inductance in millihenries? Take 1/(ε₀ c²) as ${MU_TEXT}.`,
          right: { value, why: `${two ? "M = N₁ N₂ S" : "L = N² S"} / (ε₀ c² l) = ${MU_TEXT} × ${plain(nn)} × ${plain(S * 1e-4)} / ${num(l)} = ${plain(value / 1000)} H, which is ${plain(value)} mH.` },
          wrong: [
            { value: value / (two ? N2 : N), why: two ? "The turns of the second coil are missing. Each of them feels the field." : "The turns count twice: once because they make the field, and once because they feel it.", mistake: two ? "one-part-only" : "wrong-power", work: [`${MU_TEXT} × ${num(N)} × ${plain(S * 1e-4)} / ${num(l)} = ${plain(value / 1000 / (two ? N2 : N))} H`] },
            { value: value * 100, why: "You took 100 square centimeters for a square meter. There are 10,000 in one.", mistake: "units-slipped", work: [`${S} cm² taken as ${num(S / 100)} m²`, `${MU_TEXT} × ${plain(nn)} × ${num(S / 100)} / ${num(l)} = ${plain(value / 10)} H`] },
            { value: value * l, why: "The length is missing. The more the turns are spread out, the weaker their field.", mistake: "one-part-only", work: [`${MU_TEXT} × ${plain(nn)} × ${plain(S * 1e-4)} = ${plain((value * l) / 1000)}`] },
            { value: value / 1000, why: "That is in henries. A henry is 1,000 millihenries.", mistake: "units-slipped", work: [`${plain(value / 1000)} H`] },
          ],
          typed: { unit: "mH", hint: `${two ? "M = N₁ N₂ S" : "L = N² S"} / (ε₀ c² l), with the area in square meters and the length in meters.` },
          solution: [`In meters: S = ${S} cm² = ${plain(S * 1e-4)} m², and l = ${num(l)} m.`, two ? `The first coil makes the field, and each of the ${N2} turns of the second one feels it: N₁ N₂ = ${num(N)} × ${N2} = ${plain(nn)}.` : `The same ${num(N)} turns make the field and feel it: N² = ${plain(nn)}.`, `${MU_TEXT} × ${plain(nn)} × ${plain(S * 1e-4)} / ${num(l)} = ${plain(value / 1000)} H.`, `That is ${plain(value)} mH.`],
          sense: "An iron core would make this hundreds of times larger, because the iron adds its own field.",
          proof: () => counted(N, two ? N2 : N, S * 1e-4, l) * 1000,
        });
      }
      if (r.chance(0.5)) {
        const radius = r.pick([2, 3]) / 100, long = 0.5, n1 = r.pick([1000, 1500, 2000, 2500]), n2 = r.pick([10, 20, 30, 40, 50]), s = r.pick([0.5, 1, 2, 3, 4]), rate = r.pick([20, 50, 100, 200, 500]), M = (MU * n1 * n2 * s * 1e-4) / long, U = M * rate * 1000;
        return either(r, {
          question: `Inside a long coil (${num(n1)} turns on 50 cm, radius ${num(radius * 100)} cm) lies a little coil of ${n2} turns with ${num(s)} cm² each, in the middle and along the same axis. The current in the little coil changes by ${rate} amperes in each second. What voltage appears in the long coil, in millivolts? Take 1/(ε₀ c²) as ${MU_TEXT}.`,
          right: { value: U, why: `M is the same both ways, so take the easy one: the long coil's field through the little one. M = ${plain(M)} H, and times ${rate} that is ${plain(U)} mV.` },
          wrong: [
            { value: (U * Math.PI * radius * radius) / (s * 1e-4), why: "You took the opening of the long coil as the area. The flux that counts goes through the little coil, so its area belongs there.", mistake: "who-starts", work: [`S = π × ${num(radius)}² = ${plain(Math.PI * radius * radius)} m²`] },
            { value: U / n2, why: "The turns of the little coil are missing. All of them make the field.", mistake: "one-part-only", work: [`${MU_TEXT} × ${num(n1)} × ${plain(s * 1e-4)} / 0.5 = ${plain(M / n2)} H`] },
            { value: U / rate, why: "That is M in millihenries. The voltage is M times the rate at which the current changes.", mistake: "stopped-early", work: [`M = ${plain(M)} H`] },
          ],
          typed: { unit: "mV", hint: "The field of the little coil is complicated. But M is the same in both directions. Which direction is easy?" },
          solution: ["To add up the little coil's field over all the turns of the long one would be hard. But M is the same both ways.", `Easy direction: one ampere in the long coil makes the field ${MU_TEXT} × ${num(n1)} / 0.5 = ${plain((MU * n1) / 0.5)} T, the same everywhere in the middle.`, `Through the little coil that is ${n2} × ${plain(s * 1e-4)} × ${plain((MU * n1) / 0.5)} = ${plain(M)}, so M = ${plain(M)} H.`, `Now the direction that was asked: ${plain(M)} × ${rate} = ${plain(M * rate)} V, which is ${plain(U)} mV.`],
          sense: "The size of the long coil's opening does not come in at all. A wider one would have less of the field, but over more room.",
          // The hard direction after all: the field of the little coil is that of a small magnet. Add up its flux through every turn of the long coil.
          proof: () => { const moment = n2 * s * 1e-4; let all = 0; for (let i = 0; i < n1; i++) { const z = ((i + 0.5) / n1 - 0.5) * long; all += (MU * moment * radius * radius) / 2 / (radius * radius + z * z) ** 1.5; } return all * rate * 1000; },
        });
      }
      const L1 = r.pick([1, 2, 4, 5, 8, 9, 10, 16, 20, 25]), L2 = r.pick([1, 2, 4, 5, 8, 9, 10, 16, 20, 40]), k = r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 0.9]), root = Math.sqrt(L1 * L2), M = k * root, rate = r.pick([10, 20, 50, 100]), asksK = r.chance(0.4);
      if (L1 === L2) return null;
      return either(r, asksK ? {
        question: `Two coils have ${L1} mH and ${L2} mH. When the current in the first one changes by ${rate} amperes in each second, a voltage of ${plain(M * rate)} millivolts appears in the second one. How large is their coupling k?`,
        right: { value: k, why: `M = ${plain(M * rate)} / ${rate} = ${plain(M)} mH, and √(${L1} × ${L2}) = ${num(root)} mH. So k = ${plain(M)} / ${num(root)} = ${num(k)}.` },
        wrong: [
          { value: M / (L1 * L2), why: "The root is missing. With it both parts are in millihenries, and k is a plain number.", mistake: "wrong-power", work: [`${plain(M)} / (${L1} × ${L2}) = ${num(M / (L1 * L2))}`] },
          { value: M, why: "That is M, in millihenries. Compare it with the largest M that these two coils could have.", mistake: "stopped-early", work: [`${plain(M * rate)} / ${rate} = ${plain(M)}`] },
          { value: root / M, why: "The fraction is upside down. A coupling can never be larger than 1.", mistake: "upside-down", work: [`${num(root)} / ${plain(M)} = ${num(root / M)}`] },
        ],
        typed: { unit: "", hint: "First M from the voltage. Then M = k √(L₁ L₂)." },
        solution: [`The voltage gives M: ${plain(M * rate)} mV / ${rate} A/s = ${plain(M)} mH.`, `If all the flux of one coil went through the other, M would be √(${L1} × ${L2}) = ${num(root)} mH.`, `k = ${plain(M)} / ${num(root)} = ${num(k)}.`],
        sense: "In a good transformer k is above 0.99. Coils that only lie near each other have much less.",
        proof: () => { const worst = (m: number) => solve((q) => L1 * L2 - q * q, 0, 1e3) / m; return 1 / worst(M); },
      } : {
        question: `Two coils have ${L1} mH and ${L2} mH, and their coupling is k = ${num(k)}. The current in the first one changes by ${rate} amperes in each second. How many millivolts appear in the second one?`,
        right: { value: M * rate, why: `M = k √(L₁ L₂) = ${num(k)} × √(${L1} × ${L2}) = ${plain(M)} mH, and times ${rate} that is ${plain(M * rate)} mV.` },
        wrong: [
          { value: L1 * rate, why: "That is the voltage of the first coil on itself. For the second one you need M.", mistake: "one-part-only", work: [`${L1} × ${rate} = ${num(L1 * rate)}`] },
          { value: k * L1 * L2 * rate, why: "The root is missing. M is k times the root of L₁ L₂.", mistake: "wrong-power", work: [`${num(k)} × ${L1} × ${L2} × ${rate} = ${num(k * L1 * L2 * rate)}`] },
          { value: root * rate, why: "You left out the coupling. Only a part of the flux of one coil goes through the other.", mistake: "one-part-only", work: [`√(${L1} × ${L2}) × ${rate} = ${num(root * rate)}`] },
        ],
        typed: { unit: "mV", hint: "First M = k √(L₁ L₂). Then voltage = M × (rate of change of the current)." },
        solution: [`If all the flux were shared, M would be √(${L1} × ${L2}) = ${num(root)} mH.`, `Only ${num(k)} of that is there: M = ${plain(M)} mH.`, `Voltage = M × rate = ${plain(M)} × ${rate} = ${plain(M * rate)} mV.`],
        sense: "The other way around, from the second coil to the first, the same M would hold.",
        proof: () => { const m = solve((q) => (q * q) / (L1 * L2) - k * k, 0, 1e3); return m * rate; },
      });
    },
  },
  {
    id: "transformer", name: "Trading volts for amperes",
    spot: "Two coils sit on one iron core. Turns, volts and amperes of one side are given, and the other side is asked. Or the supply is a battery.",
    teach: [
      "Two people sit on a seesaw with arms of different length. The long arm moves far with little force, and the short one moves a little with great force. Force times way is the same on both sides, because a seesaw makes no energy. A transformer is a seesaw for electricity: volts take the place of the way, and amperes that of the force.",
      "Why do the volts go with the turns? The same changing flux runs through every turn on the core, so each turn gets the same voltage, on both sides. Say it is half a volt for each turn. Then 400 turns have 200 volts, and 20 turns have 10 volts.",
      "The current goes the other way. If the lamp takes 5 amperes at 10 volts, that is 50 watts, and the supply has to give these 50 watts at 200 volts. That takes only a quarter of an ampere. And all of it works only while the flux is changing. On a battery nothing arrives.",
    ],
    plan: [
      "Is the supply changing all the time? With a battery the other side gets nothing.",
      "Volts for each turn: the voltage of one side divided by its turns. It is the same on the other side.",
      "Volts × amperes is the same on both sides, if nothing is lost.",
      "Check: the side with more turns has more volts and fewer amperes.",
    ],
    say: {
      ask: "A transformer turns 230 volts into 2,300. Isn't that energy out of nothing?",
      points: ["More volts do not mean more energy", "Power is volts times amperes", "On the side with ten times the volts there is a tenth of the current", "The power on both sides is the same, or a little less"],
      model: "No, because volts alone are not energy. Power is volts times amperes. On the side with 2,300 volts only a tenth of the current flows, compared with the other side. So the same power comes out that went in, and in reality a little less, since the wire and the iron get warm. It is like a lever: it can trade force for way, but it does no work by itself.",
    },
    step: "Trading volts for amperes",
    before: { lesson: "induction", what: "why the voltage of each turn is the same, and why it needs a change" },
    make: (r, level): Made | null => {
      const V1 = r.pick([12, 24, 48, 110, 120, 200, 230, 240]), n1 = r.pick([200, 300, 400, 500, 600, 800, 1000, 1200, 1500]), ratio = r.pick([1 / 40, 1 / 25, 1 / 20, 1 / 12, 1 / 10, 1 / 8, 1 / 5, 1 / 4, 1 / 2, 2, 3, 4, 5, 10]), n2 = n1 * ratio, V2 = V1 * ratio, steady = r.chance(0.15);
      if (!Number.isInteger(n2) || n2 < 10 || n2 > 6000 || V2 < 1.5 || V2 > 3000) return null;
      const each = V1 / n1, volts = [`Every turn on the core gets the same voltage: ${num(V1)} V / ${num(n1)} turns = ${num(each)} V.`, `The other side has ${num(n2)} turns: ${num(n2)} × ${num(each)} = ${num(V2)} V.`];
      /** Winds on turn after turn. The same flux goes through each one, so each adds the same bit. */
      const wound = (turns: number) => { let sum = 0; for (let i = 0; i < turns; i++) sum += each; return sum; };
      if (steady && level < 3) {
        const E = r.pick([6, 9, 12, 24, 36]), out = E * ratio, when = r.pick(["A minute", "An hour", "Ten seconds"]);
        const V = (x: number) => ({ text: `${num(x)} V`, value: num(x) });
        return {
          question: `A transformer has ${num(n1)} turns on one side and ${num(n2)} on the other. The side with ${num(n1)} turns is connected to a ${E} volt battery. ${when} later you measure the voltage on the other side. What do you find?`,
          right: { ...V(0), why: "The current of the battery is steady by now, and so is the field in the iron. No change, no voltage." },
          wrong: [
            { ...V(out), why: "The ratio of the turns holds only while the field is changing. A battery makes a steady one.", mistake: "steady-or-changing", work: [`${E} × ${num(n2)} / ${num(n1)} = ${num(out)} V`] },
            { ...V(E), why: "The other coil is not connected to the battery at all. Only a changing field could give it a voltage.", mistake: "one-part-only", work: [`${E} V from the battery`] },
            { ...V(E / ratio), why: "The ratio stands on its head here. But with a steady field nothing arrives anyway.", mistake: "upside-down", work: [`${E} × ${num(n1)} / ${num(n2)} = ${num(E / ratio)} V`] },
          ],
          solution: ["The voltage of each turn is the rate at which the flux in the iron changes.", "Right after connecting, the current grows, and there is a voltage on the other side for a moment.", "Now the current is steady. The flux is large, but it does not change, so there are 0 V."],
          sense: "And the battery suffers. Its current is held back only by the resistance of the wire, so it runs down quickly.",
          proof: () => { const field = (t: number) => 1 - Math.exp(-t * 5); return num(round(ratio * E * slope(field, 10), 6)); },
        };
      }
      if (level === 1) {
        const ask = r.chance(0.35);
        return either(r, {
          question: `A transformer has ${num(n1)} turns on the side of the supply, which gives ${V1} V of alternating voltage. ${ask ? `How many turns does the other side need to give ${num(V2)} V?` : `The other side has ${num(n2)} turns. What voltage does it give?`}`,
          right: ask ? { value: n2, why: `Each turn has ${num(each)} V. For ${num(V2)} V that takes ${num(V2)} / ${num(each)} = ${num(n2)} turns.` } : { value: V2, why: `The volts go with the turns: ${V1} × ${num(n2)} / ${num(n1)} = ${num(V2)} V.` },
          wrong: [
            { value: ask ? n1 / ratio : V1 / ratio, why: "The ratio stands on its head. The side with more turns has more volts.", mistake: "upside-down", work: [ask ? `${num(n1)} × ${V1} / ${num(V2)} = ${num(n1 / ratio)}` : `${V1} × ${num(n1)} / ${num(n2)} = ${num(V1 / ratio)} V`] },
            { value: ask ? n1 : V1, why: ask ? "With as many turns it would give the same voltage as the supply." : "The voltage stays the same only if both sides have as many turns.", mistake: "one-part-only", work: [ask ? `${num(n1)} turns` : `${V1} V`] },
            { value: ask ? V2 : each, why: ask ? "That is the voltage. Each turn gives only a part of a volt or a few volts, so find out how many it takes." : "That is the voltage of a single turn. The other side has many of them.", mistake: "stopped-early", work: [ask ? `${num(V2)}` : `${V1} / ${num(n1)} = ${num(each)} V`] },
          ],
          typed: { unit: ask ? "turns" : "V", hint: "How many volts does each turn have? It is the same on both sides." },
          solution: ask ? [volts[0], `To get ${num(V2)} V you need ${num(V2)} / ${num(each)} = ${num(n2)} turns.`] : volts,
          sense: ratio > 1 ? "More turns than on the side of the supply, so more volts." : "Fewer turns than on the side of the supply, so fewer volts.",
          proof: () => { if (!ask) return wound(n2); let k = 0, sum = 0; while (sum < V2 - each / 2) { sum += each; k++; } return k; },
        });
      }
      const I2 = r.pick([0.1, 0.2, 0.5, 1, 1.5, 2, 3, 4, 5, 8, 10, 20]), P = V2 * I2, I1 = P / V1, load = r.pick(["a heater", "a motor", "a string of lamps", "a machine"]);
      if (P < 2 || P > 3000 || I1 > 60) return null;
      if (level === 2) return either(r, {
        question: `A transformer has ${num(n1)} turns on the side of the supply, which gives ${V1} V. The other side has ${num(n2)} turns and feeds ${load} that takes ${many(I2, "ampere")}. What current does the supply give, if nothing is lost?`,
        right: { value: I1, why: `The other side gives ${num(V2)} V × ${num(I2)} A = ${num(P)} W. The supply gives the same power at ${V1} V: ${num(P)} / ${V1} = ${num(I1)} A.` },
        wrong: [
          { value: I2 / ratio, why: "You let the current go with the turns, like the voltage. But volts times amperes must be the same on both sides, so the current goes the other way.", mistake: "both-grow", work: [`${num(I2)} × ${num(n1)} / ${num(n2)} = ${num(I2 / ratio)} A`] },
          { value: I1 * ratio, why: "You used the ratio of the turns twice. Once is enough: the volts go one way, and the amperes the other way by the same factor.", mistake: "wrong-power", work: [`${num(I2)} × (${num(n2)} / ${num(n1)})² = ${num(I1 * ratio)} A`] },
          { value: I2, why: "The current is not the same on both sides. The power is.", mistake: "one-part-only", work: [`${num(I2)} A in, ${num(I2)} A out`] },
          { value: P, why: "That is the power, in watts. Now ask which current brings it at the voltage of the supply.", mistake: "stopped-early", work: [`${num(V2)} × ${num(I2)} = ${num(P)} W`] },
        ],
        typed: { unit: "A", hint: "First the volts on the other side, from the turns. Then the power is the same on both sides." },
        solution: [...volts, `${capital(load)} takes ${num(V2)} × ${num(I2)} = ${num(P)} W.`, `The supply gives the same ${num(P)} W at ${V1} V: ${num(P)} / ${V1} = ${num(I1)} A.`],
        sense: ratio < 1 ? "The side with fewer turns has less voltage and more current. It is wound with thicker wire." : "The side with more turns has more voltage and less current, so its wire can be thin.",
        proof: () => solve((i) => V1 * i - wound(n2) * I2, 0, 1e4),
      });
      if (r.chance(0.5)) {
        const eff = r.pick([80, 84, 85, 88, 90, 92]), n3 = n1 * r.pick([1 / 20, 1 / 10, 1 / 5, 1 / 4]), I3 = r.pick([0.5, 1, 2, 3, 4, 5]), V3 = (V1 * n3) / n1, P3 = V3 * I3, all = P + P3, two = r.chance(0.5), need = (two ? all : P / (eff / 100)) / V1;
        if (!Number.isInteger(n3) || n3 === n2 || n3 < 10 || P3 < 0.15 * P || P3 > 6 * P) return null;
        return either(r, {
          question: two ? `A transformer has ${num(n1)} turns on the side of the supply, which gives ${V1} V. It has two separate coils on the other side: one of ${num(n2)} turns that feeds ${many(I2, "ampere")}, and one of ${num(n3)} turns that feeds ${many(I3, "ampere")}. What current does the supply give, if nothing is lost?` : `A transformer has ${num(n1)} turns on the side of the supply, which gives ${V1} V. The other side has ${num(n2)} turns and feeds ${load} that takes ${many(I2, "ampere")}. Of the power that goes in, ${eff} percent comes out. What current does the supply give?`,
          right: { value: need, why: two ? `The two coils give ${num(P)} W and ${num(P3)} W, together ${num(all)} W. At ${V1} V that is ${num(need)} A.` : `${num(P)} W come out, and that is ${eff} percent of what goes in: ${num(P / (eff / 100))} W. At ${V1} V that is ${num(need)} A.` },
          wrong: two ? [
            { value: I1, why: "That is for the first coil only. The second one takes power from the same core.", mistake: "one-part-only", work: [`${num(P)} / ${V1} = ${num(I1)} A`] },
            { value: I2 + I3, why: "You added the currents. They belong to different voltages, so what adds up is the power.", mistake: "one-part-only", work: [`${num(I2)} + ${num(I3)} = ${num(I2 + I3)} A`] },
            { value: all, why: "That is the power in watts. Now ask which current brings it at the voltage of the supply.", mistake: "stopped-early", work: [`${num(P)} + ${num(P3)} = ${num(all)} W`] },
          ] : [
            { value: I1, why: `You took it that nothing is lost. But only ${eff} percent of what goes in comes out, so more must go in.`, mistake: "one-part-only", work: [`${num(P)} / ${V1} = ${num(I1)} A`] },
            { value: (I1 * eff) / 100, why: `The supply has to give more than comes out, not less. Divide by ${num(eff / 100)}.`, mistake: "upside-down", work: [`${num(I1)} × ${num(eff / 100)} = ${num((I1 * eff) / 100)} A`] },
            { value: I2 / ratio, why: "You let the current go with the turns, like the voltage. The power is what is handed on, so the current goes the other way.", mistake: "both-grow", work: [`${num(I2)} × ${num(n1)} / ${num(n2)} = ${num(I2 / ratio)} A`] },
            { value: P / (eff / 100), why: "That is the power that goes in, in watts. Divide it by the voltage of the supply.", mistake: "stopped-early", work: [`${num(P)} / ${num(eff / 100)} = ${num(P / (eff / 100))} W`] },
          ],
          typed: { unit: "A", hint: two ? "Work out the power of each coil. What adds up on the core is the power." : "Work out what comes out, in watts. Is what goes in more or less than that?" },
          solution: two ? [`Each turn has ${V1} / ${num(n1)} = ${num(each)} V, so the two coils give ${num(V2)} V and ${num(V3)} V.`, `Their powers are ${num(V2)} × ${num(I2)} = ${num(P)} W and ${num(V3)} × ${num(I3)} = ${num(P3)} W.`, `Together that is ${num(all)} W, and all of it comes from the supply.`, `${num(all)} / ${V1} = ${num(need)} A.`] : [...volts, `${num(V2)} × ${num(I2)} = ${num(P)} W come out.`, `That is ${eff} percent of what goes in, so ${num(P)} / ${num(eff / 100)} = ${num(P / (eff / 100))} W go in.`, `${num(P / (eff / 100))} / ${V1} = ${num(need)} A.`],
          sense: two ? "A computer needs several voltages at once, and its transformer has several coils for that." : `The rest, ${num(P / (eff / 100) - P)} W, turns into heat in the wire and the iron. That is why transformers hum and get warm.`,
          proof: () => solve((i) => (two ? V1 * i - wound(n2) * I2 - wound(n3) * I3 : (V1 * i * eff) / 100 - wound(n2) * I2), 0, 1e4),
        });
      }
      const Rl = r.pick([2, 4, 5, 8, 10, 20, 50]), seen = Rl / (ratio * ratio), cur = V1 / seen;
      if (seen < 0.5 || seen > 40000 || cur > 100 || cur < 0.001) return null;
      return either(r, {
        question: `A transformer has ${num(n1)} turns on the side of the supply and ${num(n2)} on the other. There it feeds a heater of ${Rl} ohms. Now take the transformer away and connect a resistor straight to the supply. How many ohms must it have to draw the same current from the supply as before?`,
        right: { value: seen, why: `With 1 V at the supply the heater gets ${num(ratio)} V and takes ${plain(ratio / Rl)} A. The supply then gives ${plain((ratio * ratio) / Rl)} A. So for the supply it looks like ${num(seen)} Ω.` },
        wrong: [
          { value: Rl / ratio, why: "The turns come in twice: once for the voltage, and once more for the current.", mistake: "wrong-power", work: [`${Rl} × ${num(n1)} / ${num(n2)} = ${num(Rl / ratio)} Ω`] },
          { value: Rl, why: "The transformer changes both volts and amperes, so their ratio changes as well.", mistake: "one-part-only", work: [`${Rl} Ω on both sides`] },
          { value: Rl * ratio * ratio, why: "The ratio stands on its head. The side with more turns has more volts and fewer amperes, so it looks like the larger resistance.", mistake: "upside-down", work: [`${Rl} × (${num(n2)} / ${num(n1)})² = ${num(Rl * ratio * ratio)} Ω`] },
        ],
        typed: { unit: "Ω", hint: "Think of 1 volt at the supply. Which voltage and which current does the heater have? Which current does the supply give?" },
        solution: [`Take 1 V at the supply. The heater gets ${num(n2)} / ${num(n1)} = ${num(ratio)} V.`, `It takes ${num(ratio)} / ${Rl} = ${plain(ratio / Rl)} A.`, `The power must be the same on both sides, so the supply gives ${num(ratio)} × ${plain(ratio / Rl)} = ${plain((ratio * ratio) / Rl)} A.`, `1 V that drives ${plain((ratio * ratio) / Rl)} A: that is a resistance of ${num(seen)} Ω.`],
        sense: "In this way a small loudspeaker can be fitted to an amplifier that likes large resistances.",
        proof: () => { const out = wound(n2), power = (out * out) / Rl; return V1 / (power / V1); },
      });
    },
  },
  {
    id: "current-mass", name: "A current with mass",
    spot: "The current in a coil grows, falls or is stopped, and a voltage or a time is asked for. Or a spark jumps when something is switched off.",
    teach: [
      "Push a heavy shopping cart. While you push, it gets faster and faster. Let go, and it rolls on. Try to stop it within a hand's width, and it hurts. Now read the same sentence for a coil: while there is a voltage, the current grows and grows. Take the voltage away, and with no resistance the current goes on. Try to stop it at once, and there is a spark.",
      "The rule is V = L × (rate of change of I), just like F = m a. A coil of 2 henries and a change of 3 amperes in each second need 6 volts. No change needs no voltage, however large the current is.",
      "Real wire also has resistance, and that is like friction. It takes I R, all the time. So a battery of V volts has V − I R left over to make the current grow. At first that is everything. When I R has grown to V nothing is left, and the current stays. The time this takes is about L / R.",
    ],
    see: {
      demo: { plot: "inductor" },
      guess: "With 40 mH and 10 ohms the current gets to 63 percent in 4.0 ms. You want it to be twice as quick. Should you double the resistance or the inductance? And what does each of them do to the current at the end?",
      saw: "Doubling the resistance makes it 2.0 ms, and doubling the inductance makes it 8.0 ms. But look at what the graph shows: the share of the final value. With twice the resistance the final current itself is only half as large. The start is just as steep in amperes per second, because at the start only V / L counts.",
    },
    plan: [
      "Ask whether the current changes. If not, the coil itself needs no voltage. Only its resistance takes I R.",
      "If it changes, find how many amperes in each second. Mind the thousandths of a second.",
      "Voltage of the coil = L × that rate, with L in henries.",
      "With a battery and a resistance: V = I R + L × (rate of change of I).",
      "About how long does it take? L / R.",
    ],
    say: {
      ask: "Why does a big motor make a spark when you pull its plug, while a lamp on the same outlet makes hardly any?",
      points: ["The coils of the motor have a large inductance, so their current acts as if it had much mass", "Pulling the plug tries to stop it in a very short time", "A quick change of a current in a coil makes a high voltage", "That voltage drives the current on through the air. A lamp has hardly any inductance"],
      model: "The current in the coils of the motor is like a heavy cart that is rolling. Pulling the plug tries to stop it within thousandths of a second. Then the coil makes a voltage of L times that quick change, and this can be a thousand volts or more. It pushes the current on through the air, and that is the spark. The current of a lamp has hardly any such mass, so it stops almost quietly.",
    },
    step: "A current with mass",
    before: { lesson: "newtons-laws", what: "F = m a, and why a steady motion needs no force" },
    make: (r, level): Made | null => {
      const [what, amps] = r.pick([["a motor", [1, 2, 3, 4, 5, 6, 8, 10]], ["an electromagnet", [1, 2, 3, 4, 5, 6, 8, 10]], ["a crane magnet", [10, 20, 30, 40, 50]], ["a door magnet", [0.5, 1]], ["a brake magnet", [0.5, 1, 2, 3]], ["a large relay", [0.5, 1]]] as const);
      if (level === 1) {
        const L = r.pick([0.05, 0.1, 0.2, 0.25, 0.4, 0.5, 0.8, 1.5, 2, 3, 5]), rate = r.pick([2, 3, 4, 5, 8, 10, 20, 30, 40, 50]), V = L * rate, kind = r.pick([0, 1, 1, 2, 2]);
        if (kind === 0) {
          const I = r.pick([2, 3, 5, 10, 20, 50, 100, 300]), U = (x: number) => ({ text: `${num(x)} V`, value: num(x) });
          return {
            question: `A coil of ${num(L)} H is made of a metal that has no resistance at all when it is cold. A current of ${I} A runs around in it and stays the same. Which voltage does it take to keep it going?`,
            right: { ...U(0), why: "The current does not change, so the coil needs nothing. And without resistance the wire needs nothing either." },
            wrong: [
              { ...U(L * I), why: "You multiplied by the current. L goes with the change of the current, in amperes per second, and here that is zero.", mistake: "steady-or-changing", work: [`${num(L)} × ${I} = ${num(L * I)} V`] },
              { ...U(I / L), why: "A coil does not hold back a steady current. Only a resistance does, and here there is none.", mistake: "coil-is-resistor", work: [`${I} / ${num(L)} = ${num(I / L)} V`] },
            ],
            solution: ["Two things can need a voltage: a resistance, with I R, and a coil whose current changes, with L × (rate of change of I).", "There is no resistance, so I R = 0.", "The current stays the same, so its rate of change is zero as well. That makes 0 V."],
            sense: "A cart without friction rolls on without a push. The magnets of hospital scanners work like this for years.",
            proof: () => { const current = () => I, wire = 0; return num(L * slope(current, 5) + I * wire); },
          };
        }
        const askL = kind === 2;
        return either(r, {
          question: askL ? `The current in a coil grows evenly by ${rate} amperes in each second, and for that ${num(V)} V are needed. The resistance of the wire can be left out. What is the inductance of the coil?` : `A coil of ${num(L)} H has hardly any resistance. Its current is to grow evenly by ${rate} amperes in each second. What voltage does that take?`,
          right: askL ? { value: L, why: `L = V / (rate of change of I) = ${num(V)} / ${rate} = ${num(L)} H.` } : { value: V, why: `V = L × (rate of change of I) = ${num(L)} × ${rate} = ${num(V)} V.` },
          wrong: askL ? [
            { value: V * rate, why: "You multiplied. But if a small voltage makes the current grow quickly, the coil must be a light one.", mistake: "upside-down", work: [`${num(V)} × ${rate} = ${num(V * rate)}`] },
            { value: rate / V, why: "The fraction is upside down. A henry is a volt for each ampere per second.", mistake: "upside-down", work: [`${rate} / ${num(V)} = ${num(rate / V)}`] },
          ] : [
            { value: rate / L, why: "You divided by L. But a coil with more inductance needs more voltage for the same change.", mistake: "upside-down", work: [`${rate} / ${num(L)} = ${num(rate / L)}`] },
            { value: L / rate, why: "The fraction does not fit. More change must need more voltage.", mistake: "upside-down", work: [`${num(L)} / ${rate} = ${num(L / rate)}`] },
          ],
          typed: { unit: askL ? "H" : "V", hint: "V = L × (rate of change of I), just like F = m a." },
          solution: ["For a coil the voltage plays the part of the force, L that of the mass, and the growing of the current that of the acceleration.", askL ? `L = ${num(V)} / ${rate} = ${num(L)} H.` : `V = L × rate = ${num(L)} × ${rate} = ${num(V)} V.`],
          sense: `After ten seconds the current would be ${rate * 10} A. The voltage would still be the same ${num(V)} V.`,
          // Add up the current bit by bit under that voltage, and see whether a second gives the right gain.
          proof: () => { const gain = (l: number, v: number) => { let i = 0; for (let n = 0; n < 1000; n++) i += (v / l) * 0.001; return i; }; return askL ? solve((l) => rate - gain(l, V), 1e-3, 1e3) : solve((v) => gain(L, v) - rate, 0, 1e4); },
        });
      }
      if (level === 2) {
        const L = r.pick([0.05, 0.1, 0.2, 0.3, 0.4, 0.5, 0.8, 1, 1.5, 2]), I = r.pick<number>(amps);
        if (r.chance(0.6)) {
          const ms = r.pick([0.5, 1, 2, 4, 5, 8, 10, 20]), V = (L * I) / (ms / 1000);
          if (V < 40 || V > 6000) return null;
          return either(r, {
            question: `The coil in ${what} has ${num(L)} H and carries ${num(I)} A. When it is switched off, the current falls to zero within ${num(ms)} ${ms === 1 ? "thousandth" : "thousandths"} of a second. How large is the voltage that the coil makes, on average?`,
            right: { value: V, why: `The current changes by ${num(I)} A in ${plain(ms / 1000)} s. That is ${num(I / (ms / 1000))} amperes per second, and ${num(L)} × ${num(I / (ms / 1000))} = ${num(V)} V.` },
            wrong: [
              { value: L * I, why: "You multiplied by the current itself. What counts is how fast it changes, so the short time is still missing.", mistake: "steady-or-changing", work: [`${num(L)} × ${num(I)} = ${num(L * I)}`] },
              { value: V / 1000, why: "The time went in as plain milliseconds. The formula wants seconds.", mistake: "units-slipped", work: [`${num(L)} × ${num(I)} / ${num(ms)} = ${num(V / 1000)}`] },
              { value: L * I * ms, why: "You multiplied by the time. A quicker stop must give a higher voltage, not a lower one.", mistake: "upside-down", work: [`${num(L)} × ${num(I)} × ${num(ms)} = ${num(L * I * ms)}`] },
            ],
            typed: { unit: "V", hint: "How many amperes in each second does the current lose at this pace? A thousandth of a second is 0.001 s." },
            solution: [`The current falls by ${num(I)} A in ${plain(ms / 1000)} s.`, `At this pace it would lose ${num(I)} / ${plain(ms / 1000)} = ${num(I / (ms / 1000))} A in a full second.`, `V = L × rate = ${num(L)} × ${num(I / (ms / 1000))} = ${num(V)} V.`],
            sense: V > 1000 ? "Across a tiny gap this is enough for a spark. That is what you see at the switch." : "Without a sudden stop the coil would never show such a voltage.",
            proof: () => { const T = ms / 1000; return area((t) => -L * slope((s) => I * (1 - (s / T) ** 2), t, T * 1e-5), 0, T) / T; },
          });
        }
        const V = r.pick([6, 9, 12, 24]), R = r.pick([0.5, 1, 1.5, 2, 3, 4]);
        if (r.chance(0.5)) return L / R < 0.08 ? null : either(r, {
          question: `The coil in ${what} has ${num(L)} H, and its wire has a resistance of ${ohms(R)}. It carries a steady current of ${num(I)} A. What voltage does that take?`,
          right: { value: I * R, why: `The current is steady, so the inductance needs nothing. Only the wire takes I R = ${num(I)} × ${num(R)} = ${num(I * R)} V.` },
          wrong: [
            { value: I * L, why: "You multiplied by L. But L goes with the change of the current, and this one is steady.", mistake: "steady-or-changing", work: [`${num(I)} × ${num(L)} = ${num(I * L)} V`] },
            { value: I * (R + L), why: "You added L to the resistance, as if the coil were a second resistor. It holds back only changes.", mistake: "coil-is-resistor", work: [`${num(I)} × (${num(R)} + ${num(L)}) = ${num(I * (R + L))} V`] },
            { value: I / R, why: "You divided. More resistance needs more voltage for the same current.", mistake: "upside-down", work: [`${num(I)} / ${num(R)} = ${num(I / R)}`] },
          ],
          typed: { unit: "V", hint: "Which of the two, L or R, has anything to say when the current is steady?" },
          solution: ["The full rule is V = I R + L × (rate of change of I).", "The current is steady, so its rate of change is zero, and the second part is zero.", `What is left is I R = ${num(I)} × ${num(R)} = ${num(I * R)} V.`],
          sense: "A cart on a level road needs a push only against the friction, once it is rolling.",
          proof: () => { let i = 0; const feed = I * R, dt = L / R / 500; for (let n = 0; n < 20000; n++) i += ((feed - i * R) / L) * dt; return i * R; },
        });
        const J = r.pick([0.5, 1, 1.5, 2, 3, 4, 5, 6]), t = (L * J) / V;
        return either(r, {
          question: `A ${V} volt battery is connected to a coil of ${num(L)} H with hardly any resistance. How many seconds does it take until ${many(J, "ampere")} flow${J === 1 ? "s" : ""}?`,
          right: { value: t, why: `The current grows by V / L = ${V} / ${num(L)} = ${num(V / L)} A in each second. So ${num(J)} A take ${num(J)} / ${num(V / L)} = ${num(t)} s.` },
          wrong: [
            { value: V / L, why: "That is how many amperes are added in each second. Now ask how long it takes to get to the current.", mistake: "stopped-early", work: [`${V} / ${num(L)} = ${num(V / L)}`] },
            { value: 1 / t, why: "The fraction is upside down. A heavier coil must take longer.", mistake: "upside-down", work: [`${V} / (${num(L)} × ${num(J)}) = ${num(1 / t)}`] },
            { value: J / V, why: "The inductance is missing. It says how slowly the current gets going.", mistake: "one-part-only", work: [`${num(J)} / ${V} = ${num(J / V)}`] },
          ],
          typed: { unit: "s", hint: "How many amperes does the battery add in each second? V = L × that." },
          solution: [`V = L × rate, so the current grows by ${V} / ${num(L)} = ${num(V / L)} A in each second.`, "Without resistance nothing changes about that. It grows evenly.", `To get to ${num(J)} A takes ${num(J)} / ${num(V / L)} = ${num(t)} s.`],
          sense: "It is like a cart under a steady push: the speed grows evenly, as long as there is no friction.",
          proof: () => { let i = 0, n = 0; const dt = t / 5000; while (i < J) { i += (V / L) * dt; n++; } return n * dt; },
        });
      }
      const V = r.pick([6, 9, 12, 24, 36]), R = r.pick([0.5, 1, 1.5, 2, 3, 4, 5, 6]), L = r.pick([0.02, 0.05, 0.1, 0.2, 0.3, 0.5, 0.8]), end = V / R, share = r.pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8]), I = end * share, rate = (V - I * R) / L, start = `A ${V} volt battery is connected to a coil of ${num(L)} H whose wire has ${ohms(R)}.`;
      /** Lets the current grow in small steps, and calls out at a given time or a given current. */
      const grow = (stop: (i: number, t: number) => boolean) => { let i = 0, time = 0; const dt = L / R / 20000; while (!stop(i, time)) { const half = i + (((V - i * R) / L) * dt) / 2; i += ((V - half * R) / L) * dt; time += dt; } return { i, time }; };
      if (r.chance(0.5)) return either(r, {
        question: `${start} At one moment the current has grown to ${num(I)} A. At what rate is it growing just then, in amperes per second?`,
        right: { value: rate, why: `The wire takes ${num(I)} × ${num(R)} = ${num(I * R)} V. The other ${num(V - I * R)} V make the current grow: ${num(V - I * R)} / ${num(L)} = ${num(rate)} A/s.` },
        wrong: [
          { value: V / L, why: "That was the rate in the first moment, when no current was flowing yet. Now the resistance takes a part of the voltage.", mistake: "one-part-only", work: [`${V} / ${num(L)} = ${num(V / L)}`] },
          { value: (I * R) / L, why: "You used the part of the voltage that the resistance takes. What is left over makes the current grow.", mistake: "coil-is-resistor", work: [`${num(I * R)} / ${num(L)} = ${num((I * R) / L)}`] },
          { value: V - I * R, why: "That is the voltage left for the coil. Divide it by L to get the rate.", mistake: "stopped-early", work: [`${V} − ${num(I * R)} = ${num(V - I * R)} V`] },
          { value: 0, why: "It would be zero only at the end, when the resistance takes the whole voltage. Here there is some left.", mistake: "steady-or-changing", work: ["The battery is steady, so the current is steady"] },
        ],
        typed: { unit: "A/s", hint: "Share out the voltage: what does the resistance take at this current, and what is left for the coil?" },
        solution: ["The voltage of the battery goes to two places: V = I R + L × (rate of change of I).", `At this moment the resistance takes ${num(I)} × ${num(R)} = ${num(I * R)} V.`, `For the coil ${V} − ${num(I * R)} = ${num(V - I * R)} V are left.`, `The rate is ${num(V - I * R)} / ${num(L)} = ${num(rate)} A/s.`],
        sense: `At the start it was ${num(V / L)} A/s, and at the end, with ${num(end)} A, it will be zero.`,
        proof: () => { const a = grow((i) => i >= I), b = grow((_i, t) => t >= a.time * 1.001 + 1e-9); return (b.i - a.i) / (b.time - a.time); },
      });
      const tau = (L / R) * 1000;
      return either(r, {
        question: `${start} The current climbs and levels off. How many thousandths of a second does it take to get to 63 percent of its final value?`,
        right: { value: tau, why: `That is the time L / R = ${num(L)} / ${num(R)} = ${num(L / R)} s, or ${num(tau)} thousandths. The voltage of the battery does not come in.` },
        wrong: [
          { value: L * R * 1000, why: "You multiplied. But more resistance makes it settle sooner, because the final current is smaller.", mistake: "upside-down", work: [`${num(L)} × ${num(R)} = ${num(L * R)}`] },
          { value: (L / V) * 1000, why: "You divided by the voltage. A stronger battery makes the current grow faster, but it also has farther to go, and that cancels.", mistake: "one-part-only", work: [`${num(L)} / ${V} = ${num(L / V)} s`] },
          { value: L / R, why: "That is in seconds. The question asks for thousandths.", mistake: "units-slipped", work: [`${num(L)} / ${num(R)} = ${num(L / R)} s`] },
          { value: tau * 0.63, why: "At its first pace the current would be done after L / R. But it gets slower on the way, and after this time it has just made 63 percent.", mistake: "one-part-only", work: [`0.63 × ${num(tau)} = ${num(tau * 0.63)}`] },
        ],
        typed: { unit: "ms", hint: "A heavy coil is slow, and a large resistance settles it sooner. Which fraction of L and R does that?" },
        solution: [`In the first moment the current grows at V / L = ${num(V / L)} A/s, and it is on its way to V / R = ${num(end)} A.`, `At that pace it would be there after ${num(end)} / ${num(V / L)} = ${num(L / R)} s. That is just L / R, and the voltage has dropped out.`, "In truth it slows down on the way, because the resistance takes more and more of the voltage. After this time it has made 63 percent.", `So the time is ${num(L)} / ${num(R)} = ${num(L / R)} s = ${num(tau)} thousandths of a second.`],
        sense: "After five times as long it is within one percent of the end.",
        proof: () => grow((i) => i >= end * (1 - Math.exp(-1))).time * 1000,
      });
    },
  },
  {
    id: "field-energy", name: "The energy in the field",
    spot: "You are asked what it costs to start a current, how much energy a field holds, or which way two coils push each other.",
    teach: [
      "Fill a bath through a hole in its bottom. The first liters go in easily, and the last ones have to be pushed in against all the water above. Starting a current is like that. The first ampere is nearly free, and the last one is expensive. On average you pay half of the last price. That is where the ½ in ½ L I² comes from.",
      "The energy sits where the field is: ½ B² / (1.257 millionths) joules in each cubic meter, which is the same as ½ ε₀ c² B². So 1 tesla holds about 398,000 joules in a cubic meter. Half the field holds only a quarter of that. For a field that is not even, add it up room by room. In a cable that gives ln(b/a).",
      "Two coils hold ½ L₁ I₁² + ½ L₂ I₂², and M I₁ I₂ on top, or less by that if they work against each other. Move them while both supplies keep the currents steady, and the supplies pay 2 I₁ I₂ ΔM. Half of it goes into the field, and the other half pushes the coils. So the force is I₁ I₂ × (slope of M), toward where M grows.",
    ],
    see: {
      demo: { plot: "wire" },
      guess: "Around a wire with 3 A the field is 60 microtesla at 1 cm. Read it off at 2 cm. How does the energy in each cubic meter compare at these two places: half as much, or less?",
      saw: "At 2 cm there are 30 microtesla, half as much. The energy goes with the square, so each cubic meter there holds a quarter. But a thin tube around the wire has twice the room at 2 cm, so it holds half as much as one at 1 cm. This falling off with 1/r is what adds up to the ln(b/a) of the cable.",
    },
    plan: [
      "Energy of a current: ½ L I². The current is squared, and L is in henries.",
      "Energy in each cubic meter: ½ B² divided by 1.257 millionths. Times the volume in cubic meters.",
      "Two coils: add M I₁ I₂ if they help each other, take it away if not.",
      "For a force with steady currents: I₁ I₂ × (change of M for each meter). It points to where M grows.",
    ],
    say: {
      ask: "Where does the energy of a spark come from, when you switch off a coil and the battery is already disconnected?",
      points: ["Starting the current cost energy, ½ L I²", "This energy was not lost. It sits in the magnetic field", "When the current stops, the field disappears", "Its energy has to go somewhere, and it goes into the spark"],
      model: "When the current was started, the battery had to work against the voltage of the growing field. That work, ½ L I², was stored in the field, in the space in and around the coil. When I cut the wire, the current ends and the field collapses. Its energy cannot vanish. It drives the current on through the air for a moment, and there it turns into light and heat.",
    },
    step: "Energy in the field",
    before: { lesson: "electric-energy", what: "that a field holds energy, spread out over space" },
    make: (r, level): Made | null => {
      const density = (B: number) => (B * B) / 2 / MU, joule = (u: number): [number, string] => (u >= 1e6 ? [1e6, "MJ"] : u >= 1e4 ? [1e3, "kJ"] : [1, "J"]);
      const names: Record<string, string> = { MJ: "millions of joules", kJ: "thousands of joules", J: "joules" };
      /** Brings a current up in small steps and adds up what the supply pays: voltage × current × time. */
      const pays = (L: number, I: number) => { let sum = 0; for (let i = 0; i < 2000; i++) sum += L * ((i + 0.5) / 2000) * I * (I / 2000); return sum; };
      if (level === 1) {
        const L = r.pick([0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 4]), I = r.pick([0.5, 2, 3, 4, 5, 6, 8, 10, 20, 30]), U = (L * I * I) / 2;
        if (r.chance(0.6)) return either(r, {
          question: `A coil of ${num(L)} H carries ${num(I)} A. How much energy is in its field, in joules?`,
          right: { value: U, why: `½ L I² = ½ × ${num(L)} × ${num(I)}² = ${plain(U)} J.` },
          wrong: [
            { value: 2 * U, why: "The half is missing. The first bit of current costs nearly nothing, and only the last bit the full price.", mistake: "end-for-average", work: [`${num(L)} × ${num(I)}² = ${plain(2 * U)}`] },
            { value: (L * I) / 2, why: "The current has to be squared. Twice the current costs four times the energy.", mistake: "wrong-power", work: [`½ × ${num(L)} × ${num(I)} = ${plain((L * I) / 2)}`] },
            { value: (L * L * I) / 2, why: "The square belongs to the current, not to L.", mistake: "wrong-power", work: [`½ × ${num(L)}² × ${num(I)} = ${plain((L * L * I) / 2)}`] },
          ],
          typed: { unit: "J", hint: "It is built like ½ m v², with L for the mass and I for the speed." },
          solution: ["Starting a current is like getting a cart up to speed: ½ L I², like ½ m v².", `${num(I)}² = ${num(I * I)}, and ½ × ${num(L)} × ${num(I * I)} = ${plain(U)} J.`],
          sense: U > 1 ? `That would lift 1 kg by ${num(U / g)} m.` : "That is little, but enough for a small spark at the switch.",
          proof: () => pays(L, I),
        });
        const [where, fields] = r.pick([["The gap of an iron magnet", [0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.4]], ["The inside of a research magnet", [2, 2.5, 4, 5, 6, 7, 8, 9]], ["The magnet of a hospital scanner", [0.5, 1, 1.2, 3]], ["The inside of a long coil", [0.02, 0.05, 0.1, 0.2, 0.3]]] as const), B = r.pick<number>(fields), u = density(B), [k, unit] = joule(u);
        return either(r, {
          question: `${where} holds a field of ${num(B)} tesla. How much energy is in each cubic meter of it, in ${names[unit]}? Take 1/(ε₀ c²) as ${MU_TEXT}.`,
          right: { value: u / k, why: `½ × ${num(B)}² / (${MU_TEXT}) = ${plain(u)} J, or ${num(u / k)} ${unit}.` },
          wrong: [
            { value: (2 * u) / k, why: "The half is missing. It comes in because the field is built up from zero.", mistake: "end-for-average", work: [`${num(B)}² / (${MU_TEXT}) = ${plain(2 * u)} J`] },
            { value: B / 2 / MU / k, why: "The field has to be squared. Twice the field holds four times the energy.", mistake: "wrong-power", work: [`½ × ${num(B)} / (${MU_TEXT}) = ${plain(B / 2 / MU)} J`] },
            { value: (B * B) / 2, why: "That is only ½ B². It still has to be divided by the 1.257 millionths.", mistake: "stopped-early", work: [`½ × ${num(B)}² = ${num((B * B) / 2)}`] },
          ],
          typed: { unit, hint: "½ ε₀ c² B². Since 1/(ε₀ c²) is 1.257 millionths, divide ½ B² by that." },
          solution: [`½ B² = ½ × ${num(B)}² = ${num((B * B) / 2)}.`, `Divided by ${MU_TEXT} that is ${plain(u)} J in each cubic meter${k === 1 ? "" : `, which is ${num(u / k)} ${unit}`}.`],
          sense: "For comparison: a liter of gasoline holds about 32 million joules.",
          // Take a real coil with this field, work out ½ L I², and share it among its cubic meters.
          proof: () => { const N = 700, l = 1.3, S = 0.02, I2 = (B * l) / (MU * N); return pays((MU * N * N * S) / l, I2) / (S * l) / k; },
        });
      }
      if (level === 2) {
        if (r.chance(0.55)) {
          const [where, fields, spaces] = r.pick([["A magnet in a laboratory", [0.5, 1, 1.5, 2], [1, 2, 5, 10]], ["A small research magnet", [3, 4, 5, 7, 9], [1, 2, 5, 10, 50]], ["The magnet of a hospital scanner", [0.5, 1, 1.5, 3], [1500, 2000, 3000]], ["A large research magnet", [2, 3, 4, 5], [200, 500, 1000, 2000]], ["A magnet for storing energy", [2, 3, 4, 5], [100, 200, 500, 2000]]] as const);
          const B = r.pick<number>(fields), liters = r.pick<number>(spaces), U = (density(B) * liters) / 1000, [k, unit] = joule(U);
          return either(r, {
            question: `${where} has a field of ${num(B)} tesla in a space of ${num(liters)} ${liters === 1 ? "liter" : "liters"}, without any iron in it. How much energy is in this field, in ${names[unit]}? Take 1/(ε₀ c²) as ${MU_TEXT}.`,
            right: { value: U / k, why: `Each cubic meter holds ½ × ${num(B)}² / (${MU_TEXT}) = ${plain(density(B))} J. Times ${num(liters / 1000)} m³ that is ${plain(U)} J.` },
            wrong: [
              { value: (2 * U) / k, why: "The half is missing: ½ ε₀ c² B². The field is built up from zero.", mistake: "end-for-average", work: [`${plain(2 * density(B))} × ${num(liters / 1000)} = ${plain(2 * U)} J`] },
              { value: U / B / k, why: "The field has to be squared.", mistake: "wrong-power", work: [`½ × ${num(B)} / (${MU_TEXT}) × ${num(liters / 1000)} = ${plain(U / B)} J`] },
              { value: density(B) / k, why: `That is for one cubic meter. Here ${liters < 1000 ? `it is only ${num(liters / 1000)} of one` : `there are ${num(liters / 1000)} of them`}.`, mistake: "one-part-only", work: [`${plain(density(B))} J`] },
              { value: (U * 1000) / k, why: "A liter is a thousandth of a cubic meter, not a cubic meter.", mistake: "units-slipped", work: [`${plain(density(B))} × ${num(liters)} = ${plain(U * 1000)} J`] },
            ],
            typed: { unit, hint: "First the energy in one cubic meter. Then how many cubic meters are there? A cubic meter has 1,000 liters." },
            solution: [`In each cubic meter: ½ B² / (${MU_TEXT}) = ${plain(density(B))} J.`, `The space is ${num(liters)} ${liters === 1 ? "liter" : "liters"} = ${num(liters / 1000)} m³.`, `Together ${plain(density(B))} × ${num(liters / 1000)} = ${plain(U)} J${k === 1 ? "" : `, which is ${num(U / k)} ${unit}`}.`],
            sense: U < 5000 ? `That would lift 10 kg by ${num(U / g / 10)} m.` : `Such a magnet has to be switched off slowly. All of these ${num(U / k)} ${unit} must go somewhere.`,
            proof: () => { const l = 1, S = liters / 1000, N = 500, I = (B * l) / (MU * N); return pays((MU * N * N * S) / l, I) / k; },
          });
        }
        const L = r.pick([0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5]), I = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), U = round((L * I * I) / 2, 5);
        return either(r, {
          question: `A coil of ${num(L)} H is to store ${plain(U)} J in its field. What current does it need?`,
          right: { value: I, why: `½ L I² = ${plain(U)}, so I² = 2 × ${plain(U)} / ${num(L)} = ${num(I * I)}, and I = ${I} A.` },
          wrong: [
            { value: Math.sqrt(U / L), why: "The ½ was left out. Solve ½ L I² for I².", mistake: "end-for-average", work: [`√(${plain(U)} / ${num(L)}) = ${num(Math.sqrt(U / L))}`] },
            { value: I * I, why: "That is the square of the current. The root is still missing.", mistake: "stopped-early", work: [`2 × ${plain(U)} / ${num(L)} = ${num(I * I)}`] },
            { value: I * L, why: "You multiplied by L. But a coil with more inductance holds the same energy with less current.", mistake: "upside-down", work: [`√(2 × ${plain(U)} × ${num(L)}) = ${num(I * L)}`] },
            { value: U / L, why: "The energy goes with the square of the current. Here it was taken as if it went evenly.", mistake: "wrong-power", work: [`${plain(U)} / ${num(L)} = ${num(U / L)}`] },
          ],
          typed: { unit: "A", hint: "Solve ½ L I² for I². Then take the root." },
          solution: [`½ L I² = ${plain(U)} J.`, `So I² = 2 × ${plain(U)} / ${num(L)} = ${num(I * I)}.`, `The root is ${I} A.`],
          sense: `With twice this current it would hold four times as much, ${num(4 * U)} J.`,
          proof: () => solve((i) => pays(L, i) - U, 0, 1000),
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const a = r.pick([0.4, 0.5, 0.8, 1, 1.2, 1.5]), times = r.pick([2, 2.5, 3, 3.5, 4, 5, 6, 8]), b = round(a * times, 4), long = r.pick([2, 5, 10, 20, 50, 100]), each = (MU * Math.log(times)) / (2 * Math.PI), L = each * long * 1e6;
        return either(r, {
          question: `A cable has an inner wire with a radius of ${num(a)} mm and an outer tube with a radius of ${num(b)} mm. The current runs out along the skin of the wire and back along the tube. What is the inductance of ${long} m of it, in microhenries? Take 1/(ε₀ c²) as ${MU_TEXT}.`,
          right: { value: L, why: `For each meter it is ${MU_TEXT} × ln(${num(times)}) / (2π) = ${plain(each)} H. Times ${long} m that is ${num(L)} µH.` },
          wrong: [
            { value: L * 2 * Math.PI, why: "The 2π is missing. The field at a distance r is spread over a circle 2π r long.", mistake: "one-part-only", work: [`${MU_TEXT} × ${num(Math.log(times))} × ${long} = ${plain(L * 2 * Math.PI * 1e-6)} H`] },
            { value: (L * times) / Math.log(times), why: "You used b/a itself. Adding up all the thin tubes with Δr / r gives its natural logarithm.", mistake: "wrong-power", work: [`${MU_TEXT} × ${num(times)} × ${long} / (2π) = ${plain((L * times * 1e-6) / Math.log(times))} H`] },
            { value: L / long, why: "That is for a single meter.", mistake: "stopped-early", work: [`${plain(each)} H for each meter`] },
          ],
          typed: { unit: "µH", hint: "L for each meter = ln(b/a) / (2π ε₀ c²). A microhenry is a millionth of a henry." },
          solution: [`Between wire and tube the field is I / (2π ε₀ c² r). The energy in thin tubes of thickness Δr goes with Δr / r, and all of them add up to ln(b/a).`, `Compared with ½ L I², each meter has L = ln(b/a) / (2π ε₀ c²).`, `b/a = ${num(b)} / ${num(a)} = ${num(times)}, and ln ${num(times)} = ${num(Math.log(times))}.`, `${MU_TEXT} × ${num(Math.log(times))} / 6.283 = ${plain(each)} H for each meter, and for ${long} m ${num(L)} µH.`],
          sense: "Only the ratio of the two radii counts. A cable twice as thick in all its parts has the same inductance.",
          // Add up the energy of the field between wire and tube for 1 A, and compare with ½ L I².
          proof: () => { const u = area((x) => ((MU / (2 * Math.PI * x)) ** 2 / 2 / MU) * 2 * Math.PI * x, a / 1000, b / 1000, 20000); return 2 * u * long * 1e6; },
        });
      }
      if (kind === 1) {
        const L1 = r.pick([2, 4, 5, 8, 10]), L2 = r.pick([2, 4, 5, 8, 10]), M = r.pick([1, 1.5, 2, 3, 4]), I1 = r.pick([2, 3, 4, 5, 6, 10]), I2 = r.pick([2, 3, 4, 5, 6, 8]), helps = r.chance(0.5), alone = (L1 * I1 * I1 + L2 * I2 * I2) / 2, both = M * I1 * I2, U = alone + (helps ? both : -both);
        if (M * M >= 0.8 * L1 * L2 || both < 0.12 * alone || U < 0.1 * alone) return null;
        return either(r, {
          question: `Two coils of ${L1} and ${L2} mH lie close together, with M = ${num(M)} mH. The first one carries ${I1} A and the second ${I2} A, and their fields ${helps ? "point the same way" : "point against each other"}. How much energy is in the whole field, in thousandths of a joule?`,
          right: { value: U, why: `Alone they hold ${num((L1 * I1 * I1) / 2)} and ${num((L2 * I2 * I2) / 2)} mJ. Together there ${helps ? "is" : "are"} M I₁ I₂ = ${num(both)} mJ ${helps ? "more" : "less"}: ${plain(U)} mJ.` },
          wrong: [
            { value: alone, why: "You added what each coil holds alone. But their fields lie on top of each other, and the energy goes with the square of the sum.", mistake: "one-part-only", work: [`${num((L1 * I1 * I1) / 2)} + ${num((L2 * I2 * I2) / 2)} = ${num(alone)}`] },
            { value: helps ? alone - both : alone + both, why: helps ? "The fields help each other here. So the field is stronger, and there is more energy, not less." : "The fields work against each other here. So the field is weaker, and there is less energy, not more.", mistake: "upside-down", work: [`${num(alone)} ${helps ? "−" : "+"} ${num(both)} = ${num(helps ? alone - both : alone + both)}`] },
            { value: alone + (helps ? both / 2 : -both / 2), why: "There is no half in front of M I₁ I₂. The full current I₁ is there all the time while I₂ grows.", mistake: "steady-or-changing", work: [`½ × ${num(both)} = ${num(both / 2)}`, `${num(alone)} ${helps ? "+" : "−"} ${num(both / 2)} = ${plain(alone + (helps ? both / 2 : -both / 2))}`] },
            { value: 2 * alone + (helps ? both : -both), why: "The halves in ½ L I² are missing.", mistake: "end-for-average", work: [`${num(L1 * I1 * I1)} + ${num(L2 * I2 * I2)} ${helps ? "+" : "−"} ${num(both)} = ${plain(2 * alone + (helps ? both : -both))}`] },
          ],
          typed: { unit: "mJ", hint: "U = ½ L₁ I₁² + ½ L₂ I₂² + M I₁ I₂. What sign has the last part here?" },
          solution: [`First coil: ½ × ${L1} × ${I1}² = ${num((L1 * I1 * I1) / 2)} mJ. Second: ½ × ${L2} × ${I2}² = ${num((L2 * I2 * I2) / 2)} mJ.`, `The part of both together: M I₁ I₂ = ${num(M)} × ${I1} × ${I2} = ${num(both)} mJ.`, helps ? "The fields point the same way, so the total field is stronger. This part is added." : "The fields point against each other, so the total field is weaker. This part is taken away.", `${num(alone)} ${helps ? "+" : "−"} ${num(both)} = ${plain(U)} mJ.`],
          sense: "It is never below zero, whatever the currents are, because M can never be larger than √(L₁ L₂).",
          // Switch on the first, then the second, and add up what both supplies pay in small steps.
          proof: () => { const s = helps ? 1 : -1, n = 2000; let sum = pays(L1, I1); for (let i = 0; i < n; i++) { const now = (I2 * (i + 0.5)) / n, step = I2 / n; sum += L2 * step * now + s * M * step * I1; } return sum; },
        });
      }
      const from = r.pick([1, 2, 3, 4, 5, 6, 8]), drop = r.pick([0.5, 1, 1.5, 2, 3, 4, 5]), cm = r.pick([1, 2, 4, 5]), I1 = r.pick([2, 3, 4, 5, 6, 8, 10]), I2 = r.pick([2, 3, 5, 6, 8, 10, 12]), F = (I1 * I2 * drop * 1e-3) / (cm / 100);
      if (drop >= from * 5 || F < 0.05 || F > 60) return null;
      return either(r, {
        question: `Two coils face each other and carry steady currents of ${I1} A and ${I2} A, the same way around. When they are moved ${cm} cm closer, their mutual inductance grows evenly by ${num(drop)} mH. With what force do they attract each other there?`,
        right: { value: F, why: `Force = I₁ I₂ × (slope of M) = ${I1} × ${I2} × ${plain(drop / 1000)} / ${num(cm / 100)} = ${num(F)} N.` },
        wrong: [
          { value: 2 * F, why: "The supplies do pay 2 I₁ I₂ ΔM. But half of that goes into the field, and only the other half pushes the coils.", mistake: "forgot-the-supply", work: [`2 × ${I1} × ${I2} × ${plain(drop / 1000)} / ${num(cm / 100)} = ${num(2 * F)} N`] },
          { value: F * (cm / 100), why: "That is the work on the way, in joules. Divide it by the way to get the force.", mistake: "stopped-early", work: [`${I1} × ${I2} × ${plain(drop / 1000)} = ${num(F * (cm / 100))}`] },
          { value: F / 100, why: "The centimeters went in as they were. The formula wants meters.", mistake: "units-slipped", work: [`${I1} × ${I2} × ${plain(drop / 1000)} / ${cm} = ${num(F / 100)}`] },
        ],
        typed: { unit: "N", hint: "Force = I₁ I₂ × (how much M grows for each meter)." },
        solution: [`M grows by ${num(drop)} mH = ${plain(drop / 1000)} H on ${num(cm / 100)} m. Its slope is ${plain(drop / 1000)} / ${num(cm / 100)} = ${num(drop / 1000 / (cm / 100))} H for each meter.`, `The force is I₁ I₂ times this slope: ${I1} × ${I2} × ${num(drop / 1000 / (cm / 100))} = ${num(F)} N.`, "It points to where M grows, and that is closer together. So they attract each other."],
        sense: "Turn one of the currents around, and the force turns around too. Then they push each other apart.",
        // Keep the books: what both supplies pay on a small step, less what the field takes in, is the work of the force.
        proof: () => { const step = 1e-4, dM = (drop / 1000 / (cm / 100)) * step, paid = I1 * (dM * I2) + I2 * (dM * I1), field = (m: number) => m * I1 * I2, stored = field((from + 1) / 1000 + dM) - field((from + 1) / 1000); return (paid - stored) / step; },
      });
    },
  },
];

export const coach: LessonCoach = {
  lesson: "inductance", mistakes, ideas,
  questions: {
    // The sliding bar: 0.2 m, 3 m/s, 0.5 tesla, 0.1 ohm. What force must you pull with?
    is6o23: {
      idea: "sliding-bar", level: 2,
      typed: [
        { value: 3, why: "3 is the current, in amperes. One step is left: the push of the field on this current.", mistake: "stopped-early", work: ["0.3 / 0.1 = 3 A"] },
        { value: 0.9, why: "That is your power, in watts. The force is the power divided by the speed.", mistake: "one-part-only", work: ["0.3 V × 3 A = 0.9 W"] },
        { value: 1.5, why: "The length of the bar is missing in the last step. The push is I B w.", mistake: "one-part-only", work: ["3 × 0.5 = 1.5"] },
        { value: 0.03, why: "You used the voltage in the place of the current. The resistance still has to come in.", mistake: "one-part-only", work: ["0.3 × 0.5 × 0.2 = 0.03"] },
        { value: 0.003, why: "You multiplied by the resistance. But a small resistance lets much current through.", mistake: "upside-down", work: ["0.3 × 0.1 = 0.03", "0.03 × 0.5 × 0.2 = 0.003"] },
      ],
      solution: ["The motion makes a voltage: v B w = 3 × 0.5 × 0.2 = 0.3 V.", "It drives a current through the loop: 0.3 / 0.1 = 3 A.", "The field pushes on this current with I B w = 3 × 0.5 × 0.2 = 0.3 N, against the motion.", "At a steady speed the forces cancel, so you pull with 0.3 N. That voltage and force have the same number here is a coincidence."],
      sense: "The books balance: 0.3 N × 3 m/s = 0.9 W go in, and 0.3 V × 3 A = 0.9 W become heat.",
    },
    // A copper disc of radius 10 cm turns 50 times a second in 0.5 tesla. Voltage between axle and rim?
    "1vpmlgr": {
      idea: "rule-fails", level: 2,
      typed: [
        { value: 1.57, why: "You used the speed of the rim for all of the copper. Nearer to the axle it is slower, and at the axle it is at rest.", mistake: "end-for-average", work: ["31.4 × 0.5 × 0.1 = 1.57 V"] },
        { value: 7.85, why: "The length is missing. The push adds up over the radius, over 0.1 m.", mistake: "one-part-only", work: ["15.7 × 0.5 = 7.85"] },
        { value: 78.5, why: "The 10 centimeters went in as 10 meters. The formula wants 0.1.", mistake: "units-slipped", work: ["15.7 × 0.5 × 10 = 78.5"] },
        { value: 15.7, why: "That is the average speed, in meters per second. Times field and length it gives the voltage.", mistake: "stopped-early", work: ["31.4 / 2 = 15.7"] },
      ],
      solution: ["Every bit of copper between axle and rim is carried through the field, and its charges are pushed along the radius.", "The speed is not the same everywhere. It grows evenly from 0 at the axle to 31.4 m/s at the rim, so on average it is 15.7 m/s.", "Voltage = v B L = 15.7 × 0.5 × 0.1 = 0.785 V."],
      sense: "Less than a volt, but steady and always the same way. Thick copper has so little resistance that the current can be huge.",
    },
    // A copper disc spins in a steady field, with a lamp between axle and rim.
    "1dzp2ms": {
      idea: "rule-fails", level: 1, options: [{ mistake: "flux-rule-everywhere", work: ["The flux stays the same, so there is no voltage."] }, null, { mistake: "one-part-only", work: ["A generator that turns gives alternating current."] }],
      solution: ["Ask what pushes a charge in the disc. It is carried along with the copper through the field, so it feels q v B.", "The push points along the radius, always in the same sense, because the turning and the field stay as they are.", "So there is a steady voltage between axle and rim, and the lamp gets a steady current.", "The flux rule does not apply. The current runs through new copper at each moment."],
      sense: "In a coil each side goes up and then down through the field. In the disc every bit of the radius always goes the same way, so nothing turns around.",
    },
    // In a betatron: r = 0.4 m, average field 0 to 0.8 tesla, energy = 300 × r × B(ring).
    "1034s36": {
      idea: "circling-field", level: 2,
      typed: [
        { value: 96, why: "You put in the average field inside. What bends the electrons is the field at the ring, and that is only half as strong.", mistake: "two-fields", work: ["300 × 0.4 × 0.8 = 96"] },
        { value: 192, why: "You doubled the 0.8 instead of halving it. The field at the ring is the weaker of the two.", mistake: "two-fields", work: ["300 × 0.4 × 1.6 = 192"] },
        { value: 120, why: "The field is missing. The formula is 300 × r × B(ring).", mistake: "one-part-only", work: ["300 × 0.4 = 120"] },
        { value: 0.4, why: "That is the field at the ring, in tesla. Now put it into the formula for the energy.", mistake: "stopped-early", work: ["0.8 / 2 = 0.4 T"] },
      ],
      solution: ["Two fields are at work. The average field inside the circle drives the electrons, and the field at the ring bends them.", "They stay on the ring only if the field inside changes twice as much as the field at the ring.", "So when the average inside has risen to 0.8 T, the ring has 0.4 T.", "Energy = 300 × 0.4 × 0.4 = 48 MeV."],
      sense: "An electron at rest is worth half an MeV. With 48 MeV it is very close to the speed of light, so the short formula fits.",
    },
    // Does the wheel turn when the current in the coil dies away?
    "1nzckjs": {
      idea: "circling-field", level: 3, options: [{ mistake: "field-overlooked", work: ["Nothing turned before, so nothing may turn after."] }, { mistake: "two-fields", work: ["No field at the tire, so no push on the tire."] }, null],
      solution: ["When the current dies away, the flux through the circle of the tire goes to zero. A changing flux makes an electric field that runs around the circle.", "This field pushes the charge on the tire the same way all around. So the wheel does turn.", "What about the conservation of angular momentum? It holds. But the account at the start was not zero.", "The electric field of the charge and the magnetic field of the coil together already held angular momentum. As the magnetic field disappears, the wheel gets it."],
      sense: "How did it get into the fields? If you switch on the current with the charge already there, the wheel gets a push the other way at that moment.",
    },
    // A coil of 200 turns of 0.01 m² turns 50 times a second in 0.2 tesla. The peak voltage?
    "6141s9": {
      idea: "turning-coil", level: 2,
      typed: [
        { value: 20, why: "You put in 50 for ω. That is turns a second. In radians a second it is 2π × 50 = 314.", mistake: "units-slipped", work: ["0.4 × 50 = 20 V"] },
        { value: 0.6283, why: "That is a single turn. The coil has 200 of them in a row.", mistake: "one-part-only", work: ["0.01 × 0.2 × 314 = 0.628 V"] },
        { value: 0.4, why: "That is the largest flux. The voltage says how fast it changes, so ω is still missing.", mistake: "stopped-early", work: ["200 × 0.01 × 0.2 = 0.4"] },
        { value: 62.8, why: "A turn is 2π radians, not π.", mistake: "units-slipped", work: ["0.4 × 3.14 × 50 = 62.8 V"] },
      ],
      solution: ["The flux through all turns together goes up to N S B = 200 × 0.01 × 0.2 = 0.4 tesla-square meters.", "The coil turns through ω = 2π × 50 = 314.2 radians in each second.", "A wave of the size 0.4 that runs with ω changes at most at the rate 0.4 × 314.2 = 125.7. So the peak voltage is 125.7 V."],
      sense: "Each turn gives 0.63 V, and 200 of them together give what you would expect from a small generator.",
    },
    // A tiny loop in the middle of a huge coil: 3 microvolts one way. And the other way?
    d2fl75: {
      idea: "flux-per-ampere", level: 1, options: [null, { mistake: "who-starts", work: ["Tiny loop, weak field, tiny voltage"] }, { mistake: "who-starts", work: ["Many turns catch the field, so a large voltage"] }],
      solution: ["The voltage in one coil is M times the rate of change of the current in the other.", "From the first sentence: M is 3 microvolts for 1 ampere per second.", "A pair of coils has only one M. In the formula with all the steps of both wires, swap the two wires, and nothing changes.", "The rate is the same, so the voltage is the same: 3 microvolts."],
      sense: "The weak field of the loop and the many turns of the coil make up for each other exactly.",
    },
    // A transformer with 1,000 turns at 200 V, and 50 turns that feed a lamp with 4 amperes.
    g1c5z7: {
      idea: "transformer", level: 2,
      typed: [
        { value: 80, why: "You let the current go with the turns, like the voltage. The side with more turns has more volts and fewer amperes.", mistake: "both-grow", work: ["4 × 1,000 / 50 = 80 A"] },
        { value: 4, why: "The current is not the same on both sides. What is the same is the power.", mistake: "one-part-only", work: ["4 A out, so 4 A in"] },
        { value: 40, why: "That is the power of the lamp, in watts. The supply brings it at 200 V, so divide.", mistake: "stopped-early", work: ["10 × 4 = 40 W"] },
        { value: 10, why: "That is the voltage at the lamp. Next comes its power, and then the current of the supply.", mistake: "stopped-early", work: ["200 × 50 / 1,000 = 10 V"] },
      ],
      solution: ["Each turn on the core has the same voltage: 200 / 1,000 = 0.2 V.", "The lamp's side has 50 turns, so it gives 50 × 0.2 = 10 V.", "The lamp takes 10 × 4 = 40 W.", "The supply gives the same 40 W, but at 200 V. That takes 40 / 200 = 0.2 A."],
      sense: "Twenty times the voltage and a twentieth of the current: 200 × 0.2 = 40, and 10 × 4 = 40.",
    },
    // Why won't a transformer work with a battery?
    "8j3hi9": {
      idea: "transformer", level: 1, options: [null, { mistake: "size-of-voltage", work: ["It does not work, so the voltage must be too low."] }, { mistake: "needs-a-wire", work: ["No wire between them, so nothing gets across."] }],
      solution: ["A battery drives a steady current. Its field in the iron is steady too.", "The second coil gives a voltage only while its flux changes.", "So there is a short pulse when you connect the battery, one the other way when you take it off, and nothing in between."],
      sense: "With alternating current the flux changes all the time, and so the other side gives a voltage all the time.",
    },
    // A steady 2 amperes in a coil without any resistance. What voltage is needed?
    "2v6vo1": {
      idea: "current-mass", level: 1, options: [{ mistake: "steady-or-changing", work: ["V = L × I"] }, { mistake: "coil-is-resistor", work: ["The coil resists, so one has to keep pushing."] }, null],
      solution: ["Two things can need a voltage: a resistance, with I R, and a coil whose current changes, with L × (rate of change of I).", "The resistance is zero, so I R = 0.", "The current stays at 2 A, so its rate of change is zero, and the coil needs nothing either.", "No voltage at all. The current goes around by itself."],
      sense: "A cart without friction glides on without a push. In the magnets of hospital scanners a current does this for years.",
    },
    // 500 turns on 10 cm, 4 square centimeters each. The inductance in millihenries?
    qfzxva: {
      idea: "flux-per-ampere", level: 2,
      typed: [
        { value: 0.00251, why: "The turns came in only once. They make the field, and they also feel it, so it is N².", mistake: "wrong-power", work: ["0.000001257 × 500 × 0.0004 / 0.1 = 0.00000251 H"] },
        { value: 0.001257, why: "That is in henries. The question asks for thousandths of a henry.", mistake: "units-slipped", work: ["0.001257 H"] },
        { value: 0.01257, why: "The 10 centimeters went in as 10 meters. The formula wants 0.1.", mistake: "units-slipped", work: ["0.000001257 × 250,000 × 0.0004 / 10 = 0.00001257 H"] },
        { value: 0.1257, why: "The length is missing. Spread out over a greater length, the same turns make a weaker field.", mistake: "one-part-only", work: ["0.000001257 × 250,000 × 0.0004 = 0.0001257 H"] },
        { value: 125.7, why: "You took 4 square centimeters for 0.04 square meters. There are 10,000 of them in a square meter.", mistake: "units-slipped", work: ["0.000001257 × 250,000 × 0.04 / 0.1 = 0.1257 H"] },
      ],
      solution: ["The turns count twice, because they make the field and also feel it: 500 × 500 = 250,000.", "The area is 0.0004 m², and the length 0.1 m.", "L = 0.000001257 × 250,000 × 0.0004 / 0.1 = 0.001257 H.", "A henry is 1,000 millihenries, so that is 1.257 mH."],
      sense: "Usual coils without iron have a few thousandths of a henry or less. A whole henry takes thousands of turns or an iron core.",
    },
    // You pull a plug while a big motor is running, and see a spark. Why?
    aiwn05: {
      idea: "current-mass", level: 2, options: [{ mistake: "size-of-voltage", work: ["A spark needs a high voltage, so the supply must have it."] }, null, { mistake: "field-overlooked", work: ["Something must be stored there, so it is charge."] }],
      solution: ["In the coils of the motor flows a large current, and it has something like mass: L × I is its momentum.", "Pulling the plug tries to stop it within a thousandth of a second or so.", "A quick change of the current means a large voltage: V = L × (rate of change of I).", "This voltage is far higher than that of the supply. It drives the current on through the air, and that is the spark."],
      sense: "With 0.5 henry, 4 amperes and 2 thousandths of a second it is 0.5 × 4 / 0.002 = 1,000 volts.",
    },
    // The magnet of a hospital scanner holds 1.5 tesla. Energy in each cubic meter, in millions of joules?
    dzyvo3: {
      idea: "field-energy", level: 1,
      typed: [
        { value: 1.79, why: "The half is missing: ½ B². The field is built up from zero, and only the last bit costs the full price.", mistake: "end-for-average", work: ["1.5² / 0.000001257 = 1,790,000 J"] },
        { value: 0.597, why: "The field has to be squared: ½ × 1.5 × 1.5.", mistake: "wrong-power", work: ["½ × 1.5 / 0.000001257 = 597,000 J"] },
        { value: 895000, why: "That is in joules. The question asks for millions of joules.", mistake: "units-slipped", work: ["1.125 / 0.000001257 = 895,000 J"] },
        { value: 1.125, why: "That is only ½ B². It still has to be divided by 1.257 millionths.", mistake: "stopped-early", work: ["½ × 1.5² = 1.125"] },
      ],
      solution: ["Each cubic meter of field holds ½ ε₀ c² B².", "½ × 1.5² = 1.125.", "Multiplying by ε₀ c² is the same as dividing by 1.257 millionths: 1.125 / 0.000001257 = 895,000 J.", "That is 0.895 million joules."],
      sense: "Enough to lift a car of a ton by about 90 meters. That is why such a magnet is never switched off in a hurry.",
    },
    // Two coils carry steady currents that run the same way around, and face each other.
    "19u4rtu": {
      idea: "field-energy", level: 3, options: [{ mistake: "forgot-the-supply", work: ["The energy grows when they come closer, so they must be pushed apart."] }, { mistake: "steady-or-changing", work: ["Nothing changes, so nothing happens."] }, null],
      solution: ["Two steady currents push on each other through their fields, so there is a force. Which way?", "Close together, more of the flux of one goes through the other. So M grows as they come nearer.", "The force is I₁ I₂ × (slope of M), and with both currents the same way around it points to where M grows: together.", "The energy of the field grows too, but the supplies pay for it. They pay twice that much, and the other half pushes the coils."],
      sense: "It fits with two parallel wires, which attract each other when their currents run the same way. And with two magnets, north pole to south pole.",
    },
  },
};
