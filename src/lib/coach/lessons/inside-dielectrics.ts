import type { Random } from "../random";
import { area, fromCases, slope, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "grows-evenly", habit: "scaling", name: "Let it grow evenly",
    thinking: "Twice as much of one thing, twice or half as much of the other. That is how most things in daily life go together, so it is the first guess. But here something counts more than once, or not at all.",
    why: [
      "Take a dipole that is twice as strong. The field turns it twice as easily, so there is twice the order. And each molecule in line then gives twice as much. Two effects, each a factor of 2: together 4.",
      "The spring in an atom is the same kind of trap. Swinging twice as fast takes a spring four times as stiff, not twice. You can hear it: to raise a guitar string by one octave, you must pull it four times as hard.",
    ],
    fix: "Find the power in the rule before you change anything: ω₀² below the line, p² above it, R³ for the field of a dipole.",
    always: "Ask which power it goes with before you double anything.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put it the wrong way around",
    thinking: "You had the right pieces, but one of them went in the wrong way around: multiplied where the physics divides, or more where it should be less. A rule that is remembered and not pictured turns over easily.",
    why: [
      "Take an extreme. Make the heat a thousand times larger. The molecules tumble wildly, and hardly any order can be left. If your way gives a thousand times more order, it is turned over.",
      "Or make the spring in the atom extremely stiff. Then the electron can hardly move, and the atom cannot answer. More stiffness must mean less response.",
    ],
    fix: "Say in words what must become larger and what smaller, and only then put in the numbers.",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "heat-loosens", habit: "everyday", name: "Heat makes it answer more easily",
    thinking: "Warm things are softer and livelier. Butter gets soft, honey runs, molecules move more freely. So it seems that something warm should also answer a field more willingly.",
    why: [
      "Put a few compass needles on a tray and shake it. The harder you shake, the less they point north. The shaking does make them move, but not in line. Heat is this shaking.",
      "Stretching is not helped by heat either. Warm a gas of molecules without dipoles in a closed box, and its κ does not change at all. The springs of the electrons are as stiff as before.",
    ],
    fix: "Heat spoils order. Ask what is being put in order here, and let more heat mean less of it.",
    always: "Heat is shaking, and shaking spoils order.",
  },
  {
    id: "one-rule-for-both", habit: "part", name: "Used one rule for both parts",
    thinking: "κ − 1 is given as one number, so you treated it as one thing. But two things are in it: the stretching of the electrons, and the turning of whole molecules. Only one of them follows the rule that you used.",
    why: [
      "Think of a bill with a fixed fee of 5 and a charge of 1 for each hour. After 10 hours it is 15. Is it 30 after 20 hours? No, it is 25. Only the part with the hours has doubled.",
      "In the same way heat halves the turning when the kelvins double, but leaves the stretching as it was. The sum of the two does not fall to half.",
    ],
    fix: "Write κ − 1 as stretching plus turning. Change each part by its own rule, and add again.",
    always: "First split κ − 1 into stretching and turning.",
  },
  {
    id: "all-in-line", habit: "picture", name: "Saw all molecules stand in line",
    thinking: "A compass needle swings into line with the field and stays there. The picture in the book shows neat rows of arrows. So it seems that dipoles in a field, above all strong ones, would also stand in line like that.",
    why: [
      "A compass needle weighs a gram, and the bumps of single molecules do nothing to it. A water molecule is itself one of the crowd. Even in a field of 100,000 volts per meter it could gain only a 7,000th part of what each bump gives it.",
      "So for every 7,000 molecules that point some way without a field there is now one more along it and one less against it. If all did stand in line, even thin steam would have a κ above that of liquid water.",
    ],
    fix: "Compare p E with k T. Only when p E is much larger do the molecules stand in line.",
    always: "Field against heat: compare p E with k T before you draw the arrows.",
  },
  {
    id: "neighbors-forgotten", habit: "limits", name: "Counted the neighbors too little",
    thinking: "In a gas the neighbors may be forgotten, and then everything is short and easy. So you left them out here too, or you added their first help and stopped there. It feels complete, because nothing in the formula looks missing.",
    why: [
      "In a gas the neighbors are ten molecules away, and their fields have faded. In a liquid they touch. Liquid argon shows it: without the neighbors you would get κ = 1.43, and it is measured to be 1.51.",
      "And their help does not end after one round. The neighbors polarize a molecule a bit more, it does the same to them, and so on. With a half given back each time, 1 + ½ + ¼ + ⅛ and so on makes 2, not 1½.",
    ],
    fix: "In dense matter divide by 1 − N α / 3. That adds up all the rounds at once.",
    always: "Gas: 1 + N α. Dense: divide N α by 1 − N α / 3 first.",
  },
  {
    id: "wrong-hole", habit: "names", name: "Mixed up the shapes of the hole",
    thinking: "There are three holes with three answers: nothing added, a third of P/ε₀ added, all of it added. You knew that something is added, and took the piece that belongs to another shape.",
    why: [
      "The rule can be seen in a drawing. Charge lies only on walls that P runs into head on. In a slot along P these are its two tiny ends, far from the middle, and they do nothing there. In a flat slit across P they are two wide faces close together, and they work like the plates of a capacitor.",
      "A round hole has walls of every slant. It lies between the two, and its share is one third.",
    ],
    fix: "Draw the arrows of P and look at which walls they run into. Wide and close means much, tiny and far means nothing.",
    always: "Slot nothing, round hole a third, slit all of P/ε₀.",
  },
  {
    id: "short-rule-too-far", habit: "limits", name: "Trusted a short rule too far",
    thinking: "The short rules came out of a long calculation, and they work so well: y / 3, 1 − 1/y, or 1 + x for e^x. It is easy to forget that each of them assumed something at the start, a very weak field or a very strong one.",
    why: [
      "Try y = 6, with p E six times as large as k T. The short rule gives 6 / 3 = 2, twice as much as perfect order. But no arrow can point more along the field than fully along it.",
      "The curve in the lesson shows why. It begins as a straight line, and then it bends and creeps up to 1. The short rule is only that first straight piece.",
    ],
    fix: "Look at y = p E / (k T) first. Far below 1 take y / 3. Far above 1 take 1 − 1/y. Between them use the whole formula.",
    always: "Work out y first. y / 3 is only for small y.",
  },
  {
    id: "celsius", habit: "units", name: "Counted the heat in °C",
    thinking: "From 20 °C to 40 °C is twice as many degrees, so it feels like twice as much heat. All thermometers at home count like this.",
    why: [
      "The zero of the Celsius scale is only the point where water freezes. The molecules of ice still shake a lot there. The shaking stops counting down only at −273 °C, and k T has to start from there.",
      "Try it with 0 °C. Dividing by the temperature would make the order endless at the freezing point of water. Nothing of the kind is seen.",
    ],
    fix: "Add 273 to every temperature in °C before it goes into k T. For the distance from a critical temperature, take the difference of the two.",
    always: "Kelvin first: add 273.",
  },
  {
    id: "familiar-cause", habit: "cause", name: "Took the first cause that came to mind",
    thinking: "You looked for something that you know and that goes along with this, and there is one: ice is lighter than water, rubbing makes heat, heat changes how stiff things are, things can be charged beforehand, much effect needs much charge. It fits well enough to feel like an answer.",
    why: [
      "A cause must also be large enough. Ice has 8 percent fewer molecules than water. That can lower κ by some percent, but not from 80 to 3.",
      "And it must explain what you see each time. If a lighter had a store of charge, it would work once. If rubbing made the spark, you would not hear one short click.",
    ],
    fix: "Put your cause to the test: is it big enough, and would it work again and again in the same way?",
    always: "Ask of every cause: is it large enough, and does it fit every time?",
  },
  {
    id: "time-forgotten", habit: "change", name: "Forgot that answering takes time",
    thinking: "κ looks like a fixed number of a material, and a dipole like a fixed part of a molecule. So if the answer is weak, the dipole must be gone. Or if it is strong in a steady field, it must be strong for light as well.",
    why: [
      "Follow a finger with your eyes as it moves slowly from side to side. That is easy. Now let it go faster and faster. In the end your eyes stand still, though nothing is wrong with them. They are only too slow.",
      "A molecule that has to turn over among its neighbors is slow, too. An electron is thousands of times lighter and keeps up even with light. So the same water has 80 for a slow field and 1.8 for light.",
    ],
    fix: "For every question about κ, ask how fast the field flips, and which parts are light and free enough to follow.",
    always: "Ask how fast the field flips, and who can still follow.",
  },
  {
    id: "steady-part", habit: "change", name: "Took one steady thing for all",
    thinking: "One thing here does stay the same: the number of molecules, their springs, or the answer when the heat changes. You noticed that, and it is right. From there it is a short step to say that nothing changes at all, or that nothing is there at all.",
    why: [
      "A baker sells 50 loaves every day. The sales are steady, but they are not zero. And if the baker doubles the price and still sells 50, the loaves stay the same and the money in the till does not. How much there is, what changes, and what does not are separate questions.",
      "It is the same with atoms. A gas whose κ does not care about heat still answers a field, or its κ would be 1 exactly, and no gas has that. And as many atoms as before can still answer more or less than before.",
    ],
    fix: "Make a short list: what is there, what stays the same, what has changed. Only the last item decides whether the result changes.",
    always: "Steady is not zero, and one steady thing is not all.",
  },
  {
    id: "forgot-the-one", habit: "names", name: "Lost the 1 of empty space",
    thinking: "The formulas are about κ − 1, what the material adds. The question was about κ, or the other way around. The two numbers stand close together in the text, and for a liquid with a large κ it hardly matters.",
    why: [
      "For a gas it matters a lot. κ is 1.0005, and κ − 1 is 0.0005. One is two thousand times the other.",
      "Ask what an empty box would have. It has κ = 1, because empty plates also hold charge, and κ − 1 = 0, because nothing is there to answer. If your answer for an empty box is wrong, the 1 is missing or stands there twice.",
    ],
    fix: "Write \"κ − 1 =\" in front of every line that comes from N α. Add the 1 only at the end, if κ is asked.",
    always: "Is it κ or κ − 1? Test it with an empty box.",
  },
  {
    id: "arrows-as-numbers", habit: "adding", name: "Added arrows like plain numbers",
    thinking: "You put the parts together as sizes. Each half of the molecule is a dipole, so the whole must be one, too. Or plus and minus are equal in amount, so nothing can be left. For things without a direction that would be right.",
    why: [
      "Two children pull a cart with equal ropes. If both pull forward, it moves. If one pulls left and one right, it stands still, though both ropes are tight. In carbon dioxide the two halves pull like that. In water, which is bent, they both have a part that points the same way.",
      "In a crystal, look from an atom to one side and then to the opposite side. If you see the same thing, whatever happens on the one side is undone by the other.",
    ],
    fix: "Draw an arrow for each part, from minus to plus, and put the arrows together. Look for a partner that points the opposite way.",
    always: "Draw the arrows and look for pairs that cancel.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Gave a number from the middle",
    thinking: "What you worked out is true, and you need it on the way. After the work it took, it feels like the answer. But one step is still missing, or it is the partner of what was asked.",
    why: [
      "In these sums there are many numbers of the same kind. N α, the number 1 − N α / 3, κ − 1 and κ are all plain numbers without a unit. So nothing warns you when you hand in the wrong one.",
      "Take N α = 1. The number below the line is 0.67, κ − 1 is 1.5, and κ is 2.5. Four numbers, and each answers another question.",
    ],
    fix: "Give each line a name on the left: \"N α =\", \"κ − 1 =\", \"κ =\". Then compare the last name with the question.",
    always: "Give your number its name, then read the question once more.",
  },
  {
    id: "powers-of-ten", habit: "units", name: "Lost a power of ten",
    thinking: "Your way was right. But the numbers here run from 10⁻³⁴ to 10²⁹, and when so many powers have to be added and taken away, one of them slips by.",
    why: [
      "It happens most often with a square. (6 × 10⁻³⁰)² is 36 × 10⁻⁶⁰, for the power doubles along with the rest. And 36 × 10⁻⁶⁰ is 3.6 × 10⁻⁵⁹, not 10⁻⁶¹.",
      "A second look at the size catches most slips. For a gas κ − 1 lies between a ten thousandth and a hundredth. If you get 5 or 0.0000005, a power has gone astray.",
    ],
    fix: "Do the plain numbers in one line and the powers of ten in another. Then compare with a value that you know.",
    always: "Plain numbers in one line, powers of ten in another.",
  },
];

/** As they are written in the texts, so that every written sum comes out right. */
/** A small number without powers of ten: 0.0002. */
const plain = (x: number) => String(round(x, 4));
const E0 = 8.85e-12, QE = 1.6e-19, ME = 9.11e-31, KB = 1.38e-23, HB = 1.055e-34, N0 = 2.69e25;

/** A number below a line: with brackets if it has a power of ten. */
const br = (x: number, digits = 3): string => { const text = num(x, digits); return /[×⁻]/.test(text) ? `(${text})` : text; };

interface Sum {
  q: string; unit: string; v: number; why: string; hint: string; sol: string[]; sense: string; proof: () => number;
  /** Value, mistake, what was done, and the wrong work. */
  miss: [value: number, mistake: string, why: string, ...work: string[]][];
}
/** "1 thousandths" becomes "1 thousandth", and "1 degrees" becomes "1 degree". */
const one = (t: string) => t.replace(/(?<![\d.,])1 ((?:ten-)?thousandth|degree)s\b/g, "1 $1");
/** A problem with a number for an answer: mostly typed, now and then with choices. */
const sum = (r: Random, s: Sum): Made => {
  const text = (v: number) => (s.unit === "%" ? `${num(v)}%` : one(`${num(v).replace(/^10⁻/, "1 × 10⁻")} ${s.unit}`.trim()));
  const typed = r.chance(0.65), miss = s.miss.filter(([v]) => Number.isFinite(v));
  return {
    question: one(s.q), solution: s.sol.map(one), sense: one(s.sense), proof: s.proof, right: { text: text(s.v), value: s.v, why: one(s.why) },
    // Only three wrong choices are shown, so mix them. Otherwise the right one would mostly stand at the same place.
    wrong: (typed ? miss : r.shuffle(miss)).map(([value, mistake, why, ...work]) => ({ text: text(value), value, why, mistake, ...(work.length && { work }) })),
    ...(typed && { typed: { unit: s.unit, hint: s.hint } }),
  };
};
/** The field against the heat, in words. */
const over = (y: number) => (y === 1 ? "just as large as k T" : `${num(y)} times k T`);
/** The average of cos θ, found by adding up all directions with their shares. Not the finished formula. */
const order = (y: number) => { const big = Math.exp(y); return area((s) => s * (Math.exp(y * s) / big), -1, 1, 4000) / area((s) => Math.exp(y * s) / big, -1, 1, 4000); };
/** How much each molecule answers in the end, echo after echo: 1 + x + x² + … */
const echoes = (x: number) => { let all = 0, one = 1; for (let i = 0; i < 4000 && one > 1e-12; i++) { all += one; one *= x; } return all; };

