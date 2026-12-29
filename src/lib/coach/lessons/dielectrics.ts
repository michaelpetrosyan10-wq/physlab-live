import type { Random } from "../random";
import { area, type Case, fromCases, slope, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { an, BOLTZMANN, capital, CHARGE, G_EARTH as g, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "nothing-happens", habit: "everyday", name: "Neutral, so nothing happens",
    thinking: "It's neutral, and no charge gets through it. Electricians even wrap wires in stuff like that so nothing will happen. So it seems like it can't make a difference here, or at least none you'd ever notice.",
    why: [
      "Run a plastic comb through dry hair and hold it over crumbs of paper. They jump, even though paper is a neutral insulator. So something in the paper does respond to the comb.",
      "One cubic centimeter of plastic holds about 50,000 coulombs of plus and just as much minus. They can't leave their atoms, but they can shift a little. With that much charge, even a tiny shift leaves a layer on the faces that you can measure, and that layer makes a field of its own.",
    ],
    fix: "When you read \"insulator\", think \"the charges can't travel\", not \"the charges don't react\". Then ask which way they shift.",
    always: "Neutral means plus and minus balance, not that they can't shift.",
  },
  {
    id: "polarized-is-charged", habit: "change", name: "Thought polarized means charged",
    thinking: "Polarized sounds a lot like charged. The field does pull on every atom, and P is an arrow with a plus end. So it seems like there must be charge wherever there's a P, and plus wherever the arrow points.",
    why: [
      "Print a page full of plus signs, and a page of minus signs on clear film. Lay the film on the paper and shift it by a millimeter. In the middle, every plus still has a minus right next to it, and only along two edges does anything stick out.",
      "So P by itself doesn't leave any charge behind. What does is a change in P, either at a face, where it ends, or inside, where it grows or fades from place to place.",
    ],
    fix: "Don't ask how large P is at a place. Ask if as much charge goes out on one side as comes in on the other.",
    always: "Net charge shows up only where P ends or changes.",
  },
  {
    id: "wrong-thing-fixed", habit: "limits", name: "Kept the wrong thing fixed",
    thinking: "You knew that κ was the number to use, and a rule for it came to mind right away. But there are two rules, one for when the charge is fixed and one for when the voltage is, and the two cases can look almost the same in a question.",
    why: [
      "Imagine a tub that suddenly gets three times as wide. If no water can come in, the level drops to a third. But if a tap keeps the level where it was, water runs in until there's three times as much. It's the same tub with two different endings.",
      "A battery is like that tap. It holds the voltage and sends as much charge as that takes. Once you disconnect it, the charge has nowhere to go, so it's the voltage that has to change.",
    ],
    fix: "First say what can't change. With a battery connected it's the voltage, and with the plates disconnected it's the charge. Parts side by side share one voltage, and layers stacked between the plates share one charge.",
    always: "First question: is the battery still connected?",
  },
  {
    id: "upside-down", habit: "sums", name: "Got it the wrong way around",
    thinking: "You had the right pieces, but they went together the wrong way. Maybe you multiplied where the physics divides, added where it multiplies, or switched plus and minus. That happens easily with a rule you remember but can't picture.",
    why: [
      "Try an extreme case, a filling with κ = 1,000. It covers up nearly all the charge on the plates, so the field, the voltage and the force should almost vanish. If your way makes them a thousand times larger, it's upside down.",
      "At the other end is empty space, with κ = 1, where none of the rules should change anything. And for directions, ask what a plus charge would do. It moves along the field, so plus shows up where the field comes out.",
    ],
    fix: "Before you calculate, say in words which one should come out larger. A filling weakens the field and raises the capacitance.",
    always: "Try κ = 1,000 in your head and see if the answer moves the right way.",
  },
  {
    id: "part-left-out", habit: "part", name: "Counted only one part",
    thinking: "One part of the setup stands out, and you worked with that one. The rest is easy to miss because the question mentions it only in passing, like the air next to the slab, the second layer, or a number that has to be multiplied in.",
    why: [
      "Say you climb a staircase where some steps are high and some are low. To know how high you are, you have to count every step, even the low ones. The voltage across a gap works the same way, because every millimeter adds its bit, whatever it's filled with.",
      "Here's a test. Imagine that the part you counted gets very thin or very small, so it can't matter much anymore. If your way still gives the same answer, something is missing.",
    ],
    fix: "Go from one plate to the other and name everything along the way. Then count each piece once.",
    always: "Walk from plate to plate and name every layer.",
  },
  {
    id: "glass-like-metal", habit: "limits", name: "Treated the insulator like metal",
    thinking: "In a metal, charges move until there's no field left inside, or until they've spread out. An insulator in a field gets charged faces too, so it's tempting to think that all the rest happens there as well.",
    why: [
      "In a metal nothing holds the charges back, so they keep going until the field is gone. In glass, every electron is on a spring. If the last bit of field disappeared, the springs would pull everything back, and then the layers that canceled the field would be gone too.",
      "Measurements agree. A gap filled with window glass still has a seventh of its voltage, and if there were no field in the glass, there'd be no voltage at all.",
    ],
    fix: "For an insulator, divide the field by κ. It never gets to zero, because the charges only shift and stay with their atoms.",
    always: "Once its charges settle, a metal has no field inside. An insulator always has some left.",
  },
  {
    id: "chi-for-kappa", habit: "names", name: "Mixed up κ and κ − 1",
    thinking: "There are two numbers for the same material, and they differ only by 1. χ compares the covered charge with what's left over, and κ compares the whole charge with what's left over. It's easy to grab the wrong one.",
    why: [
      "Try it with nothing at all. Empty space has no layers, so its χ is 0. But empty plates still hold charge, so its κ is 1. That 1 belongs to space itself, and it's there with or without the glass.",
      "For air, κ is 1.0006 and χ is 0.0006. If you mix those up, you're off by more than a factor of a thousand.",
    ],
    fix: "Use κ for everything together, and κ − 1 for what the material adds.",
    always: "The whole effect goes with κ, and the material's share goes with κ − 1.",
  },
  {
    id: "whole-field-shrinks", habit: "direction", name: "Weakened the wrong part of the field",
    thinking: "\"In glass the field is κ times weaker.\" That was true for the slab between the plates, so you divided the whole field by κ, or the part along the surface.",
    why: [
      "Between the plates, the field went straight through the faces of the slab, where a layer of charge covers up part of it. A field that runs along a face doesn't meet a layer like that, because nothing sticks out there.",
      "Suppose the field did get weaker along the face. Then you could carry a charge along the surface in the air, where the field helps you more, and back inside the glass, where it holds you back less. Every trip would give you energy for free.",
    ],
    fix: "Split the field into two arrows, one straight through the surface and one along it. Only the first gets divided by κ.",
    always: "Straight through the face, divide by κ. Along the face, leave it alone.",
  },
  {
    id: "bends-like-light", habit: "names", name: "Bent it like a light ray",
    thinking: "When light goes from air into glass, it bends closer to going straight through. A field line is also a slanted line that enters glass, so it seems like it should do the same thing.",
    why: [
      "A ray is the path of a wave, and it bends because the wave is slower in glass. A field at rest isn't going anywhere. Its lines are just a drawing of which way a charge would get pushed.",
      "Follow one line with numbers. In window glass, 700 straight through and 100 along the surface become 100 and 100. In the air it leaned by 8 degrees, and in the glass it leans by 45, so it leaned over more instead of straightening up.",
    ],
    fix: "Keep the rule for light rays with light. Here, work out the two parts of the field and put them back together.",
    always: "In glass, field lines lean over and light rays straighten up.",
  },
  {
    id: "two-cloaks", habit: "viewpoint", name: "Counted κ twice",
    thinking: "There are two charges, and each one has a cloak of polarized liquid around it. So it seems only fair that each one brings its own factor of κ.",
    why: [
      "Ask what one of them feels. Ball B sits in the field of ball A, and that field has been weakened once, by A's cloak. B's own cloak sits evenly around it and pulls equally in every direction, so it adds nothing.",
      "The energy says the same thing. The work to bring B closer is its charge times the voltage that A made there. There's one κ in that voltage, and the force is just how fast this work changes from step to step.",
    ],
    fix: "Let one charge make the field and the other one feel it. Then divide that field by κ, once.",
    always: "One field, one force, one κ.",
  },
  {
    id: "powers-of-ten", habit: "units", name: "Lost a power of ten",
    thinking: "Your physics was right. But the numbers come in centimeters and millimeters, in micro, nano and pico, and somewhere one of them went into the formula as it was, or a power of ten got miscounted.",
    why: [
      "Areas are the worst trap. Tiles of 1 cm by 1 cm fit 100 times along each side of a square meter, so it takes 10,000 of them to cover it, not 100.",
      "Or say a capacitance grows by 10 pF for every centimeter. For every meter that's 100 times as much, so if you leave the centimeter in, the force comes out a hundred times too small.",
    ],
    fix: "Turn everything into meters, square meters, volts and coulombs first. Then add up the powers of ten separately.",
    always: "Meters, square meters and coulombs first, then the formula.",
  },
  {
    id: "sign-decides", habit: "direction", name: "Thought the sign decides the pull",
    thinking: "Between two charges the sign does decide, because like charges repel and unlike charges attract. So with something neutral it's natural to expect a push sometimes too, or to think that everything reverses, or stops, when the sign changes.",
    why: [
      "The paper starts out with no sign of its own. It gets its two ends from whatever comes near. If that's minus, the paper's plus shifts closer, and if it's plus, the minus does. So the near side is always the opposite kind, and it feels a stronger force than the far side.",
      "You can try it. A plastic comb that went through your hair is minus, and a glass rod rubbed with silk is plus. Both pick up the same crumbs of paper.",
    ],
    fix: "When the charge changes sign, the shift in the neutral thing reverses too. The two changes cancel, so a pull stays a pull.",
    always: "The near side is always the opposite kind, whatever the sign.",
  },
  {
    id: "strong-is-enough", habit: "cause", name: "Thought a strong field is enough",
    thinking: "A strong field pulls hard. That's right for a single charge, even if the field is the same everywhere. So it seems like something neutral, with its two ends, should also get pulled hard wherever the field is strong.",
    why: [
      "Put a speck of dust between two wide plates with a thousand volts across them. Its plus end gets pulled one way and its minus end just as hard the other way. It's like a tug of war between equal teams, where the rope is tight and nobody moves.",
      "You get a leftover pull only if the field is stronger at one end than at the other. That's why crumbs jump to the edges and teeth of a comb, where the field changes quickly.",
    ],
    fix: "Ask two things: how strong is the field, and how much does it change from one end of the thing to the other? If it doesn't change, there's no pull.",
    always: "Don't just ask how strong the field is. Ask how uneven it is.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Assumed it changes evenly",
    thinking: "Twice as much of one thing gives twice as much of the other. Charge and voltage do work that way, so it's natural to keep going like that. But the rule here isn't that simple.",
    why: [
      "Take the pull on a slab. Twice the voltage puts twice the charge on the plates, and it also shifts twice as much charge in the slab. So twice the charge pulls on twice the charge, and the force is four times as large.",
      "It's similar with distance. Twice as far from a small charge, its field is spread over a sphere with four times the area, so it's four times weaker.",
    ],
    fix: "Before you scale anything, look for a square, a root or a tangent in the rule.",
    always: "Ask how many times the thing you changed counts, and multiply that many times.",
  },
  {
    id: "half-forgotten", habit: "part", name: "Forgot the half",
    thinking: "Each coulomb costs V joules, so it looks like the energy is charge times voltage, and like all of it goes to one place. For the battery that's even right, because it does pay the full price.",
    why: [
      "The first bit of charge on empty plates costs nothing, because there's no voltage to work against yet. Only the last bit costs the full V, so on average it's half. It's like stacking bricks into a tower, where the average brick gets lifted only half the height.",
      "It's similar with a slab. While it goes in, half of what the battery pays gets stored in the capacitor and the other half does the pulling. If the slab got all of it, there'd be nothing left to charge the plates.",
    ],
    fix: "Write down who pays, what gets stored and what does work. It all has to balance.",
    always: "The battery pays Q V, and only half of that gets stored.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Gave a number from the middle",
    thinking: "What you worked out is true. You need it along the way, or it belongs right next to the thing the question wants. After the work it took to get there, it feels like the answer.",
    why: [
      "Say the plates hold 10 units and κ = 5. You divide and get 2, and that's correct: 2 is what's left over to make the field. But if the question is how much the glass covers up, the answer is the other 8.",
      "It helps to use names. The charge left over, the charge covered up, the charge the battery added and the total are four different charges, but they're all in coulombs, so the unit won't warn you.",
    ],
    fix: "Before you answer, say in a full sentence what your number is. Then compare that with the last sentence of the question.",
    always: "Say what your number is, then read the question once more.",
  },
];

/** Solids and liquids with κ as it is measured in slow fields at room temperature. */
const STUFF = [["Teflon", 2.1], ["polyethylene", 2.3], ["polystyrene", 2.6], ["hard rubber", 3], ["nylon", 3.5], ["quartz glass", 3.8], ["mica", 6], ["window glass", 7], ["alumina ceramic", 9.5]] as const;
const LIQUIDS = [["silicone oil", 2.7], ["olive oil", 3], ["castor oil", 4.5], ["acetone", 21], ["alcohol", 25], ["glycerin", 42], ["pure water", 80]] as const;
/** Unknown stuff to be tested, with the smallest and the largest κ that such stuff can really have. */
const SAMPLES = [["a new plastic", "plastic", 2, 8], ["an unknown oil", "oil", 2, 4], ["a piece of old glass", "glass", 3.8, 10], ["a sample of ceramic", "ceramic", 5, 10], ["a clear resin", "resin", 2.5, 6]] as const;
/** As they are written in the texts, so that every written sum comes out right. */
const EPSILON = 8.85e-12, COULOMB = 8.99e9;
/** A small length without powers of ten, for use below a line: 0.0002. */
const plain = (x: number) => String(round(x, 3));

/** What weighs so many millinewtons, in words. */
const weight = (mN: number) => (mN / g < 1 ? `${num((mN / g) * 1000, 2)} milligrams` : `${num(mN / g, 2)} g`);

/** The charge that shows on the face, found from the two facts P = χ ε₀ E and ε₀ E = σ − P by trying, and not from a finished formula. */
const layer = (sigma: number, k: number) => solve((p) => p - (k - 1) * (sigma - p), 0, sigma);
/** The share of the field that is left inside. */
const left = (k: number) => 1 - layer(1, k);

/** A number below a line: with brackets if it has a power of ten. */
const br = (x: number, digits = 3): string => { const text = num(x, digits); return /[×⁻]/.test(text) ? `(${text})` : text; };

interface Sum {
  q: string; unit: string; v: number; why: string; hint: string; sol: string[]; sense: string; proof: () => number;
  /** Value, mistake, what was done, and the wrong work. */
  miss: [value: number, mistake: string, why: string, ...work: string[]][];
}
/** A problem with a number for an answer: mostly typed, now and then with choices. */
const sum = (r: Random, s: Sum): Made => {
  const text = (v: number) => (s.unit === "°" ? `${num(v)}°` : s.unit === "times" && v === 1 ? "It doesn't change" : `${num(v).replace(/^10⁻/, "1 × 10⁻")} ${s.unit}`.trim());
  const typed = r.chance(0.65), miss = s.miss.filter(([v]) => Number.isFinite(v));
  return {
    question: s.q, solution: s.sol, sense: s.sense, proof: s.proof, right: { text: text(s.v), value: s.v, why: s.why },
    // Only three wrong choices are shown, so mix them. Otherwise the right one would mostly stand at the same place.
    wrong: (typed ? miss : r.shuffle(miss)).map(([value, mistake, why, ...work]) => ({ text: text(value), value, why, mistake, ...(work.length && { work }) })),
    ...(typed && { typed: { unit: s.unit, hint: s.hint } }),
  };
};
/** A concept idea in which some problems have numbers. */
const mixed = (cases: Record<Level, (Case | ((r: Random) => Case))[]>, sums: Partial<Record<Level, ((r: Random) => Made | null)[]>>, share: number) => {
  const words = fromCases(cases);
  return (r: Random, level: Level) => { const list = sums[level]; return list && r.chance(share) ? r.pick(list)(r) : words(r, level); };
};

