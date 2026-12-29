import { area, fromCases, slope, solve } from "../tools";
import type { Random } from "../random";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { capital, G_EARTH as g, LIGHT, many, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "steady-or-changing", habit: "change", name: "Mixed up a current and its change",
    thinking: "Some things in this lesson depend on the current or the flux itself, like forces and energies. Others, like the voltage in a coil, depend only on how fast it's changing. The two look a lot alike, and you used one where the other belongs.",
    why: [
      "Think of riding in a car. At a steady 100 km/h the car has plenty of energy, but you don't feel the seat pushing on your back. You only feel that while the speed is changing. L × I and L × (rate of change of I) are just as different as that.",
      "A steady current in a coil makes a steady field, and that field will hold up a nail or turn a compass needle all day long. But it makes no voltage in a coil sitting nearby, because nothing about it is changing.",
    ],
    fix: "Ask what the question is after. For a voltage in a coil you need amperes per second, and for a force, a field or an energy you need amperes.",
    always: "Voltage in a coil needs amperes per second. Force and energy need amperes.",
  },
  {
    id: "coil-is-resistor", habit: "names", name: "Took a coil for a resistor",
    thinking: "People say that a coil resists, so it sounds as if it holds the current back all the time, the way a thin wire does, and you'd have to keep pushing to keep the current going.",
    why: [
      "Mud and a heavy cart are both hard work, but for different reasons. Mud holds you back the whole time, even at a steady speed. A heavy cart only holds you back while you're getting it moving, and after that it rolls along by itself. Resistance is like the mud, and inductance is like the mass of the cart.",
      "You can see it in the magnet of a hospital scanner. Its huge coil has a large inductance but no resistance, and hundreds of amperes run around in it for years with no supply.",
    ],
    fix: "Keep the two apart. The wire's resistance always takes I R, but the coil takes L × (rate of change of I), and only while the current is changing.",
    always: "A coil resists changes. Only its wire resists the current.",
  },
  {
    id: "flux-rule-everywhere", habit: "limits", name: "Used the flux rule where it fails",
    thinking: "The flux rule is short, and it's worked every time so far. So if the flux through a circuit doesn't change, it's natural to say there's no voltage, and if the flux jumps, you'd expect a big one.",
    why: [
      "The rule was made for a loop that's always the same pieces of metal. In a spinning disc, new copper keeps coming under the contacts, and every bit of it is carried through the field, so its charges get pushed no matter what the flux does.",
      "And a switch can take you from a small loop to a big one without moving any wire through the field. The flux through the circuit is suddenly larger, but nothing has pushed a single charge.",
    ],
    fix: "Ask whether the loop is made of the same material before and after. If it isn't, put the rule aside and look for charges being carried through the field, or for a field that's changing.",
    always: "Is it the same metal all along? If not, ask what really pushes the charges.",
  },
  {
    id: "end-for-average", habit: "part", name: "Took the end value for the average",
    thinking: "You used the largest value, which makes sense, because it's the one that stands out. But it's only reached in one place or at one moment, and what counts here is the average.",
    why: [
      "Suppose you pay for a staircase step by step, and each step costs as much as it is high above the floor. The first ones cost next to nothing, and only the last one costs the full price. If you paid the full price for every step, you'd pay about twice as much as you should.",
      "The disc works like that. The copper near the axle hardly moves, and only the rim goes at full speed. It's the same when you start a current: the first ampere is nearly free, and the last one costs the most.",
    ],
    fix: "Ask what it's like at the beginning and in the middle, and not only at the end. If it grows evenly from zero, take half of the end value.",
    always: "If it grows evenly from zero to full, the average is half.",
  },
  {
    id: "two-fields", habit: "names", name: "Mixed up the field inside and at the edge",
    thinking: "There are two magnetic fields to think about here, the one right where the charge is and the average over the area inside its circle. They have different jobs, and it's easy to give one of them the other's job.",
    why: [
      "Look at who does what in the betatron. The field at the ring bends the path, and the changing field inside the ring makes the electric field that speeds the electrons up. Without the first they'd fly off, and without the second they'd never get any faster.",
      "So a charge can be driven around even where there's no magnetic field at all, as long as the field changes somewhere inside its circle. The voltage around a circle depends on what goes through it, and it doesn't matter what's there at the edge.",
    ],
    fix: "Write down both fields by name. The field at the orbit does the bending, and the change in the average field inside does the driving.",
    always: "The field at the ring bends. The changing field inside drives.",
  },
  {
    id: "field-overlooked", habit: "picture", name: "Left the field out of the account",
    thinking: "It feels as if whatever is stored or moving should be something you can point to, like charges, a wheel or a battery. You can't see a field, so it's easy to leave it out.",
    why: [
      "Take a coil with a current in it and count its charges. There are just as many as before, and they creep along slower than a snail. Yet when you break the circuit you get a bright spark, and the energy for it was in the field.",
      "Fields can hold energy, momentum and even angular momentum. Sunlight is nothing but a field, and you can feel it warm you. So when something seems to come from nowhere or to vanish, look in the fields before you give up on a conservation law.",
    ],
    fix: "Add one more line to your account: what does the field hold before, and what does it hold after?",
    always: "Count the field too. It holds energy, momentum and angular momentum.",
  },
  {
    id: "who-starts", habit: "viewpoint", name: "Thought it matters which coil starts",
    thinking: "One coil is huge and the other is tiny, so it seems that it should matter which one starts, and that one direction should work much better than the other.",
    why: [
      "Two things are different, and they balance out. The tiny loop makes a weak field, but the large coil has many turns to catch it with. The large coil makes a strong field, but the tiny loop only catches a little of it.",
      "Here's a way to be sure. Switch on both currents, one after the other, and then do it again in the opposite order. You end up with the same currents and the same field, so it has to cost the same energy, and that only works out if M is the same both ways.",
    ],
    fix: "Use one M for both directions, and work it out in whichever direction is easier.",
    always: "One pair of coils has one M, and it works both ways.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "What you found really does play a part, and that makes it easy to stop there. But it isn't the only thing that counts here, and something else got left out.",
    why: [
      "Look at a coil with resistance connected to a battery. While the current grows, part of the voltage goes into the coil and part goes into the resistance of the wire. If you count only one of them, it won't add up to the battery.",
      "The question often gives you a clue. If it tells you a length, an area or a number of turns and you never used it, something is probably still missing.",
    ],
    fix: "Before you calculate, list everything that matters, and when you're done, check that each one got used.",
    always: "Check off every number in the question. Which one didn't you use, and why?",
  },
  {
    id: "both-grow", habit: "scaling", name: "Let volts and amperes both grow",
    thinking: "More turns give you more volts, so it's natural to think you get more of everything, and that the current goes up along with the voltage.",
    why: [
      "Then a transformer would give you free energy. With ten times the volts and ten times the amperes, a hundred times the power would come out, and you could heat your house by turning a little hand crank.",
      "Think of a long lever. The long end moves far with little force, and the short end moves a little with a lot of force. A transformer is a lever for electricity, so what it gains in volts it loses in amperes.",
    ],
    fix: "Get the voltage from the turns, and then use the fact that the power is the same on both sides: V₁ I₁ = V₂ I₂.",
    always: "When the volts go up, the amperes go down, and the power stays the same.",
  },
  {
    id: "size-of-voltage", habit: "cause", name: "Blamed the size of the voltage",
    thinking: "When a lamp is dim the voltage is often too low, and when something sparks it's often too high, so the size of the voltage is the first thing that comes to mind.",
    why: [
      "Try other sizes in your head. Connect a thousand volts of batteries to a transformer, and after the first moment you get nothing on the other side. A single volt that goes back and forth gives you something the whole time. So the size isn't what decides it.",
      "It's the same with the spark. Plug a lamp and a big motor into the same outlet and they get the same voltage, but only the motor makes a real spark when you pull the plug. So it can't be the outlet.",
    ],
    fix: "Ask what's different between the two cases, and not what's large. With coils it's nearly always the change in the current.",
    always: "Change the size in your head. If the effect stays the same, the size isn't the reason.",
  },
  {
    id: "needs-a-wire", habit: "everyday", name: "Thought that a wire must join them",
    thinking: "Lamps, phones and stoves all run on wires, and if you cut the wire nothing works. So it seems that nothing electrical can get across when no wire joins the two.",
    why: [
      "But a phone charges when you just lay it on a charging pad, with glass and plastic in between and no bare metal touching. An electric toothbrush charges in its holder too, even though it's sealed all the way around.",
      "What gets across is a changing magnetic field. It pushes on the charges that were in the other coil all along, so none of them have to come over.",
    ],
    fix: "Ask what crosses from one coil to the other. It's the field, and it has to be changing.",
    always: "Between two coils it's the field that crosses, not the charge.",
  },
  {
    id: "forgot-the-supply", habit: "part", name: "Forgot what the supplies pay",
    thinking: "You were following the energy, and that's a good idea. A ball rolls to where its energy is lowest, so you'd expect the coils to do the same. But the two supplies are paying here too, and that changes who gets what.",
    why: [
      "The downhill rule works when nobody else is paying. Here the two supplies hold the currents steady, so they have to work against the voltages that appear while the coils move. They pay twice as much as the field takes in, and the other half moves the coils together.",
      "You can see it with two parallel wires. When their currents run the same way they attract, even though the energy of their field grows as they get closer.",
    ],
    fix: "With steady currents, use the finished rule: force = I₁ I₂ × (slope of M). It points toward where M grows.",
    always: "When the currents are held steady the supplies pay too, and the coils move toward a larger M.",
  },
  {
    id: "wrong-power", habit: "scaling", name: "Lost a square on the way",
    thinking: "In this lesson some things count once and others count twice, like the turns in L, the current in ½ L I² and the field in its energy. It's easy to mix them up, and that happened with one of them here.",
    why: [
      "Take the turns of a coil. With twice as many turns you get twice the field, and there are also twice as many turns to feel it. That's two reasons, so you get four times the inductance.",
      "Or take the energy of a current. To build up twice the current in the same time, the supply has to push with twice the voltage, and twice as much charge goes through. That's two reasons again, so it costs four times the energy.",
    ],
    fix: "Before you scale anything, ask in how many ways the change comes in. Each way multiplies by the factor once more.",
    always: "Count the reasons. With one you multiply once, and with two you square.",
  },
  {
    id: "units-slipped", habit: "units", name: "Lost a unit on the way",
    thinking: "Square centimeters, millihenries, thousandths of a second, turns instead of radians: this lesson is full of them. Your idea was fine, but one of these units slipped through.",
    why: [
      "A square centimeter is a hundredth of a meter times a hundredth of a meter, so it's a ten-thousandth of a square meter, and not a hundredth. That's the difference between a postage stamp and a sheet of paper.",
      "One turn is 6.28 radians, so a coil that turns 50 times a second goes through 314 radians every second. The formulas with ω need the 314, and not the 50.",
    ],
    fix: "Change everything to meters, seconds, amperes, henries and radians before you calculate, and change to the unit you're asked for at the end.",
    always: "Go to meters, seconds, henries and radians first, and then calculate.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers but put them together the wrong way, maybe by multiplying where you should divide, flipping a ratio, or adding where you should subtract. That's easy to do with formulas full of letters.",
    why: [
      "Make one number huge and see what should happen. If you stop a current in a tenth of the time, the voltage has to get larger. If your formula makes it smaller, it's upside down.",
      "With a transformer, look at which side has more turns, because that side has the higher voltage. If your answer says otherwise, the ratio is flipped.",
    ],
    fix: "Before you trust a formula, say it in words: if I have more of this, do I get more or less of that?",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you need it. But it's a number from partway through, and it feels like the answer because you had to work to get it.",
    why: [
      "The bar on the rails takes three steps: volts, then amperes, then newtons. The three numbers can look alike, and only the unit tells them apart. A force never comes in volts.",
      "In the same way, a number of watts isn't a current yet, and a flux isn't a voltage yet. Each one needs another step.",
    ],
    fix: "Say what your number is, with its unit, and compare that with the last sentence of the question.",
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
    spot: "A metal bar slides along rails through a field, and you're asked for the voltage, the current, the pull, the power or the speed it ends up with.",
    teach: [
      "Let's start with the energy. You pull the bar at a steady speed, so it isn't getting any faster or any higher, and yet you have to keep pulling. Where does your work go? The only thing that changes is that the metal gets warm. So your power, force times speed, has to equal the heat the current makes.",
      "Now let's see how it happens. The motion makes a voltage v B w, the voltage drives a current through the resistance R, and the field pushes on that current with I B w, against the motion. Pull twice as fast and you get twice the voltage, twice the current and twice the push. It's like dragging a spoon through honey.",
      "Let's try it with numbers. With 1 tesla, 0.5 m and 2 m/s you get 1 volt. Through 0.5 ohm that drives 2 amperes, and the push is 2 × 1 × 0.5 = 1 newton. Your power is 1 × 2 = 2 watts, and the heat is 1 volt × 2 amperes = 2 watts. If the field itself is changing too, that makes a second voltage, and you have to count both.",
    ],
    see: {
      demo: { plot: "eddydrag" },
      guess: "When a magnet flies over a copper sheet, the drag comes from the same chain of motion, voltage, current and push. Set the thickness to 1 mm and read the drag at 5 m/s. What do you think it'll be at 10 m/s?",
      saw: "It goes from about 0.09 to about 0.17, so it nearly doubles, just like the push on the bar. At much higher speeds the curve bends over, because the currents make a strong field of their own and the simple chain no longer holds.",
    },
    plan: [
      "Voltage: v B w, with the distance between the rails in meters.",
      "Current: voltage / resistance.",
      "Push on the bar: I B w, against the motion.",
      "Check the energy: force × speed must equal voltage × current.",
      "If you're asked for the speed, find the one where all the forces on the bar cancel.",
    ],
    say: {
      ask: "If there's no friction, why do you have to pull a bar along rails just because there's a magnetic field?",
      points: ["The motion makes a voltage in the bar", "The rails close the loop, so a current flows", "The field pushes on that current, against the motion", "Your work turns into heat in the loop"],
      model: "The moving bar carries its charges through the field, and that makes a voltage. The rails and the bar form a loop, so a current flows. But the field pushes on a wire that carries a current, and this push goes against the motion. So I have to pull just as hard to keep the speed, and all the work I do comes out as heat in the loop.",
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
          right: { value: I, why: `The voltage is v B w = ${num(v)} × ${num(B)} × ${num(w)} = ${num(V)} V, and that drives ${num(V)} / ${num(R)} = ${num(I)} A.` },
          wrong: [
            { value: V, why: `${num(V)} is the voltage. Divide it by the resistance to get the current.`, mistake: "stopped-early", work: [`${num(v)} × ${num(B)} × ${num(w)} = ${num(V)}`] },
            { value: V * R, why: "You multiplied by the resistance, but more resistance has to let less current through.", mistake: "upside-down", work: [`${num(V)} × ${num(R)} = ${num(V * R)}`] },
            { value: (v * B) / R, why: "You left out the distance between the rails. The charges are pushed all along the bar, so its length counts.", mistake: "one-part-only", work: [`${num(v)} × ${num(B)} / ${num(R)} = ${num((v * B) / R)}`] },
            { value: I * 100, why: "The centimeters went in as they were, but the formula needs meters.", mistake: "units-slipped", work: [`${num(v)} × ${num(B)} × ${cm} / ${num(R)} = ${num(I * 100)}`] },
          ],
          typed: { unit: "A", hint: "Find the voltage v B w first, with w in meters. Then divide it by the resistance." },
          solution: [`Voltage: v B w = ${num(v)} × ${num(B)} × ${num(w)} = ${num(V)} V.`, `Current: ${num(V)} / ${num(R)} = ${num(I)} A.`],
          sense: "The voltage is small, but so is the resistance of thick metal, so the current can still be large.",
          proof: () => slope((t) => B * w * (1 + v * t), 2) / R,
        });
        const amps = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 15]), push = amps * B * w;
        return either(r, {
          question: `${set}. A current of ${amps} A flows around the loop${r.chance(0.5) ? " because someone pulls the bar along" : " while the bar moves steadily"}. How hard does the field push on the bar?`,
          right: { value: push, why: `The push on a wire is I B w = ${amps} × ${num(B)} × ${num(w)} = ${num(push)} N.` },
          wrong: [
            { value: amps * B, why: "You left out the length of the wire. Every bit of the bar between the rails gets pushed.", mistake: "one-part-only", work: [`${amps} × ${num(B)} = ${num(amps * B)}`] },
            { value: push * 100, why: "The centimeters went in as they were, but the formula needs meters.", mistake: "units-slipped", work: [`${amps} × ${num(B)} × ${cm} = ${num(push * 100)}`] },
            { value: (amps * B) / w, why: "You divided by the length, but a longer wire gets pushed harder, not less hard.", mistake: "upside-down", work: [`${amps} × ${num(B)} / ${num(w)} = ${num((amps * B) / w)}`] },
          ],
          typed: { unit: "N", hint: "The push on a wire at right angles to the field is I B w, with the length in meters." },
          solution: [`The bar is a wire ${num(w)} m long that carries ${amps} A across the field.`, `So the push is I B w = ${amps} × ${num(B)} × ${num(w)} = ${num(push)} N.`],
          sense: "A newton is about the weight of a small apple. By Lenz's rule, this push goes against the motion.",
          // Energy instead: at any speed the push takes the power that the current carries off.
          proof: () => { const u = 1.7; return (u * B * w * amps) / u; },
        });
      }
      if (level === 2) {
        const P = F * v, kind = r.int(0, 2);
        if (F < 0.01 || F > 40 || I > 60) return null;
        if (kind === 0) return either(r, {
          question: `${set}. The loop has a resistance of ${ohms(R)}, and there's no friction. How hard do you have to pull to keep the bar moving at ${num(v)} m/s?`,
          right: { value: F, why: `${num(V)} V drives ${num(I)} A, and the field pushes back with ${num(I)} × ${num(B)} × ${num(w)} = ${num(F)} N, so that's how hard you have to pull.` },
          wrong: [
            { value: I, why: `${num(I)} is the current, in amperes. There's one step left: how hard the field pushes on it.`, mistake: "stopped-early", work: [`${num(V)} / ${num(R)} = ${num(I)}`] },
            { value: V * B * w, why: "You left out the resistance and used the voltage as if it were the current.", mistake: "one-part-only", work: [`${num(V)} × ${num(B)} × ${num(w)} = ${num(V * B * w)}`] },
            { value: I * B, why: "You left out the length of the bar in the last step. The push is I B w.", mistake: "one-part-only", work: [`${num(I)} × ${num(B)} = ${num(I * B)}`] },
            { value: P, why: "That's your power, in watts. The question asks for the force.", mistake: "one-part-only", work: [`${num(V)} × ${num(I)} = ${num(P)} W`] },
          ],
          typed: { unit: "N", hint: "Three steps: voltage v B w, current = voltage / resistance, push = I B w." },
          solution: [`Voltage: ${num(v)} × ${num(B)} × ${num(w)} = ${num(V)} V.`, `Current: ${num(V)} / ${num(R)} = ${num(I)} A.`, `The field pushes the bar back with I B w = ${num(I)} × ${num(B)} × ${num(w)} = ${num(F)} N.`, "At a steady speed the forces balance, so you have to pull just as hard."],
          sense: `Check the energy: you put in ${num(F)} N × ${num(v)} m/s = ${num(P)} W, and ${num(V)} V × ${num(I)} A = ${num(V * I)} W comes out as heat.`,
          proof: () => (slope((t) => B * w * v * t, 1) ** 2 / R) / v,
        });
        if (kind === 1) return either(r, {
          question: `${set}. The loop has a resistance of ${ohms(R)}. The bar is pulled along at a steady ${num(v)} m/s. How much heat does the loop give off every second, in joules?`,
          right: { value: P, why: `${num(V)} V drives ${num(I)} A, and ${num(V)} × ${num(I)} = ${num(P)} J turns into heat every second.` },
          wrong: [
            { value: F, why: "That's the force, in newtons. Multiply it by the distance the bar moves in a second to get the energy.", mistake: "stopped-early", work: [`${num(I)} × ${num(B)} × ${num(w)} = ${num(F)}`] },
            { value: I * I, why: "You left out the resistance. The heat is I² R.", mistake: "one-part-only", work: [`${num(I)}² = ${num(I * I)}`] },
            { value: I * R, why: "That's the voltage again. The current has to be squared: I² R.", mistake: "wrong-power", work: [`${num(I)} × ${num(R)} = ${num(I * R)}`] },
          ],
          typed: { unit: "J", hint: "Find the voltage, then the current. The heat every second is voltage × current." },
          solution: [`Voltage: ${num(v)} × ${num(B)} × ${num(w)} = ${num(V)} V.`, `Current: ${num(V)} / ${num(R)} = ${num(I)} A.`, `Heat every second: ${num(V)} × ${num(I)} = ${num(P)} J.`],
          sense: `Whoever pulls the bar pays for it. The force is ${num(F)} N and the bar moves ${num(v)} m every second, which makes ${num(F * v)} J.`,
          proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) sum += I * B * w * (v / 1000); return sum; },
        });
        const pull = round(F, 3), fast = (pull * R) / (B * w) ** 2;
        return either(r, {
          question: `${set}. The loop has a resistance of ${ohms(R)}, and there's no friction. Someone pulls with a steady ${num(pull)} N. What steady speed does the bar reach?`,
          right: { value: fast, why: `The field has to push back with ${num(pull)} N, so the current is ${num(pull)} / (${num(B)} × ${num(w)}) = ${num(pull / (B * w))} A. That takes ${num((pull * R) / (B * w))} V, and v = ${num((pull * R) / (B * w))} / (${num(B)} × ${num(w)}) = ${num(fast)} m/s.` },
          wrong: [
            { value: (pull * R) / (B * w), why: "That's the voltage you need. There's one step left: the speed that makes it.", mistake: "stopped-early", work: [`${num(pull / (B * w))} × ${num(R)} = ${num((pull * R) / (B * w))} V`] },
            { value: pull / R / (B * w) ** 2, why: "You divided by the resistance. But with more resistance less current flows, so the bar can go faster.", mistake: "upside-down", work: [`${num(pull)} / ${num(R)} / (${num(B)} × ${num(w)})² = ${num(pull / R / (B * w) ** 2)}`] },
            { value: pull / (B * w), why: "That's the current, in amperes. It gives you the voltage, and the voltage gives you the speed.", mistake: "stopped-early", work: [`${num(pull)} / (${num(B)} × ${num(w)}) = ${num(pull / (B * w))}`] },
          ],
          typed: { unit: "m/s", hint: "Work backward. What current makes this push, what voltage drives that current, and what speed makes that voltage?" },
          solution: [`At a steady speed the forces balance, so the field pushes back with ${num(pull)} N.`, `I B w = ${num(pull)}, so the current is ${num(pull)} / (${num(B)} × ${num(w)}) = ${num(pull / (B * w))} A.`, `Driving that through ${num(R)} Ω takes ${num((pull * R) / (B * w))} V.`, `v B w has to equal that voltage: v = ${num((pull * R) / (B * w))} / (${num(B)} × ${num(w)}) = ${num(fast)} m/s.`],
          sense: "If the bar were slower, the pull would win and speed it up, and if it were faster, the field would win. So it settles at this speed by itself.",
          proof: () => { let u = 0; const k = (B * w) ** 2 / R; for (let i = 0; i < 40000; i++) u += (pull - k * u) * (0.001 / k); return u; },
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const m = r.pick([10, 20, 25, 30, 40, 50, 80, 100]), weight = (m / 1000) * g, end = (weight * R) / (B * w) ** 2, cur = weight / (B * w);
        if (end < 0.1 || end > 15) return null;
        return either(r, {
          question: `Two rails stand upright, ${cm} cm apart and joined at the top. ${bar} of ${m} g slides down along them without friction. A horizontal field of ${num(B)} tesla points straight through the loop, which has a resistance of ${ohms(R)}. What steady speed does the bar reach?`,
          right: { value: end, why: `At a steady speed the push I B w equals the weight, ${num(weight)} N. So I = ${num(cur)} A, which takes ${num(cur * R)} V, and v = ${num(cur * R)} / (${num(B)} × ${num(w)}) = ${num(end)} m/s.` },
          wrong: [
            { value: end / g, why: "You used the mass where the weight belongs. Gravity pulls with 9.8 newtons on every kilogram.", mistake: "one-part-only", work: [`${num(m / 1000)} × ${num(R)} / (${num(B)} × ${num(w)})² = ${num(end / g)}`] },
            { value: cur * R, why: "That's the voltage at the steady speed. You still need the speed that makes it.", mistake: "stopped-early", work: [`${num(cur)} × ${num(R)} = ${num(cur * R)} V`] },
            { value: (weight * R) / (B * w), why: "B w comes in twice: once when the motion makes the voltage, and again when the field pushes on the current.", mistake: "wrong-power", work: [`${num(weight)} × ${num(R)} / (${num(B)} × ${num(w)}) = ${num((weight * R) / (B * w))}`] },
            { value: weight / R / (B * w) ** 2, why: "You divided by the resistance. But with more resistance there's less current, so the bar falls faster.", mistake: "upside-down", work: [`${num(weight)} / ${num(R)} / (${num(B)} × ${num(w)})² = ${num(weight / R / (B * w) ** 2)}`] },
          ],
          typed: { unit: "m/s", hint: "At the steady speed the field's push holds up the weight. What current does that take, what voltage, and what speed?" },
          solution: [`The weight is ${num(m / 1000)} × 9.8 = ${num(weight)} N.`, "The bar speeds up until the field pushes up just as hard: I B w = weight.", `So I = ${num(weight)} / (${num(B)} × ${num(w)}) = ${num(cur)} A.`, `That takes ${num(cur)} × ${num(R)} = ${num(cur * R)} V.`, `v B w reaches that voltage at v = ${num(cur * R)} / (${num(B)} × ${num(w)}) = ${num(end)} m/s.`],
          sense: `It's like a magnet falling through a copper pipe: it keeps falling, but at a steady speed. In free fall it would pass this speed after ${many(round(end / g, 2), "second")}.`,
          proof: () => { let u = 0; const k = (B * w) ** 2 / R / (m / 1000), dt = 0.001 / k; for (let i = 0; i < 20000; i++) u += (g - k * u) * dt; return u; },
        });
      }
      if (kind === 1) {
        const E = r.pick([0.6, 1.2, 1.5, 3, 4.5, 6]), rub = r.pick([0, 0.1, 0.2, 0.3, 0.5]), cur = rub / (B * w), end = (E - cur * R) / (B * w), first = E / (B * w);
        if (end < 0.5 || end > 40 || cur * R > 0.45 * E || (rub > 0 && cur * R < 0.08 * E)) return null;
        return either(r, {
          question: `A ${num(E)} volt battery is connected to two rails ${cm} cm apart, and ${bar.toLowerCase()} lies across them. The field through the loop is ${num(B)} tesla, and the loop has a resistance of ${ohms(R)}. The bar starts to move and speeds up. ${rub ? `Friction holds it back with ${num(rub)} N` : "There's no friction"}. What speed does it reach in the end?`,
          right: { value: end, why: rub ? `To beat the friction it needs ${num(cur)} A, and that takes ${num(cur * R)} V. The bar's own voltage v B w balances the other ${num(E - cur * R)} V, so v = ${num(end)} m/s.` : `Without friction it speeds up until its own voltage v B w equals the battery's. Then there's no current and no push: v = ${num(E)} / (${num(B)} × ${num(w)}) = ${num(end)} m/s.` },
          wrong: [
            ...(rub ? [{ value: first, why: `That would be right without friction. But here ${num(cur)} A has to keep flowing, and that takes part of the voltage.`, mistake: "one-part-only", work: [`${num(E)} / (${num(B)} × ${num(w)}) = ${num(first)} m/s`] }] : []),
            { value: ((E / R) * B * w), why: "That's the push at the very first moment, in newtons. Once the bar moves it makes its own voltage, and the current drops.", mistake: "stopped-early", work: [`${num(E)} / ${num(R)} = ${num(E / R)} A`, `${num(E / R)} × ${num(B)} × ${num(w)} = ${num((E / R) * B * w)} N`] },
            { value: E * B * w, why: "You multiplied. But in a stronger field the bar makes the same voltage at a lower speed.", mistake: "upside-down", work: [`${num(E)} × ${num(B)} × ${num(w)} = ${num(E * B * w)}`] },
            ...(rub ? [] : [{ value: E / B, why: "You left out the distance between the rails. The bar's own voltage is v B w.", mistake: "one-part-only", work: [`${num(E)} / ${num(B)} = ${num(E / B)}`] }]),
          ],
          typed: { unit: "m/s", hint: "The moving bar is a generator too, and its voltage v B w works against the battery. When does it stop speeding up?" },
          solution: ["The battery drives a current through the bar, and the field pushes it along. As the bar moves, it makes its own voltage v B w, which works against the battery.", rub ? `It stops speeding up when the push I B w only just balances the friction: I = ${num(rub)} / (${num(B)} × ${num(w)}) = ${num(cur)} A.` : "The faster it goes, the less current flows. It stops speeding up when there's no current and no push left.", rub ? `This current takes ${num(cur)} × ${num(R)} = ${num(cur * R)} V. The bar's own voltage v B w balances the other ${num(E - cur * R)} V of the battery.` : `By then its own voltage equals the battery's: v B w = ${num(E)} V.`, `v = ${num(E - cur * R)} / (${num(B)} × ${num(w)}) = ${num(end)} m/s.`],
          sense: "This is an electric motor laid out flat. A stronger field would make it end up slower, not faster.",
          proof: () => { let u = 0; const k = (B * w) ** 2 / R, dt = 0.001 / k; for (let i = 0; i < 20000; i++) u += (((E - u * B * w) / R) * B * w - rub) * dt; return u; },
        });
      }
      const x = r.pick([0.2, 0.3, 0.4, 0.5, 0.6]), rate = r.pick([0.5, 1, 1.5, 2, 3, 4]), falls = r.chance(0.5), second = rate * w * x, all = falls ? V - second : V + second;
      if (Math.abs(V - second) < 0.1 * V || second < 0.12 * V || second > 3 * V) return null;
      return either(r, {
        question: `${bar} slides outward on two rails ${cm} cm apart at ${num(v)} m/s. Right now the loop is ${num(x)} m long, and the field through it is ${num(B)} tesla and ${falls ? "getting weaker" : "growing"} by ${num(rate)} tesla every second. How large is the voltage around the loop?`,
        right: { value: Math.abs(all), why: `The motion gives v B w = ${num(V)} V, and the changing field gives ${num(rate)} × ${num(w)} × ${num(x)} = ${num(second)} V. ${falls ? "One makes the flux grow and the other makes it shrink, so subtract" : "Both make the flux grow, so they add up"}: ${num(Math.abs(all))} V.` },
        wrong: [
          { value: falls ? V + second : Math.abs(V - second), why: falls ? "The loop gets longer but the field gets weaker, so the two work against each other." : "The loop gets longer and the field gets stronger. Both make the flux grow, so they help each other.", mistake: "upside-down", work: [`${num(V)} ${falls ? "+" : "−"} ${num(second)} = ${num(falls ? V + second : V - second)} V`] },
          { value: V, why: "That's only the part from the motion. The changing field makes a voltage too.", mistake: "one-part-only", work: [`${num(v)} × ${num(B)} × ${num(w)} = ${num(V)} V`] },
          { value: second, why: "That's only the part from the changing field. The moving bar makes a voltage too.", mistake: "one-part-only", work: [`${num(rate)} × ${num(w)} × ${num(x)} = ${num(second)} V`] },
        ],
        typed: { unit: "V", hint: "There are two causes here, a moving wire and a changing field. Work out both voltages, and ask whether each one makes the flux grow or shrink." },
        solution: [`The motion: the loop grows by w v = ${num(w * v)} m² every second. That gives ${num(B)} × ${num(w * v)} = ${num(V)} V.`, `The field: the loop has an area of ${num(w)} × ${num(x)} = ${num(w * x)} m², and the field changes by ${num(rate)} T every second. That gives ${num(second)} V.`, falls ? "The first makes the flux grow and the second makes it shrink, so they work against each other." : "Both make the flux grow, so they drive the charges the same way around.", `Together: ${num(V)} ${falls ? "−" : "+"} ${num(second)} = ${num(all)} V${all < 0 ? ". The minus sign means that the changing field wins" : ""}.`],
        sense: "The flux rule gives you the total in one step, and it doesn't care which of the two causes is at work.",
        proof: () => Math.abs(slope((t) => (B + (falls ? -rate : rate) * t) * w * (x + v * t), 0)),
      });
    },
  },
  {
    id: "rule-fails", name: "When the flux rule fails", concept: true,
    spot: "The metal in the circuit keeps changing: a disc spins, a switch flips, or a contact moves along. Or you have to decide what's really pushing the charges.",
    teach: [
      "People who live by a river know that the water rises when it rains. That's nearly always right, but what really counts is how much water flows in. Open a dam upstream and the river rises on a sunny day. The flux rule is a rule of thumb like that. It works as long as the loop is always made of the same pieces of metal.",
      "What really happens comes from two laws that never fail. A charge that's carried through a field is pushed with q v B, and a changing field makes an electric field that circulates around it. So ask two questions: is metal being carried through the field, and is the field changing? If both answers are no, there's no voltage, whatever the flux through the circuit does.",
      "In a spinning disc the metal is carried through the field. Each bit has its own speed, from zero at the axle to v at the rim, so the push grows evenly from the middle outward. What counts is the average speed, half of v, and so the voltage is ½ v B R.",
    ],
    plan: [
      "Ask whether the loop is made of the same metal before and after. If it is, use the flux rule.",
      "If it isn't, forget the flux and ask what pushes a charge. Is it being carried through the field, or is the field changing?",
      "For a disc, take the average speed between the two contacts, times B, times the distance between them.",
      "Steady motion in a steady field gives a steady voltage that always points the same way.",
    ],
    say: {
      ask: "The flux rule is in every textbook, so how can it ever give the wrong answer?",
      points: ["It works for a loop that's always made of the same material", "In a spinning disc the current runs through new copper at every moment", "Behind the rule there are two laws: the push on moving charges, and the electric field made by a changing B", "When the rule and the two laws disagree, the two laws are right"],
      model: "The flux rule is a shortcut for two real laws, and it was made for a loop that stays the same piece of wire. For a loop like that, it always agrees with them. But if the circuit slips onto other metal, as it does with a spinning disc or a switch, its flux no longer tells you what happens to the charges. So I ask directly: are charges being carried through the field, or is the field changing?",
    },
    step: "Where the rule fails",
    before: { lesson: "magnetostatics", what: "the push q v B on a moving charge" },
    make: mix(fromCases({
      1: [
        (r) => {
          const what = r.pick(["lamp", "small motor", "meter"]), turns = r.pick([10, 20, 30, 50]);
          return {
            question: `A copper disc turns ${turns} times a second in a steady field along its axle. One contact at the axle and one at the rim connect it to a ${what}. What drives a current through the ${what}?`,
            right: ["The push v × B on the charges that the disc carries along", "Every bit of copper between the contacts moves across the field, so its charges get pushed along the radius."],
            wrong: [["Nothing does, because the flux through the circuit stays the same", "The flux does stay the same. But the metal in the circuit keeps getting replaced, and the rule wasn't made for that.", "flux-rule-everywhere"], ["A circulating electric field, as in a transformer", "You only get that where a magnetic field is changing, and here the field is steady.", "steady-or-changing"]],
            solution: ["Two things can push charges: motion through a field, or a field that's changing.", "The field is steady, so it can't be the second one.", "The copper is moving across the field, so it's the first one, and it goes on as long as the disc turns."],
            sense: "Faraday built this machine himself, and it makes a perfectly steady current.",
            because: "Hold the disc still and the current stops, even though the field and the wires are just as before. So it must be the motion of the copper that drives it.",
          };
        },
        (r) => {
          const both = r.chance(0.5), one = r.pick(["the disc turns the other way", "the field is reversed"]);
          return {
            question: `A copper disc spins in a field along its axle and drives a steady current from the axle to the rim. Now ${both ? "the disc turns the other way and the field is reversed too" : one}. What does the current do?`,
            right: both ? ["It flows from the axle to the rim, as before", "Each of the two changes reverses the push, so together they bring it back to where it was."] : ["It flows from the rim to the axle", "The push depends on the direction of the motion and of the field. Reverse one of them and the push reverses."],
            wrong: both ? [["It flows from the rim to the axle", "That would be right if only one of the two had been reversed.", "one-part-only"], ["It goes back and forth from now on", "After the change the motion and the field are steady again, so the current is steady too.", "steady-or-changing"]] : [["It flows from the axle to the rim, as before", "It would if both had been reversed, but here it's only one of them.", "one-part-only"], ["It goes back and forth from now on", "After the change the motion and the field are steady again. So the current is steady too, just the other way.", "steady-or-changing"]],
            solution: ["The push on a charge depends on two directions, that of the motion and that of the field.", both ? "Reversing the motion reverses the push, and reversing the field reverses it once more." : "One of them has been reversed, so the push reverses too.", `So the current flows from the ${both ? "axle to the rim" : "rim to the axle"}.`],
            sense: "It works like signs in arithmetic: minus times minus is plus, and minus times plus is minus.",
            because: both ? "Imagine looking at the first machine from the other side. From there the disc turns the other way and the field points the other way, but it's still the same current." : "Imagine a film of the disc running backward while the magnet stays as it is. The motion is reversed, so the charges must be pushed the other way.",
          };
        },
        (r) => {
          const n = r.pick([5, 10, 20, 50]);
          return {
            question: `A meter is connected to a small loop. Then a switch connects it to another loop instead, with ${n} times the area, in the same steady field. Nothing else moves. What does the meter show at the moment you switch?`,
            right: ["Practically nothing", "No metal has moved across the field and the field hasn't changed, so nothing pushes the charges."],
            wrong: [[`A strong jolt, because the flux is suddenly ${n} times as large`, "The flux does jump, but it's a different circuit now. The rule was made for a loop that's always the same metal.", "flux-rule-everywhere"], ["A steady voltage from then on, because more field goes through the loop", "A steady field through a loop at rest gives no voltage, no matter how much of it there is.", "steady-or-changing"]],
            solution: ["Forget the flux for a moment and ask what could push a charge.", "Is metal being carried through the field? No, all the wires stay where they are.", "Is the field changing? No. So there's no voltage."],
            sense: "Otherwise you could make electricity just by flipping a switch back and forth, without doing any work.",
            because: "Follow the energy. Flipping a small switch takes hardly any work, and nobody else is doing any. So there can't be a strong current, because that would heat the wire.",
          };
        },
        (r) => { const [act, what] = r.pick([["A wire frame is pulled out of a field", "frame"], ["A coil of wire is turned over in the field of the Earth", "coil"], ["A closed wire ring is squeezed flat in a field", "ring"], ["A magnet is pushed into a coil of wire", "coil"]] as const); return {
          question: "In which of these cases can you be sure that the flux rule gives the right voltage?",
          right: [act, `The ${what} is the same piece of wire the whole time, and that's what the rule was made for.`],
          wrong: [["A copper disc spins between two contacts", "The current runs through new copper at every moment, so the flux tells you nothing here.", "flux-rule-everywhere"], ["A switch moves a meter from one loop to another", "The circuit jumps to other wires. Its flux jumps too, but that doesn't push any charges.", "flux-rule-everywhere"], ["Two curved plates rock on each other, and the current crosses at the point where they touch", "The point of contact moves over the metal, so the path keeps running through new metal.", "flux-rule-everywhere"]],
          solution: ["The rule is about a loop that's always made of the same bits of material.", "With a disc, a switch or rocking plates, the path slips over to other metal.", `The ${what} stays the same piece of wire whatever you do with it, so here the rule works.`],
          sense: "When you're not sure, use the two laws behind the rule, because they always hold.",
          because: `In a ${what} made of one piece of wire, every charge is either carried through the field or pushed by the electric field of a changing B. Added up around the wire, that's exactly what the flux rule says.`,
        }; },
      ],
      2: [
        (r) => {
          const edge = r.chance(0.5);
          return {
            question: `A copper disc spins in a steady field along its axle. A meter is connected to it at two points, ${edge ? "both on the rim, on opposite sides" : "both halfway out, one to the left of the axle and one to the right"}. What does it show?`,
            right: ["Zero", "The push runs along the radius, and it's the same from the axle to either contact. So both are at the same voltage, and there's none between them."],
            wrong: [["Twice as much as between the axle and one contact", "The two halves would have to push the same way for that. But if the push is against you on the way in, it's with you on the way out, so they cancel.", "upside-down"], ["As much as between the axle and one contact", "You counted only half of the path. The other half, on the far side of the axle, gives just as much the other way.", "one-part-only"]],
            solution: ["Start at one contact and walk through the copper, past the axle, to the other one.", "If the push is against you on the way in, it's with you on the way out.", "Both halves are equally long and move at the same speeds, so they cancel."],
            sense: "Only the distance from the axle counts, so two contacts at the same distance are always at the same voltage.",
            because: "Turn the whole setup by half a turn. The two contacts have traded places and nothing else is different, so neither can be at a higher voltage than the other.",
          };
        },
        (r) => {
          const metal = r.pick(["copper", "brass"]);
          return {
            question: `Two ${metal} plates with slightly curved edges touch at one point, in a steady field. You rock one along the other, so the point of contact runs quickly from end to end and the path of the current sweeps over a large area. Why does the meter hardly move?`,
            right: ["The metal itself has barely moved, and the field isn't changing", "Only the point of contact raced along, and a point isn't a piece of metal, so it carries no charges with it."],
            wrong: [["The flux through the circuit doesn't change", "It does change, and by a lot. That's what makes this case so strange: the rule just doesn't fit here.", "flux-rule-everywhere"], ["The voltage is too small for a meter, but it would show with a stronger field", "With a stronger field the rule would promise even more, and you'd still get next to nothing. So the size isn't the point.", "size-of-voltage"]],
            solution: ["The circuit runs through the point where the plates touch.", "That point moves fast, but the plates only tilt a little, so hardly any copper is carried across the field.", "The field is steady too. So neither of the two laws gives a push, and there's almost no voltage."],
            sense: "It's like the point where two scissor blades cross, which can move much faster than the blades themselves.",
            because: "Ask any single charge in the plates. It sat nearly still in a steady field the whole time, and a charge like that doesn't get pushed.",
          };
        },
      ],
      3: [
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} glues a round magnet to a copper disc, so that both spin together around the same axle. A wire that stays still touches the axle and the rim. "The magnet turns along with the copper, so there can't be any voltage," says ${who}. Is that right?`,
            right: ["No, you get the same voltage as with a magnet at rest", "Spinning a round magnet around its own axis doesn't change its field at all, and the copper still moves through that field."],
            wrong: [["Yes, because the copper doesn't move past the magnet", "What counts is the field, not the magnet, and the field is the same at every moment. It doesn't turn along like a painted pattern.", "one-part-only"], ["Yes, because the flux through the circuit stays the same", "The flux stays the same with a magnet at rest too, and there you do get a voltage. So that can't be the reason.", "flux-rule-everywhere"]],
            solution: ["What pushes a charge is v × B: its own motion, and the field where it is.", "The field of a round magnet is the same all the way around, so when the magnet spins, the field stays the same everywhere.", "The copper moves through this field just as before, so its charges are pushed just as before."],
            sense: "Faraday tried this too, and it puzzled him for a long time.",
            because: "Suppose you can't see whether the magnet is spinning. You could measure its field anywhere and find no difference, so the charges in the copper can't tell either.",
          };
        },
        (r) => {
          const what = r.pick(["lamp", "heater", "large electrolysis bath"]);
          return {
            question: `A copper disc spins freely in a field along its axle, almost without friction. Then you connect a ${what} between the axle and the rim, and a large current flows. What happens to the disc?`,
            right: ["It slows down, because its current gets pushed", "The current runs along the radius, across the field, so it's pushed sideways, against the rotation."],
            wrong: [["Nothing, because the flux through it doesn't change", "The flux is no help here. The current runs across the field, so it gets pushed, whatever the flux does.", "flux-rule-everywhere"], ["Nothing, because the current is steady", "A field pushes on a steady current too. You only need a change to get a voltage in a coil.", "steady-or-changing"]],
            solution: ["The current runs through the copper between the axle and the rim.", "A wire that carries a current across a field is pushed with I B L, and so is the current in the disc.", "By Lenz's rule that push is against the rotation. Someone has to keep turning the disc, and that's where the energy comes from."],
            sense: "It works the other way too. Send a current through the disc from a battery and it starts to spin, so it's also a motor.",
            because: `The ${what} uses energy every second, and only the motion of the disc can supply it. So the disc has to slow down.`,
          };
        },
        () => ({
          question: "This time a copper disc sits still in a wide steady field that points along its axle. A wire on the outside joins the axle to the rim, with a sliding contact at each end, and this wire is carried around the axle. Is there a voltage in the circuit?",
          right: ["Yes, because charges in the wire move through the field", "It doesn't matter which part of the circuit moves. Charges that are carried through a field get pushed."],
          wrong: [["No, because the disc isn't moving", "It's true that the disc gives nothing now. But the wire is moving, and it's part of the circuit too.", "one-part-only"], ["No, because the flux through the circuit always stays the same", "The path keeps running through new copper, just as before, and then the flux tells you nothing.", "flux-rule-everywhere"]],
          solution: ["Go around the whole circuit and ask of each part whether it's being carried through the field.", "The disc is at rest, so it gives nothing.", "The outer wire is carried around through the field. Its charges are pushed along it, so there's a voltage."],
          sense: "If the wire and the disc turned together at the same speed, the two pushes would cancel around the loop.",
          because: "Ride along on the wire. To you it looks as if the disc is turning the other way, as in the usual machine with a spinning disc, and that one gives a voltage. The meter can't know where you're sitting.",
        }),
      ],
    }), (r, level) => {
      const cm = r.pick([5, 8, 10, 12, 15, 20, 25, 30]), R = cm / 100, B = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2]), n = r.pick([10, 15, 20, 25, 30, 40, 50, 60]), rim = 2 * Math.PI * R * n, V = (rim * B * R) / 2;
      /** Adds up the push on each short piece of the radius, from a to b. Every piece has its own speed. */
      const pushes = (a: number, b: number) => area((x) => 2 * Math.PI * n * x * B, a, b);
      if (V < 0.05) return null;
      const typed = { unit: "V", hint: "The voltage is v B L, with the average speed between the two contacts. How fast does the copper move at each of them?" };
      if (level === 1) {
        const v = r.pick([4, 6, 8, 10, 12, 15, 16, 20, 24, 30]), U = (v * B * R) / 2;
        return either(r, {
          question: `A copper disc with a radius of ${cm} cm spins in a field of ${num(B)} tesla along its axle. Its rim moves at ${v} m/s. What's the voltage between the axle and the rim?`,
          right: { value: U, why: `The speed grows evenly from 0 to ${v} m/s, so the average is ${num(v / 2)} m/s. Then ${num(v / 2)} × ${num(B)} × ${num(R)} = ${num(U)} V.` },
          wrong: [
            { value: 2 * U, why: "You gave all the copper the speed of the rim. Closer to the axle it's slower, and at the axle it doesn't move at all.", mistake: "end-for-average", work: [`${v} × ${num(B)} × ${num(R)} = ${num(2 * U)} V`] },
            { value: U * 100, why: "The centimeters went in as they were, but the formula needs meters.", mistake: "units-slipped", work: [`${num(v / 2)} × ${num(B)} × ${cm} = ${num(U * 100)}`] },
            { value: (v * B) / 2, why: "You left out the radius. The push adds up all the way from the axle to the rim.", mistake: "one-part-only", work: [`${num(v / 2)} × ${num(B)} = ${num((v * B) / 2)}`] },
          ],
          typed,
          solution: [`The copper at the axle is at rest, the rim moves at ${v} m/s, and in between the speed grows evenly.`, `So the average speed is ${v} / 2 = ${num(v / 2)} m/s.`, `Voltage = v B L = ${num(v / 2)} × ${num(B)} × ${num(R)} = ${num(U)} V.`],
          sense: "A disc like this gives only a small voltage. What it's good at is current, because thick copper has hardly any resistance.",
          proof: () => area((x) => ((v * x) / R) * B, 0, R),
        });
      }
      if (level === 2) return either(r, {
        question: `A copper disc with a radius of ${cm} cm turns ${n} times a second in a field of ${num(B)} tesla along its axle. What's the voltage between the axle and the rim?`,
        right: { value: V, why: `The rim moves at 2π × ${num(R)} × ${n} = ${num(rim)} m/s, and the average is half of that. So ${num(rim / 2)} × ${num(B)} × ${num(R)} = ${num(V)} V.` },
        wrong: [
          { value: 2 * V, why: "You used the speed of the rim for the whole radius. Closer in the copper is slower, and at the axle it doesn't move at all.", mistake: "end-for-average", work: [`${num(rim)} × ${num(B)} × ${num(R)} = ${num(2 * V)} V`] },
          { value: V / (2 * Math.PI), why: "You left out the 2π. In one turn a point on the rim goes around the whole circle, 2π R.", mistake: "units-slipped", work: [`${n} × ${num(R)} = ${num(n * R)} m/s`, `half of it × ${num(B)} × ${num(R)} = ${num(V / (2 * Math.PI))} V`] },
          { value: (rim * B) / 2, why: "You left out the radius in the last step. The push adds up all the way from the axle to the rim.", mistake: "one-part-only", work: [`${num(rim / 2)} × ${num(B)} = ${num((rim * B) / 2)}`] },
          { value: rim, why: "That's the speed of the rim, in meters per second. It gives you the average speed, and that gives you the voltage.", mistake: "stopped-early", work: [`2π × ${num(R)} × ${n} = ${num(rim)}`] },
        ],
        typed,
        solution: [`In each turn a point on the rim travels 2π × ${num(R)} m, and it makes ${n} turns a second, so it moves at ${num(rim)} m/s.`, `The axle is at rest and in between the speed grows evenly, so the average is ${num(rim / 2)} m/s.`, `Voltage = v B L = ${num(rim / 2)} × ${num(B)} × ${num(R)} = ${num(V)} V.`],
        sense: "The voltage always points the same way, so this machine gives direct current all by itself.",
        proof: () => pushes(0, R),
      });
      const inner = r.pick([1, 2, 3, 4, 5, 6, 8, 10]), a = inner / 100, U = Math.PI * n * B * (R * R - a * a), va = 2 * Math.PI * n * a;
      if (inner > cm * 0.7 || inner < cm * 0.15) return null;
      return either(r, {
        question: `A copper ring sits on an insulating wheel. Its inner edge is ${inner} cm from the axle and its outer edge is ${cm} cm from it. The wheel turns ${n} times a second in a field of ${num(B)} tesla along the axle. What's the voltage between the two edges?`,
        right: { value: U, why: `The edges move at ${num(va)} and ${num(rim)} m/s, so the average is ${num((va + rim) / 2)} m/s. The copper between them is ${num(R - a)} m wide, so ${num((va + rim) / 2)} × ${num(B)} × ${num(R - a)} = ${num(U)} V.` },
        wrong: [
          { value: rim * B * (R - a), why: "You gave all the copper the speed of the outer edge, but closer in it's slower.", mistake: "end-for-average", work: [`${num(rim)} × ${num(B)} × ${num(R - a)} = ${num(rim * B * (R - a))} V`] },
          { value: V, why: "That's for a full disc, from the axle to the rim. Here the copper only starts at the inner edge.", mistake: "one-part-only", work: [`½ × ${num(rim)} × ${num(B)} × ${num(R)} = ${num(V)} V`] },
          { value: (rim / 2) * B * (R - a), why: "Half of the outer speed is the average only if the speed starts from zero. Here the inner edge is moving too.", mistake: "one-part-only", work: [`${num(rim / 2)} × ${num(B)} × ${num(R - a)} = ${num((rim / 2) * B * (R - a))} V`] },
          { value: U / (2 * Math.PI), why: "You left out the 2π. In one turn a point goes around the whole circle.", mistake: "units-slipped", work: [`${n} × ${num(R)} = ${num(n * R)} and ${n} × ${num(a)} = ${num(n * a)} as speeds`, `their average × ${num(B)} × ${num(R - a)} = ${num(U / (2 * Math.PI))} V`] },
        ],
        typed,
        solution: [`The outer edge moves at 2π × ${num(R)} × ${n} = ${num(rim)} m/s, and the inner one at 2π × ${num(a)} × ${n} = ${num(va)} m/s.`, `In between the speed grows evenly, so the average is (${num(rim)} + ${num(va)}) / 2 = ${num((va + rim) / 2)} m/s.`, `The copper between the edges is ${num(R)} − ${num(a)} = ${num(R - a)} m wide.`, `Voltage = ${num((va + rim) / 2)} × ${num(B)} × ${num(R - a)} = ${num(U)} V.`],
        sense: `A full disc of the same size would give ${num(V)} V. The missing ${inner} cm in the middle would add just ${num(V - U)} V of that, because the copper there is slow.`,
        proof: () => pushes(a, R),
      });
    }, { 1: 0.4, 2: 0.65, 3: 0.5 }),
  },
  {
    id: "circling-field", name: "The electric field of a changing magnet",
    spot: "A magnetic field grows or dies away, and it drives a charge around, like an electron in a ring or the charge on a wheel. No wire is needed.",
    teach: [
      "Stir a cup of tea and look at it from above. The tea runs around in circles, with no spring where it starts and no drain where it ends. The electric field around a changing magnetic field is like that. A charge that goes along with it gets pushed forward the whole way, so when it's back where it started, it has gained energy.",
      "How strong is it? The circle is 2π r long, and all the way around the push adds up to how fast the flux inside is changing. In an even field that flux is π r² B. Divide one by the other and one r is left: E = (r/2) × (rate of change of B). So E is zero in the middle and grows outward as far as the magnet reaches. Beyond that you don't gain any more flux, but the circle keeps getting longer, so E falls off as 1/r.",
      "In the betatron two fields share the work. The changing field inside speeds the electrons up, and the field at the ring bends their path, so it has to keep up with their momentum. That works out when the average field inside is always twice the field at the ring.",
    ],
    see: {
      demo: { plot: "coilpotential" },
      guess: "When the current in a long coil grows evenly, the circulating electric field has the same shape as the curve of A in this graph. Take a coil with a radius of 2 cm. Where is the electric field strongest, and is there any left 10 cm from the axis, where B is zero?",
      saw: "It's strongest at the edge of the coil, 2 cm from the axis, and zero right in the middle. At 10 cm there's no magnetic field at all, but there's still 20 percent of the largest electric field. So a charge out there is driven around by a change that only happens inside the coil.",
    },
    plan: [
      "Draw the circle that the charge is on, and find the flux inside it.",
      "The push around the circle adds up to the rate of change of that flux. Divide by 2π r to get E.",
      "Inside an even field, E = (r/2) × rate. Outside the magnet, use only the area that has field in it.",
      "In a betatron, the field at the ring is half the average field inside. The ring bends, and the inside drives.",
    ],
    say: {
      ask: "How can a magnet speed up an electron, if a magnetic force is always at right angles to the motion?",
      points: ["A steady magnetic field can only bend the path", "A changing magnetic field makes an electric field", "This field runs around in circles, along the electron's path", "So it pushes the electron forward on every lap"],
      model: "A steady magnet can't do it. Its push is always sideways, so it bends the path but leaves the speed alone. But when the field inside the circle grows, it makes an electric field that runs around in circles. That field points along the electron's path and pushes it forward, lap after lap. The magnetic field at the ring only keeps it on the circle.",
    },
    step: "An electric field with no charges",
    before: { lesson: "flux-and-circulation", what: "how the circulation around a loop is tied to what goes through it" },
    make: (r, level): Made | null => {
      /** The push once around a circle of radius r, from the flux in thin rings. The field reaches out to `edge` and changes at `rate`. */
      const around = (radius: number, edge: number, rate: number) => area((x) => 2 * Math.PI * x * rate, 0, Math.min(radius, edge));
      if (level === 1) {
        if (r.chance(0.5)) {
          const cm = r.pick([5, 8, 10, 12, 15, 20, 25, 30, 40]), R = cm / 100, rate = r.pick([0.5, 1, 2, 4, 5, 10, 20, 40, 60, 100]), E = (R * rate) / 2;
          return either(r, {
            question: `The field between two wide round magnet poles is the same everywhere, and it grows by ${rate} tesla every second. How strong is the circulating electric field ${cm} cm from the middle, in volts per meter?`,
            right: { value: E, why: `E = (r/2) × rate = ${num(R / 2)} × ${rate} = ${num(E)} V/m.` },
            wrong: [
              { value: R * rate, why: "You left out the half. The flux is π r² B and the circle is 2π r long, so dividing leaves r/2.", mistake: "one-part-only", work: [`${num(R)} × ${rate} = ${num(R * rate)}`] },
              { value: Math.PI * R * R * rate, why: "That's the voltage all the way around the circle. Divide it by the length of the circle, 2π r, to get the field.", mistake: "stopped-early", work: [`π × ${num(R)}² × ${rate} = ${num(Math.PI * R * R * rate)} V`] },
              { value: E * 100, why: "The centimeters went in as they were, but the formula needs meters.", mistake: "units-slipped", work: [`${num(cm / 2)} × ${rate} = ${num(E * 100)}`] },
            ],
            typed: { unit: "V/m", hint: "The flux through the circle is π r² B, and the circle is 2π r long. Divide how fast the flux changes by that length." },
            solution: [`The circle has a radius of ${num(R)} m. The flux through it is π r² B, which changes at the rate π × ${num(R)}² × ${rate} = ${num(Math.PI * R * R * rate)} V.`, `The circle is 2π × ${num(R)} = ${num(2 * Math.PI * R)} m long.`, `E = ${num(Math.PI * R * R * rate)} / ${num(2 * Math.PI * R)} = ${num(E)} V/m. In short: E = (r/2) × rate.`],
            sense: "It's there with or without a wire. If you go twice as far out but stay between the poles, it's twice as strong.",
            proof: () => around(R, 9, rate) / (2 * Math.PI * R),
          });
        }
        const ring = r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6]), inside = 2 * ring, down = r.chance(0.5);
        const given = down ? inside : ring, answer = down ? ring : inside;
        return either(r, {
          question: `In a betatron both fields start from zero. ${down ? `At the end the average field inside the orbit is ${num(inside)} tesla. How strong does the field at the orbit have to be` : `At the end the field at the orbit is ${num(ring)} tesla. How strong does the average field inside it have to be`} for the electrons to stay on their circle?`,
          right: { value: answer, why: `The average field inside has to be twice the field at the ring: ${num(inside)} and ${num(ring)} tesla.` },
          wrong: [
            { value: given, why: "You took the two fields to be the same. But an even field would drive the electrons only half as much as it bends them, and they'd spiral inward.", mistake: "two-fields", work: [`One field everywhere: ${num(given)} T`] },
            { value: down ? 2 * inside : ring / 2, why: "You switched the two. The field inside has to be the stronger one.", mistake: "two-fields", work: [`${num(given)} ${down ? "×" : "/"} 2 = ${num(down ? 2 * inside : ring / 2)}`] },
          ],
          typed: { unit: "T", hint: "One of the two fields has to change twice as much as the other. Is it the one that bends, or the one that drives?" },
          solution: ["The field at the ring bends the path, so it has to grow along with the momentum: p = q r B(ring).", "The changing field inside drives the electrons. It changes p at the rate ½ q r × (rate of change of B(average)).", `The two only match if B(average) is always twice B(ring): ${num(inside)} = 2 × ${num(ring)}.`],
          sense: "That's why the iron poles are closer together in the middle than at the ring.",
          // Push an electron along in small steps, and see which field at the ring its momentum needs.
          proof: () => { let p = 0; const q = 1, R = 0.3, last = down ? inside : 2 * ring; for (let i = 0; i < 1000; i++) p += (q * around(R, 9, last / 1000)) / (2 * Math.PI * R); const need = p / (q * R); return down ? need : (ring / need) * last; },
        });
      }
      if (level === 2) {
        const cm = r.pick([20, 25, 30, 40, 50, 60, 80]), R = cm / 100, ring = r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4]), E = 300 * R * ring;
        if (r.chance(0.6)) return either(r, {
          question: `In a betatron, electrons circle with a radius of ${num(R)} m, and the average field inside the orbit rises from zero to ${num(2 * ring)} tesla. Close to the speed of light, their energy in millions of electronvolts is 300 × r × B(ring), with r in meters and B in tesla. What energy do they reach?`,
          right: { value: E, why: `The field at the ring is half the average inside, ${num(ring)} T. So 300 × ${num(R)} × ${num(ring)} = ${num(E)} MeV.` },
          wrong: [
            { value: 2 * E, why: "You used the average field inside. What bends the electrons is the field at the ring, and that's only half as strong.", mistake: "two-fields", work: [`300 × ${num(R)} × ${num(2 * ring)} = ${num(2 * E)}`] },
            { value: 4 * E, why: "You doubled the average field instead of halving it. The field at the ring is the weaker one.", mistake: "two-fields", work: [`300 × ${num(R)} × ${num(4 * ring)} = ${num(4 * E)}`] },
            { value: E * 100, why: "The radius went in as centimeters, but the formula needs meters.", mistake: "units-slipped", work: [`300 × ${cm} × ${num(ring)} = ${num(E * 100)}`] },
            { value: ring, why: "That's the field at the ring, in tesla. Now put it into the formula for the energy.", mistake: "stopped-early", work: [`${num(2 * ring)} / 2 = ${num(ring)}`] },
          ],
          typed: { unit: "MeV", hint: "Start with the rule of two: how strong is the field at the ring?" },
          solution: ["To stay on the circle, the electrons need a field at the ring that's half the average field inside.", `B(ring) = ${num(2 * ring)} / 2 = ${num(ring)} T.`, `Energy = 300 × ${num(R)} × ${num(ring)} = ${num(E)} MeV.`],
          sense: "An electron's rest energy is only 0.511 MeV, so these really are close to the speed of light, and the short formula works.",
          // From the momentum p = q r B, the energy is p c. Joules into MeV at the end.
          proof: () => (1.602e-19 * R * ring * LIGHT) / 1.602e-13,
        });
        const all = r.pick([0.4, 0.5, 0.6, 0.8, 1]), ms = r.pick([2, 4, 5, 8, 10]), per = (Math.PI * R * R * all) / (ms / 1000);
        return either(r, {
          question: `Electrons circle in a betatron with a radius of ${num(R)} m. The average field inside the orbit rises evenly by ${num(all)} tesla in ${ms} thousandths of a second. How many electronvolts does an electron gain on each lap?`,
          right: { value: per, why: `The voltage around the orbit is the rate of change of the flux: π × ${num(R)}² × ${num(all)} / ${plain(ms / 1000)} = ${num(per)} V. So each lap gives ${num(per)} electronvolts.` },
          wrong: [
            { value: per / (2 * Math.PI * R), why: "That's the electric field in volts per meter. Multiply it by the length of the orbit to get the volts for one lap.", mistake: "stopped-early", work: [`${num(R / 2)} × ${num(all / (ms / 1000))} = ${num(per / (2 * Math.PI * R))} V/m`] },
            { value: Math.PI * R * R * all, why: "That's how much the flux changes in all. The voltage is how much it changes per second.", mistake: "stopped-early", work: [`π × ${num(R)}² × ${num(all)} = ${num(Math.PI * R * R * all)}`] },
            { value: per / 1000, why: "The milliseconds went in as they were, but the formula needs seconds.", mistake: "units-slipped", work: [`${num(Math.PI * R * R * all)} / ${ms} = ${num(per / 1000)}`] },
            { value: per / 2, why: "You used the field at the ring, which is half as strong. The push comes from all the field inside.", mistake: "two-fields", work: [`π × ${num(R)}² × ${num(all / 2)} / ${plain(ms / 1000)} = ${num(per / 2)}`] },
          ],
          typed: { unit: "eV", hint: "An electronvolt is what an electron gains from one volt. So how many volts are there around the orbit?" },
          solution: [`The flux inside the orbit rises by π × ${num(R)}² × ${num(all)} = ${num(Math.PI * R * R * all)} tesla-square meters.`, `That takes ${plain(ms / 1000)} s, so the voltage around the orbit is ${num(Math.PI * R * R * all)} / ${plain(ms / 1000)} = ${num(per)} V.`, `An electron that goes around once gains ${num(per)} electronvolts.`],
          sense: "That isn't much. The electrons only get to many millions because they go around a hundred thousand times or more.",
          proof: () => { let sum = 0; const E2 = around(R, 9, all / (ms / 1000)) / (2 * Math.PI * R); for (let i = 0; i < 360; i++) sum += E2 * 2 * R * Math.sin(Math.PI / 360); return sum; },
        });
      }
      if (r.chance(0.55)) {
        const edge = r.pick([2, 3, 4, 5, 6, 8, 10]), far = edge * r.pick([1.5, 2, 2.5, 3, 4, 5]), rate = r.pick([1, 2, 5, 10, 20, 50]), a = edge / 100, x = far / 100, E = (a * a * rate) / (2 * x);
        return either(r, {
          question: `A long coil has a radius of ${edge} cm. Inside it the field grows by ${rate} tesla every second, and outside there's no magnetic field. How strong is the circulating electric field ${num(far)} cm from the axis, in volts per meter?`,
          right: { value: E, why: `Only the coil's area has flux in it, so the voltage all the way around is π × ${num(a)}² × ${rate} = ${num(Math.PI * a * a * rate)} V. Spread over a circle 2π × ${num(x)} m long, that's ${num(E)} V/m.` },
          wrong: [
            { value: (x * rate) / 2, why: "You used (r/2) × rate, as if the whole circle were full of field. But the field ends at the edge of the coil.", mistake: "two-fields", work: [`${num(x / 2)} × ${rate} = ${num((x * rate) / 2)}`] },
            { value: 0, why: "It's true that there's no magnetic field out here. But the flux inside the circle is changing, and that's what counts.", mistake: "two-fields", work: ["No B out here, so no E"] },
            { value: (E * a) / x, why: "You let it fall off with the square of the distance. But the same voltage is spread around the circle, and the circle just grows in step with the distance.", mistake: "wrong-power", work: [`${num((a * rate) / 2)} / ${num(x / a)}² = ${num((E * a) / x)}`] },
            { value: (a * rate) / 2, why: "That's the field at the edge of the coil. Farther out, the same voltage is spread over a longer circle.", mistake: "one-part-only", work: [`${num(a / 2)} × ${rate} = ${num((a * rate) / 2)}`] },
          ],
          typed: { unit: "V/m", hint: "Draw the circle. How much of its area has any magnetic field in it?" },
          solution: [`A circle with a radius of ${num(x)} m goes around the whole coil, but only the coil's area, π × ${num(a)}² = ${num(Math.PI * a * a)} m², has field in it.`, `The flux changes at the rate ${num(Math.PI * a * a)} × ${rate} = ${num(Math.PI * a * a * rate)} V, and that's the voltage all the way around.`, `The circle is 2π × ${num(x)} = ${num(2 * Math.PI * x)} m long.`, `E = ${num(Math.PI * a * a * rate)} / ${num(2 * Math.PI * x)} = ${num(E)} V/m.`],
          sense: `At the edge of the coil it's ${num((a * rate) / 2)} V/m. ${num(far / edge)} times as far from the axis, it's ${num(far / edge)} times weaker.`,
          proof: () => around(x, a, rate) / (2 * Math.PI * x),
        });
      }
      const q = r.pick([1, 2, 4, 5, 8, 10]), B = r.pick([0.05, 0.1, 0.2, 0.3, 0.5]), edge = r.pick([5, 6, 8, 10]), a = edge / 100, wheel = r.pick([20, 25, 30, 40]), m = r.pick([100, 200, 250, 400]), x = wheel / 100, turning = (q * 1e-6 * B * a * a) / 2, speed = (turning / ((m / 1000) * x)) * 1e9, days = (2 * Math.PI * x) / (speed * 1e-9) / 86400;
      return {
        question: `A light wheel hangs from a thread, at rest. In its middle sits a long coil with a radius of ${edge} cm and a field of ${num(B)} tesla. The rim is ${wheel} cm from the axis and carries ${many(q, "millionth")} of a coulomb, spread evenly. It has a mass of ${m} g, and the rest of the wheel weighs hardly anything. Now the current dies away. How fast does the rim move afterward, in billionths of a meter per second?`,
        right: { value: speed, why: `The charge gets the momentum q B a² / (2 r) = ${num((turning / x) * 1e9)} × 10⁻⁹ kg·m/s, however long it takes. Divided by ${num(m / 1000)} kg, that's ${num(speed)} nm/s.` },
        wrong: [
          { value: 0, why: "The wheel was at rest before, but the fields already held angular momentum. When the current dies away, the wheel gets it.", mistake: "field-overlooked", work: ["No turning before, so none after"] },
          { value: (speed * x * x) / (a * a), why: "You let the field reach all the way to the rim. It only fills the coil, so only the coil's area counts.", mistake: "two-fields", work: [`p = q × ½ × r × B = ${q} × 10⁻⁶ × ½ × ${num(x)} × ${num(B)} = ${num(q * 1e-6 * 0.5 * x * B)} kg·m/s`, `divided by ${num(m / 1000)} kg: ${num((speed * x * x) / (a * a))} nm/s`] },
          { value: speed * 2, why: "You left out the half. It comes from dividing π a² by 2π r.", mistake: "one-part-only", work: [`${num(2 * (turning / x) * 1e9)} / ${num(m / 1000)} = ${num(speed * 2)}`] },
        ],
        typed: { unit: "nm/s", hint: "Find E at the rim from the changing flux. Force × time gives the momentum, and the time cancels. A nanometer (1 nm) is a billionth of a meter." },
        solution: ["The flux of the coil is π a² B, and it drops to zero. While it does, the voltage around the rim is the rate at which it changes.", "Divide that by the length of the rim, 2π r, and you get E = (a² / 2r) × (rate of change of B).", `The force on the charge is q E. Force times time is momentum, and rate times time is just B, so p = q B a² / (2 r) = ${num((turning / x) * 1e9)} × 10⁻⁹ kg·m/s.`, `v = p / m = ${num((turning / x) * 1e9)} × 10⁻⁹ / ${num(m / 1000)} = ${num(speed)} × 10⁻⁹ m/s.`],
        sense: `That's one turn in about ${days < 700 ? many(round(days, 2), "day") : many(round(days / 365, 2), "year")}. Nobody has seen it with a wheel like this, but with better setups the effect has been measured, and it's real.`,
        // Let the field die away unevenly, and add up the pushes step by step.
        proof: () => { let v = 0; const steps = 4000, f = (i: number) => B * (1 - i / steps) ** 2; for (let i = 0; i < steps; i++) v += (((q * 1e-6 * around(x, a, f(i) - f(i + 1))) / (2 * Math.PI * x)) / (m / 1000)); return v * 1e9; },
      };
    },
  },
  {
    id: "turning-coil", name: "The voltage of a turning coil",
    spot: "A coil turns in an even field, and you're asked for its peak voltage, its voltage at some moment, or how hard it is to turn.",
    teach: [
      "Hold a hoop out in the rain and tilt it slowly. Held flat it catches the most rain, and on edge it catches none. The flux is like the rain through the hoop. When the hoop is flat, a small tilt changes almost nothing, but when it's on edge, a small tilt changes a lot. So the flux is largest just when it's hardly changing, and it changes fastest when it's zero.",
      "Now for the numbers. The flux swings back and forth between + N S B and − N S B. If the coil turns at ω radians a second, the fastest change is ω times that size, so the peak voltage is N S B ω. One turn is 2π radians, so for n turns a second, ω = 2π n.",
      "What about the work? If a lamp draws a current from the coil, the coil becomes a magnet, and the field twists it back. Your power is that twist, the torque, times ω, and at every moment it's exactly the voltage times the current. Nothing gets lost, and nothing comes for free.",
    ],
    see: {
      demo: { plot: "fluxturn" },
      guess: "At 10 turns a second the peak voltage is 1.26 V. Now go to 20 turns a second. Which of the two curves gets taller, the flux or the voltage, and by how much?",
      saw: "Only the voltage grows. It goes to 2.51 V, twice as much. The flux still goes up to 0.02 tesla-square meters, because the coil and the field are the same. It just comes and goes twice as fast.",
    },
    plan: [
      "Change turns a second into radians a second: ω = 2π n.",
      "Find the largest flux through all the turns together: N S B, with S in square meters.",
      "Peak voltage = N S B ω.",
      "For a certain moment, measure the angle from where the flux is largest. The voltage is the peak times the sine of that angle.",
      "For the work: torque × ω = voltage × current.",
    ],
    say: {
      ask: "When a coil turns, its voltage is zero just when the most field goes through it. Why?",
      points: ["The voltage is the rate at which the flux changes", "At its largest the flux has stopped growing and hasn't started to fall, so for a moment it isn't changing", "A quarter turn later the flux is zero and changing fastest", "That's when the voltage has its peak"],
      model: "The voltage doesn't depend on how much field goes through the coil, but on how fast that changes. When the coil faces the field, the flux is at its highest. It has stopped growing and hasn't started to fall, so the voltage is zero. A quarter turn later no field goes through, but the flux is just passing from one side to the other, as fast as it ever does, and that's when the voltage is largest.",
    },
    step: "The generator, worked out",
    before: { lesson: "induction", what: "why the voltage depends on how fast the flux changes" },
    make: (r, level): Made | null => {
      const N = r.pick([20, 50, 80, 100, 150, 200, 250, 300, 400, 500]), cm2 = r.pick([20, 25, 40, 50, 80, 100, 150, 200]), S = cm2 / 1e4, B = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.8]), n = r.pick([5, 10, 15, 20, 25, 30, 40, 50, 60]), w = 2 * Math.PI * n, flux = N * S * B, V = flux * w;
      if (V < 1 || V > 600) return null;
      const wave = (t: number) => flux * Math.cos(w * t), coil = `A coil of ${N} turns, each with an area of ${num(S)} m²,`;
      if (level === 1) {
        if (r.chance(0.4)) return either(r, {
          question: `${coil} turns in an even field of ${num(B)} tesla. What's the largest flux through all its turns together, in tesla-square meters?`,
          right: { value: flux, why: `The flux is largest when the field goes straight through: N S B = ${N} × ${num(S)} × ${num(B)} = ${num(flux)}.` },
          wrong: [
            { value: S * B, why: "That's a single turn. The field goes through every one of them, so they all count.", mistake: "one-part-only", work: [`${num(S)} × ${num(B)} = ${num(S * B)}`] },
            { value: N * B, why: "You left out the area. The flux is the field times the area it goes through.", mistake: "one-part-only", work: [`${N} × ${num(B)} = ${num(N * B)}`] },
            { value: (N * B) / S, why: "You divided by the area. But a larger coil catches more of the field, not less.", mistake: "upside-down", work: [`${N} × ${num(B)} / ${num(S)} = ${num((N * B) / S)}`] },
          ],
          typed: { unit: "T·m²", hint: "When the field goes straight through, the flux of one turn is field times area. Then count the turns." },
          solution: [`When the field goes straight through, one turn catches S B = ${num(S)} × ${num(B)} = ${num(S * B)}.`, `All ${N} turns together catch ${N} × ${num(S * B)} = ${num(flux)} tesla-square meters.`],
          sense: "It doesn't matter how fast the coil turns. Only the voltage depends on that.",
          proof: () => { let sum = 0; for (let i = 0; i < N; i++) sum += area(() => B, 0, S, 10); return sum; },
        });
        const omega = r.pick([20, 30, 50, 60, 80, 100, 120, 150, 200]), U = flux * omega;
        return either(r, {
          question: `${coil} turns at ${omega} radians a second in an even field of ${num(B)} tesla. What's its peak voltage?`,
          right: { value: U, why: `N S B ω = ${N} × ${num(S)} × ${num(B)} × ${omega} = ${num(U)} V.` },
          wrong: [
            { value: U / N, why: "That's a single turn. The turns are in a row, so their voltages add up.", mistake: "one-part-only", work: [`${num(S)} × ${num(B)} × ${omega} = ${num(U / N)} V`] },
            { value: flux, why: "That's the largest flux. The voltage tells you how fast it changes, so you still need ω.", mistake: "stopped-early", work: [`${N} × ${num(S)} × ${num(B)} = ${num(flux)}`] },
            { value: U * 2 * Math.PI, why: "The speed is already in radians a second. You only need the 2π when you're given turns a second.", mistake: "units-slipped", work: [`${num(flux)} × 2π × ${omega} = ${num(U * 2 * Math.PI)} V`] },
          ],
          typed: { unit: "V", hint: "The peak voltage is N S B ω, and here you're given ω." },
          solution: [`The flux through all turns goes up to N S B = ${N} × ${num(S)} × ${num(B)} = ${num(flux)}.`, `The fastest change of a wave this size is ω times as large: ${num(flux)} × ${omega} = ${num(U)} V.`],
          sense: `${omega} radians a second is ${num(omega / 2 / Math.PI)} turns a second.`,
          proof: () => slope((t) => flux * Math.sin(omega * t), 0, 1e-6),
        });
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind) return either(r, {
          question: `${coil} turns ${n} times a second in an even field of ${num(B)} tesla. What's its peak voltage?`,
          right: { value: V, why: `ω = 2π × ${n} = ${num(w)}, and N S B ω = ${num(flux)} × ${num(w)} = ${num(V)} V.` },
          wrong: [
            { value: flux * n, why: `You used turns a second. One turn is 2π radians, so ω is ${num(w)}.`, mistake: "units-slipped", work: [`${num(flux)} × ${n} = ${num(flux * n)} V`] },
            { value: V / N, why: "That's a single turn. The turns are in a row, so their voltages add up.", mistake: "one-part-only", work: [`${num(S)} × ${num(B)} × ${num(w)} = ${num(V / N)} V`] },
            { value: flux, why: "That's the largest flux. The voltage tells you how fast it changes, so you still need ω.", mistake: "stopped-early", work: [`${N} × ${num(S)} × ${num(B)} = ${num(flux)}`] },
            { value: V * 2, why: "It's true that the flux goes from plus to minus. But the peak voltage is the fastest change at one moment, and that's N S B ω.", mistake: "one-part-only", work: [`2 × ${num(flux)} × ${num(w)} = ${num(V * 2)} V`] },
            { value: flux * n * 360, why: "You counted a turn as 360 degrees. The formula needs radians, and there are 2π of them in a turn.", mistake: "units-slipped", work: [`360 × ${n} = ${num(360 * n)}`, `${num(flux)} × ${num(360 * n)} = ${num(flux * n * 360)} V`] },
          ],
          typed: { unit: "V", hint: "First find ω = 2π × turns a second. The peak is then N S B ω." },
          solution: [`Radians a second: ω = 2π × ${n} = ${num(w)}.`, `The largest flux through all turns: ${N} × ${num(S)} × ${num(B)} = ${num(flux)}.`, `Peak voltage = N S B ω = ${num(flux)} × ${num(w)} = ${num(V)} V.`],
          sense: "The peak comes twice in every turn, once in each direction.",
          proof: () => slope((t) => flux * Math.sin(w * t), 0, 1e-7),
        });
        const want = r.pick([6, 12, 24, 48, 110, 170, 325]), turns = want / (S * B * w);
        if (turns < 60 || turns > 999) return null;
        return either(r, {
          question: `A generator has to give a peak voltage of ${want} V. Each turn of its wire has an area of ${num(S)} m², and the coil turns ${n} times a second in a field of ${num(B)} tesla. How many turns of wire does it need?`,
          right: { value: Math.round(turns), why: `One turn of wire gives S B ω = ${num(S)} × ${num(B)} × ${num(w)} = ${num(S * B * w)} V. So ${want} / ${num(S * B * w)} = ${num(turns)} turns.` },
          wrong: [
            { value: turns * 2 * Math.PI, why: "You left out the 2π. The formula needs radians a second, not turns a second.", mistake: "units-slipped", work: [`${want} / (${num(S)} × ${num(B)} × ${n}) = ${num(turns * 2 * Math.PI)}`] },
            { value: want * S * B * w, why: "You multiplied by what one turn gives. Ask instead how many times it fits into the voltage.", mistake: "upside-down", work: [`${want} × ${num(S * B * w)} = ${num(want * S * B * w)}`] },
            { value: want / (B * w), why: "You left out the area. A larger turn gives more voltage, so you need fewer of them.", mistake: "one-part-only", work: [`${want} / (${num(B)} × ${num(w)}) = ${num(want / (B * w))}`] },
          ],
          typed: { unit: "turns", hint: "How many volts does a single turn of wire give?" },
          solution: [`ω = 2π × ${n} = ${num(w)} radians a second.`, `A single turn of wire gives a peak of S B ω = ${num(S)} × ${num(B)} × ${num(w)} = ${num(S * B * w)} V.`, `So ${want} V takes ${want} / ${num(S * B * w)} = ${num(turns)} turns.`],
          sense: "In practice you'd add a few more turns, because the wire uses up some of the voltage itself once a current flows.",
          proof: () => solve((k) => k * slope((t) => S * B * Math.sin(w * t), 0, 1e-7) - want, 0.1, 1e5),
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const deg = r.pick([20, 30, 40, 45, 50, 60, 70, 120, 150]), ms = (deg / 360 / n) * 1000, U = V * Math.sin((deg * Math.PI) / 180), C = V * Math.cos((deg * Math.PI) / 180);
        if (Math.abs(Math.abs(C) - U) < 0.05 * U && deg !== 45) return null;
        return either(r, {
          question: `A coil with N S B = ${num(flux)} tesla-square meters turns ${n} times a second. At the start the field goes straight through it. How large is the voltage when it has turned by ${deg}°?`,
          right: { value: U, why: `The peak is ${num(flux)} × ${num(w)} = ${num(V)} V. The angle counts from the largest flux, so the voltage goes as the sine: ${num(V)} × sin ${deg}° = ${num(U)} V.` },
          wrong: [
            { value: Math.abs(C), why: "You took the cosine, but that one belongs to the flux. The voltage starts from zero when the flux is largest.", mistake: "steady-or-changing", work: [`${num(V)} × cos ${deg}° = ${num(C)} V`] },
            { value: V, why: "That's the peak, which only comes when the coil has turned by 90° or 270°. You have to use the angle too.", mistake: "one-part-only", work: [`${num(flux)} × ${num(w)} = ${num(V)} V`] },
            { value: U / (2 * Math.PI), why: "You left out the 2π. The formula needs radians a second.", mistake: "units-slipped", work: [`${num(flux)} × ${n} × sin ${deg}° = ${num(U / (2 * Math.PI))} V`] },
          ],
          typed: { unit: "V", hint: "Find the peak voltage first. Then think about the start: the flux is largest there, so what's the voltage?" },
          solution: [`Peak voltage: N S B ω = ${num(flux)} × 2π × ${n} = ${num(V)} V.`, "At the start the flux is at its highest, so for a moment it isn't changing, and the voltage is zero. From there it rises like a sine.", `After ${deg}° it is ${num(V)} × ${num(Math.sin((deg * Math.PI) / 180))} = ${num(U)} V.`],
          sense: `That's ${num(ms)} thousandths of a second after the start.`,
          proof: () => -slope(wave, ms / 1000, 1e-7),
        });
      }
      const R = r.pick([5, 10, 20, 50, 100, 200, 500]), I = V / R, twist = flux * I;
      if (I > 30 || I < 0.05) return null;
      if (kind === 1) return either(r, {
        question: `A generator with N S B = ${num(flux)} tesla-square meters turns ${n} times a second and feeds a heater of ${R} ohms. How hard does the field twist it back when the voltage is at its peak, in newton-meters?`,
        right: { value: twist, why: `The peak is ${num(V)} V, so the current is ${num(I)} A. The twist is N S B × I = ${num(flux)} × ${num(I)} = ${num(twist)} N·m.` },
        wrong: [
          { value: V * I, why: "That's the power, in watts. Divide it by ω to get the twist.", mistake: "stopped-early", work: [`${num(V)} × ${num(I)} = ${num(V * I)} W`] },
          { value: flux, why: "You left out the current. Without a current the coil isn't a magnet, and nothing twists it.", mistake: "one-part-only", work: [`N S B = ${num(flux)}`] },
          { value: (V * I) / n, why: "You divided the power by turns a second. The power is the twist times ω, and ω is in radians a second.", mistake: "units-slipped", work: [`${num(V * I)} / ${n} = ${num((V * I) / n)}`] },
        ],
        typed: { unit: "N·m", hint: "Find the voltage, then the current. That makes the coil a magnet with the moment N I S, and at the peak it's at right angles to the field." },
        solution: [`Peak voltage: ${num(flux)} × 2π × ${n} = ${num(V)} V.`, `At that moment the current is ${num(V)} / ${R} = ${num(I)} A.`, `A coil with a current is a magnet with the moment N I S, so at the peak the twist is N I S B = ${num(flux)} × ${num(I)} = ${num(twist)} N·m.`, `Check it with the power: ${num(twist)} × ${num(w)} = ${num(twist * w)} W, and ${num(V)} × ${num(I)} = ${num(V * I)} W.`],
        sense: `It's like a crank 30 cm long with a weight of ${num(twist / g / 0.3)} kg hanging on it. Without the heater the coil would turn freely.`,
        proof: () => { const e = slope((t) => flux * Math.sin(w * t), 0, 1e-7); return (e * (e / R)) / w; },
      });
      const mean = (V * I) / 2;
      return either(r, {
        question: `A generator with a peak voltage of ${num(V)} V feeds a heater of ${R} ohms. The sine squared averages ½. How many watts do you have to put into the crank on average, if there's no friction?`,
        right: { value: mean, why: `At the peak the power is ${num(V)}² / ${R} = ${num(V * I)} W, and the average is half of that: ${num(mean)} W.` },
        wrong: [
          { value: V * I, why: "That's the power at the peak. It drops to zero twice in every turn, and on average it's half.", mistake: "end-for-average", work: [`${num(V)}² / ${R} = ${num(V * I)} W`] },
          { value: 0, why: "It's true that the voltage averages to zero. But when it reverses, the current reverses too, so the heater gets warm both ways.", mistake: "one-part-only", work: ["Half of the time plus, half of the time minus"] },
          { value: (V * I) / 4, why: "You halved both the voltage and the current. But they rise and fall together, so their product averages to half, not a quarter.", mistake: "wrong-power", work: [`${num(V / 2)}² / ${R} = ${num((V * I) / 4)} W`] },
        ],
        typed: { unit: "W", hint: "The power is V² / R at each moment. The voltage follows the sine, so the power follows its square." },
        solution: [`At the peak the current is ${num(V)} / ${R} = ${num(I)} A, and the power is ${num(V)} × ${num(I)} = ${num(V * I)} W.`, "The voltage and the current both follow the sine, so the power follows its square.", `The square of the sine averages ½, so the average power is ${num(V * I)} / 2 = ${num(mean)} W.`, "Whatever the heater gets, your arm has to give. The field's twist takes exactly that much."],
        sense: `A person can keep up about 100 W for an hour. ${mean > 100 ? "So this takes more than one person." : "So this is doable."}`,
        proof: () => area((t) => (V * Math.sin(w * t)) ** 2 / R, 0, 1 / n) * n,
      });
    },
  },
  {
    id: "flux-per-ampere", name: "Inductance: how much flux for each ampere",
    spot: "You're given the turns, length and area of a coil, or two coils near each other, and asked for L or M. Or you know what one coil does to the other and need it the other way around.",
    teach: [
      "Think of a village with loudspeakers and people listening. How much gets heard in all depends on how many speakers there are and on how many ears. With two coils, the turns of the first are the speakers and the turns of the second are the ears, so M goes as N₁ × N₂. In a single coil the same turns do both jobs, so L goes as N².",
      "The rest is just the shape. A wide coil has room for more flux, so L grows with the area S. If you spread the same turns over a longer coil the field gets weaker, so the length l goes at the bottom. Put together, that's L = N² S / (ε₀ c² l), and with a second coil wound around it, M = N₁ N₂ S / (ε₀ c² l). The factor 1/(ε₀ c²) is 1.257 millionths.",
      "And a pair of coils has only one M, no matter which one speaks and which one listens. That's a gift, because you can work it out in the easy direction and use it in the other. How closely the two coils are tied together is given by k, in M = k √(L₁ L₂), and k is never above 1.",
    ],
    see: {
      demo: { plot: "solenoid" },
      guess: "The formula for L uses the field of an endless coil. Set the current to 2 A. How close does that come in the middle of a coil that's 20 cm long and 4 cm wide? And what about one that's only 4 cm long?",
      saw: "At 20 cm the field in the middle is 2.46 mT, and an endless coil would have 2.51 mT, so it's within 2 percent. At 4 cm it's only 1.78 mT, less than three quarters. So the simple formula works well for coils that are much longer than they are wide, and gives too much for short ones.",
    },
    plan: [
      "Change square centimeters to square meters (divide by 10,000) and centimeters to meters.",
      "For one coil take N², and for two coils N₁ × N₂. Multiply by the area and divide by the length of the coil that makes the field.",
      "Multiply by 1.257 millionths. That gives henries, and a millihenry is a thousandth of one.",
      "For the other direction use the same M, so you never have to work out the hard one.",
      "Voltage = M or L × (amperes per second).",
    ],
    say: {
      ask: "You wind twice as many turns on the same length of the same tube. Why does the inductance become four times as large, and not just twice?",
      points: ["Twice the turns make twice the field for the same current", "So twice the flux goes through each turn", "And there are twice as many turns to feel it", "That's two reasons, so two times two"],
      model: "The turns have two jobs. They make the field, and with twice as many turns the same current makes twice the field. They also feel the field, because the changing flux makes a voltage in each of them, and now there are twice as many voltages to add up. Twice as much in each turn, times twice as many turns, is four times.",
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
          const first = `${tiny}. When the current in the large one changes by ${rate} amperes per second, a voltage of ${num((M * rate) / 1000)} V appears in the small one.`;
          const solution = [`The first case gives us M: voltage / rate = ${num((M * rate) / 1000)} / ${rate} = ${num(M / 1000)} H.`, "M is the same in the other direction, no matter how different the two coils are.", `So ${num(M / 1000)} × ${other} = ${num(U / 1000)} V.`];
          const sense = "This saves a lot of work, because the field of a small loop inside a large coil would be hard to add up.";
          // Bring up both currents one after the other, in both orders. The energy of the field at the end must be the same.
          const back = () => { const there = (M / 1000) * 3 * 2; return solve((m) => m * 2 * 3 - there, 0, 1) * other; };
          if (other === rate) return {
            question: `${first} Now the current in the small one changes by ${rate} amperes per second instead. What appears in the large one?`, solution, sense,
            right: { text: `${num(U / 1000)} V`, value: "same", why: "One pair of coils has one M, whichever one starts. The rate is the same, so the voltage is too." },
            wrong: [
              { text: `Much less than ${num(U / 1000)} V, because the small coil makes only a weak field`, value: "less", why: "It's true that its field is weak. But the large coil has many turns to catch it with, and that makes up for it exactly.", mistake: "who-starts", work: ["A weak field, so a small voltage"] },
              { text: `Much more than ${num(U / 1000)} V, because the large coil has more turns`, value: "more", why: "It does have more turns, but they only get a weak field to catch, and it comes out even.", mistake: "who-starts", work: ["Many turns, so a large voltage"] },
            ],
            proof: () => (Math.abs(back() - U / 1000) < 1e-6 * U ? "same" : "other"),
          };
          return either(r, {
            question: `${first} Now the current in the small one changes by ${other} amperes per second instead. How many volts appear in the large one?`, solution, sense, proof: back,
            right: { value: U / 1000, why: `M is ${num((M * rate) / 1000)} / ${rate} = ${num(M / 1000)} H, and it's the same both ways. So ${num(M / 1000)} × ${other} = ${num(U / 1000)} V.` },
            wrong: [
              { value: (M * rate) / 1000, why: "M is the same, but now the current changes at a different rate.", mistake: "one-part-only", work: [`${num((M * rate) / 1000)} V, as before`] },
              { value: (M * rate * rate) / other / 1000, why: "You flipped the ratio. A faster change has to give more voltage, not less.", mistake: "upside-down", work: [`${num((M * rate) / 1000)} × ${rate} / ${other} = ${num((M * rate * rate) / other / 1000)} V`] },
              { value: M / 1000, why: "That's M, in henries. Multiply it by how fast the current changes to get the voltage.", mistake: "stopped-early", work: [`${num((M * rate) / 1000)} / ${rate} = ${num(M / 1000)}`] },
            ],
            typed: { unit: "V", hint: "One pair of coils has one M, whichever one starts. You can find it from the first case." },
          });
        }
        const k = r.pick([2, 3, 4, 5, 10]), start = r.pick([1, 2, 3, 5, 6, 8, 10, 12, 20, 25]), what = r.pick(["turns", "area", "length"] as const), factor = what === "turns" ? k * k : what === "area" ? k : 1 / k;
        const more = k === 2 ? "twice" : `${k} times`, say = { turns: `${more} as many turns, on the same length`, area: `the same turns and length, but ${more} the area`, length: `the same turns, spread over ${more} the length` }[what];
        return either(r, {
          question: `A long coil has an inductance of ${start} mH. What's the inductance, in millihenries, of a coil with ${say}?`,
          right: { value: start * factor, why: what === "turns" ? `The turns make the field and also feel it, so they count twice: ${k} × ${k} = ${k * k} times as much.` : what === "area" ? `${capital(more)} the area catches ${more} the flux, and nothing else changes.` : `Spread out like that, the turns make a field 1/${k} as strong, so there's 1/${k} of the flux.` },
          wrong: [
            { value: what === "turns" ? start * k : start * (what === "area" ? k * k : 1 / (k * k)), why: what === "turns" ? "The turns count twice: more turns make more field, and more turns feel it." : `The ${what} only counts once. It's the turns that count twice.`, mistake: "wrong-power", work: [`${start} ${what === "length" ? "/" : "×"} ${what === "turns" ? k : k * k} = ${num(what === "turns" ? start * k : start * (what === "area" ? k * k : 1 / (k * k)))}`] },
            { value: start / factor, why: what === "length" ? "It's the other way around. Over a greater length, the same turns make a weaker field." : "It's the other way around. This change gives you more flux, not less.", mistake: "upside-down", work: [`${start} ${what === "length" ? "×" : "/"} ${num(what === "length" ? k : factor)} = ${num(start / factor)}`] },
            { value: start, why: `The ${what} matters. The inductance is the flux through all the turns for each ampere.`, mistake: "one-part-only", work: ["The same kind of coil, the same L"] },
          ],
          typed: { unit: "mH", hint: "L = N² S / (ε₀ c² l). Which of these letters has changed?" },
          solution: ["In L = N² S / (ε₀ c² l) the turns count twice, the area counts once, and the length is at the bottom.", `With ${more} ${what === "turns" ? "as many turns" : `the ${what}`}, L becomes ${what === "length" ? `1/${k} of what it was` : `${factor === 2 ? "twice" : `${factor} times`} as large`}.`, `${start} ${what === "length" ? `/ ${k}` : `× ${factor}`} = ${num(start * factor)} mH.`],
          sense: "So for a large inductance you want many turns, close together, around a wide tube.",
          proof: () => { const make2 = (n: number, a: number, x: number) => counted(n, n, a, x); return (start * make2(what === "turns" ? 100 * k : 100, what === "area" ? k : 1, what === "length" ? k : 1)) / make2(100, 1, 1); },
        });
      }
      const text = `${num(N)} turns on a length of ${cm} cm`;
      if (level === 2) {
        const two = r.chance(0.4), N2 = r.pick([20, 30, 40, 50, 60, 80]), M = (MU * N * N2 * S * 1e-4) / l, value = (two ? M : L) * 1000, nn = two ? N * N2 : N * N;
        if (value < 0.02) return null;
        return either(r, {
          question: two ? `A long coil has ${text}, and each turn has an area of ${S} cm². Around its middle, ${N2} turns of a second coil are wound tightly. What's the mutual inductance M of the two, in millihenries? Take 1/(ε₀ c²) as ${MU_TEXT}.` : `A long coil has ${text}. Each turn has an area of ${S} cm². What's its inductance in millihenries? Take 1/(ε₀ c²) as ${MU_TEXT}.`,
          right: { value, why: `${two ? "M = N₁ N₂ S" : "L = N² S"} / (ε₀ c² l) = ${MU_TEXT} × ${plain(nn)} × ${plain(S * 1e-4)} / ${num(l)} = ${plain(value / 1000)} H, which is ${plain(value)} mH.` },
          wrong: [
            { value: value / (two ? N2 : N), why: two ? "You left out the turns of the second coil. Every one of them feels the field." : "The turns count twice, because they make the field and they also feel it.", mistake: two ? "one-part-only" : "wrong-power", work: [`${MU_TEXT} × ${num(N)} × ${plain(S * 1e-4)} / ${num(l)} = ${plain(value / 1000 / (two ? N2 : N))} H`] },
            { value: value * 100, why: "You counted 100 square centimeters in a square meter, but there are 10,000.", mistake: "units-slipped", work: [`${S} cm² taken as ${num(S / 100)} m²`, `${MU_TEXT} × ${plain(nn)} × ${num(S / 100)} / ${num(l)} = ${plain(value / 10)} H`] },
            { value: value * l, why: "You left out the length. The more the turns are spread out, the weaker their field.", mistake: "one-part-only", work: [`${MU_TEXT} × ${plain(nn)} × ${plain(S * 1e-4)} = ${plain((value * l) / 1000)}`] },
            { value: value / 1000, why: "That's in henries. One henry is 1,000 millihenries.", mistake: "units-slipped", work: [`${plain(value / 1000)} H`] },
          ],
          typed: { unit: "mH", hint: `${two ? "M = N₁ N₂ S" : "L = N² S"} / (ε₀ c² l), with the area in square meters and the length in meters.` },
          solution: [`In meters: S = ${S} cm² = ${plain(S * 1e-4)} m², and l = ${num(l)} m.`, two ? `The first coil makes the field, and each of the ${N2} turns of the second one feels it: N₁ N₂ = ${num(N)} × ${N2} = ${plain(nn)}.` : `The same ${num(N)} turns make the field and feel it: N² = ${plain(nn)}.`, `${MU_TEXT} × ${plain(nn)} × ${plain(S * 1e-4)} / ${num(l)} = ${plain(value / 1000)} H.`, `That's ${plain(value)} mH.`],
          sense: "An iron core would make this hundreds of times larger, because the iron adds its own field.",
          proof: () => counted(N, two ? N2 : N, S * 1e-4, l) * 1000,
        });
      }
      if (r.chance(0.5)) {
        const radius = r.pick([2, 3]) / 100, long = 0.5, n1 = r.pick([1000, 1500, 2000, 2500]), n2 = r.pick([10, 20, 30, 40, 50]), s = r.pick([0.5, 1, 2, 3, 4]), rate = r.pick([20, 50, 100, 200, 500]), M = (MU * n1 * n2 * s * 1e-4) / long, U = M * rate * 1000;
        return either(r, {
          question: `Inside a long coil (${num(n1)} turns on 50 cm, radius ${num(radius * 100)} cm) sits a small coil of ${n2} turns with ${num(s)} cm² each, in the middle and along the same axis. The current in the small coil changes by ${rate} amperes per second. What voltage appears in the long coil, in millivolts? Take 1/(ε₀ c²) as ${MU_TEXT}.`,
          right: { value: U, why: `M is the same both ways, so take the easy one and send the long coil's field through the small one. That gives M = ${plain(M)} H, and times ${rate} it's ${plain(U)} mV.` },
          wrong: [
            { value: (U * Math.PI * radius * radius) / (s * 1e-4), why: "You used the area of the long coil's opening. But in the easy direction the flux that counts goes through the small coil, so you need its area.", mistake: "who-starts", work: [`S = π × ${num(radius)}² = ${plain(Math.PI * radius * radius)} m²`] },
            { value: U / n2, why: "You left out the turns of the small coil. All of them help to make the field.", mistake: "one-part-only", work: [`${MU_TEXT} × ${num(n1)} × ${plain(s * 1e-4)} / 0.5 = ${plain(M / n2)} H`] },
            { value: U / rate, why: "That's M in millihenries. Multiply it by how fast the current changes to get the voltage.", mistake: "stopped-early", work: [`M = ${plain(M)} H`] },
          ],
          typed: { unit: "mV", hint: "The small coil's field is complicated. But M is the same both ways, so which direction is easy?" },
          solution: ["It would be hard to add up the small coil's field over all the turns of the long one. But M is the same both ways.", `In the easy direction, one ampere in the long coil makes a field of ${MU_TEXT} × ${num(n1)} / 0.5 = ${plain((MU * n1) / 0.5)} T, the same everywhere in the middle.`, `The flux through the small coil is ${n2} × ${plain(s * 1e-4)} × ${plain((MU * n1) / 0.5)} = ${plain(M)}, so M = ${plain(M)} H.`, `Now for the direction we were asked about: ${plain(M)} × ${rate} = ${plain(M * rate)} V, which is ${plain(U)} mV.`],
          sense: "It doesn't matter how wide the long coil is. As long as it's much longer than it is wide, the field in its middle doesn't depend on that.",
          // The hard direction after all: the field of the little coil is that of a small magnet. Add up its flux through every turn of the long coil.
          proof: () => { const moment = n2 * s * 1e-4; let all = 0; for (let i = 0; i < n1; i++) { const z = ((i + 0.5) / n1 - 0.5) * long; all += (MU * moment * radius * radius) / 2 / (radius * radius + z * z) ** 1.5; } return all * rate * 1000; },
        });
      }
      const L1 = r.pick([1, 2, 4, 5, 8, 9, 10, 16, 20, 25]), L2 = r.pick([1, 2, 4, 5, 8, 9, 10, 16, 20, 40]), k = r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 0.9]), root = Math.sqrt(L1 * L2), M = k * root, rate = r.pick([10, 20, 50, 100]), asksK = r.chance(0.4);
      if (L1 === L2) return null;
      return either(r, asksK ? {
        question: `Two coils have ${L1} mH and ${L2} mH. When the current in the first one changes by ${rate} amperes per second, a voltage of ${plain(M * rate)} millivolts appears in the second one. How large is their coupling k?`,
        right: { value: k, why: `M = ${plain(M * rate)} / ${rate} = ${plain(M)} mH, and √(${L1} × ${L2}) = ${num(root)} mH. So k = ${plain(M)} / ${num(root)} = ${num(k)}.` },
        wrong: [
          { value: M / (L1 * L2), why: "You left out the square root. With it, the top and the bottom are both in millihenries, so k is a plain number.", mistake: "wrong-power", work: [`${plain(M)} / (${L1} × ${L2}) = ${num(M / (L1 * L2))}`] },
          { value: M, why: "That's M, in millihenries. Now compare it with the largest M these two coils could have.", mistake: "stopped-early", work: [`${plain(M * rate)} / ${rate} = ${plain(M)}`] },
          { value: root / M, why: "You flipped the fraction. A coupling can never be larger than 1.", mistake: "upside-down", work: [`${num(root)} / ${plain(M)} = ${num(root / M)}`] },
        ],
        typed: { unit: "", hint: "First find M from the voltage. Then use M = k √(L₁ L₂)." },
        solution: [`The voltage gives M: ${plain(M * rate)} mV / ${rate} A/s = ${plain(M)} mH.`, `If all the flux of one coil went through the other, M would be √(${L1} × ${L2}) = ${num(root)} mH.`, `k = ${plain(M)} / ${num(root)} = ${num(k)}.`],
        sense: "In a good transformer k is above 0.99. For coils that just lie near each other it's much less.",
        proof: () => { const worst = (m: number) => solve((q) => L1 * L2 - q * q, 0, 1e3) / m; return 1 / worst(M); },
      } : {
        question: `Two coils have ${L1} mH and ${L2} mH, and their coupling is k = ${num(k)}. The current in the first one changes by ${rate} amperes per second. How many millivolts appear in the second one?`,
        right: { value: M * rate, why: `M = k √(L₁ L₂) = ${num(k)} × √(${L1} × ${L2}) = ${plain(M)} mH, and times ${rate} that's ${plain(M * rate)} mV.` },
        wrong: [
          { value: L1 * rate, why: "That's the voltage the first coil makes in itself. For the second one you need M.", mistake: "one-part-only", work: [`${L1} × ${rate} = ${num(L1 * rate)}`] },
          { value: k * L1 * L2 * rate, why: "You left out the square root. M is k times the root of L₁ L₂.", mistake: "wrong-power", work: [`${num(k)} × ${L1} × ${L2} × ${rate} = ${num(k * L1 * L2 * rate)}`] },
          { value: root * rate, why: "You left out the coupling. Only part of one coil's flux goes through the other.", mistake: "one-part-only", work: [`√(${L1} × ${L2}) × ${rate} = ${num(root * rate)}`] },
        ],
        typed: { unit: "mV", hint: "First find M = k √(L₁ L₂). Then the voltage is M × (rate of change of the current)." },
        solution: [`If all the flux were shared, M would be √(${L1} × ${L2}) = ${num(root)} mH.`, `With a coupling of ${num(k)} you get only that fraction of it: M = ${plain(M)} mH.`, `Voltage = M × rate = ${plain(M)} × ${rate} = ${plain(M * rate)} mV.`],
        sense: "It works the other way around too, from the second coil to the first, with the same M.",
        proof: () => { const m = solve((q) => (q * q) / (L1 * L2) - k * k, 0, 1e3); return m * rate; },
      });
    },
  },
  {
    id: "transformer", name: "Trading volts for amperes",
    spot: "Two coils sit on one iron core. You know the turns, volts and amperes on one side and want them on the other. Or the supply is a battery.",
    teach: [
      "Two people sit on a seesaw with arms of different lengths. The long arm moves far with little force, and the short one moves a little with a lot of force. Force times distance is the same on both sides, because a seesaw can't make energy. A transformer is a seesaw for electricity, with volts in place of the distance and amperes in place of the force.",
      "Why do the volts follow the turns? The same changing flux runs through every turn on the core, so every turn gets the same voltage, on both sides. Say it's half a volt for each turn. Then 400 turns have 200 volts, and 20 turns have 10 volts.",
      "The current goes the other way. If the lamp takes 5 amperes at 10 volts, that's 50 watts, and the supply has to give the same 50 watts at 200 volts, which takes only a quarter of an ampere. But all of this only works while the flux is changing. The steady current of a battery gets nothing across.",
    ],
    plan: [
      "Is the supply changing all the time? With a battery the other side gets nothing.",
      "Find the volts for each turn: the voltage on one side divided by its turns. It's the same on the other side.",
      "Volts × amperes is the same on both sides, if nothing is lost.",
      "Check it: the side with more turns has more volts and fewer amperes.",
    ],
    say: {
      ask: "A transformer turns 230 volts into 2,300. Isn't that energy out of nothing?",
      points: ["More volts don't mean more energy", "Power is volts times amperes", "The side with ten times the volts has a tenth of the current", "The power on both sides is the same, or a little less"],
      model: "No, because volts alone aren't energy. Power is volts times amperes, and the side with 2,300 volts has only a tenth of the current. So the same power comes out that went in, or really a little less, because the wire and the iron get warm. It's like a lever: it can trade force for distance, but it doesn't do any work of its own.",
    },
    step: "Trading volts for amperes",
    before: { lesson: "induction", what: "why every turn gets the same voltage, and why it takes a change" },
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
          question: `A transformer has ${num(n1)} turns on one side and ${num(n2)} on the other. You connect the side with ${num(n1)} turns to a ${E} volt battery. ${when} later you measure the voltage on the other side. What do you find?`,
          right: { ...V(0), why: "By now the battery's current is steady, and so is the field in the iron. Without a change there's no voltage." },
          wrong: [
            { ...V(out), why: "The ratio of the turns only works while the field is changing, and a battery makes a steady one.", mistake: "steady-or-changing", work: [`${E} × ${num(n2)} / ${num(n1)} = ${num(out)} V`] },
            { ...V(E), why: "The other coil isn't connected to the battery at all. Only a changing field could give it a voltage.", mistake: "one-part-only", work: [`${E} V from the battery`] },
            { ...V(E / ratio), why: "You flipped the ratio. But with a steady field nothing gets across anyway.", mistake: "upside-down", work: [`${E} × ${num(n1)} / ${num(n2)} = ${num(E / ratio)} V`] },
          ],
          solution: ["The voltage of each turn is the rate at which the flux in the iron changes.", "Right after you connect the battery the current grows, so for a moment there's a voltage on the other side.", "Now the current is steady. There's a lot of flux, but it isn't changing, so you get 0 V."],
          sense: "It's bad for the battery too. Only the resistance of the wire holds its current back, so it runs down quickly.",
          proof: () => { const field = (t: number) => 1 - Math.exp(-t * 5); return num(round(ratio * E * slope(field, 10), 6)); },
        };
      }
      if (level === 1) {
        const ask = r.chance(0.35);
        return either(r, {
          question: `A transformer has ${num(n1)} turns on the side of the supply, which gives ${V1} V of alternating voltage. ${ask ? `How many turns does the other side need to give ${num(V2)} V?` : `The other side has ${num(n2)} turns. What voltage does it give?`}`,
          right: ask ? { value: n2, why: `Each turn has ${num(each)} V, so for ${num(V2)} V you need ${num(V2)} / ${num(each)} = ${num(n2)} turns.` } : { value: V2, why: `The volts follow the turns: ${V1} × ${num(n2)} / ${num(n1)} = ${num(V2)} V.` },
          wrong: [
            { value: ask ? n1 / ratio : V1 / ratio, why: "You flipped the ratio. The side with more turns has more volts.", mistake: "upside-down", work: [ask ? `${num(n1)} × ${V1} / ${num(V2)} = ${num(n1 / ratio)}` : `${V1} × ${num(n1)} / ${num(n2)} = ${num(V1 / ratio)} V`] },
            { value: ask ? n1 : V1, why: ask ? "With the same number of turns you'd just get the same voltage as the supply." : "The voltage only stays the same if both sides have the same number of turns.", mistake: "one-part-only", work: [ask ? `${num(n1)} turns` : `${V1} V`] },
            { value: ask ? V2 : each, why: ask ? "That's the voltage. Now find out how many turns it takes, from what each turn gives." : "That's the voltage of a single turn, and the other side has many of them.", mistake: "stopped-early", work: [ask ? `${num(V2)}` : `${V1} / ${num(n1)} = ${num(each)} V`] },
          ],
          typed: { unit: ask ? "turns" : "V", hint: "How many volts does each turn have? It's the same on both sides." },
          solution: ask ? [volts[0], `To get ${num(V2)} V you need ${num(V2)} / ${num(each)} = ${num(n2)} turns.`] : volts,
          sense: ratio > 1 ? "It has more turns than the supply side, so it gives more volts." : "It has fewer turns than the supply side, so it gives fewer volts.",
          proof: () => { if (!ask) return wound(n2); let k = 0, sum = 0; while (sum < V2 - each / 2) { sum += each; k++; } return k; },
        });
      }
      const I2 = r.pick([0.1, 0.2, 0.5, 1, 1.5, 2, 3, 4, 5, 8, 10, 20]), P = V2 * I2, I1 = P / V1, load = r.pick(["a heater", "a motor", "a string of lamps", "a machine"]);
      if (P < 2 || P > 3000 || I1 > 60) return null;
      if (level === 2) return either(r, {
        question: `A transformer has ${num(n1)} turns on the side of the supply, which gives ${V1} V. The other side has ${num(n2)} turns and feeds ${load} that takes ${many(I2, "ampere")}. What current does the supply give, if nothing is lost?`,
        right: { value: I1, why: `The other side gives ${num(V2)} V × ${num(I2)} A = ${num(P)} W. The supply gives the same power at ${V1} V: ${num(P)} / ${V1} = ${num(I1)} A.` },
        wrong: [
          { value: I2 / ratio, why: "You let the current follow the turns, like the voltage. But volts times amperes has to be the same on both sides, so the current goes the other way.", mistake: "both-grow", work: [`${num(I2)} × ${num(n1)} / ${num(n2)} = ${num(I2 / ratio)} A`] },
          { value: I1 * ratio, why: "You used the ratio of the turns twice, but once is enough. The volts go one way, and the amperes go the other way by the same factor.", mistake: "wrong-power", work: [`${num(I2)} × (${num(n2)} / ${num(n1)})² = ${num(I1 * ratio)} A`] },
          { value: I2, why: "The current isn't the same on both sides. The power is.", mistake: "one-part-only", work: [`${num(I2)} A in, ${num(I2)} A out`] },
          { value: P, why: "That's the power, in watts. Now ask what current carries that much at the supply's voltage.", mistake: "stopped-early", work: [`${num(V2)} × ${num(I2)} = ${num(P)} W`] },
        ],
        typed: { unit: "A", hint: "First get the volts on the other side from the turns. Then use the fact that the power is the same on both sides." },
        solution: [...volts, `${capital(load)} takes ${num(V2)} × ${num(I2)} = ${num(P)} W.`, `The supply gives the same ${num(P)} W at ${V1} V: ${num(P)} / ${V1} = ${num(I1)} A.`],
        sense: ratio < 1 ? "The side with fewer turns has less voltage and more current, so it's wound with thicker wire." : "The side with more turns has more voltage and less current, so its wire can be thin.",
        proof: () => solve((i) => V1 * i - wound(n2) * I2, 0, 1e4),
      });
      if (r.chance(0.5)) {
        const eff = r.pick([80, 84, 85, 88, 90, 92]), n3 = n1 * r.pick([1 / 20, 1 / 10, 1 / 5, 1 / 4]), I3 = r.pick([0.5, 1, 2, 3, 4, 5]), V3 = (V1 * n3) / n1, P3 = V3 * I3, all = P + P3, two = r.chance(0.5), need = (two ? all : P / (eff / 100)) / V1;
        if (!Number.isInteger(n3) || n3 === n2 || n3 < 10 || P3 < 0.15 * P || P3 > 6 * P) return null;
        return either(r, {
          question: two ? `A transformer has ${num(n1)} turns on the side of the supply, which gives ${V1} V. It has two separate coils on the other side: one of ${num(n2)} turns that delivers ${many(I2, "ampere")}, and one of ${num(n3)} turns that delivers ${many(I3, "ampere")}. What current does the supply give, if nothing is lost?` : `A transformer has ${num(n1)} turns on the side of the supply, which gives ${V1} V. The other side has ${num(n2)} turns and feeds ${load} that takes ${many(I2, "ampere")}. Only ${eff} percent of the power that goes in comes out. What current does the supply give?`,
          right: { value: need, why: two ? `The two coils give ${num(P)} W and ${num(P3)} W, so ${num(all)} W together. At ${V1} V that's ${num(need)} A.` : `${num(P)} W comes out, and that's ${eff} percent of what goes in: ${num(P / (eff / 100))} W. At ${V1} V that's ${num(need)} A.` },
          wrong: two ? [
            { value: I1, why: "That's only for the first coil. The second one takes power from the same core.", mistake: "one-part-only", work: [`${num(P)} / ${V1} = ${num(I1)} A`] },
            { value: I2 + I3, why: "You added the currents. But they come at different voltages, so what adds up is the power.", mistake: "one-part-only", work: [`${num(I2)} + ${num(I3)} = ${num(I2 + I3)} A`] },
            { value: all, why: "That's the power, in watts. Now ask what current carries that much at the supply's voltage.", mistake: "stopped-early", work: [`${num(P)} + ${num(P3)} = ${num(all)} W`] },
          ] : [
            { value: I1, why: `You assumed that nothing is lost. But only ${eff} percent comes out, so more has to go in.`, mistake: "one-part-only", work: [`${num(P)} / ${V1} = ${num(I1)} A`] },
            { value: (I1 * eff) / 100, why: `The supply has to give more than what comes out, not less. Divide by ${num(eff / 100)}.`, mistake: "upside-down", work: [`${num(I1)} × ${num(eff / 100)} = ${num((I1 * eff) / 100)} A`] },
            { value: I2 / ratio, why: "You let the current follow the turns, like the voltage. But it's the power that gets passed on, so the current goes the other way.", mistake: "both-grow", work: [`${num(I2)} × ${num(n1)} / ${num(n2)} = ${num(I2 / ratio)} A`] },
            { value: P / (eff / 100), why: "That's the power that goes in, in watts. Divide it by the supply's voltage.", mistake: "stopped-early", work: [`${num(P)} / ${num(eff / 100)} = ${num(P / (eff / 100))} W`] },
          ],
          typed: { unit: "A", hint: two ? "Work out the power of each coil, because it's the powers that add up." : "Work out how many watts come out. Does more go in than that, or less?" },
          solution: two ? [`Each turn has ${V1} / ${num(n1)} = ${num(each)} V, so the two coils give ${num(V2)} V and ${num(V3)} V.`, `Their powers are ${num(V2)} × ${num(I2)} = ${num(P)} W and ${num(V3)} × ${num(I3)} = ${num(P3)} W.`, `Together that's ${num(all)} W, and all of it comes from the supply.`, `${num(all)} / ${V1} = ${num(need)} A.`] : [...volts, `${num(V2)} × ${num(I2)} = ${num(P)} W comes out.`, `That's ${eff} percent of what goes in, so ${num(P)} / ${num(eff / 100)} = ${num(P / (eff / 100))} W goes in.`, `${num(P / (eff / 100))} / ${V1} = ${num(need)} A.`],
          sense: two ? "Many machines need several voltages at once, so their transformers have several coils." : `The other ${num(P / (eff / 100) - P)} W turns into heat in the wire and the iron. That's why transformers get warm.`,
          proof: () => solve((i) => (two ? V1 * i - wound(n2) * I2 - wound(n3) * I3 : (V1 * i * eff) / 100 - wound(n2) * I2), 0, 1e4),
        });
      }
      const Rl = r.pick([2, 4, 5, 8, 10, 20, 50]), seen = Rl / (ratio * ratio), cur = V1 / seen;
      if (seen < 0.5 || seen > 40000 || cur > 100 || cur < 0.001) return null;
      return either(r, {
        question: `A transformer has ${num(n1)} turns on the side of the supply and ${num(n2)} on the other, which feeds a heater of ${Rl} ohms. Now you take the transformer away and connect a resistor straight to the supply. How many ohms does it need to draw the same current from the supply as before?`,
        right: { value: seen, why: `With 1 V from the supply, the heater gets ${num(ratio)} V and takes ${plain(ratio / Rl)} A, so the supply gives ${plain((ratio * ratio) / Rl)} A. To the supply it looks like ${num(seen)} Ω.` },
        wrong: [
          { value: Rl / ratio, why: "The turns count twice: once for the voltage, and again for the current.", mistake: "wrong-power", work: [`${Rl} × ${num(n1)} / ${num(n2)} = ${num(Rl / ratio)} Ω`] },
          { value: Rl, why: "The transformer changes both the volts and the amperes, so their ratio changes too.", mistake: "one-part-only", work: [`${Rl} Ω on both sides`] },
          { value: Rl * ratio * ratio, why: "You flipped the ratio. The side with more turns has more volts and fewer amperes, so it looks like the larger resistance.", mistake: "upside-down", work: [`${Rl} × (${num(n2)} / ${num(n1)})² = ${num(Rl * ratio * ratio)} Ω`] },
        ],
        typed: { unit: "Ω", hint: "Imagine the supply gives 1 volt. What voltage and current does the heater get, and what current does the supply give?" },
        solution: [`Suppose the supply gives 1 V. Then the heater gets ${num(n2)} / ${num(n1)} = ${num(ratio)} V.`, `It takes ${num(ratio)} / ${Rl} = ${plain(ratio / Rl)} A.`, `The power is the same on both sides, so the supply gives ${num(ratio)} × ${plain(ratio / Rl)} = ${plain((ratio * ratio) / Rl)} A.`, `If 1 V drives ${plain((ratio * ratio) / Rl)} A, the resistance is ${num(seen)} Ω.`],
        sense: "This is how you can match a small loudspeaker to an amplifier that needs a larger resistance.",
        proof: () => { const out = wound(n2), power = (out * out) / Rl; return V1 / (power / V1); },
      });
    },
  },
  {
    id: "current-mass", name: "A current with mass",
    spot: "The current in a coil grows, falls or gets stopped, and you're asked for a voltage or a time. Or a spark jumps when something is switched off.",
    teach: [
      "Push a heavy shopping cart. While you push it goes faster and faster, and when you let go it keeps rolling. Try to stop it within a hand's width and it hurts. A coil does the same thing with its current. While there's a voltage, the current keeps growing. Take the voltage away and, if there's no resistance, the current keeps going. Try to stop it all at once and you get a spark.",
      "The rule is V = L × (rate of change of I), just like F = m a. To make the current in a coil of 2 henries grow by 3 amperes every second, you need 6 volts. If the current isn't changing you need no voltage, however large it is.",
      "Real wire also has resistance, and that's like friction. It takes I R all the time. So a battery of V volts has V − I R left to make the current grow. At first that's everything, but once I R has grown to V there's nothing left, and the current levels off. The time this takes is about L / R.",
    ],
    see: {
      demo: { plot: "inductor" },
      guess: "With 40 mH and 10 ohms, the current gets to 63 percent in 4.0 ms. Suppose you want it to be twice as quick. Should you double the resistance or the inductance? And what does each one do to the current at the end?",
      saw: "Doubling the resistance makes it 2.0 ms, and doubling the inductance makes it 8.0 ms. But notice that the graph shows the share of the final value. With twice the resistance the final current is only half as large. In amperes per second the start is just as steep, because at the start only V / L counts.",
    },
    plan: [
      "Ask whether the current is changing. If it isn't, the coil itself needs no voltage, and only the resistance takes I R.",
      "If it is, find how many amperes per second. Watch out for thousandths of a second.",
      "Voltage of the coil = L × that rate, with L in henries.",
      "With a battery and a resistance: V = I R + L × (rate of change of I).",
      "Roughly how long does it take? About L / R.",
    ],
    say: {
      ask: "Why do you get a big spark when you unplug a running motor, but hardly any with a lamp on the same outlet?",
      points: ["The motor's coils have a large inductance, so their current acts as if it had a lot of mass", "Pulling the plug tries to stop it in a very short time", "A quick change of current in a coil makes a high voltage", "That voltage drives the current on through the air, and a lamp has hardly any inductance"],
      model: "The current in the motor's coils is like a heavy cart that's rolling. Pulling the plug tries to stop it within thousandths of a second, so the coil makes a voltage of L times that quick change, and that can be a thousand volts or more. It drives the current on through the air, and that's the spark. A lamp's current has hardly any of that mass, so it stops almost quietly.",
    },
    step: "A current with mass",
    before: { lesson: "newtons-laws", what: "F = m a, and why steady motion needs no force" },
    make: (r, level): Made | null => {
      const [what, amps] = r.pick([["a motor", [1, 2, 3, 4, 5, 6, 8, 10]], ["an electromagnet", [1, 2, 3, 4, 5, 6, 8, 10]], ["a crane magnet", [10, 20, 30, 40, 50]], ["a door magnet", [0.5, 1]], ["a brake magnet", [0.5, 1, 2, 3]], ["a large relay", [0.5, 1]]] as const);
      if (level === 1) {
        const L = r.pick([0.05, 0.1, 0.2, 0.25, 0.4, 0.5, 0.8, 1.5, 2, 3, 5]), rate = r.pick([2, 3, 4, 5, 8, 10, 20, 30, 40, 50]), V = L * rate, kind = r.pick([0, 1, 1, 2, 2]);
        if (kind === 0) {
          const I = r.pick([2, 3, 5, 10, 20, 50, 100, 300]), U = (x: number) => ({ text: `${num(x)} V`, value: num(x) });
          return {
            question: `A coil of ${num(L)} H is made of a metal that has no resistance at all when it's cold, and it's kept cold. A steady current of ${I} A runs around in it. What voltage does it take to keep it going?`,
            right: { ...U(0), why: "The current isn't changing, so the coil needs nothing. And without resistance, the wire needs nothing either." },
            wrong: [
              { ...U(L * I), why: "You multiplied by the current. But L goes with the change in current, in amperes per second, and here that's zero.", mistake: "steady-or-changing", work: [`${num(L)} × ${I} = ${num(L * I)} V`] },
              { ...U(I / L), why: "A coil doesn't hold back a steady current. Only resistance does, and here there isn't any.", mistake: "coil-is-resistor", work: [`${I} / ${num(L)} = ${num(I / L)} V`] },
            ],
            solution: ["Two things can take a voltage: a resistance, which takes I R, and a coil with a changing current, which takes L × (rate of change of I).", "There's no resistance, so I R = 0.", "The current isn't changing, so the coil takes nothing either. That makes 0 V."],
            sense: "It's like a cart without friction, which rolls on without a push. The magnets in hospital scanners run like this for years.",
            proof: () => { const current = () => I, wire = 0; return num(L * slope(current, 5) + I * wire); },
          };
        }
        const askL = kind === 2;
        return either(r, {
          question: askL ? `To make the current in a coil grow evenly by ${rate} amperes per second, you need ${num(V)} V. You can ignore the resistance of the wire. What's the inductance of the coil?` : `A coil of ${num(L)} H has hardly any resistance. You want its current to grow evenly by ${rate} amperes per second. What voltage does that take?`,
          right: askL ? { value: L, why: `L = V / (rate of change of I) = ${num(V)} / ${rate} = ${num(L)} H.` } : { value: V, why: `V = L × (rate of change of I) = ${num(L)} × ${rate} = ${num(V)} V.` },
          wrong: askL ? [
            { value: V * rate, why: "You multiplied. But if a small voltage makes the current grow quickly, the coil must have a small inductance.", mistake: "upside-down", work: [`${num(V)} × ${rate} = ${num(V * rate)}`] },
            { value: rate / V, why: "You flipped the fraction. One henry means one volt for each ampere per second.", mistake: "upside-down", work: [`${rate} / ${num(V)} = ${num(rate / V)}`] },
          ] : [
            { value: rate / L, why: "You divided by L. But a coil with more inductance needs more voltage for the same change.", mistake: "upside-down", work: [`${rate} / ${num(L)} = ${num(rate / L)}`] },
            { value: L / rate, why: "You divided by the rate. But a faster change needs more voltage, not less.", mistake: "upside-down", work: [`${num(L)} / ${rate} = ${num(L / rate)}`] },
          ],
          typed: { unit: askL ? "H" : "V", hint: "V = L × (rate of change of I), just like F = m a." },
          solution: ["In a coil, voltage plays the part of force, L plays the part of mass, and the rate at which the current grows plays the part of acceleration.", askL ? `L = ${num(V)} / ${rate} = ${num(L)} H.` : `V = L × rate = ${num(L)} × ${rate} = ${num(V)} V.`],
          sense: `After ten seconds the current would be ${rate * 10} A, but the voltage would still be the same ${num(V)} V.`,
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
            question: `The coil in ${what} has ${num(L)} H and carries ${num(I)} A. When it's switched off, the current drops to zero within ${num(ms)} ${ms === 1 ? "thousandth" : "thousandths"} of a second. What voltage does the coil make, on average?`,
            right: { value: V, why: `The current changes by ${num(I)} A in ${plain(ms / 1000)} s, which is ${num(I / (ms / 1000))} amperes per second. So ${num(L)} × ${num(I / (ms / 1000))} = ${num(V)} V.` },
            wrong: [
              { value: L * I, why: "You multiplied by the current itself. But what counts is how fast it changes, so you still need the time.", mistake: "steady-or-changing", work: [`${num(L)} × ${num(I)} = ${num(L * I)}`] },
              { value: V / 1000, why: "You used the time in milliseconds, but the formula needs seconds.", mistake: "units-slipped", work: [`${num(L)} × ${num(I)} / ${num(ms)} = ${num(V / 1000)}`] },
              { value: L * I * ms, why: "You multiplied by the time. But a quicker stop has to give a higher voltage, not a lower one.", mistake: "upside-down", work: [`${num(L)} × ${num(I)} × ${num(ms)} = ${num(L * I * ms)}`] },
            ],
            typed: { unit: "V", hint: "At this pace, how many amperes would the current lose in a full second? A thousandth of a second is 0.001 s." },
            solution: [`The current drops by ${num(I)} A in ${plain(ms / 1000)} s.`, `At this pace it would lose ${num(I)} / ${plain(ms / 1000)} = ${num(I / (ms / 1000))} A in a full second.`, `V = L × rate = ${num(L)} × ${num(I / (ms / 1000))} = ${num(V)} V.`],
            sense: V > 1000 ? "That's enough for a spark across a tiny gap, and that's what you see at the switch." : "Without a sudden stop the coil would never make a voltage like that.",
            proof: () => { const T = ms / 1000; return area((t) => -L * slope((s) => I * (1 - (s / T) ** 2), t, T * 1e-5), 0, T) / T; },
          });
        }
        const V = r.pick([6, 9, 12, 24]), R = r.pick([0.5, 1, 1.5, 2, 3, 4]);
        if (r.chance(0.5)) return L / R < 0.08 ? null : either(r, {
          question: `The coil in ${what} has ${num(L)} H, and its wire has a resistance of ${ohms(R)}. It carries a steady current of ${num(I)} A. What voltage does that take?`,
          right: { value: I * R, why: `The current is steady, so the inductance takes nothing. Only the wire does: I R = ${num(I)} × ${num(R)} = ${num(I * R)} V.` },
          wrong: [
            { value: I * L, why: "You multiplied by L. But L goes with the change in current, and this current is steady.", mistake: "steady-or-changing", work: [`${num(I)} × ${num(L)} = ${num(I * L)} V`] },
            { value: I * (R + L), why: "You added L to the resistance, as if the coil were a second resistor. But it only holds back changes.", mistake: "coil-is-resistor", work: [`${num(I)} × (${num(R)} + ${num(L)}) = ${num(I * (R + L))} V`] },
            { value: I / R, why: "You divided. But with more resistance you need more voltage for the same current.", mistake: "upside-down", work: [`${num(I)} / ${num(R)} = ${num(I / R)}`] },
          ],
          typed: { unit: "V", hint: "When the current is steady, which of the two matters, L or R?" },
          solution: ["The full rule is V = I R + L × (rate of change of I).", "The current is steady, so its rate of change is zero, and the second part drops out.", `That leaves I R = ${num(I)} × ${num(R)} = ${num(I * R)} V.`],
          sense: "It's like a cart on a level road. Once it's rolling, you only have to push against the friction.",
          proof: () => { let i = 0; const feed = I * R, dt = L / R / 500; for (let n = 0; n < 20000; n++) i += ((feed - i * R) / L) * dt; return i * R; },
        });
        const J = r.pick([0.5, 1, 1.5, 2, 3, 4, 5, 6]), t = (L * J) / V;
        return either(r, {
          question: `You connect a ${V} volt battery to a coil of ${num(L)} H with hardly any resistance. How many seconds does it take for the current to reach ${many(J, "ampere")}?`,
          right: { value: t, why: `The current grows by V / L = ${V} / ${num(L)} = ${num(V / L)} A every second. So reaching ${num(J)} A takes ${num(J)} / ${num(V / L)} = ${num(t)} s.` },
          wrong: [
            { value: V / L, why: "That's how many amperes you gain every second. Now ask how long it takes to reach the current you want.", mistake: "stopped-early", work: [`${V} / ${num(L)} = ${num(V / L)}`] },
            { value: 1 / t, why: "You flipped the fraction. With more inductance it has to take longer.", mistake: "upside-down", work: [`${V} / (${num(L)} × ${num(J)}) = ${num(1 / t)}`] },
            { value: J / V, why: "You left out the inductance. It tells you how slowly the current gets going.", mistake: "one-part-only", work: [`${num(J)} / ${V} = ${num(J / V)}`] },
          ],
          typed: { unit: "s", hint: "How many amperes does the battery add every second? V = L × that." },
          solution: [`V = L × rate, so the current grows by ${V} / ${num(L)} = ${num(V / L)} A every second.`, "Without resistance that never changes, so the current grows evenly.", `Reaching ${num(J)} A takes ${num(J)} / ${num(V / L)} = ${num(t)} s.`],
          sense: "It's like pushing steadily on a cart with no friction, so that its speed grows evenly.",
          proof: () => { let i = 0, n = 0; const dt = t / 5000; while (i < J) { i += (V / L) * dt; n++; } return n * dt; },
        });
      }
      const V = r.pick([6, 9, 12, 24, 36]), R = r.pick([0.5, 1, 1.5, 2, 3, 4, 5, 6]), L = r.pick([0.02, 0.05, 0.1, 0.2, 0.3, 0.5, 0.8]), end = V / R, share = r.pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8]), I = end * share, rate = (V - I * R) / L, start = `You connect a ${V} volt battery to a coil of ${num(L)} H whose wire has a resistance of ${ohms(R)}.`;
      /** Lets the current grow in small steps, and calls out at a given time or a given current. */
      const grow = (stop: (i: number, t: number) => boolean) => { let i = 0, time = 0; const dt = L / R / 20000; while (!stop(i, time)) { const half = i + (((V - i * R) / L) * dt) / 2; i += ((V - half * R) / L) * dt; time += dt; } return { i, time }; };
      if (r.chance(0.5)) return either(r, {
        question: `${start} At one moment the current has reached ${num(I)} A. How fast is it growing right then, in amperes per second?`,
        right: { value: rate, why: `The wire takes ${num(I)} × ${num(R)} = ${num(I * R)} V, and the other ${num(V - I * R)} V makes the current grow: ${num(V - I * R)} / ${num(L)} = ${num(rate)} A/s.` },
        wrong: [
          { value: V / L, why: "That was the rate at the very start, when there was no current yet. Now the resistance takes part of the voltage.", mistake: "one-part-only", work: [`${V} / ${num(L)} = ${num(V / L)}`] },
          { value: (I * R) / L, why: "You used the resistance's share of the voltage. It's what's left over that makes the current grow.", mistake: "coil-is-resistor", work: [`${num(I * R)} / ${num(L)} = ${num((I * R) / L)}`] },
          { value: V - I * R, why: "That's the voltage left for the coil. Divide it by L to get the rate.", mistake: "stopped-early", work: [`${V} − ${num(I * R)} = ${num(V - I * R)} V`] },
          { value: 0, why: "It's only zero at the end, when the resistance takes the whole voltage. Here there's still some left.", mistake: "steady-or-changing", work: ["The battery is steady, so the current is steady"] },
        ],
        typed: { unit: "A/s", hint: "Split up the voltage. What does the resistance take at this current, and what's left for the coil?" },
        solution: ["The battery's voltage has two jobs: V = I R + L × (rate of change of I).", `Right now the resistance takes ${num(I)} × ${num(R)} = ${num(I * R)} V.`, `That leaves ${V} − ${num(I * R)} = ${num(V - I * R)} V for the coil.`, `So the rate is ${num(V - I * R)} / ${num(L)} = ${num(rate)} A/s.`],
        sense: `At the start it was ${num(V / L)} A/s, and at the end, when the current is ${num(end)} A, it'll be zero.`,
        proof: () => { const a = grow((i) => i >= I), b = grow((_i, t) => t >= a.time * 1.001 + 1e-9); return (b.i - a.i) / (b.time - a.time); },
      });
      const tau = (L / R) * 1000;
      return either(r, {
        question: `${start} The current climbs and levels off. How many thousandths of a second does it take to reach 63 percent of its final value?`,
        right: { value: tau, why: `That's the time L / R = ${num(L)} / ${num(R)} = ${num(L / R)} s, or ${num(tau)} thousandths. The battery's voltage doesn't matter.` },
        wrong: [
          { value: L * R * 1000, why: "You multiplied. But with more resistance it settles sooner, because the final current is smaller.", mistake: "upside-down", work: [`${num(L)} × ${num(R)} = ${num(L * R)}`] },
          { value: (L / V) * 1000, why: "You divided by the voltage. A stronger battery makes the current grow faster, but it also has farther to go, and the two cancel.", mistake: "one-part-only", work: [`${num(L)} / ${V} = ${num(L / V)} s`] },
          { value: L / R, why: "That's in seconds. The question asks for thousandths.", mistake: "units-slipped", work: [`${num(L)} / ${num(R)} = ${num(L / R)} s`] },
          { value: tau * 0.63, why: "At its first pace the current would be done after L / R. But it slows down along the way, so in that time it only reaches 63 percent.", mistake: "one-part-only", work: [`0.63 × ${num(tau)} = ${num(tau * 0.63)}`] },
        ],
        typed: { unit: "ms", hint: "More inductance makes it slower, and more resistance makes it settle sooner. Which fraction of L and R does that?" },
        solution: [`At the start the current grows at V / L = ${num(V / L)} A/s, and it's headed for V / R = ${num(end)} A.`, `At that pace it would get there after ${num(end)} / ${num(V / L)} = ${num(L / R)} s. That's just L / R, and the voltage has canceled out.`, "It really slows down along the way, because the resistance takes more and more of the voltage. So in this time it only reaches 63 percent.", `So the time we want is ${num(L)} / ${num(R)} = ${num(L / R)} s = ${num(tau)} thousandths of a second.`],
        sense: "After five times as long, it's within one percent of the end.",
        proof: () => grow((i) => i >= end * (1 - Math.exp(-1))).time * 1000,
      });
    },
  },
  {
    id: "field-energy", name: "The energy in the field",
    spot: "You're asked what it costs to start a current, how much energy a field holds, or which way two coils push each other.",
    teach: [
      "Imagine filling a bathtub through a hole in the bottom. The first liters go in easily, but the last ones have to be pushed in against all the water above. Starting a current is like that. The first ampere is nearly free and the last one is expensive, so on average you pay half of the last price. That's where the ½ in ½ L I² comes from.",
      "The energy sits where the field is. Each cubic meter holds ½ B² / (1.257 millionths) joules, which is the same as ½ ε₀ c² B². So 1 tesla holds about 398,000 joules in a cubic meter, and half that field holds only a quarter as much. If the field isn't even, you add it up piece by piece. For a cable, that gives the ln(b/a).",
      "Two coils hold ½ L₁ I₁² + ½ L₂ I₂², plus M I₁ I₂ if they help each other, or minus that if they work against each other. Now move them while the supplies hold both currents steady. The supplies pay 2 I₁ I₂ ΔM. Half of that goes into the field, and the other half moves the coils. So the force is I₁ I₂ × (slope of M), toward where M grows.",
    ],
    see: {
      demo: { plot: "wire" },
      guess: "Around a wire with 3 A the field is 60 microtesla at 1 cm. Read it off at 2 cm. How does the energy in each cubic meter compare at the two places? Is it half as much, or even less?",
      saw: "At 2 cm the field is 30 microtesla, half as much. The energy goes as the square, so each cubic meter there holds a quarter. But a thin tube around the wire has twice the room at 2 cm, so it holds half as much as one at 1 cm. That's the 1/r that adds up to the ln(b/a) of the cable.",
    },
    plan: [
      "The energy of a current is ½ L I². Square the current, and use L in henries.",
      "The energy in each cubic meter is ½ B² divided by 1.257 millionths. Multiply it by the volume in cubic meters.",
      "For two coils, add M I₁ I₂ if they help each other, and subtract it if they don't.",
      "For a force with steady currents, take I₁ I₂ × (change of M for each meter). It points toward where M grows.",
    ],
    say: {
      ask: "When you switch off a coil there's a spark, even though the battery is already disconnected. Where does its energy come from?",
      points: ["Starting the current cost energy, ½ L I²", "That energy wasn't lost. It was in the magnetic field", "When the current stops, the field disappears", "Its energy has to go somewhere, so it goes into the spark"],
      model: "When the current was started, the battery had to work against the voltage that the growing field made. That work, ½ L I², was stored in the field, in the space in and around the coil. When I cut the wire, the field collapses, and its energy can't just vanish. For a moment it drives the current on through the air, and there it turns into light and heat.",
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
            { value: 2 * U, why: "You left out the half. The first bit of current costs almost nothing, and only the last bit costs the full price.", mistake: "end-for-average", work: [`${num(L)} × ${num(I)}² = ${plain(2 * U)}`] },
            { value: (L * I) / 2, why: "You have to square the current. Twice the current costs four times the energy.", mistake: "wrong-power", work: [`½ × ${num(L)} × ${num(I)} = ${plain((L * I) / 2)}`] },
            { value: (L * L * I) / 2, why: "The square belongs to the current, not to L.", mistake: "wrong-power", work: [`½ × ${num(L)}² × ${num(I)} = ${plain((L * L * I) / 2)}`] },
          ],
          typed: { unit: "J", hint: "It's built like ½ m v², with L for the mass and I for the speed." },
          solution: ["Starting a current is like getting a cart up to speed, so it costs ½ L I², just like ½ m v².", `${num(I)}² = ${num(I * I)}, and ½ × ${num(L)} × ${num(I * I)} = ${plain(U)} J.`],
          sense: U > 1 ? `That would lift 1 kg by ${num(U / g)} m.` : "That isn't much, but it's enough for a small spark at the switch.",
          proof: () => pays(L, I),
        });
        const [where, fields] = r.pick([["The gap of an iron magnet", [0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.4]], ["The inside of a research magnet", [2, 2.5, 4, 5, 6, 7, 8, 9]], ["The magnet of a hospital scanner", [0.5, 1, 1.2, 3]], ["The inside of a long coil", [0.02, 0.05, 0.1, 0.2, 0.3]]] as const), B = r.pick<number>(fields), u = density(B), [k, unit] = joule(u);
        return either(r, {
          question: `${where} holds a field of ${num(B)} tesla. How much energy does each cubic meter of it hold, in ${names[unit]}? Take 1/(ε₀ c²) as ${MU_TEXT}.`,
          right: { value: u / k, why: `½ × ${num(B)}² / (${MU_TEXT}) = ${plain(u)} J, or ${num(u / k)} ${unit}.` },
          wrong: [
            { value: (2 * u) / k, why: "You left out the half. It's there because the field is built up from zero.", mistake: "end-for-average", work: [`${num(B)}² / (${MU_TEXT}) = ${plain(2 * u)} J`] },
            { value: B / 2 / MU / k, why: "You have to square the field. Twice the field holds four times the energy.", mistake: "wrong-power", work: [`½ × ${num(B)} / (${MU_TEXT}) = ${plain(B / 2 / MU)} J`] },
            { value: (B * B) / 2, why: "That's only ½ B². You still have to divide it by the 1.257 millionths.", mistake: "stopped-early", work: [`½ × ${num(B)}² = ${num((B * B) / 2)}`] },
          ],
          typed: { unit, hint: "The formula is ½ ε₀ c² B². Since 1/(ε₀ c²) is 1.257 millionths, divide ½ B² by that." },
          solution: [`½ B² = ½ × ${num(B)}² = ${num((B * B) / 2)}.`, `Divided by ${MU_TEXT}, that's ${plain(u)} J in each cubic meter${k === 1 ? "" : `, which is ${num(u / k)} ${unit}`}.`],
          sense: "For comparison, a liter of gasoline holds about 32 million joules.",
          // Take a real coil with this field, work out ½ L I², and share it among its cubic meters.
          proof: () => { const N = 700, l = 1.3, S = 0.02, I2 = (B * l) / (MU * N); return pays((MU * N * N * S) / l, I2) / (S * l) / k; },
        });
      }
      if (level === 2) {
        if (r.chance(0.55)) {
          const [where, fields, spaces] = r.pick([["A magnet in a laboratory", [0.5, 1, 1.5, 2], [1, 2, 5, 10]], ["A small research magnet", [3, 4, 5, 7, 9], [1, 2, 5, 10, 50]], ["The magnet of a hospital scanner", [0.5, 1, 1.5, 3], [1500, 2000, 3000]], ["A large research magnet", [2, 3, 4, 5], [200, 500, 1000, 2000]], ["A magnet for storing energy", [2, 3, 4, 5], [100, 200, 500, 2000]]] as const);
          const B = r.pick<number>(fields), liters = r.pick<number>(spaces), U = (density(B) * liters) / 1000, [k, unit] = joule(U);
          return either(r, {
            question: `${where} has a field of ${num(B)} tesla in a space of ${num(liters)} ${liters === 1 ? "liter" : "liters"}, with no iron in it. How much energy is in this field, in ${names[unit]}? Take 1/(ε₀ c²) as ${MU_TEXT}.`,
            right: { value: U / k, why: `Each cubic meter holds ½ × ${num(B)}² / (${MU_TEXT}) = ${plain(density(B))} J. Times ${num(liters / 1000)} m³, that's ${plain(U)} J.` },
            wrong: [
              { value: (2 * U) / k, why: "You left out the half: ½ ε₀ c² B². It's there because the field is built up from zero.", mistake: "end-for-average", work: [`${plain(2 * density(B))} × ${num(liters / 1000)} = ${plain(2 * U)} J`] },
              { value: U / B / k, why: "You have to square the field. Twice the field holds four times the energy.", mistake: "wrong-power", work: [`½ × ${num(B)} / (${MU_TEXT}) × ${num(liters / 1000)} = ${plain(U / B)} J`] },
              { value: density(B) / k, why: `That's for one cubic meter. Here ${liters < 1000 ? `you only have ${num(liters / 1000)} of one` : `you have ${num(liters / 1000)} of them`}.`, mistake: "one-part-only", work: [`${plain(density(B))} J`] },
              { value: (U * 1000) / k, why: "A liter is a thousandth of a cubic meter, not a whole one.", mistake: "units-slipped", work: [`${plain(density(B))} × ${num(liters)} = ${plain(U * 1000)} J`] },
            ],
            typed: { unit, hint: "First find the energy in one cubic meter. Then how many cubic meters are there? One cubic meter is 1,000 liters." },
            solution: [`In each cubic meter: ½ B² / (${MU_TEXT}) = ${plain(density(B))} J.`, `The space is ${num(liters)} ${liters === 1 ? "liter" : "liters"} = ${num(liters / 1000)} m³.`, `Together ${plain(density(B))} × ${num(liters / 1000)} = ${plain(U)} J${k === 1 ? "" : `, which is ${num(U / k)} ${unit}`}.`],
            sense: U < 5000 ? `That would lift 10 kg by ${num(U / g / 10)} m.` : `A magnet like this has to be switched off slowly, because all of the ${num(U / k)} ${unit} has to go somewhere.`,
            proof: () => { const l = 1, S = liters / 1000, N = 500, I = (B * l) / (MU * N); return pays((MU * N * N * S) / l, I) / k; },
          });
        }
        const L = r.pick([0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5]), I = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), U = round((L * I * I) / 2, 5);
        return either(r, {
          question: `A coil of ${num(L)} H has to store ${plain(U)} J in its field. What current does it need?`,
          right: { value: I, why: `½ L I² = ${plain(U)}, so I² = 2 × ${plain(U)} / ${num(L)} = ${num(I * I)}, and I = ${I} A.` },
          wrong: [
            { value: Math.sqrt(U / L), why: "You left out the ½. Solve ½ L I² for I².", mistake: "end-for-average", work: [`√(${plain(U)} / ${num(L)}) = ${num(Math.sqrt(U / L))}`] },
            { value: I * I, why: "That's the square of the current. You still have to take the root.", mistake: "stopped-early", work: [`2 × ${plain(U)} / ${num(L)} = ${num(I * I)}`] },
            { value: I * L, why: "You multiplied by L. But a coil with more inductance holds the same energy with less current.", mistake: "upside-down", work: [`√(2 × ${plain(U)} × ${num(L)}) = ${num(I * L)}`] },
            { value: U / L, why: "You treated the energy as if it grew evenly with the current, but it goes as the square.", mistake: "wrong-power", work: [`${plain(U)} / ${num(L)} = ${num(U / L)}`] },
          ],
          typed: { unit: "A", hint: "Solve ½ L I² for I², and then take the root." },
          solution: [`½ L I² = ${plain(U)} J.`, `So I² = 2 × ${plain(U)} / ${num(L)} = ${num(I * I)}.`, `Taking the root gives ${I} A.`],
          sense: `With twice this current it would hold four times as much, ${num(4 * U)} J.`,
          proof: () => solve((i) => pays(L, i) - U, 0, 1000),
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const a = r.pick([0.4, 0.5, 0.8, 1, 1.2, 1.5]), times = r.pick([2, 2.5, 3, 3.5, 4, 5, 6, 8]), b = round(a * times, 4), long = r.pick([2, 5, 10, 20, 50, 100]), each = (MU * Math.log(times)) / (2 * Math.PI), L = each * long * 1e6;
        return either(r, {
          question: `A cable has an inner wire with a radius of ${num(a)} mm and an outer tube with a radius of ${num(b)} mm. The current runs out along the skin of the wire and back along the tube. What's the inductance of ${long} m of it, in microhenries? Take 1/(ε₀ c²) as ${MU_TEXT}.`,
          right: { value: L, why: `Each meter has ${MU_TEXT} × ln(${num(times)}) / (2π) = ${plain(each)} H. Times ${long} m, that's ${num(L)} µH.` },
          wrong: [
            { value: L * 2 * Math.PI, why: "You left out the 2π. At a distance r, the field runs around a circle 2π r long.", mistake: "one-part-only", work: [`${MU_TEXT} × ${num(Math.log(times))} × ${long} = ${plain(L * 2 * Math.PI * 1e-6)} H`] },
            { value: (L * times) / Math.log(times), why: "You used b/a itself. But adding up all the thin tubes with Δr / r gives its natural logarithm.", mistake: "wrong-power", work: [`${MU_TEXT} × ${num(times)} × ${long} / (2π) = ${plain((L * times * 1e-6) / Math.log(times))} H`] },
            { value: L / long, why: "That's for a single meter. Now use the whole length.", mistake: "stopped-early", work: [`${plain(each)} H for each meter`] },
          ],
          typed: { unit: "µH", hint: "Each meter has L = ln(b/a) / (2π ε₀ c²). A microhenry is a millionth of a henry." },
          solution: ["Between the wire and the tube the field is I / (2π ε₀ c² r). The energy in a thin tube of thickness Δr goes as Δr / r, and all of those add up to ln(b/a).", "Comparing that with ½ L I² gives L = ln(b/a) / (2π ε₀ c²) for each meter.", `b/a = ${num(b)} / ${num(a)} = ${num(times)}, and ln ${num(times)} = ${num(Math.log(times))}.`, `${MU_TEXT} × ${num(Math.log(times))} / 6.283 = ${plain(each)} H for each meter, and for ${long} m ${num(L)} µH.`],
          sense: "Only the ratio of the two radii counts, so a cable that's twice as thick in every part has the same inductance.",
          // Add up the energy of the field between wire and tube for 1 A, and compare with ½ L I².
          proof: () => { const u = area((x) => ((MU / (2 * Math.PI * x)) ** 2 / 2 / MU) * 2 * Math.PI * x, a / 1000, b / 1000, 20000); return 2 * u * long * 1e6; },
        });
      }
      if (kind === 1) {
        const L1 = r.pick([2, 4, 5, 8, 10]), L2 = r.pick([2, 4, 5, 8, 10]), M = r.pick([1, 1.5, 2, 3, 4]), I1 = r.pick([2, 3, 4, 5, 6, 10]), I2 = r.pick([2, 3, 4, 5, 6, 8]), helps = r.chance(0.5), alone = (L1 * I1 * I1 + L2 * I2 * I2) / 2, both = M * I1 * I2, U = alone + (helps ? both : -both);
        if (M * M >= 0.8 * L1 * L2 || both < 0.12 * alone || U < 0.1 * alone) return null;
        return either(r, {
          question: `Two coils of ${L1} and ${L2} mH lie close together, with M = ${num(M)} mH. The first one carries ${I1} A and the second ${I2} A, and their fields ${helps ? "point the same way" : "point against each other"}. How much energy is in the field altogether, in thousandths of a joule?`,
          right: { value: U, why: `On their own they hold ${num((L1 * I1 * I1) / 2)} and ${num((L2 * I2 * I2) / 2)} mJ. Together there's M I₁ I₂ = ${num(both)} mJ ${helps ? "more" : "less"}, so it's ${plain(U)} mJ.` },
          wrong: [
            { value: alone, why: "You added what each coil holds on its own. But their fields overlap, and the energy goes as the square of the total field.", mistake: "one-part-only", work: [`${num((L1 * I1 * I1) / 2)} + ${num((L2 * I2 * I2) / 2)} = ${num(alone)}`] },
            { value: helps ? alone - both : alone + both, why: helps ? "The fields help each other here, so the total field is stronger and holds more energy, not less." : "The fields work against each other here, so the total field is weaker and holds less energy, not more.", mistake: "upside-down", work: [`${num(alone)} ${helps ? "−" : "+"} ${num(both)} = ${num(helps ? alone - both : alone + both)}`] },
            { value: alone + (helps ? both / 2 : -both / 2), why: "There's no half in front of M I₁ I₂, because the full current I₁ is already there the whole time I₂ is growing.", mistake: "steady-or-changing", work: [`½ × ${num(both)} = ${num(both / 2)}`, `${num(alone)} ${helps ? "+" : "−"} ${num(both / 2)} = ${plain(alone + (helps ? both / 2 : -both / 2))}`] },
            { value: 2 * alone + (helps ? both : -both), why: "You left out the halves in ½ L I².", mistake: "end-for-average", work: [`${num(L1 * I1 * I1)} + ${num(L2 * I2 * I2)} ${helps ? "+" : "−"} ${num(both)} = ${plain(2 * alone + (helps ? both : -both))}`] },
          ],
          typed: { unit: "mJ", hint: "U = ½ L₁ I₁² + ½ L₂ I₂² + M I₁ I₂. Is the last part positive or negative here?" },
          solution: [`First coil: ½ × ${L1} × ${I1}² = ${num((L1 * I1 * I1) / 2)} mJ. Second: ½ × ${L2} × ${I2}² = ${num((L2 * I2 * I2) / 2)} mJ.`, `The part they share: M I₁ I₂ = ${num(M)} × ${I1} × ${I2} = ${num(both)} mJ.`, helps ? "The fields point the same way, so the total field is stronger, and we add this part." : "The fields point against each other, so the total field is weaker, and we subtract this part.", `${num(alone)} ${helps ? "+" : "−"} ${num(both)} = ${plain(U)} mJ.`],
          sense: "It can never go below zero, whatever the currents are, because M is never larger than √(L₁ L₂).",
          // Switch on the first, then the second, and add up what both supplies pay in small steps.
          proof: () => { const s = helps ? 1 : -1, n = 2000; let sum = pays(L1, I1); for (let i = 0; i < n; i++) { const now = (I2 * (i + 0.5)) / n, step = I2 / n; sum += L2 * step * now + s * M * step * I1; } return sum; },
        });
      }
      const from = r.pick([1, 2, 3, 4, 5, 6, 8]), drop = r.pick([0.5, 1, 1.5, 2, 3, 4, 5]), cm = r.pick([1, 2, 4, 5]), I1 = r.pick([2, 3, 4, 5, 6, 8, 10]), I2 = r.pick([2, 3, 5, 6, 8, 10, 12]), F = (I1 * I2 * drop * 1e-3) / (cm / 100);
      if (drop >= from * 5 || F < 0.05 || F > 60) return null;
      return either(r, {
        question: `Two coils face each other and carry steady currents of ${I1} A and ${I2} A, the same way around. When you move them ${cm} cm closer, their mutual inductance grows evenly by ${num(drop)} mH. With what force do they attract each other there?`,
        right: { value: F, why: `Force = I₁ I₂ × (slope of M) = ${I1} × ${I2} × ${plain(drop / 1000)} / ${num(cm / 100)} = ${num(F)} N.` },
        wrong: [
          { value: 2 * F, why: "The supplies do pay 2 I₁ I₂ ΔM. But half of that goes into the field, and only the other half moves the coils.", mistake: "forgot-the-supply", work: [`2 × ${I1} × ${I2} × ${plain(drop / 1000)} / ${num(cm / 100)} = ${num(2 * F)} N`] },
          { value: F * (cm / 100), why: "That's the work done along the way, in joules. Divide it by the distance to get the force.", mistake: "stopped-early", work: [`${I1} × ${I2} × ${plain(drop / 1000)} = ${num(F * (cm / 100))}`] },
          { value: F / 100, why: "The centimeters went in as they were, but the formula needs meters.", mistake: "units-slipped", work: [`${I1} × ${I2} × ${plain(drop / 1000)} / ${cm} = ${num(F / 100)}`] },
        ],
        typed: { unit: "N", hint: "Force = I₁ I₂ × (how much M grows for each meter)." },
        solution: [`M grows by ${num(drop)} mH = ${plain(drop / 1000)} H over ${num(cm / 100)} m, so its slope is ${plain(drop / 1000)} / ${num(cm / 100)} = ${num(drop / 1000 / (cm / 100))} H per meter.`, `The force is I₁ I₂ times this slope: ${I1} × ${I2} × ${num(drop / 1000 / (cm / 100))} = ${num(F)} N.`, "It points toward where M grows, and that's closer together, so they attract each other."],
        sense: "Reverse one of the currents and the force reverses too, so they push each other apart.",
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
        { value: 3, why: "3 is the current, in amperes. There's one step left: how hard the field pushes on it.", mistake: "stopped-early", work: ["0.3 / 0.1 = 3 A"] },
        { value: 0.9, why: "That's your power, in watts. Divide it by the speed to get the force.", mistake: "one-part-only", work: ["0.3 V × 3 A = 0.9 W"] },
        { value: 1.5, why: "You left out the length of the bar in the last step. The push is I B w.", mistake: "one-part-only", work: ["3 × 0.5 = 1.5"] },
        { value: 0.03, why: "You used the voltage as if it were the current. The resistance still has to come in.", mistake: "one-part-only", work: ["0.3 × 0.5 × 0.2 = 0.03"] },
        { value: 0.003, why: "You multiplied by the resistance. But a small resistance lets a large current through.", mistake: "upside-down", work: ["0.3 × 0.1 = 0.03", "0.03 × 0.5 × 0.2 = 0.003"] },
      ],
      solution: ["The motion makes a voltage: v B w = 3 × 0.5 × 0.2 = 0.3 V.", "It drives a current through the loop: 0.3 / 0.1 = 3 A.", "The field pushes on that current with I B w = 3 × 0.5 × 0.2 = 0.3 N, against the motion.", "At a steady speed the forces balance, so you pull with 0.3 N. It's just a coincidence that the voltage and the force have the same number here."],
      sense: "The energy balances: you put in 0.3 N × 3 m/s = 0.9 W, and 0.3 V × 3 A = 0.9 W comes out as heat.",
    },
    // A copper disc of radius 10 cm turns 50 times a second in 0.5 tesla. Voltage between axle and rim?
    "1vpmlgr": {
      idea: "rule-fails", level: 2,
      typed: [
        { value: 1.57, why: "You used the speed of the rim for all the copper. Closer to the axle it's slower, and at the axle it doesn't move at all.", mistake: "end-for-average", work: ["31.4 × 0.5 × 0.1 = 1.57 V"] },
        { value: 7.85, why: "You left out the length. The push adds up along the radius, over 0.1 m.", mistake: "one-part-only", work: ["15.7 × 0.5 = 7.85"] },
        { value: 78.5, why: "The 10 centimeters went in as 10 meters, but the formula needs 0.1.", mistake: "units-slipped", work: ["15.7 × 0.5 × 10 = 78.5"] },
        { value: 15.7, why: "That's the average speed, in meters per second. Multiply it by the field and the length to get the voltage.", mistake: "stopped-early", work: ["31.4 / 2 = 15.7"] },
      ],
      solution: ["Every bit of copper between the axle and the rim is carried through the field, so its charges are pushed along the radius.", "The speed isn't the same everywhere. It grows evenly from 0 at the axle to 31.4 m/s at the rim, so the average is 15.7 m/s.", "Voltage = v B L = 15.7 × 0.5 × 0.1 = 0.785 V."],
      sense: "It's less than a volt, but it's steady and always points the same way. Thick copper has so little resistance that the current can be huge.",
    },
    // A copper disc spins in a steady field, with a lamp between axle and rim.
    "1dzp2ms": {
      idea: "rule-fails", level: 1, options: [{ mistake: "flux-rule-everywhere", work: ["The flux stays the same, so there's no voltage."] }, null, { mistake: "one-part-only", work: ["A generator that turns gives alternating current."] }],
      solution: ["Ask what pushes a charge in the disc. The copper carries it through the field, so it feels a push q v B.", "The push points along the radius and never reverses, because the rotation and the field stay as they are.", "So there's a steady voltage between the axle and the rim, and the lamp gets a steady current.", "The flux rule doesn't apply here, because the current runs through new copper at every moment."],
      sense: "In a turning coil, each side cuts through the field first one way and then the other. In the disc every bit of copper always crosses it the same way, so nothing reverses.",
    },
    // In a betatron: r = 0.4 m, average field 0 to 0.8 tesla, energy = 300 × r × B(ring).
    "1034s36": {
      idea: "circling-field", level: 2,
      typed: [
        { value: 96, why: "You used the average field inside. What bends the electrons is the field at the ring, and that's only half as strong.", mistake: "two-fields", work: ["300 × 0.4 × 0.8 = 96"] },
        { value: 192, why: "You doubled the 0.8 instead of halving it. The field at the ring is the weaker of the two.", mistake: "two-fields", work: ["300 × 0.4 × 1.6 = 192"] },
        { value: 120, why: "You left out the field. The formula is 300 × r × B(ring).", mistake: "one-part-only", work: ["300 × 0.4 = 120"] },
        { value: 0.4, why: "That's the field at the ring, in tesla. Now put it into the formula for the energy.", mistake: "stopped-early", work: ["0.8 / 2 = 0.4 T"] },
      ],
      solution: ["There are two fields at work. The average field inside the circle drives the electrons, and the field at the ring bends their path.", "They stay on the ring only if the field inside changes twice as much as the field at the ring.", "So when the average inside has risen to 0.8 T, the field at the ring is 0.4 T.", "Energy = 300 × 0.4 × 0.4 = 48 MeV."],
      sense: "An electron's rest energy is only half an MeV. At 48 MeV it's very close to the speed of light, so the short formula works.",
    },
    // Does the wheel turn when the current in the coil dies away?
    "1nzckjs": {
      idea: "circling-field", level: 3, options: [{ mistake: "field-overlooked", work: ["Nothing was turning before, so nothing can be turning after."] }, { mistake: "two-fields", work: ["No field at the tire, so no push on the tire."] }, null],
      solution: ["When the current dies away, the flux through the circle of the tire drops to zero. A changing flux makes an electric field that runs around the circle.", "That field pushes the charge on the tire the same way all around, so the wheel does turn.", "What about conservation of angular momentum? It still holds, but the total at the start wasn't zero.", "The electric field of the charge and the magnetic field of the coil together already held angular momentum. As the magnetic field disappears, the wheel gets it."],
      sense: "How did it get into the fields? If you switch on the current when the charge is already there, the wheel gets a push the other way at that moment.",
    },
    // A coil of 200 turns of 0.01 m² turns 50 times a second in 0.2 tesla. The peak voltage?
    "6141s9": {
      idea: "turning-coil", level: 2,
      typed: [
        { value: 20, why: "You used 50 for ω, but that's turns a second. In radians a second it's 2π × 50 = 314.", mistake: "units-slipped", work: ["0.4 × 50 = 20 V"] },
        { value: 0.6283, why: "That's a single turn. The coil has 200 of them in a row.", mistake: "one-part-only", work: ["0.01 × 0.2 × 314 = 0.628 V"] },
        { value: 0.4, why: "That's the largest flux. The voltage tells you how fast it changes, so you still need ω.", mistake: "stopped-early", work: ["200 × 0.01 × 0.2 = 0.4"] },
        { value: 62.8, why: "A turn is 2π radians, not π.", mistake: "units-slipped", work: ["0.4 × 3.14 × 50 = 62.8 V"] },
      ],
      solution: ["The flux through all the turns together goes up to N S B = 200 × 0.01 × 0.2 = 0.4 tesla-square meters.", "The coil turns through ω = 2π × 50 = 314.2 radians every second.", "A wave of size 0.4 changes at most ω times as fast, which is 0.4 × 314.2 = 125.7. So the peak voltage is 125.7 V."],
      sense: "Each turn gives only 0.63 V, but 200 of them in a row give you more than a hundred volts.",
    },
    // A tiny loop in the middle of a huge coil: 3 microvolts one way. And the other way?
    d2fl75: {
      idea: "flux-per-ampere", level: 1, options: [null, { mistake: "who-starts", work: ["Tiny loop, weak field, tiny voltage"] }, { mistake: "who-starts", work: ["Many turns catch the field, so a large voltage"] }],
      solution: ["The voltage in one coil is M times the rate of change of the current in the other.", "From the first case we get M: 3 microvolts for 1 ampere per second.", "A pair of coils has only one M. In the formula that adds up all the steps of both wires, you can swap the two wires and nothing changes.", "The rate is the same, so the voltage is the same too: 3 microvolts."],
      sense: "The loop's field is weak, but the coil has many turns to catch it with, and the two balance exactly.",
    },
    // A transformer with 1,000 turns at 200 V, and 50 turns that feed a lamp with 4 amperes.
    g1c5z7: {
      idea: "transformer", level: 2,
      typed: [
        { value: 80, why: "You let the current follow the turns, like the voltage. But the side with more turns has more volts and fewer amperes.", mistake: "both-grow", work: ["4 × 1,000 / 50 = 80 A"] },
        { value: 4, why: "The current isn't the same on both sides. What stays the same is the power.", mistake: "one-part-only", work: ["4 A out, so 4 A in"] },
        { value: 40, why: "That's the lamp's power, in watts. The supply delivers it at 200 V, so divide by that.", mistake: "stopped-early", work: ["10 × 4 = 40 W"] },
        { value: 10, why: "That's the voltage at the lamp. Next find its power, and then the current from the supply.", mistake: "stopped-early", work: ["200 × 50 / 1,000 = 10 V"] },
      ],
      solution: ["Every turn on the core has the same voltage: 200 / 1,000 = 0.2 V.", "The lamp's side has 50 turns, so it gives 50 × 0.2 = 10 V.", "The lamp takes 10 × 4 = 40 W.", "The supply gives the same 40 W, but at 200 V, so it takes only 40 / 200 = 0.2 A."],
      sense: "The supply has twenty times the voltage and a twentieth of the current: 200 × 0.2 = 40, and 10 × 4 = 40.",
    },
    // Why won't a transformer work with a battery?
    "8j3hi9": {
      idea: "transformer", level: 1, options: [null, { mistake: "size-of-voltage", work: ["It doesn't work, so the voltage must be too low."] }, { mistake: "needs-a-wire", work: ["No wire between them, so nothing gets across."] }],
      solution: ["A battery drives a steady current, so its field in the iron is steady too.", "The second coil only gives a voltage while its flux is changing.", "So you get a short pulse when you connect the battery, one the other way when you disconnect it, and nothing in between."],
      sense: "With alternating current the flux is always changing, so the other side keeps giving a voltage.",
    },
    // A steady 2 amperes in a coil without any resistance. What voltage is needed?
    "2v6vo1": {
      idea: "current-mass", level: 1, options: [{ mistake: "steady-or-changing", work: ["V = L × I"] }, { mistake: "coil-is-resistor", work: ["The coil resists, so you have to keep pushing."] }, null],
      solution: ["Two things can take a voltage: a resistance, which takes I R, and a coil with a changing current, which takes L × (rate of change of I).", "The resistance is zero, so I R = 0.", "The current stays at 2 A, so its rate of change is zero, and the coil takes nothing either.", "So you need no voltage at all. The current keeps going around by itself."],
      sense: "It's like a cart without friction, which rolls on without a push. In the magnets of hospital scanners a current does this for years.",
    },
    // 500 turns on 10 cm, 4 square centimeters each. The inductance in millihenries?
    qfzxva: {
      idea: "flux-per-ampere", level: 2,
      typed: [
        { value: 0.00251, why: "You counted the turns only once. They make the field, and they also feel it, so it's N².", mistake: "wrong-power", work: ["0.000001257 × 500 × 0.0004 / 0.1 = 0.00000251 H"] },
        { value: 0.001257, why: "That's in henries. The question asks for thousandths of a henry.", mistake: "units-slipped", work: ["0.001257 H"] },
        { value: 0.01257, why: "The 10 centimeters went in as 10 meters, but the formula needs 0.1.", mistake: "units-slipped", work: ["0.000001257 × 250,000 × 0.0004 / 10 = 0.00001257 H"] },
        { value: 0.1257, why: "You left out the length. Over a greater length, the same turns make a weaker field.", mistake: "one-part-only", work: ["0.000001257 × 250,000 × 0.0004 = 0.0001257 H"] },
        { value: 125.7, why: "You took 4 square centimeters to be 0.04 square meters. But there are 10,000 square centimeters in a square meter.", mistake: "units-slipped", work: ["0.000001257 × 250,000 × 0.04 / 0.1 = 0.1257 H"] },
      ],
      solution: ["The turns count twice, because they make the field and also feel it: 500 × 500 = 250,000.", "The area is 0.0004 m², and the length is 0.1 m.", "L = 0.000001257 × 250,000 × 0.0004 / 0.1 = 0.001257 H.", "One henry is 1,000 millihenries, so that's 1.257 mH."],
      sense: "Ordinary coils without iron have a few thousandths of a henry or less. To get a whole henry you need thousands of turns or an iron core.",
    },
    // You pull a plug while a big motor is running, and see a spark. Why?
    aiwn05: {
      idea: "current-mass", level: 2, options: [{ mistake: "size-of-voltage", work: ["A spark needs a high voltage, so the supply must have it."] }, null, { mistake: "field-overlooked", work: ["Something must be stored there, so it's charge."] }],
      solution: ["A large current runs through the motor's coils, and it has something like mass: L × I is its momentum.", "Pulling the plug tries to stop it within about a thousandth of a second.", "A quick change of the current means a large voltage: V = L × (rate of change of I).", "That voltage is far higher than the supply's. It drives the current on through the air, and that's the spark."],
      sense: "With 0.5 henry, 4 amperes and 2 thousandths of a second, it's 0.5 × 4 / 0.002 = 1,000 volts.",
    },
    // The magnet of a hospital scanner holds 1.5 tesla. Energy in each cubic meter, in millions of joules?
    dzyvo3: {
      idea: "field-energy", level: 1,
      typed: [
        { value: 1.79, why: "You left out the half: ½ B². The field is built up from zero, and only the last bit costs the full price.", mistake: "end-for-average", work: ["1.5² / 0.000001257 = 1,790,000 J"] },
        { value: 0.597, why: "You have to square the field: ½ × 1.5 × 1.5.", mistake: "wrong-power", work: ["½ × 1.5 / 0.000001257 = 597,000 J"] },
        { value: 895000, why: "That's in joules. The question asks for millions of joules.", mistake: "units-slipped", work: ["1.125 / 0.000001257 = 895,000 J"] },
        { value: 1.125, why: "That's only ½ B². You still have to divide it by 1.257 millionths.", mistake: "stopped-early", work: ["½ × 1.5² = 1.125"] },
      ],
      solution: ["Each cubic meter of field holds ½ ε₀ c² B².", "½ × 1.5² = 1.125.", "Multiplying by ε₀ c² is the same as dividing by 1.257 millionths: 1.125 / 0.000001257 = 895,000 J.", "That's 0.895 million joules."],
      sense: "That's enough to lift a one-ton car about 90 meters, which is why nobody switches off a magnet like that in a hurry.",
    },
    // Two coils carry steady currents that run the same way around, and face each other.
    "19u4rtu": {
      idea: "field-energy", level: 3, options: [{ mistake: "forgot-the-supply", work: ["The energy grows when they come closer, so they must be pushed apart."] }, { mistake: "steady-or-changing", work: ["Nothing changes, so nothing happens."] }, null],
      solution: ["Two steady currents push on each other through their fields, so there's a force. The question is which way.", "When the coils are close together, more of the flux of one goes through the other. So M grows as they get closer.", "The force is I₁ I₂ × (slope of M). With both currents the same way around, it points toward where M grows, so they're pulled together.", "The energy of the field grows too, but the supplies pay for it. They pay twice that much, and the other half moves the coils."],
      sense: "It fits with two parallel wires, which attract each other when their currents run the same way, and with two magnets that face each other north pole to south pole.",
    },
  },
};