const ideas: Idea[] = [
  {
    id: "stretching", name: "How far an atom lets itself be stretched",
    spot: "A gas is in a field, and you are told how fast its electrons swing, how stiffly they are held, or how many there are. You want κ − 1, or the shift.",
    teach: [
      "Hang the same small weight on two rubber bands, a slack one and a tight one. The slack one gives way a lot, the tight one hardly at all. Now pluck them. The slack one swings slowly, the tight one hums fast. So the speed of the swinging tells you how much something gives way, and you need not even pull.",
      "An electron in an atom is such a weight on a spring. The stiffness is m ω₀²: to swing twice as fast the spring must be four times as stiff. Then the same field pulls the electron only a quarter as far, x = q E / (m ω₀²).",
      "One atom with its shifted electron is a dipole q x. All atoms in a cubic meter together give N q x. Compared with ε₀ E that is what they add to κ: κ − 1 = N q² / (ε₀ m ω₀²), or N α for short. Twice as many atoms, twice as much. A stronger field changes nothing here, because it stands in the shift and in the comparison, and cancels.",
      "The numbers are small. A gas adds only some ten thousandths to the 1 of empty space.",
    ],
    plan: [
      "Write down κ − 1 = N q² / (ε₀ m ω₀²). For several electrons in each molecule, count them all in N.",
      "See what changes: the number, the swinging rate ω₀, or the stiffness itself.",
      "The number counts once, the stiffness once below the line, ω₀ squared below the line.",
      "Is κ asked, or κ − 1? Add the 1 only at the end.",
    ],
    say: {
      ask: "Why does helium in a capacitor make almost no difference, less than any other gas?",
      points: ["A field can only stretch its atoms", "Its electrons are held very tightly, as by stiff springs", "Stiff springs give way little, so the shift is tiny", "There are only two electrons in each atom"],
      model: "A helium atom has no dipole of its own, so a field can only pull its electrons a little to one side. Helium holds its electrons more tightly than any other atom does. That is like a very stiff spring, and a stiff spring gives way very little. There are also only two electrons in each atom to be shifted. So the atoms hardly become dipoles, and κ stays very close to 1.",
    },
    see: {
      demo: { module: "oscillator", params: { springConstant: 20, mass: 1, damping: 0, displacement: 0.5 }, sliders: ["springConstant", "mass"] },
      guess: "With a spring of 20 N/m this block needs about 1.4 seconds for one swing. Which spring makes it swing twice as fast, in 0.7 seconds: one of 40 or one of 80? Guess, then try both.",
      saw: "With 40 a swing still takes about 1 second. Only 80 brings it down to 0.7. So twice the rate takes a spring four times as stiff. An electron that swings twice as fast is held four times as hard, and the same field pulls it only a quarter as far.",
    },
    step: "Stretching an atom",
    before: { lesson: "harmonic-oscillator", what: "the weight on a spring, and why ω₀² is the stiffness divided by the mass" },
    make: (r, level): Made | null => {
      const gas = r.pick(["A gas", "A noble gas", "A gas of round molecules", "A gas without dipoles"]);
      if (level === 1) {
        const kind = r.int(0, 3), a = r.pick([2, 3, 4, 5, 6, 8, 9, 12, 16, 18, 20, 24]), k = r.pick([2, 3, 4, 1.5, 0.5, 2.5]);
        if (kind === 0) {
          const v = a / (k * k);
          return sum(r, {
            q: `Two gases have equally many atoms in each cubic meter. The first has κ − 1 = ${a} ten-thousandths. In the second the electrons swing by themselves ${k === 0.5 ? "half as fast" : `${k} times as fast`} (that is the natural frequency ω₀). What is its κ − 1, in ten-thousandths?`,
            unit: "ten-thousandths", v, why: `The stiffness goes with ω₀², so the springs are ${k === 0.5 ? "a quarter" : `${num(k * k)} times`} as stiff, and the stretch is ${a} / ${br(k * k)} = ${num(v)}.`,
            miss: [
              [a / k, "grows-evenly", "You divided by the factor once. The stiffness goes with the square of ω₀.", `${a} / ${k} = ${num(a / k)}`],
              [a * k * k, "upside-down", k > 1 ? "Faster swinging means a stiffer spring, and a stiffer spring gives way less." : "Slower swinging means a softer spring, and a softer spring gives way more.", `${a} × ${num(k * k)} = ${num(a * k * k)}`],
              [a, "steady-part", "The number of atoms is the same, but each atom answers differently, because its springs are different.", `Still ${a}`],
              [a * k, "upside-down", "ω₀ stands below the line, and it is squared.", `${a} × ${k} = ${num(a * k)}`],
            ],
            hint: "How stiff is a spring that swings at this rate, compared with the first one? The rate is squared.",
            sol: ["The spring in an atom has the stiffness m ω₀².", `ω₀ changes by the factor ${k}, so the stiffness changes by ${k} × ${k} = ${num(k * k)}.`, `The stretch goes with one over the stiffness: ${a} / ${br(k * k)} = ${num(v)} ten-thousandths.`],
            sense: k > 1 ? "Tightly held electrons hardly answer. Helium is the extreme case." : "Loosely held electrons answer a lot, as in large atoms.",
            // Pull at one electron and let the energy find its place: ½ m ω₀² x² − q E x is lowest there.
            proof: () => { const place = (w: number) => solve((x) => ME * w * w * x - QE * 1e5, 0, 1e-9); return (a * place(2e16 * k)) / place(2e16); },
          });
        }
        if (kind === 1) {
          const f = r.pick([2, 3, 4, 5, 10, 0.5]), v = a * f, how = f === 0.5 ? "Half of it is let out of the box" : `It is pressed into the box until there are ${f} times as many molecules`;
          return sum(r, {
            q: `${gas} has κ − 1 = ${a} ten-thousandths. ${how}, at the same temperature. What is κ − 1 now, in ten-thousandths?`,
            unit: "ten-thousandths", v, why: `κ − 1 = N α. There are ${f === 0.5 ? "half" : `${f} times`} as many molecules, and each answers as before: ${num(v)}.`,
            miss: [
              [a, "steady-part", "Each molecule answers as before, that is right. But κ − 1 counts all of them in a cubic meter.", `Still ${a}`],
              [a / f, "upside-down", f > 1 ? "More molecules make more dipoles, not fewer." : "Fewer molecules make fewer dipoles.", `${a} / ${f} = ${num(a / f)}`],
              [a * f * f, "grows-evenly", "The number counts only once. Only what is inside each atom, such as ω₀, comes in squared.", `${a} × ${f} × ${f} = ${num(a * f * f)}`],
            ],
            hint: "Which factor in N α has changed?",
            sol: ["In a gas each molecule answers by itself, and all the little dipoles add up.", `N is ${f === 0.5 ? "half" : `${f} times`} as large, and α belongs to the single molecule and stays.`, `κ − 1 = ${a} × ${f} = ${num(v)} ten-thousandths.`],
            sense: "In an ordinary gas the molecules are too far apart to help each other, so plain counting is good enough.",
            proof: () => { const one = a / 1000; let all = 0; for (let i = 0; i < 1000 * f; i++) all += one; return all; },
          });
        }
        if (kind === 2) {
          const f = r.pick([2, 3, 5, 10]), who = r.pick(PEOPLE);
          return sum(r, {
            q: `${who} measures κ − 1 = ${a} ten-thousandths for a gas of round molecules. Then ${who} makes the field ${f} times as strong and measures again. What does κ − 1 come out as, in ten-thousandths?`,
            unit: "ten-thousandths", v: a, why: `The electrons shift ${f} times as far, so P is ${f} times as large. But κ − 1 compares P with the field, and that is ${f} times as large as well.`,
            miss: [
              [a * f, "grows-evenly", `The shift does get ${f} times as large. κ − 1 is the shift compared with the field, and both have grown alike.`, `${a} × ${f} = ${num(a * f)}`],
              [a / f, "upside-down", "The field is stronger, and so is the answer, by the same factor. The ratio stays.", `${a} / ${f} = ${num(a / f)}`],
              [a * f * f, "grows-evenly", "The energy goes with the square of the field. κ − 1 does not depend on it at all.", `${a} × ${f}² = ${num(a * f * f)}`],
            ],
            hint: "κ − 1 is P divided by ε₀ E. What happens to each of the two?",
            sol: [`The spring gives way ${f} times as far, so each dipole and P are ${f} times as large.`, `κ − 1 is P / (ε₀ E), and E is ${f} times as large, too.`, `The factor cancels. κ − 1 is still ${a} ten-thousandths.`],
            sense: "That is why κ is a number of the material and not of the experiment, as long as the springs hold.",
            proof: () => { const place = (E: number) => solve((x) => ME * 4e32 * x - QE * E, 0, 1e-8); return (a * (place(1e5 * f) / (1e5 * f))) / (place(1e5) / 1e5); },
          });
        }
        const s = r.pick([2, 3, 4, 5, 0.5]), v = a / s;
        return sum(r, {
          q: `In one gas κ − 1 is ${a} ten-thousandths. In another, with as many atoms in each cubic meter, the springs that hold the electrons are ${s === 0.5 ? "half" : `${s} times`} as stiff. What is its κ − 1, in ten-thousandths?`,
          unit: "ten-thousandths", v, why: `The stretch goes with one over the stiffness: ${a} / ${s} = ${num(v)}.`,
          miss: [
            [a / (s * s), "grows-evenly", "You squared the factor. That would be right for the swinging rate ω₀. The stiffness itself counts once.", `${a} / ${br(s * s)} = ${num(a / (s * s))}`],
            [a * s, "upside-down", s > 1 ? "A stiffer spring gives way less, not more." : "A softer spring gives way more, not less.", `${a} × ${s} = ${num(a * s)}`],
            [a / Math.sqrt(s), "grows-evenly", "You took the root. That gives how the swinging rate changes, not how far the spring gives way.", `${a} / √${s} = ${num(a / Math.sqrt(s))}`],
          ],
          hint: "Here the stiffness is given, not the rate of swinging. How far does a spring give way that is so much stiffer?",
          sol: [`The electron moves until the spring pulls as hard as the field.`, `A spring that is ${s === 0.5 ? "half" : `${s} times`} as stiff reaches this pull at ${s === 0.5 ? "twice" : `1/${s} of`} the distance.`, `So κ − 1 = ${a} / ${s} = ${num(v)} ten-thousandths.`],
          sense: "Stiffness counts once, the rate of swinging twice. Both say the same, since ω₀² is the stiffness over the mass.",
          proof: () => { const place = (stiff: number) => solve((x) => stiff * x - QE * 1e5, 0, 1e-8); return (a * place(400 * s)) / place(400); },
        });
      }
      if (level === 2) {
        const kind = r.int(0, 3), w = r.pick([1, 1.2, 1.5, 1.8, 2, 2.2, 2.5, 3]);
        if (kind === 0) {
          const E = r.pick([1, 2, 3, 5, 8, 10, 15, 20]), v = (QE * E * 1e5) / (ME * w * w * 1e32) / 1e-17;
          return sum(r, {
            q: `An electron in an atom would swing at ω₀ = ${w} × 10¹⁶ per second by itself. How far does a field of ${num(E * 1e5)} volts per meter pull it to the side? Give it in units of 10⁻¹⁷ m. The electron has 1.6 × 10⁻¹⁹ C and 9.11 × 10⁻³¹ kg.`,
            unit: "", v, why: `x = q E / (m ω₀²) = ${num(QE * E * 1e5)} / ${br(ME * w * w * 1e32)} = ${num(v)} × 10⁻¹⁷ m.`,
            miss: [
              [v * w, "grows-evenly", "ω₀ has to be squared, the plain number too, not only its power of ten.", `${num(QE * E * 1e5)} / (9.11 × 10⁻³¹ × ${w} × 10³²) = ${num(v * w * 1e-17)}`],
              [v / 10, "powers-of-ten", "One power of ten went astray. The square of 10¹⁶ is 10³².", `${num(v / 10)}`],
              [v * 10, "powers-of-ten", "One power of ten went astray. −31 + 32 is 1.", `${num(v * 10)}`],
              [1 / v, "upside-down", "The pull of the field stands above the line, the stiffness below. A stiffer spring must give a smaller shift.", `${num(1 / v)}`],
            ].filter(([x]) => Math.abs((x as number) / v - 1) > 0.05) as Sum["miss"],
            hint: "The field pulls with q E, the spring pulls back with m ω₀² x. Where do they balance?",
            sol: [`The field pulls with q E = 1.6 × 10⁻¹⁹ × ${num(E * 1e5)} = ${num(QE * E * 1e5)} N.`, `The spring has the stiffness m ω₀² = 9.11 × 10⁻³¹ × (${w} × 10¹⁶)² = ${num(ME * w * w * 1e32)} N for each meter.`, `They balance at x = ${num(QE * E * 1e5)} / ${br(ME * w * w * 1e32)} = ${num(v)} × 10⁻¹⁷ m.`],
            sense: "An atom is about 10⁻¹⁰ m wide. The shift is a tiny part of that.",
            proof: () => { const U = (x: number) => 0.5 * ME * w * w * 1e32 * (x * 1e-17) ** 2 - QE * E * 1e5 * x * 1e-17; return solve((x) => slope(U, x, 1e-3), 0, 1e4); },
          });
        }
        if (kind === 1) {
          const a = r.pick([2, 3, 4, 5, 6, 8, 10]), n = r.pick([2, 3, 4, 5, 6, 8]), k = r.pick([2, 3, 1.5, 0.5]), v = (a * n) / (k * k);
          return sum(r, {
            q: `Gas A has κ − 1 = ${a} ten-thousandths. Gas B has ${n} times as many electrons in each cubic meter, and they swing by themselves ${k === 0.5 ? "half as fast" : `${k} times as fast`}. What is κ − 1 of gas B, in ten-thousandths?`,
            unit: "ten-thousandths", v, why: `The number multiplies by ${n}, the rate divides by ${k}² = ${num(k * k)}: ${a} × ${n} / ${br(k * k)} = ${num(v)}.`,
            miss: [
              [(a * n) / k, "grows-evenly", "You used the rate once. It has to be squared, because the stiffness goes with ω₀².", `${a} × ${n} / ${k} = ${num((a * n) / k)}`],
              [a * n, "stopped-early", "You counted the electrons. Each of them also answers differently, because it is held differently.", `${a} × ${n} = ${num(a * n)}`],
              [a * n * k * k, "upside-down", "Electrons that swing faster are held by stiffer springs and answer less. The square belongs below the line.", `${a} × ${n} × ${num(k * k)} = ${num(a * n * k * k)}`],
              [a / (k * k), "stopped-early", "You took care of the springs. The number of electrons is different, too.", `${a} / ${br(k * k)} = ${num(a / (k * k))}`],
            ],
            hint: "Change one thing at a time: first the number of electrons, then how stiffly each is held.",
            sol: [`κ − 1 = N q² / (ε₀ m ω₀²). The charge and mass of an electron are always the same.`, `N is ${n} times as large: ${a} × ${n} = ${num(a * n)}.`, `ω₀ changes by the factor ${k}, and it counts squared below the line: ${num(a * n)} / ${br(k * k)} = ${num(v)} ten-thousandths.`],
            sense: v > a ? "All in all gas B answers more strongly than gas A." : v < a ? "All in all gas B answers more weakly than gas A, though it has more electrons." : "The two changes happen to cancel.",
            proof: () => { const add = (num0: number, rate: number) => { let P = 0; const x = solve((d) => ME * rate * rate * d - QE * 1e5, 0, 1e-9); for (let i = 0; i < 100; i++) P += (num0 / 100) * QE * x; return P / (E0 * 1e5); }; return (a * add(n * 1e25, k * 2e16)) / add(1e25, 2e16); },
          });
        }
        if (kind === 2) {
          const [name, x] = r.pick([["Hydrogen", 2.7], ["Nitrogen", 5.9], ["Oxygen", 5.3], ["Argon", 5.55], ["Krypton", 8.4], ["Neon", 1.35], ["Helium", 0.7]] as const), bar = r.pick([1, 2, 5, 10, 20]), back = r.chance(0.5), k1 = x * bar, n1 = k1 / 2;
          return sum(r, {
            q: back ? `For light, ${name.toLowerCase()} at ${bar === 1 ? "normal pressure" : `${bar} times normal pressure`} has the refractive index n, and n − 1 is ${num(n1)} ten-thousandths. Its electrons follow light as easily as a steady field. What is κ − 1, in ten-thousandths?` : `${name} at ${bar === 1 ? "normal pressure" : `${bar} times normal pressure`} has κ − 1 = ${num(k1)} ten-thousandths, and its electrons follow light just as easily as a steady field. What is n − 1 for light, in ten-thousandths? Here n is the refractive index.`,
            unit: "ten-thousandths", v: back ? k1 : n1, why: back ? `κ is n², and the square of 1 + a tiny number is 1 + twice that number: ${num(k1)}.` : `n² = κ, and the root of 1 + a tiny number is 1 + half of it: ${num(n1)}.`,
            miss: [
              [back ? n1 : k1, "grows-evenly", "κ and n are not equal. κ is the square of n, and for numbers just above 1 squaring doubles what is above 1.", `n − 1 = κ − 1 = ${num(back ? n1 : k1)}`],
              [back ? n1 / 2 : k1 * 2, "upside-down", back ? "κ is the square of n, so it is farther from 1 than n is." : "n is the root of κ, so it is closer to 1 than κ is.", num(back ? n1 / 2 : k1 * 2)],
              [back ? n1 * n1 : Math.sqrt(k1), "forgot-the-one", `You ${back ? "squared" : "took the root of"} the small number alone. It is the whole ${back ? "n" : "κ"}, with its 1, that is meant.`, back ? `${num(n1)}² = ${num(n1 * n1)}` : `√${num(k1)} = ${num(Math.sqrt(k1))}`],
            ],
            hint: `κ = n². ${back ? "Square" : "Take the root of"} a number that is only a little above 1.`,
            sol: ["For electrons that follow light as easily as a steady field, κ = n².", back ? `n = 1 + s with a tiny s. Then n² = 1 + 2 s + s², and s² is far too small to count.` : `κ = 1 + 2 s with a tiny s. Its root is 1 + s, because (1 + s)² = 1 + 2 s + s², and s² is far too small to count.`, back ? `So κ − 1 is 2 × ${num(n1)} = ${num(k1)} ten-thousandths.` : `So n − 1 is ${num(k1)} / 2 = ${num(n1)} ten-thousandths.`],
            sense: "Try it on a calculator with 1.001. Its square is 1.002 and a trace more.",
            proof: () => (back ? (1 + n1 * 1e-4) ** 2 - 1 : Math.sqrt(1 + k1 * 1e-4) - 1) * 1e4,
          });
        }
        const [name, x] = r.pick([["nitrogen", 5.9], ["oxygen", 5.3], ["argon", 5.55], ["methane", 8.9], ["neon", 1.35], ["carbon dioxide", 9.9], ["hydrogen", 2.7]] as const), p = r.pick([2, 3, 4, 5, 8, 10]), T = r.pick([273, 546, 819]), v = (x * p * 273) / T;
        if (p * 273 === T) return null;
        return sum(r, {
          q: `At 0 °C and normal pressure ${name} has κ − 1 = ${x} ten-thousandths. What is it at ${p} times this pressure and at ${T === 273 ? "0 °C" : `${T - 273} °C`}? The number of molecules in a cubic meter goes with the pressure, divided by the temperature in kelvin. Answer in ten-thousandths.`,
          unit: "ten-thousandths", v, why: `Stretching counts only the molecules. There are ${p} × 273 / ${T} = ${num((p * 273) / T, 4)} times as many: ${num(v)}.`,
          miss: [
            [x * p, "stopped-early", "You counted the pressure. At the higher temperature the gas also needs more room, so there are fewer molecules in each cubic meter.", `${x} × ${p} = ${num(x * p)}`],
            [(x * p * 273 * 273) / T / T, "one-rule-for-both", "You divided by the temperature twice. Once is for the number of molecules. The second time would be for turning, and these molecules have no dipoles.", `${num((x * p * 273 * 273) / T / T)}`],
            [(x * p * T) / 273, "upside-down", "A hot gas is thinner, not denser.", `${x} × ${p} × ${T} / 273 = ${num((x * p * T) / 273)}`],
            [x, "steady-part", "α of a single molecule stays the same. But N has changed, and κ − 1 is N α.", `Still ${x}`],
          ],
          hint: "α does not change. How many times as many molecules are in a cubic meter now?",
          sol: ["These molecules can only be stretched, and heat does not change how stiff the springs are. So only N counts.", `N goes with the pressure over the kelvins: ${p} × 273 / ${T} = ${num((p * 273) / T, 4)} times as many.`, `κ − 1 = ${x} × ${num((p * 273) / T, 4)} = ${num(v)} ten-thousandths.`],
          sense: "Even now it is a small number. A gas never does much for a capacitor.",
          proof: () => { const n = (P: number, t: number) => P / (KB * t), alpha = (x * 1e-4) / n(101300, 273); return n(101300 * p, T) * alpha * 1e4; },
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const z = r.pick([2, 4, 6, 8, 10]), W = r.pick([12, 14, 15, 16, 18, 20, 22, 24]), w = (W * QE) / HB, top = z * N0 * QE * QE, low = E0 * ME * w * w, v = (top / low) * 1e4;
        return sum(r, {
          q: `At 0 °C and normal pressure a gas has 2.69 × 10²⁵ molecules in each cubic meter. In each of them ${z} electrons act like balls on springs that take up energy in lumps of ħ ω₀ = ${W} eV. What does the simple picture give for κ − 1, in ten-thousandths? Use 1 eV = 1.6 × 10⁻¹⁹ J, ħ = 1.055 × 10⁻³⁴, m = 9.11 × 10⁻³¹ kg.`,
          unit: "ten-thousandths", v, why: `ω₀ = ${num(w, 4)} per second. N q² = ${num(top, 4)}, ε₀ m ω₀² = ${num(low, 4)}, and the ratio is ${num(v * 1e-4)}.`,
          miss: [
            [v / z, "stopped-early", `You counted one electron in each molecule. There are ${z}, and each is on a spring of its own.`, `${num(top / z, 4)} / ${br(low, 4)} = ${num((v / z) * 1e-4)}`],
            [v * 10, "powers-of-ten", "One power of ten went astray. Do the powers in a line of their own.", num(v * 1e-3)],
            [v / 10, "powers-of-ten", "One power of ten went astray. The square of 10⁻¹⁹ is 10⁻³⁸, and the square of 10¹⁶ is 10³².", num(v * 1e-5)],
            [v / 2, "stopped-early", "The 2 below the line belongs to the refractive index. For κ there is no 2, because κ is n².", `${num(v / 2)}`],
          ],
          hint: "First ω₀ from the lump of energy. Then κ − 1 = N q² / (ε₀ m ω₀²), with all the electrons counted in N.",
          sol: [`ω₀ = ${W} × 1.6 × 10⁻¹⁹ / (1.055 × 10⁻³⁴) = ${num(w, 4)} per second.`, `There are N = ${z} × 2.69 × 10²⁵ = ${num(z * N0)} electrons in each cubic meter.`, `Top: N q² = ${num(z * N0)} × (1.6 × 10⁻¹⁹)² = ${num(top, 4)}.`, `Bottom: ε₀ m ω₀² = 8.85 × 10⁻¹² × 9.11 × 10⁻³¹ × (${num(w, 4)})² = ${num(low, 4)}.`, `κ − 1 = ${num(top, 4)} / ${br(low, 4)} = ${num(v * 1e-4)}, or ${num(v)} ten-thousandths.`],
          sense: "Real gases lie between 0.7 for helium and some tens of ten-thousandths. The picture gets the size right, and often misses by a factor of two.",
          proof: () => { const E = 1e5, x = solve((d) => ME * w * w * d - QE * E, 0, 1e-9); let P = 0; for (let i = 0; i < z; i++) P += N0 * QE * x; return (P / (E0 * E)) * 1e4; },
        });
      }
      if (kind === 1) {
        const [A, a] = r.pick([["hydrogen", 2.7], ["helium", 0.7], ["neon", 1.35]] as const), [B, b] = r.pick([["methane", 8.9], ["carbon dioxide", 9.9], ["argon", 5.55], ["nitrogen", 5.9]] as const), pct = r.pick([10, 20, 25, 30, 40, 60, 70, 75, 80, 90]), mix = (a * (100 - pct) + b * pct) / 100;
        return sum(r, {
          q: `At the same pressure and temperature every gas has equally many molecules in a cubic meter. For ${A} κ − 1 is ${a} ten-thousandths, for ${B} ${b}. A mixture of the two shows ${num(mix)} ten-thousandths. What percent of its molecules are ${B}?`,
          unit: "%", v: pct, why: `From ${a} to ${b} is a way of ${num(b - a)}. The mixture has gone ${num(mix - a)} of it, and that is ${pct} percent.`,
          miss: [
            [(mix / b) * 100, "grows-evenly", `You let κ − 1 grow in step with the share, as if it began at nothing. But without any ${B} the ${A} is still there and answers.`, `${num(mix)} / ${b} = ${num(mix / b)}`],
            [100 - pct, "stopped-early", `That is the share of the ${A}.`, `${num(b - mix)} / ${br(b - a)} = ${num((100 - pct) / 100)}`],
            [((mix - a) / b) * 100, "stopped-early", `You took the ${a} of the ${A} away above the line. Below the line belongs the whole way from ${a} to ${b}, and that is ${num(b - a)}.`, `${num(mix - a)} / ${b} = ${num((mix - a) / b)}`],
          ].filter(([x]) => (x as number) < 100) as Sum["miss"],
          hint: "In a gas each molecule answers by itself. So the N α of the two parts add, each with its share.",
          sol: [`In a gas the parts add. Let s be the share of ${B}. Then ${a} × (1 − s) + ${b} × s = ${num(mix)}.`, `That is ${a} + ${num(b - a)} s = ${num(mix)}.`, `s = ${num(mix - a)} / ${br(b - a)} = ${num(pct / 100)}, or ${pct} percent.`],
          sense: `It lies between the two pure gases, and ${pct > 50 ? "closer to" : "farther from"} ${B}.`,
          proof: () => solve((s) => { let all = 0; for (let i = 0; i < 1000; i++) all += ((i + 0.5) / 1000 < s / 100 ? b : a) / 1000; return all - mix; }, 0, 100),
        });
      }
      const [name, x, real] = r.pick([["hydrogen", 2.7, "0.14"], ["argon", 5.55, "0.19"], ["neon", 1.35, "0.15"], ["methane", 8.9, "0.19"], ["helium", 0.7, "0.14"], ["nitrogen", 5.9, "0.18"], ["krypton", 8.4, "0.20"], ["xenon", 13.7, "0.22"]] as const), dense = r.pick([1, 2, 5, 10, 20, 50]), R = Math.cbrt((x * 1e-4) / (4 * Math.PI * N0)) * 1e9;
      return sum(r, {
        q: `Here is another picture of an atom: a tiny metal ball. A metal ball of radius R in a field E becomes a dipole of 4 π ε₀ R³ E, so its α is 4 π R³. At ${dense === 1 ? "normal density" : `${dense} times its normal density`}, ${name} has κ − 1 = ${num(x * dense)} ten-thousandths and ${num(N0 * dense)} molecules in each cubic meter. How large would the balls be? Give R in nanometers.`,
        unit: "nm", v: R, why: `α = (κ − 1) / N = ${num((x * 1e-4) / N0)} m³. Divide by 4 π and take the third root: ${num(R * 1e-9)} m.`,
        miss: [
          [R * Math.cbrt(4 * Math.PI), "stopped-early", "You took the third root of α itself. First divide by 4 π.", `The third root of ${num((x * 1e-4) / N0)} is ${num(R * Math.cbrt(4 * Math.PI) * 1e-9)}`],
          [R * Math.cbrt(3), "grows-evenly", "You used the volume of a ball, 4/3 π R³. The dipole goes with 4 π R³, three times that.", `R³ = 3 α / (4 π), so R = ${num(R * Math.cbrt(3) * 1e-9)} m`],
          [R * 10, "powers-of-ten", "One power of ten went astray. The third root of 10⁻³⁰ is 10⁻¹⁰.", `${num(R * 10)} nm`],
        ],
        hint: "κ − 1 = N α gives α, a volume. Then 4 π R³ = α.",
        sol: [`κ − 1 = N α, so α = ${num(x * dense * 1e-4)} / (${num(N0 * dense)}) = ${num((x * 1e-4) / N0)} m³.`, `4 π R³ = α, so R³ = ${num((x * 1e-4) / N0 / 4 / Math.PI)} m³.`, `The third root is ${num(R * 1e-9)} m, or ${num(R)} nm.`],
        sense: `From the way the atoms push each other when they touch, one finds a radius of roughly ${real} nm. So this gives the right order of size, somewhat too small. Not bad for so rough a picture.`,
        proof: () => solve((q) => { let all = 0; const one = 4 * Math.PI * (q * 1e-9) ** 3; for (let i = 0; i < 100; i++) all += (N0 * dense * one) / 100; return all - x * dense * 1e-4; }, 0.001, 5),
      });
    },
  },
  {
    id: "turning", name: "Turning against the heat",
    spot: "Molecules that are dipoles are in a field, and the temperature, the field or the dipole changes. Or κ is measured at two temperatures.",
    teach: [
      "Put a hundred small compass needles on a tray and shake it. The Earth's field tries to line them up, the shaking throws them about. Look at one moment only, and they seem to point anywhere. Count carefully, and a few more point north than south. That small surplus is all there is of order.",
      "For molecules the shaking is k T, and what a molecule gains by standing along the field is p E. Their ratio decides, and it is small: 1 to 7,000 for water in 100,000 volts per meter. The surplus goes with this ratio. On average cos θ is p E / (3 k T).",
      "Now multiply by p for each molecule and by N: P = N p² E / (3 k T). The p counts twice. A stronger dipole is turned more easily, and it gives more once it stands right. The kelvins stand below the line, because twice the shaking leaves half the surplus.",
      "Every molecule can also be stretched, and that part does not care about heat. So κ − 1 is a fixed part plus a part that goes with 1/T. This is how one can tell the two apart from outside.",
    ],
    see: {
      demo: { plot: "polargas" },
      guess: "With the dipole of water, 1.85, κ at 300 K is 1.0098, so κ − 1 is 9.8 thousandths. Make the dipole about half as strong, 0.95. Will κ − 1 fall to half, to a quarter, or to something else?",
      saw: "It falls to about 3 thousandths. The turning went from 9.3 to about 2.5, close to a quarter, because the dipole counts twice. But the 0.5 thousandths from stretching stayed. So the sum is a bit more than a quarter.",
    },
    plan: [
      "Turn °C into kelvin first.",
      "Split κ − 1 into stretching, which stays, and turning, which goes with 1/T.",
      "Change the turning by its rule: p² above the line, T below it, N above it.",
      "Add the two parts again.",
      "For the order of single molecules use p E / (3 k T), without the second p.",
    ],
    say: {
      ask: "If only one water molecule in many thousands is in line with the field, how can turning matter at all?",
      points: ["The dipole of a water molecule is built in and large", "Stretching moves the electrons by far less than an atom's width, about a million times less", "A tiny surplus of large dipoles is still a lot", "There are very many molecules"],
      model: "The dipole of a water molecule is huge compared with what a field can do by stretching. Stretching shifts the charges about a million times less than they are already apart in a water molecule. So even if the order is only one in many thousands, there are so many molecules that this small surplus of large dipoles adds up to more than all the stretched electrons together.",
    },
    step: "Strong dipoles and cool gases",
    before: { lesson: "statistical-mechanics", what: "k T as the typical energy of a bump, and why states with more energy are rarer" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.int(0, 3), a = r.pick([3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30]);
        if (kind === 0) {
          const T1 = r.pick([250, 300, 320, 350, 400]), f = r.pick([1.25, 1.5, 2, 2.5, 3, 0.8]), T2 = T1 * f, v = a / f;
          if (!Number.isInteger(T2) || T2 > 900) return null;
          return sum(r, {
            q: `A gas of polar molecules is in a closed box. At ${T1} K the turning of its molecules adds ${a} thousandths to κ. What does the turning add at ${T2} K, in thousandths?`,
            unit: "thousandths", v, why: `The order goes with 1/T: ${a} × ${T1} / ${T2} = ${num(v)}.`,
            miss: [
              [a * f, "heat-loosens", f > 1 ? "Heat makes the molecules move more, but not in line. It shakes the order away." : "Less heat means less shaking, so there is more order and not less.", `${a} × ${T2} / ${T1} = ${num(a * f)}`],
              [a, "steady-part", "The molecules and their number are the same. But how well they line up depends on the heat.", `Still ${a}`],
              [a / (f * f), "grows-evenly", "The temperature counts only once. It is the dipole that is squared.", `${a} / ${br(f * f)} = ${num(a / (f * f))}`],
            ],
            hint: "The number of molecules is the same. How much order is left when the shaking changes by this factor?",
            sol: [`The box is closed, so the number of molecules is the same, and so are their dipoles.`, `The shaking k T changes by the factor ${T2} / ${T1} = ${num(f)}, and the order by one over it.`, `${a} / ${br(f)} = ${num(v)} thousandths.`],
            sense: f > 1 ? "Hotter, so less. A gas of molecules that are only stretched would not change at all." : "Colder, so more. A gas of molecules that are only stretched would not change at all.",
            proof: () => { const y = 1e-3; return (a * order(y / T2 * T1)) / order(y); },
          });
        }
        if (kind === 1) {
          const k = r.pick([2, 3, 0.5, 1.5, 4]), v = a * k * k, how = k === 0.5 ? "half as strong" : `${k} times as strong`;
          return sum(r, {
            q: `In one gas the turning of the molecules adds ${a} ten-thousandths to κ. In another gas, equally dense and equally warm, the dipole of each molecule is ${how}. What does the turning add there, in ten-thousandths?`,
            unit: "ten-thousandths", v, why: `The dipole counts twice: ${a} × ${k}² = ${num(v)}.`,
            miss: [
              [a * k, "grows-evenly", "You counted the dipole once. It decides how well a molecule is turned, and also how much it gives once it is turned.", `${a} × ${k} = ${num(a * k)}`],
              [a, "steady-part", "The number of molecules is the same, but each of them answers differently.", `Still ${a}`],
              [a / (k * k), "upside-down", k > 1 ? "A stronger dipole answers more, not less." : "A weaker dipole answers less, not more.", `${a} / ${br(k * k)} = ${num(a / (k * k))}`],
            ],
            hint: "In how many ways does a stronger dipole help?",
            sol: [`The field gets a better hold on a stronger dipole: the order changes by the factor ${k}.`, `Each molecule in line also gives ${k} times as much.`, `Together ${k} × ${k} = ${num(k * k)}, and ${a} × ${num(k * k)} = ${num(v)} ten-thousandths.`],
            sense: "Since the dipole counts twice, a molecule with a weak dipole hardly shows it, and water stands out.",
            proof: () => { const y = 1e-3; return (a * k * order(y * k)) / order(y); },
          });
        }
        if (kind === 2) {
          const c1 = r.pick([0, 20, 27, 50, 77, 100]), f = r.pick([1.5, 2, 1.2, 1.25]), T1 = c1 + 273, T2 = Math.round(T1 * f), c2 = T2 - 273, v = (a * T1) / T2;
          return sum(r, {
            q: `Polar molecules in a closed box add ${a} thousandths to κ by turning, at ${c1} °C. The box is heated to ${c2} °C. What do they add now, in thousandths?`,
            unit: "thousandths", v, why: `In kelvin that is ${T1} and ${T2}. ${a} × ${T1} / ${T2} = ${num(v)}.`,
            miss: [
              ...(c1 > 0 ? [[(a * c1) / c2, "celsius", "You compared the degrees Celsius. The shaking counts from −273 °C, so add 273 to both.", `${a} × ${c1} / ${c2} = ${num((a * c1) / c2)}`]] as Sum["miss"] : [[a / 273, "celsius", "You divided by the 273 kelvins between the two scales. What counts is the ratio of the two temperatures in kelvin.", `${a} / 273 = ${num(a / 273)}`]] as Sum["miss"]),
              [(a * T2) / T1, "heat-loosens", "Heat spoils the order. There must be less of it afterward, not more.", `${a} × ${T2} / ${T1} = ${num((a * T2) / T1)}`],
              [a, "steady-part", "The box is closed, so the molecules are the same. But their order depends on the heat.", `Still ${a}`],
            ],
            hint: "Turn both temperatures into kelvin first.",
            sol: [`Turn into kelvin: ${c1} + 273 = ${T1} and ${c2} + 273 = ${T2}.`, "The order goes with one over the kelvins.", `${a} × ${T1} / ${T2} = ${num(v)} thousandths.`],
            sense: `On a thermometer it looks like a much larger change, but the shaking grew by only ${num((T2 / T1 - 1) * 100, 2)} percent.`,
            proof: () => { const y = 0.3 / T1; return (a * order((y * T1) / T2)) / order(y); },
          });
        }
        const p = r.pick([2, 3, 4, 5, 6.2]), E = r.pick([1, 2, 5, 10]), T = r.pick([250, 300, 350, 400]), v = (KB * T) / (p * 1e-30 * E * 1e5);
        return sum(r, {
          q: `A molecule has a dipole of ${p} × 10⁻³⁰ C m. It is in a field of ${num(E * 1e5)} volts per meter at ${T} K. How many times larger is the typical energy of a bump, k T, than p E, the most it can gain from the field by turning? Here k = 1.38 × 10⁻²³ J/K.`,
          unit: "times", v, why: `k T = ${num(KB * T)} J and p E = ${num(p * E * 1e-25)} J. Their ratio is ${num(v)}.`,
          miss: [
            [1 / v, "upside-down", "You divided the other way around. The bump is the larger one.", `${num(p * E * 1e-25)} / ${br(KB * T)} = ${num(1 / v)}`],
            [v * 10, "powers-of-ten", "One power of ten went astray. Count the powers in p E and in k T once more.", num(v * 10)],
            [v * 3, "stopped-early", "The 3 belongs to the average of cos θ. Here only the two energies are compared.", `3 × ${num(v)} = ${num(3 * v)}`],
          ],
          hint: "Work out both energies in joules, then divide.",
          sol: [`The field offers p E = ${p} × 10⁻³⁰ × ${num(E * 1e5)} = ${num(p * E * 1e-25)} J.`, `A bump has k T = 1.38 × 10⁻²³ × ${T} = ${num(KB * T)} J.`, `Divide: ${num(KB * T)} / (${num(p * E * 1e-25)}) = ${num(v)} times.`],
          sense: "So the field only whispers. Air breaks down at 3 million volts per meter, and even there the bumps win by far.",
          proof: () => 1 / (3 * order((p * 1e-30 * E * 1e5) / (KB * T))),
        });
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const s = r.pick([0.5, 1, 2, 3, 4, 5]), t = r.pick([3, 4, 6, 8, 9, 10, 12, 15, 20, 24, 30]), T1 = r.pick([250, 300, 400]), f = r.pick([1.5, 2, 2.5, 3, 0.8]), T2 = T1 * f, v = s + t / f;
          return sum(r, {
            q: `For a gas in a closed box κ − 1 is ${num(s + t)} thousandths at ${T1} K. Of these, ${s} come from stretching and the rest from turning. What is κ − 1 at ${num(T2)} K, in thousandths?`,
            unit: "thousandths", v, why: `The stretching stays at ${s}. The turning falls or rises with 1/T, from ${t} to ${num(t / f)}. Together ${num(v)}.`.replace("falls or rises", f > 1 ? "falls" : "rises"),
            miss: [
              [(s + t) / f, "one-rule-for-both", "You let the heat change everything. The springs of the electrons do not notice it. Only the turning changes.", `${num(s + t)} / ${br(f)} = ${num((s + t) / f)}`],
              [t / f, "stopped-early", "That is the turning alone. The stretching is still there.", `${t} / ${br(f)} = ${num(t / f)}`],
              [s + t * f, "heat-loosens", f > 1 ? "Heat spoils the order, so the turning must get smaller." : "Less heat leaves more order, so the turning must get larger.", `${s} + ${t} × ${num(f)} = ${num(s + t * f)}`],
              [s / f + t, "one-rule-for-both", "You changed the wrong part. Heat does not touch the stretching, but it spoils the turning.", `${s} / ${br(f)} + ${t} = ${num(s / f + t)}`],
            ],
            hint: "Split κ − 1 into its two parts. Which one knows about the temperature?",
            sol: [`Turning at ${T1} K: ${num(s + t)} − ${s} = ${t} thousandths.`, `It goes with 1/T. At ${num(T2)} K it is ${t} / ${br(f)} = ${num(t / f)}.`, `Stretching does not depend on heat: still ${s}.`, `Together ${s} + ${num(t / f)} = ${num(v)} thousandths.`],
            sense: `However hot it gets, κ − 1 never falls below the ${s} of the stretching.`,
            proof: () => { const y = 2e-3; return s + (t * order(y / f)) / order(y); },
          });
        }
        if (kind === 1) {
          const [name, p] = r.pick([["water", 6.2], ["ammonia", 4.9], ["sulfur dioxide", 5.4], ["hydrogen chloride", 3.6], ["chloromethane", 6.3]] as const), E = r.pick([1, 2, 5, 10, 20]), T = r.pick([280, 300, 350, 400, 500]), v = (3 * KB * T) / (p * 1e-30 * E * 1e5);
          return sum(r, {
            q: `Molecules of ${name} have a dipole of ${p} × 10⁻³⁰ C m. In a field of ${num(E * 1e5)} volts per meter at ${T} K it is as if one molecule out of how many stood in line, and all the others pointed anywhere? Here k = 1.38 × 10⁻²³ J/K.`,
            unit: "", v, why: `The average of cos θ is p E / (3 k T) = ${num(p * E * 1e-25)} / ${br(3 * KB * T)} = 1/${num(v)}.`,
            miss: [
              [v / 3, "stopped-early", "That compares k T with p E. Averaged over all directions in space, the order is only a third of p E / (k T).", `${num(KB * T)} / (${num(p * E * 1e-25)}) = ${num(v / 3)}`],
              [v / 10, "powers-of-ten", "One power of ten went astray. Count the powers in p E and in k T once more.", num(v / 10)],
              [v / 9, "upside-down", "The 3 belongs below the line in p E / (3 k T). So the number of molecules is 3 k T / (p E).", `${num(KB * T)} / (3 × ${num(p * E * 1e-25)}) = ${num(v / 9)}`],
            ],
            hint: "The average of cos θ is p E / (3 k T). Turn this small number into \"one out of\".",
            sol: [`p E = ${p} × 10⁻³⁰ × ${num(E * 1e5)} = ${num(p * E * 1e-25)} J.`, `3 k T = 3 × 1.38 × 10⁻²³ × ${T} = ${num(3 * KB * T)} J.`, `The average of cos θ is the first divided by the second, and that is one part in ${num(v)}.`],
            sense: "So few, in a field that is far stronger than any in a house. Order in a gas is always this faint.",
            proof: () => 1 / order((p * 1e-30 * E * 1e5) / (KB * T)),
          });
        }
        const [name, p] = r.pick([["steam", 6.2], ["ammonia", 4.9], ["sulfur dioxide", 5.4], ["hydrogen chloride", 3.6], ["chloromethane", 6.3]] as const), T = r.pick([300, 350, 400, 450, 500, 600]), n = r.pick([0.5, 1, 2, 3]), v = ((n * N0 * p * p * 1e-60) / (3 * E0 * KB * T)) * 1000;
        // Denser than this, steam would turn into water at 400 K.
        if (name === "steam" && (T < 400 || (T === 400 && n > 1))) return null;
        return sum(r, {
          q: `${capital(name)} at ${T} K has ${num(n * N0)} molecules in each cubic meter, each with a dipole of ${p} × 10⁻³⁰ C m. How much does their turning add to κ, in thousandths? Use ε₀ = 8.85 × 10⁻¹² and k = 1.38 × 10⁻²³ J/K.`,
          unit: "thousandths", v, why: `N p² / (3 ε₀ k T) = ${num(n * N0 * p * p * 1e-60, 4)} / ${br(3 * E0 * KB * T, 4)} = ${num(v / 1000)}.`,
          miss: [
            [v * 3, "stopped-early", "The 3 is missing. Averaged over all directions, only a third counts.", `${num((v * 3) / 1000)}`],
            [v / p, "grows-evenly", "The dipole has to be squared, the plain number as well as its power of ten.", `${num(n * N0)} × ${p} × 10⁻⁶⁰ = ${num(n * N0 * p * 1e-60)}`],
            [v * 10, "powers-of-ten", "One power of ten went astray. The square of 10⁻³⁰ is 10⁻⁶⁰.", num(v / 100)],
            [(v * T) / (T - 273), "celsius", `You used ${T - 273} °C. In k T the temperature must be in kelvin.`, `T = ${T - 273}: ${num((v * T) / (T - 273) / 1000)}`],
          ],
          hint: "Turning adds N p² / (3 ε₀ k T). Do the plain numbers and the powers of ten in separate lines.",
          sol: [`Top: N p² = ${num(n * N0)} × (${p} × 10⁻³⁰)² = ${num(n * N0 * p * p * 1e-60, 4)}.`, `Bottom: 3 ε₀ k T = 3 × 8.85 × 10⁻¹² × 1.38 × 10⁻²³ × ${T} = ${num(3 * E0 * KB * T, 4)}.`, `Divide: ${num(v / 1000)}, or ${num(v)} thousandths.`],
          sense: "Stretching adds only some tenths of a thousandth in such a gas. So the turning wins, though hardly any molecule is in line.",
          proof: () => { const E = 1e5, one = p * 1e-30, P = n * N0 * one * order((one * E) / (KB * T)); return (P / (E0 * E)) * 1000; },
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const s = r.pick([0.5, 1, 1.5, 2, 3, 4]), b = r.pick([1200, 1800, 2400, 3000, 3600, 4800, 6000]), [T1, T2] = r.pick([[300, 400], [300, 600], [400, 600], [300, 500], [250, 500], [240, 400]] as const), a1 = s + b / T1, a2 = s + b / T2, ask = r.chance(0.6);
        const v = ask ? s : b / T1;
        return sum(r, {
          q: `A gas in a closed box has κ − 1 = ${num(a1)} thousandths at ${T1} K and ${num(a2)} thousandths at ${T2} K. How much of ${ask ? "this comes from the stretching of the electrons" : `the value at ${T1} K comes from the turning of the molecules`}, in thousandths?`,
          unit: "thousandths", v, why: `Between the two temperatures the turning falls by ${num(a1 - a2)}. That is the share 1 − ${T1}/${T2} of it, so at ${T1} K it is ${num(b / T1)}. The stretching is the rest, ${num(s)}.`,
          miss: [
            [ask ? b / T1 : s, "stopped-early", ask ? `That is the turning at ${T1} K. The stretching is the rest.` : "That is the stretching, the part that never changes.", ask ? num(b / T1) : `${num(a1)} − ${num(b / T1)} = ${num(s)}`],
            [ask ? a2 : a1 - a2, "one-rule-for-both", ask ? `At ${T2} K there is still some turning. It fades with 1/T, but it does not stop.` : `That is how much the turning has lost. At ${T2} K a part of it is still there.`, ask ? `Taken as pure stretching: ${num(a2)}` : `${num(a1)} − ${num(a2)} = ${num(a1 - a2)}`],
            [ask ? a1 - a2 : a1, "one-rule-for-both", ask ? "That is what changes with the heat, so it belongs to the turning." : "You took all of it for turning. Then it would have to fall exactly with 1/T, and it does not.", ask ? `${num(a1)} − ${num(a2)} = ${num(a1 - a2)}` : `All ${num(a1)}`],
          ],
          hint: "Write κ − 1 = s + b / T for both temperatures. Take one from the other, and s is gone.",
          sol: [`At each temperature κ − 1 = s + b / T, with the stretching s and the turning b / T.`, `Take one from the other: ${num(a1)} − ${num(a2)} = ${num(a1 - a2)} = b (1/${T1} − 1/${T2}).`, `So b = ${num(a1 - a2)} / (1/${T1} − 1/${T2}) = ${num(b)}, and the turning at ${T1} K is ${num(b)} / ${T1} = ${num(b / T1)}.`, `The stretching is ${num(a1)} − ${num(b / T1)} = ${num(s)}.`],
          sense: `Check at ${T2} K: ${num(s)} + ${num(b)} / ${T2} = ${num(a2)}. It fits.`,
          proof: () => { const f = (x: number) => x + (a1 - x) * (T1 / T2) - a2, x = solve(f, 0, a2); return ask ? x : a1 - x; },
        });
      }
      if (kind === 1) {
        const t = r.pick([4, 6, 8, 9, 10, 12, 16, 18, 20]), s = r.pick([0.5, 1, 2, 3]), T1 = r.pick([300, 320, 400]), f = r.pick([1.25, 1.5, 2]), T2 = T1 * f, v = s / f + t / (f * f);
        return sum(r, {
          q: `A gas of polar molecules is in an open vessel, so its pressure stays the same. At ${T1} K stretching adds ${s} and turning ${t} thousandths to κ. The gas is heated to ${num(T2)} K, and a part of it flows out. What is κ − 1 now, in thousandths?`,
          unit: "thousandths", v, why: `There are ${num(f)} times fewer molecules in each cubic meter, which hits both parts, and the order is ${num(f)} times less, which hits only the turning: ${num(s / f)} + ${num(t / (f * f))} = ${num(v)}.`,
          miss: [
            [s + t / f, "stopped-early", `That is right for a closed box. Here the gas also gets thinner, so both parts have ${num(f)} times fewer molecules.`, `${s} + ${t} / ${br(f)} = ${num(s + t / f)}`],
            [(s + t) / f, "one-rule-for-both", "You counted the thinner gas, but not that the remaining molecules are also shaken harder.", `${num(s + t)} / ${br(f)} = ${num((s + t) / f)}`],
            [(s + t) / (f * f), "one-rule-for-both", "You gave the stretching the shaking as well. It only suffers from the smaller number of molecules.", `${num(s + t)} / ${br(f * f)} = ${num((s + t) / (f * f))}`],
          ],
          hint: "At a steady pressure the number of molecules in a cubic meter goes with 1/T. Which parts does that change, and what else changes?",
          sol: [`At a steady pressure N goes with 1/T. So there are ${num(f)} times fewer molecules in each cubic meter.`, `Stretching, N α, falls to ${s} / ${br(f)} = ${num(s / f)}.`, `Turning, N p² / (3 ε₀ k T), falls by this factor and once more because of the shaking: ${t} / ${br(f * f)} = ${num(t / (f * f))}.`, `Together ${num(s / f)} + ${num(t / (f * f))} = ${num(v)} thousandths.`],
          sense: "This is why such measurements are made in closed boxes. Then only the turning changes.",
          proof: () => { const n = (T: number) => 1e5 / (KB * T), y = 2e-3; return (s * n(T2)) / n(T1) + (t * n(T2) * order((y * T1) / T2)) / (n(T1) * order(y)); },
        });
      }
      const p = r.pick([1, 1.5, 2, 2.5, 3, 3.6, 4, 4.9, 5.4, 6.2]), T1 = 300, T2 = r.pick([400, 450, 500, 600]), turn = (T: number) => ((N0 * p * p * 1e-60) / (3 * E0 * KB * T)) * 1000, drop = turn(T1) - turn(T2);
      return sum(r, {
        q: `A gas has 2.69 × 10²⁵ molecules in each cubic meter of a closed box. From ${T1} K to ${T2} K its κ falls by ${num(drop / 1000, 4)}. How strong is the dipole of one molecule, in units of 10⁻³⁰ C m? Use ε₀ = 8.85 × 10⁻¹² and k = 1.38 × 10⁻²³ J/K.`,
        unit: "", v: p, why: `Only the turning N p² / (3 ε₀ k T) changes. So p² = ${num(drop / 1000, 4)} × 3 ε₀ k / (N (1/${T1} − 1/${T2})) = ${num(p * p * 1e-60)}, and its root is ${num(p * 1e-30)} C m.`,
        miss: [
          [p * p, "stopped-early", "That is p². The root is still missing.", `p² = ${num(p * p)} × 10⁻⁶⁰`],
          [p * Math.sqrt(1 - T1 / T2), "one-rule-for-both", `You took the drop for all of the turning at ${T1} K. But at ${T2} K a part of it is still there.`, `${num(drop / 1000, 4)} = N p² / (3 ε₀ k × ${T1})`],
          [p / Math.sqrt(3), "stopped-early", "The 3 from the average over all directions is missing.", num(p / Math.sqrt(3))],
        ],
        hint: "Stretching cancels when you take the difference. What is left is N p² / (3 ε₀ k) × (1/T₁ − 1/T₂).",
        sol: ["Stretching does not change with the heat, so the drop comes from the turning alone.", `${num(drop / 1000, 4)} = N p² / (3 ε₀ k) × (1/${T1} − 1/${T2}), and the bracket is ${num(1 / T1 - 1 / T2, 4)}.`, `3 ε₀ k / N = 3 × 8.85 × 10⁻¹² × 1.38 × 10⁻²³ / (2.69 × 10²⁵) = ${num((3 * E0 * KB) / N0, 4)}.`, `p² = ${num(drop / 1000, 4)} × ${num((3 * E0 * KB) / N0, 4)} / ${br(1 / T1 - 1 / T2, 4)} = ${num(p * p * 1e-60)}.`, `The root is ${num(p * 1e-30)} C m.`],
        sense: `Water has 6.2, hydrogen chloride 3.6. The stretching, some tenths of a thousandth, never entered.`,
        proof: () => solve((q) => { const add = (T: number) => { const one = q * 1e-30, E = 1e6; return (N0 * one * order((one * E) / (KB * T))) / (E0 * E); }; return add(T1) - add(T2) - drop / 1000; }, 0.1, 20),
      });
    },
  },
  {
    id: "whole-curve", name: "How well they line up in any field",
    spot: "The field is not weak against the heat: p E is as large as k T or larger. Or you are asked how the directions of molecules are spread.",
    teach: [
      "Give each molecule a slider s = cos θ. At the top, s = 1, it points along the field, at the bottom, s = −1, against it. Without a field every place of the slider is equally common. (That is a small gift of the round ball: slices of equal thickness have equal skin.)",
      "Switch the field on, and heat gives each place a share e^(y s), where y is p E divided by k T. It is like air above the ground, only upside down: thickest at the top, and thinner by the factor e each time you go down by 1/y.",
      "If y is large, all the molecules crowd below the ceiling at s = 1, in a layer with an average depth of 1/y. So the average of s is 1 − 1/y. With y = 10 that is 0.9.",
      "If y is small, the share hardly changes from bottom to top, and the tilt gives an average of y / 3. In between you need the whole formula: (e^y + e^(−y)) / (e^y − e^(−y)) − 1/y.",
    ],
    see: {
      demo: { plot: "align" },
      guess: "At temperature 1 and field 5, how close to 1 is the alignment? Now set the temperature to 2 and leave the field. Will the alignment fall to half?",
      saw: "It is 0.80 at first, just 1 − 1/5. At temperature 2 it is about 0.61. That is much more than half, because the curve is already bent here. Only on the straight piece at the start does twice the heat leave half the order.",
    },
    plan: [
      "Work out y = p E / (k T), the field against the heat.",
      "If y is about 5 or more, the order is 1 − 1/y.",
      "If y is about 0.3 or less, it is y / 3.",
      "Between them put y into the whole formula, with e^y and e^(−y).",
      "Check: it must lie between 0 and 1, and grow with y.",
    ],
    say: {
      ask: "Why can the rule \"twice the field, twice the order\" not go on forever?",
      points: ["Perfect order means that all molecules point along the field", "More than that is not possible", "So the curve must bend and creep up to 1", "The straight rule holds only while the field is weak against the heat"],
      model: "Order has a limit. When every molecule points along the field, a stronger field cannot improve anything. So the curve that starts as a straight line must bend over and creep toward 1. The simple rule was worked out for a field that is weak against the heat, and only there may I double the one with the other.",
    },
    step: "Going deeper: test it at both ends",
    before: { lesson: "statistical-mechanics", what: "why a state with the energy U has the share e^(−U/kT)" },
    make: (r, level): Made | null => {
      const where = r.pick(["Strong dipoles in a very cold gas", "Long molecules with a large dipole", "Tiny grains, each with a strong dipole,", "Dipoles in a cold vapor"]);
      const whole = (y: number) => (Math.exp(y) + Math.exp(-y)) / (Math.exp(y) - Math.exp(-y)) - 1 / y;
      if (level === 1) {
        const kind = r.int(0, 2), y = r.pick([5, 6, 7, 8, 9, 10, 12, 15, 16, 20, 25, 40, 50]);
        if (kind === 0) {
          const v = 100 * (1 - 1 / y);
          return sum(r, {
            q: `${where} are in a very strong field. There p E is ${over(y)}. How well do they line up, in percent of perfect order?`,
            unit: "%", v, why: `For large y the average of cos θ is 1 − 1/y = 1 − 1/${y} = ${num(v / 100)}.`,
            miss: [
              [(100 * y) / 3, "short-rule-too-far", "The rule y / 3 holds only for a weak field. No order can be better than 100 percent.", `${y} / 3 = ${num(y / 3)}`],
              [100 / y, "stopped-early", "That is what is missing to perfect order.", `1 / ${y} = ${num(1 / y)}`],
              [100, "all-in-line", "Very nearly, but the bumps still tip each molecule a little to the side.", "All in line"],
              [100 * (1 - 3 / y), "short-rule-too-far", "The 3 belongs to the weak field. In a strong one 1/y is missing, not 3/y.", `1 − 3/${y} = ${num(1 - 3 / y)}`],
            ],
            hint: "e^(−y) is as good as zero here. What is left of (e^y + e^(−y)) / (e^y − e^(−y)) − 1/y?",
            sol: [`Here y = p E / (k T) = ${y}, so e^(−y) is as good as zero.`, "The first piece of the formula is then e^y / e^y = 1.", `What is left is 1 − 1/y = 1 − ${num(1 / y)} = ${num(v / 100)}, or ${num(v)} percent.`],
            sense: "Close to perfect, but never quite there.",
            proof: () => 100 * order(y),
          });
        }
        if (kind === 1) {
          const v = y, o = 100 * (1 - 1 / y);
          return sum(r, {
            q: `${where} should line up to ${num(o)} percent of perfect order. How many times as large as k T must p E be?`,
            unit: "times", v, why: `1 − 1/y = ${num(o / 100)}, so 1/y = ${num(1 / y)} and y = ${y}.`,
            miss: [
              [(3 * o) / 100, "short-rule-too-far", "You used y / 3. That rule is for a field that is weak against the heat, and here the order is almost perfect.", `3 × ${num(o / 100)} = ${num((3 * o) / 100)}`],
              [3 * y, "short-rule-too-far", "The 3 belongs to the rule for a weak field. In a strong one 1/y is missing.", `3 / ${br(1 / y)} = ${num(3 * y)}`],
              [1 / (o / 100), "upside-down", "You turned the order itself upside down. What is missing to perfect order is 1/y.", `1 / ${br(o / 100)} = ${num(100 / o)}`],
            ],
            hint: "How much is missing to perfect order? In a strong field that is 1/y.",
            sol: [`In a strong field the order is 1 − 1/y.`, `Here ${num(100 - o)} percent are missing, so 1/y = ${num(1 / y)}.`, `y = 1 / ${br(1 / y)} = ${y}.`],
            sense: "The last few percent are the hardest: to halve what is missing you must double the field.",
            proof: () => solve((x) => order(x) - o / 100, 1, 200),
          });
        }
        const small = r.pick([0.03, 0.06, 0.09, 0.12, 0.15, 0.18, 0.21, 0.24, 0.27, 0.3]), v = (100 * small) / 3;
        return sum(r, {
          q: `${where} are in a field in which p E is only ${small} times k T. How well do they line up, in percent of perfect order?`,
          unit: "%", v, why: `For small y the average of cos θ is y / 3 = ${small} / 3 = ${num(v / 100)}.`,
          miss: [
            [100 * small, "stopped-early", "That is p E / (k T) itself. Averaged over all directions in space, only a third of it is left.", `${num(100 * small)}%`],
            [300 * small, "upside-down", "The 3 belongs below the line.", `3 × ${small} = ${num(3 * small)}`],
            [100, "all-in-line", "The bumps are far stronger than the field here. Only a faint surplus points along it.", "All in line"],
          ],
          hint: "The field is weak against the heat. Which short rule holds then?",
          sol: [`y = ${small} is small, so the straight start of the curve is good enough.`, `The average of cos θ is y / 3 = ${num(v / 100)}, or ${num(v)} percent.`],
          sense: "Ordinary fields never get even this far with single molecules.",
          proof: () => 100 * order(small),
        });
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const y = r.pick([0.8, 1, 1.2, 1.5, 1.8, 2, 2.2, 2.5, 2.8, 3, 3.5, 4]), up = Math.exp(y), dn = Math.exp(-y), first = (up + dn) / (up - dn), v = 100 * whole(y), r3 = (x: number) => round(x, 4);
          return sum(r, {
            q: `${where} are in a field in which p E is ${over(y)}. How well do they line up, in percent of perfect order? (e^${y} = ${num(up, 4)} and e^(−${y}) = ${num(dn, 3)}.)`,
            unit: "%", v, why: `(${num(up, 4)} + ${num(dn)}) / (${num(up, 4)} − ${num(dn)}) = ${num(first, 4)}. Take away 1/y = ${num(1 / y)}, and ${num(v / 100)} is left.`,
            miss: [
              [(100 * y) / 3, "short-rule-too-far", `The rule y / 3 is only the straight start of the curve. At y = ${y} the curve is already bent.`, `${y} / 3 = ${num(y / 3)}`],
              [100 * (1 - 1 / y), "short-rule-too-far", "1 − 1/y is for a very strong field, where e^(−y) is as good as zero. Here it still counts.", `1 − 1/${y} = ${num(1 - 1 / y)}`],
              [100 / first, "upside-down", "The fraction is turned over, and the 1/y is missing.", `${num(1 / first)}`],
            ].filter(([x]) => (x as number) > 2) as Sum["miss"],
            hint: "Put y into (e^y + e^(−y)) / (e^y − e^(−y)) − 1/y.",
            sol: [`y is neither small nor very large, so use the whole formula.`, `Sum: ${num(up, 4)} + ${num(dn)} = ${num(r3(up + dn), 4)}. Difference: ${num(up, 4)} − ${num(dn)} = ${num(r3(up - dn), 4)}.`, `Divide: ${num(first, 4)}. Take away 1/y = ${num(1 / y)}.`, `${num(v / 100)} is left, or ${num(v)} percent.`],
            sense: `The short rule would say ${num((100 * y) / 3)} percent${y > 3 ? ", which is more than perfect" : ", which is too much"}.`,
            proof: () => 100 * order(y),
          });
        }
        if (kind === 1) {
          const th = r.pick([20, 25, 30, 40, 45, 50, 60, 70, 75, 80, 100, 110, 120, 135]), c = Math.cos((th * Math.PI) / 180), v = 50 * (1 - c);
          return sum(r, {
            q: `Without a field molecules point in all directions equally often. How many percent of them point less than ${th}° away from a certain direction, say straight up?`,
            unit: "%", v, why: `These have cos θ between ${num(c, 4)} and 1. All values of cos θ from −1 to 1 are equally common, so it is (1 ${c < 0 ? "+" : "−"} ${num(Math.abs(c), 4)}) / 2 = ${num(v / 100)}.`,
            miss: [
              [(100 * th) / 180, "grows-evenly", "You shared out the angles evenly. But around the pole of a ball there is little skin, and around its waist a lot. It is cos θ that is spread evenly.", `${th} / 180 = ${num(th / 180)}`],
              [100 * (1 - c), "stopped-early", "The values of cos θ run from −1 to 1, and that is a way of 2, not of 1.", `1 ${c < 0 ? "+" : "−"} ${num(Math.abs(c), 4)} = ${num(1 - c, 4)}`],
              [50 * (1 + c), "stopped-early", `That is the share of all the others, more than ${th}° away.`, `(1 ${c < 0 ? "−" : "+"} ${num(Math.abs(c), 4)}) / 2 = ${num((1 + c) / 2)}`],
            ].filter(([x]) => (x as number) < 100) as Sum["miss"],
            hint: "All values of cos θ from −1 to 1 are equally common. Which part of that way belongs to these directions?",
            sol: ["Let all the arrows start in the middle of a ball. Slices of equal thickness have equal skin, so all values of cos θ are equally common.", `Directions within ${th}° have cos θ from cos ${th}° = ${num(c, 4)} up to 1.`, `That is a way of ${num(1 - c, 4)} out of 2: ${num(v / 100)}, or ${num(v)} percent.`],
            sense: th === 60 ? "A cone that opens by 60° to each side looks large, and yet it holds only a quarter." : "At 90° it must be half, and at 180° all.",
            proof: () => (100 * area((t) => Math.sin(t), 0, (th * Math.PI) / 180)) / area((t) => Math.sin(t), 0, Math.PI),
          });
        }
        const y = r.pick([1, 1.5, 2, 2.5, 3, 4, 5]), T1 = r.pick([10, 20, 30, 50, 100, 200, 300]), f = r.pick([2, 3, 4, 5]), y2 = y / f, v = y2;
        return sum(r, {
          q: `At ${T1} K p E is ${over(y)} for some molecules. They are warmed to ${T1 * f} K in the same field. What is y = p E / (k T) now?`,
          unit: "", v, why: `p E stays the same, and k T is ${f} times as large. So y is ${num(y)} / ${f} = ${num(y2)}.`,
          miss: [
            [y * f, "heat-loosens", "Heat works against the field. So the field counts for less when it gets warmer.", `${num(y)} × ${f} = ${num(y * f)}`],
            [y, "steady-part", "The field and the dipoles are the same. But y compares them with the heat, and the heat has changed.", `Still ${num(y)}`],
            [y / (f * f), "grows-evenly", "The temperature counts only once in y.", `${num(y)} / ${f * f} = ${num(y / (f * f))}`],
          ],
          hint: "Which of p, E, k and T has changed, and does it stand above or below the line?",
          sol: ["p E does not depend on the temperature.", `k T is ${f} times as large at ${T1 * f} K.`, `So y = ${num(y)} / ${f} = ${num(y2)}.`],
          sense: `The order goes from ${num(100 * whole(y), 2)} to ${num(100 * whole(y2), 2)} percent. ${y2 < 0.5 ? "From here on it nearly follows the short rule y / 3." : "It is still on the bent part of the curve."}`,
          proof: () => { const pE = y * KB * T1; let n = 0; for (let i = 0; i < 1000; i++) n += pE / 1000 / (KB * T1 * f); return n; },
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const y = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2, 2.5, 3]), c = r.pick([0, 0.5, -0.5, 0.8]), up = Math.exp(y), dn = Math.exp(-y), at = Math.exp(y * c), v = (100 * (up - at)) / (up - dn), flat = 50 * (1 - c), th = { 0: "90°", 0.5: "60°", "-0.5": "120°", 0.8: "37°" }[String(c)];
        return sum(r, {
          q: `Dipoles are in a field in which p E is ${over(y)}. How many percent of them point less than ${th} away from the field? There cos θ is above ${num(c)}. (e^${y} = ${num(up, 4)}, e^(−${y}) = ${num(dn, 4)}${c === 0 ? "" : `, e^(${num(y * c)}) = ${num(at, 4)}`}.)`,
          unit: "%", v, why: `Add up the shares e^(y s) from s = ${num(c)} to 1, and divide by the sum from −1 to 1: (${num(up, 4)} − ${num(at, 4)}) / (${num(up, 4)} − ${num(dn, 4)}) = ${num(v / 100)}.`,
          miss: [
            [flat, "steady-part", "That is right without a field. With it, the directions along the field are more common.", `(1 ${c < 0 ? "+" : "−"} ${num(Math.abs(c))}) / 2 = ${num(flat / 100)}`],
            [100 - v, "stopped-early", "That is the share of those that point farther away.", `(${num(at, 4)} − ${num(dn, 4)}) / (${num(up, 4)} − ${num(dn, 4)}) = ${num(1 - v / 100)}`],
            [100 * whole(y), "stopped-early", "That is the average of cos θ, the order. The question is how many point into this cone.", num(whole(y))],
            [Math.min(99, (100 * at) / up), "stopped-early", "You compared the shares of two single directions. All the directions between them have to be added up.", `${num(at, 4)} / ${br(up, 4)} = ${num(at / up)}`],
          ],
          hint: "The shares go as e^(y s), and the sum over a range of s is the climb of e^(y s) / y.",
          sol: [`Every s = cos θ has the share e^(y s), and without a field all s are equally common.`, `The curve whose slope is e^(y s) is e^(y s) / y. So the sum from ${num(c)} to 1 is (e^${y} − ${c === 0 ? "1" : `e^(${num(y * c)})`}) / y.`, `The sum from −1 to 1 is (e^${y} − e^(−${y})) / y. When you divide, the y cancels.`, `(${num(up, 4)} − ${num(at, 4)}) / (${num(up, 4)} − ${num(dn, 4)}) = ${num(v / 100)}, or ${num(v)} percent.`],
          sense: `Without a field it would be ${num(flat)} percent. The field has drawn some more into the cone.`,
          proof: () => (100 * area((s) => Math.exp(y * s), c, 1)) / area((s) => Math.exp(y * s), -1, 1),
        });
      }
      if (kind === 1) {
        const p = r.pick([2, 3, 3.6, 4.9, 5.4, 6.2, 8, 10]), T = r.pick([4, 10, 20, 50, 77, 100, 300]), y = r.pick([5, 8, 10, 20]), v = (y * KB * T) / (p * 1e-30) / 1e6;
        return sum(r, {
          q: `Molecules with a dipole of ${p} × 10⁻³⁰ C m are held at ${T} K. How strong a field lines them up to ${num(100 * (1 - 1 / y))} percent of perfect order, in millions of volts per meter? Here k = 1.38 × 10⁻²³ J/K. Suppose that they can turn freely.`,
          unit: "", v, why: `The order 1 − 1/y needs y = ${y}. So E = ${y} k T / p = ${num(v * 1e6)} volts per meter.`,
          miss: [
            [(3 * (1 - 1 / y) * KB * T) / (p * 1e-30) / 1e6, "short-rule-too-far", "You used y / 3 for the order. So close to perfect order the curve is long bent, and it takes a much stronger field.", `y = 3 × ${num(1 - 1 / y)} = ${num(3 * (1 - 1 / y))}`],
            [v / y, "stopped-early", "That is the field at which p E is just as large as k T. It gives only 31 percent.", `k T / p = ${num((v / y) * 1e6)}`],
            [v * 10, "powers-of-ten", "One power of ten went astray. −23 + 30 is 7.", num(v * 10)],
          ],
          hint: "First find y from the order, with 1 − 1/y. Then p E = y k T.",
          sol: [`What is missing to perfect order is 1/y = ${num(1 / y)}, so y = ${y}.`, `y is p E / (k T), so p E = ${y} × 1.38 × 10⁻²³ × ${T} = ${num(y * KB * T)} J.`, `E = ${num(y * KB * T)} / (${p} × 10⁻³⁰) = ${num(v * 1e6)} volts per meter, or ${num(v)} million.`],
          sense: v > 30 ? "No insulator stands such a field. Single molecules cannot be lined up this way unless it is very cold." : v > 3 ? "Air would break down at 3 million. In a vacuum such fields can be made." : "At such low temperatures it can really be done.",
          proof: () => solve((E) => order((p * 1e-30 * E * 1e6) / (KB * T)) - (1 - 1 / y), v / 50, v * 3),
        });
      }
      const ratio = r.chance(0.5), y = r.pick(ratio ? [1, 1.5, 2, 2.5, 3, 4] : [0.5, 1, 1.5, 2, 2.5, 3, 4]), v = Math.exp(2 * y);
      if (ratio) return sum(r, {
        q: `In a strong field p E is ${over(y)}. How many times as many molecules point almost exactly along the field as point almost exactly against it, within equally small cones?`,
        unit: "times", v, why: `Along the field the energy is −p E, against it +p E. The difference is ${num(2 * y)} k T, so the ratio is e^${num(2 * y)} = ${num(v)}.`,
        miss: [
          [Math.exp(y), "stopped-early", "You counted the way from across the field to along it. From against to along it is twice as far.", `e^${y} = ${num(Math.exp(y))}`],
          [2 * y, "short-rule-too-far", "You took the exponent for the answer. e^x is close to 1 + x only for tiny x.", `2 × ${y} = ${num(2 * y)}`],
          [1 + 2 * y, "short-rule-too-far", "You used 1 + x for e^x. That holds only for a tiny x, so for a field that is weak against the heat.", `1 + ${num(2 * y)} = ${num(1 + 2 * y)}`],
        ],
        hint: "What is the energy along the field, and what against it? The share goes as e^(−U/kT).",
        sol: ["Along the field U = −p E, against it U = +p E.", `The shares are e^${y} and e^(−${y}).`, `Their ratio is e^(2 × ${y}) = ${num(v)}.`],
        sense: `For water in 100,000 volts per meter it would be 7,001 to 6,999. Here y is not tiny any more.`,
        proof: () => area((s) => Math.exp(y * s), 0.9999, 1, 10) / area((s) => Math.exp(y * s), -1, -0.9999, 10),
      });
      const E = y * whole(y);
      return sum(r, {
        q: `In a strong field p E is ${over(y)}. What is the average energy that a dipole has given up by turning, in units of k T? (${num((Math.exp(y) + Math.exp(-y)) / (Math.exp(y) - Math.exp(-y)), 4)} is the value of (e^y + e^(−y)) / (e^y − e^(−y)).)`,
        unit: "k T", v: E, why: `The energy is −p E cos θ. The average of cos θ is ${num(whole(y))}, so it is ${y} × ${num(whole(y))} = ${num(E)} k T.`,
        miss: [
          [y, "all-in-line", "That is what a dipole gives up if it stands exactly in line. On average they do not.", `${y} k T`],
          [(y * y) / 3, "short-rule-too-far", "You used y / 3 for the average of cos θ. Here the curve is already bent.", `${y} × ${num(y / 3)} = ${num((y * y) / 3)}`],
          [whole(y), "stopped-early", "That is the average of cos θ. The energy is p E times that.", num(whole(y))],
        ],
        hint: "First the average of cos θ from the whole formula. Then U = −p E cos θ.",
        sol: [`The average of cos θ is ${num(whole(y) + 1 / y, 4)} − 1/${y} = ${num(whole(y))}.`, "The energy given up is p E cos θ, and p E does not depend on the angle.", `On average it is ${y} k T × ${num(whole(y))} = ${num(E)} k T.`],
        sense: `It is less than the ${y} k T of perfect order, as it must be.`,
        proof: () => area((s) => y * s * Math.exp(y * s), -1, 1) / area((s) => Math.exp(y * s), -1, 1),
      });
    },
  },
  {
    id: "who-can-follow", name: "Which part of a material answers", concept: true,
    spot: "κ is measured for different molecules, at different temperatures or with a field that flips faster and faster, and you are asked what that tells about the molecules.",
    teach: [
      "Music plays, and people move to it. A heavy couple that has to turn around in a crowd can follow a slow waltz. Play faster, and they give up and stand still. Someone who only taps a finger follows even very fast music. Three kinds of dancers live in a material: molecules that turn, whole atoms that shift against each other, and electrons.",
      "Play the field slowly, and all three join in. Water has κ = 80. For a field that flips a thousand million million times a second, as in light, only the electrons are left, and it has 1.8. The electrons do much the same all the time.",
      "Then there is the heat. It disturbs only the turning. So if you warm a gas in a closed box and κ − 1 falls, there are molecules that turn. If it does not change, they are only stretched.",
      "And who can turn? Only a molecule with two ends. Draw an arrow for each bond, from minus to plus, and put the arrows together. In a straight or evenly built molecule they cancel. In a bent or lopsided one something is left.",
    ],
    see: {
      demo: { plot: "polargas" },
      guess: "The gas has dipoles, and its line slopes. Pull the dipole down to 0. What happens to the slope, and does the line fall to zero?",
      saw: "The line becomes flat, but it does not fall to zero. It stays at 0.5 thousandths, the stretching. So the slope tells about turning and the height on the left tells about stretching. They are two separate pieces of news.",
    },
    plan: [
      "Shape first: draw the arrows of the bonds. Do they cancel?",
      "Does κ − 1 change with the heat? Then something turns.",
      "How fast does the field flip? Cross out all that cannot keep up: first turning molecules, then shifting atoms, at last electrons.",
      "Is the molecule free to turn, or held in a crystal?",
      "What is left gives κ.",
    ],
    say: {
      ask: "A plate made of glass stays cool in a microwave oven, while the soup on it gets hot. Why?",
      points: ["Water molecules are dipoles and turn with the field", "They cannot quite keep up and are dragged along among their neighbors, which makes heat", "In glass there are hardly any molecules that can turn", "The electrons in the glass follow without lagging and give everything back"],
      model: "In the soup the water molecules try to turn with the field, about five thousand million times a second. They are always a little late and rub against their neighbors, and that makes heat. In glass everything is held in place. Only electrons and atoms shift a little, and they follow so easily that they give back what they take. So the glass gets warm only from the soup.",
    },
    step: "Too slow for light",
    before: { lesson: "refractive-index", what: "how electrons that swing in the light make it seem slower, and what n is" },
    make: fromCases({
      1: [
        (r) => {
          const [name, shape, polar, why] = r.pick([
            ["Carbon dioxide", "a straight row, O C O", false, "The two halves pull in opposite directions and cancel."],
            ["Water", "bent like a wide V, with the oxygen at the tip", true, "Both halves have a part that points toward the open side, and these add up."],
            ["Carbon disulfide", "a straight row, S C S", false, "The two halves pull in opposite directions and cancel."],
            ["Hydrogen chloride", "one hydrogen and one chlorine, and the chlorine holds the electrons more tightly", true, "There is only one arrow, so nothing can cancel it."],
            ["Nitrogen", "two equal atoms", false, "The two ends are alike, so neither can be plus or minus."],
            ["Ammonia", "a low pyramid, with the nitrogen at the top and three hydrogens below", true, "The three arrows all have a part that points from the top to the base, and these add up."],
            ["Methane", "a carbon in the middle and four hydrogens, evenly spread around it in space", false, "Four equal arrows, evenly spread in all directions, cancel."],
          ] as const);
          return {
            question: `${name}: ${shape}. Does this molecule have two charged ends of its own, without any field?`,
            right: [polar ? "Yes, it is polar" : "No, it is nonpolar", why],
            wrong: [
              polar ? ["No, because the molecule as a whole is neutral", "Neutral means that plus and minus are equal in amount. Their middles can still be in different places.", "arrows-as-numbers"] : [name === "Nitrogen" ? "Yes, because every atom has plus and minus in it" : "Yes, because each of its bonds has a plus and a minus end", name === "Nitrogen" ? "It has both, but their middles lie at the same place." : "Each bond does. But arrows that point in opposite directions cancel.", "arrows-as-numbers"],
              ["Only when it is warm enough", "Heat turns the molecule about. It does not give it a dipole, or take one away.", "heat-loosens"],
            ],
            solution: ["Draw an arrow for each bond, from its minus end to its plus end.", `Look at the shape: ${shape}.`, why],
            sense: polar ? "In a field such a molecule is turned, and its κ falls when the gas is warmed." : "In a field such a molecule can only be stretched, and its κ does not depend on the heat.",
            because: polar ? "Measured in a closed box, κ − 1 of this gas falls when it is warmed. That shows that something turns." : "Measured in a closed box, κ of this gas is the same at every temperature. So nothing turns.",
          };
        },
        (r) => {
          const change = r.chance(0.5), who = r.pick(PEOPLE), T2 = r.pick([400, 500, 600]), hot = num(0.4 + (6 * 300) / T2);
          return {
            question: `${who} warms a gas in a closed box. At 300 K κ − 1 is ${change ? "6.4" : "0.9"} thousandths, and at ${T2} K it is ${change ? hot : "still 0.9"}. What does that say about the molecules?`,
            right: change ? ["They are polar, and heat disturbs their order", "Only turning depends on the heat. So something in this gas turns."] : ["They are nonpolar and are only stretched", "Heat does not change how stiffly electrons are held, so the stretching stays."],
            wrong: change ? [
              ["They are nonpolar, and heat makes them stiffer", "The springs of the electrons do not notice the heat. If they were alone, nothing would change.", "familiar-cause"],
              ["There are fewer of them in the box now", "The box is closed. Every molecule is still there.", "familiar-cause"],
            ] : [
              ["They do not answer the field at all", "Then κ − 1 would be zero. It is small and steady, and that is something else.", "steady-part"],
              ["They are strong dipoles that heat cannot disturb", "Heat disturbs every dipole of a molecule's size. A strong one would show it most clearly.", "all-in-line"],
            ],
            solution: ["κ − 1 has two parts. Stretching does not depend on the heat, and turning goes with one over the kelvins.", change ? "Here κ − 1 changes, though no molecule can leave. So there is a part that turns." : "Here nothing changes. So there is no part that turns.", change ? "Molecules that turn have two ends of their own: they are polar." : "The molecules have no two ends of their own, and the 0.9 comes from their stretched electrons."],
            sense: "In this way people found the shapes of molecules long before they could be seen.",
            because: change ? "Plot κ − 1 against 1/T, and the points lie on a line that slopes. A slope means a dipole." : "Plot κ − 1 against 1/T, and the points lie on a flat line. No slope means no dipole.",
          };
        },
        (r) => {
          const [fast, how] = r.pick([["visible light", "a thousand million million times"], ["green light from a laser", "a thousand million million times"], ["the light of a lamp", "several hundred million million times"]] as const);
          return {
            question: `Water has κ = 80 in a steady field. In ${fast} the field flips ${how} each second, and water acts as if κ were 1.8. Why?`,
            right: ["The molecules have no time to turn over in light", "Only their electrons can follow. An electron is light and free enough, and a whole molecule among its neighbors is much too slow."],
            wrong: [
              ["Light takes away the dipole of the molecules", "The bent shape stays, and with it the dipole. It is only too slow to follow.", "time-forgotten"],
              ["The light heats the water, and that spoils the order", "Even boiling water has a κ of about 55 in a steady field. Heat cannot do this.", "familiar-cause"],
            ],
            solution: ["In a steady field two things answer: whole molecules turn, and electrons shift.", "To follow light, a molecule would have to turn over in far less than a millionth of a millionth of a second. It hardly begins to move.", "Electrons can do it. What is left is their part, and it gives 1.8, the square of the refractive index 1.33."],
            sense: "For gases without dipoles, κ and the square of the refractive index are the same, for only electrons take part in both cases.",
            because: "Go down with the frequency, from light to radio waves, and the 80 comes back. So nothing about the molecules has changed.",
          };
        },
      ],
      2: [
        (r) => {
          const [name, k, n2, polar] = r.pick([["Benzene", 2.28, 2.25, false], ["Acetone", 21, 1.85, true], ["Liquid paraffin", 2.2, 2.2, false], ["Alcohol", 25, 1.85, true], ["Carbon tetrachloride", 2.24, 2.13, false], ["Glycerin", 42, 2.17, true]] as const);
          return {
            question: `For the liquid ${name.toLowerCase()} κ is ${k} in a slow field, and the square of its refractive index for light is ${n2}. What does the comparison tell you?`,
            right: polar ? ["Its molecules turn in the slow field, but not in light", `They are polar. The electrons account for ${n2}. All the rest needs time, so it comes from turning.`] : ["Its molecules have no dipoles of their own", "They are nonpolar, and electrons do nearly all of the answering in both cases. If something slow took part, the slow field would give much more than light does."],
            wrong: polar ? [
              ["One of the two must be a mistake, because κ is always n²", "That holds only if the same parts answer in both cases. Light is too fast for whole molecules.", "time-forgotten"],
              ["Its electrons are held very loosely", "Then light would show it as well. Loose electrons would make n large, too.", "familiar-cause"],
            ] : [
              ["Its molecules are strong dipoles, all in line even in light", "No molecule turns over fast enough for light. And dipoles that turn would show in the slow field.", "all-in-line"],
              ["Its molecules do not answer the field at all", "Then both numbers would be 1. They are alike, but they are not nothing.", "steady-part"],
            ],
            solution: [`Light is too fast for everything but electrons. So ${n2} is what the electrons give.`, `In a slow field all parts can answer, and the result is ${k}.`, polar ? `The large difference comes from something slow: molecules that turn. So they have two ends of their own.` : "The two are nearly equal, so hardly anything slow takes part. The molecules have no dipoles of their own."],
            sense: polar ? "Water is the extreme case, with 80 and 1.8." : "Pure oils behave much like this. That is why oil warms so slowly in a microwave oven.",
            because: polar ? "Freeze the liquid, and in the same slow field κ falls to a few units. The electrons are all still there, but nothing can turn quickly any more." : "Warm it, and κ changes only a little, as the liquid expands. Dipoles that turn would show the heat much more.",
          };
        },
        (r) => {
          const [ice, water] = r.pick([["frozen berries", "a cup of cold water"], ["an ice cube", "a spoonful of water"], ["frozen soup", "soup from the refrigerator"], ["frozen bread dough", "fresh dough"]] as const);
          return {
            question: `In a microwave oven ${water} gets hot quickly, but ${ice} at first hardly at all. Once a wet spot has formed, it races ahead. Why?`,
            right: ["The water molecules in ice cannot turn quickly", "Held in a crystal, a molecule turns over far too slowly for this field. In liquid water it follows, a little late, and that makes heat."],
            wrong: [
              ["Ice has far fewer molecules in it than water", "It has only about 8 percent fewer. That cannot make such a difference.", "familiar-cause"],
              ["The water molecules in ice have no dipole", "Their shape is the same, and so is their dipole. What they lack is the freedom to turn quickly.", "time-forgotten"],
              ["Ice reflects the waves like a mirror", "It lets most of them pass. That is why they do nothing to it.", "familiar-cause"],
            ],
            solution: ["The oven warms by turning molecules, about five thousand million times a second.", "In water they follow, but a little late, and so they are dragged through their neighbors. That is heat.", "In ice each molecule is held by its neighbors and hardly turns in so short a time.", "Where some ice has melted, the water takes in much more, and melts the rest around it."],
            sense: "So ovens defrost with pauses, to give the warmth time to spread.",
            because: "In a field that changes only a few times a second, ice answers about as strongly as water. So its molecules can turn, only not quickly.",
          };
        },
        (r) => {
          const [one, two] = r.pick([["Chlorine", "a flat ring of carbon"], ["Fluorine", "a flat ring of carbon"], ["Bromine", "a flat ring of carbon"]] as const);
          return {
            question: `Two kinds of molecules are both built from ${two}, with two ${one.toLowerCase()} atoms on the rim. In the first kind the two sit exactly opposite each other, in the second right beside each other. As gases, how does κ − 1 change when they are warmed in closed boxes?`,
            right: ["It stays for the first kind and falls for the second", "Opposite each other, the two arrows cancel. Side by side, they add up to a dipole, and heat disturbs its order."],
            wrong: [
              ["It falls for both, because both have two such atoms", "Both have the same two arrows. But arrows can cancel, and in the first kind they do.", "arrows-as-numbers"],
              ["It stays for both, because both are made of the same atoms", "What counts is where the atoms sit. The same arrows can cancel or add.", "arrows-as-numbers"],
              ["It rises for both, because heat lets them turn more easily", "Heat does make them turn about, but in all directions. That is less order, not more.", "heat-loosens"],
            ],
            solution: [`Each ${one.toLowerCase()} atom holds electrons tightly and gives the molecule an arrow along its bond.`, "Opposite each other the two arrows point in opposite directions and cancel. This molecule is only stretched, and heat does not matter.", "Side by side the two arrows have a large part in common. This molecule has a dipole, and its order goes with 1/T."],
            sense: "Chemists really did tell such twins apart in this way.",
            because: "The first kind looks the same if you turn it by half a circle. A molecule with a plus end would not look the same after that.",
          };
        },
        (r) => {
          const [solid, k, n2] = r.pick([["Kitchen salt", 5.9, 2.4], ["Potassium chloride", 4.8, 2.2], ["Lithium fluoride", 9, 1.9]] as const);
          return {
            question: `${solid} is a crystal of plus and minus atoms. It has κ = ${k} for radio waves, but light gives only ${n2}. There are no molecules in it that could turn. Where does the difference come from?`,
            right: ["Plus and minus atoms shift too, but too slowly for light", "Whole atoms are thousands of times heavier than electrons. They keep up with radio waves, not with light."],
            wrong: [
              ["Radio waves pull the electrons farther, because they are longer", "In both cases the electrons shift equally far for the same field. What counts is who can follow.", "familiar-cause"],
              ["The crystal has a hidden dipole that light removes", "It has none, for every plus atom has minus atoms evenly around it. And light does not change that.", "time-forgotten"],
            ],
            solution: [`For light only electrons are quick enough, and they give ${n2}.`, "In a slower field the plus atoms are pulled one way and the minus atoms the other.", `Nothing has to turn over, so they are quicker than molecules, but much slower than electrons. They make up the rest, from ${n2} to ${k}.`],
            sense: "In between, in the infrared, such a crystal takes in light strongly, just where its atoms swing by themselves.",
            because: "In a diamond all atoms are alike, so none can shift against the others. There κ in a slow field and for light are nearly the same.",
          };
        },
      ],
      3: [
        (r) => {
          const [name, a, b, c] = r.pick([["A clear liquid", 30, 4, 2], ["A liquid from a bottle without a label", 18, 3, 2], ["An unknown liquid", 45, 5, 2.2]] as const);
          return {
            question: `${name} has κ = ${a} for a field that flips a thousand times a second, κ = ${b} in the infrared, and κ = ${c} for visible light. How much of κ comes from molecules that turn?`,
            right: [`${num(a - b)}`, `Between the first and the second value the turning has dropped out: ${a} − ${b} = ${num(a - b)}.`],
            wrong: [
              [`${num(a - c)}`, `That counts everything but the electrons. Between ${b} and ${c} it is the shifting of whole atoms that drops out.`, "stopped-early", [`${a} − ${c} = ${num(a - c)}`]],
              [`${a}`, "That is all of it together, with electrons, shifting atoms and the 1 of empty space.", "one-rule-for-both"],
              [`${num(b - c)}`, "That is the part of the shifting atoms. They keep up longer than molecules that have to turn.", "time-forgotten", [`${b} − ${c} = ${num(b - c)}`]],
            ],
            solution: ["Turn up the frequency and watch who drops out. First the molecules that turn, then the atoms that shift, and electrons last.", `At a thousand times a second all take part: ${a}.`, `In the infrared the turning is gone, and the atoms still shift: ${b}. For light only electrons are left: ${c}.`, `So the turning made ${a} − ${b} = ${num(a - b)}.`],
            sense: `The atoms make ${num(b - c)}, the electrons ${num(c - 1)}, and empty space 1. Together that is ${a} again.`,
            because: "Freeze the liquid, so that no molecule can turn over quickly, and even a slow field gives not much more than the infrared value.",
          };
        },
        (r) => {
          const [what, field] = r.pick([["thin steam", "a strong laser beam"], ["ammonia gas", "a beam of ultraviolet light"], ["steam at 400 K", "green light"]] as const);
          return {
            question: `The molecules of ${what} are polar. In a steady field, turning makes most of κ − 1, and heating lowers it. Now κ − 1 is taken from the refractive index for ${field}. How does that value change when the gas is heated in a closed box?`,
            right: ["It does not change", "Light is too fast for turning. Only the electrons answer, and heat does not touch them."],
            wrong: [
              ["It falls with one over the kelvins, as before", "That rule belongs to the turning, and in light nothing turns over.", "time-forgotten"],
              ["It rises, because hot molecules follow more easily", "Even hot molecules take about a millionth of a millionth of a second to turn. Light flips hundreds of times in that time.", "heat-loosens"],
              ["It falls to zero, because polar molecules cannot follow", "They cannot. But their electrons can, and they go on answering.", "steady-part"],
            ],
            solution: ["κ − 1 is stretching plus turning. The turning depends on the heat, the stretching does not.", "Light flips so fast that no molecule can turn over. That part is missing from the start.", "The electrons are left. In a closed box their number is the same, and so is the stiffness of their springs."],
            sense: "So one can measure the two parts apart: light gives the stretching, a steady field gives both together.",
            because: "The refractive index of steam, corrected for its density, is found to be the same at all temperatures.",
          };
        },
        (r) => {
          const [mol, bonds] = r.pick([["sulfur dioxide, two oxygens and one sulfur", "O S O"], ["hydrogen selenide, two hydrogens and one selenium", "H Se H"], ["hydrogen sulfide, two hydrogens and one sulfur", "H S H"]] as const);
          return {
            question: `Is the molecule of ${mol}, straight like ${bonds} in a row or bent? You may only measure κ of the gas in a closed box. Which result shows that it is bent?`,
            right: ["κ − 1 falls when the gas is warmed", "In a straight row the two halves would cancel. A dipole that heat can disturb must come from a bend."],
            wrong: [
              ["κ − 1 is larger than zero", "Every gas shows that, because all electrons can be stretched. It says nothing about the shape.", "one-rule-for-both"],
              ["κ − 1 stays the same when the gas is warmed", "That is what a straight one would do. It has no dipole, so there is nothing to disturb.", "upside-down"],
              ["κ − 1 rises when the gas is warmed", "No gas in a closed box does that. Heat never brings more order.", "heat-loosens"],
            ],
            solution: ["Straight: the two halves are equal arrows in opposite directions. No dipole, only stretching, no change with heat.", "Bent: the two arrows have a part in common. There is a dipole, and its order goes with one over the kelvins.", "So warm it. If κ − 1 falls, the molecule is bent."],
            sense: "It turns out to be bent, just like water. Carbon dioxide, tested in the same way, is straight.",
            because: "From how much κ − 1 falls one even gets the size of the dipole, and with the known charges the angle of the bend.",
          };
        },
        (r) => {
          const [c1, k1, c2, k2] = r.pick([[0, 88, 100, 56], [20, 80, 100, 56], [0, 88, 80, 61], [10, 84, 90, 58]] as const), T1 = c1 + 273, T2 = c2 + 273;
          return {
            question: `In a slow field the κ of liquid water falls from ${k1} at ${c1} °C to ${k2} at ${c2} °C. Its refractive index hardly changes on the way. What is the main reason?`,
            right: ["Stronger bumps leave less order among the turned molecules", "Turning makes nearly all of the κ of water, and the order goes down when k T goes up."],
            wrong: [
              ["Water expands, so fewer molecules are left in each cubic meter", "It does expand, but by only 3 or 4 percent. κ falls by about ten times as much.", "familiar-cause"],
              ["In warm water the electrons are held more stiffly", "Heat does not change how electrons are held. And the refractive index would show it at once.", "familiar-cause"],
              ["Warm molecules are too slow to follow the field", "The field is slow here, and warm molecules are even quicker than cold ones. What they lose is order, not speed.", "familiar-cause"],
            ],
            solution: ["The refractive index tells about the electrons. It hardly changes, so they are not the reason.", "What is left is the turning, and it makes nearly all of κ.", `The order goes with one over the kelvins. From ${T1} K to ${T2} K that alone brings ${k1} down to about ${num((k1 * T1) / T2, 2)}.`, "The rest comes from the grip of the neighbors on each other, which gets weaker in warm water, and from the expansion."],
            sense: "Hot water is still a strong answerer, far above any oil.",
            because: "A liquid without dipoles, such as benzene, loses only some hundredths of its κ over the same range of heat.",
          };
        },
      ],
    }),
  },
  {
    id: "field-in-a-hole", name: "The field that a molecule feels",
    spot: "A hole in a polarized material is described, a slot, a slit or a round one, and you want the field in it. Or you want the field that one molecule feels.",
    teach: [
      "To hear what others say about you when you are not there, you have to leave the room. It is the same for a molecule. The field E in the material also contains what the molecule itself makes. To find what it feels, take it out and look at the hole.",
      "The hole has walls, and where P runs into a wall, charge sticks out. In a flat slit across P two wide walls face each other like the plates of a capacitor. They add P/ε₀, along E. In a thin slot along P the charge sits only at the two far ends and adds nothing.",
      "A round hole lies between them, and there is a neat way to remember its share. Space has three directions, and the shares of a hole for P along each of them always add up to 1. A flat slit gives all of it to one direction: 1, 0, 0. A round hole is the same in every direction, so each gets a third. (That the sum is 1 follows from Gauss's law, and the lesson has worked out the third in another way.)",
      "So a molecule feels E + P/(3 ε₀). Since P/ε₀ is (κ − 1) E, that is E × (κ + 2)/3, always more than E.",
    ],
    plan: [
      "Draw P, and the walls that it runs into.",
      "Slot along P: E. Slit across P: E + P/ε₀. Round: E + P/(3 ε₀).",
      "If P is not given, use P/ε₀ = (κ − 1) E.",
      "Watch the sign of E. In a material that stays polarized by itself, E inside may point against P.",
      "Check: the round hole must lie between the slot and the slit.",
    ],
    say: {
      ask: "Why does the field in a hole depend on its shape, when the material around it is the same?",
      points: ["Where P ends at a wall, charge sticks out", "How much, and how close, depends on the shape", "A flat slit has two wide charged walls close together, a long slot only two tiny far ends", "These charges add their own field to E"],
      model: "Cutting a hole makes new walls, and wherever the polarization runs into a wall, charge sticks out. In a flat slit across the field two wide walls with opposite charge are close together, so they add a strong field. In a long thin slot along the field only the tiny ends carry charge, and they are far away. A round hole lies in between. So the walls decide, and the walls are the shape.",
    },
    step: "The field that a molecule feels",
    before: { lesson: "dielectrics", what: "the polarization P, the layer of charge on a face, and κ = 1 + χ" },
    make: (r, level): Made | null => {
      const [shape, share, tell] = r.pick([["a thin slot along the field", 0, "slot"], ["a flat slit across the field", 1, "slit"], ["a round hole", 1 / 3, "round hole"]] as const);
      /** The charge on the walls of a round hole, ring by ring, and its field in the middle, in units of P/ε₀. */
      const round3 = () => area((t) => (Math.cos(t) ** 2 * Math.sin(t)) / 2, 0, Math.PI);
      /** A flat slit of a width w that is small against its size, and a slot that is long against its width: two charged disks at the ends. */
      const disks = (wide: number, apart: number) => 1 - apart / Math.hypot(apart, wide);
      const wall = share === 0 ? () => disks(1, 2000) : share === 1 ? () => disks(5000, 1) : round3;
      const names = { slot: "Its long walls run along P and carry no charge, and its ends are tiny and far away.", slit: "Its two wide walls lie across P. They work like the plates of a capacitor and add the whole P/ε₀.", "round hole": "Its walls have every slant. Added up, they give a third of P/ε₀." };
      if (level === 1) {
        const E = r.pick([100, 200, 300, 400, 500, 600, 800, 1000]), X = E * r.pick([0.5, 1, 1.5, 2, 3, 4, 6]), v = E + share * X, who = r.pick(PEOPLE);
        return sum(r, {
          q: `In a polarized block the field is ${num(E)} V/m, and P/ε₀ is ${num(X)} V/m, in the same direction. In thought ${who} cuts out ${shape}. How strong is the field in it?`,
          unit: "V/m", v, why: `${names[tell]} So it is ${share === 0 ? "still" : `${num(E)} + ${num(share * X)} =`} ${num(v)} V/m.`,
          miss: [
            ...(share !== 0 ? [[E, "wrong-hole", "That is the field in a slot along P. Here P runs into the walls, and the charge on them adds something.", `${num(E)} V/m`]] as Sum["miss"] : []),
            ...(share !== 1 ? [[E + X, "wrong-hole", "That is the field in a flat slit across P, where two wide charged walls face each other.", `${num(E)} + ${num(X)} = ${num(E + X)} V/m`]] as Sum["miss"] : []),
            ...(share !== 1 / 3 ? [[E + X / 3, "wrong-hole", "A third is added in a round hole. This one has another shape.", `${num(E)} + ${num(X)} / 3 = ${num(E + X / 3)} V/m`]] as Sum["miss"] : []),
            [E - share * X, "upside-down", "The charge on the walls of a hole helps the field. Plus sits on the wall where P ends, and the field goes from there across the hole.", `${num(E)} − ${num(share * X)}`],
            [X, "stopped-early", "That is P/ε₀ alone. The field E is there as well.", `${num(X)} V/m`],
          ].filter(([x]) => (x as number) > 0) as Sum["miss"],
          hint: "On which walls of this hole does charge stick out, and how close are they?",
          sol: ["The field in the hole is E plus what the charge on its walls adds.", names[tell], share === 0 ? `So the field is still ${num(E)} V/m.` : `So the field is ${num(E)} + ${num(share * X)} = ${num(v)} V/m.`],
          sense: `The three shapes would give ${num(E)}, ${num(E + X / 3)} and ${num(E + X)} V/m: slot, round, slit.`,
          proof: () => E + X * wall(),
        });
      }
      if (level === 2) {
        const [stuff, k] = r.pick([["Teflon", 2.1], ["polyethylene", 2.3], ["polystyrene", 2.6], ["hard rubber", 3], ["quartz glass", 3.8], ["an oil", 2.2], ["mica", 6], ["window glass", 7]] as const), E = r.pick([100, 200, 300, 500, 600, 900, 1000, 1200, 1500, 2000]), kind = r.int(0, 2);
        if (kind < 2) {
          const v = E * (1 + share * (k - 1)), felt = tell === "round hole" && r.chance(0.5);
          return sum(r, {
            q: `In ${stuff}, with κ = ${k}, there is a field of ${num(E)} V/m. ${felt ? "How strong is the field that a single molecule in it feels, by the round hole?" : `How strong would the field be in ${shape}, cut in thought?`}`,
            unit: "V/m", v, why: `P/ε₀ = (κ − 1) E = ${num((k - 1) * E)} V/m. ${names[tell]} That makes ${num(v)} V/m.`,
            miss: [
              ...(share !== 0 ? [[E, felt ? "neighbors-forgotten" : "wrong-hole", felt ? "That is the average field in the material. The polarized neighbors add to it at the place of the molecule." : "That would be so in a slot along the field. Here charge sticks out on the walls.", `${num(E)} V/m`]] as Sum["miss"] : [[E * k, "wrong-hole", "That is the field in a flat slit across the field, with its two wide charged walls.", `${k} × ${num(E)} = ${num(k * E)} V/m`]] as Sum["miss"]),
              ...(share !== 1 / 3 ? [[E * (1 + (k - 1) / 3), "wrong-hole", "A third of P/ε₀ is added in a round hole. This one has another shape.", `${num(E)} + ${num((k - 1) * E)} / 3 = ${num(E * (1 + (k - 1) / 3))} V/m`]] as Sum["miss"] : [[E * k, "wrong-hole", "You added all of P/ε₀. That is for a flat slit across the field.", `${k} × ${num(E)} = ${num(k * E)} V/m`]] as Sum["miss"]),
              share === 0 ? [(k - 1) * E, "stopped-early", "That is P/ε₀ alone. In this slot it adds nothing, and the field E is what is left.", `(${k} − 1) × ${num(E)} = ${num((k - 1) * E)} V/m`] : [E * (1 + share * k), "forgot-the-one", "You used κ for P. The polarization goes with κ − 1, for empty space has none.", `${num(E)} + ${share === 1 ? num(k * E) : `${num(k * E)} / 3`} = ${num(E * (1 + share * k))} V/m`],
              [E / k, "upside-down", "The weakening by κ is already in the field that you were given. In a hole the field is never weaker than in the material.", `${num(E)} / ${k} = ${num(E / k)} V/m`],
            ],
            hint: "First P/ε₀ = (κ − 1) E. Which share of it does this shape add?",
            sol: [`P = (κ − 1) ε₀ E, so P/ε₀ = ${num(k - 1)} × ${num(E)} = ${num((k - 1) * E)} V/m.`, names[tell], share === 0 ? `So the field in it is as in the material: ${num(E)} V/m.` : share === 1 ? `So it is ${num(E)} + ${num((k - 1) * E)} = ${num(v)} V/m. That is κ times E.` : `So it is ${num(E)} + ${num((k - 1) * E)} / 3 = ${num(v)} V/m.`],
            sense: share === 0 ? "A loop shows it as well: along the slot and back beside it the field does no net work." : share === 1 ? "The field in the slit is what it would be in the air outside, straight in front of the material." : `It is (κ + 2) / 3 = ${num((k + 2) / 3)} times the field in the material.`,
            proof: () => E + (k - 1) * E * wall(),
          });
        }
        const P = r.pick([1, 2, 3, 5, 6, 9, 10, 12, 15, 20]), Ein = r.pick([0.1, 0.2, 0.3, 0.5, 0.6, 1]), add = (P * 1e-6) / E0 / 1e6, v = Ein + share * add;
        if (add / Ein > 12 || add / Ein < 0.4) return null;
        return sum(r, {
          q: `A material is polarized with P = ${P} µC on each square meter, and in it the field is ${Ein} million volts per meter, in the same direction. How strong is the field in ${shape}, in millions of volts per meter? Use ε₀ = 8.85 × 10⁻¹².`,
          unit: "", v, why: `P/ε₀ = ${P} × 10⁻⁶ / (8.85 × 10⁻¹²) = ${num(add * 1e6)} V/m. ${names[tell]} So it is ${num(v)} million volts per meter.`,
          miss: [
            ...(share !== 0 ? [[Ein, "wrong-hole", "That is the field in a slot along P. Here charge sticks out on the walls.", `${Ein}`]] as Sum["miss"] : []),
            ...(share !== 1 ? [[Ein + add, "wrong-hole", "You added all of P/ε₀. That is for a flat slit across P.", `${Ein} + ${num(add)} = ${num(Ein + add)}`]] as Sum["miss"] : []),
            ...(share !== 1 / 3 ? [[Ein + add / 3, "wrong-hole", "A third is added in a round hole. This one has another shape.", `${Ein} + ${num(add)} / 3 = ${num(Ein + add / 3)}`]] as Sum["miss"] : []),
            [(share || 1) * add, "stopped-early", share === 0 ? "That is P/ε₀ alone, and in this slot it adds nothing." : "That is only what the walls add. The field E is there as well.", num((share || 1) * add)],
          ],
          hint: "Turn P into P/ε₀, a field. Then add the share that belongs to the shape.",
          sol: [`P/ε₀ = ${P} × 10⁻⁶ / (8.85 × 10⁻¹²) = ${num(add * 1e6)} V/m, or ${num(add)} million.`, names[tell], share === 0 ? `So the field stays at ${Ein} million volts per meter.` : `${Ein} + ${share === 1 ? num(add) : `${num(add)} / 3`} = ${num(v)} million volts per meter.`],
          sense: `κ of this material is 1 + ${num(add)} / ${Ein} = ${num(1 + add / Ein)}.`,
          proof: () => Ein + add * wall(),
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const X = r.pick([3, 6, 9, 12, 15, 18, 24, 30]), plate = r.chance(0.6), inside = plate ? -X : 0, v = inside + share * X;
        if (v === 0) return null;
        const body = plate ? "A wide flat plate of wax is polarized straight through its thickness and stays so by itself" : "A very long thin rod of wax is polarized along its length and stays so by itself";
        return sum(r, {
          q: `${body}. No other field is there, and its faces carry no stray charge. P/ε₀ is ${X} kV/m. What is the field in ${shape} deep inside, along P, with its sign? (Plus means the way of P.)`,
          unit: "kV/m", v, why: `${plate ? `The two faces of the plate make E = −${X} kV/m inside, against P.` : "The ends of the rod are tiny and far away, so E = 0 inside."} The hole adds ${num(share * X)}. That makes ${num(v)} kV/m.`,
          miss: [
            ...([[0, "a thin slot along P"], [1, "a flat slit across P"], [1 / 3, "a round hole"]] as const).filter(([x]) => x !== share).map(([x, other]) => [inside + x * X, "wrong-hole", `That belongs to ${other}. Look again at which walls P runs into here.`, `${num(inside)} + ${num(x * X)} = ${num(inside + x * X)} kV/m`]),
            ...(share === 0 ? [[X, "upside-down", "Plus shows on the face where P comes out. Its field inside the plate goes back, against P, so the sign is minus.", `+${X} kV/m`]] : [[inside - share * X, "upside-down", "On the walls of a hole plus sits where P ends. So a hole always adds along P, not against it.", `${num(inside)} − ${num(share * X)} = ${num(inside - share * X)} kV/m`]]),
            ...(plate && share !== 0 ? [[share * X, "stopped-early", "That is what the hole adds. The outer faces of the plate have charge as well, and their field goes through the whole plate.", `${num(share * X)} kV/m`]] : []),
          ] as Sum["miss"],
          hint: "First ask for E itself. What do the outer faces of the body do inside it?",
          sol: [
            plate ? `The plate shows plus on the face where P comes out and minus on the other. Inside, their field goes from plus to minus, against P: E = −P/ε₀ = −${X} kV/m.` : "The rod shows charge only at its two ends. They are tiny and far away, so deep inside E = 0.",
            names[tell],
            `So the hole adds ${share === 0 ? "nothing" : `+${num(share * X)}`}: ${num(inside)} + ${num(share * X)} = ${num(v)} kV/m.`,
          ],
          sense: plate ? "It still points against P. So such a plate slowly loses its order, unless stray charge covers its faces." : "No field comes from outside. What there is in the hole is made by the polarized wax alone.",
          proof: () => inside + X * wall(),
        });
      }
      if (kind === 1) {
        const k = r.pick([2, 2.5, 3, 4, 5, 6, 7, 8, 10]), slotE = r.pick([100, 200, 300, 400, 500, 1000]), other = r.pick(["slit", "round"] as const), seen = other === "slit" ? k * slotE : (slotE * (k + 2)) / 3;
        return sum(r, {
          q: `In thought two holes are cut in the same polarized material: a thin slot along the field and a ${other === "slit" ? "flat slit across it" : "round hole"}. In the slot the field would be ${num(slotE)} V/m, in the ${other === "slit" ? "slit" : "round hole"} ${num(seen, 4)} V/m. What is its κ?`,
          unit: "", v: k, why: other === "slit" ? `The slot shows E, the slit E + P/ε₀ = κ E. So κ = ${num(seen, 4)} / ${br(slotE)} = ${k}.` : `The slot shows E. The round hole adds P/(3 ε₀) = ${num(seen - slotE, 4)}, so P/ε₀ = ${num(3 * (seen - slotE))}, and κ = 1 + ${num(3 * (seen - slotE))} / ${br(slotE)} = ${k}.`,
          miss: [
            [k - 1, "forgot-the-one", "That is P compared with ε₀ E, which is κ − 1. The 1 of empty space is missing.", `${num((k - 1) * slotE)} / ${br(slotE)} = ${num(k - 1)}`],
            ...(other === "round" ? [[seen / slotE, "wrong-hole", "The ratio is κ only for a flat slit. A round hole shows only a third of P/ε₀.", `${num(seen, 4)} / ${br(slotE)} = ${num(seen / slotE)}`]] as Sum["miss"] : [[3 * (k - 1) + 1, "wrong-hole", "The factor 3 belongs to a round hole. A slit shows all of P/ε₀.", `1 + 3 × ${num(k - 1)} = ${num(3 * (k - 1) + 1)}`]] as Sum["miss"]),
            [slotE / seen, "upside-down", "κ is never below 1. The field in the slot is the smaller one, and it belongs below the line.", `${num(slotE)} / ${br(seen, 4)} = ${num(slotE / seen)}`],
          ],
          hint: "The slot shows the field E of the material itself. What does the other hole show on top of it?",
          sol: [`In the slot the field is E = ${num(slotE)} V/m.`, other === "slit" ? `In the slit it is E + P/ε₀, so P/ε₀ = ${num(seen, 4)} − ${num(slotE)} = ${num((k - 1) * slotE)} V/m.` : `In the round hole it is E + P/(3 ε₀), so P/ε₀ = 3 × (${num(seen, 4)} − ${num(slotE)}) = ${num((k - 1) * slotE)} V/m.`, `P/(ε₀ E) is κ − 1 = ${num((k - 1) * slotE)} / ${br(slotE)} = ${num(k - 1)}.`, `So κ = ${k}.`],
          sense: "In this way κ could in principle be found from inside a material, without any plates.",
          proof: () => solve((x) => slotE + (x - 1) * slotE * (other === "slit" ? disks(5000, 1) : round3()) - seen, 1, 60),
        });
      }
      const k = r.pick([2, 2.3, 2.6, 3, 4, 5, 7]), out = r.pick([300, 600, 900, 1200, 1500, 2100, 3000]), E = out / k, v = (E * (k + 2)) / 3;
      return sum(r, {
        q: `A field of ${num(out)} V/m in air goes straight into a wide flat plate with κ = ${k}. How strong is the field that a single molecule inside the plate feels, by the round hole?`,
        unit: "V/m", v, why: `Inside E = ${num(out)} / ${k} = ${num(E, 4)} V/m, and the neighbors make it (κ + 2)/3 = ${num((k + 2) / 3)} times as large: ${num(v, 4)} V/m.`,
        miss: [
          [E, "neighbors-forgotten", "That is the average field in the plate. At the place of a molecule the polarized neighbors add to it.", `${num(out)} / ${k} = ${num(E, 4)} V/m`],
          [(out * (k + 2)) / 3, "stopped-early", "You used the field in the air. Inside the plate E is first weakened κ times.", `${num(out)} × ${num((k + 2) / 3)} = ${num((out * (k + 2)) / 3)} V/m`],
          [out, "wrong-hole", "You added all of P/ε₀. That is for a flat slit across the field, and it gives back the field in the air.", `${num(E, 4)} + ${num((k - 1) * E, 4)} = ${num(out)} V/m`],
          [E * (1 + k / 3), "forgot-the-one", "You used κ for P. The polarization goes with κ − 1.", `${num(E, 4)} × (1 + ${k}/3) = ${num(E * (1 + k / 3))} V/m`],
        ],
        hint: "Two steps: first the field E inside the plate, then what the neighbors add to it.",
        sol: [`Going straight in, the field gets κ times weaker: E = ${num(out)} / ${k} = ${num(E, 4)} V/m.`, `The plate is polarized with P/ε₀ = (κ − 1) E = ${num((k - 1) * E, 4)} V/m.`, `A round hole adds a third of that: ${num(((k - 1) * E) / 3, 4)} V/m.`, `Together ${num(E, 4)} + ${num(((k - 1) * E) / 3, 4)} = ${num(v, 4)} V/m.`],
        sense: `It lies between the ${num(E, 4)} V/m of the material and the ${num(out)} V/m of the air.`,
        proof: () => { const inside = solve((x) => x + (k - 1) * x - out, 0, out); return inside + (k - 1) * inside * round3(); },
      });
    },
  },
  {
    id: "neighbors-help", name: "How neighbors raise κ",
    spot: "A liquid or solid made of molecules without dipoles. You know N α, or the gas and how much denser the liquid is, and want κ, or the way back.",
    teach: [
      "In a full classroom somebody giggles. The neighbors hear it and giggle a little too. That makes the first one giggle more, and so on. If each round is a third as loud as the one before, it all adds up to 1 + 1/3 + 1/9 and so on, which is 1.5 times the first giggle. In an empty hall with a few people far apart, there would be only the first.",
      "Molecules do the same. The field stretches each one. In dense matter the stretched neighbors add a field x times as large, with x = N α / 3. That stretches each molecule some more, and the neighbors again, and so on. All rounds together make 1 / (1 − x) times the first answer.",
      "So κ − 1 is not N α but N α / (1 − N α / 3). For a gas x is a few ten-thousandths, and nobody notices. In a liquid N α may be 0.5. Then x is 0.17, and the answer is 1.2 times as large.",
      "This is useful. α belongs to the single molecule. Measure it in the thin gas, count how much denser the liquid is, and you can say what κ the liquid must have.",
    ],
    see: {
      demo: { plot: "neighbors" },
      guess: "At N α = 0.45 the two curves are close: 1.53 with the neighbors, 1.45 without. Make N α twice as large, then six times. Does the help of the neighbors also become only twice and six times as large?",
      saw: "At 0.9 the values are 2.29 and 1.90, at 2.7 they are 28 and 3.7. The help grows much faster than N α, since it feeds itself. Near 3 it has no limit any more.",
    },
    plan: [
      "Find N α. From a gas: its κ − 1, times how much denser the matter is.",
      "Work out the number below the line, 1 − N α / 3.",
      "Divide: κ − 1 = N α / (1 − N α / 3).",
      "Add 1 if κ is asked.",
      "Going back from κ: N α = 3 (κ − 1) / (κ + 2).",
    ],
    say: {
      ask: "Why can you not just multiply κ − 1 of a gas by the density to get κ − 1 of the liquid?",
      points: ["In the gas each molecule feels only the field that is applied", "In the liquid the neighbors are polarized and add their field", "So each molecule is stretched more than it would be alone", "N α does grow with the density, but κ − 1 grows faster"],
      model: "The number of molecules does grow with the density, and so does N α. But in the liquid the molecules touch. Each one feels not only the field that I apply but also the field of its stretched neighbors. So it is stretched more than it would be alone, and it passes that on. This extra help is missing in the gas. So κ − 1 of the liquid comes out larger than plain counting says.",
    },
    step: "What the equation claims",
    before: { lesson: "dielectrics", what: "κ = 1 + χ, and what the polarization P is" },
    make: (r, level): Made | null => {
      const cm = (x: number) => x / (1 - x / 3), back = (k: number) => (3 * (k - 1)) / (k + 2);
      /** The same found by letting the molecules answer each other, round after round. */
      const rounds = (x: number) => x * echoes(x / 3);
      if (level === 1) {
        const kind = r.int(0, 2), x = r.pick([0.3, 0.45, 0.5, 0.6, 0.75, 0.8, 0.9, 1, 1.05, 1.2, 1.25, 1.5, 1.65, 1.8, 2, 2.1, 2.25, 2.4, 2.5]), solid = r.pick(["a solid", "a crystal", "a clear crystal"]), what = x > 1.1 ? solid : r.pick(["a liquid", "a dense liquid", "an oil", "a solid", "a crystal"]);
        if (kind === 0) {
          const ask = x >= 0.9 && r.chance(0.6), v = cm(x) + (ask ? 1 : 0), then1 = ask ? ["and 1 more for empty space"] : [];
          return sum(r, {
            q: `In ${what} without dipoles N α is ${x}. What is ${ask ? "κ" : "κ − 1"}?`,
            unit: "", v, why: `1 − ${x}/3 = ${num(1 - x / 3)}, and ${x} / ${br(1 - x / 3)} = ${num(cm(x))}. ${ask ? `Add the 1: κ = ${num(v)}.` : "That is κ − 1."}`,
            miss: [
              [ask ? 1 + x : x, "neighbors-forgotten", "That is the rule for a gas. Here the molecules touch, and the neighbors help.", ask ? `1 + ${x} = ${num(1 + x)}` : `κ − 1 = N α = ${x}`],
              [ask ? cm(x) : cm(x) + 1, "forgot-the-one", ask ? "That is κ − 1, what the material adds. The 1 of empty space is missing." : "That is κ. The question asks for κ − 1, the part of the material.", ask ? `${x} / ${br(1 - x / 3)} = ${num(cm(x))}` : `1 + ${num(cm(x))} = ${num(cm(x) + 1)}`],
              [(ask ? 1 : 0) + x / (1 + x / 3), "upside-down", "With a plus below the line the neighbors would hinder. They help, so the number below the line must be less than 1.", `${x} / (1 + ${num(x / 3)}) = ${num(x / (1 + x / 3))}`, ...then1],
              [(ask ? 1 : 0) + x * (1 + x / 3), "neighbors-forgotten", "You counted the first round of help and stopped. That help polarizes the neighbors again, and so on.", `${x} × (1 + ${num(x / 3)}) = ${num(x * (1 + x / 3))}`, ...then1],
              ...(1 - x > 0.05 ? [[(ask ? 1 : 0) + x / (1 - x), "wrong-hole", "You left out the 3. The neighbors around a round hole add only a third of P/ε₀.", `${x} / (1 − ${x}) = ${num(x / (1 - x))}`, ...then1]] as Sum["miss"] : []),
            ],
            hint: "κ − 1 = N α / (1 − N α / 3). First work out the number below the line.",
            sol: [`Below the line: 1 − ${x} / 3 = ${num(1 - x / 3)}.`, `κ − 1 = ${x} / ${br(1 - x / 3)} = ${num(cm(x))}.`, ...(ask ? [`κ = 1 + ${num(cm(x))} = ${num(v)}.`] : [])],
            sense: `The neighbors make the answer ${num(1 / (1 - x / 3))} times as large as plain counting would give.`,
            proof: () => rounds(x) + (ask ? 1 : 0),
          });
        }
        if (kind === 1) {
          const [n, d] = r.pick([[1, 2], [1, 3], [1, 4], [2, 3], [1, 5], [2, 5], [3, 4], [3, 5], [4, 5], [1, 10], [3, 10], [7, 10], [9, 10], [1, 6], [5, 6]] as const), q = n / d, start = r.pick([1, 2, 3, 6, 10, 12, 30]), v = start / (1 - q);
          return sum(r, {
            q: `A field alone would give each molecule a dipole of ${start} ${start === 1 ? "unit" : "units"}. In a dense material the neighbors answer, and each round of answers is ${n}/${d} of the one before, without end. How large does the dipole become in all?`,
            unit: "units", v, why: `All rounds together make 1 / (1 − ${n}/${d}) = ${num(1 / (1 - q))} times the first: ${num(v)}.`,
            miss: [
              [start * (1 + q), "neighbors-forgotten", "That is the first answer and one round more. The rounds go on.", `${start} × (1 + ${n}/${d}) = ${num(start * (1 + q))}`],
              [start * (1 + q + q * q), "neighbors-forgotten", "Two rounds are counted here. Each further one adds a bit more.", `${num(start * (1 + q + q * q))}`],
              [start / q, "upside-down", `You divided by ${n}/${d}. Below the line stands what is missing to 1.`, `${start} / (${n}/${d}) = ${num(start / q)}`],
              [start * q, "stopped-early", "That is the first round of help alone.", `${start} × ${n}/${d} = ${num(start * q)}`],
            ],
            hint: "1 + x + x² + x³ and so on is 1 / (1 − x).",
            sol: [`The rounds are ${start} × (1 + ${n}/${d} + (${n}/${d})² + …).`, `The row in the bracket adds up to 1 / (1 − ${n}/${d}) = ${num(1 / (1 - q))}.`, `So the dipole becomes ${start} × ${num(1 / (1 - q))} = ${num(v)} units.`],
            sense: q > 0.7 ? "When each round is nearly as strong as the last, the sum gets large. At 1 it has no end." : "Only the first few rounds matter here.",
            proof: () => start * echoes(q),
          });
        }
        const k = r.pick([1.5, 1.8, 2, 2.2, 2.3, 2.5, 2.6, 3, 3.4, 4, 5, 6, 7, 10]);
        return sum(r, {
          q: `${capital(k > 2.7 ? solid : r.pick(["a liquid", "an oil", "a solid", "a plastic"]))} without dipoles has κ = ${k}. How large is N α in it, the response that its molecules would have without any help from neighbors?`,
          unit: "", v: back(k), why: `Solve κ − 1 = N α / (1 − N α / 3) for N α: 3 (κ − 1) / (κ + 2) = ${num(3 * (k - 1))} / ${br(k + 2)} = ${num(back(k))}.`,
          miss: [
            [k - 1, "neighbors-forgotten", "That holds for a gas. Here a part of κ − 1 comes from the help of the neighbors.", `${k} − 1 = ${num(k - 1)}`],
            [(k - 1) / (k + 2), "stopped-early", "That is N α / 3. The factor 3 is still missing.", `${num(k - 1)} / ${br(k + 2)} = ${num((k - 1) / (k + 2))}`],
            [(3 * k) / (k + 2), "forgot-the-one", "Above the line stands κ − 1, not κ.", `3 × ${k} / ${br(k + 2)} = ${num((3 * k) / (k + 2))}`],
            [cm(k - 1) > 0 ? cm(k - 1) : (k + 2) / (3 * (k - 1)), "upside-down", cm(k - 1) > 0 ? "You put κ − 1 in the place of N α. That goes the wrong way: N α must be smaller than κ − 1." : "The fraction is turned over.", cm(k - 1) > 0 ? `${num(k - 1)} / (1 − ${num((k - 1) / 3)}) = ${num(cm(k - 1))}` : `${num(k + 2)} / ${br(3 * (k - 1))}`],
          ],
          hint: "N α = 3 (κ − 1) / (κ + 2). It has to come out smaller than κ − 1.",
          sol: ["κ − 1 = N α / (1 − N α / 3). Multiply by the number below the line: κ − 1 − (κ − 1) N α / 3 = N α.", `Collect N α: κ − 1 = N α (κ + 2) / 3, so N α = 3 (κ − 1) / (κ + 2).`, `3 × ${num(k - 1)} / ${br(k + 2)} = ${num(back(k))}.`],
          sense: `Check: ${num(back(k))} / (1 − ${num(back(k) / 3)}) = ${num(k - 1)}. It fits.`,
          proof: () => solve((x) => rounds(x) - (k - 1), 0, 2.95),
        });
      }
      if (level === 2) {
        const kind = r.int(0, 1);
        if (kind === 0) {
          const [name, a, dense, real] = r.pick([["argon", 5.55, 782, "1.50 to 1.51"], ["nitrogen", 5.9, 646, "1.43 to 1.45"], ["oxygen", 5.3, 798, "1.49"], ["methane", 8.9, 590, "1.67"], ["krypton", 8.4, 645, "1.66"], ["xenon", 13.7, 500, "1.88"]] as const), part = r.pick([1, 1, 0.95, 0.9, 0.85]), D = Math.round(dense * part), x = a * 1e-4 * D, v = cm(x), full = part === 1;
          return sum(r, {
            q: `For ${name} gas κ − 1 is ${num(a * 1e-4)}. ${full ? `Liquid ${name} is ${D} times as dense` : `Slightly warmed, liquid ${name} is ${D} times as dense`} as this gas. What does the equation with the neighbors give for κ − 1 of the liquid?`,
            unit: "", v, why: `N α = ${num(a * 1e-4)} × ${D} = ${num(x)}. Then ${num(x)} / (1 − ${num(x / 3)}) = ${num(v)}.`,
            miss: [
              [x, "neighbors-forgotten", "You multiplied by the density and stopped. In the liquid the neighbors help as well.", `${num(a * 1e-4)} × ${D} = ${num(x)}`],
              [x / (1 + x / 3), "upside-down", "With a plus below the line the neighbors would hinder each other.", `${num(x)} / (1 + ${num(x / 3)}) = ${num(x / (1 + x / 3))}`],
              [1 + v, "forgot-the-one", "That is κ. The question asks for κ − 1.", `1 + ${num(v)} = ${num(1 + v)}`],
              [x / (1 - x), "wrong-hole", "You left out the 3. Around a round hole the neighbors add a third of P/ε₀.", `${num(x)} / (1 − ${num(x)}) = ${num(x / (1 - x))}`],
            ],
            hint: "α belongs to the molecule and stays. So N α grows just like the density. Then count the neighbors in.",
            sol: [`In the gas the neighbors do not matter, so N α is ${num(a * 1e-4)}.`, `The liquid has ${D} times as many molecules in each cubic meter: N α = ${num(x)}.`, `Now the neighbors: 1 − ${num(x)} / 3 = ${num(1 - x / 3)}.`, `κ − 1 = ${num(x)} / ${br(1 - x / 3)} = ${num(v)}.`],
            sense: full ? `So κ is ${num(1 + v)}. Measurements give about ${real}. Without the neighbors it would be ${num(1 + x)}.` : `So κ is ${num(1 + v)}, a little less than for the colder and denser liquid.`,
            proof: () => rounds(x),
          });
        }
        const [name, k] = r.pick([["Benzene", 2.28], ["Liquid paraffin", 2.2], ["Carbon tetrachloride", 2.24], ["Carbon disulfide", 2.64], ["Liquid argon", 1.51], ["Polyethylene", 2.3], ["Teflon", 2.1], ["Polystyrene", 2.6]] as const), f = r.pick([1.1, 1.15, 1.2, 1.25, 1.3, 0.9, 0.8, 0.7]), x = back(k), y = x * f, v = cm(y);
        return sum(r, {
          q: `${name} has κ = ${k}. ${f > 1 ? `Suppose that high pressure makes it ${f} times as dense` : `Suppose that it is spread out until its density is ${f} of the usual one`}. What κ − 1 does the equation with the neighbors give for it then?`,
          unit: "", v, why: `N α goes from ${num(x)} to ${num(y)}, and ${num(y)} / (1 − ${num(y / 3)}) = ${num(v)}.`,
          miss: [
            [(k - 1) * f, "neighbors-forgotten", "You let κ − 1 grow like the density. It is N α that does. The help of the neighbors changes on top of it.", `${num(k - 1)} × ${f} = ${num((k - 1) * f)}`],
            [y, "stopped-early", "That is the new N α. The neighbors still have to be counted in.", `${num(x)} × ${f} = ${num(y)}`],
            [k - 1, "steady-part", "The molecules are the same, but there are more or fewer of them in each cubic meter.", `Still ${num(k - 1)}`],
            [1 + v, "forgot-the-one", "That is κ. The question asks for κ − 1.", `1 + ${num(v)} = ${num(1 + v)}`],
          ],
          hint: "Go back to N α first: 3 (κ − 1) / (κ + 2). That is what goes with the density.",
          sol: [`First N α: 3 (κ − 1) / (κ + 2) = ${num(3 * (k - 1))} / ${br(k + 2)} = ${num(x)}.`, `It goes with the density: ${num(x)} × ${f} = ${num(y)}.`, `Back to κ: 1 − ${num(y)} / 3 = ${num(1 - y / 3)}, and κ − 1 = ${num(y)} / ${br(1 - y / 3)} = ${num(v)}.`],
          sense: f > 1 ? `κ − 1 grew by ${num((v / (k - 1) - 1) * 100, 2)} percent, more than the density did.` : `κ − 1 fell by ${num((1 - v / (k - 1)) * 100, 2)} percent, more than the density did.`,
          proof: () => rounds(solve((q) => rounds(q) - (k - 1), 0, 2.95) * f),
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [[A, ka], [B, kb]] = r.some([["pentane", 1.84], ["hexane", 1.89], ["benzene", 2.28], ["paraffin oil", 2.2], ["carbon tetrachloride", 2.24], ["carbon disulfide", 2.64]] as const, 2), share = r.pick([20, 25, 30, 40, 50, 60, 70, 75, 80]), x = (back(ka) * (100 - share) + back(kb) * share) / 100, v = 1 + cm(x);
        if (Math.abs(ka - kb) < 0.3) return null;
        return sum(r, {
          q: `Two liquids without dipoles are mixed: ${100 - share} percent of the volume is ${A} (κ = ${ka}), and ${share} percent ${B} (κ = ${kb}). The volumes add. Each molecule brings its own α along. What is κ of the mixture?`,
          unit: "", v, why: `N α is ${num(back(ka))} for the first and ${num(back(kb))} for the second. The mixture has ${num(x)}, and that gives κ = ${num(v)}.`,
          miss: [
            [1 + x, "neighbors-forgotten", "You mixed N α, and that is right. But then the neighbors have to be counted in again.", `1 + ${num(x)} = ${num(1 + x)}`],
            [cm(x), "forgot-the-one", "That is κ − 1. The 1 of empty space is missing.", num(cm(x))],
            [ka + kb - 1, "stopped-early", "You added both materials as if each filled the whole space.", `1 + ${num(ka - 1)} + ${num(kb - 1)} = ${num(ka + kb - 1)}`],
            [1 + cm((back(kb) * (100 - share) + back(ka) * share) / 100), "upside-down", "The two shares changed places.", num(1 + cm((back(kb) * (100 - share) + back(ka) * share) / 100))],
          ],
          hint: "What adds up in a mixture is N α. Find it for each liquid first, with 3 (κ − 1) / (κ + 2).",
          sol: [`${capital(A)}: N α = 3 × ${num(ka - 1)} / ${br(ka + 2)} = ${num(back(ka))}. ${capital(B)}: 3 × ${num(kb - 1)} / ${br(kb + 2)} = ${num(back(kb))}.`, `Each counts with its share: ${num((100 - share) / 100)} × ${num(back(ka))} + ${num(share / 100)} × ${num(back(kb))} = ${num(x)}.`, `Now the neighbors: κ − 1 = ${num(x)} / (1 − ${num(x / 3)}) = ${num(cm(x))}.`, `κ = ${num(v)}.`],
          sense: `It lies between ${Math.min(ka, kb)} and ${Math.max(ka, kb)}, a little below the plain average of ${num((ka * (100 - share) + kb * share) / 100)}.`,
          proof: () => { const a = solve((q) => rounds(q) - (ka - 1), 0, 2.95), b = solve((q) => rounds(q) - (kb - 1), 0, 2.95); return 1 + rounds(a + ((b - a) * share) / 100); },
        });
      }
      if (kind === 1) {
        const [name, k] = r.pick([["polystyrene", 2.6], ["polyethylene", 2.3], ["rubber", 3], ["quartz glass", 3.8], ["Teflon", 2.1]] as const), pct = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), x = (back(k) * pct) / 100, v = cm(x);
        return sum(r, {
          q: `A foam is ${pct} percent ${name} by volume and otherwise air. Solid ${name} has κ = ${k}. Treat the foam as ${name} whose molecules have been spread out evenly. What is κ − 1 of the foam?`,
          unit: "", v, why: `N α of the solid is 3 × ${num(k - 1)} / ${br(k + 2)} = ${num(back(k))}. In the foam it is ${num(x)}, and κ − 1 = ${num(x)} / (1 − ${num(x / 3)}) = ${num(v)}.`,
          miss: [
            [((k - 1) * pct) / 100, "neighbors-forgotten", "You took a share of κ − 1. But a part of the solid's κ − 1 comes from neighbors that are close, and in the foam they are far apart.", `${num(k - 1)} × ${num(pct / 100)} = ${num(((k - 1) * pct) / 100)}`],
            [(k * pct) / 100, "forgot-the-one", "You took a share of κ. The 1 in it belongs to empty space, and that is there anyway.", `${k} × ${num(pct / 100)} = ${num((k * pct) / 100)}`],
            [1 + v, "forgot-the-one", "That is κ. The question asks for κ − 1.", num(1 + v)],
            [cm(back(k)) - v, "stopped-early", "That is how much more the solid has than the foam.", `${num(k - 1)} − ${num(v)} = ${num(k - 1 - v)}`],
          ],
          hint: "What goes with the number of molecules is N α, not κ − 1. Find it for the solid first.",
          sol: [`For the solid N α = 3 (κ − 1) / (κ + 2) = 3 × ${num(k - 1)} / ${br(k + 2)} = ${num(back(k))}.`, `The foam has ${pct} percent as many molecules in each cubic meter: N α = ${num(x)}.`, `So far apart the neighbors help ${x > 0.1 ? "only a little" : "hardly at all"}: 1 − ${num(x / 3)} = ${num(1 - x / 3)}.`, `κ − 1 = ${num(x)} / ${br(1 - x / 3)} = ${num(v)}.`],
          sense: `So the foam has κ = ${num(1 + v, 4)}, ${v < 0.1 ? "nearly like air" : "much closer to air than to the solid"}. That is why foam is used inside good cables. Real foams have bubbles and walls, and that changes the result a little.`,
          proof: () => rounds((solve((q) => rounds(q) - (k - 1), 0, 2.95) * pct) / 100),
        });
      }
      const [name, k] = r.pick([["Benzene", 2.28], ["Carbon disulfide", 2.64], ["Liquid argon", 1.51], ["Polyethylene", 2.3], ["Polystyrene", 2.6], ["Quartz glass", 3.8], ["Diamond", 5.7], ["Liquid xenon", 1.88], ["Sulfur", 3.8], ["Hard rubber", 3]] as const), goal = r.pick([1.5, 2, 2.5, 3].filter((q) => q > back(k) * 1.15)), v = goal / back(k), end = goal === 3;
      return sum(r, {
        q: end ? `${name} has κ = ${k}. If the equation with the neighbors held at any density, how many times as dense would it have to be for κ to grow without limit?` : `${name} has κ = ${k}. If the equation with the neighbors held at any density, how many times as dense would it have to be for κ to reach ${num(1 + cm(goal))}?`,
        unit: "times", v, why: `Now N α is 3 (κ − 1) / (κ + 2) = ${num(back(k))}. It would have to be ${goal}, so ${num(v)} times as large.`,
        miss: [
          [end ? 3 / (k - 1) : cm(goal) / (k - 1), "neighbors-forgotten", end ? "You compared 3 with κ − 1. It is N α that has to reach 3, and that is smaller now." : "You let κ − 1 grow like the density. It is N α that does.", end ? `3 / ${br(k - 1)} = ${num(3 / (k - 1))}` : `${num(cm(goal))} / ${br(k - 1)} = ${num(cm(goal) / (k - 1))}`],
          [goal, "stopped-early", `That is the N α that is needed. The question is how many times as large as now, and now it is ${num(back(k))}.`, `N α = ${goal}`],
          [1 / v, "upside-down", "It must become denser, not thinner.", `${num(back(k))} / ${goal} = ${num(1 / v)}`],
        ],
        hint: end ? "When does the number below the line become zero? And how large is N α now?" : "Find the N α that belongs to each of the two values of κ.",
        sol: [`Now N α = 3 × ${num(k - 1)} / ${br(k + 2)} = ${num(back(k))}.`, end ? "κ grows without limit when 1 − N α / 3 becomes zero, so at N α = 3." : `For κ − 1 = ${num(cm(goal))} it must be 3 × ${num(cm(goal))} / ${br(cm(goal) + 3)} = ${goal}.`, `N α goes with the density: ${goal} / ${br(back(k))} = ${num(v)} times.`],
        sense: end ? "Near such a density the atoms are pressed into each other. Their outer electrons come loose, and the insulator turns into a metal. With xenon this has been done, and it happened close to where this sum puts it." : "Only the huge pressures deep inside planets could do that. How far the simple equation can be trusted there is another matter.",
        proof: () => { const now = solve((q) => rounds(q) - (k - 1), 0, 2.95); return end ? solve((d) => 1 - (now * d) / 3, 0.01, 50) : solve((d) => rounds(now * d) - cm(goal), 0.5, 2.99 / now); },
      });
    },
  },
  {
    id: "order-by-itself", name: "When the order keeps itself going",
    spot: "A crystal polarizes itself, or is close to it: N α near 3, a critical temperature, rows of atoms that help each other, or a κ of many thousands.",
    teach: [
      "Think of a cold that goes around. If every sick person infects half a person on average, it dies out by itself. If each infects exactly one, it goes on forever. And if it is only a little less than one, a single case leads to a very long chain before it ends. Everything depends on this one number.",
      "In a crystal the number is N α / 3. An atom that is polarized a bit makes its neighbors answer with this share of it. At N α = 1.5 the share is a half, and any order dies out quickly. At N α = 3 the order keeps itself up without any field. That is ferroelectricity.",
      "Just below 3 a tiny field sets off a very long chain. All rounds together make 1 / (1 − N α / 3). At N α = 2.97 that is 100 times the answer of the atoms alone. So κ is huge, though each atom is quite ordinary.",
      "What moves N α is the heat: a warm crystal swells, and N falls a little. t degrees above the critical temperature 3 − N α is a small number times t. So κ goes as 1/t. Twice as far above, half as large.",
      "If an atom feels something other than the field in a round hole, say f × P/ε₀, the order holds itself up when N α × f = 1.",
    ],
    see: {
      demo: { plot: "neighbors" },
      guess: "Set N α to 2.7. The curve has left the top of the graph, so read the number below it: κ is 28. Now go up by only 0.2, to 2.9. Will κ grow by a little, or by a lot?",
      saw: "It goes to 88, three times as much. The number below the line fell from 0.1 to 0.033, and that is what counts here. So close to 3 a change of seven percent triples the answer. In barium titanate it takes only a few degrees, for its N α is much closer to 3 still.",
    },
    plan: [
      "Find the share that comes back in each round: N α / 3, or N α × f.",
      "Below 1 the order dies out, at 1 it holds itself up.",
      "For the size of the answer: 1 / (1 − share).",
      "With temperatures: count degrees from the critical temperature. κ goes with one over them.",
      "Check: closer to the critical temperature, larger κ.",
    ],
    say: {
      ask: "Barium titanate has a κ of thousands. Are its atoms so much easier to polarize than others?",
      points: ["Each atom alone answers quite normally", "Each polarized atom makes its neighbors answer, and they pass it on", "In this crystal almost all of it comes back in each round", "So a small push is repeated many times over before it fades"],
      model: "No, one of its atoms alone would answer like many others. The secret is how they help each other. When one is polarized, its field polarizes the neighbors, and theirs works back on it. In this crystal nearly the whole push comes back each time. So a small field is echoed hundreds of times before it fades, and all the echoes add up to a huge answer.",
    },
    step: "How huge is the response?",
    before: { lesson: "dipoles", what: "the field of a dipole: along its arrow ahead and behind, against it at the side, and falling with the cube of the distance" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.int(0, 3), who = r.pick(PEOPLE);
        if (kind === 0) {
          const t1 = r.pick([2, 4, 5, 6, 8, 10, 12, 15, 20]), f = r.pick([2, 3, 4, 5, 0.5, 1.5, 2.5]), k1 = r.pick([3000, 5000, 6000, 8000, 9000, 10000, 12000, 15000, 18000]), t2 = t1 * f, v = k1 / f;
          if (v > 40000 || !Number.isInteger(t2 * 2) || t2 > 80) return null;
          return sum(r, {
            q: `${who} measures a crystal ${t1} degrees above its critical temperature and finds κ = ${num(k1)}. What is κ ${num(t2)} degrees above it, if κ goes with one over the distance from the critical temperature?`,
            unit: "", v, why: `${num(t2)} is ${f} times ${t1}, so κ is ${num(k1)} / ${f} = ${num(v)}.`,
            miss: [
              [k1 * f, "heat-loosens", f > 1 ? "Farther above, the echoes are weaker. Heat does not help this answer." : "Closer to the critical temperature the echoes are stronger, so κ must grow.", `${num(k1)} × ${f} = ${num(k1 * f)}`],
              [k1, "steady-part", "The crystal is the same, but so close to 3 a few degrees change κ a lot.", `Still ${num(k1)}`],
              [k1 / (f * f), "grows-evenly", "The distance counts once, not squared.", `${num(k1)} / ${br(f * f)} = ${num(k1 / (f * f))}`],
            ].filter(([x]) => (x as number) > 0 && (x as number) < 1e5) as Sum["miss"],
            hint: "How many times as far above the critical temperature is it now?",
            sol: [`κ goes with one over t, the degrees above the critical temperature.`, `t goes from ${t1} to ${num(t2)}, so it is ${f} times as large.`, `κ is ${f} times smaller: ${num(k1)} / ${f} = ${num(v)}.`],
            sense: "The product of κ and t stays the same, and that is a quick way to check.",
            proof: () => { const beta = 9 / (k1 * t1), below = (t: number) => 1 - (3 - beta * t) / 3; return (k1 * below(t1)) / below(t2); },
          });
        }
        if (kind === 1) {
          const f = r.pick([0.25, 0.28, 0.3, 0.32, 0.35, 0.36, 0.38, 0.4, 0.42, 0.45, 0.5, 0.55, 0.6]), v = 1 / f, [thing, only] = r.pick([["atom in a certain crystal", "its neighbors make a field of"], ["atom in a long chain", "the other atoms of the chain make a field of"], ["molecule in a layered crystal", "all the others make a field of"], ["ion in a crystal", "the ions around it make a field of"]] as const);
          return sum(r, {
            q: `At the place of each ${thing}, ${only} ${f} × P/ε₀. No field comes from outside. So P = N α × ${f} × P. At which N α does the order hold itself up?`,
            unit: "", v, why: `P cancels: 1 = ${f} N α, so N α = 1 / ${f} = ${num(v)}.`,
            miss: [
              [3, "wrong-hole", "3 belongs to the round hole, where the share is a third. Here the neighbors lie differently.", "1 / (1/3) = 3"],
              [f, "upside-down", "That is the share of P that comes back as a field. N α has to make up for it.", `N α = ${f}`],
              [3 * f, "upside-down", "You multiplied by 3. The 3 is one over a third, and here it is one over the new share.", `3 × ${f} = ${num(3 * f)}`],
            ],
            hint: "P stands on both sides. Divide it out.",
            sol: [`The order holds itself up if what comes back is as much as was there: N α × ${f} × P = P.`, "Divide both sides by P. It may be of any size, as long as it is not zero.", `N α = 1 / ${f} = ${num(v)}.`],
            sense: f > 1 / 3 ? "The neighbors help more than in the round hole, so less than 3 is enough." : "The neighbors help less than in the round hole, so it takes more than 3.",
            proof: () => solve((x) => { let P = 1; for (let i = 0; i < 50; i++) P = x * f * P; return Math.log(P); }, 0.1, 20),
          });
        }
        if (kind === 2) {
          const x = r.pick([1.5, 2, 2.4, 2.7, 2.85, 2.94, 2.97, 2.98, 2.99, 2.4, 2.88]), v = 1 / (1 - x / 3), [who2, thing] = [r.pick(["crystal", "solid", "ceramic"]), r.pick(["a weak field", "a small voltage", "a tiny field"])];
          return sum(r, {
            q: `In a ${who2} N α is ${x}, and each atom feels E + P/(3 ε₀). How many times as strongly does it answer ${thing} as it would if the neighbors did not help each other?`,
            unit: "times", v, why: `Each round brings back ${x}/3 = ${num(x / 3, 5)} of the one before. All together that is 1 / (1 − ${num(x / 3, 5)}) = ${num(v)} times.`,
            miss: [
              [1 + x / 3, "neighbors-forgotten", "That is only the first round of help. Each round starts another one.", `1 + ${num(x / 3, 5)} = ${num(1 + x / 3)}`],
              [x, "stopped-early", "That is N α itself, the answer of the atoms alone compared with ε₀ E.", `N α = ${x}`],
              [x * v, "stopped-early", "That is κ − 1. The question compares it with N α, the answer without help.", `${x} / ${br(1 - x / 3, 4)} = ${num(x * v)}`],
              [x < 2.5 ? 3 / x : NaN, "upside-down", "The share that comes back is N α / 3, and what is missing to 1 stands below the line.", `3 / ${x} = ${num(3 / x)}`],
            ],
            hint: "How much of each round comes back in the next? Then use 1 + x + x² and so on = 1 / (1 − x).",
            sol: [`What one round gives, the neighbors answer with ${x} / 3 = ${num(x / 3, 5)} of it.`, `The rounds add up to 1 / (1 − ${num(x / 3, 5)}).`, `1 − ${num(x / 3, 5)} = ${num(1 - x / 3, 4)}, and 1 / ${br(1 - x / 3, 4)} = ${num(v)}.`],
            sense: x > 2.8 ? "So close to 3 a very long chain of echoes builds up. That is the secret of barium titanate." : "A useful help, but the chain of echoes ends soon.",
            proof: () => echoes(x / 3),
          });
        }
        const x = r.pick([0.9, 1.2, 1.5, 1.8, 2.1, 2.4, 2.7, 3.3, 3.6]), n = r.pick([2, 3, 4]), v = 100 * (x / 3) ** n;
        return sum(r, {
          q: `By a chance bump the atoms of a crystal are a little polarized. No field comes from outside, and N α is ${x}. In each round the neighbors answer with N α / 3 of what was there before. How much is the polarization after ${n} rounds, in percent of the first?`,
          unit: "%", v, why: `Each round leaves ${num(x / 3)} of the one before. After ${n} rounds that is ${num(x / 3)}${n === 2 ? "²" : n === 3 ? "³" : "⁴"} = ${num(v / 100)}.`,
          miss: [
            [100 * (x / 3), "stopped-early", `That is what is there after one round. There are ${n}.`, `${num(x / 3)}`],
            [100 * (1 - n * (1 - x / 3)), "grows-evenly", "You took away the same amount in each round. But each round takes a share of what is still there.", num(1 - n * (1 - x / 3))],
            [100 * x ** n, "wrong-hole", "You left out the 3. The neighbors give back only N α / 3.", `${Array(n).fill(String(x)).join(" × ")} = ${num(x ** n)}`],
            [100, "steady-part", "It would stay only at N α = 3 exactly.", "Still 100 percent"],
          ].filter(([y]) => (y as number) > 0) as Sum["miss"],
          hint: "What is left after one round? Take the same share of that for the next one.",
          sol: [`The share that comes back is ${x} / 3 = ${num(x / 3)}.`, `After ${n} rounds: ${Array(n).fill(num(x / 3)).join(" × ")} = ${num(v / 100)}.`, `That is ${num(v)} percent of the first polarization.`],
          sense: x > 3 ? "It grows from round to round. Such a crystal polarizes itself, until its springs get stiffer." : "It dies out. Without a field no order is left in the end.",
          proof: () => { let P = 100; for (let i = 0; i < n; i++) P = (x * P) / 3; return P; },
        });
      }
      if (level === 2) {
        const kind = r.int(0, 2), Tc = r.pick([105, 110, 115, 118, 120, 122, 125, 130]);
        if (kind < 2) {
          const C = r.pick([60000, 80000, 90000, 100000, 120000, 150000]), t1 = r.pick([5, 6, 8, 10, 12, 15, 20]), t2 = r.pick([4, 5, 8, 10, 15, 20, 24, 25, 30, 40, 50, 60].filter((t) => t !== t1 && Math.abs(t / t1 - 1) > 0.2)), k1 = C / t1, k2 = C / t2;
          if (k1 > 20000 || k2 > 20000) return null;
          if (kind === 0) return sum(r, {
            q: `The critical temperature of a crystal is ${Tc} °C. At ${Tc + t1} °C it has κ = ${num(k1)}. What is κ at ${Tc + t2} °C, if it follows the simple rule?`,
            unit: "", v: k2, why: `What counts is the distance from ${Tc} °C: ${t1} degrees, then ${t2}. κ = ${num(k1)} × ${t1} / ${t2} = ${num(k2)}.`,
            miss: [
              [(k1 * (Tc + t1)) / (Tc + t2), "celsius", `You compared the temperatures as they stand. The distance from ${Tc} °C decides, for there the echoes become endless.`, `${num(k1)} × ${Tc + t1} / ${Tc + t2} = ${num((k1 * (Tc + t1)) / (Tc + t2))}`],
              [(k1 * t2) / t1, "heat-loosens", t2 > t1 ? "Farther above the critical temperature κ is smaller, not larger." : "Closer to the critical temperature κ is larger, not smaller.", `${num(k1)} × ${t2} / ${t1} = ${num((k1 * t2) / t1)}`],
              [k1 * (t1 / t2) ** 2, "grows-evenly", "The distance counts once, not squared.", `${num(k1)} × (${t1}/${t2})² = ${num(k1 * (t1 / t2) ** 2)}`],
            ],
            hint: "How many degrees above the critical temperature is each of the two?",
            sol: [`First: ${Tc + t1} − ${Tc} = ${t1} degrees above. Then: ${Tc + t2} − ${Tc} = ${t2} degrees above.`, "κ goes with one over this distance.", `κ = ${num(k1)} × ${t1} / ${t2} = ${num(k2)}.`],
            sense: "Kelvin or °C makes no difference here, because a distance between two temperatures is the same in both.",
            proof: () => { const beta = 9 / (k1 * t1), below = (T: number) => 1 - (3 - beta * (T - Tc)) / 3; return (k1 * below(Tc + t1)) / below(Tc + t2); },
          });
          return sum(r, {
            q: `The critical temperature of a crystal is ${Tc} °C. At ${Tc + t1} °C it has κ = ${num(k1)}. At which temperature, in °C, does κ come down or up to ${num(k2)}, if it follows the simple rule?`.replace("come down or up", k2 < k1 ? "come down" : "rise"),
            unit: "°C", v: Tc + t2, why: `κ × t stays at ${num(k1)} × ${t1} = ${num(C)}. For ${num(k2)} that needs t = ${num(C)} / ${br(k2)} = ${num(t2)} degrees, so ${Tc + t2} °C.`,
            miss: [
              [t2, "stopped-early", "That is the distance from the critical temperature. Add it to get the temperature itself.", `${num(C)} / ${br(k2)} = ${num(t2)}`],
              [((Tc + t1) * k1) / k2, "celsius", `You used the whole temperature in °C. Only the distance from ${Tc} °C goes with one over κ.`, `${Tc + t1} × ${num(k1)} / ${br(k2)} = ${num(((Tc + t1) * k1) / k2)}`],
              [Tc - t2, "upside-down", "Below the critical temperature the crystal is polarized by itself, and this rule does not hold.", `${Tc} − ${num(t2)} = ${num(Tc - t2)}`],
            ],
            hint: "The product of κ and the distance from the critical temperature stays the same.",
            sol: [`At ${Tc + t1} °C the distance is ${t1} degrees, and κ × t = ${num(k1)} × ${t1} = ${num(C)}.`, `This product stays. So t = ${num(C)} / ${br(k2)} = ${num(t2)} degrees.`, `That is ${Tc} + ${num(t2)} = ${num(Tc + t2)} °C.`],
            sense: "κ changes greatly over a few degrees. For a capacitor that is a nuisance, so other atoms are mixed in to make the curve flatter.",
            proof: () => { const beta = 9 / (k1 * t1), below = (T: number) => 1 - (3 - beta * (T - Tc)) / 3; return solve((T) => (k1 * below(Tc + t1)) / below(T) - k2, Tc + 0.01, Tc + 2000); },
          });
        }
        const beta = r.pick([0.0001, 0.0002, 0.0003, 0.0004, 0.0005]), t = r.pick([20, 30, 40, 50, 60, 80, 100, 120, 150]), now = round(3 - beta * t, 5), ask = r.chance(0.5), v = ask ? t : 1 + now / (1 - now / 3);
        return sum(r, {
          q: `A crystal has N α = ${num(now)}. For every degree that it is cooled, N α grows by ${plain(beta)}, because the crystal shrinks a little. ${ask ? "After how many degrees of cooling does it polarize itself?" : "How large is its κ now?"}`,
          unit: ask ? "degrees" : "", v, why: ask ? `It is ready at N α = 3. Missing are ${plain(3 - now)}, and ${plain(3 - now)} / ${plain(beta)} = ${t} degrees.` : `1 − ${num(now)}/3 = ${num(1 - now / 3, 4)}, and κ − 1 = ${num(now)} / ${br(1 - now / 3, 4)} = ${num(v - 1)}.`,
          miss: ask ? [
            [3 / beta, "stopped-early", "Not the whole 3 is missing, only the small piece from here to 3.", `3 / ${plain(beta)} = ${num(3 / beta)}`],
            [t / 3, "stopped-early", "You divided by 3 as well. N α itself has to reach 3, so its own distance to 3 counts.", `${plain((3 - now) / 3)} / ${plain(beta)} = ${num(t / 3)}`],
            [((3 - now) / beta) * 3, "upside-down", "The 3 does not multiply the degrees. It is only the goal for N α.", `3 × ${t} = ${3 * t}`],
          ] : [
            [1 + now, "neighbors-forgotten", "That would hold for a gas. Here almost the whole answer comes from the echoes of the neighbors.", `1 + ${num(now)} = ${num(1 + now)}`],
            [1 / (1 - now / 3), "stopped-early", "That is how many times the echoes multiply the answer. κ − 1 is N α times that.", `1 / ${br(1 - now / 3, 4)} = ${num(1 / (1 - now / 3))}`],
            [1 / beta, "stopped-early", "That is one over the change for one degree. It says nothing about where the crystal is now.", `1 / ${plain(beta)} = ${num(1 / beta)}`],
          ],
          hint: ask ? "At which N α does the order hold itself up? How far is it to there?" : "κ − 1 = N α / (1 − N α / 3). Keep all the digits below the line.",
          sol: ask ? ["The order holds itself up when N α reaches 3.", `Missing are 3 − ${num(now)} = ${plain(3 - now)}.`, `Each degree brings ${plain(beta)}, so it takes ${plain(3 - now)} / ${plain(beta)} = ${t} degrees.`] : [`Below the line: 1 − ${num(now)} / 3 = ${num(1 - now / 3, 4)}. Here every digit counts.`, `κ − 1 = ${num(now)} / ${br(1 - now / 3, 4)} = ${num(v - 1)}.`, `κ is about the same: ${num(v)}.`],
          sense: ask ? "A change of N α by one percent decides between an ordinary crystal and one that polarizes itself." : "A small distance to 3 makes a large number. That is why κ of such crystals reacts so strongly to a few degrees.",
          proof: () => { if (ask) { let x = now, n = 0; while (x < 3 - beta / 2) { x += beta; n++; } return n; } let all = 0, one = now; for (let i = 0; i < 20000; i++) { all += one; one *= now / 3; } return 1 + all; },
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const e = r.pick([8, 10, 12, 13, 15, 18, 20, 25]), soft = r.pick([0, 0, 6, 9, 12, 15, 18, 21]), t = r.pick([4, 5, 8, 10, 12, 15, 20, 25, 30]), lost = 3 * e - soft, beta = 3 * lost * 1e-6, v = 9 / (beta * t);
        if (lost < 6 || v > 60000) return null;
        return sum(r, {
          q: `With each degree every edge of a crystal gets longer by ${e} millionths.${soft ? ` At the same time α grows by ${soft} millionths of itself, because the springs get a little softer.` : " α stays the same."} At the critical temperature N α is just 3. What is κ − 1 at ${t} degrees above it?`,
          unit: "", v, why: `N falls by 3 × ${e} = ${3 * e} millionths each degree${soft ? `, and N α by ${3 * e} − ${soft} = ${lost}` : ""}. So β = 3 × ${lost} = ${3 * lost} millionths, and 9 / (β t) = ${num(v)}.`,
          miss: [
            ...(soft ? [[9 / (9 * e * 1e-6 * t), "stopped-early", "You counted the swelling and left out the softer springs. They win back a part of what N α loses.", `β taken as 3 × ${3 * e} = ${9 * e} millionths: ${num(9 / (9 * e * 1e-6 * t))}`]] as Sum["miss"] : []),
            [v / 3, "stopped-early", "The 3 of N α ≈ 3 stands above the line as well. κ − 1 is 3 / (β t / 3), and that is 9 / (β t).", `3 / (β t) = ${num(v / 3)}`],
            [v * 3, "stopped-early", `${lost} millionths are the share of N α that is lost. N α is 3, so it loses three times that.`, `β taken as ${lost} millionths: ${num(v * 3)}`],
          ],
          hint: "How much of itself does N lose when all three edges get longer? Then N α = 3 − β t, and κ − 1 = 9 / (β t).",
          sol: [
            `The volume has three edges, so it grows by 3 × ${e} = ${3 * e} millionths, and N falls by as much of itself.`,
            soft ? `α makes up for ${soft} of them. So N α loses ${3 * e} − ${soft} = ${lost} millionths of itself with each degree.` : "α stays the same, so N α falls by the same share.",
            `N α is close to 3, so β = 3 × ${lost} = ${3 * lost} millionths.`,
            `κ − 1 = 9 / (β t) = 9 / (${3 * lost} × 10⁻⁶ × ${t}) = ${num(v)}.`,
          ],
          sense: "For barium titanate one finds about 150,000 / t. So this is the right order of size.",
          proof: () => { const edge = 1 + e * 1e-6 * t, N = 1 / edge ** 3, x = 3 * N * (1 + soft * 1e-6 * t); return x / (1 - x / 3); },
        });
      }
      if (kind === 1) {
        const m = r.int(0, 3), n = r.int(0, 3), R2 = m * m + n * n;
        if (R2 === 0 || (n === 0 && m > 2) || (m === 0 && n > 3)) return null;
        const c2 = (n * n) / R2, one = (3 * c2 - 1) / R2 ** 1.5, count = n === 0 || m === 0 ? 2 : r.pick([2, 4]), v = count * one, cube = R2 ** 1.5;
        if (Math.abs(one) < 1e-9) return null;
        const place = m === 0 ? `${n === 1 ? "one step" : `${n} steps`} ahead of it and ${n === 1 ? "one step" : `${n} steps`} behind it, on its own row` : n === 0 ? `${m === 1 ? "one step" : `${m} steps`} to its left and ${m === 1 ? "one step" : `${m} steps`} to its right` : count === 2 ? `${m === 1 ? "one step" : `${m} steps`} to the right and then ${n === 1 ? "one step" : `${n} steps`} forward or back` : `${m === 1 ? "one step" : `${m} steps`} to the right or the left and then ${n === 1 ? "one step" : `${n} steps`} forward or back`;
        const all = count === 2 ? "two" : "four", crystal = r.pick(["a simple crystal", "a flat layer of atoms on a square grid", "a crystal built of cubes"]);
        return sum(r, {
          q: `In ${crystal} all dipoles point forward, and the steps between neighbors are equally long. At a place R steps away, at the angle θ from its arrow, a dipole gives (3 cos² θ − 1) / R³. Look from one atom at the ${all} that sit ${place}. How much do they give at its place together, with the sign?`,
          unit: "", v, why: `R² = ${R2} and cos² θ = ${n * n}/${R2}. Each gives (${num(3 * c2, 4)} − 1) / ${br(cube, 4)} = ${num(one)}, and ${count} of them ${num(v)}.`,
          miss: [
            [one, "stopped-early", `That is one of them. There are ${count}, and they all give the same.`, num(one)],
            [(count * (3 * Math.sqrt(c2) - 1)) / cube, "grows-evenly", "The cosine has to be squared.", `3 × ${num(Math.sqrt(c2), 4)} − 1 = ${num(3 * Math.sqrt(c2) - 1)}`],
            [(count * (3 * c2 - 1)) / R2, "grows-evenly", "The field of a dipole falls with the cube of the distance, not with its square.", `${num(3 * c2 - 1)} / ${R2} = ${num((3 * c2 - 1) / R2)} for each`],
            [-v, "arrows-as-numbers", v > 0 ? "They help here. Ahead and behind, the field of a dipole points along its arrow." : "They hinder here. Beside a dipole its field points against its arrow.", num(-v)],
          ].filter(([x]) => x !== 0) as Sum["miss"],
          hint: "Pythagoras gives R². cos θ is the way forward divided by R.",
          sol: [`${m} to the side and ${n} forward: R² = ${m * m} + ${n * n} = ${R2}, so R³ = ${R2} × √${R2} = ${num(cube, 4)}.`, `cos θ is the forward part over R, so cos² θ = ${n * n}/${R2}${n * n % R2 === 0 ? "" : ` = ${num(c2, 4)}`}.`, `Each gives (3 × ${num(c2, 4)} − 1) / ${br(cube, 4)} = ${num(one)}.`, `The ${all} lie alike, so together it is ${num(v)}.`],
          sense: v > 0 ? "Above zero: these neighbors help to keep the order." : "Below zero: these neighbors work against the order.",
          // Two charges very close together, and their field at the place, worked out with Coulomb's law.
          proof: () => { const d = 1e-3, along = (y: number) => y / Math.hypot(m, y) ** 3; return (count * (along(n - d / 2) - along(n + d / 2))) / d; },
        });
      }
      const own = r.pick([4.6, 4.7, 4.81, 4.9, 5]), near = r.pick([0.4, 0.5, 0.58, 0.7, 0.8, 1, 1.2]), corner = r.pick([0.04, 0.06, 0.1, 0.15]), pattern = r.pick([["all rows point the same way", -near - corner, "The four nearest rows and the four at the corners all take away."], ["every second row is turned around, like the black squares of a chessboard", near - corner, "The four nearest rows point the other way, so they now help. The four at the corners point the same way and still take away."], ["whole layers of rows alternate, one layer forward, the next one back", corner, "Of the four nearest rows two help and two hinder, and they cancel. The four at the corners are all turned, so they help."]] as const), total = own + pattern[1], v = (4 * Math.PI) / total;
      return sum(r, {
        q: `In units of P/(4 π ε₀), an atom in a crystal feels ${own} from its own row. Rows that point the same way as its own take something away: the four nearest together ${near}, the four at the corners together ${corner}. Rows that are turned around add as much instead. Now ${pattern[0]}. At which N α does this order hold itself up?`,
        unit: "", v, why: `The sum is ${num(total)}, so the field is ${num(total)} P/(4 π ε₀). The order holds itself up if N α × ${num(total)} / (4 π) = 1: N α = ${num(v)}.`,
        miss: [
          [(4 * Math.PI) / own, "neighbors-forgotten", "You counted only the atom's own row. The other rows help or hinder a little, too.", `12.57 / ${own} = ${num((4 * Math.PI) / own)}`],
          [(4 * Math.PI) / (own - pattern[1]), "arrows-as-numbers", "The other rows went in with the wrong sign. Beside a row that points the same way, the field points back.", `12.57 / ${br(own - pattern[1])} = ${num((4 * Math.PI) / (own - pattern[1]))}`],
          [total / (4 * Math.PI), "upside-down", "That is the share f in f × P/ε₀. N α is one over it.", `${num(total)} / 12.57 = ${num(total / (4 * Math.PI))}`],
          [3, "wrong-hole", "3 belongs to the round hole, where the neighbors are taken as smooth stuff. Here the rows were added up one by one.", "1 / (1/3) = 3"],
        ],
        hint: "First add up all the rows with their signs. Then P = N α × (sum) / (4 π) × P.",
        sol: [`${pattern[2]}`, `The sum is ${own} ${pattern[1] < 0 ? "−" : "+"} ${num(Math.abs(pattern[1]))} = ${num(total)}, so the field at each atom is ${num(total)} P/(4 π ε₀).`, `Without a field from outside P = N α ε₀ × ${num(total)} P/(4 π ε₀). P and ε₀ cancel.`, `N α = 4 π / ${br(total)} = 12.57 / ${br(total)} = ${num(v)}.`],
        sense: "The arrangement with the largest sum needs the smallest N α. So as a crystal cools and N α creeps up, that one orders first.",
        proof: () => solve((x) => (x * total) / (4 * Math.PI) - 1, 0.1, 20),
      });
    },
  },
  {
    id: "crystals-with-charge", name: "Crystals that charge themselves", concept: true,
    spot: "A crystal or a piece of wax is squeezed, heated, broken or put under voltage, and charge appears, disappears or stays away.",
    teach: [
      "Look at two patterns of tiles. In the first, every arrow has a partner that points the opposite way. Press on the floor, and whatever one arrow does, its partner undoes. In the second, the arrows have no such partners. Press now, and something is left over. That is the whole secret of crystals that make a voltage.",
      "The test is easy to say. Stand on an atom. Go some way in any direction, then just as far in the opposite direction. If you always meet the same thing, the crystal has a center of symmetry, and squeezing it gives no voltage. Table salt is like this. Quartz is not.",
      "It works both ways. Squeeze quartz, and a voltage appears. Put a voltage on it, and it changes its shape by a hair. If the voltage swings to and fro, so does the crystal.",
      "Some crystals are polarized all the time. Then why do they not pull at everything? Because stray charge from the air has settled on their faces and covers them. Heat or squeeze such a crystal, and its P changes at once. The cover needs time to follow, and until then you see charge.",
    ],
    plan: [
      "Ask what changes the polarization here: a squeeze, heat, a voltage, or nothing.",
      "Ask whether the pattern has a center of symmetry. If it has, squeezing gives nothing.",
      "Ask what covers the faces. Stray charge from the air hides everything that stays the same for long.",
      "So look for a change, and for how long ago it was.",
    ],
    say: {
      ask: "Tourmaline is polarized all the time. Why does it attract ash only when it has just been heated?",
      points: ["Stray charges from the air settle on its faces and cover them", "So at a steady temperature nothing shows", "Heating makes the crystal swell and changes its polarization a little", "The cover fits no more, until new stray charge has come"],
      model: "Its faces would always show charge, but the air has a few stray charges, and over time they settle there until the faces are covered. When I heat the crystal it swells, and its polarization changes a little. Now the cover does not fit any more, and some charge is bare. That pulls the ash. After a while new stray charge has come, and the effect is gone.",
    },
    step: "Crystals that charge when squeezed",
    before: { lesson: "dielectrics", what: "what polarization is, and why charge shows on the faces of a polarized piece" },
    make: fromCases({
      1: [
        (r) => {
          const [thing, act] = r.pick([["A gas lighter clicks and gives a spark, though it has no battery", "is struck by a spring hammer"], ["The button of a gas grill makes a spark with every push, year after year, without a battery", "is struck when the button snaps"], ["A toy flashes for a moment each time it is knocked on the table, without a battery", "is squeezed by the knock"]] as const);
          return {
            question: `${thing}. Where does the voltage come from?`,
            right: [`From a crystal that ${act}`, "Squeezing shifts its plus and minus atoms differently, and for a moment there are thousands of volts."],
            wrong: [
              ["From charge that was stored in it at the factory", "Stray charge would have covered that long ago. And a store would be empty after the first spark.", "familiar-cause"],
              ["From the heat of rubbing parts", "Rubbing makes heat slowly and all the time. Here there is one sharp click, and the spark comes with it.", "familiar-cause"],
            ],
            solution: ["Something hits the crystal, and it is squeezed for a moment.", "Its pattern has no center of symmetry. So plus and minus shift by different amounts, and charge shows on its faces.", "The faces are small and the charge has no way out, so the voltage gets high enough to jump through air."],
            sense: "The energy comes from your hand. It is little, but a spark needs only little.",
            because: "It works again and again, and only when something is struck. That fits neither a store nor heat.",
          };
        },
        (r) => {
          const [use, what] = r.pick([["In a watch a sliver of quartz", "keep the time"], ["In a computer a small plate of quartz", "set the beat"], ["In a radio transmitter a slice of quartz", "hold the frequency"]] as const);
          return {
            question: `${use} swings to and fro and helps to ${what}. What keeps it swinging?`,
            right: ["A small voltage that swings to and fro", "Quartz makes a voltage when it is squeezed, and the other way around it changes its shape under a voltage."],
            wrong: [
              ["Its own polarization, which turns around again and again by itself", "Nothing turns around by itself without end. The battery has to give a little energy at each swing.", "familiar-cause"],
              ["The warmth of the hand or of the room", "The bumps of heat go in all directions and have no beat.", "heat-loosens"],
            ],
            solution: ["Squeezing quartz gives a voltage. This works backward, too: a voltage squeezes or stretches it a little.", "A voltage that swings makes the sliver swing.", "It swings most easily at its own rate, like a bell, and that rate is very steady."],
            sense: "Most watch crystals swing 32,768 times a second. Halved fifteen times, that is one swing a second.",
            because: "Without its battery the watch stops, and the crystal is still. So it is a voltage from outside that drives it.",
          };
        },
        (r) => {
          const [stuff, who] = [r.pick(["wax", "waxy resin", "soft plastic", "beeswax"]), r.pick(PEOPLE)];
          return {
            question: `${who} wants a piece of ${stuff} that stays polarized without any field. What should ${who} do?`,
            right: ["Melt it, put it in a strong field, and let it set there", "While it is liquid its molecules can turn. When it sets, they are stuck the way they stand."],
            wrong: [
              ["Hold the cold, solid piece in a strong field for a moment", "In the solid the molecules cannot turn. Its electrons are pulled aside, but they spring back when the field is gone.", "all-in-line"],
              ["Melt it and let it set, without any field", "Then the molecules point in all directions, and their arrows cancel.", "arrows-as-numbers"],
              ["Heat it in the field and take the field away while it is hot", "Then the heat shakes the order away before the molecules are stuck.", "heat-loosens"],
            ],
            solution: ["To turn, the molecules must be free: so melt it.", "To get some order, they need a field: so switch it on.", "To keep the order, they must get stuck while the field is still there: so let it set first."],
            sense: "Such a piece is called an electret. It is for electricity what a magnet is for magnetism.",
            because: "Iron nails become magnets in the same way: heated, put in a magnetic field, and cooled in it.",
          };
        },
        (r) => {
          const stuff = r.pick(["tourmaline", "lithium niobate, a crystal that is polarized by itself,", "a crystal that is polarized by itself"]);
          return {
            question: `The cells of ${stuff} are all little dipoles that point the same way. But a piece that has lain on the shelf for a year pulls at nothing. Why?`,
            right: ["Stray charge from the air has covered its faces", "Each face draws the opposite charge until nothing is felt outside any more."],
            wrong: [
              ["Its dipoles have turned in all directions with time", "In the crystal they are part of the building plan. They cannot tumble like molecules in a gas.", "familiar-cause"],
              ["The dipoles inside cancel each other", "Inside, plus and minus ends do cover each other. But at the two outer faces the last ends would be bare.", "arrows-as-numbers"],
            ],
            solution: ["All cells point the same way, so one face should show plus and the opposite one minus.", "In the air there are always a few charged particles. Each face draws those of the other sign.", "After a while they cover the faces, and outside nothing is left to be felt."],
            sense: "Warm it a little, and the charge appears at once. So the order was there all the time.",
            because: "Break it in two in a vacuum, and the fresh faces do show charge.",
          };
        },
      ],
      2: [
        (r) => {
          const [salt, one, two] = r.pick([["table salt", "sodium", "chlorine"], ["potassium chloride", "potassium", "chlorine"], ["lithium fluoride", "lithium", "fluorine"]] as const);
          return {
            question: `A crystal of ${salt} is built of charged atoms, ${one} plus and ${two} minus. You squeeze it hard. Does a voltage appear?`,
            right: ["No, because the shifts in it cancel each other", "What shifts on one side is undone by the opposite side. From every atom the pattern looks the same in opposite directions, and a squeeze does not change that."],
            wrong: [
              ["Yes, because its atoms are charged and are shifted", "They are shifted. But for every shift there is an equal one the opposite way, and the arrows cancel.", "arrows-as-numbers"],
              ["No, because its atoms cannot move at all", "They move closer together, or it could not be squeezed. They only do it evenly.", "steady-part"],
            ],
            solution: [`Stand on a ${one} atom. To the right comes a ${two} atom, and just as far to the left another one. So it goes on in every direction.`, "This is called a center of symmetry. Squeezing brings all of them closer, but the two sides stay alike.", "So the middle of the plus and the middle of the minus stay at the same place, and no voltage appears."],
            sense: "Charged atoms alone are not enough. The pattern has to be lopsided.",
            because: "Suppose it did become plus on the right. Turn the crystal around: it looks just as before, but now it would have to be plus on the left. Both cannot be.",
          };
        },
        (r) => {
          const up = r.chance(0.5), who = r.pick(PEOPLE);
          return {
            question: `${who} ${up ? "warms" : "cools"} a tourmaline crystal, and it attracts ash. Then the crystal stays at the new, steady temperature for a day. Does it still attract ash?`,
            right: ["No, because new stray charge covers its faces", "The polarization is steady once more, so in time the cover fits again."],
            wrong: [
              ["Yes, as long as it is not at the old temperature", "What shows is not the temperature but the part of P that is not covered yet. In a day the air has covered it.", "familiar-cause"],
              ["No, because the heat has destroyed its order", "The order is part of how it is built. A new change of temperature brings the effect back.", "familiar-cause"],
            ],
            solution: ["A change of temperature makes the crystal swell or shrink, and its polarization changes a little.", "The old cover of stray charge does not fit any more, so some charge is bare and pulls the ash.", "At a steady temperature P stays the same, and new stray charge covers the faces within minutes or hours."],
            sense: "It is the change that shows, never the steady state.",
            because: `Bring it back to the old temperature and it attracts ash again, with plus and minus exchanged. So it was only covered, and not used up.`,
          };
        },
        (r) => {
          const [first, second] = r.pick([["squeezed", "pulled"], ["pulled", "squeezed"], ["squeezed", "stretched"], ["stretched", "squeezed"]] as const), volts = r.pick([20, 50, 80, 200]);
          return {
            question: `A thin slice of quartz is ${first} a little, and a meter shows +${volts} volts. Now it is ${second} just as much. What does the meter show?`,
            right: [`About −${volts} volts, because the shift turns around`, "The atoms shift the other way by the same small amount, so the charges on the faces change places."],
            wrong: [
              [`+${volts} volts again, because it is the same strain`, "It is the same amount, but the opposite way. The shift inside turns around, and so does the voltage.", "arrows-as-numbers"],
              first === "squeezed" ? ["Nothing, because only squeezing gives a voltage", "Any small change of shape that suits the crystal shifts plus against minus. Pulling does it as well.", "familiar-cause"] : ["Nothing, because the squeeze only undoes what was done before", `Undoing it brings the meter back to zero. But now the slice is squeezed just as much as it was ${first}, so it has gone past rest to the other side.`, "stopped-early"],
            ],
            solution: [`When it is ${first}, plus shifts a little one way against minus, and the meter shows +${volts}.`, `When it is ${second}, every atom moves the opposite way.`, `For small changes the effect goes evenly with the strain. So with the strain it changes its sign: about −${volts} volts.`],
            sense: "This is how a crystal picks up the sound of a guitar: to and fro in the wood, plus and minus in the wire.",
            because: "At rest it shows zero. A smooth curve that is above zero on the one side of rest must go on below zero on the other side.",
          };
        },
        (r) => {
          const [thing, does] = r.pick([["The buzzer in a smoke alarm", "shrieks"], ["The small disk in a greeting card", "plays a tune"], ["The beeper in a kitchen timer", "beeps"]] as const);
          return {
            question: `${thing} ${does}. Inside is a thin disk of a polarized ceramic with wires on both faces. How does it make sound?`,
            right: ["A swinging voltage makes the disk bend to and fro", "Under a voltage such a material changes its shape. If the voltage swings, the disk swings as well, and that moves the air."],
            wrong: [
              ["The current heats the disk, and it expands and shrinks", "Heating and cooling are far too slow for a tone, and hardly any current flows through an insulator.", "familiar-cause"],
              ["Sparks inside it crackle very quickly", "It works with a few volts. A spark in air needs hundreds at least.", "familiar-cause"],
            ],
            solution: ["Squeezed, such a ceramic gives a voltage. The other way around, a voltage makes it a bit wider or narrower.", "Glued to a thin metal sheet, it bends the sheet when it gets wider.", "The voltage swings some thousand times a second. So does the sheet, and the air carries it to your ear."],
            sense: "The same disk works as a microphone: sound bends it, and it gives a voltage.",
            because: "The pitch follows the rate at which the voltage swings and not its size. So the disk must be following the voltage swing by swing.",
          };
        },
      ],
      3: [
        (r) => {
          const stuff = r.pick(["barium titanate", "a ceramic like barium titanate"]);
          return {
            question: `A small disk is pressed and baked from a powder of ${stuff}. It holds countless tiny crystals that point in all directions. Each of them makes a voltage when it is squeezed. But the whole disk gives none. What helps?`,
            right: ["Cool it through the critical temperature in a strong field", "As the order forms, the field makes it point the same way in all the grains, as far as they can."],
            wrong: [
              ["Squeeze it much harder", "Every grain would answer more, but in all directions. Their arrows cancel at any strength.", "arrows-as-numbers"],
              ["Heat it far above the critical temperature and use it there", "Up there the grains lose their order altogether, and with it the effect.", "heat-loosens"],
              ["Nothing, because a powder has a center of symmetry in every grain", "The single grains have none, or they would not work. It is only their mixture that cancels.", "steady-part"],
            ],
            solution: ["Each grain has its own arrow. With all directions mixed the arrows add up to nothing.", "Above the critical temperature there is no order yet. If a strong field is on while the piece cools through it, the order forms along the field.", "Afterward the arrows of the grains point more or less the same way, and the whole piece answers a squeeze."],
            sense: "Nearly all buzzers and lighters use ceramics that were treated in this way.",
            because: "It is like wax that sets in a field. The order must be made at the moment when it can still be chosen.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), shape = r.pick(["disk", "small plate", "bar"]);
          return {
            question: `Quartz gives a voltage when it is squeezed in the right direction. But when ${who} warms a whole ${shape} of it evenly, no voltage appears. How can that be?`,
            right: ["Warming favors none of its three equal directions", "Evenly warmed, the three arrows grow alike, and three equal arrows spread evenly cancel. A squeeze picks one of them."],
            wrong: [
              ["Warming does not move its atoms", "It swells like nearly everything, so the atoms do move. They only move alike in all three directions.", "steady-part"],
              ["The voltage appears, but heat makes it leak away at once", "Quartz insulates very well, also when it is warm. There is nothing that could leak.", "familiar-cause"],
              ["Quartz has a center of symmetry, but only when it is warm", "With a center of symmetry it would not answer a squeeze either. Mild warming does not change its pattern.", "familiar-cause"],
            ],
            solution: ["In quartz the arrows lie in three directions, with a third of a circle between them. In a crystal at rest they cancel.", "Heat has no direction. All three arrows change by the same amount and still cancel.", "A squeeze along one of them changes this one more than the other two. Then something is left over."],
            sense: "Tourmaline is different. It has one special direction, and there even heat leaves something over.",
            because: "Suppose warming made one side plus. Turn the crystal by a third of a circle, and it looks the same as before. Then the plus would have to be in another place. So there can be none.",
          };
        },
        (r) => {
          const glass = r.pick(["window glass", "a clear plastic with molecules in disorder", "quartz glass, melted and cooled quickly"]);
          return {
            question: `Ordinary quartz gives a voltage when it is squeezed. What about ${glass}?`,
            right: ["No voltage, because its atoms lie in disorder", "So no direction is special. Each little region may be lopsided, but all ways equally often, and they cancel."],
            wrong: [
              ["The same voltage, if it contains the same atoms", "It is the pattern that counts, and not the atoms. Without a pattern there is no common direction.", "arrows-as-numbers"],
              ["A larger voltage, because its atoms are freer to move", "They may move more. But without order their shifts point in all directions and cancel.", "heat-loosens"],
            ],
            solution: ["For a voltage, all the small shifts must have something in common.", "In a crystal of quartz every cell is built and turned like the next one, so all answer alike.", "In a glass every small region is turned in another way. Seen as a whole it looks the same in all directions."],
            sense: "Only if a plastic is polarized while it sets does it get a direction, and then it can work.",
            because: "Suppose it did give plus on the right. Seen in a mirror, a glass still looks like a glass, but the plus would be on the left. No direction can win.",
          };
        },
        (r) => {
          const [rows, name] = r.pick([["every second row of dipoles points the other way", "lead zirconate"], ["neighboring rows of dipoles point in opposite directions", "one kind of crystal"]] as const);
          return {
            question: `In ${name} the atoms shift by themselves below a critical temperature, but ${rows}. What does one find outside, on freshly cut faces?`,
            right: ["Nothing. Inside there is perfect order, but the rows cancel", "As many arrows point one way as the other, so P is zero."],
            wrong: [
              ["Plus and minus faces, as in barium titanate", "There all rows point the same way. Here each row undoes what its neighbor does.", "arrows-as-numbers"],
              ["Nothing, because without a field there is no order in it", "There is order, and a very regular one. It only does not add up to a common direction.", "steady-part"],
            ],
            solution: ["Each atom is shifted, and the pattern is perfectly regular.", "But for every row that points one way there is one that points the other.", "Averaged over a few rows P is zero, and where P is zero, no charge shows on a face."],
            sense: "Such crystals are called antiferroelectric. Their order shows up in how they scatter x-rays.",
            because: "At the critical temperature their κ and the heat they take in do jump. So something does get in order there, even though nothing shows outside.",
          };
        },
        (r) => {
          const [store, bit] = r.pick([["a memory chip", "a 1 or a 0"], ["a card for the bus", "a 1 or a 0"], ["a small control unit in a car", "a 1 or a 0"]] as const);
          return {
            question: `In ${store} tiny pieces of a ferroelectric crystal store ${bit}. Why does the bit stay when the power is off, though in an ordinary capacitor the charge leaks away?`,
            right: ["The polarization holds itself up through the neighbors and needs no field", "Each atom is kept in place by the field of the others. Only a strong field from outside can flip them all."],
            wrong: [
              ["Because a ferroelectric is a perfect insulator, so that no charge can leak", "Some charge always leaks. But here the bit is not in the charge on the plates. It is in the order inside.", "familiar-cause"],
              ["Because the order forms again whenever the power comes back", "A new order could not know which way the old one stood. The bit is there all the time, with power and without.", "familiar-cause"],
            ],
            solution: ["In an ordinary insulator the polarization is gone as soon as the field is gone.", "In a ferroelectric crystal each atom feels the field of its polarized neighbors, and that is enough to keep it polarized.", "There are two ways to be in order, up and down. One stands for 1, the other for 0. A strong field flips it, and then it stays."],
            sense: "Heat such a chip above the critical temperature of its crystal, and all the bits are lost.",
            because: "To read the bit, one applies a field and looks whether charge flows. It flows only if the order had to flip. So the bit was in the order.",
          };
        },
      ],
    }),
  },
];

export const coach: LessonCoach = {
  lesson: "inside-dielectrics", mistakes, ideas,
  questions: {
    // Two gases have the same number of atoms in each cubic meter. In the second, ω₀ is twice as high.
    "1mxz477": {
      idea: "stretching", level: 1,
      typed: [
        { value: 4, why: "You divided by 2. But the stiffness of the springs goes with the square of ω₀.", mistake: "grows-evenly", work: ["8 / 2 = 4"] },
        { value: 32, why: "Electrons that swing faster are held by stiffer springs. They give way less, not more.", mistake: "upside-down", work: ["8 × 2² = 32"] },
        { value: 16, why: "Twice as fast does not mean twice the answer. ω₀ stands below the line, and it is squared.", mistake: "upside-down", work: ["8 × 2 = 16"] },
        { value: 8, why: "The number of atoms is the same, that is right. But each of them answers less, because its springs are stiffer.", mistake: "steady-part", work: ["Still 8"] },
      ],
      solution: ["An electron in an atom is like a weight on a spring, and the spring has the stiffness m ω₀².", "To swing twice as fast, the spring must be 2 × 2 = 4 times as stiff.", "The same field then moves the electron only a quarter as far, so each atom becomes a dipole a quarter as strong.", "There are as many atoms as before: 8 / 4 = 2 parts in ten thousand."],
      sense: "Helium holds its electrons most tightly of all, and it has the smallest κ − 1 of all gases, less than 1 part in ten thousand.",
    },
    // In a gas of polar molecules the response from turning is 6 units at 300 K. You heat it to 600 K in a closed box.
    "1eptznw": {
      idea: "turning", level: 1,
      typed: [
        { value: 12, why: "Heat does make the molecules livelier, but not more orderly. It shakes them out of line.", mistake: "heat-loosens", work: ["6 × 600 / 300 = 12"] },
        { value: 6, why: "The molecules and their number are the same. But how well they line up depends on how hard they are shaken.", mistake: "steady-part", work: ["Still 6"] },
        { value: 1.5, why: "The temperature counts only once. It is the dipole that comes in squared.", mistake: "grows-evenly", work: ["6 / 2² = 1.5"] },
      ],
      solution: ["The field tries to line the molecules up, and the bumps of heat throw them about.", "The order that is left goes as p E / (3 k T), so with one over the kelvins.", "The box is closed, so the number of molecules is the same.", "From 300 K to 600 K the shaking doubles, and the order is half: 6 / 2 = 3 units."],
      sense: "In an open vessel some gas would flow out as well, and only 1.5 units would be left.",
    },
    // For those who went deeper: in a very strong field p E is 8 times k T.
    "2pv3tu": {
      idea: "whole-curve", level: 1,
      typed: [
        { value: 800 / 3, why: "The short rule y / 3 holds only while y is small. No order can be better than 100 percent.", mistake: "short-rule-too-far", work: ["8 / 3 = 2.67, or 267%"] },
        { value: 12.5, why: "1/8 is what is missing to perfect order.", mistake: "stopped-early", work: ["1 / 8 = 0.125"] },
        { value: 100, why: "Nearly, but the bumps still tip each molecule a little to the side.", mistake: "all-in-line", work: ["All in line"] },
        { value: 62.5, why: "The 3 belongs to the rule for a weak field. In a strong one 1/y is missing, not 3/y.", mistake: "short-rule-too-far", work: ["1 − 3/8 = 0.625"] },
      ],
      solution: ["Here y = p E / (k T) = 8.", "In the whole formula, (e^y + e^(−y)) / (e^y − e^(−y)) − 1/y, the e^(−y) is only 0.0003 while e^y is 2,981. So the fraction is as good as 1.", "What is left is 1 − 1/8 = 0.875, or 87.5 percent."],
      sense: "It is less than 100, as it must be, and close to it, because the field is much stronger than the heat.",
    },
    // You warm a gas at constant volume and find that its κ does not change at all.
    "1mkssr4": {
      idea: "who-can-follow", level: 1, options: [{ mistake: "all-in-line" }, { mistake: "steady-part" }, null],
      solution: ["κ − 1 has two parts, stretching and turning.", "Turning goes with 1/T. If any molecules here had a dipole of their own, κ would fall when the gas is warmed.", "It does not, so nothing turns. The molecules are nonpolar.", "They do answer, for κ is above 1. That is the stretching of their electrons, and heat does not change it."],
      sense: "Oxygen, nitrogen and carbon dioxide behave like this. Steam and ammonia do not.",
    },
    // In a field that flips a million times a second, liquid water still has a κ of about 80. For ice about 3.
    "1rcivpq": {
      idea: "who-can-follow", level: 2, options: [{ mistake: "familiar-cause", work: ["8 percent fewer molecules: 80 × 0.92 = 74, not 3"] }, null, { mistake: "time-forgotten" }],
      solution: ["Nearly all of the 80 of water comes from molecules that turn.", "In ice each molecule is held by its neighbors. It can turn over now and then, but not a million times a second.", "So at this rate the turning drops out, and what is left is the stretching of electrons and a small shift of atoms: about 3.", "In a field that changes very slowly, ice reaches about as much as water."],
      sense: "A microwave oven flips the field even faster. So it warms ice poorly and water well.",
    },
    // Three small holes are cut, in thought, in the same polarized block.
    z0r4k7: {
      idea: "field-in-a-hole", level: 1, options: [null, { mistake: "wrong-hole", work: ["The field in the slot is E, with nothing added."] }, { mistake: "wrong-hole", work: ["The round hole has E + P/(3 ε₀)."] }],
      solution: ["In each hole the field is E plus what the charge on its walls adds.", "Slot along the field: only its tiny far ends carry charge. It adds nothing.", "Slit across the field: two wide walls close together, like a capacitor. It adds the whole P/ε₀.", "Round hole: between the two, a third of P/ε₀. So the slit has the strongest field."],
      sense: "All three have at least the field E. A hole never makes it weaker.",
    },
    // For argon gas κ − 1 is 0.000555. Liquid argon is 782 times as dense, so N α is 0.434.
    ftaj29: {
      idea: "neighbors-help", level: 2,
      typed: [
        { value: 1.434, why: "That is the rule for a gas. In the liquid the atoms touch, and the polarized neighbors help.", mistake: "neighbors-forgotten", work: ["1 + 0.434 = 1.434"] },
        { value: 0.507, why: "That is κ − 1. The 1 of empty space is missing.", mistake: "forgot-the-one", work: ["0.434 / 0.855 = 0.507"] },
        { value: 0.855, why: "That is the number below the line. Divide 0.434 by it, and add 1.", mistake: "stopped-early", work: ["1 − 0.434 / 3 = 0.855"] },
        { value: 1.767, why: "You left out the 3. The neighbors around a round hole add a third of P/ε₀, not all of it.", mistake: "wrong-hole", work: ["1 − 0.434 = 0.566", "1 + 0.434 / 0.566 = 1.767"] },
      ],
      solution: ["Below the line: 1 − 0.434 / 3 = 1 − 0.145 = 0.855.", "κ − 1 = 0.434 / 0.855 = 0.507.", "κ = 1.507, or about 1.51."],
      sense: "Measured on the liquid it is 1.50 to 1.51. From a thin gas one can foretell the liquid.",
    },
    // A gas lighter clicks and makes a spark without any battery. How?
    gq8to9: {
      idea: "crystals-with-charge", level: 1, options: [{ mistake: "familiar-cause" }, { mistake: "familiar-cause" }, null],
      solution: ["The click is a small spring hammer that hits a crystal.", "The crystal is squeezed for a moment. Its pattern has no center of symmetry, so plus and minus shift by different amounts.", "Charge shows on its faces, and with it a voltage of thousands of volts.", "That is enough to jump through a small gap of air, and the spark lights the gas."],
      sense: "It works every time, for years. The energy comes from your thumb.",
    },
    // At 10 degrees above its critical temperature κ is 15,000. What is κ at 30 degrees above it?
    j118j9: {
      idea: "order-by-itself", level: 1,
      typed: [
        { value: 45000, why: "Farther from the critical temperature the echoes fade sooner, so κ gets smaller. Heat does not help here.", mistake: "heat-loosens", work: ["15,000 × 3 = 45,000"] },
        { value: 15000, why: "The crystal is the same, but so close to the critical temperature a few degrees change its κ a lot.", mistake: "steady-part", work: ["Still 15,000"] },
        { value: 1667, why: "The distance counts only once, not squared.", mistake: "grows-evenly", work: ["15,000 / 3² = 1,667"] },
      ],
      solution: ["Above the critical temperature N α = 3 − β t, where t is the number of degrees above it.", "This gives κ − 1 = 9 / (β t). So κ goes with one over t.", "From 10 to 30 degrees t becomes 3 times as large: 15,000 / 3 = 5,000."],
      sense: "15,000 × 10 and 5,000 × 30 are both 150,000. This product stays the same.",
    },
    // Just above its critical temperature barium titanate answers a tiny field with a huge polarization. Why?
    "1xz7s48": {
      idea: "order-by-itself", level: 2, options: [null, { mistake: "heat-loosens" }, { mistake: "familiar-cause" }],
      solution: ["When one atom is polarized, its field polarizes the neighbors, and theirs works back on it. What comes back is N α / 3 of what went out.", "In barium titanate N α is just below 3, so almost all of it comes back, again and again.", "The rounds add up to 1 / (1 − N α / 3), and that is a huge number when N α / 3 is nearly 1.", "One step cooler N α reaches 3. Then the order keeps itself up without any field."],
      sense: "If the heat were the reason, κ would go on growing with the temperature. It falls.",
    },
    // Suppose each atom feels only its own row, and there is no outside field. Then P = N α × 0.38 P.
    "1oshr12": {
      idea: "order-by-itself", level: 1,
      typed: [
        { value: 3, why: "3 belongs to the round hole, where the neighbors give back a third. A row gives back more, 0.38.", mistake: "wrong-hole", work: ["1 / (1/3) = 3"] },
        { value: 0.38, why: "That is the share that comes back. N α is what makes up for it.", mistake: "upside-down", work: ["N α = 0.38"] },
        { value: 1.14, why: "You multiplied by 3. The 3 is one over a third, and here it is one over 0.38.", mistake: "upside-down", work: ["3 × 0.38 = 1.14"] },
      ],
      solution: ["The order holds itself up if the polarization that comes back is as large as the one that was there.", "P = N α × 0.38 P. Divide both sides by P: 1 = 0.38 N α.", "N α = 1 / 0.38 = 2.63."],
      sense: "In a row the neighbors help more than in the round hole, so less than 3 is enough.",
    },
  },
};