const ideas: Idea[] = [
  {
    id: "filled-gap", name: "What a filling does to a capacitor",
    spot: "The gap between two plates is filled, completely or partly, with plastic, glass or metal, and you want the charge, the voltage or the capacitance.",
    teach: [
      "Think of the voltage as the height of a staircase that goes from one plate to the other. In an empty gap, every millimeter is a step of the same height. In metal there are no steps at all, just a flat landing. In glass there are steps again, but each one is κ times lower.",
      "Take a gap of 10 mm with 10 volts for every millimeter. Empty, that's 100 V. With 4 mm of metal in it, 6 mm of steps are left, which is 60 V. With 4 mm of plastic that has a κ of 4, you climb 6 × 10 and then 4 × 2.5, so 70 V. And with plastic all the way across, it's 25 V.",
      "In all of these the plates kept their charge, because they weren't connected to anything. With a battery it goes the other way around. The battery insists on its 100 volts, so when the steps get lower, it sends more charge until the staircase is as high as before. If the gap is completely filled, that takes κ times the charge.",
      "Either way you end up with more charge for each volt, and that's what a larger capacitance means.",
    ],
    see: {
      demo: { plot: "slabvoltage" },
      guess: "The slab is 6 mm thick with κ = 4, and there are 55 volts between the plates. If you double κ to 8, will the voltage drop to half? Make a guess, then move the slider.",
      saw: "It only drops to 47.5 volts. The 4 mm of air keep their 40 volts no matter what the slab is made of, and only the part inside the slab was cut in half, from 15 to 7.5. Now make the slab 10 mm thick. This time, going from κ = 4 to κ = 8 does cut the voltage in half.",
    },
    plan: [
      "Ask what can't change. With a battery connected it's the voltage, and without one it's the charge.",
      "Go from plate to plate and name the layers: air, slab, metal.",
      "In air use the old field, in a filling divide it by κ, and in metal use zero.",
      "Multiply field times thickness for each layer, and add them up.",
      "Check that the filling gave you more charge for each volt, never less.",
    ],
    say: {
      ask: "No charge can get through glass. So how can glass help two plates hold more charge?",
      points: ["The field shifts the charges in the glass a little", "Layers of charge show up on its two faces", "They cover up part of the charge on the plates, so the field and the voltage get weaker", "Less voltage for the same charge means there's room for more"],
      model: "The charges in the glass can't leave, but they can shift a little. So next to the plus plate the glass gets a layer of minus, and next to the minus plate a layer of plus. Those layers cover up part of the charge on the plates, which makes the field weaker and the voltage lower, even though the plates still hold the same charge. So a battery can add more until the voltage is back where it was.",
    },
    step: "A number for each material",
    before: { lesson: "dipoles", what: "two plates facing each other, the field between them, and Q = C V" },
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE), [stuff, k] = r.pick(STUFF);
      if (level === 1) {
        const kind = r.int(0, 3), unit = r.pick(["nC", "µC"]), a = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50]), volts = r.pick([6, 9, 12, 24, 48]);
        if (kind === 0) return sum(r, {
          q: `A capacitor is connected to a ${volts} V battery and holds ${a} ${unit}. ${who} fills the whole gap with ${stuff}, for which κ is ${k}, and leaves the battery connected. How much charge does it hold now?`,
          unit, v: k * a, why: `The battery holds the voltage at ${volts} V, and the filled plates hold ${k} times as much charge for each volt: ${k} × ${a} = ${num(k * a)} ${unit}.`,
          miss: [
            [a / k, "wrong-thing-fixed", "You divided by κ. That's what happens to the voltage when there's no battery. Here the battery holds the voltage, and more charge flows in.", `${a} / ${k} = ${num(a / k)} ${unit}`],
            [a, "nothing-happens", `It's true that the ${stuff} brings no charge. But the layers on its faces weaken the field, and the battery makes up for that by sending more.`, `Still ${a} ${unit}`],
            [(k - 1) * a, "stopped-early", `That's what flows in through the wires. The ${a} ${unit} from before are still there.`, `(${k} − 1) × ${a} = ${num((k - 1) * a)} ${unit}`],
            [(k + 1) * a, "chi-for-kappa", "κ already counts everything, including the empty space, so there's nothing to add to it.", `(${k} + 1) × ${a} = ${num((k + 1) * a)} ${unit}`],
          ],
          hint: "The battery stays connected, so the voltage stays the same. κ tells you how many times as much charge there is for each volt.",
          sol: [`The battery is still connected, so the voltage stays at ${volts} V.`, `Filled with ${stuff}, the plates hold ${k} times as much charge for each volt.`, `So the charge is ${k} × ${a} = ${num(k * a)} ${unit}.`],
          sense: `The extra ${num((k - 1) * a)} ${unit} came from the battery, and none of it came from the ${stuff}.`,
          // The filling covers up a part of whatever is on the plates. What is left uncovered must be as much as before.
          proof: () => solve((q) => q - layer(q, k) - a, a, 20 * a),
        });
        if (kind === 1) {
          const V = k * a;
          return sum(r, {
            q: `Two plates are charged to ${num(V)} V and then disconnected from the battery. ${who} fills the whole gap with ${stuff}, for which κ is ${k}. What is the voltage now?`,
            unit: "V", v: a, why: `The charge can't leave, and the field between the plates is ${k} times weaker. So the voltage is ${num(V)} / ${k} = ${a} V.`,
            miss: [
              [k * V, "wrong-thing-fixed", "Something does get κ times larger when a battery holds the voltage, but that's the charge. Here the charge is stuck, so the voltage drops.", `${k} × ${num(V)} = ${num(k * V)} V`],
              [V, "nothing-happens", `You're right that the charge on the plates hasn't changed. But the layers on the ${stuff} cover up part of it, so the field is weaker.`, `Still ${num(V)} V`],
              [V / (k - 1), "chi-for-kappa", "You divided by κ − 1, which is about the material alone. The field drops by the full factor κ.", `${num(V)} / (${k} − 1) = ${num(V / (k - 1))} V`],
              [V - a, "stopped-early", "That's how much the voltage dropped. The question is how much is left.", `${num(V)} − ${a} = ${num(V - a)} V`],
            ],
            hint: "There's no battery, so the charge on the plates can't change. What happens to the field between them?",
            sol: ["The plates are disconnected, so their charge stays the same.", `The filling makes the field ${k} times weaker everywhere in the gap.`, `The voltage is field times gap, so it's ${k} times lower: ${num(V)} / ${k} = ${a} V.`],
            sense: "If you pull the filling out again, the old voltage comes back, because no charge was lost.",
            proof: () => area(() => (V / 5) * left(k), 0, 5),
          });
        }
        const cut = kind === 2, low = a, high = k * low, [thing, start, end] = cut ? ["plates that are charged and disconnected", `the voltage drops from ${num(high)} V to ${low} V`, "V"] : ["plates that stay connected to a battery", `the charge on them grows from ${low} ${unit} to ${num(high)} ${unit}`, unit];
        const [test, sample] = r.pick(SAMPLES.filter(([, , least, most]) => k >= least && k <= most));
        return sum(r, {
          q: `${who} tests ${test}. When it fills the whole gap between two ${thing}, ${start}. What is κ for the ${sample}?`,
          unit: "", v: k, why: `${cut ? "The charge is stuck, so the voltage drops by the factor κ" : "The voltage is fixed, so the charge grows by the factor κ"}: ${num(high)} / ${low} = ${k}.`,
          miss: [
            [low / high, "upside-down", "A filling can't have a κ below 1, because then it would make the field stronger. Flip the fraction.", `${low} / ${br(high)} = ${num(low / high)}`],
            [k - 1, "chi-for-kappa", "That's χ, the part the material adds. κ also counts the empty space, which would be there anyway.", `(${num(high)} − ${low}) / ${low} = ${num(k - 1)}`],
            [k + 1, "chi-for-kappa", "The 1 for the empty space is already in this ratio, so you counted it twice.", `${num(high)} / ${low} + 1 = ${num(k + 1)}`],
            [high - low, "stopped-early", `That's the difference in ${end}. κ tells you how many times as much, not how much more.`, `${num(high)} − ${low} = ${num(high - low)}`],
          ],
          hint: cut ? "The charge is the same before and after. By what factor did the voltage drop?" : "The voltage is the same before and after. By what factor did the charge grow?",
          sol: [cut ? "The plates are disconnected, so the charge stays the same and the voltage drops by the factor κ." : "The battery holds the voltage, so the charge grows by the factor κ.", `κ = ${num(high)} / ${low} = ${k}.`],
          sense: "κ is never below 1 here, because even empty space has κ = 1.",
          proof: () => solve((x) => left(x) - low / high, 1.0001, 50),
        });
      }
      if (level === 2) {
        const kind = r.int(0, 3);
        if (kind === 0) {
          const d = r.pick([4, 5, 6, 8, 10, 12, 20]), b = r.pick([1, 2, 3, 4, 5, 6, 8, 12, 15].filter((x) => x < d)), per = r.pick([5, 10, 15, 20, 25, 50, 100]), V = d * per, now = (d - b) * per, metal = r.pick(["copper", "aluminum", "brass", "steel"]);
          if (r.chance(0.5)) return sum(r, {
            q: `Two plates ${d} mm apart are charged to ${num(V)} V and disconnected. ${who} slides in ${an(metal)} sheet ${b} mm thick that touches neither plate. What is the voltage now?`,
            unit: "V", v: now, why: `There are ${per} volts across each millimeter of air, and ${d - b} mm of air are left: ${d - b} × ${per} = ${num(now)} V.`,
            miss: [
              [b * per, "stopped-early", "That's the voltage across the millimeters where the metal is now, so it's the part that's gone.", `${b} × ${per} = ${num(b * per)} V`],
              [V, "nothing-happens", "The sheet is neutral and touches nothing. But its charges move to its two faces and wipe out the field inside it.", `Still ${num(V)} V`],
              [(V * d) / (d - b), "upside-down", "The voltage can't go up. Part of the gap has lost its field, so there's less to add up.", `${num(V)} × ${d} / ${d - b} = ${num((V * d) / (d - b))} V`],
            ],
            hint: "How many volts were there across each millimeter? And how many millimeters still have a field?",
            sol: [`Without the sheet there are ${num(V)} / ${d} = ${per} volts across each millimeter.`, "No charge can leave the plates, so the field in the air stays the same.", "There's no field inside metal, so that part adds no voltage.", `What's left is ${d} − ${b} = ${d - b} mm of air, and ${d - b} × ${per} = ${num(now)} V.`],
            sense: "It doesn't matter where in the gap the sheet is. All that counts is how much air is left.",
            proof: () => area((x) => (x < b ? 0 : per), 0, d),
          });
          return sum(r, {
            q: `Two plates are ${d} mm apart. ${who} hangs ${an(metal)} sheet ${b} mm thick between them that touches neither one. By what factor does the capacitance grow?`,
            unit: "times", v: d / (d - b), why: `For the same charge, only ${d - b} of the ${d} mm still have a field. So the voltage drops to ${d - b}/${d}, and the capacitance grows by ${d}/${d - b} = ${num(d / (d - b))}.`,
            miss: [
              [(d - b) / d, "upside-down", "That's the factor for the voltage, which drops. Capacitance is charge divided by voltage, so it grows.", `(${d} − ${b}) / ${d} = ${num((d - b) / d)}`],
              [d / b, "part-left-out", `You divided by the thickness of the metal. What counts is the ${d - b} mm of air that are left. Think of a very thin sheet, which should hardly change anything.`, `${d} / ${b} = ${num(d / b)}`],
              [1, "nothing-happens", "It's true that no charge crosses the gap. But there's no field inside the sheet, and that lowers the voltage.", "As much as before"],
            ],
            hint: "Put the same charge on the plates with and without the sheet. How does the voltage change?",
            sol: ["Put some charge on the plates and leave it there. The field in the air is the same with or without the sheet.", `Inside the metal there's no field, so only ${d - b} of the ${d} mm add any voltage.`, `The voltage drops to ${d - b}/${d} of what it was.`, `Capacitance is charge for each volt, so it grows by ${d} / ${d - b} = ${num(d / (d - b))}.`],
            sense: `The plates now act as if they were only ${d - b} mm apart.`,
            proof: () => d / area((x) => (x < b ? 0 : 1), 0, d),
          });
        }
        if (kind === 1) {
          const [w, h] = r.pick([[10, 10], [10, 20], [20, 20], [20, 30], [15, 20], [25, 40], [5, 10]] as const), soft = k <= 3.5, t = r.pick(soft ? [0.05, 0.1, 0.2, 0.5] : [0.2, 0.5, 1, 2]), A = (w * h) / 1e4, C = ((k * EPSILON * A) / (t / 1000)) * 1e9;
          if (C < 0.3 || C > 150) return null;
          return sum(r, {
            q: `${who} presses two metal foils, each ${w} cm by ${h} cm, onto the two sides of a sheet of ${stuff} (κ = ${k}) that's ${t} mm thick. What is the capacitance, in nF (10⁻⁹ farad)?`,
            unit: "nF", v: C, why: `C = κ ε₀ A / d = ${k} × 8.85 × 10⁻¹² × ${num(A)} / ${plain(t / 1000)} = ${num(C)} × 10⁻⁹ F.`,
            miss: [
              [C / k, "nothing-happens", `That's the capacitance without the ${stuff}. Its shifted charges make room for ${k} times as much.`, `8.85 × 10⁻¹² × ${num(A)} / ${plain(t / 1000)} = ${num(C / k)} × 10⁻⁹ F`],
              [(C * (k - 1)) / k, "chi-for-kappa", "You used κ − 1. The empty space holds its share too, and κ counts both.", `(${k} − 1) × ${num(C / k)} = ${num((C * (k - 1)) / k)} nF`],
              [C * 100, "powers-of-ten", `A square meter has 10,000 square centimeters, not 100, so the area is ${num(A)} m².`, `${w} × ${h} = ${w * h} cm², taken for ${num((w * h) / 100)} m²`],
            ],
            hint: "Use C = κ ε₀ A / d, with the area in square meters and the thickness in meters.",
            sol: [`The area is ${num(w / 100)} × ${num(h / 100)} = ${num(A)} m², and the gap is ${plain(t / 1000)} m.`, `Empty plates would have ε₀ A / d = 8.85 × 10⁻¹² × ${num(A)} / ${plain(t / 1000)} = ${num(C / k)} × 10⁻⁹ F, or ${num(C / k)} nF.`, `The ${stuff} makes that ${k} times as large: ${num(C)} nF.`],
            sense: soft ? "Rolled up, foils like these fit into a small tube. That's how many capacitors are made." : `That's ${num((C * 1000) / (w * h))} pF for each square centimeter. Real capacitors use much thinner layers, and many of them.`,
            // Put one coulomb on the plates, find what is left uncovered, and see how many volts that makes.
            proof: () => 1e9 / (((left(k) / A) / EPSILON) * (t / 1000)),
          });
        }
        if (kind === 2) {
          const V = r.pick([10, 12, 20, 24, 30, 40, 50, 60, 80, 100, 150, 200]);
          return sum(r, {
            q: `A capacitor is filled with ${stuff} (κ = ${k}), charged to ${V} V and disconnected from the battery. Now ${who} pulls the filling all the way out. What is the voltage then?`,
            unit: "V", v: k * V, why: `The charge stays, and now nothing covers it up. The field gets ${k} times stronger, so the voltage is ${k} × ${V} = ${num(k * V)} V.`,
            miss: [
              [V / k, "upside-down", "That's what happens when a filling goes in. Here it comes out, so everything goes the other way.", `${V} / ${k} = ${num(V / k)} V`],
              [V, "nothing-happens", `It's true that the charge on the plates stays. But the layers on the ${stuff} were covering up part of it, and now they're gone.`, `Still ${V} V`],
              [(k - 1) * V, "chi-for-kappa", "You used κ − 1. That tells you how much the voltage goes up, not how high it gets.", `(${k} − 1) × ${V} = ${num((k - 1) * V)} V`],
            ],
            hint: "The filling was covering up part of the charge. What happens when the filling is gone but the charge can't leave?",
            sol: ["The plates are disconnected, so their charge can't change.", `With the filling in, the field was ${k} times weaker than this charge would make on its own.`, `Without it the field is ${k} times as strong, and so is the voltage: ${k} × ${V} = ${num(k * V)} V.`],
            sense: `The energy goes up too. ${who} has to do work, because the plates pull on the filling.`,
            proof: () => V / left(k),
          });
        }
        const C = r.pick([0.5, 1, 2, 3, 4, 5, 8, 10]), V = r.pick([6, 9, 12, 20, 24, 50, 100]), v = (k - 1) * C * V;
        return sum(r, {
          q: `An empty capacitor of ${C} nF is connected to a ${V} V battery. ${who} fills the gap with ${stuff} (κ = ${k}) and leaves the battery connected. How much charge flows out of the battery while the filling goes in?`,
          unit: "nC", v, why: `There were ${num(C * V)} nC before, and afterward there are ${k} times as much, ${num(k * C * V)} nC. The difference, ${num(v)} nC, came from the battery.`,
          miss: [
            [k * C * V, "stopped-early", `That's all the charge at the end, but ${num(C * V)} nC of it were already there.`, `${k} × ${num(C * V)} = ${num(k * C * V)} nC`],
            [C * V, "stopped-early", "That's the charge from before the filling went in.", `${C} × ${V} = ${num(C * V)} nC`],
            [(1 - 1 / k) * C * V, "wrong-thing-fixed", `You let the charge drop. But the battery holds the voltage at ${V} V, so the charge grows.`, `${num(C * V)} − ${num(C * V)} / ${k} = ${num((1 - 1 / k) * C * V)} nC`],
          ],
          hint: "How much charge is on the plates before, and how much after? The battery sends the difference.",
          sol: [`Before: Q = C V = ${C} × ${V} = ${num(C * V)} nC.`, `The battery holds ${V} V. With the filling, the plates take ${k} times as much charge: ${k} × ${num(C * V)} = ${num(k * C * V)} nC.`, `The difference had to come through the wires: ${num(k * C * V)} − ${num(C * V)} = ${num(v)} nC.`],
          sense: "The filling doesn't bring any charge itself. It only makes room for more.",
          proof: () => solve((q) => q - layer(q, k) - C * V, C * V, 20 * C * V) - C * V,
        });
      }
      const kind = r.int(0, 3);
      if (kind === 0) {
        const d = r.pick([4, 5, 6, 8, 10, 12]), b = r.pick([1, 2, 3, 4, 5, 6, 8, 9].filter((x) => x < d)), per = r.pick([10, 20, 25, 50, 100]), V = d * per, inside = (b * per) / k, air = (d - b) * per, now = air + inside;
        return sum(r, {
          q: `Two plates ${d} mm apart are charged to ${num(V)} V and disconnected. Then a slab of ${stuff} (κ = ${k}), as wide as the plates but only ${b} mm thick, is put between them. What is the voltage now?`,
          unit: "V", v: now, why: `The air still has ${per} V across each millimeter: ${d - b} × ${per} = ${num(air)} V. In the slab it's ${k} times less: ${b} × ${per} / ${k} = ${num(inside)} V.`,
          miss: [
            [V / k, "part-left-out", `That would be right if the gap were full. Here there are ${d - b} mm of air, and the air keeps its full field.`, `${num(V)} / ${k} = ${num(V / k)} V`],
            [air, "glass-like-metal", `You gave the slab no voltage at all, as if it were metal. In ${stuff} the field is weaker, but it isn't gone.`, `${d - b} × ${per} = ${num(air)} V`],
            [V, "nothing-happens", "The charge on the plates is the same, but the layers on the slab weaken the field inside it.", `Still ${num(V)} V`],
            [air + b * per * k, "upside-down", "The field in the slab is weaker, not stronger, so divide by κ there.", `${num(air)} + ${b} × ${per} × ${k} = ${num(air + b * per * k)} V`],
          ],
          hint: "There are two pieces: the air with the old field, and the slab, where the field is κ times weaker.",
          sol: [`At first there are ${num(V)} / ${d} = ${per} V across each millimeter.`, `The charge on the plates stays, so the field in the air does too. With ${d - b} mm of air, that's ${d - b} × ${per} = ${num(air)} V.`, `In the slab the field is ${k} times weaker: ${per} / ${k} = ${num(per / k)} V for each millimeter. Over ${b} mm, that's ${num(inside)} V.`, `Together that's ${num(air)} + ${num(inside)} = ${num(now)} V.`],
          sense: `It should be between the ${num(air)} V you'd get with a metal sheet and the ${num(V)} V of an empty gap, and it is.`,
          proof: () => area((x) => (x < b ? per * left(k) : per), 0, d),
        });
      }
      if (kind === 1) {
        const [other, k2] = r.pick(STUFF.filter(([n]) => n !== stuff)), b1 = r.pick([1, 2, 3, 4, 5]), b2 = r.pick([1, 2, 3, 4, 5]), all = b1 + b2, v = all / (b1 / k + b2 / k2);
        return sum(r, {
          q: `The gap between two plates is filled with two layers, one on top of the other: ${b1} mm of ${stuff} (κ = ${k}) and ${b2} mm of ${other} (κ = ${k2}). How many times as large is the capacitance as with an empty gap?`,
          unit: "times", v, why: `For the same charge, the voltage drops to (${b1}/${k} + ${b2}/${k2}) / ${all} = ${num(1 / v)} of what it was. So there's room for ${num(v)} times the charge.`,
          miss: [
            [(b1 * k + b2 * k2) / all, "upside-down", "You averaged the two values of κ. But what adds up from plate to plate is the voltage, and there you divide by κ.", `(${b1} × ${k} + ${b2} × ${k2}) / ${all} = ${num((b1 * k + b2 * k2) / all)}`],
            [1 / v, "stopped-early", "That's the factor for the voltage, which drops. The capacitance grows by one over that.", `(${b1}/${k} + ${b2}/${k2}) / ${all} = ${num(1 / v)}`],
            [k + k2, "wrong-thing-fixed", "The charge has to get its field across both layers, one after the other. So it's their voltages that add, not their values of κ.", `${k} + ${k2} = ${num(k + k2)}`],
            [Math.max(k, k2), "part-left-out", "That's only the better of the two materials. The field has to cross the other one as well.", `κ = ${Math.max(k, k2)}`],
          ],
          hint: "Put the same charge on the plates, empty and filled, and add the voltages of the two layers.",
          sol: [`Put a fixed charge on the plates, just enough for 1 volt across each millimeter of empty gap. Empty, that makes ${all} V.`, `In the ${stuff}, each millimeter has only 1/${k} V, so ${b1} mm have ${b1}/${k} = ${num(b1 / k)} V. In the ${other}, ${b2} mm have ${b2}/${k2} = ${num(b2 / k2)} V.`, `Together: ${num(b1 / k + b2 / k2)} V instead of ${all} V.`, `The same charge at ${num(v)} times less voltage means ${num(v)} times the capacitance.`],
          sense: `It has to be between ${Math.min(k, k2)} and ${Math.max(k, k2)}, and it's closer to the smaller one than a plain average would be.`,
          proof: () => all / area((x) => left(x < b1 ? k : k2), 0, all),
        });
      }
      if (kind === 2) {
        const C = r.pick([20, 50, 80, 100, 120, 200, 300]), L = r.pick([10, 12, 20, 30]), x = r.pick([2, 3, 4, 5, 6, 8, 10, 15, 18].filter((q) => q < L)), f = x / L, v = C * (1 + (k - 1) * f);
        return sum(r, {
          q: `Two empty plates, ${L} cm long, have a capacitance of ${C} pF. A slab of ${stuff} (κ = ${k}), as thick as the gap and as wide as the plates, is pushed in from one end until it covers ${x} of the ${L} cm. What is the capacitance now?`,
          unit: "pF", v, why: `The filled part has ${k} × ${num(C * f)} = ${num(k * C * f)} pF and the empty part has ${num(C * (1 - f))} pF. They're side by side, so they add up to ${num(v)} pF.`,
          miss: [
            [k * C, "part-left-out", `That would be right for a full gap, but only ${x} of the ${L} cm are filled.`, `${k} × ${C} = ${num(k * C)} pF`],
            [k * C * f, "part-left-out", `That's only the filled part. The empty ${L - x} cm hold charge too.`, `${k} × ${C} × ${x} / ${L} = ${num(k * C * f)} pF`],
            [C / (1 - f + f / k), "wrong-thing-fixed", "You treated the two parts like layers stacked between the plates, which share the charge. These are side by side, so they share the voltage and their charges add.", `${C} / (${num(1 - f)} + ${num(f)} / ${k}) = ${num(C / (1 - f + f / k))} pF`],
            [C * (1 - f), "glass-like-metal", "You counted only the empty part, but the filled part holds charge too, and even more of it.", `${C} × ${L - x} / ${L} = ${num(C * (1 - f))} pF`],
          ],
          hint: "Think of two capacitors side by side, one filled and one empty. They have the same voltage, so their charges add.",
          sol: [`Imagine cutting the plates into two pairs, side by side. The filled pair is ${x} cm long and the empty pair is ${L - x} cm long.`, `Without the slab, each centimeter has ${C} / ${L} = ${num(C / L)} pF. So the empty pair has ${num(C * (1 - f))} pF.`, `The other pair would have ${num(C * f)} pF if it were empty. Filled, it has ${k} times that, ${num(k * C * f)} pF.`, `Both pairs have the same voltage, so their charges add, and so do the capacitances: ${num(v)} pF.`],
          sense: `It has to be between ${C} pF for empty plates and ${num(k * C)} pF for full ones.`,
          // Charge at one volt, centimeter by centimeter: the covered ones need more to keep up the field.
          proof: () => area((s) => (C / L) * (s < x ? 1 / left(k) : 1), 0, L),
        });
      }
      const V = r.pick([6, 9, 12, 20, 24, 30, 50, 100]), v = k * V;
      return sum(r, {
        q: `An empty capacitor is connected to a ${V} V battery. ${who} fills the gap with ${stuff} (κ = ${k}), then disconnects the battery, and then pulls the filling out again. What is the voltage at the end?`,
        unit: "V", v, why: `With the battery connected, the charge grew to ${k} times as much. Then it was stuck, and without the filling this charge makes ${k} × ${V} = ${num(v)} V.`,
        miss: [
          [V, "nothing-happens", "The filling went in and came out, so it looks like nothing has changed. But while it was in, the battery sent more charge, and that charge is still there.", `In and out again: ${V} V`],
          [V / k, "wrong-thing-fixed", "The voltage would drop if the filling went in after the battery was disconnected. Here it went in while the battery was holding the voltage.", `${V} / ${k} = ${num(V / k)} V`],
          [(k - 1) * V, "chi-for-kappa", "You used κ − 1, which gives you only the added charge. The charge from the beginning is there as well.", `(${k} − 1) × ${V} = ${num((k - 1) * V)} V`],
        ],
        hint: "Follow the charge through the three steps. When can it change, and when can't it?",
        sol: [`First, the battery holds ${V} V while the filling goes in, so the charge grows to ${k} times what it was.`, "Then the battery is disconnected, and from now on the charge can't change.", `Finally the filling comes out. In an empty gap the original charge meant ${V} V, and now there's ${k} times that charge.`, `So the voltage is ${k} × ${V} = ${num(v)} V.`],
        sense: `The energy came from two places, the battery and ${who}, who had to pull the filling out while the plates were pulling it back.`,
        proof: () => { const q = solve((x) => x * left(k) - V, V, 30 * V); return area(() => q / 4, 0, 4); },
      });
    },
  },
  {
    id: "where-charge-shows", name: "Where the charge shows up", concept: true,
    spot: "Something is polarized, and you want to know where there's net charge: on which face, around the middle, or somewhere inside.",
    teach: [
      "Picture a line of people, each holding one bucket of water. On a signal, everyone hands their bucket to the neighbor on the right. In the middle, everyone gives one and gets one, so they still have one bucket each. Only at the ends does anything change: the first person has none, and there's an extra bucket past the last person.",
      "The buckets are the plus charge, and P is how much of it gets handed through each square meter. If P is the same everywhere, nothing changes inside. Plus shows on the face where the arrows of P come out, and minus is left on the face where they go in. Through a side that runs along the arrows, nothing gets handed at all.",
      "Now suppose the people farther to the right hand on two buckets instead of one. Then someone in the middle gets one and gives two, and ends up a bucket short. So charge can be left over inside too, wherever P grows or fades along its own direction.",
      "In numbers, 3 in and 5 out leaves −2. Divide that by the volume and you have the charge in each cubic meter. No charge ever gets made, though. If you add up everything, on the faces and inside, you get zero.",
    ],
    plan: [
      "Draw a few arrows for P. In an even field they all point along the field.",
      "At the faces, it's plus where arrows come out, minus where they go in, and nothing where they run alongside.",
      "Inside, imagine a small box and compare what comes in with what goes out.",
      "For numbers, take in minus out and divide by the volume of the box.",
      "Check that all the charge together adds up to zero.",
    ],
    say: {
      ask: "Every atom in a piece of glass is polarized. Why does charge show up on only two faces?",
      points: ["All the atoms are stretched the same way", "Inside, the plus end of one is right next to the minus end of the next", "So they cancel inside", "At a face there's no next atom, so the last ends are left uncovered"],
      model: "All the atoms are stretched the same way and by the same amount. Inside the glass, the plus end of each atom is right next to the minus end of the next one, so any small region has as much plus as minus. Only at a face is there no next atom. There the last ends are left uncovered, plus on one side and minus on the other.",
    },
    step: "When the shift is uneven",
    before: { lesson: "dipoles", what: "what a dipole is, and how something neutral can have a plus end and a minus end" },
    make: mixed({
      1: [
        (r) => {
          const thing = r.pick(["block of glass", "bar of wax", "cube of plastic", "brick of porcelain"]), [way, plus, minus, sides] = r.pick([["to the right", "right", "left", "top and bottom"], ["to the left", "left", "right", "top and bottom"], ["straight up", "top", "bottom", "left and right sides"], ["straight down", "bottom", "top", "left and right sides"]] as const), ask = r.chance(0.5);
          return {
            question: `A ${thing} is in an even electric field that points ${way}. On which of its faces does ${ask ? "plus" : "minus"} charge show up?`,
            right: [`On the ${ask ? plus : minus} face`, ask ? "The field pulls the plus along with it, so plus sticks out where the field comes out." : "The plus has shifted away from there, along the field, and minus is left uncovered."],
            wrong: [
              [`On the ${ask ? minus : plus} face`, `It's the other way around. Plus moves along the field, so it shows up on the ${plus} face, and minus shows up on the ${minus} one.`, "upside-down"],
              ["On all of them, because every atom is polarized", `Every atom is polarized, but the shift runs alongside the ${sides}, so nothing sticks out there.`, "polarized-is-charged"],
              ["On none, because it's an insulator", "Its charges can't leave their atoms, but they do shift a little, and that shows at a face.", "nothing-happens"],
            ],
            solution: [`The field points ${way}, so in every atom it pulls the plus that way and the minus the other way.`, "Inside, neighbors cancel each other. Only at a face can anything stick out.", `So plus shows up on the ${plus} face and minus on the ${minus} one.`],
            sense: `These charges make a field of their own, from the ${plus} face back to the ${minus} one. It weakens the original field inside, just as it should.`,
            because: `If minus showed up on the ${plus} face, its field would help the original one, and a filling would make a capacitor worse instead of better.`,
          };
        },
        (r) => {
          const thing = r.pick(["a wide glass plate", "a block of plastic", "a slab of mica", "a thick sheet of rubber"]), part = r.pick(["a small cube deep inside", "a thin slice in the middle", "a tiny bit of it far from every face"]);
          return {
            question: `${capital(thing)} is polarized evenly by an even field. Think of ${part}. How much net charge does it have?`,
            right: ["None", "As much plus shifted in on one side as shifted out on the other."],
            wrong: [
              ["As much as one of the outer faces", "At an outer face, nothing replaces what has shifted away. Inside, the next atoms do.", "polarized-is-charged"],
              ["A little plus, because the plus ends point along the field", "The plus ends do point that way. But right next to each plus end is the minus end of the next atom.", "polarized-is-charged"],
            ],
            solution: ["The field shifts the plus a little way along the field, by the same distance everywhere.", "Some plus leaves the little piece on one side, and the same amount comes in on the other side.", "In minus out is zero, so it still has no net charge."],
            sense: "That's why you can describe an evenly polarized insulator by its two faces alone.",
            because: "Slide a page of plus signs over a page of minus signs. Any window you cut in the middle shows as many of one as of the other.",
          };
        },
        (r) => {
          const stuff = r.pick(["glass", "mica", "plastic", "porcelain", "rubber"]), plus = r.chance(0.5), touching = r.chance(0.5);
          return {
            question: `A slab of ${stuff} stands between a plus plate and a minus plate${touching ? " and touches both" : " without touching them"}. What shows up on the face next to the ${plus ? "plus" : "minus"} plate?`,
            right: [`A layer of ${plus ? "minus" : "plus"}`, `In every atom, the plate pulls the opposite kind of charge a little toward itself.`],
            wrong: [
              [`A layer of ${plus ? "plus" : "minus"} that spread over from the plate`, `Charge can spread through metal. But in ${stuff} every charge stays with its atom, and what you see is only the shifted charge.`, "glass-like-metal"],
              ["Nothing, since no charge can move in it", "None of it can travel. But every charge can shift by a tiny distance, and that's enough to make a layer.", "nothing-happens"],
            ],
            solution: [`In every atom, the ${plus ? "plus" : "minus"} plate pulls on the ${plus ? "minus" : "plus"} and pushes the ${plus ? "plus" : "minus"} away.`, "So all the atoms are stretched the same way, and inside the slab their ends cancel.", `At the face next to this plate the ${plus ? "minus" : "plus"} ends come first, and nothing covers them.`],
            sense: "The layer is right next to the plate and covers up part of its charge. That's why a filling weakens the field.",
            because: "The slab gets pulled toward both plates, and that's possible only if each plate has the opposite kind of charge next to it.",
          };
        },
        (r) => {
          const [way, along, through] = r.pick([["from left to right", "the top, the bottom, the front and the back", "the left and the right"], ["from bottom to top", "the left, the right, the front and the back", "the top and the bottom"], ["from front to back", "the left, the right, the top and the bottom", "the front and the back"]] as const), thing = r.pick(["glass cube", "wax block", "plastic brick"]);
          return {
            question: `A field goes straight through a ${thing}, ${way}. Which faces have no charge at all?`,
            right: [capital(along), "They run along the field, so the charges shift alongside them and none stick out."],
            wrong: [
              [capital(through), "Those are the ones that do. The field goes straight through these faces, and so does the shift.", "upside-down"],
              ["None of them, since every face has some", "Charge shows up only where the shift goes out through a face. If it runs along a face, nothing changes there.", "polarized-is-charged"],
            ],
            solution: ["Every atom is stretched along the field, and the field goes straight through two of the faces.", `Those are ${through}. The last ends there have no neighbor to cancel them, so charge shows up.`, "On the four other faces the shift only runs alongside, so nothing sticks out and nothing is uncovered."],
            sense: "The formula P cos θ says the same, because at 90 degrees the cosine is zero.",
            because: "Push the top of a deck of cards straight ahead. It sticks out in front and leaves a gap behind, but along the sides nothing sticks out.",
          };
        },
      ],
      2: [
        (r) => {
          const [ball, one] = r.pick([["A plastic ball", "ball"], ["A glass marble", "marble"], ["A drop of oil", "drop"], ["A grain of sand, nearly round,", "grain"]] as const), [way, front, back] = r.pick([["to the right", "right", "left"], ["upward", "top", "bottom"], ["to the left", "left", "right"]] as const);
          return {
            question: `${ball} is in an even field that points ${way}. How is the charge spread over its surface?`,
            right: [`A cap of plus on the ${front}, a cap of minus on the ${back}, nothing around the middle`, "The shift goes straight out at the two ends and runs along the surface around the middle."],
            wrong: [
              [`Plus evenly over the ${front} half, minus evenly over the ${back} half`, "It isn't even. The more the surface slants, the less sticks out, until around the middle there's nothing at all.", "polarized-is-charged"],
              [`A cap of minus on the ${front}, a cap of plus on the ${back}, nothing around the middle`, "Plus gets pulled along the field, so the plus cap is where the field comes out.", "upside-down"],
              ["Evenly all over, with more plus than minus", `The ${one} is neutral. Nobody gave it any charge, so there has to be as much plus as minus.`, "polarized-is-charged"],
            ],
            solution: ["Think of a plus ball and a minus ball in the same place, and slide the plus one a tiny bit along the field.", `On the ${front}, a thin cap of plus sticks out, thickest at the center of the cap. On the ${back}, a matching cap of minus is uncovered.`, "Around the middle the surface runs along the shift, so nothing sticks out there."],
            sense: "On each square meter the layer is P cos θ. That's all of P at the tip, half of it at 60 degrees, and nothing around the middle.",
            because: "Hold two equal coins on top of each other and shift one. The edge that sticks out is widest in front and behind, and it narrows to nothing at the sides.",
          };
        },
        (r) => {
          const [way, back, head] = r.pick([["to the right", "left", "right"], ["to the left", "right", "left"], ["upward", "bottom", "top"], ["downward", "top", "bottom"]] as const), grows = r.chance(0.5), thing = r.pick(["a plastic block", "a slab of glass", "a piece of wax", "a ceramic plate"]);
          return {
            question: `In ${thing}, P points ${way}. It's ${grows ? "weak" : "strong"} near the ${back} and gets ${grows ? "stronger" : "weaker"} toward the ${head}. What net charge is there inside?`,
            right: [grows ? "Minus" : "Plus", grows ? "In every small piece, more plus goes out ahead than comes in from behind." : "In every small piece, more plus comes in from behind than goes out ahead."],
            wrong: [
              ["None, because every atom is neutral", "Every atom is neutral. But the shift is different from place to place, so more passes through one side of a small box than through the other.", "nothing-happens"],
              grows ? ["Plus, because P points the way plus moves", "Plus does move that way. But where P grows, more of it moves on than comes in behind it.", "polarized-is-charged"] : ["Minus, because P is losing strength there", "If P is weaker ahead, less plus moves on than arrives, so it's plus that piles up.", "upside-down"],
            ],
            solution: [`Draw a small box inside. Plus moves ${way}, in through the ${back} side of the box and out through the ${head} side.`, `P is ${grows ? "larger" : "smaller"} on the ${head} side, so ${grows ? "more goes out than comes in" : "more comes in than goes out"}.`, `The box was neutral. Now ${grows ? "it's missing some plus, so it's minus" : "it has too much plus"}.`],
            sense: "One rule covers both cases: the charge is minus the slope of P along its own direction.",
            because: grows ? "It's like traffic. Where the cars ahead go faster than the ones behind, the road empties out." : "It's like traffic. Where the cars ahead go slower than the ones behind, the road fills up.",
          };
        },
        (r) => {
          const stuff = r.pick(["glass", "plastic", "wax", "porcelain"]), who = r.pick(PEOPLE), right = r.chance(0.5);
          return {
            question: `A block of ${stuff} is in a field that points to the right. Its right face shows plus and its left face shows minus. With the field still on, ${who} saws it through the middle and takes the ${right ? "right" : "left"} half away. What is the net charge of that half?`,
            right: ["None", "Every atom kept its own charges, and the new face shows just as much of the opposite kind."],
            wrong: [
              [right ? "Plus, because it has the plus face" : "Minus, because it has the minus face", `The cut makes a new face, and the opposite kind shows up there. A block of metal really would be charged, but in ${stuff} no charge crosses the middle.`, "glass-like-metal"],
              [right ? "Half of the plus that the block had" : "Half of the minus that the block had", "The face does show charge. But every atom in this half is neutral, so everything together has to add up to zero.", "polarized-is-charged"],
            ],
            solution: [`In ${stuff}, each electron stays with its atom. So every atom is still neutral, just stretched.`, "The half is made of whole atoms, so it's neutral overall.", `Its old face shows ${right ? "plus" : "minus"}, and the new face at the cut shows the same amount of ${right ? "minus" : "plus"}.`],
            sense: "Take it out of the field, and the atoms spring back and both layers disappear.",
            because: "In metal, electrons would have moved from one half to the other, and the cut would have kept them there. Here nothing ever crossed the line of the saw.",
          };
        },
        (r) => {
          const [thing, end] = r.pick([["A rod of frozen wax that stays polarized", "end"], ["A rod of plastic that was polarized while it hardened", "end"], ["A long crystal that's polarized all by itself", "end"]] as const);
          return {
            question: `${thing} shows plus at one ${end} and minus at the other. It breaks in the middle. What do the two pieces show?`,
            right: ["Each piece shows plus at one end and minus at the other", "At the break, the ends of the atoms lose their neighbors, so two new charged faces appear."],
            wrong: [
              ["One piece is plus and the other is minus", "For that, charge would have had to move from one piece to the other. In an insulator, each atom keeps its own.", "glass-like-metal"],
              ["Each piece shows only the one charged end it had before", "Then each piece would have a net charge, even though it's made of neutral atoms.", "polarized-is-charged"],
            ],
            solution: ["Before the break, the plus ends inside were covered by the minus ends of the next atoms.", "The break takes away that cover, which leaves plus on one side of it and minus on the other.", "So each piece has two charged ends and is neutral overall."],
            sense: "A bar magnet does the same thing. If you break it, you have two magnets.",
            because: "Keep breaking it until you're down to single atoms. In the end each piece is one stretched atom, and that has two ends as well.",
          };
        },
      ],
      3: [
        (r) => {
          const outward = r.chance(0.5), thing = r.pick(["plastic", "glass", "wax", "resin"]);
          return {
            question: `In a ball of ${thing}, P points straight ${outward ? "away from" : "toward"} the center everywhere, and it's equally strong at every distance. What net charge is there around the center?`,
            right: [outward ? "Minus" : "Plus", outward ? "Plus gets carried outward on all sides, and nothing brings any back." : "Plus gets carried inward from all sides, and nothing takes it away."],
            wrong: [
              ["None, because P is equally strong everywhere", `Its strength doesn't change, but its direction does. Around the center it points ${outward ? "outward" : "inward"} on every side.`, "part-left-out"],
              [outward ? "Plus" : "Minus", outward ? "Follow the plus. It moves with P, away from the center, so what stays behind is minus." : "Follow the plus. It moves with P, toward the center, and gathers there.", "upside-down"],
              ["None, because the ball is neutral", "The ball as a whole is neutral, but the opposite charge is on its outer surface.", "nothing-happens"],
            ],
            solution: ["Imagine a small ball around the center. P tells you how much plus passes through each square meter of its surface.", outward ? "Plus goes out on every side, and it doesn't come in anywhere." : "Plus comes in on every side, and it doesn't go out anywhere.", `So ${outward ? "minus is left" : "plus gathers"} around the center, and the outer surface shows the same amount of ${outward ? "plus" : "minus"}.`],
            sense: "What counts is the total flow out of a region, not just how strong the arrows are.",
            because: `Put a ${outward ? "plus" : "minus"} charge in the middle of a tank of oil and the arrows of P point this way too. We know what happens there: it wraps itself in a cloak of ${outward ? "minus" : "plus"}.`,
          };
        },
        (r) => {
          const up = r.chance(0.5), stuff = r.pick(["a plastic with glass powder in it that isn't evenly spread", "a glass whose composition changes slowly from side to side", "a resin that's denser on one side"]);
          return {
            question: `The gap between two plates, plus on the left and minus on the right, is full of ${stuff}. Its κ ${up ? "rises" : "falls"} from left to right. Nobody put any charge into it. What net charge appears inside?`,
            right: [up ? "Minus" : "Plus", `The sum ε₀ E + P is the same all the way across. ${up ? "Where κ is larger, more of it is P, so P grows from left to right." : "Where κ is smaller, less of it is P, so P fades from left to right."}`],
            wrong: [
              ["None, because nobody put any charge in", "There's no free charge in it. But an uneven shift leaves behind some of the material's own charge.", "nothing-happens"],
              [up ? "Plus" : "Minus", `P points to the right and ${up ? "grows" : "fades"} along the way. So ${up ? "more plus goes out ahead than comes in" : "more plus comes in than goes out ahead"}.`, "upside-down"],
            ],
            solution: ["D = ε₀ E + P starts only on the plates here, so it's the same everywhere in the gap.", `P makes up the fraction 1 − 1/κ of it, and that fraction ${up ? "grows" : "shrinks"} from left to right.`, `P points to the right, away from the plus plate, and ${up ? "gets stronger" : "gets weaker"} along the way.`, `So ${up ? "minus is left over" : "plus is left over"} inside: ρ_pol = −∇·P.`],
            sense: "If κ were the same everywhere, charge would show up only on the two outer faces.",
            because: up ? "As κ grows, the field has to get weaker from left to right. A field that fades along its own direction ends on minus charge." : "As κ falls, the field has to get stronger from left to right. A field that grows along its own direction starts on plus charge.",
          };
        },
        (r) => {
          const [thing, way, front, back] = r.pick([["A thick plate of plastic", "to the right", "right", "left"], ["A block of wax", "upward", "top", "bottom"], ["A slab of resin", "to the left", "left", "right"]] as const);
          return {
            question: `${thing} stays polarized ${way}. In the middle P is the same everywhere. Toward the ${front} face P slowly fades, and right at the face it reaches zero. Where is the plus charge?`,
            right: [`Spread out before the ${front} face, where P fades`, "All along that stretch, more plus comes in than moves on."],
            wrong: [
              [`On the ${front} face, as always`, "A layer on the face is as large as P right at the face, and P is zero there.", "polarized-is-charged"],
              [`In the middle, where P is strongest`, "P is strong in the middle, but it's even, so as much goes out as comes in.", "polarized-is-charged"],
              ["Nowhere, because P ends at zero", `P had to shrink along the way, and every bit it loses is plus that's left behind.`, "nothing-happens"],
            ],
            solution: ["Charge shows up where P changes, and only there.", `At the ${front} face P is already zero, so there's no layer on it.`, `Before that, P shrinks step by step. In each step more plus comes in than moves on, so the plus is spread through this region.`],
            sense: `Altogether there's as much plus as there would be in a layer on a sharp face, and the minus on the ${back} face balances it.`,
            because: "Cut the fading region into thin slices, each with an even P. At every border, the plus layer of one slice is a bit larger than the minus layer of the next, and the difference stays there.",
          };
        },
      ],
    }, {
      2: [(r) => {
        const L = r.int(1, 9), step = r.not(-6, 6, [0]), R = L + step, w = r.pick([1, 2, 4, 5, 10, 20]), v = (-step / w) * 100;
        if (R < 0) return null;
        return sum(r, {
          q: `Inside a block, P points to the right. At one place it's ${L} µC on each square meter, and ${w} cm farther to the right it's ${num(R)}. How much charge is in each cubic meter between the two, with its sign?`,
          unit: "µC", v, why: `Through each square meter ${L} µC come in and ${num(R)} go out. That leaves ${num(-step)} in ${num(w / 100)} cubic meters, or ${num(v)} for each cubic meter.`,
          miss: [
            [-v, "upside-down", `The size is right. But where P ${step > 0 ? "grows, more plus leaves than arrives, so minus is left" : "fades, more plus arrives than leaves, so plus is left"}.`, `(${num(R)} − ${L}) / ${br(w / 100)} = ${num(-v)} µC`],
            [-step, "stopped-early", `That's the charge in a box with sides of 1 square meter that's only ${w} cm wide. A cubic meter holds more.`, `${L} − ${num(R)} = ${num(-step)} µC`],
            [-step / w, "powers-of-ten", `You divided by ${w} as if that were meters, but ${w} cm is ${num(w / 100)} m.`, `(${L} − ${num(R)}) / ${w} = ${num(-step / w)} µC`],
          ],
          hint: "Draw a box whose left and right sides are one square meter each. What comes in, what goes out, and how many cubic meters are in the box?",
          sol: [`Take a box whose left and right sides are 1 square meter each. It's ${num(w / 100)} m wide, so its volume is ${num(w / 100)} cubic meters.`, `P tells you how much plus passes through: ${L} µC come in on the left, and ${num(R)} µC go out on the right.`, `That leaves ${L} − ${num(R)} = ${num(-step)} µC in the box.`, `For each cubic meter, that's ${num(-step)} / ${br(w / 100)} = ${num(v)} µC.`],
          sense: `P ${step > 0 ? "grows along its own direction, so the charge has to be minus" : "fades along its own direction, so the charge has to be plus"}.`,
          // Follow the shifts of a hundred thin slices, each neutral before, and count what is left in all.
          proof: () => { let stay = 0; for (let i = 0; i < 100; i++) stay += L + (step * i) / 100 - (L + (step * (i + 1)) / 100); return stay / (w / 100); },
        });
      }],
      3: [(r) => {
        const R = r.pick([1, 2, 3, 4, 5, 6, 10]), P = r.int(1, 12), v = (-3 * P) / (R / 100), thing = r.pick(["plastic", "wax", "resin"]);
        return sum(r, {
          q: `In a ball of ${thing} with a radius of ${R} cm, P points straight out from the center. It grows evenly from zero at the center to ${P} µC on each square meter at the surface. How much charge is in each cubic meter inside?`,
          unit: "µC", v, why: `P grows by ${P} / ${br(R / 100)} = ${num(P / (R / 100))} for each meter along x, and by just as much along y and along z. So −∇·P = −3 × ${num(P / (R / 100))} = ${num(v)} µC.`,
          miss: [
            [v / 3, "part-left-out", "You used the growth along one direction. P spreads out along the two other directions as well.", `−${P} / ${br(R / 100)} = ${num(v / 3)} µC`],
            [-v, "upside-down", "The plus moves outward on all sides, so minus is left inside, and the plus shows up on the surface.", `3 × ${P} / ${br(R / 100)} = ${num(-v)} µC`],
            [-P, "stopped-early", "That's the size of the layer on each square meter of the surface, not the charge inside.", `−${P} µC`],
          ],
          hint: "All the plus that went out through the surface is missing inside. How large is the surface, and how large is the volume?",
          sol: [`${P} µC of plus went out through each square meter of the surface, which has an area of 4 π R².`, "What went out is missing inside, so the charge in the ball is −P × 4 π R².", "The volume is 4/3 π R³. If you divide by that, you're left with −3 P / R.", `−3 × ${P} / ${br(R / 100)} = ${num(v)} µC in each cubic meter.`, "It's the same everywhere inside, because in P = c × (x, y, z) each of the three parts grows at the same steady rate."],
          sense: "Together with the plus on the surface, the whole ball is neutral, as it has to be.",
          // Another way: a small box somewhere off the center, six sides, with P = c (x, y, z).
          proof: () => { const c = P / (R / 100), [x, y, z, s] = [0.002, 0.003, 0.001, 0.0005], out = (c * (x + s) - c * x + c * (y + s) - c * y + c * (z + s) - c * z) * s * s; return -out / s ** 3; },
        });
      }, (r) => {
        const [a, b, c] = [r.not(-8, 8, [0]), r.not(-8, 8, [0]), r.not(-8, 8, [0])], v = -(a + b + c), tell = (n: number, name: string) => `its ${name} part ${n > 0 ? "grows" : "falls"} by ${Math.abs(n)}`;
        if (v === 0) return null;
        return sum(r, {
          q: `Inside a block, P changes from place to place. We measure it in µC on each square meter. For every meter you go along x, ${tell(a, "x")}. For every meter along y, ${tell(b, "y")}. For every meter along z, ${tell(c, "z")}. How many µC of charge are in each cubic meter there?`,
          unit: "µC", v, why: `∇·P is ${num(a)} ${b < 0 ? "−" : "+"} ${Math.abs(b)} ${c < 0 ? "−" : "+"} ${Math.abs(c)} = ${num(-v)}. That's how much flows out, so ${num(v)} is left.`,
          miss: [
            [-v, "upside-down", "That's how much plus flows out of each cubic meter. What's left inside is the opposite.", `∇·P = ${num(-v)} µC`],
            [-(Math.abs(a) + Math.abs(b) + Math.abs(c)), "upside-down", "You counted all three as growing. Where a part falls along its own direction, plus is left behind, so it counts with the other sign.", `−(${Math.abs(a)} + ${Math.abs(b)} + ${Math.abs(c)}) = ${num(-(Math.abs(a) + Math.abs(b) + Math.abs(c)))} µC`],
            [-a, "part-left-out", "That's the box with only its two sides along x, but it has four more.", `Along x alone: ${num(-a)} µC`],
          ],
          hint: "Take a box with six sides. For each pair of opposite sides, how much more goes out than comes in?",
          sol: ["The x part of P goes through the two sides that face along x, and it's the same for y and z.", `More out than in: along x it's ${num(a)}, along y ${num(b)}, along z ${num(c)}.`, `In total, ${num(a)} ${b < 0 ? "−" : "+"} ${Math.abs(b)} ${c < 0 ? "−" : "+"} ${Math.abs(c)} = ${num(-v)} µC flows out of each cubic meter. That's ∇·P.`, `What's left has the opposite sign: ${num(v)} µC.`],
          sense: `Overall ${-v > 0 ? "more flows out than in, so minus is left" : "more flows in than out, so plus is left"}.`,
          proof: () => { const box = (s: number) => [a, b, c].reduce((q, n) => q + (5 * s * s - (5 + n * s) * s * s), 0) / s ** 3; return box(0.1); },
        });
      }],
    }, 0.4),
  },
  {
    id: "layer-from-shift", name: "From a tiny shift to a layer of charge",
    spot: "You know how many atoms there are, how much charge moves in each one, and how far. You want P or the charge on a face, or you go backward to find the shift.",
    teach: [
      "Push a long row of books on a shelf 1 centimeter to the right. Now 1 centimeter of books sticks out past the end of the shelf, no matter how long the row is. And how much does the part that sticks out weigh? As much as 1 centimeter of books.",
      "A polarized solid works the same way. All its plus moves by δ relative to its minus, so a slice of plus that's δ thick sticks out of the face. On one square meter that slice has a volume of δ cubic meters, and each cubic meter of plus holds N q coulombs. So it's N q δ in all, and that product is P.",
      "The sizes are wild. A cubic meter of a solid holds billions of coulombs of plus, but the shift is only about 10⁻¹⁵ m or even less, which is smaller than a proton. When you multiply such a huge number by such a tiny one, you get a few millionths of a coulomb.",
      "If the shift is at a slant to the face, the slice is thinner. Slide the books along the edge of the shelf instead of past it, and nothing sticks out at all. Only the part that points straight out counts, which is δ cos θ, so you get P cos θ.",
    ],
    plan: [
      "Find the plus charge in each cubic meter: N atoms times q for each one.",
      "Multiply by the shift in meters. That's P, in coulombs on each square meter.",
      "Is the face at a slant to the shift? Then only P cos θ counts.",
      "For the charge on a whole face, multiply by its area in square meters.",
      "Change coulombs to µC at the very end, by multiplying by a million.",
    ],
    say: {
      ask: "The charges in a plastic move by less than the width of a proton. How can anybody measure that?",
      points: ["The shift itself is far too small to see", "But a solid contains an enormous amount of charge", "So even a shift that small leaves a layer on the face that you can measure", "P = N q δ is the product of a huge and a tiny number"],
      model: "Nobody sees the shift itself. But a cubic meter of plastic holds more than fifty billion coulombs of plus and just as much minus. If all of that shifts by a fraction of a proton's width, a few millionths of a coulomb stick out of every square meter of the face. That much charge is easy to measure, for example because it lowers the voltage between two plates.",
    },
    step: "Counting dipoles: P",
    before: { lesson: "atoms", what: "how small atoms are, and how many there are in a piece of matter" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.int(0, 2), who = r.pick(PEOPLE);
        if (kind === 0) {
          const rho = r.pick([5, 8, 10, 12, 15, 20, 30, 40, 50, 60]), d = r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.8, 1, 1.5, 2]), v = rho * d, thing = r.pick(["a piece of plastic", "a glass plate", "a crystal of salt", "a block of ice", "a sheet of mica"]);
          return sum(r, {
            q: `In ${thing}, count only the charges that can move: ${rho} billion coulombs of plus in each cubic meter, and just as much minus. A field shifts the plus by ${d} × 10⁻¹⁵ m relative to the minus. How many µC show up on each square meter of the face that the shift goes straight through?`.replace("by 1 × 10", "by 10"),
            unit: "µC", v, why: `P = ${rho} × 10⁹ × ${d} × 10⁻¹⁵ = ${num(v)} × 10⁻⁶ C, or ${num(v)} µC.`,
            miss: [
              [v * 1e-6, "powers-of-ten", "That's the number in coulombs. The question asks for millionths of a coulomb, so multiply by a million.", `${num(v)} × 10⁻⁶`],
              [v * 1000, "powers-of-ten", "You have three powers of ten too many. 9 − 15 is −6, and 10⁻⁶ C is one µC.", `${num(v * 1000)} µC`],
              [v / 10, "powers-of-ten", "You're missing a power of ten. 9 − 15 is −6.", `${num(v / 10)} × 10⁻⁶ C`],
              [rho / d, "upside-down", "You divided by the shift. But the farther the charge moves, the more of it sticks out.", `${rho} / ${d} = ${num(rho / d)}`],
            ],
            hint: "A slice as thick as the shift sticks out of each square meter. How much charge is in that slice?",
            sol: [`Out of each square meter of the face sticks a slice of plus that's ${d === 1 ? "" : `${d} × `}10⁻¹⁵ m thick, so that's also its volume in cubic meters.`, `Each cubic meter holds ${rho} × 10⁹ C, so for the slice we get ${num(rho)} × ${d} = ${num(v)}, and the powers give 9 − 15 = −6.`, `That's ${num(v)} × 10⁻⁶ C, or ${num(v)} µC.`],
            sense: "It takes a few millionths of a coulomb on each square meter to make the field between ordinary plates, so this size makes sense.",
            // Cut the shift into a hundred small ones and count the charge that crosses the face each time.
            proof: () => { let out = 0; for (let i = 0; i < 100; i++) out += rho * 1e9 * ((d * 1e-15) / 100); return out * 1e6; },
          });
        }
        if (kind === 1) {
          const P = r.pick([2, 4, 5, 8, 10, 12, 20, 30, 40, 50]), A = r.pick([10, 20, 25, 40, 50, 80, 100, 200]), v = (P * A) / 10, thing = r.pick(["glass block", "ceramic tile", "plastic brick", "crystal"]);
          return sum(r, {
            q: `A ${thing} is polarized with P = ${P} µC on each square meter. P points straight out of a face with an area of ${A} cm². How many nC (10⁻⁹ C) of plus are on this face?`,
            unit: "nC", v, why: `${A} cm² is ${num(A / 1e4)} m², and ${P} µC × ${num(A / 1e4)} = ${num(v / 1000)} µC, or ${num(v)} nC.`,
            miss: [
              [v * 100, "powers-of-ten", `A square meter has 10,000 square centimeters, not 100, so the face is ${num(A / 1e4)} m².`, `${P} × ${num(A / 100)} = ${num((P * A) / 100)} µC`],
              [v / 1000, "powers-of-ten", "That's the number in µC, and one µC is 1,000 nC.", `${P} × ${num(A / 1e4)} = ${num(v / 1000)}`],
              [P * 1000, "stopped-early", "That's the charge on a whole square meter, but this face is much smaller.", `${P} µC = ${num(P * 1000)} nC`],
              [v / 10, "powers-of-ten", "You're missing a power of ten. A square meter has 10,000 cm², and one µC is 1,000 nC.", `${P} × ${A} / 100 = ${num(v / 10)}`],
            ],
            hint: "P is the charge on each square meter, so change the area into square meters first.",
            sol: ["P points straight out of the face, so each square meter of it carries P.", `The area is ${A} / 10,000 = ${num(A / 1e4)} m².`, `${P} µC × ${num(A / 1e4)} = ${num(v / 1000)} µC, and that's ${num(v)} nC.`],
            sense: "The opposite face has just as much minus, and the sides that run along P have none.",
            proof: () => { let q = 0; for (let i = 0; i < A; i++) q += P * 1000 * 0.01 * 0.01; return q; },
          });
        }
        const k = r.pick([2, 3, 4, 5, 10]), P = r.pick([1, 2, 3, 4, 5, 6, 8, 12]), [what, tells] = r.pick([["the charges shift twice as far, and in each atom", "twice the shift"], ["the charges shift half as far, but in each atom", "half the shift"]] as const), f = tells.startsWith("twice") ? 2 : 0.5, v = P * f * k;
        return sum(r, {
          q: `One solid shows ${P} µC on each square meter of its face. ${who} takes another solid with just as many atoms in each cubic meter. There, ${what} ${k} times as much charge moves. How much shows up on each square meter of its face?`,
          unit: "µC", v, why: `P = N q δ. N is the same, q is ${k} times as large, and δ is ${f} times as large: ${P} × ${k} × ${f} = ${num(v)} µC.`,
          miss: [
            [P * f, "part-left-out", "You counted the shift and left out the charge. If more charge moves in each atom, there's more in the layer.", `${P} × ${f} = ${num(P * f)} µC`],
            [P * k, "part-left-out", "You counted the charge and left out the shift. The shift decides how thick the layer is.", `${P} × ${k} = ${num(P * k)} µC`],
            [P * (k + f), "upside-down", "The two changes don't add. The shift sets how thick the layer is and the charge sets how much is packed into it, so they multiply.", `${P} × (${k} + ${f}) = ${num(P * (k + f))} µC`],
          ],
          hint: "P = N q δ. Which of the three changed, and by what factor?",
          sol: ["The charge on each square meter is P = N q δ: how many atoms there are, how much charge moves in each, and how far it shifts.", `N is the same, q is ${k} times as large, and δ is ${f === 2 ? "twice" : "half"} as large.`, `So P is ${P} × ${k} × ${f} = ${num(v)} µC.`],
          sense: "Think of the layer as a slice. δ tells you how thick it is, and N q how much charge is packed into it.",
          proof: () => { const N = 5e28, q = CHARGE, d = (P * 1e-6) / (N * q); let out = 0; for (let i = 0; i < 50; i++) out += (N * k * q * d * f) / 50; return out * 1e6; },
        });
      }
      if (level === 2) {
        const kind = r.int(0, 2), N = r.pick([2, 3, 4, 5, 6, 8, 9]), z = r.pick([1, 2, 4, 8, 10]);
        const moves = z === 1 ? "one electron charge (1.6 × 10⁻¹⁹ C)" : `the charge of ${z} electrons (1.6 × 10⁻¹⁹ C each)`;
        if (kind === 0) {
          const d = r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5]), v = N * 1e28 * z * 1.6e-19 * d * 1e-15 * 1e6;
          return sum(r, {
            q: `A solid has ${N} × 10²⁸ atoms in each cubic meter. In each of them, ${moves} shifts by ${d === 1 ? "" : `${d} × `}10⁻¹⁵ m, straight out of one face. How many µC show up on each square meter of this face?`,
            unit: "µC", v, why: `P = N q δ = ${N} × 10²⁸ × ${num(z * 1.6)} × 10⁻¹⁹ × ${d} × 10⁻¹⁵ = ${num(v)} × 10⁻⁶ C.`,
            miss: [
              ...(z > 1 ? [[v / z, "part-left-out", `You counted one electron in each atom, but ${z} of them shift.`, `${N} × 1.6 × ${d} = ${num(N * 1.6 * d)}`]] as Sum["miss"] : []),
              [v * 10, "powers-of-ten", "You have one power of ten too many. 28 − 19 − 15 is −6.", `${num(v * 10)} × 10⁻⁶ C`],
              [v / 10, "powers-of-ten", "You're missing a power of ten. 28 − 19 − 15 is −6.", `${num(v / 10)} × 10⁻⁶ C`],
              [v * 1e-6, "powers-of-ten", "That's in coulombs. Multiply by a million to get µC.", `${num(v)} × 10⁻⁶`],
            ],
            hint: "Use P = N q δ. Do the plain numbers first, then the powers of ten.",
            sol: [`In each cubic meter ${N} × 10²⁸ × ${num(z * 1.6)} × 10⁻¹⁹ = ${num(N * z * 1.6)} × 10⁹ C can shift.`, `It shifts by ${d} × 10⁻¹⁵ m, so P = ${num(N * z * 1.6)} × ${d} = ${num(v)}, and the powers give 9 − 15 = −6.`, `That's ${num(v)} × 10⁻⁶ C, or ${num(v)} µC, on each square meter.`],
            sense: `The shift is ${d < 1.7 ? "less than" : "about"} the width of a proton, and yet you can easily measure the charge.`,
            // Another way of counting: sheet by sheet. The shift uncovers only a small share of the last sheet of atoms.
            proof: () => { const n = N * 1e28, sheet = n ** (2 / 3), apart = n ** (-1 / 3); return ((sheet * z * 1.6e-19 * (d * 1e-15)) / apart) * 1e6; },
          });
        }
        if (kind === 1) {
          const P = r.pick([4, 8, 12, 16, 20, 24, 32, 40, 48]), v = (P * 1e-6) / (N * 1e28 * z * 1.6e-19) / 1e-15;
          if (v > 3 || v < 0.02) return null;
          return sum(r, {
            q: `A field makes P = ${P} µC on each square meter in a solid with ${N} × 10²⁸ atoms in each cubic meter. In each atom ${moves} shifts. How far does it shift, in femtometers (1 fm is 10⁻¹⁵ m)?`,
            unit: "fm", v, why: `δ = P / (N q) = ${P} × 10⁻⁶ / (${num(N * z * 1.6)} × 10⁹) = ${num(v)} × 10⁻¹⁵ m.`,
            miss: [
              ...(z > 1 ? [[v * z, "part-left-out", `You counted one electron in each atom, but ${z} of them shift, so each one doesn't have to go as far.`, `${P} / (${N} × 1.6) = ${num(P / (N * 1.6))}`]] as Sum["miss"] : []),
              [1 / v, "upside-down", "You divided the wrong way around. With more charge in each cubic meter, it takes a smaller shift to make the same layer.", `${num(N * z * 1.6)} / ${P} = ${num(1 / v)}`],
              [v * 10, "powers-of-ten", "You have one power of ten too many. −6 − 9 is −15.", `${num(v * 10)} × 10⁻¹⁵ m`],
              [v / 1000, "powers-of-ten", "You're off by three powers of ten. A µC is 10⁻⁶ C, and N q is in billions, 10⁹.", `${num(v / 1000)} fm`],
            ],
            hint: "Use P = N q δ. First find N q, the charge that can shift in each cubic meter.",
            sol: [`In each cubic meter, N q = ${N} × 10²⁸ × ${num(z * 1.6)} × 10⁻¹⁹ = ${num(N * z * 1.6)} × 10⁹ C can shift.`, "The layer on each square meter holds this charge times the shift, so to get the shift we divide P by N q.", `δ = ${P} × 10⁻⁶ / (${num(N * z * 1.6)} × 10⁹) = ${num(v)} × 10⁻¹⁵ m.`],
            sense: `A proton is about 1.7 × 10⁻¹⁵ m wide, so this is ${num(v / 1.7, 2)} times its width.`,
            proof: () => solve((d) => { const n = N * 1e28; return ((n ** (2 / 3) * z * 1.6e-19 * d * 1e-15) / n ** (-1 / 3)) * 1e6 - P; }, 0, 10),
          });
        }
        const P = r.pick([4, 5, 6, 8, 10, 12, 15, 20, 30, 40]), th = r.pick([20, 25, 30, 35, 40, 50, 55, 60, 65, 70, 75, 80]), c = Math.cos((th * Math.PI) / 180), v = P * c, thing = r.pick(["crystal", "block of wax", "plastic block", "glass prism"]);
        return sum(r, {
          q: `In a ${thing}, P is ${P} µC on each square meter. One of the faces is slanted, so that the direction straight out of it makes an angle of ${th}° with P. How much charge shows up on each square meter of this face?`,
          unit: "µC", v, why: `Only the part of the shift that goes straight out counts: ${P} × cos ${th}° = ${P} × ${num(c)} = ${num(v)} µC.`,
          miss: [
            [P, "part-left-out", "That's right for a face that the shift goes straight through. Here part of the shift runs along the face, and that part doesn't push anything out.", `${P} µC`],
            [P * Math.sin((th * Math.PI) / 180), "upside-down", "You used the part of the shift along the face, which only slides alongside. The part straight out goes with the cosine.", `${P} × sin ${th}° = ${num(P * Math.sin((th * Math.PI) / 180))} µC`],
            [P / c, "upside-down", "It can't be more than P. A slanted shift sticks out less, not more.", `${P} / cos ${th}° = ${num(P / c)} µC`],
          ].filter(([v2]) => (v2 as number) > 0) as Sum["miss"],
          hint: "If the shift goes at a slant, how thick is the slice that sticks out?",
          sol: [`Split the shift into two parts, one straight out of the face and one along it.`, `The part along the face doesn't push anything out. The part straight out is δ cos θ, and that's how thick the layer is.`, `So each square meter has P cos θ = ${P} × ${num(c)} = ${num(v)} µC.`],
          sense: `At 0° it would be the full ${P} µC, and at 90° there'd be nothing.`,
          // Move one point of the face by P and look for the place on the old face that is nearest to it.
          proof: () => { const t = (th * Math.PI) / 180, far = (s: number) => Math.hypot(s * Math.cos(t), P + s * Math.sin(t)); return far(solve((s) => slope((x) => far(x) ** 2, s), -2 * P, 2 * P)); },
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        // Only stuff in which nothing but the electrons shifts, or the sum would not be true.
        const [stuff, k, n] = r.pick([["polyethylene", 2.3, 3.3], ["Teflon", 2.1, 6.4], ["polystyrene", 2.6, 3.4], ["paraffin wax", 2.2, 3.1], ["diamond", 5.7, 10.6]] as const), E = r.pick([0.5, 1, 2, 4, 5, 8, 10]), P = (k - 1) * 8.85 * E, v = (P * 1e-6) / (n * 1e29 * 1.6e-19) / 1e-15;
        return sum(r, {
          q: `${capital(stuff)} has κ = ${k} and ${n} × 10²⁹ electrons in each cubic meter. The field in it is ${num(E)} million volts per meter. How far do the electrons shift on average, in femtometers (1 fm is 10⁻¹⁵ m)?`,
          unit: "fm", v, why: `P = (κ − 1) ε₀ E = ${num(P)} × 10⁻⁶ C on each square meter. Divide that by N q = ${num(n * 16)} × 10⁹ C and you get ${num(v)} × 10⁻¹⁵ m.`,
          miss: [
            [(v * k) / (k - 1), "chi-for-kappa", "You used κ, but only κ − 1 belongs to the material. The 1 is for empty space, where there's nothing to shift.", `${k} × 8.85 × ${num(E)} = ${num(k * 8.85 * E)}`],
            [v / (k - 1), "part-left-out", "That would be the shift if P were just ε₀ E. You left out κ − 1, which tells you how willing the material is.", `8.85 × ${num(E)} / ${br(n * 16)} = ${num((8.85 * E) / (n * 16))}`],
            [v * 10, "powers-of-ten", "You have one power of ten too many. 29 − 19 is 10, and −6 − 10 is −16.", `${num(v * 10)} × 10⁻¹⁵ m`],
          ],
          hint: "It takes two steps. First find P = (κ − 1) ε₀ E. Then use P = N q δ, counting all the electrons.",
          sol: [`P = (κ − 1) ε₀ E = ${num(k - 1)} × 8.85 × 10⁻¹² × ${num(E)} × 10⁶ = ${num(P)} × 10⁻⁶ C on each square meter.`, `The electrons in a cubic meter have N q = ${n} × 10²⁹ × 1.6 × 10⁻¹⁹ = ${num(n * 16)} × 10⁹ C.`, "P = N q δ, so we get the shift by dividing P by N q.", `δ = ${num(P)} × 10⁻⁶ / (${num(n * 16)} × 10⁹) = ${num(v)} × 10⁻¹⁵ m.`],
          sense: `Compare that with a proton, which is 1.7 fm wide. This is an average. The outer electrons shift a bit farther, and the inner ones hardly move at all.`,
          // Try shifts until the layers that they make leave just the field that is there.
          proof: () => solve((d) => { const p = n * 1e29 * 1.6e-19 * d * 1e-15, sigma = 8.85e-12 * E * 1e6 + p; return layer(sigma, k) - p; }, v * 3, v / 3),
        });
      }
      if (kind === 1) {
        const P = r.pick([5, 8, 10, 12, 20, 25, 40]), A = r.pick([2, 3, 4, 5, 6, 8, 10]), th = r.pick([20, 30, 35, 40, 45, 50, 55, 60, 65, 70]), c = Math.cos((th * Math.PI) / 180), v = (P * A) / 10, thing = r.pick(["wax rod", "plastic bar", "crystal rod", "glass bar"]);
        return sum(r, {
          q: `A ${thing} with a cross section of ${A} cm² is polarized along its length, with P = ${P} µC on each square meter. One end is cut at a slant, so that the direction straight out of the cut makes ${th}° with the rod. How many nC (10⁻⁹ C) show up on the whole slanted end?`,
          unit: "nC", v, why: `Each square meter has only P cos θ, but the slanted end is larger by 1 / cos θ. The two cancel: ${P} µC × ${num(A / 1e4)} m² = ${num(v)} nC.`,
          miss: [
            [v * c, "part-left-out", `You used P cos θ with the area of a straight cut. But a slanted cut is larger: ${A} / cos ${th}° = ${num(A / c)} cm².`, `${P} × cos ${th}° × ${num(A / 1e4)} = ${num((v * c) / 1000)} µC`],
            [v / c, "part-left-out", "You used the larger area of the slanted cut with the full P. But a slanted face has only P cos θ on each square meter.", `${P} × ${num(A / c / 1e4)} = ${num(v / c / 1000)} µC`],
            [v * 100, "powers-of-ten", "A square meter has 10,000 square centimeters, not 100.", `${P} × ${num(A / 100)} = ${num((P * A) / 100)} µC`],
          ],
          hint: "The slant changes two things: how much charge is on each square meter, and how many square meters there are.",
          sol: [`Each square meter of the slanted face has P cos θ = ${P} × ${num(c)} = ${num(P * c)} µC.`, `The slanted face is larger than the cross section: ${A} / ${br(c)} = ${num(A / c)} cm².`, `When you multiply the two, cos θ cancels: P × cross section = ${P} µC × ${num(A / 1e4)} m².`, `That's ${num(v / 1000)} µC, or ${num(v)} nC.`],
          sense: "It had to come out this way. What sticks out is a slice of the rod as long as the shift, and its volume doesn't depend on how you cut the end.",
          // The slice between the old and the new end surface, added up strip by strip across the rod.
          proof: () => { const side = Math.sqrt(A) / 100, shift = 1e-9, slant = Math.tan((th * Math.PI) / 180); return area((x) => (side * (x * slant + shift - x * slant) * (P * 1e-6)) / shift, 0, side) * 1e9; },
        });
      }
      const [stuff, dens, M, el] = r.pick([["ice", 917, 18, 10], ["salt", 2170, 58.4, 28], ["quartz glass", 2200, 60.1, 30], ["frozen carbon dioxide", 1560, 44, 22]] as const), d = r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5]), N = (dens / (M / 1000)) * 6.02e23, v = N * el * 1.6e-19 * d * 1e-15 * 1e6;
      return sum(r, {
        q: `A cubic meter of ${stuff} has a mass of ${num(dens)} kg. One mole of it, 6.02 × 10²³ units, has a mass of ${M} g, and each unit has ${el} electrons. In a field all the electrons shift by ${d} × 10⁻¹⁵ m on average. How many µC show up on each square meter of the face that the shift goes straight through?`,
        unit: "µC", v, why: `There are ${num(N)} units in each cubic meter, with ${num(N * el)} electrons. Multiply by 1.6 × 10⁻¹⁹ C and by the shift, and you get ${num(v)} × 10⁻⁶ C.`,
        miss: [
          [v / el, "part-left-out", `You counted one electron in each unit, but there are ${el}, and all of them shift.`, `${num(N)} × 1.6 × 10⁻¹⁹ × ${d} × 10⁻¹⁵ = ${num((v / el) * 1e-6)} C`],
          [v / 1000, "powers-of-ten", `You put in the ${M} g as if they were kilograms. A mole is ${num(M / 1000)} kg.`, `${num(dens)} / ${M} = ${num(dens / M)} moles`],
          [v * 10, "powers-of-ten", "An extra power of ten slipped in when you added up the powers.", `${num(v * 10)} × 10⁻⁶ C`],
        ],
        hint: "How many moles are in a cubic meter? From that, find how many electrons there are and how much charge they have. The shift comes last.",
        sol: [`A cubic meter holds ${num(dens)} / ${br(M / 1000)} = ${num(dens / (M / 1000))} moles, so N = ${num(N)} units.`, `With ${el} electrons each, that's ${num(N * el)} electrons, which have ${num(N * el * 1.6e-19)} C.`, `P = N q δ, so this charge times ${d} × 10⁻¹⁵ m gives ${num(v * 1e-6)} C on each square meter.`, `That's ${num(v)} µC.`],
        sense: "This takes a field of a few million volts per meter, which is strong, but you can make one.",
        // One gram of it instead of a cubic meter: a cube, its number of electrons, and the slice that sticks out of one face.
        proof: () => { const grams = 1, volume = grams / 1000 / dens, face = volume ** (2 / 3), charge = (grams / M) * 6.02e23 * el * 1.6e-19; return ((charge * (d * 1e-15)) / volume ** (1 / 3) / face) * 1e6; },
      });
    },
  },
  {
    id: "left-over", name: "What's covered and what's left over",
    spot: "You know the charge σ on the plates and either κ or the field. You want the layer on the filling, the charge that's left over to make the field, or the field itself.",
    teach: [
      "Think of a debt that's partly paid off. The plate has 10 units on each square meter, and right next to it the filling has a layer with some units of the opposite sign. The field is made only by the difference.",
      "So how does the 10 get divided up? For every unit that's left over, the filling covers up χ units, because that's what χ means. So the charge on the plate comes in packets of 1 + χ units, and 1 + χ is κ. With κ = 5, each packet has 5 units, 1 left over and 4 covered. Ten units make two packets, so 2 are left over and 8 are covered.",
      "One division gives you both answers. What's left over is σ / κ, and what's covered up is the rest, σ − σ / κ, which is P.",
      "The field in the filling comes from what's left over: E = σ / (κ ε₀). In a thin air gap next to the filling nothing is covered, so there the field is the full σ / ε₀, which is κ times stronger. That's one reason sparks inside an insulator tend to start in small pockets of air.",
    ],
    plan: [
      "Write down σ, the charge on each square meter of the plates.",
      "Divide by κ to get what's left over.",
      "Subtract that from σ to get P, the layer on the filling.",
      "If you want a field, divide what's left over by ε₀.",
      "Read the question again. Does it want the layer, what's left over, or the field?",
    ],
    say: {
      ask: "The filling covers up part of the charge on the plates. Why can it never cover up all of it?",
      points: ["Something has to hold the charges in the filling apart", "That's the field inside, and it's made by the charge that's left over", "If nothing were left over, there'd be no field", "Then the springs would pull the charges back, and the layer would be gone"],
      model: "The layer on the filling is there only because a field pulls the charges in every atom apart, and that field is made by the charge that isn't covered. If the layer covered everything, the field would be zero, the atoms would spring back, and there'd be no layer. So there's always some left over, just very little if the material is very willing.",
    },
    see: {
      demo: { plot: "slabvoltage" },
      guess: "Make the slab 10 mm thick so it fills the gap. The charge on the plates never changes here. With κ = 1, the field in the slab is 10 volts per mm. What will it be at κ = 2, at 5 and at 10? And does going from 5 to 10 cover up as much as going from 1 to 2?",
      saw: "It's 5, then 2, then 1 volt per mm, so a half, a fifth and a tenth. That's also the fraction of the charge that's left over. So the slab covers up half of the charge at κ = 2, four fifths at 5, and nine tenths at 10. The first small step did the most, and even at κ = 10 some charge is left over.",
    },
    step: "Easy numbers",
    before: { lesson: "gauss-law", what: "the field of a wide, flat layer of charge, and the field σ / ε₀ between two plates" },
    make: (r, level): Made | null => {
      const [stuff, k] = r.pick(STUFF), who = r.pick(PEOPLE);
      if (level === 1) {
        const kind = r.int(0, 2), rest = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), s = k * rest, P = s - rest;
        if (kind < 2) {
          const ask = kind === 0;
          return sum(r, {
            q: `Two plates carry ${num(s)} µC on each square meter. The gap between them is full of ${stuff}, for which κ is ${k}. ${ask ? `How much charge shows up on each square meter of the face of the ${stuff}?` : "How much of the charge on each square meter is left uncovered to make the field?"}`,
            unit: "µC", v: ask ? P : rest, why: ask ? `${num(s)} / ${k} = ${rest} µC is left over, so the ${stuff} covers up ${num(s)} − ${rest} = ${num(P)} µC.` : `The field is ${k} times weaker than without the filling, and it's made by what's left over: ${num(s)} / ${k} = ${rest} µC.`,
            miss: [
              [ask ? rest : P, "stopped-early", ask ? `That's what's left over to make the field. The layer on the ${stuff} is the other part.` : "That's the part that's covered up, the layer itself. The question asks what's left over.", ask ? `${num(s)} / ${k} = ${rest} µC` : `${num(s)} − ${rest} = ${num(P)} µC`],
              [s, ask ? "glass-like-metal" : "nothing-happens", ask ? "In a metal the layer would cover everything. In an insulator there has to be some field left to hold the charges apart." : "That's all the charge on the plate. The filling has a layer of the opposite sign right next to it.", `All ${num(s)} µC`],
              [ask ? (k - 1) * s : s / (k - 1), "chi-for-kappa", ask ? "κ − 1 compares the layer with what's left over, not with the whole charge on the plates." : "You divided by κ − 1. But for each unit that's left over, there are κ units in all.", ask ? `(${k} − 1) × ${num(s)} = ${num((k - 1) * s)} µC` : `${num(s)} / (${k} − 1) = ${num(s / (k - 1))} µC`],
              [k * s, "upside-down", "The filling can't have more charge on its face than the plate that pulls on it. Divide by κ here.", `${k} × ${num(s)} = ${num(k * s)} µC`],
            ],
            hint: ask ? "First find what's left over to make the field. It's σ divided by κ." : `The field is ${k} times weaker than without the filling, and it's made by what's left over.`,
            sol: [`With the filling the field is ${k} times weaker, and it's made by the charge that's left over.`, `So ${num(s)} / ${k} = ${rest} µC is left over on each square meter.`, ...(ask ? [`The layer covers the rest: ${num(s)} − ${rest} = ${num(P)} µC.`] : [])],
            sense: `For every unit left over, ${num(k - 1)} units are covered. That's χ, and it's 1 less than κ.`,
            proof: () => (ask ? layer(s, k) : s - layer(s, k)),
          });
        }
        const [test, it] = r.pick(([["A sheet of ceramic", "ceramic", 5, 10], ["A sheet of plastic", "plastic", 2, 8], ["A pane of old glass", "glass", 3.8, 10], ["A layer of resin", "resin", 2.5, 6]] as const).filter(([, , least, most]) => k >= least && k <= most));
        return sum(r, {
          q: `Two metal plates carry ${num(s)} µC on each square meter, plus on one and minus on the other. ${test} fills the gap between them and has ${num(P)} µC on each square meter of its face. What is κ for this ${it}?`,
          unit: "", v: k, why: `That leaves ${num(s)} − ${num(P)} = ${rest} µC. The full charge is ${num(s)} / ${rest} = ${k} times that, so the field is ${k} times weaker.`,
          miss: [
            [k - 1, "chi-for-kappa", "You compared the layer with what's left over, and that's χ. κ compares the whole charge with what's left over.", `${num(P)} / ${rest} = ${num(k - 1)}`],
            [s / P, "part-left-out", "You compared the plate with the layer. But the field is made by the difference between the two.", `${num(s)} / ${br(P)} = ${num(s / P)}`],
            [1 / k, "upside-down", "That's the fraction of the field that's left. κ says how many times weaker it got.", `${rest} / ${br(s)} = ${num(1 / k)}`],
            [rest, "stopped-early", "That's the charge that's left over, in µC. κ compares it with the whole charge.", `${num(s)} − ${num(P)} = ${rest}`],
          ],
          hint: "What's left over to make the field? How many times smaller is that than the whole charge?",
          sol: [`What's left over is ${num(s)} − ${num(P)} = ${rest} µC on each square meter.`, `Without the filling, all ${num(s)} µC would make the field. Now only ${rest} µC do, so the field is ${num(s)} / ${rest} = ${k} times weaker.`, `That factor is κ = ${k}.`],
          sense: "The layer is smaller than the charge on the plate, as it has to be, so κ comes out above 1.",
          proof: () => solve((x) => layer(s, x) - P, 1.0001, 60),
        });
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const s = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40]), E0 = (s * 1e-6) / EPSILON / 1000, E = E0 / k;
          return sum(r, {
            q: `Two plates carry ${s} µC on each square meter, plus on one and minus on the other. ${capital(stuff)} (κ = ${k}) fills the gap. How strong is the field in it, in thousands of volts per meter (kV/m)?`,
            unit: "kV/m", v: E, why: `E = σ / (κ ε₀) = ${s} × 10⁻⁶ / (${k} × 8.85 × 10⁻¹²) = ${num(E * 1000)} V/m.`,
            miss: [
              [E0, "nothing-happens", `That's the field in an empty gap. The layers on the ${stuff} cover up part of the charge.`, `${s} × 10⁻⁶ / (8.85 × 10⁻¹²) = ${num(E0)} kV/m`],
              [E0 * (1 - 1 / k), "stopped-early", "That's the field the covered charge would make. The field that's really there comes from what's left over.", `${num(E0)} × ${num(1 - 1 / k)} = ${num(E0 * (1 - 1 / k))} kV/m`],
              [E0 / (k - 1), "chi-for-kappa", "You divided by κ − 1, but the field drops by the full factor κ.", `${num(E0)} / ${br(k - 1)} = ${num(E0 / (k - 1))} kV/m`],
              [E0 * k, "upside-down", "The filling can't make the field stronger. Divide by κ.", `${num(E0)} × ${k} = ${num(E0 * k)} kV/m`],
            ],
            hint: "How much charge is left over on each square meter? Divide that by ε₀ = 8.85 × 10⁻¹².",
            sol: [`${s} / ${k} = ${num(s / k)} µC is left over on each square meter.`, `The field between plates is this charge divided by ε₀: ${num(s / k)} × 10⁻⁶ / (8.85 × 10⁻¹²) = ${num(E * 1000)} V/m.`, `That's ${num(E)} kV/m.`],
            sense: `Empty plates with this charge would have ${num(E0)} kV/m. ${E0 > 3000 ? "In air that would make sparks, because air breaks down at about 3,000 kV/m. The filling helps here." : "The filling makes it weaker, as it should."}`,
            proof: () => (((s - layer(s, k)) * 1e-6) / EPSILON) / 1000,
          });
        }
        if (kind === 1) {
          const E = r.pick([0.2, 0.5, 0.8, 1, 1.5, 2, 3, 4, 5, 8, 10]), P = (k - 1) * EPSILON * E * 1e6 * 1e6, D = (P * k) / (k - 1), plate = r.chance(0.4);
          return sum(r, {
            q: `A sheet of ${stuff} (κ = ${k}) is between two plates, and the field in it is ${num(E)} million volts per meter. How many µC ${plate ? "are on each square meter of the plates" : `show up on each square meter of the face of the ${stuff}`}?`,
            unit: "µC", v: plate ? D : P, why: plate ? `The plates have to carry κ ε₀ E = ${k} × 8.85 × 10⁻¹² × ${num(E)} × 10⁶ = ${num(D)} × 10⁻⁶ C.` : `P = (κ − 1) ε₀ E = ${num(k - 1)} × 8.85 × 10⁻¹² × ${num(E)} × 10⁶ = ${num(P)} × 10⁻⁶ C.`,
            miss: [
              [plate ? P : D, "chi-for-kappa", plate ? "You used κ − 1, which gives the layer on the filling. The plates also carry the part that makes the field." : "You used κ, which gives all the charge on the plates. The layer is smaller than that by the part that's left over.", `${plate ? num(k - 1) : k} × 8.85 × ${num(E)} = ${num(plate ? P : D)}`],
              [D / k, "stopped-early", "That's ε₀ E, the charge that's left over to make the field.", `8.85 × ${num(E)} = ${num(D / k)}`],
              [(plate ? D : P) * 10, "powers-of-ten", "You have one power of ten too many. −12 + 6 is −6, and that's a µC.", `${num((plate ? D : P) * 10)} µC`],
              [D / k / k, "upside-down", "Don't divide by κ here. The field you know is already the weaker one, inside the filling.", `8.85 × ${num(E)} / ${k} = ${num(D / k / k)}`],
            ],
            hint: "ε₀ E is the charge that's left over. How many times as much is covered, and how much is there in all?",
            sol: [`What's left over makes the field: ε₀ E = 8.85 × 10⁻¹² × ${num(E)} × 10⁶ = ${num(D / k)} × 10⁻⁶ C on each square meter.`, `For each unit left over, the ${stuff} covers up κ − 1 = ${num(k - 1)} units, which makes ${num(P)} µC. That's P.`, ...(plate ? [`The plates carry both parts together: ${num(D / k)} + ${num(P)} = ${num(D)} µC.`] : ["That's the layer on each square meter of its face."])],
            sense: plate ? "This sum has its own name, D. It counts only the charge that was put on the plates." : `The plates have to carry more than that, ${num(D)} µC, or there'd be no field left.`,
            proof: () => { const s = solve((q) => q - layer(q, k) - EPSILON * E * 1e12, 0, 4000); return plate ? s : layer(s, k); },
          });
        }
        const s = r.pick([10, 12, 15, 20, 24, 30, 40, 50, 60]), P = r.pick([4, 5, 6, 8, 9, 10, 12, 15, 16, 18, 20, 24, 25, 30, 32, 36, 40, 45, 48].filter((p) => p < s && s / (s - p) <= 10 && s / (s - p) >= 1.5)), V0 = r.pick([60, 100, 120, 200, 240, 300, 400, 600]), v = (V0 * (s - P)) / s;
        return sum(r, {
          q: `Empty plates carry ${s} µC on each square meter and have a voltage of ${V0} V. They're disconnected. ${who} fills the gap with an unknown plastic, and ${P} µC show up on each square meter of its face. What is the voltage now?`,
          unit: "V", v, why: `Only ${s - P} µC out of ${s} is left to make the field, so the voltage is ${V0} × ${s - P} / ${s} = ${num(v)} V.`,
          miss: [
            [(V0 * P) / s, "stopped-early", "You used the part that got covered up, so this is how much the voltage dropped.", `${V0} × ${P} / ${s} = ${num((V0 * P) / s)} V`],
            [V0, "nothing-happens", "The plates keep their charge, but the layer next to them has the opposite sign and covers up part of it.", `Still ${V0} V`],
            [(V0 * s) / (s - P), "upside-down", "The voltage can't go up. Less uncovered charge means a weaker field.", `${V0} × ${s} / ${s - P} = ${num((V0 * s) / (s - P))} V`],
          ],
          hint: "How much of the charge is still making a field? You don't need κ for this.",
          sol: [`The layer covers ${P} of the ${s} µC, which leaves ${s - P} µC.`, "The field is proportional to the charge that's left over, and so is the voltage.", `V = ${V0} × ${s - P} / ${s} = ${num(v)} V.`],
          sense: `This also gives you κ: ${s} / ${s - P} = ${num(s / (s - P))}.`,
          proof: () => { const k0 = solve((x) => layer(s, x) - P, 1.0001, 60); return area(() => V0 * left(k0), 0, 1); },
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const V = r.pick([0.5, 1, 2, 3, 4, 5, 6, 8, 10]), t = r.pick([0.5, 1, 2, 3, 4, 5]), A = r.pick([20, 50, 80, 100, 200, 400]), E = V / t, plates = k * EPSILON * E * 1e6 * (A / 1e4) * 1e9, v = (plates * (k - 1)) / k;
        if (E > 10) return null;
        return sum(r, {
          q: `A sheet of ${stuff} (κ = ${k}), ${t} mm thick, is between two metal plates of ${A} cm² each. A power supply holds them at ${num(V * 1000)} V. How many nC (10⁻⁹ C) show up on one whole face of the ${stuff}?`,
          unit: "nC", v, why: `The field is ${num(V * 1000)} V / ${plain(t / 1000)} m = ${num(E)} × 10⁶ V/m. P = (κ − 1) ε₀ E = ${num(v / A / 1e-1)} × 10⁻⁶ C on each square meter, and the face is ${num(A / 1e4)} m².`,
          miss: [
            [plates, "chi-for-kappa", `That's the charge on the metal plate. The face of the ${stuff} has less, by the part that makes the field.`, `${k} × 8.85 × 10⁻¹² × ${num(E)} × 10⁶ × ${num(A / 1e4)} = ${num(plates)} × 10⁻⁹ C`],
            [plates / k, "stopped-early", "That's ε₀ E times the area, the charge that's left over to make the field.", `8.85 × 10⁻¹² × ${num(E)} × 10⁶ × ${num(A / 1e4)} = ${num(plates / k)} × 10⁻⁹ C`],
            [v / k, "wrong-thing-fixed", "You divided the field by κ again. The supply holds the voltage, so the field in the sheet is V / d no matter what fills the gap.", `${num(v)} / ${k} = ${num(v / k)} nC`],
            [v * 100, "powers-of-ten", "A square meter has 10,000 square centimeters, not 100.", `${A} cm² taken for ${num(A / 100)} m²`],
          ],
          hint: "The voltage and the thickness give you the field in the sheet. Then use P = (κ − 1) ε₀ E, and multiply by the area.",
          sol: [`The supply holds the voltage, so the field in the sheet is V / d = ${num(V * 1000)} / ${plain(t / 1000)} = ${num(E)} × 10⁶ V/m.`, `What's left over is ε₀ E = 8.85 × 10⁻¹² × ${num(E)} × 10⁶ = ${num(8.85 * E)} × 10⁻⁶ C on each square meter.`, `The ${stuff} covers up ${num(k - 1)} times as much: P = ${num((v / A) * 10)} × 10⁻⁶ C on each square meter.`, `The face is ${num(A / 1e4)} m², so it has ${num(v)} × 10⁻⁹ C, or ${num(v)} nC.`],
          sense: `The metal plate next to it carries ${num(plates)} nC, more than the layer, as it has to.`,
          proof: () => { const q = solve((x) => (((x - layer(x, k)) / (A / 1e4)) * 1e-9 * (t / 1000)) / EPSILON - V * 1000, 0, 1e7); return layer(q, k); },
        });
      }
      if (kind === 1) {
        const t = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), v = (3 * t) / k, [flaw, where] = r.pick([["a thin flat crack full of air", "crack"], ["a thin flat bubble of air", "bubble"], ["a thin layer of trapped air", "layer of air"]] as const);
        return sum(r, {
          q: `A plate of ${stuff} (κ = ${k}), ${t} mm thick, separates two pieces of metal. By mistake ${flaw} was left inside it, lying across the field. Assume that air breaks down at 3 million volts per meter. At how many kilovolts between the pieces of metal does the ${where} start to spark?`,
          unit: "kV", v, why: `In the thin ${where} the field is ${k} times as strong as in the ${stuff}. So the ${stuff} can have only 3 / ${k} = ${num(3 / k)} million volts per meter, and over ${t} mm that's ${num(v)} kV.`,
          miss: [
            [3 * t, "nothing-happens", `You gave the ${where} the same field as the ${stuff}. But the ${stuff} has layers of charge that weaken its field, and the air doesn't.`, `3 × ${t} = ${num(3 * t)} kV`],
            [3 * t * k, "upside-down", `It's the other way around. The field in the air is stronger than in the ${stuff}, not weaker.`, `3 × ${k} × ${t} = ${num(3 * t * k)} kV`],
            [(3 * t) / (k - 1), "chi-for-kappa", "You used κ − 1, but the fields differ by the full factor κ.", `3 × ${t} / ${br(k - 1)} = ${num((3 * t) / (k - 1))} kV`],
          ],
          hint: `ε₀ E + P is the same on both sides of the face. How much stronger does that make the field in the ${where}?`,
          sol: [`Across the face, the sum ε₀ E + P stays the same. In the ${stuff} it's κ ε₀ E, and in the air it's just ε₀ E.`, `So the field in the thin ${where} is ${k} times as strong as in the ${stuff}.`, `It reaches 3 million volts per meter when the ${stuff} has 3 / ${k} = ${num(3 / k)} million volts per meter.`, `Nearly all of the thickness is ${stuff}, so the voltage is ${num(3 / k)} × 10⁶ × ${num(t / 1000)} = ${num(v * 1000)} V, or ${num(v)} kV.`],
          sense: `The ${stuff} alone could take much more. (Very thin air gaps hold out a little longer than thick ones, so this is on the safe side.) Sparks like these slowly eat away an insulator from the inside, so cable makers work hard to keep air out.`,
          proof: () => solve((V) => { const E = V / t, s = solve((q) => q - layer(q, k) - E, 0, 100 * E + 1); return s - 3; }, 0.001, 200),
        });
      }
      const [other, k2] = r.pick(STUFF.filter(([, x]) => x !== k)), s = r.pick([10, 12, 20, 24, 30, 40, 50, 60]), v = s * (1 / k2 - 1 / k), P1 = s - s / k, P2 = s - s / k2;
      return sum(r, {
        q: `Two layers fill the gap between a plus plate and a minus plate: ${stuff} (κ = ${k}) next to the plus plate, then ${other} (κ = ${k2}) next to the minus plate. Each plate carries ${s} µC on each square meter. What is the net charge, with its sign, on each square meter where the two layers meet?`,
        unit: "µC", v, why: `The ${stuff} ends there with +${num(P1, 5)} µC, and the ${other} starts with −${num(P2, 5)} µC. Together that's ${num(v)} µC.`,
        miss: [
          [-v, "upside-down", `The size is right. But P points away from the plus plate, so at the border the ${stuff} has plus and the ${other} has minus.`, `${num(P2, 5)} − ${num(P1, 5)} = ${num(-v)} µC`],
          [P1 + P2, "polarized-is-charged", "Both layers have charge at the border, but it's opposite charge, so it partly cancels.", `${num(P1, 5)} + ${num(P2, 5)} = ${num(P1 + P2)} µC`],
          [P1, "part-left-out", `That's only the end of the ${stuff}. The ${other} starts at the same place, with its own charge.`, `${s} − ${s} / ${k} = ${num(P1, 5)} µC`],
        ],
        hint: "Find P in each layer first. At the border, one layer has its plus end and the other its minus end.",
        sol: [`ε₀ E + P is the same in both layers, and it's equal to the ${s} µC on the plates.`, `In the ${stuff}, ${s} / ${k} = ${num(s / k, 5)} is left over, so P = ${num(P1, 5)} µC. In the ${other}, ${s} / ${k2} = ${num(s / k2, 5)} is left over, so P = ${num(P2, 5)} µC.`, `Both P point away from the plus plate, so at the border the first layer has its plus end and the second its minus end.`, `${num(P1, 5)} − ${num(P2, 5)} = ${num(v)} µC on each square meter.`],
        sense: `The field gets ${v > 0 ? "stronger" : "weaker"} as it crosses the border, because the charge that makes it goes from ${num(s / k, 5)} to ${num(s / k2, 5)} µC. ${v > 0 ? "A plus" : "A minus"} layer does exactly that.`,
        proof: () => (s - layer(s, k2)) - (s - layer(s, k)),
      });
    },
  },
  {
    id: "field-at-a-face", name: "What a field does at a surface",
    spot: "A field goes from air into an insulator, or out of it, straight or at a slant. You want to know how strong it is on the other side, or how far it leans.",
    teach: [
      "Draw a slanted stick leaning over a table. Its top is a certain height above the table, and it's also some distance to the side of the bottom. Now make the height four times smaller but keep the distance to the side. The stick leans over much more, and that's what a field line does when it enters glass.",
      "The height is the part of the field that goes straight through the surface. The layer of shifted charge on the surface covers up part of it, so it gets κ times weaker. The distance to the side is the part along the surface. There's no layer in its way, so it doesn't change.",
      "To find the lean, compare the two parts. In air you might have 100 along for every 400 straight through, which is 1 in 4. In a material with κ = 4 that becomes 100 along for 100 through, or 1 in 1. So the tangent of the lean gets κ times larger: tan θ inside = κ tan θ outside.",
      "On the way out it all goes backward. The part straight through gets κ times stronger, and the line straightens up again.",
    ],
    plan: [
      "Split the field into a part straight through the surface and a part along it.",
      "Going in, divide the part straight through by κ. Going out, multiply it by κ.",
      "Leave the part along the surface alone.",
      "Put the two back together with Pythagoras, or divide the part along by the part through to get the tangent.",
      "Check that the line leans over more inside the insulator than outside.",
    ],
    say: {
      ask: "Why does only one part of the field get weaker inside glass, and not all of it?",
      points: ["The shifted charge shows up as a layer on the face", "That layer works against the part of the field that goes straight through it", "Along the surface nothing sticks out, so nothing gets covered", "If the part along the surface did change, a round trip along the face would give you energy for free"],
      model: "The field gets weakened by the layers of charge on the faces. A layer forms where the shift goes straight out through a face, and it works against that part of the field. The part along the surface only shifts charges alongside, so it doesn't make a layer. It also has to be the same on both sides. Otherwise I could carry a charge out along one side and back along the other and gain energy every time.",
    },
    step: "A coin and a loop",
    before: { lesson: "flux-and-circulation", what: "the flow out of a closed box, and the work around a closed loop" },
    make: (r, level): Made | null => {
      const [stuff, k] = r.pick(STUFF), deg = (x: number) => (x * 180) / Math.PI, rad = (x: number) => (x * Math.PI) / 180;
      /** The part straight through, inside: the layer s on the face takes away s, and s is itself κ − 1 times what is left. */
      const through = (air: number) => air - layer(air, k);
      if (level === 1) {
        const kind = r.int(0, 3), n = r.pick([20, 30, 40, 50, 60, 80, 100, 150, 200, 300, 400, 500]), big = k * n, thing = r.pick([`a flat plate of ${stuff}`, `a flat block of ${stuff}`, `a thick sheet of ${stuff}`]);
        if (kind === 0) return sum(r, {
          q: `In the air, a field of ${num(big)} V/m goes straight through the surface of ${thing} (κ = ${k}). How strong is it just inside?`,
          unit: "V/m", v: n, why: `The part straight through the surface gets κ times weaker, and here that's all of the field: ${num(big)} / ${k} = ${n} V/m.`,
          miss: [
            [big, "nothing-happens", `The ${stuff} is neutral, but there's a layer of shifted charge on its face that covers up part of the field.`, `Still ${num(big)} V/m`],
            [k * big, "upside-down", "An insulator never makes this part stronger inside, so divide by κ.", `${k} × ${num(big)} = ${num(k * big)} V/m`],
            [0, "glass-like-metal", `That would be right for a metal. In ${stuff} there's still some field, or nothing would hold its charges apart.`, "No field inside"],
            [big / (k - 1), "chi-for-kappa", "You divided by κ − 1, but the field drops by the full factor κ.", `${num(big)} / ${br(k - 1)} = ${num(big / (k - 1))} V/m`],
          ],
          hint: "This whole field goes straight through the surface. What happens to that part?",
          sol: ["The field goes straight through the surface, so it has no part along it.", `This part gets κ times weaker: ${num(big)} / ${k} = ${n} V/m.`],
          sense: "The missing part of the field ends on the layer of charge on the face.",
          proof: () => through(big),
        });
        if (kind === 1) return sum(r, {
          q: `Above ${thing} (κ = ${k}), a field of ${n} V/m runs exactly along the surface. How strong is the field just below the surface, inside the ${stuff}?`,
          unit: "V/m", v: n, why: `The part along a surface is the same on both sides: ${n} V/m.`,
          miss: [
            [n / k, "whole-field-shrinks", "A face weakens only the part that goes straight through it. Along this face nothing sticks out, so nothing gets covered up.", `${n} / ${k} = ${num(n / k)} V/m`],
            [0, "glass-like-metal", `In a metal it would be zero, on both sides of the surface. In ${stuff} the field continues.`, "No field inside"],
            [k * n, "upside-down", "Nothing makes this part stronger. If you go out along the face and back just below it, the total work has to be zero.", `${k} × ${n} = ${num(k * n)} V/m`],
          ],
          hint: "Think of a thin loop that goes out along the surface in the air and comes back just inside.",
          sol: [`This field runs along the surface, so no part of it goes through.`, "Carry a charge a short way along the surface in the air and back just inside. The total work has to be zero.", `So the field is equally strong on both sides: ${n} V/m.`],
          sense: "If it were weaker inside, every round trip would give you energy for free.",
          // Look for a field inside for which a round trip of a charge gives no energy.
          proof: () => solve((inside) => { const step = 0.01; return inside * step - n * step; }, 0, 10 * n),
        });
        if (kind === 2) return sum(r, {
          q: `Inside ${thing} (κ = ${k}), a field of ${n} V/m points straight out toward the surface. How strong is it in the air just outside?`,
          unit: "V/m", v: big, why: `On the way out the part straight through gets κ times stronger: ${k} × ${n} = ${num(big)} V/m.`,
          miss: [
            [n / k, "upside-down", "That's what happens on the way in. Here you're going out into the air, where the field is stronger.", `${n} / ${k} = ${num(n / k)} V/m`],
            [n, "nothing-happens", `The layer of charge on the face of the ${stuff} is between inside and outside, and it adds a field of its own.`, `Still ${n} V/m`],
            [(k - 1) * n, "stopped-early", "That's what the layer on the face adds. The field from inside is there as well.", `(${k} − 1) × ${n} = ${num((k - 1) * n)} V/m`],
          ],
          hint: `The part straight through is κ times weaker in the ${stuff} than in the air. Which of the two do you know?`,
          sol: [`The part of the field straight through the surface is ${k} times weaker in the ${stuff} than in the air.`, `Here you know the weaker one, ${n} V/m, so in the air it's ${k} × ${n} = ${num(big)} V/m.`],
          sense: "The extra field lines start on the layer of charge at the face.",
          proof: () => solve((air) => through(air) - n, 0, 200 * n),
        });
        const t = r.pick([20, 30, 50, 60, 100]), parts = r.chance(0.5);
        return sum(r, {
          q: `A field in air is ${num(big)} V/m straight through the surface of ${thing} (κ = ${k}) and ${t} V/m along it. How strong is the part ${parts ? "along the surface" : "straight through"} just inside?`,
          unit: "V/m", v: parts ? t : n, why: parts ? `The part along the surface doesn't change: ${t} V/m.` : `This part gets κ times weaker: ${num(big)} / ${k} = ${n} V/m.`,
          miss: parts ? [
            [t / k, "whole-field-shrinks", "Only the other part gets divided by κ. There's no layer of charge in the way of a field along the face.", `${t} / ${k} = ${num(t / k)} V/m`],
            [n, "stopped-early", "That's the part straight through, which does get weaker. The question is about the part along the surface.", `${num(big)} / ${k} = ${n} V/m`],
            [k * t, "upside-down", "Nothing makes this part stronger. It's the same on both sides.", `${k} × ${t} = ${num(k * t)} V/m`],
          ] : [
            [big, "nothing-happens", "This part goes through the layer of charge on the face, which covers up some of it.", `Still ${num(big)} V/m`],
            [t, "stopped-early", "That's the part along the surface. The question is about the part straight through.", `${t} V/m`],
            [k * big, "upside-down", "An insulator makes this part weaker, not stronger.", `${k} × ${num(big)} = ${num(k * big)} V/m`],
            [big / (k - 1), "chi-for-kappa", "You divided by κ − 1, but this part drops by the full factor κ.", `${num(big)} / ${br(k - 1)} = ${num(big / (k - 1))} V/m`],
          ],
          hint: "The two parts follow different rules. Which one meets a layer of charge?",
          sol: ["Take the two parts one at a time.", "The layer on the face makes the part straight through κ times weaker.", parts ? `The part along the surface doesn't meet a layer, so it stays ${t} V/m.` : `So it's ${num(big)} / ${k} = ${n} V/m.`],
          sense: `Inside, there are now ${n} V/m through and ${t} along, so the line leans over more than in the air.`,
          proof: () => (parts ? solve((x) => (x - t) * 0.01, 0, 10 * t) : through(big)),
        });
      }
      if (level === 2) {
        const [n, t, c] = r.pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [1, 1, 0], [2, 1, 0], [1, 2, 0], [3, 1, 0], [3, 2, 0], [2, 3, 0]] as const), u = r.pick([10, 20, 30, 50, 100]), T = t * u, N = n * u, air = k * N;
        if (c > 0) {
          const v = c * u;
          return sum(r, {
            q: `In air, a field is ${num(air)} V/m straight through a flat surface of ${stuff} (κ = ${k}) and ${num(T)} V/m along it. How strong is the whole field just inside the ${stuff}?`,
            unit: "V/m", v, why: `Straight through it's ${num(air)} / ${k} = ${num(N)}, and along the surface it's still ${num(T)}. Together that's √(${num(N)}² + ${num(T)}²) = ${num(v)} V/m.`,
            miss: [
              [Math.hypot(air, T) / k, "whole-field-shrinks", "You divided the whole field by κ, but the part along the surface doesn't get weaker.", `√(${num(air)}² + ${num(T)}²) / ${k} = ${num(Math.hypot(air, T) / k)} V/m`],
              [Math.hypot(air, T / k), "whole-field-shrinks", "You divided the wrong part. The part straight through meets the layer of charge, and the part along the surface doesn't.", `√(${num(air)}² + ${num(T / k)}²) = ${num(Math.hypot(air, T / k))} V/m`],
              [N, "stopped-early", "That's only the part straight through. The part along the surface is there as well.", `${num(air)} / ${k} = ${num(N)} V/m`],
              [Math.hypot(air, T), "nothing-happens", "That's the field in the air. Inside, the layer on the face has covered up some of it.", `√(${num(air)}² + ${num(T)}²) = ${num(Math.hypot(air, T))} V/m`],
            ],
            hint: "First find the two parts inside. Then combine them. They're at a right angle.",
            sol: [`Straight through, it's κ times weaker: ${num(air)} / ${k} = ${num(N)} V/m.`, `Along the surface it's the same as before, ${num(T)} V/m.`, `The two are at a right angle, so together they make √(${num(N)}² + ${num(T)}²) = ${num(v)} V/m.`],
            sense: `The field in the air was ${num(Math.hypot(air, T))} V/m. It got weaker, but not by the full factor of ${k}.`,
            proof: () => through(air) / Math.cos(Math.atan2(T, through(air))),
          });
        }
        const v = deg(Math.atan2(T, N)), before = deg(Math.atan2(T, air));
        return sum(r, {
          q: `In air, a field is ${num(air)} V/m straight through a flat surface of ${stuff} (κ = ${k}) and ${num(T)} V/m along it. By how many degrees does it lean away from straight through, just inside the ${stuff}?`,
          unit: "°", v, why: `Inside there are ${num(N)} V/m through and ${num(T)} along. The tangent of the lean is ${num(T)} / ${br(N)} = ${num(t / n)}, which makes ${num(v)}°.`,
          miss: [
            [before, "whole-field-shrinks", "That's the lean in the air. It would stay the same only if both parts got weaker by the same factor.", `The angle with the tangent ${num(T)} / ${br(air)} is ${num(before)}°`],
            [deg(Math.atan2(T / k, air)), "bends-like-light", "You made the line straighten up, like a ray of light. But here the part that goes through gets weaker, so the line leans over more.", `Tangent ${num(T / k)} / ${br(air)}: ${num(deg(Math.atan2(T / k, air)))}°`],
            [90 - v, "stopped-early", "That's the angle between the field and the surface. The question measures from straight through.", `Tangent ${num(N)} / ${br(T)}: ${num(90 - v)}°`],
          ],
          hint: "Find both parts inside. The tangent of the lean is the part along the surface divided by the part straight through.",
          sol: [`Straight through: ${num(air)} / ${k} = ${num(N)} V/m inside.`, `Along the surface, it's still ${num(T)} V/m.`, `The tangent of the lean is the part along divided by the part through: ${num(T)} / ${br(N)} = ${num(t / n)}.`, `The angle with that tangent is ${num(v)}°.`],
          sense: `In the air it leaned by only ${num(before)}°.`,
          proof: () => deg(Math.acos(through(air) / Math.hypot(through(air), T))),
        });
      }
      const kind = r.int(0, 3), th = r.pick([5, 8, 10, 12, 15, 20, 25, 30, 35, 40, 45]), tan = Math.tan(rad(th));
      if (kind === 0) {
        const v = deg(Math.atan(k * tan));
        return sum(r, {
          q: `In air, a field line reaches a flat surface of ${stuff} (κ = ${k}) at ${th}° from straight through. How far does it lean from straight through inside?`,
          unit: "°", v, why: `Inside, the tangent is κ times as large: ${k} × tan ${th}° = ${num(k * tan)}, which makes ${num(v)}°.`,
          miss: [
            [deg(Math.atan(tan / k)), "bends-like-light", "You made it straighten up, like a ray of light. A field line leans over more, because the part that goes through gets weaker.", `tan ${th}° / ${k} = ${num(tan / k)}, so ${num(deg(Math.atan(tan / k)))}°`],
            [th, "whole-field-shrinks", "The direction stays the same only if both parts shrink by the same factor, and the part along the surface doesn't shrink.", `Still ${th}°`],
            [k * th, "grows-evenly", "It's the tangent that gets κ times larger, not the angle.", `${k} × ${th} = ${num(k * th)}°`],
          ].filter(([x]) => (x as number) < 90) as Sum["miss"],
          hint: "The tangent of the lean is the part along the surface divided by the part straight through. Which of the two changes?",
          sol: [`Take a field with 100 straight through in the air. At ${th}°, it has 100 × tan ${th}° = ${num(100 * tan)} along the surface.`, `Inside, the part straight through is 100 / ${k} = ${num(100 / k)}, and the part along the surface is still ${num(100 * tan)}.`, `The tangent of the lean is ${num(100 * tan)} / ${br(100 / k)} = ${num(k * tan)}.`, `The angle with that tangent is ${num(v)}°.`],
          sense: "It can get close to 90° but never past it, because some part of the field always goes through.",
          proof: () => deg(Math.acos(through(100) / Math.hypot(through(100), 100 * tan))),
        });
      }
      if (kind === 1) {
        const a = r.pick([30, 40, 45, 50, 55, 60, 65, 70, 75, 80]), v = deg(Math.atan(Math.tan(rad(a)) / k));
        return sum(r, {
          q: `Inside a block of ${stuff} (κ = ${k}), a field reaches a flat face at ${a}° from straight through. How far does it lean from straight through in the air outside?`,
          unit: "°", v, why: `Outside, the part straight through is ${k} times as strong, so the tangent is ${k} times smaller: ${num(Math.tan(rad(a)))} / ${k} = ${num(Math.tan(rad(a)) / k)}, which makes ${num(v)}°.`,
          miss: [
            [deg(Math.atan(Math.tan(rad(a)) * k)), "upside-down", "That's what happens from air into the insulator. Going out, the part straight through gets stronger and the line straightens up.", `${k} × ${num(Math.tan(rad(a)))} = ${num(k * Math.tan(rad(a)))}, so ${num(deg(Math.atan(Math.tan(rad(a)) * k)))}°`],
            [a, "whole-field-shrinks", "The part along the surface stays the same and the part straight through changes, so the direction has to change.", `Still ${a}°`],
            [a / k, "grows-evenly", "It's the tangent that gets κ times smaller, not the angle.", `${a} / ${k} = ${num(a / k)}°`],
          ],
          hint: "Going out, the part straight through gets κ times stronger. What does that do to the tangent of the lean?",
          sol: [`Take 100 straight through inside. At ${a}°, there's 100 × tan ${a}° = ${num(100 * Math.tan(rad(a)))} along the surface.`, `Outside, the part straight through is ${k} times as strong, ${num(100 * k)}, and the part along the surface stays the same.`, `The tangent is ${num(100 * Math.tan(rad(a)))} / ${br(100 * k)} = ${num(Math.tan(rad(a)) / k)}.`, `The angle with that tangent is ${num(v)}°.`],
          sense: "Outside, the line is closer to straight. With a very large κ, field lines leave the surface almost straight out for nearly any angle inside, a lot like they do with metal.",
          proof: () => { const out = solve((x) => through(x) - 100, 0, 5000); return 90 - deg(Math.atan2(out, 100 * Math.tan(rad(a)))); },
        });
      }
      if (kind === 2) {
        const inside = Math.round(deg(Math.atan(k * tan))), kk = Math.tan(rad(inside)) / tan;
        if (inside <= th + 5 || inside > 80) return null;
        return sum(r, {
          q: `A field line in air reaches a flat plate of an unknown material at ${th}° from straight through. Inside, it runs at ${inside}° from straight through. What is κ for the material?`,
          unit: "", v: kk, why: `The part along the surface is the same, so κ is the ratio of the tangents: tan ${inside}° / tan ${th}° = ${num(Math.tan(rad(inside)), 4)} / ${br(tan, 4)} = ${num(kk)}.`,
          miss: [
            [inside / th, "grows-evenly", "You compared the angles, but it's their tangents that go with κ.", `${inside} / ${th} = ${num(inside / th)}`],
            [1 / kk, "upside-down", "κ can't be below 1. Put the larger tangent, the one inside, on top.", `${num(tan, 4)} / ${br(Math.tan(rad(inside)), 4)} = ${num(1 / kk)}`],
            [(Math.sin(rad(inside)) / Math.sin(rad(th))), "bends-like-light", "You compared the sines, which is right for a ray of light. For a field, the two parts give you the tangents.", `sin ${inside}° / sin ${th}° = ${num(Math.sin(rad(inside)) / Math.sin(rad(th)))}`],
          ],
          hint: "The part along the surface is the same on both sides. Write the tangent of each lean as the part along divided by the part through.",
          sol: ["The tangent of each lean is the part along the surface divided by the part straight through.", `The part along the surface is the same on both sides. The part straight through is κ times weaker inside, so the tangent there is κ times as large.`, `κ = tan ${inside}° / tan ${th}° = ${num(Math.tan(rad(inside)), 4)} / ${br(tan, 4)} = ${num(kk)}.`],
          sense: "The line leans over more inside, so κ comes out above 1, as it should.",
          proof: () => solve((x) => { const n = 100 - layer(100, x); return deg(Math.atan2(100 * tan, n)) - inside; }, 1.0001, 80),
        });
      }
      const E = r.pick([200, 300, 400, 500, 600, 800, 1000, 1500, 2000, 3000]), n = E * Math.cos(rad(th)), v = EPSILON * n * (1 - 1 / k) * 1e9;
      return sum(r, {
        q: `In air, a field of ${num(E)} V/m reaches a flat face of ${stuff} (κ = ${k}) at ${th}° from straight through. How many nC (10⁻⁹ C) of shifted charge show up on each square meter of this face?`,
        unit: "nC", v, why: `The part straight through is ${num(E)} × cos ${th}° = ${num(n, 4)} V/m outside and ${num(n / k, 4)} inside. The jump of ${num(n - n / k, 4)} V/m times ε₀ gives the charge, ${num(v)} nC.`,
        miss: [
          [EPSILON * n * 1e9, "glass-like-metal", "That would be the layer on a metal, which stops the whole part straight through. In an insulator, some of it continues inside.", `8.85 × 10⁻¹² × ${num(n, 4)} = ${num(EPSILON * n * 1e9)} × 10⁻⁹ C`],
          [EPSILON * E * (1 - 1 / k) * 1e9, "whole-field-shrinks", "You used the whole field. Only the part straight through the face makes charge show up there.", `8.85 × 10⁻¹² × ${num(E)} × (1 − 1/${k}) = ${num(EPSILON * E * (1 - 1 / k) * 1e9)} × 10⁻⁹ C`],
          [(EPSILON * n * 1e9) / k, "stopped-early", "That's ε₀ times the field that continues inside. The layer accounts for the part that's missing.", `8.85 × 10⁻¹² × ${num(n / k, 4)} = ${num((EPSILON * n * 1e9) / k)} × 10⁻⁹ C`],
        ],
        hint: "Find the part straight through, outside and inside. A layer of charge makes the field jump by the charge on each square meter divided by ε₀.",
        sol: [`The part straight through is ${num(E)} × cos ${th}° = ${num(n, 4)} V/m in the air.`, `Inside, it's ${num(n, 4)} / ${k} = ${num(n / k, 4)} V/m.`, `So the field jumps by ${num(n - n / k, 4)} V/m at the face. By Gauss's law, that jump times ε₀ is the charge on each square meter.`, `8.85 × 10⁻¹² × ${num(n - n / k, 4)} = ${num(v)} × 10⁻⁹ C, or ${num(v)} nC.`],
        sense: `You get the same from P = (κ − 1) ε₀ E, if you use the ${num(n / k, 4)} V/m straight through on the inside.`,
        proof: () => layer(EPSILON * n * 1e9, k),
      });
    },
  },
  {
    id: "charges-in-a-liquid", name: "Charges in a liquid",
    spot: "Charged balls or ions are in oil, water or some other liquid that fills all the space, and you want the force, the field, the voltage or the distance.",
    teach: [
      "Put a plus charge into oil. Right away, the molecules around it stretch or turn so that their minus ends are next to it, and they wrap it in a cloak of minus. The cloak has to be smaller than the charge, or nothing would be left to hold it there. If the charge is 1, the cloak covers up all but 1/κ of it.",
      "In water κ is 80, so out of 80 units of plus the cloak hides 79, and from outside you feel only one. That's why all the old answers still work if you divide the charge that makes the field by κ. That goes for its field, its voltage, and the force on another charge.",
      "The second charge has a cloak as well. But that cloak sits evenly around its own charge and pulls on it equally in all directions, so it doesn't help or hurt. The second charge feels the weakened field with its full charge. One field, one κ.",
      "Everything else works as in empty space, so at twice the distance you get a quarter of the force. But the rule is only for a liquid, which can flow around the charges. In a solid each charge sits in a hole, and the answer depends on the hole.",
    ],
    plan: [
      "Pretend there's no liquid, and work out the force, field or voltage as usual.",
      "Divide by κ, once.",
      "Watch the distance. Field and force go with 1/r², voltage and energy with 1/r.",
      "Check that the liquid makes the answer smaller, and that κ = 1 gives you back the old one.",
    ],
    say: {
      ask: "Why does salt come apart in water, but not in cooking oil?",
      points: ["Salt is held together by the pull between plus and minus ions", "In water, the cloaks make that pull about 80 times weaker", "Then the jostling from heat is enough to keep the ions apart", "In oil the pull is only about 3 times weaker, and that isn't enough"],
      model: "Salt holds together because its plus and minus ions attract each other. In water, each ion gets wrapped in water molecules that turn their opposite ends toward it, and that hides nearly all of its charge. The pull gets about 80 times weaker, so the ordinary jostling from heat can keep the ions apart. Oil hides only about two thirds of the charge. The pull stays strong, and the salt stays in one piece.",
    },
    step: "Two charges in oil",
    before: { lesson: "electrostatics", what: "Coulomb's law, and the voltage around a charge" },
    make: (r, level): Made | null => {
      const [liquid, k] = r.pick(LIQUIDS), who = r.pick(PEOPLE);
      /** The charge that is felt from outside: the charge itself and its cloak. */
      const felt = (q: number) => q - layer(q, k);
      if (level === 1) {
        const kind = r.int(0, 2), f = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), big = num(f * k), pull = r.chance(0.5) ? "attract each other" : "repel each other", balls = r.pick(["Two small charged balls", "Two charged glass beads", "Two charged grains of plastic"]);
        if (kind === 0) return sum(r, {
          q: `${balls} in air ${pull} with a force of ${big} µN. ${who} puts both into ${liquid} (κ = ${k}) at the same distance, and they keep their charge. What is the force now?`,
          unit: "µN", v: f, why: `The liquid makes the field of each charge κ times weaker, so the force is ${big} / ${k} = ${f} µN.`,
          miss: [
            [f / k, "two-cloaks", "You divided by κ twice, once for each charge. But a charge's own cloak doesn't change the force on it.", `${big} / ${k} / ${k} = ${num(f / k)} µN`],
            [f * k, "nothing-happens", "The charges are the same, but the liquid around them is polarized and hides most of each charge.", `Still ${big} µN`],
            [f * k * k, "upside-down", "A liquid weakens the force, so divide by κ.", `${big} × ${k} = ${num(f * k * k)} µN`],
          ],
          hint: "In the liquid, the field of one charge is κ times weaker. The other one feels that field with its full charge.",
          sol: [`In the liquid each charge gets a cloak, so the field it makes is ${k} times weaker.`, "The other charge feels this field with its full charge, because its own cloak pulls on it equally in all directions.", `So the force is ${big} / ${k} = ${f} µN.`],
          sense: `${k > 20 ? "In a liquid like this, charges hardly notice each other anymore." : "In an oil the force is weaker, but still easy to notice."}`,
          proof: () => felt(f * k),
        });
        if (kind === 1) return sum(r, {
          q: `${balls} in ${liquid} (κ = ${k}) ${pull} with a force of ${f} µN. They're lifted out into the air, and they keep their charge and their distance. What is the force there?`,
          unit: "µN", v: f * k, why: `In the air no cloak hides the charges, so the force is κ times as large: ${k} × ${f} = ${big} µN.`,
          miss: [
            [f / k, "upside-down", "That's what happens on the way into the liquid. Coming out, the force gets stronger.", `${f} / ${k} = ${num(f / k)} µN`],
            [f, "nothing-happens", "The charges are the same, but in the liquid their cloaks hid most of them.", `Still ${f} µN`],
            [f * k * k, "two-cloaks", "You multiplied by κ for each of the two charges, but it counts only once.", `${f} × ${k} × ${k} = ${num(f * k * k)} µN`],
          ],
          hint: "Was the force in the liquid weaker or stronger than in air, and by what factor?",
          sol: [`In the liquid the force is ${k} times weaker than in air.`, `So in air it's ${k} times stronger: ${k} × ${f} = ${big} µN.`],
          sense: "You can treat air as empty space here, because its κ is 1.0006.",
          proof: () => solve((x) => felt(x) - f, 0, 100 * f * k),
        });
        const test = r.pick(["a new cooling oil", "an unknown clear liquid", "a cleaning fluid", "a liquid from an old bottle"]);
        return sum(r, {
          q: `${balls} ${pull} with a force of ${big} µN in air. In ${test}, at the same distance and with the same charges, the force is ${f} µN. What is κ for the liquid?`,
          unit: "", v: k, why: `The force is κ times weaker in the liquid, so κ = ${big} / ${f} = ${k}.`,
          miss: [
            [1 / k, "upside-down", "κ is at least 1, so put the force in air on top.", `${f} / ${big} = ${num(1 / k)}`],
            [Math.sqrt(k), "two-cloaks", "You took a square root, as if each charge brought its own factor of κ. There's only one factor in the force.", `√(${big} / ${f}) = ${num(Math.sqrt(k))}`],
            [k - 1, "chi-for-kappa", "You subtracted 1. But κ compares the two forces just as they are.", `${big} / ${f} − 1 = ${num(k - 1)}`],
            [f * k - f, "stopped-early", "That's how much force was lost, in µN. κ says how many times weaker it got.", `${big} − ${f} = ${num(f * k - f)}`],
          ],
          hint: "How many times weaker is the force in the liquid?",
          sol: ["The charges and the distance are the same, so only the liquid makes a difference.", `It makes the force κ times weaker, so κ = ${big} / ${f} = ${k}.`],
          sense: k > 60 ? "That's as large as for water." : k > 15 ? "That's typical of a liquid whose molecules are strong dipoles." : "That's typical of an oil.",
          proof: () => solve((x) => f * k - layer(f * k, x) - f, 1.0001, 500),
        });
      }
      if (level === 2) {
        const kind = r.int(0, 2), q1 = r.pick([5, 8, 10, 12, 15, 20, 30, 40]), q2 = r.pick([5, 8, 10, 12, 15, 20, 30, 40]), d = r.pick([2, 3, 4, 5, 6, 8, 10]), F0 = ((COULOMB * q1 * q2 * 1e-18) / (d / 100) ** 2) * 1e6;
        if (kind === 0) {
          const v = F0 / k;
          return sum(r, {
            q: `Two small balls with charges of ${q1} nC and ${q2} nC are ${d} cm apart in a large tank of ${liquid} (κ = ${k}). With how many µN do they repel each other? Use 1 / (4 π ε₀) = 8.99 × 10⁹.`,
            unit: "µN", v, why: `Coulomb's law gives ${num(F0, 5)} µN for empty space. In the liquid it's ${k} times smaller: ${num(v)} µN.`,
            miss: [
              [F0, "nothing-happens", "That's the force in air. In the liquid, each charge is wrapped in a cloak.", `8.99 × 10⁹ × ${num(q1 * q2)} × 10⁻¹⁸ / ${br((d / 100) ** 2)} = ${num(F0 * 1e-6)} N`],
              [v / k, "two-cloaks", "You divided by κ for each of the two charges, but it counts only once.", `${num(F0, 5)} / ${k} / ${k} = ${num(v / k)} µN`],
              [(v * d) / 100, "grows-evenly", "You divided by the distance once. The force goes with one over its square.", `8.99 × 10⁹ × ${num(q1 * q2)} × 10⁻¹⁸ / (${k} × ${num(d / 100)}) = ${num((v * d * 1e-6) / 100)} N`],
              [v * 1e-4, "powers-of-ten", "You used centimeters as if they were meters. In meters the distance is a hundred times smaller, and its square is 10,000 times smaller.", `${d} cm taken for ${d} m`],
            ],
            hint: "First find the force as if there were no liquid, with the distance in meters. Then divide by κ, once.",
            sol: [`Without the liquid: F = 8.99 × 10⁹ × ${q1} × 10⁻⁹ × ${q2} × 10⁻⁹ / ${br(d / 100)}² = ${num(F0 * 1e-6, 5)} N, or ${num(F0, 5)} µN.`, `The liquid makes the field of one charge ${k} times weaker, and the other feels this field with its full charge.`, `F = ${num(F0, 5)} / ${k} = ${num(v)} µN.`],
            sense: `For comparison, a grain of salt weighs about 1 µN${v < 1 ? ", so this force is tiny" : ""}.`,
            // The force is how fast the work changes with the distance.
            proof: () => { const work = (x: number) => (COULOMB * q1 * 1e-9 * felt(q2 * 1e-9)) / x; return -slope(work, d / 100, 1e-5) * 1e6; },
          });
        }
        if (kind === 1) {
          const v = d / Math.sqrt(k);
          return sum(r, {
            q: `Two charged balls in air are ${d} cm apart. ${who} puts them into ${liquid} (κ = ${k}). How far apart, in cm, do they have to be there to feel the same force as before?`,
            unit: "cm", v, why: `The liquid makes the force ${k} times weaker. Moving them closer by a factor of √${k} = ${num(Math.sqrt(k))} makes up for that: ${d} / ${br(Math.sqrt(k))} = ${num(v)} cm.`,
            miss: [
              [d / k, "grows-evenly", "You assumed the force grows evenly as they get closer. It grows with the square, so they don't have to get that close.", `${d} / ${k} = ${num(d / k)} cm`],
              [d * Math.sqrt(k), "upside-down", "Farther apart, the force gets even weaker. They have to come closer.", `${d} × ${num(Math.sqrt(k))} = ${num(d * Math.sqrt(k))} cm`],
              [d, "nothing-happens", `At the same distance the force is ${k} times weaker, because the liquid hides most of each charge.`, `Still ${d} cm`],
            ],
            hint: "The force has to grow by the factor κ again. How does it grow when the distance shrinks?",
            sol: [`At the same distance the force would be ${k} times weaker.`, "The force goes with 1/r², so three times closer means nine times as strong.", `To win back a factor of ${k}, they have to be √${k} = ${num(Math.sqrt(k))} times closer.`, `${d} / ${br(Math.sqrt(k))} = ${num(v)} cm.`],
            sense: "They have to come closer, but because of the square it's by less than the factor κ.",
            proof: () => solve((x) => felt(1) / (x * x) - 1 / (d * d), d / 100, d),
          });
        }
        const E0 = (COULOMB * q1 * 1e-9) / (d / 100) ** 2 / 1000, volts = r.chance(0.5), V0 = (E0 * d) / 100, v = (volts ? V0 * 1000 : E0) / k, unit = volts ? "V" : "kV/m", empty = volts ? V0 * 1000 : E0;
        return sum(r, {
          q: `A small ball with ${q1} nC hangs in a large tank of ${liquid} (κ = ${k}). ${volts ? `What is the voltage ${d} cm away from it, measured from far away?` : `How strong is the field ${d} cm away from it, in kV/m?`} Use 1 / (4 π ε₀) = 8.99 × 10⁹.`,
          unit, v, why: `In air it would be ${num(empty)} ${unit}. The cloak hides all but 1/${k} of the charge, so it's ${num(v)} ${unit}.`,
          miss: [
            [empty, "nothing-happens", "That's right for air. But the liquid wraps a cloak of the opposite charge around the ball.", `${num(empty)} ${unit}`],
            [empty * (1 - 1 / k), "stopped-early", "That goes with the charge in the cloak. What you feel from outside comes from the rest.", `${num(empty)} × (1 − 1/${k}) = ${num(empty * (1 - 1 / k))} ${unit}`],
            [volts ? v / (d / 100) : (v * d) / 100, "grows-evenly", volts ? "You divided by the square of the distance. That's the rule for the field, but the voltage goes with 1/r." : "You divided by the distance once, but the field goes with one over its square.", volts ? `Divided by ${num(d / 100)}²: ${num(v / (d / 100))}` : `Divided by ${num(d / 100)}: ${num((v * d) / 100)}`],
            [empty * k, "upside-down", "The liquid makes it weaker, so divide by κ.", `${num(empty)} × ${k} = ${num(empty * k)} ${unit}`],
          ],
          hint: `Work it out as if there were no liquid, with the distance in meters. The ${volts ? "voltage" : "field"} goes with ${volts ? "1/r" : "1/r²"}. Then divide by κ.`,
          sol: [`Without the liquid: 8.99 × 10⁹ × ${q1} × 10⁻⁹ / ${br(d / 100)}${volts ? "" : "²"} = ${num(volts ? empty : empty * 1000)} ${volts ? "V" : "V/m"}${volts ? "" : `, or ${num(empty)} kV/m`}.`, `The cloak around the ball hides all but 1/${k} of its charge.`, `So it's ${num(empty)} / ${k} = ${num(v)} ${unit}.`],
          sense: `The cloak has ${num(layer(q1, k))} nC of the opposite kind, which leaves ${num(q1 - layer(q1, k))} nC to be felt.`,
          // The voltage as work along the way in from far off, the field as the slope of the voltage.
          proof: () => (volts ? area((x) => (COULOMB * felt(q1 * 1e-9)) / (x * x), d / 100, d / 5, 4000) + (COULOMB * felt(q1 * 1e-9)) / (d / 5) : -slope((x) => (COULOMB * felt(q1 * 1e-9)) / x, d / 100, 1e-5) / 1000),
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const T = r.pick([290, 295, 300, 305, 310, 320]), z = r.pick([1, 1, 2]), v = ((COULOMB * z * CHARGE ** 2) / (k * BOLTZMANN * T)) * 1e9;
        return sum(r, {
          q: `${z === 1 ? "A plus ion and a minus ion, each with one electron charge," : "A plus ion with two electron charges and a minus ion with one"} are in ${liquid} (κ = ${k}) at ${T} K. How close, in nanometers, do they have to get before the energy that binds them is as large as k T, the typical energy of the jostling from heat? Here e² / (4 π ε₀) = 2.31 × 10⁻²⁸ J m and k = 1.38 × 10⁻²³ J/K.`,
          unit: "nm", v, why: `The energy is ${z === 1 ? "" : "2 × "}2.31 × 10⁻²⁸ / (${k} r). It equals ${num(BOLTZMANN * T)} J at r = ${num(v)} × 10⁻⁹ m.`,
          miss: [
            [v * k, "nothing-happens", "That's the distance in empty space. The liquid makes the pull and its energy κ times smaller.", `${z === 1 ? "" : "2 × "}2.31 × 10⁻²⁸ / (${num(BOLTZMANN * T)}) = ${num(v * k * 1e-9)} m`],
            [v / k, "two-cloaks", "You used κ twice, once for each ion. It's in the energy only once.", `${num(v * k)} / ${k} / ${k} = ${num(v / k)} nm`],
            [Math.sqrt(v * 1e-9) * 1e9, "grows-evenly", "You used 1/r², as for the force, but the energy goes with 1/r.", `The root of ${num(v * 1e-9)} is ${num(Math.sqrt(v * 1e-9))}`],
            ...(z === 2 ? [[v / 2, "part-left-out", "You counted one electron charge for the plus ion, but it has two.", `${num(v)} / 2 = ${num(v / 2)} nm`]] as Sum["miss"] : []),
          ],
          hint: "The energy of two charges is q₁ q₂ / (4 π ε₀ κ r). Set it equal to k T and solve for r.",
          sol: [`The energy from heat is k T = 1.38 × 10⁻²³ × ${T} = ${num(BOLTZMANN * T)} J.`, `The energy that binds the ions is ${z === 1 ? "" : "2 × "}2.31 × 10⁻²⁸ / (κ r). There's one κ, because the voltage of one ion is weakened once.`, `Set the two equal: r = ${z === 1 ? "" : "2 × "}2.31 × 10⁻²⁸ / (${k} × ${num(BOLTZMANN * T)}) = ${num(v * 1e-9)} m.`, `That's ${num(v)} nm.`],
          sense: k > 60 ? "In salt, the ions are 0.28 nm apart. So in water they're almost free as soon as they're a few molecules apart." : `Atoms are about 0.3 nm apart. In ${liquid}, the ions feel each other ${v > 5 ? "across many molecules, so they stay together in pairs" : "across several molecules, so they pair up more than in water"}.`,
          proof: () => solve((x) => (COULOMB * z * CHARGE * (CHARGE - layer(CHARGE, k))) / (x * 1e-9) / (BOLTZMANN * T) - 1, 1e-3, 1e3),
        });
      }
      if (kind === 1) {
        const f = r.pick([60, 80, 90, 100, 120, 150, 180, 200, 240, 300]), m = r.pick([0.5, 2, 3, 0.25]), n = r.pick([1, 2, 3]), v = (f * n) / (k * m * m), closer = m < 1;
        return sum(r, {
          q: `Two charged balls in air repel each other with a force of ${f} µN. ${who} puts them into ${liquid} (κ = ${k}) ${closer ? (m === 0.5 ? "at half the distance" : "at a quarter of the distance") : `${m === 2 ? "twice" : "three times"} as far apart`}${n === 1 ? "" : `, and gives one of them ${n === 2 ? "twice" : "three times"} its charge`}. What is the force now?`,
          unit: "µN", v, why: `The liquid divides the force by ${k}, and the distance ${closer ? "multiplies" : "divides"} it by ${num(closer ? 1 / (m * m) : m * m)}${n === 1 ? "" : `. The charge multiplies it by ${n}`}. That makes ${num(v)} µN.`,
          miss: [
            [(f * n) / (k * m), "grows-evenly", "You assumed the force changes evenly with the distance. It goes with one over the square.", `Factor ${num(1 / m)} for the distance: ${num((f * n) / (k * m))} µN`],
            [(f * n) / (m * m), "nothing-happens", "You left out the liquid. It hides most of each charge and makes the force κ times weaker.", `${num((f * n) / (m * m))} µN`],
            [v / k, "two-cloaks", "You divided by κ twice. A ball's own cloak doesn't change the force on it.", `${num(v / k)} µN`],
            [(f * n * m * m) / k, "upside-down", closer ? "Closer together they repel more strongly, not more weakly." : "Farther apart they repel more weakly, not more strongly.", `${num((f * n * m * m) / k)} µN`],
          ],
          hint: "Change one thing at a time: first the liquid, then the distance (which gets squared), then the charge.",
          sol: [`First put them into the liquid at the same distance: ${f} / ${k} = ${num(f / k)} µN.`, `Next, the distance. The force goes with 1/r², so it gets ${closer ? `${num(1 / m)} × ${num(1 / m)} = ${num(1 / (m * m))} times stronger` : `${m} × ${m} = ${num(m * m)} times weaker`}: ${num(f / (k * m * m))} µN.`, ...(n === 1 ? ["The charges didn't change, so that's the answer."] : [`Last, the charge. With ${n} times as much on one ball, the force is ${n} times as strong: ${num(v)} µN.`])],
          sense: v > f ? `${1 / (m * m) > k ? "The short distance wins" : "The short distance and the larger charge together win"} out over the liquid here.` : "Overall it's weaker than it was in air.",
          proof: () => { const q = Math.sqrt((f * 1e-6 * 0.01) / COULOMB), work = (x: number) => (COULOMB * q * n * felt(q)) / x; return -slope(work, 0.1 * m, 1e-6) * 1e6; },
        });
      }
      const R = r.pick([0.5, 1, 1.5, 2, 3, 5, 10]), V = r.pick(k > 10 ? [10, 20, 50, 100, 200] : [100, 200, 500, 1000, 2000, 5000]), v = ((k * (R / 100) * V) / COULOMB) * 1e9;
      return sum(r, {
        q: `A metal ball with a radius of ${R} cm hangs in a large tank of ${liquid} (κ = ${k}). A thin wire keeps it at ${num(V)} V, measured from far away. How many nC are on the ball? Use 1 / (4 π ε₀) = 8.99 × 10⁹.`,
        unit: "nC", v, why: `In air the ball would need R V / (8.99 × 10⁹) = ${num(v / k)} nC. In the liquid the same charge makes ${k} times less voltage, so it takes ${k} times as much charge: ${num(v)} nC.`,
        miss: [
          [v / k, "nothing-happens", "That's the charge in air. In the liquid a cloak hides most of it, so it takes more for the same voltage.", `${num(R / 100)} × ${num(V)} / (8.99 × 10⁹) = ${num(v / k)} × 10⁻⁹ C`],
          [v / k / k, "wrong-thing-fixed", "You divided by κ. That would be right for the voltage if the charge were fixed, but here the wire holds the voltage.", `${num(v / k)} / ${k} = ${num(v / k / k)} nC`],
          [(v * (k - 1)) / k, "stopped-early", "That's the charge in the cloak around the ball. The ball itself has a bit more.", `${num(v)} × (1 − 1/${k}) = ${num((v * (k - 1)) / k)} nC`],
          [v * 100, "powers-of-ten", "You used the radius in centimeters, but it has to be in meters.", `${R} × ${num(V)} × ${k} / (8.99 × 10⁹) = ${num(v * 100)} × 10⁻⁹ C`],
        ],
        hint: "How much charge would the ball need for this voltage in air? And what does the liquid do to the voltage of a given charge?",
        sol: [`In air, a ball with charge Q has the voltage Q × 8.99 × 10⁹ / R. For ${num(V)} V, that takes ${num(R / 100)} × ${num(V)} / (8.99 × 10⁹) = ${num(v / k)} × 10⁻⁹ C.`, `In the liquid, the cloak hides all but 1/${k} of the charge, so the same charge makes ${k} times less voltage.`, "But the wire holds the voltage, so charge flows onto the ball until enough of it is left uncovered.", `That takes ${k} × ${num(v / k)} = ${num(v)} nC.`],
        sense: "It's the filled capacitor all over again, with a single ball instead of two plates.",
        proof: () => solve((q) => (COULOMB * felt(q)) / (R / 100) - V, 0, 1e-3) * 1e9,
      });
    },
  },
  {
    id: "energy-and-pull", name: "The energy and the pull that comes from it",
    spot: "A slab or a liquid gets pulled into a capacitor, or you want the stored energy, what the battery pays, or the work it takes to pull a filling out.",
    teach: [
      "Think of it like running a shop. The battery is the customer who pays. The capacitor is the savings account, and the pull on the slab is the worker who has to get paid too. All the money that comes in has to end up in one of those two places.",
      "At a fixed voltage V, let the slab move in a little, so the capacitance grows by ΔC. The battery sends the charge V ΔC and pays V joules for each coulomb, which makes V² ΔC. But the stored energy goes up by only ½ V² ΔC. So the other half went to the worker: F Δx = ½ V² ΔC.",
      "That means you can find the pull without knowing anything about the field at the edge of the plates. All you need is how much the capacitance grows for each meter the slab moves in. For a slab as wide as the plates, that's (κ − 1) ε₀ × width / gap, because each new strip of slab replaces a strip of air.",
      "Without a battery, no money comes in. The worker gets paid out of savings, so the stored energy drops. The pull still follows the same formula, with whatever voltage there is at that moment.",
    ],
    see: {
      demo: { plot: "slabpull" },
      guess: "The plates are charged to 1,000 volts and disconnected. The slab has κ = 3, and at the start it gets pulled in with 0.89 mN. How hard is it pulled when it's halfway in, at 10 cm? Make a guess, then move the distance slider.",
      saw: "Only 0.22 mN, a quarter as hard. With half of the gap filled, the capacitance has doubled, so the voltage has dropped to 500 V, and the pull goes with the square of the voltage. If a battery had held the plates at 1,000 volts, the pull would have stayed at 0.89 mN.",
    },
    plan: [
      "Is a battery connected? Then V is fixed and the battery pays. If not, Q is fixed and the stored energy pays.",
      "Find how the capacitance changes: ΔC for each meter, in farads per meter.",
      "The pull is ½ V² times that, using the voltage at this moment.",
      "For work and energy, compare before and after. Use ½ C V², or ½ Q² / C if the charge is stuck.",
      "Check that what's paid equals what's stored plus the work.",
    ],
    say: {
      ask: "With a battery connected, the stored energy goes up as the slab gets pulled in. But aren't things supposed to be pulled toward lower energy?",
      points: ["The battery supplies energy too, so it has to be counted", "It pays V² ΔC", "Half of that goes into the capacitor", "The other half pulls the slab in"],
      model: "It only looks wrong if you forget the battery. While the slab goes in, the battery has to send more charge, and it pays twice what the capacitor gains. Half of that gets stored, and the other half does the work of pulling the slab. If I count the battery's energy along with the rest, the total does go down when the slab moves in.",
    },
    step: "Work one through: how hard is the pull?",
    before: { lesson: "electric-energy", what: "why a charged capacitor stores ½ C V², and how you can find a force from the energy" },
    make: (r, level): Made | null => {
      const [stuff, k] = r.pick(STUFF), who = r.pick(PEOPLE);
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const V = r.pick([500, 800, 1000, 1500, 2000, 2500, 3000, 4000, 5000]), c = r.pick([2, 4, 5, 8, 10, 12, 15, 20, 25, 30]), v = 0.5 * V * V * c * 1e-10 * 1000, story = r.pick([`For each centimeter that a slab of ${stuff} slides in`, "For each centimeter that a plastic sheet slides in", "For each centimeter that oil rises between them", "For each centimeter that a glass plate gets pulled in"]);
          if (v < 0.02) return null;
          return sum(r, {
            q: `Two plates are held at ${num(V)} V. ${story}, their capacitance grows by ${c} pF (1 pF is 10⁻¹² farad). How strong is the pull, in millinewtons?`,
            unit: "mN", v, why: `The capacitance grows by ${num(c * 100)} pF for each meter, so F = ½ × ${num(V)}² × ${num(c * 1e-10)} = ${num(v / 1000)} N.`,
            miss: [
              [2 * v, "half-forgotten", "Half of what the battery pays gets stored. Only the other half pulls.", `${num(V)}² × ${num(c * 1e-10)} = ${num(v / 500)} N`],
              [v / 100, "powers-of-ten", "You used the growth for each centimeter. For each meter it's 100 times as much.", `½ × ${num(V)}² × ${num(c * 1e-12)} = ${num(v / 1e5)} N`],
              [v / 1000, "powers-of-ten", "That's in newtons, and one newton is 1,000 mN.", `${num(v / 1000)} N`],
              [v / V, "grows-evenly", "The voltage counts twice, because it sets both how much charge flows and how much energy each coulomb brings.", `½ × ${num(V)} × ${num(c * 1e-10)} = ${num(v / V / 1000)}`],
            ],
            hint: "F = ½ V² times the growth of C for each meter. So first change the growth for a centimeter into the growth for a meter.",
            sol: [`${c} pF for each centimeter is ${num(c * 100)} pF for each meter, or ${num(c * 1e-10)} farad per meter.`, `The pull is half the voltage squared times this growth: ½ × ${num(V)}² × ${num(c * 1e-10)} = ${num(v / 1000)} N.`, `That's ${num(v)} mN.`],
            sense: `That's about the weight of ${weight(v)}. Pulls like this are small but easy to measure.`,
            // Let the slab move a tenth of a millimeter and settle the accounts: what the battery pays, less what is stored.
            proof: () => { const step = 1e-4, more = c * 1e-10 * step, C = 1e-10; return ((V * ((C + more) * V - C * V) - 0.5 * ((C + more) - C) * V * V) / step) * 1000; },
          });
        }
        if (kind === 1) {
          const pay = r.pick([2, 4, 6, 8, 10, 12, 16, 20, 24, 30, 36, 40, 50, 60, 80, 100]), V = r.pick([500, 1000, 1500, 2000, 3000]), ask = r.pick(["work", "store"] as const);
          return sum(r, {
            q: `Two plates stay connected to a ${num(V)} V supply while a slab of ${stuff} is slowly pulled in. In that time, the supply gives ${pay} µJ of energy. ${ask === "work" ? "How much of it does the work of pulling the slab in?" : "By how much does the energy stored between the plates grow?"}`,
            unit: "µJ", v: pay / 2, why: `The supply pays V² ΔC. Of that, ½ V² ΔC gets stored, and the other half pulls the slab. Each half is ${num(pay / 2)} µJ.`,
            miss: [
              [pay, "half-forgotten", ask === "work" ? "Then there'd be nothing left to store. But the capacitance has grown at the same voltage, so more energy is stored now." : "Then there'd be nothing left for the slab. But it got pulled in, and that takes work.", `All ${pay} µJ`],
              [pay * 2, "upside-down", "You can't get more out than the supply paid in. Take half, not double.", `2 × ${pay} = ${pay * 2} µJ`],
              [pay / k, "wrong-thing-fixed", `κ tells you how charge and voltage change. How the payment gets split doesn't depend on it.`, `${pay} / ${k} = ${num(pay / k)} µJ`],
            ],
            hint: "The supply pays V² ΔC. How much more is ½ C V² afterward?",
            sol: ["The plates take in the extra charge V ΔC, and the supply pays V for each coulomb, which makes V² ΔC in all.", "The stored energy ½ C V² grows by only ½ V² ΔC.", `The other half does the work on the slab, so each half is ${pay} / 2 = ${num(pay / 2)} µJ.`],
            sense: "The two halves add up to what the supply gave, so nothing is lost.",
            proof: () => { const dC = (pay * 1e-6) / V ** 2, n = 1000; let store = 0; for (let i = 0; i < n; i++) store += 0.5 * V * V * (dC / n); return (ask === "store" ? store : pay * 1e-6 - store) * 1e6; },
          });
        }
        const U = r.pick([2, 3, 4, 5, 6, 8, 10, 15, 20, 30, 50]), stays = r.chance(0.5), v = stays ? k * U : U / k;
        return sum(r, {
          q: `An empty capacitor stores ${U} µJ. ${stays ? "It stays connected to its battery" : "It's disconnected from the battery"} while ${who} fills the gap with ${stuff} (κ = ${k}). How much energy does it store then?`,
          unit: "µJ", v, why: stays ? `The voltage stays the same and C is ${k} times larger, so ½ C V² is ${k} times larger: ${num(v)} µJ.` : `The charge stays the same and C is ${k} times larger, so ½ Q² / C is ${k} times smaller: ${num(v)} µJ.`,
          miss: [
            [stays ? U / k : U * k, "wrong-thing-fixed", stays ? "That's right for plates that are disconnected. Here the battery holds the voltage and sends more charge." : "That's right with a battery, which holds the voltage. Here the charge is stuck, and the voltage drops.", stays ? `${U} / ${k} = ${num(U / k)} µJ` : `${k} × ${U} = ${num(k * U)} µJ`],
            [U, "nothing-happens", `The ${stuff} is neutral, but its layers weaken the field, so ${stays ? "more charge flows in" : "the voltage drops"}.`, `Still ${U} µJ`],
            [stays ? (k - 1) * U : U - U / k, "stopped-early", stays ? "That's how much was added. What was there before is still there." : "That's how much is gone, as work on the filling. The rest is still stored.", stays ? `(${k} − 1) × ${U} = ${num((k - 1) * U)} µJ` : `${U} − ${num(U / k)} = ${num(U - U / k)} µJ`],
          ],
          hint: stays ? "V stays the same, so use ½ C V²." : "Q stays the same, so use ½ Q² / C.",
          sol: [stays ? "The battery holds the voltage, so use ½ C V²." : "The plates are disconnected, so the charge is stuck. Use ½ Q² / C.", `The filling makes C ${k} times as large.`, stays ? `So the energy is ${k} × ${U} = ${num(v)} µJ.` : `So the energy is ${U} / ${k} = ${num(v)} µJ.`],
          sense: stays ? "The extra energy came from the battery." : "The missing energy went into pulling the filling in.",
          // Half the charge times the voltage, each one followed through the change.
          proof: () => { const free = stays ? solve((q) => q - layer(q, k) - 1, 1, 50) : 1, volts = stays ? 1 : left(k); return U * free * volts; },
        });
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const W = r.pick([5, 8, 10, 15, 20, 25, 30, 40]), d = r.pick([1, 2, 3, 4, 5]), V = r.pick([500, 1000, 1500, 2000, 3000, 4000, 5000, 6000, 8000]), grow = ((k - 1) * EPSILON * (W / 100)) / (d / 1000), v = 0.5 * V * V * grow * 1000;
          if (V / d > 2500 || v < 0.05) return null;
          return sum(r, {
            q: `Two plates, ${W} cm wide and ${d} mm apart, are held at ${num(V)} V. A slab of ${stuff} (κ = ${k}), as wide as the plates and as thick as the gap, has just started to slide in. How hard is it pulled, in millinewtons?`,
            unit: "mN", v, why: `ΔC / Δx = (κ − 1) ε₀ W / d = ${num(grow, 4)} farad per meter, and F = ½ × ${num(V)}² × ${num(grow, 4)} = ${num(v / 1000)} N.`,
            miss: [
              [(v * k) / (k - 1), "chi-for-kappa", "You used κ. But each strip of slab replaces a strip of air, which had some capacitance of its own, so you gain only κ − 1.", `½ × ${num(V)}² × ${num((grow * k) / (k - 1), 4)} = ${num((v * k) / (k - 1) / 1000)} N`],
              [2 * v, "half-forgotten", "Half of what the battery pays gets stored and doesn't go into the pull.", `${num(V)}² × ${num(grow, 4)} = ${num(v / 500)} N`],
              [v / V, "grows-evenly", "The voltage has to be squared, because it sets both how much charge flows and how much energy each coulomb brings.", `½ × ${num(V)} × ${num(grow, 4)} = ${num(v / V / 1000)}`],
              [v * 100, "powers-of-ten", "You used the width in centimeters, but it has to be in meters.", `W = ${W} instead of ${num(W / 100)}`],
            ],
            hint: "How much does the capacitance grow for each meter of slab? As a strip of slab moves in, a strip of air goes away.",
            sol: [`When the slab moves in by Δx, a strip of area W Δx gets filled. That adds κ ε₀ W Δx / d, and takes away the ε₀ W Δx / d that the air had.`, `ΔC / Δx = (κ − 1) ε₀ W / d = ${num(k - 1)} × 8.85 × 10⁻¹² × ${num(W / 100)} / ${br(d / 1000)} = ${num(grow, 4)} farad per meter.`, `F = ½ V² ΔC / Δx = ½ × ${num(V)}² × ${num(grow, 4)} = ${num(v / 1000)} N, or ${num(v)} mN.`],
            sense: `That's about the weight of ${weight(v)}. The length of the plates doesn't matter.`,
            proof: () => { const L = 0.3, C = (x: number) => area((s) => (EPSILON * (W / 100)) / (d / 1000) / (s < x ? left(k) : 1), 0, L, 3000), a = 0.1, b = 0.2; return ((0.5 * V * V * (C(b) - C(a))) / (b - a)) * 1000; },
          });
        }
        if (kind === 1) {
          const E = r.pick([0.5, 1, 2, 3, 4, 5, 6, 8, 10]), space = 0.5 * EPSILON * E * E * 1e12, all = k * space, ask = r.pick(["all", "atoms"] as const), v = ask === "all" ? all : all - space;
          return sum(r, {
            q: `A sheet of ${stuff} (κ = ${k}) is between two plates, and the field in it is ${num(E)} million volts per meter. ${ask === "all" ? "How many joules are stored in each cubic meter of the sheet?" : "How many joules are in the stretched atoms of each cubic meter, not counting the field itself?"}`,
            unit: "J", v, why: ask === "all" ? `½ κ ε₀ E² = ½ × ${k} × 8.85 × 10⁻¹² × (${num(E)} × 10⁶)² = ${num(v, 4)} J.` : `The field holds ½ ε₀ E² = ${num(space, 4)} J, and the atoms hold κ − 1 = ${num(k - 1)} times that: ${num(v, 4)} J.`,
            miss: [
              [ask === "all" ? all - space : all, "chi-for-kappa", ask === "all" ? "You used κ − 1, which gives only the part in the stretched atoms. The field itself holds some too." : "You used κ, which counts the field's part as well. For the atoms the factor is κ − 1.", `½ × ${ask === "all" ? num(k - 1) : k} × 8.85 × ${num(E * E)} = ${num(ask === "all" ? all - space : all, 4)}`],
              [space, ask === "all" ? "nothing-happens" : "stopped-early", ask === "all" ? "That's what empty space would hold with this field. The stretched atoms hold energy too." : "That's the part in the field. The atoms hold the rest.", `½ × 8.85 × ${num(E * E)} = ${num(space, 4)} J`],
              [2 * v, "half-forgotten", "The field, and the pull on each spring, started at zero and grew. So on average only half of the full force did the work.", `2 × ${num(v, 4)} = ${num(2 * v, 4)} J`],
              [v / E, "grows-evenly", "The field counts twice, so it has to be squared.", `${num(E)} used once: ${num(v / E)}`],
            ],
            hint: "Empty space with this field holds ½ ε₀ E². The filled gap holds κ times that. So where's the rest?",
            sol: [`Empty space with this field would hold ½ ε₀ E² = ½ × 8.85 × 10⁻¹² × ${num(E * E)} × 10¹² = ${num(space, 4)} J in each cubic meter.`, `The filled gap holds κ times that: ${k} × ${num(space, 4)} = ${num(all, 4)} J.`, ask === "all" ? `Of that, ${num(space, 4)} J are in the field and ${num(all - space, 4)} J are in the stretched atoms.` : `Subtract the field's own part, and ${num(all, 4)} − ${num(space, 4)} = ${num(v, 4)} J are in the stretched atoms.`],
            sense: `A liter holds a thousandth of that. ${all > 1000 ? "For comparison, lifting a small apple by one meter takes about 1 J." : "That's less than the 1 J or so it takes to lift a small apple by a meter."}`,
            // Charge it up in small steps: the work for each cubic meter is the field times the added charge on the plates.
            proof: () => area((e) => { const per = EPSILON / left(k); return (ask === "all" ? per : per - EPSILON) * e; }, 0, E * 1e6),
          });
        }
        const C = r.pick([20, 50, 80, 100, 150, 200, 300, 400, 500]), V = r.pick([500, 1000, 1500, 2000, 3000, 4000]), v = 0.5 * (k - 1) * C * 1e-12 * V * V * 1e6;
        if (v < 1) return null;
        return sum(r, {
          q: `An empty capacitor of ${C} pF is held at ${num(V)} V by a power supply. A slab of ${stuff} (κ = ${k}) that just fits gets pulled in until it fills the gap. How much work do the plates do on the slab, in µJ?`,
          unit: "µJ", v, why: `The capacitance grows by (κ − 1) C = ${num((k - 1) * C)} pF. The work is ½ V² ΔC = ${num(v)} × 10⁻⁶ J.`,
          miss: [
            [2 * v, "half-forgotten", "That's what the supply pays, but half of it gets stored between the plates.", `${num(V)}² × ${num((k - 1) * C)} × 10⁻¹² = ${num(2 * v * 1e-6)} J`],
            [(v * k) / (k - 1), "stopped-early", "That's the energy stored at the end, ½ κ C V². The question is about the work on the slab.", `½ × ${num(k * C)} × 10⁻¹² × ${num(V)}² = ${num(((v * k) / (k - 1)) * 1e-6)} J`],
            [v / k, "wrong-thing-fixed", "That would be the work if the plates were disconnected and the voltage could drop. Here the supply holds it.", `${num(v)} / ${k} = ${num(v / k)} µJ`],
            [v / (k - 1), "stopped-early", "That's what the empty plates stored before. The work goes with the growth of C.", `½ × ${C} × 10⁻¹² × ${num(V)}² = ${num((v / (k - 1)) * 1e-6)} J`],
          ],
          hint: "How much does the capacitance grow in all? The pull does ½ V² ΔC of work.",
          sol: [`The capacitance goes from ${C} pF to ${k} × ${C} = ${num(k * C)} pF, so it grows by ${num((k - 1) * C)} pF.`, `The supply pays V² ΔC = ${num(2 * v)} µJ.`, `The stored energy grows by half of that, and the other half is the work on the slab: ${num(v)} µJ.`],
          sense: "If nothing holds the slab back, this work turns into motion. The slab shoots in and swings out the other side.",
          proof: () => { let work = 0; const n = 500; for (let i = 0; i < n; i++) { const a = C * (1 + ((k - 1) * i) / n), b = C * (1 + ((k - 1) * (i + 1)) / n); work += V * (b - a) * V - 0.5 * V * V * (b - a); } return work * 1e-6; },
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [oil, ko, rho] = r.pick([["transformer oil", 2.2, 880], ["silicone oil", 2.7, 960], ["olive oil", 3, 910], ["castor oil", 4.5, 960]] as const), d = r.pick([1, 1.5, 2, 2.5, 3, 4]), V = r.pick([1500, 2000, 2500, 3000, 4000, 5000, 6000, 7000, 8000]), v = (((ko - 1) * EPSILON * V * V) / (2 * rho * g * (d / 1000) ** 2)) * 1000;
        if (V / d > 2800 || v < 0.3) return null;
        return sum(r, {
          q: `Two wide plates, ${d} mm apart, stand upright with their lower edges in ${oil} (κ = ${ko}, ${rho} kg in each cubic meter). Someone switches on a supply of ${num(V)} V. How many millimeters does the oil rise between the plates?`,
          unit: "mm", v, why: `The pull ½ V² (κ − 1) ε₀ W / d has to hold up the weight ρ g W d h. The width cancels, and h = (κ − 1) ε₀ V² / (2 ρ g d²) = ${num(v / 1000)} m.`,
          miss: [
            [2 * v, "half-forgotten", "The pull is half of V² ΔC / Δx. The other half of what the supply pays gets stored.", `${num(2 * v)} mm`],
            [(v * ko) / (ko - 1), "chi-for-kappa", "You used κ. But the oil replaces air, so you gain only κ − 1.", `${ko} instead of ${num(ko - 1)}: ${num((v * ko) / (ko - 1))} mm`],
            [v * d, "part-left-out", "The gap counts twice. A narrower gap makes the pull stronger, and it also leaves less oil to hold up.", `d used once: ${num(v * d)}`],
          ],
          hint: "The oil rises until its weight equals the pull ½ V² ΔC / Δx. How much oil is there between plates of width W, up to the height h?",
          sol: [`The upward pull is ½ V² (κ − 1) ε₀ W / d, just like for a slab.`, `The raised oil has a volume of W d h, so it weighs ρ g W d h.`, "Set the two equal. The width W cancels, and h = (κ − 1) ε₀ V² / (2 ρ g d²).", `With the numbers, that's ${num(ko - 1)} × 8.85 × 10⁻¹² × ${num(V)}² / (2 × ${rho} × 9.8 × ${num(d / 1000)}²) = ${num(v / 1000)} m, or ${num(v)} mm.`],
          sense: "This works as long as the top of the oil stays between the plates, far from their upper edge. People used to measure κ of liquids this way.",
          // Where is the energy of plates, supply and lifted oil the lowest?
          proof: () => { const E = (h: number) => 0.5 * rho * g * (d / 1000) * h * h - (0.5 * V * V * (ko - 1) * EPSILON * h) / (d / 1000); return solve((h) => slope(E, h, 1e-6), 1e-6, 1) * 1000; },
        });
      }
      if (kind === 1) {
        const C = r.pick([0.2, 0.5, 1, 2, 3, 4, 5]), V = r.pick([100, 200, 300, 400, 500, 1000]), U = 0.5 * C * 1e-9 * V * V * 1e6, v = (k - 1) * U;
        if (v < 1) return null;
        return sum(r, {
          q: `A capacitor filled with ${stuff} (κ = ${k}) has a capacitance of ${C} nF. It's charged to ${num(V)} V and disconnected from everything. How much work, in µJ, does it take to pull the filling out?`,
          unit: "µJ", v, why: `It stores ½ C V² = ${num(U)} µJ. Without the filling, the same charge stores ${k} times that. The difference, ${num(v)} µJ, has to come from whoever pulls.`,
          miss: [
            [k * U, "stopped-early", "That's the energy at the end, but part of it was already there at the start.", `${k} × ${num(U)} = ${num(k * U)} µJ`],
            [U * (1 - 1 / k), "wrong-thing-fixed", "That would be the work if a battery held the voltage. Here the charge is stuck, and the voltage goes up as you pull.", `${num(U)} × (1 − 1/${k}) = ${num(U * (1 - 1 / k))} µJ`],
            [U, "part-left-out", "That's what's stored with the filling in. You also need to know what's stored without it.", `½ × ${C} × 10⁻⁹ × ${num(V)}² = ${num(U * 1e-6)} J`],
            [2 * v, "half-forgotten", "The stored energy is half of charge times voltage, both before and after.", `2 × ${num(v)} = ${num(2 * v)} µJ`],
          ],
          hint: "The charge stays the same, so compare ½ Q² / C with and without the filling.",
          sol: [`With the filling, it stores ½ C V² = ½ × ${C} × 10⁻⁹ × ${num(V)}² = ${num(U * 1e-6)} J, or ${num(U)} µJ.`, `The charge is stuck. Without the filling, C is ${k} times smaller, so ½ Q² / C is ${k} times larger: ${num(k * U)} µJ.`, "Nothing else supplies any energy, so the difference is the work you do by pulling.", `${num(k * U)} − ${num(U)} = ${num(v)} µJ.`],
          sense: `The voltage climbs to ${num(k * V)} V along the way. All the energy you put in is still there, in a stronger field.`,
          proof: () => { const Q = C * 1e-9 * V, empty = (C * 1e-9) / k; return area((f) => { const c = (x: number) => empty * (1 + (k - 1) * (1 - x)); return slope((x) => (0.5 * Q * Q) / c(x), f, 1e-6); }, 0, 1) * 1e6; },
        });
      }
      const L = r.pick([10, 20, 30, 40]), part = r.pick([0.25, 0.5, 0.75]), W = r.pick([10, 15, 20, 30]), d = r.pick([1, 2, 3, 4]), V = r.pick([1000, 2000, 3000, 4000, 5000, 6000]), gain = 1 + (k - 1) * part, grow = ((k - 1) * EPSILON * (W / 100)) / (d / 1000), first = 0.5 * V * V * grow * 1000, v = first / gain ** 2;
      if (V / d > 2500 || v < 0.03) return null;
      return sum(r, {
        q: `Plates ${L} cm long and ${W} cm wide, ${d} mm apart, are charged to ${num(V)} V and disconnected. A slab of ${stuff} (κ = ${k}) that fits the gap slides in along the length. How hard is it pulled, in millinewtons, when ${num(L * part)} cm of it are inside?`,
        unit: "mN", v, why: `By then the capacitance is ${num(gain)} times as large, so only ${num(V / gain, 4)} V are left. That gives F = ½ × ${num(V / gain, 4)}² × ${num(grow, 4)} = ${num(v / 1000)} N.`,
        miss: [
          [first, "wrong-thing-fixed", `You used the ${num(V)} V from the start, but there's no battery to hold them. The voltage drops as the slab goes in.`, `½ × ${num(V)}² × ${num(grow, 4)} = ${num(first / 1000)} N`],
          [first / gain, "grows-evenly", "You let the pull drop just like the voltage, but it goes with the square of the voltage.", `${num(first, 4)} / ${br(gain)} = ${num(first / gain)} mN`],
          [2 * v, "half-forgotten", "You left out the ½. The pull is half the voltage squared times the growth of C.", `${num(V / gain, 4)}² × ${num(grow, 4)} = ${num(v / 500)} N`],
          [first / (k * k), "part-left-out", `You used the voltage for a full gap, but only ${num(L * part)} of the ${L} cm are filled.`, `${num(V)} / ${k} = ${num(V / k)} V`],
        ],
        hint: "First find the voltage at this moment. The charge is stuck, and the capacitance has grown. Then use F = ½ V² ΔC / Δx.",
        sol: [`With ${num(part)} of the length filled, the capacitance is ${num(1 - part)} + ${num(part)} × ${k} = ${num(gain)} times as large as with empty plates.`, `The charge is stuck, so the voltage has dropped to ${num(V)} / ${br(gain)} = ${num(V / gain, 4)} V.`, `C grows by (κ − 1) ε₀ W / d = ${num(grow, 4)} farad per meter, and that's the same wherever the slab is.`, `F = ½ × ${num(V / gain, 4)}² × ${num(grow, 4)} = ${num(v / 1000)} N, or ${num(v)} mN.`],
        sense: `At the start it was ${num(first)} mN. The pull gets weaker on the way in, just like in the lesson's graph.`,
        // The energy that is left in the plates, and how fast it falls with the way.
        proof: () => { const C0 = (EPSILON * (W / 100) * (L / 100)) / (d / 1000), Q = C0 * V, U = (x: number) => (0.5 * Q * Q) / (C0 * (1 + ((k - 1) * x) / (L / 100))); return -slope(U, (part * L) / 100, 1e-6) * 1000; },
      });
    },
  },
  {
    id: "neutral-drawn-in", name: "Why neutral things get pulled in", concept: true,
    spot: "Something neutral, like a slab, a speck of dust or a crumb of paper, is near charges or in a field, and you want to know if it moves and which way.",
    teach: [
      "Hold a steel paper clip near a fridge magnet and it jumps to the magnet, even though the clip isn't a magnet itself. If you turn the magnet around so its other end faces the clip, the clip jumps to it again. The clip becomes a magnet for as long as the other one is near, and it always lines up so that it's attracted.",
      "It's the same with charges. Bring a minus rod near a neutral crumb, and in every atom the plus shifts a little toward the rod and the minus a little away. Now the near side is plus and the far side is minus, and since the field is stronger on the near side, that pull wins. With a plus rod both signs change, so it's a pull again.",
      "But the two sides have to feel different fields. In an even field, between two wide plates, both ends get pulled equally hard, one toward each plate, and nothing is left over. So look for places where the field changes from point to point, like the edge of the plates, the tip of a needle or the teeth of a comb.",
      "In numbers, the shift grows with E, and the leftover pull grows with how fast E changes. So the pull goes with E times its change, which is half the change of E². It always points to where the field is stronger, whatever its sign.",
    ],
    see: {
      demo: { plot: "slabpull" },
      guess: "Things get pulled toward lower energy. Set κ to 1, then to 2, then to 8, and watch which way the curve slopes. Is there any κ for which the slab would get pushed out?",
      saw: "At κ = 1 the curve is flat, because a slab of empty space feels nothing. For every κ above 1 it goes down all the way in, and the larger κ is, the more steeply it starts. No insulator has a κ below 1, so in air a slab never gets pushed out.",
    },
    plan: [
      "Ask which way plus and minus shift inside the neutral thing. The opposite kind always ends up nearer.",
      "Ask if the field is stronger at one end than at the other. If it isn't, there's no pull.",
      "If it is, the thing gets pulled to where the field is stronger.",
      "Changing the sign of the charges changes nothing, because the shift reverses too.",
      "In a liquid, compare the two. The one with the larger κ wins the place where the field is strong.",
    ],
    say: {
      ask: "Why does dust collect on a charged screen, when the dust itself is neutral?",
      points: ["The field pulls plus and minus in each grain slightly apart", "The end nearer the screen has the opposite sign", "The field is stronger close to the screen, at edges and points, so the near end gets pulled harder", "It works whichever sign the screen has"],
      model: "When a grain comes near, the charges in it shift a little. The end facing the screen gets the opposite sign and is pulled, and the far end is pushed. Wherever the field gets stronger toward the screen, the near end feels more of it, so the pull wins. If the screen had the other sign, the two ends of the grain would trade places, and it would still get pulled.",
    },
    step: "A speck in an uneven field",
    before: { lesson: "dipoles", what: "how a neutral piece of paper gets two ends and is pulled by a comb" },
    make: fromCases({
      1: [
        (r) => {
          const [rod, one, other] = r.pick([["A plastic comb with minus charge", "minus", "plus"], ["A glass rod with plus charge", "plus", "minus"], ["A rubbed balloon with minus charge", "minus", "plus"], ["A plastic ruler with minus charge", "minus", "plus"]] as const), bits = r.pick(["crumbs of paper", "bits of cork", "grains of pepper", "flakes of dry tea"]);
          return {
            question: `${rod} picks up neutral ${bits}. What would the same thing do with ${other} charge?`,
            right: ["Pick them up just the same", "The shift in each bit reverses along with the charge, so the near side is again the opposite kind."],
            wrong: [
              ["Push them away", `The ${bits} have no fixed sign. With ${other} nearby, it's their ${one} that shifts closer, and that gets pulled.`, "sign-decides"],
              [`Nothing, because they react only to ${one}`, "They have equal amounts of plus and minus, and one of the two always shifts closer.", "sign-decides"],
            ],
            solution: [`Near ${one}, the ${other} in each bit shifts closer to it. So the near side gets pulled and the far side pushed, and the near side feels the stronger force.`, `Near ${other}, it's the ${one} that shifts closer.`, "Either way the near side is the opposite kind, so the bits always get pulled."],
            sense: "The force goes with E², and a square doesn't care about signs.",
            because: `Imagine swapping every plus and every minus, in the thing you hold and in the ${bits}. All the forces between charges stay the same, and what was neutral is still neutral. So they still have to get picked up.`,
          };
        },
        (r) => {
          const [sheet, held] = r.pick([["A sheet of plastic", "at the edge of two charged plates"], ["A thin glass plate", "at the edge of a charged capacitor"], ["A strip of mica", "with one end just between two charged plates"], ["A slab of wax", "at the opening between two charged plates"]] as const);
          return {
            question: `${sheet} is held ${held} and let go. It can slide without friction. What happens?`,
            right: ["It gets pulled in between the plates", "Next to each plate there's shifted charge of the opposite kind, and it feels more force than the charge farther away."],
            wrong: [
              ["It gets pushed out", "The shifted charge nearest each plate is always the kind that's attracted to it.", "sign-decides"],
              ["It stays where it is, because it's neutral", "It has plus and minus in every atom. They shift, and in the uneven field at the edge there's a pull left over.", "nothing-happens"],
            ],
            solution: ["The field shifts plus toward the minus plate and minus toward the plus plate.", "So on both faces the nearer charge is the opposite kind, and each plate pulls more than it pushes.", "At the edge, the field gets stronger toward the inside, so the pull points inward."],
            sense: "The energy agrees. With the slab inside, the same charge makes a weaker field, so less energy is stored.",
            because: "Think of pulling it back out. Opposite charges are right next to each other then, on the plate and on the sheet, and you have to drag them apart. That takes work, so on its own the sheet goes the other way.",
          };
        },
        (r) => {
          const speck = r.pick(["speck of dust", "tiny bead of glass", "droplet of oil", "grain of flour"]), V = r.pick(["1,000", "5,000", "20,000"]);
          return {
            question: `A neutral ${speck} floats in the middle between two very wide plates with ${V} volts across them, where the field is even. Ignoring its weight, what does the field do to it?`,
            right: ["It pulls the two ends apart a little, but doesn't move it", "Both ends feel the same field, so the two pulls are equally hard and opposite."],
            wrong: [
              ["It moves it to the plus plate", "Its minus end does get pulled there, but its plus end gets pulled just as hard to the other plate.", "sign-decides"],
              ["It moves it quickly to one of the plates, because the field is strong", "The field is strong, but it's equally strong at both ends, so the two pulls cancel.", "strong-is-enough"],
              ["Nothing at all, because it's neutral", "It does get stretched. It just doesn't go anywhere.", "nothing-happens"],
            ],
            solution: ["The field shifts its plus one way and its minus the other, so now it has two ends.", "In an even field, both ends get pulled equally hard in opposite directions.", "There's no pull left over, so it stays where it is."],
            sense: `More volts wouldn't change that. Only an uneven field moves something neutral.`,
            because: "Its energy in the field is the same everywhere between the plates. If it can't lower its energy by moving, there's no force.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), wall = r.pick(["a painted wall", "a wooden door", "the ceiling", "a pane of glass"]);
          return {
            question: `${who} rubs a balloon on a sweater and holds it against ${wall}. It sticks. Did ${wall.replace(/^(a|the) .*/, "the surface")} have a charge before that?`,
            right: ["No, the balloon shifts charges in the surface, and that's enough", "The opposite kind ends up nearer to the balloon, so it feels more force than the kind that's farther away."],
            wrong: [
              ["Yes, the opposite charge of the balloon", "Then a balloon with the other sign would get pushed off. But a charged balloon sticks with either sign.", "sign-decides"],
              ["No, it sticks because rubbing warmed it up and made it soft", "If you warm it without charging it, it falls right down. What holds it is the shift of charge in the surface.", "nothing-happens"],
            ],
            solution: ["Rubbing gives the balloon a charge.", "In the neutral surface, the like charges shift a little away from it and the unlike ones a little closer.", "The closer ones win, so the balloon gets pulled against the surface."],
            sense: "In damp air the balloon loses its charge after a while, and then it falls.",
            because: "The balloon sticks to pretty much any wall in the house. It would be strange if they had all been charged beforehand, and all with the right sign.",
          };
        },
      ],
      2: [
        (r) => {
          const slab = r.pick(["plastic slab", "glass plate", "sheet of mica", "wax block"]), n = r.pick([50, 60]);
          const [change, why] = r.pick([["The wires to the plates are now swapped, so that plus and minus trade places", "one swap of signs"], [`The battery is now replaced by a supply whose voltage reverses ${n} times a second`, "every turn of the voltage"]] as const);
          return {
            question: `A ${slab} is being pulled in between two plates connected to a battery. ${change}. Which way does it get pulled now?`,
            right: ["Still inward", "The charge on the plates and the shift in the slab reverse together, so the two changes of sign cancel."],
            wrong: [
              [why === "one swap of signs" ? "Outward, because all the signs have reversed" : "In and out in turn, so on average nowhere", "All the signs did reverse, but so did the ones in the slab. So each plate still faces a layer of the opposite kind.", "sign-decides"],
              ["Nowhere, because the layers in the slab need time to build up", "The electrons follow in far less than a millionth of a second.", "nothing-happens"],
            ],
            solution: ["Next to the plus plate the slab has minus, so it gets pulled.", "When the plates change signs, the charges in the slab shift the other way.", "So each plate and the layer next to it are still opposite, and the slab still gets pulled in."],
            sense: "The formula has V² in it, and the square of a minus is a plus.",
            because: "Follow the energy. ½ V² ΔC doesn't depend on the sign of V, so moving in frees just as much energy as before.",
          };
        },
        (r) => {
          const [place, near] = r.pick([["the tip of a charged needle", "the tip"], ["a thin charged wire", "the wire"], ["a small charged ball", "the ball"], ["the sharp edge of a charged plate", "the edge"]] as const), sign = r.pick(["plus", "minus"]), speck = r.pick(["speck of dust", "grain of pollen", "tiny drop of oil", "crumb of cork"]);
          return {
            question: `A neutral ${speck} floats near ${place}. The charge there is ${sign}. Which way does the ${speck} get pulled?`,
            right: [`Toward ${near}`, `The field is strongest there, and the end nearer to ${near} is the opposite kind.`],
            wrong: [
              [`Away from ${near}`, `For that, the like charge would have to be in front. But the nearer end is always the opposite kind.`, "sign-decides"],
              // Field lines point toward a minus charge, so there this wrong thought would lead to the right place.
              ...(sign === "plus" ? [[`Along the field lines, which lead away from ${near}`, "A free plus charge gets pushed along the field lines. Something neutral goes to where the field is stronger, whichever way the lines point.", "sign-decides"]] as Case["wrong"] : []),
              ["Nowhere, because its two ends cancel", `In an even field they would. But near ${near} the field changes quickly, so the nearer end feels more.`, "nothing-happens"],
            ],
            solution: [`The field gets stronger toward ${near}.`, `The end facing ${near} gets the opposite sign and is pulled, and the far end is pushed.`, "The near end is in the stronger field, so the pull wins."],
            sense: "If the charge there had the other sign, the answer would be the same.",
            because: "The energy of the stretched speck gets lower as E² gets larger. So it moves to where E² is largest.",
          };
        },
        (r) => {
          const slab = r.pick(["A short glass block", "A small piece of plastic", "A short bar of wax"]), V = r.pick([1000, 2000, 5000]);
          return {
            question: `${slab} is between two very long plates at ${num(V)} volts, far from every edge and not touching either plate. Does it get pulled along the plates?`,
            right: ["No, not in either direction", "Far from the edges the field is even and goes straight across, so there's nothing left over along the plates."],
            wrong: [
              ["Yes, farther inward, like when it went in", "That pull came from the uneven field at the edge, and there isn't any here.", "strong-is-enough"],
              ["Yes, outward, because it wants to get back to where it was", "Nothing pulls it out. If it got to an edge, the uneven field there would even hold it back.", "upside-down"],
            ],
            solution: ["To pull on something neutral, a field has to change from one place to the next.", "Between long plates the field is the same everywhere, except near the edges.", "So here there's no force along the plates."],
            sense: "The energy agrees. Once it's all the way inside, sliding it along doesn't change the capacitance.",
            because: "Seen from the middle, left and right look exactly alike. So nothing could decide which way it should go.",
          };
        },
        (r) => {
          const k = r.pick([2, 3, 4, 5, 10]), what = r.pick(["a slab of plastic into a capacitor", "a glass plate in between two plates", "a grain of dust toward a charged wire"]);
          return {
            question: `A certain voltage pulls ${what}. Now the voltage is made ${k} times as high. How much stronger is the pull at the same place?`,
            right: [`${k * k} times`, `The charge is ${k} times as large, and so is the shift it causes. Both count, and ${k} × ${k} = ${k * k}.`],
            wrong: [
              [`${k} times`, `That counts only the charge. The shift in the neutral thing is ${k} times as large too.`, "grows-evenly", [`${k} times the voltage, ${k} times the pull`]],
              ["It stays the same, because the thing is still neutral", "It's still neutral, but its two ends are farther apart now, and the field that pulls on them is stronger.", "nothing-happens"],
              [`${2 * k} times`, `The two effects multiply, they don't add. It's ${k} × ${k}, not ${k} + ${k}.`, "grows-evenly", [`${k} + ${k} = ${2 * k}`]],
            ],
            solution: [`With ${k} times the voltage, the field is ${k} times as strong everywhere.`, `The stronger field shifts the charges ${k} times as far.`, `It also pulls ${k} times as hard on those shifted charges. Together that's ${k} × ${k} = ${k * k} times.`],
            sense: "In the formula, that's the V² in ½ V² ΔC / Δx.",
            because: `The stored energy ½ C V² is ${k * k} times as large wherever the neutral thing is. So the energy it can gain by moving, which gives the force, is ${k * k} times as large too.`,
          };
        },
      ],
      3: [
        (r) => {
          const [oil, near, the] = r.pick([["oil", "a charged needle", "the needle"], ["castor oil", "a thin charged wire", "the wire"], ["pure water", "a small charged ball", "the ball"], ["alcohol", "the edge of a charged plate", "the edge"]] as const);
          return {
            question: `A small air bubble floats in ${oil} close to ${near}. The ${oil.split(" ").pop()} has a larger κ than the air. Leaving out buoyancy, which way does the bubble get pushed?`,
            right: [`Away from ${the}, to where the field is weaker`, "The strong field pulls the liquid in harder than the air, so the liquid crowds the bubble out."],
            wrong: [
              [`Toward ${the}, like everything neutral`, "Everything neutral gets pulled there, but the liquid gets pulled harder. The one with the larger κ wins the spot.", "part-left-out"],
              ["Nowhere, because air has almost no charges that shift", "The bubble itself hardly reacts. But the liquid around it does, and it presses in toward the strong field.", "nothing-happens"],
            ],
            solution: [`Both the liquid and the air get pulled to where the field is strong, near ${the}.`, "The liquid has the larger κ, so it gets pulled harder.", "It moves in and pushes the bubble out to where the field is weaker."],
            sense: "A cork in water does the same thing with gravity. Gravity pulls it down, but it goes up anyway, because the water gets pulled down harder.",
            because: "Compare the energies. At a fixed voltage, everything together has the lowest energy when the filling with the larger κ is in the strong field. A bubble there takes up space that the liquid could use better.",
          };
        },
        (r) => {
          const [thing, n] = r.pick([["a tiny glass bead in water", "glass"], ["a living cell in water", "the cell"], ["a small plastic ball in water", "the plastic"]] as const);
          return {
            question: `Light is a field that reverses hundreds of trillions of times a second. A narrow laser beam shines on ${thing}. For light, ${n} has a slightly larger κ than water. What does the beam do to it?`,
            right: ["It pulls it to the brightest spot and holds it there", "The pull goes with E², so it doesn't matter that the field keeps reversing."],
            wrong: [
              ["It shakes it back and forth, and on average nothing happens", "A free charge would get shaken like that. Here the shift reverses along with the field, so the pull keeps its direction.", "sign-decides"],
              ["It pushes it out of the beam, to where it's dark", "That's what would happen to a bubble. Whatever has the larger κ gets pulled to the stronger field.", "upside-down"],
            ],
            solution: ["The field shifts the charges inside, and when the field reverses, so does the shift.", "So the pull always points the same way, toward where E² is larger.", "E² is largest in the brightest spot, so that's where the pull holds it, and it follows if you move the beam."],
            sense: "This tool is called optical tweezers, and biologists use it to hold single cells.",
            because: "Take two moments half a cycle apart. The field and the two ends of the thing have all changed sign, so every push and pull is exactly the same as before.",
          };
        },
        (r) => {
          const [e1, c1, e2, c2, f] = r.pick([[10, 2, 20, 3, 3], [10, 4, 20, 1, 0.5], [30, 1, 10, 6, 2], [20, 2, 10, 2, 0.5], [10, 3, 30, 2, 2], [40, 1, 10, 1, 0.25], [20, 1, 20, 4, 4]] as const);
          const plain = c2 / c1, strong = e2 / e1, say = (x: number) => (x === 1 ? "Just as strong" : x > 1 || !Number.isInteger(1 / x) ? `${num(x, 2)} times as strong` : `1/${num(1 / x)} as strong`);
          return {
            question: `At place A the field is ${e1} kV/m and grows by ${c1} kV/m in each centimeter. At place B it's ${e2} kV/m and grows by ${c2} kV/m in each centimeter. How strong is the pull on a speck of dust at B, compared with A?`,
            right: [say(f), `The pull goes with E times how fast E grows: ${e2} × ${c2} = ${e2 * c2} at B and ${e1} × ${c1} = ${e1 * c1} at A.`],
            wrong: ([
              [say(plain), `You compared only how fast the field grows. But the shift in the speck depends on the field itself too.`, "part-left-out", [`${c2} / ${c1}`]],
              [say(strong), "You compared only how strong the field is. But if it didn't change from end to end, there'd be no pull at all.", "strong-is-enough", [`${e2} / ${e1}`]],
              ["None at either place, because the speck is neutral", "Its charges shift, and in an uneven field the two ends don't get pulled equally hard.", "nothing-happens"],
            ] as Case["wrong"]).filter(([t]) => t !== say(f)),
            solution: ["The shift in the speck is proportional to the field E.", "The leftover of the two pulls depends on how much the field differs between the two ends, so on how fast it grows.", `Multiply the two. At A that's ${e1} × ${c1} = ${e1 * c1}, and at B it's ${e2} × ${c2} = ${e2 * c2}.`, `So B compared with A is ${e2 * c2} / ${e1 * c1} = ${num(f)}.`],
            sense: "E times the change in E is half the change in E². So you could also compare how fast E² grows.",
            because: `Over the next centimeter, E² grows by about 2 × ${e1} × ${c1} = ${2 * e1 * c1} at A and by about 2 × ${e2} × ${c2} = ${2 * e2 * c2} at B. The pull is the slope of the energy, and the energy goes with E².`,
          };
        },
        (r) => {
          const slab = r.pick(["A slab of plastic", "A glass plate", "A bar of wax"]);
          return {
            question: `${slab} is halfway in between two charged plates and is getting pulled farther in. Deep between the plates the field points straight from one to the other. So where does the pull along the plates come from?`,
            right: ["From the bulging, uneven field at the edge of the plates", "That's the only place where the field lines bend enough to leave a pull along the plates."],
            wrong: [
              ["From the strong field deep between the plates", "It's strong, but it points straight across. It pulls the two ends of each atom toward the two plates, not inward.", "strong-is-enough"],
              ["From the front end of the slab, whose charge the plates attract", "The front end runs along the field, so there's no charge on it. And deep inside, the field is even on both sides of it.", "polarized-is-charged"],
            ],
            solution: ["Deep between the plates the field is even. It goes straight across, so it can't pull along the plates.", "At the edge, the field gets weaker toward the outside, and its lines bend.", "There the two pulls on each stretched atom don't cancel, and what's left points inward, toward the stronger field.", "The part of the slab at the edge gets pulled in and takes the rest along."],
            sense: "The energy tells you how strong the pull is, even if you know nothing about the field at the edge.",
            because: "At a fixed voltage, the pull doesn't depend on how far in the slab is. So it has to come from something that stays the same the whole time, and that's the edge of the plates.",
          };
        },
        (r) => {
          const [left, right] = r.pick([["left", "right"], ["right", "left"]] as const), speck = r.pick(["speck of dust", "bead of glass", "drop of oil"]);
          return {
            question: `Two charged plates aren't quite parallel. They're close together on the ${left} and farther apart on the ${right}. A neutral ${speck} floats between them. Which way does it get pulled?`,
            right: [`To the ${left}, to the narrow end`, "The same voltage over a shorter distance makes a stronger field there."],
            wrong: [
              [`To the ${right}, where there's more room`, "Extra room doesn't pull. The field is weaker there, and neutral things get pulled to the stronger field.", "upside-down"],
              ["Straight to the plus plate", "Its minus end does get pulled there, but its plus end gets pulled almost as hard to the other plate. What's left over points to where the field is stronger.", "sign-decides"],
              ["Nowhere, because the field isn't strong enough to tear charges off", "No charge has to be torn off. A small shift in an uneven field is enough.", "nothing-happens"],
            ],
            solution: ["The voltage between the plates is the same everywhere, so the field at each place is that voltage divided by the gap there.", `The gap is narrow on the ${left}, so the field is stronger there.`, `A neutral speck gets pulled to the stronger field, so it goes to the ${left}.`],
            sense: "Tilt the plates the other way, and it goes the other way. Swap plus and minus, and nothing changes.",
            because: `Think of the speck as a tiny bit of filling. It raises the capacitance most where the gap is narrow, and at a fixed voltage things get pulled to where C is larger.`,
          };
        },
      ],
    }),
  },
];

