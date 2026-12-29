import type { Random } from "../random";
import { area, fromCases, slope, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "grows-evenly", habit: "scaling", name: "Expected everything to grow evenly",
    thinking: "In daily life, twice as much of one thing usually means twice or half as much of the other, so it's natural to try that first. But here something counts more than once, or it doesn't count at all.",
    why: [
      "Say a dipole is twice as strong. The field gets twice the grip on it, so there's twice the order, and each molecule that lines up also contributes twice as much. That's two factors of 2, so the effect is 4 times as large.",
      "The spring in an atom works the same way. To swing twice as fast it has to be four times as stiff, not twice. Guitar strings do this too: to raise one by an octave, you'd need four times the tension.",
    ],
    fix: "Before you change anything, find the power in the formula: ω₀² in the bottom, p² in the top, R³ for the field of a dipole.",
    always: "Before you double anything, check which power it comes in with.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the formula upside down",
    thinking: "You had the right pieces, but one of them ended up on the wrong side: multiplied where it should divide, or more where it should be less. That happens easily when you remember a formula without a picture of what it says.",
    why: [
      "Try an extreme case. Make it a thousand times hotter. The molecules tumble wildly, so there should be hardly any order left. If your formula gives a thousand times more order, it's upside down.",
      "Or make the spring in the atom extremely stiff. Then the electron can hardly move, and the atom can't respond much. So more stiffness has to mean less response.",
    ],
    fix: "Before you put in numbers, say in words what should get bigger and what should get smaller.",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "heat-loosens", habit: "everyday", name: "Thought heat makes it respond more",
    thinking: "Warm things do seem softer and livelier. Butter melts, honey runs, and molecules move around more. So it makes sense to expect that something warm would also respond to a field more willingly.",
    why: [
      "Put a few compass needles on a tray and shake it. The harder you shake, the less they point north. The shaking makes them move, all right, but not into line. Heat is that shaking.",
      "Heat doesn't help with stretching either. If you warm a gas of nonpolar molecules in a closed box, its κ doesn't change at all, because the springs on the electrons are as stiff as before.",
    ],
    fix: "Heat destroys order. Ask what is being lined up here, and expect less of it when it's hotter.",
    always: "Heat is shaking, and shaking destroys order.",
  },
  {
    id: "one-rule-for-both", habit: "part", name: "Used one rule for both parts",
    thinking: "κ − 1 comes as a single number, so it's natural to treat it as a single thing. But it has two parts, the stretching of the electrons and the turning of whole molecules, and heat only affects how well the molecules line up.",
    why: [
      "Think of a bill with a fixed fee of 5 plus 1 for every hour. After 10 hours it's 15, but after 20 hours it's 25, not 30, because only the part that depends on the hours has doubled.",
      "It's the same here. If you double the temperature in a closed box, the turning drops to half but the stretching stays where it was, so the total doesn't drop to half.",
    ],
    fix: "Write κ − 1 as stretching plus turning, change each part by its own rule, and add them again.",
    always: "First split κ − 1 into stretching and turning.",
  },
  {
    id: "all-in-line", habit: "picture", name: "Pictured all the molecules lined up",
    thinking: "A compass needle swings into line with the field and stays there, and drawings of dipoles often show neat rows of arrows. So it's easy to imagine that molecules in a field, especially strong dipoles, line up just as neatly.",
    why: [
      "A compass needle is so heavy that bumps from single molecules do nothing to it, but a water molecule is one of the crowd. Even in a field of 100,000 volts per meter, lining up gains it only 1/7,000 of the energy of a typical bump.",
      "So for every 7,000 molecules that would point some way without a field, there's now one extra along the field and one missing against it. If they all did line up, even thin steam would have a higher κ than liquid water.",
    ],
    fix: "Compare p E with k T. The molecules only line up well when p E is much larger.",
    always: "Compare p E with k T before you draw the arrows.",
  },
  {
    id: "neighbors-forgotten", habit: "limits", name: "Left out some of the neighbors' help",
    thinking: "In a gas you can ignore the neighbors, and everything stays short and easy. So you left them out here too, or you added their first bit of help and stopped. It feels complete, because nothing in the formula looks missing.",
    why: [
      "In a gas the neighbors are about ten molecules away, so their fields have faded. In a liquid they touch, and you can see the difference in liquid argon. Without the neighbors you'd predict κ = 1.43, but it's measured to be 1.51.",
      "And their help doesn't stop after one round. The neighbors polarize a molecule a bit more, it does the same to them, and so on. If half comes back each time, 1 + ½ + ¼ + ⅛ and so on adds up to 2, not 1½.",
    ],
    fix: "In dense matter, divide by 1 − N α / 3. That adds up all the echoes at once.",
    always: "For a gas, κ − 1 is N α. In dense matter, divide that by 1 − N α / 3.",
  },
  {
    id: "wrong-hole", habit: "names", name: "Mixed up the shapes of the hole",
    thinking: "There are three holes and three answers: nothing added, a third of P/ε₀ added, or all of it added. They're easy to mix up, and you took the one that belongs to a different shape.",
    why: [
      "A drawing shows you which is which. Charge only appears on walls that P runs into. In a slot along P, those are the two tiny ends, too small and far away to matter. In a flat slit across P, they're two wide faces close together, just like the plates of a capacitor.",
      "A round hole has walls at every angle, so it comes out in between, and its share is one third.",
    ],
    fix: "Draw the arrows of P and see which walls they run into. Wide and close walls add a lot, tiny and distant ones add nothing.",
    always: "A slot adds nothing, a round hole a third, a slit all of P/ε₀.",
  },
  {
    id: "short-rule-too-far", habit: "limits", name: "Trusted a short rule too far",
    thinking: "The short rules work so well: y / 3, 1 − 1/y, or 1 + x for e^x. It's easy to forget that each of them assumed something at the start, like a very weak field or a very strong one.",
    why: [
      "Try y = 6, where p E is six times as large as k T. The short rule for weak fields gives 6 / 3 = 2, which is twice perfect order. But a molecule can't point more along the field than completely along it.",
      "The curve in the lesson shows why. It starts out as a straight line, but then it bends over and creeps up to 1. The rule y / 3 is only that first straight piece.",
    ],
    fix: "Find y = p E / (k T) first. If it's far below 1, use y / 3. If it's far above 1, use 1 − 1/y. In between, use the whole formula.",
    always: "Work out y first, because y / 3 only works when y is small.",
  },
  {
    id: "celsius", habit: "units", name: "Used °C where it needs kelvin",
    thinking: "40 °C is twice as many degrees as 20 °C, so it feels like twice as much heat. The thermometer at home counts that way too, so this is a very natural thing to do.",
    why: [
      "Zero on the Celsius scale is just the point where water freezes, and the molecules in ice are still shaking a lot. You'd have to go all the way down to −273 °C to run out of heat, so that's where k T has to start counting.",
      "Try it with 0 °C. If you divided by that, the order would become infinite right where water freezes, and nothing like that happens.",
    ],
    fix: "Add 273 to every temperature in °C before it goes into k T. For the distance from a critical temperature, just subtract the two temperatures.",
    always: "For k T, go to kelvin first: add 273.",
  },
  {
    id: "familiar-cause", habit: "cause", name: "Took the first cause that came to mind",
    thinking: "You looked for something familiar that goes along with this, and there usually is something: ice is lighter than water, rubbing makes heat, things can be charged in advance. It fits well enough to feel like the answer.",
    why: [
      "A cause also has to be big enough. Ice has 8 percent fewer molecules than water in the same space. That can lower κ by a few percent, but it can't take it from 80 to 3.",
      "And it has to work every time. If a lighter had charge stored inside, it would only work once. And if rubbing made the spark, you wouldn't hear one sharp click.",
    ],
    fix: "Test your cause: is it big enough, and would it work the same way again and again?",
    always: "For any cause, ask if it's big enough and if it works every time.",
  },
  {
    id: "time-forgotten", habit: "change", name: "Forgot that responding takes time",
    thinking: "κ looks like a fixed number for a material, and a dipole is a fixed part of a molecule. So if the response is weak, it seems the dipole must be gone, and if it's strong in a steady field, it should be strong for light too.",
    why: [
      "Move a finger slowly from side to side and follow it with your eyes. That's easy. Now move it faster and faster, and at some point your eyes give up. There's nothing wrong with them, they're just too slow.",
      "A molecule that has to turn around among its neighbors is slow too. An electron is thousands of times lighter and keeps up even with light. That's how the same water can have a κ of 80 in a slow field and 1.8 in light.",
    ],
    fix: "Whenever you see κ, ask how fast the field flips and which parts are light and free enough to follow.",
    always: "Ask how fast the field flips and what can still keep up.",
  },
  {
    id: "steady-part", habit: "change", name: "Took one steady thing for everything",
    thinking: "You noticed that something here stays the same, like the number of molecules, their springs, or the response when it gets warmer. That's a good observation. But it's a short step from there to thinking that nothing changes at all, or that there's nothing there.",
    why: [
      "A baker who sells 50 loaves every day has steady sales, but they aren't zero. And if the baker doubles the price and still sells 50, the number of loaves stays the same while the money doubles. How much there is and what changes are separate questions.",
      "It's the same with atoms. A gas whose κ ignores heat still responds to a field. If it didn't, its κ would be exactly 1, and no gas has that. And the same number of atoms can still respond more or less than before.",
    ],
    fix: "Make a short list of what's there, what stays the same and what changes. Then follow the thing that changes through to the result.",
    always: "Steady doesn't mean zero, and one steady thing doesn't make everything steady.",
  },
  {
    id: "forgot-the-one", habit: "names", name: "Lost the 1 of empty space",
    thinking: "The formulas give κ − 1, which is what the material adds, but sometimes the question is about κ. The two always show up together, and for a liquid with a big κ they're nearly the same, so they're easy to swap.",
    why: [
      "For a gas it matters a lot. If κ is 1.0005, then κ − 1 is 0.0005, and one is two thousand times the other.",
      "Think about an empty box. Its κ is 1, because even empty plates hold some charge, and its κ − 1 is 0, because there's nothing in it to respond. If your method gets the empty box wrong, the 1 is missing or it's in there twice.",
    ],
    fix: "Write \"κ − 1 =\" in front of every line that comes from N α, and only add the 1 at the end if the question asks for κ.",
    always: "Is it κ or κ − 1? Test it on an empty box.",
  },
  {
    id: "arrows-as-numbers", habit: "adding", name: "Forgot that arrows have directions",
    thinking: "You looked at the size of the parts. If each half of the molecule is a dipole, the whole thing should be one too, or if plus and minus are equal in amount, there should be nothing left. For things without a direction, that would be right.",
    why: [
      "If two children pull a cart forward, it moves. If one pulls left and the other pulls right just as hard, it stands still, even though both ropes are tight. The two halves of carbon dioxide pull like that. Water is bent, so its two halves partly pull the same way.",
      "In a crystal, look from an atom in one direction and then in the opposite direction. If you see the same thing both ways, whatever happens on one side is canceled by the other.",
    ],
    fix: "Draw an arrow for each part, from minus to plus, and put the arrows together. Look for partners that point opposite ways.",
    always: "Draw the arrows and look for pairs that cancel.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out makes sense, and it's close to what was asked. After all that work it feels like the answer. But there's still a step missing, or it's the partner of the number you want.",
    why: [
      "These problems are full of similar numbers. N α, 1 − N α / 3, κ − 1 and κ are all plain numbers without units, so nothing warns you when you pick the wrong one.",
      "Take N α = 1. The bottom of the fraction is 0.67, κ − 1 is 1.5, and κ is 2.5. Each of those numbers answers a different question.",
    ],
    fix: "Label each line on the left: \"N α =\", \"κ − 1 =\", \"κ =\". Then compare the last label with the question.",
    always: "Name your number, then read the question once more.",
  },
  {
    id: "powers-of-ten", habit: "units", name: "Lost a power of ten",
    thinking: "Your method was right. But the numbers here run from 10⁻³⁴ to 10²⁹, and when you have to add and subtract that many powers, it's easy for one to slip.",
    why: [
      "It happens most often with squares. (6 × 10⁻³⁰)² is 36 × 10⁻⁶⁰, because the power doubles when you square. And 36 × 10⁻⁶⁰ is 3.6 × 10⁻⁵⁹, not 10⁻⁶¹.",
      "Checking the size catches most slips. For a gas, κ − 1 is usually somewhere between one ten-thousandth and one hundredth. If you get 5 or 0.0000005, a power went missing.",
    ],
    fix: "Do the plain numbers on one line and the powers of ten on another. Then compare with a value you know.",
    always: "Plain numbers on one line, powers of ten on another.",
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
const over = (y: number) => (y === 1 ? "as large as k T" : `${num(y)} times k T`);
/** The average of cos θ, found by adding up all directions with their shares. Not the finished formula. */
const order = (y: number) => { const big = Math.exp(y); return area((s) => s * (Math.exp(y * s) / big), -1, 1, 4000) / area((s) => Math.exp(y * s) / big, -1, 1, 4000); };
/** How much each molecule answers in the end, echo after echo: 1 + x + x² + … */
const echoes = (x: number) => { let all = 0, one = 1; for (let i = 0; i < 4000 && one > 1e-12; i++) { all += one; one *= x; } return all; };

const ideas: Idea[] = [
  {
    id: "stretching", name: "How easily an atom stretches",
    spot: "There's a gas in a field, and you know how fast its electrons swing, how stiffly they're held, or how many there are. You want κ − 1, or how far an electron moves.",
    teach: [
      "Hang the same small weight on two rubber bands, a loose one and a tight one. The loose one gives a lot and the tight one hardly at all. Now pluck them, and the loose one swings slowly while the tight one hums. So how fast something swings tells you how easily it stretches, and you don't even have to pull on it.",
      "An electron in an atom is like that weight. The stiffness of its spring is m ω₀², so to swing twice as fast the spring has to be four times as stiff. Then the same field pulls the electron only a quarter as far, since x = q E / (m ω₀²).",
      "An atom with its electron pulled aside is a dipole q x, and all the atoms in a cubic meter together give N q x. Divide that by ε₀ E and you have what they add to κ: κ − 1 = N q² / (ε₀ m ω₀²), or N α for short. Twice as many atoms give twice as much. A stronger field changes nothing, because the electrons move farther by the same factor and it cancels.",
      "The numbers are small. A gas adds only a few ten-thousandths to the 1 of empty space.",
    ],
    plan: [
      "Write down κ − 1 = N q² / (ε₀ m ω₀²). If each molecule has several electrons, count all of them in N.",
      "See what changes: the number of electrons, their natural frequency ω₀, or the stiffness itself.",
      "N is in the top. The stiffness is in the bottom, and so is ω₀, but squared.",
      "Does the question ask for κ or κ − 1? Only add the 1 at the end.",
    ],
    say: {
      ask: "Why does helium in a capacitor make almost no difference, less than any other gas?",
      points: ["A field can only stretch its atoms", "Its electrons are held very tightly, as if by stiff springs", "Stiff springs hardly stretch, so the electrons barely move", "Each atom has only two electrons"],
      model: "A helium atom has no dipole of its own, so all a field can do is pull its electrons a little to one side. Helium holds its electrons more tightly than any other atom, as if they were on very stiff springs, so they barely move. And each atom has only two of them. So the atoms hardly become dipoles at all, and κ stays very close to 1.",
    },
    see: {
      demo: { module: "oscillator", params: { springConstant: 20, mass: 1, damping: 0, displacement: 0.5 }, sliders: ["springConstant", "mass"] },
      guess: "With a spring of 20 N/m, this block takes about 1.4 seconds for one swing. Which spring makes it swing twice as fast, in 0.7 seconds, one of 40 or one of 80? Guess, then try both.",
      saw: "With 40, a swing still takes about 1 second. It takes 80 to bring it down to 0.7, so swinging twice as fast needs a spring four times as stiff. An electron that swings twice as fast is held four times as stiffly, and the same field pulls it only a quarter as far.",
    },
    step: "Stretching an atom",
    before: { lesson: "harmonic-oscillator", what: "the weight on a spring, and why ω₀² is the stiffness divided by the mass" },
    make: (r, level): Made | null => {
      const gas = r.pick(["A gas", "A noble gas", "A gas of nonpolar molecules", "A nonpolar gas"]);
      if (level === 1) {
        const kind = r.int(0, 3), a = r.pick([2, 3, 4, 5, 6, 8, 9, 12, 16, 18, 20, 24]), k = r.pick([2, 3, 4, 1.5, 0.5, 2.5]);
        if (kind === 0) {
          const v = a / (k * k);
          return sum(r, {
            q: `Two gases have the same number of atoms in each cubic meter. The first has κ − 1 = ${a} ten-thousandths. In the second, the electrons naturally swing ${k === 0.5 ? "half as fast" : `${k} times as fast`} (that's their natural frequency ω₀). What is its κ − 1, in ten-thousandths?`,
            unit: "ten-thousandths", v, why: `The stiffness goes as ω₀², so the springs are ${k === 0.5 ? "a quarter" : `${num(k * k)} times`} as stiff, and the response is ${a} / ${br(k * k)} = ${num(v)}.`,
            miss: [
              [a / k, "grows-evenly", "You divided by the factor once, but the stiffness goes as the square of ω₀.", `${a} / ${k} = ${num(a / k)}`],
              [a * k * k, "upside-down", k > 1 ? "Swinging faster means a stiffer spring, and a stiffer spring stretches less." : "Swinging slower means a softer spring, and a softer spring stretches more.", `${a} × ${num(k * k)} = ${num(a * k * k)}`],
              [a, "steady-part", "The number of atoms is the same, but each one responds differently, because its springs are different.", `Still ${a}`],
              [a * k, "upside-down", "ω₀ is in the bottom of the formula, and it's squared.", `${a} × ${k} = ${num(a * k)}`],
            ],
            hint: "How stiff is a spring that swings at this rate, compared with the first one? Remember to square.",
            sol: ["The spring that holds an electron has the stiffness m ω₀².", `ω₀ changes by the factor ${k}, so the stiffness changes by ${k} × ${k} = ${num(k * k)}.`, `The response goes as one over the stiffness: ${a} / ${br(k * k)} = ${num(v)} ten-thousandths.`],
            sense: k > 1 ? "Tightly held electrons hardly respond. Helium is the extreme case." : "Loosely held electrons respond a lot, as they do in large atoms.",
            // Pull at one electron and let the energy find its place: ½ m ω₀² x² − q E x is lowest there.
            proof: () => { const place = (w: number) => solve((x) => ME * w * w * x - QE * 1e5, 0, 1e-9); return (a * place(2e16 * k)) / place(2e16); },
          });
        }
        if (kind === 1) {
          const f = r.pick([2, 3, 4, 5, 10, 0.5]), v = a * f, how = f === 0.5 ? "Half of it is let out of the box" : `More gas is pressed into the box until there are ${f} times as many molecules`;
          return sum(r, {
            q: `${gas} has κ − 1 = ${a} ten-thousandths. ${how}, and the temperature stays the same. What is κ − 1 now, in ten-thousandths?`,
            unit: "ten-thousandths", v, why: `κ − 1 = N α. There are ${f === 0.5 ? "half" : `${f} times`} as many molecules, and each one responds as before, so it's ${num(v)}.`,
            miss: [
              [a, "steady-part", "You're right that each molecule responds as before. But κ − 1 counts all the molecules in a cubic meter.", `Still ${a}`],
              [a / f, "upside-down", f > 1 ? "More molecules make more dipoles, not fewer." : "Fewer molecules make fewer dipoles.", `${a} / ${f} = ${num(a / f)}`],
              [a * f * f, "grows-evenly", "The number of molecules counts only once. It's ω₀, inside each atom, that comes in squared.", `${a} × ${f} × ${f} = ${num(a * f * f)}`],
            ],
            hint: "Which of the two factors in N α has changed?",
            sol: ["In a gas each molecule responds on its own, and all the little dipoles add up.", `N is ${f === 0.5 ? "half" : `${f} times`} as large, but α belongs to the single molecule, so it stays the same.`, `κ − 1 = ${a} × ${f} = ${num(v)} ten-thousandths.`],
            sense: "In an ordinary gas the molecules are too far apart to help each other, so we can just count them.",
            proof: () => { const one = a / 1000; let all = 0; for (let i = 0; i < 1000 * f; i++) all += one; return all; },
          });
        }
        if (kind === 2) {
          const f = r.pick([2, 3, 5, 10]), who = r.pick(PEOPLE);
          return sum(r, {
            q: `${who} measures κ − 1 = ${a} ten-thousandths for a gas of nonpolar molecules, then makes the field ${f} times as strong and measures again. What does κ − 1 come out as this time, in ten-thousandths?`,
            unit: "ten-thousandths", v: a, why: `The electrons move ${f} times as far, so P is ${f} times as large. But κ − 1 compares P with the field, and the field is ${f} times as large too.`,
            miss: [
              [a * f, "grows-evenly", `The electrons do move ${f} times as far. But κ − 1 compares that with the field, and both have grown by the same factor.`, `${a} × ${f} = ${num(a * f)}`],
              [a / f, "upside-down", "The field is stronger, but the response grew by the same factor, so the ratio stays the same.", `${a} / ${f} = ${num(a / f)}`],
              [a * f * f, "grows-evenly", "The energy in a field goes as its square, but κ − 1 doesn't depend on the field at all.", `${a} × ${f}² = ${num(a * f * f)}`],
            ],
            hint: "κ − 1 is P divided by ε₀ E. What happens to each of them?",
            sol: [`The springs stretch ${f} times as far, so each dipole is ${f} times as strong, and so is P.`, `κ − 1 is P / (ε₀ E), and E is ${f} times as large too.`, `The factor cancels, so κ − 1 is still ${a} ten-thousandths.`],
            sense: "That's why κ belongs to the material and not to the experiment, as long as the springs hold.",
            proof: () => { const place = (E: number) => solve((x) => ME * 4e32 * x - QE * E, 0, 1e-8); return (a * (place(1e5 * f) / (1e5 * f))) / (place(1e5) / 1e5); },
          });
        }
        const s = r.pick([2, 3, 4, 5, 0.5]), v = a / s;
        return sum(r, {
          q: `In one gas κ − 1 is ${a} ten-thousandths. In another gas with the same number of atoms in each cubic meter, the springs that hold the electrons are ${s === 0.5 ? "half" : `${s} times`} as stiff. What is its κ − 1, in ten-thousandths?`,
          unit: "ten-thousandths", v, why: `The response goes as one over the stiffness: ${a} / ${s} = ${num(v)}.`,
          miss: [
            [a / (s * s), "grows-evenly", "You squared the factor. That would be right for ω₀, but the stiffness itself counts only once.", `${a} / ${br(s * s)} = ${num(a / (s * s))}`],
            [a * s, "upside-down", s > 1 ? "A stiffer spring stretches less, not more." : "A softer spring stretches more, not less.", `${a} × ${s} = ${num(a * s)}`],
            [a / Math.sqrt(s), "grows-evenly", "You took the square root. That tells you how ω₀ changes, not how far the spring stretches.", `${a} / √${s} = ${num(a / Math.sqrt(s))}`],
          ],
          hint: "This time you're given the stiffness itself, not ω₀. How does that change how far a spring stretches?",
          sol: [`The electron moves until the spring pulls as hard as the field.`, `A spring that's ${s === 0.5 ? "half" : `${s} times`} as stiff reaches that pull at ${s === 0.5 ? "twice" : `1/${s} of`} the distance.`, `So κ − 1 = ${a} / ${s} = ${num(v)} ten-thousandths.`],
          sense: "The stiffness counts once and ω₀ counts twice. Both say the same thing, since ω₀² is the stiffness over the mass.",
          proof: () => { const place = (stiff: number) => solve((x) => stiff * x - QE * 1e5, 0, 1e-8); return (a * place(400 * s)) / place(400); },
        });
      }
      if (level === 2) {
        const kind = r.int(0, 3), w = r.pick([1, 1.2, 1.5, 1.8, 2, 2.2, 2.5, 3]);
        if (kind === 0) {
          const E = r.pick([1, 2, 3, 5, 8, 10, 15, 20]), v = (QE * E * 1e5) / (ME * w * w * 1e32) / 1e-17;
          return sum(r, {
            q: `An electron in an atom has a natural frequency of ω₀ = ${w} × 10¹⁶ per second. How far does a field of ${num(E * 1e5)} volts per meter pull it to one side, in units of 10⁻¹⁷ m? Its charge is 1.6 × 10⁻¹⁹ C and its mass is 9.11 × 10⁻³¹ kg.`,
            unit: "", v, why: `x = q E / (m ω₀²) = ${num(QE * E * 1e5)} / ${br(ME * w * w * 1e32)} = ${num(v)} × 10⁻¹⁷ m.`,
            miss: [
              [v * w, "grows-evenly", "ω₀ has to be squared, and that includes the plain number, not only the power of ten.", `${num(QE * E * 1e5)} / (9.11 × 10⁻³¹ × ${w} × 10³²) = ${num(v * w * 1e-17)}`],
              [v / 10, "powers-of-ten", "A power of ten went missing. The square of 10¹⁶ is 10³².", `${num(v / 10)}`],
              [v * 10, "powers-of-ten", "A power of ten went missing. −31 + 32 is 1.", `${num(v * 10)}`],
              [1 / v, "upside-down", "The field's pull belongs in the top and the stiffness in the bottom, because a stiffer spring has to move less.", `${num(1 / v)}`],
            ].filter(([x]) => Math.abs((x as number) / v - 1) > 0.05) as Sum["miss"],
            hint: "The field pulls with q E and the spring pulls back with m ω₀² x. Where do they balance?",
            sol: [`The field pulls with q E = 1.6 × 10⁻¹⁹ × ${num(E * 1e5)} = ${num(QE * E * 1e5)} N.`, `The spring has the stiffness m ω₀² = 9.11 × 10⁻³¹ × (${w} × 10¹⁶)² = ${num(ME * w * w * 1e32)} N per meter.`, `They balance at x = ${num(QE * E * 1e5)} / ${br(ME * w * w * 1e32)} = ${num(v)} × 10⁻¹⁷ m.`],
            sense: "An atom is about 10⁻¹⁰ m wide, so the electron moves by only a tiny fraction of that.",
            proof: () => { const U = (x: number) => 0.5 * ME * w * w * 1e32 * (x * 1e-17) ** 2 - QE * E * 1e5 * x * 1e-17; return solve((x) => slope(U, x, 1e-3), 0, 1e4); },
          });
        }
        if (kind === 1) {
          const a = r.pick([2, 3, 4, 5, 6, 8, 10]), n = r.pick([2, 3, 4, 5, 6, 8]), k = r.pick([2, 3, 1.5, 0.5]), v = (a * n) / (k * k);
          return sum(r, {
            q: `Gas A has κ − 1 = ${a} ten-thousandths. Gas B has ${n} times as many electrons in each cubic meter, and they naturally swing ${k === 0.5 ? "half as fast" : `${k} times as fast`}. What is κ − 1 of gas B, in ten-thousandths?`,
            unit: "ten-thousandths", v, why: `With ${n} times as many electrons you multiply by ${n}, and for ω₀ you divide by ${k}² = ${num(k * k)}: ${a} × ${n} / ${br(k * k)} = ${num(v)}.`,
            miss: [
              [(a * n) / k, "grows-evenly", "You used ω₀ only once. It has to be squared, because the stiffness goes as ω₀².", `${a} × ${n} / ${k} = ${num((a * n) / k)}`],
              [a * n, "stopped-early", "You counted the electrons, but each one also responds differently, because it's held differently.", `${a} × ${n} = ${num(a * n)}`],
              [a * n * k * k, "upside-down", "Electrons that swing faster are on stiffer springs and respond less, so the square belongs in the bottom.", `${a} × ${n} × ${num(k * k)} = ${num(a * n * k * k)}`],
              [a / (k * k), "stopped-early", "You took care of the springs, but the number of electrons is different too.", `${a} / ${br(k * k)} = ${num(a / (k * k))}`],
            ],
            hint: "Change one thing at a time: first the number of electrons, then how stiffly each one is held.",
            sol: [`κ − 1 = N q² / (ε₀ m ω₀²). The charge and mass of an electron never change.`, `N is ${n} times as large: ${a} × ${n} = ${num(a * n)}.`, `ω₀ changes by the factor ${k}, and it's squared in the bottom: ${num(a * n)} / ${br(k * k)} = ${num(v)} ten-thousandths.`],
            sense: v > a ? "Overall, gas B responds more strongly than gas A." : v < a ? "Overall, gas B responds more weakly than gas A, even with more electrons." : "The two changes happen to cancel.",
            proof: () => { const add = (num0: number, rate: number) => { let P = 0; const x = solve((d) => ME * rate * rate * d - QE * 1e5, 0, 1e-9); for (let i = 0; i < 100; i++) P += (num0 / 100) * QE * x; return P / (E0 * 1e5); }; return (a * add(n * 1e25, k * 2e16)) / add(1e25, 2e16); },
          });
        }
        if (kind === 2) {
          const [name, x] = r.pick([["Hydrogen", 2.7], ["Nitrogen", 5.9], ["Oxygen", 5.3], ["Argon", 5.55], ["Krypton", 8.4], ["Neon", 1.35], ["Helium", 0.7]] as const), bar = r.pick([1, 2, 5, 10, 20]), back = r.chance(0.5), k1 = x * bar, n1 = k1 / 2;
          return sum(r, {
            q: back ? `For ${name.toLowerCase()} at ${bar === 1 ? "normal pressure" : `${bar} times normal pressure`}, the refractive index n for light is only slightly above 1: n − 1 is ${num(n1)} ten-thousandths. Its electrons follow light as easily as a steady field. What is κ − 1, in ten-thousandths?` : `${name} at ${bar === 1 ? "normal pressure" : `${bar} times normal pressure`} has κ − 1 = ${num(k1)} ten-thousandths, and its electrons follow light as easily as a steady field. Its refractive index for light is n. What is n − 1, in ten-thousandths?`,
            unit: "ten-thousandths", v: back ? k1 : n1, why: back ? `κ is n², and squaring 1 + a tiny number gives 1 + twice that number: ${num(k1)}.` : `n² = κ, and the square root of 1 + a tiny number is 1 + half of it: ${num(n1)}.`,
            miss: [
              [back ? n1 : k1, "grows-evenly", "κ and n aren't equal. κ is the square of n, and when a number is just above 1, squaring doubles the part above 1.", `n − 1 = κ − 1 = ${num(back ? n1 : k1)}`],
              [back ? n1 / 2 : k1 * 2, "upside-down", back ? "κ is the square of n, so it's farther from 1 than n is." : "n is the square root of κ, so it's closer to 1 than κ is.", num(back ? n1 / 2 : k1 * 2)],
              [back ? n1 * n1 : Math.sqrt(k1), "forgot-the-one", `You ${back ? "squared" : "took the square root of"} the small number alone. You need the whole ${back ? "n" : "κ"}, including its 1.`, back ? `${num(n1)}² = ${num(n1 * n1)}` : `√${num(k1)} = ${num(Math.sqrt(k1))}`],
            ],
            hint: `κ = n². ${back ? "Square" : "Take the square root of"} a number that's only slightly above 1.`,
            sol: ["Since the electrons follow light as easily as a steady field, κ = n².", back ? `Write n = 1 + s with a tiny s. Then n² = 1 + 2 s + s², and s² is far too small to matter.` : `Write κ = 1 + 2 s with a tiny s. Its square root is 1 + s, because (1 + s)² = 1 + 2 s + s², and s² is far too small to matter.`, back ? `So κ − 1 is 2 × ${num(n1)} = ${num(k1)} ten-thousandths.` : `So n − 1 is ${num(k1)} / 2 = ${num(n1)} ten-thousandths.`],
            sense: "Try it on a calculator with 1.001. Its square is 1.002 and a tiny bit more.",
            proof: () => (back ? (1 + n1 * 1e-4) ** 2 - 1 : Math.sqrt(1 + k1 * 1e-4) - 1) * 1e4,
          });
        }
        const [name, x] = r.pick([["nitrogen", 5.9], ["oxygen", 5.3], ["argon", 5.55], ["methane", 8.9], ["neon", 1.35], ["carbon dioxide", 9.9], ["hydrogen", 2.7]] as const), p = r.pick([2, 3, 4, 5, 8, 10]), T = r.pick([273, 546, 819]), v = (x * p * 273) / T;
        if (p * 273 === T) return null;
        return sum(r, {
          q: `At 0 °C and normal pressure ${name} has κ − 1 = ${x} ten-thousandths. What is it at ${p} times that pressure and ${T === 273 ? "0 °C" : `${T - 273} °C`}? The number of molecules in a cubic meter goes as the pressure divided by the temperature in kelvin. Answer in ten-thousandths.`,
          unit: "ten-thousandths", v, why: `Stretching depends only on how many molecules there are. There are ${p} × 273 / ${T} = ${num((p * 273) / T, 4)} times as many, so κ − 1 is ${num(v)}.`,
          miss: [
            [x * p, "stopped-early", "You took care of the pressure. But the hotter gas also takes up more room, so there are fewer molecules in each cubic meter.", `${x} × ${p} = ${num(x * p)}`],
            [(x * p * 273 * 273) / T / T, "one-rule-for-both", "You divided by the temperature twice. Once is for the number of molecules. The second time would be for turning, but these molecules have no dipoles.", `${num((x * p * 273 * 273) / T / T)}`],
            [(x * p * T) / 273, "upside-down", "A hot gas is thinner, not denser.", `${x} × ${p} × ${T} / 273 = ${num((x * p * T) / 273)}`],
            [x, "steady-part", "α of a single molecule stays the same, but N has changed, and κ − 1 is N α.", `Still ${x}`],
          ],
          hint: "α doesn't change. How many times as many molecules are in a cubic meter now?",
          sol: ["These molecules can only be stretched, and heat doesn't change how stiff the springs are. So only N matters.", `N goes as the pressure over the temperature in kelvin: ${p} × 273 / ${T} = ${num((p * 273) / T, 4)} times as many.`, `κ − 1 = ${x} × ${num((p * 273) / T, 4)} = ${num(v)} ten-thousandths.`],
          sense: "It's still a small number. A gas never does much for a capacitor.",
          proof: () => { const n = (P: number, t: number) => P / (KB * t), alpha = (x * 1e-4) / n(101300, 273); return n(101300 * p, T) * alpha * 1e4; },
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const z = r.pick([2, 4, 6, 8, 10]), W = r.pick([12, 14, 15, 16, 18, 20, 22, 24]), w = (W * QE) / HB, top = z * N0 * QE * QE, low = E0 * ME * w * w, v = (top / low) * 1e4;
        return sum(r, {
          q: `At 0 °C and normal pressure a gas has 2.69 × 10²⁵ molecules in each cubic meter. In each molecule, ${z} electrons act like weights on springs that take up energy in lumps of ħ ω₀ = ${W} eV. What does this simple picture give for κ − 1, in ten-thousandths? Use 1 eV = 1.6 × 10⁻¹⁹ J, ħ = 1.055 × 10⁻³⁴, m = 9.11 × 10⁻³¹ kg.`,
          unit: "ten-thousandths", v, why: `ω₀ = ${num(w, 4)} per second. N q² = ${num(top, 4)}, ε₀ m ω₀² = ${num(low, 4)}, and the ratio is ${num(v * 1e-4)}.`,
          miss: [
            [v / z, "stopped-early", `You counted one electron in each molecule. There are ${z}, and each one is on its own spring.`, `${num(top / z, 4)} / ${br(low, 4)} = ${num((v / z) * 1e-4)}`],
            [v * 10, "powers-of-ten", "A power of ten went missing. Try doing the powers on their own line.", num(v * 1e-3)],
            [v / 10, "powers-of-ten", "A power of ten went missing. The square of 10⁻¹⁹ is 10⁻³⁸, and the square of 10¹⁶ is 10³².", num(v * 1e-5)],
            [v / 2, "stopped-early", "The 2 in the bottom belongs to the refractive index. There's no 2 for κ, because κ is n².", `${num(v / 2)}`],
          ],
          hint: "First get ω₀ from the lump of energy. Then use κ − 1 = N q² / (ε₀ m ω₀²), with all the electrons counted in N.",
          sol: [`ω₀ = ${W} × 1.6 × 10⁻¹⁹ / (1.055 × 10⁻³⁴) = ${num(w, 4)} per second.`, `There are N = ${z} × 2.69 × 10²⁵ = ${num(z * N0)} electrons in each cubic meter.`, `Top: N q² = ${num(z * N0)} × (1.6 × 10⁻¹⁹)² = ${num(top, 4)}.`, `Bottom: ε₀ m ω₀² = 8.85 × 10⁻¹² × 9.11 × 10⁻³¹ × (${num(w, 4)})² = ${num(low, 4)}.`, `κ − 1 = ${num(top, 4)} / ${br(low, 4)} = ${num(v * 1e-4)}, or ${num(v)} ten-thousandths.`],
          sense: "Real gases run from 0.7 for helium to a few dozen ten-thousandths. This picture gets the size right but is often off by a factor of two.",
          proof: () => { const E = 1e5, x = solve((d) => ME * w * w * d - QE * E, 0, 1e-9); let P = 0; for (let i = 0; i < z; i++) P += N0 * QE * x; return (P / (E0 * E)) * 1e4; },
        });
      }
      if (kind === 1) {
        const [A, a] = r.pick([["hydrogen", 2.7], ["helium", 0.7], ["neon", 1.35]] as const), [B, b] = r.pick([["methane", 8.9], ["carbon dioxide", 9.9], ["argon", 5.55], ["nitrogen", 5.9]] as const), pct = r.pick([10, 20, 25, 30, 40, 60, 70, 75, 80, 90]), mix = (a * (100 - pct) + b * pct) / 100;
        return sum(r, {
          q: `At the same pressure and temperature, every gas has the same number of molecules in a cubic meter. κ − 1 is ${a} ten-thousandths for ${A} and ${b} for ${B}. A mixture of the two shows ${num(mix)} ten-thousandths. What percent of its molecules are ${B}?`,
          unit: "%", v: pct, why: `From ${a} to ${b} is a step of ${num(b - a)}. The mixture is ${num(mix - a)} above ${a}, which is ${pct} percent of that step.`,
          miss: [
            [(mix / b) * 100, "grows-evenly", `You let κ − 1 grow in step with the share, as if it started at zero. But even without any ${B}, the ${A} is still there and responds.`, `${num(mix)} / ${b} = ${num(mix / b)}`],
            [100 - pct, "stopped-early", `That's the share of the ${A}.`, `${num(b - mix)} / ${br(b - a)} = ${num((100 - pct) / 100)}`],
            [((mix - a) / b) * 100, "stopped-early", `You subtracted the ${a} of the ${A} in the top. The bottom needs the same thing, the whole distance from ${a} to ${b}, which is ${num(b - a)}.`, `${num(mix - a)} / ${b} = ${num((mix - a) / b)}`],
          ].filter(([x]) => (x as number) < 100) as Sum["miss"],
          hint: "In a gas each molecule responds on its own. So the two gases just add up, each with its share.",
          sol: [`In a gas the two parts add. Let s be the share of ${B}. Then ${a} × (1 − s) + ${b} × s = ${num(mix)}.`, `That's ${a} + ${num(b - a)} s = ${num(mix)}.`, `s = ${num(mix - a)} / ${br(b - a)} = ${num(pct / 100)}, or ${pct} percent.`],
          sense: `The mixture lies between the two pure gases, ${pct > 50 ? "closer to" : "farther from"} ${B}.`,
          proof: () => solve((s) => { let all = 0; for (let i = 0; i < 1000; i++) all += ((i + 0.5) / 1000 < s / 100 ? b : a) / 1000; return all - mix; }, 0, 100),
        });
      }
      const [name, x, real] = r.pick([["hydrogen", 2.7, "0.14"], ["argon", 5.55, "0.19"], ["neon", 1.35, "0.15"], ["methane", 8.9, "0.19"], ["helium", 0.7, "0.14"], ["nitrogen", 5.9, "0.18"], ["krypton", 8.4, "0.20"], ["xenon", 13.7, "0.22"]] as const), dense = r.pick([1, 2, 5, 10, 20, 50]), R = Math.cbrt((x * 1e-4) / (4 * Math.PI * N0)) * 1e9;
      return sum(r, {
        q: `Let's picture an atom another way, as a tiny metal ball. A metal ball of radius R in a field E becomes a dipole of strength 4 π ε₀ R³ E, so its α is 4 π R³. At ${dense === 1 ? "normal density" : `${dense} times its normal density`}, ${name} has κ − 1 = ${num(x * dense)} ten-thousandths and ${num(N0 * dense)} molecules in each cubic meter. How large would R have to be, in nanometers?`,
        unit: "nm", v: R, why: `α = (κ − 1) / N = ${num((x * 1e-4) / N0)} m³. Divide by 4 π and take the cube root: ${num(R * 1e-9)} m.`,
        miss: [
          [R * Math.cbrt(4 * Math.PI), "stopped-early", "You took the cube root of α itself. Divide by 4 π first.", `The cube root of ${num((x * 1e-4) / N0)} is ${num(R * Math.cbrt(4 * Math.PI) * 1e-9)}`],
          [R * Math.cbrt(3), "grows-evenly", "You used the volume of a ball, 4/3 π R³. But α is 4 π R³, three times that.", `R³ = 3 α / (4 π), so R = ${num(R * Math.cbrt(3) * 1e-9)} m`],
          [R * 10, "powers-of-ten", "A power of ten went missing. The cube root of 10⁻³⁰ is 10⁻¹⁰.", `${num(R * 10)} nm`],
        ],
        hint: "κ − 1 = N α gives you α, which is a volume. Then set 4 π R³ = α.",
        sol: [`κ − 1 = N α, so α = ${num(x * dense * 1e-4)} / (${num(N0 * dense)}) = ${num((x * 1e-4) / N0)} m³.`, `4 π R³ = α, so R³ = ${num((x * 1e-4) / N0 / 4 / Math.PI)} m³.`, `The cube root is ${num(R * 1e-9)} m, or ${num(R)} nm.`],
        sense: `From how atoms push on each other when they touch, the radius is roughly ${real} nm. So this comes out a bit small but about the right size, which isn't bad for such a rough picture.`,
        proof: () => solve((q) => { let all = 0; const one = 4 * Math.PI * (q * 1e-9) ** 3; for (let i = 0; i < 100; i++) all += (N0 * dense * one) / 100; return all - x * dense * 1e-4; }, 0.001, 5),
      });
    },
  },
  {
    id: "turning", name: "Turning against the heat",
    spot: "Polar molecules are in a field, and the temperature, the field or the dipole changes. Or κ is measured at two temperatures.",
    teach: [
      "Put a hundred small compass needles on a tray and shake it. The Earth's field tries to line them up, and the shaking throws them around. At any moment they seem to point anywhere, but if you count carefully, a few more point north than south. That small surplus is all the order there is.",
      "For molecules, the shaking is k T, and lining up with the field gains a molecule p E. What matters is the ratio of the two, and it's tiny: 1 to 7,000 for water at 100,000 volts per meter. The surplus grows with that ratio, and the average of cos θ comes out as p E / (3 k T).",
      "Now multiply by p for each molecule and by N, and you get P = N p² E / (3 k T). The p counts twice, because a stronger dipole is easier to turn and also contributes more once it has turned. T is in the bottom, because twice the shaking leaves half the surplus.",
      "Every molecule also gets stretched, and that part doesn't care about heat. So κ − 1 is a fixed part plus a part that goes as 1/T, and that's how you can tell the two apart from outside.",
    ],
    see: {
      demo: { plot: "polargas" },
      guess: "With the dipole of water, 1.85, κ at 300 K is 1.0098, so κ − 1 is 9.8 thousandths. Now make the dipole about half as strong, 0.95. Will κ − 1 drop to half, to a quarter, or to something else?",
      saw: "It drops to about 3 thousandths. The turning went from 9.3 to about 2.5, which is close to a quarter, because the dipole counts twice. But the 0.5 thousandths from stretching stayed, so the total is a bit more than a quarter.",
    },
    plan: [
      "Change °C to kelvin first.",
      "Split κ − 1 into stretching, which stays the same, and turning, which goes as 1/T.",
      "Change the turning by its rule: N and p² in the top, T in the bottom.",
      "Add the two parts again.",
      "If you only want how well the molecules line up, use p E / (3 k T), without the second p.",
    ],
    say: {
      ask: "If it's as if only one water molecule in many thousands were lined up with the field, how can turning matter at all?",
      points: ["A water molecule has a large dipole built in", "Stretching separates the charges about a million times less than that", "A tiny surplus of large dipoles is still a lot", "There are a huge number of molecules"],
      model: "The dipole of a water molecule is huge compared with anything a field can do by stretching. In water the charges are already about a million times farther apart than a field could pull them. So even if the order is only one part in many thousands, that small surplus of large dipoles adds up to more than all the stretched electrons together.",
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
            q: `A gas of polar molecules is in a closed box. At ${T1} K the turning of its molecules adds ${a} thousandths to κ. How much does it add at ${T2} K, in thousandths?`,
            unit: "thousandths", v, why: `The order goes as 1/T: ${a} × ${T1} / ${T2} = ${num(v)}.`,
            miss: [
              [a * f, "heat-loosens", f > 1 ? "Heat makes the molecules move more, but not into line. It shakes the order away." : "Less heat means less shaking, so there's more order, not less.", `${a} × ${T2} / ${T1} = ${num(a * f)}`],
              [a, "steady-part", "The molecules and their number are the same, but how well they line up depends on the heat.", `Still ${a}`],
              [a / (f * f), "grows-evenly", "The temperature counts only once. It's the dipole that's squared.", `${a} / ${br(f * f)} = ${num(a / (f * f))}`],
            ],
            hint: "The number of molecules is the same. How much order is left when the shaking changes by this factor?",
            sol: [`The box is closed, so it has the same molecules with the same dipoles as before.`, `The shaking k T changes by the factor ${T2} / ${T1} = ${num(f)}, and the order goes as one over that.`, `${a} / ${br(f)} = ${num(v)} thousandths.`],
            sense: f > 1 ? "It's hotter, so there's less order. A gas that can only be stretched wouldn't change at all." : "It's colder, so there's more order. A gas that can only be stretched wouldn't change at all.",
            proof: () => { const y = 1e-3; return (a * order(y / T2 * T1)) / order(y); },
          });
        }
        if (kind === 1) {
          const k = r.pick([2, 3, 0.5, 1.5, 4]), v = a * k * k, how = k === 0.5 ? "half as strong" : `${k} times as strong`;
          return sum(r, {
            q: `In one gas turning adds ${a} ten-thousandths to κ. In another gas with the same density and temperature, each molecule's dipole is ${how}. How much does turning add there, in ten-thousandths?`,
            unit: "ten-thousandths", v, why: `The dipole counts twice: ${a} × ${k}² = ${num(v)}.`,
            miss: [
              [a * k, "grows-evenly", "You counted the dipole once. But it decides how easily a molecule is turned and also how much it contributes once it has turned.", `${a} × ${k} = ${num(a * k)}`],
              [a, "steady-part", "The number of molecules is the same, but each one responds differently.", `Still ${a}`],
              [a / (k * k), "upside-down", k > 1 ? "A stronger dipole responds more, not less." : "A weaker dipole responds less, not more.", `${a} / ${br(k * k)} = ${num(a / (k * k))}`],
            ],
            hint: "There are two ways a stronger dipole helps. What are they?",
            sol: [`The field has a better grip on a stronger dipole, so the order changes by the factor ${k}.`, `Each molecule that lines up also contributes ${k} times as much.`, `Together that's ${k} × ${k} = ${num(k * k)}, and ${a} × ${num(k * k)} = ${num(v)} ten-thousandths.`],
            sense: "Because the dipole counts twice, weak dipoles hardly show up at all, and water stands out.",
            proof: () => { const y = 1e-3; return (a * k * order(y * k)) / order(y); },
          });
        }
        if (kind === 2) {
          const c1 = r.pick([0, 20, 27, 50, 77, 100]), f = r.pick([1.5, 2, 1.2, 1.25]), T1 = c1 + 273, T2 = Math.round(T1 * f), c2 = T2 - 273, v = (a * T1) / T2;
          return sum(r, {
            q: `In a closed box at ${c1} °C, the turning of polar molecules adds ${a} thousandths to κ. The box is heated to ${c2} °C. How much does turning add now, in thousandths?`,
            unit: "thousandths", v, why: `In kelvin that's ${T1} and ${T2}, so ${a} × ${T1} / ${T2} = ${num(v)}.`,
            miss: [
              ...(c1 > 0 ? [[(a * c1) / c2, "celsius", "You compared the temperatures in °C. The shaking counts from −273 °C, so add 273 to both.", `${a} × ${c1} / ${c2} = ${num((a * c1) / c2)}`]] as Sum["miss"] : [[a / 273, "celsius", "You divided by 273, which is only the shift between the two scales. What you need is the ratio of the two temperatures in kelvin.", `${a} / 273 = ${num(a / 273)}`]] as Sum["miss"]),
              [(a * T2) / T1, "heat-loosens", "Heat destroys order, so there has to be less of it afterward, not more.", `${a} × ${T2} / ${T1} = ${num((a * T2) / T1)}`],
              [a, "steady-part", "The box is closed, so the molecules are the same, but how well they line up depends on the heat.", `Still ${a}`],
            ],
            hint: "Change both temperatures to kelvin first.",
            sol: [`In kelvin: ${c1} + 273 = ${T1} and ${c2} + 273 = ${T2}.`, "The order goes as one over the temperature in kelvin.", `${a} × ${T1} / ${T2} = ${num(v)} thousandths.`],
            sense: `The change looks much bigger in °C, but the shaking really grew by ${num((T2 / T1 - 1) * 100, 2)} percent.`,
            proof: () => { const y = 0.3 / T1; return (a * order((y * T1) / T2)) / order(y); },
          });
        }
        const p = r.pick([2, 3, 4, 5, 6.2]), E = r.pick([1, 2, 5, 10]), T = r.pick([250, 300, 350, 400]), v = (KB * T) / (p * 1e-30 * E * 1e5);
        return sum(r, {
          q: `A molecule with a dipole of ${p} × 10⁻³⁰ C m is in a field of ${num(E * 1e5)} volts per meter at ${T} K. Lining up with the field gains it p E, and a typical bump has the energy k T. How many times larger is k T than p E? Use k = 1.38 × 10⁻²³ J/K.`,
          unit: "times", v, why: `k T = ${num(KB * T)} J and p E = ${num(p * E * 1e-25)} J, and their ratio is ${num(v)}.`,
          miss: [
            [1 / v, "upside-down", "You divided the other way around. The energy of a bump is the larger one.", `${num(p * E * 1e-25)} / ${br(KB * T)} = ${num(1 / v)}`],
            [v * 10, "powers-of-ten", "A power of ten went missing. Check the powers in p E and in k T again.", num(v * 10)],
            [v * 3, "stopped-early", "The 3 belongs to the average of cos θ. Here you're only comparing two energies.", `3 × ${num(v)} = ${num(3 * v)}`],
          ],
          hint: "Find both energies in joules, then divide.",
          sol: [`Lining up gains p E = ${p} × 10⁻³⁰ × ${num(E * 1e5)} = ${num(p * E * 1e-25)} J.`, `A bump has k T = 1.38 × 10⁻²³ × ${T} = ${num(KB * T)} J.`, `Divide: ${num(KB * T)} / (${num(p * E * 1e-25)}) = ${num(v)} times.`],
          sense: "So the field hardly has a say. Air breaks down at 3 million volts per meter, and even there the bumps would win easily.",
          proof: () => 1 / (3 * order((p * 1e-30 * E * 1e5) / (KB * T))),
        });
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const s = r.pick([0.5, 1, 2, 3, 4, 5]), t = r.pick([3, 4, 6, 8, 9, 10, 12, 15, 20, 24, 30]), T1 = r.pick([250, 300, 400]), f = r.pick([1.5, 2, 2.5, 3, 0.8]), T2 = T1 * f, v = s + t / f;
          return sum(r, {
            q: `For a gas in a closed box, κ − 1 is ${num(s + t)} thousandths at ${T1} K. Stretching gives ${s} of that and turning gives the rest. What is κ − 1 at ${num(T2)} K, in thousandths?`,
            unit: "thousandths", v, why: `The stretching stays at ${s}. The turning goes as 1/T, so it falls or rises from ${t} to ${num(t / f)}. Together that's ${num(v)}.`.replace("falls or rises", f > 1 ? "falls" : "rises"),
            miss: [
              [(s + t) / f, "one-rule-for-both", "You let the heat change everything. But the springs of the electrons don't notice it, so only the turning changes.", `${num(s + t)} / ${br(f)} = ${num((s + t) / f)}`],
              [t / f, "stopped-early", "That's just the turning. The stretching is still there too.", `${t} / ${br(f)} = ${num(t / f)}`],
              [s + t * f, "heat-loosens", f > 1 ? "Heat destroys order, so the turning has to get smaller." : "Less heat leaves more order, so the turning has to get larger.", `${s} + ${t} × ${num(f)} = ${num(s + t * f)}`],
              [s / f + t, "one-rule-for-both", "You changed the wrong part. Heat doesn't affect the stretching, but it does affect the turning.", `${s} / ${br(f)} + ${t} = ${num(s / f + t)}`],
            ],
            hint: "Split κ − 1 into its two parts. Which one depends on the temperature?",
            sol: [`Turning at ${T1} K: ${num(s + t)} − ${s} = ${t} thousandths.`, `That goes as 1/T, so at ${num(T2)} K it's ${t} / ${br(f)} = ${num(t / f)}.`, `Stretching doesn't depend on heat, so it's still ${s}.`, `Together that's ${s} + ${num(t / f)} = ${num(v)} thousandths.`],
            sense: `However hot it gets, κ − 1 never drops below the ${s} from stretching.`,
            proof: () => { const y = 2e-3; return s + (t * order(y / f)) / order(y); },
          });
        }
        if (kind === 1) {
          const [name, p] = r.pick([["water", 6.2], ["ammonia", 4.9], ["sulfur dioxide", 5.4], ["hydrogen chloride", 3.6], ["chloromethane", 6.3]] as const), E = r.pick([1, 2, 5, 10, 20]), T = r.pick([280, 300, 350, 400, 500]), v = (3 * KB * T) / (p * 1e-30 * E * 1e5);
          return sum(r, {
            q: `A molecule of ${name} has a dipole of ${p} × 10⁻³⁰ C m. In a field of ${num(E * 1e5)} volts per meter at ${T} K, it's as if one molecule out of how many were lined up perfectly, while the others pointed anywhere? Use k = 1.38 × 10⁻²³ J/K.`,
            unit: "", v, why: `The average of cos θ is p E / (3 k T) = ${num(p * E * 1e-25)} / ${br(3 * KB * T)} = 1/${num(v)}.`,
            miss: [
              [v / 3, "stopped-early", "That's k T compared with p E. When you average over all directions in space, the order is only a third of p E / (k T).", `${num(KB * T)} / (${num(p * E * 1e-25)}) = ${num(v / 3)}`],
              [v / 10, "powers-of-ten", "A power of ten went missing. Check the powers in p E and in k T again.", num(v / 10)],
              [v / 9, "upside-down", "The 3 belongs in the bottom of p E / (3 k T), so the number of molecules is 3 k T / (p E).", `${num(KB * T)} / (3 × ${num(p * E * 1e-25)}) = ${num(v / 9)}`],
            ],
            hint: "The average of cos θ is p E / (3 k T). Turn that small number into \"one out of\".",
            sol: [`p E = ${p} × 10⁻³⁰ × ${num(E * 1e5)} = ${num(p * E * 1e-25)} J.`, `3 k T = 3 × 1.38 × 10⁻²³ × ${T} = ${num(3 * KB * T)} J.`, `The average of cos θ is the first divided by the second, which is one part in ${num(v)}.`],
            sense: "And this is already a very strong field. Order in a gas is always this faint.",
            proof: () => 1 / order((p * 1e-30 * E * 1e5) / (KB * T)),
          });
        }
        const [name, p] = r.pick([["steam", 6.2], ["ammonia", 4.9], ["sulfur dioxide", 5.4], ["hydrogen chloride", 3.6], ["chloromethane", 6.3]] as const), T = r.pick([300, 350, 400, 450, 500, 600]), n = r.pick([0.5, 1, 2, 3]), v = ((n * N0 * p * p * 1e-60) / (3 * E0 * KB * T)) * 1000;
        // Denser than this, steam would turn into water at 400 K.
        if (name === "steam" && (T < 400 || (T === 400 && n > 1))) return null;
        return sum(r, {
          q: `${capital(name)} at ${T} K has ${num(n * N0)} molecules in each cubic meter, each with a dipole of ${p} × 10⁻³⁰ C m. How much does turning add to κ, in thousandths? Use ε₀ = 8.85 × 10⁻¹² and k = 1.38 × 10⁻²³ J/K.`,
          unit: "thousandths", v, why: `N p² / (3 ε₀ k T) = ${num(n * N0 * p * p * 1e-60, 4)} / ${br(3 * E0 * KB * T, 4)} = ${num(v / 1000)}.`,
          miss: [
            [v * 3, "stopped-early", "The 3 is missing. It's there because we average over all directions.", `${num((v * 3) / 1000)}`],
            [v / p, "grows-evenly", "The dipole has to be squared, both the plain number and its power of ten.", `${num(n * N0)} × ${p} × 10⁻⁶⁰ = ${num(n * N0 * p * 1e-60)}`],
            [v * 10, "powers-of-ten", "A power of ten went missing. The square of 10⁻³⁰ is 10⁻⁶⁰.", num(v / 100)],
            [(v * T) / (T - 273), "celsius", `You used ${T - 273} °C, but the temperature in k T has to be in kelvin.`, `T = ${T - 273}: ${num((v * T) / (T - 273) / 1000)}`],
          ],
          hint: "Turning adds N p² / (3 ε₀ k T). Do the plain numbers and the powers of ten on separate lines.",
          sol: [`Top: N p² = ${num(n * N0)} × (${p} × 10⁻³⁰)² = ${num(n * N0 * p * p * 1e-60, 4)}.`, `Bottom: 3 ε₀ k T = 3 × 8.85 × 10⁻¹² × 1.38 × 10⁻²³ × ${T} = ${num(3 * E0 * KB * T, 4)}.`, `Divide: ${num(v / 1000)}, or ${num(v)} thousandths.`],
          sense: "Stretching adds less than that in a gas like this. So turning wins, even though hardly any molecules line up.",
          proof: () => { const E = 1e5, one = p * 1e-30, P = n * N0 * one * order((one * E) / (KB * T)); return (P / (E0 * E)) * 1000; },
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const s = r.pick([0.5, 1, 1.5, 2, 3, 4]), b = r.pick([1200, 1800, 2400, 3000, 3600, 4800, 6000]), [T1, T2] = r.pick([[300, 400], [300, 600], [400, 600], [300, 500], [250, 500], [240, 400]] as const), a1 = s + b / T1, a2 = s + b / T2, ask = r.chance(0.6);
        const v = ask ? s : b / T1;
        return sum(r, {
          q: `A gas in a closed box has κ − 1 = ${num(a1)} thousandths at ${T1} K and ${num(a2)} thousandths at ${T2} K. How much of ${ask ? "κ − 1 comes from stretching" : `the value at ${T1} K comes from turning`}, in thousandths?`,
          unit: "thousandths", v, why: `From ${T1} K to ${T2} K the turning drops by ${num(a1 - a2)}, which is 1 − ${T1}/${T2} of what it was. So at ${T1} K the turning is ${num(b / T1)}, and the stretching is the rest, ${num(s)}.`,
          miss: [
            [ask ? b / T1 : s, "stopped-early", ask ? `That's the turning at ${T1} K. The stretching is the rest.` : "That's the stretching, the part that never changes.", ask ? num(b / T1) : `${num(a1)} − ${num(b / T1)} = ${num(s)}`],
            [ask ? a2 : a1 - a2, "one-rule-for-both", ask ? `At ${T2} K there's still some turning left. It fades as 1/T but never quite stops.` : `That's how much turning was lost. At ${T2} K some of it is still there.`, ask ? `All of it taken as stretching: ${num(a2)}` : `${num(a1)} − ${num(a2)} = ${num(a1 - a2)}`],
            [ask ? a1 - a2 : a1, "one-rule-for-both", ask ? "That's the part that changes with the heat, so it belongs to the turning." : "You took all of it as turning. But then it would have to drop exactly as 1/T, and it doesn't.", ask ? `${num(a1)} − ${num(a2)} = ${num(a1 - a2)}` : `All ${num(a1)}`],
          ],
          hint: "Write κ − 1 = s + b / T for both temperatures. When you subtract one from the other, s is gone.",
          sol: [`At each temperature κ − 1 = s + b / T, where s is the stretching and b / T is the turning.`, `Subtract one from the other: ${num(a1)} − ${num(a2)} = ${num(a1 - a2)} = b (1/${T1} − 1/${T2}).`, `So b = ${num(a1 - a2)} / (1/${T1} − 1/${T2}) = ${num(b)}, and the turning at ${T1} K is ${num(b)} / ${T1} = ${num(b / T1)}.`, `The stretching is ${num(a1)} − ${num(b / T1)} = ${num(s)}.`],
          sense: `Check at ${T2} K: ${num(s)} + ${num(b)} / ${T2} = ${num(a2)}. It fits.`,
          proof: () => { const f = (x: number) => x + (a1 - x) * (T1 / T2) - a2, x = solve(f, 0, a2); return ask ? x : a1 - x; },
        });
      }
      if (kind === 1) {
        const t = r.pick([4, 6, 8, 9, 10, 12, 16, 18, 20]), s = r.pick([0.5, 1, 2, 3]), T1 = r.pick([300, 320, 400]), f = r.pick([1.25, 1.5, 2]), T2 = T1 * f, v = s / f + t / (f * f);
        return sum(r, {
          q: `A gas of polar molecules is in an open container, so its pressure stays the same. At ${T1} K, stretching adds ${s} and turning adds ${t} thousandths to κ. The gas is heated to ${num(T2)} K, and some of it flows out. What is κ − 1 now, in thousandths?`,
          unit: "thousandths", v, why: `The gas gets thinner, so both parts are divided by ${num(f)}. The order also drops, so the turning is divided by ${num(f)} once more: ${num(s / f)} + ${num(t / (f * f))} = ${num(v)}.`,
          miss: [
            [s + t / f, "stopped-early", `That's right for a closed box. Here the gas also gets thinner, which divides both parts by ${num(f)}.`, `${s} + ${t} / ${br(f)} = ${num(s + t / f)}`],
            [(s + t) / f, "one-rule-for-both", "You took care of the thinner gas, but the molecules that are left are also shaken harder.", `${num(s + t)} / ${br(f)} = ${num((s + t) / f)}`],
            [(s + t) / (f * f), "one-rule-for-both", "You let the extra shaking affect the stretching too. Stretching only suffers from the smaller number of molecules.", `${num(s + t)} / ${br(f * f)} = ${num((s + t) / (f * f))}`],
          ],
          hint: "At constant pressure, the number of molecules in a cubic meter goes as 1/T. Which parts does that change, and what else changes?",
          sol: [`At constant pressure N goes as 1/T, so the number of molecules in each cubic meter is divided by ${num(f)}.`, `Stretching, N α, falls to ${s} / ${br(f)} = ${num(s / f)}.`, `Turning, N p² / (3 ε₀ k T), falls by that factor and then again because of the extra shaking: ${t} / ${br(f * f)} = ${num(t / (f * f))}.`, `Together that's ${num(s / f)} + ${num(t / (f * f))} = ${num(v)} thousandths.`],
          sense: "That's why these measurements are done in closed boxes, where only the turning changes.",
          proof: () => { const n = (T: number) => 1e5 / (KB * T), y = 2e-3; return (s * n(T2)) / n(T1) + (t * n(T2) * order((y * T1) / T2)) / (n(T1) * order(y)); },
        });
      }
      const p = r.pick([1, 1.5, 2, 2.5, 3, 3.6, 4, 4.9, 5.4, 6.2]), T1 = 300, T2 = r.pick([400, 450, 500, 600]), turn = (T: number) => ((N0 * p * p * 1e-60) / (3 * E0 * KB * T)) * 1000, drop = turn(T1) - turn(T2);
      return sum(r, {
        q: `A gas in a closed box has 2.69 × 10²⁵ molecules in each cubic meter. From ${T1} K to ${T2} K its κ drops by ${num(drop / 1000, 4)}. How strong is the dipole of one molecule, in units of 10⁻³⁰ C m? Use ε₀ = 8.85 × 10⁻¹² and k = 1.38 × 10⁻²³ J/K.`,
        unit: "", v: p, why: `Only the turning, N p² / (3 ε₀ k T), changes. So p² = ${num(drop / 1000, 4)} × 3 ε₀ k / (N (1/${T1} − 1/${T2})) = ${num(p * p * 1e-60)}, and its square root is ${num(p * 1e-30)} C m.`,
        miss: [
          [p * p, "stopped-early", "That's p². You still need to take the square root.", `p² = ${num(p * p)} × 10⁻⁶⁰`],
          [p * Math.sqrt(1 - T1 / T2), "one-rule-for-both", `You took the drop to be all of the turning at ${T1} K. But at ${T2} K some of it is still there.`, `${num(drop / 1000, 4)} = N p² / (3 ε₀ k × ${T1})`],
          [p / Math.sqrt(3), "stopped-early", "The 3 from averaging over all directions is missing.", num(p / Math.sqrt(3))],
        ],
        hint: "Stretching cancels when you take the difference, and what's left is N p² / (3 ε₀ k) × (1/T₁ − 1/T₂).",
        sol: ["Stretching doesn't change with the heat, so the whole drop comes from the turning.", `${num(drop / 1000, 4)} = N p² / (3 ε₀ k) × (1/${T1} − 1/${T2}), and the bracket is ${num(1 / T1 - 1 / T2, 4)}.`, `3 ε₀ k / N = 3 × 8.85 × 10⁻¹² × 1.38 × 10⁻²³ / (2.69 × 10²⁵) = ${num((3 * E0 * KB) / N0, 4)}.`, `p² = ${num(drop / 1000, 4)} × ${num((3 * E0 * KB) / N0, 4)} / ${br(1 / T1 - 1 / T2, 4)} = ${num(p * p * 1e-60)}.`, `The square root is ${num(p * 1e-30)} C m.`],
        sense: `For comparison, water has 6.2 and hydrogen chloride 3.6. We never needed to know the stretching at all.`,
        proof: () => solve((q) => { const add = (T: number) => { const one = q * 1e-30, E = 1e6; return (N0 * one * order((one * E) / (KB * T))) / (E0 * E); }; return add(T1) - add(T2) - drop / 1000; }, 0.1, 20),
      });
    },
  },
  {
    id: "whole-curve", name: "How well they line up in any field",
    spot: "The field isn't weak compared with the heat, so p E is as large as k T or larger. Or you're asked how the directions of the molecules are spread out.",
    teach: [
      "Give each molecule a slider s = cos θ. At the top, s = 1, it points along the field, and at the bottom, s = −1, it points against it. Without a field, every position of the slider is equally common. (We get that from the shape of a ball: slices of equal thickness have equal amounts of skin.)",
      "Switch the field on, and the number of molecules at each position goes as e^(y s), where y is p E divided by k T. It's like the air above the ground, only upside down: most crowded at the top, and thinner by the factor e each time you go down by 1/y.",
      "If y is large, all the molecules crowd just below the ceiling at s = 1, on average 1/y below it. So the average of s is 1 − 1/y. For y = 10, that's 0.9.",
      "If y is small, the numbers hardly change from bottom to top, and that slight tilt gives an average of y / 3. In between, you need the whole formula: (e^y + e^(−y)) / (e^y − e^(−y)) − 1/y.",
    ],
    see: {
      demo: { plot: "align" },
      guess: "At temperature 1 and field 5, how close to 1 is the alignment? Now set the temperature to 2 and leave the field alone. Will the alignment drop to half?",
      saw: "It starts at 0.80, which is 1 − 1/5. At temperature 2 it's about 0.61, much more than half, because the curve is already bent here. Doubling the heat only halves the order on the straight piece at the start.",
    },
    plan: [
      "Find y = p E / (k T), which compares the field with the heat.",
      "If y is about 5 or more, the average of cos θ is 1 − 1/y.",
      "If y is about 0.3 or less, it's y / 3.",
      "In between, put y into the whole formula with e^y and e^(−y).",
      "Check: the result has to lie between 0 and 1, and grow with y.",
    ],
    say: {
      ask: "Why can't the rule \"twice the field, twice the order\" go on forever?",
      points: ["Perfect order means that every molecule points along the field", "You can't do better than that", "So the curve has to bend and creep up to 1", "The straight-line rule only works while the field is weak compared with the heat"],
      model: "Order has a limit. Once every molecule points along the field, a stronger field can't improve anything. So the curve starts out as a straight line, but then it has to bend over and creep up to 1. The simple rule was worked out for a field that's weak compared with the heat, and only there does doubling one double the other.",
    },
    step: "Going deeper: test it at both ends",
    before: { lesson: "statistical-mechanics", what: "why the number of molecules in a state with energy U goes as e^(−U/kT)" },
    make: (r, level): Made | null => {
      const where = r.pick(["Strong dipoles in a very cold gas", "Long molecules with a large dipole", "Tiny grains, each with a strong dipole,", "Dipoles in a cold vapor"]);
      const whole = (y: number) => (Math.exp(y) + Math.exp(-y)) / (Math.exp(y) - Math.exp(-y)) - 1 / y;
      if (level === 1) {
        const kind = r.int(0, 2), y = r.pick([5, 6, 7, 8, 9, 10, 12, 15, 16, 20, 25, 40, 50]);
        if (kind === 0) {
          const v = 100 * (1 - 1 / y);
          return sum(r, {
            q: `${where} are in a very strong field, where p E is ${over(y)}. How well do they line up, in percent of perfect order?`,
            unit: "%", v, why: `For large y the average of cos θ is 1 − 1/y = 1 − 1/${y} = ${num(v / 100)}.`,
            miss: [
              [(100 * y) / 3, "short-rule-too-far", "The rule y / 3 only works for a weak field. Order can't be better than 100 percent.", `${y} / 3 = ${num(y / 3)}`],
              [100 / y, "stopped-early", "That's what's missing from perfect order.", `1 / ${y} = ${num(1 / y)}`],
              [100, "all-in-line", "Very nearly, but the bumps still tip each molecule a little to one side.", "All lined up"],
              [100 * (1 - 3 / y), "short-rule-too-far", "The 3 belongs to the rule for a weak field. In a strong one, 1/y is missing, not 3/y.", `1 − 3/${y} = ${num(1 - 3 / y)}`],
            ],
            hint: "e^(−y) is practically zero here. What's left of (e^y + e^(−y)) / (e^y − e^(−y)) − 1/y?",
            sol: [`Here y = p E / (k T) = ${y}, so e^(−y) is practically zero.`, "Then the first term of the formula is e^y / e^y = 1.", `That leaves 1 − 1/y = 1 − ${num(1 / y)} = ${num(v / 100)}, or ${num(v)} percent.`],
            sense: "That's close to perfect, but the last bit is never quite reached.",
            proof: () => 100 * order(y),
          });
        }
        if (kind === 1) {
          const v = y, o = 100 * (1 - 1 / y);
          return sum(r, {
            q: `${where} are supposed to line up to ${num(o)} percent of perfect order. How many times as large as k T does p E have to be?`,
            unit: "times", v, why: `1 − 1/y = ${num(o / 100)}, so 1/y = ${num(1 / y)} and y = ${y}.`,
            miss: [
              [(3 * o) / 100, "short-rule-too-far", "You used y / 3. That rule is for a field that's weak compared with the heat, and here the order is almost perfect.", `3 × ${num(o / 100)} = ${num((3 * o) / 100)}`],
              [3 * y, "short-rule-too-far", "The 3 belongs to the rule for a weak field. In a strong one, just 1/y is missing.", `3 / ${br(1 / y)} = ${num(3 * y)}`],
              [1 / (o / 100), "upside-down", "You took one over the order itself. It's the part missing from perfect order that equals 1/y.", `1 / ${br(o / 100)} = ${num(100 / o)}`],
            ],
            hint: "How much is missing from perfect order? In a strong field, that's 1/y.",
            sol: [`In a strong field the order is 1 − 1/y.`, `Here ${num(100 - o)} percent is missing, so 1/y = ${num(1 / y)}.`, `y = 1 / ${br(1 / y)} = ${y}.`],
            sense: "The last few percent are the hardest. To cut what's missing in half, you have to double the field.",
            proof: () => solve((x) => order(x) - o / 100, 1, 200),
          });
        }
        const small = r.pick([0.03, 0.06, 0.09, 0.12, 0.15, 0.18, 0.21, 0.24, 0.27, 0.3]), v = (100 * small) / 3;
        return sum(r, {
          q: `${where} are in a field where p E is only ${small} times k T. How well do they line up, in percent of perfect order?`,
          unit: "%", v, why: `For small y the average of cos θ is y / 3 = ${small} / 3 = ${num(v / 100)}.`,
          miss: [
            [100 * small, "stopped-early", "That's p E / (k T) itself. When you average over all directions in space, only a third of it is left.", `${num(100 * small)}%`],
            [300 * small, "upside-down", "The 3 belongs in the bottom.", `3 × ${small} = ${num(3 * small)}`],
            [100, "all-in-line", "The bumps are far stronger than the field here, so there's only a faint surplus along it.", "All lined up"],
          ],
          hint: "The field is weak compared with the heat. Which short rule works then?",
          sol: [`y = ${small} is small, so we can use the straight start of the curve.`, `The average of cos θ is y / 3 = ${num(v / 100)}, or ${num(v)} percent.`],
          sense: "Ordinary fields never get single molecules even this far.",
          proof: () => 100 * order(small),
        });
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const y = r.pick([0.8, 1, 1.2, 1.5, 1.8, 2, 2.2, 2.5, 2.8, 3, 3.5, 4]), up = Math.exp(y), dn = Math.exp(-y), first = (up + dn) / (up - dn), v = 100 * whole(y), r3 = (x: number) => round(x, 4);
          return sum(r, {
            q: `${where} are in a field where p E is ${over(y)}. How well do they line up, in percent of perfect order? (e^${y} = ${num(up, 4)} and e^(−${y}) = ${num(dn, 3)}.)`,
            unit: "%", v, why: `(${num(up, 4)} + ${num(dn)}) / (${num(up, 4)} − ${num(dn)}) = ${num(first, 4)}. Subtract 1/y = ${num(1 / y)}, and ${num(v / 100)} is left.`,
            miss: [
              [(100 * y) / 3, "short-rule-too-far", `The rule y / 3 is only for the straight start of the curve, and at y = ${y} it's already bent.`, `${y} / 3 = ${num(y / 3)}`],
              [100 * (1 - 1 / y), "short-rule-too-far", "1 − 1/y is for a very strong field, where e^(−y) is practically zero. Here it still matters.", `1 − 1/${y} = ${num(1 - 1 / y)}`],
              [100 / first, "upside-down", "The fraction is upside down, and the 1/y is missing.", `${num(1 / first)}`],
            ].filter(([x]) => (x as number) > 2) as Sum["miss"],
            hint: "Put y into (e^y + e^(−y)) / (e^y − e^(−y)) − 1/y.",
            sol: [`y is neither small nor very large, so we need the whole formula.`, `Sum: ${num(up, 4)} + ${num(dn)} = ${num(r3(up + dn), 4)}. Difference: ${num(up, 4)} − ${num(dn)} = ${num(r3(up - dn), 4)}.`, `Divide: ${num(first, 4)}. Then subtract 1/y = ${num(1 / y)}.`, `That leaves ${num(v / 100)}, or ${num(v)} percent.`],
            sense: `The short rule would say ${num((100 * y) / 3)} percent${y > 3 ? ", which is better than perfect" : ", which is too much"}.`,
            proof: () => 100 * order(y),
          });
        }
        if (kind === 1) {
          const th = r.pick([20, 25, 30, 40, 45, 50, 60, 70, 75, 80, 100, 110, 120, 135]), c = Math.cos((th * Math.PI) / 180), v = 50 * (1 - c);
          return sum(r, {
            q: `Without a field, molecules point in all directions equally often. What percent of them point less than ${th}° away from a particular direction, say straight up?`,
            unit: "%", v, why: `For these, cos θ is between ${num(c, 4)} and 1. All values of cos θ from −1 to 1 are equally common, so it's (1 ${c < 0 ? "+" : "−"} ${num(Math.abs(c), 4)}) / 2 = ${num(v / 100)}.`,
            miss: [
              [(100 * th) / 180, "grows-evenly", "You spread out the angles evenly. But a ball has little skin around its poles and a lot around its middle. It's cos θ that's spread evenly.", `${th} / 180 = ${num(th / 180)}`],
              [100 * (1 - c), "stopped-early", "The values of cos θ run from −1 to 1, which is a range of 2, not 1.", `1 ${c < 0 ? "+" : "−"} ${num(Math.abs(c), 4)} = ${num(1 - c, 4)}`],
              [50 * (1 + c), "stopped-early", `That's the share of all the others, more than ${th}° away.`, `(1 ${c < 0 ? "−" : "+"} ${num(Math.abs(c), 4)}) / 2 = ${num((1 + c) / 2)}`],
            ].filter(([x]) => (x as number) < 100) as Sum["miss"],
            hint: "All values of cos θ from −1 to 1 are equally common. How much of that range belongs to these directions?",
            sol: ["Draw all the molecules as arrows from the center of a ball. Slices of equal thickness have equal skin, so all values of cos θ are equally common.", `Directions within ${th}° have cos θ between cos ${th}° = ${num(c, 4)} and 1.`, `That's a range of ${num(1 - c, 4)} out of 2, so ${num(v / 100)}, or ${num(v)} percent.`],
            sense: th === 60 ? "A cone that opens 60° to every side looks huge, but it only holds a quarter of the directions." : "As a check, 90° has to give half and 180° has to give all of them.",
            proof: () => (100 * area((t) => Math.sin(t), 0, (th * Math.PI) / 180)) / area((t) => Math.sin(t), 0, Math.PI),
          });
        }
        const y = r.pick([1, 1.5, 2, 2.5, 3, 4, 5]), T1 = r.pick([10, 20, 30, 50, 100, 200, 300]), f = r.pick([2, 3, 4, 5]), y2 = y / f, v = y2;
        return sum(r, {
          q: `For some molecules at ${T1} K, p E is ${over(y)}. They're warmed to ${T1 * f} K in the same field. What is y = p E / (k T) now?`,
          unit: "", v, why: `p E stays the same and k T is ${f} times as large, so y is ${num(y)} / ${f} = ${num(y2)}.`,
          miss: [
            [y * f, "heat-loosens", "Heat works against the field, so the field counts for less when it gets warmer.", `${num(y)} × ${f} = ${num(y * f)}`],
            [y, "steady-part", "The field and the dipoles are the same. But y compares them with the heat, and that has changed.", `Still ${num(y)}`],
            [y / (f * f), "grows-evenly", "The temperature counts only once in y.", `${num(y)} / ${f * f} = ${num(y / (f * f))}`],
          ],
          hint: "Which of p, E, k and T has changed, and is it in the top or the bottom?",
          sol: ["p E doesn't depend on the temperature.", `k T is ${f} times as large at ${T1 * f} K.`, `So y = ${num(y)} / ${f} = ${num(y2)}.`],
          sense: `The order goes from ${num(100 * whole(y), 2)} to ${num(100 * whole(y2), 2)} percent. ${y2 < 0.5 ? "From here on, the short rule y / 3 works well." : "That's still on the bent part of the curve."}`,
          proof: () => { const pE = y * KB * T1; let n = 0; for (let i = 0; i < 1000; i++) n += pE / 1000 / (KB * T1 * f); return n; },
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const y = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2, 2.5, 3]), c = r.pick([0, 0.5, -0.5, 0.8]), up = Math.exp(y), dn = Math.exp(-y), at = Math.exp(y * c), v = (100 * (up - at)) / (up - dn), flat = 50 * (1 - c), th = { 0: "90°", 0.5: "60°", "-0.5": "120°", 0.8: "37°" }[String(c)];
        return sum(r, {
          q: `Dipoles are in a field where p E is ${over(y)}. What percent of them point less than ${th} away from the field, so that cos θ is above ${num(c)}? (e^${y} = ${num(up, 4)}, e^(−${y}) = ${num(dn, 4)}${c === 0 ? "" : `, e^(${num(y * c)}) = ${num(at, 4)}`}.)`,
          unit: "%", v, why: `Add up e^(y s) from s = ${num(c)} to 1 and divide by the sum from −1 to 1: (${num(up, 4)} − ${num(at, 4)}) / (${num(up, 4)} − ${num(dn, 4)}) = ${num(v / 100)}.`,
          miss: [
            [flat, "steady-part", "That's right without a field. With the field on, directions along it are more common.", `(1 ${c < 0 ? "+" : "−"} ${num(Math.abs(c))}) / 2 = ${num(flat / 100)}`],
            [100 - v, "stopped-early", "That's the share of the molecules that point farther away.", `(${num(at, 4)} − ${num(dn, 4)}) / (${num(up, 4)} − ${num(dn, 4)}) = ${num(1 - v / 100)}`],
            [100 * whole(y), "stopped-early", "That's the average of cos θ, the order. The question is how many molecules point into this cone.", num(whole(y))],
            [Math.min(99, (100 * at) / up), "stopped-early", "You compared just two single directions. You have to add up all the directions in between.", `${num(at, 4)} / ${br(up, 4)} = ${num(at / up)}`],
          ],
          hint: "The number at each s goes as e^(y s), and the sum over a range of s is how much e^(y s) / y climbs there.",
          sol: [`Without a field, all values of s = cos θ are equally common. With it, the number at each s goes as e^(y s).`, `The curve whose slope is e^(y s) is e^(y s) / y, so the sum from ${num(c)} to 1 is (e^${y} − ${c === 0 ? "1" : `e^(${num(y * c)})`}) / y.`, `The sum from −1 to 1 is (e^${y} − e^(−${y})) / y. When you divide, the y cancels.`, `(${num(up, 4)} − ${num(at, 4)}) / (${num(up, 4)} − ${num(dn, 4)}) = ${num(v / 100)}, or ${num(v)} percent.`],
          sense: `Without a field it would be ${num(flat)} percent. The field has pulled some more into the cone.`,
          proof: () => (100 * area((s) => Math.exp(y * s), c, 1)) / area((s) => Math.exp(y * s), -1, 1),
        });
      }
      if (kind === 1) {
        const p = r.pick([2, 3, 3.6, 4.9, 5.4, 6.2, 8, 10]), T = r.pick([4, 10, 20, 50, 77, 100, 300]), y = r.pick([5, 8, 10, 20]), v = (y * KB * T) / (p * 1e-30) / 1e6;
        return sum(r, {
          q: `Molecules with a dipole of ${p} × 10⁻³⁰ C m are held at ${T} K. They can turn freely. How strong a field do you need to line them up to ${num(100 * (1 - 1 / y))} percent of perfect order, in millions of volts per meter? Use k = 1.38 × 10⁻²³ J/K.`,
          unit: "", v, why: `For this order, 1 − 1/y, we need y = ${y}. So E = ${y} k T / p = ${num(v * 1e6)} volts per meter.`,
          miss: [
            [(3 * (1 - 1 / y) * KB * T) / (p * 1e-30) / 1e6, "short-rule-too-far", "You used y / 3 for the order. This close to perfect order the curve has long been bent, and it takes a much stronger field.", `y = 3 × ${num(1 - 1 / y)} = ${num(3 * (1 - 1 / y))}`],
            [v / y, "stopped-early", "That's the field where p E is just as large as k T. It only gives 31 percent.", `k T / p = ${num((v / y) * 1e6)}`],
            [v * 10, "powers-of-ten", "A power of ten went missing. −23 + 30 is 7.", num(v * 10)],
          ],
          hint: "First find y from the order, using 1 − 1/y. Then p E = y k T.",
          sol: [`What's missing from perfect order is 1/y = ${num(1 / y)}, so y = ${y}.`, `y is p E / (k T), so p E = ${y} × 1.38 × 10⁻²³ × ${T} = ${num(y * KB * T)} J.`, `E = ${num(y * KB * T)} / (${p} × 10⁻³⁰) = ${num(v * 1e6)} volts per meter, or ${num(v)} million.`],
          sense: v > 30 ? "No insulator can take a field like that. You can't line up single molecules this way unless it's very cold." : v > 3 ? "Air would break down at 3 million, but in a vacuum you can make fields like this." : "At temperatures this low, it can really be done.",
          proof: () => solve((E) => order((p * 1e-30 * E * 1e6) / (KB * T)) - (1 - 1 / y), v / 50, v * 3),
        });
      }
      const ratio = r.chance(0.5), y = r.pick(ratio ? [1, 1.5, 2, 2.5, 3, 4] : [0.5, 1, 1.5, 2, 2.5, 3, 4]), v = Math.exp(2 * y);
      if (ratio) return sum(r, {
        q: `In a strong field, p E is ${over(y)}. Compare two equally small cones, one along the field and one against it. How many times as many molecules point into the first one?`,
        unit: "times", v, why: `Along the field the energy is −p E, and against it it's +p E. The difference is ${num(2 * y)} k T, so the ratio is e^${num(2 * y)} = ${num(v)}.`,
        miss: [
          [Math.exp(y), "stopped-early", "That's the ratio between along the field and at right angles to it. From against the field to along it, the energy changes by twice as much.", `e^${y} = ${num(Math.exp(y))}`],
          [2 * y, "short-rule-too-far", "You gave the exponent as the answer. The ratio is e to that power.", `2 × ${y} = ${num(2 * y)}`],
          [1 + 2 * y, "short-rule-too-far", "You used 1 + x for e^x. That only works for a tiny x, which means a field that's weak compared with the heat.", `1 + ${num(2 * y)} = ${num(1 + 2 * y)}`],
        ],
        hint: "What's the energy along the field, and what is it against the field? The number of molecules goes as e^(−U/kT).",
        sol: ["Along the field U = −p E, and against it U = +p E.", `So the numbers of molecules go as e^${y} and e^(−${y}).`, `Their ratio is e^(2 × ${y}) = ${num(v)}.`],
        sense: `For water at 100,000 volts per meter it would be 7,001 to 6,999, but here y isn't tiny anymore.`,
        proof: () => area((s) => Math.exp(y * s), 0.9999, 1, 10) / area((s) => Math.exp(y * s), -1, -0.9999, 10),
      });
      const E = y * whole(y);
      return sum(r, {
        q: `In a strong field, p E is ${over(y)}. A dipole at right angles to the field has zero energy. How far below zero is the average energy of the dipoles, in units of k T? (${num((Math.exp(y) + Math.exp(-y)) / (Math.exp(y) - Math.exp(-y)), 4)} is the value of (e^y + e^(−y)) / (e^y − e^(−y)).)`,
        unit: "k T", v: E, why: `The energy is −p E cos θ. The average of cos θ is ${num(whole(y))}, so on average it's ${y} × ${num(whole(y))} = ${num(E)} k T below zero.`,
        miss: [
          [y, "all-in-line", "That's for a dipole that points exactly along the field. On average they don't.", `${y} k T`],
          [(y * y) / 3, "short-rule-too-far", "You used y / 3 for the average of cos θ, but here the curve is already bent.", `${y} × ${num(y / 3)} = ${num((y * y) / 3)}`],
          [whole(y), "stopped-early", "That's the average of cos θ. The energy is p E times that.", num(whole(y))],
        ],
        hint: "First find the average of cos θ from the whole formula. Then use U = −p E cos θ.",
        sol: [`The average of cos θ is ${num(whole(y) + 1 / y, 4)} − 1/${y} = ${num(whole(y))}.`, "The energy is p E cos θ below zero, and p E is the same at every angle.", `On average that's ${y} k T × ${num(whole(y))} = ${num(E)} k T.`],
        sense: `It's less than the ${y} k T of perfect order, as it has to be.`,
        proof: () => area((s) => y * s * Math.exp(y * s), -1, 1) / area((s) => Math.exp(y * s), -1, 1),
      });
    },
  },
  {
    id: "who-can-follow", name: "Which part of a material responds", concept: true,
    spot: "κ is measured for different molecules, at different temperatures, or with a field that flips faster and faster, and you're asked what that says about the molecules.",
    teach: [
      "Picture people moving to music. A couple that has to turn around in a crowd can follow a slow waltz, but if you speed up the music, they give up and stand still. Someone just tapping a finger can follow even very fast music. A material has three kinds of dancers: molecules that turn, whole atoms that shift against each other, and electrons.",
      "If the field changes slowly, everything that can move joins in, and water has κ = 80. Light flips about a million billion times a second, and then only the electrons are left, so κ is just 1.8. The electrons do much the same thing in both cases.",
      "Then there's heat, which only disturbs the turning. So if you warm a gas in a closed box and κ − 1 drops, some of its molecules turn. If it doesn't change, they're only being stretched.",
      "And which molecules can turn? Only those with a plus end and a minus end. Draw an arrow for each bond, from minus to plus, and put the arrows together. In a straight or evenly built molecule they cancel, and in a bent or lopsided one something is left over.",
    ],
    see: {
      demo: { plot: "polargas" },
      guess: "This gas has dipoles, and its line slopes. Pull the dipole down to 0. What happens to the slope, and does the line drop to zero?",
      saw: "The line goes flat, but it doesn't drop to zero. It stays at 0.5 thousandths, which is the stretching. So the slope tells you about turning, and the height at the far left tells you about stretching.",
    },
    plan: [
      "Start with the shape. Draw the arrows of the bonds and see if they cancel.",
      "Does κ − 1 change with the heat, in a closed box? Then something turns.",
      "How fast does the field flip? Cross out whatever can't keep up: first the turning molecules, then the shifting atoms.",
      "Is the molecule free to turn, or is it held in a crystal?",
      "Whatever is left gives you κ.",
    ],
    say: {
      ask: "A glass plate stays cool in a microwave oven while the soup on it gets hot. Why?",
      points: ["Water molecules are dipoles and turn with the field", "They're always a little late and get dragged along among their neighbors, which makes heat", "Hardly anything in glass can turn", "The electrons in the glass keep up easily and give back all the energy they take"],
      model: "In the soup, the water molecules try to turn with the field, which flips about 5 billion times a second. They're always a little late, so they get dragged through their neighbors, and that makes heat. In glass everything is held in place. Only the electrons and atoms shift a little, and they follow so easily that they give back nearly all the energy they take. So the glass mostly gets its warmth from the soup.",
    },
    step: "Too slow for light",
    before: { lesson: "refractive-index", what: "how electrons that swing in the light make it seem slower, and what n is" },
    make: fromCases({
      1: [
        (r) => {
          const [name, shape, polar, why] = r.pick([
            ["Carbon dioxide", "a straight row, O C O", false, "The two halves pull in opposite directions and cancel."],
            ["Water", "bent like a wide V, with the oxygen at the tip", true, "Both halves partly point toward the open side, and those parts add up."],
            ["Carbon disulfide", "a straight row, S C S", false, "The two halves pull in opposite directions and cancel."],
            ["Hydrogen chloride", "one hydrogen and one chlorine, and the chlorine holds the electrons more tightly", true, "There's only one arrow, so nothing can cancel it."],
            ["Nitrogen", "two equal atoms", false, "The two ends are the same, so neither has a reason to be plus or minus."],
            ["Ammonia", "a low pyramid, with the nitrogen at the top and three hydrogens below", true, "The three arrows all partly point from the top toward the base, and those parts add up."],
            ["Methane", "a carbon in the middle and four hydrogens, evenly spread around it in space", false, "Four equal arrows spread evenly in all directions cancel."],
          ] as const);
          return {
            question: `${name}: ${shape}. Does this molecule have a plus end and a minus end of its own, even without a field?`,
            right: [polar ? "Yes, it's polar" : "No, it's nonpolar", why],
            wrong: [
              polar ? ["No, because the whole molecule is neutral", "Neutral only means there's as much plus as minus. The middle of the plus can still be in a different place from the middle of the minus.", "arrows-as-numbers"] : [name === "Nitrogen" ? "Yes, because every atom has plus and minus in it" : "Yes, because each of its bonds has a plus and a minus end", name === "Nitrogen" ? "It does have both, but their middles are in the same place." : "Each bond does. But arrows that point in opposite directions cancel.", "arrows-as-numbers"],
              ["Only when it's warm enough", "Heat knocks the molecule around, but it doesn't give it a dipole or take one away.", "heat-loosens"],
            ],
            solution: ["Draw an arrow for each bond, from its minus end to its plus end.", `Now look at the shape: ${shape}.`, why],
            sense: polar ? "A field turns a molecule like this, and κ of the gas drops when you warm it." : "A field can only stretch a molecule like this, so κ doesn't depend on the heat.",
            because: polar ? "In a closed box, κ − 1 of this gas drops when you warm it, and that shows that something turns." : "In a closed box, κ of this gas is the same at every temperature, so nothing in it turns.",
          };
        },
        (r) => {
          const change = r.chance(0.5), who = r.pick(PEOPLE), T2 = r.pick([400, 500, 600]), hot = num(0.4 + (6 * 300) / T2);
          return {
            question: `${who} warms a gas in a closed box. At 300 K κ − 1 is ${change ? "6.4" : "0.9"} thousandths, and at ${T2} K it is ${change ? hot : "still 0.9"}. What does that tell you about its molecules?`,
            right: change ? ["They're polar, and heat disturbs their order", "Only turning depends on the heat, so something in this gas must be turning."] : ["They're nonpolar and are only stretched", "Heat doesn't change how stiffly electrons are held, so the stretching stays the same."],
            wrong: change ? [
              ["They're nonpolar, and heat makes them stiffer", "The springs of the electrons don't notice the heat. If stretching were all there was, nothing would change.", "familiar-cause"],
              ["There are fewer of them in the box now", "The box is closed, so every molecule is still there.", "familiar-cause"],
            ] : [
              ["They don't respond to the field at all", "Then κ − 1 would be zero. It's small and steady, but it isn't zero.", "steady-part"],
              ["They're strong dipoles that heat can't disturb", "Heat disturbs every dipole the size of a molecule, and a strong one would show it most clearly.", "all-in-line"],
            ],
            solution: ["κ − 1 has two parts. Stretching doesn't depend on the heat, and turning goes as one over the temperature in kelvin.", change ? "Here κ − 1 changes even though no molecule can leave, so part of it must be turning." : "Here nothing changes, so there's no turning.", change ? "Molecules that a field can turn have a plus end and a minus end, so they're polar." : "So the molecules have no dipole of their own, and the 0.9 comes from their stretched electrons."],
            sense: "This is how people worked out the shapes of molecules long before anyone could see them.",
            because: change ? "Plot κ − 1 against 1/T and you get a line that slopes. A slope means there's a dipole." : "Plot κ − 1 against 1/T and you get a flat line. No slope means no dipole.",
          };
        },
        (r) => {
          const [fast, how] = r.pick([["visible light", "a million billion times"], ["green light from a laser", "a million billion times"], ["the light of a lamp", "several hundred trillion times"]] as const);
          return {
            question: `Water has κ = 80 in a steady field. In ${fast} the field flips ${how} a second, and water behaves as if κ were only 1.8. Why?`,
            right: ["In light, the molecules have no time to turn around", "Only their electrons can keep up. An electron is very light, while a whole molecule crowded by neighbors is much too slow."],
            wrong: [
              ["Light takes away the dipole of the molecules", "The molecules stay bent, so they keep their dipole. They're just too slow to follow.", "time-forgotten"],
              ["The light heats the water, and that destroys the order", "Even boiling water has a κ of about 55 in a steady field, so heat can't be the reason.", "familiar-cause"],
            ],
            solution: ["In a steady field two things respond: whole molecules turn, and electrons shift.", "To follow light, a molecule would have to turn around in far less than a trillionth of a second. It hardly begins to move.", "Electrons can do it. So their part is what's left, and it gives 1.8, the square of the refractive index 1.33."],
            sense: "For gases without dipoles, κ and the square of the refractive index are nearly the same, because only electrons respond in both cases.",
            because: "Lower the frequency from light down to radio waves, and the 80 comes back. So nothing about the molecules had changed.",
          };
        },
      ],
      2: [
        (r) => {
          const [name, k, n2, polar] = r.pick([["Benzene", 2.28, 2.25, false], ["Acetone", 21, 1.85, true], ["Liquid paraffin", 2.2, 2.2, false], ["Alcohol", 25, 1.85, true], ["Carbon tetrachloride", 2.24, 2.13, false], ["Glycerin", 42, 2.17, true]] as const);
          return {
            question: `For the liquid ${name.toLowerCase()}, κ is ${k} in a slow field, and the square of its refractive index for light is ${n2}. What does comparing the two tell you?`,
            right: polar ? ["Its molecules turn in the slow field, but not in light", `They're polar. The electrons account for the ${n2}. Everything above that comes from something slow, the turning.`] : ["Its molecules have no dipoles of their own", "They're nonpolar, and electrons do nearly all of the work in both cases. If something slow took part, κ would be much bigger in the slow field than in light."],
            wrong: polar ? [
              ["One of them must be a mistake, because κ is always n²", "That's only true if the same things respond in both cases. Light is too fast for whole molecules.", "time-forgotten"],
              ["Its electrons are held very loosely", "Then light would show it as well, because loose electrons would make n large too.", "familiar-cause"],
            ] : [
              ["Its molecules are strong dipoles, all lined up even in light", "No molecule can turn fast enough for light. And if dipoles could turn, you'd see it in the slow field.", "all-in-line"],
              ["Its molecules don't respond to the field at all", "Then both numbers would be 1. They're nearly equal, but they aren't 1.", "steady-part"],
            ],
            solution: [`Light is too fast for everything except electrons, so ${n2} is what the electrons give.`, `In a slow field everything can respond, and the result is ${k}.`, polar ? `The big difference comes from something slow, molecules that turn. So they must have dipoles of their own.` : "The two are nearly equal, so hardly anything slow takes part. The molecules have no dipoles of their own."],
            sense: polar ? "Water is the extreme case, with 80 and 1.8." : "Pure oils behave much like this, which is why oil warms up so slowly in a microwave oven.",
            because: polar ? "Freeze the liquid, and in the same slow field κ drops to a few units. The electrons are all still there, but nothing can turn quickly anymore." : "Warm it, and κ changes only a little, as the liquid expands. Dipoles that turn would react to the heat much more.",
          };
        },
        (r) => {
          const [ice, water] = r.pick([["frozen berries", "a cup of cold water"], ["an ice cube", "a spoonful of water"], ["frozen soup", "soup from the refrigerator"], ["frozen bread dough", "fresh dough"]] as const);
          return {
            question: `In a microwave oven ${water} gets hot quickly, but at first hardly anything happens to ${ice}. Once a wet spot forms, that spot heats up much faster than the rest. Why?`,
            right: ["The water molecules in ice can't turn quickly", "A molecule held in a crystal turns far too slowly for this field. In liquid water it follows a little late, and that makes heat."],
            wrong: [
              ["Ice has far fewer molecules in it than water", "It has only about 8 percent fewer in the same space. That can't make such a big difference.", "familiar-cause"],
              ["The water molecules in ice have no dipole", "They have the same shape, so they have the same dipole. What they've lost is the freedom to turn quickly.", "time-forgotten"],
              ["Ice reflects the waves like a mirror", "Most of the waves go right through it, and that's why they do so little to it.", "familiar-cause"],
            ],
            solution: ["The oven heats by turning molecules, with a field that flips about 5 billion times a second.", "In water they follow a little late, so they get dragged through their neighbors, and that makes heat.", "In ice each molecule is held by its neighbors and hardly turns at all in such a short time.", "Where some ice has melted, the water takes in much more energy and melts the ice around it."],
            sense: "That's why the defrost setting has pauses, to give the heat time to spread.",
            because: "In a field that changes only a few times a second, ice responds about as strongly as water. So its molecules can turn, just not quickly.",
          };
        },
        (r) => {
          const [one, two] = r.pick([["Chlorine", "a flat ring of carbon"], ["Fluorine", "a flat ring of carbon"], ["Bromine", "a flat ring of carbon"]] as const);
          return {
            question: `Two kinds of molecules are both built from ${two} with two ${one.toLowerCase()} atoms on the rim. In the first kind the two sit exactly opposite each other, and in the second they're right next to each other. You warm each gas in a closed box. How does κ − 1 change?`,
            right: ["It stays for the first kind and drops for the second", "Opposite each other, the two arrows cancel. Next to each other, they add up to a dipole, and heat disturbs its order."],
            wrong: [
              ["It drops for both, because both have two of these atoms", "Both do have the same two arrows. But arrows can cancel, and in the first kind they do.", "arrows-as-numbers"],
              ["It stays for both, because they're made of the same atoms", "What matters is where the atoms sit. The same arrows can cancel or add up.", "arrows-as-numbers"],
              ["It rises for both, because heat lets them turn more easily", "Heat does make them turn around more, but in all directions. That's less order, not more.", "heat-loosens"],
            ],
            solution: [`Each ${one.toLowerCase()} atom holds electrons tightly and gives the molecule an arrow along its bond.`, "Opposite each other, the two arrows cancel. This molecule is only stretched, so heat doesn't matter.", "Next to each other, the two arrows point mostly the same way. This molecule has a dipole, and its order goes as 1/T."],
            sense: "Chemists really did tell twins like these apart this way.",
            because: "The first kind looks the same after half a turn. If one end were plus, it would now be on the other side, so the molecule can't have a plus end.",
          };
        },
        (r) => {
          const [solid, k, n2] = r.pick([["Kitchen salt", 5.9, 2.4], ["Potassium chloride", 4.8, 2.2], ["Lithium fluoride", 9, 1.9]] as const);
          return {
            question: `${solid} is a crystal of plus and minus atoms. Its κ is ${k} for radio waves, but the square of its refractive index for light is only ${n2}. It has no molecules that could turn. Where does the difference come from?`,
            right: ["Plus and minus atoms shift too, but too slowly for light", "Whole atoms are thousands of times heavier than electrons. They can keep up with radio waves, but not with light."],
            wrong: [
              ["Radio waves pull the electrons farther, because they're longer", "The same field moves the electrons just about as far in both cases. What matters is what can keep up.", "familiar-cause"],
              ["The crystal has a hidden dipole that light removes", "It has none, because every plus atom has minus atoms evenly around it. And light doesn't change that.", "time-forgotten"],
            ],
            solution: [`For light only the electrons are fast enough, and they give ${n2}.`, "In a slower field the plus atoms are pulled one way and the minus atoms the other way.", `Nothing has to turn around, so they're faster than turning molecules, but still much slower than electrons. They make up the rest, from ${n2} to ${k}.`],
            sense: "In between, in the infrared, a crystal like this absorbs light strongly, right around where its atoms naturally swing.",
            because: "In a diamond all the atoms are alike, so a field can't shift one kind against another. There κ in a slow field and n² for light are nearly the same.",
          };
        },
      ],
      3: [
        (r) => {
          const [name, a, b, c] = r.pick([["A clear liquid", 30, 4, 2], ["A liquid from an unlabeled bottle", 18, 3, 2], ["An unknown liquid", 45, 5, 2.2]] as const);
          return {
            question: `${name} has κ = ${a} for a field that flips a thousand times a second, κ = ${b} in the infrared, and κ = ${c} for visible light. How much of the first κ comes from molecules that turn?`,
            right: [`${num(a - b)}`, `Between the first value and the second, the turning has dropped out: ${a} − ${b} = ${num(a - b)}.`],
            wrong: [
              [`${num(a - c)}`, `That's everything except the electrons and empty space. From ${b} to ${c} it's the shifting atoms that drop out.`, "stopped-early", [`${a} − ${c} = ${num(a - c)}`]],
              [`${a}`, "That's everything together, with the electrons, the shifting atoms and the 1 of empty space.", "one-rule-for-both"],
              [`${num(b - c)}`, "That's the part of the shifting atoms. They keep up longer than molecules that have to turn.", "time-forgotten", [`${b} − ${c} = ${num(b - c)}`]],
            ],
            solution: ["Turn up the frequency and see what drops out. The turning molecules go first, then the shifting atoms, and the electrons last.", `At a thousand flips a second everything takes part: ${a}.`, `In the infrared the turning is gone but the atoms still shift: ${b}. For light only the electrons are left: ${c}.`, `So the turning gave ${a} − ${b} = ${num(a - b)}.`],
            sense: `The atoms give ${num(b - c)}, the electrons ${num(c - 1)}, and empty space 1. With the turning, that adds up to ${a} again.`,
            because: "Freeze the liquid so that no molecule can turn quickly, and even a slow field gives not much more than the infrared value.",
          };
        },
        (r) => {
          const [what, field] = r.pick([["thin steam", "a strong laser beam"], ["ammonia gas", "a beam of ultraviolet light"], ["steam at 400 K", "green light"]] as const);
          return {
            question: `The molecules of ${what} are polar. In a steady field most of κ − 1 comes from turning, and heating lowers it. Now you get κ from the refractive index for ${field} instead, as n². How does this κ − 1 change when the gas is heated in a closed box?`,
            right: ["It doesn't change", "Light is too fast for turning. Only the electrons respond, and they don't care about heat."],
            wrong: [
              ["It drops as one over the temperature in kelvin, as before", "That's the rule for turning, and in light no molecule has time to turn.", "time-forgotten"],
              ["It rises, because hot molecules follow more easily", "Even a hot molecule takes about a trillionth of a second to turn, and light flips hundreds of times in that time.", "heat-loosens"],
              ["It drops to zero, because polar molecules can't follow", "They can't. But their electrons can, and they keep responding.", "steady-part"],
            ],
            solution: ["κ − 1 is stretching plus turning. The turning depends on the heat and the stretching doesn't.", "Light flips so fast that no molecule can turn, so that part is missing from the start.", "That leaves the electrons. In a closed box there are always the same number of them, and their springs stay just as stiff."],
            sense: "So you can measure the two parts separately. Light gives you the stretching, and a steady field gives you both together.",
            because: "The refractive index of steam, corrected for its density, comes out the same at all temperatures.",
          };
        },
        (r) => {
          const [mol, bonds] = r.pick([["sulfur dioxide, two oxygens and one sulfur", "O S O"], ["hydrogen selenide, two hydrogens and one selenium", "H Se H"], ["hydrogen sulfide, two hydrogens and one sulfur", "H S H"]] as const);
          return {
            question: `You want to know if the molecule of ${mol}, is bent or straight, like ${bonds} in a row. All you can measure is κ of the gas in a closed box. Which result shows that it's bent?`,
            right: ["κ − 1 drops when the gas is warmed", "In a straight row the two halves would cancel. If there's a dipole for heat to disturb, the molecule must be bent."],
            wrong: [
              ["κ − 1 is larger than zero", "Every gas does that, because all electrons can be stretched. It says nothing about the shape.", "one-rule-for-both"],
              ["κ − 1 stays the same when the gas is warmed", "That's what a straight one would do. It has no dipole, so there's nothing for the heat to disturb.", "upside-down"],
              ["κ − 1 rises when the gas is warmed", "No gas like this does that in a closed box, because heat doesn't create order.", "heat-loosens"],
            ],
            solution: ["If it's straight, the two halves are equal arrows in opposite directions. There's no dipole, only stretching, and heat changes nothing.", "If it's bent, the two arrows partly point the same way. There's a dipole, and its order goes as one over the temperature in kelvin.", "So warm it up. If κ − 1 drops, the molecule is bent."],
            sense: "It turns out to be bent, just like water. Carbon dioxide, tested the same way, is straight.",
            because: "From how much κ − 1 drops you even get the size of the dipole, and if you know the charges, the angle of the bend.",
          };
        },
        (r) => {
          const [c1, k1, c2, k2] = r.pick([[0, 88, 100, 56], [20, 80, 100, 56], [0, 88, 80, 61], [10, 84, 90, 58]] as const), T1 = c1 + 273, T2 = c2 + 273;
          return {
            question: `In a slow field the κ of liquid water falls from ${k1} at ${c1} °C to ${k2} at ${c2} °C. Its refractive index hardly changes. What is the main reason?`,
            right: ["Stronger bumps leave less order among the molecules", "Nearly all of water's κ comes from turning, and the order goes down when k T goes up."],
            wrong: [
              ["Water expands, so there are fewer molecules in each cubic meter", "It does expand, but only by 3 or 4 percent. κ drops by about ten times as much.", "familiar-cause"],
              ["In warm water the electrons are held more stiffly", "Heat doesn't change how electrons are held. If it did, the refractive index would show it.", "familiar-cause"],
              ["Warm molecules are too slow to follow the field", "The field is slow here, and warm molecules turn even faster than cold ones. What they lose is order, not speed.", "familiar-cause"],
            ],
            solution: ["The refractive index tells you about the electrons. It hardly changes, so they aren't the reason.", "That leaves the turning, which gives nearly all of κ.", `The order goes as one over the temperature in kelvin. From ${T1} K to ${T2} K, that alone brings ${k1} down to about ${num((k1 * T1) / T2, 2)}.`, "The rest comes from the expansion and from the neighbors, which grip each other less firmly in warm water."],
            sense: "Even hot water still has a κ far above any oil.",
            because: "A liquid without dipoles, like benzene, loses less than a tenth of its κ over the same range of temperature.",
          };
        },
      ],
    }),
  },
  {
    id: "field-in-a-hole", name: "The field that a molecule feels",
    spot: "There's a hole in a polarized material, a slot, a slit or a round one, and you want the field in it. Or you want the field that a single molecule feels.",
    teach: [
      "If you want to know what people say about you when you're not there, you have to leave the room. It's the same for a molecule. The field E in the material includes the field of the molecule itself, so to find what it feels from the others, we take it out and look at the hole it leaves.",
      "The hole has walls, and wherever P runs into a wall, charge shows up on it. In a flat slit across P, two wide walls face each other like the plates of a capacitor, and they add P/ε₀ along E. In a thin slot along P, there's only charge at the two far ends, and it adds nothing.",
      "A round hole is in between, and there's a neat way to remember its share. Take a hole and add up its shares for P along each of the three directions of space, and you always get 1. A flat slit gives everything to one direction: 1, 0, 0. A round hole is the same in every direction, so each one gets a third. (That the sum is 1 comes from Gauss's law. The lesson found the third in a different way.)",
      "So a molecule feels E + P/(3 ε₀). Since P/ε₀ is (κ − 1) E, that's E × (κ + 2)/3, which is always more than E.",
    ],
    plan: [
      "Draw P and the walls it runs into.",
      "For a slot along P it's E, for a slit across P it's E + P/ε₀, and for a round hole it's E + P/(3 ε₀).",
      "If you don't know P, use P/ε₀ = (κ − 1) E.",
      "Watch the sign of E. In a material that stays polarized on its own, E inside can point against P.",
      "Check that the round hole comes out between the slot and the slit.",
    ],
    say: {
      ask: "Why does the field in a hole depend on its shape, if the material around it is the same?",
      points: ["Wherever P runs into a wall, charge shows up", "How much charge there is, and how close, depends on the shape", "A flat slit has two wide charged walls close together, and a long slot has only two tiny ends far away", "These charges add their own field to E"],
      model: "When you cut a hole you make new walls, and wherever the polarization runs into a wall, charge shows up. A flat slit across the field has two wide walls with opposite charge close together, so they add a strong field. A long thin slot along the field only has charge on its tiny ends, and they're far away. A round hole is in between. So the shape matters because it decides where the charge sits.",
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
      const names = { slot: "The long walls of the slot run along P and carry no charge, and its ends are tiny and far away.", slit: "The two wide walls of the slit lie across P, so they work like the plates of a capacitor and add the full P/ε₀.", "round hole": "The walls of a round hole are at every angle to P, and together they give a third of P/ε₀." };
      if (level === 1) {
        const E = r.pick([100, 200, 300, 400, 500, 600, 800, 1000]), X = E * r.pick([0.5, 1, 1.5, 2, 3, 4, 6]), v = E + share * X, who = r.pick(PEOPLE);
        return sum(r, {
          q: `In a polarized block the field is ${num(E)} V/m, and P/ε₀ is ${num(X)} V/m, in the same direction. ${who} imagines cutting out ${shape}. How strong is the field in it?`,
          unit: "V/m", v, why: `${names[tell]} So it's ${share === 0 ? "still" : `${num(E)} + ${num(share * X)} =`} ${num(v)} V/m.`,
          miss: [
            ...(share !== 0 ? [[E, "wrong-hole", "That's the field in a slot along P. Here P runs into the walls, and the charge on them adds something.", `${num(E)} V/m`]] as Sum["miss"] : []),
            ...(share !== 1 ? [[E + X, "wrong-hole", "That's the field in a flat slit across P, where two wide charged walls face each other.", `${num(E)} + ${num(X)} = ${num(E + X)} V/m`]] as Sum["miss"] : []),
            ...(share !== 1 / 3 ? [[E + X / 3, "wrong-hole", "You added a third, which is right for a round hole. This one has a different shape.", `${num(E)} + ${num(X)} / 3 = ${num(E + X / 3)} V/m`]] as Sum["miss"] : []),
            [E - share * X, "upside-down", "The charge on the walls of a hole helps the field. The plus is on the wall where P ends, so its field points across the hole in the direction of P.", `${num(E)} − ${num(share * X)}`],
            [X, "stopped-early", "That's P/ε₀ alone. The field E is there as well.", `${num(X)} V/m`],
          ].filter(([x]) => (x as number) > 0) as Sum["miss"],
          hint: "Which walls of this hole does P run into, and how close together are they?",
          sol: ["The field in the hole is E plus whatever the charge on its walls adds.", names[tell], share === 0 ? `So the field is still ${num(E)} V/m.` : `So the field is ${num(E)} + ${num(share * X)} = ${num(v)} V/m.`],
          sense: `In V/m, you'd get ${num(E)} in the slot, ${num(E + X / 3)} in the round hole and ${num(E + X)} in the slit.`,
          proof: () => E + X * wall(),
        });
      }
      if (level === 2) {
        const [stuff, k] = r.pick([["Teflon", 2.1], ["polyethylene", 2.3], ["polystyrene", 2.6], ["hard rubber", 3], ["quartz glass", 3.8], ["an oil", 2.2], ["mica", 6], ["window glass", 7]] as const), E = r.pick([100, 200, 300, 500, 600, 900, 1000, 1200, 1500, 2000]), kind = r.int(0, 2);
        if (kind < 2) {
          const v = E * (1 + share * (k - 1)), felt = tell === "round hole" && r.chance(0.5);
          return sum(r, {
            q: `In ${stuff}, with κ = ${k}, there is a field of ${num(E)} V/m. ${felt ? "How strong is the field that a single molecule in it feels, if we use the round hole?" : `Imagine cutting ${shape} in it. How strong is the field in there?`}`,
            unit: "V/m", v, why: `P/ε₀ = (κ − 1) E = ${num((k - 1) * E)} V/m. ${names[tell]} So the field is ${num(v)} V/m.`,
            miss: [
              ...(share !== 0 ? [[E, felt ? "neighbors-forgotten" : "wrong-hole", felt ? "That's the average field in the material. At the molecule, the polarized neighbors add to it." : "That would be right in a slot along the field. Here charge shows up on the walls.", `${num(E)} V/m`]] as Sum["miss"] : [[E * k, "wrong-hole", "That's the field in a flat slit across the field, with its two wide charged walls.", `${k} × ${num(E)} = ${num(k * E)} V/m`]] as Sum["miss"]),
              ...(share !== 1 / 3 ? [[E * (1 + (k - 1) / 3), "wrong-hole", "You added a third of P/ε₀, which is right for a round hole. This one has a different shape.", `${num(E)} + ${num((k - 1) * E)} / 3 = ${num(E * (1 + (k - 1) / 3))} V/m`]] as Sum["miss"] : [[E * k, "wrong-hole", "You added all of P/ε₀. That's for a flat slit across the field.", `${k} × ${num(E)} = ${num(k * E)} V/m`]] as Sum["miss"]),
              share === 0 ? [(k - 1) * E, "stopped-early", "That's P/ε₀ alone. This slot adds none of it, so what you want is the field E.", `(${k} − 1) × ${num(E)} = ${num((k - 1) * E)} V/m`] : [E * (1 + share * k), "forgot-the-one", "You used κ for P. The polarization goes as κ − 1, because empty space has none.", `${num(E)} + ${share === 1 ? num(k * E) : `${num(k * E)} / 3`} = ${num(E * (1 + share * k))} V/m`],
              [E / k, "upside-down", "The field you were given is already the weakened one inside the material. And in a hole like this the field is never weaker than in the material.", `${num(E)} / ${k} = ${num(E / k)} V/m`],
            ],
            hint: "First find P/ε₀ = (κ − 1) E. How much of it does this shape add?",
            sol: [`P = (κ − 1) ε₀ E, so P/ε₀ = ${num(k - 1)} × ${num(E)} = ${num((k - 1) * E)} V/m.`, names[tell], share === 0 ? `So the field in it is the same as in the material: ${num(E)} V/m.` : share === 1 ? `So it's ${num(E)} + ${num((k - 1) * E)} = ${num(v)} V/m, which is κ times E.` : `So it's ${num(E)} + ${num((k - 1) * E)} / 3 = ${num(v)} V/m.`],
            sense: share === 0 ? "You can check it with a loop: going along the slot and back through the material next to it, the field does no net work." : share === 1 ? "That's the same field you'd have in the air just outside, where the field goes straight into the material." : `That's (κ + 2) / 3 = ${num((k + 2) / 3)} times the field in the material.`,
            proof: () => E + (k - 1) * E * wall(),
          });
        }
        const P = r.pick([1, 2, 3, 5, 6, 9, 10, 12, 15, 20]), Ein = r.pick([0.1, 0.2, 0.3, 0.5, 0.6, 1]), add = (P * 1e-6) / E0 / 1e6, v = Ein + share * add;
        if (add / Ein > 12 || add / Ein < 0.4) return null;
        return sum(r, {
          q: `A material has a polarization of P = ${P} µC per square meter, and the field in it is ${Ein} million volts per meter, in the same direction. How strong is the field in ${shape}, in millions of volts per meter? Use ε₀ = 8.85 × 10⁻¹².`,
          unit: "", v, why: `P/ε₀ = ${P} × 10⁻⁶ / (8.85 × 10⁻¹²) = ${num(add * 1e6)} V/m. ${names[tell]} So it's ${num(v)} million volts per meter.`,
          miss: [
            ...(share !== 0 ? [[Ein, "wrong-hole", "That's the field in a slot along P. Here charge shows up on the walls.", `${Ein}`]] as Sum["miss"] : []),
            ...(share !== 1 ? [[Ein + add, "wrong-hole", "You added all of P/ε₀. That's for a flat slit across P.", `${Ein} + ${num(add)} = ${num(Ein + add)}`]] as Sum["miss"] : []),
            ...(share !== 1 / 3 ? [[Ein + add / 3, "wrong-hole", "You added a third, which is right for a round hole. This one has a different shape.", `${Ein} + ${num(add)} / 3 = ${num(Ein + add / 3)}`]] as Sum["miss"] : []),
            [(share || 1) * add, "stopped-early", share === 0 ? "That's P/ε₀ alone, and this slot adds none of it." : "That's only what the walls add. The field E is there as well.", num((share || 1) * add)],
          ],
          hint: "Turn P into a field, P/ε₀. Then add the share that goes with the shape.",
          sol: [`P/ε₀ = ${P} × 10⁻⁶ / (8.85 × 10⁻¹²) = ${num(add * 1e6)} V/m, or ${num(add)} million.`, names[tell], share === 0 ? `So the field stays at ${Ein} million volts per meter.` : `${Ein} + ${share === 1 ? num(add) : `${num(add)} / 3`} = ${num(v)} million volts per meter.`],
          sense: `You can also get κ of this material: 1 + ${num(add)} / ${Ein} = ${num(1 + add / Ein)}.`,
          proof: () => Ein + add * wall(),
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const X = r.pick([3, 6, 9, 12, 15, 18, 24, 30]), plate = r.chance(0.6), inside = plate ? -X : 0, v = inside + share * X;
        if (v === 0) return null;
        const body = plate ? "A wide flat plate of wax stays polarized on its own, straight through its thickness" : "A very long thin rod of wax stays polarized on its own, along its length";
        return sum(r, {
          q: `${body}. There's no other field, and no stray charge on its faces. P/ε₀ is ${X} kV/m. What is the field in ${shape} deep inside? Count the direction of P as plus.`,
          unit: "kV/m", v, why: `${plate ? `The two faces of the plate make E = −${X} kV/m inside, against P.` : "The ends of the rod are tiny and far away, so E = 0 inside."} The hole adds ${num(share * X)}, which makes ${num(v)} kV/m.`,
          miss: [
            ...([[0, "a thin slot along P"], [1, "a flat slit across P"], [1 / 3, "a round hole"]] as const).filter(([x]) => x !== share).map(([x, other]) => [inside + x * X, "wrong-hole", `That goes with ${other}. Look again at which walls P runs into here.`, `${num(inside)} + ${num(x * X)} = ${num(inside + x * X)} kV/m`]),
            ...(share === 0 ? [[X, "upside-down", "Plus shows up on the face where P comes out. Its field inside the plate points back, against P, so the sign is minus.", `+${X} kV/m`]] : [[inside - share * X, "upside-down", "In a hole, the plus is on the wall where P ends. So a hole always adds along P, not against it.", `${num(inside)} − ${num(share * X)} = ${num(inside - share * X)} kV/m`]]),
            ...(plate && share !== 0 ? [[share * X, "stopped-early", "That's what the hole adds. The outer faces of the plate are charged too, and their field goes through the whole plate.", `${num(share * X)} kV/m`]] : []),
          ] as Sum["miss"],
          hint: "Start with E itself. What do the outer faces of the wax do inside it?",
          sol: [
            plate ? `The plate has plus on the face where P comes out and minus on the other. Inside, their field goes from plus to minus, against P: E = −P/ε₀ = −${X} kV/m.` : "The rod only has charge at its two ends. They're tiny and far away, so deep inside E = 0.",
            names[tell],
            `So the hole adds ${share === 0 ? "nothing" : `+${num(share * X)}`}: ${num(inside)} + ${num(share * X)} = ${num(v)} kV/m.`,
          ],
          sense: plate ? "Inside the plate the field works against P. So a plate like this slowly loses its order, unless stray charge covers its faces." : "No field comes from outside. Whatever there is in the hole is made by the polarized wax alone.",
          proof: () => inside + X * wall(),
        });
      }
      if (kind === 1) {
        const k = r.pick([2, 2.5, 3, 4, 5, 6, 7, 8, 10]), slotE = r.pick([100, 200, 300, 400, 500, 1000]), other = r.pick(["slit", "round"] as const), seen = other === "slit" ? k * slotE : (slotE * (k + 2)) / 3;
        return sum(r, {
          q: `Imagine cutting two holes in the same polarized material, a thin slot along the field and a ${other === "slit" ? "flat slit across it" : "round hole"}. In the slot the field would be ${num(slotE)} V/m, in the ${other === "slit" ? "slit" : "round hole"} ${num(seen, 4)} V/m. What is κ of the material?`,
          unit: "", v: k, why: other === "slit" ? `The field in the slot is E, and in the slit it's E + P/ε₀ = κ E. So κ = ${num(seen, 4)} / ${br(slotE)} = ${k}.` : `The field in the slot is E. The round hole adds P/(3 ε₀) = ${num(seen - slotE, 4)}, so P/ε₀ = ${num(3 * (seen - slotE))}, and κ = 1 + ${num(3 * (seen - slotE))} / ${br(slotE)} = ${k}.`,
          miss: [
            [k - 1, "forgot-the-one", "That's P divided by ε₀ E, which is κ − 1. The 1 of empty space is missing.", `${num((k - 1) * slotE)} / ${br(slotE)} = ${num(k - 1)}`],
            ...(other === "round" ? [[seen / slotE, "wrong-hole", "The ratio is only κ for a flat slit. A round hole adds only a third of P/ε₀.", `${num(seen, 4)} / ${br(slotE)} = ${num(seen / slotE)}`]] as Sum["miss"] : [[3 * (k - 1) + 1, "wrong-hole", "The factor 3 belongs to a round hole. A slit adds all of P/ε₀.", `1 + 3 × ${num(k - 1)} = ${num(3 * (k - 1) + 1)}`]] as Sum["miss"]),
            [slotE / seen, "upside-down", "κ of an insulator is never below 1 in a steady field. The field in the slot is the smaller one, so it belongs in the bottom.", `${num(slotE)} / ${br(seen, 4)} = ${num(slotE / seen)}`],
          ],
          hint: "The slot gives you the field E of the material itself. What does the other hole add to it?",
          sol: [`In the slot the field is E = ${num(slotE)} V/m.`, other === "slit" ? `In the slit it's E + P/ε₀, so P/ε₀ = ${num(seen, 4)} − ${num(slotE)} = ${num((k - 1) * slotE)} V/m.` : `In the round hole it's E + P/(3 ε₀), so P/ε₀ = 3 × (${num(seen, 4)} − ${num(slotE)}) = ${num((k - 1) * slotE)} V/m.`, `P/(ε₀ E) is κ − 1 = ${num((k - 1) * slotE)} / ${br(slotE)} = ${num(k - 1)}.`, `So κ = ${k}.`],
          sense: "So in principle you could find κ from inside a material, without any plates.",
          proof: () => solve((x) => slotE + (x - 1) * slotE * (other === "slit" ? disks(5000, 1) : round3()) - seen, 1, 60),
        });
      }
      const k = r.pick([2, 2.3, 2.6, 3, 4, 5, 7]), out = r.pick([300, 600, 900, 1200, 1500, 2100, 3000]), E = out / k, v = (E * (k + 2)) / 3;
      return sum(r, {
        q: `A field of ${num(out)} V/m in air goes straight into a wide flat plate with κ = ${k}. How strong is the field that a single molecule inside the plate feels, if we use the round hole?`,
        unit: "V/m", v, why: `Inside, E = ${num(out)} / ${k} = ${num(E, 4)} V/m, and the neighbors make it (κ + 2)/3 = ${num((k + 2) / 3)} times as large: ${num(v, 4)} V/m.`,
        miss: [
          [E, "neighbors-forgotten", "That's the average field in the plate. At the molecule, the polarized neighbors add to it.", `${num(out)} / ${k} = ${num(E, 4)} V/m`],
          [(out * (k + 2)) / 3, "stopped-early", "You used the field in the air. Inside the plate, E is κ times weaker.", `${num(out)} × ${num((k + 2) / 3)} = ${num((out * (k + 2)) / 3)} V/m`],
          [out, "wrong-hole", "You added all of P/ε₀. That's for a flat slit across the field, and it just gives you back the field in the air.", `${num(E, 4)} + ${num((k - 1) * E, 4)} = ${num(out)} V/m`],
          [E * (1 + k / 3), "forgot-the-one", "You used κ for P. The polarization goes as κ − 1.", `${num(E, 4)} × (1 + ${k}/3) = ${num(E * (1 + k / 3))} V/m`],
        ],
        hint: "There are two steps: first the field E inside the plate, then what the neighbors add to it.",
        sol: [`When a field goes straight in, it gets κ times weaker: E = ${num(out)} / ${k} = ${num(E, 4)} V/m.`, `The plate is polarized with P/ε₀ = (κ − 1) E = ${num((k - 1) * E, 4)} V/m.`, `A round hole adds a third of that: ${num(((k - 1) * E) / 3, 4)} V/m.`, `Together that's ${num(E, 4)} + ${num(((k - 1) * E) / 3, 4)} = ${num(v, 4)} V/m.`],
        sense: `It lies between the ${num(E, 4)} V/m of the material and the ${num(out)} V/m of the air.`,
        proof: () => { const inside = solve((x) => x + (k - 1) * x - out, 0, out); return inside + (k - 1) * inside * round3(); },
      });
    },
  },
  {
    id: "neighbors-help", name: "How neighbors raise κ",
    spot: "You have a liquid or solid made of nonpolar molecules. You know N α, or you know the gas and how much denser the liquid is, and you want κ. Or you have to go the other way.",
    teach: [
      "Someone giggles in a full classroom. The neighbors hear it and giggle a little too, which makes the first one giggle more, and so on. If each round is a third as loud as the one before, it adds up to 1 + 1/3 + 1/9 and so on, which is 1.5 times the first giggle. With just a few people spread out in a huge hall, you'd only get the first one.",
      "Molecules do the same thing. The field stretches each one, and in dense matter the stretched neighbors add a field x times as large, where x = N α / 3. That stretches every molecule a bit more, which makes the neighbors' field a bit stronger, and so on. All the echoes together make 1 / (1 − x) times the first response.",
      "So κ − 1 isn't N α but N α / (1 − N α / 3). In a gas x is only about a ten-thousandth, and nobody notices. In a liquid N α might be 0.5. Then x is 0.17, and the response is 1.2 times as large.",
      "This is useful, because α belongs to the single molecule. Measure it in the thin gas, find out how much denser the liquid is, and you can predict κ of the liquid.",
    ],
    see: {
      demo: { plot: "neighbors" },
      guess: "At N α = 0.45 the two curves are close: 1.53 with the neighbors and 1.45 without. Now make N α twice as large, then six times. Does the help from the neighbors also become only two and six times as large?",
      saw: "At 0.9 the values are 2.29 and 1.90, and at 2.7 they're 28 and 3.7. The help grows much faster than N α, because it feeds on itself. Close to 3 there's no limit to it anymore.",
    },
    plan: [
      "Find N α. If you know the gas, it's the κ − 1 of the gas times how much denser the liquid or solid is.",
      "Work out the bottom of the fraction, 1 − N α / 3.",
      "Divide: κ − 1 = N α / (1 − N α / 3).",
      "Add 1 if the question asks for κ.",
      "To go back from κ, use N α = 3 (κ − 1) / (κ + 2).",
    ],
    say: {
      ask: "Why can't you just multiply κ − 1 of a gas by the density to get κ − 1 of the liquid?",
      points: ["In the gas each molecule feels only the field you apply", "In the liquid the neighbors are polarized too and add their field", "So each molecule is stretched more than it would be alone", "N α does grow in step with the density, but κ − 1 grows faster"],
      model: "N α does grow in step with the density, because it counts the molecules. But in a liquid the molecules touch, so each one feels the field of its stretched neighbors as well as the field I apply. That stretches it more than it would be alone, and it passes that on to its neighbors. In the gas there's hardly any of this extra help, so κ − 1 of the liquid comes out larger than you'd get by just counting molecules.",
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
          const ask = x >= 0.9 && r.chance(0.6), v = cm(x) + (ask ? 1 : 0), then1 = ask ? ["then add 1 for empty space"] : [];
          return sum(r, {
            q: `In ${what} made of nonpolar molecules, N α is ${x}. What is ${ask ? "κ" : "κ − 1"}?`,
            unit: "", v, why: `1 − ${x}/3 = ${num(1 - x / 3)}, and ${x} / ${br(1 - x / 3)} = ${num(cm(x))}. ${ask ? `Then add 1: κ = ${num(v)}.` : "That's κ − 1."}`,
            miss: [
              [ask ? 1 + x : x, "neighbors-forgotten", "That's the rule for a gas. Here the molecules touch, and the neighbors help.", ask ? `1 + ${x} = ${num(1 + x)}` : `κ − 1 = N α = ${x}`],
              [ask ? cm(x) : cm(x) + 1, "forgot-the-one", ask ? "That's κ − 1, what the material adds. The 1 of empty space is missing." : "That's κ. The question asks for κ − 1, what the material adds.", ask ? `${x} / ${br(1 - x / 3)} = ${num(cm(x))}` : `1 + ${num(cm(x))} = ${num(cm(x) + 1)}`],
              [(ask ? 1 : 0) + x / (1 + x / 3), "upside-down", "A plus in the bottom would mean the neighbors get in the way. They help, so the bottom has to be less than 1.", `${x} / (1 + ${num(x / 3)}) = ${num(x / (1 + x / 3))}`, ...then1],
              [(ask ? 1 : 0) + x * (1 + x / 3), "neighbors-forgotten", "You counted the first echo and stopped. But it polarizes the neighbors again, and so on.", `${x} × (1 + ${num(x / 3)}) = ${num(x * (1 + x / 3))}`, ...then1],
              ...(1 - x > 0.05 ? [[(ask ? 1 : 0) + x / (1 - x), "wrong-hole", "You left out the 3. In a round hole, the neighbors add only a third of P/ε₀.", `${x} / (1 − ${x}) = ${num(x / (1 - x))}`, ...then1]] as Sum["miss"] : []),
            ],
            hint: "κ − 1 = N α / (1 − N α / 3). Work out the bottom first.",
            sol: [`The bottom: 1 − ${x} / 3 = ${num(1 - x / 3)}.`, `κ − 1 = ${x} / ${br(1 - x / 3)} = ${num(cm(x))}.`, ...(ask ? [`κ = 1 + ${num(cm(x))} = ${num(v)}.`] : [])],
            sense: `The neighbors make the response ${num(1 / (1 - x / 3))} times as large as it would be without them.`,
            proof: () => rounds(x) + (ask ? 1 : 0),
          });
        }
        if (kind === 1) {
          const [n, d] = r.pick([[1, 2], [1, 3], [1, 4], [2, 3], [1, 5], [2, 5], [3, 4], [3, 5], [4, 5], [1, 10], [3, 10], [7, 10], [9, 10], [1, 6], [5, 6]] as const), q = n / d, start = r.pick([1, 2, 3, 6, 10, 12, 30]), v = start / (1 - q);
          return sum(r, {
            q: `Without any neighbors, a field would give each molecule a dipole of ${start} ${start === 1 ? "unit" : "units"}. In a dense material the neighbors respond too, and each echo is ${n}/${d} as strong as the one before, without end. How large does the dipole get in total?`,
            unit: "units", v, why: `All the echoes together make 1 / (1 − ${n}/${d}) = ${num(1 / (1 - q))} times the first response: ${num(v)}.`,
            miss: [
              [start * (1 + q), "neighbors-forgotten", "That's the first response and one echo. But the echoes keep going.", `${start} × (1 + ${n}/${d}) = ${num(start * (1 + q))}`],
              [start * (1 + q + q * q), "neighbors-forgotten", "You counted two echoes. Every further one adds a bit more.", `${num(start * (1 + q + q * q))}`],
              [start / q, "upside-down", `You divided by ${n}/${d}. The bottom needs 1 minus that.`, `${start} / (${n}/${d}) = ${num(start / q)}`],
              [start * q, "stopped-early", "That's the first echo alone.", `${start} × ${n}/${d} = ${num(start * q)}`],
            ],
            hint: "1 + x + x² + x³ and so on is 1 / (1 − x).",
            sol: [`The total is ${start} × (1 + ${n}/${d} + (${n}/${d})² + …).`, `The sum in the brackets is 1 / (1 − ${n}/${d}) = ${num(1 / (1 - q))}.`, `So the dipole gets to ${start} × ${num(1 / (1 - q))} = ${num(v)} units.`],
            sense: q > 0.7 ? "When each echo is nearly as strong as the last, the sum gets large. If they were equally strong, it would grow without limit." : "Only the first few echoes matter here.",
            proof: () => start * echoes(q),
          });
        }
        const k = r.pick([1.5, 1.8, 2, 2.2, 2.3, 2.5, 2.6, 3, 3.4, 4, 5, 6, 7, 10]);
        return sum(r, {
          q: `${capital(k > 2.7 ? solid : r.pick(["a liquid", "an oil", "a solid", "a plastic"]))} made of nonpolar molecules has κ = ${k}. What is its N α, the response its molecules would have without any help from their neighbors?`,
          unit: "", v: back(k), why: `Solve κ − 1 = N α / (1 − N α / 3) for N α, and you get 3 (κ − 1) / (κ + 2) = ${num(3 * (k - 1))} / ${br(k + 2)} = ${num(back(k))}.`,
          miss: [
            [k - 1, "neighbors-forgotten", "That works for a gas. Here part of κ − 1 comes from the neighbors' help.", `${k} − 1 = ${num(k - 1)}`],
            [(k - 1) / (k + 2), "stopped-early", "That's N α / 3. You still need to multiply by 3.", `${num(k - 1)} / ${br(k + 2)} = ${num((k - 1) / (k + 2))}`],
            [(3 * k) / (k + 2), "forgot-the-one", "The top needs κ − 1, not κ.", `3 × ${k} / ${br(k + 2)} = ${num((3 * k) / (k + 2))}`],
            [cm(k - 1) > 0 ? cm(k - 1) : (k + 2) / (3 * (k - 1)), "upside-down", cm(k - 1) > 0 ? "You used κ − 1 as if it were N α. That goes the wrong way, because N α has to be smaller than κ − 1." : "The fraction is upside down.", cm(k - 1) > 0 ? `${num(k - 1)} / (1 − ${num((k - 1) / 3)}) = ${num(cm(k - 1))}` : `${num(k + 2)} / ${br(3 * (k - 1))}`],
          ],
          hint: "N α = 3 (κ − 1) / (κ + 2). It has to come out smaller than κ − 1.",
          sol: ["Start from κ − 1 = N α / (1 − N α / 3) and multiply by the bottom: κ − 1 − (κ − 1) N α / 3 = N α.", `Collect the terms with N α: κ − 1 = N α (κ + 2) / 3, so N α = 3 (κ − 1) / (κ + 2).`, `With our numbers, 3 × ${num(k - 1)} / ${br(k + 2)} = ${num(back(k))}.`],
          sense: `Check it: ${num(back(k))} / (1 − ${num(back(k) / 3)}) = ${num(k - 1)}, as it should be.`,
          proof: () => solve((x) => rounds(x) - (k - 1), 0, 2.95),
        });
      }
      if (level === 2) {
        const kind = r.int(0, 1);
        if (kind === 0) {
          const [name, a, dense, real] = r.pick([["argon", 5.55, 782, "1.50 to 1.51"], ["nitrogen", 5.9, 646, "1.43 to 1.45"], ["oxygen", 5.3, 798, "1.49"], ["methane", 8.9, 590, "1.67"], ["krypton", 8.4, 645, "1.66"], ["xenon", 13.7, 500, "1.88"]] as const), part = r.pick([1, 1, 0.95, 0.9, 0.85]), D = Math.round(dense * part), x = a * 1e-4 * D, v = cm(x), full = part === 1;
          return sum(r, {
            q: `For ${name} gas κ − 1 is ${num(a * 1e-4)}. ${full ? `Liquid ${name} is ${D} times as dense` : `Liquid ${name} that's slightly warmer is ${D} times as dense`} as this gas. If you include the neighbors, what is κ − 1 of the liquid?`,
            unit: "", v, why: `N α = ${num(a * 1e-4)} × ${D} = ${num(x)}, and then ${num(x)} / (1 − ${num(x / 3)}) = ${num(v)}.`,
            miss: [
              [x, "neighbors-forgotten", "You multiplied by the density and stopped. In the liquid the neighbors help too.", `${num(a * 1e-4)} × ${D} = ${num(x)}`],
              [x / (1 + x / 3), "upside-down", "A plus in the bottom would mean the neighbors get in the way, but they help.", `${num(x)} / (1 + ${num(x / 3)}) = ${num(x / (1 + x / 3))}`],
              [1 + v, "forgot-the-one", "That's κ. The question asks for κ − 1.", `1 + ${num(v)} = ${num(1 + v)}`],
              [x / (1 - x), "wrong-hole", "You left out the 3. In a round hole, the neighbors add a third of P/ε₀.", `${num(x)} / (1 − ${num(x)}) = ${num(x / (1 - x))}`],
            ],
            hint: "α belongs to the molecule and stays the same, so N α grows in step with the density. After that, include the neighbors.",
            sol: [`In the gas the neighbors don't matter, so N α is ${num(a * 1e-4)}.`, `The liquid has ${D} times as many molecules in each cubic meter: N α = ${num(x)}.`, `Now include the neighbors: 1 − ${num(x)} / 3 = ${num(1 - x / 3)}.`, `κ − 1 = ${num(x)} / ${br(1 - x / 3)} = ${num(v)}.`],
            sense: full ? `So κ is ${num(1 + v)}, and measurements give about ${real}. Without the neighbors you'd get ${num(1 + x)}.` : `So κ is ${num(1 + v)}, a little less than for the colder, denser liquid.`,
            proof: () => rounds(x),
          });
        }
        const [name, k] = r.pick([["Benzene", 2.28], ["Liquid paraffin", 2.2], ["Carbon tetrachloride", 2.24], ["Carbon disulfide", 2.64], ["Liquid argon", 1.51], ["Polyethylene", 2.3], ["Teflon", 2.1], ["Polystyrene", 2.6]] as const), f = r.pick([1.1, 1.15, 1.2, 1.25, 1.3, 0.9, 0.8, 0.7]), x = back(k), y = x * f, v = cm(y);
        return sum(r, {
          q: `${name} has κ = ${k}. ${f > 1 ? `Suppose high pressure makes it ${f} times as dense` : `Suppose it's spread out until its density is ${f} times the usual one`}. If you include the neighbors, what is κ − 1 then?`,
          unit: "", v, why: `N α goes from ${num(x)} to ${num(y)}, and ${num(y)} / (1 − ${num(y / 3)}) = ${num(v)}.`,
          miss: [
            [(k - 1) * f, "neighbors-forgotten", "You let κ − 1 grow in step with the density, but it's N α that does that. The neighbors' help changes on top of it.", `${num(k - 1)} × ${f} = ${num((k - 1) * f)}`],
            [y, "stopped-early", "That's the new N α. You still need to include the neighbors.", `${num(x)} × ${f} = ${num(y)}`],
            [k - 1, "steady-part", "The molecules are the same, but now a different number of them sit in each cubic meter.", `Still ${num(k - 1)}`],
            [1 + v, "forgot-the-one", "That's κ. The question asks for κ − 1.", `1 + ${num(v)} = ${num(1 + v)}`],
          ],
          hint: "First go back to N α, which is 3 (κ − 1) / (κ + 2). That's what changes in step with the density.",
          sol: [`First N α: 3 (κ − 1) / (κ + 2) = ${num(3 * (k - 1))} / ${br(k + 2)} = ${num(x)}.`, `It changes in step with the density: ${num(x)} × ${f} = ${num(y)}.`, `Now back to κ: 1 − ${num(y)} / 3 = ${num(1 - y / 3)}, and κ − 1 = ${num(y)} / ${br(1 - y / 3)} = ${num(v)}.`],
          sense: f > 1 ? `κ − 1 grew by ${num((v / (k - 1) - 1) * 100, 2)} percent, more than the density did.` : `κ − 1 dropped by ${num((1 - v / (k - 1)) * 100, 2)} percent, more than the density did.`,
          proof: () => rounds(solve((q) => rounds(q) - (k - 1), 0, 2.95) * f),
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [[A, ka], [B, kb]] = r.some([["pentane", 1.84], ["hexane", 1.89], ["benzene", 2.28], ["paraffin oil", 2.2], ["carbon tetrachloride", 2.24], ["carbon disulfide", 2.64]] as const, 2), share = r.pick([20, 25, 30, 40, 50, 60, 70, 75, 80]), x = (back(ka) * (100 - share) + back(kb) * share) / 100, v = 1 + cm(x);
        if (Math.abs(ka - kb) < 0.3) return null;
        return sum(r, {
          q: `Two nonpolar liquids are mixed: ${100 - share} percent of the volume is ${A} (κ = ${ka}) and ${share} percent is ${B} (κ = ${kb}). The volumes add, and each molecule keeps its own α. What is κ of the mixture?`,
          unit: "", v, why: `N α is ${num(back(ka))} for the first liquid and ${num(back(kb))} for the second. The mixture has ${num(x)}, and that gives κ = ${num(v)}.`,
          miss: [
            [1 + x, "neighbors-forgotten", "You mixed the N α, and that's right. But then you have to include the neighbors again.", `1 + ${num(x)} = ${num(1 + x)}`],
            [cm(x), "forgot-the-one", "That's κ − 1. The 1 of empty space is missing.", num(cm(x))],
            [ka + kb - 1, "stopped-early", "You added both liquids as if each one filled the whole space.", `1 + ${num(ka - 1)} + ${num(kb - 1)} = ${num(ka + kb - 1)}`],
            [1 + cm((back(kb) * (100 - share) + back(ka) * share) / 100), "upside-down", "The two shares got swapped.", num(1 + cm((back(kb) * (100 - share) + back(ka) * share) / 100))],
          ],
          hint: "What adds up in a mixture is N α. First find it for each liquid, with 3 (κ − 1) / (κ + 2).",
          sol: [`${capital(A)}: N α = 3 × ${num(ka - 1)} / ${br(ka + 2)} = ${num(back(ka))}. ${capital(B)}: 3 × ${num(kb - 1)} / ${br(kb + 2)} = ${num(back(kb))}.`, `Each counts with its share: ${num((100 - share) / 100)} × ${num(back(ka))} + ${num(share / 100)} × ${num(back(kb))} = ${num(x)}.`, `Now include the neighbors: κ − 1 = ${num(x)} / (1 − ${num(x / 3)}) = ${num(cm(x))}.`, `κ = ${num(v)}.`],
          sense: `It lies between ${Math.min(ka, kb)} and ${Math.max(ka, kb)}, a little below the plain average of ${num((ka * (100 - share) + kb * share) / 100)}.`,
          proof: () => { const a = solve((q) => rounds(q) - (ka - 1), 0, 2.95), b = solve((q) => rounds(q) - (kb - 1), 0, 2.95); return 1 + rounds(a + ((b - a) * share) / 100); },
        });
      }
      if (kind === 1) {
        const [name, k] = r.pick([["polystyrene", 2.6], ["polyethylene", 2.3], ["rubber", 3], ["quartz glass", 3.8], ["Teflon", 2.1]] as const), pct = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), x = (back(k) * pct) / 100, v = cm(x);
        return sum(r, {
          q: `A foam is ${pct} percent ${name} by volume and otherwise air. Solid ${name} has κ = ${k}. Treat it as ${name} whose molecules have been spread out evenly. What is κ − 1 of the foam?`,
          unit: "", v, why: `N α of the solid is 3 × ${num(k - 1)} / ${br(k + 2)} = ${num(back(k))}. In the foam it's only ${num(x)}, and κ − 1 = ${num(x)} / (1 − ${num(x / 3)}) = ${num(v)}.`,
          miss: [
            [((k - 1) * pct) / 100, "neighbors-forgotten", "You took a share of κ − 1. But part of the solid's κ − 1 comes from the help of close neighbors, and in the foam the neighbors are far apart.", `${num(k - 1)} × ${num(pct / 100)} = ${num(((k - 1) * pct) / 100)}`],
            [(k * pct) / 100, "forgot-the-one", "You took a share of κ. But the 1 in κ belongs to empty space, which is there anyway.", `${k} × ${num(pct / 100)} = ${num((k * pct) / 100)}`],
            [1 + v, "forgot-the-one", "That's κ. The question asks for κ − 1.", num(1 + v)],
            [cm(back(k)) - v, "stopped-early", "That's how much more the solid has than the foam.", `${num(k - 1)} − ${num(v)} = ${num(k - 1 - v)}`],
          ],
          hint: "It's N α that changes in step with the number of molecules, not κ − 1. Find it for the solid first.",
          sol: [`For the solid N α = 3 (κ − 1) / (κ + 2) = 3 × ${num(k - 1)} / ${br(k + 2)} = ${num(back(k))}.`, `The foam has only ${pct} percent as many molecules in each cubic meter, so N α = ${num(x)}.`, `This far apart, the neighbors help ${x > 0.1 ? "only a little" : "hardly at all"}: 1 − ${num(x / 3)} = ${num(1 - x / 3)}.`, `κ − 1 = ${num(x)} / ${br(1 - x / 3)} = ${num(v)}.`],
          sense: `So the foam has κ = ${num(1 + v, 4)}, ${v < 0.1 ? "nearly like air" : "much closer to air than to the solid"}. That's why good cables have foam inside. Real foams have bubbles and walls, which changes the result a little.`,
          proof: () => rounds((solve((q) => rounds(q) - (k - 1), 0, 2.95) * pct) / 100),
        });
      }
      const [name, k] = r.pick([["Benzene", 2.28], ["Carbon disulfide", 2.64], ["Liquid argon", 1.51], ["Polyethylene", 2.3], ["Polystyrene", 2.6], ["Quartz glass", 3.8], ["Diamond", 5.7], ["Liquid xenon", 1.88], ["Sulfur", 3.8], ["Hard rubber", 3]] as const), goal = r.pick([1.5, 2, 2.5, 3].filter((q) => q > back(k) * 1.15)), v = goal / back(k), end = goal === 3;
      return sum(r, {
        q: end ? `${name} has κ = ${k}. If our equation worked at any density, how many times as dense would it have to be for κ to grow without limit?` : `${name} has κ = ${k}. If our equation worked at any density, how many times as dense would it have to be for κ to reach ${num(1 + cm(goal))}?`,
        unit: "times", v, why: `Now N α is 3 (κ − 1) / (κ + 2) = ${num(back(k))}. It would have to be ${goal}, which is ${num(v)} times as large.`,
        miss: [
          [end ? 3 / (k - 1) : cm(goal) / (k - 1), "neighbors-forgotten", end ? "You compared 3 with κ − 1. But it's N α that has to reach 3, and that's smaller now." : "You let κ − 1 grow in step with the density, but it's N α that does that.", end ? `3 / ${br(k - 1)} = ${num(3 / (k - 1))}` : `${num(cm(goal))} / ${br(k - 1)} = ${num(cm(goal) / (k - 1))}`],
          [goal, "stopped-early", `That's the N α you need. The question is how many times larger that is than now, and now it's ${num(back(k))}.`, `N α = ${goal}`],
          [1 / v, "upside-down", "It has to get denser, not thinner.", `${num(back(k))} / ${goal} = ${num(1 / v)}`],
        ],
        hint: end ? "When does the bottom of the fraction become zero? And how large is N α now?" : "Find the N α that goes with each of the two values of κ.",
        sol: [`Now N α = 3 × ${num(k - 1)} / ${br(k + 2)} = ${num(back(k))}.`, end ? "κ grows without limit when 1 − N α / 3 becomes zero, which is at N α = 3." : `For κ − 1 = ${num(cm(goal))}, N α has to be 3 × ${num(cm(goal))} / ${br(cm(goal) + 3)} = ${goal}.`, `N α grows in step with the density: ${goal} / ${br(back(k))} = ${num(v)} times.`],
        sense: end ? "When atoms are squeezed together that tightly, their outer electrons can come loose, and the insulator turns into a metal. This has been done with xenon, and it happened close to where this formula puts it." : "It would take huge pressures, like those deep inside planets, and it's another question how far you can trust such a simple equation there.",
        proof: () => { const now = solve((q) => rounds(q) - (k - 1), 0, 2.95); return end ? solve((d) => 1 - (now * d) / 3, 0.01, 50) : solve((d) => rounds(now * d) - cm(goal), 0.5, 2.99 / now); },
      });
    },
  },
  {
    id: "order-by-itself", name: "When the order keeps itself going",
    spot: "A crystal polarizes itself or is close to it: N α is near 3, there's a critical temperature, rows of atoms help each other, or κ is in the thousands.",
    teach: [
      "Think of a cold going around. If every sick person infects half a person on average, it dies out by itself. If each infects exactly one, it keeps going forever. And if it's only slightly less than one, a single case can start a very long chain before it ends. Everything depends on that one number.",
      "In a crystal that number is N α / 3. When the atoms are slightly polarized, the echo from their neighbors is N α / 3 as strong as what was there. At N α = 1.5 that's a half, so any order quickly dies out. At N α = 3 the order keeps itself going without any field, and that's ferroelectricity.",
      "Just below 3, a tiny field sets off a very long chain of echoes that add up to 1 / (1 − N α / 3). At N α = 2.97 that's 100 times the response of the atoms alone. So κ is huge even though each atom is quite ordinary.",
      "What changes N α is heat. A warm crystal expands, so N drops a little. At t degrees above the critical temperature, 3 − N α is a small number times t, so κ goes as 1/t. Twice as far above it, κ is half as large.",
      "If the atoms sit so that each one feels a different field than in a round hole, say f × P/ε₀, the order keeps itself going when N α × f = 1.",
    ],
    see: {
      demo: { plot: "neighbors" },
      guess: "Set N α to 2.7. The curve has gone off the top of the graph, so read the number below it: κ is 28. Now go up by only 0.2, to 2.9. Will κ grow by a little or by a lot?",
      saw: "It goes to 88, three times as much, because the bottom of the fraction dropped from 0.1 to 0.033. This close to 3, changing N α by seven percent triples the response. In barium titanate a few degrees are enough, because its N α is much closer to 3 still.",
    },
    plan: [
      "Find how strong each echo is compared with the one before: N α / 3, or N α × f.",
      "Below 1 the order dies out, and at 1 it keeps itself going.",
      "To get the whole response, multiply by 1 / (1 − that number).",
      "If you're given temperatures, count the degrees above the critical temperature. κ goes as one over that.",
      "Check: the closer to the critical temperature, the larger κ.",
    ],
    say: {
      ask: "Barium titanate has a κ in the thousands. Are its atoms so much easier to polarize than others?",
      points: ["Each atom on its own responds quite normally", "A polarized atom makes its neighbors respond, and they pass it on", "In this crystal each echo is almost as strong as the last", "So a small push is repeated many times before it fades"],
      model: "No, one of its atoms alone would respond about like any other. What matters is how they help each other. When one is polarized, its field polarizes the neighbors, and their field works back on it. In this crystal almost all of it comes back each time, so a small push echoes hundreds of times before it fades, and all those echoes add up to a huge response.",
    },
    step: "How huge is the response?",
    before: { lesson: "dipoles", what: "the field of a dipole: it points along the dipole's arrow ahead and behind, against it at the sides, and falls as the cube of the distance" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.int(0, 3), who = r.pick(PEOPLE);
        if (kind === 0) {
          const t1 = r.pick([2, 4, 5, 6, 8, 10, 12, 15, 20]), f = r.pick([2, 3, 4, 5, 0.5, 1.5, 2.5]), k1 = r.pick([3000, 5000, 6000, 8000, 9000, 10000, 12000, 15000, 18000]), t2 = t1 * f, v = k1 / f;
          if (v > 40000 || !Number.isInteger(t2 * 2) || t2 > 80) return null;
          return sum(r, {
            q: `${who} measures a crystal ${t1} degrees above its critical temperature and finds κ = ${num(k1)}. What is κ at ${num(t2)} degrees above it, if κ goes as one over the number of degrees above the critical temperature?`,
            unit: "", v, why: `${num(t2)} is ${f} times ${t1}, so κ is ${num(k1)} / ${f} = ${num(v)}.`,
            miss: [
              [k1 * f, "heat-loosens", f > 1 ? "Farther above, the echoes are weaker. Heat doesn't help here." : "Closer to the critical temperature the echoes are stronger, so κ has to grow.", `${num(k1)} × ${f} = ${num(k1 * f)}`],
              [k1, "steady-part", "The crystal is the same, but when N α is this close to 3, a few degrees change κ a lot.", `Still ${num(k1)}`],
              [k1 / (f * f), "grows-evenly", "The number of degrees counts only once. It isn't squared.", `${num(k1)} / ${br(f * f)} = ${num(k1 / (f * f))}`],
            ].filter(([x]) => (x as number) > 0 && (x as number) < 1e5) as Sum["miss"],
            hint: "Compared with before, how many times as far above the critical temperature is it?",
            sol: [`κ goes as one over t, the number of degrees above the critical temperature.`, `t goes from ${t1} to ${num(t2)}, so it's ${f} times as large.`, `That means dividing κ by ${f}: ${num(k1)} / ${f} = ${num(v)}.`],
            sense: "κ times t stays the same, which gives you a quick way to check.",
            proof: () => { const beta = 9 / (k1 * t1), below = (t: number) => 1 - (3 - beta * t) / 3; return (k1 * below(t1)) / below(t2); },
          });
        }
        if (kind === 1) {
          const f = r.pick([0.25, 0.28, 0.3, 0.32, 0.35, 0.36, 0.38, 0.4, 0.42, 0.45, 0.5, 0.55, 0.6]), v = 1 / f, [thing, only] = r.pick([["atom in a certain crystal", "its neighbors make a field of"], ["atom in a long chain", "the other atoms of the chain make a field of"], ["molecule in a layered crystal", "all the others make a field of"], ["ion in a crystal", "the ions around it make a field of"]] as const);
          return sum(r, {
            q: `At the place of each ${thing}, ${only} ${f} × P/ε₀. There's no field from outside, so P = N α × ${f} × P. How large must N α be for the order to keep itself going?`,
            unit: "", v, why: `P cancels: 1 = ${f} N α, so N α = 1 / ${f} = ${num(v)}.`,
            miss: [
              [3, "wrong-hole", "3 belongs to the round hole, where the share is a third. Here the neighbors are arranged differently.", "1 / (1/3) = 3"],
              [f, "upside-down", "That's how much field you get from P. N α has to make up for it.", `N α = ${f}`],
              [3 * f, "upside-down", "You multiplied by 3. But the 3 was one over a third, and here you need one over the new share.", `3 × ${f} = ${num(3 * f)}`],
            ],
            hint: "P is on both sides, so you can divide it out.",
            sol: [`The order keeps itself going if as much comes back as was there: N α × ${f} × P = P.`, "Divide both sides by P. Its size doesn't matter, as long as it isn't zero.", `N α = 1 / ${f} = ${num(v)}.`],
            sense: f > 1 / 3 ? "The neighbors help more than in the round hole, so N α doesn't even have to reach 3." : "The neighbors help less than in the round hole, so N α has to go above 3.",
            proof: () => solve((x) => { let P = 1; for (let i = 0; i < 50; i++) P = x * f * P; return Math.log(P); }, 0.1, 20),
          });
        }
        if (kind === 2) {
          const x = r.pick([1.5, 2, 2.4, 2.7, 2.85, 2.94, 2.97, 2.98, 2.99, 2.4, 2.88]), v = 1 / (1 - x / 3), [who2, thing] = [r.pick(["crystal", "solid", "ceramic"]), r.pick(["a weak field", "a small voltage", "a tiny field"])];
          return sum(r, {
            q: `In a ${who2} N α is ${x}, and each atom feels E + P/(3 ε₀). How many times as strongly does it respond to ${thing} as it would without the help of its neighbors?`,
            unit: "times", v, why: `Each echo is ${x}/3 = ${num(x / 3, 5)} times as strong as the one before. All together that makes 1 / (1 − ${num(x / 3, 5)}) = ${num(v)} times.`,
            miss: [
              [1 + x / 3, "neighbors-forgotten", "That's the first response and one echo. But each echo sets off another one.", `1 + ${num(x / 3, 5)} = ${num(1 + x / 3)}`],
              [x, "stopped-early", "That's N α itself, the response of the atoms on their own.", `N α = ${x}`],
              [x * v, "stopped-early", "That's κ − 1. The question compares it with N α, the response without help.", `${x} / ${br(1 - x / 3, 4)} = ${num(x * v)}`],
              [x < 2.5 ? 3 / x : NaN, "upside-down", "Each echo is N α / 3 as strong as the last, and the bottom needs 1 minus that.", `3 / ${x} = ${num(3 / x)}`],
            ],
            hint: "How strong is each echo compared with the one before? Then use 1 + x + x² and so on = 1 / (1 − x).",
            sol: [`Whatever polarization is there, the echo is ${x} / 3 = ${num(x / 3, 5)} times as strong.`, `The echoes add up to 1 / (1 − ${num(x / 3, 5)}).`, `1 − ${num(x / 3, 5)} = ${num(1 - x / 3, 4)}, and 1 / ${br(1 - x / 3, 4)} = ${num(v)}.`],
            sense: x > 2.8 ? "This close to 3 you get a very long chain of echoes. That's the secret of barium titanate." : "That's real help, but the chain of echoes ends soon.",
            proof: () => echoes(x / 3),
          });
        }
        const x = r.pick([0.9, 1.2, 1.5, 1.8, 2.1, 2.4, 2.7, 3.3, 3.6]), n = r.pick([2, 3, 4]), v = 100 * (x / 3) ** n;
        return sum(r, {
          q: `A chance bump leaves the atoms of a crystal slightly polarized. There's no field from outside, and N α is ${x}, so each echo is N α / 3 as strong as what was there before. How strong is echo number ${n}, in percent of the first polarization?`,
          unit: "%", v, why: `Each echo is ${num(x / 3)} times as strong as the one before. After ${n} echoes that's ${num(x / 3)}${n === 2 ? "²" : n === 3 ? "³" : "⁴"} = ${num(v / 100)}.`,
          miss: [
            [100 * (x / 3), "stopped-early", `That's what's there after one echo. The question asks for number ${n}.`, `${num(x / 3)}`],
            [100 * (1 - n * (1 - x / 3)), "grows-evenly", "You took away the same amount each time. But each echo is a fraction of what was there just before.", num(1 - n * (1 - x / 3))],
            [100 * x ** n, "wrong-hole", "You left out the 3. The echo is only N α / 3 as strong.", `${Array(n).fill(String(x)).join(" × ")} = ${num(x ** n)}`],
            [100, "steady-part", "It would only stay the same if N α were exactly 3.", "Still 100 percent"],
          ].filter(([y]) => (y as number) > 0) as Sum["miss"],
          hint: "How strong is the first echo? Then take the same fraction of that for the next one.",
          sol: [`Each echo is ${x} / 3 = ${num(x / 3)} times as strong as the last.`, `After ${n} echoes: ${Array(n).fill(num(x / 3)).join(" × ")} = ${num(v / 100)}.`, `That's ${num(v)} percent of the first polarization.`],
          sense: x > 3 ? "It grows with every echo. A crystal like this polarizes itself, until its springs get stiffer." : "It dies out. Without a field, no order is left in the end.",
          proof: () => { let P = 100; for (let i = 0; i < n; i++) P = (x * P) / 3; return P; },
        });
      }
      if (level === 2) {
        const kind = r.int(0, 2), Tc = r.pick([105, 110, 115, 118, 120, 122, 125, 130]);
        if (kind < 2) {
          const C = r.pick([60000, 80000, 90000, 100000, 120000, 150000]), t1 = r.pick([5, 6, 8, 10, 12, 15, 20]), t2 = r.pick([4, 5, 8, 10, 15, 20, 24, 25, 30, 40, 50, 60].filter((t) => t !== t1 && Math.abs(t / t1 - 1) > 0.2)), k1 = C / t1, k2 = C / t2;
          if (k1 > 20000 || k2 > 20000) return null;
          if (kind === 0) return sum(r, {
            q: `The critical temperature of a crystal is ${Tc} °C. At ${Tc + t1} °C it has κ = ${num(k1)}. What is κ at ${Tc + t2} °C, if it follows the simple 1/t rule?`,
            unit: "", v: k2, why: `What counts is how far above ${Tc} °C it is: first ${t1} degrees, then ${t2}. So κ = ${num(k1)} × ${t1} / ${t2} = ${num(k2)}.`,
            miss: [
              [(k1 * (Tc + t1)) / (Tc + t2), "celsius", `You compared the temperatures themselves. What matters is how far they are above ${Tc} °C, because that's where κ would become infinite.`, `${num(k1)} × ${Tc + t1} / ${Tc + t2} = ${num((k1 * (Tc + t1)) / (Tc + t2))}`],
              [(k1 * t2) / t1, "heat-loosens", t2 > t1 ? "Farther above the critical temperature κ is smaller, not larger." : "Closer to the critical temperature κ is larger, not smaller.", `${num(k1)} × ${t2} / ${t1} = ${num((k1 * t2) / t1)}`],
              [k1 * (t1 / t2) ** 2, "grows-evenly", "The number of degrees counts only once. It isn't squared.", `${num(k1)} × (${t1}/${t2})² = ${num(k1 * (t1 / t2) ** 2)}`],
            ],
            hint: "How many degrees above the critical temperature is each of the two?",
            sol: [`First it's ${Tc + t1} − ${Tc} = ${t1} degrees above, then ${Tc + t2} − ${Tc} = ${t2} degrees above.`, "κ goes as one over the number of degrees above.", `κ = ${num(k1)} × ${t1} / ${t2} = ${num(k2)}.`],
            sense: "Kelvin or °C makes no difference here, because the difference between two temperatures is the same in both.",
            proof: () => { const beta = 9 / (k1 * t1), below = (T: number) => 1 - (3 - beta * (T - Tc)) / 3; return (k1 * below(Tc + t1)) / below(Tc + t2); },
          });
          return sum(r, {
            q: `The critical temperature of a crystal is ${Tc} °C. At ${Tc + t1} °C it has κ = ${num(k1)}. At which temperature, in °C, does κ come down or up to ${num(k2)}, if it follows the simple 1/t rule?`.replace("come down or up", k2 < k1 ? "come down" : "rise"),
            unit: "°C", v: Tc + t2, why: `κ × t stays at ${num(k1)} × ${t1} = ${num(C)}. For ${num(k2)} you need t = ${num(C)} / ${br(k2)} = ${num(t2)} degrees, which is ${Tc + t2} °C.`,
            miss: [
              [t2, "stopped-early", "That's how far above the critical temperature it is. Add the two to get the temperature itself.", `${num(C)} / ${br(k2)} = ${num(t2)}`],
              [((Tc + t1) * k1) / k2, "celsius", `You used the whole temperature in °C. But κ depends only on how far it is above ${Tc} °C.`, `${Tc + t1} × ${num(k1)} / ${br(k2)} = ${num(((Tc + t1) * k1) / k2)}`],
              [Tc - t2, "upside-down", "Below the critical temperature the crystal polarizes itself, and this rule doesn't work.", `${Tc} − ${num(t2)} = ${num(Tc - t2)}`],
            ],
            hint: "κ times the number of degrees above the critical temperature always stays the same.",
            sol: [`At ${Tc + t1} °C it's ${t1} degrees above, and κ × t = ${num(k1)} × ${t1} = ${num(C)}.`, `That product stays the same, so t = ${num(C)} / ${br(k2)} = ${num(t2)} degrees.`, `That's ${Tc} + ${num(t2)} = ${num(Tc + t2)} °C.`],
            sense: "κ changes a lot over just a few degrees. In a capacitor that's a nuisance, so manufacturers mix in other atoms to make the curve flatter.",
            proof: () => { const beta = 9 / (k1 * t1), below = (T: number) => 1 - (3 - beta * (T - Tc)) / 3; return solve((T) => (k1 * below(Tc + t1)) / below(T) - k2, Tc + 0.01, Tc + 2000); },
          });
        }
        const beta = r.pick([0.0001, 0.0002, 0.0003, 0.0004, 0.0005]), t = r.pick([20, 30, 40, 50, 60, 80, 100, 120, 150]), now = round(3 - beta * t, 5), ask = r.chance(0.5), v = ask ? t : 1 + now / (1 - now / 3);
        return sum(r, {
          q: `A crystal has N α = ${num(now)}. Each degree of cooling raises N α by ${plain(beta)}, because the crystal shrinks a little. ${ask ? "After how many degrees of cooling does it polarize itself?" : "How large is its κ now?"}`,
          unit: ask ? "degrees" : "", v, why: ask ? `It polarizes itself at N α = 3. It's ${plain(3 - now)} short of that, and ${plain(3 - now)} / ${plain(beta)} = ${t} degrees.` : `1 − ${num(now)}/3 = ${num(1 - now / 3, 4)}, and κ − 1 = ${num(now)} / ${br(1 - now / 3, 4)} = ${num(v - 1)}.`,
          miss: ask ? [
            [3 / beta, "stopped-early", "N α doesn't have to grow by the whole 3, only by the little bit that's missing.", `3 / ${plain(beta)} = ${num(3 / beta)}`],
            [t / 3, "stopped-early", "You divided by 3 as well. But it's N α itself that has to reach 3, so use the distance from N α to 3.", `${plain((3 - now) / 3)} / ${plain(beta)} = ${num(t / 3)}`],
            [((3 - now) / beta) * 3, "upside-down", "The 3 doesn't multiply the degrees. It's only the value N α has to reach.", `3 × ${t} = ${3 * t}`],
          ] : [
            [1 + now, "neighbors-forgotten", "That would be right for a gas. Here almost all of the response comes from the neighbors' echoes.", `1 + ${num(now)} = ${num(1 + now)}`],
            [1 / (1 - now / 3), "stopped-early", "That's how many times larger the echoes make the response. κ − 1 is N α times that.", `1 / ${br(1 - now / 3, 4)} = ${num(1 / (1 - now / 3))}`],
            [1 / beta, "stopped-early", "That's one over the change per degree. It tells you nothing about where the crystal is now.", `1 / ${plain(beta)} = ${num(1 / beta)}`],
          ],
          hint: ask ? "How large does N α have to be for the order to keep itself going? How far away is that?" : "κ − 1 = N α / (1 − N α / 3). Keep all the digits in the bottom.",
          sol: ask ? ["The order keeps itself going once N α reaches 3.", `It's 3 − ${num(now)} = ${plain(3 - now)} short of that.`, `Each degree adds ${plain(beta)}, so it takes ${plain(3 - now)} / ${plain(beta)} = ${t} degrees.`] : [`The bottom: 1 − ${num(now)} / 3 = ${num(1 - now / 3, 4)}. Every digit counts here.`, `κ − 1 = ${num(now)} / ${br(1 - now / 3, 4)} = ${num(v - 1)}.`, `Adding 1 hardly changes that, so κ is ${num(v)}.`],
          sense: ask ? "So a tiny change in N α makes the difference between an ordinary crystal and one that polarizes itself." : "When N α is this close to 3, κ gets large. That's why κ of these crystals reacts so strongly to a few degrees.",
          proof: () => { if (ask) { let x = now, n = 0; while (x < 3 - beta / 2) { x += beta; n++; } return n; } let all = 0, one = now; for (let i = 0; i < 20000; i++) { all += one; one *= now / 3; } return 1 + all; },
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const e = r.pick([8, 10, 12, 13, 15, 18, 20, 25]), soft = r.pick([0, 0, 6, 9, 12, 15, 18, 21]), t = r.pick([4, 5, 8, 10, 12, 15, 20, 25, 30]), lost = 3 * e - soft, beta = 3 * lost * 1e-6, v = 9 / (beta * t);
        if (lost < 6 || v > 60000) return null;
        return sum(r, {
          q: `When a crystal warms by one degree, every edge gets longer by ${e} millionths.${soft ? ` At the same time α grows by ${soft} millionths of itself, because the springs get a little softer.` : " Assume that α stays the same."} At the critical temperature N α is exactly 3. What is κ − 1 at ${t} degrees above it?`,
          unit: "", v, why: `With each degree N drops by 3 × ${e} = ${3 * e} millionths${soft ? `, and N α by ${3 * e} − ${soft} = ${lost}` : ""}. So β = 3 × ${lost} = ${3 * lost} millionths, and 9 / (β t) = ${num(v)}.`,
          miss: [
            ...(soft ? [[9 / (9 * e * 1e-6 * t), "stopped-early", "You counted the expansion but left out the softer springs. They make up for part of what N α loses.", `β taken as 3 × ${3 * e} = ${9 * e} millionths: ${num(9 / (9 * e * 1e-6 * t))}`]] as Sum["miss"] : []),
            [v / 3, "stopped-early", "There's also a 3 in the top, because N α is about 3. So κ − 1 is 3 / (β t / 3), which is 9 / (β t).", `3 / (β t) = ${num(v / 3)}`],
            [v * 3, "stopped-early", `N α loses ${lost} millionths of itself. Since N α is 3, that's three times as much.`, `β taken as ${lost} millionths: ${num(v * 3)}`],
          ],
          hint: "What fraction of itself does N lose when all three edges get longer? Then N α = 3 − β t, and κ − 1 = 9 / (β t).",
          sol: [
            `The volume has three edges, so it grows by 3 × ${e} = ${3 * e} millionths, and N drops by the same fraction.`,
            soft ? `α makes up for ${soft} of those. So N α loses ${3 * e} − ${soft} = ${lost} millionths of itself with each degree.` : "α stays the same, so N α drops by the same fraction.",
            `N α is close to 3, so β = 3 × ${lost} = ${3 * lost} millionths.`,
            `κ − 1 = 9 / (β t) = 9 / (${3 * lost} × 10⁻⁶ × ${t}) = ${num(v)}.`,
          ],
          sense: "For barium titanate, measurements give about 150,000 / t. So this is the right order of magnitude.",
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
          q: `In ${crystal} all the dipoles point forward, and neighbors are one step apart. At a distance of R steps and an angle θ from its arrow, a dipole contributes (3 cos² θ − 1) / R³ to the field. Now take one atom and the ${all} others that sit ${place}. How much do those contribute together at our atom, including the sign?`,
          unit: "", v, why: `R² = ${R2} and cos² θ = ${n * n}/${R2}. Each contributes (${num(3 * c2, 4)} − 1) / ${br(cube, 4)} = ${num(one)}, so ${count} of them contribute ${num(v)}.`,
          miss: [
            [one, "stopped-early", `That's one of them. There are ${count}, and they all contribute the same amount.`, num(one)],
            [(count * (3 * Math.sqrt(c2) - 1)) / cube, "grows-evenly", "You need to square the cosine.", `3 × ${num(Math.sqrt(c2), 4)} − 1 = ${num(3 * Math.sqrt(c2) - 1)}`],
            [(count * (3 * c2 - 1)) / R2, "grows-evenly", "The field of a dipole falls as the cube of the distance, not the square.", `${num(3 * c2 - 1)} / ${R2} = ${num((3 * c2 - 1) / R2)} for each`],
            [-v, "arrows-as-numbers", v > 0 ? "These atoms help. Ahead of a dipole and behind it, the field points along its arrow." : "These atoms hinder. Out to the side of a dipole, its field points against its arrow.", num(-v)],
          ].filter(([x]) => x !== 0) as Sum["miss"],
          hint: "The Pythagorean theorem gives you R², and cos θ is the forward distance divided by R.",
          sol: [`It's ${m} to the side and ${n} forward, so R² = ${m * m} + ${n * n} = ${R2}, and R³ = ${R2} × √${R2} = ${num(cube, 4)}.`, `cos θ is the forward distance over R, so cos² θ = ${n * n}/${R2}${n * n % R2 === 0 ? "" : ` = ${num(c2, 4)}`}.`, `Each contributes (3 × ${num(c2, 4)} − 1) / ${br(cube, 4)} = ${num(one)}.`, `The ${all} are placed the same way, so together it's ${num(v)}.`],
          sense: v > 0 ? "It's positive, so these neighbors help keep the order going." : "It's negative, so these neighbors work against the order.",
          // Two charges very close together, and their field at the place, worked out with Coulomb's law.
          proof: () => { const d = 1e-3, along = (y: number) => y / Math.hypot(m, y) ** 3; return (count * (along(n - d / 2) - along(n + d / 2))) / d; },
        });
      }
      const own = r.pick([4.6, 4.7, 4.81, 4.9, 5]), near = r.pick([0.4, 0.5, 0.58, 0.7, 0.8, 1, 1.2]), corner = r.pick([0.04, 0.06, 0.1, 0.15]), pattern = r.pick([["all rows point the same way", -near - corner, "The four nearest rows and the four at the corners all subtract."], ["every second row is turned around, like the black and white squares of a chessboard", near - corner, "The four nearest rows point the other way, so now they help. The four at the corners point the same way as ours and still subtract."], ["the rows alternate layer by layer, one layer forward and the next one back", corner, "Two of the four nearest rows help and two hinder, so they cancel. The four at the corners are all turned around, so they help."]] as const), total = own + pattern[1], v = (4 * Math.PI) / total;
      return sum(r, {
        q: `Measured in units of P/(4 π ε₀), the field at an atom in a crystal gets ${own} from the atom's own row. Rows that point the same way as its own subtract from that: ${near} for the four nearest together and ${corner} for the four at the corners together. Rows that are turned around add the same amount instead. Now ${pattern[0]}. How large must N α be for this order to keep itself going?`,
        unit: "", v, why: `The rows add up to ${num(total)}, so the field is ${num(total)} P/(4 π ε₀). The order keeps itself going if N α × ${num(total)} / (4 π) = 1, so N α = ${num(v)}.`,
        miss: [
          [(4 * Math.PI) / own, "neighbors-forgotten", "You counted only the atom's own row. The other rows help or hinder a little too.", `12.57 / ${own} = ${num((4 * Math.PI) / own)}`],
          [(4 * Math.PI) / (own - pattern[1]), "arrows-as-numbers", "The other rows went in with the wrong sign. Next to a row that points the same way as ours, its field points backward.", `12.57 / ${br(own - pattern[1])} = ${num((4 * Math.PI) / (own - pattern[1]))}`],
          [total / (4 * Math.PI), "upside-down", "That's the share f in f × P/ε₀. N α is one over it.", `${num(total)} / 12.57 = ${num(total / (4 * Math.PI))}`],
          [3, "wrong-hole", "3 belongs to the round hole, where we treat the neighbors as smooth stuff. Here you're adding up the rows one by one.", "1 / (1/3) = 3"],
        ],
        hint: "First add up all the rows with their signs. Then use P = N α × (sum) / (4 π) × P.",
        sol: [`${pattern[2]}`, `The sum is ${own} ${pattern[1] < 0 ? "−" : "+"} ${num(Math.abs(pattern[1]))} = ${num(total)}, so the field at each atom is ${num(total)} P/(4 π ε₀).`, `With no field from outside, P = N α ε₀ × ${num(total)} P/(4 π ε₀). P and ε₀ cancel.`, `N α = 4 π / ${br(total)} = 12.57 / ${br(total)} = ${num(v)}.`],
        sense: "The arrangement with the largest sum needs the smallest N α. So as a crystal cools and N α creeps up, that's the one that becomes ordered first.",
        proof: () => solve((x) => (x * total) / (4 * Math.PI) - 1, 0.1, 20),
      });
    },
  },
  {
    id: "crystals-with-charge", name: "Crystals that charge themselves", concept: true,
    spot: "A crystal or a piece of wax is squeezed, heated, broken or put under a voltage, and charge appears, disappears or never shows up.",
    teach: [
      "Picture two floors with arrows on their tiles. On the first, every arrow has a partner that points the opposite way, so when you press on the floor, whatever one arrow does, its partner cancels. On the second, the arrows have no partners like that, and pressing leaves something over. That's the whole secret of crystals that make a voltage.",
      "There's an easy test. Start at any atom and go some distance in any direction, then go just as far in the opposite direction. If you always find the same thing in both places, the crystal has a center of symmetry, and squeezing it gives no voltage. Table salt is like that. Quartz isn't.",
      "It works both ways. Squeeze quartz and you get a voltage. Put a voltage on it and it changes its shape by a tiny amount, so if the voltage swings back and forth, the crystal does too.",
      "Some crystals are polarized all the time. So why don't they attract everything around them? Because stray charge from the air has settled on their faces and canceled the charge there. If you heat or squeeze a crystal like that, its P changes at once, but the stray charge takes a while to catch up, and until then you can see charge.",
    ],
    plan: [
      "What changes the polarization here: a squeeze, heat, a voltage, or nothing?",
      "Does the pattern have a center of symmetry? If it does, squeezing gives nothing.",
      "What has settled on the faces? Stray charge from the air hides anything that stays the same for long.",
      "So look for a change, and ask how long ago it happened.",
    ],
    say: {
      ask: "Tourmaline is polarized all the time. So why does it attract ash only when it has just been heated?",
      points: ["Stray charges from the air settle on its faces and cancel the charge there", "So at a steady temperature you don't notice anything", "Heating makes the crystal expand and changes its polarization a little", "The stray charge no longer matches, until more of it has arrived"],
      model: "Its faces would always be charged, but the air has a few stray charges, and over time they settle there and cancel that charge. When I heat the crystal it expands, and its polarization changes a little. Now the stray charges don't match anymore, so some charge is left over, and that attracts the ash. After a while new stray charges have settled, and the effect is gone.",
    },
    step: "Crystals that charge when squeezed",
    before: { lesson: "dielectrics", what: "what polarization is, and why charge shows up on the faces of a polarized piece" },
    make: fromCases({
      1: [
        (r) => {
          const [thing, act] = r.pick([["A gas lighter clicks and makes a spark, though it has no battery", "gets hit by a spring hammer"], ["The button on a gas grill makes a spark with every push, year after year, without a battery", "gets hit when the button snaps"], ["A toy flashes for a moment each time you knock it on the table, without a battery", "gets squeezed by the knock"]] as const);
          return {
            question: `${thing}. Where does the voltage come from?`,
            right: [`From a crystal that ${act}`, "Squeezing shifts its plus and minus atoms by different amounts, and for a moment that gives thousands of volts."],
            wrong: [
              ["From charge that was stored in it at the factory", "Stray charge from the air would have canceled that long ago. And it would be used up after the first spark.", "familiar-cause"],
              ["From the heat of parts rubbing together", "Rubbing makes heat slowly and steadily. Here there's one sharp click, and the spark comes with it.", "familiar-cause"],
            ],
            solution: ["Something hits the crystal and squeezes it for a moment.", "Its pattern has no center of symmetry, so plus and minus shift by different amounts, and charge shows up on its faces.", "The faces are small and the charge has nowhere to go, so the voltage gets high enough to jump through air."],
            sense: "The energy comes from your hand. It isn't much, but a spark doesn't need much.",
            because: "It works again and again, but only when something gets hit. Neither stored charge nor heat would do that.",
          };
        },
        (r) => {
          const [use, what] = r.pick([["In a watch a sliver of quartz", "keep time"], ["In a computer a small plate of quartz", "set the pace"], ["In a radio transmitter a slice of quartz", "keep the frequency steady"]] as const);
          return {
            question: `${use} vibrates and helps to ${what}. What keeps it vibrating?`,
            right: ["A small voltage that swings back and forth", "Quartz makes a voltage when you squeeze it, and it works in reverse too: a voltage changes its shape."],
            wrong: [
              ["Its own polarization, which keeps flipping back and forth by itself", "Nothing keeps swinging forever on its own. The battery has to supply a little energy with each swing.", "familiar-cause"],
              ["The warmth of your hand or of the room", "The bumps of heat go in all directions and have no rhythm.", "heat-loosens"],
            ],
            solution: ["Squeezing quartz gives a voltage. That also works in reverse, so a voltage squeezes or stretches it a little.", "A voltage that swings back and forth makes the crystal vibrate.", "It vibrates most easily at its own natural frequency, like a bell, and that frequency is very steady."],
            sense: "Most watch crystals vibrate 32,768 times a second. Cut that in half fifteen times and you have one tick a second.",
            because: "If the battery dies, the crystal stops vibrating. So it must be driven by a voltage from outside.",
          };
        },
        (r) => {
          const [stuff, who] = [r.pick(["wax", "waxy resin", "soft plastic", "beeswax"]), r.pick(PEOPLE)];
          return {
            question: `${who} wants a piece of ${stuff} that stays polarized with no field around. What should ${who} do?`,
            right: ["Melt it, put it in a strong field, and let it harden there", "While it's liquid its molecules can turn. When it hardens, they get stuck the way they are."],
            wrong: [
              ["Hold the cold, solid piece in a strong field for a moment, then take the field away", "In the solid the molecules can't turn. Its electrons get pulled aside, but they spring back when the field is gone.", "all-in-line"],
              ["Melt it and let it harden without any field", "Then the molecules point in all directions, and their arrows cancel.", "arrows-as-numbers"],
              ["Heat it in the field and take the field away while it's still hot", "Then the heat shakes the order away before the molecules are stuck.", "heat-loosens"],
            ],
            solution: ["The molecules can only turn if they're free, so it has to be melted.", "They only line up if there's a field, so it has to be switched on.", "And the order only lasts if they get stuck while the field is still there, so let it harden first."],
            sense: "A piece like this is called an electret. It's the electric version of a magnet.",
            because: "You can magnetize steel the same way: heat it, put it in a magnetic field, and let it cool there.",
          };
        },
        (r) => {
          const stuff = r.pick(["tourmaline", "lithium niobate, a crystal that stays polarized on its own,", "a crystal that stays polarized on its own"]);
          return {
            question: `The cells of ${stuff} are all little dipoles that point the same way. But a piece that has been on the shelf for a year doesn't attract anything. Why not?`,
            right: ["Stray charge from the air has settled on its faces", "Each face attracts the opposite charge until its own is canceled, and then you can't feel anything outside."],
            wrong: [
              ["Its dipoles have turned in all directions over time", "They're part of how the crystal is built, so they can't tumble around like molecules in a gas.", "familiar-cause"],
              ["The dipoles inside cancel each other", "Inside, plus and minus ends do cancel. But that would still leave the last ends uncovered at the two outer faces.", "arrows-as-numbers"],
            ],
            solution: ["All the cells point the same way, so one face should be plus and the opposite one minus.", "But there are always a few charged particles in the air, and each face attracts the ones with the opposite sign.", "After a while they've canceled the charge on the faces, and you can't feel anything outside."],
            sense: "Warm it a little and the charge shows up right away. So the order was there all along.",
            because: "Break it in two in a vacuum, and the fresh faces do show charge.",
          };
        },
      ],
      2: [
        (r) => {
          const [salt, one, two] = r.pick([["table salt", "sodium", "chlorine"], ["potassium chloride", "potassium", "chlorine"], ["lithium fluoride", "lithium", "fluorine"]] as const);
          return {
            question: `A crystal of ${salt} is made of charged atoms, ${one} plus and ${two} minus. You squeeze it hard. Does a voltage appear?`,
            right: ["No, because the shifts in it cancel each other", "Whatever shifts on one side is canceled by the opposite side. From every atom the pattern looks the same in opposite directions, and a squeeze doesn't change that."],
            wrong: [
              ["Yes, because its atoms are charged and get shifted", "They do get shifted. But for every shift there's an equal one the opposite way, so the arrows cancel.", "arrows-as-numbers"],
              ["No, because its atoms can't move at all", "They do move closer together, or you couldn't squeeze it. They just do it evenly.", "steady-part"],
            ],
            solution: [`Start at a ${one} atom. There's a ${two} atom to the right and another one just as far to the left, and it's like that in every direction.`, "That's called a center of symmetry. Squeezing pushes the atoms closer together, but the two sides stay alike.", "So the middle of the plus and the middle of the minus stay in the same place, and there's no voltage."],
            sense: "Having charged atoms isn't enough. The pattern has to be lopsided.",
            because: "Suppose it did become plus on the right. Now turn the crystal around. It looks just as it did before, so it should still be plus on the right, but the plus has moved to the left. It can't be both.",
          };
        },
        (r) => {
          const up = r.chance(0.5), who = r.pick(PEOPLE);
          return {
            question: `${who} ${up ? "warms" : "cools"} a tourmaline crystal, and it attracts ash. Then the crystal stays at the new temperature for a day. Does it still attract ash?`,
            right: ["No, because new stray charge has settled on its faces", "The polarization is steady again, so in time the stray charge matches it again."],
            wrong: [
              ["Yes, as long as it isn't back at the old temperature", "What you notice isn't the temperature but the part of P that hasn't been canceled yet. In a day, stray charge from the air has taken care of that.", "familiar-cause"],
              ["No, because the change has destroyed its order", "The order is part of how it's built. Change the temperature again and the effect comes back.", "familiar-cause"],
            ],
            solution: ["When the temperature changes, the crystal expands or shrinks, and its polarization changes a little.", "The old stray charge doesn't match anymore, so some charge is left over and attracts the ash.", "At a steady temperature P stays the same, and new stray charge cancels what's left within minutes or hours."],
            sense: "What you notice is the change, never the steady state.",
            because: `Bring it back to the old temperature and it attracts ash again, with plus and minus swapped. So the charge had only been canceled, not used up.`,
          };
        },
        (r) => {
          const [first, second] = r.pick([["squeezed", "pulled"], ["pulled", "squeezed"], ["squeezed", "stretched"], ["stretched", "squeezed"]] as const), volts = r.pick([20, 50, 80, 200]);
          return {
            question: `A thin slice of quartz is ${first} a little, and a meter shows +${volts} volts. Now it's ${second} just as much. What does the meter show?`,
            right: [`About −${volts} volts, because the shift reverses`, "The atoms shift the other way by the same small amount, so the charges on the faces trade places."],
            wrong: [
              [`+${volts} volts again, because it's the same amount`, "It's the same amount, but in the opposite direction. The shift inside reverses, and so does the voltage.", "arrows-as-numbers"],
              first === "squeezed" ? ["Nothing, because only squeezing gives a voltage", "Squeezing is just one way to shift plus against minus. Pulling does it too.", "familiar-cause"] : ["Nothing, because the squeeze just undoes what was done before", `Undoing it brings the meter back to zero. But now the slice is squeezed just as much as it was ${first} before, so it has gone past zero to the other side.`, "stopped-early"],
            ],
            solution: [`When it's ${first}, the plus shifts a little against the minus, and the meter shows +${volts}.`, `When it's ${second}, every atom moves the opposite way.`, `For small changes, twice the change in shape gives twice the voltage. So if you reverse the change, you reverse the voltage too: about −${volts} volts.`],
            sense: "This is how a crystal pickup works on a guitar. The wood vibrates back and forth, and the voltage in the wire swings between plus and minus.",
            because: "At rest it shows zero. If a smooth curve goes up through zero there, it has to be below zero on the other side.",
          };
        },
        (r) => {
          const [thing, does] = r.pick([["The buzzer in a smoke alarm", "shrieks"], ["The small disk in a musical greeting card", "plays a tune"], ["The beeper in a kitchen timer", "beeps"]] as const);
          return {
            question: `${thing} ${does}. Inside is a thin disk of a polarized ceramic with wires on both faces. How does it make a sound?`,
            right: ["A swinging voltage makes the disk bend back and forth", "A voltage changes the shape of a material like this. If the voltage swings, the disk swings with it, and that moves the air."],
            wrong: [
              ["The current heats the disk, so it expands and shrinks", "Heating and cooling are far too slow to make a tone like this, and hardly any current flows through an insulator.", "familiar-cause"],
              ["Sparks inside it crackle very fast", "It runs on a few volts. A spark in air needs at least a few hundred.", "familiar-cause"],
            ],
            solution: ["Squeeze a ceramic like this and you get a voltage. In reverse, a voltage makes it slightly wider or narrower.", "It's glued to a thin metal sheet, so when it gets wider, the sheet bends.", "The voltage swings a few thousand times a second. So does the sheet, and the air carries that to your ear."],
            sense: "The same disk can work as a microphone: sound bends it, and it makes a voltage.",
            because: "The pitch depends on how fast the voltage swings, not on how large it is. So the disk must be following the voltage swing by swing.",
          };
        },
      ],
      3: [
        (r) => {
          const stuff = r.pick(["barium titanate", "a ceramic like barium titanate"]);
          return {
            question: `A small disk is pressed and baked from a powder of ${stuff}. It contains countless tiny crystals that point in all directions. Each of them makes a voltage when it's squeezed, but the disk as a whole doesn't. How can you fix that?`,
            right: ["Cool it through the critical temperature in a strong field", "As the order forms, the field makes it point the same way in all the tiny crystals, as nearly as they can."],
            wrong: [
              ["Squeeze it much harder", "Every tiny crystal would respond more, but still in all directions. However hard you squeeze, the arrows cancel.", "arrows-as-numbers"],
              ["Heat it far above the critical temperature and use it there", "Up there the tiny crystals lose their order altogether, and the effect goes with it.", "heat-loosens"],
              ["Nothing, because every tiny crystal in it has a center of symmetry", "If they did, they couldn't make a voltage on their own. They only cancel because they're all mixed up.", "steady-part"],
            ],
            solution: ["Each tiny crystal has its own arrow. With all directions mixed, the arrows add up to nothing.", "Above the critical temperature there's no order yet. If a strong field is on while the disk cools through it, the order forms along the field.", "Afterward the arrows all point roughly the same way, and the whole disk responds to a squeeze."],
            sense: "Nearly all buzzers and lighters use ceramics that were treated this way.",
            because: "It's like wax that hardens in a field. You have to set the order at the moment when it can still be chosen.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), shape = r.pick(["disk", "small plate", "bar"]);
          return {
            question: `Quartz gives a voltage when you squeeze it in the right direction. But when ${who} warms a whole ${shape} of it evenly, there's no voltage. How can that be?`,
            right: ["Warming doesn't favor any of its three equal directions", "When it's warmed evenly, the three arrows change by the same amount, and three equal arrows spread evenly cancel. A squeeze picks out one of them."],
            wrong: [
              ["Warming doesn't move its atoms", "It expands like nearly everything else, so its atoms do move. They just move the same way in all three directions.", "steady-part"],
              ["The voltage does appear, but heat makes it leak away at once", "Quartz is a very good insulator, even when it's warm, so a voltage wouldn't leak away that fast.", "familiar-cause"],
              ["Quartz has a center of symmetry, but only when it's warm", "Then warm quartz couldn't respond to a squeeze either, but it does. A little warming doesn't change its pattern.", "familiar-cause"],
            ],
            solution: ["In quartz the arrows point in three directions, a third of a circle apart. When the crystal is at rest, they cancel.", "Heat has no direction, so all three arrows change by the same amount and still cancel.", "A squeeze along one of them changes that one more than the other two, and then something is left over."],
            sense: "Tourmaline is different. It has one special direction, so even heat leaves something over.",
            because: "Suppose warming made one side plus. Turn the crystal by a third of a circle and it looks the same as before, but the plus would now be somewhere else. So there can't be one.",
          };
        },
        (r) => {
          const glass = r.pick(["window glass", "a clear plastic with its molecules in a jumble", "quartz glass, melted and cooled quickly"]);
          return {
            question: `Ordinary quartz gives a voltage when you squeeze it. What about ${glass}?`,
            right: ["No voltage, because its atoms are in a jumble", "No direction is special. Each little region may be lopsided, but in all directions equally often, so they cancel."],
            wrong: [
              ["The same voltage, as long as it contains the same atoms", "It's the pattern that counts, not the atoms. Without a pattern, there's no common direction.", "arrows-as-numbers"],
              ["A larger voltage, because its atoms are freer to move", "They may move more. But without order, their shifts point in all directions and cancel.", "heat-loosens"],
            ],
            solution: ["To get a voltage, all the small shifts have to have some direction in common.", "In a quartz crystal every cell is built and turned like the next one, so they all respond alike.", "Here every small region is turned a different way, so the whole piece looks the same in all directions."],
            sense: "A plastic can work if it's polarized while it hardens, because that gives it a direction.",
            because: "Suppose it did become plus on the right. Turn the piece around and it's still the same kind of jumble, but now the plus is on the left. Neither side can win.",
          };
        },
        (r) => {
          const [rows, name] = r.pick([["every second row of dipoles points the other way", "lead zirconate"], ["neighboring rows of dipoles point in opposite directions", "one kind of crystal"]] as const);
          return {
            question: `In ${name} the atoms shift by themselves below a critical temperature, but ${rows}. What do you find on its faces when they're freshly cut?`,
            right: ["Nothing. It's perfectly ordered inside, but the rows cancel", "There are as many arrows one way as the other, so P is zero."],
            wrong: [
              ["Plus and minus faces, as in barium titanate", "In barium titanate all the rows point the same way. Here each row cancels its neighbor.", "arrows-as-numbers"],
              ["Nothing, because without a field there's no order in it", "There is order, and it's very regular. It just doesn't add up to a common direction.", "steady-part"],
            ],
            solution: ["Each atom is shifted, and the pattern is perfectly regular.", "But for every row that points one way, there's one that points the other way.", "Averaged over a few rows P is zero, and where P is zero, no charge shows up on a face."],
            sense: "Crystals like this are called antiferroelectric. Their order shows up in the way they scatter x-rays.",
            because: "At the critical temperature there's a jump in their κ and in the heat they take in. So something does become ordered there, even though you can't see it from outside.",
          };
        },
        (r) => {
          const [store, bit] = r.pick([["a memory chip", "a 1 or a 0"], ["a bus pass", "a 1 or a 0"], ["a small control unit in a car", "a 1 or a 0"]] as const);
          return {
            question: `In ${store} tiny pieces of a ferroelectric crystal store ${bit}. In an ordinary capacitor the charge leaks away. Why does the bit stay here when the power is off?`,
            right: ["The polarization keeps itself going and doesn't need a field", "Each atom is held in place by the field of the others. It takes a strong field from outside to flip them all."],
            wrong: [
              ["Because a ferroelectric is a perfect insulator, so no charge can leak", "Some charge always leaks. But the bit isn't in the charge on the plates. It's in the order inside.", "familiar-cause"],
              ["Because the order forms again whenever the power comes back", "New order couldn't know which way the old one pointed. The bit is there all the time, with or without power.", "familiar-cause"],
            ],
            solution: ["In an ordinary insulator the polarization disappears as soon as the field does.", "In a ferroelectric crystal each atom feels the field of its polarized neighbors, and that's enough to keep it polarized.", "The order can point up or down, one for 1 and the other for 0. A strong field flips it, and then it stays that way."],
            sense: "If you heat a chip like this above the critical temperature of its crystal, all the bits are lost.",
            because: "To read the bit, you apply a field and see if a lot of charge flows. That only happens if the order had to flip. So the bit was in the order.",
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
        { value: 4, why: "You divided by 2, but the stiffness of the springs goes as the square of ω₀.", mistake: "grows-evenly", work: ["8 / 2 = 4"] },
        { value: 32, why: "Electrons that swing faster are on stiffer springs, so they move less, not more.", mistake: "upside-down", work: ["8 × 2² = 32"] },
        { value: 16, why: "Swinging twice as fast doesn't mean responding twice as much. ω₀ is in the bottom of the formula, and it's squared.", mistake: "upside-down", work: ["8 × 2 = 16"] },
        { value: 8, why: "You're right that the number of atoms is the same. But each of them responds less, because its springs are stiffer.", mistake: "steady-part", work: ["Still 8"] },
      ],
      solution: ["An electron in an atom is like a weight on a spring, and that spring has the stiffness m ω₀².", "To swing twice as fast, the spring has to be 2 × 2 = 4 times as stiff.", "So the same field moves the electron only a quarter as far, and each atom becomes a dipole that's only a quarter as strong.", "There are just as many atoms as before, so κ − 1 is 8 / 4 = 2 parts in ten thousand."],
      sense: "Helium holds its electrons more tightly than any other atom, and it has the smallest κ − 1 of all gases, less than 1 part in ten thousand.",
    },
    // In a gas of polar molecules the response from turning is 6 units at 300 K. You heat it to 600 K in a closed box.
    "1eptznw": {
      idea: "turning", level: 1,
      typed: [
        { value: 12, why: "Heat does make the molecules livelier, but not more orderly. It shakes them out of line.", mistake: "heat-loosens", work: ["6 × 600 / 300 = 12"] },
        { value: 6, why: "The molecules and their number are the same. But how well they line up depends on how hard they're shaken.", mistake: "steady-part", work: ["Still 6"] },
        { value: 1.5, why: "The temperature counts only once. It's the dipole that's squared.", mistake: "grows-evenly", work: ["6 / 2² = 1.5"] },
      ],
      solution: ["The field tries to line the molecules up, and the bumps of heat knock them around.", "The order that's left goes as p E / (3 k T), so it goes as one over the temperature in kelvin.", "The box is closed, so the number of molecules stays the same.", "From 300 K to 600 K the shaking doubles, so the order drops to half: 6 / 2 = 3 units."],
      sense: "In an open container, some of the gas would also flow out, and only 1.5 units would be left.",
    },
    // For those who went deeper: in a very strong field p E is 8 times k T.
    "2pv3tu": {
      idea: "whole-curve", level: 1,
      typed: [
        { value: 800 / 3, why: "The short rule y / 3 only works while y is small. Order can't be better than 100 percent.", mistake: "short-rule-too-far", work: ["8 / 3 = 2.67, or 267%"] },
        { value: 12.5, why: "1/8 is what's missing from perfect order.", mistake: "stopped-early", work: ["1 / 8 = 0.125"] },
        { value: 100, why: "Nearly, but the bumps still tip each molecule a little to one side.", mistake: "all-in-line", work: ["All lined up"] },
        { value: 62.5, why: "The 3 belongs to the rule for a weak field. In a strong one, 1/y is missing, not 3/y.", mistake: "short-rule-too-far", work: ["1 − 3/8 = 0.625"] },
      ],
      solution: ["Here y = p E / (k T) = 8.", "In the whole formula, (e^y + e^(−y)) / (e^y − e^(−y)) − 1/y, the e^(−y) is only 0.0003 while e^y is 2,981, so the fraction is practically 1.", "That leaves 1 − 1/8 = 0.875, or 87.5 percent."],
      sense: "It's below 100 percent, as it has to be, but close to it, because the field is much stronger than the heat.",
    },
    // You warm a gas at constant volume and find that its κ does not change at all.
    "1mkssr4": {
      idea: "who-can-follow", level: 1, options: [{ mistake: "all-in-line" }, { mistake: "steady-part" }, null],
      solution: ["κ − 1 has two parts, stretching and turning.", "Turning goes as 1/T. If the molecules had a dipole of their own, κ would drop when you warm the gas.", "It doesn't, so nothing in the gas turns, and the molecules must be nonpolar.", "They do respond, because κ is above 1. That's the stretching of their electrons, and heat doesn't change it."],
      sense: "Oxygen, nitrogen and carbon dioxide behave like this. Steam and ammonia don't.",
    },
    // In a field that flips a million times a second, liquid water still has a κ of about 80. For ice about 3.
    "1rcivpq": {
      idea: "who-can-follow", level: 2, options: [{ mistake: "familiar-cause", work: ["8 percent fewer molecules: 80 × 0.92 = 74, not 3"] }, null, { mistake: "time-forgotten" }],
      solution: ["Nearly all of water's 80 comes from molecules that turn.", "In ice each molecule is held by its neighbors. It can turn around now and then, but not a million times a second.", "So at this frequency the turning drops out. What's left is the stretching of the electrons and a small shift of the atoms, and that gives about 3.", "If the field changes very slowly, ice responds about as strongly as water."],
      sense: "A microwave oven flips the field even faster, so it heats water well and ice poorly.",
    },
    // Three small holes are cut, in thought, in the same polarized block.
    "1yrkziv": {
      idea: "field-in-a-hole", level: 1, options: [null, { mistake: "wrong-hole", work: ["The field in the slot is E, with nothing added."] }, { mistake: "wrong-hole", work: ["The round hole has E + P/(3 ε₀)."] }],
      solution: ["In each hole the field is E plus whatever the charge on its walls adds.", "The slot along the field has charge only on its tiny, distant ends, so it adds nothing.", "The slit across the field has two wide walls close together, like a capacitor, and adds the full P/ε₀.", "The round hole is in between and adds a third of P/ε₀. So the slit has the strongest field."],
      sense: "All three have at least the field E. A hole like this never makes it weaker.",
    },
    // For argon gas κ − 1 is 0.000555. Liquid argon is 782 times as dense, so N α is 0.434.
    ftaj29: {
      idea: "neighbors-help", level: 2,
      typed: [
        { value: 1.434, why: "That's the rule for a gas. In the liquid the atoms touch, and the polarized neighbors help.", mistake: "neighbors-forgotten", work: ["1 + 0.434 = 1.434"] },
        { value: 0.507, why: "That's κ − 1. The 1 of empty space is missing.", mistake: "forgot-the-one", work: ["0.434 / 0.855 = 0.507"] },
        { value: 0.855, why: "That's the bottom of the fraction. Divide 0.434 by it, and then add 1.", mistake: "stopped-early", work: ["1 − 0.434 / 3 = 0.855"] },
        { value: 1.767, why: "You left out the 3. In a round hole, the neighbors add a third of P/ε₀, not all of it.", mistake: "wrong-hole", work: ["1 − 0.434 = 0.566", "1 + 0.434 / 0.566 = 1.767"] },
      ],
      solution: ["Start with the bottom of the fraction: 1 − 0.434 / 3 = 1 − 0.145 = 0.855.", "That gives κ − 1 = 0.434 / 0.855 = 0.507.", "Add 1, and κ = 1.507, or about 1.51."],
      sense: "Measurements on the liquid give 1.50 to 1.51. So a thin gas can tell you about the liquid.",
    },
    // A gas lighter clicks and makes a spark without any battery. How?
    gq8to9: {
      idea: "crystals-with-charge", level: 1, options: [{ mistake: "familiar-cause" }, { mistake: "familiar-cause" }, null],
      solution: ["The click is a small spring hammer hitting a crystal.", "That squeezes the crystal for a moment. Its pattern has no center of symmetry, so plus and minus shift by different amounts.", "So charge shows up on its faces, and with it a voltage of thousands of volts.", "That's enough to jump across a small gap of air, and the spark lights the gas."],
      sense: "It works every time, for years, because the energy comes from your thumb.",
    },
    // At 10 degrees above its critical temperature κ is 15,000. What is κ at 30 degrees above it?
    j118j9: {
      idea: "order-by-itself", level: 1,
      typed: [
        { value: 45000, why: "Farther above the critical temperature the echoes fade sooner, so κ gets smaller. Heat doesn't help here.", mistake: "heat-loosens", work: ["15,000 × 3 = 45,000"] },
        { value: 15000, why: "The crystal is the same, but this close to the critical temperature a few degrees change its κ a lot.", mistake: "steady-part", work: ["Still 15,000"] },
        { value: 1667, why: "The number of degrees counts only once. It isn't squared.", mistake: "grows-evenly", work: ["15,000 / 3² = 1,667"] },
      ],
      solution: ["Above the critical temperature, N α = 3 − β t, where t is the number of degrees above it.", "That gives κ − 1 = 9 / (β t), so κ goes as one over t.", "From 10 to 30 degrees, t gets 3 times as large, so κ is 15,000 / 3 = 5,000."],
      sense: "15,000 × 10 and 5,000 × 30 are both 150,000. That product always stays the same.",
    },
    // Just above its critical temperature barium titanate answers a tiny field with a huge polarization. Why?
    zuw1gc: {
      idea: "order-by-itself", level: 2, options: [null, { mistake: "heat-loosens" }, { mistake: "familiar-cause" }],
      solution: ["When one atom is polarized, its field polarizes the neighbors, and their field works back on it. Each echo is N α / 3 as strong as the one before.", "In barium titanate N α is just below 3, so almost all of it comes back, again and again.", "The echoes add up to 1 / (1 − N α / 3), and that's huge when N α / 3 is nearly 1.", "Cool it slightly more and N α reaches 3. Then the order keeps itself going without any field."],
      sense: "If heat were the reason, κ would keep growing as you warm the crystal. Instead it drops.",
    },
    // Suppose each atom feels only its own row, and there is no outside field. Then P = N α × 0.38 P.
    "1w9hdk3": {
      idea: "order-by-itself", level: 1,
      typed: [
        { value: 3, why: "3 belongs to the round hole, where a third comes back. A row gives back more, 0.38.", mistake: "wrong-hole", work: ["1 / (1/3) = 3"] },
        { value: 0.38, why: "That's the share that comes back. N α has to make up for it.", mistake: "upside-down", work: ["N α = 0.38"] },
        { value: 1.14, why: "You multiplied by 3. But the 3 was one over a third, and here you need one over 0.38.", mistake: "upside-down", work: ["3 × 0.38 = 1.14"] },
      ],
      solution: ["The order keeps itself going if the polarization that comes back is as large as the one that was there.", "P = N α × 0.38 P. Divide both sides by P: 1 = 0.38 N α.", "N α = 1 / 0.38 = 2.63."],
      sense: "In a row the neighbors help more than in the round hole, so N α doesn't even have to reach 3.",
    },
  },
};