export const coach: LessonCoach = {
  lesson: "dielectrics", mistakes, ideas,
  questions: {
    // A capacitor holds 4 µC. You fill its gap with a plastic for which κ is 3 and keep the voltage the same.
    "1vn8vt": {
      idea: "filled-gap", level: 1,
      typed: [
        { value: 4, why: "It's true that the plastic brings no charge. But its layers weaken the field, so to keep the voltage the same, more charge has to flow onto the plates.", mistake: "nothing-happens", work: ["Still 4 µC"] },
        { value: 4 / 3, why: "You divided by κ. That's what happens to the voltage when the plates are disconnected. Here the voltage stays the same, and it's the charge that changes.", mistake: "wrong-thing-fixed", work: ["4 / 3 = 1.33 µC"] },
        { value: 8, why: "8 µC is what flows in, but the 4 µC from before are still there.", mistake: "stopped-early", work: ["(3 − 1) × 4 = 8 µC"] },
        { value: 16, why: "κ already counts everything, including the empty space, so you don't have to add the 1 again.", mistake: "chi-for-kappa", work: ["(3 + 1) × 4 = 16 µC"] },
      ],
      solution: ["The voltage stays the same, so the field between the plates has to stay as strong as it was.", "The layers on the plastic cover up two thirds of whatever is on the plates, so only a third is left to make the field.", "For that third to be 4 µC, as before, there has to be 3 times as much in all: 3 × 4 = 12 µC."],
      sense: "The extra 8 µC came from the battery. If you take the plastic out, they flow back.",
    },
    // Plates 10 mm apart are charged to 100 V and disconnected. You slide in a metal sheet 4 mm thick.
    "9q9j15": {
      idea: "filled-gap", level: 2,
      typed: [
        { value: 40, why: "40 volts is what you had across the 4 mm where the metal is now, so that's the part that's gone.", mistake: "stopped-early", work: ["4 × 10 = 40 V"] },
        { value: 100, why: "The sheet is neutral and touches nothing. But its charges move to its two faces, and that leaves no field inside it.", mistake: "nothing-happens", work: ["Still 100 V"] },
        { value: 1000 / 6, why: "The voltage can't go up. Part of the gap has lost its field, so there's less to add up.", mistake: "upside-down", work: ["100 × 10 / 6 = 167 V"] },
        { value: 25, why: "You divided by the thickness of the sheet. What counts is how many millimeters still have a field.", mistake: "part-left-out", work: ["100 / 4 = 25 V"] },
      ],
      solution: ["Without the sheet there are 100 / 10 = 10 volts across every millimeter.", "The charge can't leave the plates, so the field in the air stays the same.", "Inside the metal, the charges move until the field is gone, so those 4 mm add no voltage.", "That leaves 6 mm of air: 6 × 10 = 60 V."],
      sense: "It's just as if the plates were only 6 mm apart. It doesn't matter where in the gap the sheet is.",
    },
    // Glass is put in an even electric field. Where can you find net charge on it?
    "1k1o5m": {
      idea: "where-charge-shows", level: 1, options: [{ mistake: "polarized-is-charged" }, null, { mistake: "nothing-happens" }],
      solution: ["In every atom, the field shifts plus a little one way and minus the other.", "Inside, the plus end of each atom is right next to the minus end of the next one, so they cancel there.", "At a face there's no next atom. Plus sticks out where the field comes out, and minus is uncovered where it goes in.", "On the sides that run along the field, nothing sticks out."],
      sense: "The two faces have equal amounts, so the glass as a whole stays neutral.",
    },
    // A solid has 5 × 10²⁸ atoms in each cubic meter. In each, a charge of 1.6 × 10⁻¹⁹ C shifts by 10⁻¹⁵ m.
    a2r0eo: {
      idea: "layer-from-shift", level: 2,
      typed: [
        { value: 8e-6, why: "That's right in coulombs, but the answer should be in µC, so multiply by a million.", mistake: "powers-of-ten", work: ["5 × 10²⁸ × 1.6 × 10⁻¹⁹ × 10⁻¹⁵ = 8 × 10⁻⁶ C"] },
        { value: 80, why: "You have one power of ten too many. 28 − 19 − 15 is −6.", mistake: "powers-of-ten", work: ["8 × 10⁻⁵ C = 80 µC"] },
        { value: 0.8, why: "You're missing a power of ten. 28 − 19 − 15 is −6.", mistake: "powers-of-ten", work: ["8 × 10⁻⁷ C = 0.8 µC"] },
        { value: 8000, why: "You gave the answer in thousandths of a µC. 10⁻⁶ C is one whole µC.", mistake: "powers-of-ten", work: ["8 × 10⁻⁶ C = 8,000 nC"] },
      ],
      solution: ["When the plus shifts by δ, a slice that's δ thick sticks out of each square meter of the face.", "Each cubic meter has N q = 5 × 10²⁸ × 1.6 × 10⁻¹⁹ = 8 × 10⁹ coulombs that can shift.", "The slice has a volume of 10⁻¹⁵ cubic meters, so it holds 8 × 10⁹ × 10⁻¹⁵ = 8 × 10⁻⁶ C.", "That's 8 µC on each square meter."],
      sense: "Eight billion coulombs times a shift too small to imagine gives you something a simple instrument can measure.",
    },
    // The plates carry 6 µC on each square meter, and the gap is full of plastic for which κ is 3.
    "1ovn8ul": {
      idea: "left-over", level: 1,
      typed: [
        { value: 2, why: "2 µC is what's left over to make the field. The layer on the plastic is the other part.", mistake: "stopped-early", work: ["6 / 3 = 2 µC"] },
        { value: 6, why: "Then there'd be nothing left to make a field, and without a field there's no layer. Only a metal covers up everything.", mistake: "glass-like-metal", work: ["All 6 µC covered"] },
        { value: 12, why: "κ − 1 = 2 compares the layer with what's left over, not with the 6 µC on the plate.", mistake: "chi-for-kappa", work: ["(3 − 1) × 6 = 12 µC"] },
        { value: 3, why: "You divided by κ − 1. But for each unit left over there are κ units in all, so divide by 3.", mistake: "chi-for-kappa", work: ["6 / (3 − 1) = 3 µC"] },
        { value: 18, why: "The plastic can't have more charge on its face than the plate that pulls on it.", mistake: "upside-down", work: ["3 × 6 = 18 µC"] },
      ],
      solution: ["With the plastic in, the field is 3 times weaker than without it.", "The field is made by the charge that's left uncovered, so a third of it is left over: 6 / 3 = 2 µC.", "The plastic covers up the rest: 6 − 2 = 4 µC on each square meter."],
      sense: "4 are covered for every 2 left over, so that's 2 to 1. It should be κ − 1, and 3 − 1 is 2.",
    },
    // In a block of plastic P points to the right, and it is stronger on the right than on the left.
    zneg54: {
      idea: "where-charge-shows", level: 2, options: [{ mistake: "nothing-happens" }, { mistake: "polarized-is-charged" }, null],
      solution: ["Draw a small box in the middle. P tells you how much plus moves to the right through each square meter.", "Some plus comes in on the left side of the box. On the right side P is stronger, so more plus goes out.", "The box was neutral. It lost more plus than it gained, so there's extra minus.", "In letters, ρ_pol = −∇·P, and here P grows along its own direction."],
      sense: "If P is 3 on the left and 5 on the right, the box is left with 3 − 5 = −2.",
    },
    // A field line in air hits a flat piece of glass at a slant. How does it go on inside?
    z7nf9u: {
      idea: "field-at-a-face", level: 2, options: [null, { mistake: "bends-like-light" }, { mistake: "whole-field-shrinks" }],
      solution: ["Split the field into two parts, one straight through the surface and one along it.", "The part straight through meets the layer of charge on the face, so it gets κ times weaker.", "The part along the surface doesn't meet a layer, so it stays the same.", "So inside, the part along the surface counts for more than before, and the line leans over toward the surface."],
      sense: "With κ = 7, 700 straight through and 100 along become 100 and 100, so the lean grows from 8 to 45 degrees.",
    },
    // Two charged balls in air repel with 400 µN. What is the force at the same distance under water, with κ = 80?
    "1qxd0qo": {
      idea: "charges-in-a-liquid", level: 1,
      typed: [
        { value: 0.0625, why: "You divided by 80 twice, once for each ball. But a ball's own cloak sits evenly around it and doesn't change the force on it.", mistake: "two-cloaks", work: ["400 / 80 / 80 = 0.0625 µN"] },
        { value: 400, why: "The balls keep their charge, but in water a cloak of turned molecules hides nearly all of it.", mistake: "nothing-happens", work: ["Still 400 µN"] },
        { value: 32000, why: "Water weakens the force, so divide by κ.", mistake: "upside-down", work: ["400 × 80 = 32,000 µN"] },
        { value: Math.sqrt(2000), why: "You divided by the square root of κ, but the force has one whole factor of κ in it.", mistake: "two-cloaks", work: ["400 / √80 = 44.7 µN"] },
      ],
      solution: ["The water molecules turn their opposite ends toward each ball and hide all but 1/80 of its charge.", "So the field that one ball makes where the other one is gets 80 times weaker.", "The other ball feels this field with its full charge. So there's just one factor of 80: 400 / 80 = 5 µN."],
      sense: "The force is almost gone, and that's one reason salt comes apart so easily in water.",
    },
    // A sheet of plastic is held at the edge of a charged capacitor and let go.
    "1va4sri": {
      idea: "neutral-drawn-in", level: 1, options: [null, { mistake: "sign-decides" }, { mistake: "nothing-happens" }],
      solution: ["The field shifts the charges in the plastic, so there's minus next to the plus plate and plus next to the minus plate.", "So the charge nearer to each plate is always the opposite kind, and it gets pulled.", "At the edge the field gets stronger toward the inside, so the pull points inward and the sheet gets pulled in."],
      sense: "The energy agrees. With the plastic inside, the same charge on the plates makes a weaker field and stores less energy.",
    },
    // Two plates are held at 2,000 volts. For each centimeter that a slab slides in, their capacitance grows by 10 pF.
    xcs27u: {
      idea: "energy-and-pull", level: 1,
      typed: [
        { value: 4, why: "You left out the ½. Half of what the battery pays gets stored, and only the other half pulls.", mistake: "half-forgotten", work: ["2,000² × 10⁻⁹ = 0.004 N"] },
        { value: 0.02, why: "10 pF is the growth for each centimeter. For each meter it's 100 times as much.", mistake: "powers-of-ten", work: ["½ × 2,000² × 10⁻¹¹ = 0.00002 N"] },
        { value: 0.002, why: "That's right in newtons, but the answer should be in millinewtons.", mistake: "powers-of-ten", work: ["½ × 2,000² × 10⁻⁹ = 0.002 N"] },
        { value: 0.001, why: "The voltage has to be squared, because it sets both how much charge flows and how much energy each coulomb brings.", mistake: "grows-evenly", work: ["½ × 2,000 × 10⁻⁹ = 10⁻⁶"] },
      ],
      solution: ["10 pF for each centimeter is 1,000 pF for each meter, or 10⁻⁹ farad per meter.", "The battery pays V² ΔC. Half of that gets stored, and the other half does the work F Δx.", "So F = ½ V² ΔC / Δx = ½ × 2,000² × 10⁻⁹ = 0.002 N, and that's 2 mN."],
      sense: "That's about the weight of a fifth of a gram, so a light sheet that slides easily really would move.",
    },
    // A minus-charged comb lifts bits of paper. What would a plus-charged comb do?
    txvbtd: {
      idea: "neutral-drawn-in", level: 1, options: [{ mistake: "sign-decides" }, null, { mistake: "sign-decides" }],
      solution: ["Paper is neutral. Near a minus comb its plus shifts a little toward the comb, so this near side gets pulled.", "Near a plus comb, it's the minus that shifts toward the comb.", "So the side near the comb is always the opposite kind, and the paper gets pulled either way."],
      sense: "The force goes with E², and a square doesn't change when the field reverses.",
    },
  },
};
